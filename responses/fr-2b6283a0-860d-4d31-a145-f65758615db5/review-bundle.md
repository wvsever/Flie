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

## lk-f1919bbf-4691-4f6b-8f44-3b8eb40732bb

- inputSha256: `5ed21ae19ec53c8036a678ae2b48f2e8677a8e0347d9a227e4ca9c21dc20d568`
- dependencyDigests: `{"lk-837506ad-9a63-4ff5-89fa-14760c4ae30c": "f56111a84084979d9ee2d8a78a85f68944b7805b848264ff0537b84504edb416", "lk-8af90c2d-0d92-4c6d-82db-6cdd1af24d23": "0b6ea0d9dbf5926762134df4c3549bb95f588e8e04fe93667c3e057b6bd76ca6", "lk-b1778c04-481f-49fe-b21e-37a4181deeff": "f3b3a546971f53b73b983575f3241945e5abc8492493b1d66a26802ed6e1b681"}`
- passages: walloon-worksite-signalling-decree-2020/p-066ca7623262c3f43c8e4ce6 (context), walloon-worksite-signalling-decree-2020/p-01a91e73c25f345f8a420354 (cited), walloon-worksite-signalling-decree-2020/p-68f803e141b406415c219f33 (context), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-50bf46de0b08edf3b68131b9 (context), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-c5c5255fe54fb54356153af5 (cited), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-6503517099f8168cf958f953 (context), walloon-worksite-signalling-decree-2020/p-f70259084ced33af36e87607 (context), walloon-worksite-signalling-decree-2020/p-70e9d5bce4b787b270be14a3 (cited), walloon-worksite-signalling-decree-2020/p-dd0a394e64a459594b089656 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f1919bbf-4691-4f6b-8f44-3b8eb40732bb","kind":"exception","title":"Walloon government decree of 16 December 2020 on signalling works, art. 59: daytime-only works (category 5) on roads above 50 up to 90 km/h follow the category 2 signalling, but side signalling needs no lighting, signs need not be repeated on the left, cones of type IId may be used, and a vehicle equipped under art. 68, § 1, may replace the barrier","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-01a91e73c25f345f8a420354","quote":"De signalisatie bedoeld in de hoofdstukken 6 en 7 is van toepassing voor werken van 5e categorie overdag alleen op openbare wegen waar de maximum toegelaten snelheid hoger is dan 50 km/u en lager dan of gelijk aan 90 km/u."},{"id":"e2","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-01a91e73c25f345f8a420354","quote":"scheidt en van het werk zelf, niet verlicht zijn."},{"id":"e3","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-01a91e73c25f345f8a420354","quote":"2° wanneer bij het begin van de werken een FLR-inrichting van het type III bedoeld in bijlage 3 is geplaatst, wordt er geen F79 tot en met F85-verkeersbord of zijdelingse signalisatie aangebracht;"},{"id":"e4","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-01a91e73c25f345f8a420354","quote":"3° wordt de signalisatie links niet herhaald."},{"id":"e5","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-01a91e73c25f345f8a420354","quote":"4° is het gebruik van verkeerskegels van type IId als bedoeld in bijlage 2 toegestaan voor zijdelingse signalisatie;"},{"id":"e6","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-01a91e73c25f345f8a420354","quote":"5° mag de inrichting bedoeld in bijlage 4 vervangen worden door een voertuig dat uitgerust is overeenkomstig artikel 68, § 1."},{"id":"e7","sourceId":"walloon-road-supervision-signalling-decree-2007-12-19-fr","passageId":"p-c5c5255fe54fb54356153af5","quote":"La signalisation des chantiers établis sur la voie publique incombe à celui qui exécute les travaux."},{"id":"e8","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-70e9d5bce4b787b270be14a3","quote":"Dit besluit treedt in werking op 1 maart 2021."},{"id":"e9","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-01a91e73c25f345f8a420354","quote":"(1)<BWG 2024-06-06/35, art. 23, 002; Inwerkingtreding : 28-11-2024>"}],"actor":{"text":"Whoever carries out works on the public road in the Walloon Region.","evidenceIds":["e7"]},"action":{"text":"Apply the category 2 signalling, with the listed relaxations.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"conditions":[{"text":"Only for works carried out by day within the category 5 definition.","evidenceIds":["e1"]}],"exceptions":[{"text":"Side signalling and the separation of pedestrians, cyclists and moped riders need not be lit.","evidenceIds":["e2"]},{"text":"Where a type III light-arrow device stands at the start of the works, no F79 to F85 sign and no side signalling is placed.","evidenceIds":["e3"]},{"text":"The signalling is not repeated on the left.","evidenceIds":["e4"]},{"text":"Cones of type IId may be used for the side signalling.","evidenceIds":["e5"]},{"text":"A vehicle equipped under art. 68, § 1, may replace the annex 4 barrier.","evidenceIds":["e6"]}],"timing":[{"text":"The decree has applied since 1 March 2021; the current wording of this article since 28 November 2024.","evidenceIds":["e8","e9"]}],"limitations":["Read on the archived Dutch Justel consolidation (text updated to 18 November 2024). The French version is not archived: on 24 December 2026 Justel answered the request for it with a CAPTCHA page, which was not bypassed; it is listed for download through the hosted acquisition. The Dutch text has visible drafting and translation slips elsewhere (arts. 9 and 68, § 2), so compare the French text before relying on the wording.","The decree refers to signs of the 1975 Road Code, which the Walloon decree of 17 July 2025 repeals from 1 June 2027 (regulatory register). How those references read from that date was not researched.","The article was amended by the Walloon government decree of 6 June 2024, in force 28 November 2024 according to the Justel note; that decree is not archived and the earlier wording was not compared.","The drawings in the annexes (devices, beacons, barriers) are not in the archived copy, which refers to the Official Gazette of 11 February 2021. Annex text that is archived, such as dimensions and minimum heights, is not recorded here.","The authorisation of the 2007 decree, art. 10, § 2, may add signs or adapt the speed limit; it was not possible to read any individual authorisation or municipal rule.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"legalValidity":{"entryIntoForce":{"status":"KNOWN","value":"2021-03-01","evidenceIds":["e8"]},"applicationFrom":{"status":"KNOWN","value":"2024-11-28","evidenceIds":["e9"],"note":"Date of the current wording of the article according to the Justel amendment note."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; amendments after the archived version were not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"DEPENDS_ON","target":"lk-b1778c04-481f-49fe-b21e-37a4181deeff","evidenceIds":["e1"],"note":"Category 5 is defined in art. 18, 5°."},{"type":"EXCEPTION_TO","target":"lk-8af90c2d-0d92-4c6d-82db-6cdd1af24d23","evidenceIds":["e6"],"note":"Replaces the category 2 barrier."},{"type":"EXCEPTION_TO","target":"lk-837506ad-9a63-4ff5-89fa-14760c4ae30c","evidenceIds":["e2","e5","e3"],"note":"Relaxes the category 2 side signalling."}]}
```

## lk-f2d574c6-35f9-462d-9f56-69c7c93e64c9

- inputSha256: `451bc95d9ae58c63576ceec2d4cf0adb25dda11a8f13dfc1b3fadd58d8c37247`
- dependencyDigests: `{}`
- passages: walloon-worksite-signalling-decree-2020/p-c4ff1ae4e90685dbc9582a6e (context), walloon-worksite-signalling-decree-2020/p-5b94bf4e632a26f97d805e3e (cited), walloon-worksite-signalling-decree-2020/p-c539a44171a080966995fcc4 (cited), walloon-worksite-signalling-decree-2020/p-87fc31bd42327643e7953d71 (context), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-50bf46de0b08edf3b68131b9 (context), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-c5c5255fe54fb54356153af5 (cited), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-6503517099f8168cf958f953 (context), walloon-worksite-signalling-decree-2020/p-f70259084ced33af36e87607 (context), walloon-worksite-signalling-decree-2020/p-70e9d5bce4b787b270be14a3 (cited), walloon-worksite-signalling-decree-2020/p-dd0a394e64a459594b089656 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f2d574c6-35f9-462d-9f56-69c7c93e64c9","kind":"definition","title":"Walloon government decree of 16 December 2020 on signalling works, arts. 17 and 18, 1° to 4°: works fall in category 1 above 90 km/h, category 2 above 50 up to 90 km/h and category 3 at 50 km/h or less, by the highest speed limit that applies; category 4 covers works off the carriageway that endanger pedestrians, cyclists or moped riders","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-5b94bf4e632a26f97d805e3e","quote":"Wanneer op een openbare weg verschillende snelheidsbeperkingen opgelegd zijn, wordt met de maximum hoogste toegelaten snelheid rekening gehouden om de categorie van het werk vast te stellen."},{"id":"e2","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-c539a44171a080966995fcc4","quote":"1° de 1e categorie : de werken ingeplant op openbare wegen waar de maximum toegelaten snelheid hoger is dan 90 km/h;"},{"id":"e3","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-c539a44171a080966995fcc4","quote":"2° de 2e categorie : de werken ingeplant op openbare wegen waar de maximum toegelaten snelheid hoger is dan 50 km/h en lager dan of gelijk aan 90 km/h;"},{"id":"e4","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-c539a44171a080966995fcc4","quote":"2° de 3e categorie : de werken ingeplant op openbare wegen waar de maximum toegelaten snelheid lager is dan of gelijk aan 50 km/h;"},{"id":"e5","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-c539a44171a080966995fcc4","quote":"4° de 4e categorie : de werken die ingeplant zijn buiten de rijbaan maar die een gevaar betekenen voor de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen;"},{"id":"e6","sourceId":"walloon-road-supervision-signalling-decree-2007-12-19-fr","passageId":"p-c5c5255fe54fb54356153af5","quote":"La signalisation des chantiers établis sur la voie publique incombe à celui qui exécute les travaux."},{"id":"e7","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-70e9d5bce4b787b270be14a3","quote":"Dit besluit treedt in werking op 1 maart 2021."}],"actor":{"text":"Whoever carries out works on the public road in the Walloon Region.","evidenceIds":["e6"]},"action":{"text":"Determine the category of the works from the speed limit of the road, or from their place off the carriageway.","evidenceIds":["e2","e3","e4","e5"]},"conditions":[{"text":"Where several speed limits apply on the road, the highest one decides.","evidenceIds":["e1"]}],"timing":[{"text":"In force since 1 March 2021.","evidenceIds":["e7"]}],"quantities":[{"text":"Boundaries: exactly 90 km/h is category 2; exactly 50 km/h is category 3.","evidenceIds":["e3","e4"]}],"limitations":["The Justel text marks art. 18 as amended by the decree of 6 June 2024 with the note \"niet in nederlandse versie\": an amendment that does not show in the Dutch version. What changed is unknown.","The Dutch text numbers category 3 as a second \"2°\".","Read on the archived Dutch Justel consolidation (text updated to 18 November 2024). The French version is not archived: on 24 December 2026 Justel answered the request for it with a CAPTCHA page, which was not bypassed; it is listed for download through the hosted acquisition. The Dutch text has visible drafting and translation slips elsewhere (arts. 9 and 68, § 2), so compare the French text before relying on the wording.","The decree refers to signs of the 1975 Road Code, which the Walloon decree of 17 July 2025 repeals from 1 June 2027 (regulatory register). How those references read from that date was not researched.","The authorisation of the 2007 decree, art. 10, § 2, may add signs or adapt the speed limit; it was not possible to read any individual authorisation or municipal rule.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"legalValidity":{"entryIntoForce":{"status":"KNOWN","value":"2021-03-01","evidenceIds":["e7"]},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; amendments after the archived version were not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f5550479-6cc0-48e2-86da-30b712833bf1

- inputSha256: `aeb6639617d27d71a1bde86b2f64b5fb13669bfcf6a3434e1ed5ff8e236d8a1b`
- dependencyDigests: `{"lk-d650ee7d-6b36-40fd-b6b9-1d210e7ff3ee": "3a0ef7da8ed77319b18f2d6c78c626d9d238f330ef8e1ce8521b3995331d210e"}`
- passages: walloon-worksite-signalling-decree-2020/p-2cb2801a44ab8afd1a4b68f3 (context), walloon-worksite-signalling-decree-2020/p-022497280784214a7ce887e2 (cited), walloon-worksite-signalling-decree-2020/p-99009c30182b2f351087203d (context), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-50bf46de0b08edf3b68131b9 (context), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-c5c5255fe54fb54356153af5 (cited), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-6503517099f8168cf958f953 (context), walloon-worksite-signalling-decree-2020/p-f70259084ced33af36e87607 (context), walloon-worksite-signalling-decree-2020/p-70e9d5bce4b787b270be14a3 (cited), walloon-worksite-signalling-decree-2020/p-dd0a394e64a459594b089656 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f5550479-6cc0-48e2-86da-30b712833bf1","kind":"obligation","title":"Walloon government decree of 16 December 2020 on signalling works, art. 62, third paragraph: daytime-only works also carry the F47 sign and the yellow-on-black board with the name and telephone number of the person responsible for the signalling, as prescribed for each category","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-022497280784214a7ce887e2","quote":"Het verkeersbord F47 en het bord waarop in het geel, op een zwarte achtergrond, de naam staat van de verantwoordelijke voor de signalisatie en diens telefoonnummer, worden geplaatst overeenkomstig de voorschriften voor elke categorie van werken."},{"id":"e2","sourceId":"walloon-road-supervision-signalling-decree-2007-12-19-fr","passageId":"p-c5c5255fe54fb54356153af5","quote":"La signalisation des chantiers établis sur la voie publique incombe à celui qui exécute les travaux."},{"id":"e3","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-70e9d5bce4b787b270be14a3","quote":"Dit besluit treedt in werking op 1 maart 2021."}],"actor":{"text":"Whoever carries out works on the public road in the Walloon Region.","evidenceIds":["e2"]},"action":{"text":"Place the F47 sign and the name board according to the rules of the matching category.","evidenceIds":["e1"]},"timing":[{"text":"In force since 1 March 2021.","evidenceIds":["e3"]}],"limitations":["Art. 62 stands in chapter XVI, on roads of at most 50 km/h; \"each category of works\" suggests a wider reach, which is not confirmed.","Read on the archived Dutch Justel consolidation (text updated to 18 November 2024). The French version is not archived: on 24 December 2026 Justel answered the request for it with a CAPTCHA page, which was not bypassed; it is listed for download through the hosted acquisition. The Dutch text has visible drafting and translation slips elsewhere (arts. 9 and 68, § 2), so compare the French text before relying on the wording.","The decree refers to signs of the 1975 Road Code, which the Walloon decree of 17 July 2025 repeals from 1 June 2027 (regulatory register). How those references read from that date was not researched.","The authorisation of the 2007 decree, art. 10, § 2, may add signs or adapt the speed limit; it was not possible to read any individual authorisation or municipal rule.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"legalValidity":{"entryIntoForce":{"status":"KNOWN","value":"2021-03-01","evidenceIds":["e3"]},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; amendments after the archived version were not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"DEPENDS_ON","target":"lk-d650ee7d-6b36-40fd-b6b9-1d210e7ff3ee","evidenceIds":["e1"],"note":"Position and character height for roads of at most 50 km/h."}]}
```

## lk-f5e44a5c-f7fa-4e50-86f3-a7e270584295

- inputSha256: `2608ef5f5904312e257ec0f33b53064a1bfd9f0cc11b082f254b1b3fc93079ff`
- dependencyDigests: `{"lk-f2d574c6-35f9-462d-9f56-69c7c93e64c9": "451bc95d9ae58c63576ceec2d4cf0adb25dda11a8f13dfc1b3fadd58d8c37247"}`
- passages: walloon-worksite-signalling-decree-2020/p-b03eb1351327424a04d44b0e (context), walloon-worksite-signalling-decree-2020/p-e9ef99be37047537ec613503 (cited), walloon-worksite-signalling-decree-2020/p-b8da5281d96a95417861c90b (context), walloon-worksite-signalling-decree-2020/p-8de18d24c3ebfed499b75aae (context), walloon-worksite-signalling-decree-2020/p-e9b94ad34ddb4c3a52767d5e (cited), walloon-worksite-signalling-decree-2020/p-0369eace5c5d6223d7b7cccd (context), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-50bf46de0b08edf3b68131b9 (context), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-c5c5255fe54fb54356153af5 (cited), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-6503517099f8168cf958f953 (context), walloon-worksite-signalling-decree-2020/p-f70259084ced33af36e87607 (context), walloon-worksite-signalling-decree-2020/p-70e9d5bce4b787b270be14a3 (cited), walloon-worksite-signalling-decree-2020/p-dd0a394e64a459594b089656 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f5e44a5c-f7fa-4e50-86f3-a7e270584295","kind":"obligation","title":"Walloon government decree of 16 December 2020 on signalling works, arts. 45 and 49: along category 3 works side markers of type IIc stand at most 5 m apart; where pedestrians, cyclists and moped riders must use the carriageway, a corridor of at least 1.50 m (one kind of user) or 2 m (shared) separates them from traffic and from the works, reducible to 1 m where the layout allows no more","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-e9ef99be37047537ec613503","quote":"De zijdelingse afbakening van werken van 3e categorie die het verkeer sterk hinderen, wordt aangebracht door middel van de middelen van type IIc bedoeld in bijlage 2."},{"id":"e2","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-e9b94ad34ddb4c3a52767d5e","quote":"De in artikel 45 bedoelde zijdelingse signalisatie is van toepassing op de werken van 3e categorie die het verkeer weinig hinderen."},{"id":"e3","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-e9ef99be37047537ec613503","quote":"Deze afbakeningsmiddelen zijn ten hoogste 5 m van elkaar verwijderd."},{"id":"e4","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-e9ef99be37047537ec613503","quote":"Indien de inplanting van het werk de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen noodzaakt het trottoir of het fietspad te verlaten en de rijbaan te volgen, wordt langsheen het werk een gang aangebracht van ten minste:"},{"id":"e5","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-e9ef99be37047537ec613503","quote":"1° 1,50 m wanneer slechts één van de categorieën van weggebruikers er gebruik van maakt;"},{"id":"e6","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-e9ef99be37047537ec613503","quote":"2° 2 m wanneer zowel voetgangers, fietsers als bestuurders van tweewielige bromfietsen er samen gebruik van maken."},{"id":"e7","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-e9ef99be37047537ec613503","quote":"Wanneer dit vanwege de configuratie van de plaatsgesteldheid niet mogelijk is, mag de breedte van de gang teruggebracht worden tot 1 m."},{"id":"e8","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-e9ef99be37047537ec613503","quote":"scheidt van het werk zelf aangebracht, over de volledige lengte hetzij door een voldoende stevige inrichting hetzij door een beschermnet, en op een gepaste manier verlicht."},{"id":"e9","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-e9ef99be37047537ec613503","quote":"scheidt van dat van de andere weggebruikers, aangebracht en verlicht overeenkomstig de bepalingen van"},{"id":"e10","sourceId":"walloon-road-supervision-signalling-decree-2007-12-19-fr","passageId":"p-c5c5255fe54fb54356153af5","quote":"La signalisation des chantiers établis sur la voie publique incombe à celui qui exécute les travaux."},{"id":"e11","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-70e9d5bce4b787b270be14a3","quote":"Dit besluit treedt in werking op 1 maart 2021."}],"actor":{"text":"Whoever carries out works on the public road in the Walloon Region.","evidenceIds":["e10"]},"action":{"text":"Place the side markers and, where needed, the separated corridor.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"The corridor is needed where the works force pedestrians, cyclists and moped riders to leave the pavement or cycle path for the carriageway.","evidenceIds":["e4"]},{"text":"The corridor is marked off and lit on the traffic side, and separated from the works over its whole length by a sufficiently rigid device or a protective net, suitably lit.","evidenceIds":["e9","e8"]},{"text":"Art. 49 applies the same rules to works that hardly hinder traffic.","evidenceIds":["e2"]}],"exceptions":[{"text":"Where the layout makes the width impossible, the corridor may be reduced to 1 m.","evidenceIds":["e7"]}],"timing":[{"text":"In force since 1 March 2021.","evidenceIds":["e11"]}],"quantities":[{"text":"Side markers at most 5 m apart.","evidenceIds":["e3"]},{"text":"Corridor at least 1.50 m for one kind of user, 2 m when pedestrians, cyclists and moped riders share it, never less than 1 m.","evidenceIds":["e5","e6","e7"]}],"limitations":["Read on the archived Dutch Justel consolidation (text updated to 18 November 2024). The French version is not archived: on 24 December 2026 Justel answered the request for it with a CAPTCHA page, which was not bypassed; it is listed for download through the hosted acquisition. The Dutch text has visible drafting and translation slips elsewhere (arts. 9 and 68, § 2), so compare the French text before relying on the wording.","The decree refers to signs of the 1975 Road Code, which the Walloon decree of 17 July 2025 repeals from 1 June 2027 (regulatory register). How those references read from that date was not researched.","The drawings in the annexes (devices, beacons, barriers) are not in the archived copy, which refers to the Official Gazette of 11 February 2021. Annex text that is archived, such as dimensions and minimum heights, is not recorded here.","The authorisation of the 2007 decree, art. 10, § 2, may add signs or adapt the speed limit; it was not possible to read any individual authorisation or municipal rule.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"legalValidity":{"entryIntoForce":{"status":"KNOWN","value":"2021-03-01","evidenceIds":["e11"]},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; amendments after the archived version were not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"DEPENDS_ON","target":"lk-f2d574c6-35f9-462d-9f56-69c7c93e64c9","evidenceIds":["e1"],"note":"Category 3 is defined in art. 18."}]}
```

## lk-fd76db41-7bfe-49a2-b250-5ead95d68cd7

- inputSha256: `2c4e7ba38e6f69dfb8804f5c4d80a448ff3c9b33500eee0a987421d1f3e6518f`
- dependencyDigests: `{"lk-f2d574c6-35f9-462d-9f56-69c7c93e64c9": "451bc95d9ae58c63576ceec2d4cf0adb25dda11a8f13dfc1b3fadd58d8c37247"}`
- passages: walloon-worksite-signalling-decree-2020/p-87fc31bd42327643e7953d71 (context), walloon-worksite-signalling-decree-2020/p-af6dc1d5055a69b1f4426d3a (cited), walloon-worksite-signalling-decree-2020/p-f646fb03753ac6d9fda60492 (context), walloon-worksite-signalling-decree-2020/p-64908e6d6c793104815fdcca (context), walloon-worksite-signalling-decree-2020/p-28a2799318ac3073d4b6a988 (cited), walloon-worksite-signalling-decree-2020/p-0676ab2ff21720e6fe9b6e6e (context), walloon-worksite-signalling-decree-2020/p-692520c4551940610f8f79b1 (context), walloon-worksite-signalling-decree-2020/p-f770d9ad156f3b4409033270 (cited), walloon-worksite-signalling-decree-2020/p-9f0564062b04625a8c7e15c3 (context), walloon-worksite-signalling-decree-2020/p-625ec103339f71348ea040f8 (context), walloon-worksite-signalling-decree-2020/p-cdf5e94ebe8daf41bb19b103 (cited), walloon-worksite-signalling-decree-2020/p-a3b611ef2a006de714224548 (context), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-50bf46de0b08edf3b68131b9 (context), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-c5c5255fe54fb54356153af5 (cited), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-6503517099f8168cf958f953 (context), walloon-worksite-signalling-decree-2020/p-f70259084ced33af36e87607 (context), walloon-worksite-signalling-decree-2020/p-70e9d5bce4b787b270be14a3 (cited), walloon-worksite-signalling-decree-2020/p-dd0a394e64a459594b089656 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fd76db41-7bfe-49a2-b250-5ead95d68cd7","kind":"prohibition","title":"Walloon government decree of 16 December 2020 on signalling works, arts. 20, 25, 28 and 32: category 1 works have a buffer zone of at least 100 m before the work zone that no staff may enter and where no equipment or material may be left","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-af6dc1d5055a69b1f4426d3a","quote":"2. Voor de veiligheid wordt een zone met een lengte van ten minste 100 m ingesteld vóór de interventiezone op de werkplek, de zogenaamde bufferzone;"},{"id":"e2","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-af6dc1d5055a69b1f4426d3a","quote":"is de toegang tot de bufferzone verboden voor al het personeel en mag de zone niet worden gebruikt voor het deponeren van apparatuur of materiaal."},{"id":"e3","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-28a2799318ac3073d4b6a988","quote":"Om veiligheidsredenen wordt een zone van minstens 100 m lang, bekend als de bufferzone, vóór de interventiezone van de werken van de 1ste categorie ingericht op een autosnelweg met weinig verkeershinder."},{"id":"e4","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-28a2799318ac3073d4b6a988","quote":"De toegang tot de bufferzone is verboden voor al het personeel en mag niet worden gebruikt voor het deponeren van apparatuur of materiaal."},{"id":"e5","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-f770d9ad156f3b4409033270","quote":"De in artikel 20 bedoelde signalisatie is van toepassing aan het beging van werken van 1e categorie op de andere openbare wegen die het verkeer sterk hinderen."},{"id":"e6","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-cdf5e94ebe8daf41bb19b103","quote":"De in artikel 28 bedoelde signalisatie is van toepassing aan het begin van werken van 1e categorie op de andere openbare wegen die het verkeer weinig hinderen."},{"id":"e7","sourceId":"walloon-road-supervision-signalling-decree-2007-12-19-fr","passageId":"p-c5c5255fe54fb54356153af5","quote":"La signalisation des chantiers établis sur la voie publique incombe à celui qui exécute les travaux."},{"id":"e8","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-70e9d5bce4b787b270be14a3","quote":"Dit besluit treedt in werking op 1 maart 2021."}],"actor":{"text":"Whoever carries out works on the public road in the Walloon Region.","evidenceIds":["e7"]},"action":{"text":"Lay out the buffer zone, and keep all staff, equipment and material out of it.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Category 1: motorways and other roads above 90 km/h, for strongly and hardly hindering works alike.","evidenceIds":["e1","e3","e5","e6"]}],"timing":[{"text":"In force since 1 March 2021.","evidenceIds":["e8"]}],"quantities":[{"text":"At least 100 m long.","evidenceIds":["e1","e3"]}],"limitations":["Arts. 25 and 32 extend \"the signalling\" of arts. 20 and 28 to other roads above 90 km/h; this record reads that as including the buffer zone.","Read on the archived Dutch Justel consolidation (text updated to 18 November 2024). The French version is not archived: on 24 December 2026 Justel answered the request for it with a CAPTCHA page, which was not bypassed; it is listed for download through the hosted acquisition. The Dutch text has visible drafting and translation slips elsewhere (arts. 9 and 68, § 2), so compare the French text before relying on the wording.","The decree refers to signs of the 1975 Road Code, which the Walloon decree of 17 July 2025 repeals from 1 June 2027 (regulatory register). How those references read from that date was not researched.","The authorisation of the 2007 decree, art. 10, § 2, may add signs or adapt the speed limit; it was not possible to read any individual authorisation or municipal rule.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"legalValidity":{"entryIntoForce":{"status":"KNOWN","value":"2021-03-01","evidenceIds":["e8"]},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; amendments after the archived version were not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"DEPENDS_ON","target":"lk-f2d574c6-35f9-462d-9f56-69c7c93e64c9","evidenceIds":["e5","e6"],"note":"Category 1 is defined in art. 18, 1°."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### walloon-worksite-signalling-decree-2020 p-066ca7623262c3f43c8e4ce6 (context by lk-f1919bbf-4691-4f6b-8f44-3b8eb40732bb)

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

### walloon-worksite-signalling-decree-2020 p-01a91e73c25f345f8a420354 (cited by lk-f1919bbf-4691-4f6b-8f44-3b8eb40732bb)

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

### walloon-worksite-signalling-decree-2020 p-68f803e141b406415c219f33 (context by lk-f1919bbf-4691-4f6b-8f44-3b8eb40732bb)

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

### walloon-road-supervision-signalling-decree-2007-12-19-fr p-50bf46de0b08edf3b68131b9 (context by lk-f1919bbf-4691-4f6b-8f44-3b8eb40732bb, lk-f2d574c6-35f9-462d-9f56-69c7c93e64c9, lk-f5550479-6cc0-48e2-86da-30b712833bf1, lk-f5e44a5c-f7fa-4e50-86f3-a7e270584295, lk-fd76db41-7bfe-49a2-b250-5ead95d68cd7)

```text
Art. 9. [1 Le placement des signaux routiers qui imposent une obligation ou qui marquent une interdiction incombe à l'autorité qui a pris la mesure. Toute autre signalisation incombe à l'autorité qui a la gestion de la voirie.
Par dérogation à l'alinéa 1er, le placement des signaux routiers formalisant les règlements complémentaires arrêtés en vertu de l'article 2, 2° et 3°, et de l'article 5, alinéa 3, incombe à l'autorité qui a la gestion de la voirie.]1
----------
(1)<Inséré par DRW 2018-07-17/04, art. 89, 004; En vigueur : 01-01-2019>
CHAPITRE VI. [1 - La signalisation des obstacles et des chantiers]1
----------
(1)<Inséré par DRW 2018-07-17/04, art. 89, 004; En vigueur : 01-01-2019>
```

### walloon-road-supervision-signalling-decree-2007-12-19-fr p-c5c5255fe54fb54356153af5 (cited by lk-f1919bbf-4691-4f6b-8f44-3b8eb40732bb, lk-f2d574c6-35f9-462d-9f56-69c7c93e64c9, lk-f5550479-6cc0-48e2-86da-30b712833bf1, lk-f5e44a5c-f7fa-4e50-86f3-a7e270584295, lk-fd76db41-7bfe-49a2-b250-5ead95d68cd7)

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

### walloon-road-supervision-signalling-decree-2007-12-19-fr p-6503517099f8168cf958f953 (context by lk-f1919bbf-4691-4f6b-8f44-3b8eb40732bb, lk-f2d574c6-35f9-462d-9f56-69c7c93e64c9, lk-f5550479-6cc0-48e2-86da-30b712833bf1, lk-f5e44a5c-f7fa-4e50-86f3-a7e270584295, lk-fd76db41-7bfe-49a2-b250-5ead95d68cd7)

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

### walloon-worksite-signalling-decree-2020 p-f70259084ced33af36e87607 (context by lk-f1919bbf-4691-4f6b-8f44-3b8eb40732bb, lk-f2d574c6-35f9-462d-9f56-69c7c93e64c9, lk-f5550479-6cc0-48e2-86da-30b712833bf1, lk-f5e44a5c-f7fa-4e50-86f3-a7e270584295, lk-fd76db41-7bfe-49a2-b250-5ead95d68cd7)

```text
Art. 72. Het ministerieel besluit van 7 mei 1999 betreffende het signaleren van werken en verkeersbelemmeringen op de openbare weg wordt opgeheven.
```

### walloon-worksite-signalling-decree-2020 p-70e9d5bce4b787b270be14a3 (cited by lk-f1919bbf-4691-4f6b-8f44-3b8eb40732bb, lk-f2d574c6-35f9-462d-9f56-69c7c93e64c9, lk-f5550479-6cc0-48e2-86da-30b712833bf1, lk-f5e44a5c-f7fa-4e50-86f3-a7e270584295, lk-fd76db41-7bfe-49a2-b250-5ead95d68cd7)

```text
Art. 73. Dit besluit treedt in werking op 1 maart 2021.
Bij wijze van overgangsmaatregel kunnen voor de toelatingen die overeenkomstig artikel 78.1.1. van de Wegcode of artikel 10, § 2, van het decreet van 19 december 2007 zijn afgeleverd vóór de inwerkingtreding van dit besluit, de signalisatie van werken, met uitzondering van werken van 1e categorie, worden geplaatst overeenkomstig het ministerieel besluit van 7 mei 1999 betreffende het signaleren van werken en verkeersbelemmeringen op de openbare weg.
```

### walloon-worksite-signalling-decree-2020 p-dd0a394e64a459594b089656 (context by lk-f1919bbf-4691-4f6b-8f44-3b8eb40732bb, lk-f2d574c6-35f9-462d-9f56-69c7c93e64c9, lk-f5550479-6cc0-48e2-86da-30b712833bf1, lk-f5e44a5c-f7fa-4e50-86f3-a7e270584295, lk-fd76db41-7bfe-49a2-b250-5ead95d68cd7)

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

### walloon-worksite-signalling-decree-2020 p-c4ff1ae4e90685dbc9582a6e (context by lk-f2d574c6-35f9-462d-9f56-69c7c93e64c9)

```text
Art. 16.§ 1.[1 ...]1
§ 2. Op werken met een lengte van meer dan 2 km wordt een bord met de resterende lengte van de overblijvende werken, type IL als bedoeld in bijlage 1, in de volgende volgorde langs de werken geplaatst:
1° Voor werken tussen 2 en 6 km lang, ongeveer 200 m na het begin van het werk, tussen de helft en driekwart van de lengte van het werk, 1 km van het einde van het werk en dicht bij de signalisatie van het einde van het werk;
2° Voor werken langer dan 6 km, ongeveer 200 m na het begin van het werk, de helft van de lengte van het werk, driekwart van de lengte van het werk, 1 km van het einde van het werk en in de buurt van de signalisatie van het einde van het werk.
----------
(1)<BWG 2024-06-06/35, art. 8, 002; Inwerkingtreding : 28-11-2024>
```

### walloon-worksite-signalling-decree-2020 p-5b94bf4e632a26f97d805e3e (cited by lk-f2d574c6-35f9-462d-9f56-69c7c93e64c9)

```text
Art. 17. Er wordt rekening gehouden met de maximum toegelaten snelheid om de categorie van het werk vast te stellen. Wanneer op een openbare weg verschillende snelheidsbeperkingen opgelegd zijn, wordt met de maximum hoogste toegelaten snelheid rekening gehouden om de categorie van het werk vast te stellen.
```

### walloon-worksite-signalling-decree-2020 p-c539a44171a080966995fcc4 (cited by lk-f2d574c6-35f9-462d-9f56-69c7c93e64c9)

```text
Art. 18.De werken worden in zes categorieën gerangschikt als volgt:
1° de 1e categorie : de werken ingeplant op openbare wegen waar de maximum toegelaten snelheid hoger is dan 90 km/h;
2° de 2e categorie : de werken ingeplant op openbare wegen waar de maximum toegelaten snelheid hoger is dan 50 km/h en lager dan of gelijk aan 90 km/h;
2° de 3e categorie : de werken ingeplant op openbare wegen waar de maximum toegelaten snelheid lager is dan of gelijk aan 50 km/h;
4° de 4e categorie : de werken die ingeplant zijn buiten de rijbaan maar die een gevaar betekenen voor de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen;
5° de 5e categorie, de werken die uitsluitend uitgevoerd worden :
a) tussen het aanbreken van de dag en het vallen van de avond en wanneer het mogelijk is duidelijk te zien tot op een afstand van ongeveer 200 m;
b) gedurende de nacht voor maximaal 12 uur, behalve in geval van mist of zware buien;
6° de 6e categorie : de werken die vanwege hun relatief lage verplaatsingssnelheid of vanwege hun veelvuldig stilstaan voor het uitvoeren van werken slechts kortstondig het verkeer hinderen en dit bij goede weersomstandigheden, in afwezigheid van mist of zware buien.
----------
(1) niet in nederlandse versieHOOFDSTUK II. - Werken van 1e categorie op autosnelwegen die het verkeer sterk hinderen
Afdeling 1. - Signalisatie vóór de werken
```

### walloon-worksite-signalling-decree-2020 p-87fc31bd42327643e7953d71 (context by lk-f2d574c6-35f9-462d-9f56-69c7c93e64c9, lk-fd76db41-7bfe-49a2-b250-5ead95d68cd7)

```text
Art. 19.§ 1. Alle in dit artikel bedoelde borden, die zich vóór de werken van 1e categorie bevinden op een autosnelweg die het verkeer ernstig hindert, worden zowel links als rechts van de rijbaan geplaatst.
§ 2 De verkeersborden A31 en D1 worden in het in artikel 5, lid 1, bedoelde referentiepunt geplaatst in een in bijlage 3 bedoelde kaderinrichting van type I.
De rijstrookvermindering voor het verkleinen of wegwerken van de rijstrook wordt uitgevoerd over een afstand van minstens 150 m.
De geleiding die op dit punt begint, gebeurt met behulp van de in bijlage 2 bedoelde middelen van het type Ia.2 of Ib.2.
[1 Deze bakens zijn maximaal 5 m van elkaar verwijderd. Eén baken op drie is uitgerust met een licht van het type L8L of L8M, C1 geel volgens NBN EN 12352 of gelijkwaardig. Deze lichten knipperen achter elkaar]1.
Er worden ten minste twee verkeersborden D1, waarvan de pijl onder een hoek van ongeveer 45° naar beneden gericht is, geplaatst boven de bakens en de lichten, op ongeveer 50 m van elkaar.
§ 3. De verkeersborden van het model F79 tot F85 worden geplaatst op 1.500 m en herhaald op 1.000 m en op 250 m.
Op het eerste verkeersbord wordt een lamp aangebracht.
§ 4. Een verkeersbord C43 dat de snelheid beperkt tot 90 km/h wordt geplaatst op 1.100 m; het wordt op 300 m aangekondigd door een identiek verkeersbord, aangevuld met een afstandsonderbord.
Een verkeersbord C43 dat de snelheid beperkt tot 70 km/h wordt geplaatst op 500 m en herhaald op 150 m.
Indien de plaatsgesteldheid het vereist, wordt op 150 m evenwel een verkeersbord C43 geplaatst, dat de snelheid beperkt tot 50 km/h.
Afhankelijk van de configuratie van het terrein en in overleg met de wegbeheerder kan een snelheidslimiet worden aangepast aan het tijdstip van de dag en de positie langs de locatie via variabele informatiepanelen (VMS).
§ 5. Een verkeersbord C39 wordt op 500 m afstand geplaatst.
§ 6. Een verkeersbord A51 aangevuld met een onderbord van 1100 x 900 mm, dat een rij voertuigen voorstelt, wordt in een kaderinrichting van type I in bijlage 3 tussen 3 000 en 1 500 m geplaatst.
----------
(1)<BWG 2024-06-06/35, art. 10, 002; Inwerkingtreding : 28-11-2024>
Afdeling 2. - Signalisatie aan het begin van het werk
```

### walloon-worksite-signalling-decree-2020 p-2cb2801a44ab8afd1a4b68f3 (context by lk-f5550479-6cc0-48e2-86da-30b712833bf1)

```text
Art. 61. De signalisatie bedoeld in de hoofdstukken 10 en 12 is van toepassing voor werken van 5e categorie overdag alleen op openbare wegen waar de maximum toegelaten snelheid lager is dan of gelijk aan 50 km/u, die ingeplant zijn buiten de rijbaan maar die een gevaar betekenen voor de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen. Evenwel is geen verlichting vereist.
```

### walloon-worksite-signalling-decree-2020 p-022497280784214a7ce887e2 (cited by lk-f5550479-6cc0-48e2-86da-30b712833bf1)

```text
Art. 62. Wanneer het tijdens de dag niet meer mogelijk is duidelijk te zien tot op een afstand van ongeveer 200 m wordt het werk gestaakt en het normale verkeer hersteld.
Indien om een of andere reden het normaal verkeer niet kan worden hersteld, blijft de signalisatie van de werken van 5e categorie overdag alleen op openbare wegen waar de maximum toegelaten snelheid lager is dan of gelijk aan 50 km/u, staan en worden de signalisatie van de geleiding en de zijdelingse signalisatie aangevuld met lampen.
Het verkeersbord F47 en het bord waarop in het geel, op een zwarte achtergrond, de naam staat van de verantwoordelijke voor de signalisatie en diens telefoonnummer, worden geplaatst overeenkomstig de voorschriften voor elke categorie van werken.
HOOFDSTUK XVII. - Werken van 5e categorie `s nachts
```

### walloon-worksite-signalling-decree-2020 p-99009c30182b2f351087203d (context by lk-f5550479-6cc0-48e2-86da-30b712833bf1)

```text
Art. 63.De signalisatie zoals voorzien in de hoofdstukken 13 tot 16 is van toepassing op werken van 5e categorie 's nachts.
Daarnaast is de signalisatie die voor en aan het begin van het werk is opgesteld, voorzien van lampen.
[1 In de zone van de nadering van de werken zijn de geleidebakens maximum 5 m van elkaar verwijderd . Eén baken op drie is uitgerust met een licht van het type L8L of L8M, C1 geel volgens NBN EN 12352 of gelijkwaardig. Deze lichten knipperen achter elkaar]1.
----------
(1)<BWG 2024-06-06/35, art. 25, 002; Inwerkingtreding : 28-11-2024>
HOOFDSTUK XVIII. - Werken van 6e categorie
Afdeling 1. - Algemene bepalingen
```

### walloon-worksite-signalling-decree-2020 p-b03eb1351327424a04d44b0e (context by lk-f5e44a5c-f7fa-4e50-86f3-a7e270584295)

```text
Art. 44. Aan het begin van werken van 3e categorie die het verkeer ernstig hinderen, wordt een inrichting als bedoeld in bijlage 4 geplaatst.
Een verkeersbord D1 waarvan de pijl onder een hoek van ongeveer 45° naar beneden gericht is, geplaatst boven het hek. De onderrand van het verkeersbord bevindt zich op ten minste 1,50 m boven de grond. Een licht wordt boven dit verkeersbord geplaatst.
Over de gehele breedte van het hek worden de lampen op een maximale afstand van 1 m van elkaar bevestigd. Het aantal lampen mag niet minder dan drie bedragen.
De gehele inrichting kan worden vervangen of aangevuld door een FLR-inrichting van het type III als bedoeld in bijlage 3, waarop het D1-verkeersbord is aangebracht.
Indien om een of andere reden het hek niet helemaal de toegang verhindert tot de rijbaan of tot het gedeelte van de rijbaan dat aan het verkeer onttrokken is, worden tijdens de dag verkeerskegels van het type IId bedoeld in bijlage 2 geplaatst in het verlengde van het hek, ten einde heel het gedeelte van de openbare weg dat voor de weggebruikers ontoegankelijk gemaakt is, afdoende aan te duiden.
Indien op het gedeelte van de rijbaan dat nog toegankelijk is voor het verkeer, dat verkeer slechts toegelaten wordt in één richting, wordt boven het hek, geplaatst aan het tegenovergestelde uiteinde van het werk en dat het verkeer op dit gedeelte van de rijbaan verhindert, in het midden een verkeersbord C1 aangebracht, waarvan de onderrand zich op ten minste 1,50 m boven de grond bevindt. Een lamp wordt boven dit verkeersbord geplaatst.
Indien de inplanting van het werk zo is dat het verkeer op de rijbaan in de twee richtingen verboden is, wordt boven het hek, geplaatst aan elk van de uiteinden van het werk, in het midden een verkeersbord C3 aangebracht, eventueel aangevuld met een onderbord "uitgezonderd plaatselijk verkeer"; de onderrand van dit verkeersbord bevindt zich op ten minste 1,50 m boven de grond. Een lamp wordt boven het verkeersbord geplaatst.
Afdeling 3. - Zijdelingse signalisatie
```

### walloon-worksite-signalling-decree-2020 p-e9ef99be37047537ec613503 (cited by lk-f5e44a5c-f7fa-4e50-86f3-a7e270584295)

```text
Art. 45. De zijdelingse afbakening van werken van 3e categorie die het verkeer sterk hinderen, wordt aangebracht door middel van de middelen van type IIc bedoeld in bijlage 2.
Deze afbakeningsmiddelen zijn ten hoogste 5 m van elkaar verwijderd.
Indien de inplanting van het werk de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen noodzaakt het trottoir of het fietspad te verlaten en de rijbaan te volgen, wordt langsheen het werk een gang aangebracht van ten minste:
1° 1,50 m wanneer slechts één van de categorieën van weggebruikers er gebruik van maakt;
2° 2 m wanneer zowel voetgangers, fietsers als bestuurders van tweewielige bromfietsen er samen gebruik van maken.
Wanneer dit vanwege de configuratie van de plaatsgesteldheid niet mogelijk is, mag de breedte van de gang teruggebracht worden tot 1 m.
In dit geval wordt :
1° de afbakening die het verkeer van de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen scheidt van dat van de andere weggebruikers, aangebracht en verlicht overeenkomstig de bepalingen van het eerste en het tweede lid;
2° de afbakening die het verkeer van de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen scheidt van het werk zelf aangebracht, over de volledige lengte hetzij door een voldoende stevige inrichting hetzij door een beschermnet, en op een gepaste manier verlicht.
Afdeling 4. - Signalisatie van het einde van het werk
```

### walloon-worksite-signalling-decree-2020 p-b8da5281d96a95417861c90b (context by lk-f5e44a5c-f7fa-4e50-86f3-a7e270584295)

```text
Art. 46. Het verkeersbord F47 en de verkeersborden die het einde van een verbod aanduiden, worden geplaatst op maximum 25 m voorbij het einde van werken van 3e categorie die het verkeer sterk hinderen of voorbij het laatste afbakeningsmiddel.
Het bord waarop in het geel, op een zwarte achtergrond, de naam staat van de verantwoordelijke voor de signalisatie en diens telefoonnummer, wordt maximum 50 m na afloop van het werk geplaatst. De letters en cijfers op dit bord hebben een hoogte van ten minste 0,06 m.
HOOFDSTUK IX. - Werken van 3e categorie die het verkeer weinig hinderen
Afdeling 1. - Signalisatie vóór de werken
```

### walloon-worksite-signalling-decree-2020 p-8de18d24c3ebfed499b75aae (context by lk-f5e44a5c-f7fa-4e50-86f3-a7e270584295)

```text
Art. 48. Aan het begin van werken van 3e categorie die het verkeer weinig hinderen, wordt een inrichting als bedoeld in bijlage 4 geplaatst.
Indien minstens een gedeelte van het werk op de rijbaan ligt, wordt een verkeersbord D1 waarvan de pijl onder een hoek van ongeveer 45° naar beneden gericht is, geplaatst boven het hek; de onderrand van het verkeersbord bevindt zich op ten minste 1,50 m boven de grond. Boven dit verkeersbord wordt een lamp geplaatst.
Over de gehele breedte van het hek worden de lampen op een maximale afstand van 1 m van elkaar bevestigd. Het aantal lampen mag niet minder dan drie bedragen. Het aantal lampen kan niet minder dan drie zijn.
De gehele inrichting kan worden vervangen of aangevuld door een FLR-inrichting van het type III als bedoeld in bijlage 3, waarop het D1-verkeersbord is aangebracht.
Afdeling 3. - Zijdelingse signalisatie
```

### walloon-worksite-signalling-decree-2020 p-e9b94ad34ddb4c3a52767d5e (cited by lk-f5e44a5c-f7fa-4e50-86f3-a7e270584295)

```text
Art. 49. De in artikel 45 bedoelde zijdelingse signalisatie is van toepassing op de werken van 3e categorie die het verkeer weinig hinderen.
Afdeling 4. - Signalisatie van het einde van het werk
```

### walloon-worksite-signalling-decree-2020 p-0369eace5c5d6223d7b7cccd (context by lk-f5e44a5c-f7fa-4e50-86f3-a7e270584295)

```text
Art. 50. De in artikel 46 bedoelde signalisatie van het einde van het werk is van toepassing op de werken van de 3e categorie die het verkeer weinig hinderen.
HOOFDSTUK X. - Werk van 4e categorie waarbij de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen het trottoir of fietspad moeten verlaten, zonder op de rijbaan te komen
Afdeling 1. - Signalisatie vóór de werken
```

### walloon-worksite-signalling-decree-2020 p-af6dc1d5055a69b1f4426d3a (cited by lk-fd76db41-7bfe-49a2-b250-5ead95d68cd7)

```text
Art. 20.Aan het begin van werken van 1e categorie op een autosnelweg die het verkeer sterk hinderen:
1° op elke voor het verkeer afgesloten rijstrook wordt een FLR (Folding Light Arrow)-inrichting van het in bijlage 3 bedoelde type III geplaatst;
2. Voor de veiligheid wordt een zone met een lengte van ten minste 100 m ingesteld vóór de interventiezone op de werkplek, de zogenaamde bufferzone;
3° tijdelijke lengtemarkeringen worden links en rechts aangebracht om elke rijstrook aan te geven wanneer ten minste één rijstrook wordt omgeleid of verkleind, [1 en indien de duur van de werken meer dan 7 dagen bedraagt]1.
[1 Wat betreft lid 1, 1°, is er geen sprake van tijdelijke omlegging van rijstroken en is het verkeersbord D1 niet op de inrichting aangebracht. ]1.
Met betrekking tot het eerste lid, 2°, is de toegang tot de bufferzone verboden voor al het personeel en mag de zone niet worden gebruikt voor het deponeren van apparatuur of materiaal.
Met betrekking tot lid 1, punt 3, begint de tijdelijke markering 50 m vóór de omleiding of vermindering van de rijbaan.
----------
(1)<BWG 2024-06-06/35, art. 11, 002; Inwerkingtreding : 28-11-2024>
Afdeling 3. - Zijdelingse signalisatie
```

### walloon-worksite-signalling-decree-2020 p-f646fb03753ac6d9fda60492 (context by lk-fd76db41-7bfe-49a2-b250-5ead95d68cd7)

```text
Art. 21.§ 1. De zijdelingse signalisatie van werken van 1e categorie op een autosnelweg die het verkeer sterk hinderen, wordt uitgevoerd hetzij:
1° met behulp van middelen van het type Ia.2, Ib.2 of IIc als bedoeld in bijlage 2;
2° door middel van een vasthoudinrichting voor fysieke scheiding.
Wat het eerste lid, punt 1° betreft, zijn deze afbakeningsmiddelen ten hoogste 30 m van elkaar verwijderd. De afbakeningsmiddelen moeten op een minimumafstand van ten minste 0,50 m van het werkgebied worden geplaatst om een veiligheidszone te vormen.
Wat lid 1, punt 2, betreft, worden deze middelen overtroffen door bakens van het in bijlage 2 bedoelde type IIIa of IIIb met een onderlinge afstand van maximaal 30 meter. Deze bakens hebben een minimale afmeting van 400 cm2 over deze 30 m lengte. Zij bestaan uit afwisselend rode en witte strepen. De retroreflectie van deze strepen moet in overeenstemming zijn met [1 tabel 2-3A]1 van PTV 662. De middelen zijn uitgerust met gele retroreflectoren op elk van de zijvlakken volgens NBN EN 12899-3 of gelijkwaardig. Deze retroflectoren meten minimaal 40 cm2 en staan niet meer dan 10 m uit elkaar.
Wanneer een autoweg met tweerichtingsverkeer wordt aangelegd, is de beveiliging voor fysieke afscheiding verplicht ter hoogte van de middenberm en voor een afstand van 100 m aan weerszijden van de weg. Het is ook verplicht op het gehele tweerichtingsverkeer als het verkeer op ten minste 2 rijstroken in elke rijrichting wordt onderhouden.
Tijdelijke scheiders zijn middelen met een minimum T3-niveau volgens NBN EN 1317-2 of gelijkwaardig.
De mate van beperking is afhankelijk van de duur van de werken.
Aantal dagen Positie van het veiligheidshek Mate van beperking Werkingsbreedte ASI
> 7 X H2 - A
Y T3 minimum W5 maximum A ou B
≤ 7 X et Y T3 minimum W5 maximum A ou B
X: inrichting die zich stroomopwaarts/afwaarts van de werken bevindt. Y: inrichting die grenst aan de werken.
De uiteinden van de aan het verkeer blootgestelde beveiligingssystemen mogen niet vrij worden gelaten. Voor gebieden waar de toegestane maximumsnelheid meer dan 50 km/h bedraagt, moet een eindinrichting worden verstrekt die wordt getest overeenkomstig NBN ENV 1317-4 of een gelijkwaardige inrichting.
Voor inrichtingen die langer zijn dan een kilometer wordt elke kilometer een kantelbeveiliging geïnstalleerd.
§ 2 Wanneer de breedte van de vrije weg in de richting van het betrokken verkeer gelijk is aan of groter is dan 3,5 m en het verkeer door een afscherming van de werkplek wordt gescheiden, wordt de snelheidsbeperking verlaagd tot 90 km/uur.
De verkeersborden C39 en C43 worden om de 500 m herhaald als de lengte van dit traject minder dan of gelijk is aan 2 km, of om de 1000 m als de lengte groter is dan 2 km.
§ 3 Tijdens een bouwplaats die meer dan 7 dagen duurt, worden er tijdelijke lengtemarkeringen aangebracht om elke rijstrook aan te geven die wordt omgeleid of verkleind wanneer de betreffende verkeersrichting meerdere rijstroken omvat.
----------
(1)<BWG 2024-06-06/35, art. 12, 002; Inwerkingtreding : 28-11-2024>
```

### walloon-worksite-signalling-decree-2020 p-64908e6d6c793104815fdcca (context by lk-fd76db41-7bfe-49a2-b250-5ead95d68cd7)

```text
Art. 27.§ 1. De signalisatie vóór de werken van 1e categorie op een autosnelweg met weinig verkeershinder wordt uitgevoerd overeenkomstig de paragrafen 2 en 3.
§ 2. Als de inrichting van het werk leidt tot een rijbaanversmalling:
1° de verkeersborden A31 en D1 worden in het in artikel 5, lid 1, bedoelde referentiepunt geplaatst in een in bijlage 3 bedoelde kaderinrichting van type I.
2° een verkeersbord C43 dat de snelheid beperkt tot 90 km/h wordt geplaatst op 400 m;
3° de verkeersborden A7 en C43 worden op 150 m van het verkeersbord A31 geplaatst in een kaderinrichting van type I bedoeld in bijlage 3;
4° een verkeersbord C39 wordt op 500 m afstand geplaatst wat het eerste lid, 1°, betreft, indien de plaatsgesteldheid het toelaat, wordt te beginnen vanaf dit verkeersbord, een geleiding uitgezet. Indien het verkeersbord A31 geplaatst wordt op een plaats die verder af ligt, wordt de afstand waarop het werk ingeplant is, bij benadering vermeld op een afstandsonderbord. In dit geval begint de geleiding eveneens op deze plaats. De geleiding wordt aangebracht door de middelen van type Ia.2 ou Ib.2 bedoeld in bijlage 2. Deze bakens zijn [1 maximum 5 m van elkaar verwijderd. Eén baken op drie is uitgerust met een licht van het type L8L of L8M en de kleur geel C1.]1.
Wat het eerste lid, 2°, betreft, wordt het verkeersbord dat de snelheid beperkt tot 90 km/h, op 200 m aangekondigd door een identiek verkeersbord, aangevuld door een afstandsonderbord. Het wordt op 150 m herhaald. Indien de plaatsgesteldheid het vereist, wordt op 150 m evenwel een verkeersbord C43 geplaatst, dat de snelheid beperkt tot 70 km/h.
Met betrekking tot lid 1, punt 3, moet verkeersbord A7 op een afstand van 1 000 m worden aangekondigd door een identiek verkeerbord dat in een in bijlage 3 bedoelde kaderinrichting van type I wordt geplaatst, aangevuld met een F81-verkeersbord.
§ 3 Indien de inrichting van de bouwplaats niet leidt tot een vernauwing van de rijbaan, wordt het A31-signaal op 300 m van het begin van de bouwplaats geplaatst en aangevuld met een extra afstandsbord.
----------
(1)<BWG 2024-06-06/35, art. 15, 002; Inwerkingtreding : 28-11-2024>
Afdeling 2. - Signalisatie aan het begin van het werk
```

### walloon-worksite-signalling-decree-2020 p-28a2799318ac3073d4b6a988 (cited by lk-fd76db41-7bfe-49a2-b250-5ead95d68cd7)

```text
Art. 28.Om veiligheidsredenen wordt een zone van minstens 100 m lang, bekend als de bufferzone, vóór de interventiezone van de werken van de 1ste categorie ingericht op een autosnelweg met weinig verkeershinder.
De toegang tot de bufferzone is verboden voor al het personeel en mag niet worden gebruikt voor het deponeren van apparatuur of materiaal.
[1 Tijdens werken die meer dan 7 dagen duren, worden er tijdelijke lengtemarkeringen aangebracht om elke rijstrook aan te geven die wordt omgeleid of verkleind wanneer de betreffende verkeersrichting meerdere rijstroken omvat]1.
----------
(1)<BWG 2024-06-06/35, art. 16, 002; Inwerkingtreding : 28-11-2024>
Afdeling 3. - Zijdelingse signalisatie
```

### walloon-worksite-signalling-decree-2020 p-0676ab2ff21720e6fe9b6e6e (context by lk-fd76db41-7bfe-49a2-b250-5ead95d68cd7)

```text
Art. 29.De zijdelingse afbakening van werken van 1ste categorie op een autosnelweg die het verkeer weinig hinderen, wordt aangebracht door middel van de middelen van type IIc bedoeld in bijlage 2.
[1 Deze afbakeningsmiddelen zijn ten hoogste 30 m van elkaar verwijderd. De afbakeningsmiddelen moeten op een minimumafstand van ten minste 0,50 m van het werkgebied worden geplaatst om een veiligheidszone te vormen.
Tijdens werken die meer dan 7 dagen duren, worden er tijdelijke lengtemarkeringen aangebracht om elke rijstrook aan te geven die wordt omgeleid of verkleind wanneer de betreffende verkeersrichting meerdere rijstroken omvat]1.
----------
(1)<BWG 2024-06-06/35, art. 17, 002; Inwerkingtreding : 28-11-2024>
Afdeling 4. - Signalisatie van het einde van het werk
```

### walloon-worksite-signalling-decree-2020 p-692520c4551940610f8f79b1 (context by lk-fd76db41-7bfe-49a2-b250-5ead95d68cd7)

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

### walloon-worksite-signalling-decree-2020 p-f770d9ad156f3b4409033270 (cited by lk-fd76db41-7bfe-49a2-b250-5ead95d68cd7)

```text
Art. 25. De in artikel 20 bedoelde signalisatie is van toepassing aan het beging van werken van 1e categorie op de andere openbare wegen die het verkeer sterk hinderen.
Indien op het gedeelte van de rijbaan dat voor het verkeer gesloten wordt het plaatselijk verkeer wordt toegelaten, wordt de kaderinrichting van type I bedoeld in bijlage 3 aangevuld met een onderbord "uitgezonderd plaatselijk verkeer".
Afdeling 3. - Zijdelingse signalisatie, signalisatie van het einde van het werk en veelvoorkomende toepassingen
```

### walloon-worksite-signalling-decree-2020 p-9f0564062b04625a8c7e15c3 (context by lk-fd76db41-7bfe-49a2-b250-5ead95d68cd7)

```text
Art. 26. De in de artikelen 21 tot 23 bedoelde zijdelingse signalisatie is van toepassing op werken van 1e categorie op de andere openbare wegen die het verkeer sterk hinderen.
HOOFDSTUK IV. - Werken van 1e categorie op autosnelwegen die het verkeer weinig hinderen
Afdeling 1. - Signalisatie vóór de werken
```

### walloon-worksite-signalling-decree-2020 p-625ec103339f71348ea040f8 (context by lk-fd76db41-7bfe-49a2-b250-5ead95d68cd7)

```text
Art. 31. De in artikel 27 bedoelde signalisatie is van toepassing vóór een werf van de eerste categorie op de andere openbare wegen die het verkeer weinig hinderen.
Een verkeersbord C43 dat de snelheid beperkt tot 90 km/h wordt echter geplaatst op 350 m; het wordt op 200 m aangekondigd door een identiek verkeersbord, aangevuld met een afstandsonderbord.
Het A7-verkeersbord wordt op 700 m aangekondigd met een identiek verkeersbord aangevuld met een afstandsonderbord.
De kaderinrichting van type I bedoeld in bijlage 3 mag worden geplaatst. In dit geval, worden de verkeersborden C43 en A7 geplaatst op 150 m voor het werk en de verkeersborden A31 en D1 opgenomen in de kaderinrichting van hetzelfde type.
Afdeling 2. - Signalisatie aan het begin van het werk
```

### walloon-worksite-signalling-decree-2020 p-cdf5e94ebe8daf41bb19b103 (cited by lk-fd76db41-7bfe-49a2-b250-5ead95d68cd7)

```text
Art. 32. De in artikel 28 bedoelde signalisatie is van toepassing aan het begin van werken van 1e categorie op de andere openbare wegen die het verkeer weinig hinderen.
Afdeling 3. - Zijdelingse signalisatie
```

### walloon-worksite-signalling-decree-2020 p-a3b611ef2a006de714224548 (context by lk-fd76db41-7bfe-49a2-b250-5ead95d68cd7)

```text
Art. 33. De in artikel 29 bedoelde zijdelingse signalisatie is van toepassing op werken van 1e categorie op de andere openbare wegen die het verkeer weinig hinderen.
Indien de inplanting van het werk de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen noodzaakt het trottoir of het fietspad te verlaten en de rijbaan te volgen, wordt langsheen het werk een gang aangebracht van ten minste 1,00 m breed.
In dit geval is de veiligheidszone voorzien in artikel 21, § 1, tweede lid, niet verplicht.
In dit geval wordt :
1° de afbakening die het verkeer van de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen scheidt van dat van de andere weggebruikers, aangebracht en verlicht overeenkomstig de bepalingen van artikel 29;
1° de afbakening die het verkeer van de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen scheidt van het werk aangebracht, over de volledige lengte hetzij door een stevige inrichting hetzij door een beschermnet, en op een gepaste manier verlicht.
Afdeling 4. - Signalisatie van het einde van het werk
```

