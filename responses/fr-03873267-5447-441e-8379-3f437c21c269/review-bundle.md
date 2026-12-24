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

## lk-ad1b4ac6-c5e6-4481-94ce-0dfa0057dc64

- inputSha256: `5c0fb36ba99b1172b6c126d3d2516cb9db81ba673ef10dcce2377ed80ce02117`
- dependencyDigests: `{}`
- passages: walloon-worksite-signalling-decree-2020/p-0b5add49cf7bc46a71e797bd (context), walloon-worksite-signalling-decree-2020/p-cea5c47c8dd002e6772deb4d (cited), walloon-worksite-signalling-decree-2020/p-696b5e99c71a70edc6f60d37 (context), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-50bf46de0b08edf3b68131b9 (context), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-c5c5255fe54fb54356153af5 (cited), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-6503517099f8168cf958f953 (context), walloon-worksite-signalling-decree-2020/p-f70259084ced33af36e87607 (context), walloon-worksite-signalling-decree-2020/p-70e9d5bce4b787b270be14a3 (cited), walloon-worksite-signalling-decree-2020/p-dd0a394e64a459594b089656 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ad1b4ac6-c5e6-4481-94ce-0dfa0057dc64","kind":"definition","title":"Walloon government decree of 16 December 2020 on signalling works, art. 5: signalling distances are measured from a reference point (0 m) at the start of the diversion, reduction or removal of lanes if there is one, or at the start of the physical works; signs may be repeated on the left","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-cea5c47c8dd002e6772deb4d","quote":"§ 1. Het referentiepunt (0 m) voor de plaatsing van de in deze volgorde voorziene signalisatie bevindt zich aan het begin van de omleiding, vermindering of verwijdering van rijstroken als er een is of op het niveau van het begin van de fysieke werken."},{"id":"e2","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-cea5c47c8dd002e6772deb4d","quote":"§ 2. Onverminderd artikel 19, mogen de verkeersborden links herhaald worden."},{"id":"e3","sourceId":"walloon-road-supervision-signalling-decree-2007-12-19-fr","passageId":"p-c5c5255fe54fb54356153af5","quote":"La signalisation des chantiers établis sur la voie publique incombe à celui qui exécute les travaux."},{"id":"e4","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-70e9d5bce4b787b270be14a3","quote":"Dit besluit treedt in werking op 1 maart 2021."}],"actor":{"text":"Whoever carries out works on the public road in the Walloon Region.","evidenceIds":["e3"]},"action":{"text":"Measure the prescribed distances from the reference point.","evidenceIds":["e1"]},"exceptions":[{"text":"Signs may be repeated on the left, without prejudice to art. 19, which requires both sides for strongly hindering category 1 works on motorways.","evidenceIds":["e2"]}],"timing":[{"text":"In force since 1 March 2021.","evidenceIds":["e4"]}],"limitations":["Read on the archived Dutch Justel consolidation (text updated to 18 November 2024). The French version is not archived: on 24 December 2026 Justel answered the request for it with a CAPTCHA page, which was not bypassed; it is listed for download through the hosted acquisition. The Dutch text has visible drafting and translation slips elsewhere (arts. 9 and 68, § 2), so compare the French text before relying on the wording.","The decree refers to signs of the 1975 Road Code, which the Walloon decree of 17 July 2025 repeals from 1 June 2027 (regulatory register). How those references read from that date was not researched.","The authorisation of the 2007 decree, art. 10, § 2, may add signs or adapt the speed limit; it was not possible to read any individual authorisation or municipal rule.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"legalValidity":{"entryIntoForce":{"status":"KNOWN","value":"2021-03-01","evidenceIds":["e4"]},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; amendments after the archived version were not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b1778c04-481f-49fe-b21e-37a4181deeff

- inputSha256: `f3b3a546971f53b73b983575f3241945e5abc8492493b1d66a26802ed6e1b681`
- dependencyDigests: `{}`
- passages: walloon-worksite-signalling-decree-2020/p-5b94bf4e632a26f97d805e3e (context), walloon-worksite-signalling-decree-2020/p-c539a44171a080966995fcc4 (cited), walloon-worksite-signalling-decree-2020/p-87fc31bd42327643e7953d71 (context), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-50bf46de0b08edf3b68131b9 (context), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-c5c5255fe54fb54356153af5 (cited), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-6503517099f8168cf958f953 (context), walloon-worksite-signalling-decree-2020/p-f70259084ced33af36e87607 (context), walloon-worksite-signalling-decree-2020/p-70e9d5bce4b787b270be14a3 (cited), walloon-worksite-signalling-decree-2020/p-dd0a394e64a459594b089656 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b1778c04-481f-49fe-b21e-37a4181deeff","kind":"definition","title":"Walloon government decree of 16 December 2020 on signalling works, art. 18, 5° and 6°: category 5 covers works carried out only by day with about 200 m visibility, or at night for at most 12 hours without fog or heavy showers; category 6 covers slow-moving or often-stopping works that hinder traffic only briefly in good weather","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-c539a44171a080966995fcc4","quote":"5° de 5e categorie, de werken die uitsluitend uitgevoerd worden :"},{"id":"e2","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-c539a44171a080966995fcc4","quote":"a) tussen het aanbreken van de dag en het vallen van de avond en wanneer het mogelijk is duidelijk te zien tot op een afstand van ongeveer 200 m;"},{"id":"e3","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-c539a44171a080966995fcc4","quote":"b) gedurende de nacht voor maximaal 12 uur, behalve in geval van mist of zware buien;"},{"id":"e4","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-c539a44171a080966995fcc4","quote":"6° de 6e categorie : de werken die vanwege hun relatief lage verplaatsingssnelheid of vanwege hun veelvuldig stilstaan voor het uitvoeren van werken slechts kortstondig het verkeer hinderen en dit bij goede weersomstandigheden, in afwezigheid van mist of zware buien."},{"id":"e5","sourceId":"walloon-road-supervision-signalling-decree-2007-12-19-fr","passageId":"p-c5c5255fe54fb54356153af5","quote":"La signalisation des chantiers établis sur la voie publique incombe à celui qui exécute les travaux."},{"id":"e6","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-70e9d5bce4b787b270be14a3","quote":"Dit besluit treedt in werking op 1 maart 2021."}],"actor":{"text":"Whoever carries out works on the public road in the Walloon Region.","evidenceIds":["e5"]},"action":{"text":"Use the lighter rules of category 5 or 6 only where the works meet its definition.","evidenceIds":["e1","e4"]},"conditions":[{"text":"Category 5 by day: only between daybreak and nightfall and while it is possible to see clearly to about 200 m.","evidenceIds":["e1","e2"]},{"text":"Category 5 at night: at most 12 hours, not in fog or heavy showers.","evidenceIds":["e1","e3"]},{"text":"Category 6: relatively slow movement or frequent stops, brief hindrance, good weather, no fog or heavy showers.","evidenceIds":["e4"]}],"timing":[{"text":"In force since 1 March 2021.","evidenceIds":["e6"]}],"quantities":[{"text":"About 200 m visibility; at most 12 hours at night.","evidenceIds":["e2","e3"]}],"limitations":["The Justel text marks art. 18 as amended by the decree of 6 June 2024 with the note \"niet in nederlandse versie\": an amendment that does not show in the Dutch version. What changed is unknown.","Read on the archived Dutch Justel consolidation (text updated to 18 November 2024). The French version is not archived: on 24 December 2026 Justel answered the request for it with a CAPTCHA page, which was not bypassed; it is listed for download through the hosted acquisition. The Dutch text has visible drafting and translation slips elsewhere (arts. 9 and 68, § 2), so compare the French text before relying on the wording.","The decree refers to signs of the 1975 Road Code, which the Walloon decree of 17 July 2025 repeals from 1 June 2027 (regulatory register). How those references read from that date was not researched.","The authorisation of the 2007 decree, art. 10, § 2, may add signs or adapt the speed limit; it was not possible to read any individual authorisation or municipal rule.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"legalValidity":{"entryIntoForce":{"status":"KNOWN","value":"2021-03-01","evidenceIds":["e6"]},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; amendments after the archived version were not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-bcb748ca-095f-4cfe-90a4-9b7c7db7e53f

- inputSha256: `d20f80293aab15c15ada1274f84a6a6e6644fd5173a94e6335da1eaf3f050c43`
- dependencyDigests: `{"lk-f5e44a5c-f7fa-4e50-86f3-a7e270584295": "2608ef5f5904312e257ec0f33b53064a1bfd9f0cc11b082f254b1b3fc93079ff"}`
- passages: walloon-worksite-signalling-decree-2020/p-c696257c0b650bf5f79dc836 (context), walloon-worksite-signalling-decree-2020/p-2b557b142f8cfaa1ada797d5 (cited), walloon-worksite-signalling-decree-2020/p-f70259084ced33af36e87607 (context), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-50bf46de0b08edf3b68131b9 (context), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-c5c5255fe54fb54356153af5 (cited), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-6503517099f8168cf958f953 (context), walloon-worksite-signalling-decree-2020/p-70e9d5bce4b787b270be14a3 (cited), walloon-worksite-signalling-decree-2020/p-dd0a394e64a459594b089656 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-bcb748ca-095f-4cfe-90a4-9b7c7db7e53f","kind":"obligation","title":"Walloon government decree of 16 December 2020 on signalling works, art. 71, sixth and ninth paragraphs: where a container forces pedestrians, cyclists and moped riders onto the carriageway, the corridor rules of art. 45 apply, and containers and obstacles are marked with lamps when it is not possible to see clearly to about 200 m","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-2b557b142f8cfaa1ada797d5","quote":"Artikel 45 is van toepassing wanneer de container zo geplaatst is dat de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen genoodzaakt zijn de rijbaan te volgen."},{"id":"e2","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-2b557b142f8cfaa1ada797d5","quote":"Als het niet meer mogelijk is om tot een afstand van ca. 200 m duidelijk te zien, worden containers en verkeersbelemmeringen met lampen aangegeven."},{"id":"e3","sourceId":"walloon-road-supervision-signalling-decree-2007-12-19-fr","passageId":"p-c5c5255fe54fb54356153af5","quote":"La signalisation des obstacles à la circulation incombe à celui qui crée l'obstacle."},{"id":"e4","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-70e9d5bce4b787b270be14a3","quote":"Dit besluit treedt in werking op 1 maart 2021."}],"actor":{"text":"Whoever places the container or obstacle on the public road in the Walloon Region.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Lay out the corridor of art. 45 and add the lamps.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The corridor is needed where the container forces these users onto the carriageway.","evidenceIds":["e1"]},{"text":"The lamps are needed when it is not possible to see clearly to about 200 m.","evidenceIds":["e2"]}],"timing":[{"text":"In force since 1 March 2021.","evidenceIds":["e4"]}],"quantities":[{"text":"About 200 m visibility.","evidenceIds":["e2"]}],"limitations":["Read on the archived Dutch Justel consolidation (text updated to 18 November 2024). The French version is not archived: on 24 December 2026 Justel answered the request for it with a CAPTCHA page, which was not bypassed; it is listed for download through the hosted acquisition. The Dutch text has visible drafting and translation slips elsewhere (arts. 9 and 68, § 2), so compare the French text before relying on the wording.","The decree refers to signs of the 1975 Road Code, which the Walloon decree of 17 July 2025 repeals from 1 June 2027 (regulatory register). How those references read from that date was not researched.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"legalValidity":{"entryIntoForce":{"status":"KNOWN","value":"2021-03-01","evidenceIds":["e4"]},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; amendments after the archived version were not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"DEPENDS_ON","target":"lk-f5e44a5c-f7fa-4e50-86f3-a7e270584295","evidenceIds":["e1"],"note":"Art. 45 sets the corridor widths and separation."}]}
```

## lk-c4efcc90-a5b4-4629-b5aa-31cb8244a5cb

- inputSha256: `120f855718f7a9ec613cdaa1cccef830c281baa56acbff2b9885837bd61f7be7`
- dependencyDigests: `{"lk-b1778c04-481f-49fe-b21e-37a4181deeff": "f3b3a546971f53b73b983575f3241945e5abc8492493b1d66a26802ed6e1b681"}`
- passages: walloon-worksite-signalling-decree-2020/p-2cb2801a44ab8afd1a4b68f3 (context), walloon-worksite-signalling-decree-2020/p-022497280784214a7ce887e2 (cited), walloon-worksite-signalling-decree-2020/p-99009c30182b2f351087203d (context), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-50bf46de0b08edf3b68131b9 (context), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-c5c5255fe54fb54356153af5 (cited), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-6503517099f8168cf958f953 (context), walloon-worksite-signalling-decree-2020/p-f70259084ced33af36e87607 (context), walloon-worksite-signalling-decree-2020/p-70e9d5bce4b787b270be14a3 (cited), walloon-worksite-signalling-decree-2020/p-dd0a394e64a459594b089656 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c4efcc90-a5b4-4629-b5aa-31cb8244a5cb","kind":"obligation","title":"Walloon government decree of 16 December 2020 on signalling works, art. 62, first and second paragraphs: when it is no longer possible by day to see clearly to about 200 m, the works stop and normal traffic is restored; if that is impossible, the signalling stays and lamps are added","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-022497280784214a7ce887e2","quote":"Wanneer het tijdens de dag niet meer mogelijk is duidelijk te zien tot op een afstand van ongeveer 200 m wordt het werk gestaakt en het normale verkeer hersteld."},{"id":"e2","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-022497280784214a7ce887e2","quote":"Indien om een of andere reden het normaal verkeer niet kan worden hersteld, blijft de signalisatie van de werken van 5e categorie overdag alleen op openbare wegen waar de maximum toegelaten snelheid lager is dan of gelijk aan 50 km/u, staan en worden de signalisatie van de geleiding en de zijdelingse signalisatie aangevuld met lampen."},{"id":"e3","sourceId":"walloon-road-supervision-signalling-decree-2007-12-19-fr","passageId":"p-c5c5255fe54fb54356153af5","quote":"La signalisation des chantiers établis sur la voie publique incombe à celui qui exécute les travaux."},{"id":"e4","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-70e9d5bce4b787b270be14a3","quote":"Dit besluit treedt in werking op 1 maart 2021."}],"actor":{"text":"Whoever carries out works on the public road in the Walloon Region.","evidenceIds":["e3"]},"action":{"text":"Stop the works and restore normal traffic.","evidenceIds":["e1"]},"exceptions":[{"text":"If normal traffic cannot be restored, the signalling stays in place and lamps are added to the guidance and side signalling.","evidenceIds":["e2"]}],"timing":[{"text":"When visibility by day falls below about 200 m.","evidenceIds":["e1"]},{"text":"In force since 1 March 2021.","evidenceIds":["e4"]}],"quantities":[{"text":"About 200 m visibility.","evidenceIds":["e1"]}],"limitations":["Art. 62 stands in chapter XVI, on roads of at most 50 km/h, and its second paragraph names that road type. Its first paragraph does not, so whether it also covers daytime works on faster roads is unknown; the category 5 definition (art. 18, 5°, a) requires the same visibility on every road.","Read on the archived Dutch Justel consolidation (text updated to 18 November 2024). The French version is not archived: on 24 December 2026 Justel answered the request for it with a CAPTCHA page, which was not bypassed; it is listed for download through the hosted acquisition. The Dutch text has visible drafting and translation slips elsewhere (arts. 9 and 68, § 2), so compare the French text before relying on the wording.","The decree refers to signs of the 1975 Road Code, which the Walloon decree of 17 July 2025 repeals from 1 June 2027 (regulatory register). How those references read from that date was not researched.","The authorisation of the 2007 decree, art. 10, § 2, may add signs or adapt the speed limit; it was not possible to read any individual authorisation or municipal rule.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"legalValidity":{"entryIntoForce":{"status":"KNOWN","value":"2021-03-01","evidenceIds":["e4"]},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; amendments after the archived version were not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"DEPENDS_ON","target":"lk-b1778c04-481f-49fe-b21e-37a4181deeff","evidenceIds":["e1"],"note":"The visibility condition is part of the category 5 definition."}]}
```

## lk-c5fda31b-2719-4cd2-a402-5d1e183d9747

- inputSha256: `65d8b84d4dda155dad644d14406c991106d96a9b1baaaf2a9997612d68e0fcdc`
- dependencyDigests: `{"lk-33d30d1c-1af4-4f11-8643-afda8253d24f": "de8f47c29915bc47de79313b2abdf67289880da43b2836daebfad8b16f877cb6", "lk-f2d574c6-35f9-462d-9f56-69c7c93e64c9": "451bc95d9ae58c63576ceec2d4cf0adb25dda11a8f13dfc1b3fadd58d8c37247"}`
- passages: walloon-worksite-signalling-decree-2020/p-d27fe2d53e57eb810eafce51 (context), walloon-worksite-signalling-decree-2020/p-a812a70fd0faa8079d4e9214 (cited), walloon-worksite-signalling-decree-2020/p-cdb27db8cec0f6878d3eefdc (context), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-50bf46de0b08edf3b68131b9 (context), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-c5c5255fe54fb54356153af5 (cited), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-6503517099f8168cf958f953 (context), walloon-worksite-signalling-decree-2020/p-f70259084ced33af36e87607 (context), walloon-worksite-signalling-decree-2020/p-70e9d5bce4b787b270be14a3 (cited), walloon-worksite-signalling-decree-2020/p-dd0a394e64a459594b089656 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c5fda31b-2719-4cd2-a402-5d1e183d9747","kind":"obligation","title":"Walloon government decree of 16 December 2020 on signalling works, art. 55: category 4 works that leave pedestrians, cyclists and moped riders a corridor of at least 1.00 m on the pavement or cycle path are signalled with A31 at 50 m, a barrier with a lamp, side protection, F47 and a name board when longer than 20 m, and are fully fenced off and lit when shorter","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-a812a70fd0faa8079d4e9214","quote":"wordt geplaatst voorzover de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen over een gang beschikken van ten minste 1,00 m breed."},{"id":"e2","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-a812a70fd0faa8079d4e9214","quote":"Is dit niet het geval, dan wordt het werk gesignaleerd overeenkomstig hoofdstuk 10."},{"id":"e3","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-a812a70fd0faa8079d4e9214","quote":"Op werken die ingeplant zijn over een afstand van meer dan 20 m, is de signalisatie de volgende:"},{"id":"e4","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-a812a70fd0faa8079d4e9214","quote":"1° het verkeersbord A31 aangevuld met een afstandsonderbord, wordt 50 m vóór de werf geplaatst;"},{"id":"e5","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-a812a70fd0faa8079d4e9214","quote":"2° een inrichting bedoeld in bijlage 4 wordt geplaatst over heel de breedte van het werk; op deze inrichting wordt ten minste één lamp geplaatst;"},{"id":"e6","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-a812a70fd0faa8079d4e9214","quote":"a) wanneer het niveauverschil tussen het werk en de plaats waar de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen zich bevinden meer dan 0,20 m bedraagt, wordt over de volledige lengte hetzij een voldoende stevige inrichting, hetzij een beschermnet aangebracht; Indien dit niveauverschil minder dan 0,20 m bedraagt, worden de verkeerskegels van type IId bedoeld in bijlage 2 gebruikt. Zij worden ten hoogste op 5 m van elkaar geplaatst;"},{"id":"e7","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-a812a70fd0faa8079d4e9214","quote":"c) Het verkeersbord F47 wordt geplaatst op 25 m voorbij het einde van het werk of voorbij het laatste afbakeningsmiddel;"},{"id":"e8","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-a812a70fd0faa8079d4e9214","quote":"wordt maximum 30 m na afloop van het werk geplaatst; De letters en cijfers op dit bord hebben een hoogte van ten minste 0,06 m."},{"id":"e9","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-a812a70fd0faa8079d4e9214","quote":"Op de werken die ingeplant zijn over een afstand van minder dan ongeveer 20 m : het volledige werk wordt afgebakend hetzij door een voldoende stevige inrichting, hetzij door een beschermnet, en op gepaste manier verlicht."},{"id":"e10","sourceId":"walloon-road-supervision-signalling-decree-2007-12-19-fr","passageId":"p-c5c5255fe54fb54356153af5","quote":"La signalisation des chantiers établis sur la voie publique incombe à celui qui exécute les travaux."},{"id":"e11","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-70e9d5bce4b787b270be14a3","quote":"Dit besluit treedt in werking op 1 maart 2021."}],"actor":{"text":"Whoever carries out works on the public road in the Walloon Region.","evidenceIds":["e10"]},"action":{"text":"Signal or fence off the works according to their length.","evidenceIds":["e3","e4","e5","e6","e7","e8","e9"]},"conditions":[{"text":"Only while a corridor of at least 1.00 m stays available; otherwise the works follow chapter X (arts. 51 to 54).","evidenceIds":["e1","e2"]},{"text":"Longer than 20 m: A31, barrier with at least one lamp, side protection by level difference, F47 and name board.","evidenceIds":["e3","e4","e5","e6","e7","e8"]},{"text":"Shorter than about 20 m: the whole works fenced off by a sufficiently rigid device or a protective net, and suitably lit.","evidenceIds":["e9"]}],"timing":[{"text":"In force since 1 March 2021.","evidenceIds":["e11"]}],"quantities":[{"text":"Corridor at least 1.00 m; length boundary (about) 20 m; A31 at 50 m; F47 at 25 m; board at most 30 m after the end, characters at least 0.06 m; cones at most 5 m apart.","evidenceIds":["e1","e3","e9","e4","e7","e8","e6"]}],"limitations":["The boundary reads \"meer dan 20 m\" for long works and \"minder dan ongeveer 20 m\" for short ones; exactly 20 m is not settled.","Read on the archived Dutch Justel consolidation (text updated to 18 November 2024). The French version is not archived: on 24 December 2026 Justel answered the request for it with a CAPTCHA page, which was not bypassed; it is listed for download through the hosted acquisition. The Dutch text has visible drafting and translation slips elsewhere (arts. 9 and 68, § 2), so compare the French text before relying on the wording.","The decree refers to signs of the 1975 Road Code, which the Walloon decree of 17 July 2025 repeals from 1 June 2027 (regulatory register). How those references read from that date was not researched.","The drawings in the annexes (devices, beacons, barriers) are not in the archived copy, which refers to the Official Gazette of 11 February 2021. Annex text that is archived, such as dimensions and minimum heights, is not recorded here.","The authorisation of the 2007 decree, art. 10, § 2, may add signs or adapt the speed limit; it was not possible to read any individual authorisation or municipal rule.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"legalValidity":{"entryIntoForce":{"status":"KNOWN","value":"2021-03-01","evidenceIds":["e11"]},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; amendments after the archived version were not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"DEPENDS_ON","target":"lk-f2d574c6-35f9-462d-9f56-69c7c93e64c9","evidenceIds":["e1"],"note":"Category 4 is defined in art. 18, 4°."},{"type":"DEPENDS_ON","target":"lk-33d30d1c-1af4-4f11-8643-afda8253d24f","evidenceIds":["e2"],"note":"Chapter X applies when the 1.00 m corridor is not available."}]}
```

## lk-cce3588c-8112-44a4-89a6-b61498848d3d

- inputSha256: `2612445b34c60052ce341d95cf16222310f402dfa283fcd0ee63edc38ededf09`
- dependencyDigests: `{"lk-c7864451-2bf3-4b7c-914e-c27394cdc26d": "365f8468d9a6d1e9a13743f5dba6f43ff44a743232706ab73d7661e4190f21a5"}`
- passages: walloon-worksite-signalling-decree-2020/p-a0a1e0d209b0e48c2e905a1e (context), walloon-worksite-signalling-decree-2020/p-f94ad33ae0bd7db4e667186b (cited), walloon-worksite-signalling-decree-2020/p-c4ff1ae4e90685dbc9582a6e (context), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-50bf46de0b08edf3b68131b9 (context), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-c5c5255fe54fb54356153af5 (cited), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-6503517099f8168cf958f953 (context), walloon-worksite-signalling-decree-2020/p-f70259084ced33af36e87607 (context), walloon-worksite-signalling-decree-2020/p-70e9d5bce4b787b270be14a3 (cited), walloon-worksite-signalling-decree-2020/p-dd0a394e64a459594b089656 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cce3588c-8112-44a4-89a6-b61498848d3d","kind":"obligation","title":"Walloon government decree of 16 December 2020 on signalling works, art. 15: traffic lights placed on the carriageway for alternating traffic have a device that shows users the remaining time of the current stop phase","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-f94ad33ae0bd7db4e667186b","quote":"Wanneer verkeersregelingslichten op de rijweg worden geplaatst om voor afwisselend verkeer te zorgen, moeten deze lichten zijn voorzien van een inrichting waarmee de gebruikers de resterende duur van"},{"id":"e2","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-f94ad33ae0bd7db4e667186b","quote":"de huidige \"stopfase\""},{"id":"e3","sourceId":"walloon-road-supervision-signalling-decree-2007-12-19-fr","passageId":"p-c5c5255fe54fb54356153af5","quote":"La signalisation des chantiers établis sur la voie publique incombe à celui qui exécute les travaux."},{"id":"e4","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-70e9d5bce4b787b270be14a3","quote":"Dit besluit treedt in werking op 1 maart 2021."},{"id":"e5","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-f94ad33ae0bd7db4e667186b","quote":"(1)<BWG 2024-06-06/35, art. 7, 002; Inwerkingtreding : 28-11-2024>"}],"actor":{"text":"Whoever carries out works on the public road in the Walloon Region.","evidenceIds":["e3"]},"action":{"text":"Use lights with a device that shows the remaining stop time.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Where traffic lights are placed on the carriageway to make traffic alternate.","evidenceIds":["e1"]}],"timing":[{"text":"The decree has applied since 1 March 2021; the current wording of this article since 28 November 2024.","evidenceIds":["e4","e5"]}],"limitations":["Traffic lights also need the signalling authorisation of art. 10, § 2, of the 2007 decree.","Read on the archived Dutch Justel consolidation (text updated to 18 November 2024). The French version is not archived: on 24 December 2026 Justel answered the request for it with a CAPTCHA page, which was not bypassed; it is listed for download through the hosted acquisition. The Dutch text has visible drafting and translation slips elsewhere (arts. 9 and 68, § 2), so compare the French text before relying on the wording.","The decree refers to signs of the 1975 Road Code, which the Walloon decree of 17 July 2025 repeals from 1 June 2027 (regulatory register). How those references read from that date was not researched.","The article was amended by the Walloon government decree of 6 June 2024, in force 28 November 2024 according to the Justel note; that decree is not archived and the earlier wording was not compared.","The authorisation of the 2007 decree, art. 10, § 2, may add signs or adapt the speed limit; it was not possible to read any individual authorisation or municipal rule.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"legalValidity":{"entryIntoForce":{"status":"KNOWN","value":"2021-03-01","evidenceIds":["e4"]},"applicationFrom":{"status":"KNOWN","value":"2024-11-28","evidenceIds":["e5"],"note":"Date of the current wording of the article according to the Justel amendment note."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; amendments after the archived version were not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"DEPENDS_ON","target":"lk-c7864451-2bf3-4b7c-914e-c27394cdc26d","evidenceIds":["e1"],"note":"Traffic lights are among the signalling that needs the authorisation."}]}
```

## lk-d650ee7d-6b36-40fd-b6b9-1d210e7ff3ee

- inputSha256: `3a0ef7da8ed77319b18f2d6c78c626d9d238f330ef8e1ce8521b3995331d210e`
- dependencyDigests: `{"lk-f2d574c6-35f9-462d-9f56-69c7c93e64c9": "451bc95d9ae58c63576ceec2d4cf0adb25dda11a8f13dfc1b3fadd58d8c37247"}`
- passages: walloon-worksite-signalling-decree-2020/p-e9ef99be37047537ec613503 (context), walloon-worksite-signalling-decree-2020/p-b8da5281d96a95417861c90b (cited), walloon-worksite-signalling-decree-2020/p-af6ce3c4393e6c9fa9ab3f11 (context), walloon-worksite-signalling-decree-2020/p-e9b94ad34ddb4c3a52767d5e (context), walloon-worksite-signalling-decree-2020/p-0369eace5c5d6223d7b7cccd (cited), walloon-worksite-signalling-decree-2020/p-be8dd1174233b80ad0bd0a5a (context), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-50bf46de0b08edf3b68131b9 (context), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-c5c5255fe54fb54356153af5 (cited), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-6503517099f8168cf958f953 (context), walloon-worksite-signalling-decree-2020/p-f70259084ced33af36e87607 (context), walloon-worksite-signalling-decree-2020/p-70e9d5bce4b787b270be14a3 (cited), walloon-worksite-signalling-decree-2020/p-dd0a394e64a459594b089656 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d650ee7d-6b36-40fd-b6b9-1d210e7ff3ee","kind":"obligation","title":"Walloon government decree of 16 December 2020 on signalling works, arts. 46 and 50: past category 3 works, F47 and end-of-prohibition signs stand at most 25 m after the end, and the yellow-on-black board with the name and telephone number of the person responsible for the signalling stands at most 50 m after the end, in characters of at least 0.06 m","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-b8da5281d96a95417861c90b","quote":"worden geplaatst op maximum 25 m voorbij het einde van werken van 3e categorie die het verkeer sterk hinderen of voorbij het laatste afbakeningsmiddel."},{"id":"e2","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-b8da5281d96a95417861c90b","quote":"Het bord waarop in het geel, op een zwarte achtergrond, de naam staat van de verantwoordelijke voor de signalisatie en diens telefoonnummer,"},{"id":"e3","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-b8da5281d96a95417861c90b","quote":"wordt maximum 50 m na afloop van het werk geplaatst."},{"id":"e4","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-b8da5281d96a95417861c90b","quote":"De letters en cijfers op dit bord hebben een hoogte van ten minste 0,06 m."},{"id":"e5","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-0369eace5c5d6223d7b7cccd","quote":"De in artikel 46 bedoelde signalisatie van het einde van het werk is van toepassing op de werken van de 3e categorie die het verkeer weinig hinderen."},{"id":"e6","sourceId":"walloon-road-supervision-signalling-decree-2007-12-19-fr","passageId":"p-c5c5255fe54fb54356153af5","quote":"La signalisation des chantiers établis sur la voie publique incombe à celui qui exécute les travaux."},{"id":"e7","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-70e9d5bce4b787b270be14a3","quote":"Dit besluit treedt in werking op 1 maart 2021."}],"actor":{"text":"Whoever carries out works on the public road in the Walloon Region.","evidenceIds":["e6"]},"action":{"text":"Place the end signs and the name board.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Art. 50 applies the same rules to works that hardly hinder traffic.","evidenceIds":["e5"]}],"timing":[{"text":"In force since 1 March 2021.","evidenceIds":["e7"]}],"quantities":[{"text":"F47 at most 25 m; board at most 50 m; characters at least 0.06 m high.","evidenceIds":["e1","e3","e4"]}],"limitations":["The decree does not define who the person responsible for the signalling is, nor whether the number must be answered at all hours.","Read on the archived Dutch Justel consolidation (text updated to 18 November 2024). The French version is not archived: on 24 December 2026 Justel answered the request for it with a CAPTCHA page, which was not bypassed; it is listed for download through the hosted acquisition. The Dutch text has visible drafting and translation slips elsewhere (arts. 9 and 68, § 2), so compare the French text before relying on the wording.","The decree refers to signs of the 1975 Road Code, which the Walloon decree of 17 July 2025 repeals from 1 June 2027 (regulatory register). How those references read from that date was not researched.","The authorisation of the 2007 decree, art. 10, § 2, may add signs or adapt the speed limit; it was not possible to read any individual authorisation or municipal rule.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"legalValidity":{"entryIntoForce":{"status":"KNOWN","value":"2021-03-01","evidenceIds":["e7"]},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; amendments after the archived version were not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"DEPENDS_ON","target":"lk-f2d574c6-35f9-462d-9f56-69c7c93e64c9","evidenceIds":["e1"],"note":"Category 3 is defined in art. 18."}]}
```

## lk-d6b9f9f3-7da5-4f63-b4fc-bd278929a860

- inputSha256: `e3806145f4f510c4bf432f3778f4212c58047debb369d7c5499bbd8f88a9a80a`
- dependencyDigests: `{"lk-839b1a64-c42a-47c7-8714-bc6f4c225f66": "05f31e2d6a54c686221e5d56b045e5cf85bee6a8cf99dcd3055c95c76ebed296", "lk-f2d574c6-35f9-462d-9f56-69c7c93e64c9": "451bc95d9ae58c63576ceec2d4cf0adb25dda11a8f13dfc1b3fadd58d8c37247"}`
- passages: walloon-worksite-signalling-decree-2020/p-061b8a5dd8cc7c107e90a36c (context), walloon-worksite-signalling-decree-2020/p-fb559d5a094a2c6e4a2ae9eb (cited), walloon-worksite-signalling-decree-2020/p-c696257c0b650bf5f79dc836 (context), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-50bf46de0b08edf3b68131b9 (context), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-c5c5255fe54fb54356153af5 (cited), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-6503517099f8168cf958f953 (context), walloon-worksite-signalling-decree-2020/p-f70259084ced33af36e87607 (context), walloon-worksite-signalling-decree-2020/p-70e9d5bce4b787b270be14a3 (cited), walloon-worksite-signalling-decree-2020/p-dd0a394e64a459594b089656 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d6b9f9f3-7da5-4f63-b4fc-bd278929a860","kind":"obligation","title":"Walloon government decree of 16 December 2020 on signalling works, art. 70: containers and obstacles placed on the public road are signalled like works, with the signalling of the matching category 1 to 5","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-fb559d5a094a2c6e4a2ae9eb","quote":"Containers en verkeersbelemmeringen die op de openbare weg zijn geplaatst, worden aangebracht overeenkomstig de toepasselijke werksignalisatie van de 1e tot en met de 5e categorie."},{"id":"e2","sourceId":"walloon-road-supervision-signalling-decree-2007-12-19-fr","passageId":"p-c5c5255fe54fb54356153af5","quote":"La signalisation des obstacles à la circulation incombe à celui qui crée l'obstacle."},{"id":"e3","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-70e9d5bce4b787b270be14a3","quote":"Dit besluit treedt in werking op 1 maart 2021."}],"actor":{"text":"Whoever places the container or obstacle on the public road in the Walloon Region.","evidenceIds":["e1","e2"]},"action":{"text":"Apply the works signalling of the matching category.","evidenceIds":["e1"]},"timing":[{"text":"In force since 1 March 2021.","evidenceIds":["e3"]}],"limitations":["The authorisation to occupy the public road, and any municipal charge, is a separate matter not covered here.","Read on the archived Dutch Justel consolidation (text updated to 18 November 2024). The French version is not archived: on 24 December 2026 Justel answered the request for it with a CAPTCHA page, which was not bypassed; it is listed for download through the hosted acquisition. The Dutch text has visible drafting and translation slips elsewhere (arts. 9 and 68, § 2), so compare the French text before relying on the wording.","The decree refers to signs of the 1975 Road Code, which the Walloon decree of 17 July 2025 repeals from 1 June 2027 (regulatory register). How those references read from that date was not researched.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"legalValidity":{"entryIntoForce":{"status":"KNOWN","value":"2021-03-01","evidenceIds":["e3"]},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; amendments after the archived version were not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"DEPENDS_ON","target":"lk-f2d574c6-35f9-462d-9f56-69c7c93e64c9","evidenceIds":["e1"],"note":"The categories are defined in art. 18."},{"type":"DEPENDS_ON","target":"lk-839b1a64-c42a-47c7-8714-bc6f4c225f66","evidenceIds":["e2"],"note":"The duty to signal obstacles rests on whoever creates them."}]}
```

## lk-dafb1fd5-7eda-4f91-abaa-4e54a2069538

- inputSha256: `d6dfa4919721c5eaa3c767058ca3a31d97e80ca827aa917f7897f71669afa5e9`
- dependencyDigests: `{"lk-b1778c04-481f-49fe-b21e-37a4181deeff": "f3b3a546971f53b73b983575f3241945e5abc8492493b1d66a26802ed6e1b681"}`
- passages: walloon-worksite-signalling-decree-2020/p-99009c30182b2f351087203d (context), walloon-worksite-signalling-decree-2020/p-daccf0cb7e2657db9916762f (cited), walloon-worksite-signalling-decree-2020/p-b52cb08bcdf0820be2ab5fc9 (context), walloon-worksite-signalling-decree-2020/p-948ba31ead883ce38531bb42 (context), walloon-worksite-signalling-decree-2020/p-825b96195398292e33b87c4b (cited), walloon-worksite-signalling-decree-2020/p-061b8a5dd8cc7c107e90a36c (context), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-50bf46de0b08edf3b68131b9 (context), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-c5c5255fe54fb54356153af5 (cited), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-6503517099f8168cf958f953 (context), walloon-worksite-signalling-decree-2020/p-f70259084ced33af36e87607 (context), walloon-worksite-signalling-decree-2020/p-70e9d5bce4b787b270be14a3 (cited), walloon-worksite-signalling-decree-2020/p-dd0a394e64a459594b089656 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-dafb1fd5-7eda-4f91-abaa-4e54a2069538","kind":"obligation","title":"Walloon government decree of 16 December 2020 on signalling works, art. 64: vehicles used for category 6 works carry on top at least two amber flashing lights visible over 360°","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-daccf0cb7e2657db9916762f","quote":"1° voertuig: het signalisatie-, voorsignalisatie- of werkvoertuig ;"},{"id":"e2","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-daccf0cb7e2657db9916762f","quote":"die voor een werk van categorie 6 worden gebruikt, moeten zijn uitgerust met ten minste twee oranjegele knipperlichten bovenop het voertuig aangebracht. Deze lichten mogen onafhankelijk, gelijktijdig of opeenvolgend knipperen en zijn zichtbaar over 360°."},{"id":"e3","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-825b96195398292e33b87c4b","quote":"Indien een FLR-inrichting of een LED-scherm wordt gebruikt, zijn de in artikel 64 bedoelde oranjegele knipperlichten op het voertuig niet verplicht."},{"id":"e4","sourceId":"walloon-road-supervision-signalling-decree-2007-12-19-fr","passageId":"p-c5c5255fe54fb54356153af5","quote":"La signalisation des chantiers établis sur la voie publique incombe à celui qui exécute les travaux."},{"id":"e5","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-70e9d5bce4b787b270be14a3","quote":"Dit besluit treedt in werking op 1 maart 2021."},{"id":"e6","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-daccf0cb7e2657db9916762f","quote":"(1)<BWG 2024-06-06/35, art. 26, 002; Inwerkingtreding : 28-11-2024>"}],"actor":{"text":"Whoever carries out works on the public road in the Walloon Region.","evidenceIds":["e4"]},"action":{"text":"Equip the vehicles with the lights.","evidenceIds":["e2"]},"conditions":[{"text":"\"Vehicle\" means the signalling, advance-signalling or works vehicle.","evidenceIds":["e1"]}],"exceptions":[{"text":"Under art. 68, § 1, the lights are not mandatory on the vehicle where a light-arrow device or LED screen is used.","evidenceIds":["e3"]}],"timing":[{"text":"The decree has applied since 1 March 2021; the current wording of this article since 28 November 2024.","evidenceIds":["e5","e6"]}],"quantities":[{"text":"At least two lights, visible over 360°.","evidenceIds":["e2"]}],"limitations":["Read on the archived Dutch Justel consolidation (text updated to 18 November 2024). The French version is not archived: on 24 December 2026 Justel answered the request for it with a CAPTCHA page, which was not bypassed; it is listed for download through the hosted acquisition. The Dutch text has visible drafting and translation slips elsewhere (arts. 9 and 68, § 2), so compare the French text before relying on the wording.","The decree refers to signs of the 1975 Road Code, which the Walloon decree of 17 July 2025 repeals from 1 June 2027 (regulatory register). How those references read from that date was not researched.","The article was amended by the Walloon government decree of 6 June 2024, in force 28 November 2024 according to the Justel note; that decree is not archived and the earlier wording was not compared.","The authorisation of the 2007 decree, art. 10, § 2, may add signs or adapt the speed limit; it was not possible to read any individual authorisation or municipal rule.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"legalValidity":{"entryIntoForce":{"status":"KNOWN","value":"2021-03-01","evidenceIds":["e5"]},"applicationFrom":{"status":"KNOWN","value":"2024-11-28","evidenceIds":["e6"],"note":"Date of the current wording of the article according to the Justel amendment note."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; amendments after the archived version were not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"DEPENDS_ON","target":"lk-b1778c04-481f-49fe-b21e-37a4181deeff","evidenceIds":["e2"],"note":"Category 6 is defined in art. 18, 6°."}]}
```

## lk-f17ce4bb-3728-49f7-baf6-5e18e6587103

- inputSha256: `d42e6c1bac97020ed84b68cacc4e08e6babeb0d8000f57ff61abbaf8fa1fefc7`
- dependencyDigests: `{"lk-c7864451-2bf3-4b7c-914e-c27394cdc26d": "365f8468d9a6d1e9a13743f5dba6f43ff44a743232706ab73d7661e4190f21a5", "lk-f2d574c6-35f9-462d-9f56-69c7c93e64c9": "451bc95d9ae58c63576ceec2d4cf0adb25dda11a8f13dfc1b3fadd58d8c37247"}`
- passages: walloon-worksite-signalling-decree-2020/p-79c91353db83aceb316b4a61 (context), walloon-worksite-signalling-decree-2020/p-eacd28d115750989af3d293a (cited), walloon-worksite-signalling-decree-2020/p-843974ca46ad11f5a2b31159 (context), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-50bf46de0b08edf3b68131b9 (context), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-c5c5255fe54fb54356153af5 (cited), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-6503517099f8168cf958f953 (context), walloon-worksite-signalling-decree-2020/p-f70259084ced33af36e87607 (context), walloon-worksite-signalling-decree-2020/p-70e9d5bce4b787b270be14a3 (cited), walloon-worksite-signalling-decree-2020/p-dd0a394e64a459594b089656 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f17ce4bb-3728-49f7-baf6-5e18e6587103","kind":"obligation","title":"Walloon government decree of 16 December 2020 on signalling works, art. 36, last two paragraphs: at category 2 works that strongly hinder traffic, a C1 sign on the far barrier closes a one-way lane to oncoming traffic, and a C3 sign on both end barriers marks a carriageway closed in both directions, each with a lamp above it and its lower edge at least 1.50 m above the ground","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-eacd28d115750989af3d293a","quote":"Aan het begin van werken van tweede categorie die het verkeer ernstig hinderen,"},{"id":"e2","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-eacd28d115750989af3d293a","quote":"wordt boven het hek, geplaatst aan het tegenovergestelde uiteinde van het werk en dat het verkeer op dit gedeelte van de rijbaan verhindert, in het midden een verkeersbord C1 aangebracht, waarvan de onderrand zich op ten minste 1,50 m boven de grond bevindt. Een lamp wordt boven dit verkeersbord geplaatst."},{"id":"e3","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-eacd28d115750989af3d293a","quote":"Indien op het gedeelte van de rijbaan dat nog toegankelijk is voor het verkeer, dat verkeer slechts toegelaten wordt in één richting,"},{"id":"e4","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-eacd28d115750989af3d293a","quote":"Indien de inplanting van het werk zo is dat het verkeer op de rijbaan in de twee richtingen verboden is, wordt boven het hek, geplaatst aan elk van de uiteinden van het werk, in het midden een verkeersbord C3 aangebracht, eventueel aangevuld met een onderbord \"uitgezonderd plaatselijk verkeer\"; de onderrand van dit verkeersbord bevindt zich op ten minste 1,50 m boven de grond. Een lamp wordt boven het verkeersbord geplaatst."},{"id":"e5","sourceId":"walloon-road-supervision-signalling-decree-2007-12-19-fr","passageId":"p-c5c5255fe54fb54356153af5","quote":"La signalisation des chantiers établis sur la voie publique incombe à celui qui exécute les travaux."},{"id":"e6","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-70e9d5bce4b787b270be14a3","quote":"Dit besluit treedt in werking op 1 maart 2021."}],"actor":{"text":"Whoever carries out works on the public road in the Walloon Region.","evidenceIds":["e5"]},"action":{"text":"Place the C1 or C3 sign in the middle above the barrier, with a lamp above it.","evidenceIds":["e1","e2","e4"]},"conditions":[{"text":"C1 on the barrier at the opposite end, where the open part of the carriageway is one-way.","evidenceIds":["e3","e2"]},{"text":"C3 on the barrier at each end, where traffic is forbidden in both directions; a plate \"uitgezonderd plaatselijk verkeer\" may be added.","evidenceIds":["e4"]}],"timing":[{"text":"In force since 1 March 2021.","evidenceIds":["e6"]}],"quantities":[{"text":"Lower edge at least 1.50 m above the ground.","evidenceIds":["e2","e4"]}],"limitations":["C1 and C3 are prohibition signs, so the signalling authorisation of art. 10, § 2, of the 2007 decree applies.","Read on the archived Dutch Justel consolidation (text updated to 18 November 2024). The French version is not archived: on 24 December 2026 Justel answered the request for it with a CAPTCHA page, which was not bypassed; it is listed for download through the hosted acquisition. The Dutch text has visible drafting and translation slips elsewhere (arts. 9 and 68, § 2), so compare the French text before relying on the wording.","The decree refers to signs of the 1975 Road Code, which the Walloon decree of 17 July 2025 repeals from 1 June 2027 (regulatory register). How those references read from that date was not researched.","The authorisation of the 2007 decree, art. 10, § 2, may add signs or adapt the speed limit; it was not possible to read any individual authorisation or municipal rule.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"legalValidity":{"entryIntoForce":{"status":"KNOWN","value":"2021-03-01","evidenceIds":["e6"]},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; amendments after the archived version were not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"DEPENDS_ON","target":"lk-c7864451-2bf3-4b7c-914e-c27394cdc26d","evidenceIds":["e2","e4"],"note":"Prohibition signs need the authorisation."},{"type":"DEPENDS_ON","target":"lk-f2d574c6-35f9-462d-9f56-69c7c93e64c9","evidenceIds":["e1"],"note":"Category 2 is defined in art. 18."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### walloon-worksite-signalling-decree-2020 p-0b5add49cf7bc46a71e797bd (context by lk-ad1b4ac6-c5e6-4481-94ce-0dfa0057dc64)

```text
Art. 4. De signalisatie van de werken moet aangebracht worden met de meeste zorg en moet tijdens de volledige duur van de werken zuiver en instandgehouden worden zodanig dat zij voor de weggebruikers identificeerbaar en leesbaar blijft.
De verkeerstekens kunnen niet worden afgebroken of beschadigd.
Een dagelijkse controle van de toestand en de plaatsing van de signalisatie wordt uitgevoerd, alsook na elke meteorologische episode die de signalisatie kan verstoren of beschadigen (storm, onweersbuien, sneeuw, ...).
```

### walloon-worksite-signalling-decree-2020 p-cea5c47c8dd002e6772deb4d (cited by lk-ad1b4ac6-c5e6-4481-94ce-0dfa0057dc64)

```text
Art. 5. § 1. Het referentiepunt (0 m) voor de plaatsing van de in deze volgorde voorziene signalisatie bevindt zich aan het begin van de omleiding, vermindering of verwijdering van rijstroken als er een is of op het niveau van het begin van de fysieke werken.
§ 2. Onverminderd artikel 19, mogen de verkeersborden links herhaald worden.
```

### walloon-worksite-signalling-decree-2020 p-696b5e99c71a70edc6f60d37 (context by lk-ad1b4ac6-c5e6-4481-94ce-0dfa0057dc64)

```text
Art. 6. § 1. Het omleidingsbord wordt aan het begin van de omleidingsweg geplaatst, evenals langs de hele omleiding bij richtingsveranderingen, op alle belangrijke of dubbelzinnige kruispunten en minstens om de 5 km.
Er moeten omleidingsborden worden aangebracht tot de terugkeer naar de normale weg of op een punt waar de bestaande borden de bestemmingen aangeven die op de tijdelijke borden zijn aangegeven. In dit geval is het raadzaam om een signaal te plaatsen dat het einde van de omleiding aangeeft.
§ 2. Afhankelijk van de locatie en configuratie van de werken kan het nodig zijn om het voetgangers- en eventueel fietsverkeer te begeleiden of zelfs lokaal om te leiden.
De reorganisatie van het voetgangers- en fietsverkeer moet zorgvuldig worden voorbereid:
1° om het gebruikscomfort te garanderen;
2° om de lengte van het omleidingstraject tot een minimum te beperken;
3° om het aan te passen aan gehandicapten of slechtzienden;
4° om de weg veilig te maken voor verkeer en beweging op de werken.
```

### walloon-road-supervision-signalling-decree-2007-12-19-fr p-50bf46de0b08edf3b68131b9 (context by lk-ad1b4ac6-c5e6-4481-94ce-0dfa0057dc64, lk-b1778c04-481f-49fe-b21e-37a4181deeff, lk-bcb748ca-095f-4cfe-90a4-9b7c7db7e53f, lk-c4efcc90-a5b4-4629-b5aa-31cb8244a5cb, lk-c5fda31b-2719-4cd2-a402-5d1e183d9747, lk-cce3588c-8112-44a4-89a6-b61498848d3d, lk-d650ee7d-6b36-40fd-b6b9-1d210e7ff3ee, lk-d6b9f9f3-7da5-4f63-b4fc-bd278929a860, lk-dafb1fd5-7eda-4f91-abaa-4e54a2069538, lk-f17ce4bb-3728-49f7-baf6-5e18e6587103)

```text
Art. 9. [1 Le placement des signaux routiers qui imposent une obligation ou qui marquent une interdiction incombe à l'autorité qui a pris la mesure. Toute autre signalisation incombe à l'autorité qui a la gestion de la voirie.
Par dérogation à l'alinéa 1er, le placement des signaux routiers formalisant les règlements complémentaires arrêtés en vertu de l'article 2, 2° et 3°, et de l'article 5, alinéa 3, incombe à l'autorité qui a la gestion de la voirie.]1
----------
(1)<Inséré par DRW 2018-07-17/04, art. 89, 004; En vigueur : 01-01-2019>
CHAPITRE VI. [1 - La signalisation des obstacles et des chantiers]1
----------
(1)<Inséré par DRW 2018-07-17/04, art. 89, 004; En vigueur : 01-01-2019>
```

### walloon-road-supervision-signalling-decree-2007-12-19-fr p-c5c5255fe54fb54356153af5 (cited by lk-ad1b4ac6-c5e6-4481-94ce-0dfa0057dc64, lk-b1778c04-481f-49fe-b21e-37a4181deeff, lk-bcb748ca-095f-4cfe-90a4-9b7c7db7e53f, lk-c4efcc90-a5b4-4629-b5aa-31cb8244a5cb, lk-c5fda31b-2719-4cd2-a402-5d1e183d9747, lk-cce3588c-8112-44a4-89a6-b61498848d3d, lk-d650ee7d-6b36-40fd-b6b9-1d210e7ff3ee, lk-d6b9f9f3-7da5-4f63-b4fc-bd278929a860, lk-dafb1fd5-7eda-4f91-abaa-4e54a2069538, lk-f17ce4bb-3728-49f7-baf6-5e18e6587103)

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

### walloon-road-supervision-signalling-decree-2007-12-19-fr p-6503517099f8168cf958f953 (context by lk-ad1b4ac6-c5e6-4481-94ce-0dfa0057dc64, lk-b1778c04-481f-49fe-b21e-37a4181deeff, lk-bcb748ca-095f-4cfe-90a4-9b7c7db7e53f, lk-c4efcc90-a5b4-4629-b5aa-31cb8244a5cb, lk-c5fda31b-2719-4cd2-a402-5d1e183d9747, lk-cce3588c-8112-44a4-89a6-b61498848d3d, lk-d650ee7d-6b36-40fd-b6b9-1d210e7ff3ee, lk-d6b9f9f3-7da5-4f63-b4fc-bd278929a860, lk-dafb1fd5-7eda-4f91-abaa-4e54a2069538, lk-f17ce4bb-3728-49f7-baf6-5e18e6587103)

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

### walloon-worksite-signalling-decree-2020 p-f70259084ced33af36e87607 (context by lk-ad1b4ac6-c5e6-4481-94ce-0dfa0057dc64, lk-b1778c04-481f-49fe-b21e-37a4181deeff, lk-bcb748ca-095f-4cfe-90a4-9b7c7db7e53f, lk-c4efcc90-a5b4-4629-b5aa-31cb8244a5cb, lk-c5fda31b-2719-4cd2-a402-5d1e183d9747, lk-cce3588c-8112-44a4-89a6-b61498848d3d, lk-d650ee7d-6b36-40fd-b6b9-1d210e7ff3ee, lk-d6b9f9f3-7da5-4f63-b4fc-bd278929a860, lk-dafb1fd5-7eda-4f91-abaa-4e54a2069538, lk-f17ce4bb-3728-49f7-baf6-5e18e6587103)

```text
Art. 72. Het ministerieel besluit van 7 mei 1999 betreffende het signaleren van werken en verkeersbelemmeringen op de openbare weg wordt opgeheven.
```

### walloon-worksite-signalling-decree-2020 p-70e9d5bce4b787b270be14a3 (cited by lk-ad1b4ac6-c5e6-4481-94ce-0dfa0057dc64, lk-b1778c04-481f-49fe-b21e-37a4181deeff, lk-bcb748ca-095f-4cfe-90a4-9b7c7db7e53f, lk-c4efcc90-a5b4-4629-b5aa-31cb8244a5cb, lk-c5fda31b-2719-4cd2-a402-5d1e183d9747, lk-cce3588c-8112-44a4-89a6-b61498848d3d, lk-d650ee7d-6b36-40fd-b6b9-1d210e7ff3ee, lk-d6b9f9f3-7da5-4f63-b4fc-bd278929a860, lk-dafb1fd5-7eda-4f91-abaa-4e54a2069538, lk-f17ce4bb-3728-49f7-baf6-5e18e6587103)

```text
Art. 73. Dit besluit treedt in werking op 1 maart 2021.
Bij wijze van overgangsmaatregel kunnen voor de toelatingen die overeenkomstig artikel 78.1.1. van de Wegcode of artikel 10, § 2, van het decreet van 19 december 2007 zijn afgeleverd vóór de inwerkingtreding van dit besluit, de signalisatie van werken, met uitzondering van werken van 1e categorie, worden geplaatst overeenkomstig het ministerieel besluit van 7 mei 1999 betreffende het signaleren van werken en verkeersbelemmeringen op de openbare weg.
```

### walloon-worksite-signalling-decree-2020 p-dd0a394e64a459594b089656 (context by lk-ad1b4ac6-c5e6-4481-94ce-0dfa0057dc64, lk-b1778c04-481f-49fe-b21e-37a4181deeff, lk-bcb748ca-095f-4cfe-90a4-9b7c7db7e53f, lk-c4efcc90-a5b4-4629-b5aa-31cb8244a5cb, lk-c5fda31b-2719-4cd2-a402-5d1e183d9747, lk-cce3588c-8112-44a4-89a6-b61498848d3d, lk-d650ee7d-6b36-40fd-b6b9-1d210e7ff3ee, lk-d6b9f9f3-7da5-4f63-b4fc-bd278929a860, lk-dafb1fd5-7eda-4f91-abaa-4e54a2069538, lk-f17ce4bb-3728-49f7-baf6-5e18e6587103)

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

### walloon-worksite-signalling-decree-2020 p-5b94bf4e632a26f97d805e3e (context by lk-b1778c04-481f-49fe-b21e-37a4181deeff)

```text
Art. 17. Er wordt rekening gehouden met de maximum toegelaten snelheid om de categorie van het werk vast te stellen. Wanneer op een openbare weg verschillende snelheidsbeperkingen opgelegd zijn, wordt met de maximum hoogste toegelaten snelheid rekening gehouden om de categorie van het werk vast te stellen.
```

### walloon-worksite-signalling-decree-2020 p-c539a44171a080966995fcc4 (cited by lk-b1778c04-481f-49fe-b21e-37a4181deeff)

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

### walloon-worksite-signalling-decree-2020 p-87fc31bd42327643e7953d71 (context by lk-b1778c04-481f-49fe-b21e-37a4181deeff)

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

### walloon-worksite-signalling-decree-2020 p-c696257c0b650bf5f79dc836 (context by lk-bcb748ca-095f-4cfe-90a4-9b7c7db7e53f, lk-d6b9f9f3-7da5-4f63-b4fc-bd278929a860)

```text
Art. 71.De containers en de verkeersbelemmeringen die worden geplaatst op de openbare weg moeten op de voor- en achterkanten voorzien zijn van afwisselende rode en witte strepen van ten minste 0,10 m breed die met de verticale as [1 ...]1 een hoek van ongeveer 45° vormen.
Indien de container of de verkeersbelemmering niet toelaat een oppervlakte van ten minste 1,00 m2 van strepen te voorzien, of indien deze strepen minder dan 0,50 m hoog zijn, wordt een bord voorzien van dezelfde afwisselende strepen, met een hoogte van ten minste 0,50 m en een breedte die ongeveer gelijk is aan die van de container, aan de zogenaamde container of verkeersbelemmering vastgemaakt.
De retroreflectie van die strepen moet tenminste voldoen aan de klasse RA1 van de norm NBN EN 12899-1 of gelijkwaardig.
Een verkeersbord D1 met een diameter van ten minste 0,70 m, waarvan de pijl onder een hoek van ongeveer 45° naar beneden gericht is, wordt aangebracht aan de kant waar het verkeer toegelaten is. Boven dit verkeersbord D1 wordt een lamp geplaatst.
De container wordt zodanig geplaatst dat het verkeer slechts aan één zijde mogelijk is.
```

### walloon-worksite-signalling-decree-2020 p-2b557b142f8cfaa1ada797d5 (cited by lk-bcb748ca-095f-4cfe-90a4-9b7c7db7e53f)

```text
Artikel 45 is van toepassing wanneer de container zo geplaatst is dat de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen genoodzaakt zijn de rijbaan te volgen.
Een opschrift of een bord waarop in het geel, op een zwarte achtergrond, de naam staat van de verantwoordelijke voor de signalisatie en diens telefoonnummer, wordt aangebracht op één van de zijkanten van de container.
De bepalingen van de leden 1 tot 3 zijn niet van toepassing op de containers die op een parking geplaatst zijn die niet aan de rijbaan grenst en op de plaatsen waar ze het verkeer noch van de bestuurders noch van de voetgangers hinderen.
Als het niet meer mogelijk is om tot een afstand van ca. 200 m duidelijk te zien, worden containers en verkeersbelemmeringen met lampen aangegeven.
----------
(1)<BWG 2024-06-06/35, art. 31, 002; Inwerkingtreding : 28-11-2024>
HOOFDSTUK XX. - Slotbepalingen
```

### walloon-worksite-signalling-decree-2020 p-2cb2801a44ab8afd1a4b68f3 (context by lk-c4efcc90-a5b4-4629-b5aa-31cb8244a5cb)

```text
Art. 61. De signalisatie bedoeld in de hoofdstukken 10 en 12 is van toepassing voor werken van 5e categorie overdag alleen op openbare wegen waar de maximum toegelaten snelheid lager is dan of gelijk aan 50 km/u, die ingeplant zijn buiten de rijbaan maar die een gevaar betekenen voor de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen. Evenwel is geen verlichting vereist.
```

### walloon-worksite-signalling-decree-2020 p-022497280784214a7ce887e2 (cited by lk-c4efcc90-a5b4-4629-b5aa-31cb8244a5cb)

```text
Art. 62. Wanneer het tijdens de dag niet meer mogelijk is duidelijk te zien tot op een afstand van ongeveer 200 m wordt het werk gestaakt en het normale verkeer hersteld.
Indien om een of andere reden het normaal verkeer niet kan worden hersteld, blijft de signalisatie van de werken van 5e categorie overdag alleen op openbare wegen waar de maximum toegelaten snelheid lager is dan of gelijk aan 50 km/u, staan en worden de signalisatie van de geleiding en de zijdelingse signalisatie aangevuld met lampen.
Het verkeersbord F47 en het bord waarop in het geel, op een zwarte achtergrond, de naam staat van de verantwoordelijke voor de signalisatie en diens telefoonnummer, worden geplaatst overeenkomstig de voorschriften voor elke categorie van werken.
HOOFDSTUK XVII. - Werken van 5e categorie `s nachts
```

### walloon-worksite-signalling-decree-2020 p-99009c30182b2f351087203d (context by lk-c4efcc90-a5b4-4629-b5aa-31cb8244a5cb, lk-dafb1fd5-7eda-4f91-abaa-4e54a2069538)

```text
Art. 63.De signalisatie zoals voorzien in de hoofdstukken 13 tot 16 is van toepassing op werken van 5e categorie 's nachts.
Daarnaast is de signalisatie die voor en aan het begin van het werk is opgesteld, voorzien van lampen.
[1 In de zone van de nadering van de werken zijn de geleidebakens maximum 5 m van elkaar verwijderd . Eén baken op drie is uitgerust met een licht van het type L8L of L8M, C1 geel volgens NBN EN 12352 of gelijkwaardig. Deze lichten knipperen achter elkaar]1.
----------
(1)<BWG 2024-06-06/35, art. 25, 002; Inwerkingtreding : 28-11-2024>
HOOFDSTUK XVIII. - Werken van 6e categorie
Afdeling 1. - Algemene bepalingen
```

### walloon-worksite-signalling-decree-2020 p-d27fe2d53e57eb810eafce51 (context by lk-c5fda31b-2719-4cd2-a402-5d1e183d9747)

```text
Art. 54. Het verkeersbord F47 wordt geplaatst op ongeveer 25 m voorbij het einde van het werk van 4e categorie, waarbij de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen het trottoir of fietspad moeten verlaten, zonder op de rijbaan te komen of voorbij het laatste afbakeningsmiddel.
Het bord waarop in het geel, op een zwarte achtergrond, de naam staat van de verantwoordelijke voor de signalisatie en diens telefoonnummer, wordt maximum 30 m na afloop van het werk geplaatst. De letters en cijfers op dit bord hebben een hoogte van ten minste 0,06 m.
HOOFDSTUK XI. - Werk van 4e categorie waarbij de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen het trottoir of fietspad niet moeten verlaten
```

### walloon-worksite-signalling-decree-2020 p-a812a70fd0faa8079d4e9214 (cited by lk-c5fda31b-2719-4cd2-a402-5d1e183d9747)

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

### walloon-worksite-signalling-decree-2020 p-cdb27db8cec0f6878d3eefdc (context by lk-c5fda31b-2719-4cd2-a402-5d1e183d9747)

```text
Art. 56. De werken van 4e categorie die uitgevoerd worden op de bermen die de voetgangers moeten volgen tengevolge van het ontbreken van trottoirs of fietspaden worden afgebakend hetzij met een inrichting bedoeld in bijlage 4, hetzij met een van de middelen van type II bedoeld in bijlage 2, hetzij met een beschermnet en op gepaste manier verlicht.
Er moet een gang van ten minste 1,00 m breed beschikbaar blijven voor de voetgangers.
HOOFDSTUK XIII. - Werken van 5e categorie overdag alleen op de autosnelwegen en op andere openbare wegen waar de maximum toegelaten snelheid hoger is dan 90 km/u, waarbij het verkeer sterk wordt gehinderd
```

### walloon-worksite-signalling-decree-2020 p-a0a1e0d209b0e48c2e905a1e (context by lk-cce3588c-8112-44a4-89a6-b61498848d3d)

```text
Art. 14. Mobiele inrichtingen bestemd om botsingen te absorberen, al dan niet op een voertuig bevestigd, mogen gebruikt worden. Op autosnelwegen en openbare wegen waar de maximaal toegestane snelheid 90 km/u of meer bedraagt, moeten deze mobiele schokdempers voldoen aan de "Speed Class 100" (Snelheidsklasse 100) volgens de specificatie CEN/TS 16786 (tabel 5) of gelijkwaardig.
Dit voertuig mag geen bouwmateriaal of voorwerpen bevatten die bij een botsing kunnen worden weggeslingerd.
```

### walloon-worksite-signalling-decree-2020 p-f94ad33ae0bd7db4e667186b (cited by lk-cce3588c-8112-44a4-89a6-b61498848d3d)

```text
Art. 15.Wanneer verkeersregelingslichten op de rijweg worden geplaatst om voor afwisselend verkeer te zorgen, moeten deze lichten zijn voorzien van een inrichting waarmee de gebruikers de resterende duur van [1 de huidige "stopfase"]1 kunnen kennen.
----------
(1)<BWG 2024-06-06/35, art. 7, 002; Inwerkingtreding : 28-11-2024>
```

### walloon-worksite-signalling-decree-2020 p-c4ff1ae4e90685dbc9582a6e (context by lk-cce3588c-8112-44a4-89a6-b61498848d3d)

```text
Art. 16.§ 1.[1 ...]1
§ 2. Op werken met een lengte van meer dan 2 km wordt een bord met de resterende lengte van de overblijvende werken, type IL als bedoeld in bijlage 1, in de volgende volgorde langs de werken geplaatst:
1° Voor werken tussen 2 en 6 km lang, ongeveer 200 m na het begin van het werk, tussen de helft en driekwart van de lengte van het werk, 1 km van het einde van het werk en dicht bij de signalisatie van het einde van het werk;
2° Voor werken langer dan 6 km, ongeveer 200 m na het begin van het werk, de helft van de lengte van het werk, driekwart van de lengte van het werk, 1 km van het einde van het werk en in de buurt van de signalisatie van het einde van het werk.
----------
(1)<BWG 2024-06-06/35, art. 8, 002; Inwerkingtreding : 28-11-2024>
```

### walloon-worksite-signalling-decree-2020 p-e9ef99be37047537ec613503 (context by lk-d650ee7d-6b36-40fd-b6b9-1d210e7ff3ee)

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

### walloon-worksite-signalling-decree-2020 p-b8da5281d96a95417861c90b (cited by lk-d650ee7d-6b36-40fd-b6b9-1d210e7ff3ee)

```text
Art. 46. Het verkeersbord F47 en de verkeersborden die het einde van een verbod aanduiden, worden geplaatst op maximum 25 m voorbij het einde van werken van 3e categorie die het verkeer sterk hinderen of voorbij het laatste afbakeningsmiddel.
Het bord waarop in het geel, op een zwarte achtergrond, de naam staat van de verantwoordelijke voor de signalisatie en diens telefoonnummer, wordt maximum 50 m na afloop van het werk geplaatst. De letters en cijfers op dit bord hebben een hoogte van ten minste 0,06 m.
HOOFDSTUK IX. - Werken van 3e categorie die het verkeer weinig hinderen
Afdeling 1. - Signalisatie vóór de werken
```

### walloon-worksite-signalling-decree-2020 p-af6ce3c4393e6c9fa9ab3f11 (context by lk-d650ee7d-6b36-40fd-b6b9-1d210e7ff3ee)

```text
Art. 47.Het verkeersbord A31 wordt geplaatst op 150 m aan het begin van werken van 3e categorie die het verkeer weinig hinderen.
Deze afstand mag aangepast worden aan de plaatsgesteldheid. In dat geval wordt dit verkeersbord aangevuld met een afstandsonderbord.
Verkeersborden van het model F79 tot F85 mogen gebruikt worden.
[1 Een onderbord kan aangeven op welke uren en dagen de snelheidslimiet van 30 km/u geldt]1.
De kaderinrichting van type I bedoeld in bijlage 3 mag worden geplaatst. In dit geval, worden de verkeersborden A31 en C43 opgenomen in deze inrichting.
----------
(1)<BWG 2024-06-06/35, art. 20, 002; Inwerkingtreding : 28-11-2024>
Afdeling 2. - Signalisatie aan het begin van het werk
```

### walloon-worksite-signalling-decree-2020 p-e9b94ad34ddb4c3a52767d5e (context by lk-d650ee7d-6b36-40fd-b6b9-1d210e7ff3ee)

```text
Art. 49. De in artikel 45 bedoelde zijdelingse signalisatie is van toepassing op de werken van 3e categorie die het verkeer weinig hinderen.
Afdeling 4. - Signalisatie van het einde van het werk
```

### walloon-worksite-signalling-decree-2020 p-0369eace5c5d6223d7b7cccd (cited by lk-d650ee7d-6b36-40fd-b6b9-1d210e7ff3ee)

```text
Art. 50. De in artikel 46 bedoelde signalisatie van het einde van het werk is van toepassing op de werken van de 3e categorie die het verkeer weinig hinderen.
HOOFDSTUK X. - Werk van 4e categorie waarbij de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen het trottoir of fietspad moeten verlaten, zonder op de rijbaan te komen
Afdeling 1. - Signalisatie vóór de werken
```

### walloon-worksite-signalling-decree-2020 p-be8dd1174233b80ad0bd0a5a (context by lk-d650ee7d-6b36-40fd-b6b9-1d210e7ff3ee)

```text
Art. 51. Een verkeersbord A31 aangevuld met een afstandsonderbord wordt geplaatst op 50 m vóór het begin van de werken van 4e categorie waarbij de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen het trottoir of fietspad moeten verlaten, zonder op de rijbaan te komen
Afdeling 2. - Signalisatie aan het begin van het werk
```

### walloon-worksite-signalling-decree-2020 p-061b8a5dd8cc7c107e90a36c (context by lk-d6b9f9f3-7da5-4f63-b4fc-bd278929a860, lk-dafb1fd5-7eda-4f91-abaa-4e54a2069538)

```text
Art. 69.Voertuigen van de 6e categorie die worden gebruikt voor de signalisatie van werken van 6e categorie uitgevoerd buiten de rijbaan en op minder dan 0,50 m van de rand ervan, moeten zijn uitgerust overeenkomstig de bepalingen van artikel 68, afhankelijk van de toegestane maximumsnelheid.
Het in artikel 68, § 2 bedoelde voorsignalisatievoertuig, waarin de in bijlage 3 bedoelde kaderinrichting van het type II is opgenomen, is echter niet vereist. In dit geval mag het signalisatievoertuig niet zijn uitgerust met een verkeersbord C43 dat de snelheid beperkt tot 90 km/h.
----------
(1) niet in nederlandse versieHOOFDSTUK XIX. [1 Signalisatie van containers en verkeersbelemmeringen geplaatst op de openbare weg ]1
----------
(1)<BWG 2024-06-06/35, art. 30, 002; Inwerkingtreding : 28-11-2024>
```

### walloon-worksite-signalling-decree-2020 p-fb559d5a094a2c6e4a2ae9eb (cited by lk-d6b9f9f3-7da5-4f63-b4fc-bd278929a860)

```text
Art. 70. Containers en verkeersbelemmeringen die op de openbare weg zijn geplaatst, worden aangebracht overeenkomstig de toepasselijke werksignalisatie van de 1e tot en met de 5e categorie.
```

### walloon-worksite-signalling-decree-2020 p-daccf0cb7e2657db9916762f (cited by lk-dafb1fd5-7eda-4f91-abaa-4e54a2069538)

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

### walloon-worksite-signalling-decree-2020 p-b52cb08bcdf0820be2ab5fc9 (context by lk-dafb1fd5-7eda-4f91-abaa-4e54a2069538)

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

### walloon-worksite-signalling-decree-2020 p-948ba31ead883ce38531bb42 (context by lk-dafb1fd5-7eda-4f91-abaa-4e54a2069538)

```text
Art. 67. De op een werk van 6e categorie aanwezige deelnemers in de werk-, signalisatie- en voorsignalisatievoertuigen zijn uitgerust met een toestel dat hen in staat stelt mondeling en gelijktijdig met elkaar te communiceren.
Afdeling 2. - Werken van 6e categorie uitgevoerd geheel of gedeeltelijk op de rijbaan of op het fietspad en op minder dan 0,50 m van de rand ervan.
```

### walloon-worksite-signalling-decree-2020 p-825b96195398292e33b87c4b (cited by lk-dafb1fd5-7eda-4f91-abaa-4e54a2069538)

```text
Art. 68.§ 1. Tijdens de werken van 6e categorie uitgevoerd geheel of gedeeltelijk op de rijbaan of op het fietspad en op minder dan 0,50 m van de rand ervan, op openbare wegen waarop de maximum toegelaten snelheid lager is dan of gelijk aan 90 km per uur, wordt het voertuig gebruikt bij de werken op de voor- en achterkant voorzien van afwisselend rode en witte strepen van ten minste 0,10 m breed, die met de verticale as van het voertuig een hoek van ongeveer 45° vormen.
De retroreflectie van die strepen moet tenminste voldoen aan de klasse RA1 van de norm NBN EN 12899-1 of gelijkwaardig.
Indien de structuur van dit voertuig niet toelaat een oppervlakte van ten minste 1,00 m2 van strepen te voorzien, of indien deze strepen minder dan 0,50 m hoog zijn, wordt een bord voorzien van dezelfde afwisselende strepen, met een hoogte van ten minste 0,50 m en een breedte die ongeveer gelijk is aan die van het voertuig, aan dat voertuig vastgemaakt.
Het signalisatievoertuig uitgerust met de lichten bedoeld in artikel 64 is eveneens uitgerust met een verkeersbord A31 gericht naar het betrokken verkeer. De zijde van dit verkeersbord mag niet minder zijn dan 0,70 m en zijn onderrand mag zich, in de mate van het mogelijke, niet op minder dan 1,50 m boven de grond bevinden.
Het signalisatievoertuig moet zijn uitgerust met een FLR-inrichting van het type III als bedoeld in bijlage 3, voorzien van het verkeersbord A31. Een LED-scherm conform NBN EN 12966 of gelijkwaardig mag worden gebruikt, de bepalingen van artikel 8, § 1, van dit besluit en die van artikel 65.3 van de Wegcode zijn van toepassing.
Deze FLR-inrichting mag worden vervangen door een op het voertuig zelf gemonteerde FLR-inrichting van type IV als bedoeld in bijlage 3. In dat geval mag het signaal A31 op het voertuig worden verkleind tot 0,40 m. Een LED-scherm conform NBN EN 12966 of gelijkwaardig mag worden gebruikt, de bepalingen van artikel 8, § 1, van dit besluit en die van artikel 65.3 van de Wegcode zijn van toepassing.
Op openbare wegen waar de toegestane maximumsnelheid lager is dan of gelijk aan 50 km/u, mag deze FLR-inrichting worden vervangen door een verkeersbord D1 met een minimumdiameter van 0,40 m, waarvan de pijl onder een hoek van 45° naar de grond is gericht en de verplichte richting aangeeft. In dit geval kan op het voertuig het signaal A31 worden verkleind tot 0,40 m.
Indien een FLR-inrichting of een LED-scherm wordt gebruikt, zijn de in artikel 64 bedoelde oranjegele knipperlichten op het voertuig niet verplicht.
[1 Op de openbare wegen waar de toegestane maximumsnelheid minder dan of gelijk is aan 50 km/u, mag het signalisatievoertuig worden vervangen door een inrichting als bedoeld in bijlage 4.]1
§ 2. Tijdens de werken van 6e categorie uitgevoerd geheel of gedeeltelijk op de rijbaan of op het fietspad en op minder dan 0,50 m van de rand ervan, op openbare wegen waarop de maximum toegelaten snelheid lager is dan of gelijk aan 90 km per uur, wordt het voertuig gebruikt bij de werken op de voor- en achterkant voorzien van afwisselend rode en witte strepen van ten minste 0,10 m breed, die met de verticale as van het voertuig een hoek van ongeveer 45° vormen.
[1 De retroreflectie van die strepen moet tenminste voldoen aan de klasse RA1 van de norm NBN EN 12899-1 of gelijkwaardig. Vanaf 1 januari 2026 moet de retroreflectie van die strepen tenminste voldoen aan de klasse RA2 van de norm NBN EN 12899-1 of gelijkwaardig]1.
Indien de structuur van dit voertuig niet toelaat een oppervlakte van ten minste 1,00 m2 van strepen te voorzien, of indien deze strepen minder dan 0,50 m hoog zijn, wordt een bord voorzien van dezelfde afwisselende strepen, met een hoogte van ten minste 0,50 m en een breedte die ongeveer gelijk is aan die van het voertuig, aan dat voertuig vastgemaakt.
Het signalisatievoertuig dat is uitgerust met de in artikel 64 bedoelde lichten, moet tevens zijn uitgerust met een FLR-inrichting van het type III als bedoeld in bijlage 3, dat is uitgerust met het verkeersbord A31. Een verkeersbord C43 dat de snelheid beperkt tot 90 km/u, alsmede een lengteonderbord, moeten op de FLR-inrichting worden geplaatst. De aangegeven lengte moet overeenkomen met de lengte van het werk met een minimum van 200 m. De signalen van de FLR-inrichting kunnen worden aangegeven op een variabel informatiepaneel (VMS). In dat geval moet een LED-display volgens NBN EN 12966 of gelijkwaardig worden gebruikt. De bepalingen van artikel 8, § 1, en die van artikel 65.3 van de Wegcode zijn van toepassing. Op dit voertuig is een mobiele schokdemper geïnstalleerd die voldoet aan de bepalingen van artikel 14.
Dit signalisatievoertuig moet op een afstand van ten minste 500 m worden aangekondigd door een voorsignalisatievoertuig dat is uitgerust met een kaderinrichting van het type II als bedoeld in bijlage 3 en waarop de verkeersborden A31, C43, aangevuld met een extra "500 m"-afstandsbord, en F79 zijn aangebracht. De bovenrand van deze inrichting bevindt zich op ten minste 4,00 m van de grond voor werken van 6e categorie.
Bij het plaatsen en verwijderen van signalisatie mogen afstanden niet in acht worden genomen.
Het voorsignalisatievoertuig wordt niet geplaatst wanneer een kruispunt met verlies van voorrang zich binnen de zone van 500 m bevindt.
----------
(1)<BWG 2024-06-06/35, art. 28, 002; Inwerkingtreding : 28-11-2024>
Afdeling 3. - Werken van 6e categorie uitgevoerd buiten de rijbaan en op minder dan 0,50 m van de rand ervan.
```

### walloon-worksite-signalling-decree-2020 p-79c91353db83aceb316b4a61 (context by lk-f17ce4bb-3728-49f7-baf6-5e18e6587103)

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

### walloon-worksite-signalling-decree-2020 p-eacd28d115750989af3d293a (cited by lk-f17ce4bb-3728-49f7-baf6-5e18e6587103)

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

### walloon-worksite-signalling-decree-2020 p-843974ca46ad11f5a2b31159 (context by lk-f17ce4bb-3728-49f7-baf6-5e18e6587103)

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

