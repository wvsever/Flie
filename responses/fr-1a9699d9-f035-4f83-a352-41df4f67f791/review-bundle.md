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
  "seconds": 11.7,
  "detail": "run by the remote factory executor at c2e78d46a48a1e18a6169b5e519fb09e2ffb5e09"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.9,
  "detail": "run by the remote factory executor at c2e78d46a48a1e18a6169b5e519fb09e2ffb5e09"
 }
]
```

## lk-0cb75c4b-bce6-4c83-a7e8-b6ad4e8118ec

- inputSha256: `188072ec3a2b91e1e8eb1b9266bee231ad8f4aae652f9328374b73172614291d`
- dependencyDigests: `{"lk-9adfd369-7069-4083-bdf5-47bd64ee8c07": "053fed52eeb76cdb056721b7343d9832416befa3e1603e27dc78ce5fc3331d1b"}`
- passages: gazette-1999-05-21-works-signalling-annexes/p-fe92a0dae3019b6b5e8f0765 (context), gazette-1999-05-21-works-signalling-annexes/p-c545f8a5c2e7f2eaa0c373cb (cited), gazette-1999-05-21-works-signalling-annexes/p-c81efdf71928faffcbc33b91 (cited), gazette-1999-05-21-works-signalling-annexes/p-be33f0ce8664a4fe4ceca007 (cited), gazette-1999-05-21-works-signalling-annexes/p-2b5d804f324a3533c929530e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0cb75c4b-bce6-4c83-a7e8-b6ad4e8118ec","kind":"obligation","title":"Ministerial decree of 7 May 1999 on signalling works, art. 7.1.2 (category 6 mobile works on roads above 50 up to 90 km/h; Gazette 21 May 1999): in addition to the art. 7.1.1 equipment, the works vehicle carries a D1 sign of at least 0.70 m showing the mandatory direction, and an F21 sign of at least 0.60 m x 0.40 m in its middle where traffic may pass on both sides, facing the traffic and where possible at least 1.50 m high","jurisdiction":"BE","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-c545f8a5c2e7f2eaa0c373cb","quote":"Art. 7. Chantiers de 6ème catégorie."},{"id":"e2","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-c545f8a5c2e7f2eaa0c373cb","quote":"7.1. Chantiers réalisés totalement ou en partie sur la chaussée et/ou"},{"id":"e3","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-c545f8a5c2e7f2eaa0c373cb","quote":"sur la piste cyclable et à moins de 0,50 m du bord de celle-ci."},{"id":"e4","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-c81efdf71928faffcbc33b91","quote":"7.1.2° De plus, si la vitesse maximale autorisée est supérieure à"},{"id":"e5","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-c81efdf71928faffcbc33b91","quote":"50 km/h et inférieure ou égale à 90 km/h, un signal D1, dont la flèche"},{"id":"e6","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-c81efdf71928faffcbc33b91","quote":"est placé. Si la circulation est admise de part et d’autre du véhicule, un"},{"id":"e7","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-c81efdf71928faffcbc33b91","quote":"signal F21 est placé au milieu du véhicule. Ces signaux sont dirigés vers"},{"id":"e8","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-c81efdf71928faffcbc33b91","quote":"le trafic concerné et placés, dans la mesure du possible, à une hauteur"},{"id":"e9","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-c81efdf71928faffcbc33b91","quote":"minimale de 1,50 m. Le signal D1 a un diamètre minimal de 0,70 m. Le"},{"id":"e10","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-c81efdf71928faffcbc33b91","quote":"signal F21 a une dimension minimale de 0,60 m x 0,40 m."},{"id":"e11","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-be33f0ce8664a4fe4ceca007","quote":"7.3. S’il n’est pas possible de munir le véhicule utilisé sur le chantier"},{"id":"e12","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-be33f0ce8664a4fe4ceca007","quote":"de l’équipement prévu ci-dessus, il est accompagné d’un véhicule de"}],"actor":{"text":"Whoever carries out category 6 (mobile) works with a works vehicle on such roads.","evidenceIds":["e1"]},"action":{"text":"Place on the works vehicle, in addition to the art. 7.1.1 equipment ('de plus'), a D1 sign with its arrow at about 45° showing the mandatory direction, and an F21 sign in the middle of the vehicle where traffic is allowed on both sides of it.","evidenceIds":["e4","e5","e6","e7"]},"conditions":[{"text":"Applies to works wholly or partly on the carriageway and/or the cycle path and less than 0.50 m from its edge, on public roads where the maximum authorised speed is above 50 km/h and at most 90 km/h.","evidenceIds":["e2","e3","e4","e5"]}],"exceptions":[{"text":"If the works vehicle cannot be fitted with the equipment above, it is accompanied by a safety vehicle carrying that equipment (art. 7.3).","evidenceIds":["e11","e12"]}],"quantities":[{"text":"D1 diameter at least 0.70 m; F21 at least 0.60 m x 0.40 m; both facing the traffic concerned and where possible at least 1.50 m high.","evidenceIds":["e8","e9","e10"]}],"limitations":["Source: Official Gazette of 21 May 1999 (gazette-1999-05-21-works-signalling-annexes, archived PDF of the whole issue). The Poppler layout extraction prints the French and Dutch columns side by side on one line, so each quotation is a fragment of one column; both language versions are authentic. This is the wording as first published, not a consolidated text.","The Justel consolidation of the ministerial decree of 7 May 1999 (road-works-signalling-ministerial-decree-1999, text updated to 11 February 2021) shows the same wording with no later amendment, entry into force on 1 July 1999 and a repeal for the Walloon Region from 1 March 2021 (Walloon government decree of 16 December 2020, art. 72). Per the regulatory register, art. 55 of the Flemish traffic regulation of 19 July 2024 takes the place of art. 78 of the 1975 Road Code from 1 June 2027 and whether this ministerial decree survives in Flanders is unknown; no Brussels replacement is saved. Force in each region on 9 December 2026 was not verified.","Art. 73, second paragraph, of the Walloon government decree of 16 December 2020 (walloon-worksite-signalling-decree-2020) lets the signalling of works other than category 1 works under authorisations issued before 1 March 2021 (Road Code art. 78.1.1 or art. 10, § 2, of the decree of 19 December 2007) still be placed under this decree; see lk-f684bb25-24b0-442d-81e4-9f1528aacaf9.","Annexes 1 to 4 (additional panels, beacons, signalling devices and the barrier) are drawings that the text extraction does not capture; the types they define (for example type I or II of annex 2) must be read in the original images.","The archived PDF is a whole Gazette issue that also holds individual appointments and company notices with personal data (an earlier copy pinned in the risk register); nothing from those pages is used here.","For Flie: a site record could carry, as the company's own entries, the works category, the signalling authorisation and the name and telephone number shown on the signalling panel; Flie should not decide the category, the distances or whether the signalling is sufficient, and the authorisation of the mayor or road authority may require more.","Road maintenance vehicles whose size and structure do not allow the art. 7 signalling need only the reduced equipment of art. 7.5, stated in lk-4bd1d4f4-5a25-48f2-8acf-2ad1d9020e09.","LR5 improvement 2026-12-24: split from the compound record lk-cb40d343-1559-4359-9d51-a88bb8cf3523, which two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-da3b7a633a032ff694971f8c) found joined independently amendable rules with their own triggers; this record states the additional D1 and F21 signs of art. 7.1.2 with their sizes (claude-w25-rev-a f3, claude-w25-rev-b f2). Quotations re-checked against the archived Gazette text.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-cb40d343-1559-4359-9d51-a88bb8cf3523","evidenceIds":["e4"],"note":"Atomic successor: art. 7.1.2 (roads above 50 up to 90 km/h)."},{"type":"DEPENDS_ON","target":"lk-9adfd369-7069-4083-bdf5-47bd64ee8c07","evidenceIds":["e4"],"note":"'De plus' (in addition): the D1 and F21 signs are added to the art. 7.1.1 equipment stated in the target."}]}
```

## lk-452e9784-44b3-46c1-b228-00a94cebaa3a

- inputSha256: `f8b2382afee2ffe9b6dfbdaf2495dcc1a85ed2320e2167ba2163a499d5c697bd`
- dependencyDigests: `{}`
- passages: gazette-1999-05-21-works-signalling-annexes/p-2d82e6bc6c0281869adb73c7 (context), gazette-1999-05-21-works-signalling-annexes/p-6ae3b66b74e5c5141ee5f802 (cited), gazette-1999-05-21-works-signalling-annexes/p-358d5d5aeee477c8ed7d255b (cited), gazette-1999-05-21-works-signalling-annexes/p-3c2e457e9d1161d6c5ca4977 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-452e9784-44b3-46c1-b228-00a94cebaa3a","kind":"obligation","title":"Ministerial decree of 7 May 1999 on signalling works, art. 5.1 (category 4 works that force pedestrians, cyclists and moped riders off the pavement or cycle path without using the carriageway; Gazette 21 May 1999): A31 with additional panel 50 m before the works, an annex 4 device with at least one amber flashing light, a corridor of at least 1.50 m or 2 m (exceptionally 1 m) separated by lit type II annex 2 beacons, a solid device or protective net where the level difference exceeds 0.20 m, otherwise type II cones at most 5 m apart and at least 0.40 m high, lateral lighting with white or yellowish lamps, and F47 about 25 m beyond the end","jurisdiction":"BE","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-6ae3b66b74e5c5141ee5f802","quote":"Art. 5. Chantiers de 4ème catégorie."},{"id":"e2","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-6ae3b66b74e5c5141ee5f802","quote":"5.1. L’emplacement du chantier oblige les piétons, les conducteurs de"},{"id":"e3","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-6ae3b66b74e5c5141ee5f802","quote":"piste cyclable, sans emprunter la chaussée."},{"id":"e4","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-6ae3b66b74e5c5141ee5f802","quote":"l’annexe 1 au présent arrêté, est placé à 50 m du début du chantier."},{"id":"e5","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-6ae3b66b74e5c5141ee5f802","quote":"un dispositif de l’annexe 4 au présent arrêté doit être placé au début"},{"id":"e6","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-6ae3b66b74e5c5141ee5f802","quote":"du chantier. Au moins un feu jaune-orange clignotant doit être placé sur"},{"id":"e7","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-6ae3b66b74e5c5141ee5f802","quote":"a) Le long du chantier, un couloir est aménagé :"},{"id":"e8","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-6ae3b66b74e5c5141ee5f802","quote":"- d’au moins 1,50 m lorsqu’une seule de ces catégories d’usagers doit"},{"id":"e9","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-6ae3b66b74e5c5141ee5f802","quote":"- d’au moins 2 m lorsque tant les piétons que les cyclistes et les"},{"id":"e10","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-6ae3b66b74e5c5141ee5f802","quote":"possible, la largeur du couloir peut être réduite à 1 m."},{"id":"e11","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-358d5d5aeee477c8ed7d255b","quote":"autres usagers, est réalisé par un des dispositifs du type II de l’annexe 2"},{"id":"e12","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-358d5d5aeee477c8ed7d255b","quote":"S’il est fait usage de cônes de trafic, ils ont une hauteur minimale de"},{"id":"e13","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-358d5d5aeee477c8ed7d255b","quote":"c) Lorsque la différence de niveau entre le chantier et l’endroit où les"},{"id":"e14","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-358d5d5aeee477c8ed7d255b","quote":"trouvent, est de plus de 0,20 m, soit un dispositif suffisamment solide,"},{"id":"e15","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-358d5d5aeee477c8ed7d255b","quote":"Si cette différence de niveau est inférieure à 0,20 m, il est fait usage"},{"id":"e16","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-358d5d5aeee477c8ed7d255b","quote":"Ils sont espacés au maximum de 5 m."},{"id":"e17","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-358d5d5aeee477c8ed7d255b","quote":"Ils ont une hauteur minimale de 0,40 m."},{"id":"e18","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-358d5d5aeee477c8ed7d255b","quote":"d) La signalisation latérale est éclairée de manière adéquate au moyen"},{"id":"e19","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-358d5d5aeee477c8ed7d255b","quote":"a) Le signal F47 est placé à 25 m environ au-delà de la fin du chantier"}],"actor":{"text":"Whoever signals category 4 works (outside the carriageway but dangerous for pedestrians, cyclists and moped riders) where art. 5.1 applies.","evidenceIds":["e1","e2"]},"action":{"text":"Place the advance sign, the start device, the corridor with its separation and the lateral protection of art. 5.1, light the lateral signalling adequately with white or yellowish lamps and place the F47 end sign.","evidenceIds":["e4","e5","e7","e18","e19"]},"conditions":[{"text":"Art. 5.1 applies where the works force pedestrians, cyclists and riders of two-wheeled mopeds to leave the pavement or cycle path without using the carriageway.","evidenceIds":["e2","e3"]},{"text":"The lateral separation between these users and other traffic is made with type II annex 2 beacons and adequately lit; traffic cones used for it are at least 0.40 m high.","evidenceIds":["e11","e12"]},{"text":"Where the level difference between the works and the users' path exceeds 0.20 m, a sufficiently solid device or a protective net is placed over the whole length; below 0.20 m type II annex 2 cones are used.","evidenceIds":["e13","e14","e15"]}],"exceptions":[{"text":"In exceptional circumstances of the place where the full width is not possible, the corridor may be reduced to 1 m.","evidenceIds":["e10"]}],"quantities":[{"text":"A31 with a type I annex 1 additional panel 50 m before the start of the works; at least one amber flashing light on the start device.","evidenceIds":["e4","e6"]},{"text":"Corridor at least 1.50 m for one category of users, at least 2 m where pedestrians, cyclists and moped riders all use it.","evidenceIds":["e8","e9"]},{"text":"Cones at most 5 m apart and at least 0.40 m high; F47 about 25 m beyond the end of the works or after the last beacon.","evidenceIds":["e16","e17","e19"]}],"limitations":["Source: Official Gazette of 21 May 1999 (gazette-1999-05-21-works-signalling-annexes, archived PDF of the whole issue). The Poppler layout extraction prints the French and Dutch columns side by side on one line, so each quotation is a fragment of one column; both language versions are authentic. This is the wording as first published, not a consolidated text.","The Justel consolidation of the ministerial decree of 7 May 1999 (road-works-signalling-ministerial-decree-1999, text updated to 11 February 2021) shows the same wording with no later amendment, entry into force on 1 July 1999 and a repeal for the Walloon Region from 1 March 2021 (Walloon government decree of 16 December 2020, art. 72). Per the regulatory register, art. 55 of the Flemish traffic regulation of 19 July 2024 takes the place of art. 78 of the 1975 Road Code from 1 June 2027 and whether this ministerial decree survives in Flanders is unknown; no Brussels replacement is saved. Force in each region on 9 December 2026 was not verified.","Art. 73, second paragraph, of the Walloon government decree of 16 December 2020 (walloon-worksite-signalling-decree-2020) lets the signalling of works other than category 1 works under authorisations issued before 1 March 2021 (Road Code art. 78.1.1 or art. 10, § 2, of the decree of 19 December 2007) still be placed under this decree; see lk-f684bb25-24b0-442d-81e4-9f1528aacaf9.","Annexes 1 to 4 (additional panels, beacons, signalling devices and the barrier) are drawings that the text extraction does not capture; the types they define (for example type I or II of annex 2) must be read in the original images.","The archived PDF is a whole Gazette issue that also holds individual appointments and company notices with personal data (an earlier copy pinned in the risk register); nothing from those pages is used here.","The yellow-on-black name and telephone panel of category 4 works (about 30 m, letters at least 0.06 m) is stated in lk-00efb3a4-c598-43e2-b6bb-e27906eea4d5; art. 6.4 applies art. 5 to category 5 daylight works off the carriageway without the lighting duty (lk-76337821-244e-43b9-8ee9-336b82f17a63).","For Flie: a site record could carry, as the company's own entries, the works category, the signalling authorisation and the name and telephone number shown on the signalling panel; Flie should not decide the category, the distances or whether the signalling is sufficient, and the authorisation of the mayor or road authority may require more.","LR5 improvement 2026-12-24: split from the compound record lk-94099822-b5fb-4d1f-b7ff-c38e33ac50ca, which two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-da3b7a633a032ff694971f8c) found joined independently amendable rules with their own triggers; this record states the art. 5.1 regime (users must leave the pavement or cycle path); art. 5.2 is in lk-f74d15f1-dd26-485a-b540-f56eba0b8d07 and art. 5.3 in lk-9e8f9663-f660-440e-8e85-dfc5b3e7546c. Quotations re-checked against the archived Gazette text.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-94099822-b5fb-4d1f-b7ff-c38e33ac50ca","evidenceIds":["e2"],"note":"Atomic successor: art. 5.1 (users must leave the pavement or cycle path)."}]}
```

## lk-4bd1d4f4-5a25-48f2-8acf-2ad1d9020e09

- inputSha256: `68b5044e09d7f9f786d5326247389423f882942732b2af7b913b6d25cf9e1cef`
- dependencyDigests: `{"lk-0cb75c4b-bce6-4c83-a7e8-b6ad4e8118ec": "188072ec3a2b91e1e8eb1b9266bee231ad8f4aae652f9328374b73172614291d", "lk-9adfd369-7069-4083-bdf5-47bd64ee8c07": "053fed52eeb76cdb056721b7343d9832416befa3e1603e27dc78ce5fc3331d1b", "lk-a7bf7200-b6cb-43dd-9565-342ff5fd98b3": "c735d67e5a2c531226804059db12bbdc664e4bf4a76610dd4bd46f1a69559093"}`
- passages: gazette-1999-05-21-works-signalling-annexes/p-fe92a0dae3019b6b5e8f0765 (context), gazette-1999-05-21-works-signalling-annexes/p-c545f8a5c2e7f2eaa0c373cb (cited), gazette-1999-05-21-works-signalling-annexes/p-c81efdf71928faffcbc33b91 (context), gazette-1999-05-21-works-signalling-annexes/p-be33f0ce8664a4fe4ceca007 (cited), gazette-1999-05-21-works-signalling-annexes/p-2b5d804f324a3533c929530e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4bd1d4f4-5a25-48f2-8acf-2ad1d9020e09","kind":"exception","title":"Ministerial decree of 7 May 1999 on signalling works, art. 7.5 (Gazette 21 May 1999): road maintenance vehicles whose size and structure do not allow the signalling art. 7 requires are equipped with at least two amber flashing lights on top and an A31 sign with a side of at least 0.40 m","jurisdiction":"BE","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-c545f8a5c2e7f2eaa0c373cb","quote":"Art. 7. Chantiers de 6ème catégorie."},{"id":"e2","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-be33f0ce8664a4fe4ceca007","quote":"7.5. Les véhicules d’entretien de la voirie dont le gabarit et la"},{"id":"e3","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-be33f0ce8664a4fe4ceca007","quote":"structure ne permettent pas de placer la signalisation requise dans le"},{"id":"e4","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-be33f0ce8664a4fe4ceca007","quote":"présent article, sont équipés d’au moins deux feux jaune-orange"},{"id":"e5","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-be33f0ce8664a4fe4ceca007","quote":"clignotants placés au-dessus du véhicule et du signal A31."},{"id":"e6","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-be33f0ce8664a4fe4ceca007","quote":"Dans ce cas, le signal A31 a un côté d’au moins 0,40 m."}],"actor":{"text":"Whoever uses road maintenance vehicles for category 6 mobile works.","evidenceIds":["e1","e2"]},"action":{"text":"Equip such a vehicle with at least two amber flashing lights on top and an A31 sign, instead of the signalling art. 7 otherwise requires.","evidenceIds":["e4","e5"]},"conditions":[{"text":"Applies only to road maintenance vehicles whose size and structure do not allow the signalling required by art. 7 to be placed.","evidenceIds":["e2","e3"]}],"quantities":[{"text":"At least two amber flashing lights on top; A31 side at least 0.40 m.","evidenceIds":["e4","e6"]}],"limitations":["Source: Official Gazette of 21 May 1999 (gazette-1999-05-21-works-signalling-annexes, archived PDF of the whole issue). The Poppler layout extraction prints the French and Dutch columns side by side on one line, so each quotation is a fragment of one column; both language versions are authentic. This is the wording as first published, not a consolidated text.","The Justel consolidation of the ministerial decree of 7 May 1999 (road-works-signalling-ministerial-decree-1999, text updated to 11 February 2021) shows the same wording with no later amendment, entry into force on 1 July 1999 and a repeal for the Walloon Region from 1 March 2021 (Walloon government decree of 16 December 2020, art. 72). Per the regulatory register, art. 55 of the Flemish traffic regulation of 19 July 2024 takes the place of art. 78 of the 1975 Road Code from 1 June 2027 and whether this ministerial decree survives in Flanders is unknown; no Brussels replacement is saved. Force in each region on 9 December 2026 was not verified.","Art. 73, second paragraph, of the Walloon government decree of 16 December 2020 (walloon-worksite-signalling-decree-2020) lets the signalling of works other than category 1 works under authorisations issued before 1 March 2021 (Road Code art. 78.1.1 or art. 10, § 2, of the decree of 19 December 2007) still be placed under this decree; see lk-f684bb25-24b0-442d-81e4-9f1528aacaf9.","Annexes 1 to 4 (additional panels, beacons, signalling devices and the barrier) are drawings that the text extraction does not capture; the types they define (for example type I or II of annex 2) must be read in the original images.","The archived PDF is a whole Gazette issue that also holds individual appointments and company notices with personal data (an earlier copy pinned in the risk register); nothing from those pages is used here.","For Flie: a site record could carry, as the company's own entries, the works category, the signalling authorisation and the name and telephone number shown on the signalling panel; Flie should not decide the category, the distances or whether the signalling is sufficient, and the authorisation of the mayor or road authority may require more.","Art. 7.5 does not say how it relates to the escort alternative of art. 7.3; not settled here.","LR5 improvement 2026-12-24: split from the compound record lk-cb40d343-1559-4359-9d51-a88bb8cf3523, which two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-da3b7a633a032ff694971f8c) found joined independently amendable rules with their own triggers; this record states the art. 7.5 derogation for road maintenance vehicles that the original omitted (claude-w25-rev-a f2, claude-w25-rev-b f1). Quotations re-checked against the archived Gazette text.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-cb40d343-1559-4359-9d51-a88bb8cf3523","evidenceIds":["e2"],"note":"Atomic successor: art. 7.5 (road maintenance vehicles)."},{"type":"EXCEPTION_TO","target":"lk-9adfd369-7069-4083-bdf5-47bd64ee8c07","evidenceIds":["e3","e4"],"note":"Reduced equipment where the vehicle cannot carry the art. 7 signalling, here that of art. 7.1.1 stated in the target."},{"type":"EXCEPTION_TO","target":"lk-0cb75c4b-bce6-4c83-a7e8-b6ad4e8118ec","evidenceIds":["e3","e4"],"note":"Reduced equipment where the vehicle cannot carry the art. 7 signalling, here that of art. 7.1.2 stated in the target."},{"type":"EXCEPTION_TO","target":"lk-a7bf7200-b6cb-43dd-9565-342ff5fd98b3","evidenceIds":["e3","e4"],"note":"Reduced equipment where the vehicle cannot carry the art. 7 signalling, here that of art. 7.1.3 stated in the target."}]}
```

## lk-5fb60b2a-ed74-40bb-8e74-a030924d0528

- inputSha256: `607674b24cbd85fa3613df0bad9cb8837d21ebe552a5a84521eb5a8df2932d44`
- dependencyDigests: `{}`
- passages: gazette-1999-05-21-works-signalling-annexes/p-fe92a0dae3019b6b5e8f0765 (context), gazette-1999-05-21-works-signalling-annexes/p-c545f8a5c2e7f2eaa0c373cb (cited), gazette-1999-05-21-works-signalling-annexes/p-c81efdf71928faffcbc33b91 (context), gazette-1999-05-21-works-signalling-annexes/p-be33f0ce8664a4fe4ceca007 (cited), gazette-1999-05-21-works-signalling-annexes/p-2b5d804f324a3533c929530e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5fb60b2a-ed74-40bb-8e74-a030924d0528","kind":"obligation","title":"Ministerial decree of 7 May 1999 on signalling works, art. 7.4 (Gazette 21 May 1999): vehicles used for the winter service of roads are equipped with at least two amber flashing lights on top of the vehicle","jurisdiction":"BE","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-c545f8a5c2e7f2eaa0c373cb","quote":"Art. 7. Chantiers de 6ème catégorie."},{"id":"e2","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-be33f0ce8664a4fe4ceca007","quote":"7.4. Les véhicules utilisés pour la viabilité hivernale des routes sont"},{"id":"e3","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-be33f0ce8664a4fe4ceca007","quote":"équipés d’au moins deux feux jaune-orange clignotants placés au-dessus"},{"id":"e4","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-be33f0ce8664a4fe4ceca007","quote":"van de wegen in de winter worden minstens uitgerust met twee"}],"actor":{"text":"Whoever uses vehicles for the winter service of roads (keeping roads passable in winter), within art. 7 on category 6 mobile works.","evidenceIds":["e1","e2","e4"]},"action":{"text":"Equip the vehicle with at least two amber flashing lights on top.","evidenceIds":["e3"]},"quantities":[{"text":"At least two amber flashing lights on top of the vehicle.","evidenceIds":["e3"]}],"limitations":["Source: Official Gazette of 21 May 1999 (gazette-1999-05-21-works-signalling-annexes, archived PDF of the whole issue). The Poppler layout extraction prints the French and Dutch columns side by side on one line, so each quotation is a fragment of one column; both language versions are authentic. This is the wording as first published, not a consolidated text.","The Justel consolidation of the ministerial decree of 7 May 1999 (road-works-signalling-ministerial-decree-1999, text updated to 11 February 2021) shows the same wording with no later amendment, entry into force on 1 July 1999 and a repeal for the Walloon Region from 1 March 2021 (Walloon government decree of 16 December 2020, art. 72). Per the regulatory register, art. 55 of the Flemish traffic regulation of 19 July 2024 takes the place of art. 78 of the 1975 Road Code from 1 June 2027 and whether this ministerial decree survives in Flanders is unknown; no Brussels replacement is saved. Force in each region on 9 December 2026 was not verified.","Art. 73, second paragraph, of the Walloon government decree of 16 December 2020 (walloon-worksite-signalling-decree-2020) lets the signalling of works other than category 1 works under authorisations issued before 1 March 2021 (Road Code art. 78.1.1 or art. 10, § 2, of the decree of 19 December 2007) still be placed under this decree; see lk-f684bb25-24b0-442d-81e4-9f1528aacaf9.","Annexes 1 to 4 (additional panels, beacons, signalling devices and the barrier) are drawings that the text extraction does not capture; the types they define (for example type I or II of annex 2) must be read in the original images.","The archived PDF is a whole Gazette issue that also holds individual appointments and company notices with personal data (an earlier copy pinned in the risk register); nothing from those pages is used here.","For Flie: a site record could carry, as the company's own entries, the works category, the signalling authorisation and the name and telephone number shown on the signalling panel; Flie should not decide the category, the distances or whether the signalling is sufficient, and the authorisation of the mayor or road authority may require more.","Art. 7.4 does not say whether the other art. 7 equipment is also required for winter service vehicles; not settled here.","LR5 improvement 2026-12-24: split from the compound record lk-cb40d343-1559-4359-9d51-a88bb8cf3523, which two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-da3b7a633a032ff694971f8c) found joined independently amendable rules with their own triggers; this record states the art. 7.4 rule for winter service vehicles. Quotations re-checked against the archived Gazette text.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-cb40d343-1559-4359-9d51-a88bb8cf3523","evidenceIds":["e2"],"note":"Atomic successor: art. 7.4 (winter service vehicles)."}]}
```

## lk-60e5067f-1cc2-4e11-873b-e9d66123b774

- inputSha256: `c00236fdc0793da72bd2476fb0d0304c760ec85ec7e60ea5bcd4c685a172993a`
- dependencyDigests: `{}`
- passages: gazette-1999-05-21-works-signalling-annexes/p-b5f38303d781b1e33c4870de (context), gazette-1999-05-21-works-signalling-annexes/p-799b0716c296a5594799a738 (cited), gazette-1999-05-21-works-signalling-annexes/p-6de9f5236a44d627fa66a190 (context), gazette-1999-05-21-works-signalling-annexes/p-0c39dca13f7374ce97830588 (context), gazette-1999-05-21-works-signalling-annexes/p-2fb153a2790d0335b2c51943 (cited), gazette-1999-05-21-works-signalling-annexes/p-fe7f43632671ad69e38165a7 (cited), gazette-1999-05-21-works-signalling-annexes/p-7cbed7efae4cd2649f609b53 (cited), gazette-1999-05-21-works-signalling-annexes/p-5fb78e4aabd41adbba7c7986 (cited), gazette-1999-05-21-works-signalling-annexes/p-e7c965988ff729d493b9bad5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-60e5067f-1cc2-4e11-873b-e9d66123b774","kind":"obligation","title":"Ministerial decree of 7 May 1999 on signalling works, art. 3.2 (category 2 works that hardly hinder traffic, roads above 50 up to 90 km/h; Gazette 21 May 1999): A31 with additional panel at 300 m and an A31 or more suitable danger sign at 150 m, with an optional 50 km/h C43 announced at 200 m; an annex 4 device with at least three amber flashing lights at most 1.00 m apart, topped by a D1 sign at least 1.50 m high where at least part of the works is on the carriageway; lit lateral beacons at most 30 m apart; a corridor of at least 1.50 m or 2 m (exceptionally 1 m) where pedestrians, cyclists and moped riders must use the carriageway; F47 about 25 m beyond the end","jurisdiction":"BE","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-799b0716c296a5594799a738","quote":"Art. 3. Chantiers de 2ème catégorie."},{"id":"e2","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-2fb153a2790d0335b2c51943","quote":"3.2. Chantiers gênant peu la circulation."},{"id":"e3","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-2fb153a2790d0335b2c51943","quote":"telle que moins d’une bande ou moins de la largeur d’une bande de"},{"id":"e4","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-2fb153a2790d0335b2c51943","quote":"sont établis en dehors de la chaussée mais qui influencent la circulation"},{"id":"e5","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-2fb153a2790d0335b2c51943","quote":"rées à partir du dispositif placé à l’endroit où commence le chantier."},{"id":"e6","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-2fb153a2790d0335b2c51943","quote":"b) Le signal A31 est placé à 300 m et complété par un panneau"},{"id":"e7","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-2fb153a2790d0335b2c51943","quote":"c) Le signal A31 ou un signal de danger plus approprié est placé à"},{"id":"e8","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-2fb153a2790d0335b2c51943","quote":"150 m. Un signal C43 limitant la vitesse à 50 km/h peut être placé"},{"id":"e9","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-fe7f43632671ad69e38165a7","quote":"n’impose déjà avant une vitesse inférieure."},{"id":"e10","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-fe7f43632671ad69e38165a7","quote":"Ce signal C43 limitant la vitesse à 50 km/h est annoncé à 200 m par"},{"id":"e11","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-fe7f43632671ad69e38165a7","quote":"d) Le dispositif du type I de l’annexe 3 au présent arrêté peut être"},{"id":"e12","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-fe7f43632671ad69e38165a7","quote":"Un dispositif de l’annexe 4 au présent arrêté est placé au début du"},{"id":"e13","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-fe7f43632671ad69e38165a7","quote":"Si une partie du chantier au moins est aménagée sur la chaussée, un"},{"id":"e14","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-fe7f43632671ad69e38165a7","quote":"au-dessus du dispositif; son bord inférieur se trouve au moins à 1,50 m"},{"id":"e15","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-7cbed7efae4cd2649f609b53","quote":"sont fixés à une distance maximale de 1,00 m l’un de l’autre. Le nombre"},{"id":"e16","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-7cbed7efae4cd2649f609b53","quote":"de feux ne peut être inférieur à trois."},{"id":"e17","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-7cbed7efae4cd2649f609b53","quote":"Ce dispositif peut être remplacé ou complété par le dispositif du"},{"id":"e18","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-7cbed7efae4cd2649f609b53","quote":"Ces dispositifs de balisage sont espacés au maximum de 30 m; ils"},{"id":"e19","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-7cbed7efae4cd2649f609b53","quote":"sont pourvus d’un éclairage réalisé au moyen de lampes de couleur"},{"id":"e20","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-7cbed7efae4cd2649f609b53","quote":"b) Si l’emplacement du chantier oblige les piétons, les cyclistes et les"},{"id":"e21","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-7cbed7efae4cd2649f609b53","quote":"piste cyclable et de circuler sur la chaussée, un couloir est aménagé le"},{"id":"e22","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-7cbed7efae4cd2649f609b53","quote":"- d’au moins 1,50 m lorsqu’une seule de ces catégories d’usagers doit"},{"id":"e23","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-7cbed7efae4cd2649f609b53","quote":"- d’au moins 2 m lorsque tant les piétons que les cyclistes et les"},{"id":"e24","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-7cbed7efae4cd2649f609b53","quote":"possible, la largeur du couloir peut être réduite à 1 m."},{"id":"e25","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-5fb78e4aabd41adbba7c7986","quote":"Dans ce cas :"},{"id":"e26","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-5fb78e4aabd41adbba7c7986","quote":"réalisé, sur toute sa longueur, soit par un dispositif suffisamment rigide,"},{"id":"e27","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-5fb78e4aabd41adbba7c7986","quote":"a) Le signal F47 et les signaux de fin d’interdiction sont placés à 25 m"}],"actor":{"text":"Whoever signals category 2 works (roads above 50 km/h and at most 90 km/h) that hardly hinder traffic.","evidenceIds":["e1","e2"]},"action":{"text":"Place the advance, start, lateral and end signalling of art. 3.2.","evidenceIds":["e6","e12","e18","e27"]},"conditions":[{"text":"Hardly hindering works take, at any point, less than one lane or less than the width of one lane from traffic on the carriageway, or stand outside the carriageway but influence its traffic.","evidenceIds":["e2","e3","e4"]},{"text":"The D1 sign with its arrow at about 45°, its lower edge at least 1.50 m above the ground and an amber flashing light above it is placed above the start device only if at least part of the works is laid out on the carriageway (art. 3.2.2).","evidenceIds":["e13","e14"]},{"text":"Where the works force pedestrians, cyclists and riders of two-wheeled mopeds to leave the pavement or cycle path and use the carriageway, a corridor is laid out along the works (art. 3.2.3 b). 'Dans ce cas' (in that case) the separation from other traffic is made and lit as the lateral beacons, and the separation from the works is made over its whole length by a sufficiently rigid device or a protective net and adequately lit; the text does not say whether 'that case' is every corridor or only the 1 m reduction that precedes it.","evidenceIds":["e20","e21","e25","e26"]},{"text":"The type I device of annex 3 may be placed, the A31 or danger sign and the C43 then being incorporated in it (art. 3.2.1 d); the annex 4 device may be replaced or completed by the type II device of annex 3 (art. 3.2.2).","evidenceIds":["e11","e17"]}],"exceptions":[{"text":"In exceptional circumstances of the place where the full width is not possible, the corridor may be reduced to 1 m.","evidenceIds":["e24"]}],"quantities":[{"text":"A31 with a type I annex 1 additional panel at 300 m; A31 or a more suitable danger sign at 150 m; a 50 km/h C43 may be placed below the danger sign unless the layout already imposes a lower speed before it, and is then announced at 200 m by an identical sign with an additional panel; distances measured from the device at the start of the works.","evidenceIds":["e5","e6","e7","e8","e9","e10"]},{"text":"Start device: amber flashing lights at most 1.00 m apart over the barrier's whole width, at least three.","evidenceIds":["e15","e16"]},{"text":"Lateral type II annex 2 beacons at most 30 m apart, lit with white or yellowish lamps; F47 and end-of-prohibition signs about 25 m beyond the end of the works or after the last beacon.","evidenceIds":["e18","e19","e27"]},{"text":"Corridor at least 1.50 m where one category of users must use it, at least 2 m where pedestrians, cyclists and moped riders all must.","evidenceIds":["e22","e23"]}],"limitations":["Source: Official Gazette of 21 May 1999 (gazette-1999-05-21-works-signalling-annexes, archived PDF of the whole issue). The Poppler layout extraction prints the French and Dutch columns side by side on one line, so each quotation is a fragment of one column; both language versions are authentic. This is the wording as first published, not a consolidated text.","The Justel consolidation of the ministerial decree of 7 May 1999 (road-works-signalling-ministerial-decree-1999, text updated to 11 February 2021) shows the same wording with no later amendment, entry into force on 1 July 1999 and a repeal for the Walloon Region from 1 March 2021 (Walloon government decree of 16 December 2020, art. 72). Per the regulatory register, art. 55 of the Flemish traffic regulation of 19 July 2024 takes the place of art. 78 of the 1975 Road Code from 1 June 2027 and whether this ministerial decree survives in Flanders is unknown; no Brussels replacement is saved. Force in each region on 9 December 2026 was not verified.","Art. 73, second paragraph, of the Walloon government decree of 16 December 2020 (walloon-worksite-signalling-decree-2020) lets the signalling of works other than category 1 works under authorisations issued before 1 March 2021 (Road Code art. 78.1.1 or art. 10, § 2, of the decree of 19 December 2007) still be placed under this decree; see lk-f684bb25-24b0-442d-81e4-9f1528aacaf9.","Annexes 1 to 4 (additional panels, beacons, signalling devices and the barrier) are drawings that the text extraction does not capture; the types they define (for example type I or II of annex 2) must be read in the original images.","The archived PDF is a whole Gazette issue that also holds individual appointments and company notices with personal data (an earlier copy pinned in the risk register); nothing from those pages is used here.","Distances are approximate, measured from the device placed where the works begin, and may be adapted to the layout of the place (art. 3.2.1° a). The name and telephone panel 50 to 100 m beyond the end (art. 3.2.4° b) is stated in lk-5f1676d3-256b-46be-a49b-90427d0fef67; art. 6.2 applies art. 3 to category 5 daylight works on these roads with lighting relaxations (lk-76337821-244e-43b9-8ee9-336b82f17a63).","For Flie: a site record could carry, as the company's own entries, the works category, the signalling authorisation and the name and telephone number shown on the signalling panel; Flie should not decide the category, the distances or whether the signalling is sufficient, and the authorisation of the mayor or road authority may require more.","LR5 improvement 2026-12-24: split from the compound record lk-92465e10-7f67-4a21-9c61-989dcf7b0c4b, which two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-da3b7a633a032ff694971f8c) found joined independently amendable rules with their own triggers; this record states the art. 3.2 signalling of hardly hindering category 2 works, with the D1 sign only where part of the works is on the carriageway (claude-w25-rev-a f2, claude-w25-rev-b f1) and the corridor of art. 3.2.3 b; the art. 3.1 rules for strongly hindering works are in lk-645ec2d9-fde0-45a9-9c5f-f007107a0af3. Quotations re-checked against the archived Gazette text.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-92465e10-7f67-4a21-9c61-989dcf7b0c4b","evidenceIds":["e2"],"note":"Atomic successor: art. 3.2 (category 2 works that hardly hinder traffic)."}]}
```

## lk-9adfd369-7069-4083-bdf5-47bd64ee8c07

- inputSha256: `053fed52eeb76cdb056721b7343d9832416befa3e1603e27dc78ce5fc3331d1b`
- dependencyDigests: `{}`
- passages: gazette-1999-05-21-works-signalling-annexes/p-fe92a0dae3019b6b5e8f0765 (context), gazette-1999-05-21-works-signalling-annexes/p-c545f8a5c2e7f2eaa0c373cb (cited), gazette-1999-05-21-works-signalling-annexes/p-c81efdf71928faffcbc33b91 (cited), gazette-1999-05-21-works-signalling-annexes/p-be33f0ce8664a4fe4ceca007 (cited), gazette-1999-05-21-works-signalling-annexes/p-2b5d804f324a3533c929530e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9adfd369-7069-4083-bdf5-47bd64ee8c07","kind":"obligation","title":"Ministerial decree of 7 May 1999 on signalling works, arts. 7.1.1 and 7.2 (category 6 mobile works on roads of at most 50 km/h, and vehicles working at least 0.50 m from the carriageway or cycle path; Gazette 21 May 1999): the works vehicle carries front and rear red-white stripes at least 0.10 m wide at about 45° (or a striped panel at least 0.50 m high), at least two amber flashing lights on top and an A31 sign with a side of at least 0.70 m facing the traffic; a vehicle that cannot carry this equipment is escorted by a safety vehicle that does","jurisdiction":"BE","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-c545f8a5c2e7f2eaa0c373cb","quote":"Art. 7. Chantiers de 6ème catégorie."},{"id":"e2","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-c545f8a5c2e7f2eaa0c373cb","quote":"7.1. Chantiers réalisés totalement ou en partie sur la chaussée et/ou"},{"id":"e3","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-c545f8a5c2e7f2eaa0c373cb","quote":"sur la piste cyclable et à moins de 0,50 m du bord de celle-ci."},{"id":"e4","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-c545f8a5c2e7f2eaa0c373cb","quote":"7.1.1° sur les voies publiques où la vitesse maximale autorisée est"},{"id":"e5","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-c545f8a5c2e7f2eaa0c373cb","quote":"arrière, pourvu de bandes alternées de couleur rouge et blanche de"},{"id":"e6","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-c545f8a5c2e7f2eaa0c373cb","quote":"0,10 m de largeur au minimum et inclinées d’environ 45° par rapport à"},{"id":"e7","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-c545f8a5c2e7f2eaa0c373cb","quote":"moins 1,00 m2 divisée en bandes ou si la hauteur de ces bandes est"},{"id":"e8","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-c545f8a5c2e7f2eaa0c373cb","quote":"inférieure à 0,50 m, un panneau d’au moins 0,50 m de hauteur et d’une"},{"id":"e9","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-c545f8a5c2e7f2eaa0c373cb","quote":"- d’au moins deux feux jaune-orange clignotants, placés au-dessus du"},{"id":"e10","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-c81efdf71928faffcbc33b91","quote":"- d’un signal A31 dirigé vers le trafic concerné; le côté de ce signal ne"},{"id":"e11","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-c81efdf71928faffcbc33b91","quote":"peut être inférieur à 0,70 m et son bord inférieur, dans la mesure du"},{"id":"e12","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-be33f0ce8664a4fe4ceca007","quote":"7.2. Le véhicule qui est utilisé pour des chantiers en dehors de la"},{"id":"e13","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-be33f0ce8664a4fe4ceca007","quote":"celle-ci, est équipé comme prévu à l’article 7.1.1°"},{"id":"e14","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-be33f0ce8664a4fe4ceca007","quote":"7.3. S’il n’est pas possible de munir le véhicule utilisé sur le chantier"},{"id":"e15","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-be33f0ce8664a4fe4ceca007","quote":"de l’équipement prévu ci-dessus, il est accompagné d’un véhicule de"}],"actor":{"text":"Whoever carries out category 6 (mobile) works with a works vehicle.","evidenceIds":["e1"]},"action":{"text":"Equip the works vehicle front and rear with red-white stripes (or a striped panel), at least two amber flashing lights on top and an A31 sign facing the traffic concerned.","evidenceIds":["e5","e9","e10"]},"conditions":[{"text":"Art. 7.1.1 applies to works carried out wholly or partly on the carriageway and/or the cycle path and less than 0.50 m from its edge, on public roads where the maximum authorised speed is at most 50 km/h; on faster roads arts. 7.1.2 and 7.1.3 apply (lk-0cb75c4b-bce6-4c83-a7e8-b6ad4e8118ec and lk-a7bf7200-b6cb-43dd-9565-342ff5fd98b3).","evidenceIds":["e2","e3","e4"]},{"text":"A vehicle used for works outside the carriageway and/or the cycle path and at least 0.50 m from its edge is equipped as in art. 7.1.1, whatever the speed (art. 7.2).","evidenceIds":["e12","e13"]}],"exceptions":[{"text":"If the works vehicle cannot be fitted with the equipment above, it is accompanied by a safety vehicle carrying that equipment (art. 7.3).","evidenceIds":["e14","e15"]}],"quantities":[{"text":"Stripes at least 0.10 m wide at about 45° to the vehicle's vertical; where the vehicle offers less than 1.00 m² of stripes or stripes less than 0.50 m high, a panel at least 0.50 m high and about the vehicle's width with the same stripes is fixed to it.","evidenceIds":["e6","e7","e8"]},{"text":"At least two amber flashing lights on top; A31 side at least 0.70 m, lower edge where possible at least 1.50 m above the ground.","evidenceIds":["e9","e10","e11"]}],"limitations":["Source: Official Gazette of 21 May 1999 (gazette-1999-05-21-works-signalling-annexes, archived PDF of the whole issue). The Poppler layout extraction prints the French and Dutch columns side by side on one line, so each quotation is a fragment of one column; both language versions are authentic. This is the wording as first published, not a consolidated text.","The Justel consolidation of the ministerial decree of 7 May 1999 (road-works-signalling-ministerial-decree-1999, text updated to 11 February 2021) shows the same wording with no later amendment, entry into force on 1 July 1999 and a repeal for the Walloon Region from 1 March 2021 (Walloon government decree of 16 December 2020, art. 72). Per the regulatory register, art. 55 of the Flemish traffic regulation of 19 July 2024 takes the place of art. 78 of the 1975 Road Code from 1 June 2027 and whether this ministerial decree survives in Flanders is unknown; no Brussels replacement is saved. Force in each region on 9 December 2026 was not verified.","Art. 73, second paragraph, of the Walloon government decree of 16 December 2020 (walloon-worksite-signalling-decree-2020) lets the signalling of works other than category 1 works under authorisations issued before 1 March 2021 (Road Code art. 78.1.1 or art. 10, § 2, of the decree of 19 December 2007) still be placed under this decree; see lk-f684bb25-24b0-442d-81e4-9f1528aacaf9.","Annexes 1 to 4 (additional panels, beacons, signalling devices and the barrier) are drawings that the text extraction does not capture; the types they define (for example type I or II of annex 2) must be read in the original images.","The archived PDF is a whole Gazette issue that also holds individual appointments and company notices with personal data (an earlier copy pinned in the risk register); nothing from those pages is used here.","For Flie: a site record could carry, as the company's own entries, the works category, the signalling authorisation and the name and telephone number shown on the signalling panel; Flie should not decide the category, the distances or whether the signalling is sufficient, and the authorisation of the mayor or road authority may require more.","Road maintenance vehicles whose size and structure do not allow the art. 7 signalling need only the reduced equipment of art. 7.5, stated in lk-4bd1d4f4-5a25-48f2-8acf-2ad1d9020e09.","Art. 7.4 (winter service vehicles) is stated in lk-5fb60b2a-ed74-40bb-8e74-a030924d0528.","LR5 improvement 2026-12-24: split from the compound record lk-cb40d343-1559-4359-9d51-a88bb8cf3523, which two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-da3b7a633a032ff694971f8c) found joined independently amendable rules with their own triggers; this record states the base equipment of art. 7.1.1 (roads of at most 50 km/h) and art. 7.2, with the art. 7.3 escort alternative; arts. 7.1.2, 7.1.3, 7.4 and 7.5 have their own records. Quotations re-checked against the archived Gazette text.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-cb40d343-1559-4359-9d51-a88bb8cf3523","evidenceIds":["e4"],"note":"Atomic successor: art. 7.1.1 base equipment with art. 7.2 and the art. 7.3 escort."}]}
```

## lk-9e8f9663-f660-440e-8e85-dfc5b3e7546c

- inputSha256: `bf8d13c790adc5fb9e82a1ada850b8bbfee8c6c670277e51743adc14ea4def77`
- dependencyDigests: `{}`
- passages: gazette-1999-05-21-works-signalling-annexes/p-2d82e6bc6c0281869adb73c7 (context), gazette-1999-05-21-works-signalling-annexes/p-6ae3b66b74e5c5141ee5f802 (cited), gazette-1999-05-21-works-signalling-annexes/p-358d5d5aeee477c8ed7d255b (context), gazette-1999-05-21-works-signalling-annexes/p-33665e62bddd6c5a99a1280e (context), gazette-1999-05-21-works-signalling-annexes/p-b5181ad4f03523b5b29a6329 (cited), gazette-1999-05-21-works-signalling-annexes/p-abafdf72cefc4c0239451b28 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9e8f9663-f660-440e-8e85-dfc5b3e7546c","kind":"obligation","title":"Ministerial decree of 7 May 1999 on signalling works, art. 5.3 (category 4 works on verges that pedestrians must use for lack of pavements; Gazette 21 May 1999): the works are delimited by an annex 4 device, type II annex 2 devices or a protective net, adequately lit with white or yellowish lamps, and a corridor of at least 1.00 m stays free for pedestrians","jurisdiction":"BE","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-6ae3b66b74e5c5141ee5f802","quote":"Art. 5. Chantiers de 4ème catégorie."},{"id":"e2","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-b5181ad4f03523b5b29a6329","quote":"5.3. Chantiers établis sur les accotements sur lesquels les piétons"},{"id":"e3","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-b5181ad4f03523b5b29a6329","quote":"doivent circuler à défaut de trottoirs."},{"id":"e4","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-b5181ad4f03523b5b29a6329","quote":"5.3.1° Le chantier est délimité soit par un dispositif de l’annexe 4 au"},{"id":"e5","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-b5181ad4f03523b5b29a6329","quote":"présent arrêté, soit par un filet de protection."},{"id":"e6","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-b5181ad4f03523b5b29a6329","quote":"Le chantier est éclairé de manière adéquate au moyen de lampes de"},{"id":"e7","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-b5181ad4f03523b5b29a6329","quote":"5.3.2° Un couloir d’au moins 1,00 m de largeur doit rester disponible"}],"actor":{"text":"Whoever signals category 4 works on verges that pedestrians must use for lack of pavements.","evidenceIds":["e1","e2"]},"action":{"text":"Delimit the works by an annex 4 device, one of the type II annex 2 devices or a protective net, light them adequately with white or yellowish lamps and keep a corridor free for pedestrians.","evidenceIds":["e4","e5","e6","e7"]},"conditions":[{"text":"Art. 5.3 applies to works on verges on which pedestrians must walk for lack of pavements.","evidenceIds":["e2","e3"]}],"quantities":[{"text":"Pedestrian corridor at least 1.00 m wide.","evidenceIds":["e7"]}],"limitations":["Source: Official Gazette of 21 May 1999 (gazette-1999-05-21-works-signalling-annexes, archived PDF of the whole issue). The Poppler layout extraction prints the French and Dutch columns side by side on one line, so each quotation is a fragment of one column; both language versions are authentic. This is the wording as first published, not a consolidated text.","The Justel consolidation of the ministerial decree of 7 May 1999 (road-works-signalling-ministerial-decree-1999, text updated to 11 February 2021) shows the same wording with no later amendment, entry into force on 1 July 1999 and a repeal for the Walloon Region from 1 March 2021 (Walloon government decree of 16 December 2020, art. 72). Per the regulatory register, art. 55 of the Flemish traffic regulation of 19 July 2024 takes the place of art. 78 of the 1975 Road Code from 1 June 2027 and whether this ministerial decree survives in Flanders is unknown; no Brussels replacement is saved. Force in each region on 9 December 2026 was not verified.","Art. 73, second paragraph, of the Walloon government decree of 16 December 2020 (walloon-worksite-signalling-decree-2020) lets the signalling of works other than category 1 works under authorisations issued before 1 March 2021 (Road Code art. 78.1.1 or art. 10, § 2, of the decree of 19 December 2007) still be placed under this decree; see lk-f684bb25-24b0-442d-81e4-9f1528aacaf9.","Annexes 1 to 4 (additional panels, beacons, signalling devices and the barrier) are drawings that the text extraction does not capture; the types they define (for example type I or II of annex 2) must be read in the original images.","The archived PDF is a whole Gazette issue that also holds individual appointments and company notices with personal data (an earlier copy pinned in the risk register); nothing from those pages is used here.","The yellow-on-black name and telephone panel of category 4 works (about 30 m, letters at least 0.06 m) is stated in lk-00efb3a4-c598-43e2-b6bb-e27906eea4d5; art. 6.4 applies art. 5 to category 5 daylight works off the carriageway without the lighting duty (lk-76337821-244e-43b9-8ee9-336b82f17a63).","For Flie: a site record could carry, as the company's own entries, the works category, the signalling authorisation and the name and telephone number shown on the signalling panel; Flie should not decide the category, the distances or whether the signalling is sufficient, and the authorisation of the mayor or road authority may require more.","Art. 5.3 sets no advance or end signalling of its own; whether arts. 5.1 or 5.2 also apply to such works is not stated in art. 5.","LR5 improvement 2026-12-24: split from the compound record lk-94099822-b5fb-4d1f-b7ff-c38e33ac50ca, which two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-da3b7a633a032ff694971f8c) found joined independently amendable rules with their own triggers; this record states the art. 5.3 regime for works on verges, with the delimitation and lighting of art. 5.3.1 (claude-w25-rev-b f1); arts. 5.1 and 5.2 are in lk-452e9784-44b3-46c1-b228-00a94cebaa3a and lk-f74d15f1-dd26-485a-b540-f56eba0b8d07. Quotations re-checked against the archived Gazette text.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-94099822-b5fb-4d1f-b7ff-c38e33ac50ca","evidenceIds":["e2"],"note":"Atomic successor: art. 5.3 (works on verges used by pedestrians)."}]}
```

## lk-a7bf7200-b6cb-43dd-9565-342ff5fd98b3

- inputSha256: `c735d67e5a2c531226804059db12bbdc664e4bf4a76610dd4bd46f1a69559093`
- dependencyDigests: `{}`
- passages: gazette-1999-05-21-works-signalling-annexes/p-fe92a0dae3019b6b5e8f0765 (context), gazette-1999-05-21-works-signalling-annexes/p-c545f8a5c2e7f2eaa0c373cb (cited), gazette-1999-05-21-works-signalling-annexes/p-c81efdf71928faffcbc33b91 (cited), gazette-1999-05-21-works-signalling-annexes/p-be33f0ce8664a4fe4ceca007 (cited), gazette-1999-05-21-works-signalling-annexes/p-2b5d804f324a3533c929530e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a7bf7200-b6cb-43dd-9565-342ff5fd98b3","kind":"obligation","title":"Ministerial decree of 7 May 1999 on signalling works, art. 7.1.3 (category 6 mobile works on roads above 90 km/h; Gazette 21 May 1999): the works vehicle is equipped with the type II device of annex 3 and is announced about 500 m ahead by a warning vehicle carrying the type I device of annex 3 with an A31 sign and possibly an F79 sign","jurisdiction":"BE","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-c545f8a5c2e7f2eaa0c373cb","quote":"Art. 7. Chantiers de 6ème catégorie."},{"id":"e2","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-c545f8a5c2e7f2eaa0c373cb","quote":"7.1. Chantiers réalisés totalement ou en partie sur la chaussée et/ou"},{"id":"e3","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-c545f8a5c2e7f2eaa0c373cb","quote":"sur la piste cyclable et à moins de 0,50 m du bord de celle-ci."},{"id":"e4","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-c81efdf71928faffcbc33b91","quote":"7.1.3° Si la vitesse maximale autorisée est supérieure à 90 km à"},{"id":"e5","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-c81efdf71928faffcbc33b91","quote":"l’heure, le véhicule doit être équipé du dispositif du type II de"},{"id":"e6","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-c81efdf71928faffcbc33b91","quote":"Ce véhicule est annoncé à environ 500 m par un véhicule de"},{"id":"e7","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-c81efdf71928faffcbc33b91","quote":"présignalisation, sur lequel le dispositif du type I de l’annexe 3 au"},{"id":"e8","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-be33f0ce8664a4fe4ceca007","quote":"signal F79 sont apposés."},{"id":"e9","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-be33f0ce8664a4fe4ceca007","quote":"7.3. S’il n’est pas possible de munir le véhicule utilisé sur le chantier"},{"id":"e10","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-be33f0ce8664a4fe4ceca007","quote":"de l’équipement prévu ci-dessus, il est accompagné d’un véhicule de"}],"actor":{"text":"Whoever carries out category 6 (mobile) works with a works vehicle on such roads.","evidenceIds":["e1"]},"action":{"text":"Equip the works vehicle with the type II device of annex 3 and have it announced about 500 m ahead by a warning vehicle carrying the type I device of annex 3, the A31 sign and possibly the F79 sign.","evidenceIds":["e5","e6","e7","e8"]},"conditions":[{"text":"Applies to works wholly or partly on the carriageway and/or the cycle path and less than 0.50 m from its edge, on public roads where the maximum authorised speed is above 90 km/h.","evidenceIds":["e2","e3","e4"]}],"exceptions":[{"text":"If the works vehicle cannot be fitted with the equipment above, it is accompanied by a safety vehicle carrying that equipment (art. 7.3).","evidenceIds":["e9","e10"]}],"quantities":[{"text":"Warning vehicle about 500 m ahead of the works vehicle.","evidenceIds":["e6"]}],"limitations":["Source: Official Gazette of 21 May 1999 (gazette-1999-05-21-works-signalling-annexes, archived PDF of the whole issue). The Poppler layout extraction prints the French and Dutch columns side by side on one line, so each quotation is a fragment of one column; both language versions are authentic. This is the wording as first published, not a consolidated text.","The Justel consolidation of the ministerial decree of 7 May 1999 (road-works-signalling-ministerial-decree-1999, text updated to 11 February 2021) shows the same wording with no later amendment, entry into force on 1 July 1999 and a repeal for the Walloon Region from 1 March 2021 (Walloon government decree of 16 December 2020, art. 72). Per the regulatory register, art. 55 of the Flemish traffic regulation of 19 July 2024 takes the place of art. 78 of the 1975 Road Code from 1 June 2027 and whether this ministerial decree survives in Flanders is unknown; no Brussels replacement is saved. Force in each region on 9 December 2026 was not verified.","Art. 73, second paragraph, of the Walloon government decree of 16 December 2020 (walloon-worksite-signalling-decree-2020) lets the signalling of works other than category 1 works under authorisations issued before 1 March 2021 (Road Code art. 78.1.1 or art. 10, § 2, of the decree of 19 December 2007) still be placed under this decree; see lk-f684bb25-24b0-442d-81e4-9f1528aacaf9.","Annexes 1 to 4 (additional panels, beacons, signalling devices and the barrier) are drawings that the text extraction does not capture; the types they define (for example type I or II of annex 2) must be read in the original images.","The archived PDF is a whole Gazette issue that also holds individual appointments and company notices with personal data (an earlier copy pinned in the risk register); nothing from those pages is used here.","For Flie: a site record could carry, as the company's own entries, the works category, the signalling authorisation and the name and telephone number shown on the signalling panel; Flie should not decide the category, the distances or whether the signalling is sufficient, and the authorisation of the mayor or road authority may require more.","Road maintenance vehicles whose size and structure do not allow the art. 7 signalling need only the reduced equipment of art. 7.5, stated in lk-4bd1d4f4-5a25-48f2-8acf-2ad1d9020e09.","Art. 7.1.3 does not say whether the art. 7.1.1 and 7.1.2 equipment is also required on these roads; not settled here.","LR5 improvement 2026-12-24: split from the compound record lk-cb40d343-1559-4359-9d51-a88bb8cf3523, which two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-da3b7a633a032ff694971f8c) found joined independently amendable rules with their own triggers; this record states the art. 7.1.3 equipment and warning vehicle on roads above 90 km/h. Quotations re-checked against the archived Gazette text.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-cb40d343-1559-4359-9d51-a88bb8cf3523","evidenceIds":["e4"],"note":"Atomic successor: art. 7.1.3 (roads above 90 km/h)."}]}
```

## lk-f74d15f1-dd26-485a-b540-f56eba0b8d07

- inputSha256: `762ba1a28864c37ab42efaad1c6517695466dfc91bab8de746a855028b485ccf`
- dependencyDigests: `{"lk-452e9784-44b3-46c1-b228-00a94cebaa3a": "f8b2382afee2ffe9b6dfbdaf2495dcc1a85ed2320e2167ba2163a499d5c697bd"}`
- passages: gazette-1999-05-21-works-signalling-annexes/p-2d82e6bc6c0281869adb73c7 (context), gazette-1999-05-21-works-signalling-annexes/p-6ae3b66b74e5c5141ee5f802 (cited), gazette-1999-05-21-works-signalling-annexes/p-358d5d5aeee477c8ed7d255b (context), gazette-1999-05-21-works-signalling-annexes/p-3c2e457e9d1161d6c5ca4977 (cited), gazette-1999-05-21-works-signalling-annexes/p-33665e62bddd6c5a99a1280e (cited), gazette-1999-05-21-works-signalling-annexes/p-b5181ad4f03523b5b29a6329 (cited), gazette-1999-05-21-works-signalling-annexes/p-abafdf72cefc4c0239451b28 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f74d15f1-dd26-485a-b540-f56eba0b8d07","kind":"obligation","title":"Ministerial decree of 7 May 1999 on signalling works, art. 5.2 (category 4 works that do not force pedestrians, cyclists and moped riders off the pavement or cycle path; Gazette 21 May 1999): the lighter signalling applies only if they keep a corridor of at least 1.00 m, otherwise art. 5.1 applies; works longer than about 20 m carry an A31 with additional panel about 50 m ahead, an annex 4 device across the width with at least one amber flashing light, a solid device or protective net where the level difference exceeds 0.20 m, otherwise cones at most 5 m apart and at least 0.40 m high, lateral lighting and F47 about 25 m beyond the end; works shorter than about 20 m are wholly fenced by a sufficiently rigid device or a protective net and lit","jurisdiction":"BE","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-6ae3b66b74e5c5141ee5f802","quote":"Art. 5. Chantiers de 4ème catégorie."},{"id":"e2","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-3c2e457e9d1161d6c5ca4977","quote":"5.2. L’emplacement du chantier n’oblige pas les piétons, les cyclistes"},{"id":"e3","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-3c2e457e9d1161d6c5ca4977","quote":"roues disposent d’un couloir d’au moins 1,00 m."},{"id":"e4","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-3c2e457e9d1161d6c5ca4977","quote":"De hierna vermelde signalisatie mag slechts geplaatst worden"},{"id":"e5","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-3c2e457e9d1161d6c5ca4977","quote":"Si ce n’est pas le cas, le chantier est signalé conformément à"},{"id":"e6","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-3c2e457e9d1161d6c5ca4977","quote":"5.2.1. Chantiers qui sont établis sur une distance de plus de 20 m"},{"id":"e7","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-3c2e457e9d1161d6c5ca4977","quote":"l’annexe 1 au présent arrêté, est placé à environ 50 m."},{"id":"e8","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-33665e62bddd6c5a99a1280e","quote":"un dispositif de l’annexe 4 au présent arrêté est placé sur toute la"},{"id":"e9","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-33665e62bddd6c5a99a1280e","quote":"largeur du chantier. Au moins un feu jaune-orange clignotant est placé"},{"id":"e10","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-33665e62bddd6c5a99a1280e","quote":"a) Lorsque la différence de niveau entre le chantier et l’endroit où les"},{"id":"e11","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-33665e62bddd6c5a99a1280e","quote":"trouvent, est de plus de 0,20 m, soit un dispositif suffisamment solide,"},{"id":"e12","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-33665e62bddd6c5a99a1280e","quote":"Si cette différence de niveau est inférieure à 0,20 m, il est fait usage"},{"id":"e13","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-33665e62bddd6c5a99a1280e","quote":"Ils sont espacés au maximum de 5 m."},{"id":"e14","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-33665e62bddd6c5a99a1280e","quote":"Ils ont une hauteur minimale de 0,40 m."},{"id":"e15","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-33665e62bddd6c5a99a1280e","quote":"b) La signalisation latérale est éclairée de manière adéquate au moyen"},{"id":"e16","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-33665e62bddd6c5a99a1280e","quote":"c) Le signal F47 est placé à 25 m environ au-delà de la fin du chantier"},{"id":"e17","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-b5181ad4f03523b5b29a6329","quote":"5.2.2. Chantiers qui sont établis sur une distance de moins de 20 m"},{"id":"e18","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-b5181ad4f03523b5b29a6329","quote":"environ : tout le chantier est balisé soit par un dispositif suffisamment"},{"id":"e19","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-b5181ad4f03523b5b29a6329","quote":"rigide, soit par un filet de protection, et éclairé de manière adéquate au"}],"actor":{"text":"Whoever signals category 4 works (outside the carriageway but dangerous for pedestrians, cyclists and moped riders) where art. 5.2 applies.","evidenceIds":["e1","e2"]},"action":{"text":"Place the signalling of art. 5.2.1 or 5.2.2, according to the length of the works.","evidenceIds":["e6","e17"]},"conditions":[{"text":"Art. 5.2 applies where the works do not force pedestrians, cyclists and riders of two-wheeled mopeds to leave the pavement or cycle path; its signalling may be used only if they keep a corridor of at least 1.00 m, otherwise the works are signalled under art. 5.1.","evidenceIds":["e2","e3","e4","e5"]},{"text":"Works over more than about 20 m (art. 5.2.1): A31 with additional panel about 50 m ahead; an annex 4 device across the whole width of the works with at least one amber flashing light; where the level difference to the users' path exceeds 0.20 m a sufficiently solid device or protective net over the whole length, below 0.20 m type II annex 2 cones; lateral signalling adequately lit with white or yellowish lamps; F47 about 25 m beyond the end or after the last beacon.","evidenceIds":["e6","e7","e8","e9","e10","e11","e12","e15","e16"]},{"text":"Works over less than about 20 m (art. 5.2.2): the whole works are fenced by a sufficiently rigid device or a protective net and adequately lit with white or yellowish lamps.","evidenceIds":["e17","e18","e19"]}],"quantities":[{"text":"Corridor kept for the users at least 1.00 m; length threshold about 20 m; for longer works A31 about 50 m ahead, cones at most 5 m apart and at least 0.40 m high, F47 about 25 m beyond the end.","evidenceIds":["e3","e6","e7","e13","e14","e16"]}],"limitations":["Source: Official Gazette of 21 May 1999 (gazette-1999-05-21-works-signalling-annexes, archived PDF of the whole issue). The Poppler layout extraction prints the French and Dutch columns side by side on one line, so each quotation is a fragment of one column; both language versions are authentic. This is the wording as first published, not a consolidated text.","The Justel consolidation of the ministerial decree of 7 May 1999 (road-works-signalling-ministerial-decree-1999, text updated to 11 February 2021) shows the same wording with no later amendment, entry into force on 1 July 1999 and a repeal for the Walloon Region from 1 March 2021 (Walloon government decree of 16 December 2020, art. 72). Per the regulatory register, art. 55 of the Flemish traffic regulation of 19 July 2024 takes the place of art. 78 of the 1975 Road Code from 1 June 2027 and whether this ministerial decree survives in Flanders is unknown; no Brussels replacement is saved. Force in each region on 9 December 2026 was not verified.","Art. 73, second paragraph, of the Walloon government decree of 16 December 2020 (walloon-worksite-signalling-decree-2020) lets the signalling of works other than category 1 works under authorisations issued before 1 March 2021 (Road Code art. 78.1.1 or art. 10, § 2, of the decree of 19 December 2007) still be placed under this decree; see lk-f684bb25-24b0-442d-81e4-9f1528aacaf9.","Annexes 1 to 4 (additional panels, beacons, signalling devices and the barrier) are drawings that the text extraction does not capture; the types they define (for example type I or II of annex 2) must be read in the original images.","The archived PDF is a whole Gazette issue that also holds individual appointments and company notices with personal data (an earlier copy pinned in the risk register); nothing from those pages is used here.","The yellow-on-black name and telephone panel of category 4 works (about 30 m, letters at least 0.06 m) is stated in lk-00efb3a4-c598-43e2-b6bb-e27906eea4d5; art. 6.4 applies art. 5 to category 5 daylight works off the carriageway without the lighting duty (lk-76337821-244e-43b9-8ee9-336b82f17a63).","For Flie: a site record could carry, as the company's own entries, the works category, the signalling authorisation and the name and telephone number shown on the signalling panel; Flie should not decide the category, the distances or whether the signalling is sufficient, and the authorisation of the mayor or road authority may require more.","LR5 improvement 2026-12-24: split from the compound record lk-94099822-b5fb-4d1f-b7ff-c38e33ac50ca, which two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-da3b7a633a032ff694971f8c) found joined independently amendable rules with their own triggers; this record states the art. 5.2 regime (users need not leave the pavement or cycle path), with arts. 5.2.1 and 5.2.2 tied to it (claude-w25-rev-a f2); art. 5.1 is in lk-452e9784-44b3-46c1-b228-00a94cebaa3a and art. 5.3 in lk-9e8f9663-f660-440e-8e85-dfc5b3e7546c. Quotations re-checked against the archived Gazette text.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-94099822-b5fb-4d1f-b7ff-c38e33ac50ca","evidenceIds":["e2"],"note":"Atomic successor: art. 5.2 (users need not leave the pavement or cycle path), with 5.2.1 and 5.2.2."},{"type":"DEPENDS_ON","target":"lk-452e9784-44b3-46c1-b228-00a94cebaa3a","evidenceIds":["e5"],"note":"Without a corridor of at least 1.00 m the works are signalled under art. 5.1, stated in the target."}]}
```

## lk-ff0353e4-f795-433e-9056-a28b80085b23

- inputSha256: `a418c9213cc996d1649c01693f2fdeb48827cbe9925f33b1cb2f0edbafdb73bc`
- dependencyDigests: `{}`
- passages: gazette-1999-05-21-works-signalling-annexes/p-5fb78e4aabd41adbba7c7986 (context), gazette-1999-05-21-works-signalling-annexes/p-e7c965988ff729d493b9bad5 (cited), gazette-1999-05-21-works-signalling-annexes/p-29eacceba3dda7c1ce469a24 (cited), gazette-1999-05-21-works-signalling-annexes/p-23aa6f252b711503fac6d435 (cited), gazette-1999-05-21-works-signalling-annexes/p-5e3eb4f14cb9ba3f295718ef (cited), gazette-1999-05-21-works-signalling-annexes/p-1a298527228db7e6bd4c7a08 (cited), gazette-1999-05-21-works-signalling-annexes/p-26b5d3a4b167b4d65171631b (cited), gazette-1999-05-21-works-signalling-annexes/p-f3114b3d29009e609fb30c25 (cited), gazette-1999-05-21-works-signalling-annexes/p-2d82e6bc6c0281869adb73c7 (context), road-works-signalling-ministerial-decree-1999/p-014272819fa285710ce01f69 (context), road-works-signalling-ministerial-decree-1999/p-63e386793d173c824a48ba9a (cited), road-works-signalling-ministerial-decree-1999/p-892c0176aadac9ec6fd7e0b9 (context), road-works-signalling-ministerial-decree-1999/p-453252e6a5562c611f3f53e4 (context), road-works-signalling-ministerial-decree-1999/p-a5189d61b69a91c56a96fb0a (cited), road-works-signalling-ministerial-decree-1999/p-d0d4966b031a62883b1dc4cb (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ff0353e4-f795-433e-9056-a28b80085b23","kind":"obligation","title":"Ministerial decree of 7 May 1999 on signalling works, art. 4 (category 3: roads of 50 km/h or less; Gazette 21 May 1999; repealed for the Walloon Region from 1 March 2021): A31 about 150 m before the works (the distance may be adapted to the layout, with a type I additional panel), an optional 30 km/h C43 where the layout requires it, an annex 4 barrier with at least three amber flashing lights and a D1 sign with its lower edge at least 1.50 m above the ground (for works that hardly hinder traffic only if at least part of the works lies on the carriageway), cones at least 0.40 m high, lateral beacons at most 30 m apart, F47 at most 25 m beyond the end, and a pedestrian and cyclist corridor of 1.50 m or 2 m, exceptionally 1 m","jurisdiction":"BE","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-e7c965988ff729d493b9bad5","quote":"a) Le signal A31 est placé à environ 150 m du dispositif placé à"},{"id":"e2","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-5e3eb4f14cb9ba3f295718ef","quote":"c) Si la disposition des lieux l’exige, un signal C43 limitant la vitesse"},{"id":"e3","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-5e3eb4f14cb9ba3f295718ef","quote":"à 30 km/h peut être placé."},{"id":"e4","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-29eacceba3dda7c1ce469a24","quote":"a) Un dispositif de l’annexe 4 au présent arrêté est placé au début du"},{"id":"e5","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-29eacceba3dda7c1ce469a24","quote":"sont fixés à une distance maximale d’un mètre l’un de l’autre. Le"},{"id":"e6","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-26b5d3a4b167b4d65171631b","quote":"S’il est fait usage de cônes de trafic, ils ont une hauteur minimale de"},{"id":"e7","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-23aa6f252b711503fac6d435","quote":"a) Le signal F47 et les signaux de fin d’interdiction sont placés à 25 m"},{"id":"e8","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-23aa6f252b711503fac6d435","quote":"au maximum au-delà de la fin du chantier, ou après le dernier dispositif"},{"id":"e9","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-1a298527228db7e6bd4c7a08","quote":"b) Si l’emplacement du chantier oblige les piétons et les conducteurs"},{"id":"e10","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-1a298527228db7e6bd4c7a08","quote":"- d’au moins 1,50 m lorsqu’une seule de ces catégories d’usagers doit"},{"id":"e11","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-f3114b3d29009e609fb30c25","quote":"- d’au moins 2 m lorsque tant les piétons que les cyclistes et les"},{"id":"e12","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-f3114b3d29009e609fb30c25","quote":"possible, la largeur du couloir peut être réduite à 1 m."},{"id":"e13","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-1a298527228db7e6bd4c7a08","quote":"Ces dispositifs de balisage sont espacés au maximum de 30 m; ils"},{"id":"e14","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-e7c965988ff729d493b9bad5","quote":"Art. 4. Chantiers de 3ème catégorie."},{"id":"e15","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-26b5d3a4b167b4d65171631b","quote":"d) Si l’emplacement du chantier est tel que la circulation est interdite"},{"id":"e16","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-29eacceba3dda7c1ce469a24","quote":"nombre de feux ne peut être inférieur à trois."},{"id":"e17","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-f3114b3d29009e609fb30c25","quote":"soit par un dispositif suffisamment rigide, aangebracht over de volledige lengte, hetzij door een voldoende stevige"},{"id":"e18","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-29eacceba3dda7c1ce469a24","quote":"Un signal D1 dont la flèche est inclinée à environ 45° vers le sol est"},{"id":"e19","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-29eacceba3dda7c1ce469a24","quote":"au-dessus de la barrière; son bord inférieur se trouve au moins"},{"id":"e20","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-29eacceba3dda7c1ce469a24","quote":"1,50 m du sol."},{"id":"e21","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-63e386793d173c824a48ba9a","quote":"opgeheven voor het Waalse Gewest bij BWG 2020-12-16/26, art. 72, 002; Inwerkingtreding : 01-03-2021"},{"id":"e22","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-a5189d61b69a91c56a96fb0a","quote":"Art. 13. Dit besluit treedt in werking de eerste dag van de tweede maand na die waarin het is bekendgemaakt in het Belgisch Staatsblad, met uitzondering van de artikelen 3 tot en met 7, die in werking treden de eerste dag van de vijfde maand na die waarin zij zijn bekendgemaakt in het Belgisch Staatsblad."},{"id":"e23","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-63e386793d173c824a48ba9a","quote":"Publicatie: 21 mei 1999"},{"id":"e24","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-e7c965988ff729d493b9bad5","quote":"4.1. Chantiers gênant fortement la circulation."},{"id":"e25","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-e7c965988ff729d493b9bad5","quote":"telle qu’au moins une bande ou la largeur d’une bande de circulation"},{"id":"e26","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-23aa6f252b711503fac6d435","quote":"4.2. Chantiers gênant peu la circulation."},{"id":"e27","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-23aa6f252b711503fac6d435","quote":"telle que moins d’une bande ou moins de la largeur d’une bande de"},{"id":"e28","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-23aa6f252b711503fac6d435","quote":"sont établis en dehors de la chaussée mais qui influencent la circulation"},{"id":"e29","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-5e3eb4f14cb9ba3f295718ef","quote":"Si une partie du chantier au moins est aménagée sur la chaussée, un"},{"id":"e30","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-e7c965988ff729d493b9bad5","quote":"Cette distance peut être adaptée à la disposition des lieux; dans ce"},{"id":"e31","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-e7c965988ff729d493b9bad5","quote":"cas, ce signal est complété par un panneau additionnel du type I de"}],"actor":{"text":"Whoever signals category 3 works (roads with a maximum speed of 50 km/h or less), outside the Walloon Region, where the decree has been repealed from 1 March 2021.","evidenceIds":["e14","e21"]},"action":{"text":"Place the advance, start, lateral and end signalling art. 4 prescribes.","evidenceIds":["e1","e4","e7"]},"conditions":[{"text":"Territorial scope: the Justel consolidation notes the repeal of the decree for the Walloon Region by the Walloon government decree of 16 December 2020, art. 72, in force 1 March 2021; the rule therefore no longer applies to works in the Walloon Region. The repealing decree itself is not archived.","evidenceIds":["e21"]},{"text":"Works that strongly hinder traffic (art. 4.1) withdraw at least one lane or the width of a lane from traffic on the carriageway at some point; the D1 sign is always placed above the start barrier. Works that hardly hinder traffic (art. 4.2) withdraw less than a lane or less than the width of a lane, or lie off the carriageway but influence traffic on it; for them the D1 sign above the start device is required only if at least part of the works lies on the carriageway.","evidenceIds":["e24","e25","e18","e26","e27","e28","e29"]},{"text":"The A31 distance may be adapted to the layout of the place; the A31 sign is then completed by an additional panel of type I of annex 1.","evidenceIds":["e1","e30","e31"]},{"text":"A 30 km/h C43 sign may be placed where the layout of the place requires it.","evidenceIds":["e2","e3"]},{"text":"Where traffic is forbidden in both directions, each end barrier carries a C3 sign, possibly with \"except local traffic\".","evidenceIds":["e15"]},{"text":"Hardly hindering works (art. 4.2.3° b): where pedestrians, cyclists and moped riders must leave the pavement or cycle path for the carriageway, a corridor is laid out along the works, separated from the works by a sufficiently rigid device or a protective net.","evidenceIds":["e9","e10","e11","e17"]}],"exceptions":[{"text":"In exceptional circumstances of the place the corridor may be reduced to 1 m.","evidenceIds":["e12"]}],"timing":[{"text":"Art. 4 entered into force on 1 October 1999: arts. 3 to 7 enter into force on the first day of the fifth month after their publication in the Gazette of 21 May 1999 (art. 13).","evidenceIds":["e22","e23"]}],"quantities":[{"text":"A31 about 150 m before the device at the start of the works.","evidenceIds":["e1"]},{"text":"Start barrier with at least three amber flashing lights at most 1 m apart and, where a D1 sign is required (see the conditions), a D1 sign whose lower edge is at least 1.50 m above the ground; traffic cones at least 0.40 m high; lateral beacons at most 30 m apart; F47 and end-of-prohibition signs at most 25 m beyond the end.","evidenceIds":["e5","e6","e7","e8","e13","e16","e18","e19","e20","e29"]},{"text":"Corridor at least 1.50 m for one category of users, at least 2 m where pedestrians, cyclists and moped riders share it.","evidenceIds":["e10","e11"]}],"limitations":["Source: Official Gazette of 21 May 1999 (gazette-1999-05-21-works-signalling-annexes, archived PDF of the whole issue). The Poppler layout extraction prints the French and Dutch columns side by side on one line, so each quotation is a fragment of one column; both language versions are authentic. This is the wording as first published, not a consolidated text.","The Justel consolidation of the ministerial decree of 7 May 1999 (road-works-signalling-ministerial-decree-1999, text updated to 11 February 2021) shows the same wording with no later amendment, entry into force on 1 July 1999 and a repeal for the Walloon Region from 1 March 2021 (Walloon government decree of 16 December 2020, art. 72). Per the regulatory register, art. 55 of the Flemish traffic regulation of 19 July 2024 takes the place of art. 78 of the 1975 Road Code from 1 June 2027 and whether this ministerial decree survives in Flanders is unknown; no Brussels replacement is saved. Force in each region on 9 December 2026 was not verified. The jurisdiction field stays BE because it takes one value; the decree no longer applies in the Walloon Region, as the title, actor and first condition state.","Annexes 1 to 4 (additional panels, beacons, signalling devices and the barrier) are drawings that the text extraction does not capture; the types they define (for example type I or II of annex 2) must be read in the original images.","The archived PDF is a whole Gazette issue that also holds individual appointments and company notices with personal data (an earlier copy pinned in the risk register); nothing from those pages is used here.","Passage p-e7c965988ff729d493b9bad5 (start of art. 4) lies outside the assigned packages and is cited as context. Category 3 covers most urban street works of small contractors; the panel rule of this category is in the separate panel proposition of this batch.","For Flie: a site record could carry, as the company's own entries, the works category, the signalling authorisation and the name and telephone number shown on the signalling panel; Flie should not decide the category, the distances or whether the signalling is sufficient, and the authorisation of the mayor or road authority may require more.","LR5 improvement 2026-12-24: after two blind Opus initial reviews (claude-w25-rev-a and -b), the Walloon repeal from 1 March 2021 is stated in the title, actor and conditions, the D1 sign is limited for works that hardly hinder traffic to works at least partly on the carriageway (art. 4.2.2°), the adaptable A31 distance with its type I panel and the commencement of art. 4 on 1 October 1999 (art. 13) are added. Quotations re-checked against the archived texts.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### gazette-1999-05-21-works-signalling-annexes p-fe92a0dae3019b6b5e8f0765 (context by lk-0cb75c4b-bce6-4c83-a7e8-b6ad4e8118ec, lk-4bd1d4f4-5a25-48f2-8acf-2ad1d9020e09, lk-5fb60b2a-ed74-40bb-8e74-a030924d0528, lk-9adfd369-7069-4083-bdf5-47bd64ee8c07, lk-a7bf7200-b6cb-43dd-9565-342ff5fd98b3)

```text
ment jusqu’à une distance d’environ 200 m les travaux sont arrêtés et la tot op een afstand van ongeveer 200 m wordt het werk gestaakt en het
circulation normale est rétablie. normale verkeer hersteld.
Si, pour des raisons fortuites, la circulation normale ne peut pas être Indien om een of andere reden het normaal verkeer niet kan worden
rétablie, la signalisation du chantier est maintenue et complétée, hersteld, blijft de signalisatie van het werk staan en worden de
s’agissant de la signalisation de guidage et latérale, par des feux signalisatie van de geleiding en de zijdelingse signalisatie aangevuld
jaune-orange clignotants. met oranjegele knipperlichten.
Le signal F47 et le panneau indiquant en jaune sur fond noir le nom Het verkeersbord F47 en het bord waarop in het geel, op een zwarte
du responsable de la signalisation et son numéro de téléphone, sont achtergrond, de naam staat van de verantwoordelijke voor de signali-
placés conformément aux dispositions qui sont applicables pour satie en diens telefoonnummer, worden geplaatst overeenkomstig de
chaque catégorie de chantier. voorschriften voor elke categorie van werken.
```

### gazette-1999-05-21-works-signalling-annexes p-c545f8a5c2e7f2eaa0c373cb (cited by lk-0cb75c4b-bce6-4c83-a7e8-b6ad4e8118ec, lk-4bd1d4f4-5a25-48f2-8acf-2ad1d9020e09, lk-5fb60b2a-ed74-40bb-8e74-a030924d0528, lk-9adfd369-7069-4083-bdf5-47bd64ee8c07, lk-a7bf7200-b6cb-43dd-9565-342ff5fd98b3)

```text
Art. 7. Chantiers de 6ème catégorie. Art. 7. Werken van 6e categorie.
7.1. Chantiers réalisés totalement ou en partie sur la chaussée et/ou 7.1. Werken uitgevoerd geheel of gedeeltelijk op de rijbaan en/of op
sur la piste cyclable et à moins de 0,50 m du bord de celle-ci. het fietspad en op minder dan 0,50 m van de rand ervan.
7.1.1° sur les voies publiques où la vitesse maximale autorisée est 7.1.1° op openbare wegen waarop de maximum toegelaten snelheid
inférieure ou égale à 50 km à l’heure : lager is dan of gelijk aan 50 km per uur :
Le véhicule utilisé pour les chantiers est, sur les parties avant et Het voertuig gebruikt bij de werken is op de voor- en achterkant
arrière, pourvu de bandes alternées de couleur rouge et blanche de voorzien van afwisselend rode en witte strepen van ten minste 0,10 m
0,10 m de largeur au minimum et inclinées d’environ 45° par rapport à breed, die met de verticale as van het voertuig een hoek van ongeveer
la verticale du véhicule. 45° vormen.
Si la structure de ce véhicule ne permet pas d’avoir une surface d’au Indien de structuur van dit voertuig niet toelaat een oppervlakte van
moins 1,00 m2 divisée en bandes ou si la hauteur de ces bandes est ten minste 1,00 m2 van strepen te voorzien, of indien deze strepen
inférieure à 0,50 m, un panneau d’au moins 0,50 m de hauteur et d’une minder dan 0,50 m hoog zijn, wordt een bord voorzien van dezelfde
largeur approximativement égale à celle du véhicule, revêtu des mêmes afwisselende strepen, met een hoogte van ten minste 0,50 m en een
bandes alternées, est fixé au véhicule. breedte die ongeveer gelijk is aan die van het voertuig, aan dat voertuig
vastgemaakt.
MONITEUR BELGE — 21.05.1999 — BELGISCH STAATSBLAD 17821
Ce véhicule est également équipé : Dit voertuig is eveneens uitgerust met :
- d’au moins deux feux jaune-orange clignotants, placés au-dessus du - ten minste twee oranjegele knipperlichten bovenop het voertuig
véhicule. aangebracht.
Ces feux peuvent clignoter indépendamment, simultanément ou en Deze lichten mogen onafhankelijk, gelijktijdig of opeenvolgend
```

### gazette-1999-05-21-works-signalling-annexes p-c81efdf71928faffcbc33b91 (cited by lk-0cb75c4b-bce6-4c83-a7e8-b6ad4e8118ec, lk-4bd1d4f4-5a25-48f2-8acf-2ad1d9020e09, lk-5fb60b2a-ed74-40bb-8e74-a030924d0528, lk-9adfd369-7069-4083-bdf5-47bd64ee8c07, lk-a7bf7200-b6cb-43dd-9565-342ff5fd98b3)

```text
cadence; knipperen;
- d’un signal A31 dirigé vers le trafic concerné; le côté de ce signal ne - een verkeersbord A31 gericht naar het betrokken verkeer; de zijde
peut être inférieur à 0,70 m et son bord inférieur, dans la mesure du van dit verkeersbord mag niet minder zijn dan 0,70 m en zijn
possible, ne peut se trouver à moins de 1,50 m du sol. onderrand mag zich, in de mate van het mogelijke, niet op minder dan
1,50 m boven de grond bevinden.
7.1.2° De plus, si la vitesse maximale autorisée est supérieure à 7.1.2° Indien de maximum toegelaten snelheid hoger is dan 50 km/h
50 km/h et inférieure ou égale à 90 km/h, un signal D1, dont la flèche en lager dan of gelijk aan 90 km/h, wordt bovendien een verkeersbord
est inclinée à environ 45° vers le sol indiquant la direction obligatoire D1 waarvan de pijl onder een hoek van ongeveer 45° naar beneden
est placé. Si la circulation est admise de part et d’autre du véhicule, un gericht is, die de verplichte rijrichting aangeeft, aangebracht. Indien het
signal F21 est placé au milieu du véhicule. Ces signaux sont dirigés vers verkeer aan de ene en de andere kant van het voertuig toegelaten is,
le trafic concerné et placés, dans la mesure du possible, à une hauteur wordt een verkeersbord F21 aangebracht op het midden van het
minimale de 1,50 m. Le signal D1 a un diamètre minimal de 0,70 m. Le voertuig. Deze verkeersborden worden gericht naar het betrokken
signal F21 a une dimension minimale de 0,60 m x 0,40 m. verkeer en in de mate van het mogelijke aangebracht op een hoogte van
ten minste 1,50 m. Het verkeersbord D1 heeft een diameter van ten
minste 0,70 m. Het verkeersbord F21 meet ten minste 0,60 m x 0,40 m.
7.1.3° Si la vitesse maximale autorisée est supérieure à 90 km à 7.1.3° Indien de maximum toegelaten snelheid hoger is dan 90 km
l’heure, le véhicule doit être équipé du dispositif du type II de per uur wordt het voertuig uitgerust met de inrichting van type II van
l’annexe 3 au présent arrêté. bijlage 3 bij dit besluit.
Ce véhicule est annoncé à environ 500 m par un véhicule de Dit voertuig wordt op ongeveer 500 m aangekondigd door een
présignalisation, sur lequel le dispositif du type I de l’annexe 3 au voorsignalisatievoertuig waarop de inrichting van type I van bijlage 3
```

### gazette-1999-05-21-works-signalling-annexes p-be33f0ce8664a4fe4ceca007 (cited by lk-0cb75c4b-bce6-4c83-a7e8-b6ad4e8118ec, lk-4bd1d4f4-5a25-48f2-8acf-2ad1d9020e09, lk-5fb60b2a-ed74-40bb-8e74-a030924d0528, lk-9adfd369-7069-4083-bdf5-47bd64ee8c07, lk-a7bf7200-b6cb-43dd-9565-342ff5fd98b3)

```text
présent arrêté est placé et sur lequel le signal A31 et éventuellement le bij dit besluit is aangebracht en waarop het verkeersbord A31 en
signal F79 sont apposés. eventueel het verkeersbord F79 zijn aangebracht.
7.2. Le véhicule qui est utilisé pour des chantiers en dehors de la 7.2. Het voertuig dat gebruikt wordt voor werken uitgevoerd buiten
chaussée et/ou de la piste cyclable et à au moins 0,50 m du bord de de rijbaan en/of het fietspad op ten minste 0,50 m van de rand ervan,
celle-ci, est équipé comme prévu à l’article 7.1.1° is uitgerust zoals voorzien in artikel 7.1.1°.
7.3. S’il n’est pas possible de munir le véhicule utilisé sur le chantier 7.3. Indien het bij de werken gebruikte voertuig niet kan voorzien
de l’équipement prévu ci-dessus, il est accompagné d’un véhicule de worden van de hierboven voorziene uitrusting, wordt het vergezeld
sécurité pourvu de cet équipement. door een veiligheidsvoertuig dat deze uitrusting voert.
7.4. Les véhicules utilisés pour la viabilité hivernale des routes sont 7.4. De voertuigen die gebruikt worden voor het berijdbaar houden
équipés d’au moins deux feux jaune-orange clignotants placés au-dessus van de wegen in de winter worden minstens uitgerust met twee
du véhicule. oranjegele knipperlichten bovenop het voertuig.
7.5. Les véhicules d’entretien de la voirie dont le gabarit et la 7.5. De voertuigen voor het onderhoud van de wegen, wanneer de
structure ne permettent pas de placer la signalisation requise dans le afmetingen en de structuur ervan het onmogelijk maken om de
présent article, sont équipés d’au moins deux feux jaune-orange signalisatie vereist bij dit artikel aan te brengen, worden minstens
clignotants placés au-dessus du véhicule et du signal A31. uitgerust met twee oranjegele knipperlichten bovenop het voertuig en
het verkeersbord A31.
Dans ce cas, le signal A31 a un côté d’au moins 0,40 m. Het verkeersbord A31 heeft in dit geval een zijde van ten minste
0,40 m.
```

### gazette-1999-05-21-works-signalling-annexes p-2b5d804f324a3533c929530e (context by lk-0cb75c4b-bce6-4c83-a7e8-b6ad4e8118ec, lk-4bd1d4f4-5a25-48f2-8acf-2ad1d9020e09, lk-5fb60b2a-ed74-40bb-8e74-a030924d0528, lk-9adfd369-7069-4083-bdf5-47bd64ee8c07, lk-a7bf7200-b6cb-43dd-9565-342ff5fd98b3)

```text
Art. 8. Signalisation des conteneurs. Art. 8. Signalisatie van containers.
8.1. Les conteneurs placés sur la voie publique doivent être pourvus 8.1. De containers die worden geplaatst op de openbare weg moeten
sur les parties avant et arrière de bandes alternées de couleur rouge et op de voor- en achterkanten voorzien zijn van afwisselende rode en
blanche de 0,10 m de largeur au minimum et inclinées d’environ 45° par witte strepen van ten minste 0,10 m breed die met de verticale as van de
rapport à la verticale du véhicule. container een hoek van ongeveer 45° vormen.
Si le conteneur n’offre pas une surface d’au moins 1,00 m2 divisée en Indien de container niet over een oppervlakte beschikt van ten
bandes ou si la hauteur de ces bandes est inférieure à 0,50 m, un minste 1,00 m2 waarop zulke strepen kunnen worden aangebracht of
panneau d’au moins 0,50 m de hauteur et d’une largeur approximati- indien die strepen minder dan 0,50 m hoog zijn, wordt een bord
vement égale à celle du conteneur, revêtu des mêmes bandes alternées, voorzien van dezelfde strepen, met een hoogte van ten minste 0,50 m en
est fixé audit conteneur. een breedte die ongeveer gelijk is aan die van de container, aan deze
container vastgemaakt.
17822 MONITEUR BELGE — 21.05.1999 — BELGISCH STAATSBLAD
8.2. Un signal D1 d’un diamètre minimal de 0,70 m, dont la flèche est 8.2. Een verkeersbord D1 met een diameter van ten minste 0,70 m,
inclinée à environ 45° vers le sol, est placé du côté où la circulation est waarvan de pijl onder een hoek van ongeveer 45° naar beneden gericht
autorisée. is, wordt aangebracht aan de kant waar het verkeer toegelaten is.
Un feu jaune-orange clignotant est placé au-dessus du signal D1. Een oranjegeel knipperlicht wordt boven het verkeersbord D1
aangebracht.
8.3. Le conteneur est disposé de manière à n’autoriser la circulation 8.3. De container wordt zodanig geplaatst dat het verkeer slechts aan
que d’un côté. één zijde mogelijk is.
8.4. L’article 4.2., 3°, b), est applicable lorsque le conteneur oblige les 8.4. Artikel 4.2., 3°, b), is van toepassing wanneer de container zo
```

### gazette-1999-05-21-works-signalling-annexes p-2d82e6bc6c0281869adb73c7 (context by lk-452e9784-44b3-46c1-b228-00a94cebaa3a, lk-9e8f9663-f660-440e-8e85-dfc5b3e7546c, lk-f74d15f1-dd26-485a-b540-f56eba0b8d07, lk-ff0353e4-f795-433e-9056-a28b80085b23)

```text
responsable de la signalisation et son numéro de téléphone. de verantwoordelijke voor de signalisatie en diens telefoonnummer.
La hauteur des lettres et des chiffres apposés sur ce panneau est d’au De letters en cijfers op dit bord hebben een hoogte van ten minste
moins 0,06 m. 0,06 m.
```

### gazette-1999-05-21-works-signalling-annexes p-6ae3b66b74e5c5141ee5f802 (cited by lk-452e9784-44b3-46c1-b228-00a94cebaa3a, lk-9e8f9663-f660-440e-8e85-dfc5b3e7546c, lk-f74d15f1-dd26-485a-b540-f56eba0b8d07)

```text
Art. 5. Chantiers de 4ème catégorie. Art. 5. Werken van 4e categorie.
5.1. L’emplacement du chantier oblige les piétons, les conducteurs de 5.1. De ligging van het werk noodzaakt de voetgangers, de fietsers en
bicyclettes et de cyclomoteurs à deux roues de quitter le trottoir ou la de bestuurders van tweewielige bromfietsen om het trottoir of fietspad
piste cyclable, sans emprunter la chaussée. te verlaten, zonder op de rijbaan te komen.
5.1.1° signalisation à distance : 5.1.1° signalisatie op afstand :
un signal A31 complété par un panneau additionnel du type I de een verkeersbord A31 aangevuld met een onderbord van type I van
l’annexe 1 au présent arrêté, est placé à 50 m du début du chantier. bijlage 1 bij dit besluit, wordt geplaatst op 50 m vóór het begin van het
werk.
5.1.2° signalisation sur place, au début du chantier : 5.1.2° signalisatie ter plaatse aan het begin van het werk :
un dispositif de l’annexe 4 au présent arrêté doit être placé au début een inrichting van bijlage 4 bij dit besluit moet aan het begin van het
du chantier. Au moins un feu jaune-orange clignotant doit être placé sur werk geplaatst worden. Er moet ten minste één oranjegeel knipperlicht
le dispositif. op de inrichting geplaatst worden.
5.1.3° signalisation latérale : 5.1.3° zijdelingse signalisatie :
a) Le long du chantier, un couloir est aménagé : a) Langsheen het werk wordt een gang aangebracht van :
- d’au moins 1,50 m lorsqu’une seule de ces catégories d’usagers doit - ten minste 1,50 m wanneer slechts één van de categorieën van
l’emprunter; weggebruikers er moet gebruik van maken;
- d’au moins 2 m lorsque tant les piétons que les cyclistes et les - ten minste 2 m wanneer zowel voetgangers, fietsers als bestuurders
conducteurs de cyclomoteurs à deux roues doivent l’emprunter. van tweewielige bromfietsen er samen moeten gebruik van maken.
Lorsque dans des circonstances exceptionnelles des lieux, cela n’est pas Wanneer in uitzonderlijke omstandigheden de plaatsgesteldheid dit
possible, la largeur du couloir peut être réduite à 1 m. niet toelaat, mag de breedte van de gang teruggebracht worden tot 1 m.
```

### gazette-1999-05-21-works-signalling-annexes p-358d5d5aeee477c8ed7d255b (cited by lk-452e9784-44b3-46c1-b228-00a94cebaa3a, lk-9e8f9663-f660-440e-8e85-dfc5b3e7546c, lk-f74d15f1-dd26-485a-b540-f56eba0b8d07)

```text
b) Le balisage latéral qui sépare la circulation des piétons, des b) De zijdelingse afbakening die het verkeer van de voetgangers, de
cyclistes et des conducteurs de cyclomoteurs à deux roues de celle des fietsers en de bestuurders van tweewielige bromfietsen van dat van de
autres usagers, est réalisé par un des dispositifs du type II de l’annexe 2 andere weggebruikers scheidt, wordt aangebracht door een van de
au présent arrêté et éclairé de manière adéquate. middelen van type II van bijlage 2 bij dit besluit en op gepaste manier
verlicht.
S’il est fait usage de cônes de trafic, ils ont une hauteur minimale de Wanneer verkeerskegels worden gebruikt, hebben zij een minimale
0,40 m. hoogte van 0,40 m.
c) Lorsque la différence de niveau entre le chantier et l’endroit où les c) Wanneer het niveauverschil tussen het werk en de plaats waar de
piétons, les cyclistes et les conducteurs de cyclomoteurs à deux roues se voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen
trouvent, est de plus de 0,20 m, soit un dispositif suffisamment solide, zich bevinden meer dan 0,20 m bedraagt, wordt over de volledige
soit un filet de protection est placé sur toute la longueur. lengte hetzij een voldoende stevige inrichting, hetzij een beschermnet
aangebracht.
Si cette différence de niveau est inférieure à 0,20 m, il est fait usage Indien dit niveauverschil minder dan 0,20 m bedraagt, worden de
de cônes de trafic du type II de l’annexe 2 au présent arrêté. verkeerskegels van type II van bijlage 2 bij dit besluit gebruikt.
Ils sont espacés au maximum de 5 m. Zij worden ten hoogste op 5 m van elkaar geplaatst.
Ils ont une hauteur minimale de 0,40 m. Zij hebben een minimale hoogte van 0,40 m.
d) La signalisation latérale est éclairée de manière adéquate au moyen d) De zijdelingse signalisatie wordt op gepaste manier verlicht met
de lampes de couleur blanche ou jaunâtre. witte of gele lampen.
5.1.4° Signalisation de fin de chantier : 5.1.4° Signalisatie van het einde van het werk :
a) Le signal F47 est placé à 25 m environ au-delà de la fin du chantier a) Het verkeersbord F47 wordt geplaatst op ongeveer 25 m voorbij
```

### gazette-1999-05-21-works-signalling-annexes p-3c2e457e9d1161d6c5ca4977 (cited by lk-452e9784-44b3-46c1-b228-00a94cebaa3a, lk-f74d15f1-dd26-485a-b540-f56eba0b8d07)

```text
ou après le dernier dispositif de balisage. het einde van het werk of voorbij het laatste afbakeningsmiddel.
b) L’entrepreneur place à 30 m environ au-delà de la fin du chantier, b) Ongeveer 30 m voorbij het werk plaatst de aannemer een bord
un panneau indiquant en jaune sur fond noir le nom du responsable de waarop in het geel, op een zwarte achtergrond, de naam staat van de
la signalisation et son numéro de téléphone. verantwoordelijke voor de signalisatie en diens telefoonnummer.
La hauteur des lettres et des chiffres apposés sur ce panneau est d’au De letters en cijfers op dit bord hebben een hoogte van ten minste
moins 0,06 m. 0,06 m.
MONITEUR BELGE — 21.05.1999 — BELGISCH STAATSBLAD 17819
5.2. L’emplacement du chantier n’oblige pas les piétons, les cyclistes 5.2. De ligging van het werk noodzaakt de voetgangers, de fietsers en
et les conducteurs de cyclomoteurs à deux roues de quitter le trottoir ou de bestuurders van tweewielige bromfietsen niet om het trottoir of het
la piste cyclable : fietspad te verlaten :
La signalisation mentionnée ci-après ne peut être placée pour autant De hierna vermelde signalisatie mag slechts geplaatst worden
que les piétons, les cyclistes et les conducteurs de cyclomoteurs à deux voorzover de voetgangers, de fietsers en de bestuurders van tweewie-
roues disposent d’un couloir d’au moins 1,00 m. lige bromfietsen over een gang beschikken van ten minste 1,00 m breed.
Si ce n’est pas le cas, le chantier est signalé conformément à Is dit niet het geval, dan wordt het werk gesignaleerd overeenkom-
l’article 5.1. du présent arrêté. stig artikel 5.1. van dit besluit.
5.2.1. Chantiers qui sont établis sur une distance de plus de 20 m 5.2.1. Werken die ingeplant zijn over een afstand van meer dan
environ. ongeveer 20 m.
5.2.1.1° signalisation à distance : 5.2.1.1° signalisatie op afstand :
le signal A31, complété par un panneau additionnel du type I de het verkeersbord A31 aangevuld met een onderbord van type I van
l’annexe 1 au présent arrêté, est placé à environ 50 m. bijlage 1 bij dit besluit, wordt geplaatst op ongeveer 50 m.
```

### gazette-1999-05-21-works-signalling-annexes p-b5f38303d781b1e33c4870de (context by lk-60e5067f-1cc2-4e11-873b-e9d66123b774)

```text
a) La signalisation prévue à l’article 2.2.1.3° pour les autoroutes est a) De signalisatie voorzien voor de autosnelwegen bij artikel 2.2.1. 3°
applicable. is van toepassing.
b) Si l’emplacement du chantier oblige les piétons, les cyclistes et les b) Indien de inplanting van het werk de voetgangers, de fietsers en de
conducteurs de cyclomoteurs à deux roues de quitter le trottoir ou la bestuurders van tweewielige bromfietsen noodzaakt het trottoir of het
piste cyclable et de circuler sur la chaussée, un couloir d’au moins fietspad te verlaten en de rijbaan te volgen, wordt langsheen het werk
1,00 m de largeur est aménagé le long du chantier. Dans ce cas, la zone een gang aangebracht van ten minste 1,00 m breed. In dit geval is de
de sécurité prévue à l’article 2.1.1.3° n’est pas obligatoire. veiligheidszone voorzien in artikel 2.1.1.3° niet verplicht.
Dans ce cas : In dit geval wordt :
— le balisage qui sépare la circulation des piétons, des cyclistes et des — de afbakening die het verkeer van de voetgangers, de fietsers en
conducteurs de cyclomoteurs à deux roues de celle des autres usagers, de bestuurders van tweewielige bromfietsen scheidt van dat van de
est réalisé et éclairé conformément aux dispositions de l’article 2.2.1.3°; andere weggebruikers, aangebracht en verlicht overeenkomstig de
bepalingen van artikel 2.2.1. 3°;
— le balisage qui sépare la circulation des piétons, des cyclistes et des — de afbakening die het verkeer van de voetgangers, de fietsers en
conducteurs de cyclomoteurs à deux roues du chantier est réalisé, sur de bestuurders van tweewielige bromfietsen scheidt van het werk
toute la longueur, soit par un dispositif rigide, soit par un filet de aangebracht, over de volledige lengte hetzij door een stevige inrichting
protection, et éclairé de manière adéquate. hetzij door een beschermnet, en op een gepaste manier verlicht.
2.2.2.4° Signalisation de fin de chantier : 2.2.2.4° Signalisatie van het einde van het werk :
La signalisation prévue à l’article 2.2.1.4° pour les autoroutes est De signalisatie voorzien voor de autosnelwegen bij artikel 2.2.1. 4° is
applicable. van toepassing.
```

### gazette-1999-05-21-works-signalling-annexes p-799b0716c296a5594799a738 (cited by lk-60e5067f-1cc2-4e11-873b-e9d66123b774)

```text
Art. 3. Chantiers de 2ème catégorie. Art. 3. Werken van 2e categorie.
3.1. Chantiers gênant fortement la circulation. 3.1. Werken die het verkeer sterk hinderen.
Il s’agit de chantiers qui, à un endroit quelconque, ont une largeur Het betreft de werken die op welke plaats ook, zo breed zijn dat ten
telle qu’au moins une bande ou la largeur d’une bande de circulation minste een rijstrook of de breedte van een rijstrook onttrokken wordt
est soustraite au trafic sur la chaussée. aan het verkeer op de rijbaan.
3.1.1° Signalisation à distance : 3.1.1° Signalisatie op afstand :
a) Les distances mentionnées ci-après sont approximatives et mesu- a) De hierna vermelde afstanden zijn benaderend en worden gemeten
rées à partir du dispositif placé à l’endroit où commence le chantier; vanaf de inrichting geplaatst op de plaats waar het werk begint; zij
elles peuvent être adaptées à la disposition des lieux. mogen aangepast worden aan de plaatsgesteldheid.
b) Le signal A31 est placé à 400 m et complété par un panneau b) Het verkeersbord A31 wordt geplaatst op 400 m en aangevuld met
additionnel du type I de l’annexe 1 au présent arrêté. een onderbord van het type I van bijlage 1 bij dit besluit.
c) Le signal A31 ou un signal de danger plus approprié est placé à c) Het verkeersbord A31 of een beter aangepast gevaarsbord wordt
150 m. geplaatst op 150 m.
d) Un signal C43 limitant la vitesse à 50 km/h est placé au-dessous du d) Een verkeersbord C43 dat de snelheid tot 50 km/h beperkt, wordt
signal de danger à moins que la disposition des lieux n’impose déjà onder het gevaarsbord aangebracht, indien ten minste de plaatsgesteld-
avant une vitesse inférieure. heid niet voordien reeds een lagere snelheid vereiste.
Ce signal C43 limitant la vitesse à 50 km/h est annoncé à 200 m par Dit verkeersbord C43 dat de snelheid tot 50 km/h beperkt, wordt op
un signal identique complété par un panneau additionnel du type I de 200 m aangekondigd door een identiek verkeersbord, aangevuld met
l’annexe 1 au présent arrêté. een onderbord van het type I van bijlage 1 bij dit besluit.
e) Le dispositif du type I de l’annexe 3 au présent arrêté peut être e) De inrichting van type I van bijlage 3 bij dit besluit mag worden
```

### gazette-1999-05-21-works-signalling-annexes p-6de9f5236a44d627fa66a190 (context by lk-60e5067f-1cc2-4e11-873b-e9d66123b774)

```text
placé. Dans ce cas, les signaux A31 ou des signaux de danger plus geplaatst. In dit geval, worden de verkeersborden A31 of beter
appropriés et C43 sont incorporés dans ce dispositif. aangepaste gevaarsborden en C43 opgenomen in de inrichting.
f) Lorsque le nombre de bandes de circulation diminue ou lorsque les f) Wanneer het aantal rijstroken vermindert of wanneer de rijstroken
bandes de circulation se déportent, un signal du type F79 à F85 est uitwijken, wordt een verkeersbord van het model F79 tot F85 geplaatst,
placé, sauf si une seule bande de circulation reste disponible pour la behalve indien slechts één rijstrook beschikbaar blijft voor het verkeer
circulation dans les deux directions et que la circulation est réglée par in beide richtingen en dit verkeer geregeld wordt door de verkeersbor-
les signaux B19 et B21 ou par des signaux lumineux de circulation. den B19 en B21 of door verkeerslichten.
Ce signal est placé à 500 m avant le signal A31 prévu au b). Dit verkeersbord wordt geplaatst op 500 m voor het verkeersbord
A31 voorzien onder b).
Dans ce cas, un guidage est réalisé à 50 m à partir de l’endroit où In dit geval wordt een geleiding aangebracht vanop een afstand van
commence le chantier. 50 m vanaf het begin van het werk.
Le balisage est réalisé par un des dispositifs du type I de l’annexe 2 De geleiding wordt aangebracht door een van de middelen van type I
au présent arrêté. van bijlage 2 bij dit besluit.
Les balises sont espacées de 10 m au maximum. De bakens zijn ten hoogste 10 m van elkaar verwijderd.
Alternativement, au moins une balise sur deux est pourvue d’un Afwisselend wordt minstens één baken op twee voorzien van witte
éclairage réalisé au moyen de lampes de couleur blanche ou jaunâtre. of geelachtige lampen.
3.1.2° Signalisation sur place au début du chantier : 3.1.2° Signalisatie ter plaatse aan het begin van het werk :
a) Un dispositif de l’annexe 4 au présent arrêté est placé au début du a) Een inrichting van bijlage 4 bij dit besluit wordt geplaatst aan het
chantier. begin van het werk.
17814 MONITEUR BELGE — 21.05.1999 — BELGISCH STAATSBLAD
```

### gazette-1999-05-21-works-signalling-annexes p-0c39dca13f7374ce97830588 (context by lk-60e5067f-1cc2-4e11-873b-e9d66123b774)

```text
knipperlicht wordt boven dit verkeersbord geplaatst.
d) Si l’emplacement du chantier est tel que la circulation est interdite d) Indien de inplanting van het werk zo is dat het verkeer op de
dans les deux sens sur la chaussée, la barrière placée à chacune des rijbaan in de twee richtingen verboden is, wordt boven het hek,
extrémités du chantier sera surmontée en son milieu par un signal C3 geplaatst aan elk van de uiteinden van het werk, in het midden een
complété, éventuellement, par le panneau additionnel ″EXCEPTE verkeersbord C3 aangebracht, eventueel aangevuld met een onderbord
CIRCULATION LOCALE″ du type II de l’annexe 1 au présent arrêté; le ″UITGEZONDERD PLAATSELIJK VERKEER″, van het type II van
bord inférieur de ce signal se trouve au moins à 1,50 m du sol. Un feu bijlage 1 bij dit besluit; de onderrand van dit verkeersbord bevindt zich
jaune-orange clignotant est placé au-dessus du signal. op ten minste 1,50 m boven de grond. Een oranjegeel knipperlicht
wordt boven het verkeersbord geplaatst.
e) Le dispositif visé au a) peut être remplacé ou complété par le e) De inrichting bedoeld onder a) mag worden vervangen door of
dispositif du type II de l’annexe 3 au présent arrêté. aangevuld met de inrichting van type II van bijlage 3 bij dit besluit.
3.1.3° Signalisation latérale : 3.1.3° Zijdelingse signalisatie :
Le balisage latéral est réalisé par un des dispositifs du type II de De zijdelingse afbakening wordt aangebracht door een van de
l’annexe 2 au présent arrêté. middelen van type II van bijlage 2 bij dit besluit.
Ces dispositifs de balisage sont espacés au maximum de 30 m; ils Deze afbakeningsmiddelen zijn ten hoogste 30 m van elkaar
sont pourvus d’un éclairage réalisé au moyen de lampes de couleur verwijderd; zij zijn voorzien van een verlichting met witte of geelach-
blanche ou jaunâtre. tige lampen.
3.1.4° Signalisation de fin de chantier : 3.1.4° Signalisatie van het einde van het werk :
a) Le signal F47 et les signaux de fin d’interdiction sont placés à 25 m a) Het verkeersbord F47 en de verkeersborden die het einde van een
environ au-delà de la fin du chantier ou après le dernier dispositif de verbod aanduiden worden geplaatst op ongeveer 25 m voorbij het
```

### gazette-1999-05-21-works-signalling-annexes p-2fb153a2790d0335b2c51943 (cited by lk-60e5067f-1cc2-4e11-873b-e9d66123b774)

```text
balisage. einde van het werk of voorbij het laatste afbakeningsmiddel.
b) L’entrepreneur place entre 50 m et 100 m au-delà de la fin du b) Tussen 50 m en 100 m voorbij het werk plaatst de aannemer een
chantier, un panneau indiquant en jaune sur fond noir le nom du bord waarop in het geel, op een zwarte achtergrond, de naam staat van
responsable de la signalisation et son numéro de téléphone. de verantwoordelijke voor de signalisatie en diens telefoonnummer.
La hauteur des lettres et des chiffres apposés sur ce panneau est d’au De letters en cijfers op dit bord hebben een hoogte van ten minste
moins 0,12 m. 0,12 m.
3.2. Chantiers gênant peu la circulation. 3.2. Werken die het verkeer weinig hinderen.
Il s’agit de chantiers qui, à un endroit quelconque, ont une largeur Het betreft de werken die op welke plaats ook, zo breed zijn dat
telle que moins d’une bande ou moins de la largeur d’une bande de minder dan een rijstrook of minder dan de breedte van een rijstrook
circulation est soustraite au trafic sur la chaussée, ainsi que ceux qui onttrokken wordt aan het verkeer op de rijbaan, alsook deze die
sont établis en dehors de la chaussée mais qui influencent la circulation ingeplant zijn buiten de rijbaan maar die het verkeer op die rijbaan
sur celle-ci. beı̈nvloeden.
3.2.1° Signalisation à distance : 3.2.1° Signalisatie op afstand :
a) Les distances mentionnées ci-après sont approximatives et mesu- a) De hierna vermelde afstanden zijn benaderend en worden gemeten
rées à partir du dispositif placé à l’endroit où commence le chantier. vanaf de inrichting geplaatst op de plaats waar het werk begint; zij
Elles peuvent être adaptées à la disposition des lieux. mogen aangepast worden aan de plaatsgesteldheid.
b) Le signal A31 est placé à 300 m et complété par un panneau b) Het verkeersbord A31 wordt geplaatst op 300 m en aangevuld met
additionnel du type I de l’annexe 1 au présent arrêté. een onderbord van het type I van bijlage 1 bij dit besluit.
c) Le signal A31 ou un signal de danger plus approprié est placé à c) Het verkeersbord A31 of een beter aangepast gevaarsbord wordt
150 m. Un signal C43 limitant la vitesse à 50 km/h peut être placé geplaatst op 150 m. Een verkeersbord C43 dat de snelheid tot 50 km/h
```

### gazette-1999-05-21-works-signalling-annexes p-fe7f43632671ad69e38165a7 (cited by lk-60e5067f-1cc2-4e11-873b-e9d66123b774)

```text
au-dessous du signal de danger, à moins que la disposition des lieux beperkt, mag onder het gevaarsbord aangebracht worden indien
n’impose déjà avant une vitesse inférieure. tenminste de plaatsgesteldheid niet voordien reeds een lagere snelheid
vereiste.
MONITEUR BELGE — 21.05.1999 — BELGISCH STAATSBLAD 17815
Ce signal C43 limitant la vitesse à 50 km/h est annoncé à 200 m par Dit verkeersbord C43 dat de snelheid tot 50 km/h beperkt, wordt op
un signal identique complété par un panneau additionnel du type I de 200 m aangekondigd door een identiek verkeersbord, aangevuld met
l’annexe 1 au présent arrêté. een onderbord van het type I van bijlage 1 bij dit besluit.
d) Le dispositif du type I de l’annexe 3 au présent arrêté peut être d) De inrichting van type I van bijlage 3 bij dit besluit mag worden
placé. Dans ce cas, les signaux A31 ou un signal de danger plus geplaatst. In dit geval worden de verkeersborden A31, of een beter
approprié et C43 sont incorporés dans le dispositif. aangepast gevaarsbord, en C43 opgenomen in de inrichting.
3.2.2° Signalisation sur place au début du chantier : 3.2.2° Signalisatie ter plaatse aan het begin van het werk :
Un dispositif de l’annexe 4 au présent arrêté est placé au début du Een inrichting van bijlage 4 bij dit besluit wordt geplaatst aan het
chantier. begin van het werk.
Si une partie du chantier au moins est aménagée sur la chaussée, un Indien minstens een gedeelte van het werk op de rijbaan ligt, wordt
signal D1 dont la flèche est inclinée à environ 45° vers le sol est placé een verkeersbord D1 waarvan de pijl onder een hoek van ongeveer 45°
au-dessus du dispositif; son bord inférieur se trouve au moins à 1,50 m naar beneden gericht is, geplaatst boven de inrichting; de onderrand
du sol. Un feu jaune-orange clignotant est placé au-dessus de ce signal. van het verkeersbord bevindt zich op ten minste 1,50 m boven de
grond. Een oranjegeel knipperlicht wordt boven dit verkeersbord
geplaatst.
Sur toute la largeur de la barrière, des feux jaune-orange clignotants Over de ganse breedte van het hek worden oranjegele knipperlichten
```

### gazette-1999-05-21-works-signalling-annexes p-7cbed7efae4cd2649f609b53 (cited by lk-60e5067f-1cc2-4e11-873b-e9d66123b774)

```text
sont fixés à une distance maximale de 1,00 m l’un de l’autre. Le nombre vastgemaakt met een tussenafstand van ten hoogste 1,00 m. Het aantal
de feux ne peut être inférieur à trois. lichten mag niet kleiner zijn dan drie.
Ce dispositif peut être remplacé ou complété par le dispositif du Deze inrichting mag worden vervangen door of aangevuld met de
type II de l’annexe 3 au présent arrêté. inrichting van type II van bijlage 3 bij dit besluit.
3.2.3° Signalisation latérale : 3.2.3° Zijdelingse signalisatie :
a) Le balisage latéral est réalisé par un des dispositifs du type II de a) De zijdelingse afbakening wordt aangebracht door een van de
l’annexe 2 au présent arrêté. middelen van type II van bijlage 2 bij dit besluit.
Ces dispositifs de balisage sont espacés au maximum de 30 m; ils Deze afbakeningsmiddelen zijn ten hoogste 30 m van elkaar
sont pourvus d’un éclairage réalisé au moyen de lampes de couleur verwijderd; zij zijn voorzien van een verlichting met witte of geelach-
blanche ou jaunâtre. tige lampen.
b) Si l’emplacement du chantier oblige les piétons, les cyclistes et les b) Indien de inplanting van het werk de voetgangers, de fietsers en de
conducteurs de cyclomoteurs à deux roues de quitter le trottoir ou la bestuurders van tweewielige bromfietsen noodzaakt het trottoir of het
piste cyclable et de circuler sur la chaussée, un couloir est aménagé le fietspad te verlaten en de rijbaan te volgen, wordt langsheen het werk
long du chantier : een gang aangebracht van :
- d’au moins 1,50 m lorsqu’une seule de ces catégories d’usagers doit - ten minste 1,50 m wanneer slechts één van de categorieën van
l’emprunter; weggebruikers er moet gebruik van maken;
- d’au moins 2 m lorsque tant les piétons que les cyclistes et les - ten minste 2 m wanneer zowel voetgangers, fietsers als bestuurders
conducteurs de cyclomoteurs à deux roues doivent l’emprunter. van tweewielige bromfietsen er samen moeten gebruik van maken.
Lorsque dans des circonstances exceptionnelles des lieux, cela n’est pas Wanneer in uitzonderlijke omstandigheden de plaatsgesteldheid dit
possible, la largeur du couloir peut être réduite à 1 m. niet toelaat, mag de breedte van de gang teruggebracht worden tot 1 m.
```

### gazette-1999-05-21-works-signalling-annexes p-5fb78e4aabd41adbba7c7986 (cited by lk-60e5067f-1cc2-4e11-873b-e9d66123b774, lk-ff0353e4-f795-433e-9056-a28b80085b23)

```text
Dans ce cas : In dit geval wordt :
- le balisage qui sépare la circulation des piétons, des cyclistes et des - de afbakening die het verkeer van de voetgangers, de fietsers en de
conducteurs de cyclomoteurs à deux roues de celle des autres usagers, bestuurders van tweewielige bromfietsen scheidt van dat van de andere
est réalisé et éclairé conformément aux dispositions du a) ci-dessus; weggebruikers, aangebracht en verlicht overeenkomstig de bepalingen
van a) hierboven;
- le balisage qui sépare la circulation des piétons, des cyclistes et des - de afbakening die het verkeer van de voetgangers, de fietsers en de
conducteurs de cyclomoteurs à deux roues du chantier lui-même est bestuurders van tweewielige bromfietsen scheidt van het werk zelf,
réalisé, sur toute sa longueur, soit par un dispositif suffisamment rigide, aangebracht over de volledige lengte, hetzij door een voldoende stevige
soit par un filet de protection, et éclairé de manière adéquate. inrichting, hetzij door een beschermnet, en op gepaste manier verlicht.
3.2.4° Signalisation de fin de chantier : 3.2.4° Signalisatie van het einde van het werk :
a) Le signal F47 et les signaux de fin d’interdiction sont placés à 25 m a) Het verkeersbord F47 en de verkeersborden die het einde van een
environ au-delà de la fin du chantier, ou après le dernier dispositif de verbod aanduiden worden geplaatst op ongeveer 25 m voorbij het
balisage. einde van het werk of voorbij het laatste afbakeningsmiddel.
b) L’entrepreneur place entre 50 m et 100 m au-delà de la fin du b) Tussen 50 m en 100 m voorbij het werk plaatst de aannemer een
chantier, un panneau indiquant en jaune sur fond noir le nom du bord waarop in het geel, op een zwarte achtergrond, de naam staat van
responsable de la signalisation et son numéro de téléphone. de verantwoordelijke voor de signalisatie en diens telefoonnummer.
La hauteur des lettres et des chiffres apposés sur ce panneau est d’au De letters en cijfers op dit bord hebben een hoogte van ten minste
moins 0,12 m. 0,12 m.
```

### gazette-1999-05-21-works-signalling-annexes p-e7c965988ff729d493b9bad5 (cited by lk-60e5067f-1cc2-4e11-873b-e9d66123b774, lk-ff0353e4-f795-433e-9056-a28b80085b23)

```text
Art. 4. Chantiers de 3ème catégorie. Art. 4. Werken van 3e categorie.
4.1. Chantiers gênant fortement la circulation. 4.1. Werken die het verkeer sterk hinderen.
Il s’agit de chantiers qui, à un endroit quelconque, ont une largeur Het betreft de werken die op welke plaats ook, zo breed zijn dat ten
telle qu’au moins une bande ou la largeur d’une bande de circulation minste een rijstrook of de breedte van een rijstrook onttrokken wordt
est soustraite au trafic sur la chaussée. aan het verkeer op de rijbaan.
17816 MONITEUR BELGE — 21.05.1999 — BELGISCH STAATSBLAD
4.1.1° Signalisation à distance : 4.1.1° Signalisatie op afstand :
a) Le signal A31 est placé à environ 150 m du dispositif placé à a) Het verkeersbord A31 wordt geplaatst op ongeveer 150 m van de
l’endroit où commence le chantier. inrichting aangebracht op de plaats waar het werk begint.
Cette distance peut être adaptée à la disposition des lieux; dans ce Deze afstand mag aangepast worden aan de plaatsgesteldheid; in dat
cas, ce signal est complété par un panneau additionnel du type I de geval wordt dit verkeersbord aangevuld met een onderbord van het
l’annexe 1 au présent arrêté. type I van bijlage 1 bij dit besluit.
b) Il peut être fait usage des signaux du modèle F79 à F85. b) Verkeersborden van het model F79 tot F85 mogen gebruikt
worden.
c) Si la disposition des lieux l’exige, un signal C43 limitant la vitesse c) Indien de plaatsgesteldheid het vereist, mag een verkeersbord C43
à 30 km/h peut être placé. dat de snelheid beperkt tot 30 km/h, geplaatst worden.
d) Le dispositif du type I de l’annexe 3 au présent arrêté peut être d) De inrichting van type I van bijlage 3 bij dit besluit mag worden
placé. Dans ce cas, les signaux A31 et C43 sont incorporés dans ce geplaatst. In dit geval worden de verkeersborden A31 en C43 opgeno-
dispositif. men in de inrichting.
4.1.2° Signalisation sur place au début du chantier. 4.1.2° Signalisatie ter plaatse aan het begin van het werk :
```

### gazette-1999-05-21-works-signalling-annexes p-33665e62bddd6c5a99a1280e (cited by lk-9e8f9663-f660-440e-8e85-dfc5b3e7546c, lk-f74d15f1-dd26-485a-b540-f56eba0b8d07)

```text
5.2.1.2° signalisation sur place au début du chantier : 5.2.1.2° signalisatie ter plaatse aan het begin van het werk :
un dispositif de l’annexe 4 au présent arrêté est placé sur toute la een inrichting van bijlage 4 bij dit besluit wordt geplaatst over gans
largeur du chantier. Au moins un feu jaune-orange clignotant est placé de breedte van het werk. Er wordt minstens één oranjegeel knipperlicht
sur le dispositif. op de inrichting geplaatst.
5.2.1.3° signalisation latérale : 5.2.1.3° zijdelingse signalisatie :
a) Lorsque la différence de niveau entre le chantier et l’endroit où les a) Wanneer het niveauverschil tussen het werk en de plaats waar de
piétons, les cyclistes et les conducteurs de cyclomoteurs à deux roues se voetgangers, de fietsers, en de bestuurders van tweewielige bromfiet-
trouvent, est de plus de 0,20 m, soit un dispositif suffisamment solide, sen zich bevinden meer dan 0,20 m bedraagt, wordt over de volledige
soit un filet de protection est placé sur toute la longueur. lengte hetzij een voldoende stevige inrichting, hetzij een beschermnet
aangebracht.
Si cette différence de niveau est inférieure à 0,20 m, il est fait usage Indien dit niveauverschil minder dan 0,20 m bedraagt, worden de
de cônes de trafic du type II de l’annexe 2 au présent arrêté. verkeerskegels van type II van bijlage 2 bij dit besluit gebruikt.
Ils sont espacés au maximum de 5 m. Zij worden ten hoogste op 5 m van elkaar geplaatst.
Ils ont une hauteur minimale de 0,40 m. Zij hebben een minimale hoogte van 0,40 m.
b) La signalisation latérale est éclairée de manière adéquate au moyen b) De zijdelingse signalisatie wordt op gepaste manier verlicht met
de lampes de couleur blanche ou jaunâtre. witte of geelachtige lampen.
c) Le signal F47 est placé à 25 m environ au-delà de la fin du chantier c) Het verkeersbord F47 wordt geplaatst op ongeveer 25 m voorbij
ou après le dernier dispositif de balisage. het einde van het werk of voorbij het laatste afbakeningsmiddel.
L’entrepreneur place à 30 m environ au-delà de la fin du chantier, un Ongeveer 30 m voorbij het werk plaatst de aannemer een bord
panneau indiquant en jaune sur fond noir le nom du responsable de la waarop in het geel, op een zwarte achtergrond, de naam staat van de
```

### gazette-1999-05-21-works-signalling-annexes p-b5181ad4f03523b5b29a6329 (cited by lk-9e8f9663-f660-440e-8e85-dfc5b3e7546c, lk-f74d15f1-dd26-485a-b540-f56eba0b8d07)

```text
signalisation et son numéro de téléphone. verantwoordelijke voor de signalisatie en diens telefoonnummer.
La hauteur des lettres et des chiffres apposés sur ce panneau est d’au De letters en cijfers op dit bord hebben een hoogte van ten minste
moins 0,06 m. 0,06 m.
5.2.2. Chantiers qui sont établis sur une distance de moins de 20 m 5.2.2. Werken die ingeplant zijn over een afstand van minder dan
environ : tout le chantier est balisé soit par un dispositif suffisamment ongeveer 20 m : het volledige werk wordt afgebakend hetzij door een
rigide, soit par un filet de protection, et éclairé de manière adéquate au voldoende stevige inrichting, hetzij door een beschermnet, en op
moyen de lampes de couleur blanche ou jaunâtre. gepaste manier verlicht met witte of geelachtige lampen.
5.3. Chantiers établis sur les accotements sur lesquels les piétons 5.3. Werken die uitgevoerd worden op de bermen die de voetgangers
doivent circuler à défaut de trottoirs. moeten volgen tengevolge van het ontbreken van trottoirs.
5.3.1° Le chantier est délimité soit par un dispositif de l’annexe 4 au 5.3.1° Het werk wordt afgebakend hetzij met een inrichting van
présent arrêté, soit par un des dispositifs du type II de l’annexe 2 au bijlage 4 bij dit besluit, hetzij met een van de middelen van type II van
présent arrêté, soit par un filet de protection. bijlage 2 bij dit besluit, hetzij met een beschermnet.
Le chantier est éclairé de manière adéquate au moyen de lampes de Het werk wordt op gepaste manier verlicht met witte of geelachtige
couleur blanche ou jaunâtre. lampen.
5.3.2° Un couloir d’au moins 1,00 m de largeur doit rester disponible 5.3.2° Er moet een gang van ten minste 1,00 m breed beschikbaar
pour les piétons. blijven voor de voetgangers.
```

### gazette-1999-05-21-works-signalling-annexes p-abafdf72cefc4c0239451b28 (context by lk-9e8f9663-f660-440e-8e85-dfc5b3e7546c, lk-f74d15f1-dd26-485a-b540-f56eba0b8d07)

```text
Art. 6. Chantiers de 5ème catégorie. Art. 6. Werken van 5e categorie.
6.1. Sur les autoroutes et sur les autres voies publiques où la vitesse 6.1. Op de autosnelwegen en op andere openbare wegen waar de
maximale autorisée est supérieure à 90 km/h. maximum toegelaten snelheid hoger is dan 90 km/h.
6.1.1. Chantiers gênant fortement la circulation. 6.1.1. Werken die het verkeer sterk hinderen.
La signalisation prévue aux articles 2.1.1. et 2.1.2. du présent arrêté De signalisatie voorzien in de artikelen 2.1.1. en 2.1.2. van dit besluit
est applicable. zijn van toepassing.
Toutefois : Evenwel :
1° pour la signalisation à distance : 1° voor de signalisatie op afstand :
- le guidage est réalisé par un des dispositifs du type II de l’annexe 2 - wordt de geleiding aangebracht door een van de middelen van type
au présent arrêté. Ils sont placés à une distance maximale de 10 m. Les II van bijlage 2 bij dit besluit. Zij worden op ten hoogste 10 m van elkaar
signaux D1 et un éclairage ne sont pas nécessaires. geplaatst. De verkeersborden D1 en een verlichting zijn niet noodza-
kelijk.
- sur les autoroutes, les signaux du modèle F79 à F85 sont placés à - worden op de autosnelwegen de verkeersborden van het model F79
1.500 m et répétés à 750 m. Ces signaux peuvent être incorporés dans le tot F85 geplaatst op 1.500 m en herhaald op 750 m. Deze borden mogen
dispositif du type I de l’annexe 3 au présent arrêté. Ils ne doivent pas opgenomen worden in de inrichting van type I van bijlage 3 tot dit
être répétés à gauche de la chaussée. besluit. Zij moeten niet herhaald worden aan de linkerkant van de
rijbaan.
- sur les autoroutes, le signal C43 qui limite la vitesse à 70 km/h est - wordt op de autosnelwegen het verkeersbord C43 dat de snelheid
placé à 250 m. Il ne doit pas être répété. beperkt tot 70 km/h geplaatst op 250 m. Het moet niet herhaald
worden.
```

### gazette-1999-05-21-works-signalling-annexes p-29eacceba3dda7c1ce469a24 (cited by lk-ff0353e4-f795-433e-9056-a28b80085b23)

```text
a) Un dispositif de l’annexe 4 au présent arrêté est placé au début du a) Een inrichting van bijlage 4 bij dit besluit wordt geplaatst aan het
chantier. begin van het werk.
Un signal D1 dont la flèche est inclinée à environ 45° vers le sol est Een verkeersbord D1 waarvan de pijl onder een hoek van onge-
placé au-dessus de la barrière; son bord inférieur se trouve au moins à veer 45° naar beneden gericht is, wordt geplaatst boven het hek; de
1,50 m du sol. Un feu jaune-orange clignotant est placé au-dessus de ce onderrand van het verkeersbord bevindt zich op ten minste 1,50 m
signal. boven de grond. Een oranjegeel knipperlicht wordt boven dit verkeers-
bord geplaatst.
Sur toute la largeur de la barrière, des feux jaune-orange clignotants Over de ganse breedte van het hek worden oranjegele knipperlichten
sont fixés à une distance maximale d’un mètre l’un de l’autre. Le vastgemaakt met een tussenafstand van ten hoogste 1 m. Het aantal
nombre de feux ne peut être inférieur à trois. lichten mag niet kleiner zijn dan drie.
b) Si pour une raison quelconque, la barrière n’empêche pas b) Indien om een of andere reden het hek niet helemaal de toegang
entièrement d’avoir accès à la chaussée ou à la partie de la chaussée verhindert tot de rijbaan of tot het gedeelte van de rijbaan dat aan het
soustraite à la circulation, des cônes de trafic sont placés pendant le jour verkeer onttrokken is, worden tijdens de dag verkeerskegels geplaatst
dans le prolongement de la barrière afin d’indiquer efficacement toute in het verlengde van het hek, ten einde gans het gedeelte van de
la partie de la voie publique rendue inaccessible aux usagers. openbare weg dat voor de weggebruikers ontoegankelijk gemaakt is,
afdoende aan te duiden.
c) Si la circulation n’est autorisée que dans un seul sens sur la partie c) Indien op het gedeelte van de rijbaan dat nog toegankelijk is voor
de la chaussée encore accessible à la circulation, la barrière placée à het verkeer, dat verkeer slechts toegelaten wordt in één richting, wordt
l’extrémité opposée du chantier et qui interdit la circulation sur cette boven het hek, geplaatst aan het tegenovergestelde uiteinde van het
même partie de la chaussée, est surmontée en son milieu par un signal werk en dat het verkeer op dit gedeelte van de rijbaan verhindert, in het
```

### gazette-1999-05-21-works-signalling-annexes p-23aa6f252b711503fac6d435 (cited by lk-ff0353e4-f795-433e-9056-a28b80085b23)

```text
sont pourvus d’un éclairage réalisé au moyen de lampes de couleur verwijderd; zij zijn voorzien van een verlichting met witte of geelach-
blanche ou jaunâtre. tige lampen.
MONITEUR BELGE — 21.05.1999 — BELGISCH STAATSBLAD 17817
4.1.4° Signalisation de fin de chantier : 4.1.4° Signalisatie van het einde van het werk :
a) Le signal F47 et les signaux de fin d’interdiction sont placés à 25 m a) Het verkeersbord F47 en de verkeersborden die het einde van een
au maximum au-delà de la fin du chantier, ou après le dernier dispositif verbod aanduiden, worden geplaatst op ten hoogste 25 m voorbij het
de balisage. einde van het werk, of voorbij het laatste afbakeningsmiddel.
b) L’entrepreneur place à 50 m au maximum au-delà de la fin du b) Op ten hoogste 50 m voorbij het werk plaatst de aannemer een
chantier, un panneau indiquant en jaune sur fond noir le nom du bord waarop in het geel, op een zwarte achtergrond, de naam staat van
responsable de la signalisation et son numéro de téléphone. de verantwoordelijke voor de signalisatie en diens telefoonnummer.
La hauteur des lettres et des chiffres apposés sur ce panneau est d’au De letters en cijfers op dit bord hebben een hoogte van ten minste
moins 0,06 m. 0,06 m.
4.2. Chantiers gênant peu la circulation. 4.2. Werken die het verkeer weinig hinderen.
Il s’agit de chantiers, qui à un endroit quelconque, ont une largeur Het betreft de werken die op welke plaats ook, zo breed zijn dat
telle que moins d’une bande ou moins de la largeur d’une bande de minder dan een rijstrook of minder dan de breedte van een rijstrook
circulation est soustraite au trafic sur la chaussée, ainsi que ceux qui onttrokken wordt aan het verkeer op de rijbaan, alsook deze die
sont établis en dehors de la chaussée mais qui influencent la circulation ingeplant zijn buiten de rijbaan maar die het verkeer op die rijbaan
sur celle-ci. beı̈nvloeden.
4.2.1° Signalisation à distance : 4.2.1° Signalisatie op afstand :
a) Le signal A31 est placé à environ 150 m du dispositif placé à a) Het verkeersbord A31 wordt geplaatst op ongeveer 150 m van de
```

### gazette-1999-05-21-works-signalling-annexes p-5e3eb4f14cb9ba3f295718ef (cited by lk-ff0353e4-f795-433e-9056-a28b80085b23)

```text
l’endroit où commence le chantier. inrichting, aangebracht op de plaats waar het werk begint.
Cette distance peut être adaptée à la disposition des lieux; dans ce Deze afstand mag aangepast worden aan de plaatsgesteldheid; in dit
cas, ce signal est complété par un panneau additionnel du type I de geval wordt dit verkeersbord aangevuld met een onderbord van het
l’annexe 1 au présent arrêté. type I van bijlage 1 bij dit besluit.
b) Il peut être fait usage de signaux du modèle F79 à F85. b) Verkeersborden van het model F79 tot F85 mogen gebruikt
worden.
c) Si la disposition des lieux l’exige, un signal C43 limitant la vitesse c) Indien de plaatsgesteldheid het vereist, mag een verkeersbord C43
à 30 km/h peut être placé. dat de snelheid beperkt tot 30 km/h geplaatst worden.
d) Le dispositif du type I de l’annexe 3 au présent arrêté peut être d) De inrichting van type I van bijlage 3 bij dit besluit mag worden
placé. Dans ce cas, les signaux A31 et C43 sont incorporés dans ce geplaatst. In dit geval, worden de verkeersborden A31 en C43
dispositif. opgenomen in de inrichting.
4.2.2° Signalisation sur place au début du chantier : 4.2.2° Signalisatie ter plaatse aan het begin van het werk :
Un dispositif de l’annexe 4 au présent arrêté est placé au début du Een inrichting van bijlage 4 bij dit besluit wordt geplaatst aan het
chantier. begin van het werk.
Si une partie du chantier au moins est aménagée sur la chaussée, un Indien minstens een gedeelte van het werk op de rijbaan ligt, wordt
signal D1 dont la flèche est inclinée à environ 45° vers le sol est placé een verkeersbord D1 waarvan de pijl onder een hoek van ongeveer 45°
au-dessus du dispositif; son bord inférieur se trouve au moins à 1,50 m naar beneden gericht is, geplaatst boven de inrichting; de onderrand
du sol. Un feu jaune-orange clignotant est placé au-dessus de ce signal. van het verkeersbord bevindt zich op ten minste 1,50 m boven de
grond. Een oranjegeel knipperlicht wordt boven dit verkeersbord
geplaatst.
```

### gazette-1999-05-21-works-signalling-annexes p-1a298527228db7e6bd4c7a08 (cited by lk-ff0353e4-f795-433e-9056-a28b80085b23)

```text
Sur toute la largeur de la barrière, des feux jaune-orange clignotants Over de ganse breedte van het hek worden oranjegele knipperlichten
sont fixés à une distance maximale de 1,00 m l’un de l’autre. Le nombre vastgemaakt met een tussenafstand van ten hoogste 1,00 m. Het aantal
de feux ne peut être inférieur à trois. lichten mag niet kleiner zijn dan drie.
Le dispositif peut être remplacé ou complété par un dispositif du Deze inrichting mag vervangen worden door of aangevuld met een
type I de l’annexe 3 au présent arrêté sur lequel le signal D1 est apposé. inrichting van type I van bijlage 3 bij dit besluit waarop het
verkeersbord D1 is aangebracht.
4.2.3° Signalisation latérale : 4.2.3° Zijdelingse signalisatie :
a) Le balisage latéral est réalisé par un des dispositifs du type II de a) De zijdelingse afbakening wordt aangebracht door een van de
l’annexe 2 au présent arrêté. middelen van type II van bijlage 2 bij dit besluit.
S’il est fait usage de cônes de trafic, ils ont une hauteur minimale de Wanneer verkeerskegels worden gebruikt, hebben zij een hoogte van
0,40 m. ten minste 0,40 m.
Ces dispositifs de balisage sont espacés au maximum de 30 m; ils Deze afbakeningsmiddelen zijn ten hoogste 30 m van elkaar
sont pourvus d’un éclairage réalisé au moyen de lampes de couleur verwijderd; zij zijn voorzien van een verlichting met witte of geelach-
blanche ou jaunâtre. tige lampen.
b) Si l’emplacement du chantier oblige les piétons et les conducteurs b) Indien de inplanting van het werk de voetgangers, de fietsers en de
de bicyclettes et de cyclomoteurs à deux roues de quitter le trottoir ou bestuurders van tweewielige bromfietsen noodzaakt om het trottoir of
la piste cyclable et de circuler sur la chaussée, un couloir est aménagé het fietspad te verlaten en de rijbaan te volgen, wordt een gang
le long du chantier : aangebracht langsheen het volledige werk van :
- d’au moins 1,50 m lorsqu’une seule de ces catégories d’usagers doit - ten minste 1,50 m wanneer slechts één van de categorieën van
l’emprunter; weggebruikers er moet gebruik van maken;
```

### gazette-1999-05-21-works-signalling-annexes p-26b5d3a4b167b4d65171631b (cited by lk-ff0353e4-f795-433e-9056-a28b80085b23)

```text
C1 dont le bord inférieur se trouve au moins à 1,50 m du sol. Un feu midden een verkeersbord C1 aangebracht, waarvan de onderrand zich
jaune-orange clignotant est placé au-dessus de ce signal. op ten minste 1,50 m boven de grond bevindt. Een oranjegeel
knipperlicht wordt boven dit verkeersbord geplaatst.
d) Si l’emplacement du chantier est tel que la circulation est interdite d) Indien de opstelling van het werk zo is dat het verkeer op de
dans les deux sens sur la chaussée, la barrière placée à chacune des rijbaan in de twee richtingen verboden is, wordt boven het hek,
extrémités du chantier sera surmonté en son milieu par un signal C3 geplaatst aan elk van de uiteinden van het werk, in het midden een
complété, éventuellement, par le panneau additionnel ″EXCEPTE verkeersbord C3 aangebracht, eventueel aangevuld met een onderbord
CIRCULATION LOCALE″ du type II de l’annexe 1 au présent arrêté; le ″UITGEZONDERD PLAATSELIJK VERKEER″ van het type II van
bord inférieur de ce signal se trouve au moins à 1,50 m du sol. Un feu bijlage 1 bij dit besluit; de onderrand van dit verkeersbord bevindt zich
jaune-orange clignotant est placé au-dessus du signal. op ten minste 1,50 m boven de grond. Een oranjegeel knipperlicht
wordt boven het verkeersbord geplaatst.
e) Le dispositif visé sous a) peut être remplacé ou complété par le e) De inrichting bedoeld onder a) mag vervangen worden door of
dispositif du type I de l’annexe 3 au présent arrêté sur lequel le signal aangevuld met de inrichting van type I van bijlage 3 bij dit besluit
D1 est apposé. waarop het verkeersbord D1 is aangebracht.
4.1.3° Signalisation latérale : 4.1.3° Zijdelingse signalisatie :
Le balisage latéral est réalisé par un des dispositifs du type II de De zijdelingse afbakening wordt aangebracht door een van de
l’annexe 2 au présent arrêté. middelen van type II van bijlage 2 bij dit besluit.
S’il est fait usage de cônes de trafic, ils ont une hauteur minimale de Wanneer verkeerskegels worden gebruikt, hebben zij een hoogte van
0,40 m. ten minste 0,40 m.
Ces dispositifs de balisage sont espacés au maximum de 30 m; ils Deze afbakeningsmiddelen zijn ten hoogste 30 m van elkaar
```

### gazette-1999-05-21-works-signalling-annexes p-f3114b3d29009e609fb30c25 (cited by lk-ff0353e4-f795-433e-9056-a28b80085b23)

```text
17818 MONITEUR BELGE — 21.05.1999 — BELGISCH STAATSBLAD
- d’au moins 2 m lorsque tant les piétons que les cyclistes et les - ten minste 2 m wanneer zowel voetgangers, fietsers als bestuurders
conducteurs de cyclomoteurs à deux roues doivent l’emprunter. van tweewielige bromfietsen er samen moeten gebruik van maken.
Lorsque dans des circonstances exceptionnelles des lieux, cela n’est pas Wanneer in uitzonderlijke omstandigheden de plaatsgesteldheid dit
possible, la largeur du couloir peut être réduite à 1 m. niet toelaat, mag de breedte van de gang teruggebracht worden tot 1 m.
Dans ce cas : In dit geval wordt :
- le balisage qui sépare la circulation des piétons, des cyclistes et des - de afbakening die het verkeer van de voetgangers, de fietsers en de
conducteurs de cyclomoteurs à deux roues de celle des autres usagers, bestuurders van tweewielige bromfietsen scheidt van dat van de andere
est réalisé et éclairé conformément aux dispositions du a) ci-dessus; weggebruikers, aangebracht en verlicht, overeenkomstig de bepalingen
van a) hierboven;
- le balisage qui sépare la circulation des piétons, des cyclistes et des - de afbakening die het verkeer van de voetgangers, de fietsers en de
conducteurs de cyclomoteurs à deux roues du chantier lui-même, est bestuurders van tweewielige bromfietsen scheidt van het werk zelf,
réalisé sur toute la longueur, soit par un dispositif suffisamment rigide, aangebracht over de volledige lengte, hetzij door een voldoende stevige
soit par un filet de protection, et éclairé de manière adéquate. inrichting, hetzij door een beschermnet, en op gepaste manier verlicht.
4.2.4° Signalisation de fin de chantier : 4.2.4° Signalisatie van het einde van het werk :
a) Le signal F47 et les signaux de fin d’interdiction sont placés à 25 m a) Het verkeersbord F47 en de verkeersborden die het einde van een
au maximum au-delà de la fin du chantier ou après le dernier dispositif verbod aanduiden, worden geplaatst op ten hoogste 25 m voorbij het
de balisage. einde van het werk of voorbij het laatste afbakeningsmiddel.
b) L’entrepreneur place à 30 m au maximum au-delà de la fin du b) Op ten hoogste 30 m voorbij het werk plaatst de aannemer een
chantier, un panneau indiquant en jaune sur fond noir le nom du bord waarop in het geel, op een zwarte achtergrond, de naam staat van
```

### road-works-signalling-ministerial-decree-1999 p-014272819fa285710ce01f69 (context by lk-ff0353e4-f795-433e-9056-a28b80085b23)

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
Dossiernummer : 1999050748
Naar boven
Naar boven
```

### road-works-signalling-ministerial-decree-1999 p-63e386793d173c824a48ba9a (cited by lk-ff0353e4-f795-433e-9056-a28b80085b23)

```text
Titel
1999014134
7 MEI 1999. - Ministerieel besluit betreffende het signaleren van werken en verkeersbelemmeringen op de openbare weg (NOTA : opgeheven voor het Waalse Gewest bij BWG 2020-12-16/26, art. 72, 002; Inwerkingtreding : 01-03-2021) (NOTA : Raadpleging van vroegere versies vanaf 21-05-1999 en tekstbijwerking tot 11-02-2021)
Bron: Verkeerswezen
Publicatie: 21 mei 1999
Nummer: 1999014134
bladzijde: 17808
Dossiernummer: 1999-05-07/48
Inwerkingtreding : 1 juli 1999
Deze tekst wijzigt de volgende tekst:
1977032512
1 gearchiveerde versie
1 uitvoeringbesluit
```

### road-works-signalling-ministerial-decree-1999 p-892c0176aadac9ec6fd7e0b9 (context by lk-ff0353e4-f795-433e-9056-a28b80085b23)

```text
Inhoudstafel
HOOFDSTUK I. - Signaleren van werken.
```

### road-works-signalling-ministerial-decree-1999 p-453252e6a5562c611f3f53e4 (context by lk-ff0353e4-f795-433e-9056-a28b80085b23)

```text
Art. 12. Voor de toelatingen, overeenkomstig artikel 78.1.1. van het koninklijk besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer, afgegeven voor de datum van de inwerkingtreding van dit besluit, mag de signalisatie voor de werken geplaatst worden zoals bepaald in het ministerieel besluit van 25 maart 1977 betreffende het signaleren van werken en verkeersbelemmeringen op de openbare weg, met uitzondering voor de werken van de 1ste categorie.
HOOFDSTUK V. - Inwerkingtreding.
```

### road-works-signalling-ministerial-decree-1999 p-a5189d61b69a91c56a96fb0a (cited by lk-ff0353e4-f795-433e-9056-a28b80085b23)

```text
Art. 13. Dit besluit treedt in werking de eerste dag van de tweede maand na die waarin het is bekendgemaakt in het Belgisch Staatsblad, met uitzondering van de artikelen 3 tot en met 7, die in werking treden de eerste dag van de vijfde maand na die waarin zij zijn bekendgemaakt in het Belgisch Staatsblad.
BIJLAGEN.
Art. N1. Bijlage 1. Onderborden.
(Bijlage niet opgenomen om technische redenen, zie B.St. 21-05-1999, p. 17823).
Art. N2. Bijlage 2. Bakens voor de signalisatie op afstand, voor de zijdelingse signalisatie en op de fysische afscheiding.
(Bijlage niet opgenomen om technische redenen, zie B.St. 21-05-1999, p. 17824-17827).
Art. N3. Bijlage 3. Boorden voor de signalisatie op afstand.
(Bijlage niet opgenomen om technische redenen, zie B.St. 21-05-1999, p. 17828-17829).
Art. N4. Bijlage 4. Hekken voor signalisatie van werf.
(Bijlage niet opgenomen om technische redenen, zie B.St. 21-05-1999, p. 17830).
```

### road-works-signalling-ministerial-decree-1999 p-d0d4966b031a62883b1dc4cb (context by lk-ff0353e4-f795-433e-9056-a28b80085b23)

```text
Handtekening
Brussel, 7 mei 1999.
De Minister van Binnenlandse Zaken,
L. VAN DEN BOSSCHE
De Staatssecretaris voor Veiligheid,
J. PEETERS
```

