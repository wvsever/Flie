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
  "seconds": 13.2,
  "detail": "run by the remote factory executor at 7c7a8abfd5e544383a810a129eddbada3b422a9d"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.7,
  "detail": "run by the remote factory executor at 7c7a8abfd5e544383a810a129eddbada3b422a9d"
 }
]
```

## lk-4ffc43d8-9545-4bbb-899e-02e1027b2342

- inputSha256: `7fc3a62c718ef93eda28067f124e6a2391061ec669bf8206f0b100be96b93899`
- dependencyDigests: `{}`
- passages: ores-gas-connection-regulation-2014/p-a32d53d3926363ec8b9cebb5 (context), ores-gas-connection-regulation-2014/p-cdeeb8fae935f7906e796052 (cited), ores-gas-connection-regulation-2014/p-2659f5d527a56564ad27c875 (cited), ores-gas-connection-regulation-2014/p-98082d1ca5e5346e73a17eb1 (context), walloon-gas-distribution-technical-regulation-2007/p-f983fcf71024e6b5c5808a67 (context), walloon-gas-distribution-technical-regulation-2007/p-aba027f90bf1fa4111eebc13 (cited), walloon-gas-distribution-technical-regulation-2007/p-5f097187cb8879c0e15ce814 (cited), walloon-gas-distribution-technical-regulation-2007/p-74f05af0f3e377ebee5f36d2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4ffc43d8-9545-4bbb-899e-02e1027b2342","kind":"obligation","title":"Precautions and removal request before demolition of a building with a Walloon gas connection (ORES connections below 250 m³(n)/h): under the ORES gas connection regulation (2014), section IV.f (operator conditions approved by CWaPE, not law), the network user (URD) or, where applicable, the building owner must take all necessary and useful precautions to avoid any damage to the connection and, where applicable, in particular for the demolition of the building, ask the distribution system operator (GRD) beforehand to remove the connection, at the building owner's cost; under the binding R.T. Gaz (Government decree of 12 July 2007) art. 106 a connection may be removed on the owner's written request provided no URD still uses it, and the removal and restoration costs are borne by the owner","jurisdiction":"BE-WAL","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-cdeeb8fae935f7906e796052","quote":"L’URD ou le cas échéant le propriétaire de l’immeuble concerné a l’obligation de prendre toutes les\nprécautions nécessaires et utiles pour éviter tout dommage au raccordement. Le cas échéant, en\nparticulier en vue de la démolition de l’immeuble, il demandera préalablement au GRD l’enlèvement"},{"id":"e2","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-2659f5d527a56564ad27c875","quote":"du raccordement, aux frais du propriétaire de l’immeuble."},{"id":"e3","sourceId":"walloon-gas-distribution-technical-regulation-2007","passageId":"p-aba027f90bf1fa4111eebc13","quote":"Tout ouvrage de raccordement peut être enlevé sur demande écrite du propriétaire du bien concerné à condition qu'aucun URD n'en fasse encore usage."},{"id":"e4","sourceId":"walloon-gas-distribution-technical-regulation-2007","passageId":"p-5f097187cb8879c0e15ce814","quote":"Les frais de l'enlèvement d'un ouvrage de raccordement, de même que les frais pour la remise en pristin état des locaux, voies privées et terrains, sont à charge du propriétaire du bien concerné."}],"actor":{"text":"The URD or, where applicable, the building owner (including a client preparing the demolition of the building).","evidenceIds":["e1"]},"action":{"text":"Takes all necessary and useful precautions to avoid any damage to the connection and, where applicable, in particular for the demolition of the building, asks the GRD beforehand to remove the connection.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Binding rule (R.T. Gaz art. 106, § 1): removal is made on the written request of the owner of the property, provided no URD still uses the connection.","evidenceIds":["e3"]}],"timing":[{"text":"The removal request is made before the demolition (préalablement).","evidenceIds":["e1"]}],"quantities":[{"text":"The removal is at the building owner's cost (ORES IV.f); R.T. Gaz art. 106, § 2 charges the removal and restoration costs to the owner of the property.","evidenceIds":["e2","e4"]}],"limitations":["Source: ORES 'Règlement de raccordement au réseau de distribution gaz' for connection capacity below 250 m³(n)/h, as approved by the CWaPE management committee on 24 April 2014 (erratum 16 May 2014), archived PDF SHA-256 6dceb5d8…; Poppler text extraction. These are distribution-system-operator connection conditions approved by the Walloon regulator, not legislation; they are subordinate to the Walloon gas technical regulation (R.T. Gaz, AGW of 12 July 2007), which prevails in case of conflict.","In-force status not verified: the regulation says it may be adapted at any time with CWaPE approval and that a new version published on the ORES website replaces it; whether ORES still applies this 2014 text on 9 December 2026, and whether the 2007 R.T. Gaz has since been replaced, was not checked.","Binding text: the Walloon Government decree of 12 July 2007 on the technical regulation for gas distribution networks (R.T. Gaz), archived as walloon-gas-distribution-technical-regulation-2007 (Wallex web text, French); whether it includes every later amendment was not verified. The ORES regulation is subordinate to it; where the two differ, the R.T. Gaz text leads and the ORES wording is stated only as an operator condition.","'URD' (utilisateur du réseau de distribution) is the network user whose internal installation is connected, normally the building owner or occupant; a construction company is the URD only for its own premises and otherwise acts for the URD or owner, so the duties fall on the client unless the contract transfers them.","Related records: removal on request, its procedure and its costs are in lk-fb37e62b-41c6-4357-9562-c5294e17f131; the corresponding condition for connections of 250 m³(n)/h or more is in lk-074fe988-cd5c-4047-b336-5cd8e2d577ad. Lead times for removal are not stated in the quoted texts.","For Flie: a demolition work order could carry a checklist item 'gas connection removal requested from GRD', with dates and references entered by the company; Flie must not mark the connection as removed or safe.","LR5 improvement 2026-12-24: split from the compound record lk-e8a45c5b-e92e-4329-9570-c2836e548b95, which two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-30a8f1840a47677b433ab040) found joined duties with different actors and triggers and relied only on the operator regulation although the binding R.T. Gaz regulates the same matter; this record states the precaution duty and the removal request before demolition (ORES IV.f; R.T. Gaz art. 106). Other successors: lk-ca24060f-521f-4f10-bdb7-4c192fedf94d, lk-e91caf59-3e3b-4341-8828-ca27d28e84f3, lk-a3e12789-1b99-4cda-bb7e-1d2d9b893d7c. Quotations re-checked against the archived texts.","Research proposition only (PROPOSED, review null): not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-e8a45c5b-e92e-4329-9570-c2836e548b95","evidenceIds":["e1","e2"],"note":"Atomic successor: precautions and removal request before demolition (ORES IV.f; R.T. Gaz art. 106)."}]}
```

## lk-75d178c5-2899-409e-91f3-bbc8498bd678

- inputSha256: `bc867370d0964c5c8b331aa7bf47551d1f198f05ea5001151421f2ec15d65ee5`
- dependencyDigests: `{}`
- passages: ores-gas-connection-regulation-2014/p-a32d53d3926363ec8b9cebb5 (context), ores-gas-connection-regulation-2014/p-cdeeb8fae935f7906e796052 (cited), ores-gas-connection-regulation-2014/p-2659f5d527a56564ad27c875 (context), ores-gas-connection-regulation-2014/p-13cc891a98fd29f5359b73ee (cited), ores-gas-connection-regulation-2014/p-388df628274d6eee5a393b92 (cited), ores-gas-connection-regulation-2014/p-949e43d6201a99e054e98adb (context), ores-gas-connection-regulation-2014/p-ff3a578d47db1e14c5b70071 (context), walloon-gas-distribution-technical-regulation-2007/p-650e816b6a5aaa33b02ff89f (context), walloon-gas-distribution-technical-regulation-2007/p-c07cdba1fc5b7e034cf8d58d (cited), walloon-gas-distribution-technical-regulation-2007/p-4d9d4addaf3f4218f7018b58 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-75d178c5-2899-409e-91f3-bbc8498bd678","kind":"prohibition","title":"Network user's or owner's duties towards a Walloon gas connection (ORES connections below 250 m³(n)/h): under the ORES gas connection regulation (2014), sections IV.b and IV.f (operator conditions approved by CWaPE, not law), the network user (URD) or, where applicable, the building owner must not move or change the position of the distribution system operator's (GRD) equipment, whether the connection or the metering device, and, for the connection works and any cables and pipes on its land and their route, the URD or land owner must keep the installations concerned usable and must not do or allow any act likely to damage the connection works or make access to them technically or economically substantially more difficult; the binding R.T. Gaz (Government decree of 12 July 2007) art. 4, § 1 reserves moving and removing the network, including the connection works, to the GRD","jurisdiction":"BE-WAL","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-cdeeb8fae935f7906e796052","quote":"En particulier, l’’URD ou le cas échéant le propriétaire de l’immeuble concerné s’interdit tout\ndéplacement/modification de position des équipements du GRD, qu’il s’agisse du raccordement ou du\ndispositif de comptage."},{"id":"e2","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-388df628274d6eee5a393b92","quote":"En ce qui concerne l’ouvrage de raccordement et des câbles et conduites éventuels sis sur son\nterrain et leur tracé, l’URD ou le propriétaire du fonds est tenu d’assurer le maintien utile des\ninstallations concernées et veille à ne pas poser ou ne pas autoriser d’acte susceptible\nd’endommager l’ouvrage de raccordement ou / d’en rendre l’accès techniquement ou\néconomiquement sensiblement plus difficile."},{"id":"e3","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-13cc891a98fd29f5359b73ee","quote":"L’URD ne peut, en aucune façon, modifier la position du dispositif de comptage de sa propre initiative."},{"id":"e4","sourceId":"walloon-gas-distribution-technical-regulation-2007","passageId":"p-c07cdba1fc5b7e034cf8d58d","quote":"Il est le seul habilité, éventuellement par voie de sous-traitance mais sous son entière responsabilité, à installer, étendre, modifier, renforcer, mettre hors service, enlever, déplacer, réparer, entretenir et exploiter son réseau de distribution et notamment les ouvrages de raccordement qu'il comprend."}],"actor":{"text":"The URD or, where applicable, the building owner (IV.f); for the installations on its land, the URD or the land owner (IV.b).","evidenceIds":["e1","e2"]},"action":{"text":"Must not move or change the position of the GRD's equipment, whether the connection or the metering device; for the connection works and any cables and pipes on its land and their route, keeps the installations concerned usable and does not do or allow any act likely to damage the connection works or make access to them technically or economically substantially more difficult.","evidenceIds":["e1","e2"]},"conditions":[{"text":"ORES IV.b also provides that the URD may in no way change the position of the metering device on its own initiative.","evidenceIds":["e3"]},{"text":"Binding rule (R.T. Gaz art. 4, § 1): the GRD alone, possibly through subcontracting under its full responsibility, may install, modify, remove, move, repair, maintain and operate its distribution network, including the connection works.","evidenceIds":["e4"]}],"limitations":["Source: ORES 'Règlement de raccordement au réseau de distribution gaz' for connection capacity below 250 m³(n)/h, as approved by the CWaPE management committee on 24 April 2014 (erratum 16 May 2014), archived PDF SHA-256 6dceb5d8…; Poppler text extraction. These are distribution-system-operator connection conditions approved by the Walloon regulator, not legislation; they are subordinate to the Walloon gas technical regulation (R.T. Gaz, AGW of 12 July 2007), which prevails in case of conflict.","In-force status not verified: the regulation says it may be adapted at any time with CWaPE approval and that a new version published on the ORES website replaces it; whether ORES still applies this 2014 text on 9 December 2026, and whether the 2007 R.T. Gaz has since been replaced, was not checked.","Binding text: the Walloon Government decree of 12 July 2007 on the technical regulation for gas distribution networks (R.T. Gaz), archived as walloon-gas-distribution-technical-regulation-2007 (Wallex web text, French); whether it includes every later amendment was not verified. The ORES regulation is subordinate to it; where the two differ, the R.T. Gaz text leads and the ORES wording is stated only as an operator condition.","'URD' (utilisateur du réseau de distribution) is the network user whose internal installation is connected, normally the building owner or occupant; a construction company is the URD only for its own premises and otherwise acts for the URD or owner, so the duties fall on the client unless the contract transfers them.","For Flie: a renovation or excavation work order on private land with a gas connection could carry a note that the connection and meter may not be moved and access must stay free; Flie must not mark the connection as safe.","Related records: the corresponding conditions for connections of 250 m³(n)/h or more are in lk-0d80b8b8-f612-4be4-8ea0-418d8d6aa241 (no moving of GRD equipment) and lk-2edc1442-057c-4a3e-9eeb-53c21fac4781 (keeping the installations usable). The duty to take precautions and to ask for removal before demolition (ORES IV.f) is in lk-4ffc43d8-9545-4bbb-899e-02e1027b2342.","LR5 improvement 2026-12-24: split from the compound record lk-df80d045-18eb-4208-b816-cbbd10fe8a13, which two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-30a8f1840a47677b433ab040) found joined duties with different actors and triggers and relied only on the operator regulation although the binding R.T. Gaz regulates the same matter; this record states the URD's or owner's prohibition on moving the GRD's equipment and its duty to keep the connection usable and accessible (ORES IV.b and IV.f). Other successors: lk-fe9afb9e-e9f8-4ff8-bbe8-10d68b9bed4a, lk-79756110-dc6d-4aab-846e-63a91da8e25e. Quotations re-checked against the archived texts.","Research proposition only (PROPOSED, review null): not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-df80d045-18eb-4208-b816-cbbd10fe8a13","evidenceIds":["e1","e2"],"note":"Atomic successor: URD/owner prohibition on moving GRD equipment and duty to keep the connection usable (ORES IV.b, IV.f)."}]}
```

## lk-79756110-dc6d-4aab-846e-63a91da8e25e

- inputSha256: `42eb2f0be1fe12142a916363540c7d52f82f1f59b4ce903107ac6e0e97446084`
- dependencyDigests: `{}`
- passages: ores-gas-connection-regulation-2014/p-388df628274d6eee5a393b92 (context), ores-gas-connection-regulation-2014/p-949e43d6201a99e054e98adb (cited), ores-gas-connection-regulation-2014/p-a32d53d3926363ec8b9cebb5 (cited), ores-gas-connection-regulation-2014/p-cdeeb8fae935f7906e796052 (context), walloon-gas-distribution-technical-regulation-2007/p-f241f212ee9582b37e1add1f (context), walloon-gas-distribution-technical-regulation-2007/p-37703ac9ca0e77655c627255 (cited), walloon-gas-distribution-technical-regulation-2007/p-8b9cb10c362bbe7458cebd37 (cited), walloon-gas-distribution-technical-regulation-2007/p-9974e3e7ecefdd9e15fe4f86 (cited), walloon-gas-distribution-technical-regulation-2007/p-fe3b92f504ac68991c54cb1c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-79756110-dc6d-4aab-846e-63a91da8e25e","kind":"prohibition","title":"Manoeuvres on a Walloon gas connection (ORES connections below 250 m³(n)/h): under the binding R.T. Gaz (Government decree of 12 July 2007) art. 55, only the distribution system operator (GRD) may carry out interventions and manoeuvres on the connection works (§ 1), the costs of interventions and manoeuvres at the network user's (URD) request may be charged to it, subject to public-service-obligation rules (§ 2), and the URD or its delegate may, with all safety precautions, operate the tap directly upstream of its access point unless sealed or contra-indicated by the GRD, the connection contract being able to derogate (§ 3); the ORES gas connection regulation (2014), section IV.d (operator conditions approved by CWaPE, not law), also reserves connection manoeuvres, operation of the connection equipment and any outside valves to the GRD, lets the URD operate the valve in the metering device downstream of the meter, and charges to the URD the manoeuvres at its request or after an incident originating in its installations","jurisdiction":"BE-WAL","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-949e43d6201a99e054e98adb","quote":"Seul le GRD est autorisé à effectuer des interventions et/ou manœuvres sur l’ouvrage de\nraccordement."},{"id":"e2","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-949e43d6201a99e054e98adb","quote":"Les manœuvres de connexion au réseau et d’exploitation des appareils constitutifs du raccordement\nrelèvent de la compétence exclusive du GRD. Les vannes extérieures éventuelles ne peuvent être\nmanœuvrées que par le GRD."},{"id":"e3","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-a32d53d3926363ec8b9cebb5","quote":"L’URD ou la personne déléguée à cette fin par lui, peut en respectant toutes les mesures de\nprécaution requises relatives à la sécurité, actionner la vanne, située dans le dispositif de comptage\nen aval du compteur à l’exception cependant du cas où des scellés ont été posés ou en cas de\ncontre-indication émanant du GRD."},{"id":"e4","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-949e43d6201a99e054e98adb","quote":"Par contre les manœuvres réalisées par le GRD à la demande de l’URD ou à la suite d’un incident\ndont l’origine se trouve dans les installations de celui-ci sont à charge de ce dernier."},{"id":"e5","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-949e43d6201a99e054e98adb","quote":"Le coût des interventions d’exploitation normales réalisées sur le réseau à l'initiative du GRD n'est\npas facturé directement à l’URD mais fait partie du tarif d’utilisation du réseau."},{"id":"e6","sourceId":"walloon-gas-distribution-technical-regulation-2007","passageId":"p-37703ac9ca0e77655c627255","quote":"Seul le GRD est autorisé à effectuer des interventions et/ou manoeuvres sur l'ouvrage de raccordement."},{"id":"e7","sourceId":"walloon-gas-distribution-technical-regulation-2007","passageId":"p-8b9cb10c362bbe7458cebd37","quote":"Sous réserve de dispositions légales ou réglementaires relatives aux obligations de service public, si les interventions et/ou les manoeuvres (notamment de mise en ou hors service) s'effectuent à la demande de l'URD, les frais de ces interventions et manoeuvres peuvent être portées à charge de l'URD."},{"id":"e8","sourceId":"walloon-gas-distribution-technical-regulation-2007","passageId":"p-9974e3e7ecefdd9e15fe4f86","quote":"Par dérogation au §1er, l'URD ou la personne déléguée à cette fin par lui, peut toutefois, en respectant toutes les mesures de précaution requises relatives à la sécurité, actionner le robinet situé directement en amont de son point d'accès, à l'exception cependant du cas où des scellés ont été posés ou d'une autre contre-indication émanant du GRD."},{"id":"e9","sourceId":"walloon-gas-distribution-technical-regulation-2007","passageId":"p-9974e3e7ecefdd9e15fe4f86","quote":"Le contrat de raccordement établi sur base du présent R.T.GAZ peut comporter des dispositions particulières dérogeant au présent article."}],"actor":{"text":"Anyone other than the GRD, in particular the URD, the building owner and contractors working for them.","evidenceIds":["e1","e6"]},"action":{"text":"May not carry out interventions or manoeuvres on the connection works, connection manoeuvres or operation of the connection equipment, nor operate any outside valves.","evidenceIds":["e1","e2","e6"]},"exceptions":[{"text":"R.T. Gaz art. 55, § 3: by derogation, the URD or a person it delegates may, observing all required safety precautions, operate the tap directly upstream of its access point, except where seals are fitted or the GRD has given another contra-indication; the connection contract may contain special provisions derogating from art. 55.","evidenceIds":["e8","e9"]},{"text":"ORES IV.d (operator condition): the URD or a person it delegates may, observing all safety precautions, operate the valve in the metering device downstream of the meter, except where seals are fitted or the GRD has given a contrary instruction.","evidenceIds":["e3"]}],"quantities":[{"text":"R.T. Gaz art. 55, § 2: subject to public-service-obligation rules, the costs of interventions and manoeuvres (in particular putting into or out of service) carried out at the URD's request may be charged to the URD.","evidenceIds":["e7"]},{"text":"ORES IV.d (operator condition): normal operating interventions on the network at the GRD's initiative are not invoiced directly to the URD but form part of the network-use tariff; manoeuvres by the GRD at the URD's request or after an incident originating in the URD's installations are charged to the URD.","evidenceIds":["e5","e4"]}],"limitations":["Source: ORES 'Règlement de raccordement au réseau de distribution gaz' for connection capacity below 250 m³(n)/h, as approved by the CWaPE management committee on 24 April 2014 (erratum 16 May 2014), archived PDF SHA-256 6dceb5d8…; Poppler text extraction. These are distribution-system-operator connection conditions approved by the Walloon regulator, not legislation; they are subordinate to the Walloon gas technical regulation (R.T. Gaz, AGW of 12 July 2007), which prevails in case of conflict.","In-force status not verified: the regulation says it may be adapted at any time with CWaPE approval and that a new version published on the ORES website replaces it; whether ORES still applies this 2014 text on 9 December 2026, and whether the 2007 R.T. Gaz has since been replaced, was not checked.","Binding text: the Walloon Government decree of 12 July 2007 on the technical regulation for gas distribution networks (R.T. Gaz), archived as walloon-gas-distribution-technical-regulation-2007 (Wallex web text, French); whether it includes every later amendment was not verified. The ORES regulation is subordinate to it; where the two differ, the R.T. Gaz text leads and the ORES wording is stated only as an operator condition.","'URD' (utilisateur du réseau de distribution) is the network user whose internal installation is connected, normally the building owner or occupant; a construction company is the URD only for its own premises and otherwise acts for the URD or owner, so the duties fall on the client unless the contract transfers them.","The ORES text says manoeuvres at the URD's request 'sont à charge' of the URD, whereas R.T. Gaz art. 55, § 2 says such costs 'peuvent être portées à charge de l'URD' (may be charged) and covers only interventions at the URD's request; the charging after an incident originating in the URD's installations comes from the operator text alone. The ORES valve ('la vanne, située dans le dispositif de comptage en aval du compteur') and the R.T. Gaz tap ('le robinet situé directement en amont de son point d'accès') are described differently; ORES section VIII.a/VIII.b (separate proposition) also allows the URD to operate the valve directly upstream of its access point and to rearm the pressure regulator; the descriptions were not reconciled.","Related records: R.T. Gaz art. 55, §§ 1 and 3 with the connection regulation for 250 m³(n)/h or more is in lk-9e83eb20-f9b3-4f85-9beb-99658593e0e0 and art. 55, § 2 (cost of manoeuvres) in lk-4e8201fb-5dcd-42b9-b2cd-bb3a4f49e8d0; this record adds the ORES conditions for connections below 250 m³(n)/h.","LR5 improvement 2026-12-24: split from the compound record lk-df80d045-18eb-4208-b816-cbbd10fe8a13, which two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-30a8f1840a47677b433ab040) found joined duties with different actors and triggers and relied only on the operator regulation although the binding R.T. Gaz regulates the same matter; this record states the GRD-only manoeuvres with the URD valve exception and the manoeuvre cost rule (R.T. Gaz art. 55; ORES IV.d). Other successors: lk-fe9afb9e-e9f8-4ff8-bbe8-10d68b9bed4a, lk-75d178c5-2899-409e-91f3-bbc8498bd678. Quotations re-checked against the archived texts.","Research proposition only (PROPOSED, review null): not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-df80d045-18eb-4208-b816-cbbd10fe8a13","evidenceIds":["e1","e6"],"note":"Atomic successor: GRD-only interventions and manoeuvres, the URD valve exception and manoeuvre costs (R.T. Gaz art. 55; ORES IV.d)."}]}
```

## lk-a3e12789-1b99-4cda-bb7e-1d2d9b893d7c

- inputSha256: `427fb43f40f5e9ab031e5d8d70fbb517ab596ae68a7c381dd5dd114f503b4e11`
- dependencyDigests: `{}`
- passages: ores-gas-connection-regulation-2014/p-cdeeb8fae935f7906e796052 (context), ores-gas-connection-regulation-2014/p-2659f5d527a56564ad27c875 (cited), ores-gas-connection-regulation-2014/p-98082d1ca5e5346e73a17eb1 (context), walloon-gas-distribution-technical-regulation-2007/p-784d064b74afe765d0ea30d4 (context), walloon-gas-distribution-technical-regulation-2007/p-8a0b2a266237c875147a6bda (cited), walloon-gas-distribution-technical-regulation-2007/p-fd01eb1b05553e1f3ac72fe9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a3e12789-1b99-4cda-bb7e-1d2d9b893d7c","kind":"obligation","title":"Reporting damage to a Walloon gas connection (ORES connections below 250 m³(n)/h): under the binding R.T. Gaz (Government decree of 12 July 2007) art. 56, § 2, insofar as it can reasonably notice them, the network user (URD) must inform the distribution system operator (GRD) immediately of any damage, infringement or non-conformity with legal or regulatory requirements; the ORES gas connection regulation (2014), section IV.f (operator conditions approved by CWaPE, not law), extends the duty to the building owner where applicable and provides that without such notice, or with notice too late to remedy the damage effectively, the GRD's liability cannot be engaged, without prejudice to the actions and findings the GRD is legally bound to","jurisdiction":"BE-WAL","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-2659f5d527a56564ad27c875","quote":"Il incombe à l’URD ou le cas échéant au propriétaire de l'immeuble concerné d'informer\nimmédiatement le GRD de toute avarie, dommage, altération ou inadaptation aux prescriptions\nlégales qu'il est raisonnablement en mesure de constater."},{"id":"e2","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-2659f5d527a56564ad27c875","quote":"A défaut d’une telle notification par l’URD\nou le cas échéant le propriétaire de l'immeuble concerné, ou en cas de notification tardive pour\nremédier efficacement à toute avarie, dommage, altération ou inadaptation constatée, la\nresponsabilité du GRD ne peut être engagée sans préjudice des actions et constatations auxquelles\nle GRD est légalement tenu."},{"id":"e3","sourceId":"walloon-gas-distribution-technical-regulation-2007","passageId":"p-8a0b2a266237c875147a6bda","quote":"Dans la mesure où il peut raisonnablement les constater, l'URD est tenu d'informer immédiatement le GRD de tout dommage, infraction ou non-conformité aux prescriptions légales ou réglementaires."}],"actor":{"text":"The URD (R.T. Gaz art. 56, § 2) or, where applicable, the building owner (ORES IV.f).","evidenceIds":["e3","e1"]},"action":{"text":"Informs the GRD immediately of any damage, infringement, alteration or non-conformity with legal or regulatory requirements that it can reasonably notice.","evidenceIds":["e3","e1"]},"conditions":[{"text":"The duty covers what the URD or owner can reasonably notice.","evidenceIds":["e3","e1"]},{"text":"ORES IV.f (operator condition): without such notice, or with notice too late to remedy the damage effectively, the GRD's liability cannot be engaged, without prejudice to the actions and findings the GRD is legally bound to.","evidenceIds":["e2"]}],"timing":[{"text":"Immediately (immédiatement).","evidenceIds":["e3","e1"]}],"limitations":["Source: ORES 'Règlement de raccordement au réseau de distribution gaz' for connection capacity below 250 m³(n)/h, as approved by the CWaPE management committee on 24 April 2014 (erratum 16 May 2014), archived PDF SHA-256 6dceb5d8…; Poppler text extraction. These are distribution-system-operator connection conditions approved by the Walloon regulator, not legislation; they are subordinate to the Walloon gas technical regulation (R.T. Gaz, AGW of 12 July 2007), which prevails in case of conflict.","In-force status not verified: the regulation says it may be adapted at any time with CWaPE approval and that a new version published on the ORES website replaces it; whether ORES still applies this 2014 text on 9 December 2026, and whether the 2007 R.T. Gaz has since been replaced, was not checked.","Binding text: the Walloon Government decree of 12 July 2007 on the technical regulation for gas distribution networks (R.T. Gaz), archived as walloon-gas-distribution-technical-regulation-2007 (Wallex web text, French); whether it includes every later amendment was not verified. The ORES regulation is subordinate to it; where the two differ, the R.T. Gaz text leads and the ORES wording is stated only as an operator condition.","'URD' (utilisateur du réseau de distribution) is the network user whose internal installation is connected, normally the building owner or occupant; a construction company is the URD only for its own premises and otherwise acts for the URD or owner, so the duties fall on the client unless the contract transfers them.","Related records: R.T. Gaz art. 56, § 2 with the connection regulation for 250 m³(n)/h or more is in lk-b8011bb2-8a74-4e5f-95c0-d359161a6057; this record adds the ORES conditions for connections below 250 m³(n)/h. Context not stated as a rule here: under ORES IV.f, after a loss affecting the building the URD or owner reports damage to the connection to its insurer (passage p-98082d1ca5e5346e73a17eb1).","LR5 improvement 2026-12-24: split from the compound record lk-e8a45c5b-e92e-4329-9570-c2836e548b95, which two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-30a8f1840a47677b433ab040) found joined duties with different actors and triggers and relied only on the operator regulation although the binding R.T. Gaz regulates the same matter; this record states the immediate damage report to the GRD and the liability consequence of late notice (R.T. Gaz art. 56, § 2; ORES IV.f). Other successors: lk-ca24060f-521f-4f10-bdb7-4c192fedf94d, lk-e91caf59-3e3b-4341-8828-ca27d28e84f3, lk-4ffc43d8-9545-4bbb-899e-02e1027b2342. Quotations re-checked against the archived texts.","Research proposition only (PROPOSED, review null): not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-e8a45c5b-e92e-4329-9570-c2836e548b95","evidenceIds":["e1","e3"],"note":"Atomic successor: immediate damage reporting to the GRD (R.T. Gaz art. 56, § 2; ORES IV.f)."}]}
```

## lk-ca24060f-521f-4f10-bdb7-4c192fedf94d

- inputSha256: `797dfe4966d9ea341561c3a2d21fdb2017d2f4addcf2a9d42d753f95911cb83d`
- dependencyDigests: `{}`
- passages: ores-gas-connection-regulation-2014/p-949e43d6201a99e054e98adb (context), ores-gas-connection-regulation-2014/p-a32d53d3926363ec8b9cebb5 (cited), ores-gas-connection-regulation-2014/p-cdeeb8fae935f7906e796052 (cited), ores-gas-connection-regulation-2014/p-2659f5d527a56564ad27c875 (cited), ores-gas-connection-regulation-2014/p-98082d1ca5e5346e73a17eb1 (context), walloon-gas-distribution-technical-regulation-2007/p-f1da1dd0c5501ee4e9c5e314 (context), walloon-gas-distribution-technical-regulation-2007/p-4862f4c9f106164e806e8253 (cited), walloon-gas-distribution-technical-regulation-2007/p-c7b48c9b59ea4edd87bccd7a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ca24060f-521f-4f10-bdb7-4c192fedf94d","kind":"obligation","title":"Prior consultation of the distribution system operator (GRD) before works near a Walloon gas connection (ORES connections below 250 m³(n)/h): the binding R.T. Gaz (Government decree of 12 July 2007) art. 57, § 1 requires the network user (URD) or building owner to consult the GRD beforehand where parts of the distribution network risk being damaged or affected by works carried out near the connection by the URD or owner; the ORES gas connection regulation (2014), sections IV.e and IV.f (operator conditions approved by CWaPE, not law, without prejudice to legal and regulatory provisions), repeats the duty and in IV.e extends it to works carried out for their account that risk damaging or affecting the connection or other parts of the network","jurisdiction":"BE-WAL","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-a32d53d3926363ec8b9cebb5","quote":"Sans préjudice des dispositions légales et/ou règlementaires en la matière, lorsque des travaux à\nexécuter à proximité du raccordement par ou pour le compte de l’URD ou du propriétaire de\nl’immeuble, risquent d’endommager ou d’influencer le raccordement ou d’autres parties du réseau de"},{"id":"e2","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-cdeeb8fae935f7906e796052","quote":"distribution l’URD ou le propriétaire de l’immeuble doit se concerter au préalable avec le GRD."},{"id":"e3","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-2659f5d527a56564ad27c875","quote":"Sans préjudice des dispositions légales et/ou réglementaires en la matière, l’URD ou le cas échéant\nle propriétaire de l’immeuble concerné est tenu de se concerter avec le GRD si le réseau de\ndistribution risque d’être endommagé à l’occasion de travaux qu’il envisage à proximité du\nraccordement."},{"id":"e4","sourceId":"walloon-gas-distribution-technical-regulation-2007","passageId":"p-4862f4c9f106164e806e8253","quote":"Lorsque des parties du réseau de distribution risquent d'être endommagées ou influencées par des travaux exécutés à proximité du raccordement par l'URD ou le propriétaire de l'immeuble, l'URD ou le propriétaire de l'immeuble doit se concerter au préalable avec le GRD."}],"actor":{"text":"The URD or building owner, including where a contractor carries out the works for their account (ORES IV.e).","evidenceIds":["e1","e2","e4"]},"action":{"text":"Consults the GRD beforehand on works to be carried out near the connection that risk damaging or affecting the connection or other parts of the distribution network.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Binding rule (R.T. Gaz art. 57, § 1): the duty applies where parts of the distribution network risk being damaged or affected by works carried out near the connection by the URD or the building owner.","evidenceIds":["e4"]},{"text":"ORES IV.e (operator condition): the duty covers works to be carried out near the connection by or for the account of the URD or owner that risk damaging or affecting the connection or other parts of the network; IV.f repeats it for works it plans near the connection where the network risks being damaged. Both apply without prejudice to the legal and regulatory provisions on the matter.","evidenceIds":["e1","e2","e3"]}],"timing":[{"text":"The consultation takes place before the works (au préalable).","evidenceIds":["e2","e4"]}],"limitations":["Source: ORES 'Règlement de raccordement au réseau de distribution gaz' for connection capacity below 250 m³(n)/h, as approved by the CWaPE management committee on 24 April 2014 (erratum 16 May 2014), archived PDF SHA-256 6dceb5d8…; Poppler text extraction. These are distribution-system-operator connection conditions approved by the Walloon regulator, not legislation; they are subordinate to the Walloon gas technical regulation (R.T. Gaz, AGW of 12 July 2007), which prevails in case of conflict.","In-force status not verified: the regulation says it may be adapted at any time with CWaPE approval and that a new version published on the ORES website replaces it; whether ORES still applies this 2014 text on 9 December 2026, and whether the 2007 R.T. Gaz has since been replaced, was not checked.","Binding text: the Walloon Government decree of 12 July 2007 on the technical regulation for gas distribution networks (R.T. Gaz), archived as walloon-gas-distribution-technical-regulation-2007 (Wallex web text, French); whether it includes every later amendment was not verified. The ORES regulation is subordinate to it; where the two differ, the R.T. Gaz text leads and the ORES wording is stated only as an operator condition.","'URD' (utilisateur du réseau de distribution) is the network user whose internal installation is connected, normally the building owner or occupant; a construction company is the URD only for its own premises and otherwise acts for the URD or owner, so the duties fall on the client unless the contract transfers them.","Sector rules for works near underground pipes (Walloon cable-and-pipe plan consultation, federal rules on gas transport near pipelines) were not read; this contractual duty does not replace them.","Related records: R.T. Gaz art. 57, § 1 is stated for every Walloon gas distribution connection in lk-49b550b4-7673-45bd-8e8a-8514c5bdffe8; this record adds the ORES conditions for connections below 250 m³(n)/h. Context not stated as a rule here: under ORES IV.e, before works or tests on its installations the URD communicates its safety prescriptions for persons and property to the GRD staff carrying out or attending them, failing which the GRD applies its own (passage p-a32d53d3926363ec8b9cebb5).","For Flie: an excavation work order near a gas connection could carry a checklist item 'GRD consulted', with dates and references entered by the company.","LR5 improvement 2026-12-24: split from the compound record lk-e8a45c5b-e92e-4329-9570-c2836e548b95, which two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-30a8f1840a47677b433ab040) found joined duties with different actors and triggers and relied only on the operator regulation although the binding R.T. Gaz regulates the same matter; this record states the prior consultation of the GRD before works near the connection (R.T. Gaz art. 57, § 1; ORES IV.e-IV.f). Other successors: lk-e91caf59-3e3b-4341-8828-ca27d28e84f3, lk-4ffc43d8-9545-4bbb-899e-02e1027b2342, lk-a3e12789-1b99-4cda-bb7e-1d2d9b893d7c. Quotations re-checked against the archived texts.","Research proposition only (PROPOSED, review null): not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-e8a45c5b-e92e-4329-9570-c2836e548b95","evidenceIds":["e2","e4"],"note":"Atomic successor: prior consultation of the GRD before works near the connection (R.T. Gaz art. 57, § 1; ORES IV.e-IV.f)."}]}
```

## lk-e91caf59-3e3b-4341-8828-ca27d28e84f3

- inputSha256: `5d347a47eded224408122a47d22a025b64b1180c078e7ecdb4cbffa30d6e6d80`
- dependencyDigests: `{}`
- passages: ores-gas-connection-regulation-2014/p-a32d53d3926363ec8b9cebb5 (context), ores-gas-connection-regulation-2014/p-cdeeb8fae935f7906e796052 (cited), ores-gas-connection-regulation-2014/p-2659f5d527a56564ad27c875 (cited), ores-gas-connection-regulation-2014/p-98082d1ca5e5346e73a17eb1 (context), walloon-gas-distribution-technical-regulation-2007/p-4862f4c9f106164e806e8253 (context), walloon-gas-distribution-technical-regulation-2007/p-c7b48c9b59ea4edd87bccd7a (cited), walloon-gas-distribution-technical-regulation-2007/p-897e1d06ef435e5357b60362 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e91caf59-3e3b-4341-8828-ca27d28e84f3","kind":"obligation","title":"Informing third parties of a Walloon gas connection (ORES connections below 250 m³(n)/h): the binding R.T. Gaz (Government decree of 12 July 2007) art. 57, § 2 requires the network user (URD) or building owner to inform the third parties it charges with works for its account near the service line of the line's existence and to impose on them the obligations that bind it; the ORES gas connection regulation (2014), sections IV.e and IV.f (operator conditions approved by CWaPE, not law), requires the URD or owner to inform third parties of the existence of the connection installations (IV.e: or of the network) on the occasion of works or of a change of real rights in the building, such as a sale","jurisdiction":"BE-WAL","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-cdeeb8fae935f7906e796052","quote":"L’URD (ou le propriétaire de l’immeuble) est tenu d’informer les tiers de l’existence des installations\nde raccordement ou du réseau que ce soit à l’occasion de travaux ou d’une modification des droits\nréels sur l’immeuble comme par exemple une cession immobilière."},{"id":"e2","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-2659f5d527a56564ad27c875","quote":"L’URD ou le cas échéant le propriétaire de l’immeuble est tenu d’informer les tiers de l’existence des\ninstallations de raccordement que ce soit à l’occasion de travaux ou de la modification des droits réels\nsur l’immeuble comme par exemple une cession immobilière."},{"id":"e3","sourceId":"walloon-gas-distribution-technical-regulation-2007","passageId":"p-c7b48c9b59ea4edd87bccd7a","quote":"L'URD ou le propriétaire de l'immeuble a l'obligation d'informer les tiers qu'il charge de l'exécution de travaux pour son compte, dans les environs du branchement, de l'existence de celui-ci, et de leur imposer les obligations qui pèsent sur lui-même."}],"actor":{"text":"The URD or building owner.","evidenceIds":["e1","e3"]},"action":{"text":"Informs the third parties it charges with works near the service line of its existence and imposes on them the obligations that bind it (R.T. Gaz art. 57, § 2); informs third parties of the existence of the connection installations or network on the occasion of works or of a change of real rights in the building (ORES IV.e-IV.f).","evidenceIds":["e3","e1","e2"]},"conditions":[{"text":"Binding rule (R.T. Gaz art. 57, § 2): the duty concerns the third parties the URD or owner charges with works for its account near the service line, and includes imposing its own obligations on them.","evidenceIds":["e3"]},{"text":"ORES IV.e and IV.f (operator conditions): the information duty applies on the occasion of works or of a change of real rights in the building, for example a transfer of the property.","evidenceIds":["e1","e2"]}],"limitations":["Source: ORES 'Règlement de raccordement au réseau de distribution gaz' for connection capacity below 250 m³(n)/h, as approved by the CWaPE management committee on 24 April 2014 (erratum 16 May 2014), archived PDF SHA-256 6dceb5d8…; Poppler text extraction. These are distribution-system-operator connection conditions approved by the Walloon regulator, not legislation; they are subordinate to the Walloon gas technical regulation (R.T. Gaz, AGW of 12 July 2007), which prevails in case of conflict.","In-force status not verified: the regulation says it may be adapted at any time with CWaPE approval and that a new version published on the ORES website replaces it; whether ORES still applies this 2014 text on 9 December 2026, and whether the 2007 R.T. Gaz has since been replaced, was not checked.","Binding text: the Walloon Government decree of 12 July 2007 on the technical regulation for gas distribution networks (R.T. Gaz), archived as walloon-gas-distribution-technical-regulation-2007 (Wallex web text, French); whether it includes every later amendment was not verified. The ORES regulation is subordinate to it; where the two differ, the R.T. Gaz text leads and the ORES wording is stated only as an operator condition.","'URD' (utilisateur du réseau de distribution) is the network user whose internal installation is connected, normally the building owner or occupant; a construction company is the URD only for its own premises and otherwise acts for the URD or owner, so the duties fall on the client unless the contract transfers them.","Related records: R.T. Gaz art. 57, § 2 is stated in lk-11f79795-1e62-4a6d-abf7-10dd1fcc5632; this record adds the ORES conditions for connections below 250 m³(n)/h. R.T. Gaz art. 57 does not mention a change of real rights; that part rests on the operator text only. For a contractor engaged by the URD or owner, the obligations imposed under art. 57, § 2 include the prior consultation of lk-ca24060f-521f-4f10-bdb7-4c192fedf94d.","LR5 improvement 2026-12-24: split from the compound record lk-e8a45c5b-e92e-4329-9570-c2836e548b95, which two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-30a8f1840a47677b433ab040) found joined duties with different actors and triggers and relied only on the operator regulation although the binding R.T. Gaz regulates the same matter; this record states the duty to inform (and, under R.T. Gaz art. 57, § 2, bind) third parties (ORES IV.e-IV.f). Other successors: lk-ca24060f-521f-4f10-bdb7-4c192fedf94d, lk-4ffc43d8-9545-4bbb-899e-02e1027b2342, lk-a3e12789-1b99-4cda-bb7e-1d2d9b893d7c. Quotations re-checked against the archived texts.","Research proposition only (PROPOSED, review null): not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-e8a45c5b-e92e-4329-9570-c2836e548b95","evidenceIds":["e1","e3"],"note":"Atomic successor: informing and binding third parties (R.T. Gaz art. 57, § 2; ORES IV.e-IV.f)."}]}
```

## lk-fe9afb9e-e9f8-4ff8-bbe8-10d68b9bed4a

- inputSha256: `c77425d6b499a01f1a2ee80c293bb0e87342c0bd48c0dac7f89ad30c60caea6d`
- dependencyDigests: `{}`
- passages: ores-gas-connection-regulation-2014/p-58a6bc8b1d19e2083b736af4 (context), ores-gas-connection-regulation-2014/p-c97651b46759f330a4fc97fa (cited), ores-gas-connection-regulation-2014/p-ff3a578d47db1e14c5b70071 (context), ores-gas-connection-regulation-2014/p-13cc891a98fd29f5359b73ee (context), ores-gas-connection-regulation-2014/p-388df628274d6eee5a393b92 (cited), ores-gas-connection-regulation-2014/p-949e43d6201a99e054e98adb (context), walloon-gas-distribution-technical-regulation-2007/p-650e816b6a5aaa33b02ff89f (context), walloon-gas-distribution-technical-regulation-2007/p-c07cdba1fc5b7e034cf8d58d (cited), walloon-gas-distribution-technical-regulation-2007/p-4d9d4addaf3f4218f7018b58 (context), walloon-gas-distribution-technical-regulation-2007/p-4ecf10dd07e1487be84b8c9c (context), walloon-gas-distribution-technical-regulation-2007/p-595e416f9183a80a7919511e (cited), walloon-gas-distribution-technical-regulation-2007/p-f241f212ee9582b37e1add1f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fe9afb9e-e9f8-4ff8-bbe8-10d68b9bed4a","kind":"prohibition","title":"Works on the distribution system operator's (GRD) part of a Walloon gas connection (ORES connections below 250 m³(n)/h): under the binding R.T. Gaz (Government decree of 12 July 2007) art. 4, § 1, the GRD alone, possibly through subcontracting under its full responsibility, may install, extend, modify, reinforce, take out of service, remove, move, repair, maintain and operate its distribution network including the connection works, and art. 54, § 2 leaves the property limits to the general connection conditions or the connection contract; the ORES gas connection regulation (2014), sections IV.a and IV.b (operator conditions approved by CWaPE, not law), makes the GRD, save contractual derogation, exclusive owner of the connection up to and including the metering device, reserves maintenance of its part to the GRD and allows only the GRD or a contractor it mandates to place, modify, reinforce, move or remove that part","jurisdiction":"BE-WAL","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-c97651b46759f330a4fc97fa","quote":"Sauf dérogation contractuelle, le GRD est exclusivement propriétaire du raccordement jusqu’au et y\ncompris le dispositif de comptage."},{"id":"e2","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-388df628274d6eee5a393b92","quote":"Le GRD est seul habilité à réaliser l’entretien de la partie du raccordement qui est sa propriété. Seul\nle GRD ou un entrepreneur mandaté par ce dernier, peut placer, modifier, renforcer, déplacer ou\nenlever la partie du raccordement et des équipements qui sont sa propriété."},{"id":"e3","sourceId":"walloon-gas-distribution-technical-regulation-2007","passageId":"p-c07cdba1fc5b7e034cf8d58d","quote":"Il est le seul habilité, éventuellement par voie de sous-traitance mais sous son entière responsabilité, à installer, étendre, modifier, renforcer, mettre hors service, enlever, déplacer, réparer, entretenir et exploiter son réseau de distribution et notamment les ouvrages de raccordement qu'il comprend."},{"id":"e4","sourceId":"walloon-gas-distribution-technical-regulation-2007","passageId":"p-595e416f9183a80a7919511e","quote":"Les limites de propriété des installations sont reprises dans les conditions générales de raccordement ou, le cas échéant, dans le contrat de raccordement."},{"id":"e5","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-388df628274d6eee5a393b92","quote":"Pour ce faire, le GRD\nagira conformément aux dispositions légales ou règlementaires en vigueur"}],"actor":{"text":"Anyone other than the GRD or a contractor it mandates, in particular the network user (URD), the building owner and contractors working for them.","evidenceIds":["e2","e3"]},"action":{"text":"May not maintain, place, modify, reinforce, move or remove the GRD-owned part of the connection and its equipment; this is reserved to the GRD or a contractor it mandates (ORES IV.b) and, under R.T. Gaz art. 4, § 1, to the GRD, possibly through subcontracting under its full responsibility.","evidenceIds":["e2","e3"]},"conditions":[{"text":"ORES IV.a (operator condition): save contractual derogation, the GRD is exclusive owner of the connection up to and including the metering device; R.T. Gaz art. 54, § 2 leaves the property limits of the installations to the general connection conditions or, where applicable, the connection contract.","evidenceIds":["e1","e4"]},{"text":"In doing so the GRD acts in accordance with the legal or regulatory provisions in force and its own prescriptions (ORES IV.b).","evidenceIds":["e5"]}],"limitations":["Source: ORES 'Règlement de raccordement au réseau de distribution gaz' for connection capacity below 250 m³(n)/h, as approved by the CWaPE management committee on 24 April 2014 (erratum 16 May 2014), archived PDF SHA-256 6dceb5d8…; Poppler text extraction. These are distribution-system-operator connection conditions approved by the Walloon regulator, not legislation; they are subordinate to the Walloon gas technical regulation (R.T. Gaz, AGW of 12 July 2007), which prevails in case of conflict.","In-force status not verified: the regulation says it may be adapted at any time with CWaPE approval and that a new version published on the ORES website replaces it; whether ORES still applies this 2014 text on 9 December 2026, and whether the 2007 R.T. Gaz has since been replaced, was not checked.","Binding text: the Walloon Government decree of 12 July 2007 on the technical regulation for gas distribution networks (R.T. Gaz), archived as walloon-gas-distribution-technical-regulation-2007 (Wallex web text, French); whether it includes every later amendment was not verified. The ORES regulation is subordinate to it; where the two differ, the R.T. Gaz text leads and the ORES wording is stated only as an operator condition.","'URD' (utilisateur du réseau de distribution) is the network user whose internal installation is connected, normally the building owner or occupant; a construction company is the URD only for its own premises and otherwise acts for the URD or owner, so the duties fall on the client unless the contract transfers them.","For Flie: a renovation work order near a gas meter could carry a note that moving or altering the connection or meter is a GRD job to be requested; Flie must not plan such work as the company's own.","Related records: the corresponding rules for connections of 250 m³(n)/h or more are in lk-9e83eb20-f9b3-4f85-9beb-99658593e0e0 and lk-e0a7f45e-d539-41e1-9e9b-1129ffc02e79.","LR5 improvement 2026-12-24: split from the compound record lk-df80d045-18eb-4208-b816-cbbd10fe8a13, which two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-30a8f1840a47677b433ab040) found joined duties with different actors and triggers and relied only on the operator regulation although the binding R.T. Gaz regulates the same matter; this record states the GRD-only works on and maintenance of its part of the connection, with ownership as condition (R.T. Gaz arts. 4, § 1 and 54, § 2; ORES IV.a-IV.b). Other successors: lk-79756110-dc6d-4aab-846e-63a91da8e25e, lk-75d178c5-2899-409e-91f3-bbc8498bd678. Quotations re-checked against the archived texts.","Research proposition only (PROPOSED, review null): not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-df80d045-18eb-4208-b816-cbbd10fe8a13","evidenceIds":["e2","e3"],"note":"Atomic successor: GRD-only works and maintenance on its part of the connection (R.T. Gaz art. 4, § 1; ORES IV.a-IV.b)."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### ores-gas-connection-regulation-2014 p-a32d53d3926363ec8b9cebb5 (cited by lk-4ffc43d8-9545-4bbb-899e-02e1027b2342, lk-75d178c5-2899-409e-91f3-bbc8498bd678, lk-79756110-dc6d-4aab-846e-63a91da8e25e, lk-ca24060f-521f-4f10-bdb7-4c192fedf94d, lk-e91caf59-3e3b-4341-8828-ca27d28e84f3)

```text
L’URD ou la personne déléguée à cette fin par lui, peut en respectant toutes les mesures de
précaution requises relatives à la sécurité, actionner la vanne, située dans le dispositif de comptage
en aval du compteur à l’exception cependant du cas où des scellés ont été posés ou en cas de
contre-indication émanant du GRD.
IV.e. Travaux aux installations en exploitation
Pendant l’exploitation des installations (à savoir le réseau et les installations des utilisateurs du
réseau) et durant l’exécution de travaux sur les installations ou à proximité de celles-ci, le GRD et
l’URD respecteront les dispositions légales et réglementaires en matière de protection des personnes
et des biens.
Le GRD qui effectue, fait effectuer ou assiste à des essais ou à des travaux sur ou dans les environs
des installations d’un URD, se conformera aux prescriptions de sécurité éventuelles de cet URD
applicables aux personnes et aux biens.
Avant l’exécution de travaux ou avant l’accomplissement d’essais sur ses installations, l’URD est tenu
de communiquer ses prescriptions de sécurité éventuellement applicables aux personnes et aux
biens, aux préposés du GRD qui effectuent ou assistent auxdits travaux ou essais. A défaut pour
l’URD de communiquer lesdites prescriptions en temps utile, le GRD utilisera ses propres
prescriptions de sécurité applicables aux personnes et aux biens.
Sans préjudice des dispositions légales et/ou règlementaires en la matière, lorsque des travaux à
exécuter à proximité du raccordement par ou pour le compte de l’URD ou du propriétaire de
l’immeuble, risquent d’endommager ou d’influencer le raccordement ou d’autres parties du réseau de
```

### ores-gas-connection-regulation-2014 p-cdeeb8fae935f7906e796052 (cited by lk-4ffc43d8-9545-4bbb-899e-02e1027b2342, lk-75d178c5-2899-409e-91f3-bbc8498bd678, lk-79756110-dc6d-4aab-846e-63a91da8e25e, lk-a3e12789-1b99-4cda-bb7e-1d2d9b893d7c, lk-ca24060f-521f-4f10-bdb7-4c192fedf94d, lk-e91caf59-3e3b-4341-8828-ca27d28e84f3)

```text
distribution l’URD ou le propriétaire de l’immeuble doit se concerter au préalable avec le GRD.
L’URD (ou le propriétaire de l’immeuble) est tenu d’informer les tiers de l’existence des installations
de raccordement ou du réseau que ce soit à l’occasion de travaux ou d’une modification des droits
réels sur l’immeuble comme par exemple une cession immobilière.
IV.f. Dommages aux installations de raccordement
L’URD ou le GRD, assume pour la partie d’installation qui les concerne respectivement la
responsabilité des accidents ou dommages pouvant survenir en raison de l’existence ou de l’usage
de l’installation qui est sa propriété ou dont il a la garde jusqu’à la limite de propriété sans préjudice
des actions et constatations auxquelles le GRD est légalement tenu.
L’URD ou le cas échéant le propriétaire de l’immeuble concerné, gardien du raccordement, veille
jusqu’à la limite de propriété foncière au bon fonctionnement et au bon état des installations sous sa
garde, en ce compris la partie du raccordement qui est sous sa garde ou sur laquelle il dispose d’un
droit de jouissance en accord avec le propriétaire de l’immeuble ou qui est sa propriété, sans
préjudice des actions et constatations auxquelles le GRD est légalement tenu.
En particulier, l’’URD ou le cas échéant le propriétaire de l’immeuble concerné s’interdit tout
déplacement/modification de position des équipements du GRD, qu’il s’agisse du raccordement ou du
dispositif de comptage.
L’URD ou le cas échéant le propriétaire de l’immeuble concerné a l’obligation de prendre toutes les
précautions nécessaires et utiles pour éviter tout dommage au raccordement. Le cas échéant, en
particulier en vue de la démolition de l’immeuble, il demandera préalablement au GRD l’enlèvement
```

### ores-gas-connection-regulation-2014 p-2659f5d527a56564ad27c875 (cited by lk-4ffc43d8-9545-4bbb-899e-02e1027b2342, lk-75d178c5-2899-409e-91f3-bbc8498bd678, lk-a3e12789-1b99-4cda-bb7e-1d2d9b893d7c, lk-ca24060f-521f-4f10-bdb7-4c192fedf94d, lk-e91caf59-3e3b-4341-8828-ca27d28e84f3)

```text
du raccordement, aux frais du propriétaire de l’immeuble.
Il incombe à l’URD ou le cas échéant au propriétaire de l'immeuble concerné d'informer
immédiatement le GRD de toute avarie, dommage, altération ou inadaptation aux prescriptions
légales qu'il est raisonnablement en mesure de constater. A défaut d’une telle notification par l’URD
ou le cas échéant le propriétaire de l'immeuble concerné, ou en cas de notification tardive pour
remédier efficacement à toute avarie, dommage, altération ou inadaptation constatée, la
responsabilité du GRD ne peut être engagée sans préjudice des actions et constatations auxquelles
le GRD est légalement tenu.
Les installations de l’URD ou le cas échéant du propriétaire de l’immeuble concerné ne peuvent
occasionner aucun dommage de quelque nature que ce soit au GRD ou à des tiers. L’URD ou le cas
échéant le propriétaire de l’immeuble concerné est tenu de réaliser, à ses frais, l’ensemble des
travaux requis pour assurer la mise en conformité de ses installations au regard des exigences en
matière de protection des personnes et des biens.
Sans préjudice des dispositions légales et/ou réglementaires en la matière, l’URD ou le cas échéant
le propriétaire de l’immeuble concerné est tenu de se concerter avec le GRD si le réseau de
distribution risque d’être endommagé à l’occasion de travaux qu’il envisage à proximité du
raccordement.
L’URD ou le cas échéant le propriétaire de l’immeuble est tenu d’informer les tiers de l’existence des
installations de raccordement que ce soit à l’occasion de travaux ou de la modification des droits réels
sur l’immeuble comme par exemple une cession immobilière.
```

### ores-gas-connection-regulation-2014 p-98082d1ca5e5346e73a17eb1 (context by lk-4ffc43d8-9545-4bbb-899e-02e1027b2342, lk-a3e12789-1b99-4cda-bb7e-1d2d9b893d7c, lk-ca24060f-521f-4f10-bdb7-4c192fedf94d, lk-e91caf59-3e3b-4341-8828-ca27d28e84f3)

```text
En cas de sinistre de l'immeuble, il incombe à l’URD ou le cas échéant au propriétaire de l’immeuble
concerné de signaler à sa compagnie d'assurance les détériorations survenues au raccordement.
IV.g. Dommages résultant des travaux de raccordement
Conformément à l’article 25sexies du Décret, le GRD est tenu à réparation des dommages causés
par les travaux auxquels il a procédé lors de l'établissement ou de l'exploitation de ses installations,
ainsi qu'à l'indemnisation des dommages causés à des tiers, soit du fait de ces travaux, soit de
l'utilisation du fonds grevé de la servitude; les indemnités du chef des dommages causés sont
entièrement à charge de ce gestionnaire; elles sont dues aux personnes qui subissent ces
dommages; leur montant est déterminé soit à l'amiable, soit par les tribunaux
IV.h. Enlèvement du raccordement
Tout raccordement peut être enlevé par le GRD sur demande écrite par lettre recommandée du
propriétaire du bien immeuble et après vérification par le GRD que plus aucun utilisateur du réseau
de distribution n’en fasse encore usage.
Seul le GRD ou un entrepreneur mandaté par ce dernier peut enlever la partie du raccordement et
des équipements qui sont sa propriété. Avant l’enlèvement il vérifiera que plus aucun URD n’en fasse
encore l’usage.
Le GRD a le droit, pour des raisons de sécurité ou de fraude, ou si le raccordement n’a plus été utilisé
depuis plus d’un an, d'enlever ou de déconnecter, aux frais de l’URD, tout raccordement, après en
avoir averti le propriétaire de l'immeuble
Les frais et les coûts d’enlèvement d’un raccordement exécuté soit à la demande écrite de l’URD, à la
```

### walloon-gas-distribution-technical-regulation-2007 p-f983fcf71024e6b5c5808a67 (context by lk-4ffc43d8-9545-4bbb-899e-02e1027b2342)

```text
Art. 106.
```

### walloon-gas-distribution-technical-regulation-2007 p-aba027f90bf1fa4111eebc13 (cited by lk-4ffc43d8-9545-4bbb-899e-02e1027b2342)

```text
§1er. Tout ouvrage de raccordement peut être enlevé sur demande écrite du propriétaire du bien concerné à condition qu'aucun URD n'en fasse encore usage.
```

### walloon-gas-distribution-technical-regulation-2007 p-5f097187cb8879c0e15ce814 (cited by lk-4ffc43d8-9545-4bbb-899e-02e1027b2342)

```text
§2. Les frais de l'enlèvement d'un ouvrage de raccordement, de même que les frais pour la remise en pristin état des locaux, voies privées et terrains, sont à charge du propriétaire du bien concerné.
```

### walloon-gas-distribution-technical-regulation-2007 p-74f05af0f3e377ebee5f36d2 (context by lk-4ffc43d8-9545-4bbb-899e-02e1027b2342)

```text
§3. Le remplacement d'un ouvrage de raccordement à la demande d'un URD ou du propriétaire du bien desservi ne peut être considéré comme un raccordement standard.
```

### ores-gas-connection-regulation-2014 p-13cc891a98fd29f5359b73ee (cited by lk-75d178c5-2899-409e-91f3-bbc8498bd678, lk-fe9afb9e-e9f8-4ff8-bbe8-10d68b9bed4a)

```text
L’URD ou le propriétaire du bien concerné et/ou le détenteur de droits réels a l’obligation de prendre
toutes les précautions nécessaires et utiles pour éviter tout dommage au raccordement en domaine
privé et assume seul la responsabilité des accidents ou dommages pouvant survenir en raison de l’
existence ou de l’usage des dites installations, qu’elles soient ou non en service. L’URD se porte fort
pour le propriétaire du bien concerné et/ou le détenteur de droits réels.
L’URD informera ainsi le propriétaire du bien concerné et/ou le détenteur de droits réels de l’existence
et/ou du tracé d’un nouveau raccordement. Si nécessaire, il les mettra immédiatement en demeure
de prendre les précautions nécessaires pour éviter tout dommage. L’URD veille au bon état du
dispositif de comptage sous sa garde et à ce que celui-ci ne puisse être soumis à des influences
extérieures pouvant provoquer des dégradations du matériel ou des altérations des mesures.
L’URD ne peut, en aucune façon, modifier la position du dispositif de comptage de sa propre initiative.
L’URD ou le propriétaire de l'immeuble a également la garde des scellés placés par le GRD sur le
dispositif de comptage ou tout équipement de raccordement en général.
Sans préjudice des dispositions régionales en matière d’indemnisation, les frais et les coûts d’une
mise hors service, d’une remise en service ou de l’enlèvement d’un raccordement - à la demande
écrite du propriétaire du bien concerné (si aucun URD n’en fait usage) ou après notification par le
GRD au propriétaire (si l’URD n’en fait plus usage depuis plus d’un an) - sont à charge de l’URD ou
du propriétaire selon les cas. Les coûts de remise en état initial des locaux, des voies d’accès et des
terrains situés dans la propriété de l’URD (ou du propriétaire de l’immeuble) sont à charge du
propriétaire ou de l’URD
```

### ores-gas-connection-regulation-2014 p-388df628274d6eee5a393b92 (cited by lk-75d178c5-2899-409e-91f3-bbc8498bd678, lk-79756110-dc6d-4aab-846e-63a91da8e25e, lk-fe9afb9e-e9f8-4ff8-bbe8-10d68b9bed4a)

```text
Le propriétaire de l’immeuble ou l’URD assume seul la responsabilité des accidents ou dommages
pouvant survenir en raison de l’existence ou de l’usage des installations intérieures du raccordement
qui sont leur propriété (ou, dans le cas de l’URD qui n’est pas propriétaire de l’immeuble, des
installations dont il a la jouissance en accord avec le propriétaire).
Le GRD est seul habilité à réaliser l’entretien de la partie du raccordement qui est sa propriété. Seul
le GRD ou un entrepreneur mandaté par ce dernier, peut placer, modifier, renforcer, déplacer ou
enlever la partie du raccordement et des équipements qui sont sa propriété. Pour ce faire, le GRD
agira conformément aux dispositions légales ou règlementaires en vigueur et conformément aux
prescriptions qui lui sont propres.
En ce qui concerne l’ouvrage de raccordement et des câbles et conduites éventuels sis sur son
terrain et leur tracé, l’URD ou le propriétaire du fonds est tenu d’assurer le maintien utile des
installations concernées et veille à ne pas poser ou ne pas autoriser d’acte susceptible
d’endommager l’ouvrage de raccordement ou / d’en rendre l’accès techniquement ou
économiquement sensiblement plus difficile.
IV.c. Remplacement ou adaptation des installations de raccordement
Le GRD assure le remplacement des ouvrages de raccordement qui sont sa propriété si tel
remplacement est nécessaire pour l’exécution de ses obligations en matière d’entretien et de
réparation de ces installations ainsi que ses obligations de service public et de métrologie.
L’URD adaptera les installations à ses frais en vue de les rendre conformes aux prescriptions décrites
à l’article. III.C.1.ci-dessus. A défaut pour l’URD de procéder aux adaptations requises endéans les
```

### ores-gas-connection-regulation-2014 p-949e43d6201a99e054e98adb (cited by lk-75d178c5-2899-409e-91f3-bbc8498bd678, lk-79756110-dc6d-4aab-846e-63a91da8e25e, lk-ca24060f-521f-4f10-bdb7-4c192fedf94d, lk-fe9afb9e-e9f8-4ff8-bbe8-10d68b9bed4a)

```text
deux mois qui suivent sa prise de connaissance de la situation, le GRD peut, dans les quatorze (14)
jours ouvrables qui suivent l’envoi d’une mise en demeure par voie recommandée, mettre le
raccordement hors service. Cette mise hors service peut être accomplie immédiatement, sans délai
préalable, lorsque la situation présente un danger pour les personnes ou les biens ou lorsque cette
situation entraîne des perturbations au réseau de distribution.
Le renouvellement de l’ensemble des équipements de raccordement rendu nécessaire en raison de
modification des installations de l'URD ou du propriétaire de l’immeuble est à charge de ces derniers.
Le renouvellement de l’ensemble des équipements de raccordement d’un URD non-résidentiel rendu
nécessaire en raison de la vétusté de ces installations est à charge du GRD, sauf dommages causés
par l’URD, demande d’augmentation de capacité ou modification des installations de l’URD.
IV.d. Manœuvres
Seul le GRD est autorisé à effectuer des interventions et/ou manœuvres sur l’ouvrage de
raccordement.
Les manœuvres de connexion au réseau et d’exploitation des appareils constitutifs du raccordement
relèvent de la compétence exclusive du GRD. Les vannes extérieures éventuelles ne peuvent être
manœuvrées que par le GRD.
Le coût des interventions d’exploitation normales réalisées sur le réseau à l'initiative du GRD n'est
pas facturé directement à l’URD mais fait partie du tarif d’utilisation du réseau.
Par contre les manœuvres réalisées par le GRD à la demande de l’URD ou à la suite d’un incident
dont l’origine se trouve dans les installations de celui-ci sont à charge de ce dernier.
```

### ores-gas-connection-regulation-2014 p-ff3a578d47db1e14c5b70071 (context by lk-75d178c5-2899-409e-91f3-bbc8498bd678, lk-fe9afb9e-e9f8-4ff8-bbe8-10d68b9bed4a)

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

### walloon-gas-distribution-technical-regulation-2007 p-650e816b6a5aaa33b02ff89f (context by lk-75d178c5-2899-409e-91f3-bbc8498bd678, lk-fe9afb9e-e9f8-4ff8-bbe8-10d68b9bed4a)

```text
Art. 4.
```

### walloon-gas-distribution-technical-regulation-2007 p-c07cdba1fc5b7e034cf8d58d (cited by lk-75d178c5-2899-409e-91f3-bbc8498bd678, lk-fe9afb9e-e9f8-4ff8-bbe8-10d68b9bed4a)

```text
§1er. Dans la zone pour laquelle il est désigné, le GRD exécute les tâches et obligations qui lui incombent en vertu du décret et de ses arrêtés d'exécution. Il assure la distribution du gaz, surveille et maintient son réseau de distribution et, si besoin, rétablit la sécurité, la fiabilité et l'efficacité dudit réseau. Il est le seul habilité, éventuellement par voie de sous-traitance mais sous son entière responsabilité, à installer, étendre, modifier, renforcer, mettre hors service, enlever, déplacer, réparer, entretenir et exploiter son réseau de distribution et notamment les ouvrages de raccordement qu'il comprend.
```

### walloon-gas-distribution-technical-regulation-2007 p-4d9d4addaf3f4218f7018b58 (context by lk-75d178c5-2899-409e-91f3-bbc8498bd678, lk-fe9afb9e-e9f8-4ff8-bbe8-10d68b9bed4a)

```text
§2. Le GRD définit et se dote des moyens nécessaires et proportionnés à la bonne exécution de ses missions. Il met en oeuvre tous les moyens adéquats que les utilisateurs du réseau sont en droit d'attendre de lui et qui peuvent, en tenant compte de la situation particulière, être raisonnablement obtenus.
```

### walloon-gas-distribution-technical-regulation-2007 p-f241f212ee9582b37e1add1f (context by lk-79756110-dc6d-4aab-846e-63a91da8e25e, lk-fe9afb9e-e9f8-4ff8-bbe8-10d68b9bed4a)

```text
Art. 55.
```

### walloon-gas-distribution-technical-regulation-2007 p-37703ac9ca0e77655c627255 (cited by lk-79756110-dc6d-4aab-846e-63a91da8e25e)

```text
§1er. Seul le GRD est autorisé à effectuer des interventions et/ou manoeuvres sur l'ouvrage de raccordement.
```

### walloon-gas-distribution-technical-regulation-2007 p-8b9cb10c362bbe7458cebd37 (cited by lk-79756110-dc6d-4aab-846e-63a91da8e25e)

```text
§2. Sous réserve de dispositions légales ou réglementaires relatives aux obligations de service public, si les interventions et/ou les manoeuvres (notamment de mise en ou hors service) s'effectuent à la demande de l'URD, les frais de ces interventions et manoeuvres peuvent être portées à charge de l'URD.
```

### walloon-gas-distribution-technical-regulation-2007 p-9974e3e7ecefdd9e15fe4f86 (cited by lk-79756110-dc6d-4aab-846e-63a91da8e25e)

```text
§3. Par dérogation au §1er, l'URD ou la personne déléguée à cette fin par lui, peut toutefois, en respectant toutes les mesures de précaution requises relatives à la sécurité, actionner le robinet situé directement en amont de son point d'accès, à l'exception cependant du cas où des scellés ont été posés ou d'une autre contre-indication émanant du GRD. Le contrat de raccordement établi sur base du présent R.T.GAZ peut comporter des dispositions particulières dérogeant au présent article.
```

### walloon-gas-distribution-technical-regulation-2007 p-fe3b92f504ac68991c54cb1c (context by lk-79756110-dc6d-4aab-846e-63a91da8e25e)

```text
§4. Si une interruption de l'alimentation en gaz naturel survient à la suite d'un incident ou d'une situation d'urgence ou en raison de l'action d'un appareil de sécurité sur le réseau, le rétablissement de l'alimentation en gaz naturel ne peut être effectué que par le GRD.
```

### walloon-gas-distribution-technical-regulation-2007 p-784d064b74afe765d0ea30d4 (context by lk-a3e12789-1b99-4cda-bb7e-1d2d9b893d7c)

```text
§1er. Tout URD veille à ce que ses installations n'occasionnent pas de risque, dommage ou nuisance chez le GRD ou chez des tiers au-delà des normes communément admises.
```

### walloon-gas-distribution-technical-regulation-2007 p-8a0b2a266237c875147a6bda (cited by lk-a3e12789-1b99-4cda-bb7e-1d2d9b893d7c)

```text
§2. Dans la mesure où il peut raisonnablement les constater, l'URD est tenu d'informer immédiatement le GRD de tout dommage, infraction ou non-conformité aux prescriptions légales ou réglementaires.
```

### walloon-gas-distribution-technical-regulation-2007 p-fd01eb1b05553e1f3ac72fe9 (context by lk-a3e12789-1b99-4cda-bb7e-1d2d9b893d7c)

```text
§3. Si le GRD constate ou est informé que les installations d'un URD ou leur fonctionnement perturbent le réseau de distribution, il se concerte avec l'URD en vue d'y apporter ou d'y faire apporter les modifications strictement nécessaires et de définir les délais pour ce faire.
```

### walloon-gas-distribution-technical-regulation-2007 p-f1da1dd0c5501ee4e9c5e314 (context by lk-ca24060f-521f-4f10-bdb7-4c192fedf94d)

```text
Art. 57.
```

### walloon-gas-distribution-technical-regulation-2007 p-4862f4c9f106164e806e8253 (cited by lk-ca24060f-521f-4f10-bdb7-4c192fedf94d, lk-e91caf59-3e3b-4341-8828-ca27d28e84f3)

```text
§1er. Lorsque des parties du réseau de distribution risquent d'être endommagées ou influencées par des travaux exécutés à proximité du raccordement par l'URD ou le propriétaire de l'immeuble, l'URD ou le propriétaire de l'immeuble doit se concerter au préalable avec le GRD.
```

### walloon-gas-distribution-technical-regulation-2007 p-c7b48c9b59ea4edd87bccd7a (cited by lk-ca24060f-521f-4f10-bdb7-4c192fedf94d, lk-e91caf59-3e3b-4341-8828-ca27d28e84f3)

```text
§2. L'URD ou le propriétaire de l'immeuble a l'obligation d'informer les tiers qu'il charge de l'exécution de travaux pour son compte, dans les environs du branchement, de l'existence de celui-ci, et de leur imposer les obligations qui pèsent sur lui-même.
```

### walloon-gas-distribution-technical-regulation-2007 p-897e1d06ef435e5357b60362 (context by lk-e91caf59-3e3b-4341-8828-ca27d28e84f3)

```text
Art. 58.
Les installations d'un ou plusieurs URD alimentées par des ouvrages de raccordement séparés ne peuvent être connectées entre elles si ce n'est avec l'accord écrit préalable du GRD.
```

### ores-gas-connection-regulation-2014 p-58a6bc8b1d19e2083b736af4 (context by lk-fe9afb9e-e9f8-4ff8-bbe8-10d68b9bed4a)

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

### ores-gas-connection-regulation-2014 p-c97651b46759f330a4fc97fa (cited by lk-fe9afb9e-e9f8-4ff8-bbe8-10d68b9bed4a)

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

### walloon-gas-distribution-technical-regulation-2007 p-4ecf10dd07e1487be84b8c9c (context by lk-fe9afb9e-e9f8-4ff8-bbe8-10d68b9bed4a)

```text
§1er. Sans préjudice des dispositions de l'article 18, les installations sur lesquelles l'URD possède un droit de propriété ou de jouissance sont gérées et entretenues par l'URD ou par un tiers dûment mandaté, pour compte de l'URD. L'URD veille au bon état de fonctionnement et d'entretien de ses installations.
```

### walloon-gas-distribution-technical-regulation-2007 p-595e416f9183a80a7919511e (cited by lk-fe9afb9e-e9f8-4ff8-bbe8-10d68b9bed4a)

```text
§2. Les limites de propriété des installations sont reprises dans les conditions générales de raccordement ou, le cas échéant, dans le contrat de raccordement.
```

