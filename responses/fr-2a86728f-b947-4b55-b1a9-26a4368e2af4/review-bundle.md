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
  "seconds": 12.3,
  "detail": "run by the remote factory executor at aae41979032e7bbaab5a462742204d98f0868ecc"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.0,
  "detail": "run by the remote factory executor at aae41979032e7bbaab5a462742204d98f0868ecc"
 }
]
```

## lk-7fdbc851-d4a2-404a-93de-04e67e1184a9

- inputSha256: `9f8b17d388af83e817041c4f96eeeed73e4e510461d220b4be3a142cd90661b6`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-bec5af8153da5412d4e43dc7 (context), flemish-vlarebo-2007/p-2cbe065bf1affb44895dc88f (cited), flemish-vlarebo-2007/p-219013ce0d38d0a56b7e895d (cited), flemish-vlarebo-2007/p-190e473b2c77fe39c29bc926 (context), flemish-vlarebo-2007/p-a37bd0d900424041353bf417 (context), flemish-vlarebo-2007/p-f80ce151c8ea2359416d4352 (cited), flemish-vlarebo-2007/p-66cf8286c6f6643e76f6267d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7fdbc851-d4a2-404a-93de-04e67e1184a9","kind":"exception","title":"VLAREBO: non-recoverable dredging sediment soil use","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-2cbe065bf1affb44895dc88f","versionId":"1356532","versionStart":"2019-04-01","quote":"§ 3. In afwijking van paragraaf 1 en 2 kan bagger- en ruimingsspecie die vanuit bouwtechnisch of milieukundig oogpunt niet valoriseerbaar is om te gebruiken als bodem, worden verwijderd conform de bepalingen van het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen. Het potentieel tot valorisatie van bagger- en ruimingsspecie die vanuit bouwtechnisch of milieukundig oogpunt geschikt is, wordt bepaald op basis van de beste beschikbare technieken die geen overmatig hoge kosten met zich meebrengen."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-219013ce0d38d0a56b7e895d","versionId":"1356532","versionStart":"2019-04-01","quote":"De reinigbaarheid, vermeld in paragraaf 2, 5°, laatste zin, en de valorisatie, vermeld in paragraaf 3, worden beoordeeld conform een code van goede praktijk die op voorstel van de OVAM wordt vastgesteld door de minister."},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-f80ce151c8ea2359416d4352","versionId":"1356530","versionStart":"2019-04-01","quote":"De bepalingen van dit hoofdstuk regelen de traceerbaarheid en het gebruik van bodemmaterialen in de volgende toepassingen"}],"actor":{"text":"Whoever has dredging or clearance sediment (bagger- en ruimingsspecie) to manage in Flanders; art. 161, § 3, does not name a specific actor.","evidenceIds":["e1"]},"action":{"text":"In derogation from art. 161, §§ 1 and 2 (use of soil materials as soil), dredging or clearance sediment that from a construction-technical or environmental point of view cannot be valorised for use as soil may be removed in accordance with the decree of 23 December 2011 on the sustainable management of material cycles and waste (Materials Decree).","evidenceIds":["e1"]},"conditions":[{"text":"The recovery (valorisation) potential of sediment that is suitable from a construction-technical or environmental point of view is determined on the basis of the best available techniques not entailing excessive costs.","evidenceIds":["e1"]},{"text":"Whether the sediment can be valorised under § 3 is assessed in accordance with a code of good practice adopted by the minister on a proposal of OVAM (art. 161, § 4, third paragraph); the derogation therefore does not rest on the holder's own view. That code is not archived, so its content and assessment criteria stay UNKNOWN in this record.","evidenceIds":["e2"]},{"text":"Art. 161 belongs to VLAREBO chapter XIII, whose provisions govern the traceability and use of soil materials as soil, for construction-related soil use and in a shaped (vormvast) product (art. 159).","evidenceIds":["e3"]}],"limitations":["Unreviewed research from archived Codex version 1356532. Verify authentic publication, effective period, linked Bodemdecreet provisions, amendments and the particular actor/site facts before applying. Empty arrays do not establish absence of conditions or exceptions.","No executable rule, eligibility determination or government submission.","Art. 161 version 1356532 (from 1 April 2019, open-ended) is the only archived version; no later or future version is archived.","LR5 improvement 2026-12-16: blind Opus reviews run-lr5-opus-w19-4983-a (MAJOR) and -b (MINOR) found that the record omitted art. 161, § 4, third paragraph. Verified in version 1356532: the valorisation referred to in § 3 is assessed under a ministerial code of good practice adopted on OVAM's proposal. Added as a condition with the code marked UNKNOWN (not archived); the action now states that § 3 derogates from §§ 1 and 2, and a chapter-scope condition cites art. 159. The suggestion to name the 'initiatiefnemer van de werken' (art. 158, 4°, b)) as actor was not adopted: § 3 names no actor and art. 158 defines that term for other provisions of the chapter."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-04-01","evidenceIds":["e1","e2","e3"],"note":"Start of the archived Codex Vlaanderen version of Art. 161, Art. 159, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-86de62e5-1c49-405d-8190-28d436cecfc9

- inputSha256: `adf30cbc7209d1222898d885ef08e6a25d9f3978995b54b5da7387b5b2106df7`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-402347c1d482ed3b0251cdc7 (context), flemish-vlarebo-2007/p-321a38526ba36df224103d6a (cited), flemish-vlarebo-2007/p-063c24b0f5dccc09772e2a04 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-86de62e5-1c49-405d-8190-28d436cecfc9","kind":"deadline","title":"VLAREBO: article 23 exemption reasoned position","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-321a38526ba36df224103d6a","versionId":"1356483","versionStart":"2019-04-01","quote":"Voor de aanmaning, vermeld in artikel 22 van het Bodemdecreet, kunnen de personen, vermeld in artikel 22 van het Bodemdecreet, op elk tijdstip hun gemotiveerde standpunt tot vrijstelling van de plicht als vermeld in artikel 23 van het Bodemdecreet aan de OVAM bezorgen."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-321a38526ba36df224103d6a","versionId":"1356483","versionStart":"2019-04-01","quote":"De OVAM neemt het gemotiveerde standpunt op in het dossier van de grond."},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-321a38526ba36df224103d6a","versionId":"1356483","versionStart":"2019-04-01","quote":"Na de aanmaning of de beslissing van de OVAM over de aard en de ernst van de bodemverontreiniging bezorgt de saneringsplichtige persoon, vermeld in artikel 22 van het Bodemdecreet, zijn gemotiveerde standpunt aan de OVAM. Hij doet dat, op straffe van niet-ontvankelijkheid, binnen negentig dagen na de ontvangst van de aanmaning of de beslissing van de OVAM over de aard en de ernst van de verontreiniging."},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-321a38526ba36df224103d6a","versionId":"1356483","versionStart":"2019-04-01","quote":"De OVAM onderzoekt het gemotiveerde standpunt en oordeelt of de saneringsplichtige persoon voldoet aan de vrijstellingsvoorwaarden, vermeld in artikel 23, § 1 of § 2, van het Bodemdecreet, of dat de afwijking, vermeld in artikel 23, § 3, van het Bodemdecreet, van toepassing is. De OVAM stelt die persoon in kennis van haar beslissing binnen een termijn van zestig dagen na ontvangst van het gemotiveerde standpunt."}],"actor":{"text":"Person referred to in Bodemdecreet article 22","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"May present reasoned exemption position before formal notice at any time; after notice or OVAM decision on contamination nature and seriousness, submit position within statutory period.","evidenceIds":["e1","e2","e3","e4"]},"timing":[{"text":"90 days after receipt of notice or decision, on pain of inadmissibility.","evidenceIds":["e1","e2","e3","e4"]}],"limitations":["Unreviewed research from archived Codex version 1356483. Verify authentic publication, effective period, linked Bodemdecreet provisions, amendments and the particular actor/site facts before applying. Empty arrays do not establish absence of conditions or exceptions.","No executable rule, eligibility determination or government submission."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-04-01","evidenceIds":["e1","e2","e3","e4"],"note":"Start of the archived Codex Vlaanderen version of Art. 52, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-8a600daa-36c3-4f97-9be4-e180f6b4565d

- inputSha256: `1cf42bcd5f40d2260a2db340c903a4a8f3a10d0bae388f9fae0c387639cf0ec0`
- dependencyDigests: `{"lk-3b97731e-7026-40a6-a1c5-6492fec690fe": "d43f93564e3fa4691db7ec17dd811cbae6adabdda7ee29e1d9e820af04f3f398", "lk-7dd97d76-f1f8-4b9c-a011-489dba4a243c": "c192cf83b690b14aee5130873f97d96024d97bcda7fdb47b612c6b9c4eade330"}`
- passages: flemish-vlarebo-2007/p-48c01337e07fd6fc22e13b6d (cited), flemish-vlarebo-2007/p-8aa9def2dcd80669b66cd5f3 (cited), flemish-vlarebo-2007/p-295fd8943f03fcd11670796f (cited), flemish-vlarebo-2007/p-c291e6e0fa839e4a512a9b43 (context), flemish-vlarebo-2007/p-fcd344d321691957008896b5 (cited), flemish-vlarebo-2007/p-e5e98eef7c06a9d9ab5010b8 (context), flemish-vlarebo-2007/p-dcf381ee159f8c2e0a5c57d3 (cited), flemish-vlarebo-2007/p-b7b5d8f93331c28ffc46611f (context), flemish-vlarebo-2007/p-a37bd0d900424041353bf417 (context), flemish-vlarebo-2007/p-f80ce151c8ea2359416d4352 (cited), flemish-vlarebo-2007/p-66cf8286c6f6643e76f6267d (context), flemish-vlarebo-2007/p-6fb322968c4e242d4c43e1da (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8a600daa-36c3-4f97-9be4-e180f6b4565d","kind":"obligation","title":"VLAREBO art. 173/1, § 1, first paragraph: transport report under art. 190, § 2 where the technical report is drawn up after the works","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-8aa9def2dcd80669b66cd5f3","versionId":"1356545","versionStart":"2019-04-01","quote":"§ 1. Voor de werken waarvoor een technisch verslag moet worden opgemaakt, maar waarbij dat technisch verslag pas na de uitvoering van de werken in een tussentijdse opslagplaats, een grondreinigingscentrum of een inrichting voor de opslag en behandeling van bagger- en ruimingsspecie wordt opgemaakt, wordt het transport van de bodemmaterialen gemeld aan de erkende bodembeheerorganisatie conform de procedure, vermeld in artikel 190, § 2, eerste lid."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-fcd344d321691957008896b5","versionId":"1356563","versionStart":"2019-04-01","quote":"Voor de werken waarvoor een technisch verslag moet worden opgemaakt, wordt het transport naar een tussentijdse opslagplaats, een grondreinigingscentrum of een inrichting voor de opslag en behandeling van bagger- en ruimingsspecie gemeld aan de erkende bodembeheerorganisatie."},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-295fd8943f03fcd11670796f","versionId":"1356545","versionStart":"2019-04-01","quote":"§ 2. In afwijking van paragraaf 1 moet het transport met voertuigen of voertuigcombinaties met een maximaal toegelaten massa van minder dan 3,5 ton niet worden gemeld aan de erkende bodembeheerorganisatie."},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-dcf381ee159f8c2e0a5c57d3","versionId":"1356545","versionStart":"2019-04-01","quote":"§ 3. Voor de georganiseerde regelmatige afvoer naar een vaste vergunde inrichting van bodemmaterialen, afkomstig van werken aan nutsvoorzieningen, kan de melding gedaan worden in de vorm van een onderlinge overeenkomst met de erkende bodembeheerorganisatie."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-dcf381ee159f8c2e0a5c57d3","versionId":"1356545","versionStart":"2019-04-01","quote":"Voor de georganiseerde regelmatige afvoer van grondbrij kan de melding gedaan worden in de vorm van een onderlinge overeenkomst met de erkende bodembeheerorganisatie."},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-f80ce151c8ea2359416d4352","versionId":"1356530","versionStart":"2019-04-01","quote":"De bepalingen van dit hoofdstuk regelen de traceerbaarheid en het gebruik van bodemmaterialen in de volgende toepassingen"},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-48c01337e07fd6fc22e13b6d","versionId":"1356544","versionStart":"2019-04-01","quote":"Voor het gebruik van bodemmaterialen als bodem en voor het gebruik van bodemmaterialen voor bouwkundig bodemgebruik en in een vormvast product wordt een technisch verslag opgemaakt en worden een grondverzettoelating en een bodembeheerrapport uitgereikt, behalve in de volgende gevallen"}],"actor":{"text":"Not named: art. 173/1, § 1, first paragraph and art. 190, § 2 use the passive voice ('wordt ... gemeld') and do not say who reports; the report must identify the works contractor and the carrier (art. 190, § 2).","evidenceIds":["e1","e2"]},"action":{"text":"Report the transport of the soil materials to the recognised soil management organisation following the procedure of art. 190, § 2, first paragraph.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The works require a technical report under art. 173 (none of its exemptions applies), but the technical report is drawn up only after the works, in an intermediate storage site, a soil-cleaning centre or an installation for the storage and treatment of dredging and clearance sediment.","evidenceIds":["e1","e7"]},{"text":"Scope: Chapter on the traceability and use of soil materials as soil, for structural soil use or in a form-stable product (art. 159).","evidenceIds":["e6"]}],"exceptions":[{"text":"No report is required for transport with vehicles or vehicle combinations with a maximum authorised mass below 3.5 tonnes (art. 173/1, § 2; also stated in lk-48235cfe-0cfa-4ec2-9f3a-1ff48d43ab1a).","evidenceIds":["e3"]},{"text":"Alternative form: for organised regular removal of soil materials from utility works to a fixed permitted installation, and for organised regular removal of grondbrij, the report may take the form of a mutual agreement with the recognised soil management organisation (art. 173/1, § 3).","evidenceIds":["e4","e5"]}],"limitations":["Split in LR5 from lk-b67ab916-1801-4bd7-96ef-af0e6af87eb7.","LR5 improvement 2026-12-16: split from the compound record lk-b67ab916-1801-4bd7-96ef-af0e6af87eb7, which two blind Opus initial reviews (run-lr5-opus-w19-c4c2-a and -b, package lp-c4c26a36f17ed1d901e77ee0) found to bundle the art. 173/1 transport-report routes with the separate duty to hold the client's declaration (reviewer b: MAJOR ATOMICITY; reviewer a: MINOR). This record states the art. 173/1, § 1, first-paragraph route (art. 190, § 2), with the § 2 vehicle-mass exception and the § 3 mutual-agreement form. Quotations re-checked against the archived text; the original keeps its text and history.","The data the report must contain (art. 190, § 2, first paragraph) are in lk-7dd97d76-f1f8-4b9c-a011-489dba4a243c and the receiving facility's own receipt report (art. 190, § 2, second paragraph) is in lk-dbc794ce-892f-4161-85cc-04ae8c833f57; neither is restated here. Both succeed the retired record lk-a204d28f-32f4-4e43-bb2c-32ca19b62b2d (split).","Text read in the archived Codex Vlaanderen consolidation of VLAREBO (flemish-vlarebo-2007): art. 173/1 version 1356545 from 1 April 2019, open-ended; art. 173 version 1356544 and art. 159 version 1356530 from 1 April 2019; art. 158 version 1494947 from 1 September 2024; art. 190 version 1356563 from 1 April 2019; art. 200 version 1520657 from 23 January 2025. No later or future version of these articles is archived; the archived Flemish government decree of 16 October 2026 (Chapter 5) amends VLAREBO arts. 62, 135, 137, 140, 155 and inserts 157/1-157/2, not these articles. The Codex consolidation is a reading aid; the Belgian Official Gazette was not checked.","Codes of good practice and OVAM or soil-management-organisation procedures and forms are guidance and were not used as law. VLAREBO enforcement and sanctions (Environmental Code/DABM) are outside this record.","LR5 improvement 2026-12-16: the DEPENDS_ON link and the text pointed at lk-a204d28f-32f4-4e43-bb2c-32ca19b62b2d, a retired SPLIT record (orchestrator graph finding DEPENDENCY_ON_INACTIVE); retargeted to lk-7dd97d76-f1f8-4b9c-a011-489dba4a243c, which states the art. 190, § 2, first-paragraph procedure that art. 173/1, § 1 names. Art. 173/1 and art. 190 were re-checked against the archived text; no other change.","Who makes this report and by when stays unknown: art. 173/1, § 1, first paragraph and art. 190, § 2 are passive and set no time, the VLAREBO articles that refer to art. 190 (arts. 173/1, 201 and 201/3) name neither, and no other archived binding provision doing so was found. Flie must not infer a works contractor filing duty or a deadline from the passive wording or from the data items of the report. The separate route for works for which no technical report is required (art. 173/1, § 1, second paragraph, with art. 200) is in lk-706711d3-e828-4e53-9730-a88642876483.","LR5 improvement 2026-12-23: GPT-6.2 reviews (EVIDENCE and COVERAGE, MAJOR) asked to keep the reporter unknown and not to infer a deadline; the record already left the actor unnamed and now states that no archived binding provision naming the reporter or a deadline was found, and separates the art. 200 route. CURRENCY is bounded by the version limitation (Codex reading aid, Official Gazette not checked). Arts. 173/1, 190, 201 and 201/3 re-read.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-b67ab916-1801-4bd7-96ef-af0e6af87eb7","evidenceIds":["e1"],"note":"Atomic successor: art. 173/1, § 1, first paragraph (transport report under art. 190, § 2 where the technical report is drawn up after the works)."},{"type":"DEPENDS_ON","target":"lk-7dd97d76-f1f8-4b9c-a011-489dba4a243c","evidenceIds":["e1","e2"],"note":"Art. 173/1, § 1 refers to the reporting procedure of art. 190, § 2, first paragraph (transport report and its seven data items), stated in that record."},{"type":"DEPENDS_ON","target":"lk-3b97731e-7026-40a6-a1c5-6492fec690fe","evidenceIds":["e1","e7"],"note":"Whether a technical report must be drawn up follows from art. 173, stated in that record."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-04-01","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"],"note":"Start of the archived Codex Vlaanderen version of Art. 173/1, Art. 190, Art. 159, Art. 173, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-8a6c8a5a-cb16-4785-9f09-6dffd86785b8

- inputSha256: `42a6adb1c0e0145967ca06196056d14ce9b2d8e04aed6aee8e72196aca7986db`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-6dd40e711064aa0886ad8a63 (context), flemish-vlarebo-2007/p-bae3c28787e2a499a7a7389a (cited), flemish-vlarebo-2007/p-6b05b39e3ad2fc1714c533f1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8a6c8a5a-cb16-4785-9f09-6dffd86785b8","kind":"deadline","title":"VLAREBO: appeal observations","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-bae3c28787e2a499a7a7389a","versionId":"1106270","versionStart":"2008-06-01","quote":"Binnen een termijn van dertig dagen na ontvangst van de kennisgeving van de beslissing van ontvankelijkheid van het beroep kunnen de personen, vermeld in artikel 212, met uitzondering van de indiener van het beroep, bij ter post aangetekende zending tegen ontvangstbewijs of bij afgifte tegen ontvangstbewijs een nota met opmerkingen en stavingstukken indienen bij de Vlaamse Regering, per adres van de juridische dienst."}],"actor":{"text":"Persons under article 212 other than the appellant","evidenceIds":["e1"]},"action":{"text":"May submit a note with observations and supporting documents to the Flemish Government legal service by registered delivery or handover against receipt.","evidenceIds":["e1"]},"timing":[{"text":"Within 30 days after receipt of notice that the appeal is admissible.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from archived Codex version 1106270. Check authentic publication, effective period, linked Bodemdecreet provisions, amendments and the particular actor/site facts before applying. Empty arrays do not establish absence of conditions or exceptions.","No executable rule, eligibility determination or government submission."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2008-06-01","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of Art. 213, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-8c41c4a0-424b-4220-8c85-ab9bc01ceb8a

- inputSha256: `f808a31069a54664a17a6e51d48b71e2b6ea55a38341418fb353c4a45ed93ebd`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-ed69c18feee6f9dd2e55d2c9 (context), flemish-vlarebo-2007/p-2cca5fe81c1c67f60c764283 (cited), flemish-vlarebo-2007/p-904736a7f6c20137a91abee8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8c41c4a0-424b-4220-8c85-ab9bc01ceb8a","kind":"threshold","title":"VLAREBO Annex III: clay and organic material normalization bounds","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-2cca5fe81c1c67f60c764283","versionId":"1277615","versionStart":"2016-02-01","quote":"- SW(x): streefwaarde voor de bodemkwaliteit bij een gehalte aan klei van x %, uitgedrukt in mg/kg ds en afgerond tot de decimaal:"},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-2cca5fe81c1c67f60c764283","versionId":"1277615","versionStart":"2016-02-01","quote":"- SW(x,y): streefwaarde voor de bodemkwaliteit bij een gehalte aan klei van x % en een gehalte aan organisch materiaal van y %, uitgedrukt in mg/kg ds en afgerond tot een decimaal;"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-2cca5fe81c1c67f60c764283","versionId":"1277615","versionStart":"2016-02-01","quote":"- x: gehalte aan klei in het monster in %;"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-2cca5fe81c1c67f60c764283","versionId":"1277615","versionStart":"2016-02-01","quote":"- y: gehalte aan organisch materiaal in het monster in %."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-2cca5fe81c1c67f60c764283","versionId":"1277615","versionStart":"2016-02-01","quote":"De formules mogen alleen worden gehanteerd onder de volgende voorwaarden:"},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-2cca5fe81c1c67f60c764283","versionId":"1277615","versionStart":"2016-02-01","quote":"1°Het gemeten gehalte aan klei ligt tussen 2 % en 50 %;"},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-2cca5fe81c1c67f60c764283","versionId":"1277615","versionStart":"2016-02-01","quote":"2° Het gemeten gehalte aan organisch materiaal ligt tussen 1 % en 10 %."},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-2cca5fe81c1c67f60c764283","versionId":"1277615","versionStart":"2016-02-01","quote":"Als het gemeten gehalte aan klei lager dan 2 % is, dan wordt gerekend met een verondersteld gehalte van 2 %. Is het gehalte hoger dan 50 %, dan wordt gerekend met een verondersteld gehalte aan klei van 50 %."},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-2cca5fe81c1c67f60c764283","versionId":"1277615","versionStart":"2016-02-01","quote":"Als het gemeten gehalte aan organisch materiaal lager dan 1 % is, dan wordt gerekend met een verondersteld gehalte van 1 %. Is het gehalte hoger dan 10 %, dan wordt gerekend met een verondersteld gehalte aan organisch materiaal van 10 %."}],"actor":{"text":"Person applying Annex III soil-quality target-value correction formulas","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9"]},"action":{"text":"Use the specified bounds for measured clay and organic material when applying the formulas; substitute the relevant boundary when measured values are outside the permitted range.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9"]},"quantities":[{"text":"Clay 2–50%; organic material 1–10%; soil target values expressed in mg/kg dry matter and rounded as stated.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9"]}],"limitations":["Draft from archived Codex version 1277615. Verify authentic legislation, effective period, other provisions and specific facts; empty arrays do not establish absence of conditions or exceptions.","No executable rule, independent review or applicability determination.","Do not reconstruct the preceding metal-specific formulas from flattened typography.","Scope warning from Annex III footnote (1): the clay/organic-material correction concerns heavy metals and metalloids in solid earth, excluding cadmium and mercury; use only the applicable substance formula. These bounds are not universal contaminant thresholds. Verify the preceding archived passage and link its evidence before formal approval."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-02-01","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9"],"note":"Start of the archived Codex Vlaanderen version of Art. III, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-8c465fd2-5a2c-4ad0-8c29-875b6de23244

- inputSha256: `6a814d0e30d7fe4932a7946777076bf605b05b94840fda75ddd0f4fc2ef5da8a`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-ed69c18feee6f9dd2e55d2c9 (context), flemish-vlarebo-2007/p-2cca5fe81c1c67f60c764283 (cited), flemish-vlarebo-2007/p-904736a7f6c20137a91abee8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8c465fd2-5a2c-4ad0-8c29-875b6de23244","kind":"reference","title":"VLAREBO Annex III: detection limit qualification","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-2cca5fe81c1c67f60c764283","versionId":"1277615","versionStart":"2016-02-01","quote":"(d) De streefwaarde voor de bodemkwaliteit houdt rekening met de detectielimiet."}],"actor":{"text":"Person interpreting a value marked (d) in Annex III","evidenceIds":["e1"]},"action":{"text":"The soil-quality target value takes account of the detection limit.","evidenceIds":["e1"]},"limitations":["Draft from archived Codex version 1277615. Verify authentic legislation, effective period, other provisions and specific facts; empty arrays do not establish absence of conditions or exceptions.","No executable rule, independent review or applicability determination."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-02-01","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of Art. III, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-8d250fb8-d433-42bb-ad95-fa8e30f17d01

- inputSha256: `6701eac2b09730c3786ab295bb5be5bbea2e5261b8457d29e91dd5c5b69b7dfe`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-a36ebf905007965a674c6c84 (context), flemish-vlarebo-2007/p-9175105219c316908978b0f4 (cited), flemish-vlarebo-2007/p-4c7c2dfff8a14e1c795c4b39 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8d250fb8-d433-42bb-ad95-fa8e30f17d01","kind":"obligation","title":"VLAREBO: recognition conditions for soil storage and treatment facilities","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-9175105219c316908978b0f4","versionId":"1356655","versionStart":"2019-04-01","quote":"Om als vergunde tussentijdse opslagplaats, als vergund grondreinigingscentrum of als vergunde inrichting voor de opslag en behandeling van bagger- en ruimingsspecie erkend te worden en erkend te blijven, moet de opslagplaats, het centrum of de inrichting aan de volgende voorwaarden voldoen :"},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-9175105219c316908978b0f4","versionId":"1356655","versionStart":"2019-04-01","quote":"1° een rechtspersoon zijn die voldoet aan de volgende kenmerken :"},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-9175105219c316908978b0f4","versionId":"1356655","versionStart":"2019-04-01","quote":"a) bij een tussentijdse opslagplaats : een rechtspersoon die is opgericht in de vorm van een handelsvennootschap, met een exploitatiezetel in het Vlaamse Gewest, of een openbaar bestuur of intergemeentelijk samenwerkingsverband in het Vlaamse Gewest;"},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-9175105219c316908978b0f4","versionId":"1356655","versionStart":"2019-04-01","quote":"b) bij een grondreinigingscentrum : een rechtspersoon die is opgericht in de vorm van een handelsvennootschap, met een exploitatiezetel in het Vlaamse Gewest;"},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-9175105219c316908978b0f4","versionId":"1356655","versionStart":"2019-04-01","quote":"c) bij een inrichting voor de opslag en behandeling van bagger- en ruimingsspecie : een rechtspersoon die is opgericht in de vorm van een handelsvennootschap, met een exploitatiezetel in het Vlaamse Gewest, of een openbaar bestuur of intergemeentelijk samenwerkingsverband in het Vlaamse Gewest;"},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-9175105219c316908978b0f4","versionId":"1356655","versionStart":"2019-04-01","quote":"2° voor handelsvennootschappen : niet in staat van faillissement verkeren, noch het voorwerp uitmaken van een procedure tot faillietverklaring, noch een gerechtelijk akkoord hebben aangevraagd of verkregen;"},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-9175105219c316908978b0f4","versionId":"1356655","versionStart":"2019-04-01","quote":"3° een of meer natuurlijke personen in dienst hebben die samen een grondige kennis van fysica en scheikunde hebben;"},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-9175105219c316908978b0f4","versionId":"1356655","versionStart":"2019-04-01","quote":"4° een of meer natuurlijke personen in dienst hebben of contractueel ter beschikking hebben die minstens drie jaar beroepservaring hebben in een milieusector die relevant is voor de uitvoering van bodemsanering of het gebruik van afvalstoffen als grondstof gedurende de zes jaar die aan de datum van de erkenningsaanvraag voorafgaan;"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-9175105219c316908978b0f4","versionId":"1356655","versionStart":"2019-04-01","quote":"5° een of meer natuurlijke personen in dienst hebben of contractueel ter beschikking hebben die een grondige kennis van dit hoofdstuk hebben;"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-9175105219c316908978b0f4","versionId":"1356655","versionStart":"2019-04-01","quote":"6° een of meer natuurlijke personen in dienst hebben of contractueel ter beschikking hebben met de nodige ervaring in de beoordeling van bemonsteringsprocedures en analyseresultaten en in de beoordeling van het technisch verslag op de praktische uitvoerbaarheid ervan;"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-9175105219c316908978b0f4","versionId":"1356655","versionStart":"2019-04-01","quote":"7° een of meer natuurlijke personen in dienst hebben of contractueel ter beschikking hebben die samen een grondige kennis en ervaring hebben om het gebruik van bodemmaterialen overeenkomstig dit hoofdstuk te garanderen;"},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-9175105219c316908978b0f4","versionId":"1356655","versionStart":"2019-04-01","quote":"8° voldoen aan een door de OVAM goedgekeurd kwaliteitsreglement dat administratieve en technische bepalingen bevat over de interne organisatie van de verhandeling van bodemmaterialen. Dat kwaliteitsreglement bevat minstens :"},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-9175105219c316908978b0f4","versionId":"1356655","versionStart":"2019-04-01","quote":"a) een procedure voor het in ontvangst nemen, het opslaan, het fysisch scheiden, het ontwateren, het reinigen en het afleveren van bodemmaterialen;"},{"id":"e14","sourceId":"flemish-vlarebo-2007","passageId":"p-9175105219c316908978b0f4","versionId":"1356655","versionStart":"2019-04-01","quote":"b) bepalingen over de opmaak van registers voor de aan- en afvoer van bodemmaterialen;"},{"id":"e15","sourceId":"flemish-vlarebo-2007","passageId":"p-9175105219c316908978b0f4","versionId":"1356655","versionStart":"2019-04-01","quote":"c) bepalingen over de opmaak van een dossier per aanvaarde partij bodemmaterialen;"},{"id":"e16","sourceId":"flemish-vlarebo-2007","passageId":"p-9175105219c316908978b0f4","versionId":"1356655","versionStart":"2019-04-01","quote":"d) bepalingen over de naleving van de codes van goede praktijk over de aanvaarding, opslag, samenvoeging, reiniging, bemonstering en analyse van bodemmaterialen;"},{"id":"e17","sourceId":"flemish-vlarebo-2007","passageId":"p-9175105219c316908978b0f4","versionId":"1356655","versionStart":"2019-04-01","quote":"9° voldoen aan een intern systeem dat de opslagplaats, het centrum of de inrichting in staat stelt de taken die opgelegd zijn door of krachtens dit besluit, correct en kwaliteitsvol uit te voeren, met inbegrip van het bijhouden van de volgende registers die ter inzage van de toezichthoudende overheid liggen :"},{"id":"e18","sourceId":"flemish-vlarebo-2007","passageId":"p-9175105219c316908978b0f4","versionId":"1356655","versionStart":"2019-04-01","quote":"a) een klachtenregister;"},{"id":"e19","sourceId":"flemish-vlarebo-2007","passageId":"p-9175105219c316908978b0f4","versionId":"1356655","versionStart":"2019-04-01","quote":"b) een register van de technische verslagen, met inbegrip van de opmerkingen van de organisatie over die technische verslagen. De technische verslagen worden gedurende vijf jaar bewaard;"},{"id":"e20","sourceId":"flemish-vlarebo-2007","passageId":"p-9175105219c316908978b0f4","versionId":"1356655","versionStart":"2019-04-01","quote":"c) een register van de grondverzettoelatingen. De grondverzettoelatingen worden gedurende vijf jaar bewaard;"}],"actor":{"text":"Permitted intermediate storage facility, soil cleaning centre or dredging-sediment storage and treatment facility","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13","e14","e15","e16","e17","e18","e19","e20"]},"action":{"text":"Must satisfy specified legal form, establishment, staffing and other recognition conditions to obtain and retain recognition.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13","e14","e15","e16","e17","e18","e19","e20"]},"limitations":["Unreviewed research from archived Codex version 1356655. Verify authentic publication, effective period, linked Bodemdecreet provisions, amendments and the particular actor/site facts before applying. Empty arrays do not establish absence of conditions or exceptions.","No executable rule, eligibility determination or government submission.","This is not a comprehensive recognition checklist; all article 203 clauses and permit conditions require review."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-04-01","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13","e14","e15","e16","e17","e18","e19","e20"],"note":"Start of the archived Codex Vlaanderen version of Art. 203, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-90f0dda3-905c-4ef8-b819-af9953f85f5c

- inputSha256: `262ed34f79247d48aa0dd6eb6c20428b1def747e67d9822bef6d2050155f934d`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-eeeabbe6dafc466a262bbee6 (cited), flemish-vlarebo-2007/p-4d343ab115e6fd7dbf38a67b (cited), flemish-vlarebo-2007/p-fc367ee86cefd5d6ad7dd205 (context), flemish-vlarebo-2007/p-81a5676c58d5407c79e14f09 (context), flemish-vlarebo-2007/p-e24bb05df6e631048bfbff36 (cited), flemish-vlarebo-2007/p-9ea72b40db9c4c1c18c93460 (context), flemish-vlarebo-2007/p-045c5f5572680210762615d0 (cited), flemish-vlarebo-2007/p-1e70de2eca711eb88111f819 (context), flemish-vlarebo-2007/p-a36ebf905007965a674c6c84 (cited), flemish-vlarebo-2007/p-9175105219c316908978b0f4 (context), flemish-vlarebo-2007/p-a37bd0d900424041353bf417 (context), flemish-vlarebo-2007/p-f80ce151c8ea2359416d4352 (cited), flemish-vlarebo-2007/p-66cf8286c6f6643e76f6267d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-90f0dda3-905c-4ef8-b819-af9953f85f5c","kind":"deadline","title":"VLAREBO art. 201 § 5: dewatered sediment from a temporary bank deposit removed or used within 120 days after ordinary dredging or clearing works","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-4d343ab115e6fd7dbf38a67b","versionId":"1356640","versionStart":"2019-04-01","quote":"§ 5. De ontwaterde bagger- of ruimingspecie wordt uiterlijk 120 dagen na de beëindiging van de bagger- of ruimingswerken afgevoerd of gebruikt conform artikel 190 tot en met 192."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-e24bb05df6e631048bfbff36","versionId":"1356640","versionStart":"2019-04-01","quote":"§ 1. Voorafgaand aan de bagger- of ruimingswerken wordt een technisch verslag opgemaakt. De initiatiefnemer van de werken bezorgt het technisch verslag aan een erkende bodembeheerorganisatie."},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-045c5f5572680210762615d0","versionId":"1356640","versionStart":"2019-04-01","quote":"§ 3. De uitvoerder van de werken meldt de start van de werken aan een erkende bodembeheerorganisatie."},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-eeeabbe6dafc466a262bbee6","versionId":"1356640","versionStart":"2019-04-01","quote":"De code van goede praktijk voor de tijdelijke oeverdeponie voor ontwatering van bagger- en ruimingsspecie wordt op voorstel van de OVAM vastgesteld door de minister."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-a36ebf905007965a674c6c84","versionId":"1356649","versionStart":"2019-04-01","quote":"§ 3. De ontwaterde bagger- of ruimingspecie wordt uiterlijk zestig dagen na de beëindiging van de noodruiming afgevoerd of gebruikt conform artikel 190 tot en met 192."},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-f80ce151c8ea2359416d4352","versionId":"1356530","versionStart":"2019-04-01","quote":"De bepalingen van dit hoofdstuk regelen de traceerbaarheid en het gebruik van bodemmaterialen in de volgende toepassingen :"}],"actor":{"text":"Initiator (initiatiefnemer) and executor (uitvoerder) of dredging or clearing works carried out under the VLAREBO art. 201 procedure for temporary bank deposit (oeverdeponie) for dewatering. Paragraph 5 is worded passively and does not name a single responsible party.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Remove or use the dewatered dredging or clearing sediment in accordance with VLAREBO articles 190 to 192.","evidenceIds":["e1"]},"conditions":[{"text":"Applies to dredging or clearing works under art. 201 (title III, chapter XIII, section IV, subsection III, part E: procedure for temporary bank deposit for dewatering), prepared with a technical report handled by a recognised soil management organisation, with the start of works notified and the deposit made under the ministerial code of good practice; chapter XIII governs the traceability and use of soil materials (art. 159).","evidenceIds":["e2","e3","e4","e6"]}],"exceptions":[{"text":"Sediment from emergency clearing (noodruiming) follows part F instead: under art. 201/3 § 3 the dewatered sediment must be removed or used under articles 190 to 192 no later than 60 days after the end of the emergency clearing, not 120 days.","evidenceIds":["e5"]}],"timing":[{"text":"No later than 120 days after completion of dredging or clearance works.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from archived Codex version 1356640. Verify authentic publication, effective period, linked Bodemdecreet provisions, amendments and the particular actor/site facts before applying. Empty arrays do not establish absence of conditions or exceptions.","No executable rule, eligibility determination or government submission.","LR5 improvement 2026-12-16: limited the 120-day rule to the art. 201 (part E) temporary bank-deposit procedure, named the initiator and executor instead of a generic handler, and added the separate 60-day rule of art. 201/3 § 3 for emergency clearing. Art. 201 (version 1356640) and art. 201/3 (version 1356649) are in force from 1 April 2019 with no later archived version; the decree of 16 October 2026 does not amend them. The ministerial code of good practice is not archived and its content stays unknown."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-04-01","evidenceIds":["e1","e2","e3","e4","e5","e6"],"note":"Start of the archived Codex Vlaanderen version of Art. 201, Art. 201/3, Art. 159, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-9171b990-599f-4633-b210-92e067e9ce47

- inputSha256: `27a642828316a83adb65859d1d85fb2cf0eda413226671cb4078307e5e4f8321`
- dependencyDigests: `{"lk-3b97731e-7026-40a6-a1c5-6492fec690fe": "d43f93564e3fa4691db7ec17dd811cbae6adabdda7ee29e1d9e820af04f3f398"}`
- passages: flemish-vlarebo-2007/p-3d3e56c52256521450770ea3 (context), flemish-vlarebo-2007/p-211a0a16ab69d9fd54fad1d6 (cited), flemish-vlarebo-2007/p-adb0e26abd8d88e0c81e6d97 (cited), flemish-vlarebo-2007/p-81a5676c58d5407c79e14f09 (cited), flemish-vlarebo-2007/p-e24bb05df6e631048bfbff36 (context), flemish-vlarebo-2007/p-2cbe065bf1affb44895dc88f (context), flemish-vlarebo-2007/p-219013ce0d38d0a56b7e895d (cited), flemish-vlarebo-2007/p-190e473b2c77fe39c29bc926 (context), flemish-vlarebo-2007/p-eb92c516f96038dc542bba95 (context), flemish-vlarebo-2007/p-8f35e07cd7ab84c0668ecf47 (cited), flemish-vlarebo-2007/p-65f4a05bd43f104430b3bc88 (context), flemish-vlarebo-2007/p-a37bd0d900424041353bf417 (context), flemish-vlarebo-2007/p-f80ce151c8ea2359416d4352 (cited), flemish-vlarebo-2007/p-66cf8286c6f6643e76f6267d (context), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context), flemish-vlarebo-2007/p-2d72bfa64d923795dc21819e (cited), flemish-vlarebo-2007/p-e3e00eb355a6fcd537cf0338 (context), flemish-vlarebo-2007/p-6fb322968c4e242d4c43e1da (context), flemish-vlarebo-2007/p-48c01337e07fd6fc22e13b6d (cited), flemish-vlarebo-2007/p-8aa9def2dcd80669b66cd5f3 (context), flemish-vlarebo-2007/p-83846491dcfa1a85922a79e5 (context), flemish-vlarebo-2007/p-9e6b09493e23b8341d52c803 (cited), flemish-vlarebo-2007/p-79c687e0533014595ecf2efc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9171b990-599f-4633-b210-92e067e9ce47","kind":"exception","title":"VLAREBO art. 197 (version from 1 April 2019): for the use of less than 250 m3 of soil materials that meet arts. 161, § 1 and 162 or arts. 168 and 169, the soil management report may be issued under the small-quantities procedure of arts. 198 and 199 instead of arts. 192 and 196","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-211a0a16ab69d9fd54fad1d6","versionId":"1356629","versionStart":"2019-04-01","quote":"In afwijking van artikel 192 en 196 kan voor het gebruik van een hoeveelheid bodemmaterialen die kleiner dan 250 m3 is en die voldoet aan de voorwaarden, vermeld in artikel 161, § 1, en artikel 162, of aan de voorwaarden, vermeld in artikel 168 en 169, voor de uitreiking van een bodembeheerrapport de procedure, vermeld in artikel 198 en 199, gevolgd worden."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-adb0e26abd8d88e0c81e6d97","versionId":"1356631","versionStart":"2019-04-01","quote":"De uitvoerder van de werken bezorgt een ontvangstverklaring aan de erkende bodembeheerorganisatie, de erkende tussentijdse opslagplaats, het erkende grondreinigingscentrum of de erkende inrichting voor de opslag en behandeling van bagger- en ruimingsspecie die de grondverzettoelating heeft uitgereikt."},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-81a5676c58d5407c79e14f09","versionId":"1356633","versionStart":"2019-04-01","quote":"Op basis van de ontvangstverklaring en een lijst met verschillende bestemmingen reikt de erkende bodembeheerorganisatie, de erkende tussentijdse opslagplaats, het erkende grondreinigingscentrum of de erkende inrichting voor de opslag en behandeling van bagger- en ruimingsspecie een bodembeheerrapport uit."},{"id":"e4","sourceId":"flemish-vlarebo-2007","passageId":"p-81a5676c58d5407c79e14f09","versionId":"1356633","versionStart":"2019-04-01","quote":"De uitvoerder van de werken bezorgt een kopie van het bodembeheerrapport aan de initiatiefnemer van de werken."},{"id":"e5","sourceId":"flemish-vlarebo-2007","passageId":"p-219013ce0d38d0a56b7e895d","versionId":"1356532","versionStart":"2019-04-01","quote":"Er wordt nagegaan of aan de voorwaarden, vermeld in paragraaf 1, is voldaan aan de hand van een technisch verslag."},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-8f35e07cd7ab84c0668ecf47","versionId":"1356539","versionStart":"2019-04-01","quote":"Er wordt nagegaan of aan de voorwaarden, vermeld in paragraaf 1 tot en met paragraaf 3, is voldaan aan de hand van een technisch verslag."},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-f80ce151c8ea2359416d4352","versionId":"1356530","versionStart":"2019-04-01","quote":"De bepalingen van dit hoofdstuk regelen de traceerbaarheid en het gebruik van bodemmaterialen in de volgende toepassingen"},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-2d72bfa64d923795dc21819e","versionId":"1494947","versionStart":"2024-09-01","quote":"uitvoerder van de werken : de natuurlijke persoon of rechtspersoon die de werken uitvoert in opdracht en voor rekening van de initiatiefnemer van de werken;"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-48c01337e07fd6fc22e13b6d","versionId":"1356544","versionStart":"2019-04-01","quote":"Voor het gebruik van bodemmaterialen als bodem en voor het gebruik van bodemmaterialen voor bouwkundig bodemgebruik en in een vormvast product wordt een technisch verslag opgemaakt en worden een grondverzettoelating en een bodembeheerrapport uitgereikt, behalve in de volgende gevallen :"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-48c01337e07fd6fc22e13b6d","versionId":"1356544","versionStart":"2019-04-01","quote":"1° de bodemmaterialen zijn afkomstig van een niet-verdachte grond en het volume bodemmaterialen dat uitgegraven, gebaggerd of geruimd wordt of afkomstig is van het triëren en wassen van een oogst uit de vollegrond, bedraagt minder dan 250 m3;"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-48c01337e07fd6fc22e13b6d","versionId":"1356544","versionStart":"2019-04-01","quote":"2° de bodemmaterialen zijn afkomstig van een verdachte grond, het volume bodemmaterialen dat uitgegraven, gebaggerd of geruimd wordt, bedraagt minder dan 250 m3 en de bodemmaterialen worden binnen de kadastrale werkzone gebruikt volgens de code van goede praktijk over het gebruik van bodemmaterialen binnen een kadastrale werkzone;"},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-48c01337e07fd6fc22e13b6d","versionId":"1356544","versionStart":"2019-04-01","quote":"3° de bodemmaterialen worden binnen de zone voor het gebruik ter plaatse opnieuw gebruikt volgens de code van goede praktijk over het gebruik van bodemmaterialen binnen een zone voor het gebruik ter plaatse;"},{"id":"e13","sourceId":"flemish-vlarebo-2007","passageId":"p-48c01337e07fd6fc22e13b6d","versionId":"1356544","versionStart":"2019-04-01","quote":"4° de bodemmaterialen worden uitgegraven, gebaggerd of geruimd in het kader van de uitvoering van een bodemsaneringsproject en worden gebruikt volgens de voorwaarden van het conformiteitsattest van het bodemsaneringsproject of het beperkt bodemsaneringsproject."},{"id":"e14","sourceId":"flemish-vlarebo-2007","passageId":"p-48c01337e07fd6fc22e13b6d","versionId":"1356544","versionStart":"2019-04-01","quote":"In afwijking van de gevallen, vermeld in het eerste lid, 1° en 2°, wordt toch een technisch verslag opgemaakt en worden een grondverzettoelating en een bodembeheerrapport uitgereikt als de bodemmaterialen afkomstig zijn van een partij die is samengesteld uit verschillende kleine partijen uitgegraven bodem, bagger- en ruimingsspecie of bentonietslib die van herkomst verschillen, en als het totale volume van de samengestelde partij bodemmaterialen groter is of was dan 250 m3."},{"id":"e15","sourceId":"flemish-vlarebo-2007","passageId":"p-9e6b09493e23b8341d52c803","versionId":"1356555","versionStart":"2019-04-01","quote":"Met behoud van de toepassing van het eerste lid wordt de grondverzettoelating bij de procedure kleine hoeveelheden, vermeld in artikel 197 tot en met 199, uitgereikt op basis van een verklaring dat de bodemmaterialen op verschillende bestemmingen geleverd zullen worden."}],"actor":{"text":"Not named: art. 197 is passive ('kan ... de procedure, vermeld in artikel 198 en 199, gevolgd worden'). In the art. 198-199 procedure the works contractor (uitvoerder van de werken, art. 158, 10°) delivers the receipt declaration to the recognised soil management organisation, recognised intermediate storage site, recognised soil-cleaning centre or recognised dredging-spoil storage and treatment facility that issued the soil-moving permit (grondverzettoelating) (art. 198); the recognised soil management organisation, intermediate storage site, soil-cleaning centre or dredging-spoil facility issues the soil management report (art. 199); and the works contractor sends a copy of it to the initiator of the works.","evidenceIds":["e1","e2","e3","e4","e8"]},"action":{"text":"The soil management report may ('kan') be issued under the procedure of arts. 198 and 199 instead of arts. 192 and 196: on the basis of the receipt declaration and a list of different destinations, the recognised body issues the soil management report (art. 199). The option changes the procedure for issuing the report; it does not lift the soil management report where art. 173 requires one.","evidenceIds":["e1","e2","e3","e9"]},"conditions":[{"text":"The quantity of soil materials used is less than 250 m3 ('kleiner dan 250 m3').","evidenceIds":["e1"]},{"text":"A soil management report is required for the use (art. 173): none of the four exemptions of art. 173, first paragraph applies, or its second paragraph brings the technical report, the soil-moving permit and the soil management report back for points 1° and 2° because the materials come from a composite batch of small batches of different origin whose total volume is or was more than 250 m3. The exemptions are: (1°) less than 250 m3 excavated, dredged or cleared from non-suspect land, or from sorting and washing a harvest; (2°) less than 250 m3 excavated, dredged or cleared from suspect land and used within the cadastral work zone under its code of good practice; (3°) reuse within the zone for on-site use under its code of good practice; (4°) materials of a soil remediation project used under its conformity certificate.","evidenceIds":["e9","e10","e11","e12","e13","e14"]},{"text":"The 250 m3 of art. 173, first paragraph, 1° and 2° is the volume excavated, dredged or cleared; the 250 m3 of art. 197 is the quantity used.","evidenceIds":["e1","e10","e11"]},{"text":"The soil materials meet either the conditions of art. 161, § 1 and art. 162 (use as soil) or the conditions of arts. 168 and 169 (structural soil use or use in a form-stable product).","evidenceIds":["e1"]},{"text":"Where the documents of art. 173 are required, compliance with art. 161, § 1 and with art. 168, §§ 1 to 3 is checked by means of a technical report (art. 161, § 4; art. 168, § 5).","evidenceIds":["e5","e6","e9"]},{"text":"Scope: chapter on the traceability and use of soil materials as soil, for structural soil use or in a form-stable product (art. 159).","evidenceIds":["e7"]},{"text":"In this procedure the soil-moving permit is issued on the basis of a declaration that the soil materials will be delivered to different destinations, without prejudice to the first paragraph of art. 182, § 2 (art. 182, § 2, second paragraph).","evidenceIds":["e15"]}],"quantities":[{"text":"Less than 250 m³.","evidenceIds":["e1"]}],"limitations":["Unreviewed research from archived Codex version 1356629. Check authentic publication, effective period, linked Bodemdecreet provisions, amendments and the particular actor/site facts before applying. Empty arrays do not establish absence of conditions or exceptions.","Art. 197 stands in the sub-section 'Procedure voor kleine hoeveelheden' and derogates from the receipt-declaration procedures of arts. 192 and 196. No ACTIVE record states arts. 192 or 196, so no EXCEPTION_TO link is added. Arts. 161, 162, 168 and 169 are not restated here. Text read in the archived Codex Vlaanderen consolidation of VLAREBO: arts. 197, 198, 199, 192 and 196 in versions from 1 April 2019, open-ended; no later or future version of these articles is archived. The Codex consolidation is a reading aid; the Belgian Official Gazette was not checked.","LR5 improvement 2026-12-23: following blind Opus review claude-w25-rev-a (ACTOR, MAJOR) and the GPT-6.2 and Opus reviews (COVERAGE, CONDITIONS, ACTOR, SCOPE), the invented actor 'Person using qualifying soil materials' was replaced by the passive reading of art. 197 with the art. 198-199 roles quoted (works contractor, issuing body, initiator); the strict volume bound and the alternative condition sets are now conditions; the technical-report check of arts. 161, § 4 and 168, § 5 and the art. 159 scope were added; the title names art. 197. The formal review no longer binds this digest and was set to null. Arts. 159, 161, 162, 168, 169, 182, 192, 196, 197, 198 and 199 re-read.","Arts. 161, § 4 and 168, § 5 do not themselves mention the exemptions of art. 173; how compliance is checked for exempt small volumes is not stated in the articles read and is unknown here.","LR5 improvement 2026-12-23 (second): following an Opus initial review (claude-20261223-rv17a), added the art. 173 condition that a soil management report is required, the difference between the two 250 m3 volumes and the art. 182, § 2 declaration of different destinations.","No executable rule, eligibility determination or government submission."],"relationships":[{"type":"DEPENDS_ON","target":"lk-3b97731e-7026-40a6-a1c5-6492fec690fe","evidenceIds":["e9"],"note":"Art. 173, stated in the target, decides whether a soil management report is required at all; art. 197 only changes how it is issued."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-09-01","evidenceIds":["e8"],"note":"Start of the archived Codex Vlaanderen version of Art. 158, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-92d8806c-9040-4ca7-9126-263465fb5fbe

- inputSha256: `7f70206d5f9dc8db24959da92bc1df9b6284cdd1fec2f9307aa483bd793da002`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-d51e6320535e3c235707adbb (context), flemish-vlarebo-2007/p-56a4495dc08fc48abf8b4324 (cited), flemish-vlarebo-2007/p-ab2558b6b1938b7455993fdc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-92d8806c-9040-4ca7-9126-263465fb5fbe","kind":"obligation","title":"VLAREBO: project amendments for nonconforming submission","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-56a4495dc08fc48abf8b4324","versionId":"1356521","versionStart":"2019-04-01","quote":"§ 1. Als de OVAM van oordeel is dat het bodemsaneringsproject niet conform de vereisten van artikel 47 tot en met 48 van het Bodemdecreet werd opgesteld, en de procedure, vermeld in artikel 49 van het Bodemdecreet, niet werd nageleefd, legt ze aanvullingen op of wijzigingen aan het bodemsaneringsproject op."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-56a4495dc08fc48abf8b4324","versionId":"1356521","versionStart":"2019-04-01","quote":"Als de OVAM aanvullingen of wijzigingen oplegt, kan ze een termijn bepalen waarbinnen het aangepaste bodemsaneringsproject aan de OVAM moet worden bezorgd. Het aangepast bodemsaneringsproject wordt aan de OVAM bezorgd op dezelfde wijze als vermeld in artikel 77 van dit besluit."}],"actor":{"text":"OVAM and commissioning party of remediation project","evidenceIds":["e1","e2"]},"action":{"text":"If project does not conform to articles 47–48 and procedure article 49 was not followed, OVAM imposes additions or changes; adapted project submitted using article 77 procedure.","evidenceIds":["e1","e2"]},"timing":[{"text":"OVAM may set a deadline.","evidenceIds":["e1","e2"]}],"limitations":["Unreviewed research from archived Codex version 1356521. Verify authentic publication, effective period, linked Bodemdecreet provisions, amendments and the particular actor/site facts before applying. Empty arrays do not establish absence of conditions or exceptions.","No executable rule, eligibility determination or government submission."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-04-01","evidenceIds":["e1","e2"],"note":"Start of the archived Codex Vlaanderen version of Art. 89, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-06c887cf-b9c5-42a8-a577-8b3863a75cff

- inputSha256: `32049b9195613852464d27b5a2a4adf5d81436b2511d2445817bc465a2cafbb9`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-a2300d3a73ff4ef366d18961 (context), flemish-vlarem-ii-1995/p-a4f55eb337eb0996be2c044a (cited), flemish-vlarem-ii-1995/p-58194de3c671807a6bd4c83c (context), flemish-vlarem-ii-1995/p-f9fb10f1e3e08219f3e41c81 (context), flemish-vlarem-ii-1995/p-3635f90ffdd36990cb507b64 (cited), flemish-vlarem-ii-1995/p-deeabd71f8da32adc8be24fc (cited), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-1da3ef29fe149a95025b832b (context), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-628a88590184136c92f453f6 (cited), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-eebc543041c06a7aaa448dce (context), flemish-vlarem-ii-1995/p-4a2fc2b0a87252a938eb9ad4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-06c887cf-b9c5-42a8-a577-8b3863a75cff","kind":"obligation","title":"VLAREM II art. 5.6.1.1.10, first subparagraph, 1° to 3° (storage of flammable liquids, section 5.6.1, version from 1 January 2025): when fixed tanks and tank vehicles are filled, the necessary measures are taken to prevent spills of flammable liquids and pollution of soil, groundwater and surface water, the supply hose is connected to the tank or pipe opening by a screw coupling or equivalent system, and every filling takes place under the supervision of the operator or its appointee, organised so that the filling can be controlled and, in an incident, intervention is immediate","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f55eb337eb0996be2c044a","versionStart":"2025-01-01","quote":"ART. 5.6.1.1.10. (vanaf 2025-01-01)\nMet betrekking tot het vullen van de vaste houders en tankwagens gelden de volgende regels:"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f55eb337eb0996be2c044a","versionStart":"2025-01-01","quote":"1° de nodige maatregelen worden getroffen om het morsen van brandbare vloeistoffen en verontreiniging van de bodem, het grond- en oppervlaktewater te voorkomen;\n2° de soepele slang, die dient voor het bevoorraden, wordt door een toestel met schroefkoppeling of een gelijkwaardig systeem met de opening van de houder of van de kanalisatie verbonden;\n3° elke vulverrichting gebeurt onder het toezicht van de exploitant of zijn aangestelde; dit toezicht wordt zo georganiseerd dat de vuloperatie kan gecontroleerd worden en in geval van een incident onverwijld kan worden ingegrepen;"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3635f90ffdd36990cb507b64","versionStart":"2015-06-01","quote":"Deze afdeling is van toepassing op de opslagplaatsen voor brandbare vloeistoffen zoals ingedeeld in rubriek 6.4 van de indelingslijst."},{"id":"e4","sourceId":"flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03","passageId":"p-628a88590184136c92f453f6","versionId":"1553166","versionStart":"2026-11-03","quote":"Voor de subrubricering van vloeibare brandstoffen moet evenwel uitsluitend met het gevarenpictogram GHS02 rekening gehouden worden. Vloeibare brandstoffen die niet gekenmerkt worden door gevarenpictogram GHS02, worden ingedeeld in rubriek 6.4 in plaats van in rubriek 17.3."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-deeabd71f8da32adc8be24fc","versionStart":"2015-06-01","quote":"§2. De kortstondige opslag samenhangend met het vervoer over de weg, per spoor, over binnenwateren of zeewateren of door de lucht, met inbegrip van laden en lossen en de overbrenging naar of van een andere tak van vervoer in havens, op kaden of in spoorwegemplacementen is niet onderworpen aan de voorschriften van dit besluit."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-deeabd71f8da32adc8be24fc","versionStart":"2015-06-01","quote":"Wanneer de vloeistoffen, vermeld in dit besluit, echter worden opgeslagen in opslagplaatsen die gelegen zijn in havens, langs kaden of spoorwegemplacementen en die bestemd zijn om regelmatig dergelijke vloeistoffen kortstondig op te slaan, dan zijn deze opslagplaatsen wel onderworpen aan de voorschriften van dit besluit."}],"actor":{"text":"The operator (exploitant) or its appointee supervises every filling (3°); 1° and 2° are worded in the passive and name no addressee.","evidenceIds":["e2"]},"action":{"text":"Takes the necessary measures against spills and soil and water pollution, connects the supply hose by a screw coupling or equivalent system, and supervises every filling.","evidenceIds":["e2"]},"conditions":[{"text":"Applies to the filling of fixed tanks and tank vehicles.","evidenceIds":["e1"]},{"text":"Supervision is organised so that the filling operation can be controlled and, in case of an incident, intervention is immediate.","evidenceIds":["e2"]},{"text":"Section 5.6.1 applies to storage places for flammable liquids classified under rubric 6.4 of the classification list (art. 5.6.1.1.1, § 1). The rubric 17 note classifies liquid fuels without the GHS02 pictogram under rubric 6.4 instead of rubric 17.3; a GHS02-labelled fuel stays under rubric 17.3 and chapter 5.17.","evidenceIds":["e3","e4"]}],"exceptions":[{"text":"Short-term storage linked to transport by road, rail, inland or sea waterway or air, including loading, unloading and transfer to or from another mode of transport in ports, on quays or in railway yards, is not subject to the decree (art. 5.6.1.1.1 § 2); stores in ports, along quays or in railway yards meant for the regular short-term storage of such liquids remain subject to it.","evidenceIds":["e5","e6"]}],"timing":[{"text":"Article version from 1 January 2025; each filling operation.","evidenceIds":["e1","e2"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995, SHA-256 1acee144…), plain text without version IDs. Arts. 5.6.1.1.10 and 5.6.1.1.11 are shown in the version 'vanaf 2025-01-01'; the Codex consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists both as '01/01/2025 - ...' (no end date). The Gazette text of the amending decree was not read.","Classification follows the classification list (annex 1 to VLAREM II, chapter 1.1bis, from 23 February 2017): rubric 6.4 or, for GHS02-labelled liquid fuels, rubric 17.3 (see lk-894d0923-9d42-41ab-b4b4-16f2cb2c1a56 and lk-220d70e6-d147-496a-839b-95f0be4b5c32). Whether a contractor's diesel tank at a depot falls under section 5.6.1 or chapter 5.17 depends on its label, and whether it is classified at all depends on its capacity; neither is checked here.","Art. 5.6.1.1.10 is split over these records: 1° to 3° lk-06c887cf-b9c5-42a8-a577-8b3863a75cff, 4° and 5° lk-57e864a3-be7a-4044-aa87-54c59134ef8f, 8° lk-6a9d4a99-4c1b-4195-bad7-ad275d738a2c; 6° with the second and third subparagraphs is lk-5f84b062-f9e1-4feb-a678-7d58a64c0f4a; 7° (atmospheric pressure and vent pipework) has no record. Art. 5.6.1.1.11 is lk-e460f98a-b51e-4912-bf86-d08ea661c13b. The rubric 17 counterpart is art. 5.17.4.1.16 (lk-6770bd2c-a40f-43f3-9631-4a31c8e288d1).","LR5 improvement 2026-12-23: split from the compound record lk-4fb45f9d-1fb6-4fa5-9d13-2cf5b3751ea6, which a blind Opus initial review (claude-w25-rev-b) and a GPT-6.2 initial review (chatgpt-lr7c-20261220-1725-7e4c) found joined independent filling, equipment, change-of-liquid and overfill-system construction duties of arts. 5.6.1.1.10 and 5.6.1.1.11; this record states the filling-operation duties of 1° to 3°. Quotations re-checked against the archived VLAREM II text. The original keeps its text and history.","LR5 improvement 2026-12-24 (Opus, claude-w25-imp): added the art. 5.6.1.1.1 § 2 exclusion of short-term storage linked to transport, raised by a blind Opus initial review (claude-w25-rev-a); quotations re-checked against the archived VLAREM II text.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-4fb45f9d-1fb6-4fa5-9d13-2cf5b3751ea6","evidenceIds":["e1"],"note":"Atomic successor: art. 5.6.1.1.10, first subparagraph, 1° to 3°."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e4"],"note":"Start of the archived Codex Vlaanderen version of Art. Rubriek 16 tot 18.7, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-0742d036-58cb-4021-b4e6-16883d5e5601

- inputSha256: `92a7affaab4b6bd6df860f45a42d6fd4dc881df74b093887e0d81354be093760`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-e34e35e36fab786bdbe3d08f (context), flemish-vlarem-ii-1995/p-5e75c9b3a7d2fea8074c69f0 (cited), flemish-vlarem-ii-1995/p-f01e6967e8f867c828a14ee3 (context), flemish-vlarem-ii-1995/p-c4c3a4e6ec867ac8165b6d9a (context), flemish-vlarem-ii-1995/p-f55d437c2e7c034ca9618721 (cited), flemish-vlarem-ii-1995/p-85f270c0bb172700c3389b8d (cited), flemish-vlarem-ii-1995/p-b3b0d39011865907aed60ac5 (context), flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03/p-9691dbddea79ed479596f1e5 (context), flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03/p-ed608898a619ca194c9ecd1c (cited), flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03/p-ee0280d08b9e5c6b36bd2608 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0742d036-58cb-4021-b4e6-16883d5e5601","kind":"obligation","title":"VLAREM II art. 5.61.2, § 2 (version from 1 October 2019), rubric 61 intermediate storage sites for excavated soil: unless the environmental permit or VLAREM II provides otherwise, a calibrated weighbridge with automatic registration is installed and used, calibrated under the Act of 16 June 1970, and supplying lorries may enter only over the working weighbridge","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5e75c9b3a7d2fea8074c69f0","versionStart":"2019-10-01","quote":"§ 2. Tenzij anders bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit of dit besluit is de installatie en het gebruik van een geijkte weegbrug met automatische registratie ver­plicht."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5e75c9b3a7d2fea8074c69f0","versionStart":"2019-10-01","quote":"De ijking gebeurt overeenkomstig de wet van 16 juni 1970 betreffende de meeteenheden, de meet­standaarden en de meetwerktuigen."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-5e75c9b3a7d2fea8074c69f0","versionStart":"2019-10-01","quote":"De toegang van de aanvoerende vracht­wagens is slechts toegelaten over de in werking zijnde weegbrug."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f55d437c2e7c034ca9618721","versionStart":"2019-04-01","quote":"§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen ingedeeld onder rubriek 61 van de indelingslijst."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-85f270c0bb172700c3389b8d","versionStart":"2019-04-01","quote":"§ 2. De voorschriften van dit hoofdstuk gelden onverminderd de bepalingen van het Bodemdecreet van 27 oktober 2006."},{"id":"e6","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"Dit zijn permanente inrichtingen (die langer dan 1 jaar in exploitatie zullen zijn) voor grondpartijen die er tijdelijk worden gestockeerd."},{"id":"e7","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"61.2 | tussentijdse opslagplaats voor uitgegraven bodem die voldoet aan de bepalingen voor het gebruik van bodemmaterialen, vermeld in het Bodemdecreet van 27 oktober 2006 en het VLAREBO-besluit van 14 december 2007"},{"id":"e8","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"61.2 | 1° | | | met een capaciteit van 1000 m³ tot en met 10.000 m³ | 3"},{"id":"e9","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"61.2 | 2° | | | met een capaciteit van meer dan 10.000 m³ | 2"}],"actor":{"text":"The operator of an intermediate storage site for excavated soil classified under rubric 61.","evidenceIds":["e1","e4"]},"action":{"text":"Installs and uses a calibrated weighbridge with automatic registration, calibrated under the Act of 16 June 1970 on units, standards and measuring instruments, and lets supplying lorries enter only over the weighbridge while it is working.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Scope: chapter 5.61 of VLAREM II applies only to installations classified under rubric 61 (art. 5.61.1, § 1) and applies without prejudice to the Soil Decree of 27 October 2006 (art. 5.61.1, § 2).","evidenceIds":["e4","e5"]},{"text":"Rubric 61 (version from 3 November 2026) covers intermediate storage sites for excavated soil that meets the soil-use rules of the Soil Decree and VLAREBO, being permanent installations (in operation for more than one year) where batches of soil are stored temporarily; capacity 1,000 to 10,000 m³ is class 3 and more than 10,000 m³ class 2.","evidenceIds":["e6","e7","e8","e9"]}],"exceptions":[{"text":"The environmental permit for the operation of the classified installation, or VLAREM II itself, provides otherwise.","evidenceIds":["e1"]},{"text":"Not rubric 61 (and so not chapter 5.61): a store that will not be in operation for more than one year, for example a stockpile of excavated soil kept only for the duration of a shorter construction site, and a store below 1,000 m³, for which rubric 61.2 lists no class.","evidenceIds":["e6","e8"]}],"limitations":["LR5 improvement 2026-12-16: split from the compound record lk-720dbea7-a8b0-4693-ab57-e1c5ea2475a9 after the blind Opus initial reviews of package lp-532444defb52af1c39d4d0dc (sessions run-lr5-opus-w19-5324-a and run-lr5-opus-w19-5324-b); this successor holds only § 2 with its permit and VLAREM II reservation; the access rule is part of the same weighbridge duty. § 1 is held in lk-a0912737-19f2-454d-9213-804b6849cc55.","Force (checked 2026-12-16): the Codex Vlaanderen copies of VLAREM II of 10 and 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-10 and -2026-12-13; art. 5.61.2: passages p-9bc2d730b4bff7b2451ec9cb and p-7079dc0bbc14933c3472bd76; art. 5.61.1: passages p-f15c11627a3104381b8f3e6d and p-bfb3e9b31ae9de5f631be26a) list art. 5.61.2 and art. 5.61.1 in the version from 1 October 2019 (art. 5.61.1: 1 April 2019) with no end date and no later or future version, and their article text is identical to the quoted copy. The authentic Belgian Official Gazette text and the amending decrees were not read.","Chapter 5.61 was replaced by the decree of 21 September 2018, art. 7, in force 1 April 2019 (table of contents passage p-a242b52e44507a68f0a8900b). A search of the 13 December 2026 Codex copy for references to chapter 5.61 found no transitional rule for existing installations. The rubric 61.1 row on intensive aquaculture shown between the rubric 61 heading and rubric 61.2 in the Codex source is read as a Codex artefact (see lk-9ffdf5b3-62d5-40f0-901c-02e4a0e7cce2); stores of excavated soil that does not meet the soil-use rules fall under rubric 2.1.3 (lk-f8ccf5d7-9d58-472e-8940-dbd7f30e531e).","The classification-list rows are quoted from the per-rubric Codex source flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03 (Codex article version 1553172, from 3 November 2026, no end date), whose rows keep their columns; the Codex copy of 13 December 2026 lists the same annex part in its version from 3 November 2026 with no later version (table of contents passage p-163d5435da6cc55abca26505 or p-bc153c37fcd7fc92ab859d2b). Whether a given installation is classified, and in which class, depends on facts (capacity, depth, material, permanence) that the company or its permit establishes; Flie must not conclude that a company or site is classified.","No VLAREM II provision that derogates from art. 5.61.2, § 2 was identified; the reservation 'of dit besluit' is stated as in the text. The Act of 16 June 1970 was not read.","Research proposition only, not validated, not legal advice and not an executable rule; empty arrays do not establish the absence of conditions, exceptions or deadlines, and it does not establish that a company, site or installation is covered or complies."],"relationships":[{"type":"SPLIT_FROM","target":"lk-720dbea7-a8b0-4693-ab57-e1c5ea2475a9","evidenceIds":["e1","e3"],"note":"Atomic successor for art. 5.61.2, § 2 (weighbridge)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e6","e7","e8","e9"],"note":"Start of the archived Codex Vlaanderen version of Art. Rubriek 57 tot 63, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-10255010-6550-492b-b523-c8ef9d908bce

- inputSha256: `ff176118c915f53aff66c88c20825e13d39416aa94ddb8ae9b3299658f8be9f0`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-b4dbfe22fa7a2198b2b48bf1 (context), flemish-vlarem-ii-1995/p-37bd316972335af936c808b0 (cited), flemish-vlarem-ii-1995/p-ab56b748e24d114362314115 (cited), flemish-vlarem-ii-1995/p-bc87d190ff4073343abfa7d3 (cited), flemish-vlarem-ii-1995/p-16e1fcb40d60de99a9cb4b59 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-10255010-6550-492b-b523-c8ef9d908bce","kind":"threshold","title":"VLAREM II annex 1, classification list, rubric 19.6 (version from 3 November 2026): a store of wood, bark, reed, flax, straw or similar products is, wholly in an industrial area, class 3 above 40 m³ up to 400 m³ indoors or above 200 m³ up to 1600 m³ outdoors and class 2 above those; partly or wholly in another area, class 3 above 40 m³ up to 200 m³ indoors or above 200 m³ up to 800 m³ outdoors and class 2 above those","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-37bd316972335af936c808b0","versionStart":"2026-11-03","quote":"Art. Rubriek 19 tot 20.5. (vanaf 2026-11-03)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ab56b748e24d114362314115","versionStart":"2026-11-03","quote":"19.6. | opslagplaatsen van hout (hout, houtschors, riet, vlas (houtachtig gedeelte), stro of soortgelijke producten), met uitzondering van de opslagplaatsen, vermeld in rubriek 48, met een capaciteit van:\n1° | als de inrichting volledig is gelegen in een industriegebied:\na) | meer dan 40 m3 tot en met 400 m3 in een lokaal | 3\nb) | meer dan 200 m³ tot en met 1600 m3 in openlucht | 3\nc) | meer dan 400 m3 in een lokaal | 2 | T\nd) | meer dan 1600 m3 in openlucht | 2 | T"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ab56b748e24d114362314115","versionStart":"2026-11-03","quote":"2° | als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied:\na) | meer dan 40 m3 tot en met 200 m3 in een lokaal | 3"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-bc87d190ff4073343abfa7d3","versionStart":"2026-11-03","quote":"b) | meer dan 200 m³ tot en met 800 m3 in openlucht | 3\nc) | meer dan 200 m3 in een lokaal | 2 | T\nd) | meer dan 800 m3 in openlucht | 2 | T"}],"actor":{"text":"The operator of a store of wood, bark, reed, flax (woody part), straw or similar products, for example a carpentry, timber-frame or roofing company storing them at its yard or workshop.","evidenceIds":["e2","e3"]},"action":{"text":"Classifies the wood store under rubric 19.6 by volume, indoor or outdoor storage and the area it lies in.","evidenceIds":["e2","e3","e4"]},"conditions":[{"text":"Wholly in an industrial area: indoors above 40 m³ up to 400 m³ class 3 and above 400 m³ class 2; outdoors above 200 m³ up to 1600 m³ class 3 and above 1600 m³ class 2.","evidenceIds":["e2"]},{"text":"Wholly or partly in another area: indoors above 40 m³ up to 200 m³ class 3 and above 200 m³ class 2; outdoors above 200 m³ up to 800 m³ class 3 and above 800 m³ class 2.","evidenceIds":["e3","e4"]}],"exceptions":[{"text":"Stores listed in rubric 48 are excluded.","evidenceIds":["e2"]}],"timing":[{"text":"Rubric block in its version from 3 November 2026.","evidenceIds":["e1"]}],"quantities":[{"text":"40, 200, 400, 800 and 1600 m³.","evidenceIds":["e2","e3","e4"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); the rubric block is headed 'Art. Rubriek 19 tot 20.5. (vanaf 2026-11-03)'. The table of contents of the later Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) still lists 'Rubriek 19 tot 20.5. (03/11/2026 - ...)' with no end date or later version. Later amendments and the authentic annex in the Belgian Official Gazette were not verified.","The classification list (annex 1 to VLAREM II, 'BIJLAGE 1. INDELINGSLIJST') is extracted as table rows separated by '|' (rubric | description | class | remarks | coordinator | environmental management system | VLAREBO); the passage index mechanically labels these rows 'Art. 5.59.1.2 §3', which is an extraction artefact and not the legal locator. Empty cells and row breaks were read from the extraction and must be checked in the authentic annex.","The rubric 19 title exception for processing wood linked to actual building or demolition works (lk-ad1da95c-…) concerns processing, not storage at a yard; whether a stock on a building site is a 'store' was not addressed. The 2° rows run across two passages; the split was joined by reading both.","Whether a classified installation of class 1 or 2 needs an environmental permit and one of class 3 a notification follows from the decree of 25 April 2014 and DABM, not from this passage; the class shown here is not by itself proof of permit status, and an existing permit may set other conditions.","LR5 improvement 2026-12-23: after two blind Opus reviews (claude-w25-rev-a and -b), the actor is the operator of any such store (the rubric does not depend on the trade), and the force limitation records the Codex listing of 13 December 2026.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e1","e2","e3","e4"],"note":"Start of the archived Codex Vlaanderen version of Art. 5.59.1.2, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-1129938a-9706-4715-98d3-de5154ae4b72

- inputSha256: `42f8a99b5e99f35bf02998719c0d20606e0869dde326139590984cdcc6093c6d`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-a4c71208efb69baa6507bc67 (context), flemish-vlarem-ii-1995/p-cd3534fa18b591974dfbb630 (cited), flemish-vlarem-ii-1995/p-7e1ca4313060913858131773 (context), flemish-vlarem-ii-1995/p-0a44de536bb30d456572d8fd (context), flemish-vlarem-ii-1995/p-c8437b6694c06c1c54a7f209 (cited), flemish-vlarem-ii-1995/p-7eec2c4875e9011de0ce37b7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1129938a-9706-4715-98d3-de5154ae4b72","kind":"threshold","title":"VLAREM II annex 1, rubric 29.5.4 (version from 3 November 2026): installations for blasting metals or metal objects, or blasting with sand or other products, are classified by installed motive power (class 3 from 5 kW, class 2 above 200 kW in an industrial area or above 100 kW elsewhere, class 1 above 1,000 kW in an industrial area or above 500 kW elsewhere); blasting of a building or another fixed structure is excluded from the rubric; the heading of rubric 29 also takes mechanical, thermal or physical working of metal, and blasting with sand or other products, linked to the execution of actual building or demolition works out of rubric 29 as a whole","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-cd3534fa18b591974dfbb630","versionStart":"2026-11-03","quote":"29.5.4. | inrichtingen voor het stralen van metalen of voorwerpen uit metaal of stralen met zand of andere producten (uitgezonderd het stralen van een gebouw of een andere vaste constructie) met een geïnstalleerde totale drijfkracht van:"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-cd3534fa18b591974dfbb630","versionStart":"2026-11-03","quote":"1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3 | | | | O\nb) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3 | | | | O"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-cd3534fa18b591974dfbb630","versionStart":"2026-11-03","quote":"2° | a) | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | T | | | A\nb) | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | T | | | A"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-cd3534fa18b591974dfbb630","versionStart":"2026-11-03","quote":"3° | a) | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 1 | T | B | M2 | B\nb) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 1 | T | B | M2 | B"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c8437b6694c06c1c54a7f209","versionStart":"2026-11-03","quote":"29. | Metalen (zie ook rubriek 20.2) uitzondering: Het mechanisch, thermisch of fysisch bewerken van metaal, alsook het stralen met zand of andere producten, gekoppeld aan de uitvoering van eigenlijke bouw- of sloopwerken, is niet in deze rubriek ingedeeld."}],"actor":{"text":"The operator of a blasting installation (for example a contractor's own permanent blasting workshop, where the blasting is not linked to the execution of actual building or demolition works).","evidenceIds":["e1","e5"]},"action":{"text":"The blasting installation is classified in class 3, 2 or 1 of rubric 29.5.4 according to its total installed motive power and whether it lies wholly in an industrial area.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"The rubric covers installations for blasting metals or metal objects, or blasting with sand or other products, classified by total installed motive power and by location in or outside an industrial area.","evidenceIds":["e1"]}],"exceptions":[{"text":"Rubric 29 heading: mechanical, thermal or physical working of metal, and blasting with sand or other products, linked to the execution of actual building or demolition works is not classified in rubric 29, so such blasting is not classified under rubric 29.5.4 either.","evidenceIds":["e5"]},{"text":"Blasting of a building or another fixed structure is excluded from rubric 29.5.4, so façade or structure blasting on site is not classified under this rubric (other rubrics or rules may still apply).","evidenceIds":["e1"]}],"quantities":[{"text":"Class 3: 5 kW to 200 kW in an industrial area, 5 kW to 100 kW wholly or partly outside one.","evidenceIds":["e2"]},{"text":"Class 2: more than 200 kW to 1,000 kW in an industrial area, more than 100 kW to 500 kW elsewhere.","evidenceIds":["e3"]},{"text":"Class 1: more than 1,000 kW in an industrial area, more than 500 kW elsewhere.","evidenceIds":["e4"]}],"limitations":["Source: plain-text Codex Vlaanderen consolidation of VLAREM II archived with SHA-256 1acee144…dedbe744c. The classification list (annex 1, formerly VLAREM I) is embedded in this text and its rows are mechanically labelled 'Art. 5.59.1.2 §3' by the extraction; the label is wrong and the passage is annex 1 text, not art. 5.59.1.2.","Rubric 29.5.4 and the rubric 29 heading are quoted from the annex 1 version headed 'Rubriek 21 tot 29.5.10. (vanaf 2026-11-03)'. The Codex consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists that version from 3 November 2026 with no end date and holds the same wording of the rubric 29 heading and of rubric 29.5.4; the readable annex copy flemish-vlarem-ii-annex-1-rubrics-21-29-2026-11-03 (Codex version 1553168, from 3 November 2026, no end date) holds the same heading (p-e124f6fbafc4cc1bfc6c1c48). The Belgian Official Gazette texts were not read. The rows for 3° b) of rubric 29.5.3 and 29.5.4 have identical wording, so the class-1 row quoted here also occurs at the start of the passage for rubric 29.5.3.","Only the description and the class (1, 2 or 3) are read from each row; what each class requires (notification or environmental permit) follows from the Decree on the environmental permit, not read here, and the further columns (codes such as W, T, N, M, A, B, O) were not interpreted.","Not established here: whether façade blasting on site is covered by other rules (noise, dust, asbestos, waste, the Codex on well-being at work); the exclusion only takes it out of this rubric.","Whether a given site activity is classified, in which class, and who is the operator (contractor, specialised subcontractor or client) depends on the facts and on the permit or notification; Flie must not decide classification.","LR5 improvement 2026-12-23: two Opus initial reviews (claude-w25-rev-a and -b) found that the record left out the exclusion in the heading of rubric 29 (same annex 1 version, p-c8437b6694c06c1c54a7f209). It is added as an exception with its own quote (e5) and the actor example is narrowed to blasting not linked to actual building or demolition works; the currency note now rests on the 13 December 2026 consolidation.","Research proposition only (PROPOSED, review null): not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e1","e2","e3","e4","e5"],"note":"Start of the archived Codex Vlaanderen version of Art. 5.59.1.2, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-220d70e6-d147-496a-839b-95f0be4b5c32

- inputSha256: `3dd9bcbc8b510bedfe0910090cb8ad9bf9c0cbcd4d57f7dcbb0446da9151a361`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-e1a937e271eb4082f070f297 (context), flemish-vlarem-ii-1995/p-afccabccf53dbfaff318e710 (cited), flemish-vlarem-ii-1995/p-c9be80d4a82f87227ffcdeb9 (context), flemish-vlarem-ii-1995/p-87c546f5f657a7bfbdd5f52d (context), flemish-vlarem-ii-1995/p-0bf3607738fe4984153fafef (cited), flemish-vlarem-ii-1995/p-22135b35a1b520c65918ddbf (cited), flemish-vlarem-ii-1995/p-4074acbd40bc2891ff650191 (context), flemish-vlarem-ii-1995/p-fb9d2ac2e18bdd79802a42e4 (context), flemish-vlarem-ii-1995/p-32a956e5f9a96d92793b5555 (cited), flemish-vlarem-ii-1995/p-313e72fbca6825a3a6c88a65 (context), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-628a88590184136c92f453f6 (cited), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-eebc543041c06a7aaa448dce (cited), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-979e99f35465cf5f126c90a1 (cited), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-3fa0e166a226a0e54c523dab (context), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-5a57bc352109346f6caef774 (cited), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-439a3a24bfd78b059fb5da0b (context), flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03/p-1da3ef29fe149a95025b832b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-220d70e6-d147-496a-839b-95f0be4b5c32","kind":"threshold","title":"VLAREM II annex 1, classification list, rubric 17.3.2.1.1 (version from 3 November 2026): a store of gas oil, diesel, light heating oil and similar liquids with a flash point of at least 55 °C carrying the GHS02 pictogram is class 3 from 5 to 20 tonnes at the residential function of a building used mainly as a dwelling and from 100 kg to 20 tonnes for other installations, class 2 above 20 up to 500 tonnes (VLAREBO A*) and class 1 above 500 tonnes (VLAREBO B*)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-afccabccf53dbfaff318e710","versionStart":"2026-11-03","quote":"Art. Rubriek 16 tot 18.7. (vanaf 2026-11-03)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0bf3607738fe4984153fafef","versionStart":"2026-11-03","quote":"17. | Gevaarlijke stoffen Voor de toepassing van deze rubriek worden als “gevaarlijke producten” beschouwd de stoffen en de mengsels, vermeld in de CLP-verordening."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-22135b35a1b520c65918ddbf","versionStart":"2026-11-03","quote":"17.3.2. | brandgevaarlijke vloeistoffen en vaste stoffen opslagplaatsen voor vloeistoffen en vaste stoffen op basis van etikettering, gekenmerkt door het gevarenpictogram GHS02 ( )"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-22135b35a1b520c65918ddbf","versionStart":"2026-11-03","quote":"17.3.2.1.1. | gasolie, diesel, lichte stookolie en gelijkaardige vloeistoffen met een vlampunt ≥ 55 °C met een gezamenlijke opslagcapaciteit van:"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-22135b35a1b520c65918ddbf","versionStart":"2026-11-03","quote":"1° | a) | 5 ton tot en met 20 ton als de inrichting hoort bij de woonfunctie van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt | 3"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-22135b35a1b520c65918ddbf","versionStart":"2026-11-03","quote":"| b) | 100 kg tot en met 20 ton voor andere inrichtingen dan de inrichtingen, vermeld in punt a | 3"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-22135b35a1b520c65918ddbf","versionStart":"2026-11-03","quote":"2° | meer dan 20 ton tot en met 500 ton | 2 | | | | A*\n3° | meer dan 500 ton | 1 | | B | M2 | B*"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-32a956e5f9a96d92793b5555","versionStart":"2026-11-03","quote":"rubriek | omschrijving | klasse | opmer- kingen | coör- dinator | MBS | VLAREBO"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-22135b35a1b520c65918ddbf","versionStart":"2026-11-03","quote":"17.3.2.1. | ontvlambare vloeistoffen van gevarencategorie 3"},{"id":"e10","sourceId":"flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03","passageId":"p-eebc543041c06a7aaa448dce","versionId":"1553166","versionStart":"2026-11-03","quote":"17.3. | opslagplaatsen voor gevaarlijke vloeistoffen en vaste stoffen, met uitzondering van de opslagplaatsen, vermeld in rubriek 17.1, 17.4 en rubriek 48"},{"id":"e11","sourceId":"flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03","passageId":"p-5a57bc352109346f6caef774","versionId":"1553166","versionStart":"2026-11-03","quote":"17.4. | opslagplaatsen voor gevaarlijke vloeistoffen en vaste stoffen, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, en producten, gekenmerkt door gevarenpictogram GHS01, in verpakkingen met een inhoudsvermogen van maximaal 30 liter of 30 kilogram, voor zover de maximale opslag begrepen is tussen 50 kg of 50 l en 5000 kg of 5000 l | | | | | | 3"},{"id":"e12","sourceId":"flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03","passageId":"p-628a88590184136c92f453f6","versionId":"1553166","versionStart":"2026-11-03","quote":"Voor de subrubricering van vloeibare brandstoffen moet evenwel uitsluitend met het gevarenpictogram GHS02 rekening gehouden worden. Vloeibare brandstoffen die niet gekenmerkt worden door gevarenpictogram GHS02, worden ingedeeld in rubriek 6.4 in plaats van in rubriek 17.3."},{"id":"e13","sourceId":"flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03","passageId":"p-979e99f35465cf5f126c90a1","versionId":"1553166","versionStart":"2026-11-03","quote":"17.3.2.1.1. | | b) | | | 100 kg tot en met 20 ton voor andere inrichtingen dan de inrichtingen, vermeld in punt a | | 3\n17.3.2.1.1. | 2° | meer dan 20 ton tot en met 500 ton | | | | | 2 | | | | A*\n17.3.2.1.1. | 3° | meer dan 500 ton | | | | | 1 | | B | M2 | B*"}],"actor":{"text":"A contractor storing diesel or gas oil labelled with GHS02 for its machines, generators or vehicles at its yard.","evidenceIds":["e4","e6"]},"action":{"text":"Classifies the store under rubric 17.3.2.1.1 by joint storage capacity in tonnes.","evidenceIds":["e4","e5","e6","e7"]},"conditions":[{"text":"The liquid is a dangerous product under the CLP Regulation carrying the GHS02 pictogram (flammable liquid of hazard category 3 with flash point of at least 55 °C).","evidenceIds":["e2","e3","e4","e9"]},{"text":"Other installations (e.g. a company yard): 100 kg to 20 tonnes class 3; above 20 up to 500 tonnes class 2 (VLAREBO A*); above 500 tonnes class 1 (coordinator B, M2, VLAREBO B*).","evidenceIds":["e6","e7","e8","e13"]},{"text":"For sub-classifying liquid fuels only the GHS02 pictogram counts; liquid fuels without GHS02 are classified in rubric 6.4 instead of rubric 17.3.","evidenceIds":["e12"]}],"exceptions":[{"text":"At the residential function of a property mainly used as a dwelling the class 3 band starts at 5 tonnes instead of 100 kg.","evidenceIds":["e5"]},{"text":"Rubric 17.3, and so 17.3.2.1.1, excludes stores listed under rubrics 17.1, 17.4 and 48.","evidenceIds":["e10"]},{"text":"Rubric 17.4 (class 3) covers stores of dangerous liquids and solids in packagings of at most 30 litres or 30 kilograms where the maximum storage lies between 50 kg or 50 l and 5,000 kg or 5,000 l (except rubric 48 stores and GHS01 products; see lk-b0457a31-1546-4395-9b54-bfe2aa08497f). GHS02 diesel or gas oil kept only in such packagings (for example jerrycans) within that band is classified under 17.4, from 50 kg, and not under 17.3.2.1.1.","evidenceIds":["e10","e11"]}],"timing":[{"text":"Rubric block in its version from 3 November 2026.","evidenceIds":["e1"]}],"quantities":[{"text":"100 kg, 5 tonnes, 20 tonnes and 500 tonnes.","evidenceIds":["e5","e6","e7"]}],"limitations":["Force (checked 2026-12-16): the per-rubric Codex source flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 (Codex article version 1553166, from 3 November 2026, no end date) gives the same rubric 17 heading and 17.3.2.1.1 rows, and the Codex copy of 13 December 2026 lists 'Rubriek 16 tot 18.7' in its version from 3 November 2026 with no later version (table of contents passage p-163d5435da6cc55abca26505; rows in passage p-ae3c02e9130b2a642686173d). The authentic Belgian Official Gazette text was not checked.","The plain-text copy (flemish-vlarem-ii-1995) extracts the classification list as table rows separated by '|', and its passage index labels these rows 'Art. 5.59.1.2 §3', an extraction artefact. The column reading (class 3/2/1; coordinator B, MBS M2 and VLAREBO A* or B*) is confirmed by the per-rubric source, whose rows keep every column (e13). The VLAREBO letters designate risk installations only within VLAREBO art. 21 (installations whose operation began after 31 May 2015, with the art. 21 exclusions; see lk-5ad870ce-8a2c-4fe2-ae17-16438461e650).","The block heading 'Art. Rubriek 16 tot 18.7.' appears in a neighbouring assigned passage, not in the rubric 17 passages themselves; the version is inferred from it. Whether a given diesel carries GHS02 must be read from its label or safety data sheet; without GHS02 the store falls under rubric 6.4 (lk-894d0923-9d42-41ab-b4b4-16f2cb2c1a56, successor of lk-6305034e-fb96-4463-b7ee-8eb6f5ce0925). The sectoral conditions of section 5.17.4 were not re-read.","Whether a classified installation of class 1 or 2 needs an environmental permit and one of class 3 a notification follows from the decree of 25 April 2014 and DABM, not from this passage; the class shown here is not by itself proof of permit status, and an existing permit may set other conditions.","LR5 improvement 2026-12-16 (blind Opus initial reviews of package lp-65ef1edd8fa7c600a0cb3ef8, sessions run-lr5-opus-w19-65ef-a and run-lr5-opus-w19-65ef-b): added the rubric 17.3 exclusion of stores under rubrics 17.1, 17.4 and 48 and the rubric 17.4 band for small packagings (e10, e11) as exceptions, the GHS02-only rule for liquid fuels as a condition (e12), and the per-rubric rows confirming the columns (e13); updated the force and column limitations. Negative scenario: a contractor keeping 200 kg of GHS02 diesel only in jerrycans of at most 30 l is classified under 17.4, not 17.3.2.1.1; diesel without GHS02 falls under rubric 6.4.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13"],"note":"Start of the archived Codex Vlaanderen version of Art. 5.59.1.2, Art. Rubriek 16 tot 18.7, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-2bc1633e-076e-43fd-8bc3-cd16a06a8d18

- inputSha256: `5e528156ae3e84dba57a19e6a1337ec8048c32161c3e06eed09fc618a8e7dcbd`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-2b427a9bf85ba4b754856032 (context), flemish-vlarem-ii-1995/p-733c102a70f4b1750de11b3f (cited), flemish-vlarem-ii-1995/p-b6838985307d53a02042e21b (context), flemish-vlarem-ii-1995/p-b3b0d39011865907aed60ac5 (context), flemish-vlarem-ii-1995/p-1f2955f6e9808199007d67f4 (cited), flemish-vlarem-ii-1995/p-c60aaf3b2fd71ce3a2b100e8 (context), flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03/p-9691dbddea79ed479596f1e5 (context), flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03/p-ed608898a619ca194c9ecd1c (cited), flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03/p-ee0280d08b9e5c6b36bd2608 (cited), flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03/p-b1bbb00b1d1c3d048d63f800 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2bc1633e-076e-43fd-8bc3-cd16a06a8d18","kind":"obligation","title":"VLAREM II art. 5.63.2.5 (version from 1 April 2019), rubric 63 installations for the storage and dewatering of dredging or clearing spoil: unless the environmental permit provides otherwise, the operator keeps a register recording at least, for each supply, the date, provenance and origin, mode of supply and carrier, quantity and remarks including refused loads; for storage, the location of the batch; and for each removal, the destination, mode of removal and carrier, and quantity","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-733c102a70f4b1750de11b3f","versionStart":"2019-04-01","quote":"Tenzij het anders vermeld is in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, houdt de exploitant een register bij waarin ten minste de volgende gegevens worden genoteerd :"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-733c102a70f4b1750de11b3f","versionStart":"2019-04-01","quote":"1° over de aanvoer van bagger- of ruimingsspecie :\na) de datum van de aanvoer;\nb) de herkomst en oorsprong;\nc) de aanvoerwijze en, als dat van toepassing is, de vervoerder;\nd) de aangevoerde hoeveelheid;\ne) opmerkingen over de aanvoer, met inbegrip van de vermelding van de geweigerde vrachten, als dat van toepassing is;\n2° over de opslag : de plaats waar de partij opgeslagen ligt;\n3° over de afvoer van bagger- of ruimingsspecie :\na) de bestemming;\nb) de afvoerwijze en, als dat van toepassing is, de vervoerder;\nc) de afgevoerde hoeveelheid."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1f2955f6e9808199007d67f4","versionStart":"2019-04-01","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen die ingedeeld zijn in rubriek 63 van de indelingslijst."},{"id":"e4","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"63 | opslag en ontwatering van bagger- of ruimingsspecie die voldoet aan de bepalingen voor het gebruik van bodemmaterialen, vermeld in titel III, hoofdstuk XIII van het Bodemdecreet van 27 oktober 2006 en titel III, hoofdstuk XIII van het VLAREBO-besluit van 14 december 2007:"},{"id":"e5","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"Uitzondering: De tijdelijke oeverdeponie bij de ontwatering van bagger- of ruimingsspecie die wordt uitgevoerd conform titel III, hoofdstuk XIII van het VLAREBO-besluit van 14 december 2007, is niet vergunningsplichtig en is dus niet ingedeeld in deze rubriek."},{"id":"e6","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"| 1° opslag in afwachting van ontwatering | | | | 2 | O,T"},{"id":"e7","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ee0280d08b9e5c6b36bd2608","versionId":"1553172","versionStart":"2026-11-03","quote":"| 2° opslag en ontwatering | | | | 2 | O,T"}],"actor":{"text":"The operator of an installation classified under rubric 63 for the storage and dewatering of dredging or clearing spoil.","evidenceIds":["e1","e3"]},"action":{"text":"Keeps a register with at least the listed data on supply, storage and removal of dredging or clearing spoil.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Scope: chapter 5.63 of VLAREM II applies only to installations classified under rubric 63 (art. 5.63.1.1).","evidenceIds":["e3"]},{"text":"Rubric 63 (version from 3 November 2026) covers the storage and dewatering of dredging or clearing spoil that meets the soil-use rules of title III, chapter XIII of the Soil Decree and of VLAREBO; storage awaiting dewatering, and storage and dewatering, are both class 2. The rubric sets no capacity threshold.","evidenceIds":["e4","e6","e7"]}],"exceptions":[{"text":"The environmental permit for the operation of the classified installation provides otherwise.","evidenceIds":["e1"]},{"text":"Not rubric 63 (and so not chapter 5.63): the temporary bank deposit (tijdelijke oeverdeponie) used when dewatering dredging or clearing spoil in accordance with title III, chapter XIII of VLAREBO, which needs no permit and is not classified.","evidenceIds":["e5"]}],"quantities":[{"text":"Supply: date, provenance and origin, mode of supply and carrier where applicable, quantity, remarks including refused loads. Storage: location of the batch. Removal: destination, mode of removal and carrier where applicable, quantity.","evidenceIds":["e2"]}],"limitations":["LR5 improvement 2026-12-16: split from the compound record lk-7ff1d554-63a9-4102-b638-1c6bc8d601cf after the blind Opus initial reviews of package lp-532444defb52af1c39d4d0dc (sessions run-lr5-opus-w19-5324-a and run-lr5-opus-w19-5324-b); this successor holds only art. 5.63.2.5; acceptance and the register's availability and hand-over are held in lk-c07bdb93-a0c3-4957-88c3-73403218bbe9 and lk-43ede4b0-d89a-460b-9acd-69db5fef5d22.","Force (checked 2026-12-16): the Codex Vlaanderen copies of VLAREM II of 10 and 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-10 and -2026-12-13; art. 5.63.2.5: passages p-ee3cfa3b496a8cf4cb148207 and p-3cd13095eaad0c52d8364477; art. 5.63.1.1: passages p-34c50171bb7eeeee9d95be7e and p-0b9eb13f33a157f8a7017714) list art. 5.63.2.5 and art. 5.63.1.1 in the version from 1 April 2019 with no end date and no later or future version, and their article text is identical to the quoted copy. The authentic Belgian Official Gazette text and the amending decrees were not read.","Chapter 5.63 was inserted by the decree of 21 September 2018, art. 11, in force 1 April 2019 (table of contents passage p-a3791d8623506bd09fb51611). A search of the 13 December 2026 Codex copy for references to chapter 5.63 found no transitional rule for existing installations. VLAREBO title III, chapter XIII ('Het gebruik en de traceerbaarheid van bodemmaterialen', replaced from 1 April 2019) was not read for this record.","The classification-list rows are quoted from the per-rubric Codex source flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03 (Codex article version 1553172, from 3 November 2026, no end date), whose rows keep their columns; the Codex copy of 13 December 2026 lists the same annex part in its version from 3 November 2026 with no later version (table of contents passage p-163d5435da6cc55abca26505 or p-bc153c37fcd7fc92ab859d2b). Whether a given installation is classified, and in which class, depends on facts (capacity, depth, material, permanence) that the company or its permit establishes; Flie must not conclude that a company or site is classified.","Personal data: the register asks for the carrier (vervoerder) where applicable; Flie should record the carrier company, not a driver's identity, unless the company needs more for a defined purpose.","Research proposition only, not validated, not legal advice and not an executable rule; empty arrays do not establish the absence of conditions, exceptions or deadlines, and it does not establish that a company, site or installation is covered or complies."],"relationships":[{"type":"SPLIT_FROM","target":"lk-7ff1d554-63a9-4102-b638-1c6bc8d601cf","evidenceIds":["e1","e2"],"note":"Atomic successor for art. 5.63.2.5 (register content)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e4","e5","e6","e7"],"note":"Start of the archived Codex Vlaanderen version of Art. Rubriek 57 tot 63, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-435c7d3f-5587-4f5d-be7b-d54bcd6076ae

- inputSha256: `fbf0c27ac83a01d887c4e92a52c1b3556fba73238431d1bb94047115dc5dee7d`
- dependencyDigests: `{"lk-413fa5a9-1c88-419b-98a7-c18a45d41197": "ba03e59851effaf1852e56716aec7a93eaf1edc1aa794c013d545a48c056a9ef"}`
- passages: flemish-vlarem-ii-1995/p-8956fdedcd0ea3201b87faf1 (context), flemish-vlarem-ii-1995/p-b01703d4ebd0ddb668b0d53e (cited), flemish-vlarem-ii-1995/p-05b7d89811a3d764e95024c0 (cited), flemish-vlarem-ii-1995/p-3e2fb30f90c3006e2632bb96 (context), flemish-vlarem-ii-1995/p-35bf070b6c2e1ac38e76325c (context), flemish-vlarem-ii-1995/p-654eebffec521060ae1db62e (cited), flemish-vlarem-ii-1995/p-8337f0e2d46dbcbea100eb05 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-435c7d3f-5587-4f5d-be7b-d54bcd6076ae","kind":"obligation","title":"VLAREM II annex 4.2.5.1 (version from 1 October 2019), applied by art. 4.2.5.1.1, § 1: general requirements A 1° to 4° for a wastewater control installation and, for an open discharge, the measuring flume with its facilities within 5 m and the measuring room (B 1° and 2°)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b01703d4ebd0ddb668b0d53e","versionStart":"2019-10-01","quote":"1° De exploitant kiest in functie van de aard van de wijze van lozen van het afvalwater een controle-inrichting in open of in gesloten afvoer die gebouwd en geëxploiteerd wordt volgens een code van goede praktijk en voldoet aan de in deze bijlage gegeven omschrijving."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b01703d4ebd0ddb668b0d53e","versionStart":"2019-10-01","quote":"3° De hele inrichting, met inbegrip van de monstername-apparatuur, dient vorstvrij opgesteld."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b01703d4ebd0ddb668b0d53e","versionStart":"2019-10-01","quote":"4° De hele inrichting moet toegankelijk zijn voor de toezichthouder en de Vlaamse Milieumaatschappij zodat een monsternametoestel opgesteld kan worden ter hoogte van de meetgoot of de inductieve debietmeter."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b01703d4ebd0ddb668b0d53e","versionStart":"2019-10-01","quote":"Voormeld systeem moet geplaatst worden op de afvoerleiding, zo dicht mogelijk bij het lozingspunt."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-05b7d89811a3d764e95024c0","versionStart":"2019-10-01","quote":"In de nabijheid van de in sub 1° bedoelde meetgoot dient een goed geventileerde, gesloten en gemakkelijk betreedbare meetkamer voorzien die:"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-654eebffec521060ae1db62e","versionStart":"2017-02-23","quote":"- voor debieten > 2 m3/uur of > 20 m3/dag: de plaatsing van een meetgoot (bij voorkeur) volgens de in bijlage 4.2.5.1. bij dit besluit gevoegde omschrijving en gestelde eisen of een andere evenwaardige meetmogelijkheid;"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-654eebffec521060ae1db62e","versionStart":"2017-02-23","quote":"- voor debieten > 50 m3/uur (lozing van bedrijfsafvalwater dat één of meer gevaarlijke stoffen bevat) of > 100 m3/uur (lozing van bedrijfsafvalwater dat geen gevaarlijke stoffen bevat): de plaatsing van debietsmeet- en bemonsteringsapparatuur"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-654eebffec521060ae1db62e","versionStart":"2017-02-23","quote":"Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit dient deze controle-inrichting vanaf de hierna vermelde debieten bovendien te beantwoorden aan de volgende eisen:"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b01703d4ebd0ddb668b0d53e","versionStart":"2019-10-01","quote":"2° De exploitant is verplicht de hele inrichting in zulkdanige staat te plaatsen en te onderhouden dat de bediening door het controlepersoneel steeds in alle veiligheid kan gebeuren."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b01703d4ebd0ddb668b0d53e","versionStart":"2019-10-01","quote":"De exploitant dient in uitvoering van art. 4.2.5.1.1. in functie van het effectief uurdebiet één van de volgende systemen te installeren:\na) een meetgoot zoals weergegeven in figuur 1 (venturi met parabolische bodem); de afmetingen zijn aangegeven in tabel 1a en tabel 1b;\nb) een meetgoot zoals weergegeven in figuur 2 (venturi met vlakke bodem) met afmetingen zoals aangegeven in tabel 2."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b01703d4ebd0ddb668b0d53e","versionStart":"2019-10-01","quote":"Aan de meetgoot moeten binnen een straal van 5 meter volgende voorzieningen voorhanden zijn:\n- stromend water;\n- 3 tweepolige stopcontacten met aarding voor afname van een electr. voeding van 220 volt wisslestroom (50 Hz), 15 Ampère;\n- Een kunstmatige verlichting die een lichsterkte verzekert van tenminste 200 lux."},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-05b7d89811a3d764e95024c0","versionStart":"2019-10-01","quote":"a) derwijze is geconstrueerd dat de nodige meet- en monstername-apparatuur erin kan worden opgesteld;\nb) afgrendlbaar is;\nc) is uitgerust met:\ni) stromend water;\nii) tenminste drie tweepolige stopcontacten met aarding voor afname van een elektrische voeding van 220 volt wisselstroom (50 Hz), 15 Ampère;\niii) een kunstmatige verlichting die een lichtsterkte in de meetkamer verzekert van tenminste 200 lux."}],"actor":{"text":"Operator (exploitant) required by article 4.2.5.1.1 to have a wastewater control installation.","evidenceIds":["e1"]},"action":{"text":"Choose an open- or closed-discharge control installation built and operated to a code of good practice, place and maintain the whole installation so that control staff can always operate it safely, place it frost-free and keep it accessible to the supervisor and the Flemish Environment Agency; for open discharge, install a measuring flume of one of the two venturi types on the discharge pipe as close as possible to the discharge point, with running water, three earthed sockets and lighting within 5 m, and a ventilated, closed, easily accessible and lockable measuring room nearby, equipped with running water, sockets and lighting.","evidenceIds":["e1","e9","e2","e3","e4","e11","e5","e12"]},"conditions":[{"text":"Unless the environmental permit says otherwise, art. 4.2.5.1.1, § 1 (version from 23 February 2017) applies the annex: a measuring flume (preferably) per annex 4.2.5.1, or another equivalent measuring arrangement, above 2 m3 an hour or 20 m3 a day of industrial wastewater, and flow-measuring and sampling equipment per the annex above 50 m3 an hour (with hazardous substances) or 100 m3 an hour (without).","evidenceIds":["e8","e6","e7"]},{"text":"The annex applies where article 4.2.5.1.1 requires a control installation; the choice between open and closed discharge depends on how the wastewater is discharged.","evidenceIds":["e1"]},{"text":"For open discharge the operator installs, in implementation of art. 4.2.5.1.1 and depending on the effective hourly flow, a measuring flume of figure 1 (venturi with parabolic bottom, tables 1a and 1b) or of figure 2 (venturi with flat bottom, table 2), placed on the discharge pipe as close as possible to the discharge point.","evidenceIds":["e10","e4"]},{"text":"The measuring room is built so that the measuring and sampling equipment can be installed in it and is lockable.","evidenceIds":["e12"]}],"quantities":[{"text":"Within a radius of 5 m of the flume: running water, three two-pole earthed sockets for a 220 V alternating-current (50 Hz), 15 A supply and artificial lighting of at least 200 lux.","evidenceIds":["e11"]},{"text":"Measuring room: running water, at least three two-pole earthed sockets for a 220 V alternating-current (50 Hz), 15 A supply and artificial lighting of at least 200 lux in the room.","evidenceIds":["e12"]}],"limitations":["Art. 4.2.5.1.1 is read here only for how it applies the annex; its thresholds are in lk-413fa5a9. Whether a construction site's discharge (for example of dewatering water) is industrial wastewater of a classified installation that needs a control installation depends on that article and the environmental permit, and is not established here. The register entries are the environmental permit conditions (REG-21d350fa) and, for discharges of pumped water, water management (REG-d6256ca1).","Part B, 3° (measuring and sampling equipment for open discharge) and part C (closed discharge) of the annex were read and are not claimed here; the figures and tables of the flume types were not read. The quotations keep the source's spelling ('veristen', 'lichsterkte', 'wisslestroom', 'afgrendlbaar').","Read in the Codex copy of VLAREM II (`flemish-vlarem-ii-1995`, SHA-256 1acee144…), which holds the article versions in force on 6 December 2026. Its table of contents lists art. 4.2.5.1.1 and annex 4.2.5.1 with no end date, and the saved VLAREM II amendment decrees of 12 September 2025 and 1 October 2026 do not touch them. Future article versions that Codex lists but the copy leaves out were not checked one by one. Verify the authentic Gazette text, the classification rubric and any permit-specific conditions before use.","LR5 improvement 2026-12-23: after two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-a76c14ffca7f02398f6751be), general provision A 2°, the choice of flume type, the facilities within 5 m of the flume and the measuring-room requirements are added; 'as close as possible to the discharge point' moved from quantities to a condition; a DEPENDS_ON relationship binds art. 4.2.5.1.1 (lk-413fa5a9), whose thresholds the first condition restates.","Research proposition reviewed by Fable against the saved texts, not validated; not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"relationships":[{"type":"DEPENDS_ON","target":"lk-413fa5a9-1c88-419b-98a7-c18a45d41197","evidenceIds":["e8","e6","e7"],"note":"Art. 4.2.5.1.1 § 1 decides when the control installation, measuring flume and equipment of the annex are required."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-10-01","evidenceIds":["e1","e2","e3","e4","e5","e9","e10","e11","e12"],"note":"Start of the archived Codex Vlaanderen version of Art. 5.32.7bis, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-43ede4b0-d89a-460b-9acd-69db5fef5d22

- inputSha256: `c38b70da21300e11c150d68bdb5aa57f15da464b4a59f52dadb6fc504794006c`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-81c09816dfbb9ebefd7a1aef (context), flemish-vlarem-ii-1995/p-7604d07165a50c7f9c530382 (cited), flemish-vlarem-ii-1995/p-091cd523ca3b95d62702fb50 (context), flemish-vlarem-ii-1995/p-b3b0d39011865907aed60ac5 (context), flemish-vlarem-ii-1995/p-1f2955f6e9808199007d67f4 (cited), flemish-vlarem-ii-1995/p-c60aaf3b2fd71ce3a2b100e8 (context), flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03/p-9691dbddea79ed479596f1e5 (context), flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03/p-ed608898a619ca194c9ecd1c (cited), flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03/p-ee0280d08b9e5c6b36bd2608 (cited), flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03/p-b1bbb00b1d1c3d048d63f800 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-43ede4b0-d89a-460b-9acd-69db5fef5d22","kind":"obligation","title":"VLAREM II art. 5.63.5.9, second paragraph (version from 1 April 2019), rubric 63 installations for the storage and dewatering of dredging or clearing spoil: the register and the results or reports of the measurements and analyses prescribed in the environmental permit are kept available to the supervisor and OVAM for the whole operating period, and when operation ends the registers are delivered to OVAM","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317","REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7604d07165a50c7f9c530382","versionStart":"2019-04-01","quote":"Het register en de resultaten of verslagen van de metingen en analyses die voorgeschreven zijn in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, worden ter beschikking gehouden van de toezichthouder en van de OVAM gedurende de volledige periode van de uitbating. Bij de beëindiging van de uitbating worden de registers bezorgd aan de OVAM."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1f2955f6e9808199007d67f4","versionStart":"2019-04-01","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen die ingedeeld zijn in rubriek 63 van de indelingslijst."},{"id":"e3","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"63 | opslag en ontwatering van bagger- of ruimingsspecie die voldoet aan de bepalingen voor het gebruik van bodemmaterialen, vermeld in titel III, hoofdstuk XIII van het Bodemdecreet van 27 oktober 2006 en titel III, hoofdstuk XIII van het VLAREBO-besluit van 14 december 2007:"},{"id":"e4","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"Uitzondering: De tijdelijke oeverdeponie bij de ontwatering van bagger- of ruimingsspecie die wordt uitgevoerd conform titel III, hoofdstuk XIII van het VLAREBO-besluit van 14 december 2007, is niet vergunningsplichtig en is dus niet ingedeeld in deze rubriek."},{"id":"e5","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"| 1° opslag in afwachting van ontwatering | | | | 2 | O,T"},{"id":"e6","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ee0280d08b9e5c6b36bd2608","versionId":"1553172","versionStart":"2026-11-03","quote":"| 2° opslag en ontwatering | | | | 2 | O,T"}],"actor":{"text":"The operator of an installation classified under rubric 63 for the storage and dewatering of dredging or clearing spoil.","evidenceIds":["e1","e2"]},"action":{"text":"Keeps the register and the permit-prescribed measurement and analysis results or reports available to the supervisor and OVAM for the whole operating period, and delivers the registers to OVAM when operation ends.","evidenceIds":["e1"]},"conditions":[{"text":"Scope: chapter 5.63 of VLAREM II applies only to installations classified under rubric 63 (art. 5.63.1.1).","evidenceIds":["e2"]},{"text":"Rubric 63 (version from 3 November 2026) covers the storage and dewatering of dredging or clearing spoil that meets the soil-use rules of title III, chapter XIII of the Soil Decree and of VLAREBO; storage awaiting dewatering, and storage and dewatering, are both class 2. The rubric sets no capacity threshold.","evidenceIds":["e3","e5","e6"]}],"exceptions":[{"text":"Not rubric 63 (and so not chapter 5.63): the temporary bank deposit (tijdelijke oeverdeponie) used when dewatering dredging or clearing spoil in accordance with title III, chapter XIII of VLAREBO, which needs no permit and is not classified.","evidenceIds":["e4"]}],"timing":[{"text":"Availability: the whole operating period. Hand-over of the registers to OVAM: when operation ends; the text sets no number of days.","evidenceIds":["e1"]}],"limitations":["LR5 improvement 2026-12-16: split from the compound record lk-7ff1d554-63a9-4102-b638-1c6bc8d601cf after the blind Opus initial reviews of package lp-532444defb52af1c39d4d0dc (sessions run-lr5-opus-w19-5324-a and run-lr5-opus-w19-5324-b); this successor holds only the second paragraph of art. 5.63.5.9, which unlike the first paragraph (copies of permits and the approved work plan) contains no permit reservation; the first paragraph is not restated. Acceptance and register content are held in lk-c07bdb93-a0c3-4957-88c3-73403218bbe9 and lk-2bc1633e-076e-43fd-8bc3-cd16a06a8d18.","Force (checked 2026-12-16): the Codex Vlaanderen copies of VLAREM II of 10 and 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-10 and -2026-12-13; art. 5.63.5.9: passages p-01d91d34e6d56de45a1101d1 and p-864f2fb618f80ab965e4c5da; art. 5.63.1.1: passages p-34c50171bb7eeeee9d95be7e and p-0b9eb13f33a157f8a7017714) list art. 5.63.5.9 and art. 5.63.1.1 in the version from 1 April 2019 with no end date and no later or future version, and their article text is identical to the quoted copy. The authentic Belgian Official Gazette text and the amending decrees were not read.","Chapter 5.63 was inserted by the decree of 21 September 2018, art. 11, in force 1 April 2019 (table of contents passage p-a3791d8623506bd09fb51611). A search of the 13 December 2026 Codex copy for references to chapter 5.63 found no transitional rule for existing installations. VLAREBO title III, chapter XIII ('Het gebruik en de traceerbaarheid van bodemmaterialen', replaced from 1 April 2019) was not read for this record.","The classification-list rows are quoted from the per-rubric Codex source flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03 (Codex article version 1553172, from 3 November 2026, no end date), whose rows keep their columns; the Codex copy of 13 December 2026 lists the same annex part in its version from 3 November 2026 with no later version (table of contents passage p-163d5435da6cc55abca26505 or p-bc153c37fcd7fc92ab859d2b). Whether a given installation is classified, and in which class, depends on facts (capacity, depth, material, permanence) that the company or its permit establishes; Flie must not conclude that a company or site is classified.","The article sets no retention period after the registers are delivered to OVAM; what form the hand-over takes is not stated.","Research proposition only, not validated, not legal advice and not an executable rule; empty arrays do not establish the absence of conditions, exceptions or deadlines, and it does not establish that a company, site or installation is covered or complies."],"relationships":[{"type":"SPLIT_FROM","target":"lk-7ff1d554-63a9-4102-b638-1c6bc8d601cf","evidenceIds":["e1"],"note":"Atomic successor for art. 5.63.5.9, second paragraph (availability and hand-over)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e3","e4","e5","e6"],"note":"Start of the archived Codex Vlaanderen version of Art. Rubriek 57 tot 63, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarebo-2007 p-bec5af8153da5412d4e43dc7 (context by lk-7fdbc851-d4a2-404a-93de-04e67e1184a9)

```text
§ 2. Bodemmaterialen die concentraties van stoffen bevatten die hoger zijn dan de waarden, vermeld in bijlage V, die bij dit besluit is gevoegd, of waarvan men weet of redelijkerwijs kan aannemen dat ze verontreinigende stoffen bevatten die niet vermeld zijn in de voormelde bijlage V, kunnen als bodem worden gebruikt onder de vijf volgende voorwaarden :
1° het gebruik van de bodemmaterialen veroorzaakt geen bijkomende verontreiniging van het grondwater;
2° de mogelijke blootstelling aan de verontreinigende stoffen levert geen bijkomend risico op;
3° de concentraties van stoffen in de bodemmaterialen lager dan of gelijk aan 80% van de overeenstemmende bodemsaneringsnormen van het bestemmingstype waarin de ontvangende grond wordt ingedeeld conform de bepalingen van bijlage IV, die bij dit besluit is gevoegd. Voor de concentraties aan zware metalen of metalloïden die van nature aanwezig zijn, kan daarvan afgeweken worden tot de waarde van de natuurlijke concentraties in de bodem;
4° de gemiddelde concentraties van stoffen in de bodemmaterialen zijn lager dan of gelijk aan de concentraties in de ontvangende grond. Voor de opvulling van een groeve, graverij, uitgraving of andere put, vergund conform rubriek 60 van bijlage 1 van VLAREM II, die ligt in bestemmingstype I, II of III, kan daarvan afgeweken worden tot 80% van de overeenstemmende bodemsaneringsnormen van het bestemmingstype waarin de groeve, graverij, uitgraving of andere put wordt ingedeeld. Voor de opvulling van een groeve, graverij, uitgraving of andere put, vergund conform rubriek 60 van bijlage 1 van VLAREM II, die ligt in bestemmingstype IV of V, kan daarvan afgeweken worden tot maximaal de waarden van bijlage IV voor bestemmingstype III;
5° de bodemmaterialen worden vóór het gebruik als bodem gereinigd door gebruik te maken van de beste beschikbare technieken die geen overmatig hoge kosten met zich meebrengen als ze concentraties van stoffen bevatten die hoger zijn dan de waarden, vermeld in bijlage IV, die bij dit besluit is gevoegd, voor bestemmingstype III of als ze concentraties van verontreinigende stoffen bevatten die niet vermeld zijn in bijlage V, die bij dit besluit is gevoegd, waardoor ze niet aan de voorwaarden, vermeld in punt 1° en 2°, voor het gebruik als bodem voldoen. Als de bodemmaterialen niet reinigbaar zijn door gebruik te maken van de beste beschikbare technieken die geen overmatig hoge kosten met zich meebrengen, worden de bodemmaterialen beheerd conform de bepalingen van het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen.
```

### flemish-vlarebo-2007 p-2cbe065bf1affb44895dc88f (cited by lk-7fdbc851-d4a2-404a-93de-04e67e1184a9, lk-9171b990-599f-4633-b210-92e067e9ce47)

```text
§ 3. In afwijking van paragraaf 1 en 2 kan bagger- en ruimingsspecie die vanuit bouwtechnisch of milieukundig oogpunt niet valoriseerbaar is om te gebruiken als bodem, worden verwijderd conform de bepalingen van het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen. Het potentieel tot valorisatie van bagger- en ruimingsspecie die vanuit bouwtechnisch of milieukundig oogpunt geschikt is, wordt bepaald op basis van de beste beschikbare technieken die geen overmatig hoge kosten met zich meebrengen.
```

### flemish-vlarebo-2007 p-219013ce0d38d0a56b7e895d (cited by lk-7fdbc851-d4a2-404a-93de-04e67e1184a9, lk-9171b990-599f-4633-b210-92e067e9ce47)

```text
§ 4. Er wordt nagegaan of aan de voorwaarden, vermeld in paragraaf 1, is voldaan aan de hand van een technisch verslag.
Er wordt nagegaan of aan de voorwaarden, vermeld in paragraaf 2, is voldaan aan de hand van een technisch verslag en een studie van de ontvangende grond.
De reinigbaarheid, vermeld in paragraaf 2, 5°, laatste zin, en de valorisatie, vermeld in paragraaf 3, worden beoordeeld conform een code van goede praktijk die op voorstel van de OVAM wordt vastgesteld door de minister.
```

### flemish-vlarebo-2007 p-190e473b2c77fe39c29bc926 (context by lk-7fdbc851-d4a2-404a-93de-04e67e1184a9, lk-9171b990-599f-4633-b210-92e067e9ce47)

```text
Met behoud van de toepassing van de voorwaarden, vermeld in artikel 161, kunnen bodemmaterialen alleen als bodem worden gebruikt onder de drie volgende voorwaarden :
1° het gehalte aan stenen die niet van nature aanwezig zijn, bedraagt maximaal vijf massaprocent;
2° de afmeting van de stenen die niet van nature aanwezig zijn, is niet groter dan vijftig millimeter. Voor de opvulling van een groeve, graverij, uitgraving of andere put, vergund conform rubriek 60 van bijlage 1 van VLAREM II, kunnen, behalve voor de bovenste laag van 150 centimeter, de stenen die niet van nature aanwezig zijn, een afmeting van maximaal tweehonderd millimeter hebben, op voorwaarde dat het gehalte aan die grotere stenen maximaal één massaprocent bedraagt;
3° het gehalte aan andere bodemvreemde materialen bedraagt maximaal één massa- en volumeprocent.
```

### flemish-vlarebo-2007 p-a37bd0d900424041353bf417 (context by lk-7fdbc851-d4a2-404a-93de-04e67e1184a9, lk-8a600daa-36c3-4f97-9be4-e180f6b4565d, lk-90f0dda3-905c-4ef8-b819-af9953f85f5c, lk-9171b990-599f-4633-b210-92e067e9ce47)

```text
De exploitant betekent zijn gemotiveerde standpunt tot vrijstelling van de saneringsplicht als vermeld in artikel 122, § 5, van het Bodemdecreet met een brief aan de OVAM. Hij doet dat, op straffe van verval, binnen een termijn van negentig dagen na de ontvangst van de aanmaning om een beschrijvend bodemonderzoek uit te voeren of om over te gaan tot bodemsanering en uitvoering van de eventuele nazorg.
De OVAM onderzoekt het gemotiveerde standpunt en oordeelt of voldaan is aan de voorwaarden, vermeld in artikel 122, § 5, van het Bodemdecreet. De OVAM brengt de exploitant binnen een termijn van zestig dagen na de ontvangst van het gemotiveerde standpunt op de hoogte van haar beslissing.
```

### flemish-vlarebo-2007 p-f80ce151c8ea2359416d4352 (cited by lk-7fdbc851-d4a2-404a-93de-04e67e1184a9, lk-8a600daa-36c3-4f97-9be4-e180f6b4565d, lk-90f0dda3-905c-4ef8-b819-af9953f85f5c, lk-9171b990-599f-4633-b210-92e067e9ce47)

```text
De bepalingen van dit hoofdstuk regelen de traceerbaarheid en het gebruik van bodemmaterialen in de volgende toepassingen :
1° als bodem;
2° voor bouwkundig bodemgebruik;
3° in een vormvast product.
```

### flemish-vlarebo-2007 p-66cf8286c6f6643e76f6267d (context by lk-7fdbc851-d4a2-404a-93de-04e67e1184a9, lk-8a600daa-36c3-4f97-9be4-e180f6b4565d, lk-90f0dda3-905c-4ef8-b819-af9953f85f5c, lk-9171b990-599f-4633-b210-92e067e9ce47)

```text
Het is verboden om verscheidene partijen uitgegraven bodem met verschillende milieuhygiënische kwaliteit tijdens of na de uitgraving ervan te mengen met de bedoeling om door de lagere concentratie van één of meer stoffen die aanwezig zijn in de uitgegraven bodem, voor de aldus gemengde uitgegraven bodem een gebruiksmethode in aanmerking te laten komen die voor de niet-gemengde uitgegraven bodem niet is toegestaan.
```

### flemish-vlarebo-2007 p-402347c1d482ed3b0251cdc7 (context by lk-86de62e5-1c49-405d-8190-28d436cecfc9)

```text
De persoon, vermeld in artikel 11 van het Bodemdecreet, bezorgt zijn gemotiveerd standpunt tot vrijstelling van de plicht als vermeld in artikel 12 van het Bodemdecreet aan de OVAM. Hij doet dat, op straffe van niet-ontvankelijkheid, binnen een termijn van negentig dagen na ontvangst van de brief van de OVAM waarin hem wordt gewezen op zijn zelfstandige verplichting om een beschrijvend bodemonderzoek uit te voeren of om tot bodemsanering over te gaan.
De OVAM onderzoekt het gemotiveerde standpunt en oordeelt of de persoon, vermeld in artikel 11 van het Bodemdecreet, voldoet aan de vrijstellingsvoorwaarden, vermeld in artikel 12, § 1 of § 2, van het Bodemdecreet, of dat de afwijking, vermeld in artikel 12, § 3, van het Bodemdecreet, van toepassing is. De OVAM stelt die persoon in kennis van haar beslissing binnen een termijn van zestig dagen na ontvangst van het gemotiveerd standpunt.
```

### flemish-vlarebo-2007 p-321a38526ba36df224103d6a (cited by lk-86de62e5-1c49-405d-8190-28d436cecfc9)

```text
Voor de aanmaning, vermeld in artikel 22 van het Bodemdecreet, kunnen de personen, vermeld in artikel 22 van het Bodemdecreet, op elk tijdstip hun gemotiveerde standpunt tot vrijstelling van de plicht als vermeld in artikel 23 van het Bodemdecreet aan de OVAM bezorgen.
De OVAM neemt het gemotiveerde standpunt op in het dossier van de grond.
Na de aanmaning of de beslissing van de OVAM over de aard en de ernst van de bodemverontreiniging bezorgt de saneringsplichtige persoon, vermeld in artikel 22 van het Bodemdecreet, zijn gemotiveerde standpunt aan de OVAM. Hij doet dat, op straffe van niet-ontvankelijkheid, binnen negentig dagen na de ontvangst van de aanmaning of de beslissing van de OVAM over de aard en de ernst van de verontreiniging.
De OVAM onderzoekt het gemotiveerde standpunt en oordeelt of de saneringsplichtige persoon voldoet aan de vrijstellingsvoorwaarden, vermeld in artikel 23, § 1 of § 2, van het Bodemdecreet, of dat de afwijking, vermeld in artikel 23, § 3, van het Bodemdecreet, van toepassing is. De OVAM stelt die persoon in kennis van haar beslissing binnen een termijn van zestig dagen na ontvangst van het gemotiveerde standpunt.
```

### flemish-vlarebo-2007 p-063c24b0f5dccc09772e2a04 (context by lk-86de62e5-1c49-405d-8190-28d436cecfc9)

```text
De vrijstelling van de verplichting om het beschrijvend bodemonderzoek of de bodemsanering uit te voeren die krachtens artikel 53 op de verwerver of een volgende verwerver is overgegaan, vervalt van rechtswege wanneer de aanwezige bodemverontreiniging die op basis van het oriënterend en beschrijvend bodemonderzoek of van het beschrijvend bodemonderzoek, of in de eindverklaring door de OVAM werd gekwalificeerd als geen ernstige bodemverontreiniging, opnieuw een risico oplevert of kan opleveren tot nadelige beïnvloeding van mens of milieu door een wijziging van de kenmerken, functies of eigenschappen van de bodem.
```

### flemish-vlarebo-2007 p-48c01337e07fd6fc22e13b6d (cited by lk-8a600daa-36c3-4f97-9be4-e180f6b4565d, lk-9171b990-599f-4633-b210-92e067e9ce47)

```text
Voor het gebruik van bodemmaterialen als bodem en voor het gebruik van bodemmaterialen voor bouwkundig bodemgebruik en in een vormvast product wordt een technisch verslag opgemaakt en worden een grondverzettoelating en een bodembeheerrapport uitgereikt, behalve in de volgende gevallen :
1° de bodemmaterialen zijn afkomstig van een niet-verdachte grond en het volume bodemmaterialen dat uitgegraven, gebaggerd of geruimd wordt of afkomstig is van het triëren en wassen van een oogst uit de vollegrond, bedraagt minder dan 250 m3;
2° de bodemmaterialen zijn afkomstig van een verdachte grond, het volume bodemmaterialen dat uitgegraven, gebaggerd of geruimd wordt, bedraagt minder dan 250 m3 en de bodemmaterialen worden binnen de kadastrale werkzone gebruikt volgens de code van goede praktijk over het gebruik van bodemmaterialen binnen een kadastrale werkzone;
3° de bodemmaterialen worden binnen de zone voor het gebruik ter plaatse opnieuw gebruikt volgens de code van goede praktijk over het gebruik van bodemmaterialen binnen een zone voor het gebruik ter plaatse;
4° de bodemmaterialen worden uitgegraven, gebaggerd of geruimd in het kader van de uitvoering van een bodemsaneringsproject en worden gebruikt volgens de voorwaarden van het conformiteitsattest van het bodemsaneringsproject of het beperkt bodemsaneringsproject.
In afwijking van de gevallen, vermeld in het eerste lid, 1° en 2°, wordt toch een technisch verslag opgemaakt en worden een grondverzettoelating en een bodembeheerrapport uitgereikt als de bodemmaterialen afkomstig zijn van een partij die is samengesteld uit verschillende kleine partijen uitgegraven bodem, bagger- en ruimingsspecie of bentonietslib die van herkomst verschillen, en als het totale volume van de samengestelde partij bodemmaterialen groter is of was dan 250 m3.
```

### flemish-vlarebo-2007 p-8aa9def2dcd80669b66cd5f3 (cited by lk-8a600daa-36c3-4f97-9be4-e180f6b4565d, lk-9171b990-599f-4633-b210-92e067e9ce47)

```text
§ 1. Voor de werken waarvoor een technisch verslag moet worden opgemaakt, maar waarbij dat technisch verslag pas na de uitvoering van de werken in een tussentijdse opslagplaats, een grondreinigingscentrum of een inrichting voor de opslag en behandeling van bagger- en ruimingsspecie wordt opgemaakt, wordt het transport van de bodemmaterialen gemeld aan de erkende bodembeheerorganisatie conform de procedure, vermeld in artikel 190, § 2, eerste lid.
Voor de werken waarvoor geen technisch verslag moet worden opgemaakt, wordt het transport van de bodemmaterialen gemeld aan de erkende bodembeheerorganisatie conform de procedure, vermeld in artikel 200. Als de opmaak van een technisch verslag niet verplicht is, beschikt de uitvoerder over de verklaring van de bouwheer dat er geen technisch verslag opgemaakt hoeft te worden.
```

### flemish-vlarebo-2007 p-295fd8943f03fcd11670796f (cited by lk-8a600daa-36c3-4f97-9be4-e180f6b4565d)

```text
§ 2. In afwijking van paragraaf 1 moet het transport met voertuigen of voertuigcombinaties met een maximaal toegelaten massa van minder dan 3,5 ton niet worden gemeld aan de erkende bodembeheerorganisatie.
```

### flemish-vlarebo-2007 p-c291e6e0fa839e4a512a9b43 (context by lk-8a600daa-36c3-4f97-9be4-e180f6b4565d)

```text
§ 1. Voordat de bodemmaterialen worden verplaatst, vraagt de uitvoerder van de werken een grondverzettoelating aan bij de erkende bodembeheerorganisatie, waaraan de startdatum van de werken is gemeld.
De erkende bodembeheerorganisatie beoordeelt het beoogde gebruik van de bodemmaterialen volgens het kwaliteitsborgingssysteem van de erkende bodembeheerorganisaties.
Als de bodematerialen voldoen voor het beoogde gebruik, staat de erkende bodembeheerorganisatie toe dat de bodemmaterialen verplaatst worden naar de plaats van gebruik en reikt ze binnen vijf werkdagen na de ontvangst van de aanvraag een grondverzettoelating uit. In geval van beroep tegen de conformverklaring van het technisch verslag conform artikel 188, tweede lid, wordt de termijn opgeschort.
```

### flemish-vlarebo-2007 p-fcd344d321691957008896b5 (cited by lk-8a600daa-36c3-4f97-9be4-e180f6b4565d)

```text
§ 2. Voor de werken waarvoor een technisch verslag moet worden opgemaakt, wordt het transport naar een tussentijdse opslagplaats, een grondreinigingscentrum of een inrichting voor de opslag en behandeling van bagger- en ruimingsspecie gemeld aan de erkende bodembeheerorganisatie. De melding bevat al de volgende gegevens :
1° de identiteit van de uitvoerder van de werken;
2° de identiteit van de vervoerder;
3° de verwijzing naar de conformverklaring, als die aanwezig is;
4° de datum van transport van de bodemmaterialen;
5° de plaats van oorsprong van de bodemmaterialen;
6° de plaats van bestemming van de bodemmaterialen;
7° de totale hoeveelheid bodemmaterialen waarop de melding betrekking heeft.
De tussentijdse opslagplaats, het grondreinigingscentrum of de inrichting voor de opslag en behandeling van bagger- en ruimingsspecie meldt de ontvangst van de bodemmaterialen aan de erkende bodembeheerorganisatie.
```

### flemish-vlarebo-2007 p-e5e98eef7c06a9d9ab5010b8 (context by lk-8a600daa-36c3-4f97-9be4-e180f6b4565d)

```text
§ 3. Voor het transport van bodemmaterialen naar andere bestemmingen dan de bestemmingen, vermeld in paragraaf 1 en 2, meldt de uitvoerder van de werken het volume en de kwaliteit van dat transport aan een erkende bodembeheerorganisatie, om een gesloten volumebalans van de bodemmaterialen te kunnen opmaken.
```

### flemish-vlarebo-2007 p-dcf381ee159f8c2e0a5c57d3 (cited by lk-8a600daa-36c3-4f97-9be4-e180f6b4565d)

```text
§ 3. Voor de georganiseerde regelmatige afvoer naar een vaste vergunde inrichting van bodemmaterialen, afkomstig van werken aan nutsvoorzieningen, kan de melding gedaan worden in de vorm van een onderlinge overeenkomst met de erkende bodembeheerorganisatie.
Voor de georganiseerde regelmatige afvoer van grondbrij kan de melding gedaan worden in de vorm van een onderlinge overeenkomst met de erkende bodembeheerorganisatie.
```

### flemish-vlarebo-2007 p-b7b5d8f93331c28ffc46611f (context by lk-8a600daa-36c3-4f97-9be4-e180f6b4565d)

```text
De initiatiefnemer van de werken neemt de nodige maatregelen opdat het technisch verslag en de conformverklaring ervan deel uitmaken van de aanbestedingsdocumenten, de prijsvraag of de contractuele documenten.
```

### flemish-vlarebo-2007 p-6fb322968c4e242d4c43e1da (context by lk-8a600daa-36c3-4f97-9be4-e180f6b4565d, lk-9171b990-599f-4633-b210-92e067e9ce47)

```text
In afwijking van artikel 168 kunnen bodemmaterialen die voldoen aan de voorwaarden voor gebruik als bodem binnen de kadastrale werkzone, vermeld in artikel 164 en 165, voor bouwkundig bodemgebruik of in een vormvast product worden gebruikt binnen de kadastrale werkzone.
```

### flemish-vlarebo-2007 p-6dd40e711064aa0886ad8a63 (context by lk-8a6c8a5a-cb16-4785-9f09-6dffd86785b8)

```text
Het beroep, vermeld in artikel 146 en 153 van het Bodemdecreet, wordt bij ter post aangetekende zending tegen ontvangstbewijs betekend of tegen ontvangstbewijs afgegeven aan de Vlaamse Regering, per adres van de juridische dienst.
Bij het beroep, vermeld in artikel 153 van het Bodemdecreet, wordt, op straffe van niet-ontvankelijkheid, een afschrift van de bestreden beslissing gevoegd.
```

### flemish-vlarebo-2007 p-bae3c28787e2a499a7a7389a (cited by lk-8a6c8a5a-cb16-4785-9f09-6dffd86785b8)

```text
Binnen een termijn van dertig dagen na ontvangst van de kennisgeving van de beslissing van ontvankelijkheid van het beroep kunnen de personen, vermeld in artikel 212, met uitzondering van de indiener van het beroep, bij ter post aangetekende zending tegen ontvangstbewijs of bij afgifte tegen ontvangstbewijs een nota met opmerkingen en stavingstukken indienen bij de Vlaamse Regering, per adres van de juridische dienst.
```

### flemish-vlarebo-2007 p-6b05b39e3ad2fc1714c533f1 (context by lk-8a6c8a5a-cb16-4785-9f09-6dffd86785b8)

```text
De toegankelijkheid van het Grondeninformatieregister is afhankelijk van de betaling van een retributie.
```

### flemish-vlarebo-2007 p-ed69c18feee6f9dd2e55d2c9 (context by lk-8c41c4a0-424b-4220-8c85-ab9bc01ceb8a, lk-8c465fd2-5a2c-4ad0-8c29-875b6de23244)

```text
Heptaan
0,5 (d)
1 (d)
Octaan
0,5 (d)
1 (d)
Minerale olie
50(d)
100 (d)
Methyltertiairbutylether
0,02(d)
1 (d)
Polychloorbifenylen (4)
0,011(d)
(1) Om bij het toetsen van de concentraties van zware metalen en metalloïden in het vaste deel van de aarde aan de streefwaarden voor de bodemkwaliteit met de kenmerken van de bodem rekening te kunnen houden, worden, behalve voor cadmium en kwik, de streefwaarden voor de bodemkwaliteit omgerekend naar de gemeten gehaltes aan klei en aan organisch materiaal in het te toetsen monster. Dat gebeurt op basis van de volgende formules:
Voor arseen: SW (x) = 100,764 + 0,44*log x
Voor chroom: SW (x, y) = 6,911 + 60,67*log x - 18,54 * log y
Voor koper: SW (x, y) = 10 0,98 + 0,27*log x + 0,169*log y
Voor lood: SW (x, y) = 101,231 + 0,11*log x + 0,5*log y
Voor nikkel: SW (x) = 100,504 + 0,7*log x
```

### flemish-vlarebo-2007 p-2cca5fe81c1c67f60c764283 (cited by lk-8c41c4a0-424b-4220-8c85-ab9bc01ceb8a, lk-8c465fd2-5a2c-4ad0-8c29-875b6de23244)

```text
Voor zink: SW (x, y) = 6,454 + 64,27*log x + 20,85 * log y
Waarbij:
- SW(x): streefwaarde voor de bodemkwaliteit bij een gehalte aan klei van x %, uitgedrukt in mg/kg ds en afgerond tot de decimaal:
- SW(x,y): streefwaarde voor de bodemkwaliteit bij een gehalte aan klei van x % en een gehalte aan organisch materiaal van y %, uitgedrukt in mg/kg ds en afgerond tot een decimaal;
- x: gehalte aan klei in het monster in %;
- y: gehalte aan organisch materiaal in het monster in %.
De formules mogen alleen worden gehanteerd onder de volgende voorwaarden:
1°Het gemeten gehalte aan klei ligt tussen 2 % en 50 %;
2° Het gemeten gehalte aan organisch materiaal ligt tussen 1 % en 10 %.
Als het gemeten gehalte aan klei lager dan 2 % is, dan wordt gerekend met een verondersteld gehalte van 2 %. Is het gehalte hoger dan 50 %, dan wordt gerekend met een verondersteld gehalte aan klei van 50 %.
Als het gemeten gehalte aan organisch materiaal lager dan 1 % is, dan wordt gerekend met een verondersteld gehalte van 1 %. Is het gehalte hoger dan 10 %, dan wordt gerekend met een verondersteld gehalte aan organisch materiaal van 10 %.
(2) De streefwaarden voor de bodemkwaliteit voor dichloorbenzeen, trichloorbenzeen, en tetrachloorbenzeen gelden telkens als streefwaarde voor elke isomeer afzonderlijk.
(3) Onder totaal cyanide wordt begrepen: het gehalte aan anorganisch gebonden cyanide dat bestaat uit de som van de gehalten aan het vrije cyanide-ion; aan het complexgebonden en aan het in enkelvoudige metaalcyaniden gebonden cyanide met uitzondering van het in kobaltcomplexen gebonden cyanide en thiocyanaat-ionen.
(4) De zeven indicator-PCB’s (congeneren) zijn PCB28, PCB52, PCB101, PCB118, PCB138, PCB153 en PCB180.
(d) De streefwaarde voor de bodemkwaliteit houdt rekening met de detectielimiet.
```

### flemish-vlarebo-2007 p-904736a7f6c20137a91abee8 (context by lk-8c41c4a0-424b-4220-8c85-ab9bc01ceb8a, lk-8c465fd2-5a2c-4ad0-8c29-875b6de23244)

```text
In de volgende gevallen kan de opdrachtgever van het bodemsaneringsproject, het beperkt bodemsaneringsproject of de bodemsaneringswerken tijdens de uitvoering van de bodemsaneringswerken geen voorstel tot kleine of grote wijziging of aanvulling bij de OVAM indienen, maar moet hij de voorgestelde aanpassing aanvragen door een nieuw bodemsaneringsproject of een nieuw beperkt bodemsaneringsproject op te stellen :
1° door de voorgestelde aanpassing worden de maatregelen ter behandeling van de bodemverontreiniging, opgenomen in het conform verklaarde bodemsaneringsproject of het conform verklaarde beperkt bodemsaneringsproject, in die mate gewijzigd dat een bijkomende vergunning noodzakelijk is;
2° door de voorgestelde aanpassing wordt de meldingsplichtige inrichting of de inrichting met verplichte omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, opgenomen in het conform verklaarde bodemsaneringsproject of het conform verklaarde beperkt bodemsaneringsproject, ingedeeld in een hogere klasse krachtens de bepalingen van het decreet betreffende de omgevingsvergunning;
3° door de voorgestelde aanpassing is voor de meldingsplichtige inrichting of de inrichting met verplichte omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, opgenomen in het conform verklaarde bodemsaneringsproject of het conform verklaarde beperkt bodemsaneringsproject, krachtens de geldende regelgeving een milieueffectrapport of een veiligheidsrapport vereist;
4° de voorgestelde aanpassing heeft betrekking op de lozingswijze of houdt een aanpassing van de emissiegrenswaarden in;
5° door de voorgestelde aanpassing wordt een duidelijk onderscheidbare bodemverontreinigingskern die niet is opgenomen in het conform verklaarde bodemsaneringsproject of het conform verklaarde beperkt bodemsaneringsproject in de bodemsanering betrokken;
6° door de voorgestelde aanpassing wordt een bodemverontreiniging met verontreinigende stoffen met duidelijk andere stofeigenschappen dan de verontreinigende stoffen die in het conform verklaarde bodemsaneringsproject of het conform verklaarde beperkt bodemsaneringsproject zijn opgenomen, in de bodemsanering betrokken;
7° door de voorgestelde aanpassing worden bijkomende gronden in de bodemsanering betrokken zonder dat het akkoord van de eigenaars en gebruikers van die gronden werd verkregen.
```

### flemish-vlarebo-2007 p-a36ebf905007965a674c6c84 (cited by lk-8d250fb8-d433-42bb-ad95-fa8e30f17d01, lk-90f0dda3-905c-4ef8-b819-af9953f85f5c)

```text
§ 3. De ontwaterde bagger- of ruimingspecie wordt uiterlijk zestig dagen na de beëindiging van de noodruiming afgevoerd of gebruikt conform artikel 190 tot en met 192.
```

### flemish-vlarebo-2007 p-9175105219c316908978b0f4 (cited by lk-8d250fb8-d433-42bb-ad95-fa8e30f17d01, lk-90f0dda3-905c-4ef8-b819-af9953f85f5c)

```text
Om als vergunde tussentijdse opslagplaats, als vergund grondreinigingscentrum of als vergunde inrichting voor de opslag en behandeling van bagger- en ruimingsspecie erkend te worden en erkend te blijven, moet de opslagplaats, het centrum of de inrichting aan de volgende voorwaarden voldoen :
1° een rechtspersoon zijn die voldoet aan de volgende kenmerken :
a) bij een tussentijdse opslagplaats : een rechtspersoon die is opgericht in de vorm van een handelsvennootschap, met een exploitatiezetel in het Vlaamse Gewest, of een openbaar bestuur of intergemeentelijk samenwerkingsverband in het Vlaamse Gewest;
b) bij een grondreinigingscentrum : een rechtspersoon die is opgericht in de vorm van een handelsvennootschap, met een exploitatiezetel in het Vlaamse Gewest;
c) bij een inrichting voor de opslag en behandeling van bagger- en ruimingsspecie : een rechtspersoon die is opgericht in de vorm van een handelsvennootschap, met een exploitatiezetel in het Vlaamse Gewest, of een openbaar bestuur of intergemeentelijk samenwerkingsverband in het Vlaamse Gewest;
2° voor handelsvennootschappen : niet in staat van faillissement verkeren, noch het voorwerp uitmaken van een procedure tot faillietverklaring, noch een gerechtelijk akkoord hebben aangevraagd of verkregen;
3° een of meer natuurlijke personen in dienst hebben die samen een grondige kennis van fysica en scheikunde hebben;
4° een of meer natuurlijke personen in dienst hebben of contractueel ter beschikking hebben die minstens drie jaar beroepservaring hebben in een milieusector die relevant is voor de uitvoering van bodemsanering of het gebruik van afvalstoffen als grondstof gedurende de zes jaar die aan de datum van de erkenningsaanvraag voorafgaan;
5° een of meer natuurlijke personen in dienst hebben of contractueel ter beschikking hebben die een grondige kennis van dit hoofdstuk hebben;
6° een of meer natuurlijke personen in dienst hebben of contractueel ter beschikking hebben met de nodige ervaring in de beoordeling van bemonsteringsprocedures en analyseresultaten en in de beoordeling van het technisch verslag op de praktische uitvoerbaarheid ervan;
7° een of meer natuurlijke personen in dienst hebben of contractueel ter beschikking hebben die samen een grondige kennis en ervaring hebben om het gebruik van bodemmaterialen overeenkomstig dit hoofdstuk te garanderen;
8° voldoen aan een door de OVAM goedgekeurd kwaliteitsreglement dat administratieve en technische bepalingen bevat over de interne organisatie van de verhandeling van bodemmaterialen. Dat kwaliteitsreglement bevat minstens :
a) een procedure voor het in ontvangst nemen, het opslaan, het fysisch scheiden, het ontwateren, het reinigen en het afleveren van bodemmaterialen;
b) bepalingen over de opmaak van registers voor de aan- en afvoer van bodemmaterialen;
c) bepalingen over de opmaak van een dossier per aanvaarde partij bodemmaterialen;
d) bepalingen over de naleving van de codes van goede praktijk over de aanvaarding, opslag, samenvoeging, reiniging, bemonstering en analyse van bodemmaterialen;
9° voldoen aan een intern systeem dat de opslagplaats, het centrum of de inrichting in staat stelt de taken die opgelegd zijn door of krachtens dit besluit, correct en kwaliteitsvol uit te voeren, met inbegrip van het bijhouden van de volgende registers die ter inzage van de toezichthoudende overheid liggen :
a) een klachtenregister;
b) een register van de technische verslagen, met inbegrip van de opmerkingen van de organisatie over die technische verslagen. De technische verslagen worden gedurende vijf jaar bewaard;
c) een register van de grondverzettoelatingen. De grondverzettoelatingen worden gedurende vijf jaar bewaard;
```

### flemish-vlarebo-2007 p-4c7c2dfff8a14e1c795c4b39 (context by lk-8d250fb8-d433-42bb-ad95-fa8e30f17d01)

```text
d) een register van conformverklaringen van technische verslagen. De conformverklaringen worden gedurende vijf jaar bewaard;
e) een register van bodembeheerrapporten. De bodembeheerrapporten worden gedurende vijf jaar bewaard;
10° beschikken over een procedure die de opslagplaats, het centrum of de inrichting in staat stelt de bodemmaterialen die de opslagplaats, het centrum of de inrichting verhandeld heeft, te traceren;
11° beschikken over een verzekering die haar beroepsaansprakelijkheid dekt;
12° wat de bestuurders en de personen die de rechtspersoon kunnen verbinden betreft : beschikken over hun burgerlijke en politieke rechten en geen strafrechtelijke veroordeling opgelopen hebben voor overtredingen van de milieuwetgeving van een lidstaat van de Europese Unie;
13° op verzoek van de OVAM al de volgende gegevens ter beschikken stellen :
a) informatie over verontreinigde gronden;
b) de milieuhygiënische kwaliteit en het gebruik van de bodemmaterialen;
c) het gebruik van bodemmaterialen als alternatief voor primaire oppervlaktedelfstoffen. De organisatie rapporteert daarover conform een code van goede praktijk. Als documenten door een geïnformatiseerd systeem worden opgemaakt, uitgereikt, ontvangen of bewaard, worden de gegevens die op informatiedragers geplaatst zijn, in een leesbare en verstaanbare vorm aan de OVAM bezorgd;
14° beschikken over de nodige infrastructuur en installaties voor de exploitatie van de opslagplaats, het centrum of de inrichting;
15° beschikken over de nodige vergunningen overeenkomstig de bepalingen van de geldende wetgeving;
16° beschikken over een keuringsattest waarin een erkende bodembeheerorganisatie attesteert dat aan de voorwaarden, vermeld in punt 1° tot en met 15°, is voldaan. Het keuringsattest is maximaal honderdzestig dagen oud. De keuring voldoet aan de procedure die de OVAM heeft goedgekeurd;
17° voldoen aan de voorwaarden die opgelegd zijn door of krachtens het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid en het decreet betreffende de omgevingsvergunning.
De grondige kennis, vermeld in het eerste lid, 3°, wordt aangetoond met academische diploma's, met diploma's van het hoger onderwijs van het lange type of daarmee gelijkgestelde diploma's, uitgereikt in een lidstaat van de Europese Unie.
De ervaring, vermeld in het eerste lid, 4°, 6° en 7°, wordt aangetoond aan de hand van een curriculum vitae.
De grondige kennis, vermeld in het eerste lid, 5° en 7°, wordt aangetoond aan de hand van een curriculum vitae of aan de hand van een interview, afgenomen door en op verzoek van de OVAM.
```

### flemish-vlarebo-2007 p-eeeabbe6dafc466a262bbee6 (cited by lk-90f0dda3-905c-4ef8-b819-af9953f85f5c)

```text
§ 4. De uitvoerder van de werken werkt conform een code van goede praktijk. De code van goede praktijk voor de tijdelijke oeverdeponie voor ontwatering van bagger- en ruimingsspecie wordt op voorstel van de OVAM vastgesteld door de minister.
De code van goede praktijk bepaalt de randvoorwaarden en kwaliteitseisen voor de tijdelijke oeverdeponie van bagger- en ruimingsspecie voor ontwatering van bagger- en ruimingsspecie tijdens de uitvoering van bepaalde onderhoudswerken aan waterlopen.
```

### flemish-vlarebo-2007 p-4d343ab115e6fd7dbf38a67b (cited by lk-90f0dda3-905c-4ef8-b819-af9953f85f5c)

```text
§ 5. De ontwaterde bagger- of ruimingspecie wordt uiterlijk 120 dagen na de beëindiging van de bagger- of ruimingswerken afgevoerd of gebruikt conform artikel 190 tot en met 192.
```

### flemish-vlarebo-2007 p-fc367ee86cefd5d6ad7dd205 (context by lk-90f0dda3-905c-4ef8-b819-af9953f85f5c)

```text
Bagger- en ruimingsspecie met concentraties van stoffen die lager zijn dan of gelijk zijn aan 80% van de overeenstemmende bodemsaneringsnormen van het bestemmingstype waarin de ontvangende oever wordt ingedeeld conform de bepalingen van bijlage IV, die bij dit besluit is gevoegd, mag worden uitgespreid op die oever om te ontwateren.
Bagger- en ruimingsspecie die voldoet voor gebruik conform titel III, hoofdstuk XIII van dit besluit, maar met concentraties van stoffen die hoger zijn dan 80% van de overeenstemmende bodemsaneringsnormen van het bestemmingstype waarin de ontvangende oever wordt ingedeeld conform de bepalingen van bijlage IV, die bij dit besluit is gevoegd, mag voor de ontwatering ervan en in afwachting van de afvoer ervan op de oevers van de waterloop worden gedeponeerd op voorwaarde dat de nodige maatregelen worden getroffen opdat de bagger- en ruimingsspecie niet vermengd wordt met de onderliggende bodem.
```

### flemish-vlarebo-2007 p-81a5676c58d5407c79e14f09 (cited by lk-90f0dda3-905c-4ef8-b819-af9953f85f5c, lk-9171b990-599f-4633-b210-92e067e9ce47)

```text
Op basis van de ontvangstverklaring en een lijst met verschillende bestemmingen reikt de erkende bodembeheerorganisatie, de erkende tussentijdse opslagplaats, het erkende grondreinigingscentrum of de erkende inrichting voor de opslag en behandeling van bagger- en ruimingsspecie een bodembeheerrapport uit.
De uitvoerder van de werken bezorgt een kopie van het bodembeheerrapport aan de initiatiefnemer van de werken.
```

### flemish-vlarebo-2007 p-e24bb05df6e631048bfbff36 (cited by lk-90f0dda3-905c-4ef8-b819-af9953f85f5c, lk-9171b990-599f-4633-b210-92e067e9ce47)

```text
§ 1. Voorafgaand aan de bagger- of ruimingswerken wordt een technisch verslag opgemaakt. De initiatiefnemer van de werken bezorgt het technisch verslag aan een erkende bodembeheerorganisatie.
De erkende bodembeheerorganisatie behandelt het technisch verslag volgens de procedure, vermeld in artikel 185 tot en met 188.
```

### flemish-vlarebo-2007 p-9ea72b40db9c4c1c18c93460 (context by lk-90f0dda3-905c-4ef8-b819-af9953f85f5c)

```text
§ 2. Voor de oeverdeponie langs onbevaarbare waterlopen en langs polderwaterlopen bezorgt de initiatiefnemer van de werken het technisch verslag en de conformverklaring ervan uiterlijk dertig dagen voor de start van de werken aan het gemeentebestuur op het grondgebied waarvan de werken worden uitgevoerd. Op hetzelfde moment deelt hij aan het gemeentebestuur de geplande begindatum mee.
De gemeente legt de gegevens ter inzage.
```

### flemish-vlarebo-2007 p-045c5f5572680210762615d0 (cited by lk-90f0dda3-905c-4ef8-b819-af9953f85f5c)

```text
§ 3. De uitvoerder van de werken meldt de start van de werken aan een erkende bodembeheerorganisatie.
```

### flemish-vlarebo-2007 p-1e70de2eca711eb88111f819 (context by lk-90f0dda3-905c-4ef8-b819-af9953f85f5c)

```text
§ 2. De initiatiefnemer van de werken bezorgt het technisch verslag en de conformverklaring ervan uiterlijk dertig dagen na de behandeling door de erkende bodembeheerorganisatie aan het gemeentebestuur op het grondgebied waarvan de werken zijn uitgevoerd.
De gemeente legt de gegevens ter inzage.
```

### flemish-vlarebo-2007 p-3d3e56c52256521450770ea3 (context by lk-9171b990-599f-4633-b210-92e067e9ce47)

```text
De ontvanger bevestigt de geleverde hoeveelheden met een ontvangstverklaring. De uitvoerder van de werken bezorgt een ontvangstverklaring aan de erkende tussentijdse opslagplaats, het erkende grondreinigingscentrum of de erkende inrichting voor de opslag en behandeling van bagger- en ruimingsspecie. De ontvangstverklaring bevestigt dat de bodemmaterialen conform de grondverzettoelating zijn geleverd en gebruikt zullen worden conform de grondverzettoelating.
Op basis van de ontvangstverklaring maakt de erkende tussentijdse opslagplaats, het erkende grondreinigingscentrum of de erkende inrichting voor de opslag en behandeling van bagger- en ruimingsspecie het bodembeheerrapport op en bezorgt een kopie ervan aan de eindgebruiker.
```

### flemish-vlarebo-2007 p-211a0a16ab69d9fd54fad1d6 (cited by lk-9171b990-599f-4633-b210-92e067e9ce47)

```text
In afwijking van artikel 192 en 196 kan voor het gebruik van een hoeveelheid bodemmaterialen die kleiner dan 250 m3 is en die voldoet aan de voorwaarden, vermeld in artikel 161, § 1, en artikel 162, of aan de voorwaarden, vermeld in artikel 168 en 169, voor de uitreiking van een bodembeheerrapport de procedure, vermeld in artikel 198 en 199, gevolgd worden.
```

### flemish-vlarebo-2007 p-adb0e26abd8d88e0c81e6d97 (cited by lk-9171b990-599f-4633-b210-92e067e9ce47)

```text
De uitvoerder van de werken bezorgt een ontvangstverklaring aan de erkende bodembeheerorganisatie, de erkende tussentijdse opslagplaats, het erkende grondreinigingscentrum of de erkende inrichting voor de opslag en behandeling van bagger- en ruimingsspecie die de grondverzettoelating heeft uitgereikt. De ontvangstverklaring bevestigt dat de bodemmaterialen op de plaats van bestemming zijn geleverd en gebruikt zullen worden overeenkomstig de grondverzettoelating.
De ontvangstverklaring vormt onderdeel van de procedure die de bodembeheerorganisatie toelaat het beoogde gebruik te controleren.
```

### flemish-vlarebo-2007 p-eb92c516f96038dc542bba95 (context by lk-9171b990-599f-4633-b210-92e067e9ce47)

```text
§ 4. In afwijking van paragraaf 1 tot en met 3 kan bagger- en ruimingsspecie die vanuit bouwtechnisch of milieukundig oogpunt niet valoriseerbaar is om te gebruiken voor bouwkundig bodemgebruik of in een vormvast product, worden verwijderd conform de bepalingen van het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen. Het potentieel tot valorisatie van bagger- en ruimingsspecie die vanuit bouwtechnisch of milieukundig oogpunt geschikt is, wordt bepaald op basis van de beste beschikbare technieken die geen overmatig hoge kosten met zich meebrengen.
```

### flemish-vlarebo-2007 p-8f35e07cd7ab84c0668ecf47 (cited by lk-9171b990-599f-4633-b210-92e067e9ce47)

```text
§ 5. Er wordt nagegaan of aan de voorwaarden, vermeld in paragraaf 1 tot en met paragraaf 3, is voldaan aan de hand van een technisch verslag.
De reinigbaarheid, vermeld in paragraaf 3, tweede lid, laatste zin, en de valorisatie, vermeld in paragraaf 4, worden beoordeeld conform een code van goede praktijk die op voorstel van de OVAM wordt vastgesteld door de minister.
```

### flemish-vlarebo-2007 p-65f4a05bd43f104430b3bc88 (context by lk-9171b990-599f-4633-b210-92e067e9ce47)

```text
Met behoud van de toepassing van artikel 168 kunnen bodemmaterialen alleen voor bouwkundig bodemgebruik of in een vormvast product worden gebruikt onder de twee volgende voorwaarden :
1° het gehalte aan stenen en steenachtige materialen die niet van nature aanwezig zijn, bedraagt maximaal vijfentwintig massaprocent;
2° het gehalte aan andere bodemvreemde materialen dan stenen of steenachtig materiaal bedraagt maximaal één massa- en volumeprocent.
```

### flemish-vlarebo-2007 p-ce9a0cd053a5a723b2a4cfb2 (context by lk-9171b990-599f-4633-b210-92e067e9ce47)

```text
In dit hoofdstuk wordt verstaan onder :
1° bouwkundig bodemgebruik : het niet-vormvaste gebruik van bodemmaterialen in een waterwerk, dijklichaam, wegenbouwkundig werk, bouwwerk en elk ander niet-vormvast gebruik van bodemmaterialen waarin de functie van de bodemmaterialen duidelijk te onderscheiden is van de functie van de onderliggende of omringende bodem;
2° eindgebruiker :
a) de eigenaar, exploitant of gebruiker van de ontvangende grond die de opdracht heeft gegeven om de bodemmaterialen te gebruiken;
b) de eigenaar of exploitant van de vergunde inrichting die de bodemmaterialen aanvaardt om ze te gebruiken in een vormvast product;
c) de waterloopbeheerder voor de oeverdeponie van bagger- en ruimingsspecie langs onbevaarbare waterlopen en grachten, beheerd door polders of wateringen ter uitvoering van de wet van 28 december 1967 op de onbevaarbare waterlopen en het koninklijk besluit van 30 januari 1958 houdende algemeen politiereglement van de polders en van de wateringen die stellen dat aangelanden de voorwerpen en stoffen, opgehaald uit de bedding van de waterloop, moeten laten plaatsen op hun grond;
3° fysisch scheiden : het wegnemen van een deel of het geheel van de steenfractie en andere bodemvreemde materialen dan stenen uit de bodemmaterialen;
4° initiatiefnemer van de werken :
a) de bouwheer van de grondwerken op de plaats van de uitgraving;
b) de waterloopbeheerder op de plaats van het baggeren of ruimen of degene die opdracht heeft gegeven tot het baggeren of het ruimen;
c) de bouwheer van de grondwerken op de plaats waar het bentonietslib vrijkomt;
d) de exploitant van de inrichting waar de grondbrij vrijkomt;
5° kadastrale werkzone: een geheel van gronden, met soortgelijke kenmerken die een gelijkwaardig betekenisvol effect op het milieu hebben of een gelijkwaardig betekenisvol risico voor de volksgezondheid inhouden, dat afgebakend wordt met het oog op het gebruik van bodemmaterialen in het kader van de uitvoering van een project.
De soortgelijke kenmerken hebben betrekking op de bodem, de functies die de bodem vervult of zal vervullen en de activiteiten die op de bodem worden uitgeoefend, in het bijzonder:
a) het bestemmingstype, de voormalige en huidige functie van de gronden;
b) de toekomstige functie van de gronden;
c) de verontreinigingshypothese voor de bodem van de gronden;
d) de verontreinigingskarakteristieken van de bodem van de gronden:
1) de verontreinigingstoestand;
2) het verspreidingspatroon;
```

### flemish-vlarebo-2007 p-2d72bfa64d923795dc21819e (cited by lk-9171b990-599f-4633-b210-92e067e9ce47)

```text
3) de aard van de verontreiniging;
4) de ernst van de verontreiniging;
e) de specifieke toepassing van bodemmaterialen die in het verleden aangevoerd zijn.
Het project kan bestaan uit de uitvoering van natuurinrichting, landinrichting of landschapsaanleg, of de ontwikkeling van een bouwwerk, infrastructuur of een civieltechnische toepassing, of meerdere van die elementen samen, waarbij de verwezenlijking van die elementen een geografisch of operationeel samenhangend geheel vormt dat gefaseerd kan worden uitgevoerd en voorwerp kan zijn van afzonderlijke vergunningen of machtigingen;
6° ontvangende grond : de grond waarop bodemmaterialen worden gebruikt;
7° ontvanger : de natuurlijke persoon of rechtspersoon die de bodemmaterialen gebruikt voor rekening van de eindgebruiker of de eindgebruiker zelf;
8° opmetingstabel : de tabel waarop de volumes en de gebruiksmogelijkheden van de bodemmaterialen vermeld staan;
9° tussentijdse opslagplaats : de locatie voor een in de tijd beperkte opslag van bodemmaterialen in afwachting van het gebruik ervan;
10° uitvoerder van de werken : de natuurlijke persoon of rechtspersoon die de werken uitvoert in opdracht en voor rekening van de initiatiefnemer van de werken;
11° verdachte grond :
a) risicogrond;
b) grond die opgenomen is in het Grondeninformatieregister, als in een bodemonderzoek in het vaste deel van de aarde van die grond concentraties van stoffen zijn aangetroffen die hoger liggen dan de richtwaarden voor de bodemkwaliteit voor het vaste deel van de aarde;
c) openbare weg, oude wegbedding en wegberm;
d) grond waarvoor aanwijzingen bestaan van de aanwezigheid in het vaste deel van de aarde van stoffen in concentraties die hoger liggen dan de richtwaarden voor de bodemkwaliteit van het vaste deel van de aarde, en die is aangewezen door de minister;
e) waterbodem van een oppervlaktewaterlichaam waarin huishoudelijk afvalwater of bedrijfsafvalwater wordt geloosd, of die hemelwater ontvangt dat afkomstig is van een gewest-, provinciale en snelweg;
12° vormvast product : elk product waarin bodemmaterialen worden gebruikt en dat vormvast is gemaakt door bindmiddelen of thermische processen;
13° zone voor het gebruik ter plaatse : de zone waarin de bodemmaterialen op dezelfde plaats worden teruggelegd;
14° zoneringsplan : het plan van de plaats van de uitgraving, het baggeren of het ruimen waarop de verschillende gebruiksmogelijkheden van de uit te graven of van de uit te baggeren of te ruimen waterbodem grafisch worden voorgesteld, of het plan waarop de indeling van de verschillende gebruiksmogelijkheden van de deelpartijen van een partij opgeslagen bodemmaterialen grafisch worden voorgesteld.
```

### flemish-vlarebo-2007 p-e3e00eb355a6fcd537cf0338 (context by lk-9171b990-599f-4633-b210-92e067e9ce47)

```text
Een kadastrale werkzone wordt afgebakend conform een code van goede praktijk die op voorstel van de OVAM wordt vastgesteld door de minister. De code van goede praktijk voor de afbakening van een kadastrale werkzone wordt op voorstel van de OVAM vastgesteld door de minister.
```

### flemish-vlarebo-2007 p-83846491dcfa1a85922a79e5 (context by lk-9171b990-599f-4633-b210-92e067e9ce47)

```text
§ 1. De grondverzettoelating wordt opgemaakt door een erkende bodembeheerorganisatie. De grondverzettoelating kan ook worden opgemaakt door een erkende tussentijdse opslagplaats, een erkend grondreinigingscentrum of een erkende inrichting voor de opslag en behandeling van bagger- en ruimingsspecie, telkens voor de bodemmaterialen die de opslagplaats, het grondreinigingscentrum of de inrichting aanvaard heeft.
```

### flemish-vlarebo-2007 p-9e6b09493e23b8341d52c803 (cited by lk-9171b990-599f-4633-b210-92e067e9ce47)

```text
§ 2. De grondverzettoelating wordt uitgereikt op basis van een duidelijke beschrijving van het beoogde gebruik van de bodemmaterialen en de verklaringen ter zake, zoals opgelegd in de conformverklaring van het technisch verslag.
Met behoud van de toepassing van het eerste lid wordt de grondverzettoelating bij de procedure kleine hoeveelheden, vermeld in artikel 197 tot en met 199, uitgereikt op basis van een verklaring dat de bodemmaterialen op verschillende bestemmingen geleverd zullen worden.
De grondverzettoelating bevestigt het beoogde gebruik en staat toe dat de bodemmaterialen verplaatst worden naar de beoogde plaats van gebruik.
```

### flemish-vlarebo-2007 p-79c687e0533014595ecf2efc (context by lk-9171b990-599f-4633-b210-92e067e9ce47)

```text
§ 3. De grondverzettoelating bevat al de volgende gegevens :
1° de identiteit van de uitvoerder van de werken;
2° de nodige verwijzingen naar het technisch verslag en de conformverklaring van het technisch verslag;
3° de plaats van bestemming van de bodemmaterialen;
4° een gedetailleerde beschrijving van het beoogde gebruik van de bodemmaterialen;
5° de nodige verwijzingen naar de studie van de ontvangende grond, de acceptatievoorwaarden van een groeve of graverij, uitgraving of andere put, vergund conform rubriek 60 van bijlage 1 van VLAREM II, de gebruiksvoorwaarden van het conformiteitsattest van een bodemsaneringsproject, of de gebruiksvoorwaarden voor het gebruik voor bouwkundig bodemgebruik of in een vormvast product, als dat van toepassing is;
6° aanvullende voorwaarden en uitvoeringsbepalingen die afhankelijk zijn van het beoogde gebruik, als dat van toepassing is.
```

### flemish-vlarebo-2007 p-d51e6320535e3c235707adbb (context by lk-92d8806c-9040-4ca7-9126-263465fb5fbe)

```text
Overeenkomstig artikel 50, § 1, van het Bodemdecreet spreekt de OVAM zich uit over de conformiteit van het bodemsaneringsproject met de vereisten van artikel 47 tot en met 48 van het Bodemdecreet, en met de procedure, vastgesteld krachtens artikel 49 van het Bodemdecreet.
```

### flemish-vlarebo-2007 p-56a4495dc08fc48abf8b4324 (cited by lk-92d8806c-9040-4ca7-9126-263465fb5fbe)

```text
§ 1. Als de OVAM van oordeel is dat het bodemsaneringsproject niet conform de vereisten van artikel 47 tot en met 48 van het Bodemdecreet werd opgesteld, en de procedure, vermeld in artikel 49 van het Bodemdecreet, niet werd nageleefd, legt ze aanvullingen op of wijzigingen aan het bodemsaneringsproject op.
Als de OVAM aanvullingen of wijzigingen oplegt, kan ze een termijn bepalen waarbinnen het aangepaste bodemsaneringsproject aan de OVAM moet worden bezorgd. Het aangepast bodemsaneringsproject wordt aan de OVAM bezorgd op dezelfde wijze als vermeld in artikel 77 van dit besluit.
```

### flemish-vlarebo-2007 p-ab2558b6b1938b7455993fdc (context by lk-92d8806c-9040-4ca7-9126-263465fb5fbe)

```text
§ 2. De OVAM stelt de opdrachtgever van het bodemsaneringsproject in kennis van de beslissing over het opleggen van aanvullingen op of wijzigingen aan het bodemsaneringsproject.
```

### flemish-vlarem-ii-1995 p-a2300d3a73ff4ef366d18961 (context by lk-06c887cf-b9c5-42a8-a577-8b3863a75cff)

```text
§1. De exploitant staat in voor het toezicht op de laad- en losactiviteiten van kunststof granulaat op de ingedeelde inrichting of activiteit en zorgt ervoor dat bij het verlaten van de ingedeelde inrichting of activiteit:
1° de laadruimte van de container of trailer van het voertuig veegschoon is na het lossen;
2° het laadcompartiment van het voertuig goed afgesloten is om verliezen te voorkomen;
3° de buitenkant van het voertuig vrij is van kunststof granulaat.
De exploitant verzamelt de restladingen kunststof granulaat en het veegvuil in een recipiënt dat daarvoor is bestemd. Als dat mogelijk is, worden de restladingen kunststof granulaat en het veegvuil opnieuw ingezet als grondstof. Als de restladingen kunststof granulaat en het veegvuil niet opnieuw als grondstof kunnen worden ingezet, worden ze opgehaald en afgevoerd conform de regelgeving over afvalstoffen.
```

### flemish-vlarem-ii-1995 p-a4f55eb337eb0996be2c044a (cited by lk-06c887cf-b9c5-42a8-a577-8b3863a75cff)

```text
ART. 5.6.1.1.10. (vanaf 2025-01-01)
Met betrekking tot het vullen van de vaste houders en tankwagens gelden de volgende regels:
1° de nodige maatregelen worden getroffen om het morsen van brandbare vloeistoffen en verontreiniging van de bodem, het grond- en oppervlaktewater te voorkomen;
2° de soepele slang, die dient voor het bevoorraden, wordt door een toestel met schroefkoppeling of een gelijkwaardig systeem met de opening van de houder of van de kanalisatie verbonden;
3° elke vulverrichting gebeurt onder het toezicht van de exploitant of zijn aangestelde; dit toezicht wordt zo georganiseerd dat de vuloperatie kan gecontroleerd worden en in geval van een incident onverwijld kan worden ingegrepen;
4° om overvulling te voorkomen, wordt bij de vaste houders in een van de volgende systemen tegen overvulling voorzien conform bijlage 5.17.7, die bij dit besluit is gevoegd:
a) een overvulwaarschuwingssysteem met een akoestisch signaal dat verwittigt zodra de te vullen houder voor 95% is gevuld, en dat hoorbaar is voor de leverancier. Het voormelde systeem kan mechanisch of elektronisch zijn. Een houder die is geplaatst voor 1 januari 2025, met alleen een alarmfluit als waarschuwingssysteem is maar afdoende tot en met 31 december 2027 om te voldoen aan deze bepaling;
b) een overvulbeveiligingssysteem waarbij de vloeistoftoevoer automatisch wordt afgesloten zodra de te vullen houder voor maximaal 98% is gevuld. Het voormelde systeem kan mechanisch of elektronisch zijn;
5° elke houder wordt voorzien van een mogelijkheid tot peilmeting;
6° de standplaats van de tankwagen of -wagon, de zones waar de vul- en lospunten van de vaste houders gegroepeerd zijn, en de vulzones bij de verdeelinstallatie bevinden zich altijd op het terrein van de inrichting, zijn voldoende draagkrachtig en bestand tegen de vloeistoffen die er verladen worden. Om gelekte vloeistoffen te kunnen opvangen en afvoeren, en brandverspreiding tegen te gaan, zijn de voormelde zones op de volgende wijze uitgerust:
a) de standplaats van de tankwagen of -wagon voor het vullen van de vaste houders is uitgerust met een vaste vloeistofdichte zone van minimaal 8 m² waarboven de pompen van de tankwagen of -wagon en de aansluitingen tussen de tankwagen of -wagon en de leidingen naar de vul- en lospunten zich moeten bevinden. De voormelde vaste vloeistofdichte zone wordt duidelijk en onuitwisbaar gemarkeerd, behalve als de volledige standplaats van de tankwagen of -wagon vloeistofdicht is ingericht. De voormelde vaste vloeistofdichte zone is voorzien van de nodige hellingen en eventueel opstaande randen, zodat alle gelekte vloeistoffen afvloeien naar een opvangsysteem, rekening houdend met de bepalingen, vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd;
b) de volledige standplaats van de tankwagen of -wagon voor het vullen van de tankwagen of -wagon is uitgerust met een vaste vloeistofdichte zone. De voormelde vaste vloeistofdichte zone is voorzien van de nodige hellingen en eventueel opstaande randen, zodat alle gelekte vloeistoffen afvloeien naar een opvangsysteem, rekening houdend met de bepalingen, vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd;
c) als de vul- en lospunten van de vaste houders zich buiten de inkuiping en buiten de vaste vloeistofdichte zone bevinden, is die zone rond de vul- en lospunten voorzien van een vaste vloeistofdichte voorziening;
d) eventuele koppelingen van leidingen tussen de tankwagen of -wagon en de vul- en lospunten zijn voorzien van een vloeistofdichte voorziening, wanneer deze zich buiten de inkuiping en buiten de vaste vloeistofdichte zone bevinden;
e) de vulzones bij de verdeelinstallatie zijn vloeistofdicht uitgevoerd;
f) de opgevangen vloeistoffen worden verwijderd conform de reglementaire bepalingen, met name over de verwijdering van afvalstoffen;
g) naargelang de eigenschappen van de opgeslagen producten en de manier en frequentie van verladen bepaalt de exploitant de capaciteit en inrichting van het opvangsysteem, en treft de exploitant de nodige bijkomende maatregelen ter bescherming van mens en milieu, rekening houdend met de bepalingen, vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd;
7° afdoende maatregelen worden getroffen voor het handhaven van de opslag bij atmosferische druk;
Het ondergronds verluchtings- en dampterugvoerleidingwerk voldoet aan dezelfde eisen als het overige leidingwerk; het bovengronds geïnstalleerd verluchtingsleidingwerk is bovendien mechanisch voldoende sterk;
8° een houder kan niet gevuld worden met een andere vloeistof dan de vloeistof waarvoor de houder is ontworpen, tenzij na een onderzoek conform bijlage 5.17.2, die bij dit besluit is gevoegd, door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, of door een bevoegd deskundige is bewezen dat die houder geschikt is en dat de installatie voldoet aan de voorschriften, vermeld in dit besluit.
```

### flemish-vlarem-ii-1995 p-58194de3c671807a6bd4c83c (context by lk-06c887cf-b9c5-42a8-a577-8b3863a75cff)

```text
In afwijking van het eerste lid, 6°, kunnen gelijkwaardige voorzieningen of maatregelen in de omgevingsvergunning worden toegelaten.
Het eerste lid, 6°, is niet van toepassing op:
1° opslagplaatsen die uitsluitend bestemd zijn voor de verwarming van gebouwen;
2° opslagplaatsen van brandbare vloeistoffen die in klasse 3 zijn ingedeeld.
```

### flemish-vlarem-ii-1995 p-f9fb10f1e3e08219f3e41c81 (context by lk-06c887cf-b9c5-42a8-a577-8b3863a75cff)

```text
ART. 5.6.1.1.1. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-3635f90ffdd36990cb507b64 (cited by lk-06c887cf-b9c5-42a8-a577-8b3863a75cff)

```text
§1. Deze afdeling is van toepassing op de opslagplaatsen voor brandbare vloeistoffen zoals ingedeeld in rubriek 6.4 van de indelingslijst. <?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-deeabd71f8da32adc8be24fc (cited by lk-06c887cf-b9c5-42a8-a577-8b3863a75cff)

```text
§2. De kortstondige opslag samenhangend met het vervoer over de weg, per spoor, over binnenwateren of zeewateren of door de lucht, met inbegrip van laden en lossen en de overbrenging naar of van een andere tak van vervoer in havens, op kaden of in spoorwegemplacementen is niet onderworpen aan de voorschriften van dit besluit.
Wanneer de vloeistoffen, vermeld in dit besluit, echter worden opgeslagen in opslagplaatsen die gelegen zijn in havens, langs kaden of spoorwegemplacementen en die bestemd zijn om regelmatig dergelijke vloeistoffen kortstondig op te slaan, dan zijn deze opslagplaatsen wel onderworpen aan de voorschriften van dit besluit.
```

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-1da3ef29fe149a95025b832b (context by lk-06c887cf-b9c5-42a8-a577-8b3863a75cff, lk-220d70e6-d147-496a-839b-95f0be4b5c32)

```text
16.3. | | | | a) 5 kW tot en met 200 kW | | | 3
16.3. | | | | b) meer dan 200 kW | | | 2 | T
16.3. | 3° Installaties voor de vloeibaarmaking van koolstofdioxide, inclusief bijhorende installaties voor de zuivering van koolstofdioxide, voor het vervoer van koolstofdioxidestromen voor geologische opslag | | | | | | 1 | N, Yk | | M1
16.4. | inrichtingen voor het niet-huishoudelijk vullen van verplaatsbare recipiënten en voor de bevoorrading van motorvoertuigen, met uitzondering van de inrichtingen, vermeld in rubriek 16.9, met:
16.4. | 1° | gevaarlijke gassen, op basis van de etikettering gekenmerkt door het gevarenpictogram GHS02 ( ) of GHS06 ( ) | | | | | 1 | | B | M2
16.4. | 2° | andere gassen dan de gevaarlijke gassen, vermeld in punt 1° | | | | | 2
16.4. | Opmerking Onder “gekenmerkt zijn door een gevarenpictogram” wordt verstaan: a) het voorkomen van een of meer van de gevarenpictogrammen GHS01 tot en met GHS09, als etiketteringselement op het etiket b) het voorkomen van een of meer van de gevarenpictogrammen GHS01 tot en met GHS09, als etiketteringselement in hoofdstuk 2 van het veiligheidsinformatieblad.
16.5. | ontspanningsstations voor gassen, met een maximumdebiet van meer dan 20.000 Nm3/h | | | | | | 1 | | B | M2
16.6. | gasautoklaven met een inhoudsvermogen van:
16.6. | 1° | 25 tot en met 500 l | | | | | 2 | | N
16.6. | 2° | meer dan 500 l | | | | | 1 | | N
16.7. | […]
16.8. | […]
16.9. | aardgas:
16.9. | a) | inrichting voor de bovengrondse opslag of overslag van aardgas, niet ingedeeld in rubriek 17 met een opslagcapaciteit:
16.9. | a) | 1° | | tot en met 1000 m³ | | | 3
16.9. | a) | 2° | | van meer dan 1000 m³ tot en met 10.000 m³ | | | 2
16.9. | a) | 3° | | van meer dan 10.000 m³ | | | 1 | | A | M2
16.9. | b) | ondergronds aangelegde opslagplaatsen van aardgas, niet ingedeeld in rubriek 17 | | | | | 1 | E,N | A | M2
16.9. | c) | niet voor publiek toegankelijke aardgasaflevereenheden ("homecompressors") met een totale capaciteit tot en met 20 Nm³/uur aanzuigzijdig debiet | | | | | 3
```

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-628a88590184136c92f453f6 (cited by lk-06c887cf-b9c5-42a8-a577-8b3863a75cff, lk-220d70e6-d147-496a-839b-95f0be4b5c32)

```text
16.9. | d) | niet voor publiek toegankelijke aardgasafleverinstallaties met een totale capaciteit tot en met 20 Nm³/uur aanzuigzijdig debiet en een maximale aardgasopslag met een waterinhoud tot en met 3000 l | | | | | 2
16.9. | e) | andere inrichtingen voor de bevoorrading van motorvoertuigen met aardgas dan de inrichtingen, vermeld in rubriek 16.9, c), en 16.9, d) | | | | | 1 | | B | M2
| f) | commerciële winning van aardgas als de gewonnen hoeveelheid meer dan 500.000 Nm³ aardgas per dag bedraagt | | | | | 1 | E,N | A | M2
| g) | winning van andere koolwaterstoffen dan de gasvormige koolwaterstoffen, vermeld in rubriek 16.9, f), zoals gedefinieerd in artikel 2, 2°, van het decreet van 8 mei 2009 betreffende de diepe ondergrond | | | | | 1 | E,N | A | M2
16.10. | ondergrondse opslag van gasvormige brandstoffen met een opslagcapaciteit :
16.10. | 1° | tot en met 1000 m3 | | | | | 3
16.10. | 2° | van meer dan 1000 m3 tot en met 10.000 m3 | | | | | 2
16.10. | 3° | van meer dan 10.000 m3 | | | | | 1 | | A | M2
16.11. | ondergrondse opslag van koolstofdioxide: opslaglocaties als vermeld in het decreet van 8 mei 2009 betreffende de diepe ondergrond | | | | | | 1 | N,W,Yk | | M1
16.12. | installaties die met het oog op de geologische opslag overeenkomstig het decreet van 8 mei 2009 betreffende de diepe ondergrond of richtlijn 2009/31/EG van het Europees Parlement en de Raad van 23 april 2009 betreffende de geologische opslag van kooldioxide en tot wijziging van Richtlijn 85/337/EEG van de Raad, de Richtlijnen 2000/60/EG, 2001/80/EG, 2004/35/EG, 2006/12/EG en 2008/1/EG en Verordening (EG) nr. 1013/2006 van het Europees Parlement en de Raad:
16.12. | 1° koolstofdioxidestromen afvangen | | | | | | 1 | N | A | M2
16.12. | 2° koolstofdioxidestromen afvangen, afkomstig van installaties die met een X zijn aangeduid in de vierde kolom van de indelingslijst | | | | | | 1 | M,N,X | A | M1
16.12. | 3° broeikasgassen afvangen, afkomstig van installaties die met een Y zijn aangeduid in de vierde kolom van de indelingslijst | | | | | | 1 | N,Yk | A | M1
17. | Gevaarlijke stoffen Voor de toepassing van deze rubriek worden als “gevaarlijke producten” beschouwd de stoffen en de mengsels, vermeld in de CLP-verordening. Als uitzondering daarop vallen alle aerosolen waarop minstens een gevarenpictogram is aangebracht, echter altijd onder deze rubriek. De aerosolen worden alleen ingedeeld in rubriek 17.1.1 en, in voorkomend geval, ook in rubriek 17.2. Met uitzondering van rubriek 17.2 vallen onder de toepassing van deze rubriek alleen de gevaarlijke producten die gekenmerkt worden door minstens een gevarenpictogram als etiketteringselement volgens de CLP-verordening. Onder “gekenmerkt zijn als gevaarlijk product door minstens één gevarenpictogram” wordt verstaan: a) het voorkomen van een of meer van de gevarenpictogrammen GHS01 tot en met GHS09, als etiketteringselement op het etiket b) het voorkomen van een of meer van de gevarenpictogrammen GHS01 tot en met GHS09, als etiketteringselement in hoofdstuk 2 van het veiligheidsinformatieblad. Voor een gevaarlijke vloeistof of vaste stof die op basis van etikettering gekenmerkt wordt door verschillende gevarenpictogrammen, geldt in subrubriek 17.3 een meervoudige subrubricering. Voor de subrubricering van vloeibare brandstoffen moet evenwel uitsluitend met het gevarenpictogram GHS02 rekening gehouden worden. Vloeibare brandstoffen die niet gekenmerkt worden door gevarenpictogram GHS02, worden ingedeeld in rubriek 6.4 in plaats van in rubriek 17.3.
17.1. | opslagplaatsen voor aerosolen waarop minstens één gevarenpictogram is aangebracht, en opslagplaatsen voor gevaarlijke gassen
17.1.1. | opslagplaatsen voor aerosolen waarop minstens één gevarenpictogram is aangebracht, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, met een gezamenlijke netto-inhoud van:
| 1° | 300 liter tot en met 3000 liter | | | | | 3
| 2° | meer dan 3000 liter tot en met 30.000 liter | | | | | 2 | T
| 3° | meer dan 30.000 liter | | | | | 1 | T | B | M2
17.1.2. | opslagplaatsen voor gevaarlijke gassen, met uitzondering van de opslagplaatsen, vermeld in rubriek 17.1.1
```

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-eebc543041c06a7aaa448dce (cited by lk-06c887cf-b9c5-42a8-a577-8b3863a75cff, lk-220d70e6-d147-496a-839b-95f0be4b5c32)

```text
17.1.2.1. | opslagplaatsen voor gevaarlijke gassen in verplaatsbare recipiënten, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, met een gezamenlijk waterinhoudsvermogen van: Opmerking: De gebruikte verplaatsbare recipiënten moeten worden meegeteld voor de bepaling van het gezamenlijke waterinhoudsvermogen. Verplaatsbare recipiënten aangeschakeld aan verplaatsbare verbruikstoestellen, worden niet meegeteld. Verplaatsbare recipiënten aangeschakeld aan vaste verbruikstoestellen, worden evenmin meegeteld als het waterinhoudsvermogen van de recipiënt of van de flessenbatterij minder dan 300 liter bedraagt.
17.1.2.1. | 1° | 300 liter tot en met 1000 liter | | | | | 3
17.1.2.1. | 2° | meer dan 1000 liter tot en met 10.000 liter | | | | | 2 | T
17.1.2.1. | 3° | meer dan 10.000 liter | | | | | 1 | T | B | M2
17.1.2.2. | opslagplaatsen voor gevaarlijke gassen in vaste reservoirs, uitgezonderd de opslagplaatsen van drukvaten die deel uitmaken van compressoren, en uitgezonderd buffervaten (reserve aan koelmiddel in een opslagtank waarvan de afnameleiding afgesloten is van het koelcircuit, is wel ingedeeld), met een gezamenlijk waterinhoudsvermogen:
17.1.2.2. | 1° | tot en met 3000 liter | | | | | 3
17.1.2.2. | 2° | van meer dan 3000 liter tot en met 10.000 liter | | | | | 2 | T
17.1.2.2. | 3° | van meer dan 10.000 liter | | | | | 1 | T | B | M2
17.2. | inrichtingen met risico’s voor zware ongevallen, waarbij gevaarlijke stoffen zijn betrokken (EU-richtlijn 2012/18/EU van 4 juli 2012 betreffende de beheersing van de gevaren van zware ongevallen waarbij gevaarlijke stoffen zijn betrokken)
17.2.1. | inrichting waar gevaarlijke producten in hoeveelheden die gelijk zijn aan of groter zijn dan de hoeveelheid, vermeld in bijlage 5, deel 1 en 2, kolom 2, bij dit besluit, aanwezig zijn, in voorkomend geval gebruikmakend van de sommatieregel, vermeld in noot 4 bij bijlage 5, deel 1 en deel 2 noot: lagedrempelinrichting | | | | | | 1 | G | A | M2 | B
17.2.2. | VR-plichtige inrichting waar gevaarlijke producten in hoeveelheden die gelijk zijn aan of groter zijn dan de hoeveelheid, vermeld in bijlage 5, deel 1 en 2, kolom 3, bij dit besluit, aanwezig zijn, in voorkomend geval gebruikmakend van de sommatieregel, vermeld in noot 4 bij bijlage 5, deel 1 en deel 2 noot: hogedrempelinrichting | | | | | | 1 | G | A | M2 | B
17.3. | opslagplaatsen voor gevaarlijke vloeistoffen en vaste stoffen, met uitzondering van de opslagplaatsen, vermeld in rubriek 17.1, 17.4 en rubriek 48 opmerking De omschrijving van de rubrieken wordt telkens voorafgegaan door een titel die de rubriek zo accuraat mogelijk duidt. Die titel geeft een eerste indicatie van de draagwijdte van de subrubriek, maar moet altijd nader gespecificeerd worden aan de hand van gevarenpictogram GHS01 tot en met GHS09.
17.3.1. | ontploffingsgevaarlijke vloeistoffen en vaste stoffen opslagplaatsen voor vloeistoffen en vaste stoffen op basis van etikettering, gekenmerkt door het gevarenpictogram GHS01 ( ), met een gezamenlijke opslagcapaciteit van:
17.3.1. | 1° | meer dan1 kg tot en met 100 kg | | | | | 3
17.3.1. | 2° | meer dan 100 kg tot en met 1 ton | | | | | 2 | | | | A
17.3.1. | 3° | meer dan 1 ton | | | | | 1 | G | B | M2 | B
17.3.2. | brandgevaarlijke vloeistoffen en vaste stoffen opslagplaatsen voor vloeistoffen en vaste stoffen op basis van etikettering, gekenmerkt door het gevarenpictogram GHS02 ( )
17.3.2.1. | ontvlambare vloeistoffen van gevarencategorie 3
17.3.2.1.1. | gasolie, diesel, lichte stookolie en gelijkaardige vloeistoffen met een vlampunt ≥ 55 °C met een gezamenlijke opslagcapaciteit van:
17.3.2.1.1. | 1° | a) | | | 5 ton tot en met 20 ton als de inrichting hoort bij de woonfunctie van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt | | 3
```

### flemish-vlarem-ii-1995 p-4a2fc2b0a87252a938eb9ad4 (context by lk-06c887cf-b9c5-42a8-a577-8b3863a75cff)

```text
ART. 5.6.1.1.5. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-e34e35e36fab786bdbe3d08f (context by lk-0742d036-58cb-4021-b4e6-16883d5e5601)

```text
§ 1. Uitgegraven bodem mag slechts wor­den aanvaard op voorwaarde dat de oorsprong en de herkomst ervan bekend zijn en de samenstelling is vastgelegd overeenkomstig het besluit van de Vlaamse Regering van 14 december 2007 betreffende de bodemsanering en de bodembescherming.
De uitgegraven bodem wordt aanvaard conform de bepalingen, vermeld in titel III, hoofdstuk XIII, afdeling IV, van het VLAREBO-besluit van 14 december 2007.
```

### flemish-vlarem-ii-1995 p-5e75c9b3a7d2fea8074c69f0 (cited by lk-0742d036-58cb-4021-b4e6-16883d5e5601)

```text
§ 2. Tenzij anders bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit of dit besluit is de installatie en het gebruik van een geijkte weegbrug met automatische registratie ver­plicht. De ijking gebeurt overeenkomstig de wet van 16 juni 1970 betreffende de meeteenheden, de meet­standaarden en de meetwerktuigen. De toegang van de aanvoerende vracht­wagens is slechts toegelaten over de in werking zijnde weegbrug.
```

### flemish-vlarem-ii-1995 p-f01e6967e8f867c828a14ee3 (context by lk-0742d036-58cb-4021-b4e6-16883d5e5601)

```text
§ 3. Tenzij anders bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit mag de normale aan- en afvoer van uitgegraven bodem niet vóór 7 uur en na 19 uur plaatsvinden.
```

### flemish-vlarem-ii-1995 p-c4c3a4e6ec867ac8165b6d9a (context by lk-0742d036-58cb-4021-b4e6-16883d5e5601)

```text
ART. 5.61.1. (vanaf 2019-04-01)
```

### flemish-vlarem-ii-1995 p-f55d437c2e7c034ca9618721 (cited by lk-0742d036-58cb-4021-b4e6-16883d5e5601)

```text
§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen ingedeeld onder rubriek 61 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-85f270c0bb172700c3389b8d (cited by lk-0742d036-58cb-4021-b4e6-16883d5e5601)

```text
§ 2. De voorschriften van dit hoofdstuk gelden onverminderd de bepalingen van het Bodemdecreet van 27 oktober 2006.
```

### flemish-vlarem-ii-1995 p-b3b0d39011865907aed60ac5 (context by lk-0742d036-58cb-4021-b4e6-16883d5e5601, lk-2bc1633e-076e-43fd-8bc3-cd16a06a8d18, lk-43ede4b0-d89a-460b-9acd-69db5fef5d22)

```text
ART. 5.61.4. (vanaf 2019-04-01)
Het mengen van partijen uitgegraven bodem met het oog op verdunnen van verontreiniging is verboden.
```

### flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03 p-9691dbddea79ed479596f1e5 (context by lk-0742d036-58cb-4021-b4e6-16883d5e5601, lk-2bc1633e-076e-43fd-8bc3-cd16a06a8d18, lk-43ede4b0-d89a-460b-9acd-69db5fef5d22)

```text
59.9. | impregneren van houten oppervlakken elke activiteit waarbij een houtverduurzamingsmiddel in het hout wordt gebracht
59.9. | 1° | | | met een jaarlijks oplosmiddelverbruik van meer dan 25 ton | 1 | | A | M2 | B
59.10. | coating van leder Daaronder valt niet de coating van substraten met metalen met behulp van elektroforese en chemische spuittechnieken. Als de coatingactiviteit ook een stap omvat waarbij hetzelfde artikel wordt bedrukt, ongeacht de daarbij gebruikte techniek, wordt die stap als onderdeel van de coatingactiviteit beschouwd. Drukactiviteiten die als afzonderlijke activiteiten plaatsvinden, vallen daar niet onder.
59.10. | 1° | | | met een jaarlijks oplosmiddelverbruik van 10 ton tot en met 25 ton | 2 | | | | B
59.10. | 2° | | | met een jaarlijks oplosmiddelverbruik van meer dan 25 ton | 1 | | A | M2 | B
59.11. | fabricage van schoeisel elke activiteit met betrekking tot de fabricage van volledig schoeisel of delen daarvan
59.11. | 1° | | | met een jaarlijks oplosmiddelverbruik van meer dan 5 ton | 1 | | A | M2 | B
59.12. | lamineren van hout en kunststof elke activiteit met het oog op het aaneenhechten van hout of kunststof voor de vervaardiging van laminaten
59.12. | 1° | | | met een jaarlijks oplosmiddelverbruik van meer dan 5 ton | 1 | | A | M2 | B
59.13. | aanbrengen van lijmlagen activiteiten waarbij een kleefstof op een oppervlak wordt aangebracht, met uitzondering van het aanbrengen van lijmlagen en lamineren samenhangend met drukprocessen
59.13. | 1° | | | met een jaarlijks oplosmiddelverbruik van 5 ton tot en met 15 ton | 2 | | | | B
59.13. | 2° | | | met een jaarlijks oplosmiddelverbruik van meer dan 15 ton | 1 | | A | M2 | B
59.14. | vervaardiging van coatingmengsels, lak, inkt en kleefstoffen de vervaardiging van de bovenvermelde eindproducten en, als dat in dezelfde inrichting gebeurt, van halffabrikaten door het mengen van pigmenten, hars en kleefstoffen met organische oplosmiddelen of andere draagstoffen, waaronder dispergeren en predispergeren, aanpassen van de viscositeit en de kleur en bewerkingen om de verpakking te vullen met het eindproduct
59.14. | 1° | | | met een jaarlijks oplosmiddelverbruik van 100 ton tot en met 1000 ton | 2 | | | | B
59.14. | 2° | | | met een jaarlijks oplosmiddelverbruik van meer dan 1000 ton | 1 | | A | M2 | B
59.15. | bewerking van natuurlijke of synthetische rubber elke activiteit met betrekking tot het mengen, malen, vermengen, kalanderen, extruderen en vulkaniseren van natuurlijke of synthetische rubber en alle nevenbewerkingen om natuurlijke of synthetische rubber te bewerken tot eindproduct
59.15. | 1° | | | met een jaarlijks oplosmiddelverbruik van meer dan 15 ton | 1 | | A | M2 | B
59.16. | extractie van plantaardige oliën en dierlijke vetten en raffinage van plantaardige oliën alle activiteiten waarbij plantaardige olie uit zaden en ander plantaardig materiaal wordt geëxtraheerd, droge residuen tot diervoeder worden verwerkt, of vetten en plantaardige olie uit zaden, plantaardig materiaal of dierlijk materiaal worden geraffineerd
59.16. | 1° | | | met een jaarlijks oplosmiddelverbruik van meer dan 10 ton | 1 | | A | M2 | A
59.17. | vervaardiging van geneesmiddelen de chemische synthese, fermentatie, extractie, formulering en afwerking van geneesmiddelen en de vervaardiging van halffabrikaten, voor zover die op dezelfde plaats gebeuren
```

### flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03 p-ed608898a619ca194c9ecd1c (cited by lk-0742d036-58cb-4021-b4e6-16883d5e5601, lk-2bc1633e-076e-43fd-8bc3-cd16a06a8d18, lk-43ede4b0-d89a-460b-9acd-69db5fef5d22)

```text
59.17. | 1° | | | met een jaarlijks oplosmiddelverbruik van meer dan 50 ton | 1 | | A | M2 | B
60. | volledig of gedeeltelijk opvullen van groeven, graverijen en andere putten Voor de toepassing van deze rubriek wordt met put bedoeld: een diepte die in de grond gemaakt is (met inbegrip van waterplassen en vijvers), al dan niet waterhoudend. Het diepste punt van de onderkant van de put bevindt zich op minimaal 1,5 m beneden het maaiveld. Hierbij wordt gekeken naar het diepste punt op het moment vóór de eerste opvulling. Opmerking: Als afvalstoffen worden gebruikt voor de opvulling, geldt rubriek 2. Onder deze rubriek valt niet het gebruik van bodemmaterialen in het kader van functionele ophogingen en aanvullingen die worden uitgevoerd boven het maaiveld met als doel terreinen bouwrijp te maken of een grond- of bouwwerk te realiseren. Beperkte mechanische activiteiten, zoals het sorteren of zeven van bodemmaterialen, vallen in deze rubriek en zijn niet vergunningsplichtig volgens rubriek 30. Het volledig of gedeeltelijk opvullen met bodemmaterialen die voldoen aan de voorwaarden voor het gebruik als bodem, vermeld in het Bodemdecreet van 27 oktober 2006 en het VLAREBO-besluit van 14 december 2007, van constructies die zich onder het maaiveld bevinden en die (al dan niet tijdelijk) vrij komen te liggen in het kader van bouw- of sloopwerken (bijvoorbeeld kelders) vallen niet onder deze rubriek.
60. | 1° | | met een capaciteit van 1000 tot en met 10.000 m³ | | 2 | N,O,W
60. | 2° | | met een capaciteit van meer dan 10.000 m³ | | 1 | N,O,W | N | | O
61. | Tussentijdse opslagplaats voor uitgegraven bodem die voldoet aan de bepalingen voor het gebruik van bodemmaterialen, vermeld in het Bodemdecreet van 27 oktober 2006 en het VLAREBO-besluit van 14 december 2007 Dit zijn permanente inrichtingen (die langer dan 1 jaar in exploitatie zullen zijn) voor grondpartijen die er tijdelijk worden gestockeerd. Beperkte mechanische activiteiten, zoals het sorteren of zeven van uitgegraven bodem zijn begrepen in deze rubriek, en zijn niet vergunningsplichtig volgens rubriek 30.
61.1. | intensieve aquacultuur (Er kan overlapping zijn met rubriek 62.2.)
61.1. | 1° intensieve aquacultuur van vis met een jaarproductiecapaciteit aan levend gewicht vanaf 100 ton tot 500 ton | | | | 2 | M
61.1. | 2° intensieve aquacultuur van vis of schelpdieren met een jaarproductiecapaciteit vanaf 500 ton of meer | | | | 1 | M | B | M1
61.2 | tussentijdse opslagplaats voor uitgegraven bodem die voldoet aan de bepalingen voor het gebruik van bodemmaterialen, vermeld in het Bodemdecreet van 27 oktober 2006 en het VLAREBO-besluit van 14 december 2007
61.2 | 1° | | | met een capaciteit van 1000 m³ tot en met 10.000 m³ | 3
61.2 | 2° | | | met een capaciteit van meer dan 10.000 m³ | 2 | N,O | N | | O
62. | aquacultuur
62.1. | intensieve aquacultuur (Er kan overlapping zijn met rubriek 62.2.)
62.1. | 1° | | intensieve aquacultuur van vis met een jaarproductiecapaciteit aan levend gewicht vanaf 100 ton tot 1000 ton | | 2 | M
62.1. | 2° | | intensieve aquacultuur van vis of schelpdieren met een jaarproductiecapaciteit vanaf 1000 ton of meer | | 1 | M | N
62.2. | Gebruik van uitheemse en plaatselijk niet-voorkomende soorten in de aquacultuur als vermeld in de verordening aquacultuur Uitzondering: vallen niet onder deze indelingsrubriek: • het houden van (niet kweken of telen) sierwaterdieren of -planten: • in dierenwinkels, tuincentra, afgesloten tuinvijvers of aquaria die voldoen aan artikel 6 van beschikking 2006/656/EG van de Commissie van 20 september 2006; • in voorzieningen die zijn uitgerust met effluentbehandelingssystemen die aan de doelstellingen van artikel 1 van de verordening aquacultuur voldoen; • translocaties van plaatselijk niet-voorkomende soorten binnen een lidstaat, tenzij wetenschappelijk advies duidt op mogelijke gevaren voor het milieu als gevolg van de translocatie. (Er kan overlapping zijn met rubriek 62.1.)
62.2. | 1° | | in gesloten aquacultuurvoorziening | | 2 | M
62.2. | 2° | | in open aquacultuurvoorziening | | 1 | | N
63 | opslag en ontwatering van bagger- of ruimingsspecie die voldoet aan de bepalingen voor het gebruik van bodemmaterialen, vermeld in titel III, hoofdstuk XIII van het Bodemdecreet van 27 oktober 2006 en titel III, hoofdstuk XIII van het VLAREBO-besluit van 14 december 2007: Uitzondering: De tijdelijke oeverdeponie bij de ontwatering van bagger- of ruimingsspecie die wordt uitgevoerd conform titel III, hoofdstuk XIII van het VLAREBO-besluit van 14 december 2007, is niet vergunningsplichtig en is dus niet ingedeeld in deze rubriek. Beperkte mechanische activiteiten, zoals het sorteren of zeven van bagger- of ruimingsspecie zijn begrepen in deze rubriek, en zijn niet vergunningsplichtig volgens rubriek 30.
| 1° opslag in afwachting van ontwatering | | | | 2 | O,T
```

### flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03 p-ee0280d08b9e5c6b36bd2608 (cited by lk-0742d036-58cb-4021-b4e6-16883d5e5601, lk-2bc1633e-076e-43fd-8bc3-cd16a06a8d18, lk-43ede4b0-d89a-460b-9acd-69db5fef5d22)

```text
| 2° opslag en ontwatering | | | | 2 | O,T
64 | irrigatie voor landbouwdoeleinden Irrigatie door bevloeiing en beregening, zowel oppervlakkig als rechtstreeks in de wortelzone
64 | een irrigatieproject van 100 ha en meer voor landbouwdoeleinden | | | | 1 | W | N
65 | droogleggingsprojecten via regelbare constructies voor landbouwdoeleinden Droogleggingsprojecten via een andere regelbare constructie voor landbouwdoeleinden dan de constructies, vermeld in rubriek 53.3. Er kan overlapping zijn met een of meer subrubrieken van rubriek 56. Uitzondering: projecten die onder het toepassingsgebied vallen van, en in overeenstemming zijn met, een goedgekeurd peilbesluit als vermeld in artikel 26/2 van het besluit van de Vlaamse Regering van 5 mei 2023 over het peilbeheer op onbevaarbare waterlopen en grachten.
65 | 1° een droogleggingsproject via regelbare constructie van 50 ha of meer | | | | 1 | | N
65 | 2° een droogleggingsproject via regelbare constructie van 15 ha of meer, dat een aanzienlijke verlaging van de freatische grondwatertafel in een bijzonder beschermd gebied tot gevolg kan hebben | | | | 1 | | N
noot: A. Maximale grenswaarden voor het VOS-gehalte van verven en vernissen
| productsubcategorie | type | fase I (VOS g/l gebruiksklaar product) vanaf 1 januari 2007 | fase II (VOS g/l gebruiksklaar product) vanaf 1 januari 2010
a) | matte coatings voor wanden en plafonds (glans ≤ 25@60°) | WG | 75 | 30
a) | matte coatings voor wanden en plafonds (glans ≤ 25@60°) | SG | 400 | 30
b) | glanzende coatings voor wanden en plafonds (glans > 25@60°) | WG | 150 | 100
b) | glanzende coatings voor wanden en plafonds (glans > 25@60°) | SG | 400 | 100
c) | buitenmuren met minerale ondergrond | WG | 75 | 40
c) | buitenmuren met minerale ondergrond | SG | 450 | 430
d) | hout- en metaalverven voor binnen- en buitendecoratie en voor interieur- en gevelbekleding | WG | 150 | 130
d) | hout- en metaalverven voor binnen- en buitendecoratie en voor interieur- en gevelbekleding | SG | 400 | 300
e) | vernissen en houtbeitsen voor houtwerk binnen en buiten, inclusief dekkende houtbeitsen | WG | 150 | 130
e) | vernissen en houtbeitsen voor houtwerk binnen en buiten, inclusief dekkende houtbeitsen | SG | 500 | 400
f) | houtbeitsen met minimale laagdikte voor binnen en buiten | WG | 150 | 130
f) | houtbeitsen met minimale laagdikte voor binnen en buiten | SG | 700 | 700
```

### flemish-vlarem-ii-1995 p-b4dbfe22fa7a2198b2b48bf1 (context by lk-10255010-6550-492b-b523-c8ef9d908bce)

```text
2° | meer dan 2 ton tot en met 200 ton | 2 | | | | A
3° | meer dan 200 ton | 1 | | B | M2 | B
17.4. | opslagplaatsen voor gevaarlijke vloeistoffen en vaste stoffen, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, en producten, gekenmerkt door gevarenpictogram GHS01, in verpakkingen met een inhoudsvermogen van maximaal 30 liter of 30 kilogram, voor zover de maximale opslag begrepen is tussen 50 kg of 50 l en 5000 kg of 5000 l | 3
18. | Ontginningen
18.1. | groeven en graverijen, uitgravingen van de industriële winning van steen, zand, grind, klei en dergelijke met een totale, voor winning bestemde oppervlakte:
1° | kleiner dan 1 ha | 2 | N,O,W
2° | van 1 ha en meer | 1 | N,M,O,W | B | M2
18.2. | turfwinning met een terreinoppervlakte van:
1° | kleiner dan 1 ha | 2 | N,O,W
2° | van 1 ha en meer | 1 | N,M,O,W | B | M2
18.3. | winning van mineralen door afbaggering van de zee- of rivierbodem:
| 1° | met een volume van 100.000 m³ per jaar of meer | 1 | N,M,O,W | N
2° | die een aanzienlijke invloed kan hebben op een bijzonder beschermd gebied | 1 | N,M,O,W | N
18.4. | oppervlakte-installaties van bedrijven voor de winning van ertsen, van bitumineuze schisten en van koolwaterstoffen, zoals gedefinieerd in artikel 2, 2°, van het decreet van 8 mei 2009 betreffende de diepe ondergrond | 1 | N,M,O,W | B | M2
| (Er kan overlapping zijn met rubriek 1.3, 1.5, 16.9, e), en 16.9, f).)
18.5. | dagbouw in de minerale industrie en steenwinning bij een effectief productieareaal van 25 ha of meer | 1 | N,M,O,W | A | M1
18.6. | ondergrondse winning van vaste koolwaterstoffen, zoals gedefinieerd in artikel 2, 2°, van het decreet van 8 mei 2009 betreffende de diepe ondergrond, ondergrondse mijnbouw en aanverwante activiteiten | 1 | N,M,O,W | A | M1
18.7. | afgraving van steenkoolterrils | 2 | N,O,W
18.8 | Winning, waaronder behandeling ter plaatse, zoals vergruizen, zeven, verrijking en veredeling, van de volgende ertsen op industriële schaal:
1° bauxiet, chroom, kobalt, koper, goud, ijzer, lood, lithium, mangaan, nikkel, palladium, platina, tin, wolfraam en zink | 1 | N,M,X | A | M1 | O,S
```

### flemish-vlarem-ii-1995 p-37bd316972335af936c808b0 (cited by lk-10255010-6550-492b-b523-c8ef9d908bce)

```text
2° overige ertsen | 1 | N | A | M2 | O
Art. Rubriek 19 tot 20.5. (vanaf 2026-11-03)
19. | hout (hout, houtschors, riet, vlas (houtachtig gedeelte), stro of soortgelijke producten): Uitzondering: Het verwerken van hout, houtschors, riet, vlas, stro of soortgelijke producten, gekoppeld aan de uitvoering van eigenlijke bouw- of sloopwerken, is niet in deze rubriek ingedeeld.
19.1. | andere fineer-, triplex-, houtvezel- en spaanderplaatfabrieken, van hout en dergelijke, dan de fabrieken, vermeld in rubriek 19.2, met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
2° | a) | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | | | | O
b) | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | | | | O
3° | a) | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 1 | | B | M2 | O
b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 1 | | B | M2 | O
19.2. | vervaardiging van houtvezelplaten en andere platen, hoofdzakelijk samengesteld uit hout en dergelijke, gefabriceerd volgens een nat procedé met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
2° | a) | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | | | | O
b) | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | | | | O
3° | a) | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 1 | | B | M2 | O
b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 1 | | B | M2 | O
19.3. | inrichtingen voor het mechanisch behandelen en het vervaardigen van artikelen van hout en dergelijke, met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
```

### flemish-vlarem-ii-1995 p-ab56b748e24d114362314115 (cited by lk-10255010-6550-492b-b523-c8ef9d908bce)

```text
2° | a) | meer dan 200 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | T | N
b) | meer dan 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | T | N
19.4. | inrichtingen voor het chemisch behandelen van hout en soortgelijke producten:
1° | installaties voor houtverduurzaming met een jaarlijks oplosmiddelenverbruik van maximaal 25 ton met: producten met minder dan 150 g VOS/l op emulsie- of dispersiebasis door instrijken/indompeling of drenking in een bad, toegepast in een houtverduurzamingsstation waaraan de technische goedkeuring ATG van de Belgische Unie voor de technische goedkeuring in de bouw (BUtgb) is toegekend | 3 | | | | O
2° | andere installaties voor houtverduurzaming | 2 | | | | A
3° | [...]
4° | de conservering van hout en houtproducten met behulp van chemische stoffen met een productiecapaciteit van meer dan 75 m³ per dag, met uitzondering van de behandeling die uitsluitend gericht is op het voorkomen van sapvlekken (Er kan overlapping zijn met een of meer rubrieken van rubriek 19.) | 1 | M,X | A | M1 | B,S
19.5. | droogovens voor hout en dergelijke, met een elektrisch vermogen van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3
b) | 5 kW tot en met 75 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
2° | meer dan 75 kW tot en met 200 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2
3° | meer dan 200 kW | 1 | | B | M2
19.6. | opslagplaatsen van hout (hout, houtschors, riet, vlas (houtachtig gedeelte), stro of soortgelijke producten), met uitzondering van de opslagplaatsen, vermeld in rubriek 48, met een capaciteit van:
1° | als de inrichting volledig is gelegen in een industriegebied:
a) | meer dan 40 m3 tot en met 400 m3 in een lokaal | 3
b) | meer dan 200 m³ tot en met 1600 m3 in openlucht | 3
c) | meer dan 400 m3 in een lokaal | 2 | T
d) | meer dan 1600 m3 in openlucht | 2 | T
2° | als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied:
a) | meer dan 40 m3 tot en met 200 m3 in een lokaal | 3
```

### flemish-vlarem-ii-1995 p-bc87d190ff4073343abfa7d3 (cited by lk-10255010-6550-492b-b523-c8ef9d908bce)

```text
b) | meer dan 200 m³ tot en met 800 m3 in openlucht | 3
c) | meer dan 200 m3 in een lokaal | 2 | T
d) | meer dan 800 m3 in openlucht | 2 | T
19.7. | [...]
19.8. | ...
19.9. | De industriële fabricage van een of meer van de volgende platen en panelen van hout: oriented strand board (OSB), spaanplaat, vezelplaat met een productiecapaciteit van meer dan 600 m³ per dag (Er kan overlapping zijn met een of meer subrubrieken van rubriek 19.) | 1 | M,X,E | A | M1
20. | Industriële inrichtingen die behoren tot bijzondere categorieën
20.1. | energie-industrie (zie ook rubriek 6)
20.1.1. | de productie van cokes | 1 | E,G,M,X,Yk | A | M1 | B,S
20.1.2. | Het raffineren van olie
a) het raffineren van aardolie | 1 | E,M,X | A | M1 | B,S
b) het raffineren van olie waarbij verbrandingseenheden met een totaal nominaal thermisch ingangsvermogen van meer dan 20 MW worden gebruikt | 1 | Yk | A | M1
20.1.3. | het vergassen, vloeibaar maken of de pyrolyse van:
a) | steenkool | 1 | E,M,X | A | M1 | B,S
b) | andere brandstoffen in installaties met een totaal nominaal thermisch ingangsvermogen van 20 MW of meer | 1 | E,M,X | A | M1 | B,S
20.1.4. | Inrichtingen voor het produceren van vaste brandstoffen:
20.1.4.1. | industrieel briketteren van steenkool en bruinkool met een jaarcapaciteit van:
1° | 1000 ton tot en met 10.000 ton | 2 | | | | A
2° | meer dan 10.000 ton | 1 | | B | M2 | B
20.1.4.2. | steenkoolwalserijen met een capaciteit van 1 ton per uur of meer | 1 | | A | M2 | B
```

### flemish-vlarem-ii-1995 p-16e1fcb40d60de99a9cb4b59 (context by lk-10255010-6550-492b-b523-c8ef9d908bce)

```text
20.1.4.3. | inrichtingen voor de fabricage van steenkoolproducten en vaste rookvrije brandstof | 1 | | A | M2 | B
20.1.5. | inrichtingen voor de productie van hydro-elektrische energie met een elektrisch vermogen van:
1° | 300 kW tot en met 500 kW | 3
2° | meer dan 500 kW tot en met 5000 kW | 2
3° | meer dan 5000 kW | 1 | E | B | M2
20.1.6. | Inrichtingen voor het opwekken van elektriciteit door middel van windenergie
1° | met een elektrisch vermogen van:
a) 300 kW tot en met 500 kW | 3
b) meer dan 500 kW tot en met 1.500 kW | 2
c) meer dan 1500 kW | 1 | E | B | M2
20.2. | productie en omzetting van metalen
20.2.1. | het roosten, pelletiseren of sinteren van ertsen, met inbegrip van zwavelhoudend erts | 1 | G,M,X,Yk | A | M1 | B, S
20.2.2. | de productie van ijzer of staal (primaire of secundaire smelting), met inbegrip van continugieten met een capaciteit van
1° | 500 kg tot 2,5 ton per uur | 1 | G,M | A | M2 | O
2° | meer dan 2,5 ton per uur | 1 | G,M,X,Yk | A | M1 | A,S
20.2.3. | het smelten van ferrometalen met een productiecapaciteit per dag van:
1° | 1 ton tot en met 5 ton | 2 | | | | O
2° | meer dan 5 ton tot en met 20 ton | 1 | M | A | M2 | O
3° | meer dan 20 ton | 1 | M,X | A | M1 | A,S
20.2.4. | het smelten, met inbegrip van het legeren, van non-ferrometalen, inclusief terugwinningsproducten en het gieten van non-ferrometalen met een smeltcapaciteit per dag van:
```

### flemish-vlarem-ii-1995 p-a4c71208efb69baa6507bc67 (context by lk-1129938a-9706-4715-98d3-de5154ae4b72)

```text
29.4.1. | gieterijen met gebruik van smeltkroezen, met een totaal inhoudsvermogen van:
a) | 1 dm3 tot en met 1 m3 | 2 | | | | A
b) | meer dan 1 m3 | 1 | M | A | M2 | B
29.4.2. | metaalpoeders (inrichtingen voor het vervaardigen van) | 2 | | | | B
29.4.3. | inrichtingen voor het vervaardigen van metaaloxiden | 1 | M | A | M2 | B
29.5. | metalen of voorwerpen uit metaal (bewerking of behandeling van)
29.5.1. | smederijen
1° smeden met hamers met een slagarbeid van meer dan 50 kilojoule per hamer | 1 | E,M,X | A | M1 | B,S
2° smeden met een smeedpers met een kracht van meer dan 30 meganewton (MN) per pers | 1 | E,M,X | A | M1 | B,S
29.5.2. | Smederijen, andere dan deze vermeld in rubriek 29.5.1, en inrichtingen voor het mechanisch of fysisch behandelen van metalen en het vervaardigen van voorwerpen uit metaal met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3 | | | | O
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3 | | | | O
2° | a) | meer dan 200 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | T | N | | A
b) | meer dan 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | T | | | A
29.5.3. | inrichtingen voor het thermisch behandelen van metalen of voorwerpen uit metaal met een thermisch vermogen van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3 | | | | O
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3 | | | | O
2° | a) | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | T | | | A
b) | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | T | | | A
3° | a) | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 1 | T | B | M2 | B
```

### flemish-vlarem-ii-1995 p-cd3534fa18b591974dfbb630 (cited by lk-1129938a-9706-4715-98d3-de5154ae4b72)

```text
b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 1 | T | B | M2 | B
29.5.4. | inrichtingen voor het stralen van metalen of voorwerpen uit metaal of stralen met zand of andere producten (uitgezonderd het stralen van een gebouw of een andere vaste constructie) met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3 | | | | O
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3 | | | | O
2° | a) | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | T | | | A
b) | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | T | | | A
3° | a) | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 1 | T | B | M2 | B
b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 1 | T | B | M2 | B
29.5.5. | oppervlaktebehandeling, met inbegrip van ontvetting van metalen door middel van een elektrolytisch of chemisch procedé, als de gezamenlijke inhoud van de gebruikte behandelingsbaden en spoelbaden of van de opvangrecipiënten voor de opvang van de gebruikte chemicaliën, als niet gebruikgemaakt wordt van behandelingsbaden en spoelbaden, uit de volgende volumes bestaat: opmerking:
1° | a) | 10 liter tot en met 1000 liter, als de inrichting volledig in een industriegebied ligt | 3
| b) | 10 liter tot en met 300 liter, als de inrichting volledig of gedeeltelijk in een ander gebied dan een industriegebied ligt | 3
2° | a) | meer dan 1000 liter tot en met 5000 liter, als de inrichting volledig in een industriegebied ligt | 2 | | | | A
| b) | meer dan 300 liter tot en met 5000 liter, als de inrichting volledig of gedeeltelijk in een ander gebied dan een industriegebied ligt | 2 | | | | A
3° | meer dan 5000 liter, voor een andere installatie dan de installatie, vermeld in punt 4 | 1 | M | B | M2 | B
4° | meer dan 30.000 liter inhoud van alleen de behandelingsbaden (exclusief spoelbaden) | 1 | M,X | B | M1 | B,S
29.5.6. | aanbrengen van deklagen van gesmolten metaal:
a) | met een verwerkingscapaciteit van meer dan 2 ton ruwstaal per uur | 1 | M,X | B | M1 | B,S
b) | door indompeling, in baden met een vloeibaar metaal (verzinken, vertinnen enzovoort) en met een gezamenlijk inhoudsvermogen van de baden en de spoelbaden:
1° | 10 l tot en met 300 l | 3
2° | meer dan 300 l tot en met 5000 l | 2 | | | | B
```

### flemish-vlarem-ii-1995 p-7e1ca4313060913858131773 (context by lk-1129938a-9706-4715-98d3-de5154ae4b72)

```text
3° | meer dan 5000 l | 1 | | | | B
Er kan overlapping zijn tussen a) en b).
29.5.7. | ontvetten van metalen of voorwerpen van metaal door middel van: opmerkingen:
1° | gehalogeneerde oplosmiddelen of oplosmiddelen met een vlampunt tot en met 55 °C met een totaal inhoudsvermogen van de baden en de spoelbaden of van de opvangrecipiënten voor de opvang van de gebruikte chemicaliën als niet gebruikgemaakt wordt van behandelingsbaden en spoelbaden, van:
a) | 1) | 10 l tot en met 1000 l, als de inrichting volledig is gelegen in een industriegebied | 3 | | | | O
2) | 10 l tot en met 300 l, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3 | | | | O
b) | 1) | meer dan 1000 l tot en met 5000 l, als de inrichting volledig is gelegen in een industriegebied | 2 | | | | B
2) | meer dan 300 l tot en met 5000 l, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | | | | B
c) | meer dan 5000 l | 1 | M | B | M2 | B
2° | andere organische oplosmiddelen met een totaal inhoudsvermogen van de baden en de spoelbaden of van de opvangrecipiënten voor de opvang van de gebruikte chemicaliën als niet gebruikgemaakt wordt van behandelingsbaden en spoelbaden, van:
a) | 1) | 10 l tot en met 1000 l, als de inrichting volledig is gelegen in een industriegebied | 3
2) | 10 l tot en met 300 l, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
b) | 1) | meer dan 1000 l tot en met 5000 l, als de inrichting volledig is gelegen in een industriegebied | 2 | T | N | | B
2) | meer dan 300 l tot en met 5000 l, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | T | N | | B
c) | meer dan 5000 l | 1 | T | B | M2 | B
29.5.8. | inrichting voor het uitstampen van metalen door middel van springstoffen | 1 | M | B | M2 | O
29.5.9. | [...]
29.5.10. | thermisch reinigen van metalen voorwerpen met het oog op onderhoud of reiniging voor gebruik in de oorspronkelijke functie door middel van pyrolyseovens, wervelbed of gelijkaardige installaties voor het verwijderen van bedekkingsmiddelen en voedingsresten, met een totaal thermisch vermogen van:
1° | tot en met 0,2 MW (vermogen zonder naverbrander of ontstoffing), waarbij: - geen verwijdering van halogeenhoudende stoffen, zoals vinyl, chloropreen, pvc, PVDC, gechloreerde polymeren, teflon, PVDF gebeurt - geen rubbers of viscosehoudende producten verwijderd worden - geen asbestcontaminanten verwijderd worden | 3
2° | Overige
```

### flemish-vlarem-ii-1995 p-0a44de536bb30d456572d8fd (context by lk-1129938a-9706-4715-98d3-de5154ae4b72)

```text
f) | andere opslagplaatsen van kunstmest dan de opslagplaatsen, vermeld in rubriek 17 en 48, met een opslagcapaciteit van:
1° | meer dan 20 ton tot en met 100 ton | 3
2° | meer dan 100 ton | 2
28.2. | opslagplaats van dierlijke mest Uitzondering: De opslag van vaste dierlijke mest of andere meststoffen op landbouwgrond in agrarisch gebied is niet ingedeeld, als voldaan is aan de volgende voorwaarden: • de meststof is opgeslagen om te worden uitgespreid op het perceel waarop de mest opgeslagen is; • de afstand tot de perceelsgrens en oppervlaktewater bedraagt ten minste 10 meter; • de afstand tot woningen van derden bedraagt ten minste 100 meter. De opslag van vaste dierlijke mest: 1) is verboden in de periode van 16 november tot en met 15 januari; 2) gebeurt maximaal gedurende twee maanden vóór het spreiden.
a) | in een ander gebied dan woongebieden met landelijk karakter en agrarische gebieden:
1° | van 2 m3 tot en met 10 m3 | 3
2° | van meer dan 10 m3 tot en met 100 m3 | 2 | T | N
3° | van meer dan 100 m3 tot en met 500 m3 | 2 | | N
| 4° | van meer dan 500 m3 | 1 | | N
b) | in een woongebied met een landelijk karakter:
1° | van 5 m3 tot en met 100 m3 | 3
2° | van meer dan 100 m3 tot en met 1000 m3 | 2 | T | N
3° | van meer dan 1000 m3 | 1 | | N
c) | in een agrarisch gebied:
1° | van 10 m3 tot en met 5000 m3 | 3
2° | van meer dan 5000 m3 | 2 | | N
28.3. | inrichtingen waar dierlijke mest bewerkt of verwerkt wordt, met uitzondering van de inrichtingen voor de bewerking of verwerking van dierlijke mest als vermeld in rubriek 9.3 tot en met 9.8, met een bewerkings- of verwerkingscapaciteit op jaarbasis van:
a) | 2 ton tot en met 1000 ton mest | 2
b) | 1000 ton tot en met 25.000 ton mest | 1 | | | | B
c) | meer dan 25.000 ton mest | 1 | | B | M2 | B
```

### flemish-vlarem-ii-1995 p-c8437b6694c06c1c54a7f209 (cited by lk-1129938a-9706-4715-98d3-de5154ae4b72)

```text
28.4 | Opslagplaats van andere meststoffen
a) | in een gebied ander dan vermeld in b) en c):
| 1° van 2 m3 tot en met 10 m3 | 3
| 2° van meer dan 10 m3 tot en met 100 m3 | 2 | T | N
| 3° van meer dan 100 m3 | 1 | | N
b) | In een woongebied met een landelijk karakter
| 1° van 5 m3 tot en met 100 m3 | 3
| 2° van meer dan 100 m3 tot en met 1.000 m3 | 2 | T | N
| 3° van meer dan 1.000 m3 | 1 | | N
c) | In een agrarisch gebied of een industriegebied
| 1° van 10 m3 tot en met 5.000 m3 | 3
| 2° van meer dan 5.000 m3 | 2 | | N
28.5 | De biologische verwerking van mest met een verwerkingscapaciteit van meer dan 75 ton per dag | 1 | X | B | M1
29. | Metalen (zie ook rubriek 20.2) uitzondering: Het mechanisch, thermisch of fysisch bewerken van metaal, alsook het stralen met zand of andere producten, gekoppeld aan de uitvoering van eigenlijke bouw- of sloopwerken, is niet in deze rubriek ingedeeld.
29.1. | ertsen:
29.1.1. | niet in rubriek 20.2.1 begrepen inrichtingen voor het behandelen van ertsen met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3 | | | | O
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3 | | | | O
2° | a) | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | | | | A
b) | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | | | | A
```

### flemish-vlarem-ii-1995 p-7eec2c4875e9011de0ce37b7 (context by lk-1129938a-9706-4715-98d3-de5154ae4b72)

```text
3° | a) | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 1 | | B | M2 | B
b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 1 | | B | M2 | B
29.1.2. | inrichtingen voor de opslag of overslag van ertsen, met uitzondering van de inrichtingen, vermeld in rubriek 48, met een oppervlakte van:
1° | 1 tot en met 10 ha | 2 | T | | | A
2° | meer dan 10 ha | 1 | | B | M2 | A
29.2. | de verwerking van ferrometalen: (de productie van ijzer en staal: zie rubriek 20.2.2)
29.2.1. | Walserijen
1° | warmwalsen met een capaciteit van meer dan 20 ton ruwstaal per uur | 1 | E,M,X | A | M1 | B,S
2° | koudwalsen met een capaciteit van meer dan 10 ton ruwstaal per uur | 1 | M,X | A | M1 | B,S
3° | overige walserijen | 1 | M | A | M2 | B
29.2.2. | Staaldraadtrekkerijen | 1 | M | A | M2 | B
29.3. | non-ferrometalen: (inrichtingen voor de productie van non-ferrometalen: zie rubriek 20.2.4)
29.3.1. | walserijen of trekkerijen met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3 | | | | A
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3 | | | | A
2° | a) | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | | | | B
b) | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | | | | B
3° | a) | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 1 | | A | M2 | B
b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 1 | | A | M2 | B
29.4. | metaalgieterijen en metaalpoeders:
```

### flemish-vlarem-ii-1995 p-e1a937e271eb4082f070f297 (context by lk-220d70e6-d147-496a-839b-95f0be4b5c32)

```text
13.3. | opslagplaatsen voor farmaceutische stoffen, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, met een capaciteit van meer dan 10 ton | 2 | T
14. | Fotografische producten (lichtgevoelige films, platen papier enzovoort) inrichtingen voor het vervaardigen van fotografische producten met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3 | | | | O
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3 | | | | O
2° | a) | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | | | | A
b) | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | | | | A
3° | a) | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 1 | | B | M2 | B
b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 1 | | B | M2 | B
15. | Garages, parkeerplaatsen en herstellingswerkplaatsen voor motorvoertuigen Voor de definitie van personenwagen wordt verwezen naar artikel 1, § 2, 44°, van het koninklijk besluit van 15 maart 1968 houdende het algemeen reglement op de technische eisen waaraan de auto's, hun aanhangwagens, hun onderdelen en hun veiligheidstoebehoren moeten voldoen. Voor de definitie van bromfietsen en motorfietsen wordt verwezen naar artikel 2.17 en artikel 2.18 van het koninklijk besluit van 1 december 1975 houdende het algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg.
15.1. | Al dan niet overdekte ruimte waarin de volgende voertuigen gestald worden:
1° | 3 tot en met 25 motorvoertuigen of aanhangwagens, die geen personenwagens, bromfietsen, motorfietsen of voertuigen zoals gedefinieerd in artikel 3, 73°, van de spoorcodex van 30 augustus 2013 zijn | 3
2° | meer dan 25 motorvoertuigen of aanhangwagens, die geen personenwagens, bromfietsen, motorfietsen of voertuigen zoals gedefinieerd in artikel 3, 73°, van de spoorcodex van 30 augustus 2013 zijn | 2
15.2. | andere werkplaatsen voor het nazicht, het herstellen en het onderhouden van motorvoertuigen (met inbegrip van carrosseriewerkzaamheden) dan de werkplaatsen, vermeld in rubriek 15.3 | 3 | | | | A
15.3. | werkplaatsen voor het nazicht, het herstellen en het onderhouden van motorvoertuigen (met inbegrip van carrosseriewerkzaamheden), met gebruik van meer dan:
1° | 10 schouwputten of hefbruggen, als de inrichting volledig is gelegen in een industriegebied | 2 | | | | A
2° | 4 schouwputten of hefbruggen, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan het industriegebied, vermeld in 1° | 2 | | | | A
15.4. | niet-huishoudelijke inrichtingen voor het wassen van motorvoertuigen en hun aanhangwagens:
1° | volledig gelegen in een industriegebied | 3
2° | volledig of gedeeltelijk gelegen in een ander gebied dan het industriegebied, vermeld in 1°, waarin:
a) | minder dan 10 motorvoertuigen en hun aanhangwagens per dag worden gewassen | 3
```

### flemish-vlarem-ii-1995 p-afccabccf53dbfaff318e710 (cited by lk-220d70e6-d147-496a-839b-95f0be4b5c32)

```text
b) | 10 en meer motorvoertuigen en hun aanhangwagens per dag worden gewassen | 2
15.5. | ...
15.6. | Het al dan niet overdekt stallen van geaccidenteerde voertuigen of van voertuigwrakken waarvan de opslag niet is ingedeeld in de rubriek 2.2.2, d), van:
1° | maximaal 25 ton geaccidenteerde voertuigen of voertuigwrakken, waarbij nooit meer dan 15 ton voertuigwrakken gestald mogen worden | 3 | | | | A
2° | meer dan 25 ton geaccidenteerde voertuigen of voertuigwrakken, waarbij nooit meer dan 15 ton voertuigwrakken gestald mogen worden | 2 | | | | B
| Opmerking: Indien meer dan 15 ton voertuigwrakken gestald worden, wordt dit ingedeeld onder rubriek 2.2.2, d).
Art. Rubriek 16 tot 18.7. (vanaf 2026-11-03)
16. | Behandelen van gassen
16.1 | de productie (met inbegrip van de gasraffinage) of omzetting van gassen, cokesgas uitgezonderd:
1° gasraffinaderijen | 1 | M,X | A | M1 | O,S
2° de productie van waterstof door elektrolyse met een productiecapaciteit van: a) tot en met 1 ton per dag b) meer dan 1 ton per dag tot en met 10 ton per dag c) meer dan 10 ton per dag tot en met 50 ton per dag d) meer dan 50 ton per dag
3
2
1 | | B | M2
1 | M,X | A | M1 | O,S
3° overige, met een productiecapaciteit van: a) 1 Nm3/h tot en met 10 Nm3/h b) meer dan 10 Nm3/h tot en met 100 Nm3/h c) meer dan 100 Nm3/h
3
2
1 | | A | M2 | B
16.2. | Inrichtingen voor het niet-huishoudelijk scheiden, langs fysische weg, cokesgas uitgezonderd, van: | 1 | | A | P
```

### flemish-vlarem-ii-1995 p-c9be80d4a82f87227ffcdeb9 (context by lk-220d70e6-d147-496a-839b-95f0be4b5c32)

```text
Uitzondering: membraanstikstofgeneratoren en membraanfilters voor het vullen van banden en voor laboratoriumtoepassingen Opmerking: Onder "gekenmerkt door het gevarenpictogram" wordt verstaan: het voorkomen van een of meerdere van de gevarenpictogrammen GH501 tot en met GH509, als etiketteringselement op het etiket, of het voorkomen van een of meerdere van de gevarenpictogrammen GH501 tot en met GH509, als etiketteringselement in hoofdstuk 2 van het veiligheidsinformatiebeleid
1° gassen op basis van de etikettering niet gekenmerkt door een gevarenpictogram GH504 | 3
2° andere gassen dan vermeld in punt 1° en punt 3° | 2
3° Gassen op basis van de etikettering gekenmerkt door het gevarenpictogram GH502 of GH506 | 1 | | A | M2
16.3. | Inrichtingen voor het fysisch behandelen van gassen (samenpersen - ontspannen): Uitzondering: luchtcompressoren tijdelijk ingezet bij wegenis-, bouw- en sloopactiviteiten zijn niet ingedeeld;
1° Koelinstallaties, warmtepompen en airconditioninginstallaties, met een gezamenlijke hoeveelheid van meer dan 2000 ton CO2-equivalent | 1
2° Koelinstallaties, luchtcompressoren, warmtepompen, airconditioninginstallaties, en andere installaties voor het fysisch behandelen van gassen, met uitzondering van inrichtingen die ingedeeld zijn in rubriek 16.9, c), met een geïnstalleerde totale drijfkracht van:
| a) 5 kW tot en met 200 kW | 3
| b) meer dan 200 kW | 2 | T
3° Installaties voor de vloeibaarmaking van koolstofdioxide, inclusief bijhorende installaties voor de zuivering van koolstofdioxide, voor het vervoer van koolstofdioxidestromen voor geologische opslag | 1 | N, Yk | | M1
16.4. | inrichtingen voor het niet-huishoudelijk vullen van verplaatsbare recipiënten en voor de bevoorrading van motorvoertuigen, met uitzondering van de inrichtingen, vermeld in rubriek 16.9, met:
1° | gevaarlijke gassen, op basis van de etikettering gekenmerkt door het gevarenpictogram GHS02 ( ) of GHS06 ( ) | 1 | | B | M2
2° | andere gassen dan de gevaarlijke gassen, vermeld in punt 1° | 2
Opmerking Onder “gekenmerkt zijn door een gevarenpictogram” wordt verstaan: a) het voorkomen van een of meer van de gevarenpictogrammen GHS01 tot en met GHS09, als etiketteringselement op het etiket b) het voorkomen van een of meer van de gevarenpictogrammen GHS01 tot en met GHS09, als etiketteringselement in hoofdstuk 2 van het veiligheidsinformatieblad.
16.5. | ontspanningsstations voor gassen, met een maximumdebiet van meer dan 20.000 Nm3/h | 1 | | B | M2
16.6. | gasautoklaven met een inhoudsvermogen van:
1° | 25 tot en met 500 l | 2 | | N
2° | meer dan 500 l | 1 | | N
16.7. | […]
16.8. | […]
```

### flemish-vlarem-ii-1995 p-87c546f5f657a7bfbdd5f52d (context by lk-220d70e6-d147-496a-839b-95f0be4b5c32)

```text
16.9. | aardgas:
a) | inrichting voor de bovengrondse opslag of overslag van aardgas, niet ingedeeld in rubriek 17 met een opslagcapaciteit:
1° | tot en met 1000 m³ | 3
2° | van meer dan 1000 m³ tot en met 10.000 m³ | 2
3° | van meer dan 10.000 m³ | 1 | | A | M2
b) | ondergronds aangelegde opslagplaatsen van aardgas, niet ingedeeld in rubriek 17 | 1 | E,N | A | M2
c) | niet voor publiek toegankelijke aardgasaflevereenheden ("homecompressors") met een totale capaciteit tot en met 20 Nm³/uur aanzuigzijdig debiet | 3
d) | niet voor publiek toegankelijke aardgasafleverinstallaties met een totale capaciteit tot en met 20 Nm³/uur aanzuigzijdig debiet en een maximale aardgasopslag met een waterinhoud tot en met 3000 l | 2
e) | andere inrichtingen voor de bevoorrading van motorvoertuigen met aardgas dan de inrichtingen, vermeld in rubriek 16.9, c), en 16.9, d) | 1 | | B | M2
| f) | commerciële winning van aardgas als de gewonnen hoeveelheid meer dan 500.000 Nm³ aardgas per dag bedraagt | 1 | E,N | A | M2
| g) | winning van andere koolwaterstoffen dan de gasvormige koolwaterstoffen, vermeld in rubriek 16.9, f), zoals gedefinieerd in artikel 2, 2°, van het decreet van 8 mei 2009 betreffende de diepe ondergrond | 1 | E,N | A | M2
16.10. | ondergrondse opslag van gasvormige brandstoffen met een opslagcapaciteit :
1° | tot en met 1000 m3 | 3
2° | van meer dan 1000 m3 tot en met 10.000 m3 | 2
3° | van meer dan 10.000 m3 | 1 | | A | M2
16.11. | ondergrondse opslag van koolstofdioxide: opslaglocaties als vermeld in het decreet van 8 mei 2009 betreffende de diepe ondergrond | 1 | N,W,Yk | | M1
16.12. | installaties die met het oog op de geologische opslag overeenkomstig het decreet van 8 mei 2009 betreffende de diepe ondergrond of richtlijn 2009/31/EG van het Europees Parlement en de Raad van 23 april 2009 betreffende de geologische opslag van kooldioxide en tot wijziging van Richtlijn 85/337/EEG van de Raad, de Richtlijnen 2000/60/EG, 2001/80/EG, 2004/35/EG, 2006/12/EG en 2008/1/EG en Verordening (EG) nr. 1013/2006 van het Europees Parlement en de Raad:
1° koolstofdioxidestromen afvangen | 1 | N | A | M2
2° koolstofdioxidestromen afvangen, afkomstig van installaties die met een X zijn aangeduid in de vierde kolom van de indelingslijst | 1 | M,N,X | A | M1
3° broeikasgassen afvangen, afkomstig van installaties die met een Y zijn aangeduid in de vierde kolom van de indelingslijst | 1 | N,Yk | A | M1
```

### flemish-vlarem-ii-1995 p-0bf3607738fe4984153fafef (cited by lk-220d70e6-d147-496a-839b-95f0be4b5c32)

```text
17. | Gevaarlijke stoffen Voor de toepassing van deze rubriek worden als “gevaarlijke producten” beschouwd de stoffen en de mengsels, vermeld in de CLP-verordening. Als uitzondering daarop vallen alle aerosolen waarop minstens een gevarenpictogram is aangebracht, echter altijd onder deze rubriek. De aerosolen worden alleen ingedeeld in rubriek 17.1.1 en, in voorkomend geval, ook in rubriek 17.2. Met uitzondering van rubriek 17.2 vallen onder de toepassing van deze rubriek alleen de gevaarlijke producten die gekenmerkt worden door minstens een gevarenpictogram als etiketteringselement volgens de CLP-verordening. Onder “gekenmerkt zijn als gevaarlijk product door minstens één gevarenpictogram” wordt verstaan: a) het voorkomen van een of meer van de gevarenpictogrammen GHS01 tot en met GHS09, als etiketteringselement op het etiket b) het voorkomen van een of meer van de gevarenpictogrammen GHS01 tot en met GHS09, als etiketteringselement in hoofdstuk 2 van het veiligheidsinformatieblad. Voor een gevaarlijke vloeistof of vaste stof die op basis van etikettering gekenmerkt wordt door verschillende gevarenpictogrammen, geldt in subrubriek 17.3 een meervoudige subrubricering. Voor de subrubricering van vloeibare brandstoffen moet evenwel uitsluitend met het gevarenpictogram GHS02 rekening gehouden worden. Vloeibare brandstoffen die niet gekenmerkt worden door gevarenpictogram GHS02, worden ingedeeld in rubriek 6.4 in plaats van in rubriek 17.3.
17.1. | opslagplaatsen voor aerosolen waarop minstens één gevarenpictogram is aangebracht, en opslagplaatsen voor gevaarlijke gassen
17.1.1. | opslagplaatsen voor aerosolen waarop minstens één gevarenpictogram is aangebracht, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, met een gezamenlijke netto-inhoud van:
| 1° | 300 liter tot en met 3000 liter | 3
2° | meer dan 3000 liter tot en met 30.000 liter | 2 | T
3° | meer dan 30.000 liter | 1 | T | B | M2
17.1.2. | opslagplaatsen voor gevaarlijke gassen, met uitzondering van de opslagplaatsen, vermeld in rubriek 17.1.1
17.1.2.1. | opslagplaatsen voor gevaarlijke gassen in verplaatsbare recipiënten, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, met een gezamenlijk waterinhoudsvermogen van: Opmerking: De gebruikte verplaatsbare recipiënten moeten worden meegeteld voor de bepaling van het gezamenlijke waterinhoudsvermogen. Verplaatsbare recipiënten aangeschakeld aan verplaatsbare verbruikstoestellen, worden niet meegeteld. Verplaatsbare recipiënten aangeschakeld aan vaste verbruikstoestellen, worden evenmin meegeteld als het waterinhoudsvermogen van de recipiënt of van de flessenbatterij minder dan 300 liter bedraagt.
1° | 300 liter tot en met 1000 liter | 3
2° | meer dan 1000 liter tot en met 10.000 liter | 2 | T
3° | meer dan 10.000 liter | 1 | T | B | M2
17.1.2.2. | opslagplaatsen voor gevaarlijke gassen in vaste reservoirs, uitgezonderd de opslagplaatsen van drukvaten die deel uitmaken van compressoren, en uitgezonderd buffervaten (reserve aan koelmiddel in een opslagtank waarvan de afnameleiding afgesloten is van het koelcircuit, is wel ingedeeld), met een gezamenlijk waterinhoudsvermogen:
1° | tot en met 3000 liter | 3
2° | van meer dan 3000 liter tot en met 10.000 liter | 2 | T
3° | van meer dan 10.000 liter | 1 | T | B | M2
17.2. | inrichtingen met risico’s voor zware ongevallen, waarbij gevaarlijke stoffen zijn betrokken (EU-richtlijn 2012/18/EU van 4 juli 2012 betreffende de beheersing van de gevaren van zware ongevallen waarbij gevaarlijke stoffen zijn betrokken)
17.2.1. | inrichting waar gevaarlijke producten in hoeveelheden die gelijk zijn aan of groter zijn dan de hoeveelheid, vermeld in bijlage 5, deel 1 en 2, kolom 2, bij dit besluit, aanwezig zijn, in voorkomend geval gebruikmakend van de sommatieregel, vermeld in noot 4 bij bijlage 5, deel 1 en deel 2 noot: lagedrempelinrichting | 1 | G | A | M2 | B
17.2.2. | VR-plichtige inrichting waar gevaarlijke producten in hoeveelheden die gelijk zijn aan of groter zijn dan de hoeveelheid, vermeld in bijlage 5, deel 1 en 2, kolom 3, bij dit besluit, aanwezig zijn, in voorkomend geval gebruikmakend van de sommatieregel, vermeld in noot 4 bij bijlage 5, deel 1 en deel 2 noot: hogedrempelinrichting | 1 | G | A | M2 | B
17.3. | opslagplaatsen voor gevaarlijke vloeistoffen en vaste stoffen, met uitzondering van de opslagplaatsen, vermeld in rubriek 17.1, 17.4 en rubriek 48 opmerking De omschrijving van de rubrieken wordt telkens voorafgegaan door een titel die de rubriek zo accuraat mogelijk duidt. Die titel geeft een eerste indicatie van de draagwijdte van de subrubriek, maar moet altijd nader gespecificeerd worden aan de hand van gevarenpictogram GHS01 tot en met GHS09.
17.3.1. | ontploffingsgevaarlijke vloeistoffen en vaste stoffen opslagplaatsen voor vloeistoffen en vaste stoffen op basis van etikettering, gekenmerkt door het gevarenpictogram GHS01 ( ), met een gezamenlijke opslagcapaciteit van:
```

### flemish-vlarem-ii-1995 p-22135b35a1b520c65918ddbf (cited by lk-220d70e6-d147-496a-839b-95f0be4b5c32)

```text
1° | meer dan1 kg tot en met 100 kg | 3
2° | meer dan 100 kg tot en met 1 ton | 2 | | | | A
3° | meer dan 1 ton | 1 | G | B | M2 | B
17.3.2. | brandgevaarlijke vloeistoffen en vaste stoffen opslagplaatsen voor vloeistoffen en vaste stoffen op basis van etikettering, gekenmerkt door het gevarenpictogram GHS02 ( )
17.3.2.1. | ontvlambare vloeistoffen van gevarencategorie 3
17.3.2.1.1. | gasolie, diesel, lichte stookolie en gelijkaardige vloeistoffen met een vlampunt ≥ 55 °C met een gezamenlijke opslagcapaciteit van:
1° | a) | 5 ton tot en met 20 ton als de inrichting hoort bij de woonfunctie van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt | 3
| b) | 100 kg tot en met 20 ton voor andere inrichtingen dan de inrichtingen, vermeld in punt a | 3
2° | meer dan 20 ton tot en met 500 ton | 2 | | | | A*
3° | meer dan 500 ton | 1 | | B | M2 | B*
17.3.2.1.2. | overige ontvlambare vloeistoffen van gevarencategorie 3 met een gezamenlijke opslagcapaciteit van:
1° | 100 kg tot en met 10 ton | 3
2° | meer dan 10 ton tot en met 200 ton | 2 | | | | A
3° | meer dan 200 ton | 1 | | B | M2 | B
17.3.2.2. | ontvlambare vloeistoffen van gevarencategorie 1 en 2 met een gezamenlijke opslagcapaciteit van:
1° | | 50 kg tot en met 2 ton | 3
2° | a) | meer dan 2 ton tot en met 90 ton voor opslag in uitsluitend ondergrondse houders | 2 | | | | A
| b) | meer dan 2 ton tot en met 50 ton, als de inrichting volledig is gelegen in industriegebied voor de opslag in bovengrondse houders of een combinatie van bovengrondse en ondergrondse houders | 2 | | | | A*
| c) | meer dan 2 ton tot en met 30 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied voor de opslag in bovengrondse houders of een combinatie van bovengrondse en ondergrondse houders | 2 | | | | A*
3° | a) | meer dan 90 ton voor opslag in uitsluitend ondergrondse houders | 1 | | B | M2 | B
```

### flemish-vlarem-ii-1995 p-4074acbd40bc2891ff650191 (context by lk-220d70e6-d147-496a-839b-95f0be4b5c32)

```text
| b) | meer dan 50 ton, als de inrichting volledig is gelegen in industriegebied voor de opslag in bovengrondse houders of een combinatie van bovengrondse en ondergrondse houders | 1 | | B | M2 | B*
| c) | meer dan 30 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied voor de opslag in bovengrondse houders of een combinatie van bovengrondse en ondergrondse houders | 1 | | B | M2 | B*
17.3.2.3. | overige brandgevaarlijke vloeistoffen en vaste stoffen, niet vermeld in rubriek 17.3.2.1 en 17.3.2.2, met een gezamenlijke opslagcapaciteit van:
1° | a) | 50 kg tot en met 1 ton, als de inrichting volledig is gelegen in industriegebied | 3
| b) | 50 kg tot en met 500 kg, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
2° | a) | meer dan 1 ton tot en met 50 ton, als de inrichting volledig is gelegen in industriegebied | 2 | | | | A*
| b) | meer dan 500 kg tot en met 50 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | | | | A*
3° | meer dan 50 ton | 1 | | B | M2 | B*
17.3.3. | oxiderende vloeistoffen en vaste stoffen opslagplaatsen voor vloeistoffen en vaste stoffen op basis van etikettering, gekenmerkt door het gevarenpictogram GHS03 ( ), met een gezamenlijke opslagcapaciteit van:
1° | a) | 200 kg tot en met 20 ton, als de inrichting volledig is gelegen in industriegebied | 3
b) | 200 kg tot en met 2 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
2° | a) | meer dan 20 ton tot en met 50 ton, als de inrichting volledig is gelegen in industriegebied | 2 | | | | A
b) | meer dan 2 ton tot en met 50 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | | | | A
3° | meer dan 50 ton | 1 | | B | P, M2 | B
17.3.4. | bijtende vloeistoffen en vaste stoffen opslagplaatsen voor vloeistoffen en vaste stoffen op basis van etikettering, gekenmerkt door het gevarenpictogram GHS05 ( ), met een gezamenlijke opslagcapaciteit van:
1° | a) | 200 kg tot en met 20 ton, als de inrichting volledig is gelegen in industriegebied | 3
b) | 200 kg tot en met 2 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
2° | a) | meer dan 20 ton tot en met 100 ton, als de inrichting volledig is gelegen in industriegebied | 2 | | | | A
b) | meer dan 2 ton tot en met 100 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | | | | A
3° | meer dan 100 ton | 1 | | B | M2 | B
```

### flemish-vlarem-ii-1995 p-fb9d2ac2e18bdd79802a42e4 (context by lk-220d70e6-d147-496a-839b-95f0be4b5c32)

```text
De onderstaande symbolen zijn gekozen ter uitvoering van het decreet van 27 oktober 2006 betreffende de bodemsanering en de bodembescherming (Bodemdecreet) en het besluit van de Vlaamse Regering van 14 december 2007 betreffende de bodemsanering en de bodembescherming (VLAREBO).
O = inrichting of activiteit waarvoor conform het Bodemdecreet en het VLAREBO een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement
A = inrichting of activiteit waarvoor conform het Bodemdecreet en het VLAREBO een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar
B = inrichting of activiteit waarvoor conform het Bodemdecreet en het VLAREBO een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar
S = inrichting of activiteit waarvoor conform artikel 33bis van het Bodemdecreet en artikel 17 van het decreet van 25 mei 2012 tot wijziging van het decreet van 28 juni 1985 betreffende de milieuvergunning, het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid en het decreet van 27 oktober 2006 betreffende de bodemsanering en de bodembescherming met het oog op de omzetting van de Richtlijn 2010/75/EU van het Europees Parlement en de Raad van 24 november 2010 inzake industriële emissies (geïntegreerde preventie en bestrijding van verontreiniging), de exploitant onder leiding van een bodemsaneringsdeskundige een oriënterend bodemonderzoek uitvoert en het verslag ervan aan de OVAM bezorgt op het volgende tijdstip:
1° als het gaat om een inrichting waarvoor de milieuvergunningsaanvraag bij de vergunningverlenende overheid wordt ingediend en de inrichting in gebruik genomen wordt op of na 20 september 2013: vóór de milieuvergunningsaanvraag bij de vergunningverlenende overheid wordt ingediend;
2° als het gaat om een inrichting waarvoor de milieuvergunningsaanvraag bij de vergunningverlenende overheid is ingediend en de inrichting in gebruik genomen is vóór 20 september 2013, of als het gaat om een inrichting waarvoor de milieuvergunningsaanvraag bij de vergunningverlenende overheid na 6 januari 2013 en vóór 20 september 2013 is ingediend en de inrichting in gebruik genomen wordt op of na 20 september 2013: vóór 7 januari 2014. In afwijking daarvan is het oriënterend bodemonderzoek verplicht vóór 7 juli 2015 als het gaat om een inrichting die ingedeeld is onder een van de volgende rubrieken:
a) 2.4.1 en 2.4.2 voor activiteiten die niet vallen onder rubriek 2.2.4.g), 2.2.7, 2.3.4.4, 2.3.8, 2.3.9.b) en c) en 2.3.10, zoals geldig vóór 20 september 2013;
b) 2.4.3.a), iii) tot en met v);
c) 2.4.3.b);
d) 2.4.5;
e) 2.4.6;
f) 3.6.7;
g)19.4.4°;
h) 20.1.3.b);
i) 5.5 voor activiteiten betreffende productie door biologische omzetting;
j) 7.11 voor activiteiten betreffende productie door biologische omzetting;
k) 43.3.2°. voor activiteiten met een nominaal thermisch ingangsvermogen van 50 MW of meer;
3° als het gaat om een inrichting waarvoor de milieuvergunningsaanvraag vóór 7 januari 2013 bij de vergunningverlenende overheid is ingediend en de inrichting nog niet in gebruik genomen is op 20 september 2013: vóór de inrichting in gebruik genomen wordt.
A*= inrichting of activiteit waarvoor:
```

### flemish-vlarem-ii-1995 p-32a956e5f9a96d92793b5555 (cited by lk-220d70e6-d147-496a-839b-95f0be4b5c32)

```text
a) bij uitsluitend bovengrondse opslag conform het Bodemdecreet en het VLAREBO een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en failissement;
b) bij ondergrondse opslag of bij combinatie van ondergrondse of bovengrondse opslag conform het Bodemdecreet en het VLAREBO een oriënterend onderzoek verplicht is bij overdracht, sluiting en failissement, en om de twintig jaar.
B*= inrichting of activiteit waarvoor:
a) bij uitsluitend bovengrondse opslag conform het Bodemdecreet en het VLAREBO een oriënterend onderzoek verplicht is bij overdracht, sluiting en failissement, en om de twintig jaar;
b) bij ondergrondse opslag of bij combinatie van ondergrondse of bovengrondse opslag conform het Bodemdecreet en het VLAREBO een oriënterend onderzoek verplicht is bij overdracht, sluiting en failissement, en om de tien jaar.
Definitie van het begrip gebied in de hieronder vermelde indelingsrubrieken
De gebieden, vermeld in indelingsrubriek 4.3, rubriek 6.1, rubriek 6.2, rubriek 8, rubriek 9, rubriek 10, rubriek 11, rubriek 12.1, rubriek 12.4, rubriek 13.2, rubriek 14, rubriek 15, rubriek 16.3, rubriek 17, rubriek 19, rubriek 20.3.1, rubriek 20.3.3, rubriek 20.3.5, rubriek 21, rubriek 22, rubriek 23.2, rubriek 23.3, rubriek 25, rubriek 26, rubriek 28.2, rubriek 28.4, rubriek 29, rubriek 30, rubriek 31.1, rubriek 33, rubriek 34, rubriek 36, rubriek 40, rubriek 41, rubriek 42, 43.1, rubriek 44, rubriek 45 en rubriek 46 en rubriek 53.2 zijn de gebieden zoals bepaald door de stedenbouwkundige voorschriften van een goedgekeurd plan van aanleg, een ruimtelijk uitvoeringsplan of een behoorlijk vergunde, niet-vervallen verkavelingsvergunning of omgevingsvergunning voor het verkavelen van gronden.
Als de bestemming is vastgelegd in een ruimtelijk uitvoeringsplan, wordt onder "industriegebied" de categorie van gebiedsaanduiding "bedrijvigheid" verstaan, met uitzondering van de volgende gebiedsaanduidingen die onder deze categorie vallen :
- specifiek regionaal bedrijventerrein voor kantoren;
- specifiek regionaal bedrijventerrein voor kleinhandel;
- buffer voor bedrijventerreinen.
Als de bestemming is vastgelegd in een ruimtelijk uitvoeringsplan, wordt onder "woongebied met landelijk karakter" de subcategorie van gebiedsaanduiding "gebied voor wonen en landbouw" verstaan
Art. Rubriek 1 tot 2.3.4.1. (vanaf 2026-11-03)
rubriek | omschrijving | klasse | opmer- kingen | coör- dinator | MBS | VLAREBO
1. | Aardolie of aardolieproducten
1.1. | Niet in rubriek 20.1.2 begrepen inrichtingen voor de verwerking van aardolie of aardolieproducten (voor het raffineren van aardolie: zie rubriek 20.1.2) | 1 | M | A | M2 | B
1.2. | opslagplaats voor aardpek, teer, asfalt, pek en dergelijke stoffen van meer dan 5000 kg uitzondering: de tijdelijke opslag op een bouwplaats is niet ingedeeld. | 2 | | | | A
1.3. | commerciële winning van aardolie als de gewonnen hoeveelheid meer dan 500 ton aardolie per dag bedraagt | 1 | E,N | A | M2 | B
1.4. | ...
1.5. | winning van andere vloeibare koolwaterstoffen dan de vloeibare koolwaterstoffen, vermeld in 1.3, zoals gedefinieerd in artikel 2, 2°, van het decreet van 8 mei 2009 betreffende de diepe ondergrond | 1 | E,N | A | M2 | B
```

### flemish-vlarem-ii-1995 p-313e72fbca6825a3a6c88a65 (context by lk-220d70e6-d147-496a-839b-95f0be4b5c32; excerpt; retrieve the complete passage with source.passages)

```text
2. | Afvalstoffen inrichtingen of activiteiten voor de verwerking van afvalstoffen overeenkomstig het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen (Materialendecreet) en de uitvoeringsbesluiten ervan opmerkingen: De hieronder vermelde drempelwaarden hebben in het algemeen betrekking op de productiecapaciteit, op het vermogen, of op de opslagcapaciteit. Als de exploitant in dezelfde milieutechnische eenheid verscheidene activiteiten van dezelfde rubriek verricht, worden de capaciteiten van de activiteiten bij elkaar opgeteld. Opslagcapaciteit: waar opslagcapaciteit wordt gebruikt, wordt de som bedoeld van alle capaciteiten voor opslag van de verschillende soorten afvalstoffen (bijvoorbeeld de gerecupereerde afvalstoffen, de restfracties). Gevaarlijke afvalstoffen zijn alle afvalstoffen die overeenkomstig het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen als gevaarlijke afvalstoffen zijn gedefinieerd. Niet-gevaarlijke afvalstoffen zijn alle afvalstoffen die overeenkomstig het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen niet als gevaarlijke afvalstoffen zijn gedefinieerd. Voor de begrippen verwijdering en nuttige toepassing gelden de definities van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen. uitzonderingen: De volgende inrichtingen of activiteiten maken onder de vermelde voorwaarden deel uit van de inzameling- en transportketen van afvalstoffen. Ze zijn, tenzij anders bepaald in deze bijlage, geen inrichtingen of activiteiten voor de verwerking van afvalstoffen of handelingen die aan de verwerking van afvalstoffen voorafgaan: 1. het demonteren, klieven, knippen, persen of zagen van afvalstoffen op de plaats van de productie, voorafgaand aan elke inzameling, als de mechanische behandelingen gebeuren in functie van een georganiseerde regelmatige afvoer van afvalstoffen; 2. de voorlopige opslag en het sorteren van afvalstoffen op hun plaats van productie, als de opslag en het sorteren gebeuren in functie van een georganiseerde regelmatige afvoer van de afvalstoffen. Als de producent van de afvalstoffen zijn normale bedrijfsactiviteit op externe locaties uitoefent, wordt voor toepassing van deze bepaling de exploitatiezetel of bedrijfszetel van de producent beschouwd als de plaats waar de afvalstoffen zijn geproduceerd; 3. de voorlopige opslag en het sorteren, op een exploitatiezetel, van bedrijfsafvalstoffen die afkomstig zijn van verschillende exploitatiezetels van dezelfde natuurlijke persoon of rechtspersoon, als de opslag en sortering gebeuren in functie van een georganiseerde regelmatige afvoer van de afvalstoffen. Deze uitzondering geldt evenwel niet voor afvalstoffen die beheerd of geproduceerd worden door verwerkers van afvalstoffen of door inzamelaars, afvalstoffenhandelaars of -makelaars. Deze uitzondering geldt ook niet voor dierlijke bijproducten die beheerd of geproduceerd worden door verwerkers van dierlijke bijproducten, maar is wel van toepassing voor dierlijke bijproducten die beheerd of geproduceerd worden door inzamelaars, handelaars of makelaars van dierlijke bijproducten; 4. de voorlopige opslag en het sorteren van afvalstoffen in het kader van de aanvaardingsplicht, de terugnameplicht of de vrijwillige terugname van lege verpakkingen of afgedankte goederen, bij de eindverkoper, tussenhandelaar, producent of invoerder van de goederen als de opslag en sortering gebeuren in functie van een georganiseerde regelmatige afvoer van de afvalstoffen; dit geldt eveneens voor wie in opdracht van de eindverkoper, tussenhandelaar, producent of invoerder instaat voor de levering van de goederen; 5. de op- en overslag van afval in gesloten containers, inclusief tankcontainers en cubitainers, in functie van multimodaal vervoer; 6. de opslag van afgedankte draagbare batterijen, zoals gedefinieerd in het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen (VLAREMA), op een inzamelpunt waar alleen eindgebruikers ze kunnen inleveren als dat gekoppeld is aan educatieve acties inzake preventies; 7. hergebruikcentra voor EEA waar uitsluitend afgedankte EEA die een visuele voorselectie op herbruikbaarheid hebben ondergaan, worden opgeslagen, gesorteerd, getest en, als dat nodig is, worden gereinigd of hersteld; 8. de opslag van heel kleine huishoudelijke afgedankte elektrische en elektronische apparaten als vermeld in artikel 1.2.1, § 3/1, 7°, van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen, met uitzondering van lampen en rookmelders als er cumulatief aan de volgende voorwaarden wordt voldaan: 1° de opslag vindt plaats in een geschikt recipiënt op een plaats waar maximaal tweemaal per jaar gedurende maximaal zeven aansluitende kalenderdagen heel kleine huishoudelijke afgedankte elektrische en elektronische apparaten worden opgeslagen; 2° uiterlijk drie werkdagen na de afsluiting van de periode, vermeld in punt 1°, wordt alles opgehaald door een geregistreerde inzamelaar, afvalstoffenhandelaar of -makelaar, die daarover een overeenkomst heeft gesloten met een beheersorgaan ter uitvoering van een milieubeleidsovereenkomst of met een producent die beschikt over een goedgekeurd individueel afvalpreventie- en afvalbeheerplan; 3° de inzamelactie is goedgekeurd door de OVAM of georganiseerd door het beheersorgaan ter uitvoering van een milieubeleidsovereenkomst of van een producent die beschikt over een goedgekeurd individueel afvalpreventie- en afvalbeheerplan als vermeld in artikel 5.2.5.5 van het besluit van de Vlaamse 
[... 3988 more characters]
```

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-979e99f35465cf5f126c90a1 (cited by lk-220d70e6-d147-496a-839b-95f0be4b5c32)

```text
17.3.2.1.1. | | b) | | | 100 kg tot en met 20 ton voor andere inrichtingen dan de inrichtingen, vermeld in punt a | | 3
17.3.2.1.1. | 2° | meer dan 20 ton tot en met 500 ton | | | | | 2 | | | | A*
17.3.2.1.1. | 3° | meer dan 500 ton | | | | | 1 | | B | M2 | B*
17.3.2.1.2. | overige ontvlambare vloeistoffen van gevarencategorie 3 met een gezamenlijke opslagcapaciteit van:
17.3.2.1.2. | 1° | 100 kg tot en met 10 ton | | | | | 3
17.3.2.1.2. | 2° | meer dan 10 ton tot en met 200 ton | | | | | 2 | | | | A
17.3.2.1.2. | 3° | meer dan 200 ton | | | | | 1 | | B | M2 | B
17.3.2.2. | ontvlambare vloeistoffen van gevarencategorie 1 en 2 met een gezamenlijke opslagcapaciteit van:
17.3.2.2. | 1° | | | | 50 kg tot en met 2 ton | | 3
17.3.2.2. | 2° | a) | | | meer dan 2 ton tot en met 90 ton voor opslag in uitsluitend ondergrondse houders | | 2 | | | | A
17.3.2.2. | | b) | | | meer dan 2 ton tot en met 50 ton, als de inrichting volledig is gelegen in industriegebied voor de opslag in bovengrondse houders of een combinatie van bovengrondse en ondergrondse houders | | 2 | | | | A*
17.3.2.2. | | c) | | | meer dan 2 ton tot en met 30 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied voor de opslag in bovengrondse houders of een combinatie van bovengrondse en ondergrondse houders | | 2 | | | | A*
17.3.2.2. | 3° | a) | | | meer dan 90 ton voor opslag in uitsluitend ondergrondse houders | | 1 | | B | M2 | B
17.3.2.2. | | b) | | | meer dan 50 ton, als de inrichting volledig is gelegen in industriegebied voor de opslag in bovengrondse houders of een combinatie van bovengrondse en ondergrondse houders | | 1 | | B | M2 | B*
17.3.2.2. | | c) | | | meer dan 30 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied voor de opslag in bovengrondse houders of een combinatie van bovengrondse en ondergrondse houders | | 1 | | B | M2 | B*
17.3.2.3. | overige brandgevaarlijke vloeistoffen en vaste stoffen, niet vermeld in rubriek 17.3.2.1 en 17.3.2.2, met een gezamenlijke opslagcapaciteit van:
17.3.2.3. | 1° | a) | | | 50 kg tot en met 1 ton, als de inrichting volledig is gelegen in industriegebied | | 3
17.3.2.3. | | b) | | | 50 kg tot en met 500 kg, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | 3
17.3.2.3. | 2° | a) | | | meer dan 1 ton tot en met 50 ton, als de inrichting volledig is gelegen in industriegebied | | 2 | | | | A*
17.3.2.3. | | b) | | | meer dan 500 kg tot en met 50 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | 2 | | | | A*
```

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-3fa0e166a226a0e54c523dab (context by lk-220d70e6-d147-496a-839b-95f0be4b5c32)

```text
17.3.2.3. | 3° | meer dan 50 ton | | | | | 1 | | B | M2 | B*
17.3.3. | oxiderende vloeistoffen en vaste stoffen opslagplaatsen voor vloeistoffen en vaste stoffen op basis van etikettering, gekenmerkt door het gevarenpictogram GHS03 ( ), met een gezamenlijke opslagcapaciteit van:
17.3.3. | 1° | a) | | 200 kg tot en met 20 ton, als de inrichting volledig is gelegen in industriegebied | | | 3
17.3.3. | 1° | b) | | 200 kg tot en met 2 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | 3
17.3.3. | 2° | a) | | meer dan 20 ton tot en met 50 ton, als de inrichting volledig is gelegen in industriegebied | | | 2 | | | | A
17.3.3. | 2° | b) | | meer dan 2 ton tot en met 50 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | 2 | | | | A
17.3.3. | 3° | meer dan 50 ton | | | | | 1 | | B | P, M2 | B
17.3.4. | bijtende vloeistoffen en vaste stoffen opslagplaatsen voor vloeistoffen en vaste stoffen op basis van etikettering, gekenmerkt door het gevarenpictogram GHS05 ( ), met een gezamenlijke opslagcapaciteit van:
17.3.4. | 1° | a) | | 200 kg tot en met 20 ton, als de inrichting volledig is gelegen in industriegebied | | | 3
17.3.4. | 1° | b) | | 200 kg tot en met 2 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | 3
17.3.4. | 2° | a) | | meer dan 20 ton tot en met 100 ton, als de inrichting volledig is gelegen in industriegebied | | | 2 | | | | A
17.3.4. | 2° | b) | | meer dan 2 ton tot en met 100 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | 2 | | | | A
17.3.4. | 3° | meer dan 100 ton | | | | | 1 | | B | M2 | B
17.3.5. | giftige vloeistoffen en vaste stoffen opslagplaatsen voor vloeistoffen en vaste stoffen op basis van etikettering, gekenmerkt door het gevarenpictogram GHS06 ( ), met een gezamenlijke opslagcapaciteit van:
17.3.5. | 1° | a) | 10 kg tot en met 2 ton, als de inrichting volledig is gelegen in industriegebied | | | | 3
17.3.5. | | b) | 10 kg tot en met 200 kg, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | 3
17.3.5. | 2° | a) | meer dan 2 ton tot en met 5 ton, als de inrichting volledig is gelegen in industriegebied | | | | 2 | | | | A
17.3.5. | | b) | meer dan 200 kg tot en met 5 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | | 2 | | | | A
| 3° | meer dan 5 ton | | | | | 1 | G | B | M2 | B
17.3.6. | schadelijke vloeistoffen en vaste stoffen opslagplaatsen voor vloeistoffen en vaste stoffen op basis van etikettering, gekenmerkt door het gevarenpictogram GHS07 ( ) met een gezamenlijke opslagcapaciteit van:
```

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-5a57bc352109346f6caef774 (cited by lk-220d70e6-d147-496a-839b-95f0be4b5c32)

```text
17.3.6. | 1° | a) | | 200 kg tot en met 20 ton, als de inrichting volledig is gelegen in industriegebied | | | 3
17.3.6. | 1° | b) | | 200 kg tot en met 2 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | 3
17.3.6. | 2° | a) | | meer dan 20 ton tot en met 100 ton, als de inrichting volledig is gelegen in industriegebied | | | 2 | | | | A
17.3.6. | | b) | | meer dan 2 ton tot en met 100 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | 2 | | | | A
17.3.6. | 3° | meer dan 100 ton | | | | | 1 | | B | M2 | B
17.3.7. | vloeistoffen en vaste stoffen die op lange termijn gevaarlijk zijn voor de gezondheid opslagplaatsen voor vloeistoffen en vaste stoffen op basis van etikettering, gekenmerkt door het gevarenpictogram GHS08 ( ), met een gezamenlijke opslagcapaciteit van:
17.3.7. | 1° | a) | | 100 kg tot en met 20 ton, als de inrichting volledig is gelegen in industriegebied | | | 3
17.3.7. | | b) | | 100 kg tot en met 2 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | 3
17.3.7. | 2° | a) | | meer dan 20 ton tot en met 50 ton, als de inrichting volledig is gelegen in industriegebied | | | 2 | | | | A
17.3.7. | | b) | | meer dan 2 ton tot en met 50 ton, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | | | 2 | | | | A
17.3.7. | 3° | meer dan 50 ton | | | | | 1 | G | B | M2 | B
17.3.8. | vloeistoffen en vaste stoffen die gevaarlijk zijn voor het aquatisch milieu opslagplaatsen voor vloeistoffen en vaste stoffen op basis van etikettering, gekenmerkt door het gevarenpictogram GHS09 ( ), met een gezamenlijke opslagcapaciteit van:
17.3.8. | 1° | 100 kg tot en met 2 ton | | | | | 3
17.3.8. | 2° | meer dan 2 ton tot en met 200 ton | | | | | 2 | | | | A
17.3.8. | 3° | meer dan 200 ton | | | | | 1 | | B | M2 | B
17.4. | opslagplaatsen voor gevaarlijke vloeistoffen en vaste stoffen, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, en producten, gekenmerkt door gevarenpictogram GHS01, in verpakkingen met een inhoudsvermogen van maximaal 30 liter of 30 kilogram, voor zover de maximale opslag begrepen is tussen 50 kg of 50 l en 5000 kg of 5000 l | | | | | | 3
18. | Ontginningen
18.1. | groeven en graverijen, uitgravingen van de industriële winning van steen, zand, grind, klei en dergelijke met een totale, voor winning bestemde oppervlakte:
18.1. | 1° | kleiner dan 1 ha | | | | | 2 | N,O,W
18.1. | 2° | van 1 ha en meer | | | | | 1 | N,M,O,W | B | M2
```

### flemish-vlarem-ii-annex-1-rubrics-16-18-2026-11-03 p-439a3a24bfd78b059fb5da0b (context by lk-220d70e6-d147-496a-839b-95f0be4b5c32)

```text
18.2. | turfwinning met een terreinoppervlakte van:
18.2. | 1° | kleiner dan 1 ha | | | | | 2 | N,O,W
18.2. | 2° | van 1 ha en meer | | | | | 1 | N,M,O,W | B | M2
18.3. | winning van mineralen door afbaggering van de zee- of rivierbodem:
| 1° | met een volume van 100.000 m³ per jaar of meer | | | | | 1 | N,M,O,W | N
| 2° | die een aanzienlijke invloed kan hebben op een bijzonder beschermd gebied | | | | | 1 | N,M,O,W | N
18.4. | oppervlakte-installaties van bedrijven voor de winning van ertsen, van bitumineuze schisten en van koolwaterstoffen, zoals gedefinieerd in artikel 2, 2°, van het decreet van 8 mei 2009 betreffende de diepe ondergrond | | | | | | 1 | N,M,O,W | B | M2
| (Er kan overlapping zijn met rubriek 1.3, 1.5, 16.9, e), en 16.9, f).)
18.5. | dagbouw in de minerale industrie en steenwinning bij een effectief productieareaal van 25 ha of meer | | | | | | 1 | N,M,O,W | A | M1
18.6. | ondergrondse winning van vaste koolwaterstoffen, zoals gedefinieerd in artikel 2, 2°, van het decreet van 8 mei 2009 betreffende de diepe ondergrond, ondergrondse mijnbouw en aanverwante activiteiten | | | | | | 1 | N,M,O,W | A | M1
18.7. | afgraving van steenkoolterrils | | | | | | 2 | N,O,W
18.8 | Winning, waaronder behandeling ter plaatse, zoals vergruizen, zeven, verrijking en veredeling, van de volgende ertsen op industriële schaal:
18.8 | 1° bauxiet, chroom, kobalt, koper, goud, ijzer, lood, lithium, mangaan, nikkel, palladium, platina, tin, wolfraam en zink | | | | | | 1 | N,M,X | A | M1 | O,S
18.8 | 2° overige ertsen | | | | | | 1 | N | A | M2 | O
```

### flemish-vlarem-ii-1995 p-2b427a9bf85ba4b754856032 (context by lk-2bc1633e-076e-43fd-8bc3-cd16a06a8d18)

```text
ART 5.63.2.4. (vanaf 2019-04-01)
Bagger- of ruimingsspecie mag alleen worden aanvaard als de oorsprong en de herkomst ervan bekend zijn en de samenstelling ervan is vastgelegd conform het VLAREBO-besluit van 14 december 2007.
De bagger- of ruimingsspecie wordt aanvaard conform de bepalingen, vermeld in titel III, hoofdstuk XIII, afdeling IV, van het VLAREBO-besluit van 14 december 2007.
```

### flemish-vlarem-ii-1995 p-733c102a70f4b1750de11b3f (cited by lk-2bc1633e-076e-43fd-8bc3-cd16a06a8d18)

```text
ART 5.63.2.5. (vanaf 2019-04-01)
Tenzij het anders vermeld is in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, houdt de exploitant een register bij waarin ten minste de volgende gegevens worden genoteerd :
1° over de aanvoer van bagger- of ruimingsspecie :
a) de datum van de aanvoer;
b) de herkomst en oorsprong;
c) de aanvoerwijze en, als dat van toepassing is, de vervoerder;
d) de aangevoerde hoeveelheid;
e) opmerkingen over de aanvoer, met inbegrip van de vermelding van de geweigerde vrachten, als dat van toepassing is;
2° over de opslag : de plaats waar de partij opgeslagen ligt;
3° over de afvoer van bagger- of ruimingsspecie :
a) de bestemming;
b) de afvoerwijze en, als dat van toepassing is, de vervoerder;
c) de afgevoerde hoeveelheid.
```

### flemish-vlarem-ii-1995 p-b6838985307d53a02042e21b (context by lk-2bc1633e-076e-43fd-8bc3-cd16a06a8d18)

```text
ART 5.63.3.1. (vanaf 2019-04-01)
De exploitatie beschikt bij de aanvang van de activiteiten over een werkplan dat, naargelang de aard van de inrichting, de volgende elementen omvat :
1° een overzichtelijke en duidelijke handleiding voor de exploitatie van de inrichting;
2° de organisatie van de aanvoer;
3° de organisatie van de ontwatering van de aangevoerde bagger- of ruimingsspecie;
4° een plan van de opslag- en behandelingszone, met aanduiding van de opslagcapaciteit;
5° de organisatie van de afvoer van de bagger- of ruimingsspecie;
6° de verwerkingswijze van de aangevoerde bagger- of ruimingsspecie als de inrichting al dan niet tijdelijk buiten werking is;
7° het afwateringsplan met een schema van de verschillende stromen met voor elke stroom de afvoerwijze, de lozingspunten en de eventuele zuiveringsinstallatie;
8° de maatregelen om storingen of ongewenste neveneffecten op te vangen en hinder te voorkomen.
Het werkplan moet goedgekeurd zijn door de toezichthoudende overheid en wordt opgevolgd door de toezichthouder.
```

### flemish-vlarem-ii-1995 p-1f2955f6e9808199007d67f4 (cited by lk-2bc1633e-076e-43fd-8bc3-cd16a06a8d18, lk-43ede4b0-d89a-460b-9acd-69db5fef5d22)

```text
ART 5.63.1.1. (vanaf 2019-04-01)
De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen die ingedeeld zijn in rubriek 63 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-c60aaf3b2fd71ce3a2b100e8 (context by lk-2bc1633e-076e-43fd-8bc3-cd16a06a8d18, lk-43ede4b0-d89a-460b-9acd-69db5fef5d22)

```text
ART 5.63.2.1. (vanaf 2019-04-01)
De aanvoer, de aanvaarding, de opslag, de verwerking en de afvoer van bagger- of ruimingsspecie zijn alleen toegelaten met toezicht van de exploitant of zijn bevoegde afgevaardigde. De exploitant deelt de naam van de bevoegde afgevaardigde schriftelijk mee aan de toezichthoudende overheid.
```

### flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03 p-b1bbb00b1d1c3d048d63f800 (context by lk-2bc1633e-076e-43fd-8bc3-cd16a06a8d18, lk-43ede4b0-d89a-460b-9acd-69db5fef5d22)

```text
g) | primers | WG | 50 | 30
g) | primers | SG | 450 | 350
h) | hechtprimers | WG | 50 | 30
h) | hechtprimers | SG | 750 | 750
i) | performante eencomponentscoatings | WG | 140 | 140
i) | performante eencomponentscoatings | SG | 600 | 500
j) | performante tweecomponentencoatings voor specifiek eindgebruik zoals vloeren | WG | 140 | 140
j) | performante tweecomponentencoatings voor specifiek eindgebruik zoals vloeren | SG | 550 | 500
k) | meerkleurige coatings | WG | 150 | 100
k) | meerkleurige coatings | SG | 400 | 100
l) | coatings met decoratief effect | WG | 300 | 200
l) | coatings met decoratief effect | SG | 500 | 200
noot: WG = watergedragen coating, SG = solventgedragen coating
B. Maximale grenswaarden voor het VOS-gehalte van producten voor het overspuiten van voertuigen
| productsubcategorie | coatings | VOS g/l gebruiksklaar product (*) vanaf 1 januari 2007
a) | voorbehandeling en reiniging | voorbehandeling | 850
a) | voorbehandeling en reiniging | oppervlaktereinigers | 200
b) | vulmiddelen en plamuur/stopmiddelen | alle types | 250
c) | primers | surfacer/vulmiddel en algemene (metaal)primers | 540
c) | primers | washprimers | 780
```

### flemish-vlarem-ii-1995 p-8956fdedcd0ea3201b87faf1 (context by lk-435c7d3f-5587-4f5d-be7b-d54bcd6076ae)

```text
* In bijlage 4.1.12. worden met ingang van 1 oktober 2019 de volgende wijzigingen aangebracht:
1° de bepaling
"departement Leefmilieu, Natuur en Energie
Afdeling Milieu-inspectie
Koning Albert II-laan 20 bus 8, 1000 Brussel
Website: www.lne.be"
wordt vervangen door de bepaling
"departement Omgeving
Afdeling Handhaving - Omgevingsinspectie
Koning Albert II-laan 20 bus 8, 1000 Brussel
Website: www.omgevingvlaanderen.be";
2° de woorden "de buitendienst van de afdeling Milieu-inspectie" worden telkens vervangen door "de omgevingsinspectie van de afdeling Handhaving";
3° de woorden "uw buitendienst" worden vervangen door "de omgevingsinspectie van uw provincie";
4° aan punt 2 wordt de volgende bepaling toegevoegd:
" exploitatieadres:";
5° punt 22 wordt vervangen door wat volgt:
Bezorg deze melding aan de omgevingsinspectie van de afdeling Handhaving van de provincie waarin de inrichting gelegen is. U vindt de adressen hieronder.
Afdeling Handhaving Antwerpen Lange Kievitstraat 111-113 bus 62 2018 Antwerpen Tel.: 03 224 64 25 E-mail: omgevingsinspectie.ant@vlaanderen.be | Afdeling Handhaving Vlaams-Brabant Diestsepoort 6 bus 71 3000 Leuven Tel.: 016 66 60 70 E-mail: omgevingsinspectie.vbr@vlaanderen.be
Afdeling Handhaving Limburg Koningin Astridlaan 50 bus 5 3500 Hasselt Tel.: 011 74 26 00 E-mail: omgevingsinspectie.lim@vlaanderen.be | Afdeling Handhaving West-Vlaanderen Koning Albert I-laan 1/2 bus 73 8200 Brugge Tel.: 050 24 79 60 E-mail: omgevingsinspectie.wvl@vlaanderen.be
Afdeling Handhaving Oost-Vlaanderen Koningin Maria Hendrikaplein 70 bus 71 9000 Gent Tel.: 09 276 22 00 E-mail: omgevingsinspectie.ovl@vlaanderen.be
```

### flemish-vlarem-ii-1995 p-b01703d4ebd0ddb668b0d53e (cited by lk-435c7d3f-5587-4f5d-be7b-d54bcd6076ae)

```text
(zie BVR 3 mei 2019, art. 193, I: 1 oktober 2019)".
BIJLAGE 4.2.5.1. (vanaf 2019-10-01)
(artikel 4.2.5.1.1. van titel II van het VLAREM)
A) ALGEMENE BEPALINGEN:
1° De exploitant kiest in functie van de aard van de wijze van lozen van het afvalwater een controle-inrichting in open of in gesloten afvoer die gebouwd en geëxploiteerd wordt volgens een code van goede praktijk en voldoet aan de in deze bijlage gegeven omschrijving.
2° De exploitant is verplicht de hele inrichting in zulkdanige staat te plaatsen en te onderhouden dat de bediening door het controlepersoneel steeds in alle veiligheid kan gebeuren.
3° De hele inrichting, met inbegrip van de monstername-apparatuur, dient vorstvrij opgesteld.
4° De hele inrichting moet toegankelijk zijn voor de toezichthouder en de Vlaamse Milieumaatschappij zodat een monsternametoestel opgesteld kan worden ter hoogte van de meetgoot of de inductieve debietmeter.
B) CONTROLE-INRICHTING BIJ OPEN AFVOER:
De controle-inrichting omvat in dit geval: een meetgoot en in geval de meting van het debiet en andere parameters verplicht is gesteld, tevens meet- en monstername-apparatuur.
Voormelde onderdelen dienen te beantwoorden aan de hierna vermelde veristen.
1° Meetgoot:
De exploitant dient in uitvoering van art. 4.2.5.1.1. in functie van het effectief uurdebiet één van de volgende systemen te installeren:
a) een meetgoot zoals weergegeven in figuur 1 (venturi met parabolische bodem); de afmetingen zijn aangegeven in tabel 1a en tabel 1b;
b) een meetgoot zoals weergegeven in figuur 2 (venturi met vlakke bodem) met afmetingen zoals aangegeven in tabel 2.
Voormeld systeem moet geplaatst worden op de afvoerleiding, zo dicht mogelijk bij het lozingspunt.
Aan de meetgoot moeten binnen een straal van 5 meter volgende voorzieningen voorhanden zijn:
- stromend water;
- 3 tweepolige stopcontacten met aarding voor afname van een electr. voeding van 220 volt wisslestroom (50 Hz), 15 Ampère;
- Een kunstmatige verlichting die een lichsterkte verzekert van tenminste 200 lux.
```

### flemish-vlarem-ii-1995 p-05b7d89811a3d764e95024c0 (cited by lk-435c7d3f-5587-4f5d-be7b-d54bcd6076ae)

```text
2° Meetkamer:
In de nabijheid van de in sub 1° bedoelde meetgoot dient een goed geventileerde, gesloten en gemakkelijk betreedbare meetkamer voorzien die:
a) derwijze is geconstrueerd dat de nodige meet- en monstername-apparatuur erin kan worden opgesteld;
b) afgrendlbaar is;
c) is uitgerust met:
i) stromend water;
ii) tenminste drie tweepolige stopcontacten met aarding voor afname van een elektrische voeding van 220 volt wisselstroom (50 Hz), 15 Ampère;
iii) een kunstmatige verlichting die een lichtsterkte in de meetkamer verzekert van tenminste 200 lux.
3° Meet- en monstername-apparatuur:
a) een debietmeter:
i) die continu een signaal afgeeft dat kan gebruikt worden voor de sturing van de monstername-apparatuur;
ii) waaraan een registratiesysteem is gekoppeld dat naast het ogenblikkelijk debiet eveneens het totaal per uur registreert en 24-uur periodes totaliseert;
iii) waarvan de hoogte-meetelektrode vast is opgesteld in de in sub 1° bedoelde meetput of meetgoot;
iv) die een continu signaal 4-20mA analoog met het geloosde debiet afgeeft, voor aansluiting externe controle-apparatuur;
b) monstername-apparatuur:
i) dat toelaat gedurende tenminste vier dagen autonoom mengmonsters van tenminste 6 liter per dag samen te stellen en dit proportioneel met het debiet van het geloosde afvalwater;
ii) dat de voormelde mengmonsters automatisch plaatst en bewaart in een gekoelde ruimte (maximumtemperatuur 4° C) die afgrendelbaar is;
iii) dat na het beëindigen van de ingestelde monsternamecyclus zichzelf automatisch uitschakelt met uitzondering van het koelsysteem voor de voormelde gekoelde ruimte;
iv) waarbij de aanvoerleiding voor het verzamelen van de monsters in de in sub 1° bedoelde meetput of meetgoot vast is opgesteld, op een zodanige wijze dat zelfs bij zeer laag debiet nog voldoende afvalwater kan overgebracht worden naar de monsternemer; de aanvoerleiding mag voorzien worden van een filter, op voorwaarde dat deze filter derwijze is geconstrueerd dat deeltjes met een diameter kleiner of gelijk aan 2 mm niet tegengehouden worden;
v) dat beveiligd is overeenkomstig het Algemeen Reglement op de Elektrische Installaties (AREI);
```

### flemish-vlarem-ii-1995 p-3e2fb30f90c3006e2632bb96 (context by lk-435c7d3f-5587-4f5d-be7b-d54bcd6076ae)

```text
vi) dat bestand is tegen langdurige nullozingen.
C) Controle-inrichting bij gesloten afvoer:
De controle-inrichting omvat in dit geval de volgende onderdelen: een debietmeetsysteem en, als de meting van andere parameters verplicht is, ook meet- en monstername-apparatuur.
Die onderdelen beantwoorden aan de volgende vereisten:
1° debietmeetsysteem:
Behalve waar aangetoond wordt dat het technisch niet mogelijk is, wordt in een inductieve magnetische debietmeter voorzien:
a) waarvan het meetbereik afgestemd is op het geloosde debiet en de watersnelheid voldoet aan de minimale eisen van de fabrikant;
b) die gekalibreerd en gecontroleerd wordt volgens de code van goede praktijk voor installatie, onderhoud en controle van elektromagnetische debietsmeting van afvalwater. Dat houdt een fabriekskalibratie en minimaal een tweejaarlijkse controle in. Bij een monsternamecampagne in het kader van een afvalwaterheffingzijn een jaarlijkse controle en verzegeling vereist. De exploitant houdt een technisch dossier en een logboek per debietsmeter, conform de voormelde code van goede praktijk, ter inzage voor de toezichthouder en de Vlaamse Milieumaatschappij. Dat technisch dossier en logboek moeten uiterlijk op 1 juli 2020 beschikbaar zijn;
c) waarvan de meetfout van de gecontroleerde debietmeter niet meer dan 5% mag bedragen. Als dat wel het geval is, worden er onmiddellijk corrigerende acties ondernomen. Als de meetfout daarna meer dan 5% bedraagt, wordt er overgegaan tot herkalibratie of vervanging;
d) die voorzien is van een kentekenplaatje met de aanduiding van het debiet dat overeenstemt met 20 mA.
Stroomafwaarts van de inductieve magnetische debietmeter moet een monster van het afvalwater genomen kunnen worden.
In de onmiddellijke omgeving van de inductieve meter, binnen een straal van 5 meter, zijn de volgende voorzieningen voorhanden:
a) stromend water
b) tweepolige stopcontacten met aarding voor de afname van een elektrische voeding van 220 volt wisselstroom (50Hz), 15 ampère
c) een kunstmatige verlichting;
2° meet- en monstername-apparatuur:
a) een debietlogger:
1) die continu een signaal afgeeft dat gebruikt kan worden voor de sturing van de monstername-apparatuur;
2) waaraan een registratiesysteem is gekoppeld dat naast het ogenblikkelijke debiet ook het totaal per uur registreert en 24-uur periodes totaliseert;
b) monstername-apparatuur:
```

### flemish-vlarem-ii-1995 p-35bf070b6c2e1ac38e76325c (context by lk-435c7d3f-5587-4f5d-be7b-d54bcd6076ae)

```text
ART. 4.2.5.1.1. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-654eebffec521060ae1db62e (cited by lk-435c7d3f-5587-4f5d-be7b-d54bcd6076ae)

```text
§ 1. Bedrijfsafvalwater van inrichtingen die een maximum hoeveelheid bedrijfsafvalwater van meer dan 2 m3 per dag of 50 m3 per maand of 500 m3 per jaar lozen, moet worden geloosd via een controle-inrichting die alle waarborgen biedt om de kwaliteit van het werkelijk geloosde afvalwater te controleren en die inzonderheid toelaat gemakkelijk monsters van het geloosde water te nemen.
Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit dient deze controle-inrichting vanaf de hierna vermelde debieten bovendien te beantwoorden aan de volgende eisen:
- voor debieten > 2 m3/uur of > 20 m3/dag: de plaatsing van een meetgoot (bij voorkeur) volgens de in bijlage 4.2.5.1. bij dit besluit gevoegde omschrijving en gestelde eisen of een andere evenwaardige meetmogelijkheid;
- voor debieten > 50 m3/uur (lozing van bedrijfsafvalwater dat één of meer gevaarlijke stoffen bevat) of > 100 m3/uur (lozing van bedrijfsafvalwater dat geen gevaarlijke stoffen bevat): de plaatsing van debietsmeet- en bemonsteringsapparatuur volgens de in bijlage 4.2.5.1. bij dit besluit gevoegde omschrijving en gestelde eisen.
```

### flemish-vlarem-ii-1995 p-8337f0e2d46dbcbea100eb05 (context by lk-435c7d3f-5587-4f5d-be7b-d54bcd6076ae)

```text
§ 2. Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit dient de in § 1 voorgeschreven bemonsteringsapparatuur steeds in werking te zijn volgens de voorschriften van de constructeur, en in die zin dat er te allen tijde een 24-uur debietsproportioneel mengmonster kan worden genomen, om toe te laten de in art. 4.2.6.1. beschreven controlebemonstering uit te voeren.
```

### flemish-vlarem-ii-1995 p-81c09816dfbb9ebefd7a1aef (context by lk-43ede4b0-d89a-460b-9acd-69db5fef5d22)

```text
ART 5.63.5.8. (vanaf 2019-04-01)
De exploitant neemt de nodige maatregelen om overlast door vogels, ongedierte en insecten te voorkomen.
```

### flemish-vlarem-ii-1995 p-7604d07165a50c7f9c530382 (cited by lk-43ede4b0-d89a-460b-9acd-69db5fef5d22)

```text
ART 5.63.5.9. (vanaf 2019-04-01)
Een afschrift van alle vergunningen waarover de inrichting beschikt, en het goedgekeurde werkplan worden, tenzij het anders bepaald is in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, in de inrichting ter beschikking gehouden van de toezichthouder.
Het register en de resultaten of verslagen van de metingen en analyses die voorgeschreven zijn in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, worden ter beschikking gehouden van de toezichthouder en van de OVAM gedurende de volledige periode van de uitbating. Bij de beëindiging van de uitbating worden de registers bezorgd aan de OVAM.
```

### flemish-vlarem-ii-1995 p-091cd523ca3b95d62702fb50 (context by lk-43ede4b0-d89a-460b-9acd-69db5fef5d22)

```text
ART. 5.2.1.2. (vanaf 2020-06-01)
```

