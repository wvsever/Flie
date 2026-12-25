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
  "detail": "run by the remote factory executor at 19a05b1f428423299e33d5bd79244c34b723fb18"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.9,
  "detail": "run by the remote factory executor at 19a05b1f428423299e33d5bd79244c34b723fb18"
 }
]
```

## lk-2112da5c-393f-4a57-ab5c-4b6b9079edcc

- inputSha256: `2dc6f98ff99f43e21fe2d655399896bc68329722d8165445a7e3b1ce99fa1b03`
- dependencyDigests: `{}`
- passages: brugel-decision-80-2018-technical-regulations/p-738e51ab157b021bfccb9a85 (context), brugel-decision-80-2018-technical-regulations/p-af8d2b6e787d85d4babf827d (cited), brugel-decision-80-2018-technical-regulations/p-5cfb00092317a5a790dcb9ca (context), brugel-decision-80-2018-technical-regulations/p-83411fce9b3f65aea7fe6e69 (context), brugel-decision-80-2018-technical-regulations/p-7a95581f99253ed223ead086 (cited), brugel-decision-80-2018-technical-regulations/p-3143b2b453878a0263d8f9b0 (context), brugel-decision-414-2026-gas-technical-regulation/p-6a9fbdee04caf202bd029c85 (context), brugel-decision-414-2026-gas-technical-regulation/p-6acbe183a7517c0dae80a5be (cited), brugel-decision-414-2026-gas-technical-regulation/p-a87914c3f2f3146b8bdbbb94 (context), brugel-decision-414-2026-gas-technical-regulation/p-c9a2b12d7c496972fda97fbe (context), brugel-decision-414-2026-gas-technical-regulation/p-3f41e39ab85125c6520e8480 (cited), brugel-decision-414-2026-gas-technical-regulation/p-4563bce2dc70528f4d77b14a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2112da5c-393f-4a57-ab5c-4b6b9079edcc","kind":"threshold","title":"Brussels gas distribution technical regulation (Brugel decision 80, 2018, annex B) art. 61, from 1 January 2027 art. 3.11 (Brugel decision 414): the DSO may refuse a connection request if the cost of the necessary network extension is prohibitive (refusal notified to Brugel, criteria in the investment plan, from 1 January 2027 in the development plan); where the connection is more than 25 metres from the distribution pipe, or less but obstructed by an engineering structure, the extension cost is in any case prohibitive above EUR 40 per installed kilowatt, unless the DSO's investment is justified by network reinforcement or demand growth; the DSO makes an adapted offer if the applicant contributes to the extension cost","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46"],"evidence":[{"id":"e1","sourceId":"brugel-decision-80-2018-technical-regulations","passageId":"p-af8d2b6e787d85d4babf827d","quote":"Art. 61. Le gestionnaire du réseau de distribution peut refuser une demande de raccordement\nsi le coût de l'extension du réseau nécessaire à cette fin est prohibitif. Le refus est notifié à Brugel."},{"id":"e2","sourceId":"brugel-decision-80-2018-technical-regulations","passageId":"p-af8d2b6e787d85d4babf827d","quote":"Lorsque la distance entre le raccordement et la canalisation de distribution est supérieure à 25 mètres\nou lorsque cette distance est inférieure à 25 mètres mais est entravée par un ouvrage d’art, le coût de\nl’extension du réseau de distribution est en tout cas prohibitif s’il est supérieur, par kilowatt installé, à\n40 euros."},{"id":"e3","sourceId":"brugel-decision-80-2018-technical-regulations","passageId":"p-af8d2b6e787d85d4babf827d","quote":"Par dérogation à l’alinéa 3, si les investissements du gestionnaire du réseau de distribution se justifient\nen raison du renforcement du réseau de distribution ou du développement de la demande, le coût de\nl’extension n’est pas prohibitif.\nNonobstant l’alinéa 3, le gestionnaire du réseau de distribution fait une offre de raccordement adaptée\nsi le demandeur intervient dans le coût de l’extension du réseau de distribution."},{"id":"e4","sourceId":"brugel-decision-80-2018-technical-regulations","passageId":"p-af8d2b6e787d85d4babf827d","quote":"Le plan d'investissement détermine les critères objectifs et non discriminatoires permettant de qualifier\nde \"prohibitif\" le coût d'une extension réseau."},{"id":"e5","sourceId":"brugel-decision-80-2018-technical-regulations","passageId":"p-7a95581f99253ed223ead086","quote":"La présente décision entre en vigueur le 1er janvier 2019, à l’exception de l’article 267ter du\nrèglement technique électricité, qui entrera en vigueur à une date décidée par BRUGEL."},{"id":"e6","sourceId":"brugel-decision-414-2026-gas-technical-regulation","passageId":"p-6acbe183a7517c0dae80a5be","quote":"Article 2. Que les modifications du règlement technique entrent en vigueur au 1er janvier 2027."},{"id":"e7","sourceId":"brugel-decision-414-2026-gas-technical-regulation","passageId":"p-3f41e39ab85125c6520e8480","quote":"Art. 3.11. Le gestionnaire du réseau de distribution peut refuser une demande de raccordement\nsi le coût de l'extension du réseau nécessaire à cette fin est prohibitif. Le refus est notifié à BRUGEL."},{"id":"e8","sourceId":"brugel-decision-414-2026-gas-technical-regulation","passageId":"p-3f41e39ab85125c6520e8480","quote":"Le plan de développement détermine les critères objectifs et non discriminatoires permettant de\nqualifier de \"prohibitif\" le coût d'une extension réseau."},{"id":"e9","sourceId":"brugel-decision-414-2026-gas-technical-regulation","passageId":"p-3f41e39ab85125c6520e8480","quote":"l’extension du réseau de distribution est en tout cas prohibitif s’il est supérieur, par kilowatt installé, à\n40 euros."}],"actor":{"text":"Applicant for a gas connection (owner or developer, via its installer); the DSO decides.","evidenceIds":["e1"]},"action":{"text":"The DSO may refuse a gas connection whose network extension cost is prohibitive.","evidenceIds":["e1"]},"conditions":[{"text":"Criteria for 'prohibitive' are set in the investment plan until 31 December 2026 (art. 61) and in the development plan from 1 January 2027 (art. 3.11).","evidenceIds":["e4","e6","e8"]}],"exceptions":[{"text":"Not prohibitive where the investment is justified by reinforcement or demand growth; an adapted offer if the applicant contributes to the extension cost.","evidenceIds":["e3"]}],"timing":[{"text":"Until 31 December 2026 the rule is art. 61 of the 2018 regulation. From 1 January 2027 it is art. 3.11 of the amended regulation (Brugel decision 414, art. 2); the distances, the amount of EUR 40 and the exceptions stay the same, but the development plan replaces the investment plan as the source of the criteria.","evidenceIds":["e6","e7","e8","e9"]}],"quantities":[{"text":"More than 25 m from the distribution pipe (or less but obstructed by an engineering structure) and over EUR 40 per installed kW: prohibitive in any case.","evidenceIds":["e2"]}],"limitations":["Brugel decision 260 of 21 February 2024 (Gazette 18 March 2024, archived as brugel-decision-260-2024-gas-technical-regulation-gazette; its text layer is unreadable, and its page images were read on 10 December 2026) approves a limited amendment of this regulation, in force on 1 April 2024, in twenty articles: it replaces art. 9 and inserts arts. 9bis to 9sexies on unmeasured gas, inserts arts. 22bis, 180bis, 208bis, 208ter and 222bis, replaces arts. 208, 221 and 222 and amends arts. 135, 168, 178, 181 and 184. It does not touch art. 61. Its preamble names the regulation as approved by decision 80 and amended by Brugel decision 136 of 17 June 2020; the articles decision 136 changed are not in the saved texts, and the topics it lists (detail studies and metering above 56 kVA, the per-kVA contribution, postponed or cancelled planned works, reductions for early payment) do not concern art. 61. The same preamble announces a thorough revision of the gas regulation. Brugel decision 414 of 20 October 2026 (archived) approves the amended and renumbered gas regulation and puts the amendments into force on 1 January 2027; its art. 1 names the electricity regulation by a slip, but its title, legal basis (art. 9 of the gas ordinance) and annex concern gas. Its publication in the Official Gazette is not archived.","Art. 63 (standard connection: 24 mbar, at most 25 m³(n)/h, at most 10 m on private site, pipe on the same side of the carriageway within 15 m) is context not recorded here. New gas connections may also be restricted by Brussels energy-performance or heating rules outside this source.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-01-01","evidenceIds":["e5"],"note":"Brugel decision 80, which approves the 2018 gas regulation, enters into force on 1 January 2019. Which gas articles Brugel decision 136 of 17 June 2020 changed is not archived, but art. 61 and the text from 1 January 2027 state the same rule apart from the plan that sets the criteria. The 2014 regulation may have contained it earlier."},"applicationUntil":{"status":"OPEN_ENDED","note":"The rule continues after 31 December 2026 as art. 3.11 of the regulation as amended by Brugel decision 414. No end date in that text; later amendments not checked."},"intervals":[{"from":"2019-01-01","until":"2027-01-01","legalForce":"IN_FORCE","application":"APPLICABLE","boundaryKind":"HISTORICAL_VERSION","evidenceIds":["e5","e4"]},{"from":"2027-01-01","legalForce":"IN_FORCE","application":"APPLICABLE","boundaryKind":"AMENDMENT","evidenceIds":["e6","e8"]}],"verifiedOn":"2026-12-24"}}
```

## lk-22ad5613-f286-4fda-9d88-9ea78c626010

- inputSha256: `3d69c8d5de127022b3d50169641683feaf89cc696c1281df4d877f79f8e854a2`
- dependencyDigests: `{}`
- passages: brugel-decision-80-2018-technical-regulations/p-b9a3032b0ea94c3bd9f23452 (context), brugel-decision-80-2018-technical-regulations/p-6f7d31458de496c5db1b27c3 (cited), brugel-decision-80-2018-technical-regulations/p-7ec5e2bc5f4b8502e3806fa3 (context), brugel-decision-80-2018-technical-regulations/p-83411fce9b3f65aea7fe6e69 (context), brugel-decision-80-2018-technical-regulations/p-7a95581f99253ed223ead086 (cited), brugel-decision-80-2018-technical-regulations/p-3143b2b453878a0263d8f9b0 (context), brugel-decision-414-2026-gas-technical-regulation/p-6a9fbdee04caf202bd029c85 (context), brugel-decision-414-2026-gas-technical-regulation/p-6acbe183a7517c0dae80a5be (cited), brugel-decision-414-2026-gas-technical-regulation/p-a87914c3f2f3146b8bdbbb94 (context), brugel-decision-414-2026-gas-technical-regulation/p-a7eeb67bf2a638e452242f11 (context), brugel-decision-414-2026-gas-technical-regulation/p-ccdada31c0bf9a7fffa1a702 (cited), brugel-decision-414-2026-gas-technical-regulation/p-fdee678c83bb31404fbc5019 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-22ad5613-f286-4fda-9d88-9ea78c626010","kind":"obligation","title":"Brussels gas distribution technical regulation (Brugel decision 80, 2018, annex B) art. 26, from 1 January 2027 art. 1.48 (Brugel decision 414) with the same substance: in an emergency the DSO may take all actions it considers necessary for continuity of supply and the safety and reliability of the network, and takes preventive measures for announced or reasonably foreseeable exceptional events; if the network user or owner refuses to intervene, the DSO may, after formal notice without effect, temporarily suspend supply or act in the defaulting party's place at its cost; the measures bind all persons concerned","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46"],"evidence":[{"id":"e1","sourceId":"brugel-decision-80-2018-technical-regulations","passageId":"p-6f7d31458de496c5db1b27c3","quote":"Art. 26. Lorsqu’une situation d’urgence est invoquée, le gestionnaire du réseau de distribution\npeut entreprendre toutes les actions qu’il juge nécessaires pour la continuité de l’approvisionnement,\nla sécurité et la fiabilité du réseau de distribution."},{"id":"e2","sourceId":"brugel-decision-80-2018-technical-regulations","passageId":"p-6f7d31458de496c5db1b27c3","quote":"Lorsque, dans les situations d’urgence, l’utilisateur du réseau de distribution ou le propriétaire\nconcerné refuse d’intervenir, le gestionnaire du réseau de distribution peut, après mise en demeure\npréalable restée sans effet, suspendre temporairement l’alimentation ou se substituer à l’URD ou au\npropriétaire défaillant et mettre les frais de son intervention à leur charge."},{"id":"e3","sourceId":"brugel-decision-80-2018-technical-regulations","passageId":"p-6f7d31458de496c5db1b27c3","quote":"Les mesures que le gestionnaire du réseau de distribution prend ou impose dans le cadre du présent\narticle lient toutes les personnes concernées."},{"id":"e4","sourceId":"brugel-decision-80-2018-technical-regulations","passageId":"p-6f7d31458de496c5db1b27c3","quote":"Le gestionnaire du réseau de distribution prend toutes les mesures préventives nécessaires pour limiter\nles conséquences dommageables d’événements exceptionnels annoncés ou raisonnablement\nprévisibles."},{"id":"e5","sourceId":"brugel-decision-80-2018-technical-regulations","passageId":"p-7a95581f99253ed223ead086","quote":"La présente décision entre en vigueur le 1er janvier 2019, à l’exception de l’article 267ter du\nrèglement technique électricité, qui entrera en vigueur à une date décidée par BRUGEL."},{"id":"e6","sourceId":"brugel-decision-414-2026-gas-technical-regulation","passageId":"p-6acbe183a7517c0dae80a5be","quote":"Article 2. Que les modifications du règlement technique entrent en vigueur au 1er janvier 2027."},{"id":"e7","sourceId":"brugel-decision-414-2026-gas-technical-regulation","passageId":"p-ccdada31c0bf9a7fffa1a702","quote":"Art. 1.48. Lorsqu’une situation d’urgence est invoquée, le gestionnaire du réseau de distribution\npeut entreprendre toutes les actions qu’il juge nécessaires pour la continuité de l’approvisionnement,\nla sécurité et la fiabilité du réseau de distribution."},{"id":"e8","sourceId":"brugel-decision-414-2026-gas-technical-regulation","passageId":"p-ccdada31c0bf9a7fffa1a702","quote":"Lorsque, dans les situations d’urgence, l’utilisateur du réseau ou le propriétaire du bien immeuble\nconcerné refuse d’intervenir, le gestionnaire du réseau de distribution peut, après mise en demeure\npréalable restée sans effet, suspendre temporairement l’alimentation ou se substituer à l’utilisateur\ndu réseau ou au propriétaire défaillant et mettre les frais de son intervention à leur charge."}],"actor":{"text":"The gas DSO in an emergency; the network user or owner who must intervene; everyone concerned by the measures (including contractors on the site).","evidenceIds":["e1","e2","e3"]},"action":{"text":"Follow the DSO's emergency measures; a user or owner who refuses to intervene may face suspension of supply or substitution at its cost.","evidenceIds":["e2","e3"]},"conditions":[{"text":"Substitution or suspension only after a formal notice that had no effect.","evidenceIds":["e2"]}],"timing":[{"text":"Preventive measures for announced or reasonably foreseeable exceptional events.","evidenceIds":["e4"]},{"text":"Until 31 December 2026 the rule is art. 26 of the 2018 regulation. From 1 January 2027 it is art. 1.48 of the amended regulation (Brugel decision 414, art. 2); only the numbering and the terms change ('utilisateur du réseau', 'propriétaire du bien immeuble').","evidenceIds":["e6","e7","e8"]}],"limitations":["Brugel decision 260 of 21 February 2024 (Gazette 18 March 2024, archived as brugel-decision-260-2024-gas-technical-regulation-gazette; its text layer is unreadable, and its page images were read on 10 December 2026) approves a limited amendment of this regulation, in force on 1 April 2024, in twenty articles: it replaces art. 9 and inserts arts. 9bis to 9sexies on unmeasured gas, inserts arts. 22bis, 180bis, 208bis, 208ter and 222bis, replaces arts. 208, 221 and 222 and amends arts. 135, 168, 178, 181 and 184. It does not touch art. 26. Its preamble names the regulation as approved by decision 80 and amended by Brugel decision 136 of 17 June 2020; the articles decision 136 changed are not in the saved texts, and the topics it lists (detail studies and metering above 56 kVA, the per-kVA contribution, postponed or cancelled planned works, reductions for early payment) do not concern art. 26. The same preamble announces a thorough revision of the gas regulation. Brugel decision 414 of 20 October 2026 (archived) approves the amended and renumbered gas regulation and puts the amendments into force on 1 January 2027; its art. 1 names the electricity regulation by a slip, but its title, legal basis (art. 9 of the gas ordinance) and annex concern gas. Its publication in the Official Gazette is not archived.","Art. 27 (suspension of obligations made impossible by the emergency, financial obligations remain) is part of the batch but not recorded as a separate claim.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-01-01","evidenceIds":["e5"],"note":"Brugel decision 80, which approves the 2018 gas regulation, enters into force on 1 January 2019. Which gas articles Brugel decision 136 of 17 June 2020 changed is not archived, but art. 26 and the text from 1 January 2027 state the same rule. The 2014 regulation may have contained it earlier."},"applicationUntil":{"status":"OPEN_ENDED","note":"The rule continues after 31 December 2026 as art. 1.48 of the regulation as amended by Brugel decision 414. No end date in that text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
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

## lk-9df6161d-950e-4876-b1ed-524ca6778fcf

- inputSha256: `1ff330028212233e257d8deabad61e49bc9154e08d524c620bd058db5710a995`
- dependencyDigests: `{}`
- passages: brugel-decision-80-2018-technical-regulations/p-5080954823e6d968628cde4b (context), brugel-decision-80-2018-technical-regulations/p-ef0636f573c9abad24caae8a (cited), brugel-decision-80-2018-technical-regulations/p-a550e77c2eaef9a63b85588d (context), brugel-decision-80-2018-technical-regulations/p-83411fce9b3f65aea7fe6e69 (context), brugel-decision-80-2018-technical-regulations/p-7a95581f99253ed223ead086 (cited), brugel-decision-80-2018-technical-regulations/p-3143b2b453878a0263d8f9b0 (context), brugel-decision-414-2026-gas-technical-regulation/p-6a9fbdee04caf202bd029c85 (context), brugel-decision-414-2026-gas-technical-regulation/p-6acbe183a7517c0dae80a5be (cited), brugel-decision-414-2026-gas-technical-regulation/p-a87914c3f2f3146b8bdbbb94 (context), brugel-decision-414-2026-gas-technical-regulation/p-cc32bf04b887bca5e04e3226 (context), brugel-decision-414-2026-gas-technical-regulation/p-9524058b1336562367f70220 (cited), brugel-decision-414-2026-gas-technical-regulation/p-9b21a96c05923cda42ad39f0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9df6161d-950e-4876-b1ed-524ca6778fcf","kind":"obligation","title":"Brussels gas technical regulation 2018, art. 124, from 1 January 2027 art. 3.79 (Brugel decision 414) with the same substance: a network user who wishes to carry out, or have carried out, tests on the connection or on installations with a non-negligible influence on the distribution network, the connection(s) or another user's installations must first obtain the operator's written authorisation through a reasoned request naming the installations, the nature and technical data of the tests, the procedure (including who is responsible) and the schedule","jurisdiction":"BE-BRU","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brugel-decision-80-2018-technical-regulations","passageId":"p-ef0636f573c9abad24caae8a","quote":"Un utilisateur du réseau de distribution, qui souhaite effectuer lui-même ou faire\neffectuer des essais sur le raccordement ou sur des installations qui ont une influence non négligeable\nsur le réseau de distribution, sur le ou les raccordement(s) ou sur les installations d'un autre utilisateur\ndu réseau de distribution, doit obtenir à cet effet l'autorisation écrite préalable du gestionnaire du\nréseau de distribution."},{"id":"e2","sourceId":"brugel-decision-80-2018-technical-regulations","passageId":"p-ef0636f573c9abad24caae8a","quote":"Toute demande doit être motivée et mentionner la ou les installation(s) sur lesquelles porteront les\nessais, la nature et les données techniques des essais, la procédure (notamment le responsable des\nessais) et le calendrier."},{"id":"e3","sourceId":"brugel-decision-80-2018-technical-regulations","passageId":"p-ef0636f573c9abad24caae8a","quote":"Il avertit les parties qui, selon lui, sont concernées par les essais demandés."},{"id":"e4","sourceId":"brugel-decision-80-2018-technical-regulations","passageId":"p-ef0636f573c9abad24caae8a","quote":"le gestionnaire du réseau de distribution évalue\nl'opportunité de cette demande et se concerte, le cas échéant, avec le demandeur pour programmer\nles essais demandés."},{"id":"e5","sourceId":"brugel-decision-80-2018-technical-regulations","passageId":"p-7a95581f99253ed223ead086","quote":"La présente décision entre en vigueur le 1er janvier 2019, à l’exception de l’article 267ter du\nrèglement technique électricité, qui entrera en vigueur à une date décidée par BRUGEL."},{"id":"e6","sourceId":"brugel-decision-414-2026-gas-technical-regulation","passageId":"p-6acbe183a7517c0dae80a5be","quote":"Article 2. Que les modifications du règlement technique entrent en vigueur au 1er janvier 2027."},{"id":"e7","sourceId":"brugel-decision-414-2026-gas-technical-regulation","passageId":"p-9524058b1336562367f70220","quote":"obtenir à cet effet l'autorisation écrite préalable du gestionnaire du réseau de distribution.\nToute demande est motivée et mentionne la ou les installation(s) sur lesquelles porteront les essais,\nla nature et les données techniques des essais, la procédure (notamment le responsable des essais) et\nle calendrier."}],"actor":{"text":"Network user, including when it has a contractor perform the tests.","evidenceIds":["e1"]},"action":{"text":"Obtains the operator's prior written authorisation through a reasoned request before testing.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Tests on the connection or on installations with a non-negligible influence on the network, the connection(s) or another user's installations.","evidenceIds":["e1"]}],"timing":[{"text":"The request states the test schedule; the operator assesses whether the request is appropriate, where needed agrees the programming of the tests with the applicant, and warns the parties it considers concerned.","evidenceIds":["e2","e4","e3"]},{"text":"Until 31 December 2026 the rule is art. 124 of the 2018 regulation. From 1 January 2027 it is art. 3.79 of the amended regulation (Brugel decision 414, art. 2); only the numbering and some terms change.","evidenceIds":["e6","e7"]}],"limitations":["Archived Brugel decision no. 80 of 5 December 2018 (French PDF, SHA-256 89ec6a19…), Annex B: technical regulation for the management of the gas distribution network in the Brussels-Capital Region, art. 124. Authority INSTRUCTION: a regulation approved by the regulator Brugel, not a statute; its binding effect on network users rests on the Brussels gas ordinance, which was not read.","Brugel decision 260 of 21 February 2024 approved an amended gas technical regulation in force on 1 April 2024 (Gazette 18 March 2024, archived as brugel-decision-260-2024-gas-technical-regulation-gazette), and decision 136 (2020) amended the 2018 regulations; the regulation text in the archived 2024 Gazette copy is not machine-readable. The amending proposal of 2024 (sibelga-gas-technical-regulation-proposal-2024) does not list art. 124; which articles decision 136 changed was not verified. Brugel decision 414 of 20 October 2026 (archived) approves the amended and renumbered gas regulation and puts the amendments into force on 1 January 2027; its art. 1 names the electricity regulation by a slip, but its title, legal basis (art. 9 of the gas ordinance) and annex concern gas. Its publication in the Official Gazette is not archived.","PDF extraction marked EXTRACTED_WITH_GAPS; page footers such as '119 / 169 05/12/2018' and section headings are interleaved in the extracted text and were left out of the quotations.","Whether ordinary tightness tests of an indoor installation by an installer count as tests with 'non-negligible influence' is not answered by the text.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-01-01","evidenceIds":["e5"],"note":"Brugel decision 80, which approves the 2018 gas regulation, enters into force on 1 January 2019. Which gas articles Brugel decision 136 of 17 June 2020 changed is not archived, but art. 124 and the text from 1 January 2027 state the same rule. The 2014 regulation may have contained it earlier."},"applicationUntil":{"status":"OPEN_ENDED","note":"The rule continues after 31 December 2026 as art. 3.79 of the regulation as amended by Brugel decision 414. No end date in that text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-abe5b7b1-b80e-47dd-9d58-b845310124d1

- inputSha256: `883ba15c3c2574cdf7f89eb408233cc5bb64a531bc05eab96f5be3206e7bcaa8`
- dependencyDigests: `{}`
- passages: brugel-decision-80-2018-technical-regulations/p-de72d8d348cbeecce61272e8 (context), brugel-decision-80-2018-technical-regulations/p-7bf2b35af0b44cccab120a9c (cited), brugel-decision-80-2018-technical-regulations/p-4c5cbfb2754094a092250ac1 (context), brugel-decision-80-2018-technical-regulations/p-83411fce9b3f65aea7fe6e69 (context), brugel-decision-80-2018-technical-regulations/p-7a95581f99253ed223ead086 (cited), brugel-decision-80-2018-technical-regulations/p-3143b2b453878a0263d8f9b0 (context), brugel-decision-414-2026-gas-technical-regulation/p-6a9fbdee04caf202bd029c85 (context), brugel-decision-414-2026-gas-technical-regulation/p-6acbe183a7517c0dae80a5be (cited), brugel-decision-414-2026-gas-technical-regulation/p-a87914c3f2f3146b8bdbbb94 (context), brugel-decision-414-2026-gas-technical-regulation/p-b5165bf1626b5a28b86e9074 (context), brugel-decision-414-2026-gas-technical-regulation/p-6799efd39a3e14512ac7f7a2 (cited), brugel-decision-414-2026-gas-technical-regulation/p-47bf8afe9b023b928903ea3d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-abe5b7b1-b80e-47dd-9d58-b845310124d1","kind":"prohibition","title":"Brussels gas technical regulation 2018, art. 70, from 1 January 2027 art. 3.24 (Brugel decision 414) with the same substance: installations of one or more network users supplied through separate connections may not be linked to each other unless the distribution system operator gives prior written authorisation or the connection contract expressly provides for it with the arrangements","jurisdiction":"BE-BRU","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brugel-decision-80-2018-technical-regulations","passageId":"p-7bf2b35af0b44cccab120a9c","quote":"Des installations d'un ou plusieurs utilisateurs du réseau de distribution, alimentées par\ndes raccordements distincts, ne peuvent être reliées entre elles, sauf autorisation écrite préalable du\ngestionnaire du réseau de distribution ou convention explicite dans le contrat de raccordement avec\nprécision des modalités."},{"id":"e2","sourceId":"brugel-decision-80-2018-technical-regulations","passageId":"p-7a95581f99253ed223ead086","quote":"La présente décision entre en vigueur le 1er janvier 2019, à l’exception de l’article 267ter du\nrèglement technique électricité, qui entrera en vigueur à une date décidée par BRUGEL."},{"id":"e3","sourceId":"brugel-decision-414-2026-gas-technical-regulation","passageId":"p-6acbe183a7517c0dae80a5be","quote":"Article 2. Que les modifications du règlement technique entrent en vigueur au 1er janvier 2027."},{"id":"e4","sourceId":"brugel-decision-414-2026-gas-technical-regulation","passageId":"p-6799efd39a3e14512ac7f7a2","quote":"Art. 3.24. Des installations d'un ou plusieurs utilisateurs du réseau, alimentées par des\nraccordements distincts, ne peuvent être reliées entre elles, sauf autorisation écrite préalable du\ngestionnaire du réseau de distribution ou convention explicite dans le contrat de raccordement avec\nprécision des modalités."}],"actor":{"text":"Network users (and installers working on their gas installations) whose installations are fed by separate connections.","evidenceIds":["e1"]},"action":{"text":"Must not interconnect those installations.","evidenceIds":["e1"]},"exceptions":[{"text":"Prior written authorisation of the distribution system operator, or an explicit clause in the connection contract specifying the arrangements.","evidenceIds":["e1"]}],"timing":[{"text":"Until 31 December 2026 the rule is art. 70 of the 2018 regulation. From 1 January 2027 it is art. 3.24 of the amended regulation (Brugel decision 414, art. 2); only the numbering and some terms change.","evidenceIds":["e3","e4"]}],"limitations":["Archived Brugel decision no. 80 of 5 December 2018 (French PDF, SHA-256 89ec6a19…), Annex B: technical regulation for the management of the gas distribution network in the Brussels-Capital Region, art. 70. Authority INSTRUCTION: a regulation approved by the regulator Brugel, not a statute; its binding effect on network users rests on the Brussels gas ordinance, which was not read.","Brugel decision 260 of 21 February 2024 approved an amended gas technical regulation in force on 1 April 2024 (Gazette 18 March 2024, archived as brugel-decision-260-2024-gas-technical-regulation-gazette), and decision 136 (2020) amended the 2018 regulations; the regulation text in the archived 2024 Gazette copy is not machine-readable. The amending proposal of 2024 (sibelga-gas-technical-regulation-proposal-2024) does not list art. 70; which articles decision 136 changed was not verified. Brugel decision 414 of 20 October 2026 (archived) approves the amended and renumbered gas regulation and puts the amendments into force on 1 January 2027; its art. 1 names the electricity regulation by a slip, but its title, legal basis (art. 9 of the gas ordinance) and annex concern gas. Its publication in the Official Gazette is not archived.","PDF extraction marked EXTRACTED_WITH_GAPS; page footers such as '119 / 169 05/12/2018' and section headings are interleaved in the extracted text and were left out of the quotations.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-01-01","evidenceIds":["e2"],"note":"Brugel decision 80, which approves the 2018 gas regulation, enters into force on 1 January 2019. Which gas articles Brugel decision 136 of 17 June 2020 changed is not archived, but art. 70 and the text from 1 January 2027 state the same rule. The 2014 regulation may have contained it earlier."},"applicationUntil":{"status":"OPEN_ENDED","note":"The rule continues after 31 December 2026 as art. 3.24 of the regulation as amended by Brugel decision 414. No end date in that text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-bb91c10f-19df-43a9-87f7-38c61a7ce2fa

- inputSha256: `cf423ff690ef43f7ffd84365c3d83eb798fd1a51636f6d9996f221a4d8b866a3`
- dependencyDigests: `{}`
- passages: brugel-decision-80-2018-technical-regulations/p-80ba3224f58e919c402a1745 (context), brugel-decision-80-2018-technical-regulations/p-4ec4e7b7900f8db2ef547205 (cited), brugel-decision-80-2018-technical-regulations/p-0f161380b8c7c17b5065e7d4 (context), brugel-decision-80-2018-technical-regulations/p-696b78b9d74aaf44b9016d21 (cited), brugel-decision-80-2018-technical-regulations/p-bc9644102fdd5aba60b6726c (context), brugel-decision-80-2018-technical-regulations/p-83411fce9b3f65aea7fe6e69 (context), brugel-decision-80-2018-technical-regulations/p-7a95581f99253ed223ead086 (cited), brugel-decision-80-2018-technical-regulations/p-3143b2b453878a0263d8f9b0 (context), brugel-decision-414-2026-gas-technical-regulation/p-6a9fbdee04caf202bd029c85 (context), brugel-decision-414-2026-gas-technical-regulation/p-6acbe183a7517c0dae80a5be (cited), brugel-decision-414-2026-gas-technical-regulation/p-a87914c3f2f3146b8bdbbb94 (context), brugel-decision-414-2026-gas-technical-regulation/p-e23fba02715519d593d30e07 (context), brugel-decision-414-2026-gas-technical-regulation/p-a7d13457361ef7d91aafb70a (cited), brugel-decision-414-2026-gas-technical-regulation/p-edc7853204dd85ff16f1308b (context), brugel-decision-414-2026-gas-technical-regulation/p-928e91a0b4b8bf6027666aa3 (context), brugel-decision-414-2026-gas-technical-regulation/p-9e12a18c8dbcb9c8cbc9b0cf (cited), brugel-decision-414-2026-gas-technical-regulation/p-8cc5f328ad38b048221c4984 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-bb91c10f-19df-43a9-87f7-38c61a7ce2fa","kind":"prohibition","title":"Brussels gas technical regulation 2018, arts. 116 and 118, from 1 January 2027 arts. 3.69 and 3.72 (Brugel decision 414) with the same substance: only the distribution system operator or a person it has duly authorised may work on the gas connection; the network user may operate the valve directly upstream of its access point unless seals or another contraindication of the operator prevent it; the connection may only be built into a wall or floor (encastré) with the operator's authorisation, must then be effectively protected, and must remain inspectable at all times","jurisdiction":"BE-BRU","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brugel-decision-80-2018-technical-regulations","passageId":"p-4ec4e7b7900f8db2ef547205","quote":"Seul le gestionnaire du réseau de distribution, ou une personne dûment habilitée par\nlui, peut intervenir sur le raccordement."},{"id":"e2","sourceId":"brugel-decision-80-2018-technical-regulations","passageId":"p-4ec4e7b7900f8db2ef547205","quote":"L’utilisateur du réseau de distribution peut toutefois actionner\nle robinet situé directement en amont de son point d'accès, sauf lorsque des scellés ou toute autre\ncontre-indication du gestionnaire du réseau de distribution l’en empêchent."},{"id":"e3","sourceId":"brugel-decision-80-2018-technical-regulations","passageId":"p-696b78b9d74aaf44b9016d21","quote":"Le raccordement ne peut être encastré qu'avec l'autorisation du gestionnaire du réseau\nde distribution et doit, dans ce cas, être efficacement protégé. Son contrôle doit être possible à tout\nmoment."},{"id":"e4","sourceId":"brugel-decision-80-2018-technical-regulations","passageId":"p-7a95581f99253ed223ead086","quote":"La présente décision entre en vigueur le 1er janvier 2019, à l’exception de l’article 267ter du\nrèglement technique électricité, qui entrera en vigueur à une date décidée par BRUGEL."},{"id":"e5","sourceId":"brugel-decision-414-2026-gas-technical-regulation","passageId":"p-6acbe183a7517c0dae80a5be","quote":"Article 2. Que les modifications du règlement technique entrent en vigueur au 1er janvier 2027."},{"id":"e6","sourceId":"brugel-decision-414-2026-gas-technical-regulation","passageId":"p-a7d13457361ef7d91aafb70a","quote":"Art. 3.69. Seul le gestionnaire du réseau de distribution, ou une personne dûment habilitée par\nlui, peut intervenir sur le raccordement."},{"id":"e7","sourceId":"brugel-decision-414-2026-gas-technical-regulation","passageId":"p-9e12a18c8dbcb9c8cbc9b0cf","quote":"Art. 3.72. Le raccordement ne peut être encastré qu'avec l'autorisation du gestionnaire du\nréseau de distribution et doit, dans ce cas, être efficacement protégé. Son contrôle doit être possible\nà tout moment."}],"actor":{"text":"Anyone other than the distribution system operator or a person it authorised, including installers and renovation contractors.","evidenceIds":["e1","e3"]},"action":{"text":"Must not work on the gas connection, and must not build the connection into the structure without the operator's authorisation.","evidenceIds":["e1","e3"]},"exceptions":[{"text":"The network user may operate the valve directly upstream of its access point, unless seals or an operator contraindication prevent it.","evidenceIds":["e2"]},{"text":"Built-in connection allowed with the operator's authorisation, if effectively protected and inspectable at all times.","evidenceIds":["e3"]}],"timing":[{"text":"Until 31 December 2026 the rule is arts. 116 and 118 of the 2018 regulation. From 1 January 2027 it is arts. 3.69 and 3.72 of the amended regulation (Brugel decision 414, art. 2); only the numbering and some terms change.","evidenceIds":["e5","e6","e7"]}],"limitations":["Archived Brugel decision no. 80 of 5 December 2018 (French PDF, SHA-256 89ec6a19…), Annex B: technical regulation for the management of the gas distribution network in the Brussels-Capital Region, arts. 116 and 118. Authority INSTRUCTION: a regulation approved by the regulator Brugel, not a statute; its binding effect on network users rests on the Brussels gas ordinance, which was not read.","Brugel decision 260 of 21 February 2024 approved an amended gas technical regulation in force on 1 April 2024 (Gazette 18 March 2024, archived as brugel-decision-260-2024-gas-technical-regulation-gazette), and decision 136 (2020) amended the 2018 regulations; the regulation text in the archived 2024 Gazette copy is not machine-readable. The amending proposal of 2024 (sibelga-gas-technical-regulation-proposal-2024) does not list art. 116 or art. 118; which articles decision 136 changed was not verified. Brugel decision 414 of 20 October 2026 (archived) approves the amended and renumbered gas regulation and puts the amendments into force on 1 January 2027; its art. 1 names the electricity regulation by a slip, but its title, legal basis (art. 9 of the gas ordinance) and annex concern gas. Its publication in the Official Gazette is not archived.","PDF extraction marked EXTRACTED_WITH_GAPS; page footers such as '119 / 169 05/12/2018' and section headings are interleaved in the extracted text and were left out of the quotations.","Where the 'connection' ends and the user's indoor installation begins is defined elsewhere in the regulation (definitions in Titre I) and was not checked here.","A worker-facing note could say 'do not touch the Sibelga connection or meter; only the network user may close the valve upstream of the access point'; Flie cannot know whether a particular installer is authorised by the operator.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-01-01","evidenceIds":["e4"],"note":"Brugel decision 80, which approves the 2018 gas regulation, enters into force on 1 January 2019. Which gas articles Brugel decision 136 of 17 June 2020 changed is not archived, but arts. 116 and 118 and the text from 1 January 2027 state the same rule. The 2014 regulation may have contained it earlier."},"applicationUntil":{"status":"OPEN_ENDED","note":"The rule continues after 31 December 2026 as arts. 3.69 and 3.72 of the regulation as amended by Brugel decision 414. No end date in that text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-bc9f6c31-1ed0-4057-a1e7-9d9982bad2ad

- inputSha256: `c4810742b38490d8d6f8dc97788c9765f5cfd9fae384c429ff5697aa36b04593`
- dependencyDigests: `{}`
- passages: brugel-decision-80-2018-technical-regulations/p-c8acb92e7ad3722db793014b (context), brugel-decision-80-2018-technical-regulations/p-e0eea9b4124c6446e46d8550 (cited), brugel-decision-80-2018-technical-regulations/p-83411fce9b3f65aea7fe6e69 (cited), brugel-decision-80-2018-technical-regulations/p-7a95581f99253ed223ead086 (cited), brugel-decision-80-2018-technical-regulations/p-3143b2b453878a0263d8f9b0 (context), brugel-decision-259-2024-electricity-technical-regulation/p-2a1a123a1f9b4e10779e453d (context), brugel-decision-259-2024-electricity-technical-regulation/p-17d2836c3b9426565496717f (cited), brugel-decision-259-2024-electricity-technical-regulation/p-1b89c597002ad74e646eaa96 (cited), brugel-decision-259-2024-electricity-technical-regulation/p-3e44f42e476d713c1dc3057e (context), brugel-decision-414-2026-gas-technical-regulation/p-6a9fbdee04caf202bd029c85 (context), brugel-decision-414-2026-gas-technical-regulation/p-6acbe183a7517c0dae80a5be (cited), brugel-decision-414-2026-gas-technical-regulation/p-a87914c3f2f3146b8bdbbb94 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-bc9f6c31-1ed0-4057-a1e7-9d9982bad2ad","kind":"amendment","title":"Brugel decision 80 of 5 December 2018 (its electricity regulation ended on 31 March 2024, replaced under Brugel decision 259; its gas regulation gets a new text on 1 January 2027 under Brugel decision 414): Brugel approves Sibelga's proposal of 21 November 2017 amending the electricity and gas distribution technical regulations adopted by the Brussels Government on 23 May 2014; under the ordinance of 23 July 2018 (in force 30 September 2018), which gave Brugel the approval power, the decision replaces both 2014 government decrees and enters into force on 1 January 2019, except art. 267ter of the electricity regulation, whose date Brugel decides; Brugel stressed the transitional nature of the changes and announced a structural revision","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brugel-decision-80-2018-technical-regulations","passageId":"p-e0eea9b4124c6446e46d8550","quote":"Le 21 novembre 2017, Sibelga a déposé une proposition de modification des règlements\ntechniques (ci-après « proposition de RT »)."},{"id":"e2","sourceId":"brugel-decision-80-2018-technical-regulations","passageId":"p-e0eea9b4124c6446e46d8550","quote":"-Entretemps, l’ordonnance du 23 juillet 2018 est entrée en vigueur, en habilitant BRUGEL du\npouvoir d’approbation des RTs et en prévoyant une disposition transitoire pour la procédure\nen cours de révision des RTs."},{"id":"e3","sourceId":"brugel-decision-80-2018-technical-regulations","passageId":"p-83411fce9b3f65aea7fe6e69","quote":"Néanmoins, Brugel a insisté sur le caractère transitoire et non\nacquis des modifications proposées, dès lors que plusieurs sujets, tels que la flexibilité, les\nvéhicules électriques, le stockage, n’ont pas encore atteint de maturité suffisante."},{"id":"e4","sourceId":"brugel-decision-80-2018-technical-regulations","passageId":"p-83411fce9b3f65aea7fe6e69","quote":"Dès lors, un travail de révision profonde sera mené dans\nles prochains mois."},{"id":"e5","sourceId":"brugel-decision-80-2018-technical-regulations","passageId":"p-7a95581f99253ed223ead086","quote":"Au regard des éléments qui précèdent et à la lumière des avis précités, BRUGEL approuve la\nproposition du gestionnaire du réseau de distribution, SIBELGA, de modification de l’arrêté du\nGouvernement de la Région de Bruxelles-Capitale du 23 mai 2014 arrêtant le règlement\ntechnique pour la gestion du réseau de distribution d’électricité en Région de Bruxelles-\nCapitale et l’accès à celui-ci et de l’arrêté du Gouvernement de la Région de Bruxelles-Capitale\ndu 23 mai 2014 arrêtant le règlement technique pour la gestion du réseau de distribution de\ngaz en Région de Bruxelles-Capitale et l’accès à celui-ci, introduite le 21 novembre 2017."},{"id":"e6","sourceId":"brugel-decision-80-2018-technical-regulations","passageId":"p-7a95581f99253ed223ead086","quote":"Dans le respect de la hiérarchie des normes et donc de la supériorité de l’ordonnance du 23\njuillet 2018 entrée en vigueur le 30 septembre 2018, la présente décision remplace, dès lors :"},{"id":"e7","sourceId":"brugel-decision-80-2018-technical-regulations","passageId":"p-7a95581f99253ed223ead086","quote":"La présente décision entre en vigueur le 1er janvier 2019, à l’exception de l’article 267ter du\nrèglement technique électricité, qui entrera en vigueur à une date décidée par BRUGEL."},{"id":"e8","sourceId":"brugel-decision-259-2024-electricity-technical-regulation","passageId":"p-17d2836c3b9426565496717f","quote":"Article 2 : D’abroger toutes les précédentes versions des règlements techniques et de les\nremplacer par celui-ci dès son entrée en vigueur ;"},{"id":"e9","sourceId":"brugel-decision-259-2024-electricity-technical-regulation","passageId":"p-1b89c597002ad74e646eaa96","quote":"Article 3 : Que le règlement technique entre en vigueur le 1er avril 2024 ;"},{"id":"e10","sourceId":"brugel-decision-414-2026-gas-technical-regulation","passageId":"p-6acbe183a7517c0dae80a5be","quote":"Article 2. Que les modifications du règlement technique entrent en vigueur au 1er janvier 2027."}],"actor":{"text":"Brugel, empowered by the ordinance of 23 July 2018 to approve the technical regulations proposed by Sibelga, the Brussels DSO.","evidenceIds":["e2","e5"]},"action":{"text":"Approves the amended electricity and gas distribution technical regulations, which replace the two government decrees of 23 May 2014.","evidenceIds":["e5","e6"]},"conditions":[{"text":"Brugel treats the changes as transitional and not settled because flexibility, electric vehicles and storage were not mature; a thorough revision was announced.","evidenceIds":["e3","e4"]}],"exceptions":[{"text":"Art. 267ter of the electricity technical regulation enters into force on a date Brugel decides.","evidenceIds":["e7"]}],"timing":[{"text":"Sibelga's proposal was filed on 21 November 2017; the decision enters into force on 1 January 2019.","evidenceIds":["e1","e7"]},{"text":"The electricity regulation was repealed and replaced from 1 April 2024 by Brugel decision 259. The gas regulation stays in force, as amended, until 31 December 2026; from 1 January 2027 the amended and renumbered text of Brugel decision 414 applies.","evidenceIds":["e8","e9","e10"]}],"limitations":["Brugel decision 80 of 5 December 2018 (PDF, SHA-256 89ec6a19…, extracted with gaps). Current electricity rules must be read in the regulation approved by Brugel decision 259, not in annex A of this decision.","Annex A (electricity) and annex B (gas) of the decision contain the technical regulations. Both were amended by Brugel decision 136 of 17 June 2020. The gas regulation was also amended by Brugel decision 260 of 21 February 2024, in force on 1 April 2024. Brugel decision 414 of 20 October 2026 (archived) approves the amended and renumbered gas regulation and puts the amendments into force on 1 January 2027; its art. 1 names the electricity regulation by a slip, but its title, legal basis (art. 9 of the gas ordinance) and annex concern gas. Its publication in the Official Gazette is not archived.","PDF text from Poppler layout extraction; page headers and footers (page number and date) appear inside some passages and line breaks follow the PDF layout.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-01-01","evidenceIds":["e7"],"note":"The decision enters into force on 1 January 2019, except art. 267ter of the electricity regulation, whose date was not found."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e10","e8","e9"],"note":"Exclusive. The electricity regulation already ended: last day 31 March 2024. The gas regulation in the text approved by this decision, with its 2020 and 2024 amendments, applies until 31 December 2026; the amended text of Brugel decision 414 follows. Rules that decision 414 keeps continue under new article numbers."},"intervals":[{"from":"2019-01-01","until":"2024-04-01","legalForce":"IN_FORCE","application":"APPLICABLE","boundaryKind":"COMMENCEMENT","evidenceIds":["e7"]},{"from":"2024-04-01","until":"2027-01-01","legalForce":"IN_FORCE","application":"APPLICABLE","boundaryKind":"AMENDMENT","evidenceIds":["e8","e9","e10"]}],"verifiedOn":"2026-12-24"}}
```

## lk-718fea07-0cac-4ef0-92d0-582f1ce95273

- inputSha256: `a685c7f11395c1e14b681f88d836d9a810e715af6c01dba390db37a77fddcb4c`
- dependencyDigests: `{}`
- passages: brussels-air-climate-energy-code-2013/p-3f280159fd7fe29e7918fafd (context), brussels-air-climate-energy-code-2013/p-6cd7c4fe494b046fb665204e (cited), brussels-air-climate-energy-code-2013/p-7777280b50433a5dd41eb87e (context), brussels-lez-decree-2018-consolidated-2026-11/p-756546e065983f62f9a84f8a (context), brussels-lez-decree-2018-consolidated-2026-11/p-376702a5e35ed2a1a0106489 (cited), brussels-lez-decree-2018-consolidated-2026-11/p-a6b82fa335a36bfda09cac26 (context), brussels-lez-decree-2018-consolidated-2026-11/p-fff56aae6c4aafceb5a2d174 (context), brussels-lez-decree-2018-consolidated-2026-11/p-f2fc9059583bcdf96a96d108 (cited), brussels-lez-decree-2018-consolidated-2026-11/p-a4a349373cc0624f3992e882 (context), brussels-lez-amendment-2026-09-17/p-07cadd71f198a9ebb05dc3a7 (context), brussels-lez-amendment-2026-09-17/p-c3c607b823e188b555f77704 (cited), brussels-lez-amendment-2026-09-17/p-f678d05191f5f7381ef98ead (context), brussels-lez-amendment-2026-09-17/p-aebe422b496f183e3712dfc0 (context), brussels-lez-amendment-2026-09-17/p-3c0ca8afe16d6b981922df71 (cited), brussels-lez-amendment-2026-09-17/p-2c4495a53d3f7230d872dda9 (context), brussels-lez-decree-2024-03-14/p-dada938609ad70edf55137ef (context), brussels-lez-decree-2024-03-14/p-dae1a769b48a1d947ffd58bf (cited), brussels-lez-decree-2024-03-14/p-c13bde9c0a7aff6b697be2ae (context), brussels-lez-decree-2024-03-14/p-1ded4343fc036942bf8fe52d (cited), brussels-lez-decree-2024-03-14/p-ae8186a4b17ef6f709f88d4b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-718fea07-0cac-4ef0-92d0-582f1ce95273","kind":"obligation","title":"Brussels low-emission zone: vehicles with a foreign number plate must be registered with Brussels Taxation (from 1 January 2027, unless the minister set another date: the tax department of Atlas.brussels) before they enter the zone (COBRACE art. 3.2.16, § 3; decree of 25 January 2018, art. 9)","jurisdiction":"BE-BRU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-6cd7c4fe494b046fb665204e","quote":"Elk voertuig dat niet is geregistreerd in het repertorium van de voertuigen zoals vermeld in de artikelen 6 tot en met 9 van het koninklijk besluit van 20 juli 2001 betreffende de inschrijving van voertuigen, moet voorafgaandelijk geregistreerd worden om toegang te verkrijgen tot de lage-emissiezone(s)."},{"id":"e2","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-6cd7c4fe494b046fb665204e","quote":"dienen bepaalde door de Regering te bepalen types van voertuigen geregistreerd te worden om toegang te krijgen tot de LEZ."},{"id":"e3","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-376702a5e35ed2a1a0106489","quote":"Art. 9.In uitvoering van artikel 3.2.16 van het Wetboek is de registratie bij Brussel Fiscaliteit verplicht voor voertuigen met een buitenlandse nummerplaat [5 ...]5."},{"id":"e4","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-376702a5e35ed2a1a0106489","quote":"Elke registratie dient, voordat het betrokken voertuig in de lage-emissiezone rijdt, aan de hand van een elektronisch formulier te worden aangevraagd bij Brussel Fiscaliteit. Indien de bestuurder in de onmogelijkheid was om zich vooraf te registreren, kan de registratie, nog worden aangevraagd uiterlijk de vijfde dag die volgt op de dag waarop het betrokken voertuig in de lage-emissiezone reed. In geval van een technisch probleem of bij iedere verhindering inzake de elektronische communicatie, zal de aanvraag in kwestie gebeuren op papier."},{"id":"e5","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-376702a5e35ed2a1a0106489","quote":"De registratie is geldig voor zover de nummerplaat van het voertuig niet wijzigt en dit gedurende [3 vijf]3 jaar."},{"id":"e6","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-376702a5e35ed2a1a0106489","quote":"De registratie van de in het buitenland ingeschreven voertuigen is niet verplicht voor de nummerplaten ingeschreven in landen waarvan Brussel Fiscaliteit beschikt over de informatie die noodzakelijk is om de toegangscriteria te controleren, met name in het kader van internationale akkoorden. Deze landen worden aangeduid in het informaticaportaal van de aanvragen tot registratie."},{"id":"e7","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-376702a5e35ed2a1a0106489","quote":"(4)<BESL 2024-03-14/05, art. 6,b, 009; Inwerkingtreding : 26-03-2024>\n(5)<BESL 2024-03-14/05, art. 6,a, 009; Inwerkingtreding : 01-01-2025>"},{"id":"e8","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-f2fc9059583bcdf96a96d108","quote":"2° Brussel Fiscaliteit: Gewestelijke Overheidsdienst Brussel Fiscaliteit;"},{"id":"e9","sourceId":"brussels-lez-amendment-2026-09-17","passageId":"p-c3c607b823e188b555f77704","quote":"worden de woorden \"Gewestelijke Overheidsdienst Brussel Fiscaliteit\" vervangen door de woorden \"het departement Fiscale Diensten van Atlas.brussels\"."},{"id":"e10","sourceId":"brussels-lez-amendment-2026-09-17","passageId":"p-3c0ca8afe16d6b981922df71","quote":"of bij ontstentenis van dergelijke beslissing, op 1 januari 2027 in uitvoering van artikel 23, § 3, van het voormelde besluit."},{"id":"e11","sourceId":"brussels-lez-decree-2024-03-14","passageId":"p-dae1a769b48a1d947ffd58bf","quote":"a) in het eerste lid worden de woorden \"met uitzondering van de voertuigen bedoeld in artikel 5, § 2, 1° \" opgeheven;"},{"id":"e12","sourceId":"brussels-lez-decree-2024-03-14","passageId":"p-1ded4343fc036942bf8fe52d","quote":"De artikelen 4 en 6, b) treedt in werking op de dag van publicatie in het Belgisch Staatsblad.\nDe artikelen 3, a), b) en c), en 6, a), treden in werking op 1 januari 2025."}],"actor":{"text":"Whoever brings into the zone a vehicle that is not in the Belgian vehicle register, such as a foreign-registered van of a subcontractor. The text does not name the person who must register.","evidenceIds":["e1","e3"]},"action":{"text":"Has the vehicle registered with Brussels Taxation (Brussel Fiscaliteit), on an electronic form, before it drives in the low-emission zone.","evidenceIds":["e1","e3","e4"]},"conditions":[{"text":"The Government can also require registration for certain types of vehicles that it determines (art. 3.2.16, § 2).","evidenceIds":["e2"]}],"exceptions":[{"text":"Registration is not required for number plates of countries for which Brussels Taxation has the information needed to check the access criteria. The registration portal names those countries.","evidenceIds":["e6"]}],"timing":[{"text":"Before the vehicle drives in the zone. If the driver could not register beforehand, registration can still be requested until the fifth day after the day on which the vehicle drove in the zone.","evidenceIds":["e4"]},{"text":"A registration is valid for five years, as long as the number plate does not change.","evidenceIds":["e5"]},{"text":"The period for later registration applies in this wording from 26 March 2024, and the first sentence of art. 9 from 1 January 2025.","evidenceIds":["e7"]},{"text":"The decree of 17 September 2026 changes the definition of 'Brussels Taxation' in art. 1, 2°, of the decree to the tax department of Atlas.brussels. This starts on a date that the minister sets or, without such a decision, on 1 January 2027. The duty to register does not change.","evidenceIds":["e8","e9","e10"]}],"limitations":["Archived Justel consolidation of the Brussels Ordinance of 2 May 2013 holding the Brussels Code of Air, Climate and Energy Management (COBRACE / BWLKE), Dutch text updated to 28 March 2025 (SHA-256 3ecf26ae…), art. 3.2.16 §§ 1-3 and 5; this copy predates ruling 174/2025 and still prints § 6 in the annulled wording. Later amendments and whether the quoted wording is in force on 9 December 2026 were not verified; the French text, equally authentic, was not compared.","Justel amendment markers such as '[3 … ]3' are part of the quoted text.","Read in the archived consolidated Dutch text of the Government decree of 25 January 2018. The registration portal and its list of countries were not read. Regularisation during a mobile check and the fine for wrong information are not described here.","The Government's powers to set the zones are recorded in lk-fac9422e-259a-446c-af98-69a7b11d1f73.","Split on 24 December 2026 from lk-5816b11a-212f-4dc1-9fce-b03d1ef44059; this record states only the duty to register vehicles.","No decision of the minister on another date for the change to Atlas.brussels is in the saved texts. The change concerns the name of the authority; whether the registration portal changes was not checked. The change of authority is also recorded in lk-79580889-f2a1-4f41-9581-ad14854a4f64.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-5816b11a-212f-4dc1-9fce-b03d1ef44059","evidenceIds":["e1"],"note":"Atomic successor: the duty to register vehicles."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e12","e11","e7"],"note":"Art. 8 of the decree of 14 March 2024: art. 6, a), which gives the first sentence of art. 9 its present wording without the earlier exception, starts on 1 January 2025. This is the latest start among the quoted parts; the rule on later registration applies since 26 March 2024, and an older duty to register applied before."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date for the duty in the archived text. Only the name of the authority changes, on 1 January 2027 unless the minister set another date. Later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-79580889-f2a1-4f41-9581-ad14854a4f64

- inputSha256: `d5f09e861e55d455da2d03dbbd3aad8db2a32765d0129d313b9a989a6968df37`
- dependencyDigests: `{}`
- passages: brussels-lez-amendment-2026-09-17/p-07cadd71f198a9ebb05dc3a7 (context), brussels-lez-amendment-2026-09-17/p-c3c607b823e188b555f77704 (cited), brussels-lez-amendment-2026-09-17/p-f678d05191f5f7381ef98ead (context), brussels-lez-amendment-2026-09-17/p-aebe422b496f183e3712dfc0 (context), brussels-lez-amendment-2026-09-17/p-3c0ca8afe16d6b981922df71 (cited), brussels-lez-amendment-2026-09-17/p-2c4495a53d3f7230d872dda9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-79580889-f2a1-4f41-9581-ad14854a4f64","kind":"amendment","title":"Brussels LEZ decree of 25 January 2018, art. 1, 2°: the authority \"Gewestelijke Overheidsdienst Brussel Fiscaliteit\" becomes the Fiscal Services department of Atlas.brussels, from the integration date set by the minister or, without such a decision, from 1 January 2027 (whether the minister has set another date is not known)","jurisdiction":"BE-BRU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"brussels-lez-amendment-2026-09-17","passageId":"p-c3c607b823e188b555f77704","quote":"worden de woorden \"Gewestelijke Overheidsdienst Brussel Fiscaliteit\" vervangen door de woorden \"het departement Fiscale Diensten van Atlas.brussels\"."},{"id":"e2","sourceId":"brussels-lez-amendment-2026-09-17","passageId":"p-3c0ca8afe16d6b981922df71","quote":"Dit besluit treedt, met uitzondering van de artikelen 11, 14 en 20, in werking op de datum van integratie van de opdrachten"},{"id":"e3","sourceId":"brussels-lez-amendment-2026-09-17","passageId":"p-3c0ca8afe16d6b981922df71","quote":"die wordt bepaald door de minister die bevoegd is voor het openbaar Ambt of de minister die bevoegd is voor de Financiën"},{"id":"e4","sourceId":"brussels-lez-amendment-2026-09-17","passageId":"p-3c0ca8afe16d6b981922df71","quote":"of bij ontstentenis van dergelijke beslissing, op 1 januari 2027"}],"actor":{"text":"Fiscal Services department of Atlas.brussels, replacing the former regional public service designation in the LEZ decree.","evidenceIds":["e1"]},"action":{"text":"Amend the authority designation in article 1(2°) of the Brussels LEZ decree of 25 January 2018.","evidenceIds":["e1"]},"timing":[{"text":"Effective on the minister-determined integration date or, absent such a decision, 1 January 2027; article 29 is not among the listed exceptions.","evidenceIds":["e2","e3","e4"]}],"limitations":["This is an extraction limitation, not a change to the legal wording.","Research package rq-5078890bfafd9b292dd947d2e28a45b5; archived Brussels decree of 17 September 2026, NUMAC 2026007333, published 30 November 2026. Relevant operative articles 29–30 are contextual passages beyond the assigned signals; article 48 is an assigned passage.","The precise effective date for articles 29–30 depends on the integration decision under article 23 of the 9 July 2026 Atlas.brussels decree; verify authentic publication, that decision, and the consolidated LEZ text. The archive's general metadata lists 10 December 2026 and 1 January 2027, but neither establishes the article-specific date without this verification.","No executable rule. Empty collections do not imply absence. No change to LEZ vehicle emission thresholds is inferred.","This is a designation change, not evidence that a specific portal, API, payment account or registration channel changes.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-lez-amendment-2026-09-17 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"UNKNOWN","note":"Conditional start. Under art. 48 of the decree of 17 September 2026, art. 29 starts on the integration date set by the competent minister or, without such a decision, on 1 January 2027. No ministerial decision is archived, nor the Atlas.brussels decree of 9 July 2026 whose art. 23, §§ 2 and 3, governs that date. If the minister set no date, the start is 1 January 2027. The Justel header lists 10 December 2026 and 1 January 2027 without saying which articles they concern."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### brugel-decision-80-2018-technical-regulations p-738e51ab157b021bfccb9a85 (context by lk-2112da5c-393f-4a57-ab5c-4b6b9079edcc, lk-90b6afd6-7cca-4f8a-8ef5-684683615706)

```text
Art. 60. Toute demande formulée en application du Titre III est faite par le propriétaire des
installations raccordées ou pour lesquelles un raccordement est demandé. Un tiers ne peut formuler
une telle demande que sur présentation d’un mandat spécial du propriétaire.
```

### brugel-decision-80-2018-technical-regulations p-af8d2b6e787d85d4babf827d (cited by lk-2112da5c-393f-4a57-ab5c-4b6b9079edcc, lk-90b6afd6-7cca-4f8a-8ef5-684683615706)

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

### brugel-decision-80-2018-technical-regulations p-5cfb00092317a5a790dcb9ca (context by lk-2112da5c-393f-4a57-ab5c-4b6b9079edcc, lk-90b6afd6-7cca-4f8a-8ef5-684683615706)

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

### brugel-decision-80-2018-technical-regulations p-83411fce9b3f65aea7fe6e69 (cited by lk-2112da5c-393f-4a57-ab5c-4b6b9079edcc, lk-22ad5613-f286-4fda-9d88-9ea78c626010, lk-2675fa18-245b-4520-90b1-38834b50905e, lk-57124d01-35b5-4919-ace4-8ce71e59cd3c, lk-8e51606a-7bf3-44d1-8367-6ea503857a44, lk-90b6afd6-7cca-4f8a-8ef5-684683615706, lk-9df6161d-950e-4876-b1ed-524ca6778fcf, lk-abe5b7b1-b80e-47dd-9d58-b845310124d1, lk-bb91c10f-19df-43a9-87f7-38c61a7ce2fa, lk-bc9f6c31-1ed0-4057-a1e7-9d9982bad2ad)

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

### brugel-decision-80-2018-technical-regulations p-7a95581f99253ed223ead086 (cited by lk-2112da5c-393f-4a57-ab5c-4b6b9079edcc, lk-22ad5613-f286-4fda-9d88-9ea78c626010, lk-2675fa18-245b-4520-90b1-38834b50905e, lk-57124d01-35b5-4919-ace4-8ce71e59cd3c, lk-8e51606a-7bf3-44d1-8367-6ea503857a44, lk-90b6afd6-7cca-4f8a-8ef5-684683615706, lk-9df6161d-950e-4876-b1ed-524ca6778fcf, lk-abe5b7b1-b80e-47dd-9d58-b845310124d1, lk-bb91c10f-19df-43a9-87f7-38c61a7ce2fa, lk-bc9f6c31-1ed0-4057-a1e7-9d9982bad2ad)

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

### brugel-decision-80-2018-technical-regulations p-3143b2b453878a0263d8f9b0 (context by lk-2112da5c-393f-4a57-ab5c-4b6b9079edcc, lk-22ad5613-f286-4fda-9d88-9ea78c626010, lk-2675fa18-245b-4520-90b1-38834b50905e, lk-57124d01-35b5-4919-ace4-8ce71e59cd3c, lk-8e51606a-7bf3-44d1-8367-6ea503857a44, lk-90b6afd6-7cca-4f8a-8ef5-684683615706, lk-9df6161d-950e-4876-b1ed-524ca6778fcf, lk-abe5b7b1-b80e-47dd-9d58-b845310124d1, lk-bb91c10f-19df-43a9-87f7-38c61a7ce2fa, lk-bc9f6c31-1ed0-4057-a1e7-9d9982bad2ad)

```text
ANNEXE A : Règlement technique pour la gestion du
réseau de distribution d’électricité en Région de Bruxelles-
Capitale et l’accès à celui-ci
Titre I. Dispositions générales
Chapitre 1. Principes généraux
Section 1. 1. Champ d’application et définition
```

### brugel-decision-414-2026-gas-technical-regulation p-6a9fbdee04caf202bd029c85 (context by lk-2112da5c-393f-4a57-ab5c-4b6b9079edcc, lk-22ad5613-f286-4fda-9d88-9ea78c626010, lk-2675fa18-245b-4520-90b1-38834b50905e, lk-57124d01-35b5-4919-ace4-8ce71e59cd3c, lk-8e51606a-7bf3-44d1-8367-6ea503857a44, lk-90b6afd6-7cca-4f8a-8ef5-684683615706, lk-9df6161d-950e-4876-b1ed-524ca6778fcf, lk-abe5b7b1-b80e-47dd-9d58-b845310124d1, lk-bb91c10f-19df-43a9-87f7-38c61a7ce2fa, lk-bc9f6c31-1ed0-4057-a1e7-9d9982bad2ad)

```text
Article 1er. D’approuver la proposition de SIBELGA de modification du règlement technique pour la
gestion de réseau de distribution d’électricité et l'accès à celui-ci.
```

### brugel-decision-414-2026-gas-technical-regulation p-6acbe183a7517c0dae80a5be (cited by lk-2112da5c-393f-4a57-ab5c-4b6b9079edcc, lk-22ad5613-f286-4fda-9d88-9ea78c626010, lk-2675fa18-245b-4520-90b1-38834b50905e, lk-57124d01-35b5-4919-ace4-8ce71e59cd3c, lk-8e51606a-7bf3-44d1-8367-6ea503857a44, lk-90b6afd6-7cca-4f8a-8ef5-684683615706, lk-9df6161d-950e-4876-b1ed-524ca6778fcf, lk-abe5b7b1-b80e-47dd-9d58-b845310124d1, lk-bb91c10f-19df-43a9-87f7-38c61a7ce2fa, lk-bc9f6c31-1ed0-4057-a1e7-9d9982bad2ad)

```text
Article 2. Que les modifications du règlement technique entrent en vigueur au 1er janvier 2027.
```

### brugel-decision-414-2026-gas-technical-regulation p-a87914c3f2f3146b8bdbbb94 (context by lk-2112da5c-393f-4a57-ab5c-4b6b9079edcc, lk-22ad5613-f286-4fda-9d88-9ea78c626010, lk-2675fa18-245b-4520-90b1-38834b50905e, lk-57124d01-35b5-4919-ace4-8ce71e59cd3c, lk-8e51606a-7bf3-44d1-8367-6ea503857a44, lk-90b6afd6-7cca-4f8a-8ef5-684683615706, lk-9df6161d-950e-4876-b1ed-524ca6778fcf, lk-abe5b7b1-b80e-47dd-9d58-b845310124d1, lk-bb91c10f-19df-43a9-87f7-38c61a7ce2fa, lk-bc9f6c31-1ed0-4057-a1e7-9d9982bad2ad)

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

### brugel-decision-414-2026-gas-technical-regulation p-c9a2b12d7c496972fda97fbe (context by lk-2112da5c-393f-4a57-ab5c-4b6b9079edcc, lk-90b6afd6-7cca-4f8a-8ef5-684683615706)

```text
Art. 3.10. Sauf dispositions contraires dans le présent titre, toute demande formulée en
application du Titre III est faite par le propriétaire des installations raccordées ou pour lesquelles un
raccordement est demandé.
Un tiers, y compris l’utilisateur du réseau, ne peut formuler une telle demande que sur présentation
d’un mandat spécial du propriétaire.
```

### brugel-decision-414-2026-gas-technical-regulation p-3f41e39ab85125c6520e8480 (cited by lk-2112da5c-393f-4a57-ab5c-4b6b9079edcc, lk-90b6afd6-7cca-4f8a-8ef5-684683615706)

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

### brugel-decision-414-2026-gas-technical-regulation p-4563bce2dc70528f4d77b14a (context by lk-2112da5c-393f-4a57-ab5c-4b6b9079edcc, lk-90b6afd6-7cca-4f8a-8ef5-684683615706)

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

### brugel-decision-80-2018-technical-regulations p-b9a3032b0ea94c3bd9f23452 (context by lk-22ad5613-f286-4fda-9d88-9ea78c626010)

```text
7° l’impossibilité d’opérer sur le réseau de distribution ou les installations qui en font fonctionnellement
partie en raison d’une impossibilité d’accès aux conditions visées à l’article 21, §4 ;
8° l’incendie, l’explosion, le sabotage, l’acte de nature terroriste, l’acte de vandalisme, les dégâts
provoqués par des actes criminels et les menaces de même nature ;
9° la guerre déclarée ou non, la menace de guerre, l'invasion, le conflit armé, l'embargo, la révolution,
la révolte ;
10° la situation qui présente un danger pour les personnes ;
11° le fait du prince, dont notamment les situations dans lesquelles l’autorité compétente invoque
l'urgence et impose des mesures exceptionnelles et temporaires au gestionnaire du réseau de
distribution ou aux utilisateurs du réseau de distribution afin de pouvoir maintenir ou rétablir le
fonctionnement sûr et fiable de l'ensemble des réseaux.
Section 4. 3. Intervention du gestionnaire du réseau de distribution
108 / 169 05/12/2018
```

### brugel-decision-80-2018-technical-regulations p-6f7d31458de496c5db1b27c3 (cited by lk-22ad5613-f286-4fda-9d88-9ea78c626010)

```text
Art. 26. Lorsqu’une situation d’urgence est invoquée, le gestionnaire du réseau de distribution
peut entreprendre toutes les actions qu’il juge nécessaires pour la continuité de l’approvisionnement,
la sécurité et la fiabilité du réseau de distribution.
Le gestionnaire du réseau de distribution prend toutes les mesures préventives nécessaires pour limiter
les conséquences dommageables d’événements exceptionnels annoncés ou raisonnablement
prévisibles.
Lorsque, dans les situations d’urgence, l’utilisateur du réseau de distribution ou le propriétaire
concerné refuse d’intervenir, le gestionnaire du réseau de distribution peut, après mise en demeure
préalable restée sans effet, suspendre temporairement l’alimentation ou se substituer à l’URD ou au
propriétaire défaillant et mettre les frais de son intervention à leur charge.
Dans le cas où une situation d'urgence porte simultanément sur le réseau de transport et le réseau de
distribution, les mesures doivent être coordonnées entre les gestionnaires de réseaux.
Les mesures que le gestionnaire du réseau de distribution prend ou impose dans le cadre du présent
article lient toutes les personnes concernées.
Section 4. 4. Suspension des obligations
```

### brugel-decision-80-2018-technical-regulations p-7ec5e2bc5f4b8502e3806fa3 (context by lk-22ad5613-f286-4fda-9d88-9ea78c626010)

```text
Art. 27. Lorsqu’une situation d’urgence est invoquée, les obligations dont l’exécution est
rendue impossible sont suspendues pour la durée de l'événement qui donne lieu à cette situation
d'urgence.
Les obligations à caractère financier contractées avant la situation d'urgence doivent être exécutées.
```

### brugel-decision-414-2026-gas-technical-regulation p-a7eeb67bf2a638e452242f11 (context by lk-22ad5613-f286-4fda-9d88-9ea78c626010)

```text
unilatérale des travailleurs (ou groupes de travailleurs) ou tout autre conflit social ;
7° l’impossibilité d’opérer sur le réseau de distribution ou les installations qui en font
fonctionnellement partie en raison d’une impossibilité d’accès aux conditions visées à l’Art.
1.422, §4 ;
8° l’incendie, l’explosion, le sabotage, l’acte de nature terroriste, l’acte de vandalisme, les dégâts
provoqués par des actes criminels et les menaces de même nature ;
9° la guerre déclarée ou non, la menace de guerre, l'invasion, le conflit armé, l'embargo, la
révolution, la révolte ;
10° la situation qui présente un danger pour les personnes ;
11° le fait du prince, dont notamment les situations dans lesquelles l’autorité compétente invoque
l'urgence et impose des mesures exceptionnelles et temporaires au gestionnaire du réseau de
distribution ou aux utilisateurs du réseau afin de pouvoir maintenir ou rétablir le
fonctionnement sûr et fiable de l'ensemble des réseaux ;
12° une situation d’urgence épidémique déclarée par le Roi ou le Ministre fédéral de l’Intérieur.
Section 5. 3. Intervention du gestionnaire du réseau de distribution
```

### brugel-decision-414-2026-gas-technical-regulation p-ccdada31c0bf9a7fffa1a702 (cited by lk-22ad5613-f286-4fda-9d88-9ea78c626010)

```text
Art. 1.48. Lorsqu’une situation d’urgence est invoquée, le gestionnaire du réseau de distribution
peut entreprendre toutes les actions qu’il juge nécessaires pour la continuité de l’approvisionnement,
la sécurité et la fiabilité du réseau de distribution.
Le gestionnaire du réseau de distribution prend toutes les mesures préventives nécessaires pour
limiter les conséquences dommageables d’événements exceptionnels annoncés ou raisonnablement
prévisibles.
Lorsque, dans les situations d’urgence, l’utilisateur du réseau ou le propriétaire du bien immeuble
concerné refuse d’intervenir, le gestionnaire du réseau de distribution peut, après mise en demeure
préalable restée sans effet, suspendre temporairement l’alimentation ou se substituer à l’utilisateur
du réseau ou au propriétaire défaillant et mettre les frais de son intervention à leur charge.
Dans le cas où une situation d'urgence porte simultanément sur le réseau de transport et le réseau de
distribution, les mesures doivent être coordonnées entre les gestionnaires de réseaux.
39
Les mesures que le gestionnaire du réseau de distribution prend ou impose dans le cadre du présent
article lient toutes les personnes concernées.
Section 5. 4. Suspension des obligations
```

### brugel-decision-414-2026-gas-technical-regulation p-fdee678c83bb31404fbc5019 (context by lk-22ad5613-f286-4fda-9d88-9ea78c626010)

```text
Art. 1.49. Lorsqu’une situation d’urgence est invoquée, les obligations dont l’exécution est
rendue impossible sont suspendues pour la durée de l'événement qui donne lieu à cette situation
d'urgence.
Les obligations à caractère financier nées avant la situation d'urgence doivent être exécutées.
```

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

### brugel-decision-80-2018-technical-regulations p-5080954823e6d968628cde4b (context by lk-9df6161d-950e-4876-b1ed-524ca6778fcf)

```text
§ 2. Si l’utilisateur du réseau de distribution ou le propriétaire de l’immeuble concerné n’a pas effectué
les adaptations visées au paragraphe 1er ou à l’article 122 dans le délai fixé, le gestionnaire du réseau
de distribution le met en demeure par courrier recommandé.
Sauf convention contraire entre les parties, le gestionnaire du réseau de distribution peut mettre le
raccordement hors service si les adaptations n’ont pas été exécutées dans les dix jours de la mise en
demeure.
126 / 169 05/12/2018
```

### brugel-decision-80-2018-technical-regulations p-ef0636f573c9abad24caae8a (cited by lk-9df6161d-950e-4876-b1ed-524ca6778fcf)

```text
Art. 124. Un utilisateur du réseau de distribution, qui souhaite effectuer lui-même ou faire
effectuer des essais sur le raccordement ou sur des installations qui ont une influence non négligeable
sur le réseau de distribution, sur le ou les raccordement(s) ou sur les installations d'un autre utilisateur
du réseau de distribution, doit obtenir à cet effet l'autorisation écrite préalable du gestionnaire du
réseau de distribution.
Toute demande doit être motivée et mentionner la ou les installation(s) sur lesquelles porteront les
essais, la nature et les données techniques des essais, la procédure (notamment le responsable des
essais) et le calendrier.
Sur la base des données contenues dans cette demande, le gestionnaire du réseau de distribution évalue
l'opportunité de cette demande et se concerte, le cas échéant, avec le demandeur pour programmer
les essais demandés. Il avertit les parties qui, selon lui, sont concernées par les essais demandés.
```

### brugel-decision-80-2018-technical-regulations p-a550e77c2eaef9a63b85588d (context by lk-9df6161d-950e-4876-b1ed-524ca6778fcf)

```text
Art. 125. Lorsque la sécurité ou la fiabilité du réseau de distribution nécessite une adaptation
des installations de l’utilisateur du réseau de distribution, le gestionnaire du réseau de distribution peut
mettre en demeure cet utilisateur du réseau de distribution de procéder aux adaptations nécessaires.
La mise en demeure est motivée et faite par écrit. Elle contient une description des adaptations
nécessaires et le délai d’exécution de celles-ci. Elle précise également qui, de l'utilisateur du réseau de
distribution ou du gestionnaire du réseau de distribution, financera les travaux, selon que ces travaux
sont ou non dus à un manquement de l'utilisateur du réseau de distribution. Si le coût des travaux est
à charge du gestionnaire du réseau de distribution, celui-ci peut exiger de l'utilisateur du réseau qu'il
fasse appel exclusivement aux installateurs habilités que le gestionnaire aura identifiés dans la mise en
demeure.
Le présent article s'applique également lorsque l'efficacité du réseau de distribution nécessite une
adaptation des installations sur lesquelles l'utilisateur du réseau de distribution possède le droit de
propriété ou d'usage, moyennant concertation préalable avec l'utilisateur du réseau de distribution en
ce qui concerne les travaux nécessaires et leur délai d'exécution.
Si les adaptations ne sont pas réalisées dans le délai visé à l’alinéa 2, le gestionnaire du réseau de
distribution peut suspendre l’alimentation au terme d’un nouveau délai fixé dans une seconde mise en
demeure.
Section 5. 4. Enlèvement d’un raccordement
```

### brugel-decision-414-2026-gas-technical-regulation p-cc32bf04b887bca5e04e3226 (context by lk-9df6161d-950e-4876-b1ed-524ca6778fcf)

```text
Art. 3.78. Lorsque le gestionnaire du réseau de distribution intervient sur le réseau à la suite
d’une nuisance ou d’un dommage causé par une non-conformité d’une installation de l’utilisateur du
réseau, les frais de l’intervention du gestionnaire du réseau de distribution pour la remise en service
du réseau et pour la réparation et la remise en service des installations de l’utilisateur du réseau sont
mis à la charge de l’utilisateur du réseau.
```

### brugel-decision-414-2026-gas-technical-regulation p-9524058b1336562367f70220 (cited by lk-9df6161d-950e-4876-b1ed-524ca6778fcf)

```text
Art. 3.79. Un utilisateur du réseau, qui souhaite effectuer lui-même ou faire effectuer des essais
sur le raccordement ou sur des installations qui ont une influence non négligeable sur le réseau de
distribution, sur le ou les raccordement(s) ou sur les installations d'un autre utilisateur du réseau, doit
obtenir à cet effet l'autorisation écrite préalable du gestionnaire du réseau de distribution.
Toute demande est motivée et mentionne la ou les installation(s) sur lesquelles porteront les essais,
la nature et les données techniques des essais, la procédure (notamment le responsable des essais) et
le calendrier.
Sur la base des données contenues dans cette demande, le gestionnaire du réseau de distribution
évalue l'opportunité de cette demande et se concerte, le cas échéant, avec le demandeur pour
programmer les essais demandés. Il avertit les parties qui, selon lui, sont concernées par les essais
demandés.
Section 4. 5. Déconnexion ou enlèvement d’un raccordement
```

### brugel-decision-414-2026-gas-technical-regulation p-9b21a96c05923cda42ad39f0 (context by lk-9df6161d-950e-4876-b1ed-524ca6778fcf)

```text
Art. 3.80. Le gestionnaire du réseau de distribution peut déconnecter ou enlever un
raccordement à la demande écrite par lettre recommandée du propriétaire de l'immeuble raccordé.
64
Le gestionnaire du réseau de distribution vérifie qu’aucun utilisateur du réseau ne fait usage du
raccordement visé à l’alinéa 1er. Si le point d’accès est actif, le gestionnaire du réseau de distribution
ne déconnecte ou n’enlève le raccordement qu’après avoir obtenu l’accord de l’utilisateur du réseau.
Les délais de déconnexion ou d'enlèvement sont fixés de commun accord.
Les frais de déconnexion ou d’enlèvement, y compris les frais de remise en pristin état des locaux, des
voies d’accès et des terrains, sont à la charge du propriétaire de l'immeuble selon les tarifs applicables.
La déconnexion ou l’enlèvement est réalisé(e) après paiement des frais de déconnexion ou
d’enlèvement au gestionnaire du réseau de distribution. L’enlèvement du poste de détente est à la
charge de son propriétaire.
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

### brugel-decision-80-2018-technical-regulations p-80ba3224f58e919c402a1745 (context by lk-bb91c10f-19df-43a9-87f7-38c61a7ce2fa)

```text
Art. 115. En cas de modification, par l'utilisateur du réseau de distribution, des caractéristiques
de prélèvement ou en cas de modification par rapport aux conditions qui prévalaient lors de la
réalisation du raccordement, le gestionnaire du réseau de distribution peut, sans préjudice des mesures
nécessaires à la régularisation définitive de la situation, modifier le raccordement aux frais de
l'utilisateur du réseau de distribution ou, lorsqu'il s'agit d'une personne distincte, du propriétaire du
bien immeuble concerné afin de préserver la sécurité générale du réseau, de faciliter le contrôle et
l'entretien du raccordement, de permettre le fonctionnement correct des équipements constitutifs du
raccordement et d'assurer la relève aisée des compteurs.
```

### brugel-decision-80-2018-technical-regulations p-4ec4e7b7900f8db2ef547205 (cited by lk-bb91c10f-19df-43a9-87f7-38c61a7ce2fa)

```text
Art. 116. Seul le gestionnaire du réseau de distribution, ou une personne dûment habilitée par
lui, peut intervenir sur le raccordement. L’utilisateur du réseau de distribution peut toutefois actionner
le robinet situé directement en amont de son point d'accès, sauf lorsque des scellés ou toute autre
contre-indication du gestionnaire du réseau de distribution l’en empêchent.
Section 5. 2. Utilisation et entretien du raccordement
```

### brugel-decision-80-2018-technical-regulations p-0f161380b8c7c17b5065e7d4 (context by lk-bb91c10f-19df-43a9-87f7-38c61a7ce2fa)

```text
Art. 117. Le gestionnaire du réseau de distribution est responsable de l'entretien, de la qualité
et de la sécurité de fonctionnement des équipements de raccordement sauf ceux dont, par exception,
il ne serait pas propriétaire. Les frais d'entretien et de réparation de ces équipements sont à la charge
du gestionnaire du réseau de distribution, pour autant qu'aucun dégât n'ait été causé par un tiers.
Le renouvellement des équipements visés à l’alinéa 1er, pour raison de modification des installations
de l'utilisateur du réseau de distribution est à charge de l'utilisateur du réseau de distribution ou,
lorsqu'il s'agit d'une personne distincte, du propriétaire du bien immeuble concerné.
Seul le gestionnaire du réseau de distribution peut déterminer si l’état de vétusté d’un raccordement
nécessite son renouvellement.
Le renouvellement d’installations de raccordement pour des raisons de vétusté est pris en charge
conformément aux tarifs applicables. Le gestionnaire du réseau de distribution détermine les
caractéristiques du nouveau raccordement qui ne doivent pas être identiques à celles du raccordement
existant
Sans préjudice de l’article 77, si le renouvellement concerne une portion du réseau de distribution
dont la longueur en site privatif excède 10 mètres, les surcoûts liés au renouvellement sont à charge
de l'utilisateur du réseau de distribution ou, lorsqu'il s'agit d'une personne distincte, du propriétaire du
bien immeuble concerné, conformément aux tarifs applicables
```

### brugel-decision-80-2018-technical-regulations p-696b78b9d74aaf44b9016d21 (cited by lk-bb91c10f-19df-43a9-87f7-38c61a7ce2fa)

```text
Art. 118. Le raccordement ne peut être encastré qu'avec l'autorisation du gestionnaire du réseau
de distribution et doit, dans ce cas, être efficacement protégé. Son contrôle doit être possible à tout
moment.
```

### brugel-decision-80-2018-technical-regulations p-bc9644102fdd5aba60b6726c (context by lk-bb91c10f-19df-43a9-87f7-38c61a7ce2fa)

```text
Art. 119. Le propriétaire du bien immeuble veille à maintenir l'étanchéité des murs concernés. Il
veille également à maintenir dans sa propriété l'accessibilité de la canalisation de raccordement, et
prend les précautions nécessaires pour éviter tout accident.
125 / 169 05/12/2018
Section 5. 3. Conformité du raccordement et des installations de l’utilisateur du réseau de
distribution
```

### brugel-decision-414-2026-gas-technical-regulation p-e23fba02715519d593d30e07 (context by lk-bb91c10f-19df-43a9-87f7-38c61a7ce2fa)

```text
Art. 3.68. En cas de modification, par l'utilisateur du réseau, des caractéristiques de prélèvement
ou en cas de modification par rapport aux conditions qui prévalaient lors de la réalisation du
raccordement, le gestionnaire du réseau de distribution peut, sans préjudice des mesures nécessaires
à la régularisation définitive de la situation, modifier le raccordement aux frais de l'utilisateur du réseau
ou, lorsqu'il s'agit d'une personne distincte, du propriétaire du bien immeuble/du site concerné afin
de préserver la sécurité générale du réseau, de faciliter le contrôle et l'entretien du raccordement, de
permettre le fonctionnement correct des équipements constitutifs du raccordement et d'assurer la
relève aisée des compteurs.
```

### brugel-decision-414-2026-gas-technical-regulation p-a7d13457361ef7d91aafb70a (cited by lk-bb91c10f-19df-43a9-87f7-38c61a7ce2fa)

```text
Art. 3.69. Seul le gestionnaire du réseau de distribution, ou une personne dûment habilitée par
lui, peut intervenir sur le raccordement. L’utilisateur du réseau peut toutefois actionner le robinet situé
directement en amont de son point d'accès, sauf lorsque des scellés ou toute autre contre-indication
du gestionnaire du réseau de distribution l’en empêchent.
Section 4.2. Utilisation des installations qui font fonctionnellement partie du réseau de
distribution
```

### brugel-decision-414-2026-gas-technical-regulation p-edc7853204dd85ff16f1308b (context by lk-bb91c10f-19df-43a9-87f7-38c61a7ce2fa)

```text
Art. 3.70. L’installation de l’utilisateur du réseau, qui fait fonctionnellement partie du réseau de
distribution pour la distribution de gaz vers d’autres utilisateurs du réseau, est mise gratuitement à la
61
disposition du gestionnaire du réseau de distribution, conformément aux modalités décrites à l’Art.
1.45.
Section 4. 3. Utilisation et entretien du raccordement
```

### brugel-decision-414-2026-gas-technical-regulation p-928e91a0b4b8bf6027666aa3 (context by lk-bb91c10f-19df-43a9-87f7-38c61a7ce2fa)

```text
Art. 3.71. Le gestionnaire du réseau de distribution est responsable de l'entretien, de la qualité
et de la sécurité de fonctionnement des équipements de raccordement sauf ceux dont, par exception,
il ne serait pas propriétaire. Les frais d'entretien et de réparation de ces équipements sont à la charge
du gestionnaire du réseau de distribution, pour autant qu'aucun dégât n'ait été causé par un tiers.
Le renouvellement des équipements visés à l’alinéa 1er , pour raison de modification des installations
de l'utilisateur du réseau est à charge de l'utilisateur du réseau ou, lorsqu'il s'agit d'une personne
distincte, du propriétaire du bien immeuble concerné.
Seul le gestionnaire du réseau de distribution est habilité à juger si l’état de vétusté d’un raccordement
nécessite son renouvellement.
Le renouvellement d’installations de raccordement pour des raisons de vétusté est pris en charge
conformément aux tarifs applicables. Le gestionnaire du réseau de distribution détermine les
caractéristiques du nouveau raccordement qui ne doivent pas être identiques à celles du
raccordement existant
Sans préjudice de l’Art. 3.17 si le renouvellement concerne une portion du réseau de distribution dont
la longueur en site privatif excède celle prévue à l’Art. 3.17 les surcoûts liés au renouvellement sont à
charge de l'utilisateur du réseau ou, lorsqu'il s'agit d'une personne distincte, du propriétaire du bien
immeuble/du site concerné, conformément aux tarifs applicables.
```

### brugel-decision-414-2026-gas-technical-regulation p-9e12a18c8dbcb9c8cbc9b0cf (cited by lk-bb91c10f-19df-43a9-87f7-38c61a7ce2fa)

```text
Art. 3.72. Le raccordement ne peut être encastré qu'avec l'autorisation du gestionnaire du
réseau de distribution et doit, dans ce cas, être efficacement protégé. Son contrôle doit être possible
à tout moment.
```

### brugel-decision-414-2026-gas-technical-regulation p-8cc5f328ad38b048221c4984 (context by lk-bb91c10f-19df-43a9-87f7-38c61a7ce2fa)

```text
Art. 3.73. Le propriétaire du bien immeuble/du site veille à maintenir l'étanchéité des murs
concernés. Il veille également à maintenir dans sa propriété l'accessibilité de la canalisation de
raccordement, et prend les précautions nécessaires pour éviter tout accident.
Section 4. 4. Conformité du raccordement et des installations de l’utilisateur du réseau
```

### brugel-decision-80-2018-technical-regulations p-c8acb92e7ad3722db793014b (context by lk-bc9f6c31-1ed0-4057-a1e7-9d9982bad2ad)

```text
Il en est de même de l’article 9 de l’ordonnance du 1er avril 2004 relative à l'organisation du
marché du gaz en Région de Bruxelles-Capitale, concernant des redevances de voiries en
matière de gaz et d'électricité et portant modification de l'ordonnance du 19 juillet 2001
relative à l'organisation du marché de l'électricité en Région de Bruxelles-Capitale (ci-après «
ordonnance gaz ») telle que modifiée par l’ordonnance du 23 juillet 2018.
Enfin, l’ordonnance du 23 juillet 2018 a prévu, dans son article 92, une disposition transitoire
concernant la révision des règlements techniques en cours d’adoption, mains n’ayant pas abouti
avant l’entrée en vigueur de celle-ci. Ainsi cet article prévoit que :
3 / 169 05/12/2018
« Les procédures de modification des règlements techniques en vigueur qui ont été entamées avant
l'entrée en vigueur de la présente ordonnance sont poursuivies conformément aux dispositions
applicables après son entrée en vigueur. ».
La présente décision répond à ces dispositions légales.
2 Introduction
Par courrier du 22 décembre 2016, Brugel avait demandé au gestionnaire du réseau de
distribution (ci-après « GRD » ou « SIBELGA ») d’examiner la nécessité de revoir le règlement
technique pour la gestion du réseau de distribution d’électricité en Région de Bruxelles-
Capitale et l’accès à celui-ci (ci-après « RT électricité ») et le règlement technique pour la gestion
du réseau de distribution de gaz en Région de Bruxelles-Capitale et l’accès à celui-ci (ci-après
« RT gaz »), compte tenu de l’impératif du MIG6 et l’évolution du marché.
```

### brugel-decision-80-2018-technical-regulations p-e0eea9b4124c6446e46d8550 (cited by lk-bc9f6c31-1ed0-4057-a1e7-9d9982bad2ad)

```text
Plusieurs réunions de travail ont eu lieu au courant de l’année 2017 entre BRUGEL et le GRD
pour discuter des adaptations urgentes aux RTs.
Le 21 novembre 2017, Sibelga a déposé une proposition de modification des règlements
techniques (ci-après « proposition de RT »).
Au mois de septembre 2017, la proposition de RT avait fait l’objet d’une consultation publique
par le GRD qui a permis aux acteurs concernés d’y formuler des remarques.
Le 8 février 2018, BRUGEL a rendu l’avis 257 relatif aux propositions de règlements techniques
électricité et gaz (ci-après « avis 257 »)1 et qui a été communiqué à SIBELGA le 12 février 2018.
Le 12 mars 2018, SIBELGA a répondu à l’avis précité de BRUGEL et a envoyé une nouvelle
proposition de RTs.
Le 29 mars 2018, BRUGEL a rendu son avis complémentaire 257bis2 relatif aux propositions
de règlements techniques électricité et gaz (ci-après « avis 257bis ») en proposant au
Gouvernement d’approuver la proposition de RT de Sibelga.
Le 11 avril 2018, le dossier complet de la modification des RTs a été envoyé au Gouvernement
pour approbation.
-Entretemps, l’ordonnance du 23 juillet 2018 est entrée en vigueur, en habilitant BRUGEL du
pouvoir d’approbation des RTs et en prévoyant une disposition transitoire pour la procédure
en cours de révision des RTs. Dès lors, en vertu de l’article 92 de l’ordonnance précitée,
BRUGEL doit poursuivre la procédure conformément aux dispositions applicables après son
1
```

### brugel-decision-259-2024-electricity-technical-regulation p-2a1a123a1f9b4e10779e453d (context by lk-bc9f6c31-1ed0-4057-a1e7-9d9982bad2ad)

```text
Article 1 : D’approuver la proposition de SIBELGA de règlement technique pour la gestion de
réseau de distribution d’électricité et l'accès à celui-ci ;
```

### brugel-decision-259-2024-electricity-technical-regulation p-17d2836c3b9426565496717f (cited by lk-bc9f6c31-1ed0-4057-a1e7-9d9982bad2ad)

```text
Article 2 : D’abroger toutes les précédentes versions des règlements techniques et de les
remplacer par celui-ci dès son entrée en vigueur ;
```

### brugel-decision-259-2024-electricity-technical-regulation p-1b89c597002ad74e646eaa96 (cited by lk-bc9f6c31-1ed0-4057-a1e7-9d9982bad2ad)

```text
Article 3 : Que le règlement technique entre en vigueur le 1er avril 2024 ;
```

### brugel-decision-259-2024-electricity-technical-regulation p-3e44f42e476d713c1dc3057e (context by lk-bc9f6c31-1ed0-4057-a1e7-9d9982bad2ad)

```text
Article 4 : De publier la version approuvée du règlement technique sur son site ainsi qu’au
Moniteur belge.
* *
*
9/9 21/02/2024
```

### brussels-air-climate-energy-code-2013 p-3f280159fd7fe29e7918fafd (context by lk-718fea07-0cac-4ef0-92d0-582f1ce95273)

```text
Art. 3.2.15.Bij overschrijding van één of meer alarmdrempels, wordt het persbericht gepubliceerd in twee Nederlandstalige kranten en in twee Franstalige kranten die in het Gewest worden verspreid en officieel op radio en televisie aangekondigd op een uur met grote luister- en kijkdichtheid. Dat bericht wordt ook gepubliceerd op de internetsite van [1 Leefmilieu Brussel]1.
Bovendien kan [1 Leefmilieu Brussel]1 de Regering bijkomende informatiemaatregelen voorstellen.
----------
(1)<ORD 2018-05-03/03, art. 3, 010; Inwerkingtreding : 24-05-2018>
HOOFDSTUK 8. - Lage-emissiezones
```

### brussels-air-climate-energy-code-2013 p-6cd7c4fe494b046fb665204e (cited by lk-718fea07-0cac-4ef0-92d0-582f1ce95273)

```text
Art. 3.2.16.[1 § 1. De Regering bepaalt één of meerdere lage-emissiezones op het grondgebied van het Brussels Hoofdstedelijk Gewest die permanent van toepassing is (zijn) om de luchtkwaliteit te verbeteren.
§ 2. De beperking van het toegangsrecht van voertuigen tot de lage-emissiezone(s) wordt verbonden aan de emissies van luchtverontreinigende stoffen van het gemotoriseerde voertuig, zoals [2 , onder voorbehoud van de toepassing van paragraaf 6,]2 bepaald door de Regering.
De Regering kan voorts afwijkingen definiëren op de beperking van het toegangsrecht tot de lage-emissiezone(s) in functie van de aard, het type, het gebruik van het betreffende motorvoertuig, socio-economische criteria, evenals in geval van uitzonderlijke situaties welke beperkt zijn in de tijd.
De Regering bepaalt de procedure voor de toekenning van de afwijkingen en stelt de statutaire of contractuele ambtenaren aan die deze zullen toekennen.
Onverminderd de registratie zoals bedoeld in § 3, dienen bepaalde door de Regering te bepalen types van voertuigen geregistreerd te worden om toegang te krijgen tot de LEZ.
De Regering bepaalt de voorwaarden van de registratie.
§ 3. Elk voertuig dat niet is geregistreerd in het repertorium van de voertuigen zoals vermeld in de artikelen 6 tot en met 9 van het koninklijk besluit van 20 juli 2001 betreffende de inschrijving van voertuigen, moet voorafgaandelijk geregistreerd worden om toegang te verkrijgen tot de lage-emissiezone(s).
De Regering bepaalt de voorwaarden van de registratie.
§ 4. Het plaatsen van verkeerstekens die de lage-emissiezone(s) aangeven, met name de verkeerstekens F117 en F118, bedoeld in artikel 71.2 van de Wegcode, gebeurt overeenkomstig de bepalingen van de ordonnantie van 3 april 2014 betreffende de aanvullende reglementen op het wegverkeer en de plaatsing en bekostiging van de verkeerstekens.
§ 5. De Regering kan een systeem van tijdelijke toegang tot de lage-emissiezone(s) tegen betaling invoeren.
De Regering :
1° legt de modaliteiten van dit systeem vast en legt de procedure voor aanvraag, toekenning en betaling van deze tijdelijke toegang tegen betaling vast ;
2° bepaalt desgevallend het bedrag van de retributie die voor deze toegang verschuldigd is.]1
[2 § 6. Naast de motorvoertuigen waarvoor de toegang tot de lage-emissiezone na 1 januari 2025 reeds toegelaten is op grond van het besluit van de Brusselse Hoofdstedelijke Regering van 25 januari 2018 betreffende het instellen van een lage-emissiezone, zijn toegelaten om toegang te hebben tot de lage-emissiezone tot en met 31 december 2026:
1° de motorvoertuigen van de categorieën M1, M2 en M3 van Klasse I, Klasse II, Klasse III, Klasse A, Klasse B, en van categorieën N1-I, N1-II en N1-III, indien ze een dieselmotor hebben die ten minste voldoet aan euronorm V of 5, 5a of 5b, of een benzine- of aardgasmotor hebben die ten minste voldoet aan euronorm II of 2;
2° de motorvoertuigen van de categorieën N2, N3, L1, L2, L3, L4, L5, L6 en L7.]2
----------
(1)<ORD 2017-12-07/03, art. 3, 006; Inwerkingtreding : 01-01-2018>
(2)<ORD 2024-10-17/01, art. 2, 019; Inwerkingtreding : 01-01-2025>
(3)<ORD 2025-03-21/05, art. 2, 018; Inwerkingtreding : 01-01-2025>
```

### brussels-air-climate-energy-code-2013 p-7777280b50433a5dd41eb87e (context by lk-718fea07-0cac-4ef0-92d0-582f1ce95273)

```text
Art. 3.2.17.[1 § 1. De uitvoering van de bepalingen van dit hoofdstuk en zijn uitvoeringsbesluiten, met uitzondering van artikel 3.2.27, en van artikel 3.4.1/1, leidt tot de verwerking van persoonsgegevens door de dienst, die optreedt als verwerkingsverantwoordelijke in de zin van artikel 4,7), van de AVG, die door de Regering is aangewezen voor de uitvoering van de in artikel 3.2.16 bedoelde taken.
Deze verwerking van persoonsgegevens streeft de volgende doeleinden na:
1° het verlenen van afwijkingen op de door de Regering met toepassing van artikel 3.2.16, § 2, tweede lid, vastgestelde beperkingen van het toegangsrecht;
2° de registratie van motorvoertuigen bedoeld in artikel 3.2.16, § 3;
3° het verlenen van tijdelijke toegang tegen betaling bepaald door de Regering met toepassing van artikel 3.4.16, § 5;
4° het toezicht op de naleving van de door de Regering krachtens artikel 3.2.16, § 1, vastgestelde beperkingen inzake de toegang tot lage-emissiezones en, in geval van niet-naleving, het bestraffen van de niet-naleving van deze beperkingen overeenkomstig artikel 3.4.1/1;
5° het toezicht op de naleving van de registratie van motorvoertuigen bedoeld in artikel 3.2.16, § 3, en, in voorkomend geval, het bestraffen van de niet-naleving van deze verplichting overeenkomstig artikel 3.1.1/1, § 6;
6° het uitvoeren van statistische en wetenschappelijke onderzoeken om de effecten van de invoering van de lage-emissiezones op de luchtkwaliteit in het Brussels Hoofdstedelijk Gewest te analyseren.
§ 2. De categorieën van persoonsgegevens waarop de in paragraaf 1 bedoelde verwerking betrekking heeft en de categorieën van betrokkenen op wie deze verwerking betrekking heeft, zijn:
1° met het oog op de toekenning van afwijkingen die door de Regering zijn bepaald in toepassing van artikel 3.2.16, § 2, tweede lid:
a) de identificatiegegevens van de persoon die de afwijkingsaanvraag indient, van de nummerplaathouder van het motorvoertuig waarop de afwijkingsaanvraag betrekking heeft en, in voorkomend geval, de identificatiegegevens van de persoon wiens situatie in aanmerking wordt genomen voor het verlenen van de afwijking, met inbegrip van het identificatienummer van het Rijksregister bedoeld in artikel 2, § 3, van de wet van 8 augustus 1983 tot regeling van een Rijksregister van de natuurlijke personen en het identificatienummer bedoeld in artikel 4, § 2, derde lid, van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid;
b) de nummerplaat en de technische kenmerken met betrekking tot de uitstoot van luchtverontreinigende stoffen zoals door de Regering vastgesteld in uitvoering van artikel 3.2.16, § 2, eerste lid, van het motorvoertuig dat het voorwerp vormt van de afwijkingsaanvraag alsmede, indien de door de Regering vastgestelde afwijking daarmee rekening houdt, de bewijzen van het gebruik van het motorvoertuig of van de bijzondere aanpassingen die aan het motorvoertuig zijn aangebracht;
c) de gegevens die nodig zijn voor de verificatie van de situatie van de betrokkene die in aanmerking wordt genomen voor het verlenen van de afwijking, met inbegrip van gegevens over gezondheid in de zin van artikel 4, 15) van de AVG, die verband houden met een bijzondere, door de bevoegde overheidsinstantie erkende, toestand van kwetsbaarheid of lichamelijke of mentale beperking, wanneer de door de Regering vastgestelde afwijking rekening houdt met dergelijke omstandigheden;
2° voor de registratie van voertuigen als bedoeld in artikel 3.2.16, § 3:
a) de identificatiegegevens van de persoon die de inschrijving van het motorvoertuig verricht en de identificatiegegevens van de nummerplaathouder van het motorvoertuig dat het voorwerp uitmaakt van de registratie;
b) de nummerplaat van het motorvoertuig en de technische kenmerken met betrekking tot de uitstoot van luchtverontreinigende stoffen zoals door de Regering vastgesteld overeenkomstig artikel 3.2.16, § 2, eerste lid, van het motorvoertuig dat het voorwerp uitmaakt van de registratie;
3° voor het verlenen van tijdelijke toegang tegen betaling in uitvoering van artikel 3.2.16, § 5:
a) de identificatiegegevens van de persoon die de aanvraag van tijdelijke toegang tegen betaling heeft ingediend;
b) de nummerplaat van het motorvoertuig en de technische kenmerken met betrekking tot de uitstoot van luchtverontreinigende stoffen zoals door de Regering vastgesteld met toepassing van artikel 3.2.16, § 2, eerste lid, van het motorvoertuig waarvoor tijdelijke toegang tegen betaling wordt gevraagd;
4° met het oog op de controle op de naleving van de toegangsbeperkingen tot lage-emissiezones die de Regering met toepassing van artikel 3.2.16, § 1, heeft vastgelegd en op de naleving van de verplichting tot registratie van de voertuigen bedoeld in artikel 3.2.16, § 3:
```

### brussels-lez-decree-2018-consolidated-2026-11 p-756546e065983f62f9a84f8a (context by lk-718fea07-0cac-4ef0-92d0-582f1ce95273)

```text
Art. 8.Elke aanvraag tot afwijking [3 met betrekking tot een voertuig opgenomen in artikel 5, § 2, 1° (indien het voertuig niet ingeschreven is in België), 2°[4 2° /1,]4 , 3°, 4° en 7° tot en met 14°]3 dient vooraf aan de hand van een elektronisch formulier te worden aangevraagd bij Brussel Fiscaliteit. In geval van een technisch probleem of bij iedere verhindering inzake de elektronische communicatie, zal de aanvraag in kwestie gebeuren op papier.
De bewijsstukken van de afwijkingsaanvraag worden bij het formulier gevoegd.
Brussel Fiscaliteit spreekt zich uit over de afwijkingsaanvraag binnen een termijn van 62 dagen, te rekenen vanaf de zevende dag volgend op de ontvangst van het verzoek door de voormelde ambtenaar.
Het uitblijven van een beslissing betekend binnen deze termijn wordt gelijkgesteld met een weigering van de afwijking.
Zolang geen definitieve beslissing werd genomen door Brussel Fiscaliteit omtrent de aanvraag tot afwijking, kan een boete zoals bedoeld in artikel 3.4.1/1 van het Wetboek worden opgelopen.
In geval van weigering, eventueel stilzwijgend, kan de aanvrager schriftelijk beroep instellen bij de Directeur-generaal van Brussel Fiscaliteit zoals bepaald in artikel 3.2.23 § 1, 2de alinea van het Wetboek. Dit beroep moet ingesteld worden binnen een termijn van 30 dagen te rekenen vanaf de zevende dag volgend op de beslissing van weigering tot afwijking bedoeld in artikel 3.2.16, § 2.
De afwijking is geldig voor zover de aanvrager blijft voldoen aan de voorwaarden, en dit gedurende [2 vijf]2 jaar volgend op de datum van toekenning.
De aanvraag om de afwijking te verlengen, moet minstens drie maanden vóór het verstrijken van de afwijking ingediend worden volgens dezelfde procedure.
De aanvrager brengt Brussel Fiscaliteit onverwijld op de hoogte indien hij niet langer voldoet aan de voorwaarden van de afwijking.
[3 Brussel Fiscaliteit kent afwijkingen toe met betrekking tot de voertuigen opgenomen in artikel 5, § 2, 1° (indien de voertuigen ingeschreven zijn in België), 5°, 6°, en 15° tot en met 18° op basis van de informatie opgenomen in artikel 17, 1° en 5°. Brussel Fiscaliteit publiceert de afwijkingen op zijn website.]3
In geval van fraude met betrekking tot de afwijking legt een ambtenaar aangesteld krachtens artikel 3.2.19, § 1 van het Wetboek een boete op volgens de bepalingen van artikel 3.2.21 van het Wetboek.
----------
(1)<BESL 2020-05-20/07, art. 2, 004; Inwerkingtreding : 28-05-2020>
(2)<BESL 2020-12-17/21, art. 3, 005; Inwerkingtreding : 08-01-2021>
(3)<BESL 2022-06-30/02, art. 5, 008; Inwerkingtreding : 11-07-2022>
(4)<BESL 2024-03-14/05, art. 5, 009; Inwerkingtreding : 05-04-2024>
Afdeling 3. - Registratie
```

### brussels-lez-decree-2018-consolidated-2026-11 p-376702a5e35ed2a1a0106489 (cited by lk-718fea07-0cac-4ef0-92d0-582f1ce95273)

```text
Art. 9.In uitvoering van artikel 3.2.16 van het Wetboek is de registratie bij Brussel Fiscaliteit verplicht voor voertuigen met een buitenlandse nummerplaat [5 ...]5.
Deze registratie gebeurt op basis van de volgende documenten:
1° Het inschrijvingsbewijs;
2° [1 ...]1
3° Elk ander document dat informatie bevat om de juistheid van de meegedeelde gegevens te controleren.
[1 [4 Elke registratie dient, voordat het betrokken voertuig in de lage-emissiezone rijdt, aan de hand van een elektronisch formulier te worden aangevraagd bij Brussel Fiscaliteit. Indien de bestuurder in de onmogelijkheid was om zich vooraf te registreren, kan de registratie, nog worden aangevraagd uiterlijk de vijfde dag die volgt op de dag waarop het betrokken voertuig in de lage-emissiezone reed. In geval van een technisch probleem of bij iedere verhindering inzake de elektronische communicatie, zal de aanvraag in kwestie gebeuren op papier. Indien het voertuig tegengehouden wordt door de mobiele controle, gebeurt deze regularisatie ter plaatse.]4.
De hiervoor vermelde documenten moeten bij het registratieformulier worden gevoegd.
De registratie is geldig voor zover de nummerplaat van het voertuig niet wijzigt en dit gedurende [3 vijf]3 jaar.
De registratie van de in het buitenland ingeschreven voertuigen is niet verplicht voor de nummerplaten ingeschreven in landen waarvan Brussel Fiscaliteit beschikt over de informatie die noodzakelijk is om de toegangscriteria te controleren, met name in het kader van internationale akkoorden. Deze landen worden aangeduid in het informaticaportaal van de aanvragen tot registratie.
Indien de in het kader van de registratie verstrekte informatie onjuist/onvolledig is legt een ambtenaar aangesteld krachtens artikel 3.2.19, § 1 van het Wetboek een boete op volgens de bepalingen van artikel 3.2.21 van het Wetboek.
----------
(1)<BESL 2019-12-12/22, art. 3, 003; Inwerkingtreding : 01-01-2020>
(2)<BESL 2020-05-20/07, art. 3, 004; Inwerkingtreding : 28-05-2020>
(3)<BESL 2021-09-22/07, art. 1, 007; Inwerkingtreding : 14-10-2021>
(4)<BESL 2024-03-14/05, art. 6,b, 009; Inwerkingtreding : 26-03-2024>
(5)<BESL 2024-03-14/05, art. 6,a, 009; Inwerkingtreding : 01-01-2025>
HOOFDSTUK 4. - Controle
Afdeling 1. - Aangeduiding van de personeelsleden
```

### brussels-lez-decree-2018-consolidated-2026-11 p-a6b82fa335a36bfda09cac26 (context by lk-718fea07-0cac-4ef0-92d0-582f1ce95273)

```text
Art. 10.De in artikel 3.2.20 van het Wetboek bedoelde contractuele of statutaire personeelsleden zijn de personeelsleden die deel uitmaken van de directie inkohiering van Brussel Fiscaliteit die de eed hebben afgelegd zoals bedoeld in artikel 3.2.19 van het Wetboek.
[1 Voor de mobiele controle zijn de contractuele of statutaire personeelsleden bedoeld in artikel 3.2.20 van het Wetboek de personeelsleden van Brussel Mobiliteit die de eed hebben afgelegd zoals bedoeld in artikel 3.2.19 van het Wetboek]1
----------
(1)<BESL 2022-06-30/02, art. 6, 008; Inwerkingtreding : 11-07-2022>
Afdeling 2. - Eedaflegging
```

### brussels-lez-decree-2018-consolidated-2026-11 p-fff56aae6c4aafceb5a2d174 (context by lk-718fea07-0cac-4ef0-92d0-582f1ce95273)

```text
Tekst
HOOFDSTUK 1. - Definities
```

### brussels-lez-decree-2018-consolidated-2026-11 p-f2fc9059583bcdf96a96d108 (cited by lk-718fea07-0cac-4ef0-92d0-582f1ce95273)

```text
Artikel 1.[1 Voor de toepassing van dit besluit wordt verstaan onder:
1° Wetboek: de ordonnantie van 2 mei 2013 houdende het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing;
2° Brussel Fiscaliteit: Gewestelijke Overheidsdienst Brussel Fiscaliteit;
3° CIBG: Het Centrum voor Informatica voor het Brusselse Gewest;
4° Motorvoertuigen van categorie M1: motorvoertuigen uit categorie M1, bedoeld in artikel 1, § 1, 1., van het Koninklijk besluit van 15 maart 1968;
5° Motorvoertuigen van categorie M2 en M3 van Klasse I, Klasse II, Klasse III, Klasse A, Klasse B: de motorvoertuigen uit deze categorieën zoals bedoeld in artikel 1, § 1, 1., van het Koninklijk besluit van 15 maart 1968;
6° Motorvoertuigen van categorie N1-I: motorvoertuigen uit categorie N1, bedoeld in artikel 1, § 1, 2., van het koninklijk besluit van 15 maart 1968 en waarvan de referentiemassa minder is dan of gelijk is aan 1.305 kg, overeenstemmend met gewichtsklassen N1-I;
7° Motorvoertuigen van categorie N1-II: motorvoertuigen uit categorie N1, bedoeld in artikel 1, § 1, 2., van het koninklijk besluit van 15 maart 1968 en waarvan de referentiemassa meer bedraagt dan 1.305 kg, en niet meer dan of gelijk is aan 1.760 kg, overeenstemmend met gewichtsklassen N1-II;
8° Motorvoertuigen van categorie N1-III: motorvoertuigen uit categorie N1, bedoeld in artikel 1, § 1, 2°, van het koninklijk besluit van 15 maart 1968 en waarvan de referentiemassa meer bedraagt dan 1.760 kg, overeenstemmend met gewichtsklassen N1-III;
9° Referentiemassa: de referentiemassa, opgenomen in artikel 3, 3, van Verordening (EG) nr. 715/2007 van het Europees Parlement en de Raad van 20 juni 2007 betreffende de typegoedkeuring van motorvoertuigen met betrekking tot emissies van lichte personen- en bedrijfsvoertuigen (Euro 5 en Euro 6) en de toegang tot reparatie- en onderhoudsinformatie; het betreft de massa van het voertuig in rijklare toestand, verminderd met een massa van 75 kg voor de bestuurder en vermeerderd met een massa van 100 kg;
10° Motorvoertuigen van categorie N2 en N3: motorvoertuigen uit categorie N2 en N3, bedoeld in artikel 1, § 1, 2, van het koninklijk besluit van 15 maart 1968;
11° Motorvoertuigen van categorie L1, L2, L3, L4, L5, L6, L7: motorvoertuigen uit categorie L1, L2, L3, L4, L5, L6, L7, bedoeld in het koninklijk besluit van 10 oktober 1974 houdende algemeen reglement op de technische eisen waaraan de bromfietsen, de motorfietsen en hun aanhangwagens moeten voldoen.;
12° Euronorm I, II, III, IV, V, EEV, VI, VId ou VIe: de norm die van toepassing is op de voertuigen uit de categorieën M3 die voldoen aan de emissienormen, bedoeld in de Europese richtlijnen 88/77/EEG en 2005/55/EG en in de verordening (EG) nr. 595/2009;
13° Euronorm 1, 2, 3, 4, 5, 6, 6d-TEMP of 6d: de norm die van toepassing is op de personenwagens en lichte bedrijfsvoertuigen die voldoen aan de corresponderende emissienormen, bedoeld in richtlijn 70/220/EEG en in de verordeningen (EG) nrs. 715/2007 en 136/2014;
14° Aardgas: vloeibaar of samengeperst aardgas;
15° Koninklijk besluit van 15 maart 1968: het koninklijk besluit van 15 maart 1968 houdende algemeen reglement op de technische eisen waaraan de auto's, hun aanhangwagens, hun onderdelen en hun veiligheidstoebehoren moeten voldoen;
16° Ring: openbare weg ingedeeld in de categorie van de autosnelwegen en "Ring om Brussel" genoemd in het koninklijk besluit van 15 mei 1981 waarbij de autosnelweg "Ring om Brussel" aan het stelsel van de wet van 12 juli 1956 tot vaststelling van het statuut der autosnelwegen wordt onderworpen;
17° Verhoogde tegemoetkoming: de verhoogde tegemoetkoming, bedoeld bij artikel 37, § 19, van de wet betreffende de verplichte verzekering voor geneeskundige verzorging en uitkeringen, gecoördineerd op 14 juli 1994;
18° LEZ-dagpas: een betalende toelating die een specifiek motorvoertuig de toegang verschaft tot de lage-emissiezone en die enkel geldig is op de kalenderdag waarvoor de LEZ-dagpas werd aangekocht tot en met 6.00 uur van de kalenderdag nadien;
19° ANPR camera: camera die automatisch nummerplaten herkent;
```

### brussels-lez-decree-2018-consolidated-2026-11 p-a4a349373cc0624f3992e882 (context by lk-718fea07-0cac-4ef0-92d0-582f1ce95273)

```text
20° Elektrisch voertuig: voertuig dat uitsluitend aangedreven wordt door een elektromotor;
21° Voertuig dat werkt op waterstof: voertuig dat waterstof gebruikt als enige energiebron;
22° Brussel Mobiliteit: Administratie van de Gewestelijk Overheidsdienst Brussel belast met uitrustingen, infrastructuur en vervoer;
23° Brussel Preventie en Veiligheid: Brussel Preventie en Veiligheid zoals opgericht door de Ordonnantie van 28 mei 2015 tot oprichting van een instelling van openbaar nut waarin het beheer van het preventie- en veiligheidsbeleid in het Brussels Hoofdstedelijk Gewest is samengebracht;
24° Voertuig met plug-in hybride motorisatie: voertuig dat een dubbele motor combineert, een verbrandingsmotor enerzijds en een elektromotor anderzijds, waarvan de tractiebatterij ontworpen is om te worden opgeladen door aansluiting op een externe energiebron;
25° Geofencingtechnologie: geolokaliseringstechnologie waarmee gegarandeerd kan worden dat het plug-in hybride voertuig uitsluitend de elektromotor gebruikt binnen de Lage-emissiezone.
26° : Landbouwvoertuigen: voertuigen van categorie T en C zoals opgenomen in artikel 1, § 1, 5. en 6. van het Koninklijk Besluit van 15 maart 1968]1.
[2 27° mantelzorger met sociale rechten: de mantelzorger die erkend is voor de toekenning van sociale rechten in de zin van artikel 4/1 van de wet van 12 mei 2014 betreffende de erkenning van de mantelzorger;
28° mobiele controle: de controle op de openbare weg zoals bedoeld in artikel 3.2.19 van het Wetboek.]2
----------
(1)<BESL 2022-06-30/02, art. 1, 008; Inwerkingtreding : 11-07-2022>
(2)<BESL 2024-03-14/05, art. 1, 009; Inwerkingtreding : 05-04-2024>
```

### brussels-lez-amendment-2026-09-17 p-07cadd71f198a9ebb05dc3a7 (context by lk-718fea07-0cac-4ef0-92d0-582f1ce95273, lk-79580889-f2a1-4f41-9581-ad14854a4f64)

```text
Art. 28. In de artikelen 1, 2, 3, gewijzigd bij het besluit van 13 september 2018, 4, gewijzigd bij het besluit van 13 september 2018, 5, 6, gewijzigd bij het besluit van 7 mei 2026, 7, gewijzigd bij het besluit van 7 mei 2026, 8, 9, 10, 11 en 12 van het besluit van de Brusselse Hoofdstedelijke Regering van 30 november 2017 inzake de aanstelling van ambtenaren in het kader van de overname van de dienst onroerende voorheffing op 1 januari 2018 worden de woorden "de Gewestelijke Overheidsdienst Brussel Fiscaliteit" telkens vervangen door de woorden "het departement Fiscale Diensten van Atlas.brussels".
HOOFDSTUK 21. - Wijziging van het besluit van de Brusselse Hoofdstedelijke Regering van 25 januari 2018 betreffende het instellen van een lage-emissiezone
```

### brussels-lez-amendment-2026-09-17 p-c3c607b823e188b555f77704 (cited by lk-718fea07-0cac-4ef0-92d0-582f1ce95273, lk-79580889-f2a1-4f41-9581-ad14854a4f64)

```text
Art. 29. In artikel 1, 2°, van het besluit van de Brusselse Hoofdstedelijke Regering van 25 januari 2018 betreffende het instellen van een lage-emissiezone worden de woorden "Gewestelijke Overheidsdienst Brussel Fiscaliteit" vervangen door de woorden "het departement Fiscale Diensten van Atlas.brussels".
```

### brussels-lez-amendment-2026-09-17 p-f678d05191f5f7381ef98ead (context by lk-718fea07-0cac-4ef0-92d0-582f1ce95273, lk-79580889-f2a1-4f41-9581-ad14854a4f64)

```text
Art. 30. In artikel 7, tweede lid, van hetzelfde besluit worden de volgende wijzigingen aangebracht:
1° in de Franse versie worden de woorden "du Service public régional" vervangen door de woorden "de";
2° in de Nederlandse versie worden de woorden "Gewestelijke Overheidsdienst" opgeheven.
HOOFDSTUK 22. - Wijziging van het besluit van de Brusselse Hoofdstedelijke Regering van 22 februari 2018 tot uitvoering van de ordonnantie van 23 november 2017 houdende wetgevende aanpassingen met het oog op de overname van de dienst onroerende voorheffing door het Brussels Hoofdstedelijk Gewest
```

### brussels-lez-amendment-2026-09-17 p-aebe422b496f183e3712dfc0 (context by lk-718fea07-0cac-4ef0-92d0-582f1ce95273, lk-79580889-f2a1-4f41-9581-ad14854a4f64)

```text
Art. 47. In de artikelen 1 en 2 van het besluit van de Brusselse Hoofdstedelijke Regering van 20 maart 2025 tot aanwijzing van de ambtenaren bevoegd voor de inning en de invordering van bepaalde bedragen, gewijzigd bij het besluit van 7 mei 2026, worden de woorden "de Gewestelijke Overheidsdienst Brussel Fiscaliteit" telkens vervangen door de woorden "het departement Fiscale Diensten van Atlas.brussels".
HOOFDSTUK 36. - Slotbepalingen
```

### brussels-lez-amendment-2026-09-17 p-3c0ca8afe16d6b981922df71 (cited by lk-718fea07-0cac-4ef0-92d0-582f1ce95273, lk-79580889-f2a1-4f41-9581-ad14854a4f64)

```text
Art. 48. Dit besluit treedt, met uitzondering van de artikelen 11, 14 en 20, in werking op de datum van integratie van de opdrachten bedoeld in artikel 8 van het besluit van de Brusselse Hoofdstedelijke Regering van 9 juli 2026 tot oprichting van een regionale ondersteunende dienst Atlas.brussels binnen het departement Fiscale Diensten van Atlas.brussels, die wordt bepaald door de minister die bevoegd is voor het openbaar Ambt of de minister die bevoegd is voor de Financiën, in uitvoering van artikel 23, § 2, van het voormelde besluit, of bij ontstentenis van dergelijke beslissing, op 1 januari 2027 in uitvoering van artikel 23, § 3, van het voormelde besluit.
```

### brussels-lez-amendment-2026-09-17 p-2c4495a53d3f7230d872dda9 (context by lk-718fea07-0cac-4ef0-92d0-582f1ce95273, lk-79580889-f2a1-4f41-9581-ad14854a4f64)

```text
Art. 49. De minister bevoegd voor het Openbaar Ambt en de minister bevoegd voor de Financiën zijn, ieder wat hem betreft, belast met de uitvoering van dit besluit.
```

### brussels-lez-decree-2024-03-14 p-dada938609ad70edf55137ef (context by lk-718fea07-0cac-4ef0-92d0-582f1ce95273)

```text
Art. 5. In artikel 8, eerste lid, van hetzelfde besluit wordt het woord "2° /1," ingevoegd tussen de woorden "2°, " en "3° ".
```

### brussels-lez-decree-2024-03-14 p-dae1a769b48a1d947ffd58bf (cited by lk-718fea07-0cac-4ef0-92d0-582f1ce95273)

```text
Art. 6. In artikel 9 van hetzelfde besluit worden de volgende wijzigingen aangebracht:
a) in het eerste lid worden de woorden "met uitzondering van de voertuigen bedoeld in artikel 5, § 2, 1° " opgeheven;
b) het derde lid wordt vervangen als volgt:
"Elke registratie dient, voordat het betrokken voertuig in de lage-emissiezone rijdt, aan de hand van een elektronisch formulier te worden aangevraagd bij Brussel Fiscaliteit. Indien de bestuurder in de onmogelijkheid was om zich vooraf te registreren, kan de registratie, nog worden aangevraagd uiterlijk de vijfde dag die volgt op de dag waarop het betrokken voertuig in de lage-emissiezone reed. In geval van een technisch probleem of bij iedere verhindering inzake de elektronische communicatie, zal de aanvraag in kwestie gebeuren op papier. Indien het voertuig tegengehouden wordt door de mobiele controle, gebeurt deze regularisatie ter plaatse."
```

### brussels-lez-decree-2024-03-14 p-c13bde9c0a7aff6b697be2ae (context by lk-718fea07-0cac-4ef0-92d0-582f1ce95273)

```text
Art. 7. In bijlage 1 bij hetzelfde besluit, in de tabel onder punt "5. Voertuigen van categorie M3, N3 of N2 waarvan de referentiemassa meer dan 2.610 kg bedraagt", in de laatste rij, tweede kolom, worden de woorden "Euro Ve" vervangen door de woorden "Euro VIe".
```

### brussels-lez-decree-2024-03-14 p-1ded4343fc036942bf8fe52d (cited by lk-718fea07-0cac-4ef0-92d0-582f1ce95273)

```text
Art. 8. De artikelen 4 en 6, b) treedt in werking op de dag van publicatie in het Belgisch Staatsblad.
De artikelen 3, a), b) en c), en 6, a), treden in werking op 1 januari 2025.
```

### brussels-lez-decree-2024-03-14 p-ae8186a4b17ef6f709f88d4b (context by lk-718fea07-0cac-4ef0-92d0-582f1ce95273)

```text
Art. 9. De minister bevoegd voor Leefmilieu, de minister bevoegd voor Financiën en de minister bevoegd voor Mobiliteit worden, elk voor wat zijn specifieke bevoegdheden betreft, belast met de uitvoering van dit besluit.
```

