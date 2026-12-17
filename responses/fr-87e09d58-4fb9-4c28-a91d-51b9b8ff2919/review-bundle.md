# Blind review bundle

Other reviewers' conclusions (`review`, `secondOpinions`) are removed. Do not open `docs/legal-knowledge/review/results/` or `docs/legal-knowledge/research-results/` for these IDs before your own assessment is written.

## Checks run by the orchestrator

The orchestrator ran these corpus checks at the base commit. Copy the entries unchanged into the result's `checks` array and do not run the two checks yourself.

```json
[
 {
  "command": "python3 scripts/legal-review.py check --blind",
  "result": "PASS",
  "kind": "EVIDENCE",
  "seconds": 27.1,
  "detail": "run by the remote factory executor at 382f49e2767a3bb97ea72287cace3f62fececf30"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.5,
  "detail": "run by the remote factory executor at 382f49e2767a3bb97ea72287cace3f62fececf30"
 }
]
```

## lk-175f2fd3-14a1-4c39-a0e3-ada2b235ed20

- inputSha256: `662ab2f38ec3d6fa89479f379a1f9257aa09955efaf683aa8d14eaf39f2673a7`
- dependencyDigests: `{}`
- passages: brugel-decision-414-2026-gas-technical-regulation/p-1e7d0c1821b8986607e1b92b (context), brugel-decision-414-2026-gas-technical-regulation/p-a46d1d79431526f63db69b73 (cited), brugel-decision-414-2026-gas-technical-regulation/p-a4bb9086cfaed6b69f225991 (cited), brugel-decision-414-2026-gas-technical-regulation/p-4563bce2dc70528f4d77b14a (context), brugel-decision-414-2026-gas-technical-regulation/p-30ea309734ad4880ea0af6de (cited), brugel-decision-414-2026-gas-technical-regulation/p-c69ec8c12fff49af9ef9a280 (context), brugel-decision-414-2026-gas-technical-regulation/p-c1595114e747a1e1ffdef48c (cited), brugel-decision-414-2026-gas-technical-regulation/p-57e6468a0cf34cae68890966 (context), brugel-decision-414-2026-gas-technical-regulation/p-aab684ef0681318e8c71856a (context), brugel-decision-414-2026-gas-technical-regulation/p-57ff0760d0d37f5853808301 (cited), brugel-decision-414-2026-gas-technical-regulation/p-5c3d23072bd67166d5a3329a (cited), brugel-decision-414-2026-gas-technical-regulation/p-75107bb1a4b1304e2bbc5caa (context), brugel-decision-414-2026-gas-technical-regulation/p-6a9fbdee04caf202bd029c85 (context), brugel-decision-414-2026-gas-technical-regulation/p-6acbe183a7517c0dae80a5be (cited), brugel-decision-414-2026-gas-technical-regulation/p-a87914c3f2f3146b8bdbbb94 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-175f2fd3-14a1-4c39-a0e3-ada2b235ed20","kind":"obligation","title":"Brussels gas distribution technical regulation as amended by Brugel decision 414 (version from 1 January 2027) art. 3.53: for a non-standard connection request (Title III, chapter 2, section 2.3; non-standard when any condition of art. 3.13 is not met), the connection project the DSO notifies after the detail study contains in particular (1) the technical solutions and settings to be agreed, (2) the preliminary works, (3) the arrangements and deadlines for the connection with their assumptions, including permits, authorisations and network adaptations, (4) the invitation to pay the connection price under the applicable tariffs and, new from 2027, (5) the duration of the capacity reservation granted to the applicant; a minor modification of a non-standard connection needs no detail study","jurisdiction":"BE-BRU","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brugel-decision-414-2026-gas-technical-regulation","passageId":"p-a46d1d79431526f63db69b73","quote":"Section 2. 3. Demande de raccordement non standard"},{"id":"e2","sourceId":"brugel-decision-414-2026-gas-technical-regulation","passageId":"p-30ea309734ad4880ea0af6de","quote":"Art. 3.13. Un raccordement est « standard » ou « non standard »."},{"id":"e3","sourceId":"brugel-decision-414-2026-gas-technical-regulation","passageId":"p-30ea309734ad4880ea0af6de","quote":"Si au moins une des conditions visées à l’alinéa 2 n’est pas remplie, le raccordement est « non\nstandard »."},{"id":"e4","sourceId":"brugel-decision-414-2026-gas-technical-regulation","passageId":"p-a4bb9086cfaed6b69f225991","quote":"Art. 3.41. §1er. Une demande de raccordement non standard est précédée d’une étude de détail."},{"id":"e5","sourceId":"brugel-decision-414-2026-gas-technical-regulation","passageId":"p-c1595114e747a1e1ffdef48c","quote":"§2. Par dérogation au paragraphe 1er, une demande de modification mineure apportée au\nraccordement non standard ne requiert pas la réalisation d’une étude de détail."},{"id":"e6","sourceId":"brugel-decision-414-2026-gas-technical-regulation","passageId":"p-57ff0760d0d37f5853808301","quote":"Art. 3.52. Au plus tard dans les trente jours de la réception de la demande complète de l’étude\nde détail, le gestionnaire du réseau de distribution notifie au demandeur :\n1° un projet de raccordement ;"},{"id":"e7","sourceId":"brugel-decision-414-2026-gas-technical-regulation","passageId":"p-5c3d23072bd67166d5a3329a","quote":"Art. 3.53. Le projet de raccordement contient notamment :"},{"id":"e8","sourceId":"brugel-decision-414-2026-gas-technical-regulation","passageId":"p-5c3d23072bd67166d5a3329a","quote":"1° les solutions techniques et les paramètres de réglage qui doivent être convenus entre le\ngestionnaire du réseau de distribution et le demandeur de raccordement, conformément aux\nprescriptions du présent règlement technique et compte tenu des caractéristiques techniques\ndu réseau de distribution ;"},{"id":"e9","sourceId":"brugel-decision-414-2026-gas-technical-regulation","passageId":"p-5c3d23072bd67166d5a3329a","quote":"2° la description des travaux préalables à effectuer en vue de permettre la réalisation des travaux\nde raccordement par le gestionnaire du réseau de distribution ;"},{"id":"e10","sourceId":"brugel-decision-414-2026-gas-technical-regulation","passageId":"p-5c3d23072bd67166d5a3329a","quote":"3° les modalités et les délais de réalisation du raccordement avec indication des hypothèses\nprises en considération, notamment les délais nécessaires à l'obtention des permis ou\nautorisations auprès des autorités compétentes ou aux éventuelles adaptations à apporter au\nréseau de distribution ;"},{"id":"e11","sourceId":"brugel-decision-414-2026-gas-technical-regulation","passageId":"p-5c3d23072bd67166d5a3329a","quote":"4° l'invitation à payer le prix des travaux de raccordement, établi conformément aux tarifs\napplicables ;"},{"id":"e12","sourceId":"brugel-decision-414-2026-gas-technical-regulation","passageId":"p-5c3d23072bd67166d5a3329a","quote":"5° la durée de la réservation de capacité attribuée au demandeur."},{"id":"e13","sourceId":"brugel-decision-414-2026-gas-technical-regulation","passageId":"p-6acbe183a7517c0dae80a5be","quote":"Article 2. Que les modifications du règlement technique entrent en vigueur au 1er janvier 2027."}],"actor":{"text":"The gas distribution system operator (Sibelga) preparing the connection project for a non-standard connection; the connection applicant receives it.","evidenceIds":["e6","e7"]},"action":{"text":"Include in the connection project at least the agreed technical solutions and settings, the preliminary works, the arrangements and deadlines with their assumptions, the invitation to pay and the duration of the capacity reservation.","evidenceIds":["e7","e8","e9","e10","e11","e12"]},"conditions":[{"text":"Applies to a non-standard connection request (section 2.3): a connection is non-standard when at least one condition of a standard connection in art. 3.13 is not met.","evidenceIds":["e1","e2","e3"]},{"text":"The project follows the detail study that precedes a non-standard connection request; the DSO notifies it (or a reasoned refusal) within thirty days of the complete detail-study request, subject to the extensions of art. 3.52.","evidenceIds":["e4","e6"]}],"exceptions":[{"text":"Art. 3.41 § 2: a request for a minor modification of a non-standard connection does not require a detail study.","evidenceIds":["e5"]}],"timing":[{"text":"Applies from 1 January 2027, when the amendments approved by decision 414 enter into force; the project states the deadlines for the connection and their assumptions.","evidenceIds":["e10","e13"]}],"limitations":["FUTURE VERSION, not current law before 1 January 2027. Archived Brugel decision 414 of 20 October 2026 (registry FUTURE_EFFECTIVE, extracted with gaps) approving the amended technical regulation for the Brussels gas distribution network, with the text of the amended regulation; decision art. 2 sets the entry into force of the amendments on 1 January 2027. Its publication in the Belgian Official Gazette is not archived and was not verified.","Until 31 December 2026 the rule is art. 101 of the 2018 regulation, recorded in lk-2fdddcaf-459f-4035-b0c5-7bdf2fd25a92; the change of substance is item 5° (duration of the capacity reservation). Under art. 3.54 § 3 the capacity reservation lapses if the connection is not made within the deadline of art. 3.53, 3°, and under art. 3.54 § 1 the project lapses without written agreement within four months; those rules are not part of this record. Art. 3.13 sets the standard-connection supply pressure at 21 mbar (24 mbar in the 2018 art. 63); it is cited here only to delimit the scope.","'Notamment' (in particular): the list is a minimum, not exhaustive. Transitional rule found: art. 3.87 keeps connection agreements concluded before the entry into force while not contrary to the regulation and until replaced by a connection contract; no transitional rule for connection projects pending on 1 January 2027 was found in the archived text, so their treatment stays UNKNOWN.","Authority INSTRUCTION: a technical regulation proposed by Sibelga and approved by the regulator Brugel under art. 9 of the Brussels gas ordinance of 1 April 2004 (as quoted in the archived decisions); the ordinance itself was not read for this record, and where it sets a rule it leads.","LR5 improvement 2026-12-16: new successor of the split of lk-1bdcd264-9a86-43e6-80b4-1b6d2c731483, stating the 2027 version of the project-content rule because decision 414's archived text is readable and adds item 5°.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e13"],"note":"Brugel decision 414 of 20 October 2026, art. 2: the amendments enter into force on 1 January 2027."},"verifiedOn":"2026-12-16"},"relationships":[{"type":"SPLIT_FROM","target":"lk-1bdcd264-9a86-43e6-80b4-1b6d2c731483","evidenceIds":["e7"],"note":"Successor for the version from 1 January 2027 of the project-content part (former art. 101, now art. 3.53 with item 5°)."}]}
```

## lk-37ad41d8-312b-4da7-a32c-c6a1f626e064

- inputSha256: `02d11e21055af9a4a63b7c29dd374191a7f25c3e2fed70768a1ce3c472f020be`
- dependencyDigests: `{}`
- passages: brugel-decision-414-2026-gas-technical-regulation/p-6a9fbdee04caf202bd029c85 (context), brugel-decision-414-2026-gas-technical-regulation/p-6acbe183a7517c0dae80a5be (cited), brugel-decision-414-2026-gas-technical-regulation/p-a87914c3f2f3146b8bdbbb94 (context), brugel-decision-414-2026-gas-technical-regulation/p-6d4a6c00e207d43e7d380e73 (context), brugel-decision-414-2026-gas-technical-regulation/p-2eac95436d7235e2c1de9e82 (cited), brugel-decision-414-2026-gas-technical-regulation/p-2b1f25042bf08c5fc98c04ad (context), brugel-decision-414-2026-gas-technical-regulation/p-687ec1d0700f5d32d27f4f73 (context), brugel-decision-414-2026-gas-technical-regulation/p-ebcff402a6d76d87e13a15d5 (cited), brugel-decision-414-2026-gas-technical-regulation/p-975cb36fced49943e2ffcad1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-37ad41d8-312b-4da7-a32c-c6a1f626e064","kind":"obligation","title":"From 1 January 2027 (not yet in force): Brussels gas technical regulation as amended by Brugel decision 414, art. 1.17 § 3: the distribution system operator may exchange information with network users through social networks and electronic applications, in compliance with the rules on the protection of personal data","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brugel-decision-414-2026-gas-technical-regulation","passageId":"p-6acbe183a7517c0dae80a5be","quote":"Article 2. Que les modifications du règlement technique entrent en vigueur au 1er janvier 2027."},{"id":"e2","sourceId":"brugel-decision-414-2026-gas-technical-regulation","passageId":"p-2eac95436d7235e2c1de9e82","quote":"§3. Le gestionnaire du réseau de distribution peut échanger des informations avec les utilisateurs du\nréseau via les réseaux sociaux et des applications électroniques, dans le respect de la réglementation\nrelative à la protection des données à caractère personnel."},{"id":"e3","sourceId":"brugel-decision-414-2026-gas-technical-regulation","passageId":"p-ebcff402a6d76d87e13a15d5","quote":"Il définit les prescriptions et les règles relatives à la gestion du réseau de distribution de gaz et l’accès\nà celui-ci."}],"actor":{"text":"Distribution system operator; network users as the other party to the exchange.","evidenceIds":["e2"]},"action":{"text":"May exchange information with network users through social networks and electronic applications, and must then respect the personal data protection rules.","evidenceIds":["e2"]},"conditions":[{"text":"Exchanges respect the regulation on the protection of personal data.","evidenceIds":["e2"]},{"text":"The gas technical regulation sets the rules for managing and accessing the gas distribution network (art. 1.1).","evidenceIds":["e3"]}],"timing":[{"text":"Applies from 1 January 2027 (decision 414 art. 2).","evidenceIds":["e1"]}],"limitations":["Archived Brugel decision 414 of 20 October 2026 (source registry status FUTURE_EFFECTIVE), approving Sibelga's amended and renumbered gas distribution technical regulation, annexed in full; its art. 2 puts the amendments into force on 1 January 2027. Its Gazette publication is not archived. Decision art. 1 names the electricity regulation by a slip; its title, legal basis (art. 9 of the gas ordinance) and annex concern gas. Authority INSTRUCTION: a regulation approved by the regulator Brugel; the gas ordinance and the ordinance of 13 February 2014 were not read.","New from 1 January 2027: art. 10 of the 2018 gas regulation (record lk-c6fc3fd6-bf1d-4de0-87f9-92a1e50a8f41) has no such provision; this record is not current law before 1 January 2027.","The text does not say whether an exchange through social networks or electronic applications satisfies the written form of art. 1.17 § 1 (record lk-cb00c762-325e-4dbb-835b-06b44acfd8ac), which notifications it may replace, or whether the network user must accept that channel; those points stay unknown. It is a permission of the operator, not a duty of the network user.","LR5 improvement 2026-12-16 (run-lr5-opus-w20-fxa-fix): split from lk-2e0c5b14-7e27-4ddb-b7bc-9d3fe54e6812 after a blind Opus final review (run-lr5-opus-w20-g1-fb, package lp-871a17a750836771b430d01b) found that the operator's social-network permission (§ 3) is a separate rule from the written-form rule. Quotation re-read in p-2eac95436d7235e2c1de9e82.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"entryIntoForce":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e1"],"note":"Decision 414 art. 2."},"applicationFrom":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e1"],"note":"Decision 414 art. 2."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived decision; later amendments not checked."},"publication":{"status":"UNKNOWN","note":"Gazette publication of decision 414 not archived."},"verifiedOn":"2026-12-16"},"relationships":[{"type":"SPLIT_FROM","target":"lk-2e0c5b14-7e27-4ddb-b7bc-9d3fe54e6812","evidenceIds":["e2"],"note":"Atomic successor: art. 1.17 § 3 (operator may use social networks and electronic applications), from 1 January 2027."}]}
```

## lk-57a8959c-795d-4cd0-9ded-0610bd1502e7

- inputSha256: `40ca6e7d328b9e0585e67e6d7f5fc8e04c9c44d871b21480e96b935d8566e1af`
- dependencyDigests: `{}`
- passages: brugel-decision-414-2026-gas-technical-regulation/p-6a9fbdee04caf202bd029c85 (context), brugel-decision-414-2026-gas-technical-regulation/p-6acbe183a7517c0dae80a5be (cited), brugel-decision-414-2026-gas-technical-regulation/p-a87914c3f2f3146b8bdbbb94 (context), brugel-decision-414-2026-gas-technical-regulation/p-735f35a9e012dda56dea8cec (context), brugel-decision-414-2026-gas-technical-regulation/p-5f6acb1fa66b5888678e961e (cited), brugel-decision-414-2026-gas-technical-regulation/p-e2e4030b1a5c544891bed806 (context), brugel-decision-414-2026-gas-technical-regulation/p-72cb45c4f16ab80a0412bf21 (context), brugel-decision-414-2026-gas-technical-regulation/p-a41d93f6d195cd27a55d2147 (cited), brugel-decision-414-2026-gas-technical-regulation/p-e126b5f18e3da13373d136c1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-57a8959c-795d-4cd0-9ded-0610bd1502e7","kind":"financial","title":"Brussels gas technical regulation as amended by Brugel decision 414 (applicable from 1 January 2027), art. 3.55: in the non-standard connection procedure, the technical solutions and settings may be adapted for reasons of network safety, reliability and efficiency at the distribution system operator's reasoned request; the operator bears the cost unless the adaptation results from a modification of the user's installations or from a regulatory modification (the article does not say who then pays)","jurisdiction":"BE-BRU","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brugel-decision-414-2026-gas-technical-regulation","passageId":"p-6acbe183a7517c0dae80a5be","quote":"Article 2. Que les modifications du règlement technique entrent en vigueur au 1er janvier 2027."},{"id":"e2","sourceId":"brugel-decision-414-2026-gas-technical-regulation","passageId":"p-5f6acb1fa66b5888678e961e","quote":"Art. 3.55. Les solutions techniques et les paramètres de réglage peuvent être adaptés, pour des\nraisons liées à la sécurité, à la fiabilité et à l'efficacité du réseau, sur demande motivée du gestionnaire\ndu réseau de distribution."},{"id":"e3","sourceId":"brugel-decision-414-2026-gas-technical-regulation","passageId":"p-5f6acb1fa66b5888678e961e","quote":"Le coût de ces adaptations est à la charge du gestionnaire du réseau de distribution, sauf si elles\nrésultent d'une modification des installations de l'utilisateur du réseau ou d’une modification\nréglementaire."},{"id":"e4","sourceId":"brugel-decision-414-2026-gas-technical-regulation","passageId":"p-a41d93f6d195cd27a55d2147","quote":"Art. 3.1. Le présent Titre fixe les droits et obligations du gestionnaire du réseau de distribution\net les droits et obligations des utilisateurs du réseau en ce qui concerne le raccordement au réseau de\ndistribution. À ce titre, le présent Titre s’applique :\n1° aux installations de raccordement ;"}],"actor":{"text":"Distribution system operator requesting the adaptation; network user whose installations are concerned.","evidenceIds":["e2","e3"]},"action":{"text":"The operator bears the cost of adapting technical solutions and settings it requests, unless the adaptation results from a modification of the user's installations or from a regulatory modification.","evidenceIds":["e2","e3"]},"conditions":[{"text":"The adaptation is made for reasons of safety, reliability and efficiency of the network, at the operator's reasoned request.","evidenceIds":["e2"]},{"text":"Title III (connection code) fixes the rights and obligations of the operator and users for connection and applies to connection installations and users' installations (art. 3.1).","evidenceIds":["e4"]}],"exceptions":[{"text":"Adaptations resulting from a modification of the user's installations or from a regulatory modification are not borne by the operator; the article does not name who pays them.","evidenceIds":["e3"]}],"timing":[{"text":"Applies from 1 January 2027 (decision 414 art. 2).","evidenceIds":["e1"]}],"limitations":["Archived Brugel decision 414 of 20 October 2026 (source registry status FUTURE_EFFECTIVE), approving Sibelga's amended and renumbered gas distribution technical regulation, annexed in full; its art. 2 puts the amendments into force on 1 January 2027. Its Gazette publication is not archived. Decision art. 1 names the electricity regulation by a slip; its title, legal basis (art. 9 of the gas ordinance) and annex concern gas. Authority INSTRUCTION: a regulation approved by the regulator Brugel; the gas ordinance was not read.","Art. 3.55 sits in sub-section 2.3.3 (detailed study and connection project) of section 2.3 (non-standard connection request) of the amended regulation. Until 31 December 2026 the rule is art. 103 of the 2018 regulation without the regulatory-change exception (record lk-12653fc1-e66c-44b0-b567-26d9ca67626d); this record is not current law before 1 January 2027. What counts as a 'modification réglementaire' is not defined in the text read.","LR5 improvement 2026-12-16: created as the 2027 version of the adaptation-cost rule from Brugel decision 414 (reviewer finding on lk-83b5399c-a135-4483-85f4-197c1c16da62: art. 3.55 adds a regulatory-change exception).","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"entryIntoForce":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e1"],"note":"Decision 414 art. 2."},"applicationFrom":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e1"],"note":"Decision 414 art. 2."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived decision; later amendments not checked."},"publication":{"status":"UNKNOWN","note":"Gazette publication of decision 414 not archived."},"verifiedOn":"2026-12-16"}}
```

## lk-cb00c762-325e-4dbb-835b-06b44acfd8ac

- inputSha256: `99b09b41117bcf281944828074816d635188fd6eed75c8b71d23b616d6b56f19`
- dependencyDigests: `{}`
- passages: brugel-decision-414-2026-gas-technical-regulation/p-6a9fbdee04caf202bd029c85 (context), brugel-decision-414-2026-gas-technical-regulation/p-6acbe183a7517c0dae80a5be (cited), brugel-decision-414-2026-gas-technical-regulation/p-a87914c3f2f3146b8bdbbb94 (context), brugel-decision-414-2026-gas-technical-regulation/p-d5598eee04a8e914ce1c9277 (context), brugel-decision-414-2026-gas-technical-regulation/p-fa10a080e7f5a3bfb1d07360 (cited), brugel-decision-414-2026-gas-technical-regulation/p-6d4a6c00e207d43e7d380e73 (cited), brugel-decision-414-2026-gas-technical-regulation/p-2eac95436d7235e2c1de9e82 (context), brugel-decision-414-2026-gas-technical-regulation/p-687ec1d0700f5d32d27f4f73 (context), brugel-decision-414-2026-gas-technical-regulation/p-ebcff402a6d76d87e13a15d5 (cited), brugel-decision-414-2026-gas-technical-regulation/p-975cb36fced49943e2ffcad1 (context), brugel-decision-414-2026-gas-technical-regulation/p-37fec7bb276c39ef56c9bc25 (context), brugel-decision-414-2026-gas-technical-regulation/p-ca24e1742525d8d6177afe3f (cited), brugel-decision-414-2026-gas-technical-regulation/p-5ea6922dea41a7092c693100 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cb00c762-325e-4dbb-835b-06b44acfd8ac","kind":"obligation","title":"From 1 January 2027 (not yet in force): Brussels gas technical regulation as amended by Brugel decision 414, art. 1.17 § 1, first and fourth subparagraphs, and § 2: unless stated otherwise, every notification or communication under the gas regulation is made in writing and in accordance with the Brussels ordinance of 13 February 2014 on electronic communication with public authorities; the distribution system operator may specify the format of the documents after informing Brugel; in an emergency information may be exchanged orally but is always confirmed as quickly as possible in that written form","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brugel-decision-414-2026-gas-technical-regulation","passageId":"p-6acbe183a7517c0dae80a5be","quote":"Article 2. Que les modifications du règlement technique entrent en vigueur au 1er janvier 2027."},{"id":"e2","sourceId":"brugel-decision-414-2026-gas-technical-regulation","passageId":"p-fa10a080e7f5a3bfb1d07360","quote":"Art. 1.17. §1er. Sauf disposition contraire, toute notification ou communication faite en\nexécution du présent règlement technique a lieu par écrit, et conformément l’ordonnance du 13\nfévrier 2014 relative à la communication par voie électronique dans le cadre des relations avec les\nautorités publiques de la Région de Bruxelles-Capitale."},{"id":"e3","sourceId":"brugel-decision-414-2026-gas-technical-regulation","passageId":"p-fa10a080e7f5a3bfb1d07360","quote":"Le gestionnaire du réseau de distribution peut préciser, après en avoir préalablement informé BRUGEL,\nle format des documents par lesquels ces informations sont échangées."},{"id":"e4","sourceId":"brugel-decision-414-2026-gas-technical-regulation","passageId":"p-6d4a6c00e207d43e7d380e73","quote":"§2. En cas d’urgence, des informations peuvent être échangées oralement. Dans tous les cas, ces\ninformations orales sont confirmées, le plus rapidement possible, dans les formes requises par le\nparagraphe 1er."},{"id":"e5","sourceId":"brugel-decision-414-2026-gas-technical-regulation","passageId":"p-ebcff402a6d76d87e13a15d5","quote":"Il définit les prescriptions et les règles relatives à la gestion du réseau de distribution de gaz et l’accès\nà celui-ci."},{"id":"e6","sourceId":"brugel-decision-414-2026-gas-technical-regulation","passageId":"p-ca24e1742525d8d6177afe3f","quote":"La partie communique ces informations dès que possible et, par dérogation à l’Art. 1.17, par le moyen\nde communication qu’elle juge le plus approprié."}],"actor":{"text":"Distribution system operator, network users, access holders and any other party making a notification or communication under the gas technical regulation.","evidenceIds":["e2"]},"action":{"text":"Make notifications and communications under the regulation in writing and in accordance with the Brussels ordinance of 13 February 2014.","evidenceIds":["e2"]},"conditions":[{"text":"The operator may specify the format of the documents by which this information is exchanged, after informing Brugel beforehand.","evidenceIds":["e3"]},{"text":"The gas technical regulation sets the rules for managing and accessing the gas distribution network (art. 1.1).","evidenceIds":["e5"]}],"exceptions":[{"text":"Other provisions of the regulation may provide otherwise ('Sauf disposition contraire').","evidenceIds":["e2"]},{"text":"In an emergency information may be exchanged orally; it is then always confirmed as quickly as possible in the form of § 1.","evidenceIds":["e4"]},{"text":"A party that suspends obligations in an emergency situation communicates its reasons and the expected duration as soon as possible by the means of communication it considers most appropriate, by derogation from art. 1.17 (art. 1.50 § 2).","evidenceIds":["e6"]}],"timing":[{"text":"Applies from 1 January 2027 (decision 414 art. 2).","evidenceIds":["e1"]},{"text":"Oral emergency information is confirmed as quickly as possible.","evidenceIds":["e4"]}],"limitations":["Archived Brugel decision 414 of 20 October 2026 (source registry status FUTURE_EFFECTIVE), approving Sibelga's amended and renumbered gas distribution technical regulation, annexed in full; its art. 2 puts the amendments into force on 1 January 2027. Its Gazette publication is not archived. Decision art. 1 names the electricity regulation by a slip; its title, legal basis (art. 9 of the gas ordinance) and annex concern gas. Authority INSTRUCTION: a regulation approved by the regulator Brugel; the gas ordinance and the ordinance of 13 February 2014 were not read.","Until 31 December 2026 the rule is art. 10 of the 2018 gas regulation (writing under art. 2281 of the Civil Code; record lk-c6fc3fd6-bf1d-4de0-87f9-92a1e50a8f41); this record is not current law before 1 January 2027. Electronic market exchanges under the MIG are governed by art. 1.18 (see lk-01b8228b-841f-4384-867d-a963c8bc0583 for the 2018 rule).","The duty of the operator's correspondence to name a contact person, with its derogation for correspondence to more than one hundred recipients (art. 1.17 § 1, second and third subparagraphs), is record lk-d058bb10-a560-41e7-adb8-98ce5dd0eded; the operator's permission to exchange information through social networks and electronic applications (§ 3) is record lk-37ad41d8-312b-4da7-a32c-c6a1f626e064.","LR5 improvement 2026-12-16 (run-lr5-opus-w20-fxa-fix): split from lk-2e0c5b14-7e27-4ddb-b7bc-9d3fe54e6812, which a blind Opus final review (run-lr5-opus-w20-g1-fb, package lp-871a17a750836771b430d01b) found joined three separately amendable rules of art. 1.17 with different actors. This successor states the written-form rule (§ 1, first and fourth subparagraphs, and § 2). The actor no longer names 'contractors acting for them', which the text does not mention. The art. 1.50 § 2 derogation (emergency suspension notices by the most appropriate means, p-ca24e1742525d8d6177afe3f) was added. Quotations re-read in p-fa10a080e7f5a3bfb1d07360 and p-6d4a6c00e207d43e7d380e73.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"entryIntoForce":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e1"],"note":"Decision 414 art. 2."},"applicationFrom":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e1"],"note":"Decision 414 art. 2."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived decision; later amendments not checked."},"publication":{"status":"UNKNOWN","note":"Gazette publication of decision 414 not archived."},"verifiedOn":"2026-12-16"},"relationships":[{"type":"SPLIT_FROM","target":"lk-2e0c5b14-7e27-4ddb-b7bc-9d3fe54e6812","evidenceIds":["e2"],"note":"Atomic successor: art. 1.17 § 1, first and fourth subparagraphs, and § 2 (written form, format, oral emergency confirmation), from 1 January 2027."}]}
```

## lk-cfb53348-131a-46c1-8cba-1bb24f7ce52a

- inputSha256: `c5b10d87851161e0ce9956e64f624e5b897469cf7179080293532c0b5822d243`
- dependencyDigests: `{}`
- passages: arei-amendment-royal-decree-2026-07-20/p-a1f695b402d74d2c96e1d23d (context), arei-amendment-royal-decree-2026-07-20/p-8e019539eb8b91450c2e7f71 (cited), arei-amendment-royal-decree-2026-07-20/p-834d3f92542077d599b40ae9 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-cfb53348-131a-46c1-8cba-1bb24f7ce52a","kind":"amendment","title":"AREI Book 3 temporary overhead line safety conditions in article 4","jurisdiction":"BE","regulatoryIds":["REG-36746b90-b0ee-4a77-aa2a-efbe3ec886d7"],"evidence":[{"id":"e1","sourceId":"arei-amendment-royal-decree-2026-07-20","passageId":"p-8e019539eb8b91450c2e7f71","quote":"voor de steunen van tijdelijke hoogspanningsluchtlijnen op voorwaarde van het nemen van technische maatregelen (met materi�le elementen) en/of organisatorische maatregelen die ten minste een gelijkwaardig veiligheidsniveau bieden (bijvoorbeeld door het verhinderen van de toegang door middel van een afsluiting, camerabewaking, toegangsdetectie)."}],"actor":{"text":"AREI Book 3 chapter 7.1 provisions for electricity transmission and distribution installations.","evidenceIds":["e1"]},"action":{"text":"Article 4 adds a point 3 for temporary high-voltage overhead-line supports, conditional on technical and/or organisational measures providing at least equivalent safety, with access prevention, fencing, surveillance and detection as examples.","evidenceIds":["e1"]},"limitations":["Research package rq-edaf4f19e610056a7f5a14b304891048; Royal Decree of 20 July 2026, NUMAC 2026005788. General commencement discrepancy remains unresolved. Consult article 36 and authentic publication.","Context outside the assigned passages, relevant to article 14's foundation exception. The original subsection must be checked to determine exactly what point 3 qualifies. No blanket safety exemption. U+FFFD is an extraction limitation.","Exact quotations from the successful structured-document artifact. Independent review required. No executable rule; empty collections do not imply absence."]}
```

## lk-d058bb10-a560-41e7-adb8-98ce5dd0eded

- inputSha256: `4400e58597ae92e2d6404db68cd6f41b6848c040c97206db8ea57d38c9b7932a`
- dependencyDigests: `{}`
- passages: brugel-decision-414-2026-gas-technical-regulation/p-6a9fbdee04caf202bd029c85 (context), brugel-decision-414-2026-gas-technical-regulation/p-6acbe183a7517c0dae80a5be (cited), brugel-decision-414-2026-gas-technical-regulation/p-a87914c3f2f3146b8bdbbb94 (context), brugel-decision-414-2026-gas-technical-regulation/p-d5598eee04a8e914ce1c9277 (context), brugel-decision-414-2026-gas-technical-regulation/p-fa10a080e7f5a3bfb1d07360 (cited), brugel-decision-414-2026-gas-technical-regulation/p-6d4a6c00e207d43e7d380e73 (context), brugel-decision-414-2026-gas-technical-regulation/p-687ec1d0700f5d32d27f4f73 (context), brugel-decision-414-2026-gas-technical-regulation/p-ebcff402a6d76d87e13a15d5 (cited), brugel-decision-414-2026-gas-technical-regulation/p-975cb36fced49943e2ffcad1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d058bb10-a560-41e7-adb8-98ce5dd0eded","kind":"obligation","title":"From 1 January 2027 (not yet in force): Brussels gas technical regulation as amended by Brugel decision 414, art. 1.17 § 1, second and third subparagraphs: all correspondence of the distribution system operator gives the name, first name, position, administrative address, telephone number and email address of the person who can give further information on the file; by derogation, correspondence of the same kind sent to more than one hundred recipients (general mailings or messages generated automatically in a market process) may give only the administrative address, telephone number and any specific email address of the competent administrative unit, and for that correspondence the operator need not keep individual proof of sending and bears the responsibility for that choice in a dispute","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brugel-decision-414-2026-gas-technical-regulation","passageId":"p-6acbe183a7517c0dae80a5be","quote":"Article 2. Que les modifications du règlement technique entrent en vigueur au 1er janvier 2027."},{"id":"e2","sourceId":"brugel-decision-414-2026-gas-technical-regulation","passageId":"p-fa10a080e7f5a3bfb1d07360","quote":"Toute correspondance du gestionnaire du réseau de distribution indique le nom, le prénom, la qualité,\nl'adresse administrative, le numéro de téléphone et l'adresse courriel de la personne en mesure de\nfournir de plus amples informations sur le dossier."},{"id":"e3","sourceId":"brugel-decision-414-2026-gas-technical-regulation","passageId":"p-fa10a080e7f5a3bfb1d07360","quote":"Par dérogation à l'alinéa 2, les correspondances de même nature, qu’elles soient publipostées dans le\ncadre d’une information générale ou automatiquement générées au départ des systèmes dans le cadre\nd’un processus de marché, envoyées à plus de cent destinataires peuvent se limiter à mentionner\nl'adresse administrative, le numéro de téléphone et, si elle existe, l'adresse courriel spécifique de\nl'unité administrative compétente."},{"id":"e4","sourceId":"brugel-decision-414-2026-gas-technical-regulation","passageId":"p-fa10a080e7f5a3bfb1d07360","quote":"Pour les correspondances visées au présent alinéa, le gestionnaire\ndu réseau de distribution peut ne pas conserver la preuve individuelle de l’envoi. En cas de litige,\nSibelga supporte la responsabilité de ce choix."},{"id":"e5","sourceId":"brugel-decision-414-2026-gas-technical-regulation","passageId":"p-ebcff402a6d76d87e13a15d5","quote":"Il définit les prescriptions et les règles relatives à la gestion du réseau de distribution de gaz et l’accès\nà celui-ci."}],"actor":{"text":"Distribution system operator (Sibelga) sending correspondence under the gas technical regulation.","evidenceIds":["e2"]},"action":{"text":"State in all its correspondence the name, first name, position, administrative address, telephone number and email address of the person who can give further information on the file.","evidenceIds":["e2"]},"conditions":[{"text":"The gas technical regulation sets the rules for managing and accessing the gas distribution network (art. 1.1).","evidenceIds":["e5"]}],"exceptions":[{"text":"Correspondence of the same kind sent to more than one hundred recipients, whether a general mailing or generated automatically by the systems in a market process, may give only the administrative address, the telephone number and, if there is one, the specific email address of the competent administrative unit.","evidenceIds":["e3"]},{"text":"For that bulk correspondence the operator may choose not to keep individual proof of sending; in a dispute Sibelga bears the responsibility for that choice.","evidenceIds":["e4"]}],"timing":[{"text":"Applies from 1 January 2027 (decision 414 art. 2).","evidenceIds":["e1"]}],"quantities":[{"text":"More than one hundred recipients for the simplified identification.","evidenceIds":["e3"]}],"limitations":["Archived Brugel decision 414 of 20 October 2026 (source registry status FUTURE_EFFECTIVE), approving Sibelga's amended and renumbered gas distribution technical regulation, annexed in full; its art. 2 puts the amendments into force on 1 January 2027. Its Gazette publication is not archived. Decision art. 1 names the electricity regulation by a slip; its title, legal basis (art. 9 of the gas ordinance) and annex concern gas. Authority INSTRUCTION: a regulation approved by the regulator Brugel; the gas ordinance and the ordinance of 13 February 2014 were not read.","New from 1 January 2027: art. 10 of the 2018 gas regulation, which applies until 31 December 2026 (record lk-c6fc3fd6-bf1d-4de0-87f9-92a1e50a8f41), has no contact-person duty and no bulk-mailing derogation; this record is not current law before 1 January 2027.","The duty binds the operator, not the network user or a construction company; for them it is context on what the operator's letters must contain. The text attaches no sanction to a missing contact person. The general written-form rule of art. 1.17 is record lk-cb00c762-325e-4dbb-835b-06b44acfd8ac.","LR5 improvement 2026-12-16 (run-lr5-opus-w20-fxa-fix): split from lk-2e0c5b14-7e27-4ddb-b7bc-9d3fe54e6812 after a blind Opus final review (run-lr5-opus-w20-g1-fb, package lp-871a17a750836771b430d01b) found that the operator's contact-person duty with its bulk-mailing derogation is a separate rule from the written-form rule. Quotations re-read in p-fa10a080e7f5a3bfb1d07360; the sentences on proof of sending and responsibility (e4) were added.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"entryIntoForce":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e1"],"note":"Decision 414 art. 2."},"applicationFrom":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e1"],"note":"Decision 414 art. 2."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived decision; later amendments not checked."},"publication":{"status":"UNKNOWN","note":"Gazette publication of decision 414 not archived."},"verifiedOn":"2026-12-16"},"relationships":[{"type":"SPLIT_FROM","target":"lk-2e0c5b14-7e27-4ddb-b7bc-9d3fe54e6812","evidenceIds":["e2"],"note":"Atomic successor: art. 1.17 § 1, second and third subparagraphs (operator's contact-person duty and bulk-mailing derogation), from 1 January 2027."}]}
```

## lk-f26b4dcb-9598-47bb-a8b0-241cb20da15a

- inputSha256: `c04283f8d6e9c3730cfa9a138df67d815c5b78ae9e5150e2b26a6348a5d20ca3`
- dependencyDigests: `{}`
- passages: brugel-decision-414-2026-gas-technical-regulation/p-6a9fbdee04caf202bd029c85 (context), brugel-decision-414-2026-gas-technical-regulation/p-6acbe183a7517c0dae80a5be (cited), brugel-decision-414-2026-gas-technical-regulation/p-a87914c3f2f3146b8bdbbb94 (context), brugel-decision-414-2026-gas-technical-regulation/p-4563bce2dc70528f4d77b14a (context), brugel-decision-414-2026-gas-technical-regulation/p-30ea309734ad4880ea0af6de (cited), brugel-decision-414-2026-gas-technical-regulation/p-c69ec8c12fff49af9ef9a280 (cited), brugel-decision-414-2026-gas-technical-regulation/p-e9e0970653cde46c743cf2df (context), brugel-decision-414-2026-gas-technical-regulation/p-4c387036270a832dc66ed5ca (cited), brugel-decision-414-2026-gas-technical-regulation/p-518e5ca9994185872629f5c5 (context), brugel-decision-414-2026-gas-technical-regulation/p-c8e7beedc5b6b1d737335f7a (context), brugel-decision-414-2026-gas-technical-regulation/p-1a07f05d9db303ca787e9af8 (cited), brugel-decision-414-2026-gas-technical-regulation/p-1e7d0c1821b8986607e1b92b (context), brugel-decision-414-2026-gas-technical-regulation/p-a2dddfbedbc8ca7e21febc71 (context), brugel-decision-414-2026-gas-technical-regulation/p-a11182030f716c5d317f30bd (cited), brugel-decision-414-2026-gas-technical-regulation/p-e69e3ab0de399bd414c0b298 (context), brugel-decision-414-2026-gas-technical-regulation/p-72cb45c4f16ab80a0412bf21 (context), brugel-decision-414-2026-gas-technical-regulation/p-a41d93f6d195cd27a55d2147 (cited), brugel-decision-414-2026-gas-technical-regulation/p-e126b5f18e3da13373d136c1 (context), brugel-decision-414-2026-gas-technical-regulation/p-78b50792867ade3c948bcbef (context), brugel-decision-414-2026-gas-technical-regulation/p-9fc6e03cc571559cb736e248 (cited), brugel-decision-414-2026-gas-technical-regulation/p-392ec214ce068a4e48249440 (context), brugel-decision-414-2026-gas-technical-regulation/p-8ebaeb67a80b903465393304 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f26b4dcb-9598-47bb-a8b0-241cb20da15a","kind":"deadline","title":"From 1 January 2027 (not yet in force): Brussels gas technical regulation as amended by Brugel decision 414, arts. 3.13, 3.33 and 3.38: a 'standard' gas connection (21 mbar, at most 25 m³(n)/h, at most 10 m on private land, a main of sufficient capacity on the same side of the road, not under it, within 15 m) needs no prior study apart from the billed file opening, and is carried out within twenty working days from payment of the offer, which cannot take place before the required permits and authorisations are obtained and the user's own works are done; the operator may on safety, reliability, efficiency, network-management or site grounds derogate from the standard connection mode or impose another one, giving reasons (art. 3.14)","jurisdiction":"BE-BRU","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brugel-decision-414-2026-gas-technical-regulation","passageId":"p-6acbe183a7517c0dae80a5be","quote":"Article 2. Que les modifications du règlement technique entrent en vigueur au 1er janvier 2027."},{"id":"e2","sourceId":"brugel-decision-414-2026-gas-technical-regulation","passageId":"p-30ea309734ad4880ea0af6de","quote":"Le raccordement « standard » répond aux conditions suivantes :"},{"id":"e3","sourceId":"brugel-decision-414-2026-gas-technical-regulation","passageId":"p-30ea309734ad4880ea0af6de","quote":"1° la pression de fourniture demandée est égale à 21 mbar ;"},{"id":"e4","sourceId":"brugel-decision-414-2026-gas-technical-regulation","passageId":"p-30ea309734ad4880ea0af6de","quote":"2° la capacité du raccordement est inférieure ou égale à 25 m3 (n) par heure ;"},{"id":"e5","sourceId":"brugel-decision-414-2026-gas-technical-regulation","passageId":"p-30ea309734ad4880ea0af6de","quote":"3° la longueur du raccordement en site privatif n'excède pas 10 mètres ;"},{"id":"e6","sourceId":"brugel-decision-414-2026-gas-technical-regulation","passageId":"p-30ea309734ad4880ea0af6de","quote":"4° une canalisation de distribution d'une capacité suffisante se trouve du même côté de la voie\ncarrossable que le point de prélèvement, n'est pas située sous celle-ci, et à condition que la\ndistance entre le raccordement et la canalisation de distribution G représentés à l'Annexe II\nn'excède pas 15 mètres."},{"id":"e7","sourceId":"brugel-decision-414-2026-gas-technical-regulation","passageId":"p-4c387036270a832dc66ed5ca","quote":"Sauf l’ouverture de dossier facturée conformément aux tarifs applicables, une\ndemande de raccordement standard ne nécessite aucune étude préalable."},{"id":"e8","sourceId":"brugel-decision-414-2026-gas-technical-regulation","passageId":"p-1a07f05d9db303ca787e9af8","quote":"Art. 3.38. Le raccordement standard est réalisé dans un délai de vingt jours commençant à\ncourir, sauf convention contraire, à partir du paiement de l’offre, celui-ci ne pouvant intervenir avant\nl’obtention des différents permis et autorisations requis et pour autant que l’utilisateur du réseau ait\nréalisé les travaux à sa charge."},{"id":"e9","sourceId":"brugel-decision-414-2026-gas-technical-regulation","passageId":"p-1a07f05d9db303ca787e9af8","quote":"lorsque la réglementation applicable au demandeur ne lui permet pas,\nen raison de sa qualité, de s'acquitter anticipativement du paiement intégral des travaux, le délai\nd'exécution d'un raccordement standard ne peut excéder vingt jours à compter de la réception de la"},{"id":"e10","sourceId":"brugel-decision-414-2026-gas-technical-regulation","passageId":"p-a11182030f716c5d317f30bd","quote":"Sauf indication contraire, les délais sont exprimés en jours ouvrables."},{"id":"e11","sourceId":"brugel-decision-414-2026-gas-technical-regulation","passageId":"p-a41d93f6d195cd27a55d2147","quote":"Art. 3.1. Le présent Titre fixe les droits et obligations du gestionnaire du réseau de distribution\net les droits et obligations des utilisateurs du réseau en ce qui concerne le raccordement au réseau de\ndistribution. À ce titre, le présent Titre s’applique :\n1° aux installations de raccordement ;"},{"id":"e12","sourceId":"brugel-decision-414-2026-gas-technical-regulation","passageId":"p-9fc6e03cc571559cb736e248","quote":"Art. 3.87. Les conventions relatives à un raccordement, conclues avant l'entrée en vigueur du\nprésent règlement technique, restent d'application dans la mesure où elles ne sont pas contraires au\nrèglement technique et tant qu'un contrat de raccordement ne s'y est pas substitué."},{"id":"e13","sourceId":"brugel-decision-414-2026-gas-technical-regulation","passageId":"p-c69ec8c12fff49af9ef9a280","quote":"Pour des motifs liés à la sécurité, la fiabilité, l’efficacité ou aux contraintes techniques de gestion du\nréseau ou si la configuration des lieux le justifie, le gestionnaire du réseau de distribution peut :\n- déroger aux modes de raccordements visés à l’Art. 3.13 ;\n- imposer un autre mode de raccordement que celui sollicité par le demandeur ;\n- modifier le raccordement existant."},{"id":"e14","sourceId":"brugel-decision-414-2026-gas-technical-regulation","passageId":"p-c69ec8c12fff49af9ef9a280","quote":"Le gestionnaire du réseau de distribution notifie au propriétaire de bien immeuble/site ou à la partie\nqu’il a mandatée les motifs justifiant sa décision."},{"id":"e15","sourceId":"brugel-decision-414-2026-gas-technical-regulation","passageId":"p-c69ec8c12fff49af9ef9a280","quote":"sans que\ncela ne donne le droit au demandeur d’exiger un mode de raccordement « non-standard »"}],"actor":{"text":"Distribution system operator (Sibelga) handling a standard gas connection request; the applicant and network user who must obtain permits and do their own preparatory works.","evidenceIds":["e7","e8"]},"action":{"text":"Carries out a standard connection without prior study, within twenty working days from payment of the offer.","evidenceIds":["e7","e8","e10"]},"conditions":[{"text":"The connection is 'standard': requested supply pressure 21 mbar, capacity at most 25 m³(n)/h, at most 10 m on private land, and a main of sufficient capacity on the same side of the road, not under it, within 15 m; otherwise it is non-standard.","evidenceIds":["e2","e3","e4","e5","e6"]},{"text":"Payment of the offer cannot take place before the required permits and authorisations are obtained and the network user has done the works at its own charge.","evidenceIds":["e8"]},{"text":"Title III (connection code) fixes the rights and obligations of the DSO and the network users for connection to the distribution network and applies to connection installations and the users' installations (art. 3.1).","evidenceIds":["e11"]},{"text":"The operator's examination takes account of the applicant's technical and economic interest without prejudice to other network users, but the applicant has no right to demand a 'non-standard' connection mode (art. 3.14, first subparagraph).","evidenceIds":["e15"]}],"exceptions":[{"text":"Another starting point may be agreed ('sauf convention contraire').","evidenceIds":["e8"]},{"text":"Where the rules applicable to the applicant do not allow it to pay the works in full in advance, the twenty days run from receipt of the order.","evidenceIds":["e9"]},{"text":"For reasons of safety, reliability, efficiency or technical network-management constraints, or where the configuration of the site justifies it, the operator may derogate from the connection modes of art. 3.13, impose a connection mode other than the one requested, or modify the existing connection; it notifies its reasons to the owner of the building or site or to the party the owner mandated (art. 3.14, second and third subparagraphs). Whether the no-study rule and the twenty-day period still apply after such a derogation is not stated.","evidenceIds":["e13","e14"]}],"timing":[{"text":"Applies from 1 January 2027 (decision 414 art. 2).","evidenceIds":["e1"]},{"text":"Twenty days from payment of the offer (or from the order in the second-subparagraph case); days are working days unless stated otherwise (art. 1.3).","evidenceIds":["e8","e9","e10"]}],"quantities":[{"text":"21 mbar; 25 m³(n)/h; 10 m on private land; 15 m to the main; twenty working days.","evidenceIds":["e3","e4","e5","e6","e8","e10"]}],"limitations":["Archived Brugel decision 414 of 20 October 2026 (source registry status FUTURE_EFFECTIVE), approving Sibelga's amended and renumbered gas distribution technical regulation for the Brussels-Capital Region, annexed in full; its art. 2 puts the amendments into force on 1 January 2027 (e1). Its publication in the Belgian Gazette is not archived. Decision art. 1 names the electricity regulation by a slip; the decision's title, legal basis (art. 9 of the gas ordinance of 1 April 2004) and annex concern gas. Authority INSTRUCTION: a regulation approved by the regulator Brugel; the gas ordinance was not read.","Until 31 December 2026 the rule is arts. 63, 81 and 86 of the 2018 gas regulation with a standard supply pressure of 24 mbar (record lk-580b96fb-2f97-4a88-850a-e68bfc75f5ef); this record is not current law before 1 January 2027. Art. 3.38 says 'vingt jours' where the 2018 art. 86 said 'vingt jours ouvrables'; under art. 1.3 periods are working days unless stated otherwise, so the period is unchanged in substance.","The second subparagraph of art. 3.38 refers to 'Art. 3.377' and 'Art. 3.355' in the archived text, apparently for arts. 3.37 (payment before works) and 3.35 (offer); these cross-references were not corrected in the quotations.","Transitional rule: connection agreements concluded before the entry into force of the regulation stay applicable insofar as they are not contrary to it and until a connection contract replaces them (art. 3.87, e12). Whether a pending 24 mbar request made before 1 January 2027 keeps its standard status is not settled in the text read.","LR5 improvement 2026-12-16: created as the 2027 version of the standard gas connection rule from Brugel decision 414 (reviewer finding on lk-580b96fb-2f97-4a88-850a-e68bfc75f5ef: standard pressure 24 mbar becomes 21 mbar).","LR5 improvement 2026-12-16 (run-lr5-opus-w20-fxa-fix): after a blind Opus final review (run-lr5-opus-w20-g3-fa, package lp-054ff713ddf90480ec88035c) the operator's power under art. 3.14 to derogate from the art. 3.13 connection modes, impose another mode or modify the existing connection, with notice of reasons to the owner or its mandatary (p-c69ec8c12fff49af9ef9a280), was added as an exception, and the applicant's lack of a right to demand a non-standard mode as a condition. Art. 3.14 has no counterpart in art. 64 of the 2018 gas regulation, which keeps only the applicant's interest and the transmission-network referral. The title now begins 'From 1 January 2027 (not yet in force)'.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"entryIntoForce":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e1"],"note":"Decision 414 art. 2."},"applicationFrom":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e1"],"note":"Decision 414 art. 2."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived decision; later amendments not checked."},"publication":{"status":"UNKNOWN","note":"Gazette publication of decision 414 not archived."},"transitional":[{"text":"Connection agreements concluded before the regulation's entry into force stay applicable insofar as not contrary and until replaced by a connection contract (art. 3.87).","evidenceIds":["e12"]}],"verifiedOn":"2026-12-16"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### brugel-decision-414-2026-gas-technical-regulation p-1e7d0c1821b8986607e1b92b (context by lk-175f2fd3-14a1-4c39-a0e3-ada2b235ed20, lk-f26b4dcb-9598-47bb-a8b0-241cb20da15a)

```text
Art. 3.39. Les frais d'exécution du raccordement sont facturés au demandeur, selon les tarifs
applicables. Si le demandeur a la qualité de détenteur d’accès, les frais sont facturés au propriétaire
des installations raccordées ou pour lesquelles un raccordement est demandé.
```

### brugel-decision-414-2026-gas-technical-regulation p-a46d1d79431526f63db69b73 (cited by lk-175f2fd3-14a1-4c39-a0e3-ada2b235ed20)

```text
Art. 3.40. Le paiement des frais de raccordement emporte une présomption irréfragable que le
propriétaire des installations raccordées ou pour lesquelles un raccordement est demandé a pris
connaissance du présent règlement technique.
54
Section 2. 3. Demande de raccordement non standard
Sous-section 2. 3. 1. Généralités
```

### brugel-decision-414-2026-gas-technical-regulation p-a4bb9086cfaed6b69f225991 (cited by lk-175f2fd3-14a1-4c39-a0e3-ada2b235ed20)

```text
Art. 3.41. §1er. Une demande de raccordement non standard est précédée d’une étude de détail.
L’étude de détail peut être, à la demande du demandeur, précédée d’une étude d’orientation.
L’étude d’orientation a pour but d’établir un avant-projet de raccordement non standard permettant
au demandeur d’avoir une meilleure idée du futur raccordement et des coûts associés à sa demande.
L’étude de détail a pour but d’établir un projet de raccordement non standard en prenant en compte,
le cas échéant, les conclusions de l’étude d’orientation et les préférences de l’utilisateur du réseau.
Le gestionnaire du réseau de distribution informe clairement le demandeur du contenu et des
conséquences liées à la réalisation de chacune des études.
```

### brugel-decision-414-2026-gas-technical-regulation p-4563bce2dc70528f4d77b14a (context by lk-175f2fd3-14a1-4c39-a0e3-ada2b235ed20, lk-f26b4dcb-9598-47bb-a8b0-241cb20da15a)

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

### brugel-decision-414-2026-gas-technical-regulation p-30ea309734ad4880ea0af6de (cited by lk-175f2fd3-14a1-4c39-a0e3-ada2b235ed20, lk-f26b4dcb-9598-47bb-a8b0-241cb20da15a)

```text
Art. 3.13. Un raccordement est « standard » ou « non standard ».
Le raccordement « standard » répond aux conditions suivantes :
1° la pression de fourniture demandée est égale à 21 mbar ;
2° la capacité du raccordement est inférieure ou égale à 25 m3 (n) par heure ;
3° la longueur du raccordement en site privatif n'excède pas 10 mètres ;
4° une canalisation de distribution d'une capacité suffisante se trouve du même côté de la voie
carrossable que le point de prélèvement, n'est pas située sous celle-ci, et à condition que la
distance entre le raccordement et la canalisation de distribution G représentés à l'Annexe II
n'excède pas 15 mètres.
Si au moins une des conditions visées à l’alinéa 2 n’est pas remplie, le raccordement est « non
standard ».
```

### brugel-decision-414-2026-gas-technical-regulation p-c69ec8c12fff49af9ef9a280 (cited by lk-175f2fd3-14a1-4c39-a0e3-ada2b235ed20, lk-f26b4dcb-9598-47bb-a8b0-241cb20da15a)

```text
Art. 3.14. Dans l’examen de la demande de raccordement et dans l'établissement de la
proposition de raccordement, le gestionnaire du réseau de distribution veille à l'intérêt technique et
économique du demandeur, sans préjudice de l'intérêt des autres utilisateurs du réseau et sans que
cela ne donne le droit au demandeur d’exiger un mode de raccordement « non-standard ».
Pour des motifs liés à la sécurité, la fiabilité, l’efficacité ou aux contraintes techniques de gestion du
réseau ou si la configuration des lieux le justifie, le gestionnaire du réseau de distribution peut :
- déroger aux modes de raccordements visés à l’Art. 3.13 ;
- imposer un autre mode de raccordement que celui sollicité par le demandeur ;
- modifier le raccordement existant.
Le gestionnaire du réseau de distribution notifie au propriétaire de bien immeuble/site ou à la partie
qu’il a mandatée les motifs justifiant sa décision.
Pour les raccordements « non standard », lorsque le gestionnaire du réseau de distribution constate,
lors d'un premier examen, qu'il est préférable d'effectuer le raccordement au réseau de transport, il
se concerte avec le gestionnaire du réseau de transport et, le cas échéant, lui transmet sans délai
l'entièreté du dossier, en informe le demandeur et lui restitue les droits éventuellement perçus. Dans
cette hypothèse, le raccordement est effectué conformément aux conditions générales applicables
pour le réseau de transport.
Dans tous les cas, le demandeur n'introduit qu'une seule demande auprès du gestionnaire de réseau
de distribution, à charge pour ce dernier de prendre les contacts nécessaires avec les autres
gestionnaires de réseau pour garantir la qualité du raccordement et les adaptations nécessaires.
```

### brugel-decision-414-2026-gas-technical-regulation p-c1595114e747a1e1ffdef48c (cited by lk-175f2fd3-14a1-4c39-a0e3-ada2b235ed20)

```text
§2. Par dérogation au paragraphe 1er, une demande de modification mineure apportée au
raccordement non standard ne requiert pas la réalisation d’une étude de détail.
Le gestionnaire du réseau de distribution détermine, sur la base de critères objectifs et non
discriminatoires, quelles modifications peuvent être considérées comme mineures.
Lorsqu’il s’agit d’une demande de modification mineure au raccordement non standard, la section 2.2.
est applicable.
```

### brugel-decision-414-2026-gas-technical-regulation p-57e6468a0cf34cae68890966 (context by lk-175f2fd3-14a1-4c39-a0e3-ada2b235ed20)

```text
Art. 3.42. L’étude de détail et l’étude d’orientation sont réalisées par le gestionnaire du réseau
de distribution selon les tarifs applicables.
Les tarifs de l’étude de détail et de l’étude d’orientation sont à la charge du demandeur ou, si le
demandeur est un détenteur d’accès, du propriétaire des installations raccordées ou pour lesquelles
un raccordement est demandé.
Toutefois, aucun frais n'est dû pour la réalisation de l'étude de détail lorsque les conditions
cumulatives suivantes sont réunies :
1° la demande de raccordement a déjà été introduite et prise en charge une première fois ;
2° cette demande n'a pas donné lieu à la réalisation du raccordement ;
3° il n'y a pas eu, depuis lors, de modification au réseau ayant une incidence sur les conditions de
raccordement ;
4° la demande n’a pas été modifiée.
Sous-section 2. 3. 2. Etude d’orientation et avant-projet de raccordement
```

### brugel-decision-414-2026-gas-technical-regulation p-aab684ef0681318e8c71856a (context by lk-175f2fd3-14a1-4c39-a0e3-ada2b235ed20)

```text
Art. 3.51. Lors de l'élaboration de l'étude de détail, le gestionnaire du réseau de distribution
accorde, dans la mesure du possible compte tenu de la continuité d'approvisionnement nécessaire,
une priorité aux demandes de raccordement relatives à des installations de cogénération de qualité
ou d’injection de biométhane.
```

### brugel-decision-414-2026-gas-technical-regulation p-57ff0760d0d37f5853808301 (cited by lk-175f2fd3-14a1-4c39-a0e3-ada2b235ed20)

```text
Art. 3.52. Au plus tard dans les trente jours de la réception de la demande complète de l’étude
de détail, le gestionnaire du réseau de distribution notifie au demandeur :
1° un projet de raccordement ;
2° un refus motivé dont copie est transmise à BRUGEL.
Le délai maximal visé à l’alinéa 1er est porté à soixante jours si, en raison de l'application de l'Art. 3.45,
un report du traitement de la demande s'avère nécessaire ou si de sorte qu'une proposition de contrat
de raccordement, ou d'avenant audit contrat, respectant l'Art. 3.58, doive être adressée au demandeur
en complément du projet de raccordement.
Les délais visés aux alinéas 1 et 2 peuvent être prolongés du commun accord des parties concernées.
```

### brugel-decision-414-2026-gas-technical-regulation p-5c3d23072bd67166d5a3329a (cited by lk-175f2fd3-14a1-4c39-a0e3-ada2b235ed20)

```text
Art. 3.53. Le projet de raccordement contient notamment :
1° les solutions techniques et les paramètres de réglage qui doivent être convenus entre le
gestionnaire du réseau de distribution et le demandeur de raccordement, conformément aux
prescriptions du présent règlement technique et compte tenu des caractéristiques techniques
du réseau de distribution ;
2° la description des travaux préalables à effectuer en vue de permettre la réalisation des travaux
de raccordement par le gestionnaire du réseau de distribution ;
3° les modalités et les délais de réalisation du raccordement avec indication des hypothèses
prises en considération, notamment les délais nécessaires à l'obtention des permis ou
autorisations auprès des autorités compétentes ou aux éventuelles adaptations à apporter au
réseau de distribution ;
57
4° l'invitation à payer le prix des travaux de raccordement, établi conformément aux tarifs
applicables ;
5° la durée de la réservation de capacité attribuée au demandeur.
```

### brugel-decision-414-2026-gas-technical-regulation p-75107bb1a4b1304e2bbc5caa (context by lk-175f2fd3-14a1-4c39-a0e3-ada2b235ed20)

```text
Art. 3.54. §1er. Le projet de raccordement devient caduc si le demandeur n’a pas marqué son
accord écrit dans les quatre mois à dater de son envoi par le gestionnaire du réseau de distribution.
```

### brugel-decision-414-2026-gas-technical-regulation p-6a9fbdee04caf202bd029c85 (context by lk-175f2fd3-14a1-4c39-a0e3-ada2b235ed20, lk-37ad41d8-312b-4da7-a32c-c6a1f626e064, lk-57a8959c-795d-4cd0-9ded-0610bd1502e7, lk-cb00c762-325e-4dbb-835b-06b44acfd8ac, lk-d058bb10-a560-41e7-adb8-98ce5dd0eded, lk-f26b4dcb-9598-47bb-a8b0-241cb20da15a)

```text
Article 1er. D’approuver la proposition de SIBELGA de modification du règlement technique pour la
gestion de réseau de distribution d’électricité et l'accès à celui-ci.
```

### brugel-decision-414-2026-gas-technical-regulation p-6acbe183a7517c0dae80a5be (cited by lk-175f2fd3-14a1-4c39-a0e3-ada2b235ed20, lk-37ad41d8-312b-4da7-a32c-c6a1f626e064, lk-57a8959c-795d-4cd0-9ded-0610bd1502e7, lk-cb00c762-325e-4dbb-835b-06b44acfd8ac, lk-d058bb10-a560-41e7-adb8-98ce5dd0eded, lk-f26b4dcb-9598-47bb-a8b0-241cb20da15a)

```text
Article 2. Que les modifications du règlement technique entrent en vigueur au 1er janvier 2027.
```

### brugel-decision-414-2026-gas-technical-regulation p-a87914c3f2f3146b8bdbbb94 (context by lk-175f2fd3-14a1-4c39-a0e3-ada2b235ed20, lk-37ad41d8-312b-4da7-a32c-c6a1f626e064, lk-57a8959c-795d-4cd0-9ded-0610bd1502e7, lk-cb00c762-325e-4dbb-835b-06b44acfd8ac, lk-d058bb10-a560-41e7-adb8-98ce5dd0eded, lk-f26b4dcb-9598-47bb-a8b0-241cb20da15a)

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

### brugel-decision-414-2026-gas-technical-regulation p-6d4a6c00e207d43e7d380e73 (cited by lk-37ad41d8-312b-4da7-a32c-c6a1f626e064, lk-cb00c762-325e-4dbb-835b-06b44acfd8ac, lk-d058bb10-a560-41e7-adb8-98ce5dd0eded)

```text
§2. En cas d’urgence, des informations peuvent être échangées oralement. Dans tous les cas, ces
informations orales sont confirmées, le plus rapidement possible, dans les formes requises par le
paragraphe 1er.
```

### brugel-decision-414-2026-gas-technical-regulation p-2eac95436d7235e2c1de9e82 (cited by lk-37ad41d8-312b-4da7-a32c-c6a1f626e064, lk-cb00c762-325e-4dbb-835b-06b44acfd8ac)

```text
§3. Le gestionnaire du réseau de distribution peut échanger des informations avec les utilisateurs du
réseau via les réseaux sociaux et des applications électroniques, dans le respect de la réglementation
relative à la protection des données à caractère personnel.
```

### brugel-decision-414-2026-gas-technical-regulation p-2b1f25042bf08c5fc98c04ad (context by lk-37ad41d8-312b-4da7-a32c-c6a1f626e064)

```text
Art. 1.18. §1er Le gestionnaire du réseau de distribution, détenteurs d’accès et utilisateurs du
réseau de transport communiquent en ce qui concerne le statut, les données relationnelles, y compris
les données de base (principales caractéristiques techniques du raccordement), et les données de
comptage d'un point de service, les données d'allocation et de réconciliation, le traitement des erreurs
et les données de facturation du tarif de réseau selon un protocole convenu de commun accord et
dont la forme, le contenu et le calendrier sont décrits dans le MIG.
L’application du protocole visé à l’alinéa 1er n'est pas obligatoire pour les échanges d'informations
entre :
1° le gestionnaire du réseau de distribution et un utilisateur du réseau, si ce dernier préfère un
autre protocole et l'a convenu avec le gestionnaire du réseau de distribution ;
2° le gestionnaire du réseau de transport et le gestionnaire du réseau de distribution, si un autre
protocole a été explicitement convenu d'un commun accord, avec information à BRUGEL.
Sans préjudice des dispositions légales et réglementaires, le gestionnaire du réseau de distribution
peut adopter, après en avoir préalablement informé BRUGEL, des mesures techniques et des règles
d’organisation relativement aux informations à échanger afin d’en garantir la confidentialité telle que
définie à la section 3.2.
19
```

### brugel-decision-414-2026-gas-technical-regulation p-687ec1d0700f5d32d27f4f73 (context by lk-37ad41d8-312b-4da7-a32c-c6a1f626e064, lk-cb00c762-325e-4dbb-835b-06b44acfd8ac, lk-d058bb10-a560-41e7-adb8-98ce5dd0eded)

```text
Section 2.1 Attribution de points de service de données ................................................... 100
Section 2.2. Enregistrement de la demande d’accès continu aux données ......................... 101
Section 2.3. Modalités d’accès continu aux données .......................................................... 101
Chapitre 3. Accès ponctuel aux données................................................................................. 103
Section 3.1. Enregistrement de la demande d’accès ponctuel aux données....................... 103
Section 3.2. Modalités d’accès ponctuel aux données ........................................................ 104
Titre VII : Code de collaboration.......................................................................................................... 105
Chapitre 1. Généralités ............................................................................................................ 105
Chapitre 2. Relations entre le gestionnaire du réseau de distribution et le gestionnaire du
réseau de transport ......................................................................................................................... 105
Chapitre 3. Relations entre le gestionnaire du réseau de distribution et le gestionnaire d’un
autre réseau de distribution de gaz naturel .................................................................................... 106
Chapitre 4. Relations multilatérales entre gestionnaires de réseaux ..................................... 106
4
Titre I : Dispositions générales
Chapitre 1. Principes généraux
Section 1. 1. Champ d’application et définitions
```

### brugel-decision-414-2026-gas-technical-regulation p-ebcff402a6d76d87e13a15d5 (cited by lk-37ad41d8-312b-4da7-a32c-c6a1f626e064, lk-cb00c762-325e-4dbb-835b-06b44acfd8ac, lk-d058bb10-a560-41e7-adb8-98ce5dd0eded)

```text
Art. 1.1. Le présent Règlement technique est adopté en exécution de l’article 9 de l’Ordonnance
du 1er avril 2004 relative à l’organisation du marché du gaz en Région de Bruxelles-Capitale.
Il définit les prescriptions et les règles relatives à la gestion du réseau de distribution de gaz et l’accès
à celui-ci.
Il contient un Code de planification et d’exploitation (Titre II), un Code de raccordement (Titre III), un
Code d’accès (Titre IV), un Code de mesure et de comptage (Titre V), un Code de données (Titre VI) et
un Code de collaboration (Titre VII).
L’annexe I reprend les données échangées entre l’utilisateur du réseau de distribution et le
gestionnaire du réseau de distribution. L’annexe II reprend le schéma d’un raccordement. L’annexe 3
fixe le modèle du contrat d’accès entre le gestionnaire du réseau de distribution et tout détenteur
d’accès.
```

### brugel-decision-414-2026-gas-technical-regulation p-975cb36fced49943e2ffcad1 (context by lk-37ad41d8-312b-4da7-a32c-c6a1f626e064, lk-cb00c762-325e-4dbb-835b-06b44acfd8ac, lk-d058bb10-a560-41e7-adb8-98ce5dd0eded)

```text
Art. 1.2. §1er. Les définitions contenues dans l’Ordonnance du 1er avril 2004 relative à
l’organisation du marché du gaz en Région de Bruxelles-Capitale sont applicables dans le présent
règlement technique.
```

### brugel-decision-414-2026-gas-technical-regulation p-735f35a9e012dda56dea8cec (context by lk-57a8959c-795d-4cd0-9ded-0610bd1502e7)

```text
§3. Nonobstant l’accord visé au paragraphe 1er, la réservation de capacité est caduque si le
raccordement n’est pas réalisé dans le délai visé à l’Art. 3.53, 3°.
```

### brugel-decision-414-2026-gas-technical-regulation p-5f6acb1fa66b5888678e961e (cited by lk-57a8959c-795d-4cd0-9ded-0610bd1502e7)

```text
Art. 3.55. Les solutions techniques et les paramètres de réglage peuvent être adaptés, pour des
raisons liées à la sécurité, à la fiabilité et à l'efficacité du réseau, sur demande motivée du gestionnaire
du réseau de distribution.
Le coût de ces adaptations est à la charge du gestionnaire du réseau de distribution, sauf si elles
résultent d'une modification des installations de l'utilisateur du réseau ou d’une modification
réglementaire.
```

### brugel-decision-414-2026-gas-technical-regulation p-e2e4030b1a5c544891bed806 (context by lk-57a8959c-795d-4cd0-9ded-0610bd1502e7)

```text
Art. 3.56. En cas d'accord concernant le projet de raccordement, le gestionnaire du réseau de
distribution transmet un contrat de raccordement dans un délai de vingt jours à compter de l'accord.
Sous-section 2. 3. 4. Contrat de raccordement
```

### brugel-decision-414-2026-gas-technical-regulation p-72cb45c4f16ab80a0412bf21 (context by lk-57a8959c-795d-4cd0-9ded-0610bd1502e7, lk-f26b4dcb-9598-47bb-a8b0-241cb20da15a)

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

### brugel-decision-414-2026-gas-technical-regulation p-a41d93f6d195cd27a55d2147 (cited by lk-57a8959c-795d-4cd0-9ded-0610bd1502e7, lk-f26b4dcb-9598-47bb-a8b0-241cb20da15a)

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

### brugel-decision-414-2026-gas-technical-regulation p-e126b5f18e3da13373d136c1 (context by lk-57a8959c-795d-4cd0-9ded-0610bd1502e7, lk-f26b4dcb-9598-47bb-a8b0-241cb20da15a)

```text
Art. 3.2. L’emplacement du ou des points d’accès relatifs à un raccordement est précisé à
l’annexe II.
```

### brugel-decision-414-2026-gas-technical-regulation p-d5598eee04a8e914ce1c9277 (context by lk-cb00c762-325e-4dbb-835b-06b44acfd8ac, lk-d058bb10-a560-41e7-adb8-98ce5dd0eded)

```text
§3. Le constat et la facturation seront effectués conformément aux articles Art. 1.11 et suivants.
18
Chapitre 3. Echange d’informations et confidentialité
Section 3. 1. Echange d’informations
```

### brugel-decision-414-2026-gas-technical-regulation p-fa10a080e7f5a3bfb1d07360 (cited by lk-cb00c762-325e-4dbb-835b-06b44acfd8ac, lk-d058bb10-a560-41e7-adb8-98ce5dd0eded)

```text
Art. 1.17. §1er. Sauf disposition contraire, toute notification ou communication faite en
exécution du présent règlement technique a lieu par écrit, et conformément l’ordonnance du 13
février 2014 relative à la communication par voie électronique dans le cadre des relations avec les
autorités publiques de la Région de Bruxelles-Capitale.
Toute correspondance du gestionnaire du réseau de distribution indique le nom, le prénom, la qualité,
l'adresse administrative, le numéro de téléphone et l'adresse courriel de la personne en mesure de
fournir de plus amples informations sur le dossier.
Par dérogation à l'alinéa 2, les correspondances de même nature, qu’elles soient publipostées dans le
cadre d’une information générale ou automatiquement générées au départ des systèmes dans le cadre
d’un processus de marché, envoyées à plus de cent destinataires peuvent se limiter à mentionner
l'adresse administrative, le numéro de téléphone et, si elle existe, l'adresse courriel spécifique de
l'unité administrative compétente. Pour les correspondances visées au présent alinéa, le gestionnaire
du réseau de distribution peut ne pas conserver la preuve individuelle de l’envoi. En cas de litige,
Sibelga supporte la responsabilité de ce choix.
Le gestionnaire du réseau de distribution peut préciser, après en avoir préalablement informé BRUGEL,
le format des documents par lesquels ces informations sont échangées.
```

### brugel-decision-414-2026-gas-technical-regulation p-37fec7bb276c39ef56c9bc25 (context by lk-cb00c762-325e-4dbb-835b-06b44acfd8ac)

```text
Art. 1.50. §1er. La partie qui invoque la situation d'urgence met raisonnablement tout en œuvre
pour :
1° minimiser les effets de la non-exécution de ses obligations ;
2° remplir à nouveau ses obligations suspendues dans les plus brefs délais.
```

### brugel-decision-414-2026-gas-technical-regulation p-ca24e1742525d8d6177afe3f (cited by lk-cb00c762-325e-4dbb-835b-06b44acfd8ac)

```text
§2. La partie qui suspend ses obligations communique à toutes les parties concernées les raisons pour
lesquelles elle a suspendu tout ou partie de ses obligations et, dans la mesure du possible, la durée
prévisible de cette suspension.
La partie communique ces informations dès que possible et, par dérogation à l’Art. 1.17, par le moyen
de communication qu’elle juge le plus approprié.
Chapitre 6. Les infrastructures du réseau de distribution
```

### brugel-decision-414-2026-gas-technical-regulation p-5ea6922dea41a7092c693100 (context by lk-cb00c762-325e-4dbb-835b-06b44acfd8ac)

```text
Art. 1.51. Les infrastructures du réseau de distribution sont conformes aux lois, règlements et
normes, prescriptions techniques Synergrid et prescriptions complémentaires en vigueur.
Elles sont conçues pour acheminer, en toute sécurité, le gaz vers les différents points de prélèvement
et pour assurer la répartition de l'énergie apportée aux points d'injection. Le gestionnaire du réseau
de distribution adapte le réseau de distribution aux flux normalement prévisibles. Il veille à ce qu'en
toutes circonstances, les distances de sécurité entre ses installations et les personnes ou les biens de
tiers soient respectées.
40
Titre II : Code de planification et d’exploitation
```

### arei-amendment-royal-decree-2026-07-20 p-a1f695b402d74d2c96e1d23d (context by lk-cfb53348-131a-46c1-8cba-1bb24f7ce52a)

```text
Art. 3. In bijlage 3, boek 3, deel 7, hoofdstuk 7.1., afdeling 7.1.3., onderafdeling 7.1.3.3., punt b., derde alinea, van hetzelfde besluit, worden in de Nederlandse tekst de woorden "moeten deze kabels tegen mechanische inwerkingen beschermd worden" vervangen door de woorden "worden deze kabels tegen mechanische inwerking beschermd".
```

### arei-amendment-royal-decree-2026-07-20 p-8e019539eb8b91450c2e7f71 (cited by lk-cfb53348-131a-46c1-8cba-1bb24f7ce52a)

```text
Art. 4. In bijlage 3, boek 3, deel 7, hoofdstuk 7.1., afdeling 7.1.3., onderafdeling 7.1.3.4., van hetzelfde besluit, wordt de tweede alinea aangevuld met een punt 3, luidende:
"3. voor de steunen van tijdelijke hoogspanningsluchtlijnen op voorwaarde van het nemen van technische maatregelen (met materi�le elementen) en/of organisatorische maatregelen die ten minste een gelijkwaardig veiligheidsniveau bieden (bijvoorbeeld door het verhinderen van de toegang door middel van een afsluiting, camerabewaking, toegangsdetectie).".
```

### arei-amendment-royal-decree-2026-07-20 p-834d3f92542077d599b40ae9 (context by lk-cfb53348-131a-46c1-8cba-1bb24f7ce52a)

```text
Art. 5. In bijlage 3, boek 3, deel 7, hoofdstuk 7.1., afdeling 7.1.3., onderafdeling 7.1.3.6., punt c.2., tweede streepje, van hetzelfde besluit, worden in de Nederlandse tekst de woorden "moet op 4 m gebracht worden" vervangen door de woorden "wordt op 4 m gebracht".
```

### brugel-decision-414-2026-gas-technical-regulation p-e9e0970653cde46c743cf2df (context by lk-f26b4dcb-9598-47bb-a8b0-241cb20da15a)

```text
Art. 3.32. Les demandes de suppression d’une colonne montante ne font pas l’objet d’une
demande de raccordement.
Section 2. 2. Demande de raccordement standard
Sous-section 2.2.1. Généralités
```

### brugel-decision-414-2026-gas-technical-regulation p-4c387036270a832dc66ed5ca (cited by lk-f26b4dcb-9598-47bb-a8b0-241cb20da15a)

```text
Art. 3.33. Sauf l’ouverture de dossier facturée conformément aux tarifs applicables, une
demande de raccordement standard ne nécessite aucune étude préalable.
```

### brugel-decision-414-2026-gas-technical-regulation p-518e5ca9994185872629f5c5 (context by lk-f26b4dcb-9598-47bb-a8b0-241cb20da15a)

```text
Art. 3.34. Le gestionnaire du réseau de distribution vérifie le caractère complet de la demande
de raccordement. Dans les cinq jours à dater de la réception de la demande, le gestionnaire du réseau
de distribution :
1° informe le demandeur que la demande est complète ;
2° informe le demandeur que la demande est incomplète et lui indique les éléments ou pièces
manquant.
53
```

### brugel-decision-414-2026-gas-technical-regulation p-c8e7beedc5b6b1d737335f7a (context by lk-f26b4dcb-9598-47bb-a8b0-241cb20da15a)

```text
Art. 3.37. Le gestionnaire du réseau de distribution n'entame les travaux de raccordement
qu'après avoir reçu paiement intégral du montant indiqué dans l'offre.
```

### brugel-decision-414-2026-gas-technical-regulation p-1a07f05d9db303ca787e9af8 (cited by lk-f26b4dcb-9598-47bb-a8b0-241cb20da15a)

```text
Art. 3.38. Le raccordement standard est réalisé dans un délai de vingt jours commençant à
courir, sauf convention contraire, à partir du paiement de l’offre, celui-ci ne pouvant intervenir avant
l’obtention des différents permis et autorisations requis et pour autant que l’utilisateur du réseau ait
réalisé les travaux à sa charge.
Par dérogation à l’Art. 3.377, lorsque la réglementation applicable au demandeur ne lui permet pas,
en raison de sa qualité, de s'acquitter anticipativement du paiement intégral des travaux, le délai
d'exécution d'un raccordement standard ne peut excéder vingt jours à compter de la réception de la
commande, engageant le demandeur à payer, dès réalisation des travaux, le montant indiqué dans
l'offre visée à l'Art. 3.355.
Dans l'hypothèse visée à l'alinéa 2, le gestionnaire du réseau de distribution se réserve toutefois le
droit d'exiger le paiement d'avances dans la mesure autorisée par la réglementation.
```

### brugel-decision-414-2026-gas-technical-regulation p-a2dddfbedbc8ca7e21febc71 (context by lk-f26b4dcb-9598-47bb-a8b0-241cb20da15a)

```text
81°) Utilisateur du réseau de transport : toute personne physique ou morale ayant conclu un
contrat de transport avec le gestionnaire du réseau de transport. Un utilisateur du réseau de
transport peut également être appelé « shipper ».
```

### brugel-decision-414-2026-gas-technical-regulation p-a11182030f716c5d317f30bd (cited by lk-f26b4dcb-9598-47bb-a8b0-241cb20da15a)

```text
Art. 1.3. §1er. Sauf disposition contraire, les délais exprimés en jours, indiqués dans le présent
règlement technique, se comptent de six heures à six heures. Ils commencent à courir le jour ouvrable
qui suit le jour de la réception de la notification officielle. En l'absence de notification officielle, les
délais commencent à courir le jour ouvrable qui suit le jour de la prise de connaissance de l'événement
en cause.
Sauf indication contraire, les délais sont exprimés en jours ouvrables.
Le jour de l'échéance est compris dans le délai. Toutefois lorsque ce jour est un samedi, un dimanche
ou un jour férié légal, le jour de l'échéance est reporté au prochain jour ouvrable.
```

### brugel-decision-414-2026-gas-technical-regulation p-e69e3ab0de399bd414c0b298 (context by lk-f26b4dcb-9598-47bb-a8b0-241cb20da15a)

```text
§2. Les délais de réponse établis dans les processus de marché commencent à la date indiquée dans le
message d’acceptation du gestionnaire du réseau de distribution. Le délai de réponse pour un message
d’acceptation s’élève à 48 heures.
```

### brugel-decision-414-2026-gas-technical-regulation p-78b50792867ade3c948bcbef (context by lk-f26b4dcb-9598-47bb-a8b0-241cb20da15a)

```text
Art. 3.86. Pour autant que cela soit justifié par les caractéristiques du raccordement, le
gestionnaire du réseau de distribution peut déroger aux dispositions du présent règlement technique.
En aucun cas de telles dérogations ne peuvent porter préjudice aux règles de sécurité applicables.
Chapitre 6. Disposition transitoire
```

### brugel-decision-414-2026-gas-technical-regulation p-9fc6e03cc571559cb736e248 (cited by lk-f26b4dcb-9598-47bb-a8b0-241cb20da15a)

```text
Art. 3.87. Les conventions relatives à un raccordement, conclues avant l'entrée en vigueur du
présent règlement technique, restent d'application dans la mesure où elles ne sont pas contraires au
règlement technique et tant qu'un contrat de raccordement ne s'y est pas substitué.
66
Titre IV : Code d’accès
Chapitre 1. Principes généraux
```

### brugel-decision-414-2026-gas-technical-regulation p-392ec214ce068a4e48249440 (context by lk-f26b4dcb-9598-47bb-a8b0-241cb20da15a)

```text
Art. 4.1. Le Code d’accès (Titre IV) contient les dispositions relatives à l’accès au réseau de
distribution à des fins de prélèvement et d’injection.
```

### brugel-decision-414-2026-gas-technical-regulation p-8ebaeb67a80b903465393304 (context by lk-f26b4dcb-9598-47bb-a8b0-241cb20da15a)

```text
Section 1.3. Mise à disposition d’infrastructure pour les installations de raccordement
```

