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
  "seconds": 10.5,
  "detail": "run by the remote factory executor at 937631fb930fad1edfe3cc6628e459856a8b67a7"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.6,
  "detail": "run by the remote factory executor at 937631fb930fad1edfe3cc6628e459856a8b67a7"
 }
]
```

## lk-35c7b8d2-7d3f-4c8b-b3c4-4fe4e8ebb820

- inputSha256: `fee3e92670568c35b358ef56b4ad0dafab38016955ff4d1f32da96c901e46228`
- dependencyDigests: `{}`
- passages: gazette-1999-05-21-works-signalling-annexes/p-0641c17db5982d14f57acc9b (context), gazette-1999-05-21-works-signalling-annexes/p-70e757faf10642c9b880ccfb (cited), gazette-1999-05-21-works-signalling-annexes/p-74e9eca71d87a283a22c3ade (cited), gazette-1999-05-21-works-signalling-annexes/p-a5af106413a10011a784f2ca (context), gazette-1999-05-21-works-signalling-annexes/p-8f01a8b093aaf17488b7d8b8 (context), gazette-1999-05-21-works-signalling-annexes/p-95eacb4181f3c5b0b762b9b6 (cited), gazette-1999-05-21-works-signalling-annexes/p-1ce1bf5a282d87e020e7b698 (context), road-works-signalling-ministerial-decree-1999/p-014272819fa285710ce01f69 (context), road-works-signalling-ministerial-decree-1999/p-63e386793d173c824a48ba9a (cited), road-works-signalling-ministerial-decree-1999/p-892c0176aadac9ec6fd7e0b9 (context), walloon-worksite-signalling-decree-2020/p-2b557b142f8cfaa1ada797d5 (context), walloon-worksite-signalling-decree-2020/p-f70259084ced33af36e87607 (cited), walloon-worksite-signalling-decree-2020/p-70e9d5bce4b787b270be14a3 (cited), walloon-worksite-signalling-decree-2020/p-dd0a394e64a459594b089656 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-35c7b8d2-7d3f-4c8b-b3c4-4fe4e8ebb820","kind":"obligation","title":"Ministerial decree of 7 May 1999 on signalling works, art. 1.3 (Gazette 21 May 1999; repealed for the Walloon Region from 1 March 2021, save the transitional rule of art. 73 of the Walloon government decree of 16 December 2020): all road signs used to signal works are retroreflective or self-lit; the alternating red and white stripes of arts. 7.1.1° and 8.1 and of the annexes carry retroreflective material; the dimension and placement rules of the ministerial decree of 11 October 1976 for road signs and additional panels apply","jurisdiction":"BE","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-70e757faf10642c9b880ccfb","quote":"1.3.1. Tous les signaux routiers doivent être soit du type rétro-"},{"id":"e2","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-70e757faf10642c9b880ccfb","quote":"réfléchissant soit du type à éclairage propre."},{"id":"e3","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-70e757faf10642c9b880ccfb","quote":"Les bandes alternées de couleur rouge et blanche, prévues aux"},{"id":"e4","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-70e757faf10642c9b880ccfb","quote":"articles 7.1.1° et 8.1. et aux annexes au présent arrêté, sont munies de"},{"id":"e5","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-70e757faf10642c9b880ccfb","quote":"produits rétro-réfléchissants."},{"id":"e6","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-70e757faf10642c9b880ccfb","quote":"en 8.1. en in de bijlagen bij dit besluit, moeten retroflecterend zijn."},{"id":"e7","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-70e757faf10642c9b880ccfb","quote":"1.3.2. Les dispositions relatives aux dimensions et au placement des"},{"id":"e8","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-74e9eca71d87a283a22c3ade","quote":"signaux routiers et des panneaux additionnels, prévues par l’arrêté"},{"id":"e9","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-74e9eca71d87a283a22c3ade","quote":"ministériel du 11 octobre 1976 fixant les dimensions minimales et les"},{"id":"e10","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-74e9eca71d87a283a22c3ade","quote":"conditions particulières de placement de la signalisation routière, sont"},{"id":"e11","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-70e757faf10642c9b880ccfb","quote":"Article 1er. Dispositions générales."},{"id":"e12","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-95eacb4181f3c5b0b762b9b6","quote":"Art. 13. Le présent arrêté entre en vigueur le premier jour du"},{"id":"e13","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-95eacb4181f3c5b0b762b9b6","quote":"deuxième mois qui suit sa publication au Moniteur belge, à l’exception"},{"id":"e14","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-95eacb4181f3c5b0b762b9b6","quote":"des articles 3 à 7 compris, qui entrent en vigueur le premier jour du"},{"id":"e15","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-63e386793d173c824a48ba9a","quote":"Publicatie: 21 mei 1999"},{"id":"e16","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-63e386793d173c824a48ba9a","quote":"opgeheven voor het Waalse Gewest bij BWG 2020-12-16/26, art. 72, 002; Inwerkingtreding : 01-03-2021"},{"id":"e17","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-f70259084ced33af36e87607","quote":"Het ministerieel besluit van 7 mei 1999 betreffende het signaleren van werken en verkeersbelemmeringen op de openbare weg wordt opgeheven."},{"id":"e18","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-70e9d5bce4b787b270be14a3","quote":"Art. 73. Dit besluit treedt in werking op 1 maart 2021."},{"id":"e19","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-70e9d5bce4b787b270be14a3","quote":"Bij wijze van overgangsmaatregel kunnen voor de toelatingen die overeenkomstig artikel 78.1.1. van de Wegcode of artikel 10, § 2, van het decreet van 19 december 2007 zijn afgeleverd vóór de inwerkingtreding van dit besluit, de signalisatie van werken, met uitzondering van werken van 1e categorie, worden geplaatst overeenkomstig het ministerieel besluit van 7 mei 1999"}],"actor":{"text":"Not named in art. 1.3; inferred from art. 1 (general provisions on signalling works): whoever places the signalling of works on the public road.","evidenceIds":["e11","e1"]},"action":{"text":"Use road signs of the retroreflective or self-lit type, fit the red and white stripes of arts. 7.1.1° and 8.1 and of the annexes with retroreflective material, and apply the dimension and placement rules of the ministerial decree of 11 October 1976.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"conditions":[{"text":"The retroreflection requirement for stripes covers only the alternating red and white stripes referred to in art. 7.1.1° (category 6 work vehicles), art. 8.1 (containers) and the annexes, not every red and white stripe.","evidenceIds":["e3","e4","e5","e6"]},{"text":"Art. 1.3.2 makes applicable the provisions on the dimensions and placement of road signs and additional panels of the ministerial decree of 11 October 1976 fixing the minimum dimensions and the particular placement conditions of road signs; that decree is not archived, so its content is not stated here.","evidenceIds":["e7","e8","e9","e10"]},{"text":"Territorial scope: the Walloon government decree of 16 December 2020 repeals this ministerial decree (art. 72) from 1 March 2021 (art. 73, first paragraph); the Justel consolidation records the repeal for the Walloon Region. In the Walloon Region the decree applies from that date only under the transitional rule of art. 73, second paragraph: for authorisations issued before 1 March 2021 under art. 78.1.1 of the Road Code or art. 10, § 2, of the decree of 19 December 2007, the signalling of works other than category 1 works may still be placed under this ministerial decree. Force in the Flemish and Brussels-Capital Regions on the current date was not verified.","evidenceIds":["e16","e17","e18","e19"]}],"timing":[{"text":"Art. 1 entered into force with the decree as a whole on the first day of the second month after its publication in the Gazette of 21 May 1999, that is 1 July 1999; only arts. 3 to 7 entered into force later (art. 13).","evidenceIds":["e12","e13","e14","e15"]}],"limitations":["Source: Official Gazette of 21 May 1999 (gazette-1999-05-21-works-signalling-annexes, archived PDF of the whole issue). The Poppler layout extraction prints the French and Dutch columns side by side on one line, so each quotation is a fragment of one column; both language versions are authentic. This is the wording as first published, not a consolidated text.","The Justel consolidation of the ministerial decree of 7 May 1999 (road-works-signalling-ministerial-decree-1999, text updated to 11 February 2021) shows the same wording with no later amendment, entry into force on 1 July 1999 and a repeal for the Walloon Region from 1 March 2021 (Walloon government decree of 16 December 2020, art. 72). Per the regulatory register, art. 55 of the Flemish traffic regulation of 19 July 2024 takes the place of art. 78 of the 1975 Road Code from 1 June 2027 and whether this ministerial decree survives in Flanders is unknown; no Brussels replacement is saved. Force in each region on 9 December 2026 was not verified.","Annexes 1 to 4 (additional panels, beacons, signalling devices and the barrier) are drawings that the text extraction does not capture; the types they define (for example type I or II of annex 2) must be read in the original images.","The archived PDF is a whole Gazette issue that also holds individual appointments and company notices with personal data (an earlier copy pinned in the risk register); nothing from those pages is used here.","The ministerial decree of 11 October 1976 was not read; it is not archived. Art. 7.1.1° and art. 8.1 themselves (stripes on vehicles and containers) are stated in other records, for containers lk-ed05f988-6610-4600-a177-0b3589728e80.","For Flie: equipment records could note, as the company's own entries, that signs and striped panels are retroreflective; Flie should not certify conformity.","LR5 improvement 2026-12-24: split from the compound record lk-48ffbf0a-dade-4701-b3bd-83d016a97a3f (arts. 1.3 and 1.4), which two Opus initial reviews (claude-w25-rev-a f1 and f2, claude-w25-rev-b f1 and f2, package lp-e8eaa875deaedc266684b88f) and a GPT-6.2 review (chatgpt-20261220-1723-lr7c-c8e2 f1, SCOPE, MAJOR) found joined independently amendable provisions with different triggers and stated the stripe rule for all red-white stripes. This record states art. 1.3 only, limits the stripe rule to the stripes of arts. 7.1.1° and 8.1 and of the annexes and cites the French and Dutch lines that state the requirement; art. 1.4 is in lk-ad5209a1-5eff-4924-b9cc-a6bf43311ca5. Quotations re-checked against the archived Gazette, Justel and Walloon texts.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-48ffbf0a-dade-4701-b3bd-83d016a97a3f","evidenceIds":["e1"],"note":"Atomic successor: art. 1.3 (retroreflective or self-lit signs, retroreflective stripes, 1976 dimension rules)."}]}
```

## lk-818653db-b888-483b-8bad-a54d6345bd48

- inputSha256: `ef5862995c082b17994698891850fb804e0f50d39766988e9851152c4a731cae`
- dependencyDigests: `{}`
- passages: gazette-1999-05-21-works-signalling-annexes/p-110b1d121225e73ac5693b8f (context), gazette-1999-05-21-works-signalling-annexes/p-1890f7854f91c6503fef282d (cited), gazette-1999-05-21-works-signalling-annexes/p-de5c16a312d907ecb21857f5 (cited), road-works-signalling-ministerial-decree-1999/p-e4a64397e1703f69fb0c56e1 (context), road-works-signalling-ministerial-decree-1999/p-4bcddb812225bb75c0e92373 (cited), road-works-signalling-ministerial-decree-1999/p-b0ea9bc2c303776ee07b102e (context), gazette-1999-05-21-works-signalling-annexes/p-d845e94398cbbba81845289c (cited), gazette-1999-05-21-works-signalling-annexes/p-6b6687b4bc62b571cdcda0e5 (cited), gazette-1999-05-21-works-signalling-annexes/p-3af17c467258e4f7d8ebfc0f (cited), gazette-1999-05-21-works-signalling-annexes/p-287071603d125224bb44fc8b (context), gazette-1999-05-21-works-signalling-annexes/p-8f01a8b093aaf17488b7d8b8 (context), gazette-1999-05-21-works-signalling-annexes/p-95eacb4181f3c5b0b762b9b6 (cited), gazette-1999-05-21-works-signalling-annexes/p-1ce1bf5a282d87e020e7b698 (context), road-works-signalling-ministerial-decree-1999/p-014272819fa285710ce01f69 (context), road-works-signalling-ministerial-decree-1999/p-63e386793d173c824a48ba9a (cited), road-works-signalling-ministerial-decree-1999/p-892c0176aadac9ec6fd7e0b9 (context), walloon-worksite-signalling-decree-2020/p-2b557b142f8cfaa1ada797d5 (context), walloon-worksite-signalling-decree-2020/p-f70259084ced33af36e87607 (cited), walloon-worksite-signalling-decree-2020/p-70e9d5bce4b787b270be14a3 (cited), walloon-worksite-signalling-decree-2020/p-dd0a394e64a459594b089656 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-818653db-b888-483b-8bad-a54d6345bd48","kind":"obligation","title":"Ministerial decree of 7 May 1999 on signalling works, art. 2.1.1 (category 1 works that strongly hinder traffic, on motorways; Gazette 21 May 1999; repealed for the Walloon Region from 1 March 2021): advance signalling from an A31 at least 150 m before the works with guidance beacons at most 5 m apart and D1 signs above them, F79-F85 signs at 1,500 m repeated at 1,000 m and 250 m, a 90 km/h C43 at 1,100 m announced at 300 m and a 70 km/h C43 at 500 m repeated at 150 m, an A51 'file possible' sign between 3,000 and 1,500 m, all signs on both sides; a type II annex 3 device on each closed lane; lateral marking by lit type II beacons at most 30 m apart with a 0.50 m safety zone or by a red and white physical separation; F47 about 50 m beyond the end; temporary lane markings for works lasting more than 7 calendar days that channel traffic","jurisdiction":"BE","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-1890f7854f91c6503fef282d","quote":"Art. 2. Chantiers de 1ère catégorie."},{"id":"e2","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-4bcddb812225bb75c0e92373","quote":"- tot de 1e categorie, de werken ingeplant op autosnelwegen en op openbare wegen waar de maximum toegelaten snelheid hoger is dan 90 km/h;"},{"id":"e3","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-1890f7854f91c6503fef282d","quote":"2.1. Chantiers gênant fortement la circulation."},{"id":"e4","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-1890f7854f91c6503fef282d","quote":"telle qu’au moins une bande, ou la largeur d’une bande de circulation"},{"id":"e5","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-1890f7854f91c6503fef282d","quote":"2.1.1. Sur les autoroutes."},{"id":"e6","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-1890f7854f91c6503fef282d","quote":"rées à partir du signal A31; elles peuvent être adaptées à la disposition"},{"id":"e7","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-1890f7854f91c6503fef282d","quote":"b) Le signal A31 est placé à 150 m au moins du chantier. Si la"},{"id":"e8","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-1890f7854f91c6503fef282d","quote":"approximative à laquelle le chantier est établi, doit être mentionnée sur"},{"id":"e9","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-de5c16a312d907ecb21857f5","quote":"Ces balises sont distantes entre elles de 5 m au maximum."},{"id":"e10","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-de5c16a312d907ecb21857f5","quote":"Deux signaux D1 au moins, espacés d’environ 50 m et dont la flèche"},{"id":"e11","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-de5c16a312d907ecb21857f5","quote":"Alternativement au moins une balise sur deux est pourvue d’un"},{"id":"e12","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-de5c16a312d907ecb21857f5","quote":"Le dispositif du type I de l’annexe 3 au présent arrêté peut être placé."},{"id":"e13","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-de5c16a312d907ecb21857f5","quote":"c) Les signaux du modèle F79 à F85 sont placés à 1.500 m et répétés"},{"id":"e14","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-de5c16a312d907ecb21857f5","quote":"à 1.000 m et 250 m."},{"id":"e15","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-de5c16a312d907ecb21857f5","quote":"Sur le premier signal, un feu jaune-orange clignotant est installé."},{"id":"e16","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-de5c16a312d907ecb21857f5","quote":"d) Un signal C43 limitant la vitesse à 90 km/h est placé à 1.100 m; il"},{"id":"e17","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-de5c16a312d907ecb21857f5","quote":"est annoncé à 300 m par un signal identique complété par un panneau"},{"id":"e18","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-de5c16a312d907ecb21857f5","quote":"Un signal C43 limitant la vitesse à 70 km/h est placé à 500 m, et"},{"id":"e19","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-de5c16a312d907ecb21857f5","quote":"Toutefois, si la disposition des lieux l’exige, un signal C43 limitant la"},{"id":"e20","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-d845e94398cbbba81845289c","quote":"vitesse à 50 km/h sera placé à 150 m."},{"id":"e21","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-d845e94398cbbba81845289c","quote":"arrêté peut prévoir une limitation de vitesse à 30 km/h après le signal"},{"id":"e22","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-d845e94398cbbba81845289c","quote":"mention « FILE POSSIBLE » est placé entre 3.000 et 1.500 m avant le"},{"id":"e23","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-d845e94398cbbba81845289c","quote":"début du chantier. Le signal A51 est complété par un feu jaune-orange"},{"id":"e24","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-d845e94398cbbba81845289c","quote":"f) Tous les signaux sont placés tant à gauche qu’à droite de la"},{"id":"e25","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-d845e94398cbbba81845289c","quote":"Au début du chantier et sur chaque bande de circulation qui est"},{"id":"e26","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-d845e94398cbbba81845289c","quote":"fermée à la circulation, le dispositif du type II de l’annexe 3 au présent"},{"id":"e27","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-d845e94398cbbba81845289c","quote":"Le signal A31 n’est pas apposé sur le dispositif."},{"id":"e28","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-d845e94398cbbba81845289c","quote":"- soit par des dispositifs du type II de l’annexe 2 au présent arrêté. Ces"},{"id":"e29","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-6b6687b4bc62b571cdcda0e5","quote":"dispositifs de balisage sont espacés au maximum de 30 m; ils sont"},{"id":"e30","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-6b6687b4bc62b571cdcda0e5","quote":"ou jaunâtre et placés à une distance minimale de 0,50 m au moins de la"},{"id":"e31","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-6b6687b4bc62b571cdcda0e5","quote":"- soit par une séparation physique alternativement de couleur rouge"},{"id":"e32","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-6b6687b4bc62b571cdcda0e5","quote":"et blanche ou sur laquelle des dispositifs du type III de l’annexe 2 au"},{"id":"e33","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-6b6687b4bc62b571cdcda0e5","quote":"a) Le signal F47 et les signaux de fin d’interdiction sont placés à 50 m"},{"id":"e34","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-6b6687b4bc62b571cdcda0e5","quote":"environ au-delà de la fin du chantier ou après le dernier dispositif de"},{"id":"e35","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-6b6687b4bc62b571cdcda0e5","quote":"b) L’entrepreneur place à 150 m environ au-delà de la fin du chantier,"},{"id":"e36","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-6b6687b4bc62b571cdcda0e5","quote":"Si la circulation doit être canalisée lors de chantiers dont la durée est"},{"id":"e37","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-3af17c467258e4f7d8ebfc0f","quote":"supérieure à 7 jours calendrier, des marques longitudinales sont alors"},{"id":"e38","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-95eacb4181f3c5b0b762b9b6","quote":"Art. 13. Le présent arrêté entre en vigueur le premier jour du"},{"id":"e39","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-95eacb4181f3c5b0b762b9b6","quote":"deuxième mois qui suit sa publication au Moniteur belge, à l’exception"},{"id":"e40","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-95eacb4181f3c5b0b762b9b6","quote":"des articles 3 à 7 compris, qui entrent en vigueur le premier jour du"},{"id":"e41","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-63e386793d173c824a48ba9a","quote":"Publicatie: 21 mei 1999"},{"id":"e42","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-63e386793d173c824a48ba9a","quote":"opgeheven voor het Waalse Gewest bij BWG 2020-12-16/26, art. 72, 002; Inwerkingtreding : 01-03-2021"},{"id":"e43","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-f70259084ced33af36e87607","quote":"Het ministerieel besluit van 7 mei 1999 betreffende het signaleren van werken en verkeersbelemmeringen op de openbare weg wordt opgeheven."},{"id":"e44","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-70e9d5bce4b787b270be14a3","quote":"Art. 73. Dit besluit treedt in werking op 1 maart 2021."},{"id":"e45","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-70e9d5bce4b787b270be14a3","quote":"Bij wijze van overgangsmaatregel kunnen voor de toelatingen die overeenkomstig artikel 78.1.1. van de Wegcode of artikel 10, § 2, van het decreet van 19 december 2007 zijn afgeleverd vóór de inwerkingtreding van dit besluit, de signalisatie van werken, met uitzondering van werken van 1e categorie, worden geplaatst overeenkomstig het ministerieel besluit van 7 mei 1999"}],"actor":{"text":"Whoever signals category 1 works (motorways and other public roads where the maximum authorised speed exceeds 90 km/h) that strongly hinder traffic on a motorway; the text names no responsible person except the contractor for the name panel (art. 2.1.1.4° b).","evidenceIds":["e1","e2","e3","e5","e35"]},"action":{"text":"Place the advance, start, lateral and end signalling of art. 2.1.1 and, where art. 2.1.1.5° applies, temporary lane markings.","evidenceIds":["e7","e25","e28","e33","e36"]},"conditions":[{"text":"Strongly hindering works take, at any point, at least one lane or the width of one lane from traffic on the carriageway (art. 2.1).","evidenceIds":["e3","e4"]},{"text":"Advance signalling (art. 2.1.1.1°): where the layout allows, guidance starts at the A31, by type I annex 2 beacons with at least one beacon in two lit by white or yellowish lamps and at least two D1 signs about 50 m apart above the beacons; where the A31 stands further away, the approximate distance to the works is shown on a type I annex 1 additional panel and the guidance starts there. The type I device of annex 3 may be placed, the A31 and D1 being incorporated in it. The first F79-F85 sign and the A51 carry an amber flashing light.","evidenceIds":["e7","e8","e10","e11","e12","e15","e23"]},{"text":"Speed signs (art. 2.1.1.1° d): however, where the layout requires, a 50 km/h C43 is placed at 150 m; the authorisation of art. 1.2.1 may also set a 30 km/h limit after the A31.","evidenceIds":["e19","e20","e21"]},{"text":"Start of the works (art. 2.1.1.2°): the type II device of annex 3 is placed at the start of the works and on each lane closed to traffic; the A31 is not put on that device.","evidenceIds":["e25","e26","e27"]},{"text":"Lateral marking (art. 2.1.1.3°) is made either by type II annex 2 beacons, lit with white or yellowish lamps and placed at least 0.50 m from the work zone to form a safety zone, or by a physical separation coloured alternately red and white or carrying type III annex 2 devices.","evidenceIds":["e28","e29","e30","e31","e32"]},{"text":"Territorial scope: the Walloon government decree of 16 December 2020 repeals this ministerial decree (art. 72) from 1 March 2021 (art. 73, first paragraph), and its transitional rule (art. 73, second paragraph) excludes category 1 works, so in the Walloon Region this rule no longer applies from that date; the Justel consolidation records the repeal for the Walloon Region. Force in the Flemish and Brussels-Capital Regions on the current date was not verified.","evidenceIds":["e42","e43","e44","e45"]}],"timing":[{"text":"Temporary longitudinal markings showing the lanes are applied where traffic must be channelled for works lasting more than 7 calendar days (art. 2.1.1.5°).","evidenceIds":["e36","e37"]},{"text":"Art. 2 entered into force with the decree as a whole on the first day of the second month after its publication in the Gazette of 21 May 1999, that is 1 July 1999; only arts. 3 to 7 entered into force later (art. 13).","evidenceIds":["e38","e39","e40","e41"]}],"quantities":[{"text":"Advance signalling distances, approximate, measured from the A31 and adaptable to the layout of the place (art. 2.1.1.1° a): A31 at least 150 m before the works; guidance beacons at most 5 m apart; F79-F85 at 1,500 m, repeated at 1,000 m and 250 m; 90 km/h C43 at 1,100 m, announced at 300 m by an identical sign with a type I annex 1 additional panel; 70 km/h C43 at 500 m, repeated at 150 m; A51 with a 'FILE POSSIBLE' additional panel between 3,000 and 1,500 m before the start of the works; all signs both to the left and to the right of the carriageway.","evidenceIds":["e6","e7","e9","e13","e14","e16","e17","e18","e22","e24"]},{"text":"Lateral type II beacons at most 30 m apart; safety zone at least 0.50 m from the work zone.","evidenceIds":["e29","e30"]},{"text":"F47 and end-of-prohibition signs about 50 m beyond the end of the works or after the last beacon (art. 2.1.1.4° a).","evidenceIds":["e33","e34"]}],"limitations":["Source: Official Gazette of 21 May 1999 (gazette-1999-05-21-works-signalling-annexes, archived PDF of the whole issue). The Poppler layout extraction prints the French and Dutch columns side by side on one line, so each quotation is a fragment of one column; both language versions are authentic. This is the wording as first published, not a consolidated text.","The Justel consolidation of the ministerial decree of 7 May 1999 (road-works-signalling-ministerial-decree-1999, text updated to 11 February 2021) shows the same wording with no later amendment, entry into force on 1 July 1999 and a repeal for the Walloon Region from 1 March 2021 (Walloon government decree of 16 December 2020, art. 72). Per the regulatory register, art. 55 of the Flemish traffic regulation of 19 July 2024 takes the place of art. 78 of the 1975 Road Code from 1 June 2027 and whether this ministerial decree survives in Flanders is unknown; no Brussels replacement is saved. Force in each region on 9 December 2026 was not verified.","Annexes 1 to 4 (additional panels, beacons, signalling devices and the barrier) are drawings that the text extraction does not capture; the types they define (for example type I or II of annex 2) must be read in the original images.","The archived PDF is a whole Gazette issue that also holds individual appointments and company notices with personal data (an earlier copy pinned in the risk register); nothing from those pages is used here.","Not stated here: the yellow-on-black name and telephone panel the contractor places about 150 m beyond the works (art. 2.1.1.4° b), held in lk-00efb3a4-c598-43e2-b6bb-e27906eea4d5; the classification into categories and into strongly and hardly hindering works, held in lk-f2c2d730-422b-4198-b29c-6b09e32a826c; the art. 6.1.1 relaxations for category 5 daylight works, held in lk-76337821-244e-43b9-8ee9-336b82f17a63; the general rules of art. 1 (retroreflective signs in lk-35c7b8d2-7d3f-4c8b-b3c4-4fe4e8ebb820, operation of lighting in lk-ad5209a1-5eff-4924-b9cc-a6bf43311ca5). Art. 9.1 lets signs be repeated on the left without prejudice to art. 2.1.1.1° f).","Category 1 works are mostly motorway and high-speed road works, which a small contractor seldom signals itself.","For Flie: a site record could carry, as the company's own entries, the works category, the signalling authorisation and the name and telephone number shown on the signalling panel; Flie should not decide the category, the distances or whether the signalling is sufficient, and the authorisation of the mayor or road authority may require more.","LR5 improvement 2026-12-24: split from the compound record lk-38edc5f9-dccd-4ba4-bde9-a92cd3c63e7a (art. 2 as a whole), which two blind Opus initial reviews (claude-w25-rev-a f1, claude-w25-rev-b f1, ATOMICITY, MAJOR, package lp-e8eaa875deaedc266684b88f) and a GPT-6.2 review (chatgpt-20261220-1723-lr7c-c8e2 f1, COVERAGE, MAJOR) found joined independently amendable regimes and left out alternatives and conditions. This record states art. 2.1.1 (strongly hindering works on motorways) only, now with the D1 signs and amber lights, the 50 km/h and 30 km/h options, the start device, the physical-separation alternative to lateral beacons, the end signalling and the Walloon repeal without transitional rule for category 1; art. 2.1.2 is in lk-917b1dd0-ce4f-43c2-a2c4-9c5749dba741, art. 2.2.1 in lk-ab418d53-1a36-4175-a3f1-287e019daa4c and art. 2.2.2 in lk-9c71b57a-5dde-49da-94b4-e4f9360b4cfe. Quotations re-checked against the archived Gazette, Justel and Walloon texts.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-38edc5f9-dccd-4ba4-bde9-a92cd3c63e7a","evidenceIds":["e5"],"note":"Atomic successor: art. 2.1.1 (category 1 works that strongly hinder traffic, on motorways)."}]}
```

## lk-917b1dd0-ce4f-43c2-a2c4-9c5749dba741

- inputSha256: `fc15fa7a0c471216d1d58ff892321668a616759b2912d6a3a4b0569067797dc8`
- dependencyDigests: `{"lk-818653db-b888-483b-8bad-a54d6345bd48": "ef5862995c082b17994698891850fb804e0f50d39766988e9851152c4a731cae"}`
- passages: gazette-1999-05-21-works-signalling-annexes/p-110b1d121225e73ac5693b8f (context), gazette-1999-05-21-works-signalling-annexes/p-1890f7854f91c6503fef282d (cited), gazette-1999-05-21-works-signalling-annexes/p-de5c16a312d907ecb21857f5 (context), road-works-signalling-ministerial-decree-1999/p-e4a64397e1703f69fb0c56e1 (context), road-works-signalling-ministerial-decree-1999/p-4bcddb812225bb75c0e92373 (cited), road-works-signalling-ministerial-decree-1999/p-b0ea9bc2c303776ee07b102e (context), gazette-1999-05-21-works-signalling-annexes/p-6b6687b4bc62b571cdcda0e5 (context), gazette-1999-05-21-works-signalling-annexes/p-3af17c467258e4f7d8ebfc0f (cited), gazette-1999-05-21-works-signalling-annexes/p-287071603d125224bb44fc8b (cited), gazette-1999-05-21-works-signalling-annexes/p-25112819795af3ee67e15fb5 (context), gazette-1999-05-21-works-signalling-annexes/p-8f01a8b093aaf17488b7d8b8 (context), gazette-1999-05-21-works-signalling-annexes/p-95eacb4181f3c5b0b762b9b6 (cited), gazette-1999-05-21-works-signalling-annexes/p-1ce1bf5a282d87e020e7b698 (context), road-works-signalling-ministerial-decree-1999/p-014272819fa285710ce01f69 (context), road-works-signalling-ministerial-decree-1999/p-63e386793d173c824a48ba9a (cited), road-works-signalling-ministerial-decree-1999/p-892c0176aadac9ec6fd7e0b9 (context), walloon-worksite-signalling-decree-2020/p-2b557b142f8cfaa1ada797d5 (context), walloon-worksite-signalling-decree-2020/p-f70259084ced33af36e87607 (cited), walloon-worksite-signalling-decree-2020/p-70e9d5bce4b787b270be14a3 (cited), walloon-worksite-signalling-decree-2020/p-dd0a394e64a459594b089656 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-917b1dd0-ce4f-43c2-a2c4-9c5749dba741","kind":"obligation","title":"Ministerial decree of 7 May 1999 on signalling works, art. 2.1.2 (category 1 works that strongly hinder traffic, on public roads other than motorways where the maximum speed exceeds 90 km/h; Gazette 21 May 1999; repealed for the Walloon Region from 1 March 2021): the motorway advance signalling of art. 2.1.1.1° applies, but F79-F85 signs stand 1,000 to 800 m ahead and are repeated at 250 m, the 90 km/h C43 stands between 750 and 550 m and is announced at 200 m, the 70 km/h C43 between 550 and 350 m, at least 200 m apart and always at least 50 m from the F79-F85 signs; a type II annex 3 device on each closed lane where all traffic is forbidden, or an annex 4 barrier with a C3 'except local traffic' sign with its lower edge at least 1.50 m above the ground and an amber flashing light where local traffic is allowed; lateral and end signalling as on motorways","jurisdiction":"BE","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-1890f7854f91c6503fef282d","quote":"Art. 2. Chantiers de 1ère catégorie."},{"id":"e2","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-4bcddb812225bb75c0e92373","quote":"- tot de 1e categorie, de werken ingeplant op autosnelwegen en op openbare wegen waar de maximum toegelaten snelheid hoger is dan 90 km/h;"},{"id":"e3","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-1890f7854f91c6503fef282d","quote":"2.1. Chantiers gênant fortement la circulation."},{"id":"e4","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-1890f7854f91c6503fef282d","quote":"telle qu’au moins une bande, ou la largeur d’une bande de circulation"},{"id":"e5","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-3af17c467258e4f7d8ebfc0f","quote":"2.1.2. Sur les autres voies publiques :"},{"id":"e6","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-3af17c467258e4f7d8ebfc0f","quote":"La signalisation prévue à l’article 2.1.1. 1° pour les autoroutes est"},{"id":"e7","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-3af17c467258e4f7d8ebfc0f","quote":"a) Les signaux du modèle F79 à F85 sont placés à une distance de"},{"id":"e8","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-3af17c467258e4f7d8ebfc0f","quote":"1.000 m à 800 m et répétés à 250 m."},{"id":"e9","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-3af17c467258e4f7d8ebfc0f","quote":"b) Le signal C43 limitant la vitesse à 90 km/h est placé entre 750 m"},{"id":"e10","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-3af17c467258e4f7d8ebfc0f","quote":"et 550 m; il est annoncé à 200 m par un signal identique complété par"},{"id":"e11","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-3af17c467258e4f7d8ebfc0f","quote":"Le signal C43 limitant la vitesse à 70 km/h, est placé entre 550 m et"},{"id":"e12","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-3af17c467258e4f7d8ebfc0f","quote":"geplaatst tussen 550 m en 350 m."},{"id":"e13","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-3af17c467258e4f7d8ebfc0f","quote":"et à 70 km/h ne peut être inférieure à 200 m."},{"id":"e14","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-3af17c467258e4f7d8ebfc0f","quote":"Les signaux C43 sont toujours distants de 50 m au moins des signaux"},{"id":"e15","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-287071603d125224bb44fc8b","quote":"a) Lorsque sur les bandes de circulation ou la partie de la chaussée"},{"id":"e16","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-287071603d125224bb44fc8b","quote":"toute circulation est interdite, le dispositif du type II de l’annexe 3 au"},{"id":"e17","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-287071603d125224bb44fc8b","quote":"Le signal routier A31 n’est pas apposé sur le dispositif."},{"id":"e18","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-287071603d125224bb44fc8b","quote":"Le dispositif est placé sur chaque bande de circulation qui est fermée"},{"id":"e19","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-287071603d125224bb44fc8b","quote":"b) Lorsque sur la partie de la chaussée qui est fermée à la circulation,"},{"id":"e20","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-287071603d125224bb44fc8b","quote":"la circulation locale est autorisée, un dispositif de l’annexe 4 au présent"},{"id":"e21","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-287071603d125224bb44fc8b","quote":"Au-dessus de la barrière, en son milieu, un signal C3 est apposé,"},{"id":"e22","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-287071603d125224bb44fc8b","quote":"complété par un panneau additionnel « EXCEPTE CIRCULATION"},{"id":"e23","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-287071603d125224bb44fc8b","quote":"de ce signal se trouve au moins à 1,50 m du sol."},{"id":"e24","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-287071603d125224bb44fc8b","quote":"Un feu jaune-orange clignotant est placé au-dessus de ce signal."},{"id":"e25","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-287071603d125224bb44fc8b","quote":"La signalisation prévue à l’article 2.1.1. 3° pour les autoroutes est"},{"id":"e26","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-287071603d125224bb44fc8b","quote":"La signalisation prévue à l’article 2.1.1. 4° pour les autoroutes est"},{"id":"e27","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-95eacb4181f3c5b0b762b9b6","quote":"Art. 13. Le présent arrêté entre en vigueur le premier jour du"},{"id":"e28","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-95eacb4181f3c5b0b762b9b6","quote":"deuxième mois qui suit sa publication au Moniteur belge, à l’exception"},{"id":"e29","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-95eacb4181f3c5b0b762b9b6","quote":"des articles 3 à 7 compris, qui entrent en vigueur le premier jour du"},{"id":"e30","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-63e386793d173c824a48ba9a","quote":"Publicatie: 21 mei 1999"},{"id":"e31","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-63e386793d173c824a48ba9a","quote":"opgeheven voor het Waalse Gewest bij BWG 2020-12-16/26, art. 72, 002; Inwerkingtreding : 01-03-2021"},{"id":"e32","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-f70259084ced33af36e87607","quote":"Het ministerieel besluit van 7 mei 1999 betreffende het signaleren van werken en verkeersbelemmeringen op de openbare weg wordt opgeheven."},{"id":"e33","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-70e9d5bce4b787b270be14a3","quote":"Art. 73. Dit besluit treedt in werking op 1 maart 2021."},{"id":"e34","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-70e9d5bce4b787b270be14a3","quote":"Bij wijze van overgangsmaatregel kunnen voor de toelatingen die overeenkomstig artikel 78.1.1. van de Wegcode of artikel 10, § 2, van het decreet van 19 december 2007 zijn afgeleverd vóór de inwerkingtreding van dit besluit, de signalisatie van werken, met uitzondering van werken van 1e categorie, worden geplaatst overeenkomstig het ministerieel besluit van 7 mei 1999"}],"actor":{"text":"Whoever signals category 1 works that strongly hinder traffic on a public road other than a motorway, that is a road where the maximum authorised speed exceeds 90 km/h; the text names no responsible person.","evidenceIds":["e1","e2","e3","e5"]},"action":{"text":"Place the advance, start, lateral and end signalling of art. 2.1.2.","evidenceIds":["e6","e15","e19","e25","e26"]},"conditions":[{"text":"Strongly hindering works take, at any point, at least one lane or the width of one lane from traffic on the carriageway (art. 2.1).","evidenceIds":["e3","e4"]},{"text":"Advance signalling (art. 2.1.2.1°): the signalling of art. 2.1.1.1° for motorways applies (stated in lk-818653db-b888-483b-8bad-a54d6345bd48), save the F79-F85 and C43 distances given in the quantities.","evidenceIds":["e6","e7","e9","e11"]},{"text":"Start of the works (art. 2.1.2.2° a): where all traffic is forbidden on the lanes or part of the carriageway, the type II device of annex 3 is placed on each lane closed to traffic, without the A31 on it.","evidenceIds":["e15","e16","e17","e18"]},{"text":"Start of the works (art. 2.1.2.2° b): where local traffic is allowed on the closed part of the carriageway, an annex 4 device is placed, with in the middle above the barrier a C3 sign completed by a type II annex 1 'EXCEPTE CIRCULATION LOCALE' additional panel and an amber flashing light above that sign.","evidenceIds":["e19","e20","e21","e22","e24"]},{"text":"Lateral and end signalling (arts. 2.1.2.3° and 2.1.2.4°): the signalling of arts. 2.1.1.3° and 2.1.1.4° for motorways applies (stated in lk-818653db-b888-483b-8bad-a54d6345bd48). Art. 2.1.2 does not refer to the temporary lane markings of art. 2.1.1.5°.","evidenceIds":["e25","e26"]},{"text":"Territorial scope: the Walloon government decree of 16 December 2020 repeals this ministerial decree (art. 72) from 1 March 2021 (art. 73, first paragraph), and its transitional rule (art. 73, second paragraph) excludes category 1 works, so in the Walloon Region this rule no longer applies from that date; the Justel consolidation records the repeal for the Walloon Region. Force in the Flemish and Brussels-Capital Regions on the current date was not verified.","evidenceIds":["e31","e32","e33","e34"]}],"timing":[{"text":"Art. 2 entered into force with the decree as a whole on the first day of the second month after its publication in the Gazette of 21 May 1999, that is 1 July 1999; only arts. 3 to 7 entered into force later (art. 13).","evidenceIds":["e27","e28","e29","e30"]}],"quantities":[{"text":"F79-F85 signs at a distance of 1,000 m to 800 m, repeated at 250 m; 90 km/h C43 between 750 m and 550 m, announced at 200 m by an identical sign with a type I annex 1 additional panel; 70 km/h C43 between 550 m and 350 m; the 90 and 70 km/h C43 signs at least 200 m apart; C43 signs always at least 50 m from the F79-F85 signs.","evidenceIds":["e7","e8","e9","e10","e11","e12","e13","e14"]},{"text":"Lower edge of the C3 sign above the barrier at least 1.50 m above the ground.","evidenceIds":["e23"]}],"limitations":["Source: Official Gazette of 21 May 1999 (gazette-1999-05-21-works-signalling-annexes, archived PDF of the whole issue). The Poppler layout extraction prints the French and Dutch columns side by side on one line, so each quotation is a fragment of one column; both language versions are authentic. This is the wording as first published, not a consolidated text.","The Justel consolidation of the ministerial decree of 7 May 1999 (road-works-signalling-ministerial-decree-1999, text updated to 11 February 2021) shows the same wording with no later amendment, entry into force on 1 July 1999 and a repeal for the Walloon Region from 1 March 2021 (Walloon government decree of 16 December 2020, art. 72). Per the regulatory register, art. 55 of the Flemish traffic regulation of 19 July 2024 takes the place of art. 78 of the 1975 Road Code from 1 June 2027 and whether this ministerial decree survives in Flanders is unknown; no Brussels replacement is saved. Force in each region on 9 December 2026 was not verified.","Annexes 1 to 4 (additional panels, beacons, signalling devices and the barrier) are drawings that the text extraction does not capture; the types they define (for example type I or II of annex 2) must be read in the original images.","The archived PDF is a whole Gazette issue that also holds individual appointments and company notices with personal data (an earlier copy pinned in the risk register); nothing from those pages is used here.","Not stated here: the motorway rules this article applies by reference (lk-818653db-b888-483b-8bad-a54d6345bd48), the name and telephone panel (lk-00efb3a4-c598-43e2-b6bb-e27906eea4d5), the category classification (lk-f2c2d730-422b-4198-b29c-6b09e32a826c) and the art. 6.1.1 relaxations for category 5 daylight works (lk-76337821-244e-43b9-8ee9-336b82f17a63).","For Flie: a site record could carry, as the company's own entries, the works category, the signalling authorisation and the name and telephone number shown on the signalling panel; Flie should not decide the category, the distances or whether the signalling is sufficient, and the authorisation of the mayor or road authority may require more.","LR5 improvement 2026-12-24: split from the compound record lk-38edc5f9-dccd-4ba4-bde9-a92cd3c63e7a (art. 2 as a whole), which two blind Opus initial reviews (claude-w25-rev-a f1, claude-w25-rev-b f1, ATOMICITY, MAJOR, package lp-e8eaa875deaedc266684b88f) and a GPT-6.2 review (chatgpt-20261220-1723-lr7c-c8e2 f1, COVERAGE, MAJOR) found joined independently amendable regimes. This record states art. 2.1.2 (strongly hindering category 1 works on other public roads) only, with its own distances, the C43 spacing rules, the start devices for closed lanes and for local traffic, and the Walloon repeal without transitional rule for category 1. Quotations re-checked against the archived Gazette, Justel and Walloon texts.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-38edc5f9-dccd-4ba4-bde9-a92cd3c63e7a","evidenceIds":["e5"],"note":"Atomic successor: art. 2.1.2 (category 1 works that strongly hinder traffic, on other public roads)."},{"type":"DEPENDS_ON","target":"lk-818653db-b888-483b-8bad-a54d6345bd48","evidenceIds":["e6","e25","e26"],"note":"Arts. 2.1.2.1°, 2.1.2.3° and 2.1.2.4° apply the motorway signalling of art. 2.1.1.1°, 3° and 4°."}]}
```

## lk-9c71b57a-5dde-49da-94b4-e4f9360b4cfe

- inputSha256: `ab340389e8639afc469d480b81d819983984c69be0cdefe8e4e98ef887d7a403`
- dependencyDigests: `{"lk-ab418d53-1a36-4175-a3f1-287e019daa4c": "6978080b6ce57cfeefdec22ec5971637dff7ffe9543baa2d47d3c80ee50e84d2"}`
- passages: gazette-1999-05-21-works-signalling-annexes/p-110b1d121225e73ac5693b8f (context), gazette-1999-05-21-works-signalling-annexes/p-1890f7854f91c6503fef282d (cited), gazette-1999-05-21-works-signalling-annexes/p-de5c16a312d907ecb21857f5 (context), road-works-signalling-ministerial-decree-1999/p-e4a64397e1703f69fb0c56e1 (context), road-works-signalling-ministerial-decree-1999/p-4bcddb812225bb75c0e92373 (cited), road-works-signalling-ministerial-decree-1999/p-b0ea9bc2c303776ee07b102e (context), gazette-1999-05-21-works-signalling-annexes/p-287071603d125224bb44fc8b (context), gazette-1999-05-21-works-signalling-annexes/p-25112819795af3ee67e15fb5 (cited), gazette-1999-05-21-works-signalling-annexes/p-fee49b85d050e6f92a2c3c96 (context), gazette-1999-05-21-works-signalling-annexes/p-145f3aa091593e9553ce16a2 (context), gazette-1999-05-21-works-signalling-annexes/p-f753677747a271babdc0b4ce (cited), gazette-1999-05-21-works-signalling-annexes/p-0746902fc970ffdc8eb241b3 (cited), gazette-1999-05-21-works-signalling-annexes/p-b5f38303d781b1e33c4870de (cited), gazette-1999-05-21-works-signalling-annexes/p-799b0716c296a5594799a738 (context), gazette-1999-05-21-works-signalling-annexes/p-8f01a8b093aaf17488b7d8b8 (context), gazette-1999-05-21-works-signalling-annexes/p-95eacb4181f3c5b0b762b9b6 (cited), gazette-1999-05-21-works-signalling-annexes/p-1ce1bf5a282d87e020e7b698 (context), road-works-signalling-ministerial-decree-1999/p-014272819fa285710ce01f69 (context), road-works-signalling-ministerial-decree-1999/p-63e386793d173c824a48ba9a (cited), road-works-signalling-ministerial-decree-1999/p-892c0176aadac9ec6fd7e0b9 (context), walloon-worksite-signalling-decree-2020/p-2b557b142f8cfaa1ada797d5 (context), walloon-worksite-signalling-decree-2020/p-f70259084ced33af36e87607 (cited), walloon-worksite-signalling-decree-2020/p-70e9d5bce4b787b270be14a3 (cited), walloon-worksite-signalling-decree-2020/p-dd0a394e64a459594b089656 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9c71b57a-5dde-49da-94b4-e4f9360b4cfe","kind":"obligation","title":"Ministerial decree of 7 May 1999 on signalling works, art. 2.2.2 (category 1 works that hardly hinder traffic, on public roads other than motorways where the maximum speed exceeds 90 km/h; Gazette 21 May 1999; repealed for the Walloon Region from 1 March 2021): the motorway signalling of art. 2.2.1 applies, but the 90 km/h C43 stands at 350 m and is announced at 200 m and the A7 is announced at 700 m; where the works force pedestrians, cyclists and moped riders off the pavement or cycle path onto the carriageway, a corridor at least 1.00 m wide is laid out along the works, separated from other traffic as the lateral beacons and from the works over its whole length by a rigid device or a protective net, adequately lit, and the 0.50 m safety zone is then not required","jurisdiction":"BE","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-1890f7854f91c6503fef282d","quote":"Art. 2. Chantiers de 1ère catégorie."},{"id":"e2","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-4bcddb812225bb75c0e92373","quote":"- tot de 1e categorie, de werken ingeplant op autosnelwegen en op openbare wegen waar de maximum toegelaten snelheid hoger is dan 90 km/h;"},{"id":"e3","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-25112819795af3ee67e15fb5","quote":"2.2. Chantiers gênant peu la circulation."},{"id":"e4","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-25112819795af3ee67e15fb5","quote":"que moins d’une bande ou moins de la largeur d’une bande de"},{"id":"e5","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-25112819795af3ee67e15fb5","quote":"sont établis en dehors de la chaussée mais qui influencent la circulation"},{"id":"e6","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-f753677747a271babdc0b4ce","quote":"2.2.2. Sur les autres voies publiques."},{"id":"e7","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-0746902fc970ffdc8eb241b3","quote":"La signalisation prévue à l’article 2.2.1.1° pour les autoroutes est"},{"id":"e8","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-0746902fc970ffdc8eb241b3","quote":"a) Le signal C43 limitant la vitesse à 90 km/h est placé à 350 m; il est"},{"id":"e9","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-0746902fc970ffdc8eb241b3","quote":"annoncé à 200 m par un signal identique complété par un panneau"},{"id":"e10","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-0746902fc970ffdc8eb241b3","quote":"b) Le signal A7 est annoncé à 700 m par un signal identique complété"},{"id":"e11","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-0746902fc970ffdc8eb241b3","quote":"placé. Dans ce cas, les signaux C43 et A7 placés à 150 m du chantier et"},{"id":"e12","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-0746902fc970ffdc8eb241b3","quote":"les signaux A31 et D1 sont incorporés dans le dispositif."},{"id":"e13","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-0746902fc970ffdc8eb241b3","quote":"op 150 m voor het werk en de verkeersborden A31 en D1 opgenomen"},{"id":"e14","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-0746902fc970ffdc8eb241b3","quote":"La signalisation prévue à l’article 2.2.1. 2° pour les autoroutes est"},{"id":"e15","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-b5f38303d781b1e33c4870de","quote":"a) La signalisation prévue à l’article 2.2.1.3° pour les autoroutes est"},{"id":"e16","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-b5f38303d781b1e33c4870de","quote":"b) Si l’emplacement du chantier oblige les piétons, les cyclistes et les"},{"id":"e17","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-b5f38303d781b1e33c4870de","quote":"conducteurs de cyclomoteurs à deux roues de quitter le trottoir ou la"},{"id":"e18","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-b5f38303d781b1e33c4870de","quote":"piste cyclable et de circuler sur la chaussée, un couloir d’au moins"},{"id":"e19","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-b5f38303d781b1e33c4870de","quote":"1,00 m de largeur est aménagé le long du chantier. Dans ce cas, la zone"},{"id":"e20","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-b5f38303d781b1e33c4870de","quote":"de sécurité prévue à l’article 2.1.1.3° n’est pas obligatoire."},{"id":"e21","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-b5f38303d781b1e33c4870de","quote":"est réalisé et éclairé conformément aux dispositions de l’article 2.2.1.3°;"},{"id":"e22","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-b5f38303d781b1e33c4870de","quote":"conducteurs de cyclomoteurs à deux roues du chantier est réalisé, sur"},{"id":"e23","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-b5f38303d781b1e33c4870de","quote":"toute la longueur, soit par un dispositif rigide, soit par un filet de"},{"id":"e24","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-b5f38303d781b1e33c4870de","quote":"protection, et éclairé de manière adéquate."},{"id":"e25","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-b5f38303d781b1e33c4870de","quote":"La signalisation prévue à l’article 2.2.1.4° pour les autoroutes est"},{"id":"e26","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-95eacb4181f3c5b0b762b9b6","quote":"Art. 13. Le présent arrêté entre en vigueur le premier jour du"},{"id":"e27","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-95eacb4181f3c5b0b762b9b6","quote":"deuxième mois qui suit sa publication au Moniteur belge, à l’exception"},{"id":"e28","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-95eacb4181f3c5b0b762b9b6","quote":"des articles 3 à 7 compris, qui entrent en vigueur le premier jour du"},{"id":"e29","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-63e386793d173c824a48ba9a","quote":"Publicatie: 21 mei 1999"},{"id":"e30","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-63e386793d173c824a48ba9a","quote":"opgeheven voor het Waalse Gewest bij BWG 2020-12-16/26, art. 72, 002; Inwerkingtreding : 01-03-2021"},{"id":"e31","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-f70259084ced33af36e87607","quote":"Het ministerieel besluit van 7 mei 1999 betreffende het signaleren van werken en verkeersbelemmeringen op de openbare weg wordt opgeheven."},{"id":"e32","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-70e9d5bce4b787b270be14a3","quote":"Art. 73. Dit besluit treedt in werking op 1 maart 2021."},{"id":"e33","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-70e9d5bce4b787b270be14a3","quote":"Bij wijze van overgangsmaatregel kunnen voor de toelatingen die overeenkomstig artikel 78.1.1. van de Wegcode of artikel 10, § 2, van het decreet van 19 december 2007 zijn afgeleverd vóór de inwerkingtreding van dit besluit, de signalisatie van werken, met uitzondering van werken van 1e categorie, worden geplaatst overeenkomstig het ministerieel besluit van 7 mei 1999"}],"actor":{"text":"Whoever signals category 1 works that hardly hinder traffic on a public road other than a motorway, that is a road where the maximum authorised speed exceeds 90 km/h; the text names no responsible person.","evidenceIds":["e1","e2","e3","e6"]},"action":{"text":"Place the advance, start, lateral and end signalling of art. 2.2.2, including the corridor of art. 2.2.2.3° b) where it applies.","evidenceIds":["e7","e14","e15","e16","e25"]},"conditions":[{"text":"Hardly hindering works take, at any point, less than one lane or less than the width of one lane from traffic on the carriageway, or stand outside the carriageway but influence its traffic (art. 2.2).","evidenceIds":["e3","e4","e5"]},{"text":"Advance, start, lateral and end signalling (arts. 2.2.2.1° to 2.2.2.4°): the signalling of arts. 2.2.1.1° to 2.2.1.4° for motorways applies (stated in lk-ab418d53-1a36-4175-a3f1-287e019daa4c), save the C43 and A7 distances given in the quantities and the corridor below.","evidenceIds":["e7","e14","e15","e25"]},{"text":"Where the type I device of annex 3 is placed (art. 2.2.2.1° c), the A31 and D1 signs are incorporated in it; the Dutch text places the C43 and A7 signs at 150 m before the works, while the French text can be read as incorporating them in the device as well.","evidenceIds":["e11","e12","e13"]},{"text":"Corridor (art. 2.2.2.3° b): where the works oblige pedestrians, cyclists and riders of two-wheeled mopeds to leave the pavement or cycle path and use the carriageway, a corridor is laid out along the works; in that case the marking that separates them from other road users is made and lit as in art. 2.2.1.3°, and the marking that separates them from the works is made over the whole length by a rigid device or a protective net and adequately lit.","evidenceIds":["e16","e17","e18","e19","e21","e22","e23","e24"]},{"text":"Territorial scope: the Walloon government decree of 16 December 2020 repeals this ministerial decree (art. 72) from 1 March 2021 (art. 73, first paragraph), and its transitional rule (art. 73, second paragraph) excludes category 1 works, so in the Walloon Region this rule no longer applies from that date; the Justel consolidation records the repeal for the Walloon Region. Force in the Flemish and Brussels-Capital Regions on the current date was not verified.","evidenceIds":["e30","e31","e32","e33"]}],"exceptions":[{"text":"Where the corridor of art. 2.2.2.3° b) is laid out, the safety zone of art. 2.1.1.3° is not compulsory.","evidenceIds":["e19","e20"]}],"timing":[{"text":"Art. 2 entered into force with the decree as a whole on the first day of the second month after its publication in the Gazette of 21 May 1999, that is 1 July 1999; only arts. 3 to 7 entered into force later (art. 13).","evidenceIds":["e26","e27","e28","e29"]}],"quantities":[{"text":"90 km/h C43 at 350 m, announced at 200 m by an identical sign with a type I annex 1 additional panel; A7 announced at 700 m by an identical sign with a type I annex 1 additional panel.","evidenceIds":["e8","e9","e10"]},{"text":"Corridor at least 1.00 m wide.","evidenceIds":["e18","e19"]}],"limitations":["Source: Official Gazette of 21 May 1999 (gazette-1999-05-21-works-signalling-annexes, archived PDF of the whole issue). The Poppler layout extraction prints the French and Dutch columns side by side on one line, so each quotation is a fragment of one column; both language versions are authentic. This is the wording as first published, not a consolidated text.","The Justel consolidation of the ministerial decree of 7 May 1999 (road-works-signalling-ministerial-decree-1999, text updated to 11 February 2021) shows the same wording with no later amendment, entry into force on 1 July 1999 and a repeal for the Walloon Region from 1 March 2021 (Walloon government decree of 16 December 2020, art. 72). Per the regulatory register, art. 55 of the Flemish traffic regulation of 19 July 2024 takes the place of art. 78 of the 1975 Road Code from 1 June 2027 and whether this ministerial decree survives in Flanders is unknown; no Brussels replacement is saved. Force in each region on 9 December 2026 was not verified.","Annexes 1 to 4 (additional panels, beacons, signalling devices and the barrier) are drawings that the text extraction does not capture; the types they define (for example type I or II of annex 2) must be read in the original images.","The archived PDF is a whole Gazette issue that also holds individual appointments and company notices with personal data (an earlier copy pinned in the risk register); nothing from those pages is used here.","Not stated here: the motorway rules this article applies by reference (lk-ab418d53-1a36-4175-a3f1-287e019daa4c), the name and telephone panel (lk-00efb3a4-c598-43e2-b6bb-e27906eea4d5), the category classification (lk-f2c2d730-422b-4198-b29c-6b09e32a826c) and the art. 6.1.2 relaxations for category 5 daylight works (lk-76337821-244e-43b9-8ee9-336b82f17a63). Art. 2.2.1.3°, to which art. 2.2.2.3° a) refers, itself names no safety zone; the text does not explain the reference to the art. 2.1.1.3° safety zone.","For Flie: a site record could carry, as the company's own entries, the works category, the signalling authorisation and the name and telephone number shown on the signalling panel; Flie should not decide the category, the distances or whether the signalling is sufficient, and the authorisation of the mayor or road authority may require more.","LR5 improvement 2026-12-24: split from the compound record lk-38edc5f9-dccd-4ba4-bde9-a92cd3c63e7a (art. 2 as a whole), which two blind Opus initial reviews (claude-w25-rev-a f1, claude-w25-rev-b f1, ATOMICITY, MAJOR, package lp-e8eaa875deaedc266684b88f) and a GPT-6.2 review (chatgpt-20261220-1723-lr7c-c8e2 f1, COVERAGE, MAJOR) found joined independently amendable regimes and left out the corridor's separation and lighting conditions. This record states art. 2.2.2 (hardly hindering category 1 works on other public roads) only, with the corridor conditions, the differing French and Dutch wording of art. 2.2.2.1° c) and the Walloon repeal without transitional rule for category 1. Quotations re-checked against the archived Gazette, Justel and Walloon texts.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-38edc5f9-dccd-4ba4-bde9-a92cd3c63e7a","evidenceIds":["e6"],"note":"Atomic successor: art. 2.2.2 (category 1 works that hardly hinder traffic, on other public roads)."},{"type":"DEPENDS_ON","target":"lk-ab418d53-1a36-4175-a3f1-287e019daa4c","evidenceIds":["e7","e14","e15","e25"],"note":"Arts. 2.2.2.1° to 2.2.2.4° apply the motorway signalling of arts. 2.2.1.1° to 2.2.1.4°."}]}
```

## lk-ab418d53-1a36-4175-a3f1-287e019daa4c

- inputSha256: `6978080b6ce57cfeefdec22ec5971637dff7ffe9543baa2d47d3c80ee50e84d2`
- dependencyDigests: `{}`
- passages: gazette-1999-05-21-works-signalling-annexes/p-110b1d121225e73ac5693b8f (context), gazette-1999-05-21-works-signalling-annexes/p-1890f7854f91c6503fef282d (cited), gazette-1999-05-21-works-signalling-annexes/p-de5c16a312d907ecb21857f5 (context), road-works-signalling-ministerial-decree-1999/p-e4a64397e1703f69fb0c56e1 (context), road-works-signalling-ministerial-decree-1999/p-4bcddb812225bb75c0e92373 (cited), road-works-signalling-ministerial-decree-1999/p-b0ea9bc2c303776ee07b102e (context), gazette-1999-05-21-works-signalling-annexes/p-287071603d125224bb44fc8b (context), gazette-1999-05-21-works-signalling-annexes/p-25112819795af3ee67e15fb5 (cited), gazette-1999-05-21-works-signalling-annexes/p-fee49b85d050e6f92a2c3c96 (cited), gazette-1999-05-21-works-signalling-annexes/p-145f3aa091593e9553ce16a2 (cited), gazette-1999-05-21-works-signalling-annexes/p-f753677747a271babdc0b4ce (cited), gazette-1999-05-21-works-signalling-annexes/p-0746902fc970ffdc8eb241b3 (context), gazette-1999-05-21-works-signalling-annexes/p-8f01a8b093aaf17488b7d8b8 (context), gazette-1999-05-21-works-signalling-annexes/p-95eacb4181f3c5b0b762b9b6 (cited), gazette-1999-05-21-works-signalling-annexes/p-1ce1bf5a282d87e020e7b698 (context), road-works-signalling-ministerial-decree-1999/p-014272819fa285710ce01f69 (context), road-works-signalling-ministerial-decree-1999/p-63e386793d173c824a48ba9a (cited), road-works-signalling-ministerial-decree-1999/p-892c0176aadac9ec6fd7e0b9 (context), walloon-worksite-signalling-decree-2020/p-2b557b142f8cfaa1ada797d5 (context), walloon-worksite-signalling-decree-2020/p-f70259084ced33af36e87607 (cited), walloon-worksite-signalling-decree-2020/p-70e9d5bce4b787b270be14a3 (cited), walloon-worksite-signalling-decree-2020/p-dd0a394e64a459594b089656 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ab418d53-1a36-4175-a3f1-287e019daa4c","kind":"obligation","title":"Ministerial decree of 7 May 1999 on signalling works, art. 2.2.1 (category 1 works that hardly hinder traffic, on motorways; Gazette 21 May 1999; repealed for the Walloon Region from 1 March 2021): where the works narrow the carriageway, an A31 at least 150 m before the works with guidance beacons at most 5 m apart, a 90 km/h C43 at 400 m announced at 300 m and repeated at 150 m (or a 70 km/h C43 at 150 m where the layout requires) and an A7 at 150 m announced at 1,000 m; without narrowing, an A31 about 300 m before the works with an additional panel; an annex 4 barrier where the layout does not allow the guidance, and a D1 sign with an amber flashing light above the barrier and at least three amber flashing lights at most 1.00 m apart where part of the works is on the carriageway; lit lateral beacons at most 30 m apart; F47 about 50 m beyond the end","jurisdiction":"BE","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-1890f7854f91c6503fef282d","quote":"Art. 2. Chantiers de 1ère catégorie."},{"id":"e2","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-4bcddb812225bb75c0e92373","quote":"- tot de 1e categorie, de werken ingeplant op autosnelwegen en op openbare wegen waar de maximum toegelaten snelheid hoger is dan 90 km/h;"},{"id":"e3","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-25112819795af3ee67e15fb5","quote":"2.2. Chantiers gênant peu la circulation."},{"id":"e4","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-25112819795af3ee67e15fb5","quote":"que moins d’une bande ou moins de la largeur d’une bande de"},{"id":"e5","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-25112819795af3ee67e15fb5","quote":"sont établis en dehors de la chaussée mais qui influencent la circulation"},{"id":"e6","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-25112819795af3ee67e15fb5","quote":"2.2.1. Sur les autoroutes."},{"id":"e7","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-25112819795af3ee67e15fb5","quote":"A. De inrichting van het werk brengt een rijbaanversmalling mee."},{"id":"e8","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-25112819795af3ee67e15fb5","quote":"mesurées à partir du signal A31; elles peuvent être adaptées à la"},{"id":"e9","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-25112819795af3ee67e15fb5","quote":"b) Le signal A31 est placé à 150 m au moins du chantier. Si la"},{"id":"e10","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-fee49b85d050e6f92a2c3c96","quote":"Le guidage est réalisé au moyen des dispositifs du type I de"},{"id":"e11","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-fee49b85d050e6f92a2c3c96","quote":"Ces balises sont espacées de 5 m au maximum. Alternativement, au"},{"id":"e12","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-fee49b85d050e6f92a2c3c96","quote":"c) Un signal C43 limitant la vitesse à 90 km/h est placé à 400 m; il est"},{"id":"e13","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-fee49b85d050e6f92a2c3c96","quote":"annoncé à 300 m par un signal identique complété par un panneau"},{"id":"e14","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-fee49b85d050e6f92a2c3c96","quote":"Le signal limitant la vitesse à 90 km/h est répété à 150 m. Toutefois,"},{"id":"e15","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-fee49b85d050e6f92a2c3c96","quote":"70 km/h sera placé à 150 m."},{"id":"e16","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-fee49b85d050e6f92a2c3c96","quote":"d) Un signal A7 est placé à 150 m, au même endroit que le signal C43"},{"id":"e17","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-fee49b85d050e6f92a2c3c96","quote":"Le signal A7 est annoncé à 1.000 m par un signal identique complété"},{"id":"e18","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-145f3aa091593e9553ce16a2","quote":"placé. Dans ce cas, les signaux A7 et C43 sont incorporés dans ce"},{"id":"e19","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-145f3aa091593e9553ce16a2","quote":"B. De inrichting van het werk brengt geen rijbaanversmalling mee."},{"id":"e20","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-145f3aa091593e9553ce16a2","quote":"Le signal A31 est placé à 300 m environ du début du chantier et"},{"id":"e21","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-145f3aa091593e9553ce16a2","quote":"a) Si la disposition des lieux ne permet pas d’aménager le guidage"},{"id":"e22","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-145f3aa091593e9553ce16a2","quote":"rétrécissement de la chaussée, un dispositif de l’annexe 4 au présent"},{"id":"e23","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-145f3aa091593e9553ce16a2","quote":"b) Si une partie du chantier au moins est aménagée sur la chaussée,"},{"id":"e24","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-145f3aa091593e9553ce16a2","quote":"au-dessus de la barière; son bord inférieur se trouve au moins à 1,50 m"},{"id":"e25","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-145f3aa091593e9553ce16a2","quote":"du sol. Un feu jaune-orange clignotant est placé au-dessus de ce signal."},{"id":"e26","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-145f3aa091593e9553ce16a2","quote":"Sur toute la largeur de la barrière, des feux jaune-orange clignotants"},{"id":"e27","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-f753677747a271babdc0b4ce","quote":"sont fixés à une distance maximale de 1,00 m l’un de l’autre. Le nombre"},{"id":"e28","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-f753677747a271babdc0b4ce","quote":"de feux ne peut être inférieur à trois."},{"id":"e29","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-f753677747a271babdc0b4ce","quote":"c) Le dispositif visé sous a) peut être remplacé ou complété par le"},{"id":"e30","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-f753677747a271babdc0b4ce","quote":"Le balisage latéral est réalisé au moyen des dispositifs du type II de"},{"id":"e31","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-f753677747a271babdc0b4ce","quote":"Ces dispositifs de balisage sont espacés au maximum de 30 m; ils"},{"id":"e32","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-f753677747a271babdc0b4ce","quote":"sont pourvus d’un éclairage réalisé au moyen de lampes de couleur"},{"id":"e33","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-f753677747a271babdc0b4ce","quote":"a) Le signal F47 et les signaux de fin d’interdiction sont placés à 50 m"},{"id":"e34","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-f753677747a271babdc0b4ce","quote":"environ au-delà de la fin du chantier ou après le dernier dispositif de"},{"id":"e35","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-95eacb4181f3c5b0b762b9b6","quote":"Art. 13. Le présent arrêté entre en vigueur le premier jour du"},{"id":"e36","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-95eacb4181f3c5b0b762b9b6","quote":"deuxième mois qui suit sa publication au Moniteur belge, à l’exception"},{"id":"e37","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-95eacb4181f3c5b0b762b9b6","quote":"des articles 3 à 7 compris, qui entrent en vigueur le premier jour du"},{"id":"e38","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-63e386793d173c824a48ba9a","quote":"Publicatie: 21 mei 1999"},{"id":"e39","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-63e386793d173c824a48ba9a","quote":"opgeheven voor het Waalse Gewest bij BWG 2020-12-16/26, art. 72, 002; Inwerkingtreding : 01-03-2021"},{"id":"e40","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-f70259084ced33af36e87607","quote":"Het ministerieel besluit van 7 mei 1999 betreffende het signaleren van werken en verkeersbelemmeringen op de openbare weg wordt opgeheven."},{"id":"e41","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-70e9d5bce4b787b270be14a3","quote":"Art. 73. Dit besluit treedt in werking op 1 maart 2021."},{"id":"e42","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-70e9d5bce4b787b270be14a3","quote":"Bij wijze van overgangsmaatregel kunnen voor de toelatingen die overeenkomstig artikel 78.1.1. van de Wegcode of artikel 10, § 2, van het decreet van 19 december 2007 zijn afgeleverd vóór de inwerkingtreding van dit besluit, de signalisatie van werken, met uitzondering van werken van 1e categorie, worden geplaatst overeenkomstig het ministerieel besluit van 7 mei 1999"}],"actor":{"text":"Whoever signals category 1 works (motorways and other public roads where the maximum authorised speed exceeds 90 km/h) that hardly hinder traffic on a motorway; the text names no responsible person except the contractor for the name panel (art. 2.2.1.4° b).","evidenceIds":["e1","e2","e3","e6"]},"action":{"text":"Place the advance, start, lateral and end signalling of art. 2.2.1.","evidenceIds":["e9","e20","e21","e30","e33"]},"conditions":[{"text":"Hardly hindering works take, at any point, less than one lane or less than the width of one lane from traffic on the carriageway, or stand outside the carriageway but influence its traffic (art. 2.2).","evidenceIds":["e3","e4","e5"]},{"text":"Advance signalling where the works narrow the carriageway (art. 2.2.1.1° A): where the layout allows, guidance starts at the A31, by type I annex 2 beacons with at least one beacon in two lit by white or yellowish lamps; the type I device of annex 3 may be placed, the A7 and C43 being incorporated in it.","evidenceIds":["e7","e9","e10","e11","e18"]},{"text":"Advance signalling where the works do not narrow the carriageway (art. 2.2.1.1° B): an A31 completed by a type I annex 1 additional panel about 300 m before the start of the works.","evidenceIds":["e19","e20"]},{"text":"Start of the works (art. 2.2.1.2° a and c): where the layout does not allow the guidance of art. 2.2.1.1° A b), with or without narrowing, an annex 4 device is placed at the start of the works; it may be replaced or completed by the type I device of annex 3.","evidenceIds":["e21","e22","e29"]},{"text":"Start of the works (art. 2.2.1.2° b): where at least part of the works is laid out on the carriageway, a D1 sign with its arrow at about 45° towards the ground is placed above the barrier, with an amber flashing light above that sign, and amber flashing lights are fixed over the whole width of the barrier.","evidenceIds":["e23","e24","e25","e26"]},{"text":"Lateral marking (art. 2.2.1.3°): type II annex 2 beacons lit with white or yellowish lamps; unlike art. 2.1.1.3°, the text names no safety zone and no physical-separation alternative.","evidenceIds":["e30","e31","e32"]},{"text":"Territorial scope: the Walloon government decree of 16 December 2020 repeals this ministerial decree (art. 72) from 1 March 2021 (art. 73, first paragraph), and its transitional rule (art. 73, second paragraph) excludes category 1 works, so in the Walloon Region this rule no longer applies from that date; the Justel consolidation records the repeal for the Walloon Region. Force in the Flemish and Brussels-Capital Regions on the current date was not verified.","evidenceIds":["e39","e40","e41","e42"]}],"exceptions":[{"text":"However, where the layout requires, a 70 km/h C43 is placed at 150 m (art. 2.2.1.1° A c), where the 90 km/h sign is otherwise repeated.","evidenceIds":["e14","e15"]}],"timing":[{"text":"Art. 2 entered into force with the decree as a whole on the first day of the second month after its publication in the Gazette of 21 May 1999, that is 1 July 1999; only arts. 3 to 7 entered into force later (art. 13).","evidenceIds":["e35","e36","e37","e38"]}],"quantities":[{"text":"With narrowing, distances approximate, measured from the A31 and adaptable to the layout of the place: A31 at least 150 m before the works; guidance beacons at most 5 m apart; 90 km/h C43 at 400 m, announced at 300 m by an identical sign with a type I annex 1 additional panel and repeated at 150 m; A7 at 150 m at the same place as the C43, announced at 1,000 m by an identical sign with a type I annex 1 additional panel.","evidenceIds":["e8","e9","e11","e12","e13","e14","e16","e17"]},{"text":"D1 above the barrier with its lower edge at least 1.50 m above the ground; amber flashing lights over the barrier at most 1.00 m apart, at least three.","evidenceIds":["e24","e26","e27","e28"]},{"text":"Lateral beacons at most 30 m apart; F47 and end-of-prohibition signs about 50 m beyond the end of the works or after the last beacon (art. 2.2.1.4° a).","evidenceIds":["e31","e33","e34"]}],"limitations":["Source: Official Gazette of 21 May 1999 (gazette-1999-05-21-works-signalling-annexes, archived PDF of the whole issue). The Poppler layout extraction prints the French and Dutch columns side by side on one line, so each quotation is a fragment of one column; both language versions are authentic. This is the wording as first published, not a consolidated text.","The Justel consolidation of the ministerial decree of 7 May 1999 (road-works-signalling-ministerial-decree-1999, text updated to 11 February 2021) shows the same wording with no later amendment, entry into force on 1 July 1999 and a repeal for the Walloon Region from 1 March 2021 (Walloon government decree of 16 December 2020, art. 72). Per the regulatory register, art. 55 of the Flemish traffic regulation of 19 July 2024 takes the place of art. 78 of the 1975 Road Code from 1 June 2027 and whether this ministerial decree survives in Flanders is unknown; no Brussels replacement is saved. Force in each region on 9 December 2026 was not verified.","Annexes 1 to 4 (additional panels, beacons, signalling devices and the barrier) are drawings that the text extraction does not capture; the types they define (for example type I or II of annex 2) must be read in the original images.","The archived PDF is a whole Gazette issue that also holds individual appointments and company notices with personal data (an earlier copy pinned in the risk register); nothing from those pages is used here.","Art. 2.2.1.2° a) refers in French to 'l’article 2.2. 1° A. b)' and in Dutch to 'artikel 2.2.1. 1° A. b)'; both are read as the guidance of art. 2.2.1.1° A b). Not stated here: the name and telephone panel about 150 m beyond the works (art. 2.2.1.4° b, lk-00efb3a4-c598-43e2-b6bb-e27906eea4d5), the category classification (lk-f2c2d730-422b-4198-b29c-6b09e32a826c) and the art. 6.1.2 relaxations for category 5 daylight works (lk-76337821-244e-43b9-8ee9-336b82f17a63).","For Flie: a site record could carry, as the company's own entries, the works category, the signalling authorisation and the name and telephone number shown on the signalling panel; Flie should not decide the category, the distances or whether the signalling is sufficient, and the authorisation of the mayor or road authority may require more.","LR5 improvement 2026-12-24: split from the compound record lk-38edc5f9-dccd-4ba4-bde9-a92cd3c63e7a (art. 2 as a whole), which two blind Opus initial reviews (claude-w25-rev-a f1, claude-w25-rev-b f1, ATOMICITY, MAJOR, package lp-e8eaa875deaedc266684b88f) and a GPT-6.2 review (chatgpt-20261220-1723-lr7c-c8e2 f1, COVERAGE, MAJOR) found joined independently amendable regimes and mixed the narrowing and no-narrowing cases (claude-w25-rev-b f2). This record states art. 2.2.1 (hardly hindering category 1 works on motorways) only, with cases A and B separate, the start barrier conditions and the Walloon repeal without transitional rule for category 1; art. 2.2.2 is in lk-9c71b57a-5dde-49da-94b4-e4f9360b4cfe. Quotations re-checked against the archived Gazette, Justel and Walloon texts.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-38edc5f9-dccd-4ba4-bde9-a92cd3c63e7a","evidenceIds":["e6"],"note":"Atomic successor: art. 2.2.1 (category 1 works that hardly hinder traffic, on motorways)."}]}
```

## lk-ad5209a1-5eff-4924-b9cc-a6bf43311ca5

- inputSha256: `c44e6f4318461e7b2e5548058bd0c099b3692f582e9f9a617263279d5ecd3985`
- dependencyDigests: `{}`
- passages: gazette-1999-05-21-works-signalling-annexes/p-70e757faf10642c9b880ccfb (cited), gazette-1999-05-21-works-signalling-annexes/p-74e9eca71d87a283a22c3ade (cited), gazette-1999-05-21-works-signalling-annexes/p-a5af106413a10011a784f2ca (context), gazette-1999-05-21-works-signalling-annexes/p-0641c17db5982d14f57acc9b (context), gazette-1999-05-21-works-signalling-annexes/p-8f01a8b093aaf17488b7d8b8 (context), gazette-1999-05-21-works-signalling-annexes/p-95eacb4181f3c5b0b762b9b6 (cited), gazette-1999-05-21-works-signalling-annexes/p-1ce1bf5a282d87e020e7b698 (context), road-works-signalling-ministerial-decree-1999/p-014272819fa285710ce01f69 (context), road-works-signalling-ministerial-decree-1999/p-63e386793d173c824a48ba9a (cited), road-works-signalling-ministerial-decree-1999/p-892c0176aadac9ec6fd7e0b9 (context), walloon-worksite-signalling-decree-2020/p-2b557b142f8cfaa1ada797d5 (context), walloon-worksite-signalling-decree-2020/p-f70259084ced33af36e87607 (cited), walloon-worksite-signalling-decree-2020/p-70e9d5bce4b787b270be14a3 (cited), walloon-worksite-signalling-decree-2020/p-dd0a394e64a459594b089656 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ad5209a1-5eff-4924-b9cc-a6bf43311ca5","kind":"obligation","title":"Ministerial decree of 7 May 1999 on signalling works, art. 1.4 (Gazette 21 May 1999; repealed for the Walloon Region from 1 March 2021, save the transitional rule of art. 73 of the Walloon government decree of 16 December 2020): where a lighting device is provided, it works from dusk to dawn and whenever one can no longer see distinctly up to about 200 m, and in clear weather makes the signalling visible from at least 150 m; where lighting signals the works or delimits an obstacle, the white or yellowish lamps may be replaced by amber flashing lights, flashing independently, simultaneously or in sequence","jurisdiction":"BE","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-74e9eca71d87a283a22c3ade","quote":"1.4. Lorsqu’un dispositif d’éclairage est prévu, il fonctionne entre la"},{"id":"e2","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-74e9eca71d87a283a22c3ade","quote":"tombée et le lever du jour ainsi qu’en toute circonstance où il n’est plus"},{"id":"e3","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-74e9eca71d87a283a22c3ade","quote":"possible de voir distinctement jusqu’à une distance d’environ 200 m."},{"id":"e4","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-74e9eca71d87a283a22c3ade","quote":"Par atmosphère limpide, l’éclairage doit rendre la signalisation"},{"id":"e5","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-74e9eca71d87a283a22c3ade","quote":"visible à 150 m au moins."},{"id":"e6","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-74e9eca71d87a283a22c3ade","quote":"Lorsqu’un éclairage est prévu pour signaler le chantier ou délimiter"},{"id":"e7","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-74e9eca71d87a283a22c3ade","quote":"un obstacle, les lampes de couleur blanche ou jaunâtre peuvent être"},{"id":"e8","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-74e9eca71d87a283a22c3ade","quote":"remplacées par des feux jaune-orange clignotants. Les feux peuvent"},{"id":"e9","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-74e9eca71d87a283a22c3ade","quote":"clignoter indépendamment, simultanément ou en cadence."},{"id":"e10","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-70e757faf10642c9b880ccfb","quote":"Article 1er. Dispositions générales."},{"id":"e11","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-95eacb4181f3c5b0b762b9b6","quote":"Art. 13. Le présent arrêté entre en vigueur le premier jour du"},{"id":"e12","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-95eacb4181f3c5b0b762b9b6","quote":"deuxième mois qui suit sa publication au Moniteur belge, à l’exception"},{"id":"e13","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-95eacb4181f3c5b0b762b9b6","quote":"des articles 3 à 7 compris, qui entrent en vigueur le premier jour du"},{"id":"e14","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-63e386793d173c824a48ba9a","quote":"Publicatie: 21 mei 1999"},{"id":"e15","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-63e386793d173c824a48ba9a","quote":"opgeheven voor het Waalse Gewest bij BWG 2020-12-16/26, art. 72, 002; Inwerkingtreding : 01-03-2021"},{"id":"e16","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-f70259084ced33af36e87607","quote":"Het ministerieel besluit van 7 mei 1999 betreffende het signaleren van werken en verkeersbelemmeringen op de openbare weg wordt opgeheven."},{"id":"e17","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-70e9d5bce4b787b270be14a3","quote":"Art. 73. Dit besluit treedt in werking op 1 maart 2021."},{"id":"e18","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-70e9d5bce4b787b270be14a3","quote":"Bij wijze van overgangsmaatregel kunnen voor de toelatingen die overeenkomstig artikel 78.1.1. van de Wegcode of artikel 10, § 2, van het decreet van 19 december 2007 zijn afgeleverd vóór de inwerkingtreding van dit besluit, de signalisatie van werken, met uitzondering van werken van 1e categorie, worden geplaatst overeenkomstig het ministerieel besluit van 7 mei 1999"}],"actor":{"text":"Not named in art. 1.4; inferred from art. 1 (general provisions on signalling works): whoever places the signalling of works on the public road where a lighting device is provided.","evidenceIds":["e10","e1"]},"action":{"text":"Operate the lighting device during the hours and conditions of art. 1.4 so that the signalling is visible from at least 150 m in clear weather.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Art. 1.4 applies only where a lighting device is provided ('Lorsqu’un dispositif d’éclairage est prévu'); it does not itself require a lighting device.","evidenceIds":["e1"]},{"text":"Where lighting is provided to signal the works or to delimit an obstacle, the white or yellowish lamps may be replaced by amber flashing lights, which may flash independently, simultaneously or in sequence (an option, not a duty).","evidenceIds":["e6","e7","e8","e9"]},{"text":"Territorial scope: the Walloon government decree of 16 December 2020 repeals this ministerial decree (art. 72) from 1 March 2021 (art. 73, first paragraph); the Justel consolidation records the repeal for the Walloon Region. In the Walloon Region the decree applies from that date only under the transitional rule of art. 73, second paragraph: for authorisations issued before 1 March 2021 under art. 78.1.1 of the Road Code or art. 10, § 2, of the decree of 19 December 2007, the signalling of works other than category 1 works may still be placed under this ministerial decree. Force in the Flemish and Brussels-Capital Regions on the current date was not verified.","evidenceIds":["e15","e16","e17","e18"]}],"timing":[{"text":"The lighting works between dusk and dawn and in any circumstance where one can no longer see distinctly up to a distance of about 200 m.","evidenceIds":["e1","e2","e3"]},{"text":"Art. 1 entered into force with the decree as a whole on the first day of the second month after its publication in the Gazette of 21 May 1999, that is 1 July 1999; only arts. 3 to 7 entered into force later (art. 13).","evidenceIds":["e11","e12","e13","e14"]}],"quantities":[{"text":"In clear weather the lighting makes the signalling visible from at least 150 m.","evidenceIds":["e4","e5"]}],"limitations":["Source: Official Gazette of 21 May 1999 (gazette-1999-05-21-works-signalling-annexes, archived PDF of the whole issue). The Poppler layout extraction prints the French and Dutch columns side by side on one line, so each quotation is a fragment of one column; both language versions are authentic. This is the wording as first published, not a consolidated text.","The Justel consolidation of the ministerial decree of 7 May 1999 (road-works-signalling-ministerial-decree-1999, text updated to 11 February 2021) shows the same wording with no later amendment, entry into force on 1 July 1999 and a repeal for the Walloon Region from 1 March 2021 (Walloon government decree of 16 December 2020, art. 72). Per the regulatory register, art. 55 of the Flemish traffic regulation of 19 July 2024 takes the place of art. 78 of the 1975 Road Code from 1 June 2027 and whether this ministerial decree survives in Flanders is unknown; no Brussels replacement is saved. Force in each region on 9 December 2026 was not verified.","The archived PDF is a whole Gazette issue that also holds individual appointments and company notices with personal data (an earlier copy pinned in the risk register); nothing from those pages is used here.","The about 200 m visibility threshold triggers the operation of the lighting; the 150 m figure is the visibility the lighting must give in clear weather. Art. 6 relaxes the lighting duties for category 5 daylight works (lk-76337821-244e-43b9-8ee9-336b82f17a63).","For Flie: a site record could carry, as the company's own entries, the works category, the signalling authorisation and the name and telephone number shown on the signalling panel; Flie should not decide the category, the distances or whether the signalling is sufficient, and the authorisation of the mayor or road authority may require more.","LR5 improvement 2026-12-24: split from the compound record lk-48ffbf0a-dade-4701-b3bd-83d016a97a3f (arts. 1.3 and 1.4), which two Opus initial reviews (claude-w25-rev-a f1 and f2, claude-w25-rev-b f1 and f2, package lp-e8eaa875deaedc266684b88f) and a GPT-6.2 review (chatgpt-20261220-1723-lr7c-c8e2 f1, SCOPE, MAJOR) found joined independently amendable provisions with different triggers. This record states art. 1.4 (operation of lighting where it is provided) only, with the flashing option; art. 1.3 is in lk-35c7b8d2-7d3f-4c8b-b3c4-4fe4e8ebb820. Quotations re-checked against the archived Gazette, Justel and Walloon texts.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-48ffbf0a-dade-4701-b3bd-83d016a97a3f","evidenceIds":["e1"],"note":"Atomic successor: art. 1.4 (operation of lighting where it is provided)."}]}
```

## lk-b89e0523-5fdd-469d-bacd-b34a0ec22c7b

- inputSha256: `7388d59fd209380a37fdc88fa484b203c705c8cdc4742f82db8ecab20741eaa3`
- dependencyDigests: `{}`
- passages: gazette-1999-05-21-works-signalling-annexes/p-059d433647db1230c24c0343 (context), gazette-1999-05-21-works-signalling-annexes/p-070a53675a7bf6ae7552407b (cited), gazette-1999-05-21-works-signalling-annexes/p-7078c24e26ff3a89f14faaf2 (context), gazette-1999-05-21-works-signalling-annexes/p-38cdee08379e3c52bce4be27 (context), gazette-1999-05-21-works-signalling-annexes/p-206e693efaac58e58cf22b61 (cited), gazette-1999-05-21-works-signalling-annexes/p-d091fbc5ecbbbad776e35a8a (context), gazette-1999-05-21-works-signalling-annexes/p-e27dcb0ecfa6fc4664e45d84 (cited), gazette-1999-05-21-works-signalling-annexes/p-12ae36c76a22aa3c19693cc8 (context), gazette-1999-05-21-works-signalling-annexes/p-d8875a5526389ddeb131e82c (cited), gazette-1999-05-21-works-signalling-annexes/p-51fd0ba4617bd5628b303c0a (context), road-code-1975/p-ea986bb1b8baed4349586721 (context), road-code-1975/p-3091697348cc6a913acca4c9 (cited), road-code-1975/p-df2333e24d397afd71b646c2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b89e0523-5fdd-469d-bacd-b34a0ec22c7b","kind":"amendment","title":"Royal decree of 7 May 1999 amending the 1975 Road Code, art. 2 (Gazette 21 May 1999, in force on publication): art. 41 of the Road Code is amended so that road users must follow the directions that site supervisors give to ensure the safety of the personnel of works on the public road (new art. 41.3.1, 2°, d) and site supervisors are among those who must use a disc showing sign C3, whose characteristics the Minister sets, to stop traffic (art. 41.3.2); the consolidated Road Code still holds both provisions","jurisdiction":"BE","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-070a53675a7bf6ae7552407b","quote":"7 MAI 1999. — Arrêté royal modifiant l’arrêté royal du 1er décem-"},{"id":"e2","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-206e693efaac58e58cf22b61","quote":"Art. 2. A l’article 41 du même arrêté, modifié par les arrêtés royaux"},{"id":"e3","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-206e693efaac58e58cf22b61","quote":"1° Dans l’intitulé de l’article 41 les mots « et des groupes de"},{"id":"e4","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-206e693efaac58e58cf22b61","quote":"cavaliers » sont remplacés par les mots « , des groupes de cavaliers et"},{"id":"e5","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-206e693efaac58e58cf22b61","quote":"du personnel des chantiers établis sur la voie publique. »;"},{"id":"e6","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-206e693efaac58e58cf22b61","quote":"zichters op de openbare weg. »;"},{"id":"e7","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-206e693efaac58e58cf22b61","quote":"2° L’article 41.3.1. est complété comme suit :"},{"id":"e8","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-206e693efaac58e58cf22b61","quote":"« d) du personnel des chantiers établis sur la voie publique, par les"},{"id":"e9","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-206e693efaac58e58cf22b61","quote":"surveillants de chantiers. »;"},{"id":"e10","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-206e693efaac58e58cf22b61","quote":"3° A l’article 41.3.2. les mots « et chefs de groupes » sont remplacés"},{"id":"e11","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-206e693efaac58e58cf22b61","quote":"par les mots « , chefs de groupes et surveillants de chantiers. »."},{"id":"e12","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-e27dcb0ecfa6fc4664e45d84","quote":"Art. 4. Le présent arrêté entre en vigueur le jour de sa publication"},{"id":"e13","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-d8875a5526389ddeb131e82c","quote":"aux surveillants des travaux ressortissants tant des autorités publiques"},{"id":"e14","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-d8875a5526389ddeb131e82c","quote":"que d’entreprises privées de prendre les mesures de sécurité adéquates;"},{"id":"e15","sourceId":"road-code-1975","passageId":"p-3091697348cc6a913acca4c9","quote":"41.3.1. De weggebruikers moeten de aanwijzingen opvolgen die gegeven worden :"},{"id":"e16","sourceId":"road-code-1975","passageId":"p-3091697348cc6a913acca4c9","quote":"2° om de veiligheid te verzekeren :"},{"id":"e17","sourceId":"road-code-1975","passageId":"p-3091697348cc6a913acca4c9","quote":"[d) van het personeel van de werken op de openbare weg door de werfopzichters.] <KB 1999-05-07/44, art. 2, 014; Inwerkingtreding : 21-05-1999>"},{"id":"e18","sourceId":"road-code-1975","passageId":"p-3091697348cc6a913acca4c9","quote":"41.3.2. Om het verkeer stil te leggen, moeten de militairen, signaalgevers, wegkapiteins [1 groepsleiders, werfopzichters, begeleiders en"},{"id":"e19","sourceId":"road-code-1975","passageId":"p-3091697348cc6a913acca4c9","quote":"gebruik maken van een schijf waarop het verkeersbord C 3 afgebeeld is en waarvan de karakteristieken bepaald worden door de Minister van Verkeerswezen."}],"actor":{"text":"Site supervisors (surveillants de chantiers / werfopzichters) of works on the public road; the operative text names site supervisors without more, while the preamble refers to supervisors of public authorities and of private firms. Road users are bound to follow their directions.","evidenceIds":["e8","e9","e13","e14","e15"]},"action":{"text":"Art. 2 of the royal decree amends Road Code art. 41: it changes the heading, adds to art. 41.3.1 a point d) under which road users follow the directions given by site supervisors for the safety of the personnel of works on the public road, and adds site supervisors to the persons of art. 41.3.2 who must use a disc showing sign C3 to stop traffic.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11"]},"conditions":[{"text":"The directions are given to ensure safety (art. 41.3.1, 2°), here the safety of the personnel of works on the public road (point d).","evidenceIds":["e15","e16","e17"]},{"text":"To stop traffic, site supervisors must use a disc showing sign C3 whose characteristics are set by the Minister (art. 41.3.2, consolidated wording).","evidenceIds":["e18","e19"]}],"timing":[{"text":"The royal decree enters into force on the day of its publication in the Gazette, 21 May 1999 (art. 4); the Justel note on art. 41.3.1 d) gives the same date.","evidenceIds":["e12","e17"]}],"limitations":["Source: Official Gazette of 21 May 1999 (gazette-1999-05-21-works-signalling-annexes, archived PDF of the whole issue). The Poppler layout extraction prints the French and Dutch columns side by side on one line, so each quotation is a fragment of one column; both language versions are authentic. This is the wording as first published, not a consolidated text.","The archived PDF is a whole Gazette issue that also holds individual appointments and company notices with personal data (an earlier copy pinned in the risk register); nothing from those pages is used here.","The consolidated 1975 Road Code is saved (road-code-1975, text updated to 16 October 2026); its art. 41.3.1, 2°, d) and art. 41.3.2 still hold the 1999 wording on site supervisors, with later additions for other groups (escorts and traffic coordinators of exceptional vehicles, royal decree of 2 June 2010). The 1975 Road Code is replaced by federal and regional traffic codes from 1 June 2027 (Flemish traffic regulation, art. 61 and 62; Brussels code of the public road, arts. 25 and 26, whose art. 5 keeps site supervisors as flaggers; Walloon decree of 17 July 2025, per the regulatory register); those successor rules are not stated here.","The French amended heading of art. 41 names 'du personnel des chantiers établis sur la voie publique', the Dutch one 'werfopzichters op de openbare weg'; the two language versions of the heading differ.","Preamble (not a condition of the power): the royal decree's recitals state that personnel working on the public road runs very high risks that have already led to many serious accidents and must be better protected without delay by site supervisors, and that the decree therefore enters into force urgently. The same royal decree also amends arts. 40bis and 59.13 of the Road Code (arts. 1 and 3), which are not stated here.","The ministerial decree of 7 May 1999 that amends the heading of art. 2 of the ministerial decree of 1 December 1975 for site supervisors is stated in lk-dbd3d948-c9bc-4b2f-a547-1378f65e8873; the disc's characteristics are not established here.","For Flie: whether a worker acts as site supervisor on a given job is the company's own assignment; Flie decides no traffic power.","LR5 improvement 2026-12-24: split from the compound record lk-4a088aa2-8167-448e-a87e-8b8eeba144f8, which an Opus initial review (claude-w25-rev-a f1 ATOMICITY MAJOR, f2 EVIDENCE MAJOR, f3, package lp-e8eaa875deaedc266684b88f) and a GPT-6.2 review (chatgpt-20261220-1723-lr7c-c8e2 f1, COVERAGE, MAJOR); a second Opus review (claude-w25-rev-b) passed the joint record with one minor finding. The reviewers disagree on the split; the archived Gazette prints two separate instruments, each with its own entry-into-force article (royal decree art. 4, ministerial decree art. 2), so they are kept apart. This record states the royal decree's amendment of Road Code art. 41 with the safety purpose of 41.3.1, 2°, as the scope and the recital moved to the limitations. Quotations re-checked against the archived Gazette and consolidated Road Code.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-4a088aa2-8167-448e-a87e-8b8eeba144f8","evidenceIds":["e2"],"note":"Atomic successor: royal decree of 7 May 1999, art. 2 (amendment of Road Code art. 41)."}]}
```

## lk-dbd3d948-c9bc-4b2f-a547-1378f65e8873

- inputSha256: `ce32f3bacc81a5545b00d2fc53cd8b5cb176b921bce25a404069f640805de544`
- dependencyDigests: `{}`
- passages: gazette-1999-05-21-works-signalling-annexes/p-de8cfa0e5451e499a3567f74 (context), gazette-1999-05-21-works-signalling-annexes/p-3330610e7c3435e8e8bf56fe (cited), gazette-1999-05-21-works-signalling-annexes/p-af27bb28aad58c5b5bf51d65 (cited), gazette-1999-05-21-works-signalling-annexes/p-34ea0f2769bf9db3863bb059 (cited), gazette-1999-05-21-works-signalling-annexes/p-54296e676f09d4a8ced7b778 (cited), gazette-1999-05-21-works-signalling-annexes/p-0641c17db5982d14f57acc9b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-dbd3d948-c9bc-4b2f-a547-1378f65e8873","kind":"amendment","title":"Ministerial decree of 7 May 1999 amending the ministerial decree of 1 December 1975 on the characteristics of certain discs, signals and plates, art. 1 (Gazette 21 May 1999, in force on publication): in the heading of art. 2 of the 1975 ministerial decree, 'and the group leaders' becomes ', the group leaders and the site supervisors'; the preamble links this to the disc with which site supervisors stop traffic under Road Code art. 41.3.2; the 1975 decree and the disc's characteristics are not archived","jurisdiction":"BE","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-3330610e7c3435e8e8bf56fe","quote":"7 MAI 1999. — Arrêté ministériel modifiant l’arrêté ministériel du"},{"id":"e2","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-3330610e7c3435e8e8bf56fe","quote":"1er décembre 1975 déterminant les caractéristiques de certains"},{"id":"e3","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-3330610e7c3435e8e8bf56fe","quote":"la police de la circulation routière, notamment l’article 41.3.2., modifié"},{"id":"e4","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-af27bb28aad58c5b5bf51d65","quote":"circulation routière habilite les surveillants de chantiers, tant des"},{"id":"e5","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-af27bb28aad58c5b5bf51d65","quote":"aux usagers, de même qu’à arrêter la circulation au moyen d’un disque;"},{"id":"e6","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-af27bb28aad58c5b5bf51d65","quote":"que l’on doit immédiatement fixer quelles sont les caractéristiques de ce"},{"id":"e7","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-34ea0f2769bf9db3863bb059","quote":"Article 1 . Dans l’intitulé de l’article 2 de l’arrêté ministériel du"},{"id":"e8","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-34ea0f2769bf9db3863bb059","quote":"« et les chefs de groupes » sont remplacés par les mots « , les chefs de"},{"id":"e9","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-34ea0f2769bf9db3863bb059","quote":"groupes et les surveillants de chantiers »."},{"id":"e10","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-34ea0f2769bf9db3863bb059","quote":"Artikel 1. In het opschrift van artikel 2 van het ministerieel besluit"},{"id":"e11","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-54296e676f09d4a8ced7b778","quote":"Art. 2. Le présent arrêté entre en vigueur le jour de sa publication au"}],"actor":{"text":"Site supervisors (surveillants de chantiers / werfopzichters) who stop traffic with a disc under Road Code art. 41.3.2; the preamble refers to supervisors of public authorities and of private firms.","evidenceIds":["e4","e5","e9"]},"action":{"text":"Art. 1 replaces, in the heading of art. 2 of the ministerial decree of 1 December 1975, the words 'et les chefs de groupes' / 'en de groepsleiders' by ', les chefs de groupes et les surveillants de chantiers' / ', de groepsleiders en de werfopzichters'. It changes a heading; it puts no text or marking on the disc.","evidenceIds":["e1","e2","e7","e8","e9","e10"]},"conditions":[{"text":"The preamble states that the royal decree of 7 May 1999 empowers site supervisors to give directions to road users and to stop traffic with a disc, and that the characteristics of that disc must be fixed immediately; it cites Road Code art. 41.3.2 as amended by that royal decree.","evidenceIds":["e3","e4","e5","e6"]}],"timing":[{"text":"The ministerial decree enters into force on the day of its publication in the Gazette, 21 May 1999 (art. 2).","evidenceIds":["e11"]}],"limitations":["Source: Official Gazette of 21 May 1999 (gazette-1999-05-21-works-signalling-annexes, archived PDF of the whole issue). The Poppler layout extraction prints the French and Dutch columns side by side on one line, so each quotation is a fragment of one column; both language versions are authentic. This is the wording as first published, not a consolidated text.","The archived PDF is a whole Gazette issue that also holds individual appointments and company notices with personal data (an earlier copy pinned in the risk register); nothing from those pages is used here.","The ministerial decree of 1 December 1975 determining the characteristics of certain discs, signals and plates is not archived, in its original or consolidated form; what its art. 2 prescribes for the disc, and whether it was later amended, replaced or regionalised, is unknown. Its title (e1, e2) shows that it sets the characteristics of discs; that art. 2 is the disc article is inferred from the preamble, not read.","The royal decree of 7 May 1999 that amends Road Code art. 41 is stated in lk-b89e0523-5fdd-469d-bacd-b34a0ec22c7b. The 1975 Road Code is replaced by federal and regional traffic codes from 1 June 2027, per the regulatory register; the effect on the 1975 ministerial decree is not established here.","For Flie: Flie does not state which disc a site supervisor must carry; the company follows the authority's instructions.","LR5 improvement 2026-12-24: split from the compound record lk-4a088aa2-8167-448e-a87e-8b8eeba144f8, which an Opus initial review (claude-w25-rev-a f1 ATOMICITY MAJOR, f2 EVIDENCE MAJOR, f3, package lp-e8eaa875deaedc266684b88f) and a GPT-6.2 review (chatgpt-20261220-1723-lr7c-c8e2 f1, COVERAGE, MAJOR); a second Opus review (claude-w25-rev-b) passed the joint record with one minor finding. This record states the ministerial decree's art. 1 only and corrects the earlier wording, which said the decree adds site supervisors 'to the heading on the disc': art. 1 amends the heading of art. 2 of the 1975 ministerial decree (claude-w25-rev-a f2). Quotations re-checked against the archived Gazette.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-4a088aa2-8167-448e-a87e-8b8eeba144f8","evidenceIds":["e7"],"note":"Atomic successor: ministerial decree of 7 May 1999, art. 1 (heading of art. 2 of the ministerial decree of 1 December 1975)."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### gazette-1999-05-21-works-signalling-annexes p-0641c17db5982d14f57acc9b (context by lk-35c7b8d2-7d3f-4c8b-b3c4-4fe4e8ebb820, lk-ad5209a1-5eff-4924-b9cc-a6bf43311ca5, lk-dbd3d948-c9bc-4b2f-a547-1378f65e8873)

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

### gazette-1999-05-21-works-signalling-annexes p-70e757faf10642c9b880ccfb (cited by lk-35c7b8d2-7d3f-4c8b-b3c4-4fe4e8ebb820, lk-ad5209a1-5eff-4924-b9cc-a6bf43311ca5)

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

### gazette-1999-05-21-works-signalling-annexes p-74e9eca71d87a283a22c3ade (cited by lk-35c7b8d2-7d3f-4c8b-b3c4-4fe4e8ebb820, lk-ad5209a1-5eff-4924-b9cc-a6bf43311ca5)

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

### gazette-1999-05-21-works-signalling-annexes p-a5af106413a10011a784f2ca (context by lk-35c7b8d2-7d3f-4c8b-b3c4-4fe4e8ebb820, lk-ad5209a1-5eff-4924-b9cc-a6bf43311ca5)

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

### gazette-1999-05-21-works-signalling-annexes p-8f01a8b093aaf17488b7d8b8 (context by lk-35c7b8d2-7d3f-4c8b-b3c4-4fe4e8ebb820, lk-818653db-b888-483b-8bad-a54d6345bd48, lk-917b1dd0-ce4f-43c2-a2c4-9c5749dba741, lk-9c71b57a-5dde-49da-94b4-e4f9360b4cfe, lk-ab418d53-1a36-4175-a3f1-287e019daa4c, lk-ad5209a1-5eff-4924-b9cc-a6bf43311ca5)

```text
Art. 12. S’agissant des autorisations délivrées conformément à l’arti- Art. 12. Voor de toelatingen, overeenkomstig artikel 78.1.1. van het
cle 78.1.1. de l’arrêté royal du 1er décembre 1975 portant règlement koninklijk besluit van 1 december 1975 houdende algemeen reglement
général sur la police de la circulation routière, avant la mise en vigueur op de politie van het wegverkeer, afgegeven v——r de datum van de
du présent arrêté, la signalisation des chantiers à l’exception des inwerkingtreding van dit besluit, mag de signalisatie voor de werken
chantiers de 1ère catégorie, peut être placée comme prévu dans l’arrêté geplaatst worden zoals bepaald in het ministerieel besluit van 25 maart
ministériel du 25 mars 1977 relatif à la signalisation des chantiers et des 1977 betreffende het signaleren van werken en verkeersbelemmeringen
obstacles sur la voie publique. op de openbare weg, met uitzondering voor de werken van de 1ste
categorie.
CHAPITRE V. — Mise en vigueur HOOFDSTUK V. — Inwerkingtreding
```

### gazette-1999-05-21-works-signalling-annexes p-95eacb4181f3c5b0b762b9b6 (cited by lk-35c7b8d2-7d3f-4c8b-b3c4-4fe4e8ebb820, lk-818653db-b888-483b-8bad-a54d6345bd48, lk-917b1dd0-ce4f-43c2-a2c4-9c5749dba741, lk-9c71b57a-5dde-49da-94b4-e4f9360b4cfe, lk-ab418d53-1a36-4175-a3f1-287e019daa4c, lk-ad5209a1-5eff-4924-b9cc-a6bf43311ca5)

```text
Art. 13. Le présent arrêté entre en vigueur le premier jour du Art. 13. Dit besluit treedt in werking de eerste dag van de tweede
deuxième mois qui suit sa publication au Moniteur belge, à l’exception maand na die waarin het is bekendgemaakt in het Belgisch Staatsblad,
des articles 3 à 7 compris, qui entrent en vigueur le premier jour du met uitzondering van de artikelen 3 tot en met 7, die in werking treden
cinquième mois qui suit sa publication au Moniteur belge. de eerste dag van de vijfde maand na die waarin zij zijn bekendge-
maakt in het Belgisch Staatsblad.
Bruxelles, le 7 mai 1999. Brussel, 7 mei 1999.
Le Ministre de l’Intérieur, De Minister van Binnenlandse Zaken,
L. VAN DEN BOSSCHE L. VAN DEN BOSSCHE
Le Secrétaire d’Etat à la Sécurité, De Staatssecretaris voor Veiligheid,
J. PEETERS J. PEETERS
MONITEUR BELGE — 21.05.1999 — BELGISCH STAATSBLAD 17823
ANNEXE 1 BIJLAGE 1
à l’arrêté ministériel relatif à la signalisation des chantiers et des bij het ministerieel besluit betreffende het signaleren van werken en
obstacles sur la voie publique. verkeersbelemmeringen op de openbare weg.
Vu pour être annexé à l’arrêté ministériel du 7 mai 1999 relatif à la Gezien om te worden gevoegd bij het ministerieel besluit van
signalisation des chantiers et des obstacles sur la voie publique. 7 mei 1999 betreffende het signaleren van werken en verkeersbelem-
meringen op de openbare weg.
Le Ministre de l’Intérieur, De Minister van Binnenlandse Zaken,
L. VAN DEN BOSSCHE L. VAN DEN BOSSCHE
Le Secrétaire d’Etat à la Sécurité, De Staatssecretaris voor Veiligheid,
```

### gazette-1999-05-21-works-signalling-annexes p-1ce1bf5a282d87e020e7b698 (context by lk-35c7b8d2-7d3f-4c8b-b3c4-4fe4e8ebb820, lk-818653db-b888-483b-8bad-a54d6345bd48, lk-917b1dd0-ce4f-43c2-a2c4-9c5749dba741, lk-9c71b57a-5dde-49da-94b4-e4f9360b4cfe, lk-ab418d53-1a36-4175-a3f1-287e019daa4c, lk-ad5209a1-5eff-4924-b9cc-a6bf43311ca5)

```text
J. PEETERS J. PEETERS
17824 MONITEUR BELGE — 21.05.1999 — BELGISCH STAATSBLAD
ANNEXE 2 BIJLAGE 2
à l’arrêté ministériel relatif à la signalisation des chantiers et des bij het ministerieel besluit betreffende het signaleren van werken en
obstacles sur la voie publique. verkeersbelemmeringen op de openbare weg.
MONITEUR BELGE — 21.05.1999 — BELGISCH STAATSBLAD 17825
Pour la signalisation d’un même chantier, le balisage qui est placé à Voor de signalisatie van eenzelfde werk moeten de bakens die rechts
droite ou à gauche du conducteur, doit être du même type. of links van de bestuurder worden geplaatst van hetzelfde type zijn.
17826 MONITEUR BELGE — 21.05.1999 — BELGISCH STAATSBLAD
MONITEUR BELGE — 21.05.1999 — BELGISCH STAATSBLAD 17827
Vu pour être annexé à l’arrêté ministériel du 7 mai 1999 relatif à la Gezien om te worden gevoegd bij het ministerieel besluit van
signalisation des chantiers et des obstacles sur la voie publique. 7 mei 1999 betreffende het signaleren van werken en verkeersbelem-
meringen op de openbare weg.
Le Ministre de l’Intérieur, De Minister van Binnenlandse Zaken,
L. VAN DEN BOSSCHE L. VAN DEN BOSSCHE
Le Secrétaire d’Etat à la Sécurité, De Staatssecretaris voor Veiligheid,
J. PEETERS J. PEETERS
17828 MONITEUR BELGE — 21.05.1999 — BELGISCH STAATSBLAD
ANNEXE 3 BIJLAGE 3
à l’arrêté ministériel relatif à la signalisation des chantiers et des bij het ministerieel besluit betreffende het signaleren van werken en
```

### road-works-signalling-ministerial-decree-1999 p-014272819fa285710ce01f69 (context by lk-35c7b8d2-7d3f-4c8b-b3c4-4fe4e8ebb820, lk-818653db-b888-483b-8bad-a54d6345bd48, lk-917b1dd0-ce4f-43c2-a2c4-9c5749dba741, lk-9c71b57a-5dde-49da-94b4-e4f9360b4cfe, lk-ab418d53-1a36-4175-a3f1-287e019daa4c, lk-ad5209a1-5eff-4924-b9cc-a6bf43311ca5)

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

### road-works-signalling-ministerial-decree-1999 p-63e386793d173c824a48ba9a (cited by lk-35c7b8d2-7d3f-4c8b-b3c4-4fe4e8ebb820, lk-818653db-b888-483b-8bad-a54d6345bd48, lk-917b1dd0-ce4f-43c2-a2c4-9c5749dba741, lk-9c71b57a-5dde-49da-94b4-e4f9360b4cfe, lk-ab418d53-1a36-4175-a3f1-287e019daa4c, lk-ad5209a1-5eff-4924-b9cc-a6bf43311ca5)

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

### road-works-signalling-ministerial-decree-1999 p-892c0176aadac9ec6fd7e0b9 (context by lk-35c7b8d2-7d3f-4c8b-b3c4-4fe4e8ebb820, lk-818653db-b888-483b-8bad-a54d6345bd48, lk-917b1dd0-ce4f-43c2-a2c4-9c5749dba741, lk-9c71b57a-5dde-49da-94b4-e4f9360b4cfe, lk-ab418d53-1a36-4175-a3f1-287e019daa4c, lk-ad5209a1-5eff-4924-b9cc-a6bf43311ca5)

```text
Inhoudstafel
HOOFDSTUK I. - Signaleren van werken.
```

### walloon-worksite-signalling-decree-2020 p-2b557b142f8cfaa1ada797d5 (context by lk-35c7b8d2-7d3f-4c8b-b3c4-4fe4e8ebb820, lk-818653db-b888-483b-8bad-a54d6345bd48, lk-917b1dd0-ce4f-43c2-a2c4-9c5749dba741, lk-9c71b57a-5dde-49da-94b4-e4f9360b4cfe, lk-ab418d53-1a36-4175-a3f1-287e019daa4c, lk-ad5209a1-5eff-4924-b9cc-a6bf43311ca5)

```text
Artikel 45 is van toepassing wanneer de container zo geplaatst is dat de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen genoodzaakt zijn de rijbaan te volgen.
Een opschrift of een bord waarop in het geel, op een zwarte achtergrond, de naam staat van de verantwoordelijke voor de signalisatie en diens telefoonnummer, wordt aangebracht op één van de zijkanten van de container.
De bepalingen van de leden 1 tot 3 zijn niet van toepassing op de containers die op een parking geplaatst zijn die niet aan de rijbaan grenst en op de plaatsen waar ze het verkeer noch van de bestuurders noch van de voetgangers hinderen.
Als het niet meer mogelijk is om tot een afstand van ca. 200 m duidelijk te zien, worden containers en verkeersbelemmeringen met lampen aangegeven.
----------
(1)<BWG 2024-06-06/35, art. 31, 002; Inwerkingtreding : 28-11-2024>
HOOFDSTUK XX. - Slotbepalingen
```

### walloon-worksite-signalling-decree-2020 p-f70259084ced33af36e87607 (cited by lk-35c7b8d2-7d3f-4c8b-b3c4-4fe4e8ebb820, lk-818653db-b888-483b-8bad-a54d6345bd48, lk-917b1dd0-ce4f-43c2-a2c4-9c5749dba741, lk-9c71b57a-5dde-49da-94b4-e4f9360b4cfe, lk-ab418d53-1a36-4175-a3f1-287e019daa4c, lk-ad5209a1-5eff-4924-b9cc-a6bf43311ca5)

```text
Art. 72. Het ministerieel besluit van 7 mei 1999 betreffende het signaleren van werken en verkeersbelemmeringen op de openbare weg wordt opgeheven.
```

### walloon-worksite-signalling-decree-2020 p-70e9d5bce4b787b270be14a3 (cited by lk-35c7b8d2-7d3f-4c8b-b3c4-4fe4e8ebb820, lk-818653db-b888-483b-8bad-a54d6345bd48, lk-917b1dd0-ce4f-43c2-a2c4-9c5749dba741, lk-9c71b57a-5dde-49da-94b4-e4f9360b4cfe, lk-ab418d53-1a36-4175-a3f1-287e019daa4c, lk-ad5209a1-5eff-4924-b9cc-a6bf43311ca5)

```text
Art. 73. Dit besluit treedt in werking op 1 maart 2021.
Bij wijze van overgangsmaatregel kunnen voor de toelatingen die overeenkomstig artikel 78.1.1. van de Wegcode of artikel 10, § 2, van het decreet van 19 december 2007 zijn afgeleverd vóór de inwerkingtreding van dit besluit, de signalisatie van werken, met uitzondering van werken van 1e categorie, worden geplaatst overeenkomstig het ministerieel besluit van 7 mei 1999 betreffende het signaleren van werken en verkeersbelemmeringen op de openbare weg.
```

### walloon-worksite-signalling-decree-2020 p-dd0a394e64a459594b089656 (context by lk-35c7b8d2-7d3f-4c8b-b3c4-4fe4e8ebb820, lk-818653db-b888-483b-8bad-a54d6345bd48, lk-917b1dd0-ce4f-43c2-a2c4-9c5749dba741, lk-9c71b57a-5dde-49da-94b4-e4f9360b4cfe, lk-ab418d53-1a36-4175-a3f1-287e019daa4c, lk-ad5209a1-5eff-4924-b9cc-a6bf43311ca5)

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

### gazette-1999-05-21-works-signalling-annexes p-110b1d121225e73ac5693b8f (context by lk-818653db-b888-483b-8bad-a54d6345bd48, lk-917b1dd0-ce4f-43c2-a2c4-9c5749dba741, lk-9c71b57a-5dde-49da-94b4-e4f9360b4cfe, lk-ab418d53-1a36-4175-a3f1-287e019daa4c)

```text
distance d’environ 200 m; mogelijk is duidelijk te zien tot op een afstand van ongeveer 200 m;
- à la 6ème catégorie, les chantiers mobiles qui gênent momentané- - tot de 6e categorie, de mobiele werken die vanwege hun relatief lage
ment la circulation à cause de leur vitesse de déplacement faible ou verplaatsingssnelheid of vanwege hun veelvuldig stilstaan voor het
d’arrêts fréquents, dus à l’exécution de travaux. uitvoeren van werken slechts kortstondig het verkeer hinderen.
17810 MONITEUR BELGE — 21.05.1999 — BELGISCH STAATSBLAD
```

### gazette-1999-05-21-works-signalling-annexes p-1890f7854f91c6503fef282d (cited by lk-818653db-b888-483b-8bad-a54d6345bd48, lk-917b1dd0-ce4f-43c2-a2c4-9c5749dba741, lk-9c71b57a-5dde-49da-94b4-e4f9360b4cfe, lk-ab418d53-1a36-4175-a3f1-287e019daa4c)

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

### gazette-1999-05-21-works-signalling-annexes p-de5c16a312d907ecb21857f5 (cited by lk-818653db-b888-483b-8bad-a54d6345bd48, lk-917b1dd0-ce4f-43c2-a2c4-9c5749dba741, lk-9c71b57a-5dde-49da-94b4-e4f9360b4cfe, lk-ab418d53-1a36-4175-a3f1-287e019daa4c)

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

### road-works-signalling-ministerial-decree-1999 p-e4a64397e1703f69fb0c56e1 (context by lk-818653db-b888-483b-8bad-a54d6345bd48, lk-917b1dd0-ce4f-43c2-a2c4-9c5749dba741, lk-9c71b57a-5dde-49da-94b4-e4f9360b4cfe, lk-ab418d53-1a36-4175-a3f1-287e019daa4c)

```text
Artikel 1. Algemene bepalingen.
1.1. De signalisatie van de werken moet aangebracht worden met de meeste zorg en moet tijdens de volledige duur van de werken zuiver en instandgehouden worden zodanig dat zij voor de weggebruikers identificeerbaar blijft.
1.2.1. Ter verzekering van de veiligheid van het verkeer mag de toelating, voorzien in artikel 78.1.1. van het algemeen reglement op de politie van het wegverkeer, naast de door dit besluit opgelegde maatregelen, aanvullende verkeerstekens voorzien.
De toelating moet zich op het werk bevinden en vertoond worden op elk verzoek van de bevoegde overheid.
1.2.2. Het werk mag slechts beginnen wanneer de signalisatie aangebracht is.
1.3.1. Al de verkeersborden moeten van het retroflecterend type of van het type met eigen verlichting zijn.
De afwisselende witte en rode strepen bedoeld in de artikelen 7.1.1° en 8.1. en in de bijlagen bij dit besluit, moeten retroflecterend zijn.
1.3.2. De bepalingen betreffende de afmetingen en de plaatsing van de verkeerstekens en van de onderborden, voorzien in het ministerieel besluit van 11 oktober 1976, waarbij de minimumafmetingen en de bijzondere plaatsingsvoorwaarden van de verkeerstekens worden bepaald, zijn van toepassing.
1.4. Wanneer een verlichtingstoestel voorzien is, werkt het tussen het vallen van de avond en het aanbreken van de dag en in alle omstandigheden wanneer het niet meer mogelijk is duidelijk te zien tot op een afstand van ongeveer 200 m.
Bij helder weer moet de verlichting de signalisatie zichtbaar maken op ten minste 150 m.
Wanneer een verlichting is voorzien om het werk of om een hindernis te signaleren of af te bakenen, mogen de witte of geelachtige lampen vervangen worden door oranjegele knipperlichten. De lichten mogen onafhankelijk, gelijktijdig of opeenvolgend knipperen.
1.5.1. De verkeerstekens worden overeenkomstig de bepalingen van artikel 78.1.2. van het algemeen reglement op de politie van het wegverkeer, weggenomen zodra het werk beëindigd is. Dit geldt eveneens voor het signalisatiemateriaal en voor de borden waarop in het geel, op een zwarte achtergrond, de naam staat van de verantwoordelijke voor de signalisatie en diens telefoonnummer.
1.5.2. Buiten de werkuren, ondermeer 's avonds evenals gedurende de weekends en telkens als het werk voor een bepaalde tijd onderbroken wordt, worden de verkeersborden die er alsdan niet meer nodig zijn, afdoende bedekt of weggenomen.
1.6. Indien aan het begin van het werk een hek geplaatst wordt, beslaat het een breedte die minstens gelijk is aan deze welke nodig is om het werk in alle veiligheid te kunnen uitvoeren.
1.7. Wanneer de inplanting van een werk een omlegging van het verkeer meebrengt, wordt een volledige reisweg van deze omlegging gesignaleerd.
Indien het begin van de omlegging niet samenvalt met dat van het werk, moet de signalisatie geplaatst worden op de plaats waar deze omlegging aanvangt.
1.8. Behoudens in uitzonderlijke gevallen mogen de verkeersborden C43 geen andere snelheidsbeperkingen aanduiden dan die welke door dit besluit voorzien zijn.
1.9. In beginsel wordt de signalisatie op afstand slechts aangebracht op de openbare weg waar het werk uitgevoerd wordt.
Wanneer de plaatsgesteldheid het rechtvaardigt, mag zij eveneens op andere openbare wegen aangebracht worden.
1.10. Inrichtingen bestemd om botsingen te absorberen, al dan niet op een voertuig bevestigd, mogen gebruikt worden.
```

### road-works-signalling-ministerial-decree-1999 p-4bcddb812225bb75c0e92373 (cited by lk-818653db-b888-483b-8bad-a54d6345bd48, lk-917b1dd0-ce4f-43c2-a2c4-9c5749dba741, lk-9c71b57a-5dde-49da-94b4-e4f9360b4cfe, lk-ab418d53-1a36-4175-a3f1-287e019daa4c)

```text
1.11. Wanneer op een openbare weg verschillende snelheidsbeperkingen opgelegd zijn, wordt met de maximum hoogste toegelaten snelheid rekening gehouden om de categorie van het werk vast te stellen.
De werken worden in zes categorieën gerangschikt.
Behoren :
- tot de 1e categorie, de werken ingeplant op autosnelwegen en op openbare wegen waar de maximum toegelaten snelheid hoger is dan 90 km/h;
- tot de 2e categorie, de werken ingeplant op openbare wegen waar de maximum toegelaten snelheid hoger is dan 50 km/h en lager dan of gelijk aan 90 km/h;
- tot de 3e categorie, de werken ingeplant op openbare wegen waar de maximum toegelaten snelheid lager is dan of gelijk aan 50 km/h;
- tot de 4e categorie, de werken die ingeplant zijn buiten de rijbaan maar die een gevaar betekenen voor de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen;
- tot de 5e categorie, de werken die uitgevoerd worden tussen het aanbreken van de dag en het vallen van de avond en wanneer het mogelijk is duidelijk te zien tot op een afstand van ongeveer 200 m;
- tot de 6e categorie, de mobiele werken die vanwege hun relatief lage verplaatsingssnelheid of vanwege hun veelvuldig stilstaan voor het uitvoeren van werken slechts kortstondig het verkeer hinderen.
```

### road-works-signalling-ministerial-decree-1999 p-b0ea9bc2c303776ee07b102e (context by lk-818653db-b888-483b-8bad-a54d6345bd48, lk-917b1dd0-ce4f-43c2-a2c4-9c5749dba741, lk-9c71b57a-5dde-49da-94b4-e4f9360b4cfe, lk-ab418d53-1a36-4175-a3f1-287e019daa4c)

```text
Art. 2. Werken van 1e categorie.
2.1. Werken die het verkeer sterk hinderen.
Het betreft werken die op welke plaats ook, zo breed zijn dat ten minste één rijstrook of de breedte van één rijstrook onttrokken wordt aan het verkeer op de rijbaan.
2.1.1. Op de autosnelwegen.
2.1.1.1° Signalisatie op afstand :
a) De hierna vermelde afstanden zijn benaderend en worden gemeten vanaf het verkeersbord A31; zij mogen aangepast worden aan de plaatsgesteldheid.
b) Het verkeersbord A31 wordt geplaatst op ten minste 150 m van het werk. Indien de plaatsgesteldheid het toelaat, wordt een geleiding vanaf dit verkeersbord uitgezet.
Indien het verkeersbord A31 geplaatst wordt op een plaats die verder af ligt, moet de afstand waarop het werk opgesteld is, bij benadering vermeld worden op een onderbord van het type I van bijlage 1 bij dit besluit.
In dit geval begint de geleiding eveneens op deze plaats.
De geleiding wordt aangebracht door de middelen van type I van bijlage 2 bij dit besluit.
Deze bakens zijn ten hoogste 5 m van elkaar verwijderd.
Er worden ten minste twee verkeersborden D1, waarvan de pijl onder een hoek van ongeveer 45° naar beneden gericht is, geplaatst boven de bakens, op ongeveer 50 m van elkaar.
Afwisselend wordt minstens één baken op twee voorzien van een verlichting met witte of geelachtige lampen.
De inrichting van type I van bijlage 3 bij dit besluit mag worden geplaatst. In dit geval, worden de verkeersborden A31 en D1 opgenomen in de inrichting.
c) De verkeersborden van het model F79 tot F85 worden geplaatst op 1.500 m en herhaald op 1.000 m en op 250 m.
Op het eerste verkeersbord wordt een oranjegeel knipperlicht aangebracht.
d) Een verkeersbord C43 dat de snelheid beperkt tot 90 km/h wordt geplaatst op 1.100 m; het wordt op 300 m aangekondigd door een identiek verkeersbord, aangevuld met een onderbord van het type I van bijlage 1 bij dit besluit.
Een verkeersbord C43 dat de snelheid beperkt tot 70 km/h wordt geplaatst op 500 m en herhaald op 150 m.
Indien de plaatsgesteldheid het vereist, wordt op 150 m evenwel een verkeersbord C43 geplaatst, dat de snelheid beperkt tot 50 km/h.
De toelating waarvan sprake in artikel 1.2.1. van dit besluit mag bovendien voorbij het verkeersbord A31 een snelheidsbeperking tot 30 km/h voorzien.
```

### gazette-1999-05-21-works-signalling-annexes p-d845e94398cbbba81845289c (cited by lk-818653db-b888-483b-8bad-a54d6345bd48)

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

### gazette-1999-05-21-works-signalling-annexes p-6b6687b4bc62b571cdcda0e5 (cited by lk-818653db-b888-483b-8bad-a54d6345bd48, lk-917b1dd0-ce4f-43c2-a2c4-9c5749dba741)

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

### gazette-1999-05-21-works-signalling-annexes p-3af17c467258e4f7d8ebfc0f (cited by lk-818653db-b888-483b-8bad-a54d6345bd48, lk-917b1dd0-ce4f-43c2-a2c4-9c5749dba741)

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

### gazette-1999-05-21-works-signalling-annexes p-287071603d125224bb44fc8b (cited by lk-818653db-b888-483b-8bad-a54d6345bd48, lk-917b1dd0-ce4f-43c2-a2c4-9c5749dba741, lk-9c71b57a-5dde-49da-94b4-e4f9360b4cfe, lk-ab418d53-1a36-4175-a3f1-287e019daa4c)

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

### gazette-1999-05-21-works-signalling-annexes p-25112819795af3ee67e15fb5 (cited by lk-917b1dd0-ce4f-43c2-a2c4-9c5749dba741, lk-9c71b57a-5dde-49da-94b4-e4f9360b4cfe, lk-ab418d53-1a36-4175-a3f1-287e019daa4c)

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

### gazette-1999-05-21-works-signalling-annexes p-fee49b85d050e6f92a2c3c96 (cited by lk-9c71b57a-5dde-49da-94b4-e4f9360b4cfe, lk-ab418d53-1a36-4175-a3f1-287e019daa4c)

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

### gazette-1999-05-21-works-signalling-annexes p-145f3aa091593e9553ce16a2 (cited by lk-9c71b57a-5dde-49da-94b4-e4f9360b4cfe, lk-ab418d53-1a36-4175-a3f1-287e019daa4c)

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

### gazette-1999-05-21-works-signalling-annexes p-f753677747a271babdc0b4ce (cited by lk-9c71b57a-5dde-49da-94b4-e4f9360b4cfe, lk-ab418d53-1a36-4175-a3f1-287e019daa4c)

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

### gazette-1999-05-21-works-signalling-annexes p-0746902fc970ffdc8eb241b3 (cited by lk-9c71b57a-5dde-49da-94b4-e4f9360b4cfe, lk-ab418d53-1a36-4175-a3f1-287e019daa4c)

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

### gazette-1999-05-21-works-signalling-annexes p-b5f38303d781b1e33c4870de (cited by lk-9c71b57a-5dde-49da-94b4-e4f9360b4cfe)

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

### gazette-1999-05-21-works-signalling-annexes p-799b0716c296a5594799a738 (context by lk-9c71b57a-5dde-49da-94b4-e4f9360b4cfe)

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

### gazette-1999-05-21-works-signalling-annexes p-059d433647db1230c24c0343 (context by lk-b89e0523-5fdd-469d-bacd-b34a0ec22c7b)

```text
Art. 22. Le Roi fixe la date d’entrée en vigueur de la présente loi. Il Art. 22. De Koning bepaalt de datum waarop deze wet in werking
détermine également les dispositions transitoires applicables aux treedt. Hij bepaalt eveneens de overgangsbepalingen die van toepas-
demandes introduites avant cette date. sing zijn op de aanvragen ingediend vóór deze datum.
Promulguons la présente loi, ordonnons qu’elle soit revêtue du sceau Kondigen deze wet af, bevelen dat zij met ’s Lands zegel zal worden
de l’Etat et publiée par le Moniteur belge. bekleed en door het Belgisch Staatsblad zal worden bekendgemaakt.
Donné à Bruxelles, le 30 avril 1999. Gegeven te Brussel, 30 april 1999.
ALBERT ALBERT
Par le Roi : Van Koningswege :
La Ministre de l’Emploi et du Travail, De Minister van Tewerkstelling en Arbeid,
Mme M. SMET Mevr. M. SMET
Le Ministre de l’Intérieur, De Minister van Binnenlandse Zaken,
L. VAN DEN BOSSCHE L. VAN DEN BOSSCHE
Scellé du sceau de l’Etat : Met ’s Lands zegel gezegeld :
Le Ministre de la Justice, De Minister van Justitie,
T. VAN PARYS T. VAN PARYS
Note Nota
(1) Session 1998-1999. (1) Zitting 1998-1999.
Chambre des représentants. Kamer van volksvertegenwoordigers.
Documents de la Chambre des représentants. — Projet de loi, 2072, Gedr. St. van de Kamer van volksvertegenwoordigers. — Wetsontwerp,
n˚ 1. — Amendements, 2072, n˚ 2. — Rapport, 2072, n˚ 3. — Texte 2072, nr. 1. — Amendementen, 2072, nr. 2. — Verslag, 2072, nr. 3. —
```

### gazette-1999-05-21-works-signalling-annexes p-070a53675a7bf6ae7552407b (cited by lk-b89e0523-5fdd-469d-bacd-b34a0ec22c7b)

```text
adopté par la commission, 2072, n˚ 4. — Texte adopté en séance plénière Tekst aangenomen door de commissie, 2072, nr. 4. — Tekst aangenomen
et transmis au Sénat, 2072, n˚ 5. in plenaire vergadering en overgezonden aan de Senaat, 2072, nr. 5.
Annales de la Chambre. — 31 mars et 1er avril 1999. Handelingen van de Kamer. — 31 maart en 1 april 1999.
Sénat. Senaat.
Document du Sénat. — Projet transmis par la Chambre des représen- Gedr. St. van de Senaat. — Ontwerp overgezonden door de Kamer van
tants, 1-1359, n˚ 1. — Projet non évoqué par le Sénat, 1-1359, n˚ 2. volksvertegenwoordigers, 1-1359, nr. 1. — Ontwerp niet geëvoceerd
door de Senaat, 1-1359, nr. 2.
17804 MONITEUR BELGE — 21.05.1999 — BELGISCH STAATSBLAD
MINISTERE DES COMMUNICATIONS MINISTERIE VAN VERKEER
ET DE L’INFRASTRUCTURE EN INFRASTRUCTUUR
F. 99 — 1426 [C − 99/14132] N. 99 — 1426 [C − 99/14132]
7 MAI 1999. — Arrêté royal modifiant l’arrêté royal du 1er décem- 7 MEI 1999. — Koninklijk besluit tot wijziging van het koninklijk
bre 1975 portant règlement général sur la police de la circulation besluit van 1 december 1975 houdende algemeen reglement op de
routière politie van het wegverkeer
ALBERT II, Roi des Belges, ALBERT II, Koning der Belgen,
A tous, présents et à venir, Salut. Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Vu la loi relative à la police de la circulation routière, coordonnée le Gelet op de wet betreffende de politie over het wegverkeer,
16 mars 1968, notamment l’article 1er, modifié par les lois des gecoördineerd op 16 maart 1968, inzonderheid op artikel 1, gewijzigd
21 juin 1985 et 20 juillet 1991; bij de wetten van 21 juni 1985 en 20 juli 1991;
Vu l’arrêté royal du 1er décembre 1975 portant règlement général sur Gelet op het koninklijk besluit van 1 december 1975 houdende
```

### gazette-1999-05-21-works-signalling-annexes p-7078c24e26ff3a89f14faaf2 (context by lk-b89e0523-5fdd-469d-bacd-b34a0ec22c7b)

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

### gazette-1999-05-21-works-signalling-annexes p-38cdee08379e3c52bce4be27 (context by lk-b89e0523-5fdd-469d-bacd-b34a0ec22c7b)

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

### gazette-1999-05-21-works-signalling-annexes p-206e693efaac58e58cf22b61 (cited by lk-b89e0523-5fdd-469d-bacd-b34a0ec22c7b)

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

### gazette-1999-05-21-works-signalling-annexes p-d091fbc5ecbbbad776e35a8a (context by lk-b89e0523-5fdd-469d-bacd-b34a0ec22c7b)

```text
Art. 3. Le deuxième alinéa de l’article 59.13 du même arrêté, modifié Art. 3. Het tweede lid van artikel 59.13 van hetzelfde besluit
par l’arrêté royal du 9 octobre 1998, est remplacé par l’alinéa suivant : gewijzigd door het koninklijk besluit van 9 oktober 1998, wordt
vervangen door het volgend lid :
« En outre, dans les mêmes cas, les conducteurs de ces véhicules ne « In die gevallen moeten de bestuurders van deze voertuigen
sont pas tenus d’observer la limitation de vitesse imposée par le evenmin de snelheidsbeperking opgelegd door het verkeersbord C43,
signal C43, le cas échéant à validité zonale conformément à l’arti- in voorkomend geval met zonale geldigheid conform artikel 65.5., in
cle 65.5. ». acht nemen. ».
```

### gazette-1999-05-21-works-signalling-annexes p-e27dcb0ecfa6fc4664e45d84 (cited by lk-b89e0523-5fdd-469d-bacd-b34a0ec22c7b)

```text
Art. 4. Le présent arrêté entre en vigueur le jour de sa publication Art. 4. Dit besluit treedt in werking de dag waarop het in het
au Moniteur belge. Belgisch Staatsblad wordt bekendgemaakt.
```

### gazette-1999-05-21-works-signalling-annexes p-12ae36c76a22aa3c19693cc8 (context by lk-b89e0523-5fdd-469d-bacd-b34a0ec22c7b)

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

### gazette-1999-05-21-works-signalling-annexes p-d8875a5526389ddeb131e82c (cited by lk-b89e0523-5fdd-469d-bacd-b34a0ec22c7b)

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

### gazette-1999-05-21-works-signalling-annexes p-51fd0ba4617bd5628b303c0a (context by lk-b89e0523-5fdd-469d-bacd-b34a0ec22c7b)

```text
surveillants de chantier; que, dès lors, il s’indique que le présent arrêté onverwijld beter beschermd moeten worden; dat het bijgevolg verant-
entre en vigueur d’urgence; woord is dat onderhavig besluit dringend van kracht wordt;
Sur la proposition de Notre Ministre de l’Intérieur et Notre Secrétaire Op de voordracht van Onze Minister van Binnenlandse Zaken en
d’Etat à la Sécurité, Onze Staatssecretaris voor Veiligheid,
Nous avons arrêté et arrêtons : Hebben Wij besloten en besluiten Wij :
```

### road-code-1975 p-ea986bb1b8baed4349586721 (context by lk-b89e0523-5fdd-469d-bacd-b34a0ec22c7b)

```text
Art. 40quater. [1 Gedrag tegenover de deelnemers aan een wielerwedstrijd.
Elke weggebruiker moet onmiddellijk uitwijken, de rijbaan zo ver als mogelijk vrijmaken en stoppen:
1° bij het naderen van het openingsvoertuig dat de wedstrijdkaravaan met een rode vlag aankondigt;
2° bij het naderen van het openingsvoertuig dat de publiciteitskaravaan met een rode vlag aankondigt;
3° bij het naderen van een renner of een groep renners die aan een wielerwedstrijd deelnemen;
4° bij het naderen van een voertuig of de voertuigen van de wedstrijdkaravaan of de publiciteitskaravaan.
De bestuurders moeten blijven staan tot dat het sluitingsvoertuig dat het einde van de wedstrijdkaravaan of de publiciteitskaravaan met een groene vlag aankondigt, gepasseerd is. Het normale verkeer is dan terug toegelaten. ]1
----------
(1)<Ingevoegd bij KB 2019-09-16/02, art. 3, 084; Inwerkingtreding : 01-01-2020>
```

### road-code-1975 p-3091697348cc6a913acca4c9 (cited by lk-b89e0523-5fdd-469d-bacd-b34a0ec22c7b)

```text
Art. 41. <KB 1999-05-07/44, art. 2, 014; Inwerkingtreding : 21-05-1999> Gedrag tegenover militaire kolonnes, stoeten, [groepen voetgangers,] [processies, culturele, sportieve en toeristische evenementen] wielerwedstrijden, niet gemotoriseerde sportwedstrijden of -competities, groepen [fietsers], [groepen motorfietsers] groepen ruiters en werfopzichters op de openbare weg. <KB 2002-12-18/32, art. 5, 021; Inwerkingtreding : 01-01-2003> <KB 2003-04-04/66, art. 25, 025; Inwerkingtreding : 01-01-2004>
41.1. Het is de weggebruikers verboden te breken :
1° door een afdeling van een militaire kolonne bestaande uit een op mars zijnde troep of een voertuigenkonvooi waarvan de gang geregeld wordt door bevoegde personen of door daartoe gemachtigde militairen;
2° door een stoet, [een groep voetgangers,] [een samenkomst naar aanleiding van een cultureel, sportief of toeristisch evenement] of een processie; <KB 2002-12-18/32, art. 5, 021; Inwerkingtreding : 01-01-2003> <KB 2003-04-04/66, art. 25, 025; Inwerkingtreding : 01-01-2004>
3° [door een groep deelnemers aan een wielerwedstrijd of aan een niet gemotoriseerde sportwedstrijd of -competitie.] <KB 1990-07-20/40, art. 15,2°, 002; Inwerkingtreding : 01-01-1991>
4° [opgeheven] <KB 1990-07-20/40, art. 15,3°, 002; Inwerkingtreding : 01-01-1991>
41.2.[2 ...]2
41.3.1. De weggebruikers moeten de aanwijzingen opvolgen die gegeven worden :
1° ter vergemakkelijking van de beweging der legerkolonnes, door daartoe gemachtigde militairen;
2° om de veiligheid te verzekeren :
a) [van culturele, sportieve en toeristische evenementen] [van wielerwedstrijden en van niet gemotoriseerde sportwedstrijden of -competities, door daartoe gemachtigde signaalgevers.] <KB 1990-07-20/40, art. 15,4°, 002; Inwerkingtreding : 01-01-1991> <KB 2002-12-18/32, art. 5, 021; Inwerkingtreding : 01-01-2003>
b) van de groepen [fietsers] [en groepen motorfietsers] door wegkapiteins; <KB 2003-04-04/66, art. 25, 025; Inwerkingtreding : 01-01-2004>
c) van de [groepen voetgangers en] groepen ruiters, door groepsleiders. <KB 2003-04-04/66, art. 25, 025; Inwerkingtreding : 01-01-2004>
[d) van het personeel van de werken op de openbare weg door de werfopzichters.] <KB 1999-05-07/44, art. 2, 014; Inwerkingtreding : 21-05-1999>
[1 e) van uitzonderlijke voertuigen, door de begeleiders en de verkeerscoördinators.]1
41.3.2. Om het verkeer stil te leggen, moeten de militairen, signaalgevers, wegkapiteins [1 groepsleiders, werfopzichters, begeleiders en verkeerscoördinators]1 gebruik maken van een schijf waarop het verkeersbord C 3 afgebeeld is en waarvan de karakteristieken bepaald worden door de Minister van Verkeerswezen.
----------
(1)<KB 2010-06-02/13, art. 38, 048; Inwerkingtreding : 01-07-2010>
(2)<KB 2019-09-16/02, art. 4, 084; Inwerkingtreding : 01-01-2020>
```

### road-code-1975 p-df2333e24d397afd71b646c2 (context by lk-b89e0523-5fdd-469d-bacd-b34a0ec22c7b)

```text
Art. 42.VOETGANGERS.
42.1. [4 De voetgangers gebruiken in volgorde van aanwezigheid de volgende toegankelijke en begaanbare delen van de openbare weg:
1° het trottoir of het deel van de openbare weg gesignaleerd door het verkeersbord D9, D10 of D11;
2° het deel van de openbare weg gesignaleerd door het verkeersbord D13;
3° de verhoogde berm;
4° de gelijkgrondse berm;
5° de parkeerstrook;
6° de zijdelingse strook;
7° het fietspad;
8° de rijbaan.
Wanneer de voetgangers de rijbaan volgen, houden ze zich zo dicht mogelijk bij de rand van de rijbaan.
Ze gaan links ten opzichte van de door hen gevolgde richting wanneer ze de rijbaan of de zijdelingse stroken volgen, of rechts wanneer veiligheidsredenen het rechtvaardigen.
Wanneer voetgangers het fietspad volgen, verlenen zij doorgang aan de andere weggebruikers die zich hierop bevinden]4
42.2.1. (De personen die [1 een rijwiel, een gemotoriseerd rijwiel]1, een voortbewegingstoestel of een tweewielige bromfiets aan de hand leiden of die voorwerpen vervoeren die veel plaats innemen, moeten de rijbaan volgen zo zij in aanzienlijke mate de andere voetgangers hinderen.) <KB 2007-02-13/33, art. 14, 038; Inwerkingtreding : 15-03-2007>
42.2.2. [5 ...]5
42.3. Stoeten, processies en voetgangers in groep vergezeld van een leider, mogen de rijbaan volgen; in dat geval moeten zij rechts gaan.
(Groepen voetgangers van minimum vijf personen, vergezeld van een leider, mogen evenwel ook de linkerkant van de rijbaan volgen. In dat geval moeten zij achter elkaar lopen.
Wanneer (de zichtbaarheidsvereisten), bedoeld in artikel 30 van toepassing zijn, moet de positie van de lichten, voorgeschreven in artikel 30.3.5°, omgekeerd worden.) <Erratum, zie B.S. 12-01-2004, p. 1400> <KB 2003-04-04/66, art. 26, 025; Inwerkingtreding : 01-01-2004>
42.4.1. De voetgangers moeten de rijbaan haaks op haar aslijn oversteken; zij mogen er, zonder dat het nodig is, noch slenteren, noch blijven staan.
Wanneer er op minder dan ongeveer [3 20 meter]3 afstand een oversteekplaats voor voetgangers is, moeten de voetgangers deze oversteekplaats volgen.
```

### gazette-1999-05-21-works-signalling-annexes p-de8cfa0e5451e499a3567f74 (context by lk-dbd3d948-c9bc-4b2f-a547-1378f65e8873)

```text
Art. 3. Notre Ministre de l’Intérieur et Notre Secrétaire d’Etat à la Art. 3. Onze Minister van Binnenlandse Zaken en Onze Staatssecre-
Sécurité sont chargés, chacun en ce qui le concerne, de l’exécution du taris voor Veiligheid zijn, ieder wat hem betreft, belast met de
présent arrêté. uitvoering van dit besluit.
Donné à Bruxelles, le 7 mai 1999. Gegeven te Brussel, 7 mei 1999.
ALBERT ALBERT
Par le Roi : Van Koningswege :
Le Ministre de l’Intérieur, De Minister van Binnenlandse Zaken,
L. VAN DEN BOSSCHE L. VAN DEN BOSSCHE
Le Ministre de la Santé publique, De Minister van Volksgezondheid,
M. COLLA M. COLLA
Le Ministre des Affaires étrangères, De Minister van Buitenlandse Zaken,
E. DE RYCKE E. DE RYCKE
La Ministre de l’Emploi et du Travail, De Minister van Tewerkstelling en Arbeid,
Mme M. SMET Mevr. M. SMET
Le Ministre de la Justice, De Minister van Justitie,
T. VAN PARYS T. VAN PARYS
Le Ministre de la Défense nationale, De Minister van Landsverdediging,
J.-P. PONCELET J.-P. PONCELET
Le Secrétaire d’Etat à la Sécurité, De Staatssecretaris voor Veiligheid,
J. PEETERS J. PEETERS
```

### gazette-1999-05-21-works-signalling-annexes p-3330610e7c3435e8e8bf56fe (cited by lk-dbd3d948-c9bc-4b2f-a547-1378f65e8873)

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

### gazette-1999-05-21-works-signalling-annexes p-af27bb28aad58c5b5bf51d65 (cited by lk-dbd3d948-c9bc-4b2f-a547-1378f65e8873)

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

### gazette-1999-05-21-works-signalling-annexes p-34ea0f2769bf9db3863bb059 (cited by lk-dbd3d948-c9bc-4b2f-a547-1378f65e8873)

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

### gazette-1999-05-21-works-signalling-annexes p-54296e676f09d4a8ced7b778 (cited by lk-dbd3d948-c9bc-4b2f-a547-1378f65e8873)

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

