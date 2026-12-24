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
  "seconds": 12.7,
  "detail": "run by the remote factory executor at dd2fc10262920b7fcb78ae78549dd58ea8fb5b23"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.7,
  "detail": "run by the remote factory executor at dd2fc10262920b7fcb78ae78549dd58ea8fb5b23"
 }
]
```

## lk-6ba45adc-d2ba-4d47-8bb9-443977e04b71

- inputSha256: `8d3783f7b7373388a54a02f34d76edffb0f121b28568a5faff426f0998c5c964`
- dependencyDigests: `{"lk-33d30d1c-1af4-4f11-8643-afda8253d24f": "de8f47c29915bc47de79313b2abdf67289880da43b2836daebfad8b16f877cb6"}`
- passages: walloon-worksite-signalling-decree-2020/p-9ea844d37269a374b97995ea (context), walloon-worksite-signalling-decree-2020/p-d27fe2d53e57eb810eafce51 (cited), walloon-worksite-signalling-decree-2020/p-a812a70fd0faa8079d4e9214 (context), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-50bf46de0b08edf3b68131b9 (context), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-c5c5255fe54fb54356153af5 (cited), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-6503517099f8168cf958f953 (context), walloon-worksite-signalling-decree-2020/p-f70259084ced33af36e87607 (context), walloon-worksite-signalling-decree-2020/p-70e9d5bce4b787b270be14a3 (cited), walloon-worksite-signalling-decree-2020/p-dd0a394e64a459594b089656 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6ba45adc-d2ba-4d47-8bb9-443977e04b71","kind":"obligation","title":"Walloon government decree of 16 December 2020 on signalling works, art. 54: past category 4 works that make pedestrians, cyclists and moped riders leave the pavement or cycle path, F47 stands about 25 m after the end and the yellow-on-black board with the name and telephone number of the person responsible at most 30 m after it, in characters of at least 0.06 m","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-d27fe2d53e57eb810eafce51","quote":"Het verkeersbord F47 wordt geplaatst op ongeveer 25 m voorbij het einde van het werk van 4e categorie"},{"id":"e2","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-d27fe2d53e57eb810eafce51","quote":"Het bord waarop in het geel, op een zwarte achtergrond, de naam staat van de verantwoordelijke voor de signalisatie en diens telefoonnummer, wordt maximum 30 m na afloop van het werk geplaatst. De letters en cijfers op dit bord hebben een hoogte van ten minste 0,06 m."},{"id":"e3","sourceId":"walloon-road-supervision-signalling-decree-2007-12-19-fr","passageId":"p-c5c5255fe54fb54356153af5","quote":"La signalisation des chantiers établis sur la voie publique incombe à celui qui exécute les travaux."},{"id":"e4","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-70e9d5bce4b787b270be14a3","quote":"Dit besluit treedt in werking op 1 maart 2021."}],"actor":{"text":"Whoever carries out works on the public road in the Walloon Region.","evidenceIds":["e3"]},"action":{"text":"Place the F47 sign and the name board.","evidenceIds":["e1","e2"]},"timing":[{"text":"In force since 1 March 2021.","evidenceIds":["e4"]}],"quantities":[{"text":"F47 at about 25 m; board at most 30 m after the end; characters at least 0.06 m high.","evidenceIds":["e1","e2"]}],"limitations":["Read on the archived Dutch Justel consolidation (text updated to 18 November 2024). The French version is not archived: on 24 December 2026 Justel answered the request for it with a CAPTCHA page, which was not bypassed; it is listed for download through the hosted acquisition. The Dutch text has visible drafting and translation slips elsewhere (arts. 9 and 68, § 2), so compare the French text before relying on the wording.","The decree refers to signs of the 1975 Road Code, which the Walloon decree of 17 July 2025 repeals from 1 June 2027 (regulatory register). How those references read from that date was not researched.","The authorisation of the 2007 decree, art. 10, § 2, may add signs or adapt the speed limit; it was not possible to read any individual authorisation or municipal rule.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"legalValidity":{"entryIntoForce":{"status":"KNOWN","value":"2021-03-01","evidenceIds":["e4"]},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; amendments after the archived version were not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"DEPENDS_ON","target":"lk-33d30d1c-1af4-4f11-8643-afda8253d24f","evidenceIds":["e1"],"note":"Applies to the works of arts. 51 to 53."}]}
```

## lk-6cac5643-9e2c-45fd-a070-022b27ad31f1

- inputSha256: `30801b3bbaa5de29eb2cfbf8d9daca169f332ca360a07c6114618ea02ad30af6`
- dependencyDigests: `{"lk-1d44f1df-10d2-424b-b8e9-0eeb4c6c887d": "f86bd73acdd768033531f7790578ab3a4335b33643eaa4f07af4f9ff9be78286", "lk-33d30d1c-1af4-4f11-8643-afda8253d24f": "de8f47c29915bc47de79313b2abdf67289880da43b2836daebfad8b16f877cb6", "lk-b1778c04-481f-49fe-b21e-37a4181deeff": "f3b3a546971f53b73b983575f3241945e5abc8492493b1d66a26802ed6e1b681"}`
- passages: walloon-worksite-signalling-decree-2020/p-68f803e141b406415c219f33 (context), walloon-worksite-signalling-decree-2020/p-2cb2801a44ab8afd1a4b68f3 (cited), walloon-worksite-signalling-decree-2020/p-022497280784214a7ce887e2 (context), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-50bf46de0b08edf3b68131b9 (context), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-c5c5255fe54fb54356153af5 (cited), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-6503517099f8168cf958f953 (context), walloon-worksite-signalling-decree-2020/p-f70259084ced33af36e87607 (context), walloon-worksite-signalling-decree-2020/p-70e9d5bce4b787b270be14a3 (cited), walloon-worksite-signalling-decree-2020/p-dd0a394e64a459594b089656 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6cac5643-9e2c-45fd-a070-022b27ad31f1","kind":"exception","title":"Walloon government decree of 16 December 2020 on signalling works, art. 61: daytime-only works (category 5) off the carriageway on roads of at most 50 km/h that endanger pedestrians, cyclists or moped riders follow chapters X and XII, without lighting","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-2cb2801a44ab8afd1a4b68f3","quote":"De signalisatie bedoeld in de hoofdstukken 10 en 12 is van toepassing voor werken van 5e categorie overdag alleen op openbare wegen waar de maximum toegelaten snelheid lager is dan of gelijk aan 50 km/u, die ingeplant zijn buiten de rijbaan maar die een gevaar betekenen voor de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen."},{"id":"e2","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-2cb2801a44ab8afd1a4b68f3","quote":"Evenwel is geen verlichting vereist."},{"id":"e3","sourceId":"walloon-road-supervision-signalling-decree-2007-12-19-fr","passageId":"p-c5c5255fe54fb54356153af5","quote":"La signalisation des chantiers établis sur la voie publique incombe à celui qui exécute les travaux."},{"id":"e4","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-70e9d5bce4b787b270be14a3","quote":"Dit besluit treedt in werking op 1 maart 2021."}],"actor":{"text":"Whoever carries out works on the public road in the Walloon Region.","evidenceIds":["e3"]},"action":{"text":"Apply the signalling of chapters X (arts. 51 to 54) and XII (art. 56).","evidenceIds":["e1"]},"exceptions":[{"text":"No lighting is required.","evidenceIds":["e2"]}],"timing":[{"text":"In force since 1 March 2021.","evidenceIds":["e4"]}],"limitations":["The article names chapters X and XII, not chapter XI (art. 55, works that leave the path open); whether \"10 en 12\" stands for \"10 to 12\" is unknown.","Read on the archived Dutch Justel consolidation (text updated to 18 November 2024). The French version is not archived: on 24 December 2026 Justel answered the request for it with a CAPTCHA page, which was not bypassed; it is listed for download through the hosted acquisition. The Dutch text has visible drafting and translation slips elsewhere (arts. 9 and 68, § 2), so compare the French text before relying on the wording.","The decree refers to signs of the 1975 Road Code, which the Walloon decree of 17 July 2025 repeals from 1 June 2027 (regulatory register). How those references read from that date was not researched.","The authorisation of the 2007 decree, art. 10, § 2, may add signs or adapt the speed limit; it was not possible to read any individual authorisation or municipal rule.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"legalValidity":{"entryIntoForce":{"status":"KNOWN","value":"2021-03-01","evidenceIds":["e4"]},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; amendments after the archived version were not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"EXCEPTION_TO","target":"lk-33d30d1c-1af4-4f11-8643-afda8253d24f","evidenceIds":["e2"],"note":"Waives the lighting of arts. 52 and 53."},{"type":"EXCEPTION_TO","target":"lk-1d44f1df-10d2-424b-b8e9-0eeb4c6c887d","evidenceIds":["e2"],"note":"Waives the lighting of art. 56."},{"type":"DEPENDS_ON","target":"lk-b1778c04-481f-49fe-b21e-37a4181deeff","evidenceIds":["e1"],"note":"Category 5 is defined in art. 18, 5°."}]}
```

## lk-6d80fe57-c9f4-4382-8b25-6f02d8c1cc9a

- inputSha256: `1335a8452ebbd04ba76cea3c5871e0512ce2f55bcac876b1756841d1e65aa243`
- dependencyDigests: `{"lk-573d05ae-19e4-4d39-8bdb-321d0451a3cd": "69742a3234074c70603a452a518a396c5c73b134cd35db85cdaffbd5d0adc19c", "lk-b1778c04-481f-49fe-b21e-37a4181deeff": "f3b3a546971f53b73b983575f3241945e5abc8492493b1d66a26802ed6e1b681"}`
- passages: walloon-worksite-signalling-decree-2020/p-feda4880729267aacbd013f8 (context), walloon-worksite-signalling-decree-2020/p-066ca7623262c3f43c8e4ce6 (cited), walloon-worksite-signalling-decree-2020/p-01a91e73c25f345f8a420354 (context), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-50bf46de0b08edf3b68131b9 (context), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-c5c5255fe54fb54356153af5 (cited), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-6503517099f8168cf958f953 (context), walloon-worksite-signalling-decree-2020/p-f70259084ced33af36e87607 (context), walloon-worksite-signalling-decree-2020/p-70e9d5bce4b787b270be14a3 (cited), walloon-worksite-signalling-decree-2020/p-dd0a394e64a459594b089656 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6d80fe57-c9f4-4382-8b25-6f02d8c1cc9a","kind":"reference","title":"Walloon government decree of 16 December 2020 on signalling works, art. 58: daytime-only works (category 5) that hardly hinder traffic on motorways and roads above 90 km/h follow the category 1 signalling of chapters IV and V, with a lamp on the A31 that works by day; guidance and side signalling need no lighting and type IId cones may be used","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-066ca7623262c3f43c8e4ce6","quote":"De signalisatie bedoeld in de hoofdstukken 4 en 5 is van toepassing voor werken van 5e categorie overdag alleen op de autosnelwegen en op andere openbare wegen waar de maximum toegelaten snelheid hoger is dan 90 km/u, waarbij het verkeer weinig wordt gehinderd."},{"id":"e2","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-066ca7623262c3f43c8e4ce6","quote":"1° het A31-verkeersbord wordt omgeven door een lamp die overdag in werking is;"},{"id":"e3","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-066ca7623262c3f43c8e4ce6","quote":"en van het werk zelf, niet verlicht zijn."},{"id":"e4","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-066ca7623262c3f43c8e4ce6","quote":"is het gebruik van verkeerskegels van type IId als bedoeld in bijlage 2 toegestaan voor zijdelingse signalisatie;\n4° zijn de tijdelijke overlangse voorlopige markeringen niet nodig."},{"id":"e5","sourceId":"walloon-road-supervision-signalling-decree-2007-12-19-fr","passageId":"p-c5c5255fe54fb54356153af5","quote":"La signalisation des chantiers établis sur la voie publique incombe à celui qui exécute les travaux."},{"id":"e6","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-70e9d5bce4b787b270be14a3","quote":"Dit besluit treedt in werking op 1 maart 2021."},{"id":"e7","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-066ca7623262c3f43c8e4ce6","quote":"(1)<BWG 2024-06-06/35, art. 22, 002; Inwerkingtreding : 28-11-2024>"}],"actor":{"text":"Whoever carries out works on the public road in the Walloon Region.","evidenceIds":["e5"]},"action":{"text":"Apply the signalling of chapters IV and V, with a lamp working by day on the A31 sign.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"Guidance, side signalling and corridor separation need not be lit.","evidenceIds":["e3"]},{"text":"Type IId cones may be used for side signalling and provisional lane markings are not needed.","evidenceIds":["e4"]}],"timing":[{"text":"The decree has applied since 1 March 2021; the current wording of this article since 28 November 2024.","evidenceIds":["e6","e7"]}],"limitations":["The Dutch wording \"moeten ... niet verlicht zijn\" is read as \"need not be lit\", in line with arts. 57, 59 and 60.","Read on the archived Dutch Justel consolidation (text updated to 18 November 2024). The French version is not archived: on 24 December 2026 Justel answered the request for it with a CAPTCHA page, which was not bypassed; it is listed for download through the hosted acquisition. The Dutch text has visible drafting and translation slips elsewhere (arts. 9 and 68, § 2), so compare the French text before relying on the wording.","The decree refers to signs of the 1975 Road Code, which the Walloon decree of 17 July 2025 repeals from 1 June 2027 (regulatory register). How those references read from that date was not researched.","The article was amended by the Walloon government decree of 6 June 2024, in force 28 November 2024 according to the Justel note; that decree is not archived and the earlier wording was not compared.","The authorisation of the 2007 decree, art. 10, § 2, may add signs or adapt the speed limit; it was not possible to read any individual authorisation or municipal rule.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"legalValidity":{"entryIntoForce":{"status":"KNOWN","value":"2021-03-01","evidenceIds":["e6"]},"applicationFrom":{"status":"KNOWN","value":"2024-11-28","evidenceIds":["e7"],"note":"Date of the current wording of the article according to the Justel amendment note."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; amendments after the archived version were not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"DEPENDS_ON","target":"lk-b1778c04-481f-49fe-b21e-37a4181deeff","evidenceIds":["e1"],"note":"Category 5 is defined in art. 18, 5°."},{"type":"DEPENDS_ON","target":"lk-573d05ae-19e4-4d39-8bdb-321d0451a3cd","evidenceIds":["e1"],"note":"Art. 27 is in chapter IV."}]}
```

## lk-837506ad-9a63-4ff5-89fa-14760c4ae30c

- inputSha256: `f56111a84084979d9ee2d8a78a85f68944b7805b848264ff0537b84504edb416`
- dependencyDigests: `{"lk-f2d574c6-35f9-462d-9f56-69c7c93e64c9": "451bc95d9ae58c63576ceec2d4cf0adb25dda11a8f13dfc1b3fadd58d8c37247"}`
- passages: walloon-worksite-signalling-decree-2020/p-eacd28d115750989af3d293a (context), walloon-worksite-signalling-decree-2020/p-843974ca46ad11f5a2b31159 (cited), walloon-worksite-signalling-decree-2020/p-3c4fa38992d0bf30ab28e3cc (context), walloon-worksite-signalling-decree-2020/p-338d32ed48f638792c491aa3 (context), walloon-worksite-signalling-decree-2020/p-2fd7af54f266e265b9ace7f3 (cited), walloon-worksite-signalling-decree-2020/p-fc3b42fbad7322320da1c863 (context), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-50bf46de0b08edf3b68131b9 (context), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-c5c5255fe54fb54356153af5 (cited), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-6503517099f8168cf958f953 (context), walloon-worksite-signalling-decree-2020/p-f70259084ced33af36e87607 (context), walloon-worksite-signalling-decree-2020/p-70e9d5bce4b787b270be14a3 (cited), walloon-worksite-signalling-decree-2020/p-dd0a394e64a459594b089656 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-837506ad-9a63-4ff5-89fa-14760c4ae30c","kind":"obligation","title":"Walloon government decree of 16 December 2020 on signalling works, arts. 37 and 41: along category 2 works side markers of type IIc stand at most 30 m apart; where pedestrians, cyclists and moped riders must use the carriageway, a corridor of at least 1.50 m (one kind of user) or 2 m (shared) separates them from traffic and from the works, reducible to 1 m where the layout allows no more","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-843974ca46ad11f5a2b31159","quote":"De zijdelingse afbakening van werken van 2e categorie die het verkeer sterk hinderen, wordt aangebracht door middel van de middelen van type IIc bedoeld in bijlage 2."},{"id":"e2","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-2fd7af54f266e265b9ace7f3","quote":"De in artikel 37 bedoelde zijdelingse signalisatie is van toepassing op werken 2e categorie die het verkeer weinig hinderen."},{"id":"e3","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-843974ca46ad11f5a2b31159","quote":"Deze afbakeningsmiddelen zijn ten hoogste 30 m van elkaar verwijderd."},{"id":"e4","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-843974ca46ad11f5a2b31159","quote":"Indien de inplanting van het werk de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen noodzaakt het trottoir of het fietspad te verlaten en de rijbaan te volgen, wordt langsheen het werk een gang aangebracht van ten minste:"},{"id":"e5","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-843974ca46ad11f5a2b31159","quote":"1° 1,50 m wanneer slechts één van de categorieën van weggebruikers er gebruik van maakt;"},{"id":"e6","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-843974ca46ad11f5a2b31159","quote":"2° 2 m wanneer zowel voetgangers, fietsers als bestuurders van tweewielige bromfietsen er samen gebruik van maken."},{"id":"e7","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-843974ca46ad11f5a2b31159","quote":"Wanneer dit vanwege de configuratie van de plaatsgesteldheid niet mogelijk is, mag de breedte van de gang teruggebracht worden tot 1 m."},{"id":"e8","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-843974ca46ad11f5a2b31159","quote":"scheidt van het werk zelf aangebracht, over de volledige lengte hetzij door een voldoende stevige inrichting hetzij door een beschermnet, en op een gepaste manier verlicht."},{"id":"e9","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-843974ca46ad11f5a2b31159","quote":"scheidt van dat van de andere weggebruikers, aangebracht en verlicht overeenkomstig de bepalingen van"},{"id":"e10","sourceId":"walloon-road-supervision-signalling-decree-2007-12-19-fr","passageId":"p-c5c5255fe54fb54356153af5","quote":"La signalisation des chantiers établis sur la voie publique incombe à celui qui exécute les travaux."},{"id":"e11","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-70e9d5bce4b787b270be14a3","quote":"Dit besluit treedt in werking op 1 maart 2021."}],"actor":{"text":"Whoever carries out works on the public road in the Walloon Region.","evidenceIds":["e10"]},"action":{"text":"Place the side markers and, where needed, the separated corridor.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"The corridor is needed where the works force pedestrians, cyclists and moped riders to leave the pavement or cycle path for the carriageway.","evidenceIds":["e4"]},{"text":"The corridor is marked off and lit on the traffic side, and separated from the works over its whole length by a sufficiently rigid device or a protective net, suitably lit.","evidenceIds":["e9","e8"]},{"text":"Art. 41 applies the same rules to works that hardly hinder traffic.","evidenceIds":["e2"]}],"exceptions":[{"text":"Where the layout makes the width impossible, the corridor may be reduced to 1 m.","evidenceIds":["e7"]}],"timing":[{"text":"In force since 1 March 2021.","evidenceIds":["e11"]}],"quantities":[{"text":"Side markers at most 30 m apart.","evidenceIds":["e3"]},{"text":"Corridor at least 1.50 m for one kind of user, 2 m when pedestrians, cyclists and moped riders share it, never less than 1 m.","evidenceIds":["e5","e6","e7"]}],"limitations":["Read on the archived Dutch Justel consolidation (text updated to 18 November 2024). The French version is not archived: on 24 December 2026 Justel answered the request for it with a CAPTCHA page, which was not bypassed; it is listed for download through the hosted acquisition. The Dutch text has visible drafting and translation slips elsewhere (arts. 9 and 68, § 2), so compare the French text before relying on the wording.","The decree refers to signs of the 1975 Road Code, which the Walloon decree of 17 July 2025 repeals from 1 June 2027 (regulatory register). How those references read from that date was not researched.","The drawings in the annexes (devices, beacons, barriers) are not in the archived copy, which refers to the Official Gazette of 11 February 2021. Annex text that is archived, such as dimensions and minimum heights, is not recorded here.","The authorisation of the 2007 decree, art. 10, § 2, may add signs or adapt the speed limit; it was not possible to read any individual authorisation or municipal rule.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"legalValidity":{"entryIntoForce":{"status":"KNOWN","value":"2021-03-01","evidenceIds":["e11"]},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; amendments after the archived version were not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"DEPENDS_ON","target":"lk-f2d574c6-35f9-462d-9f56-69c7c93e64c9","evidenceIds":["e1"],"note":"Category 2 is defined in art. 18."}]}
```

## lk-8af90c2d-0d92-4c6d-82db-6cdd1af24d23

- inputSha256: `0b6ea0d9dbf5926762134df4c3549bb95f588e8e04fe93667c3e057b6bd76ca6`
- dependencyDigests: `{"lk-90595bc0-ce9f-4537-8988-3b90ec8b6cdd": "202dbc74e5b9aaac63cc01a34a2bf031ce156ebb17ae8d387edeab4ff49bc829", "lk-f2d574c6-35f9-462d-9f56-69c7c93e64c9": "451bc95d9ae58c63576ceec2d4cf0adb25dda11a8f13dfc1b3fadd58d8c37247"}`
- passages: walloon-worksite-signalling-decree-2020/p-79c91353db83aceb316b4a61 (context), walloon-worksite-signalling-decree-2020/p-eacd28d115750989af3d293a (cited), walloon-worksite-signalling-decree-2020/p-843974ca46ad11f5a2b31159 (context), walloon-worksite-signalling-decree-2020/p-0dde87203a273db069d3263f (context), walloon-worksite-signalling-decree-2020/p-338d32ed48f638792c491aa3 (cited), walloon-worksite-signalling-decree-2020/p-2fd7af54f266e265b9ace7f3 (context), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-50bf46de0b08edf3b68131b9 (context), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-c5c5255fe54fb54356153af5 (cited), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-6503517099f8168cf958f953 (context), walloon-worksite-signalling-decree-2020/p-f70259084ced33af36e87607 (context), walloon-worksite-signalling-decree-2020/p-70e9d5bce4b787b270be14a3 (cited), walloon-worksite-signalling-decree-2020/p-dd0a394e64a459594b089656 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8af90c2d-0d92-4c6d-82db-6cdd1af24d23","kind":"obligation","title":"Walloon government decree of 16 December 2020 on signalling works, arts. 36 and 40: at the start of category 2 works a barrier of annex 4 carries at least three lamps at most 1 m apart, with a D1 sign and a lamp above it whose lower edge is at least 1.50 m above the ground; for works that hardly hinder traffic the D1 sign is needed only if part of the works lies on the carriageway","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-eacd28d115750989af3d293a","quote":"Aan het begin van werken van tweede categorie die het verkeer ernstig hinderen, wordt een inrichting als bedoeld in bijlage 4 geplaatst."},{"id":"e2","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-338d32ed48f638792c491aa3","quote":"Aan het begin van werken van tweede categorie die het verkeer weinig hinderen, wordt een inrichting als bedoeld in bijlage 4 geplaatst."},{"id":"e3","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-eacd28d115750989af3d293a","quote":"Over de gehele breedte van het hek worden de lampen op een maximale afstand van 1 m van elkaar bevestigd. Het aantal lampen mag niet minder dan drie bedragen."},{"id":"e4","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-eacd28d115750989af3d293a","quote":"geplaatst boven het hek. De onderrand van het verkeersbord bevindt zich op ten minste 1,50 m boven de grond."},{"id":"e5","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-338d32ed48f638792c491aa3","quote":"Over de gehele breedte van het hek worden de lampen op een maximale afstand van 1 m van elkaar bevestigd. Het aantal lampen mag niet minder dan drie bedragen."},{"id":"e6","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-338d32ed48f638792c491aa3","quote":"Indien minstens een gedeelte van het werk op de rijbaan ligt, wordt een verkeersbord D1 waarvan de pijl onder een hoek van ongeveer 45° naar beneden gericht is, geplaatst boven het hek; de onderrand van het verkeersbord bevindt zich op ten minste 1,50 m boven de grond. Boven dit verkeersbord wordt een lamp geplaatst."},{"id":"e7","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-eacd28d115750989af3d293a","quote":"De gehele inrichting kan worden vervangen of aangevuld door een FLR-inrichting van het type III als bedoeld in bijlage 3, waarop het D1-verkeersbord is aangebracht."},{"id":"e8","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-eacd28d115750989af3d293a","quote":"worden tijdens de dag verkeerskegels van het type IId bedoeld in bijlage 2 geplaatst in het verlengde van het hek"},{"id":"e9","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-eacd28d115750989af3d293a","quote":"ten minste 1,50 m boven de grond. Een lamp wordt boven dit verkeersbord geplaatst.\nOver de gehele breedte"},{"id":"e10","sourceId":"walloon-road-supervision-signalling-decree-2007-12-19-fr","passageId":"p-c5c5255fe54fb54356153af5","quote":"La signalisation des chantiers établis sur la voie publique incombe à celui qui exécute les travaux."},{"id":"e11","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-70e9d5bce4b787b270be14a3","quote":"Dit besluit treedt in werking op 1 maart 2021."}],"actor":{"text":"Whoever carries out works on the public road in the Walloon Region.","evidenceIds":["e10"]},"action":{"text":"Place the barrier with its lamps and, where required, the D1 sign with a lamp above it.","evidenceIds":["e1","e2","e3","e4","e6","e5","e9"]},"conditions":[{"text":"Strongly hindering works: the D1 sign is always placed above the barrier.","evidenceIds":["e1","e4"]},{"text":"Hardly hindering works: the D1 sign is placed only if at least part of the works lies on the carriageway.","evidenceIds":["e2","e6"]},{"text":"Strongly hindering works: where the barrier does not fully close the part withdrawn from traffic, cones of type IId extend it by day.","evidenceIds":["e8"]}],"exceptions":[{"text":"A type III light-arrow device (FLR) carrying the D1 sign may replace or complement the whole device.","evidenceIds":["e7"]}],"timing":[{"text":"In force since 1 March 2021.","evidenceIds":["e11"]}],"quantities":[{"text":"At least three lamps, at most 1 m apart; D1 lower edge at least 1.50 m above the ground.","evidenceIds":["e3","e4","e6","e5"]}],"limitations":["Read on the archived Dutch Justel consolidation (text updated to 18 November 2024). The French version is not archived: on 24 December 2026 Justel answered the request for it with a CAPTCHA page, which was not bypassed; it is listed for download through the hosted acquisition. The Dutch text has visible drafting and translation slips elsewhere (arts. 9 and 68, § 2), so compare the French text before relying on the wording.","The decree refers to signs of the 1975 Road Code, which the Walloon decree of 17 July 2025 repeals from 1 June 2027 (regulatory register). How those references read from that date was not researched.","The drawings in the annexes (devices, beacons, barriers) are not in the archived copy, which refers to the Official Gazette of 11 February 2021. Annex text that is archived, such as dimensions and minimum heights, is not recorded here.","The authorisation of the 2007 decree, art. 10, § 2, may add signs or adapt the speed limit; it was not possible to read any individual authorisation or municipal rule.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"legalValidity":{"entryIntoForce":{"status":"KNOWN","value":"2021-03-01","evidenceIds":["e11"]},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; amendments after the archived version were not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"DEPENDS_ON","target":"lk-f2d574c6-35f9-462d-9f56-69c7c93e64c9","evidenceIds":["e1","e2"],"note":"Category 2 is defined in art. 18."},{"type":"DEPENDS_ON","target":"lk-90595bc0-ce9f-4537-8988-3b90ec8b6cdd","evidenceIds":["e1","e2"],"note":"The two degrees of hindrance are defined in art. 1."}]}
```

## lk-8ed029fa-77be-4ad4-82ac-732ceab7b98a

- inputSha256: `16272ca2381421f266be18b084c51951f56fa372efb0be638ce8558b5f2e5a7e`
- dependencyDigests: `{"lk-f2d574c6-35f9-462d-9f56-69c7c93e64c9": "451bc95d9ae58c63576ceec2d4cf0adb25dda11a8f13dfc1b3fadd58d8c37247"}`
- passages: walloon-worksite-signalling-decree-2020/p-843974ca46ad11f5a2b31159 (context), walloon-worksite-signalling-decree-2020/p-3c4fa38992d0bf30ab28e3cc (cited), walloon-worksite-signalling-decree-2020/p-0dde87203a273db069d3263f (context), walloon-worksite-signalling-decree-2020/p-2fd7af54f266e265b9ace7f3 (context), walloon-worksite-signalling-decree-2020/p-fc3b42fbad7322320da1c863 (cited), walloon-worksite-signalling-decree-2020/p-550eb15a38239f86431e3e8d (context), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-50bf46de0b08edf3b68131b9 (context), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-c5c5255fe54fb54356153af5 (cited), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-6503517099f8168cf958f953 (context), walloon-worksite-signalling-decree-2020/p-f70259084ced33af36e87607 (context), walloon-worksite-signalling-decree-2020/p-70e9d5bce4b787b270be14a3 (cited), walloon-worksite-signalling-decree-2020/p-dd0a394e64a459594b089656 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8ed029fa-77be-4ad4-82ac-732ceab7b98a","kind":"obligation","title":"Walloon government decree of 16 December 2020 on signalling works, arts. 38 and 42: past category 2 works, F47 and end-of-prohibition signs stand about 25 m after the end, and the yellow-on-black board with the name and telephone number of the person responsible for the signalling stands between 50 m and 100 m after the end, in characters of at least 0.12 m","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-3c4fa38992d0bf30ab28e3cc","quote":"worden geplaatst op ongeveer 25 m voorbij het einde van werken van 2e categorie die het verkeer ernstig hinderen of voorbij het laatste afbakeningsmiddel."},{"id":"e2","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-3c4fa38992d0bf30ab28e3cc","quote":"Het bord waarop in het geel, op een zwarte achtergrond, de naam staat van de verantwoordelijke voor de signalisatie en diens telefoonnummer,"},{"id":"e3","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-3c4fa38992d0bf30ab28e3cc","quote":"wordt tussen 50 m en 100 m na afloop van het werk geplaatst."},{"id":"e4","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-3c4fa38992d0bf30ab28e3cc","quote":"De letters en cijfers op dit bord hebben een hoogte van ten minste 0,12 m."},{"id":"e5","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-fc3b42fbad7322320da1c863","quote":"De in artikel 38 bedoelde signalisatie van het einde van het werk is van toepassing op werken van 2e categorie die het verkeer weinig hinderen."},{"id":"e6","sourceId":"walloon-road-supervision-signalling-decree-2007-12-19-fr","passageId":"p-c5c5255fe54fb54356153af5","quote":"La signalisation des chantiers établis sur la voie publique incombe à celui qui exécute les travaux."},{"id":"e7","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-70e9d5bce4b787b270be14a3","quote":"Dit besluit treedt in werking op 1 maart 2021."}],"actor":{"text":"Whoever carries out works on the public road in the Walloon Region.","evidenceIds":["e6"]},"action":{"text":"Place the end signs and the name board.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Art. 42 applies the same rules to works that hardly hinder traffic.","evidenceIds":["e5"]}],"timing":[{"text":"In force since 1 March 2021.","evidenceIds":["e7"]}],"quantities":[{"text":"F47 about 25 m; board between 50 m and 100 m; characters at least 0.12 m high.","evidenceIds":["e1","e3","e4"]}],"limitations":["The decree does not define who the person responsible for the signalling is, nor whether the number must be answered at all hours.","Read on the archived Dutch Justel consolidation (text updated to 18 November 2024). The French version is not archived: on 24 December 2026 Justel answered the request for it with a CAPTCHA page, which was not bypassed; it is listed for download through the hosted acquisition. The Dutch text has visible drafting and translation slips elsewhere (arts. 9 and 68, § 2), so compare the French text before relying on the wording.","The decree refers to signs of the 1975 Road Code, which the Walloon decree of 17 July 2025 repeals from 1 June 2027 (regulatory register). How those references read from that date was not researched.","The authorisation of the 2007 decree, art. 10, § 2, may add signs or adapt the speed limit; it was not possible to read any individual authorisation or municipal rule.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"legalValidity":{"entryIntoForce":{"status":"KNOWN","value":"2021-03-01","evidenceIds":["e7"]},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; amendments after the archived version were not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"DEPENDS_ON","target":"lk-f2d574c6-35f9-462d-9f56-69c7c93e64c9","evidenceIds":["e1"],"note":"Category 2 is defined in art. 18."}]}
```

## lk-90595bc0-ce9f-4537-8988-3b90ec8b6cdd

- inputSha256: `202dbc74e5b9aaac63cc01a34a2bf031ce156ebb17ae8d387edeab4ff49bc829`
- dependencyDigests: `{}`
- passages: walloon-worksite-signalling-decree-2020/p-803e47bc430424fb85194b1b (context), walloon-worksite-signalling-decree-2020/p-5bbc4b784641c801bd7e987b (cited), walloon-worksite-signalling-decree-2020/p-9ec2059d1a2ef087414d1a2c (context), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-50bf46de0b08edf3b68131b9 (context), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-c5c5255fe54fb54356153af5 (cited), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-6503517099f8168cf958f953 (context), walloon-worksite-signalling-decree-2020/p-f70259084ced33af36e87607 (context), walloon-worksite-signalling-decree-2020/p-70e9d5bce4b787b270be14a3 (cited), walloon-worksite-signalling-decree-2020/p-dd0a394e64a459594b089656 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-90595bc0-ce9f-4537-8988-3b90ec8b6cdd","kind":"definition","title":"Walloon government decree of 16 December 2020 on signalling works, art. 1, 1° and 2°: works strongly hinder traffic when at least one lane, or the width of one lane, is withdrawn from traffic at any place; they hardly hinder it when less is withdrawn, or when they lie off the carriageway but influence its traffic","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-5bbc4b784641c801bd7e987b","quote":"1° werken die het verkeer sterk hinderen : het betreft werken die op welke plaats ook, zo breed zijn dat ten minste één rijstrook of de breedte van één rijstrook onttrokken wordt aan het verkeer;"},{"id":"e2","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-5bbc4b784641c801bd7e987b","quote":"2° Werken die het verkeer weinig hinderen : Het betreft de werken die op welke plaats ook, zo breed zijn dat minder dan een rijstrook of minder dan de breedte van een rijstrook onttrokken wordt aan het verkeer op de rijbaan, alsook deze die ingeplant zijn buiten de rijbaan maar die het verkeer op die rijbaan beïnvloeden;"},{"id":"e3","sourceId":"walloon-road-supervision-signalling-decree-2007-12-19-fr","passageId":"p-c5c5255fe54fb54356153af5","quote":"La signalisation des chantiers établis sur la voie publique incombe à celui qui exécute les travaux."},{"id":"e4","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-70e9d5bce4b787b270be14a3","quote":"Dit besluit treedt in werking op 1 maart 2021."}],"actor":{"text":"Whoever carries out works on the public road in the Walloon Region.","evidenceIds":["e3"]},"action":{"text":"Classify the works by the width withdrawn from traffic: the class decides which signalling chapter applies.","evidenceIds":["e1","e2"]},"timing":[{"text":"In force since 1 March 2021.","evidenceIds":["e4"]}],"quantities":[{"text":"Strongly hindering: at least one lane or the width of one lane. Hardly hindering: less than that.","evidenceIds":["e1","e2"]}],"limitations":["Read on the archived Dutch Justel consolidation (text updated to 18 November 2024). The French version is not archived: on 24 December 2026 Justel answered the request for it with a CAPTCHA page, which was not bypassed; it is listed for download through the hosted acquisition. The Dutch text has visible drafting and translation slips elsewhere (arts. 9 and 68, § 2), so compare the French text before relying on the wording.","The decree refers to signs of the 1975 Road Code, which the Walloon decree of 17 July 2025 repeals from 1 June 2027 (regulatory register). How those references read from that date was not researched.","The authorisation of the 2007 decree, art. 10, § 2, may add signs or adapt the speed limit; it was not possible to read any individual authorisation or municipal rule.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"legalValidity":{"entryIntoForce":{"status":"KNOWN","value":"2021-03-01","evidenceIds":["e4"]},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; amendments after the archived version were not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-913f5771-e914-40bf-a320-e2c6f2560dc7

- inputSha256: `d87191bf1c63c9d4e0b6cbce15b4e0c58f5c7d1ee514bcf951a2feb6335402de`
- dependencyDigests: `{"lk-6a9298e1-6304-4f2a-b2ed-74073663fd07": "107355e6d790f5fc28605251dc42d32b5c6a5444f44265884d2cf66b03658d95"}`
- passages: walloon-worksite-signalling-decree-2020/p-6718a86025728ed7b9420c49 (context), walloon-worksite-signalling-decree-2020/p-692520c4551940610f8f79b1 (cited), walloon-worksite-signalling-decree-2020/p-f770d9ad156f3b4409033270 (context), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-50bf46de0b08edf3b68131b9 (context), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-c5c5255fe54fb54356153af5 (cited), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-6503517099f8168cf958f953 (context), walloon-worksite-signalling-decree-2020/p-f70259084ced33af36e87607 (context), walloon-worksite-signalling-decree-2020/p-70e9d5bce4b787b270be14a3 (cited), walloon-worksite-signalling-decree-2020/p-dd0a394e64a459594b089656 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-913f5771-e914-40bf-a320-e2c6f2560dc7","kind":"obligation","title":"Walloon government decree of 16 December 2020 on signalling works, art. 24: before category 1 works that strongly hinder traffic on roads above 90 km/h other than motorways, the motorway signalling of art. 19 applies with shorter distances: F79 to F85 at 1,000 to 800 m and 250 m, 90 km/h C43 between 750 and 550 m, 70 km/h C43 between 550 and 350 m","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-692520c4551940610f8f79b1","quote":"De in artikel 19 bedoelde signalisatie is van toepassing vóór de werken van 1e categorie op de andere openbare wegen die het verkeer sterk hinderen."},{"id":"e2","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-692520c4551940610f8f79b1","quote":"1° De verkeersborden van het model F79 tot F85 worden geplaatst op een afstand van 1.000 m tot 800 m en herhaald op 250 m."},{"id":"e3","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-692520c4551940610f8f79b1","quote":"2°. Het verkeersbord C43 dat de snelheid beperkt tot 90 km/h, wordt geplaatst tussen 750 m en 550 m;"},{"id":"e4","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-692520c4551940610f8f79b1","quote":"3° Het verkeersbord C43 dat de snelheid beperkt tot 70 km/h, wordt geplaatst tussen 550 m en 350 m."},{"id":"e5","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-692520c4551940610f8f79b1","quote":"4° de afstand tussen de verkeersborden C43 die de snelheid beperken tot 90 km/h en tot 70 km/h, mag niet kleiner zijn dan 200 m.\nDe verkeersborden C43 zijn altijd ten minste 50 m verwijderd van de verkeersborden van het model F79 tot F85."},{"id":"e6","sourceId":"walloon-road-supervision-signalling-decree-2007-12-19-fr","passageId":"p-c5c5255fe54fb54356153af5","quote":"La signalisation des chantiers établis sur la voie publique incombe à celui qui exécute les travaux."},{"id":"e7","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-70e9d5bce4b787b270be14a3","quote":"Dit besluit treedt in werking op 1 maart 2021."}],"actor":{"text":"Whoever carries out works on the public road in the Walloon Region.","evidenceIds":["e6"]},"action":{"text":"Apply the signalling of art. 19 with the distances of art. 24.","evidenceIds":["e1","e2","e3","e4"]},"timing":[{"text":"In force since 1 March 2021.","evidenceIds":["e7"]}],"quantities":[{"text":"At least 200 m between the 90 and the 70 km/h signs, and at least 50 m between any C43 and an F79 to F85 sign.","evidenceIds":["e5"]}],"limitations":["Read on the archived Dutch Justel consolidation (text updated to 18 November 2024). The French version is not archived: on 24 December 2026 Justel answered the request for it with a CAPTCHA page, which was not bypassed; it is listed for download through the hosted acquisition. The Dutch text has visible drafting and translation slips elsewhere (arts. 9 and 68, § 2), so compare the French text before relying on the wording.","The decree refers to signs of the 1975 Road Code, which the Walloon decree of 17 July 2025 repeals from 1 June 2027 (regulatory register). How those references read from that date was not researched.","The authorisation of the 2007 decree, art. 10, § 2, may add signs or adapt the speed limit; it was not possible to read any individual authorisation or municipal rule.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"legalValidity":{"entryIntoForce":{"status":"KNOWN","value":"2021-03-01","evidenceIds":["e7"]},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; amendments after the archived version were not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"DEPENDS_ON","target":"lk-6a9298e1-6304-4f2a-b2ed-74073663fd07","evidenceIds":["e1"],"note":"Art. 24 applies art. 19 with other distances."}]}
```

## lk-96dc3981-1d85-407e-9af6-836c53a531ca

- inputSha256: `3f95ed1feb289a3eefe144b89a44b498bb154b6c24fb0e02cc919ff20e89a968`
- dependencyDigests: `{"lk-b1778c04-481f-49fe-b21e-37a4181deeff": "f3b3a546971f53b73b983575f3241945e5abc8492493b1d66a26802ed6e1b681"}`
- passages: walloon-worksite-signalling-decree-2020/p-b52cb08bcdf0820be2ab5fc9 (context), walloon-worksite-signalling-decree-2020/p-7581ab99f488e12bf2cdd249 (cited), walloon-worksite-signalling-decree-2020/p-948ba31ead883ce38531bb42 (context), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-50bf46de0b08edf3b68131b9 (context), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-c5c5255fe54fb54356153af5 (cited), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-6503517099f8168cf958f953 (context), walloon-worksite-signalling-decree-2020/p-f70259084ced33af36e87607 (context), walloon-worksite-signalling-decree-2020/p-70e9d5bce4b787b270be14a3 (cited), walloon-worksite-signalling-decree-2020/p-dd0a394e64a459594b089656 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-96dc3981-1d85-407e-9af6-836c53a531ca","kind":"obligation","title":"Walloon government decree of 16 December 2020 on signalling works, art. 66: at stationary category 6 works, cones of type IId stand between the signalling and works vehicles and on the right of the work area, at most 12.50 m apart outside and 5 m apart inside built-up areas; no cones for a moving intervention","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-7581ab99f488e12bf2cdd249","quote":"Bij stilstaande werkzaamheden op een werk van 6e categorie worden tussen het signalisatievoertuig en het werkvoertuig en aan de rechterkant van het werkgebied verkeerskegels van het in bijlage 2 bedoelde type IId geplaatst om zijdelingse bescherming te bieden en dit gebied zowel in de lengte- als in de dwarsrichting af te bakenen."},{"id":"e2","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-7581ab99f488e12bf2cdd249","quote":"De afstand tussen in de lengterichting geplaatste kegels bedraagt maximaal 12,50 m buiten de bebouwde kom en 5 m binnen de bebouwde kom."},{"id":"e3","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-7581ab99f488e12bf2cdd249","quote":"In geval van mobiele interventie zijn kegels niet toegestaan."},{"id":"e4","sourceId":"walloon-road-supervision-signalling-decree-2007-12-19-fr","passageId":"p-c5c5255fe54fb54356153af5","quote":"La signalisation des chantiers établis sur la voie publique incombe à celui qui exécute les travaux."},{"id":"e5","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-70e9d5bce4b787b270be14a3","quote":"Dit besluit treedt in werking op 1 maart 2021."}],"actor":{"text":"Whoever carries out works on the public road in the Walloon Region.","evidenceIds":["e4"]},"action":{"text":"Place the cones at stationary works.","evidenceIds":["e1"]},"exceptions":[{"text":"Cones are not allowed for a moving intervention.","evidenceIds":["e3"]}],"timing":[{"text":"In force since 1 March 2021.","evidenceIds":["e5"]}],"quantities":[{"text":"At most 12.50 m apart outside and 5 m inside built-up areas, lengthwise.","evidenceIds":["e2"]}],"limitations":["Read on the archived Dutch Justel consolidation (text updated to 18 November 2024). The French version is not archived: on 24 December 2026 Justel answered the request for it with a CAPTCHA page, which was not bypassed; it is listed for download through the hosted acquisition. The Dutch text has visible drafting and translation slips elsewhere (arts. 9 and 68, § 2), so compare the French text before relying on the wording.","The decree refers to signs of the 1975 Road Code, which the Walloon decree of 17 July 2025 repeals from 1 June 2027 (regulatory register). How those references read from that date was not researched.","The drawings in the annexes (devices, beacons, barriers) are not in the archived copy, which refers to the Official Gazette of 11 February 2021. Annex text that is archived, such as dimensions and minimum heights, is not recorded here.","The authorisation of the 2007 decree, art. 10, § 2, may add signs or adapt the speed limit; it was not possible to read any individual authorisation or municipal rule.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"legalValidity":{"entryIntoForce":{"status":"KNOWN","value":"2021-03-01","evidenceIds":["e5"]},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; amendments after the archived version were not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"DEPENDS_ON","target":"lk-b1778c04-481f-49fe-b21e-37a4181deeff","evidenceIds":["e1"],"note":"Category 6 is defined in art. 18, 6°."}]}
```

## lk-aa1b5bcc-3a2e-4512-896f-6322085441be

- inputSha256: `4dd429c7690c4e1682f0f6667852ba2e0c42ddf6e6a8ea1563d016edd24e8f72`
- dependencyDigests: `{"lk-b1778c04-481f-49fe-b21e-37a4181deeff": "f3b3a546971f53b73b983575f3241945e5abc8492493b1d66a26802ed6e1b681"}`
- passages: walloon-worksite-signalling-decree-2020/p-daccf0cb7e2657db9916762f (context), walloon-worksite-signalling-decree-2020/p-b52cb08bcdf0820be2ab5fc9 (cited), walloon-worksite-signalling-decree-2020/p-7581ab99f488e12bf2cdd249 (context), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-50bf46de0b08edf3b68131b9 (context), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-c5c5255fe54fb54356153af5 (cited), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-6503517099f8168cf958f953 (context), walloon-worksite-signalling-decree-2020/p-f70259084ced33af36e87607 (context), walloon-worksite-signalling-decree-2020/p-70e9d5bce4b787b270be14a3 (cited), walloon-worksite-signalling-decree-2020/p-dd0a394e64a459594b089656 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-aa1b5bcc-3a2e-4512-896f-6322085441be","kind":"obligation","title":"Walloon government decree of 16 December 2020 on signalling works, art. 65: between a category 6 work area and the signalling vehicle lies a buffer zone that no staff may enter and where nothing is left: 100 to 150 m above 90 km/h, at least 10 m above 50 up to 90 km/h, at least 3 m at 50 km/h or less","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-b52cb08bcdf0820be2ab5fc9","quote":"Om veiligheidsredenen wordt een zone, de zogenaamde bufferzone, ingesteld tussen het werkgebied van 6e categorie en het signalisatievoertuig."},{"id":"e2","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-b52cb08bcdf0820be2ab5fc9","quote":"De toegang tot de bufferzone is verboden voor al het personeel en mag niet worden gebruikt voor het deponeren van apparatuur of materiaal."},{"id":"e3","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-b52cb08bcdf0820be2ab5fc9","quote":"1° de lengte van de bufferzone is tussen 100 m en 150 m op openbare wegen waar de maximaal toegestane snelheid hoger is dan 90 km/u;"},{"id":"e4","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-b52cb08bcdf0820be2ab5fc9","quote":"2° de lengte van de bufferzone is ten minste 10 m op openbare wegen waar de toegestane maximumsnelheid hoger is dan 50 km/u en lager dan of gelijk aan 90 km/u;"},{"id":"e5","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-b52cb08bcdf0820be2ab5fc9","quote":"2° de lengte van de bufferzone is ten minste 3 m op openbare wegen waar de toegestane maximumsnelheid minder dan of gelijk aan 50 km/u is."},{"id":"e6","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-b52cb08bcdf0820be2ab5fc9","quote":"In afwijking van lid 1 is de bufferzone op openbare wegen waar de toegestane maximumsnelheid minder dan of gelijk aan 90 km/u is, facultatief indien de interventiezone op de werken uitsluitend uit personeel in voertuigen bestaat."},{"id":"e7","sourceId":"walloon-road-supervision-signalling-decree-2007-12-19-fr","passageId":"p-c5c5255fe54fb54356153af5","quote":"La signalisation des chantiers établis sur la voie publique incombe à celui qui exécute les travaux."},{"id":"e8","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-70e9d5bce4b787b270be14a3","quote":"Dit besluit treedt in werking op 1 maart 2021."},{"id":"e9","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-b52cb08bcdf0820be2ab5fc9","quote":"(1)<BWG 2024-06-06/35, art. 27, 002; Inwerkingtreding : 28-11-2024>"}],"actor":{"text":"Whoever carries out works on the public road in the Walloon Region.","evidenceIds":["e7"]},"action":{"text":"Keep the buffer zone at the prescribed length, free of staff, equipment and material.","evidenceIds":["e1","e2","e3","e4","e5"]},"exceptions":[{"text":"On roads of at most 90 km/h the zone is optional where the work zone holds only staff in vehicles.","evidenceIds":["e6"]}],"timing":[{"text":"The decree has applied since 1 March 2021; the current wording of this article since 28 November 2024.","evidenceIds":["e8","e9"]}],"quantities":[{"text":"Above 90 km/h: 100 to 150 m. Above 50 up to 90 km/h: at least 10 m. At most 50 km/h: at least 3 m.","evidenceIds":["e3","e4","e5"]}],"limitations":["Read on the archived Dutch Justel consolidation (text updated to 18 November 2024). The French version is not archived: on 24 December 2026 Justel answered the request for it with a CAPTCHA page, which was not bypassed; it is listed for download through the hosted acquisition. The Dutch text has visible drafting and translation slips elsewhere (arts. 9 and 68, § 2), so compare the French text before relying on the wording.","The decree refers to signs of the 1975 Road Code, which the Walloon decree of 17 July 2025 repeals from 1 June 2027 (regulatory register). How those references read from that date was not researched.","The article was amended by the Walloon government decree of 6 June 2024, in force 28 November 2024 according to the Justel note; that decree is not archived and the earlier wording was not compared.","The authorisation of the 2007 decree, art. 10, § 2, may add signs or adapt the speed limit; it was not possible to read any individual authorisation or municipal rule.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"legalValidity":{"entryIntoForce":{"status":"KNOWN","value":"2021-03-01","evidenceIds":["e8"]},"applicationFrom":{"status":"KNOWN","value":"2024-11-28","evidenceIds":["e9"],"note":"Date of the current wording of the article according to the Justel amendment note."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; amendments after the archived version were not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"DEPENDS_ON","target":"lk-b1778c04-481f-49fe-b21e-37a4181deeff","evidenceIds":["e1"],"note":"Category 6 is defined in art. 18, 6°."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### walloon-worksite-signalling-decree-2020 p-9ea844d37269a374b97995ea (context by lk-6ba45adc-d2ba-4d47-8bb9-443977e04b71)

```text
Art. 53. Langsheen het volledige werk van 4e categorie waarbij de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen het trottoir of fietspad moeten verlaten, zonder op de rijbaan te komen, wordt een gang aangebracht met dezelfde breedte als het onderbroken pad.
Wanneer dit vanwege de configuratie van de plaatsgesteldheid niet mogelijk is, mag de breedte van de gang teruggebracht worden tot 1 m.
De zijdelingse afbakening die het verkeer van de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen scheidt van dat van de andere weggebruikers, wordt aangebracht en verlicht door middel van de middelen van type II bedoeld in bijlage 2.
Wanneer het niveauverschil tussen het werk en de plaats waar de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen zich bevinden meer dan 0,20 m bedraagt, wordt over de volledige lengte hetzij een voldoende stevige inrichting, hetzij een beschermnet aangebracht.
Indien dit niveauverschil minder dan 0,20 m bedraagt, worden de verkeerskegels van type IId bedoeld in bijlage 2 gebruikt. Zij worden ten hoogste op 5 m van elkaar geplaatst.
De zijdelingse signalisatie wordt op gepaste manier verlicht.
Afdeling 4. - Signalisatie van het einde van het werk
```

### walloon-worksite-signalling-decree-2020 p-d27fe2d53e57eb810eafce51 (cited by lk-6ba45adc-d2ba-4d47-8bb9-443977e04b71)

```text
Art. 54. Het verkeersbord F47 wordt geplaatst op ongeveer 25 m voorbij het einde van het werk van 4e categorie, waarbij de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen het trottoir of fietspad moeten verlaten, zonder op de rijbaan te komen of voorbij het laatste afbakeningsmiddel.
Het bord waarop in het geel, op een zwarte achtergrond, de naam staat van de verantwoordelijke voor de signalisatie en diens telefoonnummer, wordt maximum 30 m na afloop van het werk geplaatst. De letters en cijfers op dit bord hebben een hoogte van ten minste 0,06 m.
HOOFDSTUK XI. - Werk van 4e categorie waarbij de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen het trottoir of fietspad niet moeten verlaten
```

### walloon-worksite-signalling-decree-2020 p-a812a70fd0faa8079d4e9214 (context by lk-6ba45adc-d2ba-4d47-8bb9-443977e04b71)

```text
Art. 55. De signalisatie van een werk van 4e categorie waarbij de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen het hierzonder vermelde trottoir of fietspad niet moeten verlaten, wordt geplaatst voorzover de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen over een gang beschikken van ten minste 1,00 m breed.
Is dit niet het geval, dan wordt het werk gesignaleerd overeenkomstig hoofdstuk 10.
Op werken die ingeplant zijn over een afstand van meer dan 20 m, is de signalisatie de volgende:
1° het verkeersbord A31 aangevuld met een afstandsonderbord, wordt 50 m vóór de werf geplaatst;
2° een inrichting bedoeld in bijlage 4 wordt geplaatst over heel de breedte van het werk; op deze inrichting wordt ten minste één lamp geplaatst;
3° de zijdelingse signalisatie is als volgt georganiseerd:
a) wanneer het niveauverschil tussen het werk en de plaats waar de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen zich bevinden meer dan 0,20 m bedraagt, wordt over de volledige lengte hetzij een voldoende stevige inrichting, hetzij een beschermnet aangebracht; Indien dit niveauverschil minder dan 0,20 m bedraagt, worden de verkeerskegels van type IId bedoeld in bijlage 2 gebruikt. Zij worden ten hoogste op 5 m van elkaar geplaatst;
b) De zijdelingse signalisatie wordt op gepaste manier verlicht;
c) Het verkeersbord F47 wordt geplaatst op 25 m voorbij het einde van het werk of voorbij het laatste afbakeningsmiddel;
d) het bord waarop in het geel, op een zwarte achtergrond, de naam staat van de verantwoordelijke voor de signalisatie en diens telefoonnummer, wordt maximum 30 m na afloop van het werk geplaatst; De letters en cijfers op dit bord hebben een hoogte van ten minste 0,06 m.
Op de werken die ingeplant zijn over een afstand van minder dan ongeveer 20 m : het volledige werk wordt afgebakend hetzij door een voldoende stevige inrichting, hetzij door een beschermnet, en op gepaste manier verlicht.
HOOFDSTUK XII. - Werken van 4e categorie die uitgevoerd worden op de bermen die de voetgangers moeten volgen tengevolge van het ontbreken van trottoirs of fietspaden
```

### walloon-road-supervision-signalling-decree-2007-12-19-fr p-50bf46de0b08edf3b68131b9 (context by lk-6ba45adc-d2ba-4d47-8bb9-443977e04b71, lk-6cac5643-9e2c-45fd-a070-022b27ad31f1, lk-6d80fe57-c9f4-4382-8b25-6f02d8c1cc9a, lk-837506ad-9a63-4ff5-89fa-14760c4ae30c, lk-8af90c2d-0d92-4c6d-82db-6cdd1af24d23, lk-8ed029fa-77be-4ad4-82ac-732ceab7b98a, lk-90595bc0-ce9f-4537-8988-3b90ec8b6cdd, lk-913f5771-e914-40bf-a320-e2c6f2560dc7, lk-96dc3981-1d85-407e-9af6-836c53a531ca, lk-aa1b5bcc-3a2e-4512-896f-6322085441be)

```text
Art. 9. [1 Le placement des signaux routiers qui imposent une obligation ou qui marquent une interdiction incombe à l'autorité qui a pris la mesure. Toute autre signalisation incombe à l'autorité qui a la gestion de la voirie.
Par dérogation à l'alinéa 1er, le placement des signaux routiers formalisant les règlements complémentaires arrêtés en vertu de l'article 2, 2° et 3°, et de l'article 5, alinéa 3, incombe à l'autorité qui a la gestion de la voirie.]1
----------
(1)<Inséré par DRW 2018-07-17/04, art. 89, 004; En vigueur : 01-01-2019>
CHAPITRE VI. [1 - La signalisation des obstacles et des chantiers]1
----------
(1)<Inséré par DRW 2018-07-17/04, art. 89, 004; En vigueur : 01-01-2019>
```

### walloon-road-supervision-signalling-decree-2007-12-19-fr p-c5c5255fe54fb54356153af5 (cited by lk-6ba45adc-d2ba-4d47-8bb9-443977e04b71, lk-6cac5643-9e2c-45fd-a070-022b27ad31f1, lk-6d80fe57-c9f4-4382-8b25-6f02d8c1cc9a, lk-837506ad-9a63-4ff5-89fa-14760c4ae30c, lk-8af90c2d-0d92-4c6d-82db-6cdd1af24d23, lk-8ed029fa-77be-4ad4-82ac-732ceab7b98a, lk-90595bc0-ce9f-4537-8988-3b90ec8b6cdd, lk-913f5771-e914-40bf-a320-e2c6f2560dc7, lk-96dc3981-1d85-407e-9af6-836c53a531ca, lk-aa1b5bcc-3a2e-4512-896f-6322085441be)

```text
Art. 10. [1 § 1er. La signalisation des obstacles à la circulation incombe à celui qui crée l'obstacle.
La personne visée à l'alinéa 1er enlève la signalisation routière dès que l'obstacle est évacué.
En cas de carence de la personne visée à l'alinéa 1er ou si l'obstacle n'est pas dû au fait d'un tiers, l'autorité qui a la gestion de la voirie assume cette obligation.
§ 2. La signalisation des chantiers établis sur la voie publique incombe à celui qui exécute les travaux.
S'il est fait usage de signaux lumineux de circulation, de signaux relatifs à la priorité, de signaux d'interdiction, de signaux d'obligation, de signaux relatifs à l'arrêt et au stationnement, de marques longitudinales provisoires indiquant les bandes de circulation ou de marques transversales, cette signalisation peut être placée uniquement moyennant autorisation donnée :
1° par le Gouvernement, lorsqu'il s'agit d'une autoroute;
2° par le bourgmestre, lorsqu'il s'agit d'une autre voirie publique, sauf dérogations prévues par le Gouvernement et selon les modalités qu'il détermine.
L'autorisation visée à l'alinéa 1er détermine dans chaque cas, la signalisation routière à utiliser.
Celui qui exécute les travaux enlève la signalisation routière dès que ceux-ci sont terminés.
§ 3. En cas d'urgence, les gestionnaires de voirie, les services de police et d'intervention peuvent, sans attendre l'autorisation visée au paragraphe 2, alinéa 2, placer des signaux destinés à interdire ou régler temporairement la circulation.
Ces signaux et dispositifs sont enlevés dès que la situation est redevenue normale.
§ 4. Le Gouvernement peut arrêter des règles générales en vue de déterminer la signalisation routière à utiliser pour les chantiers courants et les interventions d'urgence.]1
----------
(1)<Inséré par DRW 2018-07-17/04, art. 89, 004; En vigueur : 01-01-2019>
CHAPITRE VII. [1 - La prise en charge des frais liés à la signalisation routière]1
----------
(1)<Inséré par DRW 2018-07-17/04, art. 89, 004; En vigueur : 01-01-2019>
```

### walloon-road-supervision-signalling-decree-2007-12-19-fr p-6503517099f8168cf958f953 (context by lk-6ba45adc-d2ba-4d47-8bb9-443977e04b71, lk-6cac5643-9e2c-45fd-a070-022b27ad31f1, lk-6d80fe57-c9f4-4382-8b25-6f02d8c1cc9a, lk-837506ad-9a63-4ff5-89fa-14760c4ae30c, lk-8af90c2d-0d92-4c6d-82db-6cdd1af24d23, lk-8ed029fa-77be-4ad4-82ac-732ceab7b98a, lk-90595bc0-ce9f-4537-8988-3b90ec8b6cdd, lk-913f5771-e914-40bf-a320-e2c6f2560dc7, lk-96dc3981-1d85-407e-9af6-836c53a531ca, lk-aa1b5bcc-3a2e-4512-896f-6322085441be)

```text
Art. 11. [1 Les frais liés au placement, à l'entretien et au renouvellement de la signalisation routière sont à charge de l'autorité qui l'a placée.
Par dérogation à l'alinéa 1er, les frais :
1° résultant du placement des dispositifs de commande à distance des signaux lumineux de circulation par les véhicules des transports en commun incombent au Gouvernement, les charges résultant de l'entretien et du renouvellement de ces dispositifs incombent à la société de transports en commun désignée par le Gouvernement;
2° de la signalisation des obstacles, placée par l'autorité qui a la gestion de la voirie en cas de carence de celui qui crée l'obstacle, incombent à ce dernier.]1
----------
(1)<Inséré par DRW 2018-07-17/04, art. 89, 004; En vigueur : 01-01-2019>
CHAPITRE VIII. [1 - La circulation dans les ports]1
----------
(1)<Inséré par DRW 2018-07-17/04, art. 89, 004; En vigueur : 01-01-2019>
```

### walloon-worksite-signalling-decree-2020 p-f70259084ced33af36e87607 (context by lk-6ba45adc-d2ba-4d47-8bb9-443977e04b71, lk-6cac5643-9e2c-45fd-a070-022b27ad31f1, lk-6d80fe57-c9f4-4382-8b25-6f02d8c1cc9a, lk-837506ad-9a63-4ff5-89fa-14760c4ae30c, lk-8af90c2d-0d92-4c6d-82db-6cdd1af24d23, lk-8ed029fa-77be-4ad4-82ac-732ceab7b98a, lk-90595bc0-ce9f-4537-8988-3b90ec8b6cdd, lk-913f5771-e914-40bf-a320-e2c6f2560dc7, lk-96dc3981-1d85-407e-9af6-836c53a531ca, lk-aa1b5bcc-3a2e-4512-896f-6322085441be)

```text
Art. 72. Het ministerieel besluit van 7 mei 1999 betreffende het signaleren van werken en verkeersbelemmeringen op de openbare weg wordt opgeheven.
```

### walloon-worksite-signalling-decree-2020 p-70e9d5bce4b787b270be14a3 (cited by lk-6ba45adc-d2ba-4d47-8bb9-443977e04b71, lk-6cac5643-9e2c-45fd-a070-022b27ad31f1, lk-6d80fe57-c9f4-4382-8b25-6f02d8c1cc9a, lk-837506ad-9a63-4ff5-89fa-14760c4ae30c, lk-8af90c2d-0d92-4c6d-82db-6cdd1af24d23, lk-8ed029fa-77be-4ad4-82ac-732ceab7b98a, lk-90595bc0-ce9f-4537-8988-3b90ec8b6cdd, lk-913f5771-e914-40bf-a320-e2c6f2560dc7, lk-96dc3981-1d85-407e-9af6-836c53a531ca, lk-aa1b5bcc-3a2e-4512-896f-6322085441be)

```text
Art. 73. Dit besluit treedt in werking op 1 maart 2021.
Bij wijze van overgangsmaatregel kunnen voor de toelatingen die overeenkomstig artikel 78.1.1. van de Wegcode of artikel 10, § 2, van het decreet van 19 december 2007 zijn afgeleverd vóór de inwerkingtreding van dit besluit, de signalisatie van werken, met uitzondering van werken van 1e categorie, worden geplaatst overeenkomstig het ministerieel besluit van 7 mei 1999 betreffende het signaleren van werken en verkeersbelemmeringen op de openbare weg.
```

### walloon-worksite-signalling-decree-2020 p-dd0a394e64a459594b089656 (context by lk-6ba45adc-d2ba-4d47-8bb9-443977e04b71, lk-6cac5643-9e2c-45fd-a070-022b27ad31f1, lk-6d80fe57-c9f4-4382-8b25-6f02d8c1cc9a, lk-837506ad-9a63-4ff5-89fa-14760c4ae30c, lk-8af90c2d-0d92-4c6d-82db-6cdd1af24d23, lk-8ed029fa-77be-4ad4-82ac-732ceab7b98a, lk-90595bc0-ce9f-4537-8988-3b90ec8b6cdd, lk-913f5771-e914-40bf-a320-e2c6f2560dc7, lk-96dc3981-1d85-407e-9af6-836c53a531ca, lk-aa1b5bcc-3a2e-4512-896f-6322085441be)

```text
Art. 74. De Minister bevoegd voor Verkeersveiligheid is belast met de uitvoering van dit besluit.
BIJLAGEN.
Art. N1. Bijlage 1. De verkeersborden
(Beeld niet opgenomen om technische redenen, zie B.St. van 11-02-2021, p. 13101)
IL. Vermelding van de lengte van de werken
(Beeld niet opgenomen om technische redenen, zie B.St. van 11-02-2021, p. 13102)
IS. Aanduiding uitrit
(Beeld niet opgenomen om technische redenen, zie B.St. van 11-02-2021, p. 13102)
F79c et F79d : korte invoeging
Art. N2. Bijlage 2. De bakens en kegels
Bij de types Ia.2, Ib.2 en IIc (bakens) voldoet de retroreflectie van de afwisselend rode en witte strepen aan klasse RA2 van de norm NBN EN 12899-1 of gelijkwaardig.
Voor type IId (kegels) voldoet de retroreflectie van de afwisselend rode en witte strepen aan de klasse R2A van de norm NBN EN 13422 of gelijkwaardig.
Afmetingen zijn in millimeters.
TYPE I. Bakens voor de signalisatie vóór het werk
Type Ia.2. Rechts van de bestuurder Type Ib.2. Links van de bestuurder
(Beeld niet opgenomen om technische redenen, zie B.St. van 11-02-2021, p. 13102)
TYPE II. Bakens voor zijdelingse signalisatie
Type IIc Type IId. Kegels
(Beeld niet opgenomen om technische redenen, zie B.St. van 11-02-2021, p. 13103)
TYPE III. Bakens of vasthoudinrichting voor fysieke afscheiding.
```

### walloon-worksite-signalling-decree-2020 p-68f803e141b406415c219f33 (context by lk-6cac5643-9e2c-45fd-a070-022b27ad31f1)

```text
Art. 60.De signalisatie bedoeld in de hoofdstukken 8 en 9 is van toepassing voor werken van 5e categorie overdag alleen op openbare wegen waar de maximum toegelaten snelheid lager is dan of gelijk aan 50 km/u.
Evenwel :
1° moeten de zijdelingse signalisatie en de afbakening die het verkeer van de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen van dat van de andere weggebruikers scheidt en van het werk zelf, niet verlicht zijn.
2° mag de inrichting bedoeld in bijlage 4 vervangen worden door een voertuig dat uitgerust is overeenkomstig artikel 68, § 1;
3° indien minstens een gedeelte van het werk op de rijbaan ligt, wordt een verkeersbord D1 waarvan de pijl onder een hoek van ongeveer 45° naar beneden is gericht, die de verplichte rijrichting aangeeft, aangebracht.
[1 4° is het gebruik van verkeerskegels van type IId als bedoeld in bijlage 2 toegestaan voor zijdelingse signalisatie;
5° mag de inrichting bedoeld in bijlage 4 vervangen worden door een voertuig dat uitgerust is overeenkomstig artikel 68, § 1. ]1
----------
(1)<BWG 2024-06-06/35, art. 24, 002; Inwerkingtreding : 28-11-2024>
```

### walloon-worksite-signalling-decree-2020 p-2cb2801a44ab8afd1a4b68f3 (cited by lk-6cac5643-9e2c-45fd-a070-022b27ad31f1)

```text
Art. 61. De signalisatie bedoeld in de hoofdstukken 10 en 12 is van toepassing voor werken van 5e categorie overdag alleen op openbare wegen waar de maximum toegelaten snelheid lager is dan of gelijk aan 50 km/u, die ingeplant zijn buiten de rijbaan maar die een gevaar betekenen voor de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen. Evenwel is geen verlichting vereist.
```

### walloon-worksite-signalling-decree-2020 p-022497280784214a7ce887e2 (context by lk-6cac5643-9e2c-45fd-a070-022b27ad31f1)

```text
Art. 62. Wanneer het tijdens de dag niet meer mogelijk is duidelijk te zien tot op een afstand van ongeveer 200 m wordt het werk gestaakt en het normale verkeer hersteld.
Indien om een of andere reden het normaal verkeer niet kan worden hersteld, blijft de signalisatie van de werken van 5e categorie overdag alleen op openbare wegen waar de maximum toegelaten snelheid lager is dan of gelijk aan 50 km/u, staan en worden de signalisatie van de geleiding en de zijdelingse signalisatie aangevuld met lampen.
Het verkeersbord F47 en het bord waarop in het geel, op een zwarte achtergrond, de naam staat van de verantwoordelijke voor de signalisatie en diens telefoonnummer, worden geplaatst overeenkomstig de voorschriften voor elke categorie van werken.
HOOFDSTUK XVII. - Werken van 5e categorie `s nachts
```

### walloon-worksite-signalling-decree-2020 p-feda4880729267aacbd013f8 (context by lk-6d80fe57-c9f4-4382-8b25-6f02d8c1cc9a)

```text
Art. 57.[1 De signalisatie bedoeld in de hoofdstukken 2 en 3 is van toepassing voor werken van 5de categorie overdag alleen op de autosnelwegen en op andere openbare wegen waar de maximum toegelaten snelheid hoger is dan 90 km/u, waarbij het verkeer sterk wordt gehinderd, met uitzondering van de dubbele rijstrookvermindering bedoeld in artikel 23, § 1, tweede lid.
De signalisatie op afstand wordt echter alleen herhaald aan de linkerkant als de werken de linker- of middenbaan in de richting van het werk bezet houden.
Evenwel, voor de signalisatie vóór de werken:
1° moet een FLR-inrichting van het type III bedoeld in bijlage 3, uitgerust met het verkeersbord A31, op 100 m afstand van de werken worden geplaatst;
2° wordt de geleiding aangebracht door een van dan de inrichtingen van het type I bedoeld in bijlage 2;
3° worden op de autosnelwegen, de verkeersborden F79 tot F85 geplaatst op 1.500 m en herhaald op 750 m;
4° wordt op de autosnelwegen het verkeersbord C43 dat de snelheid beperkt tot 70 km/u geplaatst op 250 m. Het moet niet herhaald worden.
Met betrekking tot lid 3, 2°, zijn deze bakens maximum 5 m van elkaar verwijderd en uitgerust met ten minste één verkeersbord D1.
Met betrekking tot lid 3, 3°, moeten deze verkeersborden opgenomen worden in een kaderinrichting van type I bedoeld in bijlage 3. Ze worden niet links van de rijbaan herhaald en mogen verkleind zijn (1100 mm (hoogte) x 1300 mm (breedte)).
Het gebruik van verkeerskegels van type IId als bedoeld in bijlage 2 is toegestaan voor zijdelingse signalisatie Tijdelijke verlichting en overlangse voorlopige markeringen zijn niet nodig ]1.
----------
(1)<BWG 2024-06-06/35, art. 21, 002; Inwerkingtreding : 28-11-2024>
HOOFDSTUK XIV. - Werken van 5e categorie overdag alleen op de autosnelwegen en op andere openbare wegen waar de maximum toegelaten snelheid hoger is dan 90 km/u, waarbij het verkeer weinig wordt gehinderd
```

### walloon-worksite-signalling-decree-2020 p-066ca7623262c3f43c8e4ce6 (cited by lk-6d80fe57-c9f4-4382-8b25-6f02d8c1cc9a)

```text
Art. 58.De signalisatie bedoeld in de hoofdstukken 4 en 5 is van toepassing voor werken van 5e categorie overdag alleen op de autosnelwegen en op andere openbare wegen waar de maximum toegelaten snelheid hoger is dan 90 km/u, waarbij het verkeer weinig wordt gehinderd.
Evenwel :
1° het A31-verkeersbord wordt omgeven door een lamp die overdag in werking is;
2° moeten de geleiding op afstand, de zijdelingse signalisatie en de afbakening die het verkeer van de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen van dat van de andere weggebruikers scheidt en van het werk zelf, niet verlicht zijn.
[1 3° is het gebruik van verkeerskegels van type IId als bedoeld in bijlage 2 toegestaan voor zijdelingse signalisatie;
4° zijn de tijdelijke overlangse voorlopige markeringen niet nodig.]1
----------
(1)<BWG 2024-06-06/35, art. 22, 002; Inwerkingtreding : 28-11-2024>
HOOFDSTUK XV. - Werken van 5e categorie overdag alleen op openbare wegen waar de maximum toegelaten snelheid hoger is dan 50 km/h en lager dan of gelijk aan 90 km/h
```

### walloon-worksite-signalling-decree-2020 p-01a91e73c25f345f8a420354 (context by lk-6d80fe57-c9f4-4382-8b25-6f02d8c1cc9a)

```text
Art. 59.De signalisatie bedoeld in de hoofdstukken 6 en 7 is van toepassing voor werken van 5e categorie overdag alleen op openbare wegen waar de maximum toegelaten snelheid hoger is dan 50 km/u en lager dan of gelijk aan 90 km/u.
Evenwel :
1° moeten de zijdelingse signalisatie en de afbakening die het verkeer van de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen van dat van de andere weggebruikers scheidt en van het werk zelf, niet verlicht zijn.
2° wanneer bij het begin van de werken een FLR-inrichting van het type III bedoeld in bijlage 3 is geplaatst, wordt er geen F79 tot en met F85-verkeersbord of zijdelingse signalisatie aangebracht;
3° wordt de signalisatie links niet herhaald.
[1 4° is het gebruik van verkeerskegels van type IId als bedoeld in bijlage 2 toegestaan voor zijdelingse signalisatie;
5° mag de inrichting bedoeld in bijlage 4 vervangen worden door een voertuig dat uitgerust is overeenkomstig artikel 68, § 1.]1
----------
(1)<BWG 2024-06-06/35, art. 23, 002; Inwerkingtreding : 28-11-2024>
HOOFDSTUK XVI. - Werken van 5e categorie overdag alleen op openbare wegen waar de maximum toegelaten snelheid lager is dan of gelijk aan 50 km/u
```

### walloon-worksite-signalling-decree-2020 p-eacd28d115750989af3d293a (cited by lk-837506ad-9a63-4ff5-89fa-14760c4ae30c, lk-8af90c2d-0d92-4c6d-82db-6cdd1af24d23)

```text
Art. 36. Aan het begin van werken van tweede categorie die het verkeer ernstig hinderen, wordt een inrichting als bedoeld in bijlage 4 geplaatst.
Een verkeersbord D1 waarvan de pijl onder een hoek van ongeveer 45° naar beneden gericht is, geplaatst boven het hek. De onderrand van het verkeersbord bevindt zich op ten minste 1,50 m boven de grond. Een lamp wordt boven dit verkeersbord geplaatst.
Over de gehele breedte van het hek worden de lampen op een maximale afstand van 1 m van elkaar bevestigd. Het aantal lampen mag niet minder dan drie bedragen.
De gehele inrichting kan worden vervangen of aangevuld door een FLR-inrichting van het type III als bedoeld in bijlage 3, waarop het D1-verkeersbord is aangebracht.
Indien om een of andere reden het hek niet helemaal de toegang verhindert tot de rijbaan of tot het gedeelte van de rijbaan dat aan het verkeer onttrokken is, worden tijdens de dag verkeerskegels van het type IId bedoeld in bijlage 2 geplaatst in het verlengde van het hek, ten einde heel het gedeelte van de openbare weg dat voor de weggebruikers ontoegankelijk gemaakt is, afdoende aan te duiden.
Indien op het gedeelte van de rijbaan dat nog toegankelijk is voor het verkeer, dat verkeer slechts toegelaten wordt in één richting, wordt boven het hek, geplaatst aan het tegenovergestelde uiteinde van het werk en dat het verkeer op dit gedeelte van de rijbaan verhindert, in het midden een verkeersbord C1 aangebracht, waarvan de onderrand zich op ten minste 1,50 m boven de grond bevindt. Een lamp wordt boven dit verkeersbord geplaatst.
Indien de inplanting van het werk zo is dat het verkeer op de rijbaan in de twee richtingen verboden is, wordt boven het hek, geplaatst aan elk van de uiteinden van het werk, in het midden een verkeersbord C3 aangebracht, eventueel aangevuld met een onderbord "uitgezonderd plaatselijk verkeer"; de onderrand van dit verkeersbord bevindt zich op ten minste 1,50 m boven de grond. Een lamp wordt boven het verkeersbord geplaatst.
Afdeling 3. - Zijdelingse signalisatie
```

### walloon-worksite-signalling-decree-2020 p-843974ca46ad11f5a2b31159 (cited by lk-837506ad-9a63-4ff5-89fa-14760c4ae30c, lk-8af90c2d-0d92-4c6d-82db-6cdd1af24d23, lk-8ed029fa-77be-4ad4-82ac-732ceab7b98a)

```text
Art. 37. De zijdelingse afbakening van werken van 2e categorie die het verkeer sterk hinderen, wordt aangebracht door middel van de middelen van type IIc bedoeld in bijlage 2.
Deze afbakeningsmiddelen zijn ten hoogste 30 m van elkaar verwijderd.
Indien de inplanting van het werk de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen noodzaakt het trottoir of het fietspad te verlaten en de rijbaan te volgen, wordt langsheen het werk een gang aangebracht van ten minste:
1° 1,50 m wanneer slechts één van de categorieën van weggebruikers er gebruik van maakt;
2° 2 m wanneer zowel voetgangers, fietsers als bestuurders van tweewielige bromfietsen er samen gebruik van maken.
Wanneer dit vanwege de configuratie van de plaatsgesteldheid niet mogelijk is, mag de breedte van de gang teruggebracht worden tot 1 m.
In dit geval wordt :
1° de afbakening die het verkeer van de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen scheidt van dat van de andere weggebruikers, aangebracht en verlicht overeenkomstig de bepalingen van het eerste lid;
1° de afbakening die het verkeer van de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen scheidt van het werk zelf aangebracht, over de volledige lengte hetzij door een voldoende stevige inrichting hetzij door een beschermnet, en op een gepaste manier verlicht.
Afdeling 4. - Signalisatie van het einde van het werk
```

### walloon-worksite-signalling-decree-2020 p-3c4fa38992d0bf30ab28e3cc (cited by lk-837506ad-9a63-4ff5-89fa-14760c4ae30c, lk-8ed029fa-77be-4ad4-82ac-732ceab7b98a)

```text
Art. 38. Het verkeersbord F47 en de verkeersborden die het einde van een verbod aanduiden, worden geplaatst op ongeveer 25 m voorbij het einde van werken van 2e categorie die het verkeer ernstig hinderen of voorbij het laatste afbakeningsmiddel.
Het bord waarop in het geel, op een zwarte achtergrond, de naam staat van de verantwoordelijke voor de signalisatie en diens telefoonnummer, wordt tussen 50 m en 100 m na afloop van het werk geplaatst. De letters en cijfers op dit bord hebben een hoogte van ten minste 0,12 m.
HOOFDSTUK VII. - Werken van 2e categorie die het verkeer weinig hinderen
Afdeling 1. - Signalisatie vóór de werken
```

### walloon-worksite-signalling-decree-2020 p-338d32ed48f638792c491aa3 (cited by lk-837506ad-9a63-4ff5-89fa-14760c4ae30c, lk-8af90c2d-0d92-4c6d-82db-6cdd1af24d23)

```text
Art. 40. Aan het begin van werken van tweede categorie die het verkeer weinig hinderen, wordt een inrichting als bedoeld in bijlage 4 geplaatst.
Indien minstens een gedeelte van het werk op de rijbaan ligt, wordt een verkeersbord D1 waarvan de pijl onder een hoek van ongeveer 45° naar beneden gericht is, geplaatst boven het hek; de onderrand van het verkeersbord bevindt zich op ten minste 1,50 m boven de grond. Boven dit verkeersbord wordt een lamp geplaatst.
Over de gehele breedte van het hek worden de lampen op een maximale afstand van 1 m van elkaar bevestigd. Het aantal lampen mag niet minder dan drie bedragen.
De gehele inrichting kan worden vervangen of aangevuld door een FLR-inrichting van het type III als bedoeld in bijlage 3, waarop het D1-verkeersbord is aangebracht.
Afdeling 3. - Zijdelingse signalisatie
```

### walloon-worksite-signalling-decree-2020 p-2fd7af54f266e265b9ace7f3 (cited by lk-837506ad-9a63-4ff5-89fa-14760c4ae30c, lk-8af90c2d-0d92-4c6d-82db-6cdd1af24d23, lk-8ed029fa-77be-4ad4-82ac-732ceab7b98a)

```text
Art. 41. De in artikel 37 bedoelde zijdelingse signalisatie is van toepassing op werken 2e categorie die het verkeer weinig hinderen.
Afdeling 4. - Signalisatie van het einde van het werk
```

### walloon-worksite-signalling-decree-2020 p-fc3b42fbad7322320da1c863 (cited by lk-837506ad-9a63-4ff5-89fa-14760c4ae30c, lk-8ed029fa-77be-4ad4-82ac-732ceab7b98a)

```text
Art. 42. De in artikel 38 bedoelde signalisatie van het einde van het werk is van toepassing op werken van 2e categorie die het verkeer weinig hinderen.
HOOFDSTUK VIII. - Werken van 3e categorie die het verkeer sterk hinderen
Afdeling 1. - Signalisatie vóór de werken
```

### walloon-worksite-signalling-decree-2020 p-79c91353db83aceb316b4a61 (context by lk-8af90c2d-0d92-4c6d-82db-6cdd1af24d23)

```text
Art. 35.Vóór een werk van 2e categorie dat het verkeer sterk hindert :
1° een A31-verkeersbord met daarop een lamp wordt op 400 m geplaatst en aangevuld met een afstandsonderbord;
2° een tweede verkeersbord A31 wordt geplaatst op 150 m;
3° Wanneer het aantal rijstroken vermindert of wanneer de rijstroken uitwijken, wordt een verkeersbord van het model F79 tot F85 geplaatst, behalve indien slechts één rijstrook beschikbaar blijft voor het verkeer in beide richtingen en dit verkeer geregeld wordt door de verkeersborden B19 en B21 of door verkeerslichten. Dit verkeersbord wordt geplaatst op 500 m voor het verkeersbord A31 voorzien onder 1°.
Wat het eerste lid, 2°, betreft, wordt een verkeersbord C43 dat de snelheid tot 70 km/h beperkt, onder het gevaarsbord aangebracht, indien ten minste de plaatsgesteldheid niet voordien reeds een snelheid van 70 km/u of lager vereiste. De kaderinrichting van type I bedoeld in bijlage 3 mag worden geplaatst. In dit geval, worden de verkeersborden A31 en C43 opgenomen in de inrichting. Dit verkeersbord C43 dat de snelheid tot 70 km/u beperkt, wordt op 200 m aangekondigd door een identiek verkeersbord, aangevuld met een afstandsonderbord.
Met betrekking tot het eerste lid, 3°, wordt in dit geval vanaf 50 m voor het begin van de werkzaamheden geleiding geboden. De afbakening wordt uitgevoerd door middel van een van de inrichtingen van type I in bijlage 2. De bakens [1 zijn maximum 5 m van elkaar verwijderd. Eén op de drie bakens is uitgerust met een licht van het type L8L of L8M]1, geel C1 overeenkomstig NBN EN 12352 of gelijkwaardig. Deze lichten knipperen achter elkaar.
----------
(1)<BWG 2024-06-06/35, art. 18, 002; Inwerkingtreding : 28-11-2024>
Afdeling 2. - Signalisatie aan het begin van het werk
```

### walloon-worksite-signalling-decree-2020 p-0dde87203a273db069d3263f (context by lk-8af90c2d-0d92-4c6d-82db-6cdd1af24d23, lk-8ed029fa-77be-4ad4-82ac-732ceab7b98a)

```text
Art. 39. Vóór een werk van 2e categorie dat het verkeer weinig hindert :
1° een A31-verkeersbord wordt op 300 m geplaatst en aangevuld met een afstandsonderbord;
2° een tweede verkeersbord A31 wordt geplaatst op 150 m.
Wat het eerste lid, 2°, betreft, wordt een verkeersbord C43 dat de snelheid tot 70 km/u beperkt, onder het gevaarsbord aangebracht, indien ten minste de plaatsgesteldheid niet voordien reeds een snelheid van 70 km/u of lager vereiste. De kaderinrichting van type I bedoeld in bijlage 3 mag worden geplaatst. In dit geval, worden de verkeersborden A31 en C43 opgenomen in de inrichting. Dit verkeersbord C43 dat de snelheid tot 70 km/u beperkt, wordt op 200 m aangekondigd door een identiek verkeersbord, aangevuld met een afstandsonderbord.
Afdeling 2. - Signalisatie aan het begin van het werk
```

### walloon-worksite-signalling-decree-2020 p-550eb15a38239f86431e3e8d (context by lk-8ed029fa-77be-4ad4-82ac-732ceab7b98a)

```text
Art. 43.Het verkeersbord A31 wordt geplaatst op 150 m aan het begin van werken van 3e categorie die het verkeer sterk hinderen.
Deze afstand mag aangepast worden aan de plaatsgesteldheid. In dat geval wordt dit verkeersbord aangevuld met een afstandsonderbord.
Verkeersborden van het model F79 tot F85 mogen gebruikt worden.
[1 Een onderbord kan aangeven op welke uren en dagen de snelheidslimiet van 30 km/u geldt]1.
De kaderinrichting van type I bedoeld in bijlage 3 mag worden geplaatst. In dit geval, worden de verkeersborden A31 en C43 opgenomen in deze inrichting.
----------
(1)<BWG 2024-06-06/35, art. 19, 002; Inwerkingtreding : 28-11-2024>
Afdeling 2. - Signalisatie aan het begin van het werk
```

### walloon-worksite-signalling-decree-2020 p-803e47bc430424fb85194b1b (context by lk-90595bc0-ce9f-4537-8988-3b90ec8b6cdd)

```text
Tekst
HOOFDSTUK I. - Algemene bepalingen
```

### walloon-worksite-signalling-decree-2020 p-5bbc4b784641c801bd7e987b (cited by lk-90595bc0-ce9f-4537-8988-3b90ec8b6cdd)

```text
Artikel 1.Voor de toepassing van dit besluit dient te worden verstaan onder:
1° werken die het verkeer sterk hinderen : het betreft werken die op welke plaats ook, zo breed zijn dat ten minste één rijstrook of de breedte van één rijstrook onttrokken wordt aan het verkeer;
2° Werken die het verkeer weinig hinderen : Het betreft de werken die op welke plaats ook, zo breed zijn dat minder dan een rijstrook of minder dan de breedte van een rijstrook onttrokken wordt aan het verkeer op de rijbaan, alsook deze die ingeplant zijn buiten de rijbaan maar die het verkeer op die rijbaan beïnvloeden;
3° de Wegcode: het koninklijk besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg;
4° het decreet van 19 december 2007: het decreet van 19 december 2007 betreffende het goedkeuringstoezicht van het Waalse Gewest op de aanvullende reglementen op de openbare wegen en op het verkeer van de gemeenschappelijke vervoermiddelen;
5° de borden: de in de Wegcode bedoelde verkeersborden.
[1 6° achter elkaar knipperen: lampjes die achter elkaar aan en uit gaan, waardoor een schuivend effect ontstaat.]1
----------
(1)<BWG 2024-06-06/35, art. 2, 002; Inwerkingtreding : 28-11-2024>
```

### walloon-worksite-signalling-decree-2020 p-9ec2059d1a2ef087414d1a2c (context by lk-90595bc0-ce9f-4537-8988-3b90ec8b6cdd)

```text
Art. 2.§ 1. Ter verzekering van de veiligheid van het verkeer mag de machtiging, voorzien in artikel 10, § 2, tweede lid, van het decreet van 19 [1 december]1 2007, naast de door dit besluit opgelegde maatregelen, aanvullende verkeerstekens voorzien.
In de toelating kan worden bepaald dat de snelheidslimiet wordt aangepast aan de tijd, de positie en de activiteits- en rusttijden op de werken. In de toelating kan worden bepaald dat het signaleren op een geprogrammeerde of voorspelbare wijze wordt aangepast aan de voortgang van de werken.
De toelating moet op elk verzoek van de bevoegde overheid vertoond worden.
§ 2. De bepalingen betreffende de afmetingen en de plaatsing van de verkeerstekens en van de onderborden, voorzien in het ministerieel besluit van 11 oktober 1976, waarbij de minimumafmetingen en de bijzondere plaatsingsvoorwaarden van de verkeerstekens worden bepaald, zijn van toepassing.
----------
(1)<BWG 2024-06-06/35, art. 3, 002; Inwerkingtreding : 28-11-2024>
```

### walloon-worksite-signalling-decree-2020 p-6718a86025728ed7b9420c49 (context by lk-913f5771-e914-40bf-a320-e2c6f2560dc7)

```text
3° de vertragingsstrook is minstens 70 m lang;
4° de punt van de divergerende lamp is voorzien van bakens Ia.2 en Ib.2 als bedoeld in bijlage 2, die naast elkaar zijn geplaatst en waarop een lamp is aangebracht;
5° aan het begin van de divergerende lamp wordt een tweede aanwijzingsbord van het type IS als bedoeld in bijlage 1 geplaatst, waarbij het uitgangsnummer en eventueel de hoofdbestemming worden herhaald;
§ 4 In het geval van een werk die de rechterrijstrook rechts van een in gebruik zijnde ingang bezet houdt, wordt de signalisatie uitgevoerd overeenkomstig de paragrafen 5 en 6.
§ 5. Als de versnellings- of invoegstrook ten minste 50 m lang is,
1° een C43-verkeersbord dat de snelheid beperkt tot 70 km/u moet 200 m voor het begin van de invoegstrook worden geplaatst;
2° een C43-verkeersbord dat de snelheid beperkt tot 70 km/u wordt geplaatst op de oprit.
§ 6. Als de versnellings- of invoegstrook niet minstens 50 m lang is,
1° een verkeersbord F79c als bedoeld in bijlage 1, met daarbovenop een verkeersbord C43 dat de snelheid beperkt tot 50 km/u, moet 100 m voor het begin van de invoegstrook worden geplaatst;
2° een verkeersbord F79d als bedoeld in bijlage 1, met daarbovenop een verkeersbord C43 dat de snelheid beperkt tot 50 km/u, moet op de oprit worden geplaatst.
----------
(1)<BWG 2024-06-06/35, art. 14, 002; Inwerkingtreding : 28-11-2024>
HOOFDSTUK III. - Werken van 1e categorie op de andere openbare wegen die het verkeer sterk hinderen
Afdeling 1. - Signalisatie vóór de werken
```

### walloon-worksite-signalling-decree-2020 p-692520c4551940610f8f79b1 (cited by lk-913f5771-e914-40bf-a320-e2c6f2560dc7)

```text
Art. 24. De in artikel 19 bedoelde signalisatie is van toepassing vóór de werken van 1e categorie op de andere openbare wegen die het verkeer sterk hinderen.
Evenwel :
1° De verkeersborden van het model F79 tot F85 worden geplaatst op een afstand van 1.000 m tot 800 m en herhaald op 250 m.
2°. Het verkeersbord C43 dat de snelheid beperkt tot 90 km/h, wordt geplaatst tussen 750 m en 550 m; het wordt op 200 m aangekondigd door een identiek verkeersbord, aangevuld door een afstandsonderbord;
3° Het verkeersbord C43 dat de snelheid beperkt tot 70 km/h, wordt geplaatst tussen 550 m en 350 m.
4° de afstand tussen de verkeersborden C43 die de snelheid beperken tot 90 km/h en tot 70 km/h, mag niet kleiner zijn dan 200 m.
De verkeersborden C43 zijn altijd ten minste 50 m verwijderd van de verkeersborden van het model F79 tot F85.
Afdeling 2. - Signalisatie aan het begin van het werk
```

### walloon-worksite-signalling-decree-2020 p-f770d9ad156f3b4409033270 (context by lk-913f5771-e914-40bf-a320-e2c6f2560dc7)

```text
Art. 25. De in artikel 20 bedoelde signalisatie is van toepassing aan het beging van werken van 1e categorie op de andere openbare wegen die het verkeer sterk hinderen.
Indien op het gedeelte van de rijbaan dat voor het verkeer gesloten wordt het plaatselijk verkeer wordt toegelaten, wordt de kaderinrichting van type I bedoeld in bijlage 3 aangevuld met een onderbord "uitgezonderd plaatselijk verkeer".
Afdeling 3. - Zijdelingse signalisatie, signalisatie van het einde van het werk en veelvoorkomende toepassingen
```

### walloon-worksite-signalling-decree-2020 p-b52cb08bcdf0820be2ab5fc9 (cited by lk-96dc3981-1d85-407e-9af6-836c53a531ca, lk-aa1b5bcc-3a2e-4512-896f-6322085441be)

```text
Art. 65.Om veiligheidsredenen wordt een zone, de zogenaamde bufferzone, ingesteld tussen het werkgebied van 6e categorie en het signalisatievoertuig.
De toegang tot de bufferzone is verboden voor al het personeel en mag niet worden gebruikt voor het deponeren van apparatuur of materiaal.
[1 De lengte van de bufferzone varieert volgens de volgende bepalingen:
1° de lengte van de bufferzone is tussen 100 m en 150 m op openbare wegen waar de maximaal toegestane snelheid hoger is dan 90 km/u;
2° de lengte van de bufferzone is ten minste 10 m op openbare wegen waar de toegestane maximumsnelheid hoger is dan 50 km/u en lager dan of gelijk aan 90 km/u;
2° de lengte van de bufferzone is ten minste 3 m op openbare wegen waar de toegestane maximumsnelheid minder dan of gelijk aan 50 km/u is.
In afwijking van lid 1 is de bufferzone op openbare wegen waar de toegestane maximumsnelheid minder dan of gelijk aan 90 km/u is, facultatief indien de interventiezone op de werken uitsluitend uit personeel in voertuigen bestaat. ]1
----------
(1)<BWG 2024-06-06/35, art. 27, 002; Inwerkingtreding : 28-11-2024>
```

### walloon-worksite-signalling-decree-2020 p-7581ab99f488e12bf2cdd249 (cited by lk-96dc3981-1d85-407e-9af6-836c53a531ca, lk-aa1b5bcc-3a2e-4512-896f-6322085441be)

```text
Art. 66. Bij stilstaande werkzaamheden op een werk van 6e categorie worden tussen het signalisatievoertuig en het werkvoertuig en aan de rechterkant van het werkgebied verkeerskegels van het in bijlage 2 bedoelde type IId geplaatst om zijdelingse bescherming te bieden en dit gebied zowel in de lengte- als in de dwarsrichting af te bakenen.
De afstand tussen in de lengterichting geplaatste kegels bedraagt maximaal 12,50 m buiten de bebouwde kom en 5 m binnen de bebouwde kom.
Bij stilstaande werkzaamheden mogen de bestuurders van de signalisatie- en voorsignalisatievoertuigen zich tijdens de werkzaamheden niet in hun voertuig bevinden.
In geval van mobiele interventie zijn kegels niet toegestaan.
```

### walloon-worksite-signalling-decree-2020 p-948ba31ead883ce38531bb42 (context by lk-96dc3981-1d85-407e-9af6-836c53a531ca)

```text
Art. 67. De op een werk van 6e categorie aanwezige deelnemers in de werk-, signalisatie- en voorsignalisatievoertuigen zijn uitgerust met een toestel dat hen in staat stelt mondeling en gelijktijdig met elkaar te communiceren.
Afdeling 2. - Werken van 6e categorie uitgevoerd geheel of gedeeltelijk op de rijbaan of op het fietspad en op minder dan 0,50 m van de rand ervan.
```

### walloon-worksite-signalling-decree-2020 p-daccf0cb7e2657db9916762f (context by lk-aa1b5bcc-3a2e-4512-896f-6322085441be)

```text
Art. 64.[1 Voor de toepassing van dit hoofdstuk wordt verstaan onder:
1° voertuig: het signalisatie-, voorsignalisatie- of werkvoertuig ;
2° signalisatievoertuig: een voertuig dat specifiek is uitgerust voor het signaleren van werken van 6de categorie en dat uitsluitend voor dit doel wordt gebruikt;
3° voorsignalisatievoertuig: een voertuig dat specifiek is uitgerust voor het signaleren van werken van 6de categorie en dat uitsluitend voor dit doel wordt gebruikt;
4° werkvoertuig: een voertuig dat gebruikt wordt in directe verbinding met een werk van 6de categorie. ]1
[1 voertuigen]1 die voor een werk van categorie 6 worden gebruikt, moeten zijn uitgerust met ten minste twee oranjegele knipperlichten bovenop het voertuig aangebracht. Deze lichten mogen onafhankelijk, gelijktijdig of opeenvolgend knipperen en zijn zichtbaar over 360°.
----------
(1)<BWG 2024-06-06/35, art. 26, 002; Inwerkingtreding : 28-11-2024>
```

