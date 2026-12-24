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
  "seconds": 14.5,
  "detail": "run by the remote factory executor at 53460f639680da9e84d6d81d45dc589f2e31ae83"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 8.5,
  "detail": "run by the remote factory executor at 53460f639680da9e84d6d81d45dc589f2e31ae83"
 }
]
```

## lk-0ab0bfaa-9cee-40e7-86a7-0d0755f808f0

- inputSha256: `12c028ba58710ded08d96858f7565b40c2d1dbe9bc913f315bcbd5df58ecfd06`
- dependencyDigests: `{}`
- passages: brussels-planning-code-cobat-2004/p-9a127ffc2c3f8cccb4f37750 (context), brussels-planning-code-cobat-2004/p-807e344ad02216a8642008e7 (cited), brussels-planning-code-cobat-2004/p-3409117934461ffb4d492d91 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0ab0bfaa-9cee-40e7-86a7-0d0755f808f0","kind":"financial","title":"Brussels Planning Code art. 100 §§ 1-2: the college of mayor and aldermen, the delegated official and the Government may attach urban planning charges (stedenbouwkundige lasten) to a permit, with the financial guarantees needed for their execution: free construction or renovation of roads, green spaces, public buildings, utilities or housing, or a sum of money instead; the charges are stated in the permit","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-807e344ad02216a8642008e7","quote":"Het college van burgemeester en schepenen, de gemachtigde ambtenaar [1...]1 en de Regering kunnen, in naleving van het evenredigheidsbeginsel, aan de afgifte van de vergunningen lasten verbinden die zij aan de aanvrager menen te moeten opleggen. Deze lasten bevatten onder meer, buiten de nodige financi�le waarborgen voor de uitvoering ervan, de kosteloze verwezenlijking, verbouwing of renovatie van wegen, groene ruimten, openbare gebouwen, nutsvoorzieningen en woongebouwen."},{"id":"e2","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-807e344ad02216a8642008e7","quote":"Zij kunnen, in de plaats van of als aanvulling op de uitvoering van de hogerop vermelde lasten en met inachtneming van het evenredigheidsbeginsel, de afgifte van de vergunning afhankelijk maken van een storting van een geldsom tot financiering van handelingen en werken die zij bepalen en die de verwezenlijking, de verbouwing en de renovatie van wegen, groene ruimten, openbare gebouwen, nutsvoorzieningen of woningen tot doel heeft."},{"id":"e3","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-807e344ad02216a8642008e7","quote":"De lasten worden vermeld in de stedebouwkundige vergunning."},{"id":"e4","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-807e344ad02216a8642008e7","quote":"De Regering kan de financi�le waarborgen vaststellen die opgelegd worden om de uitvoering van de stedenbouwkundige lasten te garanderen, het bedrag ervan en de regels betreffende hun samenstelling en vrijmaking, alsook wat er met de lasten gebeurt in het geval dat de vergunning wordt overgedragen, de garanties waarvoor de partij die de vergunning overdraagt borg blijft staan ten aanzien van de vergunnende overheid en de gevallen waarin de garanties van rechtswege toekomen aan de vergunnende overheid."},{"id":"e5","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-807e344ad02216a8642008e7","quote":"Er wordt een voor het publiek toegankelijk en door het bestuur beheerd register van de stedenbouwkundige lasten opgericht."},{"id":"e6","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-807e344ad02216a8642008e7","quote":"(2)<ORD 2010-05-06/05, art. 4, 006; Inwerkingtreding : 19-05-2010>"}],"actor":{"text":"Permitting authorities; the permit applicant/holder who bears the charges.","evidenceIds":["e1"]},"action":{"text":"May attach charges to the permit, in line with proportionality, including financial guarantees and the free construction, alteration or renovation of public infrastructure, or a payment of money instead of or in addition to them.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The charges must be stated in the urban planning permit.","evidenceIds":["e3"]},{"text":"The Government may set the financial guarantees, their amount, constitution and release, and what happens on transfer of the permit.","evidenceIds":["e4"]},{"text":"§ 4: a public register of urban planning charges is kept by the administration.","evidenceIds":["e5"]}],"limitations":["Archived Justel consolidation of the Brussels Planning Code (BWRO/CoBAT, ordinance of 9 April 2004) in Dutch, SHA-256 35ad18cc…, text updated to 27 October 2026; the passages carry no version ID. Whether the quoted wording is still in force on 9 December 2026, later amendments and the equally authentic French text were not verified.","Under art. 101 § 1 failure to carry out imposed charges is also a ground for the permit to lapse (separate proposition). Amounts and cases of compulsory charges are in a government decree not read here. Art. 112 (p-cfc6e5f0e44172728999a86c) has the parallel rule for subdivision permits.","Mainly a developer or owner obligation; a contractor is concerned where it is the permit holder or the charges are works it executes.","The extractor renders the paragraph and degree signs (§, °) and some accented letters as U+FFFD; the quotes keep the extracted characters. Check the original before relying on the exact wording.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2010-05-19","evidenceIds":["e6"],"note":"Start that Justel shows for Art. 100 § 2 of the Brussels Planning Code (CoBAT/BWRO) on financial guarantees, changed by the ordinance of 6 May 2010: the latest start among the quoted parts. The changes of 2013 and of 1 September 2019 in the same article concern other paragraphs, which the record does not state. An earlier wording may have applied before."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-0b356b5a-f289-45c1-b3f6-4d3992e2fcf1

- inputSha256: `e1d9069ae595969104080047c517d415b60f9cc110876b878dae6bb80fab4d47`
- dependencyDigests: `{}`
- passages: brussels-planning-code-cobat-2004/p-391cf8f2881063a500fe91ca (context), brussels-planning-code-cobat-2004/p-1e48134b79cd93fc236b08a8 (cited), brussels-planning-code-cobat-2004/p-e5d551b5b76342cd2ffe88ee (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0b356b5a-f289-45c1-b3f6-4d3992e2fcf1","kind":"definition","title":"Brussels Planning Code art. 188/13 (in force 20 August 2026): the urban planning administration (with the heritage administration where relevant) acts as single contact point guiding every applicant for a permit for renewable energy installations through the whole procedure, and publishes online a guide to the procedures, including for small-scale and self-consumption projects","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-1e48134b79cd93fc236b08a8","quote":"Als contactpunt begeleidt en helpt het bestuur belast met stedenbouw, indien van toepassing, het bestuur belast met monumenten en landschappen, elke aanvrager van een stedenbouwkundige vergunning voor installaties voor hernieuwbare energie gedurende de administratieve procedure voor de aanvraag tot stedenbouwkundige vergunning, met inbegrip van de fasen betreffende de bescherming van het leefmilieu, tot en met het nemen van een of meerdere beslissingen door de bevoegde autoriteiten, verstrekt de aanvrager alle nodige informatie en betrekt indien nodig andere administratieve autoriteiten bij de procedure. De aanvrager dient gedurende de gehele procedure slechts met"},{"id":"e2","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-1e48134b79cd93fc236b08a8","quote":"Het contactpunt stelt een gids ter beschikking over de procedures voor stedenbouwkundige vergunningen voor ontwikkelaars van installaties voor hernieuwbare energie, en verstrekt die informatie eveneens online. De gids is met name ook bedoeld voor kleinschalige projecten op het gebied van hernieuwbare energie en projecten die worden gedragen door zelfverbruikers van hernieuwbare energie of hernieuwbare-energiegemeenschappen."},{"id":"e3","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-1e48134b79cd93fc236b08a8","quote":"(1)<Ingevoegd bij BESL 2026-07-09/28, art. 4, 032; Inwerkingtreding : 20-08-2026>"},{"id":"e4","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-1e48134b79cd93fc236b08a8","quote":"Het contactpunt zorgt ervoor dat de door de wetgeving bepaalde termijnen voor de procedures tot toekenning van een stedenbouwkundige vergunning worden nageleefd."}],"actor":{"text":"Brussels urban planning administration as contact point; applicants for renewable energy installation permits.","evidenceIds":["e1"]},"action":{"text":"Guides and assists the applicant during the whole permit procedure, provides the necessary information and ensures the procedural time limits are respected; publishes a procedural guide online.","evidenceIds":["e1","e2","e4"]},"timing":[{"text":"Inserted by decree of 9 July 2026, in force 20 August 2026.","evidenceIds":["e3"]}],"limitations":["Archived Justel consolidation of the Brussels Planning Code (BWRO/CoBAT, ordinance of 9 April 2004) in Dutch, SHA-256 35ad18cc…, text updated to 27 October 2026; the passages carry no version ID. Whether the quoted wording is still in force on 9 December 2026, later amendments and the equally authentic French text were not verified.","Does not create a duty for the applicant; the online guide and contact details were not consulted. Related fast-track procedure in arts. 197/19-197/22 (separate proposition).","The extractor renders the paragraph and degree signs (§, °) and some accented letters as U+FFFD; the quotes keep the extracted characters. Check the original before relying on the exact wording.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-08-20","evidenceIds":["e3"],"note":"Start that Justel shows for Art. 188/13 of the Brussels Planning Code (CoBAT/BWRO), inserted by Art. 4 of the Government decree of 9 July 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-14f48186-3d96-4960-8e1f-f030e843d6c8

- inputSha256: `1690abca8058f66bffdf9e2a1814b9146841bc1ea63bd53bc1cd9c3c10e95950`
- dependencyDigests: `{}`
- passages: brussels-planning-code-cobat-2004/p-3fbb203e3288de2a105cc253 (context), brussels-planning-code-cobat-2004/p-76f59b1277de55795b53cbb9 (cited), brussels-planning-code-cobat-2004/p-eea72aef133e190c47573fc7 (context), brussels-planning-code-cobat-2004/p-5ff89f29eaa1adf0fb208f5f (cited), brussels-planning-code-cobat-2004/p-980a70c2e693e4187e9c76d3 (context), brussels-planning-code-cobat-2004/p-7b2d7fab2c1cacea9fa3f042 (context), brussels-planning-code-cobat-2004/p-413f05ae7fa9b183aa3031e8 (cited), brussels-planning-code-cobat-2004/p-df217edd916f4a2c3f943e08 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-14f48186-3d96-4960-8e1f-f030e843d6c8","kind":"exception","title":"Brussels CoBAT art. 245 § 3, fourth paragraph: after the Government declares an extension of archaeological surveys or excavations of public utility, urban planning or subdivision permits whose execution threatens to destroy the archaeological goods in whole or in part are suspended during the additional surveys or excavations or for the duration of the procedure to list or protect the site, and they lapse when the site is listed or protected; damage from the suspension or lapse must be compensated (art. 247)","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-76f59b1277de55795b53cbb9","quote":"De stedenbouwkundige vergunningen of verkavelingsvergunningen waarvan de tenuitvoerlegging de volledige of gedeeltelijke vernieling van de archeologische goederen dreigt in te houden, worden opgeschort tijdens de aanvullende peilingen of opgravingen of voor de duur van de procedure tot inschrijving op de bewaarlijst of tot bescherming van de vindplaats. Wanneer de vindplaats ingeschreven of beschermd wordt, vervallen zij."},{"id":"e2","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-76f59b1277de55795b53cbb9","quote":"Wanneer de peilingen of opgravingen archeologische goederen van uitzonderlijke waarde aan het licht brengen, kan de Regering het van openbaar nut verklaren de onder � 2 bedoelde verrichtingen te verlengen, voor periode die ze vaststelt en die tegen dezelfde voorwaarden verlengbaar is, om over te gaan tot bijkomende peilingen of opgravingen en/of om de procedure tot inschrijving op de bewaarlijst of tot bescherming van de archeologische vindplaats te starten."},{"id":"e3","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-5ff89f29eaa1adf0fb208f5f","quote":"Schade voortvloeiend uit bij toepassing van de artikelen 244, 245, � 3, en 246, � 2, van openbaar nut verklaarde archeologische opgravingen en peilingen of uit het opschorten en het vervallen van de in de artikelen 245, � 3, en 246, � 3, bedoelde stedenbouwkundige vergunning of verkavelingsvergunning moet worden vergoed."},{"id":"e4","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-5ff89f29eaa1adf0fb208f5f","quote":"De Regering bepaalt de vergoeding, en kent ze toe nadat de reclamant het bewijs van de opgelopen schade geleverd heeft."},{"id":"e5","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-413f05ae7fa9b183aa3031e8","quote":"Inwerkingtreding : 5 juni 2004"}],"actor":{"text":"Holder of an urban planning or subdivision permit whose execution threatens the archaeological goods found; the contractor executing it.","evidenceIds":["e1"]},"action":{"text":"The permit is suspended, so the works it authorises cannot be carried out under it, during the additional surveys or excavations or the listing or protection procedure; it lapses if the site is listed or protected.","evidenceIds":["e1"]},"conditions":[{"text":"Only permits whose execution threatens the full or partial destruction of the archaeological goods.","evidenceIds":["e1"]},{"text":"Follows a Government decision declaring of public utility the extension of the operations, for additional surveys or excavations and/or to start the listing or protection procedure of the site.","evidenceIds":["e2"]},{"text":"Damage resulting from the suspension or lapse of the permit must be compensated; the Government sets and grants the compensation once the claimant has proven the damage (art. 247).","evidenceIds":["e3","e4"]}],"timing":[{"text":"Suspended during the additional surveys or excavations or for the duration of the listing or protection procedure; lapse on listing or protection of the site.","evidenceIds":["e1"]}],"limitations":["Archived Justel consolidation of the Brussels Planning Code (BWRO/CoBAT, ordinance of 9 April 2004) in Dutch, SHA-256 35ad18cc…, text updated to 27 October 2026; the passages carry no version ID. Art. 245 carries no amendment note in the consolidation. Whether the quoted wording is still in force on 16 December 2026, later amendments and the equally authentic French text (not archived) were not verified.","The article states the suspension and lapse without requiring a separate decision; how the permit holder learns of them is through the notice of the Government decision (record lk-f158739d-2da4-4bc4-95fe-e4a0080eadf6). Damage from the suspension or lapse must be compensated; the Government sets and grants the compensation once the claimant proves the damage (art. 247); implementing rules were not read. Art. 101 suspends the permit's own lapse period while the permit is suspended (record lk-20f7ec38-d913-4036-8706-0a565ddbb74e; not re-read for this record).","Chance finds during works follow art. 246 instead (record lk-665cc7d6-cf86-4002-9656-25239d64fd12 for the finder's report; not re-read for this record).","LR5 improvement 2026-12-16: split from the compound record lk-2ad7c532-8559-4778-bba3-cda998627889, which two blind Opus initial reviews (run-lr5-opus-w20-d51c-a and -b) (package lp-d51c468f27996c4bd92aa56e) found bundled separate rules; this record states the art. 245 § 3 suspension and lapse of permits threatening the archaeological goods, with the art. 247 compensation. Quotations re-checked against the archived text. The original keeps its text and history.","The extractor renders the paragraph and degree signs (§, °) and some accented letters as U+FFFD; the quotes keep the extracted characters. Check the original before relying on the exact wording.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2004-06-05","evidenceIds":["e5"],"note":"Entry into force that the Justel header shows for the Brussels Planning Code (CoBAT/BWRO) of 9 April 2004. Arts. 245 and 247 carry no amendment marker, so they are read as original text. The Code brought together older ordinances, so the rule may be older."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-2ad7c532-8559-4778-bba3-cda998627889","evidenceIds":["e1"],"note":"Atomic successor: art. 245 § 3, fourth paragraph (suspension and lapse of the permit), with art. 247 compensation."}]}
```

## lk-1846c63d-bf60-4aad-995c-900348398241

- inputSha256: `414f5d281056e35994ed761a43014bbeb8facfd711bf3514afe9e55a86c89dfd`
- dependencyDigests: `{}`
- passages: brussels-planning-code-cobat-2004/p-5f56ab4d5968f6a3704ce2eb (context), brussels-planning-code-cobat-2004/p-6df62973d571e70a77448862 (cited), brussels-planning-code-cobat-2004/p-30248ffefbfdd8062752d5d8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1846c63d-bf60-4aad-995c-900348398241","kind":"deadline","title":"Brussels Planning Code art. 157 § 1: a permit issued by the college of mayor and aldermen may only be used if the delegated official has not notified a reasoned suspension within twenty days of its notification (for a mixed project, counted from the end of the art. 101 § 7 suspension); this text must be stated in the permit","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-6df62973d571e70a77448862","quote":"Van de met toepassing van [2 artikel 156]2 afgegeven vergunning mag gebruik worden gemaakt indien de gemachtigde ambtenaar binnen twintig dagen te rekenen vanaf de kennisgeving ervan, geen met redenen omklede beslissing tot schorsing van de vergunning ter kennis van de aanvrager heeft gebracht."},{"id":"e2","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-6df62973d571e70a77448862","quote":"De in het eerste lid bedoelde termijn begint te lopen op de dag waarop de schorsing bedoeld in [2 artikel 101, � 7]2 opgeheven wordt."},{"id":"e3","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-6df62973d571e70a77448862","quote":"De tekst van het eerste lid moet in de vergunning worden opgenomen."},{"id":"e4","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-6df62973d571e70a77448862","quote":"(2)<Ingevoegd bij ORD 2017-11-30/19, art. 140, 025; Inwerkingtreding : 01-09-2019>"}],"actor":{"text":"Holder of an urban planning permit issued by the college of mayor and aldermen (and a contractor engaged to execute it).","evidenceIds":["e1"]},"action":{"text":"May not use the permit (start the works) until twenty days after its notification have passed without a reasoned suspension decision of the delegated official.","evidenceIds":["e1"]},"conditions":[{"text":"For a mixed project the twenty days start when the art. 101 § 7 suspension (pending final environmental permit) is lifted.","evidenceIds":["e2"]}],"timing":[{"text":"Twenty days from notification of the permit.","evidenceIds":["e1"]},{"text":"The permit must reproduce this rule.","evidenceIds":["e3"]}],"limitations":["Archived Justel consolidation of the Brussels Planning Code (BWRO/CoBAT, ordinance of 9 April 2004) in Dutch, SHA-256 35ad18cc…, text updated to 27 October 2026; the passages carry no version ID. Whether the quoted wording is still in force on 9 December 2026, later amendments and the equally authentic French text were not verified.","Combined with art. 194/2 (notice to the municipality and delegated official at least eight days before starting, separate proposition), a site planner could show the earliest start date; it should use the permit's own notification date and not assume the absence of a suspension.","Permits issued by the delegated official or the Government are not covered by this article.","The extractor renders the paragraph and degree signs (§, °) and some accented letters as U+FFFD; the quotes keep the extracted characters. Check the original before relying on the exact wording.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-09-01","evidenceIds":["e4"],"note":"Start that Justel shows for Art. 157 § 1 of the Brussels Planning Code (CoBAT/BWRO) as changed by the ordinance of 30 November 2017. An earlier wording may have applied before. The transitional rules of that ordinance are not archived, so the position of applications and permits pending on that date is not verified."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-1d874fec-32ab-4712-ba4b-7f2a0ea4ac6e

- inputSha256: `8d1381d46eb3008226a544ed2e88998e522480112d4d6811e9985a3d3bf42d98`
- dependencyDigests: `{}`
- passages: brussels-planning-code-cobat-2004/p-84186d5fbbb3dd1c8bb9820d (context), brussels-planning-code-cobat-2004/p-62f595df2caef1ad2cdd0abf (cited), brussels-planning-code-cobat-2004/p-03724212f03e227ac65f67d5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1d874fec-32ab-4712-ba4b-7f2a0ea4ac6e","kind":"deadline","title":"Brussels Planning Code art. 12/1: time limits under the Code run from the day after receipt of the act, application, opinion or appeal unless another start is set; the expiry day counts, but moves to the next working day when it is a Saturday, Sunday or public holiday; notifications count from the date of sending unless provided otherwise","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-62f595df2caef1ad2cdd0abf","quote":"Voor de toepassing van dit Wetboek, worden de termijnen gerekend vanaf de dag na de dag van ontvangst van een akte, een aanvraag, een advies of een beroep, behalve wanneer bepaald is dat een termijn uitdrukkelijk begint te lopen vanaf een andere datum."},{"id":"e2","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-62f595df2caef1ad2cdd0abf","quote":"De vervaldag, met inbegrip van de dag van de afsluiting van het openbaar onderzoek, wordt meegerekend in de termijn. Wanneer die dag evenwel een zaterdag, een zondag of een wettelijke feestdag is, wordt de vervaldag verschoven naar de eerstvolgende werkdag."},{"id":"e3","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-62f595df2caef1ad2cdd0abf","quote":"De verzending van schriftelijke bezwaren of opmerkingen, van een akte, een aanvraag, een advies, een beroep of een beslissing, moet gebeuren binnen de termijn berekend overeenkomstig het eerste en tweede lid."},{"id":"e4","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-62f595df2caef1ad2cdd0abf","quote":"Voor de toepassing van dit Wetboek wordt de kennisgeving gerekend vanaf de datum van verzending, behalve in geval van andersluidende bepaling."},{"id":"e5","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-62f595df2caef1ad2cdd0abf","quote":"(2)<ORD 2017-11-30/19, art. 15, 025; Inwerkingtreding : 01-09-2019>"}],"actor":{"text":"Anyone computing a time limit under the Brussels Planning Code (applicant, permit holder, objector, authority).","evidenceIds":["e1"]},"action":{"text":"Counts the time limit from the day after the day of receipt and includes the expiry day; sending (of objections, acts, applications, opinions, appeals or decisions) must take place within the time limit so computed.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Applies unless the Code expressly makes a time limit start from another date.","evidenceIds":["e1"]}],"exceptions":[{"text":"When the expiry day is a Saturday, Sunday or public holiday, it moves to the next working day.","evidenceIds":["e2"]},{"text":"A notification is counted from the date of sending, unless otherwise provided.","evidenceIds":["e4"]}],"timing":[{"text":"Start: day after receipt; end: expiry day included (also the closing day of a public inquiry).","evidenceIds":["e1","e2"]}],"limitations":["Archived Justel consolidation of the Brussels Planning Code (BWRO/CoBAT, ordinance of 9 April 2004) in Dutch, SHA-256 35ad18cc…, text updated to 27 October 2026; the passages carry no version ID. Whether the quoted wording is still in force on 9 December 2026, later amendments and the equally authentic French text were not verified.","The Government fixes the school-holiday dates the Code refers to (last sentence of the article, read as context). Inserted by ordinance of 14 May 2009 (in force 1 January 2010), notification rule added by ordinance of 30 November 2017 (in force 1 September 2019), per the Justel notes.","A planning tool could use this rule to show permit deadlines (for example the appeal of art. 188/1 or the extension request of art. 101 § 2), but must not compute legal expiry for the user without the public-holiday calendar and the actual dates of receipt and sending.","The extractor renders the paragraph and degree signs (§, °) and some accented letters as U+FFFD; the quotes keep the extracted characters. Check the original before relying on the exact wording.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-09-01","evidenceIds":["e5"],"note":"Start that Justel shows for Art. 12/1 of the Brussels Planning Code (CoBAT/BWRO) as changed by the ordinance of 30 November 2017. This is the start of the rule on counting from the date of sending; the other counting rules date from 1 January 2010. The transitional rules of that ordinance are not archived, so the position of applications and permits pending on that date is not verified."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-20f7ec38-d913-4036-8706-0a565ddbb74e

- inputSha256: `d39773587b48c845a123fbce49b70362a124ca80d076a00023a3d84b5fbbf954`
- dependencyDigests: `{}`
- passages: brussels-planning-code-cobat-2004/p-3409117934461ffb4d492d91 (context), brussels-planning-code-cobat-2004/p-f3663205304eedc3b690c3f0 (cited), brussels-planning-code-cobat-2004/p-e8deedec846c6b5a8f2e42a9 (cited), brussels-planning-code-cobat-2004/p-5918e3c8f40623e8bc7a8c60 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-20f7ec38-d913-4036-8706-0a565ddbb74e","kind":"exception","title":"Brussels Planning Code art. 101 §§ 4-8: the lapse period of an urban planning permit is suspended while the permit is suspended, while prior soil remediation has not been certified by Brussels Environment, during an annulment action at the Council of State or a court action to stop the works, and for a mixed project until the environmental permit is final (whose final refusal voids the urban planning permit); art. 101 does not apply to permits ending a planning infringement","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-f3663205304eedc3b690c3f0","quote":"In alle gevallen waarin, met toepassing van onderhavig Wetboek, de stedenbouwkundige vergunning wordt opgeschort, wordt ook de vervaltermijn ervan opgeschort, en dit voor de volledige opschortingsduur van de vergunning."},{"id":"e2","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-f3663205304eedc3b690c3f0","quote":"Indien handelingen of werken voor bodemsanering moeten worden uitgevoerd v��r de uitvoering van een stedenbouwkundige vergunning, worden de vergunning en haar vervaltermijn opgeschort tot het Brussels Instituut voor Milieubeheer heeft vastgesteld dat deze voorafgaande handelingen of werken naar behoren werden uitgevoerd."},{"id":"e3","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-f3663205304eedc3b690c3f0","quote":"Wanneer een beroep tot nietigverklaring van een stedenbouwkundige vergunning wordt ingediend bij de afdeling administratieve geschillen van de Raad van State, wordt de vervaltermijn van de vergunning van rechtswege opgeschort, van de indiening van het verzoek tot de kennisgeving van de uiteindelijke beslissing."},{"id":"e4","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-f3663205304eedc3b690c3f0","quote":"De vervaltermijn van de stedenbouwkundige vergunning wordt eveneens van rechtswege opgeschort wanneer een aanvraag tot onderbreking van de vergunde handelingen en werken hangende is voor een rechtscollege van de rechterlijke orde, van de indiening van de inleidende akte tot de kennisgeving van de beslissing."},{"id":"e5","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-f3663205304eedc3b690c3f0","quote":"In het geval van een gemengd project, in de zin van artikel 176/1, worden de stedenbouwkundige vergunning en de vervaltermijn ervan opgeschort zolang er geen definitieve milieuvergunning werd verkregen.\nDe definitieve weigering van de milieuvergunning houdt van rechtswege de nietigheid van de stedenbouwkundige vergunning in."},{"id":"e6","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-e8deedec846c6b5a8f2e42a9","quote":"Deze bepaling is niet van toepassing op de stedenbouwkundige vergunningen indien en in de mate dat zij handelingen en werken vergunnen die zijn bedoeld om een einde te maken aan een inbreuk bedoeld in artikel 300."},{"id":"e7","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-f3663205304eedc3b690c3f0","quote":"In afwijking van � 1, kan voor de vergunningen die betrekking hebben op gebieden van groene ruimten of die zijn bedoeld in artikel 123/2, � 1, 1� tot 3�, waar terugkerende handelingen en werken zijn toegelaten of die kaderen in een beheersprogramma van het geheel van het betrokken goed, de vervaltermijn worden vastgesteld op tien jaar voor de betrokken handelingen en werken. In deze hypothese heeft de onderbreking van de handelingen en werken gedurende meer dan een jaar niet het verval van de vergunning tot gevolg en is � 2 niet van toepassing."},{"id":"e8","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-e8deedec846c6b5a8f2e42a9","quote":"(1)<ORD 2017-11-30/19, art. 81, 025; Inwerkingtreding : 01-09-2019>"}],"actor":{"text":"Holder of an urban planning permit.","evidenceIds":["e1"]},"action":{"text":"The lapse period of art. 101 § 1 does not run (is suspended) in the listed situations.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Soil remediation: where remediation acts or works must be carried out before the permit is executed, the permit and its lapse period are suspended until Brussels Environment (BIM/IBGE) has found that they were properly carried out.","evidenceIds":["e2"]},{"text":"Litigation: suspended by law from filing an annulment action at the Council of State until notification of the final decision, and while a request to stop the works is pending before an ordinary court.","evidenceIds":["e3","e4"]},{"text":"Mixed project (art. 176/1): suspended until a final environmental permit; a final refusal of the environmental permit voids the urban planning permit.","evidenceIds":["e5"]}],"exceptions":[{"text":"Art. 101 does not apply to the extent the permit authorises works intended to end an infringement under art. 300.","evidenceIds":["e6"]},{"text":"Green-space and certain heritage permits allowing recurring works may get a ten-year lapse period, without lapse for interruption and without § 2 extension.","evidenceIds":["e7"]}],"limitations":["Archived Justel consolidation of the Brussels Planning Code (BWRO/CoBAT, ordinance of 9 April 2004) in Dutch, SHA-256 35ad18cc…, text updated to 27 October 2026; the passages carry no version ID. Whether the quoted wording is still in force on 9 December 2026, later amendments and the equally authentic French text were not verified.","Paragraph 7 also extends the Council of State and court-action suspensions to the environmental permit (read, not quoted). Art. 116/2 has the same soil remediation suspension for subdivision permits (separate proposition).","The soil remediation duties themselves are in the Brussels soil ordinance, not in this source; whether a parcel requires prior remediation was not verified.","The extractor renders the paragraph and degree signs (§, °) and some accented letters as U+FFFD; the quotes keep the extracted characters. Check the original before relying on the exact wording.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-09-01","evidenceIds":["e8"],"note":"Start that Justel shows for Art. 101 of the Brussels Planning Code (CoBAT/BWRO) as changed by the ordinance of 30 November 2017. An earlier wording may have applied before. The transitional rules of that ordinance are not archived, so the position of applications and permits pending on that date is not verified."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-4919c629-82fb-4e6e-81f7-7f4e486ff189

- inputSha256: `6477ffa45260f44d85d09df3f6874f1144be42b7f9738c7633336b5510c2ed13`
- dependencyDigests: `{}`
- passages: brussels-planning-code-cobat-2004/p-e38310a20cdbab045d85b897 (context), brussels-planning-code-cobat-2004/p-391cf8f2881063a500fe91ca (cited), brussels-planning-code-cobat-2004/p-1e48134b79cd93fc236b08a8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4919c629-82fb-4e6e-81f7-7f4e486ff189","kind":"definition","title":"Brussels Planning Code art. 188/12: before filing a permit application the designer may ask the permitting authority for a project meeting, with an invitation within fifteen days; the meeting discusses the main lines of the project, does not anticipate the decision, and neither the meeting nor its minutes are an administrative decision","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-391cf8f2881063a500fe91ca","quote":"Voorafgaand aan de indiening van de vergunningsaanvraag kan de ontwerper de vergunningverlenende overheid vragen dat een projectvergadering gehouden wordt.\nIn dat geval ontvangt de betrokkene binnen de vijftien dagen na de aanvraag een uitnodiging voor deze vergadering."},{"id":"e2","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-391cf8f2881063a500fe91ca","quote":"Op de projectvergadering dienen de grote krachtlijnen van het project besproken te worden, zonder evenwel vooruit te lopen op de beslissing van de vergunningverlenende overheid in het kader van de onderzoeksprocedure van de vergunning. De projectvergadering en de eventuele notulen ervan vormen in geen geval een administratieve beslissing."},{"id":"e3","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-391cf8f2881063a500fe91ca","quote":"(1)<Ingevoegd bij ORD 2017-11-30/19, art. 164, 025; Inwerkingtreding : 01-09-2019>"}],"actor":{"text":"Designer (ontwerper) of a project, before filing the permit application.","evidenceIds":["e1"]},"action":{"text":"May request a project meeting with the permitting authority and is invited within fifteen days.","evidenceIds":["e1"]},"conditions":[{"text":"The meeting covers the main lines of the project without anticipating the decision.","evidenceIds":["e2"]}],"exceptions":[{"text":"The meeting and any minutes are in no case an administrative decision.","evidenceIds":["e2"]}],"limitations":["Archived Justel consolidation of the Brussels Planning Code (BWRO/CoBAT, ordinance of 9 April 2004) in Dutch, SHA-256 35ad18cc…, text updated to 27 October 2026; the passages carry no version ID. Whether the quoted wording is still in force on 9 December 2026, later amendments and the equally authentic French text were not verified.","The Government lists the bodies to be invited and sets the detailed rules (§§ 3 and 5, read); that decree was not read. Inserted by the ordinance of 30 November 2017 (in force 1 September 2019).","Minutes of such a meeting should not be recorded in Flie as a permit or an approval.","The extractor renders the paragraph and degree signs (§, °) and some accented letters as U+FFFD; the quotes keep the extracted characters. Check the original before relying on the exact wording.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-09-01","evidenceIds":["e3"],"note":"Start that Justel shows for Art. 188/12 of the Brussels Planning Code (CoBAT/BWRO) inserted by the ordinance of 30 November 2017."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-4eb332fc-d483-4440-82ae-7c8608bfbd43

- inputSha256: `126d3265d5dd4fd9740326ae8363a1757aebe734c14c51b7ae88e2c5f143d3d5`
- dependencyDigests: `{}`
- passages: brussels-planning-code-cobat-2004/p-d65e4dc74642ced21a53caf3 (context), brussels-planning-code-cobat-2004/p-cf86615e2fedae7f1819bc90 (cited), brussels-planning-code-cobat-2004/p-a39c2911a4cd6df49c8526ef (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4eb332fc-d483-4440-82ae-7c8608bfbd43","kind":"reference","title":"Brussels Planning Code art. 87: regional and municipal urban planning regulations may lay down rules on, among other things, building safety including fire and flood protection, thermal and acoustic quality, utility connections, and the prevention of noise, dust and smoke during works, including a ban on works at certain hours and days","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-cf86615e2fedae7f1819bc90","quote":"De stedenbouw van het Brussels Hoofdstedelijk Gewest wordt door de voldoende verordeningen vastgelegd :\n1. de gewestelijke stedenbouwkundige verordeningen;\n2. de gemeentelijke stedenbouwkundige verordeningen."},{"id":"e2","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-cf86615e2fedae7f1819bc90","quote":"de woonkwaliteit en het gemak van het langzaam verkeer met name door voorkoming van lawaai, stof en rook bij de uitvoering van werken, en door deze werken op bepaalde uren en dagen te verbieden;"},{"id":"e3","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-cf86615e2fedae7f1819bc90","quote":"de gezondheid, de instandhouding, de stevigheid en de fraaiheid van de bouwwerken, de installaties en hun omgeving, alsmede hun veiligheid, met name de beveiliging tegen brand en overstroming;"},{"id":"e4","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-cf86615e2fedae7f1819bc90","quote":"de aanleg van voorzieningen van openbaar nut ten behoeve van de gebouwen, met name wat betreft de water-, gas- en elektriciteitsvoorziening, de verwarming, de telecommunicatie en de vuilnisophaling;"},{"id":"e5","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-cf86615e2fedae7f1819bc90","quote":"Deze verordeningen kunnen bepalingen bevatten om onder meer te voorzien in :"},{"id":"e6","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-cf86615e2fedae7f1819bc90","quote":"de thermische en akoestische kwaliteit van de bouwwerken, de energiebesparingen en de energieterugwinning;"},{"id":"e7","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-cf86615e2fedae7f1819bc90","quote":"(1)<ORD 2017-11-30/19, art. 65, 025; Inwerkingtreding : 30-04-2018>"}],"actor":{"text":"Brussels Government (regional regulations) and municipal councils (municipal regulations); indirectly, contractors carrying out works.","evidenceIds":["e1"]},"action":{"text":"May adopt urban planning regulations with provisions on the quality of life and the convenience of slow traffic, notably by preventing noise, dust and smoke during works and by prohibiting works at certain hours and days.","evidenceIds":["e1","e5","e2"]},"conditions":[{"text":"Other listed subjects include health, upkeep, stability, appearance and safety of buildings (fire and flood protection), the thermal and acoustic quality of buildings, energy saving and energy recovery, and the equipment of buildings with water, gas, electricity, heating, telecommunications and refuse collection.","evidenceIds":["e3","e6","e4"]}],"limitations":["Archived Justel consolidation of the Brussels Planning Code (BWRO/CoBAT, ordinance of 9 April 2004) in Dutch, SHA-256 35ad18cc…, text updated to 27 October 2026; the passages carry no version ID. Whether the quoted wording is still in force on 9 December 2026, later amendments and the equally authentic French text were not verified.","This article only empowers regulations; it does not itself set hours or nuisance limits. The actual site rules are in the regional urban planning regulation (RRU/GSV) and municipal regulations, which were not read here. The 2019 Brussels road works decree (art. 39, site hours) is a separate text recorded elsewhere.","Text as replaced by the ordinance of 30 November 2017 (in force 30 April 2018) with a 2022 amendment, per the Justel notes.","The extractor renders the paragraph and degree signs (§, °) and some accented letters as U+FFFD; the quotes keep the extracted characters. Check the original before relying on the exact wording.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2018-04-30","evidenceIds":["e7"],"note":"Start that Justel shows for Art. 87 of the Brussels Planning Code (CoBAT/BWRO) as changed by the ordinance of 30 November 2017. The later change of 18 September 2022 only touches words on public roads that the record does not state. An earlier wording may have applied before."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-507e9ebd-e52e-4c76-bc31-36ca83890350

- inputSha256: `b345fa7f4b4d1b6664573d40b4c097d6dd3a2c11de0a94468d4c8af5087f75f4`
- dependencyDigests: `{}`
- passages: brussels-planning-code-cobat-2004/p-60a3177a619d39426be90fbc (context), brussels-planning-code-cobat-2004/p-f05172a0731e05a25c453ee5 (cited), brussels-planning-code-cobat-2004/p-ca5780f08a00942be2ff741f (context), brussels-planning-code-cobat-2004/p-b8724f9e278cf9af9395e316 (context), brussels-planning-code-cobat-2004/p-8750464401ff9ab1eec40038 (cited), brussels-planning-code-cobat-2004/p-a4afb70eb993354e4196c162 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-507e9ebd-e52e-4c76-bc31-36ca83890350","kind":"obligation","title":"Brussels CoBAT arts. 215 and 234: a mayor may not order the partial or full demolition of a listed or protected property without notifying the decision to the Government and, at the same time, the delegated heritage official; the order needs Government approval and becomes enforceable by law if no contrary decision is issued within forty days of receipt of the notification","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-f05172a0731e05a25c453ee5","quote":"kan de burgemeester het gedeeltelijk of volledig afbreken van een goed dat ingeschreven is op de bewaarlijst, niet bevelen zonder kennis te geven van zijn beslissing aan de Regering [1 alsook, tegelijkertijd, aan de gemachtigde ambtenaar Erfgoed]1."},{"id":"e2","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-f05172a0731e05a25c453ee5","quote":"Deze beslissing van de burgemeester wordt van rechtswege uitvoerbaar als er binnen veertig dagen te rekenen vanaf de ontvangst van kennisgeving van de burgemeester geen tegenstrijdige beslissing uitgebracht werd."},{"id":"e3","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-8750464401ff9ab1eec40038","quote":"kan de burgemeester het gedeeltelijk of volledig afbreken van het beschermde goed niet bevelen zonder kennis te geven van zijn beslissing aan de Regering [1 alsook tegelijkertijd aan de gemachtigde ambtenaar Erfgoed]1."},{"id":"e4","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-8750464401ff9ab1eec40038","quote":"De beslissing van de burgemeester wordt van rechtswege uitvoerbaar als er binnen veertig dagen te rekenen vanaf de ontvangst van kennisgeving van de burgemeester geen tegenstrijdige beslissing uitgebracht werd."},{"id":"e5","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-8750464401ff9ab1eec40038","quote":"De beslissing van de burgemeester behoeft de goedkeuring van de Regering [1 of, indien de termijn uit het derde lid geheel of gedeeltelijk tijdens de zomervakantie van de scholen loopt, van de Minister die bevoegd is voor de bescherming van monumenten en landschappen]1."},{"id":"e6","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-f05172a0731e05a25c453ee5","quote":"De beslissing van de burgemeester behoeft de goedkeuring van de Regering."},{"id":"e7","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-f05172a0731e05a25c453ee5","quote":"(1)<ORD 2017-11-30/19, art. 187, 025; Inwerkingtreding : 01-09-2019>"},{"id":"e8","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-8750464401ff9ab1eec40038","quote":"(1)<ORD 2017-11-30/19, art. 192, 025; Inwerkingtreding : 01-09-2019>"}],"actor":{"text":"The mayor ordering demolition of a listed or protected property (for instance for public safety); relevant to a contractor asked to carry out that demolition.","evidenceIds":["e1","e3"]},"action":{"text":"Notify the demolition decision to the Government and simultaneously to the delegated heritage official; the decision needs Government approval.","evidenceIds":["e1","e3","e5","e6"]},"conditions":[{"text":"The property is on the safeguard list (art. 215) or protected (art. 234).","evidenceIds":["e1","e3"]}],"exceptions":[{"text":"For protected property, approval may come from the competent minister where the period runs wholly or partly during the school summer holiday.","evidenceIds":["e5"]}],"timing":[{"text":"The decision becomes enforceable by operation of law if no contrary decision is issued within forty days of receipt of the notification.","evidenceIds":["e2","e4"]}],"quantities":[{"text":"Forty days.","evidenceIds":["e2","e4"]}],"limitations":["Archived Justel consolidated text of the Brussels Planning Code (BWRO/CoBAT) of 9 April 2004, text updated to 27 October 2026 (SHA-256 35ad18cc…). The Justel copy replaces accented characters with a placeholder character, which the quotations keep; check them against the authentic text. Whether the article is unchanged on 9 December 2026 was not verified.","The articles derogate from arts. 133 and 135 of the New Municipal Law (the mayor's police powers); whether an imminent-danger situation allows any faster route is not stated in the quoted text and was not checked.","A contractor asked to demolish such a property on a mayor's order could check that the order has become enforceable; the quoted text does not place a duty on the contractor.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-09-01","evidenceIds":["e7","e8"],"note":"Start that Justel shows for Arts. 215 and 234 of the Brussels Planning Code (CoBAT/BWRO) as changed by the ordinance of 30 November 2017. This covers the notice to the delegated heritage official and the approval by the minister. An earlier wording may have applied before."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-584b9c65-7343-4db3-ac87-0a9aa4fd6207

- inputSha256: `c7e532ed13c2207924aa2cfeffda34d0b0e26721ad518f2f08a474e917a13780`
- dependencyDigests: `{}`
- passages: brussels-planning-code-cobat-2004/p-e8deedec846c6b5a8f2e42a9 (context), brussels-planning-code-cobat-2004/p-5918e3c8f40623e8bc7a8c60 (cited), brussels-planning-code-cobat-2004/p-c5bb04c112b26d30bf3c83ab (context)

```json
{"schemaVersion":"1.2.0","id":"lk-584b9c65-7343-4db3-ac87-0a9aa4fd6207","kind":"deadline","title":"Brussels Planning Code art. 101/1: where the permit provides for execution of the works (and charges) in phases under art. 192, it fixes for each phase after the first when the lapse period starts; no more than three years may separate the start of two successive phases, and each phase's lapse period can be extended as under art. 101 § 2","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-5918e3c8f40623e8bc7a8c60","quote":"In afwijking van artikel 101, wanneer de uitvoering van handelingen en werken en, in voorkomend geval, van stedenbouwkundige lasten is voorzien in fasen, overeenkomstig artikel 192, bepaalt de vergunning, voor elke fase buiten de eerste, het tijdstip waarop de in artikel 101, � 1 bedoelde vervaltermijn ingaat. De tijdspanne tussen het beginpunt van twee opeenvolgende fasen mag niet meer bedragen dan drie jaar."},{"id":"e2","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-5918e3c8f40623e8bc7a8c60","quote":"De vervaltermijn voor elke fase kan het voorwerp uitmaken van een verlenging volgens de modaliteiten vermeld in artikel 101, � 2."},{"id":"e3","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-5918e3c8f40623e8bc7a8c60","quote":"(1)<Ingevoegd bij ORD 2017-11-30/19, art. 82, 025; Inwerkingtreding : 01-09-2019>"}],"actor":{"text":"Holder of an urban planning permit that is to be executed in phases.","evidenceIds":["e1"]},"action":{"text":"Follows, for each phase after the first, the start date of the lapse period that the permit sets.","evidenceIds":["e1"]},"conditions":[{"text":"Execution in phases is provided for in accordance with art. 192.","evidenceIds":["e1"]}],"timing":[{"text":"At most three years between the starting points of two successive phases.","evidenceIds":["e1"]},{"text":"Each phase's lapse period may be extended under the rules of art. 101 § 2.","evidenceIds":["e2"]}],"limitations":["Archived Justel consolidation of the Brussels Planning Code (BWRO/CoBAT, ordinance of 9 April 2004) in Dutch, SHA-256 35ad18cc…, text updated to 27 October 2026; the passages carry no version ID. Whether the quoted wording is still in force on 9 December 2026, later amendments and the equally authentic French text were not verified.","Inserted by the ordinance of 30 November 2017 (in force 1 September 2019), per the Justel note. Art. 115 has the parallel five-year rule for subdivision permits (p-f6e8d84acce9f72d063ab062, not made a separate proposition).","The extractor renders the paragraph and degree signs (§, °) and some accented letters as U+FFFD; the quotes keep the extracted characters. Check the original before relying on the exact wording.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-09-01","evidenceIds":["e3"],"note":"Start that Justel shows for Art. 101/1 of the Brussels Planning Code (CoBAT/BWRO) inserted by the ordinance of 30 November 2017. The transitional rules of that ordinance are not archived, so the position of applications and permits pending on that date is not verified."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-5b69c512-b07a-432c-91b6-0944c801e52c

- inputSha256: `813c772532eff49665f11df8ad92ed11eff565bdabdabd4332c240b0df78b0a9`
- dependencyDigests: `{}`
- passages: brussels-planning-code-cobat-2004/p-001f77f706dfd26db0a86d20 (context), brussels-planning-code-cobat-2004/p-cac60fde8069c591ce81f28e (cited), brussels-planning-code-cobat-2004/p-4633469cea5daead80027b96 (context), brussels-planning-code-cobat-2004/p-2baaa487f193a40c8e69daf4 (cited), brussels-planning-code-cobat-2004/p-1f715a15cb8b4b740e296356 (context), brussels-planning-code-cobat-2004/p-2169fcd629dfc8fcaabb968f (context), brussels-planning-code-cobat-2004/p-e5bad13d84744a72ca1310da (cited), brussels-planning-code-cobat-2004/p-82c11d58acd7db29035f4311 (context), brussels-planning-code-cobat-2004/p-bff701c40e7f7740932d2a74 (context), brussels-planning-code-cobat-2004/p-883e9b0bee2d2c977385f9c8 (cited), brussels-planning-code-cobat-2004/p-9df10246e83da3055dafc389 (context), brussels-planning-code-cobat-2004/p-f155e2b972acac8cbb4fc2ae (context), brussels-planning-code-cobat-2004/p-3d1af81072f7a12b6fe5693c (cited), brussels-planning-code-cobat-2004/p-f48f3c2f1b6257a58dd0d3fe (cited), brussels-planning-code-cobat-2004/p-9be592589690f944d17368e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5b69c512-b07a-432c-91b6-0944c801e52c","kind":"obligation","title":"Brussels CoBAT arts. 210 § 4, 212 § 2, 223 § 2 and 229 § 2: within fifteen days of being notified that a listing or protection procedure has started, or of the listing or protection decision, the owner must inform the tenant, the occupant and every person the owner, tenant or occupant has instructed or allowed to carry out works on the property, failing which the owner can be held liable for court-ordered repair","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-cac60fde8069c591ce81f28e","quote":"Binnen vijftien dagen na de kennisgeving van de beslissing om de procedure voor de inschrijving op de bewaarlijst aan te vatten, is de eigenaar verplicht om hiervan kennis te geven aan de huurder, de bewoner, alsook elke persoon die de eigenaar, huurder of bewoner zou hebben gelast of toegestaan om werken uit te voeren aan het goed dat tot het onroerende erfgoed behoort"},{"id":"e2","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-2baaa487f193a40c8e69daf4","quote":"Binnen vijftien dagen na de kennisgeving van het besluit is de eigenaar verplicht hiervan kennis te geven aan de huurder, de bewoner en aan elke persoon die de eigenaar, de huurder of de bewoner zou hebben gelast of toegestaan om werken uit te voeren aan het goed dat tot het onroerende erfgoed behoort, op straffe van aansprakelijk te worden gesteld voor de herstelling van het goed, bevolen door de rechtbank krachtens artikelen 301 en 310."},{"id":"e3","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-e5bad13d84744a72ca1310da","quote":"Binnen vijftien dagen na de kennisgeving van de beslissing is de eigenaar verplicht hiervan kennis te geven aan de huurder, de bewoner en aan elke persoon die de eigenaar, huurder of bewoner zou hebben gelast of toegestaan om werken uit te voeren aan het goed dat tot het onroerende erfgoed behoort, op straffe van hoofdelijk aansprakelijk te worden gesteld voor herstelling van het goed bevolen door de rechtbank krachtens artikelen 307 en 310."},{"id":"e4","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-883e9b0bee2d2c977385f9c8","quote":"Binnen vijftien dagen na de kennisgeving van het beschermingsbesluit is de eigenaar verplicht hiervan kennis te geven aan de huurder, de bewoner en aan elke persoon die de eigenaar, huurder of bewoner zou hebben gelast of toegestaan om werken uit te voeren aan het goed dat tot het onroerende erfgoed behoort"},{"id":"e5","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-3d1af81072f7a12b6fe5693c","quote":"f) zich niet houden aan de kennisgevingsplicht die is voorgeschreven door de artikelen 210, � 4, 212, � 2, 223, � 2 en 229, � 2;]6"},{"id":"e6","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-f48f3c2f1b6257a58dd0d3fe","quote":"(6)<ORD 2017-11-30/19, art. 218, 025; Inwerkingtreding : 01-09-2019>"}],"actor":{"text":"Owner of a Brussels property for which a listing (bewaarlijst) or protection procedure is started or decided; the contractor instructed to work on it is a person to be informed.","evidenceIds":["e1","e3"]},"action":{"text":"Inform the tenant, the occupant and every person instructed or allowed to carry out works on the property of the start of the procedure or of the decision.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Triggered by the notification to the owner of the decision to start a listing or protection procedure, or of the listing or protection decision itself.","evidenceIds":["e1","e2","e3","e4"]},{"text":"Breach of these notification duties is an offence under art. 300, 5°, f).","evidenceIds":["e5"]}],"timing":[{"text":"Within fifteen days of the notification to the owner.","evidenceIds":["e1","e2","e3","e4"]}],"limitations":["Archived Justel consolidated text of the Brussels Planning Code (BWRO/CoBAT) of 9 April 2004, text updated to 27 October 2026 (SHA-256 35ad18cc…). The Justel copy replaces accented characters with a placeholder character, which the quotations keep; check them against the authentic text. Whether the article is unchanged on 9 December 2026 was not verified.","The sanction wording differs between the articles: art. 223 § 2 says jointly liable ('hoofdelijk') under arts. 307 and 310, art. 212 § 2 refers to arts. 301 and 310 and art. 210 § 4 to arts. 307 'et' 310; check the authentic text. Art. 300, 5°, f) makes breach of these notification duties an offence.","For a contractor this mainly signals that from notification onward the heritage restrictions (arts. 214, 232, 237) may apply to an ongoing job; the quoted text does not oblige the contractor itself to check.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-09-01","evidenceIds":["e6"],"note":"Start that Justel shows for Art. 300, 5°, f) of the Brussels Planning Code (CoBAT/BWRO) as changed by the ordinance of 30 November 2017. It is the latest start among the parts the record states (the offence). The duties to inform in Arts. 210, 212, 223 and 229 carry no marker on the quoted text and are older."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-6690c8fa-1994-48f7-abd7-74be22a8134f

- inputSha256: `e9f1777707efe0a3dcc38ac7bacfb10a0d5e509239c5843f192511075f5f95d4`
- dependencyDigests: `{"lk-ea6567a9-d93c-44e8-9111-2b61635fc5bf": "1b445bfa16bfc63275e23f05b2cde44c0987baaf44f729c8e37a592527e0e300"}`
- passages: brussels-planning-code-cobat-2004/p-c2065c1bcfce6a88fde53529 (cited), brussels-planning-code-cobat-2004/p-285c6a3bf0e9520ae1c7fbe7 (cited), brussels-planning-code-cobat-2004/p-4802489ed9797f53ca9bb29e (cited), brussels-planning-code-cobat-2004/p-3d1af81072f7a12b6fe5693c (context), brussels-planning-code-cobat-2004/p-f48f3c2f1b6257a58dd0d3fe (cited), brussels-planning-code-cobat-2004/p-9be592589690f944d17368e4 (context), brussels-planning-code-cobat-2004/p-06b38a4961eb1cb911c05dfd (context), brussels-planning-code-cobat-2004/p-7847750ecea0de5632fed44c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6690c8fa-1994-48f7-abd7-74be22a8134f","kind":"obligation","title":"Brussels CoBAT art. 302 (with arts. 300, 16°, and 303): when an official designated in art. 301 finds on site that works or acts constitute a planning offence and orally orders their immediate stop, the client and the person or contractor carrying out the works must stop them; the order lapses unless confirmed by the mayor or the delegated official; the official report and the confirmation decision are served on the client and the contractor within ten days by registered letter with acknowledgement or by bailiff; continuing works in breach of the order or the confirmation is an offence, officials may take all measures including sealing, and the person concerned may seek the lifting of the measure in summary proceedings","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-285c6a3bf0e9520ae1c7fbe7","quote":"De in artikel 301, eerste lid, bedoelde ambtenaren en beambten kunnen mondeling ter plaatse de onmiddellijke staking van de werken of van het invoeren van handelingen gelasten wanneer zij vaststellen dat deze een misdrijf vormen in toepassing van artikel 300."},{"id":"e2","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-285c6a3bf0e9520ae1c7fbe7","quote":"Het bevel tot staking van de handelingen of van de werken moet op straffe van verval bekrachtigd worden door de burgemeester of de gemachtigde ambtenaar."},{"id":"e3","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-285c6a3bf0e9520ae1c7fbe7","quote":"Het in artikel 301, eerste lid, bedoelde proces-verbaal van vaststelling en de bekrachtigingsbeslissing worden binnen tien dagen bij een ter post aangetekende brief met ontvangstbewijs of bij gerechtsdeurwaardersexploot ter kennis gebracht van de opdrachtgever en van de persoon of de aannemer die het werk of de handelingen uitvoert."},{"id":"e4","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-285c6a3bf0e9520ae1c7fbe7","quote":"De betrokkene kan in kortgeding de opheffing van de maatregel vorderen tegen het Gewest of de gemeente, naargelang de bekrachtigingsbeslissing uitgaat van de gemachtigde ambtenaar of van de burgemeester."},{"id":"e5","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-285c6a3bf0e9520ae1c7fbe7","quote":"De vordering wordt gebracht voor de voorzitter van de rechtbank van eerste aanleg in het ambtsgebied waarvan het werk en de handeling werden uitgevoerd."},{"id":"e6","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-f48f3c2f1b6257a58dd0d3fe","quote":"werken of handelingen voortzetten met overtreding van het bevel tot staking of van de bekrachtigingsbeslissing zoals bedoeld in artikel 302;"},{"id":"e7","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-4802489ed9797f53ca9bb29e","quote":"De voornoemde ambtenaren en beambten zijn gerechtigd tot het treffen van alle maatregelen, verzegeling inbegrepen, om te voorzien in de toepassing van het bevel tot staking of van de bekrachtigingsbeslissing."},{"id":"e8","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-f48f3c2f1b6257a58dd0d3fe","quote":"de belemmering van het in artikel 301 bedoelde recht van huiszoeking of het verzet tegen de maatregelen en/of het verbreken van de verzegeling zoals bedoeld in artikel 303;]4"},{"id":"e9","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-c2065c1bcfce6a88fde53529","quote":"Behalve de ambtenaren van gerechtelijke politie, zijn de ambtenaren en beambten belast met het beheer en de politie over de wegen, de door de Regering aangewezen technische ambtenaren en beambten van de gemeenten en van het Gewest, bevoegd om de [2 in het artikel 300]2 omschreven misdrijven op te sporen en bij proces-verbaal vast te stellen."},{"id":"e10","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-f48f3c2f1b6257a58dd0d3fe","quote":"(4)<ORD 2014-04-03/22, art. 10, 016; Inwerkingtreding : 01-08-2014>"},{"id":"e11","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-c2065c1bcfce6a88fde53529","quote":"(2)<ORD 2014-04-03/22, art. 12, 016; Inwerkingtreding : 01-08-2014>"}],"actor":{"text":"The client (opdrachtgever) and the person or contractor carrying out the works or acts on a Brussels site, as addressees of an on-site stop order by an official designated in art. 301.","evidenceIds":["e1","e3","e9"]},"action":{"text":"Stop the works or acts immediately when ordered orally on site, and do not continue them in breach of the stop order or of its confirmation decision (an offence under art. 300, 16°); the officials may take all measures, including sealing, to enforce the order or the confirmation (art. 303), and resisting those measures or breaking the seals is an offence (art. 300, 17°).","evidenceIds":["e1","e6","e7","e8"]},"conditions":[{"text":"An official designated in art. 301, first paragraph, finds on site that the works or acts constitute an offence under art. 300 and orders their immediate stop orally.","evidenceIds":["e1","e9"]},{"text":"The order lapses unless it is confirmed by the mayor or the delegated official ('op straffe van verval').","evidenceIds":["e2"]}],"timing":[{"text":"The official report and the confirmation decision are served on the client and on the person or contractor carrying out the works within ten days, by registered letter with acknowledgement of receipt or by bailiff's writ.","evidenceIds":["e3"]},{"text":"The person concerned may at any time seek the lifting of the measure in summary proceedings against the Region or the municipality (depending on who confirmed it), before the president of the court of first instance of the place of the works.","evidenceIds":["e4","e5"]}],"quantities":[{"text":"Ten days for service of the report and the confirmation decision.","evidenceIds":["e3"]}],"limitations":["Archived Justel Dutch consolidation of the Brussels Planning Code (BWRO/CoBAT) of 9 April 2004, text updated to 27 October 2026 (SHA-256 35ad18cc…); the passages carry no version ID. The equally authentic French text and any amendment after 27 October 2026 were not checked. The extraction renders the section and degree signs and some accented letters as U+FFFD, so quotes stop before those characters or keep them as extracted.","Art. 302 was amended by the ordinances of 14 May 2009 (in force 1 January 2010) and 3 April 2014 (in force 1 August 2014), which added copies to the delegated official, the sanctioning official and the municipality; the core stop-order rule is in the archived consolidation without a later marker. The period within which the mayor or delegated official must confirm the oral order is not stated in the article; the ten-day period runs for the service of the report and the confirmation. The French text and case law on the confirmation deadline were not read.","Continuing works in breach of the stop order or confirmation is an offence under art. 300, 16°; obstructing the measures or breaking the seals of art. 303 is an offence under art. 300, 17°. The criminal penalties (art. 306 and following) and administrative fines (arts. 313/1 and following) for these offences are set by the Code and are not restated here; general offence records: lk-f817d258-3f2e-4c61-96de-3c9f27a84dec (art. 300, 1° to 4°). The officials' investigation powers are record lk-ea6567a9-d93c-44e8-9111-2b61635fc5bf.","The summary proceedings are a remedy, not an exception to the duty to stop; while the order stands and has not lapsed, the works stop. Flie could record an on-site stop order and its confirmation date as the company's own site record; it cannot judge whether the order is lawful.","LR5 improvement 2026-12-16 (run-lr5-opus-w21-ea76-imp): split from the compound record lk-56d56cdb-47cf-4da4-917f-e2dbd417569e, which blind Opus initial reviews run-lr5-opus-w21-ea76-a and -b (package lp-ea76e0c1ad36a6848c4183c8) found joined the art. 301 investigation powers with the art. 302 stop-order regime; this successor states the stop order addressed to the client and contractor, moves lapse and summary proceedings from exceptions to conditions and timing (finding f2 of both reviews), and adds the art. 300, 16° offence and the art. 303 sealing power. Quotations re-read in p-285c6a3bf0e9520ae1c7fbe7, p-4802489ed9797f53ca9bb29e, p-c2065c1bcfce6a88fde53529 and p-f48f3c2f1b6257a58dd0d3fe.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-08-01","evidenceIds":["e10","e11"],"note":"Start that Justel shows for Art. 300, 16° and 17°, and the present Art. 301 of the Brussels Planning Code (CoBAT/BWRO), changed by the ordinance of 3 April 2014: the latest start among the parts the record states. The stop-order rule of Arts. 302 and 303 itself is older."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-56d56cdb-47cf-4da4-917f-e2dbd417569e","evidenceIds":["e1"],"note":"Atomic successor: art. 302 (oral on-site stop order, confirmation on pain of lapse, ten-day service, summary proceedings), with arts. 300, 16°, and 303."},{"type":"DEPENDS_ON","target":"lk-ea6567a9-d93c-44e8-9111-2b61635fc5bf","evidenceIds":["e9"],"note":"The stop order is given by the officials designated in art. 301, first paragraph."}]}
```

## lk-74ac8214-e3b5-4b52-a928-19a66cf1a2cb

- inputSha256: `e29ea87f0cb898c6ac735bf405064e104a307e309e7af49120aba70be2b49d1d`
- dependencyDigests: `{}`
- passages: brussels-planning-code-cobat-2004/p-3fbb203e3288de2a105cc253 (context), brussels-planning-code-cobat-2004/p-76f59b1277de55795b53cbb9 (cited), brussels-planning-code-cobat-2004/p-eea72aef133e190c47573fc7 (context), brussels-planning-code-cobat-2004/p-f155e2b972acac8cbb4fc2ae (context), brussels-planning-code-cobat-2004/p-3d1af81072f7a12b6fe5693c (cited), brussels-planning-code-cobat-2004/p-f48f3c2f1b6257a58dd0d3fe (cited), brussels-planning-code-cobat-2004/p-9be592589690f944d17368e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-74ac8214-e3b5-4b52-a928-19a66cf1a2cb","kind":"obligation","title":"Brussels CoBAT art. 245 § 2: an urban planning or subdivision permit may be made subject to the condition that the holder gives the Region or the municipality the opportunity to carry out excavations or surveys before or during execution of the permit; the permit sets the conditions, the area to be occupied, the start date and the duration (not exceeding 21 days) and, where relevant, the order of the excavations and the works; the period is suspended when the operations cannot be carried out through force majeure or the holder's fault, provided the Region or municipality notifies the holder of the facts within 5 days of their occurrence (on pain of lapse); prescribed prior surveys may start as soon as the permit is issued","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-76f59b1277de55795b53cbb9","quote":"Zij kan eveneens afhankelijk worden gemaakt van de voorwaarde om, voorafgaand aan of gelijktijdig met de tenuitvoerlegging van de vergunning, het Gewest of de gemeente de mogelijkheid te geven opgravingen of peilingen uit te voeren."},{"id":"e2","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-76f59b1277de55795b53cbb9","quote":"De vergunning bepaalt de voorwaarden waarin deze handelingen mogen worden uitgevoerd, bakent het terrein of de ruimte af die bezet moet worden en bepaalt de datum waarop de operaties zullen starten en de tijd die ze in beslag zullen nemen, zonder 21 dagen te overschrijden en, in voorkomend geval, de planning van de volgorde waarin de toegelaten opgravingen of peilingen en de handelingen en werken uitgevoerd moeten worden."},{"id":"e3","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-76f59b1277de55795b53cbb9","quote":"De termijn waarin de peilingen en opgravingen uitgevoerd moeten worden, wordt opgeschort wanneer ze niet haalbaar zijn door overmacht of door de schuld van de houder van de vergunning. Het Gewest of de gemeente geven kennis, aan de houder van de vergunning, op straffe van verval, van de feiten die de opschorting van bovengenoemde termijn rechtvaardigen, binnen een termijn van 5 dagen nadat ze zich hebben voorgedaan."},{"id":"e4","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-76f59b1277de55795b53cbb9","quote":"De aan de toegelaten handelingen en werken voorgeschreven voorafgaande peilingen en opgravingen kunnen ondernomen worden van zodra de vergunning afgegeven is."},{"id":"e5","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-76f59b1277de55795b53cbb9","quote":"De afgifte van een stedenbouwkundige vergunning of van een verkavelingsvergunning kan worden onderworpen aan bijzondere voorwaarden die verbonden zijn aan de bescherming van het archeologisch erfgoed."},{"id":"e6","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-76f59b1277de55795b53cbb9","quote":"Het Gewest en de gemeente hebben, van bij de indiening van de vergunningsaanvraag, toegang tot de vindplaats waar de handelingen en werken ondernomen moeten worden."},{"id":"e7","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-3d1af81072f7a12b6fe5693c","quote":"de in toepassing van de artikelen 244 tot 246 uit te voeren peilingen of opgravingen verhindert;"},{"id":"e8","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-f48f3c2f1b6257a58dd0d3fe","quote":"(2)<ORD 2009-05-14/09, art. 113, 005; Inwerkingtreding : 01-01-2010>"}],"actor":{"text":"Holder of a Brussels urban planning or subdivision permit carrying this archaeological condition (and the contractor executing the works for the holder); the Region or municipality carries out the operations.","evidenceIds":["e1"]},"action":{"text":"Give the Region or the municipality the opportunity to carry out the surveys or excavations before or during the works, on the area, from the date, for the duration and in the order fixed in the permit. Preventing the surveys or excavations to be carried out under arts. 244 to 246 is an offence (art. 300, 10°).","evidenceIds":["e1","e2","e7"]},"conditions":[{"text":"Applies only where the permit was made subject to this condition; the permit fixes the conditions, the area to be occupied, the start date, the duration and, where relevant, the order of excavations and works.","evidenceIds":["e1","e2"]},{"text":"Prescribed prior surveys and excavations may start as soon as the permit is issued.","evidenceIds":["e4"]},{"text":"Context in the same article: the permit may also carry special conditions for the protection of the archaeological heritage (§ 1), and the Region and the municipality have access to the site from the filing of the application (§ 4).","evidenceIds":["e5","e6"]}],"exceptions":[{"text":"The period for the surveys and excavations is suspended when they cannot be carried out through force majeure or through the permit holder's fault; the Region or municipality must notify the holder of the facts justifying the suspension within 5 days of their occurrence, on pain of lapse.","evidenceIds":["e3"]}],"timing":[{"text":"The operations last no longer than the duration fixed in the permit, at most 21 days, subject to the suspension above.","evidenceIds":["e2","e3"]},{"text":"Notice of facts justifying a suspension: within 5 days of their occurrence.","evidenceIds":["e3"]}],"quantities":[{"text":"21 days maximum; 5 days.","evidenceIds":["e2","e3"]}],"limitations":["Archived Justel consolidation of the Brussels Planning Code (BWRO/CoBAT, ordinance of 9 April 2004) in Dutch, SHA-256 35ad18cc…, text updated to 27 October 2026; the passages carry no version ID. Art. 245 carries no amendment note in the consolidation. Whether the quoted wording is still in force on 16 December 2026, later amendments and the equally authentic French text (not archived) were not verified.","The text does not say expressly what lapses (verval) when the 5-day notice is missed; read here as the suspension of the period, not the permit. The 21-day maximum in art. 245 is stated in days (dagen), whereas art. 246 § 1 uses twenty-one working days (werkdagen) for chance finds; which counting applies to a given permit condition must be read in the permit itself. Periods are counted under art. 12/1.","Context in the same article: § 1 lets the permit carry special archaeological conditions; § 4 gives the Region and municipality access to the site from the filing of the application. Preventing the surveys or excavations to be carried out under arts. 244 to 246 is an offence (art. 300, 10°); the penalties are set elsewhere in the Code and were not read for this record.","An extension of the operations by Government decision, the holder's notice duty and the suspension or lapse of the permit (art. 245 § 3) are in records lk-f158739d-2da4-4bc4-95fe-e4a0080eadf6 and lk-14f48186-3d96-4960-8e1f-f030e843d6c8.","LR5 improvement 2026-12-16: split from the compound record lk-2ad7c532-8559-4778-bba3-cda998627889, which two blind Opus initial reviews (run-lr5-opus-w20-d51c-a and -b) (package lp-d51c468f27996c4bd92aa56e) found bundled separate rules; this record states the art. 245 § 2 archaeological permit condition with the suspension of the 21-day period requested by both reviews. Quotations re-checked against the archived text. The original keeps its text and history.","The extractor renders the paragraph and degree signs (§, °) and some accented letters as U+FFFD; the quotes keep the extracted characters. Check the original before relying on the exact wording.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2010-01-01","evidenceIds":["e8"],"note":"Art. 245 § 2 itself carries no amendment marker on the quoted text and is older; the date is the latest start among the parts the record states: the offence of Art. 300, 10° of the Brussels Planning Code (CoBAT/BWRO), changed by the ordinance of 14 May 2009 from 1 January 2010."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-2ad7c532-8559-4778-bba3-cda998627889","evidenceIds":["e1"],"note":"Atomic successor: art. 245 § 2 (permit condition allowing archaeological surveys or excavations, 21-day period and its suspension)."}]}
```

## lk-794713c5-a289-401b-b5cd-c7f986a1e16f

- inputSha256: `10d9b99ad2bc900ab56df3bff97fb0e8f205784c57e74beb1cc6a2fa2d67cd4c`
- dependencyDigests: `{}`
- passages: brussels-planning-code-cobat-2004/p-3409117934461ffb4d492d91 (context), brussels-planning-code-cobat-2004/p-f3663205304eedc3b690c3f0 (cited), brussels-planning-code-cobat-2004/p-e8deedec846c6b5a8f2e42a9 (cited), brussels-planning-code-cobat-2004/p-5918e3c8f40623e8bc7a8c60 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-794713c5-a289-401b-b5cd-c7f986a1e16f","kind":"deadline","title":"Brussels Planning Code art. 101 §§ 1-2: an urban planning permit lapses by operation of law if the holder has not clearly started the works within three years of notification (for building, alteration or rebuilding: has not started the shell), has not carried out imposed charges, or interrupts the works for more than a year; the holder may ask, at least two months before expiry, for a one-year extension for force majeure or the need to award public contracts, and silence counts as approval","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-f3663205304eedc3b690c3f0","quote":"Onder voorbehoud van de in � 3 bedoelde hypothesen, vervalt de vergunning indien de vergunninghouder, binnen drie jaar na [1 kennisgeving]1, niet duidelijk met de verwezenlijking van de vergunning van start is gegaan of wanneer hij in de bij artikel 98, � 1, 1�, 2� en 4� bedoelde gevallen niet met de ruwbouw is begonnen of indien hij in voorkomend geval de bij toepassing van artikel 100 opgelegde lasten niet heeft uitgevoerd."},{"id":"e2","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-f3663205304eedc3b690c3f0","quote":"Bij onderbreking van de werken gedurende meer dan een jaar, vervalt de vergunning eveneens."},{"id":"e3","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-f3663205304eedc3b690c3f0","quote":"het niet uitgevoerde deel van de vergunning, indien het uitgevoerde deel binnen de vergunning kan worden beschouwd als een autonoom element dat als dusdanig werd beoordeeld en toegelaten door de vergunnende overheid.\n- de volledige vergunning, in het andere geval."},{"id":"e4","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-f3663205304eedc3b690c3f0","quote":"Het verval van de vergunning geschiedt van rechtswege."},{"id":"e5","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-f3663205304eedc3b690c3f0","quote":"Op verzoek van de vergunninghouder, kunnen de termijnen bedoeld in � 1 worden verlengd voor een periode van een jaar, wanneer de aanvrager aantoont dat hetzij hij zijn vergunning niet heeft kunnen aanwenden, hetzij hij de werken heeft moeten onderbreken door een geval van overmacht of door de noodzaak om een of meerdere overheidsopdrachten af te sluiten."},{"id":"e6","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-f3663205304eedc3b690c3f0","quote":"De aanvraag tot verlenging moet, op straffe van verval, minstens twee maanden v��r het verstrijken van de vervaltermijn gebeuren."},{"id":"e7","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-f3663205304eedc3b690c3f0","quote":"Bij ontstentenis van een beslissing van de bevoegde overheid na het verstrijken van de vervaltermijn, wordt de verlenging geacht te zijn goedgekeurd."},{"id":"e8","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-f3663205304eedc3b690c3f0","quote":"De beslissing tot weigering van de verlenging kan geen voorwerp zijn van een beroep bij de Regering."},{"id":"e9","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-e8deedec846c6b5a8f2e42a9","quote":"(1)<ORD 2017-11-30/19, art. 81, 025; Inwerkingtreding : 01-09-2019>"}],"actor":{"text":"Holder of an urban planning permit.","evidenceIds":["e1"]},"action":{"text":"Must clearly start implementing the permit (for building, alteration and rebuilding: start the shell) within three years of notification and not interrupt the works for more than a year, or the permit lapses by operation of law.","evidenceIds":["e1","e2","e4"]},"conditions":[{"text":"The permit also lapses if the charges imposed under art. 100 have not been carried out.","evidenceIds":["e1"]},{"text":"On an interruption, the lapse covers only the unexecuted part if the executed part is an autonomous element assessed and allowed as such; otherwise the whole permit lapses.","evidenceIds":["e3"]},{"text":"A refusal of extension cannot be appealed to the Government.","evidenceIds":["e8"]}],"exceptions":[{"text":"Extension of the time limits by one year on request, if the holder shows force majeure or the need to award one or more public contracts.","evidenceIds":["e5"]},{"text":"The §§ 3-8 special cases (green-space and heritage management permits, suspensions, mixed projects, permits ending an infringement) are covered by a separate proposition.","evidenceIds":["e1"]}],"timing":[{"text":"Start of works within three years of notification; interruption of more than one year ends the permit.","evidenceIds":["e1","e2"]},{"text":"The extension request must be made at least two months before the lapse period expires, on pain of forfeiture; no decision by expiry means the extension is deemed granted.","evidenceIds":["e6","e7"]}],"limitations":["Archived Justel consolidation of the Brussels Planning Code (BWRO/CoBAT, ordinance of 9 April 2004) in Dutch, SHA-256 35ad18cc…, text updated to 27 October 2026; the passages carry no version ID. Whether the quoted wording is still in force on 9 December 2026, later amendments and the equally authentic French text were not verified.","The college decides on the extension when it issued the permit, otherwise the delegated official (read, not quoted). What counts as 'clearly started' or 'started the shell' is not defined here.","A site record could show the permit notification date, the three-year start limit and the date by which an extension request must be sent; dates of notification must come from the permit, and Flie must not declare a permit lapsed.","The extractor renders the paragraph and degree signs (§, °) and some accented letters as U+FFFD; the quotes keep the extracted characters. Check the original before relying on the exact wording.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-09-01","evidenceIds":["e9"],"note":"Start that Justel shows for Art. 101 of the Brussels Planning Code (CoBAT/BWRO) as changed by the ordinance of 30 November 2017. An earlier wording may have applied before. The transitional rules of that ordinance are not archived, so the position of applications and permits pending on that date is not verified."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-9d18b865-dd40-4f00-9250-88f7a78b68e0

- inputSha256: `1d596f3fef82b528211ef4a1e2bb2191addd30103ed86d11129499519945b5f1`
- dependencyDigests: `{}`
- passages: brussels-planning-code-cobat-2004/p-8db9b7e39a8df7f54213b013 (context), brussels-planning-code-cobat-2004/p-1e92b45d5211460577d7ace8 (cited), brussels-planning-code-cobat-2004/p-b8724f9e278cf9af9395e316 (cited), brussels-planning-code-cobat-2004/p-8750464401ff9ab1eec40038 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9d18b865-dd40-4f00-9250-88f7a78b68e0","kind":"prohibition","title":"Brussels CoBAT art. 232: it is prohibited to demolish all or part of protected immovable heritage, to use it or change its use so that it loses its heritage value, to carry out work on it without respecting the special conservation conditions, or to move it unless its material preservation absolutely requires it","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-1e92b45d5211460577d7ace8","quote":"1� een goed dat behoort tot het beschermde onroerende erfgoed gedeeltelijk of volledig af te breken;"},{"id":"e2","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-1e92b45d5211460577d7ace8","quote":"3� in een dergelijk goed werkzaamheden uit te voeren zonder rekening te houden met bijzondere behoudsvoorwaarden;"},{"id":"e3","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-1e92b45d5211460577d7ace8","quote":"4� een goed dat behoort tot het beschermd onroerend erfgoed gedeeltelijk of volledig te verplaatsen, tenzij de materi�le vrijwaring van het goed dit absoluut vereist en op voorwaarde dat de nodige garanties voor de afbraak, het overbrengen en de wederopbouw ervan op een geschikte plaats genomen zijn."},{"id":"e4","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-1e92b45d5211460577d7ace8","quote":"De Regering kan evenwel de gedeeltelijke afbraak van een beschermde archeologische vindplaats toestaan binnen de perken die noodzakelijk zijn voor de opgravingen die op deze plaats uitgevoerd dienen te worden."},{"id":"e5","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-b8724f9e278cf9af9395e316","quote":"De erfdienstbaarheden die ontstaan uit wets- of verordeningsbepalingen inzake de wegen- en bouwpolitie zijn niet van toepassing op de goederen van het beschermde onroerende erfgoed indien zij maatregelen ten gevolge kunnen hebben die verboden zijn uit hoofde van artikel 232."},{"id":"e6","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-1e92b45d5211460577d7ace8","quote":"2� een dergelijk goed te gebruiken of het gebruik ervan zodanig te wijzigen dat het zijn waarde verliest volgens de maatstaven bepaald in artikel 206, 1�;"},{"id":"e7","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-1e92b45d5211460577d7ace8","quote":"(1)<ORD 2009-05-14/09, art. 109, 005; Inwerkingtreding : 01-01-2010>"}],"actor":{"text":"Anyone, including owners and contractors working on a protected monument, ensemble, landscape or archaeological site in the Brussels-Capital Region.","evidenceIds":["e1"]},"action":{"text":"Must not demolish (partly or fully) protected heritage, use it or change its use so that it loses its value, work on it without respecting special conservation conditions, or move it.","evidenceIds":["e1","e2","e3","e6"]},"conditions":[{"text":"The property belongs to protected immovable heritage (beschermd onroerend erfgoed).","evidenceIds":["e1"]},{"text":"Easements arising from road- and building-police rules do not apply to protected goods where they could lead to measures prohibited by art. 232.","evidenceIds":["e5"]}],"exceptions":[{"text":"Moving is allowed only where material preservation absolutely requires it and guarantees for dismantling, transfer and reconstruction are in place.","evidenceIds":["e3"]},{"text":"The Government may allow partial demolition of a protected archaeological site as far as needed for excavations.","evidenceIds":["e4"]}],"limitations":["Archived Justel consolidated text of the Brussels Planning Code (BWRO/CoBAT) of 9 April 2004, text updated to 27 October 2026 (SHA-256 35ad18cc…). The Justel copy replaces accented characters with a placeholder character, which the quotations keep; check them against the authentic text. Whether the article is unchanged on 9 December 2026 was not verified.","Art. 233 adds that road- and building-police easements do not apply to protected goods where they would lead to measures prohibited by art. 232; art. 300, 5°, a) makes works contrary to art. 232 an offence (passage p-3d1af81072f7a12b6fe5693c), also for goods subject to a pending listing or protection procedure from the date set under art. 219 or 236.","Whether a property is protected must be checked in the official heritage register; the quoted text does not say how a contractor learns this beyond the owner's notification duties (see the proposition on arts. 210, 212, 223 and 229).","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2010-01-01","evidenceIds":["e7"],"note":"Start that Justel shows for the last paragraph of Art. 232 of the Brussels Planning Code (CoBAT/BWRO), added by the ordinance of 14 May 2009 (partial demolition of an archaeological site for excavations): the latest start among the parts the record states. The prohibitions themselves carry no marker and are older."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b2c970c1-7804-4d19-a7c2-2bb7b87ce335

- inputSha256: `75c452b1a0a04751f00ce74c80b0ee6762a6958a2dda44a4f0d72ed3ba23dde9`
- dependencyDigests: `{}`
- passages: brussels-planning-code-cobat-2004/p-8a756be5d69807e06d93d6ae (context), brussels-planning-code-cobat-2004/p-7189edd1c71d96e5fd760930 (cited), brussels-planning-code-cobat-2004/p-371f92e2ff434ace082234ce (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b2c970c1-7804-4d19-a7c2-2bb7b87ce335","kind":"deadline","title":"Brussels Planning Code art. 191: the permitting authority may impose conditions that require changes to the application; the decision period is suspended from its request, the applicant has six months to submit the amended application (failing which the authority may decide on the unamended one), and changes that go beyond minor ones lead to new inquiry steps or, at Government level, to refusal and a new application","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-7189edd1c71d96e5fd760930","quote":"De vergunnende overheid kan voorwaarden opleggen die wijzigingen aan de vergunningsaanvraag impliceren."},{"id":"e2","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-7189edd1c71d96e5fd760930","quote":"De termijn waarbinnen de vergunnende overheid haar beslissing moet meedelen overeenkomstig artikel 156, 178, 178/2 of 188/3, wordt opgeschort vanaf de verzending, door de overheid aan de aanvrager, van het verzoek om de vergunningsaanvraag te wjzigen."},{"id":"e3","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-7189edd1c71d96e5fd760930","quote":"De aanvrager stelt de vergunnende overheid in kennis van de gewijzigde aanvraag, binnen de zes maanden gerekend vanaf de verzending van het in � 1, tweede lid bedoelde verzoek. Bij ontstentenis, mag de vergunnende overheid een beslissing nemen over de aanvraag in haar ongewijzigde vorm."},{"id":"e4","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-7189edd1c71d96e5fd760930","quote":"In afwijking van de voorgaande paragrafen, wanneer de Regering de aanvrager wenst te verzoeken om in de vergunningsaanvraag wijzigingen aan te brengen die niet voldoen aan de in � 4 bedoelde voorwaarden, weigert zij de vergunning en verzoekt ze de aanvrager om een nieuwe vergunningsaanvraag in te dienen bij de in eerste instantie bevoegde vergunnende overheid."},{"id":"e5","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-7189edd1c71d96e5fd760930","quote":"Wanneer de wijzigingen geen invloed hebben op het voorwerp van het project, van bijkomstig belang zijn en bedoeld zijn om tegemoet te komen aan de bezwaren die het oorspronkelijk project opriep, of wanneer ze de afwijkingen van het oorspronkelijk project bedoeld in artikel 126 � 11 uit de aanvraag willen schrappen, dan neemt de vergunnende overheid een beslissing over de gewijzigde aanvraag, zonder dat deze opnieuw moet worden onderworpen aan de reeds uitgevoerde onderzoekshandelingen."},{"id":"e6","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-7189edd1c71d96e5fd760930","quote":"Wanneer de wijzigingen die in het project werden aangebracht op initiatief van het college van burgemeester en schepenen of de gemachtigde ambtenaar niet voldoen aan de in � 4 bedoelde voorwaarden, dan wordt de gewijzigde aanvraag opnieuw onderworpen aan onderzoekshandelingen die de vergunnende overheid bepaalt."},{"id":"e7","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-7189edd1c71d96e5fd760930","quote":"(1)<ORD 2017-11-30/19, art. 168, 025; Inwerkingtreding : 01-09-2019>"}],"actor":{"text":"Permitting authority; permit applicant.","evidenceIds":["e1","e3"]},"action":{"text":"The authority may impose conditions implying changes to the application; the applicant submits the amended application.","evidenceIds":["e1","e3"]},"conditions":[{"text":"§ 4: where the changes do not affect the object of the project, are of minor importance and answer the objections raised, or remove derogations under art. 126 § 11, the authority decides on the amended application without repeating the inquiry steps already carried out.","evidenceIds":["e5"]},{"text":"§ 5: where changes made at the initiative of the college or the delegated official do not meet the § 4 conditions, the amended application goes again through the inquiry steps the authority determines.","evidenceIds":["e6"]}],"exceptions":[{"text":"If the Government wants changes that are not minor (§ 4 conditions), it refuses the permit and invites a new application to the authority competent at first instance.","evidenceIds":["e4"]}],"timing":[{"text":"The decision period is suspended from the authority's request to amend.","evidenceIds":["e2"]},{"text":"Six months from that request to submit the amended application; otherwise the authority may decide on the application as it stands.","evidenceIds":["e3"]}],"limitations":["Archived Justel consolidation of the Brussels Planning Code (BWRO/CoBAT, ordinance of 9 April 2004) in Dutch, SHA-256 35ad18cc…, text updated to 27 October 2026; the passages carry no version ID. Whether the quoted wording is still in force on 9 December 2026, later amendments and the equally authentic French text were not verified.","Completeness check within 30 days and lapse if missing documents are not supplied within six months (§ 3, read). Not applicable to solar and heat-pump applications under art. 197/21 (separate proposition).","The extractor renders the paragraph and degree signs (§, °) and some accented letters as U+FFFD; the quotes keep the extracted characters. Check the original before relying on the exact wording.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-09-01","evidenceIds":["e7"],"note":"Start that Justel shows for Art. 191 of the Brussels Planning Code (CoBAT/BWRO) as changed by the ordinance of 30 November 2017. An earlier wording may have applied before. The transitional rules of that ordinance are not archived, so the position of applications and permits pending on that date is not verified."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-bab03e64-b5f4-4431-b2f2-97666a04b421

- inputSha256: `a7f9c6b9d8143bcc3c8ee009ceef0e8c2fde2ab4871ea7708ee813d63c59201f`
- dependencyDigests: `{}`
- passages: brussels-planning-code-cobat-2004/p-1981bd5950ac40bdf5fd05dd (context), brussels-planning-code-cobat-2004/p-055b33bd8ce6ffc0df4cf4c8 (cited), brussels-planning-code-cobat-2004/p-a51994d0af8062373c35767f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-bab03e64-b5f4-4431-b2f2-97666a04b421","kind":"obligation","title":"Brussels Planning Code art. 176/1: for a mixed project needing both an urban planning permit and an environmental permit for a class 1A or 1B installation, both applications must be filed simultaneously with the delegated official, the urban planning file is incomplete without the environmental application, both undergo joint publicity and opinions, and the decision period runs only from the last acknowledgement of a complete file","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-055b33bd8ce6ffc0df4cf4c8","quote":"In het geval van een gemengd project, met name een project dat op het ogenblik van zijn indiening zowel een milieuvergunning met betrekking tot de installatie van klasse 1 A of 1 B als een stedenbouwkundige vergunning vereist :"},{"id":"e2","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-055b33bd8ce6ffc0df4cf4c8","quote":"moeten de aanvragen om stedenbouwkundig attest of om stedenbouwkundige vergunning [1 en om milieu-attest of milieuvergunning]1 gelijktijdig [1 bij de gemachtigde ambtenaar]1 worden ingediend"},{"id":"e3","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-055b33bd8ce6ffc0df4cf4c8","quote":"is het dossier van de aanvraag om stedenbouwkundig attest of om stedenbouwkundige vergunning onvolledig bij gebrek aan indiening van de overeenkomstige aanvraag om milieuattest of milieuvergunning, vereist door de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen;"},{"id":"e4","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-055b33bd8ce6ffc0df4cf4c8","quote":"De termijn voor de aflevering van de vergunning [1 of van het stedenbouwkundig attest]1, begint pas te lopen vanaf de datum van afgifte van het laatste ontvangstbewijs [1 van het volledige dossier]1 of de datum waarop dat ontvangstbewijs afgegeven had moeten zijn krachtens de vigerende regels van dit Wetboek of van de ordonnantie van 5 juni 1997 houdende de milieuvergunningen."},{"id":"e5","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-055b33bd8ce6ffc0df4cf4c8","quote":"de aanvragen tot verlenging van de uitvoeringstermijn van de stedenbouwkundige vergunning en van de milieuvergunning, worden ingediend bij de gemachtigde ambtenaar."},{"id":"e6","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-055b33bd8ce6ffc0df4cf4c8","quote":"elk van de in artikel 177, � 2 bedoelde besturen en instanties die worden geraadpleegd in het kader van de beide aanvragen, brengt een gezamenlijk advies uit over de beide aanvragen;"},{"id":"e7","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-055b33bd8ce6ffc0df4cf4c8","quote":"de aanvragen om stedenbouwkundige vergunning of stedenbouwkundig attest [1 en milieuvergunning of milieu-attest ]1 worden gezamenlijk onderworpen aan de speciale regelen van openbaarmaking"},{"id":"e8","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-055b33bd8ce6ffc0df4cf4c8","quote":"(1)<Ingevoegd bij ORD 2017-11-30/19, art. 104,2�, 025; Inwerkingtreding : 01-09-2019>"}],"actor":{"text":"Applicant for a mixed project (urban planning permit plus environmental permit for a class 1A or 1B installation).","evidenceIds":["e1"]},"action":{"text":"Must file the urban planning and environmental applications simultaneously with the delegated official; extension requests for both permits also go to the delegated official.","evidenceIds":["e2","e5"]},"conditions":[{"text":"The urban planning application is incomplete without the corresponding environmental application required by the ordinance of 5 June 1997.","evidenceIds":["e3"]},{"text":"The bodies consulted on both applications give one joint opinion, and both applications go jointly through the special publicity measures as soon as these apply to at least one of them.","evidenceIds":["e6","e7"]}],"timing":[{"text":"The decision period starts only from the last acknowledgement of a complete file (or the date it should have been issued).","evidenceIds":["e4"]}],"limitations":["Archived Justel consolidation of the Brussels Planning Code (BWRO/CoBAT, ordinance of 9 April 2004) in Dutch, SHA-256 35ad18cc…, text updated to 27 October 2026; the passages carry no version ID. Whether the quoted wording is still in force on 9 December 2026, later amendments and the equally authentic French text were not verified.","Also in the article, read, not quoted: one fire service opinion and one impact report or study for both applications (5°), simultaneous examination by the authorities (6°), and automatic suspension of the urban planning decision period while the environmental permit period is suspended (9°).","Class 1A/1B classification is in the environmental permit legislation, not read here. Art. 101 § 7 (suspension until a final environmental permit, nullity on final refusal) is in a separate proposition.","Relevant to contractors mainly for site installations or buildings that include classified installations; whether a site installation is class 1A or 1B was not verified.","The extractor renders the paragraph and degree signs (§, °) and some accented letters as U+FFFD; the quotes keep the extracted characters. Check the original before relying on the exact wording.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-09-01","evidenceIds":["e8"],"note":"Start that Justel shows for Art. 176/1 of the Brussels Planning Code (CoBAT/BWRO) inserted by the ordinance of 30 November 2017. The transitional rules of that ordinance are not archived, so the position of applications and permits pending on that date is not verified."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-bd08bdf2-a975-4112-9314-e78c2afed52d

- inputSha256: `a84360212da9d24fe3b861b90286bcfc04b5cc04e21e3a01e05d3961258c2637`
- dependencyDigests: `{}`
- passages: brussels-planning-code-cobat-2004/p-8c0fe34c6958923cd04a73ba (context), brussels-planning-code-cobat-2004/p-3a365ef4ac7f17a633c48b3c (cited), brussels-planning-code-cobat-2004/p-36da89fedce9b53a4fb49a0e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-bd08bdf2-a975-4112-9314-e78c2afed52d","kind":"exception","title":"Brussels Planning Code art. 116/2: where soil remediation must be carried out before the works authorised by a subdivision permit issued under art. 105/1, the permit and its lapse period are suspended by operation of law until Brussels Environment has found the prior remediation properly carried out","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-3a365ef4ac7f17a633c48b3c","quote":"Indien handelingen of werken voor bodemsanering moeten worden uitgevoerd voor de uitvoering van de handelingen en werken vergund door de verkavelingsvergunning met toepassing van artikel 105/1, worden de vergunning en haar vervaltermijn van rechtswege geschorst tot het Brussels Instituut voor Milieubeheer heeft vastgesteld dat deze voorafgaande handelingen of werken naar behoren werden uitgevoerd."},{"id":"e2","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-3a365ef4ac7f17a633c48b3c","quote":"(1)<Ingevoegd bij ORD 2017-11-30/19, art. 95, 025; Inwerkingtreding : 01-09-2019>"}],"actor":{"text":"Holder of a subdivision permit (verkavelingsvergunning) issued under art. 105/1.","evidenceIds":["e1"]},"action":{"text":"The permit and its lapse period are suspended by law until Brussels Environment finds the remediation properly done.","evidenceIds":["e1"]},"conditions":[{"text":"Soil remediation acts or works must be carried out before the works authorised by the subdivision permit.","evidenceIds":["e1"]}],"limitations":["Archived Justel consolidation of the Brussels Planning Code (BWRO/CoBAT, ordinance of 9 April 2004) in Dutch, SHA-256 35ad18cc…, text updated to 27 October 2026; the passages carry no version ID. Whether the quoted wording is still in force on 9 December 2026, later amendments and the equally authentic French text were not verified.","Art. 105/1 (p-0d21f68a9fc8cd4ba7376167, read): a subdivision permit granted on an application filed after 1 January 2019 counts as an urban planning permit for the acts and works on the traffic roads; those are the works meant here. The same rule for urban planning permits is in art. 101 § 5 (separate proposition lk-20f7ec38). Inserted by the ordinance of 30 November 2017 (in force 1 September 2019).","The extractor renders the paragraph and degree signs (§, °) and some accented letters as U+FFFD; the quotes keep the extracted characters. Check the original before relying on the exact wording.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-09-01","evidenceIds":["e2"],"note":"Start that Justel shows for Art. 116/2 of the Brussels Planning Code (CoBAT/BWRO) inserted by the ordinance of 30 November 2017. The transitional rules of that ordinance are not archived, so the position of applications and permits pending on that date is not verified."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c1b779b8-8bc2-41a0-859b-4d054b46736c

- inputSha256: `264e5cf06bd23357be12699a90c85ffb7485440afa5be4ae4bdf01583ad3185b`
- dependencyDigests: `{}`
- passages: brussels-planning-code-cobat-2004/p-6dd4f68b464701299c775730 (context), brussels-planning-code-cobat-2004/p-8e907d820578e7b925178f6c (cited), brussels-planning-code-cobat-2004/p-5a66bcf47dd4333ca4a8ed9a (context), brussels-planning-code-cobat-2004/p-055b33bd8ce6ffc0df4cf4c8 (context), brussels-planning-code-cobat-2004/p-a51994d0af8062373c35767f (cited), brussels-planning-code-cobat-2004/p-d4763ce615c6465e17ca8d00 (context), brussels-planning-code-cobat-2004/p-924759a41fc0c37660bf7eab (context), brussels-planning-code-cobat-2004/p-2d53381212edcff5113b3b4d (cited), brussels-planning-code-cobat-2004/p-db949777b8ed824b76538354 (context), brussels-planning-code-cobat-2004/p-1eb7a260d242e6b55bb152d8 (context), brussels-planning-code-cobat-2004/p-854df7ed0e3b3575aea4aa98 (cited), brussels-planning-code-cobat-2004/p-45e60a4412e27931ff99b63a (context), brussels-planning-code-cobat-2004/p-e89b27fae240e9dcd9310bea (cited), brussels-planning-code-cobat-2004/p-12a635bc01d1ed120578f764 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c1b779b8-8bc2-41a0-859b-4d054b46736c","kind":"obligation","title":"Brussels Planning Code arts. 126 §§ 2-3 and 177 §§ 2-3: the Fire and Emergency Medical Assistance Service (SIAMU/DBDMH) must be consulted on every urban planning permit application, whether handled by the municipality or the delegated official, subject to the Government's exemption list (§ 4) and, from 20 August 2026, except for applications concerning only solar installations of 100 kW or less, only non-geothermal heat pumps under 50 MW, or both (art. 197/21, fourth paragraph); where it must be consulted, no permit may be issued without its opinion; for complex projects the opinion period may be 60 days and late opinions extend the decision period","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-8e907d820578e7b925178f6c","quote":"de Dienst Brandbestrijding en Dringende Medische Hulp, in alle gevallen;"},{"id":"e2","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-8e907d820578e7b925178f6c","quote":"In afwijking van het eerste lid, kan de vergunning niet worden afgegeven zonder het advies van de Dienst voor Brandbestrijding en Dringende Medische Hulp. In dit verband :\n- bepaalt de Regering in welke gevallen, vanwege de graad van complexiteit van het project op het vlak van brandpreventie, de termijn waarbinnen het advies moet worden verzonden zestig dagen bedraagt;\n- wordt de procedure, wanneer het advies niet wordt verstuurd binnen de toepasbare termijn, voortgezet en wordt de termijn waarbinnen de vergunnende overheid zich moet uitspreken over de aanvraag verlengd met het aantal dagen vertraging dat de Dienst voor Brandbestrijding en Dringende Medische Hulp heeft opgelopen bij het verzenden van haar advies."},{"id":"e3","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-a51994d0af8062373c35767f","quote":"de Dienst voor Brandbestrijding en Dringende Medische Hulp in alle gevallen;"},{"id":"e4","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-a51994d0af8062373c35767f","quote":"kan de vergunning niet worden uitgereikt zonder het advies van de Dienst voor Brandbestrijding en Dringende Medische Hulp. In dit verband :\n- bepaalt de Regering in welke gevallen, vanwege de graad van complexiteit van het project op het vlak van brandpreventie, de termijn waarbinnen het advies moet worden verzonden, zestig dagen bedraagt;\n- wordt de procedure, wanneer het advies niet wordt verzonden binnen de toepasselijke termijn, voortgezet en wordt de termijn waarbinnen de vergunnende overheid zich moet uitspreken over de aanvraag, verlengd met het aantal dagen vertraging die de Dienst voor Brandbestrijding en Dringende Medische Hulp heeft opgelopen bij het verzenden van zijn advies;"},{"id":"e5","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-8e907d820578e7b925178f6c","quote":"Nadat ze het advies van de betrokken besturen en instellingen heeft ingewonnen, kan de Regering de lijst vaststellen van de handelingen en werken die, wegens hun geringe omvang, of omdat ze niet relevant zijn voor de in beschouwing genomen handelingen en werken, volledig of gedeeltelijk vrijgesteld worden van het in toepassing van dit artikel vereiste advies van besturen of instellingen."},{"id":"e6","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-2d53381212edcff5113b3b4d","quote":"In afwijking van de artikelen 126, � 11, 177, � 2, 207 � 3 en 237 � 1, wordt de aanvraag, voor de in artikel 197/19, 1� tot en met 3� bedoelde aanvragen, niet voorgelegd aan de besturen en adviesinstanties of, in voorkomend geval, aan de speciale regelen van openbaarmaking bedoeld in artikel 188/7.]1"},{"id":"e7","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-854df7ed0e3b3575aea4aa98","quote":"De bepalingen van hoofdstuk IIIter zijn van toepassing op aanvragen tot stedenbouwkundige vergunning:"},{"id":"e8","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-854df7ed0e3b3575aea4aa98","quote":"1� die uitsluitend betrekking hebben op handelingen en werken voor de plaatsing van voorzieningen voor zonne-energie met een vermogen van 100kW of minder, inclusief voor zelfverbruikers van hernieuwbare energie en hernieuwbare energiegemeenschappen;"},{"id":"e9","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-854df7ed0e3b3575aea4aa98","quote":"2� die uitsluitend betrekking hebben op handelingen en werken voor de plaatsing van niet-geothermische warmtepompen van minder dan 50MW;"},{"id":"e10","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-854df7ed0e3b3575aea4aa98","quote":"3� die betrekking hebben op een combinatie van de handelingen en werken bedoeld onder 1� en 2� ;"},{"id":"e11","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-2d53381212edcff5113b3b4d","quote":"(1)<Ingevoegd bij BESL 2026-07-09/28, art. 5, 032; Inwerkingtreding : 20-08-2026>"},{"id":"e12","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-e89b27fae240e9dcd9310bea","quote":"6� wanneer zij uitsluitend betrekking heeft op de plaatsing van voorzieningen voor zonne-energie met een vermogen van 100kW of minder of een warmtepomp, zoals bedoeld in hoofdstuk IIIter van Titel IV.]2"}],"actor":{"text":"College of mayor and aldermen or delegated official handling an urban planning permit application; applicant (owner, developer or contractor).","evidenceIds":["e1","e3"]},"action":{"text":"Must consult the fire service on the application and may not issue the permit without its opinion.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Applies in all cases, subject to the Government's list of minor works exempted wholly or partly from consultation (§ 4).","evidenceIds":["e1","e3","e5"]}],"exceptions":[{"text":"From 20 August 2026, in derogation from arts. 126 § 11 and 177 § 2 (and arts. 207 § 3 and 237 § 1), applications covered by art. 197/19, 1° to 3° (exclusively solar installations of 100 kW or less, exclusively non-geothermal heat pumps under 50 MW, or a combination of both) are not submitted to the administrations and advisory bodies, so the fire service is not consulted on them (record lk-8926333a-3849-4fe7-86d8-51a9458ed729). Such applications are decided by the delegated official (art. 123/2 § 1, 6°). Applications solely for geothermal heat pumps (art. 197/19, 4°) are not covered and follow this rule.","evidenceIds":["e6","e7","e8","e9","e10","e11","e12"]}],"timing":[{"text":"Other bodies' opinions are disregarded after 30 days, but the fire service opinion is always needed; the Government sets the cases where its period is 60 days, and a late opinion extends the authority's decision period by the days of delay.","evidenceIds":["e2","e4"]}],"limitations":["Archived Justel consolidation of the Brussels Planning Code (BWRO/CoBAT, ordinance of 9 April 2004) in Dutch, SHA-256 35ad18cc…, text updated to 27 October 2026; the passages carry no version ID. Whether the quoted wording is still in force on 16 December 2026, later amendments and the equally authentic French text (not archived) were not verified.","Art. 193 (separate proposition) then requires compliance with the fire service conditions and a control visit before use. The government decree listing exempt works and 60-day cases was not read.","Other compulsory consultations in the same paragraphs (Brussels Environment for Seveso areas, Natura 2000 assessments and watercourses; for the delegated official also the Royal Commission for Monuments and Sites and Brussels Mobility) were read; the Brussels Mobility consultation is record lk-cfe26579-a09c-42a8-9621-a45ddd3f75b3.","The two parallel provisions (art. 126 for the municipal procedure, art. 177 for the delegated official) are kept in one record because their wording on the fire service is identical; each is independently amendable and must be re-checked separately on any amendment.","LR5 improvement 2026-12-16: both blind Opus initial reviews (run-lr5-opus-w21-97ea-a and -b, package lp-97ea8894074056870669813f) found the absolute 'every application' and 'no permit without its opinion' wording wrong for chapter IIIter applications since 20 August 2026; added the art. 197/21, fourth paragraph, exception with the art. 197/19 § 1 scope and the art. 123/2 § 1, 6° competence, and qualified the title. Quotations re-checked against the archived text.","The extractor renders the paragraph and degree signs (§, °) and some accented letters as U+FFFD; the quotes keep the extracted characters. Check the original before relying on the exact wording.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-08-20","evidenceIds":["e11"],"note":"Latest start among the parts the record states: the exception of Art. 197/21, fourth paragraph, of the Brussels Planning Code (CoBAT/BWRO), inserted by the Government decree of 9 July 2026. The main duty to consult the fire service in Arts. 126 and 177 applied without that exception from 1 September 2019."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d22378bb-cc9b-4783-9e04-b51919e8763d

- inputSha256: `1f7a91f8305bd4c81585d8965b23c2158fc243bc6e8e19eef29e169a1895316f`
- dependencyDigests: `{}`
- passages: brussels-planning-code-cobat-2004/p-76f59b1277de55795b53cbb9 (context), brussels-planning-code-cobat-2004/p-eea72aef133e190c47573fc7 (cited), brussels-planning-code-cobat-2004/p-5ff89f29eaa1adf0fb208f5f (context), brussels-planning-code-cobat-2004/p-d6b0a1409dc6339dd6fad51e (context), brussels-planning-code-cobat-2004/p-8e046f08c9b193c525444bec (cited), brussels-planning-code-cobat-2004/p-4a5ba7c3adb3bda19244ad5a (context), brussels-planning-code-cobat-2004/p-f155e2b972acac8cbb4fc2ae (context), brussels-planning-code-cobat-2004/p-3d1af81072f7a12b6fe5693c (cited), brussels-planning-code-cobat-2004/p-f48f3c2f1b6257a58dd0d3fe (cited), brussels-planning-code-cobat-2004/p-9be592589690f944d17368e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d22378bb-cc9b-4783-9e04-b51919e8763d","kind":"obligation","title":"Brussels CoBAT art. 246 § 1, first paragraph: whoever discovers archaeological goods (other than through excavations or surveys) reports the discovery within three days to the owner of the archaeological site and to the Region and, for a discovery made while a planning or subdivision permit is being carried out, also to the permit holder; failing to make the declaration is an offence (art. 300, 11°)","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-eea72aef133e190c47573fc7","quote":"Elke ontdekking van archeologische goederen moet binnen de drie dagen door de vinder aan de eigenaar van de archeologische vindplaats en aan het Gewest worden medegedeeld en, in het geval van een ontdekking naar aanleiding van de tenuitvoerlegging van een stedenbouwkundige vergunning of van een verkavelingsvergunning, aan de houder van deze vergunning."},{"id":"e2","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-8e046f08c9b193c525444bec","quote":"alle overblijfselen, voorwerpen en andere sporen van de mens, van zijn activiteiten of van zijn natuurlijke habitat, die een getuige zijn van vervlogen tijden of beschavingen"},{"id":"e3","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-8e046f08c9b193c525444bec","quote":"het blootleggen van archeologische goederen op een andere manier dan via opgravingen of peilingen."},{"id":"e4","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-3d1af81072f7a12b6fe5693c","quote":"11� [2 wanneer de ontdekker de in artikel 246 bedoelde aangifte vergeet te doen;]2"},{"id":"e5","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-f48f3c2f1b6257a58dd0d3fe","quote":"(2)<ORD 2009-05-14/09, art. 113, 005; Inwerkingtreding : 01-01-2010>"}],"actor":{"text":"The finder (vinder/ontdekker) of archaeological goods; on a building site this can be the contractor or its workers, but the text does not say which person counts as the finder.","evidenceIds":["e1","e4"]},"action":{"text":"Reports the discovery within three days to the owner of the archaeological site and to the Region and, for a discovery during the execution of a planning or subdivision permit, also to the permit holder. Failing to make the declaration is an offence (art. 300, 11°).","evidenceIds":["e1","e4"]},"conditions":[{"text":"A discovery means uncovering archaeological goods other than by excavations or surveys (art. 206, 9°); archaeological goods are remains, objects and other traces of humans, their activities or natural habitat bearing witness to past times or civilisations, for which archaeological methods are a main source of information (art. 206, 5°).","evidenceIds":["e2","e3"]},{"text":"The report to the permit holder is required only for a discovery made in the course of executing a planning or subdivision permit.","evidenceIds":["e1"]}],"timing":[{"text":"Within three days of the discovery.","evidenceIds":["e1"]}],"quantities":[{"text":"Three days.","evidenceIds":["e1"]}],"limitations":["Archived Justel Dutch consolidation of the Brussels Planning Code (BWRO/CoBAT) of 9 April 2004, text updated to 27 October 2026 (SHA-256 35ad18cc…); the passages carry no version ID. The equally authentic French text and any amendment after 27 October 2026 were not checked. The extraction renders the section and degree signs and some accented letters as U+FFFD, so quotes stop before those characters or keep them as extracted.","Art. 246 § 1, first paragraph, carries no amendment marker in the archived consolidation; the 2017 amendment (ORD 2017-11-30/19, art. 203, in force 1 September 2019) changed the preservation period in the second paragraph. Whether the three days are calendar days follows the Code's general rules on time limits, which were not read for this record.","Failing to make the declaration is an offence (art. 300, 11°); the penalties (art. 306 and following, administrative fines arts. 313/1 and following) are not restated here. The form or channel of the report to the Region is not set by the article and stays unknown; any Region web form is guidance.","The preservation and access period after the declaration is record lk-c20d0686-24cb-421b-9c76-8a520382fdf7; the notifications after a Government extension are record lk-f917b531-6442-4c6f-a007-c8a25908ba22; the suspension and lapse of the permit are record lk-e89f4232-c7f8-4d2d-b328-593159a9bf43.","Whether the Brussels heritage provisions of title V have been moved into a separate heritage code after 27 October 2026 was not verified.","LR5 improvement 2026-12-16 (run-lr5-opus-w21-ea76-imp): split from the compound record lk-665cc7d6-cf86-4002-9656-25239d64fd12, which blind Opus initial reviews run-lr5-opus-w21-ea76-a and -b (package lp-ea76e0c1ad36a6848c4183c8) found joined the finder's report, the preservation period, the extension notifications and the permit suspension; this successor states the finder's three-day report, with the art. 206 definitions quoted and the art. 300, 11° offence moved from the conditions to the limitations (finding f2 of review b). Quotations re-read in p-eea72aef133e190c47573fc7, p-8e046f08c9b193c525444bec and p-3d1af81072f7a12b6fe5693c.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2010-01-01","evidenceIds":["e5"],"note":"Art. 246 § 1, first paragraph itself carries no amendment marker on the quoted text and is older; the date is the latest start among the parts the record states: the offence of Art. 300, 11° of the Brussels Planning Code (CoBAT/BWRO), changed by the ordinance of 14 May 2009 from 1 January 2010."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-665cc7d6-cf86-4002-9656-25239d64fd12","evidenceIds":["e1"],"note":"Atomic successor: art. 246 § 1, first paragraph (finder's three-day report), with art. 300, 11°."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### brussels-planning-code-cobat-2004 p-9a127ffc2c3f8cccb4f37750 (context by lk-0ab0bfaa-9cee-40e7-86a7-0d0755f808f0)

```text
Art. 99.[3 ...]3
----------
(3)<ORD 2017-11-30/19, art. 79, 025; Inwerkingtreding : 01-09-2019>
[1 Onderafdeling II.]1 - Stedenbouwkundige lasten.
----------
(1)<ORD 2017-11-30/19, art. 77, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004 p-807e344ad02216a8642008e7 (cited by lk-0ab0bfaa-9cee-40e7-86a7-0d0755f808f0)

```text
Art. 100.� 1. Het college van burgemeester en schepenen, de gemachtigde ambtenaar [1...]1 en de Regering kunnen, in naleving van het evenredigheidsbeginsel, aan de afgifte van de vergunningen lasten verbinden die zij aan de aanvrager menen te moeten opleggen. Deze lasten bevatten onder meer, buiten de nodige financi�le waarborgen voor de uitvoering ervan, de kosteloze verwezenlijking, verbouwing of renovatie van wegen, groene ruimten, openbare gebouwen, nutsvoorzieningen en woongebouwen.
Zij kunnen bovendien de afgifte van de vergunning doen afhangen van een verklaring, waarbij de aanvrager zich ertoe verbindt, wanneer de werken zijn begonnen, aan de gemeente kosteloos, vrij en onbelast en zonder kosten voor haar, de eigendom over te dragen van openbare wegen, openbare groene ruimten, openbare gebouwen, openbare nutsvoorzieningen, en woonblokken evenals de gronden waarop deze worden of zullen worden aangelegd.
Zij kunnen, in de plaats van of als aanvulling op de uitvoering van de hogerop vermelde lasten en met inachtneming van het evenredigheidsbeginsel, de afgifte van de vergunning afhankelijk maken van een storting van een geldsom tot financiering van handelingen en werken die zij bepalen en die de verwezenlijking, de verbouwing en de renovatie van wegen, groene ruimten, openbare gebouwen, nutsvoorzieningen of woningen tot doel heeft.
De lasten worden vermeld in de stedebouwkundige vergunning.
[4 [5 ...]5 Het college van burgemeester en schepenen over de bestemming van het in het derde lid bedoelde bedrag [5 kan voorstellen doen]5. [5 Dat voorstel]5 wordt opgesteld in het kader van het in [5 artikel 177, � 2, eerste lid, 5�]5, bedoeld voorafgaand advies.]4
� 2. [2 De Regering kan de financi�le waarborgen vaststellen die opgelegd worden om de uitvoering van de stedenbouwkundige lasten te garanderen, het bedrag ervan en de regels betreffende hun samenstelling en vrijmaking, alsook wat er met de lasten gebeurt in het geval dat de vergunning wordt overgedragen, de garanties waarvoor de partij die de vergunning overdraagt borg blijft staan ten aanzien van de vergunnende overheid en de gevallen waarin de garanties van rechtswege toekomen aan de vergunnende overheid. De Regering kan voorts, in naleving van artikel 101, de termijnen bepalen waarbinnen de lasten gerealiseerd moeten worden, evenals de regels met betrekking tot die realisatie.]2
[5 Indien stedenbouwkundige lasten worden opgelegd bij de afgifte van een volledig of gedeeltelijk onuitgevoerde verkavelings- of stedenbouwkundige vergunning, bepaalt de Regering hoe en binnen welke termijn deze lasten in aanmerking worden genomen voor de berekening van de stedenbouwkundige lasten die verschuldigd zijn op eenzelfde gebouw bij de afgifte van latere stedenbouwkundige vergunningen.]5
� 3. [3 De Regering kan, in de volgorde van voorkeur die zij bepaalt, de aard vaststellen van de lasten die opgelegd worden, ongeacht of zij verplicht of facultatief zijn. Zij kan ook beslissen in welke omstandigheden er verplicht lasten opgelegd moeten worden en de waarde bepalen van de lasten welke in die omstandigheden opgelegd dienen te worden. De Regering kan tevens bepalen in welke omstandigheden er uitsluiting van oplegging geldt voor zowel verplichte als facultatieve stedenbouwkundige lasten of wanneer het bedrag ervan verminderd wordt.]3
In overeenstemming met het voorafgaande lid, kan de gemeenteraad, door middel van een bijzonder bestemmingsplan of een gemeentelijke verordening, hetzij de waarde van de verplichte stedenbouwkundige lasten bedoeld in het voorgaande lid verhogen, hetzij andere omstandigheden bepalen waaronder het opleggen van stedenbouwkundige lasten verplicht is en hun waarde vastleggen.
Binnen de perimeters en in de omstandigheden waaronder de gemeenteraad gebruik heeft gemaakt van de mogelijkheden beschreven in het voorafgaande lid, kunnen het college van burgemeester en schepenen, de gemachtigde ambtenaar [1 ...]1 en de Regering geen stedenbouwkundige lasten opleggen die van een andere omvang zijn dan die voorzien door de gemeenteraad.
� 4. Er wordt een voor het publiek toegankelijk en door het bestuur beheerd register van de stedenbouwkundige lasten opgericht.
De Regering kan de vorm, de inhoud en de totstandkomingsprocedure van dit register bepalen. (218)
----------
(1)<ORD 2009-05-14/09, art. 31, 005; Inwerkingtreding : 01-01-2010>
(2)<ORD 2010-05-06/05, art. 4, 006; Inwerkingtreding : 19-05-2010>
(3)<ORD 2010-05-06/05, art. 5, 006; Inwerkingtreding : 19-05-2010>
(4)<ORD 2013-07-26/01, art. 7, 014; Inwerkingtreding : 01-09-2013>
(5)<ORD 2017-11-30/19, art. 80, 025; Inwerkingtreding : 01-09-2019>
[1 Onderafdeling III.]1 - Verval en verlenging.
----------
```

### brussels-planning-code-cobat-2004 p-3409117934461ffb4d492d91 (context by lk-0ab0bfaa-9cee-40e7-86a7-0d0755f808f0, lk-20f7ec38-d913-4036-8706-0a565ddbb74e, lk-794713c5-a289-401b-b5cd-c7f986a1e16f)

```text
(1)<ORD 2017-11-30/19, art. 77, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004 p-391cf8f2881063a500fe91ca (cited by lk-0b356b5a-f289-45c1-b3f6-4d3992e2fcf1, lk-4919c629-82fb-4e6e-81f7-7f4e486ff189)

```text
Art. 188/12. [1 � 1. Voorafgaand aan de indiening van de vergunningsaanvraag kan de ontwerper de vergunningverlenende overheid vragen dat een projectvergadering gehouden wordt.
In dat geval ontvangt de betrokkene binnen de vijftien dagen na de aanvraag een uitnodiging voor deze vergadering.
� 2. Tijdens deze vergadering ontmoet de ontwerper de vertegenwoordiger(s) van de vergunningverlenende overheid.
� 3. De Regering stelt de lijst vast van de instanties die de vergunningverlenende overheid dient uit te nodigen voor de vergadering.
� 4. Op de projectvergadering dienen de grote krachtlijnen van het project besproken te worden, zonder evenwel vooruit te lopen op de beslissing van de vergunningverlenende overheid in het kader van de onderzoeksprocedure van de vergunning. De projectvergadering en de eventuele notulen ervan vormen in geen geval een administratieve beslissing.
� 5. De Regering stelt de regels voor de toepassing van dit artikel vast.]1
----------
(1)<Ingevoegd bij ORD 2017-11-30/19, art. 164, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004 p-1e48134b79cd93fc236b08a8 (cited by lk-0b356b5a-f289-45c1-b3f6-4d3992e2fcf1, lk-4919c629-82fb-4e6e-81f7-7f4e486ff189)

```text
Art. 188/13. [1 � 1. Als contactpunt begeleidt en helpt het bestuur belast met stedenbouw, indien van toepassing, het bestuur belast met monumenten en landschappen, elke aanvrager van een stedenbouwkundige vergunning voor installaties voor hernieuwbare energie gedurende de administratieve procedure voor de aanvraag tot stedenbouwkundige vergunning, met inbegrip van de fasen betreffende de bescherming van het leefmilieu, tot en met het nemen van een of meerdere beslissingen door de bevoegde autoriteiten, verstrekt de aanvrager alle nodige informatie en betrekt indien nodig andere administratieve autoriteiten bij de procedure. De aanvrager dient gedurende de gehele procedure slechts met ��n contactpunt contact te hebben. Het contactpunt zorgt ervoor dat de door de wetgeving bepaalde termijnen voor de procedures tot toekenning van een stedenbouwkundige vergunning worden nageleefd.
� 2. Het contactpunt stelt een gids ter beschikking over de procedures voor stedenbouwkundige vergunningen voor ontwikkelaars van installaties voor hernieuwbare energie, en verstrekt die informatie eveneens online. De gids is met name ook bedoeld voor kleinschalige projecten op het gebied van hernieuwbare energie en projecten die worden gedragen door zelfverbruikers van hernieuwbare energie of hernieuwbare-energiegemeenschappen. De online-informatie vermeldt het contactpunt dat bevoegd is voor de desbetreffende aanvraag. Het contactpunt met betrekking tot aanvragen tot milieuvergunningen wordt eveneens online meegedeeld.]1
----------
(1)<Ingevoegd bij BESL 2026-07-09/28, art. 4, 032; Inwerkingtreding : 20-08-2026>
```

### brussels-planning-code-cobat-2004 p-e5d551b5b76342cd2ffe88ee (context by lk-0b356b5a-f289-45c1-b3f6-4d3992e2fcf1)

```text
Art. 189.[1 De]1 vergunning [1 mag]1 niet worden afgegeven, wanneer gevraagd wordt te bouwen of te herbouwen op het gedeelte van een stuk grond waarvoor een rooilijn geldt of andere dan instandhoudings en onderhoudswerkzaamheden uit te voeren aan een gebouw waarvoor een rooilijn geldt.
In dit geval mag de vergunning niettemin worden afgegeven, als uit de adviezen van de bevoegde instanties blijkt dat de rooilijn ter hoogte van het gebouw niet zal kunnen worden tot stand gebracht v��r ten minste vijf jaar, na de afgifte van de vergunning. In geval van onteigening na het verstrijken van die termijn, wordt bij het bepalen van de vergoeding geen rekening gehouden met de waardevermeerdering die uit de vergunde werken voortvloeit.
De vergunning kan ook worden geweigerd voor het bouwen op een terrein dat, rekening houdend met de plaatselijke toestand, geen toegang heeft tot een voldoende uitgeruste weg. (396)
----------
(1)<ORD 2017-11-30/19, art. 165, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004 p-3fbb203e3288de2a105cc253 (context by lk-14f48186-3d96-4960-8e1f-f030e843d6c8, lk-74ac8214-e3b5-4b52-a928-19a66cf1a2cb)

```text
Art. 244. � 1. De Regering kan verklaren dat het van openbaar nut is een vindplaats te bezetten om tot peilingen of opgravingen over te gaan.
Zij bepaalt de omstandigheden waarin tot deze handelingen kan worden overgegaan, bakent het terrein of de ruimte af die bezet moet worden en bepaalt de datum waarop de operaties zullen starten en de tijd die ze in beslag zullen nemen.
Van het besluit wordt kennisgegeven aan de eigenaar bij een ter post aangetekende brief.
Binnen vijf dagen na ontvangst van de kennisgeving brengt de eigenaar de huurder of de gebruiker van het onroerend goed ervan op de hoogte bij een ter post aangetekende brief. De aan de eigenaar gerichte kennisgeving vermeldt die verplichting.
De door het besluit bedoelde peilingen en opgravingen kunnen door het Gewest ondernomen worden binnen vijftien dagen na de kennisgeving van het besluit aan de betrokken eigenaar.
� 2. Wanneer de peilingen of opgravingen archeologische goederen van uitzonderlijke waarde aan het licht brengen, kan de Regering het van openbaar nut verklaren de duur van de onder � 1 bedoelde termijn te verlengen voor een periode die ze vaststelt en die tegen dezelfde voorwaarden verlengbaar is, om over te gaan tot bijkomende peilingen of opgravingen en/of om de procedure tot inschrijving op de bewaarlijst of tot bescherming van de archeologische vindplaats te starten.
Van het besluit wordt kennis gegeven aan de eigenaar bij een ter post aangetekende brief. Binnen vijf dagen na ontvangst van de kennisgeving geeft de eigenaar hiervan kennis, per aangetekend schrijven, aan de huurder of gebruiker van het onroerend goed. De aan de eigenaar gerichte kennisgeving vermeldt die verplichting.
� 3. Bij het verstrijken van de termijn om de opgravingen en peilingen uit te voeren moet de archeologische vindplaats hersteld worden in de staat waarin zij zich bevond v��r ertoe werd overgegaan, tenzij een procedure tot inschrijving op de bewaarlijst of tot bescherming van de vindplaats geopend werd. (538)
Afdeling III. - De opgravingen en peilingen naar aanleiding van een vergunningsaanvraag.
```

### brussels-planning-code-cobat-2004 p-76f59b1277de55795b53cbb9 (cited by lk-14f48186-3d96-4960-8e1f-f030e843d6c8, lk-74ac8214-e3b5-4b52-a928-19a66cf1a2cb, lk-d22378bb-cc9b-4783-9e04-b51919e8763d)

```text
Art. 245. � 1. De afgifte van een stedenbouwkundige vergunning of van een verkavelingsvergunning kan worden onderworpen aan bijzondere voorwaarden die verbonden zijn aan de bescherming van het archeologisch erfgoed.
� 2. Zij kan eveneens afhankelijk worden gemaakt van de voorwaarde om, voorafgaand aan of gelijktijdig met de tenuitvoerlegging van de vergunning, het Gewest of de gemeente de mogelijkheid te geven opgravingen of peilingen uit te voeren.
De vergunning bepaalt de voorwaarden waarin deze handelingen mogen worden uitgevoerd, bakent het terrein of de ruimte af die bezet moet worden en bepaalt de datum waarop de operaties zullen starten en de tijd die ze in beslag zullen nemen, zonder 21 dagen te overschrijden en, in voorkomend geval, de planning van de volgorde waarin de toegelaten opgravingen of peilingen en de handelingen en werken uitgevoerd moeten worden.
De termijn waarin de peilingen en opgravingen uitgevoerd moeten worden, wordt opgeschort wanneer ze niet haalbaar zijn door overmacht of door de schuld van de houder van de vergunning. Het Gewest of de gemeente geven kennis, aan de houder van de vergunning, op straffe van verval, van de feiten die de opschorting van bovengenoemde termijn rechtvaardigen, binnen een termijn van 5 dagen nadat ze zich hebben voorgedaan.
De aan de toegelaten handelingen en werken voorgeschreven voorafgaande peilingen en opgravingen kunnen ondernomen worden van zodra de vergunning afgegeven is.
� 3. Wanneer de peilingen of opgravingen archeologische goederen van uitzonderlijke waarde aan het licht brengen, kan de Regering het van openbaar nut verklaren de onder � 2 bedoelde verrichtingen te verlengen, voor periode die ze vaststelt en die tegen dezelfde voorwaarden verlengbaar is, om over te gaan tot bijkomende peilingen of opgravingen en/of om de procedure tot inschrijving op de bewaarlijst of tot bescherming van de archeologische vindplaats te starten.
Van het besluit wordt kennisgegeven aan de houder van de vergunning bij een ter post aangetekende brief.
Binnen vijf dagen na ontvangst van de kennisgeving brengt de houder van de vergunning de eigenaar, de huurder of de gebruiker van het onroerend goed evenals elkeen die belast zou zijn geweest met de uitvoering van de door de vergunning bedoelde handelingen en werken ervan op de hoogte bij een ter post aangetekende brief. De aan de houder van de vergunning gerichte kennisgeving vermeldt die verplichting.
De stedenbouwkundige vergunningen of verkavelingsvergunningen waarvan de tenuitvoerlegging de volledige of gedeeltelijke vernieling van de archeologische goederen dreigt in te houden, worden opgeschort tijdens de aanvullende peilingen of opgravingen of voor de duur van de procedure tot inschrijving op de bewaarlijst of tot bescherming van de vindplaats. Wanneer de vindplaats ingeschreven of beschermd wordt, vervallen zij.
� 4. Het Gewest en de gemeente hebben, van bij de indiening van de vergunningsaanvraag, toegang tot de vindplaats waar de handelingen en werken ondernomen moeten worden. Zij kunnen op eigen initiatief prospecties uitvoeren, tijdens het onderzoek van de aanvraag om vergunning, om de onder de �� 1 en 2 bedoelde voorwaarden te bepalen. (540)
Afdeling IV. - De archeologische vondsten.
```

### brussels-planning-code-cobat-2004 p-eea72aef133e190c47573fc7 (cited by lk-14f48186-3d96-4960-8e1f-f030e843d6c8, lk-74ac8214-e3b5-4b52-a928-19a66cf1a2cb, lk-d22378bb-cc9b-4783-9e04-b51919e8763d)

```text
Art. 246.� 1. Elke ontdekking van archeologische goederen moet binnen de drie dagen door de vinder aan de eigenaar van de archeologische vindplaats en aan het Gewest worden medegedeeld en, in het geval van een ontdekking naar aanleiding van de tenuitvoerlegging van een stedenbouwkundige vergunning of van een verkavelingsvergunning, aan de houder van deze vergunning.
De archeologische goederen en hun vindplaats worden in hun toestand behouden, gevrijwaard van schade en vernielingen en toegankelijk gemaakt om het Gewest in staat te stellen de ontdekkingen te onderzoeken en over te gaan tot peilingen of opgravingen op de vindplaats gedurende een termijn die niet meer mag bedragen dan [1 ��nentwintig werkdagen]1 vanaf de verklaring.
De termijn waarin de peilingen en opgravingen uitgevoerd moeten worden, wordt opgeschort wanneer ze niet haalbaar zijn door overmacht of door de schuld van de eigenaar of van de houder van de vergunning. Het Gewest geeft kennis, in het geval van een ontdekking naar aanleiding van de tenuitvoerlegging van een stedenbouwkundige vergunning, aan de houder van de vergunning, op straffe van verval, van de feiten die de opschorting van bovengenoemde termijn rechtvaardigen, binnen een termijn van 5 dagen nadat ze zich hebben voorgedaan.
� 2. Wanneer de peilingen of opgravingen archeologische goederen van uitzonderlijke waarde aan het licht brengen, kan de Regering het van openbaar nut verklaren de onder � 1 bedoelde termijn verlengen voor een periode die ze vaststelt en die tegen dezelfde voorwaarden verlengbaar is, om over te gaan tot bijkomende peilingen of opgravingen en/of om de procedure tot inschrijving op de bewaarlijst of tot bescherming van de archeologische vindplaats te starten.
Van het besluit wordt kennisgegeven, bij een ter post aangetekende brief, aan de eigenaar van de vindplaats en, in het geval van een ontdekking tijdens de tenuitvoerlegging van de stedenbouwkundige vergunning of de verkavelingsvergunning, aan de houder van die vergunning.
Binnen vijf dagen na ontvangst van de kennisgeving brengt de eigenaar de huurder of de gebruiker van het onroerend goed ervan op de hoogte bij een ter post aangetekende brief en, in het geval van een ontdekking tijdens de tenuitvoerlegging van een stedenbouwkundige vergunning of een verkavelingsvergunning doet de houder van de vergunning dit bij elkeen die belast zou zijn geweest met de uitvoering van de door de vergunning bedoelde handelingen. De aan de houder van de vergunning gerichte kennisgeving vermeldt die verplichting.
� 3. In het geval van toevallige ontdekkingen van archeologische goederen, tijdens de tenuitvoerlegging van een stedenbouwkundige vergunning of verkavelingsvergunning, wordt de vergunning waarvan de tenuitvoerlegging de volledige of gedeeltelijke vernieling van de archeologische goederen dreigt in te houden, opgeschort tijdens de onder de �� 1 en 2 bedoelde termijnen of voor de duur van de procedure tot inschrijving op de bewaarlijst of tot bescherming van de vindplaats. Wanneer de vindplaats ingeschreven of beschermd wordt, vervalt de vergunning.
� 4. De archeologische vindplaats moet hersteld worden in de staat waarin zij zich bevond v��r het uitvoeren van de peilingen of opgravingen, tenzij een procedure tot inschrijving op de bewaarlijst of tot bescherming van de vindplaats geopend werd. (542)
----------
(1)<ORD 2017-11-30/19, art. 203, 025; Inwerkingtreding : 01-09-2019>
Afdeling V. - De vergoedingen.
```

### brussels-planning-code-cobat-2004 p-5ff89f29eaa1adf0fb208f5f (cited by lk-14f48186-3d96-4960-8e1f-f030e843d6c8, lk-d22378bb-cc9b-4783-9e04-b51919e8763d)

```text
Art. 247. Schade voortvloeiend uit bij toepassing van de artikelen 244, 245, � 3, en 246, � 2, van openbaar nut verklaarde archeologische opgravingen en peilingen of uit het opschorten en het vervallen van de in de artikelen 245, � 3, en 246, � 3, bedoelde stedenbouwkundige vergunning of verkavelingsvergunning moet worden vergoed.
De Regering bepaalt de vergoeding, en kent ze toe nadat de reclamant het bewijs van de opgelopen schade geleverd heeft. (544)
Afdeling VI. - Het toezicht op de roerende archeologische goederen.
```

### brussels-planning-code-cobat-2004 p-980a70c2e693e4187e9c76d3 (context by lk-14f48186-3d96-4960-8e1f-f030e843d6c8)

```text
Art. 248. De ontdekte of naar aanleiding van peilingen of opgravingen blootgelegde archeologische goederen worden aan het toezicht van het Gewest toevertrouwd tot aan hun definitieve devolutie. (546)
Afdeling VII. - De toelagen.
```

### brussels-planning-code-cobat-2004 p-7b2d7fab2c1cacea9fa3f042 (context by lk-14f48186-3d96-4960-8e1f-f030e843d6c8)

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
Dossiernummer : 2004040935
Naar boven
Naar boven
```

### brussels-planning-code-cobat-2004 p-413f05ae7fa9b183aa3031e8 (cited by lk-14f48186-3d96-4960-8e1f-f030e843d6c8)

```text
Titel
2004A31182
9 APRIL 2004. - Brussels Wetboek van Ruimtelijke Ordening (BWRO) (NOTA : Raadpleging van vroegere versies vanaf 26-05-2004 en tekstbijwerking tot 27-10-2026)
Bron: Brussels Hoofdstedelijk Gewest
Publicatie: 26 mei 2004
Nummer: 2004A31182
bladzijde: 40738
Dossiernummer: 2004-04-09/35
Inwerkingtreding : 5 juni 2004
Deze tekst heeft de volgende teksten gewijzigd:
1995031180 1962032904
32 gearchiveerde versies
165 uitvoeringbesluiten
```

### brussels-planning-code-cobat-2004 p-df217edd916f4a2c3f943e08 (context by lk-14f48186-3d96-4960-8e1f-f030e843d6c8)

```text
Inhoudstafel
TITEL I. - ALGEMENE BEPALINGEN.
HOOFDSTUK I. - Doelstellingen.
```

### brussels-planning-code-cobat-2004 p-5f56ab4d5968f6a3704ce2eb (context by lk-1846c63d-bf60-4aad-995c-900348398241)

```text
Art. 156/2. [1 Het college van burgemeester en schepenen kan, in zijn beslissing om de vergunning te verlenen, voorwaarden opleggen om de goede plaatselijke aanleg te vrijwaren.]1
----------
(1)<Ingevoegd bij ORD 2017-11-30/19, art. 140, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004 p-6df62973d571e70a77448862 (cited by lk-1846c63d-bf60-4aad-995c-900348398241)

```text
Art. 157. � 1. Van de met toepassing van [2 artikel 156]2 afgegeven vergunning mag gebruik worden gemaakt indien de gemachtigde ambtenaar binnen twintig dagen te rekenen vanaf de kennisgeving ervan, geen met redenen omklede beslissing tot schorsing van de vergunning ter kennis van de aanvrager heeft gebracht.
De in het eerste lid bedoelde termijn begint te lopen op de dag waarop de schorsing bedoeld in [2 artikel 101, � 7]2 opgeheven wordt.
De tekst van het eerste lid moet in de vergunning worden opgenomen.
� 2. [2 ...]2
----------
(1)<ORD 2009-05-14/09, art. 67, 005; Inwerkingtreding : 01-01-2010>
(2)<Ingevoegd bij ORD 2017-11-30/19, art. 140, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004 p-30248ffefbfdd8062752d5d8 (context by lk-1846c63d-bf60-4aad-995c-900348398241)

```text
Art. 158. <Opgeheven bij ORD 2009-05-14/09, art. 68, 005; Inwerkingtreding : 01-01-2010>
```

### brussels-planning-code-cobat-2004 p-84186d5fbbb3dd1c8bb9820d (context by lk-1d874fec-32ab-4712-ba4b-7f2a0ea4ac6e)

```text
Art. 12.[1 Er wordt een Stedenbouwkundig College opgericht dat belast wordt met het uitbrengen van een advies in het kader van de procedure tot opschorting en nietigverklaring van de vergunningen [3 ...]3 en van de beroepen die bij de Regering worden ingediend tegen de beslissingen van het college van burgemeester en schepenen of van de gemachtigde ambtenaar [3 ...]3.]1
Het Stedenbouwkundig College bestaat uit negen deskundigen benoemd door de Regering op een dubbele lijst van kandidaten voorgedragen door [2 het Brussels Hoofdstedelijk Parlement]2. De mandaten worden voor zes jaar toegekend en zijn hernieuwbaar. [1 Het Stedenbouwkundig College wordt om de drie jaar voor ��n derde hernieuwd.]1.
De Regering bepaalt de organisatie en de werking van het Stedenbouwkundig College, de vergoeding van zijn leden alsmede de onverenigbaarheidsregels. Het secretariaat wordt door ambtenaren [3 van het bestuur belast met stedenbouw]3 waargenomen. (26)
----------
(1)<ORD 2009-05-14/09, art. 6, 005; Inwerkingtreding : 01-01-2010>
(2)<ORD 2017-11-30/19, art. 2, 025; Inwerkingtreding : 01-09-2019>
(3)<ORD 2017-11-30/19, art. 13, 025; Inwerkingtreding : 01-09-2019>
HOOFDSTUK VI. [1 - Termijnen [2 en communicatiemiddelen]2]1
----------
(1)<Ingevoegd bij ORD 2009-05-14/09, art. 7, 005; Inwerkingtreding : 01-01-2010>
(2)<ORD 2017-11-30/19, art. 14, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004 p-62f595df2caef1ad2cdd0abf (cited by lk-1d874fec-32ab-4712-ba4b-7f2a0ea4ac6e)

```text
Art. 12/1.[1 Voor de toepassing van dit Wetboek, worden de termijnen gerekend vanaf de dag na de dag van ontvangst van een akte, een aanvraag, een advies of een beroep, behalve wanneer bepaald is dat een termijn uitdrukkelijk begint te lopen vanaf een andere datum.
De vervaldag, met inbegrip van de dag van de afsluiting van het openbaar onderzoek, wordt meegerekend in de termijn. Wanneer die dag evenwel een zaterdag, een zondag of een wettelijke feestdag is, wordt de vervaldag verschoven naar de eerstvolgende werkdag.
De verzending van schriftelijke bezwaren of opmerkingen, van een akte, een aanvraag, een advies, een beroep of een beslissing, moet gebeuren binnen de termijn berekend overeenkomstig het eerste en tweede lid.]1
[2 Voor de toepassing van dit Wetboek wordt de kennisgeving gerekend vanaf de datum van verzending, behalve in geval van andersluidende bepaling.
In uitvoering van de bepalingen van dit Wetboek die verwijzen naar deze vakantieperiodes, is de Regering gemachtigd om de begin- en einddata van de zomer-, kerst- en paasvakantie vast te leggen.]2
----------
(1)<Ingevoegd bij ORD 2009-05-14/09, art. 7, 005; Inwerkingtreding : 01-01-2010>
(2)<ORD 2017-11-30/19, art. 15, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004 p-03724212f03e227ac65f67d5 (context by lk-1d874fec-32ab-4712-ba4b-7f2a0ea4ac6e)

```text
Art. 12/2. [1 De Regering kan andere, met name elektronische, communicatievormen toestaan en organiseren, voor alle mededelingen waarvoor dit Wetboek een aangetekend schrijven of de overhandiging per bode voorschrijft.
De indiening van vergunningsaanvragen en alle communicatie die er in het kader van het onderzoek van deze aanvragen gebeurt tussen de aanvrager en de bevoegde overheden, kunnen gebeuren via elektronische weg, volgens de modaliteiten die door de Regering moeten worden bepaald.
De Regering kan de modaliteiten organiseren voor de terbeschikkingstelling aan het publiek, op het internet, van elk document dat onder het Wetboek of de uitvoeringsbesluiten van het Wetboek valt, met name de documenten die zijn onderworpen aan het openbaar onderzoek.]1
----------
(1)<Ingevoegd bij ORD 2017-11-30/19, art. 16, 025; Inwerkingtreding : 01-09-2019>
TITEL II. - PLANNING.
HOOFDSTUK I. - Algemene bepalingen.
```

### brussels-planning-code-cobat-2004 p-f3663205304eedc3b690c3f0 (cited by lk-20f7ec38-d913-4036-8706-0a565ddbb74e, lk-794713c5-a289-401b-b5cd-c7f986a1e16f)

```text
Art. 101.[1 � 1. Onder voorbehoud van de in � 3 bedoelde hypothesen, vervalt de vergunning indien de vergunninghouder, binnen drie jaar na [1 kennisgeving]1, niet duidelijk met de verwezenlijking van de vergunning van start is gegaan of wanneer hij in de bij artikel 98, � 1, 1�, 2� en 4� bedoelde gevallen niet met de ruwbouw is begonnen of indien hij in voorkomend geval de bij toepassing van artikel 100 opgelegde lasten niet heeft uitgevoerd.
Bij onderbreking van de werken gedurende meer dan een jaar, vervalt de vergunning eveneens. In deze hypothese heeft het verval betrekking op :
- het niet uitgevoerde deel van de vergunning, indien het uitgevoerde deel binnen de vergunning kan worden beschouwd als een autonoom element dat als dusdanig werd beoordeeld en toegelaten door de vergunnende overheid.
- de volledige vergunning, in het andere geval.
Het verval van de vergunning geschiedt van rechtswege.
� 2. Op verzoek van de vergunninghouder, kunnen de termijnen bedoeld in � 1 worden verlengd voor een periode van een jaar, wanneer de aanvrager aantoont dat hetzij hij zijn vergunning niet heeft kunnen aanwenden, hetzij hij de werken heeft moeten onderbreken door een geval van overmacht of door de noodzaak om een of meerdere overheidsopdrachten af te sluiten.
De aanvraag tot verlenging moet, op straffe van verval, minstens twee maanden v��r het verstrijken van de vervaltermijn gebeuren.
Het college van burgemeester en schepenen spreekt zich over de aanvraag tot verlenging uit wanneer het de vergunning heeft uitgereikt. In de andere gevallen spreekt de gemachtigde ambtenaar zich uit over de aanvraag tot verlenging.
Bij ontstentenis van een beslissing van de bevoegde overheid na het verstrijken van de vervaltermijn, wordt de verlenging geacht te zijn goedgekeurd.
De beslissing tot weigering van de verlenging kan geen voorwerp zijn van een beroep bij de Regering.
� 3. In afwijking van � 1, kan voor de vergunningen die betrekking hebben op gebieden van groene ruimten of die zijn bedoeld in artikel 123/2, � 1, 1� tot 3�, waar terugkerende handelingen en werken zijn toegelaten of die kaderen in een beheersprogramma van het geheel van het betrokken goed, de vervaltermijn worden vastgesteld op tien jaar voor de betrokken handelingen en werken. In deze hypothese heeft de onderbreking van de handelingen en werken gedurende meer dan een jaar niet het verval van de vergunning tot gevolg en is � 2 niet van toepassing.
� 4. In alle gevallen waarin, met toepassing van onderhavig Wetboek, de stedenbouwkundige vergunning wordt opgeschort, wordt ook de vervaltermijn ervan opgeschort, en dit voor de volledige opschortingsduur van de vergunning.
� 5. Indien handelingen of werken voor bodemsanering moeten worden uitgevoerd v��r de uitvoering van een stedenbouwkundige vergunning, worden de vergunning en haar vervaltermijn opgeschort tot het Brussels Instituut voor Milieubeheer heeft vastgesteld dat deze voorafgaande handelingen of werken naar behoren werden uitgevoerd.
� 6. Wanneer een beroep tot nietigverklaring van een stedenbouwkundige vergunning wordt ingediend bij de afdeling administratieve geschillen van de Raad van State, wordt de vervaltermijn van de vergunning van rechtswege opgeschort, van de indiening van het verzoek tot de kennisgeving van de uiteindelijke beslissing. Indien de houder van de betwiste vergunning niet de hoedanigheid van partij bij het proces heeft, stelt de overheid die de vergunning heeft uitgereikt de houder ervan in kennis van het einde van de opschortingsperiode van de vervaltermijn.
De vervaltermijn van de stedenbouwkundige vergunning wordt eveneens van rechtswege opgeschort wanneer een aanvraag tot onderbreking van de vergunde handelingen en werken hangende is voor een rechtscollege van de rechterlijke orde, van de indiening van de inleidende akte tot de kennisgeving van de beslissing.
� 7. In het geval van een gemengd project, in de zin van artikel 176/1, worden de stedenbouwkundige vergunning en de vervaltermijn ervan opgeschort zolang er geen definitieve milieuvergunning werd verkregen.
De definitieve weigering van de milieuvergunning houdt van rechtswege de nietigheid van de stedenbouwkundige vergunning in.
Voor de toepassing van dit Wetboek is een beslissing definitief wanneer alle openstaande administratieve beroepen tegen deze beslissing door dit Wetboek of door de ordonnantie betreffende de milieuvergunning uitgeput zijn of de termijnen om deze in te stellen verstreken zijn.
Wanneer een beroep tot nietigverklaring van de milieuvergunning wordt ingediend bij de afdeling administratieve geschillen van de Raad van State, wordt de vervaltermijn van de vergunning van rechtswege opgeschort, van de indiening van het verzoek tot de kennisgeving van de uiteindelijke beslissing. Indien de houder van de betwiste vergunning niet de hoedanigheid van partij bij het proces heeft, stelt de overheid die de vergunning heeft uitgereikt de houder ervan in kennis van het einde van de opschortingsperiode van de vervaltermijn.
De vervaltermijn van de stedenbouwkundige vergunning wordt eveneens van rechtswege opgeschort wanneer een aanvraag tot verbod van uitvoering van de milieuvergunning hangende is voor een rechtscollege van de rechterlijke orde, van de indiening van de inleidende akte tot de kennisgeving van de beslissing.
```

### brussels-planning-code-cobat-2004 p-e8deedec846c6b5a8f2e42a9 (cited by lk-20f7ec38-d913-4036-8706-0a565ddbb74e, lk-584b9c65-7343-4db3-ac87-0a9aa4fd6207, lk-794713c5-a289-401b-b5cd-c7f986a1e16f)

```text
� 8. Deze bepaling is niet van toepassing op de stedenbouwkundige vergunningen indien en in de mate dat zij handelingen en werken vergunnen die zijn bedoeld om een einde te maken aan een inbreuk bedoeld in artikel 300.]1
----------
(1)<ORD 2017-11-30/19, art. 81, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004 p-5918e3c8f40623e8bc7a8c60 (cited by lk-20f7ec38-d913-4036-8706-0a565ddbb74e, lk-584b9c65-7343-4db3-ac87-0a9aa4fd6207, lk-794713c5-a289-401b-b5cd-c7f986a1e16f)

```text
Art. 101/1. [1 In afwijking van artikel 101, wanneer de uitvoering van handelingen en werken en, in voorkomend geval, van stedenbouwkundige lasten is voorzien in fasen, overeenkomstig artikel 192, bepaalt de vergunning, voor elke fase buiten de eerste, het tijdstip waarop de in artikel 101, � 1 bedoelde vervaltermijn ingaat. De tijdspanne tussen het beginpunt van twee opeenvolgende fasen mag niet meer bedragen dan drie jaar.
De vervaltermijn voor elke fase kan het voorwerp uitmaken van een verlenging volgens de modaliteiten vermeld in artikel 101, � 2.]1
----------
(1)<Ingevoegd bij ORD 2017-11-30/19, art. 82, 025; Inwerkingtreding : 01-09-2019>
[1 Onderafdeling IV.]1 - Vergunning van beperkte duur.
----------
(1)<ORD 2017-11-30/19, art. 77, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004 p-e38310a20cdbab045d85b897 (context by lk-4919c629-82fb-4e6e-81f7-7f4e486ff189)

```text
Art. 188/11. [1 � 1. Tenzij de voorschriften van het bijzonder bestemmingsplan ze uitdrukkelijk opleggen, stelt dit plan, indien goedgekeurd na 29 juni 2001, de vergunningsaanvragen vrij van de speciale regelen van openbaarmaking, die vereist zijn door het gewestelijk bestemmingsplan.
De in het eerste lid bedoelde vrijstelling is evenwel niet van toepassing voor de aanvragen betreffende handelingen en werken strekkende tot de aanleg of de wijziging van verkeerswegen.
� 2. De niet-vervallen verkavelingsvergunning, afgegeven na 29 juni 2001, stelt de vergunningsaanvragen vrij van de speciale regelen van openbaarmaking vereist door de plannen.
De in het eerste lid bedoelde vrijstelling is evenwel niet van toepassing op de aanvragen betreffende handelingen en werken strekkende tot de aanleg of de wijziging van verkeerswegen.]1
----------
(1)<Ingevoegd bij ORD 2017-11-30/19, art. 163, 025; Inwerkingtreding : 01-09-2019>
Onderafdeling II. [1 - Overige gezamenlijke bepalingen.]1
----------
(1)<Ingevoegd bij ORD 2017-11-30/19, art. 164, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004 p-d65e4dc74642ced21a53caf3 (context by lk-4eb332fc-d483-4440-82ae-7c8608bfbd43)

```text
Art. 86. Het recht van huur betreffende ruilverkavelde of herverkavelde goederen, met uitzondering van de pacht, gaat over op de nieuwe kavel die aan de verhuurder is toebedeeld, behoudens verlaging of verhoging van de huurprijs en tenzij de huurder de huurovereenkomst wenst op te zeggen. (188)
TITEL III. - STEDENBOUWKUNDIGE VERORDENINGEN.
HOOFDSTUK I. - Algemeen.
```

### brussels-planning-code-cobat-2004 p-cf86615e2fedae7f1819bc90 (cited by lk-4eb332fc-d483-4440-82ae-7c8608bfbd43)

```text
Art. 87.De stedenbouw van het Brussels Hoofdstedelijk Gewest wordt door de voldoende verordeningen vastgelegd :
1. de gewestelijke stedenbouwkundige verordeningen;
2. de gemeentelijke stedenbouwkundige verordeningen.
[1 Deze verordeningen kunnen bepalingen bevatten om onder meer te voorzien in :
1� de gezondheid, de instandhouding, de stevigheid en de fraaiheid van de bouwwerken, de installaties en hun omgeving, alsmede hun veiligheid, met name de beveiliging tegen brand en overstroming;
2� de thermische en akoestische kwaliteit van de bouwwerken, de energiebesparingen en de energieterugwinning;
3� de instandhouding, de gezondheid, de veiligheid, de bruikbaarheid en de fraaiheid van de wegen, de toegangen en de omgeving ervan;
4� de aanleg van voorzieningen van openbaar nut ten behoeve van de gebouwen, met name wat betreft de water-, gas- en elektriciteitsvoorziening, de verwarming, de telecommunicatie en de vuilnisophaling;
5� de minimumnormen inzake bewoonbaarheid van de woningen;
6� de woonkwaliteit en het gemak van het langzaam verkeer met name door voorkoming van lawaai, stof en rook bij de uitvoering van werken, en door deze werken op bepaalde uren en dagen te verbieden;
7� de toegang voor personen met beperkte mobiliteit tot al dan niet bebouwde onroerende goederen of delen ervan toegankelijk voor het publiek, tot installaties en wegen;
8� de gebruiksveiligheid van een voor het publiek toegankelijk goed;
9� het behoud en de herwaardering van het erfgoed, onverminderd de bepalingen van titel V van dit Wetboek.
Deze verordeningen kunnen met name betrekking hebben op de bouwwerken en installaties boven en onder de grond, op de uithangborden en de reclame-inrichtingen, de antennes, de leidingen, de afsluitingen, de opslagplaatsen, de onbebouwde terreinen, de beplantingen, de wijzigingen van het reli�f van de bodem, en de inrichting van ruimten ten behoeve van het verkeer en het parkeren van voertuigen buiten de [2 openbare wegenis]2.
Ze mogen niet afwijken van de opgelegde voorschriften inzake de grote wegen.]1
----------
(1)<ORD 2017-11-30/19, art. 65, 025; Inwerkingtreding : 30-04-2018>
(2)<ORD 2022-07-06/12, art. 52, 029; Inwerkingtreding : 18-09-2022>
```

### brussels-planning-code-cobat-2004 p-a39c2911a4cd6df49c8526ef (context by lk-4eb332fc-d483-4440-82ae-7c8608bfbd43)

```text
Art. 87/1. [1 Met voorbehoud van de bijzondere gevallen voorzien in dit Wetboek, moeten de uitwerking, de wijziging en de opheffing van de stedenbouwkundige verordeningen bedoeld in artikel 87 het voorwerp uitmaken van een milieueffectenrapport.
Het milieueffectenrapport, waarvan de Regering de structuur vastlegt, bevat de informatie die wordt opgesomd in bijlage C bij dit Wetboek, rekening houdend met de informatie die redelijkerwijze gevraagd kan worden, met de bestaande kennis en beoordelingsmethoden, met de nauwkeurigheidsgraad van de verordening, en met het feit dat bepaalde aspecten ervan ge�ntegreerd moeten kunnen worden op een ander planologisch niveau of verordenend niveau of op het niveau van de latere vergunningsaanvragen, waar het verkieslijk kan zijn de beoordeling te maken om een herhaling ervan te vermijden.
Het milieueffectenrapport houdt rekening met de resultaten die verkregen zijn bij eerder uitgevoerde relevante milieubeoordelingen.]1
----------
(1)<Ingevoegd bij ORD 2017-11-30/19, art. 66, 025; Inwerkingtreding : 30-04-2018>
HOOFDSTUK II. - Gewestelijke stedenbouwkundige verordeningen.
```

### brussels-planning-code-cobat-2004 p-60a3177a619d39426be90fbc (context by lk-507e9ebd-e52e-4c76-bc31-36ca83890350)

```text
Art. 214. De eigenaar van een goed behorend tot het op de bewaarlijst ingeschreven onroerende erfgoed is verplicht om dit in goede staat te houden en om de bijzondere behoudsvoorwaarden, die eventueel werden voorgeschreven, na te leven. (460)
```

### brussels-planning-code-cobat-2004 p-f05172a0731e05a25c453ee5 (cited by lk-507e9ebd-e52e-4c76-bc31-36ca83890350)

```text
Art. 215.In afwijking van de artikelen 133 en 135 van de nieuwe gemeentewet [1 ...]1, kan de burgemeester het gedeeltelijk of volledig afbreken van een goed dat ingeschreven is op de bewaarlijst, niet bevelen zonder kennis te geven van zijn beslissing aan de Regering [1 alsook, tegelijkertijd, aan de gemachtigde ambtenaar Erfgoed]1.
De beslissing van de burgemeester behoeft de goedkeuring van de Regering.
Deze beslissing van de burgemeester wordt van rechtswege uitvoerbaar als er binnen veertig dagen te rekenen vanaf de ontvangst van kennisgeving van de burgemeester geen tegenstrijdige beslissing uitgebracht werd. (462)
----------
(1)<ORD 2017-11-30/19, art. 187, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004 p-ca5780f08a00942be2ff741f (context by lk-507e9ebd-e52e-4c76-bc31-36ca83890350)

```text
Art. 216. Het goed behorend tot het op de bewaarlijst ingeschreven onroerende erfgoed wordt automatisch opgenomen in de inventaris. (464)
```

### brussels-planning-code-cobat-2004 p-b8724f9e278cf9af9395e316 (cited by lk-507e9ebd-e52e-4c76-bc31-36ca83890350, lk-9d18b865-dd40-4f00-9250-88f7a78b68e0)

```text
Art. 233. De erfdienstbaarheden die ontstaan uit wets- of verordeningsbepalingen inzake de wegen- en bouwpolitie zijn niet van toepassing op de goederen van het beschermde onroerende erfgoed indien zij maatregelen ten gevolge kunnen hebben die verboden zijn uit hoofde van artikel 232. (514)
```

### brussels-planning-code-cobat-2004 p-8750464401ff9ab1eec40038 (cited by lk-507e9ebd-e52e-4c76-bc31-36ca83890350, lk-9d18b865-dd40-4f00-9250-88f7a78b68e0)

```text
Art. 234.In afwijking van de artikelen 133 en 135 van de nieuwe gemeentewet [1 ...]1, kan de burgemeester het gedeeltelijk of volledig afbreken van het beschermde goed niet bevelen zonder kennis te geven van zijn beslissing aan de Regering [1 alsook tegelijkertijd aan de gemachtigde ambtenaar Erfgoed]1.
De beslissing van de burgemeester behoeft de goedkeuring van de Regering [1 of, indien de termijn uit het derde lid geheel of gedeeltelijk tijdens de zomervakantie van de scholen loopt, van de Minister die bevoegd is voor de bescherming van monumenten en landschappen]1.
De beslissing van de burgemeester wordt van rechtswege uitvoerbaar als er binnen veertig dagen te rekenen vanaf de ontvangst van kennisgeving van de burgemeester geen tegenstrijdige beslissing uitgebracht werd.
[1 ...]1
----------
(1)<ORD 2017-11-30/19, art. 192, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004 p-a4afb70eb993354e4196c162 (context by lk-507e9ebd-e52e-4c76-bc31-36ca83890350)

```text
Art. 235. Het goed behorende tot het beschermde onroerende erfgoed wordt automatisch opgenomen in de inventaris van het onroerend erfgoed. (518)
```

### brussels-planning-code-cobat-2004 p-c5bb04c112b26d30bf3c83ab (context by lk-584b9c65-7343-4db3-ac87-0a9aa4fd6207)

```text
Art. 102. De geldigheidsduur van de vergunning is beperkt voor de handelingen en werken waarvan de aard en het voorwerp zulks vereisen. De regering stelt de lijst vast van de handelingen en werken waarvoor de geldigheidsduur van de vergunning beperkt is.
De geldigheidsduur van de vergunning loopt vanaf de dag waarop de overheid, die ze heeft verleend, ofwel de vergunning zelf ofwel een attest waaruit blijkt dat de afgifte van de vergunning is verleend, aan de aanvrager ter kennis brengt.
Het feit dat de verwezenlijking van de vergunning niet van start is gegaan, leidt niet tot het verval ervan.
De onderbreking gedurende meer dan een jaar van de toegestane handelingen of werken leidt niet tot het verval van de vergunning.
De vergunning kan niet worden verlengd.
Na het verstrijken van de termijn is de vergunninghouder verplicht om de plaats te herstellen in de staat waarin deze zich v��r de uitvoering van de vergunning bevond.
De Regering stelt de nadere regels voor de toepassing van dit artikel vast. (222)
[2 Onderafdeling V.]2 [1 - Wijziging van de stedenbouwkundige vergunning.]1
----------
(1)<ingevoegd bij ORD 2009-05-14/09, art. 33, 005; Inwerkingtreding : 01-01-2010>
(2)<ORD 2017-11-30/19, art. 77, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004 p-001f77f706dfd26db0a86d20 (context by lk-5b69c512-b07a-432c-91b6-0944c801e52c)

```text
Art. 210. � 1. De Regering stelt de bewaarlijst op van de goederen die behoren tot het onroerende erfgoed. Ze vat de procedure voor de inschrijving op de bewaarlijst aan hetzij op eigen initiatief, hetzij op voorstel van de Koninklijke Commissie voor Monumenten en Landschappen. (442)
� 2. Nadat ze, als ze dat nuttig acht, advies gevraagd heeft aan de Koninklijke Commissie voor Monumenten en Landschappen, kan de Regering eveneens de procedure voor de inschrijving op de bewaarlijst aanvatten van elk goed dat tot het onroerende erfgoed behoort :
1� hetzij op verzoek van het college van burgemeester en schepenen van de gemeente waar het goed gelegen is;
2� hetzij op verzoek van een vereniging zonder winstoogmerk die de handtekeningen verzameld heeft van honderd vijftig personen die ten minste achttien jaar oud zijn en hun woonplaats hebben in het Gewest. Deze vereniging moet het behoud van het erfgoed tot doel hebben en haar statuten moeten ten minste drie jaar voordien in het Belgisch Staatsblad bekendgemaakt zijn;
3� hetzij op verzoek van de eigenaar.
De Regering bepaalt de vorm en de inhoud van de in het eerste lid bedoelde verzoeken.
De Koninklijke Commissie voor Monumenten en Landschappen brengt haar advies uit binnen negentig dagen nadat zij hierom verzocht is. Na het verstrijken van die termijn wordt de procedure voortgezet.
� 3. De Regering deelt haar beslissing om de procedure voor de inschrijving op de bewaarlijst aan te vatten mee aan de gemachtigde ambtenaar. (444)
Zij geeft bij een ter post aangetekende brief kennis van deze beslissing aan :
1� de Koninklijke Commissie voor Monumenten en Landschappen;
2� de gemeente waar het goed gelegen is;
3� de eigenaar;
4� de vereniging zonder winstoogmerk bedoeld bij � 2, 2�;
5� alle andere personen van wie de Regering het nuttig acht dat zij worden ingelicht.
De kennisgeving bevat volgende elementen :
1� een korte beschrijving alsmede de eventuele benaming van het goed;
2� de kadastrale aanduiding van het goed;
3� de waarde van het goed, volgens de maatstaven bepaald in artikel 206, 1�.
De kennisgeving aan de eigenaar die vermeldt staat op de kadastrale legger en op het hierop vermelde adres, wordt geacht geldig te zijn.
Het besluit van de Regering dat de procedure voor de inschrijving op de bewaarlijst aanvat, wordt bovendien bij wege van vermelding in het Belgisch Staatsblad bekendgemaakt.
```

### brussels-planning-code-cobat-2004 p-cac60fde8069c591ce81f28e (cited by lk-5b69c512-b07a-432c-91b6-0944c801e52c)

```text
� 4. Binnen vijftien dagen na de kennisgeving van de beslissing om de procedure voor de inschrijving op de bewaarlijst aan te vatten, is de eigenaar verplicht om hiervan kennis te geven aan de huurder, de bewoner, alsook elke persoon die de eigenaar, huurder of bewoner zou hebben gelast of toegestaan om werken uit te voeren aan het goed dat tot het onroerende erfgoed behoort, op straffe van aansprakelijk te worden gesteld voor de herstelling van het goed, bevolen door de rechtbank krachtens artikelen 307 et 310 (446). Deze verplichting dient te worden vermeld in de akte van kennisgeving van de beslissing.
� 5. Binnen vijfenveertig dagen na de kennisgeving van de beslissing om de procedure voor de inschrijving op de bewaarlijst aan te vatten, kan de eigenaar zijn opmerkingen betreffende het ontwerp van inschrijving op de bewaarlijst, bij een ter post aangetekende brief aan de Regering kenbaar maken. Na het verstrijken van die termijn wordt de procedure voortgezet.
[1 � 5/1. De eigenaar van het goed waarop de procedure tot inschrijving op de bewaarlijst van toepassing is, is verplicht dit goed te laten bezoeken door ��n of meer afgevaardigden van het Bestuur.
De afgevaardigden van het Bestuur kunnen, voorzien van de verantwoordingsstukken van hun functie, tussen 8 en 20 uur het betreffende goed bezoeken waarop de inschrijvingsprocedure op de bewaarlijst betrekking heeft, mits de voorafgaande en geschreven toestemming van de eigenaar of van de bewoner van dit goed. Wanneer dit geweigerd wordt, kunnen de afgevaardigden van het Bestuur het goed slechts bezoeken mits de voorafgaande toestemming van de bevoegde vrederechter al naargelang de toestand waarin het betreffende goed zich bevindt.]1
� 6. De Regering neemt het besluit tot inschrijving op de bewaarlijst van een goed dat behoort tot het onroerende erfgoed binnen twee jaar van de bekendmaking in het Belgisch Staatsblad van de beslissing om de procedure aan te vatten. Na het verstrijken van die termijn vervalt de procedure.
� 7. Wanneer de aanvraag om inschrijving op de bewaarlijst van de eigenaar uitgaat of wanneer ze, in het geval van mede-eigendom of van splitsing van het eigendomsrecht, unaniem gebeurt, kan de Regering, in plaats van de beslissing de in � 3 bedoelde inschrijvingsprocedure te openen, het besluit tot inschrijving op de bewaarlijst rechtstreeks goedkeuren zoals voorzien in de artikelen 211 tot 213 na het advies van het college van burgemeester en schepenen van de betrokken gemeente en van de Koninklijke Commissie voor Monumenten en Landschappen te hebben ingewonnen.
De Koninklijke Commissie voor Monumenten en Landschappen brengt haar advies uit binnen negentig dagen na de aanhangigmaking van de aanvraag. Bij ongunstig advies binnen deze termijn, wordt de procedure voortgezet in naleving van de in de �� 3 tot 6 van dit artikel vastgelegde modaliteiten. (448)
----------
(1)<ORD 2009-05-14/09, art. 103, 005; Inwerkingtreding : 01-01-2010>
```

### brussels-planning-code-cobat-2004 p-4633469cea5daead80027b96 (context by lk-5b69c512-b07a-432c-91b6-0944c801e52c)

```text
Art. 211. � 1. Het besluit tot inschrijving op de bewaarlijst van een goed dat tot het onroerende erfgoed behoort, moet met redenen worden omkleed, om, in voorkomend geval, tegemoet te komen aan de opmerkingen van de eigenaar en moet de volgende gegevens bevatten :
1� een korte beschrijving alsook de eventuele benaming van het goed;
2� de kadastrale aanduiding van het goed;
3� de waarde van het goed, volgens de maatstaven bepaald in artikel 206, 1�.
Met betrekking tot de gehelen, landschappen en archeologische vindplaatsen wordt bij dit besluit een plan van afbakening gevoegd.
� 2. Het besluit tot inschrijving op de bewaarlijst van een goed dat tot het onroerende erfgoed kan bovendien de bijzondere voorwaarden voor het behoud bepalen waaraan het op de bewaarlijst ingeschreven onroerende goed is gebonden.
Deze voorwaarden kunnen beperkingen betreffende het eigendomsrecht inhouden, met inbegrip van het volledig of gedeeltelijk bouwverbod, verbouwverbod of afbraakverbod. (450)
```

### brussels-planning-code-cobat-2004 p-2baaa487f193a40c8e69daf4 (cited by lk-5b69c512-b07a-432c-91b6-0944c801e52c)

```text
Art. 212. � 1. De Regering doet het besluit tot inschrijving op de bewaarlijst toekomen aan de gemachtigde ambtenaar.
Bovendien brengt zij dit ter kennis, bij een ter post aangetekende brief, van :
1� de Koninklijke Commissie voor Monumenten en Landschappen (452);
2� de gemeente;
3� de eigenaar;
4� de vereniging zonder winstoogmerk bedoeld bij artikel 210, � 2, 2�;
5� eenieder van wie de Regering het nuttig acht dat hij wordt ingelicht.
De kennisgeving aan de eigenaar die vermeld staat op de kadastrale legger en op het hierop vermelde adres, wordt geacht geldig te zijn.
� 2. Binnen vijftien dagen na de kennisgeving van het besluit is de eigenaar verplicht hiervan kennis te geven aan de huurder, de bewoner en aan elke persoon die de eigenaar, de huurder of de bewoner zou hebben gelast of toegestaan om werken uit te voeren aan het goed dat tot het onroerende erfgoed behoort, op straffe van aansprakelijk te worden gesteld voor de herstelling van het goed, bevolen door de rechtbank krachtens artikelen 301 en 310. (454)
Deze verplichting dient te worden vermeld in de akte van kennisgeving van het besluit. (456)
```

### brussels-planning-code-cobat-2004 p-1f715a15cb8b4b740e296356 (context by lk-5b69c512-b07a-432c-91b6-0944c801e52c)

```text
Art. 213.Het besluit tot inschrijving op de bewaarlijst wordt gelijktijdig naar het Belgisch Staatsblad [1 en het bevoegde kantoor van de Algemene administratie van de Patrimoniumdocumentatie]1 gestuurd. Het is bindend te rekenen van de dag waarop het bij wege van vermelding in het Belgisch Staatsblad wordt bekendgemaakt.
Ten aanzien van de overheden en personen bedoeld in artikel 212, � 1, is het besluit bindend te rekenen van de kennisgeving ervan, indien deze aan de bekendmaking in het Belgisch Staatsblad voorafgaat. (458)
----------
(1)<ORD 2018-03-01/09, art. 10, 024; Inwerkingtreding : 01-01-2018>
Afdeling II. - Gevolgen.
```

### brussels-planning-code-cobat-2004 p-2169fcd629dfc8fcaabb968f (context by lk-5b69c512-b07a-432c-91b6-0944c801e52c)

```text
� 8. De Regering kondigt het besluit tot weigering van het instellen van de procedure van bescherming aan bij aangetekende brief aan de opsteller van het voorstel of van de aanvraag tot bescherming, aan de eigenaar van het betreffende goed, aan de Koninklijke Commissie voor Monumenten en Landschappen en aan de gemeente waar het goed zich bevindt, alsook, indien er een attestaanvraag of een aanvraag tot stedenbouwkundige vergunning voor dit goed bestaat, aan de aanvrager van het attest of de vergunning, aan de gemachtigde ambtenaar en aan het Stedenbouwkundig College.
Wanneer er krachtens het besluit tot weigering van de instelling van de beschermingsprocedure voorwaarden worden opgelegd overeenkomstig � 6, wordt dit gepubliceerd in het Belgisch Staatsblad.]2
----------
(1)<ORD 2009-05-14/09, art. 105, 005; Inwerkingtreding : 01-01-2010>
(2)<ORD 2017-11-30/19, art. 189, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004 p-e5bad13d84744a72ca1310da (cited by lk-5b69c512-b07a-432c-91b6-0944c801e52c)

```text
Art. 223. � 1. De Regering brengt haar besluit om de beschermingsprocedure in gang te zetten ter kennis van de gemachtigde ambtenaar. (484)
Bovendien geeft zij er bij een ter post aangetekende brief kennis van aan :
1� de Koninklijke Commissie voor Monumenten en Landschappen (486);
2� de gemeente;
3� de eigenaar;
4� de vereniging zonder winstoogmerk bedoeld in [1 artikel 222, � 1, 4�]1;
5� alle andere personen van wie de Regering het nuttig acht dat zij worden ingelicht.
De kennisgeving neemt de in artikel 211 bedoelde vermeldingen over.
De kennisgeving aan de eigenaar die vermeld staat op de kadastrale legger en op het hierop vermelde adres wordt geacht geldig te zijn.
Wordt toegevoegd aan het besluit, een plan dat het monument, het geheel, het landschap of de archeologische vindplaats, elk met hun eventuele beschermingsperimeter, afbakent.
Het besluit van de Regering om de beschermingsprocedure in gang te zetten, wordt bovendien bij wege van vermelding in het Belgisch Staatsblad bekendgemaakt.
� 2. Binnen vijftien dagen na de kennisgeving van de beslissing is de eigenaar verplicht hiervan kennis te geven aan de huurder, de bewoner en aan elke persoon die de eigenaar, huurder of bewoner zou hebben gelast of toegestaan om werken uit te voeren aan het goed dat tot het onroerende erfgoed behoort, op straffe van hoofdelijk aansprakelijk te worden gesteld voor herstelling van het goed bevolen door de rechtbank krachtens artikelen 307 en 310. (488)
Deze verplichting dient te worden vermeld in de akte van de kennisgeving van de beslissing. (490)
----------
(1)<ORD 2009-05-14/09, art. 106, 005; Inwerkingtreding : 01-01-2010>
```

### brussels-planning-code-cobat-2004 p-82c11d58acd7db29035f4311 (context by lk-5b69c512-b07a-432c-91b6-0944c801e52c)

```text
Art. 224. Binnen vijfenveertig dagen na de kennisgeving kan de eigenaar zijn opmerkingen betreffende het beschermingsontwerp bij een ter post aangetekende brief aan de Regering meedelen. Na het verstrijken van deze termijn, wordt de procedure voortgezet. (492)
```

### brussels-planning-code-cobat-2004 p-bff701c40e7f7740932d2a74 (context by lk-5b69c512-b07a-432c-91b6-0944c801e52c)

```text
Art. 228. Het beschermingsbesluit neemt de verplichte vermeldingen bedoeld in artikel 211 over. Het besluit stelt, in voorkomend geval rondom ieder beschermd goed een vrijwaringszone vast, waarvan het de grenzen bepaalt. Wordt toegevoegd aan het besluit, een plan dat het monument, het geheel, het landschap of de archeologische vindplaats, elk met hun eventuele beschermingsperimeter, afbakent. (500)
```

### brussels-planning-code-cobat-2004 p-883e9b0bee2d2c977385f9c8 (cited by lk-5b69c512-b07a-432c-91b6-0944c801e52c)

```text
Art. 229. � 1. De Regering brengt het beschermingsbesluit ter kennis van de gemachtigde ambtenaar.
Bovendien geeft de Regering binnen de termijn die zij bepaalt bij een ter post aangetekende brief kennis van dit besluit aan :
1� de Koninklijke Commissie voor Monumenten en Landschappen (502);
2� de gemeente;
3� de eigenaar;
4� de vereniging zonder winstoogmerk bedoeld bij artikel 222, � 2, 2�;
5� alle andere personen van wie de Regering het nuttig acht dat zij worden ingelicht.
De kennisgeving aan de eigenaar die vermeld staat op de kadastrale legger en op het hierop vermelde adres, wordt geacht geldig te zijn.
� 2. Binnen vijftien dagen na de kennisgeving van het beschermingsbesluit is de eigenaar verplicht hiervan kennis te geven aan de huurder, de bewoner en aan elke persoon die de eigenaar, huurder of bewoner zou hebben gelast of toegestaan om werken uit te voeren aan het goed dat tot het onroerende erfgoed behoort, op straffe van aansprakelijk te worden gesteld voor de herstelling van het goed bevolen door de rechtbank krachtens artikelen 307 en 310. (504)
Deze verplichting dient te worden vermeld in de akte van de kennisgeving van het beschermingsbesluit. (506)
```

### brussels-planning-code-cobat-2004 p-9df10246e83da3055dafc389 (context by lk-5b69c512-b07a-432c-91b6-0944c801e52c)

```text
Art. 230.Het beschermingsbesluit wordt tegelijk gezonden aan het Belgisch Staatsblad en [1 aan het bevoegde kantoor van de Algemene administratie van de Patrimoniumdocumentatie]1. Het wordt bindend de dag waarop het bij wege van vermelding wordt bekendgemaakt in het Belgisch Staatsblad.
Ten aanzien van de overheden en personen bedoeld in artikel 229, � 1, is het besluit bindend te rekenen van de kennisgeving ervan, indien deze aan de bekendmaking in het Belgisch Staatsblad voorafgaat.
Het plan tot afbakening van de vrijwaringszone wordt in het Belgisch Staatsblad bekendgemaakt. Dit geldt eveneens voor het plan tot afbakening van het geheel, van het landschap of van de archeologische vindplaats. (508)
----------
(1)<ORD 2018-03-01/09, art. 11, 024; Inwerkingtreding : 01-01-2018>
Afdeling II. - Gevolgen van de bescherming.
```

### brussels-planning-code-cobat-2004 p-f155e2b972acac8cbb4fc2ae (context by lk-5b69c512-b07a-432c-91b6-0944c801e52c, lk-74ac8214-e3b5-4b52-a928-19a66cf1a2cb, lk-d22378bb-cc9b-4783-9e04-b51919e8763d)

```text
Art. 299.De goederen die behoren tot het beschermde onroerende erfgoed en die worden geschonken aan het Gewest of aan de stichtingen die het statuut hebben van instelling van openbaar nut, zoals bedoeld in de wet van 27 [1 juni]1 1921, worden vrijgesteld van rechten van successie, en van overgang bij overlijden, op voorwaarde dat ze in het Gewest zijn gelegen en volgens de criteria van artikel 5 van de bijzondere wet van 16 januari 1989 op de financiering van de Gemeenschappen en de Gewesten.
In geval van ontbinding van de instelling van openbaar nut, worden de tot het onroerende erfgoed behorende goederen die aan die instelling zijn vermaakt eigendom van het Gewest, niettegenstaande de eventuele statutaire bepalingen.
De krachtens de vorige leden vermaakte goederen zijn onvervreemdbaar en onoverdraagbaar. (652)
----------
(1)<ORD 2017-11-30/19, art. 217, 025; Inwerkingtreding : 01-09-2019>
TITEL X. - MISDRIJVEN EN STRAFBEPALINGEN.
HOOFDSTUK I. - Misdrijven.
Afdeling I. - Handelingen die als misdrijf gelden.
```

### brussels-planning-code-cobat-2004 p-3d1af81072f7a12b6fe5693c (cited by lk-5b69c512-b07a-432c-91b6-0944c801e52c, lk-6690c8fa-1994-48f7-abd7-74be22a8134f, lk-74ac8214-e3b5-4b52-a928-19a66cf1a2cb, lk-d22378bb-cc9b-4783-9e04-b51919e8763d)

```text
Art. 300.Volgende handelingen gelden als misdrijf :
1� [5 de akten en werkzaamheden uitvoeren als bedoeld in de artikelen 98 en 103 zonder voorafgaandelijke vergunning [6 ...]6, of na het verstrijken van de vergunning [6 ...]6;]5
2� [6 uit hoofde van de overtreder]6 handelingen voortzetten [6 of]6 werken in stand houden die zonder vergunning of na het verstrijken van de geldigheidsduur of na de vernietiging van deze vergunning werden uitgevoerd;
[6 2� /1 uit hoofde van elke andere persoon dan de overtreder bedoeld in het 1�, willens en wetens handelingen voortzetten en werken in stand houden die zonder vergunning of na het verstrijken van de geldigheidsduur of na de vernietiging van deze vergunning werden uitgevoerd.
Deze inbreuk verjaart tien jaar na de datum van ontvangst door de betrokkene van het proces-verbaal dat jegens hem is opgesteld met toepassing van artikel 300/1;]6
3� [6 op welke wijze dan ook inbreuk te plegen op de verordenende voorschriften van de in titel II beoogde plannen, de stedenbouwkundige verordeningen of de geldende vergunningen, met uitzondering van het feit geen stedenbouwkundige lasten gerealiseerd te hebben die zijn opgelegd krachtens artikel 100 of 112;
3� /1 een bekendmaking te doen die niet overeenstemt met de bepalingen van de artikelen 280, 281 en 281/1;]6
4� de bepalingen [2 van het artikel 194/2]2 niet in acht nemen.
5� [6 wanneer een goed is ingeschreven op de bewaarlijst of beschermd is of, vanaf de dag die is bepaald overeenkomstig artikel 219 of 236, wanneer een goed het voorwerp is van een procedure tot inschrijving op de bewaarlijst of van een beschermingsprocedure :
a) verzuimen om het goed in goede staat te houden, zoals is bepaald in de artikelen 214 en 231, of werken uitvoeren die in strijd zijn met artikel 232;
b) de bijzondere behoudsvoorwaarden die zijn voorgeschreven krachtens artikel 214 niet naleven;
c) de vrijwaringszone die is vastgelegd krachtens artikel 228, waarop de in artikel 237 voorziene formaliteiten van toepassing zijn, niet respecteren;
d) de verordenende voorschriften van een beheersplan voor erfgoed zoals bedoeld in hoofdstuk VIbis van titel V niet naleven;
e) zich niet houden aan de vereisten van artikel 217;
f) zich niet houden aan de kennisgevingsplicht die is voorgeschreven door de artikelen 210, � 4, 212, � 2, 223, � 2 en 229, � 2;]6
9� [2 wanneer iemand]2, zonder de erkenning bedoeld in artikel 243, � 1, of zonder de in artikel 243, � 2, bedoelde voorafgaande machtiging of met overtreding van de in deze machtiging gestelde voorwaarden, peilingen of opgravingen uitvoert;
10� [2 wanneer iemand]2 de in toepassing van de artikelen 244 tot 246 uit te voeren peilingen of opgravingen verhindert;
11� [2 wanneer de ontdekker de in artikel 246 bedoelde aangifte vergeet te doen;]2
12� [2 wanneer de eigenaar of de houder van de vergunning]2 de in de artikelen 244 � 1, vierde lid en � 2, tweede lid, 245 � 3, derde lid en 246, � 2, [2 derde lid]2 bedoelde kennisgevingen vergeet te doen;
13� [2 het niet in acht nemen van de bepalingen van Hoofdstuk II van Titel IX betreffende de belasting op de sites die ingeschreven zijn in de inventaris van de niet-uitgebate bedrijfsruimten]2 met frauduleuze bedoelingen of met de bedoeling schade te berokkenen.
```

### brussels-planning-code-cobat-2004 p-f48f3c2f1b6257a58dd0d3fe (cited by lk-5b69c512-b07a-432c-91b6-0944c801e52c, lk-6690c8fa-1994-48f7-abd7-74be22a8134f, lk-74ac8214-e3b5-4b52-a928-19a66cf1a2cb, lk-d22378bb-cc9b-4783-9e04-b51919e8763d)

```text
[1 14� het feit dat op enigerlei wijze afbreuk wordt gedaan aan de artikelen 263, 264, eerste lid, [4 ...]4 en 269, � 1, eerste en derde lid, en � 2.]1 (654)
[4 15� wanneer een overtreder handelingen of werken in stand houdt na afloop van de termijn die door de rechtbank of de sanctionerende ambtenaar is toegekend om de plaats in haar vroegere staat te herstellen of een einde te maken aan het misdrijf, of wanneer hij de inrichtingswerken niet uitvoert binnen de termijn opgelegd door de rechtbank waartoe hij werd veroordeeld in toepassing van artikelen 307 of 310 of met toepassing van artikel 1 van de wet van 12 januari 1993 betreffende een vorderingsrecht inzake bescherming van het leefmilieu;
16� werken of handelingen voortzetten met overtreding van het bevel tot staking of van de bekrachtigingsbeslissing zoals bedoeld in artikel 302;
17� de belemmering van het in artikel 301 bedoelde recht van huiszoeking of het verzet tegen de maatregelen en/of het verbreken van de verzegeling zoals bedoeld in artikel 303;]4
[6 18� voor de vergunningaanvrager of de opsteller van de voorafgaande milieueffectbeoordeling betreffende een vergunningsaanvraag, het niet naleven van de verplichtingen inzake de voorafgaande milieueffectbeoordeling die worden opgelegd door titel IV, hoofstuk III, afdeling II, Onderafdeling I van dit Wetboek.]6
----------
(1)<ORD 2009-03-19/43, art. 18, 004; Inwerkingtreding : 17-04-2009>
(2)<ORD 2009-05-14/09, art. 113, 005; Inwerkingtreding : 01-01-2010>
(3)<ORD 2013-03-15/02, art. 15, 011; Inwerkingtreding : 01-05-2013>
(4)<ORD 2014-04-03/22, art. 10, 016; Inwerkingtreding : 01-08-2014>
(5)<ORD 2014-05-08/48, art. 12, 017; Inwerkingtreding : 01-07-2014>
(6)<ORD 2017-11-30/19, art. 218, 025; Inwerkingtreding : 01-09-2019>
Afdeling II. - Vaststelling van de misdrijven.
```

### brussels-planning-code-cobat-2004 p-9be592589690f944d17368e4 (context by lk-5b69c512-b07a-432c-91b6-0944c801e52c, lk-6690c8fa-1994-48f7-abd7-74be22a8134f, lk-74ac8214-e3b5-4b52-a928-19a66cf1a2cb, lk-d22378bb-cc9b-4783-9e04-b51919e8763d)

```text
Art. 300/1. [1 Onverminderd de vordering bedoeld in artikel 310 leiden de misdrijven vermeld in artikel 300 hetzij tot strafrechtelijke vervolging overeenkomstig hoofdstuk II, hetzij tot een administratieve geldboete overeenkomstig hoofdstuk V van deze titel.
Elk proces-verbaal waarin een misdrijf bedoeld in artikel 300 wordt vastgesteld, wordt binnen tien dagen na de vaststelling van het misdrijf per aangetekende zending verstuurd naar de procureur des Konings en naar de sanctionerende ambtenaar bedoeld in artikel 313/3.
De procureur des Konings geeft de sanctionerende ambtenaar binnen vijfenveertig dagen nadat het proces-verbaal is verzonden kennis van zijn beslissing om de vermoedelijke dader van het misdrijf al dan niet te vervolgen.
De beslissing van de procureur des Konings om de overtreder te vervolgen, sluit de toepassing van een administratieve geldboete uit.
De beslissing van de procureur des Konings om de overtreder niet te vervolgen, of het ontbreken van een beslissing binnen de krachtens het derde lid toegekende termijn maakt de toepassing van een administratieve geldboete mogelijk.
De termijn bedoeld in het derde lid wordt geschorst indien de procureur des Konings zijn beslissing om een aanvullend onderzoek te bevelen binnen deze termijn aan de sanctionerende ambtenaar bekendmaakt, teneinde hem toe te staan met alle kennis van zaken te kunnen beoordelen of de overtreder moet worden vervolgd of om hem voor te stellen een einde te maken aan de strafvordering met toepassing van artikelen 216bis en 216ter van het Wetboek van Strafvordering.]1
----------
(1)<Ingevoegd bij ORD 2014-04-03/22, art. 11, 016; Inwerkingtreding : 01-08-2014>
```

### brussels-planning-code-cobat-2004 p-c2065c1bcfce6a88fde53529 (cited by lk-6690c8fa-1994-48f7-abd7-74be22a8134f)

```text
Art. 301.Behalve de ambtenaren van gerechtelijke politie, zijn de ambtenaren en beambten belast met het beheer en de politie over de wegen, de door de Regering aangewezen technische ambtenaren en beambten van de gemeenten en van het Gewest, bevoegd om de [2 in het artikel 300]2 omschreven misdrijven op te sporen en bij proces-verbaal vast te stellen.
De genoemde ambtenaren en beambten hebben toegang tot de bouwplaats en de gebouwen om alle nodige opsporingen en vaststellingen te verrichten. [1 Ze mogen alle inlichtingen opvragen die betrekking hebben op die opsporingen en vaststellingen [2 en iedere persoon ondervragen over alles wat nuttig is om te weten bij de uitvoering van hun opdracht en in verband met deze onderzoeken en vaststellingen.]2 ]1
Wanneer deze verrichtingen de kenmerken van een huiszoeking dragen, mogen ze door de ambtenaren en beambten enkel worden uitgevoerd indien er aanwijzingen voor het bestaan van een misdrijf zijn en [1 de persoon die aanwezig is ter plaatse daarvoor toestemming heeft gegeven of]1 op voorwaarde dat de politierechter hen daartoe heeft gemachtigd.
[3 Voor de ambtenaren en beambten die ze krachtens het eerste lid dient aan te stellen, kan de Regering de voorwaarden vaststellen waaraan ze moeten voldoen om te kunnen worden aangesteld.]3
[2 ...]2
----------
(1)<ORD 2009-05-14/09, art. 114, 005; Inwerkingtreding : 01-01-2010>
(2)<ORD 2014-04-03/22, art. 12, 016; Inwerkingtreding : 01-08-2014>
(3)<ORD 2017-11-30/19, art. 220, 025; Inwerkingtreding : 01-09-2019>
Afdeling III. - Vaststelling van de misdrijven.
```

### brussels-planning-code-cobat-2004 p-285c6a3bf0e9520ae1c7fbe7 (cited by lk-6690c8fa-1994-48f7-abd7-74be22a8134f)

```text
Art. 302.De in artikel 301, eerste lid, bedoelde ambtenaren en beambten kunnen mondeling ter plaatse de onmiddellijke staking van de werken of van het invoeren van handelingen gelasten wanneer zij vaststellen dat deze een misdrijf vormen in toepassing van artikel 300.
Het bevel tot staking van de handelingen of van de werken moet op straffe van verval bekrachtigd worden door de burgemeester of de gemachtigde ambtenaar.
Het in artikel 301, eerste lid, bedoelde proces-verbaal van vaststelling en de bekrachtigingsbeslissing worden binnen tien dagen bij een ter post aangetekende brief met ontvangstbewijs of bij gerechtsdeurwaardersexploot ter kennis gebracht van de opdrachtgever en van de persoon of de aannemer die het werk of de handelingen uitvoert.
[1 Tegelijkertijd wordt een afschrift van deze documenten naar de gemachtigde ambtenaar gezonden [2 , alsook naar de sanctionerende ambtenaar en de gemeente op het grondgebied waarvan het goed is gelegen indien de documenten niet van haar diensten of instellingen afkomstig zijn]2 .]1
De betrokkene kan in kortgeding de opheffing van de maatregel vorderen tegen het Gewest of de gemeente, naargelang de bekrachtigingsbeslissing uitgaat van de gemachtigde ambtenaar of van de burgemeester. De vordering wordt gebracht voor de voorzitter van de rechtbank van eerste aanleg in het ambtsgebied waarvan het werk en de handeling werden uitgevoerd. Boek II, Titel VI, van het Gerechtelijk Wetboek is van toepassing op de inleiding en de behandeling van de vordering. (658)
----------
(1)<ORD 2009-05-14/09, art. 115, 005; Inwerkingtreding : 01-01-2010>
(2)<ORD 2014-04-03/22, art. 13, 016; Inwerkingtreding : 01-08-2014>
```

### brussels-planning-code-cobat-2004 p-4802489ed9797f53ca9bb29e (cited by lk-6690c8fa-1994-48f7-abd7-74be22a8134f)

```text
Art. 303. De voornoemde ambtenaren en beambten zijn gerechtigd tot het treffen van alle maatregelen, verzegeling inbegrepen, om te voorzien in de toepassing van het bevel tot staking of van de bekrachtigingsbeslissing. (660)
```

### brussels-planning-code-cobat-2004 p-06b38a4961eb1cb911c05dfd (context by lk-6690c8fa-1994-48f7-abd7-74be22a8134f)

```text
Art. 304.
<Opgeheven bij ORD 2014-04-03/22, art. 14, 016; Inwerkingtreding : 01-08-2014>
Afdeling IV. - Ambtshalve uitvoering.
```

### brussels-planning-code-cobat-2004 p-7847750ecea0de5632fed44c (context by lk-6690c8fa-1994-48f7-abd7-74be22a8134f)

```text
Art. 300/2. [1 De ambtenaren bedoeld in artikel 301, eerste lid, zijn ook gemachtigd om bij proces-verbaal het einde van de overenkomstig artikelen 300/1 en 301 vastgestelde inbreuken vast te stellen.
Elk proces-verbaal tot vaststelling van het einde van een inbreuk wordt binnen tien dagen na de vaststelling aangetekend verzonden naar de overtreder, naar de Procureur des Konings en naar de sanctionerende ambtenaar als bedoeld in artikel 313/3.]1
----------
(1)<Ingevoegd bij ORD 2017-11-30/19, art. 219, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004 p-8db9b7e39a8df7f54213b013 (context by lk-9d18b865-dd40-4f00-9250-88f7a78b68e0)

```text
Art. 231. De artikelen 214, 217 en 218 zijn van toepassing op de gevolgen van de bescherming. (510)
```

### brussels-planning-code-cobat-2004 p-1e92b45d5211460577d7ace8 (cited by lk-9d18b865-dd40-4f00-9250-88f7a78b68e0)

```text
Art. 232. Het is verboden :
1� een goed dat behoort tot het beschermde onroerende erfgoed gedeeltelijk of volledig af te breken;
2� een dergelijk goed te gebruiken of het gebruik ervan zodanig te wijzigen dat het zijn waarde verliest volgens de maatstaven bepaald in artikel 206, 1�;
3� in een dergelijk goed werkzaamheden uit te voeren zonder rekening te houden met bijzondere behoudsvoorwaarden;
4� een goed dat behoort tot het beschermd onroerend erfgoed gedeeltelijk of volledig te verplaatsen, tenzij de materi�le vrijwaring van het goed dit absoluut vereist en op voorwaarde dat de nodige garanties voor de afbraak, het overbrengen en de wederopbouw ervan op een geschikte plaats genomen zijn.
[1 De Regering kan evenwel de gedeeltelijke afbraak van een beschermde archeologische vindplaats toestaan binnen de perken die noodzakelijk zijn voor de opgravingen die op deze plaats uitgevoerd dienen te worden.]1 (512)
----------
(1)<ORD 2009-05-14/09, art. 109, 005; Inwerkingtreding : 01-01-2010>
```

### brussels-planning-code-cobat-2004 p-8a756be5d69807e06d93d6ae (context by lk-b2c970c1-7804-4d19-a7c2-2bb7b87ce335)

```text
Art. 190/1. [1 � 1. Voor de toepassing van dit artikel moet worden verstaan onder:
1� "wettige activiteit": de uitbating van de inrichting die geluidsoverlast veroorzaakt conform de bestemming ervan in de zin van artikel 98, � 1, 5�, a);
2� "beoogde inrichting die geluidsoverlast veroorzaakt": de discotheken, muziekhallen, feestzalen en concertzalen, waar zich clubbing-activiteiten kunnen voordoen, zoals bedoeld in de rubrieken 135A en 135B van de bijlage bij het besluit van de Brusselse Hoofdstedelijke Regering van 4 maart 1999 tot vaststelling van de ingedeelde inrichtingen van klasse IB, II en III met toepassing van artikel 4 van de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen, en de inrichtingen waar zich clubbing-activiteiten kunnen voordoen bedoeld in de rubriek 135C van dezelfde bijlage, met uitzondering van tijdelijke inrichtingen en evenementen buiten.
Met clubbing wordt de nachtelijke praktijk bedoeld, meestal tussen 22.00 uur en 8.00 uur, van het uitgaan naar een publiek toegankelijke inrichting om zich te amuseren, collectief naar muziek te luisteren, te dansen en te interageren met andere mensen. Om clubbing mogelijk te maken, zijn een dansvloer en een muzikale programmering met versterkt geluid onontbeerlijk;
3� "straal van twintig meter": de straal van twintig meter wordt berekend tussen de perimeters van de kadastrale planpercelen van het betrokken gebouw en de beoogde inrichting die geluidsoverlast veroorzaakt;
De Regering is gemachtigd om de straal van twintig meter geval per geval op nauwkeurige en gemotiveerde wijze uit te breiden vanwege de bijzondere ligging van het betrokken gebouw en de beoogde inrichting die geluidsoverlast veroorzaakt.
� 2. Elke aanvraag voor een stedenbouwkundige vergunning voor handelingen en werken die ertoe strekken een beoogde inrichting die geluidsoverlast veroorzaakt te bouwen of grondig te renoveren, bevat afdoende maatregelen om de geluidsoverlast die het project zou kunnen veroorzaken voor naburige wettige activiteiten binnen een straal van twintig meter errond te voorkomen of te verminderen, met inachtneming van de toepasselijke normen inzake versterkt geluid en buurtlawaai.
De normen inzake versterkt geluid zijn vastgelegd in het besluit van de Brusselse Hoofdstedelijke Regering van 26 januari 2017 tot vaststelling van de voorwaarden voor het verspreiden van versterkt geluid in voor publiek toegankelijke inrichtingen.
De normen inzake buurtlawaai zijn vastgelegd in het besluit van de Brusselse Hoofdstedelijke Regering van 21 november 2002 betreffende de strijd tegen buurtlawaai en het besluit van de Brusselse Hoofdstedelijke Regering van 21 november 2002 betreffende de strijd tegen de geluids- en trillingenhinder voortgebracht door de ingedeelde inrichtingen.
� 3. Elke aanvraag voor een stedenbouwkundige vergunning voor een volledige of gedeeltelijke woon- en/of hotelbestemming die betrekking heeft op een project voor bouw, afbraak-wederopbouw of grondige renovatie voorziet in aangepaste en effectieve maatregelen om de geluidsoverlast van naburige wettige activiteiten van de beoogde inrichtingen die geluidsoverlast veroorzaken in een straal van twintig meter rond het project te voorkomen of te beperken, om de toekomstige bewoners ertegen te beschermen met inachtneming van de toepasselijke geluidsnormen voor buurtlawaai.
Onder "grondige renovatie" wordt verstaan een substanti�le wijziging van een gebouw waarvan enkel de structuur of het geraamte behouden blijft.
� 4. De Regering kan de handelingen en werken preciseren die binnen het toepassingsgebied van de paragrafen 2 en 3 vallen en/of de handelingen en werken bepalen die wegens hun geringe omvang of het gebrek aan relevantie van deze vereiste voor de desbetreffende handelingen en werken, niet binnen het toepassingsgebied van de paragrafen 2 en 3 vallen.]1
----------
(1)<Ingevoegd bij ORD 2026-06-18/03, art. 3, 031; Inwerkingtreding : 06-07-2026>
```

### brussels-planning-code-cobat-2004 p-7189edd1c71d96e5fd760930 (cited by lk-b2c970c1-7804-4d19-a7c2-2bb7b87ce335)

```text
Art. 191.[1 � 1. De vergunnende overheid kan voorwaarden opleggen die wijzigingen aan de vergunningsaanvraag impliceren.
De termijn waarbinnen de vergunnende overheid haar beslissing moet meedelen overeenkomstig artikel 156, 178, 178/2 of 188/3, wordt opgeschort vanaf de verzending, door de overheid aan de aanvrager, van het verzoek om de vergunningsaanvraag te wjzigen.
� 2. De aanvrager stelt de vergunnende overheid in kennis van de gewijzigde aanvraag, binnen de zes maanden gerekend vanaf de verzending van het in � 1, tweede lid bedoelde verzoek. Bij ontstentenis, mag de vergunnende overheid een beslissing nemen over de aanvraag in haar ongewijzigde vorm.
� 3. Binnen de dertig dagen na ontvangst van de gewijzigde aanvraag, gaat de vergunnende overheid na of het dossier volledig is en of de gewijzigde aanvraag opnieuw moet onderworpen worden aan onderzoekshandelingen, volgens de voorwaarden bedoeld in � 4 en stuurt ze de aanvrager bij aangetekende brief een ontvangstbewijs als het dossier volledig is. In het andere geval, laat ze aan de aanvrager onder dezelfde voorwaarden weten dat zijn dossier niet volledig is, met vermelding van de ontbrekende documenten of inlichtingen; de vergunnende overheid levert het ontvangstbewijs af binnen dertig dagen vanaf de ontvangst van deze documenten of inlichtingen.
Indien de aanvrager binnen zes maanden na kennisgeving van het onvolledige karakter van het dossier, geen enkel van de ontbrekende documenten of inlichtingen meedeelt, dan vervalt de vergunningsaanvraag. Indien de aanvrager een deel van deze documenten meedeelt, zijn de bepalingen van deze paragraaf opnieuw van toepassing.
Indien het ontvangstbewijs niet is verzonden of de onvolledigheid van het dossier niet is meegedeeld binnen de in het eerste lid bedoelde termijnen, wordt de in � 1, tweede lid bedoelde opschorting opgeheven en begint de termijn waarbinnen de vergunnende overheid haar beslissing moet meedelen overeenkomstig artikel 156, 178, 178/2 of 188/3 opnieuw te lopen vanaf de dag volgend op het verstrijken van de in het eerste lid bedoelde termijn.
� 4. Wanneer de wijzigingen geen invloed hebben op het voorwerp van het project, van bijkomstig belang zijn en bedoeld zijn om tegemoet te komen aan de bezwaren die het oorspronkelijk project opriep, of wanneer ze de afwijkingen van het oorspronkelijk project bedoeld in artikel 126 � 11 uit de aanvraag willen schrappen, dan neemt de vergunnende overheid een beslissing over de gewijzigde aanvraag, zonder dat deze opnieuw moet worden onderworpen aan de reeds uitgevoerde onderzoekshandelingen.
De in � 1, tweede lid bedoelde opschorting wordt opgeheven op de datum van verzending van het ontvangstbewijs van het volledige dossier, bedoeld in � 3, en de termijn waarbinnen de vergunnende overheid haar beslissing moet meedelen overeenkomstig artikel 156, 178, 178/2 of 188/3 begint opnieuw te lopen.
� 5. Wanneer de wijzigingen die in het project werden aangebracht op initiatief van het college van burgemeester en schepenen of de gemachtigde ambtenaar niet voldoen aan de in � 4 bedoelde voorwaarden, dan wordt de gewijzigde aanvraag opnieuw onderworpen aan onderzoekshandelingen die de vergunnende overheid bepaalt.
In dat geval, vervalt de in � 1, tweede lid bedoelde opschorting en begint, in afwijking van artikelen 156 en 178, 178/2, de termijn waarbinnen het college van burgemeester en schepenen of de gemachtigde ambtenaar zijn beslissing openbaar moet maken, pas te lopen vanaf de verzending van het ontvangstbewijs zoals bedoeld in � 3.
� 6. In afwijking van de voorgaande paragrafen, wanneer de Regering de aanvrager wenst te verzoeken om in de vergunningsaanvraag wijzigingen aan te brengen die niet voldoen aan de in � 4 bedoelde voorwaarden, weigert zij de vergunning en verzoekt ze de aanvrager om een nieuwe vergunningsaanvraag in te dienen bij de in eerste instantie bevoegde vergunnende overheid.]1
----------
(1)<ORD 2017-11-30/19, art. 168, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004 p-371f92e2ff434ace082234ce (context by lk-b2c970c1-7804-4d19-a7c2-2bb7b87ce335)

```text
Art. 192.Aan de vergunning kan een planning worden gekoppeld waarin de volgorde wordt opgelegd waarin de toegelaten werken, daarin begrepen de eventuele stedenbouwkundige lasten, moeten worden uitgevoerd en de termijn waarin aan de voorwaarden van de vergunning en de stedenbouwkundige lasten moet worden voldaan.
De naleving van de planning kan worden verzekerd door financi�le waarborgen. Wanneer de planning niet wordt nageleefd, zijn de financi�le waarborgen verworven door de overheid die de vergunning heeft afgegeven. In dat geval zal het bedrag van deze waarborg bij voorrang worden gebruikt op de site van het prijsgegeven project, in overleg met de betrokken gemeente.
In geval van onvoorziene omstandigheden en op een met redenen omkleed verzoek van de vergunninghouder, kan de planning worden herzien door de overheid die de vergunning heeft afgegeven.
[1 Wanneer de vergunning wordt afgeleverd om een einde te maken aan ��n van de in artikel 300 bedoelde misdrijven, regelt deze de termijn waarbinnen de werken die nodig zijn om een einde te maken aan het misdrijf opgestart en voltooid dienen te worden.]1 (402)
----------
(1)<ORD 2014-04-03/22, art. 6, 016; Inwerkingtreding : 01-08-2014>
```

### brussels-planning-code-cobat-2004 p-1981bd5950ac40bdf5fd05dd (context by lk-bab03e64-b5f4-4431-b2f2-97666a04b421)

```text
Art. 176.[1 De vergunningsaanvraag alsmede een volledig dossier overeenkomstig artikel 124, worden bij aangetekende brief aan de gemachtigde ambtenaar toegezonden of ter attentie van de gemachtigde ambtenaar afgegeven bij zijn administratie. In het laatste geval wordt hiervoor onmiddellijk een afgiftebewijs afgeleverd.
Wanneer de aanvraag niet van rechtswege is onderworpen aan een milieueffectstudie zoals bedoeld in het Wetboek, gaat de gemachtigde ambtenaar vooraleer hij het ontvangstbewijs voor de vergunningsaanvraag aflevert, volgens de modaliteiten voorzien in artikel 61 van de ordonnantie van 1 maart 2012 betreffende het natuurbehoud, na of het project, afzonderlijk of in combinatie met andere plannen en projecten, significante gevolgen kan hebben voor een natuurreservaat, een bosreservaat of een Natura 2000-gebied. In dat geval verzoekt hij de aanvrager een passende beoordeling uit te voeren. Hiertoe kan hij het advies van het Brussels Instituut voor Milieubeheer vragen.
Binnen vijfenveertig dagen na ontvangst van de aanvraag zendt de gemachtigde ambtenaar aan de aanvrager bij ter post aangetekende brief een ontvangstbewijs, indien zijn dossier volledig is. Is dat niet het geval, dan stelt hij hem op dezelfde wijze in kennis dat zijn dossier niet volledig is met vermelding van de ontbrekende documenten of inlichtingen; de gemachtigde ambtenaar levert het ontvangstbewijs af binnen vijfenveertig dagen na ontvangst van deze documenten of inlichtingen.
Indien de aanvrager binnen zes maanden na ontvangst van de kennisgeving dat het dossier niet volledig is, geen enkel van de ontbrekende documenten of inlichtingen indient, vervalt de vergunningsaanvraag. Indien de aanvrager een deel van deze documenten meedeelt, zijn het derde lid en dit lid opnieuw van toepassing.
In de hypothese dat het dossier moet worden onderworpen aan een openbaar onderzoek overeenkomstig artikel 188/8, stuurt de gemachtigde ambtenaar de uitnodiging tot organisatie van het openbaar onderzoek naar het (de) betrokken college(s) van burgemeester en schepenen tegelijk met de verzending van het ontvangstbewijs van het volledige dossier.]1
----------
(1)<ORD 2017-11-30/19, art. 152, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004 p-055b33bd8ce6ffc0df4cf4c8 (cited by lk-bab03e64-b5f4-4431-b2f2-97666a04b421, lk-c1b779b8-8bc2-41a0-859b-4d054b46736c)

```text
Art. 176/1. [1 In het geval van een gemengd project, met name een project dat op het ogenblik van zijn indiening zowel een milieuvergunning met betrekking tot de installatie van klasse 1 A of 1 B als een stedenbouwkundige vergunning vereist :
1� moeten de aanvragen om stedenbouwkundig attest of om stedenbouwkundige vergunning [1 en om milieu-attest of milieuvergunning]1 gelijktijdig [1 bij de gemachtigde ambtenaar]1 worden ingediend, hetzij in de vorm van een milieuattest en stedenbouwkundig attest, hetzij in de vorm van een milieuvergunning en een stedenbouwkundige vergunning; [1 na ontvangst van de aanvragen, stuurt de gemachtigde ambtenaar de aanvraag om een milieuattest of om een milieuvergunning door naar het Brussels Instituut voor Milieubeheer;]1
2� is het dossier van de aanvraag om stedenbouwkundig attest of om stedenbouwkundige vergunning onvolledig bij gebrek aan indiening van de overeenkomstige aanvraag om milieuattest of milieuvergunning, vereist door de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen;
3� [1 elk van de in artikel 177, � 2 bedoelde besturen en instanties die worden geraadpleegd in het kader van de beide aanvragen, brengt een gezamenlijk advies uit over de beide aanvragen;]1
4� de aanvragen om stedenbouwkundige vergunning of stedenbouwkundig attest [1 en milieuvergunning of milieu-attest ]1 worden gezamenlijk onderworpen aan de speciale regelen van openbaarmaking [1 zodra deze vereiste van toepassing is op minstens een van de beide aanvragen]1;
5� de aanvragen om stedenbouwkundig attest of om milieuvergunning en milieuattest of milieuvergunning maken, [1 in voorkomend geval]1, [1 het voorwerp uit [1 een advies van de Dienst voor Brandbestrijding en Dringende Medische Hulp,]1 van ��n effectenverslag of van ��n voorbereidende nota op de effectenstudie, [1 ...]1 en ��n effectenstudie]1;
6� de bevoegde overheden gaan, krachtens dit Wetboek en de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen, [1 tegelijkertijd]1 over tot het onderzoek van de aanvragen om stedenbouwkundig attest of stedenbouwkundige vergunning en milieuattest of -vergunning; de Regering regelt de modaliteiten van deze samenwerking.
7� [1 De termijn voor de aflevering van de vergunning [1 of van het stedenbouwkundig attest]1, begint pas te lopen vanaf de datum van afgifte van het laatste ontvangstbewijs [1 van het volledige dossier]1 of de datum waarop dat ontvangstbewijs afgegeven had moeten zijn krachtens de vigerende regels van dit Wetboek of van de ordonnantie van 5 juni 1997 houdende de milieuvergunningen.]1
8� [1 ...]1
[1 9� wanneer de afleveringstermijn van de milieuvergunning wordt opgeschort in toepassing van de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen, wordt de afleveringstermijn van de stedenbouwkundige vergunning automatisch opgeschort gedurende dezelfde periode;
10� de aanvragen tot verlenging van de uitvoeringstermijn van de stedenbouwkundige vergunning en van de milieuvergunning, worden ingediend bij de gemachtigde ambtenaar.]1
Een afschrift van alle administratieve stukken of documenten die door [1 ...]1 de gemachtigde ambtenaar naar de aanvrager worden verstuurd, wordt tegelijkertijd door hen verzonden naar het Brusselse Instituut voor Milieubeheer dat bevoegd is om de milieuattesten en milieuvergunningen af te geven.
----------
(1)<Ingevoegd bij ORD 2017-11-30/19, art. 104,2�, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004 p-a51994d0af8062373c35767f (cited by lk-bab03e64-b5f4-4431-b2f2-97666a04b421, lk-c1b779b8-8bc2-41a0-859b-4d054b46736c)

```text
Art. 177.[1 � 1. Op hetzelfde moment dat het bewijs van ontvangst van het volledige dossier wordt verzonden, stuurt de gemachtigde ambtenaar een adviesaanvraag naar de besturen en de instellingen waarvan het advies vereist is met toepassing van het Wetboek of de toepassingsbesluiten ervan en hij voegt er een kopie van het aanvraagdossier bij.
� 2. Onder voorbehoud van � 4 moeten de volgende besturen en instellingen worden geraadpleegd in de volgende hypothesen :
1� de Dienst voor Brandbestrijding en Dringende Medische Hulp in alle gevallen;
2� de Koninklijke Commissie voor Monumenten en Landschappen, indien de aanvraag betrekking heeft op handelingen en werken betreffende de beschermde delen van een goed dat op de bewaarlijst ingeschreven is of beschermd is, of waarvoor de inschrijvings- of beschermingsprocedure geopend is; dit advies is in zoverre eensluidend voor de gemachtigd ambtenaar;
3� Brussel Mobiliteit, indien de aanvraag handelingen en werken aan wegen en openbare ruimten betreft zoals bedoeld in artikel 189/1. Het advies gaat over de overeenstemming van de aanvraag met het gewestelijke en het gemeentelijke mobiliteitsplan;
4� het Brussels Instituut voor Milieubeheer, indien de aanvraag :
a) betrekking heeft op een onroerend goed dat gelegen is in een gebied waar inrichtingen gevestigd kunnen worden die een hoog risico vormen voor personen, goederen of het leefmilieu in de zin van het samenwerkingsakkoord van 16 februari 2016 betreffende de beheersing van de gevaren van zware ongevallen waarbij gevaarlijke stoffen zijn betrokken, of nabij een dergelijke inrichting, of betrekking heeft op een dergelijke inrichting;
b) werd onderworpen aan een passende beoordeling van de effecten ervan in overeenstemming met de ordonnantie van 1 maart 2012 betreffende het natuurbehoud.
[2 c) betrekking heeft op handelingen en werken waarvoor uit het milieueffectenstudie of -rapport blijkt dat ze een invloed kunnen hebben op de ecologische en/of hydraulische kwaliteit van een onbevaarbare waterloop en/of een gewestelijke vijver in de zin van de ordonnantie van 16 mei 2019 houdende het beheer en de bescherming van onbevaarbare waterlopen en vijvers.]2
5� het college van burgemeester en schepenen. In afwijking van � 1, als de aanvraag is onderworpen aan een openbaar onderzoek, brengt het college van burgemeester en schepenen op eigen initiatief zijn advies uit na de afsluiting van dit onderzoek.
Indien de aanvraag aan een effectenstudie onderworpen werd en het project werd gewijzigd om rekening te houden met de aanbevelingen van deze studie, dan vraagt de gemachtigde ambtenaar een nieuw advies aan de besturen en de instellingen die voor de oorspronkelijke aanvraag werden geraadpleegd.
� 3. Indien, onder voorbehoud van de veronderstellingen bedoeld in het tweede lid, het geraadpleegde bestuur of instelling niet binnen de dertig dagen na ontvangst van de adviesaanvraag zijn advies naar de gemachtigde ambtenaar heeft verzonden of, in de hypothese bedoeld in � 2, 5�, indien het college van burgemeester en schepenen niet binnen vijfenveertig dagen na afsluiting van het openbaar onderzoek zijn advies naar de gemachtigde ambtenaar heeft verzonden, dan wordt de procedure voortgezet zonder dat enig advies dat na die termijn werd uitgebracht, in aanmerking moet worden genomen.
In afwijking van het eerste lid :
a) kan de vergunning niet worden uitgereikt zonder het advies van de Dienst voor Brandbestrijding en Dringende Medische Hulp. In dit verband :
- bepaalt de Regering in welke gevallen, vanwege de graad van complexiteit van het project op het vlak van brandpreventie, de termijn waarbinnen het advies moet worden verzonden, zestig dagen bedraagt;
- wordt de procedure, wanneer het advies niet wordt verzonden binnen de toepasselijke termijn, voortgezet en wordt de termijn waarbinnen de vergunnende overheid zich moet uitspreken over de aanvraag, verlengd met het aantal dagen vertraging die de Dienst voor Brandbestrijding en Dringende Medische Hulp heeft opgelopen bij het verzenden van zijn advies;
b) kunnen de Koninklijke Commissie voor Monumenten en Landschappen en Brussel Mobiliteit, elk voor wat hen betreft, binnen de in het eerste lid bedoelde termijn beslissen om een aanvullende studie te laten uitvoeren. In dat geval wordt hun een bijkomende termijn van zestig dagen gegeven om hun advies op te sturen. Indien deze termijn niet wordt gerespecteerd, wordt de procedure voortgezet zonder dat een laattijdig uitgebracht advies nog in aanmerking moet worden genomen.
� 4. De Regering kan, nadat ze het advies van de betrokken besturen en instellingen heeft verzameld, de lijst van handelingen en werken openbaar maken die wegens hun geringe omvang, of omdat ze niet relevant zijn voor de in beschouwing genomen handelingen en werken, volledig of gedeeltelijk vrijgesteld worden van het met toepassing van dit artikel vereiste advies.
� 5. De Regering kan de lijst vaststellen van de handelingen en werken die zijn vrijgesteld van de in artikel 188/7 bedoelde speciale regelen van openbaarmaking vanwege hun geringe omvang of omdat het geheel of een deel van deze regelen niet relevant is voor de beschouwde handelingen en werken.]1
----------
```

### brussels-planning-code-cobat-2004 p-8c0fe34c6958923cd04a73ba (context by lk-bd08bdf2-a975-4112-9314-e78c2afed52d)

```text
Art. 116/1.[1 Wanneer bij de afdeling administratieve geschillen van de Raad van State een beroep tot nietigverklaring wordt ingediend tegen een verkavelingsvergunning, wordt de vervaltermijn van deze vergunning van rechtswege geschorst vanaf de indiening van dit beroep tot de kennisgeving van de uiteindelijke beslissing. Indien de houder van de betwiste vergunning niet de hoedanigheid van partij heeft bij de procedure, stelt de overheid die de vergunning heeft uitgereikt, de houder in kennis van het einde van de schorsingsperiode van de vervaltermijn.
De vervaltermijn van de verkavelingsvergunning wordt eveneens van rechtswege geschorst wanneer een verzoek tot onderbreking van de handelingen en werken die door deze vergunning worden toegestaan met toepassing van artikel 105/1, hangende is voor een rechtscollege van de rechterlijke orde.]1
----------
(1)<ORD 2017-11-30/19, art. 94, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004 p-3a365ef4ac7f17a633c48b3c (cited by lk-bd08bdf2-a975-4112-9314-e78c2afed52d)

```text
Art. 116/2. [1 Indien handelingen of werken voor bodemsanering moeten worden uitgevoerd voor de uitvoering van de handelingen en werken vergund door de verkavelingsvergunning met toepassing van artikel 105/1, worden de vergunning en haar vervaltermijn van rechtswege geschorst tot het Brussels Instituut voor Milieubeheer heeft vastgesteld dat deze voorafgaande handelingen of werken naar behoren werden uitgevoerd.]1
----------
(1)<Ingevoegd bij ORD 2017-11-30/19, art. 95, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004 p-36da89fedce9b53a4fb49a0e (context by lk-bd08bdf2-a975-4112-9314-e78c2afed52d)

```text
Art. 117.Op verzoek van de vergunninghouder kan de vergunning met ��n jaar worden verlengd.
[1 De verlenging kan eveneens jaarlijks hernieuwd worden, telkens wanneer de aanvrager aantoont dat hij zijn vergunning door overmacht niet heeft kunnen aanwenden.]1
De aanvraag om verlenging of hernieuwing moet, op straffe van verval, minstens twee maanden v��r het verstrijken van de [2 ...]2 vervaltermijn gebeuren.
De verlenging [1 of hernieuwing]1 wordt door het college van burgemeester en schepenen verleend indien dit laatste de vergunning heeft verleend.
In de overige gevallen, [2 ...]2 wordt de verlenging [1 of hernieuwing]1 door de gemachtigde ambtenaar verleend.
Bij ontstentenis van een beslissing van de in het vierde en vijfde lid bedoelde overheden na het verstrijken van de [2 vervaltermijn]2, wordt de verlenging [1 of hernieuwing]1 geacht te zijn goedgekeurd.
De beslissing tot weigering van de verlenging [1 of hernieuwing] van de vergunning kan geen voorwerp zijn van [3 het in de artikelen 188/1 e.v. bedoeld beroep]3.
[1 Achtste lid opgeheven.]1 (252)
----------
(1)<ORD 2009-05-14/09, art. 36, 005; Inwerkingtreding : 01-01-2010>
(2)<ORD 2017-11-30/19, art. 96, 025; Inwerkingtreding : 01-09-2019>
(3)<ORD 2019-04-04/10, art. 19, 026; Inwerkingtreding : 01-09-2019>
[1 Onderafdeling V.]1 - Wijziging van de verkavelings vergunning.
----------
(1)<ORD 2017-11-30/19, art. 84, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004 p-6dd4f68b464701299c775730 (context by lk-c1b779b8-8bc2-41a0-859b-4d054b46736c)

```text
Art. 125.[1 Wanneer het college van burgemeester en schepenen de bevoegde overheid is voor het afleveren van de vergunning, wordt de aanvraag :
- ofwel ingediend in het gemeentehuis, waar hiervoor onmiddellijk een indieningsbewijs wordt afgeleverd;
- ofwel bij aangetekende brief gericht aan het college van burgemeester en schepenen.
Vooraleer de gemeente een ontvangstbewijs voor de vergunningsaanvraag aflevert, controleert zij :
- of de vraag uit hoofde van dit Wetboek onderworpen is aan een effectenbeoordeling;
- indien dit niet het geval is, en overeenkomstig de modaliteiten voorzien in artikel 61 van de ordonnantie van 1 maart 2012 betreffende het natuurbehoud, of het project, afzonderlijk of in combinatie met andere plannen en projecten, significante gevolgen kan hebben voor een natuurreservaat, een bosreservaat of een Natura 2000-gebied. In dat geval verzoekt zij de aanvrager om de vereiste passende beoordeling uit te voeren. Zij kan in dit verband het advies van het Brussels Instituut voor Milieubeheer vragen.
Binnen vijfenveertig dagen na ontvangst van de aanvraag, zendt de gemeente aan de aanvrager bij een aangetekende brief een ontvangstbewijs indien het dossier volledig is. Is dit niet het geval, deelt zij hem op dezelfde wijze mede dat zijn dossier niet volledig is met vermelding van de ontbrekende documenten of inlichtingen; de gemeente geeft het ontvangstbewijs af binnen vijfenveertig dagen na ontvangst van deze documenten of inlichtingen.
Indien de aanvrager binnen zes maanden na de kennisgeving dat het dossier niet volledig is, geen enkel van de ontbrekende documenten of inlichtingen bezorgd heeft, vervalt de vergunningsaanvraag. Indien de aanvrager een deel van deze documenten meedeelt, zijn de leden 3 en volgende van dit artikel opnieuw van toepassing.
Een kopie van de brief die de gemeente in toepassing van het vierde lid aan de aanvrager zendt, wordt gelijktijdig verzonden naar de gemachtigde ambtenaar.]1
----------
(1)<ORD 2017-11-30/19, art. 105, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004 p-8e907d820578e7b925178f6c (cited by lk-c1b779b8-8bc2-41a0-859b-4d054b46736c)

```text
Art. 126.[1 � 1. Gelijktijdig met de verzending van het ontvangstbewijs van het volledige dossier, richt het college van burgemeester en schepenen tot de besturen of instellingen van wie het advies vereist is volgens het Wetboek of zijn toepasselijke besluiten, een adviesaanvraag met als bijlage een afschrift van het volledige aanvraagdossier.
� 2. Onder voorbehoud van � 4, moeten de volgende besturen en instanties worden geraadpleegd in de volgende hypothesen :
1� de Dienst Brandbestrijding en Dringende Medische Hulp, in alle gevallen;
2� het Brussels Instituut voor Milieubeheer wanneer de aanvraag :
a) betrekking heeft op een goed in de nabijheid van een gebied waarin vestigingen kunnen komen die een zwaar risico inhouden voor de personen, goederen of het milieu in de zin van het samenwerkingsakkoord van 16 februari 2016 betreffende de beheersing van de gevaren van zware ongevallen waarbij gevaarlijke stoffen zijn betrokken, of in de nabijheid van een dergelijke vestiging, of ook nog betrekking heeft op een dergelijke vestiging;
b) werd onderworpen aan een passende beoordeling van haar effecten overeenkomstig de ordonnantie van 1 maart 2012 betreffende het natuurbehoud.
[2 c) betrekking heeft op handelingen en werken waarvoor uit het milieueffectenstudie of -rapport blijkt dat ze een invloed kunnen hebben op de ecologische en/of hydraulische kwaliteit van een onbevaarbare waterloop en/of een gewestelijke vijver in de zin van de ordonnantie van 16 mei 2019 houdende het beheer en de bescherming van onbevaarbare waterlopen en vijvers.]2
� 3. Onder voorbehoud van het tweede lid wordt, indien het bestuur of de geraadpleegde instelling het gevraagde advies niet binnen dertig dagen na ontvangst van de adviesaanvraag overzendt aan het college van burgemeester en schepenen, de procedure voortgezet zonder dat nog rekening moet worden gehouden met een advies dat buiten die termijn wordt overgezonden.
In afwijking van het eerste lid, kan de vergunning niet worden afgegeven zonder het advies van de Dienst voor Brandbestrijding en Dringende Medische Hulp. In dit verband :
- bepaalt de Regering in welke gevallen, vanwege de graad van complexiteit van het project op het vlak van brandpreventie, de termijn waarbinnen het advies moet worden verzonden zestig dagen bedraagt;
- wordt de procedure, wanneer het advies niet wordt verstuurd binnen de toepasbare termijn, voortgezet en wordt de termijn waarbinnen de vergunnende overheid zich moet uitspreken over de aanvraag verlengd met het aantal dagen vertraging dat de Dienst voor Brandbestrijding en Dringende Medische Hulp heeft opgelopen bij het verzenden van haar advies.
� 4. Nadat ze het advies van de betrokken besturen en instellingen heeft ingewonnen, kan de Regering de lijst vaststellen van de handelingen en werken die, wegens hun geringe omvang, of omdat ze niet relevant zijn voor de in beschouwing genomen handelingen en werken, volledig of gedeeltelijk vrijgesteld worden van het in toepassing van dit artikel vereiste advies van besturen of instellingen.
� 5. De Regering kan de lijst vaststellen van de handelingen en werken die zijn vrijgesteld van de in artikel 188/7 bedoelde speciale regelen van openbaarmaking vanwege hun geringe omvang of omdat het geheel of een deel van deze regelen niet relevant is voor de beschouwde handelingen en werken.
� 6. Wanneer de aanvraag wordt voorgelegd aan het advies van de overlegcommissie, verstuurt het college van burgemeester en schepenen aan de instellingen vertegenwoordigd in de overlegcommissie, gelijktijdig met het ontvangstbewijs van het volledige dossier, een afschrift van het aanvraagdossier.
� 7. Wanneer het advies van de overlegcommissie unaniem gunstig is, en gegeven in aanwezigheid van een afgevaardigde van het bestuur belast met stedenbouw, stemt de overlegcommissie in haar advies in voorkomend geval in met de afwijkingen bedoeld in � 11.
Het college van burgemeester en schepenen levert vervolgens de vergunning af op basis van het eensluidend advies van de overlegcommissie. De vergunning neemt de beschikking van het advies van de overlegcommissie over.
� 8. Wanneer het advies van de overlegcommissie unaniem ongunstig is, en gegeven in aanwezigheid van een afgevaardigde van het bestuur belast met stedenbouw, weigert het college van burgemeester en schepenen de vergunning. De weigeringsbeslissing neemt de beschikking van het advies van de overlegcommissie over.
� 9. Onder voorbehoud van � 4, wanneer er voor het grondgebied waar het goed is gelegen geen geldig bijzonder bestemmingsplan of geen niet-vervallen verkavelingsvergunning bestaat, wordt de aanvraag onderworpen aan het advies van de gemachtigde ambtenaar.
De gemeente maakt aan de gemachtigde ambtenaar, per aangetekende brief of per drager, alle documenten over die zijn aangeduid door de Regering en brengt de aanvrager van deze overdracht op de hoogte binnen de volgende termijn :
- wanneer de aanvraag niet is onderworpen aan de speciale regelen van openbaarmaking : tegelijk met de verzending van het ontvangstbewijs van het volledige dossier;
```

### brussels-planning-code-cobat-2004 p-5a66bcf47dd4333ca4a8ed9a (context by lk-c1b779b8-8bc2-41a0-859b-4d054b46736c)

```text
- wanneer de aanvraag is onderworpen aan de speciale regelen van openbaarmaking : binnen de tien dagen na het advies van de overlegcommissie of binnen de tien dagen na het verstrijken van de termijn waarbinnen de overlegcommissie haar advies moet uitbrengen of, wanneer dit advies niet vereist is, binnen de tien dagen na de afsluiting van het openbaar onderzoek.
De termijn waarbinnen de gemachtigde ambtenaar zijn advies moet overmaken aan het college van burgemeester en schepenen, bedraagt vijfenveertig dagen vanaf de ontvangst van de in het voorgaande lid bedoelde documenten. Bij ontstentenis wordt de procedure voortgezet zonder dat enig advies dat na die termijn werd uitgebracht in aanmerking moet worden genomen. Indien het advies van de gemachtigde ambtenaar wordt betekend binnen deze termijn, kan het college van burgemeester en schepenen de vergunning enkel afleveren met het eensluidende advies van de gemachtigde ambtenaar, daar de vergunning het beschikkende gedeelte moet omvatten van het advies van de gemachtigde ambtenaar.
In afwijking van het voorgaande lid, wanneer de aanvraag is onderworpen aan het advies van de overlegcommissie en als deze een gunstig advies heeft uitgebracht dat echter niet voldoet aan de vereisten van � 7, wordt de gemachtigde ambtenaar geacht om gunstig te staan tegenover de aanvraag indien hij, binnen acht dagen na de ontvangst van de in het tweede lid bedoelde documenten, het college van burgemeester en schepenen niet zijn beslissing heeft gestuurd om zijn met redenen omklede advies uit te brengen binnen de in het voorgaande lid gestelde termijn.
� 10. Wanneer de overlegcommissie niet instemt met de afwijkingen, bedoeld in � 11, worden ze toegestaan door de gemachtigde ambtenaar.
De gemachtigde ambtenaar spreekt zich uit over de afwijkingen onder dezelfde voorwaarden en binnen dezelfde termijn als deze bedoeld in � 9. Indien geen beslissing wordt genomen binnen de gestelde termijn, worden de afwijkingen als geweigerd beschouwd.
� 11. In toepassing van de �� 7 en 10 kan worden afgeweken mits uitdrukkelijke motivering :
1� van de voorschriften van een bijzonder bestemmingsplan of een verkavelingsvergunning voor zover deze afwijkingen geen afbreuk doen aan de wezenlijke gegevens van het plan of van de vergunning, waaronder de bestemmingen, en de vergunningsaanvraag voorafgaandelijk aan de in artikel 188/7 bedoelde speciale regelen van openbaarmaking werd onderworpen.
Een afwijking met betrekking tot de plaatsing of de omvang van de bouwwerken in een gebied kan een afwijking van de bestemming van een aangrenzend gebied met zich meebrengen, in zoverre zij de wezenlijke kenmerken van het aangrenzend gebied niet in gevaar brengt.
2� van de voorschriften van de stedenbouwkundige verordeningen, de bouwverordeningen of de verordeningen betreffende de achteruitbouwstroken voor zover, wanneer de afwijking betrekking heeft op de omvang, de plaatsing en de esthetische aard van de bouwwerken, de vergunningsaanvraag voorafgaandelijk onderworpen werd aan de speciale regelen van openbaarmaking, bedoeld in artikel 188/7.
3� [3 de reglementaire voorschriften van het Gewestelijk mobiliteitsplan, op voorwaarde dat deze afwijking door Brussel Mobiliteit is goedgekeurd.]3]1
----------
(1)<ORD 2017-11-30/19, art. 106, 025; Inwerkingtreding : 01-09-2019>
(2)<ORD 2019-05-16/65, art. 23, 027; Inwerkingtreding : 01-01-2020>
(3)<ORD 2023-10-13/20, art. 36, 030; Inwerkingtreding : 24-12-2023>
```

### brussels-planning-code-cobat-2004 p-d4763ce615c6465e17ca8d00 (context by lk-c1b779b8-8bc2-41a0-859b-4d054b46736c)

```text
(1)<ORD 2017-11-30/19, art. 153, 025; Inwerkingtreding : 01-09-2019>
(2)<ORD 2019-05-16/65, art. 24, 027; Inwerkingtreding : 01-01-2020>
```

### brussels-planning-code-cobat-2004 p-924759a41fc0c37660bf7eab (context by lk-c1b779b8-8bc2-41a0-859b-4d054b46736c)

```text
Art. 197/20. [1 In het geval dat de aanvraag niet elektronisch wordt ingediend, geeft de aanvrager bij de indiening van de aanvraag uitdrukkelijk aan of hij ermee instemt dat elke latere communicatie over zijn aanvraag langs elektronische weg plaatsvindt overeenkomstig de ordonnantie van 13 februari 2014 betreffende de communicatie langs elektronische weg in het kader van de betrekkingen met de overheden van het Brussels Hoofdstedelijk Gewest. Wanneer de aanvrager van de vergunning die communicatiewijze heeft gekozen, wordt die communicatiewijze gebruikt voor alle communicatie, adviezen en betekeningen die door het bestuur aan de aanvrager van de vergunning worden toegezonden.]1
----------
(1)<Ingevoegd bij BESL 2026-07-09/28, art. 5, 032; Inwerkingtreding : 20-08-2026>
```

### brussels-planning-code-cobat-2004 p-2d53381212edcff5113b3b4d (cited by lk-c1b779b8-8bc2-41a0-859b-4d054b46736c)

```text
Art. 197/21. [1 Voor de in artikel 197/19, 1� tot en met 3� bedoelde aanvragen, betekent de gemachtigde ambtenaar zijn beslissing tot het verlenen of weigeren van de vergunning binnen een termijn van dertig dagen na de verzending van het in artikel 176, derde lid, bedoelde ontvangstbewijs of, bij gebreke daarvan, na het verstrijken van de in die bepaling bedoelde termijn voor verzending.
Voor de in artikel 197/19, 4� bedoelde aanvragen, betekent de gemachtigde ambtenaar zijn beslissing tot het verlenen of weigeren van de vergunning binnen een termijn van negentig dagen na de verzending van het in artikel 176, derde lid, bedoelde ontvangstbewijs of, bij gebreke daarvan, na het verstrijken van de in die bepaling bedoelde termijn voor verzending.
De artikelen 177/1, 178, � 2, tweede lid, en 191 zijn niet van toepassing tijdens de behandeling van de aanvraag.
In afwijking van de artikelen 126, � 11, 177, � 2, 207 � 3 en 237 � 1, wordt de aanvraag, voor de in artikel 197/19, 1� tot en met 3� bedoelde aanvragen, niet voorgelegd aan de besturen en adviesinstanties of, in voorkomend geval, aan de speciale regelen van openbaarmaking bedoeld in artikel 188/7.]1
----------
(1)<Ingevoegd bij BESL 2026-07-09/28, art. 5, 032; Inwerkingtreding : 20-08-2026>
```

### brussels-planning-code-cobat-2004 p-db949777b8ed824b76538354 (context by lk-c1b779b8-8bc2-41a0-859b-4d054b46736c)

```text
Art. 197/22. [1 Specifiek voor aanvragen die worden bedoeld in artikel 197/19, � 1, 1�, wordt de vergunning, in afwijking van artikel 178/1, geacht te zijn verleend, in overeenstemming met de ingediende aanvraag, bij gebrek aan betekening van de beslissing van de gemachtigde ambtenaar binnen de in artikel 197/21 bedoelde termijn, op voorwaarde dat de capaciteit van de voorziening voor zonne-energie de bestaande capaciteit van de aansluiting op het distributienet niet overschrijdt. In het laatste geval blijft artikel 178/1 van toepassing.]1
----------
(1)<Ingevoegd bij BESL 2026-07-09/28, art. 5, 032; Inwerkingtreding : 20-08-2026>
HOOFDSTUK IV. - Stedenbouwkundig attest.
Afdeling I. - Begrip.
```

### brussels-planning-code-cobat-2004 p-1eb7a260d242e6b55bb152d8 (context by lk-c1b779b8-8bc2-41a0-859b-4d054b46736c)

```text
Art. 197/18. [1 Indien de aanvraag in de loop van de procedure niet langer beantwoordt aan de voorwaarden bedoeld in artikel 197/1, eerste lid, 1� of 2�, wordt zij vervallen verklaard. ]1
----------
(1)<Ingevoegd bij ORD 2021-01-28/26, art. 1, 028; Inwerkingtreding : 13-05-2021>
HOOFDSTUK IIIter. [1 Speciale regelen voor de indiening en behandeling van aanvragen tot stedenbouwkundige vergunning die uitsluitend betrekking hebben op installaties voor hernieuwbare energie.]1
----------
(1)<Ingevoegd bij BESL 2026-07-09/28, art. 5, 032; Inwerkingtreding : 20-08-2026>
Afdeling I. [1 Toepassingsgebied van hoofdstuk IIIter.]1
----------
(1)<Ingevoegd bij BESL 2026-07-09/28, art. 5, 032; Inwerkingtreding : 20-08-2026>
```

### brussels-planning-code-cobat-2004 p-854df7ed0e3b3575aea4aa98 (cited by lk-c1b779b8-8bc2-41a0-859b-4d054b46736c)

```text
Art. 197/19. [1 � 1. De bepalingen van hoofdstuk IIIter zijn van toepassing op aanvragen tot stedenbouwkundige vergunning:
1� die uitsluitend betrekking hebben op handelingen en werken voor de plaatsing van voorzieningen voor zonne-energie met een vermogen van 100kW of minder, inclusief voor zelfverbruikers van hernieuwbare energie en hernieuwbare energiegemeenschappen;
2� die uitsluitend betrekking hebben op handelingen en werken voor de plaatsing van niet-geothermische warmtepompen van minder dan 50MW;
3� die betrekking hebben op een combinatie van de handelingen en werken bedoeld onder 1� en 2� ;
4� die uitsluitend betrekking hebben op handelingen en werken voor de plaatsing van geothermische warmtepompen.
In het geval van een goed bedoeld in artikel 123/2, � 1, 3�, zijn de bepalingen van hoofdstuk IIIter slechts van toepassing voor zover zij betrekking hebben op de aanvragen bedoeld in 1�.
� 2. De bepalingen van hoofdstuk III van titel IV van het Wetboek zijn van toepassing op de vergunningsaanvragen bedoeld in � 1 voor zover niet uitdrukkelijk geregeld in dit hoofdstuk.
� 3. Onder voorzieningen voor zonne-energie worden alle voorzieningen begrepen die zonne-energie omzetten in thermische of elektrische energie, in het bijzonder voorzieningen voor thermische en fotovolta�sche zonne-energie.]1
----------
(1)<Ingevoegd bij BESL 2026-07-09/28, art. 5, 032; Inwerkingtreding : 20-08-2026>
Afdeling II. [1 Indiening en behandeling van de aanvraag.]1
----------
(1)<Ingevoegd bij BESL 2026-07-09/28, art. 5, 032; Inwerkingtreding : 20-08-2026>
```

### brussels-planning-code-cobat-2004 p-45e60a4412e27931ff99b63a (context by lk-c1b779b8-8bc2-41a0-859b-4d054b46736c)

```text
Art. 123/1. [1 Behalve in de veronderstellingen waar het Wetboek deze bevoegdheid overdraagt aan een andere overheid, levert het college van burgemeester en schepenen de stedenbouwkundige vergunning af.]1
----------
(1)<Ingevoegd bij ORD 2017-11-30/19, art. 100, 025; Inwerkingtreding : 01-09-2019>
Afdeling II. [1 - De gemachtigde ambtenaar.]1
----------
(1)<Ingevoegd bij ORD 2017-11-30/19, art. 100, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004 p-e89b27fae240e9dcd9310bea (cited by lk-c1b779b8-8bc2-41a0-859b-4d054b46736c)

```text
Art. 123/2.[1 � 1. In de volgende gevallen levert de gemachtigde ambtenaar de stedenbouwkundige vergunning af :
1� wanneer zij volledig of gedeeltelijk wordt aangevraagd door een door de Regering aangewezen publiekrechtelijk rechtspersoon, op voorwaarde dat de handelingen en werken in rechtstreeks verband staan met de uitoefening van zijn opdrachten;
2� wanneer zij, in haar totaliteit of voor een gedeelte, betrekking heeft op handelingen en werken van openbaar nut, bepaald door de Regering;
3� wanneer zij, in haar totaliteit of voor een gedeelte, betrekking heeft op een goed dat, in zijn totaliteit of voor een gedeelte, ingeschreven is op de bewaarlijst of beschermd is of waarvan de procedure tot inschrijving of bescherming lopend is, of de handelingen en werken al dan niet betrekking hebben op de delen van het goed die staan ingeschreven op de bewaarlijst of beschermd zijn, of die het voorwerp uitmaken van een procedure tot inschrijving of bescherming. In deze veronderstelling wordt de vergunningsaanvraag onderzocht en is ze het voorwerp van een beslissing genomen door de gemachtigde ambtenaar voor het erfgoed, beoogd in artikel 5, lid 1;
4� wanneer zij in totaliteit of voor een gedeelte een in de inventaris opgenomen niet-uitgebate bedrijfsruimte betreft;
5� wanneer zij betrekking heeft op handelingen en werken die onderworpen zijn aan de effectenbeoordeling volgens dit Wetboek, of die deel uitmaken van een gemengd project overeenkomstig artikel 176/1[2 ;]2
[2 6� wanneer zij uitsluitend betrekking heeft op de plaatsing van voorzieningen voor zonne-energie met een vermogen van 100kW of minder of een warmtepomp, zoals bedoeld in hoofdstuk IIIter van Titel IV.]2
� 2. De gemachtigde ambtenaar levert de verkavelingsvergunning af.
� 3. Indien het college van burgemeester en schepenen, dat bevoegd is krachtens artikel 123/1, geen uitspraak doet binnen de aan dat college toegekende termijn, geeft de gemachtigde ambtenaar de vergunning af in uitvoering van artikel 156/1.]1
----------
(1)<Ingevoegd bij ORD 2017-11-30/19, art. 100, 025; Inwerkingtreding : 01-09-2019>
(2)<BESL 2026-07-09/28, art. 2, 032; Inwerkingtreding : 20-08-2026>
Afdeling III. [1 - De Regering.]1
----------
(1)<Ingevoegd bij ORD 2017-11-30/19, art. 100, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004 p-12a635bc01d1ed120578f764 (context by lk-c1b779b8-8bc2-41a0-859b-4d054b46736c)

```text
Art. 123/3. [1 De Regering is bevoegd om de stedenbouwkundige en de verkavelingsvergunningen af te leveren in beroep.]1
----------
(1)<Ingevoegd bij ORD 2017-11-30/19, art. 100, 025; Inwerkingtreding : 01-09-2019>
HOOFDSTUK III. - Indiening en behandeling van de vergunningsaanvragen en beroepen.
```

### brussels-planning-code-cobat-2004 p-d6b0a1409dc6339dd6fad51e (context by lk-d22378bb-cc9b-4783-9e04-b51919e8763d)

```text
Art. 205/1.
<Opgeheven bij ORD 2017-11-30/19, art. 184, 025; Inwerkingtreding : 01-09-2019>
TITEL V. - BESCHERMING VAN HET ONROERENDE ERFGOED.
HOOFDSTUK I. - Algemeen.
```

### brussels-planning-code-cobat-2004 p-8e046f08c9b193c525444bec (cited by lk-d22378bb-cc9b-4783-9e04-b51919e8763d)

```text
Art. 206.Voor de toepassing van deze titel (430) moet worden verstaan onder :
1� onroerend erfgoed : het geheel van de onroerende goederen met een historische, archeologische, artistieke, esthetische, wetenschappelijke, sociale, technische [3 landschappelijke, stedenbouwkundige]3 of volkskundige waarde, te weten :
a) als monument : elk [3 bijzonder]3 merkwaardig werk, met inbegrip van de uitrusting of decoratieve elementen die er integrerend deel van uitmaken;
b) als geheel : iedere groep van onroerende goederen die een stedelijk geheel of een dorpsgeheel vormt dat voldoende samenhangend is om topografisch te worden afgebakend en merkwaardig is door zijn homogeniteit of doordat het in zijn omgeving is ge�ntegreerd;
c) als landschap : elk werk van de natuur of van de mens of van beide samen, met geen of gedeeltelijke bebouwing en dat een ruimtelijke samenhang vertoont;
d) als archeologische vindplaats : elk terrein, geologische formatie, gebouw, geheel of landschap dat archeologische goederen bevat of kan bevatten;
2� behoud : het geheel van de maatregelen gericht op het identificeren, de studie, de bewaring, de vrijwaring, de bescherming, het onderhoud, het beheer, de restauratie, het verstevigen, de herbestemming en het tot zijn recht doen komen van het onroerende erfgoed, teneinde het te integreren in het hedendaagse leven en het te behouden in een passende omgeving;
3� vrijwaringszone van het onroerende erfgoed : de zone rondom een monument, een geheel, een landschap of een archeologische vindplaats, waarvan de omtrek wordt vastgesteld volgens de vereisten van de vrijwaring van de omgeving van het onroerende erfgoed;
4� eigenaar : de natuurlijke persoon, de privaatrechtelijke of publiekrechtelijke rechtspersoon, houder van een eigendomsrecht, van een vruchtgebruik, van een erfpacht of een recht van opstal op een goed dat tot het onroerende erfgoed behoort, of indien een vrijwaringszone wordt afgebakend, op een onroerend goed gelegen in deze zone;
5� archeologische goederen : alle overblijfselen, voorwerpen en andere sporen van de mens, van zijn activiteiten of van zijn natuurlijke habitat, die een getuige zijn van vervlogen tijden of beschavingen en waarvoor de voornaamste of ��n van de voornaamste wetenschappelijke informatiebronnen uit de archeologische onderzoeksmethoden afkomstig is;
6� prospectie : handeling bestemd om een archeologische site te lokaliseren zonder er wijzigingen aan aan te brengen;
7� peiling : handeling die een wijziging van de toestand van een site inhoudt, om zich een beeld te vormen van het bestaan, de aard, de uitgestrektheid of de toestand van een archeologische site;
8� opgravingen : het geheel van de handelingen en werken met het oog op de exploratie, de analyse en de studie in situ van het geheel of een deel van een archeologische site;
9� ontdekkingen : het blootleggen van archeologische goederen op een andere manier dan via opgravingen of peilingen.
[1 10� [2 ...]2;
11� [3 klein erfgoed :
a) de bijzonder opmerkelijke sierelementen toegevoegd aan de structuur van het gebouw, bevestigd aan de straatgevel, aan de deur of aan de ramen zoals deurbellen, brievenbussen, glas-in-lood en handgrepen, de bijzonder opmerkelijke elementen die de gevelstructuren aan de straatzijde van het gebouw tooien zoals figuratieve of abstracte kunstwerken uitgevoerd in sgraffiti of polychrome betegeling of met behulp van ongeacht welke behandeling van gevelmaterialen, die bijdragen tot de verfraaiing of de identiteit van de gevel, en de bijzonder opmerkelijke elementen die integraal deel uitmaken van de omheining of de decoratie van de aan de straatzijde gelegen voortuintjes;
b) uitzonderlijk buitenschrijnwerk dat deel uitmaakt van de gevel van het gebouw aan de straatzijde;
c) bomen die zijn ingeschreven in de in artikel 207 tot 209 bedoelde inventaris van het onroerend erfgoed.]3]1
[2 12� sensibilisering : elke maatregel die als doel heeft het bewustzijn van het publiek voor de bescherming van het onroerend erfgoed op te wekken of te vergroten, inzonderheid middels educatie- en informatieprogramma's en iedere andere maatregel om de opleiding te bevorderen voor de verschillende beroepen en ambachten die een rol spelen in het behoud van het onroerend erfgoed en om het wetenschappelijk onderzoek ter zake aan te moedigen.]21 (432)
```

### brussels-planning-code-cobat-2004 p-4a5ba7c3adb3bda19244ad5a (context by lk-d22378bb-cc9b-4783-9e04-b51919e8763d)

```text
----------
(1)<ORD 2009-05-14/09, art. 101, 005; En vigueur : 55-55-555 en uiterlijk op : 01-01-2010>
(2)<ORD 2013-03-15/02, art. 9, 011; Inwerkingtreding : 01-05-2013>
(3)<ORD 2017-11-30/19, art. 185, 025; Inwerkingtreding : 01-09-2019>
HOOFDSTUK II. [1 - De inventaris van het onroerende erfgoed.]1
----------
(1)<ORD 2017-11-30/19, art. 186, 025; Inwerkingtreding : 01-09-2019>
```

