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
  "seconds": 12.6,
  "detail": "run by the remote factory executor at 0743492453f8c94287aad392ea9893963c451736"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.7,
  "detail": "run by the remote factory executor at 0743492453f8c94287aad392ea9893963c451736"
 }
]
```

## lk-79b1bf21-9cd3-4b0c-aeef-7c8617f7f6b8

- inputSha256: `9043f50496109795527e55252df75134a9f6899a32a2203873cd79d3dd6aba9c`
- dependencyDigests: `{}`
- passages: brussels-road-works-implementing-decree-2019-04-04/p-b2ea597fe431a8a735bf41af (context), brussels-road-works-implementing-decree-2019-04-04/p-b774b981fd1356c7cd9919fe (cited), brussels-road-works-implementing-decree-2019-04-04/p-040749da36fb7d940c0050d3 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-b51de4c08855bebdeffe11ad (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-5d800fe704f720602f9ff44a (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-63bd9d1523fbc46c063470d3 (context), brussels-roadworks-decree-2019-gazette-annexes/p-56cde1a44a0e46a953e0e810 (context), brussels-roadworks-decree-2019-gazette-annexes/p-1f81ca26f26bda523c36c6ce (cited), brussels-roadworks-decree-2019-gazette-annexes/p-5559f915ee645ed02f63b79c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-79b1bf21-9cd3-4b0c-aeef-7c8617f7f6b8","kind":"exception","title":"Brussels road-works decree of 4 April 2019, art. 24, § 1: a site is exempt from particular execution conditions if its footprint is entirely outside the carriageway and cycle path with a working zone of at most 50 m², it is carried out in at most twenty-four hours and the surface is restored within five working days of the end of the works, the area remaining passable meanwhile; the exemption is given to the same impétrant at the same place for only three declarations per quarter","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-b774b981fd1356c7cd9919fe","quote":"§ 1er. Sous réserve de l'alinéa 2, sont dispensés de conditions particulières d'exécution les chantiers qui répondent aux conditions suivantes :"},{"id":"e2","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-b774b981fd1356c7cd9919fe","quote":"1° Présenter une emprise située entièrement en dehors de la chaussée et de la piste cyclable et couvrir une zone de travail de maximum 50 m2;"},{"id":"e3","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-b774b981fd1356c7cd9919fe","quote":"2° Etre exécuté en vingt-quatre heures maximum;"},{"id":"e4","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-b774b981fd1356c7cd9919fe","quote":"3° Assurer le repavage ou, plus généralement, remettre le revêtement dans son état préalable au chantier, dans les cinq jours ouvrables de la fin des travaux ayant nécessité la réalisation du chantier, à la condition que, dans l'intervalle, la zone concernée soit franchissable."},{"id":"e5","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-b774b981fd1356c7cd9919fe","quote":"Cette dispense n'est accordée à un même impétrant, au même endroit, que pour trois déclarations par trimestre."},{"id":"e7","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-5d800fe704f720602f9ff44a","quote":"10° Werkdag : elke dag met uitzondering van zaterdagen, zondagen en wettelijke feestdagen ;"},{"id":"e8","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-1f81ca26f26bda523c36c6ce","quote":"volgende voorwaarden voldoen vrijgesteld van bijzondere uitvoerings-"},{"id":"e9","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-1f81ca26f26bda523c36c6ce","quote":"Deze vrijstelling wordt slechts voor drie verklaringen per trimester"},{"id":"e10","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-1f81ca26f26bda523c36c6ce","quote":"aan dezelfde verzoeker op dezelfde plaats verleend."}],"actor":{"text":"The impétrant who declares a small site on the Brussels public road.","evidenceIds":["e1","e5"]},"action":{"text":"A site that meets the conditions is exempt from particular execution conditions.","evidenceIds":["e1","e8"]},"conditions":[{"text":"Footprint entirely outside the carriageway and the cycle path, with a working zone of at most 50 m².","evidenceIds":["e2"]},{"text":"Surface relaid or restored to its prior state within five working days of the end of the works, the area remaining passable meanwhile.","evidenceIds":["e4"]}],"exceptions":[{"text":"The exemption is granted to the same impétrant at the same place for only three declarations per quarter.","evidenceIds":["e5","e9","e10"]}],"timing":[{"text":"Carried out in at most twenty-four hours; repaving within five working days (working days exclude Saturdays, Sundays and public holidays).","evidenceIds":["e3","e4","e7"]}],"quantities":[{"text":"50 m² working zone; 24 hours; five working days; three declarations per quarter per impétrant and place.","evidenceIds":["e2","e3","e4","e5"]}],"limitations":["Package rq-9650bec2d5bc4d449cb6d45b36ad368b. Passages read: arts. 22 to 25 neighbourhood and art. 24 (p-b774b981fd1356c7cd9919fe); for the split of 2026-12-24, art. 24, §§ 1 and 2 re-read in the Justel text and in the Gazette (p-1f81ca26f26bda523c36c6ce, p-5559f915ee645ed02f63b79c), and decree art. 49 (entry into force).","Source: Justel French text of the Brussels government decree of 4 April 2019 executing the ordinance of 3 May 2018 on works on the public road (published 29 April 2019, in force 1 October 2019 with deferred parts, art. 49). The copy shows no consolidated amendment; whether this version is unchanged and in force on 9 December 2026 was not verified, and the annexes it refers to (road classes, fence, footbridge and bypass requirements, display panels, poster model) are images in the Gazette that were not read here.","The 'impétrant' is, under the ordinance of 3 May 2018 (art. 2, 6°, Dutch text 'verzoeker'), every person who intends to carry out, carries out or has carried out a site, or for whose account it is carried out; whether that is the contractor, its client or both on a given site is not settled here.","The declaration regime is in the ordinance of 3 May 2018, archived in Dutch and read for this second opinion: sites exempt from the authorisation need a site-execution declaration (art. 47), the road manager may impose particular execution conditions on a declared site unless the Government exempts it (art. 48), and a site exempt from those conditions is declared at the latest on the day it starts (art. 49, 2°). Arts. 47 and 49 are recorded in lk-ca781ef3-b1a4-4c4e-b716-33dfdb0b8300, art. 48 in lk-ddd137ce-f389-458b-ab45-b6dae11e9bfa and the art. 52 simplified procedure in lk-ff6b0fe2-5536-42bb-829e-e66b9778228b. The separate exemption of art. 24, § 2 (the occasional interventions of decree art. 10, § 2, itself recorded in lk-53adc056-bb38-41ee-86c1-a222d40f61fc) is recorded in lk-88e51222-7368-47d5-a509-bd63ffcefe8b; the three-declarations limit of § 1, second paragraph ('Cette dispense') is attached to the § 1 exemption.","For Flie: A count of the company's own declarations per place and quarter could be shown to the office as a reminder of the three-per-quarter limit, from the company's own records only. Flie connects to no regional system (Osiris), does not decide whether a site needs an authorisation and never blocks a worker on this proposition.","Compared on 10 December 2026 with the authentic bilingual text in the Belgian Official Gazette of 29 April 2019 (source brussels-roadworks-decree-2019-gazette-annexes, an excerpt of PDF pages 220 to 266 of that issue; French column left, Dutch column right on one extracted line, m² rendered as 'm_'): same wording. The duplicate reading of this article from that text, lk-dde774d5-1d82-4c6d-8637-2a188bb2e722 and, for § 2, lk-a9dccba6-b36e-4bd1-befd-b0bdffce2996 (batch P1-103), was merged into lk-7b86797a-f34e-4dd6-aaa2-eb30c69abd32 (the record this one was split from) and deleted; its quotes and remarks that that file lacked were carried over there and, for § 1, into this record, including the Dutch wording quoted from the Gazette. 'Au même endroit' (Dutch 'op dezelfde plaats') is not defined in the decree; whether 'the same place' means the same street, address or footprint is open. The particular execution conditions are set by the road manager under the ordinance for declared sites; their procedure and deadlines are not recorded here.","Research proposition reviewed by Opus against the saved texts, not validated (batch P1-101, rb-9119a19f43e18229315cc812); not legal advice and no executable rule. Empty arrays do not establish the absence of further conditions, exceptions, deadlines or quantities.","Evidence repair, 23 December 2026: the quotations from brussels-public-road-works-ordinance-2018 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived. Quotations from brussels-road-works-implementing-decree-2019-04-04 keep their source and passage; only characters that an earlier extraction had decoded wrongly are corrected.","LR5 improvement 2026-12-24: split from lk-7b86797a-f34e-4dd6-aaa2-eb30c69abd32 (art. 24, §§ 1 and 2), where § 2 stood as an exception to § 1, after blind review claude-w25-rev-a (package lp-61cd3fa5a26269675ed625be, SPLIT, f1); this record states § 1 with the original quotes. Entry into force: decree art. 49, § 2 puts the decree in force on 1 October 2019; art. 24 is not among the provisions it defers."],"relationships":[{"type":"SPLIT_FROM","target":"lk-7b86797a-f34e-4dd6-aaa2-eb30c69abd32","evidenceIds":["e1","e5"],"note":"Atomic successor: decree art. 24, § 1 (small-site exemption from particular execution conditions with the three-declarations-per-quarter limit)."}]}
```

## lk-7b86797a-f34e-4dd6-aaa2-eb30c69abd32

- inputSha256: `99c10de5f145711702a8069da3e31a81a0092a7acaa61bd9ec8ebcec791f1958`
- dependencyDigests: `{}`
- passages: brussels-road-works-implementing-decree-2019-04-04/p-b2ea597fe431a8a735bf41af (context), brussels-road-works-implementing-decree-2019-04-04/p-b774b981fd1356c7cd9919fe (cited), brussels-road-works-implementing-decree-2019-04-04/p-040749da36fb7d940c0050d3 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-b51de4c08855bebdeffe11ad (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-5d800fe704f720602f9ff44a (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-63bd9d1523fbc46c063470d3 (context), brussels-roadworks-decree-2019-gazette-annexes/p-56cde1a44a0e46a953e0e810 (context), brussels-roadworks-decree-2019-gazette-annexes/p-1f81ca26f26bda523c36c6ce (cited), brussels-roadworks-decree-2019-gazette-annexes/p-5559f915ee645ed02f63b79c (cited), brussels-roadworks-decree-2019-gazette-annexes/p-29de35a79bb893bb79193cb3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7b86797a-f34e-4dd6-aaa2-eb30c69abd32","kind":"exception","title":"Brussels road-works decree of 4 April 2019, art. 24: a site is exempt from particular execution conditions if its footprint is entirely outside the carriageway and cycle path with a working zone of at most 50 m², it is carried out in at most twenty-four hours and the surface is restored within five working days of the end of the works; the exemption is given to the same impétrant at the same place for only three declarations per quarter","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-b774b981fd1356c7cd9919fe","quote":"§ 1er. Sous réserve de l'alinéa 2, sont dispensés de conditions particulières d'exécution les chantiers qui répondent aux conditions suivantes :"},{"id":"e2","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-b774b981fd1356c7cd9919fe","quote":"1° Présenter une emprise située entièrement en dehors de la chaussée et de la piste cyclable et couvrir une zone de travail de maximum 50 m2;"},{"id":"e3","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-b774b981fd1356c7cd9919fe","quote":"2° Etre exécuté en vingt-quatre heures maximum;"},{"id":"e4","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-b774b981fd1356c7cd9919fe","quote":"3° Assurer le repavage ou, plus généralement, remettre le revêtement dans son état préalable au chantier, dans les cinq jours ouvrables de la fin des travaux ayant nécessité la réalisation du chantier, à la condition que, dans l'intervalle, la zone concernée soit franchissable."},{"id":"e5","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-b774b981fd1356c7cd9919fe","quote":"Cette dispense n'est accordée à un même impétrant, au même endroit, que pour trois déclarations par trimestre."},{"id":"e6","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-b774b981fd1356c7cd9919fe","quote":"§ 2. Sont dispensées de conditions particulières d'exécution les interventions ponctuelles visées à l'article 10, § 2, dans les conditions prévues par cette disposition."},{"id":"e7","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-5d800fe704f720602f9ff44a","quote":"10° Werkdag : elke dag met uitzondering van zaterdagen, zondagen en wettelijke feestdagen ;"},{"id":"e8","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-1f81ca26f26bda523c36c6ce","quote":"volgende voorwaarden voldoen vrijgesteld van bijzondere uitvoerings-"},{"id":"e9","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-1f81ca26f26bda523c36c6ce","quote":"Deze vrijstelling wordt slechts voor drie verklaringen per trimester"},{"id":"e10","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-1f81ca26f26bda523c36c6ce","quote":"aan dezelfde verzoeker op dezelfde plaats verleend."},{"id":"e11","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-5559f915ee645ed02f63b79c","quote":"§ 2. De in artikel 10, §2, bedoelde specifieke interventies zijn"}],"actor":{"text":"The impétrant who declares a small site on the Brussels public road.","evidenceIds":["e1","e5"]},"action":{"text":"A site that meets the conditions is exempt from particular execution conditions.","evidenceIds":["e1","e8"]},"conditions":[{"text":"Footprint entirely outside the carriageway and the cycle path, with a working zone of at most 50 m².","evidenceIds":["e2"]},{"text":"Surface relaid or restored to its prior state within five working days of the end of the works, the area remaining passable meanwhile.","evidenceIds":["e4"]}],"exceptions":[{"text":"The exemption is granted to the same impétrant at the same place for only three declarations per quarter.","evidenceIds":["e5","e9","e10"]},{"text":"The occasional interventions (interventions ponctuelles) of art. 10, § 2, are also exempt from particular execution conditions, under the conditions of that provision.","evidenceIds":["e6","e11"]}],"timing":[{"text":"Carried out in at most twenty-four hours; repaving within five working days (working days exclude Saturdays, Sundays and public holidays).","evidenceIds":["e3","e4","e7"]}],"quantities":[{"text":"50 m² working zone; 24 hours; five working days; three declarations per quarter per impétrant and place.","evidenceIds":["e2","e3","e4","e5"]}],"limitations":["Package rq-9650bec2d5bc4d449cb6d45b36ad368b. Passages read: arts. 22 to 25 neighbourhood and art. 24 (p-b774b981fd1356c7cd9919fe).","Source: Justel French text of the Brussels government decree of 4 April 2019 executing the ordinance of 3 May 2018 on works on the public road (published 29 April 2019, in force 1 October 2019 with deferred parts, art. 49). The copy shows no consolidated amendment; whether this version is unchanged and in force on 9 December 2026 was not verified, and the annexes it refers to (road classes, fence, footbridge and bypass requirements, display panels, poster model) are images in the Gazette that were not read here.","The 'impétrant' is, under the ordinance of 3 May 2018 (art. 2, 6°, Dutch text 'verzoeker'), every person who intends to carry out, carries out or has carried out a site, or for whose account it is carried out; whether that is the contractor, its client or both on a given site is not settled here.","The declaration regime is in the ordinance of 3 May 2018, archived in Dutch and read for this second opinion: sites exempt from the authorisation need a site-execution declaration (art. 47), the road manager may impose particular execution conditions on a declared site unless the Government exempts it (art. 48), and a site exempt from those conditions is declared at the latest on the day it starts (art. 49, 2°). Proposition lk-9a681e76 records arts. 47 to 49. Art. 10, § 2, of the decree (the occasional interventions) is recorded in lk-feb5532c.","For Flie: A count of the company's own declarations per place and quarter could be shown to the office as a reminder of the three-per-quarter limit, from the company's own records only. Flie connects to no regional system (Osiris), does not decide whether a site needs an authorisation and never blocks a worker on this proposition.","Compared on 10 December 2026 with the authentic bilingual text in the Belgian Official Gazette of 29 April 2019 (source brussels-roadworks-decree-2019-gazette-annexes, an excerpt of PDF pages 220 to 266 of that issue; French column left, Dutch column right on one extracted line, m² rendered as 'm_'): same wording. The duplicate reading of this article from that text, lk-dde774d5-1d82-4c6d-8637-2a188bb2e722 and, for § 2, lk-a9dccba6-b36e-4bd1-befd-b0bdffce2996 (batch P1-103), was merged into this proposition and deleted; its quotes and remarks that this file lacked are carried over here, including the Dutch wording quoted from the Gazette. 'Au même endroit' (Dutch 'op dezelfde plaats') is not defined in the decree; whether 'the same place' means the same street, address or footprint is open. The particular execution conditions are set by the road manager under the ordinance for declared sites; their procedure and deadlines are not recorded here.","Research proposition reviewed by Opus against the saved texts, not validated (batch P1-101, rb-9119a19f43e18229315cc812); not legal advice and no executable rule. Empty arrays do not establish the absence of further conditions, exceptions, deadlines or quantities.","Evidence repair, 23 December 2026: the quotations from brussels-public-road-works-ordinance-2018 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived. Quotations from brussels-road-works-implementing-decree-2019-04-04 keep their source and passage; only characters that an earlier extraction had decoded wrongly are corrected.","LR5 improvement 2026-12-24: split into lk-79b1bf21-9cd3-4b0c-aeef-7c8617f7f6b8 (art. 24, § 1: small sites, with the three-declarations-per-quarter limit) and lk-88e51222-7368-47d5-a509-bd63ffcefe8b (art. 24, § 2: the occasional interventions of decree art. 10, § 2) after blind review claude-w25-rev-a (package lp-61cd3fa5a26269675ed625be, SPLIT, finding f1; review claude-w25-rev-b f1 concurs on the substance): § 2 is a separate exemption with other actors and conditions, not an exception to § 1. This record is kept unchanged as history."],"lifecycle":{"state":"SPLIT","reason":"Compound record joining the small-site exemption of decree art. 24, § 1 (with its three-declarations-per-quarter limit) and the separate exemption of art. 24, § 2 for the occasional interventions of art. 10, § 2, the latter listed as an exception; blind reviews claude-w25-rev-a and -b of package lp-61cd3fa5a26269675ed625be. Original meaning and history are kept.","successorIds":["lk-79b1bf21-9cd3-4b0c-aeef-7c8617f7f6b8","lk-88e51222-7368-47d5-a509-bd63ffcefe8b"]}}
```

## lk-88e51222-7368-47d5-a509-bd63ffcefe8b

- inputSha256: `a0e53bd2cba244f1dfb44139ed25be6c63c432433218f0874f8037e8557a943c`
- dependencyDigests: `{"lk-53adc056-bb38-41ee-86c1-a222d40f61fc": "b9920dd007cd563abf6920dfb8e5f6be84a3146f0ee838005bfc5e1ee3a8ba8c"}`
- passages: brussels-road-works-implementing-decree-2019-04-04/p-b2ea597fe431a8a735bf41af (context), brussels-road-works-implementing-decree-2019-04-04/p-b774b981fd1356c7cd9919fe (cited), brussels-road-works-implementing-decree-2019-04-04/p-040749da36fb7d940c0050d3 (context), brussels-roadworks-decree-2019-gazette-annexes/p-1f81ca26f26bda523c36c6ce (context), brussels-roadworks-decree-2019-gazette-annexes/p-5559f915ee645ed02f63b79c (cited), brussels-roadworks-decree-2019-gazette-annexes/p-29de35a79bb893bb79193cb3 (context), brussels-road-works-implementing-decree-2019-04-04/p-cefe9d6c4cc1271f2fb9b163 (context), brussels-road-works-implementing-decree-2019-04-04/p-baf1bb067ede9ae91a286b66 (cited), brussels-road-works-implementing-decree-2019-04-04/p-85751883cfbf07f6cb100a2b (cited), brussels-road-works-implementing-decree-2019-04-04/p-c2c7c6d438dde9823e62a16c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-88e51222-7368-47d5-a509-bd63ffcefe8b","kind":"exception","title":"Brussels road-works decree of 4 April 2019, art. 24, § 2: the occasional interventions of decree art. 10, § 2 (sites of Brussels Mobility's Direction Régie des Routes and the equivalent services of the municipalities and STIB for securing the public space, repairs and winter maintenance of the road, and the placing of counting elements) are exempt from particular execution conditions, under the conditions laid down in art. 10, § 2","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-b774b981fd1356c7cd9919fe","quote":"§ 2. Sont dispensées de conditions particulières d'exécution les interventions ponctuelles visées à l'article 10, § 2, dans les conditions prévues par cette disposition."},{"id":"e2","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-5559f915ee645ed02f63b79c","quote":"§ 2. De in artikel 10, §2, bedoelde specifieke interventies zijn"},{"id":"e3","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-baf1bb067ede9ae91a286b66","quote":"§ 2. Sont dispensées d'autorisation de chantier les interventions ponctuelles suivantes, à condition d'être effectuées en dehors des heures de pointe, de maintenir le nombre de bandes de circulation et de ne pas interrompre la circulation :"},{"id":"e4","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-baf1bb067ede9ae91a286b66","quote":"Les chantiers suivants effectués par la Direction Régie des Routes de Bruxelles Mobilité et par les services équivalents des communes et de la STIB :"},{"id":"e5","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-85751883cfbf07f6cb100a2b","quote":"Le placement d'éléments de comptage lorsqu'ils nécessitent au maximum 10 minutes d'intervention."}],"actor":{"text":"Whoever carries out an occasional intervention of decree art. 10, § 2: for the sites listed there, Brussels Mobility's Direction Régie des Routes and the equivalent services of the municipalities and STIB; for the placing of counting elements art. 10, § 2 names no actor (see limitations). Art. 24, § 2 itself names no actor.","evidenceIds":["e1","e4","e5"]},"action":{"text":"These occasional interventions are exempt from particular execution conditions.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Only under the conditions laid down in art. 10, § 2: carried out outside peak hours, keeping the number of traffic lanes and without interrupting traffic, and within the limits of the listed items (securing the public space for at most one working day; a repair for at most one working day and a work zone of at most 1 m²; winter maintenance of the road; placing counting elements needing at most ten minutes).","evidenceIds":["e1","e3","e4","e5"]}],"limitations":["Passages read: decree art. 24, §§ 1 and 2 (Justel p-b774b981fd1356c7cd9919fe; Gazette p-1f81ca26f26bda523c36c6ce and p-5559f915ee645ed02f63b79c), art. 10, § 2 (p-baf1bb067ede9ae91a286b66 and its tail p-85751883cfbf07f6cb100a2b) and art. 49 (entry into force). The content of art. 10, § 2 is recorded in lk-53adc056-bb38-41ee-86c1-a222d40f61fc; its items and open questions are not repeated here beyond the conditions above.","Source: Justel French text of the Brussels government decree of 4 April 2019 executing the ordinance of 3 May 2018 on works on the public road, compared with the authentic bilingual text in the Belgian Official Gazette of 29 April 2019 (source brussels-roadworks-decree-2019-gazette-annexes). The Dutch column of art. 24, § 2 speaks of 'specifieke interventies' where the French says 'interventions ponctuelles'; both refer to the interventions of art. 10, § 2. Entry into force: decree art. 49, § 2 puts the decree in force on 1 October 2019; art. 24 is not among the provisions it defers. Whether this version is unchanged and in force today was not verified.","The three-declarations-per-quarter limit is in art. 24, § 1, second paragraph, and refers to the § 1 exemption ('Cette dispense'); § 2 does not repeat it. Whether a private contractor working for Brussels Mobility, a municipality or STIB benefits from the exemption, and whether the counting-elements item is limited to the same services, is not settled by the wording (see lk-53adc056-bb38-41ee-86c1-a222d40f61fc).","Effect under the ordinance of 3 May 2018 (recorded separately): the road manager may impose particular execution conditions on a declared site except where the Government exempts it (art. 48; lk-ddd137ce-f389-458b-ab45-b6dae11e9bfa); for a site exempt from those conditions the declaration is due at the latest on the starting day (art. 49, 2°; lk-ca781ef3-b1a4-4c4e-b716-33dfdb0b8300) and the simplified procedure of art. 52 applies (lk-ff6b0fe2-5536-42bb-829e-e66b9778228b). The small-site exemption of art. 24, § 1 is recorded in lk-79b1bf21-9cd3-4b0c-aeef-7c8617f7f6b8.","LR5 improvement 2026-12-24: split from lk-7b86797a-f34e-4dd6-aaa2-eb30c69abd32 (art. 24, §§ 1 and 2), where § 2 stood as an exception to § 1, after blind review claude-w25-rev-a (package lp-61cd3fa5a26269675ed625be, SPLIT, f1; claude-w25-rev-b f1 concurs on the substance); this record states § 2 on its own with the original quotes (e1, e2) and adds the art. 10, § 2 conditions it refers to.","For Flie: relevant mainly when the company works for one of these public services; Flie does not decide whether a site is exempt, connects to no regional system (Osiris) and never blocks a worker on this record. Research proposition, not validated; not legal advice and no executable rule. Empty arrays do not establish the absence of further conditions, exceptions, deadlines or quantities."],"relationships":[{"type":"SPLIT_FROM","target":"lk-7b86797a-f34e-4dd6-aaa2-eb30c69abd32","evidenceIds":["e1","e2"],"note":"Atomic successor: decree art. 24, § 2 (exemption from particular execution conditions for the occasional interventions of art. 10, § 2)."},{"type":"DEPENDS_ON","target":"lk-53adc056-bb38-41ee-86c1-a222d40f61fc","evidenceIds":["e1","e3"],"note":"Art. 24, § 2 exempts the interventions of art. 10, § 2 under the conditions of that provision, stated in the target."}]}
```

## lk-ca781ef3-b1a4-4c4e-b716-33dfdb0b8300

- inputSha256: `fe17d10d934a2d3589e3d55dc915daee586de14294a475e3d64f078b61bb06df`
- dependencyDigests: `{"lk-79b1bf21-9cd3-4b0c-aeef-7c8617f7f6b8": "9043f50496109795527e55252df75134a9f6899a32a2203873cd79d3dd6aba9c", "lk-88e51222-7368-47d5-a509-bd63ffcefe8b": "a0e53bd2cba244f1dfb44139ed25be6c63c432433218f0874f8037e8557a943c"}`
- passages: brussels-public-road-works-ordinance-2018-recopy-2026-12/p-ad691df782519bd32e1d00b8 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-54591f88ea5c27f95dc9aee6 (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-2cec99e5b92639e48b193f36 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-ab607145f308f01766a85681 (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-ff20c5ac6ad70f6daebdb5d8 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-2685dba3ebb3079dbf1ff40a (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-4b39e28126627cbeb5b30fe7 (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-d2e208f2c7bdf76ec888fb17 (context), brussels-road-works-implementing-decree-2019-04-04/p-b2ea597fe431a8a735bf41af (cited), brussels-road-works-implementing-decree-2019-04-04/p-b774b981fd1356c7cd9919fe (cited), brussels-road-works-implementing-decree-2019-04-04/p-040749da36fb7d940c0050d3 (context), brussels-road-works-implementing-decree-2019-04-04/p-f95eff0632513e6ed8b22875 (context), brussels-road-works-implementing-decree-2019-04-04/p-dd8a89de1a2e778e114add9f (context), brussels-road-works-implementing-decree-2019-04-04/p-3545b53a685f09a3a77e9b16 (cited), brussels-road-works-implementing-decree-2019-04-04/p-3a510a8eda572446286a27ed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ca781ef3-b1a4-4c4e-b716-33dfdb0b8300","kind":"deadline","title":"Brussels ordinance of 3 May 2018 on works on the public road, arts. 47 and 49: a worksite exempt from the execution permit under art. 11, § 2 (duly motivated urgent necessity, or a Government exemption) must be the subject of an execution declaration to every road manager competent for a road in the worksite's area, stating at least the start and end dates, the duration and the work zone; the applicant files it, in urgency, at the latest on the first working day after the start, for a worksite exempt from special execution conditions at the latest on the starting day, and in other cases at the latest ten working days before the start","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-54591f88ea5c27f95dc9aee6","quote":"De bouwplaatsen die vrijgesteld zijn van uitvoeringsvergunning met toepassing van artikel 11, § 2, moeten het voorwerp zijn van een uitvoeringsverklaring die bestemd is voor elke bestuurder die bevoegd is voor een weg be-trokken bij het terrein van de bouwplaats."},{"id":"e2","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-54591f88ea5c27f95dc9aee6","quote":"- de begin- en einddatum van de bouwplaatsperiode en de duur van de bouwplaats ;\n- de werkzone."},{"id":"e3","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-ab607145f308f01766a85681","quote":"1° bij spoedeisendheid : ten laatste de eerste werkdag die volgt op het begin van de bouwplaats ;\n2° voor de bouwplaatsen vrijgesteld van bijzondere uitvoeringsvoorwaarden : uiterlijk de dag waarop de bouwplaats van start gaat ;\n3° in de overige gevallen : uiterlijk tien werkdagen vóór de start van de bouwplaats."},{"id":"e4","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-ab607145f308f01766a85681","quote":"De aanvrager dient de uitvoeringsverklaring in binnen de hierna bepaalde termijn :"},{"id":"e5","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-4b39e28126627cbeb5b30fe7","quote":"Een uitvoeringsvergunning is niet vereist :\n1° in geval van dringende noodzakelijkheid die naar behoren is gemotiveerd in de uitvoeringsaangifte van de bouwplaats bedoeld in Titel 5, hoofdstuk 3 ;\n2° voor de bouwplaatsen die de Regering heeft vrijgesteld van deze verplichting omwille van hun minieme belang of het gebrek aan relevantie van deze vereiste voor de betrokken bouwplaats."},{"id":"e6","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-b774b981fd1356c7cd9919fe","quote":"Sous réserve de l'alinéa 2, sont dispensés de conditions particulières d'exécution les chantiers qui répondent aux conditions suivantes :\n1° Présenter une emprise située entièrement en dehors de la chaussée et de la piste cyclable et couvrir une zone de travail de maximum 50 m2;\n2° Etre exécuté en vingt-quatre heures maximum;\n3° Assurer le repavage ou, plus généralement, remettre le revêtement dans son état préalable au chantier, dans les cinq jours ouvrables de la fin des travaux ayant nécessité la réalisation du chantier, à la condition que, dans l'intervalle, la zone concernée soit franchissable.\nCette dispense n'est accordée à un même impétrant, au même endroit, que pour trois déclarations par trimestre."},{"id":"e7","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-b2ea597fe431a8a735bf41af","quote":"Le dossier de déclaration d'exécution de chantier contient les informations suivantes :\n1° La nature du chantier;\n2° Les limites de l'emprise du chantier envisagée;\n3° La ou les zone(s) de travail;\n4° La période d'exécution envisagée;\nLa durée estimée du chantier."},{"id":"e8","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-3545b53a685f09a3a77e9b16","quote":"L'ordonnance du 3 mai 2018 relative aux chantiers en voirie publique entre en vigueur le 1er octobre 2019, sauf en ce qui concerne les dispositions suivantes"},{"id":"e9","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-b774b981fd1356c7cd9919fe","quote":"§ 2. Sont dispensées de conditions particulières d'exécution les interventions ponctuelles visées à l'article 10, § 2, dans les conditions prévues par cette disposition."}],"actor":{"text":"The applicant (aanvrager; art. 2, 6° verzoeker: any person who intends to carry out, carries out or has carried out a worksite, or for whose account it is carried out) of a worksite on the Brussels public road that is exempt from the execution permit under art. 11, § 2.","evidenceIds":["e1","e4","e5"]},"action":{"text":"File an execution declaration intended for every road manager competent for a road concerned by the worksite's area, containing at least the start and end dates of the worksite period, the duration of the worksite and the work zone; the declaration file further contains the items set by art. 23 of the implementing decree of 4 April 2019 (nature of the worksite, limits of its footprint, work zone(s), intended period, estimated duration).","evidenceIds":["e1","e2","e7"]},"conditions":[{"text":"Scope: the worksite is exempt from the execution permit under art. 11, § 2: 1° urgent necessity duly motivated in the execution declaration, or 2° a worksite exempted by the Government because of its minimal importance or the lack of relevance of the permit requirement (the Government exemptions are in art. 10 of the implementing decree: § 1 recorded in lk-1a2fe61d, § 2 in lk-53adc056).","evidenceIds":["e1","e5"]}],"timing":[{"text":"Art. 49, 1°: in urgency, at the latest the first working day following the start of the worksite.","evidenceIds":["e3","e4"]},{"text":"Art. 49, 2°: for a worksite exempt from special execution conditions, at the latest the day the worksite starts. The exemption is set by art. 24 of the implementing decree of 4 April 2019 (footprint wholly outside carriageway and cycle path with a work zone of at most 50 m², executed in at most twenty-four hours, surface restored within five working days; for the same applicant at the same place only three declarations per quarter; recorded in lk-79b1bf21-9cd3-4b0c-aeef-7c8617f7f6b8; and, under art. 24, § 2, the occasional interventions of decree art. 10, § 2, recorded in lk-88e51222-7368-47d5-a509-bd63ffcefe8b).","evidenceIds":["e3","e6","e9"]},{"text":"Art. 49, 3°: in all other cases, at the latest ten working days before the start of the worksite.","evidenceIds":["e3"]},{"text":"Applies since 1 October 2019, when the ordinance entered into force (decree of 4 April 2019, art. 49, § 1); neither art. 47 nor art. 49 is among the provisions deferred to a later date.","evidenceIds":["e8"]}],"limitations":["Archived Justel text of the Brussels ordinance of 3 May 2018 on works on the public road (Dutch, SHA-256 4b17bfff…) and of the implementing decree of 4 April 2019 (French, SHA-256 a66d566b…). Entry into force: art. 49, § 1 of the implementing decree of 4 April 2019 (archived, quoted) puts the ordinance in force on 1 October 2019, except Book II title 4 (coordination), the delegation to the Commission, art. 45, art. 62, the appeals book, art. 80, § 4, second paragraph, and part of art. 91, which take effect on a date still to be set (no such date is archived). The articles relied on here are not among those exceptions. Justel records no amendment of the ordinance in the archived copy; later amendments and the text in force on 16 December 2026 were not verified.","Art. 47, second paragraph, speaks of the content of the 'uitvoeringsvergunning' while the context concerns the declaration; the record reads it as the content of the declaration, which decree art. 23, § 1 (quoted) confirms.","Related rules recorded separately: the road manager's power to impose special execution conditions (art. 48, § 1; lk-ddd137ce), the simplified procedure for worksites exempt from those conditions (art. 52; lk-ff6b0fe2), the definition of urgent necessity (art. 2, 14°; lk-958945b2), the prohibition of executing a worksite without a permit (art. 11, § 1; lk-f1e1ecf9) and the administrative fine of 100 to 18,750 euro for starting without a declaration or without respecting the art. 49 term (art. 81, § 2, 1° and 2°; lk-cf434c02).","Arts. 50 and 51 (read, not quoted here): in the ordinary procedure the road manager acknowledges the declaration within seven working days with any special conditions and may refer it to the Arbitration Committee if it considers a permit necessary; if it misses that term the declarant may start as declared. In urgency the manager may contest the urgency by the working day after the filing and order a stop.","Book III (execution duties, arts. 53 to 69) does not apply, unless stated otherwise, to worksites exempt from both the execution permit and special execution conditions (art. 53); this record states only the declaration duty of Book II, title 5, chapter 3.","Check wording against the authentic Moniteur belge publication.","LR5 improvement 2026-12-16: split from lk-9a681e76-15af-468c-adfd-c95a13b17563 after two blind Opus reviews (run-lr5-opus-w21-1dd8-a and -b) found it compound; this successor keeps arts. 47 and 49 only, adds the art. 11, § 2 scope, the decree art. 24 exemption that triggers the art. 49, 2° deadline (review a, f2) and the decree art. 49 entry into force.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: the quotations from brussels-public-road-works-ordinance-2018 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived. Quotations from brussels-road-works-implementing-decree-2019-04-04 keep their source and passage; only characters that an earlier extraction had decoded wrongly are corrected.","LR5 improvement 2026-12-24: after the split of lk-7b86797a-f34e-4dd6-aaa2-eb30c69abd32 the cross-references and DEPENDS_ON edges point to its successors lk-79b1bf21-9cd3-4b0c-aeef-7c8617f7f6b8 (art. 24, § 1) and lk-88e51222-7368-47d5-a509-bd63ffcefe8b (art. 24, § 2, quoted as e9), the decree art. 10 cross-reference to the successors of the split lk-feb5532c, and a double negative in the entry-into-force item is corrected (reviews claude-w25-rev-a f1, claude-w25-rev-b f1 and f2, claude-20261223-rr1341a f1)."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-9a681e76-15af-468c-adfd-c95a13b17563","evidenceIds":["e1","e3"],"note":"Atomic successor holding the declaration duty and the art. 49 filing deadlines."},{"type":"DEPENDS_ON","target":"lk-79b1bf21-9cd3-4b0c-aeef-7c8617f7f6b8","evidenceIds":["e3","e6"],"note":"Decree art. 24, § 1 decides which small worksites are exempt from special execution conditions and so fall under the art. 49, 2° deadline."},{"type":"DEPENDS_ON","target":"lk-88e51222-7368-47d5-a509-bd63ffcefe8b","evidenceIds":["e3","e9"],"note":"Decree art. 24, § 2 exempts the occasional interventions of art. 10, § 2 from special execution conditions, so they too fall under the art. 49, 2° deadline."}]}
```

## lk-cf434c02-6499-45eb-a250-046101bf72c4

- inputSha256: `f1e222788a840ccefc9bb343e43eb6ddacfebf5948ff3a698d3ae72ac218ce98`
- dependencyDigests: `{}`
- passages: brussels-public-road-works-ordinance-2018-recopy-2026-12/p-8316f83e0704611da62bc454 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-e0c237156d1c4842af08d0c8 (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-824536317db737657474fcad (context)

```json
{"schemaVersion":"1.1.0","id":"lk-cf434c02-6499-45eb-a250-046101bf72c4","kind":"financial","title":"Brussels road works ordinance art. 81 § 2: an administrative fine of 100 to 18,750 euro applies to anyone who starts a site exempt from an execution permit without submitting the site execution declaration (art. 47) or without respecting the declaration period (art. 49), or who ignores the rules of art. 63 § 1 or any other rule of an execution permit or of specific execution conditions, the site hours of art. 64 § 1 or the rules of art. 65 § 1","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-e0c237156d1c4842af08d0c8","quote":"Is beboetbaar met een administratieve boete van 100 euro tot 18.750 euro, eenieder die :"},{"id":"e2","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-e0c237156d1c4842af08d0c8","quote":"een bouwplaats vrijgesteld van uitvoeringsvergunning opstart, zonder de verklaring van uitvoering van de bouwplaats te hebben bezorgd zoals bedoeld in artikel 47 ;"},{"id":"e3","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-e0c237156d1c4842af08d0c8","quote":"een bouwplaats vrijgesteld van uitvoeringsvergunning opstart, zonder de aangiftetermijn te hebben gerespecteerd zoals bedoeld in artikel 49 ;"},{"id":"e4","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-e0c237156d1c4842af08d0c8","quote":"op welke wijze dan ook de voorschriften negeert die bedoeld zijn in artikel 63, § 1, of elk ander voorschrift dat deel uitmaakt van een uitvoeringsvergunning of van bijzondere uitvoeringsvoorwaarden ;"},{"id":"e5","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-e0c237156d1c4842af08d0c8","quote":"op welke wijze dan ook de werfuren negeert die bedoeld zijn in artikel 64, § 1 ;"},{"id":"e6","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-e0c237156d1c4842af08d0c8","quote":"zich niet houdt aan de voorschriften als bedoeld in artikel 65, § 1."}],"actor":{"text":"Anyone starting or carrying out a road works site in the Brussels-Capital Region.","evidenceIds":["e1"]},"action":{"text":"Risks an administrative fine of 100 to 18,750 euro.","evidenceIds":["e1"]},"conditions":[{"text":"Starting a site exempt from an execution permit without having submitted the site execution declaration of art. 47.","evidenceIds":["e2"]},{"text":"Starting a site exempt from an execution permit without respecting the declaration period of art. 49.","evidenceIds":["e3"]},{"text":"Ignoring in any way the rules of art. 63 § 1 or any other rule forming part of an execution permit or of specific execution conditions.","evidenceIds":["e4"]},{"text":"Ignoring in any way the site hours (werfuren) of art. 64 § 1.","evidenceIds":["e5"]},{"text":"Not complying with the rules of art. 65 § 1.","evidenceIds":["e6"]}],"quantities":[{"text":"Fine range 100 euro to 18,750 euro.","evidenceIds":["e1"]}],"limitations":["Archived Justel consolidation (Dutch text) of the Brussels ordinance of 3 May 2018 on road works sites (bouwplaatsen op de openbare weg; SHA-256 4b17bfff…). The archive shows general entry into force on 1 October 2019 with listed exceptions; amendments after the archive date and the text in force on 9 December 2026 were not verified.","The content of arts. 47, 49, 63 § 1, 64 § 1 and 65 § 1 is outside this batch and is recorded elsewhere: declaration and declaration period (arts. 47 and 49; lk-ca781ef3), site management duties (art. 63, § 1; lk-3008a560), duty to use the widest authorised site hours (art. 64, § 1; lk-4417537f), clearing the site within three working days after the works (lk-5c098515). Art. 64 § 1 itself sets no hours; the hours are in art. 39 of the implementing decree of 4 April 2019 (§ 1 in lk-f555abba, § 2 in lk-027670f8), which was read for this review only for arts. 29, 42 to 45 and 49.","Cumulation cap and repeat-offence rules are in §§ 6-7 (separate propositions). Art. 81 § 8 lets the Government index the amounts, and art. 44 of the archived implementing decree of 4 April 2019 (brussels-road-works-implementing-decree-2019-04-04, French text) does so: the amount of the fine is multiplied by the consumer price index of the month in which the fine is imposed and divided by the index of the month in which that decree was published (April 2019). The amounts quoted here are therefore base amounts; the index figures and the amounts applying on 10 December 2026 were not verified.","Check wording against the authentic Moniteur belge publication or the French text.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: the quotations from brussels-public-road-works-ordinance-2018 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived.","LR5 improvement 2026-12-24: the cross-references to the split records lk-9a681e76, lk-8c1151bc, lk-00ffdbce and lk-693a8863 now name their active successors, and quotes e5 and e6 now include the paragraph numbers ('§ 1') from the same passage (reviews claude-w25-rev-a f1, claude-w25-rev-b f1, claude-20261223-rr1341a f1 and f2)."]}
```

## lk-d4dcefa8-7422-41fd-a975-52dd9dc8dba4

- inputSha256: `a02fb43adb0896d78040665534b956ed6af02f898ef89bd188a6a78dfd217de6`
- dependencyDigests: `{"lk-1c37d8a1-e197-4268-94bd-fae2ce96723b": "e77efe01820d23bc352d84a81aa41dab47d519a36e069bf575e5ae4aad56e328"}`
- passages: brussels-public-road-works-ordinance-2018-recopy-2026-12/p-ed4bc65e7a2c1fb0498aba35 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-9ccb05175debab7a4e21ac1b (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-d64ea5c1be382591640aaf39 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-48c52cb02a0ad50d49ef815a (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-bf1e836742e6b8e9d9425bc1 (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-c2d00bf3583fe2d48b68c72c (context), brussels-road-works-implementing-decree-2019-04-04/p-c9c14daf0807501e45b8d666 (context), brussels-road-works-implementing-decree-2019-04-04/p-858044432f0a2192f1583ca4 (cited), brussels-road-works-implementing-decree-2019-04-04/p-5a2a07d7d8478d7442d84e68 (context), brussels-roadworks-decree-2019-gazette-annexes/p-fa835f8a2b7d16e6e1a3db11 (context), brussels-roadworks-decree-2019-gazette-annexes/p-29abf55df057efdf82a02a94 (cited), brussels-roadworks-decree-2019-gazette-annexes/p-0c4d8ab0b61a42375adbc5ae (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d4dcefa8-7422-41fd-a975-52dd9dc8dba4","kind":"obligation","title":"Brussels road works ordinance art. 75: after summoning the parties to be heard, the Conciliation Committee sits within ten days of receiving the conciliation request, may obtain any information and documents it needs and hear any witness, and meets behind closed doors under confidentiality, without passing on what it gathers to third parties unconnected with the request","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-9ccb05175debab7a4e21ac1b","quote":"Art. 75. Na de partijen te hebben opgeroepen om gehoord te worden, houdt het Comité zitting binnen tien dagen volgend op de ontvangst van de aanvraag."},{"id":"e2","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-9ccb05175debab7a4e21ac1b","quote":"Het Comité kan zich alle inlichtingen en documenten die het nodig acht voor het onderzoek van de verzoeningsaanvraag laten bezorgen en alle getuigen horen."},{"id":"e3","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-9ccb05175debab7a4e21ac1b","quote":"vergadert met gesloten deuren en is verplicht tot geheimhouding ; de informatie die het verzamelt of de vaststellingen die het doet, mogen niet worden doorgegeven aan derden die niets met de verzoeningsaanvraag te maken hebben."},{"id":"e4","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-bf1e836742e6b8e9d9425bc1","quote":"Art. 4. Bij gebrek aan andersluidende bepaling, worden de door de huidige ordonnantie voorziene termijnen berekend in werkdagen, te rekenen vanaf de validering, in het informaticasysteem, van de betrokken stap in de procedure."},{"id":"e5","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-858044432f0a2192f1583ca4","quote":"Dans les 7 jours ouvrables de l'introduction de la demande en conciliation dans le système informatique, le Président de la Commission désigne les trois assesseurs visés à l'article 73, § 1er, de l'ordonnance."},{"id":"e6","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-29abf55df057efdf82a02a94","quote":"5° Le livre VI, relatif aux recours; 5° Boek V, betreffende het beroep;"}],"actor":{"text":"The Conciliation Committee set up within the Coordination Commission (chair of the Commission and three assessors).","evidenceIds":["e1","e5"]},"action":{"text":"Summon the parties to be heard and sit; it may obtain information and documents and hear witnesses; it meets in closed session and keeps the information and findings confidential from unconnected third parties.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"A conciliation request has been received (art. 74).","evidenceIds":["e1"]}],"timing":[{"text":"The Committee sits within ten days following receipt of the request ('tien dagen'; whether these are working days under art. 4 is not settled).","evidenceIds":["e1","e4"]},{"text":"Entry into force of art. 75 is not settled: decree art. 49, § 1, 5° defers the appeals book to a later date, numbered 'livre VI' in the French and 'Boek V' (the conciliation book containing art. 75) in the Dutch column of the Gazette (see limitations).","evidenceIds":["e6"]}],"limitations":["Archived Justel consolidation (Dutch text) of the Brussels ordinance of 3 May 2018 on road works sites (bouwplaatsen op de openbare weg; SHA-256 4b17bfff…) and archived French Justel text of the implementing decree of the Brussels Government of 4 April 2019 (SHA-256 a66d566b…). Amendments after the archive date and the text in force on 16 December 2026 were not verified.","Entry into force: art. 49, § 1 of the archived implementing decree of 4 April 2019 puts the ordinance in force on 1 October 2019 except for listed provisions (Book II title 4 on coordination, the delegation subsection, arts. 45 and 62, the appeals book, art. 80, § 4, second paragraph, and part of art. 91). The two authentic language columns of the Gazette differ on the appeals book: the French reads 'Le livre VI, relatif aux recours' and the Dutch 'Boek V, betreffende het beroep' (e6; the Justel Dutch note under ordinance art. 95 repeats 'Boek V'). In the ordinance Book V is conciliation (which contains art. 75) and Book VI is appeals. On the French number and on the subject named in both columns art. 75 is not deferred; on the Dutch number Book V would be deferred. Which reading prevails is not settled here, so whether art. 75 is in force stays open.","Art. 75 says 'tien dagen', not 'werkdagen'. Art. 4 computes the ordinance's deadlines in working days unless otherwise provided; whether 'tien dagen' derogates from that default (calendar days) is not settled by the text, so the period is stated as written.","Art. 43 of the implementing decree also has the permanent secretariat load the minutes of the meeting in the IT system within 5 working days and gives access to a record of agreement within 20 working days in listed cases; art. 76 (record of agreement, or reasoned opinion within five working days) follows. These are not stated here.","Related rule recorded separately: implementing decree art. 43, § 1, under which the chair of the Commission designates the three assessors within 7 working days of entry of the conciliation request in the IT system (lk-563b351c).","LR5 improvement 2026-12-16: split from lk-5c340243-cd8a-4451-996e-b490d2f3c652, which two blind Opus initial reviews (run-lr5-opus-w21-f64c-a and -b, package lp-f64cc47fcd1d3a09e15da830, 16 December 2026) found joined independently amendable rules with different actors, triggers or consequences; this record states art. 75 (the Committee's hearing, investigation and confidentiality) only, re-read in the archived text.","Check wording against the authentic Moniteur belge publication or the other language version.","Research proposition only, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: the quotations from brussels-public-road-works-ordinance-2018 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived. Quotations from brussels-road-works-implementing-decree-2019-04-04 keep their source and passage; only characters that an earlier extraction had decoded wrongly are corrected.","LR5 improvement 2026-12-24: the decree art. 43, § 1 timing item (a different actor, recorded in lk-563b351c) moved to a cross-reference, and the language difference of decree art. 49, § 1, 5° (French 'livre VI', Dutch 'Boek V') was added from the Gazette as e6, leaving the commencement of art. 75 open (reviews claude-w25-rev-a f1, claude-w25-rev-b f1, claude-20261223-rr1341a f1)."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-5c340243-cd8a-4451-996e-b490d2f3c652","evidenceIds":["e1"],"note":"Atomic successor: art. 75 (Committee sits within ten days, investigation powers, closed doors and confidentiality)."},{"type":"DEPENDS_ON","target":"lk-1c37d8a1-e197-4268-94bd-fae2ce96723b","evidenceIds":["e1"],"note":"The procedure starts on receipt of the conciliation request lodged under art. 74, stated in the target."}]}
```

## lk-ddd137ce-f389-458b-ab45-b6dae11e9bfa

- inputSha256: `44451a3fcd2b589593f32161160c2a6fd47423dc4c99fa151d9b4c7ab736551f`
- dependencyDigests: `{}`
- passages: brussels-public-road-works-ordinance-2018-recopy-2026-12/p-54591f88ea5c27f95dc9aee6 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-2cec99e5b92639e48b193f36 (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-ab607145f308f01766a85681 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-ff20c5ac6ad70f6daebdb5d8 (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-53e0b300bd5d64efde8a6603 (context), brussels-road-works-implementing-decree-2019-04-04/p-b2ea597fe431a8a735bf41af (context), brussels-road-works-implementing-decree-2019-04-04/p-b774b981fd1356c7cd9919fe (cited), brussels-road-works-implementing-decree-2019-04-04/p-040749da36fb7d940c0050d3 (context), brussels-road-works-implementing-decree-2019-04-04/p-dd8a89de1a2e778e114add9f (context), brussels-road-works-implementing-decree-2019-04-04/p-3545b53a685f09a3a77e9b16 (cited), brussels-road-works-implementing-decree-2019-04-04/p-3a510a8eda572446286a27ed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ddd137ce-f389-458b-ab45-b6dae11e9bfa","kind":"obligation","title":"Brussels ordinance of 3 May 2018 on works on the public road, art. 48: the competent road manager may impose special execution conditions on a worksite that is the subject of an execution declaration, and those conditions may relate only to the usability (leefbaarheid) of the public road; worksites the Government exempts from special execution conditions (decree of 4 April 2019, art. 24) are excluded; in the ordinary procedure the manager communicates them within seven working days of the declaration (art. 50, § 1)","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-2cec99e5b92639e48b193f36","quote":"Behalve in de gevallen bedoeld in § 2, kan de bevoegde bestuurder bijzondere uitvoeringsvoorwaarden opleggen voor de bouwplaats die het voorwerp is van een uitvoeringsverklaring. Deze voorwaarden houden uitsluitend verband met de leefbaarheid van de openbare weg."},{"id":"e2","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-2cec99e5b92639e48b193f36","quote":"De Regering mag de bouwplaatsen van geringe omvang of die waarvoor het opleggen van dergelijke voorwaarden niet relevant is vrijstellen van bijzondere uitvoeringsvoorwaarden."},{"id":"e3","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-ff20c5ac6ad70f6daebdb5d8","quote":"Behalve in het kader van de spoedprocedure en vereenvoudigde procedure zoals respectievelijk bedoeld in de artikelen 51 en 52, geeft de betrokken bestuurder de aangever binnen zeven werkdagen vanaf de indiening van de uitvoeringsverklaring kennis van het feit dat hij akte neemt van zijn uitvoeringsverklaring en deelt hij desgevallend de bijzondere uitvoeringsvoorwaarden mee die hij oplegt."},{"id":"e4","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-b774b981fd1356c7cd9919fe","quote":"Sous réserve de l'alinéa 2, sont dispensés de conditions particulières d'exécution les chantiers qui répondent aux conditions suivantes :\n1° Présenter une emprise située entièrement en dehors de la chaussée et de la piste cyclable et couvrir une zone de travail de maximum 50 m2;\n2° Etre exécuté en vingt-quatre heures maximum;\n3° Assurer le repavage ou, plus généralement, remettre le revêtement dans son état préalable au chantier, dans les cinq jours ouvrables de la fin des travaux ayant nécessité la réalisation du chantier, à la condition que, dans l'intervalle, la zone concernée soit franchissable.\nCette dispense n'est accordée à un même impétrant, au même endroit, que pour trois déclarations par trimestre."},{"id":"e5","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-3545b53a685f09a3a77e9b16","quote":"L'ordonnance du 3 mai 2018 relative aux chantiers en voirie publique entre en vigueur le 1er octobre 2019, sauf en ce qui concerne les dispositions suivantes"}],"actor":{"text":"The road manager (bestuurder: the Brussels-Capital Region for a regional road, the municipality for a municipal road) competent for a road concerned by a declared worksite.","evidenceIds":["e1"]},"action":{"text":"May impose special execution conditions on the declared worksite; the conditions must relate exclusively to the usability of the public road.","evidenceIds":["e1"]},"conditions":[{"text":"The worksite is the subject of an execution declaration (art. 47; recorded in lk-ca781ef3).","evidenceIds":["e1"]}],"exceptions":[{"text":"Art. 48, § 2: the Government may exempt worksites of small size, or for which such conditions are not relevant, from special execution conditions; it did so in art. 24 of the implementing decree of 4 April 2019 (§ 1 small sites, recorded in lk-79b1bf21-9cd3-4b0c-aeef-7c8617f7f6b8; § 2 the occasional interventions of decree art. 10, § 2, recorded in lk-88e51222-7368-47d5-a509-bd63ffcefe8b). No conditions may then be imposed and no intervention of the manager is required (art. 52, lk-ff6b0fe2).","evidenceIds":["e2","e4"]}],"timing":[{"text":"Ordinary procedure: within seven working days of the filing of the declaration the manager notifies the declarant that it takes note of the declaration and communicates any special execution conditions it imposes; this term does not apply to the urgent and simplified procedures (arts. 51 and 52).","evidenceIds":["e3"]},{"text":"Applies since 1 October 2019, when the ordinance entered into force (decree of 4 April 2019, art. 49, § 1); neither art. 48 nor art. 50 is among the provisions deferred to a later date.","evidenceIds":["e5"]}],"limitations":["Archived Justel text of the ordinance of 3 May 2018 (Dutch) and of the implementing decree of 4 April 2019 (French). Entry into force: art. 49, § 1 of the implementing decree of 4 April 2019 (archived, quoted) puts the ordinance in force on 1 October 2019, except Book II title 4 (coordination), the delegation to the Commission, art. 45, art. 62, the appeals book, art. 80, § 4, second paragraph, and part of art. 91, which take effect on a date still to be set (no such date is archived). The articles relied on here are not among those exceptions. Justel records no amendment of the ordinance in the archived copy; later amendments and the text in force on 16 December 2026 were not verified.","Art. 2, 1° defines the road manager (read, not quoted). Art. 50, § 3 (read): if the manager misses the seven-working-day term the declarant may start as declared; whether special conditions can still be imposed afterwards is not stated and was not established.","Modality: art. 48, § 1 grants the road manager a power ('kan ... opleggen'), not a duty to impose conditions; the only duty stated here is the art. 50, § 1 term within which the manager takes note of the declaration and communicates any conditions. The record type 'obligation' refers to that term.","Breach of a special execution condition is fined at 100 to 18,750 euro under art. 81, § 2, 3° (lk-cf434c02).","Check wording against the authentic Moniteur belge publication.","LR5 improvement 2026-12-16: split from lk-9a681e76-15af-468c-adfd-c95a13b17563 after two blind Opus reviews (run-lr5-opus-w21-1dd8-a and -b) found the road manager's art. 48 power a separate rule with a different actor; the decree art. 24 exemption and the art. 50, § 1 term were added from the archived texts.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: the quotations from brussels-public-road-works-ordinance-2018 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived. Quotations from brussels-road-works-implementing-decree-2019-04-04 keep their source and passage; only characters that an earlier extraction had decoded wrongly are corrected.","LR5 improvement 2026-12-24: the decree art. 24 cross-reference now points to the successors lk-79b1bf21-9cd3-4b0c-aeef-7c8617f7f6b8 and lk-88e51222-7368-47d5-a509-bd63ffcefe8b of the split lk-7b86797a-f34e-4dd6-aaa2-eb30c69abd32; a double negative in the entry-into-force item is corrected and the modality of art. 48, § 1 (a power) is stated (reviews claude-w25-rev-a f1, claude-w25-rev-b f1 and f2, claude-20261223-rr1341a f1)."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-9a681e76-15af-468c-adfd-c95a13b17563","evidenceIds":["e1","e2"],"note":"Atomic successor holding art. 48 (special execution conditions on a declared worksite)."}]}
```

## lk-dec57884-3c9f-4f5f-bf25-5470d0cff9fd

- inputSha256: `3e60a8791b041a84b8453f2449ea81d2c54abbbde64fde9f46ab3a9ea806c565`
- dependencyDigests: `{}`
- passages: brussels-public-road-works-ordinance-2018-recopy-2026-12/p-8316f83e0704611da62bc454 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-e0c237156d1c4842af08d0c8 (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-824536317db737657474fcad (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-0b37f4f11e61ebaedc4d10b4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-dec57884-3c9f-4f5f-bf25-5470d0cff9fd","kind":"threshold","title":"Brussels road works ordinance art. 81 § 6: where several infringements under art. 81 §§ 1 to 4 are combined, the administrative fines are added up but may not exceed 50,000 euro in total (higher caps of 100,000 and 150,000 euro apply where repeat offences under § 7 are combined)","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-e0c237156d1c4842af08d0c8","quote":"In geval van een combinatie van meerdere in §§ 1 tot 4 bedoelde overtredingen, worden de bedragen van de administratieve boetes samengeteld, zonder dat ze echter het bedrag van 50.000 euro mogen overschrijden."},{"id":"e2","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-824536317db737657474fcad","quote":"In geval van een combinatie van meerdere in §§ 1 tot 4 bedoelde overtredingen en van herhaaldelijke overtredingen in de zin van het eerste lid, worden de bedragen van de administratieve boeten samengeteld, zonder dat ze echter het bedrag van 100.000 euro mogen overschrijden."}],"actor":{"text":"The sanctioning official imposing administrative fines under art. 81 §§ 1 to 4 (art. 82); the offender benefits from the cap.","evidenceIds":["e1"]},"action":{"text":"Add up the fines for several combined infringements under §§ 1 to 4, without exceeding 50,000 euro.","evidenceIds":["e1"]},"conditions":[{"text":"Several infringements under art. 81 §§ 1 to 4 are combined.","evidenceIds":["e1"]}],"exceptions":[{"text":"Where combined infringements include repeat offences under § 7, the higher caps of § 7 (100,000 euro after a second identical infringement, 150,000 euro after further repeats) apply instead; § 7 is stated in lk-e94d35d1-4855-4613-814b-cecb678e494b.","evidenceIds":["e2"]}],"quantities":[{"text":"Cap of 50,000 euro on the sum of the fines.","evidenceIds":["e1"]}],"limitations":["Archived Justel consolidation (Dutch text) of the Brussels ordinance of 3 May 2018 on road works sites (bouwplaatsen op de openbare weg; SHA-256 4b17bfff…) and archived French Justel text of the implementing decree of the Brussels Government of 4 April 2019 (SHA-256 a66d566b…). Amendments after the archive date and the text in force on 16 December 2026 were not verified.","Entry into force: art. 49, § 1 of the archived implementing decree of 4 April 2019 puts the ordinance in force on 1 October 2019 except for listed provisions (Book II title 4 on coordination, the delegation subsection, arts. 45 and 62, Book VI on appeals, art. 80, § 4, second paragraph, and part of art. 91); art. 81, § 6 is not among them.","These are administrative fines imposed by the sanctioning official under art. 82 of the ordinance, not criminal fines; Criminal Code surcharges or multipliers do not apply to them.","The cap covers §§ 1 to 4 only; on the wording the § 5 bank-guarantee fine (double the guarantee, 100,000 euro on the flat 50,000 euro guarantee) is outside it. Whether the indexation of art. 81 § 8 and decree art. 44 also applies to the cap was not established.","LR5 improvement 2026-12-16: split from lk-40976c29-05d4-4edc-a317-16c993a4360b, which two blind Opus initial reviews (run-lr5-opus-w21-f64c-a and -b, package lp-f64cc47fcd1d3a09e15da830, 16 December 2026) found joined independently amendable rules with different actors, triggers or consequences; this record states art. 81, § 6 (cap on cumulated fines) only, re-read in the archived text.","Check wording against the authentic Moniteur belge publication or the other language version.","Research proposition only, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: the quotations from brussels-public-road-works-ordinance-2018 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived.","LR5 improvement 2026-12-24: the § 7 cross-reference now names lk-e94d35d1, the active successor of the split lk-9fea7664 (reviews claude-w25-rev-a f1, claude-w25-rev-b f1)."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-40976c29-05d4-4edc-a317-16c993a4360b","evidenceIds":["e1"],"note":"Atomic successor: art. 81, § 6 (50,000 euro cap on cumulated §§ 1-4 fines)."}]}
```

## lk-e94d35d1-4855-4613-814b-cecb678e494b

- inputSha256: `be0204b97289a687aac211d6fafe620fbd43ba353490495ab7427b4676c8bb4a`
- dependencyDigests: `{}`
- passages: brussels-public-road-works-ordinance-2018-recopy-2026-12/p-e0c237156d1c4842af08d0c8 (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-824536317db737657474fcad (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-0b37f4f11e61ebaedc4d10b4 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-8316f83e0704611da62bc454 (context), brussels-road-works-implementing-decree-2019-04-04/p-dd8a89de1a2e778e114add9f (context), brussels-road-works-implementing-decree-2019-04-04/p-3545b53a685f09a3a77e9b16 (cited), brussels-road-works-implementing-decree-2019-04-04/p-3a510a8eda572446286a27ed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e94d35d1-4855-4613-814b-cecb678e494b","kind":"financial","title":"Brussels road works ordinance art. 81, § 7: when a second identical infringement is committed within one year after a final administrative conviction, the minimum and maximum administrative fines of §§ 1 to 4 are doubled, and for each further infringement within one year after the final conviction for that second infringement they are tripled; combined with several infringements of §§ 1 to 4 the fines are added up to at most 100,000 euro (doubled level) or 150,000 euro (tripled level)","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-824536317db737657474fcad","quote":"Wanneer een tweede inbreuk wordt gepleegd binnen het jaar dat volgt op een definitieve administratieve veroordeling voor een identieke inbreuk, worden de minimum- en maximumbedragen van de administratieve boetes voorzien in de §§ 1 tot 4 verdubbeld."},{"id":"e2","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-824536317db737657474fcad","quote":"Voor elke nieuwe inbreuk die wordt gepleegd binnen het jaar dat volgt op de definitieve administratieve veroordeling uit hoofde van een tweede inbreuk bedoeld in het vorige lid, worden de minimum- en maximumbedragen van de administratieve boeten voorzien in de §§ 1 tot 4 verdrievoudigd."},{"id":"e3","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-824536317db737657474fcad","quote":"herhaaldelijke overtredingen in de zin van het eerste lid, worden de bedragen van de administratieve boeten samengeteld, zonder dat ze echter het bedrag van 100.000 euro mogen overschrijden."},{"id":"e4","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-824536317db737657474fcad","quote":"herhaaldelijke overtredingen in de zin van het tweede lid, worden de bedragen van de administratieve boetes samengeteld, zonder dat ze echter het bedrag van 150.000 euro mogen overschrijden."},{"id":"e5","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-e0c237156d1c4842af08d0c8","quote":"In geval van een combinatie van meerdere in §§ 1 tot 4 bedoelde overtredingen, worden de bedragen van de administratieve boetes samengeteld, zonder dat ze echter het bedrag van 50.000 euro mogen overschrijden."},{"id":"e6","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-3545b53a685f09a3a77e9b16","quote":"L'ordonnance du 3 mai 2018 relative aux chantiers en voirie publique entre en vigueur le 1er octobre 2019, sauf en ce qui concerne les dispositions suivantes"}],"actor":{"text":"A person fined under art. 81, §§ 1 to 4 of the ordinance (the offender) who commits a further infringement.","evidenceIds":["e1","e2"]},"action":{"text":"Faces doubled minimum and maximum fines for a second identical infringement and tripled minimum and maximum fines for each further infringement within the one-year windows; the sanctioning official sets the fine within that range.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Doubling: a second infringement identical to one for which a final administrative conviction was given, committed within the year following that conviction.","evidenceIds":["e1"]},{"text":"Tripling: each new infringement committed within the year following the final administrative conviction for the second infringement referred to in the first paragraph.","evidenceIds":["e2"]}],"timing":[{"text":"The repeat window is one year from the final administrative conviction.","evidenceIds":["e1","e2"]},{"text":"Applies since 1 October 2019, when the ordinance entered into force (decree of 4 April 2019, art. 49, § 1); art. 81 is not among the provisions deferred to a later date.","evidenceIds":["e6"]}],"quantities":[{"text":"Cumulation of several infringements of §§ 1 to 4 with repeat infringements of the first paragraph: total capped at 100,000 euro; with repeat infringements of the second paragraph: capped at 150,000 euro. Without repeat infringement the cap is 50,000 euro (§ 6).","evidenceIds":["e3","e4","e5"]}],"limitations":["Archived Justel text of the ordinance of 3 May 2018 (Dutch, SHA-256 4b17bfff…). Entry into force: art. 49, § 1 of the implementing decree of 4 April 2019 (archived, quoted) puts the ordinance in force on 1 October 2019, except Book II title 4 (coordination), the delegation to the Commission, art. 45, art. 62, the appeals book, art. 80, § 4, second paragraph, and part of art. 91, which take effect on a date still to be set (no such date is archived). The articles relied on here are not among those exceptions. Justel records no amendment of the ordinance in the archived copy; later amendments and the text in force on 16 December 2026 were not verified.","The base ranges of §§ 1 to 4 (250 to 25,000, 100 to 18,750, 100 to 12,500 and 100 to 6,250 euro) are recorded in separate art. 81 records (including lk-cf434c02). The fine of § 5 (double the bank guarantee) is not among the amounts doubled. These administrative fines follow the ordinance and its procedure (arts. 82 and 83: sanctioning official, five-year limitation, appeal to the civil court within two months, payment within two months); they are not criminal fines and Criminal Code art. 78 does not apply to them.","Whether the 100,000 and 150,000 euro caps are indexed with the amounts (art. 81, § 8 and decree art. 44; lk-bda88f6e) is not stated and was not established. 'Final' (definitief) conviction was read as a decision no longer open to appeal under art. 82, § 4; this reading was not verified against case law.","Check wording against the authentic Moniteur belge publication.","LR5 improvement 2026-12-16: split from lk-9fea7664-bb8f-4c6d-b47c-6c1d9e2381d6 after two blind Opus reviews (run-lr5-opus-w21-1dd8-a and -b) found it compound; this successor keeps § 7 only and adds the § 6 base cap as context; indexation and joint liability are separate successors.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: the quotations from brussels-public-road-works-ordinance-2018 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived.","LR5 improvement 2026-12-24: the procedure reference reads arts. 82 and 83; arts. 84 to 86 (Book VIII) concern the flat-rate compensation for shops (reviews claude-w25-rev-b f1, claude-20261223-rr1341a f1)."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-9fea7664-bb8f-4c6d-b47c-6c1d9e2381d6","evidenceIds":["e1","e2"],"note":"Atomic successor holding the art. 81, § 7 repeat-offence rule and caps."}]}
```

## lk-f1e1ecf9-da63-415c-a7d6-6ce9dcb04ded

- inputSha256: `a8e4eb2075b24f37454225ed1aec40e53053a66e0bc152f5deab24d55fbb161e`
- dependencyDigests: `{}`
- passages: brussels-public-road-works-ordinance-2018-recopy-2026-12/p-2685dba3ebb3079dbf1ff40a (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-4b39e28126627cbeb5b30fe7 (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-d2e208f2c7bdf76ec888fb17 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-6c4b405c4040499ddbc00aee (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-b51de4c08855bebdeffe11ad (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-5d800fe704f720602f9ff44a (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-63bd9d1523fbc46c063470d3 (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-48c52cb02a0ad50d49ef815a (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-515b8ca33a641d5dedb66233 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-66de411bd26843e83d2078b4 (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-440d51020dac4837e1b37828 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f1e1ecf9-da63-415c-a7d6-6ce9dcb04ded","kind":"obligation","title":"Brussels ordinance of 3 May 2018 on works on the public road, arts. 2 and 11: nobody may carry out a worksite (any work under, on or above the public road affecting its usability) without an execution permit, except in duly reasoned urgent necessity stated in the execution declaration or for worksites exempted by the Government because of their minimal importance or the lack of relevance of the permit requirement","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-4b39e28126627cbeb5b30fe7","quote":"Behoudens in de in § 2 bedoelde hypothesen, mag niemand een bouwplaats uitvoeren zonder uitvoeringsvergunning."},{"id":"e2","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-4b39e28126627cbeb5b30fe7","quote":"1° in geval van dringende noodzakelijkheid die naar behoren is gemotiveerd in de uitvoeringsaangifte van de bouwplaats bedoeld in Titel 5, hoofdstuk 3 ;\n2° voor de bouwplaatsen die de Regering heeft vrijgesteld van deze verplichting omwille van hun minieme belang of het gebrek aan relevantie van deze vereiste voor de betrokken bouwplaats."},{"id":"e3","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-b51de4c08855bebdeffe11ad","quote":"2° Bouwplaats : ieder geïsoleerd werk of elk geheel van werken onder, op of boven de openbare weg die een impact hebben op de leefbaarheid van de openbare weg ;"},{"id":"e4","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-b51de4c08855bebdeffe11ad","quote":"6° Verzoeker : elke persoon die de intentie heeft om een bouwplaats uit te voeren, uitvoert of heeft uitgevoerd of voor wiens rekening een bouwplaats zal worden, wordt of werd uitgevoerd ;"},{"id":"e5","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-b51de4c08855bebdeffe11ad","quote":"1° Bestuurder : de overheid die verantwoordelijk is voor de orde op de bouwplaats, te weten :\na) het Brussels Hoofdstedelijk Gewest, wanneer de openbare weg waarop de bouwplaats betrekking heeft een gewestweg is ;\nb) de gemeente, wanneer de openbare weg waarop de bouwplaats betrekking heeft een gemeenteweg is ;"},{"id":"e6","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-63bd9d1523fbc46c063470d3","quote":"17° Openbare weg : de openbare verkeersweg te land en de aanhorigheden en bovengrondse en ondergrondse ruimtes ;"},{"id":"e7","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-66de411bd26843e83d2078b4","quote":"De bestuurder verleent zijn beslissing :"}],"actor":{"text":"Every 'verzoeker': anyone who intends to carry out, carries out or has carried out a worksite on the public road, or for whose account it is carried out, which covers both the client and the executing contractor.","evidenceIds":["e4"]},"action":{"text":"Must hold an execution permit (uitvoeringsvergunning) before carrying out a worksite on the public road; the permit is issued by the road manager (bestuurder): the Region for regional roads, the municipality for municipal roads.","evidenceIds":["e1","e5","e7"]},"conditions":[{"text":"A worksite is any isolated work or set of works under, on or above the public road (including its appurtenances and above- and underground spaces) affecting the usability of the public road.","evidenceIds":["e3","e6"]}],"exceptions":[{"text":"Urgent necessity, duly reasoned in the execution declaration.","evidenceIds":["e2"]},{"text":"Worksites exempted by the Government because of minimal importance or lack of relevance.","evidenceIds":["e2"]}],"limitations":["Archived Justel text of the Brussels ordinance of 3 May 2018 on works on the public road, fresh copy brussels-public-road-works-ordinance-2018-recopy-2026-12 (SHA-256 657295a9…); under 'Wijziging(en)' it lists the Brussels decree of 4 April 2019 published on 29 April 2019 and, as giving entry into force, the decree of 14 February 2019 (arts. 84, 85, 86, 91, 2° and 95); no change of the quoted wording was seen. Entry into force: the Justel note under art. 95 and art. 49, § 1 of the implementing decree of 4 April 2019 (archived; proposition lk-13e180eb) put the ordinance in force on 1 October 2019, except Book II title 4 (coordination), the delegation to the Commission, art. 45, art. 62, the appeals book, art. 80, § 4, second paragraph, and part of art. 91, which take effect on a date still to be set; arts. 2 and 11 are not among those exceptions. Later amendments were not verified.","The Government's exemptions are in art. 10 of the implementing decree of 4 April 2019 (archived; § 1 in lk-1a2fe61d, § 2 in lk-53adc056). Exempted worksites still need an execution declaration (art. 47).","Placing a container, scaffold or site hut on the road may also need other authorisations (municipal police, parking), which this ordinance does not address.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: the quotations from brussels-public-road-works-ordinance-2018 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived.","LR5 improvement 2026-12-24: the decree art. 10 cross-reference names the successors of the split lk-feb5532c; the road manager as issuer of the permit moved from the conditions into the action as context; the title names both exemption grounds; the source note gives the fresh copy and its listed decrees (reviews claude-w25-rev-a f1, claude-w25-rev-b f1, claude-20261223-rr1341a f1 and f2)."]}
```

## lk-ff6b0fe2-5536-42bb-829e-e66b9778228b

- inputSha256: `0087d94be30a06979caa7ad7d5492dbdea2524ecb906a7fd97b5aaea76fbb8af`
- dependencyDigests: `{"lk-79b1bf21-9cd3-4b0c-aeef-7c8617f7f6b8": "9043f50496109795527e55252df75134a9f6899a32a2203873cd79d3dd6aba9c", "lk-88e51222-7368-47d5-a509-bd63ffcefe8b": "a0e53bd2cba244f1dfb44139ed25be6c63c432433218f0874f8037e8557a943c"}`
- passages: brussels-public-road-works-ordinance-2018-recopy-2026-12/p-53e0b300bd5d64efde8a6603 (context), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-7d8a34fd5ad3e97b6db051e5 (cited), brussels-public-road-works-ordinance-2018-recopy-2026-12/p-0cffdbec3f23f698ee8e3028 (context), brussels-road-works-implementing-decree-2019-04-04/p-b2ea597fe431a8a735bf41af (context), brussels-road-works-implementing-decree-2019-04-04/p-b774b981fd1356c7cd9919fe (cited), brussels-road-works-implementing-decree-2019-04-04/p-040749da36fb7d940c0050d3 (context), brussels-road-works-implementing-decree-2019-04-04/p-dd8a89de1a2e778e114add9f (context), brussels-road-works-implementing-decree-2019-04-04/p-3545b53a685f09a3a77e9b16 (cited), brussels-road-works-implementing-decree-2019-04-04/p-3a510a8eda572446286a27ed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ff6b0fe2-5536-42bb-829e-e66b9778228b","kind":"obligation","title":"Brussels ordinance of 3 May 2018 on works on the public road, art. 52 (simplified procedure): for a declared worksite exempt from special execution conditions no intervention of the road manager is required, and the declarant must complete the worksite on the same day as it starts","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-public-road-works-ordinance-2018-recopy-2026-12","passageId":"p-7d8a34fd5ad3e97b6db051e5","quote":"Voor de bouwplaatsen die vrijgesteld zijn van bijzondere uitvoeringsvoorwaarden, is geen enkele interventie van de betrokken bestuurder vereist.\nDe aangever voltooit zijn bouwplaats op dezelfde dag als de dag waarop hij die bouwplaats opstart."},{"id":"e2","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-b774b981fd1356c7cd9919fe","quote":"Sous réserve de l'alinéa 2, sont dispensés de conditions particulières d'exécution les chantiers qui répondent aux conditions suivantes :\n1° Présenter une emprise située entièrement en dehors de la chaussée et de la piste cyclable et couvrir une zone de travail de maximum 50 m2;\n2° Etre exécuté en vingt-quatre heures maximum;\n3° Assurer le repavage ou, plus généralement, remettre le revêtement dans son état préalable au chantier, dans les cinq jours ouvrables de la fin des travaux ayant nécessité la réalisation du chantier, à la condition que, dans l'intervalle, la zone concernée soit franchissable.\nCette dispense n'est accordée à un même impétrant, au même endroit, que pour trois déclarations par trimestre."},{"id":"e3","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-3545b53a685f09a3a77e9b16","quote":"L'ordonnance du 3 mai 2018 relative aux chantiers en voirie publique entre en vigueur le 1er octobre 2019, sauf en ce qui concerne les dispositions suivantes"},{"id":"e4","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-b774b981fd1356c7cd9919fe","quote":"§ 2. Sont dispensées de conditions particulières d'exécution les interventions ponctuelles visées à l'article 10, § 2, dans les conditions prévues par cette disposition."}],"actor":{"text":"The declarant (aangever) of a worksite on the Brussels public road that is exempt from the execution permit and from special execution conditions.","evidenceIds":["e1"]},"action":{"text":"Complete the worksite on the same day as the day it is started; no intervention of the road manager concerned is required.","evidenceIds":["e1"]},"conditions":[{"text":"The worksite is exempt from special execution conditions; the exemption is set by art. 24 of the implementing decree of 4 April 2019: under § 1 (recorded in lk-79b1bf21-9cd3-4b0c-aeef-7c8617f7f6b8) a footprint wholly outside carriageway and cycle path with a work zone of at most 50 m², executed in at most twenty-four hours, surface restored within five working days with the area remaining passable meanwhile, at most three declarations per quarter for the same applicant at the same place; under § 2 (recorded in lk-88e51222-7368-47d5-a509-bd63ffcefe8b) the occasional interventions of decree art. 10, § 2.","evidenceIds":["e1","e2","e4"]}],"timing":[{"text":"The worksite ends on the day it starts. The declaration itself is due at the latest on the starting day (art. 49, 2°; lk-ca781ef3).","evidenceIds":["e1"]},{"text":"Applies since 1 October 2019, when the ordinance entered into force (decree of 4 April 2019, art. 49, § 1); art. 52 is not among the provisions deferred to a later date.","evidenceIds":["e3"]}],"limitations":["Archived Justel text of the ordinance of 3 May 2018 (Dutch) and of the implementing decree of 4 April 2019 (French). Entry into force: art. 49, § 1 of the implementing decree of 4 April 2019 (archived, quoted) puts the ordinance in force on 1 October 2019, except Book II title 4 (coordination), the delegation to the Commission, art. 45, art. 62, the appeals book, art. 80, § 4, second paragraph, and part of art. 91, which take effect on a date still to be set (no such date is archived). The articles relied on here are not among those exceptions. Justel records no amendment of the ordinance in the archived copy; later amendments and the text in force on 16 December 2026 were not verified.","Art. 52 requires completion on the starting day, while decree art. 24, § 1, 2° allows execution in at most twenty-four hours; how the two fit together (for example a worksite starting in the evening) is not settled by the archived texts and stays unknown. The repaving term of five working days in decree art. 24 runs after the end of the works.","Scope context: Book III of the ordinance (execution duties, arts. 53 to 69) does not apply to worksites exempt from both the execution permit and special execution conditions, unless stated otherwise (art. 53, read); such worksites remain subject to the declaration duty (art. 47; lk-ca781ef3) and to provisions of Book III that expressly cover them, which were not inventoried.","No administrative fine in art. 81 was found that names art. 52 expressly; whether other provisions sanction a worksite lasting beyond the starting day was not established.","Check wording against the authentic Moniteur belge publication.","LR5 improvement 2026-12-16: split from lk-9a681e76-15af-468c-adfd-c95a13b17563 after two blind Opus reviews (run-lr5-opus-w21-1dd8-a and -b) found art. 52 an independent obligation listed as a condition; art. 53 scope (read) and the decree art. 24 exemption were added from the archived texts.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-road-works-implementing-decree-2019-04-04 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","LR5 improvement 2026-12-24: e1 (art. 52) now cites the fresh Justel copy brussels-public-road-works-ordinance-2018-recopy-2026-12 (passage p-7d8a34fd5ad3e97b6db051e5), whose art. 52 wording is the same as that of the earlier file; the condition now names the passability requirement of decree art. 24, § 1, 3°; the cross-references and DEPENDS_ON edges point to the successors lk-79b1bf21-9cd3-4b0c-aeef-7c8617f7f6b8 and lk-88e51222-7368-47d5-a509-bd63ffcefe8b of the split lk-7b86797a-f34e-4dd6-aaa2-eb30c69abd32, art. 24, § 2 being quoted as e4 (reviews claude-w25-rev-b f1, claude-20261223-fr-rq1a f1)."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-9a681e76-15af-468c-adfd-c95a13b17563","evidenceIds":["e1"],"note":"Atomic successor holding the art. 52 simplified procedure."},{"type":"DEPENDS_ON","target":"lk-79b1bf21-9cd3-4b0c-aeef-7c8617f7f6b8","evidenceIds":["e1","e2"],"note":"Decree art. 24, § 1 decides which small worksites are exempt from special execution conditions."},{"type":"DEPENDS_ON","target":"lk-88e51222-7368-47d5-a509-bd63ffcefe8b","evidenceIds":["e1","e4"],"note":"Decree art. 24, § 2 exempts the occasional interventions of art. 10, § 2 from special execution conditions."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### brussels-road-works-implementing-decree-2019-04-04 p-b2ea597fe431a8a735bf41af (cited by lk-79b1bf21-9cd3-4b0c-aeef-7c8617f7f6b8, lk-7b86797a-f34e-4dd6-aaa2-eb30c69abd32, lk-88e51222-7368-47d5-a509-bd63ffcefe8b, lk-ca781ef3-b1a4-4c4e-b716-33dfdb0b8300, lk-ddd137ce-f389-458b-ab45-b6dae11e9bfa, lk-ff6b0fe2-5536-42bb-829e-e66b9778228b)

```text
Art. 23. Contenu de la déclaration d'exécution de chantier
§ 1er. Le dossier de déclaration d'exécution de chantier contient les informations suivantes :
1° La nature du chantier;
2° Les limites de l'emprise du chantier envisagée;
3° La ou les zone(s) de travail;
4° La période d'exécution envisagée;
La durée estimée du chantier.
§ 2. Le cas échéant, le dossier de déclaration d'exécution de chantier contient les informations complémentaires suivantes :
1° Si l'emprise du chantier nécessite d'empiéter sur un emplacement de stationnement réservé aux taxis ou sur un arrêt d'une ligne de transports en commun : la localisation de l'emplacement ou de l'arrêt de substitution temporaire éventuellement proposé par l'impétrant et l'avis de la Direction des Taxis de Bruxelles Mobilité à ce sujet. A défaut d'avis rendu dans les dix jours ouvrables de la demande, cette exigence est levée;
2° Si l'emprise du chantier nécessite d'empiéter sur un emplacement de stationnement ou sur un arrêt réservé une autre catégorie de véhicules que celles visées au point précédent ou sur un emplacement ou une installation (rampe, accès aux édicules des transports en commun...) destiné(e) aux PMR : la localisation de l'emplacement, de l'arrêt ou de l'installation de substitution temporaire éventuellement proposé(e) par l'impétrant.
```

### brussels-road-works-implementing-decree-2019-04-04 p-b774b981fd1356c7cd9919fe (cited by lk-79b1bf21-9cd3-4b0c-aeef-7c8617f7f6b8, lk-7b86797a-f34e-4dd6-aaa2-eb30c69abd32, lk-88e51222-7368-47d5-a509-bd63ffcefe8b, lk-ca781ef3-b1a4-4c4e-b716-33dfdb0b8300, lk-ddd137ce-f389-458b-ab45-b6dae11e9bfa, lk-ff6b0fe2-5536-42bb-829e-e66b9778228b)

```text
Art. 24. Dispense de conditions particulières d'exécution
§ 1er. Sous réserve de l'alinéa 2, sont dispensés de conditions particulières d'exécution les chantiers qui répondent aux conditions suivantes :
1° Présenter une emprise située entièrement en dehors de la chaussée et de la piste cyclable et couvrir une zone de travail de maximum 50 m2;
2° Etre exécuté en vingt-quatre heures maximum;
3° Assurer le repavage ou, plus généralement, remettre le revêtement dans son état préalable au chantier, dans les cinq jours ouvrables de la fin des travaux ayant nécessité la réalisation du chantier, à la condition que, dans l'intervalle, la zone concernée soit franchissable.
Cette dispense n'est accordée à un même impétrant, au même endroit, que pour trois déclarations par trimestre.
§ 2. Sont dispensées de conditions particulières d'exécution les interventions ponctuelles visées à l'article 10, § 2, dans les conditions prévues par cette disposition.
LIVRE III. - EXECUTION D'UN CHANTIER
TITRE 1er. . - DISPOSITIONS GENERALES
```

### brussels-road-works-implementing-decree-2019-04-04 p-040749da36fb7d940c0050d3 (context by lk-79b1bf21-9cd3-4b0c-aeef-7c8617f7f6b8, lk-7b86797a-f34e-4dd6-aaa2-eb30c69abd32, lk-88e51222-7368-47d5-a509-bd63ffcefe8b, lk-ca781ef3-b1a4-4c4e-b716-33dfdb0b8300, lk-ddd137ce-f389-458b-ab45-b6dae11e9bfa, lk-ff6b0fe2-5536-42bb-829e-e66b9778228b)

```text
Art. 25. Obligation générale de sécurité et de praticabilité
Les impétrants se conforment aux obligations que leur impose le présent Livre en assurant, en toutes circonstances, la sécurité des usagers et des riverains de la voirie.
En outre, les impétrants placent toute la signalisation et tous les panneaux d'information de manière à ne pas gêner les usagers et les riverains de la voirie ou, à tout le moins, à limiter autant que possible la gêne occasionnée.
TITRE 2. - OBLIGATIONS DE CHANTIER
CHAPITRE 1er. . - Avant le début du chantier
Section 1ère. - Information active
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-b51de4c08855bebdeffe11ad (cited by lk-79b1bf21-9cd3-4b0c-aeef-7c8617f7f6b8, lk-7b86797a-f34e-4dd6-aaa2-eb30c69abd32, lk-f1e1ecf9-da63-415c-a7d6-6ce9dcb04ded)

```text
Art. 2. Voor de toepassing van deze ordonnantie wordt begrepen onder :
1° Bestuurder : de overheid die verantwoordelijk is voor de orde op de bouwplaats, te weten :
a) het Brussels Hoofdstedelijk Gewest, wanneer de openbare weg waarop de bouwplaats betrekking heeft een gewestweg is ;
b) de gemeente, wanneer de openbare weg waarop de bouwplaats betrekking heeft een gemeenteweg is ;
2° Bouwplaats : ieder geïsoleerd werk of elk geheel van werken onder, op of boven de openbare weg die een impact hebben op de leefbaarheid van de openbare weg ;
3° Gecoördineerde bouwplaats : een bouwplaats die meerdere verzoekers heeft, en in het kader waarvan de verschil-lende administratieve en technische taken van elk van deze verzoeker gecoördineerd worden ;
4° Terrein : de oppervlakte van de openbare weg, voorgesteld door een convexe polygoon, die de werkzone en de ruimtes omvat waarvan de leefbaarheid aangetast wordt of moet worden wegens de indirecte behoeftes van de uitvoering van de bouwplaats omgeeft, hierbij inbegrepen :
- de los- en laadzones voor materialen en bouwplaatsmaterialen ;
- de parkeerplaatsen voor toestellen en voertuigen voor de bouwplaats ;
- wanneer de bouwplaats wordt uitgevoerd onder of boven de openbare weg, de orthogonaal op de oppervlakte van de openbare weg geprojecteerde zones ;
5° Regering : de Brusselse Hoofdstedelijke Regering ;
6° Verzoeker : elke persoon die de intentie heeft om een bouwplaats uit te voeren, uitvoert of heeft uitgevoerd of voor wiens rekening een bouwplaats zal worden, wordt of werd uitgevoerd ;
7° Gecoördineerde verzoeker : de verzoeker die deelneemt aan een coördinatieprocedure ;
8° Institutionele verzoeker : een van de volgende personen :
a) de verzoekers die afhangen van een federale, gewestelijke, gemeenschaps-, provinciale of gemeentelijke administratie ;
b) de politiezones ;
c) de MIVB ;
d) Vivaqua ;
e) de Haven van Brussel ;
f) Leefmilieu Brussel-BIM ;
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-5d800fe704f720602f9ff44a (cited by lk-79b1bf21-9cd3-4b0c-aeef-7c8617f7f6b8, lk-7b86797a-f34e-4dd6-aaa2-eb30c69abd32, lk-f1e1ecf9-da63-415c-a7d6-6ce9dcb04ded)

```text
g) Beliris ;
h) de naamloze vennootschap van publiek recht Infrabel ;
i) de naamloze vennootschap van publiek recht Citeo ;
j) de verzoekers waarvoor een wetgeving of sectorale reglementering het recht erkent om werken op de openbare weg uit te voeren ;
9° Installaties :
a) de kabels, wachtleidingen, bovengrondse kabels of kabelkanalen, hierbij inbegrepen de verwante uitrustingen en bouwwerken ervan ;
b) de basisstations, steunen, antennes en telefoon- en semafoonantennesites, in de betekenis van de wet van 13 juni 2005 betreffende de elektronische communicatie ;
10° Werkdag : elke dag met uitzondering van zaterdagen, zondagen en wettelijke feestdagen ;
11° Uitvoeringsperiode : de periode van het jaar tijdens welke de bouwplaats wordt uitgevoerd, bepaald in uur, dag, week, halve maand, maand of trimester ;
12° Omwonende : iedere persoon die, voor private of professionele doeleinden, een gebouw of een gedeelte van een gebouw bezet langs het gedeelte van de openbare weg dat het voorwerp is van de bouwplaats ;
13° Informaticasysteem : het informaticasysteem dat door artikel 9 van de huidige ordonnantie wordt ingesteld ;
14° Dringende noodzakelijkheid : situatie waarin er
a) een risico bestaat op aantasting :
- hetzij van de integriteit van de personen ;
- hetzij van de integriteit van de goederen wanneer een imminent risico inzake de stabiliteit, hygiënische toestand of veiligheid ervan wordt bevestigd door een hulpdienst, een erkende deskundige of de wegbestuurder ;
- hetzij van de continuïteit van één van de overheidsdiensten waarvoor een recht van gebruik van de openbare weg erkend wordt door artikel 89 van de huidige ordonnantie of door een andere wettelijke bepaling ;
- hetzij van de continuïteit van de hulpdiensten ;
- hetzij van het milieu, op voorwaarde dat de dringende interventie toelaat het geconstateerde risico of de aanzienlijke verergering van de reeds gepleegde inbreuk te verhinderen ;
b) een bouwplaats moet onverwijld en zonder onderbreking uitgevoerd worden. Wordt niet als een onderbreking beschouwd, het feit om de rijweg definitief opnieuw te plaveien binnen de vijf dagen die volgen op het einde van de interventie waarvoor het noodzakelijk was om de openbare weg open te maken, op voorwaarde dat, in de tussentijd, de werkzone voorlopig opnieuw in orde gemaakt is om de leefbaarheid van de openbare weg te verzekeren ;
15° Actieve gebruikers : de voetgangers, de personen met beperkte mobiliteit, de fietsers en de gebruikers van een voertuig om zich te verplaatsen, in de zin van artikel 2.15.2 van de wegcode ;
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-63bd9d1523fbc46c063470d3 (cited by lk-79b1bf21-9cd3-4b0c-aeef-7c8617f7f6b8, lk-7b86797a-f34e-4dd6-aaa2-eb30c69abd32, lk-f1e1ecf9-da63-415c-a7d6-6ce9dcb04ded)

```text
16° Leefbaarheid van de openbare weg : de geschiktheid van de openbare weg om alle functies voor de weggebruikers te verzekeren ;
17° Openbare weg : de openbare verkeersweg te land en de aanhorigheden en bovengrondse en ondergrondse ruimtes ;
18° Werkzone : de oppervlakte van de openbare weg, voorgesteld door een convexe polygoon, waarvan de leefbaarheid aangetast wordt of moet worden wegens de directe behoeftes van de uitvoering van de bouwplaats.
TITEL 2. - Algemene beginselen
Onafhankelijkheid
```

### brussels-roadworks-decree-2019-gazette-annexes p-56cde1a44a0e46a953e0e810 (context by lk-79b1bf21-9cd3-4b0c-aeef-7c8617f7f6b8, lk-7b86797a-f34e-4dd6-aaa2-eb30c69abd32)

```text
Art. 24. Dispense de conditions particulières d’exécution Art. 24. Vrijstelling van bijzondere uitvoeringsvoorwaarden
```

### brussels-roadworks-decree-2019-gazette-annexes p-1f81ca26f26bda523c36c6ce (cited by lk-79b1bf21-9cd3-4b0c-aeef-7c8617f7f6b8, lk-7b86797a-f34e-4dd6-aaa2-eb30c69abd32, lk-88e51222-7368-47d5-a509-bd63ffcefe8b)

```text
§ 1er. Sous réserve de l’alinéa 2, sont dispensés de conditions § 1er. Onder voorbehoud van lid 2 zijn bouwplaatsen die aan de
particulières d’exécution les chantiers qui répondent aux conditions volgende voorwaarden voldoen vrijgesteld van bijzondere uitvoerings-
suivantes : voorwaarden:
1° Présenter une emprise située entièrement en dehors de la chaussée 1° Een terrein hebben dat volledig naast de rijbaan en het fietspad is
et de la piste cyclable et couvrir une zone de travail de maximum 50 m_; gelegen met een werkzone van max. 50 m_;
2° Etre exécuté en vingt-quatre heures maximum; 2° Worden uitgevoerd binnen max. vierentwintig uur;
3° Assurer le repavage ou, plus généralement, remettre le revêtement 3° Zorgen voor de heraanleg of, meer in het algemeen, het terug in de
dans son état préalable au chantier, dans les cinq jours ouvrables de la staat van voor de bouwplaats brengen van de bestrating, binnen de vijf
fin des travaux ayant nécessité la réalisation du chantier, à la condition werkdagen van het einde van de werken voor de uitvoering van de
que, dans l’intervalle, la zone concernée soit franchissable. bouwplaats op voorwaarde dat, binnen dit interval, de desbetreffende
zone kan worden doorkruist.
Cette dispense n’est accordée à un même impétrant, au même Deze vrijstelling wordt slechts voor drie verklaringen per trimester
endroit, que pour trois déclarations par trimestre. aan dezelfde verzoeker op dezelfde plaats verleend.
```

### brussels-roadworks-decree-2019-gazette-annexes p-5559f915ee645ed02f63b79c (cited by lk-79b1bf21-9cd3-4b0c-aeef-7c8617f7f6b8, lk-7b86797a-f34e-4dd6-aaa2-eb30c69abd32, lk-88e51222-7368-47d5-a509-bd63ffcefe8b)

```text
§ 2. Sont dispensées de conditions particulières d’exécution les § 2. De in artikel 10, §2, bedoelde specifieke interventies zijn
interventions ponctuelles visées à l’article 10, § 2, dans les conditions vrijgesteld van bijzondere uitvoeringsvoorwaarden, onder de voorwaar-
prévues par cette disposition. den zoals bepaald in dit artikel.
LIVRE III. — EXÉCUTION D’UN CHANTIER BOEK III. — UITVOERING VAN EEN BOUWPLAATS
er
TITRE 1 . — DISPOSITIONS GÉNÉRALES TITEL 1. — Algemene bepalingen
```

### brussels-roadworks-decree-2019-gazette-annexes p-29de35a79bb893bb79193cb3 (context by lk-7b86797a-f34e-4dd6-aaa2-eb30c69abd32, lk-88e51222-7368-47d5-a509-bd63ffcefe8b)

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

### brussels-road-works-implementing-decree-2019-04-04 p-cefe9d6c4cc1271f2fb9b163 (context by lk-88e51222-7368-47d5-a509-bd63ffcefe8b)

```text
Art. 9. Redevance
§ 1er. Le montant de la redevance visée à l'article 10 de l'ordonnance est fixé par le Ministre en charge de la Mobilité et couvre les coûts annuels suivants :
1° Les frais liés à l'hébergement et à l'infrastructure d'Osiris ainsi qu'au service de management qui en découle;
2° Les frais liés à la maintenance, aux modifications mineures ou demandées par le Conseil des Gestionnaires de Réseaux de Bruxelles et aux développements liés à ces modifications;
3° Les frais liés à l'accompagnement fonctionnel dans le cadre de la gestion d'Osiris.
§ 2. La redevance est établie et calculée de la manière suivante :
1° Un montant correspondant à 30 % du décompte réel est payé chaque année par les impétrants institutionnels et est destiné à couvrir la mise à leur disposition du système informatique et le droit d'usage de celle-ci, indépendamment du nombre de chantiers qu'ils effectuent;
2° Un montant correspondant à 70 % du décompte réel est payé chaque année par les impétrants institutionnels au prorata de leur utilisation active du système informatique. Ce montant est réparti entre eux en fonction du nombre de participations à une coordination.
§ 3. Dans la mesure où le décompte réel ne peut être établi par la Région qu'à la fin d'une année d'utilisation, la redevance est payée, pour chaque année d'utilisation, en deux tranches selon les modalités suivantes :
1° Lors de la première année d'utilisation, il est fait application d'un montant de redevance correspondant aux coûts estimés;
La première tranche correspond à 30 % de ce montant et est divisée par le nombre d'impétrants institutionnels, de sorte que chacun en paie une part égale; cette tranche est payée en début d'année d'utilisation;
La deuxième tranche correspond à 70 % de ce montant et est payée par les impétrants institutionnels au prorata de leur utilisation effective d'Osiris;
2° Lors de la deuxième année d'utilisation, le montant estimé de la redevance est établi sur la base du décompte réel de la première année d'utilisation ;
La première tranche versée en début d'année d'utilisation correspond à 30 % de ce montant et est divisée par le nombre d'impétrants institutionnels; un mécanisme correcteur lui est appliqué, de sorte que le montant effectivement payé lors de la première année d'utilisation corresponde au coût du service rendu pour chaque impétrant institutionnel;
La part de la première tranche due par chaque impétrant institutionnel est réduite ou augmentée de manière à faire correspondre les tranches payées lors de la première année d'utilisation, d'une part, au décompte réel établi en fin de première année pour la première tranche et, d'autre part, au décompte réel établi en fin de première année ainsi qu'au prorata de l'utilisation active d'Osiris pour l'autre tranche; si le montant perçu par la Région pour l'un des impétrants institutionnels excède le montant réellement dû par celui-ci pour la première année d'utilisation et si ce montant excède celui de la première tranche, le montant perçu en trop est défalqué des tranches suivantes jusqu'à extinction;
La tranche suivante correspond à 70 % de ce montant estimé et sont payées par les impétrants institutionnels au prorata de leur utilisation effective d'Osiris; cette tranche est payée à la fin de l'année;
3° Pour chaque année d'utilisation ultérieure, le montant estimé de la redevance est établi sur la base du décompte réel de l'année précédente; les deux tranches sont calculées conformément au 2°, alinéas 2 à 4, le même mécanisme correcteur étant appliqué chaque année à la première tranche.
§ 4. Les impétrants institutionnels payent la redevance, sur le compte bancaire qui leur est indiqué, dans les 30 jours de la réception de la lettre recommandée par laquelle la Région les y invite.
LIVRE II. - OBLIGATIONS PREALABLES A L'EXECUTION D'UN CHANTIER
TITRE 1er. - DISPOSITIONS GENERALES
```

### brussels-road-works-implementing-decree-2019-04-04 p-baf1bb067ede9ae91a286b66 (cited by lk-88e51222-7368-47d5-a509-bd63ffcefe8b)

```text
Art. 10. Dispense d'autorisation de chantier
§ 1er. Sont dispensés d'autorisation de chantier les chantiers qui répondent à toutes les conditions suivantes :
1° Présenter une emprise de 300 m2 maximum et entièrement située en dehors de la chaussée et de la piste cyclable;
2° Respecter les exigences énoncées à l'article 38, § 1er, alinéa 1er, et § 2;
3° Si la circulation des usagers actifs doit être ponctuellement interrompue, prévoir au moins deux signaleurs en charge de signaler et de faire respecter ces interruptions;
4° Ne pas affecter les arrêts des lignes de transports en commun;
5° Durer au maximum :
a. pour les travaux hors sol : 60 jours ouvrables;
b. pour les travaux en sous-sol : 30 jours ouvrables;
6° Maintenir :
a. les accès existants aux propriétés riveraines;
b. le fonctionnement des dispositifs de régulation de la circulation;
7° Assurer le repavage ou, plus généralement, remettre le revêtement dans son état préalable au chantier, dans les cinq jours ouvrables de la fin des travaux ayant nécessité la réalisation du chantier à la condition que, dans l'intervalle, la viabilité de la zone concernée soit provisoirement rétablie;
8° Présenter une emprise dans laquelle, au plus tard dix jours ouvrables avant le démarrage prévu pour le chantier visé au présent paragraphe, il n'y a pas déjà un autre chantier qui, pour la même période d'exécution, fait l'objet d'une coordination en cours, d'une demande d'autorisation ou d'une déclaration introduite, ou d'une autorisation délivrée;
9° Ne pas avoir déjà bénéficié de la dispense d'autorisation.
§ 2. Sont dispensées d'autorisation de chantier les interventions ponctuelles suivantes, à condition d'être effectuées en dehors des heures de pointe, de maintenir le nombre de bandes de circulation et de ne pas interrompre la circulation :
Les chantiers suivants effectués par la Direction Régie des Routes de Bruxelles Mobilité et par les services équivalents des communes et de la STIB :
a) Sécurisation de l'espace public durant maximum 1 jour ouvrable;
b) Réparation durant maximum 1 jour ouvrable et couvrant une zone de travail de maximum 1 m2;
c) Viabilisation hivernale de la voirie;
```

### brussels-road-works-implementing-decree-2019-04-04 p-85751883cfbf07f6cb100a2b (cited by lk-88e51222-7368-47d5-a509-bd63ffcefe8b)

```text
Le placement d'éléments de comptage lorsqu'ils nécessitent au maximum 10 minutes d'intervention.
TITRE 2. - L'HYPER-COORDINATION
```

### brussels-road-works-implementing-decree-2019-04-04 p-c2c7c6d438dde9823e62a16c (context by lk-88e51222-7368-47d5-a509-bd63ffcefe8b)

```text
Art. 11. Contenu du document de planification
§ 1er. Le document de planification des impétrants institutionnels visés à l'article 2, 8°, d) à j), de l'ordonnance contient les informations générales et synthétiques suivantes, à l'échelle de la Région :
1° La localisation cartographique, les caractéristiques et l'état de tous les réseaux existants exploités;
2° Les scénarios d'adaptation de ces réseaux;
3° Le planning concret élaboré pour la gestion, l'entretien et la rénovation des réseaux exploités.
§ 2. Le document de planification de tous les impétrants institutionnels contient les informations suivantes, pour chaque chantier planifié.
1° La nature du chantier;
2° Les limites de l'emprise et de la zone de travail envisagées pour le chantier;
3° La période d'exécution envisagée;
4° La durée estimée du chantier;
5° Le critère de fiabilité.
§ 3. Le document de planification peut en outre fournir les informations suivantes :
1° Le phasage envisagé;
2° Les déviations envisagées pour chaque type d'usager de la voirie et, le cas échéant, pour chaque phase envisagée, et une analyse de la sécurité routière de ces déviations.
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-ad691df782519bd32e1d00b8 (context by lk-ca781ef3-b1a4-4c4e-b716-33dfdb0b8300)

```text
Art. 46. Doet er zich een probleem van leefbaarheid van de openbare weg voor, als gevolg van de uitvoering van de vergunde bouwplaats of van een nabij gelegen bouwplaats die een impact blijkt te hebben op de toegelaten bouwplaats :
1° dan mag de bestuurder een procedure starten tot wijziging van de uitvoeringsvergunning van bouwplaats ;
2° wanneer de uitvoeringsvergunning voorafgaandelijk om advies aan de Commissie werd voorgelegd, mag zij zelf het initiatief nemen om de wijziging van deze vergunning voor te stellen.
De afdeling 1, de subafdelingen 2 en 3 evenals de afdelingen 2 en 3 van hoofdstuk 1 zijn toepasselijk op deze wijzigingsprocedure.
HOOFDSTUK 3. - De uitvoeringsverklaring
Principes
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-54591f88ea5c27f95dc9aee6 (cited by lk-ca781ef3-b1a4-4c4e-b716-33dfdb0b8300, lk-ddd137ce-f389-458b-ab45-b6dae11e9bfa)

```text
Art. 47. De bouwplaatsen die vrijgesteld zijn van uitvoeringsvergunning met toepassing van artikel 11, § 2, moeten het voorwerp zijn van een uitvoeringsverklaring die bestemd is voor elke bestuurder die bevoegd is voor een weg be-trokken bij het terrein van de bouwplaats.
De Regering bepaalt de inhoud van de uitvoeringsvergunning die ten minste de volgende elementen moet bevatten :
- de begin- en einddatum van de bouwplaatsperiode en de duur van de bouwplaats ;
- de werkzone.
Bijzondere uitvoeringsvoorwaarden
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-2cec99e5b92639e48b193f36 (cited by lk-ca781ef3-b1a4-4c4e-b716-33dfdb0b8300, lk-ddd137ce-f389-458b-ab45-b6dae11e9bfa)

```text
Art. 48. § 1. Behalve in de gevallen bedoeld in § 2, kan de bevoegde bestuurder bijzondere uitvoeringsvoorwaarden opleggen voor de bouwplaats die het voorwerp is van een uitvoeringsverklaring. Deze voorwaarden houden uitsluitend verband met de leefbaarheid van de openbare weg.
§ 2. De Regering mag de bouwplaatsen van geringe omvang of die waarvoor het opleggen van dergelijke voorwaarden niet relevant is vrijstellen van bijzondere uitvoeringsvoorwaarden.
Termijnen om een verklaring in te dienen
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-ab607145f308f01766a85681 (cited by lk-ca781ef3-b1a4-4c4e-b716-33dfdb0b8300, lk-ddd137ce-f389-458b-ab45-b6dae11e9bfa)

```text
Art. 49. De aanvrager dient de uitvoeringsverklaring in binnen de hierna bepaalde termijn :
1° bij spoedeisendheid : ten laatste de eerste werkdag die volgt op het begin van de bouwplaats ;
2° voor de bouwplaatsen vrijgesteld van bijzondere uitvoeringsvoorwaarden : uiterlijk de dag waarop de bouwplaats van start gaat ;
3° in de overige gevallen : uiterlijk tien werkdagen vóór de start van de bouwplaats.
Gewone procedure
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-ff20c5ac6ad70f6daebdb5d8 (cited by lk-ca781ef3-b1a4-4c4e-b716-33dfdb0b8300, lk-ddd137ce-f389-458b-ab45-b6dae11e9bfa)

```text
Art. 50. § 1. Behalve in het kader van de spoedprocedure en vereenvoudigde procedure zoals respectievelijk bedoeld in de artikelen 51 en 52, geeft de betrokken bestuurder de aangever binnen zeven werkdagen vanaf de indiening van de uitvoeringsverklaring kennis van het feit dat hij akte neemt van zijn uitvoeringsverklaring en deelt hij desgevallend de bijzondere uitvoeringsvoorwaarden mee die hij oplegt.
§ 2. De bestuurder mag het gebruik van de procedure van uitvoeringsverklaring betwisten indien hij meent dat er voor de beschreven bouwplaats een uitvoeringsvergunning vereist is.
In dit geval, maakt de bestuurder de zaak binnen de termijn zoals bedoeld in § 1 aanhangig bij het Arbitragecomité en brengt hij tegelijk de aangever op de hoogte.
Het Arbitragecomité wordt samengesteld op basis van dezelfde principes als die welke toepasselijk zijn voor de samenstelling van het Verzoeningscomité.
Binnen twintig werkdagen na de aanhangigmaking, hoort het Arbitragecomité de verzoeker en de bestuurder en beslist het of er voor de betrokken bouwplaats al dan niet een uitvoeringsvergunning vereist is. Is dit niet het geval, dan neemt het Arbitragecomité akte van de uitvoeringsverklaring en deelt het desgevallend mee welke bijzondere uitvoeringsvoorwaarden het oplegt.
§ 3. Neemt de bestuurder de termijn niet in acht zoals bedoeld in § 1, dan mag de aangever de bouwplaats opstarten overeenkomstig de informatie die hij in zijn aangifte verstrekt.
Spoedprocedure
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-2685dba3ebb3079dbf1ff40a (context by lk-ca781ef3-b1a4-4c4e-b716-33dfdb0b8300, lk-f1e1ecf9-da63-415c-a7d6-6ce9dcb04ded)

```text
Art. 10. § 1. De terbeschikkingstelling van het informaticasysteem geeft recht op de inning, ten bate van het Gewest, van een jaarlijkse variabele heffing, ten laste van de institutionele verzoekers.
Zijn vrijgesteld van deze heffing, de verzoekers waarvan het budget deel uitmaakt van het budget van het Brussels Hoofdstedelijk Gewest of van het budget van een van de gemeenten van het Gewest.
§ 2. De heffing dient om de jaarlijkse kosten te dekken in verband met :
1° het onderhoud ;
2° kleine wijzigingen ;
3° het technisch beheer ;
4° de bijstand ;
5° de beveiliging.
De Regering legt het bedrag van de heffing en de modaliteiten vast. Ze bepaalt ook de betalingswijze en -termijn.
BOEK II. - VERPLICHTINGEN VOORAFGAAND AAN DE UITVOERING VAN EEN BOUWPLAATS
TITEL 1. - Algemene bepalingen
Principe
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-4b39e28126627cbeb5b30fe7 (cited by lk-ca781ef3-b1a4-4c4e-b716-33dfdb0b8300, lk-f1e1ecf9-da63-415c-a7d6-6ce9dcb04ded)

```text
Art. 11. § 1. Behoudens in de in § 2 bedoelde hypothesen, mag niemand een bouwplaats uitvoeren zonder uitvoeringsvergunning.
§ 2. Een uitvoeringsvergunning is niet vereist :
1° in geval van dringende noodzakelijkheid die naar behoren is gemotiveerd in de uitvoeringsaangifte van de bouwplaats bedoeld in Titel 5, hoofdstuk 3 ;
2° voor de bouwplaatsen die de Regering heeft vrijgesteld van deze verplichting omwille van hun minieme belang of het gebrek aan relevantie van deze vereiste voor de betrokken bouwplaats.
§ 3. De beheerders van kabels, buizen en leidingen, in de zin van de ordonnantie van 26 juli 2013 betreffende de toegang tot en de uitwisseling van informatie over de ondergrondse kabels, buizen en leidingen, contacteren elkaar vóór elke uitvoering van werken teneinde na te gaan of, in de voor de werken geplande zone, de toegang tot de fysieke aanwezige infrastructuur, volgens nadere door de beheerder in kwestie vastgestelde billijke en redelijke re-gels en voorwaarden, met inbegrip van de hoogte van de prijs, technisch mogelijk of pertinent is en economisch redelijk.
Elke weigering van toegang is gebaseerd op objectieve, transparante en proportionele criteria, zoals inzonderheid de technische capaciteit van de infrastructuur in kwestie, de beschikbare ruimte, overwegingen inzake veiligheid en volksgezondheid, de integriteit en de veiligheid van het netwerk, het gevaar voor ernstige interferenties.
Elke beheerder van kabels, buizen en leidingen kan het orgaan voor de geschillenregeling, opgericht bij het samenwerkingsakkoord tussen de federale Staat, de Gemeenschappen en Gewesten in het kader van de omzetting van de richtlijn 2014/61/EU, inschakelen.
Onder fysieke infrastructuur in de zin van het eerste lid, wordt verstaan : elk onderdeel van een netwerk dat bestemd is voor andere onderdelen van een netwerk zonder zelf een actief onderdeel van dat netwerk te worden, zoals buizen, masten, sleuven, putten voor het trekken van kabels, kijkkamers, mangaten, kasten, gebouwen of toegangen tot gebouwen, installaties verbonden met antennes, torens en palen.
TITEL 2. - De hypercoördinatie
Planningsverplichting
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-d2e208f2c7bdf76ec888fb17 (context by lk-ca781ef3-b1a4-4c4e-b716-33dfdb0b8300, lk-f1e1ecf9-da63-415c-a7d6-6ce9dcb04ded)

```text
Art. 12. § 1. Onder voorbehoud van § 2, kondigen de institutionele verzoekers hun prioritaire doelstellingen aan in het kader van een vijfjarenplanning.
§ 2. De planningsverplichting heeft geen betrekking op de bouwplaatsen van de institutionele verzoekers voor activiteiten die deze verzoekers uitoefenen in een sector met vrije concurrentie, of activiteiten die onder de nationale defensie of de binnenlandse veiligheid vallen.
De Regering mag andere bouwplaatsen van institutionele verzoekers vrijstellen van de planningsverplichting omwille van hun miniem belang of omwille van het gebrek aan relevantie van deze vereiste voor de betrokken bouwplaats.
Planningsperiode
```

### brussels-road-works-implementing-decree-2019-04-04 p-f95eff0632513e6ed8b22875 (context by lk-ca781ef3-b1a4-4c4e-b716-33dfdb0b8300)

```text
Art. 22. Contenu
Sous réserve de la possibilité de dérogation prévue à l'article 3, l'autorisation d'exécution de chantier impose le respect des obligations listées aux annexes 3 et 4 et prévoit, le cas échéant :
1° Si le chantier nécessite un charroi important : le (ou les) itinéraire(s) de desserte imposé(s);
2° Si l'emprise du chantier nécessite d'empiéter sur un emplacement de stationnement réservé à une catégorie de véhicules, ou sur un arrêt d'une ligne de transports en commun, ou sur un emplacement ou une installation (rampe, accès aux édicules des transports en commun...) destiné(e) aux PMR : la localisation de l'emplacement, de l'arrêt ou de l'installation de substitution temporaire éventuellement imposé(e);
3° Si l'administrateur fait droit à la demande de l'impétrant de pouvoir effectuer des opérations de chargement/déchargement ponctuelles en dehors de l'emprise du chantier : une motivation expresse de cette décision;
4° L'obligation de désigner un médiateur chargé de :
a) Recueillir les doléances des riverains concernant leur information et la gestion du chantier;
b) Transmettre ces doléances - s'il les juge fondées - à l'impétrant, accompagnées d'un rapport formulant ses recommandations.
5° L'interdiction de recourir à la technique des tranchées ouvertes continues et/ou à toute autre technique dont l'administrateur estimerait les incidences disproportionnées;
6° L'exécution par l'administrateur, aux frais de l'impétrant, de parties des travaux telles que l'ouverture de la voirie, la préparation de la tranchée, la réparation et/ou la réfection de la voirie.
CHAPITRE 3. - La déclaration d'exécution de chantier
```

### brussels-road-works-implementing-decree-2019-04-04 p-dd8a89de1a2e778e114add9f (context by lk-ca781ef3-b1a4-4c4e-b716-33dfdb0b8300, lk-ddd137ce-f389-458b-ab45-b6dae11e9bfa, lk-e94d35d1-4855-4613-814b-cecb678e494b, lk-ff6b0fe2-5536-42bb-829e-e66b9778228b)

```text
Art. 48. Disposition transitoire
Les dossiers de demande d'autorisation d'exécution de chantier qui ont fait l'objet d'un accusé de réception de dossier complet conformément à l'article 36 de l'ordonnance du 3 juillet 2008 relative aux chantiers en voirie sont instruits conformément aux dispositions de l'arrêté du Gouvernement de la Région de Bruxelles-Capitale du 30 janvier 2014 relatif à la coordination des chantiers en voirie exécutant le Livre II, Titre 4, CHAPITRE 1er et CHAPITRE 2, section 1re et section 2 de cette ordonnance. Pour le surplus, les dispositions du présent arrêté leur sont applicables.
```

### brussels-road-works-implementing-decree-2019-04-04 p-3545b53a685f09a3a77e9b16 (cited by lk-ca781ef3-b1a4-4c4e-b716-33dfdb0b8300, lk-ddd137ce-f389-458b-ab45-b6dae11e9bfa, lk-e94d35d1-4855-4613-814b-cecb678e494b, lk-ff6b0fe2-5536-42bb-829e-e66b9778228b)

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

### brussels-road-works-implementing-decree-2019-04-04 p-3a510a8eda572446286a27ed (context by lk-ca781ef3-b1a4-4c4e-b716-33dfdb0b8300, lk-ddd137ce-f389-458b-ab45-b6dae11e9bfa, lk-e94d35d1-4855-4613-814b-cecb678e494b, lk-ff6b0fe2-5536-42bb-829e-e66b9778228b)

```text
Art. 50. Le Ministre ayant la Mobilité dans ses attributions est chargé de l'exécution du présent arrêté.
ANNEXES.
Art. N.
(Image non reprise pour des raisons techniques, voir M.B. du 29-04-2019, p. 41263)
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-8316f83e0704611da62bc454 (context by lk-cf434c02-6499-45eb-a250-046101bf72c4, lk-dec57884-3c9f-4f5f-bf25-5470d0cff9fd, lk-e94d35d1-4855-4613-814b-cecb678e494b)

```text
Art. 80. § 1. Onverminderd de bevoegdheden van de politiediensten, stelt de Regering de ambtenaren en gewestelijke personeelsleden aan die bevoegd zijn om toezicht te houden op de uitvoering van onderhavige ordonnantie. Het college van burgemeester en schepenen doet hetzelfde met de gemeentelijke ambtenaren en personeelsleden.
De ambtenaren en personeelsleden waarvan sprake in het eerste lid, hebben de hoedanigheid van agenten of officieren van de gerechtelijke politie en dienen een eed af te leggen, conform de van kracht zijnde wetten en verordeningen.
§ 2. De ambtenaren en personeelsleden bedoeld in § 1 kunnen, in de uitoefening van hun opdracht :
1° op ieder uur van de dag en de nacht, het terrein betreden, op voorwaarde dat het geen woonplaats is in de betekenis van artikel 15 van de Grondwet ;
2° de politiediensten oproepen om hen bij te staan ;
3° zich laten vergezellen door experten ;
4° overgaan tot ieder onderzoek, iedere controle, iedere ondervraging en alle informatie verzamelen, en meer in het bijzonder :
a) iedere persoon ondervragen ;
b) ieder document of ieder stuk opsporen, raadplegen of opvragen zonder verplaatsing ;
c) foto's of andere kopieën nemen van de gevraagde documenten, of ze meenemen tegen ontvangstbewijs.
§ 3. In geval van overtreding op deze ordonnantie, kunnen de politiediensten en de ambtenaren en personeelsleden bedoeld in § 1 :
1° een verwittiging geven aan de overtreder en een termijn vastleggen, bedoeld om hem de tijd te geven de vastgestelde overtreding te beëindigen ; indien de verwittiging mondeling wordt gegeven, moeten zij deze, binnen vijf dagen, bevestigen bij aangetekende zending of tegen ontvangstbewijs ;
2° een rechtsgeldig proces-verbaal opstellen tot het tegendeel is bewezen ; dit proces-verbaal wordt aan de overtreder bezorgd, op straffe van nietigheid, bij aangetekende zending of tegen ontvangstbewijs en dit binnen tien werkdagen volgend op de dag waarop het werd opgesteld of op de vervaldag van de in 1° bedoelde termijn.
§ 4. De politiediensten, de ambtenaar of het personeelslid bedoeld in § 1 voert/voeren in het computersysteem de waarschuwingen in die worden bedoeld in § 3, 1°, alsook de processen-verbaal bedoeld in § 3, 2°.
Het computersysteem verwittigt de bestuurder en de Commissie van deze gegevensinvoer en van het feit dat zij toegang hebben tot het ingevoerde document.
Overtredingen en sancties
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-e0c237156d1c4842af08d0c8 (cited by lk-cf434c02-6499-45eb-a250-046101bf72c4, lk-dec57884-3c9f-4f5f-bf25-5470d0cff9fd, lk-e94d35d1-4855-4613-814b-cecb678e494b)

```text
Art. 81. § 1. Is beboetbaar met een administratieve boete van 250 euro tot 25.000 euro :
1° eenieder die :
a) een bouwplaats opstart zonder uitvoeringsvergunning ;
b) op welke wijze ook, de voorschriften van artikel 68, eerste en tweede lid, alsook de bevelen van de bestuurder bedoeld in de artikelen 51, 63, § 2, en 68, negeert ;
2° de institutionele verzoeker die een gecoördineerde bouwplaats start op een plaats waar een verbod op gecoördineerde bouwplaatsuitvoering van kracht is, zoals bedoeld in artikel 67, § 1.
§ 2. Is beboetbaar met een administratieve boete van 100 euro tot 18.750 euro, eenieder die :
1° een bouwplaats vrijgesteld van uitvoeringsvergunning opstart, zonder de verklaring van uitvoering van de bouwplaats te hebben bezorgd zoals bedoeld in artikel 47 ;
2° een bouwplaats vrijgesteld van uitvoeringsvergunning opstart, zonder de aangiftetermijn te hebben gerespecteerd zoals bedoeld in artikel 49 ;
3° op welke wijze dan ook de voorschriften negeert die bedoeld zijn in artikel 63, § 1, of elk ander voorschrift dat deel uitmaakt van een uitvoeringsvergunning of van bijzondere uitvoeringsvoorwaarden ;
4° op welke wijze dan ook de werfuren negeert die bedoeld zijn in artikel 64, § 1 ;
5° zich niet houdt aan de voorschriften als bedoeld in artikel 65, § 1.
§ 3. Is beboetbaar met een administratieve boete van 100 euro tot 12.500 euro, eenieder die :
1° een bouwplaats opstart zonder de weggebruikers en omwonenden op de hoogte te hebben gebracht in overeenstemming met artikel 57 ;
2° een bouwplaats gedekt door een uitvoeringsvergunning opstart, zonder evenwel het bericht van de opstarting van de bouwplaats te hebben ingediend conform artikel 56 ;
3° afziet van de uitvoering van een bouwplaats die wordt gedekt door een uitvoeringsvergunning, zonder evenwel de kennisgeving van verzaking van de bouwplaats te hebben ingediend conform artikel 56 ;
4° de realtime informatieverplichtingen niet naleeft zoals wordt bepaald door artikel 59 ;
5° zijn informatieverplichtingen verzaakt die hem ten deel vallen krachtens onderhavige ordonnantie en wel op een dusdanige wijze dat de maatschappijen voor openbaar vervoer, het Gewestelijk Agentschap voor Netheid en/of de Dienst voor Brandbestrijding en Dringende Medische Hulp hun verplaatsingen moeten reorganiseren aan of in de omgeving van het terrein van de betrokken bouwplaats.
§ 4. Is beboetbaar met een administratieve boete van 100 euro tot 6.250 euro, hij die een bouwplaats uitvoert zonder de kopie van de uitvoeringsvergunning of de bouwplaatsaangifte te kunnen voorleggen, in voorkomend geval aangevuld met de bijzondere opgelegde uitvoeringsvoorwaarden, alsook het bericht van de opstart van de bouwplaats conform artikel 61.
§ 5. Is beboetbaar met een administratieve boete waarvan het bedrag gelijk is aan het dubbele van het bedrag van de bankwaarborg, eenieder die een bouwplaats start, zonder de bankwaarborg te hebben gesteld zoals bepaald door artikel 58.
§ 6. In geval van een combinatie van meerdere in §§ 1 tot 4 bedoelde overtredingen, worden de bedragen van de administratieve boetes samengeteld, zonder dat ze echter het bedrag van 50.000 euro mogen overschrijden.
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-824536317db737657474fcad (cited by lk-cf434c02-6499-45eb-a250-046101bf72c4, lk-dec57884-3c9f-4f5f-bf25-5470d0cff9fd, lk-e94d35d1-4855-4613-814b-cecb678e494b)

```text
§ 7. Wanneer een tweede inbreuk wordt gepleegd binnen het jaar dat volgt op een definitieve administratieve veroordeling voor een identieke inbreuk, worden de minimum- en maximumbedragen van de administratieve boetes voorzien in de §§ 1 tot 4 verdubbeld.
Voor elke nieuwe inbreuk die wordt gepleegd binnen het jaar dat volgt op de definitieve administratieve veroordeling uit hoofde van een tweede inbreuk bedoeld in het vorige lid, worden de minimum- en maximumbedragen van de administratieve boeten voorzien in de §§ 1 tot 4 verdrievoudigd.
In geval van een combinatie van meerdere in §§ 1 tot 4 bedoelde overtredingen en van herhaaldelijke overtredingen in de zin van het eerste lid, worden de bedragen van de administratieve boeten samengeteld, zonder dat ze echter het bedrag van 100.000 euro mogen overschrijden.
In geval van een combinatie van meerdere in §§ 1 tot 4 bedoelde overtredingen en van herhaaldelijke overtredingen in de zin van het tweede lid, worden de bedragen van de administratieve boetes samengeteld, zonder dat ze echter het bedrag van 150.000 euro mogen overschrijden.
§ 8. De Regering kan de bedragen voorzien in onderhavig artikel aanpassen aan de evolutie van het indexcijfer der consumptieprijzen.
§ 9. Alle personen die de hoedanigheid hebben van verzoeker op eenzelfde bouwplaats dienen solidair in te staan voor de betaling van de boeten bedoeld in onderhavig artikel.
Procedure
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-ed4bc65e7a2c1fb0498aba35 (context by lk-d4dcefa8-7422-41fd-a975-52dd9dc8dba4)

```text
Art. 74. Er wordt bij het Comité een verzoeningsaanvraag aanhangig gemaakt binnen tien werkdagen die volgen op de betwiste beslissing of op de vervaldag van de termijn binnen welke deze beslissing had moeten worden ingevoerd in het informaticasysteem.
Onderzoek van de verzoeningsaanvraag
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-9ccb05175debab7a4e21ac1b (cited by lk-d4dcefa8-7422-41fd-a975-52dd9dc8dba4)

```text
Art. 75. Na de partijen te hebben opgeroepen om gehoord te worden, houdt het Comité zitting binnen tien dagen volgend op de ontvangst van de aanvraag.
Het Comité kan zich alle inlichtingen en documenten die het nodig acht voor het onderzoek van de verzoeningsaanvraag laten bezorgen en alle getuigen horen.
Het Comité vergadert met gesloten deuren en is verplicht tot geheimhouding ; de informatie die het verzamelt of de vaststellingen die het doet, mogen niet worden doorgegeven aan derden die niets met de verzoeningsaanvraag te maken hebben.
Conclusies van de verzoening
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-d64ea5c1be382591640aaf39 (context by lk-d4dcefa8-7422-41fd-a975-52dd9dc8dba4)

```text
Art. 76. § 1. In geval van verzoening, stelt het Comité een proces-verbaal van overeenkomst op, dat door de partijen en de voorzitter wordt ondertekend.
Wanneer de verzoening leidt tot het afgeven van de uitvoeringsvergunning, wordt het proces-verbaal van overeenkomst gemotiveerd en bevat het de in artikel 42 bedoelde vermeldingen.
§ 2. Bij gebrek aan verzoening, brengt het Comité een met redenen omkleed advies uit binnen vijf werkdagen volgend op de zitting zoals bedoeld in artikel 75.
Het advies herhaalt de argumenten van de partijen.
BOEK VI. - BEROEPEN
Indiening van een beroep
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-48c52cb02a0ad50d49ef815a (context by lk-d4dcefa8-7422-41fd-a975-52dd9dc8dba4, lk-f1e1ecf9-da63-415c-a7d6-6ce9dcb04ded)

```text
Art. 3. De bestuurders delen aan de Commissie de identiteit en de coördinaten mee van de personen belast met hun vertegenwoordiging in het kader van de huidige ordonnantie.
De bestuurders mogen hiervoor geen medewerkers of ambtenaren aanwijzen die voor een gewestelijke of gemeentelijke verzoeker werken.
Berekening van de termijnen
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-bf1e836742e6b8e9d9425bc1 (cited by lk-d4dcefa8-7422-41fd-a975-52dd9dc8dba4)

```text
Art. 4. Bij gebrek aan andersluidende bepaling, worden de door de huidige ordonnantie voorziene termijnen berekend in werkdagen, te rekenen vanaf de validering, in het informaticasysteem, van de betrokken stap in de procedure.
TITEL 3. - De Coördinatiecommissie van de bouwplaatsen
Opdrachten
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-c2d00bf3583fe2d48b68c72c (context by lk-d4dcefa8-7422-41fd-a975-52dd9dc8dba4)

```text
Art. 5. § 1. Er wordt een Coördinatiecommissie van de bouwplaatsen in het leven geroepen, hierna genoemd de Commissie, die als opdracht heeft :
1° om het register van de institutionele verzoekers bij te houden en ter beschikking te stellen van deze personen en van de bestuurders ;
2° om een advies uit te brengen over de aanvragen voor uitvoeringsvergunningen of wijzigingsvergunning in de gevallen beoogd in artikel 32 ;
3° om toe te zien op de invoering, de werking, de update van het informaticasysteem en op de communicatie over het gebruik van deze tool ;
4° om de in Boek V bedoelde verzoening te organiseren via het Verzoeningscomité ;
5° om, op eigen initiatief of op verzoek hetzij van de Regering, hetzij van een gemeente van het Brussels Hoofdstedelijk Gewest :
- een advies uit te brengen over de aanvragen voor uitvoeringsvergunningen of wijzigingsvergunning in de gevallen die niet voorzien zijn in artikel 32 ;
- opmerkingen te formuleren en suggesties of algemene voorstellen te doen met betrekking tot iedere vraag over de bouwplaatsen ;
6° om hypercoördinatiezones voor te stellen en de supervisie over de hypercoördinatieprocedure te verzekeren overeenkomstig Boek II, Titel 2 ;
7° om de aanvragen voor het opheffen van het verbod bedoeld in artikel 67, § 1, te behandelen ;
8° om een jaarverslag over de activiteiten op te stellen ;
9° om de eindejaarsperiode vast te leggen gedurende welke, behalve de uitzonderingen bepaald door de Regering, de bouwplaatsen die onderworpen zijn aan de uitvoeringsvergunning niet mogen beginnen of mogen geschorst worden overeenkomstig de door de Regering bepaalde modaliteiten ;
10° de strategische kruispunten te bepalen waar de aanwezigheid van politie gewenst is om de verkeersvlotheid te waarborgen in geval van een bouwplaats die hinder veroorzaakt, en die informatie door te spelen aan de politiezones in kwestie.
§ 2. De vergaderingen van de Commissie zijn openbaar, behalve als deze bij wijze van uitzondering en op gemotiveerde wijze beslist om met gesloten deuren te werken. Het tijdschema en de agenda van de Commissie worden bekendgemaakt op de website van de Commissie.
De Regering kan de vertrouwelijkheidsregels die de Commissie in de uitoefening van haar opdrachten moet naleven, bepalen.
Samenstelling
```

### brussels-road-works-implementing-decree-2019-04-04 p-c9c14daf0807501e45b8d666 (context by lk-d4dcefa8-7422-41fd-a975-52dd9dc8dba4)

```text
Art. 42. Remboursement
L'administrateur notifie à l'impétrant, par le biais du système informatique, le décompte des frais qu'il a exposés au titre des mesures d'office.
L'impétrant rembourse dans les 30 jours ouvrables à compter de la validation du décompte dans le système informatique.
A défaut, le montant exigé est automatiquement majoré d'un forfait de 15 % destiné à couvrir les frais de recouvrement.
LIVRE IV. - CONCILIATION
```

### brussels-road-works-implementing-decree-2019-04-04 p-858044432f0a2192f1583ca4 (cited by lk-d4dcefa8-7422-41fd-a975-52dd9dc8dba4)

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

### brussels-road-works-implementing-decree-2019-04-04 p-5a2a07d7d8478d7442d84e68 (context by lk-d4dcefa8-7422-41fd-a975-52dd9dc8dba4)

```text
Art. 44. Amendes administratives
Le montant des amendes prévues à l'article 81 de l'ordonnance est indexé suivant la formule suivante :
" [montant de l'amende x IPC indice du mois de l'imposition de l'amende] / IPC indice du mois de publication du présent arrêté au Moniteur belge] ".
LIVRE VI. - DISPOSITIONS FINALES, MODIFICATIVES ET TRANSITOIRES
```

### brussels-roadworks-decree-2019-gazette-annexes p-fa835f8a2b7d16e6e1a3db11 (context by lk-d4dcefa8-7422-41fd-a975-52dd9dc8dba4)

```text
Art. 49. Entrée en vigueur Art. 49. Inwerkingtreding
```

### brussels-roadworks-decree-2019-gazette-annexes p-29abf55df057efdf82a02a94 (cited by lk-d4dcefa8-7422-41fd-a975-52dd9dc8dba4)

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

### brussels-roadworks-decree-2019-gazette-annexes p-0c4d8ab0b61a42375adbc5ae (context by lk-d4dcefa8-7422-41fd-a975-52dd9dc8dba4)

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

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-53e0b300bd5d64efde8a6603 (context by lk-ddd137ce-f389-458b-ab45-b6dae11e9bfa, lk-ff6b0fe2-5536-42bb-829e-e66b9778228b)

```text
Art. 51. Uiterlijk de werkdag die volgt op de indiening van de uitvoeringsverklaring waarin er sprake is van een spoed-procedure, kan de betrokken bestuurder de grond van de ingeroepen spoed betwisten.
In dit geval, beveelt hij de verzoeker de bouwplaats stil te leggen en, zo er redenen zijn die dat rechtvaardigen, het terrein van de bouwplaats en zijn directe omgeving in hun oorspronkelijke staat te herstellen binnen de termijn die hij vaststelt ; bij gebrek daaraan, kan de bestuurder van ambtswege voorzien in de uitvoering van de werken ten laste en op kosten en risico van de verzoeker.
Voor het overige, wordt de procedure voortgezet overeenkomstig de gewone procedure, onder voorbehoud van het feit dat, in geval van toepassing van het tweede lid door de bestuurder, de betrokken verzoeker de zaak aanhangig kan maken bij het Arbitragecomité.
Vereenvoudigde procedure
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-0b37f4f11e61ebaedc4d10b4 (context by lk-dec57884-3c9f-4f5f-bf25-5470d0cff9fd, lk-e94d35d1-4855-4613-814b-cecb678e494b)

```text
Art. 82. § 1. Voor de inning van de administratieve boeten, stelt iedere bestuurder een afgevaardigde aan die geen van de in artikel 80, § 1 bedoelde beambten of ambtenaren mag zijn. Deze afgevaardigde wordt " sanctionerend ambtenaar " genoemd.
§ 2. De sanctionerend ambtenaar beslist, nadat hij de overtreder in staat heeft gesteld om schriftelijk zijn verdedigingsmiddelen voor te stellen binnen vijftien werkdagen na ontvangst van de uitnodiging die aan hem werd gericht, of er een administratieve boete dient opgelegd te worden uit hoofde van de overtreding.
De gemotiveerde beslissing van de sanctionerend ambtenaar bepaalt het bedrag van de administratieve geldboete. Ze wordt aan de overtreder meegedeeld per ter post aangetekende zending, samen met een uitnodiging om de boete te betalen binnen de in artikel 83 bedoelde termijn. De sanctionerend ambtenaar voert zijn beslissing in het computersysteem.
De betaling van de boete beëindigt het optreden van de administratie.
§ 3. De administratieve beslissing die de administratieve boete oplegt, kan niet meer worden genomen vijf jaar na het feit van de overtreding.
De uitnodiging aan de overtreder om de in § 2, eerste lid bedoelde verdedigingsmiddelen voor te stellen binnen de in dat eerste lid bedoelde termijn, onderbreekt het verloop van de verjaring. Deze daad doet een nieuwe termijn ingaan van gelijke duur.
§ 4. De overtreder die de beslissing van de sanctionerend ambtenaar betwist, moet binnen twee maanden na de kennisgeving van de beslissing bij wijze van verzoek een beroep instellen vóór de burgerlijke rechtbank, op straffe van verval. Dat beroep schort de uitvoering van de beslissing op.
Inning
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-6c4b405c4040499ddbc00aee (context by lk-f1e1ecf9-da63-415c-a7d6-6ce9dcb04ded)

```text
Artikel 1. Deze ordonnantie regelt een aangelegenheid als bedoeld in artikel 39 van de Grondwet.
Ze beoogt meer in bijzonderheid de gedeeltelijke omzetting van de Richtlijn 2014/61/EU van het Europees Parlement en de Raad van 15 mei 2014 inzake maatregelen ter verlaging van de kosten van de aanleg van elektronische communicatienetwerken met hoge snelheid.
Definities
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-515b8ca33a641d5dedb66233 (context by lk-f1e1ecf9-da63-415c-a7d6-6ce9dcb04ded)

```text
Art. 35. § 1. De Commissie verleent haar advies binnen dertig werkdagen vanaf de indiening van het voorstel van de bestuurder of vanaf de einddatum van de termijn zoals bedoeld in artikel 33.
Wanneer, bij toepassing van artikel 34, een hoorzitting heeft plaatsgevonden of bijkomende informatie of een advies is ingediend, dan begint de termijn zoals bedoeld in het eerste lid te lopen vanaf de hoorzitting of de indiening van de bijkomende informatie of het advies.
In afwijking van het vorige lid :
- als de hoorzitting niet plaatsvindt op de voorziene datum, dan begint de termijn zoals bedoeld in het eerste lid toch te lopen vanaf de voorziene datum ;
- indien de bijkomende informatie of het advies zoals gevraagd door de Commissie niet wordt ingediend of verzonden binnen twintig werkdagen na de indiening of de verzending van het verzoek van de Commissie, dan begint de termijn zoals bedoeld in het eerste lid te lopen vanaf de einddatum van deze termijn van twintig werkdagen.
§ 2. In geval van overschrijding van de termijn zoals bedoeld in § 1, wordt het advies van de Commissie geacht gunstig te zijn.
Subafdeling 3. - Beslissing van de bestuurder
Afgifte van de beslissing
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-66de411bd26843e83d2078b4 (cited by lk-f1e1ecf9-da63-415c-a7d6-6ce9dcb04ded)

```text
Art. 36. § 1. De bestuurder verleent zijn beslissing :
1° wanneer de aanvraag niet om advies aan de Commissie wordt voorgelegd, binnen dertig werkdagen vanaf het ontvangstbewijs of de einddatum van de termijn zoals bedoeld in artikel 31, § 1 ;
2° wanneer de aanvraag om advies aan de Commissie wordt voorgelegd, binnen twintig werkdagen vanaf de ontvangst van het advies of de einddatum van de termijn zoals bedoeld in artikel 35, § 1.
§ 2. Het gebrek aan beslissing binnen de termijn zoals bepaald in § 1 komt overeen met een weigering van uit-voeringsvergunning.
In afwijking van het eerste lid, voor de dossiers die om advies aan de Commissie worden voorgelegd, bij gebrek aan beslissing binnen de termijn zoals bepaald in § 1, wanneer de Commissie binnen de opgelegde termijn een gunstig advies heeft verleend, geldt dit advies als beslissing.
§ 3. De bestuurder motiveert zijn beslissing gelet op het advies van de Commissie.
§ 4. Zonder afbreuk te doen aan het in artikel 77 bedoelde beroep bij de Regering, kan de aanvrager de beslissing van de wegbestuurder, zelfs indien zij stilzwijgend is, aanhangig maken bij het Verzoeningscomité, met inachtneming van artikel 74.
§ 5. De Regering bepaalt de inhoud van de uitvoeringsvergunning.
Subafdeling 4. - Mogelijkheid van delegatie aan de Commissie
Principe
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-440d51020dac4837e1b37828 (context by lk-f1e1ecf9-da63-415c-a7d6-6ce9dcb04ded)

```text
Art. 37. § 1. Wordt het dossier van uitvoeringsvergunningsaanvraag om advies voorgelegd aan de Commissie, dan kan de bestuurder belast met de afgifte van de vergunning beslissen om aan de Commissie de bevoegdheden over te dragen die hem worden toegewezen door de subafdelingen 1 tot 3.
Deze delegatie kan :
- algemeen zijn ;
- betrekking hebben op een of meer categorieën van bouwplaatsen zoals bepaald door de Regering ;
- beperkt zijn tot een bijzondere vergunningsaanvraag.
§ 2. Neemt de bestuurder deze beslissing in het kader van een bijzonder aanvraagdossier, dan dient hij de aan-vrager en de Commissie binnen tien werkdagen kennis te geven van de indiening van het dossier van uitvoeringsvergunningsaanvraag. De beslissing van de bestuurder is onherroepelijk.
In de overige gevallen, brengt de bestuurder de Commissie onverwijld op de hoogte van zijn beslissing. De beslissing van de bestuurder kan eender wanneer worden herroepen, maar de Commissie blijft bevoegd voor de dossiers die zij volledig en conform heeft verklaard.
Ontvangstbewijs van dossier
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-7d8a34fd5ad3e97b6db051e5 (cited by lk-ff6b0fe2-5536-42bb-829e-e66b9778228b)

```text
Art. 52. Voor de bouwplaatsen die vrijgesteld zijn van bijzondere uitvoeringsvoorwaarden, is geen enkele interventie van de betrokken bestuurder vereist.
De aangever voltooit zijn bouwplaats op dezelfde dag als de dag waarop hij die bouwplaats opstart.
BOEK III. - UITVOERING VAN EEN BOUWPLAATS
TITEL 1. - Algemene bepalingen
Toepassingsgebied
```

### brussels-public-road-works-ordinance-2018-recopy-2026-12 p-0cffdbec3f23f698ee8e3028 (context by lk-ff6b0fe2-5536-42bb-829e-e66b9778228b)

```text
Art. 53. Behoudens andersluidende vermelding zijn de bepalingen van dit Boek niet toepasselijk op de bouwplaatsen die zijn vrijgesteld van uitvoeringsvergunning en van bijzondere uitvoeringsvoorwaarden.
Terminologie
```

