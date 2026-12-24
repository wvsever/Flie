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
  "seconds": 13.7,
  "detail": "run by the remote factory executor at ea13c6262a7943e897a756a37853b492066cda4e"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.9,
  "detail": "run by the remote factory executor at ea13c6262a7943e897a756a37853b492066cda4e"
 }
]
```

## lk-13e180eb-6e26-4309-a46a-b70024a7049e

- inputSha256: `99a0cb2f2de7358002d8e8a49e7d76e3685210c07b3554a26b7f27aeffb2c5ed`
- dependencyDigests: `{}`
- passages: brussels-roadworks-decree-2019-gazette-annexes/p-fa835f8a2b7d16e6e1a3db11 (context), brussels-roadworks-decree-2019-gazette-annexes/p-29abf55df057efdf82a02a94 (cited), brussels-roadworks-decree-2019-gazette-annexes/p-0c4d8ab0b61a42375adbc5ae (context)

```json
{"schemaVersion":"1.2.0","id":"lk-13e180eb-6e26-4309-a46a-b70024a7049e","kind":"amendment","title":"Brussels road-works decree of 4 April 2019, art. 49, par. 1: the ordinance of 3 May 2018 on works on the public road enters into force on 1 October 2019, except for Book II title 4 (coordination of sites), the possibility of delegation to the Commission, art. 45 (amending permit requests of a non-coordinated impetrant), art. 62 (identification of equipment), the book on appeals, art. 80, par. 4, second subparagraph, and art. 91 insofar as it repeals title 3 (coordination) and book V (appeals) of the ordinance of 3 July 2008, which enter into force on a date to be set","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-29abf55df057efdf82a02a94","quote":"§ 1er. L’ordonnance du 3 mai 2018 relative aux chantiers en voirie"},{"id":"e2","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-29abf55df057efdf82a02a94","quote":"publique entre en vigueur le 1er octobre 2019, sauf en ce qui concerne"},{"id":"e3","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-29abf55df057efdf82a02a94","quote":"les dispositions suivantes, qui entreront en vigueur à une date à"},{"id":"e4","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-29abf55df057efdf82a02a94","quote":"1° Dans le livre II, le titre 4, relatif à la coordination des chantiers;"},{"id":"e5","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-29abf55df057efdf82a02a94","quote":"relative à la possibilité de délégation à la Commission;"},{"id":"e6","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-29abf55df057efdf82a02a94","quote":"3° L’article 45, relatif à la demande d’autorisation modificative"},{"id":"e7","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-29abf55df057efdf82a02a94","quote":"4° L’article 62, relatif à l’identification du matériel;"},{"id":"e8","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-29abf55df057efdf82a02a94","quote":"5° Le livre VI, relatif aux recours; 5° Boek V, betreffende het beroep;"},{"id":"e9","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-29abf55df057efdf82a02a94","quote":"6° L’article 80, § 4, alinéa 2; relatif à l’avertissement de l’administra-"},{"id":"e10","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-29abf55df057efdf82a02a94","quote":"7° L’article 91 en ce qu’il abroge, dans l’ordonnance du 3 juillet 2008"},{"id":"e11","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-29abf55df057efdf82a02a94","quote":"a) le titre 3, relatif à la coordination des chantiers;"},{"id":"e12","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-29abf55df057efdf82a02a94","quote":"b) le livre V relatif aux recours."}],"actor":{"text":"Brussels government (entry-into-force provision of the implementing decree).","evidenceIds":["e1"]},"action":{"text":"Sets 1 October 2019 as the entry-into-force date of the ordinance of 3 May 2018, except the listed provisions.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"Coordination (Book II title 4), delegation to the Commission, art. 45, art. 62, the appeals book, art. 80, par. 4, second subparagraph, and the partial repeal of the 2008 ordinance's title 3 and book V enter into force on a date to be set.","evidenceIds":["e3","e4","e5","e6","e7","e8","e9","e10","e11","e12"]}],"timing":[{"text":"1 October 2019 for the rest of the ordinance.","evidenceIds":["e2"]}],"limitations":["Research package rq-1a90daf19b793c55523ca2ecb75562ef. Source brussels-roadworks-decree-2019-gazette-annexes: Belgian Official Gazette of 29 April 2019, since 10 December 2026 an excerpt of that issue (PDF pages 220 to 266: the charging-points decree of 28 March 2019, the road-works decree and its annexes 1 to 6), extracted from PDF in two columns (French left, Dutch right, joined on one extracted line). The evidence was first read in the whole issue (SHA-256 b7257ce8…) and was rebound to the excerpt on 10 December 2026: new hash and passage IDs, same wording, every quote checked again as an exact substring. The Brussels government decree of 4 April 2019 executing the ordinance of 3 May 2018 on works on the public road is printed on Gazette pages 41246-41263. Quotes are fragments of the French column; the Dutch column on the same lines is the equally authentic Dutch text. The extraction renders m² as 'm_'.","Language discrepancy: the French column names 'le livre VI, relatif aux recours' and the Dutch column 'Boek V, betreffende het beroep' (e8). In the archived Dutch text of the ordinance (source brussels-public-road-works-ordinance-2018) Book V is conciliation (verzoening) and Book VI is appeals (beroepen), so the French column matches the ordinance's numbering and the Dutch column appears to contain an error; the Justel note under art. 95 of that Dutch text repeats the list of deferred provisions with the same 'Boek V, betreffende het beroep'. In item 3° the Dutch column also omits the word 'amending' (modificative).","Justel's list of implementing decrees of the ordinance (source brussels-public-road-works-ordinance-2018-implementing-decrees-list: eleven decrees, the newest of 18 June 2025, published 1 July 2025), read on 10 December 2026, names no decree that brings any of the provisions deferred by § 1 into force; on that list they are not in force, and title 3 (coordination) and book V (appeals) of the ordinance of 3 July 2008 are not yet repealed. The list is a secondary source; a commencement decree published but not yet linked by Justel cannot be ruled out. The art. 95 note of Justel's ordinance, read the same day by the sources step and not archived, still says 'op een later te bepalen datum'.","The Justel consolidation archived as brussels-road-works-implementing-decree-2019-04-04 (French) shows the same wording without amendment markers; amendments after that archive, and the consolidated Dutch text, were not checked.","Kept next to lk-9ba98842-8e9f-4fc4-818f-6dc6c0bf2897 (P1-101, Justel text of art. 49 as a whole) on 10 December 2026 because the two are not true duplicates: lk-9ba98842 records § 2 (the decree's own commencement) and only names some items of § 1, while this file records every item of § 1 and the French/Dutch numbering difference, and is cited by other propositions. Its § 2 twin lk-56007a9d was merged into lk-9ba98842 and deleted.","Commencement, checked on 10 December 2026: art. 49, § 2, 2°, of the decree leaves art. 8, Book II, title 4 (coordination of sites, arts. 16 to 18) and art. 33 to enter into force 'à une date à déterminer ultérieurement', and art. 49, § 1, 1°, does the same for Book II, title 4 of the ordinance of 3 May 2018. Justel's list of implementing decrees of the decree of 4 April 2019 (source brussels-road-works-implementing-decree-2019-04-04-implementing-decrees-list: only the three special-powers decrees 2020/002, 2020/034 and 2020/048 on the temporary permit regime) and of the ordinance (source brussels-public-road-works-ordinance-2018-implementing-decrees-list: eleven decrees, the newest of 18 June 2025, published 1 July 2025) name no decree that brings these provisions into force. On those lists, as read on 10 December 2026, arts. 8, 16 to 18 and 33 of the decree and the ordinance's coordination title are not in force. Both lists are secondary sources; a commencement decree published but not yet linked by Justel cannot be ruled out.","No executable rule. Empty collections do not imply that no conditions, exceptions, timing or quantities exist. Research proposition reviewed by Opus against the saved texts, not validated; verify the original Gazette text in both languages, later amendments and the provisions of the ordinance it executes before any use."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-10-01","evidenceIds":["e2"],"note":"Date on which the ordinance of 3 May 2018 enters into force under Art. 49 § 1 of the decree of 4 April 2019. The provisions that the record lists as exceptions have no known start; this date does not cover them."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-22eb521c-3aed-40cf-ba36-641d8dc01eea

- inputSha256: `74e45d44e566b5dd8f536bb6174e164d126619b29f4ddd360233fff470998dfa`
- dependencyDigests: `{}`
- passages: brussels-roadworks-decree-2019-gazette-annexes/p-d56568041a2ddd1d46127620 (context), brussels-roadworks-decree-2019-gazette-annexes/p-2ba0fad098a0c94bdefe2224 (cited), brussels-roadworks-decree-2019-gazette-annexes/p-cc4387c6c884ff5acf503195 (context), brussels-roadworks-decree-2019-gazette-annexes/p-3d031aa7b9f9882b85b46a34 (context), brussels-roadworks-decree-2019-gazette-annexes/p-beb6e2c8a3e25ba1809cd722 (cited), brussels-roadworks-decree-2019-gazette-annexes/p-26c2e835144c9d0acd0c51b8 (context), brussels-roadworks-decree-2019-gazette-annexes/p-29abf55df057efdf82a02a94 (context), brussels-roadworks-decree-2019-gazette-annexes/p-0c4d8ab0b61a42375adbc5ae (cited), brussels-roadworks-decree-2019-gazette-annexes/p-c9b1619366e665f504fdf46b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-22eb521c-3aed-40cf-ba36-641d8dc01eea","kind":"obligation","title":"Brussels road-works decree of 4 April 2019, art. 38, par. 1: when a site interrupts a route for active users (pedestrians, cyclists), a bypass corridor meeting annex 4, title III is set up, except for conditions the interrupted route did not meet itself; if road or site characteristics do not allow a corridor within the footprint, traffic is diverted with Road Code signage, cyclists onto the carriageway and other active users onto the opposite footway or, failing that, another part of the road","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-2ba0fad098a0c94bdefe2224","quote":"§ 1 . Lorsqu’un chantier interrompt un cheminement destiné aux"},{"id":"e2","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-2ba0fad098a0c94bdefe2224","quote":"usagers actifs, un couloir de contournement est mis en place, qui"},{"id":"e3","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-2ba0fad098a0c94bdefe2224","quote":"répond aux exigences listées à l’annexe 4, titre III, du présent arrêté."},{"id":"e4","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-2ba0fad098a0c94bdefe2224","quote":"Celles des conditions énoncées à l’annexe 4, titre III, auxquelles le"},{"id":"e5","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-2ba0fad098a0c94bdefe2224","quote":"cheminement que le chantier interrompt ne répond pas lui-même ne"},{"id":"e6","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-2ba0fad098a0c94bdefe2224","quote":"Si les caractéristiques de la voirie et/ou du chantier ne permettent"},{"id":"e7","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-2ba0fad098a0c94bdefe2224","quote":"pas d’établir un couloir de contournement dans l’emprise du chantier,"},{"id":"e8","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-2ba0fad098a0c94bdefe2224","quote":"la circulation est déviée, au moyen de la signalisation routière imposée"},{"id":"e9","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-2ba0fad098a0c94bdefe2224","quote":"1° en ce qui concerne les cyclistes, sur la chaussée;"},{"id":"e10","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-2ba0fad098a0c94bdefe2224","quote":"2° en ce qui concerne les autres usagers actifs, sur le trottoir opposé"},{"id":"e11","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-2ba0fad098a0c94bdefe2224","quote":"ou, à défaut, sur une autre portion de la voirie."},{"id":"e12","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-beb6e2c8a3e25ba1809cd722","quote":"pas de disposer de l’espace nécessaire pour assurer, conformément aux"},{"id":"e13","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-beb6e2c8a3e25ba1809cd722","quote":"peuvent, dans l’autorisation d’exécution de chantier, accorder des"},{"id":"e14","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-beb6e2c8a3e25ba1809cd722","quote":"dérogations aux exigences du présent arrêté, à la condition de donner"},{"id":"e15","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-beb6e2c8a3e25ba1809cd722","quote":"1° aux usagers actifs ;"},{"id":"e16","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-beb6e2c8a3e25ba1809cd722","quote":"2° aux véhicules de transport en commun;"},{"id":"e17","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-0c4d8ab0b61a42375adbc5ae","quote":"Het huidige besluit treedt in werking op 1 oktober 2019, behalve"}],"actor":{"text":"Impetrant of a site that interrupts a route for active users.","evidenceIds":["e1"]},"action":{"text":"Set up a bypass corridor meeting annex 4, title III.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"If no corridor fits within the footprint, divert with Road Code signage: cyclists onto the carriageway, other active users onto the opposite footway or another part of the road.","evidenceIds":["e6","e7","e8","e9","e10","e11"]}],"exceptions":[{"text":"Annex 4, title III conditions that the interrupted route did not meet itself do not apply.","evidenceIds":["e4","e5"]},{"text":"Art. 3, second paragraph: where road or site characteristics leave too little space for the movements of all road-user types, the administrator may, in the site execution authorisation, grant derogations from the decree's requirements, including this article, provided priority is given in the order active users, public transport vehicles, emergency and household-waste vehicles, other motor vehicles. This route exists only in an authorisation; a site exempt from authorisation has no such derogation.","evidenceIds":["e12","e13","e14","e15","e16"]}],"limitations":["Research package rq-1b50621b3886d0224f1a348149c829a7. Source brussels-roadworks-decree-2019-gazette-annexes: Belgian Official Gazette of 29 April 2019, since 10 December 2026 an excerpt of that issue (PDF pages 220 to 266: the charging-points decree of 28 March 2019, the road-works decree and its annexes 1 to 6), extracted from PDF in two columns (French left, Dutch right, joined on one extracted line). The evidence was first read in the whole issue (SHA-256 b7257ce8…) and was rebound to the excerpt on 10 December 2026: new hash and passage IDs, same wording, every quote checked again as an exact substring. The Brussels government decree of 4 April 2019 executing the ordinance of 3 May 2018 on works on the public road is printed on Gazette pages 41246-41263. Quotes are fragments of the French column; the Dutch column on the same lines is the equally authentic Dutch text. The extraction renders m² as 'm_'.","Par. 2 (flaggers on both sides where site machines or handled loads interfere with traffic, p-cc4387c6c884ff5acf503195) is outside the package and read as context. Arts. 10, 16, 20 refer to art. 38 as a condition of their exemptions. The text layer of the Gazette annexes is unreadable (font encoding); see the LR5 improvement line below for the OCR transcription of annex 4, title III.","'Usagers actifs' are defined in the ordinance (not read here); the passage's list of diversions names cyclists and 'other active users'.","The Justel consolidation archived as brussels-road-works-implementing-decree-2019-04-04 (French) shows the same wording without amendment markers; amendments after that archive, and the consolidated Dutch text, were not checked.","Language discrepancy: for other active users the French column ends 'sur une autre portion de la voirie' (another part of the road) and the Dutch column 'op een ander deel van de rijbaan' (another part of the carriageway). The proposition follows the French wording; the difference is not resolved.","LR5 improvement 2026-12-16: added the art. 3, second paragraph, derogation (Gazette passage p-beb6e2c8a3e25ba1809cd722, same wording in the Justel text, art. 3): the administrators may derogate from the decree's requirements in the site execution authorisation when space is lacking, active users first in the priority order. Art. 3 applies only through an authorisation; nothing in it lets a site exempt from authorisation under art. 10 depart from art. 38 (art. 10, par. 1, 2°, makes compliance with art. 38, par. 1, first paragraph, and par. 2 a condition of that exemption).","LR5 improvement 2026-12-16: annex 4, title III ('Couloirs de contournement') is readable in the archived OCR transcription brussels-roadworks-decree-2019-annexes-ocr (not proofread, so not quoted as evidence here). As read there, title III.A lists eleven general requirements for every bypass corridor (among them continuous fencing meeting annex 4, title I, protection at each end against vehicles, accessibility for persons with reduced mobility, placement before the site phase starts, protection under scaffolding at 2.50 m, access for residents and active users, and a sign under title III.G), and title III.B minimum clear dimensions (all active users: 2.5 m high and 2 m wide; cyclists only: 2.5 m high and 1.5 m one-way or 2.2 m two-way; not for cyclists: 2.5 m high and 2 m or, if technically impossible, 1.5 m wide). Check these figures against the Gazette PDF before relying on them.","LR5 improvement 2026-12-16: actor and scope. The decree's Book III executes Book III of the ordinance of 3 May 2018; ordinance art. 53 (p-94b97f2d540930087f62017f) makes that Book, unless otherwise stated, inapplicable to sites exempt from both the execution permit and particular execution conditions, and art. 54 (p-f2a90b4dc1681f077459cdb6) puts the Book's duties on a coordinated site on the lead applicant. Whether ordinance art. 53 also limits decree art. 38 is not stated in either text; for sites exempt from authorisation, decree art. 10, par. 1, 2°, imposes compliance with art. 38 as a condition of the exemption. The coordination titles of the ordinance and decree are not in force (decree art. 49), so, absent a commencement decree (none found on the Justel lists), the lead-applicant rule appears to have no current object and the duty rests on the impetrant of the site.","No executable rule. Empty collections do not imply that no conditions, exceptions, timing or quantities exist. Research proposition reviewed by Opus against the saved texts, not validated; verify the original Gazette text in both languages, later amendments and the provisions of the ordinance it executes before any use."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-10-01","evidenceIds":["e17"],"note":"Start of the decree of 4 April 2019 (its Art. 49 § 2). Arts. 3 and 38 are not among the deferred provisions, and the archived text shows no later amendment."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-2a87b1a9-dcc4-4628-807a-84245eb11c35

- inputSha256: `964cfdfd3b081349e74cab2c5ab30d66b11f607b109ce10ae2f40231558fce2e`
- dependencyDigests: `{}`
- passages: brussels-roadworks-decree-2019-gazette-annexes/p-5890ac06eba668a44e6d8d03 (context), brussels-roadworks-decree-2019-gazette-annexes/p-652246d115230c01f58d55da (cited), brussels-roadworks-decree-2019-gazette-annexes/p-f8a120525edae776bfdc9b2b (cited), brussels-roadworks-decree-2019-gazette-annexes/p-ea182ef7feb53ac1c6b58435 (context), brussels-roadworks-decree-2019-gazette-annexes/p-29abf55df057efdf82a02a94 (context), brussels-roadworks-decree-2019-gazette-annexes/p-0c4d8ab0b61a42375adbc5ae (cited), brussels-roadworks-decree-2019-gazette-annexes/p-c9b1619366e665f504fdf46b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2a87b1a9-dcc4-4628-807a-84245eb11c35","kind":"obligation","title":"Brussels road-works decree of 4 April 2019, art. 19: the application file for a site execution permit contains the nature of the site, the planned footprint, the work zone(s), the loading/unloading, site-vehicle parking, container and storage zones, the planned execution period, the estimated duration and a short non-technical public description of the works and their purpose; where relevant also the coordination report, proposed access routes for heavy site traffic, proposed temporary replacements (with the opinion of the Brussels Mobility taxi directorate or the transport operator) for taxi ranks or public-transport stops, replacements for other reserved parking or PRM facilities, and a reasoned request for point loading or unloading outside the footprint","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-652246d115230c01f58d55da","quote":"§ 1er. Le dossier de demande d’autorisation d’exécution de chantier"},{"id":"e2","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-652246d115230c01f58d55da","quote":"1° La nature du chantier;"},{"id":"e3","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-652246d115230c01f58d55da","quote":"2° Les limites de l’emprise du chantier envisagée;"},{"id":"e4","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-652246d115230c01f58d55da","quote":"3° La ou les zone(s) de travail;"},{"id":"e5","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-652246d115230c01f58d55da","quote":"4° Les zones de chargement/ déchargement, de stationnement des"},{"id":"e6","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-652246d115230c01f58d55da","quote":"véhicules de chantier, de placement de containers et de stockage;"},{"id":"e7","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-652246d115230c01f58d55da","quote":"5° La période d’exécution envisagée;"},{"id":"e8","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-652246d115230c01f58d55da","quote":"6° La durée estimée du chantier;"},{"id":"e9","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-652246d115230c01f58d55da","quote":"7° Une brève description, en termes non techniques, à destination du"},{"id":"e10","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-652246d115230c01f58d55da","quote":"public, des travaux à effectuer et de leur finalité."},{"id":"e11","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-f8a120525edae776bfdc9b2b","quote":"1° Pour les chantiers soumis à l’obligation de coordination : le"},{"id":"e12","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-f8a120525edae776bfdc9b2b","quote":"2° Si le chantier nécessite un charroi important : le(s) itinéraire(s) de"},{"id":"e13","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-f8a120525edae776bfdc9b2b","quote":"3° Si l’emprise du chantier nécessite d’empiéter sur un emplacement"},{"id":"e14","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-f8a120525edae776bfdc9b2b","quote":"de stationnement réservé aux taxis ou sur un arrêt d’une ligne de"},{"id":"e15","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-f8a120525edae776bfdc9b2b","quote":"tion temporaire éventuellement proposé par l’impétrant et l’avis,"},{"id":"e16","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-f8a120525edae776bfdc9b2b","quote":"4° Si l’emprise du chantier nécessite d’empiéter sur un emplacement"},{"id":"e17","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-f8a120525edae776bfdc9b2b","quote":"5° Si l’impétrant souhaite effectuer des opérations de chargement/"},{"id":"e18","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-f8a120525edae776bfdc9b2b","quote":"respectivement, de la Direction des Taxis de Bruxelles Mobilité ou de la"},{"id":"e19","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-f8a120525edae776bfdc9b2b","quote":"société de transports en commun concernée à ce sujet;"},{"id":"e20","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-0c4d8ab0b61a42375adbc5ae","quote":"Het huidige besluit treedt in werking op 1 oktober 2019, behalve"}],"actor":{"text":"Impetrant applying for a site execution permit.","evidenceIds":["e1"]},"action":{"text":"Include the listed information in the permit application file.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10"]},"conditions":[{"text":"Coordinated sites add the coordination report of art. 27 of the ordinance.","evidenceIds":["e11"]},{"text":"Sites needing heavy site traffic add the proposed access route(s).","evidenceIds":["e12"]},{"text":"Sites occupying a taxi rank or public-transport stop add any proposed temporary replacement and the opinion of the Brussels Mobility taxi directorate or the transport company.","evidenceIds":["e13","e14","e15","e18","e19"]},{"text":"Sites occupying other reserved parking or stops, or PRM places or installations, add any proposed temporary replacement.","evidenceIds":["e16"]},{"text":"Point loading or unloading outside the footprint needs an expressly reasoned request.","evidenceIds":["e17"]}],"limitations":["Research package rq-1b50621b3886d0224f1a348149c829a7. Source brussels-roadworks-decree-2019-gazette-annexes: Belgian Official Gazette of 29 April 2019, since 10 December 2026 an excerpt of that issue (PDF pages 220 to 266: the charging-points decree of 28 March 2019, the road-works decree and its annexes 1 to 6), extracted from PDF in two columns (French left, Dutch right, joined on one extracted line). The evidence was first read in the whole issue (SHA-256 b7257ce8…) and was rebound to the excerpt on 10 December 2026: new hash and passage IDs, same wording, every quote checked again as an exact substring. The Brussels government decree of 4 April 2019 executing the ordinance of 3 May 2018 on works on the public road is printed on Gazette pages 41246-41263. Quotes are fragments of the French column; the Dutch column on the same lines is the equally authentic Dutch text. The extraction renders m² as 'm_'.","The rest of item 5 (the 'demande expressément motivée') is in passage p-ea182ef7feb53ac1c6b58435, read as context. The procedure, deadlines and fees for the application are in the ordinance, not read here. Who is the impetrant (applicant) - the client, a utility (institutional impetrant) or the contractor carrying out the works - follows the definitions of article 2 of the ordinance of 3 May 2018 (source brussels-public-road-works-ordinance-2018), which were not re-read for this proposition.","A Flie site record could hold these items as the company's own preparation checklist; it must not claim that an application is complete or filed.","The Justel consolidation archived as brussels-road-works-implementing-decree-2019-04-04 (French) shows the same wording without amendment markers; amendments after that archive, and the consolidated Dutch text, were not checked.","Art. 19 itself does not say how the file is submitted; art. 7, § 1 of the decree (not cited) provides in general that the data and information required under the ordinance and the decree are loaded into the IT system through its encoding applications.","Commencement, checked on 10 December 2026: art. 49, § 2, 2°, of the decree leaves art. 8, Book II, title 4 (coordination of sites, arts. 16 to 18) and art. 33 to enter into force 'à une date à déterminer ultérieurement', and art. 49, § 1, 1°, does the same for Book II, title 4 of the ordinance of 3 May 2018. Justel's list of implementing decrees of the decree of 4 April 2019 (source brussels-road-works-implementing-decree-2019-04-04-implementing-decrees-list: only the three special-powers decrees 2020/002, 2020/034 and 2020/048 on the temporary permit regime) and of the ordinance (source brussels-public-road-works-ordinance-2018-implementing-decrees-list: eleven decrees, the newest of 18 June 2025, published 1 July 2025) name no decree that brings these provisions into force. On those lists, as read on 10 December 2026, arts. 8, 16 to 18 and 33 of the decree and the ordinance's coordination title are not in force. Both lists are secondary sources; a commencement decree published but not yet linked by Justel cannot be ruled out. Item 1° of § 2 (the coordination report of ordinance art. 27) concerns sites subject to the coordination obligation of the ordinance, whose coordination title is not in force on those lists; how the item is applied meanwhile was not examined.","No executable rule. Empty collections do not imply that no conditions, exceptions, timing or quantities exist. Research proposition reviewed by Opus against the saved texts, not validated; verify the original Gazette text in both languages, later amendments and the provisions of the ordinance it executes before any use."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-10-01","evidenceIds":["e20"],"note":"Start of the decree of 4 April 2019 (its Art. 49 § 2). Art. 19 is not among the deferred provisions, and the archived text shows no later amendment. The titles on coordination of sites are deferred and have no known start, so the parts on coordinated sites may have no effect yet."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-9ba98842-8e9f-4fc4-818f-6dc6c0bf2897

- inputSha256: `252eb72de3eb659c03ee20b0da7d2829adcac3ba45380ab703741e837780d915`
- dependencyDigests: `{}`
- passages: brussels-road-works-implementing-decree-2019-04-04/p-dd8a89de1a2e778e114add9f (context), brussels-road-works-implementing-decree-2019-04-04/p-3545b53a685f09a3a77e9b16 (cited), brussels-road-works-implementing-decree-2019-04-04/p-3a510a8eda572446286a27ed (context), brussels-roadworks-decree-2019-gazette-annexes/p-29abf55df057efdf82a02a94 (context), brussels-roadworks-decree-2019-gazette-annexes/p-0c4d8ab0b61a42375adbc5ae (cited), brussels-roadworks-decree-2019-gazette-annexes/p-c9b1619366e665f504fdf46b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9ba98842-8e9f-4fc4-818f-6dc6c0bf2897","kind":"reference","title":"Brussels road-works decree of 4 April 2019, art. 49: the road-works ordinance of 3 May 2018 and the decree enter into force on 1 October 2019, except, among others, the coordination title of the ordinance and of the decree, the identification of site material (ordinance art. 62, decree art. 33), the ordinance's appeals book and art. 8 of the decree, which enter into force on a date to be set; art. 39, § 1, 1° and 2°, a), applies from 1 December 2020","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-3545b53a685f09a3a77e9b16","quote":"§ 1er. L'ordonnance du 3 mai 2018 relative aux chantiers en voirie publique entre en vigueur le 1er octobre 2019, sauf en ce qui concerne les dispositions suivantes, qui entreront en vigueur à une date à déterminer ultérieurement :"},{"id":"e2","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-3545b53a685f09a3a77e9b16","quote":"1° Dans le livre II, le titre 4, relatif à la coordination des chantiers;"},{"id":"e3","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-3545b53a685f09a3a77e9b16","quote":"4° L'article 62, relatif à l'identification du matériel;"},{"id":"e4","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-3545b53a685f09a3a77e9b16","quote":"5° Le livre VI, relatif aux recours;"},{"id":"e5","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-3545b53a685f09a3a77e9b16","quote":"§ 2. Le présent arrêté entre en vigueur le 1er octobre 2019, sauf en ce qui concerne les dispositions suivantes :"},{"id":"e6","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-3545b53a685f09a3a77e9b16","quote":"1° Dans l'article 39, § 1er, le point 1° et le point 2°, a), entrent en vigueur le 1er décembre 2020;"},{"id":"e7","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-3545b53a685f09a3a77e9b16","quote":"a) L'article 8, relatif aux autres décisions à charger dans le système informatique;"},{"id":"e8","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-3545b53a685f09a3a77e9b16","quote":"b) Dans le livre II, le titre 4, relatif à la coordination des chantiers;"},{"id":"e9","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-3545b53a685f09a3a77e9b16","quote":"c) L'article 33, relatif à l'identification du matériel;"},{"id":"e10","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-3545b53a685f09a3a77e9b16","quote":"d) L'article 46, § 2, 2°."},{"id":"e11","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-0c4d8ab0b61a42375adbc5ae","quote":"2° de volgende bepalingen zullen in werking treden op een later te"},{"id":"e12","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-0c4d8ab0b61a42375adbc5ae","quote":"c) Artikel 33, betreffende de identificatie van het materieel;"}],"actor":{"text":"The Brussels government, which sets the entry into force of the ordinance and the decree.","evidenceIds":["e1","e5"]},"action":{"text":"The ordinance of 3 May 2018 and the decree of 4 April 2019 enter into force on 1 October 2019, with listed parts deferred.","evidenceIds":["e1","e5"]},"exceptions":[{"text":"Ordinance parts deferred to a later date include Book II, Title 4 (coordination of sites), art. 62 (identification of material) and Book VI (appeals).","evidenceIds":["e1","e2","e3","e4"]},{"text":"Decree parts deferred to a later date: art. 8 (other decisions loaded into the IT system), Book II, Title 4 (coordination), art. 33 (identification of material) and art. 46, § 2, 2°.","evidenceIds":["e7","e8","e9","e10","e11","e12"]}],"timing":[{"text":"Art. 39, § 1, point 1° and point 2°, a), entered into force on 1 December 2020.","evidenceIds":["e6"]}],"limitations":["Package rq-9650bec2d5bc4d449cb6d45b36ad368b. Passages read: art. 49 (p-3545b53a685f09a3a77e9b16) and art. 50.","Source: Justel French text of the Brussels government decree of 4 April 2019 executing the ordinance of 3 May 2018 on works on the public road (published 29 April 2019, in force 1 October 2019 with deferred parts, art. 49). The copy shows no consolidated amendment; whether this version is unchanged and in force on 9 December 2026 was not verified, and the annexes it refers to (road classes, fence, footbridge and bypass requirements, display panels, poster model) are images in the Gazette that were not read here.","The 'impétrant' is, under the ordinance of 3 May 2018 (art. 2, 6°, Dutch text 'verzoeker'), every person who intends to carry out, carries out or has carried out a site, or for whose account it is carried out; whether that is the contractor, its client or both on a given site is not settled here.","Propositions on arts. 8, 16 to 18 and 33 must be read with the commencement limitation below: on Justel's lists those provisions are not in force. The ordinance's art. 91 also keeps parts of the 2008 ordinance alive in the meantime (art. 49, § 1, 7°), not examined.","For Flie: Any future rule on Brussels road works must record which of these parts is in force on the date it relies on. Flie connects to no regional system (Osiris), does not decide whether a site needs an authorisation and never blocks a worker on this proposition.","Compared on 10 December 2026 with the authentic bilingual text in the Belgian Official Gazette of 29 April 2019 (source brussels-roadworks-decree-2019-gazette-annexes, an excerpt of PDF pages 220 to 266 of that issue; French column left, Dutch column right on one extracted line, m² rendered as 'm_'): same wording. The duplicate reading of this article from that text, lk-56007a9d-4171-43eb-8b3c-4e115d794e8e (§ 2) (batch P1-103), was merged into this proposition and deleted; its quotes and remarks that this file lacked are carried over here, including the Dutch wording quoted from the Gazette. Remarks carried over: art. 33 (read as context) requires every fence and active-user safety element to bear a QR code generated by the IT system identifying its owner, and lets the administrator appropriate material without that QR code that is left on a road it manages after the site ends; art. 46, § 2, 2°, repeals the government decree of 30 January 2014 on the coordination of road works, so that repeal is deferred too. § 1 in full (all seven deferred provisions of the ordinance and the French/Dutch numbering difference 'livre VI' / 'Boek V') is recorded in lk-13e180eb-6e26-4309-a46a-b70024a7049e, which reads only § 1 and is kept.","Commencement, checked on 10 December 2026: art. 49, § 2, 2°, of the decree leaves art. 8, Book II, title 4 (coordination of sites, arts. 16 to 18) and art. 33 to enter into force 'à une date à déterminer ultérieurement', and art. 49, § 1, 1°, does the same for Book II, title 4 of the ordinance of 3 May 2018. Justel's list of implementing decrees of the decree of 4 April 2019 (source brussels-road-works-implementing-decree-2019-04-04-implementing-decrees-list: only the three special-powers decrees 2020/002, 2020/034 and 2020/048 on the temporary permit regime) and of the ordinance (source brussels-public-road-works-ordinance-2018-implementing-decrees-list: eleven decrees, the newest of 18 June 2025, published 1 July 2025) name no decree that brings these provisions into force. On those lists, as read on 10 December 2026, arts. 8, 16 to 18 and 33 of the decree and the ordinance's coordination title are not in force. Both lists are secondary sources; a commencement decree published but not yet linked by Justel cannot be ruled out.","Research proposition reviewed by Opus against the saved texts, not validated (batch P1-101, rb-9119a19f43e18229315cc812); not legal advice and no executable rule. Empty arrays do not establish the absence of further conditions, exceptions, deadlines or quantities.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-road-works-implementing-decree-2019-04-04 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2020-12-01","evidenceIds":["e6","e1","e5"],"note":"Latest known start named in Art. 49 of the decree of 4 April 2019: Art. 39 § 1, 1° and 2° a) start on 1 December 2020. The ordinance and the rest of the decree already apply from 1 October 2019. The deferred parts that the record lists have no known start and are not dated here."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-adc7b0c5-d352-47ac-82ce-c7950679437f

- inputSha256: `4d6ffa74e64fcc64a222df93846af7fb831554a301c04c3218986b9ff4c2e37a`
- dependencyDigests: `{}`
- passages: brussels-road-works-implementing-decree-2019-04-04/p-a2e3401c55042ec27595fa55 (context), brussels-road-works-implementing-decree-2019-04-04/p-c9c14daf0807501e45b8d666 (cited), brussels-road-works-implementing-decree-2019-04-04/p-858044432f0a2192f1583ca4 (context), brussels-roadworks-decree-2019-gazette-annexes/p-35259ad53c3f063a5bc1c26d (context), brussels-roadworks-decree-2019-gazette-annexes/p-9a9e5b525b0c717925ff43bf (cited), brussels-roadworks-decree-2019-gazette-annexes/p-49c4ab4b4082373e128a8136 (context), brussels-road-works-implementing-decree-2019-04-04/p-dd8a89de1a2e778e114add9f (context), brussels-road-works-implementing-decree-2019-04-04/p-3545b53a685f09a3a77e9b16 (cited), brussels-road-works-implementing-decree-2019-04-04/p-3a510a8eda572446286a27ed (context), brussels-roadworks-decree-2019-gazette-annexes/p-29abf55df057efdf82a02a94 (context), brussels-roadworks-decree-2019-gazette-annexes/p-0c4d8ab0b61a42375adbc5ae (cited), brussels-roadworks-decree-2019-gazette-annexes/p-c9b1619366e665f504fdf46b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-adc7b0c5-d352-47ac-82ce-c7950679437f","kind":"financial","title":"Brussels road-works decree of 4 April 2019, art. 42: the administrator notifies the impétrant through the IT system of the costs of measures it took ex officio; the impétrant reimburses within 30 working days of validation of the statement, failing which the amount is automatically increased by a flat 15 % for recovery costs","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-c9c14daf0807501e45b8d666","quote":"L'administrateur notifie à l'impétrant, par le biais du système informatique, le décompte des frais qu'il a exposés au titre des mesures d'office."},{"id":"e2","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-c9c14daf0807501e45b8d666","quote":"L'impétrant rembourse dans les 30 jours ouvrables à compter de la validation du décompte dans le système informatique."},{"id":"e3","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-c9c14daf0807501e45b8d666","quote":"A défaut, le montant exigé est automatiquement majoré d'un forfait de 15 % destiné à couvrir les frais de recouvrement."},{"id":"e4","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-9a9e5b525b0c717925ff43bf","quote":"De verzoeker betaalt hem terug binnen de 30 werkdagen na"},{"id":"e5","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-9a9e5b525b0c717925ff43bf","quote":"Zo niet, wordt het geëiste bedrag automatisch vermeerderd met een"},{"id":"e6","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-9a9e5b525b0c717925ff43bf","quote":"forfait van 15 % om de inningskosten te dekken."},{"id":"e7","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-3545b53a685f09a3a77e9b16","quote":"§ 2. Le présent arrêté entre en vigueur le 1er octobre 2019, sauf en ce qui concerne les dispositions suivantes :"},{"id":"e8","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-0c4d8ab0b61a42375adbc5ae","quote":"Het huidige besluit treedt in werking op 1 oktober 2019, behalve"}],"actor":{"text":"The impétrant whose site required ex officio measures; the administrator (road manager).","evidenceIds":["e1"]},"action":{"text":"The impétrant reimburses the costs of the ex officio measures notified by the administrator.","evidenceIds":["e1","e2","e4"]},"timing":[{"text":"Within 30 working days of the validation of the statement in the IT system.","evidenceIds":["e2","e4"]}],"quantities":[{"text":"Late payment: automatic flat surcharge of 15 % for recovery costs.","evidenceIds":["e3","e5","e6"]}],"limitations":["Package rq-9650bec2d5bc4d449cb6d45b36ad368b. Passages read: art. 42 (p-c9c14daf0807501e45b8d666).","Source: Justel French text of the Brussels government decree of 4 April 2019 executing the ordinance of 3 May 2018 on works on the public road (published 29 April 2019, in force 1 October 2019 with deferred parts, art. 49). The copy shows no consolidated amendment; whether this version is unchanged and in force on 9 December 2026 was not verified, and the annexes it refers to (road classes, fence, footbridge and bypass requirements, display panels, poster model) are images in the Gazette that were not read here.","The 'impétrant' is, under the ordinance of 3 May 2018 (art. 2, 6°, Dutch text 'verzoeker'), every person who intends to carry out, carries out or has carried out a site, or for whose account it is carried out; whether that is the contractor, its client or both on a given site is not settled here.","When the administrator may take measures ex officio is set by the ordinance of 3 May 2018, art. 69 (archived, Dutch text): after an order under art. 68 that the impétrant does not follow within five working days of its entry in the IT system; art. 70 leaves the period and manner of reimbursement to the Government, which art. 42 sets. Proposition lk-b162e4bb records art. 69; it is not quoted here.","For Flie: An office-entered due date for such a statement could appear among the company's payables; Flie does not receive notices from the regional system. Flie connects to no regional system (Osiris), does not decide whether a site needs an authorisation and never blocks a worker on this proposition.","Compared on 10 December 2026 with the authentic bilingual text in the Belgian Official Gazette of 29 April 2019 (source brussels-roadworks-decree-2019-gazette-annexes, an excerpt of PDF pages 220 to 266 of that issue; French column left, Dutch column right on one extracted line, m² rendered as 'm_'): same wording. The duplicate reading of this article from that text, lk-8d523c1a-9b92-42e0-a8dc-55c04be5ccb5 (batch P1-103), was merged into this proposition and deleted; its quotes and remarks that this file lacked are carried over here, including the Dutch wording quoted from the Gazette. That reading used kind 'deadline'; this one keeps 'financial'. In Dutch the administrator is 'de bestuurder' and the surcharge 'een forfait van 15 % om de inningskosten te dekken'.","Research proposition reviewed by Opus against the saved texts, not validated (batch P1-101, rb-9119a19f43e18229315cc812); not legal advice and no executable rule. Empty arrays do not establish the absence of further conditions, exceptions, deadlines or quantities.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-road-works-implementing-decree-2019-04-04 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-10-01","evidenceIds":["e7","e8"],"note":"Start of the decree of 4 April 2019 (its Art. 49 § 2). Art. 42 is not among the deferred provisions, and the archived text shows no later amendment."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ae7bda90-71ef-4cf4-aadd-7320459958d5

- inputSha256: `75d3438a068ca72177077211667ff3cf8374dbda8d8659ba5ff42caae14d31d4`
- dependencyDigests: `{}`
- passages: brussels-road-works-implementing-decree-2019-04-04/p-1977135873f09a92ec9c79a1 (context), brussels-road-works-implementing-decree-2019-04-04/p-681c50a4a9f7b687ecc81a1b (cited), brussels-road-works-implementing-decree-2019-04-04/p-29bb94a4656a6e71b33425b4 (context), brussels-roadworks-decree-2019-gazette-annexes/p-88496abff0d920ab7642a225 (context), brussels-roadworks-decree-2019-gazette-annexes/p-558dac9ec1ffc68b3dac5726 (cited), brussels-roadworks-decree-2019-gazette-annexes/p-a7e9e5194e185cdb6c55af8c (context), brussels-roadworks-decree-2019-gazette-annexes/p-3d031aa7b9f9882b85b46a34 (context), brussels-roadworks-decree-2019-gazette-annexes/p-beb6e2c8a3e25ba1809cd722 (cited), brussels-roadworks-decree-2019-gazette-annexes/p-26c2e835144c9d0acd0c51b8 (context), brussels-road-works-implementing-decree-2019-04-04/p-dd8a89de1a2e778e114add9f (context), brussels-road-works-implementing-decree-2019-04-04/p-3545b53a685f09a3a77e9b16 (cited), brussels-road-works-implementing-decree-2019-04-04/p-3a510a8eda572446286a27ed (context), brussels-roadworks-decree-2019-gazette-annexes/p-29abf55df057efdf82a02a94 (context), brussels-roadworks-decree-2019-gazette-annexes/p-0c4d8ab0b61a42375adbc5ae (cited), brussels-roadworks-decree-2019-gazette-annexes/p-c9b1619366e665f504fdf46b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ae7bda90-71ef-4cf4-aadd-7320459958d5","kind":"prohibition","title":"Brussels road-works decree of 4 April 2019, art. 36: a site may not disrupt, directly or indirectly, public transport vehicles, access to their stops and stations, or household-waste collection vehicles; if that cannot be respected, the impétrant asks the opinion of the company concerned and attaches it to the authorisation application or start notice, the requirement lapsing if no opinion is given within ten working days","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-681c50a4a9f7b687ecc81a1b","quote":"Un chantier ne peut perturber, directement ou indirectement, la circulation des véhicules de transport public et l'accessibilité à leurs arrêts et à leurs stations, ainsi que la circulation des véhicules d'enlèvement des déchets ménagers."},{"id":"e2","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-681c50a4a9f7b687ecc81a1b","quote":"Si cette prescription ne peut pas être respectée, l'impétrant, ou l'impétrant-pilote en cas de chantier coordonné, requiert l'avis de la société concernée et le joint à sa demande d'autorisation d'exécution de chantier ou à son avis de démarrage de chantier si le chantier n'est pas soumis à autorisation. A défaut d'avis rendu dans les dix jours ouvrables de la demande, cette exigence est levée."},{"id":"e3","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-558dac9ec1ffc68b3dac5726","quote":"vervoer en de toegankelijkheid van de haltes en stations ervan niet"},{"id":"e4","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-558dac9ec1ffc68b3dac5726","quote":"Als er binnen tien werkdagen na het verzoek geen advies is uitgebracht,"},{"id":"e5","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-558dac9ec1ffc68b3dac5726","quote":"l’impétrant-pilote en cas de chantier coordonné, requiert l’avis de la"},{"id":"e6","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-beb6e2c8a3e25ba1809cd722","quote":"pas de disposer de l’espace nécessaire pour assurer, conformément aux"},{"id":"e7","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-beb6e2c8a3e25ba1809cd722","quote":"peuvent, dans l’autorisation d’exécution de chantier, accorder des"},{"id":"e8","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-beb6e2c8a3e25ba1809cd722","quote":"dérogations aux exigences du présent arrêté, à la condition de donner"},{"id":"e9","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-beb6e2c8a3e25ba1809cd722","quote":"1° aux usagers actifs ;"},{"id":"e10","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-beb6e2c8a3e25ba1809cd722","quote":"2° aux véhicules de transport en commun;"},{"id":"e11","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-beb6e2c8a3e25ba1809cd722","quote":"3° aux véhicules d’urgence et aux véhicules d’enlèvement des"},{"id":"e12","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-3545b53a685f09a3a77e9b16","quote":"§ 2. Le présent arrêté entre en vigueur le 1er octobre 2019, sauf en ce qui concerne les dispositions suivantes :"},{"id":"e13","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-0c4d8ab0b61a42375adbc5ae","quote":"Het huidige besluit treedt in werking op 1 oktober 2019, behalve"}],"actor":{"text":"The impétrant, or the lead impétrant of a coordinated site.","evidenceIds":["e2","e5"]},"action":{"text":"The site does not disrupt, directly or indirectly, the movement of public transport vehicles and access to their stops and stations, or the movement of household-waste collection vehicles.","evidenceIds":["e1","e3"]},"exceptions":[{"text":"If this cannot be respected, the impétrant asks the opinion of the company concerned and attaches it to its site-execution authorisation application, or to its start notice if no authorisation is required.","evidenceIds":["e2"]},{"text":"Art. 3, second paragraph: where road or site characteristics leave too little space for the movements of all road-user types, the administrator may, in the site execution authorisation, grant derogations from the decree's requirements, provided priority is given in the order active users, public transport vehicles, emergency and household-waste vehicles, other motor vehicles. This route exists only in an authorisation; a site not subject to authorisation has only the opinion procedure of art. 36, second paragraph.","evidenceIds":["e6","e7","e8","e9","e10","e11"]}],"timing":[{"text":"Without an opinion within ten working days of the request, 'cette exigence' ('deze eis') is lifted. The French text calls the ban a 'prescription' and the lifted item an 'exigence', which points to the duty to obtain and attach the opinion; the Dutch text uses 'eis' for both, so which requirement lapses is not settled by the wording, and the article does not itself say that the disruption is then permitted.","evidenceIds":["e2","e4"]}],"limitations":["Package rq-9650bec2d5bc4d449cb6d45b36ad368b. Passages read: art. 36 (p-681c50a4a9f7b687ecc81a1b).","Source: Justel French text of the Brussels government decree of 4 April 2019 executing the ordinance of 3 May 2018 on works on the public road (published 29 April 2019, in force 1 October 2019 with deferred parts, art. 49). The copy shows no consolidated amendment; whether this version is unchanged and in force on 9 December 2026 was not verified, and the annexes it refers to (road classes, fence, footbridge and bypass requirements, display panels, poster model) are images in the Gazette that were not read here.","The 'impétrant' is, under the ordinance of 3 May 2018 (art. 2, 6°, Dutch text 'verzoeker'), every person who intends to carry out, carries out or has carried out a site, or for whose account it is carried out; whether that is the contractor, its client or both on a given site is not settled here.","The companies concerned (for example STIB or the waste collection agency) are not named in the article.","For Flie: A site record could note the date the opinion was requested so the office sees when the ten working days end; the company decides what to attach. Flie connects to no regional system (Osiris), does not decide whether a site needs an authorisation and never blocks a worker on this proposition.","Compared on 10 December 2026 with the authentic bilingual text in the Belgian Official Gazette of 29 April 2019 (source brussels-roadworks-decree-2019-gazette-annexes, an excerpt of PDF pages 220 to 266 of that issue; French column left, Dutch column right on one extracted line, m² rendered as 'm_'): same wording. The duplicate reading of this article from that text, lk-81a27820-3012-4090-99cd-3b523e4c6f8f (batch P1-103), was merged into this proposition and deleted; its quotes and remarks that this file lacked are carried over here, including the Dutch wording quoted from the Gazette. The Dutch column calls the lead impétrant 'de leidende verzoeker'.","Commencement, checked on 10 December 2026: art. 49, § 2, 2°, of the decree leaves art. 8, Book II, title 4 (coordination of sites, arts. 16 to 18) and art. 33 to enter into force 'à une date à déterminer ultérieurement', and art. 49, § 1, 1°, does the same for Book II, title 4 of the ordinance of 3 May 2018. Justel's list of implementing decrees of the decree of 4 April 2019 (source brussels-road-works-implementing-decree-2019-04-04-implementing-decrees-list: only the three special-powers decrees 2020/002, 2020/034 and 2020/048 on the temporary permit regime) and of the ordinance (source brussels-public-road-works-ordinance-2018-implementing-decrees-list: eleven decrees, the newest of 18 June 2025, published 1 July 2025) name no decree that brings these provisions into force. On those lists, as read on 10 December 2026, arts. 8, 16 to 18 and 33 of the decree and the ordinance's coordination title are not in force. Both lists are secondary sources; a commencement decree published but not yet linked by Justel cannot be ruled out. The lead impétrant (impétrant-pilote) of a coordinated site exists only under the coordination titles, so until they enter into force the rule applies to the impétrant of the site.","LR5 improvement 2026-12-16: added the art. 3, second paragraph, derogation (Gazette passage p-beb6e2c8a3e25ba1809cd722, same wording in the Justel text, art. 3): in a site execution authorisation the administrators may derogate from the decree's requirements when space is lacking, with public transport second and household-waste vehicles third in the priority order after active users. The ten-working-day timing line now records that the French and Dutch wording do not settle whether only the opinion requirement or the requirement as a whole lapses; the article does not authorise the disruption.","LR5 improvement 2026-12-16: scope. The decree's Book III executes Book III of the ordinance of 3 May 2018; ordinance art. 53 (p-94b97f2d540930087f62017f) makes that Book, unless otherwise stated, inapplicable to sites exempt from both the execution permit and particular execution conditions, and art. 54 (p-f2a90b4dc1681f077459cdb6) puts its duties on a coordinated site on the lead applicant. Art. 36 itself names the start notice of a site not subject to authorisation, and decree art. 10, par. 1, 4°, makes not affecting public transport stops a condition of exemption from authorisation; whether ordinance art. 53 limits decree art. 36 for sites exempt from both permit and particular conditions is not stated in either text.","Research proposition reviewed by Opus against the saved texts, not validated (batch P1-101, rb-9119a19f43e18229315cc812); not legal advice and no executable rule. Empty arrays do not establish the absence of further conditions, exceptions, deadlines or quantities.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-road-works-implementing-decree-2019-04-04 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-10-01","evidenceIds":["e12","e13"],"note":"Start of the decree of 4 April 2019 (its Art. 49 § 2). Arts. 3 and 36 are not among the deferred provisions, and the archived text shows no later amendment. The titles on coordination of sites are deferred and have no known start, so the parts on coordinated sites may have no effect yet."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-afe43b6f-01e9-4c94-866f-5a2b578bd34b

- inputSha256: `cd70241fc81b1daa58b0c01d16411ef044a6350d780b656a40c5187c9b6b9cb9`
- dependencyDigests: `{}`
- passages: brussels-roadworks-decree-2019-gazette-annexes/p-5559f915ee645ed02f63b79c (context), brussels-roadworks-decree-2019-gazette-annexes/p-29de35a79bb893bb79193cb3 (cited), brussels-roadworks-decree-2019-gazette-annexes/p-f873e140c1824a1ac779e8f9 (context), brussels-roadworks-decree-2019-gazette-annexes/p-29abf55df057efdf82a02a94 (context), brussels-roadworks-decree-2019-gazette-annexes/p-0c4d8ab0b61a42375adbc5ae (cited), brussels-roadworks-decree-2019-gazette-annexes/p-c9b1619366e665f504fdf46b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-afe43b6f-01e9-4c94-866f-5a2b578bd34b","kind":"obligation","title":"Brussels road-works decree of 4 April 2019, art. 25: when carrying out a site, impetrants ensure in all circumstances the safety of road users and residents and place all signage and information panels so as not to hinder users and residents or at least to limit the hindrance as far as possible","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-29de35a79bb893bb79193cb3","quote":"Art. 25. Obligation générale de sécurité et de praticabilité"},{"id":"e2","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-29de35a79bb893bb79193cb3","quote":"Les impétrants se conforment aux obligations que leur impose le"},{"id":"e3","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-29de35a79bb893bb79193cb3","quote":"présent Livre en assurant, en toutes circonstances, la sécurité des"},{"id":"e4","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-29de35a79bb893bb79193cb3","quote":"En outre, les impétrants placent toute la signalisation et tous les"},{"id":"e5","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-29de35a79bb893bb79193cb3","quote":"panneaux d’information de manière à ne pas gêner les usagers et les"},{"id":"e6","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-29de35a79bb893bb79193cb3","quote":"riverains de la voirie ou, à tout le moins, à limiter autant que possible"},{"id":"e7","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-0c4d8ab0b61a42375adbc5ae","quote":"Het huidige besluit treedt in werking op 1 oktober 2019, behalve"}],"actor":{"text":"Impetrants (Book III, execution of a site).","evidenceIds":["e2"]},"action":{"text":"Comply with Book III while ensuring the safety of road users and residents at all times, and place signage and information panels without hindering, or with minimal hindrance to, users and residents.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"limitations":["Research package rq-1b50621b3886d0224f1a348149c829a7. Source brussels-roadworks-decree-2019-gazette-annexes: Belgian Official Gazette of 29 April 2019, since 10 December 2026 an excerpt of that issue (PDF pages 220 to 266: the charging-points decree of 28 March 2019, the road-works decree and its annexes 1 to 6), extracted from PDF in two columns (French left, Dutch right, joined on one extracted line). The evidence was first read in the whole issue (SHA-256 b7257ce8…) and was rebound to the excerpt on 10 December 2026: new hash and passage IDs, same wording, every quote checked again as an exact substring. The Brussels government decree of 4 April 2019 executing the ordinance of 3 May 2018 on works on the public road is printed on Gazette pages 41246-41263. Quotes are fragments of the French column; the Dutch column on the same lines is the equally authentic Dutch text. The extraction renders m² as 'm_'.","General duty; the concrete fence, footbridge, corridor and panel requirements are in arts. 26-39 and annexes 3-5 (annexes unreadable here). Federal signalling rules (ministerial decree of 7 May 1999) also apply and are separate sources. Who is the impetrant (applicant) - the client, a utility (institutional impetrant) or the contractor carrying out the works - follows the definitions of article 2 of the ordinance of 3 May 2018 (source brussels-public-road-works-ordinance-2018), which were not re-read for this proposition.","The Justel consolidation archived as brussels-road-works-implementing-decree-2019-04-04 (French) shows the same wording without amendment markers; amendments after that archive, and the consolidated Dutch text, were not checked.","No executable rule. Empty collections do not imply that no conditions, exceptions, timing or quantities exist. Unreviewed research (PROPOSED); verify the original Gazette text in both languages, later amendments and the provisions of the ordinance it executes before any use."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-10-01","evidenceIds":["e7"],"note":"Start of the decree of 4 April 2019 (its Art. 49 § 2). Art. 25 is not among the deferred provisions, and the archived text shows no later amendment."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ba18c6a4-7756-431e-a216-e2fc795e10c7

- inputSha256: `f447279da7c744b9813b59fbca5ae07f1e2898e7858ce268d8d99d167002dbf9`
- dependencyDigests: `{}`
- passages: brussels-roadworks-decree-2019-gazette-annexes/p-106c812036e82ff6d54f4aa7 (context), brussels-roadworks-decree-2019-gazette-annexes/p-3604488a2211f9f6d1f152ee (cited), brussels-roadworks-decree-2019-gazette-annexes/p-0d773254bb67ab25b2378959 (cited), brussels-roadworks-decree-2019-gazette-annexes/p-cca836b5a026bc74a530ca3a (context), brussels-roadworks-decree-2019-gazette-annexes/p-3d031aa7b9f9882b85b46a34 (context), brussels-roadworks-decree-2019-gazette-annexes/p-beb6e2c8a3e25ba1809cd722 (cited), brussels-roadworks-decree-2019-gazette-annexes/p-26c2e835144c9d0acd0c51b8 (context), brussels-roadworks-decree-2019-gazette-annexes/p-29abf55df057efdf82a02a94 (context), brussels-roadworks-decree-2019-gazette-annexes/p-0c4d8ab0b61a42375adbc5ae (cited), brussels-roadworks-decree-2019-gazette-annexes/p-c9b1619366e665f504fdf46b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ba18c6a4-7756-431e-a216-e2fc795e10c7","kind":"obligation","title":"Brussels road-works decree of 4 April 2019, art. 22: subject to art. 3 derogations, a site execution permit imposes the obligations of annexes 3 and 4 and, where relevant, imposed access routes for heavy site traffic, temporary replacement parking places, stops or PRM installations, an express reasoning for allowed loading outside the footprint, the obligation to appoint a mediator who collects residents' complaints and forwards well-founded ones with recommendations to the impetrant, a ban on continuous open trenches or other techniques the administrator finds disproportionate, and execution by the administrator, at the impetrant's cost, of parts of the works such as opening the road, preparing the trench and repairing or reinstating the road","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-3604488a2211f9f6d1f152ee","quote":"Sous réserve de la possibilité de dérogation prévue à l’article 3,"},{"id":"e2","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-3604488a2211f9f6d1f152ee","quote":"l’autorisation d’exécution de chantier impose le respect des obligations"},{"id":"e3","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-3604488a2211f9f6d1f152ee","quote":"listées aux annexes 3 et 4 et prévoit, le cas échéant :"},{"id":"e4","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-3604488a2211f9f6d1f152ee","quote":"1° Si le chantier nécessite un charroi important : le (ou les)"},{"id":"e5","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-3604488a2211f9f6d1f152ee","quote":"itinéraire(s) de desserte imposé(s);"},{"id":"e6","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-3604488a2211f9f6d1f152ee","quote":"l’installation de substitution temporaire éventuellement imposé(e);"},{"id":"e7","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-3604488a2211f9f6d1f152ee","quote":"3° Si l’administrateur fait droit à la demande de l’impétrant de"},{"id":"e8","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-3604488a2211f9f6d1f152ee","quote":"4° L’obligation de désigner un médiateur chargé de :"},{"id":"e9","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-3604488a2211f9f6d1f152ee","quote":"a) Recueillir les doléances des riverains concernant leur informa-"},{"id":"e10","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-0d773254bb67ab25b2378959","quote":"b) Transmettre ces doléances – s’il les juge fondées – à l’impétrant,"},{"id":"e11","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-0d773254bb67ab25b2378959","quote":"5° L’interdiction de recourir à la technique des tranchées ouvertes"},{"id":"e12","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-0d773254bb67ab25b2378959","quote":"6° L’exécution par l’administrateur, aux frais de l’impétrant, de"},{"id":"e13","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-0d773254bb67ab25b2378959","quote":"parties des travaux telles que l’ouverture de la voirie, la préparation de"},{"id":"e14","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-0d773254bb67ab25b2378959","quote":"la tranchée, la réparation et/ou la réfection de la voirie."},{"id":"e15","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-beb6e2c8a3e25ba1809cd722","quote":"pas de disposer de l’espace nécessaire pour assurer, conformément aux"},{"id":"e16","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-beb6e2c8a3e25ba1809cd722","quote":"dérogations aux exigences du présent arrêté, à la condition de donner"},{"id":"e17","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-beb6e2c8a3e25ba1809cd722","quote":"1° aux usagers actifs ;"},{"id":"e18","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-beb6e2c8a3e25ba1809cd722","quote":"2° aux véhicules de transport en commun;"},{"id":"e19","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-beb6e2c8a3e25ba1809cd722","quote":"3° aux véhicules d’urgence et aux véhicules d’enlèvement des"},{"id":"e20","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-beb6e2c8a3e25ba1809cd722","quote":"4° aux autres véhicules à moteur."},{"id":"e21","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-beb6e2c8a3e25ba1809cd722","quote":"peuvent, dans l’autorisation d’exécution de chantier, accorder des"},{"id":"e22","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-0c4d8ab0b61a42375adbc5ae","quote":"Het huidige besluit treedt in werking op 1 oktober 2019, behalve"}],"actor":{"text":"Road administrator issuing the site execution permit; the impetrant bears the obligations and costs it imposes.","evidenceIds":["e2","e12"]},"action":{"text":"The permit imposes the annex 3 and 4 obligations and, where relevant, the listed measures.","evidenceIds":["e2","e3"]},"conditions":[{"text":"Heavy site traffic: imposed access route(s).","evidenceIds":["e4","e5"]},{"text":"Occupied reserved parking, stops or PRM installations: any imposed temporary replacement.","evidenceIds":["e6"]},{"text":"Loading outside the footprint allowed on request: express reasoning in the permit.","evidenceIds":["e7"]},{"text":"Mediator: collects residents' complaints on information and site management and forwards well-founded ones to the impetrant with a report of recommendations.","evidenceIds":["e8","e9","e10"]},{"text":"Ban on continuous open trenches or other disproportionate techniques.","evidenceIds":["e11"]},{"text":"Parts of the works (opening, trench preparation, repair or reinstatement) carried out by the administrator at the impetrant's cost.","evidenceIds":["e12","e13","e14"]}],"exceptions":[{"text":"The administrator may derogate under art. 3 when space is lacking, giving priority to active users, public transport, emergency and waste vehicles, then other motor vehicles.","evidenceIds":["e1","e15","e21","e16","e17","e18","e19","e20"]}],"limitations":["Research package rq-1b50621b3886d0224f1a348149c829a7. Source brussels-roadworks-decree-2019-gazette-annexes: Belgian Official Gazette of 29 April 2019, since 10 December 2026 an excerpt of that issue (PDF pages 220 to 266: the charging-points decree of 28 March 2019, the road-works decree and its annexes 1 to 6), extracted from PDF in two columns (French left, Dutch right, joined on one extracted line). The evidence was first read in the whole issue (SHA-256 b7257ce8…) and was rebound to the excerpt on 10 December 2026: new hash and passage IDs, same wording, every quote checked again as an exact substring. The Brussels government decree of 4 April 2019 executing the ordinance of 3 May 2018 on works on the public road is printed on Gazette pages 41246-41263. Quotes are fragments of the French column; the Dutch column on the same lines is the equally authentic Dutch text. The extraction renders m² as 'm_'.","The obligations of annexes 3 and 4 were not readable in this extraction. The decree's annexes (1 road classes, 2 municipal roads needing Commission advice, 3-4 site obligations, fences, footbridges and bypass corridors, 5 information panels, 6 poster model) are on the following Gazette pages, but their extraction is unreadable (font encoding); they were not read and must be checked in the original PDF or another copy.","Art. 3 (priority order for derogations) is in passage p-beb6e2c8a3e25ba1809cd722, outside the package and cited as context (e15-e21).","The passage uses 'le cas échéant': each item applies only when the permit actually imposes it; Flie must show only what the company records from its own permit.","The Justel consolidation archived as brussels-road-works-implementing-decree-2019-04-04 (French) shows the same wording without amendment markers; amendments after that archive, and the consolidated Dutch text, were not checked.","No executable rule. Empty collections do not imply that no conditions, exceptions, timing or quantities exist. Research proposition reviewed by Opus against the saved texts, not validated; verify the original Gazette text in both languages, later amendments and the provisions of the ordinance it executes before any use."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-10-01","evidenceIds":["e22"],"note":"Start of the decree of 4 April 2019 (its Art. 49 § 2). Arts. 3 and 22 are not among the deferred provisions, and the archived text shows no later amendment."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-bda88f6e-c65f-4d2e-a5aa-3cf8a4d7828e

- inputSha256: `72f1e9840134a1202c7b29f9645b00628cd13d058594e85161fa6dc2de48ebca`
- dependencyDigests: `{}`
- passages: brussels-public-road-works-ordinance-2018/p-3aca0917a507635db2869203 (context), brussels-public-road-works-ordinance-2018/p-a1eff7e515c121605ce7e85b (cited), brussels-public-road-works-ordinance-2018/p-96d3175ceddcc2a727518b63 (context), brussels-road-works-implementing-decree-2019-04-04/p-858044432f0a2192f1583ca4 (context), brussels-road-works-implementing-decree-2019-04-04/p-5a2a07d7d8478d7442d84e68 (cited), brussels-road-works-implementing-decree-2019-04-04/p-20593c0c10ea16f25e8dde37 (context), brussels-road-works-implementing-decree-2019-04-04/p-dd8a89de1a2e778e114add9f (context), brussels-road-works-implementing-decree-2019-04-04/p-3545b53a685f09a3a77e9b16 (cited), brussels-road-works-implementing-decree-2019-04-04/p-3a510a8eda572446286a27ed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-bda88f6e-c65f-4d2e-a5aa-3cf8a4d7828e","kind":"financial","title":"Brussels road works ordinance art. 81, § 8 and implementing decree of 4 April 2019, art. 44: the amounts of the administrative fines of art. 81 are indexed as fine amount x consumer price index of the month in which the fine is imposed / consumer price index of the month in which the decree was published in the Moniteur belge (29 April 2019)","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-public-road-works-ordinance-2018","passageId":"p-a1eff7e515c121605ce7e85b","quote":"De Regering kan de bedragen voorzien in onderhavig artikel aanpassen aan de evolutie van het indexcijfer der consumptieprijzen."},{"id":"e2","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-5a2a07d7d8478d7442d84e68","quote":"Le montant des amendes prévues à l'article 81 de l'ordonnance est indexé suivant la formule suivante :\n\" [montant de l'amende x IPC indice du mois de l'imposition de l'amende] / IPC indice du mois de publication du présent arrêté au Moniteur belge] \"."},{"id":"e3","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-3545b53a685f09a3a77e9b16","quote":"Le présent arrêté entre en vigueur le 1er octobre 2019"},{"id":"e4","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-3545b53a685f09a3a77e9b16","quote":"L'ordonnance du 3 mai 2018 relative aux chantiers en voirie publique entre en vigueur le 1er octobre 2019, sauf en ce qui concerne les dispositions suivantes, qui entreront en vigueur à une date à déterminer ultérieurement"}],"actor":{"text":"The sanctioning official who imposes an administrative fine under art. 81 of the ordinance, and the person fined.","evidenceIds":["e1","e2"]},"action":{"text":"Apply the indexed amount: the art. 81 fine amount multiplied by the consumer price index of the month in which the fine is imposed and divided by the consumer price index of the month in which the decree of 4 April 2019 was published in the Moniteur belge.","evidenceIds":["e2"]},"conditions":[{"text":"Art. 81, § 8 empowers the Government to adapt the amounts of art. 81 to the consumer price index; decree art. 44 uses that power.","evidenceIds":["e1","e2"]},{"text":"The decree, including art. 44, is in force from 1 October 2019.","evidenceIds":["e3"]}],"timing":[{"text":"The index of the month in which the fine is imposed is used; the base is the month of publication of the decree (published 29 April 2019, so April 2019).","evidenceIds":["e2"]}],"limitations":["Archived Justel texts of the ordinance of 3 May 2018 (Dutch) and of the decree of 4 April 2019 (French, SHA-256 a66d566b…; the Moniteur belge bilingual copy of art. 44 is also archived). Decree art. 49, § 2 (quoted) puts the decree in force on 1 October 2019; art. 44 is not among the provisions deferred. Entry into force: art. 49, § 1 of the implementing decree of 4 April 2019 (archived, quoted) puts the ordinance in force on 1 October 2019, except Book II title 4 (coordination), the delegation to the Commission, art. 45, art. 62, the appeals book, art. 80, § 4, second paragraph, and part of art. 91, which take effect on a date still to be set (no such date is archived). The articles relied on here are not among those exceptions. Justel records no amendment of the ordinance in the archived copy; later amendments and the text in force on 16 December 2026 were not verified.","The formula does not say whether it applies to the 50,000, 100,000 and 150,000 euro cumulation caps of art. 81, §§ 6 and 7 as well as to the ranges, nor which consumer price index series is meant; the index figures and the resulting amounts on any date were not archived and stay unknown.","The formula as printed in the Justel text has an unbalanced closing bracket; the quotation keeps it.","Check wording against the authentic Moniteur belge publication.","LR5 improvement 2026-12-16: split from lk-9fea7664-bb8f-4c6d-b47c-6c1d9e2381d6 after two blind Opus reviews (run-lr5-opus-w21-1dd8-a and -b); indexation was listed as an exception to the repeat-offence rule but is a separate rule covering all art. 81 amounts.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-road-works-implementing-decree-2019-04-04 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-10-01","evidenceIds":["e4","e3"],"note":"Art. 49 § 1 of the decree of 4 April 2019 puts the Brussels ordinance of 3 May 2018 on works on the public road into force on 1 October 2019, with listed exceptions. Art. 81 is not among them. The decree parts used in the record start the same day (Art. 49 § 2). The archived consolidation shows no amendment of the text. The index formula is in Art. 44 of the decree."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-9fea7664-bb8f-4c6d-b47c-6c1d9e2381d6","evidenceIds":["e1","e2"],"note":"Atomic successor holding the art. 81, § 8 indexation power and its use in decree art. 44."}]}
```

## lk-eb38a7bb-5d31-48ee-99b3-8de4dd9a837f

- inputSha256: `ccecfebeb77a2656c7cde57e74f6373b50217608bee08ee85698e0f1aa507567`
- dependencyDigests: `{}`
- passages: brussels-roadworks-decree-2019-gazette-annexes/p-0da4c91b12d19f9941dbdb11 (context), brussels-roadworks-decree-2019-gazette-annexes/p-411b7fe409af21d55216db6b (cited), brussels-roadworks-decree-2019-gazette-annexes/p-56cde1a44a0e46a953e0e810 (context), brussels-roadworks-decree-2019-gazette-annexes/p-29abf55df057efdf82a02a94 (context), brussels-roadworks-decree-2019-gazette-annexes/p-0c4d8ab0b61a42375adbc5ae (cited), brussels-roadworks-decree-2019-gazette-annexes/p-c9b1619366e665f504fdf46b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-eb38a7bb-5d31-48ee-99b3-8de4dd9a837f","kind":"obligation","title":"Brussels road-works decree of 4 April 2019, art. 23, par. 2: where a declared site (declaration d'execution de chantier) must occupy a taxi rank or a public-transport stop, the declaration file adds any proposed temporary replacement and the opinion of the Brussels Mobility taxi directorate, a requirement that lapses if no opinion is given within ten working days of the request; for other reserved parking, stops or PRM places or installations it adds any proposed temporary replacement","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-411b7fe409af21d55216db6b","quote":"§ 2. Le cas échéant, le dossier de déclaration d’exécution de chantier"},{"id":"e2","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-411b7fe409af21d55216db6b","quote":"1° Si l’emprise du chantier nécessite d’empiéter sur un emplacement"},{"id":"e3","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-411b7fe409af21d55216db6b","quote":"de stationnement réservé aux taxis ou sur un arrêt d’une ligne de"},{"id":"e4","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-411b7fe409af21d55216db6b","quote":"de substitution temporaire éventuellement proposé par l’impétrant et"},{"id":"e5","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-411b7fe409af21d55216db6b","quote":"l’avis de la Direction des Taxis de Bruxelles Mobilité à ce sujet. À défaut"},{"id":"e6","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-411b7fe409af21d55216db6b","quote":"d’avis rendu dans les dix jours ouvrables de la demande, cette exigence"},{"id":"e7","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-411b7fe409af21d55216db6b","quote":"2° Si l’emprise du chantier nécessite d’empiéter sur un emplacement"},{"id":"e8","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-411b7fe409af21d55216db6b","quote":"ou une installation (rampe, accès aux édicules des transports en"},{"id":"e9","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-0c4d8ab0b61a42375adbc5ae","quote":"Het huidige besluit treedt in werking op 1 oktober 2019, behalve"}],"actor":{"text":"Impetrant filing a declaration of execution of a site.","evidenceIds":["e1"]},"action":{"text":"Add to the declaration file the proposed temporary replacement and, for taxi ranks and public-transport stops, the taxi directorate's opinion.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"The footprint occupies a taxi rank or public-transport stop.","evidenceIds":["e2","e3"]},{"text":"The footprint occupies other reserved parking or stops, or a PRM place or installation.","evidenceIds":["e7","e8"]}],"exceptions":[{"text":"The opinion requirement lapses if no opinion is given within ten working days of the request.","evidenceIds":["e6"]}],"timing":[{"text":"Ten working days from the request for the opinion.","evidenceIds":["e6"]}],"limitations":["Research package rq-1b50621b3886d0224f1a348149c829a7. Source brussels-roadworks-decree-2019-gazette-annexes: Belgian Official Gazette of 29 April 2019, since 10 December 2026 an excerpt of that issue (PDF pages 220 to 266: the charging-points decree of 28 March 2019, the road-works decree and its annexes 1 to 6), extracted from PDF in two columns (French left, Dutch right, joined on one extracted line). The evidence was first read in the whole issue (SHA-256 b7257ce8…) and was rebound to the excerpt on 10 December 2026: new hash and passage IDs, same wording, every quote checked again as an exact substring. The Brussels government decree of 4 April 2019 executing the ordinance of 3 May 2018 on works on the public road is printed on Gazette pages 41246-41263. Quotes are fragments of the French column; the Dutch column on the same lines is the equally authentic Dutch text. The extraction renders m² as 'm_'.","Par. 1 of art. 23 (base content: nature, footprint, work zones, period, estimated duration) is in passage p-0da4c91b12d19f9941dbdb11, read as context. Art. 23, par. 2, 1° names only the taxi directorate while art. 19, par. 2, 3° also names the transport company; the difference is in the text and was not resolved.","Which sites need a declaration rather than a permit follows the ordinance, not read here. Who is the impetrant (applicant) - the client, a utility (institutional impetrant) or the contractor carrying out the works - follows the definitions of article 2 of the ordinance of 3 May 2018 (source brussels-public-road-works-ordinance-2018), which were not re-read for this proposition.","The Justel consolidation archived as brussels-road-works-implementing-decree-2019-04-04 (French) shows the same wording without amendment markers; amendments after that archive, and the consolidated Dutch text, were not checked.","No executable rule. Empty collections do not imply that no conditions, exceptions, timing or quantities exist. Research proposition reviewed by Opus against the saved texts, not validated; verify the original Gazette text in both languages, later amendments and the provisions of the ordinance it executes before any use."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-10-01","evidenceIds":["e9"],"note":"Start of the decree of 4 April 2019 (its Art. 49 § 2). Art. 23 is not among the deferred provisions, and the archived text shows no later amendment."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### brussels-roadworks-decree-2019-gazette-annexes p-fa835f8a2b7d16e6e1a3db11 (context by lk-13e180eb-6e26-4309-a46a-b70024a7049e)

```text
Art. 49. Entrée en vigueur Art. 49. Inwerkingtreding
```

### brussels-roadworks-decree-2019-gazette-annexes p-29abf55df057efdf82a02a94 (cited by lk-13e180eb-6e26-4309-a46a-b70024a7049e, lk-22eb521c-3aed-40cf-ba36-641d8dc01eea, lk-2a87b1a9-dcc4-4628-807a-84245eb11c35, lk-9ba98842-8e9f-4fc4-818f-6dc6c0bf2897, lk-adc7b0c5-d352-47ac-82ce-c7950679437f, lk-ae7bda90-71ef-4cf4-aadd-7320459958d5, lk-afe43b6f-01e9-4c94-866f-5a2b578bd34b, lk-ba18c6a4-7756-431e-a216-e2fc795e10c7, lk-eb38a7bb-5d31-48ee-99b3-8de4dd9a837f)

```text
§ 1er. L’ordonnance du 3 mai 2018 relative aux chantiers en voirie § 1. De ordonnantie van 3 mei 2018 betreffende de bouwplaatsen op
publique entre en vigueur le 1er octobre 2019, sauf en ce qui concerne de openbare weg treedt in werking op 1 oktober 2019, behalve de
les dispositions suivantes, qui entreront en vigueur à une date à volgende bepalingen, die op een later te bepalen datum in werking
déterminer ultérieurement : zullen treden:
1° Dans le livre II, le titre 4, relatif à la coordination des chantiers; 1° in boek II, titel 4, betreffende de coördinatie van de werven;
er
2° Dans le livre II, titre 5, chapitre 1 , section 1re, la sous-section 4, 2° In boek II, titel 5, hoofdstuk 1, sectie 1, ondersectie 4 betreffende de
relative à la possibilité de délégation à la Commission; mogelijkheid tot delegatie aan de Commissie;
3° L’article 45, relatif à la demande d’autorisation modificative 3° artikel 45, betreffende de vergunningsaanvraag ingediend door
introduite par un impétrant non coordonné; een niet-gecoördineerde verzoeker;
4° L’article 62, relatif à l’identification du matériel; 4° artikel 62, betreffende de identificatie van het materieel;
5° Le livre VI, relatif aux recours; 5° Boek V, betreffende het beroep;
6° L’article 80, § 4, alinéa 2; relatif à l’avertissement de l’administra- 6° artikel 80, § 4, alinea 2 ; betreffende de verwittiging van de
teur et de la Commission lors du chargement dans le système bestuurder en de Commissie tijdens de gegevensinvoer in het informa-
informatique d’un avertissement ou d’un procès-verbal; ticasysteem van een verwittiging of een proces-verbaal;
7° L’article 91 en ce qu’il abroge, dans l’ordonnance du 3 juillet 2008 7° Artikel 91 in zoverre dat het in de ordonnantie van 3 juli 2008
relative aux chantiers en voirie : betreffende de bouwplaatsen op de openbare weg wordt ingetrokken:
a) le titre 3, relatif à la coordination des chantiers; a) titel 3, betreffende de coördinatie van bouwterreinen;
b) le livre V relatif aux recours. b) Boek V met betrekking tot beroepen.
er
```

### brussels-roadworks-decree-2019-gazette-annexes p-0c4d8ab0b61a42375adbc5ae (cited by lk-13e180eb-6e26-4309-a46a-b70024a7049e, lk-22eb521c-3aed-40cf-ba36-641d8dc01eea, lk-2a87b1a9-dcc4-4628-807a-84245eb11c35, lk-9ba98842-8e9f-4fc4-818f-6dc6c0bf2897, lk-adc7b0c5-d352-47ac-82ce-c7950679437f, lk-ae7bda90-71ef-4cf4-aadd-7320459958d5, lk-afe43b6f-01e9-4c94-866f-5a2b578bd34b, lk-ba18c6a4-7756-431e-a216-e2fc795e10c7, lk-eb38a7bb-5d31-48ee-99b3-8de4dd9a837f)

```text
§ 2. Le présent arrêté entre en vigueur le 1 octobre 2019, sauf en ce § 2. Het huidige besluit treedt in werking op 1 oktober 2019, behalve
qui concerne les dispositions suivantes : wat betreft volgende bepalingen:
1° Dans l’article 39, § 1er, le point 1° et le point 2°, a), entrent en 1° in artikel 39, § 1, punt 1° en punt 2°, a), treden in werking op
vigueur le 1er décembre 2020; 1 december 2020;
2° Les dispositions suivantes entreront en vigueur à une date à 2° de volgende bepalingen zullen in werking treden op een later te
déterminer ultérieurement : bepalen datum:
a) L’article 8, relatif aux autres décisions à charger dans le système a) Artikel 8, betreffende andere beslissingen op te laden in het
informatique; informaticasysteem;
b) Dans le livre II, le titre 4, relatif à la coordination des chantiers; b) In boek II, titel 4, betreffende de coördinatie van werven;
c) L’article 33, relatif à l’identification du matériel; c) Artikel 33, betreffende de identificatie van het materieel;
d) L’article 46, § 2, 2°. d) Artikel 46, § 2, 2°.
```

### brussels-roadworks-decree-2019-gazette-annexes p-d56568041a2ddd1d46127620 (context by lk-22eb521c-3aed-40cf-ba36-641d8dc01eea)

```text
Art. 38. Circulation des usagers actifs Art. 38. Verkeer van actieve gebruikers
er
```

### brussels-roadworks-decree-2019-gazette-annexes p-2ba0fad098a0c94bdefe2224 (cited by lk-22eb521c-3aed-40cf-ba36-641d8dc01eea)

```text
§ 1 . Lorsqu’un chantier interrompt un cheminement destiné aux § 1. Wanneer een bouwplaats een voor actieve gebruikers bestemde
usagers actifs, un couloir de contournement est mis en place, qui route onderbreekt, worden omgeleide doorgangen voorzien die vol-
répond aux exigences listées à l’annexe 4, titre III, du présent arrêté. doet aan de eisen van bijlage 4, titel III, van dit besluit.
Celles des conditions énoncées à l’annexe 4, titre III, auxquelles le Degene van de voorwaarden zoals bedoeld in bijlage 4, titel III,
cheminement que le chantier interrompt ne répond pas lui-même ne waaraan de route die de bouwplaats onderbreekt niet zelf voldoet, zijn
sont pas applicables dans le cadre du chantier. niet van toepassing in het kader van de bouwplaats.
Si les caractéristiques de la voirie et/ou du chantier ne permettent Indien de kenmerken van de openbare weg en/of de bouwplaats het
pas d’établir un couloir de contournement dans l’emprise du chantier, niet mogelijk maken om een omgeleide doorgang te voorzien in het
la circulation est déviée, au moyen de la signalisation routière imposée terrein van de bouwplaats, wordt het verkeer omgeleid door middel
par le Code de la route : van verkeersborden die door de verkeerswetgeving worden opgelegd:
1° en ce qui concerne les cyclistes, sur la chaussée; 1° wat fietsers betreft op de rijbaan;
MONITEUR BELGE — 29.04.2019 — BELGISCH STAATSBLAD 41259
2° en ce qui concerne les autres usagers actifs, sur le trottoir opposé 2° wat andere actieve gebruikers betreft, op het tegenoverliggende
ou, à défaut, sur une autre portion de la voirie. voetpad of, bij ontstentenis daarvan, op een ander deel van de rijbaan.
```

### brussels-roadworks-decree-2019-gazette-annexes p-cc4387c6c884ff5acf503195 (context by lk-22eb521c-3aed-40cf-ba36-641d8dc01eea)

```text
§ 2. Lorsque le passage des engins de chantier ou la manutention des § 2. Wanneer de doorgang van bouwplaats-machines of het verplaat-
charges interfère avec la circulation des usagers de la voirie, des sen van lasten het verkeer van weggebruikers hindert, worden er
signaleurs sont positionnés de part et d’autre de tout endroit présentant signaalgevers voorzien aan weerszijden van elke plaats die een gevaar
un danger de manière à assurer la sécurité de ces usagers. vormt om de veiligheid van deze actieve gebruikers te waarborgen.
```

### brussels-roadworks-decree-2019-gazette-annexes p-3d031aa7b9f9882b85b46a34 (context by lk-22eb521c-3aed-40cf-ba36-641d8dc01eea, lk-ae7bda90-71ef-4cf4-aadd-7320459958d5, lk-ba18c6a4-7756-431e-a216-e2fc795e10c7)

```text
Art. 2. Habilitation Art. 2. Machtiging
Les missions d’administrateur qui incombent à la Région de De opdrachten van de bestuurder die het Brussels Hoofdstedelijk
Bruxelles-Capitale sont exercées par la Direction Coordination des Gewest toekomen worden door de Directie Coördinatie van de
Chantiers de Bruxelles Mobilité. Bouwplaatsen van Brussel Mobiliteit uitgeoefend.
```

### brussels-roadworks-decree-2019-gazette-annexes p-beb6e2c8a3e25ba1809cd722 (cited by lk-22eb521c-3aed-40cf-ba36-641d8dc01eea, lk-ae7bda90-71ef-4cf4-aadd-7320459958d5, lk-ba18c6a4-7756-431e-a216-e2fc795e10c7)

```text
Art. 3. Ordre de priorité et dérogation Art. 3. Prioriteitsrangschikking en afwijking
Les impétrants et les administrateurs conçoivent, organisent, gèrent, De verzoekers en bestuurders ontwerpen, organiseren, beheren,
autorisent et contrôlent les chantiers de manière à préserver autant que valideren en controleren werven zodat de leefbaarheid van de openbare
possible, autour du chantier, la viabilité de la voirie, dans le respect du weg rond de bouwplaats zoveel mogelijk gevrijwaard werd, met
présent arrêté et de ses annexes 3 et 4. inachtneming van dit besluit en van de bijlagen 3 en 4 ervan.
Si les caractéristiques de la voirie et/ou du chantier ne permettent Als de kenmerken van de openbare weg en/of van de bouwplaats
pas de disposer de l’espace nécessaire pour assurer, conformément aux het niet mogelijk maken om over de noodzakelijke ruimte te beschikken
exigences visées à l’alinéa précédent, les déplacements de tous les types om verplaatsingen van alle soorten van gebruikers van de openbare
d’usagers de la voirie concernée par le chantier, les administrateurs weg die door de bouwplaats ingenomen is te verzekeren overeenkom-
peuvent, dans l’autorisation d’exécution de chantier, accorder des stig de eisen van het vorige lid, kunnen de bestuurders afwijkingen tot
dérogations aux exigences du présent arrêté, à la condition de donner eisen van dit besluit toestaan in de uitvoeringsvergunning, op voor-
la priorité, dans l’ordre suivant : waarde dat voorrang werd gegeven in de volgende volgorde:
1° aux usagers actifs ; 1° aan actieve gebruikers;
2° aux véhicules de transport en commun; 2° aan voertuigen van het openbaar vervoer;
3° aux véhicules d’urgence et aux véhicules d’enlèvement des 3° aan voertuigen van hulpdiensten en aan voertuigen die huishou-
déchets ménagers; delijk afval ophalen;
4° aux autres véhicules à moteur. 4° aan andere motorvoertuigen.
TITRE 3. — LA COMMISSION DE COORDINATION TITEL 3. — DE COÖRDINATIECOMMISSIE
DES CHANTIERS VAN DE BOUWPLAATSEN
```

### brussels-roadworks-decree-2019-gazette-annexes p-26c2e835144c9d0acd0c51b8 (context by lk-22eb521c-3aed-40cf-ba36-641d8dc01eea, lk-ae7bda90-71ef-4cf4-aadd-7320459958d5, lk-ba18c6a4-7756-431e-a216-e2fc795e10c7)

```text
Art. 4. Organisation et fonctionnement Art. 4. Organisatie en uitwerking
er
```

### brussels-roadworks-decree-2019-gazette-annexes p-c9b1619366e665f504fdf46b (context by lk-22eb521c-3aed-40cf-ba36-641d8dc01eea, lk-2a87b1a9-dcc4-4628-807a-84245eb11c35, lk-9ba98842-8e9f-4fc4-818f-6dc6c0bf2897, lk-adc7b0c5-d352-47ac-82ce-c7950679437f, lk-ae7bda90-71ef-4cf4-aadd-7320459958d5, lk-afe43b6f-01e9-4c94-866f-5a2b578bd34b, lk-ba18c6a4-7756-431e-a216-e2fc795e10c7, lk-eb38a7bb-5d31-48ee-99b3-8de4dd9a837f)

```text
Art. 50. Le Ministre ayant la Mobilité dans ses attributions est Art. 50. De minister bevoegd voor Mobiliteit is belast met de
chargé de l’exécution du présent arrêté. uitvoering van dit besluit.
Bruxelles, le 4 avril 2019. Brussel, 4 april 2019.
Pour le Gouvernement de la Région de Bruxelles-Capitale : Voor de Brusselse Hoofdstedelijke Regering :
Le Ministre-Président du Gouvernement de la Région de Bruxelles- De Minister-President van de Brusselse Hoofdstedelijke Regering,
Capitale chargé des Pouvoirs locaux, du Développement territorial, bevoegd voor Plaatselijke Besturen, Territoriale Ontwikkeling, Stede-
de la Politique de la Ville, des Monuments et Sites, des Affaires lijk Beleid, Monumenten en Landschappen, Studentenaangelegen-
étudiantes, du Tourisme, de la Fonction publique, de la Recherche heden, Toerisme, Openbaar Ambt, Wetenschappelijk Onderzoek en
scientifique et de la Propreté publique, Openbare Netheid,
R. VERVOORT R. VERVOORT
Le Ministre du Gouvernement de la Région de Bruxelles-Capitale, De Minister van de Brusselse Hoofdstedelijke Regering,
chargé de la Mobilité et des Travaux publics, bevoegd voor mobiliteit en Openbare Werken,
P. SMET P. SMET
MONITEUR BELGE — 29.04.2019 — BELGISCH STAATSBLAD 41263
0
1
23345416784191  241691
2 4 141840 84314430
12191

```

### brussels-roadworks-decree-2019-gazette-annexes p-5890ac06eba668a44e6d8d03 (context by lk-2a87b1a9-dcc4-4628-807a-84245eb11c35)

```text
Art. 19. Dossier de demande d’autorisation d’exécution de chantier Art. 19. Dossier van aanvraag van uitvoeringsvergunning
```

### brussels-roadworks-decree-2019-gazette-annexes p-652246d115230c01f58d55da (cited by lk-2a87b1a9-dcc4-4628-807a-84245eb11c35)

```text
§ 1er. Le dossier de demande d’autorisation d’exécution de chantier § 1er. Het dossier van aanvraag van uitvoeringsvergunning bevat de
contient les informations suivantes : volgende informatie:
1° La nature du chantier; 1° De aard van de bouwplaats;
2° Les limites de l’emprise du chantier envisagée; 2° De grenzen van het beoogde terrein van de bouwplaats;
3° La ou les zone(s) de travail; 3° De werkzone(s);
4° Les zones de chargement/ déchargement, de stationnement des 4° De los- en laadzones, parkeerzones van de voertuigen voor/van
véhicules de chantier, de placement de containers et de stockage; de bouwplaats, de zones voor de plaatsing van containers en de
opslagzones;
5° La période d’exécution envisagée; 5° De beoogde uitvoeringsperiode;
6° La durée estimée du chantier; 6° De geraamde duur van de bouwplaats;
7° Une brève description, en termes non techniques, à destination du 7° Een korte beschrijving, in niet-technische termen, voor het publiek,
public, des travaux à effectuer et de leur finalité. van de werken die uitgevoerd moeten worden en het doel ervan.
```

### brussels-roadworks-decree-2019-gazette-annexes p-f8a120525edae776bfdc9b2b (cited by lk-2a87b1a9-dcc4-4628-807a-84245eb11c35)

```text
§ 2. Le cas échéant, le dossier de demande d’autorisation d’exécution § 2. In voorkomend geval bevat het dossier van aanvraag van
de chantier contient les informations complémentaires suivantes : uitvoeringsvergunning de volgende aanvullende informatie:
1° Pour les chantiers soumis à l’obligation de coordination : le 1° Voor bouwplaatsen onderworpen aan de coördinatieverplichting:
rapport de coordination visé à l’article 27 de l’ordonnance. het coördinatie-verslag bedoeld in artikel 27 van de ordonnantie.
2° Si le chantier nécessite un charroi important : le(s) itinéraire(s) de 2° Indien de bouwplaats een belangrijk werfverkeer vereist: de door
desserte proposé(s) par l’impétrant; de verzoeker voorgestelde aanvoerroute(s);
3° Si l’emprise du chantier nécessite d’empiéter sur un emplacement 3° Indien er voor het terrein van de bouwplaats een parkeerzone voor
de stationnement réservé aux taxis ou sur un arrêt d’une ligne de taxi’s of een stopplaats van een openbaarvervoerslijn moet worden
transports en commun : la localisation de l’emplacement de substitu- ingenomen: de locatie van de eventueel door de verzoeker voorgestelde
tion temporaire éventuellement proposé par l’impétrant et l’avis, tijdelijke vervangplaats en het respectievelijke advies van de Directie
respectivement, de la Direction des Taxis de Bruxelles Mobilité ou de la Taxi’s van Brussel Mobiliteit of de openbaarvervoermaatschappij
société de transports en commun concernée à ce sujet; hieromtrent;
4° Si l’emprise du chantier nécessite d’empiéter sur un emplacement 4° Indien er voor het terrein van de bouwplaats een parkeerzone of
de stationnement ou sur un arrêt réservé à une autre catégorie de een stopplaats voor een andere categorie van voertuigen dan die
véhicules que celles visées au point précédent ou sur un emplacement bedoeld in het vorige punt moet worden ingenomen, of een plaats of
ou une installation (rampe, accès aux édicules des transports en een installatie (oprijplaat, toegang tot de kiosken van het openbaar
commun...) destiné(e) aux PMR : la localisation de l’emplacement, de vervoer...) bestemd voor PBM: de locatie van de plaats, de stopplaats of
l’arrêt ou de l’installation de substitution temporaire éventuellement de eventueel door de verzoeker voorgestelde vervanginstallatie;
proposé(e) par l’impétrant;
5° Si l’impétrant souhaite effectuer des opérations de chargement/ 5° Indien de verzoeker specifieke laad-/loswerken wenst uit te
```

### brussels-roadworks-decree-2019-gazette-annexes p-ea182ef7feb53ac1c6b58435 (context by lk-2a87b1a9-dcc4-4628-807a-84245eb11c35)

```text
déchargement ponctuelles en dehors de l’emprise du chantier : une voeren buiten het terrein van de bouwplaats: een uitdrukkelijk
demande expressément motivée à ce sujet. gemotiveerde aanvraag hiertoe.
Sous-section 2. — L’avis de la Commission Subafdeling 1. — Het advies van de Commissie
```

### brussels-road-works-implementing-decree-2019-04-04 p-dd8a89de1a2e778e114add9f (context by lk-9ba98842-8e9f-4fc4-818f-6dc6c0bf2897, lk-adc7b0c5-d352-47ac-82ce-c7950679437f, lk-ae7bda90-71ef-4cf4-aadd-7320459958d5, lk-bda88f6e-c65f-4d2e-a5aa-3cf8a4d7828e)

```text
Art. 48. Disposition transitoire
Les dossiers de demande d'autorisation d'exécution de chantier qui ont fait l'objet d'un accusé de réception de dossier complet conformément à l'article 36 de l'ordonnance du 3 juillet 2008 relative aux chantiers en voirie sont instruits conformément aux dispositions de l'arrêté du Gouvernement de la Région de Bruxelles-Capitale du 30 janvier 2014 relatif à la coordination des chantiers en voirie exécutant le Livre II, Titre 4, CHAPITRE 1er et CHAPITRE 2, section 1re et section 2 de cette ordonnance. Pour le surplus, les dispositions du présent arrêté leur sont applicables.
```

### brussels-road-works-implementing-decree-2019-04-04 p-3545b53a685f09a3a77e9b16 (cited by lk-9ba98842-8e9f-4fc4-818f-6dc6c0bf2897, lk-adc7b0c5-d352-47ac-82ce-c7950679437f, lk-ae7bda90-71ef-4cf4-aadd-7320459958d5, lk-bda88f6e-c65f-4d2e-a5aa-3cf8a4d7828e)

```text
Art. 49. Entrée en vigueur
§ 1er. L'ordonnance du 3 mai 2018 relative aux chantiers en voirie publique entre en vigueur le 1er octobre 2019, sauf en ce qui concerne les dispositions suivantes, qui entreront en vigueur à une date à déterminer ultérieurement :
1° Dans le livre II, le titre 4, relatif à la coordination des chantiers;
2° Dans le livre II, titre 5, chapitre 1er, section 1re, la sous-section 4, relative à la possibilité de délégation à la Commission;
3° L'article 45, relatif à la demande d'autorisation modificative introduite par un impétrant non coordonné;
4° L'article 62, relatif à l'identification du matériel;
5° Le livre VI, relatif aux recours;
6° L'article 80, § 4, alinéa 2; relatif à l'avertissement de l'administrateur et de la Commission lors du chargement dans le système informatique d'un avertissement ou d'un procès-verbal;
7° L'article 91 en ce qu'il abroge, dans l'ordonnance du 3 juillet 2008 relative aux chantiers en voirie :
a) le titre 3, relatif à la coordination des chantiers;
b) le livre V relatif aux recours.
§ 2. Le présent arrêté entre en vigueur le 1er octobre 2019, sauf en ce qui concerne les dispositions suivantes :
1° Dans l'article 39, § 1er, le point 1° et le point 2°, a), entrent en vigueur le 1er décembre 2020;
2° Les dispositions suivantes entreront en vigueur à une date à déterminer ultérieurement :
a) L'article 8, relatif aux autres décisions à charger dans le système informatique;
b) Dans le livre II, le titre 4, relatif à la coordination des chantiers;
c) L'article 33, relatif à l'identification du matériel;
d) L'article 46, § 2, 2°.
```

### brussels-road-works-implementing-decree-2019-04-04 p-3a510a8eda572446286a27ed (context by lk-9ba98842-8e9f-4fc4-818f-6dc6c0bf2897, lk-adc7b0c5-d352-47ac-82ce-c7950679437f, lk-ae7bda90-71ef-4cf4-aadd-7320459958d5, lk-bda88f6e-c65f-4d2e-a5aa-3cf8a4d7828e)

```text
Art. 50. Le Ministre ayant la Mobilité dans ses attributions est chargé de l'exécution du présent arrêté.
ANNEXES.
Art. N.
(Image non reprise pour des raisons techniques, voir M.B. du 29-04-2019, p. 41263)
```

### brussels-road-works-implementing-decree-2019-04-04 p-a2e3401c55042ec27595fa55 (context by lk-adc7b0c5-d352-47ac-82ce-c7950679437f)

```text
Art. 41. Interdiction d'exécution de chantier coordonné durant trois ans
L'avis de délivrance de la décision levant l'interdiction visée à l'article 67 de l'ordonnance est affiché au plus tard 10 jours ouvrables à compter de la validation de la décision dans le système informatique et est conforme au modèle joint en annexe 6.
L'affiche est imprimée en noir sur papier blanc de format DIN A2. Elle est disposée en trottoir, parallèlement à celui-ci, à une hauteur de 1,50 mètre, au besoin sur une palissade ou sur un panneau sur piquet, et est maintenue en parfait état de visibilité et de lisibilité durant 6 jours ouvrables.
Une affiche est placée à chaque extrémité du périmètre concerné par la décision et, si ce périmètre fait plus de 100 m de longueur, au maximum tous les 100 mètres.
L'affiche est munie d'un code QR généré par le système informatique qui permet d'en localiser le positionnement; pour ce faire, le code QR est flashé lors de la mise en place et du retrait de chaque affiche.
A défaut de respecter les exigences qui précèdent, aucune autorisation d'exécution d'un chantier coordonné ne peut être délivrée.
TITRE 3. - MESURES D'OFFICE
```

### brussels-road-works-implementing-decree-2019-04-04 p-c9c14daf0807501e45b8d666 (cited by lk-adc7b0c5-d352-47ac-82ce-c7950679437f)

```text
Art. 42. Remboursement
L'administrateur notifie à l'impétrant, par le biais du système informatique, le décompte des frais qu'il a exposés au titre des mesures d'office.
L'impétrant rembourse dans les 30 jours ouvrables à compter de la validation du décompte dans le système informatique.
A défaut, le montant exigé est automatiquement majoré d'un forfait de 15 % destiné à couvrir les frais de recouvrement.
LIVRE IV. - CONCILIATION
```

### brussels-road-works-implementing-decree-2019-04-04 p-858044432f0a2192f1583ca4 (context by lk-adc7b0c5-d352-47ac-82ce-c7950679437f, lk-bda88f6e-c65f-4d2e-a5aa-3cf8a4d7828e)

```text
Art. 43. Fonctionnement et organisation du comité de conciliation
§ 1er. Dans les 7 jours ouvrables de l'introduction de la demande en conciliation dans le système informatique, le Président de la Commission désigne les trois assesseurs visés à l'article 73, § 1er, de l'ordonnance.
En cas d'absence du Président, celui-ci peut être remplacé par tout membre de la Commission nommé sur présentation du Ministre ayant les Travaux Publics dans ses attributions.
§ 2. Le comité de conciliation par le biais du système informatique, donne accès au constat d'accord à toutes les personnes concernées, dans les 20 jours ouvrables suivant la date de la réunion de conciliation, lorsque le constat emporte :
1° Reconnaissance de la fin de la défaillance de l'impétrant;
2° Délivrance ou modification de l'autorisation d'exécution de chantier ou des conditions particulières d'exécution.
§ 3. Le Secrétariat permanent charge le procès-verbal de la réunion dans le système informatique au plus tard 5 jours ouvrables après la date de la réunion.
LIVRE V. - LES SANCTIONS
```

### brussels-roadworks-decree-2019-gazette-annexes p-35259ad53c3f063a5bc1c26d (context by lk-adc7b0c5-d352-47ac-82ce-c7950679437f)

```text
verleend.
TITRE 3. — MESURES D’OFFICE TITEL 3. — MAATREGELEN VAN AMBTSWEGE
```

### brussels-roadworks-decree-2019-gazette-annexes p-9a9e5b525b0c717925ff43bf (cited by lk-adc7b0c5-d352-47ac-82ce-c7950679437f)

```text
Art. 42. Remboursement Art. 42. Terugbetaling
L’administrateur notifie à l’impétrant, par le biais du système De bestuurder stelt de verzoeker via het informaticasysteem in
informatique, le décompte des frais qu’il a exposés au titre des mesures kennis van de afrekening van de kosten die hij in het kader van de
d’office. ambtshalve genomen maatregelen heeft gemaakt.
L’impétrant rembourse dans les 30 jours ouvrables à compter de la De verzoeker betaalt hem terug binnen de 30 werkdagen na
validation du décompte dans le système informatique. validering van de afrekening in het informaticasysteem.
À défaut, le montant exigé est automatiquement majoré d’un forfait Zo niet, wordt het geëiste bedrag automatisch vermeerderd met een
de 15 % destiné à couvrir les frais de recouvrement. forfait van 15 % om de inningskosten te dekken.
LIVRE IV. — CONCILIATION BOEK IV. — VERZOENING
```

### brussels-roadworks-decree-2019-gazette-annexes p-49c4ab4b4082373e128a8136 (context by lk-adc7b0c5-d352-47ac-82ce-c7950679437f)

```text
Art. 43. Fonctionnement et organisation du comité de conciliation Art. 43. Werking en organisatie van het Verzoeningscomité
```

### brussels-road-works-implementing-decree-2019-04-04 p-1977135873f09a92ec9c79a1 (context by lk-ae7bda90-71ef-4cf4-aadd-7320459958d5)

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

### brussels-road-works-implementing-decree-2019-04-04 p-681c50a4a9f7b687ecc81a1b (cited by lk-ae7bda90-71ef-4cf4-aadd-7320459958d5)

```text
Art. 36. Circulation des véhicules de transport public et d'enlèvement des déchets ménagers
Un chantier ne peut perturber, directement ou indirectement, la circulation des véhicules de transport public et l'accessibilité à leurs arrêts et à leurs stations, ainsi que la circulation des véhicules d'enlèvement des déchets ménagers.
Si cette prescription ne peut pas être respectée, l'impétrant, ou l'impétrant-pilote en cas de chantier coordonné, requiert l'avis de la société concernée et le joint à sa demande d'autorisation d'exécution de chantier ou à son avis de démarrage de chantier si le chantier n'est pas soumis à autorisation. A défaut d'avis rendu dans les dix jours ouvrables de la demande, cette exigence est levée.
```

### brussels-road-works-implementing-decree-2019-04-04 p-29bb94a4656a6e71b33425b4 (context by lk-ae7bda90-71ef-4cf4-aadd-7320459958d5)

```text
Art. 37. Clôture du chantier
§ 1er. L'emprise du chantier est isolée, en permanence, des espaces réservés à la circulation des usagers de la voirie.
Cet isolement est effectué par des barrières de clôture conformes aux exigences listées à l'annexe 4, titre I, du présent arrêté.
§ 2. Sous réserve de ce que prévoient l'ordonnance et le présent arrêté ou de ce qu'impose une autre disposition légale ou réglementaire, aucun affichage, de quelque nature que ce soit, n'est autorisé sur la clôture d'un chantier.
§ 3. Il peut être dérogé à l'interdiction énoncée au § 2 aux conditions suivantes :
1° La dérogation vise à utiliser les clôtures :
a) Comme dispositif d'information pouvant concerner le chantier et les objectifs poursuivis par celui-ci;
b) Comme dispositif d'information pouvant concerner l'accessibilité au sein et aux alentours de l'emprise du chantier;
c) Comme support pour des oeuvres d'art ou des reproductions d'oeuvres d'art;
2° Les dispositifs mentionnés au 1° sont :
a) Majoritairement composés de matériaux recyclés;
b) Gérés afin d'être revalorisés après utilisation (réutilisation, recyclage, ...) ;
3° La publicité commerciale est interdite;
4° Les clôtures dérogatoires ne peuvent pas :
a) S'écarter des exigences de l'annexe 4, titre I, relatives à la dimension des clôtures, à leur rigidité ou aux dimensions des logos;
b) Mettre en péril la lisibilité de la situation en voirie;
c) Causer un problème avec le contraste, la réflexion de la lumière, l'usage des couleurs des dispositifs dérogatoires dans le contexte urbain;
d) Mettre en péril la sécurité des usagers de la voirie;
e) Entraîner des nuisances complémentaires de quelque ordre que ce soit (sonores, vibratoires, etc.).
§ 4. Si toutes les conditions visées au § 3 ne sont pas remplies, l'administrateur peut exiger la remise en conformité sans délai à l'ensemble des exigences de l'annexe 4, titre I.
```

### brussels-roadworks-decree-2019-gazette-annexes p-88496abff0d920ab7642a225 (context by lk-ae7bda90-71ef-4cf4-aadd-7320459958d5)

```text
SIAMU et le joint à sa demande d’autorisation d’exécution de chantier, neerde bouwplaats en voegt hij dit bij zijn aanvraag tot uitvoeringsver-
ou à son avis de démarrage de chantier si le chantier n’est pas soumis gunning, of zijn bericht van opstarting van de bouwplaats indien de
à autorisation. bouwplaats niet aan een vergunning is onderworpen.
41258 MONITEUR BELGE — 29.04.2019 — BELGISCH STAATSBLAD
```

### brussels-roadworks-decree-2019-gazette-annexes p-558dac9ec1ffc68b3dac5726 (cited by lk-ae7bda90-71ef-4cf4-aadd-7320459958d5)

```text
Art. 36. Circulation des véhicules de transport public et d’enlève- Art. 36. Verkeer van voertuigen voor openbaar vervoer en voertui-
ment des déchets ménagers gen die huishoudelijk afval ophalen
Un chantier ne peut perturber, directement ou indirectement, la Een bouwplaats mag het verkeer van voertuigen voor openbaar
circulation des véhicules de transport public et l’accessibilité à leurs vervoer en de toegankelijkheid van de haltes en stations ervan niet
arrêts et à leurs stations, ainsi que la circulation des véhicules direct of indirect verstoren. Dit geldt ook voor voertuigen die
d’enlèvement des déchets ménagers. huishoudelijk afval ophalen.
Si cette prescription ne peut pas être respectée, l’impétrant, ou Indien niet aan deze eis kan worden voldaan, vraagt de verzoeker of
l’impétrant-pilote en cas de chantier coordonné, requiert l’avis de la leidende verzoeker bij een gecoördineerde bouwplaats het advies van
société concernée et le joint à sa demande d’autorisation d’exécution de de desbetreffende onderneming en voegt hij dit bij aan zijn aanvraag tot
chantier ou à son avis de démarrage de chantier si le chantier n’est pas uitvoeringsvergunning of zijn bericht van opstarting van de bouw-
soumis à autorisation. À défaut d’avis rendu dans les dix jours plaats indien de bouwplaats niet aan een vergunning is onderworpen.
ouvrables de la demande, cette exigence est levée. Als er binnen tien werkdagen na het verzoek geen advies is uitgebracht,
is deze eis opgeheven.
```

### brussels-roadworks-decree-2019-gazette-annexes p-a7e9e5194e185cdb6c55af8c (context by lk-ae7bda90-71ef-4cf4-aadd-7320459958d5)

```text
Art. 37. Clôture du chantier Art. 37. Afsluiting van de bouwplaats
```

### brussels-roadworks-decree-2019-gazette-annexes p-5559f915ee645ed02f63b79c (context by lk-afe43b6f-01e9-4c94-866f-5a2b578bd34b)

```text
§ 2. Sont dispensées de conditions particulières d’exécution les § 2. De in artikel 10, §2, bedoelde specifieke interventies zijn
interventions ponctuelles visées à l’article 10, § 2, dans les conditions vrijgesteld van bijzondere uitvoeringsvoorwaarden, onder de voorwaar-
prévues par cette disposition. den zoals bepaald in dit artikel.
LIVRE III. — EXÉCUTION D’UN CHANTIER BOEK III. — UITVOERING VAN EEN BOUWPLAATS
er
TITRE 1 . — DISPOSITIONS GÉNÉRALES TITEL 1. — Algemene bepalingen
```

### brussels-roadworks-decree-2019-gazette-annexes p-29de35a79bb893bb79193cb3 (cited by lk-afe43b6f-01e9-4c94-866f-5a2b578bd34b)

```text
Art. 25. Obligation générale de sécurité et de praticabilité Art. 25. Algemene eisen op het gebied van beveiliging en uitvoer-
baarheid
Les impétrants se conforment aux obligations que leur impose le De verzoekers moeten voldoen aan de verplichtingen die dit Boek
présent Livre en assurant, en toutes circonstances, la sécurité des hen oplegt door in alle omstandigheden de veiligheid van de wegge-
usagers et des riverains de la voirie. bruikers en de buurtbewoners te garanderen.
41256 MONITEUR BELGE — 29.04.2019 — BELGISCH STAATSBLAD
En outre, les impétrants placent toute la signalisation et tous les Daarnaast brengen de verzoekers alle signalisatie en informatiebor-
panneaux d’information de manière à ne pas gêner les usagers et les den aan, zonder de weggebruikers en buurtbewoners te hinderen of, op
riverains de la voirie ou, à tout le moins, à limiter autant que possible zijn minst, door het ongemak zoveel mogelijk te beperken.
la gêne occasionnée.
TITRE 2. — OBLIGATIONS DE CHANTIER TITEL 2. — BOUWPLAATSVERPLICHTINGEN
er
CHAPITRE 1 . — Avant le début du chantier HOOFDSTUK 1. — Vóór het begin van de bouwplaats
ère
Section 1 . — Information active Afdeling 1. — Actieve informatie
```

### brussels-roadworks-decree-2019-gazette-annexes p-f873e140c1824a1ac779e8f9 (context by lk-afe43b6f-01e9-4c94-866f-5a2b578bd34b)

```text
Art. 26. Information des autorités – responsable du chantier Art. 26. Informatie aan de overheden – verantwoordelijke voor de
werken
```

### brussels-roadworks-decree-2019-gazette-annexes p-106c812036e82ff6d54f4aa7 (context by lk-ba18c6a4-7756-431e-a216-e2fc795e10c7)

```text
Art. 21. Voiries communales nécessitant l’avis de la Commission Art. 21. Gemeentelijke wegen die het advies van de Commissie
vereisen
La liste des voiries communales visées à l’article 32, alinéa 1er, 2°, de De lijst met gemeentelijke wegen bedoeld in artikel 32, lid 1, 2°, van
l’ordonnance est jointe en annexe 2. de ordonnantie is bijgevoegd in bijlage 2.
Section 2. — Le contenu de l’autorisation Afdeling 2. — De inhoud van de vergunning
```

### brussels-roadworks-decree-2019-gazette-annexes p-3604488a2211f9f6d1f152ee (cited by lk-ba18c6a4-7756-431e-a216-e2fc795e10c7)

```text
Art. 22. Contenu Art. 22. Inhoud
Sous réserve de la possibilité de dérogation prévue à l’article 3, Onder voorbehoud van de in artikel 3 voorziene mogelijkheid tot
l’autorisation d’exécution de chantier impose le respect des obligations afwijking, wordt in de uitvoeringsvergunning bepaald dat aan de in
listées aux annexes 3 et 4 et prévoit, le cas échéant : bijlagen 3 en 4 genoemde verplichtingen moet worden voldaan en
voorziet deze vergunning:
1° Si le chantier nécessite un charroi important : le (ou les) 1° Indien de bouwplaats een belangrijk werfverkeer vereist: de
itinéraire(s) de desserte imposé(s); opgelegde aanvoerroute(s);
2° Si l’emprise du chantier nécessite d’empiéter sur un emplacement 2° Indien er voor het terrein van de bouwplaats een parkeerzone voor
de stationnement réservé à une catégorie de véhicules, ou sur un arrêt een andere categorie van voertuigen of een stopplaats voor een
d’une ligne de transports en commun, ou sur un emplacement ou une openbaarvervoerslijn, of een plaats of installatie moet worden ingeno-
installation (rampe, accès aux édicules des transports en commun...) men (oprijplaat, toegang tot de kiosken van het openbaar vervoer...)
MONITEUR BELGE — 29.04.2019 — BELGISCH STAATSBLAD 41255
destiné(e) aux PMR : la localisation de l’emplacement, de l’arrêt ou de bestemd voor PBM: de locatie van de plaats, de stopplaats of de
l’installation de substitution temporaire éventuellement imposé(e); eventueel door de verzoeker opgelegde vervanginstallatie;
3° Si l’administrateur fait droit à la demande de l’impétrant de 3° Indien de bestuurder de aanvraag van de verzoeker inwilligt om
pouvoir effectuer des opérations de chargement/déchargement ponc- laad-/loswerkzaamheden te kunnen uitvoeren: een uitdrukkelijke
tuelles en dehors de l’emprise du chantier : une motivation expresse de motivering van deze beslissing;
cette décision;
4° L’obligation de désigner un médiateur chargé de : 4° De verplichting om een bemiddelaar aan te stellen belast met:
a) Recueillir les doléances des riverains concernant leur informa- a) Het verzamelen van klachten van buurtbewoners betreffende de
```

### brussels-roadworks-decree-2019-gazette-annexes p-0d773254bb67ab25b2378959 (cited by lk-ba18c6a4-7756-431e-a216-e2fc795e10c7)

```text
tion et la gestion du chantier; informatie aan hen en het beheer van de bouwplaats;
b) Transmettre ces doléances – s’il les juge fondées – à l’impétrant, b) Het overmaken van deze klachten – indien hij ze gegrond acht
accompagnées d’un rapport formulant ses recommandations. – aan de verzoeker, vergezeld van een verslag met zijn
aanbevelingen.
5° L’interdiction de recourir à la technique des tranchées ouvertes 5° Het verbod op het gebruik van de continue open sleuven techniek
continues et/ou à toute autre technique dont l’administrateur estime- en/of van elke andere techniek die de bestuurder onevenredig zou
rait les incidences disproportionnées; vinden;
6° L’exécution par l’administrateur, aux frais de l’impétrant, de 6° De uitvoering door de bestuurder, op kosten van de verzoeker, van
parties des travaux telles que l’ouverture de la voirie, la préparation de delen van de werken zoals de opening van de weg, de voorbereiding
la tranchée, la réparation et/ou la réfection de la voirie. van de sleuven, de reparatie en/of de reparatie van de weg.
CHAPITRE 3. — La déclaration d’exécution de chantier HOOFDSTUK 3. — De uitvoeringsverklaring
```

### brussels-roadworks-decree-2019-gazette-annexes p-cca836b5a026bc74a530ca3a (context by lk-ba18c6a4-7756-431e-a216-e2fc795e10c7)

```text
Art. 23. Contenu de la déclaration d’exécution de chantier Art. 23. Inhoud van de uitvoeringsverklaring
er
```

### brussels-public-road-works-ordinance-2018 p-3aca0917a507635db2869203 (context by lk-bda88f6e-c65f-4d2e-a5aa-3cf8a4d7828e)

```text
Art. 81. � 1. Is beboetbaar met een administratieve boete van 250 euro tot 25.000 euro :
1� eenieder die :
a) een bouwplaats opstart zonder uitvoeringsvergunning ;
b) op welke wijze ook, de voorschriften van artikel 68, eerste en tweede lid, alsook de bevelen van de bestuurder bedoeld in de artikelen 51, 63, � 2, en 68, negeert ;
2� de institutionele verzoeker die een geco�rdineerde bouwplaats start op een plaats waar een verbod op geco�rdineerde bouwplaatsuitvoering van kracht is, zoals bedoeld in artikel 67, � 1.
� 2. Is beboetbaar met een administratieve boete van 100 euro tot 18.750 euro, eenieder die :
1� een bouwplaats vrijgesteld van uitvoeringsvergunning opstart, zonder de verklaring van uitvoering van de bouwplaats te hebben bezorgd zoals bedoeld in artikel 47 ;
2� een bouwplaats vrijgesteld van uitvoeringsvergunning opstart, zonder de aangiftetermijn te hebben gerespecteerd zoals bedoeld in artikel 49 ;
3� op welke wijze dan ook de voorschriften negeert die bedoeld zijn in artikel 63, � 1, of elk ander voorschrift dat deel uitmaakt van een uitvoeringsvergunning of van bijzondere uitvoeringsvoorwaarden ;
4� op welke wijze dan ook de werfuren negeert die bedoeld zijn in artikel 64, � 1 ;
5� zich niet houdt aan de voorschriften als bedoeld in artikel 65, � 1.
� 3. Is beboetbaar met een administratieve boete van 100 euro tot 12.500 euro, eenieder die :
1� een bouwplaats opstart zonder de weggebruikers en omwonenden op de hoogte te hebben gebracht in overeenstemming met artikel 57 ;
2� een bouwplaats gedekt door een uitvoeringsvergunning opstart, zonder evenwel het bericht van de opstarting van de bouwplaats te hebben ingediend conform artikel 56 ;
3� afziet van de uitvoering van een bouwplaats die wordt gedekt door een uitvoeringsvergunning, zonder evenwel de kennisgeving van verzaking van de bouwplaats te hebben ingediend conform artikel 56 ;
4� de realtime informatieverplichtingen niet naleeft zoals wordt bepaald door artikel 59 ;
5� zijn informatieverplichtingen verzaakt die hem ten deel vallen krachtens onderhavige ordonnantie en wel op een dusdanige wijze dat de maatschappijen voor openbaar vervoer, het Gewestelijk Agentschap voor Netheid en/of de Dienst voor Brandbestrijding en Dringende Medische Hulp hun verplaatsingen moeten reorganiseren aan of in de omgeving van het terrein van de betrokken bouwplaats.
� 4. Is beboetbaar met een administratieve boete van 100 euro tot 6.250 euro, hij die een bouwplaats uitvoert zonder de kopie van de uitvoeringsvergunning of de bouwplaatsaangifte te kunnen voorleggen, in voorkomend geval aangevuld met de bijzondere opgelegde uitvoeringsvoorwaarden, alsook het bericht van de opstart van de bouwplaats conform artikel 61.
� 5. Is beboetbaar met een administratieve boete waarvan het bedrag gelijk is aan het dubbele van het bedrag van de bankwaarborg, eenieder die een bouwplaats start, zonder de bankwaarborg te hebben gesteld zoals bepaald door artikel 58.
� 6. In geval van een combinatie van meerdere in �� 1 tot 4 bedoelde overtredingen, worden de bedragen van de administratieve boetes samengeteld, zonder dat ze echter het bedrag van 50.000 euro mogen overschrijden.
```

### brussels-public-road-works-ordinance-2018 p-a1eff7e515c121605ce7e85b (cited by lk-bda88f6e-c65f-4d2e-a5aa-3cf8a4d7828e)

```text
� 7. Wanneer een tweede inbreuk wordt gepleegd binnen het jaar dat volgt op een definitieve administratieve veroordeling voor een identieke inbreuk, worden de minimum- en maximumbedragen van de administratieve boetes voorzien in de �� 1 tot 4 verdubbeld.
Voor elke nieuwe inbreuk die wordt gepleegd binnen het jaar dat volgt op de definitieve administratieve veroordeling uit hoofde van een tweede inbreuk bedoeld in het vorige lid, worden de minimum- en maximumbedragen van de administratieve boeten voorzien in de �� 1 tot 4 verdrievoudigd.
In geval van een combinatie van meerdere in �� 1 tot 4 bedoelde overtredingen en van herhaaldelijke overtredingen in de zin van het eerste lid, worden de bedragen van de administratieve boeten samengeteld, zonder dat ze echter het bedrag van 100.000 euro mogen overschrijden.
In geval van een combinatie van meerdere in �� 1 tot 4 bedoelde overtredingen en van herhaaldelijke overtredingen in de zin van het tweede lid, worden de bedragen van de administratieve boetes samengeteld, zonder dat ze echter het bedrag van 150.000 euro mogen overschrijden.
� 8. De Regering kan de bedragen voorzien in onderhavig artikel aanpassen aan de evolutie van het indexcijfer der consumptieprijzen.
� 9. Alle personen die de hoedanigheid hebben van verzoeker op eenzelfde bouwplaats dienen solidair in te staan voor de betaling van de boeten bedoeld in onderhavig artikel.
Procedure
```

### brussels-public-road-works-ordinance-2018 p-96d3175ceddcc2a727518b63 (context by lk-bda88f6e-c65f-4d2e-a5aa-3cf8a4d7828e)

```text
Art. 82. � 1. Voor de inning van de administratieve boeten, stelt iedere bestuurder een afgevaardigde aan die geen van de in artikel 80, � 1 bedoelde beambten of ambtenaren mag zijn. Deze afgevaardigde wordt " sanctionerend ambtenaar " genoemd.
� 2. De sanctionerend ambtenaar beslist, nadat hij de overtreder in staat heeft gesteld om schriftelijk zijn verdedigingsmiddelen voor te stellen binnen vijftien werkdagen na ontvangst van de uitnodiging die aan hem werd gericht, of er een administratieve boete dient opgelegd te worden uit hoofde van de overtreding.
De gemotiveerde beslissing van de sanctionerend ambtenaar bepaalt het bedrag van de administratieve geldboete. Ze wordt aan de overtreder meegedeeld per ter post aangetekende zending, samen met een uitnodiging om de boete te betalen binnen de in artikel 83 bedoelde termijn. De sanctionerend ambtenaar voert zijn beslissing in het computersysteem.
De betaling van de boete be�indigt het optreden van de administratie.
� 3. De administratieve beslissing die de administratieve boete oplegt, kan niet meer worden genomen vijf jaar na het feit van de overtreding.
De uitnodiging aan de overtreder om de in � 2, eerste lid bedoelde verdedigingsmiddelen voor te stellen binnen de in dat eerste lid bedoelde termijn, onderbreekt het verloop van de verjaring. Deze daad doet een nieuwe termijn ingaan van gelijke duur.
� 4. De overtreder die de beslissing van de sanctionerend ambtenaar betwist, moet binnen twee maanden na de kennisgeving van de beslissing bij wijze van verzoek een beroep instellen v��r de burgerlijke rechtbank, op straffe van verval. Dat beroep schort de uitvoering van de beslissing op.
Inning
```

### brussels-road-works-implementing-decree-2019-04-04 p-5a2a07d7d8478d7442d84e68 (cited by lk-bda88f6e-c65f-4d2e-a5aa-3cf8a4d7828e)

```text
Art. 44. Amendes administratives
Le montant des amendes prévues à l'article 81 de l'ordonnance est indexé suivant la formule suivante :
" [montant de l'amende x IPC indice du mois de l'imposition de l'amende] / IPC indice du mois de publication du présent arrêté au Moniteur belge] ".
LIVRE VI. - DISPOSITIONS FINALES, MODIFICATIVES ET TRANSITOIRES
```

### brussels-road-works-implementing-decree-2019-04-04 p-20593c0c10ea16f25e8dde37 (context by lk-bda88f6e-c65f-4d2e-a5aa-3cf8a4d7828e)

```text
Art. 45. Droits de dossier
Le secrétariat établit à la fin de chaque trimestre les totaux des droits de dossier dus par chaque impétrant et les transmet aux administrateurs qui sont chargés de les percevoir sans délai.
```

### brussels-roadworks-decree-2019-gazette-annexes p-0da4c91b12d19f9941dbdb11 (context by lk-eb38a7bb-5d31-48ee-99b3-8de4dd9a837f)

```text
§ 1 . Le dossier de déclaration d’exécution de chantier contient les § 1er. Het dossier van de uitvoeringsverklaring houdt de volgende
informations suivantes : informatie in:
1° La nature du chantier; 1° De aard van de bouwplaats;
2° Les limites de l’emprise du chantier envisagée; 2° De grenzen van het beoogde terrein van de bouwplaats;
3° La ou les zone(s) de travail; 3° De werkzone(s);
4° La période d’exécution envisagée; 4° De beoogde uitvoeringsduur;
La durée estimée du chantier. 5° De geraamde duur van de bouwplaats.
```

### brussels-roadworks-decree-2019-gazette-annexes p-411b7fe409af21d55216db6b (cited by lk-eb38a7bb-5d31-48ee-99b3-8de4dd9a837f)

```text
§ 2. Le cas échéant, le dossier de déclaration d’exécution de chantier § 2. Desgevallend bevat het dossier van de uitvoeringsverklaring de
contient les informations complémentaires suivantes : volgende aanvullende informatie:
1° Si l’emprise du chantier nécessite d’empiéter sur un emplacement 1° Indien er voor het terrein van de bouwplaats een parkeerzone voor
de stationnement réservé aux taxis ou sur un arrêt d’une ligne de taxi’s of een stopplaats van een openbaarvervoerslijn moet worden
transports en commun : la localisation de l’emplacement ou de l’arrêt ingenomen: de locatie van de eventueel door de verzoeker voorgestelde
de substitution temporaire éventuellement proposé par l’impétrant et tijdelijke vervangstopplaats en het advies van de Directie Taxi’s van
l’avis de la Direction des Taxis de Bruxelles Mobilité à ce sujet. À défaut Brussel Mobiliteit hieromtrent. Als er binnen tien werkdagen na het
d’avis rendu dans les dix jours ouvrables de la demande, cette exigence verzoek geen advies is uitgebracht, is deze eis opgeheven;
est levée;
2° Si l’emprise du chantier nécessite d’empiéter sur un emplacement 2° Indien er voor het terrein van de bouwplaats een parkeerzone of
de stationnement ou sur un arrêt réservé une autre catégorie de een stopplaats voor een andere categorie van voertuigen dan die
véhicules que celles visées au point précédent ou sur un emplacement bedoeld in het vorige punt moet worden ingenomen, of een plaats of
ou une installation (rampe, accès aux édicules des transports en een installatie (oprijplaat, toegang tot de kiosken van het openbaar
commun...) destiné(e) aux PMR : la localisation de l’emplacement, de vervoer...) bestemd voor PBM: de locatie van de plaats, de stopplaats of
l’arrêt ou de l’installation de substitution temporaire éventuellement de eventueel door de verzoeker voorgestelde vervanginstallatie.
proposé(e) par l’impétrant.
```

### brussels-roadworks-decree-2019-gazette-annexes p-56cde1a44a0e46a953e0e810 (context by lk-eb38a7bb-5d31-48ee-99b3-8de4dd9a837f)

```text
Art. 24. Dispense de conditions particulières d’exécution Art. 24. Vrijstelling van bijzondere uitvoeringsvoorwaarden
```

