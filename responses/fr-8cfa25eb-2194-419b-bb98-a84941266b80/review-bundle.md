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

## lk-01d89bb4-760c-41ab-96e2-b851610c3d2c

- inputSha256: `bce70ca7b4acf45cf3c5ee02589cbd1d9b59a602883c808297cf6350653d703a`
- dependencyDigests: `{"lk-b1778c04-481f-49fe-b21e-37a4181deeff": "f3b3a546971f53b73b983575f3241945e5abc8492493b1d66a26802ed6e1b681"}`
- passages: walloon-worksite-signalling-decree-2020/p-b52cb08bcdf0820be2ab5fc9 (context), walloon-worksite-signalling-decree-2020/p-7581ab99f488e12bf2cdd249 (cited), walloon-worksite-signalling-decree-2020/p-948ba31ead883ce38531bb42 (context), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-50bf46de0b08edf3b68131b9 (context), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-c5c5255fe54fb54356153af5 (cited), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-6503517099f8168cf958f953 (context), walloon-worksite-signalling-decree-2020/p-f70259084ced33af36e87607 (context), walloon-worksite-signalling-decree-2020/p-70e9d5bce4b787b270be14a3 (cited), walloon-worksite-signalling-decree-2020/p-dd0a394e64a459594b089656 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-01d89bb4-760c-41ab-96e2-b851610c3d2c","kind":"prohibition","title":"Walloon government decree of 16 December 2020 on signalling works, art. 66, third paragraph: at stationary category 6 works, the drivers of the signalling and advance-signalling vehicles may not be in their vehicles during the works","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-7581ab99f488e12bf2cdd249","quote":"Bij stilstaande werkzaamheden mogen de bestuurders van de signalisatie- en voorsignalisatievoertuigen zich tijdens de werkzaamheden niet in hun voertuig bevinden."},{"id":"e2","sourceId":"walloon-road-supervision-signalling-decree-2007-12-19-fr","passageId":"p-c5c5255fe54fb54356153af5","quote":"La signalisation des chantiers établis sur la voie publique incombe à celui qui exécute les travaux."},{"id":"e3","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-70e9d5bce4b787b270be14a3","quote":"Dit besluit treedt in werking op 1 maart 2021."}],"actor":{"text":"Drivers of signalling and advance-signalling vehicles at category 6 works, and whoever carries out the works.","evidenceIds":["e1","e2"]},"action":{"text":"Stay out of the vehicle during the works.","evidenceIds":["e1"]},"conditions":[{"text":"Stationary works only.","evidenceIds":["e1"]}],"timing":[{"text":"In force since 1 March 2021.","evidenceIds":["e3"]}],"limitations":["Read on the archived Dutch Justel consolidation (text updated to 18 November 2024). The French version is not archived: on 24 December 2026 Justel answered the request for it with a CAPTCHA page, which was not bypassed; it is listed for download through the hosted acquisition. The Dutch text has visible drafting and translation slips elsewhere (arts. 9 and 68, § 2), so compare the French text before relying on the wording.","The decree refers to signs of the 1975 Road Code, which the Walloon decree of 17 July 2025 repeals from 1 June 2027 (regulatory register). How those references read from that date was not researched.","The authorisation of the 2007 decree, art. 10, § 2, may add signs or adapt the speed limit; it was not possible to read any individual authorisation or municipal rule.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"legalValidity":{"entryIntoForce":{"status":"KNOWN","value":"2021-03-01","evidenceIds":["e3"]},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; amendments after the archived version were not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"DEPENDS_ON","target":"lk-b1778c04-481f-49fe-b21e-37a4181deeff","evidenceIds":["e1"],"note":"Category 6 is defined in art. 18, 6°."}]}
```

## lk-03f56a5b-5190-4d97-b7d3-f422143ce739

- inputSha256: `a949bc5e3c6e00aacf4a272909cb83f22ff80a155364a243b4333cea141cddfb`
- dependencyDigests: `{"lk-c7864451-2bf3-4b7c-914e-c27394cdc26d": "365f8468d9a6d1e9a13743f5dba6f43ff44a743232706ab73d7661e4190f21a5", "lk-f2d574c6-35f9-462d-9f56-69c7c93e64c9": "451bc95d9ae58c63576ceec2d4cf0adb25dda11a8f13dfc1b3fadd58d8c37247"}`
- passages: walloon-worksite-signalling-decree-2020/p-550eb15a38239f86431e3e8d (context), walloon-worksite-signalling-decree-2020/p-b03eb1351327424a04d44b0e (cited), walloon-worksite-signalling-decree-2020/p-e9ef99be37047537ec613503 (context), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-50bf46de0b08edf3b68131b9 (context), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-c5c5255fe54fb54356153af5 (cited), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-6503517099f8168cf958f953 (context), walloon-worksite-signalling-decree-2020/p-f70259084ced33af36e87607 (context), walloon-worksite-signalling-decree-2020/p-70e9d5bce4b787b270be14a3 (cited), walloon-worksite-signalling-decree-2020/p-dd0a394e64a459594b089656 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-03f56a5b-5190-4d97-b7d3-f422143ce739","kind":"obligation","title":"Walloon government decree of 16 December 2020 on signalling works, art. 44, last two paragraphs: at category 3 works that strongly hinder traffic, a C1 sign on the far barrier closes a one-way lane to oncoming traffic, and a C3 sign on both end barriers marks a carriageway closed in both directions, each with a lamp above it and its lower edge at least 1.50 m above the ground","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-b03eb1351327424a04d44b0e","quote":"Aan het begin van werken van 3e categorie die het verkeer ernstig hinderen,"},{"id":"e2","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-b03eb1351327424a04d44b0e","quote":"wordt boven het hek, geplaatst aan het tegenovergestelde uiteinde van het werk en dat het verkeer op dit gedeelte van de rijbaan verhindert, in het midden een verkeersbord C1 aangebracht, waarvan de onderrand zich op ten minste 1,50 m boven de grond bevindt. Een lamp wordt boven dit verkeersbord geplaatst."},{"id":"e3","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-b03eb1351327424a04d44b0e","quote":"Indien op het gedeelte van de rijbaan dat nog toegankelijk is voor het verkeer, dat verkeer slechts toegelaten wordt in één richting,"},{"id":"e4","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-b03eb1351327424a04d44b0e","quote":"Indien de inplanting van het werk zo is dat het verkeer op de rijbaan in de twee richtingen verboden is, wordt boven het hek, geplaatst aan elk van de uiteinden van het werk, in het midden een verkeersbord C3 aangebracht, eventueel aangevuld met een onderbord \"uitgezonderd plaatselijk verkeer\"; de onderrand van dit verkeersbord bevindt zich op ten minste 1,50 m boven de grond. Een lamp wordt boven het verkeersbord geplaatst."},{"id":"e5","sourceId":"walloon-road-supervision-signalling-decree-2007-12-19-fr","passageId":"p-c5c5255fe54fb54356153af5","quote":"La signalisation des chantiers établis sur la voie publique incombe à celui qui exécute les travaux."},{"id":"e6","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-70e9d5bce4b787b270be14a3","quote":"Dit besluit treedt in werking op 1 maart 2021."}],"actor":{"text":"Whoever carries out works on the public road in the Walloon Region.","evidenceIds":["e5"]},"action":{"text":"Place the C1 or C3 sign in the middle above the barrier, with a lamp above it.","evidenceIds":["e1","e2","e4"]},"conditions":[{"text":"C1 on the barrier at the opposite end, where the open part of the carriageway is one-way.","evidenceIds":["e3","e2"]},{"text":"C3 on the barrier at each end, where traffic is forbidden in both directions; a plate \"uitgezonderd plaatselijk verkeer\" may be added.","evidenceIds":["e4"]}],"timing":[{"text":"In force since 1 March 2021.","evidenceIds":["e6"]}],"quantities":[{"text":"Lower edge at least 1.50 m above the ground.","evidenceIds":["e2","e4"]}],"limitations":["C1 and C3 are prohibition signs, so the signalling authorisation of art. 10, § 2, of the 2007 decree applies.","Read on the archived Dutch Justel consolidation (text updated to 18 November 2024). The French version is not archived: on 24 December 2026 Justel answered the request for it with a CAPTCHA page, which was not bypassed; it is listed for download through the hosted acquisition. The Dutch text has visible drafting and translation slips elsewhere (arts. 9 and 68, § 2), so compare the French text before relying on the wording.","The decree refers to signs of the 1975 Road Code, which the Walloon decree of 17 July 2025 repeals from 1 June 2027 (regulatory register). How those references read from that date was not researched.","The authorisation of the 2007 decree, art. 10, § 2, may add signs or adapt the speed limit; it was not possible to read any individual authorisation or municipal rule.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"legalValidity":{"entryIntoForce":{"status":"KNOWN","value":"2021-03-01","evidenceIds":["e6"]},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; amendments after the archived version were not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"DEPENDS_ON","target":"lk-c7864451-2bf3-4b7c-914e-c27394cdc26d","evidenceIds":["e2","e4"],"note":"Prohibition signs need the authorisation."},{"type":"DEPENDS_ON","target":"lk-f2d574c6-35f9-462d-9f56-69c7c93e64c9","evidenceIds":["e1"],"note":"Category 3 is defined in art. 18."}]}
```

## lk-18fd24aa-d92d-46c8-8288-c7aacd54d401

- inputSha256: `b4fbbf62abd7fcc2a976b910a4add0c5bbfb70d867c072197c98d3722649908d`
- dependencyDigests: `{"lk-b1778c04-481f-49fe-b21e-37a4181deeff": "f3b3a546971f53b73b983575f3241945e5abc8492493b1d66a26802ed6e1b681"}`
- passages: walloon-worksite-signalling-decree-2020/p-022497280784214a7ce887e2 (context), walloon-worksite-signalling-decree-2020/p-99009c30182b2f351087203d (cited), walloon-worksite-signalling-decree-2020/p-daccf0cb7e2657db9916762f (context), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-50bf46de0b08edf3b68131b9 (context), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-c5c5255fe54fb54356153af5 (cited), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-6503517099f8168cf958f953 (context), walloon-worksite-signalling-decree-2020/p-f70259084ced33af36e87607 (context), walloon-worksite-signalling-decree-2020/p-70e9d5bce4b787b270be14a3 (cited), walloon-worksite-signalling-decree-2020/p-dd0a394e64a459594b089656 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-18fd24aa-d92d-46c8-8288-c7aacd54d401","kind":"obligation","title":"Walloon government decree of 16 December 2020 on signalling works, art. 63: category 5 works at night follow chapters XIII to XVI, with lamps on the signalling before and at the start of the works","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-99009c30182b2f351087203d","quote":"De signalisatie zoals voorzien in de hoofdstukken 13 tot 16 is van toepassing op werken van 5e categorie 's nachts."},{"id":"e2","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-99009c30182b2f351087203d","quote":"Daarnaast is de signalisatie die voor en aan het begin van het werk is opgesteld, voorzien van lampen."},{"id":"e3","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-99009c30182b2f351087203d","quote":"In de zone van de nadering van de werken zijn de geleidebakens maximum 5 m van elkaar verwijderd . Eén baken op drie is uitgerust met een licht van het type L8L of L8M, C1 geel volgens NBN EN 12352 of gelijkwaardig."},{"id":"e4","sourceId":"walloon-road-supervision-signalling-decree-2007-12-19-fr","passageId":"p-c5c5255fe54fb54356153af5","quote":"La signalisation des chantiers établis sur la voie publique incombe à celui qui exécute les travaux."},{"id":"e5","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-70e9d5bce4b787b270be14a3","quote":"Dit besluit treedt in werking op 1 maart 2021."},{"id":"e6","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-99009c30182b2f351087203d","quote":"(1)<BWG 2024-06-06/35, art. 25, 002; Inwerkingtreding : 28-11-2024>"}],"actor":{"text":"Whoever carries out works on the public road in the Walloon Region.","evidenceIds":["e4"]},"action":{"text":"Apply the category 5 signalling and add the lamps.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Guidance beacons on the approach stand at most 5 m apart, one in three with an L8L or L8M light.","evidenceIds":["e3"]}],"timing":[{"text":"The decree has applied since 1 March 2021; the current wording of this article since 28 November 2024.","evidenceIds":["e5","e6"]}],"quantities":[{"text":"Beacons at most 5 m apart; one light per three beacons.","evidenceIds":["e3"]}],"limitations":["Chapters XIII to XVI waive lighting of the side signalling for daytime works; art. 63 adds lamps only before and at the start of the works. Whether the side signalling may stay unlit at night is not stated.","Read on the archived Dutch Justel consolidation (text updated to 18 November 2024). The French version is not archived: on 24 December 2026 Justel answered the request for it with a CAPTCHA page, which was not bypassed; it is listed for download through the hosted acquisition. The Dutch text has visible drafting and translation slips elsewhere (arts. 9 and 68, § 2), so compare the French text before relying on the wording.","The decree refers to signs of the 1975 Road Code, which the Walloon decree of 17 July 2025 repeals from 1 June 2027 (regulatory register). How those references read from that date was not researched.","The article was amended by the Walloon government decree of 6 June 2024, in force 28 November 2024 according to the Justel note; that decree is not archived and the earlier wording was not compared.","The authorisation of the 2007 decree, art. 10, § 2, may add signs or adapt the speed limit; it was not possible to read any individual authorisation or municipal rule.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"legalValidity":{"entryIntoForce":{"status":"KNOWN","value":"2021-03-01","evidenceIds":["e5"]},"applicationFrom":{"status":"KNOWN","value":"2024-11-28","evidenceIds":["e6"],"note":"Date of the current wording of the article according to the Justel amendment note."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; amendments after the archived version were not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"DEPENDS_ON","target":"lk-b1778c04-481f-49fe-b21e-37a4181deeff","evidenceIds":["e1"],"note":"Night works of at most 12 hours are defined in art. 18, 5°, b."}]}
```

## lk-1d44f1df-10d2-424b-b8e9-0eeb4c6c887d

- inputSha256: `f86bd73acdd768033531f7790578ab3a4335b33643eaa4f07af4f9ff9be78286`
- dependencyDigests: `{"lk-f2d574c6-35f9-462d-9f56-69c7c93e64c9": "451bc95d9ae58c63576ceec2d4cf0adb25dda11a8f13dfc1b3fadd58d8c37247"}`
- passages: walloon-worksite-signalling-decree-2020/p-a812a70fd0faa8079d4e9214 (context), walloon-worksite-signalling-decree-2020/p-cdb27db8cec0f6878d3eefdc (cited), walloon-worksite-signalling-decree-2020/p-feda4880729267aacbd013f8 (context), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-50bf46de0b08edf3b68131b9 (context), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-c5c5255fe54fb54356153af5 (cited), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-6503517099f8168cf958f953 (context), walloon-worksite-signalling-decree-2020/p-f70259084ced33af36e87607 (context), walloon-worksite-signalling-decree-2020/p-70e9d5bce4b787b270be14a3 (cited), walloon-worksite-signalling-decree-2020/p-dd0a394e64a459594b089656 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1d44f1df-10d2-424b-b8e9-0eeb4c6c887d","kind":"obligation","title":"Walloon government decree of 16 December 2020 on signalling works, art. 56: category 4 works on verges that pedestrians must use because there is no pavement or cycle path are marked off with an annex 4 device, type II markers or a protective net, suitably lit, and leave pedestrians a corridor of at least 1.00 m","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-cdb27db8cec0f6878d3eefdc","quote":"De werken van 4e categorie die uitgevoerd worden op de bermen die de voetgangers moeten volgen tengevolge van het ontbreken van trottoirs of fietspaden worden afgebakend hetzij met een inrichting bedoeld in bijlage 4, hetzij met een van de middelen van type II bedoeld in bijlage 2, hetzij met een beschermnet en op gepaste manier verlicht."},{"id":"e2","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-cdb27db8cec0f6878d3eefdc","quote":"Er moet een gang van ten minste 1,00 m breed beschikbaar blijven voor de voetgangers."},{"id":"e3","sourceId":"walloon-road-supervision-signalling-decree-2007-12-19-fr","passageId":"p-c5c5255fe54fb54356153af5","quote":"La signalisation des chantiers établis sur la voie publique incombe à celui qui exécute les travaux."},{"id":"e4","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-70e9d5bce4b787b270be14a3","quote":"Dit besluit treedt in werking op 1 maart 2021."}],"actor":{"text":"Whoever carries out works on the public road in the Walloon Region.","evidenceIds":["e3"]},"action":{"text":"Mark off and light the works, and keep the corridor free.","evidenceIds":["e1","e2"]},"timing":[{"text":"In force since 1 March 2021.","evidenceIds":["e4"]}],"quantities":[{"text":"Corridor at least 1.00 m.","evidenceIds":["e2"]}],"limitations":["Read on the archived Dutch Justel consolidation (text updated to 18 November 2024). The French version is not archived: on 24 December 2026 Justel answered the request for it with a CAPTCHA page, which was not bypassed; it is listed for download through the hosted acquisition. The Dutch text has visible drafting and translation slips elsewhere (arts. 9 and 68, § 2), so compare the French text before relying on the wording.","The decree refers to signs of the 1975 Road Code, which the Walloon decree of 17 July 2025 repeals from 1 June 2027 (regulatory register). How those references read from that date was not researched.","The drawings in the annexes (devices, beacons, barriers) are not in the archived copy, which refers to the Official Gazette of 11 February 2021. Annex text that is archived, such as dimensions and minimum heights, is not recorded here.","The authorisation of the 2007 decree, art. 10, § 2, may add signs or adapt the speed limit; it was not possible to read any individual authorisation or municipal rule.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"legalValidity":{"entryIntoForce":{"status":"KNOWN","value":"2021-03-01","evidenceIds":["e4"]},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; amendments after the archived version were not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"DEPENDS_ON","target":"lk-f2d574c6-35f9-462d-9f56-69c7c93e64c9","evidenceIds":["e1"],"note":"Category 4 is defined in art. 18, 4°."}]}
```

## lk-22ba23b0-8b33-429b-8d3e-38d9599d0891

- inputSha256: `e9ab412b9c1d1884f1375c311ba0de6f68dbb81ba6d9cfa5deaa9bed22283832`
- dependencyDigests: `{"lk-b1778c04-481f-49fe-b21e-37a4181deeff": "f3b3a546971f53b73b983575f3241945e5abc8492493b1d66a26802ed6e1b681"}`
- passages: walloon-worksite-signalling-decree-2020/p-cdb27db8cec0f6878d3eefdc (context), walloon-worksite-signalling-decree-2020/p-feda4880729267aacbd013f8 (cited), walloon-worksite-signalling-decree-2020/p-066ca7623262c3f43c8e4ce6 (context), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-50bf46de0b08edf3b68131b9 (context), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-c5c5255fe54fb54356153af5 (cited), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-6503517099f8168cf958f953 (context), walloon-worksite-signalling-decree-2020/p-f70259084ced33af36e87607 (context), walloon-worksite-signalling-decree-2020/p-70e9d5bce4b787b270be14a3 (cited), walloon-worksite-signalling-decree-2020/p-dd0a394e64a459594b089656 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-22ba23b0-8b33-429b-8d3e-38d9599d0891","kind":"reference","title":"Walloon government decree of 16 December 2020 on signalling works, art. 57: daytime-only works (category 5) that strongly hinder traffic on motorways and roads above 90 km/h follow the category 1 signalling, with a type III FLR device carrying A31 at 100 m, on motorways F79 to F85 at 1,500 and 750 m and a 70 km/h C43 at 250 m, and without temporary lighting or lane markings","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-feda4880729267aacbd013f8","quote":"De signalisatie bedoeld in de hoofdstukken 2 en 3 is van toepassing voor werken van 5de categorie overdag alleen op de autosnelwegen en op andere openbare wegen waar de maximum toegelaten snelheid hoger is dan 90 km/u, waarbij het verkeer sterk wordt gehinderd, met uitzondering van de dubbele rijstrookvermindering bedoeld in artikel 23, § 1, tweede lid."},{"id":"e2","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-feda4880729267aacbd013f8","quote":"1° moet een FLR-inrichting van het type III bedoeld in bijlage 3, uitgerust met het verkeersbord A31, op 100 m afstand van de werken worden geplaatst;"},{"id":"e3","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-feda4880729267aacbd013f8","quote":"3° worden op de autosnelwegen, de verkeersborden F79 tot F85 geplaatst op 1.500 m en herhaald op 750 m;\n4° wordt op de autosnelwegen het verkeersbord C43 dat de snelheid beperkt tot 70 km/u geplaatst op 250 m. Het moet niet herhaald worden."},{"id":"e4","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-feda4880729267aacbd013f8","quote":"Het gebruik van verkeerskegels van type IId als bedoeld in bijlage 2 is toegestaan voor zijdelingse signalisatie Tijdelijke verlichting en overlangse voorlopige markeringen zijn niet nodig"},{"id":"e5","sourceId":"walloon-road-supervision-signalling-decree-2007-12-19-fr","passageId":"p-c5c5255fe54fb54356153af5","quote":"La signalisation des chantiers établis sur la voie publique incombe à celui qui exécute les travaux."},{"id":"e6","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-70e9d5bce4b787b270be14a3","quote":"Dit besluit treedt in werking op 1 maart 2021."},{"id":"e7","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-feda4880729267aacbd013f8","quote":"(1)<BWG 2024-06-06/35, art. 21, 002; Inwerkingtreding : 28-11-2024>"}],"actor":{"text":"Whoever carries out works on the public road in the Walloon Region.","evidenceIds":["e5"]},"action":{"text":"Apply the category 1 signalling of chapters II and III with the changes of art. 57.","evidenceIds":["e1","e2","e3"]},"exceptions":[{"text":"The double lane reduction of art. 23, § 1, is not required.","evidenceIds":["e1"]},{"text":"Type IId cones may be used for side signalling; temporary lighting and provisional lane markings are not needed.","evidenceIds":["e4"]}],"timing":[{"text":"The decree has applied since 1 March 2021; the current wording of this article since 28 November 2024.","evidenceIds":["e6","e7"]}],"quantities":[{"text":"FLR device at 100 m; F79 to F85 at 1,500 m and 750 m; C43 at 250 m.","evidenceIds":["e2","e3"]}],"limitations":["Read on the archived Dutch Justel consolidation (text updated to 18 November 2024). The French version is not archived: on 24 December 2026 Justel answered the request for it with a CAPTCHA page, which was not bypassed; it is listed for download through the hosted acquisition. The Dutch text has visible drafting and translation slips elsewhere (arts. 9 and 68, § 2), so compare the French text before relying on the wording.","The decree refers to signs of the 1975 Road Code, which the Walloon decree of 17 July 2025 repeals from 1 June 2027 (regulatory register). How those references read from that date was not researched.","The article was amended by the Walloon government decree of 6 June 2024, in force 28 November 2024 according to the Justel note; that decree is not archived and the earlier wording was not compared.","The drawings in the annexes (devices, beacons, barriers) are not in the archived copy, which refers to the Official Gazette of 11 February 2021. Annex text that is archived, such as dimensions and minimum heights, is not recorded here.","The authorisation of the 2007 decree, art. 10, § 2, may add signs or adapt the speed limit; it was not possible to read any individual authorisation or municipal rule.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"legalValidity":{"entryIntoForce":{"status":"KNOWN","value":"2021-03-01","evidenceIds":["e6"]},"applicationFrom":{"status":"KNOWN","value":"2024-11-28","evidenceIds":["e7"],"note":"Date of the current wording of the article according to the Justel amendment note."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; amendments after the archived version were not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"DEPENDS_ON","target":"lk-b1778c04-481f-49fe-b21e-37a4181deeff","evidenceIds":["e1"],"note":"Category 5 is defined in art. 18, 5°."}]}
```

## lk-2bf9c413-bcff-46b4-b145-d2ef26ccf3c2

- inputSha256: `b768f68cbd25f85bc076147da828aa7eeb3c391a86605a9fed3599bd87d3445c`
- dependencyDigests: `{"lk-90595bc0-ce9f-4537-8988-3b90ec8b6cdd": "202dbc74e5b9aaac63cc01a34a2bf031ce156ebb17ae8d387edeab4ff49bc829", "lk-f2d574c6-35f9-462d-9f56-69c7c93e64c9": "451bc95d9ae58c63576ceec2d4cf0adb25dda11a8f13dfc1b3fadd58d8c37247"}`
- passages: walloon-worksite-signalling-decree-2020/p-3c4fa38992d0bf30ab28e3cc (context), walloon-worksite-signalling-decree-2020/p-0dde87203a273db069d3263f (cited), walloon-worksite-signalling-decree-2020/p-338d32ed48f638792c491aa3 (context), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-50bf46de0b08edf3b68131b9 (context), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-c5c5255fe54fb54356153af5 (cited), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-6503517099f8168cf958f953 (context), walloon-worksite-signalling-decree-2020/p-f70259084ced33af36e87607 (context), walloon-worksite-signalling-decree-2020/p-70e9d5bce4b787b270be14a3 (cited), walloon-worksite-signalling-decree-2020/p-dd0a394e64a459594b089656 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2bf9c413-bcff-46b4-b145-d2ef26ccf3c2","kind":"obligation","title":"Walloon government decree of 16 December 2020 on signalling works, art. 39: before category 2 works that hardly hinder traffic, A31 signs stand at 300 m (with a distance plate) and at 150 m, with a 70 km/h C43 sign under the second","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-0dde87203a273db069d3263f","quote":"Vóór een werk van 2e categorie dat het verkeer weinig hindert :"},{"id":"e2","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-0dde87203a273db069d3263f","quote":"1° een A31-verkeersbord wordt op 300 m geplaatst en aangevuld met een afstandsonderbord;"},{"id":"e3","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-0dde87203a273db069d3263f","quote":"2° een tweede verkeersbord A31 wordt geplaatst op 150 m."},{"id":"e4","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-0dde87203a273db069d3263f","quote":"wordt een verkeersbord C43 dat de snelheid tot 70 km/u beperkt, onder het gevaarsbord aangebracht, indien ten minste de plaatsgesteldheid niet voordien reeds een snelheid van 70 km/u of lager vereiste."},{"id":"e5","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-0dde87203a273db069d3263f","quote":"wordt op 200 m aangekondigd door een identiek verkeersbord, aangevuld met een afstandsonderbord."},{"id":"e6","sourceId":"walloon-road-supervision-signalling-decree-2007-12-19-fr","passageId":"p-c5c5255fe54fb54356153af5","quote":"La signalisation des chantiers établis sur la voie publique incombe à celui qui exécute les travaux."},{"id":"e7","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-70e9d5bce4b787b270be14a3","quote":"Dit besluit treedt in werking op 1 maart 2021."}],"actor":{"text":"Whoever carries out works on the public road in the Walloon Region.","evidenceIds":["e6"]},"action":{"text":"Place the advance signs at the prescribed distances.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"The 70 km/h sign is announced by an identical sign with a distance plate (\"op 200 m aangekondigd\").","evidenceIds":["e5"]}],"exceptions":[{"text":"No 70 km/h C43 sign where the layout already required 70 km/h or less before the works.","evidenceIds":["e4"]}],"timing":[{"text":"In force since 1 March 2021.","evidenceIds":["e7"]}],"quantities":[{"text":"A31 at 300 m and 150 m.","evidenceIds":["e2","e3"]}],"limitations":["Whether the announcing C43 sign stands 200 m before the works or 200 m before the 70 km/h sign is not clear from the Dutch wording.","Read on the archived Dutch Justel consolidation (text updated to 18 November 2024). The French version is not archived: on 24 December 2026 Justel answered the request for it with a CAPTCHA page, which was not bypassed; it is listed for download through the hosted acquisition. The Dutch text has visible drafting and translation slips elsewhere (arts. 9 and 68, § 2), so compare the French text before relying on the wording.","The decree refers to signs of the 1975 Road Code, which the Walloon decree of 17 July 2025 repeals from 1 June 2027 (regulatory register). How those references read from that date was not researched.","The authorisation of the 2007 decree, art. 10, § 2, may add signs or adapt the speed limit; it was not possible to read any individual authorisation or municipal rule.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"legalValidity":{"entryIntoForce":{"status":"KNOWN","value":"2021-03-01","evidenceIds":["e7"]},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; amendments after the archived version were not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"DEPENDS_ON","target":"lk-f2d574c6-35f9-462d-9f56-69c7c93e64c9","evidenceIds":["e1"],"note":"Category 2 is defined in art. 18."},{"type":"DEPENDS_ON","target":"lk-90595bc0-ce9f-4537-8988-3b90ec8b6cdd","evidenceIds":["e1"],"note":"\"Hardly hinder\" is defined in art. 1, 2°."}]}
```

## lk-32aebdd6-bae8-438c-9946-115effd470b7

- inputSha256: `62303df86226b72903887eac8acd4c4819425b30ccaa60427a388d515c7712e1`
- dependencyDigests: `{"lk-839b1a64-c42a-47c7-8714-bc6f4c225f66": "05f31e2d6a54c686221e5d56b045e5cf85bee6a8cf99dcd3055c95c76ebed296"}`
- passages: walloon-road-supervision-signalling-decree-2007-12-19-fr/p-c5c5255fe54fb54356153af5 (context), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-6503517099f8168cf958f953 (cited), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-f966881ec0cc8cd174e645c8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-32aebdd6-bae8-438c-9946-115effd470b7","kind":"financial","title":"Walloon decree of 19 December 2007 on road-traffic supervision, art. 11, second paragraph, 2°: where the road authority signals an obstacle because the person who created it failed to, that person bears the cost","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"walloon-road-supervision-signalling-decree-2007-12-19-fr","passageId":"p-6503517099f8168cf958f953","quote":"Par dérogation à l'alinéa 1er, les frais :"},{"id":"e2","sourceId":"walloon-road-supervision-signalling-decree-2007-12-19-fr","passageId":"p-6503517099f8168cf958f953","quote":"2° de la signalisation des obstacles, placée par l'autorité qui a la gestion de la voirie en cas de carence de celui qui crée l'obstacle, incombent à ce dernier."},{"id":"e3","sourceId":"walloon-road-supervision-signalling-decree-2007-12-19-fr","passageId":"p-6503517099f8168cf958f953","quote":"(1)<Inséré par DRW 2018-07-17/04, art. 89, 004; En vigueur : 01-01-2019>"}],"actor":{"text":"Whoever created the obstacle and failed to signal it.","evidenceIds":["e2"]},"action":{"text":"Bear the cost of the signalling the road authority placed.","evidenceIds":["e1","e2"]},"timing":[{"text":"In this wording since 1 January 2019.","evidenceIds":["e3"]}],"limitations":["The provision speaks of obstacles, not of works; whether an unsignalled worksite counts as an obstacle here was not established.","No amount or tariff is given.","Read in the archived French Justel consolidation (updated to 24 January 2025); later amendments were not checked. Not compared with the Official Gazette.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"legalValidity":{"entryIntoForce":{"status":"KNOWN","value":"2019-01-01","evidenceIds":["e3"],"note":"Date of the Justel note for the 2018 programme decree that inserted this wording."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; amendments after the archived version were not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"DEPENDS_ON","target":"lk-839b1a64-c42a-47c7-8714-bc6f4c225f66","evidenceIds":["e2"],"note":"The cost follows from failing the signalling duty of art. 10, § 1."}]}
```

## lk-53c40f2d-8774-4efc-9ae1-7885b1b2599b

- inputSha256: `c60bf7cd8bdc8ee4dc2e399ea2eb45d9c359268aeb268d5361a558c7d66f0e17`
- dependencyDigests: `{"lk-839b1a64-c42a-47c7-8714-bc6f4c225f66": "05f31e2d6a54c686221e5d56b045e5cf85bee6a8cf99dcd3055c95c76ebed296"}`
- passages: walloon-road-supervision-signalling-decree-2007-12-19-fr/p-7967422e99afac7f9d667332 (context), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-04f5ccb84678d63ea278bd44 (cited), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-1117261a2d9aeb1f9b316069 (context), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-50bf46de0b08edf3b68131b9 (context), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-c5c5255fe54fb54356153af5 (cited), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-6503517099f8168cf958f953 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-53c40f2d-8774-4efc-9ae1-7885b1b2599b","kind":"reference","title":"Walloon decree of 19 December 2007 on road-traffic supervision, art. 16: breaches of art. 10, § 1 (signalling of obstacles) or its implementing rules carry the penalties laid down by and under art. 29, § 2, of the Road Traffic Act of 16 March 1968","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"walloon-road-supervision-signalling-decree-2007-12-19-fr","passageId":"p-04f5ccb84678d63ea278bd44","quote":"En cas d'infraction à l'article 10, § 1er, du présent décret ou à ses règlements d'application, les sanctions prévues par et en vertu de l'article 29, § 2, de la loi du 16 mars 1968 relative à la police de la circulation routière sont applicables."},{"id":"e2","sourceId":"walloon-road-supervision-signalling-decree-2007-12-19-fr","passageId":"p-c5c5255fe54fb54356153af5","quote":"La signalisation des obstacles à la circulation incombe à celui qui crée l'obstacle."},{"id":"e3","sourceId":"walloon-road-supervision-signalling-decree-2007-12-19-fr","passageId":"p-04f5ccb84678d63ea278bd44","quote":"(1)<Inséré par DRW 2018-07-17/04, art. 89, 004; En vigueur : 01-01-2019>"}],"actor":{"text":"Whoever breaches the duty to signal an obstacle to traffic, or its implementing rules.","evidenceIds":["e1","e2"]},"action":{"text":"Is liable to the penalties of art. 29, § 2, of the Road Traffic Act of 16 March 1968.","evidenceIds":["e1"]},"timing":[{"text":"In this wording since 1 January 2019.","evidenceIds":["e3"]}],"limitations":["\"Ses règlements d'application\" can refer to the implementing rules of art. 10, § 1, or of the decree as a whole. The text does not name art. 10, § 2 (works). Whether signalling breaches at works fall under this article is therefore unknown and is not decided here.","The amounts of art. 29, § 2, were not read for this record.","Read in the archived French Justel consolidation (updated to 24 January 2025); later amendments were not checked. Not compared with the Official Gazette.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"legalValidity":{"entryIntoForce":{"status":"KNOWN","value":"2019-01-01","evidenceIds":["e3"],"note":"Date of the Justel note for the 2018 programme decree that inserted this wording."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; amendments after the archived version were not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"DEPENDS_ON","target":"lk-839b1a64-c42a-47c7-8714-bc6f4c225f66","evidenceIds":["e1"],"note":"The penalty attaches to the duty of art. 10, § 1."}]}
```

## lk-839b1a64-c42a-47c7-8714-bc6f4c225f66

- inputSha256: `05f31e2d6a54c686221e5d56b045e5cf85bee6a8cf99dcd3055c95c76ebed296`
- dependencyDigests: `{}`
- passages: walloon-road-supervision-signalling-decree-2007-12-19-fr/p-50bf46de0b08edf3b68131b9 (context), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-c5c5255fe54fb54356153af5 (cited), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-6503517099f8168cf958f953 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-839b1a64-c42a-47c7-8714-bc6f4c225f66","kind":"obligation","title":"Walloon decree of 19 December 2007 on road-traffic supervision, art. 10, § 1: whoever creates an obstacle to traffic signals it and removes the signs once the obstacle is cleared; the road authority takes over on default","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"walloon-road-supervision-signalling-decree-2007-12-19-fr","passageId":"p-c5c5255fe54fb54356153af5","quote":"La signalisation des obstacles à la circulation incombe à celui qui crée l'obstacle."},{"id":"e2","sourceId":"walloon-road-supervision-signalling-decree-2007-12-19-fr","passageId":"p-c5c5255fe54fb54356153af5","quote":"enlève la signalisation routière dès que l'obstacle est évacué."},{"id":"e3","sourceId":"walloon-road-supervision-signalling-decree-2007-12-19-fr","passageId":"p-c5c5255fe54fb54356153af5","quote":"En cas de carence de la personne visée à l'alinéa 1er ou si l'obstacle n'est pas dû au fait d'un tiers, l'autorité qui a la gestion de la voirie assume cette obligation."},{"id":"e4","sourceId":"walloon-road-supervision-signalling-decree-2007-12-19-fr","passageId":"p-c5c5255fe54fb54356153af5","quote":"(1)<Inséré par DRW 2018-07-17/04, art. 89, 004; En vigueur : 01-01-2019>"}],"actor":{"text":"Whoever creates an obstacle to traffic on the public road in the Walloon Region.","evidenceIds":["e1"]},"action":{"text":"Signal the obstacle, and remove the signs as soon as the obstacle is cleared.","evidenceIds":["e1","e2"]},"conditions":[{"text":"If that person fails to act, or the obstacle is not caused by a third party, the authority that manages the road takes over the duty.","evidenceIds":["e3"]}],"timing":[{"text":"Removal is due as soon as the obstacle is cleared.","evidenceIds":["e2"]},{"text":"In this wording since 1 January 2019.","evidenceIds":["e4"]}],"limitations":["Read in the archived French Justel consolidation (updated to 24 January 2025); later amendments were not checked. Not compared with the Official Gazette.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"legalValidity":{"entryIntoForce":{"status":"KNOWN","value":"2019-01-01","evidenceIds":["e4"],"note":"Date of the Justel note for the 2018 programme decree that inserted this wording."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; amendments after the archived version were not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c7864451-2bf3-4b7c-914e-c27394cdc26d

- inputSha256: `365f8468d9a6d1e9a13743f5dba6f43ff44a743232706ab73d7661e4190f21a5`
- dependencyDigests: `{}`
- passages: walloon-road-supervision-signalling-decree-2007-12-19-fr/p-50bf46de0b08edf3b68131b9 (context), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-c5c5255fe54fb54356153af5 (cited), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-6503517099f8168cf958f953 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c7864451-2bf3-4b7c-914e-c27394cdc26d","kind":"obligation","title":"Walloon decree of 19 December 2007 on road-traffic supervision, art. 10, § 2, second and third paragraphs: traffic lights, priority, prohibition, mandatory, stopping and parking signs, provisional lane markings and transverse markings for works may be placed only with an authorisation, of the Government on a motorway and of the mayor on another public road","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"walloon-road-supervision-signalling-decree-2007-12-19-fr","passageId":"p-c5c5255fe54fb54356153af5","quote":"La signalisation des chantiers établis sur la voie publique incombe à celui qui exécute les travaux."},{"id":"e2","sourceId":"walloon-road-supervision-signalling-decree-2007-12-19-fr","passageId":"p-c5c5255fe54fb54356153af5","quote":"S'il est fait usage de signaux lumineux de circulation, de signaux relatifs à la priorité, de signaux d'interdiction, de signaux d'obligation, de signaux relatifs à l'arrêt et au stationnement, de marques longitudinales provisoires indiquant les bandes de circulation ou de marques transversales, cette signalisation peut être placée uniquement moyennant autorisation donnée :"},{"id":"e3","sourceId":"walloon-road-supervision-signalling-decree-2007-12-19-fr","passageId":"p-c5c5255fe54fb54356153af5","quote":"1° par le Gouvernement, lorsqu'il s'agit d'une autoroute;"},{"id":"e4","sourceId":"walloon-road-supervision-signalling-decree-2007-12-19-fr","passageId":"p-c5c5255fe54fb54356153af5","quote":"2° par le bourgmestre, lorsqu'il s'agit d'une autre voirie publique, sauf dérogations prévues par le Gouvernement et selon les modalités qu'il détermine."},{"id":"e5","sourceId":"walloon-road-supervision-signalling-decree-2007-12-19-fr","passageId":"p-c5c5255fe54fb54356153af5","quote":"détermine dans chaque cas, la signalisation routière à utiliser."},{"id":"e6","sourceId":"walloon-road-supervision-signalling-decree-2007-12-19-fr","passageId":"p-c5c5255fe54fb54356153af5","quote":"(1)<Inséré par DRW 2018-07-17/04, art. 89, 004; En vigueur : 01-01-2019>"}],"actor":{"text":"Whoever carries out works on the public road in the Walloon Region.","evidenceIds":["e1"]},"action":{"text":"Obtain the authorisation before placing any of the listed signs, lights or markings, and use the signs it sets.","evidenceIds":["e1","e2","e5"]},"conditions":[{"text":"Applies only where one of the listed kinds of signalling is used: traffic lights; priority, prohibition, mandatory, stopping or parking signs; provisional longitudinal lane markings; transverse markings.","evidenceIds":["e2"]},{"text":"On a motorway the Government gives the authorisation.","evidenceIds":["e3"]},{"text":"On any other public road the mayor gives it.","evidenceIds":["e4"]}],"exceptions":[{"text":"The Government may provide derogations from the mayor's authorisation; none was found in the archived texts.","evidenceIds":["e4"]}],"timing":[{"text":"In this wording since 1 January 2019.","evidenceIds":["e6"]}],"limitations":["Danger signs such as A31 are not in the list, but the category rules of the decree of 16 December 2020 often add listed signs (C43, D1, C1, C3), so in practice the authorisation is often needed. That is a reading of the two texts together, not a statement of the decree.","The procedure, form and time limit for the authorisation are not in this article and were not found.","Read in the archived French Justel consolidation (updated to 24 January 2025); later amendments were not checked. Not compared with the Official Gazette.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"legalValidity":{"entryIntoForce":{"status":"KNOWN","value":"2019-01-01","evidenceIds":["e6"],"note":"Date of the Justel note for the 2018 programme decree that inserted this wording."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; amendments after the archived version were not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### walloon-worksite-signalling-decree-2020 p-b52cb08bcdf0820be2ab5fc9 (context by lk-01d89bb4-760c-41ab-96e2-b851610c3d2c)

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

### walloon-worksite-signalling-decree-2020 p-7581ab99f488e12bf2cdd249 (cited by lk-01d89bb4-760c-41ab-96e2-b851610c3d2c)

```text
Art. 66. Bij stilstaande werkzaamheden op een werk van 6e categorie worden tussen het signalisatievoertuig en het werkvoertuig en aan de rechterkant van het werkgebied verkeerskegels van het in bijlage 2 bedoelde type IId geplaatst om zijdelingse bescherming te bieden en dit gebied zowel in de lengte- als in de dwarsrichting af te bakenen.
De afstand tussen in de lengterichting geplaatste kegels bedraagt maximaal 12,50 m buiten de bebouwde kom en 5 m binnen de bebouwde kom.
Bij stilstaande werkzaamheden mogen de bestuurders van de signalisatie- en voorsignalisatievoertuigen zich tijdens de werkzaamheden niet in hun voertuig bevinden.
In geval van mobiele interventie zijn kegels niet toegestaan.
```

### walloon-worksite-signalling-decree-2020 p-948ba31ead883ce38531bb42 (context by lk-01d89bb4-760c-41ab-96e2-b851610c3d2c)

```text
Art. 67. De op een werk van 6e categorie aanwezige deelnemers in de werk-, signalisatie- en voorsignalisatievoertuigen zijn uitgerust met een toestel dat hen in staat stelt mondeling en gelijktijdig met elkaar te communiceren.
Afdeling 2. - Werken van 6e categorie uitgevoerd geheel of gedeeltelijk op de rijbaan of op het fietspad en op minder dan 0,50 m van de rand ervan.
```

### walloon-road-supervision-signalling-decree-2007-12-19-fr p-50bf46de0b08edf3b68131b9 (context by lk-01d89bb4-760c-41ab-96e2-b851610c3d2c, lk-03f56a5b-5190-4d97-b7d3-f422143ce739, lk-18fd24aa-d92d-46c8-8288-c7aacd54d401, lk-1d44f1df-10d2-424b-b8e9-0eeb4c6c887d, lk-22ba23b0-8b33-429b-8d3e-38d9599d0891, lk-2bf9c413-bcff-46b4-b145-d2ef26ccf3c2, lk-53c40f2d-8774-4efc-9ae1-7885b1b2599b, lk-839b1a64-c42a-47c7-8714-bc6f4c225f66, lk-c7864451-2bf3-4b7c-914e-c27394cdc26d)

```text
Art. 9. [1 Le placement des signaux routiers qui imposent une obligation ou qui marquent une interdiction incombe à l'autorité qui a pris la mesure. Toute autre signalisation incombe à l'autorité qui a la gestion de la voirie.
Par dérogation à l'alinéa 1er, le placement des signaux routiers formalisant les règlements complémentaires arrêtés en vertu de l'article 2, 2° et 3°, et de l'article 5, alinéa 3, incombe à l'autorité qui a la gestion de la voirie.]1
----------
(1)<Inséré par DRW 2018-07-17/04, art. 89, 004; En vigueur : 01-01-2019>
CHAPITRE VI. [1 - La signalisation des obstacles et des chantiers]1
----------
(1)<Inséré par DRW 2018-07-17/04, art. 89, 004; En vigueur : 01-01-2019>
```

### walloon-road-supervision-signalling-decree-2007-12-19-fr p-c5c5255fe54fb54356153af5 (cited by lk-01d89bb4-760c-41ab-96e2-b851610c3d2c, lk-03f56a5b-5190-4d97-b7d3-f422143ce739, lk-18fd24aa-d92d-46c8-8288-c7aacd54d401, lk-1d44f1df-10d2-424b-b8e9-0eeb4c6c887d, lk-22ba23b0-8b33-429b-8d3e-38d9599d0891, lk-2bf9c413-bcff-46b4-b145-d2ef26ccf3c2, lk-32aebdd6-bae8-438c-9946-115effd470b7, lk-53c40f2d-8774-4efc-9ae1-7885b1b2599b, lk-839b1a64-c42a-47c7-8714-bc6f4c225f66, lk-c7864451-2bf3-4b7c-914e-c27394cdc26d)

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

### walloon-road-supervision-signalling-decree-2007-12-19-fr p-6503517099f8168cf958f953 (cited by lk-01d89bb4-760c-41ab-96e2-b851610c3d2c, lk-03f56a5b-5190-4d97-b7d3-f422143ce739, lk-18fd24aa-d92d-46c8-8288-c7aacd54d401, lk-1d44f1df-10d2-424b-b8e9-0eeb4c6c887d, lk-22ba23b0-8b33-429b-8d3e-38d9599d0891, lk-2bf9c413-bcff-46b4-b145-d2ef26ccf3c2, lk-32aebdd6-bae8-438c-9946-115effd470b7, lk-53c40f2d-8774-4efc-9ae1-7885b1b2599b, lk-839b1a64-c42a-47c7-8714-bc6f4c225f66, lk-c7864451-2bf3-4b7c-914e-c27394cdc26d)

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

### walloon-worksite-signalling-decree-2020 p-f70259084ced33af36e87607 (context by lk-01d89bb4-760c-41ab-96e2-b851610c3d2c, lk-03f56a5b-5190-4d97-b7d3-f422143ce739, lk-18fd24aa-d92d-46c8-8288-c7aacd54d401, lk-1d44f1df-10d2-424b-b8e9-0eeb4c6c887d, lk-22ba23b0-8b33-429b-8d3e-38d9599d0891, lk-2bf9c413-bcff-46b4-b145-d2ef26ccf3c2)

```text
Art. 72. Het ministerieel besluit van 7 mei 1999 betreffende het signaleren van werken en verkeersbelemmeringen op de openbare weg wordt opgeheven.
```

### walloon-worksite-signalling-decree-2020 p-70e9d5bce4b787b270be14a3 (cited by lk-01d89bb4-760c-41ab-96e2-b851610c3d2c, lk-03f56a5b-5190-4d97-b7d3-f422143ce739, lk-18fd24aa-d92d-46c8-8288-c7aacd54d401, lk-1d44f1df-10d2-424b-b8e9-0eeb4c6c887d, lk-22ba23b0-8b33-429b-8d3e-38d9599d0891, lk-2bf9c413-bcff-46b4-b145-d2ef26ccf3c2)

```text
Art. 73. Dit besluit treedt in werking op 1 maart 2021.
Bij wijze van overgangsmaatregel kunnen voor de toelatingen die overeenkomstig artikel 78.1.1. van de Wegcode of artikel 10, § 2, van het decreet van 19 december 2007 zijn afgeleverd vóór de inwerkingtreding van dit besluit, de signalisatie van werken, met uitzondering van werken van 1e categorie, worden geplaatst overeenkomstig het ministerieel besluit van 7 mei 1999 betreffende het signaleren van werken en verkeersbelemmeringen op de openbare weg.
```

### walloon-worksite-signalling-decree-2020 p-dd0a394e64a459594b089656 (context by lk-01d89bb4-760c-41ab-96e2-b851610c3d2c, lk-03f56a5b-5190-4d97-b7d3-f422143ce739, lk-18fd24aa-d92d-46c8-8288-c7aacd54d401, lk-1d44f1df-10d2-424b-b8e9-0eeb4c6c887d, lk-22ba23b0-8b33-429b-8d3e-38d9599d0891, lk-2bf9c413-bcff-46b4-b145-d2ef26ccf3c2)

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

### walloon-worksite-signalling-decree-2020 p-550eb15a38239f86431e3e8d (context by lk-03f56a5b-5190-4d97-b7d3-f422143ce739)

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

### walloon-worksite-signalling-decree-2020 p-b03eb1351327424a04d44b0e (cited by lk-03f56a5b-5190-4d97-b7d3-f422143ce739)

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

### walloon-worksite-signalling-decree-2020 p-e9ef99be37047537ec613503 (context by lk-03f56a5b-5190-4d97-b7d3-f422143ce739)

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

### walloon-worksite-signalling-decree-2020 p-022497280784214a7ce887e2 (context by lk-18fd24aa-d92d-46c8-8288-c7aacd54d401)

```text
Art. 62. Wanneer het tijdens de dag niet meer mogelijk is duidelijk te zien tot op een afstand van ongeveer 200 m wordt het werk gestaakt en het normale verkeer hersteld.
Indien om een of andere reden het normaal verkeer niet kan worden hersteld, blijft de signalisatie van de werken van 5e categorie overdag alleen op openbare wegen waar de maximum toegelaten snelheid lager is dan of gelijk aan 50 km/u, staan en worden de signalisatie van de geleiding en de zijdelingse signalisatie aangevuld met lampen.
Het verkeersbord F47 en het bord waarop in het geel, op een zwarte achtergrond, de naam staat van de verantwoordelijke voor de signalisatie en diens telefoonnummer, worden geplaatst overeenkomstig de voorschriften voor elke categorie van werken.
HOOFDSTUK XVII. - Werken van 5e categorie `s nachts
```

### walloon-worksite-signalling-decree-2020 p-99009c30182b2f351087203d (cited by lk-18fd24aa-d92d-46c8-8288-c7aacd54d401)

```text
Art. 63.De signalisatie zoals voorzien in de hoofdstukken 13 tot 16 is van toepassing op werken van 5e categorie 's nachts.
Daarnaast is de signalisatie die voor en aan het begin van het werk is opgesteld, voorzien van lampen.
[1 In de zone van de nadering van de werken zijn de geleidebakens maximum 5 m van elkaar verwijderd . Eén baken op drie is uitgerust met een licht van het type L8L of L8M, C1 geel volgens NBN EN 12352 of gelijkwaardig. Deze lichten knipperen achter elkaar]1.
----------
(1)<BWG 2024-06-06/35, art. 25, 002; Inwerkingtreding : 28-11-2024>
HOOFDSTUK XVIII. - Werken van 6e categorie
Afdeling 1. - Algemene bepalingen
```

### walloon-worksite-signalling-decree-2020 p-daccf0cb7e2657db9916762f (context by lk-18fd24aa-d92d-46c8-8288-c7aacd54d401)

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

### walloon-worksite-signalling-decree-2020 p-a812a70fd0faa8079d4e9214 (context by lk-1d44f1df-10d2-424b-b8e9-0eeb4c6c887d)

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

### walloon-worksite-signalling-decree-2020 p-cdb27db8cec0f6878d3eefdc (cited by lk-1d44f1df-10d2-424b-b8e9-0eeb4c6c887d, lk-22ba23b0-8b33-429b-8d3e-38d9599d0891)

```text
Art. 56. De werken van 4e categorie die uitgevoerd worden op de bermen die de voetgangers moeten volgen tengevolge van het ontbreken van trottoirs of fietspaden worden afgebakend hetzij met een inrichting bedoeld in bijlage 4, hetzij met een van de middelen van type II bedoeld in bijlage 2, hetzij met een beschermnet en op gepaste manier verlicht.
Er moet een gang van ten minste 1,00 m breed beschikbaar blijven voor de voetgangers.
HOOFDSTUK XIII. - Werken van 5e categorie overdag alleen op de autosnelwegen en op andere openbare wegen waar de maximum toegelaten snelheid hoger is dan 90 km/u, waarbij het verkeer sterk wordt gehinderd
```

### walloon-worksite-signalling-decree-2020 p-feda4880729267aacbd013f8 (cited by lk-1d44f1df-10d2-424b-b8e9-0eeb4c6c887d, lk-22ba23b0-8b33-429b-8d3e-38d9599d0891)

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

### walloon-worksite-signalling-decree-2020 p-066ca7623262c3f43c8e4ce6 (context by lk-22ba23b0-8b33-429b-8d3e-38d9599d0891)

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

### walloon-worksite-signalling-decree-2020 p-3c4fa38992d0bf30ab28e3cc (context by lk-2bf9c413-bcff-46b4-b145-d2ef26ccf3c2)

```text
Art. 38. Het verkeersbord F47 en de verkeersborden die het einde van een verbod aanduiden, worden geplaatst op ongeveer 25 m voorbij het einde van werken van 2e categorie die het verkeer ernstig hinderen of voorbij het laatste afbakeningsmiddel.
Het bord waarop in het geel, op een zwarte achtergrond, de naam staat van de verantwoordelijke voor de signalisatie en diens telefoonnummer, wordt tussen 50 m en 100 m na afloop van het werk geplaatst. De letters en cijfers op dit bord hebben een hoogte van ten minste 0,12 m.
HOOFDSTUK VII. - Werken van 2e categorie die het verkeer weinig hinderen
Afdeling 1. - Signalisatie vóór de werken
```

### walloon-worksite-signalling-decree-2020 p-0dde87203a273db069d3263f (cited by lk-2bf9c413-bcff-46b4-b145-d2ef26ccf3c2)

```text
Art. 39. Vóór een werk van 2e categorie dat het verkeer weinig hindert :
1° een A31-verkeersbord wordt op 300 m geplaatst en aangevuld met een afstandsonderbord;
2° een tweede verkeersbord A31 wordt geplaatst op 150 m.
Wat het eerste lid, 2°, betreft, wordt een verkeersbord C43 dat de snelheid tot 70 km/u beperkt, onder het gevaarsbord aangebracht, indien ten minste de plaatsgesteldheid niet voordien reeds een snelheid van 70 km/u of lager vereiste. De kaderinrichting van type I bedoeld in bijlage 3 mag worden geplaatst. In dit geval, worden de verkeersborden A31 en C43 opgenomen in de inrichting. Dit verkeersbord C43 dat de snelheid tot 70 km/u beperkt, wordt op 200 m aangekondigd door een identiek verkeersbord, aangevuld met een afstandsonderbord.
Afdeling 2. - Signalisatie aan het begin van het werk
```

### walloon-worksite-signalling-decree-2020 p-338d32ed48f638792c491aa3 (context by lk-2bf9c413-bcff-46b4-b145-d2ef26ccf3c2)

```text
Art. 40. Aan het begin van werken van tweede categorie die het verkeer weinig hinderen, wordt een inrichting als bedoeld in bijlage 4 geplaatst.
Indien minstens een gedeelte van het werk op de rijbaan ligt, wordt een verkeersbord D1 waarvan de pijl onder een hoek van ongeveer 45° naar beneden gericht is, geplaatst boven het hek; de onderrand van het verkeersbord bevindt zich op ten minste 1,50 m boven de grond. Boven dit verkeersbord wordt een lamp geplaatst.
Over de gehele breedte van het hek worden de lampen op een maximale afstand van 1 m van elkaar bevestigd. Het aantal lampen mag niet minder dan drie bedragen.
De gehele inrichting kan worden vervangen of aangevuld door een FLR-inrichting van het type III als bedoeld in bijlage 3, waarop het D1-verkeersbord is aangebracht.
Afdeling 3. - Zijdelingse signalisatie
```

### walloon-road-supervision-signalling-decree-2007-12-19-fr p-f966881ec0cc8cd174e645c8 (context by lk-32aebdd6-bae8-438c-9946-115effd470b7)

```text
Art. 12. [1 Les conseils communaux peuvent arrêter des règlements complémentaires suspendant ou modifiant l'application des dispositions de l'arrêté royal du 1er décembre 1975 portant règlement général sur la police de la circulation routière et de l'usage de la voie publique et de tout règlement déterminé par le Gouvernement pour le trafic s'effectuant entre les quais d'embarquement et de débarquement, les dépôts, les hangars et les magasins établis dans les ports maritimes ou fluviaux.
Le Gouvernement peut soumettre la mise en circulation de véhicules ou combinaisons de véhicules à un régime d'autorisation et imposer des redevances en vue de couvrir, en tout ou en partie, les frais d'administration, de contrôle, de surveillance ou les frais liés à l'utilisation de l'infrastructure.]1
----------
(1)<Inséré par DRW 2018-07-17/04, art. 89, 004; En vigueur : 01-01-2019>
CHAPITRE IX. [1 - Le contrôle de la signalisation et l'exécution d'office]1
----------
(1)<Inséré par DRW 2018-07-17/04, art. 89, 004; En vigueur : 01-01-2019>
```

### walloon-road-supervision-signalling-decree-2007-12-19-fr p-7967422e99afac7f9d667332 (context by lk-53c40f2d-8774-4efc-9ae1-7885b1b2599b)

```text
Art. 15. [1 Les règlements complémentaires et les emplacements des signaux routiers sont repris dans une banque de données. Le Gouvernement fixe les modalités de la gestion, du fonctionnement et de l'accès à la banque de données.]1
----------
(1)<Inséré par DRW 2018-07-17/04, art. 89, 004; En vigueur : 01-01-2023>
CHAPITRE XII. [1 - Les sanctions]1
----------
(1)<Inséré par DRW 2018-07-17/04, art. 89, 004; En vigueur : 01-01-2019>
```

### walloon-road-supervision-signalling-decree-2007-12-19-fr p-04f5ccb84678d63ea278bd44 (cited by lk-53c40f2d-8774-4efc-9ae1-7885b1b2599b)

```text
Art. 16.[1 En cas d'infraction à l'article 10, § 1er, du présent décret ou à ses règlements d'application, les sanctions prévues par et en vertu de l'article 29, § 2, de la loi du 16 mars 1968 relative à la police de la circulation routière sont applicables.]1
----------
(1)<Inséré par DRW 2018-07-17/04, art. 89, 004; En vigueur : 01-01-2019>
CHAPITRE XIII. [1 - Les dispositions abrogatoires et finales]1
----------
(1)<Inséré par DRW 2018-07-17/04, art. 89, 004; En vigueur : 01-01-2019>
```

### walloon-road-supervision-signalling-decree-2007-12-19-fr p-1117261a2d9aeb1f9b316069 (context by lk-53c40f2d-8774-4efc-9ae1-7885b1b2599b)

```text
Art. 17.[1 Dans la loi du 16 mars 1968 relative à la police de la circulation routière, les articles suivants sont abrogés :
1° l'article 2, modifié par le décret du 19 décembre 2007;
2° l'article 3, remplacé par la loi du 12 juillet 1973, à l'exception des voies militaires visées au paragraphe 1er, alinéa 1er, 4° ;
3° l'article 12, alinéa 1er, modifié par l'arrêté royal du 30 décembre 1982 et modifié par la loi du 20 juillet 2005;
4° les articles 13 et 14;
5° l'article 17, remplacé par l'arrêté royal du 30 décembre 1982 et modifié par la loi du 20 juillet 2005;
6° les articles 18, 19 et 20.]1
----------
(1)<Inséré par DRW 2018-07-17/04, art. 89, 004; En vigueur : 01-01-2019>
```

