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
  "seconds": 15.0,
  "detail": "run by the remote factory executor at e0fbe20c6f9116636bcf0e44a170d42f12b1d7ae"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 9.0,
  "detail": "run by the remote factory executor at e0fbe20c6f9116636bcf0e44a170d42f12b1d7ae"
 }
]
```

## lk-645ec2d9-fde0-45a9-9c5f-f007107a0af3

- inputSha256: `7bd1ecfabafec1af2528558900316fbdfb2ec70b34f20ac5fd0748c3ed22eabf`
- dependencyDigests: `{}`
- passages: gazette-1999-05-21-works-signalling-annexes/p-b5f38303d781b1e33c4870de (context), gazette-1999-05-21-works-signalling-annexes/p-799b0716c296a5594799a738 (cited), gazette-1999-05-21-works-signalling-annexes/p-6de9f5236a44d627fa66a190 (cited), gazette-1999-05-21-works-signalling-annexes/p-83a9a8b91f280c6dce20e0ca (cited), gazette-1999-05-21-works-signalling-annexes/p-0c39dca13f7374ce97830588 (cited), gazette-1999-05-21-works-signalling-annexes/p-2fb153a2790d0335b2c51943 (context), gazette-1999-05-21-works-signalling-annexes/p-8f01a8b093aaf17488b7d8b8 (context), gazette-1999-05-21-works-signalling-annexes/p-95eacb4181f3c5b0b762b9b6 (cited), gazette-1999-05-21-works-signalling-annexes/p-1ce1bf5a282d87e020e7b698 (context), road-works-signalling-ministerial-decree-1999/p-014272819fa285710ce01f69 (context), road-works-signalling-ministerial-decree-1999/p-63e386793d173c824a48ba9a (cited), road-works-signalling-ministerial-decree-1999/p-892c0176aadac9ec6fd7e0b9 (context), walloon-worksite-signalling-decree-2020/p-f70259084ced33af36e87607 (cited), walloon-worksite-signalling-decree-2020/p-70e9d5bce4b787b270be14a3 (cited), walloon-worksite-signalling-decree-2020/p-dd0a394e64a459594b089656 (context), walloon-worksite-signalling-decree-2020/p-2b557b142f8cfaa1ada797d5 (context), road-works-signalling-ministerial-decree-1999/p-453252e6a5562c611f3f53e4 (context), road-works-signalling-ministerial-decree-1999/p-a5189d61b69a91c56a96fb0a (cited), road-works-signalling-ministerial-decree-1999/p-d0d4966b031a62883b1dc4cb (context)

```json
{"schemaVersion":"1.2.0","id":"lk-645ec2d9-fde0-45a9-9c5f-f007107a0af3","kind":"obligation","title":"Ministerial decree of 7 May 1999 on signalling works, art. 3.1 (category 2 works that strongly hinder traffic, roads above 50 up to 90 km/h; Gazette 21 May 1999; repealed for the Walloon Region from 1 March 2021): A31 with additional panel at 400 m and an A31 or more suitable danger sign at 150 m with a 50 km/h C43 announced at 200 m; where lanes are reduced or shifted an F79-F85 sign 500 m before the A31 and guidance beacons at most 10 m apart; an annex 4 barrier with a D1 sign whose lower edge is at least 1.50 m above the ground and an amber flashing light above it, and at least three amber flashing lights at most 1 m apart; cones by day where the barrier leaves access open; C1 or C3 signs where traffic is restricted to one direction or forbidden; lit lateral beacons at most 30 m apart; F47 about 25 m beyond the end","jurisdiction":"BE","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-799b0716c296a5594799a738","quote":"Art. 3. Chantiers de 2ème catégorie."},{"id":"e2","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-799b0716c296a5594799a738","quote":"3.1. Chantiers gênant fortement la circulation."},{"id":"e3","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-799b0716c296a5594799a738","quote":"telle qu’au moins une bande ou la largeur d’une bande de circulation"},{"id":"e4","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-799b0716c296a5594799a738","quote":"rées à partir du dispositif placé à l’endroit où commence le chantier;"},{"id":"e5","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-799b0716c296a5594799a738","quote":"b) Le signal A31 est placé à 400 m et complété par un panneau"},{"id":"e6","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-799b0716c296a5594799a738","quote":"c) Le signal A31 ou un signal de danger plus approprié est placé à"},{"id":"e7","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-799b0716c296a5594799a738","quote":"d) Un signal C43 limitant la vitesse à 50 km/h est placé au-dessous du"},{"id":"e8","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-799b0716c296a5594799a738","quote":"signal de danger à moins que la disposition des lieux n’impose déjà"},{"id":"e9","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-799b0716c296a5594799a738","quote":"Ce signal C43 limitant la vitesse à 50 km/h est annoncé à 200 m par"},{"id":"e10","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-799b0716c296a5594799a738","quote":"e) Le dispositif du type I de l’annexe 3 au présent arrêté peut être"},{"id":"e11","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-6de9f5236a44d627fa66a190","quote":"f) Lorsque le nombre de bandes de circulation diminue ou lorsque les"},{"id":"e12","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-6de9f5236a44d627fa66a190","quote":"les signaux B19 et B21 ou par des signaux lumineux de circulation."},{"id":"e13","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-6de9f5236a44d627fa66a190","quote":"Ce signal est placé à 500 m avant le signal A31 prévu au b)."},{"id":"e14","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-6de9f5236a44d627fa66a190","quote":"Dans ce cas, un guidage est réalisé à 50 m à partir de l’endroit où"},{"id":"e15","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-6de9f5236a44d627fa66a190","quote":"Les balises sont espacées de 10 m au maximum."},{"id":"e16","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-6de9f5236a44d627fa66a190","quote":"Alternativement, au moins une balise sur deux est pourvue d’un"},{"id":"e17","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-6de9f5236a44d627fa66a190","quote":"a) Un dispositif de l’annexe 4 au présent arrêté est placé au début du"},{"id":"e18","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-83a9a8b91f280c6dce20e0ca","quote":"Un signal D1 dont la flèche est inclinée à environ 45° vers le sol est"},{"id":"e19","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-83a9a8b91f280c6dce20e0ca","quote":"placé au-dessus de la barrière; son bord inférieur se trouve au moins à"},{"id":"e20","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-83a9a8b91f280c6dce20e0ca","quote":"sont fixés à une distance maximale d’un mètre l’un de l’autre. Le"},{"id":"e21","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-83a9a8b91f280c6dce20e0ca","quote":"nombre de feux ne peut être inférieur à trois."},{"id":"e22","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-83a9a8b91f280c6dce20e0ca","quote":"soustraite à la circulation, des cônes de trafic sont placés pendant le jour"},{"id":"e23","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-83a9a8b91f280c6dce20e0ca","quote":"c) Si la circulation n’est autorisée que dans un seul sens sur la partie"},{"id":"e24","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-83a9a8b91f280c6dce20e0ca","quote":"C1 dont le bord inférieur se trouve au moins à 1,50 m du sol. Un feu"},{"id":"e25","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-0c39dca13f7374ce97830588","quote":"d) Si l’emplacement du chantier est tel que la circulation est interdite"},{"id":"e26","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-0c39dca13f7374ce97830588","quote":"extrémités du chantier sera surmontée en son milieu par un signal C3"},{"id":"e27","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-0c39dca13f7374ce97830588","quote":"e) Le dispositif visé au a) peut être remplacé ou complété par le"},{"id":"e28","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-0c39dca13f7374ce97830588","quote":"Ces dispositifs de balisage sont espacés au maximum de 30 m; ils"},{"id":"e29","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-0c39dca13f7374ce97830588","quote":"sont pourvus d’un éclairage réalisé au moyen de lampes de couleur"},{"id":"e30","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-0c39dca13f7374ce97830588","quote":"a) Le signal F47 et les signaux de fin d’interdiction sont placés à 25 m"},{"id":"e31","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-83a9a8b91f280c6dce20e0ca","quote":"1,50 m du sol. Un feu jaune-orange clignotant est placé au-dessus de ce"},{"id":"e32","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-83a9a8b91f280c6dce20e0ca","quote":"boven de grond. Een oranjegeel knipperlicht wordt boven dit verkeers-"},{"id":"e33","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-95eacb4181f3c5b0b762b9b6","quote":"des articles 3 à 7 compris, qui entrent en vigueur le premier jour du"},{"id":"e34","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-95eacb4181f3c5b0b762b9b6","quote":"cinquième mois qui suit sa publication au Moniteur belge."},{"id":"e35","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-63e386793d173c824a48ba9a","quote":"opgeheven voor het Waalse Gewest bij BWG 2020-12-16/26, art. 72, 002; Inwerkingtreding : 01-03-2021"},{"id":"e36","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-70e9d5bce4b787b270be14a3","quote":"Art. 73. Dit besluit treedt in werking op 1 maart 2021."},{"id":"e37","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-f70259084ced33af36e87607","quote":"Het ministerieel besluit van 7 mei 1999 betreffende het signaleren van werken en verkeersbelemmeringen op de openbare weg wordt opgeheven."},{"id":"e38","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-a5189d61b69a91c56a96fb0a","quote":"Art. 13. Dit besluit treedt in werking de eerste dag van de tweede maand na die waarin het is bekendgemaakt in het Belgisch Staatsblad, met uitzondering van de artikelen 3 tot en met 7, die in werking treden de eerste dag van de vijfde maand na die waarin zij zijn bekendgemaakt in het Belgisch Staatsblad."}],"actor":{"text":"Whoever signals category 2 works (roads above 50 km/h and at most 90 km/h) that strongly hinder traffic.","evidenceIds":["e1","e2"]},"action":{"text":"Place the advance, start, lateral and end signalling of art. 3.1.","evidenceIds":["e5","e17","e28","e30"]},"conditions":[{"text":"Strongly hindering works take, at any point, at least one traffic lane or the width of one lane from traffic on the carriageway.","evidenceIds":["e2","e3"]},{"text":"Where the number of lanes falls or lanes are shifted, an F79-F85 sign is placed 500 m before the A31 and guidance with type I annex 2 beacons is laid out from 50 m before the start of the works, unless a single lane remains for both directions and traffic is regulated by B19 and B21 signs or traffic lights (art. 3.1.1 f).","evidenceIds":["e11","e12","e13","e14"]},{"text":"Where the barrier does not wholly prevent access to the carriageway or its closed part, traffic cones are placed by day in line with the barrier (art. 3.1.2 b).","evidenceIds":["e22"]},{"text":"Where traffic may use the remaining part of the carriageway in one direction only, the barrier at the opposite end carries in its middle a C1 sign with its lower edge at least 1.50 m above the ground and an amber flashing light above it (art. 3.1.2 c).","evidenceIds":["e23","e24"]},{"text":"Where traffic is forbidden in both directions, the barrier at each end carries in its middle a C3 sign, possibly with an additional panel, with an amber flashing light above it (art. 3.1.2 d).","evidenceIds":["e25","e26"]},{"text":"The type I device of annex 3 may be placed, the A31 or danger signs and the C43 then being incorporated in it (art. 3.1.1 e); the annex 4 barrier may be replaced or completed by the type II device of annex 3 (art. 3.1.2 e).","evidenceIds":["e10","e27"]}],"exceptions":[{"text":"The 50 km/h C43 is not placed below the danger sign where the layout of the place already imposes a lower speed before it.","evidenceIds":["e7","e8"]}],"timing":[{"text":"Art. 3 is among arts. 3 to 7, which art. 13 puts into force on the first day of the fifth month after publication in the Gazette (21 May 1999), not on the date of the rest of the decree; the copies do not state the resulting date (see lk-f684bb25-24b0-442d-81e4-9f1528aacaf9).","evidenceIds":["e33","e34"]},{"text":"The Justel consolidation notes its repeal for the Walloon Region from 1 March 2021.","evidenceIds":["e35"]}],"quantities":[{"text":"A31 with a type I annex 1 additional panel at 400 m; A31 or a more suitable danger sign at 150 m; 50 km/h C43 below the danger sign, announced at 200 m by an identical sign with an additional panel; distances measured from the device at the start of the works.","evidenceIds":["e4","e5","e6","e7","e9"]},{"text":"Where lanes are reduced or shifted: F79-F85 500 m before the A31; guidance from 50 m before the works; beacons at most 10 m apart, alternately at least one beacon in two lit with white or yellowish lamps.","evidenceIds":["e13","e14","e15","e16"]},{"text":"Start barrier: D1 sign with its arrow at about 45° and its lower edge at least 1.50 m above the ground, with an amber flashing light above it; amber flashing lights at most 1 m apart over the barrier’s whole width, at least three.","evidenceIds":["e18","e19","e31","e32","e20","e21"]},{"text":"Lateral type II annex 2 beacons at most 30 m apart, lit with white or yellowish lamps; F47 and end-of-prohibition signs about 25 m beyond the end of the works or after the last beacon.","evidenceIds":["e28","e29","e30"]}],"limitations":["Source: Official Gazette of 21 May 1999 (gazette-1999-05-21-works-signalling-annexes, archived PDF of the whole issue). The Poppler layout extraction prints the French and Dutch columns side by side on one line, so each quotation is a fragment of one column; both language versions are authentic. This is the wording as first published, not a consolidated text.","The Justel consolidation of the ministerial decree of 7 May 1999 (road-works-signalling-ministerial-decree-1999, text updated to 11 February 2021) shows the same wording with no later amendment, entry into force on 1 July 1999 and a repeal for the Walloon Region from 1 March 2021 (Walloon government decree of 16 December 2020, art. 72). Per the regulatory register, art. 55 of the Flemish traffic regulation of 19 July 2024 takes the place of art. 78 of the 1975 Road Code from 1 June 2027 and whether this ministerial decree survives in Flanders is unknown; no Brussels replacement is saved. Force in each region on 9 December 2026 was not verified.","Art. 73, second paragraph, of the Walloon government decree of 16 December 2020 (walloon-worksite-signalling-decree-2020) lets the signalling of works other than category 1 works under authorisations issued before 1 March 2021 (Road Code art. 78.1.1 or art. 10, § 2, of the decree of 19 December 2007) still be placed under this decree; see lk-f684bb25-24b0-442d-81e4-9f1528aacaf9.","Annexes 1 to 4 (additional panels, beacons, signalling devices and the barrier) are drawings that the text extraction does not capture; the types they define (for example type I or II of annex 2) must be read in the original images.","The archived PDF is a whole Gazette issue that also holds individual appointments and company notices with personal data (an earlier copy pinned in the risk register); nothing from those pages is used here.","Distances are approximate, measured from the device placed where the works begin, and may be adapted to the layout of the place (art. 3.1.1° a). The name and telephone panel 50 to 100 m beyond the end (art. 3.1.4° b) is stated in lk-5f1676d3-256b-46be-a49b-90427d0fef67; art. 6.2 applies art. 3 to category 5 daylight works on these roads with lighting relaxations (lk-76337821-244e-43b9-8ee9-336b82f17a63).","For Flie: a site record could carry, as the company's own entries, the works category, the signalling authorisation and the name and telephone number shown on the signalling panel; Flie should not decide the category, the distances or whether the signalling is sufficient, and the authorisation of the mayor or road authority may require more.","LR5 improvement 2026-12-24: split from the compound record lk-92465e10-7f67-4a21-9c61-989dcf7b0c4b, which two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-da3b7a633a032ff694971f8c) found joined independently amendable rules with their own triggers; this record states the art. 3.1 signalling of strongly hindering category 2 works, with the lane-reduction, cone, C1 and C3 rules and the annex 3 alternatives as conditions; the art. 3.2 rules for hardly hindering works are in lk-60e5067f-1cc2-4e11-873b-e9d66123b774. Quotations re-checked against the archived Gazette text.","LR5 improvement 2026-12-24: the start-barrier quantity and the title now add the amber flashing light above the D1 sign and state the D1 height as its lower edge above the ground (art. 3.1.2 a; claude-w25-rev-a f1, claude-w25-rev-b f1); the title notes the Walloon repeal (claude-w25-rev-a f2); a timing claim records that art. 13 puts art. 3 into force on the first day of the fifth month after publication, so the 1 July 1999 date of the Justel consolidation does not apply to this article (claude-w25-rev-b f2).","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-92465e10-7f67-4a21-9c61-989dcf7b0c4b","evidenceIds":["e2"],"note":"Atomic successor: art. 3.1 (category 2 works that strongly hinder traffic)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-03-01","evidenceIds":["e36","e37","e38"],"note":"Latest start among the parts stated: the repeal of the ministerial decree of 7 May 1999 for the Walloon Region, which the record states, applies from 1 March 2021 (arts. 72 and 73 of the Walloon government decree of 16 December 2020). The signalling rule itself is older: arts. 3 to 7 have applied since 1 October 1999 (art. 13: first day of the fifth month after publication on 21 May 1999) in the archived copies, which show no amendment of its wording, so it already applied before this date, then also in the Walloon Region. Whether the decree is still in force in the Flemish and Brussels-Capital Regions was not verified."},"applicationUntil":{"status":"UNKNOWN","note":"No end date in the archived text for the Flemish and Brussels-Capital Regions; repealed for the Walloon Region from 1 March 2021, save the transitional rule. The Justel copy stops at 11 February 2021; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-8d2cff6c-b322-4317-a016-32592ce4700f

- inputSha256: `e24f3fb3c11d9cae64896864efb5ca45081600a1d96618eb969b3cb564ab910f`
- dependencyDigests: `{}`
- passages: gazette-1999-05-21-works-signalling-annexes/p-54296e676f09d4a8ced7b778 (context), gazette-1999-05-21-works-signalling-annexes/p-0641c17db5982d14f57acc9b (cited), gazette-1999-05-21-works-signalling-annexes/p-70e757faf10642c9b880ccfb (cited), road-code-1975/p-b3f415516615927788474732 (context), road-code-1975/p-2b1dedac0bcd49515cca219d (cited), road-code-1975/p-51edaa91f897d024451bb8b5 (context), road-works-signalling-ministerial-decree-1999/p-014272819fa285710ce01f69 (context), road-works-signalling-ministerial-decree-1999/p-63e386793d173c824a48ba9a (cited), road-works-signalling-ministerial-decree-1999/p-892c0176aadac9ec6fd7e0b9 (context), gazette-1999-05-21-works-signalling-annexes/p-8f01a8b093aaf17488b7d8b8 (context), gazette-1999-05-21-works-signalling-annexes/p-95eacb4181f3c5b0b762b9b6 (cited), gazette-1999-05-21-works-signalling-annexes/p-1ce1bf5a282d87e020e7b698 (context), gazette-1999-05-21-works-signalling-annexes/p-74e9eca71d87a283a22c3ade (context), walloon-worksite-signalling-decree-2020/p-f70259084ced33af36e87607 (cited), walloon-worksite-signalling-decree-2020/p-70e9d5bce4b787b270be14a3 (cited), walloon-worksite-signalling-decree-2020/p-dd0a394e64a459594b089656 (context), walloon-worksite-signalling-decree-2020/p-2b557b142f8cfaa1ada797d5 (context), road-works-signalling-ministerial-decree-1999/p-453252e6a5562c611f3f53e4 (context), road-works-signalling-ministerial-decree-1999/p-a5189d61b69a91c56a96fb0a (cited), road-works-signalling-ministerial-decree-1999/p-d0d4966b031a62883b1dc4cb (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8d2cff6c-b322-4317-a016-32592ce4700f","kind":"obligation","title":"Ministerial decree of 7 May 1999 on signalling works on the public road, arts. 1.1 and 1.2.2 (Gazette 21 May 1999; repealed for the Walloon Region from 1 March 2021): the signalling of the works is placed with the greatest care, the works may begin only once it is placed, and it is kept for the whole duration of the works clean enough to stay identifiable for road users; the Road Code art. 78.1.1 authorisation may prescribe road signs in addition to those of the decree","jurisdiction":"BE","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-0641c17db5982d14f57acc9b","quote":"CHAPITRE Ier. — Signalisation des chantiers HOOFDSTUK I. — Signaleren van werken"},{"id":"e2","sourceId":"road-code-1975","passageId":"p-2b1dedac0bcd49515cca219d","quote":"78.1.1. Het signaleren van de op de openbare weg aangebrachte werken valt ten laste van diegene die de werken uitvoert."},{"id":"e3","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-63e386793d173c824a48ba9a","quote":"opgeheven voor het Waalse Gewest bij BWG 2020-12-16/26, art. 72, 002; Inwerkingtreding : 01-03-2021"},{"id":"e4","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-95eacb4181f3c5b0b762b9b6","quote":"Art. 13. Le présent arrêté entre en vigueur le premier jour du"},{"id":"e5","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-95eacb4181f3c5b0b762b9b6","quote":"deuxième mois qui suit sa publication au Moniteur belge, à l’exception"},{"id":"e6","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-70e757faf10642c9b880ccfb","quote":"1.1. La signalisation des chantiers doit être assurée avec le plus grand"},{"id":"e7","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-70e757faf10642c9b880ccfb","quote":"soin et maintenue, pendant toute la durée des travaux dans un état de"},{"id":"e8","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-70e757faf10642c9b880ccfb","quote":"propreté tel qu’elle reste identifiable par les usagers."},{"id":"e9","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-70e757faf10642c9b880ccfb","quote":"1.2.1. En vue de garantir la sécurité de la circulation, l’autorisation"},{"id":"e10","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-70e757faf10642c9b880ccfb","quote":"prévue à l’article 78.1.1. du règlement général sur la police de la"},{"id":"e11","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-70e757faf10642c9b880ccfb","quote":"arrêté, prévoir une signalisation routière complémentaire."},{"id":"e12","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-70e757faf10642c9b880ccfb","quote":"1.2.2. Les travaux ne peuvent commencer que si la signalisation a été"},{"id":"e13","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-70e9d5bce4b787b270be14a3","quote":"Art. 73. Dit besluit treedt in werking op 1 maart 2021."},{"id":"e14","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-f70259084ced33af36e87607","quote":"Het ministerieel besluit van 7 mei 1999 betreffende het signaleren van werken en verkeersbelemmeringen op de openbare weg wordt opgeheven."},{"id":"e15","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-a5189d61b69a91c56a96fb0a","quote":"Art. 13. Dit besluit treedt in werking de eerste dag van de tweede maand na die waarin het is bekendgemaakt in het Belgisch Staatsblad, met uitzondering van de artikelen 3 tot en met 7, die in werking treden de eerste dag van de vijfde maand na die waarin zij zijn bekendgemaakt in het Belgisch Staatsblad."}],"actor":{"text":"Whoever carries out works on the public road: art. 78.1.1 of the Road Code puts the signalling of works on the person who carries them out (chapter I of the decree, signalling of works, names no actor itself). Outside the Walloon Region, where the Justel consolidation notes the decree's repeal from 1 March 2021; see the limitations for Flanders and Brussels.","evidenceIds":["e1","e2","e3","e6"]},"action":{"text":"Place the signalling of the works with the greatest care and keep it, for the whole duration of the works, clean enough to stay identifiable for road users.","evidenceIds":["e6","e7","e8"]},"conditions":[{"text":"Context rather than a prerequisite of the duty: under art. 1.2.1, first paragraph, the art. 78.1.1 authorisation (a power of the authorising authority) may, to ensure traffic safety, prescribe road signs in addition to the measures the decree imposes; such signs then form part of the signalling to be placed.","evidenceIds":["e9","e10","e11"]}],"timing":[{"text":"The works may begin only when the signalling has been placed (art. 1.2.2).","evidenceIds":["e12"]},{"text":"The decree enters into force on the first day of the second month after its publication (21 May 1999), except arts. 3 to 7 (see lk-f684bb25-24b0-442d-81e4-9f1528aacaf9).","evidenceIds":["e4","e5"]},{"text":"The Justel consolidation notes its repeal for the Walloon Region from 1 March 2021.","evidenceIds":["e3"]}],"limitations":["Source: Official Gazette of 21 May 1999 (gazette-1999-05-21-works-signalling-annexes, archived PDF of the whole issue). The Poppler layout extraction prints the French and Dutch columns side by side on one line, so each quotation is a fragment of one column; both language versions are authentic. This is the wording as first published, not a consolidated text.","The Justel consolidation of the ministerial decree of 7 May 1999 (road-works-signalling-ministerial-decree-1999, text updated to 11 February 2021) shows the same wording with no later amendment, entry into force on 1 July 1999 and a repeal for the Walloon Region from 1 March 2021 (Walloon government decree of 16 December 2020, art. 72). Per the regulatory register, art. 55 of the Flemish traffic regulation of 19 July 2024 takes the place of art. 78 of the 1975 Road Code from 1 June 2027 and whether this ministerial decree survives in Flanders is unknown; no Brussels replacement is saved. Force in each region on 9 December 2026 was not verified.","Art. 73, second paragraph, of the Walloon government decree of 16 December 2020 (walloon-worksite-signalling-decree-2020) lets the signalling of works other than category 1 works under authorisations issued before 1 March 2021 (Road Code art. 78.1.1 or art. 10, § 2, of the decree of 19 December 2007) still be placed under this decree; see lk-f684bb25-24b0-442d-81e4-9f1528aacaf9.","Second reading, 10 December 2026, against the saved texts: the Walloon government decree of 16 December 2020 (walloon-worksite-signalling-decree-2020, arts. 72 and 73) repeals this decree for the Walloon Region from 1 March 2021. The Flemish traffic regulation of 19 July 2024 (arts. 61 and 62) and the Brussels decree of 29 August 2024 on the Brussels code of the public road (arts. 25 and 26) repeal only the royal decree of 1 December 1975, from 1 June 2027, and do not name this decree; the saved Road Code (road-code-1975) still holds art. 78 for Flanders and Brussels. No saved text repeals this decree for Flanders or Brussels, but the Justel copy stops at 11 February 2021, so a later repeal cannot be excluded from the saved texts, and what becomes of the decree on 1 June 2027 is not stated in them.","Annexes 1 to 4 (additional panels, beacons, signalling devices and the barrier) are drawings that the text extraction does not capture; the types they define (for example type I or II of annex 2) must be read in the original images.","The archived PDF is a whole Gazette issue that also holds individual appointments and company notices with personal data (an earlier copy pinned in the risk register); nothing from those pages is used here.","For Flie: a site record could carry, as the company's own entries, the works category, the signalling authorisation and the name and telephone number shown on the signalling panel; Flie should not decide the category, the distances or whether the signalling is sufficient, and the authorisation of the mayor or road authority may require more.","Keeping the art. 78.1.1 authorisation on the site and showing it on request (art. 1.2.1, second paragraph) is stated in lk-d22dd017-de8a-4e51-ab53-33ee3842a95f.","LR5 improvement 2026-12-24: split from the compound record lk-8ad904c6-a2db-4486-bce6-1b96cabdb844, which two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-da3b7a633a032ff694971f8c) found joined independently amendable rules with their own triggers; this record states the placing and upkeep duty of art. 1.1, the start condition of art. 1.2.2 and the authority's power to prescribe additional signs of art. 1.2.1, first paragraph. Quotations re-checked against the archived Gazette text.","LR5 improvement 2026-12-24: the art. 1.2.1, first paragraph, claim is restated as context, being a power of the authorising authority rather than a condition of the duty (claude-w25-rev-a f1, claude-w25-rev-b f1).","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-8ad904c6-a2db-4486-bce6-1b96cabdb844","evidenceIds":["e6","e12"],"note":"Atomic successor: art. 1.1 placing and upkeep of the signalling, with the art. 1.2.2 start condition and the art. 1.2.1, first paragraph, power to prescribe additional signs."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-03-01","evidenceIds":["e13","e14","e15"],"note":"Latest start among the parts stated: the repeal of the ministerial decree of 7 May 1999 for the Walloon Region, which the record states, applies from 1 March 2021 (arts. 72 and 73 of the Walloon government decree of 16 December 2020). The signalling rule itself is older: art. 1 applied from 1 July 1999 (art. 13: first day of the second month after publication on 21 May 1999) in the archived copies, which show no amendment of its wording, so it already applied before this date, then also in the Walloon Region. Whether the decree is still in force in the Flemish and Brussels-Capital Regions was not verified. The Road Code art. 78.1.1 is read in the consolidation updated to 16 October 2026, which shows no amendment mark on the text used."},"applicationUntil":{"status":"UNKNOWN","note":"No end date in the archived text for the Flemish and Brussels-Capital Regions; repealed for the Walloon Region from 1 March 2021, save the transitional rule. The Justel copy stops at 11 February 2021; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-9adfd369-7069-4083-bdf5-47bd64ee8c07

- inputSha256: `c61ee6a0f8f43a49295e2aeb448a251168b5a10776ae8740f54f8259d071e6bd`
- dependencyDigests: `{}`
- passages: gazette-1999-05-21-works-signalling-annexes/p-fe92a0dae3019b6b5e8f0765 (context), gazette-1999-05-21-works-signalling-annexes/p-c545f8a5c2e7f2eaa0c373cb (cited), gazette-1999-05-21-works-signalling-annexes/p-c81efdf71928faffcbc33b91 (cited), gazette-1999-05-21-works-signalling-annexes/p-be33f0ce8664a4fe4ceca007 (cited), gazette-1999-05-21-works-signalling-annexes/p-2b5d804f324a3533c929530e (context), walloon-worksite-signalling-decree-2020/p-e0300e295946f19451555156 (context), walloon-worksite-signalling-decree-2020/p-bea96af5bada3677ddad4c53 (cited), walloon-worksite-signalling-decree-2020/p-5fe4e9e3c0092a901385962c (context), walloon-worksite-signalling-decree-2020/p-2b557b142f8cfaa1ada797d5 (context), walloon-worksite-signalling-decree-2020/p-f70259084ced33af36e87607 (cited), walloon-worksite-signalling-decree-2020/p-70e9d5bce4b787b270be14a3 (cited), walloon-worksite-signalling-decree-2020/p-dd0a394e64a459594b089656 (context), road-works-signalling-ministerial-decree-1999/p-014272819fa285710ce01f69 (context), road-works-signalling-ministerial-decree-1999/p-63e386793d173c824a48ba9a (cited), road-works-signalling-ministerial-decree-1999/p-892c0176aadac9ec6fd7e0b9 (context), road-works-signalling-ministerial-decree-1999/p-453252e6a5562c611f3f53e4 (context), road-works-signalling-ministerial-decree-1999/p-a5189d61b69a91c56a96fb0a (cited), road-works-signalling-ministerial-decree-1999/p-d0d4966b031a62883b1dc4cb (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9adfd369-7069-4083-bdf5-47bd64ee8c07","kind":"obligation","title":"Ministerial decree of 7 May 1999 on signalling works, arts. 7.1.1 and 7.2 (category 6 mobile works on roads of at most 50 km/h, and vehicles working at least 0.50 m from the carriageway or cycle path; Gazette 21 May 1999; repealed for the Walloon Region from 1 March 2021, save the transitional rule of art. 73 of the Walloon government decree of 16 December 2020): the works vehicle carries front and rear red-white stripes at least 0.10 m wide at about 45° (or a striped panel at least 0.50 m high), at least two amber flashing lights on top and an A31 sign with a side of at least 0.70 m facing the traffic; a vehicle that cannot carry this equipment is escorted by a safety vehicle that does","jurisdiction":"BE","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-c545f8a5c2e7f2eaa0c373cb","quote":"Art. 7. Chantiers de 6ème catégorie."},{"id":"e2","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-c545f8a5c2e7f2eaa0c373cb","quote":"7.1. Chantiers réalisés totalement ou en partie sur la chaussée et/ou"},{"id":"e3","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-c545f8a5c2e7f2eaa0c373cb","quote":"sur la piste cyclable et à moins de 0,50 m du bord de celle-ci."},{"id":"e4","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-c545f8a5c2e7f2eaa0c373cb","quote":"7.1.1° sur les voies publiques où la vitesse maximale autorisée est"},{"id":"e5","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-c545f8a5c2e7f2eaa0c373cb","quote":"arrière, pourvu de bandes alternées de couleur rouge et blanche de"},{"id":"e6","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-c545f8a5c2e7f2eaa0c373cb","quote":"0,10 m de largeur au minimum et inclinées d’environ 45° par rapport à"},{"id":"e7","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-c545f8a5c2e7f2eaa0c373cb","quote":"moins 1,00 m2 divisée en bandes ou si la hauteur de ces bandes est"},{"id":"e8","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-c545f8a5c2e7f2eaa0c373cb","quote":"inférieure à 0,50 m, un panneau d’au moins 0,50 m de hauteur et d’une"},{"id":"e9","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-c545f8a5c2e7f2eaa0c373cb","quote":"- d’au moins deux feux jaune-orange clignotants, placés au-dessus du"},{"id":"e10","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-c81efdf71928faffcbc33b91","quote":"- d’un signal A31 dirigé vers le trafic concerné; le côté de ce signal ne"},{"id":"e11","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-c81efdf71928faffcbc33b91","quote":"peut être inférieur à 0,70 m et son bord inférieur, dans la mesure du"},{"id":"e12","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-be33f0ce8664a4fe4ceca007","quote":"7.2. Le véhicule qui est utilisé pour des chantiers en dehors de la"},{"id":"e13","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-be33f0ce8664a4fe4ceca007","quote":"celle-ci, est équipé comme prévu à l’article 7.1.1°"},{"id":"e14","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-be33f0ce8664a4fe4ceca007","quote":"7.3. S’il n’est pas possible de munir le véhicule utilisé sur le chantier"},{"id":"e15","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-be33f0ce8664a4fe4ceca007","quote":"de l’équipement prévu ci-dessus, il est accompagné d’un véhicule de"},{"id":"e16","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-bea96af5bada3677ddad4c53","quote":"16 DECEMBER 2020. - Besluit van de Waalse Regering betreffende het signaleren van werken"},{"id":"e17","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-f70259084ced33af36e87607","quote":"Het ministerieel besluit van 7 mei 1999 betreffende het signaleren van werken en verkeersbelemmeringen op de openbare weg wordt opgeheven."},{"id":"e18","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-70e9d5bce4b787b270be14a3","quote":"Art. 73. Dit besluit treedt in werking op 1 maart 2021."},{"id":"e19","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-70e9d5bce4b787b270be14a3","quote":"Bij wijze van overgangsmaatregel kunnen voor de toelatingen die overeenkomstig artikel 78.1.1. van de Wegcode of artikel 10, § 2, van het decreet van 19 december 2007 zijn afgeleverd vóór de inwerkingtreding van dit besluit, de signalisatie van werken, met uitzondering van werken van 1e categorie, worden geplaatst overeenkomstig het ministerieel besluit van 7 mei 1999"},{"id":"e20","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-63e386793d173c824a48ba9a","quote":"opgeheven voor het Waalse Gewest bij BWG 2020-12-16/26, art. 72, 002; Inwerkingtreding : 01-03-2021"},{"id":"e21","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-a5189d61b69a91c56a96fb0a","quote":"Art. 13. Dit besluit treedt in werking de eerste dag van de tweede maand na die waarin het is bekendgemaakt in het Belgisch Staatsblad, met uitzondering van de artikelen 3 tot en met 7, die in werking treden de eerste dag van de vijfde maand na die waarin zij zijn bekendgemaakt in het Belgisch Staatsblad."},{"id":"e22","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-63e386793d173c824a48ba9a","quote":"Publicatie: 21 mei 1999"},{"id":"e23","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-c81efdf71928faffcbc33b91","quote":"7.1.2° De plus, si la vitesse maximale autorisée est supérieure à"},{"id":"e24","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-c81efdf71928faffcbc33b91","quote":"7.1.3° Si la vitesse maximale autorisée est supérieure à 90 km à"}],"actor":{"text":"Whoever carries out category 6 (mobile) works with a works vehicle. In the Walloon Region only under the transitional rule of art. 73, second paragraph, of the Walloon government decree of 16 December 2020 (see the territorial condition).","evidenceIds":["e1","e17","e19"]},"action":{"text":"Equip the works vehicle front and rear with red-white stripes (or a striped panel), at least two amber flashing lights on top and an A31 sign facing the traffic concerned.","evidenceIds":["e5","e9","e10"]},"conditions":[{"text":"Art. 7.1.1 applies to works carried out wholly or partly on the carriageway and/or the cycle path and less than 0.50 m from its edge, on public roads where the maximum authorised speed is at most 50 km/h. On roads above 50 up to 90 km/h art. 7.1.2 adds a D1 and, where traffic passes on both sides, an F21 sign to this equipment ('De plus' / 'bovendien'; lk-0cb75c4b-bce6-4c83-a7e8-b6ad4e8118ec). On roads above 90 km/h art. 7.1.3 requires the type II device of annex 3 and a warning vehicle (lk-a7bf7200-b6cb-43dd-9565-342ff5fd98b3); the text does not say whether the art. 7.1.1 equipment is also required there.","evidenceIds":["e2","e3","e4","e23","e24"]},{"text":"A vehicle used for works outside the carriageway and/or the cycle path and at least 0.50 m from its edge is equipped as in art. 7.1.1, whatever the speed (art. 7.2).","evidenceIds":["e12","e13"]},{"text":"Territorial scope: the Walloon government decree of 16 December 2020 repeals this ministerial decree (art. 72) from 1 March 2021 (art. 73, first paragraph); the Justel consolidation records the repeal for the Walloon Region. In the Walloon Region the rule therefore applies from that date only under the transitional rule of art. 73, second paragraph: for authorisations issued before 1 March 2021 under art. 78.1.1 of the Road Code or art. 10, § 2, of the decree of 19 December 2007, the signalling of works other than category 1 works may still be placed under this ministerial decree. Force in the Flemish and Brussels-Capital Regions on the current date was not verified.","evidenceIds":["e16","e17","e18","e19","e20"]}],"exceptions":[{"text":"If the works vehicle cannot be fitted with the equipment above, it is accompanied by a safety vehicle carrying that equipment (art. 7.3).","evidenceIds":["e14","e15"]}],"timing":[{"text":"Arts. 3 to 7, which hold this rule, entered into force on 1 October 1999: they enter into force on the first day of the fifth month after the month of their publication in the Gazette of 21 May 1999, the rest of the decree on the first day of the second month, 1 July 1999 (art. 13).","evidenceIds":["e21","e22"]}],"quantities":[{"text":"Stripes at least 0.10 m wide at about 45° to the vehicle's vertical; where the vehicle offers less than 1.00 m² of stripes or stripes less than 0.50 m high, a panel at least 0.50 m high and about the vehicle's width with the same stripes is fixed to it.","evidenceIds":["e6","e7","e8"]},{"text":"At least two amber flashing lights on top; A31 side at least 0.70 m, lower edge where possible at least 1.50 m above the ground.","evidenceIds":["e9","e10","e11"]}],"limitations":["Source: Official Gazette of 21 May 1999 (gazette-1999-05-21-works-signalling-annexes, archived PDF of the whole issue). The Poppler layout extraction prints the French and Dutch columns side by side on one line, so each quotation is a fragment of one column; both language versions are authentic. This is the wording as first published, not a consolidated text.","The Justel consolidation of the ministerial decree of 7 May 1999 (road-works-signalling-ministerial-decree-1999, text updated to 11 February 2021) shows the same wording with no later amendment, entry into force on 1 July 1999 for the decree as a whole (arts. 3 to 7, which hold this rule, on 1 October 1999 under art. 13; see the timing) and a repeal for the Walloon Region from 1 March 2021 (Walloon government decree of 16 December 2020, art. 72). Per the regulatory register, art. 55 of the Flemish traffic regulation of 19 July 2024 takes the place of art. 78 of the 1975 Road Code from 1 June 2027 and whether this ministerial decree survives in Flanders is unknown; no Brussels replacement is saved. Force in each region on 9 December 2026 was not verified.","Art. 73, second paragraph, of the Walloon government decree of 16 December 2020 (walloon-worksite-signalling-decree-2020) lets the signalling of works other than category 1 works under authorisations issued before 1 March 2021 (Road Code art. 78.1.1 or art. 10, § 2, of the decree of 19 December 2007) still be placed under this decree; see lk-f684bb25-24b0-442d-81e4-9f1528aacaf9.","Annexes 1 to 4 (additional panels, beacons, signalling devices and the barrier) are drawings that the text extraction does not capture; the types they define (for example type I or II of annex 2) must be read in the original images.","The archived PDF is a whole Gazette issue that also holds individual appointments and company notices with personal data (an earlier copy pinned in the risk register); nothing from those pages is used here.","For Flie: a site record could carry, as the company's own entries, the works category, the signalling authorisation and the name and telephone number shown on the signalling panel; Flie should not decide the category, the distances or whether the signalling is sufficient, and the authorisation of the mayor or road authority may require more.","Road maintenance vehicles whose size and structure do not allow the art. 7 signalling need only the reduced equipment of art. 7.5, stated in lk-4bd1d4f4-5a25-48f2-8acf-2ad1d9020e09.","Art. 7.4 (winter service vehicles) is stated in lk-5fb60b2a-ed74-40bb-8e74-a030924d0528.","LR5 improvement 2026-12-24: split from the compound record lk-cb40d343-1559-4359-9d51-a88bb8cf3523, which two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-da3b7a633a032ff694971f8c) found joined independently amendable rules with their own triggers; this record states the base equipment of art. 7.1.1 (roads of at most 50 km/h) and art. 7.2, with the art. 7.3 escort alternative; arts. 7.1.2, 7.1.3, 7.4 and 7.5 have their own records. Quotations re-checked against the archived Gazette text.","LR5 improvement 2026-12-24: after two Opus final reviews (claude-w25-rev-a f1 and f2, claude-w25-rev-b f1, package lp-9918b76082176e23948a22a2), the Walloon repeal from 1 March 2021 (arts. 72 and 73 of the archived Walloon government decree of 16 December 2020) with its art. 73, second paragraph, transitional rule is stated in the title, actor and a territorial condition, and the commencement of arts. 3 to 7 on 1 October 1999 (art. 13) is given in the timing and the Justel limitation, and the first condition now says that art. 7.1.2 adds to the art. 7.1.1 equipment on roads above 50 up to 90 km/h and that the text is silent on that equipment above 90 km/h (claude-w25-rev-a f3). Quotations re-checked against the archived texts.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-cb40d343-1559-4359-9d51-a88bb8cf3523","evidenceIds":["e4"],"note":"Atomic successor: art. 7.1.1 base equipment with art. 7.2 and the art. 7.3 escort."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-03-01","evidenceIds":["e18","e17","e21"],"note":"Latest start among the parts stated: the repeal of the ministerial decree of 7 May 1999 for the Walloon Region, which the record states, applies from 1 March 2021 (arts. 72 and 73 of the Walloon government decree of 16 December 2020). The signalling rule itself is older: arts. 3 to 7 have applied since 1 October 1999 (art. 13: first day of the fifth month after publication on 21 May 1999) in the archived copies, which show no amendment of its wording, so it already applied before this date, then also in the Walloon Region. Whether the decree is still in force in the Flemish and Brussels-Capital Regions was not verified."},"applicationUntil":{"status":"UNKNOWN","note":"No end date in the archived text for the Flemish and Brussels-Capital Regions; repealed for the Walloon Region from 1 March 2021, save the transitional rule. The Justel copy stops at 11 February 2021; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-9e8f9663-f660-440e-8e85-dfc5b3e7546c

- inputSha256: `d3a091acfe1a477b6be3065d4e8182285c0a7298a7f66c639066837ae225dcec`
- dependencyDigests: `{}`
- passages: gazette-1999-05-21-works-signalling-annexes/p-2d82e6bc6c0281869adb73c7 (context), gazette-1999-05-21-works-signalling-annexes/p-6ae3b66b74e5c5141ee5f802 (cited), gazette-1999-05-21-works-signalling-annexes/p-358d5d5aeee477c8ed7d255b (context), gazette-1999-05-21-works-signalling-annexes/p-33665e62bddd6c5a99a1280e (context), gazette-1999-05-21-works-signalling-annexes/p-b5181ad4f03523b5b29a6329 (cited), gazette-1999-05-21-works-signalling-annexes/p-abafdf72cefc4c0239451b28 (context), walloon-worksite-signalling-decree-2020/p-e0300e295946f19451555156 (context), walloon-worksite-signalling-decree-2020/p-bea96af5bada3677ddad4c53 (cited), walloon-worksite-signalling-decree-2020/p-5fe4e9e3c0092a901385962c (context), walloon-worksite-signalling-decree-2020/p-2b557b142f8cfaa1ada797d5 (context), walloon-worksite-signalling-decree-2020/p-f70259084ced33af36e87607 (cited), walloon-worksite-signalling-decree-2020/p-70e9d5bce4b787b270be14a3 (cited), walloon-worksite-signalling-decree-2020/p-dd0a394e64a459594b089656 (context), road-works-signalling-ministerial-decree-1999/p-014272819fa285710ce01f69 (context), road-works-signalling-ministerial-decree-1999/p-63e386793d173c824a48ba9a (cited), road-works-signalling-ministerial-decree-1999/p-892c0176aadac9ec6fd7e0b9 (context), road-works-signalling-ministerial-decree-1999/p-453252e6a5562c611f3f53e4 (context), road-works-signalling-ministerial-decree-1999/p-a5189d61b69a91c56a96fb0a (cited), road-works-signalling-ministerial-decree-1999/p-d0d4966b031a62883b1dc4cb (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9e8f9663-f660-440e-8e85-dfc5b3e7546c","kind":"obligation","title":"Ministerial decree of 7 May 1999 on signalling works, art. 5.3 (category 4 works on verges that pedestrians must use for lack of pavements; Gazette 21 May 1999; repealed for the Walloon Region from 1 March 2021, save the transitional rule of art. 73 of the Walloon government decree of 16 December 2020): the works are delimited by an annex 4 device, type II annex 2 devices or a protective net, adequately lit with white or yellowish lamps, and a corridor of at least 1.00 m stays free for pedestrians","jurisdiction":"BE","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-6ae3b66b74e5c5141ee5f802","quote":"Art. 5. Chantiers de 4ème catégorie."},{"id":"e2","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-b5181ad4f03523b5b29a6329","quote":"5.3. Chantiers établis sur les accotements sur lesquels les piétons"},{"id":"e3","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-b5181ad4f03523b5b29a6329","quote":"doivent circuler à défaut de trottoirs."},{"id":"e4","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-b5181ad4f03523b5b29a6329","quote":"5.3.1° Le chantier est délimité soit par un dispositif de l’annexe 4 au"},{"id":"e5","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-b5181ad4f03523b5b29a6329","quote":"présent arrêté, soit par un filet de protection."},{"id":"e6","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-b5181ad4f03523b5b29a6329","quote":"Le chantier est éclairé de manière adéquate au moyen de lampes de"},{"id":"e7","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-b5181ad4f03523b5b29a6329","quote":"5.3.2° Un couloir d’au moins 1,00 m de largeur doit rester disponible"},{"id":"e8","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-bea96af5bada3677ddad4c53","quote":"16 DECEMBER 2020. - Besluit van de Waalse Regering betreffende het signaleren van werken"},{"id":"e9","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-f70259084ced33af36e87607","quote":"Het ministerieel besluit van 7 mei 1999 betreffende het signaleren van werken en verkeersbelemmeringen op de openbare weg wordt opgeheven."},{"id":"e10","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-70e9d5bce4b787b270be14a3","quote":"Art. 73. Dit besluit treedt in werking op 1 maart 2021."},{"id":"e11","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-70e9d5bce4b787b270be14a3","quote":"Bij wijze van overgangsmaatregel kunnen voor de toelatingen die overeenkomstig artikel 78.1.1. van de Wegcode of artikel 10, § 2, van het decreet van 19 december 2007 zijn afgeleverd vóór de inwerkingtreding van dit besluit, de signalisatie van werken, met uitzondering van werken van 1e categorie, worden geplaatst overeenkomstig het ministerieel besluit van 7 mei 1999"},{"id":"e12","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-63e386793d173c824a48ba9a","quote":"opgeheven voor het Waalse Gewest bij BWG 2020-12-16/26, art. 72, 002; Inwerkingtreding : 01-03-2021"},{"id":"e13","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-a5189d61b69a91c56a96fb0a","quote":"Art. 13. Dit besluit treedt in werking de eerste dag van de tweede maand na die waarin het is bekendgemaakt in het Belgisch Staatsblad, met uitzondering van de artikelen 3 tot en met 7, die in werking treden de eerste dag van de vijfde maand na die waarin zij zijn bekendgemaakt in het Belgisch Staatsblad."},{"id":"e14","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-63e386793d173c824a48ba9a","quote":"Publicatie: 21 mei 1999"}],"actor":{"text":"Whoever signals category 4 works on verges that pedestrians must use for lack of pavements. In the Walloon Region only under the transitional rule of art. 73, second paragraph, of the Walloon government decree of 16 December 2020 (see the territorial condition).","evidenceIds":["e1","e2","e9","e11"]},"action":{"text":"Delimit the works by an annex 4 device, one of the type II annex 2 devices or a protective net, light them adequately with white or yellowish lamps and keep a corridor free for pedestrians.","evidenceIds":["e4","e5","e6","e7"]},"conditions":[{"text":"Art. 5.3 applies to works on verges on which pedestrians must walk for lack of pavements.","evidenceIds":["e2","e3"]},{"text":"Territorial scope: the Walloon government decree of 16 December 2020 repeals this ministerial decree (art. 72) from 1 March 2021 (art. 73, first paragraph); the Justel consolidation records the repeal for the Walloon Region. In the Walloon Region the rule therefore applies from that date only under the transitional rule of art. 73, second paragraph: for authorisations issued before 1 March 2021 under art. 78.1.1 of the Road Code or art. 10, § 2, of the decree of 19 December 2007, the signalling of works other than category 1 works may still be placed under this ministerial decree. Force in the Flemish and Brussels-Capital Regions on the current date was not verified.","evidenceIds":["e8","e9","e10","e11","e12"]}],"timing":[{"text":"Arts. 3 to 7, which hold this rule, entered into force on 1 October 1999: they enter into force on the first day of the fifth month after the month of their publication in the Gazette of 21 May 1999, the rest of the decree on the first day of the second month, 1 July 1999 (art. 13).","evidenceIds":["e13","e14"]}],"quantities":[{"text":"Pedestrian corridor at least 1.00 m wide.","evidenceIds":["e7"]}],"limitations":["Source: Official Gazette of 21 May 1999 (gazette-1999-05-21-works-signalling-annexes, archived PDF of the whole issue). The Poppler layout extraction prints the French and Dutch columns side by side on one line, so each quotation is a fragment of one column; both language versions are authentic. This is the wording as first published, not a consolidated text.","The Justel consolidation of the ministerial decree of 7 May 1999 (road-works-signalling-ministerial-decree-1999, text updated to 11 February 2021) shows the same wording with no later amendment, entry into force on 1 July 1999 for the decree as a whole (arts. 3 to 7, which hold this rule, on 1 October 1999 under art. 13; see the timing) and a repeal for the Walloon Region from 1 March 2021 (Walloon government decree of 16 December 2020, art. 72). Per the regulatory register, art. 55 of the Flemish traffic regulation of 19 July 2024 takes the place of art. 78 of the 1975 Road Code from 1 June 2027 and whether this ministerial decree survives in Flanders is unknown; no Brussels replacement is saved. Force in each region on 9 December 2026 was not verified.","Art. 73, second paragraph, of the Walloon government decree of 16 December 2020 (walloon-worksite-signalling-decree-2020) lets the signalling of works other than category 1 works under authorisations issued before 1 March 2021 (Road Code art. 78.1.1 or art. 10, § 2, of the decree of 19 December 2007) still be placed under this decree; see lk-f684bb25-24b0-442d-81e4-9f1528aacaf9.","Annexes 1 to 4 (additional panels, beacons, signalling devices and the barrier) are drawings that the text extraction does not capture; the types they define (for example type I or II of annex 2) must be read in the original images.","The archived PDF is a whole Gazette issue that also holds individual appointments and company notices with personal data (an earlier copy pinned in the risk register); nothing from those pages is used here.","The yellow-on-black name and telephone panel of category 4 works (about 30 m, letters at least 0.06 m) is stated in lk-00efb3a4-c598-43e2-b6bb-e27906eea4d5; art. 6.4 applies art. 5 to category 5 daylight works off the carriageway without the lighting duty (lk-76337821-244e-43b9-8ee9-336b82f17a63).","For Flie: a site record could carry, as the company's own entries, the works category, the signalling authorisation and the name and telephone number shown on the signalling panel; Flie should not decide the category, the distances or whether the signalling is sufficient, and the authorisation of the mayor or road authority may require more.","Art. 5.3 sets no advance or end signalling of its own; whether arts. 5.1 or 5.2 also apply to such works is not stated in art. 5.","LR5 improvement 2026-12-24: split from the compound record lk-94099822-b5fb-4d1f-b7ff-c38e33ac50ca, which two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-da3b7a633a032ff694971f8c) found joined independently amendable rules with their own triggers; this record states the art. 5.3 regime for works on verges, with the delimitation and lighting of art. 5.3.1 (claude-w25-rev-b f1); arts. 5.1 and 5.2 are in lk-452e9784-44b3-46c1-b228-00a94cebaa3a and lk-f74d15f1-dd26-485a-b540-f56eba0b8d07. Quotations re-checked against the archived Gazette text.","LR5 improvement 2026-12-24: after two Opus final reviews (claude-w25-rev-a f1 and f2, claude-w25-rev-b f1, package lp-9918b76082176e23948a22a2), the Walloon repeal from 1 March 2021 (arts. 72 and 73 of the archived Walloon government decree of 16 December 2020) with its art. 73, second paragraph, transitional rule is stated in the title, actor and a territorial condition, and the commencement of arts. 3 to 7 on 1 October 1999 (art. 13) is given in the timing and the Justel limitation. Quotations re-checked against the archived texts.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-94099822-b5fb-4d1f-b7ff-c38e33ac50ca","evidenceIds":["e2"],"note":"Atomic successor: art. 5.3 (works on verges used by pedestrians)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-03-01","evidenceIds":["e10","e9","e13"],"note":"Latest start among the parts stated: the repeal of the ministerial decree of 7 May 1999 for the Walloon Region, which the record states, applies from 1 March 2021 (arts. 72 and 73 of the Walloon government decree of 16 December 2020). The signalling rule itself is older: arts. 3 to 7 have applied since 1 October 1999 (art. 13: first day of the fifth month after publication on 21 May 1999) in the archived copies, which show no amendment of its wording, so it already applied before this date, then also in the Walloon Region. Whether the decree is still in force in the Flemish and Brussels-Capital Regions was not verified."},"applicationUntil":{"status":"UNKNOWN","note":"No end date in the archived text for the Flemish and Brussels-Capital Regions; repealed for the Walloon Region from 1 March 2021, save the transitional rule. The Justel copy stops at 11 February 2021; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a7bf7200-b6cb-43dd-9565-342ff5fd98b3

- inputSha256: `ff3525838bb48a244275777c099d7c218b917476a57a56880fbaa23b97721a24`
- dependencyDigests: `{}`
- passages: gazette-1999-05-21-works-signalling-annexes/p-fe92a0dae3019b6b5e8f0765 (context), gazette-1999-05-21-works-signalling-annexes/p-c545f8a5c2e7f2eaa0c373cb (cited), gazette-1999-05-21-works-signalling-annexes/p-c81efdf71928faffcbc33b91 (cited), gazette-1999-05-21-works-signalling-annexes/p-be33f0ce8664a4fe4ceca007 (cited), gazette-1999-05-21-works-signalling-annexes/p-2b5d804f324a3533c929530e (context), walloon-worksite-signalling-decree-2020/p-e0300e295946f19451555156 (context), walloon-worksite-signalling-decree-2020/p-bea96af5bada3677ddad4c53 (cited), walloon-worksite-signalling-decree-2020/p-5fe4e9e3c0092a901385962c (context), walloon-worksite-signalling-decree-2020/p-2b557b142f8cfaa1ada797d5 (context), walloon-worksite-signalling-decree-2020/p-f70259084ced33af36e87607 (cited), walloon-worksite-signalling-decree-2020/p-70e9d5bce4b787b270be14a3 (cited), walloon-worksite-signalling-decree-2020/p-dd0a394e64a459594b089656 (context), road-works-signalling-ministerial-decree-1999/p-014272819fa285710ce01f69 (context), road-works-signalling-ministerial-decree-1999/p-63e386793d173c824a48ba9a (cited), road-works-signalling-ministerial-decree-1999/p-892c0176aadac9ec6fd7e0b9 (context), road-works-signalling-ministerial-decree-1999/p-453252e6a5562c611f3f53e4 (context), road-works-signalling-ministerial-decree-1999/p-a5189d61b69a91c56a96fb0a (cited), road-works-signalling-ministerial-decree-1999/p-d0d4966b031a62883b1dc4cb (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a7bf7200-b6cb-43dd-9565-342ff5fd98b3","kind":"obligation","title":"Ministerial decree of 7 May 1999 on signalling works, art. 7.1.3 (category 6 mobile works on roads above 90 km/h; Gazette 21 May 1999; repealed for the Walloon Region from 1 March 2021, save the transitional rule of art. 73 of the Walloon government decree of 16 December 2020): the works vehicle is equipped with the type II device of annex 3 and is announced about 500 m ahead by a warning vehicle carrying the type I device of annex 3 with an A31 sign and possibly an F79 sign","jurisdiction":"BE","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-c545f8a5c2e7f2eaa0c373cb","quote":"Art. 7. Chantiers de 6ème catégorie."},{"id":"e2","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-c545f8a5c2e7f2eaa0c373cb","quote":"7.1. Chantiers réalisés totalement ou en partie sur la chaussée et/ou"},{"id":"e3","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-c545f8a5c2e7f2eaa0c373cb","quote":"sur la piste cyclable et à moins de 0,50 m du bord de celle-ci."},{"id":"e4","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-c81efdf71928faffcbc33b91","quote":"7.1.3° Si la vitesse maximale autorisée est supérieure à 90 km à"},{"id":"e5","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-c81efdf71928faffcbc33b91","quote":"l’heure, le véhicule doit être équipé du dispositif du type II de"},{"id":"e6","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-c81efdf71928faffcbc33b91","quote":"Ce véhicule est annoncé à environ 500 m par un véhicule de"},{"id":"e7","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-c81efdf71928faffcbc33b91","quote":"présignalisation, sur lequel le dispositif du type I de l’annexe 3 au"},{"id":"e8","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-be33f0ce8664a4fe4ceca007","quote":"signal F79 sont apposés."},{"id":"e9","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-be33f0ce8664a4fe4ceca007","quote":"7.3. S’il n’est pas possible de munir le véhicule utilisé sur le chantier"},{"id":"e10","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-be33f0ce8664a4fe4ceca007","quote":"de l’équipement prévu ci-dessus, il est accompagné d’un véhicule de"},{"id":"e11","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-bea96af5bada3677ddad4c53","quote":"16 DECEMBER 2020. - Besluit van de Waalse Regering betreffende het signaleren van werken"},{"id":"e12","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-f70259084ced33af36e87607","quote":"Het ministerieel besluit van 7 mei 1999 betreffende het signaleren van werken en verkeersbelemmeringen op de openbare weg wordt opgeheven."},{"id":"e13","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-70e9d5bce4b787b270be14a3","quote":"Art. 73. Dit besluit treedt in werking op 1 maart 2021."},{"id":"e14","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-70e9d5bce4b787b270be14a3","quote":"Bij wijze van overgangsmaatregel kunnen voor de toelatingen die overeenkomstig artikel 78.1.1. van de Wegcode of artikel 10, § 2, van het decreet van 19 december 2007 zijn afgeleverd vóór de inwerkingtreding van dit besluit, de signalisatie van werken, met uitzondering van werken van 1e categorie, worden geplaatst overeenkomstig het ministerieel besluit van 7 mei 1999"},{"id":"e15","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-63e386793d173c824a48ba9a","quote":"opgeheven voor het Waalse Gewest bij BWG 2020-12-16/26, art. 72, 002; Inwerkingtreding : 01-03-2021"},{"id":"e16","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-a5189d61b69a91c56a96fb0a","quote":"Art. 13. Dit besluit treedt in werking de eerste dag van de tweede maand na die waarin het is bekendgemaakt in het Belgisch Staatsblad, met uitzondering van de artikelen 3 tot en met 7, die in werking treden de eerste dag van de vijfde maand na die waarin zij zijn bekendgemaakt in het Belgisch Staatsblad."},{"id":"e17","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-63e386793d173c824a48ba9a","quote":"Publicatie: 21 mei 1999"}],"actor":{"text":"Whoever carries out category 6 (mobile) works with a works vehicle on such roads. In the Walloon Region only under the transitional rule of art. 73, second paragraph, of the Walloon government decree of 16 December 2020 (see the territorial condition).","evidenceIds":["e1","e12","e14"]},"action":{"text":"Equip the works vehicle with the type II device of annex 3 and have it announced about 500 m ahead by a warning vehicle carrying the type I device of annex 3, the A31 sign and possibly the F79 sign.","evidenceIds":["e5","e6","e7","e8"]},"conditions":[{"text":"Applies to works wholly or partly on the carriageway and/or the cycle path and less than 0.50 m from its edge, on public roads where the maximum authorised speed is above 90 km/h.","evidenceIds":["e2","e3","e4"]},{"text":"Territorial scope: the Walloon government decree of 16 December 2020 repeals this ministerial decree (art. 72) from 1 March 2021 (art. 73, first paragraph); the Justel consolidation records the repeal for the Walloon Region. In the Walloon Region the rule therefore applies from that date only under the transitional rule of art. 73, second paragraph: for authorisations issued before 1 March 2021 under art. 78.1.1 of the Road Code or art. 10, § 2, of the decree of 19 December 2007, the signalling of works other than category 1 works may still be placed under this ministerial decree. Force in the Flemish and Brussels-Capital Regions on the current date was not verified.","evidenceIds":["e11","e12","e13","e14","e15"]}],"exceptions":[{"text":"If the works vehicle cannot be fitted with the equipment above, it is accompanied by a safety vehicle carrying that equipment (art. 7.3).","evidenceIds":["e9","e10"]}],"timing":[{"text":"Arts. 3 to 7, which hold this rule, entered into force on 1 October 1999: they enter into force on the first day of the fifth month after the month of their publication in the Gazette of 21 May 1999, the rest of the decree on the first day of the second month, 1 July 1999 (art. 13).","evidenceIds":["e16","e17"]}],"quantities":[{"text":"Warning vehicle about 500 m ahead of the works vehicle.","evidenceIds":["e6"]}],"limitations":["Source: Official Gazette of 21 May 1999 (gazette-1999-05-21-works-signalling-annexes, archived PDF of the whole issue). The Poppler layout extraction prints the French and Dutch columns side by side on one line, so each quotation is a fragment of one column; both language versions are authentic. This is the wording as first published, not a consolidated text.","The Justel consolidation of the ministerial decree of 7 May 1999 (road-works-signalling-ministerial-decree-1999, text updated to 11 February 2021) shows the same wording with no later amendment, entry into force on 1 July 1999 for the decree as a whole (arts. 3 to 7, which hold this rule, on 1 October 1999 under art. 13; see the timing) and a repeal for the Walloon Region from 1 March 2021 (Walloon government decree of 16 December 2020, art. 72). Per the regulatory register, art. 55 of the Flemish traffic regulation of 19 July 2024 takes the place of art. 78 of the 1975 Road Code from 1 June 2027 and whether this ministerial decree survives in Flanders is unknown; no Brussels replacement is saved. Force in each region on 9 December 2026 was not verified.","Art. 73, second paragraph, of the Walloon government decree of 16 December 2020 (walloon-worksite-signalling-decree-2020) lets the signalling of works other than category 1 works under authorisations issued before 1 March 2021 (Road Code art. 78.1.1 or art. 10, § 2, of the decree of 19 December 2007) still be placed under this decree; see lk-f684bb25-24b0-442d-81e4-9f1528aacaf9.","Annexes 1 to 4 (additional panels, beacons, signalling devices and the barrier) are drawings that the text extraction does not capture; the types they define (for example type I or II of annex 2) must be read in the original images.","The archived PDF is a whole Gazette issue that also holds individual appointments and company notices with personal data (an earlier copy pinned in the risk register); nothing from those pages is used here.","For Flie: a site record could carry, as the company's own entries, the works category, the signalling authorisation and the name and telephone number shown on the signalling panel; Flie should not decide the category, the distances or whether the signalling is sufficient, and the authorisation of the mayor or road authority may require more.","Road maintenance vehicles whose size and structure do not allow the art. 7 signalling need only the reduced equipment of art. 7.5, stated in lk-4bd1d4f4-5a25-48f2-8acf-2ad1d9020e09.","Art. 7.1.3 does not say whether the art. 7.1.1 and 7.1.2 equipment is also required on these roads; not settled here.","LR5 improvement 2026-12-24: split from the compound record lk-cb40d343-1559-4359-9d51-a88bb8cf3523, which two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-da3b7a633a032ff694971f8c) found joined independently amendable rules with their own triggers; this record states the art. 7.1.3 equipment and warning vehicle on roads above 90 km/h. Quotations re-checked against the archived Gazette text.","LR5 improvement 2026-12-24: after two Opus final reviews (claude-w25-rev-a f1 and f2, claude-w25-rev-b f1, package lp-9918b76082176e23948a22a2), the Walloon repeal from 1 March 2021 (arts. 72 and 73 of the archived Walloon government decree of 16 December 2020) with its art. 73, second paragraph, transitional rule is stated in the title, actor and a territorial condition, and the commencement of arts. 3 to 7 on 1 October 1999 (art. 13) is given in the timing and the Justel limitation. Quotations re-checked against the archived texts.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-cb40d343-1559-4359-9d51-a88bb8cf3523","evidenceIds":["e4"],"note":"Atomic successor: art. 7.1.3 (roads above 90 km/h)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-03-01","evidenceIds":["e13","e12","e16"],"note":"Latest start among the parts stated: the repeal of the ministerial decree of 7 May 1999 for the Walloon Region, which the record states, applies from 1 March 2021 (arts. 72 and 73 of the Walloon government decree of 16 December 2020). The signalling rule itself is older: arts. 3 to 7 have applied since 1 October 1999 (art. 13: first day of the fifth month after publication on 21 May 1999) in the archived copies, which show no amendment of its wording, so it already applied before this date, then also in the Walloon Region. Whether the decree is still in force in the Flemish and Brussels-Capital Regions was not verified."},"applicationUntil":{"status":"UNKNOWN","note":"No end date in the archived text for the Flemish and Brussels-Capital Regions; repealed for the Walloon Region from 1 March 2021, save the transitional rule. The Justel copy stops at 11 February 2021; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d22dd017-de8a-4e51-ab53-33ee3842a95f

- inputSha256: `d318e8622e43242ea8b47bdf5342310573cf1372c3575da1e2d0eef5d7ce76fb`
- dependencyDigests: `{"lk-ed813351-ad08-463d-a170-5de3754575eb": "c7dda80b3fbb7841841c9aaf8fd77beb4d9f60447b198d97a5c4633028565084"}`
- passages: gazette-1999-05-21-works-signalling-annexes/p-54296e676f09d4a8ced7b778 (context), gazette-1999-05-21-works-signalling-annexes/p-0641c17db5982d14f57acc9b (cited), gazette-1999-05-21-works-signalling-annexes/p-70e757faf10642c9b880ccfb (cited), road-code-1975/p-b3f415516615927788474732 (context), road-code-1975/p-2b1dedac0bcd49515cca219d (cited), road-code-1975/p-51edaa91f897d024451bb8b5 (context), road-works-signalling-ministerial-decree-1999/p-014272819fa285710ce01f69 (context), road-works-signalling-ministerial-decree-1999/p-63e386793d173c824a48ba9a (cited), road-works-signalling-ministerial-decree-1999/p-892c0176aadac9ec6fd7e0b9 (context), gazette-1999-05-21-works-signalling-annexes/p-8f01a8b093aaf17488b7d8b8 (context), gazette-1999-05-21-works-signalling-annexes/p-95eacb4181f3c5b0b762b9b6 (cited), gazette-1999-05-21-works-signalling-annexes/p-1ce1bf5a282d87e020e7b698 (context), gazette-1999-05-21-works-signalling-annexes/p-74e9eca71d87a283a22c3ade (context), walloon-worksite-signalling-decree-2020/p-f70259084ced33af36e87607 (cited), walloon-worksite-signalling-decree-2020/p-70e9d5bce4b787b270be14a3 (cited), walloon-worksite-signalling-decree-2020/p-dd0a394e64a459594b089656 (context), walloon-worksite-signalling-decree-2020/p-2b557b142f8cfaa1ada797d5 (context), road-works-signalling-ministerial-decree-1999/p-453252e6a5562c611f3f53e4 (context), road-works-signalling-ministerial-decree-1999/p-a5189d61b69a91c56a96fb0a (cited), road-works-signalling-ministerial-decree-1999/p-d0d4966b031a62883b1dc4cb (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d22dd017-de8a-4e51-ab53-33ee3842a95f","kind":"obligation","title":"Ministerial decree of 7 May 1999 on signalling works on the public road, art. 1.2.1, second paragraph (Gazette 21 May 1999; repealed for the Walloon Region from 1 March 2021): where the works have the authorisation of Road Code art. 78.1.1 (needed to place priority, prohibition, mandatory, stopping or parking signs or temporary lane markings), the authorisation is kept on the site and shown on every request of the competent authority","jurisdiction":"BE","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-0641c17db5982d14f57acc9b","quote":"CHAPITRE Ier. — Signalisation des chantiers HOOFDSTUK I. — Signaleren van werken"},{"id":"e2","sourceId":"road-code-1975","passageId":"p-2b1dedac0bcd49515cca219d","quote":"78.1.1. Het signaleren van de op de openbare weg aangebrachte werken valt ten laste van diegene die de werken uitvoert."},{"id":"e3","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-63e386793d173c824a48ba9a","quote":"opgeheven voor het Waalse Gewest bij BWG 2020-12-16/26, art. 72, 002; Inwerkingtreding : 01-03-2021"},{"id":"e4","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-95eacb4181f3c5b0b762b9b6","quote":"Art. 13. Le présent arrêté entre en vigueur le premier jour du"},{"id":"e5","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-95eacb4181f3c5b0b762b9b6","quote":"deuxième mois qui suit sa publication au Moniteur belge, à l’exception"},{"id":"e6","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-70e757faf10642c9b880ccfb","quote":"L’autorisation doit se trouver sur le chantier, et doit être présentée à"},{"id":"e7","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-70e757faf10642c9b880ccfb","quote":"toute réquisition de l’autorité compétente."},{"id":"e8","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-70e757faf10642c9b880ccfb","quote":"De toelating moet zich op het werk bevinden en vertoond worden op"},{"id":"e9","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-70e757faf10642c9b880ccfb","quote":"1.2.1. En vue de garantir la sécurité de la circulation, l’autorisation"},{"id":"e10","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-70e757faf10642c9b880ccfb","quote":"prévue à l’article 78.1.1. du règlement général sur la police de la"},{"id":"e11","sourceId":"road-code-1975","passageId":"p-2b1dedac0bcd49515cca219d","quote":"Wanneer verkeersborden betreffende de voorrang, verbodsborden, gebodsborden, verkeersborden betreffende het stilstaan en parkeren of voorlopige markeringen die de rijstroken aanduiden moeten worden aangewend, mag deze signalisatie slechts worden aangebracht op voorwaarde dat daartoe toelating is gegeven :"},{"id":"e12","sourceId":"road-code-1975","passageId":"p-2b1dedac0bcd49515cca219d","quote":"- door de Minister tot wiens bevoegdheid het beheer van de autosnelwegen behoort of door zijn gemachtigde, zo het een autosnelweg betreft;"},{"id":"e13","sourceId":"road-code-1975","passageId":"p-2b1dedac0bcd49515cca219d","quote":"- door de burgemeester of zijn gemachtigde zo het een andere openbare weg betreft."},{"id":"e14","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-70e9d5bce4b787b270be14a3","quote":"Art. 73. Dit besluit treedt in werking op 1 maart 2021."},{"id":"e15","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-f70259084ced33af36e87607","quote":"Het ministerieel besluit van 7 mei 1999 betreffende het signaleren van werken en verkeersbelemmeringen op de openbare weg wordt opgeheven."},{"id":"e16","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-a5189d61b69a91c56a96fb0a","quote":"Art. 13. Dit besluit treedt in werking de eerste dag van de tweede maand na die waarin het is bekendgemaakt in het Belgisch Staatsblad, met uitzondering van de artikelen 3 tot en met 7, die in werking treden de eerste dag van de vijfde maand na die waarin zij zijn bekendgemaakt in het Belgisch Staatsblad."}],"actor":{"text":"Whoever carries out the works: art. 1.2.1 names no one for keeping the authorisation; this is inferred from art. 78.1.1 of the Road Code, which puts the signalling of works on the person who carries them out. Outside the Walloon Region, where the Justel consolidation notes the decree's repeal from 1 March 2021.","evidenceIds":["e1","e2","e3","e6"]},"action":{"text":"Keep the art. 78.1.1 authorisation on the site and show it on every request of the competent authority.","evidenceIds":["e6","e7","e8"]},"conditions":[{"text":"Applies where the works have the authorisation of Road Code art. 78.1.1 to which art. 1.2.1 refers: under its second paragraph, priority signs, prohibition and mandatory signs, stopping and parking signs or temporary lane markings may be placed only with the authorisation of the Minister responsible for motorways or his delegate (motorways) or of the mayor or his delegate (other public roads).","evidenceIds":["e9","e10","e11","e12","e13"]}],"timing":[{"text":"The decree enters into force on the first day of the second month after its publication (21 May 1999), except arts. 3 to 7 (see lk-f684bb25-24b0-442d-81e4-9f1528aacaf9).","evidenceIds":["e4","e5"]},{"text":"The Justel consolidation notes its repeal for the Walloon Region from 1 March 2021.","evidenceIds":["e3"]}],"limitations":["Source: Official Gazette of 21 May 1999 (gazette-1999-05-21-works-signalling-annexes, archived PDF of the whole issue). The Poppler layout extraction prints the French and Dutch columns side by side on one line, so each quotation is a fragment of one column; both language versions are authentic. This is the wording as first published, not a consolidated text.","The Justel consolidation of the ministerial decree of 7 May 1999 (road-works-signalling-ministerial-decree-1999, text updated to 11 February 2021) shows the same wording with no later amendment, entry into force on 1 July 1999 and a repeal for the Walloon Region from 1 March 2021 (Walloon government decree of 16 December 2020, art. 72). Per the regulatory register, art. 55 of the Flemish traffic regulation of 19 July 2024 takes the place of art. 78 of the 1975 Road Code from 1 June 2027 and whether this ministerial decree survives in Flanders is unknown; no Brussels replacement is saved. Force in each region on 9 December 2026 was not verified.","Art. 73, second paragraph, of the Walloon government decree of 16 December 2020 (walloon-worksite-signalling-decree-2020) lets the signalling of works other than category 1 works under authorisations issued before 1 March 2021 (Road Code art. 78.1.1 or art. 10, § 2, of the decree of 19 December 2007) still be placed under this decree; see lk-f684bb25-24b0-442d-81e4-9f1528aacaf9.","Second reading, 10 December 2026, against the saved texts: the Walloon government decree of 16 December 2020 (walloon-worksite-signalling-decree-2020, arts. 72 and 73) repeals this decree for the Walloon Region from 1 March 2021. The Flemish traffic regulation of 19 July 2024 (arts. 61 and 62) and the Brussels decree of 29 August 2024 on the Brussels code of the public road (arts. 25 and 26) repeal only the royal decree of 1 December 1975, from 1 June 2027, and do not name this decree; the saved Road Code (road-code-1975) still holds art. 78 for Flanders and Brussels. No saved text repeals this decree for Flanders or Brussels, but the Justel copy stops at 11 February 2021, so a later repeal cannot be excluded from the saved texts, and what becomes of the decree on 1 June 2027 is not stated in them.","Annexes 1 to 4 (additional panels, beacons, signalling devices and the barrier) are drawings that the text extraction does not capture; the types they define (for example type I or II of annex 2) must be read in the original images.","The archived PDF is a whole Gazette issue that also holds individual appointments and company notices with personal data (an earlier copy pinned in the risk register); nothing from those pages is used here.","The saved Road Code (road-code-1975) shows art. 78 for the Walloon Region as repealed from 1 January 2019 (Walloon decree of 17 July 2018, art. 89); which Walloon rule then governs the authorisation is not covered here.","For Flie: a site record could hold the authorisation, as the company's own entry, so that it can be shown on the site; Flie should not decide whether an authorisation is needed.","LR5 improvement 2026-12-24: split from the compound record lk-8ad904c6-a2db-4486-bce6-1b96cabdb844, which two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-da3b7a633a032ff694971f8c) found joined independently amendable rules with their own triggers; this record states the duty of art. 1.2.1, second paragraph, to keep the art. 78.1.1 authorisation on the site and show it on request, applying where such an authorisation exists (claude-w25-rev-a f1). Quotations re-checked against the archived Gazette text.","LR5 improvement 2026-12-24: a DEPENDS_ON relationship now links the record to lk-ed813351-ad08-463d-a170-5de3754575eb, which records the Road Code art. 78.1.1 authorisation requirement restated in the condition (claude-w25-rev-b f1).","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-8ad904c6-a2db-4486-bce6-1b96cabdb844","evidenceIds":["e6","e7"],"note":"Atomic successor: art. 1.2.1, second paragraph (authorisation kept on the site and shown on request)."},{"type":"DEPENDS_ON","target":"lk-ed813351-ad08-463d-a170-5de3754575eb","evidenceIds":["e9","e10","e11"],"note":"Art. 1.2.1 refers to the authorisation provided for in Road Code art. 78.1.1 (\"l’autorisation prévue à l’article 78.1.1.\"), whose authorisation requirement the target records."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-03-01","evidenceIds":["e14","e15","e16"],"note":"Latest start among the parts stated: the repeal of the ministerial decree of 7 May 1999 for the Walloon Region, which the record states, applies from 1 March 2021 (arts. 72 and 73 of the Walloon government decree of 16 December 2020). The signalling rule itself is older: art. 1 applied from 1 July 1999 (art. 13: first day of the second month after publication on 21 May 1999) in the archived copies, which show no amendment of its wording, so it already applied before this date, then also in the Walloon Region. Whether the decree is still in force in the Flemish and Brussels-Capital Regions was not verified. The Road Code art. 78.1.1 is read in the consolidation updated to 16 October 2026, which shows no amendment mark on the text used; its repeal for the Walloon Region dates from 1 January 2019."},"applicationUntil":{"status":"UNKNOWN","note":"No end date in the archived text for the Flemish and Brussels-Capital Regions; repealed for the Walloon Region from 1 March 2021, save the transitional rule. The Justel copy stops at 11 February 2021; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ed05f988-6610-4600-a177-0b3589728e80

- inputSha256: `d4b708fd7ece3e1ad23b672e096a9c9bbcee97af9651ce09a45575cb550ff4f5`
- dependencyDigests: `{}`
- passages: gazette-1999-05-21-works-signalling-annexes/p-be33f0ce8664a4fe4ceca007 (context), gazette-1999-05-21-works-signalling-annexes/p-2b5d804f324a3533c929530e (cited), gazette-1999-05-21-works-signalling-annexes/p-2e0535d7bea36be3f5554f05 (cited), gazette-1999-05-21-works-signalling-annexes/p-21b74f3016156e42ccc442db (context), gazette-1999-05-21-works-signalling-annexes/p-0641c17db5982d14f57acc9b (context), gazette-1999-05-21-works-signalling-annexes/p-70e757faf10642c9b880ccfb (cited), gazette-1999-05-21-works-signalling-annexes/p-74e9eca71d87a283a22c3ade (context), road-works-signalling-ministerial-decree-1999/p-014272819fa285710ce01f69 (context), road-works-signalling-ministerial-decree-1999/p-63e386793d173c824a48ba9a (cited), road-works-signalling-ministerial-decree-1999/p-892c0176aadac9ec6fd7e0b9 (context), walloon-worksite-signalling-decree-2020/p-f70259084ced33af36e87607 (cited), walloon-worksite-signalling-decree-2020/p-70e9d5bce4b787b270be14a3 (cited), walloon-worksite-signalling-decree-2020/p-dd0a394e64a459594b089656 (context), walloon-worksite-signalling-decree-2020/p-2b557b142f8cfaa1ada797d5 (context), road-works-signalling-ministerial-decree-1999/p-453252e6a5562c611f3f53e4 (context), road-works-signalling-ministerial-decree-1999/p-a5189d61b69a91c56a96fb0a (cited), road-works-signalling-ministerial-decree-1999/p-d0d4966b031a62883b1dc4cb (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ed05f988-6610-4600-a177-0b3589728e80","kind":"obligation","title":"Ministerial decree of 7 May 1999 on signalling works, art. 8 (Gazette 21 May 1999; repealed for the Walloon Region from 1 March 2021): a container placed on the public road carries front and rear red-white stripes at least 0.10 m wide (or a striped panel at least 0.50 m high), a D1 sign of at least 0.70 m with an amber flashing light on the side where traffic may pass, is placed so traffic passes on one side only, and carries the name and telephone number of the person responsible for the signalling; the stripes, the D1 sign and the placing rule (arts. 8.1 to 8.3) do not apply on car parks away from the carriageway or where the container hinders no one","jurisdiction":"BE","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-2b5d804f324a3533c929530e","quote":"8.1. Les conteneurs placés sur la voie publique doivent être pourvus"},{"id":"e2","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-2b5d804f324a3533c929530e","quote":"sur les parties avant et arrière de bandes alternées de couleur rouge et"},{"id":"e3","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-2b5d804f324a3533c929530e","quote":"blanche de 0,10 m de largeur au minimum et inclinées d’environ 45° par"},{"id":"e4","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-2b5d804f324a3533c929530e","quote":"Si le conteneur n’offre pas une surface d’au moins 1,00 m2 divisée en"},{"id":"e5","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-2b5d804f324a3533c929530e","quote":"8.2. Un signal D1 d’un diamètre minimal de 0,70 m, dont la flèche est"},{"id":"e6","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-2b5d804f324a3533c929530e","quote":"Un feu jaune-orange clignotant est placé au-dessus du signal D1."},{"id":"e7","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-2b5d804f324a3533c929530e","quote":"8.3. Le conteneur est disposé de manière à n’autoriser la circulation"},{"id":"e8","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-2e0535d7bea36be3f5554f05","quote":"8.5. Une inscription ou un panneau indiquant en jaune sur fond noir"},{"id":"e9","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-2e0535d7bea36be3f5554f05","quote":"8.6. Les dispositions des articles 8.1. à 8.3. ne sont pas applicables aux"},{"id":"e10","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-2e0535d7bea36be3f5554f05","quote":"conteneurs placés sur des aires de stationnement qui ne sont pas situées"},{"id":"e11","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-2b5d804f324a3533c929530e","quote":"vement égale à celle du conteneur, revêtu des mêmes bandes alternées,"},{"id":"e12","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-2b5d804f324a3533c929530e","quote":"8.4. L’article 4.2., 3°, b), est applicable lorsque le conteneur oblige les"},{"id":"e13","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-70e757faf10642c9b880ccfb","quote":"articles 7.1.1° et 8.1. et aux annexes au présent arrêté, sont munies de"},{"id":"e14","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-70e757faf10642c9b880ccfb","quote":"produits rétro-réfléchissants."},{"id":"e15","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-63e386793d173c824a48ba9a","quote":"opgeheven voor het Waalse Gewest bij BWG 2020-12-16/26, art. 72, 002; Inwerkingtreding : 01-03-2021"},{"id":"e16","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-70e9d5bce4b787b270be14a3","quote":"Art. 73. Dit besluit treedt in werking op 1 maart 2021."},{"id":"e17","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-f70259084ced33af36e87607","quote":"Het ministerieel besluit van 7 mei 1999 betreffende het signaleren van werken en verkeersbelemmeringen op de openbare weg wordt opgeheven."},{"id":"e18","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-a5189d61b69a91c56a96fb0a","quote":"Art. 13. Dit besluit treedt in werking de eerste dag van de tweede maand na die waarin het is bekendgemaakt in het Belgisch Staatsblad, met uitzondering van de artikelen 3 tot en met 7, die in werking treden de eerste dag van de vijfde maand na die waarin zij zijn bekendgemaakt in het Belgisch Staatsblad."}],"actor":{"text":"Whoever places a container (skip) on the public road: art. 8 names no responsible person; the actor is inferred from the subject of art. 8.1 (containers placed on the public road).","evidenceIds":["e1"]},"action":{"text":"Mark the container with red-white stripes front and rear, place a D1 sign with an amber flashing light on the side where traffic is allowed, place it so that traffic can pass on one side only, and show the yellow-on-black name and telephone number of the person responsible for the signalling on a side wall.","evidenceIds":["e1","e2","e5","e6","e7","e8"]},"conditions":[{"text":"Where the container forces pedestrians, cyclists and moped riders onto the carriageway, the corridor rule of art. 4.2.3 b) applies.","evidenceIds":["e12"]}],"exceptions":[{"text":"Arts. 8.1 to 8.3 do not apply to containers on parking areas not along the carriageway, or on places where they hinder neither drivers nor pedestrians.","evidenceIds":["e9","e10"]}],"timing":[{"text":"The Justel consolidation notes its repeal for the Walloon Region from 1 March 2021.","evidenceIds":["e15"]}],"quantities":[{"text":"Stripes at least 0.10 m wide at about 45°; where less than 1.00 m² can be striped or the stripes are under 0.50 m high, a striped panel at least 0.50 m high and about the container's width is fixed to it. Under art. 1.3.1, second paragraph, the red and white stripes of art. 8.1 are retroreflective (stated in lk-48ffbf0a-dade-4701-b3bd-83d016a97a3f).","evidenceIds":["e3","e4","e11","e13","e14"]},{"text":"D1 sign of at least 0.70 m diameter, arrow pointing down at about 45°.","evidenceIds":["e5"]}],"limitations":["Source: Official Gazette of 21 May 1999 (gazette-1999-05-21-works-signalling-annexes, archived PDF of the whole issue). The Poppler layout extraction prints the French and Dutch columns side by side on one line, so each quotation is a fragment of one column; both language versions are authentic. This is the wording as first published, not a consolidated text.","The Justel consolidation of the ministerial decree of 7 May 1999 (road-works-signalling-ministerial-decree-1999, text updated to 11 February 2021) shows the same wording with no later amendment, entry into force on 1 July 1999 and a repeal for the Walloon Region from 1 March 2021 (Walloon government decree of 16 December 2020, art. 72). Per the regulatory register, art. 55 of the Flemish traffic regulation of 19 July 2024 takes the place of art. 78 of the 1975 Road Code from 1 June 2027 and whether this ministerial decree survives in Flanders is unknown; no Brussels replacement is saved. Force in each region on 9 December 2026 was not verified.","Annexes 1 to 4 (additional panels, beacons, signalling devices and the barrier) are drawings that the text extraction does not capture; the types they define (for example type I or II of annex 2) must be read in the original images.","The archived PDF is a whole Gazette issue that also holds individual appointments and company notices with personal data (an earlier copy pinned in the risk register); nothing from those pages is used here.","Passage p-2e0535d7bea36be3f5554f05 (arts. 8.4-8.6) lies outside the assigned packages and is cited as context. Whether placing a container on the public road also needs a municipal permit for occupying the road is a municipal or regional matter not covered by this decree.","For Flie: a job record could note that a container stands on the public road and who is named on it, as the company's own entry.","LR5 improvement 2026-12-24: the actor is marked as inferred, art. 8 naming no responsible person (claude-w25-rev-a f1).","LR5 improvement 2026-12-24: the stripe quantity now states the art. 1.3.1 retroreflection requirement with a pointer to lk-48ffbf0a-dade-4701-b3bd-83d016a97a3f (claude-w25-rev-a f1), and the title and a timing claim note the Walloon repeal from 1 March 2021 (claude-w25-rev-a f2, claude-w25-rev-b f1).","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-03-01","evidenceIds":["e16","e17","e18"],"note":"Latest start among the parts stated: the repeal of the ministerial decree of 7 May 1999 for the Walloon Region, which the record states, applies from 1 March 2021 (arts. 72 and 73 of the Walloon government decree of 16 December 2020). The signalling rule itself is older: art. 8 applied from 1 July 1999 (art. 13: first day of the second month after publication on 21 May 1999) in the archived copies, which show no amendment of its wording, so it already applied before this date, then also in the Walloon Region. Whether the decree is still in force in the Flemish and Brussels-Capital Regions was not verified."},"applicationUntil":{"status":"UNKNOWN","note":"No end date in the archived text for the Flemish and Brussels-Capital Regions; repealed for the Walloon Region from 1 March 2021, save the transitional rule. The Justel copy stops at 11 February 2021; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f2c2d730-422b-4198-b29c-6b09e32a826c

- inputSha256: `b0653597c1e2b9ee5a9646859a97b776c655117ec998239fb1a460a5a6e832ec`
- dependencyDigests: `{}`
- passages: gazette-1999-05-21-works-signalling-annexes/p-a5af106413a10011a784f2ca (context), gazette-1999-05-21-works-signalling-annexes/p-2370dc931f62dac1d304ba39 (cited), gazette-1999-05-21-works-signalling-annexes/p-110b1d121225e73ac5693b8f (cited), gazette-1999-05-21-works-signalling-annexes/p-1890f7854f91c6503fef282d (cited), gazette-1999-05-21-works-signalling-annexes/p-de5c16a312d907ecb21857f5 (context), gazette-1999-05-21-works-signalling-annexes/p-287071603d125224bb44fc8b (context), gazette-1999-05-21-works-signalling-annexes/p-25112819795af3ee67e15fb5 (cited), gazette-1999-05-21-works-signalling-annexes/p-fee49b85d050e6f92a2c3c96 (context), road-works-signalling-ministerial-decree-1999/p-014272819fa285710ce01f69 (context), road-works-signalling-ministerial-decree-1999/p-63e386793d173c824a48ba9a (cited), road-works-signalling-ministerial-decree-1999/p-892c0176aadac9ec6fd7e0b9 (context), walloon-worksite-signalling-decree-2020/p-f70259084ced33af36e87607 (cited), walloon-worksite-signalling-decree-2020/p-70e9d5bce4b787b270be14a3 (cited), walloon-worksite-signalling-decree-2020/p-dd0a394e64a459594b089656 (context), walloon-worksite-signalling-decree-2020/p-2b557b142f8cfaa1ada797d5 (context), road-works-signalling-ministerial-decree-1999/p-453252e6a5562c611f3f53e4 (context), road-works-signalling-ministerial-decree-1999/p-a5189d61b69a91c56a96fb0a (cited), road-works-signalling-ministerial-decree-1999/p-d0d4966b031a62883b1dc4cb (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f2c2d730-422b-4198-b29c-6b09e32a826c","kind":"definition","title":"Ministerial decree of 7 May 1999 on signalling works, arts. 1.11, 2.1 and 2.2 (Gazette 21 May 1999; repealed for the Walloon Region from 1 March 2021): works are classed in six categories, categories 1 to 3 by the maximum authorised speed, the highest counting where a road carries several limits (1: motorways and roads above 90 km/h; 2: above 50 up to 90 km/h; 3: 50 km/h or less), and categories 4 to 6 by other criteria (4: off the carriageway but dangerous to pedestrians, cyclists and moped riders; 5: works between sunrise and nightfall with clear visibility up to about 200 m; 6: mobile works), and, within categories 1 to 3 (arts. 2 to 4; art. 6 applies the split to category 5 by reference), as strongly hindering (at least one lane or a lane's width taken) or hardly hindering","jurisdiction":"BE","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-2370dc931f62dac1d304ba39","quote":"1.11. Lorsque, sur une voie publique, différentes limitations de vitesse"},{"id":"e2","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-2370dc931f62dac1d304ba39","quote":"sont instaurées, la vitesse maximale autorisée la plus élevée est prise en"},{"id":"e3","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-2370dc931f62dac1d304ba39","quote":"Les chantiers sont classés en six catégories"},{"id":"e4","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-2370dc931f62dac1d304ba39","quote":"- tot de 1e categorie, de werken ingeplant op autosnelwegen en op"},{"id":"e5","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-2370dc931f62dac1d304ba39","quote":"la vitesse maximale autorisée est supérieure à 50 km/h, et inférieure ou"},{"id":"e6","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-2370dc931f62dac1d304ba39","quote":"la vitesse maximale autorisée est inférieure ou égale à 50 km/h;"},{"id":"e7","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-2370dc931f62dac1d304ba39","quote":"- à la 4ème catégorie, les chantiers établis en dehors de la chaussée,"},{"id":"e8","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-2370dc931f62dac1d304ba39","quote":"- à la 5ème catégorie, les chantiers exécutés entre le lever et la tombée"},{"id":"e9","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-110b1d121225e73ac5693b8f","quote":"- à la 6ème catégorie, les chantiers mobiles qui gênent momentané-"},{"id":"e10","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-1890f7854f91c6503fef282d","quote":"2.1. Chantiers gênant fortement la circulation."},{"id":"e11","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-1890f7854f91c6503fef282d","quote":"telle qu’au moins une bande, ou la largeur d’une bande de circulation"},{"id":"e12","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-25112819795af3ee67e15fb5","quote":"2.2. Chantiers gênant peu la circulation."},{"id":"e13","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-25112819795af3ee67e15fb5","quote":"sont établis en dehors de la chaussée mais qui influencent la circulation"},{"id":"e14","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-2370dc931f62dac1d304ba39","quote":"openbare wegen waar de maximum toegelaten snelheid hoger is dan"},{"id":"e15","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-63e386793d173c824a48ba9a","quote":"opgeheven voor het Waalse Gewest bij BWG 2020-12-16/26, art. 72, 002; Inwerkingtreding : 01-03-2021"},{"id":"e16","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-70e9d5bce4b787b270be14a3","quote":"Art. 73. Dit besluit treedt in werking op 1 maart 2021."},{"id":"e17","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-f70259084ced33af36e87607","quote":"Het ministerieel besluit van 7 mei 1999 betreffende het signaleren van werken en verkeersbelemmeringen op de openbare weg wordt opgeheven."},{"id":"e18","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-a5189d61b69a91c56a96fb0a","quote":"Art. 13. Dit besluit treedt in werking de eerste dag van de tweede maand na die waarin het is bekendgemaakt in het Belgisch Staatsblad, met uitzondering van de artikelen 3 tot en met 7, die in werking treden de eerste dag van de vijfde maand na die waarin zij zijn bekendgemaakt in het Belgisch Staatsblad."}],"actor":{"text":"Whoever signals works on the public road, who must determine the category that sets the required signalling.","evidenceIds":["e1","e3"]},"action":{"text":"Class the works in one of six categories, taking the highest authorised speed where a road carries several speed limits.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Category 1: works on motorways and on public roads where the maximum authorised speed is above 90 km/h.","evidenceIds":["e4","e14"]},{"text":"Category 2: above 50 km/h and at most 90 km/h; category 3: at most 50 km/h.","evidenceIds":["e5","e6"]},{"text":"Category 4: works outside the carriageway that are a danger for pedestrians, cyclists and riders of two-wheeled mopeds.","evidenceIds":["e7"]},{"text":"Category 5: works carried out between sunrise and nightfall when one can see clearly up to about 200 m; category 6: mobile works that hinder traffic briefly by their low speed or frequent stops.","evidenceIds":["e8","e9"]},{"text":"Strongly hindering works take, at any point, at least one traffic lane or the width of one lane from traffic on the carriageway; hardly hindering works take less, or stand outside the carriageway but influence its traffic.","evidenceIds":["e10","e11","e12","e13"]}],"timing":[{"text":"The Justel consolidation notes its repeal for the Walloon Region from 1 March 2021.","evidenceIds":["e15"]}],"quantities":[{"text":"Speed bands: above 90 km/h; above 50 up to 90 km/h; 50 km/h or less; visibility of about 200 m for category 5.","evidenceIds":["e4","e5","e6","e8","e14"]}],"limitations":["Source: Official Gazette of 21 May 1999 (gazette-1999-05-21-works-signalling-annexes, archived PDF of the whole issue). The Poppler layout extraction prints the French and Dutch columns side by side on one line, so each quotation is a fragment of one column; both language versions are authentic. This is the wording as first published, not a consolidated text.","The Justel consolidation of the ministerial decree of 7 May 1999 (road-works-signalling-ministerial-decree-1999, text updated to 11 February 2021) shows the same wording with no later amendment, entry into force on 1 July 1999 and a repeal for the Walloon Region from 1 March 2021 (Walloon government decree of 16 December 2020, art. 72). Per the regulatory register, art. 55 of the Flemish traffic regulation of 19 July 2024 takes the place of art. 78 of the 1975 Road Code from 1 June 2027 and whether this ministerial decree survives in Flanders is unknown; no Brussels replacement is saved. Force in each region on 9 December 2026 was not verified.","Annexes 1 to 4 (additional panels, beacons, signalling devices and the barrier) are drawings that the text extraction does not capture; the types they define (for example type I or II of annex 2) must be read in the original images.","The archived PDF is a whole Gazette issue that also holds individual appointments and company notices with personal data (an earlier copy pinned in the risk register); nothing from those pages is used here.","Passages p-2370dc931f62dac1d304ba39 and p-110b1d121225e73ac5693b8f (art. 1.11) lie outside the assigned packages and are cited as context; the strongly/hardly hindering split is quoted for category 1 and repeated in the same words for categories 2 and 3.","For Flie: a site record could carry, as the company's own entries, the works category, the signalling authorisation and the name and telephone number shown on the signalling panel; Flie should not decide the category, the distances or whether the signalling is sufficient, and the authorisation of the mayor or road authority may require more.","LR5 improvement 2026-12-24: the title now limits the strongly/hardly hindering split to categories 1 to 3, with category 5 by reference through art. 6 (claude-w25-rev-a f1, claude-w25-rev-b f1); categories 4 and 6 have their own sub-cases (arts. 5 and 7).","LR5 improvement 2026-12-24: the title now ties the highest authorised speed to categories 1 to 3 only, categories 4 to 6 resting on location, daylight and visibility, and mobility (claude-w25-rev-a f1), and the title and a timing claim note the Walloon repeal from 1 March 2021.","Research proposition reviewed by Opus against the saved texts, not validated; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-03-01","evidenceIds":["e16","e17","e18"],"note":"Latest start among the parts stated: the repeal of the ministerial decree of 7 May 1999 for the Walloon Region, which the record states, applies from 1 March 2021 (arts. 72 and 73 of the Walloon government decree of 16 December 2020). The signalling rule itself is older: arts. 1 and 2 applied from 1 July 1999 (art. 13: first day of the second month after publication on 21 May 1999), and arts. 3 to 7, which use the classes, from 1 October 1999 in the archived copies, which show no amendment of its wording, so it already applied before this date, then also in the Walloon Region. Whether the decree is still in force in the Flemish and Brussels-Capital Regions was not verified."},"applicationUntil":{"status":"UNKNOWN","note":"No end date in the archived text for the Flemish and Brussels-Capital Regions; repealed for the Walloon Region from 1 March 2021, save the transitional rule. The Justel copy stops at 11 February 2021; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f74d15f1-dd26-485a-b540-f56eba0b8d07

- inputSha256: `af3402384c13df8618f086927135e2e81896d164c87eea50221213efb4e6370f`
- dependencyDigests: `{"lk-452e9784-44b3-46c1-b228-00a94cebaa3a": "f1b0bdc7d50acf78a7dd7d477371dead77c5a4d7744f515e52c9f30c2b120072"}`
- passages: gazette-1999-05-21-works-signalling-annexes/p-2d82e6bc6c0281869adb73c7 (context), gazette-1999-05-21-works-signalling-annexes/p-6ae3b66b74e5c5141ee5f802 (cited), gazette-1999-05-21-works-signalling-annexes/p-358d5d5aeee477c8ed7d255b (context), gazette-1999-05-21-works-signalling-annexes/p-3c2e457e9d1161d6c5ca4977 (cited), gazette-1999-05-21-works-signalling-annexes/p-33665e62bddd6c5a99a1280e (cited), gazette-1999-05-21-works-signalling-annexes/p-b5181ad4f03523b5b29a6329 (cited), gazette-1999-05-21-works-signalling-annexes/p-abafdf72cefc4c0239451b28 (context), walloon-worksite-signalling-decree-2020/p-e0300e295946f19451555156 (context), walloon-worksite-signalling-decree-2020/p-bea96af5bada3677ddad4c53 (cited), walloon-worksite-signalling-decree-2020/p-5fe4e9e3c0092a901385962c (context), walloon-worksite-signalling-decree-2020/p-2b557b142f8cfaa1ada797d5 (context), walloon-worksite-signalling-decree-2020/p-f70259084ced33af36e87607 (cited), walloon-worksite-signalling-decree-2020/p-70e9d5bce4b787b270be14a3 (cited), walloon-worksite-signalling-decree-2020/p-dd0a394e64a459594b089656 (context), road-works-signalling-ministerial-decree-1999/p-014272819fa285710ce01f69 (context), road-works-signalling-ministerial-decree-1999/p-63e386793d173c824a48ba9a (cited), road-works-signalling-ministerial-decree-1999/p-892c0176aadac9ec6fd7e0b9 (context), road-works-signalling-ministerial-decree-1999/p-453252e6a5562c611f3f53e4 (context), road-works-signalling-ministerial-decree-1999/p-a5189d61b69a91c56a96fb0a (cited), road-works-signalling-ministerial-decree-1999/p-d0d4966b031a62883b1dc4cb (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f74d15f1-dd26-485a-b540-f56eba0b8d07","kind":"obligation","title":"Ministerial decree of 7 May 1999 on signalling works, art. 5.2 (category 4 works that do not force pedestrians, cyclists and moped riders off the pavement or cycle path; Gazette 21 May 1999; repealed for the Walloon Region from 1 March 2021, save the transitional rule of art. 73 of the Walloon government decree of 16 December 2020): the lighter signalling applies only if they keep a corridor of at least 1.00 m, otherwise art. 5.1 applies; works longer than about 20 m carry an A31 with additional panel about 50 m ahead, an annex 4 device across the width with at least one amber flashing light, a solid device or protective net where the level difference exceeds 0.20 m, otherwise cones at most 5 m apart and at least 0.40 m high, lateral lighting and F47 about 25 m beyond the end; works shorter than about 20 m are wholly fenced by a sufficiently rigid device or a protective net and lit","jurisdiction":"BE","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-6ae3b66b74e5c5141ee5f802","quote":"Art. 5. Chantiers de 4ème catégorie."},{"id":"e2","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-3c2e457e9d1161d6c5ca4977","quote":"5.2. L’emplacement du chantier n’oblige pas les piétons, les cyclistes"},{"id":"e3","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-3c2e457e9d1161d6c5ca4977","quote":"roues disposent d’un couloir d’au moins 1,00 m."},{"id":"e4","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-3c2e457e9d1161d6c5ca4977","quote":"De hierna vermelde signalisatie mag slechts geplaatst worden"},{"id":"e5","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-3c2e457e9d1161d6c5ca4977","quote":"Si ce n’est pas le cas, le chantier est signalé conformément à"},{"id":"e6","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-3c2e457e9d1161d6c5ca4977","quote":"5.2.1. Chantiers qui sont établis sur une distance de plus de 20 m"},{"id":"e7","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-3c2e457e9d1161d6c5ca4977","quote":"l’annexe 1 au présent arrêté, est placé à environ 50 m."},{"id":"e8","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-33665e62bddd6c5a99a1280e","quote":"un dispositif de l’annexe 4 au présent arrêté est placé sur toute la"},{"id":"e9","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-33665e62bddd6c5a99a1280e","quote":"largeur du chantier. Au moins un feu jaune-orange clignotant est placé"},{"id":"e10","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-33665e62bddd6c5a99a1280e","quote":"a) Lorsque la différence de niveau entre le chantier et l’endroit où les"},{"id":"e11","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-33665e62bddd6c5a99a1280e","quote":"trouvent, est de plus de 0,20 m, soit un dispositif suffisamment solide,"},{"id":"e12","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-33665e62bddd6c5a99a1280e","quote":"Si cette différence de niveau est inférieure à 0,20 m, il est fait usage"},{"id":"e13","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-33665e62bddd6c5a99a1280e","quote":"Ils sont espacés au maximum de 5 m."},{"id":"e14","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-33665e62bddd6c5a99a1280e","quote":"Ils ont une hauteur minimale de 0,40 m."},{"id":"e15","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-33665e62bddd6c5a99a1280e","quote":"b) La signalisation latérale est éclairée de manière adéquate au moyen"},{"id":"e16","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-33665e62bddd6c5a99a1280e","quote":"c) Le signal F47 est placé à 25 m environ au-delà de la fin du chantier"},{"id":"e17","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-b5181ad4f03523b5b29a6329","quote":"5.2.2. Chantiers qui sont établis sur une distance de moins de 20 m"},{"id":"e18","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-b5181ad4f03523b5b29a6329","quote":"environ : tout le chantier est balisé soit par un dispositif suffisamment"},{"id":"e19","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-b5181ad4f03523b5b29a6329","quote":"rigide, soit par un filet de protection, et éclairé de manière adéquate au"},{"id":"e20","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-bea96af5bada3677ddad4c53","quote":"16 DECEMBER 2020. - Besluit van de Waalse Regering betreffende het signaleren van werken"},{"id":"e21","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-f70259084ced33af36e87607","quote":"Het ministerieel besluit van 7 mei 1999 betreffende het signaleren van werken en verkeersbelemmeringen op de openbare weg wordt opgeheven."},{"id":"e22","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-70e9d5bce4b787b270be14a3","quote":"Art. 73. Dit besluit treedt in werking op 1 maart 2021."},{"id":"e23","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-70e9d5bce4b787b270be14a3","quote":"Bij wijze van overgangsmaatregel kunnen voor de toelatingen die overeenkomstig artikel 78.1.1. van de Wegcode of artikel 10, § 2, van het decreet van 19 december 2007 zijn afgeleverd vóór de inwerkingtreding van dit besluit, de signalisatie van werken, met uitzondering van werken van 1e categorie, worden geplaatst overeenkomstig het ministerieel besluit van 7 mei 1999"},{"id":"e24","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-63e386793d173c824a48ba9a","quote":"opgeheven voor het Waalse Gewest bij BWG 2020-12-16/26, art. 72, 002; Inwerkingtreding : 01-03-2021"},{"id":"e25","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-a5189d61b69a91c56a96fb0a","quote":"Art. 13. Dit besluit treedt in werking de eerste dag van de tweede maand na die waarin het is bekendgemaakt in het Belgisch Staatsblad, met uitzondering van de artikelen 3 tot en met 7, die in werking treden de eerste dag van de vijfde maand na die waarin zij zijn bekendgemaakt in het Belgisch Staatsblad."},{"id":"e26","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-63e386793d173c824a48ba9a","quote":"Publicatie: 21 mei 1999"}],"actor":{"text":"Whoever signals category 4 works (outside the carriageway but dangerous for pedestrians, cyclists and moped riders) where art. 5.2 applies. In the Walloon Region only under the transitional rule of art. 73, second paragraph, of the Walloon government decree of 16 December 2020 (see the territorial condition).","evidenceIds":["e1","e2","e21","e23"]},"action":{"text":"Place the signalling of art. 5.2.1 or 5.2.2, according to the length of the works.","evidenceIds":["e6","e17"]},"conditions":[{"text":"Art. 5.2 applies where the works do not force pedestrians, cyclists and riders of two-wheeled mopeds to leave the pavement or cycle path; its signalling may be used only if they keep a corridor of at least 1.00 m, otherwise the works are signalled under art. 5.1.","evidenceIds":["e2","e3","e4","e5"]},{"text":"Works over more than about 20 m (art. 5.2.1): A31 with additional panel about 50 m ahead; an annex 4 device across the whole width of the works with at least one amber flashing light; where the level difference to the users' path exceeds 0.20 m a sufficiently solid device or protective net over the whole length, below 0.20 m type II annex 2 cones; lateral signalling adequately lit with white or yellowish lamps; F47 about 25 m beyond the end or after the last beacon.","evidenceIds":["e6","e7","e8","e9","e10","e11","e12","e15","e16"]},{"text":"Works over less than about 20 m (art. 5.2.2): the whole works are fenced by a sufficiently rigid device or a protective net and adequately lit with white or yellowish lamps.","evidenceIds":["e17","e18","e19"]},{"text":"Territorial scope: the Walloon government decree of 16 December 2020 repeals this ministerial decree (art. 72) from 1 March 2021 (art. 73, first paragraph); the Justel consolidation records the repeal for the Walloon Region. In the Walloon Region the rule therefore applies from that date only under the transitional rule of art. 73, second paragraph: for authorisations issued before 1 March 2021 under art. 78.1.1 of the Road Code or art. 10, § 2, of the decree of 19 December 2007, the signalling of works other than category 1 works may still be placed under this ministerial decree. Force in the Flemish and Brussels-Capital Regions on the current date was not verified.","evidenceIds":["e20","e21","e22","e23","e24"]}],"timing":[{"text":"Arts. 3 to 7, which hold this rule, entered into force on 1 October 1999: they enter into force on the first day of the fifth month after the month of their publication in the Gazette of 21 May 1999, the rest of the decree on the first day of the second month, 1 July 1999 (art. 13).","evidenceIds":["e25","e26"]}],"quantities":[{"text":"Corridor kept for the users at least 1.00 m; length threshold about 20 m; for longer works A31 about 50 m ahead, cones at most 5 m apart and at least 0.40 m high, F47 about 25 m beyond the end.","evidenceIds":["e3","e6","e7","e13","e14","e16"]}],"limitations":["Source: Official Gazette of 21 May 1999 (gazette-1999-05-21-works-signalling-annexes, archived PDF of the whole issue). The Poppler layout extraction prints the French and Dutch columns side by side on one line, so each quotation is a fragment of one column; both language versions are authentic. This is the wording as first published, not a consolidated text.","The Justel consolidation of the ministerial decree of 7 May 1999 (road-works-signalling-ministerial-decree-1999, text updated to 11 February 2021) shows the same wording with no later amendment, entry into force on 1 July 1999 for the decree as a whole (arts. 3 to 7, which hold this rule, on 1 October 1999 under art. 13; see the timing) and a repeal for the Walloon Region from 1 March 2021 (Walloon government decree of 16 December 2020, art. 72). Per the regulatory register, art. 55 of the Flemish traffic regulation of 19 July 2024 takes the place of art. 78 of the 1975 Road Code from 1 June 2027 and whether this ministerial decree survives in Flanders is unknown; no Brussels replacement is saved. Force in each region on 9 December 2026 was not verified.","Art. 73, second paragraph, of the Walloon government decree of 16 December 2020 (walloon-worksite-signalling-decree-2020) lets the signalling of works other than category 1 works under authorisations issued before 1 March 2021 (Road Code art. 78.1.1 or art. 10, § 2, of the decree of 19 December 2007) still be placed under this decree; see lk-f684bb25-24b0-442d-81e4-9f1528aacaf9.","Annexes 1 to 4 (additional panels, beacons, signalling devices and the barrier) are drawings that the text extraction does not capture; the types they define (for example type I or II of annex 2) must be read in the original images.","The archived PDF is a whole Gazette issue that also holds individual appointments and company notices with personal data (an earlier copy pinned in the risk register); nothing from those pages is used here.","The yellow-on-black name and telephone panel of category 4 works (about 30 m, letters at least 0.06 m) is stated in lk-00efb3a4-c598-43e2-b6bb-e27906eea4d5; art. 6.4 applies art. 5 to category 5 daylight works off the carriageway without the lighting duty (lk-76337821-244e-43b9-8ee9-336b82f17a63).","For Flie: a site record could carry, as the company's own entries, the works category, the signalling authorisation and the name and telephone number shown on the signalling panel; Flie should not decide the category, the distances or whether the signalling is sufficient, and the authorisation of the mayor or road authority may require more.","LR5 improvement 2026-12-24: split from the compound record lk-94099822-b5fb-4d1f-b7ff-c38e33ac50ca, which two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-da3b7a633a032ff694971f8c) found joined independently amendable rules with their own triggers; this record states the art. 5.2 regime (users need not leave the pavement or cycle path), with arts. 5.2.1 and 5.2.2 tied to it (claude-w25-rev-a f2); art. 5.1 is in lk-452e9784-44b3-46c1-b228-00a94cebaa3a and art. 5.3 in lk-9e8f9663-f660-440e-8e85-dfc5b3e7546c. Quotations re-checked against the archived Gazette text.","LR5 improvement 2026-12-24: after two Opus final reviews (claude-w25-rev-a f1 and f2, claude-w25-rev-b f1, package lp-9918b76082176e23948a22a2), the Walloon repeal from 1 March 2021 (arts. 72 and 73 of the archived Walloon government decree of 16 December 2020) with its art. 73, second paragraph, transitional rule is stated in the title, actor and a territorial condition, and the commencement of arts. 3 to 7 on 1 October 1999 (art. 13) is given in the timing and the Justel limitation. Quotations re-checked against the archived texts.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-94099822-b5fb-4d1f-b7ff-c38e33ac50ca","evidenceIds":["e2"],"note":"Atomic successor: art. 5.2 (users need not leave the pavement or cycle path), with 5.2.1 and 5.2.2."},{"type":"DEPENDS_ON","target":"lk-452e9784-44b3-46c1-b228-00a94cebaa3a","evidenceIds":["e5"],"note":"Without a corridor of at least 1.00 m the works are signalled under art. 5.1, stated in the target."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-03-01","evidenceIds":["e22","e21","e25"],"note":"Latest start among the parts stated: the repeal of the ministerial decree of 7 May 1999 for the Walloon Region, which the record states, applies from 1 March 2021 (arts. 72 and 73 of the Walloon government decree of 16 December 2020). The signalling rule itself is older: arts. 3 to 7 have applied since 1 October 1999 (art. 13: first day of the fifth month after publication on 21 May 1999) in the archived copies, which show no amendment of its wording, so it already applied before this date, then also in the Walloon Region. Whether the decree is still in force in the Flemish and Brussels-Capital Regions was not verified."},"applicationUntil":{"status":"UNKNOWN","note":"No end date in the archived text for the Flemish and Brussels-Capital Regions; repealed for the Walloon Region from 1 March 2021, save the transitional rule. The Justel copy stops at 11 February 2021; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f80510ad-fb4d-4aad-9b72-1e4fd31efd9c

- inputSha256: `06836de5b12b06a4d05d8d387cb885e91ddfcfca397b1dee72e4b21be2223214`
- dependencyDigests: `{}`
- passages: gazette-1999-05-21-works-signalling-annexes/p-5fb78e4aabd41adbba7c7986 (context), gazette-1999-05-21-works-signalling-annexes/p-e7c965988ff729d493b9bad5 (cited), gazette-1999-05-21-works-signalling-annexes/p-29eacceba3dda7c1ce469a24 (context), gazette-1999-05-21-works-signalling-annexes/p-a5af106413a10011a784f2ca (context), gazette-1999-05-21-works-signalling-annexes/p-2370dc931f62dac1d304ba39 (cited), gazette-1999-05-21-works-signalling-annexes/p-110b1d121225e73ac5693b8f (context), gazette-1999-05-21-works-signalling-annexes/p-26b5d3a4b167b4d65171631b (context), gazette-1999-05-21-works-signalling-annexes/p-23aa6f252b711503fac6d435 (cited), gazette-1999-05-21-works-signalling-annexes/p-5e3eb4f14cb9ba3f295718ef (cited), gazette-1999-05-21-works-signalling-annexes/p-1a298527228db7e6bd4c7a08 (cited), gazette-1999-05-21-works-signalling-annexes/p-f3114b3d29009e609fb30c25 (cited), gazette-1999-05-21-works-signalling-annexes/p-2d82e6bc6c0281869adb73c7 (context), walloon-worksite-signalling-decree-2020/p-e0300e295946f19451555156 (context), walloon-worksite-signalling-decree-2020/p-bea96af5bada3677ddad4c53 (cited), walloon-worksite-signalling-decree-2020/p-5fe4e9e3c0092a901385962c (context), walloon-worksite-signalling-decree-2020/p-2b557b142f8cfaa1ada797d5 (context), walloon-worksite-signalling-decree-2020/p-f70259084ced33af36e87607 (cited), walloon-worksite-signalling-decree-2020/p-70e9d5bce4b787b270be14a3 (cited), walloon-worksite-signalling-decree-2020/p-dd0a394e64a459594b089656 (context), road-works-signalling-ministerial-decree-1999/p-014272819fa285710ce01f69 (context), road-works-signalling-ministerial-decree-1999/p-63e386793d173c824a48ba9a (cited), road-works-signalling-ministerial-decree-1999/p-892c0176aadac9ec6fd7e0b9 (context), road-works-signalling-ministerial-decree-1999/p-453252e6a5562c611f3f53e4 (context), road-works-signalling-ministerial-decree-1999/p-a5189d61b69a91c56a96fb0a (cited), road-works-signalling-ministerial-decree-1999/p-d0d4966b031a62883b1dc4cb (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f80510ad-fb4d-4aad-9b72-1e4fd31efd9c","kind":"obligation","title":"Ministerial decree of 7 May 1999 on signalling works, art. 4.2 (category 3 works that hardly hinder traffic, roads of at most 50 km/h; Gazette 21 May 1999; repealed for the Walloon Region from 1 March 2021, save the transitional rule of art. 73 of the Walloon government decree of 16 December 2020): A31 about 150 m before the works (the distance may be adapted to the layout, the A31 then completed by a type I additional panel), optional F79-F85 signs, a 30 km/h C43 where the layout requires it, and optionally the type I annex 3 device; an annex 4 device with at least three amber flashing lights at most 1.00 m apart, topped by a D1 sign with its lower edge at least 1.50 m above the ground and an amber flashing light only where at least part of the works is on the carriageway; type II annex 2 lateral beacons at most 30 m apart lit with white or yellowish lamps (cones at least 0.40 m high); a corridor of at least 1.50 m or 2 m (exceptionally 1 m) where pedestrians, cyclists and moped riders must use the carriageway; F47 at most 25 m beyond the end","jurisdiction":"BE","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-e7c965988ff729d493b9bad5","quote":"Art. 4. Chantiers de 3ème catégorie."},{"id":"e2","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-2370dc931f62dac1d304ba39","quote":"- à la 3ème catégorie, les chantiers établis sur les voies publiques où"},{"id":"e3","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-2370dc931f62dac1d304ba39","quote":"la vitesse maximale autorisée est inférieure ou égale à 50 km/h;"},{"id":"e4","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-23aa6f252b711503fac6d435","quote":"4.2. Chantiers gênant peu la circulation."},{"id":"e5","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-23aa6f252b711503fac6d435","quote":"telle que moins d’une bande ou moins de la largeur d’une bande de"},{"id":"e6","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-23aa6f252b711503fac6d435","quote":"sont établis en dehors de la chaussée mais qui influencent la circulation"},{"id":"e7","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-23aa6f252b711503fac6d435","quote":"a) Le signal A31 est placé à environ 150 m du dispositif placé à"},{"id":"e8","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-5e3eb4f14cb9ba3f295718ef","quote":"Cette distance peut être adaptée à la disposition des lieux; dans ce"},{"id":"e9","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-5e3eb4f14cb9ba3f295718ef","quote":"cas, ce signal est complété par un panneau additionnel du type I de"},{"id":"e10","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-5e3eb4f14cb9ba3f295718ef","quote":"b) Il peut être fait usage de signaux du modèle F79 à F85."},{"id":"e11","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-5e3eb4f14cb9ba3f295718ef","quote":"c) Si la disposition des lieux l’exige, un signal C43 limitant la vitesse"},{"id":"e12","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-5e3eb4f14cb9ba3f295718ef","quote":"à 30 km/h peut être placé."},{"id":"e13","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-5e3eb4f14cb9ba3f295718ef","quote":"d) Le dispositif du type I de l’annexe 3 au présent arrêté peut être"},{"id":"e14","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-5e3eb4f14cb9ba3f295718ef","quote":"placé. Dans ce cas, les signaux A31 et C43 sont incorporés dans ce"},{"id":"e15","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-5e3eb4f14cb9ba3f295718ef","quote":"Un dispositif de l’annexe 4 au présent arrêté est placé au début du"},{"id":"e16","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-5e3eb4f14cb9ba3f295718ef","quote":"Si une partie du chantier au moins est aménagée sur la chaussée, un"},{"id":"e17","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-5e3eb4f14cb9ba3f295718ef","quote":"signal D1 dont la flèche est inclinée à environ 45° vers le sol est placé"},{"id":"e18","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-5e3eb4f14cb9ba3f295718ef","quote":"au-dessus du dispositif; son bord inférieur se trouve au moins à 1,50 m"},{"id":"e19","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-5e3eb4f14cb9ba3f295718ef","quote":"du sol. Un feu jaune-orange clignotant est placé au-dessus de ce signal."},{"id":"e20","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-1a298527228db7e6bd4c7a08","quote":"sont fixés à une distance maximale de 1,00 m l’un de l’autre. Le nombre"},{"id":"e21","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-1a298527228db7e6bd4c7a08","quote":"de feux ne peut être inférieur à trois."},{"id":"e22","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-1a298527228db7e6bd4c7a08","quote":"Le dispositif peut être remplacé ou complété par un dispositif du"},{"id":"e23","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-1a298527228db7e6bd4c7a08","quote":"type I de l’annexe 3 au présent arrêté sur lequel le signal D1 est apposé."},{"id":"e24","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-1a298527228db7e6bd4c7a08","quote":"a) Le balisage latéral est réalisé par un des dispositifs du type II de"},{"id":"e25","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-1a298527228db7e6bd4c7a08","quote":"S’il est fait usage de cônes de trafic, ils ont une hauteur minimale de"},{"id":"e26","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-1a298527228db7e6bd4c7a08","quote":"Ces dispositifs de balisage sont espacés au maximum de 30 m; ils"},{"id":"e27","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-1a298527228db7e6bd4c7a08","quote":"sont pourvus d’un éclairage réalisé au moyen de lampes de couleur"},{"id":"e28","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-1a298527228db7e6bd4c7a08","quote":"blanche ou jaunâtre."},{"id":"e29","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-1a298527228db7e6bd4c7a08","quote":"b) Si l’emplacement du chantier oblige les piétons et les conducteurs"},{"id":"e30","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-1a298527228db7e6bd4c7a08","quote":"de bicyclettes et de cyclomoteurs à deux roues de quitter le trottoir ou"},{"id":"e31","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-1a298527228db7e6bd4c7a08","quote":"la piste cyclable et de circuler sur la chaussée, un couloir est aménagé"},{"id":"e32","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-1a298527228db7e6bd4c7a08","quote":"- d’au moins 1,50 m lorsqu’une seule de ces catégories d’usagers doit"},{"id":"e33","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-f3114b3d29009e609fb30c25","quote":"- d’au moins 2 m lorsque tant les piétons que les cyclistes et les"},{"id":"e34","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-f3114b3d29009e609fb30c25","quote":"Lorsque dans des circonstances exceptionnelles des lieux, cela n’est pas"},{"id":"e35","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-f3114b3d29009e609fb30c25","quote":"possible, la largeur du couloir peut être réduite à 1 m."},{"id":"e36","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-f3114b3d29009e609fb30c25","quote":"Dans ce cas :"},{"id":"e37","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-f3114b3d29009e609fb30c25","quote":"est réalisé et éclairé conformément aux dispositions du a) ci-dessus;"},{"id":"e38","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-f3114b3d29009e609fb30c25","quote":"réalisé sur toute la longueur, soit par un dispositif suffisamment rigide,"},{"id":"e39","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-f3114b3d29009e609fb30c25","quote":"soit par un filet de protection, et éclairé de manière adéquate."},{"id":"e40","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-f3114b3d29009e609fb30c25","quote":"a) Le signal F47 et les signaux de fin d’interdiction sont placés à 25 m"},{"id":"e41","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-f3114b3d29009e609fb30c25","quote":"au maximum au-delà de la fin du chantier ou après le dernier dispositif"},{"id":"e42","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-bea96af5bada3677ddad4c53","quote":"16 DECEMBER 2020. - Besluit van de Waalse Regering betreffende het signaleren van werken"},{"id":"e43","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-f70259084ced33af36e87607","quote":"Het ministerieel besluit van 7 mei 1999 betreffende het signaleren van werken en verkeersbelemmeringen op de openbare weg wordt opgeheven."},{"id":"e44","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-70e9d5bce4b787b270be14a3","quote":"Art. 73. Dit besluit treedt in werking op 1 maart 2021."},{"id":"e45","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-70e9d5bce4b787b270be14a3","quote":"Bij wijze van overgangsmaatregel kunnen voor de toelatingen die overeenkomstig artikel 78.1.1. van de Wegcode of artikel 10, § 2, van het decreet van 19 december 2007 zijn afgeleverd vóór de inwerkingtreding van dit besluit, de signalisatie van werken, met uitzondering van werken van 1e categorie, worden geplaatst overeenkomstig het ministerieel besluit van 7 mei 1999"},{"id":"e46","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-63e386793d173c824a48ba9a","quote":"opgeheven voor het Waalse Gewest bij BWG 2020-12-16/26, art. 72, 002; Inwerkingtreding : 01-03-2021"},{"id":"e47","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-a5189d61b69a91c56a96fb0a","quote":"Art. 13. Dit besluit treedt in werking de eerste dag van de tweede maand na die waarin het is bekendgemaakt in het Belgisch Staatsblad, met uitzondering van de artikelen 3 tot en met 7, die in werking treden de eerste dag van de vijfde maand na die waarin zij zijn bekendgemaakt in het Belgisch Staatsblad."},{"id":"e48","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-63e386793d173c824a48ba9a","quote":"Publicatie: 21 mei 1999"}],"actor":{"text":"Whoever signals category 3 works (public roads where the maximum authorised speed is at most 50 km/h) that hardly hinder traffic. In the Walloon Region only under the transitional rule of art. 73, second paragraph, of the Walloon government decree of 16 December 2020 (see the territorial condition).","evidenceIds":["e1","e2","e3","e4","e43","e45"]},"action":{"text":"Place the advance, start, lateral and end signalling of art. 4.2.","evidenceIds":["e7","e15","e24","e40"]},"conditions":[{"text":"Territorial scope: the Walloon government decree of 16 December 2020 repeals this ministerial decree (art. 72) from 1 March 2021 (art. 73, first paragraph); the Justel consolidation records the repeal for the Walloon Region. In the Walloon Region the rule therefore applies from that date only under the transitional rule of art. 73, second paragraph: for authorisations issued before 1 March 2021 under art. 78.1.1 of the Road Code or art. 10, § 2, of the decree of 19 December 2007, the signalling of works other than category 1 works may still be placed under this ministerial decree. Force in the Flemish and Brussels-Capital Regions on the current date was not verified.","evidenceIds":["e42","e43","e44","e45","e46"]},{"text":"Hardly hindering works take, at any point, less than one lane or less than the width of one lane from traffic on the carriageway, or stand outside the carriageway but influence its traffic (art. 4.2).","evidenceIds":["e4","e5","e6"]},{"text":"The A31 distance may be adapted to the layout of the place; the A31 sign is then completed by a type I additional panel of annex 1 (art. 4.2.1 a). Signs of models F79 to F85 may be used (art. 4.2.1 b). A C43 sign limiting the speed to 30 km/h may be placed where the layout of the place requires it (art. 4.2.1 c). The type I device of annex 3 may be placed, the A31 and C43 signs then being incorporated in it (art. 4.2.1 d).","evidenceIds":["e7","e8","e9","e10","e11","e12","e13","e14"]},{"text":"The D1 sign with its arrow at about 45° towards the ground, its lower edge at least 1.50 m above the ground and an amber flashing light above it is placed above the start device only if at least part of the works is laid out on the carriageway (art. 4.2.2).","evidenceIds":["e16","e17","e18","e19"]},{"text":"The annex 4 device may be replaced or completed by the type I device of annex 3 carrying the D1 sign (art. 4.2.2).","evidenceIds":["e22","e23"]},{"text":"Where the works force pedestrians and riders of bicycles and two-wheeled mopeds to leave the pavement or cycle path and use the carriageway, a corridor is laid out along the works (art. 4.2.3 b). 'Dans ce cas' / 'In dit geval' (in that case) the separation between these users and other traffic is made and lit as the lateral signalling of a), and the separation from the works is made over the whole length by a sufficiently rigid device or a protective net and adequately lit; the text places these rules after the 1 m reduction and does not say whether 'that case' is every corridor or only that reduction.","evidenceIds":["e29","e30","e31","e36","e37","e38","e39"]}],"exceptions":[{"text":"Where in exceptional circumstances of the place the corridor width cannot be kept, it may be reduced to 1 m (art. 4.2.3 b).","evidenceIds":["e34","e35"]}],"timing":[{"text":"Art. 4 entered into force on 1 October 1999: arts. 3 to 7 enter into force on the first day of the fifth month after the month of their publication in the Gazette of 21 May 1999, the rest of the decree on the first day of the second month, 1 July 1999 (art. 13).","evidenceIds":["e47","e48"]}],"quantities":[{"text":"A31 about 150 m from the device placed where the works begin.","evidenceIds":["e7"]},{"text":"Start device (annex 4): amber flashing lights over the whole width of the barrier at most 1.00 m apart, at least three; where a D1 sign is required (see the conditions), its lower edge at least 1.50 m above the ground.","evidenceIds":["e15","e18","e20","e21"]},{"text":"Lateral signalling with one of the type II devices of annex 2, at most 30 m apart and lit with white or yellowish lamps; traffic cones, if used, at least 0.40 m high.","evidenceIds":["e24","e25","e26","e27","e28"]},{"text":"Corridor at least 1.50 m where only one of these categories of users must use it, at least 2 m where pedestrians, cyclists and moped riders must all use it.","evidenceIds":["e32","e33"]},{"text":"F47 and end-of-prohibition signs at most 25 m beyond the end of the works or after the last beacon.","evidenceIds":["e40","e41"]}],"limitations":["Source: Official Gazette of 21 May 1999 (gazette-1999-05-21-works-signalling-annexes, archived PDF of the whole issue). The Poppler layout extraction prints the French and Dutch columns side by side on one line, so each quotation is a fragment of one column; both language versions are authentic. This is the wording as first published, not a consolidated text.","The Justel consolidation of the ministerial decree of 7 May 1999 (road-works-signalling-ministerial-decree-1999, text updated to 11 February 2021) shows the same wording with no later amendment, entry into force on 1 July 1999 for the decree as a whole (arts. 3 to 7 on 1 October 1999 under art. 13; see the timing) and a repeal for the Walloon Region from 1 March 2021. Per the regulatory register, art. 55 of the Flemish traffic regulation of 19 July 2024 takes the place of art. 78 of the 1975 Road Code from 1 June 2027 and whether this ministerial decree survives in Flanders is unknown; no Brussels replacement is saved. Force in each region on the current date was not verified. The jurisdiction field stays BE because it takes one value; the Walloon position is stated in the title, actor and territorial condition.","Annexes 1 to 4 (additional panels, beacons, signalling devices and the barrier) are drawings that the text extraction does not capture; the types they define (for example type I or II of annex 2) must be read in the original images.","The archived PDF is a whole Gazette issue that also holds individual appointments and company notices with personal data (an earlier copy pinned in the risk register); nothing from those pages is used here.","Passage p-2370dc931f62dac1d304ba39 (the category definitions of art. 1) lies outside the assigned packages and is cited as context. Art. 1 also says that where different speed limits apply on a road the highest is used to set the category. The name and telephone panel at most 30 m beyond the end (art. 4.2.4 b) is held in lk-5f1676d3-256b-46be-a49b-90427d0fef67 and is not restated here; the art. 4.1 rules for works that strongly hinder traffic are in lk-3542c389-c084-4df9-a32a-0d201cca37d3. Art. 6.3 applies art. 4 to category 5 daylight works on these roads (lk-76337821-244e-43b9-8ee9-336b82f17a63).","For Flie: a site record could carry, as the company's own entries, the works category, the signalling authorisation and the name and telephone number shown on the signalling panel; Flie should not decide the category, the distances or whether the signalling is sufficient, and the authorisation of the mayor or road authority may require more.","LR5 improvement 2026-12-24: split from the compound record lk-ff0353e4-f795-433e-9056-a28b80085b23, which two Opus final reviews (claude-w25-rev-a f1 and claude-w25-rev-b f1, package lp-9918b76082176e23948a22a2) found joined the art. 4.1 and art. 4.2 regimes with their own triggers and signalling sets; this record states the art. 4.2 signalling of hardly hindering category 3 works, with the D1 sign only where part of the works is on the carriageway and the corridor of art. 4.2.3 b; the art. 4.1 rules are in lk-3542c389-c084-4df9-a32a-0d201cca37d3. It also cites the archived Walloon government decree of 16 December 2020 (arts. 72 and 73) instead of calling it unarchived (claude-w25-rev-a f2, claude-w25-rev-b f2), adds the elements the original omitted (claude-w25-rev-a f3, claude-w25-rev-b f3) and gives 1 October 1999 as the commencement of art. 4 (claude-w25-rev-a f4). Quotations re-checked against the archived texts.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-ff0353e4-f795-433e-9056-a28b80085b23","evidenceIds":["e4"],"note":"Atomic successor: art. 4.2 (category 3 works that hardly hinder traffic)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-03-01","evidenceIds":["e44","e43","e47"],"note":"Latest start among the parts stated: the repeal of the ministerial decree of 7 May 1999 for the Walloon Region, which the record states, applies from 1 March 2021 (arts. 72 and 73 of the Walloon government decree of 16 December 2020). The signalling rule itself is older: arts. 3 to 7 have applied since 1 October 1999 (art. 13: first day of the fifth month after publication on 21 May 1999) in the archived copies, which show no amendment of its wording, so it already applied before this date, then also in the Walloon Region. Whether the decree is still in force in the Flemish and Brussels-Capital Regions was not verified."},"applicationUntil":{"status":"UNKNOWN","note":"No end date in the archived text for the Flemish and Brussels-Capital Regions; repealed for the Walloon Region from 1 March 2021, save the transitional rule. The Justel copy stops at 11 February 2021; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-148a1311-5c8a-4a7a-8354-1384b5675788

- inputSha256: `b64d0c39411c2f7ca634df6952d59f6618b4dd810cf0d7707dfcf3ace76d4b6a`
- dependencyDigests: `{}`
- passages: gazette-2025-04-29-codt-r-iv-1-1/p-d20cb55f6942716c07fc29e0 (context), gazette-2025-04-29-codt-r-iv-1-1/p-f96512b5e0e375bbdfa7fc53 (cited), gazette-2025-04-29-codt-r-iv-1-1/p-bb75009463a6ed7e01954542 (context), gazette-2025-04-29-codt-r-iv-1-1/p-db7958dccc94889f3bb6142e (context), gazette-2025-04-29-codt-r-iv-1-1/p-10683a9cccc0438d9f27f8ff (cited), gazette-2025-04-29-codt-r-iv-1-1/p-6f266f555cdf152b9d260ab3 (context), gazette-2025-04-29-codt-r-iv-1-1/p-7941befad215c45d62493969 (context), gazette-2025-04-29-codt-r-iv-1-1/p-ed16b4f394ed0b58a38753cd (cited), gazette-2025-04-29-codt-r-iv-1-1/p-98ea961f61093908f58bda7f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-148a1311-5c8a-4a7a-8354-1384b5675788","kind":"reference","title":"Walloon CoDT art. R.IV.1-1 (as replaced by the decree of 10 April 2025, in force 1 May 2025): acts and works exempt from a planning permit remain subject to the Walloon energy performance of buildings (PEB) decree of 28 November 2013 and its implementing decrees, as that decree provides","jurisdiction":"BE-WAL","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-f96512b5e0e375bbdfa7fc53","quote":"Les actes et travaux dispensés de permis ne préjudicient pas à l’application du décret du 28 novembre 2013 relatif"},{"id":"e2","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-f96512b5e0e375bbdfa7fc53","quote":"à la performance énergétique des bâtiments et de ses arrêtés d’exécution conformément aux dispositions de ce décret ;"},{"id":"e3","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-10683a9cccc0438d9f27f8ff","quote":"De handelingen en werken die zijn vrijgesteld van vergunningen doen geen afbreuk aan de toepassing van het"},{"id":"e4","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-10683a9cccc0438d9f27f8ff","quote":"decreet van 28 november 2013 betreffende de energieprestatie van gebouwen en zijn uitvoeringsbesluiten overeen-"},{"id":"e5","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-ed16b4f394ed0b58a38753cd","quote":"Art. 7. Le présent arrêté entre en vigueur le 1er mai 2025."}],"actor":{"text":"Whoever carries out acts and works exempt from a planning permit under the nomenclature of art. R.IV.1-1.","evidenceIds":["e1","e3"]},"action":{"text":"The permit exemption does not set aside the PEB decree of 28 November 2013 and its implementing decrees, which apply in accordance with their own provisions.","evidenceIds":["e1","e2","e3","e4"]},"timing":[{"text":"The decree entered into force on 1 May 2025 (art. 7).","evidenceIds":["e5"]}],"limitations":["Source: Official Gazette of 29 April 2025 (whole issue, archived PDF), Walloon government decree of 10 April 2025 replacing art. R.IV.1-1 of the CoDT regulatory part (French text from p. 45480, Dutch translation from p. 45520). The French nomenclature table does not extract as text from this Gazette copy; since the follow-up of 10 December 2026 its rows are read from the Wallex consolidation `walloon-codt-r-iv-1-1-nomenclature-wallex-2025` (table v.41.2, 'version applicable à partir du 1er mai 2025', to which Wallex's consolidation in force from 1 October 2026 links), not from the authentic Gazette table, which was not compared row by row. Later amendments of art. R.IV.1-1 and force on 9 December 2026 were not verified; the German-speaking Community has its own text, not covered.","Which PEB duties apply to a permit-exempt work (for example a renovation without permit) depends on the PEB decree itself, which is not read here; see the regulatory register entry for energy performance.","The same Gazette issue carries unrelated notices (fisheries, Lotto rules, nuclear control, personnel, Constitutional Court, company meetings and justice-of-the-peace protection orders with personal data); nothing from them is quoted here.","For Flie: a permit-exempt Walloon job is not automatically free of PEB paperwork; any PEB checklist per site stays company-entered information, without a rule built on this proposition.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-05-01","evidenceIds":["e5"],"note":"Art. 7 of the Walloon government decree of 10 April 2025, whose art. 1 replaces art. R.IV.1-1 of the CoDT regulatory part: in force on 1 May 2025. A similar rule may have applied under the earlier text of the article. The energy performance decree of 28 November 2013 is only referred to; its own dates were not read."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-63a7db1e-f6e3-462a-96eb-43baf5e67963

- inputSha256: `f0a848a98e897847e78967a6d35e41ddf94ebef54aa092bf1fb72a9995de4909`
- dependencyDigests: `{}`
- passages: gazette-2025-04-29-codt-r-iv-1-1/p-d20cb55f6942716c07fc29e0 (context), gazette-2025-04-29-codt-r-iv-1-1/p-f96512b5e0e375bbdfa7fc53 (cited), gazette-2025-04-29-codt-r-iv-1-1/p-bb75009463a6ed7e01954542 (context), gazette-2025-04-29-codt-r-iv-1-1/p-db7958dccc94889f3bb6142e (context), gazette-2025-04-29-codt-r-iv-1-1/p-10683a9cccc0438d9f27f8ff (cited), gazette-2025-04-29-codt-r-iv-1-1/p-6f266f555cdf152b9d260ab3 (context), gazette-2025-04-29-codt-r-iv-1-1/p-7941befad215c45d62493969 (context), gazette-2025-04-29-codt-r-iv-1-1/p-ed16b4f394ed0b58a38753cd (cited), gazette-2025-04-29-codt-r-iv-1-1/p-98ea961f61093908f58bda7f (context), walloon-planning-code-codt-regulatory-part-fr/p-f952b1e481a4bb2b78a3091a (context), walloon-planning-code-codt-regulatory-part-fr/p-ff44a6af6ee89c51aaa36904 (cited), walloon-planning-code-codt-regulatory-part-fr/p-56e578bbbfaf18d896967136 (context), walloon-planning-code-codt-regulatory-part-fr/p-45053659d0e8a837dfd01550 (context), walloon-planning-code-codt-regulatory-part-fr/p-ef1159c30b54c887428bef6a (cited), walloon-planning-code-codt-regulatory-part-fr/p-cc2f3631fa45e2e0dcd6ad0e (context), walloon-planning-code-codt-regulatory-part-fr/p-4eb7062e9e764f9c68aa0ce1 (context), walloon-planning-code-codt-regulatory-part-fr/p-2cfce0f63a3b626e66afea44 (cited), walloon-planning-code-codt-regulatory-part-fr/p-7bec84aa95e0e1d7c3f6f32d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-63a7db1e-f6e3-462a-96eb-43baf5e67963","kind":"definition","title":"Walloon CoDT art. R.IV.1-1 (as replaced by the decree of 10 April 2025, in force 1 May 2025), definition 1° for the nomenclature: a technical cabinet is a cabinet installed near a telecommunication antenna or antenna site holding the technical elements needed for it to work, such as power distribution, back-up batteries, transmission elements and cooling systems, including its support, and the cabinets for the transport, distribution and private connections of electricity and gas holding the technical elements those installations need, such as gas pressure-reduction or connection cabinets, low- and medium-voltage electricity connection or switching cabinets, telecommunication cabinets and electricity and gas charging points","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-f96512b5e0e375bbdfa7fc53","quote":"Au sens de la présente nomenclature, on entend par :"},{"id":"e2","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-f96512b5e0e375bbdfa7fc53","quote":"1° armoire technique : l’armoire installée à proximité d’une antenne de télécommunication ou d’un site d’antennes"},{"id":"e3","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-f96512b5e0e375bbdfa7fc53","quote":"et à l’intérieur de laquelle sont placés des éléments techniques nécessaires au bon fonctionnement d’une antenne ou"},{"id":"e4","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-f96512b5e0e375bbdfa7fc53","quote":"transmission et les systèmes de refroidissement, y compris son support ; les armoires pour le transport, la distribution"},{"id":"e5","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-f96512b5e0e375bbdfa7fc53","quote":"et les raccordements privés d’électricité et de gaz, à l’intérieur desquelles sont placés les éléments techniques"},{"id":"e6","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-f96512b5e0e375bbdfa7fc53","quote":"armoires de raccordement ou de sectionnement basse et moyenne tension en électricité, des armoires de"},{"id":"e7","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-f96512b5e0e375bbdfa7fc53","quote":"télécommunication, des bornes de rechargement en électricité et en gaz ;"},{"id":"e8","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-10683a9cccc0438d9f27f8ff","quote":"1° technische kast : kast, geplaatst in de nabijheid van een telecommunicatieantenne of een locatie voor"},{"id":"e9","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-ed16b4f394ed0b58a38753cd","quote":"Art. 7. Le présent arrêté entre en vigueur le 1er mai 2025."},{"id":"e10","sourceId":"walloon-planning-code-codt-regulatory-part-fr","passageId":"p-ff44a6af6ee89c51aaa36904","quote":"mise à jour au 12-10-2026"},{"id":"e11","sourceId":"walloon-planning-code-codt-regulatory-part-fr","passageId":"p-ef1159c30b54c887428bef6a","quote":"(1)<ARW 2025-04-10/08, art. 1, 027; En vigueur : 01-05-2025>"},{"id":"e12","sourceId":"walloon-planning-code-codt-regulatory-part-fr","passageId":"p-2cfce0f63a3b626e66afea44","quote":"Arrêté communauté germanophone du 29-08-2025 publié le 02-10-2025"}],"actor":{"text":"Anyone applying the nomenclature of art. R.IV.1-1.","evidenceIds":["e1","e2"]},"action":{"text":"Read 'technical cabinet' in the nomenclature with this definition.","evidenceIds":["e1","e2","e8"]},"conditions":[{"text":"Antenna cabinets: a cabinet installed near a telecommunication antenna or antenna site, holding the technical elements needed for the antenna or antenna site to work properly (such as power distribution, back-up batteries, transmission elements and cooling systems), including its support.","evidenceIds":["e2","e3","e4","e8"]},{"text":"Energy cabinets: cabinets for the transport, distribution and private connections of electricity and gas holding the technical elements needed for those installations to work properly, such as gas pressure-reduction or connection cabinets, low- and medium-voltage electricity connection or switching cabinets, telecommunication cabinets and electricity and gas charging points.","evidenceIds":["e4","e5","e6","e7"]}],"timing":[{"text":"The decree entered into force on 1 May 2025 (art. 7).","evidenceIds":["e9"]},{"text":"The Justel consolidation updated to 12 October 2026 shows the decree of 10 April 2025 as the last Walloon act amending art. R.IV.1-1 (see limitations).","evidenceIds":["e10","e11","e12"]}],"limitations":["Source: Official Gazette of 29 April 2025 (whole issue, archived PDF), Walloon government decree of 10 April 2025 replacing art. R.IV.1-1 of the CoDT regulatory part (French text from p. 45480, Dutch translation from p. 45520). The French nomenclature table does not extract as text from this Gazette copy; since the follow-up of 10 December 2026 its rows are read from the Wallex consolidation `walloon-codt-r-iv-1-1-nomenclature-wallex-2025` (table v.41.2, 'version applicable à partir du 1er mai 2025', to which Wallex's consolidation in force from 1 October 2026 links), not from the authentic Gazette table, which was not compared row by row. The archived Justel consolidation of the CoDT regulatory part (walloon-planning-code-codt-regulatory-part-fr, 'mise à jour au 12-10-2026') shows the Walloon text of art. R.IV.1-1 with a single amendment note, the decree of 10 April 2025 (ARW 2025-04-10/08, art. 1, in force 1 May 2025), and its list of amending acts names no later Walloon Region act changing art. R.IV.1-1; it lists a decree of the German-speaking Community of 29 August 2025 as modifying R.IV.1-1, which appears in no amendment note of the Walloon text. Amendments after 12 October 2026 and force on the review date were not verified; the consolidation is not the authentic text, and the German-speaking Community has its own text, not covered.","Split in LR5 from lk-1523da15-b2a3-4f68-9f9e-2871ab862fd1; passages: p-f96512b5e0e375bbdfa7fc53, p-10683a9cccc0438d9f27f8ff.","The same Gazette issue carries unrelated notices (fisheries, Lotto rules, nuclear control, personnel, Constitutional Court, company meetings and justice-of-the-peace protection orders with personal data); nothing from them is quoted here.","For Flie: none beyond a reference for office-entered notes on network or charging-point cabinets on Walloon sites; Flie does not decide permit consequences.","LR5 improvement 2026-12-24: split from lk-1523da15-b2a3-4f68-9f9e-2871ab862fd1, which joined two unrelated, independently amendable definitions (1° technical cabinet, 16° high flood-risk zone), as a blind Opus initial review (claude-w25-rev-a) found; this record holds definition 1°. The flood-risk definition is in lk-6c75462b-a5fb-4c87-aa51-4f0e676ff6ff. Quotations re-checked against the archived text.","LR5 improvement 2026-12-24: after two Opus final reviews (claude-w25-rev-a f1, claude-w25-rev-b f1), limitation 0 now records what the Justel consolidation updated to 12 October 2026 shows for art. R.IV.1-1. Quotations re-read against the archived texts.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-1523da15-b2a3-4f68-9f9e-2871ab862fd1","evidenceIds":["e2"],"note":"Atomic successor: definition 1° (technical cabinet)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-05-01","evidenceIds":["e9"],"note":"Art. 7 of the Walloon government decree of 10 April 2025, whose art. 1 replaces art. R.IV.1-1 of the CoDT regulatory part: in force on 1 May 2025. A similar rule may have applied under the earlier text of the article."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-69d24110-3a8a-4f25-8c18-b708ba9bc1dd

- inputSha256: `53f6c44bf2f35b371a3aad83a2c413927264eaaa176037fd4095f76a733d9453`
- dependencyDigests: `{}`
- passages: gazette-2025-04-29-codt-r-iv-1-1/p-9501626ff2901a452f2433e6 (context), gazette-2025-04-29-codt-r-iv-1-1/p-d20cb55f6942716c07fc29e0 (cited), gazette-2025-04-29-codt-r-iv-1-1/p-f96512b5e0e375bbdfa7fc53 (context), gazette-2025-04-29-codt-r-iv-1-1/p-9bf0feb03a2be12bbf219053 (context), gazette-2025-04-29-codt-r-iv-1-1/p-db7958dccc94889f3bb6142e (cited), gazette-2025-04-29-codt-r-iv-1-1/p-10683a9cccc0438d9f27f8ff (context), gazette-2025-04-29-codt-r-iv-1-1/p-7941befad215c45d62493969 (context), gazette-2025-04-29-codt-r-iv-1-1/p-ed16b4f394ed0b58a38753cd (cited), gazette-2025-04-29-codt-r-iv-1-1/p-98ea961f61093908f58bda7f (context), walloon-heritage-code-2023-fr/p-6d2c4dcdfd73552a058a82da (cited), walloon-heritage-code-2023-fr/p-4b6b44f45e9f95c8cd772bd2 (cited), walloon-heritage-code-2023-fr/p-b36f894d2360e60e468cb182 (context), walloon-heritage-code-2023-fr/p-2a5423cc298209bd50facd61 (context), walloon-heritage-code-2023-fr/p-e26f243b07cf1a675e76d037 (cited), walloon-heritage-code-2023-fr/p-1984526b3ca533f0e1cae189 (context), walloon-heritage-code-2023-fr/p-e82ff38302e8c308ff9bb8e7 (context), walloon-heritage-code-2023-fr/p-5a1bf7c8658ff5770846537b (cited), walloon-heritage-code-2023-fr/p-5cfda94e04799584dd96a1c9 (context), walloon-heritage-code-2023-fr/p-f3ef6e10fe9aaf16d81c5c8d (context), walloon-heritage-code-2023-fr/p-7e1a4a6c302bf746e5f5ae69 (context), walloon-heritage-code-2023-fr/p-859c071852fe12b30b7d4b2c (cited), walloon-heritage-code-2023-fr/p-a2bac79230cb9c1cd1e51f8c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-69d24110-3a8a-4f25-8c18-b708ba9bc1dd","kind":"exception","title":"Walloon CoDT art. R.IV.1-1 (as replaced by the Walloon government decree of 10 April 2025, in force 1 May 2025): whatever the nomenclature says, acts and works are not exempt from the planning permit when they change the envelope of, extend, destroy or demolish a building, construction or installation, or (re)build a veranda or annex volume, in a protection zone under art. D.3, 45°, of the Walloon Heritage Code or on a property marked (pastillé) in the regional heritage inventory, or when they change, destroy, demolish or move small popular heritage that receives or received regional financial support; a protection zone is the perimeter set around a classified property (Heritage Code arts. D.3, 45°, and D.16), a marked property is an inventory entry the heritage service has marked for particular value, listed in the Official Gazette (art. D.32), and small popular heritage covers the government-recognised categories (arts. D.3, 33°, and D.85)","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"Ne sont pas exonérés du permis d’urbanisme les actes et travaux qui visent la :"},{"id":"e2","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"1° modification de l’enveloppe d’un bâtiment, d’une construction ou d’une installation, son agrandissement, sa"},{"id":"e3","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"qui se situent dans une zone de protection au sens de l’article D.3, 45°, du Code wallon du Patrimoine ;"},{"id":"e4","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"bien repris pastillé à l’inventaire régional du patrimoine ;"},{"id":"e5","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"3° modification, la destruction, la démolition ou le déplacement d’un bien immobilier qui relève du petit"},{"id":"e6","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"patrimoine populaire et qui bénéficie ou qui a bénéficié de l’intervention financière de la Région."},{"id":"e7","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-db7958dccc94889f3bb6142e","quote":"Van een stedenbouwkundige vergunning worden niet vrijgesteld, de handelingen en werken die betrekking"},{"id":"e8","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-db7958dccc94889f3bb6142e","quote":"beschermingszone in de zin van artikel D.3, 45°, van het Waalse Ergoedwetboek;"},{"id":"e9","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-db7958dccc94889f3bb6142e","quote":"met stippen in de gewestelijke inventaris van het erfgoed;"},{"id":"e10","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-ed16b4f394ed0b58a38753cd","quote":"Art. 7. Le présent arrêté entre en vigueur le 1er mai 2025."},{"id":"e11","sourceId":"walloon-heritage-code-2023-fr","passageId":"p-4b6b44f45e9f95c8cd772bd2","quote":"45° la zone de protection : la zone établie autour d'un bien classé et délimitée par un périmètre fixé en fonction des exigences de la conservation intégrée de ce bien;"},{"id":"e12","sourceId":"walloon-heritage-code-2023-fr","passageId":"p-e26f243b07cf1a675e76d037","quote":"Art. D.16. § 1er. L'arrêté de classement d'un bien peut établir une zone de protection autour du bien concerné."},{"id":"e13","sourceId":"walloon-heritage-code-2023-fr","passageId":"p-5a1bf7c8658ff5770846537b","quote":"Le service désigné par le Gouvernement peut pastiller un bien inscrit à l'inventaire régional du patrimoine."},{"id":"e14","sourceId":"walloon-heritage-code-2023-fr","passageId":"p-5a1bf7c8658ff5770846537b","quote":"La pastille vise tout bien inscrit doté d'une valeur patrimoniale particulière"},{"id":"e15","sourceId":"walloon-heritage-code-2023-fr","passageId":"p-5a1bf7c8658ff5770846537b","quote":"La liste des biens inscrits à l'inventaire régional patrimonial pastillés et ses mises à jour sont publiées au Moniteur belge et sur le site internet du service désigné par le Gouvernement."},{"id":"e16","sourceId":"walloon-heritage-code-2023-fr","passageId":"p-6d2c4dcdfd73552a058a82da","quote":"33° le petit patrimoine populaire wallon : l'ensemble des petits éléments du patrimoine, classés ou non classés, qui relèvent des catégories reconnues par le Gouvernement"},{"id":"e17","sourceId":"walloon-heritage-code-2023-fr","passageId":"p-859c071852fe12b30b7d4b2c","quote":"Art. D.85. Le Gouvernement établit ou met à jour la liste des catégories de biens qui relèvent du petit patrimoine populaire wallon."}],"actor":{"text":"Whoever carries out acts and works that the nomenclature of art. R.IV.1-1 would otherwise exempt from a planning permit (the owner or applicant, and the contractor carrying them out).","evidenceIds":["e1","e7"]},"action":{"text":"The listed acts and works are not exempt from the planning permit, so the nomenclature's exemption cannot be relied on for them.","evidenceIds":["e1","e7"]},"conditions":[{"text":"Changing the envelope of a building, construction or installation, extending, destroying or demolishing it, or building or rebuilding a veranda or annex volume, located in a protection zone within the meaning of art. D.3, 45°, of the Walloon Heritage Code.","evidenceIds":["e2","e3","e8"]},{"text":"The same acts on a property marked (pastillé) in the regional heritage inventory.","evidenceIds":["e4","e9"]},{"text":"Changing, destroying, demolishing or moving an immovable good of small popular heritage that benefits or has benefited from the Region's financial support.","evidenceIds":["e5","e6"]},{"text":"Walloon Heritage Code, definitions behind the conditions: a protection zone (art. D.3, 45°) is the zone set around a classified property, bounded by a perimeter fixed for its integrated conservation, and is set by the classification decree or later by the government (art. D.16); a marked (pastillé) property is a property in the regional heritage inventory that the designated service has marked for its particular heritage value, and the list of marked properties is published in the Official Gazette and on the service's website (art. D.32, §§ 2-3); small popular Walloon heritage is the small heritage elements, classified or not, in categories the government recognises (arts. D.3, 33°, and D.85).","evidenceIds":["e11","e12","e13","e14","e15","e16","e17"]}],"timing":[{"text":"The decree entered into force on 1 May 2025 (art. 7).","evidenceIds":["e10"]}],"limitations":["Source: Official Gazette of 29 April 2025 (whole issue, archived PDF), Walloon government decree of 10 April 2025 replacing art. R.IV.1-1 of the CoDT regulatory part (French text from p. 45480, Dutch translation from p. 45520). The French nomenclature table does not extract as text from this Gazette copy; since the follow-up of 10 December 2026 its rows are read from the Wallex consolidation `walloon-codt-r-iv-1-1-nomenclature-wallex-2025` (table v.41.2, 'version applicable à partir du 1er mai 2025', to which Wallex's consolidation in force from 1 October 2026 links), not from the authentic Gazette table, which was not compared row by row. Later amendments of art. R.IV.1-1 and force on 9 December 2026 were not verified; the German-speaking Community has its own text, not covered.","Follow-up 2026-12-10: the Heritage Code definitions are now read in `walloon-heritage-code-2023-fr` (Justel consolidation updated to 3 July 2026; the code is in force from 1 June 2024). In that consolidation the inventory article is numbered D.32, although its chapter heading in the index navigation reads D.20-D.31. The government's list of small-popular-heritage categories and the published lists of protection zones and marked properties were not read; whether a given site lies in such a zone or is marked needs those official lists or the municipality.","The same Gazette issue carries unrelated notices (fisheries, Lotto rules, nuclear control, personnel, Constitutional Court, company meetings and justice-of-the-peace protection orders with personal data); nothing from them is quoted here.","For Flie: a Walloon site record could hold the company's own note that the site is in a heritage protection zone or on a marked inventory property, so that office staff check the permit position; Flie does not decide whether a permit is required and builds no block on this.","Related: lk-e03f1d26-d2d1-4660-a107-abad6710afed (architect exemptions in arts. R.IV.1-1 and R.IV.1-2), which already cites art. 7 for its timing.","Related: lk-b0d7f514-2981-41c8-9832-94dcf045b6e5 (envelope rows A1, A3 and A7) and lk-afb46ee3-71e4-40b6-9b6e-0869e92fae06 (road and network rows W1 to W4), whose exemptions this non-exemption overrides where it applies.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from walloon-heritage-code-2023-fr wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-05-01","evidenceIds":["e10"],"note":"Art. 7 of the Walloon government decree of 10 April 2025, whose art. 1 replaces art. R.IV.1-1 of the CoDT regulatory part: in force on 1 May 2025. The Walloon Heritage Code provisions quoted are older: the code is in force from 1 June 2024 and the latest mark in the articles used is 1 August 2024 (art. D.3). A similar rule may have applied under the earlier text of the article."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-6c75462b-a5fb-4c87-aa51-4f0e676ff6ff

- inputSha256: `1f9068580ee9c97864e14b1fe5cb4d0b52b12a36003d8a946bedbfa5d9f40c67`
- dependencyDigests: `{"lk-dec778f0-b293-434c-b543-173c452ff437": "e125ac834e0d67bfe6d8db38f6d463a433cb32d9fe146c66f9f70cfc5ef18fff"}`
- passages: gazette-2025-04-29-codt-r-iv-1-1/p-d20cb55f6942716c07fc29e0 (context), gazette-2025-04-29-codt-r-iv-1-1/p-f96512b5e0e375bbdfa7fc53 (cited), gazette-2025-04-29-codt-r-iv-1-1/p-bb75009463a6ed7e01954542 (context), gazette-2025-04-29-codt-r-iv-1-1/p-9b0a102d692cf54184863bc5 (cited), gazette-2025-04-29-codt-r-iv-1-1/p-ff2c376e8a080c62277ca7c2 (context), gazette-2025-04-29-codt-r-iv-1-1/p-7941befad215c45d62493969 (context), gazette-2025-04-29-codt-r-iv-1-1/p-ed16b4f394ed0b58a38753cd (cited), gazette-2025-04-29-codt-r-iv-1-1/p-98ea961f61093908f58bda7f (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-af2e06d7753d513165101bb0 (context), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-7239f1abcd0bd6ab4f3e6465 (cited), walloon-codt-r-iv-1-1-nomenclature-wallex-2025/p-8b00f5507d8df4d335200e61 (context), walloon-planning-code-codt-regulatory-part-fr/p-f952b1e481a4bb2b78a3091a (context), walloon-planning-code-codt-regulatory-part-fr/p-ff44a6af6ee89c51aaa36904 (cited), walloon-planning-code-codt-regulatory-part-fr/p-56e578bbbfaf18d896967136 (context), walloon-planning-code-codt-regulatory-part-fr/p-45053659d0e8a837dfd01550 (context), walloon-planning-code-codt-regulatory-part-fr/p-ef1159c30b54c887428bef6a (cited), walloon-planning-code-codt-regulatory-part-fr/p-cc2f3631fa45e2e0dcd6ad0e (context), walloon-planning-code-codt-regulatory-part-fr/p-4eb7062e9e764f9c68aa0ce1 (context), walloon-planning-code-codt-regulatory-part-fr/p-2cfce0f63a3b626e66afea44 (cited), walloon-planning-code-codt-regulatory-part-fr/p-7bec84aa95e0e1d7c3f6f32d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6c75462b-a5fb-4c87-aa51-4f0e676ff6ff","kind":"definition","title":"Walloon CoDT art. R.IV.1-1 (as replaced by the decree of 10 April 2025, in force 1 May 2025), definition 16° for the nomenclature: a zone subject to a high flood risk means that the zone of acts and works lies wholly or partly in a high-risk zone for watercourse overflow or on a high-risk concentrated-runoff axis identified in the flood-risk map adopted by the basin authority under art. D.53-2 of book II of the Environment Code; in the Wallex consolidation of the table many rows (headings B, C, E to J, L to P, T, U, V, X and Y) apply only where the acts and works are not in such a zone","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-f96512b5e0e375bbdfa7fc53","quote":"Au sens de la présente nomenclature, on entend par :"},{"id":"e2","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-9b0a102d692cf54184863bc5","quote":"16° zone soumise à un aléa élevé d’inondation : la zone d’actes et travaux est située en tout ou en partie dans une"},{"id":"e3","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-9b0a102d692cf54184863bc5","quote":"zone d’aléa élevé par débordement de cours d’eau ou axe d’aléa élevé par ruissellement concentré identifié dans la"},{"id":"e4","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-9b0a102d692cf54184863bc5","quote":"cartographie de l’aléa d’inondation adoptée par l’autorité de bassin en application de l’article D.53-2 du livre II du Code"},{"id":"e5","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-ed16b4f394ed0b58a38753cd","quote":"Art. 7. Le présent arrêté entre en vigueur le 1er mai 2025."},{"id":"e6","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-7239f1abcd0bd6ab4f3e6465","quote":"Les actes et travaux ne sont pas situés dans une"},{"id":"e7","sourceId":"walloon-codt-r-iv-1-1-nomenclature-wallex-2025","passageId":"p-7239f1abcd0bd6ab4f3e6465","quote":"zone soumise à un aléa élevé d’inondation."},{"id":"e8","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-9b0a102d692cf54184863bc5","quote":"15° zone d’actes et travaux : le périmètre géographique au sein duquel sont exécutés les actes et travaux ou"},{"id":"e9","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-9b0a102d692cf54184863bc5","quote":"implantées les installations visées par la nomenclature ;"},{"id":"e10","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-ed16b4f394ed0b58a38753cd","quote":"Par dérogation à l’alinéa 1er, les rubriques U1, V1 et V2 reprises à l’article 1er entre en vigueur le 1er juillet 2025."},{"id":"e11","sourceId":"walloon-planning-code-codt-regulatory-part-fr","passageId":"p-ff44a6af6ee89c51aaa36904","quote":"mise à jour au 12-10-2026"},{"id":"e12","sourceId":"walloon-planning-code-codt-regulatory-part-fr","passageId":"p-ef1159c30b54c887428bef6a","quote":"(1)<ARW 2025-04-10/08, art. 1, 027; En vigueur : 01-05-2025>"},{"id":"e13","sourceId":"walloon-planning-code-codt-regulatory-part-fr","passageId":"p-2cfce0f63a3b626e66afea44","quote":"Arrêté communauté germanophone du 29-08-2025 publié le 02-10-2025"}],"actor":{"text":"Anyone applying the nomenclature of art. R.IV.1-1.","evidenceIds":["e1","e2"]},"action":{"text":"Read 'zone subject to a high flood risk' in the nomenclature with this definition.","evidenceIds":["e1","e2"]},"conditions":[{"text":"High flood risk: the zone of acts and works lies wholly or partly in a high-risk zone for watercourse overflow or a high-risk concentrated-runoff axis identified in the flood-risk map adopted by the basin authority under art. D.53-2 of book II of the Environment Code.","evidenceIds":["e2","e3","e4"]},{"text":"The 'zone of acts and works' used in definition 16° is defined in definition 15°: the geographic perimeter in which the acts and works are carried out or the installations covered by the nomenclature are placed.","evidenceIds":["e8","e9"]},{"text":"In the Wallex consolidation of the table, many rows carry the situation condition that the acts and works are not located in a zone subject to a high flood risk, so their exemption or limited-impact status does not hold inside such a zone; the condition appears in rows under headings B, C, E to J, L to P, T, U, V, X and Y.","evidenceIds":["e6","e7"]}],"timing":[{"text":"The decree entered into force on 1 May 2025 (art. 7).","evidenceIds":["e5"]},{"text":"Rows U1, V1 and V2, which carry the flood condition, apply only from 1 July 2025 (art. 7, para. 2).","evidenceIds":["e10"]},{"text":"The Justel consolidation updated to 12 October 2026 shows the decree of 10 April 2025 as the last Walloon act amending art. R.IV.1-1 (see limitations).","evidenceIds":["e11","e12","e13"]}],"limitations":["Source: Official Gazette of 29 April 2025 (whole issue, archived PDF), Walloon government decree of 10 April 2025 replacing art. R.IV.1-1 of the CoDT regulatory part (French text from p. 45480, Dutch translation from p. 45520). The French nomenclature table does not extract as text from this Gazette copy; since the follow-up of 10 December 2026 its rows are read from the Wallex consolidation `walloon-codt-r-iv-1-1-nomenclature-wallex-2025` (table v.41.2, 'version applicable à partir du 1er mai 2025', to which Wallex's consolidation in force from 1 October 2026 links), not from the authentic Gazette table, which was not compared row by row. The archived Justel consolidation of the CoDT regulatory part (walloon-planning-code-codt-regulatory-part-fr, 'mise à jour au 12-10-2026') shows the Walloon text of art. R.IV.1-1 with a single amendment note, the decree of 10 April 2025 (ARW 2025-04-10/08, art. 1, in force 1 May 2025), and its list of amending acts names no later Walloon Region act changing art. R.IV.1-1; it lists a decree of the German-speaking Community of 29 August 2025 as modifying R.IV.1-1, which appears in no amendment note of the Walloon text. Amendments after 12 October 2026 and force on the review date were not verified; the consolidation is not the authentic text, and the German-speaking Community has its own text, not covered.","Follow-up 2026-12-10: the rows that carry the high-flood-risk situation condition were counted in the Wallex consolidation (a text search of the extracted table, between 55 and 60 occurrences at the second reading of 10 December 2026, not about 70 as first noted); the list of headings is a navigation aid and each row must be read in the original. The flood-risk map itself is outside this source.","The same Gazette issue carries unrelated notices (fisheries, Lotto rules, nuclear control, personnel, Constitutional Court, company meetings and justice-of-the-peace protection orders with personal data); nothing from them is quoted here.","Split in LR5 from lk-1523da15-b2a3-4f68-9f9e-2871ab862fd1; passages: p-9b0a102d692cf54184863bc5, p-7239f1abcd0bd6ab4f3e6465.","For Flie: a Walloon site could carry an office-entered flag that the work zone is in a high flood-risk zone, taken from the official map; Flie does not look it up or decide permit consequences.","LR5 improvement 2026-12-24: split from lk-1523da15-b2a3-4f68-9f9e-2871ab862fd1, which joined two unrelated, independently amendable definitions (1° technical cabinet, 16° high flood-risk zone), as a blind Opus initial review (claude-w25-rev-a) found; this record keeps definition 16° with the rows that carry the flood-zone situation condition. The technical-cabinet definition is in lk-63a7db1e-f6e3-462a-96eb-43baf5e67963. Quotations re-checked against the archived texts.","LR5 improvement 2026-12-24: after two Opus final reviews (claude-w25-rev-a f1 and f2, claude-w25-rev-b f1 and f2), definition 15° (zone of acts and works) is stated with a DEPENDS_ON link to lk-dec778f0-b293-434c-b543-173c452ff437, the 1 July 2025 start of rows U1, V1 and V2 is recorded, and limitation 0 now records what the Justel consolidation updated to 12 October 2026 shows. Quotations re-read against the archived texts.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-1523da15-b2a3-4f68-9f9e-2871ab862fd1","evidenceIds":["e2"],"note":"Atomic successor: definition 16° (zone subject to a high flood risk) and the rows that carry it as a situation condition."},{"type":"DEPENDS_ON","target":"lk-dec778f0-b293-434c-b543-173c452ff437","evidenceIds":["e2","e8"],"note":"Definition 16° is built on the 'zone d'actes et travaux', defined in definition 15°, recorded in the target."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-07-01","evidenceIds":["e10","e5"],"note":"Latest start among the parts used: rows U1, V1 and V2 of the nomenclature, which carry the flood condition, apply from 1 July 2025 (art. 7, second paragraph, of the Walloon government decree of 10 April 2025). The definition itself and the other rows have applied since 1 May 2025 (art. 7, first paragraph)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ba7662c5-2014-4395-a804-0ddf4d32cd33

- inputSha256: `59868bd78ec5146c205ac37bb203b76d8e108f14a9ef5f5b2e7f365421895f6e`
- dependencyDigests: `{}`
- passages: gazette-2025-04-29-codt-r-iv-1-1/p-9501626ff2901a452f2433e6 (context), gazette-2025-04-29-codt-r-iv-1-1/p-d20cb55f6942716c07fc29e0 (cited), gazette-2025-04-29-codt-r-iv-1-1/p-f96512b5e0e375bbdfa7fc53 (cited), gazette-2025-04-29-codt-r-iv-1-1/p-bb75009463a6ed7e01954542 (context), gazette-2025-04-29-codt-r-iv-1-1/p-db7958dccc94889f3bb6142e (context), gazette-2025-04-29-codt-r-iv-1-1/p-10683a9cccc0438d9f27f8ff (cited), gazette-2025-04-29-codt-r-iv-1-1/p-6f266f555cdf152b9d260ab3 (context), gazette-2025-04-29-codt-r-iv-1-1/p-7941befad215c45d62493969 (context), gazette-2025-04-29-codt-r-iv-1-1/p-ed16b4f394ed0b58a38753cd (cited), gazette-2025-04-29-codt-r-iv-1-1/p-98ea961f61093908f58bda7f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ba7662c5-2014-4395-a804-0ddf4d32cd33","kind":"reference","title":"Walloon CoDT art. R.IV.1-1 (as replaced by the decree of 10 April 2025, in force 1 May 2025): classing acts and works as of limited impact does not set aside, as the decretal part of the Code provides, the delegated official's prior binding opinion of art. D.IV.17, his prior compulsory opinion of art. D.IV.16, first paragraph, 2° (where the application involves a deviation) and 3° (where it involves deviations from the land-use map or the regional planning guide), or his optional prior opinion when the municipal college asks for it","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"Conformément à la partie décrétale du Code, les actes et travaux d’impact limité ne préjudicient pas :"},{"id":"e2","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-d20cb55f6942716c07fc29e0","quote":"1° de l’avis préalable conforme du fonctionnaire délégué visé à l’article D.IV.17 ;"},{"id":"e3","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-f96512b5e0e375bbdfa7fc53","quote":"a) à l’article D.IV.16, alinéa 1er, 2°, si la demande implique un écart ;"},{"id":"e4","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-f96512b5e0e375bbdfa7fc53","quote":"b) à l’article D.IV.16, alinéa 1er, 3° si la demande implique un ou plusieurs écarts par rapport à la carte d’affectation"},{"id":"e5","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-f96512b5e0e375bbdfa7fc53","quote":"3° de l’avis préalable facultatif du fonctionnaire délégué s’il est sollicité par le collège communal."},{"id":"e6","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-10683a9cccc0438d9f27f8ff","quote":"Overeenkomstig het decreetgevend deel van het Wetboek doen de handelingen en werken met een beperkte"},{"id":"e7","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-10683a9cccc0438d9f27f8ff","quote":"1° het voorafgaand eensluidend advies van de gemachtigd ambtenaar bedoeld in artikel D.IV.17 ;"},{"id":"e8","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-ed16b4f394ed0b58a38753cd","quote":"Art. 7. Le présent arrêté entre en vigueur le 1er mai 2025."}],"actor":{"text":"The municipal college deciding a permit application for acts and works of limited impact, and the delegated official (fonctionnaire délégué) giving opinions.","evidenceIds":["e1","e5","e6"]},"action":{"text":"For limited-impact acts and works, the delegated official's prior opinions required by the decretal part of the Code still apply.","evidenceIds":["e1","e6"]},"conditions":[{"text":"The prior binding opinion of art. D.IV.17.","evidenceIds":["e2","e7"]},{"text":"The prior compulsory opinion of art. D.IV.16, first paragraph, 2°, if the application involves a deviation, and 3°, if it involves one or more deviations from the land-use map or the regional planning guide.","evidenceIds":["e3","e4"]},{"text":"The optional prior opinion of the delegated official if the municipal college asks for it.","evidenceIds":["e5"]}],"timing":[{"text":"The decree entered into force on 1 May 2025 (art. 7).","evidenceIds":["e8"]}],"limitations":["Source: Official Gazette of 29 April 2025 (whole issue, archived PDF), Walloon government decree of 10 April 2025 replacing art. R.IV.1-1 of the CoDT regulatory part (French text from p. 45480, Dutch translation from p. 45520). The French nomenclature table does not extract as text from this Gazette copy; since the follow-up of 10 December 2026 its rows are read from the Wallex consolidation `walloon-codt-r-iv-1-1-nomenclature-wallex-2025` (table v.41.2, 'version applicable à partir du 1er mai 2025', to which Wallex's consolidation in force from 1 October 2026 links), not from the authentic Gazette table, which was not compared row by row. Later amendments of art. R.IV.1-1 and force on 9 December 2026 were not verified; the German-speaking Community has its own text, not covered.","Arts. D.IV.16, D.IV.17 and D.IV.48 of the decretal part were not read here; which procedure a limited-impact application follows and its time limits are not stated.","The same Gazette issue carries unrelated notices (fisheries, Lotto rules, nuclear control, personnel, Constitutional Court, company meetings and justice-of-the-peace protection orders with personal data); nothing from them is quoted here.","For Flie: documentation only; a project record may hold the permit procedure and opinions the company or its architect reports, without any rule built on this proposition.","The Dutch translation in the same Gazette words point 2° as a prior 'eensluidend' (binding) opinion, where the French text has 'avis préalable obligatoire' (compulsory opinion); the claims follow the French text, in which the decree was adopted. The Dutch version is quoted only for the introductory sentence and point 1°.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-05-01","evidenceIds":["e8"],"note":"Art. 7 of the Walloon government decree of 10 April 2025, whose art. 1 replaces art. R.IV.1-1 of the CoDT regulatory part: in force on 1 May 2025. A similar rule may have applied under the earlier text of the article. Arts. D.IV.16 and D.IV.17 are only referred to; their own dates were not read."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-dec778f0-b293-434c-b543-173c452ff437

- inputSha256: `e125ac834e0d67bfe6d8db38f6d463a433cb32d9fe146c66f9f70cfc5ef18fff`
- dependencyDigests: `{}`
- passages: gazette-2025-04-29-codt-r-iv-1-1/p-d20cb55f6942716c07fc29e0 (context), gazette-2025-04-29-codt-r-iv-1-1/p-f96512b5e0e375bbdfa7fc53 (cited), gazette-2025-04-29-codt-r-iv-1-1/p-bb75009463a6ed7e01954542 (cited), gazette-2025-04-29-codt-r-iv-1-1/p-9b0a102d692cf54184863bc5 (cited), gazette-2025-04-29-codt-r-iv-1-1/p-ff2c376e8a080c62277ca7c2 (context), gazette-2025-04-29-codt-r-iv-1-1/p-db7958dccc94889f3bb6142e (context), gazette-2025-04-29-codt-r-iv-1-1/p-10683a9cccc0438d9f27f8ff (cited), gazette-2025-04-29-codt-r-iv-1-1/p-6f266f555cdf152b9d260ab3 (cited), gazette-2025-04-29-codt-r-iv-1-1/p-cf6727183531cdc8b38a0a8d (context), gazette-2025-04-29-codt-r-iv-1-1/p-7941befad215c45d62493969 (context), gazette-2025-04-29-codt-r-iv-1-1/p-ed16b4f394ed0b58a38753cd (cited), gazette-2025-04-29-codt-r-iv-1-1/p-98ea961f61093908f58bda7f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-dec778f0-b293-434c-b543-173c452ff437","kind":"definition","title":"Walloon CoDT art. R.IV.1-1 (as replaced by the decree of 10 April 2025, in force 1 May 2025), definitions for the nomenclature: footprint (emprise au sol) is the vertical projection on the ground measured from the outside of the walls, excluding traditional projections such as oriels, uncovered cantilevered balconies and roof overhangs; envelope is all walls of the protected volume, thermally protected from outside air or water, the ground and adjacent spaces; an annex volume is an isolated construction on the same property forming a functional unit with the main building; a secondary volume is a volume adjoining the main building, other than a veranda, forming a functional unit with it; the zone of acts and works is the perimeter in which the works are carried out","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-f96512b5e0e375bbdfa7fc53","quote":"2° emprise au sol : la surface qui correspond à la projection verticale au sol, calculée à partir de l’extérieur des murs,"},{"id":"e2","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-f96512b5e0e375bbdfa7fc53","quote":"de l’installation ou de la construction, exception faite des saillies traditionnelles ou des éléments architecturaux tels des"},{"id":"e3","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-f96512b5e0e375bbdfa7fc53","quote":"oriels, des balcons en porte-à-faux non couverts, des débordements de toiture ;"},{"id":"e4","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-f96512b5e0e375bbdfa7fc53","quote":"3° enveloppe : l’ensemble des parois du volume protégé qui est constitué de tous les espaces d’un bâtiment qui est"},{"id":"e5","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-bb75009463a6ed7e01954542","quote":"protégé, du point de vue thermique, de l’environnement extérieur (air ou eau), du sol et de tous les espaces adjacents ;"},{"id":"e6","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-9b0a102d692cf54184863bc5","quote":"12° volume annexe : une construction d’un volume isolé, situé sur la même propriété que le bâtiment principal et"},{"id":"e7","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-9b0a102d692cf54184863bc5","quote":"13° volume secondaire : un volume contigu au bâtiment principal, autre qu’une véranda et qui forme une unité"},{"id":"e8","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-9b0a102d692cf54184863bc5","quote":"fonctionnelle avec celui-ci ; le volume secondaire peut être raccordé au volume principal par un élément avec toiture."},{"id":"e9","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-9b0a102d692cf54184863bc5","quote":"15° zone d’actes et travaux : le périmètre géographique au sein duquel sont exécutés les actes et travaux ou"},{"id":"e10","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-10683a9cccc0438d9f27f8ff","quote":"2° grondinneming : het oppervlak dat overeenkomt met de verticale projectie op de grond, berekend van de"},{"id":"e11","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-6f266f555cdf152b9d260ab3","quote":"3° bouwschil : geheel van muren van het beschermde volume, gevormd door alle ruimten van een gebouw dat"},{"id":"e12","sourceId":"gazette-2025-04-29-codt-r-iv-1-1","passageId":"p-ed16b4f394ed0b58a38753cd","quote":"Art. 7. Le présent arrêté entre en vigueur le 1er mai 2025."}],"actor":{"text":"Anyone applying the nomenclature of art. R.IV.1-1 (applicants, architects, contractors and authorities).","evidenceIds":["e9"]},"action":{"text":"Read the nomenclature's terms with these definitions.","evidenceIds":["e1","e4","e6","e7","e9"]},"conditions":[{"text":"Footprint: the surface of the vertical projection on the ground, calculated from the outside of the walls of the installation or construction, except traditional projections or architectural elements such as oriels, uncovered cantilevered balconies and roof overhangs.","evidenceIds":["e1","e2","e3","e10"]},{"text":"Envelope: all walls of the protected volume, made up of all spaces of a building that are thermally protected from the outside environment (air or water), the ground and all adjacent spaces.","evidenceIds":["e4","e5","e11"]},{"text":"Annex volume: an isolated volume on the same property as the main building, forming a functional unit with it.","evidenceIds":["e6"]},{"text":"Secondary volume: a volume adjoining the main building, other than a veranda, forming a functional unit with it; it may be connected to the main volume by a roofed element.","evidenceIds":["e7","e8"]},{"text":"Zone of acts and works: the geographic perimeter in which the acts and works are carried out or the installations placed.","evidenceIds":["e9"]}],"timing":[{"text":"The decree entered into force on 1 May 2025 (art. 7).","evidenceIds":["e12"]}],"limitations":["Source: Official Gazette of 29 April 2025 (whole issue, archived PDF), Walloon government decree of 10 April 2025 replacing art. R.IV.1-1 of the CoDT regulatory part (French text from p. 45480, Dutch translation from p. 45520). The French nomenclature table does not extract as text from this Gazette copy; since the follow-up of 10 December 2026 its rows are read from the Wallex consolidation `walloon-codt-r-iv-1-1-nomenclature-wallex-2025` (table v.41.2, 'version applicable à partir du 1er mai 2025', to which Wallex's consolidation in force from 1 October 2026 links), not from the authentic Gazette table, which was not compared row by row. Later amendments of art. R.IV.1-1 and force on 9 December 2026 were not verified; the German-speaking Community has its own text, not covered.","The list also defines technical cabinet, yard and garden space, technical installation of point Y, pergola, property, beehive and apiary, technical site, functional unit, limited-range wireless access point, high flood-risk zone and active mobility device; only the building-related ones are stated here (see the separate proposition for the flood-risk zone and technical cabinets).","The same Gazette issue carries unrelated notices (fisheries, Lotto rules, nuclear control, personnel, Constitutional Court, company meetings and justice-of-the-peace protection orders with personal data); nothing from them is quoted here.","For Flie: these definitions could label office-entered site data (for example an annex or veranda job) but Flie computes no footprint or exemption.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-05-01","evidenceIds":["e12"],"note":"Art. 7 of the Walloon government decree of 10 April 2025, whose art. 1 replaces art. R.IV.1-1 of the CoDT regulatory part: in force on 1 May 2025. A similar rule may have applied under the earlier text of the article."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-04d5daca-752d-4658-b269-b0ad20372bf1

- inputSha256: `5ccd7dc0f0e9f0ad874046408a4cc784660684de781f5ad8d999b4c5362eb401`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-7ef260ef3c287ae5df51e714 (cited), ghent-infrastructure-works-regulation-2021/p-6d7c6a72b01f5aaf54291b50 (cited), ghent-infrastructure-works-regulation-2021/p-62f487df23fefa1bfcb408c2 (context), ghent-infrastructure-works-regulation-2021/p-80555a0ddae329c320c2d636 (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-04d5daca-752d-4658-b269-b0ad20372bf1","kind":"obligation","title":"Ghent NINF regulation, art. 28 (general execution rules, with a Ghent supplementary provision): unless agreed otherwise, all relevant provisions of the latest version of the SB 250 apply; the works are carried out in line with all execution modalities and conditions stipulated in the answer to the works request; in Ghent, besides the NINF regulation and other rules, the conditions for carrying out utility and infrastructure works are set in the applicable permits, and under its hindrance-reduction policy the City may always impose conditions not expressly provided in the Code or deviating from it","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-6d7c6a72b01f5aaf54291b50","quote":"Uit de meest recente versie van het SB 250 gelden alle relevante bepalingen. Voor zover niet anders\nafgesproken."},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-6d7c6a72b01f5aaf54291b50","quote":"De werken dienen uitgevoerd te worden overeenkomstig alle in het antwoord*** op de vraag* voor\neen werk gestipuleerde uitvoeringsmodaliteiten en voorwaarden."},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7ef260ef3c287ae5df51e714","quote":"Naast de bepalingen van het NINF-reglement en andere geldende reglementering, worden de voorwaarden voor\nde uitvoering van nuts- en infrastructuurwerken vastgesteld in de toepasselijke vergunning(en):\ndomeintoelating/reservatievergunning, signalisatievergunning/uitvoeringsvergunning, jaartoelating. In het\nkader van haar minderhinder-beleid, kan de Stad Gent steeds voorwaarden opleggen die niet uitdrukkelijk\nvoorzien zijn in de Code of die hiervan afwijken."},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"}],"actor":{"text":"The contractor carrying out utility or infrastructure works in Ghent (the City of Ghent sets conditions in the applicable permits).","evidenceIds":["e2","e3"]},"action":{"text":"Carries out the works in line with all execution modalities and conditions stipulated in the answer to the works request and the relevant provisions of the latest SB 250.","evidenceIds":["e1","e2"]},"conditions":[{"text":"All relevant provisions of the most recent version of the SB 250 apply, unless agreed otherwise.","evidenceIds":["e1"]},{"text":"Ghent supplementary provision: besides the NINF regulation and other applicable rules, the conditions for carrying out utility and infrastructure works are set in the applicable permit(s): domain authorisation/reservation permit, signalling permit/execution permit, annual authorisation; under its hindrance-reduction policy the City may always impose conditions not expressly provided in the Code or deviating from it.","evidenceIds":["e3"]}],"timing":[{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e4"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","For Flie: documentation; a company could keep these as standard work-order instructions for Ghent street works.","The SB 250 standard specification is still not archived (follow-up of 10 December 2026); its relevant provisions were not read.","Art. 66, § 4 (chapter III) requires art. 28 to be strictly observed also for works under an annual authorisation (see lk-43f2f1b0-24a0-4b20-983a-9f331671229f); chapter III enters into force on a date the college sets (art. 69), which is not archived.","Protection of existing infrastructure is in lk-073f965b-5781-45e3-93d2-c8779cd1e480; drainage and gullies are in lk-183630c5-a94a-4d04-82ee-8005ba758735.","LR5 improvement 2026-12-24: split from the compound record lk-f91991fb-abaa-4f61-a44e-2a7a5a3720b9, which two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-140d320578580442b110a2e3) found joined independently amendable art. 28 rules (protection of existing infrastructure, drainage, and execution under the works-request answer, the SB 250 and the conditions of the applicable permits); this record states only execution under the works-request answer, the relevant SB 250 provisions and the conditions of the applicable permits. Quotations re-checked against the archived PDF.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-f91991fb-abaa-4f61-a44e-2a7a5a3720b9","evidenceIds":["e2"],"note":"Atomic successor: execution under the works-request answer, the SB 250 and the permit conditions (art. 28)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-04-01","evidenceIds":["e4"],"note":"Art. 69 of the Ghent infrastructure works regulation: in force from 1 April 2021, except chapter III (annual authorisation), whose own start is not dated in the archive. The record names the annual authorisation only as one of the permits listed in art. 28. Permits given before that date stay valid under its transitional rule. The regulation is read as approved on 25 January 2021; later amendments were not checked."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### gazette-1999-05-21-works-signalling-annexes p-b5f38303d781b1e33c4870de (context by lk-645ec2d9-fde0-45a9-9c5f-f007107a0af3)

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

### gazette-1999-05-21-works-signalling-annexes p-799b0716c296a5594799a738 (cited by lk-645ec2d9-fde0-45a9-9c5f-f007107a0af3)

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

### gazette-1999-05-21-works-signalling-annexes p-6de9f5236a44d627fa66a190 (cited by lk-645ec2d9-fde0-45a9-9c5f-f007107a0af3)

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

### gazette-1999-05-21-works-signalling-annexes p-83a9a8b91f280c6dce20e0ca (cited by lk-645ec2d9-fde0-45a9-9c5f-f007107a0af3)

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

### gazette-1999-05-21-works-signalling-annexes p-0c39dca13f7374ce97830588 (cited by lk-645ec2d9-fde0-45a9-9c5f-f007107a0af3)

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

### gazette-1999-05-21-works-signalling-annexes p-2fb153a2790d0335b2c51943 (context by lk-645ec2d9-fde0-45a9-9c5f-f007107a0af3)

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

### gazette-1999-05-21-works-signalling-annexes p-8f01a8b093aaf17488b7d8b8 (context by lk-645ec2d9-fde0-45a9-9c5f-f007107a0af3, lk-8d2cff6c-b322-4317-a016-32592ce4700f, lk-d22dd017-de8a-4e51-ab53-33ee3842a95f)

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

### gazette-1999-05-21-works-signalling-annexes p-95eacb4181f3c5b0b762b9b6 (cited by lk-645ec2d9-fde0-45a9-9c5f-f007107a0af3, lk-8d2cff6c-b322-4317-a016-32592ce4700f, lk-d22dd017-de8a-4e51-ab53-33ee3842a95f)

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

### gazette-1999-05-21-works-signalling-annexes p-1ce1bf5a282d87e020e7b698 (context by lk-645ec2d9-fde0-45a9-9c5f-f007107a0af3, lk-8d2cff6c-b322-4317-a016-32592ce4700f, lk-d22dd017-de8a-4e51-ab53-33ee3842a95f)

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

### road-works-signalling-ministerial-decree-1999 p-014272819fa285710ce01f69 (context by lk-645ec2d9-fde0-45a9-9c5f-f007107a0af3, lk-8d2cff6c-b322-4317-a016-32592ce4700f, lk-9adfd369-7069-4083-bdf5-47bd64ee8c07, lk-9e8f9663-f660-440e-8e85-dfc5b3e7546c, lk-a7bf7200-b6cb-43dd-9565-342ff5fd98b3, lk-d22dd017-de8a-4e51-ab53-33ee3842a95f, lk-ed05f988-6610-4600-a177-0b3589728e80, lk-f2c2d730-422b-4198-b29c-6b09e32a826c, lk-f74d15f1-dd26-485a-b540-f56eba0b8d07, lk-f80510ad-fb4d-4aad-9b72-1e4fd31efd9c)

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

### road-works-signalling-ministerial-decree-1999 p-63e386793d173c824a48ba9a (cited by lk-645ec2d9-fde0-45a9-9c5f-f007107a0af3, lk-8d2cff6c-b322-4317-a016-32592ce4700f, lk-9adfd369-7069-4083-bdf5-47bd64ee8c07, lk-9e8f9663-f660-440e-8e85-dfc5b3e7546c, lk-a7bf7200-b6cb-43dd-9565-342ff5fd98b3, lk-d22dd017-de8a-4e51-ab53-33ee3842a95f, lk-ed05f988-6610-4600-a177-0b3589728e80, lk-f2c2d730-422b-4198-b29c-6b09e32a826c, lk-f74d15f1-dd26-485a-b540-f56eba0b8d07, lk-f80510ad-fb4d-4aad-9b72-1e4fd31efd9c)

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

### road-works-signalling-ministerial-decree-1999 p-892c0176aadac9ec6fd7e0b9 (context by lk-645ec2d9-fde0-45a9-9c5f-f007107a0af3, lk-8d2cff6c-b322-4317-a016-32592ce4700f, lk-9adfd369-7069-4083-bdf5-47bd64ee8c07, lk-9e8f9663-f660-440e-8e85-dfc5b3e7546c, lk-a7bf7200-b6cb-43dd-9565-342ff5fd98b3, lk-d22dd017-de8a-4e51-ab53-33ee3842a95f, lk-ed05f988-6610-4600-a177-0b3589728e80, lk-f2c2d730-422b-4198-b29c-6b09e32a826c, lk-f74d15f1-dd26-485a-b540-f56eba0b8d07, lk-f80510ad-fb4d-4aad-9b72-1e4fd31efd9c)

```text
Inhoudstafel
HOOFDSTUK I. - Signaleren van werken.
```

### walloon-worksite-signalling-decree-2020 p-f70259084ced33af36e87607 (cited by lk-645ec2d9-fde0-45a9-9c5f-f007107a0af3, lk-8d2cff6c-b322-4317-a016-32592ce4700f, lk-9adfd369-7069-4083-bdf5-47bd64ee8c07, lk-9e8f9663-f660-440e-8e85-dfc5b3e7546c, lk-a7bf7200-b6cb-43dd-9565-342ff5fd98b3, lk-d22dd017-de8a-4e51-ab53-33ee3842a95f, lk-ed05f988-6610-4600-a177-0b3589728e80, lk-f2c2d730-422b-4198-b29c-6b09e32a826c, lk-f74d15f1-dd26-485a-b540-f56eba0b8d07, lk-f80510ad-fb4d-4aad-9b72-1e4fd31efd9c)

```text
Art. 72. Het ministerieel besluit van 7 mei 1999 betreffende het signaleren van werken en verkeersbelemmeringen op de openbare weg wordt opgeheven.
```

### walloon-worksite-signalling-decree-2020 p-70e9d5bce4b787b270be14a3 (cited by lk-645ec2d9-fde0-45a9-9c5f-f007107a0af3, lk-8d2cff6c-b322-4317-a016-32592ce4700f, lk-9adfd369-7069-4083-bdf5-47bd64ee8c07, lk-9e8f9663-f660-440e-8e85-dfc5b3e7546c, lk-a7bf7200-b6cb-43dd-9565-342ff5fd98b3, lk-d22dd017-de8a-4e51-ab53-33ee3842a95f, lk-ed05f988-6610-4600-a177-0b3589728e80, lk-f2c2d730-422b-4198-b29c-6b09e32a826c, lk-f74d15f1-dd26-485a-b540-f56eba0b8d07, lk-f80510ad-fb4d-4aad-9b72-1e4fd31efd9c)

```text
Art. 73. Dit besluit treedt in werking op 1 maart 2021.
Bij wijze van overgangsmaatregel kunnen voor de toelatingen die overeenkomstig artikel 78.1.1. van de Wegcode of artikel 10, § 2, van het decreet van 19 december 2007 zijn afgeleverd vóór de inwerkingtreding van dit besluit, de signalisatie van werken, met uitzondering van werken van 1e categorie, worden geplaatst overeenkomstig het ministerieel besluit van 7 mei 1999 betreffende het signaleren van werken en verkeersbelemmeringen op de openbare weg.
```

### walloon-worksite-signalling-decree-2020 p-dd0a394e64a459594b089656 (context by lk-645ec2d9-fde0-45a9-9c5f-f007107a0af3, lk-8d2cff6c-b322-4317-a016-32592ce4700f, lk-9adfd369-7069-4083-bdf5-47bd64ee8c07, lk-9e8f9663-f660-440e-8e85-dfc5b3e7546c, lk-a7bf7200-b6cb-43dd-9565-342ff5fd98b3, lk-d22dd017-de8a-4e51-ab53-33ee3842a95f, lk-ed05f988-6610-4600-a177-0b3589728e80, lk-f2c2d730-422b-4198-b29c-6b09e32a826c, lk-f74d15f1-dd26-485a-b540-f56eba0b8d07, lk-f80510ad-fb4d-4aad-9b72-1e4fd31efd9c)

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

### walloon-worksite-signalling-decree-2020 p-2b557b142f8cfaa1ada797d5 (context by lk-645ec2d9-fde0-45a9-9c5f-f007107a0af3, lk-8d2cff6c-b322-4317-a016-32592ce4700f, lk-9adfd369-7069-4083-bdf5-47bd64ee8c07, lk-9e8f9663-f660-440e-8e85-dfc5b3e7546c, lk-a7bf7200-b6cb-43dd-9565-342ff5fd98b3, lk-d22dd017-de8a-4e51-ab53-33ee3842a95f, lk-ed05f988-6610-4600-a177-0b3589728e80, lk-f2c2d730-422b-4198-b29c-6b09e32a826c, lk-f74d15f1-dd26-485a-b540-f56eba0b8d07, lk-f80510ad-fb4d-4aad-9b72-1e4fd31efd9c)

```text
Artikel 45 is van toepassing wanneer de container zo geplaatst is dat de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen genoodzaakt zijn de rijbaan te volgen.
Een opschrift of een bord waarop in het geel, op een zwarte achtergrond, de naam staat van de verantwoordelijke voor de signalisatie en diens telefoonnummer, wordt aangebracht op één van de zijkanten van de container.
De bepalingen van de leden 1 tot 3 zijn niet van toepassing op de containers die op een parking geplaatst zijn die niet aan de rijbaan grenst en op de plaatsen waar ze het verkeer noch van de bestuurders noch van de voetgangers hinderen.
Als het niet meer mogelijk is om tot een afstand van ca. 200 m duidelijk te zien, worden containers en verkeersbelemmeringen met lampen aangegeven.
----------
(1)<BWG 2024-06-06/35, art. 31, 002; Inwerkingtreding : 28-11-2024>
HOOFDSTUK XX. - Slotbepalingen
```

### road-works-signalling-ministerial-decree-1999 p-453252e6a5562c611f3f53e4 (context by lk-645ec2d9-fde0-45a9-9c5f-f007107a0af3, lk-8d2cff6c-b322-4317-a016-32592ce4700f, lk-9adfd369-7069-4083-bdf5-47bd64ee8c07, lk-9e8f9663-f660-440e-8e85-dfc5b3e7546c, lk-a7bf7200-b6cb-43dd-9565-342ff5fd98b3, lk-d22dd017-de8a-4e51-ab53-33ee3842a95f, lk-ed05f988-6610-4600-a177-0b3589728e80, lk-f2c2d730-422b-4198-b29c-6b09e32a826c, lk-f74d15f1-dd26-485a-b540-f56eba0b8d07, lk-f80510ad-fb4d-4aad-9b72-1e4fd31efd9c)

```text
Art. 12. Voor de toelatingen, overeenkomstig artikel 78.1.1. van het koninklijk besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer, afgegeven voor de datum van de inwerkingtreding van dit besluit, mag de signalisatie voor de werken geplaatst worden zoals bepaald in het ministerieel besluit van 25 maart 1977 betreffende het signaleren van werken en verkeersbelemmeringen op de openbare weg, met uitzondering voor de werken van de 1ste categorie.
HOOFDSTUK V. - Inwerkingtreding.
```

### road-works-signalling-ministerial-decree-1999 p-a5189d61b69a91c56a96fb0a (cited by lk-645ec2d9-fde0-45a9-9c5f-f007107a0af3, lk-8d2cff6c-b322-4317-a016-32592ce4700f, lk-9adfd369-7069-4083-bdf5-47bd64ee8c07, lk-9e8f9663-f660-440e-8e85-dfc5b3e7546c, lk-a7bf7200-b6cb-43dd-9565-342ff5fd98b3, lk-d22dd017-de8a-4e51-ab53-33ee3842a95f, lk-ed05f988-6610-4600-a177-0b3589728e80, lk-f2c2d730-422b-4198-b29c-6b09e32a826c, lk-f74d15f1-dd26-485a-b540-f56eba0b8d07, lk-f80510ad-fb4d-4aad-9b72-1e4fd31efd9c)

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

### road-works-signalling-ministerial-decree-1999 p-d0d4966b031a62883b1dc4cb (context by lk-645ec2d9-fde0-45a9-9c5f-f007107a0af3, lk-8d2cff6c-b322-4317-a016-32592ce4700f, lk-9adfd369-7069-4083-bdf5-47bd64ee8c07, lk-9e8f9663-f660-440e-8e85-dfc5b3e7546c, lk-a7bf7200-b6cb-43dd-9565-342ff5fd98b3, lk-d22dd017-de8a-4e51-ab53-33ee3842a95f, lk-ed05f988-6610-4600-a177-0b3589728e80, lk-f2c2d730-422b-4198-b29c-6b09e32a826c, lk-f74d15f1-dd26-485a-b540-f56eba0b8d07, lk-f80510ad-fb4d-4aad-9b72-1e4fd31efd9c)

```text
Handtekening
Brussel, 7 mei 1999.
De Minister van Binnenlandse Zaken,
L. VAN DEN BOSSCHE
De Staatssecretaris voor Veiligheid,
J. PEETERS
```

### gazette-1999-05-21-works-signalling-annexes p-54296e676f09d4a8ced7b778 (context by lk-8d2cff6c-b322-4317-a016-32592ce4700f, lk-d22dd017-de8a-4e51-ab53-33ee3842a95f)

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

### gazette-1999-05-21-works-signalling-annexes p-0641c17db5982d14f57acc9b (cited by lk-8d2cff6c-b322-4317-a016-32592ce4700f, lk-d22dd017-de8a-4e51-ab53-33ee3842a95f, lk-ed05f988-6610-4600-a177-0b3589728e80)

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

### gazette-1999-05-21-works-signalling-annexes p-70e757faf10642c9b880ccfb (cited by lk-8d2cff6c-b322-4317-a016-32592ce4700f, lk-d22dd017-de8a-4e51-ab53-33ee3842a95f, lk-ed05f988-6610-4600-a177-0b3589728e80)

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

### road-code-1975 p-b3f415516615927788474732 (context by lk-8d2cff6c-b322-4317-a016-32592ce4700f, lk-d22dd017-de8a-4e51-ab53-33ee3842a95f)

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

### road-code-1975 p-2b1dedac0bcd49515cca219d (cited by lk-8d2cff6c-b322-4317-a016-32592ce4700f, lk-d22dd017-de8a-4e51-ab53-33ee3842a95f)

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

### road-code-1975 p-51edaa91f897d024451bb8b5 (context by lk-8d2cff6c-b322-4317-a016-32592ce4700f, lk-d22dd017-de8a-4e51-ab53-33ee3842a95f)

```text
Art. 79. AFBAKENING VAN DE OPENBARE WEG.
De randen van de openbare weg of van de rijbaan mogen gesignaleerd worden door reflectoren.
Deze reflectoren moeten zodanig aangebracht zijn dat de weggebruikers aan hun rechterzijde slechts de rode of oranje en aan hun linkerzijde slechts de witte reflectoren zien.
```

### gazette-1999-05-21-works-signalling-annexes p-74e9eca71d87a283a22c3ade (context by lk-8d2cff6c-b322-4317-a016-32592ce4700f, lk-d22dd017-de8a-4e51-ab53-33ee3842a95f, lk-ed05f988-6610-4600-a177-0b3589728e80)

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

### gazette-1999-05-21-works-signalling-annexes p-fe92a0dae3019b6b5e8f0765 (context by lk-9adfd369-7069-4083-bdf5-47bd64ee8c07, lk-a7bf7200-b6cb-43dd-9565-342ff5fd98b3)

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

### gazette-1999-05-21-works-signalling-annexes p-c545f8a5c2e7f2eaa0c373cb (cited by lk-9adfd369-7069-4083-bdf5-47bd64ee8c07, lk-a7bf7200-b6cb-43dd-9565-342ff5fd98b3)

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

### gazette-1999-05-21-works-signalling-annexes p-c81efdf71928faffcbc33b91 (cited by lk-9adfd369-7069-4083-bdf5-47bd64ee8c07, lk-a7bf7200-b6cb-43dd-9565-342ff5fd98b3)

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

### gazette-1999-05-21-works-signalling-annexes p-be33f0ce8664a4fe4ceca007 (cited by lk-9adfd369-7069-4083-bdf5-47bd64ee8c07, lk-a7bf7200-b6cb-43dd-9565-342ff5fd98b3, lk-ed05f988-6610-4600-a177-0b3589728e80)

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

### gazette-1999-05-21-works-signalling-annexes p-2b5d804f324a3533c929530e (cited by lk-9adfd369-7069-4083-bdf5-47bd64ee8c07, lk-a7bf7200-b6cb-43dd-9565-342ff5fd98b3, lk-ed05f988-6610-4600-a177-0b3589728e80)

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

### walloon-worksite-signalling-decree-2020 p-e0300e295946f19451555156 (context by lk-9adfd369-7069-4083-bdf5-47bd64ee8c07, lk-9e8f9663-f660-440e-8e85-dfc5b3e7546c, lk-a7bf7200-b6cb-43dd-9565-342ff5fd98b3, lk-f74d15f1-dd26-485a-b540-f56eba0b8d07, lk-f80510ad-fb4d-4aad-9b72-1e4fd31efd9c)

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

### walloon-worksite-signalling-decree-2020 p-bea96af5bada3677ddad4c53 (cited by lk-9adfd369-7069-4083-bdf5-47bd64ee8c07, lk-9e8f9663-f660-440e-8e85-dfc5b3e7546c, lk-a7bf7200-b6cb-43dd-9565-342ff5fd98b3, lk-f74d15f1-dd26-485a-b540-f56eba0b8d07, lk-f80510ad-fb4d-4aad-9b72-1e4fd31efd9c)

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

### walloon-worksite-signalling-decree-2020 p-5fe4e9e3c0092a901385962c (context by lk-9adfd369-7069-4083-bdf5-47bd64ee8c07, lk-9e8f9663-f660-440e-8e85-dfc5b3e7546c, lk-a7bf7200-b6cb-43dd-9565-342ff5fd98b3, lk-f74d15f1-dd26-485a-b540-f56eba0b8d07, lk-f80510ad-fb4d-4aad-9b72-1e4fd31efd9c)

```text
Inhoudstafel
HOOFDSTUK I. - Algemene bepalingen
```

### gazette-1999-05-21-works-signalling-annexes p-2d82e6bc6c0281869adb73c7 (context by lk-9e8f9663-f660-440e-8e85-dfc5b3e7546c, lk-f74d15f1-dd26-485a-b540-f56eba0b8d07, lk-f80510ad-fb4d-4aad-9b72-1e4fd31efd9c)

```text
responsable de la signalisation et son numéro de téléphone. de verantwoordelijke voor de signalisatie en diens telefoonnummer.
La hauteur des lettres et des chiffres apposés sur ce panneau est d’au De letters en cijfers op dit bord hebben een hoogte van ten minste
moins 0,06 m. 0,06 m.
```

### gazette-1999-05-21-works-signalling-annexes p-6ae3b66b74e5c5141ee5f802 (cited by lk-9e8f9663-f660-440e-8e85-dfc5b3e7546c, lk-f74d15f1-dd26-485a-b540-f56eba0b8d07)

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

### gazette-1999-05-21-works-signalling-annexes p-358d5d5aeee477c8ed7d255b (context by lk-9e8f9663-f660-440e-8e85-dfc5b3e7546c, lk-f74d15f1-dd26-485a-b540-f56eba0b8d07)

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

### gazette-1999-05-21-works-signalling-annexes p-a5af106413a10011a784f2ca (context by lk-f2c2d730-422b-4198-b29c-6b09e32a826c, lk-f80510ad-fb4d-4aad-9b72-1e4fd31efd9c)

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

### gazette-1999-05-21-works-signalling-annexes p-2370dc931f62dac1d304ba39 (cited by lk-f2c2d730-422b-4198-b29c-6b09e32a826c, lk-f80510ad-fb4d-4aad-9b72-1e4fd31efd9c)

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

### gazette-1999-05-21-works-signalling-annexes p-110b1d121225e73ac5693b8f (cited by lk-f2c2d730-422b-4198-b29c-6b09e32a826c, lk-f80510ad-fb4d-4aad-9b72-1e4fd31efd9c)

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

### gazette-1999-05-21-works-signalling-annexes p-3c2e457e9d1161d6c5ca4977 (cited by lk-f74d15f1-dd26-485a-b540-f56eba0b8d07)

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

### gazette-1999-05-21-works-signalling-annexes p-5fb78e4aabd41adbba7c7986 (context by lk-f80510ad-fb4d-4aad-9b72-1e4fd31efd9c)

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

### gazette-1999-05-21-works-signalling-annexes p-e7c965988ff729d493b9bad5 (cited by lk-f80510ad-fb4d-4aad-9b72-1e4fd31efd9c)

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

### gazette-1999-05-21-works-signalling-annexes p-29eacceba3dda7c1ce469a24 (context by lk-f80510ad-fb4d-4aad-9b72-1e4fd31efd9c)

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

### gazette-1999-05-21-works-signalling-annexes p-26b5d3a4b167b4d65171631b (context by lk-f80510ad-fb4d-4aad-9b72-1e4fd31efd9c)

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

### gazette-1999-05-21-works-signalling-annexes p-23aa6f252b711503fac6d435 (cited by lk-f80510ad-fb4d-4aad-9b72-1e4fd31efd9c)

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

### gazette-1999-05-21-works-signalling-annexes p-5e3eb4f14cb9ba3f295718ef (cited by lk-f80510ad-fb4d-4aad-9b72-1e4fd31efd9c)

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

### gazette-2025-04-29-codt-r-iv-1-1 p-d20cb55f6942716c07fc29e0 (cited by lk-148a1311-5c8a-4a7a-8354-1384b5675788, lk-63a7db1e-f6e3-462a-96eb-43baf5e67963, lk-69d24110-3a8a-4f25-8c18-b708ba9bc1dd, lk-6c75462b-a5fb-4c87-aa51-4f0e676ff6ff, lk-ba7662c5-2014-4395-a804-0ddf4d32cd33, lk-dec778f0-b293-434c-b543-173c452ff437)

```text
Article 1er. L’article R.IV.1-1 du Code du Développement territorial - Partie règlementaire, modifié en dernier lieu
par l’arrêté du Gouvernement wallon du 25 avril 2024, est remplacé par ce qui suit :
« Art. R.IV.1-1. Actes, travaux et installations exonérés du permis d’urbanisme, d’impact limité ou qui ne requièrent
pas le concours obligatoire d’un architecte.
La nomenclature qui suit détermine les actes, travaux et installations qui :
1° sont exonérés du permis d’urbanisme ;
2° sont d’impact limité au sens des articles D.IV.16 et D.IV.48 ;
3° ne requièrent pas l’intervention obligatoire d’un architecte.
Ne sont pas exonérés du permis d’urbanisme les actes et travaux qui visent la :
1° modification de l’enveloppe d’un bâtiment, d’une construction ou d’une installation, son agrandissement, sa
destruction ou sa démolition ainsi que la construction ou la reconstruction d’une véranda ou d’un volume annexe et
qui se situent dans une zone de protection au sens de l’article D.3, 45°, du Code wallon du Patrimoine ;
2° modification de l’enveloppe d’un bâtiment, d’une construction ou d’une installation, son agrandissement, sa
destruction ou sa démolition ainsi que la construction ou la reconstruction d’une véranda ou d’un volume annexe d’un
bien repris pastillé à l’inventaire régional du patrimoine ;
3° modification, la destruction, la démolition ou le déplacement d’un bien immobilier qui relève du petit
patrimoine populaire et qui bénéficie ou qui a bénéficié de l’intervention financière de la Région.
Conformément à la partie décrétale du Code, les actes et travaux d’impact limité ne préjudicient pas :
1° de l’avis préalable conforme du fonctionnaire délégué visé à l’article D.IV.17 ;
2° de l’avis préalable obligatoire du fonctionnaire délégué visé
```

### gazette-2025-04-29-codt-r-iv-1-1 p-f96512b5e0e375bbdfa7fc53 (cited by lk-148a1311-5c8a-4a7a-8354-1384b5675788, lk-63a7db1e-f6e3-462a-96eb-43baf5e67963, lk-69d24110-3a8a-4f25-8c18-b708ba9bc1dd, lk-6c75462b-a5fb-4c87-aa51-4f0e676ff6ff, lk-ba7662c5-2014-4395-a804-0ddf4d32cd33, lk-dec778f0-b293-434c-b543-173c452ff437)

```text
a) à l’article D.IV.16, alinéa 1er, 2°, si la demande implique un écart ;
b) à l’article D.IV.16, alinéa 1er, 3° si la demande implique un ou plusieurs écarts par rapport à la carte d’affectation
des sols ou au guide régional d’urbanisme ;
MONITEUR BELGE — 29.04.2025 — BELGISCH STAATSBLAD 45481
3° de l’avis préalable facultatif du fonctionnaire délégué s’il est sollicité par le collège communal.
Les actes et travaux dispensés de permis ne préjudicient pas à l’application du décret du 28 novembre 2013 relatif
à la performance énergétique des bâtiments et de ses arrêtés d’exécution conformément aux dispositions de ce décret ;
Au sens de la présente nomenclature, on entend par :
1° armoire technique : l’armoire installée à proximité d’une antenne de télécommunication ou d’un site d’antennes
et à l’intérieur de laquelle sont placés des éléments techniques nécessaires au bon fonctionnement d’une antenne ou
d’un site d’antennes de télécommunications tels que la distribution électrique, les batteries de secours, les éléments de
transmission et les systèmes de refroidissement, y compris son support ; les armoires pour le transport, la distribution
et les raccordements privés d’électricité et de gaz, à l’intérieur desquelles sont placés les éléments techniques
nécessaires au bon fonctionnement de ces installations tels que des armoires de détente ou de raccordement en gaz, des
armoires de raccordement ou de sectionnement basse et moyenne tension en électricité, des armoires de
télécommunication, des bornes de rechargement en électricité et en gaz ;
2° emprise au sol : la surface qui correspond à la projection verticale au sol, calculée à partir de l’extérieur des murs,
de l’installation ou de la construction, exception faite des saillies traditionnelles ou des éléments architecturaux tels des
oriels, des balcons en porte-à-faux non couverts, des débordements de toiture ;
3° enveloppe : l’ensemble des parois du volume protégé qui est constitué de tous les espaces d’un bâtiment qui est
```

### gazette-2025-04-29-codt-r-iv-1-1 p-bb75009463a6ed7e01954542 (cited by lk-148a1311-5c8a-4a7a-8354-1384b5675788, lk-63a7db1e-f6e3-462a-96eb-43baf5e67963, lk-6c75462b-a5fb-4c87-aa51-4f0e676ff6ff, lk-ba7662c5-2014-4395-a804-0ddf4d32cd33, lk-dec778f0-b293-434c-b543-173c452ff437)

```text
protégé, du point de vue thermique, de l’environnement extérieur (air ou eau), du sol et de tous les espaces adjacents ;
4° espace de cours et jardins : l’espace au sol à vocation d’agrément lié à une habitation situé soit à l’arrière, soit
à l’avant, soit sur le côté de celle-ci et constitué : a) soit, d’une cour qui est l’espace pourvu d’un revêtement en dur ou
en matériau discontinu ; b) soit, d’un jardin qui est l’espace végétalisé ; c) soit, d’une combinaison de ces deux éléments ;
5° installation technique visée au point Y: les équipements techniques installés sur un site à proximité des antennes
de télécommunications ou d’installations de télédistribution, de fibre optique, de transport et de distribution
d’électricité et de gaz et qui sont nécessaires au bon fonctionnement et à la sécurité du site, tels que les câbles fixés au
sol, les chemins de câbles couvrant les câbles fixés au sol, les caillebotis, les boîtiers de modules radio distants, les
concentrateurs, l’éclairage, les rambardes de sécurité amovibles, les systèmes de protection anti-foudre, les dalles de
stabilisation de mâts, transformateurs de mesure, de protections électriques et de point neutre, les batteries, les groupes
électrogènes, les murs anti-bruits autour des transformateurs, les encuvements, citernes et cuves enterrées, l’égouttage
interne ;
6° pergola : la petite structure de jardin faite de poutres en forme de toiture soutenue par des colonnes, qui sert de
support à des plantes grimpantes ;
7° propriété : un ensemble immobilier homogène en droit et en fait ;
8° ruche : une structure abritant une colonie d’abeilles ;
9° rucher : un bâtiment construit pour abriter des ruches ;
10° site technique déjà aménagé : les terrains sur lesquels se situent des installations pour la production, le
transport et la distribution d’eau potable, d’électricité ou de gaz naturel ou pour l’épuration des eaux ;
11° unité fonctionnelle : un ensemble d’éléments qui sont situés à proximité l’un de l’autre et qui, pris séparément
```

### gazette-2025-04-29-codt-r-iv-1-1 p-db7958dccc94889f3bb6142e (cited by lk-148a1311-5c8a-4a7a-8354-1384b5675788, lk-63a7db1e-f6e3-462a-96eb-43baf5e67963, lk-69d24110-3a8a-4f25-8c18-b708ba9bc1dd, lk-ba7662c5-2014-4395-a804-0ddf4d32cd33, lk-dec778f0-b293-434c-b543-173c452ff437)

```text
Artikel 1. Artikel R.IV.1-1 van het Waalse Wetboek van Ruimtelijke Ontwikkeling - Reglementair Deel, laatstelijk
gewijzigd bij het besluit van de Waalse Regering van 25 april 2024, wordt vervangen door wat volgt:
″Art. R.IV.1-1. Handelingen, werken en installaties vrijgesteld van de stedenbouwkundige vergunning, met een
beperkte impact of die de verplichte medewerking van een architect niet vereisen.
Volgende nomenclatuur bepaalt de handelingen, werken en installaties die:
1° vrijgesteld worden van een stedenbouwkundige vergunning;
2° een beperkte impact hebben in de zin van de artikelen D.IV.16 en D.IV.48;
3° niet de verplichte tussenkomst van een architect vereisen.
Van een stedenbouwkundige vergunning worden niet vrijgesteld, de handelingen en werken die betrekking
hebben op:
1° de wijziging van de bouwschil van een gebouw, van een bouwwerk of van een installatie, de uitbreiding,
vernietiging of sloop ervan en de bouw of herbouw van een veranda of van een bijgebouw en die zich bevinden in een
beschermingszone in de zin van artikel D.3, 45°, van het Waalse Ergoedwetboek;
MONITEUR BELGE — 29.04.2025 — BELGISCH STAATSBLAD 45521
2° de wijziging van de bouwschil van een gebouw, van een bouwwerk of een van installatie, de uitbreiding,
vernietiging of sloop ervan en de bouw of herbouw van een veranda of van een bijgebouw van een goed opgenomen
met stippen in de gewestelijke inventaris van het erfgoed;
3° de wijziging, de vernietiging, de sloop of de verplaatsing van een onroerend goed dat tot het klein
volkspatrimonium behoort en dat in aanmerking komt of is gekomen voor de financiële tegemoetkoming van het
Gewest.″;
```

### gazette-2025-04-29-codt-r-iv-1-1 p-10683a9cccc0438d9f27f8ff (cited by lk-148a1311-5c8a-4a7a-8354-1384b5675788, lk-63a7db1e-f6e3-462a-96eb-43baf5e67963, lk-69d24110-3a8a-4f25-8c18-b708ba9bc1dd, lk-ba7662c5-2014-4395-a804-0ddf4d32cd33, lk-dec778f0-b293-434c-b543-173c452ff437)

```text
Overeenkomstig het decreetgevend deel van het Wetboek doen de handelingen en werken met een beperkte
impact geen afbreuk aan:
1° het voorafgaand eensluidend advies van de gemachtigd ambtenaar bedoeld in artikel D.IV.17 ;
2° het voorafgaand eensluidend advies van de gemachtigd ambtenaar bedoeld
a) in artikel D.IV.16, eerste lid, 2°, indien de aanvraag een afwijking inhoudt;
b) in artikel D.IV.16, eerste de lid, 3°, wanneer de aanvraag één of meerdere afwijkingen inhoudt ten opzichte van
de bodembestemmingskaart of de gewestelijke handleiding voor stedenbouw″;
3° het facultatief voorafgaand advies van de gedelegeerde ambtenaar indien het gemeentecollege hierom vraagt.
De handelingen en werken die zijn vrijgesteld van vergunningen doen geen afbreuk aan de toepassing van het
decreet van 28 november 2013 betreffende de energieprestatie van gebouwen en zijn uitvoeringsbesluiten overeen-
komstig de bepalingen van dit decreet;
In de zin van deze nomenclatuur wordt verstaan onder :
1° technische kast : kast, geplaatst in de nabijheid van een telecommunicatieantenne of een locatie voor
telecommunicatieantennes en waarin de nodige technische elementen geplaatst zijn voor de goede werking van een
telecommunicatieantenne of een locatie voor telecommunicatieantennes, zoals elektriciteitsdistributie, noodbatterijen,
transmissie-elementen en koelsystemen, met inbegrip van het steunelement; kasten voor het transport, de distributie
en de particuliere aansluiting van elektriciteit en gas, waarin de technische elementen zijn ondergebracht die nodig zijn
voor de goede werking van deze installaties, zoals gasverbindingskasten, laag- en middenspanningskasten voor het
aansluiten of afsluiten van elektriciteit, telecommunicatiekasten, laad- en losstations voor elektriciteit en gas;
2° grondinneming : het oppervlak dat overeenkomt met de verticale projectie op de grond, berekend van de
```

### gazette-2025-04-29-codt-r-iv-1-1 p-6f266f555cdf152b9d260ab3 (cited by lk-148a1311-5c8a-4a7a-8354-1384b5675788, lk-63a7db1e-f6e3-462a-96eb-43baf5e67963, lk-ba7662c5-2014-4395-a804-0ddf4d32cd33, lk-dec778f0-b293-434c-b543-173c452ff437)

```text
buitenkant van de muren, installatie of constructie, met uitzondering van het traditionele uitspringend deel of de
architectonische elementen zoals erkers, onbedekte overhangende balkons en dakoverstekken;
3° bouwschil : geheel van muren van het beschermde volume, gevormd door alle ruimten van een gebouw dat
thermisch beschermd wordt van de buitenomgeving (lucht of water), van de bodem en alle omgevende ruimtes;″
4° binnenplaats en tuin: de bij een woning behorende grondoppervlakte voor belevingsdoeleinden, gelegen hetzij
aan de achterzijde, hetzij aan de voorzijde of aan de zijkant van de woning en bestaande uit: a) een binnenplaats, zijnde
de ruimte voorzien van een verhard oppervlak of discontinu materiaal; b) een tuin, zijnde de begroeide ruimte; c) een
combinatie van deze twee elementen;
5° technische installatie bedoeld in punt Y : de technische uitrustingen, geplaatst in de nabijheid van de
telecommunicatieantennes of kabeltelevisie-, glasvezel-, elektriciteits- en gastransmissie- en -distributie-installaties en
die nodig zijn voor de goede werking en de veiligheid van de locatie, zoals aan de grond vastgemaakte kabels, de
kabelgoten die bovenop aan de grond vastgemaakte kabels gevestigd zijn, de roostervloerplaten, de behuizing voor
radiomodules op afstand, de verlichting, de verwijderbare veiligheidshandleiders, de bliksemafleidsystemen of de
stabilisatieplaten voor masten, meet-, elektrische beveiligings- en nulpunttransformatoren, batterijen, generatoren,
geluidsschermen rond transformatoren, ondergrondse kuipen, tanks en vaten, interne drainage;
6° pergola: de kleine tuinstructuur bestaande uit dakvormige balken, ondersteund door kolommen, die
klimplanten ondersteunen;
7° eigendom: een in feite en in rechte homogeen onroerend geheel;
8° bijenkorf: structuur waarin een bijenvolk ondergebracht is ;
9° bijenkast: een gebouw, opgetrokken om bijenkorven in onder te brengen ;
```

### gazette-2025-04-29-codt-r-iv-1-1 p-7941befad215c45d62493969 (context by lk-148a1311-5c8a-4a7a-8354-1384b5675788, lk-63a7db1e-f6e3-462a-96eb-43baf5e67963, lk-69d24110-3a8a-4f25-8c18-b708ba9bc1dd, lk-6c75462b-a5fb-4c87-aa51-4f0e676ff6ff, lk-ba7662c5-2014-4395-a804-0ddf4d32cd33, lk-dec778f0-b293-434c-b543-173c452ff437)

```text
Art. 6. A l’article 152 du même arrêté du 25 avril 2024, tel que modifié par l’arrêté du Gouvernement wallon du
23 juillet 2024, les modifications suivantes sont apportées :
1° à l’alinéa 2, les mots « 43, 1° à 26°, a), 45, 2° « sont abrogés ;
2° à l’alinéa 2, la phrase « Le dernier alinéa de l’article 43 insérant une rubrique « Z/1 « , « Commerces « entre en
vigueur le 1er août 2024 » est abrogée.
```

### gazette-2025-04-29-codt-r-iv-1-1 p-ed16b4f394ed0b58a38753cd (cited by lk-148a1311-5c8a-4a7a-8354-1384b5675788, lk-63a7db1e-f6e3-462a-96eb-43baf5e67963, lk-69d24110-3a8a-4f25-8c18-b708ba9bc1dd, lk-6c75462b-a5fb-4c87-aa51-4f0e676ff6ff, lk-ba7662c5-2014-4395-a804-0ddf4d32cd33, lk-dec778f0-b293-434c-b543-173c452ff437)

```text
Art. 7. Le présent arrêté entre en vigueur le 1er mai 2025.
Par dérogation à l’alinéa 1er, les rubriques U1, V1 et V2 reprises à l’article 1er entre en vigueur le 1er juillet 2025.
```

### gazette-2025-04-29-codt-r-iv-1-1 p-98ea961f61093908f58bda7f (context by lk-148a1311-5c8a-4a7a-8354-1384b5675788, lk-63a7db1e-f6e3-462a-96eb-43baf5e67963, lk-69d24110-3a8a-4f25-8c18-b708ba9bc1dd, lk-6c75462b-a5fb-4c87-aa51-4f0e676ff6ff, lk-ba7662c5-2014-4395-a804-0ddf4d32cd33, lk-dec778f0-b293-434c-b543-173c452ff437)

```text
Art. 8. Le Ministre qui a l’aménagement du territoire dans ses attributions est chargé de l’exécution du présent
arrêté.
Namur, le 10 avril 2025.
Pour le Gouvernement :
Le Ministre-Président et Ministre du Budget, des Finances, de la Recherche et du Bien-être animal,
A. DOLIMONT
Le Ministre du Territoire, des Infrastructures, de la Mobilité et des Pouvoirs locaux,
F. DESQUESNES
VERTALING
WAALSE OVERHEIDSDIENST
[C − 2025/003388]
10 APRIL 2025. — Besluit van de Waalse Regering ter vervanging van artikel R.IV.1-1 van hetWaalse Wetboek
van Ruimtelijke Ontwikkeling - Reglementair deel
De Waalse Regering,
Gelet op het Wetboek van Ruimtelijke Ontwikkeling, artikel D.IV.1, laatst gewijzigd bij het decreet van
13 december 2023;
Gelet op het Waalse Wetboek van Ruimtelijke Ontwikkeling (Reglementair deel);
Gelet op het rapport van 20 september 2024, opgemaakt overeenkomstig artikel 3, 2°, van het decreet van
11 april 2014 houdende uitvoering van de resoluties van de Vrouwenconferentie van de Verenigde Naties die
in september 1995 in Peking heeft plaatsgehad en tot integratie van de genderdimensie in het geheel van de
```

### walloon-planning-code-codt-regulatory-part-fr p-f952b1e481a4bb2b78a3091a (context by lk-63a7db1e-f6e3-462a-96eb-43baf5e67963, lk-6c75462b-a5fb-4c87-aa51-4f0e676ff6ff)

```text
NL
FR
DE
Autres informations et services officiels: www.belgium.be
Menu
Moniteur belge
Annexe Personnes
morales
Banque de
données Justel
FAQ
Home
Banque de données Justel
Dossier numéro : 2016122250
Haut de la page
Haut de la page
```

### walloon-planning-code-codt-regulatory-part-fr p-ff44a6af6ee89c51aaa36904 (cited by lk-63a7db1e-f6e3-462a-96eb-43baf5e67963, lk-6c75462b-a5fb-4c87-aa51-4f0e676ff6ff)

```text
Titre
2017A70033
22 DECEMBRE 2016. - Code wallon du développement territorial - Partie règlementaire(NOTE : Consultation des versions antérieures à partir du 03-04-2017 et mise à jour au 12-10-2026)
Source: Service public de Wallonie
Publication: 3 avril 2017
Numéro: 2017A70033
page: 47208
Dossier numéro: 2016-12-22/50
Entrée en vigueur : 1 juin 2017
33 versions archivées
24 arrêtés d'exécution
```

### walloon-planning-code-codt-regulatory-part-fr p-56e578bbbfaf18d896967136 (context by lk-63a7db1e-f6e3-462a-96eb-43baf5e67963, lk-6c75462b-a5fb-4c87-aa51-4f0e676ff6ff)

```text
Table des matières
```

### walloon-planning-code-codt-regulatory-part-fr p-45053659d0e8a837dfd01550 (context by lk-63a7db1e-f6e3-462a-96eb-43baf5e67963, lk-6c75462b-a5fb-4c87-aa51-4f0e676ff6ff)

```text
Art. R.IV.1-1.[1 Actes, travaux et installations exonérés du permis d'urbanisme, d'impact limité ou qui ne requièrent pas le concours obligatoire d'un architecte.
La nomenclature qui suit détermine les actes, travaux et installations qui :
1° sont exonérés du permis d'urbanisme ;
2° sont d'impact limité au sens des articles D.IV.16 et D.IV.48 ;
3° ne requièrent pas l'intervention obligatoire d'un architecte.
Ne sont pas exonérés du permis d'urbanisme les actes et travaux qui visent la :
1° modification de l'enveloppe d'un bâtiment, d'une construction ou d'une installation, son agrandissement, sa destruction ou sa démolition ainsi que la construction ou la reconstruction d'une véranda ou d'un volume annexe et qui se situent dans une zone de protection au sens de l'article D.3, 45°, du Code wallon du Patrimoine ;
2° modification de l'enveloppe d'un bâtiment, d'une construction ou d'une installation, son agrandissement, sa destruction ou sa démolition ainsi que la construction ou la reconstruction d'une véranda ou d'un volume annexe d'un bien repris pastillé à l'inventaire régional du patrimoine ;
3° modification, la destruction, la démolition ou le déplacement d'un bien immobilier qui relève du petit patrimoine populaire et qui bénéficie ou qui a bénéficié de l'intervention financière de la Région.
Conformément à la partie décrétale du Code, les actes et travaux d'impact limité ne préjudicient pas :
1° de l'avis préalable conforme du fonctionnaire délégué visé à l'article D.IV.17 ;
2° de l'avis préalable obligatoire du fonctionnaire délégué visé
a) à l'article D.IV.16, alinéa 1er, 2°, si la demande implique un écart ;
b) à l'article D.IV.16, alinéa 1er, 3° si la demande implique un ou plusieurs écarts par rapport à la carte d'affectation des sols ou au guide régional d'urbanisme ;
3° de l'avis préalable facultatif du fonctionnaire délégué s'il est sollicité par le collège communal.
Les actes et travaux dispensés de permis ne préjudicient pas à l'application du décret du 28 novembre 2013 relatif à la performance énergétique des bâtiments et de ses arrêtés d'exécution conformément aux dispositions de ce décret ;
Au sens de la présente nomenclature, on entend par :
1° armoire technique : l'armoire installée à proximité d'une antenne de télécommunication ou d'un site d'antennes et à l'intérieur de laquelle sont placés des éléments techniques nécessaires au bon fonctionnement d'une antenne ou d'un site d'antennes de télécommunications tels que la distribution électrique, les batteries de secours, les éléments de transmission et les systèmes de refroidissement, y compris son support ; les armoires pour le transport, la distribution et les raccordements privés d'électricité et de gaz, à l'intérieur desquelles sont placés les éléments techniques nécessaires au bon fonctionnement de ces installations tels que des armoires de détente ou de raccordement en gaz, des armoires de raccordement ou de sectionnement basse et moyenne tension en électricité, des armoires de télécommunication, des bornes de rechargement en électricité et en gaz ;
2° emprise au sol : la surface qui correspond à la projection verticale au sol, calculée à partir de l'extérieur des murs, de l'installation ou de la construction, exception faite des saillies traditionnelles ou des éléments architecturaux tels des oriels, des balcons en porte-à-faux non couverts, des débordements de toiture ;
3° enveloppe : l'ensemble des parois du volume protégé qui est constitué de tous les espaces d'un bâtiment qui est protégé, du point de vue thermique, de l'environnement extérieur (air ou eau), du sol et de tous les espaces adjacents ;
```

### walloon-planning-code-codt-regulatory-part-fr p-ef1159c30b54c887428bef6a (cited by lk-63a7db1e-f6e3-462a-96eb-43baf5e67963, lk-6c75462b-a5fb-4c87-aa51-4f0e676ff6ff)

```text
4° espace de cours et jardins : l'espace au sol à vocation d'agrément lié à une habitation situé soit à l'arrière, soit à l'avant, soit sur le côté de celle-ci et constitué : a) soit, d'une cour qui est l'espace pourvu d'un revêtement en dur ou en matériau discontinu ; b) soit, d'un jardin qui est l'espace végétalisé ; c) soit, d'une combinaison de ces deux éléments ;
5° installation technique visée au point Y: les équipements techniques installés sur un site à proximité des antennes de télécommunications ou d'installations de télédistribution, de fibre optique, de transport et de distribution d'électricité et de gaz et qui sont nécessaires au bon fonctionnement et à la sécurité du site, tels que les câbles fixés au sol, les chemins de câbles couvrant les câbles fixés au sol, les caillebotis, les boîtiers de modules radio distants, les concentrateurs, l'éclairage, les rambardes de sécurité amovibles, les systèmes de protection anti-foudre, les dalles de stabilisation de mâts, transformateurs de mesure, de protections électriques et de point neutre, les batteries, les groupes électrogènes, les murs anti-bruits autour des transformateurs, les encuvements, citernes et cuves enterrées, l'égouttage interne ;
6° pergola : la petite structure de jardin faite de poutres en forme de toiture soutenue par des colonnes, qui sert de support à des plantes grimpantes ;
7° propriété : un ensemble immobilier homogène en droit et en fait ;
8° ruche : une structure abritant une colonie d'abeilles ;
9° rucher : un bâtiment construit pour abriter des ruches ;
10° site technique déjà aménagé : les terrains sur lesquels se situent des installations pour la production, le transport et la distribution d'eau potable, d'électricité ou de gaz naturel ou pour l'épuration des eaux ;
11° unité fonctionnelle : un ensemble d'éléments qui sont situés à proximité l'un de l'autre et qui, pris séparément peuvent avoir des fonctions différentes mais qui, conjointement, contribuent à remplir une seule fonction principale ;
12° volume annexe : une construction d'un volume isolé, situé sur la même propriété que le bâtiment principal et qui forme une unité fonctionnelle avec celui-ci ;
13° volume secondaire : un volume contigu au bâtiment principal, autre qu'une véranda et qui forme une unité fonctionnelle avec celui-ci ; le volume secondaire peut être raccordé au volume principal par un élément avec toiture. " ;
14° point d'accès sans fil à portée limitée : un équipement d'accès sans fil au réseau à faible puissance, de taille réduite et de portée limitée, comprenant différents éléments tels qu'une unité de traitement du signal, une unité de radiofréquence, un système d'antenne, des connections câblées et un boitier, et utilisant le spectre radioélectrique sous licence ou en exemption de licence ou une combinaison de spectre radioélectrique sous licence et en exemption de licence, qui peut être utilisé comme une partie d'un réseau de communications électroniques public, qui peut être équipé d'une ou plusieurs antennes à faible impact visuel, et qui permet l'accès sans fil des utilisateurs aux réseaux de communications électroniques quelle que soit la topologie de réseau sous-jacente, qu'il s'agisse d'un réseau mobile ou fixe ;
15° zone d'actes et travaux : le périmètre géographique au sein duquel sont exécutés les actes et travaux ou implantées les installations visées par la nomenclature ;
16° zone soumise à un aléa élevé d'inondation : la zone d'actes et travaux est située en tout ou en partie dans une zone d'aléa élevé par débordement de cours d'eau ou axe d'aléa élevé par ruissellement concentré identifié dans la cartographie de l'aléa d'inondation adoptée par l'autorité de bassin en application de l'article D.53-2 du livre II du Code de l'environnement ;
17° engin de mobilité active : les cycles au sens du 2.15.1, les engins de déplacement non motorisé au sens du 2.15.2, 1°, et les cycles motorisés au sens de l'article 2.15.3 du Code de la route.
(Image non reprise pour des raisons techniques, voir M.B. du 29-04-2025, p. 45482)
".]1
----------
(1)<ARW 2025-04-10/08, art. 1, 027; En vigueur : 01-05-2025>
```

### walloon-planning-code-codt-regulatory-part-fr p-cc2f3631fa45e2e0dcd6ad0e (context by lk-63a7db1e-f6e3-462a-96eb-43baf5e67963, lk-6c75462b-a5fb-4c87-aa51-4f0e676ff6ff)

```text
Art. R.IV.1-1_COMMUNAUTE_GERMANOPHONE.
Actes, travaux et installations exonérés du permis d'urbanisme, d'impact limité ou qui ne requièrent pas le concours obligatoire d'un architecte.
La nomenclature qui suit détermine les actes, travaux et installations qui :
1° sont exonérés du permis d'urbanisme;
2° sont d'impact limité au sens des articles D.IV.15 et D.IV.48;
3° ne requièrent pas l'intervention obligatoire d'un architecte.
[3 ...]3
[1 [3 ...]3]1
[2 Les actes et travaux d'impact limité ne préjudicient pas :
1° de l'avis préalable conforme [3 du Gouvernement]3 visé à l'article D.IV.17 ;
2° de l'avis préalable obligatoire [3 du Gouvernement]3 visé à l'article D.IV.16, alinéa 1er, 3° et 2°, si la demande implique un ou plusieurs écarts par rapport à la carte d'affectation des sols ou au guide régional d'urbanisme ;
3° de l'avis préalable facultatif [3 du Gouvernement]3 s'il est sollicité par le collège communal.
Les actes et travaux dispensés de permis ne préjudicient pas à l'application du décret du 28 novembre 2013 relatif à la performance énergétique des bâtiments et de ses arrêtés d'exécution.]2
[2 Au sens de la présente nomenclature, on entend par :
1° armoire technique : l'armoire installée à proximité d'une antenne de télécommunication ou d'un site d'antennes et à l'intérieur de laquelle sont placés des éléments techniques nécessaires au bon fonctionnement d'une antenne ou d'un site d'antennes de télécommunications tels que la distribution électrique, les batteries de secours, les éléments de transmission et les systèmes de refroidissement, y compris son support ; les armoires pour le transport, la distribution et les raccordements privés d'électricité et de gaz, à l'intérieur desquelles sont placés les éléments techniques nécessaires au bon fonctionnement de ces installations tels que des armoires de détente ou de raccordement en gaz, des armoires de raccordement ou de sectionnement basse et moyenne tension en électricité, des armoires de télécommunication, des bornes de rechargement en électricité et en gaz ;
2° emprise au sol : la surface qui correspond à la projection verticale au sol, calculée à partir de l'extérieur des murs, de l'installation ou de la construction, exception faite des saillies traditionnelles ou des éléments architecturaux tels des oriels, des balcons en porte-à-faux non couverts, des débordements de toiture ;
[4 2.1 bâtiment : construction autonome couverte accessible aux humains et appropriée ou destinée à protéger des humains, des animaux ou des objets;]4
3° enveloppe : l'ensemble des parois du volume protégé qui est constitué de tous les espaces d'un bâtiment qui est protégé, du point de vue thermique, de l'environnement extérieur (air ou eau), du sol et de tous les espaces adjacents ;
4° espace de cours et jardins : l'espace au sol [4 ...]4 lié à une habitation situé soit à l'arrière, soit à l'avant, soit sur le côté de celle-ci et constitué :
a) soit d'une cour qui est l'espace pourvu d'un revêtement en dur ou en matériau discontinu,
```

### walloon-planning-code-codt-regulatory-part-fr p-4eb7062e9e764f9c68aa0ce1 (context by lk-63a7db1e-f6e3-462a-96eb-43baf5e67963, lk-6c75462b-a5fb-4c87-aa51-4f0e676ff6ff)

```text
Urbanisme Avis d'annonce de projet (Erratum, voir M.B. 28-02-2020, p. 12090)
Annexe 24 (remplace l'annexe 26 du Code du Développement territorial) :
Urbanisme - Avis d'enquête publique (Erratum, voir M.B. 28-02-2020, p. 12092)
Annexe 25 (remplace l'annexe 27 du Code du Développement territorial) :
Aménagement du territoire Avis d'enquête publique (Erratum, voir M.B. 28-02-2020, p. 12094)]1
----------
(1)<ACG 2019-12-19/34, art. 90, 007; En vigueur : 01-01-2020>
(2)<ACG 2021-07-01/10, art. 4, 015; En vigueur : 01-09-2021>
(3)<ACG 2021-07-01/10, art. 19, 015; En vigueur : 01-09-2021>
(4)<ACG 2021-07-01/10, art. 20, 015; En vigueur : 01-09-2021>
(5)<ACG 2021-07-01/10, art. 21, 015; En vigueur : 01-09-2021>
(6)<ACG 2023-01-26/19, art. 10, 023; En vigueur : 01-02-2023>
(7)<ACG 2023-01-26/19, art. 11, 023; En vigueur : 01-02-2023>
(8)<ACG 2023-01-26/19, art. 12, 023; En vigueur : 01-02-2023>
```

### walloon-planning-code-codt-regulatory-part-fr p-2cfce0f63a3b626e66afea44 (cited by lk-63a7db1e-f6e3-462a-96eb-43baf5e67963, lk-6c75462b-a5fb-4c87-aa51-4f0e676ff6ff)

```text
Fiche des modifications
Arrêté communauté germanophone du 27-08-2026 publié le 12-10-2026
Article modifié : R.IV.63-1
Arrêté région wallonne du 16-07-2026 publié le 30-07-2026
Article modifié : R.I.12-8
Arrêté région wallonne du 16-07-2026 publié le 30-07-2026
Articles modifiés :
R.IV.25-1; R.IV.25-2
Arrêté communauté germanophone du 04-12-2025 publié le 10-06-2026
Article modifié : R.IV.22-2
Arrêté région wallonne du 13-05-2026 publié le 27-05-2026
Articles modifiés :
R.I.13-1; R.IV.26-1; R.IV.26-2; R.IV.26-3; R.IV.30-1; R.IV.30-2; R.IV.30-3; R.IV.32-2; R.IV.37-1; R.IV.113/1-1; R.VIII.17; N29
Arrêté communauté germanophone du 29-08-2025 publié le 02-10-2025
Article modifié : R.IV.1-1
Arrêté région wallonne du 28-08-2025 publié le 22-09-2025
Articles modifiés :
R.IV.26-1; R.IV.26-3; R.IV.28-2; R.IV.30-1; R.IV.30-3; N4; N5; N5/1; N6; N7; N8; N9; N10; N11; N15
Arrêté région wallonne du 10-04-2025 publié le 29-04-2025
Articles modifiés :
```

### walloon-planning-code-codt-regulatory-part-fr p-7bec84aa95e0e1d7c3f6f32d (context by lk-63a7db1e-f6e3-462a-96eb-43baf5e67963, lk-6c75462b-a5fb-4c87-aa51-4f0e676ff6ff)

```text
R.IV.1-1; R.IV.4-3; R.IV.35-1
Arrêté région wallonne du 25-04-2024 publié le 30-07-2024
Articles modifiés :
R.0.1-1; R.I.3-1.; R.I.11-3; R.I.11-4; R.I.11-5; R.I.11-7; R.I.12.2; R.I.12.4; R.i.12.5; R.i.12.7; ; R.II.45.4; R.II.47; R.II.49.1; R.II.49.2; R.II.50.1; R.II.51.1; R.II.52.1; R.II.66.1; R.IV.4-9; R.IV-66.1; R.IV.66.2; R.IV.97.1; R.V.1-1; R.V.4-1; R.VI.17.1; R.VI.25.2; R.VI.25.2; R.VI.29.1; R.VI.32.2; R.VI.51-1; R.VI.51-2; R.VI.51.3; R.VI.56-1; R.VI.56-2; R.VI.57-1; R.VI.57-2; R.VI.57-4; R.VI.57-5; R.VI.59-1; R.VII.3-1; R.VII.3-2
Articles modifiés :
R.VIII.4.1; R.VIII.8.1; R.VIII.10.1; R.VIII.31.1; R.VIII.33.1; R.VIII.34.2
Articles modifiés :
R.0.1-1; R.0.1-2; R.I.2-1; R.I.5-1; R.I.5-2; R.I.5-3; R.I.5-4; R.I.5-6; R.I.6-2; R.1.6-5; R.1.10-2; R.I.10-3; R.1.10-4; R.I.12-1; R.I.12-2; R.I.12-3; R.I.12-4; R.I.12-5; R.I.12-6; R.13-1
Articles modifiés :
R.II.21-9/1; R.II.33-1; R.II.33-2; R.II.36-3; R.II.36-5; R.II.36-6; R.II.36-10; R.II.37-11; R.II.42-1; R.II.45-1; R.II.54/4-1- R.II.54/5-2; R.II.54/7-; R.II.54/8-1; R.II.54/9-1- R.II.54/11; R.III.3-1; R.IV.1-1; R.IV.1-2; R.IV.4-1; R.IV.4-2; R.IV.4-5; R.IV.4-6; R.IV.4-7-R.IV.4-11; R.IV.22-1-R.IV.22-3; R.IV.26-1-R.IV.26-3; R.IV.30-1; R.IV.30-3; R.IV.35-1; R.IV.40-1; R.IV.45-2; R.IV.45-3; R.IV.54-1-R.IV.54.3; R.IV.54/2-1-R.IV.54/2-4; RIV.54/3-1
Articles modifiés :
RIV.54/5-1; R.IV.66-1; R.IV.69-1; R.IV.97-1; R.V.1-1; R.V.1-2; R.V.1-5; R.V.2-1; R.V.2-2; R.V.3-1; R.V.7-1; R.V.16/2-1-R.V.16/2-3; R.V.16/5-1; R.V.16/6-1; R.V.16/7-1; R.V.16/8-1; R.V.19-3; R.V.19-7; R.V.19-11; R.VI.59-1; R.VII.3-1-R.VII.3-2; R.VII.19-1-R.VII.19-2; R.VIII.5/4-1; R.VIII.5/11-1; R.VIII.12-1; R.VIII.31-1; R.VIII.33-1 ; R.VIII.40-1-R.VIII.45-1; R.VIII.54-1
Arrêté communauté germanophone du 18-04-2024 publié le 28-05-2024
Articles modifiés :
R.0.1-1; R.0.1-2; R.I.6-1; R.I.6-2; R.I.6-3; R.I.6-4; R.I.6-5
Articles modifiés :
RII.21-11; RII.36-5; RII.36-11; RII.37-14; RII.45-1; RII.57-1-; RII.57-1-3; RII.57-3-1- RII.57-3-2; RII.57-7-1; RII.57-9-1; R.IV.1-1; R.IV.1-2; R.IV.4-1; R.IV.4-3; R.IV.26-1; R.IV.26-2; R.IV.26-3; R.IV.28-1; R.IV.28-2; R.IV.35-1; R.IV.40-1; R.IV.45-5; R.IV.54-4; R.IV.54-5; R.IV.60-1; R.IV.72-1; R.IV.73-1; R.IV.73-1-1; R.IV.73-1-2; R.IV.109.5-1-R.IV.109.11-1; R.IV.109.7-1; R.VII.1ter-1; R.VII.1ter-2; R.VII.4-1; R.VII.18-1; R.VII.18-2
Articles modifiés :
R.VII.18-3; R.VIII.7-1; N
Articles modifiés :
```

### gazette-2025-04-29-codt-r-iv-1-1 p-9501626ff2901a452f2433e6 (context by lk-69d24110-3a8a-4f25-8c18-b708ba9bc1dd, lk-ba7662c5-2014-4395-a804-0ddf4d32cd33)

```text
Vu l’avis 77.420/4 du Conseil d’État, donné le 19 février 2025, en application de l’article 84, § 1er, alinéa 1er, 2°, des
lois sur le Conseil d’État, coordonnées le 12 janvier 1973 ;
Considérant le règlement (UE) 2022/2577 du Conseil du 22 décembre 2022 établissant un cadre en vue d’accélérer
le déploiement des énergies renouvelables ;
Considérant la directive (UE) 2023/2413 du Parlement européen et du Conseil du 18 octobre 2033 modifiant la
directive (UE) 2018/2001, le règlement (UE) 2018/1999 et la directive 98/70/CE en ce qui concerne la promotion de
l’énergie produite à partir de sources renouvelables, et abrogeant la directive (UE) 2015/652 du Conseil ;
Considérant le décret du 29 avril 2024 relatif à l’accélération du déploiement des énergies renouvelables ;
Considérant l’arrêté du Gouvernement wallon du 15 février 2024 remplaçant la partie règlementaire du Code
wallon du Patrimoine et portant des dispositions diverses ;
Considérant l’arrêté du Gouvernement wallon du 23 juillet 2024 reportant l’entrée en vigueur des articles 43 et 45,
2°, ainsi que de certaines annexes de l’arrêté du Gouvernement wallon du 25 avril 2024 modifiant le Code du
développement territorial, partie règlementaire et abrogeant diverses dispositions en la matière ;
Considérant l’avis du Groupe transversal Inondation, donné le 28 novembre 2024 ;
Sur la proposition du Ministre du Territoire ;
Après délibération,
Arrête :
```

### gazette-2025-04-29-codt-r-iv-1-1 p-9bf0feb03a2be12bbf219053 (context by lk-69d24110-3a8a-4f25-8c18-b708ba9bc1dd)

```text
§ 1, eerste lid, 2°, van de wetten op de Raad van State, gecoördineerd op 12 januari 1973;
Gelet op Verordening (EU) 2022/2577 van de Raad van 22 december 2022 tot vaststelling van een kader om de inzet
van hernieuwbare energie te versnellen;
Gelet op de Richlijn (EU) 2023/2413 van het Europees Parlement en de Raad van 18 oktober 2033 tot wijziging van
Richtlijn (EU) 2018/2001, Verordening (EU) 2018/1999 en Richtlijn 98/70/EG wat de bevordering van energie uit
hernieuwbare bronnen betreft, en tot intrekking van Richtlijn (EU) 2015/652 van de Raad;
Gelet op het decreet van 29 april 2024 betreffende het versneld uitrollen van hernieuwbare energiebronnen;
Gelet op het besluit van de Waalse Regering van 15 februari 2024 ter vervanging van het reglementair gedeelte van
het Waalse Erfgoedwetboek en houdende diverse bepalingen;
Gelet op het besluit van de Waalse Regering van 23 juli 2024 tot uitstel van de inwerkingtreding van de artikelen 43
en 45, 2°, alsook van bepaalde bijlagen bij het besluit van de Waalse Regering van 25 april 2024 tot wijziging van het
Waalse Wetboek van Ruimtelijke Ontwikkeling - Reglementair Deel en tot opheffing van diverse bepalingen ter zake
Gelet op het advies van de Overkoepelende Groep Overstromingen, uitgebracht op 28 november 2024;
Op de voordracht van de Minister van Ruimtelijk Beleid;
Na beraadslaging,
Besluit:
```

### walloon-heritage-code-2023-fr p-6d2c4dcdfd73552a058a82da (cited by lk-69d24110-3a8a-4f25-8c18-b708ba9bc1dd)

```text
17° la fiche patrimoniale : l'outil d'évaluation patrimoniale d'un bien relevant du patrimoine, évolutif et établi par le service désigné par le Gouvernement, qui constitue une aide à la décision dans le cadre d'une inscription sur la liste de sauvegarde, d'une demande de classement, de déclassement ou de requalification, d'une demande d'autorisation patrimoniale ou d'établissement d'un plan opérationnel patrimonial;
18° le fonctionnaire délégué de l'Urbanisme : l'agent visé à l'article D.I.3 du CoDT;
19° les fouilles archéologiques : les opérations archéologiques qui impliquent la modification d'un bien ou d'un terrain, par le creusement, le décapage ou le prélèvement d'un ou plusieurs biens archéologiques, destinée à améliorer la connaissance par l'enregistrement et l'exploitation des données récoltées, parmi lesquelles on distingue les fouilles :
a) de sauvetage : les fouilles relatives à un bien, un terrain ou un site archéologique en cours de destruction totale ou partielle;
b) préventives : les fouilles relatives à un bien ou un terrain menacé de destruction totale ou partielle dans un délai rapproché et de manière inéluctable, en particulier dans le cadre d'un projet d'aménagement ou d'urbanisme;
c) de programme : les fouilles planifiées à long terme et nécessaires à l'étude d'un thème scientifique précis ou d'un site archéologique dans son intégralité;
20° l'inventaire régional du patrimoine : l'outil de recensement du patrimoine bâti et non bâti de la compétence de la Région wallonne, qui présente, en tout ou en partie, une valeur patrimoniale au regard des intérêts et des critères visés à l'article D.2;
21° la liste de sauvegarde : la liste des biens protégés à titre temporaire en raison d'une menace de destruction, de démolition ou de modification, provisoire ou définitive, et qui sont susceptibles d'être classés;
22° le ministre : le ministre qui a les monuments et les sites au sens de l'article 6, § 1er, I, 7°, de la loi spéciale du 8 août 1980 de réformes institutionnelles dans ses attributions;
23° le monument : la réalisation architecturale, sculpturale ou végétale isolée, en ce compris les éléments immobilisés par incorporation ou destination et les biens mobiliers qui en font partie intégrante, notamment l'équipement complémentaire et les éléments décoratifs, et qui présente une valeur patrimoniale au regard des critères et intérêts visés à l'article D.2;
24° les opérations archéologiques : l'ensemble des opérations relatives aux prospections, aux sondages, aux fouilles et aux suivis archéologiques, en ce compris l'établissement des rapports y relatifs et leur publication;
25° le patrimoine exceptionnel : l'ensemble des biens classés qui présentent un intérêt patrimonial majeur à l'échelle régionale et dont la liste est déterminée par un arrêté du Gouvernement;
26° le patrimoine mondial : tout bien ou ensemble de biens dont la valeur universelle exceptionnelle est reconnue par l'Organisation des Nations Unies pour l'Education, la Science et la Culture, en abrégé l'UNESCO, en application de la Convention concernant la protection du patrimoine mondial culturel et naturel;
27° le permis d'environnement : le permis visé à l'article 1er, alinéa 1er, 1°, du décret du 11 mars 1999 relatif au permis d'environnement;
28° [1 ...]1
29° le permis d'urbanisation : le permis visé à l'article D.IV.2, § 1er, du CoDT;
30° le permis d'urbanisme : le permis visé à l'article D.IV.4 du CoDT;
31° [1 ...]1
32° le permis unique : le permis visé à l'article 1er, 12°, du décret du 11 mars 1999 relatif au permis d'environnement;
33° le petit patrimoine populaire wallon : l'ensemble des petits éléments du patrimoine, classés ou non classés, qui relèvent des catégories reconnues par le Gouvernement et qui présentent un intérêt patrimonial et culturel, qui sont visibles depuis l'espace public ou accessibles au public, qui servent de référence à une population locale ou contribuent à son sentiment d'appartenance;
```

### walloon-heritage-code-2023-fr p-4b6b44f45e9f95c8cd772bd2 (cited by lk-69d24110-3a8a-4f25-8c18-b708ba9bc1dd)

```text
34° le plan opérationnel patrimonial : l'acte administratif préalable à la mise en oeuvre d'actes et de travaux qui ne nécessitent pas un permis, à caractère récurrent ou qui nécessitent un phasage, ainsi qu'à l'organisation d'événements ou d'activités à caractère récurrent;
35° le pôle " Aménagement du territoire " : le pôle visé à l'article 1er du décret du 6 novembre 2008 portant rationalisation de la fonction consultative;
36° le propriétaire : toute personne physique ou morale de droit public ou de droit privé, titulaire d'un droit réel de propriété, de copropriété, d'usufruit, de servitude, d'emphytéose ou de superficie sur un bien;
37° la prospection : l'opération archéologique destinée à repérer des biens et des sites archéologiques sans y apporter de modifications;
38° la réaffectation : la modification, partielle ou totale, de la fonction d'un bien classé ou assimilé, afin d'éviter sa dégradation ou son abandon ou afin de l'adapter aux besoins et aux exigences de la nouvelle fonction qui lui est assignée, tout en conservant les caractéristiques patrimoniales qui ont justifié le classement du bien;
39° la restauration : l'ensemble des actes et travaux, autres que ceux relevant de l'entretien visé au 15°, qui portent sur un bien classé ou assimilé, réalisés en vue de conserver et révéler les caractéristiques qui ont justifié sa protection, de l'assainir, de conserver son authenticité et de permettre son appropriation par la communauté, ainsi que sa valorisation et sa réaffectation éventuelle;
40° le site : l'oeuvre de la nature ou l'oeuvre combinée de l'homme et de la nature qui constitue un espace de valeur patrimoniale au regard des critères et intérêts visés à l'article D.2, suffisamment caractéristique et cohérent pour faire l'objet d'une délimitation topographique;
41° le site archéologique : le terrain, la formation géologique ou pédologique, le bâtiment, l'ensemble de bâtiments ou le site ayant recelé, recelant ou étant présumé receler des biens archéologiques;
42° les sondages archéologiques : les opérations archéologiques qui impliquent la modification de l'état du sous-sol ou du bâti, destinée à s'assurer de l'existence de biens archéologiques ou de l'existence, de la nature et de l'étendue d'un site archéologique, à l'exception de l'utilisation de matériel qui permet la détection ou la recherche d'objets métalliques ou ferromagnétiques en vue de les extraire du sol ou de l'eau conformément au chapitre 8 du titre 4;
43° le suivi archéologique : l'opération archéologique qui consiste en une surveillance, par le service désigné par le Gouvernement, d'actes et travaux réalisés dans le cadre de la mise en oeuvre d'un permis d'urbanisme, d'un permis d'urbanisation, d'un permis d'environnement [2 ou d'un permis unique]2 et en la possibilité pour le service désigné par le Gouvernement d'interrompre momentanément lesdits actes et travaux, localement ou complètement, afin de réaliser les enregistrements graphiques et descriptifs, et le cas échéant de procéder à des fouilles archéologiques;
44° la valorisation : toute action ou mesure qui consiste à faire connaître et à augmenter les qualités reconnues d'un ou plusieurs éléments du patrimoine relevant des compétences de la Région, au travers de la réalisation d'actes et travaux, de la mise en oeuvre des éléments visés à l'article D.131 ou par la réalisation de diverses actions de diffusion ou de promotion;
45° la zone de protection : la zone établie autour d'un bien classé et délimitée par un périmètre fixé en fonction des exigences de la conservation intégrée de ce bien;
46° la zone tampon : l'aire qui entoure un bien ou un ensemble de biens inscrit sur la liste du patrimoine mondial dont l'usage et l'aménagement sont soumis à des restrictions particulières afin d'assurer un surcroît de protection à ce bien ou cet ensemble de biens et afin d'en préserver la valeur universelle exceptionnelle.
----------
(1)<DRW 2023-12-13/11, art. 259, 005; En vigueur : 01-08-2024>
(2)<DRW 2023-12-13/11, art. 260, 005; En vigueur : 01-08-2024>
CHAPITRE 3. - Les modalités de communication et le calcul des délais
```

### walloon-heritage-code-2023-fr p-b36f894d2360e60e468cb182 (context by lk-69d24110-3a8a-4f25-8c18-b708ba9bc1dd)

```text
Art. D.4. Le Gouvernement détermine les communications, les envois ou les réceptions visés dans le Code pour lesquels il est donné date certaine, quel que soit le procédé utilisé.
Le Gouvernement peut déterminer la liste des procédés qu'il reconnaît comme permettant de donner date certaine à la communication, à l'envoi et à la réception.
Les recommandés électroniques sont conformes aux dispositions du décret du 27 mars 2014 relatif aux communications par voie électronique entre les usagers et les autorités publiques wallonnes et de ses arrêtés d'exécution.
```

### walloon-heritage-code-2023-fr p-2a5423cc298209bd50facd61 (context by lk-69d24110-3a8a-4f25-8c18-b708ba9bc1dd)

```text
Art. D.15. § 1er. L'arrêté de classement est publié au Moniteur belge et sur le site internet du service désigné par le Gouvernement.
L'arrêté de classement est notifié :
1° au propriétaire du bien;
2° au collège communal;
3° à la Commission;
4° à la Commission communale ou, à défaut, au pôle " Aménagement du territoire ";
5° aux personnes visées à l'article D.12, alinéa 2, 2° à 7°, à la base de la demande de classement;
6° au fonctionnaire délégué de l'Urbanisme.
Dans les quinze jours de la notification visée à l'alinéa 2, le propriétaire en donne connaissance, par envoi, à la personne qui a la jouissance du bien, sous peine d'être tenu responsable solidairement en cas de violation des dispositions du Code ou du CoDT dont l'application découle du classement du bien. La notification au propriétaire fait mention de cette obligation.
Dans les quinze jours de la réception de la notification, le collège communal annonce l'arrêté de classement par voie d'affiches à la maison communale et sur les lieux concernés et ce, pendant trente jours au minimum, ainsi que sur le site internet de la commune si elle en dispose.
L'arrêté de classement prend ses effets à l'égard des autorités et des personnes mentionnées à l'alinéa 2 dès sa notification ou à partir de sa publication au Moniteur belge si celle-ci est antérieure.
Les mesures de publicité visées par le présent paragraphe visent à informer le public du classement d'un bien et ne portent pas sur l'identification du propriétaire du bien qui fait l'objet de l'arrêté de classement. Sont publiées uniquement les informations relatives à l'identification du bien et à la motivation du classement.
§ 2. La décision de refus de procéder au classement du bien est notifiée :
1° au propriétaire du bien;
2° au collège communal; 3° à la Commission;
4° aux personnes visées à l'article D.12, alinéa 2, 2° à 7°, à la base de la demande de classement;
5° au fonctionnaire délégué de l'Urbanisme.
Section 2. - La zone de protection
```

### walloon-heritage-code-2023-fr p-e26f243b07cf1a675e76d037 (cited by lk-69d24110-3a8a-4f25-8c18-b708ba9bc1dd)

```text
Art. D.16. § 1er. L'arrêté de classement d'un bien peut établir une zone de protection autour du bien concerné.
§ 2. Postérieurement au classement d'un bien, le Gouvernement peut établir une zone de protection ou modifier une zone de protection existante afin d'assurer la conservation intégrée de ce bien.
L'établissement d'une zone de protection ou la modification d'une zone de protection existante s'effectue conformément aux articles D.12 à D.15.
§ 3. Le Gouvernement peut fixer les procédures et les modalités complémentaires en lien avec l'établissement ou la modification d'une zone de protection.
Section 3. - La modification de l'arrêté de classement ou le déclassement
```

### walloon-heritage-code-2023-fr p-1984526b3ca533f0e1cae189 (context by lk-69d24110-3a8a-4f25-8c18-b708ba9bc1dd)

```text
Art. D.17. Le Gouvernement peut entamer la procédure de modification d'un arrêté de classement ou la procédure de déclassement d'un bien classé sur la base, soit :
1° de la fiche patrimoniale;
2° de l'examen de l'adéquation de la mesure de protection adoptée par rapport aux critères et intérêts visés à l'article D.2 ou s'il est établi que des circonstances nouvelles intervenues depuis la date de l'arrêté de classement ont eu pour effet de diminuer ou supprimer la valeur patrimoniale d'un bien au regard de ces critères et intérêts.
La modification d'un arrêté de classement ou le déclassement d'un bien classé s'effectue conformément aux articles D.12 à D.15.
Section 4. - Les écussons et les panneaux
```

### walloon-heritage-code-2023-fr p-e82ff38302e8c308ff9bb8e7 (context by lk-69d24110-3a8a-4f25-8c18-b708ba9bc1dd)

```text
Art. D.31. Sauf disposition contraire prévue dans l'arrêté de classement, tout bien classé est placé sous le régime organisé par le chapitre Ier de la Convention de La Haye du 14 mai 1954 pour la protection des biens culturels en cas de conflit armé.
CHAPITRE 6. - L'inventaire régional du patrimoine
```

### walloon-heritage-code-2023-fr p-5a1bf7c8658ff5770846537b (cited by lk-69d24110-3a8a-4f25-8c18-b708ba9bc1dd)

```text
Art. D.32. § 1er. L'inventaire régional du patrimoine constitue un recensement du patrimoine bâti et non bâti de Wallonie qui présente, en tout ou en partie, une valeur patrimoniale au niveau local au regard des critères et des intérêts visés à l'article D.2. Il a pour objectifs la connaissance, la protection et la gestion des biens inscrits, ainsi que la sensibilisation du public à ceux-ci.
§ 2. Le service désigné par le Gouvernement dresse la liste des biens inscrits à l'inventaire régional du patrimoine.
Le service désigné par le Gouvernement peut pastiller un bien inscrit à l'inventaire régional du patrimoine. La pastille vise tout bien inscrit doté d'une valeur patrimoniale particulière, sans distinction de typologie ou d'époque, traduite par la concentration de plusieurs critères et intérêts visés à l'article D.2.
Le collège communal ou la Commission peut d'initiative proposer au service désigné par le Gouvernement une inscription ou un retrait d'un bien à l'inventaire régional du patrimoine, ainsi que l'apposition ou le retrait d'une pastille d'un bien déjà inscrit à l'inventaire régional du patrimoine. La proposition de retrait d'un bien ou de la pastille est justifiée par la disparition dudit bien ou des caractéristiques qui ont justifié son inscription.
§ 3. L'inventaire régional du patrimoine et ses mises à jour sont publiés sur le site internet du service désigné par le Gouvernement. La liste des biens inscrits à l'inventaire régional patrimonial pastillés et ses mises à jour sont publiées au Moniteur belge et sur le site internet du service désigné par le Gouvernement.
Les mesures de publicité visées à l'alinéa 1er visent à informer le public de l'inscription d'un bien à l'inventaire régional du patrimoine ou de l'apposition d'une pastille sur un bien inscrit à l'inventaire régional du patrimoine. Elles ne portent pas sur l'identification du propriétaire du bien. Sont publiées uniquement les informations relatives à l'identification du bien et à la motivation de l'inscription à l'inventaire régional du patrimoine ou de l'apposition de la pastille.
§ 4. Le Gouvernement arrête les modalités relatives à l'établissement, la mise à jour et la publication de l'inventaire régional du patrimoine, ainsi que de la pastille.
TITRE 3. - Les outils de conservation du patrimoine
CHAPITRE 1er. - La fiche patrimoniale
```

### walloon-heritage-code-2023-fr p-5cfda94e04799584dd96a1c9 (context by lk-69d24110-3a8a-4f25-8c18-b708ba9bc1dd)

```text
Art. D.33. Une fiche patrimoniale comprend au minimum :
1° l'évaluation patrimoniale du bien effectuée sur la base des critères et des intérêts visés à l'article D.2, en vue de justifier sa protection;
2° les indications techniques qui se rapportent à l'état physique général et à la conservation du bien, établies sur la base d'une reconnaissance visuelle des pathologies qui l'affectent.
La fiche patrimoniale est rédigée par le service désigné par le Gouvernement. Elle peut être complétée, modifiée et actualisée par le service désigné par le Gouvernement.
Le Gouvernement arrête un modèle-type et le contenu complémentaire éventuel de la fiche patrimoniale.
CHAPITRE 2. - L'autorisation patrimoniale
Section 1e. - La demande d'autorisation patrimoniale
```

### walloon-heritage-code-2023-fr p-f3ef6e10fe9aaf16d81c5c8d (context by lk-69d24110-3a8a-4f25-8c18-b708ba9bc1dd)

```text
Art. D.3.Pour l'application du Code, l'on entend par :
1° les actes et travaux conservatoires d'urgence : les actes et travaux réversibles exécutés ou projetés aux fins d'assurer sans délai la sauvegarde de tout ou de la partie d'un bien classé ou assimilé menacé en raison de conditions climatiques inhabituelles, d'une catastrophe naturelle ou d'un événement fortuit;
2° l'Administration du Patrimoine : l'Agence wallonne du Patrimoine au sens du décret du 12 juillet 2017 érigeant l'Agence wallonne du Patrimoine en service administratif à comptabilité autonome et portant dissolution de l'Institut du Patrimoine wallon;
3° l'autorisation patrimoniale : l'acte administratif préalable à la mise en oeuvre d'actes et travaux ou la réalisation d'événements ou d'activités portant sur un bien classé ou assimilé, qui encadre et fixe les interventions envisagées afin de conserver les critères et intérêts qui ont justifié la mesure de protection du bien;
4° le bien archéologique : tout vestige matériel, y compris paléontologique, ou sa trace, situé sur le sol, sous le sol ou sous les eaux, envisagé comme un témoignage de l'activité de l'homme ou de son environnement, d'époques ou de civilisations révolues, indépendamment de sa valeur artistique;
5° le bien assimilé : tout bien inscrit sur la liste de sauvegarde ou soumis provisoirement aux effets du classement;
6° le bien classé : tout bien qui fait l'objet d'une mesure de classement au titre de monument, de site, d'ensemble architectural ou de site archéologique en raison de sa valeur patrimoniale au regard des critères et intérêts visés à l'article D.2 afin d'en assurer sa protection;
7° la carte archéologique : l'outil cartographique qui détermine des périmètres contenant tout ensemble de biens immobiliers bâtis ou non bâtis qui, en tout ou en partie, soit ont fait l'objet d'une découverte d'un ou plusieurs biens archéologiques, soit sont recensés comme ayant recelé, recelant ou étant présumés receler des biens archéologiques;
8° le certificat d'urbanisme n° 2 : le certificat visé à l'article D.IV.I, § 3, 2°, du CoDT;
9° le CoDT : le Code du Développement territorial;
10° la Commission : la Commission royale des Monuments, Sites et Fouilles, en abrégé : C.R.M.S.F.;
11° la Commission communale : la Commission consultative communale d'Aménagement du Territoire et de Mobilité, en abrégé " C.C.A.T.M. ", visée à l'article D.I.7 du CoDT;
12° la conservation intégrée : l'ensemble des mesures qui, dans le respect des caractéristiques qui ont justifié la protection d'un bien, ont pour finalité :
a) d'assurer sa pérennité;
b) de veiller à son maintien dans le cadre d'un environnement approprié, bâti ou non bâti;
c) de déterminer une affectation adéquate en vue de l'adapter, de manière durable, aux besoins sociaux, économiques, démographiques, énergétiques, environnementaux ou d'accessibilité;
13° la découverte fortuite : toute mise au jour imprévue ou par le pur effet du hasard d'un ou de plusieurs biens archéologiques;
14° l'ensemble architectural : le groupement de constructions qui forme un ensemble cohérent, en ce compris les éventuels éléments qui les relient, par son intégration dans le paysage et dans le contexte bâti et non bâti existant, et qui présente une valeur patrimoniale au regard des critères et intérêts visés à l'article D.2;
15° l'entretien : l'ensemble des actes et travaux préventifs ou curatifs, provisoires ou définitifs, qui ne modifie ni l'aspect extérieur ou intérieur, ni les matériaux, ni les structures portantes, ni le volume construit, ni les caractéristiques qui ont justifié la protection d'un bien classé ou assimilé;
16° l'étude préalable : l'ensemble des études scientifiques, techniques, historiques et documentaires nécessaires à l'élaboration d'un projet d'entretien ou de restauration et qui peuvent alimenter un fonds documentaire géré par le service désigné par le Gouvernement;
```

### walloon-heritage-code-2023-fr p-7e1a4a6c302bf746e5f5ae69 (context by lk-69d24110-3a8a-4f25-8c18-b708ba9bc1dd)

```text
Art. D.84. Selon les modalités arrêtées par le Gouvernement, la Région wallonne peut recueillir toute documentation relative au patrimoine et en assurer la conservation et la diffusion, le cas échéant, au travers d'un centre régional de documentation, y compris une matériauthèque.
CHAPITRE 3. - Le petit patrimoine populaire wallon
```

### walloon-heritage-code-2023-fr p-859c071852fe12b30b7d4b2c (cited by lk-69d24110-3a8a-4f25-8c18-b708ba9bc1dd)

```text
Art. D.85. Le Gouvernement établit ou met à jour la liste des catégories de biens qui relèvent du petit patrimoine populaire wallon.
TITRE 6. - Les métiers du patrimoine
```

### walloon-heritage-code-2023-fr p-a2bac79230cb9c1cd1e51f8c (context by lk-69d24110-3a8a-4f25-8c18-b708ba9bc1dd)

```text
Art. D.86. Selon les dispositions arrêtées par le Gouvernement, le service désigné par le Gouvernement assure la conservation des savoir-faire, la formation aux techniques traditionnelles et aux nouvelles technologies dans les métiers du patrimoine, ainsi que leur transmission, médiation et valorisation.
Les missions visées à l'alinéa 1er consistent à :
1° offrir des formations théoriques et pratiques qui ont trait aux métiers et techniques du patrimoine, en concertation avec les organismes régionaux de formation, et mettre en place un système de reconnaissance de ces formations;
2° organiser une infrastructure d'accueil qui contribue au bon fonctionnement de ces formations;
3° recueillir toute documentation relative aux métiers du patrimoine et en assurer la conservation et la diffusion;
4° organiser des manifestations et des activités qui visent, notamment, à rencontrer les objectifs fixés par la Fédération Européenne pour les Métiers du Patrimoine bâti;
5° conclure des accords et coopérer avec les institutions compétentes en la matière et s'associer aux initiatives de la Région wallonne en matière de formation, d'insertion socio-professionnelle, d'action et de cohésion sociales ainsi qu'avec le secteur de l'enseignement ou avec les associations professionnelles dans les secteurs de la construction, de l'ingénierie et de l'artisanat;
6° assurer la promotion des formations aux métiers du patrimoine en Belgique et à l'étranger, ainsi que leur diffusion dans le cadre de la coopération internationale.
TITRE 7. - Les aides
CHAPITRE 1er. - L'assistance
```

### gazette-2025-04-29-codt-r-iv-1-1 p-9b0a102d692cf54184863bc5 (cited by lk-6c75462b-a5fb-4c87-aa51-4f0e676ff6ff, lk-dec778f0-b293-434c-b543-173c452ff437)

```text
peuvent avoir des fonctions différentes mais qui, conjointement, contribuent à remplir une seule fonction principale ;
12° volume annexe : une construction d’un volume isolé, situé sur la même propriété que le bâtiment principal et
qui forme une unité fonctionnelle avec celui-ci ;
13° volume secondaire : un volume contigu au bâtiment principal, autre qu’une véranda et qui forme une unité
fonctionnelle avec celui-ci ; le volume secondaire peut être raccordé au volume principal par un élément avec toiture.
»;
14° point d’accès sans fil à portée limitée : un équipement d’accès sans fil au réseau à faible puissance, de taille
réduite et de portée limitée, comprenant différents éléments tels qu’une unité de traitement du signal, une unité de
radiofréquence, un système d’antenne, des connections câblées et un boitier, et utilisant le spectre radioélectrique sous
licence ou en exemption de licence ou une combinaison de spectre radioélectrique sous licence et en exemption de
licence, qui peut être utilisé comme une partie d’un réseau de communications électroniques public, qui peut être
équipé d’une ou plusieurs antennes à faible impact visuel, et qui permet l’accès sans fil des utilisateurs aux réseaux de
communications électroniques quelle que soit la topologie de réseau sous-jacente, qu’il s’agisse d’un réseau mobile ou
fixe ;
15° zone d’actes et travaux : le périmètre géographique au sein duquel sont exécutés les actes et travaux ou
implantées les installations visées par la nomenclature ;
16° zone soumise à un aléa élevé d’inondation : la zone d’actes et travaux est située en tout ou en partie dans une
zone d’aléa élevé par débordement de cours d’eau ou axe d’aléa élevé par ruissellement concentré identifié dans la
cartographie de l’aléa d’inondation adoptée par l’autorité de bassin en application de l’article D.53-2 du livre II du Code
de l’environnement ;
```

### gazette-2025-04-29-codt-r-iv-1-1 p-ff2c376e8a080c62277ca7c2 (context by lk-6c75462b-a5fb-4c87-aa51-4f0e676ff6ff, lk-dec778f0-b293-434c-b543-173c452ff437)

```text
17° engin de mobilité active : les cycles au sens du 2.15.1, les engins de déplacement non motorisé au sens du 2.15.2,
1°, et les cycles motorisés au sens de l’article 2.15.3 du Code de la route.
45482 MONITEUR BELGE — 29.04.2025 — BELGISCH STAATSBLAD
0
61
7 #8
1!9
1
0(:+<)10+'.2$%&*2
1
1 1
/0*12$%+-3)412
:%+*1.';.*1+0*2
$%&'()*+,-.1
9
=>#=1
!
"#
1
5#"#
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-af2e06d7753d513165101bb0 (context by lk-6c75462b-a5fb-4c87-aa51-4f0e676ff6ff)

```text
l’ intervention
d’ urbanisme
un architecte
obligatoire d’
permis
limité
Actes / travaux /
Descriptions/caractéristiques
installations
d’une construction ou d’une installation dûment
autorisée.
Pour la mise en œuvre d’un programme
d’action sur les rivières par une approche
intégrée et sectorisée visé à l’article D. 33/3 du
Livre II du Code de l’environnement,
constituant le Code de l’eau, qui concerne :
3 x x
a) les travaux de remblais ou de déblais
n’excédant pas 50 centimètres ;
b) le dépôt et l’étalement des produits
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-7239f1abcd0bd6ab4f3e6465 (cited by lk-6c75462b-a5fb-4c87-aa51-4f0e676ff6ff)

```text
provenant des travaux de curage d’un
cours d’eau.
U Utilisation d’un Utiliser habituellement un terrain pour le
terrain pour placement d’une ou plusieurs installations
dépôts et mobiles au sens de l’article D.IV.4, alinéa 1er,
installations 15°, b en vue de réaliser une « aire d’accueil à la
mobiles ferme » au sens de l’article 252/1.D du Code
wallon du Tourisme, en ce compris l’installation
ou la transformation des impétrants nécessaires
1 x x
à la viabilisation du terrain, pour autant qu’elle
soit conforme aux prescriptions décrétales et
règlementaires du plan de secteur.
Situation :
Les actes et travaux ne sont pas situés dans une
zone soumise à un aléa élevé d’inondation.
Utiliser habituellement un terrain pour :
a) le dépôt d’un ou plusieurs véhicules
usagés, de mitrailles, de matériaux ou de
déchets ;
```

### walloon-codt-r-iv-1-1-nomenclature-wallex-2025 p-8b00f5507d8df4d335200e61 (context by lk-6c75462b-a5fb-4c87-aa51-4f0e676ff6ff)

```text
le placement d’une ou plusieurs installations
mobiles, telles que roulottes, caravanes,
2 véhicules désaffectés et tentes, à l’exception x x
des installations mobiles autorisées par une
autorisation visée par le Code wallon du
tourisme, le décret du 4 mars 1991 relatif aux
conditions d’exploitation des terrains de
caravanage ou le décret de la Communauté
germanophone du 9 mai 1994.
V Structure Le placement d’un ou plusieurs abris mobiles au
destinée à 1 sens de l’article 1er D, 2° du Code wallon du x x
l’hébergement tourisme, aux conditions cumulatives suivantes :
91
CoDT – version applicable à partir du 1er mai 2025 (v.41.2)
Ne requièrent pas
Sont d’ impact
Sont exonérés du
l’ intervention
d’ urbanisme
un architecte
```

### gazette-2025-04-29-codt-r-iv-1-1 p-cf6727183531cdc8b38a0a8d (context by lk-dec778f0-b293-434c-b543-173c452ff437)

```text
10° reeds ingerichte technische locatie: de gronden waarop zich installaties bevinden voor de productie, het
transport en de distributie van drinkwater, elektriciteit of aardgas of voor de waterverdamping;″
11° functionele eenheid: een geheel van elementen, gelegen in elkaars nabijheid en die afzonderlijk verschillende
functies kunnen uitoefenen maar samen bijdragen tot het vervullen van één enkele hoofdfunctie;
12° bijgebouw: daaronder verstaan, een alleenstaand bouwvolume, ondergebracht op hetzelfde eigendom als het
hoofdgebouw en dat er een functionele eenheid mee vormt;
13° secundair volume : een ander bouwvolume als aanbouw aan het hoofdgebouw dan een veranda en die er een
functionele eenheid mee vormt; het secundair bouwvolume kan door een dakelement op het hoofdgebouw aangesloten
worden. ″;
14° draadloze netwerktoegangsapparatuur met laag vermogen van kleine omvang die binnen een klein bereik
werkt, bestaande uit verschillende operationele onderdelen, zoals een signaalverwerkingseenheid, een radiofrequentie-
eenheid, een antennesysteem, kabelverbindingen en een behuizing en die gebruikmaakt van vergunningsplichtig of
vergunningvrij radiospectrum of van een combinatie van beide, deel kan uitmaken van een openbaar elektronische-
communicatienetwerk, uitgerust is met een of meerdere antennes met lage visuele impact, en aan de gebruikers
toegang tot elektronischecommunicatienetwerken verleent, ongeacht of de onderliggende netwerktopologie mobiel
dan wel vast is;
15° zone van handelingen en werken: de geografische omtrek waarbinnen de handelingen en werken worden
uitgevoerd of de installaties die onder de nomenclatuur vallen, zich bevinden;
16° zone met een hoog overstromingsrisico: de zone waar handelingen en werken worden uitgevoerd, bevindt zich
geheel of gedeeltelijk in een zone met een hoog overstromingsrisico als gevolg van het overlopen van waterlopen of
```

### ghent-infrastructure-works-regulation-2021 p-7ef260ef3c287ae5df51e714 (cited by lk-04d5daca-752d-4658-b269-b0ad20372bf1)

```text
Artikel 28. Algemene bepalingen bij de uitvoering van de werken
Aanvullende bepaling Stad Gent
Naast de bepalingen van het NINF-reglement en andere geldende reglementering, worden de voorwaarden voor
de uitvoering van nuts- en infrastructuurwerken vastgesteld in de toepasselijke vergunning(en):
domeintoelating/reservatievergunning, signalisatievergunning/uitvoeringsvergunning, jaartoelating. In het
kader van haar minderhinder-beleid, kan de Stad Gent steeds voorwaarden opleggen die niet uitdrukkelijk
voorzien zijn in de Code of die hiervan afwijken.
Voor het verkeer van en naar werven (werftransport), moeten in Gent de volgende principes nageleefd worden.
Er gebeurt geen werftransport met tractoren binnen de bebouwde kom, in schoolomgevingen en op
schoolfietsroutes.
In schoolomgevingen en op belangrijke schoolfietsroutes worden werftransporten vermeden tijden de begin- en
einduren van de scholen, zoals nader bepaald onder artikel 29. Het werftransport maakt zoveel mogelijk gebruik
van het hoger wegennet. Bij projecten die grote logistieke bewegingen vereisen, moet steeds de mogelijkheid
van transport over water overwogen worden. Als het om een watergebonden werf gaat, toont de opdrachtgever
de feitelijke onmogelijkheid van watertransport (of werfinrichting) aan.
Bij laad- en losbewegingen op de rijweg wordt steeds maximaal aandacht gegeven aan een voldoende en veilige
doorgang voor voetgangers en fietsers;
Werfroutes worden zo proper mogelijk gehouden, o.m. door afdekking van ladingen die veel stofhinder kunnen
geven, conform artikel 45 van het KB van 1/12/1975.
De aannemer handelt volgens de gemaakte afspraken op de coördinatievergadering en respecteert
```

### ghent-infrastructure-works-regulation-2021 p-6d7c6a72b01f5aaf54291b50 (cited by lk-04d5daca-752d-4658-b269-b0ad20372bf1)

```text
alle bepalingen van deze code. Deze bepalingen uit de code worden zoveel als mogelijk afgestemd
met de ‘Praktische leidraad voor werken in de omgeving van nutsinfrastructuur op het openbare
domein in Vlaanderen’.
Uit de meest recente versie van het SB 250 gelden alle relevante bepalingen. Voor zover niet anders
afgesproken.
De werken dienen uitgevoerd te worden overeenkomstig alle in het antwoord*** op de vraag* voor
een werk gestipuleerde uitvoeringsmodaliteiten en voorwaarden.
Op de werf moet er steeds iemand aanwezig zijn die Nederlands spreekt.
Reglement over infrastructuur- en nutswerken in Gent - pag 29 van 56
Voor werken categorie 1 is een dagboek van de werken steeds ter inzage op de werf.
De aannemer respecteert de aanwezige infrastructuur (van de nutsbedrijven, van de
domeinbeheerder, van derden, …) en houdt deze intact.
Bestaande rioleringen en nutsleidingen (toezichts)putten en huisaansluitingen blijven intact. Het
verleggen of aanpassen ervan is slechts toegelaten mits voorafgaandelijke toelating van de eigenaar
en/of beheerder.
Als hij richtingstenen, omkaderingen, straatpotten, straatdeksels en aanduidingspalen ontmoet, dan
laat hij die op hun plaats of plaatst ze terug op het juiste niveau of volgens de juiste coördinaten,
vermeld op de aanduidingsplaat, indien het voor de uitvoering van de werken noodzakelijk was ze
tijdelijk te verwijderen. De omkaderingen (ook onderkaders) en straatpotten worden zodanig
geplaatst, dat een normale bediening van de toestellen gewaarborgd is. Ontmoet hij problemen met
```

### ghent-infrastructure-works-regulation-2021 p-62f487df23fefa1bfcb408c2 (context by lk-04d5daca-752d-4658-b269-b0ad20372bf1)

```text
andere onderdelen van de infrastructuur, dan neemt hij onmiddellijk contact op met het betreffende
nutsbedrijf.
Afwatering wordt te allen tijde gevrijwaard. Waterslikkers moeten hiertoe te allen tijde vrij blijven.
Hieraan moet specifieke aandacht besteed worden bij het reinigen van de weg, bij stockage, bij
bemalingen, bij uitvoering en bij het beëindigen van de werken.
```

### ghent-infrastructure-works-regulation-2021 p-80555a0ddae329c320c2d636 (context by lk-04d5daca-752d-4658-b269-b0ad20372bf1)

```text
aanvaard wordt als afdoende bewijs, dan wordt ervan uitgegaan dat de werfzone in goede staat
verkeerde voor de werken. Voor werken van categorie 3 wordt er in dat geval vanuit gegaan dat de
werfzone in dezelfde staat verkeert als het omliggende domein.
```

### ghent-infrastructure-works-regulation-2021 p-447b5c75683b8eba0eaa4672 (context by lk-04d5daca-752d-4658-b269-b0ad20372bf1)

```text
Artikel 68. Opheffingsbepaling
Het reglement op werken aan nutsvoorzieningen op het gemeentelijk openbaar domein,
goedgekeurd door de gemeenteraad op 24 juni 2003, wordt opgeheven door de inwerkingtreding
van onderhavig reglement.
```

### ghent-infrastructure-works-regulation-2021 p-71377f919189b37521664418 (cited by lk-04d5daca-752d-4658-b269-b0ad20372bf1)

```text
Artikel 69. Inwerkingtreding en overgangsbepalingen
Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating
voor bepaalde nuts- en infrastructuurwerken en signalisatie). Het college van burgemeester en
schepenen bepaalt wanneer dit hoofdstuk in werking treedt en kan hierbij overgangsbepalingen
vaststellen (bvb. in relatie tot de verwachte wijziging van het decreet van 4 april 2014 houdende de
uitwisseling van informatie over een inname van het openbaar domein in het Vlaamse Gewest
(GIPOD-decreet) en de uitbreiding van het digitale GIPOD-systeem)
De vergunningen voor nuts- en infrastructuurwerken verleend vóór de inwerkingtreding van dit
reglement blijven geldig, tenzij het noodzakelijk is om hierover een nieuwe beslissing te nemen. De
Stad Gent streeft in dat geval naar een maximale continuïteit voor eerder vergunde werken die reeds
in uitvoering of concreet gepland zijn.
Tweejaarlijks wordt de werking van dit reglement geëvalueerd.
(einde reglement)
Reglement over infrastructuur- en nutswerken in Gent - pag 52 van 56
Reglement over infrastructuur- en nutswerken in Gent - pag 53 van 56
Bijlage
Overzicht van bijkomende bepalingen per artikel
Afdeling 1: Algemene bepalingen
1. Voorwerp van de code Interpretatieve nota
2. Doel van de code Interpretatieve nota
```

### ghent-infrastructure-works-regulation-2021 p-23ee74bdfa03b522e12998a0 (context by lk-04d5daca-752d-4658-b269-b0ad20372bf1)

```text
3. Wettelijk en statutair kader Interpretatieve nota
4. Naleving van de code Aanvullende bepaling
5. Sperperiode Aanvullende bepaling
6. Installaties Aanvullende bepaling
7. Overdracht Interpretatieve nota
8. Contactpersoon van de Stad Gent Interpretatieve nota
9. Toezichter en/of contactpersoon van de opdrachtgever Interpretatieve nota
Afdeling 2: Planning, coördinatie en studie van de werken Interpretatieve nota
10. Meerjarenplanning Deels afwijkende bepaling
11. Jaarplanning van werken met het (nuts)bedrijf als opdrachtgever
12. Jaarplanning van werken met de Stad Gent als opdrachtgever
13. Coördinatie en studie van een werk
14. Coördinatie en studie van een louter nutswerk
15. Coördinatie en studie van een werk andere dan loutere nutswerken met de Stad Interpretatieve nota
Gent als opdrachtgever (bouwheer) Deels afwijkende bepaling
16. Coördinatie en studie van een gecombineerd werk met een andere instantie dan
de Stad Gent als (mede)opdrachtgever
Afdeling 3: Vraag* voor werken, algemene toelating voor werken en melding van
werken
Interpretatieve nota
```

