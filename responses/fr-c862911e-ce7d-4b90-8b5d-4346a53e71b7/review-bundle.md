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
  "seconds": 10.4,
  "detail": "run by the remote factory executor at fdf9e3f8660f6f86edfd4d01502936e77aa1efbe"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.4,
  "detail": "run by the remote factory executor at fdf9e3f8660f6f86edfd4d01502936e77aa1efbe"
 }
]
```

## lk-3542c389-c084-4df9-a32a-0d201cca37d3

- inputSha256: `87e3d8f5d9cdde296bbfbaffa3992d254b5146d7ec3d8826212acd36a75ebdd0`
- dependencyDigests: `{}`
- passages: gazette-1999-05-21-works-signalling-annexes/p-5fb78e4aabd41adbba7c7986 (context), gazette-1999-05-21-works-signalling-annexes/p-e7c965988ff729d493b9bad5 (cited), gazette-1999-05-21-works-signalling-annexes/p-29eacceba3dda7c1ce469a24 (cited), gazette-1999-05-21-works-signalling-annexes/p-a5af106413a10011a784f2ca (context), gazette-1999-05-21-works-signalling-annexes/p-2370dc931f62dac1d304ba39 (cited), gazette-1999-05-21-works-signalling-annexes/p-110b1d121225e73ac5693b8f (context), gazette-1999-05-21-works-signalling-annexes/p-26b5d3a4b167b4d65171631b (cited), gazette-1999-05-21-works-signalling-annexes/p-23aa6f252b711503fac6d435 (cited), gazette-1999-05-21-works-signalling-annexes/p-5e3eb4f14cb9ba3f295718ef (context), walloon-worksite-signalling-decree-2020/p-e0300e295946f19451555156 (context), walloon-worksite-signalling-decree-2020/p-bea96af5bada3677ddad4c53 (cited), walloon-worksite-signalling-decree-2020/p-5fe4e9e3c0092a901385962c (context), walloon-worksite-signalling-decree-2020/p-2b557b142f8cfaa1ada797d5 (context), walloon-worksite-signalling-decree-2020/p-f70259084ced33af36e87607 (cited), walloon-worksite-signalling-decree-2020/p-70e9d5bce4b787b270be14a3 (cited), walloon-worksite-signalling-decree-2020/p-dd0a394e64a459594b089656 (context), road-works-signalling-ministerial-decree-1999/p-014272819fa285710ce01f69 (context), road-works-signalling-ministerial-decree-1999/p-63e386793d173c824a48ba9a (cited), road-works-signalling-ministerial-decree-1999/p-892c0176aadac9ec6fd7e0b9 (context), road-works-signalling-ministerial-decree-1999/p-453252e6a5562c611f3f53e4 (context), road-works-signalling-ministerial-decree-1999/p-a5189d61b69a91c56a96fb0a (cited), road-works-signalling-ministerial-decree-1999/p-d0d4966b031a62883b1dc4cb (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3542c389-c084-4df9-a32a-0d201cca37d3","kind":"obligation","title":"Ministerial decree of 7 May 1999 on signalling works, art. 4.1 (category 3 works that strongly hinder traffic, roads of at most 50 km/h; Gazette 21 May 1999; repealed for the Walloon Region from 1 March 2021, save the transitional rule of art. 73 of the Walloon government decree of 16 December 2020): A31 about 150 m before the works (the distance may be adapted to the layout, the A31 then completed by a type I additional panel), optional F79-F85 signs, a 30 km/h C43 where the layout requires it, and optionally the type I annex 3 device; an annex 4 barrier topped by a D1 sign with its lower edge at least 1.50 m above the ground and an amber flashing light, with at least three amber flashing lights at most 1 m apart; cones by day in line with a barrier that leaves access open; a C1 sign at the far end where traffic is one-way and a C3 sign at each end where it is forbidden in both directions; type II annex 2 lateral beacons at most 30 m apart lit with white or yellowish lamps (cones at least 0.40 m high); F47 at most 25 m beyond the end","jurisdiction":"BE","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-e7c965988ff729d493b9bad5","quote":"Art. 4. Chantiers de 3ème catégorie."},{"id":"e2","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-2370dc931f62dac1d304ba39","quote":"- à la 3ème catégorie, les chantiers établis sur les voies publiques où"},{"id":"e3","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-2370dc931f62dac1d304ba39","quote":"la vitesse maximale autorisée est inférieure ou égale à 50 km/h;"},{"id":"e4","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-e7c965988ff729d493b9bad5","quote":"4.1. Chantiers gênant fortement la circulation."},{"id":"e5","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-e7c965988ff729d493b9bad5","quote":"telle qu’au moins une bande ou la largeur d’une bande de circulation"},{"id":"e6","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-e7c965988ff729d493b9bad5","quote":"a) Le signal A31 est placé à environ 150 m du dispositif placé à"},{"id":"e7","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-e7c965988ff729d493b9bad5","quote":"Cette distance peut être adaptée à la disposition des lieux; dans ce"},{"id":"e8","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-e7c965988ff729d493b9bad5","quote":"cas, ce signal est complété par un panneau additionnel du type I de"},{"id":"e9","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-e7c965988ff729d493b9bad5","quote":"b) Il peut être fait usage des signaux du modèle F79 à F85."},{"id":"e10","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-e7c965988ff729d493b9bad5","quote":"c) Si la disposition des lieux l’exige, un signal C43 limitant la vitesse"},{"id":"e11","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-e7c965988ff729d493b9bad5","quote":"à 30 km/h peut être placé."},{"id":"e12","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-e7c965988ff729d493b9bad5","quote":"d) Le dispositif du type I de l’annexe 3 au présent arrêté peut être"},{"id":"e13","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-e7c965988ff729d493b9bad5","quote":"placé. Dans ce cas, les signaux A31 et C43 sont incorporés dans ce"},{"id":"e14","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-29eacceba3dda7c1ce469a24","quote":"a) Un dispositif de l’annexe 4 au présent arrêté est placé au début du"},{"id":"e15","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-29eacceba3dda7c1ce469a24","quote":"Un signal D1 dont la flèche est inclinée à environ 45° vers le sol est"},{"id":"e16","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-29eacceba3dda7c1ce469a24","quote":"placé au-dessus de la barrière; son bord inférieur se trouve au moins à"},{"id":"e17","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-29eacceba3dda7c1ce469a24","quote":"1,50 m du sol. Un feu jaune-orange clignotant est placé au-dessus de ce"},{"id":"e18","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-29eacceba3dda7c1ce469a24","quote":"sont fixés à une distance maximale d’un mètre l’un de l’autre. Le"},{"id":"e19","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-29eacceba3dda7c1ce469a24","quote":"nombre de feux ne peut être inférieur à trois."},{"id":"e20","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-29eacceba3dda7c1ce469a24","quote":"b) Si pour une raison quelconque, la barrière n’empêche pas"},{"id":"e21","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-29eacceba3dda7c1ce469a24","quote":"soustraite à la circulation, des cônes de trafic sont placés pendant le jour"},{"id":"e22","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-29eacceba3dda7c1ce469a24","quote":"dans le prolongement de la barrière afin d’indiquer efficacement toute"},{"id":"e23","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-29eacceba3dda7c1ce469a24","quote":"c) Si la circulation n’est autorisée que dans un seul sens sur la partie"},{"id":"e24","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-29eacceba3dda7c1ce469a24","quote":"même partie de la chaussée, est surmontée en son milieu par un signal"},{"id":"e25","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-26b5d3a4b167b4d65171631b","quote":"C1 dont le bord inférieur se trouve au moins à 1,50 m du sol. Un feu"},{"id":"e26","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-26b5d3a4b167b4d65171631b","quote":"d) Si l’emplacement du chantier est tel que la circulation est interdite"},{"id":"e27","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-26b5d3a4b167b4d65171631b","quote":"extrémités du chantier sera surmonté en son milieu par un signal C3"},{"id":"e28","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-26b5d3a4b167b4d65171631b","quote":"e) Le dispositif visé sous a) peut être remplacé ou complété par le"},{"id":"e29","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-26b5d3a4b167b4d65171631b","quote":"dispositif du type I de l’annexe 3 au présent arrêté sur lequel le signal"},{"id":"e30","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-26b5d3a4b167b4d65171631b","quote":"Le balisage latéral est réalisé par un des dispositifs du type II de"},{"id":"e31","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-26b5d3a4b167b4d65171631b","quote":"S’il est fait usage de cônes de trafic, ils ont une hauteur minimale de"},{"id":"e32","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-26b5d3a4b167b4d65171631b","quote":"Ces dispositifs de balisage sont espacés au maximum de 30 m; ils"},{"id":"e33","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-23aa6f252b711503fac6d435","quote":"sont pourvus d’un éclairage réalisé au moyen de lampes de couleur"},{"id":"e34","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-23aa6f252b711503fac6d435","quote":"blanche ou jaunâtre."},{"id":"e35","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-23aa6f252b711503fac6d435","quote":"a) Le signal F47 et les signaux de fin d’interdiction sont placés à 25 m"},{"id":"e36","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-23aa6f252b711503fac6d435","quote":"au maximum au-delà de la fin du chantier, ou après le dernier dispositif"},{"id":"e37","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-26b5d3a4b167b4d65171631b","quote":"complété, éventuellement, par le panneau additionnel ″EXCEPTE"},{"id":"e38","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-bea96af5bada3677ddad4c53","quote":"16 DECEMBER 2020. - Besluit van de Waalse Regering betreffende het signaleren van werken"},{"id":"e39","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-f70259084ced33af36e87607","quote":"Het ministerieel besluit van 7 mei 1999 betreffende het signaleren van werken en verkeersbelemmeringen op de openbare weg wordt opgeheven."},{"id":"e40","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-70e9d5bce4b787b270be14a3","quote":"Art. 73. Dit besluit treedt in werking op 1 maart 2021."},{"id":"e41","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-70e9d5bce4b787b270be14a3","quote":"Bij wijze van overgangsmaatregel kunnen voor de toelatingen die overeenkomstig artikel 78.1.1. van de Wegcode of artikel 10, § 2, van het decreet van 19 december 2007 zijn afgeleverd vóór de inwerkingtreding van dit besluit, de signalisatie van werken, met uitzondering van werken van 1e categorie, worden geplaatst overeenkomstig het ministerieel besluit van 7 mei 1999"},{"id":"e42","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-63e386793d173c824a48ba9a","quote":"opgeheven voor het Waalse Gewest bij BWG 2020-12-16/26, art. 72, 002; Inwerkingtreding : 01-03-2021"},{"id":"e43","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-a5189d61b69a91c56a96fb0a","quote":"Art. 13. Dit besluit treedt in werking de eerste dag van de tweede maand na die waarin het is bekendgemaakt in het Belgisch Staatsblad, met uitzondering van de artikelen 3 tot en met 7, die in werking treden de eerste dag van de vijfde maand na die waarin zij zijn bekendgemaakt in het Belgisch Staatsblad."},{"id":"e44","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-63e386793d173c824a48ba9a","quote":"Publicatie: 21 mei 1999"},{"id":"e45","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-26b5d3a4b167b4d65171631b","quote":"bord inférieur de ce signal se trouve au moins à 1,50 m du sol. Un feu"}],"actor":{"text":"Whoever signals category 3 works (public roads where the maximum authorised speed is at most 50 km/h) that strongly hinder traffic. In the Walloon Region only under the transitional rule of art. 73, second paragraph, of the Walloon government decree of 16 December 2020 (see the territorial condition).","evidenceIds":["e1","e2","e3","e4","e39","e41"]},"action":{"text":"Place the advance, start, lateral and end signalling of art. 4.1.","evidenceIds":["e6","e14","e30","e35"]},"conditions":[{"text":"Territorial scope: the Walloon government decree of 16 December 2020 repeals this ministerial decree (art. 72) from 1 March 2021 (art. 73, first paragraph); the Justel consolidation records the repeal for the Walloon Region. In the Walloon Region the rule therefore applies from that date only under the transitional rule of art. 73, second paragraph: for authorisations issued before 1 March 2021 under art. 78.1.1 of the Road Code or art. 10, § 2, of the decree of 19 December 2007, the signalling of works other than category 1 works may still be placed under this ministerial decree. Force in the Flemish and Brussels-Capital Regions on the current date was not verified.","evidenceIds":["e38","e39","e40","e41","e42"]},{"text":"Strongly hindering works take, at any point, at least one traffic lane or the width of one lane from traffic on the carriageway (art. 4.1).","evidenceIds":["e4","e5"]},{"text":"The A31 distance may be adapted to the layout of the place; the A31 sign is then completed by a type I additional panel of annex 1 (art. 4.1.1 a). Signs of models F79 to F85 may be used (art. 4.1.1 b). A C43 sign limiting the speed to 30 km/h may be placed where the layout of the place requires it (art. 4.1.1 c). The type I device of annex 3 may be placed, the A31 and C43 signs then being incorporated in it (art. 4.1.1 d).","evidenceIds":["e6","e7","e8","e9","e10","e11","e12","e13"]},{"text":"Where for any reason the barrier does not wholly prevent access to the carriageway or to its closed part, traffic cones are placed by day in line with the barrier to show the whole part of the public road made inaccessible (art. 4.1.2 b).","evidenceIds":["e20","e21","e22"]},{"text":"Where traffic may use the remaining part of the carriageway in one direction only, the barrier at the opposite end of the works carries in its middle a C1 sign with its lower edge at least 1.50 m above the ground and an amber flashing light above it (art. 4.1.2 c).","evidenceIds":["e23","e24","e25"]},{"text":"Where traffic is forbidden in both directions on the carriageway, the barrier at each end of the works carries in its middle a C3 sign, possibly completed by the additional panel \"except local traffic\" of type II of annex 1, with its lower edge at least 1.50 m above the ground and an amber flashing light above it (art. 4.1.2 d).","evidenceIds":["e26","e27","e37","e45"]},{"text":"The annex 4 barrier may be replaced or completed by the type I device of annex 3 carrying the D1 sign (art. 4.1.2 e).","evidenceIds":["e28","e29"]}],"timing":[{"text":"Art. 4 entered into force on 1 October 1999: arts. 3 to 7 enter into force on the first day of the fifth month after the month of their publication in the Gazette of 21 May 1999, the rest of the decree on the first day of the second month, 1 July 1999 (art. 13).","evidenceIds":["e43","e44"]}],"quantities":[{"text":"A31 about 150 m from the device placed where the works begin.","evidenceIds":["e6"]},{"text":"Start barrier (annex 4): D1 sign with its arrow at about 45° towards the ground and its lower edge at least 1.50 m above the ground, an amber flashing light above it; amber flashing lights over the whole width of the barrier at most 1 m apart, at least three.","evidenceIds":["e14","e15","e16","e17","e18","e19"]},{"text":"Lateral signalling with one of the type II devices of annex 2, at most 30 m apart and lit with white or yellowish lamps; traffic cones, if used, at least 0.40 m high.","evidenceIds":["e30","e31","e32","e33","e34"]},{"text":"F47 and end-of-prohibition signs at most 25 m beyond the end of the works or after the last beacon.","evidenceIds":["e35","e36"]}],"limitations":["Source: Official Gazette of 21 May 1999 (gazette-1999-05-21-works-signalling-annexes, archived PDF of the whole issue). The Poppler layout extraction prints the French and Dutch columns side by side on one line, so each quotation is a fragment of one column; both language versions are authentic. This is the wording as first published, not a consolidated text.","The Justel consolidation of the ministerial decree of 7 May 1999 (road-works-signalling-ministerial-decree-1999, text updated to 11 February 2021) shows the same wording with no later amendment, entry into force on 1 July 1999 for the decree as a whole (arts. 3 to 7 on 1 October 1999 under art. 13; see the timing) and a repeal for the Walloon Region from 1 March 2021. Per the regulatory register, art. 55 of the Flemish traffic regulation of 19 July 2024 takes the place of art. 78 of the 1975 Road Code from 1 June 2027 and whether this ministerial decree survives in Flanders is unknown; no Brussels replacement is saved. Force in each region on the current date was not verified. The jurisdiction field stays BE because it takes one value; the Walloon position is stated in the title, actor and territorial condition.","Annexes 1 to 4 (additional panels, beacons, signalling devices and the barrier) are drawings that the text extraction does not capture; the types they define (for example type I or II of annex 2) must be read in the original images.","The archived PDF is a whole Gazette issue that also holds individual appointments and company notices with personal data (an earlier copy pinned in the risk register); nothing from those pages is used here.","Passage p-2370dc931f62dac1d304ba39 (the category definitions of art. 1) lies outside the assigned packages and is cited as context. Art. 1 also says that where different speed limits apply on a road the highest is used to set the category. The name and telephone panel at most 50 m beyond the end (art. 4.1.4 b) is held in lk-00efb3a4-c598-43e2-b6bb-e27906eea4d5 and is not restated here; the art. 4.2 rules for works that hardly hinder traffic are in lk-f80510ad-fb4d-4aad-9b72-1e4fd31efd9c. Art. 6.3 applies art. 4 to category 5 daylight works on these roads (lk-76337821-244e-43b9-8ee9-336b82f17a63).","For Flie: a site record could carry, as the company's own entries, the works category, the signalling authorisation and the name and telephone number shown on the signalling panel; Flie should not decide the category, the distances or whether the signalling is sufficient, and the authorisation of the mayor or road authority may require more.","LR5 improvement 2026-12-24: split from the compound record lk-ff0353e4-f795-433e-9056-a28b80085b23, which two Opus final reviews (claude-w25-rev-a f1 and claude-w25-rev-b f1, package lp-9918b76082176e23948a22a2) found joined the art. 4.1 and art. 4.2 regimes with their own triggers and signalling sets; this record states the art. 4.1 signalling of strongly hindering category 3 works, with the cone, C1 and C3 rules and the annex 3 alternatives as conditions; the art. 4.2 rules are in lk-f80510ad-fb4d-4aad-9b72-1e4fd31efd9c. It also cites the archived Walloon government decree of 16 December 2020 (arts. 72 and 73) instead of calling it unarchived (claude-w25-rev-a f2, claude-w25-rev-b f2), adds the elements the original omitted (claude-w25-rev-a f3, claude-w25-rev-b f3) and gives 1 October 1999 as the commencement of art. 4 (claude-w25-rev-a f4). Quotations re-checked against the archived texts.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-ff0353e4-f795-433e-9056-a28b80085b23","evidenceIds":["e4"],"note":"Atomic successor: art. 4.1 (category 3 works that strongly hinder traffic)."}]}
```

## lk-7ed94721-551a-4644-9199-65122ff456a7

- inputSha256: `7050f13a80fe763608336169d0adf5427e3fca7185bd6bba3f2afad6ea13b7cb`
- dependencyDigests: `{}`
- passages: ores-gas-connection-regulation-2014/p-c5d4c5c2af0631f5aeed6dbb (context), ores-gas-connection-regulation-2014/p-d0d127b90871b35f057e8c1f (cited), ores-gas-connection-regulation-2014/p-5fda2126b1a9fa6c68cbafa4 (cited), ores-gas-connection-regulation-2014/p-172fe6b82095732212ead192 (context), ores-gas-connection-regulation-2014/p-8e71fdaee0dc722a1a8afc69 (context), ores-gas-connection-regulation-2014/p-afcd98fd8fa896f903c85aaa (cited), ores-gas-connection-regulation-2014/p-7e627905c13a74907da494c3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7ed94721-551a-4644-9199-65122ff456a7","kind":"obligation","title":"ORES gas connection regulation (2014), section III.b: in new buildings or buildings undergoing major renovation within the meaning of art. 26 § 3 of the Walloon gas decree that are occupied by several URDs, the meters are individual (save derogations under art. 26 § 3 of the decree) and placed grouped, save exceptions","jurisdiction":"BE-WAL","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-d0d127b90871b35f057e8c1f","quote":"Dans\nles immeubles neufs ou faisant l’objet de travaux de rénovation importants tels que définis par l’article\n26, §3 du décret et qui sont occupés par plusieurs URD, les dispositifs de comptage sont"},{"id":"e2","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-5fda2126b1a9fa6c68cbafa4","quote":"individualisés sauf dérogations visées à l’article 26 § 3 du Décret et placés groupés, sauf exceptions."},{"id":"e3","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-afcd98fd8fa896f903c85aaa","quote":"l’URD est le seul tenu et bénéficiaire des obligations et droits le concernant issus du\nprésent Règlement"}],"actor":{"text":"The text is passive ('sont individualisés … et placés groupés'); the URD, the only party bound by the regulation (section II), must accommodate the meters. Who prepares the building for this (for example a developer) is not stated.","evidenceIds":["e2","e3"]},"action":{"text":"In such buildings the meters are individual and placed grouped.","evidenceIds":["e1","e2"]},"conditions":[{"text":"New buildings, or buildings undergoing major renovation as defined by art. 26 § 3 of the decree, occupied by several URDs.","evidenceIds":["e1"]}],"exceptions":[{"text":"Derogations under art. 26 § 3 of the decree (individual meters) and unspecified exceptions (grouped placement).","evidenceIds":["e2"]}],"limitations":["Source: ORES 'Règlement de raccordement au réseau de distribution gaz' for connection capacity below 250 m³(n)/h, as approved by the CWaPE management committee on 24 April 2014 (erratum 16 May 2014), archived PDF SHA-256 6dceb5d8…; Poppler text extraction. These are distribution-system-operator connection conditions approved by the Walloon regulator, not legislation; they are subordinate to the Walloon gas technical regulation (R.T. Gaz, AGW of 12 July 2007), which prevails in case of conflict.","In-force status: the regulation says it may be adapted at any time with CWaPE approval and that a new version published on the ORES website replaces it. The archived CWaPE register of regulations and model contracts (cwape-regulations-and-contracts-register; agency page, not law, which refers to events of November 2026) lists for all GRDs the 'Règlement Synergrid raccordement < 250 m³ (n)/h (distribution)' with approved version 24 April 2014, and states that the Walloon Government decree of 12 July 2007 (R.T. Gaz) entered into force on its publication in the Moniteur belge on 21 August 2007; the archived Wallex text of the R.T. Gaz (walloon-gas-distribution-technical-regulation-2007) shows 'En vigueur du 21/08/2007 au ...', with no end date. Whether a newer ORES version has been published on the ORES website, and whether the Wallex text includes every later amendment of the R.T. Gaz, was not checked.","'URD' (utilisateur du réseau de distribution) is the network user whose internal installation is connected, normally the building owner or occupant; a construction company is the URD only for its own premises and otherwise acts for the URD or owner, so the duties fall on the client unless the contract transfers them.","What counts as 'major renovation', and the derogations, follow art. 26 § 3 of the Walloon gas decree of 19 December 2002, which is not archived and stays unknown.","That the GRD supplies and installs the meter, sets its characteristics and owns it is a separate rule, stated in lk-816967d6-a455-4e38-bfe9-3ccab751dbcf.","ORES sheets G-02 (ores-gas-meter-location-g02) and G-04 (ores-gas-meter-room-g04) are archived and set the operator's detailed meter-location and meter-room prescriptions (not law); they are covered by their own records, for example lk-91c54c9c-bb98-4c92-b931-3dcf15e68ee2, lk-3e463c4f-0b35-480e-982b-90b278e96a69 and lk-e1d19b0a-c3f0-4941-b6ff-72203ff2d402.","LR5 improvement 2026-12-24: created as an atomic successor of lk-49a8f8ff-493b-4d3d-8696-fe8efaafe4ae (split after the final review claude-w25-rev-b, package lp-aecb2f40db32dc04ef1976df, found the record compound).","Research proposition only (PROPOSED, review null): not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-49a8f8ff-493b-4d3d-8696-fe8efaafe4ae","evidenceIds":["e1","e2","e3"],"note":"Atomic successor: III.b, individual grouped meters in new or majorly renovated multi-URD buildings."}]}
```

## lk-816967d6-a455-4e38-bfe9-3ccab751dbcf

- inputSha256: `43fdb45df25c970af206acc00a9353254e81b54eefb3fd236011cdf123df6999`
- dependencyDigests: `{}`
- passages: walloon-gas-distribution-technical-regulation-2007/p-6ca86ab37df72c48644c78e7 (context), walloon-gas-distribution-technical-regulation-2007/p-c85a77715609cc02910da397 (cited), walloon-gas-distribution-technical-regulation-2007/p-e846265266ea120f5f6d2e20 (cited), walloon-gas-distribution-technical-regulation-2007/p-54273c0d913d9076a1d1e516 (context), ores-gas-connection-regulation-2014/p-c5d4c5c2af0631f5aeed6dbb (context), ores-gas-connection-regulation-2014/p-d0d127b90871b35f057e8c1f (cited), ores-gas-connection-regulation-2014/p-5fda2126b1a9fa6c68cbafa4 (context), ores-gas-connection-regulation-2014/p-58a6bc8b1d19e2083b736af4 (context), ores-gas-connection-regulation-2014/p-c97651b46759f330a4fc97fa (cited), ores-gas-connection-regulation-2014/p-ff3a578d47db1e14c5b70071 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-816967d6-a455-4e38-bfe9-3ccab751dbcf","kind":"obligation","title":"Metering device of a Walloon gas connection (ORES connections below 250 m³(n)/h): under the binding R.T. Gaz (Government decree of 12 July 2007) art. 137, the GRD alone may make metering devices available, place, extend, maintain and operate them on its distribution network and, unless the parties agree otherwise, owns the metering device; the ORES gas connection regulation (2014), section III.b (operator conditions approved by CWaPE, not law), adds that the meter, which conforms to the requirements of the European directives and the Belgian legislation transposing them, is supplied and installed by the GRD, which sets its characteristics","jurisdiction":"BE-WAL","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"walloon-gas-distribution-technical-regulation-2007","passageId":"p-c85a77715609cc02910da397","quote":"§1er. Le GRD est, pour le réseau de distribution où il est établi comme gestionnaire, le seul fondé à mettre des dispositifs de comptage à disposition, à les placer, à les étendre, à les entretenir et à les exploiter, sur son réseau de distribution."},{"id":"e2","sourceId":"walloon-gas-distribution-technical-regulation-2007","passageId":"p-e846265266ea120f5f6d2e20","quote":"§2. Sauf convention contraire entre les parties, le GRD est propriétaire du dispositif de comptage."},{"id":"e3","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-d0d127b90871b35f057e8c1f","quote":"Le volume de gaz prélevé est enregistré par un dispositif de comptage, conforme aux exigences\nimposées par les directives européennes et la législation belge transposant ces directives, qui est fourni\net installé par le GRD qui en fixe les caractéristiques et en a la propriété."},{"id":"e4","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-d0d127b90871b35f057e8c1f","quote":"Le GRD ou la personne qu’il désigne est, pour le réseau de distribution où il est établi comme\ngestionnaire, le seul fondé à mettre des équipements de mesure à disposition, à les placer, à les\nétendre, à les entretenir et à les exploiter."},{"id":"e5","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-c97651b46759f330a4fc97fa","quote":"Sauf dérogation contractuelle, le GRD est exclusivement propriétaire du raccordement jusqu’au et y\ncompris le dispositif de comptage."}],"actor":{"text":"The GRD (distribution system operator); under ORES III.b also a person it designates.","evidenceIds":["e1","e4"]},"action":{"text":"Supplies and installs the metering device, sets its characteristics, and alone makes metering devices available, places, extends, maintains and operates them on its network.","evidenceIds":["e1","e3","e4"]},"conditions":[{"text":"The meter conforms to the requirements of the European directives and the Belgian legislation transposing them (ORES III.b).","evidenceIds":["e3"]}],"exceptions":[{"text":"Ownership: the GRD owns the metering device unless the parties agree otherwise (R.T. Gaz art. 137 § 2); ORES IV.a likewise makes the GRD exclusive owner of the connection up to and including the meter save contractual derogation, although the III.b sentence states the GRD's ownership without that proviso.","evidenceIds":["e2","e3","e5"]}],"limitations":["Source: ORES 'Règlement de raccordement au réseau de distribution gaz' for connection capacity below 250 m³(n)/h, as approved by the CWaPE management committee on 24 April 2014 (erratum 16 May 2014), archived PDF SHA-256 6dceb5d8…; Poppler text extraction. These are distribution-system-operator connection conditions approved by the Walloon regulator, not legislation; they are subordinate to the Walloon gas technical regulation (R.T. Gaz, AGW of 12 July 2007), which prevails in case of conflict.","In-force status: the regulation says it may be adapted at any time with CWaPE approval and that a new version published on the ORES website replaces it. The archived CWaPE register of regulations and model contracts (cwape-regulations-and-contracts-register; agency page, not law, which refers to events of November 2026) lists for all GRDs the 'Règlement Synergrid raccordement < 250 m³ (n)/h (distribution)' with approved version 24 April 2014, and states that the Walloon Government decree of 12 July 2007 (R.T. Gaz) entered into force on its publication in the Moniteur belge on 21 August 2007; the archived Wallex text of the R.T. Gaz (walloon-gas-distribution-technical-regulation-2007) shows 'En vigueur du 21/08/2007 au ...', with no end date. Whether a newer ORES version has been published on the ORES website, and whether the Wallex text includes every later amendment of the R.T. Gaz, was not checked.","'URD' (utilisateur du réseau de distribution) is the network user whose internal installation is connected, normally the building owner or occupant; a construction company is the URD only for its own premises and otherwise acts for the URD or owner, so the duties fall on the client unless the contract transfers them.","Binding text: the Walloon Government decree of 12 July 2007 on the technical regulation for gas distribution networks (R.T. Gaz), archived as walloon-gas-distribution-technical-regulation-2007 (Wallex web text, French); whether it includes every later amendment was not verified. The ORES regulation is subordinate to it; where the two differ, the R.T. Gaz text leads and the ORES wording is stated only as an operator condition. R.T. Gaz art. 137 § 1 does not mention a person designated by the GRD.","The GRD's ownership of the connection up to and including the meter (ORES IV.a) and its exclusive right to work on its part of the connection are also stated in the active record lk-fe9afb9e-e9f8-4ff8-bbe8-10d68b9bed4a; the twin rule for connections of 250 m³(n)/h or more is in lk-e0a7f45e-d539-41e1-9e9b-1129ffc02e79. This record holds the meter-specific rule of ORES III.b and R.T. Gaz art. 137.","LR5 improvement 2026-12-24: created as an atomic successor of lk-49a8f8ff-493b-4d3d-8696-fe8efaafe4ae (split after the final review claude-w25-rev-b, package lp-aecb2f40db32dc04ef1976df, found the record compound).","Research proposition only (PROPOSED, review null): not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-49a8f8ff-493b-4d3d-8696-fe8efaafe4ae","evidenceIds":["e3"],"note":"Atomic successor: III.b, the meter supplied, installed and owned by the GRD."}]}
```

## lk-f80510ad-fb4d-4aad-9b72-1e4fd31efd9c

- inputSha256: `492abee06f1e3d9649846b1580669f503e9c3636f807bd7387fd614d2eb434a3`
- dependencyDigests: `{}`
- passages: gazette-1999-05-21-works-signalling-annexes/p-5fb78e4aabd41adbba7c7986 (context), gazette-1999-05-21-works-signalling-annexes/p-e7c965988ff729d493b9bad5 (cited), gazette-1999-05-21-works-signalling-annexes/p-29eacceba3dda7c1ce469a24 (context), gazette-1999-05-21-works-signalling-annexes/p-a5af106413a10011a784f2ca (context), gazette-1999-05-21-works-signalling-annexes/p-2370dc931f62dac1d304ba39 (cited), gazette-1999-05-21-works-signalling-annexes/p-110b1d121225e73ac5693b8f (context), gazette-1999-05-21-works-signalling-annexes/p-26b5d3a4b167b4d65171631b (context), gazette-1999-05-21-works-signalling-annexes/p-23aa6f252b711503fac6d435 (cited), gazette-1999-05-21-works-signalling-annexes/p-5e3eb4f14cb9ba3f295718ef (cited), gazette-1999-05-21-works-signalling-annexes/p-1a298527228db7e6bd4c7a08 (cited), gazette-1999-05-21-works-signalling-annexes/p-f3114b3d29009e609fb30c25 (cited), gazette-1999-05-21-works-signalling-annexes/p-2d82e6bc6c0281869adb73c7 (context), walloon-worksite-signalling-decree-2020/p-e0300e295946f19451555156 (context), walloon-worksite-signalling-decree-2020/p-bea96af5bada3677ddad4c53 (cited), walloon-worksite-signalling-decree-2020/p-5fe4e9e3c0092a901385962c (context), walloon-worksite-signalling-decree-2020/p-2b557b142f8cfaa1ada797d5 (context), walloon-worksite-signalling-decree-2020/p-f70259084ced33af36e87607 (cited), walloon-worksite-signalling-decree-2020/p-70e9d5bce4b787b270be14a3 (cited), walloon-worksite-signalling-decree-2020/p-dd0a394e64a459594b089656 (context), road-works-signalling-ministerial-decree-1999/p-014272819fa285710ce01f69 (context), road-works-signalling-ministerial-decree-1999/p-63e386793d173c824a48ba9a (cited), road-works-signalling-ministerial-decree-1999/p-892c0176aadac9ec6fd7e0b9 (context), road-works-signalling-ministerial-decree-1999/p-453252e6a5562c611f3f53e4 (context), road-works-signalling-ministerial-decree-1999/p-a5189d61b69a91c56a96fb0a (cited), road-works-signalling-ministerial-decree-1999/p-d0d4966b031a62883b1dc4cb (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f80510ad-fb4d-4aad-9b72-1e4fd31efd9c","kind":"obligation","title":"Ministerial decree of 7 May 1999 on signalling works, art. 4.2 (category 3 works that hardly hinder traffic, roads of at most 50 km/h; Gazette 21 May 1999; repealed for the Walloon Region from 1 March 2021, save the transitional rule of art. 73 of the Walloon government decree of 16 December 2020): A31 about 150 m before the works (the distance may be adapted to the layout, the A31 then completed by a type I additional panel), optional F79-F85 signs, a 30 km/h C43 where the layout requires it, and optionally the type I annex 3 device; an annex 4 device with at least three amber flashing lights at most 1.00 m apart, topped by a D1 sign with its lower edge at least 1.50 m above the ground and an amber flashing light only where at least part of the works is on the carriageway; type II annex 2 lateral beacons at most 30 m apart lit with white or yellowish lamps (cones at least 0.40 m high); a corridor of at least 1.50 m or 2 m (exceptionally 1 m) where pedestrians, cyclists and moped riders must use the carriageway; F47 at most 25 m beyond the end","jurisdiction":"BE","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-e7c965988ff729d493b9bad5","quote":"Art. 4. Chantiers de 3ème catégorie."},{"id":"e2","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-2370dc931f62dac1d304ba39","quote":"- à la 3ème catégorie, les chantiers établis sur les voies publiques où"},{"id":"e3","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-2370dc931f62dac1d304ba39","quote":"la vitesse maximale autorisée est inférieure ou égale à 50 km/h;"},{"id":"e4","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-23aa6f252b711503fac6d435","quote":"4.2. Chantiers gênant peu la circulation."},{"id":"e5","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-23aa6f252b711503fac6d435","quote":"telle que moins d’une bande ou moins de la largeur d’une bande de"},{"id":"e6","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-23aa6f252b711503fac6d435","quote":"sont établis en dehors de la chaussée mais qui influencent la circulation"},{"id":"e7","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-23aa6f252b711503fac6d435","quote":"a) Le signal A31 est placé à environ 150 m du dispositif placé à"},{"id":"e8","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-5e3eb4f14cb9ba3f295718ef","quote":"Cette distance peut être adaptée à la disposition des lieux; dans ce"},{"id":"e9","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-5e3eb4f14cb9ba3f295718ef","quote":"cas, ce signal est complété par un panneau additionnel du type I de"},{"id":"e10","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-5e3eb4f14cb9ba3f295718ef","quote":"b) Il peut être fait usage de signaux du modèle F79 à F85."},{"id":"e11","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-5e3eb4f14cb9ba3f295718ef","quote":"c) Si la disposition des lieux l’exige, un signal C43 limitant la vitesse"},{"id":"e12","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-5e3eb4f14cb9ba3f295718ef","quote":"à 30 km/h peut être placé."},{"id":"e13","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-5e3eb4f14cb9ba3f295718ef","quote":"d) Le dispositif du type I de l’annexe 3 au présent arrêté peut être"},{"id":"e14","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-5e3eb4f14cb9ba3f295718ef","quote":"placé. Dans ce cas, les signaux A31 et C43 sont incorporés dans ce"},{"id":"e15","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-5e3eb4f14cb9ba3f295718ef","quote":"Un dispositif de l’annexe 4 au présent arrêté est placé au début du"},{"id":"e16","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-5e3eb4f14cb9ba3f295718ef","quote":"Si une partie du chantier au moins est aménagée sur la chaussée, un"},{"id":"e17","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-5e3eb4f14cb9ba3f295718ef","quote":"signal D1 dont la flèche est inclinée à environ 45° vers le sol est placé"},{"id":"e18","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-5e3eb4f14cb9ba3f295718ef","quote":"au-dessus du dispositif; son bord inférieur se trouve au moins à 1,50 m"},{"id":"e19","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-5e3eb4f14cb9ba3f295718ef","quote":"du sol. Un feu jaune-orange clignotant est placé au-dessus de ce signal."},{"id":"e20","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-1a298527228db7e6bd4c7a08","quote":"sont fixés à une distance maximale de 1,00 m l’un de l’autre. Le nombre"},{"id":"e21","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-1a298527228db7e6bd4c7a08","quote":"de feux ne peut être inférieur à trois."},{"id":"e22","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-1a298527228db7e6bd4c7a08","quote":"Le dispositif peut être remplacé ou complété par un dispositif du"},{"id":"e23","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-1a298527228db7e6bd4c7a08","quote":"type I de l’annexe 3 au présent arrêté sur lequel le signal D1 est apposé."},{"id":"e24","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-1a298527228db7e6bd4c7a08","quote":"a) Le balisage latéral est réalisé par un des dispositifs du type II de"},{"id":"e25","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-1a298527228db7e6bd4c7a08","quote":"S’il est fait usage de cônes de trafic, ils ont une hauteur minimale de"},{"id":"e26","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-1a298527228db7e6bd4c7a08","quote":"Ces dispositifs de balisage sont espacés au maximum de 30 m; ils"},{"id":"e27","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-1a298527228db7e6bd4c7a08","quote":"sont pourvus d’un éclairage réalisé au moyen de lampes de couleur"},{"id":"e28","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-1a298527228db7e6bd4c7a08","quote":"blanche ou jaunâtre."},{"id":"e29","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-1a298527228db7e6bd4c7a08","quote":"b) Si l’emplacement du chantier oblige les piétons et les conducteurs"},{"id":"e30","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-1a298527228db7e6bd4c7a08","quote":"de bicyclettes et de cyclomoteurs à deux roues de quitter le trottoir ou"},{"id":"e31","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-1a298527228db7e6bd4c7a08","quote":"la piste cyclable et de circuler sur la chaussée, un couloir est aménagé"},{"id":"e32","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-1a298527228db7e6bd4c7a08","quote":"- d’au moins 1,50 m lorsqu’une seule de ces catégories d’usagers doit"},{"id":"e33","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-f3114b3d29009e609fb30c25","quote":"- d’au moins 2 m lorsque tant les piétons que les cyclistes et les"},{"id":"e34","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-f3114b3d29009e609fb30c25","quote":"Lorsque dans des circonstances exceptionnelles des lieux, cela n’est pas"},{"id":"e35","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-f3114b3d29009e609fb30c25","quote":"possible, la largeur du couloir peut être réduite à 1 m."},{"id":"e36","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-f3114b3d29009e609fb30c25","quote":"Dans ce cas :"},{"id":"e37","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-f3114b3d29009e609fb30c25","quote":"est réalisé et éclairé conformément aux dispositions du a) ci-dessus;"},{"id":"e38","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-f3114b3d29009e609fb30c25","quote":"réalisé sur toute la longueur, soit par un dispositif suffisamment rigide,"},{"id":"e39","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-f3114b3d29009e609fb30c25","quote":"soit par un filet de protection, et éclairé de manière adéquate."},{"id":"e40","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-f3114b3d29009e609fb30c25","quote":"a) Le signal F47 et les signaux de fin d’interdiction sont placés à 25 m"},{"id":"e41","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-f3114b3d29009e609fb30c25","quote":"au maximum au-delà de la fin du chantier ou après le dernier dispositif"},{"id":"e42","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-bea96af5bada3677ddad4c53","quote":"16 DECEMBER 2020. - Besluit van de Waalse Regering betreffende het signaleren van werken"},{"id":"e43","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-f70259084ced33af36e87607","quote":"Het ministerieel besluit van 7 mei 1999 betreffende het signaleren van werken en verkeersbelemmeringen op de openbare weg wordt opgeheven."},{"id":"e44","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-70e9d5bce4b787b270be14a3","quote":"Art. 73. Dit besluit treedt in werking op 1 maart 2021."},{"id":"e45","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-70e9d5bce4b787b270be14a3","quote":"Bij wijze van overgangsmaatregel kunnen voor de toelatingen die overeenkomstig artikel 78.1.1. van de Wegcode of artikel 10, § 2, van het decreet van 19 december 2007 zijn afgeleverd vóór de inwerkingtreding van dit besluit, de signalisatie van werken, met uitzondering van werken van 1e categorie, worden geplaatst overeenkomstig het ministerieel besluit van 7 mei 1999"},{"id":"e46","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-63e386793d173c824a48ba9a","quote":"opgeheven voor het Waalse Gewest bij BWG 2020-12-16/26, art. 72, 002; Inwerkingtreding : 01-03-2021"},{"id":"e47","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-a5189d61b69a91c56a96fb0a","quote":"Art. 13. Dit besluit treedt in werking de eerste dag van de tweede maand na die waarin het is bekendgemaakt in het Belgisch Staatsblad, met uitzondering van de artikelen 3 tot en met 7, die in werking treden de eerste dag van de vijfde maand na die waarin zij zijn bekendgemaakt in het Belgisch Staatsblad."},{"id":"e48","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-63e386793d173c824a48ba9a","quote":"Publicatie: 21 mei 1999"}],"actor":{"text":"Whoever signals category 3 works (public roads where the maximum authorised speed is at most 50 km/h) that hardly hinder traffic. In the Walloon Region only under the transitional rule of art. 73, second paragraph, of the Walloon government decree of 16 December 2020 (see the territorial condition).","evidenceIds":["e1","e2","e3","e4","e43","e45"]},"action":{"text":"Place the advance, start, lateral and end signalling of art. 4.2.","evidenceIds":["e7","e15","e24","e40"]},"conditions":[{"text":"Territorial scope: the Walloon government decree of 16 December 2020 repeals this ministerial decree (art. 72) from 1 March 2021 (art. 73, first paragraph); the Justel consolidation records the repeal for the Walloon Region. In the Walloon Region the rule therefore applies from that date only under the transitional rule of art. 73, second paragraph: for authorisations issued before 1 March 2021 under art. 78.1.1 of the Road Code or art. 10, § 2, of the decree of 19 December 2007, the signalling of works other than category 1 works may still be placed under this ministerial decree. Force in the Flemish and Brussels-Capital Regions on the current date was not verified.","evidenceIds":["e42","e43","e44","e45","e46"]},{"text":"Hardly hindering works take, at any point, less than one lane or less than the width of one lane from traffic on the carriageway, or stand outside the carriageway but influence its traffic (art. 4.2).","evidenceIds":["e4","e5","e6"]},{"text":"The A31 distance may be adapted to the layout of the place; the A31 sign is then completed by a type I additional panel of annex 1 (art. 4.2.1 a). Signs of models F79 to F85 may be used (art. 4.2.1 b). A C43 sign limiting the speed to 30 km/h may be placed where the layout of the place requires it (art. 4.2.1 c). The type I device of annex 3 may be placed, the A31 and C43 signs then being incorporated in it (art. 4.2.1 d).","evidenceIds":["e7","e8","e9","e10","e11","e12","e13","e14"]},{"text":"The D1 sign with its arrow at about 45° towards the ground, its lower edge at least 1.50 m above the ground and an amber flashing light above it is placed above the start device only if at least part of the works is laid out on the carriageway (art. 4.2.2).","evidenceIds":["e16","e17","e18","e19"]},{"text":"The annex 4 device may be replaced or completed by the type I device of annex 3 carrying the D1 sign (art. 4.2.2).","evidenceIds":["e22","e23"]},{"text":"Where the works force pedestrians and riders of bicycles and two-wheeled mopeds to leave the pavement or cycle path and use the carriageway, a corridor is laid out along the works (art. 4.2.3 b). 'Dans ce cas' / 'In dit geval' (in that case) the separation between these users and other traffic is made and lit as the lateral signalling of a), and the separation from the works is made over the whole length by a sufficiently rigid device or a protective net and adequately lit; the text places these rules after the 1 m reduction and does not say whether 'that case' is every corridor or only that reduction.","evidenceIds":["e29","e30","e31","e36","e37","e38","e39"]}],"exceptions":[{"text":"Where in exceptional circumstances of the place the corridor width cannot be kept, it may be reduced to 1 m (art. 4.2.3 b).","evidenceIds":["e34","e35"]}],"timing":[{"text":"Art. 4 entered into force on 1 October 1999: arts. 3 to 7 enter into force on the first day of the fifth month after the month of their publication in the Gazette of 21 May 1999, the rest of the decree on the first day of the second month, 1 July 1999 (art. 13).","evidenceIds":["e47","e48"]}],"quantities":[{"text":"A31 about 150 m from the device placed where the works begin.","evidenceIds":["e7"]},{"text":"Start device (annex 4): amber flashing lights over the whole width of the barrier at most 1.00 m apart, at least three; where a D1 sign is required (see the conditions), its lower edge at least 1.50 m above the ground.","evidenceIds":["e15","e18","e20","e21"]},{"text":"Lateral signalling with one of the type II devices of annex 2, at most 30 m apart and lit with white or yellowish lamps; traffic cones, if used, at least 0.40 m high.","evidenceIds":["e24","e25","e26","e27","e28"]},{"text":"Corridor at least 1.50 m where only one of these categories of users must use it, at least 2 m where pedestrians, cyclists and moped riders must all use it.","evidenceIds":["e32","e33"]},{"text":"F47 and end-of-prohibition signs at most 25 m beyond the end of the works or after the last beacon.","evidenceIds":["e40","e41"]}],"limitations":["Source: Official Gazette of 21 May 1999 (gazette-1999-05-21-works-signalling-annexes, archived PDF of the whole issue). The Poppler layout extraction prints the French and Dutch columns side by side on one line, so each quotation is a fragment of one column; both language versions are authentic. This is the wording as first published, not a consolidated text.","The Justel consolidation of the ministerial decree of 7 May 1999 (road-works-signalling-ministerial-decree-1999, text updated to 11 February 2021) shows the same wording with no later amendment, entry into force on 1 July 1999 for the decree as a whole (arts. 3 to 7 on 1 October 1999 under art. 13; see the timing) and a repeal for the Walloon Region from 1 March 2021. Per the regulatory register, art. 55 of the Flemish traffic regulation of 19 July 2024 takes the place of art. 78 of the 1975 Road Code from 1 June 2027 and whether this ministerial decree survives in Flanders is unknown; no Brussels replacement is saved. Force in each region on the current date was not verified. The jurisdiction field stays BE because it takes one value; the Walloon position is stated in the title, actor and territorial condition.","Annexes 1 to 4 (additional panels, beacons, signalling devices and the barrier) are drawings that the text extraction does not capture; the types they define (for example type I or II of annex 2) must be read in the original images.","The archived PDF is a whole Gazette issue that also holds individual appointments and company notices with personal data (an earlier copy pinned in the risk register); nothing from those pages is used here.","Passage p-2370dc931f62dac1d304ba39 (the category definitions of art. 1) lies outside the assigned packages and is cited as context. Art. 1 also says that where different speed limits apply on a road the highest is used to set the category. The name and telephone panel at most 30 m beyond the end (art. 4.2.4 b) is held in lk-5f1676d3-256b-46be-a49b-90427d0fef67 and is not restated here; the art. 4.1 rules for works that strongly hinder traffic are in lk-3542c389-c084-4df9-a32a-0d201cca37d3. Art. 6.3 applies art. 4 to category 5 daylight works on these roads (lk-76337821-244e-43b9-8ee9-336b82f17a63).","For Flie: a site record could carry, as the company's own entries, the works category, the signalling authorisation and the name and telephone number shown on the signalling panel; Flie should not decide the category, the distances or whether the signalling is sufficient, and the authorisation of the mayor or road authority may require more.","LR5 improvement 2026-12-24: split from the compound record lk-ff0353e4-f795-433e-9056-a28b80085b23, which two Opus final reviews (claude-w25-rev-a f1 and claude-w25-rev-b f1, package lp-9918b76082176e23948a22a2) found joined the art. 4.1 and art. 4.2 regimes with their own triggers and signalling sets; this record states the art. 4.2 signalling of hardly hindering category 3 works, with the D1 sign only where part of the works is on the carriageway and the corridor of art. 4.2.3 b; the art. 4.1 rules are in lk-3542c389-c084-4df9-a32a-0d201cca37d3. It also cites the archived Walloon government decree of 16 December 2020 (arts. 72 and 73) instead of calling it unarchived (claude-w25-rev-a f2, claude-w25-rev-b f2), adds the elements the original omitted (claude-w25-rev-a f3, claude-w25-rev-b f3) and gives 1 October 1999 as the commencement of art. 4 (claude-w25-rev-a f4). Quotations re-checked against the archived texts.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-ff0353e4-f795-433e-9056-a28b80085b23","evidenceIds":["e4"],"note":"Atomic successor: art. 4.2 (category 3 works that hardly hinder traffic)."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### gazette-1999-05-21-works-signalling-annexes p-5fb78e4aabd41adbba7c7986 (context by lk-3542c389-c084-4df9-a32a-0d201cca37d3, lk-f80510ad-fb4d-4aad-9b72-1e4fd31efd9c)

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

### gazette-1999-05-21-works-signalling-annexes p-e7c965988ff729d493b9bad5 (cited by lk-3542c389-c084-4df9-a32a-0d201cca37d3, lk-f80510ad-fb4d-4aad-9b72-1e4fd31efd9c)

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

### gazette-1999-05-21-works-signalling-annexes p-29eacceba3dda7c1ce469a24 (cited by lk-3542c389-c084-4df9-a32a-0d201cca37d3, lk-f80510ad-fb4d-4aad-9b72-1e4fd31efd9c)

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

### gazette-1999-05-21-works-signalling-annexes p-a5af106413a10011a784f2ca (context by lk-3542c389-c084-4df9-a32a-0d201cca37d3, lk-f80510ad-fb4d-4aad-9b72-1e4fd31efd9c)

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

### gazette-1999-05-21-works-signalling-annexes p-2370dc931f62dac1d304ba39 (cited by lk-3542c389-c084-4df9-a32a-0d201cca37d3, lk-f80510ad-fb4d-4aad-9b72-1e4fd31efd9c)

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

### gazette-1999-05-21-works-signalling-annexes p-110b1d121225e73ac5693b8f (context by lk-3542c389-c084-4df9-a32a-0d201cca37d3, lk-f80510ad-fb4d-4aad-9b72-1e4fd31efd9c)

```text
distance d’environ 200 m; mogelijk is duidelijk te zien tot op een afstand van ongeveer 200 m;
- à la 6ème catégorie, les chantiers mobiles qui gênent momentané- - tot de 6e categorie, de mobiele werken die vanwege hun relatief lage
ment la circulation à cause de leur vitesse de déplacement faible ou verplaatsingssnelheid of vanwege hun veelvuldig stilstaan voor het
d’arrêts fréquents, dus à l’exécution de travaux. uitvoeren van werken slechts kortstondig het verkeer hinderen.
17810 MONITEUR BELGE — 21.05.1999 — BELGISCH STAATSBLAD
```

### gazette-1999-05-21-works-signalling-annexes p-26b5d3a4b167b4d65171631b (cited by lk-3542c389-c084-4df9-a32a-0d201cca37d3, lk-f80510ad-fb4d-4aad-9b72-1e4fd31efd9c)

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

### gazette-1999-05-21-works-signalling-annexes p-23aa6f252b711503fac6d435 (cited by lk-3542c389-c084-4df9-a32a-0d201cca37d3, lk-f80510ad-fb4d-4aad-9b72-1e4fd31efd9c)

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

### gazette-1999-05-21-works-signalling-annexes p-5e3eb4f14cb9ba3f295718ef (cited by lk-3542c389-c084-4df9-a32a-0d201cca37d3, lk-f80510ad-fb4d-4aad-9b72-1e4fd31efd9c)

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

### walloon-worksite-signalling-decree-2020 p-e0300e295946f19451555156 (context by lk-3542c389-c084-4df9-a32a-0d201cca37d3, lk-f80510ad-fb4d-4aad-9b72-1e4fd31efd9c)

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
Dossiernummer : 2020121626
Naar boven
Naar boven
```

### walloon-worksite-signalling-decree-2020 p-bea96af5bada3677ddad4c53 (cited by lk-3542c389-c084-4df9-a32a-0d201cca37d3, lk-f80510ad-fb4d-4aad-9b72-1e4fd31efd9c)

```text
Titel
2021040366
16 DECEMBER 2020. - Besluit van de Waalse Regering betreffende het signaleren van werken [...] op de openbare weg(NOTA : Raadpleging van vroegere versies vanaf 11-02-2021 en tekstbijwerking tot 18-11-2024)
Bron: Waalse Overheidsdienst
Publicatie: 11 februari 2021
Nummer: 2021040366
bladzijde: 13088
Dossiernummer: 2020-12-16/26
Inwerkingtreding : 1 maart 2021
Deze tekst wijzigt de volgende tekst:
1999014134
1 gearchiveerde versie
1 uitvoeringbesluit
```

### walloon-worksite-signalling-decree-2020 p-5fe4e9e3c0092a901385962c (context by lk-3542c389-c084-4df9-a32a-0d201cca37d3, lk-f80510ad-fb4d-4aad-9b72-1e4fd31efd9c)

```text
Inhoudstafel
HOOFDSTUK I. - Algemene bepalingen
```

### walloon-worksite-signalling-decree-2020 p-2b557b142f8cfaa1ada797d5 (context by lk-3542c389-c084-4df9-a32a-0d201cca37d3, lk-f80510ad-fb4d-4aad-9b72-1e4fd31efd9c)

```text
Artikel 45 is van toepassing wanneer de container zo geplaatst is dat de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen genoodzaakt zijn de rijbaan te volgen.
Een opschrift of een bord waarop in het geel, op een zwarte achtergrond, de naam staat van de verantwoordelijke voor de signalisatie en diens telefoonnummer, wordt aangebracht op één van de zijkanten van de container.
De bepalingen van de leden 1 tot 3 zijn niet van toepassing op de containers die op een parking geplaatst zijn die niet aan de rijbaan grenst en op de plaatsen waar ze het verkeer noch van de bestuurders noch van de voetgangers hinderen.
Als het niet meer mogelijk is om tot een afstand van ca. 200 m duidelijk te zien, worden containers en verkeersbelemmeringen met lampen aangegeven.
----------
(1)<BWG 2024-06-06/35, art. 31, 002; Inwerkingtreding : 28-11-2024>
HOOFDSTUK XX. - Slotbepalingen
```

### walloon-worksite-signalling-decree-2020 p-f70259084ced33af36e87607 (cited by lk-3542c389-c084-4df9-a32a-0d201cca37d3, lk-f80510ad-fb4d-4aad-9b72-1e4fd31efd9c)

```text
Art. 72. Het ministerieel besluit van 7 mei 1999 betreffende het signaleren van werken en verkeersbelemmeringen op de openbare weg wordt opgeheven.
```

### walloon-worksite-signalling-decree-2020 p-70e9d5bce4b787b270be14a3 (cited by lk-3542c389-c084-4df9-a32a-0d201cca37d3, lk-f80510ad-fb4d-4aad-9b72-1e4fd31efd9c)

```text
Art. 73. Dit besluit treedt in werking op 1 maart 2021.
Bij wijze van overgangsmaatregel kunnen voor de toelatingen die overeenkomstig artikel 78.1.1. van de Wegcode of artikel 10, § 2, van het decreet van 19 december 2007 zijn afgeleverd vóór de inwerkingtreding van dit besluit, de signalisatie van werken, met uitzondering van werken van 1e categorie, worden geplaatst overeenkomstig het ministerieel besluit van 7 mei 1999 betreffende het signaleren van werken en verkeersbelemmeringen op de openbare weg.
```

### walloon-worksite-signalling-decree-2020 p-dd0a394e64a459594b089656 (context by lk-3542c389-c084-4df9-a32a-0d201cca37d3, lk-f80510ad-fb4d-4aad-9b72-1e4fd31efd9c)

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

### road-works-signalling-ministerial-decree-1999 p-014272819fa285710ce01f69 (context by lk-3542c389-c084-4df9-a32a-0d201cca37d3, lk-f80510ad-fb4d-4aad-9b72-1e4fd31efd9c)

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

### road-works-signalling-ministerial-decree-1999 p-63e386793d173c824a48ba9a (cited by lk-3542c389-c084-4df9-a32a-0d201cca37d3, lk-f80510ad-fb4d-4aad-9b72-1e4fd31efd9c)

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

### road-works-signalling-ministerial-decree-1999 p-892c0176aadac9ec6fd7e0b9 (context by lk-3542c389-c084-4df9-a32a-0d201cca37d3, lk-f80510ad-fb4d-4aad-9b72-1e4fd31efd9c)

```text
Inhoudstafel
HOOFDSTUK I. - Signaleren van werken.
```

### road-works-signalling-ministerial-decree-1999 p-453252e6a5562c611f3f53e4 (context by lk-3542c389-c084-4df9-a32a-0d201cca37d3, lk-f80510ad-fb4d-4aad-9b72-1e4fd31efd9c)

```text
Art. 12. Voor de toelatingen, overeenkomstig artikel 78.1.1. van het koninklijk besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer, afgegeven voor de datum van de inwerkingtreding van dit besluit, mag de signalisatie voor de werken geplaatst worden zoals bepaald in het ministerieel besluit van 25 maart 1977 betreffende het signaleren van werken en verkeersbelemmeringen op de openbare weg, met uitzondering voor de werken van de 1ste categorie.
HOOFDSTUK V. - Inwerkingtreding.
```

### road-works-signalling-ministerial-decree-1999 p-a5189d61b69a91c56a96fb0a (cited by lk-3542c389-c084-4df9-a32a-0d201cca37d3, lk-f80510ad-fb4d-4aad-9b72-1e4fd31efd9c)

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

### road-works-signalling-ministerial-decree-1999 p-d0d4966b031a62883b1dc4cb (context by lk-3542c389-c084-4df9-a32a-0d201cca37d3, lk-f80510ad-fb4d-4aad-9b72-1e4fd31efd9c)

```text
Handtekening
Brussel, 7 mei 1999.
De Minister van Binnenlandse Zaken,
L. VAN DEN BOSSCHE
De Staatssecretaris voor Veiligheid,
J. PEETERS
```

### ores-gas-connection-regulation-2014 p-c5d4c5c2af0631f5aeed6dbb (context by lk-7ed94721-551a-4644-9199-65122ff456a7, lk-816967d6-a455-4e38-bfe9-3ccab751dbcf)

```text
le dépassement de la capacité de raccordement, le manquement aux lois du service public et aux
dispositions légales ou réglementaires qui ont un caractère d’ordre public ou visent la sécurité
publique.
III. DISPOSITIONS PREALABLES AU RACCORDEMENT
III.a. Type de raccordement
Le GRD définit, sur base des dispositions du R.T. GAZ et des caractéristiques du réseau existant, le
type de raccordement en fonction du débit de raccordement demandé.
Une même installation ne peut avoir plus d’un raccordement
Le débit du raccordement est défini de commun accord entre le GRD et l’URD dans les limites du seuil
de capacité fixé dans le R.T. Gaz. Les frais relatifs au raccordement sont définis notamment en fonction
du débit de raccordement demandé et à charge de l’URD.
Le tracé du raccordement en domaine privé ainsi que l’emplacement du dispositif de comptage est fixé
de commun accord sur proposition du GRD. A défaut de précision écrite il est normalement en ligne
droite et perpendiculaire à la voirie et devra tenir compte des exigences techniques résultant des
standards mis en application.
Le reste du tracé du raccordement, les emplacements et caractéristiques de ses pièces constitutives
sont choisis par le GRD de telle façon que la sécurité générale, la conservation, le fonctionnement
régulier des éléments constitutifs du raccordement et des accessoires soient assurés et que les relevés
de consommation, la surveillance, la vérification et l'entretien puissent se faire aisément.
En ce qui concerne le tracé des installations de raccordement sis sur son terrain, l’URD ou le détenteur
```

### ores-gas-connection-regulation-2014 p-d0d127b90871b35f057e8c1f (cited by lk-7ed94721-551a-4644-9199-65122ff456a7, lk-816967d6-a455-4e38-bfe9-3ccab751dbcf)

```text
des droits réels concernés sur le fonds est tenu de concéder au GRD, selon des modalités convenues
entre eux, les servitudes et/ou les droits de servitudes requis en vue d’assurer la pose et le maintien
utile des installations concernées.
Les modalités d’exécution et les délais de réalisation d’un raccordement ou d’une adaptation d’un
raccordement existant sont transmis à l’URD dans le cadre de l’offre qui lui est transmise. Pour
l’exécution des travaux de raccordement, le GRD respectera les modalités de l’offre acceptée par
l’URD.
III.b. Dispositifs de comptage
Tout point d’accès au réseau de distribution comporte un dispositif de comptage pour déterminer le
prélèvement de gaz en ce point d’accès au réseau de distribution. Le dispositif de comptage et les
données de comptage ont pour but de pouvoir réaliser la facturation des quantités d’énergies prélevées.
Le volume de gaz prélevé est enregistré par un dispositif de comptage, conforme aux exigences
imposées par les directives européennes et la législation belge transposant ces directives, qui est fourni
et installé par le GRD qui en fixe les caractéristiques et en a la propriété.
Le GRD ou la personne qu’il désigne est, pour le réseau de distribution où il est établi comme
gestionnaire, le seul fondé à mettre des équipements de mesure à disposition, à les placer, à les
étendre, à les entretenir et à les exploiter.
L’emplacement du dispositif de comptage est fixé de commun accord sur proposition du GRD. Dans
les immeubles neufs ou faisant l’objet de travaux de rénovation importants tels que définis par l’article
26, §3 du décret et qui sont occupés par plusieurs URD, les dispositifs de comptage sont
```

### ores-gas-connection-regulation-2014 p-5fda2126b1a9fa6c68cbafa4 (cited by lk-7ed94721-551a-4644-9199-65122ff456a7, lk-816967d6-a455-4e38-bfe9-3ccab751dbcf)

```text
individualisés sauf dérogations visées à l’article 26 § 3 du Décret et placés groupés, sauf exceptions.
Le local dans lequel le dispositif de comptage est installé doit respecter les dispositions légales,
normes et prescriptions.
L'endroit dans lequel le dispositif de comptage et le raccordement sont installés, doit rester sec, aéré,
ne pas être encombré de manière telle que cela rendrait l’accès aux installations dangereux ou
difficile.
L’URD veille à ce que le dispositif de comptage ne soit pas soumis à des chocs, vibrations,
manipulations, températures extrêmes, à une humidité excessive et, en général, à tout ce qui peut lui
porter préjudice ou occasionner des dérangements ou dégradations.
L’URD ou le propriétaire de l'immeuble a la garde des scellés placés sur le dispositif de comptage. Il
avise le GRD dans le plus bref délai de toutes dégradations ou anomalies qu'il constaterait.
Tout utilisateur final raccordé au réseau du GRD a le droit d'exiger, à ses frais et selon les tarifs
applicables du GRD, l’installation d’un dispositif de comptage individuel agréé par le GRD.
Dans le respect de la législation en vigueur l’URD qui a reçu un compteur à budget ne pourra pas
demander au GRD de le remplacer par un compteur normal, sauf s’il paye les frais y afférents.
Néanmoins, dans le respect de la législation en vigueur il pourra, dans la mesure où il aura réglé sa
dette à l’égard de son Fournisseur, demander au GRD de mettre hors service le module « compteur à
budget » du compteur concerné. Dans le cas d’un changement d’URD, la désactivation du compteur à
budget peut être demandée par le Fournisseur du nouvel URD.
Si l’immeuble desservi par le branchement ne se situe pas à proximité immédiate de la limite avec le
```

### ores-gas-connection-regulation-2014 p-172fe6b82095732212ead192 (context by lk-7ed94721-551a-4644-9199-65122ff456a7)

```text
er
domaine public, le GRD peut, dans le respect des articles 61, §1 et 95, §4 du R.T. Gaz, faire placer
le dispositif de comptage à la limite du domaine public, dans un abri extérieur à ériger selon des
modalités convenues contractuellement entre le GRD et l’URD, par les soins et selon les tarifs
applicables du GRD à charge de l’URD ou du propriétaire de l'immeuble qui en assurera l'entretien.
Le GRD a toujours le droit de modifier ou de remplacer les dispositifs de comptage.
III.c. Prescriptions techniques
III.c.1. Dispositions légales et prescriptions techniques
Les installations de l’URD, y compris les appareils fonctionnant au gaz, ainsi que les autres
installations dans les environs du raccordement, ainsi que le placement et le raccordement de ces
appareils sont soumis aux prescriptions légales et réglementaires en vigueur au moment du
placement ou du raccordement, notamment le RGPT , le RGIE et les normes édictées ou publiées
par l’Institut Belge de Normalisation et son successeur le Bureau de Normalisation dont les normes
D 51-003 "Installations alimentées en gaz combustible plus léger que l'air, distribué par
canalisations", D 51-004 "Installations alimentées en gaz combustible plus léger que l'air, distribué
par canalisations - Installations particulières" et NBN EN 1775 "Alimentation en gaz – Tuyauteries de
gaz pour les bâtiments – Pression maximale de service inférieure ou égale à 5 bar –
Recommandation fonctionnelles", ainsi que les normes en matière de ventilation et de transport de
produits inflammables tels que définis dans la norme D 51-001 et, si elles sont d’application, les
normes B 61-001 ou B 61-002, les Avis Techniques et Prescriptions techniques publiés sur le site de
```

### ores-gas-connection-regulation-2014 p-8e71fdaee0dc722a1a8afc69 (context by lk-7ed94721-551a-4644-9199-65122ff456a7)

```text
PARTIES
L’URD et le GRD.
PROPRIETAIRE
Toute personne qui bénéficie d'un droit de propriété, de superficie ou de tout autre droit réel sur un
immeuble disposant d'un raccordement.
RGIE
Le Règlement Général sur les Installations Électriques.
RGPT
Le Règlement Général pour la protection du Travail ainsi que le Code sur le bien-être au travail.
INSTALLATION DE L’URD ou INSTALLATION DU PROPRIETAIRE DE L'IMMEUBLE
L’installation intérieure et les appareils fonctionnant au gaz, situés en aval du dispositif de comptage.
INSTALLATION INTERIEURE
La tuyauterie gaz et ses accessoires, situés en aval du dispositif de comptage.
TARIF
Les tarifs approuvés ou le cas échéant imposés par l’autorité compétente .
CONTRAT DE RACCORDEMENT : le contrat visé à l’article 90, §2 du R.T. Gaz
II. CHAMP D'APPLICATION, ENTREE EN VIGUEUR, PUBLICATION, DUREE ET
ADAPTATION
Sans préjudice des dispositions légales et des dispositions du R.T. GAZ, le présent Règlement régit
les rapports entre le GRD et l’URD (client résidentiel/non-résidentiel), à l’exception des règles
```

### ores-gas-connection-regulation-2014 p-afcd98fd8fa896f903c85aaa (cited by lk-7ed94721-551a-4644-9199-65122ff456a7)

```text
régissant l’injection sur le réseau de distribution gaz, à partir de la demande de raccordement au
réseau de distribution de gaz naturel. En cas de contradiction entre le présent document et le R.T. Gaz,
les dispositions de ce dernier primeront.
L’URD et le GRD reconnaissent que le présent Règlement est intégralement soumis au R.T. Gaz pour
2
la gestion et l’accès aux réseaux de distribution de gaz en Région wallonne , pris par arrêté du
Gouvernement wallon du 12 juillet 2007 relatif à la révision du règlement technique pour la gestion
des réseaux de distribution de gaz et l’accès à ceux-ci publié au Moniteur belge le 21 Août 2007 (ci-
après "R.T. Gaz") et en particulier aux dispositions générales (Titre I), et au Code de raccordement
(Titre III) du R.T. Gaz ainsi qu’à toutes les éventuelles modifications futures de ce R.T. Gaz.
Les dispositions légales et réglementaires telles que notamment le RGPT, le RGIE et les
prescriptions techniques de Synergrid, de l’ARGB et du GRD s‘appliquent également au présent
Règlement.
En tant que propriétaire ou titulaire d’un droit de jouissance (octroyé par le propriétaire de l’immeuble)
sur les installations reliées au réseau de distribution par le raccordement qui fait l’objet du présent
Règlement, l’URD est le seul tenu et bénéficiaire des obligations et droits le concernant issus du
présent Règlement et le seul habilité à conclure un contrat de raccordement avec le GRD.
Le présent Règlement est disponible sur le site Internet du GRD. Toutefois, l’URD qui en manifeste
expressément le souhait, peut en obtenir une version papier.
Le présent Règlement entre en vigueur à partir du jour de publication sur le site internet du GRD. Il
```

### ores-gas-connection-regulation-2014 p-7e627905c13a74907da494c3 (context by lk-7ed94721-551a-4644-9199-65122ff456a7)

```text
remplace à partir de ce moment tous les règlements, contrats ou accords antérieurs conclus entre les
Parties qui seraient contraires aux nouvelles règles qu’il contient, sauf s’il a à ce moment donné
naissance à des droits acquis définitifs.
Il peut à tout moment être adapté par une décision de l’organe compétent du GRD, approuvée par la
CWaPE.
Toute nouvelle version modifiée sera également publiée sur le site internet du GRD. L’ancienne
version du Règlement cesse de régir les droits et obligations qui naissent à dater de cette publication.
Sauf stipulation contraire dans le contrat, celui-ci est conclu pour une durée indéterminée.
2
Ce document est disponible sur le site de la CWaPE: www.cwape.be
Sans que l’application des règles qui suivent ne porte préjudice au caractère limitatif des hypothèses
d’interruption ou de suspensions de l’accès telles que prévues par le R.T. Gaz, chacune des Parties
peut mettre fin au contrat, à tout moment, moyennant le respect d’un préavis. Etant entendu que le
GRD est tenu de motiver sa décision et d’en avertir préalablement la CWaPE, cette résiliation
anticipée doit être notifiée à l’autre partie par l’envoi d’un courrier recommandé. Le délai de préavis
est de 3 mois , mais il est de 6 mois pendant lesquels une utilisation effective et normale du
raccordement est constatée en cas de préavis émanant d’un URD qui utilise exclusivement pour son
compte le branchement sis partiellement ou totalement sur le domaine privé qu’il a en propriété ou en
jouissance, et il est de 12 mois pendant lesquels une utilisation effective et normale du raccordement
est constatée pour l’URD qui n’utilise pas exclusivement pour son compte le branchement sis
```

### walloon-gas-distribution-technical-regulation-2007 p-6ca86ab37df72c48644c78e7 (context by lk-816967d6-a455-4e38-bfe9-3ccab751dbcf)

```text
Art. 137.
```

### walloon-gas-distribution-technical-regulation-2007 p-c85a77715609cc02910da397 (cited by lk-816967d6-a455-4e38-bfe9-3ccab751dbcf)

```text
§1er. Le GRD est, pour le réseau de distribution où il est établi comme gestionnaire, le seul fondé à mettre des dispositifs de comptage à disposition, à les placer, à les étendre, à les entretenir et à les exploiter, sur son réseau de distribution.
```

### walloon-gas-distribution-technical-regulation-2007 p-e846265266ea120f5f6d2e20 (cited by lk-816967d6-a455-4e38-bfe9-3ccab751dbcf)

```text
§2. Sauf convention contraire entre les parties, le GRD est propriétaire du dispositif de comptage.
```

### walloon-gas-distribution-technical-regulation-2007 p-54273c0d913d9076a1d1e516 (context by lk-816967d6-a455-4e38-bfe9-3ccab751dbcf)

```text
Art. 138.
```

### ores-gas-connection-regulation-2014 p-58a6bc8b1d19e2083b736af4 (context by lk-816967d6-a455-4e38-bfe9-3ccab751dbcf)

```text
La percée du mur de l'immeuble peut être confiée aux soins de l’URD ou du propriétaire de l'immeuble
selon les dispositions du R.T. GAZ, et le cas échéant les indications du GRD.
La percée dans le mur doit être obturée soit par l’URD soit par le propriétaire de l'immeuble, de manière
à la rendre étanche à l’eau et au gaz, sauf dans le cas où le GRD offre cette prestation.
En dehors des immeubles bâtis en domaine privé et jusqu’ y compris 1 mètre de la percée du mur, le
GRD peut demander à l’URD la pose de la conduite de raccordement suivant les prescriptions du
GRD ou la pose d’une gaine en attente pour placer la future conduite de raccordement.
L'orifice de passage du branchement ne peut être utilisé pour d'autres canalisations.
III.c.6. Contrat de fourniture, code EAN
Avant la mise en service du raccordement, l’URD a l’obligation de conclure un contrat de fourniture avec
un Fournisseur titulaire d’une licence en Région wallonne. Le Fournisseur l’enregistre informatiquement
dans le registre d’accès du GRD (Move-in). Sous réserve des dispositions reprises notamment sous le
présent article III. et sous l’article VIII, un raccordement n’est mis en service qu’après l’enregistrement
du Fournisseur de l’URD dans le registre d’accès tenu par le GRD.
Le GRD attribue un code EAN au point d’accès. Un point d’accès ne peut concerner qu’un seul URD.
Le GRD veille à l’existence pour chaque raccordement d’un Fournisseur et d’un affréteur. Le client
final peut avoir pour un point d'accès plusieurs fournisseurs titulaires d'une licence de fourniture
valable. Pour ce faire, il doit passer un contrat avec un des fournisseurs pour qu’il assume toutes les
obligations imposées par le R.T. Gaz. La responsabilité du gestionnaire du réseau de distribution se
limite à la mesure globale, le fournisseur principal se chargeant lui-même de répartir les
```

### ores-gas-connection-regulation-2014 p-c97651b46759f330a4fc97fa (cited by lk-816967d6-a455-4e38-bfe9-3ccab751dbcf)

```text
consommations entre les fournisseurs du point d’accès. Cette disposition n'est applicable que lorsque
le débit est mesuré. La désignation du ou des fournisseurs doit avoir une durée minimale de 3 mois.
III.c.7. Dispositions particulières
L’établissement d’un réseau privé, d’une conduite directe ou la revente de gaz à un tiers ne peut avoir
lieu qu’en respectant les conditions prévues par le Décret.
Les conditions et modalités éventuelles y afférentes figurent sur le site internet du GRD concerné ou
peuvent être obtenues après simple demande écrite.
IV. DISPOSITIONS RELATIVES A L’OUVRAGE DE RACCORDEMENT
IV.a. Contenu et propriété de l’ouvrage de raccordement
L’ouvrage de raccordement comporte l'ensemble des installations situées entre le réseau de
distribution existant et le Point d'accès. Il comprend la tuyauterie et ses accessoires ainsi que le cas
échéant le système de détente. L’éventuelle cabine de détente comprend tous les appareils
nécessaires à la détente, à la régulation, à la sécurité du poste et au comptage du gaz. Le dispositif
de comptage fait partie de l’ouvrage de raccordement, lui-même faisant partie du réseau de
distribution.
Sauf dérogation contractuelle, le GRD est exclusivement propriétaire du raccordement jusqu’au et y
compris le dispositif de comptage.
Sans préjudice de la situation existante et sauf dérogation contractuelle, le GRD est le propriétaire de
l’installation de détente, de régulation et de comptage.
Tout URD qui renonce à l’utilisation de son point d’accès (déménagement, cessation d’activités,...)
```

### ores-gas-connection-regulation-2014 p-ff3a578d47db1e14c5b70071 (context by lk-816967d6-a455-4e38-bfe9-3ccab751dbcf)

```text
avertit son fournisseur au plus tôt, et si possible un mois à l’avance. Ce dernier informe le GRD en
vue de lui permettre la clôture des index et la mise hors service éventuelle du point d’accès. En cas
de déménagement vers un autre point d’accès, le fournisseur prévient également le gestionnaire du
réseau de distribution de la nouvelle adresse (index et mise en service du point d’accès). Un
formulaire permettant de transcrire ces informations et d’acter un relevé d’index contradictoire est mis
à disposition des URD par le fournisseur.
IV.b. Entretien et maintenance
Le GRD veille à la qualité et à la sécurité de fonctionnement des équipements du raccordement, pour
autant que les moyens, nécessaires et proportionnés à la bonne exécution de ses missions, dont il
doit se doter ou qui sont mis à sa disposition, ainsi que les informations qu’il reçoit, notamment de
l’URD, du fournisseur, du GRT (Gestionnaire du réseau de transport) et d’autres GRD le lui
permettent, et ce conformément au R.T.GAZ.
Chacune des Parties supporte la responsabilité et les coûts et charges pour le bon fonctionnement et
le maintien en état (entretien et réparation) des installations du raccordement qui sont leur propriété
(ou, dans le cas de l’URD qui n’est pas propriétaire de l’immeuble, des installations dont il a la
jouissance en accord avec le propriétaire).
L’URD ou le propriétaire de l'immeuble veille au bon état de fonctionnement et d'entretien des
installations en domaine privé, en ce compris la partie du raccordement qui est sa propriété ou sur
laquelle il dispose du contrôle effectif ou d’un droit de jouissance en accord avec le propriétaire de
l’immeuble et/ou le détenteur de droits réels.
```

### gazette-1999-05-21-works-signalling-annexes p-1a298527228db7e6bd4c7a08 (cited by lk-f80510ad-fb4d-4aad-9b72-1e4fd31efd9c)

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

### gazette-1999-05-21-works-signalling-annexes p-f3114b3d29009e609fb30c25 (cited by lk-f80510ad-fb4d-4aad-9b72-1e4fd31efd9c)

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

### gazette-1999-05-21-works-signalling-annexes p-2d82e6bc6c0281869adb73c7 (context by lk-f80510ad-fb4d-4aad-9b72-1e4fd31efd9c)

```text
responsable de la signalisation et son numéro de téléphone. de verantwoordelijke voor de signalisatie en diens telefoonnummer.
La hauteur des lettres et des chiffres apposés sur ce panneau est d’au De letters en cijfers op dit bord hebben een hoogte van ten minste
moins 0,06 m. 0,06 m.
```

