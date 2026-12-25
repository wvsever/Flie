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
  "detail": "run by the remote factory executor at a7fa2c33067a41a11af2931a37f8e1e34ffb01d6"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 9.0,
  "detail": "run by the remote factory executor at a7fa2c33067a41a11af2931a37f8e1e34ffb01d6"
 }
]
```

## lk-2675fa18-245b-4520-90b1-38834b50905e

- inputSha256: `7e382f6913a8ff1870a39d15ff925abe63cfa1e4a98f5e02978ea70f433ae917`
- dependencyDigests: `{}`
- passages: brugel-decision-80-2018-technical-regulations/p-9978989c2abee6854408fbf5 (context), brugel-decision-80-2018-technical-regulations/p-ea937608c5fa1a21b777eaef (cited), brugel-decision-80-2018-technical-regulations/p-9dfdfb3bd42abdff58d33953 (context), brugel-decision-80-2018-technical-regulations/p-83411fce9b3f65aea7fe6e69 (context), brugel-decision-80-2018-technical-regulations/p-7a95581f99253ed223ead086 (cited), brugel-decision-80-2018-technical-regulations/p-3143b2b453878a0263d8f9b0 (context), brugel-decision-414-2026-gas-technical-regulation/p-6a9fbdee04caf202bd029c85 (context), brugel-decision-414-2026-gas-technical-regulation/p-6acbe183a7517c0dae80a5be (cited), brugel-decision-414-2026-gas-technical-regulation/p-a87914c3f2f3146b8bdbbb94 (context), brugel-decision-414-2026-gas-technical-regulation/p-e97f3aa7b32e0fe71dd0b880 (context), brugel-decision-414-2026-gas-technical-regulation/p-5df4be33d619f87cc615dda6 (cited), brugel-decision-414-2026-gas-technical-regulation/p-8157a5834602165b84d1a086 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2675fa18-245b-4520-90b1-38834b50905e","kind":"obligation","title":"Brussels gas distribution technical regulation (Brugel decision 80, 2018, annex B) art. 7, from 1 January 2027 art. 1.8 (Brugel decision 414) with the same substance: after an unplanned interruption the DSO's services must be on site with suitable means within two hours of the user's call and continue repairs diligently until gas flows again; the DSO keeps a 24-hour emergency service and, once warned of a risk situation, a gas smell or a detected leak, goes on site as quickly as possible to take all measures to preserve or restore the safety of persons and property, working with the other emergency services","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46"],"evidence":[{"id":"e1","sourceId":"brugel-decision-80-2018-technical-regulations","passageId":"p-ea937608c5fa1a21b777eaef","quote":"Art. 7. En cas d’interruption non planifiée de l’alimentation du réseau de distribution ou du\nraccordement, les services du gestionnaire du réseau de distribution doivent être sur les lieux de la\ncoupure avec les moyens appropriés dans les deux heures qui suivent l'appel de l'utilisateur du réseau\nde distribution pour commencer les travaux de réparation qui conduisent au rétablissement de\nl’alimentation. Les travaux de réparation sont poursuivis avec diligence jusqu'à la restauration du flux\nde gaz."},{"id":"e2","sourceId":"brugel-decision-80-2018-technical-regulations","passageId":"p-ea937608c5fa1a21b777eaef","quote":"Le gestionnaire du réseau de distribution maintient une permanence 24h/24, chargée de recevoir et de\ntraiter efficacement les appels d'urgence. En particulier, dès que le gestionnaire du réseau de\ndistribution est averti d'une situation de risque, de perception d'odeur de gaz et de fuite détectée, il se\nrend sur les lieux le plus rapidement possible afin de prendre toutes les mesures nécessaires à la\npréservation ou au rétablissement de la sécurité des personnes et des biens. II collabore, pour ce faire,\navec les autres services d'urgence concernés."},{"id":"e3","sourceId":"brugel-decision-80-2018-technical-regulations","passageId":"p-7a95581f99253ed223ead086","quote":"La présente décision entre en vigueur le 1er janvier 2019, à l’exception de l’article 267ter du\nrèglement technique électricité, qui entrera en vigueur à une date décidée par BRUGEL."},{"id":"e4","sourceId":"brugel-decision-414-2026-gas-technical-regulation","passageId":"p-6acbe183a7517c0dae80a5be","quote":"Article 2. Que les modifications du règlement technique entrent en vigueur au 1er janvier 2027."},{"id":"e5","sourceId":"brugel-decision-414-2026-gas-technical-regulation","passageId":"p-5df4be33d619f87cc615dda6","quote":"les services du gestionnaire du réseau de distribution doivent être sur les lieux de la\ncoupure avec les moyens appropriés dans les deux heures qui suivent l'appel de l'utilisateur du réseau\npour commencer les travaux de réparation qui conduisent au rétablissement de l’alimentation."},{"id":"e6","sourceId":"brugel-decision-414-2026-gas-technical-regulation","passageId":"p-5df4be33d619f87cc615dda6","quote":"Le gestionnaire du réseau de distribution maintient une permanence 24h/24, chargée de recevoir et\nde traiter efficacement les appels d'urgence."}],"actor":{"text":"Sibelga as gas DSO; users, installers or contractors who call it about an outage, a gas smell or a leak.","evidenceIds":["e1","e2"]},"action":{"text":"Be on site within two hours of a call about an unplanned gas interruption; run a 24-hour emergency line and go on site as quickly as possible for gas smells and leaks.","evidenceIds":["e1","e2"]},"timing":[{"text":"Two hours from the user's call for unplanned interruptions; 'as quickly as possible' for risk situations, gas smells and detected leaks.","evidenceIds":["e1","e2"]},{"text":"Until 31 December 2026 the rule is art. 7 of the 2018 regulation. From 1 January 2027 it is art. 1.8 of the amended regulation (Brugel decision 414, art. 2); only the numbering and some terms change.","evidenceIds":["e4","e5","e6"]}],"limitations":["Brugel decision 260 of 21 February 2024 (Gazette 18 March 2024, archived as brugel-decision-260-2024-gas-technical-regulation-gazette; its text layer is unreadable, and its page images were read on 10 December 2026) approves a limited amendment of this regulation, in force on 1 April 2024, in twenty articles: it replaces art. 9 and inserts arts. 9bis to 9sexies on unmeasured gas, inserts arts. 22bis, 180bis, 208bis, 208ter and 222bis, replaces arts. 208, 221 and 222 and amends arts. 135, 168, 178, 181 and 184. It does not touch art. 7. Its preamble names the regulation as approved by decision 80 and amended by Brugel decision 136 of 17 June 2020; the articles decision 136 changed are not in the saved texts, and the topics it lists (detail studies and metering above 56 kVA, the per-kVA contribution, postponed or cancelled planned works, reductions for early payment) do not concern art. 7. The same preamble announces a thorough revision of the gas regulation. Brugel decision 414 of 20 October 2026 (archived) approves the amended and renumbered gas regulation and puts the amendments into force on 1 January 2027; its art. 1 names the electricity regulation by a slip, but its title, legal basis (art. 9 of the gas ordinance) and annex concern gas. Its publication in the Official Gazette is not archived.","A contractor who damages a gas pipe or smells gas on site should alert the DSO emergency service; the regulation does not itself set the caller's duty here (see the safety and works rules in other sources). 'II collabore' is an extraction artefact for 'Il collabore'.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-01-01","evidenceIds":["e3"],"note":"Brugel decision 80, which approves the 2018 gas regulation, enters into force on 1 January 2019. Which gas articles Brugel decision 136 of 17 June 2020 changed is not archived, but art. 7 and the text from 1 January 2027 state the same rule. The 2014 regulation may have contained it earlier."},"applicationUntil":{"status":"OPEN_ENDED","note":"The rule continues after 31 December 2026 as art. 1.8 of the regulation as amended by Brugel decision 414. No end date in that text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-57124d01-35b5-4919-ace4-8ce71e59cd3c

- inputSha256: `a733a895c6e97dae633fe80d3d7150bd2f1d0f6e562f9645c332763238ff4912`
- dependencyDigests: `{}`
- passages: brugel-decision-80-2018-technical-regulations/p-e98c0163195fdbcba07082a6 (context), brugel-decision-80-2018-technical-regulations/p-1b4ee9cd204f33ea49e46b94 (cited), brugel-decision-80-2018-technical-regulations/p-ffeb0dbab0d0e0ebd6a1e758 (cited), brugel-decision-80-2018-technical-regulations/p-bc4404874dcf459d59b535dd (cited), brugel-decision-80-2018-technical-regulations/p-f89ca107fab35ddba7f7a690 (context), brugel-decision-80-2018-technical-regulations/p-e83d7af180d2ea28ffea27a5 (context), brugel-decision-80-2018-technical-regulations/p-778c791d4d126a4f8f1c2787 (cited), brugel-decision-80-2018-technical-regulations/p-f5aa9faef98bccd34f70c626 (context), brugel-decision-80-2018-technical-regulations/p-83411fce9b3f65aea7fe6e69 (context), brugel-decision-80-2018-technical-regulations/p-7a95581f99253ed223ead086 (cited), brugel-decision-80-2018-technical-regulations/p-3143b2b453878a0263d8f9b0 (context), brugel-decision-414-2026-gas-technical-regulation/p-6a9fbdee04caf202bd029c85 (context), brugel-decision-414-2026-gas-technical-regulation/p-6acbe183a7517c0dae80a5be (cited), brugel-decision-414-2026-gas-technical-regulation/p-a87914c3f2f3146b8bdbbb94 (context), brugel-decision-414-2026-gas-technical-regulation/p-fce3f3215428000e04372440 (context), brugel-decision-414-2026-gas-technical-regulation/p-f0e214cfe05a52db9226ac60 (cited), brugel-decision-414-2026-gas-technical-regulation/p-f4498d7dbfce2de37f2d46d7 (cited), brugel-decision-414-2026-gas-technical-regulation/p-9d4881e2e1f129223824745f (cited), brugel-decision-414-2026-gas-technical-regulation/p-c243553d4e83bef0043e86d7 (context), brugel-decision-414-2026-gas-technical-regulation/p-9dd242c622cfa265d8f16fab (context), brugel-decision-414-2026-gas-technical-regulation/p-898987424591c7b0b576d7a3 (cited), brugel-decision-414-2026-gas-technical-regulation/p-11fea4c3c713d35be8df5617 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-57124d01-35b5-4919-ace4-8ce71e59cd3c","kind":"obligation","title":"Brussels gas distribution technical regulation (Brugel decision 80, 2018, annex B) arts. 2 § 2, 33°, 65 and 66, from 1 January 2027 arts. 1.2 § 2, 35°, 3.19 and 3.20 (Brugel decision 414) with the same substance: every gas connection and user installation must comply with the legal and regulatory provisions, in particular the RGPT and the Codex on well-being at work, and the applicable NBN standards for natural-gas installations (such as NBN D 51-003 and D 51-004 with ventilation and flue standards); before an access point is put into service the network user gives the DSO proof that its installations comply, by a report of an authorised installer (installer authorised under the rules of the authorisation council of Synergrid, installer federations and federal ministers) or of an approved inspection body","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46"],"evidence":[{"id":"e1","sourceId":"brugel-decision-80-2018-technical-regulations","passageId":"p-1b4ee9cd204f33ea49e46b94","quote":"Art. 65. Tout raccordement, ainsi que toute installation de l'utilisateur du réseau de\ndistribution, doit répondre aux dispositions légales et réglementaires, notamment celles définies dans\nle RGPT et le \" Codex pour le bien-être au travail \" ainsi qu'aux normes NBN applicables aux\ninstallations de gaz naturel."},{"id":"e2","sourceId":"brugel-decision-80-2018-technical-regulations","passageId":"p-bc4404874dcf459d59b535dd","quote":"§2. Avant la mise en service d'un point d'accès, l'utilisateur du réseau de distribution fournit au\ngestionnaire du réseau de distribution la preuve que ses installations répondent aux obligations légales\nou réglementaires applicables.\nCette preuve doit être apportée par un rapport d'un installateur habilité ou d'un organisme de contrôle\nagréé."},{"id":"e3","sourceId":"brugel-decision-80-2018-technical-regulations","passageId":"p-778c791d4d126a4f8f1c2787","quote":"33°) Installateur habilité : l'installateur qui est habilité conformément au règlement établi par le\nConseil de l'habilitation, compose de représentants de Synergrid, des organisations professionnelles\nreprésentant les installateurs d'équipements utilisant le gaz naturel et des ministres ou secrétaires\nd'Etat fédéraux ayant l'Energie et la Protection de la consommation dans leurs compétences ;"},{"id":"e4","sourceId":"brugel-decision-80-2018-technical-regulations","passageId":"p-ffeb0dbab0d0e0ebd6a1e758","quote":"Art. 66. Les installations de l'utilisateur du réseau de distribution, les appareils d'utilisation au\ngaz naturel, ainsi que le placement et le raccordement de ces appareils, sont soumis aux normes\nnationales et internationales, légales et réglementaires en vigueur au moment du placement ou du\nraccordement, et notamment les normes NBN D 51-003 \" installations alimentées en gaz combustible\nplus léger que l'air distribué par canalisation \" et NBN D 51-004"},{"id":"e5","sourceId":"brugel-decision-80-2018-technical-regulations","passageId":"p-7a95581f99253ed223ead086","quote":"La présente décision entre en vigueur le 1er janvier 2019, à l’exception de l’article 267ter du\nrèglement technique électricité, qui entrera en vigueur à une date décidée par BRUGEL."},{"id":"e6","sourceId":"brugel-decision-414-2026-gas-technical-regulation","passageId":"p-6acbe183a7517c0dae80a5be","quote":"Article 2. Que les modifications du règlement technique entrent en vigueur au 1er janvier 2027."},{"id":"e7","sourceId":"brugel-decision-414-2026-gas-technical-regulation","passageId":"p-f0e214cfe05a52db9226ac60","quote":"Art. 3.19. Tout raccordement, ainsi que toute installation de l'utilisateur du réseau, doivent\nrépondre aux dispositions légales et réglementaires, notamment celles définies dans le RGPT et le \"\nCodex pour le bien-être au travail \" ainsi qu'aux normes NBN applicables aux installations de gaz\nnaturel."},{"id":"e8","sourceId":"brugel-decision-414-2026-gas-technical-regulation","passageId":"p-f4498d7dbfce2de37f2d46d7","quote":"Art. 3.20. Les installations de l'utilisateur du réseau, les appareils d'utilisation au gaz naturel,\nainsi que le placement et le raccordement de ces appareils, sont soumis aux normes nationales et\ninternationales, légales et réglementaires en vigueur au moment du placement ou du raccordement,"},{"id":"e9","sourceId":"brugel-decision-414-2026-gas-technical-regulation","passageId":"p-9d4881e2e1f129223824745f","quote":"§2. Avant la mise en service d'un point d'accès, l'utilisateur du réseau fournit au gestionnaire du réseau\nde distribution la preuve que ses installations répondent aux obligations légales ou réglementaires\napplicables.\nCette preuve doit être apportée par un rapport d'un installateur habilité ou d'un organisme de contrôle\nagréé."},{"id":"e10","sourceId":"brugel-decision-414-2026-gas-technical-regulation","passageId":"p-898987424591c7b0b576d7a3","quote":"35°) Installateur habilité : l'installateur qui est habilité conformément au règlement établi par le\nConseil de l'habilitation,"}],"actor":{"text":"Network user whose gas installation is to be put into service, and the gas installer (authorised installer) or inspection body providing the report.","evidenceIds":["e2","e3"]},"action":{"text":"Supply the DSO, before the access point is put into service, with a conformity report by an authorised installer or an approved inspection body.","evidenceIds":["e2"]},"conditions":[{"text":"Installations, appliances and their placing and connection meet the standards in force when placed or connected, notably NBN D 51-003 and NBN D 51-004.","evidenceIds":["e1","e4"]},{"text":"'Authorised installer' means one authorised under the rules of the authorisation council made up of Synergrid, installer professional organisations and the competent federal ministers.","evidenceIds":["e3"]}],"timing":[{"text":"Before the access point is put into service.","evidenceIds":["e2"]},{"text":"Until 31 December 2026 the rule is arts. 2 § 2, 33°, 65 and 66 of the 2018 regulation. From 1 January 2027 it is arts. 1.2 § 2, 35°, 3.19 and 3.20 of the amended regulation (Brugel decision 414, art. 2); only the numbering and some terms change.","evidenceIds":["e6","e7","e8","e9","e10"]}],"limitations":["Brugel decision 80 of 5 December 2018 (PDF, SHA-256 89ec6a19…, extracted with gaps), annex B: gas distribution technical regulation for the Brussels-Capital Region, in force from 1 January 2019 according to the decision. Brugel decision 260 of 21 February 2024 approved a modification of this gas technical regulation in force from 1 April 2024 (source brugel-decision-260-2024-gas-technical-regulation-gazette, whose extracted text is largely unreadable). The saved amending proposal (source sibelga-gas-technical-regulation-proposal-2024) calls it a limited modification and changes arts. 9 to 9sexies, 22bis, 135, 168, 178, 180bis, 181, 184, 208 to 208ter, 221, 222 and 222bis, none of them cited here; whether the approved text matches that proposal, and which articles Brugel decision 136 of 17 June 2020 changed, were not verified. Brugel decision 414 of 20 October 2026 (archived) approves the amended and renumbered gas regulation and puts the amendments into force on 1 January 2027; its art. 1 names the electricity regulation by a slip, but its title, legal basis (art. 9 of the gas ordinance) and annex concern gas. Its publication in the Official Gazette is not archived.","Art. 66 § 1 continues with the ventilation and flue-gas standards NBN D 51-001, NBN B 61-001 and B 61-002 and the DSO's particular technical conditions (not all quoted). The text from 1 January 2027 keeps the report requirement (art. 3.20 § 2).","For a heating installer, Flie may store the report reference and date as the company's own record; it must not present it as DSO acceptance.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-01-01","evidenceIds":["e5"],"note":"Brugel decision 80, which approves the 2018 gas regulation, enters into force on 1 January 2019. Which gas articles Brugel decision 136 of 17 June 2020 changed is not archived, but arts. 2 § 2, 33°, 65 and 66 and the text from 1 January 2027 state the same rule. The 2014 regulation may have contained it earlier."},"applicationUntil":{"status":"OPEN_ENDED","note":"The rule continues after 31 December 2026 as arts. 1.2 § 2, 35°, 3.19 and 3.20 of the regulation as amended by Brugel decision 414. No end date in that text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-647c24e7-b2bd-44ff-b77d-dc8fc1883d63

- inputSha256: `44a74e8d895ddce792e7d9269dca1f3a96a8c6b03e533bc3a4b8104ee972b5bd`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-8c69e1ba40654eceb8de26d0 (context), flemish-vlarem-ii-1995/p-f5025b86828b8bc26ada89cd (cited), flemish-vlarem-ii-1995/p-761c97529836f50aeaa36eec (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-8c48c52a0c5710a55f9097e9 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-2632466ea169a8367c4455bb (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-c8cb22323bf10d255800f982 (context), flemish-vlarem-ii-1995/p-f6480546b3323e0e3525f091 (context), flemish-vlarem-ii-1995/p-28136c51a8ff752e516df673 (cited), flemish-vlarem-ii-1995/p-dfc476515043af462dff1c4d (context), flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03/p-9691dbddea79ed479596f1e5 (context), flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03/p-ed608898a619ca194c9ecd1c (cited), flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03/p-ee0280d08b9e5c6b36bd2608 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-647c24e7-b2bd-44ff-b77d-dc8fc1883d63","kind":"obligation","title":"Filling of quarries, excavations and other pits, repair of affected slopes (VLAREM II art. 5.60.8, first sentence, version from 4 October 2014): the operator of a rubric 60 filling installation repairs final slopes or plot boundaries that have been affected as soon as possible","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f5025b86828b8bc26ada89cd","versionStart":"2014-10-04","quote":"De exploitant herstelt definitieve hellingen of perceelgrenzen die aangetast zijn, zo snel mogelijk."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-2632466ea169a8367c4455bb","versionStart":"2014-10-04","quote":"De exploitant herstelt definitieve hellingen of perceelgrenzen die aangetast zijn, zo snel mogelijk."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-28136c51a8ff752e516df673","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen, ingedeeld onder rubriek 60 van de indelingslijst."},{"id":"e4","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"Het diepste punt van de onderkant van de put bevindt zich op minimaal 1,5 m beneden het maaiveld."},{"id":"e5","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"60. | 1° | | met een capaciteit van 1000 tot en met 10.000 m³ | | 2"},{"id":"e6","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"60. | 2° | | met een capaciteit van meer dan 10.000 m³ | | 1"},{"id":"e7","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"Hierbij wordt gekeken naar het diepste punt op het moment vóór de eerste opvulling."},{"id":"e8","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"Onder deze rubriek valt niet het gebruik van bodemmaterialen in het kader van functionele ophogingen en aanvullingen die worden uitgevoerd boven het maaiveld met als doel terreinen bouwrijp te maken of een grond- of bouwwerk te realiseren."},{"id":"e9","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"van constructies die zich onder het maaiveld bevinden en die (al dan niet tijdelijk) vrij komen te liggen in het kader van bouw- of sloopwerken (bijvoorbeeld kelders) vallen niet onder deze rubriek."},{"id":"e10","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"Als afvalstoffen worden gebruikt voor de opvulling, geldt rubriek 2."}],"actor":{"text":"The operator of an installation for the full or partial filling of quarries, excavations or other pits (rubric 60, VLAREM II chapter 5.60).","evidenceIds":["e1","e3"]},"action":{"text":"Repairs final slopes or plot boundaries that have been affected.","evidenceIds":["e1","e2"]},"conditions":[{"text":"A final slope or a plot boundary has been affected; the sentence sets no volume threshold.","evidenceIds":["e1"]},{"text":"The filling is classified under rubric 60 (chapter 5.60 applies to rubric 60 installations): the deepest point of the pit lies at least 1.5 m below ground level (measured before the first filling), and the capacity is 1,000 to 10,000 m³ (class 2) or more than 10,000 m³ (class 1); the rubric lists no class below 1,000 m³.","evidenceIds":["e3","e4","e5","e6","e7"]}],"exceptions":[{"text":"Outside rubric 60 (and so outside chapter 5.60): functional raising and backfilling with soil materials above ground level to make land ready for building or to realise an earthwork or building, and filling exposed below-ground structures (for example cellars) during building or demolition works with soil materials fit for use as soil; filling with waste falls under rubric 2.","evidenceIds":["e8","e9","e10"]}],"timing":[{"text":"As soon as possible.","evidenceIds":["e1","e2"]}],"quantities":[{"text":"Rubric 60 classes: 1,000 to 10,000 m³ class 2; more than 10,000 m³ class 1; pit at least 1.5 m deep.","evidenceIds":["e4","e5","e6"]}],"limitations":["Split from lk-1847805e-d13d-44cb-bb83-277580d94170 (LR5 improvement 2026-12-16), which joined this repair duty with the 24-hour notice of repairs of actual instabilities above 250 m³ (sibling successor lk-aef1fabd-f284-4735-81d5-68bd971e105f). The immediate notice of the instability itself (art. 5.60.6) is lk-3b414e0a-2d51-428d-9ab5-77291bc8765f.","Force: the Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) still shows art. 5.60.8 in the version 'vanaf 2014-10-04' (e2); Official Gazette amending decrees were not read. Art. 5.60.1 (scope of chapter 5.60) carries no start date in Codex ('(vanaf )'), so from when the scope wording applies is unknown.","Rubric 60 is cited from the per-rubric source flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03 (Codex article version 1553172, from 3 November 2026). Whether a given filling is classified depends on the pit depth before the first filling, the capacity and the filling material, which the company or its permit establishes; Flie must not conclude that a company or site is classified. The duty is the operator's (exploitant) under the environmental permit; who that is on a given site was not checked.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-1847805e-d13d-44cb-bb83-277580d94170","evidenceIds":["e1"],"note":"Successor for the first sentence of art. 5.60.8 (repair duty) of the compound original, from the same archived passage."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e4","e5","e6","e7","e8","e9","e10"],"note":"Start of the archived Codex Vlaanderen version of rubric 60 of the classification list (annex 1 of VLAREM II), the latest version start among the quoted passages. Art. 5.60.8 itself stands in its version from 4 October 2014; the scope article 5.60.1 has no version date but is marked as inserted from 29 June 2002. So for the main rule the date is later than strictly necessary."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-8e51606a-7bf3-44d1-8367-6ea503857a44

- inputSha256: `0e318925b0770ca84cffb080f631d10d23c6a72d2f45a25c6cf6bb9f3dd17416`
- dependencyDigests: `{}`
- passages: brugel-decision-80-2018-technical-regulations/p-8f6aa97c4ecf475adefc91df (context), brugel-decision-80-2018-technical-regulations/p-703e5aed4b31b4a938402691 (cited), brugel-decision-80-2018-technical-regulations/p-f6226847cbc2a6abca604d91 (context), brugel-decision-80-2018-technical-regulations/p-83411fce9b3f65aea7fe6e69 (context), brugel-decision-80-2018-technical-regulations/p-7a95581f99253ed223ead086 (cited), brugel-decision-80-2018-technical-regulations/p-3143b2b453878a0263d8f9b0 (context), brugel-decision-414-2026-gas-technical-regulation/p-6a9fbdee04caf202bd029c85 (context), brugel-decision-414-2026-gas-technical-regulation/p-6acbe183a7517c0dae80a5be (cited), brugel-decision-414-2026-gas-technical-regulation/p-a87914c3f2f3146b8bdbbb94 (context), brugel-decision-414-2026-gas-technical-regulation/p-259fbeaeaf0df580fb2a5a0e (context), brugel-decision-414-2026-gas-technical-regulation/p-5014c15e0899fec58274a40f (cited), brugel-decision-414-2026-gas-technical-regulation/p-f032f0411a61b2946a6ff94f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8e51606a-7bf3-44d1-8367-6ea503857a44","kind":"prohibition","title":"Brussels gas distribution technical regulation (Brugel decision 80, 2018, annex B) art. 54, from 1 January 2027 art. 3.5 (Brugel decision 414) with the same substance: when gas supply to a user's installations is restored after the user or the emergency services closed the tap upstream of the meter, all preventive measures are taken for a safe restart; unless the regulation provides otherwise, where the interruption followed an incident or risk situation or the action of a safety device on the network, only the DSO may restore the supply","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46"],"evidence":[{"id":"e1","sourceId":"brugel-decision-80-2018-technical-regulations","passageId":"p-703e5aed4b31b4a938402691","quote":"Art. 54. En cas de rétablissement de l'alimentation en gaz naturel des installations d’un\nutilisateur du réseau de distribution, à la suite de la fermeture par celui-ci ou par les services de secours\ndu robinet situé en amont du compteur, toutes les mesures préventives sont prises pour assurer une\nremise en service sûre."},{"id":"e2","sourceId":"brugel-decision-80-2018-technical-regulations","passageId":"p-703e5aed4b31b4a938402691","quote":"Sauf disposition contraire dans le présent règlement technique, lorsque l'interruption est intervenue à\nla suite d'un incident ou d'une situation de risque, ou en raison de l'action d'un appareil de sécurité sur\nle réseau, seul le gestionnaire du réseau de distribution peut rétablir l'alimentation."},{"id":"e3","sourceId":"brugel-decision-80-2018-technical-regulations","passageId":"p-7a95581f99253ed223ead086","quote":"La présente décision entre en vigueur le 1er janvier 2019, à l’exception de l’article 267ter du\nrèglement technique électricité, qui entrera en vigueur à une date décidée par BRUGEL."},{"id":"e4","sourceId":"brugel-decision-414-2026-gas-technical-regulation","passageId":"p-6acbe183a7517c0dae80a5be","quote":"Article 2. Que les modifications du règlement technique entrent en vigueur au 1er janvier 2027."},{"id":"e5","sourceId":"brugel-decision-414-2026-gas-technical-regulation","passageId":"p-5014c15e0899fec58274a40f","quote":"Sauf disposition contraire dans le présent règlement technique, lorsque l'interruption est intervenue\nà la suite d'un incident ou d'une situation de risque, ou en raison de l'action d'un appareil de sécurité\nsur le réseau, seul le gestionnaire du réseau de distribution peut rétablir l'alimentation."},{"id":"e6","sourceId":"brugel-decision-414-2026-gas-technical-regulation","passageId":"p-5014c15e0899fec58274a40f","quote":"toutes les mesures préventives sont prises pour assurer une remise en\nservice sûre."}],"actor":{"text":"Gas users, gas installers and other contractors on a site where the gas tap upstream of the meter was closed; the DSO.","evidenceIds":["e1","e2"]},"action":{"text":"After an incident, risk situation or safety-device action, do not reopen the gas supply yourself; only the DSO may restore it.","evidenceIds":["e2"]},"conditions":[{"text":"Any restart after closure of the upstream tap requires all preventive measures for a safe return to service.","evidenceIds":["e1"]}],"exceptions":[{"text":"Unless the regulation provides otherwise.","evidenceIds":["e2"]}],"timing":[{"text":"Until 31 December 2026 the rule is art. 54 of the 2018 regulation. From 1 January 2027 it is art. 3.5 of the amended regulation (Brugel decision 414, art. 2); only the numbering and some terms change.","evidenceIds":["e4","e5","e6"]}],"limitations":["Brugel decision 80 of 5 December 2018 (PDF, SHA-256 89ec6a19…, extracted with gaps), annex B: gas distribution technical regulation for the Brussels-Capital Region, in force from 1 January 2019 according to the decision. Brugel decision 260 of 21 February 2024 approved a modification of this gas technical regulation in force from 1 April 2024 (source brugel-decision-260-2024-gas-technical-regulation-gazette, whose extracted text is largely unreadable). The saved amending proposal (source sibelga-gas-technical-regulation-proposal-2024) calls it a limited modification and changes arts. 9 to 9sexies, 22bis, 135, 168, 178, 180bis, 181, 184, 208 to 208ter, 221, 222 and 222bis, none of them cited here; whether the approved text matches that proposal, and which articles Brugel decision 136 of 17 June 2020 changed, were not verified. Brugel decision 414 of 20 October 2026 (archived) approves the amended and renumbered gas regulation and puts the amendments into force on 1 January 2027; its art. 1 names the electricity regulation by a slip, but its title, legal basis (art. 9 of the gas ordinance) and annex concern gas. Its publication in the Official Gazette is not archived.","Who may reopen after a closure that did not follow an incident (for example a planned closure by the user for works) is not settled in this article beyond the safe-restart duty.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-01-01","evidenceIds":["e3"],"note":"Brugel decision 80, which approves the 2018 gas regulation, enters into force on 1 January 2019. Which gas articles Brugel decision 136 of 17 June 2020 changed is not archived, but art. 54 and the text from 1 January 2027 state the same rule. The 2014 regulation may have contained it earlier."},"applicationUntil":{"status":"OPEN_ENDED","note":"The rule continues after 31 December 2026 as art. 3.5 of the regulation as amended by Brugel decision 414. No end date in that text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-90b6afd6-7cca-4f8a-8ef5-684683615706

- inputSha256: `506f1319c102c7d5404d0ba5099dc6eac352208f7f240800772689019d365faa`
- dependencyDigests: `{}`
- passages: brugel-decision-80-2018-technical-regulations/p-f89ca107fab35ddba7f7a690 (context), brugel-decision-80-2018-technical-regulations/p-8a1d560232b9a9edcc91dc9b (cited), brugel-decision-80-2018-technical-regulations/p-1e402b6bb81ba7cd88f38506 (context), brugel-decision-80-2018-technical-regulations/p-738e51ab157b021bfccb9a85 (context), brugel-decision-80-2018-technical-regulations/p-af8d2b6e787d85d4babf827d (cited), brugel-decision-80-2018-technical-regulations/p-5cfb00092317a5a790dcb9ca (context), brugel-decision-80-2018-technical-regulations/p-83411fce9b3f65aea7fe6e69 (context), brugel-decision-80-2018-technical-regulations/p-7a95581f99253ed223ead086 (cited), brugel-decision-80-2018-technical-regulations/p-3143b2b453878a0263d8f9b0 (context), brugel-decision-414-2026-gas-technical-regulation/p-6a9fbdee04caf202bd029c85 (context), brugel-decision-414-2026-gas-technical-regulation/p-6acbe183a7517c0dae80a5be (cited), brugel-decision-414-2026-gas-technical-regulation/p-a87914c3f2f3146b8bdbbb94 (context), brugel-decision-414-2026-gas-technical-regulation/p-c243553d4e83bef0043e86d7 (context), brugel-decision-414-2026-gas-technical-regulation/p-6ff6e78c2ebe5024ed5c5f72 (cited), brugel-decision-414-2026-gas-technical-regulation/p-847918ce59a0b7d589652102 (context), brugel-decision-414-2026-gas-technical-regulation/p-c9a2b12d7c496972fda97fbe (context), brugel-decision-414-2026-gas-technical-regulation/p-3f41e39ab85125c6520e8480 (cited), brugel-decision-414-2026-gas-technical-regulation/p-4563bce2dc70528f4d77b14a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-90b6afd6-7cca-4f8a-8ef5-684683615706","kind":"threshold","title":"Brussels gas technical regulation 2018 (Annex B to Brugel decision 80), art. 67, from 1 January 2027 art. 3.21 (Brugel decision 414) with the same substance: without prejudice to art. 61, from that date art. 3.11 (refusal for prohibitive extension cost) and unless a legal or regulatory provision states otherwise, every applicant for a gas connection may demand a connection capacity of at least 10 m³(n) per hour","jurisdiction":"BE-BRU","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brugel-decision-80-2018-technical-regulations","passageId":"p-8a1d560232b9a9edcc91dc9b","quote":"Sans préjudice de l’article 61 et sauf disposition légale ou réglementaire contraire, tout\ndemandeur d'un raccordement est en droit d'exiger une capacité de raccordement au minimum égale\nà 10 m3 (n) par heure."},{"id":"e2","sourceId":"brugel-decision-80-2018-technical-regulations","passageId":"p-af8d2b6e787d85d4babf827d","quote":"Le gestionnaire du réseau de distribution peut refuser une demande de raccordement\nsi le coût de l'extension du réseau nécessaire à cette fin est prohibitif."},{"id":"e3","sourceId":"brugel-decision-80-2018-technical-regulations","passageId":"p-7a95581f99253ed223ead086","quote":"La présente décision entre en vigueur le 1er janvier 2019, à l’exception de l’article 267ter du\nrèglement technique électricité, qui entrera en vigueur à une date décidée par BRUGEL."},{"id":"e4","sourceId":"brugel-decision-414-2026-gas-technical-regulation","passageId":"p-6acbe183a7517c0dae80a5be","quote":"Article 2. Que les modifications du règlement technique entrent en vigueur au 1er janvier 2027."},{"id":"e5","sourceId":"brugel-decision-414-2026-gas-technical-regulation","passageId":"p-6ff6e78c2ebe5024ed5c5f72","quote":"Art. 3.21. Sans préjudice de l’Art. 3.11 et sauf disposition légale ou réglementaire contraire, tout\ndemandeur d'un raccordement est en droit d'exiger une capacité de raccordement au minimum égale\nà 10 m3 (n) par heure."},{"id":"e6","sourceId":"brugel-decision-414-2026-gas-technical-regulation","passageId":"p-3f41e39ab85125c6520e8480","quote":"Art. 3.11. Le gestionnaire du réseau de distribution peut refuser une demande de raccordement\nsi le coût de l'extension du réseau nécessaire à cette fin est prohibitif."}],"actor":{"text":"Applicant for a connection to the Brussels gas distribution network.","evidenceIds":["e1"]},"action":{"text":"May demand a connection capacity of at least 10 m³(n) per hour.","evidenceIds":["e1"]},"exceptions":[{"text":"Art. 61: the distribution system operator may refuse a connection request when the network extension cost is prohibitive.","evidenceIds":["e1","e2"]},{"text":"A contrary legal or regulatory provision prevails.","evidenceIds":["e1"]}],"timing":[{"text":"Until 31 December 2026 the rule is art. 67 of the 2018 regulation. From 1 January 2027 it is art. 3.21 of the amended regulation (Brugel decision 414, art. 2); only the numbering changes, and it refers to art. 3.11 instead of art. 61.","evidenceIds":["e4","e5","e6"]}],"quantities":[{"text":"Minimum connection capacity: 10 m³(n) per hour.","evidenceIds":["e1"]}],"limitations":["Archived Brugel decision no. 80 of 5 December 2018 (French PDF, SHA-256 89ec6a19…), Annex B: technical regulation for the management of the gas distribution network in the Brussels-Capital Region, art. 67 (Titre III, connection code). Authority INSTRUCTION: a regulation approved by the regulator Brugel, not a statute; its binding effect on network users rests on the Brussels gas ordinance, which was not read.","Brugel decision 260 of 21 February 2024 approved an amended gas technical regulation in force on 1 April 2024 (Gazette 18 March 2024, archived as brugel-decision-260-2024-gas-technical-regulation-gazette), and decision 136 (2020) amended the 2018 regulations; the regulation text in the archived 2024 Gazette copy is not machine-readable. The amending proposal of 2024 (sibelga-gas-technical-regulation-proposal-2024) does not list art. 67 or art. 61; which articles decision 136 changed was not verified. Brugel decision 414 of 20 October 2026 (archived) approves the amended and renumbered gas regulation and puts the amendments into force on 1 January 2027; its art. 1 names the electricity regulation by a slip, but its title, legal basis (art. 9 of the gas ordinance) and annex concern gas. Its publication in the Official Gazette is not archived.","PDF extraction marked EXTRACTED_WITH_GAPS; page footers such as '119 / 169 05/12/2018' and section headings are interleaved in the extracted text and were left out of the quotations.","Art. 61 (context passage p-af8d2b6e787d85d4babf827d) also deems an extension prohibitive above 40 euro per installed kilowatt where the main is more than 25 m away or blocked by a structure; that detail was read as context only.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-01-01","evidenceIds":["e3"],"note":"Brugel decision 80, which approves the 2018 gas regulation, enters into force on 1 January 2019. Which gas articles Brugel decision 136 of 17 June 2020 changed is not archived, but art. 67 and the text from 1 January 2027 state the same rule. The 2014 regulation may have contained it earlier."},"applicationUntil":{"status":"OPEN_ENDED","note":"The rule continues after 31 December 2026 as art. 3.21 of the regulation as amended by Brugel decision 414. No end date in that text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-960572a7-e0b1-42a0-b4cc-1c0d4729818f

- inputSha256: `18aea040089a7e7766dfc30a47191520e9dbadb88e2393234d7dfa5e5f7c7a33`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-828d7ad8ea2c749d7bd6f9c3 (context), flemish-vlarem-ii-1995/p-e4e8467aea254ac8e24cf2f6 (cited), flemish-vlarem-ii-1995/p-f4ac3bfd3860f038edeae7ea (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-2116fe1b55741ced553bbc78 (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-0b9961b55d50a8cd7d9752a5 (cited), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-a83c70ba1da00867e769ec68 (context), flemish-vlarem-ii-1995/p-f6480546b3323e0e3525f091 (context), flemish-vlarem-ii-1995/p-28136c51a8ff752e516df673 (cited), flemish-vlarem-ii-1995/p-dfc476515043af462dff1c4d (context), flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03/p-9691dbddea79ed479596f1e5 (context), flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03/p-ed608898a619ca194c9ecd1c (cited), flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03/p-ee0280d08b9e5c6b36bd2608 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-960572a7-e0b1-42a0-b4cc-1c0d4729818f","kind":"obligation","title":"VLAREM II art. 5.60.5, second paragraph, 2° (version from 23 February 2017), rubric 60 filling of ponds by dry earth moving (droog grondverzet): unless the environmental permit provides otherwise, the parts of the final slopes and fill above water level are compacted and the slope parts above water sown or planted within three months; when filling from the crest of the slope onto an existing underwater berm, the berm width is set using the breach profile (bresprofiel) of art. 1.1.2 and increased by a safety zone at least as wide as the pond depth below the berm, minimum 10 m","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e4e8467aea254ac8e24cf2f6","versionStart":"2017-02-23","quote":"Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, zijn voor de exploitant bij een opvulling van waterplassen de volgende voorwaarden van toepassing:"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e4e8467aea254ac8e24cf2f6","versionStart":"2017-02-23","quote":"2° bij een opvulling door middel van droog grondverzet:"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e4e8467aea254ac8e24cf2f6","versionStart":"2017-02-23","quote":"a) de delen van de definitieve hellingen en opvulling die boven het waterpeil komen, worden voldoende verdicht zodat de stabiliteit ervan verzekerd is;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e4e8467aea254ac8e24cf2f6","versionStart":"2017-02-23","quote":"b) de delen van de definitieve hellingen die boven het waterpeil komen, worden binnen drie maanden na de realisatie ervan ingezaaid of aangeplant;"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e4e8467aea254ac8e24cf2f6","versionStart":"2017-02-23","quote":"c) als er wordt opgevuld vanaf de kruin van de te realiseren helling tot op een bestaande berm onder water, wordt er voor het bepalen van de breedte van deze berm rekening gehouden met het bresprofiel, vermeld in artikel 1.1.2 onder de subtitel “definities ontginningen”. Deze berekende breedte wordt vermeerderd met een veiligheidszone die minstens even breed is als de diepte van de plas onder de berm, met een minimum van tien meter."},{"id":"e6","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-0b9961b55d50a8cd7d9752a5","versionId":"1533300","versionStart":"2026-12-12","quote":"2° « bresprofiel » : een profiel met de volgende hellingsgraden :\na) van 0 tot 5 meter diepte : hellingsgraad 1:2\nb) van 5 tot 10 meter diepte : hellingsgraad 1:3\nc) van 10 tot 20 meter diepte : hellingsgraad 1:4\nd) van 20 tot 30 meter diepte : hellingsgraad 1:8\ne) van 30 tot 40 meter diepte : hellingsgraad 1:15\nf) van 40 tot 50 meter diepte : hellingsgraad 1:25."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-28136c51a8ff752e516df673","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen, ingedeeld onder rubriek 60 van de indelingslijst."},{"id":"e8","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"Het diepste punt van de onderkant van de put bevindt zich op minimaal 1,5 m beneden het maaiveld. Hierbij wordt gekeken naar het diepste punt op het moment vóór de eerste opvulling."},{"id":"e9","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"60. | 1° | | met een capaciteit van 1000 tot en met 10.000 m³ | | 2"},{"id":"e10","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"60. | 2° | | met een capaciteit van meer dan 10.000 m³ | | 1"},{"id":"e11","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"Opmerking: Als afvalstoffen worden gebruikt voor de opvulling, geldt rubriek 2."},{"id":"e12","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"Onder deze rubriek valt niet het gebruik van bodemmaterialen in het kader van functionele ophogingen en aanvullingen die worden uitgevoerd boven het maaiveld met als doel terreinen bouwrijp te maken of een grond- of bouwwerk te realiseren."},{"id":"e13","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"Het volledig of gedeeltelijk opvullen met bodemmaterialen die voldoen aan de voorwaarden voor het gebruik als bodem, vermeld in het Bodemdecreet van 27 oktober 2006 en het VLAREBO-besluit van 14 december 2007, van constructies die zich onder het maaiveld bevinden en die (al dan niet tijdelijk) vrij komen te liggen in het kader van bouw- of sloopwerken (bijvoorbeeld kelders) vallen niet onder deze rubriek."},{"id":"e14","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"volledig of gedeeltelijk opvullen van groeven, graverijen en andere putten Voor de toepassing van deze rubriek wordt met put bedoeld: een diepte die in de grond gemaakt is (met inbegrip van waterplassen en vijvers), al dan niet waterhoudend."}],"actor":{"text":"The operator of an installation classified under rubric 60 that fills a pond (waterplas) by dry earth moving.","evidenceIds":["e1","e2","e7"]},"action":{"text":"Compacts the parts of the final slopes and fill above water level sufficiently to ensure stability, sows or plants the parts of the final slopes above water level, and, when filling from the crest of the slope onto an existing underwater berm, sizes the berm with the breach profile plus the safety zone.","evidenceIds":["e3","e4","e5"]},"conditions":[{"text":"The pond is filled by dry earth moving (droog grondverzet).","evidenceIds":["e2"]},{"text":"The berm rule applies when filling from the crest of the slope to be made onto an existing underwater berm.","evidenceIds":["e5"]},{"text":"Scope: chapter 5.60 of VLAREM II applies only to installations classified under rubric 60 of the classification list (art. 5.60.1).","evidenceIds":["e7"]},{"text":"Rubric 60 (version from 3 November 2026) covers the whole or partial filling of quarries, excavations and other pits, a pit being a hollow made in the ground (including water bodies and ponds, with or without water) whose deepest point, measured before the first filling, lies at least 1.5 m below ground level; capacity 1,000 to 10,000 m³ is class 2 and more than 10,000 m³ class 1. The rubric lists no class below 1,000 m³.","evidenceIds":["e14","e8","e9","e10"]}],"exceptions":[{"text":"The environmental permit for the operation of the classified installation provides otherwise.","evidenceIds":["e1"]},{"text":"Not rubric 60 (and so not chapter 5.60): filling with waste, which falls under rubric 2.","evidenceIds":["e11"]},{"text":"Not rubric 60: the use of soil materials for functional raising and backfilling above ground level to make land ready for building or to build an earthwork or building.","evidenceIds":["e12"]},{"text":"Not rubric 60: filling, with soil materials that meet the Soil Decree and VLAREBO conditions for use as soil, of below-ground structures (for example cellars) exposed, temporarily or not, during building or demolition works. Backfilling such a structure during building or demolition works with soil fit for use is therefore not a rubric 60 filling.","evidenceIds":["e13"]}],"timing":[{"text":"Parts of the final slopes above water level are sown or planted within three months after they are made.","evidenceIds":["e4"]}],"quantities":[{"text":"Berm width: the width resulting from the breach profile of art. 1.1.2 (gradients 1:2 from 0 to 5 m depth, 1:3 from 5 to 10 m, 1:4 from 10 to 20 m, 1:8 from 20 to 30 m, 1:15 from 30 to 40 m, 1:25 from 40 to 50 m), increased by a safety zone at least as wide as the pond depth below the berm, minimum 10 m.","evidenceIds":["e5","e6"]}],"limitations":["LR5 improvement 2026-12-16: split from the compound record lk-e7fcf27f-a4bb-49b1-8081-b2f591bc40cd after the blind Opus initial reviews of package lp-532444defb52af1c39d4d0dc (sessions run-lr5-opus-w19-5324-a and run-lr5-opus-w19-5324-b); this successor holds only pond filling by dry earth moving (second paragraph, 2°) with the breach-profile berm rule, which the earlier record did not distinguish from the spraying safety zone; dry filling and spraying are held in lk-fd0632b1-1b3b-4308-99ec-7aa4649a1b00 and lk-f19501a5-8b3c-4da5-bab6-cf4581c2a784.","Force (checked 2026-12-16): the Codex Vlaanderen copies of VLAREM II of 10 and 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-10 and -2026-12-13; art. 5.60.5: passages p-416237a464471d35d8601260 and p-4f6bc0869ad801850d8e5d89; art. 5.60.1: passages p-6ff7f8fd95e7e24cd0dc8e2b and p-a9623a5508c473317d0b3977) list art. 5.60.5 and art. 5.60.1 in the version from 23 February 2017 (art. 5.60.1: undated version) with no end date and no later or future version, and their article text is identical to the quoted copy. The authentic Belgian Official Gazette text and the amending decrees were not read.","Art. 5.60.1 (scope): the archived copies show no start date for its version ('(vanaf )'); its bracketed note says it was inserted by the decree of 31 May 2002, art. 4, in force 29 June 2002, and the chapter heading was replaced by the decree of 16 May 2014, art. 415, in force 4 October 2014 (table of contents passage p-1b493723d3a4f33914d905eb). A search of the 13 December 2026 Codex copy for references to chapter 5.60 found no transitional rule for existing installations.","The classification-list rows are quoted from the per-rubric Codex source flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03 (Codex article version 1553172, from 3 November 2026, no end date), whose rows keep their columns; the Codex copy of 13 December 2026 lists the same annex part in its version from 3 November 2026 with no later version (table of contents passage p-163d5435da6cc55abca26505 or p-bc153c37fcd7fc92ab859d2b). Whether a given installation is classified, and in which class, depends on facts (capacity, depth, material, permanence) that the company or its permit establishes; Flie must not conclude that a company or site is classified.","The breach profile is quoted from VLAREM II art. 1.1.2 in its version from 12 December 2026 (flemish-vlarem-ii-art-1-1-2-2026-12-12, Codex version 1533300); earlier versions were not compared. How the profile translates into a berm width for a given pond is a technical calculation not described in the article.","Research proposition only, not validated, not legal advice and not an executable rule; empty arrays do not establish the absence of conditions, exceptions or deadlines, and it does not establish that a company, site or installation is covered or complies."],"relationships":[{"type":"SPLIT_FROM","target":"lk-e7fcf27f-a4bb-49b1-8081-b2f591bc40cd","evidenceIds":["e2","e5"],"note":"Atomic successor for pond filling by dry earth moving, art. 5.60.5, second paragraph, 2°."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-12-12","evidenceIds":["e6","e1","e7","e8"],"note":"Latest start among the parts the record relies on: the breach profile quoted from Art. 1.1.2 stands in its version from 12 December 2026. Art. 5.60.5 stands in the archived Codex Vlaanderen in its version from 23 February 2017, so for the main rule the date is later than strictly necessary. Rubric 60, which sets the scope, is quoted in its version from 3 November 2026. The scope article 5.60.1 has no version date in the Codex, but its own marker says that it was inserted with effect from 29 June 2002. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-9d658653-7714-4404-a82f-a51e5bae20ba

- inputSha256: `6408370f5b58500dd0e4ec893ac4f9e12fb5a45fe4d029f5e0d1bd191aaeea51`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-da10d5cc1135ea81717b2c85 (context), flemish-vlarem-ii-1995/p-3a6d192b84dcdb5e83ea6b86 (cited), flemish-vlarem-ii-1995/p-59ce9ca44525dc3de2016390 (context), flemish-vlarem-ii-1995/p-f6480546b3323e0e3525f091 (context), flemish-vlarem-ii-1995/p-28136c51a8ff752e516df673 (cited), flemish-vlarem-ii-1995/p-dfc476515043af462dff1c4d (context), flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03/p-9691dbddea79ed479596f1e5 (context), flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03/p-ed608898a619ca194c9ecd1c (cited), flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03/p-ee0280d08b9e5c6b36bd2608 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9d658653-7714-4404-a82f-a51e5bae20ba","kind":"obligation","title":"VLAREM II art. 5.60.3, § 1 (version from 1 April 2019), rubric 60 pit fillings: delivery, acceptance and filling of soil materials are allowed only under the supervision of the operator or the operator's delegate, and the operator notifies the name of that delegate in writing to the supervising authority","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3a6d192b84dcdb5e83ea6b86","versionStart":"2019-04-01","quote":"§ 1. De aanvoer, de aanvaarding en de opvulling zijn enkel toegestaan voorzover dit gebeurt onder het toezicht van de exploitant of zijn afgevaardigde."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3a6d192b84dcdb5e83ea6b86","versionStart":"2019-04-01","quote":"De exploitant deelt de naam van die bevoegde afgevaardigde schriftelijk mee aan de toezichthoudende overheid."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-28136c51a8ff752e516df673","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen, ingedeeld onder rubriek 60 van de indelingslijst."},{"id":"e4","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"Het diepste punt van de onderkant van de put bevindt zich op minimaal 1,5 m beneden het maaiveld. Hierbij wordt gekeken naar het diepste punt op het moment vóór de eerste opvulling."},{"id":"e5","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"60. | 1° | | met een capaciteit van 1000 tot en met 10.000 m³ | | 2"},{"id":"e6","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"60. | 2° | | met een capaciteit van meer dan 10.000 m³ | | 1"},{"id":"e7","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"Opmerking: Als afvalstoffen worden gebruikt voor de opvulling, geldt rubriek 2."},{"id":"e8","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"Onder deze rubriek valt niet het gebruik van bodemmaterialen in het kader van functionele ophogingen en aanvullingen die worden uitgevoerd boven het maaiveld met als doel terreinen bouwrijp te maken of een grond- of bouwwerk te realiseren."},{"id":"e9","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"Het volledig of gedeeltelijk opvullen met bodemmaterialen die voldoen aan de voorwaarden voor het gebruik als bodem, vermeld in het Bodemdecreet van 27 oktober 2006 en het VLAREBO-besluit van 14 december 2007, van constructies die zich onder het maaiveld bevinden en die (al dan niet tijdelijk) vrij komen te liggen in het kader van bouw- of sloopwerken (bijvoorbeeld kelders) vallen niet onder deze rubriek."},{"id":"e10","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"volledig of gedeeltelijk opvullen van groeven, graverijen en andere putten Voor de toepassing van deze rubriek wordt met put bedoeld: een diepte die in de grond gemaakt is (met inbegrip van waterplassen en vijvers), al dan niet waterhoudend."}],"actor":{"text":"The operator of an installation classified under rubric 60 that wholly or partly fills a quarry, excavation or other pit, or the operator's authorised delegate.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Ensures that delivery, acceptance and filling take place only under the supervision of the operator or the delegate, and notifies the delegate's name in writing to the supervising authority.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Scope: chapter 5.60 of VLAREM II applies only to installations classified under rubric 60 of the classification list (art. 5.60.1).","evidenceIds":["e3"]},{"text":"Rubric 60 (version from 3 November 2026) covers the whole or partial filling of quarries, excavations and other pits, a pit being a hollow made in the ground (including water bodies and ponds, with or without water) whose deepest point, measured before the first filling, lies at least 1.5 m below ground level; capacity 1,000 to 10,000 m³ is class 2 and more than 10,000 m³ class 1. The rubric lists no class below 1,000 m³.","evidenceIds":["e10","e4","e5","e6"]}],"exceptions":[{"text":"Not rubric 60 (and so not chapter 5.60): filling with waste, which falls under rubric 2.","evidenceIds":["e7"]},{"text":"Not rubric 60: the use of soil materials for functional raising and backfilling above ground level to make land ready for building or to build an earthwork or building.","evidenceIds":["e8"]},{"text":"Not rubric 60: filling, with soil materials that meet the Soil Decree and VLAREBO conditions for use as soil, of below-ground structures (for example cellars) exposed, temporarily or not, during building or demolition works. Backfilling such a structure during building or demolition works with soil fit for use is therefore not a rubric 60 filling.","evidenceIds":["e9"]}],"timing":[{"text":"No deadline is set for the written notice of the delegate's name; the supervision applies to every delivery, acceptance and filling.","evidenceIds":["e1","e2"]}],"limitations":["LR5 improvement 2026-12-16: split from the compound record lk-0eb3ad8f-ba22-4b86-89d6-a226dabcc395 after the blind Opus initial reviews of package lp-65ef1edd8fa7c600a0cb3ef8 (sessions run-lr5-opus-w19-65ef-a and run-lr5-opus-w19-65ef-b); this successor holds only § 1. Unlike §§ 3 and 4, § 1 contains no reservation for the environmental permit; the record does not claim that a permit can or cannot set it aside. §§ 2, 3 and 4 are held in lk-8c77a728-0fdd-4533-92af-0dba058a63ab, lk-6201fcd0-8ab6-4b1d-bd7a-369040713221 and lk-783027f4-8a6a-4c86-9020-33f16ea58c08.","Force (checked 2026-12-16): the Codex Vlaanderen copies of VLAREM II of 10 and 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-10 and -2026-12-13; art. 5.60.3: passages p-e40e07145333a5c3d05bfea8 and p-ac6e17dea0cdbb1a9dcd058c; art. 5.60.1: passages p-6ff7f8fd95e7e24cd0dc8e2b and p-a9623a5508c473317d0b3977) list art. 5.60.3 and art. 5.60.1 in the version from 1 April 2019 (art. 5.60.1: undated version) with no end date and no later or future version, and their article text is identical to the quoted copy. The authentic Belgian Official Gazette text and the amending decrees were not read.","Art. 5.60.1 (scope): the archived copies show no start date for its version ('(vanaf )'); its bracketed note says it was inserted by the decree of 31 May 2002, art. 4, in force 29 June 2002, and the chapter heading was replaced by the decree of 16 May 2014, art. 415, in force 4 October 2014 (table of contents passage p-1b493723d3a4f33914d905eb). A search of the 13 December 2026 Codex copy for references to chapter 5.60 found no transitional rule for existing installations.","The classification-list rows are quoted from the per-rubric Codex source flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03 (Codex article version 1553172, from 3 November 2026, no end date), whose rows keep their columns; the Codex copy of 13 December 2026 lists the same annex part in its version from 3 November 2026 with no later version (table of contents passage p-163d5435da6cc55abca26505 or p-bc153c37fcd7fc92ab859d2b). Whether a given installation is classified, and in which class, depends on facts (capacity, depth, material, permanence) that the company or its permit establishes; Flie must not conclude that a company or site is classified.","Personal data: the delegate's name is notified by the operator to the authority; Flie should not send it and should keep only what the company enters for its own purpose.","Research proposition only, not validated, not legal advice and not an executable rule; empty arrays do not establish the absence of conditions, exceptions or deadlines, and it does not establish that a company, site or installation is covered or complies."],"relationships":[{"type":"SPLIT_FROM","target":"lk-0eb3ad8f-ba22-4b86-89d6-a226dabcc395","evidenceIds":["e1","e2"],"note":"Atomic successor for art. 5.60.3, § 1 (supervision and notice of the delegate)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e4","e1","e3"],"note":"Latest start among the parts the record relies on: the classification list (annex 1, rubric 60), which sets the scope, is quoted in its version from 3 November 2026. Art. 5.60.3 stands in the archived Codex Vlaanderen in its version from 1 April 2019, so for the main rule the date is later than strictly necessary. The scope article 5.60.1 has no version date in the Codex, but its own marker says that it was inserted with effect from 29 June 2002. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-abe5b7b1-b80e-47dd-9d58-b845310124d1

- inputSha256: `883ba15c3c2574cdf7f89eb408233cc5bb64a531bc05eab96f5be3206e7bcaa8`
- dependencyDigests: `{}`
- passages: brugel-decision-80-2018-technical-regulations/p-de72d8d348cbeecce61272e8 (context), brugel-decision-80-2018-technical-regulations/p-7bf2b35af0b44cccab120a9c (cited), brugel-decision-80-2018-technical-regulations/p-4c5cbfb2754094a092250ac1 (context), brugel-decision-80-2018-technical-regulations/p-83411fce9b3f65aea7fe6e69 (context), brugel-decision-80-2018-technical-regulations/p-7a95581f99253ed223ead086 (cited), brugel-decision-80-2018-technical-regulations/p-3143b2b453878a0263d8f9b0 (context), brugel-decision-414-2026-gas-technical-regulation/p-6a9fbdee04caf202bd029c85 (context), brugel-decision-414-2026-gas-technical-regulation/p-6acbe183a7517c0dae80a5be (cited), brugel-decision-414-2026-gas-technical-regulation/p-a87914c3f2f3146b8bdbbb94 (context), brugel-decision-414-2026-gas-technical-regulation/p-b5165bf1626b5a28b86e9074 (context), brugel-decision-414-2026-gas-technical-regulation/p-6799efd39a3e14512ac7f7a2 (cited), brugel-decision-414-2026-gas-technical-regulation/p-47bf8afe9b023b928903ea3d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-abe5b7b1-b80e-47dd-9d58-b845310124d1","kind":"prohibition","title":"Brussels gas technical regulation 2018, art. 70, from 1 January 2027 art. 3.24 (Brugel decision 414) with the same substance: installations of one or more network users supplied through separate connections may not be linked to each other unless the distribution system operator gives prior written authorisation or the connection contract expressly provides for it with the arrangements","jurisdiction":"BE-BRU","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brugel-decision-80-2018-technical-regulations","passageId":"p-7bf2b35af0b44cccab120a9c","quote":"Des installations d'un ou plusieurs utilisateurs du réseau de distribution, alimentées par\ndes raccordements distincts, ne peuvent être reliées entre elles, sauf autorisation écrite préalable du\ngestionnaire du réseau de distribution ou convention explicite dans le contrat de raccordement avec\nprécision des modalités."},{"id":"e2","sourceId":"brugel-decision-80-2018-technical-regulations","passageId":"p-7a95581f99253ed223ead086","quote":"La présente décision entre en vigueur le 1er janvier 2019, à l’exception de l’article 267ter du\nrèglement technique électricité, qui entrera en vigueur à une date décidée par BRUGEL."},{"id":"e3","sourceId":"brugel-decision-414-2026-gas-technical-regulation","passageId":"p-6acbe183a7517c0dae80a5be","quote":"Article 2. Que les modifications du règlement technique entrent en vigueur au 1er janvier 2027."},{"id":"e4","sourceId":"brugel-decision-414-2026-gas-technical-regulation","passageId":"p-6799efd39a3e14512ac7f7a2","quote":"Art. 3.24. Des installations d'un ou plusieurs utilisateurs du réseau, alimentées par des\nraccordements distincts, ne peuvent être reliées entre elles, sauf autorisation écrite préalable du\ngestionnaire du réseau de distribution ou convention explicite dans le contrat de raccordement avec\nprécision des modalités."}],"actor":{"text":"Network users (and installers working on their gas installations) whose installations are fed by separate connections.","evidenceIds":["e1"]},"action":{"text":"Must not interconnect those installations.","evidenceIds":["e1"]},"exceptions":[{"text":"Prior written authorisation of the distribution system operator, or an explicit clause in the connection contract specifying the arrangements.","evidenceIds":["e1"]}],"timing":[{"text":"Until 31 December 2026 the rule is art. 70 of the 2018 regulation. From 1 January 2027 it is art. 3.24 of the amended regulation (Brugel decision 414, art. 2); only the numbering and some terms change.","evidenceIds":["e3","e4"]}],"limitations":["Archived Brugel decision no. 80 of 5 December 2018 (French PDF, SHA-256 89ec6a19…), Annex B: technical regulation for the management of the gas distribution network in the Brussels-Capital Region, art. 70. Authority INSTRUCTION: a regulation approved by the regulator Brugel, not a statute; its binding effect on network users rests on the Brussels gas ordinance, which was not read.","Brugel decision 260 of 21 February 2024 approved an amended gas technical regulation in force on 1 April 2024 (Gazette 18 March 2024, archived as brugel-decision-260-2024-gas-technical-regulation-gazette), and decision 136 (2020) amended the 2018 regulations; the regulation text in the archived 2024 Gazette copy is not machine-readable. The amending proposal of 2024 (sibelga-gas-technical-regulation-proposal-2024) does not list art. 70; which articles decision 136 changed was not verified. Brugel decision 414 of 20 October 2026 (archived) approves the amended and renumbered gas regulation and puts the amendments into force on 1 January 2027; its art. 1 names the electricity regulation by a slip, but its title, legal basis (art. 9 of the gas ordinance) and annex concern gas. Its publication in the Official Gazette is not archived.","PDF extraction marked EXTRACTED_WITH_GAPS; page footers such as '119 / 169 05/12/2018' and section headings are interleaved in the extracted text and were left out of the quotations.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-01-01","evidenceIds":["e2"],"note":"Brugel decision 80, which approves the 2018 gas regulation, enters into force on 1 January 2019. Which gas articles Brugel decision 136 of 17 June 2020 changed is not archived, but art. 70 and the text from 1 January 2027 state the same rule. The 2014 regulation may have contained it earlier."},"applicationUntil":{"status":"OPEN_ENDED","note":"The rule continues after 31 December 2026 as art. 3.24 of the regulation as amended by Brugel decision 414. No end date in that text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-aef1fabd-f284-4735-81d5-68bd971e105f

- inputSha256: `c287a13c09971bbf0365e3860f02ee673c5db34ea9f7ae6b1c711cc0e793e557`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-8c69e1ba40654eceb8de26d0 (context), flemish-vlarem-ii-1995/p-f5025b86828b8bc26ada89cd (cited), flemish-vlarem-ii-1995/p-761c97529836f50aeaa36eec (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-8c48c52a0c5710a55f9097e9 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-2632466ea169a8367c4455bb (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-c8cb22323bf10d255800f982 (context), flemish-vlarem-ii-1995/p-f6480546b3323e0e3525f091 (context), flemish-vlarem-ii-1995/p-28136c51a8ff752e516df673 (cited), flemish-vlarem-ii-1995/p-dfc476515043af462dff1c4d (context), flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03/p-9691dbddea79ed479596f1e5 (context), flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03/p-ed608898a619ca194c9ecd1c (cited), flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03/p-ee0280d08b9e5c6b36bd2608 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-aef1fabd-f284-4735-81d5-68bd971e105f","kind":"deadline","title":"Filling of quarries, excavations and other pits, notice of slope repairs (VLAREM II art. 5.60.8, second sentence, version from 4 October 2014): the operator of a rubric 60 filling installation reports every repair of an actual instability of more than 250 m³ that affected a final slope or the plot boundary within 24 hours, by fax, e-mail or letter, to the division responsible for environmental enforcement and the division responsible for natural resources","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f5025b86828b8bc26ada89cd","versionStart":"2014-10-04","quote":"De exploitant meldt elke herstelling van een effectieve instabiliteit die een volume van meer dan 250 m³ heeft en waarbij een definitieve helling of de perceelgrens werd aangetast, binnen 24 uur per fax, e-mail of brief aan de afdeling, bevoegd voor milieuhandhaving, en aan de afdeling, bevoegd voor natuurlijke rijkdommen."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-2632466ea169a8367c4455bb","versionStart":"2014-10-04","quote":"De exploitant meldt elke herstelling van een effectieve instabiliteit die een volume van meer dan 250 m³ heeft en waarbij een definitieve helling of de perceelgrens werd aangetast, binnen 24 uur per fax, e-mail of brief aan de afdeling, bevoegd voor milieuhandhaving, en aan de afdeling, bevoegd voor natuurlijke rijkdommen."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-28136c51a8ff752e516df673","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen, ingedeeld onder rubriek 60 van de indelingslijst."},{"id":"e4","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"Het diepste punt van de onderkant van de put bevindt zich op minimaal 1,5 m beneden het maaiveld."},{"id":"e5","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"60. | 1° | | met een capaciteit van 1000 tot en met 10.000 m³ | | 2"},{"id":"e6","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"60. | 2° | | met een capaciteit van meer dan 10.000 m³ | | 1"},{"id":"e7","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"Hierbij wordt gekeken naar het diepste punt op het moment vóór de eerste opvulling."},{"id":"e8","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"Onder deze rubriek valt niet het gebruik van bodemmaterialen in het kader van functionele ophogingen en aanvullingen die worden uitgevoerd boven het maaiveld met als doel terreinen bouwrijp te maken of een grond- of bouwwerk te realiseren."},{"id":"e9","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"van constructies die zich onder het maaiveld bevinden en die (al dan niet tijdelijk) vrij komen te liggen in het kader van bouw- of sloopwerken (bijvoorbeeld kelders) vallen niet onder deze rubriek."},{"id":"e10","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"Als afvalstoffen worden gebruikt voor de opvulling, geldt rubriek 2."}],"actor":{"text":"The operator of an installation for the full or partial filling of quarries, excavations or other pits (rubric 60, VLAREM II chapter 5.60).","evidenceIds":["e1","e3"]},"action":{"text":"Reports the repair to the division responsible for environmental enforcement and to the division responsible for natural resources, by fax, e-mail or letter.","evidenceIds":["e1","e2"]},"conditions":[{"text":"A repair of an actual instability with a volume of more than 250 m³ in which a final slope or the plot boundary was affected.","evidenceIds":["e1","e2"]},{"text":"The filling is classified under rubric 60 (chapter 5.60 applies to rubric 60 installations): the deepest point of the pit lies at least 1.5 m below ground level (measured before the first filling), and the capacity is 1,000 to 10,000 m³ (class 2) or more than 10,000 m³ (class 1); the rubric lists no class below 1,000 m³.","evidenceIds":["e3","e4","e5","e6","e7"]}],"exceptions":[{"text":"Outside rubric 60 (and so outside chapter 5.60): functional raising and backfilling with soil materials above ground level to make land ready for building or to realise an earthwork or building, and filling exposed below-ground structures (for example cellars) during building or demolition works with soil materials fit for use as soil; filling with waste falls under rubric 2.","evidenceIds":["e8","e9","e10"]}],"timing":[{"text":"Within 24 hours; the passage does not say whether the period runs from the start or the completion of the repair.","evidenceIds":["e1","e2"]}],"quantities":[{"text":"More than 250 m³.","evidenceIds":["e1"]},{"text":"Rubric 60 classes: 1,000 to 10,000 m³ class 2; more than 10,000 m³ class 1; pit at least 1.5 m deep.","evidenceIds":["e4","e5","e6"]}],"limitations":["Split from lk-1847805e-d13d-44cb-bb83-277580d94170 (LR5 improvement 2026-12-16); sibling successor lk-647c24e7-b2bd-44ff-b77d-dc8fc1883d63 (repair as soon as possible). The immediate notice of the instability itself to the mayor and supervisors (art. 5.60.6) is lk-3b414e0a-2d51-428d-9ab5-77291bc8765f.","For Flie: an office reminder after a recorded repair is possible; the notice itself stays with the operator, and Flie must not decide that a slip is below the threshold.","Force: the Codex copy of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) still shows art. 5.60.8 in the version 'vanaf 2014-10-04' (e2); Official Gazette amending decrees were not read. Art. 5.60.1 (scope of chapter 5.60) carries no start date in Codex ('(vanaf )'), so from when the scope wording applies is unknown.","Rubric 60 is cited from the per-rubric source flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03 (Codex article version 1553172, from 3 November 2026). Whether a given filling is classified depends on the pit depth before the first filling, the capacity and the filling material, which the company or its permit establishes; Flie must not conclude that a company or site is classified. The duty is the operator's (exploitant) under the environmental permit; who that is on a given site was not checked.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-1847805e-d13d-44cb-bb83-277580d94170","evidenceIds":["e1"],"note":"Successor for the second sentence of art. 5.60.8 (24-hour notice of repairs above 250 m³) of the compound original, from the same archived passage."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e4","e1","e3"],"note":"Latest start among the parts the record relies on: the classification list (annex 1, rubric 60), which sets the scope, is quoted in its version from 3 November 2026. Art. 5.60.8 stands in the archived Codex Vlaanderen in its version from 4 October 2014, so for the main rule the date is later than strictly necessary. The scope article 5.60.1 has no version date in the Codex, but its own marker says that it was inserted with effect from 29 June 2002. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-fd0632b1-1b3b-4308-99ec-7aa4649a1b00

- inputSha256: `f89c9e54c1fd1a256eb333cfc59e667ac275392ba2f6194f486b058a3f19f715`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-828d7ad8ea2c749d7bd6f9c3 (context), flemish-vlarem-ii-1995/p-e4e8467aea254ac8e24cf2f6 (cited), flemish-vlarem-ii-1995/p-f4ac3bfd3860f038edeae7ea (context), flemish-vlarem-ii-1995/p-f6480546b3323e0e3525f091 (context), flemish-vlarem-ii-1995/p-28136c51a8ff752e516df673 (cited), flemish-vlarem-ii-1995/p-dfc476515043af462dff1c4d (context), flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03/p-9691dbddea79ed479596f1e5 (context), flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03/p-ed608898a619ca194c9ecd1c (cited), flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03/p-ee0280d08b9e5c6b36bd2608 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fd0632b1-1b3b-4308-99ec-7aa4649a1b00","kind":"obligation","title":"VLAREM II art. 5.60.5, first paragraph (version from 23 February 2017), rubric 60 pit fillings in the dry (above or below the groundwater level): unless the environmental permit provides otherwise, the operator sets the foot of the slopes on undisturbed or sufficiently stable ground, fills so that no water can stagnate on the final slopes, compacts the final slopes and fill enough to ensure stability, and sows or plants the final slopes within three months after they are made","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e4e8467aea254ac8e24cf2f6","versionStart":"2017-02-23","quote":"Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, zijn voor de exploitant bij een opvulling in den droge, al dan niet onder het grondwaterpeil, de volgende voorwaarden van toepassing:"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e4e8467aea254ac8e24cf2f6","versionStart":"2017-02-23","quote":"1° de voet van de hellingen wordt aangezet op ongeroerde of voldoende stabiele gronden;"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e4e8467aea254ac8e24cf2f6","versionStart":"2017-02-23","quote":"2° de opvulling wordt zo uitgevoerd dat er geen stagnerend water kan voorkomen op de definitieve hellingen;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e4e8467aea254ac8e24cf2f6","versionStart":"2017-02-23","quote":"3° de definitieve hellingen en opvulling worden voldoende verdicht zodat de stabiliteit ervan verzekerd is;"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e4e8467aea254ac8e24cf2f6","versionStart":"2017-02-23","quote":"4° de definitieve hellingen worden binnen drie maanden na de realisatie ervan ingezaaid of aangeplant."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-28136c51a8ff752e516df673","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen, ingedeeld onder rubriek 60 van de indelingslijst."},{"id":"e7","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"Het diepste punt van de onderkant van de put bevindt zich op minimaal 1,5 m beneden het maaiveld. Hierbij wordt gekeken naar het diepste punt op het moment vóór de eerste opvulling."},{"id":"e8","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"60. | 1° | | met een capaciteit van 1000 tot en met 10.000 m³ | | 2"},{"id":"e9","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"60. | 2° | | met een capaciteit van meer dan 10.000 m³ | | 1"},{"id":"e10","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"Opmerking: Als afvalstoffen worden gebruikt voor de opvulling, geldt rubriek 2."},{"id":"e11","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"Onder deze rubriek valt niet het gebruik van bodemmaterialen in het kader van functionele ophogingen en aanvullingen die worden uitgevoerd boven het maaiveld met als doel terreinen bouwrijp te maken of een grond- of bouwwerk te realiseren."},{"id":"e12","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"Het volledig of gedeeltelijk opvullen met bodemmaterialen die voldoen aan de voorwaarden voor het gebruik als bodem, vermeld in het Bodemdecreet van 27 oktober 2006 en het VLAREBO-besluit van 14 december 2007, van constructies die zich onder het maaiveld bevinden en die (al dan niet tijdelijk) vrij komen te liggen in het kader van bouw- of sloopwerken (bijvoorbeeld kelders) vallen niet onder deze rubriek."},{"id":"e13","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"volledig of gedeeltelijk opvullen van groeven, graverijen en andere putten Voor de toepassing van deze rubriek wordt met put bedoeld: een diepte die in de grond gemaakt is (met inbegrip van waterplassen en vijvers), al dan niet waterhoudend."}],"actor":{"text":"The operator of an installation classified under rubric 60 that fills a quarry, excavation or other pit in the dry, whether or not below the groundwater level.","evidenceIds":["e1","e6"]},"action":{"text":"Sets the foot of the slopes on undisturbed or sufficiently stable ground; fills so that no stagnant water can occur on the final slopes; compacts the final slopes and the fill sufficiently to ensure their stability; sows or plants the final slopes within three months after they are made.","evidenceIds":["e2","e3","e4","e5"]},"conditions":[{"text":"The filling is done in the dry (in den droge), whether or not below the groundwater level.","evidenceIds":["e1"]},{"text":"Scope: chapter 5.60 of VLAREM II applies only to installations classified under rubric 60 of the classification list (art. 5.60.1).","evidenceIds":["e6"]},{"text":"Rubric 60 (version from 3 November 2026) covers the whole or partial filling of quarries, excavations and other pits, a pit being a hollow made in the ground (including water bodies and ponds, with or without water) whose deepest point, measured before the first filling, lies at least 1.5 m below ground level; capacity 1,000 to 10,000 m³ is class 2 and more than 10,000 m³ class 1. The rubric lists no class below 1,000 m³.","evidenceIds":["e13","e7","e8","e9"]}],"exceptions":[{"text":"The environmental permit for the operation of the classified installation provides otherwise.","evidenceIds":["e1"]},{"text":"Not rubric 60 (and so not chapter 5.60): filling with waste, which falls under rubric 2.","evidenceIds":["e10"]},{"text":"Not rubric 60: the use of soil materials for functional raising and backfilling above ground level to make land ready for building or to build an earthwork or building.","evidenceIds":["e11"]},{"text":"Not rubric 60: filling, with soil materials that meet the Soil Decree and VLAREBO conditions for use as soil, of below-ground structures (for example cellars) exposed, temporarily or not, during building or demolition works. Backfilling such a structure during building or demolition works with soil fit for use is therefore not a rubric 60 filling.","evidenceIds":["e12"]}],"timing":[{"text":"Final slopes are sown or planted within three months after they are made.","evidenceIds":["e5"]}],"limitations":["LR5 improvement 2026-12-16: split from the compound record lk-e7fcf27f-a4bb-49b1-8081-b2f591bc40cd after the blind Opus initial reviews of package lp-532444defb52af1c39d4d0dc (sessions run-lr5-opus-w19-5324-a and run-lr5-opus-w19-5324-b); this successor holds only the dry-filling conditions of the first paragraph; pond filling by spraying and by dry earth moving (second paragraph, 1° and 2°) is held in lk-f19501a5-8b3c-4da5-bab6-cf4581c2a784 and lk-960572a7-e0b1-42a0-b4cc-1c0d4729818f. The rubric 60 scope is cited from the per-rubric source instead of the mislabelled plain-text passage.","Force (checked 2026-12-16): the Codex Vlaanderen copies of VLAREM II of 10 and 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-10 and -2026-12-13; art. 5.60.5: passages p-416237a464471d35d8601260 and p-4f6bc0869ad801850d8e5d89; art. 5.60.1: passages p-6ff7f8fd95e7e24cd0dc8e2b and p-a9623a5508c473317d0b3977) list art. 5.60.5 and art. 5.60.1 in the version from 23 February 2017 (art. 5.60.1: undated version) with no end date and no later or future version, and their article text is identical to the quoted copy. The authentic Belgian Official Gazette text and the amending decrees were not read.","Art. 5.60.1 (scope): the archived copies show no start date for its version ('(vanaf )'); its bracketed note says it was inserted by the decree of 31 May 2002, art. 4, in force 29 June 2002, and the chapter heading was replaced by the decree of 16 May 2014, art. 415, in force 4 October 2014 (table of contents passage p-1b493723d3a4f33914d905eb). A search of the 13 December 2026 Codex copy for references to chapter 5.60 found no transitional rule for existing installations.","The classification-list rows are quoted from the per-rubric Codex source flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03 (Codex article version 1553172, from 3 November 2026, no end date), whose rows keep their columns; the Codex copy of 13 December 2026 lists the same annex part in its version from 3 November 2026 with no later version (table of contents passage p-163d5435da6cc55abca26505 or p-bc153c37fcd7fc92ab859d2b). Whether a given installation is classified, and in which class, depends on facts (capacity, depth, material, permanence) that the company or its permit establishes; Flie must not conclude that a company or site is classified.","Not defined in the article: 'sufficiently stable' and 'sufficiently compacted'; no method is prescribed.","Research proposition only, not validated, not legal advice and not an executable rule; empty arrays do not establish the absence of conditions, exceptions or deadlines, and it does not establish that a company, site or installation is covered or complies."],"relationships":[{"type":"SPLIT_FROM","target":"lk-e7fcf27f-a4bb-49b1-8081-b2f591bc40cd","evidenceIds":["e1","e5"],"note":"Atomic successor for the dry-filling conditions of art. 5.60.5, first paragraph."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e7","e8","e9","e10","e11","e12","e13"],"note":"Start of the archived Codex Vlaanderen version of the classification list (VLAREM II annex 1, rubrics 57 to 63), the latest version start among the quoted passages. An earlier version of the list may have contained the same words before this date. VLAREM II art. 5.60.5 itself is quoted from its version from 23 February 2017, so the filling rules applied earlier with an earlier rubric 60."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### brugel-decision-80-2018-technical-regulations p-9978989c2abee6854408fbf5 (context by lk-2675fa18-245b-4520-90b1-38834b50905e)

```text
Art. 6. Le gestionnaire du réseau de distribution respecte les exigences techniques minimales en
matière :
- de raccordement au réseau de distribution et d’interconnexion
- d’établissement des infrastructures du réseau et des canalisations de distribution.
Le gestionnaire du réseau de distribution respecte les règles opérationnelles relatives :
- à la gestion technique des prélèvements,
- aux actions qu’il doit entreprendre en vue de remédier aux problèmes pouvant compromettre
la sécurité et la continuité d’approvisionnement.
```

### brugel-decision-80-2018-technical-regulations p-ea937608c5fa1a21b777eaef (cited by lk-2675fa18-245b-4520-90b1-38834b50905e)

```text
Art. 7. En cas d’interruption non planifiée de l’alimentation du réseau de distribution ou du
raccordement, les services du gestionnaire du réseau de distribution doivent être sur les lieux de la
coupure avec les moyens appropriés dans les deux heures qui suivent l'appel de l'utilisateur du réseau
de distribution pour commencer les travaux de réparation qui conduisent au rétablissement de
l’alimentation. Les travaux de réparation sont poursuivis avec diligence jusqu'à la restauration du flux
de gaz.
Le gestionnaire du réseau de distribution maintient une permanence 24h/24, chargée de recevoir et de
traiter efficacement les appels d'urgence. En particulier, dès que le gestionnaire du réseau de
distribution est averti d'une situation de risque, de perception d'odeur de gaz et de fuite détectée, il se
rend sur les lieux le plus rapidement possible afin de prendre toutes les mesures nécessaires à la
préservation ou au rétablissement de la sécurité des personnes et des biens. II collabore, pour ce faire,
avec les autres services d'urgence concernés.
```

### brugel-decision-80-2018-technical-regulations p-9dfdfb3bd42abdff58d33953 (context by lk-2675fa18-245b-4520-90b1-38834b50905e)

```text
Art. 8. §1er. Le gestionnaire du réseau de distribution envoie chaque année, avant le 15 mai, un
rapport de qualité à Brugel.
Le gestionnaire du réseau de distribution y décrit la qualité de ses prestations durant l'année calendrier
écoulée.
```

### brugel-decision-80-2018-technical-regulations p-83411fce9b3f65aea7fe6e69 (context by lk-2675fa18-245b-4520-90b1-38834b50905e, lk-57124d01-35b5-4919-ace4-8ce71e59cd3c, lk-8e51606a-7bf3-44d1-8367-6ea503857a44, lk-90b6afd6-7cca-4f8a-8ef5-684683615706, lk-abe5b7b1-b80e-47dd-9d58-b845310124d1)

```text
Avis 257 du 8 février 2018 relatif aux propositions de règlements techniques électricité et gaz,
https://www.brugel.brussels/publication/document/avis/2018/fr/AVIS-257-ReglTechniques-2017.pdf
2
AVIS COMPLÉMENTAIRE 257bis du 29 mars 2018 relatif aux propositions de règlements techniques électricité
et gaz présentées par le gestionnaire de réseaux de distribution d’électricité et de gaz, SIBELG,
https://www.brugel.brussels/publication/document/avis/2018/fr/AVIS-257bis-COMPLEMENTAIRE-
REGLTECHNIQUE-2017.pdf
4 / 169 05/12/2018
entrée en vigueur. Ainsi, le processus de révision ayant atteint sa phase finale, une décision
d’approbation ou de refus doit être prise par BRUGEL.
3 Analyse
Dans son avis complémentaire 257bis , BRUGEL a proposé au Gouvernement d’approuver la
proposition de RT de Sibelga. Néanmoins, Brugel a insisté sur le caractère transitoire et non
acquis des modifications proposées, dès lors que plusieurs sujets, tels que la flexibilité, les
véhicules électriques, le stockage, n’ont pas encore atteint de maturité suffisante.
Comme déjà souligné dans plusieurs avis, BRUGEL constate que les RTs actuels nécessitent
une révision structurelle compte tenu l’évolution du marché et l’entrée en vigueur d’un
nouveau cadre européen et fédéral. Dès lors, un travail de révision profonde sera mené dans
les prochains mois.
4 Conclusion
```

### brugel-decision-80-2018-technical-regulations p-7a95581f99253ed223ead086 (cited by lk-2675fa18-245b-4520-90b1-38834b50905e, lk-57124d01-35b5-4919-ace4-8ce71e59cd3c, lk-8e51606a-7bf3-44d1-8367-6ea503857a44, lk-90b6afd6-7cca-4f8a-8ef5-684683615706, lk-abe5b7b1-b80e-47dd-9d58-b845310124d1)

```text
Au regard des éléments qui précèdent et à la lumière des avis précités, BRUGEL approuve la
proposition du gestionnaire du réseau de distribution, SIBELGA, de modification de l’arrêté du
Gouvernement de la Région de Bruxelles-Capitale du 23 mai 2014 arrêtant le règlement
technique pour la gestion du réseau de distribution d’électricité en Région de Bruxelles-
Capitale et l’accès à celui-ci et de l’arrêté du Gouvernement de la Région de Bruxelles-Capitale
du 23 mai 2014 arrêtant le règlement technique pour la gestion du réseau de distribution de
gaz en Région de Bruxelles-Capitale et l’accès à celui-ci, introduite le 21 novembre 2017.
Dans le respect de la hiérarchie des normes et donc de la supériorité de l’ordonnance du 23
juillet 2018 entrée en vigueur le 30 septembre 2018, la présente décision remplace, dès lors :
– l’arrêté du 23 mai 2014 du Gouvernement de la Région de Bruxelles- Capitale arrêtant
le règlement technique pour la gestion du réseau de distribution d’électricité en Région
de Bruxelles-Capitale et l’accès à celui-ci ;
– l’arrêté du 23 mai 2014 du Gouvernement de la Région de Bruxelles- Capitale arrêtant
le règlement technique pour la gestion du réseau de distribution de gaz en Région de
Bruxelles-Capitale et l’accès à celui-ci .
La présente décision entre en vigueur le 1er janvier 2019, à l’exception de l’article 267ter du
règlement technique électricité, qui entrera en vigueur à une date décidée par BRUGEL.
* *
*
5 / 169 05/12/2018
```

### brugel-decision-80-2018-technical-regulations p-3143b2b453878a0263d8f9b0 (context by lk-2675fa18-245b-4520-90b1-38834b50905e, lk-57124d01-35b5-4919-ace4-8ce71e59cd3c, lk-8e51606a-7bf3-44d1-8367-6ea503857a44, lk-90b6afd6-7cca-4f8a-8ef5-684683615706, lk-abe5b7b1-b80e-47dd-9d58-b845310124d1)

```text
ANNEXE A : Règlement technique pour la gestion du
réseau de distribution d’électricité en Région de Bruxelles-
Capitale et l’accès à celui-ci
Titre I. Dispositions générales
Chapitre 1. Principes généraux
Section 1. 1. Champ d’application et définition
```

### brugel-decision-414-2026-gas-technical-regulation p-6a9fbdee04caf202bd029c85 (context by lk-2675fa18-245b-4520-90b1-38834b50905e, lk-57124d01-35b5-4919-ace4-8ce71e59cd3c, lk-8e51606a-7bf3-44d1-8367-6ea503857a44, lk-90b6afd6-7cca-4f8a-8ef5-684683615706, lk-abe5b7b1-b80e-47dd-9d58-b845310124d1)

```text
Article 1er. D’approuver la proposition de SIBELGA de modification du règlement technique pour la
gestion de réseau de distribution d’électricité et l'accès à celui-ci.
```

### brugel-decision-414-2026-gas-technical-regulation p-6acbe183a7517c0dae80a5be (cited by lk-2675fa18-245b-4520-90b1-38834b50905e, lk-57124d01-35b5-4919-ace4-8ce71e59cd3c, lk-8e51606a-7bf3-44d1-8367-6ea503857a44, lk-90b6afd6-7cca-4f8a-8ef5-684683615706, lk-abe5b7b1-b80e-47dd-9d58-b845310124d1)

```text
Article 2. Que les modifications du règlement technique entrent en vigueur au 1er janvier 2027.
```

### brugel-decision-414-2026-gas-technical-regulation p-a87914c3f2f3146b8bdbbb94 (context by lk-2675fa18-245b-4520-90b1-38834b50905e, lk-57124d01-35b5-4919-ace4-8ce71e59cd3c, lk-8e51606a-7bf3-44d1-8367-6ea503857a44, lk-90b6afd6-7cca-4f8a-8ef5-684683615706, lk-abe5b7b1-b80e-47dd-9d58-b845310124d1)

```text
Article 3. De publier la version approuvée du règlement technique sur son site ainsi qu’au Moniteur
belge.
* *
*
4/4
Règlement technique pour la gestion du réseau de
distribution de gaz en Région de Bruxelles-
Capitale et l'accès à celui-ci
Table des matières
Titre I : Dispositions générales ................................................................................................................ 5
Chapitre 1. Principes généraux .................................................................................................... 5
Section 1. 1. Champ d’application et définitions ...................................................................... 5
Section 1. 2. Tâches et obligations du gestionnaire du réseau de distribution ...................... 10
Chapitre 2. Gaz consommé non facturé par un détenteur d’accès........................................... 12
Section 2.1. Gaz non mesuré .................................................................................................. 12
Section 2.2. Consommation hors contrat............................................................................... 16
Section 2.3. Consommation non mesurée sans base contractuelle ...................................... 18
Chapitre 3. Echange d’informations et confidentialité ............................................................. 19
Section 3. 1. Echange d’informations ...................................................................................... 19
Section 3. 2. Confidentialité .................................................................................................... 31
```

### brugel-decision-414-2026-gas-technical-regulation p-e97f3aa7b32e0fe71dd0b880 (context by lk-2675fa18-245b-4520-90b1-38834b50905e)

```text
Art. 1.7. Le gestionnaire du réseau de distribution respecte les exigences techniques minimales
en matière :
- de raccordement au réseau de distribution et d’interconnexion
- d’établissement des infrastructures du réseau et des canalisations de distribution.
Le gestionnaire du réseau de distribution respecte les règles opérationnelles relatives :
- à la gestion technique des prélèvements et le cas échéant, des injections,
- aux actions qu’il doit entreprendre en vue de remédier aux problèmes pouvant compromettre
la sécurité et la continuité d’approvisionnement.
```

### brugel-decision-414-2026-gas-technical-regulation p-5df4be33d619f87cc615dda6 (cited by lk-2675fa18-245b-4520-90b1-38834b50905e)

```text
Art. 1.8. En cas d’interruption non planifiée de l’alimentation du réseau de distribution ou du
raccordement, les services du gestionnaire du réseau de distribution doivent être sur les lieux de la
coupure avec les moyens appropriés dans les deux heures qui suivent l'appel de l'utilisateur du réseau
pour commencer les travaux de réparation qui conduisent au rétablissement de l’alimentation. Les
travaux de réparation sont poursuivis avec diligence jusqu'à la restauration du flux de gaz.
Le gestionnaire du réseau de distribution maintient une permanence 24h/24, chargée de recevoir et
de traiter efficacement les appels d'urgence. En particulier, dès que le gestionnaire du réseau de
distribution est averti d'une situation de risque, de perception d'odeur de gaz et de fuite détectée, il
se rend sur les lieux le plus rapidement possible afin de prendre toutes les mesures nécessaires à la
préservation ou au rétablissement de la sécurité des personnes et des biens. II collabore, pour ce faire,
avec les autres services d'urgence concernés.
```

### brugel-decision-414-2026-gas-technical-regulation p-8157a5834602165b84d1a086 (context by lk-2675fa18-245b-4520-90b1-38834b50905e)

```text
Art. 1.9. §1er. Le gestionnaire du réseau de distribution envoie, conformément aux délais repris
dans l’article 10, §4 de l’ordonnance, un rapport de qualité à BRUGEL.
Le gestionnaire du réseau de distribution y décrit la qualité de ses prestations durant l'année calendrier
écoulée.
```

### brugel-decision-80-2018-technical-regulations p-e98c0163195fdbcba07082a6 (context by lk-57124d01-35b5-4919-ace4-8ce71e59cd3c)

```text
Art. 64. Dans l’examen de la demande de raccordement et dans l'établissement de la
proposition de raccordement, le gestionnaire du réseau de distribution veille à l'intérêt technique et
économique du demandeur, sans préjudice de l'intérêt des autres utilisateurs du réseau de distribution.
Pour les raccordements "non standard", lorsque le gestionnaire du réseau de distribution constate,
lors d'un premier examen, qu'il est préférable d'effectuer le raccordement au réseau de transport, il se
concerte avec le gestionnaire du réseau de transport et, le cas échéant, lui transmet sans délai
l'entièreté du dossier, en informe le demandeur et lui restitue les doits éventuellement perçus. Dans
cette hypothèse, le raccordement est effectué conformément aux conditions générales applicables
pour le réseau de transport.
Dans tous les cas, le demandeur n'introduit qu'une seule demande auprès du gestionnaire de réseau
de distribution, à charge pour ce dernier de prendre les contacts nécessaires avec les autres
gestionnaires de réseau pour garantir la qualité du raccordement et les adaptations nécessaires.
Section 1. 3. Prescriptions techniques applicables à tout raccordement et aux installations de
l'utilisateur du réseau de distribution
```

### brugel-decision-80-2018-technical-regulations p-1b4ee9cd204f33ea49e46b94 (cited by lk-57124d01-35b5-4919-ace4-8ce71e59cd3c)

```text
Art. 65. Tout raccordement, ainsi que toute installation de l'utilisateur du réseau de
distribution, doit répondre aux dispositions légales et réglementaires, notamment celles définies dans
le RGPT et le " Codex pour le bien-être au travail " ainsi qu'aux normes NBN applicables aux
installations de gaz naturel.
```

### brugel-decision-80-2018-technical-regulations p-ffeb0dbab0d0e0ebd6a1e758 (cited by lk-57124d01-35b5-4919-ace4-8ce71e59cd3c)

```text
Art. 66. Les installations de l'utilisateur du réseau de distribution, les appareils d'utilisation au
gaz naturel, ainsi que le placement et le raccordement de ces appareils, sont soumis aux normes
nationales et internationales, légales et réglementaires en vigueur au moment du placement ou du
raccordement, et notamment les normes NBN D 51-003 " installations alimentées en gaz combustible
plus léger que l'air distribué par canalisation " et NBN D 51-004 " installations alimentées en gaz
116 / 169 05/12/2018
combustible plus léger que l'air distribué par canalisation - Installation particulière ", publiées par
l'Institut belge de Normalisation, comptées par les conditions techniques particulières du gestionnaire
du réseau de distribution. Ces normes comprennent également les exigences en matière de ventilation
et d'évacuation des produits de combustion, telles que celles reprises dans la norme NBN D 51-001,
et respectivement dans les normes NBN B 61-001 ou NBN B 61-002.
```

### brugel-decision-80-2018-technical-regulations p-bc4404874dcf459d59b535dd (cited by lk-57124d01-35b5-4919-ace4-8ce71e59cd3c)

```text
§2. Avant la mise en service d'un point d'accès, l'utilisateur du réseau de distribution fournit au
gestionnaire du réseau de distribution la preuve que ses installations répondent aux obligations légales
ou réglementaires applicables.
Cette preuve doit être apportée par un rapport d'un installateur habilité ou d'un organisme de contrôle
agréé.
```

### brugel-decision-80-2018-technical-regulations p-f89ca107fab35ddba7f7a690 (context by lk-57124d01-35b5-4919-ace4-8ce71e59cd3c, lk-90b6afd6-7cca-4f8a-8ef5-684683615706)

```text
§ 3. Lors de la mise en service d'un point d'accès, le gestionnaire du réseau de distribution s'assure,
selon les procédures en vigueur, que l'installation de l'utilisateur du réseau de distribution est étanche
à la pression de distribution.
```

### brugel-decision-80-2018-technical-regulations p-e83d7af180d2ea28ffea27a5 (context by lk-57124d01-35b5-4919-ace4-8ce71e59cd3c)

```text
23°) Contrat de transport : contrat pour le transport de gaz sur le réseau de transport conclu entre
un utilisateur du réseau de transport et le gestionnaire du réseau de transport ;
24°) Coupure planifiée : interruption de l’alimentation planifiée par le gestionnaire du réseau de
distribution ;
25°) Détenteur d’accès : fournisseur de biométhane ayant conclu un contrat d'accès avec le
gestionnaire du réseau de distribution ;
26°) Donnée de comptage : toute donnée permettant de mesurer la consommation et/ou l’injection
de gaz sur une période donnée, notamment les index relevés sur le compteur et les caractéristiques
physiques du compteur (Master Data) ;
27°) Equipement de comptage : ensemble d'appareils installé chez le client final par le gestionnaire
du réseau de distribution destiné à mesurer le flux de gaz en un point de mesure déterminé,
comprenant notamment les compteurs, les appareils de mesure, les équipements de
télécommunication et les appareils de conversion de volume ;
28°) Erreur significative : erreur dans une donnée de mesure supérieure à la précision totale de
l’ensemble des équipements de mesure déterminant cette donnée de mesure et qui est susceptible
d’influencer négativement le processus industriel ou la facturation lié(e) à cette donnée de mesure ;
29°) Fournisseur : toute personne physique ou morale vendant du gaz ;
97 / 169 05/12/2018
30°) Gestionnaire du réseau de distribution : personne morale, désignée conformément à l’article
4 de l’Ordonnance ;
```

### brugel-decision-80-2018-technical-regulations p-778c791d4d126a4f8f1c2787 (cited by lk-57124d01-35b5-4919-ace4-8ce71e59cd3c)

```text
31°) Gestionnaire du réseau de transport : personne morale, désignée conformément à la loi du 12
avril 1965 ;
32°) Gouvernement : Gouvernement de la Région de Bruxelles-Capitale ;
33°) Installateur habilité : l'installateur qui est habilité conformément au règlement établi par le
Conseil de l'habilitation, compose de représentants de Synergrid, des organisations professionnelles
représentant les installateurs d'équipements utilisant le gaz naturel et des ministres ou secrétaires
d'Etat fédéraux ayant l'Energie et la Protection de la consommation dans leurs compétences ;
34°) Installation de l’utilisateur du réseau de distribution : toute canalisation, tout accessoire et
toute appareil pour les applications du gaz naturel raccordés en aval du point de prélèvement de
l’utilisateur du réseau de distribution ;
35°) Installation qui fait fonctionnellement partie du réseau de distribution : installation sur laquelle
un utilisateur du réseau de distribution possède un droit de propriété ou de jouissance, mais dont la
fonction est celle d’une installation du réseau de distribution, cette installation étant identifiée dans le
contrat de raccordement ;
36°) Jour D : jour calendrier ;
37°) Jour D-1 : jour calendrier précédant le jour D ;
38°) Jour ouvrable : jour de la semaine, à l’exception du samedi, du dimanche et des jours fériés
légaux ;
39°) Journée gazière : période de 24 heures qui commence à 6h00 le jour calendrier correspondant
et se termine à 6h00 le jour calendrier suivant ;
```

### brugel-decision-80-2018-technical-regulations p-f5aa9faef98bccd34f70c626 (context by lk-57124d01-35b5-4919-ace4-8ce71e59cd3c)

```text
40°) Loi du 12 avril 1965 : loi du 12 avril 1965 relative au transport de produits gazeux et autres
par canalisations ;
41°) Loi du 24 décembre 1970 : loi du 24 décembre 1970 relative aux mesures de sécurité lors de
la construction et de l’exploitation d’installation pour la distribution de gaz naturel au moyen de
canalisations ;
42°) m3 (n) : quantité de gaz naturel sec qui, a une température de 0 °C et sous une pression
absolue de 1,01325bar, occupe un volume d'un mètre cube ;
43°) Mesure : enregistrement à un instant donné d'une valeur physique par un équipement de
mesure ;
44°) MIG (Message Implementation Guide) : manuel décrivant les règles, les procédures et le
protocole de communication suivis pour l'échange, entre le gestionnaire du réseau de distribution et
les fournisseurs, des informations techniques et commerciales relatives aux points d'accès ;
45°) Mise en service d’un point d’accès : mise sous pression, par le gestionnaire du réseau de
distribution, des installations de l’utilisateur du réseau de distribution ;
46°) Mise hors service d’un point d’accès : coupure, par le gestionnaire du réseau de distribution,
de l’alimentation en gaz des installations de l’utilisateur du réseau de distribution ;
47°) Ordonnance : ordonnance du 1er avril 2004 relative à l'organisation du marché du gaz en
Région de Bruxelles-Capitale ;
48°) Organisme de contrôle agréé : organisme de contrôle reconnu conformément à l'article 8 de
l'arrêté royal du 11 mars 1966 déterminant les mesures de sécurité à prendre lors de l'établissement
```

### brugel-decision-414-2026-gas-technical-regulation p-fce3f3215428000e04372440 (context by lk-57124d01-35b5-4919-ace4-8ce71e59cd3c)

```text
§3. Le gestionnaire du réseau de distribution et le propriétaire du bien immeuble/ du site constituent
un droit réel d’usage qui reprend, entre autres, les modalités de prise en charge des coûts liés aux
modifications visées au paragraphe 2.
50
Section 1. 4. Règles applicables à tout raccordement et aux installations de l'utilisateur du
réseau
```

### brugel-decision-414-2026-gas-technical-regulation p-f0e214cfe05a52db9226ac60 (cited by lk-57124d01-35b5-4919-ace4-8ce71e59cd3c)

```text
Art. 3.19. Tout raccordement, ainsi que toute installation de l'utilisateur du réseau, doivent
répondre aux dispositions légales et réglementaires, notamment celles définies dans le RGPT et le "
Codex pour le bien-être au travail " ainsi qu'aux normes NBN applicables aux installations de gaz
naturel.
```

### brugel-decision-414-2026-gas-technical-regulation p-f4498d7dbfce2de37f2d46d7 (cited by lk-57124d01-35b5-4919-ace4-8ce71e59cd3c)

```text
Art. 3.20. Les installations de l'utilisateur du réseau, les appareils d'utilisation au gaz naturel,
ainsi que le placement et le raccordement de ces appareils, sont soumis aux normes nationales et
internationales, légales et réglementaires en vigueur au moment du placement ou du raccordement,
et notamment les normes NBN D 51-003 « installations alimentées en gaz combustible plus léger que
l'air distribué par canalisation » et NBN D 51-004 « installations alimentées en gaz combustible plus
léger que l'air distribué par canalisation - Installation particulière », publiées par le Bureau de
Normalisation, comptées par les conditions techniques particulières du gestionnaire du réseau de
distribution. Ces normes comprennent également les exigences en matière de ventilation et
d'évacuation des produits de combustion, telles que celles reprises dans la norme NBN D 51-001, et
respectivement dans les normes NBN B 61-001 ou NBN B 61-002.
```

### brugel-decision-414-2026-gas-technical-regulation p-9d4881e2e1f129223824745f (cited by lk-57124d01-35b5-4919-ace4-8ce71e59cd3c)

```text
§2. Avant la mise en service d'un point d'accès, l'utilisateur du réseau fournit au gestionnaire du réseau
de distribution la preuve que ses installations répondent aux obligations légales ou réglementaires
applicables.
Cette preuve doit être apportée par un rapport d'un installateur habilité ou d'un organisme de contrôle
agréé.
```

### brugel-decision-414-2026-gas-technical-regulation p-c243553d4e83bef0043e86d7 (context by lk-57124d01-35b5-4919-ace4-8ce71e59cd3c, lk-90b6afd6-7cca-4f8a-8ef5-684683615706)

```text
§3. Lors de la mise en service d'un point d'accès, le gestionnaire du réseau de distribution s'assure,
selon les procédures en vigueur, que l'installation de l'utilisateur du réseau est étanche à la pression
de distribution.
```

### brugel-decision-414-2026-gas-technical-regulation p-9dd242c622cfa265d8f16fab (context by lk-57124d01-35b5-4919-ace4-8ce71e59cd3c)

```text
le propriétaire d’un immeuble/d’un site, conforme au Titre III et précisant les droits,
obligations et responsabilités réciproques ainsi que les caractéristiques techniques et les
conventions particulières relatifs au raccordement dédicacé à l’immeuble/au site concerné ;
24°) Contrat de transport : contrat pour le transport de gaz sur le réseau de transport conclu entre
un utilisateur du réseau de transport et le gestionnaire du réseau de transport ;
25°) Coupure planifiée : interruption de l’alimentation planifiée par le gestionnaire du réseau de
distribution pour effectuer des travaux ou des manœuvres sur le réseau de distribution ;
26°) Courbe de charge : ensemble de valeurs moyennes horodatées du gaz injecté ou prélevé, sur
des périodes élémentaires ;
6
27°) Convention de collaboration : convention conclue entre le gestionnaire du réseau de
distribution et le gestionnaire du réseau de transport ;
28°) Détenteur d’accès : fournisseur ayant conclu un contrat d'accès avec le gestionnaire du
réseau de distribution ;
29°) Equipement de comptage : ensemble d'appareils installé chez un client final par le
gestionnaire du réseau de distribution en vue de mesurer le flux de gaz en un point de mesure
déterminé, comprenant notamment les compteurs, les appareils de mesure, les
équipements de télécommunication et les appareils de conversion de volume ;
30°) Erreur significative : erreur dans une donnée de mesure supérieure à la précision totale de
l’ensemble des équipements de mesure déterminant cette donnée de mesure et qui est
```

### brugel-decision-414-2026-gas-technical-regulation p-898987424591c7b0b576d7a3 (cited by lk-57124d01-35b5-4919-ace4-8ce71e59cd3c)

```text
susceptible d’influencer négativement le processus industriel ou la facturation lié(e) à cette
donnée de mesure ;
31°) Fermeture du compteur : coupure, au niveau de l’équipement de comptage ou, à défaut
d’accès à l’équipement de comptage, en voirie, par le gestionnaire du réseau de distribution,
de l’alimentation en gaz des installations de l’utilisateur du réseau ;
32°) Gestionnaire du réseau de distribution : personne morale, désignée conformément à l’article
4 de l’Ordonnance ;
33°) Gestionnaire du réseau de transport : personne morale, désignée conformément à la loi du
12 avril 1965 ;
34°) Injection : flux de gaz d’une installation de l’utilisateur du réseau vers le réseau de
distribution ;
35°) Installateur habilité : l'installateur qui est habilité conformément au règlement établi par le
Conseil de l'habilitation, composé de représentants de Synergrid, des organisations
professionnelles représentant les installateurs d'équipements utilisant le gaz naturel et des
ministres ou secrétaires d'Etat fédéraux ayant l'Energie et la Protection de la consommation
dans leurs compétences ;
36°) Installation de l’utilisateur du réseau : toute canalisation, tout accessoire et tout appareil
pour les applications du gaz naturel raccordés en aval du point de prélèvement de l’utilisateur
du réseau ;
37°) Installation qui fait fonctionnellement partie du réseau de distribution : installation sur
```

### brugel-decision-414-2026-gas-technical-regulation p-11fea4c3c713d35be8df5617 (context by lk-57124d01-35b5-4919-ace4-8ce71e59cd3c)

```text
laquelle un utilisateur du réseau possède un droit de propriété ou de jouissance, mais dont
la fonction est celle d’une installation du réseau de distribution, cette installation étant
identifiée dans le contrat de raccordement ;
38°) Jour D : jour calendrier ;
39°) Jour D-1 : jour calendrier précédant le jour D ;
40°) Jour ouvrable : jour de la semaine, à l’exception du samedi, du dimanche et des jours fériés
légaux ;
41°) Journée gazière : période de 24 heures qui commence à 6h00 le jour calendrier
correspondant et se termine à 6h00 le jour calendrier suivant ;
42°) Loi du 24 décembre 1970 : loi du 24 décembre 1970 relative aux mesures de sécurité lors de
la construction et de l’exploitation d’installation pour la distribution de gaz naturel au moyen
de canalisations ;
43°) m3 (n) : quantité de gaz naturel sec qui, à une température de 0 °C et sous une pression
absolue de 1,01325bar, occupe un volume d'un mètre cube ;
44°) Mesure : enregistrement à un instant donné d'une valeur physique par un équipement de
mesure ;
45°) Mise en service d’un point d’accès : mise sous pression, par le gestionnaire du réseau de
distribution, des installations de l’utilisateur du réseau ;
46°) Mise hors service d’un point d’accès : coupure, par le gestionnaire du réseau de distribution,
de l’alimentation en gaz des installations de l’utilisateur du réseau ;
```

### flemish-vlarem-ii-1995 p-8c69e1ba40654eceb8de26d0 (context by lk-647c24e7-b2bd-44ff-b77d-dc8fc1883d63, lk-aef1fabd-f284-4735-81d5-68bd971e105f)

```text
ART. 5.60.7. (vanaf 2014-10-04)
In geval van een instabiliteit met een volume van meer dan 500 m³ waarbij een definitieve helling of de perceelgrens werd aangetast, meet de exploitant binnen zeven kalenderdagen de geometrie van de hellingen op. De exploitant bezorgt de opgemeten geometrie samen met een omstandig instabiliteitsrapport binnen negentig kalenderdagen aan de afdeling, bevoegd voor natuurlijke rijkdommen.
Het instabiliteitsrapport vermeldt duidelijk waar er werkzaamheden werden uitgevoerd op het ogenblik dat de instabiliteit zich voordeed, en bevat ten minste de volgende informatie:<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
1° een fotoreportage;
2° een opmetingsplan van de zone ter hoogte van de instabiliteit, met inbegrip van ten minste drie profielen waaronder de situatie voor en na de instabiliteit, en met vermelding van alle beschikbare informatie uit eerder uitgevoerde grondonderzoeken;
3° gegevens over de opvulling en opvullingswijze;
4° een inschatting van de oorzaak van de instabiliteit;
5° een stabiliteitsstudie;
6° een overzicht van de reeds genomen maatregelen;
7° een voorstel van de bijkomende te nemen maatregelen en een tijdsschema.
```

### flemish-vlarem-ii-1995 p-f5025b86828b8bc26ada89cd (cited by lk-647c24e7-b2bd-44ff-b77d-dc8fc1883d63, lk-aef1fabd-f284-4735-81d5-68bd971e105f)

```text
ART. 5.60.8. (vanaf 2014-10-04)
De exploitant herstelt definitieve hellingen of perceelgrenzen die aangetast zijn, zo snel mogelijk.
De exploitant meldt elke herstelling van een effectieve instabiliteit die een volume van meer dan 250 m³ heeft en waarbij een definitieve helling of de perceelgrens werd aangetast, binnen 24 uur per fax, e-mail of brief aan de afdeling, bevoegd voor milieuhandhaving, en aan de afdeling, bevoegd voor natuurlijke rijkdommen.
```

### flemish-vlarem-ii-1995 p-761c97529836f50aeaa36eec (context by lk-647c24e7-b2bd-44ff-b77d-dc8fc1883d63, lk-aef1fabd-f284-4735-81d5-68bd971e105f)

```text
ART. 5.62.2.1. (vanaf 2014-10-04)
De aquacultuuractiviteit wordt bedreven in een aquatisch systeem met waterrecirculatie, waaruit de lozingen pas na zeving, filtering of percolatie, en behandeling, in contact komen met open water, om te voorkomen dat vaste afvalstoffen in de aquatische omgeving terechtkomen en gekweekte soorten en niet-doelsoorten die kans maken op overleving en reproductie, uit de voorziening ontsnappen.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-8c48c52a0c5710a55f9097e9 (context by lk-647c24e7-b2bd-44ff-b77d-dc8fc1883d63, lk-aef1fabd-f284-4735-81d5-68bd971e105f)

```text
ART. 5.60.7. (vanaf 2014-10-04)
In geval van een instabiliteit met een volume van meer dan 500 m³ waarbij een definitieve helling of de perceelgrens werd aangetast, meet de exploitant binnen zeven kalenderdagen de geometrie van de hellingen op. De exploitant bezorgt de opgemeten geometrie samen met een omstandig instabiliteitsrapport binnen negentig kalenderdagen aan de afdeling, bevoegd voor natuurlijke rijkdommen.
Het instabiliteitsrapport vermeldt duidelijk waar er werkzaamheden werden uitgevoerd op het ogenblik dat de instabiliteit zich voordeed, en bevat ten minste de volgende informatie:<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
1° een fotoreportage;
2° een opmetingsplan van de zone ter hoogte van de instabiliteit, met inbegrip van ten minste drie profielen waaronder de situatie voor en na de instabiliteit, en met vermelding van alle beschikbare informatie uit eerder uitgevoerde grondonderzoeken;
3° gegevens over de opvulling en opvullingswijze;
4° een inschatting van de oorzaak van de instabiliteit;
5° een stabiliteitsstudie;
6° een overzicht van de reeds genomen maatregelen;
7° een voorstel van de bijkomende te nemen maatregelen en een tijdsschema.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-2632466ea169a8367c4455bb (cited by lk-647c24e7-b2bd-44ff-b77d-dc8fc1883d63, lk-aef1fabd-f284-4735-81d5-68bd971e105f)

```text
ART. 5.60.8. (vanaf 2014-10-04)
De exploitant herstelt definitieve hellingen of perceelgrenzen die aangetast zijn, zo snel mogelijk.
De exploitant meldt elke herstelling van een effectieve instabiliteit die een volume van meer dan 250 m³ heeft en waarbij een definitieve helling of de perceelgrens werd aangetast, binnen 24 uur per fax, e-mail of brief aan de afdeling, bevoegd voor milieuhandhaving, en aan de afdeling, bevoegd voor natuurlijke rijkdommen.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-c8cb22323bf10d255800f982 (context by lk-647c24e7-b2bd-44ff-b77d-dc8fc1883d63, lk-aef1fabd-f284-4735-81d5-68bd971e105f)

```text
ART. 5.62.2.1. (vanaf 2014-10-04)
De aquacultuuractiviteit wordt bedreven in een aquatisch systeem met waterrecirculatie, waaruit de lozingen pas na zeving, filtering of percolatie, en behandeling, in contact komen met open water, om te voorkomen dat vaste afvalstoffen in de aquatische omgeving terechtkomen en gekweekte soorten en niet-doelsoorten die kans maken op overleving en reproductie, uit de voorziening ontsnappen.<?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-f6480546b3323e0e3525f091 (context by lk-647c24e7-b2bd-44ff-b77d-dc8fc1883d63, lk-960572a7-e0b1-42a0-b4cc-1c0d4729818f, lk-9d658653-7714-4404-a82f-a51e5bae20ba, lk-aef1fabd-f284-4735-81d5-68bd971e105f, lk-fd0632b1-1b3b-4308-99ec-7aa4649a1b00)

```text
ART. 5.53.4.4. (vanaf )
[Gedurende ten minste twee maanden voorafgaand aan het oppompen van grondwater moe­ten wekelijkse peilme­tingen worden uitgevoerd in de peilputten, bedoeld in artikel 5.53.4.1. (ing. B.V.R. 19 januari 1999, art. 240, I: 1 mei 1999)]
```

### flemish-vlarem-ii-1995 p-28136c51a8ff752e516df673 (cited by lk-647c24e7-b2bd-44ff-b77d-dc8fc1883d63, lk-960572a7-e0b1-42a0-b4cc-1c0d4729818f, lk-9d658653-7714-4404-a82f-a51e5bae20ba, lk-aef1fabd-f284-4735-81d5-68bd971e105f, lk-fd0632b1-1b3b-4308-99ec-7aa4649a1b00)

```text
ART. 5.60.1. (vanaf )
[De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen, ingedeeld onder rubriek 60 van de indelingslijst. (ing. B.V.R. 31 mei 2002, art. 4, I: 29 juni 2002)]
```

### flemish-vlarem-ii-1995 p-dfc476515043af462dff1c4d (context by lk-647c24e7-b2bd-44ff-b77d-dc8fc1883d63, lk-960572a7-e0b1-42a0-b4cc-1c0d4729818f, lk-9d658653-7714-4404-a82f-a51e5bae20ba, lk-aef1fabd-f284-4735-81d5-68bd971e105f, lk-fd0632b1-1b3b-4308-99ec-7aa4649a1b00)

```text
ART. 6.3.0.2. (vanaf )
Het gebruik en de intensiteit van licht­bronnen in open lucht zijn beperkt tot de noodwen­digheden inzake uitba­ting en vei­ligheid. De verlich­ting is dermate geconcipieerd dat niet-functionele lichtover­dracht naar de omgeving maximaal wordt beperkt.
```

### flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03 p-9691dbddea79ed479596f1e5 (context by lk-647c24e7-b2bd-44ff-b77d-dc8fc1883d63, lk-960572a7-e0b1-42a0-b4cc-1c0d4729818f, lk-9d658653-7714-4404-a82f-a51e5bae20ba, lk-aef1fabd-f284-4735-81d5-68bd971e105f, lk-fd0632b1-1b3b-4308-99ec-7aa4649a1b00)

```text
59.9. | impregneren van houten oppervlakken elke activiteit waarbij een houtverduurzamingsmiddel in het hout wordt gebracht
59.9. | 1° | | | met een jaarlijks oplosmiddelverbruik van meer dan 25 ton | 1 | | A | M2 | B
59.10. | coating van leder Daaronder valt niet de coating van substraten met metalen met behulp van elektroforese en chemische spuittechnieken. Als de coatingactiviteit ook een stap omvat waarbij hetzelfde artikel wordt bedrukt, ongeacht de daarbij gebruikte techniek, wordt die stap als onderdeel van de coatingactiviteit beschouwd. Drukactiviteiten die als afzonderlijke activiteiten plaatsvinden, vallen daar niet onder.
59.10. | 1° | | | met een jaarlijks oplosmiddelverbruik van 10 ton tot en met 25 ton | 2 | | | | B
59.10. | 2° | | | met een jaarlijks oplosmiddelverbruik van meer dan 25 ton | 1 | | A | M2 | B
59.11. | fabricage van schoeisel elke activiteit met betrekking tot de fabricage van volledig schoeisel of delen daarvan
59.11. | 1° | | | met een jaarlijks oplosmiddelverbruik van meer dan 5 ton | 1 | | A | M2 | B
59.12. | lamineren van hout en kunststof elke activiteit met het oog op het aaneenhechten van hout of kunststof voor de vervaardiging van laminaten
59.12. | 1° | | | met een jaarlijks oplosmiddelverbruik van meer dan 5 ton | 1 | | A | M2 | B
59.13. | aanbrengen van lijmlagen activiteiten waarbij een kleefstof op een oppervlak wordt aangebracht, met uitzondering van het aanbrengen van lijmlagen en lamineren samenhangend met drukprocessen
59.13. | 1° | | | met een jaarlijks oplosmiddelverbruik van 5 ton tot en met 15 ton | 2 | | | | B
59.13. | 2° | | | met een jaarlijks oplosmiddelverbruik van meer dan 15 ton | 1 | | A | M2 | B
59.14. | vervaardiging van coatingmengsels, lak, inkt en kleefstoffen de vervaardiging van de bovenvermelde eindproducten en, als dat in dezelfde inrichting gebeurt, van halffabrikaten door het mengen van pigmenten, hars en kleefstoffen met organische oplosmiddelen of andere draagstoffen, waaronder dispergeren en predispergeren, aanpassen van de viscositeit en de kleur en bewerkingen om de verpakking te vullen met het eindproduct
59.14. | 1° | | | met een jaarlijks oplosmiddelverbruik van 100 ton tot en met 1000 ton | 2 | | | | B
59.14. | 2° | | | met een jaarlijks oplosmiddelverbruik van meer dan 1000 ton | 1 | | A | M2 | B
59.15. | bewerking van natuurlijke of synthetische rubber elke activiteit met betrekking tot het mengen, malen, vermengen, kalanderen, extruderen en vulkaniseren van natuurlijke of synthetische rubber en alle nevenbewerkingen om natuurlijke of synthetische rubber te bewerken tot eindproduct
59.15. | 1° | | | met een jaarlijks oplosmiddelverbruik van meer dan 15 ton | 1 | | A | M2 | B
59.16. | extractie van plantaardige oliën en dierlijke vetten en raffinage van plantaardige oliën alle activiteiten waarbij plantaardige olie uit zaden en ander plantaardig materiaal wordt geëxtraheerd, droge residuen tot diervoeder worden verwerkt, of vetten en plantaardige olie uit zaden, plantaardig materiaal of dierlijk materiaal worden geraffineerd
59.16. | 1° | | | met een jaarlijks oplosmiddelverbruik van meer dan 10 ton | 1 | | A | M2 | A
59.17. | vervaardiging van geneesmiddelen de chemische synthese, fermentatie, extractie, formulering en afwerking van geneesmiddelen en de vervaardiging van halffabrikaten, voor zover die op dezelfde plaats gebeuren
```

### flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03 p-ed608898a619ca194c9ecd1c (cited by lk-647c24e7-b2bd-44ff-b77d-dc8fc1883d63, lk-960572a7-e0b1-42a0-b4cc-1c0d4729818f, lk-9d658653-7714-4404-a82f-a51e5bae20ba, lk-aef1fabd-f284-4735-81d5-68bd971e105f, lk-fd0632b1-1b3b-4308-99ec-7aa4649a1b00)

```text
59.17. | 1° | | | met een jaarlijks oplosmiddelverbruik van meer dan 50 ton | 1 | | A | M2 | B
60. | volledig of gedeeltelijk opvullen van groeven, graverijen en andere putten Voor de toepassing van deze rubriek wordt met put bedoeld: een diepte die in de grond gemaakt is (met inbegrip van waterplassen en vijvers), al dan niet waterhoudend. Het diepste punt van de onderkant van de put bevindt zich op minimaal 1,5 m beneden het maaiveld. Hierbij wordt gekeken naar het diepste punt op het moment vóór de eerste opvulling. Opmerking: Als afvalstoffen worden gebruikt voor de opvulling, geldt rubriek 2. Onder deze rubriek valt niet het gebruik van bodemmaterialen in het kader van functionele ophogingen en aanvullingen die worden uitgevoerd boven het maaiveld met als doel terreinen bouwrijp te maken of een grond- of bouwwerk te realiseren. Beperkte mechanische activiteiten, zoals het sorteren of zeven van bodemmaterialen, vallen in deze rubriek en zijn niet vergunningsplichtig volgens rubriek 30. Het volledig of gedeeltelijk opvullen met bodemmaterialen die voldoen aan de voorwaarden voor het gebruik als bodem, vermeld in het Bodemdecreet van 27 oktober 2006 en het VLAREBO-besluit van 14 december 2007, van constructies die zich onder het maaiveld bevinden en die (al dan niet tijdelijk) vrij komen te liggen in het kader van bouw- of sloopwerken (bijvoorbeeld kelders) vallen niet onder deze rubriek.
60. | 1° | | met een capaciteit van 1000 tot en met 10.000 m³ | | 2 | N,O,W
60. | 2° | | met een capaciteit van meer dan 10.000 m³ | | 1 | N,O,W | N | | O
61. | Tussentijdse opslagplaats voor uitgegraven bodem die voldoet aan de bepalingen voor het gebruik van bodemmaterialen, vermeld in het Bodemdecreet van 27 oktober 2006 en het VLAREBO-besluit van 14 december 2007 Dit zijn permanente inrichtingen (die langer dan 1 jaar in exploitatie zullen zijn) voor grondpartijen die er tijdelijk worden gestockeerd. Beperkte mechanische activiteiten, zoals het sorteren of zeven van uitgegraven bodem zijn begrepen in deze rubriek, en zijn niet vergunningsplichtig volgens rubriek 30.
61.1. | intensieve aquacultuur (Er kan overlapping zijn met rubriek 62.2.)
61.1. | 1° intensieve aquacultuur van vis met een jaarproductiecapaciteit aan levend gewicht vanaf 100 ton tot 500 ton | | | | 2 | M
61.1. | 2° intensieve aquacultuur van vis of schelpdieren met een jaarproductiecapaciteit vanaf 500 ton of meer | | | | 1 | M | B | M1
61.2 | tussentijdse opslagplaats voor uitgegraven bodem die voldoet aan de bepalingen voor het gebruik van bodemmaterialen, vermeld in het Bodemdecreet van 27 oktober 2006 en het VLAREBO-besluit van 14 december 2007
61.2 | 1° | | | met een capaciteit van 1000 m³ tot en met 10.000 m³ | 3
61.2 | 2° | | | met een capaciteit van meer dan 10.000 m³ | 2 | N,O | N | | O
62. | aquacultuur
62.1. | intensieve aquacultuur (Er kan overlapping zijn met rubriek 62.2.)
62.1. | 1° | | intensieve aquacultuur van vis met een jaarproductiecapaciteit aan levend gewicht vanaf 100 ton tot 1000 ton | | 2 | M
62.1. | 2° | | intensieve aquacultuur van vis of schelpdieren met een jaarproductiecapaciteit vanaf 1000 ton of meer | | 1 | M | N
62.2. | Gebruik van uitheemse en plaatselijk niet-voorkomende soorten in de aquacultuur als vermeld in de verordening aquacultuur Uitzondering: vallen niet onder deze indelingsrubriek: • het houden van (niet kweken of telen) sierwaterdieren of -planten: • in dierenwinkels, tuincentra, afgesloten tuinvijvers of aquaria die voldoen aan artikel 6 van beschikking 2006/656/EG van de Commissie van 20 september 2006; • in voorzieningen die zijn uitgerust met effluentbehandelingssystemen die aan de doelstellingen van artikel 1 van de verordening aquacultuur voldoen; • translocaties van plaatselijk niet-voorkomende soorten binnen een lidstaat, tenzij wetenschappelijk advies duidt op mogelijke gevaren voor het milieu als gevolg van de translocatie. (Er kan overlapping zijn met rubriek 62.1.)
62.2. | 1° | | in gesloten aquacultuurvoorziening | | 2 | M
62.2. | 2° | | in open aquacultuurvoorziening | | 1 | | N
63 | opslag en ontwatering van bagger- of ruimingsspecie die voldoet aan de bepalingen voor het gebruik van bodemmaterialen, vermeld in titel III, hoofdstuk XIII van het Bodemdecreet van 27 oktober 2006 en titel III, hoofdstuk XIII van het VLAREBO-besluit van 14 december 2007: Uitzondering: De tijdelijke oeverdeponie bij de ontwatering van bagger- of ruimingsspecie die wordt uitgevoerd conform titel III, hoofdstuk XIII van het VLAREBO-besluit van 14 december 2007, is niet vergunningsplichtig en is dus niet ingedeeld in deze rubriek. Beperkte mechanische activiteiten, zoals het sorteren of zeven van bagger- of ruimingsspecie zijn begrepen in deze rubriek, en zijn niet vergunningsplichtig volgens rubriek 30.
| 1° opslag in afwachting van ontwatering | | | | 2 | O,T
```

### flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03 p-ee0280d08b9e5c6b36bd2608 (context by lk-647c24e7-b2bd-44ff-b77d-dc8fc1883d63, lk-960572a7-e0b1-42a0-b4cc-1c0d4729818f, lk-9d658653-7714-4404-a82f-a51e5bae20ba, lk-aef1fabd-f284-4735-81d5-68bd971e105f, lk-fd0632b1-1b3b-4308-99ec-7aa4649a1b00)

```text
| 2° opslag en ontwatering | | | | 2 | O,T
64 | irrigatie voor landbouwdoeleinden Irrigatie door bevloeiing en beregening, zowel oppervlakkig als rechtstreeks in de wortelzone
64 | een irrigatieproject van 100 ha en meer voor landbouwdoeleinden | | | | 1 | W | N
65 | droogleggingsprojecten via regelbare constructies voor landbouwdoeleinden Droogleggingsprojecten via een andere regelbare constructie voor landbouwdoeleinden dan de constructies, vermeld in rubriek 53.3. Er kan overlapping zijn met een of meer subrubrieken van rubriek 56. Uitzondering: projecten die onder het toepassingsgebied vallen van, en in overeenstemming zijn met, een goedgekeurd peilbesluit als vermeld in artikel 26/2 van het besluit van de Vlaamse Regering van 5 mei 2023 over het peilbeheer op onbevaarbare waterlopen en grachten.
65 | 1° een droogleggingsproject via regelbare constructie van 50 ha of meer | | | | 1 | | N
65 | 2° een droogleggingsproject via regelbare constructie van 15 ha of meer, dat een aanzienlijke verlaging van de freatische grondwatertafel in een bijzonder beschermd gebied tot gevolg kan hebben | | | | 1 | | N
noot: A. Maximale grenswaarden voor het VOS-gehalte van verven en vernissen
| productsubcategorie | type | fase I (VOS g/l gebruiksklaar product) vanaf 1 januari 2007 | fase II (VOS g/l gebruiksklaar product) vanaf 1 januari 2010
a) | matte coatings voor wanden en plafonds (glans ≤ 25@60°) | WG | 75 | 30
a) | matte coatings voor wanden en plafonds (glans ≤ 25@60°) | SG | 400 | 30
b) | glanzende coatings voor wanden en plafonds (glans > 25@60°) | WG | 150 | 100
b) | glanzende coatings voor wanden en plafonds (glans > 25@60°) | SG | 400 | 100
c) | buitenmuren met minerale ondergrond | WG | 75 | 40
c) | buitenmuren met minerale ondergrond | SG | 450 | 430
d) | hout- en metaalverven voor binnen- en buitendecoratie en voor interieur- en gevelbekleding | WG | 150 | 130
d) | hout- en metaalverven voor binnen- en buitendecoratie en voor interieur- en gevelbekleding | SG | 400 | 300
e) | vernissen en houtbeitsen voor houtwerk binnen en buiten, inclusief dekkende houtbeitsen | WG | 150 | 130
e) | vernissen en houtbeitsen voor houtwerk binnen en buiten, inclusief dekkende houtbeitsen | SG | 500 | 400
f) | houtbeitsen met minimale laagdikte voor binnen en buiten | WG | 150 | 130
f) | houtbeitsen met minimale laagdikte voor binnen en buiten | SG | 700 | 700
```

### brugel-decision-80-2018-technical-regulations p-8f6aa97c4ecf475adefc91df (context by lk-8e51606a-7bf3-44d1-8367-6ea503857a44)

```text
§ 2. Les installations sur lesquelles l'utilisateur du réseau de distribution possède un droit de propriété
ou de jouissance sont gérées et entretenues par l'utilisateur du réseau de distribution.
Aux fins d'entretenir les installations dont il a la jouissance, l'utilisateur du réseau de distribution peut
demander au gestionnaire du réseau de distribution de procéder à la mise hors service temporaire de
son point d'accès. Celui-ci reste " actif " dans le registre d'accès visé à l'article 135.
```

### brugel-decision-80-2018-technical-regulations p-703e5aed4b31b4a938402691 (cited by lk-8e51606a-7bf3-44d1-8367-6ea503857a44)

```text
Art. 54. En cas de rétablissement de l'alimentation en gaz naturel des installations d’un
utilisateur du réseau de distribution, à la suite de la fermeture par celui-ci ou par les services de secours
du robinet situé en amont du compteur, toutes les mesures préventives sont prises pour assurer une
remise en service sûre.
Sauf disposition contraire dans le présent règlement technique, lorsque l'interruption est intervenue à
la suite d'un incident ou d'une situation de risque, ou en raison de l'action d'un appareil de sécurité sur
le réseau, seul le gestionnaire du réseau de distribution peut rétablir l'alimentation.
114 / 169 05/12/2018
```

### brugel-decision-80-2018-technical-regulations p-f6226847cbc2a6abca604d91 (context by lk-8e51606a-7bf3-44d1-8367-6ea503857a44)

```text
Art. 55. L’emplacement du ou des points d’accès relatifs à un raccordement est déterminé sur
la base des recommandations établies par Synergrid, sauf lorsqu’une situation particulière justifie qu’il
y soit dérogé.
```

### brugel-decision-414-2026-gas-technical-regulation p-259fbeaeaf0df580fb2a5a0e (context by lk-8e51606a-7bf3-44d1-8367-6ea503857a44)

```text
§4. Sans préjudice des dispositions légales ou réglementaires, les frais liés à toute intervention ou
manœuvre exécutée à la demande de l'utilisateur du réseau ou trouvant son origine dans les
installations dont l'utilisateur du réseau a la jouissance sont à charge de cet utilisateur du réseau.
```

### brugel-decision-414-2026-gas-technical-regulation p-5014c15e0899fec58274a40f (cited by lk-8e51606a-7bf3-44d1-8367-6ea503857a44)

```text
Art. 3.5. En cas de rétablissement de l'alimentation en gaz naturel des installations d’un
utilisateur du réseau, à la suite de la fermeture par celui-ci ou par les services de secours du robinet
situé en amont du compteur, toutes les mesures préventives sont prises pour assurer une remise en
service sûre.
Sauf disposition contraire dans le présent règlement technique, lorsque l'interruption est intervenue
à la suite d'un incident ou d'une situation de risque, ou en raison de l'action d'un appareil de sécurité
sur le réseau, seul le gestionnaire du réseau de distribution peut rétablir l'alimentation.
```

### brugel-decision-414-2026-gas-technical-regulation p-f032f0411a61b2946a6ff94f (context by lk-8e51606a-7bf3-44d1-8367-6ea503857a44)

```text
Art. 3.6. L’emplacement du ou des points d’accès relatifs à un raccordement est déterminé sur
la base des prescriptions établies par Synergrid, sauf lorsqu’une situation particulière justifie qu’il y
soit dérogé.
```

### brugel-decision-80-2018-technical-regulations p-8a1d560232b9a9edcc91dc9b (cited by lk-90b6afd6-7cca-4f8a-8ef5-684683615706)

```text
Art. 67. Sans préjudice de l’article 61 et sauf disposition légale ou réglementaire contraire, tout
demandeur d'un raccordement est en droit d'exiger une capacité de raccordement au minimum égale
à 10 m3 (n) par heure.
```

### brugel-decision-80-2018-technical-regulations p-1e402b6bb81ba7cd88f38506 (context by lk-90b6afd6-7cca-4f8a-8ef5-684683615706)

```text
Art. 68. L'utilisateur du réseau de distribution veille à ce que les installations dont il a la
jouissance n'occasionnent pas de risque, de dommage ou de nuisance aux installations du gestionnaire
du réseau de distribution ou de tiers, au-delà des seuils prévus par les normes communément admises.
Le gestionnaire du réseau de distribution peut exiger que l'utilisateur du réseau de distribution prenne
à ses frais des mesures visant à éviter que le fonctionnement des installations dont il a la jouissance
n'influence défavorablement d'autres utilisateurs du réseau de distribution ou le fonctionnement du
réseau. A défaut de mesures prises par l’utilisateur du réseau de distribution, le gestionnaire du réseau
de distribution peut suspendre l’accès dans le respect de la procédure visée à l’article 146.
```

### brugel-decision-80-2018-technical-regulations p-738e51ab157b021bfccb9a85 (context by lk-90b6afd6-7cca-4f8a-8ef5-684683615706)

```text
Art. 60. Toute demande formulée en application du Titre III est faite par le propriétaire des
installations raccordées ou pour lesquelles un raccordement est demandé. Un tiers ne peut formuler
une telle demande que sur présentation d’un mandat spécial du propriétaire.
```

### brugel-decision-80-2018-technical-regulations p-af8d2b6e787d85d4babf827d (cited by lk-90b6afd6-7cca-4f8a-8ef5-684683615706)

```text
Art. 61. Le gestionnaire du réseau de distribution peut refuser une demande de raccordement
si le coût de l'extension du réseau nécessaire à cette fin est prohibitif. Le refus est notifié à Brugel.
Le plan d'investissement détermine les critères objectifs et non discriminatoires permettant de qualifier
de "prohibitif" le coût d'une extension réseau.
Lorsque la distance entre le raccordement et la canalisation de distribution est supérieure à 25 mètres
ou lorsque cette distance est inférieure à 25 mètres mais est entravée par un ouvrage d’art, le coût de
l’extension du réseau de distribution est en tout cas prohibitif s’il est supérieur, par kilowatt installé, à
40 euros.
Par dérogation à l’alinéa 3, si les investissements du gestionnaire du réseau de distribution se justifient
en raison du renforcement du réseau de distribution ou du développement de la demande, le coût de
l’extension n’est pas prohibitif.
Nonobstant l’alinéa 3, le gestionnaire du réseau de distribution fait une offre de raccordement adaptée
si le demandeur intervient dans le coût de l’extension du réseau de distribution.
115 / 169 05/12/2018
```

### brugel-decision-80-2018-technical-regulations p-5cfb00092317a5a790dcb9ca (context by lk-90b6afd6-7cca-4f8a-8ef5-684683615706)

```text
Art. 62. Le gestionnaire du réseau de distribution décide sur quelle partie du réseau existant
ou futur le raccordement sera effectué. Cette décision repose sur des critères techniques et
économiques, tels que, notamment, le débit horaire contractuel, le niveau de pression et/ou la situation
géographique.
En principe, le raccordement s’effectue sur la canalisation ayant le niveau de pression le plus bas et
pouvant fournir la pression et le débit horaire contractuel demandés, compte tenu de la nécessité de
maintenir la sécurité, la fiabilité et l'efficacité du réseau.
En vue de préserver le fonctionnement sûr et fiable du réseau de distribution, le gestionnaire du réseau
de distribution a le droit de refuser un raccordement à une canalisation moyenne pression C, sur base
de critères objectifs et non-discriminatoires.
Section 1. 2. Types de raccordement
```

### brugel-decision-414-2026-gas-technical-regulation p-6ff6e78c2ebe5024ed5c5f72 (cited by lk-90b6afd6-7cca-4f8a-8ef5-684683615706)

```text
Art. 3.21. Sans préjudice de l’Art. 3.11 et sauf disposition légale ou réglementaire contraire, tout
demandeur d'un raccordement est en droit d'exiger une capacité de raccordement au minimum égale
à 10 m3 (n) par heure.
```

### brugel-decision-414-2026-gas-technical-regulation p-847918ce59a0b7d589652102 (context by lk-90b6afd6-7cca-4f8a-8ef5-684683615706)

```text
Art. 3.22. L'utilisateur du réseau veille à ce que les installations n'occasionnent pas de risque, de
dommage ou de nuisance aux installations du gestionnaire du réseau de distribution ou de tiers, au-
delà des seuils prévus par les normes communément admises.
Le gestionnaire du réseau de distribution peut exiger que l'utilisateur du réseau prenne à ses frais des
mesures visant à éviter que le fonctionnement des installations n'influence défavorablement d'autres
utilisateurs du réseau ou le fonctionnement du réseau. À défaut de mesures prises par l’utilisateur du
réseau, le gestionnaire du réseau de distribution peut suspendre l’accès dans le respect de la
procédure visée à l’Art. 4.30.
Sauf situation d’urgence, le gestionnaire du réseau informe, dans les meilleurs délais après qu’il a
constaté une situation visée à l’alinéa 2, l’utilisateur du réseau. Le gestionnaire du réseau de
distribution informe notamment l’utilisateur du réseau du risque de suspension de l’accès au réseau
de distribution.
51
```

### brugel-decision-414-2026-gas-technical-regulation p-c9a2b12d7c496972fda97fbe (context by lk-90b6afd6-7cca-4f8a-8ef5-684683615706)

```text
Art. 3.10. Sauf dispositions contraires dans le présent titre, toute demande formulée en
application du Titre III est faite par le propriétaire des installations raccordées ou pour lesquelles un
raccordement est demandé.
Un tiers, y compris l’utilisateur du réseau, ne peut formuler une telle demande que sur présentation
d’un mandat spécial du propriétaire.
```

### brugel-decision-414-2026-gas-technical-regulation p-3f41e39ab85125c6520e8480 (cited by lk-90b6afd6-7cca-4f8a-8ef5-684683615706)

```text
Art. 3.11. Le gestionnaire du réseau de distribution peut refuser une demande de raccordement
si le coût de l'extension du réseau nécessaire à cette fin est prohibitif. Le refus est notifié à BRUGEL.
Le plan de développement détermine les critères objectifs et non discriminatoires permettant de
qualifier de "prohibitif" le coût d'une extension réseau.
Lorsque la distance entre le raccordement et la canalisation de distribution est supérieure à 25 mètres
ou lorsque cette distance est inférieure à 25 mètres mais est entravée par un ouvrage d’art, le coût de
l’extension du réseau de distribution est en tout cas prohibitif s’il est supérieur, par kilowatt installé, à
40 euros.
Par dérogation à l’alinéa 3, si les investissements du gestionnaire du réseau de distribution se justifient
en raison du renforcement du réseau de distribution ou du développement de la demande, le coût de
l’extension n’est pas prohibitif.
Nonobstant l’alinéa 3, le gestionnaire du réseau de distribution fait une offre de raccordement adaptée
si le demandeur intervient dans le coût de l’extension du réseau de distribution.
```

### brugel-decision-414-2026-gas-technical-regulation p-4563bce2dc70528f4d77b14a (context by lk-90b6afd6-7cca-4f8a-8ef5-684683615706)

```text
Art. 3.12. Le gestionnaire du réseau de distribution décide sur quelle partie du réseau existant
ou futur le raccordement sera effectué. Cette décision repose sur des critères techniques et
économiques, tels que, notamment, le débit horaire contractuel, le niveau de pression et/ou la
situation géographique.
En principe, le raccordement s’effectue sur la canalisation ayant le niveau de pression le plus bas et
pouvant fournir la pression et le débit horaire contractuel demandés, compte tenu de la nécessité de
maintenir la sécurité, la fiabilité et l'efficacité du réseau.
En vue de préserver le fonctionnement sûr et fiable du réseau de distribution, le gestionnaire du réseau
de distribution a le droit de refuser un raccordement à une canalisation moyenne pression C, sur base
de critères objectifs et non-discriminatoires.
48
Section 1. 2. Mode de raccordement
```

### flemish-vlarem-ii-1995 p-828d7ad8ea2c749d7bd6f9c3 (context by lk-960572a7-e0b1-42a0-b4cc-1c0d4729818f, lk-fd0632b1-1b3b-4308-99ec-7aa4649a1b00)

```text
§ 6. Alle passende voorzorgsmaatregelen worden getroffen om de emissies bij het starten en stilleggen van de installatie tot een minimum te beperken.
```

### flemish-vlarem-ii-1995 p-e4e8467aea254ac8e24cf2f6 (cited by lk-960572a7-e0b1-42a0-b4cc-1c0d4729818f, lk-fd0632b1-1b3b-4308-99ec-7aa4649a1b00)

```text
ART. 5.60.5. (vanaf 2017-02-23)
Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, zijn voor de exploitant bij een opvulling in den droge, al dan niet onder het grondwaterpeil, de volgende voorwaarden van toepassing:
1° de voet van de hellingen wordt aangezet op ongeroerde of voldoende stabiele gronden;
2° de opvulling wordt zo uitgevoerd dat er geen stagnerend water kan voorkomen op de definitieve hellingen;
3° de definitieve hellingen en opvulling worden voldoende verdicht zodat de stabiliteit ervan verzekerd is;
4° de definitieve hellingen worden binnen drie maanden na de realisatie ervan ingezaaid of aangeplant.
Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, zijn voor de exploitant bij een opvulling van waterplassen de volgende voorwaarden van toepassing:
1° bij een opvulling door middel van opspuiten:
a) de globale hellingsgraad van de hellingen mag niet steiler zijn dan 1:7 en er mogen lokaal geen lagen met een dikte van meer dan vijf meter en een hellingsgraad van meer dan 1:4 voorkomen;
b) het opspuiten wordt gedaan vanaf de voet van de hellingen;
c) het opspuiten wordt in lagen uitgevoerd. Daarvoor wordt de spuitmond voldoende vaak verplaatst, eerst in de lengterichting van de helling en daarna stapsgewijs dwars op de helling;
d) de delen van de definitieve hellingen en de lagen die boven het waterpeil komen, worden voldoende verdicht zodat de stabiliteit ervan verzekerd is;
e) de delen van de definitieve hellingen die boven het waterpeil komen, worden binnen drie maanden na de realisatie ervan ingezaaid of aangeplant;
f) als er wordt opgevuld vanop een bestaande berm onder water, wordt er een veiligheidszone in stand gehouden tussen de voet van de helling en de rand van de berm. De breedte van de veiligheidszone is minstens gelijk aan de diepte van de plas onder de berm, met een minimum van tien meter;
2° bij een opvulling door middel van droog grondverzet:
a) de delen van de definitieve hellingen en opvulling die boven het waterpeil komen, worden voldoende verdicht zodat de stabiliteit ervan verzekerd is;
b) de delen van de definitieve hellingen die boven het waterpeil komen, worden binnen drie maanden na de realisatie ervan ingezaaid of aangeplant;
c) als er wordt opgevuld vanaf de kruin van de te realiseren helling tot op een bestaande berm onder water, wordt er voor het bepalen van de breedte van deze berm rekening gehouden met het bresprofiel, vermeld in artikel 1.1.2 onder de subtitel “definities ontginningen”. Deze berekende breedte wordt vermeerderd met een veiligheidszone die minstens even breed is als de diepte van de plas onder de berm, met een minimum van tien meter.
```

### flemish-vlarem-ii-1995 p-f4ac3bfd3860f038edeae7ea (context by lk-960572a7-e0b1-42a0-b4cc-1c0d4729818f, lk-fd0632b1-1b3b-4308-99ec-7aa4649a1b00)

```text
ART. 5.62.2.2. (vanaf 2017-02-23)
Afvalwater dat afkomstig is van inrichtingen voor het kweken van aquatische organismen bij een temperatuur minder dan 12°C, wordt geloosd via een dubbele barrière. Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, bestaan die barrières uit:
1° een mechanische filter, zoals een trommelzeef, bandzeef of andere zeefplaten < 80 µm, voor het mechanisch zuiveren van het recirculatiewater als eerste barrière;
2° een bijkomende fijnere mechanische filter die biologisch materiaal met inbegrip van pathogenen uit het effluent haalt en naar een slibcontainer brengt of een installatie die biologisch materiaal met inbegrip van pathogenen uit het effluent afdoodt (anaerobe sludge reactor) als tweede barrière.
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-2116fe1b55741ced553bbc78 (context by lk-960572a7-e0b1-42a0-b4cc-1c0d4729818f)

```text
c) open - einden;
d) pompen, compressoren en roerwerken (asafdichting);
e) flenzen en andere verbindingen, inclusief flenzen en andere verbindingen van kleppen, pompen, compressoren, en roerwerken;
f) monsternamepunten;
3° productie-eenheid: het geheel van apparaten dat voorkomt in een duidelijk afgebakend onderdeel van de ingedeelde inrichting of activiteit dat gebruikt wordt voor de productie van één product of productenfamilie;
4° meetwaarde: het resultaat van een meting van een apparaat conform de meetmethode EN15446:2008;
5° ...;
6° herstelcriterium: de meetwaarde vanaf wanneer het apparaat hersteld of vervangen moet worden. Voor VOS die zijn ingedeeld als CMR 1A of 1B, bedraagt het herstelcriterium 1000 ppm tot en met 31 december 2028, 500 ppm vanaf 1 januari 2029 en 100 ppm vanaf 1 januari 2034. Voor andere VOS dan de VOS die zijn ingedeeld als CMR 1A of 1B, bedraagt het herstelcriterium 5000 ppm tot en met 31 december 2028, 2500 ppm vanaf 1 januari 2029 en 1000 ppm vanaf 1 januari 2034;
7° ...;
8° ...;
9° IR-camera: een draagbaar optisch instrument waarmee emissies van vluchtige organische stoffen zichtbaar gemaakt kunnen worden en dat voldoet aan de eisen van Annex C van EN 17628:2022;
10° aardgasvervoersnet: het aardgasvervoersnet, zoals gedefinieerd in artikel 1, punt 10°bis, van de wet van 12 april 1965 betreffende het vervoer van gasachtige produkten en andere door middel van leidingen;
11° opslaginstallatie voor aardgas: een opslaginstallatie voor aardgas, zoals gedefinieerd in artikel 1, punt 32°, van de wet van 12 april 1965 betreffende het vervoer van gasachtige produkten en andere door middel van leidingen;
12° LNG-installatie: een LNG-installatie, zoals gedefinieerd in artikel 1, punt 34°, van de wet van 12 april 1965 betreffende het vervoer van gasachtige produkten en andere door middel van leidingen.
DEFINITIES BELEIDSTAKEN INZAKE EMISSIEPLAFONDS VOOR SO2, NOX, VOS EN NH3 (hoofdstuk 2.10)
- "AOT40 voor ozon": het gesommeerde verschil (uitgedrukt in (µ/m³).uur) tussen de uurgemiddelde ozonconcentraties op leefniveau boven 80 µg/m³ (=40 deeltjes per miljard) en 80 µg/m³ tijdens uren met daglicht, opgeteld gedurende de maanden mei, juni en juli van elk jaar;
- "AOT60 voor ozon": het gesommeerde verschil (uitgedrukt in (µ/m³).uur) tussen de uurgemiddelde ozonconcentraties op leefniveau boven 120 µg/m³ (=60 deeltjes per miljard) en 120 µg/m³ tijdens uren met daglicht, opgeteld gedurende het gehele jaar;
- "kritische belasting": de kwantitatieve schatting van een blootstelling aan een of meer verontreinigende stoffen waarbeneden volgens de huidige kennis geen significante schadelijke gevolgen op nader gespecificeerde kwetsbare mi-lieucomponenten optreden;
- "kritisch niveau": de concentratie van verontreinigende stoffen in de atmosfeer waarboven er volgens de huidige kennis voor receptoren als mensen, planten, ecosystemen of materialen rechtstreekse schadelijke gevolgen kunnen zijn;
- "emissie": het vrijkomen van stoffen in de atmosfeer uit een puntbron of een diffuse bron;
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-0b9961b55d50a8cd7d9752a5 (cited by lk-960572a7-e0b1-42a0-b4cc-1c0d4729818f)

```text
- "roostervak": een vierkant van 150 x 150 km, overeenkomend met de resolutie die gehanteerd wordt bij de kartering van de kritische belasting op Europese schaal en eveneens bij de bewaking van de uitstoot en depositie van luchtverontreinigende stoffen in het kader van het Programma voor samenwerking inzake de bewaking en evaluatie van het transport van luchtverontreinigende stoffen over lange afstand in Europa (EMEP);
- "emissieplafond": de maximumhoeveelheid van een stof, uitgedrukt in kiloton, die in een kalenderjaar mag worden uitgestoten;
- "stikstofoxiden (NOx)": stikstofmonoxide en stikstofdioxide, uitgedrukt als stikstofdioxide;
- "ozon op leefniveau": ozon in het laagste gedeelte van de troposfeer;
- "vluchtige organische stoffen (VOS)": alle organische stoffen van antropogene aard, uitgezonderd methaan, die onder de invloed van zonlicht door reactie met stikstofoxiden fotochemische oxidanten kunnen produceren.
DEFINITIES MINERALE PRODUCTEN (Hoofdstuk 5.30.)
- "mortel- of betoncentrale": een vaste inrichting voor het vervaardigen van mortel- of betonbeslag omvattende tenminste een granulatensilo en een mengmolen.
INRICHTINGEN VOOR DE FABRICAGE VAN KERAMISCHE PRODUCTEN (afdeling 5.30.1.)
- "keramische producten": tot de keramische producten behoren o.a. bakstenen, kleidakpannen, vuurvaste stenen, tegels, aardewerk of porselein, geëxpandeerde kleiproducten, gresbuizen, agrarische keramiek zoals voederbakken, bloempotten en draineerbuizen;
- "verhittingsinstallatie": productie-installatie waarin via directe verhitting van gevormde en/of gedroogde kleimassa, onder de gepaste atmosfeer en volgens een welbepaald tijdschema, de gewenste kenmerken van het keramisch eindproduct worden verkregen;
- hoofdgrondstof: het mengsel van alle klei- en/of leemsoorten die voor de fabricage van het keramisch product worden ingezet; toevoegstoffen (hulpstoffen, zanden, e.a.) maken geen deel uit van de hoofdgrondstof.
DEFINITIES ONTGINNINGEN (Hoofdstuk 5.18.)
1° « droge ontginning onder het grondwaterpeil » : een droge ontginning waarbij er zich boven de te ontginnen laag een watervoerende laag bevindt, of waarbij er zich onder de te ontginnen laag een watervoerende laag bevindt waarvan de stijghoogte boven de bodem van de te ontginnen laag uitkomt, ongeacht of er sprake is van wateruittreding uit de hellingen;
2° « bresprofiel » : een profiel met de volgende hellingsgraden :
a) van 0 tot 5 meter diepte : hellingsgraad 1:2
b) van 5 tot 10 meter diepte : hellingsgraad 1:3
c) van 10 tot 20 meter diepte : hellingsgraad 1:4
d) van 20 tot 30 meter diepte : hellingsgraad 1:8
e) van 30 tot 40 meter diepte : hellingsgraad 1:15
f) van 40 tot 50 meter diepte : hellingsgraad 1:25.
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-a83c70ba1da00867e769ec68 (context by lk-960572a7-e0b1-42a0-b4cc-1c0d4729818f)

```text
DEFINITIES ONTSPANNINGSINRICHTINGEN (Hoofdstuk 5.32.)
SCHOUWSPELZALEN (afdeling 5.32.3. en 5.32.4.)
- "langs boven met mechanische toestellen uitgerust": bovenste gedeelte van de toneelkooi (toneelzoldering) met uitgerust rooster, dat de behandeling en het bergen van onderdelen van schermen tijdens de vertoning, voor of na het gebruik ervan op het toneel, mogelijk maakt;
- "langs onder met mechanische toestellen uitgerust": ruimte gelegen onder het plateau (toneelvloer) uitgerust met één of meerdere mechanische toestellen die het bedienen of het bergen van één of meerdere schermen mogelijk maken;
- "uitgerust rooster": een opengewerkte zoldering, die de katrollen of de takels van de toneeluitrusting draagt, het is te zeggen, een geheel van koorden (kabels), katrollen, machines (windassen, trommels, tegengewichten, enz.) en draag-bomen, dat de behandeling van onderdelen van schermen en van opgehangen verlichtingstoestellen toelaat;
- “brandwerendheid (of brandweerstand)”: het vermogen van een bouwelement om gedurende een bepaalde tijdsduur te voldoen aan de voor de standaardproef voor de brandwerendheid gespecificeerde criteria ten aanzien van de dragende functie, de vlamdichtheid of thermische isolatie. De brandweerstand van constructie-elementen wordt aangegeven overeenkomstig het Europees classificatiesysteem van de brandweerstand, ingevoerd met de beschikking 2000/367/EG van de Commissie van 3 mei 2000 ter uitvoering van Richtlijn 89/106/EEG van de Raad inzake de indeling van voor de bouw bestemde producten, bouwwerken en delen daarvan in klassen van materiaalgedrag bij brand;
- “brandreactie”: het geheel van eigenschappen die een invloed hebben op het ontstaan en de uitbreiding van een brand. De classificatie van de brandreactie wordt aangegeven overeenkomstig de beschikking 2000/147/EG van de Europese Commissie van 8 februari 2000 ter uitvoering van Richtlijn 89/106/EEG.
Schietstanden (afdeling 5.32.7)
1° Ek1: de kinetische energie van de kogel op één meter van de loopmonding;
2° niet-vuurwapen: elk wapen dat een of meer projectielen afschiet waarvan de voortstuwing niet resulteert uit de verbranding van kruit;
3° vuurwapen: elk wapen dat een of meerdere projectielen afschiet waarvan de voortstuwing resulteert uit de verbranding van kruit;
4° dynamische schietactiviteiten: schietdiscipline waarbij de schutters vanaf wisselende standplaatsen in de schietruimte schieten;
5° schietrichting: de richting waarin bij normaal gepland schietgedrag de projectielen worden afgevuurd.
Schietstanden in een lokaal (afdeling 5.32.7)
1° schietstand: een afgesloten constructie, die ervoor zorgt dat een projectiel het gebouw niet kan verlaten en minimaal uit de volgende ruimten bestaat:
a) de schietruimte: de ruimte waar effectief geschoten wordt en waarin de schietzone zich bevindt;
b) de schietzone: de ruimte tussen de schutter en het doel.
Schietstanden in openlucht (5.32.7bis)
1° schietstand: het geheel van schietplaats, schietveld en aanwezige infrastructuur die het mogelijk maakt om een schietstand te exploiteren;
2° schietterrein: het geheel van de percelen waarop een schietstand ingericht is;
```

### flemish-vlarem-ii-1995 p-da10d5cc1135ea81717b2c85 (context by lk-9d658653-7714-4404-a82f-a51e5bae20ba)

```text
ART. 5.60.3. (vanaf 2019-04-01)
```

### flemish-vlarem-ii-1995 p-3a6d192b84dcdb5e83ea6b86 (cited by lk-9d658653-7714-4404-a82f-a51e5bae20ba)

```text
§ 1. De aanvoer, de aanvaarding en de opvulling zijn enkel toegestaan voorzover dit gebeurt onder het toezicht van de exploitant of zijn afgevaardigde. De exploitant deelt de naam van die bevoegde afgevaardigde schriftelijk mee aan de toezichthoudende overheid.
```

### flemish-vlarem-ii-1995 p-59ce9ca44525dc3de2016390 (context by lk-9d658653-7714-4404-a82f-a51e5bae20ba)

```text
§ 2. De bodemmaterialen mogen in de inrichting alleen worden aanvaard als aan al de volgende voorwaarden is voldaan :
1° het betreft niet-verontreinigde bodemmaterialen als vermeld in artikel 5.60.2;
2° alle bepalingen van titel III, hoofdstuk XIII, van het VLAREBO-besluit van 14 december 2007 zijn nageleefd;
3° de oorsprong en herkomst van de bodemmaterialen zijn bekend en de samenstelling ervan is vastgelegd.
Bij de aanvoer van de bodemmaterialen wordt de conformiteit van de aangevoerde bodemmaterialen met het beoogde gebruik nagegaan. Als dat relevant is, worden de aangevoerde bodemmaterialen daarvoor op een representatieve wijze bemonsterd en geanalyseerd.
```

### brugel-decision-80-2018-technical-regulations p-de72d8d348cbeecce61272e8 (context by lk-abe5b7b1-b80e-47dd-9d58-b845310124d1)

```text
Art. 69. Tous travaux envisagés à proximité du raccordement par l'utilisateur du réseau de
distribution ou le propriétaire de l'immeuble concerné et qui sont susceptibles d'endommager ou
d'influencer toute installation constitutive du réseau de distribution (dont le raccordement) sont menés
en conformité avec l'arrêté royal du 28 juin 1971.
```

### brugel-decision-80-2018-technical-regulations p-7bf2b35af0b44cccab120a9c (cited by lk-abe5b7b1-b80e-47dd-9d58-b845310124d1)

```text
Art. 70. Des installations d'un ou plusieurs utilisateurs du réseau de distribution, alimentées par
des raccordements distincts, ne peuvent être reliées entre elles, sauf autorisation écrite préalable du
gestionnaire du réseau de distribution ou convention explicite dans le contrat de raccordement avec
précision des modalités.
```

### brugel-decision-80-2018-technical-regulations p-4c5cbfb2754094a092250ac1 (context by lk-abe5b7b1-b80e-47dd-9d58-b845310124d1)

```text
Art. 71. §1er. Le gestionnaire du réseau de distribution peut prévoir, le cas échéant, des
prescriptions techniques spécifiques au raccordement en fonction des caractéristiques locales
particulières du réseau de distribution.
```

### brugel-decision-414-2026-gas-technical-regulation p-b5165bf1626b5a28b86e9074 (context by lk-abe5b7b1-b80e-47dd-9d58-b845310124d1)

```text
Art. 3.23. Tous travaux envisagés à proximité du raccordement par l'utilisateur du réseau ou le
propriétaire de l'immeuble concerné et qui sont susceptibles d'endommager ou d'influencer toute
installation constitutive du réseau de distribution (dont le raccordement) sont menés en conformité
avec l'arrêté royal du 28 juin 1971.
```

### brugel-decision-414-2026-gas-technical-regulation p-6799efd39a3e14512ac7f7a2 (cited by lk-abe5b7b1-b80e-47dd-9d58-b845310124d1)

```text
Art. 3.24. Des installations d'un ou plusieurs utilisateurs du réseau, alimentées par des
raccordements distincts, ne peuvent être reliées entre elles, sauf autorisation écrite préalable du
gestionnaire du réseau de distribution ou convention explicite dans le contrat de raccordement avec
précision des modalités.
```

### brugel-decision-414-2026-gas-technical-regulation p-47bf8afe9b023b928903ea3d (context by lk-abe5b7b1-b80e-47dd-9d58-b845310124d1)

```text
Art. 3.25. §1er. Le gestionnaire du réseau de distribution peut prévoir, le cas échéant, des
prescriptions techniques spécifiques au raccordement en fonction des caractéristiques locales
particulières du réseau de distribution.
```

