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
  "seconds": 14.2,
  "detail": "run by the remote factory executor at 908d450c673e0fd11832965509cfb7e7b38beb6b"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.0,
  "detail": "run by the remote factory executor at 908d450c673e0fd11832965509cfb7e7b38beb6b"
 }
]
```

## lk-1e2267b6-65d2-4e31-8b07-31e83016d792

- inputSha256: `812d830c67d4ea31f89db2af9d00f629bb2cc1220d888665aa74dfba0e41334a`
- dependencyDigests: `{}`
- passages: brugel-decision-80-2018-technical-regulations/p-e98c0163195fdbcba07082a6 (context), brugel-decision-80-2018-technical-regulations/p-1b4ee9cd204f33ea49e46b94 (cited), brugel-decision-80-2018-technical-regulations/p-ffeb0dbab0d0e0ebd6a1e758 (cited), brugel-decision-80-2018-technical-regulations/p-bc4404874dcf459d59b535dd (context), brugel-decision-80-2018-technical-regulations/p-5ca692d1c1e2b3a26749a4f5 (context), brugel-decision-80-2018-technical-regulations/p-1ec798e0dc7c00c104e2b68f (cited), brugel-decision-80-2018-technical-regulations/p-aa547c1b7984a3646d460a3d (context), brugel-decision-80-2018-technical-regulations/p-d99f1e4e0ec02fca48983d1c (context), brugel-decision-80-2018-technical-regulations/p-de39cddfaee6ee6ec3eac3e2 (cited), brugel-decision-80-2018-technical-regulations/p-4befe7c3de5cc59f8d5f6e0e (context), brugel-decision-80-2018-technical-regulations/p-e3b6a08949faee76df39b68e (cited), brugel-decision-80-2018-technical-regulations/p-1342edd7fa4bda844b1fce64 (context), brugel-decision-80-2018-technical-regulations/p-83411fce9b3f65aea7fe6e69 (context), brugel-decision-80-2018-technical-regulations/p-7a95581f99253ed223ead086 (cited), brugel-decision-80-2018-technical-regulations/p-3143b2b453878a0263d8f9b0 (context), brugel-decision-414-2026-gas-technical-regulation/p-6a9fbdee04caf202bd029c85 (context), brugel-decision-414-2026-gas-technical-regulation/p-6acbe183a7517c0dae80a5be (cited), brugel-decision-414-2026-gas-technical-regulation/p-a87914c3f2f3146b8bdbbb94 (context), brugel-decision-414-2026-gas-technical-regulation/p-fce3f3215428000e04372440 (context), brugel-decision-414-2026-gas-technical-regulation/p-f0e214cfe05a52db9226ac60 (cited), brugel-decision-414-2026-gas-technical-regulation/p-f4498d7dbfce2de37f2d46d7 (cited), brugel-decision-414-2026-gas-technical-regulation/p-9d4881e2e1f129223824745f (context), brugel-decision-414-2026-gas-technical-regulation/p-72cb45c4f16ab80a0412bf21 (context), brugel-decision-414-2026-gas-technical-regulation/p-a41d93f6d195cd27a55d2147 (cited), brugel-decision-414-2026-gas-technical-regulation/p-e126b5f18e3da13373d136c1 (context), brugel-decision-414-2026-gas-technical-regulation/p-86747f0b546cdd3bd179923a (context), brugel-decision-414-2026-gas-technical-regulation/p-6a23bf195f3151923d055cf4 (cited), brugel-decision-414-2026-gas-technical-regulation/p-8b05dcb2fd3378a4479ac682 (context), brugel-decision-414-2026-gas-technical-regulation/p-d00bc241370109c1223659e1 (cited), brugel-decision-414-2026-gas-technical-regulation/p-ee70ca8d5ee1d6d1e11adda8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1e2267b6-65d2-4e31-8b07-31e83016d792","kind":"obligation","title":"Brussels gas distribution technical regulation (Brugel decision 80, 2018, annex B) arts. 65 and 66, first paragraph, from 1 January 2027 arts. 3.19 and 3.20, first paragraph (Brugel decision 414) with the same substance: every gas connection and every installation of the network user must comply with the legal and regulatory provisions, in particular the RGPT and the Codex on well-being at work, and with the NBN standards for natural-gas installations; the user's installations, gas appliances and their placing and connection are subject to the standards and rules in force when they are placed or connected, notably NBN D 51-003 and NBN D 51-004, supplemented by the DSO's particular technical conditions, including the ventilation and flue standards; without prejudice to the conformity section of the regulation (section 5.3, from 2027 section 4.4), under which a user installation that existed on 29 November 2006 and does not comply may be used as long as its non-conformity causes or risks no damage or nuisance to the DSO's or other users' installations","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46"],"evidence":[{"id":"e1","sourceId":"brugel-decision-80-2018-technical-regulations","passageId":"p-1b4ee9cd204f33ea49e46b94","quote":"Art. 65. Tout raccordement, ainsi que toute installation de l'utilisateur du réseau de\ndistribution, doit répondre aux dispositions légales et réglementaires, notamment celles définies dans\nle RGPT et le \" Codex pour le bien-être au travail \" ainsi qu'aux normes NBN applicables aux\ninstallations de gaz naturel."},{"id":"e2","sourceId":"brugel-decision-80-2018-technical-regulations","passageId":"p-ffeb0dbab0d0e0ebd6a1e758","quote":"Art. 66. Les installations de l'utilisateur du réseau de distribution, les appareils d'utilisation au\ngaz naturel, ainsi que le placement et le raccordement de ces appareils, sont soumis aux normes\nnationales et internationales, légales et réglementaires en vigueur au moment du placement ou du\nraccordement, et notamment les normes NBN D 51-003 \" installations alimentées en gaz combustible\nplus léger que l'air distribué par canalisation \" et NBN D 51-004"},{"id":"e3","sourceId":"brugel-decision-80-2018-technical-regulations","passageId":"p-ffeb0dbab0d0e0ebd6a1e758","quote":"publiées par\nl'Institut belge de Normalisation, comptées par les conditions techniques particulières du gestionnaire\ndu réseau de distribution. Ces normes comprennent également les exigences en matière de ventilation\net d'évacuation des produits de combustion, telles que celles reprises dans la norme NBN D 51-001,\net respectivement dans les normes NBN B 61-001 ou NBN B 61-002."},{"id":"e4","sourceId":"brugel-decision-80-2018-technical-regulations","passageId":"p-1ec798e0dc7c00c104e2b68f","quote":"Les raccordements et, sans préjudice des dispositions de la section 5.3., les installations des utilisateurs\ndu réseau de distribution existant lors de l'entrée en vigueur du présent Règlement technique doivent\nsatisfaire aux dispositions du présent Titre."},{"id":"e5","sourceId":"brugel-decision-80-2018-technical-regulations","passageId":"p-de39cddfaee6ee6ec3eac3e2","quote":"Toute installation de l'utilisateur du réseau de distribution existant au 29\nnovembre 2006 et qui ne répond pas aux prescriptions du présent Règlement technique ou du\nrèglement technique du 13 juillet 2006, peut être utilisée aussi longtemps que sa non-conformité ne\nprovoque ou n'est susceptible de provoquer aucun dommage ou aucune nuisance aux installations du\ngestionnaire du réseau de distribution ou aux installations d'un autre utilisateur du réseau de\ndistribution."},{"id":"e6","sourceId":"brugel-decision-80-2018-technical-regulations","passageId":"p-e3b6a08949faee76df39b68e","quote":"Sauf convention contraire et quelle que soit l’intervention de l’utilisateur du réseau\ndans les frais, le gestionnaire du réseau de distribution est propriétaire du raccordement et des\néquipements de comptage."},{"id":"e7","sourceId":"brugel-decision-80-2018-technical-regulations","passageId":"p-7a95581f99253ed223ead086","quote":"La présente décision entre en vigueur le 1er janvier 2019, à l’exception de l’article 267ter du\nrèglement technique électricité, qui entrera en vigueur à une date décidée par BRUGEL."},{"id":"e8","sourceId":"brugel-decision-414-2026-gas-technical-regulation","passageId":"p-6acbe183a7517c0dae80a5be","quote":"Article 2. Que les modifications du règlement technique entrent en vigueur au 1er janvier 2027."},{"id":"e9","sourceId":"brugel-decision-414-2026-gas-technical-regulation","passageId":"p-f0e214cfe05a52db9226ac60","quote":"Art. 3.19. Tout raccordement, ainsi que toute installation de l'utilisateur du réseau, doivent\nrépondre aux dispositions légales et réglementaires, notamment celles définies dans le RGPT et le \"\nCodex pour le bien-être au travail \" ainsi qu'aux normes NBN applicables aux installations de gaz\nnaturel."},{"id":"e10","sourceId":"brugel-decision-414-2026-gas-technical-regulation","passageId":"p-f4498d7dbfce2de37f2d46d7","quote":"Art. 3.20. Les installations de l'utilisateur du réseau, les appareils d'utilisation au gaz naturel,\nainsi que le placement et le raccordement de ces appareils, sont soumis aux normes nationales et\ninternationales, légales et réglementaires en vigueur au moment du placement ou du raccordement,"},{"id":"e11","sourceId":"brugel-decision-414-2026-gas-technical-regulation","passageId":"p-a41d93f6d195cd27a55d2147","quote":"Les raccordements et, sans préjudice des dispositions de la section 4.4., les installations des utilisateurs\ndu réseau existant lors de l'entrée en vigueur du présent règlement technique doivent satisfaire aux\ndispositions du présent Titre."},{"id":"e12","sourceId":"brugel-decision-414-2026-gas-technical-regulation","passageId":"p-6a23bf195f3151923d055cf4","quote":"§2. Une installation de l'utilisateur du réseau existant au 29 novembre 2006 et qui ne répond pas aux\nprescriptions du présent règlement technique ou du règlement technique du 13 juillet 2006, peut être\nutilisée aussi longtemps que sa non-conformité ne provoque ou n'est susceptible de provoquer aucun\ndommage ou aucune nuisance au personnel ou aux installations du gestionnaire du réseau de\ndistribution, et/ou aux installations d'un autre utilisateur du réseau.\nLors de la première modification ou extension substantielle de l’installation, celle-ci doit être mis(e) en\nconformité avec les dispositions du présent règlement technique."},{"id":"e13","sourceId":"brugel-decision-414-2026-gas-technical-regulation","passageId":"p-d00bc241370109c1223659e1","quote":"Sauf convention contraire et quelle que soit l’intervention de l’utilisateur du réseau\ndans les frais, le gestionnaire du réseau de distribution est propriétaire du raccordement et de\nl’équipement de comptage utilisé dans le marché."}],"actor":{"text":"The text names no actor: it covers the connection (owned by the DSO unless agreed otherwise), the network user's installations and gas appliances, and their placing and connection, so it concerns network users and those who place or connect appliances for them (such as gas installers).","evidenceIds":["e1","e2","e6","e9","e10","e13"]},"action":{"text":"Make the connection and the user's installations comply with the legal and regulatory provisions (in particular the RGPT and the Codex on well-being at work) and the NBN standards for natural-gas installations; place and connect installations and gas appliances in line with the standards and rules in force at that moment, notably NBN D 51-003 and NBN D 51-004, the ventilation and flue standards and the DSO's particular technical conditions.","evidenceIds":["e1","e2","e3","e9","e10"]},"conditions":[{"text":"Standards are those in force when the installation or appliance is placed or connected.","evidenceIds":["e2","e10"]}],"exceptions":[{"text":"Connections and user installations existing when the regulation entered into force must meet Title III, but the user installations only without prejudice to the conformity section (section 5.3 until 31 December 2026, section 4.4 from 1 January 2027). Under it, a user installation that existed on 29 November 2006 and does not meet this regulation or the regulation of 13 July 2006 may be used as long as its non-conformity causes or risks no damage or nuisance to the DSO's installations or another user's installations (from 1 January 2027 also the DSO's staff); from 1 January 2027 it must be brought into conformity at its first substantial modification or extension. The rest of that regime (conformity within a period set by the DSO, costs, formal notice, disconnection) is held in lk-f825e0eb-851a-4260-ab9e-e1f2831566f4 (2018 text, arts. 122-123) and lk-4fcb211e-bedc-4174-89a6-7122c8e49930 (text from 1 January 2027, arts. 3.76-3.77).","evidenceIds":["e4","e5","e11","e12"]}],"timing":[{"text":"Standing duty; for installations and appliances, the standards are those in force when placed or connected.","evidenceIds":["e2","e10"]},{"text":"Until 31 December 2026 the rule is arts. 65 and 66, first paragraph, of the 2018 regulation, with art. 50 and art. 122 § 1. From 1 January 2027 it is arts. 3.19 and 3.20, first paragraph, with art. 3.1 and art. 3.76 § 2 of the amended regulation (Brugel decision 414, art. 2); arts. 3.19 and 3.20 keep the substance, and art. 3.76 § 2 adds the DSO's staff and the duty to conform at the first substantial modification or extension.","evidenceIds":["e8","e9","e10","e11","e12"]}],"limitations":["Brugel decision 80 of 5 December 2018 (PDF, SHA-256 89ec6a19…, extracted with gaps), annex B: gas distribution technical regulation for the Brussels-Capital Region, in force from 1 January 2019 according to the decision. Brugel decision 260 of 21 February 2024 approved a modification of this gas technical regulation in force from 1 April 2024 (source brugel-decision-260-2024-gas-technical-regulation-gazette, whose extracted text is largely unreadable). The saved amending proposal (source sibelga-gas-technical-regulation-proposal-2024) calls it a limited modification and changes arts. 9 to 9sexies, 22bis, 135, 168, 178, 180bis, 181, 184, 208 to 208ter, 221, 222 and 222bis, none of them cited here; whether the approved text matches that proposal, and which articles Brugel decision 136 of 17 June 2020 changed, were not verified. Brugel decision 414 of 20 October 2026 (archived) approves the amended and renumbered gas regulation and puts the amendments into force on 1 January 2027; its art. 1 names the electricity regulation by a slip, but its title, legal basis (art. 9 of the gas ordinance) and annex concern gas. Its publication in the Official Gazette is not archived.","The proof of conformity before an access point is put into service (art. 66 § 2, from 1 January 2027 art. 3.20 § 2) is held in lk-ca489ba9-afa1-4720-92de-d79b380b06d5. The DSO's tightness check at commissioning (art. 66 § 3 / art. 3.20 § 3) and the DSO's power to examine conformity and to require proof of conformity (art. 120 § 1 / art. 3.74 § 1) are not claimed here. The 'conditions techniques particulières' of the DSO and the NBN standards are not archived.","The records holding the existing-installation regime (lk-f825e0eb-851a-4260-ab9e-e1f2831566f4, lk-4fcb211e-bedc-4174-89a6-7122c8e49930) carry no typed EXCEPTION_TO edge to this record; they were not changed in this improvement.","For a heating installer, Flie may store the company's own record of the standards applied; it must not present it as DSO acceptance.","LR5 improvement 2026-12-25: split from the compound record lk-57124d01-35b5-4919-ace4-8ce71e59cd3c, which two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-c13cbf320d3188094ddd860b) found joined the standing compliance duty with the proof required before commissioning; this record holds the compliance duty and adds the existing-installation derogation of art. 50 and art. 122 § 1 (from 2027 art. 3.1 and art. 3.76 § 2), the rest of art. 66, first paragraph, and the DSO's ownership of the connection. Quotations re-checked against the archived texts.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-57124d01-35b5-4919-ace4-8ce71e59cd3c","evidenceIds":["e1","e2"],"note":"Atomic successor: arts. 65 and 66, first paragraph / arts. 3.19 and 3.20, first paragraph (compliance of connections and user installations)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-01-01","evidenceIds":["e7"],"note":"Brugel decision 80, which approves the 2018 gas regulation, enters into force on 1 January 2019. Which gas articles Brugel decision 136 of 17 June 2020 changed is not archived, but arts. 65 and 66 and the text from 1 January 2027 state the same rule. The 2014 regulation may have contained it earlier."},"applicationUntil":{"status":"OPEN_ENDED","note":"The rule continues after 31 December 2026 as arts. 3.19 and 3.20 of the regulation as amended by Brugel decision 414. No end date in that text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-2675fa18-245b-4520-90b1-38834b50905e

- inputSha256: `2d53e2face925ab171b7396360bb8a02c9899b55978b4c2e92759e0ebe4f73ef`
- dependencyDigests: `{}`
- passages: brugel-decision-80-2018-technical-regulations/p-9978989c2abee6854408fbf5 (context), brugel-decision-80-2018-technical-regulations/p-ea937608c5fa1a21b777eaef (cited), brugel-decision-80-2018-technical-regulations/p-9dfdfb3bd42abdff58d33953 (context), brugel-decision-80-2018-technical-regulations/p-83411fce9b3f65aea7fe6e69 (context), brugel-decision-80-2018-technical-regulations/p-7a95581f99253ed223ead086 (cited), brugel-decision-80-2018-technical-regulations/p-3143b2b453878a0263d8f9b0 (context), brugel-decision-414-2026-gas-technical-regulation/p-6a9fbdee04caf202bd029c85 (context), brugel-decision-414-2026-gas-technical-regulation/p-6acbe183a7517c0dae80a5be (cited), brugel-decision-414-2026-gas-technical-regulation/p-a87914c3f2f3146b8bdbbb94 (context), brugel-decision-414-2026-gas-technical-regulation/p-e97f3aa7b32e0fe71dd0b880 (context), brugel-decision-414-2026-gas-technical-regulation/p-5df4be33d619f87cc615dda6 (cited), brugel-decision-414-2026-gas-technical-regulation/p-8157a5834602165b84d1a086 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2675fa18-245b-4520-90b1-38834b50905e","kind":"obligation","title":"Brussels gas distribution technical regulation (Brugel decision 80, 2018, annex B) art. 7, from 1 January 2027 art. 1.8 (Brugel decision 414) with the same substance: after an unplanned interruption the DSO's services must be on site with suitable means within two hours of the user's call and continue repairs diligently until gas flows again; the DSO keeps a 24-hour emergency service and, once warned of a risk situation, a gas smell or a detected leak, goes on site as quickly as possible to take all measures to preserve or restore the safety of persons and property, working with the other emergency services","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46"],"evidence":[{"id":"e1","sourceId":"brugel-decision-80-2018-technical-regulations","passageId":"p-ea937608c5fa1a21b777eaef","quote":"Art. 7. En cas d’interruption non planifiée de l’alimentation du réseau de distribution ou du\nraccordement, les services du gestionnaire du réseau de distribution doivent être sur les lieux de la\ncoupure avec les moyens appropriés dans les deux heures qui suivent l'appel de l'utilisateur du réseau\nde distribution pour commencer les travaux de réparation qui conduisent au rétablissement de\nl’alimentation. Les travaux de réparation sont poursuivis avec diligence jusqu'à la restauration du flux\nde gaz."},{"id":"e2","sourceId":"brugel-decision-80-2018-technical-regulations","passageId":"p-ea937608c5fa1a21b777eaef","quote":"Le gestionnaire du réseau de distribution maintient une permanence 24h/24, chargée de recevoir et de\ntraiter efficacement les appels d'urgence. En particulier, dès que le gestionnaire du réseau de\ndistribution est averti d'une situation de risque, de perception d'odeur de gaz et de fuite détectée, il se\nrend sur les lieux le plus rapidement possible afin de prendre toutes les mesures nécessaires à la\npréservation ou au rétablissement de la sécurité des personnes et des biens. II collabore, pour ce faire,\navec les autres services d'urgence concernés."},{"id":"e3","sourceId":"brugel-decision-80-2018-technical-regulations","passageId":"p-7a95581f99253ed223ead086","quote":"La présente décision entre en vigueur le 1er janvier 2019, à l’exception de l’article 267ter du\nrèglement technique électricité, qui entrera en vigueur à une date décidée par BRUGEL."},{"id":"e4","sourceId":"brugel-decision-414-2026-gas-technical-regulation","passageId":"p-6acbe183a7517c0dae80a5be","quote":"Article 2. Que les modifications du règlement technique entrent en vigueur au 1er janvier 2027."},{"id":"e5","sourceId":"brugel-decision-414-2026-gas-technical-regulation","passageId":"p-5df4be33d619f87cc615dda6","quote":"les services du gestionnaire du réseau de distribution doivent être sur les lieux de la\ncoupure avec les moyens appropriés dans les deux heures qui suivent l'appel de l'utilisateur du réseau\npour commencer les travaux de réparation qui conduisent au rétablissement de l’alimentation."},{"id":"e6","sourceId":"brugel-decision-414-2026-gas-technical-regulation","passageId":"p-5df4be33d619f87cc615dda6","quote":"Le gestionnaire du réseau de distribution maintient une permanence 24h/24, chargée de recevoir et\nde traiter efficacement les appels d'urgence."}],"actor":{"text":"Sibelga as gas DSO; users, installers or contractors who call it about an outage, a gas smell or a leak.","evidenceIds":["e1","e2"]},"action":{"text":"Be on site within two hours of a call about an unplanned gas interruption; run a 24-hour emergency line and go on site as quickly as possible for gas smells and leaks.","evidenceIds":["e1","e2"]},"timing":[{"text":"Two hours from the user's call for unplanned interruptions; 'as quickly as possible' for risk situations, gas smells and detected leaks.","evidenceIds":["e1","e2"]},{"text":"Until 31 December 2026 the rule is art. 7 of the 2018 regulation. From 1 January 2027 it is art. 1.8 of the amended regulation (Brugel decision 414, art. 2); only the numbering and some terms change.","evidenceIds":["e4","e5","e6"]}],"limitations":["Brugel decision 260 of 21 February 2024 (Gazette 18 March 2024, archived as brugel-decision-260-2024-gas-technical-regulation-gazette; its text layer is unreadable, and its page images were read on 10 December 2026) approves a limited amendment of this regulation, in force on 1 April 2024, in twenty articles: it replaces art. 9 and inserts arts. 9bis to 9sexies on unmeasured gas, inserts arts. 22bis, 180bis, 208bis, 208ter and 222bis, replaces arts. 208, 221 and 222 and amends arts. 135, 168, 178, 181 and 184. It does not touch art. 7. Its preamble names the regulation as approved by decision 80 and amended by Brugel decision 136 of 17 June 2020; the articles decision 136 changed are not in the saved texts, and the topics it lists (detail studies and metering above 56 kVA, the per-kVA contribution, postponed or cancelled planned works, reductions for early payment) do not concern art. 7. The same preamble announces a thorough revision of the gas regulation. Brugel decision 414 of 20 October 2026 (archived) approves the amended and renumbered gas regulation and puts the amendments into force on 1 January 2027; its art. 1 names the electricity regulation by a slip, but its title, legal basis (art. 9 of the gas ordinance) and annex concern gas. Its publication in the Official Gazette is not archived.","A contractor who damages a gas pipe or smells gas on site should alert the DSO emergency service; the regulation does not itself set the caller's duty here (see the safety and works rules in other sources). 'II collabore' is an extraction artefact for 'Il collabore'.","LR5 improvement 2026-12-25: split into lk-ce253569-d9cd-46c4-b1f6-beac1690f912 (art. 7, first paragraph / art. 1.8, first paragraph: two-hour on-site and repair duty after an unplanned interruption) and lk-a4423e8e-6f8a-42ba-811e-7cf7d156fd53 (art. 7, second paragraph / art. 1.8, second paragraph: 24-hour emergency service and as-quickly-as-possible response to risk situations, gas smells and leaks) after a blind Opus initial review (claude-w25-rev-a, package lp-c13cbf320d3188094ddd860b) found the record compound. The original text is kept for history.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-01-01","evidenceIds":["e3"],"note":"Brugel decision 80, which approves the 2018 gas regulation, enters into force on 1 January 2019. Which gas articles Brugel decision 136 of 17 June 2020 changed is not archived, but art. 7 and the text from 1 January 2027 state the same rule. The 2014 regulation may have contained it earlier."},"applicationUntil":{"status":"OPEN_ENDED","note":"The rule continues after 31 December 2026 as art. 1.8 of the regulation as amended by Brugel decision 414. No end date in that text; later amendments not checked."},"verifiedOn":"2026-12-24"},"lifecycle":{"state":"SPLIT","reason":"Compound record joining the two paragraphs of art. 7 of the 2018 Brussels gas technical regulation (art. 1.8 from 1 January 2027), which have different triggers and timing: the two-hour on-site and repair duty after an unplanned interruption, and the 24-hour emergency service with an as-quickly-as-possible response to risk situations, gas smells and leaks. A blind Opus initial review (claude-w25-rev-a, package lp-c13cbf320d3188094ddd860b) asked for the split. Original meaning and history are kept.","successorIds":["lk-ce253569-d9cd-46c4-b1f6-beac1690f912","lk-a4423e8e-6f8a-42ba-811e-7cf7d156fd53"]}}
```

## lk-2ae0ca5f-3c23-4aab-b70d-02da76ec9170

- inputSha256: `a7d09fdfebb4a4195b33a82bfa6abac2016df0db9083965200d32ad4d331df21`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-e3a5f79baf5c9e7e478f5bfe (context), flemish-energy-decree-2009/p-9c18a48977803fd916414ca1 (cited), flemish-energy-decree-2009/p-99e5af68e6edc6cf584259e7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2ae0ca5f-3c23-4aab-b70d-02da76ec9170","kind":"deadline","title":"Energy Decree art. 13.4.7/1, § 2 (version from 21 March 2026): within thirty days after service of the VEKA decision, the EPB reporter concerned may appeal to the minister by registered letter with acknowledgement of receipt and may ask to be heard; the minister or delegate decides within thirty days from receipt of the appeal, failing which the appeal is deemed granted","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-9c18a48977803fd916414ca1","versionId":"1540877","versionStart":"2026-03-21","quote":"§ 2. Binnen een termijn van dertig dagen na de betekening van de beslissing van het VEKA, kan de betrokken verslaggever bij wege van aangetekend schrijven met ontvangstbewijs beroep aantekenen bij de minister. De verslaggever kan vragen om gehoord te worden."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-9c18a48977803fd916414ca1","versionId":"1540877","versionStart":"2026-03-21","quote":"De minister of zijn gemachtigde neemt een beslissing binnen een termijn van dertig dagen, die ingaat op de dag waarop het beroep is ontvangen."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-9c18a48977803fd916414ca1","versionId":"1540877","versionStart":"2026-03-21","quote":"Als de minister of zijn gemachtigde zijn beslissing niet heeft betekend binnen de in het vorige lid bepaalde termijn, wordt ervan uitgegaan dat het beroep werd ingewilligd."}],"actor":{"text":"The EPB reporter (verslaggever) concerned by a VEKA decision, as appellant; the minister or the minister's delegate, as the authority deciding the appeal.","evidenceIds":["e1","e2"]},"action":{"text":"The reporter concerned may appeal against the VEKA decision to the minister by registered letter with acknowledgement of receipt, and may ask to be heard. The minister or delegate decides on the appeal.","evidenceIds":["e1","e2"]},"timing":[{"text":"Appeal within thirty days after service (betekening) of the VEKA decision. The minister or delegate decides within thirty days, starting on the day the appeal is received; if no decision is served within that period, the appeal is deemed granted.","evidenceIds":["e1","e2","e3"]}],"limitations":["LR5 improvement 2026-12-25: split from lk-8748ce22-93c8-4aee-b9c3-362b725f28fc, which the Opus final reviews claude-w25-rev-a and claude-w25-rev-b (package lp-b1596bb418c51c2d51979892) found joined independently amendable rules of Energy Decree art. 13.4.7/1. Successors: lk-8a4d1789-3d32-43f0-b17a-0ff527914e45 (§ 1, first paragraph: examination after repeated errors), lk-8bfdafae-308a-4750-ae2c-90497422f201 (§ 1, second paragraph, first sentence: suspension or withdrawal), lk-7ba40caa-ce46-4e5f-b210-a2e85e4b930c (§ 1, second paragraph, second sentence, and fourth paragraph: Flemish Government powers on lifting a suspension) and lk-2ae0ca5f-3c23-4aab-b70d-02da76ec9170 (§ 2: appeal to the minister). Quotations copied from the original and re-checked against the archived text.","§ 2 speaks of 'de beslissing van het VEKA' without naming the decisions; the decisions VEKA takes under § 1 of the same article are those of lk-8a4d1789-3d32-43f0-b17a-0ff527914e45 and lk-8bfdafae-308a-4750-ae2c-90497422f201, and whether § 2 also covers other VEKA decisions is not stated (UNKNOWN). Whether an appeal suspends the decision is not stated in the text (UNKNOWN).","The amending decrees behind the art. 13.4.7/1 version from 21 March 2026 are not archived, so their transitional rules were not read.","The addressee is the recognised reporter, not the contractor. Do not apply this record to ordinary construction contractors.","Independent review required. No executable rule; empty collections do not imply absence."],"relationships":[{"type":"SPLIT_FROM","target":"lk-8748ce22-93c8-4aee-b9c3-362b725f28fc","evidenceIds":["e1"],"note":"Atomic successor: Energy Decree art. 13.4.7/1, § 2 (appeal to the minister, deemed grant)."}]}
```

## lk-3d38da12-216b-43ac-a14b-b5a1a24fc5aa

- inputSha256: `bdfbf1ffaa15aa2284afdd133a1193d902bd7ca6b032108d0ad722ae6241e5aa`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-eead70fd32cd38618467da73 (context), flemish-energy-decree-2010/p-35c601bef69a7465d227c02c (cited), flemish-energy-decree-2010/p-d2a82d8e0bbec70cb039787d (context), flemish-energy-decree-2010/p-644e6de45eb2fe5f5dbd8c2b (context), flemish-energy-decree-2010/p-a154499f549e6c2870b58841 (cited), flemish-energy-decree-2010/p-161b068f659f8e363058334a (context), flemish-energy-climate-various-provisions-2025-12-12/p-3dfa227e31436680289dd11d (context), flemish-energy-climate-various-provisions-2025-12-12/p-0bafbd0b0b0c446002e9ae33 (cited), flemish-energy-climate-various-provisions-2025-12-12/p-17440bc8eb374562e995c464 (context), flemish-energy-decree-2010/p-420367dbc8bcbb7c3f64894a (context), flemish-energy-decree-2010/p-526ebff5237d81539f6cb1ae (cited), flemish-energy-decree-2010/p-715b52d951325de4ee08a2e6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3d38da12-216b-43ac-a14b-b5a1a24fc5aa","kind":"deadline","title":"Energiebesluit art. 6.7.8, § 1, first, sixth and seventh paragraphs (version from 16 April 2026): for a public organisation that is the sole owner, emphyteutic lessee or holder of a building right, solar panels must be in service by 1 April 2026 on buildings connected to an offtake point with a gross electricity offtake of more than 250 MWh in calendar year 2021 or 2022, by 1 January of the fourth calendar year after a first exceedance of 250 MWh from 2023, and by 1 January of the fourth calendar year after an exceedance of 100 MWh from 2026, subject to 10% average-consumption exemptions; several such public organisations are bound jointly and severally","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-35c601bef69a7465d227c02c","versionId":"1536390","versionStart":"2026-04-16","quote":"Uiterlijk op 1 april 2026 worden fotovoltaïsche zonnepanelen in dienst genomen op de gebouwen die aangesloten zijn op een afnamepunt met een afgenomen brutohoeveelheid elektriciteit van meer dan 250 MWh tijdens het kalenderjaar 2021 of het kalenderjaar 2022."},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-35c601bef69a7465d227c02c","versionId":"1536390","versionStart":"2026-04-16","quote":"Als op een afnamepunt de brutohoeveelheid elektriciteit pas vanaf het kalenderjaar 2023 meer dan 250 MWh bedraagt, worden uiterlijk op 1 januari van het vierde kalenderjaar dat volgt op het kalenderjaar waarin de afgenomen bruto hoeveelheid elektriciteit op een afnamepunt 250 MWh overschrijdt, fotovoltaïsche zonnepanelen in dienst genomen."},{"id":"e3","sourceId":"flemish-energy-decree-2010","passageId":"p-35c601bef69a7465d227c02c","versionId":"1536390","versionStart":"2026-04-16","quote":"Als op een afnamepunt de afgenomen brutohoeveelheid elektriciteit vanaf het kalenderjaar 2026 meer dan 100 MWh bedraagt, worden uiterlijk op 1 januari van het vierde kalenderjaar dat volgt op het kalenderjaar waarin de afgenomen brutohoeveelheid elektriciteit op een afnamepunt 100 MWh overschrijdt, fotovoltaïsche zonnepanelen in dienst genomen."},{"id":"e4","sourceId":"flemish-energy-decree-2010","passageId":"p-35c601bef69a7465d227c02c","versionId":"1536390","versionStart":"2026-04-16","quote":"De verplichting, vermeld in het eerste en tweede lid, is niet van toepassing als het gemiddelde elektriciteitsverbruik van de drie voorafgaande kalenderjaren op het afnamepunt meer dan 10% lager is dan 250 MWh."},{"id":"e5","sourceId":"flemish-energy-decree-2010","passageId":"p-35c601bef69a7465d227c02c","versionId":"1536390","versionStart":"2026-04-16","quote":"Als op een afnamepunt de afgenomen brutohoeveelheid elektriciteit vanaf het kalenderjaar 2026 meer dan 100 MWh bedraagt, is de verplichting om uiterlijk op 1 januari van het vierde kalenderjaar dat volgt op het kalenderjaar waarin het elektriciteitsverbruik op een afnamepunt 100 MWh overschrijdt, fotovoltaïsche zonnepanelen in dienst te nemen, niet van toepassing als het gemiddelde elektriciteitsverbruik van de drie kalenderjaren voorafgaand aan het kalenderjaar waarin de drempel, vermeld in het eerste lid, voor het eerst werd overschreden, op het afnamepunt meer dan 10% lager is dan 100 MWh."},{"id":"e6","sourceId":"flemish-energy-decree-2010","passageId":"p-35c601bef69a7465d227c02c","versionId":"1536390","versionStart":"2026-04-16","quote":"In afwijking van dit lid blijft de verplichting vermeld, in het eerste lid en tweede lid, van toepassing als er in minstens één van de drie kalenderjaren voorafgaand aan het kalenderjaar waarin de drempel, vermeld in het eerste lid, voor het eerst werd overschreden, op het afnamepunt geen elektriciteitsverbruik is."},{"id":"e7","sourceId":"flemish-energy-decree-2010","passageId":"p-35c601bef69a7465d227c02c","versionId":"1536390","versionStart":"2026-04-16","quote":"De verplichting, vermeld in het eerste en tweede lid, wordt opgelegd aan de publieke organisatie die respectievelijk de enige eigenaar, erfpachter of opstalhouder van de gebouwen is. Als meerdere publieke organisaties enige eigenaars, erfpachters of opstalhouders zijn van de gebouwen zijn ze in solidum ertoe gehouden om aan de verplichting te voldoen."},{"id":"e8","sourceId":"flemish-energy-decree-2010","passageId":"p-a154499f549e6c2870b58841","versionId":"1471367","versionStart":"2023-06-24","quote":"In afwijking van artikel 6.7.2 tot en met 6.7.5 gelden de bepalingen in deze afdeling voor publieke organisaties als vermeld in artikel 7.7.3, §1, derde lid, van het Energiedecreet van 8 mei 2009, die de enige eigenaars, erfpachters of opstalhouders zijn van de gebouwen achter het afnamepunt, vermeld in artikel 6.7.7, eerste lid."},{"id":"e9","sourceId":"flemish-energy-climate-various-provisions-2025-12-12","passageId":"p-0bafbd0b0b0c446002e9ae33","quote":"In artikel 6.7.8 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 17 februari 2023 en gewijzigd bij de besluiten van de Vlaamse Regering van 16 juni 2023, 3 mei 2024 en 2 mei 2025, worden de volgende wijzigingen aangebracht:"},{"id":"e10","sourceId":"flemish-energy-climate-various-provisions-2025-12-12","passageId":"p-0bafbd0b0b0c446002e9ae33","quote":"2° in paragraaf 1, zesde lid worden de woorden “voorafgaande kalenderjaren” telkens vervangen door de zinsnede “kalenderjaren voorafgaand aan het kalenderjaar waarin de drempel, vermeld in het eerste lid, voor het eerst werd overschreden,”;"},{"id":"e11","sourceId":"flemish-energy-decree-2010","passageId":"p-526ebff5237d81539f6cb1ae","versionId":"1536382","versionStart":"2026-01-08","quote":"Voor de toepassing van dit hoofdstuk wordt als datum van indienstname van de installatie de datum bedoeld van de ontvankelijke en volledig verklaarde aanmelding van de operationele installatie aan de elektriciteitsnetbeheerder, aan de beheerder van het plaatselijk vervoersnet van elektriciteit, aan de elektriciteitstransmissienetbeheerder, aan de beheerder van gesloten distributienetten en aan de beheerders van de netten, vermeld in artikel 2, 41° en 42°, van de federale Elektriciteitswet."},{"id":"e12","sourceId":"flemish-energy-decree-2010","passageId":"p-526ebff5237d81539f6cb1ae","versionId":"1536382","versionStart":"2026-01-08","quote":"Als de aanmelding zoals vermeld in dit lid, niet vereist is, geldt de datum van indienstname vermeld op de ontvankelijke melding aan de VREG als de datum van de indienstname van de installatie."}],"actor":{"text":"A public organisation under Energy Decree art. 7.7.3, § 1, third paragraph, that is the sole owner, sole emphyteutic lessee (erfpachter) or sole holder of a building right (opstalhouder) of the buildings behind the offtake point; several public organisations that together are the sole holders are bound jointly and severally (in solidum).","evidenceIds":["e7","e8"]},"action":{"text":"Have photovoltaic solar panels in service on the buildings connected to an offtake point (afnamepunt) whose gross electricity offtake exceeds the applicable threshold.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Thresholds per offtake point, each a strict exceedance: more than 250 MWh in calendar year 2021 or 2022; first more than 250 MWh from calendar year 2023; more than 100 MWh from calendar year 2026.","evidenceIds":["e1","e2","e3"]}],"exceptions":[{"text":"250 MWh cohorts: the obligation does not apply if the average electricity consumption at the offtake point over the three calendar years before the calendar year in which the threshold of the first paragraph was first exceeded is more than 10% below 250 MWh. The Codex consolidation still reads 'the three preceding calendar years' in this sentence (e4), but art. 50, 2° of the Flemish Government decree of 12 December 2025 replaces the words 'voorafgaande kalenderjaren' in art. 6.7.8, § 1, sixth paragraph, each time ('telkens') by 'kalenderjaren voorafgaand aan het kalenderjaar waarin de drempel, vermeld in het eerste lid, voor het eerst werd overschreden'; this record follows the amending act. 100 MWh cohort from 2026: the obligation does not apply if the average consumption of the three calendar years before the year in which the threshold was first exceeded is more than 10% below 100 MWh. In both cases it still applies if in at least one of the three calendar years before the year of first exceedance there was no electricity consumption at the offtake point.","evidenceIds":["e4","e5","e6","e9","e10"]}],"timing":[{"text":"More than 250 MWh in 2021 or 2022: in service by 1 April 2026. First more than 250 MWh from 2023: by 1 January of the fourth calendar year after the year of exceedance. More than 100 MWh from 2026: by 1 January of the fourth calendar year after the year in which 100 MWh is exceeded. How the 100 MWh cohort relates to an offtake point that already exceeded 250 MWh (for example whether a deadline already running changes) is not stated in the text and is UNKNOWN.","evidenceIds":["e1","e2","e3"]},{"text":"When panels count as in service (Energiebesluit art. 6.7.1, third paragraph, version from 8 January 2026): the date of the admissible and declared-complete notification of the operational installation to the electricity distribution system operator or the other network operators listed; where that notification is not required, the date of entry into service stated on the admissible notification to the VREG.","evidenceIds":["e11","e12"]}],"limitations":["LR5 improvement 2026-12-24: split from lk-9d3139a2-6af2-41df-b9e0-57b037c4f972, which the Opus initial reviews claude-w25-rev-a and claude-w25-rev-b (package lp-ade25fb89094ce3583c34134) found joined the Energy Decree art. 7.7.3, § 1 enabling power with the separate Energiebesluit deadlines of art. 6.7.3, § 1 and art. 6.7.8, § 1; the GPT-6.2 review chatgpt-p1-011-20261214-review (package lp-8c2642b5dfbeffa2bbfd0cad) asked for the version question and the full public right-holder scope. Quotations re-checked against the archived text. This record states art. 6.7.8, § 1, first, sixth and seventh paragraphs; the statutory thresholds are lk-10885ed8-e295-4d8f-9338-c00a6656ca4d and the general deadlines are lk-07983445-3234-4059-8f52-dec13f724d77.","LR5 improvement 2026-12-25: after the Opus final review claude-w25-rev-a (package lp-b1596bb418c51c2d51979892), the 250 MWh exemption no longer says the text leaves the reference years open: art. 50, 2° of the archived Flemish Government decree of 12 December 2025 replaces 'voorafgaande kalenderjaren' each time in art. 6.7.8, § 1, sixth paragraph, while the Codex consolidations (version 1536390 and the consolidation valid on 7 January 2027) show that replacement only in the later sentences of that paragraph; the amending act is followed. Art. 95 of that decree leaves only art. 50, 4° to a ministerial date and states no separate date for art. 50, 2°; the archived Codex rendering of art. 50 shows no dates, so the exact date from which the replacement applies is not stated in the archived text (UNKNOWN). Whether a later, unarchived amendment changed this sentence again is UNKNOWN. The art. 6.7.1, third paragraph, in-service date is added as timing. Quotations re-checked against the archived text.","Energiebesluit arts. 6.7.3 and 6.7.8 are archived only in the versions in force from 16 April 2026 (Codex 1536384 and 1536390); no future version is archived. The version in force on 1 April 2026, the first deadline, is not archived, so whether it set the same deadline and thresholds is UNKNOWN; do not use this record to judge compliance on dates before 16 April 2026.","Scope: art. 6.7.6 (lk-9934b851-0df1-4f09-87f4-30d6aff14bdf) applies this section, instead of arts. 6.7.2 to 6.7.5, only to public organisations that are the sole owners, emphyteutic lessees or holders of a building right; where a public organisation shares the buildings with a non-public holder, the general rule (lk-07983445-3234-4059-8f52-dec13f724d77) is the one to check.","Not stated here: the second paragraph (new deadline when the roof area at the offtake point grows or changes; threshold lowered to 100 MWh from 2026), the third to fifth paragraphs (ways and locations), the eighth paragraph (insolvency and the art. 6.7.10, § 2/2 deferral), § 2 (peak power) and the exceptions and deferrals of arts. 6.7.10 and 6.7.10/1. Art. 6.7.10/1 § 1 has materially different public-sector eligibility and start-percentage formulations; that interpretation stays UNKNOWN pending authoritative clarification.","Research proposition, not validated. Empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-9d3139a2-6af2-41df-b9e0-57b037c4f972","evidenceIds":["e1"],"note":"Atomic successor: Energiebesluit art. 6.7.8, § 1 (public organisations as sole right holders, 250 MWh and 100 MWh cohorts)."}]}
```

## lk-57124d01-35b5-4919-ace4-8ce71e59cd3c

- inputSha256: `3872b610e883c9930211e5f56a37ffbd61be1ba0286dd4ada4d8e349541562ff`
- dependencyDigests: `{}`
- passages: brugel-decision-80-2018-technical-regulations/p-e98c0163195fdbcba07082a6 (context), brugel-decision-80-2018-technical-regulations/p-1b4ee9cd204f33ea49e46b94 (cited), brugel-decision-80-2018-technical-regulations/p-ffeb0dbab0d0e0ebd6a1e758 (cited), brugel-decision-80-2018-technical-regulations/p-bc4404874dcf459d59b535dd (cited), brugel-decision-80-2018-technical-regulations/p-f89ca107fab35ddba7f7a690 (context), brugel-decision-80-2018-technical-regulations/p-e83d7af180d2ea28ffea27a5 (context), brugel-decision-80-2018-technical-regulations/p-778c791d4d126a4f8f1c2787 (cited), brugel-decision-80-2018-technical-regulations/p-f5aa9faef98bccd34f70c626 (context), brugel-decision-80-2018-technical-regulations/p-83411fce9b3f65aea7fe6e69 (context), brugel-decision-80-2018-technical-regulations/p-7a95581f99253ed223ead086 (cited), brugel-decision-80-2018-technical-regulations/p-3143b2b453878a0263d8f9b0 (context), brugel-decision-414-2026-gas-technical-regulation/p-6a9fbdee04caf202bd029c85 (context), brugel-decision-414-2026-gas-technical-regulation/p-6acbe183a7517c0dae80a5be (cited), brugel-decision-414-2026-gas-technical-regulation/p-a87914c3f2f3146b8bdbbb94 (context), brugel-decision-414-2026-gas-technical-regulation/p-fce3f3215428000e04372440 (context), brugel-decision-414-2026-gas-technical-regulation/p-f0e214cfe05a52db9226ac60 (cited), brugel-decision-414-2026-gas-technical-regulation/p-f4498d7dbfce2de37f2d46d7 (cited), brugel-decision-414-2026-gas-technical-regulation/p-9d4881e2e1f129223824745f (cited), brugel-decision-414-2026-gas-technical-regulation/p-c243553d4e83bef0043e86d7 (context), brugel-decision-414-2026-gas-technical-regulation/p-9dd242c622cfa265d8f16fab (context), brugel-decision-414-2026-gas-technical-regulation/p-898987424591c7b0b576d7a3 (cited), brugel-decision-414-2026-gas-technical-regulation/p-11fea4c3c713d35be8df5617 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-57124d01-35b5-4919-ace4-8ce71e59cd3c","kind":"obligation","title":"Brussels gas distribution technical regulation (Brugel decision 80, 2018, annex B) arts. 2 § 2, 33°, 65 and 66, from 1 January 2027 arts. 1.2 § 2, 35°, 3.19 and 3.20 (Brugel decision 414) with the same substance: every gas connection and user installation must comply with the legal and regulatory provisions, in particular the RGPT and the Codex on well-being at work, and the applicable NBN standards for natural-gas installations (such as NBN D 51-003 and D 51-004 with ventilation and flue standards); before an access point is put into service the network user gives the DSO proof that its installations comply, by a report of an authorised installer (installer authorised under the rules of the authorisation council of Synergrid, installer federations and federal ministers) or of an approved inspection body","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46"],"evidence":[{"id":"e1","sourceId":"brugel-decision-80-2018-technical-regulations","passageId":"p-1b4ee9cd204f33ea49e46b94","quote":"Art. 65. Tout raccordement, ainsi que toute installation de l'utilisateur du réseau de\ndistribution, doit répondre aux dispositions légales et réglementaires, notamment celles définies dans\nle RGPT et le \" Codex pour le bien-être au travail \" ainsi qu'aux normes NBN applicables aux\ninstallations de gaz naturel."},{"id":"e2","sourceId":"brugel-decision-80-2018-technical-regulations","passageId":"p-bc4404874dcf459d59b535dd","quote":"§2. Avant la mise en service d'un point d'accès, l'utilisateur du réseau de distribution fournit au\ngestionnaire du réseau de distribution la preuve que ses installations répondent aux obligations légales\nou réglementaires applicables.\nCette preuve doit être apportée par un rapport d'un installateur habilité ou d'un organisme de contrôle\nagréé."},{"id":"e3","sourceId":"brugel-decision-80-2018-technical-regulations","passageId":"p-778c791d4d126a4f8f1c2787","quote":"33°) Installateur habilité : l'installateur qui est habilité conformément au règlement établi par le\nConseil de l'habilitation, compose de représentants de Synergrid, des organisations professionnelles\nreprésentant les installateurs d'équipements utilisant le gaz naturel et des ministres ou secrétaires\nd'Etat fédéraux ayant l'Energie et la Protection de la consommation dans leurs compétences ;"},{"id":"e4","sourceId":"brugel-decision-80-2018-technical-regulations","passageId":"p-ffeb0dbab0d0e0ebd6a1e758","quote":"Art. 66. Les installations de l'utilisateur du réseau de distribution, les appareils d'utilisation au\ngaz naturel, ainsi que le placement et le raccordement de ces appareils, sont soumis aux normes\nnationales et internationales, légales et réglementaires en vigueur au moment du placement ou du\nraccordement, et notamment les normes NBN D 51-003 \" installations alimentées en gaz combustible\nplus léger que l'air distribué par canalisation \" et NBN D 51-004"},{"id":"e5","sourceId":"brugel-decision-80-2018-technical-regulations","passageId":"p-7a95581f99253ed223ead086","quote":"La présente décision entre en vigueur le 1er janvier 2019, à l’exception de l’article 267ter du\nrèglement technique électricité, qui entrera en vigueur à une date décidée par BRUGEL."},{"id":"e6","sourceId":"brugel-decision-414-2026-gas-technical-regulation","passageId":"p-6acbe183a7517c0dae80a5be","quote":"Article 2. Que les modifications du règlement technique entrent en vigueur au 1er janvier 2027."},{"id":"e7","sourceId":"brugel-decision-414-2026-gas-technical-regulation","passageId":"p-f0e214cfe05a52db9226ac60","quote":"Art. 3.19. Tout raccordement, ainsi que toute installation de l'utilisateur du réseau, doivent\nrépondre aux dispositions légales et réglementaires, notamment celles définies dans le RGPT et le \"\nCodex pour le bien-être au travail \" ainsi qu'aux normes NBN applicables aux installations de gaz\nnaturel."},{"id":"e8","sourceId":"brugel-decision-414-2026-gas-technical-regulation","passageId":"p-f4498d7dbfce2de37f2d46d7","quote":"Art. 3.20. Les installations de l'utilisateur du réseau, les appareils d'utilisation au gaz naturel,\nainsi que le placement et le raccordement de ces appareils, sont soumis aux normes nationales et\ninternationales, légales et réglementaires en vigueur au moment du placement ou du raccordement,"},{"id":"e9","sourceId":"brugel-decision-414-2026-gas-technical-regulation","passageId":"p-9d4881e2e1f129223824745f","quote":"§2. Avant la mise en service d'un point d'accès, l'utilisateur du réseau fournit au gestionnaire du réseau\nde distribution la preuve que ses installations répondent aux obligations légales ou réglementaires\napplicables.\nCette preuve doit être apportée par un rapport d'un installateur habilité ou d'un organisme de contrôle\nagréé."},{"id":"e10","sourceId":"brugel-decision-414-2026-gas-technical-regulation","passageId":"p-898987424591c7b0b576d7a3","quote":"35°) Installateur habilité : l'installateur qui est habilité conformément au règlement établi par le\nConseil de l'habilitation,"}],"actor":{"text":"Network user whose gas installation is to be put into service, and the gas installer (authorised installer) or inspection body providing the report.","evidenceIds":["e2","e3"]},"action":{"text":"Supply the DSO, before the access point is put into service, with a conformity report by an authorised installer or an approved inspection body.","evidenceIds":["e2"]},"conditions":[{"text":"Installations, appliances and their placing and connection meet the standards in force when placed or connected, notably NBN D 51-003 and NBN D 51-004.","evidenceIds":["e1","e4"]},{"text":"'Authorised installer' means one authorised under the rules of the authorisation council made up of Synergrid, installer professional organisations and the competent federal ministers.","evidenceIds":["e3"]}],"timing":[{"text":"Before the access point is put into service.","evidenceIds":["e2"]},{"text":"Until 31 December 2026 the rule is arts. 2 § 2, 33°, 65 and 66 of the 2018 regulation. From 1 January 2027 it is arts. 1.2 § 2, 35°, 3.19 and 3.20 of the amended regulation (Brugel decision 414, art. 2); only the numbering and some terms change.","evidenceIds":["e6","e7","e8","e9","e10"]}],"limitations":["Brugel decision 80 of 5 December 2018 (PDF, SHA-256 89ec6a19…, extracted with gaps), annex B: gas distribution technical regulation for the Brussels-Capital Region, in force from 1 January 2019 according to the decision. Brugel decision 260 of 21 February 2024 approved a modification of this gas technical regulation in force from 1 April 2024 (source brugel-decision-260-2024-gas-technical-regulation-gazette, whose extracted text is largely unreadable). The saved amending proposal (source sibelga-gas-technical-regulation-proposal-2024) calls it a limited modification and changes arts. 9 to 9sexies, 22bis, 135, 168, 178, 180bis, 181, 184, 208 to 208ter, 221, 222 and 222bis, none of them cited here; whether the approved text matches that proposal, and which articles Brugel decision 136 of 17 June 2020 changed, were not verified. Brugel decision 414 of 20 October 2026 (archived) approves the amended and renumbered gas regulation and puts the amendments into force on 1 January 2027; its art. 1 names the electricity regulation by a slip, but its title, legal basis (art. 9 of the gas ordinance) and annex concern gas. Its publication in the Official Gazette is not archived.","Art. 66 § 1 continues with the ventilation and flue-gas standards NBN D 51-001, NBN B 61-001 and B 61-002 and the DSO's particular technical conditions (not all quoted). The text from 1 January 2027 keeps the report requirement (art. 3.20 § 2).","For a heating installer, Flie may store the report reference and date as the company's own record; it must not present it as DSO acceptance.","LR5 improvement 2026-12-25: split into lk-1e2267b6-65d2-4e31-8b07-31e83016d792 (arts. 65 and 66, first paragraph / arts. 3.19 and 3.20, first paragraph: compliance of connections and user installations, with the existing-installation derogation) and lk-ca489ba9-afa1-4720-92de-d79b380b06d5 (art. 66 § 2 / art. 3.20 § 2: proof of conformity before an access point is put into service) after two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-c13cbf320d3188094ddd860b) found the record compound. The original text is kept for history.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-01-01","evidenceIds":["e5"],"note":"Brugel decision 80, which approves the 2018 gas regulation, enters into force on 1 January 2019. Which gas articles Brugel decision 136 of 17 June 2020 changed is not archived, but arts. 2 § 2, 33°, 65 and 66 and the text from 1 January 2027 state the same rule. The 2014 regulation may have contained it earlier."},"applicationUntil":{"status":"OPEN_ENDED","note":"The rule continues after 31 December 2026 as arts. 1.2 § 2, 35°, 3.19 and 3.20 of the regulation as amended by Brugel decision 414. No end date in that text; later amendments not checked."},"verifiedOn":"2026-12-24"},"lifecycle":{"state":"SPLIT","reason":"Compound record joining the standing duty that connections and user installations comply with the legal provisions and NBN standards (arts. 65 and 66, first paragraph, from 2027 arts. 3.19 and 3.20, first paragraph) and the network user's one-off duty to prove conformity by a report before an access point is put into service (art. 66 § 2, from 2027 art. 3.20 § 2), which differ in actor, trigger and timing. Two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-c13cbf320d3188094ddd860b) asked for the split. Original meaning and history are kept.","successorIds":["lk-1e2267b6-65d2-4e31-8b07-31e83016d792","lk-ca489ba9-afa1-4720-92de-d79b380b06d5"]}}
```

## lk-7ba40caa-ce46-4e5f-b210-a2e85e4b930c

- inputSha256: `5576ae5399545aed23ee4c92919780e65d54e60c991d7647d749549150d59950`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-794cdb4818d644fb950addef (context), flemish-energy-decree-2009/p-e3a5f79baf5c9e7e478f5bfe (cited), flemish-energy-decree-2009/p-9c18a48977803fd916414ca1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7ba40caa-ce46-4e5f-b210-a2e85e4b930c","kind":"reference","title":"Energy Decree art. 13.4.7/1, § 1, second paragraph, second sentence, and fourth paragraph (version from 21 March 2026): the Flemish Government may set the cases in which a suspended EPB reporter must pass an examination organised by or for VEKA before the suspension is lifted, and may attach additional conditions to lifting a suspension","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-e3a5f79baf5c9e7e478f5bfe","versionId":"1540877","versionStart":"2026-03-21","quote":"De Vlaamse Regering kan de gevallen bepalen waarbij vooraleer de schorsing van een verslaggever wordt opgeheven, hij dient te slagen voor een door of namens het VEKA georganiseerd examen."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-e3a5f79baf5c9e7e478f5bfe","versionId":"1540877","versionStart":"2026-03-21","quote":"De Vlaamse Regering kan bijkomende voorwaarden koppelen aan de opheffing van een schorsing."}],"actor":{"text":"The Flemish Government (delegated power), as to suspended EPB reporters (verslaggevers).","evidenceIds":["e1","e2"]},"action":{"text":"The Flemish Government may determine the cases in which, before the suspension of a reporter is lifted, the reporter must pass an examination organised by or on behalf of VEKA, and may attach additional conditions to the lifting of a suspension.","evidenceIds":["e1","e2"]},"limitations":["LR5 improvement 2026-12-25: split from lk-8748ce22-93c8-4aee-b9c3-362b725f28fc, which the Opus final reviews claude-w25-rev-a and claude-w25-rev-b (package lp-b1596bb418c51c2d51979892) found joined independently amendable rules of Energy Decree art. 13.4.7/1. Successors: lk-8a4d1789-3d32-43f0-b17a-0ff527914e45 (§ 1, first paragraph: examination after repeated errors), lk-8bfdafae-308a-4750-ae2c-90497422f201 (§ 1, second paragraph, first sentence: suspension or withdrawal), lk-7ba40caa-ce46-4e5f-b210-a2e85e4b930c (§ 1, second paragraph, second sentence, and fourth paragraph: Flemish Government powers on lifting a suspension) and lk-2ae0ca5f-3c23-4aab-b70d-02da76ec9170 (§ 2: appeal to the minister). Quotations copied from the original and re-checked against the archived text.","This is an enabling power; whether and how the Flemish Government has used it was not read (the Energiebesluit provisions on reporters were not read for this record), so the cases and conditions are UNKNOWN. The text speaks of 'de schorsing van een verslaggever' without naming which suspensions; the suspensions provided in § 1 are those of lk-8a4d1789-3d32-43f0-b17a-0ff527914e45 and lk-8bfdafae-308a-4750-ae2c-90497422f201. The appeal is lk-2ae0ca5f-3c23-4aab-b70d-02da76ec9170.","The amending decrees behind the art. 13.4.7/1 version from 21 March 2026 are not archived, so their transitional rules were not read.","The addressee is the recognised reporter, not the contractor: art. 11.1.6/1, § 1 makes the reporter function incompatible with the profession of contractor. Do not apply this record to ordinary construction contractors.","Independent review required. No executable rule; empty collections do not imply absence."],"relationships":[{"type":"SPLIT_FROM","target":"lk-8748ce22-93c8-4aee-b9c3-362b725f28fc","evidenceIds":["e1"],"note":"Atomic successor: Energy Decree art. 13.4.7/1, § 1, second paragraph, second sentence, and fourth paragraph (Flemish Government powers on lifting a suspension)."}]}
```

## lk-8748ce22-93c8-4aee-b9c3-362b725f28fc

- inputSha256: `36fa4dfed8cf79c7c0f0e3c29546d4a5e99498bdb40ba4275782c83267b09f33`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-794cdb4818d644fb950addef (context), flemish-energy-decree-2009/p-e3a5f79baf5c9e7e478f5bfe (cited), flemish-energy-decree-2009/p-9c18a48977803fd916414ca1 (cited), flemish-energy-decree-2009/p-e4ac82810b81b45132459c17 (context), flemish-energy-decree-2009/p-5ab220046569b68baec21c40 (cited), flemish-energy-decree-2009/p-0dd8b0c7c5e81b22011767ca (context), flemish-energy-decree-2009/p-99e5af68e6edc6cf584259e7 (context), flemish-energy-decree-2009/p-65fa56880ba1193199e5d133 (context), flemish-energy-decree-2009/p-ce289a8c65f644aa07002043 (cited), flemish-energy-decree-2009/p-f3e3270558aba6e7250f0ec6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8748ce22-93c8-4aee-b9c3-362b725f28fc","kind":"reference","title":"EPB reporter examination and recognition sanctions","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-e3a5f79baf5c9e7e478f5bfe","versionId":"1540877","versionStart":"2026-03-21","quote":"§ 1. Onverminderd artikel 13.4.7 kan het VEKA verslaggevers die herhaaldelijk fouten maken, verplichten om binnen een door het agentschap vastgestelde termijn te slagen voor een door of namens het agentschap georganiseerd examen. Verslaggevers die binnen deze termijn niet slagen voor dit examen, worden in hun activiteiten geschorst totdat zij alsnog slagen voor het examen."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-e3a5f79baf5c9e7e478f5bfe","versionId":"1540877","versionStart":"2026-03-21","quote":"Het VEKA kan tevens verslaggevers die blijk geven van kennelijke onbekwaamheid, die de erkenningsvoorwaarden niet naleven of die activiteiten uitvoeren die in strijd zijn met de bepalingen van artikel 11.1.6/1, § 1, tweede lid, schorsen in hun activiteiten, vermeld in dit decreet, voor een termijn die het VEKA zelf bepaalt, of de erkenning als verslaggever definitief intrekken. De Vlaamse Regering kan de gevallen bepalen waarbij vooraleer de schorsing van een verslaggever wordt opgeheven, hij dient te slagen voor een door of namens het VEKA georganiseerd examen."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-e3a5f79baf5c9e7e478f5bfe","versionId":"1540877","versionStart":"2026-03-21","quote":"Wanneer de verslaggever een rechtspersoon is, kan het VEKA de sanctie, vermeld in het eerste en tweede lid, opleggen aan één of meer van de natuurlijke personen, vermeld in artikel 1.1.3, 127°."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-e3a5f79baf5c9e7e478f5bfe","versionId":"1540877","versionStart":"2026-03-21","quote":"De Vlaamse Regering kan bijkomende voorwaarden koppelen aan de opheffing van een schorsing."},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-5ab220046569b68baec21c40","versionId":"1312298","versionStart":"2017-03-30","quote":"Die verslaggever vervult zijn opdracht onafhankelijk, objectief en neutraal ten aanzien van de aangifteplichtige. Tijdens het contact met de aangifteplichtige onthoudt hij zich ervan commerciële voorstellen te doen met betrekking tot energieleveringen aan het gebouw of met betrekking tot de te realiseren maatregelen om te voldoen aan de EPB-eisen. De functie van verslaggever is onverenigbaar met het beroep van aannemer. Ieder mandaat, iedere functie of activiteit, al dan niet bezoldigd, in dienst van een aannemingsbedrijf is dan ook verboden. De verslaggever mag de als onverenigbaar aangemerkte handelingen niet rechtstreeks en evenmin onrechtstreeks of met een tussenpersoon verrichten."},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-9c18a48977803fd916414ca1","versionId":"1540877","versionStart":"2026-03-21","quote":"§ 2. Binnen een termijn van dertig dagen na de betekening van de beslissing van het VEKA, kan de betrokken verslaggever bij wege van aangetekend schrijven met ontvangstbewijs beroep aantekenen bij de minister. De verslaggever kan vragen om gehoord te worden."},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-9c18a48977803fd916414ca1","versionId":"1540877","versionStart":"2026-03-21","quote":"De minister of zijn gemachtigde neemt een beslissing binnen een termijn van dertig dagen, die ingaat op de dag waarop het beroep is ontvangen."},{"id":"e8","sourceId":"flemish-energy-decree-2009","passageId":"p-9c18a48977803fd916414ca1","versionId":"1540877","versionStart":"2026-03-21","quote":"Als de minister of zijn gemachtigde zijn beslissing niet heeft betekend binnen de in het vorige lid bepaalde termijn, wordt ervan uitgegaan dat het beroep werd ingewilligd."},{"id":"e9","sourceId":"flemish-energy-decree-2009","passageId":"p-ce289a8c65f644aa07002043","versionId":"1547365","versionStart":"2026-08-13","quote":"127° verslaggever: de natuurlijke persoon of de rechtspersoon die in het kader van de energieprestatieregelgeving energieadvies aan de aangifteplichtige verstrekt en die instaat voor de decretaal verplichte rapporteringen, vermeld in titel XI, hoofdstuk I;"}],"actor":{"text":"EPB reporters (verslaggevers). Where the reporter is a legal person, VEKA may impose the sanction on one or more of 'de natuurlijke personen, vermeld in artikel 1.1.3, 127°'; the archived definition in art. 1.1.3, 127° (version from 13 August 2026, the only archived version) defines the reporter as a natural or legal person and lists no natural persons, so who those natural persons are is UNKNOWN.","evidenceIds":["e1","e3","e9"]},"action":{"text":"Article 13.4.7/1, § 1 lets VEKA, without prejudice to art. 13.4.7, require reporters who repeatedly make errors to pass an examination organised by or for VEKA within a period VEKA sets; a reporter who does not pass within that period is suspended until passing. VEKA may also suspend, for a period it sets, or permanently withdraw the recognition of reporters who show manifest incompetence, do not comply with the recognition conditions, or carry out activities contrary to art. 11.1.6/1, § 1, second paragraph. The Flemish Government may set cases in which a suspended reporter must pass an examination before the suspension is lifted, and may attach additional conditions to lifting a suspension.","evidenceIds":["e1","e2","e4","e5"]},"conditions":[{"text":"Art. 11.1.6/1, § 1, second paragraph, which the withdrawal ground refers to: the reporter performs the assignment independently, objectively and neutrally towards the declarant; makes no commercial proposals on energy supply to the building or on the measures to meet the EPB requirements; the function is incompatible with the profession of contractor, so any mandate, function or activity, paid or unpaid, in the service of a contracting firm is prohibited; and the reporter may not carry out the incompatible acts directly, indirectly or through an intermediary.","evidenceIds":["e5"]}],"timing":[{"text":"Appeal (art. 13.4.7/1, § 2): within thirty days after service (betekening) of VEKA's decision, the reporter may appeal to the minister by registered letter with acknowledgement of receipt and may ask to be heard. The minister or delegate decides within thirty days from the day the appeal is received; if no decision is served within that period, the appeal is deemed granted.","evidenceIds":["e6","e7","e8"]}],"limitations":["P1-011 package rq-fa5b756d52c7318f0a36359912d42929. Archived Codex versions beginning 21 March 2026; verify authentic current text and commencement.","LR5 improvement 2026-12-24: after the GPT-6.2 review chatgpt-p1-011-20261214-review (package lp-65da40f019b03f4cffed1424) and the Opus reviews claude-w25-rev-a and claude-w25-rev-b (package lp-ade25fb89094ce3583c34134), the actor now says that the natural persons named through art. 1.1.3, 127° cannot be identified from the archived definition (UNKNOWN), the art. 11.1.6/1, § 1, second paragraph incompatibilities are stated as a condition, and the § 2 appeal is added as timing. Quotations re-checked against the archived text.","Art. 1.1.3 is archived only in the version from 13 August 2026; earlier wordings of 127° and the amendment history of the cross-reference are not archived (UNKNOWN). Energiebesluit art. 11.2.8 (version from 20 July 2026) adds that a suspended reporter loses access to the energy-performance database except read access to their own start declarations and EPB declarations; it is not stated as a claim here. Recognition conditions in the Energiebesluit were not read for this record.","The addressee is the recognised reporter, not the contractor: art. 11.1.6/1, § 1 makes the reporter function incompatible with the profession of contractor. Do not apply this record to ordinary construction contractors.","Independent review required. No executable rule; empty collections do not imply absence.","LR5 improvement 2026-12-25: split into lk-8a4d1789-3d32-43f0-b17a-0ff527914e45 (§ 1, first paragraph: examination after repeated errors, with the legal-person rule), lk-8bfdafae-308a-4750-ae2c-90497422f201 (§ 1, second paragraph, first sentence: suspension or withdrawal with the art. 11.1.6/1 incompatibilities, with the legal-person rule), lk-7ba40caa-ce46-4e5f-b210-a2e85e4b930c (§ 1, second paragraph, second sentence, and fourth paragraph: Flemish Government powers on lifting a suspension) and lk-2ae0ca5f-3c23-4aab-b70d-02da76ec9170 (§ 2: appeal to the minister and deemed grant), each titled with article, paragraph and version. This record keeps its original meaning and history and is no longer the record to cite."],"lifecycle":{"state":"SPLIT","reason":"Compound record joining independently amendable rules of Energy Decree art. 13.4.7/1 with different triggers, actors and consequences (examination after repeated errors; suspension or withdrawal; Flemish Government powers on lifting a suspension; appeal to the minister); both Opus final reviews claude-w25-rev-a and claude-w25-rev-b (package lp-b1596bb418c51c2d51979892) asked for a split. Original meaning and history are kept.","successorIds":["lk-8a4d1789-3d32-43f0-b17a-0ff527914e45","lk-8bfdafae-308a-4750-ae2c-90497422f201","lk-7ba40caa-ce46-4e5f-b210-a2e85e4b930c","lk-2ae0ca5f-3c23-4aab-b70d-02da76ec9170"]}}
```

## lk-8a4d1789-3d32-43f0-b17a-0ff527914e45

- inputSha256: `ab66ea6ee1ba69292897305dcc7f677f25e589005604386da902dc8cb95de84d`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-794cdb4818d644fb950addef (context), flemish-energy-decree-2009/p-e3a5f79baf5c9e7e478f5bfe (cited), flemish-energy-decree-2009/p-9c18a48977803fd916414ca1 (context), flemish-energy-decree-2009/p-65fa56880ba1193199e5d133 (context), flemish-energy-decree-2009/p-ce289a8c65f644aa07002043 (cited), flemish-energy-decree-2009/p-f3e3270558aba6e7250f0ec6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8a4d1789-3d32-43f0-b17a-0ff527914e45","kind":"reference","title":"Energy Decree art. 13.4.7/1, § 1, first and third paragraphs (version from 21 March 2026): VEKA may require an EPB reporter who repeatedly makes errors to pass an examination organised by or for VEKA within a period VEKA sets; a reporter who does not pass within that period is suspended until passing; for a legal-person reporter the sanction may be imposed on natural persons referred to in art. 1.1.3, 127°","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-e3a5f79baf5c9e7e478f5bfe","versionId":"1540877","versionStart":"2026-03-21","quote":"§ 1. Onverminderd artikel 13.4.7 kan het VEKA verslaggevers die herhaaldelijk fouten maken, verplichten om binnen een door het agentschap vastgestelde termijn te slagen voor een door of namens het agentschap georganiseerd examen. Verslaggevers die binnen deze termijn niet slagen voor dit examen, worden in hun activiteiten geschorst totdat zij alsnog slagen voor het examen."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-e3a5f79baf5c9e7e478f5bfe","versionId":"1540877","versionStart":"2026-03-21","quote":"Wanneer de verslaggever een rechtspersoon is, kan het VEKA de sanctie, vermeld in het eerste en tweede lid, opleggen aan één of meer van de natuurlijke personen, vermeld in artikel 1.1.3, 127°."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-ce289a8c65f644aa07002043","versionId":"1547365","versionStart":"2026-08-13","quote":"127° verslaggever: de natuurlijke persoon of de rechtspersoon die in het kader van de energieprestatieregelgeving energieadvies aan de aangifteplichtige verstrekt en die instaat voor de decretaal verplichte rapporteringen, vermeld in titel XI, hoofdstuk I;"}],"actor":{"text":"VEKA, as to EPB reporters (verslaggevers) who repeatedly make errors. Where the reporter is a legal person, VEKA may impose the sanction on one or more of 'de natuurlijke personen, vermeld in artikel 1.1.3, 127°' (art. 13.4.7/1, § 1, third paragraph); the archived definition in art. 1.1.3, 127° (version from 13 August 2026, the only archived version) defines the reporter as a natural or legal person and lists no natural persons, so who those natural persons are is UNKNOWN.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Without prejudice to art. 13.4.7, VEKA may require a reporter who repeatedly makes errors to pass, within a period set by VEKA, an examination organised by or on behalf of VEKA. A reporter who does not pass the examination within that period is suspended in their activities until they pass it.","evidenceIds":["e1"]},"timing":[{"text":"The period for passing the examination is the one VEKA sets; the suspension lasts until the reporter passes the examination. The text sets no length for either.","evidenceIds":["e1"]}],"limitations":["LR5 improvement 2026-12-25: split from lk-8748ce22-93c8-4aee-b9c3-362b725f28fc, which the Opus final reviews claude-w25-rev-a and claude-w25-rev-b (package lp-b1596bb418c51c2d51979892) found joined independently amendable rules of Energy Decree art. 13.4.7/1. Successors: lk-8a4d1789-3d32-43f0-b17a-0ff527914e45 (§ 1, first paragraph: examination after repeated errors), lk-8bfdafae-308a-4750-ae2c-90497422f201 (§ 1, second paragraph, first sentence: suspension or withdrawal), lk-7ba40caa-ce46-4e5f-b210-a2e85e4b930c (§ 1, second paragraph, second sentence, and fourth paragraph: Flemish Government powers on lifting a suspension) and lk-2ae0ca5f-3c23-4aab-b70d-02da76ec9170 (§ 2: appeal to the minister). Quotations copied from the original and re-checked against the archived text.","Not stated here: the suspension and withdrawal grounds of the second paragraph (lk-8bfdafae-308a-4750-ae2c-90497422f201), the Flemish Government powers on lifting a suspension (lk-7ba40caa-ce46-4e5f-b210-a2e85e4b930c) and the appeal of § 2 (lk-2ae0ca5f-3c23-4aab-b70d-02da76ec9170). What counts as 'herhaaldelijk fouten maken' is not defined in the passages read (UNKNOWN).","Art. 1.1.3 is archived only in the version from 13 August 2026; earlier wordings of 127° are not archived (UNKNOWN). The amending decrees behind the art. 13.4.7/1 version from 21 March 2026 are not archived, so their transitional rules were not read. Recognition conditions in the Energiebesluit were not read for this record.","The addressee is the recognised reporter, not the contractor: art. 11.1.6/1, § 1 makes the reporter function incompatible with the profession of contractor. Do not apply this record to ordinary construction contractors.","Independent review required. No executable rule; empty collections do not imply absence."],"relationships":[{"type":"SPLIT_FROM","target":"lk-8748ce22-93c8-4aee-b9c3-362b725f28fc","evidenceIds":["e1"],"note":"Atomic successor: Energy Decree art. 13.4.7/1, § 1, first paragraph (examination after repeated errors), with the third-paragraph legal-person rule."}]}
```

## lk-8bfdafae-308a-4750-ae2c-90497422f201

- inputSha256: `1034ce55b1e26addf77841f74af79f6be13cff4c51fd49cff8ad189b9ffc40f2`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-794cdb4818d644fb950addef (context), flemish-energy-decree-2009/p-e3a5f79baf5c9e7e478f5bfe (cited), flemish-energy-decree-2009/p-9c18a48977803fd916414ca1 (context), flemish-energy-decree-2009/p-e4ac82810b81b45132459c17 (context), flemish-energy-decree-2009/p-5ab220046569b68baec21c40 (cited), flemish-energy-decree-2009/p-0dd8b0c7c5e81b22011767ca (context), flemish-energy-decree-2009/p-65fa56880ba1193199e5d133 (context), flemish-energy-decree-2009/p-ce289a8c65f644aa07002043 (cited), flemish-energy-decree-2009/p-f3e3270558aba6e7250f0ec6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8bfdafae-308a-4750-ae2c-90497422f201","kind":"reference","title":"Energy Decree art. 13.4.7/1, § 1, second paragraph, first sentence, and third paragraph (version from 21 March 2026): VEKA may suspend, for a period it sets, or permanently withdraw the recognition of an EPB reporter who shows manifest incompetence, does not comply with the recognition conditions or acts contrary to art. 11.1.6/1, § 1, second paragraph; for a legal-person reporter the sanction may be imposed on natural persons referred to in art. 1.1.3, 127°","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-e3a5f79baf5c9e7e478f5bfe","versionId":"1540877","versionStart":"2026-03-21","quote":"Het VEKA kan tevens verslaggevers die blijk geven van kennelijke onbekwaamheid, die de erkenningsvoorwaarden niet naleven of die activiteiten uitvoeren die in strijd zijn met de bepalingen van artikel 11.1.6/1, § 1, tweede lid, schorsen in hun activiteiten, vermeld in dit decreet, voor een termijn die het VEKA zelf bepaalt, of de erkenning als verslaggever definitief intrekken."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-e3a5f79baf5c9e7e478f5bfe","versionId":"1540877","versionStart":"2026-03-21","quote":"Wanneer de verslaggever een rechtspersoon is, kan het VEKA de sanctie, vermeld in het eerste en tweede lid, opleggen aan één of meer van de natuurlijke personen, vermeld in artikel 1.1.3, 127°."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-5ab220046569b68baec21c40","versionId":"1312298","versionStart":"2017-03-30","quote":"Die verslaggever vervult zijn opdracht onafhankelijk, objectief en neutraal ten aanzien van de aangifteplichtige. Tijdens het contact met de aangifteplichtige onthoudt hij zich ervan commerciële voorstellen te doen met betrekking tot energieleveringen aan het gebouw of met betrekking tot de te realiseren maatregelen om te voldoen aan de EPB-eisen. De functie van verslaggever is onverenigbaar met het beroep van aannemer. Ieder mandaat, iedere functie of activiteit, al dan niet bezoldigd, in dienst van een aannemingsbedrijf is dan ook verboden. De verslaggever mag de als onverenigbaar aangemerkte handelingen niet rechtstreeks en evenmin onrechtstreeks of met een tussenpersoon verrichten."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-ce289a8c65f644aa07002043","versionId":"1547365","versionStart":"2026-08-13","quote":"127° verslaggever: de natuurlijke persoon of de rechtspersoon die in het kader van de energieprestatieregelgeving energieadvies aan de aangifteplichtige verstrekt en die instaat voor de decretaal verplichte rapporteringen, vermeld in titel XI, hoofdstuk I;"}],"actor":{"text":"VEKA, as to EPB reporters (verslaggevers). Where the reporter is a legal person, VEKA may impose the sanction on one or more of 'de natuurlijke personen, vermeld in artikel 1.1.3, 127°' (art. 13.4.7/1, § 1, third paragraph); the archived definition in art. 1.1.3, 127° (version from 13 August 2026, the only archived version) defines the reporter as a natural or legal person and lists no natural persons, so who those natural persons are is UNKNOWN.","evidenceIds":["e1","e2","e4"]},"action":{"text":"VEKA may also suspend in their activities under the decree, for a period VEKA itself sets, or permanently withdraw the recognition of, reporters who show manifest incompetence, who do not comply with the recognition conditions, or who carry out activities contrary to art. 11.1.6/1, § 1, second paragraph.","evidenceIds":["e1"]},"conditions":[{"text":"Art. 11.1.6/1, § 1, second paragraph, which the third ground refers to: the reporter performs the assignment independently, objectively and neutrally towards the declarant; makes no commercial proposals on energy supply to the building or on the measures to meet the EPB requirements; the function is incompatible with the profession of contractor, so any mandate, function or activity, paid or unpaid, in the service of a contracting firm is prohibited; and the reporter may not carry out the incompatible acts directly, indirectly or through an intermediary.","evidenceIds":["e3"]}],"timing":[{"text":"The length of a suspension is the period VEKA itself sets; a withdrawal is permanent ('definitief').","evidenceIds":["e1"]}],"limitations":["LR5 improvement 2026-12-25: split from lk-8748ce22-93c8-4aee-b9c3-362b725f28fc, which the Opus final reviews claude-w25-rev-a and claude-w25-rev-b (package lp-b1596bb418c51c2d51979892) found joined independently amendable rules of Energy Decree art. 13.4.7/1. Successors: lk-8a4d1789-3d32-43f0-b17a-0ff527914e45 (§ 1, first paragraph: examination after repeated errors), lk-8bfdafae-308a-4750-ae2c-90497422f201 (§ 1, second paragraph, first sentence: suspension or withdrawal), lk-7ba40caa-ce46-4e5f-b210-a2e85e4b930c (§ 1, second paragraph, second sentence, and fourth paragraph: Flemish Government powers on lifting a suspension) and lk-2ae0ca5f-3c23-4aab-b70d-02da76ec9170 (§ 2: appeal to the minister). Quotations copied from the original and re-checked against the archived text.","Not stated here: the examination after repeated errors (lk-8a4d1789-3d32-43f0-b17a-0ff527914e45), the Flemish Government powers to require an examination or set further conditions before a suspension is lifted (lk-7ba40caa-ce46-4e5f-b210-a2e85e4b930c) and the appeal of § 2 (lk-2ae0ca5f-3c23-4aab-b70d-02da76ec9170).","Art. 1.1.3 is archived only in the version from 13 August 2026; earlier wordings of 127° are not archived (UNKNOWN). The amending decrees behind the art. 13.4.7/1 version from 21 March 2026 are not archived, so their transitional rules were not read. Recognition conditions in the Energiebesluit were not read for this record.","The addressee is the recognised reporter, not the contractor: art. 11.1.6/1, § 1 makes the reporter function incompatible with the profession of contractor. Do not apply this record to ordinary construction contractors.","Independent review required. No executable rule; empty collections do not imply absence."],"relationships":[{"type":"SPLIT_FROM","target":"lk-8748ce22-93c8-4aee-b9c3-362b725f28fc","evidenceIds":["e1"],"note":"Atomic successor: Energy Decree art. 13.4.7/1, § 1, second paragraph, first sentence (suspension or withdrawal), with the third-paragraph legal-person rule."}]}
```

## lk-a4423e8e-6f8a-42ba-811e-7cf7d156fd53

- inputSha256: `7aa328a87bfd2cec856a9ea77726f4bd3375329b901a7ae2ca4a323afed163b5`
- dependencyDigests: `{}`
- passages: brugel-decision-80-2018-technical-regulations/p-9978989c2abee6854408fbf5 (context), brugel-decision-80-2018-technical-regulations/p-ea937608c5fa1a21b777eaef (cited), brugel-decision-80-2018-technical-regulations/p-9dfdfb3bd42abdff58d33953 (context), brugel-decision-414-2026-gas-technical-regulation/p-6b28b88179c4891fb8e835bc (context), brugel-decision-414-2026-gas-technical-regulation/p-717c1358bf7e4bb7c90ed33d (cited), brugel-decision-414-2026-gas-technical-regulation/p-2722e33c98a006a7f3a8c4b9 (context), brugel-decision-80-2018-technical-regulations/p-83411fce9b3f65aea7fe6e69 (context), brugel-decision-80-2018-technical-regulations/p-7a95581f99253ed223ead086 (cited), brugel-decision-80-2018-technical-regulations/p-3143b2b453878a0263d8f9b0 (context), brugel-decision-414-2026-gas-technical-regulation/p-6a9fbdee04caf202bd029c85 (context), brugel-decision-414-2026-gas-technical-regulation/p-6acbe183a7517c0dae80a5be (cited), brugel-decision-414-2026-gas-technical-regulation/p-a87914c3f2f3146b8bdbbb94 (context), brugel-decision-414-2026-gas-technical-regulation/p-e97f3aa7b32e0fe71dd0b880 (context), brugel-decision-414-2026-gas-technical-regulation/p-5df4be33d619f87cc615dda6 (cited), brugel-decision-414-2026-gas-technical-regulation/p-8157a5834602165b84d1a086 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a4423e8e-6f8a-42ba-811e-7cf7d156fd53","kind":"obligation","title":"Brussels gas distribution technical regulation (Brugel decision 80, 2018, annex B) art. 7, second paragraph, from 1 January 2027 art. 1.8, second paragraph (Brugel decision 414) with the same substance: the DSO keeps a 24-hour service to receive and deal efficiently with emergency calls and, as soon as it is warned of a risk situation, a gas smell or a detected leak, goes on site as quickly as possible to take all measures needed to preserve or restore the safety of persons and property, working with the other emergency services concerned","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46"],"evidence":[{"id":"e1","sourceId":"brugel-decision-80-2018-technical-regulations","passageId":"p-ea937608c5fa1a21b777eaef","quote":"Le gestionnaire du réseau de distribution maintient une permanence 24h/24, chargée de recevoir et de\ntraiter efficacement les appels d'urgence. En particulier, dès que le gestionnaire du réseau de\ndistribution est averti d'une situation de risque, de perception d'odeur de gaz et de fuite détectée, il se\nrend sur les lieux le plus rapidement possible afin de prendre toutes les mesures nécessaires à la\npréservation ou au rétablissement de la sécurité des personnes et des biens. II collabore, pour ce faire,\navec les autres services d'urgence concernés."},{"id":"e2","sourceId":"brugel-decision-414-2026-gas-technical-regulation","passageId":"p-717c1358bf7e4bb7c90ed33d","quote":"Le gestionnaire du réseau de distribution (ci-après « GRD » ou « Sibelga ») a transmis le 19 mars 2026\nà BRUGEL une proposition officielle de modification du règlement technique"},{"id":"e3","sourceId":"brugel-decision-80-2018-technical-regulations","passageId":"p-7a95581f99253ed223ead086","quote":"La présente décision entre en vigueur le 1er janvier 2019, à l’exception de l’article 267ter du\nrèglement technique électricité, qui entrera en vigueur à une date décidée par BRUGEL."},{"id":"e4","sourceId":"brugel-decision-414-2026-gas-technical-regulation","passageId":"p-6acbe183a7517c0dae80a5be","quote":"Article 2. Que les modifications du règlement technique entrent en vigueur au 1er janvier 2027."},{"id":"e5","sourceId":"brugel-decision-414-2026-gas-technical-regulation","passageId":"p-5df4be33d619f87cc615dda6","quote":"Le gestionnaire du réseau de distribution maintient une permanence 24h/24, chargée de recevoir et\nde traiter efficacement les appels d'urgence."},{"id":"e6","sourceId":"brugel-decision-414-2026-gas-technical-regulation","passageId":"p-5df4be33d619f87cc615dda6","quote":"En particulier, dès que le gestionnaire du réseau de\ndistribution est averti d'une situation de risque, de perception d'odeur de gaz et de fuite détectée, il\nse rend sur les lieux le plus rapidement possible afin de prendre toutes les mesures nécessaires à la\npréservation ou au rétablissement de la sécurité des personnes et des biens. II collabore, pour ce faire,\navec les autres services d'urgence concernés."}],"actor":{"text":"The distribution system operator (in Brussels, Sibelga); anyone who warns it of a risk situation, a gas smell or a detected leak.","evidenceIds":["e1","e2"]},"action":{"text":"Keep a 24-hour service to receive and deal efficiently with emergency calls; when warned of a risk situation, a gas smell or a detected leak, go on site as quickly as possible and take all measures needed to preserve or restore the safety of persons and property, working with the other emergency services concerned.","evidenceIds":["e1","e5","e6"]},"conditions":[{"text":"The on-site response is triggered once the DSO is warned of a risk situation, a gas smell or a detected leak.","evidenceIds":["e1","e6"]}],"timing":[{"text":"Emergency service permanently, 24 hours a day; on-site attendance 'le plus rapidement possible' (as quickly as possible), with no number of hours set.","evidenceIds":["e1","e5","e6"]},{"text":"Until 31 December 2026 the rule is art. 7, second paragraph, of the 2018 regulation. From 1 January 2027 it is art. 1.8, second paragraph, of the amended regulation (Brugel decision 414, art. 2), in the same words.","evidenceIds":["e1","e4","e5","e6"]}],"limitations":["Brugel decision 260 of 21 February 2024 (Gazette 18 March 2024, archived as brugel-decision-260-2024-gas-technical-regulation-gazette; its text layer is unreadable, and its page images were read on 10 December 2026) approves a limited amendment of this regulation, in force on 1 April 2024, in twenty articles: it replaces art. 9 and inserts arts. 9bis to 9sexies on unmeasured gas, inserts arts. 22bis, 180bis, 208bis, 208ter and 222bis, replaces arts. 208, 221 and 222 and amends arts. 135, 168, 178, 181 and 184. It does not touch art. 7. Its preamble names the regulation as approved by decision 80 and amended by Brugel decision 136 of 17 June 2020; the articles decision 136 changed are not in the saved texts, and the topics it lists (detail studies and metering above 56 kVA, the per-kVA contribution, postponed or cancelled planned works, reductions for early payment) do not concern art. 7. The same preamble announces a thorough revision of the gas regulation. Brugel decision 414 of 20 October 2026 (archived) approves the amended and renumbered gas regulation and puts the amendments into force on 1 January 2027; its art. 1 names the electricity regulation by a slip, but its title, legal basis (art. 9 of the gas ordinance) and annex concern gas. Its publication in the Official Gazette is not archived.","The regulation names 'le gestionnaire du réseau de distribution'. Brugel decision 414 refers to that operator as Sibelga; the designation itself rests on the Brussels gas ordinance of 1 April 2004, which is not archived and was not read.","The first paragraph of art. 7 (art. 1.8 from 1 January 2027), the two-hour on-site and repair duty after an unplanned interruption, is held in lk-ce253569-d9cd-46c4-b1f6-beac1690f912.","A contractor who damages a gas pipe or smells gas on site should alert the DSO emergency service; the regulation does not itself set the caller's duty here (see the safety and works rules in other sources). 'II collabore' is an extraction artefact for 'Il collabore'.","LR5 improvement 2026-12-25: split from the compound record lk-2675fa18-245b-4520-90b1-38834b50905e, which a blind Opus initial review (claude-w25-rev-a, package lp-c13cbf320d3188094ddd860b) found joined the two paragraphs of art. 7 (art. 1.8 from 1 January 2027); this record holds the second paragraph only. The actor now names the DSO as the regulation does, with Sibelga as decision 414 calls it. Quotations re-checked against the archived texts.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-2675fa18-245b-4520-90b1-38834b50905e","evidenceIds":["e1","e6"],"note":"Atomic successor: art. 7, second paragraph / art. 1.8, second paragraph (24-hour emergency service and as-quickly-as-possible response)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-01-01","evidenceIds":["e3"],"note":"Brugel decision 80, which approves the 2018 gas regulation, enters into force on 1 January 2019. Which gas articles Brugel decision 136 of 17 June 2020 changed is not archived, but art. 7 and the text from 1 January 2027 state the same rule. The 2014 regulation may have contained it earlier."},"applicationUntil":{"status":"OPEN_ENDED","note":"The rule continues after 31 December 2026 as art. 1.8, second paragraph, of the regulation as amended by Brugel decision 414. No end date in that text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-ca489ba9-afa1-4720-92de-d79b380b06d5

- inputSha256: `e16dd1385b9a48bce18314079158db712e3331a6ffc2b5d51b8b8c40e72d8476`
- dependencyDigests: `{}`
- passages: brugel-decision-80-2018-technical-regulations/p-ffeb0dbab0d0e0ebd6a1e758 (context), brugel-decision-80-2018-technical-regulations/p-bc4404874dcf459d59b535dd (cited), brugel-decision-80-2018-technical-regulations/p-f89ca107fab35ddba7f7a690 (context), brugel-decision-80-2018-technical-regulations/p-e83d7af180d2ea28ffea27a5 (context), brugel-decision-80-2018-technical-regulations/p-778c791d4d126a4f8f1c2787 (cited), brugel-decision-80-2018-technical-regulations/p-f5aa9faef98bccd34f70c626 (cited), brugel-decision-80-2018-technical-regulations/p-0352518271515298835fd479 (cited), brugel-decision-80-2018-technical-regulations/p-0e59d34a84586ec0e5d0ed29 (context), brugel-decision-80-2018-technical-regulations/p-83411fce9b3f65aea7fe6e69 (context), brugel-decision-80-2018-technical-regulations/p-7a95581f99253ed223ead086 (cited), brugel-decision-80-2018-technical-regulations/p-3143b2b453878a0263d8f9b0 (context), brugel-decision-414-2026-gas-technical-regulation/p-6a9fbdee04caf202bd029c85 (context), brugel-decision-414-2026-gas-technical-regulation/p-6acbe183a7517c0dae80a5be (cited), brugel-decision-414-2026-gas-technical-regulation/p-a87914c3f2f3146b8bdbbb94 (context), brugel-decision-414-2026-gas-technical-regulation/p-f4498d7dbfce2de37f2d46d7 (context), brugel-decision-414-2026-gas-technical-regulation/p-9d4881e2e1f129223824745f (cited), brugel-decision-414-2026-gas-technical-regulation/p-c243553d4e83bef0043e86d7 (context), brugel-decision-414-2026-gas-technical-regulation/p-9dd242c622cfa265d8f16fab (context), brugel-decision-414-2026-gas-technical-regulation/p-898987424591c7b0b576d7a3 (cited), brugel-decision-414-2026-gas-technical-regulation/p-11fea4c3c713d35be8df5617 (cited), brugel-decision-414-2026-gas-technical-regulation/p-7014f6cede406bc125847ce1 (cited), brugel-decision-414-2026-gas-technical-regulation/p-0f07e9e5dc0cb6c1c28731d9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ca489ba9-afa1-4720-92de-d79b380b06d5","kind":"obligation","title":"Brussels gas distribution technical regulation (Brugel decision 80, 2018, annex B) art. 66 § 2 with art. 2 § 2, 33°, 45° and 48°, from 1 January 2027 art. 3.20 § 2 with art. 1.2 § 2, 35°, 45° and 48° (Brugel decision 414) with the same substance: before an access point is put into service (pressurised by the DSO), the network user gives the DSO proof that its installations meet the applicable legal or regulatory obligations, by a report of an authorised installer (authorised under the rules of the authorisation council of Synergrid, installer federations and federal ministers) or of an approved inspection body (recognised under art. 8 of the royal decree of 11 March 1966 or BELAC-accredited after 15 October 2003)","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46"],"evidence":[{"id":"e1","sourceId":"brugel-decision-80-2018-technical-regulations","passageId":"p-bc4404874dcf459d59b535dd","quote":"§2. Avant la mise en service d'un point d'accès, l'utilisateur du réseau de distribution fournit au\ngestionnaire du réseau de distribution la preuve que ses installations répondent aux obligations légales\nou réglementaires applicables.\nCette preuve doit être apportée par un rapport d'un installateur habilité ou d'un organisme de contrôle\nagréé."},{"id":"e2","sourceId":"brugel-decision-80-2018-technical-regulations","passageId":"p-778c791d4d126a4f8f1c2787","quote":"33°) Installateur habilité : l'installateur qui est habilité conformément au règlement établi par le\nConseil de l'habilitation, compose de représentants de Synergrid, des organisations professionnelles\nreprésentant les installateurs d'équipements utilisant le gaz naturel et des ministres ou secrétaires\nd'Etat fédéraux ayant l'Energie et la Protection de la consommation dans leurs compétences ;"},{"id":"e3","sourceId":"brugel-decision-80-2018-technical-regulations","passageId":"p-f5aa9faef98bccd34f70c626","quote":"48°) Organisme de contrôle agréé : organisme de contrôle reconnu conformément à l'article 8 de\nl'arrêté royal du 11 mars 1966 déterminant les mesures de sécurité à prendre lors de l'établissement"},{"id":"e4","sourceId":"brugel-decision-80-2018-technical-regulations","passageId":"p-0352518271515298835fd479","quote":"et dans l'exploitation des installations de transport de gaz par canalisation ou ayant reçu, après le 15\noctobre 2003, l'accréditation BELTEST (BELAC) conformément à l'arrêté royal du 22 décembre 1992"},{"id":"e5","sourceId":"brugel-decision-80-2018-technical-regulations","passageId":"p-f5aa9faef98bccd34f70c626","quote":"45°) Mise en service d’un point d’accès : mise sous pression, par le gestionnaire du réseau de\ndistribution, des installations de l’utilisateur du réseau de distribution ;"},{"id":"e6","sourceId":"brugel-decision-80-2018-technical-regulations","passageId":"p-7a95581f99253ed223ead086","quote":"La présente décision entre en vigueur le 1er janvier 2019, à l’exception de l’article 267ter du\nrèglement technique électricité, qui entrera en vigueur à une date décidée par BRUGEL."},{"id":"e7","sourceId":"brugel-decision-414-2026-gas-technical-regulation","passageId":"p-6acbe183a7517c0dae80a5be","quote":"Article 2. Que les modifications du règlement technique entrent en vigueur au 1er janvier 2027."},{"id":"e8","sourceId":"brugel-decision-414-2026-gas-technical-regulation","passageId":"p-9d4881e2e1f129223824745f","quote":"§2. Avant la mise en service d'un point d'accès, l'utilisateur du réseau fournit au gestionnaire du réseau\nde distribution la preuve que ses installations répondent aux obligations légales ou réglementaires\napplicables.\nCette preuve doit être apportée par un rapport d'un installateur habilité ou d'un organisme de contrôle\nagréé."},{"id":"e9","sourceId":"brugel-decision-414-2026-gas-technical-regulation","passageId":"p-898987424591c7b0b576d7a3","quote":"35°) Installateur habilité : l'installateur qui est habilité conformément au règlement établi par le\nConseil de l'habilitation,"},{"id":"e10","sourceId":"brugel-decision-414-2026-gas-technical-regulation","passageId":"p-7014f6cede406bc125847ce1","quote":"48°) Organisme de contrôle agréé : organisme de contrôle reconnu conformément à l'article 8 de\nl'arrêté royal du 11 mars 1966 déterminant les mesures de sécurité à prendre lors de\nl'établissement et dans l'exploitation des installations de transport de gaz par canalisation ou\nayant reçu, après le 15 octobre 2003, l'accréditation BELTEST (BELAC) conformément à\nl'arrêté royal du 22 décembre 1992"},{"id":"e11","sourceId":"brugel-decision-414-2026-gas-technical-regulation","passageId":"p-11fea4c3c713d35be8df5617","quote":"45°) Mise en service d’un point d’accès : mise sous pression, par le gestionnaire du réseau de\ndistribution, des installations de l’utilisateur du réseau ;"}],"actor":{"text":"Network user whose gas installation is to be put into service, and the authorised installer or approved inspection body that writes the report.","evidenceIds":["e1","e2","e3","e8"]},"action":{"text":"Supply the DSO, before the access point is put into service, with proof that the installations meet the applicable legal or regulatory obligations, by a report of an authorised installer or an approved inspection body.","evidenceIds":["e1","e8"]},"conditions":[{"text":"'Authorised installer' means one authorised under the rules of the authorisation council made up of Synergrid, installer professional organisations and the competent federal ministers.","evidenceIds":["e2","e9"]},{"text":"'Approved inspection body' means an inspection body recognised under art. 8 of the royal decree of 11 March 1966 on safety measures for gas transport installations by pipeline, or one that received BELTEST (BELAC) accreditation after 15 October 2003 under the royal decree of 22 December 1992.","evidenceIds":["e3","e4","e10"]},{"text":"'Putting an access point into service' means the pressurisation of the network user's installations by the DSO.","evidenceIds":["e5","e11"]}],"timing":[{"text":"Before the access point is put into service.","evidenceIds":["e1","e8"]},{"text":"Until 31 December 2026 the rule is art. 66 § 2 with art. 2 § 2, 33°, 45° and 48° of the 2018 regulation. From 1 January 2027 it is art. 3.20 § 2 with art. 1.2 § 2, 35°, 45° and 48° of the amended regulation (Brugel decision 414, art. 2); only the numbering and some terms change.","evidenceIds":["e7","e8","e9","e10","e11"]}],"limitations":["Brugel decision 80 of 5 December 2018 (PDF, SHA-256 89ec6a19…, extracted with gaps), annex B: gas distribution technical regulation for the Brussels-Capital Region, in force from 1 January 2019 according to the decision. Brugel decision 260 of 21 February 2024 approved a modification of this gas technical regulation in force from 1 April 2024 (source brugel-decision-260-2024-gas-technical-regulation-gazette, whose extracted text is largely unreadable). The saved amending proposal (source sibelga-gas-technical-regulation-proposal-2024) calls it a limited modification and changes arts. 9 to 9sexies, 22bis, 135, 168, 178, 180bis, 181, 184, 208 to 208ter, 221, 222 and 222bis, none of them cited here; whether the approved text matches that proposal, and which articles Brugel decision 136 of 17 June 2020 changed, were not verified. Brugel decision 414 of 20 October 2026 (archived) approves the amended and renumbered gas regulation and puts the amendments into force on 1 January 2027; its art. 1 names the electricity regulation by a slip, but its title, legal basis (art. 9 of the gas ordinance) and annex concern gas. Its publication in the Official Gazette is not archived.","The standing compliance duty of the connection and user installations (arts. 65 and 66, first paragraph, from 1 January 2027 arts. 3.19 and 3.20, first paragraph) is held in lk-1e2267b6-65d2-4e31-8b07-31e83016d792. The DSO's tightness check at commissioning (art. 66 § 3 / art. 3.20 § 3) is a separate DSO duty, not claimed here. The rules of the authorisation council and the royal decrees named in the definitions are not archived.","The 2018 definition of 'organisme de contrôle agréé' runs over two passages of the archived text; it continues with 'portant création d'un système d'accréditation ... conformément aux critères des normes de la série NBN-EN45000' (not all quoted).","For a heating installer, Flie may store the report reference and date as the company's own record; it must not present it as DSO acceptance.","LR5 improvement 2026-12-25: split from the compound record lk-57124d01-35b5-4919-ace4-8ce71e59cd3c, which two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-c13cbf320d3188094ddd860b) found joined the standing compliance duty with the proof required before commissioning; this record holds the proof before commissioning and adds the definitions of 'organisme de contrôle agréé' (48°) and 'mise en service d'un point d'accès' (45°). Quotations re-checked against the archived texts.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-57124d01-35b5-4919-ace4-8ce71e59cd3c","evidenceIds":["e1","e8"],"note":"Atomic successor: art. 66 § 2 / art. 3.20 § 2 (proof of conformity before an access point is put into service)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-01-01","evidenceIds":["e6"],"note":"Brugel decision 80, which approves the 2018 gas regulation, enters into force on 1 January 2019. Which gas articles Brugel decision 136 of 17 June 2020 changed is not archived, but art. 66 § 2 and the text from 1 January 2027 state the same rule. The 2014 regulation may have contained it earlier."},"applicationUntil":{"status":"OPEN_ENDED","note":"The rule continues after 31 December 2026 as art. 3.20 § 2 of the regulation as amended by Brugel decision 414. No end date in that text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-ce253569-d9cd-46c4-b1f6-beac1690f912

- inputSha256: `b150ef8d4b0944f8d664f15017afc3c03c9f2676aadd205b316a7242a0424bc4`
- dependencyDigests: `{}`
- passages: brugel-decision-80-2018-technical-regulations/p-9978989c2abee6854408fbf5 (context), brugel-decision-80-2018-technical-regulations/p-ea937608c5fa1a21b777eaef (cited), brugel-decision-80-2018-technical-regulations/p-9dfdfb3bd42abdff58d33953 (context), brugel-decision-414-2026-gas-technical-regulation/p-6b28b88179c4891fb8e835bc (context), brugel-decision-414-2026-gas-technical-regulation/p-717c1358bf7e4bb7c90ed33d (cited), brugel-decision-414-2026-gas-technical-regulation/p-2722e33c98a006a7f3a8c4b9 (context), brugel-decision-80-2018-technical-regulations/p-83411fce9b3f65aea7fe6e69 (context), brugel-decision-80-2018-technical-regulations/p-7a95581f99253ed223ead086 (cited), brugel-decision-80-2018-technical-regulations/p-3143b2b453878a0263d8f9b0 (context), brugel-decision-414-2026-gas-technical-regulation/p-6a9fbdee04caf202bd029c85 (context), brugel-decision-414-2026-gas-technical-regulation/p-6acbe183a7517c0dae80a5be (cited), brugel-decision-414-2026-gas-technical-regulation/p-a87914c3f2f3146b8bdbbb94 (context), brugel-decision-414-2026-gas-technical-regulation/p-e97f3aa7b32e0fe71dd0b880 (context), brugel-decision-414-2026-gas-technical-regulation/p-5df4be33d619f87cc615dda6 (cited), brugel-decision-414-2026-gas-technical-regulation/p-8157a5834602165b84d1a086 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ce253569-d9cd-46c4-b1f6-beac1690f912","kind":"obligation","title":"Brussels gas distribution technical regulation (Brugel decision 80, 2018, annex B) art. 7, first paragraph, from 1 January 2027 art. 1.8, first paragraph (Brugel decision 414) with the same substance: after an unplanned interruption of the supply of the distribution network or of the connection, the DSO's services must be on site with suitable means within two hours of the network user's call to start the repair works that restore supply, and continue the repairs diligently until gas flows again","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46"],"evidence":[{"id":"e1","sourceId":"brugel-decision-80-2018-technical-regulations","passageId":"p-ea937608c5fa1a21b777eaef","quote":"Art. 7. En cas d’interruption non planifiée de l’alimentation du réseau de distribution ou du\nraccordement, les services du gestionnaire du réseau de distribution doivent être sur les lieux de la\ncoupure avec les moyens appropriés dans les deux heures qui suivent l'appel de l'utilisateur du réseau\nde distribution pour commencer les travaux de réparation qui conduisent au rétablissement de\nl’alimentation. Les travaux de réparation sont poursuivis avec diligence jusqu'à la restauration du flux\nde gaz."},{"id":"e2","sourceId":"brugel-decision-414-2026-gas-technical-regulation","passageId":"p-717c1358bf7e4bb7c90ed33d","quote":"Le gestionnaire du réseau de distribution (ci-après « GRD » ou « Sibelga ») a transmis le 19 mars 2026\nà BRUGEL une proposition officielle de modification du règlement technique"},{"id":"e3","sourceId":"brugel-decision-80-2018-technical-regulations","passageId":"p-7a95581f99253ed223ead086","quote":"La présente décision entre en vigueur le 1er janvier 2019, à l’exception de l’article 267ter du\nrèglement technique électricité, qui entrera en vigueur à une date décidée par BRUGEL."},{"id":"e4","sourceId":"brugel-decision-414-2026-gas-technical-regulation","passageId":"p-6acbe183a7517c0dae80a5be","quote":"Article 2. Que les modifications du règlement technique entrent en vigueur au 1er janvier 2027."},{"id":"e5","sourceId":"brugel-decision-414-2026-gas-technical-regulation","passageId":"p-5df4be33d619f87cc615dda6","quote":"les services du gestionnaire du réseau de distribution doivent être sur les lieux de la\ncoupure avec les moyens appropriés dans les deux heures qui suivent l'appel de l'utilisateur du réseau\npour commencer les travaux de réparation qui conduisent au rétablissement de l’alimentation."},{"id":"e6","sourceId":"brugel-decision-414-2026-gas-technical-regulation","passageId":"p-5df4be33d619f87cc615dda6","quote":"Les\ntravaux de réparation sont poursuivis avec diligence jusqu'à la restauration du flux de gaz."}],"actor":{"text":"The distribution system operator (in Brussels, Sibelga) and its services; network users who call it after an unplanned interruption.","evidenceIds":["e1","e2"]},"action":{"text":"Be on site with suitable means within two hours of the network user's call to start the repair works that restore supply, then continue the repairs diligently until gas flows again.","evidenceIds":["e1","e5","e6"]},"conditions":[{"text":"An unplanned interruption of the supply of the distribution network or of the connection, and a call from the network user.","evidenceIds":["e1","e5"]}],"timing":[{"text":"Within two hours of the network user's call; repairs continue until the gas flow is restored.","evidenceIds":["e1","e5","e6"]},{"text":"Until 31 December 2026 the rule is art. 7, first paragraph, of the 2018 regulation. From 1 January 2027 it is art. 1.8, first paragraph, of the amended regulation (Brugel decision 414, art. 2); the wording is the same except that 'utilisateur du réseau de distribution' becomes 'utilisateur du réseau'.","evidenceIds":["e1","e4","e5","e6"]}],"quantities":[{"text":"Two hours from the network user's call.","evidenceIds":["e1","e5"]}],"limitations":["Brugel decision 260 of 21 February 2024 (Gazette 18 March 2024, archived as brugel-decision-260-2024-gas-technical-regulation-gazette; its text layer is unreadable, and its page images were read on 10 December 2026) approves a limited amendment of this regulation, in force on 1 April 2024, in twenty articles: it replaces art. 9 and inserts arts. 9bis to 9sexies on unmeasured gas, inserts arts. 22bis, 180bis, 208bis, 208ter and 222bis, replaces arts. 208, 221 and 222 and amends arts. 135, 168, 178, 181 and 184. It does not touch art. 7. Its preamble names the regulation as approved by decision 80 and amended by Brugel decision 136 of 17 June 2020; the articles decision 136 changed are not in the saved texts, and the topics it lists (detail studies and metering above 56 kVA, the per-kVA contribution, postponed or cancelled planned works, reductions for early payment) do not concern art. 7. The same preamble announces a thorough revision of the gas regulation. Brugel decision 414 of 20 October 2026 (archived) approves the amended and renumbered gas regulation and puts the amendments into force on 1 January 2027; its art. 1 names the electricity regulation by a slip, but its title, legal basis (art. 9 of the gas ordinance) and annex concern gas. Its publication in the Official Gazette is not archived.","The regulation names 'le gestionnaire du réseau de distribution'. Brugel decision 414 refers to that operator as Sibelga; the designation itself rests on the Brussels gas ordinance of 1 April 2004, which is not archived and was not read.","The second paragraph of art. 7 (art. 1.8 from 1 January 2027), the 24-hour emergency service and the as-quickly-as-possible response to risk situations, gas smells and detected leaks, is a separate duty with its own trigger and timing, held in lk-a4423e8e-6f8a-42ba-811e-7cf7d156fd53.","LR5 improvement 2026-12-25: split from the compound record lk-2675fa18-245b-4520-90b1-38834b50905e, which a blind Opus initial review (claude-w25-rev-a, package lp-c13cbf320d3188094ddd860b) found joined the two paragraphs of art. 7 (art. 1.8 from 1 January 2027); this record holds the first paragraph only. The actor now names the DSO as the regulation does, with Sibelga as decision 414 calls it. Quotations re-checked against the archived texts.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-2675fa18-245b-4520-90b1-38834b50905e","evidenceIds":["e1","e5"],"note":"Atomic successor: art. 7, first paragraph / art. 1.8, first paragraph (two-hour on-site and repair duty after an unplanned interruption)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-01-01","evidenceIds":["e3"],"note":"Brugel decision 80, which approves the 2018 gas regulation, enters into force on 1 January 2019. Which gas articles Brugel decision 136 of 17 June 2020 changed is not archived, but art. 7 and the text from 1 January 2027 state the same rule. The 2014 regulation may have contained it earlier."},"applicationUntil":{"status":"OPEN_ENDED","note":"The rule continues after 31 December 2026 as art. 1.8, first paragraph, of the regulation as amended by Brugel decision 414. No end date in that text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### brugel-decision-80-2018-technical-regulations p-e98c0163195fdbcba07082a6 (context by lk-1e2267b6-65d2-4e31-8b07-31e83016d792, lk-57124d01-35b5-4919-ace4-8ce71e59cd3c)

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

### brugel-decision-80-2018-technical-regulations p-1b4ee9cd204f33ea49e46b94 (cited by lk-1e2267b6-65d2-4e31-8b07-31e83016d792, lk-57124d01-35b5-4919-ace4-8ce71e59cd3c)

```text
Art. 65. Tout raccordement, ainsi que toute installation de l'utilisateur du réseau de
distribution, doit répondre aux dispositions légales et réglementaires, notamment celles définies dans
le RGPT et le " Codex pour le bien-être au travail " ainsi qu'aux normes NBN applicables aux
installations de gaz naturel.
```

### brugel-decision-80-2018-technical-regulations p-ffeb0dbab0d0e0ebd6a1e758 (cited by lk-1e2267b6-65d2-4e31-8b07-31e83016d792, lk-57124d01-35b5-4919-ace4-8ce71e59cd3c, lk-ca489ba9-afa1-4720-92de-d79b380b06d5)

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

### brugel-decision-80-2018-technical-regulations p-bc4404874dcf459d59b535dd (cited by lk-1e2267b6-65d2-4e31-8b07-31e83016d792, lk-57124d01-35b5-4919-ace4-8ce71e59cd3c, lk-ca489ba9-afa1-4720-92de-d79b380b06d5)

```text
§2. Avant la mise en service d'un point d'accès, l'utilisateur du réseau de distribution fournit au
gestionnaire du réseau de distribution la preuve que ses installations répondent aux obligations légales
ou réglementaires applicables.
Cette preuve doit être apportée par un rapport d'un installateur habilité ou d'un organisme de contrôle
agréé.
```

### brugel-decision-80-2018-technical-regulations p-5ca692d1c1e2b3a26749a4f5 (context by lk-1e2267b6-65d2-4e31-8b07-31e83016d792)

```text
Art. 49. Le gestionnaire du réseau de distribution coordonne les travaux de suppression de la
colonne montante et, dans ce cadre, se concerte avec les propriétaires ou les entrepreneurs désignés
le cas échéant par ceux-ci conformément à l’article 48.
Le gestionnaire du réseau de distribution rétablit l’alimentation en gaz lorsque :
- les travaux sur le réseau de distribution et sur les installations intérieures ont été réalisés, et,
112 / 169 05/12/2018
- le gestionnaire du réseau de distribution dispose d’une attestation de conformité des
installations de l’utilisateur du réseau de distribution, conformément aux dispositions réglementaires
applicables et, notamment, l’arrêté royal du 28 juin 1971.
113 / 169 05/12/2018
Titre III. Code de raccordement
Chapitre 1. Dispositions générales
Section 1. 1. Généralités
```

### brugel-decision-80-2018-technical-regulations p-1ec798e0dc7c00c104e2b68f (cited by lk-1e2267b6-65d2-4e31-8b07-31e83016d792)

```text
Art. 50. Le présent titre s’applique :
1° aux installations de raccordement ;
2° aux installations de l’utilisateur du réseau de distribution dont celles qui ont une influence non
négligeable sur le fonctionnement du réseau de distribution, sur le(s) raccordement(s) ou les
installations d’autres utilisateurs du réseau de distribution.
Les équipements de comptage font partie du raccordement et sont la propriété du gestionnaire du
réseau de distribution. Ils font l’objet du Titre V pour ce qui concerne leurs spécifications techniques,
leur utilisation, leur entretien et le traitement de leurs données.
Les raccordements et, sans préjudice des dispositions de la section 5.3., les installations des utilisateurs
du réseau de distribution existant lors de l'entrée en vigueur du présent Règlement technique doivent
satisfaire aux dispositions du présent Titre.
```

### brugel-decision-80-2018-technical-regulations p-aa547c1b7984a3646d460a3d (context by lk-1e2267b6-65d2-4e31-8b07-31e83016d792)

```text
Art. 51. L’emplacement du ou des points d’accès relatifs à un raccordement est précisé à
l’annexe II.
```

### brugel-decision-80-2018-technical-regulations p-d99f1e4e0ec02fca48983d1c (context by lk-1e2267b6-65d2-4e31-8b07-31e83016d792)

```text
Art. 121. Si, à la suite des tests visés à l’article 120, §2, il apparaît qu’une installation de l’utilisateur
du réseau de distribution n’est pas conforme, le gestionnaire du réseau de distribution demande à
l’utilisateur du réseau de distribution de procéder, dans un délai raisonnable, aux modifications
requises.
Les frais de modifications sont à la charge de l’utilisateur du réseau de distribution.
```

### brugel-decision-80-2018-technical-regulations p-de39cddfaee6ee6ec3eac3e2 (cited by lk-1e2267b6-65d2-4e31-8b07-31e83016d792)

```text
Art. 122. §1er. Toute installation de l'utilisateur du réseau de distribution existant au 29
novembre 2006 et qui ne répond pas aux prescriptions du présent Règlement technique ou du
règlement technique du 13 juillet 2006, peut être utilisée aussi longtemps que sa non-conformité ne
provoque ou n'est susceptible de provoquer aucun dommage ou aucune nuisance aux installations du
gestionnaire du réseau de distribution ou aux installations d'un autre utilisateur du réseau de
distribution.
Le gestionnaire du réseau de distribution ne peut pas être tenu responsable pour les dégâts éventuels
subis par un utilisateur du réseau de distribution du fait du mauvais fonctionnement des installations
non-conformes au présent règlement technique dont il a la jouissance.
```

### brugel-decision-80-2018-technical-regulations p-4befe7c3de5cc59f8d5f6e0e (context by lk-1e2267b6-65d2-4e31-8b07-31e83016d792)

```text
§ 2. Toute installation de l'utilisateur du réseau de distribution qui ne répond pas aux prescriptions du
présent règlement technique et dont la non-conformité provoque ou est susceptible de provoquer des
dommages ou des nuisances aux installations du gestionnaire du réseau de distribution ou aux
installations d'un ou plusieurs autres utilisateurs du réseau de distribution doit être mise en conformité
dans un délai fixé par le gestionnaire du réseau de distribution en fonction de la nature et de l'étendue
des dommages ou des nuisances.
Durant ce délai, le gestionnaire du réseau de distribution ne peut être tenu responsable des dégâts
éventuels causés à un ou plusieurs utilisateurs du réseau de distribution par le mauvais fonctionnement
des installations de l'utilisateur du réseau de distribution non conformes au présent règlement.
```

### brugel-decision-80-2018-technical-regulations p-e3b6a08949faee76df39b68e (cited by lk-1e2267b6-65d2-4e31-8b07-31e83016d792)

```text
Art. 52. Sauf convention contraire et quelle que soit l’intervention de l’utilisateur du réseau
dans les frais, le gestionnaire du réseau de distribution est propriétaire du raccordement et des
équipements de comptage.
Sans préjudice de l’alinéa 1er et sauf convention contraire, le gestionnaire du réseau de distribution
n’est pas propriétaire des installations situées en aval du point de prélèvement de l’utilisateur du réseau
de distribution.
```

### brugel-decision-80-2018-technical-regulations p-1342edd7fa4bda844b1fce64 (context by lk-1e2267b6-65d2-4e31-8b07-31e83016d792)

```text
Art. 53. § 1er. Sauf disposition légale ou réglementaire particulière, seul le gestionnaire du
réseau de distribution peut poser, adapter, déplacer, remplacer, enlever, entretenir et exploiter les
équipements dont il est propriétaire.
Le gestionnaire du réseau de distribution peut prendre les mesures nécessaires pour réaliser les
opérations visées à l’alinéa 1er, y compris la suspension de l’accès dans des circonstances
exceptionnelles. Ces mesures sont prises, le cas échéant, en concertation avec l’utilisateur du réseau
de distribution.
```

### brugel-decision-80-2018-technical-regulations p-83411fce9b3f65aea7fe6e69 (context by lk-1e2267b6-65d2-4e31-8b07-31e83016d792, lk-2675fa18-245b-4520-90b1-38834b50905e, lk-57124d01-35b5-4919-ace4-8ce71e59cd3c, lk-a4423e8e-6f8a-42ba-811e-7cf7d156fd53, lk-ca489ba9-afa1-4720-92de-d79b380b06d5, lk-ce253569-d9cd-46c4-b1f6-beac1690f912)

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

### brugel-decision-80-2018-technical-regulations p-7a95581f99253ed223ead086 (cited by lk-1e2267b6-65d2-4e31-8b07-31e83016d792, lk-2675fa18-245b-4520-90b1-38834b50905e, lk-57124d01-35b5-4919-ace4-8ce71e59cd3c, lk-a4423e8e-6f8a-42ba-811e-7cf7d156fd53, lk-ca489ba9-afa1-4720-92de-d79b380b06d5, lk-ce253569-d9cd-46c4-b1f6-beac1690f912)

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

### brugel-decision-80-2018-technical-regulations p-3143b2b453878a0263d8f9b0 (context by lk-1e2267b6-65d2-4e31-8b07-31e83016d792, lk-2675fa18-245b-4520-90b1-38834b50905e, lk-57124d01-35b5-4919-ace4-8ce71e59cd3c, lk-a4423e8e-6f8a-42ba-811e-7cf7d156fd53, lk-ca489ba9-afa1-4720-92de-d79b380b06d5, lk-ce253569-d9cd-46c4-b1f6-beac1690f912)

```text
ANNEXE A : Règlement technique pour la gestion du
réseau de distribution d’électricité en Région de Bruxelles-
Capitale et l’accès à celui-ci
Titre I. Dispositions générales
Chapitre 1. Principes généraux
Section 1. 1. Champ d’application et définition
```

### brugel-decision-414-2026-gas-technical-regulation p-6a9fbdee04caf202bd029c85 (context by lk-1e2267b6-65d2-4e31-8b07-31e83016d792, lk-2675fa18-245b-4520-90b1-38834b50905e, lk-57124d01-35b5-4919-ace4-8ce71e59cd3c, lk-a4423e8e-6f8a-42ba-811e-7cf7d156fd53, lk-ca489ba9-afa1-4720-92de-d79b380b06d5, lk-ce253569-d9cd-46c4-b1f6-beac1690f912)

```text
Article 1er. D’approuver la proposition de SIBELGA de modification du règlement technique pour la
gestion de réseau de distribution d’électricité et l'accès à celui-ci.
```

### brugel-decision-414-2026-gas-technical-regulation p-6acbe183a7517c0dae80a5be (cited by lk-1e2267b6-65d2-4e31-8b07-31e83016d792, lk-2675fa18-245b-4520-90b1-38834b50905e, lk-57124d01-35b5-4919-ace4-8ce71e59cd3c, lk-a4423e8e-6f8a-42ba-811e-7cf7d156fd53, lk-ca489ba9-afa1-4720-92de-d79b380b06d5, lk-ce253569-d9cd-46c4-b1f6-beac1690f912)

```text
Article 2. Que les modifications du règlement technique entrent en vigueur au 1er janvier 2027.
```

### brugel-decision-414-2026-gas-technical-regulation p-a87914c3f2f3146b8bdbbb94 (context by lk-1e2267b6-65d2-4e31-8b07-31e83016d792, lk-2675fa18-245b-4520-90b1-38834b50905e, lk-57124d01-35b5-4919-ace4-8ce71e59cd3c, lk-a4423e8e-6f8a-42ba-811e-7cf7d156fd53, lk-ca489ba9-afa1-4720-92de-d79b380b06d5, lk-ce253569-d9cd-46c4-b1f6-beac1690f912)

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

### brugel-decision-414-2026-gas-technical-regulation p-fce3f3215428000e04372440 (context by lk-1e2267b6-65d2-4e31-8b07-31e83016d792, lk-57124d01-35b5-4919-ace4-8ce71e59cd3c)

```text
§3. Le gestionnaire du réseau de distribution et le propriétaire du bien immeuble/ du site constituent
un droit réel d’usage qui reprend, entre autres, les modalités de prise en charge des coûts liés aux
modifications visées au paragraphe 2.
50
Section 1. 4. Règles applicables à tout raccordement et aux installations de l'utilisateur du
réseau
```

### brugel-decision-414-2026-gas-technical-regulation p-f0e214cfe05a52db9226ac60 (cited by lk-1e2267b6-65d2-4e31-8b07-31e83016d792, lk-57124d01-35b5-4919-ace4-8ce71e59cd3c)

```text
Art. 3.19. Tout raccordement, ainsi que toute installation de l'utilisateur du réseau, doivent
répondre aux dispositions légales et réglementaires, notamment celles définies dans le RGPT et le "
Codex pour le bien-être au travail " ainsi qu'aux normes NBN applicables aux installations de gaz
naturel.
```

### brugel-decision-414-2026-gas-technical-regulation p-f4498d7dbfce2de37f2d46d7 (cited by lk-1e2267b6-65d2-4e31-8b07-31e83016d792, lk-57124d01-35b5-4919-ace4-8ce71e59cd3c, lk-ca489ba9-afa1-4720-92de-d79b380b06d5)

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

### brugel-decision-414-2026-gas-technical-regulation p-9d4881e2e1f129223824745f (cited by lk-1e2267b6-65d2-4e31-8b07-31e83016d792, lk-57124d01-35b5-4919-ace4-8ce71e59cd3c, lk-ca489ba9-afa1-4720-92de-d79b380b06d5)

```text
§2. Avant la mise en service d'un point d'accès, l'utilisateur du réseau fournit au gestionnaire du réseau
de distribution la preuve que ses installations répondent aux obligations légales ou réglementaires
applicables.
Cette preuve doit être apportée par un rapport d'un installateur habilité ou d'un organisme de contrôle
agréé.
```

### brugel-decision-414-2026-gas-technical-regulation p-72cb45c4f16ab80a0412bf21 (context by lk-1e2267b6-65d2-4e31-8b07-31e83016d792)

```text
Art. 2.22. Le gestionnaire du réseau de distribution coordonne les travaux de suppression de la
colonne montante et, dans ce cadre, se concerte avec les propriétaires ou les entrepreneurs désignés
le cas échéant par ceux-ci conformément à l’Art. 2.21.
Le gestionnaire du réseau de distribution rétablit l’alimentation en gaz lorsque :
- les travaux sur le réseau de distribution et sur les installations intérieures ont été réalisés, et,
- le gestionnaire du réseau de distribution dispose d’une attestation de conformité des
installations de l’utilisateur du réseau, conformément aux dispositions réglementaires
applicables et, notamment, l’arrêté royal du 28 juin 1971.
45
Titre III : Code de raccordement
Chapitre 1. Dispositions générales
Section 1. 1. Généralités
```

### brugel-decision-414-2026-gas-technical-regulation p-a41d93f6d195cd27a55d2147 (cited by lk-1e2267b6-65d2-4e31-8b07-31e83016d792)

```text
Art. 3.1. Le présent Titre fixe les droits et obligations du gestionnaire du réseau de distribution
et les droits et obligations des utilisateurs du réseau en ce qui concerne le raccordement au réseau de
distribution. À ce titre, le présent Titre s’applique :
1° aux installations de raccordement ;
2° aux installations de l’utilisateur du réseau dont celles qui ont une influence non négligeable
sur le fonctionnement du réseau de distribution, sur le(s) raccordement(s) ou les installations
tierces.
Les équipements de comptage font partie du raccordement et sont la propriété du gestionnaire du
réseau de distribution. Les équipements de comptage font l’objet du Titre V pour ce qui concerne leurs
spécifications techniques, leur utilisation, leur entretien et le traitement des données qui en sont
issues.
Les raccordements et, sans préjudice des dispositions de la section 4.4., les installations des utilisateurs
du réseau existant lors de l'entrée en vigueur du présent règlement technique doivent satisfaire aux
dispositions du présent Titre.
```

### brugel-decision-414-2026-gas-technical-regulation p-e126b5f18e3da13373d136c1 (context by lk-1e2267b6-65d2-4e31-8b07-31e83016d792)

```text
Art. 3.2. L’emplacement du ou des points d’accès relatifs à un raccordement est précisé à
l’annexe II.
```

### brugel-decision-414-2026-gas-technical-regulation p-86747f0b546cdd3bd179923a (context by lk-1e2267b6-65d2-4e31-8b07-31e83016d792)

```text
Art. 3.76. §1er. Chaque installation d’un utilisateur du réseau, doit être conforme aux normes et
à la réglementation applicables, au présent règlement technique et, le cas échéant, au contrat de
raccordement.
```

### brugel-decision-414-2026-gas-technical-regulation p-6a23bf195f3151923d055cf4 (cited by lk-1e2267b6-65d2-4e31-8b07-31e83016d792)

```text
§2. Une installation de l'utilisateur du réseau existant au 29 novembre 2006 et qui ne répond pas aux
prescriptions du présent règlement technique ou du règlement technique du 13 juillet 2006, peut être
utilisée aussi longtemps que sa non-conformité ne provoque ou n'est susceptible de provoquer aucun
dommage ou aucune nuisance au personnel ou aux installations du gestionnaire du réseau de
distribution, et/ou aux installations d'un autre utilisateur du réseau.
Lors de la première modification ou extension substantielle de l’installation, celle-ci doit être mis(e) en
conformité avec les dispositions du présent règlement technique.
```

### brugel-decision-414-2026-gas-technical-regulation p-8b05dcb2fd3378a4479ac682 (context by lk-1e2267b6-65d2-4e31-8b07-31e83016d792)

```text
§3. Le gestionnaire du réseau de distribution ne peut pas être tenu responsable pour les dégâts et/ou
dommages éventuels subis par un utilisateur du réseau du fait du mauvais fonctionnement des
installations dû à leur non-conformité au présent règlement technique.
```

### brugel-decision-414-2026-gas-technical-regulation p-d00bc241370109c1223659e1 (cited by lk-1e2267b6-65d2-4e31-8b07-31e83016d792)

```text
Art. 3.3. Sauf convention contraire et quelle que soit l’intervention de l’utilisateur du réseau
dans les frais, le gestionnaire du réseau de distribution est propriétaire du raccordement et de
l’équipement de comptage utilisé dans le marché.
Sans préjudice de l’alinéa 1er et sauf convention contraire, le gestionnaire du réseau de distribution
n’est ni propriétaire ni responsable des installations situées en aval du point de prélèvement de
l’utilisateur du réseau.
```

### brugel-decision-414-2026-gas-technical-regulation p-ee70ca8d5ee1d6d1e11adda8 (context by lk-1e2267b6-65d2-4e31-8b07-31e83016d792)

```text
Art. 3.4. §1er. Sauf disposition légale ou réglementaire particulière, seul le gestionnaire du
réseau de distribution peut poser, adapter, déplacer, remplacer, enlever, entretenir et exploiter les
équipements dont il est propriétaire.
Le gestionnaire du réseau de distribution peut prendre les mesures nécessaires pour réaliser les
opérations visées à l’alinéa 1er y compris la suspension de l’accès dans des circonstances
exceptionnelles. Ces mesures sont prises, le cas échéant, en concertation avec l’utilisateur du réseau
ainsi que, si différent de ce dernier, le propriétaire du bien immeuble/site, ou le cas échéant son
mandataire.
```

### brugel-decision-80-2018-technical-regulations p-9978989c2abee6854408fbf5 (context by lk-2675fa18-245b-4520-90b1-38834b50905e, lk-a4423e8e-6f8a-42ba-811e-7cf7d156fd53, lk-ce253569-d9cd-46c4-b1f6-beac1690f912)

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

### brugel-decision-80-2018-technical-regulations p-ea937608c5fa1a21b777eaef (cited by lk-2675fa18-245b-4520-90b1-38834b50905e, lk-a4423e8e-6f8a-42ba-811e-7cf7d156fd53, lk-ce253569-d9cd-46c4-b1f6-beac1690f912)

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

### brugel-decision-80-2018-technical-regulations p-9dfdfb3bd42abdff58d33953 (context by lk-2675fa18-245b-4520-90b1-38834b50905e, lk-a4423e8e-6f8a-42ba-811e-7cf7d156fd53, lk-ce253569-d9cd-46c4-b1f6-beac1690f912)

```text
Art. 8. §1er. Le gestionnaire du réseau de distribution envoie chaque année, avant le 15 mai, un
rapport de qualité à Brugel.
Le gestionnaire du réseau de distribution y décrit la qualité de ses prestations durant l'année calendrier
écoulée.
```

### brugel-decision-414-2026-gas-technical-regulation p-e97f3aa7b32e0fe71dd0b880 (context by lk-2675fa18-245b-4520-90b1-38834b50905e, lk-a4423e8e-6f8a-42ba-811e-7cf7d156fd53, lk-ce253569-d9cd-46c4-b1f6-beac1690f912)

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

### brugel-decision-414-2026-gas-technical-regulation p-5df4be33d619f87cc615dda6 (cited by lk-2675fa18-245b-4520-90b1-38834b50905e, lk-a4423e8e-6f8a-42ba-811e-7cf7d156fd53, lk-ce253569-d9cd-46c4-b1f6-beac1690f912)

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

### brugel-decision-414-2026-gas-technical-regulation p-8157a5834602165b84d1a086 (context by lk-2675fa18-245b-4520-90b1-38834b50905e, lk-a4423e8e-6f8a-42ba-811e-7cf7d156fd53, lk-ce253569-d9cd-46c4-b1f6-beac1690f912)

```text
Art. 1.9. §1er. Le gestionnaire du réseau de distribution envoie, conformément aux délais repris
dans l’article 10, §4 de l’ordonnance, un rapport de qualité à BRUGEL.
Le gestionnaire du réseau de distribution y décrit la qualité de ses prestations durant l'année calendrier
écoulée.
```

### flemish-energy-decree-2009 p-e3a5f79baf5c9e7e478f5bfe (cited by lk-2ae0ca5f-3c23-4aab-b70d-02da76ec9170, lk-7ba40caa-ce46-4e5f-b210-a2e85e4b930c, lk-8748ce22-93c8-4aee-b9c3-362b725f28fc, lk-8a4d1789-3d32-43f0-b17a-0ff527914e45, lk-8bfdafae-308a-4750-ae2c-90497422f201)

```text
§ 1. Onverminderd artikel 13.4.7 kan het VEKA verslaggevers die herhaaldelijk fouten maken, verplichten om binnen een door het agentschap vastgestelde termijn te slagen voor een door of namens het agentschap georganiseerd examen. Verslaggevers die binnen deze termijn niet slagen voor dit examen, worden in hun activiteiten geschorst totdat zij alsnog slagen voor het examen.
Het VEKA kan tevens verslaggevers die blijk geven van kennelijke onbekwaamheid, die de erkenningsvoorwaarden niet naleven of die activiteiten uitvoeren die in strijd zijn met de bepalingen van artikel 11.1.6/1, § 1, tweede lid, schorsen in hun activiteiten, vermeld in dit decreet, voor een termijn die het VEKA zelf bepaalt, of de erkenning als verslaggever definitief intrekken. De Vlaamse Regering kan de gevallen bepalen waarbij vooraleer de schorsing van een verslaggever wordt opgeheven, hij dient te slagen voor een door of namens het VEKA georganiseerd examen.
Wanneer de verslaggever een rechtspersoon is, kan het VEKA de sanctie, vermeld in het eerste en tweede lid, opleggen aan één of meer van de natuurlijke personen, vermeld in artikel 1.1.3, 127°.
De Vlaamse Regering kan bijkomende voorwaarden koppelen aan de opheffing van een schorsing.
```

### flemish-energy-decree-2009 p-9c18a48977803fd916414ca1 (cited by lk-2ae0ca5f-3c23-4aab-b70d-02da76ec9170, lk-7ba40caa-ce46-4e5f-b210-a2e85e4b930c, lk-8748ce22-93c8-4aee-b9c3-362b725f28fc, lk-8a4d1789-3d32-43f0-b17a-0ff527914e45, lk-8bfdafae-308a-4750-ae2c-90497422f201)

```text
§ 2. Binnen een termijn van dertig dagen na de betekening van de beslissing van het VEKA, kan de betrokken verslaggever bij wege van aangetekend schrijven met ontvangstbewijs beroep aantekenen bij de minister. De verslaggever kan vragen om gehoord te worden.
De minister of zijn gemachtigde neemt een beslissing binnen een termijn van dertig dagen, die ingaat op de dag waarop het beroep is ontvangen.
Als de minister of zijn gemachtigde zijn beslissing niet heeft betekend binnen de in het vorige lid bepaalde termijn, wordt ervan uitgegaan dat het beroep werd ingewilligd.
```

### flemish-energy-decree-2009 p-99e5af68e6edc6cf584259e7 (context by lk-2ae0ca5f-3c23-4aab-b70d-02da76ec9170, lk-8748ce22-93c8-4aee-b9c3-362b725f28fc)

```text
§ 1. Het bedrag van de verschuldigde administratieve geldboete wordt aan de betrokkene meegedeeld per aangetekende zending, met vermelding van de redenen waarom de boete wordt opgelegd en met verwijzing naar de artikelen die van toepassing zijn. In voorkomend geval wordt de berekening bijgevoegd.
Indien de betrokkene het oneens is met de sanctie kan hij, binnen dertig dagen na de kennisgeving, vermeld in het eerste lid, het VEKA van zijn tegenargumenten op de hoogte brengen per aangetekende zending. Na het verstrijken van die termijn is de beslissing definitief.
Het VEKA kan zijn beslissing herroepen of het bedrag van de administratieve geldboete aanpassen als die tegenargumenten gegrond blijken te zijn. In dat geval vindt binnen de dertig dagen na het ontvangen van de tegenargumenten van de betrokkene een nieuwe kennisgeving plaats.
```

### flemish-energy-decree-2010 p-eead70fd32cd38618467da73 (context by lk-3d38da12-216b-43ac-a14b-b5a1a24fc5aa)

```text
§2. Het uitstel voor de gebouwen overeenkomstig artikel 6.7.5 is van rechtswege nietig als de uitzondering, vermeld in paragraaf 1, van toepassing is op dezelfde gebouwen.
```

### flemish-energy-decree-2010 p-35c601bef69a7465d227c02c (cited by lk-3d38da12-216b-43ac-a14b-b5a1a24fc5aa; excerpt; retrieve the complete passage with source.passages)

```text
§1. Uiterlijk op 1 april 2026 worden fotovoltaïsche zonnepanelen in dienst genomen op de gebouwen die aangesloten zijn op een afnamepunt met een afgenomen brutohoeveelheid elektriciteit van meer dan 250 MWh tijdens het kalenderjaar 2021 of het kalenderjaar 2022. Als op een afnamepunt de brutohoeveelheid elektriciteit pas vanaf het kalenderjaar 2023 meer dan 250 MWh bedraagt, worden uiterlijk op 1 januari van het vierde kalenderjaar dat volgt op het kalenderjaar waarin de afgenomen bruto hoeveelheid elektriciteit op een afnamepunt 250 MWh overschrijdt, fotovoltaïsche zonnepanelen in dienst genomen. Als op een afnamepunt de afgenomen brutohoeveelheid elektriciteit vanaf het kalenderjaar 2026 meer dan 100 MWh bedraagt, worden uiterlijk op 1 januari van het vierde kalenderjaar dat volgt op het kalenderjaar waarin de afgenomen brutohoeveelheid elektriciteit op een afnamepunt 100 MWh overschrijdt, fotovoltaïsche zonnepanelen in dienst genomen.
Als de horizontale dakoppervlakte van de gebouwen op het afnamepunt met een afgenomen brutohoeveelheid elektriciteit van meer dan 250 MWh, toeneemt door ingebruikname van nieuwe gebouwen die aangesloten zijn op dat afnamepunt, door bestaande gebouwen op dat afnamepunt aan te sluiten, of door uitbreiding van bestaande gebouwen aangesloten op dat afnamepunt worden uiterlijk op 1 januari van het vierde kalenderjaar dat volgt op de aansluiting van de nieuwe of bestaande gebouwen of de uitbreiding van het bestaande gebouw, fotovoltaïsche zonnepanelen in dienst genomen, rekening houdend met de nieuwe horizontale dakoppervlakte bij de toepassing van artikel 6.7.1, eerste lid. Als de horizontale dakoppervlakte van de gebouwen op het afnamepunt met een afgenomen brutohoeveelheid elektriciteit van meer dan 250 MWh wijzigt door het slopen en heropbouwen van gebouwen of door het vervangen van het dak van gebouwen die aangesloten zijn op dat afnamepunt, worden fotovoltaïsche zonnepanelen in dienst genomen, rekening houdend met de nieuwe of vernieuwde horizontale dakoppervlakte bij toepassing van artikel 6.7.1, eerste lid. Voor de afgenomen brutohoeveelheid elektriciteit vanaf het kalenderjaar 2026 wordt de drempel, vermeld in dit lid, verlaagd naar 100 MWh.
Aan de verplichting, vermeld in het eerste en tweede lid, kan worden voldaan door:
1° fotovoltaïsche zonnepanelen in dienst te nemen op daken van gebouwen
2° fotovoltaïsche zonnepanelen in dienst te nemen op gevels van gebouwen;
3° fo
[... 439 characters]
aanzien van efficiënt bodemgebruik, eventuele verstoring van de uitbatingsmogelijkheden en landschappelijke kwaliteiten zijn onderzocht.
De fotovoltaïsche zonnepanelen, vermeld in het derde lid, worden in dienst genomen op een van de volgende locaties om in aanmerking te worden genomen voor het voldoen aan de verplichting, vermeld in het eerste en tweede lid:
1° op gebouwen die zijn aangesloten op het afnamepunt, vermeld in het eerste en tweede lid, van de site waar de gebouwen, vermeld in het eerste en tweede lid, liggen
2° op de eigen site waar de gebouwen, vermeld in het eerste en tweede lid, liggen;
3° op een andere site dan de site, vermeld in punt 1° of 2°, als de productie-installatie levert aan een directe lijn die is aangesloten op het afnamepunt, vermeld in het eerste en tweede lid;
4° op een andere eigen site dan de site, vermeld in punt 1° of 2°, van de eigenaar, erfpachter of opstalhouder, vermeld in het zevende lid, in het Vlaamse Gewest;
5° op een site, die in het Vlaamse Gewest ligt, van een met de eigenaar, erfpachter of opstalhouder, vermeld in het zevende lid, verbonden vennootschap of rechtspersoon, als vermeld in artikel 1:20 van het Wetboek van vennootschappen en verenigingen.
Als de fotovoltaïsche zonnepanelen worden geplaatst op een locatie vermeld in het vierde lid, 4° of 5°, worden enkel fotovoltaïsche zonnepanelen die in dienst genomen zijn na 1 januari 2023 in rekening genomen om te voldoen aan de verplichting, vermeld in het eerste en tweede lid.
De verplichting, vermeld in het eerste en tweede lid, is niet van toepassing als het gemiddelde elektriciteitsverbruik van de drie voorafgaande kalenderjaren op het afnamepunt meer dan 10% lager is dan 250 MWh. Als op een afnamepunt de afgenomen brutohoeveelheid elektriciteit vanaf het kalenderjaar 2026 meer dan 100 MWh bedraagt, is de verplichting om uiterlijk op 1 januari van het vierde kalenderjaar dat volgt op het kalenderjaar waarin het elektriciteitsverbruik op een afnamepunt 100 MWh overschrijdt, fotovoltaïsche zonnepanelen in dienst te nemen, niet van toepassing als het gemiddelde elektriciteitsverbruik van de drie kalenderjaren voorafgaand aan het kalenderjaar waarin de drempel, vermeld in het eerste lid, voor het eerst werd overschreden, op het afnamepunt meer dan 10% lager is dan 100 MWh. In afwijking van dit lid blijft de verplichting vermeld, in het eerste lid en tweede lid, van toepassing als er in minstens één van de drie kalenderjaren voorafgaand aan het kalenderjaar waarin de drempel, vermeld in het eerste lid, voor het eerst werd overschreden, op het afnamepunt geen elektriciteitsverbruik is.
De verplichting, vermeld in het eerste en tweede lid, wordt opgelegd aan de publieke organisatie die respectievelijk de enige eigenaar, erfpachter of opstalhouder van de gebouwen is. Als meerdere publieke organisaties enige eigenaars, erfpachters of opstalhouders zijn van de gebouwen zijn ze in solidum ertoe gehouden om aan de verplichting te voldoen.
In afwijking van het zevende lid zijn de verschillende eigenaars, erfpachters of opstalhouders niet in solidum ertoe gehouden om aan de verplichting te voldoen als een van de eigenaars, erfpachters of opstalhouders zich bevindt in een procedure tot faillietverklaring als vermeld in boek XX, titel VI, van het Wetboek van economisch recht, of in een procedure van gerechtelijke reorganisatie als vermeld in boek XX, titel V/I, van het Wetboek van economisch recht, en het uitstel, vermeld in artikel 6.7.10, §2/2 van toepassing is voor een of meer gebouwen die aangesloten zijn op hetzelfde afnamepunt. Voor de periode waarin het uitstel, vermeld in artikel 6.7.10, §2/2 van toepassing is, wordt de verplichting, vermeld in het eerste en tweede lid, opgelegd aan de eigenaars, erfpachters of opstalhouders van de gebouwen, met uitzondering van de eigenaar, erfpachter of opstalhouder die zich bevindt in een procedure tot faillietverklaring als vermeld in boek XX, titel VI, van het Wetboek van economisch recht, of een procedure van gerechtelijke reorganisatie als vermeld in boek XX, titel V/I, van het Wetboek van economisch recht. De eigenaars, erfpachters of opstalhouders van de gebouwen, met uitzondering van de eigenaar, erfpachter of opstalhouder die zich bevindt in een procedure tot faillietverklaring als vermeld in boek XX, titel VI, van het Wetboek van economisch recht, of een procedure van gerechtelijke reorganisatie als vermeld in boek XX, titel V/I, van het Wetboek van economisch
[... 91 characters after]
```

### flemish-energy-decree-2010 p-d2a82d8e0bbec70cb039787d (context by lk-3d38da12-216b-43ac-a14b-b5a1a24fc5aa)

```text
§2. Het piekvermogen van de fotovoltaïsche zonnepanelen, vermeld in paragraaf 1, bedraagt:
1° vanaf 1 april 2026 minimaal 12,5 wattpiek per vierkante meter horizontale dakoppervlakte, vermeld in artikel 6.7.1, eerste lid;
2° vanaf 1 januari 2030 minimaal 18,75 wattpiek per vierkante meter horizontale dakoppervlakte, vermeld in artikel 6.7.1, eerste lid;
3° vanaf 1 januari 2035 minimaal 25 wattpiek per vierkante meter horizontale dakoppervlakte, vermeld in artikel 6.7.1, eerste lid.
Voor het verstrengingspad, vermeld in het eerste lid, 2° en 3°, wordt rekening gehouden met artikel 6.7.8, §3 voor het bepalen van het piekvermogen van de fotovoltaïsche zonnepanelen.
Het piekvermogen, vermeld in het eerste lid, wordt afgetopt op 35% van de brutohoeveelheid elektriciteit die is afgenomen in het kalenderjaar waarin de afgenomen bruto hoeveelheid elektriciteit voor het eerst aanleiding geeft tot het moeten voldoen aan de verplichting vermeld in paragraaf 1, uitgedrukt in kWh, gedeeld door 900 vollasturen. De kilowatt piek die door de voormelde berekening wordt verkregen, wordt afgerond op een geheel getal. Het kalenderjaar dat voor het eerst aanleiding geeft tot het moeten voldoen aan de verplichting, vermeld in paragraaf 1, wordt voor dit lid vastgesteld met toepassing van artikel 6.7.10/1.
Het piekvermogen van de fotovoltaïsche zonnepanelen wordt ook beperkt op basis van het maximaal nog aansluitbare injectievermogen op het afnamepunt van meer dan 250 MWh, of 100 MWh vanaf 2026. Het maximaal nog aansluitbaar injectievermogen op het toegangspunt volgt uit een door de eigenaar, erfpachter of opstalhouder van gebouwen als vermeld in artikel 6.7.7, aan het VEKA voorgelegde actuele netstudie elektriciteit die is uitgevoerd door de distributienetbeheerder of de beheerder van het plaatselijk vervoersnet. Daarbij wordt ook rekening gehouden met het injectievermogen dat al is ingenomen door de bestaande elektriciteitsproductie op het moment van de voormelde netstudie op het toegangspunt in kwestie of met het vermogen van elektriciteitsproductie uit hernieuwbare energiebronnen op het toegangspunt in kwestie die in dienst genomen zijn tegen de uiterste datum van indienstname van de installaties om te voldoen aan de PV-verplichting voor grote afnemers, vermeld in dit hoofdstuk. Het maximaal nog aansluitbaar injectievermogen dat wordt verkregen door de voormelde berekening wordt gedeeld door 0,7 om het te plaatsen piekvermogen van de fotovoltaïsche zonnepanelen te bepalen. Het te plaatsen piekvermogen dat door de voormelde berekening wordt verkregen, wordt naar boven afgerond op een geheel getal.
```

### flemish-energy-decree-2010 p-644e6de45eb2fe5f5dbd8c2b (context by lk-3d38da12-216b-43ac-a14b-b5a1a24fc5aa)

```text
([12]) Het resultaat van de deling van het moleculaire gewicht van CO2 (44,010 g/mol) door het moleculaire gewicht van koolstof (12,011 g/mol) is 3,664.
([13]) Akkerland als gedefinieerd door het IPCC.
([14]) Vaste gewassen worden gedefinieerd als meerjarige gewassen waarvan de stam gewoonlijk niet jaarlijks wordt geoogst, zoals hakhout met een korte omlooptijd en oliepalm.
([15]) Besluit 2010/335/EU van de Commissie van 10 juni 2010 betreffende richtsnoeren voor de berekening van de terrestrische koolstofvoorraden voor de doeleinden van bijlage V van Richtlijn 2009/28/EG (PB L 151 van 17.6.2010, blz. 19).
([16]) Verordening (EU) 2018/841 van het Europees Parlement en de Raad van 30 mei 2018 inzake de opname van broeikasgasemissies en -verwijderingen door landgebruik, verandering in landgebruik en bosbouw in het klimaat- en energiekader 2030 en tot wijziging van Verordening (EU) nr. 525/2013 en Besluit nr. 529/2013/EU (PB L 156 van 19.6.2018, blz. 1).
([17]) Richtlijn 2009/31/EG van het Europees Parlement en de Raad van 23 april 2009 betreffende de geologische opslag van kooldioxide en tot wijziging van Richtlijn 85/337/EEG van de Raad, de Richtlijnen 2000/60/EG, 2001/80/EG, 2004/35/EG, 2006/12/EG en 2008/1/EG en Verordening (EG) nr. 1013/2006 van het Europees Parlement en de Raad (PB L 140 van 5.6.2009, blz. 114).
([18]) Geldt alleen voor biobrandstoffen vervaardigd uit dierlijke bijproducten die als categorie 1- en categorie 2-materiaal zijn ingedeeld overeenkomstig Verordening (EG) nr. 1069/2009, waarvoor de emissies in verband met de hygiënisatie bij het uitsmelten niet in aanmerking worden genomen.
([19]) Standaardwaarden voor processen die gebruikmaken van WKK gelden alleen als alle proceswarmte van WKK afkomstig is.
([20]) Het vervoer van landbouwgrondstoffen naar de verwerkingsinstallatie is opgenomen in de waarde voor „teelt” overeenkomstig de methode in het verslag van de Commissie van 25 februari 2010 betreffende de duurzaamheidseisen voor het gebruik van vaste en gasvormige biomassa bij elektriciteitsproductie, verwarming en koeling. De waarde voor vervoer van silomais stemt overeen met 0,4 g CO2eq/MJ biogas.
([21]) Open opslag van digestaat leidt tot bijkomende emissies van methaan, die afhankelijk zijn van het weer, het substraat en de efficiëntie van de vergisting. Bij deze berekeningen worden de waarden geacht gelijk te zijn aan 0,05 MJ CH4/MJ biogas voor mest, 0,035 MJ CH4/MJ biogas voor mais en 0,01 MJ CH4/MJ biogas voor bioafval.
([22]) Gesloten opslag betekent dat het door het vergistingsproces verkregen digestaat wordt opgeslagen in een gasdichte tank, en het bijkomende biogas dat vrijkomt tijdens de opslag wordt beschouwd als gerecupereerd voor de productie van extra elektriciteit of biomethaan.
([23]) Deze categorie omvat de volgende categorieën van technologieën voor de omzetting van biogas in biomethaan: Pressure Swing Adsorption (PSA), Pressure Water Scrubbing (PWS), Membranes, Cryogenic, en Organic Physical Scrubbing (OPS). Het omvat een emissie van 0,03 MJ CH4/MJ biomethaan voor de emissie van methaan in de rookgassen.
([24]) Deze categorie omvat de volgende categorieën van technologieën voor de omzetting van biogas in biomethaan: Pressure Water Scrubbing (PWS) wanneer water wordt gerecycled, Pressure Swing Adsorption (PSA), Chemical Scrubbing, Organic Physical Scrubbing (OPS), Membranes en Cryogenic upgrading. Voor deze categorie wordt geen rekening gehouden met methaanemissies (als het rookgas methaan bevat, wordt dit verbrand).
```

### flemish-energy-decree-2010 p-a154499f549e6c2870b58841 (cited by lk-3d38da12-216b-43ac-a14b-b5a1a24fc5aa)

```text
In afwijking van artikel 6.7.2 tot en met 6.7.5 gelden de bepalingen in deze afdeling voor publieke organisaties als vermeld in artikel 7.7.3, §1, derde lid, van het Energiedecreet van 8 mei 2009, die de enige eigenaars, erfpachters of opstalhouders zijn van de gebouwen achter het afnamepunt, vermeld in artikel 6.7.7, eerste lid.
```

### flemish-energy-decree-2010 p-161b068f659f8e363058334a (context by lk-3d38da12-216b-43ac-a14b-b5a1a24fc5aa)

```text
Als een netgebruiker verzoekt om een digitale meter te plaatsen, zoals vermeld in artikel 4.1.22/2, 1° en 7° van het Energiedecreet van 8 mei 2009, bevestigt de distributienetbeheerder de ontvangst van deze aanvraag binnen tien werkdagen nadat hij de aanvraag van de netgebruiker heeft ontvangen.
Daarbij meldt de distributienetbeheerder aan de netgebruiker dat de centrale verwarmingsketel gekeurd moet zijn in overeenstemming met artikel 8 van het Besluit van de Vlaamse Regering van 8 december 2006 betreffende het onderhoud en het nazicht van centrale stooktoestellen voor de verwarming van gebouwen of voor de aanmaak van warm verbruikswater en dat enkel indien dit het geval is, de distributienetbeheerder instaat voor de eventuele kost voor heropstart of het opnieuw afstellen van de ketel, zoals bepaald in het zesde lid.
In geval van nieuwe decentrale productie-installaties met een AC-vermogen van meer dan 10 kVA, wordt tot 1 januari 2021 bij een metervervanging op verzoek van de netgebruiker een AMR-meter geplaatst.
In geval de plaatsing een expliciete vraag tot vervroegde plaatsing van een digitale meter voor elektriciteit of aardgas betreft, zoals vermeld in artikel 4.1.22/2, eerste lid, 7° van het Energiedecreet, wordt de digitale meter voor aardgas respectievelijk elektriciteit op hetzelfde moment geplaatst en staat de distributienetbeheerder in voor de kosten van de plaatsing en indienststelling van de meter die niet expliciet werd aangevraagd door de netgebruiker.
Behoudens ingeval de plaatsing van de digitale meter een aanpassing aan de aansluiting vergt of een wijziging of aanpassing van de meterlocatie dient te gebeuren, neemt de distributienetbeheerder de oude meetinrichting weg en plaatst hij een digitale meter binnen dertig werkdagen na de verzending aan de netgebruiker van de ontvangstbevestiging van de aanvraag.
Indien er kosten ontstaan voor de heropstart of het opnieuw afstellen van de centrale verwarmingsinstallatie als gevolg van de plaatsing van een digitale meter voor aardgas staat de distributienetbeheerder hiervoor in, indien de ketel gekeurd is in overeenstemming met artikel 8 van het besluit van de Vlaamse Regering van 8 december 2006 betreffende het onderhoud en het nazicht van centrale stooktoestellen voor de verwarming van gebouwen of voor de aanmaak van warm verbruikswater.
```

### flemish-energy-climate-various-provisions-2025-12-12 p-3dfa227e31436680289dd11d (context by lk-3d38da12-216b-43ac-a14b-b5a1a24fc5aa)

```text
§2. Het uitstel voor de gebouwen overeenkomstig artikel 6.7.5 is van rechtswege nietig als de uitzondering, vermeld in paragraaf 1, van toepassing is op dezelfde gebouwen.”.
```

### flemish-energy-climate-various-provisions-2025-12-12 p-0bafbd0b0b0c446002e9ae33 (cited by lk-3d38da12-216b-43ac-a14b-b5a1a24fc5aa)

```text
Artikel 50. ( ... - ... )
In artikel 6.7.8 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 17 februari 2023 en gewijzigd bij de besluiten van de Vlaamse Regering van 16 juni 2023, 3 mei 2024 en 2 mei 2025, worden de volgende wijzigingen aangebracht:
1° in paragraaf 1, vierde lid, punt 5° worden de woorden “verbonden vennootschap” vervangen door de woorden “verbonden vennootschap of rechtspersoon”;
2° in paragraaf 1, zesde lid worden de woorden “voorafgaande kalenderjaren” telkens vervangen door de zinsnede “kalenderjaren voorafgaand aan het kalenderjaar waarin de drempel, vermeld in het eerste lid, voor het eerst werd overschreden,”;
3° in paragraaf 1, het zesde lid worden de woorden “voorgaande drie kalenderjaren” vervangen door de zinsnede “drie kalenderjaren voorafgaand aan het kalenderjaar waarin de drempel, vermeld in het eerste lid, voor het eerst werd overschreden,”;
4° aan paragraaf 1 wordt achtste lid toegevoegd, dat luidt als volgt:
“In afwijking van het zevende lid zijn de verschillende eigenaars, erfpachters of opstalhouders niet in solidum ertoe gehouden om aan de verplichting te voldoen als een van de eigenaars, erfpachters of opstalhouders zich bevindt in een procedure tot faillietverklaring als vermeld in boek XX, titel VI, van het Wetboek van economisch recht, of in een procedure van gerechtelijke reorganisatie als vermeld in boek XX, titel V/I, van het Wetboek van economisch recht, en het uitstel, vermeld in artikel 6.7.10, §2/2 van toepassing is voor een of meer gebouwen die aangesloten zijn op hetzelfde afnamepunt. Voor de periode waarin het uitstel, vermeld in artikel 6.7.10, §2/2 van toepassing is, wordt de verplichting, vermeld in het eerste en tweede lid, opgelegd aan de eigenaars, erfpachters of opstalhouders van de gebouwen, met uitzondering van de eigenaar, erfpachter of opstalhouder die zich bevindt in een procedure tot faillietverklaring als vermeld in boek XX, titel VI, van het Wetboek van economisch recht, of een procedure van gerechtelijke reorganisatie als vermeld in boek XX, titel V/I, van het Wetboek van economisch recht. De eigenaars, erfpachters of opstalhouders van de gebouwen, met uitzondering van de eigenaar, erfpachter of opstalhouder die zich bevindt in een procedure tot faillietverklaring als vermeld in boek XX, titel VI, van het Wetboek van economisch recht, of een procedure van gerechtelijke reorganisatie als vermeld in boek XX, titel V/I, van het Wetboek van economisch recht, zijn voor deze periode in solidum ertoe gehouden om aan de verplichting te voldoen.”;
5° aan paragraaf 2, derde lid wordt een zin toegevoegd, die luidt als volgt:
“Het kalenderjaar dat voor het eerst aanleiding geeft tot het moeten voldoen aan de verplichting, vermeld in paragraaf 1, wordt voor dit lid vastgesteld met toepassing van artikel 6.7.10/1.”.
```

### flemish-energy-climate-various-provisions-2025-12-12 p-17440bc8eb374562e995c464 (context by lk-3d38da12-216b-43ac-a14b-b5a1a24fc5aa)

```text
Artikel 51. ( 08/01/2026 - ... )
In artikel 6.7.9 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 17 februari 2023 en gewijzigd bij de besluiten van de Vlaamse Regering van 16 juni 2023, 3 mei 2024 en 2 mei 2025, worden de volgende wijzigingen aangebracht:
1° in paragraaf 1, eerste lid, worden de woorden “In afwijking” vervangen door de woorden “Als alternatief voor of in aanvulling”;
2° in paragraaf 1, eerste lid, wordt het woord “hetzelfde” vervangen door het woord “het”;
3° in paragraaf 1, eerste lid, worden de woorden “verbonden vennootschap” vervangen door de woorden “verbonden vennootschap of rechtspersoon”;
4° in paragraaf 1, tweede lid, worden de zinnen “, als vermeld in artikel 6.7.8, §1. Als de hernieuwbare energietechnologie, vermeld in het eerste lid, geplaatst wordt om te voldoen aan het verstrengingspad vermeld in artikel 6.7.8, §2, eerste lid, 2° en 3°, moet deze hernieuwbare energietechnologie uiterlijk op respectievelijk 1 januari 2030 en 1 januari 2035 in dienst worden genomen als de datum waarop de fotovoltaïsche zonnepanelen in dienst moeten worden genomen zoals vermeld in artikel 6.7.8, §1, voor 1 januari 2030 ligt. Als de hernieuwbare energietechnologie, vermeld in het eerste lid, geplaatst wordt om te voldoen aan het verstrengingspad vermeld in artikel 6.7.8, §2, eerste lid 3°, moet deze hernieuwbare energietechnologie uiterlijk op 1 januari 2035 in dienst worden genomen als de datum waarop de fotovoltaïsche zonnepanelen in dienst moeten worden genomen zoals vermeld in artikel 6.7.8, §1, tussen 1 januari 2030 en 31 december 2034 ligt” opgeheven;
5° in paragraaf 1, derde lid, 3° worden tussen de zinsnede “voor ruimteverwarming,” en de woorden “als vermeld in het eerste lid” de woorden “voor sanitair warm water of voor een warmtepomp die niet uitsluitend proceswarmte levert” ingevoegd;
6° in paragraaf 1, derde lid, 3° en 4°, worden de woorden “equivalent warmtevermogen dat gelijk is aan het nominaal vermogen” telkens vervangen door de woorden “equivalent nominaal vermogen dat gelijk is aan het piekvermogen”;
7° in paragraaf 2, eerste lid worden de woorden “In afwijking” vervangen door de woorden “Als alternatief voor of in aanvulling”;
8° in paragraaf 2, eerste lid worden de woorden “in deze afdeling door te participeren” vervangen door de woorden “in deze afdeling door zelf of via een met hem verbonden vennootschap of rechtspersoon als vermeld in artikel 1:20 van het Wetboek van vennootschappen en verenigingen te participeren”;
9° in paragraaf 2, tweede lid, wordt de zin “, als vermeld in artikel 6.7.8, §1. Als de datum waarop de fotovoltaïsche zonnepanelen in dienst moeten worden genomen, als vermeld in artikel 6.7.8, §1, voor 1 januari 2030 ligt, kan voor het verstrengingspad, vermeld in artikel 6.7.8, §2, eerste lid, 2° en 3° een participatieovereenkomst worden aangegaan uiterlijk op respectievelijk 1 januari 2030 en 1 januari 2035. Als de datum waarop de fotovoltaïsche zonnepanelen in dienst moeten worden genomen, als vermeld in artikel 6.7.8, §1, tussen 1 januari 2030 en 31 december 2034 ligt, kan voor het verstrengingspad, vermeld in artikel 6.7.8, §2, eerste lid, 3° een participatieovereenkomst worden aangegaan uiterlijk op 1 januari 2035” opgeheven;
10° in paragraaf 2, derde lid worden de woorden “een van de volgende projecten” vervangen door de woorden ”een project”;
11° in paragraaf 2, derde lid, worden de zinnen “met als doel het plaatsen van:
1° nieuwe fotovoltaïsche zonnepanelen op de gebouwen, op de gevels van de gebouwen, op de gronden, op de carports of op de fietsenstallingen;
2° nieuwe fotovoltaïsche drijvende zonnepanelen;
2°/1 nieuwe overkoepelende fotovoltaïsche zonnepanelen binnen een agrarisch gebied, voor zover de fotovoltaïsche zonnepanelen de huidige en toekomstige bestemming van de onderliggende grond niet belemmeren;
3° nieuwe windturbines of repowering van een windturbine. In geval van een repowering van een windturbine wordt het extra nominaal vermogen na de repowering van de windturbine beschouwd;
4° nieuwe warmte-krachtinstallatie;
5° een nieuwe warmtepomp. In geval van een warmtepomp wordt alleen rekening gehouden met het hernieuwbare energiegedeelte en het gedeelte geproduceerd uit restwarmte van de warmteproductie;
6° een nieuwe fotovoltaïsch-thermische installatie;
```

### flemish-energy-decree-2010 p-420367dbc8bcbb7c3f64894a (context by lk-3d38da12-216b-43ac-a14b-b5a1a24fc5aa)

```text
De exploitant beschikt uiterlijk op 1 april 2023 over een geldige energieaudit onderneming, indien de exploitant een onderneming is. Vestigingen van ondernemingen die pas na 1 april 2023 voldoen aan de criteria, vermeld in artikel 6.5.9, voldoen binnen zes maanden aan de bepalingen van deze afdeling.
Als de exploitant een niet-commerciële instelling of een publiekrechtelijke rechtspersoon is, beschikt de exploitant uiterlijk op 1 januari 2024 over een geldige energieaudit onderneming. Vestigingen van niet-commerciële instellingen en publiekrechtelijke rechtspersonen die pas na 1 januari 2024 voldoen aan de criteria, vermeld in artikel 6.5.9, voldoen binnen zes maanden aan de bepalingen van deze afdeling.
Gebouweenheden die, conform de verplichting vermeld in titel IX, hoofdstuk II, afdeling II, beschikken over een geldig energieprestatiecertificaat niet-residentiële gebouwen, moeten niet opgenomen worden in de energieaudit, vermeld in het eerste en tweede lid. Het energieprestatiecertificaat van die niet-residentiële gebouwen dient mee opgeladen te worden in de webapplicatie, vermeld in artikel 6.5.14, samen met de energieaudit van de betrokken vestiging. Als de betrokken vestiging alleen bestaat uit een of meer gebouweenheden die, conform de verplichting vermeld in titel IX, hoofdstuk II, afdeling II, beschikken over een geldig energieprestatiecertificaat niet-residentiële gebouwen, wordt die vestiging vrijgesteld van de verplichting om een energieaudit op te stellen, op voorwaarde dat elk van de betrokken energieprestatiecertificaten niet-residentiële gebouwen opgeladen wordt in de webapplicatie vermeld in artikel 6.5.14.
```

### flemish-energy-decree-2010 p-526ebff5237d81539f6cb1ae (cited by lk-3d38da12-216b-43ac-a14b-b5a1a24fc5aa)

```text
De horizontale dakoppervlakte wordt berekend als de som over alle gebouwen die aangesloten zijn op hetzelfde afnamepunt van de deling van de horizontale dakoppervlakte van het gebouw door het aantal afnamepunten waarop het gebouw is aangesloten en waarvoor de verplichting, vermeld in artikel 6.7.3, §1, en 6.7.8, §1, geldt. De minister kan nadere regels vaststellen over de voorwaarden waaraan een gebouw voor de toepassing van dit hoofdstuk moet voldoen.
Installaties op basis van zonne-energie en hernieuwbare energietechnologieën die uit dienst zijn genomen of worden genomen, worden niet in aanmerking genomen om aan de verplichting, vermeld in afdeling II en afdeling III, te voldoen.
Voor de toepassing van dit hoofdstuk wordt als datum van indienstname van de installatie de datum bedoeld van de ontvankelijke en volledig verklaarde aanmelding van de operationele installatie aan de elektriciteitsnetbeheerder, aan de beheerder van het plaatselijk vervoersnet van elektriciteit, aan de elektriciteitstransmissienetbeheerder, aan de beheerder van gesloten distributienetten en aan de beheerders van de netten, vermeld in artikel 2, 41° en 42°, van de federale Elektriciteitswet. Als de aanmelding zoals vermeld in dit lid, niet vereist is, geldt de datum van indienstname vermeld op de ontvankelijke melding aan de VREG als de datum van de indienstname van de installatie. Als ook een melding bij de VREG niet vereist is, kan de minister nadere regels bepalen met betrekking tot wat als de datum van indienstname van de installatie wordt beschouwd.
Als voor de toepassing van dit hoofdstuk gegevens aan het VEKA worden bezorgd door eigenaars, erfpachters of opstalhouders van gebouwen, afnemers van elektriciteit van die gebouwen, netbeheerders, de beheerder van het transmissienet, de beheerders van een gesloten distributienet, en de beheerders van de netten, vermeld in artikel 2, 41° en 42°, van de federale Elektriciteitswet, worden deze gegevens via elektronische weg bezorgd.
In afwijking van het vierde lid wordt voor de toepassing van dit hoofdstuk de datum van indienstname voor een warmtepomp gelijkgesteld met de datum van indienstname vermeld op het eerste volledige keuringsverslag opgesteld door een geaccrediteerde keuringsinstantie.
De volgende gegevens worden aan het VEKA bezorgd via een elektronisch formulier dat door het VEKA ter beschikking is gesteld:
a) aanvraagformulier voor uitstel conform artikel 6.7.5 of artikel 6.7.10;
b) getekende offerte voor dakvervanging;
c) de omgevingsvergunning voor stedenbouwkundige handelingen met betrekking tot sloop, in geval van sloop met heropbouw of sloop zonder heropbouw;
d) meldingsformulier voor sloop zonder heropbouw;
e) netstudie elektriciteit;
f) participatieovereenkomst;
g) lijst van participanten en participatienummers.
Het afnamepunt wordt in dit hoofdstuk geïdentificeerd door de EAN-code voor afname van de aansluiting op het elektriciteitsdistributienet, het transmissienet, een gesloten distributienet, het plaatselijk vervoersnet van elektriciteit en de netten, vermeld in artikel 2, 41° en 42°, van de federale Elektriciteitswet.
```

### flemish-energy-decree-2010 p-715b52d951325de4ee08a2e6 (context by lk-3d38da12-216b-43ac-a14b-b5a1a24fc5aa; excerpt; retrieve the complete passage with source.passages)

```text
§1. Uiterlijk op 1 april 2026 worden fotovoltaïsche zonnepanelen in dienst genomen op de gebouwen die aangesloten zijn op een afnamepunt met een afgenomen brutohoeveelheid elektriciteit van meer dan 1 GWh tijdens het kalenderjaar 2021 of het kalenderjaar 2022. Als op een afnamepunt de afgenomen brutohoeveelheid elektriciteit pas vanaf het kalenderjaar 2023 meer dan 1 GWh bedraagt, worden uiterlijk op 1 januari van het vierde kalenderjaar dat volgt op het kalenderjaar waarin de afgenomen brutohoeveelheid elektriciteit op een afnamepunt 1 GWh overschrijdt, fotovoltaïsche zonnepanelen in dienst genomen.
Als de horizontale dakoppervlakte van de gebouwen op het afnamepunt met een afgenomen brutohoeveelheid elektriciteit van meer dan 1 GWh, toeneemt door ingebruikname van nieuwe gebouwen die aangesloten zijn op dat afnamepunt, door bestaande gebouwen op dat afnamepunt aan te sluiten, of door uitbreiding van bestaande gebouwen aangesloten op dat afnamepunt worden uiterlijk op 1 januari van het vierde kalenderjaar dat volgt op de aansluiting van de nieuwe of bestaande gebouwen of de uitbreiding van het bestaande gebouw, fotovoltaïsche zonnepanelen in dienst genomen, rekening houdend met de nieuwe horizontale dakoppervlakte bij de toepassing van artikel 6.7.1, eerste lid. Als de horizontale dakoppervlakte van de gebouwen op het afnamepunt met een afgenomen brutohoeveelheid elektriciteit van meer dan 1 GWh, wijzigt door het slopen en heropbouwen van gebouwen of door het vervangen van het dak van gebouwen die aangesloten zijn op dat afnamepunt, worden fotovoltaïsche zonnepanelen in dienst genomen, rekening houdend met de nieuwe of vernieuwde horizontale dakoppervlakte bij toepassing van artikel 6.7.1, eerste lid.
Aan de verplichting, vermeld in het eerste en tweede lid, kan worden voldaan door:
1° fotovoltaïsche zonnepanelen in dienst te nemen op daken van gebouwen;
2° fotovoltaïsche zonnepanelen in dienst te nemen op gevels van gebouwen;
3° fotovoltaïsche zonnepanelen in dienst te nemen op carports;
4° fotovoltaïsche zonnepanelen in dienst te nemen op fietsenstallingen;
5° fotovoltaïsche zonnepanelen in dienst te nemen op gronden;
6° drijvende fotovoltaïsche zonnepanelen in dienst te nemen;
7° overkoepelende fotovoltaïsche zonnepanelen in dienst te nemen binnen een agrarisch gebied, waarbij in het kader van de vergunningsaanvraag de mogelijke effecten van de inplanting ten aanzien van efficiënt bodemgebruik, eventuele verstoring van de uitbatingsmogelijkheden en landschappelijke kwaliteiten zijn onderzocht.
De fotovoltaïsche zonnepanelen, vermeld in het derde lid, worden in dienst genomen op een van de volgende locaties om in aanmerking te worden genomen om te voldoen aan de verplichting, vermeld in het eerste en tweede lid:
1° op gebouwen die zijn aangesloten op het afnamepunt, vermeld in het eerste en tweede lid, van de site waar de gebouwen, vermeld in het eerste en tweede lid, liggen;
2° op de eigen site waar de gebouwen, vermeld in het eerste en tweede lid, liggen;
3° op een andere site dan de site, vermeld in punt 1° of 2°, als de productie-installatie levert aan een directe lijn die is aangesloten op het afnamepunt, vermeld in het eerste en tweede lid;
4° op een andere eigen site dan de site, vermeld in punt 1° of 2°, van de eigenaar, erfpachter of opstalhouder, vermeld in het zevende lid, in het Vlaamse Gewest;
5° op een site, die in het Vlaamse Gewest ligt, van een met de eigenaar, erfpachter of opstalhouder, vermeld in het zevende lid, verbonden vennootschap of rechtspersoon, als vermeld in artikel 1:20 van het Wetboek van vennootschappen en verenigingen.
Als de fotovoltaïsche zonnepanelen worden geplaatst op een locatie vermeld in het vierde lid, 4° of 5°, worden enkel fotovoltaïsche zonnepanelen die in dienst genomen zijn na 1 januari 2023 in rekening genomen om te voldoen aan de verplichting, vermeld in het eerste en tweede lid.
De verplichting, vermeld in het eerste en tweede lid, is niet van toepassing als het gemiddelde elektriciteitsverbruik van de drie kalenderjaren voorafgaand aan het kalenderjaar waarin de drempel, vermeld in het eerste lid, voor het eerst werd overschreden, op het afnamepunt meer dan 10% lager is dan 1 GWh. In afwijking hiervan blijft de verplichting, vermeld in het eerste lid en tweede lid, van toepassing als er in minstens één van de voorgaande drie kalenderjaren op het afnamepunt geen elektriciteitsverbruik is.
De verplichting, vermeld in het eerste en tweede lid, wordt opgelegd aan respectievelijk de eigenaar, de erfpachter of de opstalhouder van de gebouwen. Als er verschillende eigenaars, erfpachters of opstalhouders van de gebouwen zijn, zijn ze in solidum ertoe gehouden om aan de verplichting te voldoen.
In afwijking van het zevende lid zijn de verschillende eigenaars, erfpachters of opstalhouders niet in solidum ertoe gehouden om aan de verplichting te voldoen als een van de eigenaars, erfpachters of opstalhouders zich bevindt in een procedure tot faillietverklaring als vermeld in boek XX, titel VI, van het Wetboek van economisch recht, of in een procedure van gerechtelijke reorganisatie als vermeld in boek XX, titel V/I, van het Wetboek van economisch recht, en het uitstel, vermeld in artikel 6.7.5, §2/2, van toepassing is voor een of meer gebouwen die aangesloten zijn op hetzelfde afnamepunt. Voor de periode waarin het uitstel, vermeld in artikel 6.7.5, §2/2, van toepassing is, wordt de verplichting, vermeld in het eerste en tweede lid, opgelegd aan de eigenaars, erfpachters of opstalhouders van de gebouwen, met uitzondering van de eigenaar, erfpachter of opstalhouder die zich bevindt in een procedure tot faillietverklaring als vermeld in boek XX, titel VI, van het Wetboek van economisch recht, of in een procedure van gerechtelijke reorganisatie als vermeld in boek XX, titel V/I, van het Wetboek van economisch recht. De eigenaars, erfpachters of opstalhouders van de gebouwen, met uitzondering van de eigenaar, erfpachter of opstalhouder die zich bevi
[... 324 more characters]
```

### brugel-decision-80-2018-technical-regulations p-f89ca107fab35ddba7f7a690 (context by lk-57124d01-35b5-4919-ace4-8ce71e59cd3c, lk-ca489ba9-afa1-4720-92de-d79b380b06d5)

```text
§ 3. Lors de la mise en service d'un point d'accès, le gestionnaire du réseau de distribution s'assure,
selon les procédures en vigueur, que l'installation de l'utilisateur du réseau de distribution est étanche
à la pression de distribution.
```

### brugel-decision-80-2018-technical-regulations p-e83d7af180d2ea28ffea27a5 (context by lk-57124d01-35b5-4919-ace4-8ce71e59cd3c, lk-ca489ba9-afa1-4720-92de-d79b380b06d5)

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

### brugel-decision-80-2018-technical-regulations p-778c791d4d126a4f8f1c2787 (cited by lk-57124d01-35b5-4919-ace4-8ce71e59cd3c, lk-ca489ba9-afa1-4720-92de-d79b380b06d5)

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

### brugel-decision-80-2018-technical-regulations p-f5aa9faef98bccd34f70c626 (cited by lk-57124d01-35b5-4919-ace4-8ce71e59cd3c, lk-ca489ba9-afa1-4720-92de-d79b380b06d5)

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

### brugel-decision-414-2026-gas-technical-regulation p-c243553d4e83bef0043e86d7 (context by lk-57124d01-35b5-4919-ace4-8ce71e59cd3c, lk-ca489ba9-afa1-4720-92de-d79b380b06d5)

```text
§3. Lors de la mise en service d'un point d'accès, le gestionnaire du réseau de distribution s'assure,
selon les procédures en vigueur, que l'installation de l'utilisateur du réseau est étanche à la pression
de distribution.
```

### brugel-decision-414-2026-gas-technical-regulation p-9dd242c622cfa265d8f16fab (context by lk-57124d01-35b5-4919-ace4-8ce71e59cd3c, lk-ca489ba9-afa1-4720-92de-d79b380b06d5)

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

### brugel-decision-414-2026-gas-technical-regulation p-898987424591c7b0b576d7a3 (cited by lk-57124d01-35b5-4919-ace4-8ce71e59cd3c, lk-ca489ba9-afa1-4720-92de-d79b380b06d5)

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

### brugel-decision-414-2026-gas-technical-regulation p-11fea4c3c713d35be8df5617 (cited by lk-57124d01-35b5-4919-ace4-8ce71e59cd3c, lk-ca489ba9-afa1-4720-92de-d79b380b06d5)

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

### flemish-energy-decree-2009 p-794cdb4818d644fb950addef (context by lk-7ba40caa-ce46-4e5f-b210-a2e85e4b930c, lk-8748ce22-93c8-4aee-b9c3-362b725f28fc, lk-8a4d1789-3d32-43f0-b17a-0ff527914e45, lk-8bfdafae-308a-4750-ae2c-90497422f201)

```text
§ 5. Als een overtreding van de verplichting, vermeld in paragraaf 3, eerste lid, of in paragraaf 4, eerste en tweede lid, wordt vastgesteld, maant het VEKA de verslaggever aan om binnen een vastgestelde termijn de verplichting na te leven. Als de verslaggever bij het verstrijken van die termijn in gebreke blijft, legt het VEKA een administratieve geldboete van 500 euro op voor elke nieuwe EPB-aangifte die niet of te laat is ingediend. Het VEKA legt ook een nieuwe termijn vast waarin de betreffende verplichting moet worden nageleefd.
Als de verslaggever bij het verstrijken van de termijn, vermeld in het eerste lid, in fine, in gebreke blijft, legt het VEKA de verslaggever een administratieve geldboete op in de vorm van een dwangsom. Die bedraagt 10 euro per dag dat de termijn, vermeld in het eerste lid, wordt overschreden.
```

### flemish-energy-decree-2009 p-e4ac82810b81b45132459c17 (context by lk-8748ce22-93c8-4aee-b9c3-362b725f28fc, lk-8bfdafae-308a-4750-ae2c-90497422f201)

```text
De Vlaamse Regering legt de berekeningsmethode van de energieprestatie van een gebouw vast op basis van het algemene kader in de bijlage van de richtlijn 2010/31/EG.
De Vlaamse Regering kan daarbij bepalen dat gebouwen die gebruikmaken van innovatieve bouwconcepten of technologieën een alternatieve berekeningsmethode mogen toepassen. De Vlaamse Regering kan daarbij afwijkingen toestaan van de indieningstermijn, vermeld in artikel 11.1.8, § 1.
De Vlaamse Regering kan in het kader van de toepassing van de berekeningsmethode kwaliteitseisen en kwaliteitscontroles opleggen aan aannemers van werken en diensten en aan verslaggevers. De Vlaamse Regering kan nadere regels bepalen voor de manier waarop die eisen en controles worden uitgevoerd. De Vlaamse Regering kan eisen bepalen waaraan de personen of organisaties die de controles uitvoeren moeten voldoen.
De energieprestatie van een gebouw wordt op transparante wijze uitgedrukt.
```

### flemish-energy-decree-2009 p-5ab220046569b68baec21c40 (cited by lk-8748ce22-93c8-4aee-b9c3-362b725f28fc, lk-8bfdafae-308a-4750-ae2c-90497422f201)

```text
§ 1. Voor werken en handelingen aan gebouwen waarvoor met toepassing van artikel 11.1.1, § 1, EPB-eisen gelden, stelt de aangifteplichtige voor de aanvang van de werken en handelingen een verslaggever aan.
Die verslaggever vervult zijn opdracht onafhankelijk, objectief en neutraal ten aanzien van de aangifteplichtige. Tijdens het contact met de aangifteplichtige onthoudt hij zich ervan commerciële voorstellen te doen met betrekking tot energieleveringen aan het gebouw of met betrekking tot de te realiseren maatregelen om te voldoen aan de EPB-eisen. De functie van verslaggever is onverenigbaar met het beroep van aannemer. Ieder mandaat, iedere functie of activiteit, al dan niet bezoldigd, in dienst van een aannemingsbedrijf is dan ook verboden. De verslaggever mag de als onverenigbaar aangemerkte handelingen niet rechtstreeks en evenmin onrechtstreeks of met een tussenpersoon verrichten.
```

### flemish-energy-decree-2009 p-0dd8b0c7c5e81b22011767ca (context by lk-8748ce22-93c8-4aee-b9c3-362b725f28fc, lk-8bfdafae-308a-4750-ae2c-90497422f201)

```text
§ 2. Voorafgaand aan de start van de werken dient de verslaggever een berekening te maken met de maatregelen die door de architect en in voorkomend geval, de ontwerper van technische bouwsystemen zijn genomen om de EPB-eisen te halen. De verslaggever maakt de berekening op basis van de materialen en de keuzes die door de architect en de ontwerper van de technische bouwsystemen zijn gemaakt om aan de EPB-eisen te voldoen. De architect en de ontwerper van de technische bouwsystemen zijn ertoe gehouden die gegevens ter beschikking te stellen van de aangifteplichtige en de verslaggever.
Als de berekening aantoont dat het ontworpen gebouw niet zal voldoen aan de EPB-eisen, signaleert de verslaggever dat aan de aangifteplichtige en aan de architect. De verslaggever geeft hen één schriftelijk niet-bindend advies over hoe ze kunnen voldoen aan de EPB-eisen. Hij toont aan welke punten kunnen worden bijgestuurd en bakent de probleemzones af. De aangifteplichtige neemt mede op voorstel van de architect, de uiteindelijke beslissing over de maatregelen om te voldoen aan de EPB-eisen en de eventuele noodzakelijke bijsturingen.
```

### flemish-energy-decree-2009 p-65fa56880ba1193199e5d133 (context by lk-8748ce22-93c8-4aee-b9c3-362b725f28fc, lk-8a4d1789-3d32-43f0-b17a-0ff527914e45, lk-8bfdafae-308a-4750-ae2c-90497422f201)

```text
122° toegangspunt : afnamepunt of injectiepunt;
122° /1 toegangspunt voor thermische energie: afnamepunt voor thermische energie of injectiepunt voor thermische energie;
123° toegangsregister : register met alle toegangspunten van een bepaald net, dat opgesteld en beheerd wordt door de betrokken netbeheerder, transmissienetbeheerder of beheerder van het vervoernet, en waarin onder meer voor ieder toegangspunt de titularis van het toegangspunt en de toegangshouder worden vermeld;
124° toegangsregister voor het warmte- of koudenet: register met alle toegangspunten voor thermische energie van een bepaald warmte- of koudenet, dat opgesteld en beheerd wordt door de betrokken warmte- of koudenetbeheerder, waarin onder meer voor ieder toegangspunt voor thermische energie de titularis van het toegangspunt voor thermische energie en de toegangshouder voor thermische energie worden vermeld;
124°/1 totale bruikbare vloeroppervlakte: de som van de brutovloeroppervlakten van alle vloerniveaus binnen het beschermde volume van het gebouw, berekend volgens de door de Vlaamse Regering vastgelegde specificaties;
124°/2 totale vloeroppervlakte van het datacentrum: de totale vloeroppervlakte van alle verdiepingen van de structuur of groep structuren die het datacentrum vormt of vormen. Als de structuur van het datacentrum een andere primaire functie heeft, dan is de totale vloeroppervlakte van het datacentrum beperkt tot de som van de vloeroppervlakte die wordt ingenomen door de computerruimten van het datacentrum en de vloeroppervlakte die wordt ingenomen door de apparatuur die nodig is voor de goede werking van het datacentrum;
125° transmissienet : het transmissienet, vermeld in artikel 2, 7°, van de federale Elektriciteitswet;
125°/1 transmissienetbeheerder: de instantie die overeenkomstig de federale Elektriciteitswet als beheerder van het transmissienet is aangewezen;
126° tussenpersoon : elke natuurlijke persoon of rechtspersoon die elektriciteit of aardgas koopt met het oog op de doorverkoop aan een andere tussenpersoon of leverancier;
126°/0 tussenpersoon bij de levering van thermische energie: elke natuurlijke persoon of rechtspersoon die thermische energie koopt met het oog op de doorverkoop aan een eindgebruiker van thermische energie;
126/1° uitbating volgens de regels van de kunst : een uitbating overeenkomstig het « goede-huisvader »-beginsel en waarbij bovendien het potentieel aan energie-opwekking of energie-besparing ten aanzien van het vermogen van de installatie niet significant wordt onderbenut voor langdurige periodes door de expliciete of impliciete wil van de exploitant en/of eigenaar, en waarbij louter contractuele en/of commerciële overwegingen niet kunnen gelden als verschoning voor een langdurige onderbenutting van het potentieel van deze installatie. Kortdurende onderbenutting met het oog op een betere afstemming van elektriciteitsproductie en marktvraag of met het oog op een ondersteuning van het netbeheer beantwoordt wel aan het « goede-huisvader »-beginsel;
126° /1/1 VEKA: het agentschap, vermeld in titel II van het Energiebesluit van 19 november 2010;
126°/1/2 verbruiksinstallatie: een installatie die elektriciteit verbruikt of afneemt van het net die via een of meer aansluitingspunten met het elektriciteitsdistributienet of het plaatselijk vervoernet van elektriciteit verbonden is;
126/2° vergunningverlenend bestuursorgaan : het bestuursorgaan dat de omgevingsvergunning voor stedenbouwkundige handelingen aflevert;
126° /3 verordening 2016/631/EU: verordening 2016/631/EU van de Commissie van 14 april 2016 tot vaststelling van een netcode betreffende eisen voor de aansluiting van elektriciteitsproducenten op het net;
126° /4 verordening 2016/1388/EU: verordening 2016/1388/EU van de Commissie van 17 augustus 2016 tot vaststelling van een netcode voor aansluiting van verbruikers;
126°/4/1 verordening (EU) 2018/1999: verordening (EU) 2018/1999 van het Europees Parlement en de Raad van 11 december 2018 inzake de governance van de energie-unie en van de klimaatactie, tot wijziging van Verordeningen (EG) nr. 663/2009 en (EG) nr. 715/2009 van het Europees Parlement en de Raad, Richtlijnen 94/22/EG, 98/70/EG, 2009/31/EG, 2009/73/EG, 2010/31/EU, 2012/27/EU en 2013/30/EU van het Europees Parlement en de Raad, Richtlijnen 2009/119/EG en (EU) 2015/652 van de Raad, en tot intrekking van Verordening (EU) nr. 525/2013 van het Europees Parlement en de Raad;
126° /5 verordening (EU) 2019/943: verordening (EU) 2019/943 van het Europees Parlement en de Raad van 5 juni 2019 betreffende de interne markt voor elektriciteit;
126°/5/1 verordening (EU) 2024/1364: de gedelegeerde verordening (EU) 2024/1364 van de Commissie van 14 maart 2024 betreffende de eerste fase van de vaststelling van een gemeenschappelijke beoordelingsregeling van de Unie voor datacentra;
126°/6 verplichting tot het gebruik van energie uit hernieuwbare bronnen: steunregeling waarbij energieproducenten worden verplicht een bepaald aandeel energie uit hernieuwbare bronnen in hun productie op te nemen, energieleveranciers worden verplicht een bepaald aandeel energie uit hernieuwbare bronnen in de levering op te nemen of energieconsumenten worden verplicht een bepaald gedeelte van hun energieverbruik uit hernieuwbare bronnen te halen, met inbegrip van regelingen waarbij middels het gebruik van groencertifica- ten aan deze eisen kan worden voldaan;
```

### flemish-energy-decree-2009 p-ce289a8c65f644aa07002043 (cited by lk-8748ce22-93c8-4aee-b9c3-362b725f28fc, lk-8a4d1789-3d32-43f0-b17a-0ff527914e45, lk-8bfdafae-308a-4750-ae2c-90497422f201)

```text
127° verslaggever: de natuurlijke persoon of de rechtspersoon die in het kader van de energieprestatieregelgeving energieadvies aan de aangifteplichtige verstrekt en die instaat voor de decretaal verplichte rapporteringen, vermeld in titel XI, hoofdstuk I;
128° vervoersnet : het vervoersnet, vermeld in artikel 1, 10°, van de federale Gaswet;
129° vervoeronderneming : vervoeronderneming, vermeld in artikel 1, 9°, van de federale Gaswet;
130° ...;
131° Vlaamse Belastingdienst: het agentschap dat opgericht werd door het besluit van de Vlaamse Regering van 11 juni 2004 tot oprichting van het agentschap Vlaamse Belastingdienst;
131°/0 Vlaamse overheid: de entiteiten die vallen onder het toepassingsgebied van artikel I.3, 1°, van het Bestuursdecreet van 7 december 2018;
131°/0 Vlaamse Nutsregulator: de autonome dienst met rechtspersoonlijkheid, vermeld in het decreet van […] over de operationalisering van een Vlaamse Nutsregulator;
131°/0/1 Vlaamse Ombudsdienst: ombudsdienst, opgericht door het decreet van 7 juli 1998 houdende instelling van de Vlaamse Ombudsdienst;
131°/1 vloeibare biomassa : vloeibare brandstof voor energiedoeleinden andere dan vervoer, waaronder elektriciteit, verwarming en koeling, die geproduceerd is uit biomassa;
131/2° vollasturen :
a) voor groenestroomproductie is dit de netto groenestroomproductie over een bepaalde periode die in aanmerking komt voor groenestroomcertificaten, gedeeld door het nominaal vermogen uit hernieuwbare energiebronnen, rekening houdend met de groenfactor;
b) voor warmte-krachtbesparing is dit de netto warmte-krachtbesparing over een bepaalde periode die in aanmerking komt voor warmte-krachtcertificaten, gedeeld door het theoretisch vermogen aan warmte-krachtbesparing, dat berekend wordt op basis van de constructeursgegevens zoals die gebruikt werden voor het berekenen van de RPE die werd vastgelegd in de beslissing van de Vlaamse Nutsregulator;
131° /3 volledig geïntegreerde netwerkcomponenten: netwerkcomponenten die in het elektriciteitsdistributienet of het plaatselijk vervoernet van elektriciteit, met inbegrip van elektriciteitsopslagfaciliteiten, geïntegreerd zijn en die uitsluitend gebruikt worden om een veilig en betrouwbaar beheer van het elektriciteitsdistributienet of het plaatselijk vervoernet van elektriciteit te waarborgen, en niet voor balancerings- of congestiebeheer;
131° /4 vraagrespons: een vorm van flexibiliteit, namelijk de wijziging van het profiel van verbruik of de afname van elektriciteit door afnemers ten opzichte van hun normale of bestaande verbruikspatronen, in reactie op de externe signalen of lokaal gemeten netgerelateerde grootheden, of in reactie op de aanvaarding van het bod van de eindafnemer, individueel of via aggregatie, enerzijds om vraagvermindering of -verhoging voor een bepaalde prijs te verkopen op een elektriciteitsmarkt, de markt voor lokale congestie of op de georganiseerde markt, vermeld in artikel 2.4 van uitvoeringsverordening (EU) nr. 1348/2014 van de Commissie van 17 december 2014 inzake de informatieverstrekking overeenkomstig artikel 8, leden 2 en 6, van verordening (EU) nr. 1227/2011 van het Europees Parlement en de Raad betreffende de integriteit en transparantie van de groothandelsmarkt voor energie, of anderzijds om een dienst in het energiesysteem te verlenen;
132° ...;
133° wanbetaling : de niet-betaling of onvolledige betaling van minstens één elektriciteits- of aardgasfactuur;
133° /1 warmte- of koudeleverancier: elke natuurlijke persoon of rechtspersoon die thermische energie verkoopt via een warmte- of koudenet aan afnemers van thermische energie of aan tussenpersonen bij de levering van thermische energie;
133° /2 warmte- of koudenet: geheel van onderling verbonden leidingen en de daarmee verbonden hulpmiddelen die noodzakelijk zijn voor stadsverwarming of -koeling, met uitsluiting van netwerken op een industriële site;
133° /3 warmte- of koudenetbeheerder: de beheerder van een warmte- of koudenet;
133° /4 warmte- of koudeneteigenaar: de eigenaar van een warmte- of koudenet;
```

### flemish-energy-decree-2009 p-f3e3270558aba6e7250f0ec6 (context by lk-8748ce22-93c8-4aee-b9c3-362b725f28fc, lk-8a4d1789-3d32-43f0-b17a-0ff527914e45, lk-8bfdafae-308a-4750-ae2c-90497422f201)

```text
133° /5 warmte- of koudenetgebruiker: een natuurlijke persoon of rechtspersoon die warmte injecteert op of afneemt van een warmte- of koudenet;
133° /6 warmte- of koudeproducent: iedere natuurlijke persoon of rechtspersoon die thermische energie opwekt voor een warmte- of koudenet;
134° warmtedoorgangscoëfficiënt (of U-waarde) : de warmtedoorgang door een constructieonderdeel per eenheid van oppervlakte, eenheid van tijd en eenheid van temperatuurverschil tussen de omgevingen aan beide zijden van het deel, zoals die gedefinieerd is volgens de Belgische norm of de door de Vlaamse overheid vastgelegde specificaties;
135° warmtekrachtcertificaat : uniek, verhandelbaar, elektronisch en overdraagbaar immaterieel goed dat aantoont dat een bepaalde productie-installatie in een bepaalde periode een hoeveelheid primaire energiebesparing heeft gerealiseerd door gebruik te maken van kwalitatieve warmtekrachtkoppeling ten opzichte van een moderne referentiecentrale en een moderne referentieketel;
136° warmtekrachtinstallatie : installatie die in één proces thermische warmte en elektrische of mechanische energie opwekt;
137° warmtekrachtkoppeling : gelijktijdige opwekking in één proces van thermische warmte en elektrische of mechanische energie;
137/1° warmtepomp: voor wat de toepassing van titel VII, hoofdstuk VII, en titel X en XI betreft, een machine, toestel of installatie dat/die warmte uit de natuurlijke omgeving, zoals de lucht, het water of de bodem overdraagt aan gebouwen of industriële installaties door de natuurlijke warmtestroming om te keren van een lagere naar een hogere temperatuur of waar bij omkeerbare warmtepompen de warmtestroming ook van het gebouw naar de natuurlijke omgeving kan plaatsvinden;
137°/1/1 waterstof: elk product dat hoofdzakelijk bestaat uit waterstofmoleculen
137° /2 welzijnsvoorziening: een organisatie die erkend is door de Vlaamse Gemeenschap en activiteiten uitoefent op het gebied van het gezin, het maatschappelijk welzijn, het onthaal en de integratie van inwijkelingen, de mindervaliden, de bejaarden, de jeugdbescherming en de sociale hulpverlening aan gedetineerden met het oog op hun sociale re-integratie, vermeld in artikel 5, § 1, II, van de bijzondere wet van 8 augustus 1980 tot hervorming der instellingen;
138° werkmaatschappij : de privaatrechtelijke vennootschap waarin de distributienetbeheerder participeert of de publiekrechtelijke rechtspersoon die participeert in de distributienetbeheerder, die in naam en voor rekening van de distributienetbeheerder belast is met de exploitatie van zijn net en de toepassing van openbaredienstverplichtingen;
138° /0 Wonen in Vlaanderen: het intern verzelfstandigd agentschap dat is opgericht bij het besluit van de Vlaamse Regering van 16 december 2005 tot oprichting van het intern verzelfstandigd agentschap zonder rechtspersoonlijkheid Wonen in Vlaanderen;
138/1° Woningbouwwet: de wet van 9 juli 1971 tot regeling van de woningbouw en de verkoop van te bouwen of in aanbouw zijnde woningen;
139° wooneenheid : elke eenheid in een woongebouw die over de nodige woonvoorzieningen beschikt om autonoom te kunnen functioneren;
139° /1 zelfverbruik van energie: het zelf produceren en vervolgens momentaan verbruiken of opslaan van energie zonder dat de energie in het elektriciteitsdistributienet, het plaatselijk vervoernet van elektriciteit, een gesloten distributienet van elektriciteit of een warmtenet of koudenet geïnjecteerd wordt;
140° zorgwoning: gebouweenheid die voldoet aan de voorwaarden, vermeld in artikel 4.1.1, 18°, van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009.
```

### brugel-decision-414-2026-gas-technical-regulation p-6b28b88179c4891fb8e835bc (context by lk-a4423e8e-6f8a-42ba-811e-7cf7d156fd53, lk-ce253569-d9cd-46c4-b1f6-beac1690f912)

```text
L’ordonnance du 1er avril 2004 relative à l'organisation du marché du gaz en Région de Bruxelles-
Capitale, concernant des redevances de voiries en matière de gaz et d'électricité et portant
modification de l'ordonnance du 19 juillet 2001 relative à l'organisation du marché de l'électricité en
Région de Bruxelles-Capitale 19 juillet 2001 relative à l’organisation du marché de l’électricité en
Région de Bruxelles-Capitale (ci-après « ordonnance gaz »), prévoit, en son article 9, que :
« Le gestionnaire du réseau élabore une proposition de règlement technique pour la gestion de
son réseau et l'accès à celui-ci et le soumet à l'approbation de Brugel.
Brugel soumet, pour avis, la proposition de règlement technique aux administrations
concernées, aux utilisateurs effectifs ou potentiels du réseau et au Conseil. Ces avis sont remis
dans les trente jours.
Brugel notifie cette proposition, pour information, au Gouvernement. Elle adopte ensuite le
règlement technique, après examen de la proposition et des résultats du processus de
consultation. Des modifications aux règlements techniques en vigueur peuvent être proposées
à Brugel par le Gouvernement ou par le gestionnaire du réseau pour le réseau dont il a la
charge. (…) »
Il ressort de ce qui précède, que BRUGEL est chargée de l’approbation de la proposition de règlement
technique de Sibelga pour le réseau de gaz (ci-après « RT ») conformément à la procédure reprise
dans l’article.
BRUGEL prend la présente décision conformément à l’article précité.
2. Contexte de la procédure de modification
```

### brugel-decision-414-2026-gas-technical-regulation p-717c1358bf7e4bb7c90ed33d (cited by lk-a4423e8e-6f8a-42ba-811e-7cf7d156fd53, lk-ce253569-d9cd-46c4-b1f6-beac1690f912)

```text
Le gestionnaire du réseau de distribution (ci-après « GRD » ou « Sibelga ») a transmis le 19 mars 2026
à BRUGEL une proposition officielle de modification du règlement technique pour la gestion du
réseau de distribution de gaz en Région de Bruxelles-Capitale et l’accès à celui-ci, en vue de son
approbation par Brugel, conformément à l’ordonnance gaz.
La proposition de modification visait majoritairement à assurer une harmonisation du Règlement
technique gaz avec le Règlement technique électricité, lequel a fait l’objet d’une révision approfondie
en 2024. Cette harmonisation portait notamment sur l’alignement des règles relatives aux
consommations hors contrat et aux consommations non mesurées, sur les adaptations liées à
l’intégration du MIG 6 au sein du Règlement technique gaz, ainsi que sur l’introduction de différents
types d’équipements de comptage et des modalités de comptage correspondantes. Elle prévoit
également l’instauration d’un Code de données.
A la suite de la consultation publique, BRUGEL a rédigé un rapport de consultation au terme duquel il
n’a pas été jugé opportun de solliciter de SIBELGA d’introduire une proposition de RT modifiée car
ceci aurait débouché sur un désalignement entre les règlement techniques gaz et électricité.
3/4
3. Annexe de la décision
Le règlement technique pour la gestion du réseau de distribution de gaz et l’accès à celui-ci est joint
en annexe de la décision.
4. Recours
La présente décision peut faire l’objet d’une plainte en réexamen devant BRUGEL dans les deux mois
```

### brugel-decision-414-2026-gas-technical-regulation p-2722e33c98a006a7f3a8c4b9 (context by lk-a4423e8e-6f8a-42ba-811e-7cf7d156fd53, lk-ce253569-d9cd-46c4-b1f6-beac1690f912)

```text
suivant sa publication, conformément à l’article 30decies de l’ordonnance du 19 juillet 2001 relative à
l’organisation du marché de l’électricité en Région de Bruxelles-Capitale (ci-après « ordonnance
électricité »). Cette plainte n'a pas d'effet suspensif. Elle peut également faire l'objet d'un recours
devant la Cour des marchés de Bruxelles conformément à l’article 30undecies de l’ordonnance
électricité dans les trente jours à partir de la publication de celle-ci. En cas de plainte en réexamen
conformément à l'article 30decies, ce délai de trente jours est suspendu jusqu'à la notification de la
décision sur plainte de BRUGEL, ou en l'absence de décision de BRUGEL, jusqu'à l'expiration du délai
visé à l'article 30decies, § 2.
5. Décision
BRUGEL décide :
```

### brugel-decision-80-2018-technical-regulations p-0352518271515298835fd479 (cited by lk-ca489ba9-afa1-4720-92de-d79b380b06d5)

```text
et dans l'exploitation des installations de transport de gaz par canalisation ou ayant reçu, après le 15
octobre 2003, l'accréditation BELTEST (BELAC) conformément à l'arrêté royal du 22 décembre 1992
portant création d'un système d'accréditation des laboratoires d'essais et des organismes de contrôle
et en fixant les procédures et les conditions d'accréditation conformément aux critères des normes
de la série NBN-EN45000 ;
49°) Point d’accès : Point de Prestation de Service auquel un contrat d’achat ou de vente d’électricité
est associé ; lorsqu’un tel contrat est associé au Point de Prestation de Service, le point d’accès est
actif ; lorsqu’un tel contrat n’est pas associé au Point de Prestation de Service, le point d’accès est
inactif ;
98 / 169 05/12/2018
50°) Point d’injection : localisation physique du point où le gaz est injecté sur le réseau de
distribution ;
51°) Point d’interconnexion : point physique convenu mutuellement entre gestionnaires de réseaux
où est réalisée la connexion entre leurs réseaux respectifs ;
52°) Point de mesure : localisation physique du point où un équipement de comptage est relié à la
canalisation véhiculant le flux de gaz ;
53°) Point de prélèvement : localisation physique du point où le gaz est prélevé au réseau de
distribution ;
53°bis) Point de Prestation de Service (SDP) : une unité administrative liée à un point de tête par
laquelle un service rendu disponible par le gestionnaire du réseau de distribution. Le Point de Prestation
```

### brugel-decision-80-2018-technical-regulations p-0e59d34a84586ec0e5d0ed29 (context by lk-ca489ba9-afa1-4720-92de-d79b380b06d5)

```text
Service est identifié par le code EAN-GSRN du point de tête combiné au suffixe correspondant ;
54°) Point de raccordement : localisation physique du point où le raccordement est connecté au
réseau de distribution à la canalisation de distribution ou au branchement collectif ;
54°bis) point de tête : Point Virtuel lié au point de raccordement sur lequel un accès au réseau est
possible et associé à un ou plusieurs Point de Prestation de Service. Le point de tête est identifié par
un code EAN-GSRN ;
55°) Poste de détente : équipement destiné à abaisser la pression de service d’un niveau de moyenne
pression A ou B ;
56°) Prélèvement : extraction de gaz à partir du réseau de distribution ;
57°) Profil annuel d’utilisation : série de données dont chacune est relative à une période
élémentaire et mesurant ou estimant, pour celle-ci, la quantité de gaz prélevée ;
58°) Programme d’accès : prévision raisonnable des injections et prélèvements de gaz pour un point
d'accès et pour un jour donnés ;
59°) Qualité du gaz : composition du gaz conformément aux spécifications du gestionnaire du réseau
de transport ;
60°) Raccordement : ensemble des équipements constitutifs du branchement et des équipements
de comptage, reliant les installations de l’utilisateur du réseau de distribution au réseau de distribution
;
61°) Rapport du Corps des Mines : rapport comprenant les données relatives aux fuites et aux
recherches systématiques de fuites que les sociétés gazières doivent communiquer annuellement a
```

### brugel-decision-414-2026-gas-technical-regulation p-7014f6cede406bc125847ce1 (cited by lk-ca489ba9-afa1-4720-92de-d79b380b06d5)

```text
7
47°) Ordonnance : ordonnance du 1er avril 2004 relative à l'organisation du marché du gaz en
Région de Bruxelles-Capitale, concernant des redevances de voiries en matière de gaz et
d'électricité et portant modification de l'ordonnance du 19 juillet 2001 relative à
l'organisation du marché de l'électricité en Région de Bruxelles-Capitale ;
48°) Organisme de contrôle agréé : organisme de contrôle reconnu conformément à l'article 8 de
l'arrêté royal du 11 mars 1966 déterminant les mesures de sécurité à prendre lors de
l'établissement et dans l'exploitation des installations de transport de gaz par canalisation ou
ayant reçu, après le 15 octobre 2003, l'accréditation BELTEST (BELAC) conformément à
l'arrêté royal du 22 décembre 1992 portant création d'un système d'accréditation des
laboratoires d'essais et des organismes de contrôle et en fixant les procédures et les
conditions d'accréditation conformément aux critères des normes de la série NBN-EN45000 ;
49°) Point d’accès : unité administrative liée au point de raccordement sur lequel un accès au
réseau est possible et auquel des points de service peuvent être liés ;
50°) Point d’injection : localisation physique du point où le gaz est injecté sur le réseau de
distribution ;
51°) Point d’interconnexion : point physique convenu mutuellement entre gestionnaires de
réseaux où est réalisée la connexion entre leurs réseaux respectifs ;
52°) Point de mesure : localisation physique du point où un équipement de comptage est relié à
la canalisation véhiculant le flux de gaz ;
```

### brugel-decision-414-2026-gas-technical-regulation p-0f07e9e5dc0cb6c1c28731d9 (context by lk-ca489ba9-afa1-4720-92de-d79b380b06d5)

```text
53°) Point de prélèvement : localisation physique du point où le gaz est prélevé au réseau de
distribution ;
54°) Point de Prestation de Service (SDP) : une unité administrative liée à un point de tête par
laquelle un service rendu disponible par le gestionnaire du réseau de distribution. Le Point
de Prestation Service est identifié par le code EAN-GSRN du point de tête combiné au suffixe
correspondant ;
55°) Point de raccordement : localisation physique du point où le raccordement est connecté au
réseau de distribution à la canalisation de distribution ou au branchement collectif ;
56°) Point de service : unité administrative liée à un point d’accès par laquelle un service est rendu
disponible par le gestionnaire du réseau de distribution. Le point de service est identifié par
le code EAN-GSRN du point d’accès combiné au suffixe correspondant ;
57°) Point de tête : Point Virtuel lié au point de raccordement sur lequel un accès au réseau est
possible et associé à un ou plusieurs Point de Prestation de Service. Le point de tête est
identifié par un code EAN-GSRN ;
58°) Poste de détente : équipement destiné à abaisser la pression de service d’un niveau de
moyenne pression A ou B ;
59°) Prélèvement : extraction de gaz à partir du réseau de distribution ;
60°) Prestataire de services : acteur de marché faisant partie de l’ensemble d’acteurs regroupant
les détenteurs d’accès et les fournisseurs de services de données ;
61°) Profil annuel d’utilisation : série de données dont chacune est relative à une période
```

