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
  "seconds": 10.2,
  "detail": "run by the remote factory executor at 6e7eb119c4a9a06009b28eb0cc5fe7e505185c35"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.4,
  "detail": "run by the remote factory executor at 6e7eb119c4a9a06009b28eb0cc5fe7e505185c35"
 }
]
```

## lk-00efb3a4-c598-43e2-b6bb-e27906eea4d5

- inputSha256: `fcfc2d631e4ac14eaeab1af300574c8cd4a0610e2d07c3054c01c58a57f06cfc`
- dependencyDigests: `{}`
- passages: gazette-1999-05-21-works-signalling-annexes/p-d845e94398cbbba81845289c (context), gazette-1999-05-21-works-signalling-annexes/p-6b6687b4bc62b571cdcda0e5 (cited), gazette-1999-05-21-works-signalling-annexes/p-3af17c467258e4f7d8ebfc0f (context), gazette-1999-05-21-works-signalling-annexes/p-0c39dca13f7374ce97830588 (context), gazette-1999-05-21-works-signalling-annexes/p-2fb153a2790d0335b2c51943 (cited), gazette-1999-05-21-works-signalling-annexes/p-fe7f43632671ad69e38165a7 (context), gazette-1999-05-21-works-signalling-annexes/p-26b5d3a4b167b4d65171631b (context), gazette-1999-05-21-works-signalling-annexes/p-23aa6f252b711503fac6d435 (cited), gazette-1999-05-21-works-signalling-annexes/p-5e3eb4f14cb9ba3f295718ef (context), gazette-1999-05-21-works-signalling-annexes/p-1a298527228db7e6bd4c7a08 (context), gazette-1999-05-21-works-signalling-annexes/p-f3114b3d29009e609fb30c25 (cited), gazette-1999-05-21-works-signalling-annexes/p-2d82e6bc6c0281869adb73c7 (context), gazette-1999-05-21-works-signalling-annexes/p-358d5d5aeee477c8ed7d255b (context), gazette-1999-05-21-works-signalling-annexes/p-3c2e457e9d1161d6c5ca4977 (cited), gazette-1999-05-21-works-signalling-annexes/p-33665e62bddd6c5a99a1280e (cited), gazette-1999-05-21-works-signalling-annexes/p-b5181ad4f03523b5b29a6329 (cited), gazette-1999-05-21-works-signalling-annexes/p-ac803139c422fc169e8111ba (context), gazette-1999-05-21-works-signalling-annexes/p-fe92a0dae3019b6b5e8f0765 (cited), gazette-1999-05-21-works-signalling-annexes/p-c545f8a5c2e7f2eaa0c373cb (context), gazette-1999-05-21-works-signalling-annexes/p-2b5d804f324a3533c929530e (context), gazette-1999-05-21-works-signalling-annexes/p-2e0535d7bea36be3f5554f05 (cited), gazette-1999-05-21-works-signalling-annexes/p-21b74f3016156e42ccc442db (cited), gazette-1999-05-21-works-signalling-annexes/p-e439fe66e9b0c0a79eeda02c (context), gazette-1999-05-21-works-signalling-annexes/p-abafdf72cefc4c0239451b28 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-00efb3a4-c598-43e2-b6bb-e27906eea4d5","kind":"obligation","title":"Ministerial decree of 7 May 1999 on signalling works (Gazette 21 May 1999): beyond the end of the works the contractor places a yellow-on-black panel with the name and telephone number of the person responsible for the signalling, at a distance and with a letter height that depend on the category (about 150 m and 0.15 m in category 1; 50-100 m and 0.12 m in category 2; at most 50 m or 30 m and 0.06 m in category 3; about 30 m and 0.06 m in category 4); containers carry the same details on a side wall","jurisdiction":"BE","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-6b6687b4bc62b571cdcda0e5","quote":"b) L’entrepreneur place à 150 m environ au-delà de la fin du chantier,"},{"id":"e2","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-6b6687b4bc62b571cdcda0e5","quote":"un panneau indiquant en jaune sur fond noir le nom du responsable de"},{"id":"e3","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-6b6687b4bc62b571cdcda0e5","quote":"la signalisation et son numéro de téléphone."},{"id":"e4","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-6b6687b4bc62b571cdcda0e5","quote":"moins 0,15 m."},{"id":"e5","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-2fb153a2790d0335b2c51943","quote":"b) L’entrepreneur place entre 50 m et 100 m au-delà de la fin du"},{"id":"e6","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-2fb153a2790d0335b2c51943","quote":"moins 0,12 m."},{"id":"e7","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-23aa6f252b711503fac6d435","quote":"b) L’entrepreneur place à 50 m au maximum au-delà de la fin du"},{"id":"e8","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-23aa6f252b711503fac6d435","quote":"moins 0,06 m."},{"id":"e9","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-f3114b3d29009e609fb30c25","quote":"b) L’entrepreneur place à 30 m au maximum au-delà de la fin du"},{"id":"e10","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-3c2e457e9d1161d6c5ca4977","quote":"b) L’entrepreneur place à 30 m environ au-delà de la fin du chantier,"},{"id":"e11","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-3c2e457e9d1161d6c5ca4977","quote":"moins 0,06 m."},{"id":"e12","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-33665e62bddd6c5a99a1280e","quote":"L’entrepreneur place à 30 m environ au-delà de la fin du chantier, un"},{"id":"e13","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-fe92a0dae3019b6b5e8f0765","quote":"Le signal F47 et le panneau indiquant en jaune sur fond noir le nom"},{"id":"e14","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-fe92a0dae3019b6b5e8f0765","quote":"placés conformément aux dispositions qui sont applicables pour"},{"id":"e15","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-2e0535d7bea36be3f5554f05","quote":"8.5. Une inscription ou un panneau indiquant en jaune sur fond noir"},{"id":"e16","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-21b74f3016156e42ccc442db","quote":"9.2. Sur les chantiers de grande étendue, le panneau indiquant en"},{"id":"e17","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-21b74f3016156e42ccc442db","quote":"numéro de téléphone peut être répété le long du chantier même."},{"id":"e18","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-b5181ad4f03523b5b29a6329","quote":"signalisation et son numéro de téléphone. verantwoordelijke voor de signalisatie en diens telefoonnummer."}],"actor":{"text":"The contractor (l'entrepreneur / de aannemer) carrying out the works.","evidenceIds":["e1","e5","e7"]},"action":{"text":"Place, beyond the end of the works, a panel showing in yellow on a black background the name of the person responsible for the signalling and that person's telephone number.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Category 5 (daylight) works place the panel as the rules of their own category require.","evidenceIds":["e13","e14"]},{"text":"Containers on the public road carry an inscription or panel with the same details on one of their side walls (art. 8.5).","evidenceIds":["e15"]},{"text":"On works of great length the panel may be repeated along the works (art. 9.2).","evidenceIds":["e16","e17"]}],"quantities":[{"text":"Category 1: about 150 m beyond the end of the works, letters and figures at least 0.15 m high.","evidenceIds":["e1","e4"]},{"text":"Category 2: between 50 m and 100 m beyond the end, letters at least 0.12 m.","evidenceIds":["e5","e6"]},{"text":"Category 3: at most 50 m beyond the end for strongly hindering works and at most 30 m for hardly hindering works, letters at least 0.06 m.","evidenceIds":["e7","e8","e9"]},{"text":"Category 4: about 30 m beyond the end, letters at least 0.06 m, including works longer than about 20 m that do not force pedestrians off the pavement.","evidenceIds":["e10","e11","e12","e18"]}],"limitations":["Source: Official Gazette of 21 May 1999 (gazette-1999-05-21-works-signalling-annexes, archived PDF of the whole issue). The Poppler layout extraction prints the French and Dutch columns side by side on one line, so each quotation is a fragment of one column; both language versions are authentic. This is the wording as first published, not a consolidated text.","The Justel consolidation of the ministerial decree of 7 May 1999 (road-works-signalling-ministerial-decree-1999, text updated to 11 February 2021) shows the same wording with no later amendment, entry into force on 1 July 1999 and a repeal for the Walloon Region from 1 March 2021 (Walloon government decree of 16 December 2020, art. 72). Per the regulatory register, art. 55 of the Flemish traffic regulation of 19 July 2024 takes the place of art. 78 of the 1975 Road Code from 1 June 2027 and whether this ministerial decree survives in Flanders is unknown; no Brussels replacement is saved. Force in each region on 9 December 2026 was not verified.","Annexes 1 to 4 (additional panels, beacons, signalling devices and the barrier) are drawings that the text extraction does not capture; the types they define (for example type I or II of annex 2) must be read in the original images.","The archived PDF is a whole Gazette issue that also holds individual appointments and company notices with personal data (an earlier copy pinned in the risk register); nothing from those pages is used here.","Passages p-2fb153a2790d0335b2c51943 (art. 3.1.4), p-2e0535d7bea36be3f5554f05 (art. 8.5) and p-21b74f3016156e42ccc442db (art. 9.2) lie outside the assigned packages and are cited as context. The same rule is repeated for hardly hindering category 1 and 2 works (arts. 2.2.1.4 and 3.2.4) in passages not cited here.","The panel shows a named person and a telephone number on the public road by legal requirement; Flie would store only what the company enters for its own site record, and nothing from the Gazette notices.","For Flie: a site record could carry, as the company's own entries, the works category, the signalling authorisation and the name and telephone number shown on the signalling panel; Flie should not decide the category, the distances or whether the signalling is sufficient, and the authorisation of the mayor or road authority may require more.","Research proposition reviewed by Opus against the saved texts, not validated; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."]}
```

## lk-040b1ce8-db4f-4955-843c-7c4904c349ce

- inputSha256: `913756e379b036b4248c255f8cde52c21d9fc777e7928a039eeb29ed524afb47`
- dependencyDigests: `{}`
- passages: gazette-1999-05-21-works-signalling-annexes/p-74e9eca71d87a283a22c3ade (context), gazette-1999-05-21-works-signalling-annexes/p-a5af106413a10011a784f2ca (cited), gazette-1999-05-21-works-signalling-annexes/p-2370dc931f62dac1d304ba39 (cited), gazette-1999-05-21-works-signalling-annexes/p-110b1d121225e73ac5693b8f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-040b1ce8-db4f-4955-843c-7c4904c349ce","kind":"obligation","title":"Ministerial decree of 7 May 1999 on signalling works, arts. 1.6-1.10 (Gazette 21 May 1999): a barrier at the start of the works is at least as wide as needed to work safely; a diversion is signed over its whole route from where it starts; C43 speed limits other than those of the decree only in exceptional cases; advance signalling in principle only on the road of the works; impact absorbers may be used","jurisdiction":"BE","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-a5af106413a10011a784f2ca","quote":"1.6. Si une barrière est placée au début du chantier, elle occupe une"},{"id":"e2","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-a5af106413a10011a784f2ca","quote":"largeur au moins égale à celle qui est nécessaire pour exécuter les"},{"id":"e3","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-a5af106413a10011a784f2ca","quote":"circulation, un itinéraire complet de cette déviation est signalé."},{"id":"e4","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-a5af106413a10011a784f2ca","quote":"Si le début de la déviation ne coı̈ncide pas avec celui du chantier, la"},{"id":"e5","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-a5af106413a10011a784f2ca","quote":"1.8. Sauf dans des cas exceptionnels, les signaux C43 ne peuvent"},{"id":"e6","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-a5af106413a10011a784f2ca","quote":"indiquer des limitations de vitesse autres que celles prévues par le"},{"id":"e7","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-a5af106413a10011a784f2ca","quote":"1.9. En principe, la signalisation à distance n’est placée que sur la voie"},{"id":"e8","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-a5af106413a10011a784f2ca","quote":"Elle peut également être placée sur d’autres voies publiques quand la"},{"id":"e9","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-2370dc931f62dac1d304ba39","quote":"1.10. Il peut être fait usage de dispositifs montés ou non sur véhicules"}],"actor":{"text":"Whoever places the signalling of works on the public road.","evidenceIds":["e1"]},"action":{"text":"Size a start-of-works barrier at least as wide as needed for safe work and sign a complete diversion route where the works cause a diversion.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"If the diversion does not start where the works start, its signalling is placed where the diversion begins.","evidenceIds":["e4"]},{"text":"Advance signalling is in principle placed only on the public road where the works are carried out, but may also be placed on other public roads where the layout justifies it.","evidenceIds":["e7","e8"]},{"text":"Devices to absorb impacts, mounted on vehicles or not, may be used.","evidenceIds":["e9"]}],"exceptions":[{"text":"Except in exceptional cases, C43 signs may not show speed limits other than those the decree provides.","evidenceIds":["e5","e6"]}],"limitations":["Source: Official Gazette of 21 May 1999 (gazette-1999-05-21-works-signalling-annexes, archived PDF of the whole issue). The Poppler layout extraction prints the French and Dutch columns side by side on one line, so each quotation is a fragment of one column; both language versions are authentic. This is the wording as first published, not a consolidated text.","The Justel consolidation of the ministerial decree of 7 May 1999 (road-works-signalling-ministerial-decree-1999, text updated to 11 February 2021) shows the same wording with no later amendment, entry into force on 1 July 1999 and a repeal for the Walloon Region from 1 March 2021 (Walloon government decree of 16 December 2020, art. 72). Per the regulatory register, art. 55 of the Flemish traffic regulation of 19 July 2024 takes the place of art. 78 of the 1975 Road Code from 1 June 2027 and whether this ministerial decree survives in Flanders is unknown; no Brussels replacement is saved. Force in each region on 9 December 2026 was not verified.","Annexes 1 to 4 (additional panels, beacons, signalling devices and the barrier) are drawings that the text extraction does not capture; the types they define (for example type I or II of annex 2) must be read in the original images.","The archived PDF is a whole Gazette issue that also holds individual appointments and company notices with personal data (an earlier copy pinned in the risk register); nothing from those pages is used here.","Passage p-2370dc931f62dac1d304ba39 (art. 1.10-1.11) lies outside the assigned packages and is cited as context.","For Flie: a site record could carry, as the company's own entries, the works category, the signalling authorisation and the name and telephone number shown on the signalling panel; Flie should not decide the category, the distances or whether the signalling is sufficient, and the authorisation of the mayor or road authority may require more.","Research proposition reviewed by Opus against the saved texts, not validated; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."]}
```

## lk-38edc5f9-dccd-4ba4-bde9-a92cd3c63e7a

- inputSha256: `8edfb614173202f4274712ced6c09eb904d3f2beb8fb69c4028b4227bb7b3dd8`
- dependencyDigests: `{}`
- passages: gazette-1999-05-21-works-signalling-annexes/p-110b1d121225e73ac5693b8f (context), gazette-1999-05-21-works-signalling-annexes/p-1890f7854f91c6503fef282d (cited), gazette-1999-05-21-works-signalling-annexes/p-de5c16a312d907ecb21857f5 (cited), gazette-1999-05-21-works-signalling-annexes/p-d845e94398cbbba81845289c (cited), gazette-1999-05-21-works-signalling-annexes/p-6b6687b4bc62b571cdcda0e5 (cited), gazette-1999-05-21-works-signalling-annexes/p-3af17c467258e4f7d8ebfc0f (cited), gazette-1999-05-21-works-signalling-annexes/p-287071603d125224bb44fc8b (cited), gazette-1999-05-21-works-signalling-annexes/p-25112819795af3ee67e15fb5 (context), gazette-1999-05-21-works-signalling-annexes/p-fee49b85d050e6f92a2c3c96 (cited), gazette-1999-05-21-works-signalling-annexes/p-145f3aa091593e9553ce16a2 (cited), gazette-1999-05-21-works-signalling-annexes/p-f753677747a271babdc0b4ce (cited), gazette-1999-05-21-works-signalling-annexes/p-0746902fc970ffdc8eb241b3 (context), gazette-1999-05-21-works-signalling-annexes/p-b5f38303d781b1e33c4870de (cited), gazette-1999-05-21-works-signalling-annexes/p-799b0716c296a5594799a738 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-38edc5f9-dccd-4ba4-bde9-a92cd3c63e7a","kind":"obligation","title":"Ministerial decree of 7 May 1999 on signalling works, art. 2 (category 1: motorways and roads above 90 km/h; Gazette 21 May 1999): for strongly hindering works on motorways, advance signalling from A31 at least 150 m before the works with beacons at most 5 m apart, F79-F85 signs, stepped C43 limits of 90 and 70 km/h, an A51 'file possible' sign 3,000-1,500 m ahead and signs on both sides; lateral beacons at most 30 m apart with a 0.50 m safety zone; temporary lane markings when works lasting more than 7 calendar days channel traffic; other roads and hardly hindering works have their own distances","jurisdiction":"BE","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-1890f7854f91c6503fef282d","quote":"b) Le signal A31 est placé à 150 m au moins du chantier. Si la"},{"id":"e2","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-de5c16a312d907ecb21857f5","quote":"Ces balises sont distantes entre elles de 5 m au maximum."},{"id":"e3","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-de5c16a312d907ecb21857f5","quote":"c) Les signaux du modèle F79 à F85 sont placés à 1.500 m et répétés"},{"id":"e4","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-de5c16a312d907ecb21857f5","quote":"d) Un signal C43 limitant la vitesse à 90 km/h est placé à 1.100 m; il"},{"id":"e5","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-de5c16a312d907ecb21857f5","quote":"Un signal C43 limitant la vitesse à 70 km/h est placé à 500 m, et"},{"id":"e6","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-d845e94398cbbba81845289c","quote":"est placé entre 3.000 et 1.500 m avant le"},{"id":"e7","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-d845e94398cbbba81845289c","quote":"f) Tous les signaux sont placés tant à gauche qu’à droite de la"},{"id":"e8","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-6b6687b4bc62b571cdcda0e5","quote":"dispositifs de balisage sont espacés au maximum de 30 m; ils sont"},{"id":"e9","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-6b6687b4bc62b571cdcda0e5","quote":"ou jaunâtre et placés à une distance minimale de 0,50 m au moins de la"},{"id":"e10","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-6b6687b4bc62b571cdcda0e5","quote":"Si la circulation doit être canalisée lors de chantiers dont la durée est"},{"id":"e11","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-3af17c467258e4f7d8ebfc0f","quote":"supérieure à 7 jours calendrier, des marques longitudinales sont alors"},{"id":"e12","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-3af17c467258e4f7d8ebfc0f","quote":"1.000 m à 800 m et répétés à 250 m."},{"id":"e13","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-287071603d125224bb44fc8b","quote":"la circulation locale est autorisée, un dispositif de l’annexe 4 au présent"},{"id":"e14","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-fee49b85d050e6f92a2c3c96","quote":"c) Un signal C43 limitant la vitesse à 90 km/h est placé à 400 m; il est"},{"id":"e15","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-145f3aa091593e9553ce16a2","quote":"Le signal A31 est placé à 300 m environ du début du chantier et"},{"id":"e16","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-f753677747a271babdc0b4ce","quote":"de feux ne peut être inférieur à trois."},{"id":"e17","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-b5f38303d781b1e33c4870de","quote":"1,00 m de largeur est aménagé le long du chantier. Dans ce cas, la zone"},{"id":"e18","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-1890f7854f91c6503fef282d","quote":"Art. 2. Chantiers de 1ère catégorie."},{"id":"e19","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-de5c16a312d907ecb21857f5","quote":"à 1.000 m et 250 m."},{"id":"e20","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-1890f7854f91c6503fef282d","quote":"2.1. Chantiers gênant fortement la circulation."},{"id":"e21","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-1890f7854f91c6503fef282d","quote":"2.1.1. Sur les autoroutes."},{"id":"e22","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-287071603d125224bb44fc8b","quote":"La signalisation prévue à l’article 2.1.1. 3° pour les autoroutes est"}],"actor":{"text":"Whoever signals category 1 works (motorways and roads above 90 km/h).","evidenceIds":["e18"]},"action":{"text":"Place the advance, start, lateral and end signalling art. 2 prescribes for strongly and hardly hindering works.","evidenceIds":["e1","e3","e4"]},"conditions":[{"text":"On other public roads than motorways, F79-F85 signs stand 1,000 to 800 m ahead and are repeated at 250 m; where local traffic is allowed on the closed part, an annex 4 barrier is placed.","evidenceIds":["e12","e13"]},{"text":"Hardly hindering works: C43 90 km/h at 400 m (motorways), or without narrowing an A31 about 300 m ahead; where part of the works lies on the carriageway, the start barrier carries amber flashing lights at most 1.00 m apart, at least three; on other roads a corridor of at least 1.00 m is kept where pedestrians, cyclists and moped riders must leave the pavement or cycle path.","evidenceIds":["e14","e15","e16","e17"]}],"timing":[{"text":"Temporary longitudinal lane markings are applied when traffic must be channelled for works lasting more than 7 calendar days; the rule stands in art. 2.1.1.5° (strongly hindering works on motorways) and art. 2.1.2 does not repeat it for the other public roads.","evidenceIds":["e10","e11","e20","e21"]}],"quantities":[{"text":"Strongly hindering works on motorways (art. 2.1.1.1°): A31 at least 150 m before the works, guidance beacons at most 5 m apart; F79-F85 at 1,500 m repeated at 1,000 m and 250 m; C43 90 km/h at 1,100 m and 70 km/h at 500 m (repeated at 150 m); A51 \"file possible\" between 3,000 and 1,500 m before the works; all signs on both sides.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e19","e20","e21"]},{"text":"Strongly hindering works (art. 2.1.1.3°, which art. 2.1.2.3° also applies on the other public roads): lateral beacons at most 30 m apart, at least 0.50 m from the work zone to form a safety zone. For hardly hindering works art. 2.2.1.3° keeps the 30 m but names no safety zone.","evidenceIds":["e8","e9","e20","e22"]}],"limitations":["Source: Official Gazette of 21 May 1999 (gazette-1999-05-21-works-signalling-annexes, archived PDF of the whole issue). The Poppler layout extraction prints the French and Dutch columns side by side on one line, so each quotation is a fragment of one column; both language versions are authentic. This is the wording as first published, not a consolidated text.","The Justel consolidation of the ministerial decree of 7 May 1999 (road-works-signalling-ministerial-decree-1999, text updated to 11 February 2021) shows the same wording with no later amendment, entry into force on 1 July 1999 and a repeal for the Walloon Region from 1 March 2021 (Walloon government decree of 16 December 2020, art. 72). Per the regulatory register, art. 55 of the Flemish traffic regulation of 19 July 2024 takes the place of art. 78 of the 1975 Road Code from 1 June 2027 and whether this ministerial decree survives in Flanders is unknown; no Brussels replacement is saved. Force in each region on 9 December 2026 was not verified.","Annexes 1 to 4 (additional panels, beacons, signalling devices and the barrier) are drawings that the text extraction does not capture; the types they define (for example type I or II of annex 2) must be read in the original images.","The archived PDF is a whole Gazette issue that also holds individual appointments and company notices with personal data (an earlier copy pinned in the risk register); nothing from those pages is used here.","Distances are approximate and may be adapted to the layout of the place (art. 2.1.1.1 a); the full list of signs and devices per case is longer than summarised here. Passage p-d845e94398cbbba81845289c lies outside the assigned packages and is cited as context.","Category 1 works are mostly motorway and high-speed road works, which a small contractor seldom signals itself.","For Flie: a site record could carry, as the company's own entries, the works category, the signalling authorisation and the name and telephone number shown on the signalling panel; Flie should not decide the category, the distances or whether the signalling is sufficient, and the authorisation of the mayor or road authority may require more.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."]}
```

## lk-48ffbf0a-dade-4701-b3bd-83d016a97a3f

- inputSha256: `95861d3a4480d47b628ff8969967db8607972ba3cb16528a3f335dd7e02daca7`
- dependencyDigests: `{}`
- passages: gazette-1999-05-21-works-signalling-annexes/p-0641c17db5982d14f57acc9b (context), gazette-1999-05-21-works-signalling-annexes/p-70e757faf10642c9b880ccfb (cited), gazette-1999-05-21-works-signalling-annexes/p-74e9eca71d87a283a22c3ade (cited), gazette-1999-05-21-works-signalling-annexes/p-a5af106413a10011a784f2ca (context)

```json
{"schemaVersion":"1.1.0","id":"lk-48ffbf0a-dade-4701-b3bd-83d016a97a3f","kind":"obligation","title":"Ministerial decree of 7 May 1999 on signalling works, arts. 1.3-1.4 (Gazette 21 May 1999): all road signs are retroreflective or self-lit and red-white stripes are retroreflective; where lighting is provided it works from dusk to dawn and whenever visibility is below about 200 m, makes the signalling visible from at least 150 m in clear weather, and white or yellowish lamps may be replaced by amber flashing lights","jurisdiction":"BE","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-70e757faf10642c9b880ccfb","quote":"1.3.1. Tous les signaux routiers doivent être soit du type rétro-"},{"id":"e2","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-70e757faf10642c9b880ccfb","quote":"réfléchissant soit du type à éclairage propre."},{"id":"e3","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-70e757faf10642c9b880ccfb","quote":"De afwisselende witte en rode strepen bedoeld in de artikelen 7.1.1°"},{"id":"e4","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-74e9eca71d87a283a22c3ade","quote":"ministériel du 11 octobre 1976 fixant les dimensions minimales et les"},{"id":"e5","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-74e9eca71d87a283a22c3ade","quote":"1.4. Lorsqu’un dispositif d’éclairage est prévu, il fonctionne entre la"},{"id":"e6","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-74e9eca71d87a283a22c3ade","quote":"tombée et le lever du jour ainsi qu’en toute circonstance où il n’est plus"},{"id":"e7","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-74e9eca71d87a283a22c3ade","quote":"possible de voir distinctement jusqu’à une distance d’environ 200 m."},{"id":"e8","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-74e9eca71d87a283a22c3ade","quote":"visible à 150 m au moins."},{"id":"e9","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-74e9eca71d87a283a22c3ade","quote":"remplacées par des feux jaune-orange clignotants."}],"actor":{"text":"Whoever places the signalling of works on the public road.","evidenceIds":["e1"]},"action":{"text":"Use retroreflective or self-lit road signs, retroreflective red-white stripes, and operate any lighting device as the decree prescribes.","evidenceIds":["e1","e2","e3","e5"]},"conditions":[{"text":"The dimensions and placement of road signs and additional panels follow the ministerial decree of 11 October 1976.","evidenceIds":["e4"]},{"text":"Where lighting signals the works or delimits an obstacle, the white or yellowish lamps may be replaced by amber flashing lights.","evidenceIds":["e9"]}],"timing":[{"text":"Lighting works between dusk and dawn and in any circumstance where one can no longer see clearly up to about 200 m.","evidenceIds":["e5","e6","e7"]}],"quantities":[{"text":"In clear weather the lighting makes the signalling visible from at least 150 m.","evidenceIds":["e8"]}],"limitations":["Source: Official Gazette of 21 May 1999 (gazette-1999-05-21-works-signalling-annexes, archived PDF of the whole issue). The Poppler layout extraction prints the French and Dutch columns side by side on one line, so each quotation is a fragment of one column; both language versions are authentic. This is the wording as first published, not a consolidated text.","The Justel consolidation of the ministerial decree of 7 May 1999 (road-works-signalling-ministerial-decree-1999, text updated to 11 February 2021) shows the same wording with no later amendment, entry into force on 1 July 1999 and a repeal for the Walloon Region from 1 March 2021 (Walloon government decree of 16 December 2020, art. 72). Per the regulatory register, art. 55 of the Flemish traffic regulation of 19 July 2024 takes the place of art. 78 of the 1975 Road Code from 1 June 2027 and whether this ministerial decree survives in Flanders is unknown; no Brussels replacement is saved. Force in each region on 9 December 2026 was not verified.","Annexes 1 to 4 (additional panels, beacons, signalling devices and the barrier) are drawings that the text extraction does not capture; the types they define (for example type I or II of annex 2) must be read in the original images.","The archived PDF is a whole Gazette issue that also holds individual appointments and company notices with personal data (an earlier copy pinned in the risk register); nothing from those pages is used here.","The ministerial decree of 11 October 1976 was not read for this proposition.","For Flie: a site record could carry, as the company's own entries, the works category, the signalling authorisation and the name and telephone number shown on the signalling panel; Flie should not decide the category, the distances or whether the signalling is sufficient, and the authorisation of the mayor or road authority may require more.","Research proposition reviewed by Opus against the saved texts, not validated; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."]}
```

## lk-4a088aa2-8167-448e-a87e-8b8eeba144f8

- inputSha256: `14b5bdfe8d618507a8e5baa43ba2bbbe7873b034b3c4792ab6b1b0c7e524ac09`
- dependencyDigests: `{}`
- passages: gazette-1999-05-21-works-signalling-annexes/p-7078c24e26ff3a89f14faaf2 (context), gazette-1999-05-21-works-signalling-annexes/p-d8875a5526389ddeb131e82c (cited), gazette-1999-05-21-works-signalling-annexes/p-51fd0ba4617bd5628b303c0a (cited), gazette-1999-05-21-works-signalling-annexes/p-38cdee08379e3c52bce4be27 (context), gazette-1999-05-21-works-signalling-annexes/p-206e693efaac58e58cf22b61 (cited), gazette-1999-05-21-works-signalling-annexes/p-d091fbc5ecbbbad776e35a8a (context), gazette-1999-05-21-works-signalling-annexes/p-3330610e7c3435e8e8bf56fe (context), gazette-1999-05-21-works-signalling-annexes/p-af27bb28aad58c5b5bf51d65 (cited), gazette-1999-05-21-works-signalling-annexes/p-34ea0f2769bf9db3863bb059 (cited), gazette-1999-05-21-works-signalling-annexes/p-54296e676f09d4a8ced7b778 (cited), gazette-1999-05-21-works-signalling-annexes/p-e27dcb0ecfa6fc4664e45d84 (cited), gazette-1999-05-21-works-signalling-annexes/p-12ae36c76a22aa3c19693cc8 (context), gazette-1999-05-21-works-signalling-annexes/p-0641c17db5982d14f57acc9b (context), road-code-1975/p-ea986bb1b8baed4349586721 (context), road-code-1975/p-3091697348cc6a913acca4c9 (cited), road-code-1975/p-df2333e24d397afd71b646c2 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-4a088aa2-8167-448e-a87e-8b8eeba144f8","kind":"amendment","title":"Royal decree of 7 May 1999 amending art. 41 of the 1975 Road Code, and ministerial decree of the same day amending the ministerial decree of 1 December 1975 (Gazette 21 May 1999): site supervisors of works on the public road, from public authorities or private firms, are added to the persons who may give directions to road users and stop traffic with a disc, to protect site personnel; in force on publication","jurisdiction":"BE","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-d8875a5526389ddeb131e82c","quote":"personnel lors de travaux sur la voie publique en donnant la possibilité"},{"id":"e2","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-d8875a5526389ddeb131e82c","quote":"aux surveillants des travaux ressortissants tant des autorités publiques"},{"id":"e3","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-d8875a5526389ddeb131e82c","quote":"que d’entreprises privées de prendre les mesures de sécurité adéquates;"},{"id":"e4","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-d8875a5526389ddeb131e82c","quote":"est soumis à de très gros risques ayant déjà eus pour conséquence"},{"id":"e5","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-51fd0ba4617bd5628b303c0a","quote":"surveillants de chantier; que, dès lors, il s’indique que le présent arrêté"},{"id":"e6","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-206e693efaac58e58cf22b61","quote":"Art. 2. A l’article 41 du même arrêté, modifié par les arrêtés royaux"},{"id":"e7","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-206e693efaac58e58cf22b61","quote":"2° L’article 41.3.1. est complété comme suit :"},{"id":"e8","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-206e693efaac58e58cf22b61","quote":"van het personeel van de werken op de openbare weg door de"},{"id":"e9","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-206e693efaac58e58cf22b61","quote":"werfopzichters. »;"},{"id":"e10","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-af27bb28aad58c5b5bf51d65","quote":"circulation routière habilite les surveillants de chantiers, tant des"},{"id":"e11","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-af27bb28aad58c5b5bf51d65","quote":"autorités publiques que d’entreprises privées, à donner des indications"},{"id":"e12","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-af27bb28aad58c5b5bf51d65","quote":"aux usagers, de même qu’à arrêter la circulation au moyen d’un disque;"},{"id":"e13","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-34ea0f2769bf9db3863bb059","quote":"groupes et les surveillants de chantiers »."},{"id":"e14","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-e27dcb0ecfa6fc4664e45d84","quote":"Art. 4. Le présent arrêté entre en vigueur le jour de sa publication"},{"id":"e15","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-54296e676f09d4a8ced7b778","quote":"Art. 2. Le présent arrêté entre en vigueur le jour de sa publication au"},{"id":"e16","sourceId":"road-code-1975","passageId":"p-3091697348cc6a913acca4c9","quote":"41.3.1. De weggebruikers moeten de aanwijzingen opvolgen die gegeven worden :"},{"id":"e17","sourceId":"road-code-1975","passageId":"p-3091697348cc6a913acca4c9","quote":"[d) van het personeel van de werken op de openbare weg door de werfopzichters.] <KB 1999-05-07/44, art. 2, 014; Inwerkingtreding : 21-05-1999>"},{"id":"e18","sourceId":"road-code-1975","passageId":"p-3091697348cc6a913acca4c9","quote":"41.3.2. Om het verkeer stil te leggen, moeten de militairen, signaalgevers, wegkapiteins [1 groepsleiders, werfopzichters, begeleiders en"},{"id":"e19","sourceId":"road-code-1975","passageId":"p-3091697348cc6a913acca4c9","quote":"gebruik maken van een schijf waarop het verkeersbord C 3 afgebeeld is en waarvan de karakteristieken bepaald worden door de Minister van Verkeerswezen."}],"actor":{"text":"Site supervisors (surveillants de chantiers / werfopzichters) of works on the public road, employed by public authorities or by private firms.","evidenceIds":["e2","e3","e10","e11"]},"action":{"text":"Are empowered to give directions to road users and to stop traffic by means of a disc, so that the personnel of works on the public road is better protected; the ministerial decree adds site supervisors to the heading on the disc they use.","evidenceIds":["e6","e7","e8","e9","e10","e11","e12","e13"]},"conditions":[{"text":"Stated reason: personnel working on the public road runs very high risks that have already led to many serious accidents and must be protected without delay by site supervisors.","evidenceIds":["e1","e4","e5"]},{"text":"The saved consolidation of the Road Code still holds the amendment: art. 41.3.1, 2°, d) (road users follow directions given for the safety of the personnel of works on the public road by site supervisors, Justel note: in force 21 May 1999) and art. 41.3.2, which lists site supervisors among those who, to stop traffic, use a disc showing sign C3 whose characteristics the Minister sets.","evidenceIds":["e16","e17","e18","e19"]}],"timing":[{"text":"Both decrees enter into force on the day of their publication in the Gazette (21 May 1999).","evidenceIds":["e14","e15"]}],"limitations":["Source: Official Gazette of 21 May 1999 (gazette-1999-05-21-works-signalling-annexes, archived PDF of the whole issue). The Poppler layout extraction prints the French and Dutch columns side by side on one line, so each quotation is a fragment of one column; both language versions are authentic. This is the wording as first published, not a consolidated text.","The archived PDF is a whole Gazette issue that also holds individual appointments and company notices with personal data (an earlier copy pinned in the risk register); nothing from those pages is used here.","These are amending acts. The consolidated 1975 Road Code is saved (road-code-1975, text updated to 16 October 2026) and its art. 41.3.1 and 41.3.2 were read on the second reading of 10 December 2026: the wording of 1999 on site supervisors is still there, with later additions for other groups. The consolidated ministerial decree of 1 December 1975 is not saved, so the disc's characteristics are not established here. The 1975 Road Code is replaced by federal and regional traffic codes from 1 June 2027 (Flemish traffic regulation, art. 61 and 62; Brussels code of the public road, arts. 25 and 26, whose art. 5 keeps site supervisors as flaggers; Walloon decree of 17 July 2025, per the regulatory register).","Passages p-206e693efaac58e58cf22b61, p-34ea0f2769bf9db3863bb059, p-e27dcb0ecfa6fc4664e45d84 and p-54296e676f09d4a8ced7b778 lie outside the assigned packages and are cited as context; the preamble passages labelled \"Art. 22\" in the index belong to the royal decree, not to the foreign workers act printed before it.","For Flie: whether a worker acts as site supervisor on a given job is the company's own assignment; Flie decides no traffic power.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."]}
```

## lk-76337821-244e-43b9-8ee9-336b82f17a63

- inputSha256: `5c63c64f60a677c1e538daf8ebac7732ca9e1621f92412ceee5b6d02a225a913`
- dependencyDigests: `{}`
- passages: gazette-1999-05-21-works-signalling-annexes/p-b5181ad4f03523b5b29a6329 (context), gazette-1999-05-21-works-signalling-annexes/p-abafdf72cefc4c0239451b28 (cited), gazette-1999-05-21-works-signalling-annexes/p-8452849a19b6df655b9c7a98 (cited), gazette-1999-05-21-works-signalling-annexes/p-ac803139c422fc169e8111ba (cited), gazette-1999-05-21-works-signalling-annexes/p-fe92a0dae3019b6b5e8f0765 (cited), gazette-1999-05-21-works-signalling-annexes/p-c545f8a5c2e7f2eaa0c373cb (context)

```json
{"schemaVersion":"1.1.0","id":"lk-76337821-244e-43b9-8ee9-336b82f17a63","kind":"obligation","title":"Ministerial decree of 7 May 1999 on signalling works, art. 6 (category 5: daylight works; Gazette 21 May 1999): the signalling of the matching speed category applies with lighting relaxations, and when visibility during the day falls below about 200 m the works are stopped and normal traffic restored, or, if that is impossible, the signalling stays and is completed with amber flashing lights","jurisdiction":"BE","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-abafdf72cefc4c0239451b28","quote":"Art. 6. Chantiers de 5ème catégorie."},{"id":"e2","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-abafdf72cefc4c0239451b28","quote":"La signalisation prévue aux articles 2.1.1. et 2.1.2. du présent arrêté"},{"id":"e3","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-8452849a19b6df655b9c7a98","quote":"2° pour la signalisation latérale un éclairage n’est pas nécessaire."},{"id":"e4","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-8452849a19b6df655b9c7a98","quote":"prévue à l’article 3 du présent arrêté est applicable."},{"id":"e5","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-ac803139c422fc169e8111ba","quote":"ou inférieure à 50 km/h, la signalisation prévue à l’article 4 du présent"},{"id":"e6","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-ac803139c422fc169e8111ba","quote":"un véhicule équipé conformément à l’article 7.1.1° du présent arrêté. Si"},{"id":"e7","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-ac803139c422fc169e8111ba","quote":"6.5. Pendant le jour, lorsqu’il n’est plus possible de voir distincte-"},{"id":"e8","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-fe92a0dae3019b6b5e8f0765","quote":"ment jusqu’à une distance d’environ 200 m les travaux sont arrêtés et la"},{"id":"e9","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-fe92a0dae3019b6b5e8f0765","quote":"circulation normale est rétablie."},{"id":"e10","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-fe92a0dae3019b6b5e8f0765","quote":"Si, pour des raisons fortuites, la circulation normale ne peut pas être"},{"id":"e11","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-fe92a0dae3019b6b5e8f0765","quote":"rétablie, la signalisation du chantier est maintenue et complétée,"},{"id":"e12","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-8452849a19b6df655b9c7a98","quote":"Toutefois, le guidage à distance, la signalisation latérale et la"},{"id":"e13","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-ac803139c422fc169e8111ba","quote":"l’article 5 du présent arrêté est applicable."}],"actor":{"text":"Whoever signals category 5 works (works carried out in daylight with good visibility).","evidenceIds":["e1"]},"action":{"text":"Apply the signalling of the category matching the road's speed (arts. 2, 3, 4 or 5), with the reliefs art. 6 grants.","evidenceIds":["e2","e4","e5","e13"]},"conditions":[{"text":"Reliefs include: no lighting needed for lateral signalling and for the separation of pedestrians and cyclists; on roads of 50 km/h or less the annex 4 device may be replaced by a vehicle equipped as in art. 7.1.1.","evidenceIds":["e3","e6","e12"]}],"exceptions":[{"text":"If normal traffic cannot be restored for incidental reasons, the signalling stays in place and the guidance and lateral signalling are completed with amber flashing lights.","evidenceIds":["e10","e11"]}],"timing":[{"text":"When during the day one can no longer see clearly up to about 200 m, the works are stopped and normal traffic is restored.","evidenceIds":["e7","e8","e9"]}],"quantities":[{"text":"Visibility threshold of about 200 m.","evidenceIds":["e8"]}],"limitations":["Source: Official Gazette of 21 May 1999 (gazette-1999-05-21-works-signalling-annexes, archived PDF of the whole issue). The Poppler layout extraction prints the French and Dutch columns side by side on one line, so each quotation is a fragment of one column; both language versions are authentic. This is the wording as first published, not a consolidated text.","The Justel consolidation of the ministerial decree of 7 May 1999 (road-works-signalling-ministerial-decree-1999, text updated to 11 February 2021) shows the same wording with no later amendment, entry into force on 1 July 1999 and a repeal for the Walloon Region from 1 March 2021 (Walloon government decree of 16 December 2020, art. 72). Per the regulatory register, art. 55 of the Flemish traffic regulation of 19 July 2024 takes the place of art. 78 of the 1975 Road Code from 1 June 2027 and whether this ministerial decree survives in Flanders is unknown; no Brussels replacement is saved. Force in each region on 9 December 2026 was not verified.","Annexes 1 to 4 (additional panels, beacons, signalling devices and the barrier) are drawings that the text extraction does not capture; the types they define (for example type I or II of annex 2) must be read in the original images.","The archived PDF is a whole Gazette issue that also holds individual appointments and company notices with personal data (an earlier copy pinned in the risk register); nothing from those pages is used here.","Passage p-ac803139c422fc169e8111ba (arts. 6.3-6.5) lies outside the assigned packages and is cited as context.","For Flie: a site record could carry, as the company's own entries, the works category, the signalling authorisation and the name and telephone number shown on the signalling panel; Flie should not decide the category, the distances or whether the signalling is sufficient, and the authorisation of the mayor or road authority may require more.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."]}
```

## lk-7636de61-099b-4f52-96fb-3b1e24fe21b0

- inputSha256: `1c9ca9f264bb523a795d469525b9435e5754665e706a92f7f07ca62c44c4eee9`
- dependencyDigests: `{}`
- passages: flemish-vlarema-2012/p-9ffe088b0dabe9653ee292c5 (context), flemish-vlarema-2012/p-129b68193179cc210cde146f (cited), flemish-vlarema-2012/p-68ae0901ea2ed391ada0963e (cited), flemish-vlarema-2012/p-d0a8f25ba6e25c19bc56cb69 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7636de61-099b-4f52-96fb-3b1e24fe21b0","kind":"obligation","title":"VLAREMA art. 5.2.16.2 §§ 1-2 (version from 1 August 2024): the collector, dealer, broker or permitted installation that accepts mixed construction and demolition waste directly from the producer informs each producer individually and demonstrably which fractions must be sorted and never go in a mixed container unless art. 4.3.2 § 5 is met, keeps proof for at least five years, and may not spread wrong information or encourage putting sorted fractions or residual business waste in a mixed construction waste container","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarema-2012","passageId":"p-129b68193179cc210cde146f","versionId":"1512910","versionStart":"2024-08-01","quote":"§1. De inzamelaar, afvalstoffenhandelaar of -makelaar of de vergunde inrichting die rechtstreeks van de afvalstoffenproducent gemengd bouw- en sloopafval aanvaardt informeert de afvalstoffenproducent individueel en aantoonbaar over de fracties die gesorteerd en selectief moeten worden aangeboden conform artikel 4.3.2, §1 en dat die nooit in een recipiënt voor gemengd bouw- en sloopafval mogen worden aangeboden, tenzij aan de voorwaarden van artikel 4.3.2, §5 is voldaan."},{"id":"e2","sourceId":"flemish-vlarema-2012","passageId":"p-129b68193179cc210cde146f","versionId":"1512910","versionStart":"2024-08-01","quote":"Bewijsstukken over de effectieve informatieverstrekking per afvalstoffenproducent en de inhoud van de informatieverstrekking worden minstens 5 jaar bijgehouden."},{"id":"e3","sourceId":"flemish-vlarema-2012","passageId":"p-68ae0901ea2ed391ada0963e","versionId":"1512910","versionStart":"2024-08-01","quote":"§2. Het verspreiden van foutieve informatie aan de afvalstoffenproducenten over de sorteerplicht en het aanzetten tot het aanbieden van verplicht selectief aan te bieden fracties of afvalstoffen, inclusief bedrijfsrestafval, die niet onder de definitie vallen van bouw- en sloopafval in overeenstemming met artikel 1.2.1.§2.11°/1 in een recipiënt voor gemengd bouw- en sloopafval is verboden."}],"actor":{"text":"The collector, waste dealer or broker, or the permitted installation, accepting mixed construction and demolition waste directly from the producer.","evidenceIds":["e1"]},"action":{"text":"Informs each producer individually and demonstrably about the fractions that must be sorted and offered separately under art. 4.3.2 § 1 and may never go in a mixed construction and demolition waste container unless art. 4.3.2 § 5 is met.","evidenceIds":["e1"]},"conditions":[{"text":"Giving wrong information on the sorting duty, or encouraging producers to put separately collected fractions or residual business waste that is not construction and demolition waste in a mixed container, is prohibited.","evidenceIds":["e3"]}],"timing":[{"text":"Proof of the information given to each producer, and its content, is kept for at least five years.","evidenceIds":["e2"]}],"limitations":["Archived Codex Vlaanderen open-data consolidation of VLAREMA (flemish-vlarema-2012, SHA-256 b36642e6…ab20b5a); art. 5.2.16.2 is shown in its version 'vanaf 2024-08-01'. Later amendments were not verified.","Duty of the collector, not of the contractor; cited because the information a contractor receives is a source for its own site instructions.","For Flie: the office could keep the collector's sorting instructions as a document on the company or site record.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-873c04e0-309e-46eb-b0a1-36c541135238

- inputSha256: `9dd3991d492d2520b7b997445b8d4ebdd363036bb32d3e85606756f78c9d8884`
- dependencyDigests: `{}`
- passages: flemish-vlarema-2012/p-3be10d6cb087cf87e7b1fed6 (context), flemish-vlarema-2012/p-51e8e7a33a2704ef807559d7 (cited), flemish-vlarema-2012/p-260e8a93758cdd9994ba9218 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-873c04e0-309e-46eb-b0a1-36c541135238","kind":"exception","title":"VLAREMA art. 5.3.3.3 (version from 1 June 2012): rubble from selective construction and demolition work carried out by private individuals without the involvement of a company or contractor may be used as a raw material only in applications of less than 100 tonnes, and art. 2.2.3 then does not apply","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarema-2012","passageId":"p-51e8e7a33a2704ef807559d7","versionId":"1191455","versionStart":"2012-06-01","quote":"Puin, verkregen bij selectieve bouw- en sloopactiviteiten door particulieren zonder tussenkomst van een bedrijf of aannemer, kan alleen als grondstof in toepassingen van minder dan 100 ton worden gebruikt. Artikel 2.2.3. is in dat geval niet van toepassing."}],"actor":{"text":"Private individuals who carry out selective construction and demolition work themselves, without a company or contractor.","evidenceIds":["e1"]},"action":{"text":"May use the rubble as a raw material only in applications below 100 tonnes.","evidenceIds":["e1"]},"conditions":[{"text":"Only rubble obtained by private individuals without the involvement of a company or contractor; rubble from work involving a contractor is outside this provision.","evidenceIds":["e1"]}],"quantities":[{"text":"Applications of less than 100 tonnes.","evidenceIds":["e1"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREMA (SHA-256 b36642e6…); art. 5.3.3.3 is shown in a single version (Codex version 1191455, from 1 June 2012, no end date recorded). Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","Art. 2.2.3, which the provision disapplies, is shown as '...' (repealed or emptied) in the archived consolidation; the effect of the cross-reference today was not verified.","For a construction company the relevance is negative: rubble from its own work does not benefit from this private-use provision and follows the general rules for raw materials and recycled granulates.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-ca1577ba-0308-4d5c-8674-02d506ae263e

- inputSha256: `dc04ab70b803d7d74d58b36217791b23312d8b8c04ee6b117e8f46cc17b96059`
- dependencyDigests: `{}`
- passages: flemish-vlarema-2012/p-ad351edd343f4f8e3fb97a01 (context), flemish-vlarema-2012/p-a48d98cd438f1abcfb22ec30 (cited), flemish-vlarema-2012/p-a33d2616303882d7ba2c85a6 (context), flemish-vlarema-2012/p-f1db50ba7883f675d626fc35 (context), flemish-vlarema-2012/p-36282197b9cda7561fcdf662 (cited), flemish-vlarema-2012/p-45f7203ee3d5593e383bc1b0 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ca1577ba-0308-4d5c-8674-02d506ae263e","kind":"obligation","title":"VLAREMA arts. 5.3.8.1 (version from 23 February 2017) and 5.3.8.2 (version from 22 September 2014): a cable or pipe manager that permanently takes a cable or pipe under, on or above the public domain out of service manages it in decreasing priority by reuse of the cable or pipe, reuse of its materials, removal of what is visible in an opened trench, leaving it in place after taking all measures against damage and pollution, or removal; measures follow best available techniques with attention to hazardous properties; the manager informs the public-domain manager of the measures and the term, which for removal may not exceed 36 months after decommissioning unless that manager asks for an extension","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarema-2012","passageId":"p-a48d98cd438f1abcfb22ec30","versionId":"1310328","versionStart":"2017-02-23","quote":"Deze onderafdeling is van toepassing op alle infrastructuur die bestemd is voor de transit, het transport, de transmissie of de distributie van vaste, vloeibare of gasvormige stoffen, energie of informatie, hierna genoemd kabels en leidingen, die zich bevinden onder, op of boven het openbaar domein."},{"id":"e2","sourceId":"flemish-vlarema-2012","passageId":"p-a48d98cd438f1abcfb22ec30","versionId":"1310328","versionStart":"2017-02-23","quote":"Ze geldt evenwel niet als de kabels of leidingen deel uitmaken van een ingedeelde inrichting of activiteit zoals vermeld in artikel 5.1.1, 8°, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid. Ze geldt eveneens niet voor vervoersinstallaties die vallen onder de wet van 12 april 1965 betreffende het vervoer van gasachtige producten en andere, door middel van leidingen."},{"id":"e3","sourceId":"flemish-vlarema-2012","passageId":"p-36282197b9cda7561fcdf662","versionId":"1249635","versionStart":"2014-09-22","quote":"Met behoud van de toepassing van andere wettelijke bepalingen neemt de kabel- en leidingbeheerder die een kabel of leiding definitief buiten dienst stelt volgens afnemende prioriteit, de volgende initiatieven voor het beheer van die kabel of leiding:\n1° ze hergebruikt de kabel of leiding of delen ervan voor het oorspronkelijke doel of voor een ander doel, eventueel op een andere locatie;\n2° ze hergebruikt de onderscheiden stoffen of materialen waaruit die kabel of leiding bestaat;\n3° ze neemt de kabel of leiding weg die zichtbaar is in de opgebroken sleuf en beheert ze vervolgens volgens de regels die gelden voor het beheer van afvalstoffen;\n4° ze laat de kabel of leiding ter plaatse nadat ze alle nodige maatregelen heeft genomen om schade en verontreiniging ten gevolge van de kabel of leiding of de aanwezigheid ervan te voorkomen;\n5° ze neemt de kabels en leidingen weg wanneer geen van de vorige initiatieven aangewezen is."},{"id":"e4","sourceId":"flemish-vlarema-2012","passageId":"p-36282197b9cda7561fcdf662","versionId":"1249635","versionStart":"2014-09-22","quote":"Het bepalen van de te nemen maatregelen en de uitvoering ervan gebeurt met toepassing van de best beschikbare technieken. Daarbij houdt men in het bijzonder rekening met de gevaarseigenschappen van de kabels en leidingen of van de stoffen of materialen waaruit ze bestaan, zowel in eigen beheer als in de onmiddellijke nabijheid."},{"id":"e5","sourceId":"flemish-vlarema-2012","passageId":"p-36282197b9cda7561fcdf662","versionId":"1249635","versionStart":"2014-09-22","quote":"De kabel- en leidingbeheerder informeert de beheerder van het openbaar domein over de initiatieven en maatregelen die overeenkomstig het eerste lid worden genomen en over de termijn waarbinnen die worden uitgevoerd. De termijn mag, als de kabels en leidingen overeenkomstig het eerste lid, 3° en 5° weggenomen worden, niet meer dan 36 maanden bedragen na het definitief buiten dienst stellen van de kabel of leiding, tenzij de openbaar domeinbeheerder verzoekt de termijn te verlengen."}],"actor":{"text":"The cable or pipe manager (kabel- en leidingbeheerder) that permanently takes a cable or pipe out of service.","evidenceIds":["e3"]},"action":{"text":"Choose and carry out the management of the decommissioned cable or pipe in the order of priority, with best available techniques, and inform the public-domain manager of the measures and the term.","evidenceIds":["e3","e4","e5"]},"conditions":[{"text":"Scope: infrastructure for the transit, transport, transmission or distribution of substances, energy or information under, on or above the public domain.","evidenceIds":["e1"]},{"text":"Removal of the cable or pipe visible in an opened trench (3°) is followed by management under the waste rules.","evidenceIds":["e3"]}],"exceptions":[{"text":"Not for cables or pipes that are part of a classified installation or activity, nor for transport installations under the law of 12 April 1965 on transport of gaseous products by pipeline.","evidenceIds":["e2"]}],"timing":[{"text":"Where the cables or pipes are removed under 3° or 5°, the term may not exceed 36 months after permanent decommissioning, unless the public-domain manager asks to extend it.","evidenceIds":["e5"]}],"quantities":[{"text":"36 months.","evidenceIds":["e5"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREMA (SHA-256 b36642e6…); art. 5.3.8.2 is shown in a single version (Codex version 1249635, from 22 September 2014, no end date recorded). Whether that version is still in force on 9 December 2026, and any later amendment, was not verified. Art. 5.3.8.1 is shown in its version from 23 February 2017 (Codex version 1310328).","The duty lies with the cable or pipe manager, not with the contractor that opens the trench; a contractor working for a manager may carry out the removal, and the waste it produces then follows the general waste rules. The interplay with the KLIP decree and GIPOD coordination was not examined here.","Flie may record on a utility work order which option the manager chose and the communicated term as the company's own information; it must not decide the priority order itself.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-f5f2c746-fa6a-48d0-97b0-02ea5da6f597

- inputSha256: `00aeb6beb337e94d82fe2a7e30ffd481f853569f2c902c7eff0533c14e0cbbf1`
- dependencyDigests: `{}`
- passages: flemish-vlarema-2012/p-2f2263cf8b0863d7091434ac (context), flemish-vlarema-2012/p-887ef9ee5f3af76f8174bb5e (cited), flemish-vlarema-2012/p-5ce9bb5596f7135d25bb54a3 (context), flemish-vlarema-2012/p-0974d73ba79a90f7f55ed581 (context), flemish-vlarema-2012/p-086a1962ebaf67669092cecd (cited), flemish-vlarema-2012/p-976cba86a900beab8310240b (cited), flemish-vlarema-2012/p-58e91ad5c575d1fc24e59769 (context), flemish-vlarema-2012/p-1bcebd656296a752d99ffe6a (cited), flemish-vlarema-2012/p-fcf6ceb645f934537805c78a (context), flemish-vlarema-2012/p-2a7154da6bcfd9ef254918fd (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f5f2c746-fa6a-48d0-97b0-02ea5da6f597","kind":"obligation","title":"VLAREMA arts. 7.3.1.1 and 7.3.1.2 §§ 2-3 with art. 7.2.1.1 (versions from 2012 and 2024): each year OVAM selects, on statistical criteria, producers of business waste and of raw materials who must report; the report covers all business waste except municipally collected household-like waste and gives annual totals from the register of produced waste per operating site and per kind, composition, processing method, collector and processor; the producer of business waste keeps that register and updates it at least monthly","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarema-2012","passageId":"p-887ef9ee5f3af76f8174bb5e","versionId":"1191504","versionStart":"2012-06-01","quote":"De OVAM maakt jaarlijks op basis van statistische criteria een selectie van afvalstoffenproducenten van bedrijfsafvalstoffen en van grondstoffenproducenten om gegevens te verzamelen over de productie van bedrijfsafvalstoffen en grondstoffen."},{"id":"e2","sourceId":"flemish-vlarema-2012","passageId":"p-887ef9ee5f3af76f8174bb5e","versionId":"1191504","versionStart":"2012-06-01","quote":"De OVAM publiceert de lijst van de selectie, vermeld in het eerste lid, op haar website uiterlijk op 31 december van het jaar dat voorafgaat aan het jaar waarin de rapporteringsplicht van toepassing is."},{"id":"e3","sourceId":"flemish-vlarema-2012","passageId":"p-086a1962ebaf67669092cecd","versionId":"1499509","versionStart":"2024-04-08","quote":"§2. De verslaggeving heeft betrekking op alle bedrijfsafvalstoffen, met uitzondering van de met huishoudelijke afvalstoffen vergelijkbare bedrijfsafvalstoffen die door of in opdracht van de gemeente zijn ingezameld of opgehaald."},{"id":"e4","sourceId":"flemish-vlarema-2012","passageId":"p-086a1962ebaf67669092cecd","versionId":"1499509","versionStart":"2024-04-08","quote":"De verslaggeving bevat jaartotalen uit het register van geproduceerde afvalstoffen, vermeld in artikel 7.2.1.1. Voor bedrijfsafvalstoffen die in aard, samenstelling, verwerkingswijze, inzamelaar, afvalstoffenhandelaar of -makelaar of afvalstoffenverwerker verschillen, moeten per exploitatiezetel afzonderlijke totalen worden ingevuld."},{"id":"e5","sourceId":"flemish-vlarema-2012","passageId":"p-1bcebd656296a752d99ffe6a","versionId":"1499502","versionStart":"2024-04-01","quote":"De afvalstoffenproducent van bedrijfsafvalstoffen die geen afvalstoffenverwerker is, houdt een register bij van de geproduceerde afvalstoffen. De afvalstoffenverwerker houdt een register bij van de afvalstoffen die de verwerker heeft afgevoerd. Die afvalstoffenregisters bevatten de volgende gegevens:"},{"id":"e6","sourceId":"flemish-vlarema-2012","passageId":"p-1bcebd656296a752d99ffe6a","versionId":"1499502","versionStart":"2024-04-01","quote":"Het register van geproduceerde afvalstoffen, vermeld in het eerste lid, wordt ten minste elke maand aangevuld met de meest recente gegevens. Het register van de afgevoerde afvalstoffen van afvalstoffenverwerker, vermeld in het eerste lid, wordt ten minste elke werkdag aangevuld met de meest recente gegevens."},{"id":"e7","sourceId":"flemish-vlarema-2012","passageId":"p-1bcebd656296a752d99ffe6a","versionId":"1499502","versionStart":"2024-04-01","quote":"Als register van geproduceerde afvalstoffen kan een verzameling van identificatieformulieren als vermeld in artikel 6.1.1.2, gebruikt worden, aangevuld met de gegevens, vermeld in het eerste lid, over de afvalbewegingen waarvoor overeenkomstig artikel 6.1.1.2 geen identificatieformulier vereist is of waarvoor de afvalstoffenproducent zelf regelingen treft."},{"id":"e8","sourceId":"flemish-vlarema-2012","passageId":"p-976cba86a900beab8310240b","versionId":"1499509","versionStart":"2024-04-08","quote":"§3. De verslaggeving heeft betrekking op alle geproduceerde grondstoffen.\nDe verslaggeving bevat de jaartotalen uit het uitgaande materialenregister, vermeld in artikel 7.2.2.2."}],"actor":{"text":"A producer of business waste selected by OVAM for reporting; every producer of business waste that is not a processor for the register.","evidenceIds":["e1","e5"]},"action":{"text":"If selected, reports annual totals of its business waste from its register of produced waste.","evidenceIds":["e1","e4"]},"conditions":[{"text":"OVAM publishes the selection list by 31 December of the year before the reporting year, with its statistical justification.","evidenceIds":["e2"]},{"text":"The report covers all business waste except household-like business waste collected by or for the municipality; separate totals per operating site for waste differing in nature, composition, processing, collector or processor.","evidenceIds":["e3","e4"]},{"text":"A collection of identification forms, completed with data on movements without a form, may serve as the register.","evidenceIds":["e7"]},{"text":"Producers of raw materials report annual totals from their outgoing materials register.","evidenceIds":["e8"]}],"timing":[{"text":"The register of produced waste is updated at least monthly.","evidenceIds":["e6"]}],"limitations":["Archived Codex Vlaanderen open-data consolidation of VLAREMA (flemish-vlarema-2012, SHA-256 b36642e6…ab20b5a); art. 7.3.1.1 (p-887ef9ee5f3af76f8174bb5e, outside the batch, context) is shown in its version 'vanaf 2012-06-01', art. 7.3.1.2 from 8 April 2024 and art. 7.2.1.1 (p-1bcebd656296a752d99ffe6a, context) from 1 April 2024. The reporting deadline and channel (art. 7.3.1.2 § 1) were not in the batch and were not read.","The register content (date, transport mode, tonnes, EURAL code, description, processing method, R/D operation, collector and processor) is listed in art. 7.2.1.1 and was not restated in the claims.","For Flie: a waste section could sum tonnages per stream per year from the identification forms the office enters, as a draft for the company's own register; Flie does not file reports with OVAM.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### gazette-1999-05-21-works-signalling-annexes p-d845e94398cbbba81845289c (cited by lk-00efb3a4-c598-43e2-b6bb-e27906eea4d5, lk-38edc5f9-dccd-4ba4-bde9-a92cd3c63e7a)

```text
vitesse à 50 km/h sera placé à 150 m. verkeersbord C43 geplaatst, dat de snelheid beperkt tot 50 km/h.
En outre, l’autorisation dont il est question à l’article 1.2.1. du présent De toelating waarvan sprake in artikel 1.2.1. van dit besluit mag
arrêté peut prévoir une limitation de vitesse à 30 km/h après le signal bovendien voorbij het verkeersbord A31 een snelheidsbeperking tot
A31. 30 km/h voorzien.
e) Un signal A51 complété par un panneau additionnel portant la e) Een verkeersbord A51 aangevuld met een onderbord met de
mention « FILE POSSIBLE » est placé entre 3.000 et 1.500 m avant le vermelding « FILE MOGELIJK » wordt geplaatst tussen 3.000 en
début du chantier. Le signal A51 est complété par un feu jaune-orange 1.500 m voor het begin van de werken. Het verkeersbord A51 wordt
clignotant. Il peut être répété avant. Ce signal peut être incorporé dans aangevuld met een oranjegeel knipperlicht. Het mag voordien herhaald
le dispositif du type I de l’annexe 3 au présent arrêté. worden. Dit bord mag opgenomen worden in de inrichting van type I
van bijlage 3 bij dit besluit.
f) Tous les signaux sont placés tant à gauche qu’à droite de la f) Alle verkeersborden worden zowel links als rechts van de rijbaan
chaussée. geplaatst.
2.1.1.2° Signalisation sur place au début du chantier : 2.1.1.2° Signalisatie ter plaatse aan het begin van het werk :
Au début du chantier et sur chaque bande de circulation qui est Aan het begin van het werk en op elke rijstrook die voor het verkeer
fermée à la circulation, le dispositif du type II de l’annexe 3 au présent wordt afgesloten, wordt de inrichting van type II van bijlage 3 bij dit
arrêté est placé. besluit geplaatst.
Le signal A31 n’est pas apposé sur le dispositif. Het verkeersbord A31 wordt niet op de inrichting aangebracht.
2.1.1.3° Signalisation latérale : 2.1.1.3° Zijdelingse signalisatie :
Le balisage latéral est réalisé : De zijdelingse afbakening wordt aangebracht :
- soit par des dispositifs du type II de l’annexe 2 au présent arrêté. Ces - hetzij door middelen van type II van bijlage 2 bij dit besluit. Deze
```

### gazette-1999-05-21-works-signalling-annexes p-6b6687b4bc62b571cdcda0e5 (cited by lk-00efb3a4-c598-43e2-b6bb-e27906eea4d5, lk-38edc5f9-dccd-4ba4-bde9-a92cd3c63e7a)

```text
dispositifs de balisage sont espacés au maximum de 30 m; ils sont afbakeningsmiddelen zijn ten hoogste 30 m van elkaar verwijderd; zij
pourvus d’un éclairage réalisé au moyen de lampes de couleur blanche zijn voorzien van een verlichting met witte of geelachtige lampen en
ou jaunâtre et placés à une distance minimale de 0,50 m au moins de la worden geplaatst op een afstand van ten minste 0,50 m van de
zone des travaux pour constituer une zone de sécurité; werkzone teneinde een veiligheidszone te creëren;
- soit par une séparation physique alternativement de couleur rouge - hetzij door een fysische afscheiding van afwisselend witte en rode
et blanche ou sur laquelle des dispositifs du type III de l’annexe 2 au kleur of waarop de middelen van type III van bijlage 2 bij dit besluit zijn
présent arrêté sont apposés. aangebracht.
MONITEUR BELGE — 21.05.1999 — BELGISCH STAATSBLAD 17811
2.1.1.4° Signalisation de fin de chantier : 2.1.1.4° Signalisatie van het einde van het werk :
a) Le signal F47 et les signaux de fin d’interdiction sont placés à 50 m a) Het verkeersbord F47 en de verkeersborden die het einde van een
environ au-delà de la fin du chantier ou après le dernier dispositif de verbod aanduiden, worden geplaatst op ongeveer 50 m voorbij het
balisage. einde van het werk of voorbij het laatste afbakeningsmiddel.
b) L’entrepreneur place à 150 m environ au-delà de la fin du chantier, b) Ongeveer 150 m voorbij het werk plaatst de aannemer een bord
un panneau indiquant en jaune sur fond noir le nom du responsable de waarop in het geel, op een zwarte achtergrond, de naam staat van de
la signalisation et son numéro de téléphone. verantwoordelijke voor de signalisatie en diens telefoonnummer.
La hauteur des lettres et des chiffres apposés sur ce panneau est d’au De letters en cijfers op dit bord hebben een hoogte van ten minste
moins 0,15 m. 0,15 m.
2.1.1.5° Marques longitudinales provisoires indiquant les bandes de 2.1.1.5° Overlangse voorlopige markeringen die de rijstroken aandui-
circulation : den :
Si la circulation doit être canalisée lors de chantiers dont la durée est Indien het verkeer moet gekanaliseerd worden bij werken met een
```

### gazette-1999-05-21-works-signalling-annexes p-3af17c467258e4f7d8ebfc0f (cited by lk-00efb3a4-c598-43e2-b6bb-e27906eea4d5, lk-38edc5f9-dccd-4ba4-bde9-a92cd3c63e7a)

```text
supérieure à 7 jours calendrier, des marques longitudinales sont alors duur van méér dan 7 kalenderdagen, dan worden overlangse voorlo-
apposées pour indiquer les bandes de circulation. pige markeringen die de rijstroken aanduiden aangebracht.
2.1.2. Sur les autres voies publiques : 2.1.2. Op de andere openbare wegen :
2.1.2.1° Signalisation à distance : 2.1.2.1° Signalisatie op afstand :
La signalisation prévue à l’article 2.1.1. 1° pour les autoroutes est De signalisatie voorzien voor de autosnelwegen bij artikel 2.1.1. 1° is
applicable. van toepassing.
Toutefois : Evenwel :
a) Les signaux du modèle F79 à F85 sont placés à une distance de a) De verkeersborden van het model F79 tot F85 worden geplaatst op
1.000 m à 800 m et répétés à 250 m. een afstand van 1.000 m tot 800 m en herhaald op 250 m.
b) Le signal C43 limitant la vitesse à 90 km/h est placé entre 750 m b) Het verkeersbord C43 dat de snelheid beperkt tot 90 km/h, wordt
et 550 m; il est annoncé à 200 m par un signal identique complété par geplaatst tussen 750 m en 550 m; het wordt op 200 m aangekondigd
un panneau additionnel du type I de l’annexe 1 au présent arrêté. door een identiek verkeersbord, aangevuld door een onderbord van het
type I van bijlage 1 bij dit besluit.
Le signal C43 limitant la vitesse à 70 km/h, est placé entre 550 m et Het verkeersbord C43 dat de snelheid beperkt tot 70 km/h, wordt
350 m. geplaatst tussen 550 m en 350 m.
La distance qui sépare les signaux C43 limitant la vitesse à 90 km/h De afstand tussen de verkeersborden C43 die de snelheid beperken
et à 70 km/h ne peut être inférieure à 200 m. tot 90 km/h en tot 70 km/h, mag niet kleiner zijn dan 200 m.
Les signaux C43 sont toujours distants de 50 m au moins des signaux De verkeersborden C43 zijn altijd ten minste 50 m verwijderd van de
du modèle F79 à F85. verkeersborden van het model F79 tot F85.
2.1.2.2° Signalisation sur place au début du chantier : 2.1.2.2° Signalisatie ter plaatse aan het begin van het werk :
```

### gazette-1999-05-21-works-signalling-annexes p-0c39dca13f7374ce97830588 (context by lk-00efb3a4-c598-43e2-b6bb-e27906eea4d5)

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

### gazette-1999-05-21-works-signalling-annexes p-2fb153a2790d0335b2c51943 (cited by lk-00efb3a4-c598-43e2-b6bb-e27906eea4d5)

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

### gazette-1999-05-21-works-signalling-annexes p-fe7f43632671ad69e38165a7 (context by lk-00efb3a4-c598-43e2-b6bb-e27906eea4d5)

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

### gazette-1999-05-21-works-signalling-annexes p-26b5d3a4b167b4d65171631b (context by lk-00efb3a4-c598-43e2-b6bb-e27906eea4d5)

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

### gazette-1999-05-21-works-signalling-annexes p-23aa6f252b711503fac6d435 (cited by lk-00efb3a4-c598-43e2-b6bb-e27906eea4d5)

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

### gazette-1999-05-21-works-signalling-annexes p-5e3eb4f14cb9ba3f295718ef (context by lk-00efb3a4-c598-43e2-b6bb-e27906eea4d5)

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

### gazette-1999-05-21-works-signalling-annexes p-1a298527228db7e6bd4c7a08 (context by lk-00efb3a4-c598-43e2-b6bb-e27906eea4d5)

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

### gazette-1999-05-21-works-signalling-annexes p-f3114b3d29009e609fb30c25 (cited by lk-00efb3a4-c598-43e2-b6bb-e27906eea4d5)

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

### gazette-1999-05-21-works-signalling-annexes p-2d82e6bc6c0281869adb73c7 (context by lk-00efb3a4-c598-43e2-b6bb-e27906eea4d5)

```text
responsable de la signalisation et son numéro de téléphone. de verantwoordelijke voor de signalisatie en diens telefoonnummer.
La hauteur des lettres et des chiffres apposés sur ce panneau est d’au De letters en cijfers op dit bord hebben een hoogte van ten minste
moins 0,06 m. 0,06 m.
```

### gazette-1999-05-21-works-signalling-annexes p-358d5d5aeee477c8ed7d255b (context by lk-00efb3a4-c598-43e2-b6bb-e27906eea4d5)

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

### gazette-1999-05-21-works-signalling-annexes p-3c2e457e9d1161d6c5ca4977 (cited by lk-00efb3a4-c598-43e2-b6bb-e27906eea4d5)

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

### gazette-1999-05-21-works-signalling-annexes p-33665e62bddd6c5a99a1280e (cited by lk-00efb3a4-c598-43e2-b6bb-e27906eea4d5)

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

### gazette-1999-05-21-works-signalling-annexes p-b5181ad4f03523b5b29a6329 (cited by lk-00efb3a4-c598-43e2-b6bb-e27906eea4d5, lk-76337821-244e-43b9-8ee9-336b82f17a63)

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

### gazette-1999-05-21-works-signalling-annexes p-ac803139c422fc169e8111ba (cited by lk-00efb3a4-c598-43e2-b6bb-e27906eea4d5, lk-76337821-244e-43b9-8ee9-336b82f17a63)

```text
6.3. Sur les voies publiques où la vitesse maximale autorisée est égale 6.3. Op de openbare wegen waar de maximum toegelaten snelheid
ou inférieure à 50 km/h, la signalisation prévue à l’article 4 du présent gelijk is aan of lager dan 50 km/h, is de signalisatie voorzien in artikel 4
arrêté est applicable. van dit besluit van toepassing.
Toutefois : Evenwel :
- la signalisation latérale et la séparation de la circulation des piétons, - zijn de zijdelingse afbakening en de afbakening die het verkeer van
des cyclistes et des conducteurs de cyclomoteurs à deux roues de la de voetgangers, de fietsers en de bestuurders van tweewielige brom-
circulation des autres usagers et du chantier lui-même ne sont pas fietsen van het verkeer van de andere weggebruikers scheidt en van het
éclairées. werk zelf, niet verlicht.
- le dispositif de l’annexe 4 au présent arrêté peut être remplacé par - mag de inrichting van bijlage 4 bij dit besluit vervangen worden
un véhicule équipé conformément à l’article 7.1.1° du présent arrêté. Si door een voertuig dat uitgerust is overeenkomstig artikel 7.1.1° van dit
une partie au moins du chantier se trouve sur la chaussée, un signal D1, besluit. Indien minstens een gedeelte van het werk op de rijbaan ligt,
dont la flèche est inclinée à environ 45° vers le sol, est placé pour wordt bovendien een verkeersbord D1 waarvan de pijl onder een hoek
indiquer la direction obligatoire. van ongeveer 45° naar beneden is gericht, die de verplichte rijrichting
aangeeft, aangebracht.
6.4. Pour les chantiers qui sont implantés en dehors de la chaussée et 6.4. Voor de werken die ingeplant zijn buiten de rijbaan maar die een
qui constituent un danger pour les piétons, les cyclistes et les gevaar betekenen voor de voetgangers, de fietsers en de bestuurders
conducteurs de cyclomoteurs à deux roues, la signalisation prévue à van tweewielige bromfietsen is de signalisatie voorzien in artikel 5 van
l’article 5 du présent arrêté est applicable. Toutefois, l’éclairage n’est pas dit besluit van toepassing. Evenwel is geen verlichting vereist.
obligatoire.
6.5. Pendant le jour, lorsqu’il n’est plus possible de voir distincte- 6.5. Wanneer het tijdens de dag niet meer mogelijk is duidelijk te zien
```

### gazette-1999-05-21-works-signalling-annexes p-fe92a0dae3019b6b5e8f0765 (cited by lk-00efb3a4-c598-43e2-b6bb-e27906eea4d5, lk-76337821-244e-43b9-8ee9-336b82f17a63)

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

### gazette-1999-05-21-works-signalling-annexes p-c545f8a5c2e7f2eaa0c373cb (context by lk-00efb3a4-c598-43e2-b6bb-e27906eea4d5, lk-76337821-244e-43b9-8ee9-336b82f17a63)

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

### gazette-1999-05-21-works-signalling-annexes p-2b5d804f324a3533c929530e (context by lk-00efb3a4-c598-43e2-b6bb-e27906eea4d5)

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

### gazette-1999-05-21-works-signalling-annexes p-2e0535d7bea36be3f5554f05 (cited by lk-00efb3a4-c598-43e2-b6bb-e27906eea4d5)

```text
piétons et les conducteurs de bicyclettes et de cyclomoteurs à deux geplaatst is dat de voetgangers, de fietsers en de bestuurders van
roues à circuler sur la chaussée. tweewielige bromfietsen genoodzaakt zijn de rijbaan te volgen.
8.5. Une inscription ou un panneau indiquant en jaune sur fond noir 8.5. Een opschrift of een bord waarop in het geel, op een zwarte
le nom du responsable de la signalisation et son numéro de téléphone achtergrond, de naam staat van de verantwoordelijke voor de signali-
est apposé sur une des parois latérales du conteneur. satie en diens telefoonnummer, wordt aangebracht op één van de
zijkanten van de container.
8.6. Les dispositions des articles 8.1. à 8.3. ne sont pas applicables aux 8.6. De bepalingen van de artikelen 8.1. tot 8.3. zijn niet van
conteneurs placés sur des aires de stationnement qui ne sont pas situées toepassing op de containers die op een parking geplaatst zijn die niet
le long de la chaussée et sur des emplacements lorsqu’ils ne gênent pas aan de rijbaan grenst en op de plaatsen waar ze het verkeer noch van
la circulation des conducteurs ni des piétons. de bestuurders noch van de voetgangers hinderen.
```

### gazette-1999-05-21-works-signalling-annexes p-21b74f3016156e42ccc442db (cited by lk-00efb3a4-c598-43e2-b6bb-e27906eea4d5)

```text
Art. 9. Dispositions particulières. Art. 9. Bijzondere bepalingen.
9.1. Nonobstant les dispositions de l’article 2.1.1.1° f), les signaux 9.1. Onverminderd de bepalingen van artikel 2.1.1.1° f), mogen de
peuvent être répétés à gauche. verkeersborden links herhaald worden.
9.2. Sur les chantiers de grande étendue, le panneau indiquant en 9.2. Op de werken met een grote uitgestrektheid mag het bord
jaune sur fond noir le nom du responsable de la signalisation et son waarop in het geel, op een zwarte achtergrond, de naam staat van de
numéro de téléphone peut être répété le long du chantier même. verantwoordelijke voor de signalisatie en diens telefoonnummer,
langsheen het werk herhaald worden.
CHAPITRE II. — Obstacles HOOFDSTUK II. — Verkeersbelemmeringen
```

### gazette-1999-05-21-works-signalling-annexes p-e439fe66e9b0c0a79eeda02c (context by lk-00efb3a4-c598-43e2-b6bb-e27906eea4d5)

```text
Art. 10. Sans préjudice des dispositions des articles 51 et 78.2. du Art. 10. Onverminderd de bepalingen van de artikelen 51 en 78.2
règlement général sur la police de la circulation routière, les mesures les van het algemeen reglement op de politie van het wegverkeer, moeten
plus appropriées doivent être prises pour garantir la sécurité de la ter verzekering van de verkeersveiligheid de best geschikte maatrege-
circulation. len genomen worden.
De plus, entre la tombée et le lever du jour ainsi qu’en toute Tussen het vallen van de avond en het aanbreken van de dag en in
circonstance où il n’est plus possible de voir distinctement jusqu’à une alle omstandigheden wanneer het niet meer mogelijk is duidelijk te
distance d’environ 200 m, les obstacles sont signalés par des feux zien tot op een afstand van ongeveer 200 m, worden de verkeersbe-
d’intensité lumineuse suffisante. lemmeringen bovendien gesignaleerd door lichten met een voldoende
lichtsterkte.
CHAPITRE III. — Disposition finale HOOFDSTUK III. — Slotbepaling
```

### gazette-1999-05-21-works-signalling-annexes p-abafdf72cefc4c0239451b28 (cited by lk-00efb3a4-c598-43e2-b6bb-e27906eea4d5, lk-76337821-244e-43b9-8ee9-336b82f17a63)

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

### gazette-1999-05-21-works-signalling-annexes p-74e9eca71d87a283a22c3ade (cited by lk-040b1ce8-db4f-4955-843c-7c4904c349ce, lk-48ffbf0a-dade-4701-b3bd-83d016a97a3f)

```text
signaux routiers et des panneaux additionnels, prévues par l’arrêté de verkeerstekens en van de onderborden, voorzien in het ministerieel
ministériel du 11 octobre 1976 fixant les dimensions minimales et les besluit van 11 oktober 1976, waarbij de minimumafmetingen en de
conditions particulières de placement de la signalisation routière, sont bijzondere plaatsingsvoorwaarden van de verkeerstekens worden
applicables. bepaald, zijn van toepassing.
1.4. Lorsqu’un dispositif d’éclairage est prévu, il fonctionne entre la 1.4. Wanneer een verlichtingstoestel voorzien is, werkt het tussen het
tombée et le lever du jour ainsi qu’en toute circonstance où il n’est plus vallen van de avond en het aanbreken van de dag en in alle
possible de voir distinctement jusqu’à une distance d’environ 200 m. omstandigheden wanneer het niet meer mogelijk is duidelijk te zien tot
op een afstand van ongeveer 200 m.
Par atmosphère limpide, l’éclairage doit rendre la signalisation Bij helder weer moet de verlichting de signalisatie zichtbaar maken
visible à 150 m au moins. op ten minste 150 m.
Lorsqu’un éclairage est prévu pour signaler le chantier ou délimiter Wanneer een verlichting is voorzien om het werk of om een hindernis
un obstacle, les lampes de couleur blanche ou jaunâtre peuvent être te signaleren of af te bakenen, mogen de witte of geelachtige lampen
remplacées par des feux jaune-orange clignotants. Les feux peuvent vervangen worden door oranjegele knipperlichten. De lichten mogen
clignoter indépendamment, simultanément ou en cadence. onafhankelijk, gelijktijdig of opeenvolgend knipperen.
1.5.1. La signalisation routière est, conformément aux dispositions de 1.5.1. De verkeerstekens worden overeenkomstig de bepalingen van
l’article 78.1.2. du règlement général sur la police de la circulation artikel 78.1.2. van het algemeen reglement op de politie van het
routière, enlevée dès que les travaux sont terminés. Il en est de même wegverkeer, weggenomen zodra het werk beëindigd is. Dit geldt
du matériel de signalisation et des panneaux indiquant en jaune sur eveneens voor het signalisatiemateriaal en voor de borden waarop in
fond noir, le nom du responsable de la signalisation et son numéro de het geel, op een zwarte achtergrond, de naam staat van de verantwoor-
téléphone. delijke voor de signalisatie en diens telefoonnummer.
```

### gazette-1999-05-21-works-signalling-annexes p-a5af106413a10011a784f2ca (cited by lk-040b1ce8-db4f-4955-843c-7c4904c349ce, lk-48ffbf0a-dade-4701-b3bd-83d016a97a3f)

```text
1.5.2. En dehors des heures de travail, notamment le soir ainsi que 1.5.2. Buiten de werkuren, ondermeer ’s avonds evenals gedurende
pendant les week-ends et chaque fois que les travaux sont interrompus de weekends en telkens als het werk voor een bepaalde tijd onderbro-
pour une période déterminée, les signaux qui ne sont plus nécessaires ken wordt, worden de verkeersborden die er alsdan niet meer nodig
sont masqués efficacement ou enlevés. zijn, afdoende bedekt of weggenomen.
1.6. Si une barrière est placée au début du chantier, elle occupe une 1.6. Indien aan het begin van het werk een hek geplaatst wordt,
largeur au moins égale à celle qui est nécessaire pour exécuter les beslaat het een breedte die minstens gelijk is aan deze welke nodig is
travaux en toute sécurité. om het werk in alle veiligheid te kunnen uitvoeren.
1.7. Si l’emplacement du chantier entraı̂ne une déviation de la 1.7. Wanneer de inplanting van een werk een omlegging van het
circulation, un itinéraire complet de cette déviation est signalé. verkeer meebrengt, wordt een volledige reisweg van deze omlegging
gesignaleerd.
Si le début de la déviation ne coı̈ncide pas avec celui du chantier, la Indien het begin van de omlegging niet samenvalt met dat van het
signalisation doit être placée à l’endroit où cette déviation débute. werk, moet de signalisatie geplaatst worden op de plaats waar deze
omlegging aanvangt.
1.8. Sauf dans des cas exceptionnels, les signaux C43 ne peuvent 1.8. Behoudens in uitzonderlijke gevallen mogen de verkeersborden
indiquer des limitations de vitesse autres que celles prévues par le C43 geen andere snelheidsbeperkingen aanduiden dan die welke door
présent arrêté. dit besluit voorzien zijn.
1.9. En principe, la signalisation à distance n’est placée que sur la voie 1.9. In beginsel wordt de signalisatie op afstand slechts aangebracht
publique où les travaux sont effectués. op de openbare weg waar het werk uitgevoerd wordt.
Elle peut également être placée sur d’autres voies publiques quand la Wanneer de plaatsgesteldheid het rechtvaardigt, mag zij eveneens op
disposition des lieux le justifie. andere openbare wegen aangebracht worden.
```

### gazette-1999-05-21-works-signalling-annexes p-2370dc931f62dac1d304ba39 (cited by lk-040b1ce8-db4f-4955-843c-7c4904c349ce)

```text
1.10. Il peut être fait usage de dispositifs montés ou non sur véhicules 1.10. Inrichtingen bestemd om botsingen te absorberen, al dan niet op
et destinés à absorber les chocs. een voertuig bevestigd, mogen gebruikt worden.
1.11. Lorsque, sur une voie publique, différentes limitations de vitesse 1.11. Wanneer op een openbare weg verschillende snelheidsbeperkin-
sont instaurées, la vitesse maximale autorisée la plus élevée est prise en gen opgelegd zijn, wordt met de maximum hoogste toegelaten snelheid
compte pour fixer la catégorie du chantier. rekening gehouden om de categorie van het werk vast te stellen.
Les chantiers sont classés en six catégories De werken worden in zes categorieën gerangschikt.
Appartiennent : Behoren :
- à la 1ère catégorie, les chantiers établis sur autoroutes et sur les - tot de 1e categorie, de werken ingeplant op autosnelwegen en op
voies publiques où la vitesse maximale autorisée est supérieure à openbare wegen waar de maximum toegelaten snelheid hoger is dan
90 km/h; 90 km/h;
- à la 2ème catégorie, les chantiers établis sur les voies publiques où - tot de 2e categorie, de werken ingeplant op openbare wegen waar
la vitesse maximale autorisée est supérieure à 50 km/h, et inférieure ou de maximum toegelaten snelheid hoger is dan 50 km/h en lager dan of
égale à 90 km/h; gelijk aan 90 km/h;
- à la 3ème catégorie, les chantiers établis sur les voies publiques où - tot de 3e categorie, de werken ingeplant op openbare wegen waar
la vitesse maximale autorisée est inférieure ou égale à 50 km/h; de maximum toegelaten snelheid lager is dan of gelijk aan 50 km/h;
- à la 4ème catégorie, les chantiers établis en dehors de la chaussée, - tot de 4e categorie, de werken die ingeplant zijn buiten de rijbaan
mais qui représentent un danger pour les piétons, les cyclistes et les maar die een gevaar betekenen voor de voetgangers, de fietsers en de
conducteurs de cyclomoteurs à deux roues; bestuurders van tweewielige bromfietsen;
- à la 5ème catégorie, les chantiers exécutés entre le lever et la tombée - tot de 5e categorie, de werken die uitgevoerd worden tussen het
du jour et lorsqu’il est possible de voir distinctement jusqu’à une aanbreken van de dag en het vallen van de avond en wanneer het
```

### gazette-1999-05-21-works-signalling-annexes p-110b1d121225e73ac5693b8f (context by lk-040b1ce8-db4f-4955-843c-7c4904c349ce, lk-38edc5f9-dccd-4ba4-bde9-a92cd3c63e7a)

```text
distance d’environ 200 m; mogelijk is duidelijk te zien tot op een afstand van ongeveer 200 m;
- à la 6ème catégorie, les chantiers mobiles qui gênent momentané- - tot de 6e categorie, de mobiele werken die vanwege hun relatief lage
ment la circulation à cause de leur vitesse de déplacement faible ou verplaatsingssnelheid of vanwege hun veelvuldig stilstaan voor het
d’arrêts fréquents, dus à l’exécution de travaux. uitvoeren van werken slechts kortstondig het verkeer hinderen.
17810 MONITEUR BELGE — 21.05.1999 — BELGISCH STAATSBLAD
```

### gazette-1999-05-21-works-signalling-annexes p-1890f7854f91c6503fef282d (cited by lk-38edc5f9-dccd-4ba4-bde9-a92cd3c63e7a)

```text
Art. 2. Chantiers de 1ère catégorie. Art. 2. Werken van 1e categorie.
2.1. Chantiers gênant fortement la circulation. 2.1. Werken die het verkeer sterk hinderen.
Il s’agit de chantiers, qui à un endroit quelconque, ont une largeur Het betreft werken die op welke plaats ook, zo breed zijn dat ten
telle qu’au moins une bande, ou la largeur d’une bande de circulation minste één rijstrook of de breedte van één rijstrook onttrokken wordt
est soustraite au trafic sur la chaussée. aan het verkeer op de rijbaan.
2.1.1. Sur les autoroutes. 2.1.1. Op de autosnelwegen.
2.1.1.1° Signalisation à distance : 2.1.1.1° Signalisatie op afstand :
a) Les distances mentionnées ci-après sont approximatives et mesu- a) De hierna vermelde afstanden zijn benaderend en worden gemeten
rées à partir du signal A31; elles peuvent être adaptées à la disposition vanaf het verkeersbord A31; zij mogen aangepast worden aan de
des lieux. plaatsgesteldheid.
b) Le signal A31 est placé à 150 m au moins du chantier. Si la b) Het verkeersbord A31 wordt geplaatst op ten minste 150 m van het
disposition des lieux le permet, un guidage est aménagé à partir de ce werk. Indien de plaatsgesteldheid het toelaat, wordt een geleiding
signal. vanaf dit verkeersbord uitgezet.
Si le signal A31 est placé à un endroit plus éloigné, la distance Indien het verkeersbord A31 geplaatst wordt op een plaats die verder
approximative à laquelle le chantier est établi, doit être mentionnée sur af ligt, moet de afstand waarop het werk opgesteld is, bij benadering
un panneau additionnel du type I de l’annexe 1 au présent arrêté. vermeld worden op een onderbord van het type I van bijlage 1 bij dit
besluit.
Dans ce cas, le guidage commence également à cet endroit. In dit geval begint de geleiding eveneens op deze plaats.
Le guidage est réalisé par les dispositifs du type I de l’annexe 2 au De geleiding wordt aangebracht door de middelen van type I van
présent arrêté. bijlage 2 bij dit besluit.
```

### gazette-1999-05-21-works-signalling-annexes p-de5c16a312d907ecb21857f5 (cited by lk-38edc5f9-dccd-4ba4-bde9-a92cd3c63e7a)

```text
Ces balises sont distantes entre elles de 5 m au maximum. Deze bakens zijn ten hoogste 5 m van elkaar verwijderd.
Deux signaux D1 au moins, espacés d’environ 50 m et dont la flèche Er worden ten minste twee verkeersborden D1, waarvan de pijl
est inclinée vers le sol sous un angle d’environ 45°, sont placés onder een hoek van ongeveer 45° naar beneden gericht is, geplaatst
au-dessus des balises. boven de bakens, op ongeveer 50 m van elkaar.
Alternativement au moins une balise sur deux est pourvue d’un Afwisselend wordt minstens één baken op twee voorzien van een
éclairage réalisé au moyen de lampes de couleur blanche ou jaunâtre. verlichting met witte of geelachtige lampen.
Le dispositif du type I de l’annexe 3 au présent arrêté peut être placé. De inrichting van type I van bijlage 3 bij dit besluit mag worden
Dans ce cas, les signaux A31 et D1 sont incorporés dans ce dispositif. geplaatst. In dit geval, worden de verkeersborden A31 en D1 opgeno-
men in de inrichting.
c) Les signaux du modèle F79 à F85 sont placés à 1.500 m et répétés c) De verkeersborden van het model F79 tot F85 worden geplaatst op
à 1.000 m et 250 m. 1.500 m en herhaald op 1.000 m en op 250 m.
Sur le premier signal, un feu jaune-orange clignotant est installé. Op het eerste verkeersbord wordt een oranjegeel knipperlicht
aangebracht.
d) Un signal C43 limitant la vitesse à 90 km/h est placé à 1.100 m; il d) Een verkeersbord C43 dat de snelheid beperkt tot 90 km/h wordt
est annoncé à 300 m par un signal identique complété par un panneau geplaatst op 1.100 m; het wordt op 300 m aangekondigd door een
additionnel du type I de l’annexe 1 au présent arrêté. identiek verkeersbord, aangevuld met een onderbord van het type I
van bijlage 1 bij dit besluit.
Un signal C43 limitant la vitesse à 70 km/h est placé à 500 m, et Een verkeersbord C43 dat de snelheid beperkt tot 70 km/h wordt
répété à 150 m. geplaatst op 500 m en herhaald op 150 m.
Toutefois, si la disposition des lieux l’exige, un signal C43 limitant la Indien de plaatsgesteldheid het vereist, wordt op 150 m evenwel een
```

### gazette-1999-05-21-works-signalling-annexes p-287071603d125224bb44fc8b (cited by lk-38edc5f9-dccd-4ba4-bde9-a92cd3c63e7a)

```text
a) Lorsque sur les bandes de circulation ou la partie de la chaussée a) Indien op de rijstroken of het gedeelte van de rijbaan alle verkeer
toute circulation est interdite, le dispositif du type II de l’annexe 3 au verboden is, wordt de inrichting van type II van bijlage 3 bij dit besluit
présent arrêté est placé. geplaatst.
Le signal routier A31 n’est pas apposé sur le dispositif. Het verkeersbord A31 wordt niet op de inrichting aangebracht.
Le dispositif est placé sur chaque bande de circulation qui est fermée Deze inrichting wordt geplaatst op elke rijstrook die voor het verkeer
à la circulation. wordt afgesloten.
b) Lorsque sur la partie de la chaussée qui est fermée à la circulation, b) Indien op het gedeelte van de rijbaan dat voor het verkeer gesloten
la circulation locale est autorisée, un dispositif de l’annexe 4 au présent wordt het plaatselijk verkeer wordt toegelaten, wordt een inrichting
arrêté est placé. van bijlage 4 bij dit besluit geplaatst.
Au-dessus de la barrière, en son milieu, un signal C3 est apposé, Boven het hek wordt in het midden een verkeersbord C3 aange-
complété par un panneau additionnel « EXCEPTE CIRCULATION bracht, aangevuld met een onderbord « UITGEZONDERD PLAATSE-
LOCALE » du type II de l’annexe 1 au présent arrêté; le bord inférieur LIJK VERKEER » van het type II van bijlage 1 bij dit besluit; de
de ce signal se trouve au moins à 1,50 m du sol. onderrand van dit verkeersbord bevindt zich op ten minste 1,50 m
boven de grond.
Un feu jaune-orange clignotant est placé au-dessus de ce signal. Een oranjegeel knipperlicht wordt boven dit verkeersbord geplaatst.
2.1.2.3° Signalisation latérale : 2.1.2.3° Zijdelingse signalisatie :
La signalisation prévue à l’article 2.1.1. 3° pour les autoroutes est De signalisatie voorzien voor de autosnelwegen bij artikel 2.1.1. 3° is
applicable. van toepassing.
2.1.2.4° Signalisation de fin de chantier : 2.1.2.4° Signalisatie van het einde van het werk :
La signalisation prévue à l’article 2.1.1. 4° pour les autoroutes est De signalisatie voorzien voor de autosnelwegen bij artikel 2.1.1. 4° is
```

### gazette-1999-05-21-works-signalling-annexes p-25112819795af3ee67e15fb5 (context by lk-38edc5f9-dccd-4ba4-bde9-a92cd3c63e7a)

```text
applicable. van toepassing.
2.2. Chantiers gênant peu la circulation. 2.2. Werken die het verkeer weinig hinderen.
Il s’agit de chantiers qui à un endroit quelconque ont une largeur telle Het betreft de werken die op welke plaats ook, zo breed zijn dat
que moins d’une bande ou moins de la largeur d’une bande de minder dan een rijstrook of minder dan de breedte van een rijstrook
circulation est soustraite au trafic sur la chaussée, ainsi que ceux qui onttrokken wordt aan het verkeer op de rijbaan, alsook deze die
sont établis en dehors de la chaussée mais qui influencent la circulation ingeplant zijn buiten de rijbaan maar die het verkeer op die rijbaan
sur celle-ci. beı̈nvloeden.
2.2.1. Sur les autoroutes. 2.2.1. Op de autosnelwegen.
2.2.1.1° Signalisation à distance : 2.2.1.1° Signalisatie op afstand :
A. L’aménagement du chantier entraı̂ne un rétrécissement de la A. De inrichting van het werk brengt een rijbaanversmalling mee.
chaussée.
a) Les distances mentionnées ci-après sont approximatives et a) De hierna vermelde afstanden zijn benaderend en worden gemeten
mesurées à partir du signal A31; elles peuvent être adaptées à la vanaf het verkeersbord A31; zij mogen aangepast worden aan de
disposition des lieux. plaatsgesteldheid.
b) Le signal A31 est placé à 150 m au moins du chantier. Si la b) Het verkeersbord A31 wordt geplaatst op ten minste 150 m van het
disposition des lieux le permet, un guidage est aménagé à partir de ce werk. Indien de plaatsgesteldheid het toelaat, wordt te beginnen vanaf
signal. dit verkeersbord, een geleiding uitgezet.
17812 MONITEUR BELGE — 21.05.1999 — BELGISCH STAATSBLAD
Si le signal A31 est placé à un endroit plus éloigné, la distance Indien het verkeersbord A31 geplaatst wordt op een plaats die verder
approximative à laquelle le chantier est établi est mentionnée sur un af ligt, wordt de afstand waarop het werk ingeplant is, bij benadering
```

### gazette-1999-05-21-works-signalling-annexes p-fee49b85d050e6f92a2c3c96 (cited by lk-38edc5f9-dccd-4ba4-bde9-a92cd3c63e7a)

```text
panneau additionnel du type I de l’annexe 1 au présent arrêté. Dans ce vermeld op een onderbord van het type I van bijlage 1 bij dit besluit. In
cas, le guidage commence également à cet endroit. dit geval begint de geleiding eveneens op deze plaats.
Le guidage est réalisé au moyen des dispositifs du type I de De geleiding wordt aangebracht door de middelen van type I van
l’annexe 2 au présent arrêté. bijlage 2 bij dit besluit.
Ces balises sont espacées de 5 m au maximum. Alternativement, au Deze bakens zijn ten hoogste 5 m van elkaar verwijderd. Afwisselend
moins une balise sur deux est pourvue d’un éclairage réalisé au moyen wordt minstens één baken op twee voorzien van een verlichting met
de lampes de couleur blanche ou jaunâtre. witte of geelachtige lampen.
c) Un signal C43 limitant la vitesse à 90 km/h est placé à 400 m; il est c) Een verkeersbord C43 dat de snelheid beperkt tot 90 km/h wordt
annoncé à 300 m par un signal identique complété par un panneau geplaatst op 400 m; het wordt op 300 m aangekondigd door een
additionnel du type I de l’annexe 1 au présent arrêté. identiek verkeersbord, aangevuld met een onderbord van het type I
van bijlage 1 bij dit besluit.
Le signal limitant la vitesse à 90 km/h est répété à 150 m. Toutefois, Het verkeersbord dat de snelheid tot 90 km/h beperkt, wordt
si la disposition des lieux l’exige, un signal C43 limitant la vitesse à herhaald op 150 m. Indien de plaatsgesteldheid het vereist, wordt op
70 km/h sera placé à 150 m. 150 m evenwel een verkeersbord C43 geplaatst dat de snelheid beperkt
tot 70 km/h.
d) Un signal A7 est placé à 150 m, au même endroit que le signal C43 d) Een verkeersbord A7 wordt geplaatst op 150 m, op dezelfde plaats
précité. als voormeld verkeersbord C43.
Le signal A7 est annoncé à 1.000 m par un signal identique complété Het verkeersbord A7 wordt op 1.000 m aangekondigd door een
par un panneau additionnel du type I de l’annexe 1 au présent arrêté. identiek verkeersbord, aangevuld met een onderbord van het type I
van bijlage 1 bij dit besluit.
```

### gazette-1999-05-21-works-signalling-annexes p-145f3aa091593e9553ce16a2 (cited by lk-38edc5f9-dccd-4ba4-bde9-a92cd3c63e7a)

```text
e) Le dispositif du type I de l’annexe 3 au présent arrêté peut être e) De inrichting van type I van bijlage 3 bij dit besluit mag worden
placé. Dans ce cas, les signaux A7 et C43 sont incorporés dans ce geplaatst. In dit geval, worden de verkeersborden A7 en C43 opgeno-
dispositif. men in de inrichting.
B. L’aménagement du chantier n’entraı̂ne pas un rétrécissement de la B. De inrichting van het werk brengt geen rijbaanversmalling mee.
chaussée.
Le signal A31 est placé à 300 m environ du début du chantier et Het verkeersbord A31 wordt geplaatst op ongeveer 300m van het
complété par un panneau additionnel du type I de l’annexe 1 au présent begin van het werk en aangevuld met een onderbord van het type I van
arrêté. bijlage 1 bij dit besluit.
2.2.1.2° Signalisation sur place au début du chantier : 2.2.1.2° Signalisatie ter plaatse aan het begin van het werk :
a) Si la disposition des lieux ne permet pas d’aménager le guidage a) Indien de plaatsgesteldheid niet toelaat de geleiding voorzien bij
prévu à l’article 2.2. 1° A. b) du présent arrêté et qu’il y ait ou non un artikel 2.2.1. 1° A. b) van dit besluit uit te zetten, ongeacht of er een
rétrécissement de la chaussée, un dispositif de l’annexe 4 au présent rijbaanversmalling is of niet, wordt aan het begin van het werk een
arrêté est placé au début du chantier. inrichting van bijlage 4 bij dit besluit geplaatst.
b) Si une partie du chantier au moins est aménagée sur la chaussée, b) Indien minstens een gedeelte van het werk op de rijbaan ligt,
un signal D1 dont la flèche est inclinée à environ 45° vers le sol est placé wordt een verkeersbord D1 waarvan de pijl onder een hoek van
au-dessus de la barière; son bord inférieur se trouve au moins à 1,50 m ongeveer 45° naar beneden gericht is, geplaatst boven het hek; de
du sol. Un feu jaune-orange clignotant est placé au-dessus de ce signal. onderrand van het verkeersbord bevindt zich op ten minste 1,50 m
boven de grond. Een oranjegeel knipperlicht wordt boven dit verkeers-
bord geplaatst.
Sur toute la largeur de la barrière, des feux jaune-orange clignotants Over de ganse breedte van het hek worden oranjegele knipperlichten
```

### gazette-1999-05-21-works-signalling-annexes p-f753677747a271babdc0b4ce (cited by lk-38edc5f9-dccd-4ba4-bde9-a92cd3c63e7a)

```text
sont fixés à une distance maximale de 1,00 m l’un de l’autre. Le nombre vastgemaakt met een tussenafstand van ten hoogste 1,00 m. Het aantal
de feux ne peut être inférieur à trois. lichten mag niet kleiner zijn dan drie.
c) Le dispositif visé sous a) peut être remplacé ou complété par le c) De inrichting bedoeld onder a) mag worden vervangen door of
dispositif du type I de l’annexe 3 au présent arrêté. aangevuld met de inrichting van type I van bijlage 3 bij dit besluit.
2.2.1.3° Signalisation latérale : 2.2.1.3° Zijdelingse signalisatie :
Le balisage latéral est réalisé au moyen des dispositifs du type II de De zijdelingse afbakening wordt aangebracht door een van de
l’annexe 2 au présent arrêté. middelen van type II van bijlage 2 bij dit besluit.
Ces dispositifs de balisage sont espacés au maximum de 30 m; ils Deze afbakeningsmiddelen zijn ten hoogste 30 m van elkaar
sont pourvus d’un éclairage réalisé au moyen de lampes de couleur verwijderd; zij zijn voorzien van een verlichting met witte of geelach-
blanche ou jaunâtre. tige lampen.
2.2.1.4° Signalisation de fin de chantier : 2.2.1.4° Signalisatie van het einde van het werk :
a) Le signal F47 et les signaux de fin d’interdiction sont placés à 50 m a) Het verkeersbord F47 en de verkeersborden die het einde van een
environ au-delà de la fin du chantier ou après le dernier dispositif de verbod aanduiden, worden geplaatst op ongeveer 50 m voorbij het
balisage. einde van het werk of voorbij het laatste afbakeningsmiddel.
b) L’entrepreneur place à 150 m environ au-delà de la fin du chantier, b) Ongeveer 150 m voorbij het werk plaatst de aannemer een bord
un panneau indiquant en jaune sur fond noir le nom du responsable de waarop in het geel, op een zwarte achtergrond, de naam staat van de
la signalisation et son numéro de téléphone. verantwoordelijke voor de signalisatie en diens telefoonnummer.
La hauteur des lettres et des chiffres apposés sur ce panneau est d’au De letters en cijfers op dit bord hebben een hoogte van ten minste
moins 0,15 m. 0,15 m.
2.2.2. Sur les autres voies publiques. 2.2.2. Op de andere openbare wegen.
```

### gazette-1999-05-21-works-signalling-annexes p-0746902fc970ffdc8eb241b3 (context by lk-38edc5f9-dccd-4ba4-bde9-a92cd3c63e7a)

```text
2.2.2.1° Signalisation à distance : 2.2.2.1° Signalisatie op afstand :
La signalisation prévue à l’article 2.2.1.1° pour les autoroutes est De signalisatie voorzien voor de autosnelwegen bij artikel 2.2.1.1° is
applicable. van toepassing.
Toutefois : Evenwel :
a) Le signal C43 limitant la vitesse à 90 km/h est placé à 350 m; il est a) Het verkeersbord C43 dat de snelheid beperkt tot 90 km/h wordt
annoncé à 200 m par un signal identique complété par un panneau geplaatst op 350 m; het wordt op 200 m aangekondigd door een
additionnel du type I de l’annexe 1 au présent arrêté. identiek verkeersbord, aangevuld met een onderbord van het type I
van bijlage 1 bij dit besluit.
MONITEUR BELGE — 21.05.1999 — BELGISCH STAATSBLAD 17813
b) Le signal A7 est annoncé à 700 m par un signal identique complété b) Het verkeersbord A7 wordt aangekondigd op 700 m door een
par un panneau additionnel du type I de l’annexe 1 au présent arrêté. identiek verkeersbord aangevuld met een onderbord van het type I van
bijlage 1 bij dit besluit.
c) Le dispositif du type I de l’annexe 3 au présent arrêté peut être c) De inrichting van type I van bijlage 3 bij dit besluit mag worden
placé. Dans ce cas, les signaux C43 et A7 placés à 150 m du chantier et geplaatst. In dit geval, worden de verkeersborden C43 en A7 geplaatst
les signaux A31 et D1 sont incorporés dans le dispositif. op 150 m voor het werk en de verkeersborden A31 en D1 opgenomen
in de inrichting.
2.2.2.2° Signalisation sur place au début du chantier : 2.2.2.2° Signalisatie ter plaatse aan het begin van het werk :
La signalisation prévue à l’article 2.2.1. 2° pour les autoroutes est De signalisatie voorzien voor de autosnelwegen bij artikel 2.2.1. 2° is
applicable. van toepassing.
2.2.2.3° Signalisation latérale : 2.2.2.3° Zijdelingse signalisatie :
```

### gazette-1999-05-21-works-signalling-annexes p-b5f38303d781b1e33c4870de (cited by lk-38edc5f9-dccd-4ba4-bde9-a92cd3c63e7a)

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

### gazette-1999-05-21-works-signalling-annexes p-799b0716c296a5594799a738 (context by lk-38edc5f9-dccd-4ba4-bde9-a92cd3c63e7a)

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

### gazette-1999-05-21-works-signalling-annexes p-0641c17db5982d14f57acc9b (context by lk-48ffbf0a-dade-4701-b3bd-83d016a97a3f, lk-4a088aa2-8167-448e-a87e-8b8eeba144f8)

```text
artikel 60.2.;
Vu l’association des gouvernements de région à l’élaboration du Gelet op de omstandigheid dat de gewestregeringen bij het ontwer-
présent arrêté; pen van dit besluit betrokken zijn;
Vu les lois sur le Conseil d’Etat, coordonnées le 12 janvier 1973, Gelet op de wetten op de Raad van State, gecoördineerd op
notamment l’article 3, § 1er, remplacé par la loi du 4 juillet 1989 et 12 januari 1973, inzonderheid op artikel 3, §1, vervangen bij de wet van
modifié par la loi du 4 août 1996; 4 juli 1989 en gewijzigd bij de wet van 4 augustus 1996;
Vu l’urgence; Gelet op de dringende noodzakelijkheid;
Considérant que le présent arrêté est une des mesures essentielles Overwegende dat dit besluit één van de essentiële maatregelen is
arrêtées par le Ministre des Transports et le Secrétaire d’Etat à la waartoe de Minister van Vervoer en de Staatssecretaris voor Veiligheid
Sécurité dans le cadre du programme d’urgence visant à accroı̂tre la hebben besloten in het kader van het urgentieprogramma om de
sécurité du transport par route; que de nombreux accidents, dont veiligheid van het wegvervoer te verhogen; dat heel wat ongevallen,
certains graves et mortels, sont survenus à hauteur de chantiers sur la waarvan sommige ernstig en met dodelijke afloop, gebeurd zijn ter
voie publique et qu’il convient de renforcer la signalisation minimale hoogte van werken op de openbare weg en dat het bijgevolg
desdits chantiers; qu’il convient en outre de mieux prendre en compte noodzakelijk is de minimale signalisatie van deze werken te verbeteren;
la sécurité des usagers faibles; que ces mesures doivent être prises sans dat bovendien beter rekening moet gehouden worden met de veilig-
délai, heid van de zwakke weggebruikers; dat deze maatregelen zonder
verwijl moeten uitgevaardigd worden,
Arrêtent : Besluiten :
CHAPITRE Ier. — Signalisation des chantiers HOOFDSTUK I. — Signaleren van werken
```

### gazette-1999-05-21-works-signalling-annexes p-70e757faf10642c9b880ccfb (cited by lk-48ffbf0a-dade-4701-b3bd-83d016a97a3f)

```text
Article 1er. Dispositions générales. Artikel 1. Algemene bepalingen.
1.1. La signalisation des chantiers doit être assurée avec le plus grand 1.1. De signalisatie van de werken moet aangebracht worden met de
soin et maintenue, pendant toute la durée des travaux dans un état de meeste zorg en moet tijdens de volledige duur van de werken zuiver en
propreté tel qu’elle reste identifiable par les usagers. instandgehouden worden zodanig dat zij voor de weggebruikers
identificeerbaar blijft.
1.2.1. En vue de garantir la sécurité de la circulation, l’autorisation 1.2.1. Ter verzekering van de veiligheid van het verkeer mag de
prévue à l’article 78.1.1. du règlement général sur la police de la toelating, voorzien in artikel 78.1.1. van het algemeen reglement op de
circulation routière peut, outre les mesures imposées par le présent politie van het wegverkeer, naast de door dit besluit opgelegde
arrêté, prévoir une signalisation routière complémentaire. maatregelen, aanvullende verkeerstekens voorzien.
L’autorisation doit se trouver sur le chantier, et doit être présentée à De toelating moet zich op het werk bevinden en vertoond worden op
toute réquisition de l’autorité compétente. elk verzoek van de bevoegde overheid.
1.2.2. Les travaux ne peuvent commencer que si la signalisation a été 1.2.2. Het werk mag slechts beginnen wanneer de signalisatie
placée. aangebracht is.
MONITEUR BELGE — 21.05.1999 — BELGISCH STAATSBLAD 17809
1.3.1. Tous les signaux routiers doivent être soit du type rétro- 1.3.1. Al de verkeersborden moeten van het retroflecterend type of
réfléchissant soit du type à éclairage propre. van het type met eigen verlichting zijn.
Les bandes alternées de couleur rouge et blanche, prévues aux De afwisselende witte en rode strepen bedoeld in de artikelen 7.1.1°
articles 7.1.1° et 8.1. et aux annexes au présent arrêté, sont munies de en 8.1. en in de bijlagen bij dit besluit, moeten retroflecterend zijn.
produits rétro-réfléchissants.
1.3.2. Les dispositions relatives aux dimensions et au placement des 1.3.2. De bepalingen betreffende de afmetingen en de plaatsing van
```

### gazette-1999-05-21-works-signalling-annexes p-7078c24e26ff3a89f14faaf2 (context by lk-4a088aa2-8167-448e-a87e-8b8eeba144f8)

```text
la police de la circulation routière, modifié par les arrêtés royaux des algemeen reglement op de politie van het wegverkeer, gewijzigd bij de
27 avril 1976, 23 juin 1978, 8 juin 1979, 14 décembre 1979, 15 avril 1980, koninklijk besluiten van 27 april 1976, 23 juni 1978, 8 juni 1979,
25 novembre 1980, 11 mai 1982, 8 avril 1983, 21 décembre 1983, 14 december 1979, 15 april 1980, 25 november 1980, 11 mei 1982,
1er juin 1984, 18 octobre 1984, 25 mars 1987, 17 septembre 1988, 8 april 1983, 21 december 1983, 1 juni 1984, 18 oktober 1984,
22 mai 1989, 20 juillet 1990, 28 janvier 1991, 1er février 1991, 25 maart 1987, 17 september 1988, 22 mei 1989, 20 juli 1990,
18 mars 1991, 18 septembre 1991, 14 mars 1996, 29 mai 1996, 28 januari 1991, 1 februari 1991, 18 maart 1991, 18 september 1991,
11 mars 1997, 16 juillet 1997, 23 mars 1998 et 9 octobre 1998; 14 maart 1996, 29 mei 1996, 11 maart 1997, 16 juli 1997, 23 maart 1998 en
9 oktober 1998;
Vu l’association des gouvernements de région à l’élaboration du Gelet op de omstandigheid dat de gewestregeringen bij het ontwer-
présent arrêté; pen van dit besluit betrokken zijn;
Vu les lois sur le Conseil d’Etat, coordonnées le 12 janvier 1973, Gelet op de wetten op de Raad van State, gecoördineerd op
notamment l’article 3, § 1er, remplacé par la loi du 4 juillet 1989 et 12 januari 1973, inzonderheid op artikel 3, §1, vervangen bij de wet van
modifié par la loi du 4 août 1996; 4 juli 1989 en gewijzigd bij de wet van 4 augustus 1996;
Vu l’urgence; Gelet op de dringende noodzakelijkheid;
Considérant que les mesures prévues dans le présent arrêté modifi- Overwegende dat de maatregelen die in dit besluit tot wijziging van
catif de l’arrêté royal doivent être prises sans délai pour compléter le lot het koninklijk besluit zijn voorzien, onverwijld moeten genomen
de mesures arrêtées au courant de l’année 1998 concernant le caractère worden om, inzonderheid voor groepen voetgangers van bejaarden en
attractif et le fait de rendre plus sûre la circulation des usagers faibles, gehandicapten, het pakket maatregelen dat in de loop van 1998 werd
en particulier des groupes de piétons, de personnes handicapées et de uitgevaardigd om het verkeer van zwakke weggebruikers aantrekke-
personnes âgées; que ces catégories d’usagers de la route sont lijker en veiliger te maken, te vervolledigen; dat deze categorieën van
```

### gazette-1999-05-21-works-signalling-annexes p-d8875a5526389ddeb131e82c (cited by lk-4a088aa2-8167-448e-a87e-8b8eeba144f8)

```text
particulièrement vulnérables dans la circulation; que de récentes weggebruikers bijzonder kwetsbaar zijn in het verkeer; dat uit de laatst
statistiques en matière d’accidents, il ressort que les personnes âgées gekende ongevallenstatistieken blijkt dat bejaarden 50 % van alle
représentent 50 % de la totalité des victimes tuées en tant que piétons; dodelijke slachtoffers van voetgangers uitmaken; dat in het bijzonder,
qu’en particulier, lorsque ces catégories se rendent en groupe sur la voie wanneer deze categorieën zich als groep op de openbare weg begeven,
publique, elles doivent également pouvoir bénéficier de l’accompagne- zij evenzeer moeten kunnen genieten van de begeleiding door gemach-
ment de surveillants habilités comme c’est le cas pour les autres tigde opzichters zoals dit het geval is voor andere groepen met name
groupes, notamment les enfants et les écoliers, que ces personnes voor kinderen en scholieren, dat deze personen onmiddellijk zouden
devraient pouvoir faire appel immédiatement à la possibilité d’accom- moeten kunnen een beroep doen op de mogelijkheid van begeleiding
pagnement de surveillants habilités, que ceci doit se faire sans délai et door gemachtigde opzichters, dat dit onverwijld moet kunnen gebeu-
entrer en vigueur avant l’été encore de telle sorte que ces groupes, qui ren en nog voor deze zomer van kracht moet zijn, zodat deze groepen,
au demeurant utilisent souvent la voie publique durant cette période, die precies in deze periode veel van de openbare weg gebruik maken,
puissent bénéficier immédiatement des mesures de protection; que, onmiddellijk van de beschermings- maatregel kunnen genieten; dat
sans délais l’on doit également garantir une plus grande sécurité du tevens onmiddellijk een grotere veiligheid moet gegarandeerd worden
personnel lors de travaux sur la voie publique en donnant la possibilité aan het personeel bij werken op de openbare weg door aan de
aux surveillants des travaux ressortissants tant des autorités publiques werfopzichters, zowel van de openbare overheid als van de privé
que d’entreprises privées de prendre les mesures de sécurité adéquates; ondernemingen, de bevoegdheid te geven om gepaste veiligheidsmaat-
que ce personnel, en raison de leur tâche spécifique sur la voie publique regelen te nemen; dat dit personeel, door hun bijzondere taak op de
est soumis à de très gros risques ayant déjà eus pour conséquence openbare weg, onderhevig is aan zeer grote risico’s, die al tot menige
maints accidents graves; que ces risques sont injustifiés; que, par zware ongevallen aanleiding hebben gegeven; dat deze risico’s onver-
conséquent, ce personnel doit être sans délai mieux protégé par les antwoord zijn; dat dit personeel bijgevolg door de werfopzichters
```

### gazette-1999-05-21-works-signalling-annexes p-51fd0ba4617bd5628b303c0a (cited by lk-4a088aa2-8167-448e-a87e-8b8eeba144f8)

```text
surveillants de chantier; que, dès lors, il s’indique que le présent arrêté onverwijld beter beschermd moeten worden; dat het bijgevolg verant-
entre en vigueur d’urgence; woord is dat onderhavig besluit dringend van kracht wordt;
Sur la proposition de Notre Ministre de l’Intérieur et Notre Secrétaire Op de voordracht van Onze Minister van Binnenlandse Zaken en
d’Etat à la Sécurité, Onze Staatssecretaris voor Veiligheid,
Nous avons arrêté et arrêtons : Hebben Wij besloten en besluiten Wij :
```

### gazette-1999-05-21-works-signalling-annexes p-38cdee08379e3c52bce4be27 (context by lk-4a088aa2-8167-448e-a87e-8b8eeba144f8)

```text
Article 1er. A l’article 40bis inséré par l’arrêté royal du 25 mars 1987 Artikel 1. In artikel 40bis ingevoegd bij het koninklijk besluit van
dans l’arrêté royal du 1er décembre 1975 portant règlement général sur 25 maart 1987 in het koninklijk besluit van 1 december 1975 houdende
la police de la circulation routière, sont apportées les modifications algemeen reglement op de politie van het wegverkeer, worden de
suivantes : volgende wijzigingen aangebracht :
1° L’intitulé de l’article est remplacé par l’intitulé suivant : « Arti- 1° Het opschrift van het artikel wordt vervangen als volgt :
cle 40bis. — Comportement à l’égard des groupes d’enfants, d’écoliers, « Artikel 40bis. — Gedrag tegenover groepen kinderen, scholieren,
de personnes handicapées ou âgées. »; personen met een handicap en bejaarden. »;
2° Aux articles 40bis 1 et 40bis 2, les mots « ou d’écoliers » sont 2° In de artikelen 40bis 1 en 40bis 2, worden de woorden « of
remplacés par les mots « , d’écoliers, de personnes handicapées ou scholieren » vervangen door de woorden « , scholieren, personen met
âgées. ». een handicap of bejaarden. ».
```

### gazette-1999-05-21-works-signalling-annexes p-206e693efaac58e58cf22b61 (cited by lk-4a088aa2-8167-448e-a87e-8b8eeba144f8)

```text
Art. 2. A l’article 41 du même arrêté, modifié par les arrêtés royaux Art. 2. In artikel 41 van hetzelfde besluit, gewijzigd bij de konink-
des 25 mars 1987 et 20 juillet 1990, sont apportées les modifications lijke besluiten van 25 maart 1987 en 20 juli 1990, worden de volgende
suivantes : wijzigingen aangebracht :
1° Dans l’intitulé de l’article 41 les mots « et des groupes de 1° In het opschrift van artikel 41 worden de woorden « en groepen
cavaliers » sont remplacés par les mots « , des groupes de cavaliers et ruiters » vervangen door de woorden « , groepen ruiters en werfop-
du personnel des chantiers établis sur la voie publique. »; zichters op de openbare weg. »;
2° L’article 41.3.1. est complété comme suit : 2° Het artikel 41.3.1. wordt aangevuld als volgt :
« d) du personnel des chantiers établis sur la voie publique, par les « d) van het personeel van de werken op de openbare weg door de
surveillants de chantiers. »; werfopzichters. »;
MONITEUR BELGE — 21.05.1999 — BELGISCH STAATSBLAD 17805
3° A l’article 41.3.2. les mots « et chefs de groupes » sont remplacés 3° In artikel 41.3.2. worden de woorden « en groepsleiders » vervan-
par les mots « , chefs de groupes et surveillants de chantiers. ». gen door de woorden « , groepsleiders en werfopzichters. ».
```

### gazette-1999-05-21-works-signalling-annexes p-d091fbc5ecbbbad776e35a8a (context by lk-4a088aa2-8167-448e-a87e-8b8eeba144f8)

```text
Art. 3. Le deuxième alinéa de l’article 59.13 du même arrêté, modifié Art. 3. Het tweede lid van artikel 59.13 van hetzelfde besluit
par l’arrêté royal du 9 octobre 1998, est remplacé par l’alinéa suivant : gewijzigd door het koninklijk besluit van 9 oktober 1998, wordt
vervangen door het volgend lid :
« En outre, dans les mêmes cas, les conducteurs de ces véhicules ne « In die gevallen moeten de bestuurders van deze voertuigen
sont pas tenus d’observer la limitation de vitesse imposée par le evenmin de snelheidsbeperking opgelegd door het verkeersbord C43,
signal C43, le cas échéant à validité zonale conformément à l’arti- in voorkomend geval met zonale geldigheid conform artikel 65.5., in
cle 65.5. ». acht nemen. ».
```

### gazette-1999-05-21-works-signalling-annexes p-3330610e7c3435e8e8bf56fe (context by lk-4a088aa2-8167-448e-a87e-8b8eeba144f8)

```text
c
F. 99 — 1429 [C − 99/14133] N. 99 — 1429 [C − 99/14133]
7 MAI 1999. — Arrêté ministériel modifiant l’arrêté ministériel du 7 MEI 1999. — Ministerieel besluit tot wijziging van het ministerieel
1er décembre 1975 déterminant les caractéristiques de certains besluit van 1 december 1975 tot vaststelling van de kenmerken van
disques, signalisations et plaques, prescrits par le règlement bepaalde schijven, bebakeningen en platen die voorgeschreven
général sur la police de la circulation routière zijn door het algemeen reglement op de politie van het wegverkeer
Le Ministre de l’Intérieur et le Secrétaire d’Etat à la Sécurité, De Minister van Binnenlandse Zaken en de Staatssecretaris
voor Veiligheid,
Vu la loi relative à la police de la circulation routière, coordonnée le Gelet op de wet betreffende de politie over het wegverkeer,
16 mars 1968, notamment l’article 1er, modifié par les lois des gecoördineerd op 16 maart 1968, inzonderheid op artikel 1, gewijzigd
21 juin 1985 et 20 juillet 1991; bij de wetten van 21 juni 1985 en 20 juli 1991;
Vu l’arrêté royal du 1er décembre 1975 portant règlement général sur Gelet op het koninklijk besluit van 1 december 1975, houdende
la police de la circulation routière, notamment l’article 41.3.2., modifié algemeen reglement op de politie van het wegverkeer, inzonderheid op
par les arrêtés royaux des 25 mars 1987 et 7 mai 1999; artikel 41.3.2., gewijzigd bij de koninklijke besluiten van 25 maart 1987
en 7 mei 1999;
Vu l’arrêté ministériel du 1er décembre 1975 déterminant les caracté- Gelet op het ministerieel besluit van 1 december 1975 tot vaststelling
ristiques de certains disques, signalisations et plaques, prescrits par le van de kenmerken van bepaalde schijven, bebakeningen en platen die
règlement général sur la police de la circulation routière, modifié par les voorgeschreven zijn door het algemeen reglement op de politie van het
arrêtés ministériels des 15 avril 1980, 25 mars 1987, 26 novembre 1997 wegverkeer, gewijzigd bij de ministeriële besluiten van 15 april 1980,
et 9 octobre 1998; 25 maart 1987, 26 november 1997 en 9 oktober 1998;
```

### gazette-1999-05-21-works-signalling-annexes p-af27bb28aad58c5b5bf51d65 (cited by lk-4a088aa2-8167-448e-a87e-8b8eeba144f8)

```text
Vu l’association des gouvernements de région à l’élaboration du Gelet op de omstandigheid dat de gewestregeringen bij het ontwer-
présent arrêté; pen van dit besluit betrokken zijn;
Vu les lois sur le Conseil d’Etat, coordonnées le 12 janvier 1973, Gelet op de wetten op de Raad van State, gecoördineerd op
notamment l’article 3, §1er, remplacé par la loi du 4 juillet 1989 et 12 januari 1973, inzonderheid op artikel 3, §1, vervangen bij de wet van
modifié par la loi du 4 août 1996; 4 juli 1989 en gewijzigd bij de wet van 4 augustus 1996;
Vu l’urgence; Gelet op de dringende noodzakelijkheid;
17808 MONITEUR BELGE — 21.05.1999 — BELGISCH STAATSBLAD
Considérant que l’arrêté royal du 7 mai 1999 modifiant l’arrêté royal Overwegende dat het koninklijk besluit van 7 mei 1999 tot wijziging
du 1er décembre 1975 portant règlement général sur la police de la van het koninklijk besluit van 1 december 1975 houdende algemeen
circulation routière habilite les surveillants de chantiers, tant des reglement op de politie van het wegverkeer de werfopzichters, zowel
autorités publiques que d’entreprises privées, à donner des indications van de openbare overheid als van de privé ondernemingen, de
aux usagers, de même qu’à arrêter la circulation au moyen d’un disque; bevoegdheid geeft om aan weggebruikers aanwijzingen te geven
que l’on doit immédiatement fixer quelles sont les caractéristiques de ce alsmede het verkeer stil te leggen met behulp van een schijf; dat
disque afin de prendre les mesures de sécurité nécessaires, onverwijld moet vastgelegd worden welke de karakteristieken van
deze schijf zijn om de nodige veiligheidsmaatregelen te nemen,
Arrêtent : Besluiten :
er
```

### gazette-1999-05-21-works-signalling-annexes p-34ea0f2769bf9db3863bb059 (cited by lk-4a088aa2-8167-448e-a87e-8b8eeba144f8)

```text
Article 1 . Dans l’intitulé de l’article 2 de l’arrêté ministériel du Artikel 1. In het opschrift van artikel 2 van het ministerieel besluit
1er décembre 1975 déterminant les caractéristiques de certains disques, van 1 december 1975 tot vaststelling van de kenmerken van bepaalde
signalisations et plaques, prescrits par le règlement général sur la police schijven, bebakeningen en platen die voorgeschreven zijn door het
de la circulation routière modifié par les arrêtés ministériels des algemeen reglement op de politie van het wegverkeer, gewijzigd bij de
15 avril 1980, 25 mars 1987, 26 novembre 1997 et 9 octobre 1998, les mots ministeriële besluiten van 15 april 1980, 25 maart 1987, 26 novem-
« et les chefs de groupes » sont remplacés par les mots « , les chefs de ber 1997 en 9 oktober 1998, worden de woorden « en de groepsleiders »
groupes et les surveillants de chantiers ». vervangen door de woorden « , de groepsleiders en de werfopzich-
ters ».
```

### gazette-1999-05-21-works-signalling-annexes p-54296e676f09d4a8ced7b778 (cited by lk-4a088aa2-8167-448e-a87e-8b8eeba144f8)

```text
Art. 2. Le présent arrêté entre en vigueur le jour de sa publication au Art. 2. Dit besluit treedt in werking de dag waarop het in het
Moniteur belge. Belgisch Staatsblad wordt bekendgemaakt.
Donné à Bruxelles, le 7 mai 1999. Gegeven te Brussel, 7 mei 1999.
ALBERT ALBERT
Par le Roi : Van Koningswege :
Le Ministre de l’Intérieur, De Minister van Binnenlandse Zaken,
L. VAN DEN BOSSCHE L. VAN DEN BOSSCHE
Le Secrétaire d’Etat à la Sécurité, De Staatssecretaris voor Veiligheid,
J. PEETERS J. PEETERS
c
F. 99 — 1430 [C − 99/14134] N. 99 — 1430 [C − 99/14134]
7 MAI 1999. — Arrêté ministériel relatif à la signalisation 7 MEI 1999. — Ministerieel besluit betreffende het signaleren
des chantiers et des obstacles sur la voie publique van werken en verkeersbelemmeringen op de openbare weg
Le Ministre de l’Intérieur et le Secrétaire d’Etat à la Sécurité, De Minister van Binnenlandse Zaken en de Staatssecretaris
voor Veiligheid,
Vu la loi relative à la police de la circulation routière, coordonnée le Gelet op de wet betreffende de politie over het wegverkeer,
16 mars 1968, notamment l’article 1er, modifié par les lois des gecoördineerd op 16 maart 1968, inzonderheid op artikel 1, gewijzigd
21 juin 1985 et 20 juillet 1991; bij de wetten van 21 juni 1985 en 20 juli 1991;
Vu l’arrêté royal du 1er décembre 1975 portant règlement général sur Gelet op het koninklijk besluit van 1 december 1975 houdende
la police de la circulation routière, notamment l’article 60.2.; algemeen reglement op de politie van het wegverkeer, inzonderheid op
```

### gazette-1999-05-21-works-signalling-annexes p-e27dcb0ecfa6fc4664e45d84 (cited by lk-4a088aa2-8167-448e-a87e-8b8eeba144f8)

```text
Art. 4. Le présent arrêté entre en vigueur le jour de sa publication Art. 4. Dit besluit treedt in werking de dag waarop het in het
au Moniteur belge. Belgisch Staatsblad wordt bekendgemaakt.
```

### gazette-1999-05-21-works-signalling-annexes p-12ae36c76a22aa3c19693cc8 (context by lk-4a088aa2-8167-448e-a87e-8b8eeba144f8)

```text
Art. 5. Notre Ministre de l’Intérieur et Notre Secrétaire d’Etat à la Art. 5. Onze Minister van Binnenlandse Zaken en Onze Staatssecre-
Sécurité sont chargés, chacun en ce qui le concerne, de l’exécution du taris voor Veiligheid zijn, ieder wat hem betreft, belast met de
présent arrêté. uitvoering van dit besluit.
Donné à Bruxelles, le 7 mai 1999. Gegeven te Brussel, 7 mei 1999.
ALBERT ALBERT
Par le Roi : Van Koningswege :
Le Ministre de l’Intérieur, De Minister van Binnenlandse Zaken,
L. VAN DEN BOSSCHE L. VAN DEN BOSSCHE
Le Secrétaire d’Etat à la Sécurité, De Staatssecretaris voor Veiligheid,
J. PEETERS J. PEETERS
c
F. 99 — 1427 [C − 99/14131] N. 99 — 1427 [C − 99/14131]
7 MAI 1999. — Arrêté royal modifiant l’arrêté royal du 7 avril 1976 7 MEI 1999. — Koninklijk besluit tot wijziging van het koninklijk
désignant les infractions graves au règlement général sur la police besluit van 7 april 1976 tot aanwijzing van de zware overtredingen
de la circulation routière van het algemeen reglement op de politie van het wegverkeer
ALBERT II, Roi des Belges, ALBERT II, Koning der Belgen,
A tous, présents et à venir, Salut. Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Vu la loi relative à la police de la circulation routière, coordonnée le Gelet op de wet betreffende de politie over het wegverkeer,
16 mars 1968, notamment l’article 29, modifié par la loi du 9 juin 1975; gecoördineerd op 16 maart 1968, inzonderheid op artikel 29, gewijzigd
bij de wet van 9 juni 1975;
```

### road-code-1975 p-ea986bb1b8baed4349586721 (context by lk-4a088aa2-8167-448e-a87e-8b8eeba144f8)

```text
Art. 40quater. [1 Gedrag tegenover de deelnemers aan een wielerwedstrijd.
Elke weggebruiker moet onmiddellijk uitwijken, de rijbaan zo ver als mogelijk vrijmaken en stoppen:
1� bij het naderen van het openingsvoertuig dat de wedstrijdkaravaan met een rode vlag aankondigt;
2� bij het naderen van het openingsvoertuig dat de publiciteitskaravaan met een rode vlag aankondigt;
3� bij het naderen van een renner of een groep renners die aan een wielerwedstrijd deelnemen;
4� bij het naderen van een voertuig of de voertuigen van de wedstrijdkaravaan of de publiciteitskaravaan.
De bestuurders moeten blijven staan tot dat het sluitingsvoertuig dat het einde van de wedstrijdkaravaan of de publiciteitskaravaan met een groene vlag aankondigt, gepasseerd is. Het normale verkeer is dan terug toegelaten. ]1
----------
(1)<Ingevoegd bij KB 2019-09-16/02, art. 3, 084; Inwerkingtreding : 01-01-2020>
```

### road-code-1975 p-3091697348cc6a913acca4c9 (cited by lk-4a088aa2-8167-448e-a87e-8b8eeba144f8)

```text
Art. 41. <KB 1999-05-07/44, art. 2, 014; Inwerkingtreding : 21-05-1999> Gedrag tegenover militaire kolonnes, stoeten, [groepen voetgangers,] [processies, culturele, sportieve en toeristische evenementen] wielerwedstrijden, niet gemotoriseerde sportwedstrijden of -competities, groepen [fietsers], [groepen motorfietsers] groepen ruiters en werfopzichters op de openbare weg. <KB 2002-12-18/32, art. 5, 021; Inwerkingtreding : 01-01-2003> <KB 2003-04-04/66, art. 25, 025; Inwerkingtreding : 01-01-2004>
41.1. Het is de weggebruikers verboden te breken :
1� door een afdeling van een militaire kolonne bestaande uit een op mars zijnde troep of een voertuigenkonvooi waarvan de gang geregeld wordt door bevoegde personen of door daartoe gemachtigde militairen;
2� door een stoet, [een groep voetgangers,] [een samenkomst naar aanleiding van een cultureel, sportief of toeristisch evenement] of een processie; <KB 2002-12-18/32, art. 5, 021; Inwerkingtreding : 01-01-2003> <KB 2003-04-04/66, art. 25, 025; Inwerkingtreding : 01-01-2004>
3� [door een groep deelnemers aan een wielerwedstrijd of aan een niet gemotoriseerde sportwedstrijd of -competitie.] <KB 1990-07-20/40, art. 15,2�, 002; Inwerkingtreding : 01-01-1991>
4� [opgeheven] <KB 1990-07-20/40, art. 15,3�, 002; Inwerkingtreding : 01-01-1991>
41.2.[2 ...]2
41.3.1. De weggebruikers moeten de aanwijzingen opvolgen die gegeven worden :
1� ter vergemakkelijking van de beweging der legerkolonnes, door daartoe gemachtigde militairen;
2� om de veiligheid te verzekeren :
a) [van culturele, sportieve en toeristische evenementen] [van wielerwedstrijden en van niet gemotoriseerde sportwedstrijden of -competities, door daartoe gemachtigde signaalgevers.] <KB 1990-07-20/40, art. 15,4�, 002; Inwerkingtreding : 01-01-1991> <KB 2002-12-18/32, art. 5, 021; Inwerkingtreding : 01-01-2003>
b) van de groepen [fietsers] [en groepen motorfietsers] door wegkapiteins; <KB 2003-04-04/66, art. 25, 025; Inwerkingtreding : 01-01-2004>
c) van de [groepen voetgangers en] groepen ruiters, door groepsleiders. <KB 2003-04-04/66, art. 25, 025; Inwerkingtreding : 01-01-2004>
[d) van het personeel van de werken op de openbare weg door de werfopzichters.] <KB 1999-05-07/44, art. 2, 014; Inwerkingtreding : 21-05-1999>
[1 e) van uitzonderlijke voertuigen, door de begeleiders en de verkeersco�rdinators.]1
41.3.2. Om het verkeer stil te leggen, moeten de militairen, signaalgevers, wegkapiteins [1 groepsleiders, werfopzichters, begeleiders en verkeersco�rdinators]1 gebruik maken van een schijf waarop het verkeersbord C 3 afgebeeld is en waarvan de karakteristieken bepaald worden door de Minister van Verkeerswezen.
----------
(1)<KB 2010-06-02/13, art. 38, 048; Inwerkingtreding : 01-07-2010>
(2)<KB 2019-09-16/02, art. 4, 084; Inwerkingtreding : 01-01-2020>
```

### road-code-1975 p-df2333e24d397afd71b646c2 (context by lk-4a088aa2-8167-448e-a87e-8b8eeba144f8)

```text
Art. 42.VOETGANGERS.
42.1. [4 De voetgangers gebruiken in volgorde van aanwezigheid de volgende toegankelijke en begaanbare delen van de openbare weg:
1� het trottoir of het deel van de openbare weg gesignaleerd door het verkeersbord D9, D10 of D11;
2� het deel van de openbare weg gesignaleerd door het verkeersbord D13;
3� de verhoogde berm;
4� de gelijkgrondse berm;
5� de parkeerstrook;
6� de zijdelingse strook;
7� het fietspad;
8� de rijbaan.
Wanneer de voetgangers de rijbaan volgen, houden ze zich zo dicht mogelijk bij de rand van de rijbaan.
Ze gaan links ten opzichte van de door hen gevolgde richting wanneer ze de rijbaan of de zijdelingse stroken volgen, of rechts wanneer veiligheidsredenen het rechtvaardigen.
Wanneer voetgangers het fietspad volgen, verlenen zij doorgang aan de andere weggebruikers die zich hierop bevinden]4
42.2.1. (De personen die [1 een rijwiel, een gemotoriseerd rijwiel]1, een voortbewegingstoestel of een tweewielige bromfiets aan de hand leiden of die voorwerpen vervoeren die veel plaats innemen, moeten de rijbaan volgen zo zij in aanzienlijke mate de andere voetgangers hinderen.) <KB 2007-02-13/33, art. 14, 038; Inwerkingtreding : 15-03-2007>
42.2.2. [5 ...]5
42.3. Stoeten, processies en voetgangers in groep vergezeld van een leider, mogen de rijbaan volgen; in dat geval moeten zij rechts gaan.
(Groepen voetgangers van minimum vijf personen, vergezeld van een leider, mogen evenwel ook de linkerkant van de rijbaan volgen. In dat geval moeten zij achter elkaar lopen.
Wanneer (de zichtbaarheidsvereisten), bedoeld in artikel 30 van toepassing zijn, moet de positie van de lichten, voorgeschreven in artikel 30.3.5�, omgekeerd worden.) <Erratum, zie B.S. 12-01-2004, p. 1400> <KB 2003-04-04/66, art. 26, 025; Inwerkingtreding : 01-01-2004>
42.4.1. De voetgangers moeten de rijbaan haaks op haar aslijn oversteken; zij mogen er, zonder dat het nodig is, noch slenteren, noch blijven staan.
Wanneer er op minder dan ongeveer [3 20 meter]3 afstand een oversteekplaats voor voetgangers is, moeten de voetgangers deze oversteekplaats volgen.
```

### gazette-1999-05-21-works-signalling-annexes p-8452849a19b6df655b9c7a98 (cited by lk-76337821-244e-43b9-8ee9-336b82f17a63)

```text
2° pour la signalisation latérale un éclairage n’est pas nécessaire. 2° is voor de zijdelingse signalisatie een verlichting niet noodzakelijk.
17820 MONITEUR BELGE — 21.05.1999 — BELGISCH STAATSBLAD
6.1.2. Chantiers gênant peu la circulation 6.1.2. Werken die het verkeer weinig hinderen.
La signalisation prévue à l’article 2.2. du présent arrêté est applicable. De signalisatie voorzien in artikel 2.2. van dit besluit is van
toepassing.
Toutefois, le guidage à distance, la signalisation latérale et la Evenwel moeten de geleiding op afstand, de zijdelingse afbakening
séparation de la circulation des piétons, des cyclistes et des conducteurs en de afbakening die het verkeer van de voetgangers, de fietsers en de
de cyclomoteurs à deux roues des autres usagers et du chantier bestuurders van tweewielige bromfietsen van dat van de andere
lui-même ne doivent pas être éclairés. weggebruikers scheidt en van het werk zelf, niet verlicht zijn.
6.2. Sur les voies publiques où la vitesse maximale autorisée est 6.2. Op de openbare wegen waar de maximum toegelaten snelheid
supérieure à 50 km/h et inférieure ou égale à 90 km/h, la signalisation hoger is dan 50 km/h en lager dan of gelijk aan 90 km/h, is de
prévue à l’article 3 du présent arrêté est applicable. signalisatie voorzien in artikel 3 van dit besluit van toepassing.
Toutefois : Evenwel :
- la signalisation latérale et la séparation de la circulation des piétons, - de zijdelingse afbakening en de afbakening die het verkeer van de
des cyclistes et des conducteurs de cyclomoteurs à deux roues de la voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen
circulation des autres usagers et du chantier lui-même ne doivent pas van het verkeer van de andere weggebruikers scheidt en van het werk
être éclairées. zelf, moeten niet verlicht zijn.
- lorsqu’au début du chantier, un dispositif du type II de l’annexe 3 - wanneer aan het begin van werk, een inrichting van type II van
au présent arrêté est placé, aucun signal du modèle F79 à F85 ni aucune bijlage 3 bij dit besluit is geplaatst, moeten geen verkeersborden van het
signalisation latérale ne doivent pas être placés. model F79 tot F85 en geen zijdelingse afbakening geplaatst zijn.
```

### flemish-vlarema-2012 p-9ffe088b0dabe9653ee292c5 (context by lk-7636de61-099b-4f52-96fb-3b1e24fe21b0)

```text
De gemeente berekent het bedrag en de voorwaarden van de bijdrage in de kosten van het beheer van huishoudelijk afval te goeder trouw, en houdt rekening met de minima en maxima, opgenomen in bijlage 5.1.4.
De minima en maxima, vermeld in bijlage 5.1.4, worden jaarlijks op 1 januari aangepast op basis van de evolutie van de gezondheidsindex en wel als volgt: elk bedrag wordt vermenigvuldigd met een factor met in de teller de gezondheidsindex die van toepassing was op 1 september van het jaar dat voorafgaat aan het jaar waarin het bedrag wordt gewijzigd, en met in de noemer de gezondheidsindex die van toepassing was op 1 september van het jaar dat voorafgaat aan de vaststelling van het vigerende bedrag. De derde decimaal van het getal dat wordt berekend met de voormelde bewerking, wordt altijd naar boven afgerond. Vervolgens wordt het getal afgerond op twee decimalen na de komma.
```

### flemish-vlarema-2012 p-129b68193179cc210cde146f (cited by lk-7636de61-099b-4f52-96fb-3b1e24fe21b0)

```text
§1. De inzamelaar, afvalstoffenhandelaar of -makelaar of de vergunde inrichting die rechtstreeks van de afvalstoffenproducent gemengd bouw- en sloopafval aanvaardt informeert de afvalstoffenproducent individueel en aantoonbaar over de fracties die gesorteerd en selectief moeten worden aangeboden conform artikel 4.3.2, §1 en dat die nooit in een recipiënt voor gemengd bouw- en sloopafval mogen worden aangeboden, tenzij aan de voorwaarden van artikel 4.3.2, §5 is voldaan.
Bewijsstukken over de effectieve informatieverstrekking per afvalstoffenproducent en de inhoud van de informatieverstrekking worden minstens 5 jaar bijgehouden.
```

### flemish-vlarema-2012 p-68ae0901ea2ed391ada0963e (cited by lk-7636de61-099b-4f52-96fb-3b1e24fe21b0)

```text
§2. Het verspreiden van foutieve informatie aan de afvalstoffenproducenten over de sorteerplicht en het aanzetten tot het aanbieden van verplicht selectief aan te bieden fracties of afvalstoffen, inclusief bedrijfsrestafval, die niet onder de definitie vallen van bouw- en sloopafval in overeenstemming met artikel 1.2.1.§2.11°/1 in een recipiënt voor gemengd bouw- en sloopafval is verboden.
```

### flemish-vlarema-2012 p-d0a8f25ba6e25c19bc56cb69 (context by lk-7636de61-099b-4f52-96fb-3b1e24fe21b0)

```text
Om als certificatie-instelling asbest erkend te worden en de erkenning te behouden, voldoet de organisatie aan de volgende voorwaarden:
1° de organisatie is opgericht in een lidstaat van de Europese Economische Ruimte zonder winstoogmerk;
2° de effectieve leden, de bestuurders, hun vaste vertegenwoordigers en de personen die de organisatie kunnen verbinden, oefenen geen actieve opdracht of mandaat uit voor een bedrijf met asbestactiviteiten, meer bepaald activiteiten inzake expertise en begeleiding, inzake asbestinventarisatie, -beheer, -verwijdering en -analyse;
3° de effectieve leden, de bestuurders, hun vaste vertegenwoordigers en de personen die de organisatie kunnen verbinden, beschikken over burgerlijke en politieke rechten en hebben de laatste vijf jaar voor de aanvraagdatum tot erkenning geen strafrechtelijke veroordeling opgelopen voor overtredingen van de milieu- of arbeidswetgeving met betrekking tot asbest in een lidstaat van de Europese Unie;
4° de organisatie is niet bij een vonnis of arrest dat in kracht van gewijsde is gegaan, veroordeeld voor een misdrijf dat door de aard ervan de beroepsmoraal van de rechtspersoon in kwestie in ernstige mate aantast;
5° de organisatie beschikt over een interne, onafhankelijke beroepscommissie;
6° de organisatie beschikt over een eerstelijns telefonische en digitale helpdesk voor de bij haar aangesloten certificaathouders. Aangesloten certificaathouders zijn de persoonsgecertificeerde asbestdeskundige inventarisatie, vermeld in artikel 5.4.10, derde lid, en de procesgecertificeerde asbestdeskundige inventarisatie, vermeld in artikel 5.4.12;
7° de organisatie beschikt over en werkt volgens een intern kwaliteitshandboek met bijbehorende stukken, dat alle procedures beschrijft van de werking en taken die onder de erkenning vallen en de manier om deze correct en kwaliteitsvol uit te voeren, inclusief klachtenprocedure met klachtenregister omtrent de werking van de organisatie in het kader van het kwaliteitsbeheersysteem;
8° de organisatie beschikt over een digitaal informatiebeheersysteem dat een eenvoudige informatie-uitwisseling mogelijk maakt met de OVAM voor de procedures beschreven in het kwaliteitshandboek. Dat omvat onder meer een actueel gegevensbeheer van de geldige, geschorste of opgeheven certificaten;
9° de organisatie kan een beroep doen op voldoende, gekwalificeerde auditeurs voor de controle op aangesloten persoons- en procesgecertificeerde asbestdeskundigen inventarisatie als vermeld in artikel 5.4.10, derde lid, en in artikel 5.4.12. Onder gekwalificeerde auditeur wordt verstaan iemand die:
a) zelf een geldig persoonscertificaat als asbestdeskundige inventarisatie heeft;
b) ervaring heeft als auditeur of daarvoor een opleiding heeft gevolgd ;
c) kennis heeft van de beoordelingsrichtlijnen voor de audits van de certificaathouders, zoals beschreven in het certificatiereglement voor certificatie-instellingen asbest;
d) relevante werkervaring heeft met de opmaak van asbestinventarissen;
e) ervaring heeft met het uitvoeren van veldwerk voor asbestinventarisaties, in het bijzonder voor het nemen van materiaalmonsters;
10° de organisatie kan een beroep doen op voldoende, gekwalificeerde lesgevers en de faciliteiten voor het geven van de verplichte opleiding aan kandidaat asbestdeskundigen inventarisatie. Onder gekwalificeerde lesgever wordt verstaan iemand die:
a) beschikt over ervaring met lesgeven;
b) relevante werkervaring heeft met de opmaak van asbestinventarissen;
c) ervaring heeft met het uitvoeren van veldwerk voor asbestinventarisaties, in het bijzonder voor het nemen van materiaalmonsters;
d) geslaagd is voor het eindexamen, vermeld in artikel 5.4.10, dat de eindcompetenties toetst;
```

### flemish-vlarema-2012 p-3be10d6cb087cf87e7b1fed6 (context by lk-873c04e0-309e-46eb-b0a1-36c541135238)

```text
In afwijking van artikel 5.3.1.2, tweede lid, worden gerecycleerde granulaten rechtstreeks en zonder tussenopslag afgevoerd naar de aanwendingslocatie, tenzij voldaan wordt aan de voorwaarden, vermeld in het eenheidsreglement.
```

### flemish-vlarema-2012 p-51e8e7a33a2704ef807559d7 (cited by lk-873c04e0-309e-46eb-b0a1-36c541135238)

```text
Puin, verkregen bij selectieve bouw- en sloopactiviteiten door particulieren zonder tussenkomst van een bedrijf of aannemer, kan alleen als grondstof in toepassingen van minder dan 100 ton worden gebruikt. Artikel 2.2.3. is in dat geval niet van toepassing.
```

### flemish-vlarema-2012 p-260e8a93758cdd9994ba9218 (context by lk-873c04e0-309e-46eb-b0a1-36c541135238)

```text
Rubbergranulaat dat afkomstig is van de recyclage van afvalbanden mag als instrooimateriaal worden gebruikt in kunstgrasvelden onder de voorwaarden, vermeld in deze onderafdeling.
```

### flemish-vlarema-2012 p-ad351edd343f4f8e3fb97a01 (context by lk-ca1577ba-0308-4d5c-8674-02d506ae263e)

```text
b) de inzameling en opslag van de recipiënten, vermeld in artikel 5.2.3.3, gebeurt volgens de frequenties, vermeld in artikel 5.2.3.10. De inzamelplaats kan uitsluitend worden ingericht in een gesloten en overdekte, koele opslagruimte. De inzamelplaats is fysiek gescheiden van de inzamelplaats van risicohoudende medische afvalstoffen die niet in aanmerking komen voor decontaminatie en mag buiten risicohoudend medisch afval geen andere opslag omvatten;
c) de inzamelruimte voor te decontamineren risicohoudend medisch afval voldoet aan de voorwaarden voor de opslagplaatsen van risicohoudend medisch afval met als bijkomende voorwaarde dat de inzamelruimte is opgedeeld in een reine en onreine zone om fysiek contact te vermijden tussen gedecontamineerde afvalstoffen en afvalstoffen die nog niet gedecontamineerd zijn.
```

### flemish-vlarema-2012 p-a48d98cd438f1abcfb22ec30 (cited by lk-ca1577ba-0308-4d5c-8674-02d506ae263e)

```text
Deze onderafdeling is van toepassing op alle infrastructuur die bestemd is voor de transit, het transport, de transmissie of de distributie van vaste, vloeibare of gasvormige stoffen, energie of informatie, hierna genoemd kabels en leidingen, die zich bevinden onder, op of boven het openbaar domein. Ze geldt evenwel niet als de kabels of leidingen deel uitmaken van een ingedeelde inrichting of activiteit zoals vermeld in artikel 5.1.1, 8°, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid. Ze geldt eveneens niet voor vervoersinstallaties die vallen onder de wet van 12 april 1965 betreffende het vervoer van gasachtige producten en andere, door middel van leidingen.
```

### flemish-vlarema-2012 p-a33d2616303882d7ba2c85a6 (context by lk-ca1577ba-0308-4d5c-8674-02d506ae263e)

```text
Bijlage 5.2.3.C. Lijst van de risicohoudende medische afvalstoffen die niet in aanmerking komen voor decontaminatie :
1° lichaamsdelen en organen die geïnfecteerd zijn met een infectieziekte waarbij het overdrachtmechanisme onbekend is;
2° gevaarlijke stoffen;
3° chemicaliën die uit gevaarlijke stoffen bestaan of die chemicaliën bevatten als vermeld in de CLP-verordening;
4° cytotoxische en cytostatische geneesmiddelen die nog radioactief zijn.
Al het afval dat vrijkomt bij bewuste vermeerdering van medisch onderzoek, ongeacht herkomst of soort besmetting waarvan het gebruik ingeperkt is volgens inperkingsniveau 3 of 4, moet in de ruimte van ontstaan geïnactiveerd worden, zoals beschreven in de sectorale voorwaarden voor inrichtingen, ingedeeld in rubriek 51 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid.
```

### flemish-vlarema-2012 p-f1db50ba7883f675d626fc35 (context by lk-ca1577ba-0308-4d5c-8674-02d506ae263e)

```text
De voorwaarden voor gebruik, vermeld in afdeling 2 van bijlage 2.2, gelden voor het gebruik van grondstoffen als bouwstoffen.
```

### flemish-vlarema-2012 p-36282197b9cda7561fcdf662 (cited by lk-ca1577ba-0308-4d5c-8674-02d506ae263e)

```text
Met behoud van de toepassing van andere wettelijke bepalingen neemt de kabel- en leidingbeheerder die een kabel of leiding definitief buiten dienst stelt volgens afnemende prioriteit, de volgende initiatieven voor het beheer van die kabel of leiding:
1° ze hergebruikt de kabel of leiding of delen ervan voor het oorspronkelijke doel of voor een ander doel, eventueel op een andere locatie;
2° ze hergebruikt de onderscheiden stoffen of materialen waaruit die kabel of leiding bestaat;
3° ze neemt de kabel of leiding weg die zichtbaar is in de opgebroken sleuf en beheert ze vervolgens volgens de regels die gelden voor het beheer van afvalstoffen;
4° ze laat de kabel of leiding ter plaatse nadat ze alle nodige maatregelen heeft genomen om schade en verontreiniging ten gevolge van de kabel of leiding of de aanwezigheid ervan te voorkomen;
5° ze neemt de kabels en leidingen weg wanneer geen van de vorige initiatieven aangewezen is.
Het bepalen van de te nemen maatregelen en de uitvoering ervan gebeurt met toepassing van de best beschikbare technieken. Daarbij houdt men in het bijzonder rekening met de gevaarseigenschappen van de kabels en leidingen of van de stoffen of materialen waaruit ze bestaan, zowel in eigen beheer als in de onmiddellijke nabijheid.
De kabel- en leidingbeheerder informeert de beheerder van het openbaar domein over de initiatieven en maatregelen die overeenkomstig het eerste lid worden genomen en over de termijn waarbinnen die worden uitgevoerd. De termijn mag, als de kabels en leidingen overeenkomstig het eerste lid, 3° en 5° weggenomen worden, niet meer dan 36 maanden bedragen na het definitief buiten dienst stellen van de kabel of leiding, tenzij de openbaar domeinbeheerder verzoekt de termijn te verlengen.
```

### flemish-vlarema-2012 p-45f7203ee3d5593e383bc1b0 (context by lk-ca1577ba-0308-4d5c-8674-02d506ae263e)

```text
Kabels en leidingen die met toepassing van artikel 5.3.8.2, eerste lid, 4°, ter plaatse worden gelaten, worden geïnventariseerd overeenkomstig het KLIP-decreet van 14 maart 2008.
De kabel- en leidingbeheerder blijft verantwoordelijk voor het beheer van die kabels en leidingen.
```

### flemish-vlarema-2012 p-2f2263cf8b0863d7091434ac (context by lk-f5f2c746-fa6a-48d0-97b0-02ea5da6f597)

```text
De registers, opgemaakt overeenkomstig artikel 7.2.1.1, 7.2.1.2, 7.2.1.3, 7.2.1.4, 7.2.2.2 en 7.2.2.3, worden gedurende vijf jaar door de registerplichtige actor bijgehouden. Het register ligt ter inzage op de exploitatiezetel en, voor binnenschippers, op het schip.
```

### flemish-vlarema-2012 p-887ef9ee5f3af76f8174bb5e (cited by lk-f5f2c746-fa6a-48d0-97b0-02ea5da6f597)

```text
De OVAM maakt jaarlijks op basis van statistische criteria een selectie van afvalstoffenproducenten van bedrijfsafvalstoffen en van grondstoffenproducenten om gegevens te verzamelen over de productie van bedrijfsafvalstoffen en grondstoffen.
De OVAM publiceert de lijst van de selectie, vermeld in het eerste lid, op haar website uiterlijk op 31 december van het jaar dat voorafgaat aan het jaar waarin de rapporteringsplicht van toepassing is.
De OVAM publiceert samen met de lijst de statistische verantwoording voor de samenstelling ervan op haar website.
```

### flemish-vlarema-2012 p-5ce9bb5596f7135d25bb54a3 (context by lk-f5f2c746-fa6a-48d0-97b0-02ea5da6f597)

```text
De beroepen, vermeld in artikel 55 van het Materialendecreet, moeten ingesteld worden bij de minister.
De adviescommissie, vermeld in artikel 55 van het Materialendecreet, bestaat uit :
1° een voorzitter, aangesteld in onderling overleg tussen de Vlaamse minister, bevoegd voor de financiën en de begrotingen en de minister;
2° twee ambtenaren als effectieve leden en twee ambtenaren van de Vlaamse overheid als plaatsvervangende leden, aangesteld door de minister;
3° twee ambtenaren van de Vlaamse overheid als effectieve leden en twee ambtenaren als plaatsvervangende leden, aangesteld door de Vlaamse minister, bevoegd voor de financiën en de begrotingen.
De adviescommissie hoort de OVAM of de heffingsplichtige op eigen verzoek of op verzoek van de OVAM en de heffingsplichtige.
De minister kan nadere regels bepalen voor de werking van de adviescommissie.
```

### flemish-vlarema-2012 p-0974d73ba79a90f7f55ed581 (context by lk-f5f2c746-fa6a-48d0-97b0-02ea5da6f597)

```text
§1. De afvalstoffenproducenten die zijn opgenomen in de selectie, vermeld in artikel 7.3.1.1, eerste lid, brengen verslag uit over de afvalstoffen die in het vorige kalenderjaar geproduceerd zijn.
De grondstoffenproducenten die geen vergunde inrichting uitbaten voor de verwerking van afvalstoffen, brengen verslag uit over de grondstoffen die in het vorige kalenderjaar geproduceerd zijn.
```

### flemish-vlarema-2012 p-086a1962ebaf67669092cecd (cited by lk-f5f2c746-fa6a-48d0-97b0-02ea5da6f597)

```text
§2. De verslaggeving heeft betrekking op alle bedrijfsafvalstoffen, met uitzondering van de met huishoudelijke afvalstoffen vergelijkbare bedrijfsafvalstoffen die door of in opdracht van de gemeente zijn ingezameld of opgehaald.
De verslaggeving bevat jaartotalen uit het register van geproduceerde afvalstoffen, vermeld in artikel 7.2.1.1. Voor bedrijfsafvalstoffen die in aard, samenstelling, verwerkingswijze, inzamelaar, afvalstoffenhandelaar of -makelaar of afvalstoffenverwerker verschillen, moeten per exploitatiezetel afzonderlijke totalen worden ingevuld.
```

### flemish-vlarema-2012 p-976cba86a900beab8310240b (cited by lk-f5f2c746-fa6a-48d0-97b0-02ea5da6f597)

```text
§3. De verslaggeving heeft betrekking op alle geproduceerde grondstoffen.
De verslaggeving bevat de jaartotalen uit het uitgaande materialenregister, vermeld in artikel 7.2.2.2. Voor materialen die in aard, samenstelling, toepassingswijze of bestemming verschillen, moeten afzonderlijke totalen worden ingevuld.
```

### flemish-vlarema-2012 p-58e91ad5c575d1fc24e59769 (context by lk-f5f2c746-fa6a-48d0-97b0-02ea5da6f597)

```text
Het materialeninformatiesysteem MATIS bevat de gegevens die in het kader van dit hoofdstuk ingezameld en statistisch verwerkt worden.
MATIS bevat basisgegevens die, met behoud van de toepassing van de bepalingen over openbaarheid van bestuur en openbaarheid van milieugegevens alleen toegankelijk zijn voor de ambtenaren die belast zijn met de uitvoering van de bepalingen van dit hoofdstuk en met het verlenen van technische ondersteuning voor de benodigde ICT-systemen. MATIS bevat ook gevalideerde informatie die geschikt is voor actieve en passieve openbaarmaking, onder meer in het kader van de milieudatabank, opgericht bij het besluit van de Vlaamse Regering van 31 juli 1992 houdende de regeling van de samenwerking tussen het ministerie van de Vlaamse Gemeenschap en de milieuparastatalen inzake de oprichting en de organisatie van een milieudatabank.
De commercieel vertrouwelijke gegevens in het materialeninformatiesysteem MATIS zullen beheerd worden volgens de voorwaarden, vermeld in artikel 6, §5, van het Materialendecreet.
```

### flemish-vlarema-2012 p-1bcebd656296a752d99ffe6a (cited by lk-f5f2c746-fa6a-48d0-97b0-02ea5da6f597)

```text
De afvalstoffenproducent van bedrijfsafvalstoffen die geen afvalstoffenverwerker is, houdt een register bij van de geproduceerde afvalstoffen. De afvalstoffenverwerker houdt een register bij van de afvalstoffen die de verwerker heeft afgevoerd. Die afvalstoffenregisters bevatten de volgende gegevens:
1° de datum van productie of afvoer;
2° de vervoerswijze: waterweg, spoorweg, luchtvaart, pijpleiding, wegvervoer;
3° de hoeveelheid afvalstoffen in ton;
4° de aard en de samenstelling van de afvalstoffen, met vermelding van de EURAL-code, vermeld in bijlage 2.1;
5° een omschrijving van de afvalstof of een aanduiding van de kwaliteit;
6° de verwerkings- of toepassingswijze van de afvalstoffen: storten, verbranden met energierecuperatie (R1), andere afvalverbranding (D10), hergebruik, composteren/vergisten, recyclage, sorteren, op- en overslag, drogen-scheiden, andere voorbehandeling;
7° de aard van de afvalstoffenhandeling, vermeld in afdeling 4.2;
8° als dat van toepassing is, de naam, het adres en het identificatienummer van de inzamelaar, afvalstoffenhandelaar of -makelaar;
9° de naam, het adres en het identificatienummer van de vestigingseenheid van de verwerker van de afvalstoffen.
Het register van geproduceerde afvalstoffen, vermeld in het eerste lid, wordt ten minste elke maand aangevuld met de meest recente gegevens. Het register van de afgevoerde afvalstoffen van afvalstoffenverwerker, vermeld in het eerste lid, wordt ten minste elke werkdag aangevuld met de meest recente gegevens.
Als register van geproduceerde afvalstoffen kan een verzameling van identificatieformulieren als vermeld in artikel 6.1.1.2, gebruikt worden, aangevuld met de gegevens, vermeld in het eerste lid, over de afvalbewegingen waarvoor overeenkomstig artikel 6.1.1.2 geen identificatieformulier vereist is of waarvoor de afvalstoffenproducent zelf regelingen treft.
```

### flemish-vlarema-2012 p-fcf6ceb645f934537805c78a (context by lk-f5f2c746-fa6a-48d0-97b0-02ea5da6f597)

```text
De inzamelaar, afvalstoffenhandelaar of -makelaar houden een register bij van de afvalstoffen die ingezameld of verhandeld zijn of waarin zij gemakeld hebben. Het register van ingezamelde, verhandelde of gemakelde afvalstoffen bevat de volgende gegevens :
1° ...;
2° de datum van het effectieve vervoer van de afvalstoffen;
3° de naam, het adres en het identificatienummer van de vestigingseenheid van de afvalstoffenproducent of de inrichting vanwaar de afvalstoffen worden afgevoerd, of de naam en het identificatienummer van het schip waar de afvalstoffen werden ingezameld, alsook de vermelding van de ligplaats, of de naam, het adres en het identificatienummer van de inzamelaar, de afvalstoffenhandelaar of -makelaar die de afvalstoffen afgeeft;
4° de hoeveelheid afvalstoffen in ton;
5° de aard en samenstelling van de afvalstoffen, met vermelding van de EURAL-code, vermeld in bijlage 2.1;
5°/1 de omschrijving van de afvalstof of de aanduiding van de kwaliteit;
6° indien van toepassing, naam, adres en identificatienummer van de vervoerder van de afvalstoffen;
7° de verwerkings- of toepassingswijze van de afvalstoffen: storten, verbranden met energierecuperatie (R1), andere afvalverbranding (D10), hergebruik, composteren/vergisten, recyclage, sorteren, op- en overslag, drogen-scheiden, andere voorbehandeling. De aard van de afvalstoffenhandeling, vermeld in afdeling 4.2, wordt ook aangeduid;
8° de naam, het adres en het identificatienummer van de vestigingseenheid van de verwerker van de afvalstoffen, of de naam, het adres en het identificatienummer van de inzamelaar of de afvalstoffenhandelaar of -makelaar aan wie de afvalstoffen worden afgegeven.
Aanvullend op de gegevens, vermeld in het eerste lid, vermeldt de inzamelaar, de afvalstoffenhandelaar of -makelaar die afgedankte EEA inzamelt of handelt of erin makelt, of met het oog op verwerking aanbiedt aan een derde, ook de gegevens vermeld in artikel 5.2.5.4, § 2, eerste lid, 4°, in het afvalstoffenregister.
Het register van ingezamelde, verhandelde of gemakelde afvalstoffen, vermeld in het eerste lid, wordt tenminste elke werkdag aangevuld met de meest recente gegevens.
```

### flemish-vlarema-2012 p-2a7154da6bcfd9ef254918fd (context by lk-f5f2c746-fa6a-48d0-97b0-02ea5da6f597)

```text
De verslaggeving over de productie van bedrijfsafvalstoffen kan verlopen overeenkomstig artikel 2 en 3 van het besluit van de Vlaamse Regering van 2 april 2004 tot invoering van het integrale milieujaarverslag, voor de datum die daarin wordt bepaald, en door middel van het deelformulier « Identificatiegegevens » en het deelformulier « Afvalstoffenmelding voor producenten » van het integrale milieujaarverslag, waarvan het model als bijlage I bij het besluit van de Vlaamse Regering van 2 april 2004 tot invoering van het integrale milieujaarverslag is gevoegd.
De verslaggeving over de productie van grondstoffen kan gebeuren via het webloket van het integrale milieujaarverslag voor de datum die wordt bepaald in artikel 2 en 3 van het besluit van de Vlaamse Regering van 2 april 2004 tot invoering van het integrale milieujaarverslag.
```

