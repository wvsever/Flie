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
  "seconds": 11.8,
  "detail": "run by the remote factory executor at 7c7a8abfd5e544383a810a129eddbada3b422a9d"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.7,
  "detail": "run by the remote factory executor at 7c7a8abfd5e544383a810a129eddbada3b422a9d"
 }
]
```

## lk-645ec2d9-fde0-45a9-9c5f-f007107a0af3

- inputSha256: `b3ccc1c6567eb0aeda361bfddf6bb43c35c69999bd7547dd066e1606c62b8cb0`
- dependencyDigests: `{}`
- passages: gazette-1999-05-21-works-signalling-annexes/p-b5f38303d781b1e33c4870de (context), gazette-1999-05-21-works-signalling-annexes/p-799b0716c296a5594799a738 (cited), gazette-1999-05-21-works-signalling-annexes/p-6de9f5236a44d627fa66a190 (cited), gazette-1999-05-21-works-signalling-annexes/p-83a9a8b91f280c6dce20e0ca (cited), gazette-1999-05-21-works-signalling-annexes/p-0c39dca13f7374ce97830588 (cited), gazette-1999-05-21-works-signalling-annexes/p-2fb153a2790d0335b2c51943 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-645ec2d9-fde0-45a9-9c5f-f007107a0af3","kind":"obligation","title":"Ministerial decree of 7 May 1999 on signalling works, art. 3.1 (category 2 works that strongly hinder traffic, roads above 50 up to 90 km/h; Gazette 21 May 1999): A31 with additional panel at 400 m and an A31 or more suitable danger sign at 150 m with a 50 km/h C43 announced at 200 m; where lanes are reduced or shifted an F79-F85 sign 500 m before the A31 and guidance beacons at most 10 m apart; an annex 4 barrier with a D1 sign at least 1.50 m high and at least three amber flashing lights at most 1 m apart; cones by day where the barrier leaves access open; C1 or C3 signs where traffic is restricted to one direction or forbidden; lit lateral beacons at most 30 m apart; F47 about 25 m beyond the end","jurisdiction":"BE","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-799b0716c296a5594799a738","quote":"Art. 3. Chantiers de 2ème catégorie."},{"id":"e2","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-799b0716c296a5594799a738","quote":"3.1. Chantiers gênant fortement la circulation."},{"id":"e3","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-799b0716c296a5594799a738","quote":"telle qu’au moins une bande ou la largeur d’une bande de circulation"},{"id":"e4","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-799b0716c296a5594799a738","quote":"rées à partir du dispositif placé à l’endroit où commence le chantier;"},{"id":"e5","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-799b0716c296a5594799a738","quote":"b) Le signal A31 est placé à 400 m et complété par un panneau"},{"id":"e6","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-799b0716c296a5594799a738","quote":"c) Le signal A31 ou un signal de danger plus approprié est placé à"},{"id":"e7","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-799b0716c296a5594799a738","quote":"d) Un signal C43 limitant la vitesse à 50 km/h est placé au-dessous du"},{"id":"e8","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-799b0716c296a5594799a738","quote":"signal de danger à moins que la disposition des lieux n’impose déjà"},{"id":"e9","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-799b0716c296a5594799a738","quote":"Ce signal C43 limitant la vitesse à 50 km/h est annoncé à 200 m par"},{"id":"e10","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-799b0716c296a5594799a738","quote":"e) Le dispositif du type I de l’annexe 3 au présent arrêté peut être"},{"id":"e11","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-6de9f5236a44d627fa66a190","quote":"f) Lorsque le nombre de bandes de circulation diminue ou lorsque les"},{"id":"e12","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-6de9f5236a44d627fa66a190","quote":"les signaux B19 et B21 ou par des signaux lumineux de circulation."},{"id":"e13","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-6de9f5236a44d627fa66a190","quote":"Ce signal est placé à 500 m avant le signal A31 prévu au b)."},{"id":"e14","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-6de9f5236a44d627fa66a190","quote":"Dans ce cas, un guidage est réalisé à 50 m à partir de l’endroit où"},{"id":"e15","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-6de9f5236a44d627fa66a190","quote":"Les balises sont espacées de 10 m au maximum."},{"id":"e16","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-6de9f5236a44d627fa66a190","quote":"Alternativement, au moins une balise sur deux est pourvue d’un"},{"id":"e17","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-6de9f5236a44d627fa66a190","quote":"a) Un dispositif de l’annexe 4 au présent arrêté est placé au début du"},{"id":"e18","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-83a9a8b91f280c6dce20e0ca","quote":"Un signal D1 dont la flèche est inclinée à environ 45° vers le sol est"},{"id":"e19","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-83a9a8b91f280c6dce20e0ca","quote":"placé au-dessus de la barrière; son bord inférieur se trouve au moins à"},{"id":"e20","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-83a9a8b91f280c6dce20e0ca","quote":"sont fixés à une distance maximale d’un mètre l’un de l’autre. Le"},{"id":"e21","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-83a9a8b91f280c6dce20e0ca","quote":"nombre de feux ne peut être inférieur à trois."},{"id":"e22","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-83a9a8b91f280c6dce20e0ca","quote":"soustraite à la circulation, des cônes de trafic sont placés pendant le jour"},{"id":"e23","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-83a9a8b91f280c6dce20e0ca","quote":"c) Si la circulation n’est autorisée que dans un seul sens sur la partie"},{"id":"e24","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-83a9a8b91f280c6dce20e0ca","quote":"C1 dont le bord inférieur se trouve au moins à 1,50 m du sol. Un feu"},{"id":"e25","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-0c39dca13f7374ce97830588","quote":"d) Si l’emplacement du chantier est tel que la circulation est interdite"},{"id":"e26","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-0c39dca13f7374ce97830588","quote":"extrémités du chantier sera surmontée en son milieu par un signal C3"},{"id":"e27","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-0c39dca13f7374ce97830588","quote":"e) Le dispositif visé au a) peut être remplacé ou complété par le"},{"id":"e28","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-0c39dca13f7374ce97830588","quote":"Ces dispositifs de balisage sont espacés au maximum de 30 m; ils"},{"id":"e29","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-0c39dca13f7374ce97830588","quote":"sont pourvus d’un éclairage réalisé au moyen de lampes de couleur"},{"id":"e30","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-0c39dca13f7374ce97830588","quote":"a) Le signal F47 et les signaux de fin d’interdiction sont placés à 25 m"}],"actor":{"text":"Whoever signals category 2 works (roads above 50 km/h and at most 90 km/h) that strongly hinder traffic.","evidenceIds":["e1","e2"]},"action":{"text":"Place the advance, start, lateral and end signalling of art. 3.1.","evidenceIds":["e5","e17","e28","e30"]},"conditions":[{"text":"Strongly hindering works take, at any point, at least one traffic lane or the width of one lane from traffic on the carriageway.","evidenceIds":["e2","e3"]},{"text":"Where the number of lanes falls or lanes are shifted, an F79-F85 sign is placed 500 m before the A31 and guidance with type I annex 2 beacons is laid out from 50 m before the start of the works, unless a single lane remains for both directions and traffic is regulated by B19 and B21 signs or traffic lights (art. 3.1.1 f).","evidenceIds":["e11","e12","e13","e14"]},{"text":"Where the barrier does not wholly prevent access to the carriageway or its closed part, traffic cones are placed by day in line with the barrier (art. 3.1.2 b).","evidenceIds":["e22"]},{"text":"Where traffic may use the remaining part of the carriageway in one direction only, the barrier at the opposite end carries in its middle a C1 sign with its lower edge at least 1.50 m above the ground and an amber flashing light above it (art. 3.1.2 c).","evidenceIds":["e23","e24"]},{"text":"Where traffic is forbidden in both directions, the barrier at each end carries in its middle a C3 sign, possibly with an additional panel, with an amber flashing light above it (art. 3.1.2 d).","evidenceIds":["e25","e26"]},{"text":"The type I device of annex 3 may be placed, the A31 or danger signs and the C43 then being incorporated in it (art. 3.1.1 e); the annex 4 barrier may be replaced or completed by the type II device of annex 3 (art. 3.1.2 e).","evidenceIds":["e10","e27"]}],"exceptions":[{"text":"The 50 km/h C43 is not placed below the danger sign where the layout of the place already imposes a lower speed before it.","evidenceIds":["e7","e8"]}],"quantities":[{"text":"A31 with a type I annex 1 additional panel at 400 m; A31 or a more suitable danger sign at 150 m; 50 km/h C43 below the danger sign, announced at 200 m by an identical sign with an additional panel; distances measured from the device at the start of the works.","evidenceIds":["e4","e5","e6","e7","e9"]},{"text":"Where lanes are reduced or shifted: F79-F85 500 m before the A31; guidance from 50 m before the works; beacons at most 10 m apart, alternately at least one beacon in two lit with white or yellowish lamps.","evidenceIds":["e13","e14","e15","e16"]},{"text":"Start barrier: D1 sign with its arrow at about 45° and its lower edge at least 1.50 m above the ground; amber flashing lights at most 1 m apart over the barrier's whole width, at least three.","evidenceIds":["e18","e19","e20","e21"]},{"text":"Lateral type II annex 2 beacons at most 30 m apart, lit with white or yellowish lamps; F47 and end-of-prohibition signs about 25 m beyond the end of the works or after the last beacon.","evidenceIds":["e28","e29","e30"]}],"limitations":["Source: Official Gazette of 21 May 1999 (gazette-1999-05-21-works-signalling-annexes, archived PDF of the whole issue). The Poppler layout extraction prints the French and Dutch columns side by side on one line, so each quotation is a fragment of one column; both language versions are authentic. This is the wording as first published, not a consolidated text.","The Justel consolidation of the ministerial decree of 7 May 1999 (road-works-signalling-ministerial-decree-1999, text updated to 11 February 2021) shows the same wording with no later amendment, entry into force on 1 July 1999 and a repeal for the Walloon Region from 1 March 2021 (Walloon government decree of 16 December 2020, art. 72). Per the regulatory register, art. 55 of the Flemish traffic regulation of 19 July 2024 takes the place of art. 78 of the 1975 Road Code from 1 June 2027 and whether this ministerial decree survives in Flanders is unknown; no Brussels replacement is saved. Force in each region on 9 December 2026 was not verified.","Art. 73, second paragraph, of the Walloon government decree of 16 December 2020 (walloon-worksite-signalling-decree-2020) lets the signalling of works other than category 1 works under authorisations issued before 1 March 2021 (Road Code art. 78.1.1 or art. 10, § 2, of the decree of 19 December 2007) still be placed under this decree; see lk-f684bb25-24b0-442d-81e4-9f1528aacaf9.","Annexes 1 to 4 (additional panels, beacons, signalling devices and the barrier) are drawings that the text extraction does not capture; the types they define (for example type I or II of annex 2) must be read in the original images.","The archived PDF is a whole Gazette issue that also holds individual appointments and company notices with personal data (an earlier copy pinned in the risk register); nothing from those pages is used here.","Distances are approximate, measured from the device placed where the works begin, and may be adapted to the layout of the place (art. 3.1.1° a). The name and telephone panel 50 to 100 m beyond the end (art. 3.1.4° b) is stated in lk-5f1676d3-256b-46be-a49b-90427d0fef67; art. 6.2 applies art. 3 to category 5 daylight works on these roads with lighting relaxations (lk-76337821-244e-43b9-8ee9-336b82f17a63).","For Flie: a site record could carry, as the company's own entries, the works category, the signalling authorisation and the name and telephone number shown on the signalling panel; Flie should not decide the category, the distances or whether the signalling is sufficient, and the authorisation of the mayor or road authority may require more.","LR5 improvement 2026-12-24: split from the compound record lk-92465e10-7f67-4a21-9c61-989dcf7b0c4b, which two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-da3b7a633a032ff694971f8c) found joined independently amendable rules with their own triggers; this record states the art. 3.1 signalling of strongly hindering category 2 works, with the lane-reduction, cone, C1 and C3 rules and the annex 3 alternatives as conditions; the art. 3.2 rules for hardly hindering works are in lk-60e5067f-1cc2-4e11-873b-e9d66123b774. Quotations re-checked against the archived Gazette text.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-92465e10-7f67-4a21-9c61-989dcf7b0c4b","evidenceIds":["e2"],"note":"Atomic successor: art. 3.1 (category 2 works that strongly hinder traffic)."}]}
```

## lk-8ad904c6-a2db-4486-bce6-1b96cabdb844

- inputSha256: `f1ac05473da83f88cb9fb19a4b0deb703c792d2047fe27c1caacddca62713648`
- dependencyDigests: `{}`
- passages: gazette-1999-05-21-works-signalling-annexes/p-0641c17db5982d14f57acc9b (cited), gazette-1999-05-21-works-signalling-annexes/p-70e757faf10642c9b880ccfb (cited), gazette-1999-05-21-works-signalling-annexes/p-74e9eca71d87a283a22c3ade (context), gazette-1999-05-21-works-signalling-annexes/p-8f01a8b093aaf17488b7d8b8 (context), gazette-1999-05-21-works-signalling-annexes/p-95eacb4181f3c5b0b762b9b6 (cited), gazette-1999-05-21-works-signalling-annexes/p-1ce1bf5a282d87e020e7b698 (context), road-works-signalling-ministerial-decree-1999/p-014272819fa285710ce01f69 (context), road-works-signalling-ministerial-decree-1999/p-63e386793d173c824a48ba9a (cited), road-works-signalling-ministerial-decree-1999/p-892c0176aadac9ec6fd7e0b9 (context), gazette-1999-05-21-works-signalling-annexes/p-54296e676f09d4a8ced7b778 (context), road-code-1975/p-b3f415516615927788474732 (context), road-code-1975/p-2b1dedac0bcd49515cca219d (cited), road-code-1975/p-51edaa91f897d024451bb8b5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8ad904c6-a2db-4486-bce6-1b96cabdb844","kind":"obligation","title":"Ministerial decree of 7 May 1999 on signalling works on the public road, art. 1.1-1.2 (Gazette 21 May 1999): signalling is placed with the greatest care and kept identifiable for the whole works; the Road Code art. 78.1.1 authorisation may add signs, must be on the site and is shown on every request of the competent authority; works may start only once the signalling is placed","jurisdiction":"BE","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-70e757faf10642c9b880ccfb","quote":"1.1. La signalisation des chantiers doit être assurée avec le plus grand"},{"id":"e2","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-70e757faf10642c9b880ccfb","quote":"soin et maintenue, pendant toute la durée des travaux dans un état de"},{"id":"e3","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-70e757faf10642c9b880ccfb","quote":"1.2.1. En vue de garantir la sécurité de la circulation, l’autorisation"},{"id":"e4","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-70e757faf10642c9b880ccfb","quote":"prévue à l’article 78.1.1. du règlement général sur la police de la"},{"id":"e5","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-70e757faf10642c9b880ccfb","quote":"L’autorisation doit se trouver sur le chantier, et doit être présentée à"},{"id":"e6","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-70e757faf10642c9b880ccfb","quote":"De toelating moet zich op het werk bevinden en vertoond worden op"},{"id":"e7","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-70e757faf10642c9b880ccfb","quote":"1.2.2. Les travaux ne peuvent commencer que si la signalisation a été"},{"id":"e8","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-95eacb4181f3c5b0b762b9b6","quote":"Art. 13. Le présent arrêté entre en vigueur le premier jour du"},{"id":"e9","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-95eacb4181f3c5b0b762b9b6","quote":"deuxième mois qui suit sa publication au Moniteur belge, à l’exception"},{"id":"e10","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-63e386793d173c824a48ba9a","quote":"opgeheven voor het Waalse Gewest bij BWG 2020-12-16/26, art. 72, 002; Inwerkingtreding : 01-03-2021"},{"id":"e11","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-0641c17db5982d14f57acc9b","quote":"CHAPITRE Ier. — Signalisation des chantiers HOOFDSTUK I. — Signaleren van werken"},{"id":"e12","sourceId":"road-code-1975","passageId":"p-2b1dedac0bcd49515cca219d","quote":"78.1.1. Het signaleren van de op de openbare weg aangebrachte werken valt ten laste van diegene die de werken uitvoert."}],"actor":{"text":"Whoever carries out works on the public road: art. 78.1.1 of the Road Code puts the signalling of works on the person who carries them out (chapter I, signalling of works; the decree itself speaks of the signalling of the works and of the authorisation under art. 78.1.1).","evidenceIds":["e1","e3","e4","e11","e12"]},"action":{"text":"Place the signalling of the works with the greatest care and keep it, for the whole duration of the works, clean enough to stay identifiable for road users; keep the authorisation on the site and show it on every request of the competent authority.","evidenceIds":["e1","e2","e5","e6"]},"conditions":[{"text":"The art. 78.1.1 authorisation may, to ensure traffic safety, prescribe road signs in addition to those the decree imposes.","evidenceIds":["e3","e4"]}],"timing":[{"text":"The works may begin only when the signalling has been placed.","evidenceIds":["e7"]},{"text":"The decree enters into force on the first day of the second month after its publication (21 May 1999), except arts. 3 to 7 (see the entry-into-force proposition of this batch).","evidenceIds":["e8","e9"]},{"text":"The Justel consolidation notes its repeal for the Walloon Region from 1 March 2021.","evidenceIds":["e10"]}],"limitations":["Source: Official Gazette of 21 May 1999 (gazette-1999-05-21-works-signalling-annexes, archived PDF of the whole issue). The Poppler layout extraction prints the French and Dutch columns side by side on one line, so each quotation is a fragment of one column; both language versions are authentic. This is the wording as first published, not a consolidated text.","The Justel consolidation of the ministerial decree of 7 May 1999 (road-works-signalling-ministerial-decree-1999, text updated to 11 February 2021) shows the same wording with no later amendment, entry into force on 1 July 1999 and a repeal for the Walloon Region from 1 March 2021 (Walloon government decree of 16 December 2020, art. 72). Per the regulatory register, art. 55 of the Flemish traffic regulation of 19 July 2024 takes the place of art. 78 of the 1975 Road Code from 1 June 2027 and whether this ministerial decree survives in Flanders is unknown; no Brussels replacement is saved. Force in each region on 9 December 2026 was not verified.","Second reading, 10 December 2026, against the saved texts: the Walloon government decree of 16 December 2020 (walloon-worksite-signalling-decree-2020, arts. 72 and 73) repeals this decree for the Walloon Region from 1 March 2021. The Flemish traffic regulation of 19 July 2024 (arts. 61 and 62) and the Brussels decree of 29 August 2024 on the Brussels code of the public road (arts. 25 and 26) repeal only the royal decree of 1 December 1975, from 1 June 2027, and do not name this decree; the saved Road Code (road-code-1975) still holds art. 78 for Flanders and Brussels. No saved text repeals this decree for Flanders or Brussels, but the Justel copy stops at 11 February 2021, so a later repeal cannot be excluded from the saved texts, and what becomes of the decree on 1 June 2027 is not stated in them.","Annexes 1 to 4 (additional panels, beacons, signalling devices and the barrier) are drawings that the text extraction does not capture; the types they define (for example type I or II of annex 2) must be read in the original images.","The archived PDF is a whole Gazette issue that also holds individual appointments and company notices with personal data (an earlier copy pinned in the risk register); nothing from those pages is used here.","Chapter I (signalling of works) starts in passage p-0641c17db5982d14f57acc9b; the consolidated title passage p-63e386793d173c824a48ba9a belongs to another source and is cited as context.","For Flie: a site record could carry, as the company's own entries, the works category, the signalling authorisation and the name and telephone number shown on the signalling panel; Flie should not decide the category, the distances or whether the signalling is sufficient, and the authorisation of the mayor or road authority may require more.","LR5 improvement 2026-12-24: split into lk-8d2cff6c-b322-4317-a016-32592ce4700f (arts. 1.1 and 1.2.2 with the art. 1.2.1, first paragraph, power to add signs) and lk-d22dd017-de8a-4e51-ab53-33ee3842a95f (art. 1.2.1, second paragraph, authorisation kept on the site and shown on request) after two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-da3b7a633a032ff694971f8c) found the record compound. The original text is kept for history.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"lifecycle":{"state":"SPLIT","reason":"Compound record joining the placing and upkeep duty of art. 1.1 with the start condition of art. 1.2.2 and the duty of art. 1.2.1, second paragraph, to keep the Road Code art. 78.1.1 authorisation on the site and show it on request, which has its own trigger (an authorisation exists) and an inspection consequence; two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-da3b7a633a032ff694971f8c) asked for a split or for the authorisation condition. Original meaning and history are kept.","successorIds":["lk-8d2cff6c-b322-4317-a016-32592ce4700f","lk-d22dd017-de8a-4e51-ab53-33ee3842a95f"]}}
```

## lk-8d2cff6c-b322-4317-a016-32592ce4700f

- inputSha256: `795939225fc97eef2ed8d02a3ba0b763915d0bc9abdaabaa00a3204c7a39854f`
- dependencyDigests: `{}`
- passages: gazette-1999-05-21-works-signalling-annexes/p-54296e676f09d4a8ced7b778 (context), gazette-1999-05-21-works-signalling-annexes/p-0641c17db5982d14f57acc9b (cited), gazette-1999-05-21-works-signalling-annexes/p-70e757faf10642c9b880ccfb (cited), road-code-1975/p-b3f415516615927788474732 (context), road-code-1975/p-2b1dedac0bcd49515cca219d (cited), road-code-1975/p-51edaa91f897d024451bb8b5 (context), road-works-signalling-ministerial-decree-1999/p-014272819fa285710ce01f69 (context), road-works-signalling-ministerial-decree-1999/p-63e386793d173c824a48ba9a (cited), road-works-signalling-ministerial-decree-1999/p-892c0176aadac9ec6fd7e0b9 (context), gazette-1999-05-21-works-signalling-annexes/p-8f01a8b093aaf17488b7d8b8 (context), gazette-1999-05-21-works-signalling-annexes/p-95eacb4181f3c5b0b762b9b6 (cited), gazette-1999-05-21-works-signalling-annexes/p-1ce1bf5a282d87e020e7b698 (context), gazette-1999-05-21-works-signalling-annexes/p-74e9eca71d87a283a22c3ade (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8d2cff6c-b322-4317-a016-32592ce4700f","kind":"obligation","title":"Ministerial decree of 7 May 1999 on signalling works on the public road, arts. 1.1 and 1.2.2 (Gazette 21 May 1999; repealed for the Walloon Region from 1 March 2021): the signalling of the works is placed with the greatest care, the works may begin only once it is placed, and it is kept for the whole duration of the works clean enough to stay identifiable for road users; the Road Code art. 78.1.1 authorisation may prescribe road signs in addition to those of the decree","jurisdiction":"BE","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-0641c17db5982d14f57acc9b","quote":"CHAPITRE Ier. — Signalisation des chantiers HOOFDSTUK I. — Signaleren van werken"},{"id":"e2","sourceId":"road-code-1975","passageId":"p-2b1dedac0bcd49515cca219d","quote":"78.1.1. Het signaleren van de op de openbare weg aangebrachte werken valt ten laste van diegene die de werken uitvoert."},{"id":"e3","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-63e386793d173c824a48ba9a","quote":"opgeheven voor het Waalse Gewest bij BWG 2020-12-16/26, art. 72, 002; Inwerkingtreding : 01-03-2021"},{"id":"e4","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-95eacb4181f3c5b0b762b9b6","quote":"Art. 13. Le présent arrêté entre en vigueur le premier jour du"},{"id":"e5","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-95eacb4181f3c5b0b762b9b6","quote":"deuxième mois qui suit sa publication au Moniteur belge, à l’exception"},{"id":"e6","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-70e757faf10642c9b880ccfb","quote":"1.1. La signalisation des chantiers doit être assurée avec le plus grand"},{"id":"e7","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-70e757faf10642c9b880ccfb","quote":"soin et maintenue, pendant toute la durée des travaux dans un état de"},{"id":"e8","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-70e757faf10642c9b880ccfb","quote":"propreté tel qu’elle reste identifiable par les usagers."},{"id":"e9","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-70e757faf10642c9b880ccfb","quote":"1.2.1. En vue de garantir la sécurité de la circulation, l’autorisation"},{"id":"e10","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-70e757faf10642c9b880ccfb","quote":"prévue à l’article 78.1.1. du règlement général sur la police de la"},{"id":"e11","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-70e757faf10642c9b880ccfb","quote":"arrêté, prévoir une signalisation routière complémentaire."},{"id":"e12","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-70e757faf10642c9b880ccfb","quote":"1.2.2. Les travaux ne peuvent commencer que si la signalisation a été"}],"actor":{"text":"Whoever carries out works on the public road: art. 78.1.1 of the Road Code puts the signalling of works on the person who carries them out (chapter I of the decree, signalling of works, names no actor itself). Outside the Walloon Region, where the Justel consolidation notes the decree's repeal from 1 March 2021; see the limitations for Flanders and Brussels.","evidenceIds":["e1","e2","e3","e6"]},"action":{"text":"Place the signalling of the works with the greatest care and keep it, for the whole duration of the works, clean enough to stay identifiable for road users.","evidenceIds":["e6","e7","e8"]},"conditions":[{"text":"The art. 78.1.1 authorisation may, to ensure traffic safety, prescribe road signs in addition to the measures the decree imposes.","evidenceIds":["e9","e10","e11"]}],"timing":[{"text":"The works may begin only when the signalling has been placed (art. 1.2.2).","evidenceIds":["e12"]},{"text":"The decree enters into force on the first day of the second month after its publication (21 May 1999), except arts. 3 to 7 (see lk-f684bb25-24b0-442d-81e4-9f1528aacaf9).","evidenceIds":["e4","e5"]},{"text":"The Justel consolidation notes its repeal for the Walloon Region from 1 March 2021.","evidenceIds":["e3"]}],"limitations":["Source: Official Gazette of 21 May 1999 (gazette-1999-05-21-works-signalling-annexes, archived PDF of the whole issue). The Poppler layout extraction prints the French and Dutch columns side by side on one line, so each quotation is a fragment of one column; both language versions are authentic. This is the wording as first published, not a consolidated text.","The Justel consolidation of the ministerial decree of 7 May 1999 (road-works-signalling-ministerial-decree-1999, text updated to 11 February 2021) shows the same wording with no later amendment, entry into force on 1 July 1999 and a repeal for the Walloon Region from 1 March 2021 (Walloon government decree of 16 December 2020, art. 72). Per the regulatory register, art. 55 of the Flemish traffic regulation of 19 July 2024 takes the place of art. 78 of the 1975 Road Code from 1 June 2027 and whether this ministerial decree survives in Flanders is unknown; no Brussels replacement is saved. Force in each region on 9 December 2026 was not verified.","Art. 73, second paragraph, of the Walloon government decree of 16 December 2020 (walloon-worksite-signalling-decree-2020) lets the signalling of works other than category 1 works under authorisations issued before 1 March 2021 (Road Code art. 78.1.1 or art. 10, § 2, of the decree of 19 December 2007) still be placed under this decree; see lk-f684bb25-24b0-442d-81e4-9f1528aacaf9.","Second reading, 10 December 2026, against the saved texts: the Walloon government decree of 16 December 2020 (walloon-worksite-signalling-decree-2020, arts. 72 and 73) repeals this decree for the Walloon Region from 1 March 2021. The Flemish traffic regulation of 19 July 2024 (arts. 61 and 62) and the Brussels decree of 29 August 2024 on the Brussels code of the public road (arts. 25 and 26) repeal only the royal decree of 1 December 1975, from 1 June 2027, and do not name this decree; the saved Road Code (road-code-1975) still holds art. 78 for Flanders and Brussels. No saved text repeals this decree for Flanders or Brussels, but the Justel copy stops at 11 February 2021, so a later repeal cannot be excluded from the saved texts, and what becomes of the decree on 1 June 2027 is not stated in them.","Annexes 1 to 4 (additional panels, beacons, signalling devices and the barrier) are drawings that the text extraction does not capture; the types they define (for example type I or II of annex 2) must be read in the original images.","The archived PDF is a whole Gazette issue that also holds individual appointments and company notices with personal data (an earlier copy pinned in the risk register); nothing from those pages is used here.","For Flie: a site record could carry, as the company's own entries, the works category, the signalling authorisation and the name and telephone number shown on the signalling panel; Flie should not decide the category, the distances or whether the signalling is sufficient, and the authorisation of the mayor or road authority may require more.","Keeping the art. 78.1.1 authorisation on the site and showing it on request (art. 1.2.1, second paragraph) is stated in lk-d22dd017-de8a-4e51-ab53-33ee3842a95f.","LR5 improvement 2026-12-24: split from the compound record lk-8ad904c6-a2db-4486-bce6-1b96cabdb844, which two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-da3b7a633a032ff694971f8c) found joined independently amendable rules with their own triggers; this record states the placing and upkeep duty of art. 1.1, the start condition of art. 1.2.2 and the authority's power to prescribe additional signs of art. 1.2.1, first paragraph. Quotations re-checked against the archived Gazette text.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-8ad904c6-a2db-4486-bce6-1b96cabdb844","evidenceIds":["e6","e12"],"note":"Atomic successor: art. 1.1 placing and upkeep of the signalling, with the art. 1.2.2 start condition and the art. 1.2.1, first paragraph, power to prescribe additional signs."}]}
```

## lk-92465e10-7f67-4a21-9c61-989dcf7b0c4b

- inputSha256: `a811ddc395f5ec71fd4ecf3cc24c4b45ef1c2a803fe7cc160d9ccdaa3597ff9f`
- dependencyDigests: `{}`
- passages: gazette-1999-05-21-works-signalling-annexes/p-b5f38303d781b1e33c4870de (context), gazette-1999-05-21-works-signalling-annexes/p-799b0716c296a5594799a738 (cited), gazette-1999-05-21-works-signalling-annexes/p-6de9f5236a44d627fa66a190 (cited), gazette-1999-05-21-works-signalling-annexes/p-83a9a8b91f280c6dce20e0ca (cited), gazette-1999-05-21-works-signalling-annexes/p-0c39dca13f7374ce97830588 (cited), gazette-1999-05-21-works-signalling-annexes/p-2fb153a2790d0335b2c51943 (cited), gazette-1999-05-21-works-signalling-annexes/p-fe7f43632671ad69e38165a7 (cited), gazette-1999-05-21-works-signalling-annexes/p-7cbed7efae4cd2649f609b53 (cited), gazette-1999-05-21-works-signalling-annexes/p-5fb78e4aabd41adbba7c7986 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-92465e10-7f67-4a21-9c61-989dcf7b0c4b","kind":"obligation","title":"Ministerial decree of 7 May 1999 on signalling works, art. 3 (category 2: roads above 50 up to 90 km/h; Gazette 21 May 1999): A31 at 400 m (strongly hindering) or 300 m (hardly hindering) and at 150 m with a 50 km/h C43 (optional for hardly hindering works) announced at 200 m; an annex 4 barrier with a D1 sign with its lower edge at least 1.50 m above the ground and at least three amber flashing lights at most 1 m apart; cones by day where the barrier does not close access; lateral beacons at most 30 m apart; a pedestrian and cyclist corridor of 1.50 m or 2 m, exceptionally 1 m","jurisdiction":"BE","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-799b0716c296a5594799a738","quote":"b) Le signal A31 est placé à 400 m et complété par un panneau"},{"id":"e2","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-799b0716c296a5594799a738","quote":"d) Un signal C43 limitant la vitesse à 50 km/h est placé au-dessous du"},{"id":"e3","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-6de9f5236a44d627fa66a190","quote":"f) Lorsque le nombre de bandes de circulation diminue ou lorsque les"},{"id":"e4","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-6de9f5236a44d627fa66a190","quote":"Les balises sont espacées de 10 m au maximum."},{"id":"e5","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-83a9a8b91f280c6dce20e0ca","quote":"Un signal D1 dont la flèche est inclinée à environ 45° vers le sol est"},{"id":"e6","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-83a9a8b91f280c6dce20e0ca","quote":"sont fixés à une distance maximale d’un mètre l’un de l’autre. Le"},{"id":"e7","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-83a9a8b91f280c6dce20e0ca","quote":"nombre de feux ne peut être inférieur à trois."},{"id":"e8","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-83a9a8b91f280c6dce20e0ca","quote":"soustraite à la circulation, des cônes de trafic sont placés pendant le jour"},{"id":"e9","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-0c39dca13f7374ce97830588","quote":"Ces dispositifs de balisage sont espacés au maximum de 30 m; ils"},{"id":"e10","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-0c39dca13f7374ce97830588","quote":"a) Le signal F47 et les signaux de fin d’interdiction sont placés à 25 m"},{"id":"e11","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-fe7f43632671ad69e38165a7","quote":"Ce signal C43 limitant la vitesse à 50 km/h est annoncé à 200 m par"},{"id":"e12","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-7cbed7efae4cd2649f609b53","quote":"- d’au moins 1,50 m lorsqu’une seule de ces catégories d’usagers doit"},{"id":"e13","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-7cbed7efae4cd2649f609b53","quote":"- d’au moins 2 m lorsque tant les piétons que les cyclistes et les"},{"id":"e14","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-7cbed7efae4cd2649f609b53","quote":"possible, la largeur du couloir peut être réduite à 1 m."},{"id":"e15","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-2fb153a2790d0335b2c51943","quote":"b) Le signal A31 est placé à 300 m et complété par un panneau"},{"id":"e16","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-799b0716c296a5594799a738","quote":"Art. 3. Chantiers de 2ème catégorie."},{"id":"e17","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-0c39dca13f7374ce97830588","quote":"d) Si l’emplacement du chantier est tel que la circulation est interdite"},{"id":"e18","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-2fb153a2790d0335b2c51943","quote":"150 m. Un signal C43 limitant la vitesse à 50 km/h peut être placé"},{"id":"e19","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-83a9a8b91f280c6dce20e0ca","quote":"au-dessus de la barrière; son bord inférieur se trouve au moins"},{"id":"e20","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-83a9a8b91f280c6dce20e0ca","quote":"1,50 m du sol."}],"actor":{"text":"Whoever signals category 2 works (roads above 50 km/h and at most 90 km/h).","evidenceIds":["e16"]},"action":{"text":"Place the advance, start, lateral and end signalling art. 3 prescribes.","evidenceIds":["e1","e5","e9","e10"]},"conditions":[{"text":"Where lanes are reduced or shifted, an F79-F85 sign stands 500 m before the A31 and guidance beacons start 50 m before the works, unless a single lane serves both directions under B19/B21 signs or traffic lights.","evidenceIds":["e3","e4"]},{"text":"Where the barrier does not wholly close access to the closed part, traffic cones are placed by day in line with it; where traffic is forbidden in both directions, each end barrier carries a C3 sign.","evidenceIds":["e8","e17"]},{"text":"Where pedestrians, cyclists and moped riders must leave the pavement or cycle path for the carriageway (hardly hindering works), a corridor is laid out along the works.","evidenceIds":["e12","e13","e14"]}],"exceptions":[{"text":"In exceptional circumstances of the place the corridor may be reduced to 1 m.","evidenceIds":["e14"]}],"quantities":[{"text":"A31 at 400 m (strongly hindering) or 300 m (hardly hindering) with an additional panel, and an A31 or a more suitable danger sign at 150 m; a C43 50 km/h below the danger sign, announced at 200 m: for strongly hindering works it is placed unless the layout already required a lower speed, for hardly hindering works it may be placed; guidance beacons at most 10 m apart.","evidenceIds":["e1","e2","e4","e11","e15","e18"]},{"text":"Start barrier: D1 sign with its lower edge at least 1.50 m above ground, at least three amber flashing lights at most 1 m apart; lateral beacons at most 30 m apart; F47 about 25 m beyond the end.","evidenceIds":["e5","e6","e7","e9","e10","e19","e20"]},{"text":"Corridor at least 1.50 m for one category of users, at least 2 m where pedestrians, cyclists and moped riders share it.","evidenceIds":["e12","e13"]}],"limitations":["Source: Official Gazette of 21 May 1999 (gazette-1999-05-21-works-signalling-annexes, archived PDF of the whole issue). The Poppler layout extraction prints the French and Dutch columns side by side on one line, so each quotation is a fragment of one column; both language versions are authentic. This is the wording as first published, not a consolidated text.","The Justel consolidation of the ministerial decree of 7 May 1999 (road-works-signalling-ministerial-decree-1999, text updated to 11 February 2021) shows the same wording with no later amendment, entry into force on 1 July 1999 and a repeal for the Walloon Region from 1 March 2021 (Walloon government decree of 16 December 2020, art. 72). Per the regulatory register, art. 55 of the Flemish traffic regulation of 19 July 2024 takes the place of art. 78 of the 1975 Road Code from 1 June 2027 and whether this ministerial decree survives in Flanders is unknown; no Brussels replacement is saved. Force in each region on 9 December 2026 was not verified.","Annexes 1 to 4 (additional panels, beacons, signalling devices and the barrier) are drawings that the text extraction does not capture; the types they define (for example type I or II of annex 2) must be read in the original images.","The archived PDF is a whole Gazette issue that also holds individual appointments and company notices with personal data (an earlier copy pinned in the risk register); nothing from those pages is used here.","Passages p-799b0716c296a5594799a738 and p-2fb153a2790d0335b2c51943 lie outside the assigned packages and are cited as context. Distances are approximate and may be adapted to the layout of the place (art. 3.1.1 a).","For Flie: a site record could carry, as the company's own entries, the works category, the signalling authorisation and the name and telephone number shown on the signalling panel; Flie should not decide the category, the distances or whether the signalling is sufficient, and the authorisation of the mayor or road authority may require more.","LR5 improvement 2026-12-24: split into lk-645ec2d9-fde0-45a9-9c5f-f007107a0af3 (art. 3.1, strongly hindering works) and lk-60e5067f-1cc2-4e11-873b-e9d66123b774 (art. 3.2, hardly hindering works, D1 only where part of the works is on the carriageway) after two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-da3b7a633a032ff694971f8c) found the record compound. The original text is kept for history.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"lifecycle":{"state":"SPLIT","reason":"Compound record joining the art. 3.1 regime for strongly hindering and the art. 3.2 regime for hardly hindering category 2 works, which have their own triggers and distances; it also stated the D1 sign of art. 3.2.2 without its carriageway condition. two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-da3b7a633a032ff694971f8c) asked for a split or that condition. Original meaning and history are kept.","successorIds":["lk-645ec2d9-fde0-45a9-9c5f-f007107a0af3","lk-60e5067f-1cc2-4e11-873b-e9d66123b774"]}}
```

## lk-94099822-b5fb-4d1f-b7ff-c38e33ac50ca

- inputSha256: `1efda75123defdddb2f5537603da575d0e4dbcc8c8bf1c2d21fb2f26f4561b5c`
- dependencyDigests: `{}`
- passages: gazette-1999-05-21-works-signalling-annexes/p-2d82e6bc6c0281869adb73c7 (context), gazette-1999-05-21-works-signalling-annexes/p-6ae3b66b74e5c5141ee5f802 (cited), gazette-1999-05-21-works-signalling-annexes/p-358d5d5aeee477c8ed7d255b (cited), gazette-1999-05-21-works-signalling-annexes/p-3c2e457e9d1161d6c5ca4977 (cited), gazette-1999-05-21-works-signalling-annexes/p-33665e62bddd6c5a99a1280e (cited), gazette-1999-05-21-works-signalling-annexes/p-b5181ad4f03523b5b29a6329 (cited), gazette-1999-05-21-works-signalling-annexes/p-abafdf72cefc4c0239451b28 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-94099822-b5fb-4d1f-b7ff-c38e33ac50ca","kind":"obligation","title":"Ministerial decree of 7 May 1999 on signalling works, art. 5 (category 4: works off the carriageway that endanger pedestrians, cyclists and moped riders; Gazette 21 May 1999): A31 with additional panel 50 m before the works, an annex 4 barrier with at least one amber flashing light, a corridor of 1.50 m or 2 m (exceptionally 1 m), a solid device or protective net where the level difference exceeds 0.20 m, otherwise cones at most 5 m apart and at least 0.40 m high; works shorter than about 20 m fenced over their whole length; a 1.00 m corridor on verges used by pedestrians","jurisdiction":"BE","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-6ae3b66b74e5c5141ee5f802","quote":"5.1. L’emplacement du chantier oblige les piétons, les conducteurs de"},{"id":"e2","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-6ae3b66b74e5c5141ee5f802","quote":"l’annexe 1 au présent arrêté, est placé à 50 m du début du chantier."},{"id":"e3","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-6ae3b66b74e5c5141ee5f802","quote":"du chantier. Au moins un feu jaune-orange clignotant doit être placé sur"},{"id":"e4","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-6ae3b66b74e5c5141ee5f802","quote":"- d’au moins 1,50 m lorsqu’une seule de ces catégories d’usagers doit"},{"id":"e5","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-6ae3b66b74e5c5141ee5f802","quote":"possible, la largeur du couloir peut être réduite à 1 m."},{"id":"e6","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-358d5d5aeee477c8ed7d255b","quote":"c) Lorsque la différence de niveau entre le chantier et l’endroit où les"},{"id":"e7","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-358d5d5aeee477c8ed7d255b","quote":"trouvent, est de plus de 0,20 m, soit un dispositif suffisamment solide,"},{"id":"e8","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-358d5d5aeee477c8ed7d255b","quote":"Ils sont espacés au maximum de 5 m."},{"id":"e9","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-358d5d5aeee477c8ed7d255b","quote":"Ils ont une hauteur minimale de 0,40 m."},{"id":"e10","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-3c2e457e9d1161d6c5ca4977","quote":"5.2. L’emplacement du chantier n’oblige pas les piétons, les cyclistes"},{"id":"e11","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-3c2e457e9d1161d6c5ca4977","quote":"roues disposent d’un couloir d’au moins 1,00 m."},{"id":"e12","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-b5181ad4f03523b5b29a6329","quote":"5.2.2. Chantiers qui sont établis sur une distance de moins de 20 m"},{"id":"e13","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-b5181ad4f03523b5b29a6329","quote":"environ : tout le chantier est balisé soit par un dispositif suffisamment"},{"id":"e14","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-b5181ad4f03523b5b29a6329","quote":"5.3.2° Un couloir d’au moins 1,00 m de largeur doit rester disponible"},{"id":"e15","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-6ae3b66b74e5c5141ee5f802","quote":"Art. 5. Chantiers de 4ème catégorie."},{"id":"e16","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-33665e62bddd6c5a99a1280e","quote":"largeur du chantier. Au moins un feu jaune-orange clignotant est placé"},{"id":"e17","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-358d5d5aeee477c8ed7d255b","quote":"d) La signalisation latérale est éclairée de manière adéquate au moyen"},{"id":"e18","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-6ae3b66b74e5c5141ee5f802","quote":"- d’au moins 2 m lorsque tant les piétons que les cyclistes et les"}],"actor":{"text":"Whoever signals category 4 works (outside the carriageway but dangerous for pedestrians, cyclists and moped riders).","evidenceIds":["e15"]},"action":{"text":"Place the advance sign, the start barrier, the corridor and the lateral protection art. 5 prescribes, and light the lateral signalling adequately with white or yellowish lamps.","evidenceIds":["e2","e3","e17"]},"conditions":[{"text":"Art. 5.1 applies where the works force pedestrians, cyclists and moped riders to leave the pavement or cycle path without using the carriageway.","evidenceIds":["e1"]},{"text":"Art. 5.2 applies where they need not leave it; its lighter signalling may be used only if they keep a corridor of at least 1.00 m, otherwise art. 5.1 applies. Works longer than about 20 m then carry an annex 4 device across the width with at least one amber flashing light.","evidenceIds":["e10","e11","e16"]},{"text":"Works shorter than about 20 m are fenced over their whole length by a sufficiently rigid device or a protective net and adequately lit.","evidenceIds":["e12","e13"]},{"text":"Works on verges that pedestrians must use for lack of a pavement keep a corridor of at least 1.00 m for pedestrians.","evidenceIds":["e14"]}],"exceptions":[{"text":"In exceptional circumstances of the place the art. 5.1 corridor may be reduced to 1 m.","evidenceIds":["e5"]}],"quantities":[{"text":"A31 with additional panel 50 m before the works; at least one amber flashing light on the start barrier; corridor at least 1.50 m (one category of users) or 2 m (shared).","evidenceIds":["e2","e3","e4","e18"]},{"text":"Level difference above 0.20 m: a sufficiently solid device or protective net over the whole length; below 0.20 m: type II cones at most 5 m apart and at least 0.40 m high.","evidenceIds":["e6","e7","e8","e9"]}],"limitations":["Source: Official Gazette of 21 May 1999 (gazette-1999-05-21-works-signalling-annexes, archived PDF of the whole issue). The Poppler layout extraction prints the French and Dutch columns side by side on one line, so each quotation is a fragment of one column; both language versions are authentic. This is the wording as first published, not a consolidated text.","The Justel consolidation of the ministerial decree of 7 May 1999 (road-works-signalling-ministerial-decree-1999, text updated to 11 February 2021) shows the same wording with no later amendment, entry into force on 1 July 1999 and a repeal for the Walloon Region from 1 March 2021 (Walloon government decree of 16 December 2020, art. 72). Per the regulatory register, art. 55 of the Flemish traffic regulation of 19 July 2024 takes the place of art. 78 of the 1975 Road Code from 1 June 2027 and whether this ministerial decree survives in Flanders is unknown; no Brussels replacement is saved. Force in each region on 9 December 2026 was not verified.","Annexes 1 to 4 (additional panels, beacons, signalling devices and the barrier) are drawings that the text extraction does not capture; the types they define (for example type I or II of annex 2) must be read in the original images.","The archived PDF is a whole Gazette issue that also holds individual appointments and company notices with personal data (an earlier copy pinned in the risk register); nothing from those pages is used here.","For Flie: a site record could carry, as the company's own entries, the works category, the signalling authorisation and the name and telephone number shown on the signalling panel; Flie should not decide the category, the distances or whether the signalling is sufficient, and the authorisation of the mayor or road authority may require more.","LR5 improvement 2026-12-24: split into lk-452e9784-44b3-46c1-b228-00a94cebaa3a (art. 5.1), lk-f74d15f1-dd26-485a-b540-f56eba0b8d07 (art. 5.2 with 5.2.1 and 5.2.2) and lk-9e8f9663-f660-440e-8e85-dfc5b3e7546c (art. 5.3) after two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-da3b7a633a032ff694971f8c) found the record compound. The original text is kept for history.","Research proposition reviewed by Opus against the saved texts, not validated; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"lifecycle":{"state":"SPLIT","reason":"Compound record joining the three category 4 regimes of art. 5 (5.1 users must leave the pavement, 5.2 they need not, with 5.2.1 and 5.2.2 by length, 5.3 works on verges), each with its own trigger; two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-da3b7a633a032ff694971f8c) asked for a split or for completing the regimes. Original meaning and history are kept.","successorIds":["lk-452e9784-44b3-46c1-b228-00a94cebaa3a","lk-f74d15f1-dd26-485a-b540-f56eba0b8d07","lk-9e8f9663-f660-440e-8e85-dfc5b3e7546c"]}}
```

## lk-cb40d343-1559-4359-9d51-a88bb8cf3523

- inputSha256: `bc467bfbd9066f914f35e3ef08e7df8fe7e7014817497d0cc5741fcffdc4f42d`
- dependencyDigests: `{}`
- passages: gazette-1999-05-21-works-signalling-annexes/p-fe92a0dae3019b6b5e8f0765 (context), gazette-1999-05-21-works-signalling-annexes/p-c545f8a5c2e7f2eaa0c373cb (cited), gazette-1999-05-21-works-signalling-annexes/p-c81efdf71928faffcbc33b91 (cited), gazette-1999-05-21-works-signalling-annexes/p-be33f0ce8664a4fe4ceca007 (cited), gazette-1999-05-21-works-signalling-annexes/p-2b5d804f324a3533c929530e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cb40d343-1559-4359-9d51-a88bb8cf3523","kind":"obligation","title":"Ministerial decree of 7 May 1999 on signalling works, art. 7 (category 6: mobile works; Gazette 21 May 1999): the works vehicle carries front and rear red-white stripes at least 0.10 m wide at about 45° (or a panel at least 0.50 m high), at least two amber flashing lights and an A31 sign of at least 0.70 m; above 50 km/h a D1 (and F21) sign; above 90 km/h a type II annex 3 device and a warning vehicle about 500 m ahead; a vehicle that cannot carry the equipment is escorted by a safety vehicle","jurisdiction":"BE","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-c545f8a5c2e7f2eaa0c373cb","quote":"7.1. Chantiers réalisés totalement ou en partie sur la chaussée et/ou"},{"id":"e2","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-c545f8a5c2e7f2eaa0c373cb","quote":"sur la piste cyclable et à moins de 0,50 m du bord de celle-ci."},{"id":"e3","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-c545f8a5c2e7f2eaa0c373cb","quote":"arrière, pourvu de bandes alternées de couleur rouge et blanche de"},{"id":"e4","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-c545f8a5c2e7f2eaa0c373cb","quote":"0,10 m de largeur au minimum et inclinées d’environ 45° par rapport à"},{"id":"e5","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-c545f8a5c2e7f2eaa0c373cb","quote":"moins 1,00 m2 divisée en bandes ou si la hauteur de ces bandes est"},{"id":"e6","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-c545f8a5c2e7f2eaa0c373cb","quote":"- d’au moins deux feux jaune-orange clignotants, placés au-dessus du"},{"id":"e7","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-c81efdf71928faffcbc33b91","quote":"- d’un signal A31 dirigé vers le trafic concerné; le côté de ce signal ne"},{"id":"e8","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-c81efdf71928faffcbc33b91","quote":"peut être inférieur à 0,70 m et son bord inférieur, dans la mesure du"},{"id":"e9","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-c81efdf71928faffcbc33b91","quote":"7.1.2° De plus, si la vitesse maximale autorisée est supérieure à"},{"id":"e10","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-c81efdf71928faffcbc33b91","quote":"7.1.3° Si la vitesse maximale autorisée est supérieure à 90 km à"},{"id":"e11","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-c81efdf71928faffcbc33b91","quote":"Ce véhicule est annoncé à environ 500 m par un véhicule de"},{"id":"e12","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-be33f0ce8664a4fe4ceca007","quote":"7.2. Le véhicule qui est utilisé pour des chantiers en dehors de la"},{"id":"e13","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-be33f0ce8664a4fe4ceca007","quote":"7.3. S’il n’est pas possible de munir le véhicule utilisé sur le chantier"},{"id":"e14","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-be33f0ce8664a4fe4ceca007","quote":"de l’équipement prévu ci-dessus, il est accompagné d’un véhicule de"},{"id":"e15","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-c545f8a5c2e7f2eaa0c373cb","quote":"Art. 7. Chantiers de 6ème catégorie."},{"id":"e16","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-c545f8a5c2e7f2eaa0c373cb","quote":"inférieure à 0,50 m, un panneau d’au moins 0,50 m de hauteur et d’une"},{"id":"e17","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-be33f0ce8664a4fe4ceca007","quote":"7.4. Les véhicules utilisés pour la viabilité hivernale des routes sont"}],"actor":{"text":"Whoever carries out category 6 (mobile) works with a works vehicle.","evidenceIds":["e15"]},"action":{"text":"Equip the works vehicle with the stripes, flashing lights and signs art. 7 prescribes for the road's speed.","evidenceIds":["e3","e6","e7"]},"conditions":[{"text":"Art. 7.1 covers works wholly or partly on the carriageway or cycle path, or less than 0.50 m from its edge; a vehicle used for works at least 0.50 m from the edge is equipped as in art. 7.1.1.","evidenceIds":["e1","e2","e12"]},{"text":"Roads above 50 km/h and up to 90 km/h: a D1 sign showing the mandatory direction is added (and an F21 sign where traffic may pass on both sides).","evidenceIds":["e9"]},{"text":"Roads above 90 km/h: the vehicle carries the type II device of annex 3 and is announced about 500 m ahead by a warning vehicle carrying the type I device with A31.","evidenceIds":["e10","e11"]},{"text":"Winter maintenance vehicles carry at least two amber flashing lights on top (art. 7.4).","evidenceIds":["e17"]}],"exceptions":[{"text":"If the works vehicle cannot carry the prescribed equipment, it is accompanied by a safety vehicle that does.","evidenceIds":["e13","e14"]}],"quantities":[{"text":"Front and rear red-white stripes at least 0.10 m wide at about 45°; where the vehicle offers less than 1.00 m² of stripes or stripes less than 0.50 m high, a striped panel at least 0.50 m high and about the vehicle's width.","evidenceIds":["e3","e4","e5","e16"]},{"text":"At least two amber flashing lights on top; A31 side at least 0.70 m, lower edge where possible at least 1.50 m above ground.","evidenceIds":["e6","e7","e8"]}],"limitations":["Source: Official Gazette of 21 May 1999 (gazette-1999-05-21-works-signalling-annexes, archived PDF of the whole issue). The Poppler layout extraction prints the French and Dutch columns side by side on one line, so each quotation is a fragment of one column; both language versions are authentic. This is the wording as first published, not a consolidated text.","The Justel consolidation of the ministerial decree of 7 May 1999 (road-works-signalling-ministerial-decree-1999, text updated to 11 February 2021) shows the same wording with no later amendment, entry into force on 1 July 1999 and a repeal for the Walloon Region from 1 March 2021 (Walloon government decree of 16 December 2020, art. 72). Per the regulatory register, art. 55 of the Flemish traffic regulation of 19 July 2024 takes the place of art. 78 of the 1975 Road Code from 1 June 2027 and whether this ministerial decree survives in Flanders is unknown; no Brussels replacement is saved. Force in each region on 9 December 2026 was not verified.","Annexes 1 to 4 (additional panels, beacons, signalling devices and the barrier) are drawings that the text extraction does not capture; the types they define (for example type I or II of annex 2) must be read in the original images.","The archived PDF is a whole Gazette issue that also holds individual appointments and company notices with personal data (an earlier copy pinned in the risk register); nothing from those pages is used here.","For Flie: a site record could carry, as the company's own entries, the works category, the signalling authorisation and the name and telephone number shown on the signalling panel; Flie should not decide the category, the distances or whether the signalling is sufficient, and the authorisation of the mayor or road authority may require more.","LR5 improvement 2026-12-24: split into lk-9adfd369-7069-4083-bdf5-47bd64ee8c07 (arts. 7.1.1 and 7.2 with the 7.3 escort), lk-0cb75c4b-bce6-4c83-a7e8-b6ad4e8118ec (art. 7.1.2), lk-a7bf7200-b6cb-43dd-9565-342ff5fd98b3 (art. 7.1.3), lk-5fb60b2a-ed74-40bb-8e74-a030924d0528 (art. 7.4) and lk-4bd1d4f4-5a25-48f2-8acf-2ad1d9020e09 (art. 7.5, the omitted derogation for road maintenance vehicles) after two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-da3b7a633a032ff694971f8c) found the record compound. The original text is kept for history.","Research proposition reviewed by Opus against the saved texts, not validated; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"lifecycle":{"state":"SPLIT","reason":"Compound record joining the category 6 equipment rules of art. 7 by speed band (7.1.1 with 7.2, 7.1.2, 7.1.3) and the winter service rule (7.4), and omitting the art. 7.5 derogation for road maintenance vehicles; two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-da3b7a633a032ff694971f8c) asked for a split and for that derogation. Original meaning and history are kept.","successorIds":["lk-9adfd369-7069-4083-bdf5-47bd64ee8c07","lk-0cb75c4b-bce6-4c83-a7e8-b6ad4e8118ec","lk-a7bf7200-b6cb-43dd-9565-342ff5fd98b3","lk-5fb60b2a-ed74-40bb-8e74-a030924d0528","lk-4bd1d4f4-5a25-48f2-8acf-2ad1d9020e09"]}}
```

## lk-d22dd017-de8a-4e51-ab53-33ee3842a95f

- inputSha256: `3d74ca8ae288fb1dab96116bb1f2993f808ed7b7d4c604e44908648638be6e26`
- dependencyDigests: `{}`
- passages: gazette-1999-05-21-works-signalling-annexes/p-54296e676f09d4a8ced7b778 (context), gazette-1999-05-21-works-signalling-annexes/p-0641c17db5982d14f57acc9b (cited), gazette-1999-05-21-works-signalling-annexes/p-70e757faf10642c9b880ccfb (cited), road-code-1975/p-b3f415516615927788474732 (context), road-code-1975/p-2b1dedac0bcd49515cca219d (cited), road-code-1975/p-51edaa91f897d024451bb8b5 (context), road-works-signalling-ministerial-decree-1999/p-014272819fa285710ce01f69 (context), road-works-signalling-ministerial-decree-1999/p-63e386793d173c824a48ba9a (cited), road-works-signalling-ministerial-decree-1999/p-892c0176aadac9ec6fd7e0b9 (context), gazette-1999-05-21-works-signalling-annexes/p-8f01a8b093aaf17488b7d8b8 (context), gazette-1999-05-21-works-signalling-annexes/p-95eacb4181f3c5b0b762b9b6 (cited), gazette-1999-05-21-works-signalling-annexes/p-1ce1bf5a282d87e020e7b698 (context), gazette-1999-05-21-works-signalling-annexes/p-74e9eca71d87a283a22c3ade (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d22dd017-de8a-4e51-ab53-33ee3842a95f","kind":"obligation","title":"Ministerial decree of 7 May 1999 on signalling works on the public road, art. 1.2.1, second paragraph (Gazette 21 May 1999; repealed for the Walloon Region from 1 March 2021): where the works have the authorisation of Road Code art. 78.1.1 (needed to place priority, prohibition, mandatory, stopping or parking signs or temporary lane markings), the authorisation is kept on the site and shown on every request of the competent authority","jurisdiction":"BE","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-0641c17db5982d14f57acc9b","quote":"CHAPITRE Ier. — Signalisation des chantiers HOOFDSTUK I. — Signaleren van werken"},{"id":"e2","sourceId":"road-code-1975","passageId":"p-2b1dedac0bcd49515cca219d","quote":"78.1.1. Het signaleren van de op de openbare weg aangebrachte werken valt ten laste van diegene die de werken uitvoert."},{"id":"e3","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-63e386793d173c824a48ba9a","quote":"opgeheven voor het Waalse Gewest bij BWG 2020-12-16/26, art. 72, 002; Inwerkingtreding : 01-03-2021"},{"id":"e4","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-95eacb4181f3c5b0b762b9b6","quote":"Art. 13. Le présent arrêté entre en vigueur le premier jour du"},{"id":"e5","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-95eacb4181f3c5b0b762b9b6","quote":"deuxième mois qui suit sa publication au Moniteur belge, à l’exception"},{"id":"e6","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-70e757faf10642c9b880ccfb","quote":"L’autorisation doit se trouver sur le chantier, et doit être présentée à"},{"id":"e7","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-70e757faf10642c9b880ccfb","quote":"toute réquisition de l’autorité compétente."},{"id":"e8","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-70e757faf10642c9b880ccfb","quote":"De toelating moet zich op het werk bevinden en vertoond worden op"},{"id":"e9","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-70e757faf10642c9b880ccfb","quote":"1.2.1. En vue de garantir la sécurité de la circulation, l’autorisation"},{"id":"e10","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-70e757faf10642c9b880ccfb","quote":"prévue à l’article 78.1.1. du règlement général sur la police de la"},{"id":"e11","sourceId":"road-code-1975","passageId":"p-2b1dedac0bcd49515cca219d","quote":"Wanneer verkeersborden betreffende de voorrang, verbodsborden, gebodsborden, verkeersborden betreffende het stilstaan en parkeren of voorlopige markeringen die de rijstroken aanduiden moeten worden aangewend, mag deze signalisatie slechts worden aangebracht op voorwaarde dat daartoe toelating is gegeven :"},{"id":"e12","sourceId":"road-code-1975","passageId":"p-2b1dedac0bcd49515cca219d","quote":"- door de Minister tot wiens bevoegdheid het beheer van de autosnelwegen behoort of door zijn gemachtigde, zo het een autosnelweg betreft;"},{"id":"e13","sourceId":"road-code-1975","passageId":"p-2b1dedac0bcd49515cca219d","quote":"- door de burgemeester of zijn gemachtigde zo het een andere openbare weg betreft."}],"actor":{"text":"Whoever carries out the works: art. 1.2.1 names no one for keeping the authorisation; this is inferred from art. 78.1.1 of the Road Code, which puts the signalling of works on the person who carries them out. Outside the Walloon Region, where the Justel consolidation notes the decree's repeal from 1 March 2021.","evidenceIds":["e1","e2","e3","e6"]},"action":{"text":"Keep the art. 78.1.1 authorisation on the site and show it on every request of the competent authority.","evidenceIds":["e6","e7","e8"]},"conditions":[{"text":"Applies where the works have the authorisation of Road Code art. 78.1.1 to which art. 1.2.1 refers: under its second paragraph, priority signs, prohibition and mandatory signs, stopping and parking signs or temporary lane markings may be placed only with the authorisation of the Minister responsible for motorways or his delegate (motorways) or of the mayor or his delegate (other public roads).","evidenceIds":["e9","e10","e11","e12","e13"]}],"timing":[{"text":"The decree enters into force on the first day of the second month after its publication (21 May 1999), except arts. 3 to 7 (see lk-f684bb25-24b0-442d-81e4-9f1528aacaf9).","evidenceIds":["e4","e5"]},{"text":"The Justel consolidation notes its repeal for the Walloon Region from 1 March 2021.","evidenceIds":["e3"]}],"limitations":["Source: Official Gazette of 21 May 1999 (gazette-1999-05-21-works-signalling-annexes, archived PDF of the whole issue). The Poppler layout extraction prints the French and Dutch columns side by side on one line, so each quotation is a fragment of one column; both language versions are authentic. This is the wording as first published, not a consolidated text.","The Justel consolidation of the ministerial decree of 7 May 1999 (road-works-signalling-ministerial-decree-1999, text updated to 11 February 2021) shows the same wording with no later amendment, entry into force on 1 July 1999 and a repeal for the Walloon Region from 1 March 2021 (Walloon government decree of 16 December 2020, art. 72). Per the regulatory register, art. 55 of the Flemish traffic regulation of 19 July 2024 takes the place of art. 78 of the 1975 Road Code from 1 June 2027 and whether this ministerial decree survives in Flanders is unknown; no Brussels replacement is saved. Force in each region on 9 December 2026 was not verified.","Art. 73, second paragraph, of the Walloon government decree of 16 December 2020 (walloon-worksite-signalling-decree-2020) lets the signalling of works other than category 1 works under authorisations issued before 1 March 2021 (Road Code art. 78.1.1 or art. 10, § 2, of the decree of 19 December 2007) still be placed under this decree; see lk-f684bb25-24b0-442d-81e4-9f1528aacaf9.","Second reading, 10 December 2026, against the saved texts: the Walloon government decree of 16 December 2020 (walloon-worksite-signalling-decree-2020, arts. 72 and 73) repeals this decree for the Walloon Region from 1 March 2021. The Flemish traffic regulation of 19 July 2024 (arts. 61 and 62) and the Brussels decree of 29 August 2024 on the Brussels code of the public road (arts. 25 and 26) repeal only the royal decree of 1 December 1975, from 1 June 2027, and do not name this decree; the saved Road Code (road-code-1975) still holds art. 78 for Flanders and Brussels. No saved text repeals this decree for Flanders or Brussels, but the Justel copy stops at 11 February 2021, so a later repeal cannot be excluded from the saved texts, and what becomes of the decree on 1 June 2027 is not stated in them.","Annexes 1 to 4 (additional panels, beacons, signalling devices and the barrier) are drawings that the text extraction does not capture; the types they define (for example type I or II of annex 2) must be read in the original images.","The archived PDF is a whole Gazette issue that also holds individual appointments and company notices with personal data (an earlier copy pinned in the risk register); nothing from those pages is used here.","The saved Road Code (road-code-1975) shows art. 78 for the Walloon Region as repealed from 1 January 2019 (Walloon decree of 17 July 2018, art. 89); which Walloon rule then governs the authorisation is not covered here.","For Flie: a site record could hold the authorisation, as the company's own entry, so that it can be shown on the site; Flie should not decide whether an authorisation is needed.","LR5 improvement 2026-12-24: split from the compound record lk-8ad904c6-a2db-4486-bce6-1b96cabdb844, which two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-da3b7a633a032ff694971f8c) found joined independently amendable rules with their own triggers; this record states the duty of art. 1.2.1, second paragraph, to keep the art. 78.1.1 authorisation on the site and show it on request, applying where such an authorisation exists (claude-w25-rev-a f1). Quotations re-checked against the archived Gazette text.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-8ad904c6-a2db-4486-bce6-1b96cabdb844","evidenceIds":["e6","e7"],"note":"Atomic successor: art. 1.2.1, second paragraph (authorisation kept on the site and shown on request)."}]}
```

## lk-ed05f988-6610-4600-a177-0b3589728e80

- inputSha256: `f04d22fde799c86d779a936e04e4d59d4bb537a2b0c4c97e8c0c3da4e8f6a42a`
- dependencyDigests: `{}`
- passages: gazette-1999-05-21-works-signalling-annexes/p-be33f0ce8664a4fe4ceca007 (context), gazette-1999-05-21-works-signalling-annexes/p-2b5d804f324a3533c929530e (cited), gazette-1999-05-21-works-signalling-annexes/p-2e0535d7bea36be3f5554f05 (cited), gazette-1999-05-21-works-signalling-annexes/p-21b74f3016156e42ccc442db (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ed05f988-6610-4600-a177-0b3589728e80","kind":"obligation","title":"Ministerial decree of 7 May 1999 on signalling works, art. 8 (Gazette 21 May 1999): a container placed on the public road carries front and rear red-white stripes at least 0.10 m wide (or a striped panel at least 0.50 m high), a D1 sign of at least 0.70 m with an amber flashing light on the side where traffic may pass, is placed so traffic passes on one side only, and carries the name and telephone number of the person responsible for the signalling; the stripes, the D1 sign and the placing rule (arts. 8.1 to 8.3) do not apply on car parks away from the carriageway or where the container hinders no one","jurisdiction":"BE","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-2b5d804f324a3533c929530e","quote":"8.1. Les conteneurs placés sur la voie publique doivent être pourvus"},{"id":"e2","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-2b5d804f324a3533c929530e","quote":"sur les parties avant et arrière de bandes alternées de couleur rouge et"},{"id":"e3","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-2b5d804f324a3533c929530e","quote":"blanche de 0,10 m de largeur au minimum et inclinées d’environ 45° par"},{"id":"e4","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-2b5d804f324a3533c929530e","quote":"Si le conteneur n’offre pas une surface d’au moins 1,00 m2 divisée en"},{"id":"e5","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-2b5d804f324a3533c929530e","quote":"8.2. Un signal D1 d’un diamètre minimal de 0,70 m, dont la flèche est"},{"id":"e6","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-2b5d804f324a3533c929530e","quote":"Un feu jaune-orange clignotant est placé au-dessus du signal D1."},{"id":"e7","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-2b5d804f324a3533c929530e","quote":"8.3. Le conteneur est disposé de manière à n’autoriser la circulation"},{"id":"e8","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-2e0535d7bea36be3f5554f05","quote":"8.5. Une inscription ou un panneau indiquant en jaune sur fond noir"},{"id":"e9","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-2e0535d7bea36be3f5554f05","quote":"8.6. Les dispositions des articles 8.1. à 8.3. ne sont pas applicables aux"},{"id":"e10","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-2e0535d7bea36be3f5554f05","quote":"conteneurs placés sur des aires de stationnement qui ne sont pas situées"},{"id":"e11","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-2b5d804f324a3533c929530e","quote":"vement égale à celle du conteneur, revêtu des mêmes bandes alternées,"},{"id":"e12","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-2b5d804f324a3533c929530e","quote":"8.4. L’article 4.2., 3°, b), est applicable lorsque le conteneur oblige les"}],"actor":{"text":"Whoever places a container (skip) on the public road: art. 8 names no responsible person; the actor is inferred from the subject of art. 8.1 (containers placed on the public road).","evidenceIds":["e1"]},"action":{"text":"Mark the container with red-white stripes front and rear, place a D1 sign with an amber flashing light on the side where traffic is allowed, place it so that traffic can pass on one side only, and show the yellow-on-black name and telephone number of the person responsible for the signalling on a side wall.","evidenceIds":["e1","e2","e5","e6","e7","e8"]},"conditions":[{"text":"Where the container forces pedestrians, cyclists and moped riders onto the carriageway, the corridor rule of art. 4.2.3 b) applies.","evidenceIds":["e12"]}],"exceptions":[{"text":"Arts. 8.1 to 8.3 do not apply to containers on parking areas not along the carriageway, or on places where they hinder neither drivers nor pedestrians.","evidenceIds":["e9","e10"]}],"quantities":[{"text":"Stripes at least 0.10 m wide at about 45°; where less than 1.00 m² can be striped or the stripes are under 0.50 m high, a striped panel at least 0.50 m high and about the container's width is fixed to it.","evidenceIds":["e3","e4","e11"]},{"text":"D1 sign of at least 0.70 m diameter, arrow pointing down at about 45°.","evidenceIds":["e5"]}],"limitations":["Source: Official Gazette of 21 May 1999 (gazette-1999-05-21-works-signalling-annexes, archived PDF of the whole issue). The Poppler layout extraction prints the French and Dutch columns side by side on one line, so each quotation is a fragment of one column; both language versions are authentic. This is the wording as first published, not a consolidated text.","The Justel consolidation of the ministerial decree of 7 May 1999 (road-works-signalling-ministerial-decree-1999, text updated to 11 February 2021) shows the same wording with no later amendment, entry into force on 1 July 1999 and a repeal for the Walloon Region from 1 March 2021 (Walloon government decree of 16 December 2020, art. 72). Per the regulatory register, art. 55 of the Flemish traffic regulation of 19 July 2024 takes the place of art. 78 of the 1975 Road Code from 1 June 2027 and whether this ministerial decree survives in Flanders is unknown; no Brussels replacement is saved. Force in each region on 9 December 2026 was not verified.","Annexes 1 to 4 (additional panels, beacons, signalling devices and the barrier) are drawings that the text extraction does not capture; the types they define (for example type I or II of annex 2) must be read in the original images.","The archived PDF is a whole Gazette issue that also holds individual appointments and company notices with personal data (an earlier copy pinned in the risk register); nothing from those pages is used here.","Passage p-2e0535d7bea36be3f5554f05 (arts. 8.4-8.6) lies outside the assigned packages and is cited as context. Whether placing a container on the public road also needs a municipal permit for occupying the road is a municipal or regional matter not covered by this decree.","For Flie: a job record could note that a container stands on the public road and who is named on it, as the company's own entry.","LR5 improvement 2026-12-24: the actor is marked as inferred, art. 8 naming no responsible person (claude-w25-rev-a f1).","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."]}
```

## lk-f2c2d730-422b-4198-b29c-6b09e32a826c

- inputSha256: `c0c58175a96f54da5954bc624291fc737091e122a72a9130a9263e8e1c39901d`
- dependencyDigests: `{}`
- passages: gazette-1999-05-21-works-signalling-annexes/p-a5af106413a10011a784f2ca (context), gazette-1999-05-21-works-signalling-annexes/p-2370dc931f62dac1d304ba39 (cited), gazette-1999-05-21-works-signalling-annexes/p-110b1d121225e73ac5693b8f (cited), gazette-1999-05-21-works-signalling-annexes/p-1890f7854f91c6503fef282d (cited), gazette-1999-05-21-works-signalling-annexes/p-de5c16a312d907ecb21857f5 (context), gazette-1999-05-21-works-signalling-annexes/p-287071603d125224bb44fc8b (context), gazette-1999-05-21-works-signalling-annexes/p-25112819795af3ee67e15fb5 (cited), gazette-1999-05-21-works-signalling-annexes/p-fee49b85d050e6f92a2c3c96 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f2c2d730-422b-4198-b29c-6b09e32a826c","kind":"definition","title":"Ministerial decree of 7 May 1999 on signalling works, arts. 1.11, 2.1 and 2.2 (Gazette 21 May 1999): works are classed in six categories by the highest authorised speed (1: motorways and roads above 90 km/h; 2: above 50 up to 90 km/h; 3: 50 km/h or less; 4: off the carriageway but dangerous to pedestrians, cyclists and moped riders; 5: works in daylight with visibility of about 200 m; 6: mobile works), and, within categories 1 to 3 (arts. 2 to 4; art. 6 applies the split to category 5 by reference), as strongly hindering (at least one lane or a lane's width taken) or hardly hindering","jurisdiction":"BE","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-2370dc931f62dac1d304ba39","quote":"1.11. Lorsque, sur une voie publique, différentes limitations de vitesse"},{"id":"e2","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-2370dc931f62dac1d304ba39","quote":"sont instaurées, la vitesse maximale autorisée la plus élevée est prise en"},{"id":"e3","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-2370dc931f62dac1d304ba39","quote":"Les chantiers sont classés en six catégories"},{"id":"e4","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-2370dc931f62dac1d304ba39","quote":"- tot de 1e categorie, de werken ingeplant op autosnelwegen en op"},{"id":"e5","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-2370dc931f62dac1d304ba39","quote":"la vitesse maximale autorisée est supérieure à 50 km/h, et inférieure ou"},{"id":"e6","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-2370dc931f62dac1d304ba39","quote":"la vitesse maximale autorisée est inférieure ou égale à 50 km/h;"},{"id":"e7","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-2370dc931f62dac1d304ba39","quote":"- à la 4ème catégorie, les chantiers établis en dehors de la chaussée,"},{"id":"e8","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-2370dc931f62dac1d304ba39","quote":"- à la 5ème catégorie, les chantiers exécutés entre le lever et la tombée"},{"id":"e9","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-110b1d121225e73ac5693b8f","quote":"- à la 6ème catégorie, les chantiers mobiles qui gênent momentané-"},{"id":"e10","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-1890f7854f91c6503fef282d","quote":"2.1. Chantiers gênant fortement la circulation."},{"id":"e11","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-1890f7854f91c6503fef282d","quote":"telle qu’au moins une bande, ou la largeur d’une bande de circulation"},{"id":"e12","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-25112819795af3ee67e15fb5","quote":"2.2. Chantiers gênant peu la circulation."},{"id":"e13","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-25112819795af3ee67e15fb5","quote":"sont établis en dehors de la chaussée mais qui influencent la circulation"},{"id":"e14","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-2370dc931f62dac1d304ba39","quote":"openbare wegen waar de maximum toegelaten snelheid hoger is dan"}],"actor":{"text":"Whoever signals works on the public road, who must determine the category that sets the required signalling.","evidenceIds":["e1","e3"]},"action":{"text":"Class the works in one of six categories, taking the highest authorised speed where a road carries several speed limits.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Category 1: works on motorways and on public roads where the maximum authorised speed is above 90 km/h.","evidenceIds":["e4","e14"]},{"text":"Category 2: above 50 km/h and at most 90 km/h; category 3: at most 50 km/h.","evidenceIds":["e5","e6"]},{"text":"Category 4: works outside the carriageway that are a danger for pedestrians, cyclists and riders of two-wheeled mopeds.","evidenceIds":["e7"]},{"text":"Category 5: works carried out between sunrise and nightfall when one can see clearly up to about 200 m; category 6: mobile works that hinder traffic briefly by their low speed or frequent stops.","evidenceIds":["e8","e9"]},{"text":"Strongly hindering works take, at any point, at least one traffic lane or the width of one lane from traffic on the carriageway; hardly hindering works take less, or stand outside the carriageway but influence its traffic.","evidenceIds":["e10","e11","e12","e13"]}],"quantities":[{"text":"Speed bands: above 90 km/h; above 50 up to 90 km/h; 50 km/h or less; visibility of about 200 m for category 5.","evidenceIds":["e4","e5","e6","e8","e14"]}],"limitations":["Source: Official Gazette of 21 May 1999 (gazette-1999-05-21-works-signalling-annexes, archived PDF of the whole issue). The Poppler layout extraction prints the French and Dutch columns side by side on one line, so each quotation is a fragment of one column; both language versions are authentic. This is the wording as first published, not a consolidated text.","The Justel consolidation of the ministerial decree of 7 May 1999 (road-works-signalling-ministerial-decree-1999, text updated to 11 February 2021) shows the same wording with no later amendment, entry into force on 1 July 1999 and a repeal for the Walloon Region from 1 March 2021 (Walloon government decree of 16 December 2020, art. 72). Per the regulatory register, art. 55 of the Flemish traffic regulation of 19 July 2024 takes the place of art. 78 of the 1975 Road Code from 1 June 2027 and whether this ministerial decree survives in Flanders is unknown; no Brussels replacement is saved. Force in each region on 9 December 2026 was not verified.","Annexes 1 to 4 (additional panels, beacons, signalling devices and the barrier) are drawings that the text extraction does not capture; the types they define (for example type I or II of annex 2) must be read in the original images.","The archived PDF is a whole Gazette issue that also holds individual appointments and company notices with personal data (an earlier copy pinned in the risk register); nothing from those pages is used here.","Passages p-2370dc931f62dac1d304ba39 and p-110b1d121225e73ac5693b8f (art. 1.11) lie outside the assigned packages and are cited as context; the strongly/hardly hindering split is quoted for category 1 and repeated in the same words for categories 2 and 3.","For Flie: a site record could carry, as the company's own entries, the works category, the signalling authorisation and the name and telephone number shown on the signalling panel; Flie should not decide the category, the distances or whether the signalling is sufficient, and the authorisation of the mayor or road authority may require more.","LR5 improvement 2026-12-24: the title now limits the strongly/hardly hindering split to categories 1 to 3, with category 5 by reference through art. 6 (claude-w25-rev-a f1, claude-w25-rev-b f1); categories 4 and 6 have their own sub-cases (arts. 5 and 7).","Research proposition reviewed by Opus against the saved texts, not validated; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."]}
```

## lk-f684bb25-24b0-442d-81e4-9f1528aacaf9

- inputSha256: `05f1f95175ae6c2600d07a81603bff5ad379e65edfcbbc59640901147a4d0a4d`
- dependencyDigests: `{}`
- passages: gazette-1999-05-21-works-signalling-annexes/p-e439fe66e9b0c0a79eeda02c (context), gazette-1999-05-21-works-signalling-annexes/p-c9a0b0afb2cccae62f3dca47 (cited), gazette-1999-05-21-works-signalling-annexes/p-8f01a8b093aaf17488b7d8b8 (cited), gazette-1999-05-21-works-signalling-annexes/p-95eacb4181f3c5b0b762b9b6 (cited), gazette-1999-05-21-works-signalling-annexes/p-1ce1bf5a282d87e020e7b698 (context), road-works-signalling-ministerial-decree-1999/p-014272819fa285710ce01f69 (context), road-works-signalling-ministerial-decree-1999/p-63e386793d173c824a48ba9a (cited), road-works-signalling-ministerial-decree-1999/p-892c0176aadac9ec6fd7e0b9 (context), gazette-1999-05-21-works-signalling-annexes/p-34ea0f2769bf9db3863bb059 (context), gazette-1999-05-21-works-signalling-annexes/p-54296e676f09d4a8ced7b778 (cited), gazette-1999-05-21-works-signalling-annexes/p-0641c17db5982d14f57acc9b (context), walloon-worksite-signalling-decree-2020/p-2b557b142f8cfaa1ada797d5 (context), walloon-worksite-signalling-decree-2020/p-f70259084ced33af36e87607 (cited), walloon-worksite-signalling-decree-2020/p-70e9d5bce4b787b270be14a3 (cited), walloon-worksite-signalling-decree-2020/p-dd0a394e64a459594b089656 (context), flemish-traffic-regulation-government-decree-2024-07-19/p-50ca62741d7cd66cc20924e6 (context), flemish-traffic-regulation-government-decree-2024-07-19/p-b5f39022c3539bebdd0f242a (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-da66ec27b48244ef0bde6917 (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-5266f9d7f33372debb099edc (context), brussels-public-road-code-2024/p-e2dc7a2077e5e43de5862971 (context), brussels-public-road-code-2024/p-f368821688ec54215b77d170 (cited), brussels-public-road-code-2024/p-c6188d3a919beb78120e861f (cited), brussels-public-road-code-2024/p-7f28c5d71766005926f25b9c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f684bb25-24b0-442d-81e4-9f1528aacaf9","kind":"amendment","title":"Ministerial decree of 7 May 1999 on signalling works, arts. 11-13 (Gazette 21 May 1999): repeals the ministerial decree of 25 March 1977; signalling under authorisations issued before its entry into force may follow the 1977 decree except for category 1 works; it enters into force on the first day of the second month after publication, and arts. 3 to 7 on the first day of the fifth month","jurisdiction":"BE","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-c9a0b0afb2cccae62f3dca47","quote":"Art. 11. L’arrêté ministériel du 25 mars 1977 relatif à la signalisation"},{"id":"e2","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-8f01a8b093aaf17488b7d8b8","quote":"Art. 12. S’agissant des autorisations délivrées conformément à l’arti-"},{"id":"e3","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-8f01a8b093aaf17488b7d8b8","quote":"du présent arrêté, la signalisation des chantiers à l’exception des"},{"id":"e4","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-8f01a8b093aaf17488b7d8b8","quote":"chantiers de 1ère catégorie, peut être placée comme prévu dans l’arrêté"},{"id":"e5","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-95eacb4181f3c5b0b762b9b6","quote":"Art. 13. Le présent arrêté entre en vigueur le premier jour du"},{"id":"e6","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-95eacb4181f3c5b0b762b9b6","quote":"deuxième mois qui suit sa publication au Moniteur belge, à l’exception"},{"id":"e7","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-95eacb4181f3c5b0b762b9b6","quote":"des articles 3 à 7 compris, qui entrent en vigueur le premier jour du"},{"id":"e8","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-95eacb4181f3c5b0b762b9b6","quote":"cinquième mois qui suit sa publication au Moniteur belge."},{"id":"e9","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-63e386793d173c824a48ba9a","quote":"Inwerkingtreding : 1 juli 1999"},{"id":"e10","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-54296e676f09d4a8ced7b778","quote":"Le Ministre de l’Intérieur et le Secrétaire d’Etat à la Sécurité,"},{"id":"e11","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-f70259084ced33af36e87607","quote":"Het ministerieel besluit van 7 mei 1999 betreffende het signaleren van werken en verkeersbelemmeringen op de openbare weg wordt opgeheven."},{"id":"e12","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-70e9d5bce4b787b270be14a3","quote":"Art. 73. Dit besluit treedt in werking op 1 maart 2021."},{"id":"e13","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-b5f39022c3539bebdd0f242a","quote":"Art. 61. Het koninklijk besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg wordt opgeheven."},{"id":"e14","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-da66ec27b48244ef0bde6917","quote":"Dit besluit treedt in werking op [1 1 juni 2027]1."},{"id":"e15","sourceId":"brussels-public-road-code-2024","passageId":"p-f368821688ec54215b77d170","quote":"Art. 25. Het koninklijk besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en het gebruik van de openbare weg, wordt opgeheven."},{"id":"e16","sourceId":"brussels-public-road-code-2024","passageId":"p-c6188d3a919beb78120e861f","quote":"Dit besluit treedt in werking op [1 1 juni 2027]1"},{"id":"e17","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-70e9d5bce4b787b270be14a3","quote":"Bij wijze van overgangsmaatregel kunnen voor de toelatingen die overeenkomstig artikel 78.1.1. van de Wegcode of artikel 10, § 2, van het decreet van 19 december 2007 zijn afgeleverd vóór de inwerkingtreding van dit besluit, de signalisatie van werken, met uitzondering van werken van 1e categorie, worden geplaatst overeenkomstig het ministerieel besluit van 7 mei 1999"}],"actor":{"text":"The Minister of the Interior and the Secretary of State for Security, as authors of the decree.","evidenceIds":["e1","e10"]},"action":{"text":"Repeal the ministerial decree of 25 March 1977 on signalling works and obstacles on the public road and set a transitional rule and the entry into force.","evidenceIds":["e1","e2"]},"conditions":[{"text":"For authorisations under art. 78.1.1 of the Road Code issued before the entry into force, the signalling of works other than category 1 may be placed as under the 1977 decree.","evidenceIds":["e2","e3","e4"]}],"timing":[{"text":"Entry into force on the first day of the second month after publication in the Gazette, except arts. 3 to 7 (categories 2 to 6), on the first day of the fifth month after publication.","evidenceIds":["e5","e6","e7","e8"]},{"text":"With publication on 21 May 1999, Justel records the entry into force as 1 July 1999; by the same count arts. 3 to 7 would start on 1 October 1999, a date the copies do not state.","evidenceIds":["e9"]},{"text":"Repeal for the Walloon Region: art. 72 of the Walloon government decree of 16 December 2020 repeals the decree and art. 73 puts that decree into force on 1 March 2021; by way of transition (art. 73, second paragraph), for authorisations under Road Code art. 78.1.1 or art. 10, § 2, of the decree of 19 December 2007 issued before that date, the signalling of works other than category 1 works may still be placed under the ministerial decree of 7 May 1999.","evidenceIds":["e11","e12","e17"]},{"text":"The Flemish traffic regulation (art. 61, in force on 1 June 2027 under art. 62) and the Brussels code of the public road (art. 25, in force on 1 June 2027 under art. 26) repeal the royal decree of 1 December 1975; neither article names the ministerial decree of 7 May 1999.","evidenceIds":["e13","e14","e15","e16"]}],"limitations":["Source: Official Gazette of 21 May 1999 (gazette-1999-05-21-works-signalling-annexes, archived PDF of the whole issue). The Poppler layout extraction prints the French and Dutch columns side by side on one line, so each quotation is a fragment of one column; both language versions are authentic. This is the wording as first published, not a consolidated text.","The Justel consolidation of the ministerial decree of 7 May 1999 (road-works-signalling-ministerial-decree-1999, text updated to 11 February 2021) shows the same wording with no later amendment, entry into force on 1 July 1999 and a repeal for the Walloon Region from 1 March 2021 (Walloon government decree of 16 December 2020, art. 72). Per the regulatory register, art. 55 of the Flemish traffic regulation of 19 July 2024 takes the place of art. 78 of the 1975 Road Code from 1 June 2027 and whether this ministerial decree survives in Flanders is unknown; no Brussels replacement is saved. Force in each region on 9 December 2026 was not verified.","Second reading, 10 December 2026, against the saved texts: the Walloon government decree of 16 December 2020 (walloon-worksite-signalling-decree-2020, arts. 72 and 73) repeals this decree for the Walloon Region from 1 March 2021. The Flemish traffic regulation of 19 July 2024 (arts. 61 and 62) and the Brussels decree of 29 August 2024 on the Brussels code of the public road (arts. 25 and 26) repeal only the royal decree of 1 December 1975, from 1 June 2027, and do not name this decree; the saved Road Code (road-code-1975) still holds art. 78 for Flanders and Brussels. No saved text repeals this decree for Flanders or Brussels, but the Justel copy stops at 11 February 2021, so a later repeal cannot be excluded from the saved texts, and what becomes of the decree on 1 June 2027 is not stated in them.","Annexes 1 to 4 (additional panels, beacons, signalling devices and the barrier) are drawings that the text extraction does not capture; the types they define (for example type I or II of annex 2) must be read in the original images.","The archived PDF is a whole Gazette issue that also holds individual appointments and company notices with personal data (an earlier copy pinned in the risk register); nothing from those pages is used here.","Passage p-c9a0b0afb2cccae62f3dca47 (art. 11) lies outside the assigned packages and is cited as context. The transitional rule concerns authorisations issued before mid-1999 and has no practical effect today; recorded as history.","LR5 improvement 2026-12-24: the Walloon repeal claim now carries the transitional rule of art. 73, second paragraph, of the Walloon government decree of 16 December 2020 (claude-w25-rev-a f1, claude-w25-rev-b f1).","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### gazette-1999-05-21-works-signalling-annexes p-b5f38303d781b1e33c4870de (context by lk-645ec2d9-fde0-45a9-9c5f-f007107a0af3, lk-92465e10-7f67-4a21-9c61-989dcf7b0c4b)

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

### gazette-1999-05-21-works-signalling-annexes p-799b0716c296a5594799a738 (cited by lk-645ec2d9-fde0-45a9-9c5f-f007107a0af3, lk-92465e10-7f67-4a21-9c61-989dcf7b0c4b)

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

### gazette-1999-05-21-works-signalling-annexes p-6de9f5236a44d627fa66a190 (cited by lk-645ec2d9-fde0-45a9-9c5f-f007107a0af3, lk-92465e10-7f67-4a21-9c61-989dcf7b0c4b)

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

### gazette-1999-05-21-works-signalling-annexes p-83a9a8b91f280c6dce20e0ca (cited by lk-645ec2d9-fde0-45a9-9c5f-f007107a0af3, lk-92465e10-7f67-4a21-9c61-989dcf7b0c4b)

```text
Un signal D1 dont la flèche est inclinée à environ 45° vers le sol est Een verkeersbord D1 waarvan de pijl onder een hoek van ongeveer
placé au-dessus de la barrière; son bord inférieur se trouve au moins à 45° naar beneden gericht is, wordt geplaatst boven het hek; de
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
C1 dont le bord inférieur se trouve au moins à 1,50 m du sol. Un feu midden een verkeersbord C1 aangebracht, waarvan de onderrand zich
jaune-orange clignotant est placé au-dessus de ce signal. op ten minste 1,50 m boven de grond bevindt. Een oranjegeel
```

### gazette-1999-05-21-works-signalling-annexes p-0c39dca13f7374ce97830588 (cited by lk-645ec2d9-fde0-45a9-9c5f-f007107a0af3, lk-92465e10-7f67-4a21-9c61-989dcf7b0c4b)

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

### gazette-1999-05-21-works-signalling-annexes p-2fb153a2790d0335b2c51943 (cited by lk-645ec2d9-fde0-45a9-9c5f-f007107a0af3, lk-92465e10-7f67-4a21-9c61-989dcf7b0c4b)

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

### gazette-1999-05-21-works-signalling-annexes p-0641c17db5982d14f57acc9b (cited by lk-8ad904c6-a2db-4486-bce6-1b96cabdb844, lk-8d2cff6c-b322-4317-a016-32592ce4700f, lk-d22dd017-de8a-4e51-ab53-33ee3842a95f, lk-f684bb25-24b0-442d-81e4-9f1528aacaf9)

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

### gazette-1999-05-21-works-signalling-annexes p-70e757faf10642c9b880ccfb (cited by lk-8ad904c6-a2db-4486-bce6-1b96cabdb844, lk-8d2cff6c-b322-4317-a016-32592ce4700f, lk-d22dd017-de8a-4e51-ab53-33ee3842a95f)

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

### gazette-1999-05-21-works-signalling-annexes p-74e9eca71d87a283a22c3ade (context by lk-8ad904c6-a2db-4486-bce6-1b96cabdb844, lk-8d2cff6c-b322-4317-a016-32592ce4700f, lk-d22dd017-de8a-4e51-ab53-33ee3842a95f)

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

### gazette-1999-05-21-works-signalling-annexes p-8f01a8b093aaf17488b7d8b8 (cited by lk-8ad904c6-a2db-4486-bce6-1b96cabdb844, lk-8d2cff6c-b322-4317-a016-32592ce4700f, lk-d22dd017-de8a-4e51-ab53-33ee3842a95f, lk-f684bb25-24b0-442d-81e4-9f1528aacaf9)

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

### gazette-1999-05-21-works-signalling-annexes p-95eacb4181f3c5b0b762b9b6 (cited by lk-8ad904c6-a2db-4486-bce6-1b96cabdb844, lk-8d2cff6c-b322-4317-a016-32592ce4700f, lk-d22dd017-de8a-4e51-ab53-33ee3842a95f, lk-f684bb25-24b0-442d-81e4-9f1528aacaf9)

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

### gazette-1999-05-21-works-signalling-annexes p-1ce1bf5a282d87e020e7b698 (context by lk-8ad904c6-a2db-4486-bce6-1b96cabdb844, lk-8d2cff6c-b322-4317-a016-32592ce4700f, lk-d22dd017-de8a-4e51-ab53-33ee3842a95f, lk-f684bb25-24b0-442d-81e4-9f1528aacaf9)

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

### road-works-signalling-ministerial-decree-1999 p-014272819fa285710ce01f69 (context by lk-8ad904c6-a2db-4486-bce6-1b96cabdb844, lk-8d2cff6c-b322-4317-a016-32592ce4700f, lk-d22dd017-de8a-4e51-ab53-33ee3842a95f, lk-f684bb25-24b0-442d-81e4-9f1528aacaf9)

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

### road-works-signalling-ministerial-decree-1999 p-63e386793d173c824a48ba9a (cited by lk-8ad904c6-a2db-4486-bce6-1b96cabdb844, lk-8d2cff6c-b322-4317-a016-32592ce4700f, lk-d22dd017-de8a-4e51-ab53-33ee3842a95f, lk-f684bb25-24b0-442d-81e4-9f1528aacaf9)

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

### road-works-signalling-ministerial-decree-1999 p-892c0176aadac9ec6fd7e0b9 (context by lk-8ad904c6-a2db-4486-bce6-1b96cabdb844, lk-8d2cff6c-b322-4317-a016-32592ce4700f, lk-d22dd017-de8a-4e51-ab53-33ee3842a95f, lk-f684bb25-24b0-442d-81e4-9f1528aacaf9)

```text
Inhoudstafel
HOOFDSTUK I. - Signaleren van werken.
```

### gazette-1999-05-21-works-signalling-annexes p-54296e676f09d4a8ced7b778 (cited by lk-8ad904c6-a2db-4486-bce6-1b96cabdb844, lk-8d2cff6c-b322-4317-a016-32592ce4700f, lk-d22dd017-de8a-4e51-ab53-33ee3842a95f, lk-f684bb25-24b0-442d-81e4-9f1528aacaf9)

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

### road-code-1975 p-b3f415516615927788474732 (context by lk-8ad904c6-a2db-4486-bce6-1b96cabdb844, lk-8d2cff6c-b322-4317-a016-32592ce4700f, lk-d22dd017-de8a-4e51-ab53-33ee3842a95f)

```text
77.8. <Ingevoegd bij KB 1997-07-16/32, art. 14, 2°; Inwerkingtreding : 01-10-1997> Een dambordmarkering die bestaat uit witte vierkanten, mag op de grond worden aangebracht.
[3 Zij bakent af:
- de bijzonder overrijdbare bedding voorbehouden aan voertuigen van geregelde diensten voor gemeenschappelijk vervoer,
- de plaats die deze beddingen met elkaar verbindt of het begin of einde aankondigt van die bedding,
- een overweg.]3
Stilstaan en parkeren op deze markering is verboden.
----------
(1)<W 2022-05-15/07, art. 12, 099; Inwerkingtreding : 01-07-2022>
(2)<KB 2022-07-30/21, art. 26, 100; Inwerkingtreding : 01-10-2022>
(3)<KB 2022-07-30/21, art. 27, 100; Inwerkingtreding : 01-10-2022>
HOOFDSTUK IV. - ALLERHANDE BEPALINGEN.
```

### road-code-1975 p-2b1dedac0bcd49515cca219d (cited by lk-8ad904c6-a2db-4486-bce6-1b96cabdb844, lk-8d2cff6c-b322-4317-a016-32592ce4700f, lk-d22dd017-de8a-4e51-ab53-33ee3842a95f)

```text
Art. 78. SIGNALEREN VAN WERKEN EN VERKEERSBELEMMERINGEN.
78.1.1. Het signaleren van de op de openbare weg aangebrachte werken valt ten laste van diegene die de werken uitvoert.
Wanneer verkeersborden betreffende de voorrang, verbodsborden, gebodsborden, verkeersborden betreffende het stilstaan en parkeren of voorlopige markeringen die de rijstroken aanduiden moeten worden aangewend, mag deze signalisatie slechts worden aangebracht op voorwaarde dat daartoe toelating is gegeven :
- door de Minister tot wiens bevoegdheid het beheer van de autosnelwegen behoort of door zijn gemachtigde, zo het een autosnelweg betreft;
- door de burgemeester of zijn gemachtigde zo het een andere openbare weg betreft.
De toelating bepaalt in elk geval de verkeerstekens die zullen gebruikt worden.
78.1.2. De verkeerstekens moeten weggenomen worden door diegene die de werken uitvoert zodra deze beëindigd zijn.
78.2. De verkeersbelemmeringen moeten worden gesignaleerd :
- hetzij door de overheid die het beheer van de openbare weg heeft, wanneer het een belemmering betreft die niet te wijten is aan de daad van een derde;
- hetzij door hem die de belemmering in het leven geroepen heeft.
Ingeval deze laatste in gebreke blijft, neemt de overheid die het beheer van de openbare weg heeft, deze verplichting op zich; de kosten die hieruit voortvloeien kunnen door die overheid teruggevorderd worden van de in gebreke gebleven persoon.
Art. 78_WAALS_GEWEST.
<Opgeheven bij DWG 2018-07-17/04, art. 89, 079; Inwerkingtreding : 01-01-2019>
```

### road-code-1975 p-51edaa91f897d024451bb8b5 (context by lk-8ad904c6-a2db-4486-bce6-1b96cabdb844, lk-8d2cff6c-b322-4317-a016-32592ce4700f, lk-d22dd017-de8a-4e51-ab53-33ee3842a95f)

```text
Art. 79. AFBAKENING VAN DE OPENBARE WEG.
De randen van de openbare weg of van de rijbaan mogen gesignaleerd worden door reflectoren.
Deze reflectoren moeten zodanig aangebracht zijn dat de weggebruikers aan hun rechterzijde slechts de rode of oranje en aan hun linkerzijde slechts de witte reflectoren zien.
```

### gazette-1999-05-21-works-signalling-annexes p-fe7f43632671ad69e38165a7 (cited by lk-92465e10-7f67-4a21-9c61-989dcf7b0c4b)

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

### gazette-1999-05-21-works-signalling-annexes p-7cbed7efae4cd2649f609b53 (cited by lk-92465e10-7f67-4a21-9c61-989dcf7b0c4b)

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

### gazette-1999-05-21-works-signalling-annexes p-5fb78e4aabd41adbba7c7986 (context by lk-92465e10-7f67-4a21-9c61-989dcf7b0c4b)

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

### gazette-1999-05-21-works-signalling-annexes p-2d82e6bc6c0281869adb73c7 (context by lk-94099822-b5fb-4d1f-b7ff-c38e33ac50ca)

```text
responsable de la signalisation et son numéro de téléphone. de verantwoordelijke voor de signalisatie en diens telefoonnummer.
La hauteur des lettres et des chiffres apposés sur ce panneau est d’au De letters en cijfers op dit bord hebben een hoogte van ten minste
moins 0,06 m. 0,06 m.
```

### gazette-1999-05-21-works-signalling-annexes p-6ae3b66b74e5c5141ee5f802 (cited by lk-94099822-b5fb-4d1f-b7ff-c38e33ac50ca)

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

### gazette-1999-05-21-works-signalling-annexes p-358d5d5aeee477c8ed7d255b (cited by lk-94099822-b5fb-4d1f-b7ff-c38e33ac50ca)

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

### gazette-1999-05-21-works-signalling-annexes p-3c2e457e9d1161d6c5ca4977 (cited by lk-94099822-b5fb-4d1f-b7ff-c38e33ac50ca)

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

### gazette-1999-05-21-works-signalling-annexes p-33665e62bddd6c5a99a1280e (cited by lk-94099822-b5fb-4d1f-b7ff-c38e33ac50ca)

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

### gazette-1999-05-21-works-signalling-annexes p-b5181ad4f03523b5b29a6329 (cited by lk-94099822-b5fb-4d1f-b7ff-c38e33ac50ca)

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

### gazette-1999-05-21-works-signalling-annexes p-abafdf72cefc4c0239451b28 (context by lk-94099822-b5fb-4d1f-b7ff-c38e33ac50ca)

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

### gazette-1999-05-21-works-signalling-annexes p-fe92a0dae3019b6b5e8f0765 (context by lk-cb40d343-1559-4359-9d51-a88bb8cf3523)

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

### gazette-1999-05-21-works-signalling-annexes p-c545f8a5c2e7f2eaa0c373cb (cited by lk-cb40d343-1559-4359-9d51-a88bb8cf3523)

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

### gazette-1999-05-21-works-signalling-annexes p-c81efdf71928faffcbc33b91 (cited by lk-cb40d343-1559-4359-9d51-a88bb8cf3523)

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

### gazette-1999-05-21-works-signalling-annexes p-be33f0ce8664a4fe4ceca007 (cited by lk-cb40d343-1559-4359-9d51-a88bb8cf3523, lk-ed05f988-6610-4600-a177-0b3589728e80)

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

### gazette-1999-05-21-works-signalling-annexes p-2b5d804f324a3533c929530e (cited by lk-cb40d343-1559-4359-9d51-a88bb8cf3523, lk-ed05f988-6610-4600-a177-0b3589728e80)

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

### gazette-1999-05-21-works-signalling-annexes p-2e0535d7bea36be3f5554f05 (cited by lk-ed05f988-6610-4600-a177-0b3589728e80)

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

### gazette-1999-05-21-works-signalling-annexes p-21b74f3016156e42ccc442db (context by lk-ed05f988-6610-4600-a177-0b3589728e80)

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

### gazette-1999-05-21-works-signalling-annexes p-a5af106413a10011a784f2ca (context by lk-f2c2d730-422b-4198-b29c-6b09e32a826c)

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

### gazette-1999-05-21-works-signalling-annexes p-2370dc931f62dac1d304ba39 (cited by lk-f2c2d730-422b-4198-b29c-6b09e32a826c)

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

### gazette-1999-05-21-works-signalling-annexes p-110b1d121225e73ac5693b8f (cited by lk-f2c2d730-422b-4198-b29c-6b09e32a826c)

```text
distance d’environ 200 m; mogelijk is duidelijk te zien tot op een afstand van ongeveer 200 m;
- à la 6ème catégorie, les chantiers mobiles qui gênent momentané- - tot de 6e categorie, de mobiele werken die vanwege hun relatief lage
ment la circulation à cause de leur vitesse de déplacement faible ou verplaatsingssnelheid of vanwege hun veelvuldig stilstaan voor het
d’arrêts fréquents, dus à l’exécution de travaux. uitvoeren van werken slechts kortstondig het verkeer hinderen.
17810 MONITEUR BELGE — 21.05.1999 — BELGISCH STAATSBLAD
```

### gazette-1999-05-21-works-signalling-annexes p-1890f7854f91c6503fef282d (cited by lk-f2c2d730-422b-4198-b29c-6b09e32a826c)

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

### gazette-1999-05-21-works-signalling-annexes p-de5c16a312d907ecb21857f5 (context by lk-f2c2d730-422b-4198-b29c-6b09e32a826c)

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

### gazette-1999-05-21-works-signalling-annexes p-287071603d125224bb44fc8b (context by lk-f2c2d730-422b-4198-b29c-6b09e32a826c)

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

### gazette-1999-05-21-works-signalling-annexes p-25112819795af3ee67e15fb5 (cited by lk-f2c2d730-422b-4198-b29c-6b09e32a826c)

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

### gazette-1999-05-21-works-signalling-annexes p-fee49b85d050e6f92a2c3c96 (context by lk-f2c2d730-422b-4198-b29c-6b09e32a826c)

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

### gazette-1999-05-21-works-signalling-annexes p-e439fe66e9b0c0a79eeda02c (context by lk-f684bb25-24b0-442d-81e4-9f1528aacaf9)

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

### gazette-1999-05-21-works-signalling-annexes p-c9a0b0afb2cccae62f3dca47 (cited by lk-f684bb25-24b0-442d-81e4-9f1528aacaf9)

```text
Art. 11. L’arrêté ministériel du 25 mars 1977 relatif à la signalisation Art. 11. Het ministerieel besluit van 25 maart 1977 betreffende het
des chantiers et des obstacles sur la voie publique est abrogé. signaleren van werken en verkeersbelemmeringen op de openbare weg
wordt opgeheven.
CHAPITRE IV. — Disposition transitoire HOOFDSTUK IV. — Overgangsbepaling
```

### gazette-1999-05-21-works-signalling-annexes p-34ea0f2769bf9db3863bb059 (context by lk-f684bb25-24b0-442d-81e4-9f1528aacaf9)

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

### walloon-worksite-signalling-decree-2020 p-2b557b142f8cfaa1ada797d5 (context by lk-f684bb25-24b0-442d-81e4-9f1528aacaf9)

```text
Artikel 45 is van toepassing wanneer de container zo geplaatst is dat de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen genoodzaakt zijn de rijbaan te volgen.
Een opschrift of een bord waarop in het geel, op een zwarte achtergrond, de naam staat van de verantwoordelijke voor de signalisatie en diens telefoonnummer, wordt aangebracht op één van de zijkanten van de container.
De bepalingen van de leden 1 tot 3 zijn niet van toepassing op de containers die op een parking geplaatst zijn die niet aan de rijbaan grenst en op de plaatsen waar ze het verkeer noch van de bestuurders noch van de voetgangers hinderen.
Als het niet meer mogelijk is om tot een afstand van ca. 200 m duidelijk te zien, worden containers en verkeersbelemmeringen met lampen aangegeven.
----------
(1)<BWG 2024-06-06/35, art. 31, 002; Inwerkingtreding : 28-11-2024>
HOOFDSTUK XX. - Slotbepalingen
```

### walloon-worksite-signalling-decree-2020 p-f70259084ced33af36e87607 (cited by lk-f684bb25-24b0-442d-81e4-9f1528aacaf9)

```text
Art. 72. Het ministerieel besluit van 7 mei 1999 betreffende het signaleren van werken en verkeersbelemmeringen op de openbare weg wordt opgeheven.
```

### walloon-worksite-signalling-decree-2020 p-70e9d5bce4b787b270be14a3 (cited by lk-f684bb25-24b0-442d-81e4-9f1528aacaf9)

```text
Art. 73. Dit besluit treedt in werking op 1 maart 2021.
Bij wijze van overgangsmaatregel kunnen voor de toelatingen die overeenkomstig artikel 78.1.1. van de Wegcode of artikel 10, § 2, van het decreet van 19 december 2007 zijn afgeleverd vóór de inwerkingtreding van dit besluit, de signalisatie van werken, met uitzondering van werken van 1e categorie, worden geplaatst overeenkomstig het ministerieel besluit van 7 mei 1999 betreffende het signaleren van werken en verkeersbelemmeringen op de openbare weg.
```

### walloon-worksite-signalling-decree-2020 p-dd0a394e64a459594b089656 (context by lk-f684bb25-24b0-442d-81e4-9f1528aacaf9)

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

### flemish-traffic-regulation-government-decree-2024-07-19 p-50ca62741d7cd66cc20924e6 (context by lk-f684bb25-24b0-442d-81e4-9f1528aacaf9)

```text
Art. 60. Het is verboden:
1° de grenswaarden voor het geluidsniveau te overschrijden die zijn vastgesteld in het koninklijk besluit van 15 maart 1968 of het koninklijk besluit van 10 oktober 1974;
2° luchtbezoedelende gassen te verspreiden die de grenswaarden overschrijden die vastgesteld zijn door het koninklijk besluit van 15 maart 1968.
HOOFDSTUK 9. - Slotbepalingen
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-b5f39022c3539bebdd0f242a (cited by lk-f684bb25-24b0-442d-81e4-9f1528aacaf9)

```text
Art. 61. Het koninklijk besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg wordt opgeheven.
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-da66ec27b48244ef0bde6917 (cited by lk-f684bb25-24b0-442d-81e4-9f1528aacaf9)

```text
Art. 62.Dit besluit treedt in werking op [1 1 juni 2027]1.
----------
(1)<BVR 2026-06-26/11, art. 1, 002; Inwerkingtreding : 20-07-2026>
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-5266f9d7f33372debb099edc (context by lk-f684bb25-24b0-442d-81e4-9f1528aacaf9)

```text
Art. 63. De Vlaamse minister, bevoegd voor het gemeenschappelijk vervoer, de Vlaamse minister, bevoegd voor het algemeen mobiliteitsbeleid, en de Vlaamse minister bevoegd voor weggebonden mobiliteit en transport, zijn, ieder wat hem of haar betreft, belast met de uitvoering van dit besluit.
```

### brussels-public-road-code-2024 p-e2dc7a2077e5e43de5862971 (context by lk-f684bb25-24b0-442d-81e4-9f1528aacaf9)

```text
Art. 24. Artikel 3 van het koninklijk besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg wordt aangevuld met een punt 15°, luidend als volgt :
"de havenkapiteins en adjunct-havenkapiteins en de haveninspecteurs, als bedoeld in de wet van 5 mei 1936 tot vaststelling van het statuut der havenkapiteins, evenals de leidend ambtenaar, de adjunct-leidend ambtenaar of de ambtenaar van niveau A die daartoe is aangesteld door de raad van bestuur van de publiekrechtelijke Gewestelijke Vennootschap van de Haven van Brussel als bedoeld in de ordonnantie van de Brusselse Hoofdstedelijke Regering van 3 december 1992 betreffende de exploitatie en de ontwikkeling van het kanaal, de haven, de voorhaven, en de aanhorigheden ervan in het Brusselse Hoofdstedelijk Gewest, en dit in het exclusieve kader van de controles die worden verricht op de openbare weg van het havendomein, als afgebakend door de bijlagen 2 en 3 bedoeld in artikel 1, tweede lid, van het besluit van de Brusselse Hoofdstedelijke Executieve van 27 mei 1993 houdende bepaling van het bestek waaraan de Haven van Brussel is onderworpen."
```

### brussels-public-road-code-2024 p-f368821688ec54215b77d170 (cited by lk-f684bb25-24b0-442d-81e4-9f1528aacaf9)

```text
Art. 25. Het koninklijk besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en het gebruik van de openbare weg, wordt opgeheven.
```

### brussels-public-road-code-2024 p-c6188d3a919beb78120e861f (cited by lk-f684bb25-24b0-442d-81e4-9f1528aacaf9)

```text
Art. 26.Dit besluit treedt in werking op [1 1 juni 2027]1, met uitzondering van artikel 24, dat in werking treedt op de tiende dag na de bekendmaking van dit besluit in het Belgisch Staatsblad.
----------
(1)<BESL 2026-06-18/06, art. 11, 002; Inwerkingtreding : 09-07-2026>
```

### brussels-public-road-code-2024 p-7f28c5d71766005926f25b9c (context by lk-f684bb25-24b0-442d-81e4-9f1528aacaf9)

```text
Art. 27. De minister bevoegd voor Verkeersveiligheid en Vervoer over de Weg wordt belast met de uitvoering van dit besluit.
```

