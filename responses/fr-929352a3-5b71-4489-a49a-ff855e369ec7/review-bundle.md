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

## lk-33d30d1c-1af4-4f11-8643-afda8253d24f

- inputSha256: `de8f47c29915bc47de79313b2abdf67289880da43b2836daebfad8b16f877cb6`
- dependencyDigests: `{"lk-f2d574c6-35f9-462d-9f56-69c7c93e64c9": "451bc95d9ae58c63576ceec2d4cf0adb25dda11a8f13dfc1b3fadd58d8c37247"}`
- passages: walloon-worksite-signalling-decree-2020/p-0369eace5c5d6223d7b7cccd (context), walloon-worksite-signalling-decree-2020/p-be8dd1174233b80ad0bd0a5a (cited), walloon-worksite-signalling-decree-2020/p-0872781f185ddbad4e2107b9 (cited), walloon-worksite-signalling-decree-2020/p-9ea844d37269a374b97995ea (cited), walloon-worksite-signalling-decree-2020/p-d27fe2d53e57eb810eafce51 (context), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-50bf46de0b08edf3b68131b9 (context), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-c5c5255fe54fb54356153af5 (cited), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-6503517099f8168cf958f953 (context), walloon-worksite-signalling-decree-2020/p-f70259084ced33af36e87607 (context), walloon-worksite-signalling-decree-2020/p-70e9d5bce4b787b270be14a3 (cited), walloon-worksite-signalling-decree-2020/p-dd0a394e64a459594b089656 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-33d30d1c-1af4-4f11-8643-afda8253d24f","kind":"obligation","title":"Walloon government decree of 16 December 2020 on signalling works, arts. 51 to 53: where category 4 works make pedestrians, cyclists and moped riders leave the pavement or cycle path without entering the carriageway, an A31 sign stands at 50 m, a barrier with at least one lamp closes the full width, and a corridor as wide as the interrupted path (at least 1 m) runs along the works","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-be8dd1174233b80ad0bd0a5a","quote":"Een verkeersbord A31 aangevuld met een afstandsonderbord wordt geplaatst op 50 m vóór het begin van de werken van 4e categorie waarbij de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen het trottoir of fietspad moeten verlaten, zonder op de rijbaan te komen"},{"id":"e2","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-0872781f185ddbad4e2107b9","quote":"Een inrichting bedoeld in bijlage 4 moet aan het begin van de werken over de gehele breedte van de werken van 4e categorie worden geplaatst"},{"id":"e3","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-0872781f185ddbad4e2107b9","quote":"Op die inrichting is ten minste één lamp geplaatst."},{"id":"e4","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-9ea844d37269a374b97995ea","quote":"wordt een gang aangebracht met dezelfde breedte als het onderbroken pad."},{"id":"e5","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-9ea844d37269a374b97995ea","quote":"mag de breedte van de gang teruggebracht worden tot 1 m."},{"id":"e6","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-9ea844d37269a374b97995ea","quote":"Wanneer het niveauverschil tussen het werk en de plaats waar de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen zich bevinden meer dan 0,20 m bedraagt, wordt over de volledige lengte hetzij een voldoende stevige inrichting, hetzij een beschermnet aangebracht."},{"id":"e7","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-9ea844d37269a374b97995ea","quote":"Indien dit niveauverschil minder dan 0,20 m bedraagt, worden de verkeerskegels van type IId bedoeld in bijlage 2 gebruikt. Zij worden ten hoogste op 5 m van elkaar geplaatst."},{"id":"e8","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-9ea844d37269a374b97995ea","quote":"De zijdelingse signalisatie wordt op gepaste manier verlicht."},{"id":"e9","sourceId":"walloon-road-supervision-signalling-decree-2007-12-19-fr","passageId":"p-c5c5255fe54fb54356153af5","quote":"La signalisation des chantiers établis sur la voie publique incombe à celui qui exécute les travaux."},{"id":"e10","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-70e9d5bce4b787b270be14a3","quote":"Dit besluit treedt in werking op 1 maart 2021."}],"actor":{"text":"Whoever carries out works on the public road in the Walloon Region.","evidenceIds":["e9"]},"action":{"text":"Place the A31 sign, the barrier and the corridor.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Level difference of more than 0.20 m between the works and the path: a sufficiently rigid device or a protective net over the whole length.","evidenceIds":["e6"]},{"text":"Level difference of less than 0.20 m: cones of type IId at most 5 m apart.","evidenceIds":["e7"]},{"text":"The side signalling is suitably lit.","evidenceIds":["e8"]}],"exceptions":[{"text":"Where the layout does not allow the full width, the corridor may be reduced to 1 m.","evidenceIds":["e5"]}],"timing":[{"text":"In force since 1 March 2021.","evidenceIds":["e10"]}],"quantities":[{"text":"A31 at 50 m; corridor as wide as the interrupted path, at least 1 m; level difference 0.20 m; cones at most 5 m apart.","evidenceIds":["e1","e4","e5","e6","e7"]}],"limitations":["A level difference of exactly 0.20 m is not covered by either rule.","The end signalling is in art. 54, recorded separately.","If the users must enter the carriageway, the corridor rules of categories 2 and 3 are the ones that provide for it.","Read on the archived Dutch Justel consolidation (text updated to 18 November 2024). The French version is not archived: on 24 December 2026 Justel answered the request for it with a CAPTCHA page, which was not bypassed; it is listed for download through the hosted acquisition. The Dutch text has visible drafting and translation slips elsewhere (arts. 9 and 68, § 2), so compare the French text before relying on the wording.","The decree refers to signs of the 1975 Road Code, which the Walloon decree of 17 July 2025 repeals from 1 June 2027 (regulatory register). How those references read from that date was not researched.","The drawings in the annexes (devices, beacons, barriers) are not in the archived copy, which refers to the Official Gazette of 11 February 2021. Annex text that is archived, such as dimensions and minimum heights, is not recorded here.","The authorisation of the 2007 decree, art. 10, § 2, may add signs or adapt the speed limit; it was not possible to read any individual authorisation or municipal rule.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"legalValidity":{"entryIntoForce":{"status":"KNOWN","value":"2021-03-01","evidenceIds":["e10"]},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; amendments after the archived version were not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"DEPENDS_ON","target":"lk-f2d574c6-35f9-462d-9f56-69c7c93e64c9","evidenceIds":["e1"],"note":"Category 4 is defined in art. 18, 4°."}]}
```

## lk-3664a722-4364-4dd6-92d4-913fe2d04ba8

- inputSha256: `41f9fa76b5af5dc00bf34295d96c9cf41246c48c7484a891aa4c2400f5995f63`
- dependencyDigests: `{"lk-b1778c04-481f-49fe-b21e-37a4181deeff": "f3b3a546971f53b73b983575f3241945e5abc8492493b1d66a26802ed6e1b681"}`
- passages: walloon-worksite-signalling-decree-2020/p-948ba31ead883ce38531bb42 (context), walloon-worksite-signalling-decree-2020/p-825b96195398292e33b87c4b (cited), walloon-worksite-signalling-decree-2020/p-061b8a5dd8cc7c107e90a36c (context), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-50bf46de0b08edf3b68131b9 (context), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-c5c5255fe54fb54356153af5 (cited), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-6503517099f8168cf958f953 (context), walloon-worksite-signalling-decree-2020/p-f70259084ced33af36e87607 (context), walloon-worksite-signalling-decree-2020/p-70e9d5bce4b787b270be14a3 (cited), walloon-worksite-signalling-decree-2020/p-dd0a394e64a459594b089656 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3664a722-4364-4dd6-92d4-913fe2d04ba8","kind":"obligation","title":"Walloon government decree of 16 December 2020 on signalling works, art. 68, § 1: for category 6 works on, or less than 0.50 m from, the carriageway or cycle path on roads of at most 90 km/h, the vehicle carries red-white stripes front and rear and the signalling vehicle an A31 sign and a type III light-arrow device; at 50 km/h or less simpler devices may replace it","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-825b96195398292e33b87c4b","quote":"§ 1. Tijdens de werken van 6e categorie uitgevoerd geheel of gedeeltelijk op de rijbaan of op het fietspad en op minder dan 0,50 m van de rand ervan, op openbare wegen waarop de maximum toegelaten snelheid lager is dan of gelijk aan 90 km per uur, wordt het voertuig gebruikt bij de werken op de voor- en achterkant voorzien van afwisselend rode en witte strepen van ten minste 0,10 m breed, die met de verticale as van het voertuig een hoek van ongeveer 45° vormen."},{"id":"e2","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-825b96195398292e33b87c4b","quote":"is eveneens uitgerust met een verkeersbord A31 gericht naar het betrokken verkeer. De zijde van dit verkeersbord mag niet minder zijn dan 0,70 m en zijn onderrand mag zich, in de mate van het mogelijke, niet op minder dan 1,50 m boven de grond bevinden."},{"id":"e3","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-825b96195398292e33b87c4b","quote":"Het signalisatievoertuig moet zijn uitgerust met een FLR-inrichting van het type III als bedoeld in bijlage 3, voorzien van het verkeersbord A31."},{"id":"e4","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-825b96195398292e33b87c4b","quote":"Deze FLR-inrichting mag worden vervangen door een op het voertuig zelf gemonteerde FLR-inrichting van type IV als bedoeld in bijlage 3."},{"id":"e5","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-825b96195398292e33b87c4b","quote":"Op openbare wegen waar de toegestane maximumsnelheid lager is dan of gelijk aan 50 km/u, mag deze FLR-inrichting worden vervangen door een verkeersbord D1 met een minimumdiameter van 0,40 m, waarvan de pijl onder een hoek van 45° naar de grond is gericht en de verplichte richting aangeeft."},{"id":"e6","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-825b96195398292e33b87c4b","quote":"Op de openbare wegen waar de toegestane maximumsnelheid minder dan of gelijk is aan 50 km/u, mag het signalisatievoertuig worden vervangen door een inrichting als bedoeld in bijlage 4."},{"id":"e7","sourceId":"walloon-road-supervision-signalling-decree-2007-12-19-fr","passageId":"p-c5c5255fe54fb54356153af5","quote":"La signalisation des chantiers établis sur la voie publique incombe à celui qui exécute les travaux."},{"id":"e8","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-70e9d5bce4b787b270be14a3","quote":"Dit besluit treedt in werking op 1 maart 2021."},{"id":"e9","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-825b96195398292e33b87c4b","quote":"(1)<BWG 2024-06-06/35, art. 28, 002; Inwerkingtreding : 28-11-2024>"}],"actor":{"text":"Whoever carries out works on the public road in the Walloon Region.","evidenceIds":["e7"]},"action":{"text":"Equip the works vehicle with the stripes, and the signalling vehicle with the A31 sign and the light-arrow device.","evidenceIds":["e1","e2","e3"]},"exceptions":[{"text":"A type IV light-arrow device mounted on the vehicle may replace the type III device.","evidenceIds":["e4"]},{"text":"At 50 km/h or less, a D1 sign of at least 0.40 m may replace the light-arrow device.","evidenceIds":["e5"]},{"text":"At 50 km/h or less, an annex 4 barrier may replace the signalling vehicle.","evidenceIds":["e6"]}],"timing":[{"text":"The decree has applied since 1 March 2021; the current wording of this article since 28 November 2024.","evidenceIds":["e8","e9"]}],"quantities":[{"text":"Stripes at least 0.10 m wide at about 45°; A31 side at least 0.70 m with its lower edge, where possible, at least 1.50 m above the ground; distance to the edge less than 0.50 m; limit 90 km/h.","evidenceIds":["e1","e2"]}],"limitations":["Art. 68, § 2, in the Dutch text has the same scope sentence (at most 90 km/h) as § 1 but heavier duties: a 90 km/h sign, an advance vehicle at 500 m, an impact absorber and, from 1 January 2026, stripes of class RA2. That looks like a slip for roads above 90 km/h, which § 1 does not cover. It is unresolved until the French text is read; do not treat § 1 alone as sufficient on that basis.","Read on the archived Dutch Justel consolidation (text updated to 18 November 2024). The French version is not archived: on 24 December 2026 Justel answered the request for it with a CAPTCHA page, which was not bypassed; it is listed for download through the hosted acquisition. The Dutch text has visible drafting and translation slips elsewhere (arts. 9 and 68, § 2), so compare the French text before relying on the wording.","The decree refers to signs of the 1975 Road Code, which the Walloon decree of 17 July 2025 repeals from 1 June 2027 (regulatory register). How those references read from that date was not researched.","The article was amended by the Walloon government decree of 6 June 2024, in force 28 November 2024 according to the Justel note; that decree is not archived and the earlier wording was not compared.","The drawings in the annexes (devices, beacons, barriers) are not in the archived copy, which refers to the Official Gazette of 11 February 2021. Annex text that is archived, such as dimensions and minimum heights, is not recorded here.","The authorisation of the 2007 decree, art. 10, § 2, may add signs or adapt the speed limit; it was not possible to read any individual authorisation or municipal rule.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"legalValidity":{"entryIntoForce":{"status":"KNOWN","value":"2021-03-01","evidenceIds":["e8"]},"applicationFrom":{"status":"KNOWN","value":"2024-11-28","evidenceIds":["e9"],"note":"Date of the current wording of the article according to the Justel amendment note."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; amendments after the archived version were not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"DEPENDS_ON","target":"lk-b1778c04-481f-49fe-b21e-37a4181deeff","evidenceIds":["e1"],"note":"Category 6 is defined in art. 18, 6°."}]}
```

## lk-3e068617-1ede-4e16-86ae-c75e2000bb60

- inputSha256: `d67b3b6fdb6b04eeea8c5ddb4de258e4aa38897197f1de7cfaec2b935d6508c4`
- dependencyDigests: `{"lk-90595bc0-ce9f-4537-8988-3b90ec8b6cdd": "202dbc74e5b9aaac63cc01a34a2bf031ce156ebb17ae8d387edeab4ff49bc829", "lk-f2d574c6-35f9-462d-9f56-69c7c93e64c9": "451bc95d9ae58c63576ceec2d4cf0adb25dda11a8f13dfc1b3fadd58d8c37247"}`
- passages: walloon-worksite-signalling-decree-2020/p-d53d5699178bf2a77fe10029 (context), walloon-worksite-signalling-decree-2020/p-79c91353db83aceb316b4a61 (cited), walloon-worksite-signalling-decree-2020/p-eacd28d115750989af3d293a (context), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-50bf46de0b08edf3b68131b9 (context), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-c5c5255fe54fb54356153af5 (cited), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-6503517099f8168cf958f953 (context), walloon-worksite-signalling-decree-2020/p-f70259084ced33af36e87607 (context), walloon-worksite-signalling-decree-2020/p-70e9d5bce4b787b270be14a3 (cited), walloon-worksite-signalling-decree-2020/p-dd0a394e64a459594b089656 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3e068617-1ede-4e16-86ae-c75e2000bb60","kind":"obligation","title":"Walloon government decree of 16 December 2020 on signalling works, art. 35: before category 2 works that strongly hinder traffic, an A31 sign with a lamp stands at 400 m and a second A31 at 150 m, with a 70 km/h C43 sign under it, and an F79 to F85 sign 500 m further ahead where lanes are reduced or shifted","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-79c91353db83aceb316b4a61","quote":"Vóór een werk van 2e categorie dat het verkeer sterk hindert :"},{"id":"e2","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-79c91353db83aceb316b4a61","quote":"1° een A31-verkeersbord met daarop een lamp wordt op 400 m geplaatst en aangevuld met een afstandsonderbord;"},{"id":"e3","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-79c91353db83aceb316b4a61","quote":"2° een tweede verkeersbord A31 wordt geplaatst op 150 m;"},{"id":"e4","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-79c91353db83aceb316b4a61","quote":"wordt een verkeersbord C43 dat de snelheid tot 70 km/h beperkt, onder het gevaarsbord aangebracht, indien ten minste de plaatsgesteldheid niet voordien reeds een snelheid van 70 km/u of lager vereiste."},{"id":"e5","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-79c91353db83aceb316b4a61","quote":"Dit verkeersbord C43 dat de snelheid tot 70 km/u beperkt, wordt op 200 m aangekondigd door een identiek verkeersbord, aangevuld met een afstandsonderbord."},{"id":"e6","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-79c91353db83aceb316b4a61","quote":"3° Wanneer het aantal rijstroken vermindert of wanneer de rijstroken uitwijken, wordt een verkeersbord van het model F79 tot F85 geplaatst, behalve indien slechts één rijstrook beschikbaar blijft voor het verkeer in beide richtingen en dit verkeer geregeld wordt door de verkeersborden B19 en B21 of door verkeerslichten. Dit verkeersbord wordt geplaatst op 500 m voor het verkeersbord A31 voorzien onder 1°."},{"id":"e7","sourceId":"walloon-road-supervision-signalling-decree-2007-12-19-fr","passageId":"p-c5c5255fe54fb54356153af5","quote":"La signalisation des chantiers établis sur la voie publique incombe à celui qui exécute les travaux."},{"id":"e8","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-70e9d5bce4b787b270be14a3","quote":"Dit besluit treedt in werking op 1 maart 2021."},{"id":"e9","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-79c91353db83aceb316b4a61","quote":"(1)<BWG 2024-06-06/35, art. 18, 002; Inwerkingtreding : 28-11-2024>"}],"actor":{"text":"Whoever carries out works on the public road in the Walloon Region.","evidenceIds":["e7"]},"action":{"text":"Place the advance signs at the prescribed distances.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"The F79 to F85 sign is needed where the number of lanes falls or lanes are shifted.","evidenceIds":["e6"]},{"text":"The 70 km/h sign is announced by an identical sign with a distance plate (\"op 200 m aangekondigd\").","evidenceIds":["e5"]}],"exceptions":[{"text":"No 70 km/h C43 sign where the layout already required 70 km/h or less before the works.","evidenceIds":["e4"]},{"text":"No F79 to F85 sign where one lane stays open for both directions and signs B19 and B21 or traffic lights regulate it.","evidenceIds":["e6"]}],"timing":[{"text":"The decree has applied since 1 March 2021; the current wording of this article since 28 November 2024.","evidenceIds":["e8","e9"]}],"quantities":[{"text":"A31 at 400 m and 150 m; F79 to F85 at 500 m before the first A31.","evidenceIds":["e2","e3","e6"]}],"limitations":["Whether the announcing C43 sign stands 200 m before the works or 200 m before the 70 km/h sign is not clear from the Dutch wording.","The guidance beacons and lights the article adds for lane reductions are not recorded here.","Read on the archived Dutch Justel consolidation (text updated to 18 November 2024). The French version is not archived: on 24 December 2026 Justel answered the request for it with a CAPTCHA page, which was not bypassed; it is listed for download through the hosted acquisition. The Dutch text has visible drafting and translation slips elsewhere (arts. 9 and 68, § 2), so compare the French text before relying on the wording.","The decree refers to signs of the 1975 Road Code, which the Walloon decree of 17 July 2025 repeals from 1 June 2027 (regulatory register). How those references read from that date was not researched.","The article was amended by the Walloon government decree of 6 June 2024, in force 28 November 2024 according to the Justel note; that decree is not archived and the earlier wording was not compared.","The authorisation of the 2007 decree, art. 10, § 2, may add signs or adapt the speed limit; it was not possible to read any individual authorisation or municipal rule.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"legalValidity":{"entryIntoForce":{"status":"KNOWN","value":"2021-03-01","evidenceIds":["e8"]},"applicationFrom":{"status":"KNOWN","value":"2024-11-28","evidenceIds":["e9"],"note":"Date of the current wording of the article according to the Justel amendment note."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; amendments after the archived version were not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"DEPENDS_ON","target":"lk-f2d574c6-35f9-462d-9f56-69c7c93e64c9","evidenceIds":["e1"],"note":"Category 2 is defined in art. 18."},{"type":"DEPENDS_ON","target":"lk-90595bc0-ce9f-4537-8988-3b90ec8b6cdd","evidenceIds":["e1"],"note":"\"Strongly hinder\" is defined in art. 1, 1°."}]}
```

## lk-49029b87-510d-4139-a8ec-2843b3f8a47b

- inputSha256: `49736fd88e2527795c85b154ebf5607f0c6a17da256e6367f0cf3b932bb7c94f`
- dependencyDigests: `{"lk-f2d574c6-35f9-462d-9f56-69c7c93e64c9": "451bc95d9ae58c63576ceec2d4cf0adb25dda11a8f13dfc1b3fadd58d8c37247"}`
- passages: walloon-worksite-signalling-decree-2020/p-fc3b42fbad7322320da1c863 (context), walloon-worksite-signalling-decree-2020/p-550eb15a38239f86431e3e8d (cited), walloon-worksite-signalling-decree-2020/p-b03eb1351327424a04d44b0e (context), walloon-worksite-signalling-decree-2020/p-b8da5281d96a95417861c90b (context), walloon-worksite-signalling-decree-2020/p-af6ce3c4393e6c9fa9ab3f11 (cited), walloon-worksite-signalling-decree-2020/p-8de18d24c3ebfed499b75aae (context), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-50bf46de0b08edf3b68131b9 (context), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-c5c5255fe54fb54356153af5 (cited), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-6503517099f8168cf958f953 (context), walloon-worksite-signalling-decree-2020/p-f70259084ced33af36e87607 (context), walloon-worksite-signalling-decree-2020/p-70e9d5bce4b787b270be14a3 (cited), walloon-worksite-signalling-decree-2020/p-dd0a394e64a459594b089656 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-49029b87-510d-4139-a8ec-2843b3f8a47b","kind":"obligation","title":"Walloon government decree of 16 December 2020 on signalling works, arts. 43 and 47: before category 3 works an A31 sign stands at 150 m; the distance may be adapted to the layout, in which case a distance plate is added","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-550eb15a38239f86431e3e8d","quote":"Het verkeersbord A31 wordt geplaatst op 150 m aan het begin van werken van 3e categorie die het verkeer sterk hinderen."},{"id":"e2","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-af6ce3c4393e6c9fa9ab3f11","quote":"Het verkeersbord A31 wordt geplaatst op 150 m aan het begin van werken van 3e categorie die het verkeer weinig hinderen."},{"id":"e3","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-550eb15a38239f86431e3e8d","quote":"Deze afstand mag aangepast worden aan de plaatsgesteldheid. In dat geval wordt dit verkeersbord aangevuld met een afstandsonderbord."},{"id":"e4","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-af6ce3c4393e6c9fa9ab3f11","quote":"Deze afstand mag aangepast worden aan de plaatsgesteldheid. In dat geval wordt dit verkeersbord aangevuld met een afstandsonderbord."},{"id":"e5","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-550eb15a38239f86431e3e8d","quote":"Verkeersborden van het model F79 tot F85 mogen gebruikt worden."},{"id":"e6","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-550eb15a38239f86431e3e8d","quote":"Een onderbord kan aangeven op welke uren en dagen de snelheidslimiet van 30 km/u geldt"},{"id":"e7","sourceId":"walloon-road-supervision-signalling-decree-2007-12-19-fr","passageId":"p-c5c5255fe54fb54356153af5","quote":"La signalisation des chantiers établis sur la voie publique incombe à celui qui exécute les travaux."},{"id":"e8","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-70e9d5bce4b787b270be14a3","quote":"Dit besluit treedt in werking op 1 maart 2021."},{"id":"e9","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-550eb15a38239f86431e3e8d","quote":"(1)<BWG 2024-06-06/35, art. 19, 002; Inwerkingtreding : 28-11-2024>"}],"actor":{"text":"Whoever carries out works on the public road in the Walloon Region.","evidenceIds":["e7"]},"action":{"text":"Place the A31 sign before the works.","evidenceIds":["e1","e2"]},"conditions":[{"text":"F79 to F85 signs are optional.","evidenceIds":["e5"]},{"text":"A plate may state the hours and days on which the 30 km/h limit applies.","evidenceIds":["e6"]}],"exceptions":[{"text":"The distance may be adapted to the layout, with a distance plate.","evidenceIds":["e3","e4"]}],"timing":[{"text":"The decree has applied since 1 March 2021; the current wording of this article since 28 November 2024.","evidenceIds":["e8","e9"]}],"quantities":[{"text":"150 m before the works.","evidenceIds":["e1","e2"]}],"limitations":["Both articles mention a 30 km/h limit and a C43 sign, but the archived Dutch text does not say when that limit is placed. A sentence may have been lost when the paragraph was replaced in 2024; whether a 30 km/h sign is required is unknown.","Read on the archived Dutch Justel consolidation (text updated to 18 November 2024). The French version is not archived: on 24 December 2026 Justel answered the request for it with a CAPTCHA page, which was not bypassed; it is listed for download through the hosted acquisition. The Dutch text has visible drafting and translation slips elsewhere (arts. 9 and 68, § 2), so compare the French text before relying on the wording.","The decree refers to signs of the 1975 Road Code, which the Walloon decree of 17 July 2025 repeals from 1 June 2027 (regulatory register). How those references read from that date was not researched.","The article was amended by the Walloon government decree of 6 June 2024, in force 28 November 2024 according to the Justel note; that decree is not archived and the earlier wording was not compared.","The authorisation of the 2007 decree, art. 10, § 2, may add signs or adapt the speed limit; it was not possible to read any individual authorisation or municipal rule.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"legalValidity":{"entryIntoForce":{"status":"KNOWN","value":"2021-03-01","evidenceIds":["e8"]},"applicationFrom":{"status":"KNOWN","value":"2024-11-28","evidenceIds":["e9"],"note":"Date of the current wording of the article according to the Justel amendment note."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; amendments after the archived version were not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"DEPENDS_ON","target":"lk-f2d574c6-35f9-462d-9f56-69c7c93e64c9","evidenceIds":["e1","e2"],"note":"Category 3 is defined in art. 18."}]}
```

## lk-4e35447f-196b-46da-bd7c-312d9e7e6229

- inputSha256: `b6f8bad85421bd95c70da2dc97966e425cb247fe5c81d97744c97f9a9e586725`
- dependencyDigests: `{"lk-c7864451-2bf3-4b7c-914e-c27394cdc26d": "365f8468d9a6d1e9a13743f5dba6f43ff44a743232706ab73d7661e4190f21a5"}`
- passages: walloon-worksite-signalling-decree-2020/p-5bbc4b784641c801bd7e987b (context), walloon-worksite-signalling-decree-2020/p-9ec2059d1a2ef087414d1a2c (cited), walloon-worksite-signalling-decree-2020/p-56b8fb716d110f804377e155 (context), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-50bf46de0b08edf3b68131b9 (context), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-c5c5255fe54fb54356153af5 (cited), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-6503517099f8168cf958f953 (context), walloon-worksite-signalling-decree-2020/p-f70259084ced33af36e87607 (context), walloon-worksite-signalling-decree-2020/p-70e9d5bce4b787b270be14a3 (cited), walloon-worksite-signalling-decree-2020/p-dd0a394e64a459594b089656 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4e35447f-196b-46da-bd7c-312d9e7e6229","kind":"obligation","title":"Walloon government decree of 16 December 2020 on signalling works, art. 2, § 1, third paragraph: the signalling authorisation is shown at each request of the competent authority","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-9ec2059d1a2ef087414d1a2c","quote":"De toelating moet op elk verzoek van de bevoegde overheid vertoond worden."},{"id":"e2","sourceId":"walloon-road-supervision-signalling-decree-2007-12-19-fr","passageId":"p-c5c5255fe54fb54356153af5","quote":"La signalisation des chantiers établis sur la voie publique incombe à celui qui exécute les travaux."},{"id":"e3","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-70e9d5bce4b787b270be14a3","quote":"Dit besluit treedt in werking op 1 maart 2021."}],"actor":{"text":"Whoever carries out works on the public road in the Walloon Region.","evidenceIds":["e2"]},"action":{"text":"Show the authorisation whenever the competent authority asks for it.","evidenceIds":["e1"]},"timing":[{"text":"In force since 1 March 2021.","evidenceIds":["e3"]}],"limitations":["The article does not say in which form (paper or electronic) the authorisation is shown, nor that it must be kept on site.","\"Competent authority\" is not defined in this article.","Read on the archived Dutch Justel consolidation (text updated to 18 November 2024). The French version is not archived: on 24 December 2026 Justel answered the request for it with a CAPTCHA page, which was not bypassed; it is listed for download through the hosted acquisition. The Dutch text has visible drafting and translation slips elsewhere (arts. 9 and 68, § 2), so compare the French text before relying on the wording.","The decree refers to signs of the 1975 Road Code, which the Walloon decree of 17 July 2025 repeals from 1 June 2027 (regulatory register). How those references read from that date was not researched.","The authorisation of the 2007 decree, art. 10, § 2, may add signs or adapt the speed limit; it was not possible to read any individual authorisation or municipal rule.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"legalValidity":{"entryIntoForce":{"status":"KNOWN","value":"2021-03-01","evidenceIds":["e3"]},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; amendments after the archived version were not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"DEPENDS_ON","target":"lk-c7864451-2bf3-4b7c-914e-c27394cdc26d","evidenceIds":["e1"],"note":"The authorisation is that of art. 10, § 2, second paragraph, of the decree of 19 December 2007."}]}
```

## lk-4efa1a27-de38-4a99-8056-59082053c66b

- inputSha256: `3509a473e85714d4403110f4cdeb79cb562032d62a8d87a6ee45f7d87f96f6fd`
- dependencyDigests: `{"lk-68706600-f7e7-4dca-b037-3ec9b218a030": "6356d8800491a779cd36b57179325db151687be5f8ae266e7dce859b40e9fc74", "lk-b1778c04-481f-49fe-b21e-37a4181deeff": "f3b3a546971f53b73b983575f3241945e5abc8492493b1d66a26802ed6e1b681", "lk-f5e44a5c-f7fa-4e50-86f3-a7e270584295": "2608ef5f5904312e257ec0f33b53064a1bfd9f0cc11b082f254b1b3fc93079ff"}`
- passages: walloon-worksite-signalling-decree-2020/p-01a91e73c25f345f8a420354 (context), walloon-worksite-signalling-decree-2020/p-68f803e141b406415c219f33 (cited), walloon-worksite-signalling-decree-2020/p-2cb2801a44ab8afd1a4b68f3 (context), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-50bf46de0b08edf3b68131b9 (context), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-c5c5255fe54fb54356153af5 (cited), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-6503517099f8168cf958f953 (context), walloon-worksite-signalling-decree-2020/p-f70259084ced33af36e87607 (context), walloon-worksite-signalling-decree-2020/p-70e9d5bce4b787b270be14a3 (cited), walloon-worksite-signalling-decree-2020/p-dd0a394e64a459594b089656 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4efa1a27-de38-4a99-8056-59082053c66b","kind":"exception","title":"Walloon government decree of 16 December 2020 on signalling works, art. 60: daytime-only works (category 5) on roads of at most 50 km/h follow the category 3 signalling, but side signalling needs no lighting, cones of type IId may be used, and a vehicle equipped under art. 68, § 1, may replace the barrier","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-68f803e141b406415c219f33","quote":"De signalisatie bedoeld in de hoofdstukken 8 en 9 is van toepassing voor werken van 5e categorie overdag alleen op openbare wegen waar de maximum toegelaten snelheid lager is dan of gelijk aan 50 km/u."},{"id":"e2","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-68f803e141b406415c219f33","quote":"scheidt en van het werk zelf, niet verlicht zijn."},{"id":"e3","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-68f803e141b406415c219f33","quote":"2° mag de inrichting bedoeld in bijlage 4 vervangen worden door een voertuig dat uitgerust is overeenkomstig artikel 68, § 1;"},{"id":"e4","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-68f803e141b406415c219f33","quote":"3° indien minstens een gedeelte van het werk op de rijbaan ligt, wordt een verkeersbord D1 waarvan de pijl onder een hoek van ongeveer 45° naar beneden is gericht, die de verplichte rijrichting aangeeft, aangebracht."},{"id":"e5","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-68f803e141b406415c219f33","quote":"4° is het gebruik van verkeerskegels van type IId als bedoeld in bijlage 2 toegestaan voor zijdelingse signalisatie;"},{"id":"e6","sourceId":"walloon-road-supervision-signalling-decree-2007-12-19-fr","passageId":"p-c5c5255fe54fb54356153af5","quote":"La signalisation des chantiers établis sur la voie publique incombe à celui qui exécute les travaux."},{"id":"e7","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-70e9d5bce4b787b270be14a3","quote":"Dit besluit treedt in werking op 1 maart 2021."},{"id":"e8","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-68f803e141b406415c219f33","quote":"(1)<BWG 2024-06-06/35, art. 24, 002; Inwerkingtreding : 28-11-2024>"}],"actor":{"text":"Whoever carries out works on the public road in the Walloon Region.","evidenceIds":["e6"]},"action":{"text":"Apply the category 3 signalling, with the listed relaxations.","evidenceIds":["e1","e2","e3","e5"]},"conditions":[{"text":"Only for works carried out by day within the category 5 definition.","evidenceIds":["e1"]},{"text":"A D1 sign is still placed where at least part of the works lies on the carriageway.","evidenceIds":["e4"]}],"exceptions":[{"text":"Side signalling and the separation of pedestrians, cyclists and moped riders need not be lit.","evidenceIds":["e2"]},{"text":"A vehicle equipped under art. 68, § 1, may replace the annex 4 barrier.","evidenceIds":["e3"]},{"text":"Cones of type IId may be used for the side signalling.","evidenceIds":["e5"]}],"timing":[{"text":"The decree has applied since 1 March 2021; the current wording of this article since 28 November 2024.","evidenceIds":["e7","e8"]}],"limitations":["Read on the archived Dutch Justel consolidation (text updated to 18 November 2024). The French version is not archived: on 24 December 2026 Justel answered the request for it with a CAPTCHA page, which was not bypassed; it is listed for download through the hosted acquisition. The Dutch text has visible drafting and translation slips elsewhere (arts. 9 and 68, § 2), so compare the French text before relying on the wording.","The decree refers to signs of the 1975 Road Code, which the Walloon decree of 17 July 2025 repeals from 1 June 2027 (regulatory register). How those references read from that date was not researched.","The article was amended by the Walloon government decree of 6 June 2024, in force 28 November 2024 according to the Justel note; that decree is not archived and the earlier wording was not compared.","The drawings in the annexes (devices, beacons, barriers) are not in the archived copy, which refers to the Official Gazette of 11 February 2021. Annex text that is archived, such as dimensions and minimum heights, is not recorded here.","The authorisation of the 2007 decree, art. 10, § 2, may add signs or adapt the speed limit; it was not possible to read any individual authorisation or municipal rule.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"legalValidity":{"entryIntoForce":{"status":"KNOWN","value":"2021-03-01","evidenceIds":["e7"]},"applicationFrom":{"status":"KNOWN","value":"2024-11-28","evidenceIds":["e8"],"note":"Date of the current wording of the article according to the Justel amendment note."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; amendments after the archived version were not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"DEPENDS_ON","target":"lk-b1778c04-481f-49fe-b21e-37a4181deeff","evidenceIds":["e1"],"note":"Category 5 is defined in art. 18, 5°."},{"type":"EXCEPTION_TO","target":"lk-68706600-f7e7-4dca-b037-3ec9b218a030","evidenceIds":["e3"],"note":"Replaces the category 3 barrier."},{"type":"EXCEPTION_TO","target":"lk-f5e44a5c-f7fa-4e50-86f3-a7e270584295","evidenceIds":["e2","e5"],"note":"Relaxes the category 3 side signalling."}]}
```

## lk-51b4dae5-ca4f-4b1f-ad09-49ee198af8d3

- inputSha256: `ae8c912e7e409c4654195523a51ecdbd69626107a3b175a0a773297f8ecff7ee`
- dependencyDigests: `{"lk-b1778c04-481f-49fe-b21e-37a4181deeff": "f3b3a546971f53b73b983575f3241945e5abc8492493b1d66a26802ed6e1b681"}`
- passages: walloon-worksite-signalling-decree-2020/p-7581ab99f488e12bf2cdd249 (context), walloon-worksite-signalling-decree-2020/p-948ba31ead883ce38531bb42 (cited), walloon-worksite-signalling-decree-2020/p-825b96195398292e33b87c4b (context), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-50bf46de0b08edf3b68131b9 (context), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-c5c5255fe54fb54356153af5 (cited), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-6503517099f8168cf958f953 (context), walloon-worksite-signalling-decree-2020/p-f70259084ced33af36e87607 (context), walloon-worksite-signalling-decree-2020/p-70e9d5bce4b787b270be14a3 (cited), walloon-worksite-signalling-decree-2020/p-dd0a394e64a459594b089656 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-51b4dae5-ca4f-4b1f-ad09-49ee198af8d3","kind":"obligation","title":"Walloon government decree of 16 December 2020 on signalling works, art. 67: everyone in the works, signalling and advance-signalling vehicles at category 6 works has a device that lets them speak to each other at the same time","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-948ba31ead883ce38531bb42","quote":"De op een werk van 6e categorie aanwezige deelnemers in de werk-, signalisatie- en voorsignalisatievoertuigen zijn uitgerust met een toestel dat hen in staat stelt mondeling en gelijktijdig met elkaar te communiceren."},{"id":"e2","sourceId":"walloon-road-supervision-signalling-decree-2007-12-19-fr","passageId":"p-c5c5255fe54fb54356153af5","quote":"La signalisation des chantiers établis sur la voie publique incombe à celui qui exécute les travaux."},{"id":"e3","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-70e9d5bce4b787b270be14a3","quote":"Dit besluit treedt in werking op 1 maart 2021."}],"actor":{"text":"Whoever carries out works on the public road in the Walloon Region.","evidenceIds":["e2"]},"action":{"text":"Equip the people in the vehicles with a device for simultaneous voice contact.","evidenceIds":["e1"]},"timing":[{"text":"In force since 1 March 2021.","evidenceIds":["e3"]}],"limitations":["No kind of device is named; whether a mobile phone qualifies is not stated.","Read on the archived Dutch Justel consolidation (text updated to 18 November 2024). The French version is not archived: on 24 December 2026 Justel answered the request for it with a CAPTCHA page, which was not bypassed; it is listed for download through the hosted acquisition. The Dutch text has visible drafting and translation slips elsewhere (arts. 9 and 68, § 2), so compare the French text before relying on the wording.","The decree refers to signs of the 1975 Road Code, which the Walloon decree of 17 July 2025 repeals from 1 June 2027 (regulatory register). How those references read from that date was not researched.","The authorisation of the 2007 decree, art. 10, § 2, may add signs or adapt the speed limit; it was not possible to read any individual authorisation or municipal rule.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"legalValidity":{"entryIntoForce":{"status":"KNOWN","value":"2021-03-01","evidenceIds":["e3"]},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; amendments after the archived version were not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"DEPENDS_ON","target":"lk-b1778c04-481f-49fe-b21e-37a4181deeff","evidenceIds":["e1"],"note":"Category 6 is defined in art. 18, 6°."}]}
```

## lk-573d05ae-19e4-4d39-8bdb-321d0451a3cd

- inputSha256: `69742a3234074c70603a452a518a396c5c73b134cd35db85cdaffbd5d0adc19c`
- dependencyDigests: `{}`
- passages: walloon-worksite-signalling-decree-2020/p-9f0564062b04625a8c7e15c3 (context), walloon-worksite-signalling-decree-2020/p-64908e6d6c793104815fdcca (cited), walloon-worksite-signalling-decree-2020/p-28a2799318ac3073d4b6a988 (context), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-50bf46de0b08edf3b68131b9 (context), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-c5c5255fe54fb54356153af5 (cited), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-6503517099f8168cf958f953 (context), walloon-worksite-signalling-decree-2020/p-f70259084ced33af36e87607 (context), walloon-worksite-signalling-decree-2020/p-70e9d5bce4b787b270be14a3 (cited), walloon-worksite-signalling-decree-2020/p-dd0a394e64a459594b089656 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-573d05ae-19e4-4d39-8bdb-321d0451a3cd","kind":"obligation","title":"Walloon government decree of 16 December 2020 on signalling works, art. 27: before category 1 works that hardly hinder traffic on a motorway, where the carriageway narrows a 90 km/h C43 stands at 400 and 150 m, A7 and C43 at 150 m, C39 at 500 m, with A7 announced at 1,000 m; without narrowing an A31 stands at 300 m with a distance plate","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-64908e6d6c793104815fdcca","quote":"§ 2. Als de inrichting van het werk leidt tot een rijbaanversmalling:"},{"id":"e2","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-64908e6d6c793104815fdcca","quote":"2° een verkeersbord C43 dat de snelheid beperkt tot 90 km/h wordt geplaatst op 400 m;"},{"id":"e3","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-64908e6d6c793104815fdcca","quote":"3° de verkeersborden A7 en C43 worden op 150 m van het verkeersbord A31 geplaatst in een kaderinrichting van type I bedoeld in bijlage 3;"},{"id":"e4","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-64908e6d6c793104815fdcca","quote":"4° een verkeersbord C39 wordt op 500 m afstand geplaatst"},{"id":"e5","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-64908e6d6c793104815fdcca","quote":"Het wordt op 150 m herhaald. Indien de plaatsgesteldheid het vereist, wordt op 150 m evenwel een verkeersbord C43 geplaatst, dat de snelheid beperkt tot 70 km/h."},{"id":"e6","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-64908e6d6c793104815fdcca","quote":"moet verkeersbord A7 op een afstand van 1 000 m worden aangekondigd door een identiek verkeerbord"},{"id":"e7","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-64908e6d6c793104815fdcca","quote":"§ 3 Indien de inrichting van de bouwplaats niet leidt tot een vernauwing van de rijbaan, wordt het A31-signaal op 300 m van het begin van de bouwplaats geplaatst en aangevuld met een extra afstandsbord."},{"id":"e8","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-64908e6d6c793104815fdcca","quote":"§ 1. De signalisatie vóór de werken van 1e categorie op een autosnelweg met weinig verkeershinder wordt uitgevoerd overeenkomstig de paragrafen 2 en 3."},{"id":"e9","sourceId":"walloon-road-supervision-signalling-decree-2007-12-19-fr","passageId":"p-c5c5255fe54fb54356153af5","quote":"La signalisation des chantiers établis sur la voie publique incombe à celui qui exécute les travaux."},{"id":"e10","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-70e9d5bce4b787b270be14a3","quote":"Dit besluit treedt in werking op 1 maart 2021."},{"id":"e11","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-64908e6d6c793104815fdcca","quote":"(1)<BWG 2024-06-06/35, art. 15, 002; Inwerkingtreding : 28-11-2024>"}],"actor":{"text":"Whoever carries out works on the public road in the Walloon Region.","evidenceIds":["e9"]},"action":{"text":"Place the advance signs that match whether or not the works narrow the carriageway.","evidenceIds":["e8","e2","e3","e4","e5","e6","e7"]},"conditions":[{"text":"The longer series applies where the works narrow the carriageway.","evidenceIds":["e1"]},{"text":"Where the layout requires it, the C43 at 150 m limits speed to 70 km/h instead of 90 km/h.","evidenceIds":["e5"]}],"exceptions":[{"text":"Without narrowing only the A31 at 300 m with a distance plate is required before the works.","evidenceIds":["e7"]}],"timing":[{"text":"The decree has applied since 1 March 2021; the current wording of this article since 28 November 2024.","evidenceIds":["e10","e11"]}],"quantities":[{"text":"C43 90 km/h at 400 m and 150 m; A7 at 150 m, announced at 1,000 m; C39 at 500 m; A31 at 300 m without narrowing.","evidenceIds":["e2","e3","e4","e5","e6","e7"]}],"limitations":["Art. 31 applies this signalling to other roads above 90 km/h, with the C43 at 350 m and A7 announced at 700 m; that variant is not recorded separately.","Read on the archived Dutch Justel consolidation (text updated to 18 November 2024). The French version is not archived: on 24 December 2026 Justel answered the request for it with a CAPTCHA page, which was not bypassed; it is listed for download through the hosted acquisition. The Dutch text has visible drafting and translation slips elsewhere (arts. 9 and 68, § 2), so compare the French text before relying on the wording.","The decree refers to signs of the 1975 Road Code, which the Walloon decree of 17 July 2025 repeals from 1 June 2027 (regulatory register). How those references read from that date was not researched.","The article was amended by the Walloon government decree of 6 June 2024, in force 28 November 2024 according to the Justel note; that decree is not archived and the earlier wording was not compared.","The drawings in the annexes (devices, beacons, barriers) are not in the archived copy, which refers to the Official Gazette of 11 February 2021. Annex text that is archived, such as dimensions and minimum heights, is not recorded here.","The authorisation of the 2007 decree, art. 10, § 2, may add signs or adapt the speed limit; it was not possible to read any individual authorisation or municipal rule.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"legalValidity":{"entryIntoForce":{"status":"KNOWN","value":"2021-03-01","evidenceIds":["e10"]},"applicationFrom":{"status":"KNOWN","value":"2024-11-28","evidenceIds":["e11"],"note":"Date of the current wording of the article according to the Justel amendment note."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; amendments after the archived version were not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-68706600-f7e7-4dca-b037-3ec9b218a030

- inputSha256: `6356d8800491a779cd36b57179325db151687be5f8ae266e7dce859b40e9fc74`
- dependencyDigests: `{"lk-90595bc0-ce9f-4537-8988-3b90ec8b6cdd": "202dbc74e5b9aaac63cc01a34a2bf031ce156ebb17ae8d387edeab4ff49bc829", "lk-f2d574c6-35f9-462d-9f56-69c7c93e64c9": "451bc95d9ae58c63576ceec2d4cf0adb25dda11a8f13dfc1b3fadd58d8c37247"}`
- passages: walloon-worksite-signalling-decree-2020/p-550eb15a38239f86431e3e8d (context), walloon-worksite-signalling-decree-2020/p-b03eb1351327424a04d44b0e (cited), walloon-worksite-signalling-decree-2020/p-e9ef99be37047537ec613503 (context), walloon-worksite-signalling-decree-2020/p-af6ce3c4393e6c9fa9ab3f11 (context), walloon-worksite-signalling-decree-2020/p-8de18d24c3ebfed499b75aae (cited), walloon-worksite-signalling-decree-2020/p-e9b94ad34ddb4c3a52767d5e (context), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-50bf46de0b08edf3b68131b9 (context), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-c5c5255fe54fb54356153af5 (cited), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-6503517099f8168cf958f953 (context), walloon-worksite-signalling-decree-2020/p-f70259084ced33af36e87607 (context), walloon-worksite-signalling-decree-2020/p-70e9d5bce4b787b270be14a3 (cited), walloon-worksite-signalling-decree-2020/p-dd0a394e64a459594b089656 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-68706600-f7e7-4dca-b037-3ec9b218a030","kind":"obligation","title":"Walloon government decree of 16 December 2020 on signalling works, arts. 44 and 48: at the start of category 3 works a barrier of annex 4 carries at least three lamps at most 1 m apart, with a D1 sign and a lamp above it whose lower edge is at least 1.50 m above the ground; for works that hardly hinder traffic the D1 sign is needed only if part of the works lies on the carriageway","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-b03eb1351327424a04d44b0e","quote":"Aan het begin van werken van 3e categorie die het verkeer ernstig hinderen, wordt een inrichting als bedoeld in bijlage 4 geplaatst."},{"id":"e2","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-8de18d24c3ebfed499b75aae","quote":"Aan het begin van werken van 3e categorie die het verkeer weinig hinderen, wordt een inrichting als bedoeld in bijlage 4 geplaatst."},{"id":"e3","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-b03eb1351327424a04d44b0e","quote":"Over de gehele breedte van het hek worden de lampen op een maximale afstand van 1 m van elkaar bevestigd. Het aantal lampen mag niet minder dan drie bedragen."},{"id":"e4","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-b03eb1351327424a04d44b0e","quote":"geplaatst boven het hek. De onderrand van het verkeersbord bevindt zich op ten minste 1,50 m boven de grond."},{"id":"e5","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-8de18d24c3ebfed499b75aae","quote":"Over de gehele breedte van het hek worden de lampen op een maximale afstand van 1 m van elkaar bevestigd. Het aantal lampen mag niet minder dan drie bedragen."},{"id":"e6","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-8de18d24c3ebfed499b75aae","quote":"Indien minstens een gedeelte van het werk op de rijbaan ligt, wordt een verkeersbord D1 waarvan de pijl onder een hoek van ongeveer 45° naar beneden gericht is, geplaatst boven het hek; de onderrand van het verkeersbord bevindt zich op ten minste 1,50 m boven de grond. Boven dit verkeersbord wordt een lamp geplaatst."},{"id":"e7","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-b03eb1351327424a04d44b0e","quote":"De gehele inrichting kan worden vervangen of aangevuld door een FLR-inrichting van het type III als bedoeld in bijlage 3, waarop het D1-verkeersbord is aangebracht."},{"id":"e8","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-b03eb1351327424a04d44b0e","quote":"worden tijdens de dag verkeerskegels van het type IId bedoeld in bijlage 2 geplaatst in het verlengde van het hek"},{"id":"e9","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-b03eb1351327424a04d44b0e","quote":"Een licht wordt boven dit verkeersbord geplaatst."},{"id":"e10","sourceId":"walloon-road-supervision-signalling-decree-2007-12-19-fr","passageId":"p-c5c5255fe54fb54356153af5","quote":"La signalisation des chantiers établis sur la voie publique incombe à celui qui exécute les travaux."},{"id":"e11","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-70e9d5bce4b787b270be14a3","quote":"Dit besluit treedt in werking op 1 maart 2021."}],"actor":{"text":"Whoever carries out works on the public road in the Walloon Region.","evidenceIds":["e10"]},"action":{"text":"Place the barrier with its lamps and, where required, the D1 sign with a lamp above it.","evidenceIds":["e1","e2","e3","e4","e6","e5","e9"]},"conditions":[{"text":"Strongly hindering works: the D1 sign is always placed above the barrier.","evidenceIds":["e1","e4"]},{"text":"Hardly hindering works: the D1 sign is placed only if at least part of the works lies on the carriageway.","evidenceIds":["e2","e6"]},{"text":"Strongly hindering works: where the barrier does not fully close the part withdrawn from traffic, cones of type IId extend it by day.","evidenceIds":["e8"]}],"exceptions":[{"text":"A type III light-arrow device (FLR) carrying the D1 sign may replace or complement the whole device.","evidenceIds":["e7"]}],"timing":[{"text":"In force since 1 March 2021.","evidenceIds":["e11"]}],"quantities":[{"text":"At least three lamps, at most 1 m apart; D1 lower edge at least 1.50 m above the ground.","evidenceIds":["e3","e4","e6","e5"]}],"limitations":["Read on the archived Dutch Justel consolidation (text updated to 18 November 2024). The French version is not archived: on 24 December 2026 Justel answered the request for it with a CAPTCHA page, which was not bypassed; it is listed for download through the hosted acquisition. The Dutch text has visible drafting and translation slips elsewhere (arts. 9 and 68, § 2), so compare the French text before relying on the wording.","The decree refers to signs of the 1975 Road Code, which the Walloon decree of 17 July 2025 repeals from 1 June 2027 (regulatory register). How those references read from that date was not researched.","The drawings in the annexes (devices, beacons, barriers) are not in the archived copy, which refers to the Official Gazette of 11 February 2021. Annex text that is archived, such as dimensions and minimum heights, is not recorded here.","The authorisation of the 2007 decree, art. 10, § 2, may add signs or adapt the speed limit; it was not possible to read any individual authorisation or municipal rule.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"legalValidity":{"entryIntoForce":{"status":"KNOWN","value":"2021-03-01","evidenceIds":["e11"]},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; amendments after the archived version were not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"DEPENDS_ON","target":"lk-f2d574c6-35f9-462d-9f56-69c7c93e64c9","evidenceIds":["e1","e2"],"note":"Category 3 is defined in art. 18."},{"type":"DEPENDS_ON","target":"lk-90595bc0-ce9f-4537-8988-3b90ec8b6cdd","evidenceIds":["e1","e2"],"note":"The two degrees of hindrance are defined in art. 1."}]}
```

## lk-6a9298e1-6304-4f2a-b2ed-74073663fd07

- inputSha256: `107355e6d790f5fc28605251dc42d32b5c6a5444f44265884d2cf66b03658d95`
- dependencyDigests: `{"lk-ad1b4ac6-c5e6-4481-94ce-0dfa0057dc64": "5c0fb36ba99b1172b6c126d3d2516cb9db81ba673ef10dcce2377ed80ce02117", "lk-f2d574c6-35f9-462d-9f56-69c7c93e64c9": "451bc95d9ae58c63576ceec2d4cf0adb25dda11a8f13dfc1b3fadd58d8c37247"}`
- passages: walloon-worksite-signalling-decree-2020/p-c539a44171a080966995fcc4 (context), walloon-worksite-signalling-decree-2020/p-87fc31bd42327643e7953d71 (cited), walloon-worksite-signalling-decree-2020/p-af6dc1d5055a69b1f4426d3a (context), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-50bf46de0b08edf3b68131b9 (context), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-c5c5255fe54fb54356153af5 (cited), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-6503517099f8168cf958f953 (context), walloon-worksite-signalling-decree-2020/p-f70259084ced33af36e87607 (context), walloon-worksite-signalling-decree-2020/p-70e9d5bce4b787b270be14a3 (cited), walloon-worksite-signalling-decree-2020/p-dd0a394e64a459594b089656 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6a9298e1-6304-4f2a-b2ed-74073663fd07","kind":"obligation","title":"Walloon government decree of 16 December 2020 on signalling works, art. 19: before category 1 works that strongly hinder traffic on a motorway, F79 to F85 signs stand at 1,500, 1,000 and 250 m, a 90 km/h C43 at 1,100 m, a 70 km/h C43 at 500 and 150 m, a C39 at 500 m and an A51 between 3,000 and 1,500 m, all on both sides of the carriageway","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-87fc31bd42327643e7953d71","quote":"Alle in dit artikel bedoelde borden, die zich vóór de werken van 1e categorie bevinden op een autosnelweg die het verkeer ernstig hindert, worden zowel links als rechts van de rijbaan geplaatst."},{"id":"e2","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-87fc31bd42327643e7953d71","quote":"§ 3. De verkeersborden van het model F79 tot F85 worden geplaatst op 1.500 m en herhaald op 1.000 m en op 250 m.\nOp het eerste verkeersbord wordt een lamp aangebracht."},{"id":"e3","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-87fc31bd42327643e7953d71","quote":"Een verkeersbord C43 dat de snelheid beperkt tot 90 km/h wordt geplaatst op 1.100 m; het wordt op 300 m aangekondigd door een identiek verkeersbord, aangevuld met een afstandsonderbord."},{"id":"e4","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-87fc31bd42327643e7953d71","quote":"Een verkeersbord C43 dat de snelheid beperkt tot 70 km/h wordt geplaatst op 500 m en herhaald op 150 m."},{"id":"e5","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-87fc31bd42327643e7953d71","quote":"Indien de plaatsgesteldheid het vereist, wordt op 150 m evenwel een verkeersbord C43 geplaatst, dat de snelheid beperkt tot 50 km/h."},{"id":"e6","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-87fc31bd42327643e7953d71","quote":"§ 5. Een verkeersbord C39 wordt op 500 m afstand geplaatst."},{"id":"e7","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-87fc31bd42327643e7953d71","quote":"tussen 3 000 en 1 500 m geplaatst."},{"id":"e8","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-87fc31bd42327643e7953d71","quote":"Afhankelijk van de configuratie van het terrein en in overleg met de wegbeheerder kan een snelheidslimiet worden aangepast aan het tijdstip van de dag en de positie langs de locatie via variabele informatiepanelen (VMS)."},{"id":"e9","sourceId":"walloon-road-supervision-signalling-decree-2007-12-19-fr","passageId":"p-c5c5255fe54fb54356153af5","quote":"La signalisation des chantiers établis sur la voie publique incombe à celui qui exécute les travaux."},{"id":"e10","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-70e9d5bce4b787b270be14a3","quote":"Dit besluit treedt in werking op 1 maart 2021."},{"id":"e11","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-87fc31bd42327643e7953d71","quote":"(1)<BWG 2024-06-06/35, art. 10, 002; Inwerkingtreding : 28-11-2024>"}],"actor":{"text":"Whoever carries out works on the public road in the Walloon Region.","evidenceIds":["e9"]},"action":{"text":"Place the advance signs at the prescribed distances, left and right of the carriageway.","evidenceIds":["e1","e2","e3","e4","e6","e7"]},"conditions":[{"text":"Applies to category 1 works on a motorway that strongly hinder traffic.","evidenceIds":["e1"]},{"text":"Where the layout requires it, the sign at 150 m limits speed to 50 km/h instead.","evidenceIds":["e5"]}],"exceptions":[{"text":"In consultation with the road authority a speed limit may follow the time of day and the position along the site through variable message signs.","evidenceIds":["e8"]}],"timing":[{"text":"The decree has applied since 1 March 2021; the current wording of this article since 28 November 2024.","evidenceIds":["e10","e11"]}],"quantities":[{"text":"F79 to F85: 1,500 m, 1,000 m and 250 m. C43 90 km/h: 1,100 m. C43 70 km/h: 500 m and 150 m. C39: 500 m. A51: between 3,000 and 1,500 m.","evidenceIds":["e2","e3","e4","e6","e7"]}],"limitations":["Whether the announcing 90 km/h sign stands 300 m before the works or 300 m before the 90 km/h sign is not clear from the Dutch wording; the distances suggest the latter.","Read on the archived Dutch Justel consolidation (text updated to 18 November 2024). The French version is not archived: on 24 December 2026 Justel answered the request for it with a CAPTCHA page, which was not bypassed; it is listed for download through the hosted acquisition. The Dutch text has visible drafting and translation slips elsewhere (arts. 9 and 68, § 2), so compare the French text before relying on the wording.","The decree refers to signs of the 1975 Road Code, which the Walloon decree of 17 July 2025 repeals from 1 June 2027 (regulatory register). How those references read from that date was not researched.","The article was amended by the Walloon government decree of 6 June 2024, in force 28 November 2024 according to the Justel note; that decree is not archived and the earlier wording was not compared.","The drawings in the annexes (devices, beacons, barriers) are not in the archived copy, which refers to the Official Gazette of 11 February 2021. Annex text that is archived, such as dimensions and minimum heights, is not recorded here.","The authorisation of the 2007 decree, art. 10, § 2, may add signs or adapt the speed limit; it was not possible to read any individual authorisation or municipal rule.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"legalValidity":{"entryIntoForce":{"status":"KNOWN","value":"2021-03-01","evidenceIds":["e10"]},"applicationFrom":{"status":"KNOWN","value":"2024-11-28","evidenceIds":["e11"],"note":"Date of the current wording of the article according to the Justel amendment note."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; amendments after the archived version were not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"DEPENDS_ON","target":"lk-f2d574c6-35f9-462d-9f56-69c7c93e64c9","evidenceIds":["e1"],"note":"Category 1 is defined in art. 18."},{"type":"DEPENDS_ON","target":"lk-ad1b4ac6-c5e6-4481-94ce-0dfa0057dc64","evidenceIds":["e2"],"note":"Distances are measured from the reference point of art. 5."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### walloon-worksite-signalling-decree-2020 p-0369eace5c5d6223d7b7cccd (context by lk-33d30d1c-1af4-4f11-8643-afda8253d24f)

```text
Art. 50. De in artikel 46 bedoelde signalisatie van het einde van het werk is van toepassing op de werken van de 3e categorie die het verkeer weinig hinderen.
HOOFDSTUK X. - Werk van 4e categorie waarbij de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen het trottoir of fietspad moeten verlaten, zonder op de rijbaan te komen
Afdeling 1. - Signalisatie vóór de werken
```

### walloon-worksite-signalling-decree-2020 p-be8dd1174233b80ad0bd0a5a (cited by lk-33d30d1c-1af4-4f11-8643-afda8253d24f)

```text
Art. 51. Een verkeersbord A31 aangevuld met een afstandsonderbord wordt geplaatst op 50 m vóór het begin van de werken van 4e categorie waarbij de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen het trottoir of fietspad moeten verlaten, zonder op de rijbaan te komen
Afdeling 2. - Signalisatie aan het begin van het werk
```

### walloon-worksite-signalling-decree-2020 p-0872781f185ddbad4e2107b9 (cited by lk-33d30d1c-1af4-4f11-8643-afda8253d24f)

```text
Art. 52. Een inrichting bedoeld in bijlage 4 moet aan het begin van de werken over de gehele breedte van de werken van 4e categorie worden geplaatst, waarbij de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen het trottoir of fietspad moeten verlaten, zonder op de rijbaan te komen Op die inrichting is ten minste één lamp geplaatst.
Afdeling 3. - Zijdelingse signalisatie
```

### walloon-worksite-signalling-decree-2020 p-9ea844d37269a374b97995ea (cited by lk-33d30d1c-1af4-4f11-8643-afda8253d24f)

```text
Art. 53. Langsheen het volledige werk van 4e categorie waarbij de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen het trottoir of fietspad moeten verlaten, zonder op de rijbaan te komen, wordt een gang aangebracht met dezelfde breedte als het onderbroken pad.
Wanneer dit vanwege de configuratie van de plaatsgesteldheid niet mogelijk is, mag de breedte van de gang teruggebracht worden tot 1 m.
De zijdelingse afbakening die het verkeer van de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen scheidt van dat van de andere weggebruikers, wordt aangebracht en verlicht door middel van de middelen van type II bedoeld in bijlage 2.
Wanneer het niveauverschil tussen het werk en de plaats waar de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen zich bevinden meer dan 0,20 m bedraagt, wordt over de volledige lengte hetzij een voldoende stevige inrichting, hetzij een beschermnet aangebracht.
Indien dit niveauverschil minder dan 0,20 m bedraagt, worden de verkeerskegels van type IId bedoeld in bijlage 2 gebruikt. Zij worden ten hoogste op 5 m van elkaar geplaatst.
De zijdelingse signalisatie wordt op gepaste manier verlicht.
Afdeling 4. - Signalisatie van het einde van het werk
```

### walloon-worksite-signalling-decree-2020 p-d27fe2d53e57eb810eafce51 (context by lk-33d30d1c-1af4-4f11-8643-afda8253d24f)

```text
Art. 54. Het verkeersbord F47 wordt geplaatst op ongeveer 25 m voorbij het einde van het werk van 4e categorie, waarbij de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen het trottoir of fietspad moeten verlaten, zonder op de rijbaan te komen of voorbij het laatste afbakeningsmiddel.
Het bord waarop in het geel, op een zwarte achtergrond, de naam staat van de verantwoordelijke voor de signalisatie en diens telefoonnummer, wordt maximum 30 m na afloop van het werk geplaatst. De letters en cijfers op dit bord hebben een hoogte van ten minste 0,06 m.
HOOFDSTUK XI. - Werk van 4e categorie waarbij de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen het trottoir of fietspad niet moeten verlaten
```

### walloon-road-supervision-signalling-decree-2007-12-19-fr p-50bf46de0b08edf3b68131b9 (context by lk-33d30d1c-1af4-4f11-8643-afda8253d24f, lk-3664a722-4364-4dd6-92d4-913fe2d04ba8, lk-3e068617-1ede-4e16-86ae-c75e2000bb60, lk-49029b87-510d-4139-a8ec-2843b3f8a47b, lk-4e35447f-196b-46da-bd7c-312d9e7e6229, lk-4efa1a27-de38-4a99-8056-59082053c66b, lk-51b4dae5-ca4f-4b1f-ad09-49ee198af8d3, lk-573d05ae-19e4-4d39-8bdb-321d0451a3cd, lk-68706600-f7e7-4dca-b037-3ec9b218a030, lk-6a9298e1-6304-4f2a-b2ed-74073663fd07)

```text
Art. 9. [1 Le placement des signaux routiers qui imposent une obligation ou qui marquent une interdiction incombe à l'autorité qui a pris la mesure. Toute autre signalisation incombe à l'autorité qui a la gestion de la voirie.
Par dérogation à l'alinéa 1er, le placement des signaux routiers formalisant les règlements complémentaires arrêtés en vertu de l'article 2, 2° et 3°, et de l'article 5, alinéa 3, incombe à l'autorité qui a la gestion de la voirie.]1
----------
(1)<Inséré par DRW 2018-07-17/04, art. 89, 004; En vigueur : 01-01-2019>
CHAPITRE VI. [1 - La signalisation des obstacles et des chantiers]1
----------
(1)<Inséré par DRW 2018-07-17/04, art. 89, 004; En vigueur : 01-01-2019>
```

### walloon-road-supervision-signalling-decree-2007-12-19-fr p-c5c5255fe54fb54356153af5 (cited by lk-33d30d1c-1af4-4f11-8643-afda8253d24f, lk-3664a722-4364-4dd6-92d4-913fe2d04ba8, lk-3e068617-1ede-4e16-86ae-c75e2000bb60, lk-49029b87-510d-4139-a8ec-2843b3f8a47b, lk-4e35447f-196b-46da-bd7c-312d9e7e6229, lk-4efa1a27-de38-4a99-8056-59082053c66b, lk-51b4dae5-ca4f-4b1f-ad09-49ee198af8d3, lk-573d05ae-19e4-4d39-8bdb-321d0451a3cd, lk-68706600-f7e7-4dca-b037-3ec9b218a030, lk-6a9298e1-6304-4f2a-b2ed-74073663fd07)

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

### walloon-road-supervision-signalling-decree-2007-12-19-fr p-6503517099f8168cf958f953 (context by lk-33d30d1c-1af4-4f11-8643-afda8253d24f, lk-3664a722-4364-4dd6-92d4-913fe2d04ba8, lk-3e068617-1ede-4e16-86ae-c75e2000bb60, lk-49029b87-510d-4139-a8ec-2843b3f8a47b, lk-4e35447f-196b-46da-bd7c-312d9e7e6229, lk-4efa1a27-de38-4a99-8056-59082053c66b, lk-51b4dae5-ca4f-4b1f-ad09-49ee198af8d3, lk-573d05ae-19e4-4d39-8bdb-321d0451a3cd, lk-68706600-f7e7-4dca-b037-3ec9b218a030, lk-6a9298e1-6304-4f2a-b2ed-74073663fd07)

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

### walloon-worksite-signalling-decree-2020 p-f70259084ced33af36e87607 (context by lk-33d30d1c-1af4-4f11-8643-afda8253d24f, lk-3664a722-4364-4dd6-92d4-913fe2d04ba8, lk-3e068617-1ede-4e16-86ae-c75e2000bb60, lk-49029b87-510d-4139-a8ec-2843b3f8a47b, lk-4e35447f-196b-46da-bd7c-312d9e7e6229, lk-4efa1a27-de38-4a99-8056-59082053c66b, lk-51b4dae5-ca4f-4b1f-ad09-49ee198af8d3, lk-573d05ae-19e4-4d39-8bdb-321d0451a3cd, lk-68706600-f7e7-4dca-b037-3ec9b218a030, lk-6a9298e1-6304-4f2a-b2ed-74073663fd07)

```text
Art. 72. Het ministerieel besluit van 7 mei 1999 betreffende het signaleren van werken en verkeersbelemmeringen op de openbare weg wordt opgeheven.
```

### walloon-worksite-signalling-decree-2020 p-70e9d5bce4b787b270be14a3 (cited by lk-33d30d1c-1af4-4f11-8643-afda8253d24f, lk-3664a722-4364-4dd6-92d4-913fe2d04ba8, lk-3e068617-1ede-4e16-86ae-c75e2000bb60, lk-49029b87-510d-4139-a8ec-2843b3f8a47b, lk-4e35447f-196b-46da-bd7c-312d9e7e6229, lk-4efa1a27-de38-4a99-8056-59082053c66b, lk-51b4dae5-ca4f-4b1f-ad09-49ee198af8d3, lk-573d05ae-19e4-4d39-8bdb-321d0451a3cd, lk-68706600-f7e7-4dca-b037-3ec9b218a030, lk-6a9298e1-6304-4f2a-b2ed-74073663fd07)

```text
Art. 73. Dit besluit treedt in werking op 1 maart 2021.
Bij wijze van overgangsmaatregel kunnen voor de toelatingen die overeenkomstig artikel 78.1.1. van de Wegcode of artikel 10, § 2, van het decreet van 19 december 2007 zijn afgeleverd vóór de inwerkingtreding van dit besluit, de signalisatie van werken, met uitzondering van werken van 1e categorie, worden geplaatst overeenkomstig het ministerieel besluit van 7 mei 1999 betreffende het signaleren van werken en verkeersbelemmeringen op de openbare weg.
```

### walloon-worksite-signalling-decree-2020 p-dd0a394e64a459594b089656 (context by lk-33d30d1c-1af4-4f11-8643-afda8253d24f, lk-3664a722-4364-4dd6-92d4-913fe2d04ba8, lk-3e068617-1ede-4e16-86ae-c75e2000bb60, lk-49029b87-510d-4139-a8ec-2843b3f8a47b, lk-4e35447f-196b-46da-bd7c-312d9e7e6229, lk-4efa1a27-de38-4a99-8056-59082053c66b, lk-51b4dae5-ca4f-4b1f-ad09-49ee198af8d3, lk-573d05ae-19e4-4d39-8bdb-321d0451a3cd, lk-68706600-f7e7-4dca-b037-3ec9b218a030, lk-6a9298e1-6304-4f2a-b2ed-74073663fd07)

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

### walloon-worksite-signalling-decree-2020 p-948ba31ead883ce38531bb42 (cited by lk-3664a722-4364-4dd6-92d4-913fe2d04ba8, lk-51b4dae5-ca4f-4b1f-ad09-49ee198af8d3)

```text
Art. 67. De op een werk van 6e categorie aanwezige deelnemers in de werk-, signalisatie- en voorsignalisatievoertuigen zijn uitgerust met een toestel dat hen in staat stelt mondeling en gelijktijdig met elkaar te communiceren.
Afdeling 2. - Werken van 6e categorie uitgevoerd geheel of gedeeltelijk op de rijbaan of op het fietspad en op minder dan 0,50 m van de rand ervan.
```

### walloon-worksite-signalling-decree-2020 p-825b96195398292e33b87c4b (cited by lk-3664a722-4364-4dd6-92d4-913fe2d04ba8, lk-51b4dae5-ca4f-4b1f-ad09-49ee198af8d3)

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

### walloon-worksite-signalling-decree-2020 p-061b8a5dd8cc7c107e90a36c (context by lk-3664a722-4364-4dd6-92d4-913fe2d04ba8)

```text
Art. 69.Voertuigen van de 6e categorie die worden gebruikt voor de signalisatie van werken van 6e categorie uitgevoerd buiten de rijbaan en op minder dan 0,50 m van de rand ervan, moeten zijn uitgerust overeenkomstig de bepalingen van artikel 68, afhankelijk van de toegestane maximumsnelheid.
Het in artikel 68, § 2 bedoelde voorsignalisatievoertuig, waarin de in bijlage 3 bedoelde kaderinrichting van het type II is opgenomen, is echter niet vereist. In dit geval mag het signalisatievoertuig niet zijn uitgerust met een verkeersbord C43 dat de snelheid beperkt tot 90 km/h.
----------
(1) niet in nederlandse versieHOOFDSTUK XIX. [1 Signalisatie van containers en verkeersbelemmeringen geplaatst op de openbare weg ]1
----------
(1)<BWG 2024-06-06/35, art. 30, 002; Inwerkingtreding : 28-11-2024>
```

### walloon-worksite-signalling-decree-2020 p-d53d5699178bf2a77fe10029 (context by lk-3e068617-1ede-4e16-86ae-c75e2000bb60)

```text
Art. 34. De in artikel 30 bedoelde signalisatie van het einde van het werk is van toepassing op werken van eerste categorie op de andere openbare wegen die het verkeer weinig hinderen.
HOOFDSTUK VI. - Werken van 2e categorie die het verkeer sterk hinderen
Afdeling 1. - Signalisatie vóór de werken
```

### walloon-worksite-signalling-decree-2020 p-79c91353db83aceb316b4a61 (cited by lk-3e068617-1ede-4e16-86ae-c75e2000bb60)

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

### walloon-worksite-signalling-decree-2020 p-eacd28d115750989af3d293a (context by lk-3e068617-1ede-4e16-86ae-c75e2000bb60)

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

### walloon-worksite-signalling-decree-2020 p-fc3b42fbad7322320da1c863 (context by lk-49029b87-510d-4139-a8ec-2843b3f8a47b)

```text
Art. 42. De in artikel 38 bedoelde signalisatie van het einde van het werk is van toepassing op werken van 2e categorie die het verkeer weinig hinderen.
HOOFDSTUK VIII. - Werken van 3e categorie die het verkeer sterk hinderen
Afdeling 1. - Signalisatie vóór de werken
```

### walloon-worksite-signalling-decree-2020 p-550eb15a38239f86431e3e8d (cited by lk-49029b87-510d-4139-a8ec-2843b3f8a47b, lk-68706600-f7e7-4dca-b037-3ec9b218a030)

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

### walloon-worksite-signalling-decree-2020 p-b03eb1351327424a04d44b0e (cited by lk-49029b87-510d-4139-a8ec-2843b3f8a47b, lk-68706600-f7e7-4dca-b037-3ec9b218a030)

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

### walloon-worksite-signalling-decree-2020 p-b8da5281d96a95417861c90b (context by lk-49029b87-510d-4139-a8ec-2843b3f8a47b)

```text
Art. 46. Het verkeersbord F47 en de verkeersborden die het einde van een verbod aanduiden, worden geplaatst op maximum 25 m voorbij het einde van werken van 3e categorie die het verkeer sterk hinderen of voorbij het laatste afbakeningsmiddel.
Het bord waarop in het geel, op een zwarte achtergrond, de naam staat van de verantwoordelijke voor de signalisatie en diens telefoonnummer, wordt maximum 50 m na afloop van het werk geplaatst. De letters en cijfers op dit bord hebben een hoogte van ten minste 0,06 m.
HOOFDSTUK IX. - Werken van 3e categorie die het verkeer weinig hinderen
Afdeling 1. - Signalisatie vóór de werken
```

### walloon-worksite-signalling-decree-2020 p-af6ce3c4393e6c9fa9ab3f11 (cited by lk-49029b87-510d-4139-a8ec-2843b3f8a47b, lk-68706600-f7e7-4dca-b037-3ec9b218a030)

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

### walloon-worksite-signalling-decree-2020 p-8de18d24c3ebfed499b75aae (cited by lk-49029b87-510d-4139-a8ec-2843b3f8a47b, lk-68706600-f7e7-4dca-b037-3ec9b218a030)

```text
Art. 48. Aan het begin van werken van 3e categorie die het verkeer weinig hinderen, wordt een inrichting als bedoeld in bijlage 4 geplaatst.
Indien minstens een gedeelte van het werk op de rijbaan ligt, wordt een verkeersbord D1 waarvan de pijl onder een hoek van ongeveer 45° naar beneden gericht is, geplaatst boven het hek; de onderrand van het verkeersbord bevindt zich op ten minste 1,50 m boven de grond. Boven dit verkeersbord wordt een lamp geplaatst.
Over de gehele breedte van het hek worden de lampen op een maximale afstand van 1 m van elkaar bevestigd. Het aantal lampen mag niet minder dan drie bedragen. Het aantal lampen kan niet minder dan drie zijn.
De gehele inrichting kan worden vervangen of aangevuld door een FLR-inrichting van het type III als bedoeld in bijlage 3, waarop het D1-verkeersbord is aangebracht.
Afdeling 3. - Zijdelingse signalisatie
```

### walloon-worksite-signalling-decree-2020 p-5bbc4b784641c801bd7e987b (context by lk-4e35447f-196b-46da-bd7c-312d9e7e6229)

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

### walloon-worksite-signalling-decree-2020 p-9ec2059d1a2ef087414d1a2c (cited by lk-4e35447f-196b-46da-bd7c-312d9e7e6229)

```text
Art. 2.§ 1. Ter verzekering van de veiligheid van het verkeer mag de machtiging, voorzien in artikel 10, § 2, tweede lid, van het decreet van 19 [1 december]1 2007, naast de door dit besluit opgelegde maatregelen, aanvullende verkeerstekens voorzien.
In de toelating kan worden bepaald dat de snelheidslimiet wordt aangepast aan de tijd, de positie en de activiteits- en rusttijden op de werken. In de toelating kan worden bepaald dat het signaleren op een geprogrammeerde of voorspelbare wijze wordt aangepast aan de voortgang van de werken.
De toelating moet op elk verzoek van de bevoegde overheid vertoond worden.
§ 2. De bepalingen betreffende de afmetingen en de plaatsing van de verkeerstekens en van de onderborden, voorzien in het ministerieel besluit van 11 oktober 1976, waarbij de minimumafmetingen en de bijzondere plaatsingsvoorwaarden van de verkeerstekens worden bepaald, zijn van toepassing.
----------
(1)<BWG 2024-06-06/35, art. 3, 002; Inwerkingtreding : 28-11-2024>
```

### walloon-worksite-signalling-decree-2020 p-56b8fb716d110f804377e155 (context by lk-4e35447f-196b-46da-bd7c-312d9e7e6229)

```text
Art. 3.§ 1. Het werk mag slechts beginnen wanneer de signalisatie aangebracht is.
§ 2. Deze verkeerstekens worden, overeenkomstig de bepalingen van artikel 10, § 2, vierde lid, van het decreet van 19 december 2007, verwijderd zodra de werken beëindigd zijn. Dit geldt eveneens voor het signalisatiemateriaal en voor de borden waarop in het geel, op een zwarte achtergrond, de naam staat van de verantwoordelijke voor de signalisatie en diens telefoonnummer.
§ 3. Buiten de werkuren, ondermeer 's avonds evenals gedurende de weekends en telkens als het werk voor een bepaalde tijd onderbroken wordt, worden de verkeersborden die er alsdan niet meer nodig zijn, afdoende bedekt over het gehele oppervlak of weggenomen.
De verkeerstekens worden ook aangepast aan de evolutie van het werk en de voorschriften van de toelating voorzien in artikel 10, § 2, lid 2, van het decreet van 19 [1 december]1 2007.
----------
(1)<BWG 2024-06-06/35, art. 4, 002; Inwerkingtreding : 28-11-2024>
```

### walloon-worksite-signalling-decree-2020 p-01a91e73c25f345f8a420354 (context by lk-4efa1a27-de38-4a99-8056-59082053c66b)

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

### walloon-worksite-signalling-decree-2020 p-68f803e141b406415c219f33 (cited by lk-4efa1a27-de38-4a99-8056-59082053c66b)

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

### walloon-worksite-signalling-decree-2020 p-2cb2801a44ab8afd1a4b68f3 (context by lk-4efa1a27-de38-4a99-8056-59082053c66b)

```text
Art. 61. De signalisatie bedoeld in de hoofdstukken 10 en 12 is van toepassing voor werken van 5e categorie overdag alleen op openbare wegen waar de maximum toegelaten snelheid lager is dan of gelijk aan 50 km/u, die ingeplant zijn buiten de rijbaan maar die een gevaar betekenen voor de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen. Evenwel is geen verlichting vereist.
```

### walloon-worksite-signalling-decree-2020 p-7581ab99f488e12bf2cdd249 (context by lk-51b4dae5-ca4f-4b1f-ad09-49ee198af8d3)

```text
Art. 66. Bij stilstaande werkzaamheden op een werk van 6e categorie worden tussen het signalisatievoertuig en het werkvoertuig en aan de rechterkant van het werkgebied verkeerskegels van het in bijlage 2 bedoelde type IId geplaatst om zijdelingse bescherming te bieden en dit gebied zowel in de lengte- als in de dwarsrichting af te bakenen.
De afstand tussen in de lengterichting geplaatste kegels bedraagt maximaal 12,50 m buiten de bebouwde kom en 5 m binnen de bebouwde kom.
Bij stilstaande werkzaamheden mogen de bestuurders van de signalisatie- en voorsignalisatievoertuigen zich tijdens de werkzaamheden niet in hun voertuig bevinden.
In geval van mobiele interventie zijn kegels niet toegestaan.
```

### walloon-worksite-signalling-decree-2020 p-9f0564062b04625a8c7e15c3 (context by lk-573d05ae-19e4-4d39-8bdb-321d0451a3cd)

```text
Art. 26. De in de artikelen 21 tot 23 bedoelde zijdelingse signalisatie is van toepassing op werken van 1e categorie op de andere openbare wegen die het verkeer sterk hinderen.
HOOFDSTUK IV. - Werken van 1e categorie op autosnelwegen die het verkeer weinig hinderen
Afdeling 1. - Signalisatie vóór de werken
```

### walloon-worksite-signalling-decree-2020 p-64908e6d6c793104815fdcca (cited by lk-573d05ae-19e4-4d39-8bdb-321d0451a3cd)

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

### walloon-worksite-signalling-decree-2020 p-28a2799318ac3073d4b6a988 (context by lk-573d05ae-19e4-4d39-8bdb-321d0451a3cd)

```text
Art. 28.Om veiligheidsredenen wordt een zone van minstens 100 m lang, bekend als de bufferzone, vóór de interventiezone van de werken van de 1ste categorie ingericht op een autosnelweg met weinig verkeershinder.
De toegang tot de bufferzone is verboden voor al het personeel en mag niet worden gebruikt voor het deponeren van apparatuur of materiaal.
[1 Tijdens werken die meer dan 7 dagen duren, worden er tijdelijke lengtemarkeringen aangebracht om elke rijstrook aan te geven die wordt omgeleid of verkleind wanneer de betreffende verkeersrichting meerdere rijstroken omvat]1.
----------
(1)<BWG 2024-06-06/35, art. 16, 002; Inwerkingtreding : 28-11-2024>
Afdeling 3. - Zijdelingse signalisatie
```

### walloon-worksite-signalling-decree-2020 p-e9ef99be37047537ec613503 (context by lk-68706600-f7e7-4dca-b037-3ec9b218a030)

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

### walloon-worksite-signalling-decree-2020 p-e9b94ad34ddb4c3a52767d5e (context by lk-68706600-f7e7-4dca-b037-3ec9b218a030)

```text
Art. 49. De in artikel 45 bedoelde zijdelingse signalisatie is van toepassing op de werken van 3e categorie die het verkeer weinig hinderen.
Afdeling 4. - Signalisatie van het einde van het werk
```

### walloon-worksite-signalling-decree-2020 p-c539a44171a080966995fcc4 (context by lk-6a9298e1-6304-4f2a-b2ed-74073663fd07)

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

### walloon-worksite-signalling-decree-2020 p-87fc31bd42327643e7953d71 (cited by lk-6a9298e1-6304-4f2a-b2ed-74073663fd07)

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

### walloon-worksite-signalling-decree-2020 p-af6dc1d5055a69b1f4426d3a (context by lk-6a9298e1-6304-4f2a-b2ed-74073663fd07)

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

