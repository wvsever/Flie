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

## lk-5113d183-3bf4-4a92-9c2b-4339fda0173b

- inputSha256: `27739504e75bfd170479941af3bc9b8d952bdecba784102cbc984063498ee0ff`
- dependencyDigests: `{}`
- passages: brussels-road-works-implementing-decree-2019-04-04/p-681c50a4a9f7b687ecc81a1b (context), brussels-road-works-implementing-decree-2019-04-04/p-29bb94a4656a6e71b33425b4 (cited), brussels-road-works-implementing-decree-2019-04-04/p-c3c60b9aabb1c152eaa64e1c (context), brussels-roadworks-decree-2019-gazette-annexes/p-027859691d3dfda1f6eec6e3 (context), brussels-roadworks-decree-2019-gazette-annexes/p-003b5b8aba936478aae85743 (cited), brussels-roadworks-decree-2019-gazette-annexes/p-c1f72e7d5fb1b595a39cfb23 (cited), brussels-roadworks-decree-2019-gazette-annexes/p-aa884ea9980ebb2b80c09cff (context)

```json
{"schemaVersion":"1.1.0","id":"lk-5113d183-3bf4-4a92-9c2b-4339fda0173b","kind":"prohibition","title":"Brussels road-works decree of 4 April 2019, art. 37: the site footprint is permanently separated from the spaces for road users by fence barriers meeting annex 4, title I; no display of any kind is allowed on a site fence, unless a derogation is used for information on the site or accessibility or for art, on mainly recycled materials that are recovered afterwards, without commercial advertising and without departing from annex 4 or endangering legibility, safety or adding nuisance; otherwise the administrator may require immediate compliance","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-29bb94a4656a6e71b33425b4","quote":"§ 1er. L'emprise du chantier est isolée, en permanence, des espaces réservés à la circulation des usagers de la voirie."},{"id":"e2","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-29bb94a4656a6e71b33425b4","quote":"Cet isolement est effectué par des barrières de clôture conformes aux exigences listées à l'annexe 4, titre I, du présent arrêté."},{"id":"e3","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-29bb94a4656a6e71b33425b4","quote":"§ 2. Sous réserve de ce que prévoient l'ordonnance et le présent arrêté ou de ce qu'impose une autre disposition légale ou réglementaire, aucun affichage, de quelque nature que ce soit, n'est autorisé sur la clôture d'un chantier."},{"id":"e4","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-29bb94a4656a6e71b33425b4","quote":"§ 3. Il peut être dérogé à l'interdiction énoncée au § 2 aux conditions suivantes :"},{"id":"e5","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-29bb94a4656a6e71b33425b4","quote":"a) Comme dispositif d'information pouvant concerner le chantier et les objectifs poursuivis par celui-ci;"},{"id":"e6","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-29bb94a4656a6e71b33425b4","quote":"b) Comme dispositif d'information pouvant concerner l'accessibilité au sein et aux alentours de l'emprise du chantier;"},{"id":"e7","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-29bb94a4656a6e71b33425b4","quote":"c) Comme support pour des oeuvres d'art ou des reproductions d'oeuvres d'art;"},{"id":"e8","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-29bb94a4656a6e71b33425b4","quote":"a) Majoritairement composés de matériaux recyclés;"},{"id":"e9","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-29bb94a4656a6e71b33425b4","quote":"b) Gérés afin d'être revalorisés après utilisation (réutilisation, recyclage, ...) ;"},{"id":"e10","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-29bb94a4656a6e71b33425b4","quote":"3° La publicité commerciale est interdite;"},{"id":"e11","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-29bb94a4656a6e71b33425b4","quote":"4° Les clôtures dérogatoires ne peuvent pas :"},{"id":"e12","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-29bb94a4656a6e71b33425b4","quote":"b) Mettre en péril la lisibilité de la situation en voirie;"},{"id":"e13","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-29bb94a4656a6e71b33425b4","quote":"d) Mettre en péril la sécurité des usagers de la voirie;"},{"id":"e14","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-29bb94a4656a6e71b33425b4","quote":"§ 4. Si toutes les conditions visées au § 3 ne sont pas remplies, l'administrateur peut exiger la remise en conformité sans délai à l'ensemble des exigences de l'annexe 4, titre I."},{"id":"e15","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-29bb94a4656a6e71b33425b4","quote":"a) S'écarter des exigences de l'annexe 4, titre I, relatives à la dimension des clôtures, à leur rigidité ou aux dimensions des logos;"},{"id":"e16","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-29bb94a4656a6e71b33425b4","quote":"c) Causer un problème avec le contraste, la réflexion de la lumière, l'usage des couleurs des dispositifs dérogatoires dans le contexte urbain;"},{"id":"e17","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-29bb94a4656a6e71b33425b4","quote":"e) Entraîner des nuisances complémentaires de quelque ordre que ce soit (sonores, vibratoires, etc.)."},{"id":"e18","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-003b5b8aba936478aae85743","quote":"§ 2. Behoudens de bepalingen van de ordonnantie en dit besluit of"},{"id":"e19","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-003b5b8aba936478aae85743","quote":"toegestaan op de omheining van een bouwplaats."},{"id":"e20","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-c1f72e7d5fb1b595a39cfb23","quote":"3° Commerciële reclame is verboden;"}],"actor":{"text":"The impétrant of a site on the Brussels public road; the administrator (road manager) enforces.","evidenceIds":["e1","e14"]},"action":{"text":"The footprint is permanently isolated from the spaces for road users by fence barriers that meet annex 4, title I, and no display of any kind is placed on the fence unless the ordinance, the decree, another legal rule or the derogation of § 3 allows it.","evidenceIds":["e1","e2","e3","e18","e19"]},"conditions":[{"text":"Under the derogation, commercial advertising is prohibited; derogating fences may not depart from annex 4, title I, on fence size, rigidity or logo dimensions, nor endanger the legibility of the road situation or road-user safety, nor cause a problem of contrast, light reflection or use of colours in the urban context, nor add nuisance of any kind (noise, vibration and so on).","evidenceIds":["e10","e11","e15","e12","e16","e13","e17","e20"]},{"text":"If the derogation conditions are not all met, the administrator may require immediate compliance with all requirements of annex 4, title I.","evidenceIds":["e14"]}],"exceptions":[{"text":"Derogation: the fences may carry information on the site and its objectives or on accessibility in and around the footprint, or art works or reproductions, provided the devices are mainly made of recycled materials and are managed for recovery after use.","evidenceIds":["e4","e5","e6","e7","e8","e9"]}],"limitations":["Package rq-9650bec2d5bc4d449cb6d45b36ad368b. Passages read: art. 37 (p-29bb94a4656a6e71b33425b4). Read as context, outside the batch: art. 33 (p-48a8634d1a6752187a0a1c4d, a QR code on each fence and safety element), deferred by art. 49, § 2, 2°, c) and, on Justel's list of implementing decrees read on 10 December 2026 (source brussels-road-works-implementing-decree-2019-04-04-implementing-decrees-list), not yet brought into force by any decree; and art. 34 (p-8d2c1ee0dd387a23467869be, footbridges to adjoining properties under annex 4, title II).","Source: Justel French text of the Brussels government decree of 4 April 2019 executing the ordinance of 3 May 2018 on works on the public road (published 29 April 2019, in force 1 October 2019 with deferred parts, art. 49). The copy shows no consolidated amendment; whether this version is unchanged and in force on 9 December 2026 was not verified, and the annexes it refers to (road classes, fence, footbridge and bypass requirements, display panels, poster model) are images in the Gazette that were not read here.","The 'impétrant' is, under the ordinance of 3 May 2018 (art. 2, 6°, Dutch text 'verzoeker'), every person who intends to carry out, carries out or has carried out a site, or for whose account it is carried out; whether that is the contractor, its client or both on a given site is not settled here.","Annex 4, title I (fence dimensions, rigidity, logos) is an image in the Gazette and was not read; this proposition gives no fence specification. The relation to the Brussels planning rules for signs on hoardings (permit-exempt under the decree of 13 November 2008, art. 4/1/1) was not examined.","For Flie: No feature is proposed beyond a site checklist item; the company decides what it displays. Flie connects to no regional system (Osiris), does not decide whether a site needs an authorisation and never blocks a worker on this proposition.","Compared on 10 December 2026 with the authentic bilingual text in the Belgian Official Gazette of 29 April 2019 (source brussels-roadworks-decree-2019-gazette-annexes, an excerpt of PDF pages 220 to 266 of that issue; French column left, Dutch column right on one extracted line, m² rendered as 'm_'): same wording. The duplicate reading of this article from that text, lk-e462f5fa-c156-40ee-9b85-e30cf32270c8 (batch P1-103), was merged into this proposition and deleted; its quotes and remarks that this file lacked are carried over here, including the Dutch wording quoted from the Gazette. Remarks carried over: the panels the decree itself requires (art. 27, annex 5) are read as not being the 'affichage' banned by § 2 (a reading, not stated in the text); company logos on fences are dealt with only through the annex 4 limit on logo dimensions, which was not read.","LR5 improvement 2026-12-11: the first limitation, in which the clause on art. 33 not yet being in force was spliced into the art. 34 remark, rewritten so that it is clear the deferral concerns art. 33 (trial follow-up from run-trial-opus-size-h1); no claim changed.","Research proposition reviewed by Opus against the saved texts, not validated (batch P1-101, rb-9119a19f43e18229315cc812); not legal advice and no executable rule. Empty arrays do not establish the absence of further conditions, exceptions, deadlines or quantities.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-road-works-implementing-decree-2019-04-04 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-54d1b14b-cf03-42db-a896-b768f313d9d3

- inputSha256: `dc5d55efee77752fbf4eeda7537f61ec9f0a951b87010beae35358bf339cfb54`
- dependencyDigests: `{}`
- passages: brussels-road-works-implementing-decree-2019-04-04/p-657425483305795fa8dcb986 (context), brussels-road-works-implementing-decree-2019-04-04/p-cdc55ee8012da0243efcc159 (cited), brussels-road-works-implementing-decree-2019-04-04/p-a2e3401c55042ec27595fa55 (context), brussels-roadworks-decree-2019-gazette-annexes/p-2ff84e32696285717241b7bb (context), brussels-roadworks-decree-2019-gazette-annexes/p-c80d4272e852ed84996a179e (cited), brussels-roadworks-decree-2019-gazette-annexes/p-85eb2cc2360ab96f348bf979 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-54d1b14b-cf03-42db-a896-b768f313d9d3","kind":"prohibition","title":"Brussels road-works decree of 4 April 2019, art. 40: except in an emergency or with a derogation in the authorisation, a site subject to authorisation may not run during the end-of-year period set by the site coordination Commission; a site not finished when the period starts is interrupted until it ends, and the impétrant either restores the road provisionally or limits the footprint as the administrator asks","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-bc1cc87f-bd32-45b6-8923-1029dd054ccc"],"evidence":[{"id":"e1","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-cdc55ee8012da0243efcc159","quote":"Sauf urgence ou dérogation accordée par l'administrateur dans l'autorisation d'exécution de chantier, un chantier soumis à autorisation ne peut pas se dérouler durant la période de fin d'année fixée par la Commission."},{"id":"e2","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-cdc55ee8012da0243efcc159","quote":"Si, en dehors des exceptions visées à l'alinéa 1er, un chantier n'est pas arrivé à son terme au moment où débute cette période de fin d'année, l'impétrant :"},{"id":"e3","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-cdc55ee8012da0243efcc159","quote":"1° interrompt les travaux jusqu'à la fin de la période de fin d'année;"},{"id":"e4","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-cdc55ee8012da0243efcc159","quote":"2° pendant la période de fin d'année, se conforme à l'invitation de l'administrateur de soit restaurer provisoirement la viabilité de la voirie, soit limiter autant que possible l'emprise du chantier dans le respect des obligations imposées par l'ordonnance, le présent arrêté et l'autorisation d'exécution de chantier."},{"id":"e5","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-c80d4272e852ed84996a179e","quote":"ningsplichtige werken niet plaatsvinden tijdens de door de Commissie"},{"id":"e6","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-c80d4272e852ed84996a179e","quote":"vastgestelde eindejaarsperiode."},{"id":"e7","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-c80d4272e852ed84996a179e","quote":"Art. 40. Interdiction d’exécution de chantier soumis à autorisation"}],"actor":{"text":"The impétrant of a site subject to a site-execution authorisation.","evidenceIds":["e1","e2"]},"action":{"text":"The site does not run during the end-of-year period fixed by the Commission.","evidenceIds":["e1","e5","e6","e7"]},"conditions":[{"text":"A site not finished when the period starts is interrupted until the period ends.","evidenceIds":["e2","e3"]},{"text":"During the period the impétrant follows the administrator's request either to restore the road's usability provisionally or to limit the footprint as far as possible.","evidenceIds":["e4"]},{"text":"Only sites subject to a site-execution authorisation are covered (heading and first paragraph); sites under the declaration regime are not named.","evidenceIds":["e7"]}],"exceptions":[{"text":"Emergency, or a derogation granted by the administrator in the site-execution authorisation.","evidenceIds":["e1"]}],"timing":[{"text":"The dates of the end-of-year period are set by the Commission, not by the decree.","evidenceIds":["e1"]}],"limitations":["Package rq-9650bec2d5bc4d449cb6d45b36ad368b. Passages read: art. 40 (p-cdc55ee8012da0243efcc159).","Source: Justel French text of the Brussels government decree of 4 April 2019 executing the ordinance of 3 May 2018 on works on the public road (published 29 April 2019, in force 1 October 2019 with deferred parts, art. 49). The copy shows no consolidated amendment; whether this version is unchanged and in force on 9 December 2026 was not verified, and the annexes it refers to (road classes, fence, footbridge and bypass requirements, display panels, poster model) are images in the Gazette that were not read here.","The 'impétrant' is, under the ordinance of 3 May 2018 (art. 2, 6°, Dutch text 'verzoeker'), every person who intends to carry out, carries out or has carried out a site, or for whose account it is carried out; whether that is the contractor, its client or both on a given site is not settled here.","The period's dates for a given year must be taken from the Commission's decision; they are not in the saved texts.","For Flie: Planning could carry an office-entered end-of-year freeze period for Brussels road-works sites, with its source, as a planning note. Flie connects to no regional system (Osiris), does not decide whether a site needs an authorisation and never blocks a worker on this proposition.","Compared on 10 December 2026 with the authentic bilingual text in the Belgian Official Gazette of 29 April 2019 (source brussels-roadworks-decree-2019-gazette-annexes, an excerpt of PDF pages 220 to 266 of that issue; French column left, Dutch column right on one extracted line, m² rendered as 'm_'): same wording. The duplicate reading of this article from that text, lk-3f0b60f6-9193-4554-8f80-6fa5f258e58f (batch P1-103), was merged into this proposition and deleted; its quotes and remarks that this file lacked are carried over here, including the Dutch wording quoted from the Gazette. That reading also carried REG-bc1cc87f (municipal noise and working-hour limits), which is now on this file. Flie must show the period's dates as unknown unless the company records them from the Commission's decision.","Research proposition reviewed by Opus against the saved texts, not validated (batch P1-101, rb-9119a19f43e18229315cc812); not legal advice and no executable rule. Empty arrays do not establish the absence of further conditions, exceptions, deadlines or quantities.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-road-works-implementing-decree-2019-04-04 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-99ae4790-7439-4249-98d6-c686038d60cc

- inputSha256: `511c36f44e21a9678ff2d3249f6b29766ee5db5b9db9c0ad60de723fbff0212c`
- dependencyDigests: `{}`
- passages: brussels-public-road-code-2024/p-b08447dd3a2b2922382fe189 (context), brussels-public-road-code-2024/p-94d151ccc05b848c0d093765 (cited), brussels-public-road-code-2024/p-6014fcfd94fdac03bf7afe08 (context), brussels-public-road-code-2024/p-0aee095ebe4a522e8c562983 (context), brussels-public-road-code-2024/p-13e7549d444d60ec1ff7f202 (cited), brussels-public-road-code-2024/p-3c9f3730c4123846a82daf57 (context), brussels-public-road-code-2024/p-f368821688ec54215b77d170 (context), brussels-public-road-code-2024/p-c6188d3a919beb78120e861f (cited), brussels-public-road-code-2024/p-7f28c5d71766005926f25b9c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-99ae4790-7439-4249-98d6-c686038d60cc","kind":"obligation","title":"Brussels Code of the public road arts. 16 and 20 § 1 (from 1 June 2027): a vehicle's load must be arranged so that under normal road conditions it does not hinder the driver's view, endanger anyone, damage the road or property, drag or fall on the road, compromise stability or hide lights and plate; long pieces must be tied together and to the vehicle, securing equipment must be in good condition and tight; on breach the driver must unload, unhitch or put the vehicle away at the nearest place, otherwise the vehicle is held","jurisdiction":"BE-BRU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"brussels-public-road-code-2024","passageId":"p-94d151ccc05b848c0d093765","quote":"De lading van een voertuig is zodanig geschikt dat ze bij normale wegomstandigheden :"},{"id":"e2","sourceId":"brussels-public-road-code-2024","passageId":"p-94d151ccc05b848c0d093765","quote":"3° geen schade kan veroorzaken aan de openbare weg, zijn aanhorigheden, zijn kunstwerken of aan openbare of privéeigendommen;\n4° niet op de openbare weg kan slepen of vallen;"},{"id":"e3","sourceId":"brussels-public-road-code-2024","passageId":"p-94d151ccc05b848c0d093765","quote":"Bestaat de lading uit lange stukken, dan moeten deze onderling en ook aan het voertuig zo stevig vastgemaakt worden dat zij bij het schommelen niet buiten de grootste zijomtrek van het voertuig komen."},{"id":"e4","sourceId":"brussels-public-road-code-2024","passageId":"p-94d151ccc05b848c0d093765","quote":"Al wat dient om de lading vast te maken of te beschutten moet in goede staat zijn en correct worden gebruikt.\nElk onderdeel dat de lading omsluit, zoals een ketting, een dekzeil, een net, enz. moet de lading nauw omsluiten."},{"id":"e5","sourceId":"brussels-public-road-code-2024","passageId":"p-13e7549d444d60ec1ff7f202","quote":"Bij overtreding van de bepalingen van de artikelen 16,17 en 18 van dit besluit, moet de bestuurder zijn voertuig afladen, uitspannen of bergen in de dichtstbijgelegen plaats, zo niet zal het voertuig opgehouden worden."},{"id":"e6","sourceId":"brussels-public-road-code-2024","passageId":"p-94d151ccc05b848c0d093765","quote":"1° de zichtbaarheid voor de bestuurder niet kan hinderen;\n2° geen gevaar voor de bestuurder, de vervoerde personen en de andere weggebruikers kan vormen;"},{"id":"e7","sourceId":"brussels-public-road-code-2024","passageId":"p-c6188d3a919beb78120e861f","quote":"Dit besluit treedt in werking op [1 1 juni 2027]1, met uitzondering van artikel 24, dat in werking treedt op de tiende dag na de bekendmaking van dit besluit in het Belgisch Staatsblad."}],"actor":{"text":"Driver of a loaded vehicle on the Brussels public road, including vehicles carrying building materials, rubble or long pieces.","evidenceIds":["e1","e5"]},"action":{"text":"Arrange and secure the load so that it cannot obstruct the view, endanger people, damage the road or property, drag or fall, and keep securing equipment in good condition and tight around the load.","evidenceIds":["e1","e2","e3","e4","e6"]},"conditions":[{"text":"Long pieces are tied together and to the vehicle so they stay within the vehicle's widest side outline when swaying.","evidenceIds":["e3"]}],"timing":[{"text":"Applies from 1 June 2027 (art. 26).","evidenceIds":["e7"]}],"limitations":["Archived Justel consolidation of the Brussels government decree of 29 August 2024 on the Brussels Code of the public road, text updated to 29 June 2026 (SHA-256 064b1486…, source status FUTURE_EFFECTIVE). Amendments after 29 June 2026 were not verified.","Under its art. 26 the decree enters into force on 1 June 2027 (art. 24 earlier); until then the corresponding rules of the royal decree of 1 December 1975 apply in Brussels (not verified here). It applies together with the federal Code of the public road (royal decree of 3 June 2024), whose definitions it adopts (art. 1).","The consequence in art. 20 § 1 (unload, unhitch or store at the nearest place, otherwise the vehicle is held) also applies to breaches of the maximum authorised mass in the technical regulation; fines are set elsewhere and were not read.","Exemptions for winter-service, police and military vehicles (arts. 16 § 1 and 20 § 3) are left out as not relevant to contractors.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-public-road-code-2024 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-9ba98842-8e9f-4fc4-818f-6dc6c0bf2897

- inputSha256: `a1f55b793cc2a28335ae0ae306ef4d92d14e715615b735bf2718c1638fb2e056`
- dependencyDigests: `{}`
- passages: brussels-road-works-implementing-decree-2019-04-04/p-dd8a89de1a2e778e114add9f (context), brussels-road-works-implementing-decree-2019-04-04/p-3545b53a685f09a3a77e9b16 (cited), brussels-road-works-implementing-decree-2019-04-04/p-3a510a8eda572446286a27ed (context), brussels-roadworks-decree-2019-gazette-annexes/p-29abf55df057efdf82a02a94 (context), brussels-roadworks-decree-2019-gazette-annexes/p-0c4d8ab0b61a42375adbc5ae (cited), brussels-roadworks-decree-2019-gazette-annexes/p-c9b1619366e665f504fdf46b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-9ba98842-8e9f-4fc4-818f-6dc6c0bf2897","kind":"reference","title":"Brussels road-works decree of 4 April 2019, art. 49: the road-works ordinance of 3 May 2018 and the decree enter into force on 1 October 2019, except, among others, the coordination title of the ordinance and of the decree, the identification of site material (ordinance art. 62, decree art. 33), the ordinance's appeals book and art. 8 of the decree, which enter into force on a date to be set; art. 39, § 1, 1° and 2°, a), applies from 1 December 2020","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-3545b53a685f09a3a77e9b16","quote":"§ 1er. L'ordonnance du 3 mai 2018 relative aux chantiers en voirie publique entre en vigueur le 1er octobre 2019, sauf en ce qui concerne les dispositions suivantes, qui entreront en vigueur à une date à déterminer ultérieurement :"},{"id":"e2","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-3545b53a685f09a3a77e9b16","quote":"1° Dans le livre II, le titre 4, relatif à la coordination des chantiers;"},{"id":"e3","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-3545b53a685f09a3a77e9b16","quote":"4° L'article 62, relatif à l'identification du matériel;"},{"id":"e4","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-3545b53a685f09a3a77e9b16","quote":"5° Le livre VI, relatif aux recours;"},{"id":"e5","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-3545b53a685f09a3a77e9b16","quote":"§ 2. Le présent arrêté entre en vigueur le 1er octobre 2019, sauf en ce qui concerne les dispositions suivantes :"},{"id":"e6","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-3545b53a685f09a3a77e9b16","quote":"1° Dans l'article 39, § 1er, le point 1° et le point 2°, a), entrent en vigueur le 1er décembre 2020;"},{"id":"e7","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-3545b53a685f09a3a77e9b16","quote":"a) L'article 8, relatif aux autres décisions à charger dans le système informatique;"},{"id":"e8","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-3545b53a685f09a3a77e9b16","quote":"b) Dans le livre II, le titre 4, relatif à la coordination des chantiers;"},{"id":"e9","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-3545b53a685f09a3a77e9b16","quote":"c) L'article 33, relatif à l'identification du matériel;"},{"id":"e10","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-3545b53a685f09a3a77e9b16","quote":"d) L'article 46, § 2, 2°."},{"id":"e11","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-0c4d8ab0b61a42375adbc5ae","quote":"2° de volgende bepalingen zullen in werking treden op een later te"},{"id":"e12","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-0c4d8ab0b61a42375adbc5ae","quote":"c) Artikel 33, betreffende de identificatie van het materieel;"}],"actor":{"text":"The Brussels government, which sets the entry into force of the ordinance and the decree.","evidenceIds":["e1","e5"]},"action":{"text":"The ordinance of 3 May 2018 and the decree of 4 April 2019 enter into force on 1 October 2019, with listed parts deferred.","evidenceIds":["e1","e5"]},"exceptions":[{"text":"Ordinance parts deferred to a later date include Book II, Title 4 (coordination of sites), art. 62 (identification of material) and Book VI (appeals).","evidenceIds":["e1","e2","e3","e4"]},{"text":"Decree parts deferred to a later date: art. 8 (other decisions loaded into the IT system), Book II, Title 4 (coordination), art. 33 (identification of material) and art. 46, § 2, 2°.","evidenceIds":["e7","e8","e9","e10","e11","e12"]}],"timing":[{"text":"Art. 39, § 1, point 1° and point 2°, a), entered into force on 1 December 2020.","evidenceIds":["e6"]}],"limitations":["Package rq-9650bec2d5bc4d449cb6d45b36ad368b. Passages read: art. 49 (p-3545b53a685f09a3a77e9b16) and art. 50.","Source: Justel French text of the Brussels government decree of 4 April 2019 executing the ordinance of 3 May 2018 on works on the public road (published 29 April 2019, in force 1 October 2019 with deferred parts, art. 49). The copy shows no consolidated amendment; whether this version is unchanged and in force on 9 December 2026 was not verified, and the annexes it refers to (road classes, fence, footbridge and bypass requirements, display panels, poster model) are images in the Gazette that were not read here.","The 'impétrant' is, under the ordinance of 3 May 2018 (art. 2, 6°, Dutch text 'verzoeker'), every person who intends to carry out, carries out or has carried out a site, or for whose account it is carried out; whether that is the contractor, its client or both on a given site is not settled here.","Propositions on arts. 8, 16 to 18 and 33 must be read with the commencement limitation below: on Justel's lists those provisions are not in force. The ordinance's art. 91 also keeps parts of the 2008 ordinance alive in the meantime (art. 49, § 1, 7°), not examined.","For Flie: Any future rule on Brussels road works must record which of these parts is in force on the date it relies on. Flie connects to no regional system (Osiris), does not decide whether a site needs an authorisation and never blocks a worker on this proposition.","Compared on 10 December 2026 with the authentic bilingual text in the Belgian Official Gazette of 29 April 2019 (source brussels-roadworks-decree-2019-gazette-annexes, an excerpt of PDF pages 220 to 266 of that issue; French column left, Dutch column right on one extracted line, m² rendered as 'm_'): same wording. The duplicate reading of this article from that text, lk-56007a9d-4171-43eb-8b3c-4e115d794e8e (§ 2) (batch P1-103), was merged into this proposition and deleted; its quotes and remarks that this file lacked are carried over here, including the Dutch wording quoted from the Gazette. Remarks carried over: art. 33 (read as context) requires every fence and active-user safety element to bear a QR code generated by the IT system identifying its owner, and lets the administrator appropriate material without that QR code that is left on a road it manages after the site ends; art. 46, § 2, 2°, repeals the government decree of 30 January 2014 on the coordination of road works, so that repeal is deferred too. § 1 in full (all seven deferred provisions of the ordinance and the French/Dutch numbering difference 'livre VI' / 'Boek V') is recorded in lk-13e180eb-6e26-4309-a46a-b70024a7049e, which reads only § 1 and is kept.","Commencement, checked on 10 December 2026: art. 49, § 2, 2°, of the decree leaves art. 8, Book II, title 4 (coordination of sites, arts. 16 to 18) and art. 33 to enter into force 'à une date à déterminer ultérieurement', and art. 49, § 1, 1°, does the same for Book II, title 4 of the ordinance of 3 May 2018. Justel's list of implementing decrees of the decree of 4 April 2019 (source brussels-road-works-implementing-decree-2019-04-04-implementing-decrees-list: only the three special-powers decrees 2020/002, 2020/034 and 2020/048 on the temporary permit regime) and of the ordinance (source brussels-public-road-works-ordinance-2018-implementing-decrees-list: eleven decrees, the newest of 18 June 2025, published 1 July 2025) name no decree that brings these provisions into force. On those lists, as read on 10 December 2026, arts. 8, 16 to 18 and 33 of the decree and the ordinance's coordination title are not in force. Both lists are secondary sources; a commencement decree published but not yet linked by Justel cannot be ruled out.","Research proposition reviewed by Opus against the saved texts, not validated (batch P1-101, rb-9119a19f43e18229315cc812); not legal advice and no executable rule. Empty arrays do not establish the absence of further conditions, exceptions, deadlines or quantities.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-road-works-implementing-decree-2019-04-04 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-9f966df4-b54a-4ff1-b005-1501ba1fdccb

- inputSha256: `8f0b7601e919dbe7514b1f923042a9f075aa02f54759369678f6db45c7dbdfc1`
- dependencyDigests: `{}`
- passages: brussels-public-road-code-2024/p-45d0567dfd7e6e1b8bf8fed3 (context), brussels-public-road-code-2024/p-fcdb5c755f3298d55eb53cbc (cited), brussels-public-road-code-2024/p-498e0d7e8a7350900093648d (context), brussels-public-road-code-2024/p-f368821688ec54215b77d170 (context), brussels-public-road-code-2024/p-c6188d3a919beb78120e861f (cited), brussels-public-road-code-2024/p-7f28c5d71766005926f25b9c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-9f966df4-b54a-4ff1-b005-1501ba1fdccb","kind":"obligation","title":"Brussels Code of the public road art. 5 (from 1 June 2027): road users must immediately follow the instructions of signallers; site supervisors may act as signallers to protect personnel of works on the public road, may stop or divert traffic, must wear a retro-reflective vest marked 'signaalgever' or 'signaleur' front and back with a C3 disc or red light, must be at least 18, and may not give instructions where traffic lights regulate traffic or on motorways and expressways","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-public-road-code-2024","passageId":"p-fcdb5c755f3298d55eb53cbc","quote":"De weggebruikers moeten onmiddellijk gevolg geven aan de aanwijzingen van de signaalgevers."},{"id":"e2","sourceId":"brussels-public-road-code-2024","passageId":"p-fcdb5c755f3298d55eb53cbc","quote":"1° van het personeel van de werken op de openbare weg door de werfopzichters;"},{"id":"e3","sourceId":"brussels-public-road-code-2024","passageId":"p-fcdb5c755f3298d55eb53cbc","quote":"1° het verkeer stilleggen;\n2° het verkeer omleiden via een andere reisweg."},{"id":"e4","sourceId":"brussels-public-road-code-2024","passageId":"p-fcdb5c755f3298d55eb53cbc","quote":"1° een retro-reflecterende veiligheidsvest dragen met de vermelding \"signaalgever\" of \"signaleur\" op de voorkant en de achterkant en uitgerust zijn met een schijf waarop het verkeersbord C3 afgebeeld is of met het in artikel 4, § 2, 3° van de Federale Code van de openbare weg bedoelde rood licht;\n2° voor de werfopzichter, minstens 18 jaar oud zijn."},{"id":"e5","sourceId":"brussels-public-road-code-2024","passageId":"p-fcdb5c755f3298d55eb53cbc","quote":"Zij mogen op plaatsen waar het verkeer geregeld wordt door verkeerslichten, op autowegen en op autosnelwegen en op de opritten en afritten ervan geen aanwijzingen geven."},{"id":"e6","sourceId":"brussels-public-road-code-2024","passageId":"p-c6188d3a919beb78120e861f","quote":"Dit besluit treedt in werking op [1 1 juni 2027]1, met uitzondering van artikel 24, dat in werking treedt op de tiende dag na de bekendmaking van dit besluit in het Belgisch Staatsblad."}],"actor":{"text":"Site supervisor (werfopzichter) acting as signaller to protect the personnel of works on the public road in Brussels; road users addressed by the signaller.","evidenceIds":["e1","e2"]},"action":{"text":"The site supervisor may stop or divert traffic to ensure the safety of the works personnel; road users must immediately follow the signaller's instructions.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"The signaller wears a retro-reflective vest marked 'signaalgever' or 'signaleur' on front and back and carries a disc showing sign C3 or the red light of art. 4 § 2, 3° of the federal Code; a site supervisor acting as signaller is at least 18 years old.","evidenceIds":["e4"]}],"exceptions":[{"text":"No instructions at places where traffic lights regulate traffic, on motorways and expressways, or on their slip roads.","evidenceIds":["e5"]}],"timing":[{"text":"Applies from 1 June 2027 (art. 26).","evidenceIds":["e6"]}],"quantities":[{"text":"Minimum age 18 for the site supervisor.","evidenceIds":["e4"]}],"limitations":["Archived Justel consolidation of the Brussels government decree of 29 August 2024 on the Brussels Code of the public road, text updated to 29 June 2026 (SHA-256 064b1486…, source status FUTURE_EFFECTIVE). Amendments after 29 June 2026 were not verified.","Under its art. 26 the decree enters into force on 1 June 2027 (art. 24 earlier); until then the corresponding rules of the royal decree of 1 December 1975 apply in Brussels (not verified here). It applies together with the federal Code of the public road (royal decree of 3 June 2024), whose definitions it adopts (art. 1).","Whether a signaller also needs a prior authorisation or appointment by the road manager or the works permit, and how 'werfopzichter' is defined, is not settled by this article; check the federal Code and the works permit.","A site record could list the persons designated as signallers with their age check and equipment as the company's own record, without claiming it proves compliance.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-public-road-code-2024 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-adc7b0c5-d352-47ac-82ce-c7950679437f

- inputSha256: `1012b4fecfdd5e6d3a18a293c345decaea354c787fdba7e693e54eb23fb4f7f7`
- dependencyDigests: `{}`
- passages: brussels-road-works-implementing-decree-2019-04-04/p-a2e3401c55042ec27595fa55 (context), brussels-road-works-implementing-decree-2019-04-04/p-c9c14daf0807501e45b8d666 (cited), brussels-road-works-implementing-decree-2019-04-04/p-858044432f0a2192f1583ca4 (context), brussels-roadworks-decree-2019-gazette-annexes/p-35259ad53c3f063a5bc1c26d (context), brussels-roadworks-decree-2019-gazette-annexes/p-9a9e5b525b0c717925ff43bf (cited), brussels-roadworks-decree-2019-gazette-annexes/p-49c4ab4b4082373e128a8136 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-adc7b0c5-d352-47ac-82ce-c7950679437f","kind":"financial","title":"Brussels road-works decree of 4 April 2019, art. 42: the administrator notifies the impétrant through the IT system of the costs of measures it took ex officio; the impétrant reimburses within 30 working days of validation of the statement, failing which the amount is automatically increased by a flat 15 % for recovery costs","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-c9c14daf0807501e45b8d666","quote":"L'administrateur notifie à l'impétrant, par le biais du système informatique, le décompte des frais qu'il a exposés au titre des mesures d'office."},{"id":"e2","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-c9c14daf0807501e45b8d666","quote":"L'impétrant rembourse dans les 30 jours ouvrables à compter de la validation du décompte dans le système informatique."},{"id":"e3","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-c9c14daf0807501e45b8d666","quote":"A défaut, le montant exigé est automatiquement majoré d'un forfait de 15 % destiné à couvrir les frais de recouvrement."},{"id":"e4","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-9a9e5b525b0c717925ff43bf","quote":"De verzoeker betaalt hem terug binnen de 30 werkdagen na"},{"id":"e5","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-9a9e5b525b0c717925ff43bf","quote":"Zo niet, wordt het geëiste bedrag automatisch vermeerderd met een"},{"id":"e6","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-9a9e5b525b0c717925ff43bf","quote":"forfait van 15 % om de inningskosten te dekken."}],"actor":{"text":"The impétrant whose site required ex officio measures; the administrator (road manager).","evidenceIds":["e1"]},"action":{"text":"The impétrant reimburses the costs of the ex officio measures notified by the administrator.","evidenceIds":["e1","e2","e4"]},"timing":[{"text":"Within 30 working days of the validation of the statement in the IT system.","evidenceIds":["e2","e4"]}],"quantities":[{"text":"Late payment: automatic flat surcharge of 15 % for recovery costs.","evidenceIds":["e3","e5","e6"]}],"limitations":["Package rq-9650bec2d5bc4d449cb6d45b36ad368b. Passages read: art. 42 (p-c9c14daf0807501e45b8d666).","Source: Justel French text of the Brussels government decree of 4 April 2019 executing the ordinance of 3 May 2018 on works on the public road (published 29 April 2019, in force 1 October 2019 with deferred parts, art. 49). The copy shows no consolidated amendment; whether this version is unchanged and in force on 9 December 2026 was not verified, and the annexes it refers to (road classes, fence, footbridge and bypass requirements, display panels, poster model) are images in the Gazette that were not read here.","The 'impétrant' is, under the ordinance of 3 May 2018 (art. 2, 6°, Dutch text 'verzoeker'), every person who intends to carry out, carries out or has carried out a site, or for whose account it is carried out; whether that is the contractor, its client or both on a given site is not settled here.","When the administrator may take measures ex officio is set by the ordinance of 3 May 2018, art. 69 (archived, Dutch text): after an order under art. 68 that the impétrant does not follow within five working days of its entry in the IT system; art. 70 leaves the period and manner of reimbursement to the Government, which art. 42 sets. Proposition lk-b162e4bb records art. 69; it is not quoted here.","For Flie: An office-entered due date for such a statement could appear among the company's payables; Flie does not receive notices from the regional system. Flie connects to no regional system (Osiris), does not decide whether a site needs an authorisation and never blocks a worker on this proposition.","Compared on 10 December 2026 with the authentic bilingual text in the Belgian Official Gazette of 29 April 2019 (source brussels-roadworks-decree-2019-gazette-annexes, an excerpt of PDF pages 220 to 266 of that issue; French column left, Dutch column right on one extracted line, m² rendered as 'm_'): same wording. The duplicate reading of this article from that text, lk-8d523c1a-9b92-42e0-a8dc-55c04be5ccb5 (batch P1-103), was merged into this proposition and deleted; its quotes and remarks that this file lacked are carried over here, including the Dutch wording quoted from the Gazette. That reading used kind 'deadline'; this one keeps 'financial'. In Dutch the administrator is 'de bestuurder' and the surcharge 'een forfait van 15 % om de inningskosten te dekken'.","Research proposition reviewed by Opus against the saved texts, not validated (batch P1-101, rb-9119a19f43e18229315cc812); not legal advice and no executable rule. Empty arrays do not establish the absence of further conditions, exceptions, deadlines or quantities.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-road-works-implementing-decree-2019-04-04 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-ae7bda90-71ef-4cf4-aadd-7320459958d5

- inputSha256: `3b45a618c8d89867c665e07eddbb000ae542d0ca0497e2bc5fa0064016733924`
- dependencyDigests: `{}`
- passages: brussels-road-works-implementing-decree-2019-04-04/p-1977135873f09a92ec9c79a1 (context), brussels-road-works-implementing-decree-2019-04-04/p-681c50a4a9f7b687ecc81a1b (cited), brussels-road-works-implementing-decree-2019-04-04/p-29bb94a4656a6e71b33425b4 (context), brussels-roadworks-decree-2019-gazette-annexes/p-88496abff0d920ab7642a225 (context), brussels-roadworks-decree-2019-gazette-annexes/p-558dac9ec1ffc68b3dac5726 (cited), brussels-roadworks-decree-2019-gazette-annexes/p-a7e9e5194e185cdb6c55af8c (context), brussels-roadworks-decree-2019-gazette-annexes/p-3d031aa7b9f9882b85b46a34 (context), brussels-roadworks-decree-2019-gazette-annexes/p-beb6e2c8a3e25ba1809cd722 (cited), brussels-roadworks-decree-2019-gazette-annexes/p-26c2e835144c9d0acd0c51b8 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ae7bda90-71ef-4cf4-aadd-7320459958d5","kind":"prohibition","title":"Brussels road-works decree of 4 April 2019, art. 36: a site may not disrupt, directly or indirectly, public transport vehicles, access to their stops and stations, or household-waste collection vehicles; if that cannot be respected, the impétrant asks the opinion of the company concerned and attaches it to the authorisation application or start notice, the requirement lapsing if no opinion is given within ten working days","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-681c50a4a9f7b687ecc81a1b","quote":"Un chantier ne peut perturber, directement ou indirectement, la circulation des véhicules de transport public et l'accessibilité à leurs arrêts et à leurs stations, ainsi que la circulation des véhicules d'enlèvement des déchets ménagers."},{"id":"e2","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-681c50a4a9f7b687ecc81a1b","quote":"Si cette prescription ne peut pas être respectée, l'impétrant, ou l'impétrant-pilote en cas de chantier coordonné, requiert l'avis de la société concernée et le joint à sa demande d'autorisation d'exécution de chantier ou à son avis de démarrage de chantier si le chantier n'est pas soumis à autorisation. A défaut d'avis rendu dans les dix jours ouvrables de la demande, cette exigence est levée."},{"id":"e3","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-558dac9ec1ffc68b3dac5726","quote":"vervoer en de toegankelijkheid van de haltes en stations ervan niet"},{"id":"e4","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-558dac9ec1ffc68b3dac5726","quote":"Als er binnen tien werkdagen na het verzoek geen advies is uitgebracht,"},{"id":"e5","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-558dac9ec1ffc68b3dac5726","quote":"l’impétrant-pilote en cas de chantier coordonné, requiert l’avis de la"},{"id":"e6","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-beb6e2c8a3e25ba1809cd722","quote":"pas de disposer de l’espace nécessaire pour assurer, conformément aux"},{"id":"e7","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-beb6e2c8a3e25ba1809cd722","quote":"peuvent, dans l’autorisation d’exécution de chantier, accorder des"},{"id":"e8","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-beb6e2c8a3e25ba1809cd722","quote":"dérogations aux exigences du présent arrêté, à la condition de donner"},{"id":"e9","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-beb6e2c8a3e25ba1809cd722","quote":"1° aux usagers actifs ;"},{"id":"e10","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-beb6e2c8a3e25ba1809cd722","quote":"2° aux véhicules de transport en commun;"},{"id":"e11","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-beb6e2c8a3e25ba1809cd722","quote":"3° aux véhicules d’urgence et aux véhicules d’enlèvement des"}],"actor":{"text":"The impétrant, or the lead impétrant of a coordinated site.","evidenceIds":["e2","e5"]},"action":{"text":"The site does not disrupt, directly or indirectly, the movement of public transport vehicles and access to their stops and stations, or the movement of household-waste collection vehicles.","evidenceIds":["e1","e3"]},"exceptions":[{"text":"If this cannot be respected, the impétrant asks the opinion of the company concerned and attaches it to its site-execution authorisation application, or to its start notice if no authorisation is required.","evidenceIds":["e2"]},{"text":"Art. 3, second paragraph: where road or site characteristics leave too little space for the movements of all road-user types, the administrator may, in the site execution authorisation, grant derogations from the decree's requirements, provided priority is given in the order active users, public transport vehicles, emergency and household-waste vehicles, other motor vehicles. This route exists only in an authorisation; a site not subject to authorisation has only the opinion procedure of art. 36, second paragraph.","evidenceIds":["e6","e7","e8","e9","e10","e11"]}],"timing":[{"text":"Without an opinion within ten working days of the request, 'cette exigence' ('deze eis') is lifted. The French text calls the ban a 'prescription' and the lifted item an 'exigence', which points to the duty to obtain and attach the opinion; the Dutch text uses 'eis' for both, so which requirement lapses is not settled by the wording, and the article does not itself say that the disruption is then permitted.","evidenceIds":["e2","e4"]}],"limitations":["Package rq-9650bec2d5bc4d449cb6d45b36ad368b. Passages read: art. 36 (p-681c50a4a9f7b687ecc81a1b).","Source: Justel French text of the Brussels government decree of 4 April 2019 executing the ordinance of 3 May 2018 on works on the public road (published 29 April 2019, in force 1 October 2019 with deferred parts, art. 49). The copy shows no consolidated amendment; whether this version is unchanged and in force on 9 December 2026 was not verified, and the annexes it refers to (road classes, fence, footbridge and bypass requirements, display panels, poster model) are images in the Gazette that were not read here.","The 'impétrant' is, under the ordinance of 3 May 2018 (art. 2, 6°, Dutch text 'verzoeker'), every person who intends to carry out, carries out or has carried out a site, or for whose account it is carried out; whether that is the contractor, its client or both on a given site is not settled here.","The companies concerned (for example STIB or the waste collection agency) are not named in the article.","For Flie: A site record could note the date the opinion was requested so the office sees when the ten working days end; the company decides what to attach. Flie connects to no regional system (Osiris), does not decide whether a site needs an authorisation and never blocks a worker on this proposition.","Compared on 10 December 2026 with the authentic bilingual text in the Belgian Official Gazette of 29 April 2019 (source brussels-roadworks-decree-2019-gazette-annexes, an excerpt of PDF pages 220 to 266 of that issue; French column left, Dutch column right on one extracted line, m² rendered as 'm_'): same wording. The duplicate reading of this article from that text, lk-81a27820-3012-4090-99cd-3b523e4c6f8f (batch P1-103), was merged into this proposition and deleted; its quotes and remarks that this file lacked are carried over here, including the Dutch wording quoted from the Gazette. The Dutch column calls the lead impétrant 'de leidende verzoeker'.","Commencement, checked on 10 December 2026: art. 49, § 2, 2°, of the decree leaves art. 8, Book II, title 4 (coordination of sites, arts. 16 to 18) and art. 33 to enter into force 'à une date à déterminer ultérieurement', and art. 49, § 1, 1°, does the same for Book II, title 4 of the ordinance of 3 May 2018. Justel's list of implementing decrees of the decree of 4 April 2019 (source brussels-road-works-implementing-decree-2019-04-04-implementing-decrees-list: only the three special-powers decrees 2020/002, 2020/034 and 2020/048 on the temporary permit regime) and of the ordinance (source brussels-public-road-works-ordinance-2018-implementing-decrees-list: eleven decrees, the newest of 18 June 2025, published 1 July 2025) name no decree that brings these provisions into force. On those lists, as read on 10 December 2026, arts. 8, 16 to 18 and 33 of the decree and the ordinance's coordination title are not in force. Both lists are secondary sources; a commencement decree published but not yet linked by Justel cannot be ruled out. The lead impétrant (impétrant-pilote) of a coordinated site exists only under the coordination titles, so until they enter into force the rule applies to the impétrant of the site.","LR5 improvement 2026-12-16: added the art. 3, second paragraph, derogation (Gazette passage p-beb6e2c8a3e25ba1809cd722, same wording in the Justel text, art. 3): in a site execution authorisation the administrators may derogate from the decree's requirements when space is lacking, with public transport second and household-waste vehicles third in the priority order after active users. The ten-working-day timing line now records that the French and Dutch wording do not settle whether only the opinion requirement or the requirement as a whole lapses; the article does not authorise the disruption.","LR5 improvement 2026-12-16: scope. The decree's Book III executes Book III of the ordinance of 3 May 2018; ordinance art. 53 (p-94b97f2d540930087f62017f) makes that Book, unless otherwise stated, inapplicable to sites exempt from both the execution permit and particular execution conditions, and art. 54 (p-f2a90b4dc1681f077459cdb6) puts its duties on a coordinated site on the lead applicant. Art. 36 itself names the start notice of a site not subject to authorisation, and decree art. 10, par. 1, 4°, makes not affecting public transport stops a condition of exemption from authorisation; whether ordinance art. 53 limits decree art. 36 for sites exempt from both permit and particular conditions is not stated in either text.","Research proposition reviewed by Opus against the saved texts, not validated (batch P1-101, rb-9119a19f43e18229315cc812); not legal advice and no executable rule. Empty arrays do not establish the absence of further conditions, exceptions, deadlines or quantities.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-road-works-implementing-decree-2019-04-04 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-bda88f6e-c65f-4d2e-a5aa-3cf8a4d7828e

- inputSha256: `e41c28858fd1b05f9cfc59b531feba144078e90bcd963f9acf075fe2d43149ab`
- dependencyDigests: `{}`
- passages: brussels-public-road-works-ordinance-2018/p-3aca0917a507635db2869203 (context), brussels-public-road-works-ordinance-2018/p-a1eff7e515c121605ce7e85b (cited), brussels-public-road-works-ordinance-2018/p-96d3175ceddcc2a727518b63 (context), brussels-road-works-implementing-decree-2019-04-04/p-858044432f0a2192f1583ca4 (context), brussels-road-works-implementing-decree-2019-04-04/p-5a2a07d7d8478d7442d84e68 (cited), brussels-road-works-implementing-decree-2019-04-04/p-20593c0c10ea16f25e8dde37 (context), brussels-road-works-implementing-decree-2019-04-04/p-dd8a89de1a2e778e114add9f (context), brussels-road-works-implementing-decree-2019-04-04/p-3545b53a685f09a3a77e9b16 (cited), brussels-road-works-implementing-decree-2019-04-04/p-3a510a8eda572446286a27ed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-bda88f6e-c65f-4d2e-a5aa-3cf8a4d7828e","kind":"financial","title":"Brussels road works ordinance art. 81, § 8 and implementing decree of 4 April 2019, art. 44: the amounts of the administrative fines of art. 81 are indexed as fine amount x consumer price index of the month in which the fine is imposed / consumer price index of the month in which the decree was published in the Moniteur belge (29 April 2019)","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-public-road-works-ordinance-2018","passageId":"p-a1eff7e515c121605ce7e85b","quote":"De Regering kan de bedragen voorzien in onderhavig artikel aanpassen aan de evolutie van het indexcijfer der consumptieprijzen."},{"id":"e2","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-5a2a07d7d8478d7442d84e68","quote":"Le montant des amendes prévues à l'article 81 de l'ordonnance est indexé suivant la formule suivante :\n\" [montant de l'amende x IPC indice du mois de l'imposition de l'amende] / IPC indice du mois de publication du présent arrêté au Moniteur belge] \"."},{"id":"e3","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-3545b53a685f09a3a77e9b16","quote":"Le présent arrêté entre en vigueur le 1er octobre 2019"}],"actor":{"text":"The sanctioning official who imposes an administrative fine under art. 81 of the ordinance, and the person fined.","evidenceIds":["e1","e2"]},"action":{"text":"Apply the indexed amount: the art. 81 fine amount multiplied by the consumer price index of the month in which the fine is imposed and divided by the consumer price index of the month in which the decree of 4 April 2019 was published in the Moniteur belge.","evidenceIds":["e2"]},"conditions":[{"text":"Art. 81, § 8 empowers the Government to adapt the amounts of art. 81 to the consumer price index; decree art. 44 uses that power.","evidenceIds":["e1","e2"]},{"text":"The decree, including art. 44, is in force from 1 October 2019.","evidenceIds":["e3"]}],"timing":[{"text":"The index of the month in which the fine is imposed is used; the base is the month of publication of the decree (published 29 April 2019, so April 2019).","evidenceIds":["e2"]}],"limitations":["Archived Justel texts of the ordinance of 3 May 2018 (Dutch) and of the decree of 4 April 2019 (French, SHA-256 a66d566b…; the Moniteur belge bilingual copy of art. 44 is also archived). Decree art. 49, § 2 (quoted) puts the decree in force on 1 October 2019; art. 44 is not among the provisions deferred. Entry into force: art. 49, § 1 of the implementing decree of 4 April 2019 (archived, quoted) puts the ordinance in force on 1 October 2019, except Book II title 4 (coordination), the delegation to the Commission, art. 45, art. 62, the appeals book, art. 80, § 4, second paragraph, and part of art. 91, which take effect on a date still to be set (no such date is archived). The articles relied on here are not among those exceptions. Justel records no amendment of the ordinance in the archived copy; later amendments and the text in force on 16 December 2026 were not verified.","The formula does not say whether it applies to the 50,000, 100,000 and 150,000 euro cumulation caps of art. 81, §§ 6 and 7 as well as to the ranges, nor which consumer price index series is meant; the index figures and the resulting amounts on any date were not archived and stay unknown.","The formula as printed in the Justel text has an unbalanced closing bracket; the quotation keeps it.","Check wording against the authentic Moniteur belge publication.","LR5 improvement 2026-12-16: split from lk-9fea7664-bb8f-4c6d-b47c-6c1d9e2381d6 after two blind Opus reviews (run-lr5-opus-w21-1dd8-a and -b); indexation was listed as an exception to the repeat-offence rule but is a separate rule covering all art. 81 amounts.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-road-works-implementing-decree-2019-04-04 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-9fea7664-bb8f-4c6d-b47c-6c1d9e2381d6","evidenceIds":["e1","e2"],"note":"Atomic successor holding the art. 81, § 8 indexation power and its use in decree art. 44."}]}
```

## lk-cd843ca7-6425-4ca4-812b-7cec47fcf200

- inputSha256: `b8e05bddaa2b1ed4d8f58a5ad6b530106060b22178d7444f3aac611e7b7c774f`
- dependencyDigests: `{}`
- passages: brussels-public-road-code-2024/p-94d151ccc05b848c0d093765 (context), brussels-public-road-code-2024/p-6014fcfd94fdac03bf7afe08 (cited), brussels-public-road-code-2024/p-00285fc7c5d851576fc196d5 (cited), brussels-public-road-code-2024/p-e0ca02d71bce4ed61f081b84 (cited), brussels-public-road-code-2024/p-0aee095ebe4a522e8c562983 (context), brussels-public-road-code-2024/p-f368821688ec54215b77d170 (context), brussels-public-road-code-2024/p-c6188d3a919beb78120e861f (cited), brussels-public-road-code-2024/p-7f28c5d71766005926f25b9c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-cd843ca7-6425-4ca4-812b-7cec47fcf200","kind":"threshold","title":"Brussels Code of the public road arts. 17 and 18 (from 1 June 2027): a loaded motor vehicle or trailer may be at most 2.55 m wide (2.6 m where the vehicle itself is 2.6 m wide) and 4 m high, the load may not project in front and may project at most 1 m behind (3 m for long indivisible pieces); a rear projection over 1 m must be marked by a 0.50 m red-and-white striped square board, with a red light and orange side reflectors when lights are required","jurisdiction":"BE-BRU","regulatoryIds":["REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"brussels-public-road-code-2024","passageId":"p-6014fcfd94fdac03bf7afe08","quote":"1° auto, bespannen voertuig of de aanhangwagen ervan: 2,55 meter of 2,6 meter indien het voertuig een breedte heeft 2,6 meter overeenkomstig het Koninklijk besluit van 15 maart 1968"},{"id":"e2","sourceId":"brussels-public-road-code-2024","passageId":"p-6014fcfd94fdac03bf7afe08","quote":"In geen geval mag de lading van voren buiten het vooreinde van het voertuig, of indien het een bespannen voertuig is, buiten de kop van het gespan uitsteken."},{"id":"e3","sourceId":"brussels-public-road-code-2024","passageId":"p-6014fcfd94fdac03bf7afe08","quote":"De lading van de andere voertuigen mag niet verder dan 1 meter buiten het achtereinde van het voertuig uitsteken.\nHet uitstekende gedeelte mag evenwel neerkomen op:\n1° 3 meter, wanneer een van deze voertuigen met lange ondeelbare stukken beladen is;"},{"id":"e4","sourceId":"brussels-public-road-code-2024","passageId":"p-00285fc7c5d851576fc196d5","quote":"De hoogte van een beladen voertuig mag niet meer dan 4 meter bedragen."},{"id":"e5","sourceId":"brussels-public-road-code-2024","passageId":"p-e0ca02d71bce4ed61f081b84","quote":"Als de voertuigen niet verlicht moeten zijn worden de ladingen die meer dan één meter buiten het achtereinde van het voertuig uitsteken, gesignaleerd door een vierkantig bord"},{"id":"e6","sourceId":"brussels-public-road-code-2024","passageId":"p-e0ca02d71bce4ed61f081b84","quote":"Dit bord heeft een zijde van 0,50 meter en is in afwisselende rode en witte strepen van ongeveer 75 mm breed geschilderd. Een diagonaallijn van het vierkant is rood. De rode strepen moeten voorzien zijn van retro-reflecterende producten."},{"id":"e7","sourceId":"brussels-public-road-code-2024","passageId":"p-e0ca02d71bce4ed61f081b84","quote":"Als de voertuigen verlicht moeten zijn worden de ladingen die meer dan één meter buiten het achtereinde van het voertuig uitsteken, gesignaleerd door het hierboven beschreven bord, aangevuld met een naar achteren gericht rood licht, en een oranje reflector aan elke zijkant."},{"id":"e8","sourceId":"brussels-public-road-code-2024","passageId":"p-c6188d3a919beb78120e861f","quote":"Dit besluit treedt in werking op [1 1 juni 2027]1, met uitzondering van artikel 24, dat in werking treedt op de tiende dag na de bekendmaking van dit besluit in het Belgisch Staatsblad."}],"actor":{"text":"Driver of a loaded car-type vehicle or its trailer on the Brussels public road.","evidenceIds":["e1"]},"action":{"text":"Keep the loaded vehicle within the width, height and overhang limits and mark rear overhangs over 1 m with the prescribed board (and light and reflectors when lighting is required).","evidenceIds":["e1","e2","e3","e4","e5","e7"]},"conditions":[{"text":"Marking applies to loads projecting more than one metre behind the vehicle.","evidenceIds":["e5","e7"]}],"exceptions":[{"text":"Rear projection up to 3 m when the vehicle carries long indivisible pieces.","evidenceIds":["e3"]}],"timing":[{"text":"Applies from 1 June 2027 (art. 26).","evidenceIds":["e8"]}],"quantities":[{"text":"Width 2.55 m (2.6 m for 2.6 m vehicles); height 4 m; rear overhang 1 m, or 3 m for long indivisible pieces; no front overhang.","evidenceIds":["e1","e2","e3","e4"]},{"text":"Board 0.50 m square with red and white stripes of about 75 mm, red stripes retro-reflective.","evidenceIds":["e6"]}],"limitations":["Archived Justel consolidation of the Brussels government decree of 29 August 2024 on the Brussels Code of the public road, text updated to 29 June 2026 (SHA-256 064b1486…, source status FUTURE_EFFECTIVE). Amendments after 29 June 2026 were not verified.","Under its art. 26 the decree enters into force on 1 June 2027 (art. 24 earlier); until then the corresponding rules of the royal decree of 1 December 1975 apply in Brussels (not verified here). It applies together with the federal Code of the public road (royal decree of 3 June 2024), whose definitions it adopts (art. 1).","Further rules on reflector spacing and side projections in art. 18 § 2 are not restated. Art. 19 sets what an exceptional transport authorisation contains but does not itself say when one is needed; that follows from other rules that were not read here. Art. 20 § 2 exempts the administration's road supervision and maintenance vehicles from art. 17 where it is incompatible with their use.","Special widths for agricultural loads and the limits for bicycles, mopeds and motorcycles are left out as not relevant to contractors.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-public-road-code-2024 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-ff6b0fe2-5536-42bb-829e-e66b9778228b

- inputSha256: `9ad9304f4440d6ad15955c20cf62b45c95b03c0cf164fe001f50d7928cfd09b3`
- dependencyDigests: `{"lk-7b86797a-f34e-4dd6-aaa2-eb30c69abd32": "eb1939723b7c47b96eb69b13f0e4743605d8748025e39cef31c27527b6a104f9"}`
- passages: brussels-public-road-works-ordinance-2018/p-a607ef15341492e5f56abca9 (context), brussels-public-road-works-ordinance-2018/p-62803eb56b32de6f839c90c6 (cited), brussels-public-road-works-ordinance-2018/p-94b97f2d540930087f62017f (context), brussels-road-works-implementing-decree-2019-04-04/p-b2ea597fe431a8a735bf41af (context), brussels-road-works-implementing-decree-2019-04-04/p-b774b981fd1356c7cd9919fe (cited), brussels-road-works-implementing-decree-2019-04-04/p-040749da36fb7d940c0050d3 (context), brussels-road-works-implementing-decree-2019-04-04/p-dd8a89de1a2e778e114add9f (context), brussels-road-works-implementing-decree-2019-04-04/p-3545b53a685f09a3a77e9b16 (cited), brussels-road-works-implementing-decree-2019-04-04/p-3a510a8eda572446286a27ed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ff6b0fe2-5536-42bb-829e-e66b9778228b","kind":"obligation","title":"Brussels ordinance of 3 May 2018 on works on the public road, art. 52 (simplified procedure): for a declared worksite exempt from special execution conditions no intervention of the road manager is required, and the declarant must complete the worksite on the same day as it starts","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-public-road-works-ordinance-2018","passageId":"p-62803eb56b32de6f839c90c6","quote":"Voor de bouwplaatsen die vrijgesteld zijn van bijzondere uitvoeringsvoorwaarden, is geen enkele interventie van de betrokken bestuurder vereist.\nDe aangever voltooit zijn bouwplaats op dezelfde dag als de dag waarop hij die bouwplaats opstart."},{"id":"e2","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-b774b981fd1356c7cd9919fe","quote":"Sous réserve de l'alinéa 2, sont dispensés de conditions particulières d'exécution les chantiers qui répondent aux conditions suivantes :\n1° Présenter une emprise située entièrement en dehors de la chaussée et de la piste cyclable et couvrir une zone de travail de maximum 50 m2;\n2° Etre exécuté en vingt-quatre heures maximum;\n3° Assurer le repavage ou, plus généralement, remettre le revêtement dans son état préalable au chantier, dans les cinq jours ouvrables de la fin des travaux ayant nécessité la réalisation du chantier, à la condition que, dans l'intervalle, la zone concernée soit franchissable.\nCette dispense n'est accordée à un même impétrant, au même endroit, que pour trois déclarations par trimestre."},{"id":"e3","sourceId":"brussels-road-works-implementing-decree-2019-04-04","passageId":"p-3545b53a685f09a3a77e9b16","quote":"L'ordonnance du 3 mai 2018 relative aux chantiers en voirie publique entre en vigueur le 1er octobre 2019, sauf en ce qui concerne les dispositions suivantes"}],"actor":{"text":"The declarant (aangever) of a worksite on the Brussels public road that is exempt from the execution permit and from special execution conditions.","evidenceIds":["e1"]},"action":{"text":"Complete the worksite on the same day as the day it is started; no intervention of the road manager concerned is required.","evidenceIds":["e1"]},"conditions":[{"text":"The worksite is exempt from special execution conditions; the exemption is set by art. 24 of the implementing decree of 4 April 2019 (recorded in lk-7b86797a): footprint wholly outside carriageway and cycle path with a work zone of at most 50 m², executed in at most twenty-four hours, surface restored within five working days, at most three declarations per quarter for the same applicant at the same place, plus the one-off interventions of decree art. 10, § 2.","evidenceIds":["e1","e2"]}],"timing":[{"text":"The worksite ends on the day it starts. The declaration itself is due at the latest on the starting day (art. 49, 2°; lk-ca781ef3).","evidenceIds":["e1"]},{"text":"Applies since 1 October 2019, when the ordinance entered into force (decree of 4 April 2019, art. 49, § 1); art. 52 is not among the provisions deferred to a later date.","evidenceIds":["e3"]}],"limitations":["Archived Justel text of the ordinance of 3 May 2018 (Dutch) and of the implementing decree of 4 April 2019 (French). Entry into force: art. 49, § 1 of the implementing decree of 4 April 2019 (archived, quoted) puts the ordinance in force on 1 October 2019, except Book II title 4 (coordination), the delegation to the Commission, art. 45, art. 62, the appeals book, art. 80, § 4, second paragraph, and part of art. 91, which take effect on a date still to be set (no such date is archived). The articles relied on here are not among those exceptions. Justel records no amendment of the ordinance in the archived copy; later amendments and the text in force on 16 December 2026 were not verified.","Art. 52 requires completion on the starting day, while decree art. 24, § 1, 2° allows execution in at most twenty-four hours; how the two fit together (for example a worksite starting in the evening) is not settled by the archived texts and stays unknown. The repaving term of five working days in decree art. 24 runs after the end of the works.","Scope context: Book III of the ordinance (execution duties, arts. 53 to 69) does not apply to worksites exempt from both the execution permit and special execution conditions, unless stated otherwise (art. 53, read); such worksites remain subject to the declaration duty (art. 47; lk-ca781ef3) and to provisions of Book III that expressly cover them, which were not inventoried.","No administrative fine in art. 81 was found that names art. 52 expressly; whether other provisions sanction a worksite lasting beyond the starting day was not established.","Check wording against the authentic Moniteur belge publication.","LR5 improvement 2026-12-16: split from lk-9a681e76-15af-468c-adfd-c95a13b17563 after two blind Opus reviews (run-lr5-opus-w21-1dd8-a and -b) found art. 52 an independent obligation listed as a condition; art. 53 scope (read) and the decree art. 24 exemption were added from the archived texts.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-road-works-implementing-decree-2019-04-04 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-9a681e76-15af-468c-adfd-c95a13b17563","evidenceIds":["e1"],"note":"Atomic successor holding the art. 52 simplified procedure."},{"type":"DEPENDS_ON","target":"lk-7b86797a-f34e-4dd6-aaa2-eb30c69abd32","evidenceIds":["e1","e2"],"note":"Decree art. 24 decides which worksites are exempt from special execution conditions."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### brussels-road-works-implementing-decree-2019-04-04 p-681c50a4a9f7b687ecc81a1b (cited by lk-5113d183-3bf4-4a92-9c2b-4339fda0173b, lk-ae7bda90-71ef-4cf4-aadd-7320459958d5)

```text
Art. 36. Circulation des véhicules de transport public et d'enlèvement des déchets ménagers
Un chantier ne peut perturber, directement ou indirectement, la circulation des véhicules de transport public et l'accessibilité à leurs arrêts et à leurs stations, ainsi que la circulation des véhicules d'enlèvement des déchets ménagers.
Si cette prescription ne peut pas être respectée, l'impétrant, ou l'impétrant-pilote en cas de chantier coordonné, requiert l'avis de la société concernée et le joint à sa demande d'autorisation d'exécution de chantier ou à son avis de démarrage de chantier si le chantier n'est pas soumis à autorisation. A défaut d'avis rendu dans les dix jours ouvrables de la demande, cette exigence est levée.
```

### brussels-road-works-implementing-decree-2019-04-04 p-29bb94a4656a6e71b33425b4 (cited by lk-5113d183-3bf4-4a92-9c2b-4339fda0173b, lk-ae7bda90-71ef-4cf4-aadd-7320459958d5)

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

### brussels-road-works-implementing-decree-2019-04-04 p-c3c60b9aabb1c152eaa64e1c (context by lk-5113d183-3bf4-4a92-9c2b-4339fda0173b)

```text
Art. 38. Circulation des usagers actifs
§ 1er. Lorsqu'un chantier interrompt un cheminement destiné aux usagers actifs, un couloir de contournement est mis en place, qui répond aux exigences listées à l'annexe 4, titre III, du présent arrêté.
Celles des conditions énoncées à l'annexe 4, titre III, auxquelles le cheminement que le chantier interrompt ne répond pas lui-même ne sont pas applicables dans le cadre du chantier.
Si les caractéristiques de la voirie et/ou du chantier ne permettent pas d'établir un couloir de contournement dans l'emprise du chantier, la circulation est déviée, au moyen de la signalisation routière imposée par le Code de la route :
1° en ce qui concerne les cyclistes, sur la chaussée;
2° en ce qui concerne les autres usagers actifs, sur le trottoir opposé ou, à défaut, sur une autre portion de la voirie.
§ 2. Lorsque le passage des engins de chantier ou la manutention des charges interfère avec la circulation des usagers de la voirie, des signaleurs sont positionnés de part et d'autre de tout endroit présentant un danger de manière à assurer la sécurité de ces usagers.
```

### brussels-roadworks-decree-2019-gazette-annexes p-027859691d3dfda1f6eec6e3 (context by lk-5113d183-3bf4-4a92-9c2b-4339fda0173b)

```text
§ 1er. L’emprise du chantier est isolée, en permanence, des espaces § 1. Het terrein van de bouwplaats wordt voortdurend afgesloten van
réservés à la circulation des usagers de la voirie. de voor weggebruikers voorbehouden ruimten.
Cet isolement est effectué par des barrières de clôture conformes aux Deze afsluiting gebeurt via omheiningen die voldoen aan de eisen
exigences listées à l’annexe 4, titre I, du présent arrêté. van bijlage 4, titel I, van dit besluit.
```

### brussels-roadworks-decree-2019-gazette-annexes p-003b5b8aba936478aae85743 (cited by lk-5113d183-3bf4-4a92-9c2b-4339fda0173b)

```text
§ 2. Sous réserve de ce que prévoient l’ordonnance et le présent arrêté § 2. Behoudens de bepalingen van de ordonnantie en dit besluit of
ou de ce qu’impose une autre disposition légale ou réglementaire, een andere wettelijke of regelgevende bepaling, is geen aanplakking
aucun affichage, de quelque nature que ce soit, n’est autorisé sur la toegestaan op de omheining van een bouwplaats.
clôture d’un chantier.
```

### brussels-roadworks-decree-2019-gazette-annexes p-c1f72e7d5fb1b595a39cfb23 (cited by lk-5113d183-3bf4-4a92-9c2b-4339fda0173b)

```text
§ 3. Il peut être dérogé à l’interdiction énoncée au § 2 aux conditions § 3. Er kan van het in § 2 genoemde verbod worden afgeweken onder
suivantes : de volgende voorwaarden:
1° La dérogation vise à utiliser les clôtures : 1° De afwijking is bedoeld om de omheiningen te gebruiken:
a) Comme dispositif d’information pouvant concerner le chantier a) Als inrichting voor informatie die betrekking kan hebben op de
et les objectifs poursuivis par celui-ci; bouwplaats en de doelstellingen ervan;
b) Comme dispositif d’information pouvant concerner l’accessibi- b) Als inrichting voor informatie die betrekking kan hebben op de
lité au sein et aux alentours de l’emprise du chantier; toegankelijkheid in en rond het terrein van de bouwplaats;
c) Comme support pour des œuvres d’art ou des reproductions c) Als drager voor kunstwerken of reproducties van kunstwerken;
d’œuvres d’art;
2° Les dispositifs mentionnés au 1° sont : 2° De in 1° vermelde inrichtingen zijn:
a) Majoritairement composés de matériaux recyclés; a) Grotendeels samengesteld uit gerecycleerde materialen;
b) Gérés afin d’être revalorisés après utilisation (réutilisation, b) Revaloriseerbaar na gebruik (hergebruik, recyclage, ...);
recyclage, ...) ;
3° La publicité commerciale est interdite; 3° Commerciële reclame is verboden;
4° Les clôtures dérogatoires ne peuvent pas : 4° De afwijkende omheiningen mogen:
a) S’écarter des exigences de l’annexe 4, titre I, relatives à la a) Niet afwijken van de eisen van bijlage 4, titel I, betreffende de
dimension des clôtures, à leur rigidité ou aux dimensions des dimensionering van de omheiningen, de stijfheid ervan en
logos; afmetingen van de logo’s;
b) Mettre en péril la lisibilité de la situation en voirie; b) De herkenbaarheid van de wegsituatie niet in gevaar brengen;
c) Causer un problème avec le contraste, la réflexion de la lumière, c) Geen probleem veroorzaken met het contrast, lichtreflectie, het
```

### brussels-roadworks-decree-2019-gazette-annexes p-aa884ea9980ebb2b80c09cff (context by lk-5113d183-3bf4-4a92-9c2b-4339fda0173b)

```text
l’usage des couleurs des dispositifs dérogatoires dans le contexte gebruik van kleuren van de afwijkende inrichtingen in de
urbain; stedelijke context;
d) Mettre en péril la sécurité des usagers de la voirie; d) De veiligheid van de weggebruikers niet in het gedrang
brengen;
e) Entraîner des nuisances complémentaires de quelque ordre que e) Geen extra overlast van welke aard dan ook met zich meebren-
ce soit (sonores, vibratoires, etc.). gen (lawaai, trillingen, enz.).
```

### brussels-road-works-implementing-decree-2019-04-04 p-657425483305795fa8dcb986 (context by lk-54d1b14b-cf03-42db-a896-b768f313d9d3)

```text
Art. 39. Horaires du chantier
§ 1er. Sous réserve des limitations qui peuvent être prévues dans l'autorisation d'exécution de chantier ou dans les conditions particulières d'exécution, les travaux autres que ceux visés aux paragraphes suivants ont lieu :
1° De 6 heures à 22 heures en continu pour :
a) les chantiers de niveau 1 ou 2 au sens de l'article 85 de l'ordonnance;
b) les chantiers programmés exécutés sur les voiries de classe A0 à A2 au sens de l'annexe 1 du présent arrêté;
c) les chantiers programmés exécutés sur les voiries de classe A3 au sens de l'annexe 1 du présent arrêté lorsqu'ils sont situés dans une zone d'hyper-coordination.
2° pendant minimum 7h30 en continu entre :
a) 7 heures et 19 heures pour les autres chantiers des impétrants institutionnels;
b) 6 heures et 22 heures pour les chantiers des impétrants non-institutionnels.
§ 2. Sous réserve des limitations qui peuvent être prévues dans l'autorisation d'exécution de chantier ou dans les conditions particulières d'exécution, les travaux suivants ont lieu dans les plages horaires suivantes :
1° Travaux en tunnel : de minuit à 6 heures, en continu;
2° Travaux aux lignes de tram à l'air libre : pendant minimum 7h30 en continu, soit entre 22 heures et 6 heures, soit entre 7 heures et 19 heures; si nécessaire, les travaux peuvent commencer dès 6 heures ou se terminer à 22 heures.
§ 3. En dérogation aux paragraphes précédents, un chantier peut exceptionnellement être exécuté 24 heures sur 24 dans l'une des hypothèses suivantes :
1° En cas d'urgence;
2° Lorsque cette autorisation est expressément accordée dans l'autorisation d'exécution de chantier après qu'il y a été expressément constaté que les travaux à exécuter entre 22 heures et 6 heures ne sont pas susceptibles de causer de nuisances sonores et/ou vibratoires.
§ 4. Sauf en cas d'urgence, le battage de pieux et de palplanches, le concassage de débris et l'utilisation de marteaux-piqueurs ne sont autorisés qu'entre 9 heures et 18 heures le dimanche et entre 7 heures et 18 heures les autres jours, sauf si l'autorisation d'exécution de chantier autorise expressément des horaires plus larges et qui respectent les limites prévues aux paragraphes précédents.
```

### brussels-road-works-implementing-decree-2019-04-04 p-cdc55ee8012da0243efcc159 (cited by lk-54d1b14b-cf03-42db-a896-b768f313d9d3)

```text
Art. 40. Interdiction d'exécution de chantier soumis à autorisation durant la période de fin d'année.
Sauf urgence ou dérogation accordée par l'administrateur dans l'autorisation d'exécution de chantier, un chantier soumis à autorisation ne peut pas se dérouler durant la période de fin d'année fixée par la Commission.
Si, en dehors des exceptions visées à l'alinéa 1er, un chantier n'est pas arrivé à son terme au moment où débute cette période de fin d'année, l'impétrant :
1° interrompt les travaux jusqu'à la fin de la période de fin d'année;
2° pendant la période de fin d'année, se conforme à l'invitation de l'administrateur de soit restaurer provisoirement la viabilité de la voirie, soit limiter autant que possible l'emprise du chantier dans le respect des obligations imposées par l'ordonnance, le présent arrêté et l'autorisation d'exécution de chantier.
```

### brussels-road-works-implementing-decree-2019-04-04 p-a2e3401c55042ec27595fa55 (context by lk-54d1b14b-cf03-42db-a896-b768f313d9d3, lk-adc7b0c5-d352-47ac-82ce-c7950679437f)

```text
Art. 41. Interdiction d'exécution de chantier coordonné durant trois ans
L'avis de délivrance de la décision levant l'interdiction visée à l'article 67 de l'ordonnance est affiché au plus tard 10 jours ouvrables à compter de la validation de la décision dans le système informatique et est conforme au modèle joint en annexe 6.
L'affiche est imprimée en noir sur papier blanc de format DIN A2. Elle est disposée en trottoir, parallèlement à celui-ci, à une hauteur de 1,50 mètre, au besoin sur une palissade ou sur un panneau sur piquet, et est maintenue en parfait état de visibilité et de lisibilité durant 6 jours ouvrables.
Une affiche est placée à chaque extrémité du périmètre concerné par la décision et, si ce périmètre fait plus de 100 m de longueur, au maximum tous les 100 mètres.
L'affiche est munie d'un code QR généré par le système informatique qui permet d'en localiser le positionnement; pour ce faire, le code QR est flashé lors de la mise en place et du retrait de chaque affiche.
A défaut de respecter les exigences qui précèdent, aucune autorisation d'exécution d'un chantier coordonné ne peut être délivrée.
TITRE 3. - MESURES D'OFFICE
```

### brussels-roadworks-decree-2019-gazette-annexes p-2ff84e32696285717241b7bb (context by lk-54d1b14b-cf03-42db-a896-b768f313d9d3)

```text
§ 4. Sauf en cas d’urgence, le battage de pieux et de palplanches, le § 4. Behalve in geval van dringende noodzakelijkheid, zijn het heien
concassage de débris et l’utilisation de marteaux-piqueurs ne sont van palen of damwanden, het vergruizen van puin of het gebruik van
autorisés qu’entre 9 heures et 18 heures le dimanche et entre 7 heures et pikhamers niet vergund tenzij tussen 9u en 18u op zondag en tussen 7u
18 heures les autres jours, sauf si l’autorisation d’exécution de chantier en 18u op andere dagen, behalve indien de uitvoeringsvergunning van
autorise expressément des horaires plus larges et qui respectent les de werf specifiek ruimere uren vergunt en die de voorziene begrenzin-
limites prévues aux paragraphes précédents. gen in voorgaande paragrafen respecteert,.
```

### brussels-roadworks-decree-2019-gazette-annexes p-c80d4272e852ed84996a179e (cited by lk-54d1b14b-cf03-42db-a896-b768f313d9d3)

```text
Art. 40. Interdiction d’exécution de chantier soumis à autorisation Art. 40. Verbod op de uitvoering van werken onderworpen aan een
durant la période de fin d’année. vergunning tijdens de eindejaarsperiode.
Sauf urgence ou dérogation accordée par l’administrateur dans Behalve dringende noodzakelijkheid of wanneer de bestuurder in de
l’autorisation d’exécution de chantier, un chantier soumis à autorisation uitvoeringsvergunning een afwijking heeft toegestaan, mogen vergun-
ne peut pas se dérouler durant la période de fin d’année fixée par la ningsplichtige werken niet plaatsvinden tijdens de door de Commissie
Commission. vastgestelde eindejaarsperiode.
Si, en dehors des exceptions visées à l’alinéa 1er, un chantier n’est pas Indien, behoudens de in het eerste lid genoemde uitzonderingen, een
arrivé à son terme au moment où débute cette période de fin d’année, bouwplaats bij aanvang van deze eindejaarsperiode nog niet is
l’impétrant : voltooid:
1° interrompt les travaux jusqu’à la fin de la période de fin d’année; 1° onderbreekt de verzoeker de werkzaamheden tot het einde van de
eindejaarsperiode;
2° pendant la période de fin d’année, se conforme à l’invitation de 2° geeft de verzoeker tijdens de eindejaars-periode gevolg aan het
l’administrateur de soit restaurer provisoirement la viabilité de la verzoek van de bestuurder om de leefbaarheid van de openbare weg
voirie, soit limiter autant que possible l’emprise du chantier dans le tijdelijk te herstellen of om de doorgang van het terrein van de
respect des obligations imposées par l’ordonnance, le présent arrêté et bouwplaats zoveel mogelijk te beperken overeenkomstig de verplich-
l’autorisation d’exécution de chantier. tingen uit hoofde van de ordonnantie, dit besluit en de uitvoeringsver-
gunning.
41260 MONITEUR BELGE — 29.04.2019 — BELGISCH STAATSBLAD
```

### brussels-roadworks-decree-2019-gazette-annexes p-85eb2cc2360ab96f348bf979 (context by lk-54d1b14b-cf03-42db-a896-b768f313d9d3)

```text
Art. 41. Interdiction d’exécution de chantier coordonné durant Art. 41. Verbod op uitvoering van gecoördineerde bouwplaats gedu-
trois ans rende drie jaar
L’avis de délivrance de la décision levant l’interdiction visée à Het bericht van de beslissing tot opheffing van het verbod van
l’article 67 de l’ordonnance est affiché au plus tard 10 jours ouvrables à artikel 67 van de ordonnantie wordt uiterlijk 10 werkdagen vanaf de
compter de la validation de la décision dans le système informatique et validering van de beslissing in het informaticasysteem geafficheerd en
est conforme au modèle joint en annexe 6. is in overeenstemming met het model in bijlage 6.
L’affiche est imprimée en noir sur papier blanc de format DIN A2. De affiche wordt in het zwart op wit papier van formaat DIN A2
Elle est disposée en trottoir, parallèlement à celui-ci, à une hauteur de gedrukt. Het wordt op het voetpad en gelijklopend ermee aangebracht,
1,50 mètre, au besoin sur une palissade ou sur un panneau sur piquet, op een hoogte van 1,50 meter, indien nodig op een schutting of op een
et est maintenue en parfait état de visibilité et de lisibilité durant 6 jours paal met paneel, en blijft goed zichtbaar en leesbaar tijdens 6
ouvrables. werkdagen.
Une affiche est placée à chaque extrémité du périmètre concerné par Er wordt een affiche geplaatst op elk uiterste van de perimeter
la décision et, si ce périmètre fait plus de 100 m de longueur, au waarop de beslissing betrekking heeft en, indien deze perimeter langer
maximum tous les 100 mètres. is dan 100, ten hoogste om de 100 meter.
L’affiche est munie d’un code QR généré par le système informatique De affiche is voorzien van een door het informaticasysteem gegene-
qui permet d’en localiser le positionnement; pour ce faire, le code QR reerde QR-code waarmee de positionering kan worden gelokaliseerd;
est flashé lors de la mise en place et du retrait de chaque affiche. hiervoor wordt de QR-code geflasht tijdens het aanbrengen en verwij-
deren van elk aanplakbiljet.
À défaut de respecter les exigences qui précèdent, aucune autorisa- Indien niet aan bovenstaande eisen wordt voldaan, kan er geen
tion d’exécution d’un chantier coordonné ne peut être délivrée. uitvoeringsvergunning voor een gecoördineerde bouwplaats worden
```

### brussels-public-road-code-2024 p-b08447dd3a2b2922382fe189 (context by lk-99ae4790-7439-4249-98d6-c686038d60cc)

```text
Art. 15. Bij overtreding van de bepalingen van de artikelen 11 tot 14 van dit besluit kan het voertuig met een wielklem worden geïmmobiliseerd.
HOOFDSTUK 4. - Lading
Afdeling 1. - Lading van voertuigen
Onderafdeling 1. - Algemene voorschriften
```

### brussels-public-road-code-2024 p-94d151ccc05b848c0d093765 (cited by lk-99ae4790-7439-4249-98d6-c686038d60cc, lk-cd843ca7-6425-4ca4-812b-7cec47fcf200)

```text
Art. 16.§ 1. De lading van een voertuig is zodanig geschikt dat ze bij normale wegomstandigheden :
1° de zichtbaarheid voor de bestuurder niet kan hinderen;
2° geen gevaar voor de bestuurder, de vervoerde personen en de andere weggebruikers kan vormen;
3° geen schade kan veroorzaken aan de openbare weg, zijn aanhorigheden, zijn kunstwerken of aan openbare of privéeigendommen;
4° niet op de openbare weg kan slepen of vallen;
5° de stabiliteit van het voertuig niet in het gedrang kan brengen;
6° de lichten, de reflectoren en het inschrijvingsnummer niet onzichtbaar kan maken.
Deze bepalingen gelden niet voor winterdienstvoertuigen wanneer de aard van hun opdracht het rechtvaardigt.
§ 2. Ladingen van graangewassen, vlas, stro, paarden- of veevoeder in bulk of in balen, zijn overdekt met een dekzeil of met een net. Deze bepaling geldt echter niet voor vervoer binnen een straal van 25 km van de plaats van lading, voor zover het niet langs een autosnelweg gebeurt.
§ 3. Bestaat de lading uit lange stukken, dan moeten deze onderling en ook aan het voertuig zo stevig vastgemaakt worden dat zij bij het schommelen niet buiten de grootste zijomtrek van het voertuig komen.
§ 4. Al wat dient om de lading vast te maken of te beschutten moet in goede staat zijn en correct worden gebruikt.
Elk onderdeel dat de lading omsluit, zoals een ketting, een dekzeil, een net, enz. moet de lading nauw omsluiten.
§ 5. De bestuurder van het voertuig neemt de nodige maatregelen om te voorkomen dat de lading, alsook al wat dient om de lading vast te maken of te beschutten, door lawaai de bestuurder zou hinderen, het publiek ongemak zou aandoen of de dieren zou doen schrikken.
§ 6. Indien zij- of achterdeuren bij uitzondering moeten openblijven, moeten zij zodanig vastgezet worden dat zij niet uitsteken buiten de grootste zijomtrek van het voertuig.
§ 7. [1 De massa]1 van de aan een fiets gekoppelde aanhangwagen mag niet meer bedragen dan 80 kg, inclusief lading en passagiers.
Een aanhangwagen met een massa van meer dan 80 kg mag evenwel gebruikt worden als deze voorzien is van een remsysteem dat automatisch in werking treedt als de fietser remt.
----------
(1)<BESL 2026-06-18/06, art. 6, 002; Inwerkingtreding : 09-07-2026>
Onderafdeling 2. - Afmetingen
```

### brussels-public-road-code-2024 p-6014fcfd94fdac03bf7afe08 (cited by lk-99ae4790-7439-4249-98d6-c686038d60cc, lk-cd843ca7-6425-4ca4-812b-7cec47fcf200)

```text
Art. 17.§ 1. De breedte van een beladen voertuig, gemeten met al de uitstekende delen inbegrepen, mag de volgende maxima niet te boven gaan :
1° auto, bespannen voertuig of de aanhangwagen ervan: 2,55 meter of 2,6 meter indien het voertuig een breedte heeft 2,6 meter overeenkomstig het Koninklijk besluit van 15 maart 1968 houdende algemeen reglement op de technische eisen waaraan de auto's, hun aanhangwagens en hun veiligheidstoebehoren moeten voldoen ; evenwel :
a) wanneer de lading bestaat uit graangewassen, vlas, stro, paarden- of veevoeder in bulk, met uitsluiting van de geperste balen, mag de breedte van het geladen voertuig 2,75 meter bedragen;
b) wanneer de lading is samengesteld zoals hierboven aangegeven en vervoerd wordt binnen straal van 25 km van de plaats van lading, mag de breedte van het geladen voertuig 3 meter bedragen;
2° in de onder a) en b) van punt 1° bepaalde gevallen mag geen enkele vaste steun zodanig geplaatst worden dat enig deel van die steun zich op meer dan 1,25 meter van het overlangse vlak van symmetrie van het voertuig bevindt;
3° de bepalingen van punt 1° gelden niet voor winterdienstvoertuigen wanneer de aard van hun opdracht het rechtvaardigt;
4° bromfiets met drie of vier wielen, drie- en vierwieler met of zonder motor of de aanhangwagen ervan : de breedte van de lading mag ten hoogste 0,30 meter meer bedragen dan de breedte van het niet beladen voertuig, met een volstrekt maximum van 2,50 meter;
5° handkar: 2,50 meter;
6° fiets: de breedte van een door een fiets getrokken aanhangwagen voor het vervoer van goederen mag niet meer bedragen dan 1,20 meter, gemeten met inbegrip van alle uitstekende delen;
7° motorfiets, zonder zijspanwagen of zijn aanhangwagen: 1,25 meter;
8° motorfiets met zijspanwagen: de breedte van de lading mag ten hoogste 0,30 meter meer bedragen dan de breedte van het niet-beladen voertuig [1 ;]1
[1 tweewielige bromfiets of hun aanhangwagen: de breedte van de lading mag niet meer bedragen dan 1,00 meter.]1
§ 2. In geen geval mag de lading van voren buiten het vooreinde van het voertuig, of indien het een bespannen voertuig is, buiten de kop van het gespan uitsteken.
Evenwel mag de lading van slepen die uitsluitend bestemd zijn voor het vervoer van auto's van voren ten hoogste 0,50 meter uitsteken.
§ 3. De lading van fietsen, bromfietsen, motorfietsen, drie- en vierwielers met of zonder motor en de bijhorende aanhangwagens mag van achteren niet meer dan 0,50 meter uitsteken buiten het voertuig of de aanhangwagen. De lengte van aanhangwagens, getrokken door rijwielen zonder motor, mag, lading inbegrepen, niet meer bedragen dan 2,50 meter.
§ 4. De lading van de andere voertuigen mag niet verder dan 1 meter buiten het achtereinde van het voertuig uitsteken.
Het uitstekende gedeelte mag evenwel neerkomen op:
1° 3 meter, wanneer een van deze voertuigen met lange ondeelbare stukken beladen is;
2° 1,50 meter, voor de ladingen van slepen die uitsluitend bestemd zijn voor het vervoer van auto's.
Deze bepalingen gelden niet voor winterdienstvoertuigen wanneer de aard van hun opdracht het rechtvaardigt.
```

### brussels-public-road-code-2024 p-0aee095ebe4a522e8c562983 (context by lk-99ae4790-7439-4249-98d6-c686038d60cc, lk-cd843ca7-6425-4ca4-812b-7cec47fcf200)

```text
Art. 19. § 1. De vergunning vermeldt de maatregelen die moeten genomen worden en om alle beschadiging van de openbare weg, van de aanhorigheden en kunstwerken ervan en van de aanpalende eigendommen te voorkomen.
§ 2. De minister van Openbare Werken of zijn gemachtigde kan, vooraleer een vergunning af te leveren, het storten van een borgsom vereisen. Door van een vergunning gebruik te maken verbindt de gebruiker zich ertoe de schade en de kosten te betalen die uit het vervoer kunnen voortvloeien.
Afdeling 3. - Allerhande bepalingen
```

### brussels-public-road-code-2024 p-13e7549d444d60ec1ff7f202 (cited by lk-99ae4790-7439-4249-98d6-c686038d60cc)

```text
Art. 20.§ 1 Bij overtreding van de bepalingen van de artikelen 16,17 en 18 van dit besluit, moet de bestuurder zijn voertuig afladen, uitspannen of bergen in de dichtstbijgelegen plaats, zo niet zal het voertuig opgehouden worden.
Dit is ook het geval bij overtreding van de bepalingen van het technisch reglement van de auto's betreffende [1 de maximale toegelaten massa of de massa"]1 in beladen toestand van de voertuigen.
§ 2 De artikelen 7, 11, [1 12 en 17]1van dit besluit gelden niet voor de voertuigen van de administratie die dienen voor het toezicht, de controle en het onderhoud van het wegennet, als zij onverenigbaar zijn met de aard of met de tijdelijke of vaste aanwending van het voertuig.
[1 § 3. Met uitzondering van artikel 4 en 5 is dit besluit niet van toepassing op prioritaire voertuigen die een prioritaire opdracht uitvoeren.
Artikelen 16 tot en met 18 zijn niet van toepassing op de voertuigen van de federale politie en lokale politie en van de krijgsmacht als die bepalingen onverenigbaar zijn met de aard of met de tijdelijke of vaste aanwending van het voertuig.
Artikelen 7 en 8 zijn niet van toepassing op de de bevoegde personen bedoeld in artikel 3, § 1, 2°, bij de uitoefening van hun opdracht, wanneer de aard van die opdracht dit rechtvaardigt en zij zich verplaatsen met een prioritair voertuig dat gebruikmaakt van blauwe lichten.]1
----------
(1)<BESL 2026-06-18/06, art. 8, 002; Inwerkingtreding : 09-07-2026>
```

### brussels-public-road-code-2024 p-3c9f3730c4123846a82daf57 (context by lk-99ae4790-7439-4249-98d6-c686038d60cc)

```text
Art. 21. Voertuigen met metalen rupsbanden mogen niet op de openbare weg rijden. Deze bepalingen gelden niet voor de voertuigen van de krijgsmacht.
HOOFDSTUK 5. - Technische voorschriften betreffende motorvoertuigen en de aanhangwagens ervan
Afdeling 1. - Drijfwerk, lawaai, rook
```

### brussels-public-road-code-2024 p-f368821688ec54215b77d170 (context by lk-99ae4790-7439-4249-98d6-c686038d60cc, lk-9f966df4-b54a-4ff1-b005-1501ba1fdccb, lk-cd843ca7-6425-4ca4-812b-7cec47fcf200)

```text
Art. 25. Het koninklijk besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en het gebruik van de openbare weg, wordt opgeheven.
```

### brussels-public-road-code-2024 p-c6188d3a919beb78120e861f (cited by lk-99ae4790-7439-4249-98d6-c686038d60cc, lk-9f966df4-b54a-4ff1-b005-1501ba1fdccb, lk-cd843ca7-6425-4ca4-812b-7cec47fcf200)

```text
Art. 26.Dit besluit treedt in werking op [1 1 juni 2027]1, met uitzondering van artikel 24, dat in werking treedt op de tiende dag na de bekendmaking van dit besluit in het Belgisch Staatsblad.
----------
(1)<BESL 2026-06-18/06, art. 11, 002; Inwerkingtreding : 09-07-2026>
```

### brussels-public-road-code-2024 p-7f28c5d71766005926f25b9c (context by lk-99ae4790-7439-4249-98d6-c686038d60cc, lk-9f966df4-b54a-4ff1-b005-1501ba1fdccb, lk-cd843ca7-6425-4ca4-812b-7cec47fcf200)

```text
Art. 27. De minister bevoegd voor Verkeersveiligheid en Vervoer over de Weg wordt belast met de uitvoering van dit besluit.
```

### brussels-road-works-implementing-decree-2019-04-04 p-dd8a89de1a2e778e114add9f (context by lk-9ba98842-8e9f-4fc4-818f-6dc6c0bf2897, lk-bda88f6e-c65f-4d2e-a5aa-3cf8a4d7828e, lk-ff6b0fe2-5536-42bb-829e-e66b9778228b)

```text
Art. 48. Disposition transitoire
Les dossiers de demande d'autorisation d'exécution de chantier qui ont fait l'objet d'un accusé de réception de dossier complet conformément à l'article 36 de l'ordonnance du 3 juillet 2008 relative aux chantiers en voirie sont instruits conformément aux dispositions de l'arrêté du Gouvernement de la Région de Bruxelles-Capitale du 30 janvier 2014 relatif à la coordination des chantiers en voirie exécutant le Livre II, Titre 4, CHAPITRE 1er et CHAPITRE 2, section 1re et section 2 de cette ordonnance. Pour le surplus, les dispositions du présent arrêté leur sont applicables.
```

### brussels-road-works-implementing-decree-2019-04-04 p-3545b53a685f09a3a77e9b16 (cited by lk-9ba98842-8e9f-4fc4-818f-6dc6c0bf2897, lk-bda88f6e-c65f-4d2e-a5aa-3cf8a4d7828e, lk-ff6b0fe2-5536-42bb-829e-e66b9778228b)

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

### brussels-road-works-implementing-decree-2019-04-04 p-3a510a8eda572446286a27ed (context by lk-9ba98842-8e9f-4fc4-818f-6dc6c0bf2897, lk-bda88f6e-c65f-4d2e-a5aa-3cf8a4d7828e, lk-ff6b0fe2-5536-42bb-829e-e66b9778228b)

```text
Art. 50. Le Ministre ayant la Mobilité dans ses attributions est chargé de l'exécution du présent arrêté.
ANNEXES.
Art. N.
(Image non reprise pour des raisons techniques, voir M.B. du 29-04-2019, p. 41263)
```

### brussels-roadworks-decree-2019-gazette-annexes p-29abf55df057efdf82a02a94 (context by lk-9ba98842-8e9f-4fc4-818f-6dc6c0bf2897)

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

### brussels-roadworks-decree-2019-gazette-annexes p-0c4d8ab0b61a42375adbc5ae (cited by lk-9ba98842-8e9f-4fc4-818f-6dc6c0bf2897)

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

### brussels-roadworks-decree-2019-gazette-annexes p-c9b1619366e665f504fdf46b (context by lk-9ba98842-8e9f-4fc4-818f-6dc6c0bf2897)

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

### brussels-public-road-code-2024 p-45d0567dfd7e6e1b8bf8fed3 (context by lk-9f966df4-b54a-4ff1-b005-1501ba1fdccb)

```text
Art. 4. § 1. De weggebruikers moeten onmiddellijk gevolg geven aan de bevelen van de bevoegde personen.
§ 2. Als bevelen worden onder andere beschouwd:
1° de arm recht opgestoken. Dit betekent dat alle weggebruikers moeten stoppen. Wie zich reeds op het kruispunt bevindt, moet het zo snel mogelijk vrijmaken;
2° de arm of de armen horizontaal uitgestrekt. Dit betekent dat de weggebruikers die naderen uit een richting die de arm of armen dwarsen, moeten stoppen;
3° het heen en weer zwaaien met een rood licht. Dit betekent dat de weggebruikers naar wie het licht gericht is, moeten stoppen.
§ 3. De bevelen gericht tot de in beweging zijnde weggebruikers mogen enkel gegeven worden door personen die de kentekens van hun functie dragen.
Die kentekens moeten zowel `s nachts als overdag te herkennen zijn.
§ 4. Elke bestuurder van een stilstaand of geparkeerd voertuig moet dit verplaatsen zodra hij daartoe door een bevoegd persoon aangemaand wordt.
Weigert de bestuurder of is hij afwezig, dan mag de bevoegde persoon ambtshalve voor de verplaatsing van het voertuig zorgen. De verplaatsing gebeurt op kosten van de bestuurder en de burgerlijk aansprakelijke personen, behalve wanneer de bestuurder afwezig is en het voertuig reglementair is geparkeerd.
Zonder het optreden van een bevoegd persoon kan dit recht in dezelfde omstandigheden, niet door een weggebruiker uitgeoefend worden.
§ 5. Elke weggebruiker die meer dan 15 jaar oud is moet zijn identiteitskaart of het als zodanig geldend bewijs overhandigen op elk door een bevoegd persoon geformuleerd verzoek naar aanleiding van een overtreding op dit besluit.
De in dit besluit bepaalde vrijstellingen, toelatingen en doorgangskaarten moeten worden overhandigd op elk door een bevoegd persoon geformuleerd verzoek.
Afdeling 5. - Aanwijzingen van signaalgevers
```

### brussels-public-road-code-2024 p-fcdb5c755f3298d55eb53cbc (cited by lk-9f966df4-b54a-4ff1-b005-1501ba1fdccb)

```text
Art. 5. § 1. De weggebruikers moeten onmiddellijk gevolg geven aan de aanwijzingen van de signaalgevers.
§ 2. De signaalgevers mogen aanwijzingen geven aan de weggebruikers om de veiligheid te verzekeren:
1° van het personeel van de werken op de openbare weg door de werfopzichters;
2° van uitzonderlijke voertuigen, door de begeleiders en de verkeerscoördinators.
§ 3. Met het oog op het verzekeren van een vlotte doorstroming en veilig verkeer mogen de signaalgevers de volgende aanwijzingen geven:
1° het verkeer stilleggen;
2° het verkeer omleiden via een andere reisweg.
§ 4. De signaalgevers moeten:
1° een retro-reflecterende veiligheidsvest dragen met de vermelding "signaalgever" of "signaleur" op de voorkant en de achterkant en uitgerust zijn met een schijf waarop het verkeersbord C3 afgebeeld is of met het in artikel 4, § 2, 3° van de Federale Code van de openbare weg bedoelde rood licht;
2° voor de werfopzichter, minstens 18 jaar oud zijn.
§ 5. Zij mogen op plaatsen waar het verkeer geregeld wordt door verkeerslichten, op autowegen en op autosnelwegen en op de opritten en afritten ervan geen aanwijzingen geven.
HOOFDSTUK 2. - Algemene regels voor het gebruik van de openbare weg
Afdeling 1. - Algemene gedragsregels voor de weggebruikers
```

### brussels-public-road-code-2024 p-498e0d7e8a7350900093648d (context by lk-9f966df4-b54a-4ff1-b005-1501ba1fdccb)

```text
Art. 6. De weggebruiker moet alle maatregelen treffen waardoor beschadiging van de weg vermeden kan worden. Hiertoe moeten de bestuurders, hetzij hun snelheid matigen of de lading van hun voertuig verminderen, hetzij een andere weg volgen.
Afdeling 2. - Snelheidsbeperkingen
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

### brussels-roadworks-decree-2019-gazette-annexes p-3d031aa7b9f9882b85b46a34 (context by lk-ae7bda90-71ef-4cf4-aadd-7320459958d5)

```text
Art. 2. Habilitation Art. 2. Machtiging
Les missions d’administrateur qui incombent à la Région de De opdrachten van de bestuurder die het Brussels Hoofdstedelijk
Bruxelles-Capitale sont exercées par la Direction Coordination des Gewest toekomen worden door de Directie Coördinatie van de
Chantiers de Bruxelles Mobilité. Bouwplaatsen van Brussel Mobiliteit uitgeoefend.
```

### brussels-roadworks-decree-2019-gazette-annexes p-beb6e2c8a3e25ba1809cd722 (cited by lk-ae7bda90-71ef-4cf4-aadd-7320459958d5)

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

### brussels-roadworks-decree-2019-gazette-annexes p-26c2e835144c9d0acd0c51b8 (context by lk-ae7bda90-71ef-4cf4-aadd-7320459958d5)

```text
Art. 4. Organisation et fonctionnement Art. 4. Organisatie en uitwerking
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

### brussels-public-road-code-2024 p-00285fc7c5d851576fc196d5 (cited by lk-cd843ca7-6425-4ca4-812b-7cec47fcf200)

```text
§ 5. De hoogte van een beladen voertuig mag niet meer dan 4 meter bedragen.
Die van een rijwiel zonder motor mag, lading inbegrepen, niet meer dan 2,50 meter bedragen.
§ 6. De lading van een voortbewegingstoestel mag niet meer dan 0,50 meter vooraan en achteraan en 0,30 meter aan elke kant overschrijden.
De hoogte van een beladen voortbewegingstoestel mag niet meer dan 2,50 meter [1 bedragen]1.
----------
(1)<BESL 2026-06-18/06, art. 7, 002; Inwerkingtreding : 09-07-2026>
Onderafdeling 3. - Signalisatie
```

### brussels-public-road-code-2024 p-e0ca02d71bce4ed61f081b84 (cited by lk-cd843ca7-6425-4ca4-812b-7cec47fcf200)

```text
Art. 18. § 1. Als de voertuigen niet verlicht moeten zijn worden de ladingen die meer dan één meter buiten het achtereinde van het voertuig uitsteken, gesignaleerd door een vierkantig bord dat zo aan het grootste uitstekende gedeelte van de lading bevestigd wordt dat het zich bestendig in een verticaal vlak loodrecht op het langsvlak door het midden van het voertuig bevindt. Dit bord heeft een zijde van 0,50 meter en is in afwisselende rode en witte strepen van ongeveer 75 mm breed geschilderd. Een diagonaallijn van het vierkant is rood. De rode strepen moeten voorzien zijn van retro-reflecterende producten.
§ 2. Als de voertuigen verlicht moeten zijn worden de ladingen die meer dan één meter buiten het achtereinde van het voertuig uitsteken, gesignaleerd door het hierboven beschreven bord, aangevuld met een naar achteren gericht rood licht, en een oranje reflector aan elke zijkant.
Het hoogste punt van het lichtdoorlatende of weerkaatsend gedeelte van de voor het signaleren van het achtereinde van een lading gebezigde middelen mag zich op niet meer dan 1,60 meter boven de grond bevinden.
Het laagste punt ervan mag zich op niet minder dan 0,40 meter boven de grond bevinden.
Bovendien :
1° bij een voertuig dat krachtens het technisch reglement van de auto's zijreflectoren moet voeren, moeten één of meerdere supplementaire oranje zijreflectoren op de lading aangebracht worden wanneer de afstand tussen de buitenrand van de reflector die het grootste uitstekende gedeelte van de lading signaleert, en de buitenrand van de achterste reflector van het voertuig, groter is dan 3 meter en in geen geval mag de afstand tussen de buitenranden van twee opeenvolgende reflectoren groter zijn dan 3 meter.
2° bij een voertuig dat krachtens het technisch reglement van de auto's geen zijreflectoren moet voeren, mogen één of meer oranje zijreflectoren op de lading aangebracht worden ;
3° wanneer het voertuig verlicht moet zijn, moeten de ladingen die zodanig buiten de zijkant van het voertuig komen dat hun uiterste zijkant zich op meer dan 0,40 meter van de buitenrand van het lichtdoorlatende gedeelte van het standlicht bevindt, door omtreklichten en reflectoren gesignaleerd worden.
De lichten en reflectoren die aan de voorzijde zichtbaar zijn moeten wit zijn, deze die aan de achterzijde zichtbaar zijn, moeten rood zijn.
Het lichtdoorlatende of het lichtweerkaatsende gedeelte van deze lichten of reflectoren bevindt zich op minder dan 0,40 meter van het uitstekende gedeelte.
Afdeling 2. - Uitzonderlijk vervoer
```

### brussels-public-road-works-ordinance-2018 p-a607ef15341492e5f56abca9 (context by lk-ff6b0fe2-5536-42bb-829e-e66b9778228b)

```text
Art. 51. Uiterlijk de werkdag die volgt op de indiening van de uitvoeringsverklaring waarin er sprake is van een spoed-procedure, kan de betrokken bestuurder de grond van de ingeroepen spoed betwisten.
In dit geval, beveelt hij de verzoeker de bouwplaats stil te leggen en, zo er redenen zijn die dat rechtvaardigen, het terrein van de bouwplaats en zijn directe omgeving in hun oorspronkelijke staat te herstellen binnen de termijn die hij vaststelt ; bij gebrek daaraan, kan de bestuurder van ambtswege voorzien in de uitvoering van de werken ten laste en op kosten en risico van de verzoeker.
Voor het overige, wordt de procedure voortgezet overeenkomstig de gewone procedure, onder voorbehoud van het feit dat, in geval van toepassing van het tweede lid door de bestuurder, de betrokken verzoeker de zaak aanhangig kan maken bij het Arbitragecomit�.
Vereenvoudigde procedure
```

### brussels-public-road-works-ordinance-2018 p-62803eb56b32de6f839c90c6 (cited by lk-ff6b0fe2-5536-42bb-829e-e66b9778228b)

```text
Art. 52. Voor de bouwplaatsen die vrijgesteld zijn van bijzondere uitvoeringsvoorwaarden, is geen enkele interventie van de betrokken bestuurder vereist.
De aangever voltooit zijn bouwplaats op dezelfde dag als de dag waarop hij die bouwplaats opstart.
BOEK III. - UITVOERING VAN EEN BOUWPLAATS
TITEL 1. - Algemene bepalingen
Toepassingsgebied
```

### brussels-public-road-works-ordinance-2018 p-94b97f2d540930087f62017f (context by lk-ff6b0fe2-5536-42bb-829e-e66b9778228b)

```text
Art. 53. Behoudens andersluidende vermelding zijn de bepalingen van dit Boek niet toepasselijk op de bouwplaatsen die zijn vrijgesteld van uitvoeringsvergunning en van bijzondere uitvoeringsvoorwaarden.
Terminologie
```

### brussels-road-works-implementing-decree-2019-04-04 p-b2ea597fe431a8a735bf41af (context by lk-ff6b0fe2-5536-42bb-829e-e66b9778228b)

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

### brussels-road-works-implementing-decree-2019-04-04 p-b774b981fd1356c7cd9919fe (cited by lk-ff6b0fe2-5536-42bb-829e-e66b9778228b)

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

### brussels-road-works-implementing-decree-2019-04-04 p-040749da36fb7d940c0050d3 (context by lk-ff6b0fe2-5536-42bb-829e-e66b9778228b)

```text
Art. 25. Obligation générale de sécurité et de praticabilité
Les impétrants se conforment aux obligations que leur impose le présent Livre en assurant, en toutes circonstances, la sécurité des usagers et des riverains de la voirie.
En outre, les impétrants placent toute la signalisation et tous les panneaux d'information de manière à ne pas gêner les usagers et les riverains de la voirie ou, à tout le moins, à limiter autant que possible la gêne occasionnée.
TITRE 2. - OBLIGATIONS DE CHANTIER
CHAPITRE 1er. . - Avant le début du chantier
Section 1ère. - Information active
```

