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
  "seconds": 12.7,
  "detail": "run by the remote factory executor at dd2fc10262920b7fcb78ae78549dd58ea8fb5b23"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.7,
  "detail": "run by the remote factory executor at dd2fc10262920b7fcb78ae78549dd58ea8fb5b23"
 }
]
```

## lk-44df486b-ec12-4a22-97fc-fa34f9162b75

- inputSha256: `138dafdcdc16bb1b56f1ea8885a7b27a6bd988996261558fbbc6ae7169da7694`
- dependencyDigests: `{}`
- passages: ores-gas-connection-regulation-2014/p-13cc891a98fd29f5359b73ee (context), ores-gas-connection-regulation-2014/p-388df628274d6eee5a393b92 (cited), ores-gas-connection-regulation-2014/p-949e43d6201a99e054e98adb (context), walloon-gas-distribution-technical-regulation-2007/p-020ddd37f2ca2a286248df8f (context), walloon-gas-distribution-technical-regulation-2007/p-aef29745394a5365abdde89c (cited), walloon-gas-distribution-technical-regulation-2007/p-f983fcf71024e6b5c5808a67 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-44df486b-ec12-4a22-97fc-fa34f9162b75","kind":"obligation","title":"Network user's or land owner's duty to keep a Walloon gas connection usable and accessible (ORES connections below 250 m³(n)/h): under the ORES gas connection regulation (2014), section IV.b (operator conditions approved by CWaPE, not law), for the connection works and any cables and pipes on its land and their route, the network user (URD) or the land owner must keep the installations concerned usable and must not do or allow any act likely to damage the connection works or make access to them technically or economically substantially more difficult; the binding R.T. Gaz (Government decree of 12 July 2007) art. 105 allows any change in or to the room holding the connection that affects its accessibility or visibility only in consultation with the distribution system operator (GRD), supervision of the connection always having to remain possible","jurisdiction":"BE-WAL","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-388df628274d6eee5a393b92","quote":"En ce qui concerne l’ouvrage de raccordement et des câbles et conduites éventuels sis sur son\nterrain et leur tracé, l’URD ou le propriétaire du fonds est tenu d’assurer le maintien utile des\ninstallations concernées et veille à ne pas poser ou ne pas autoriser d’acte susceptible\nd’endommager l’ouvrage de raccordement ou / d’en rendre l’accès techniquement ou\néconomiquement sensiblement plus difficile."},{"id":"e2","sourceId":"walloon-gas-distribution-technical-regulation-2007","passageId":"p-aef29745394a5365abdde89c","quote":"Toute modification dans ou au local dans lequel se trouve, même partiellement, le raccordement, qui a un effet sur l'accessibilité ou la visibilité du raccordement, ne peut être exécutée qu'en concertation avec le GRD. Une surveillance du raccordement doit toujours être possible."}],"actor":{"text":"The URD or the owner of the land on which the connection works, cables or pipes lie.","evidenceIds":["e1"]},"action":{"text":"Keeps the installations concerned usable and does not do or allow any act likely to damage the connection works or make access to them technically or economically substantially more difficult.","evidenceIds":["e1"]},"conditions":[{"text":"The duty covers the connection works and any cables and pipes on the URD's or owner's land and their route (ORES IV.b).","evidenceIds":["e1"]},{"text":"Binding rule (R.T. Gaz art. 105): any change in or to the room in which the connection is located, even partly, that affects the accessibility or visibility of the connection may be carried out only in consultation with the GRD; supervision of the connection must always remain possible.","evidenceIds":["e2"]}],"limitations":["Source: ORES 'Règlement de raccordement au réseau de distribution gaz' for connection capacity below 250 m³(n)/h, as approved by the CWaPE management committee on 24 April 2014 (erratum 16 May 2014), archived PDF SHA-256 6dceb5d8…; Poppler text extraction. These are distribution-system-operator connection conditions approved by the Walloon regulator, not legislation; they are subordinate to the Walloon gas technical regulation (R.T. Gaz, AGW of 12 July 2007), which prevails in case of conflict.","In-force status not verified: the regulation says it may be adapted at any time with CWaPE approval and that a new version published on the ORES website replaces it; whether ORES still applies this 2014 text on 9 December 2026, and whether the 2007 R.T. Gaz has since been replaced, was not checked.","Binding text: the Walloon Government decree of 12 July 2007 on the technical regulation for gas distribution networks (R.T. Gaz), archived as walloon-gas-distribution-technical-regulation-2007 (Wallex web text, French); whether it includes every later amendment was not verified. The ORES regulation is subordinate to it; where the two differ, the R.T. Gaz text leads and the ORES wording is stated only as an operator condition.","'URD' (utilisateur du réseau de distribution) is the network user whose internal installation is connected, normally the building owner or occupant; a construction company is the URD only for its own premises and otherwise acts for the URD or owner, so the duties fall on the client unless the contract transfers them.","R.T. Gaz art. 105 is stated for every Walloon gas distribution connection in lk-1e2de4d7-be16-4e36-955b-4cfac967c5d0, and the same rule as an ORES condition (IV.k) in lk-3878be20-9e02-496e-98b7-f290f1eb4c52; art. 105 does not name who must consult the GRD. ORES IV.k also requires the URD to ensure easy access at all times to its installations and the connection for the GRD (ORES IV.k, PDF page 16); that duty is not stated as a rule here.","For Flie: a renovation or excavation work order on private land with a gas connection could carry a note that access to the connection and meter must stay free and that changes to the meter room need prior consultation of the GRD; Flie must not mark the connection as safe.","Related records: the corresponding condition for connections of 250 m³(n)/h or more is in lk-2edc1442-057c-4a3e-9eeb-53c21fac4781; the prohibition on moving the GRD's equipment (ORES IV.f) is in lk-9d5fef5e-245c-4f1e-b08f-72f0dffddf23.","LR5 improvement 2026-12-24: split from lk-75d178c5-2899-409e-91f3-bbc8498bd678, which two blind Opus final reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-4460830e643c63252a6a0674) found joined the prohibition on moving the GRD's equipment with this separate positive duty of the URD or land owner (ORES IV.b); R.T. Gaz art. 105 added as binding context at the reviewers' request. Other successor: lk-9d5fef5e-245c-4f1e-b08f-72f0dffddf23. Quotations re-checked against the archived texts.","Research proposition only (PROPOSED, review null): not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-75d178c5-2899-409e-91f3-bbc8498bd678","evidenceIds":["e1"],"note":"Atomic successor: URD/land owner duty to keep the connection works usable and accessible (ORES IV.b)."}]}
```

## lk-4f827445-cfa9-46ce-909d-e12d940fecfd

- inputSha256: `a774abaf007ff9fcb16a23ec8718a3653c39fb1eb205c04a1c17a0d4c43ea92f`
- dependencyDigests: `{}`
- passages: ores-gas-connection-regulation-2014/p-1914116695af3a2bb4faed0b (context), ores-gas-connection-regulation-2014/p-01da4f17471b764394106792 (cited), ores-gas-connection-regulation-2014/p-58a6bc8b1d19e2083b736af4 (context), walloon-gas-distribution-technical-regulation-2007/p-b44412462777644604ebd23b (context), walloon-gas-distribution-technical-regulation-2007/p-2491b7580082840cc68759d6 (cited), walloon-gas-distribution-technical-regulation-2007/p-423f15af7c1bf536cb4432be (context), ores-gas-connection-regulation-2014/p-8e71fdaee0dc722a1a8afc69 (context), ores-gas-connection-regulation-2014/p-afcd98fd8fa896f903c85aaa (cited), ores-gas-connection-regulation-2014/p-7e627905c13a74907da494c3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4f827445-cfa9-46ce-909d-e12d940fecfd","kind":"obligation","title":"Space for the gas meter (ORES connections below 250 m³(n)/h): under the binding R.T. Gaz art. 61, § 1 the URD makes available to the GRD a part of wall or a space (possibly land) of appropriate dimensions for the metering device and possibly other equipment linked to the connection, its extent and location determined in consultation taking account of the URD's interest in a free standard connection; ORES section III.c.5 adds as operator terms that the GRD is entitled to one or more spaces, rooms or places it deems suitable in the owner's building or the building occupied by the URD, also for any pressure-reducing installations, and that the owner's or URD's duty is free of charge for the GRD where the GRD's installations serve only that building and its annexes","jurisdiction":"BE-WAL","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-01da4f17471b764394106792","quote":"Dans le cadre des prescriptions du R.T. GAZ, le GRD a le droit de disposer d’un ou de plusieurs\nespaces/locaux ou endroits, dans l’immeuble du propriétaire ou occupé par l’URD, jugé(s) par lui\nconvenable(s) pour y regrouper les dispositifs de comptage, les autres appareillages de\nraccordement et, le cas échéant, des installations de détente."},{"id":"e2","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-01da4f17471b764394106792","quote":"L’étendue et l’emplacement de cet espace sont déterminés en concertation, en tenant compte de\nl’intérêt de l’URD d’obtenir le bénéfice d’un raccordement standard gratuit et dans le respect du\nrèglement de raccordement."},{"id":"e3","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-01da4f17471b764394106792","quote":"L’obligation dans le chef du propriétaire ou de l’URD de mettre à disposition pareil local ou\nemplacement est gratuite pour le GRD si les installations du GRD ne desservent que l’immeuble\nconcerné ainsi que ses annexes éventuelles."},{"id":"e4","sourceId":"walloon-gas-distribution-technical-regulation-2007","passageId":"p-2491b7580082840cc68759d6","quote":"§1er. Afin d'installer le dispositif de comptage et, éventuellement, d'autres appareils reliés à l'ouvrage de raccordement, l'URD met à disposition du GRD une partie de mur ou un espace (éventuellement un terrain) de dimensions appropriées. L'étendue et l'emplacement de cet espace sont déterminés en concertation, en tenant compte de l'intérêt de l'URD d'obtenir le bénéfice d'un raccordement standard gratuit."},{"id":"e5","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-afcd98fd8fa896f903c85aaa","quote":"En cas de contradiction entre le présent document et le R.T. Gaz,\nles dispositions de ce dernier primeront."}],"actor":{"text":"Binding (R.T. Gaz art. 61, § 1): the URD, which makes the space available to the GRD. ORES III.c.5 also names the building owner as bound to provide it; the GRD is entitled to it.","evidenceIds":["e4","e1","e3"]},"action":{"text":"Makes available to the GRD a part of wall or a space (possibly land) of appropriate dimensions to install the metering device and possibly other equipment linked to the connection (R.T. Gaz art. 61, § 1); under ORES III.c.5 (operator terms), a room or space the GRD deems suitable for the meters, other connection equipment and any pressure-reducing installations, free of charge where the GRD's installations serve only that building and its annexes.","evidenceIds":["e4","e1","e3"]},"conditions":[{"text":"The extent and location of the space are determined in consultation, taking into account the URD's interest in a free standard connection (R.T. Gaz art. 61, § 1); ORES adds 'and in compliance with the connection regulation'.","evidenceIds":["e4","e2"]},{"text":"Operator term (ORES III.c.5): free of charge for the GRD where its installations serve only the building concerned and its annexes; in case of contradiction the R.T. Gaz prevails.","evidenceIds":["e3","e5"]}],"limitations":["Source: ORES 'Règlement de raccordement au réseau de distribution gaz' for connection capacity below 250 m³(n)/h, as approved by the CWaPE management committee on 24 April 2014 (erratum 16 May 2014), archived PDF SHA-256 6dceb5d8…; Poppler text extraction. These are distribution-system-operator connection conditions approved by the Walloon regulator, not legislation; they are subordinate to the Walloon gas technical regulation (R.T. Gaz, AGW of 12 July 2007, archived as walloon-gas-distribution-technical-regulation-2007), which prevails in case of conflict. The core duty of the URD to provide a space of appropriate dimensions is binding law in R.T. Gaz art. 61, § 1; the owner as alternative obligor, the GRD's judgment of suitability, the pressure-reducing installations and the free-of-charge rule come from the ORES text only.","In-force status not verified: the regulation says it may be adapted at any time with CWaPE approval and that a new version published on the ORES website replaces it; whether ORES still applies this 2014 text on 9 December 2026, and whether the 2007 R.T. Gaz has since been replaced, was not checked.","'URD' (utilisateur du réseau de distribution) is the network user whose internal installation is connected, normally the building owner or occupant; a construction company is the URD only for its own premises and otherwise acts for the URD or owner, so the duties fall on the client unless the contract transfers them.","The text does not say what is owed where the GRD's installations also serve other buildings. A special agreement (free provision, transfer, long lease, easement) may formalise the provision on request of either party; it was read and not claimed. The GRD's technical prescriptions referred to are not archived, except ORES sheets G-02 (ores-gas-meter-location-g02) and G-04 (ores-gas-meter-room-g04), which are operator prescriptions (not law) covered by their own records (for example lk-91c54c9c-bb98-4c92-b931-3dcf15e68ee2 and lk-e1d19b0a-c3f0-4941-b6ff-72203ff2d402).","LR5 improvement 2026-12-24: created as an atomic successor of lk-26f3eedc-9c3d-4dd4-9bba-8ce15ab02b9a (split after two blind Opus initial reviews, claude-w25-rev-a and claude-w25-rev-b, package lp-96303a61ae5de47dbd2799a0, found the record compound).","LR5 improvement 2026-12-24 (claude-w25-imp, after the final reviews claude-w25-rev-a and claude-w25-rev-b, package lp-ebbddd16d7725dd4f61b5a2f): added R.T. Gaz art. 61, § 1 as the binding basis of the duty and marked the ORES additions as operator terms.","Research proposition only (PROPOSED, review null): not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-26f3eedc-9c3d-4dd4-9bba-8ce15ab02b9a","evidenceIds":["e1","e2","e3"],"note":"Atomic successor: III.c.5, provision of a meter room or space, free where the GRD's installations serve only that building."}]}
```

## lk-5161040a-ac13-4d4e-b555-9e05d5563eb5

- inputSha256: `755ac631a2a0306af9644e79755cad45c0af4d46b9ddce5a7c4a94555580bccb`
- dependencyDigests: `{}`
- passages: ores-gas-connection-regulation-2014/p-388df628274d6eee5a393b92 (context), ores-gas-connection-regulation-2014/p-949e43d6201a99e054e98adb (cited), ores-gas-connection-regulation-2014/p-a32d53d3926363ec8b9cebb5 (cited), ores-gas-connection-regulation-2014/p-cdeeb8fae935f7906e796052 (context), walloon-gas-distribution-technical-regulation-2007/p-f241f212ee9582b37e1add1f (context), walloon-gas-distribution-technical-regulation-2007/p-37703ac9ca0e77655c627255 (cited), walloon-gas-distribution-technical-regulation-2007/p-8b9cb10c362bbe7458cebd37 (context), walloon-gas-distribution-technical-regulation-2007/p-9974e3e7ecefdd9e15fe4f86 (cited), walloon-gas-distribution-technical-regulation-2007/p-fe3b92f504ac68991c54cb1c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5161040a-ac13-4d4e-b555-9e05d5563eb5","kind":"prohibition","title":"Manoeuvres on a Walloon gas connection (ORES connections below 250 m³(n)/h): under the binding R.T. Gaz (Government decree of 12 July 2007) art. 55, only the distribution system operator (GRD) may carry out interventions and manoeuvres on the connection works (§ 1), and by derogation the network user (URD) or its delegate may, with all safety precautions, operate the tap directly upstream of its access point unless sealed or contra-indicated by the GRD, the connection contract being able to derogate (§ 3); the ORES gas connection regulation (2014), section IV.d (operator conditions approved by CWaPE, not law), also reserves connection manoeuvres, operation of the connection equipment and any outside valves to the GRD and lets the URD operate the valve in the metering device downstream of the meter","jurisdiction":"BE-WAL","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-949e43d6201a99e054e98adb","quote":"Seul le GRD est autorisé à effectuer des interventions et/ou manœuvres sur l’ouvrage de\nraccordement."},{"id":"e2","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-949e43d6201a99e054e98adb","quote":"Les manœuvres de connexion au réseau et d’exploitation des appareils constitutifs du raccordement\nrelèvent de la compétence exclusive du GRD. Les vannes extérieures éventuelles ne peuvent être\nmanœuvrées que par le GRD."},{"id":"e3","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-a32d53d3926363ec8b9cebb5","quote":"L’URD ou la personne déléguée à cette fin par lui, peut en respectant toutes les mesures de\nprécaution requises relatives à la sécurité, actionner la vanne, située dans le dispositif de comptage\nen aval du compteur à l’exception cependant du cas où des scellés ont été posés ou en cas de\ncontre-indication émanant du GRD."},{"id":"e4","sourceId":"walloon-gas-distribution-technical-regulation-2007","passageId":"p-37703ac9ca0e77655c627255","quote":"Seul le GRD est autorisé à effectuer des interventions et/ou manoeuvres sur l'ouvrage de raccordement."},{"id":"e5","sourceId":"walloon-gas-distribution-technical-regulation-2007","passageId":"p-9974e3e7ecefdd9e15fe4f86","quote":"Par dérogation au §1er, l'URD ou la personne déléguée à cette fin par lui, peut toutefois, en respectant toutes les mesures de précaution requises relatives à la sécurité, actionner le robinet situé directement en amont de son point d'accès, à l'exception cependant du cas où des scellés ont été posés ou d'une autre contre-indication émanant du GRD."},{"id":"e6","sourceId":"walloon-gas-distribution-technical-regulation-2007","passageId":"p-9974e3e7ecefdd9e15fe4f86","quote":"Le contrat de raccordement établi sur base du présent R.T.GAZ peut comporter des dispositions particulières dérogeant au présent article."}],"actor":{"text":"Anyone other than the GRD, in particular the URD, the building owner and contractors working for them.","evidenceIds":["e1","e4"]},"action":{"text":"May not carry out interventions or manoeuvres on the connection works, connection manoeuvres or operation of the connection equipment, nor operate any outside valves.","evidenceIds":["e1","e2","e4"]},"exceptions":[{"text":"R.T. Gaz art. 55, § 3: by derogation, the URD or a person it delegates may, observing all required safety precautions, operate the tap directly upstream of its access point, except where seals are fitted or the GRD has given another contra-indication; the connection contract may contain special provisions derogating from art. 55.","evidenceIds":["e5","e6"]},{"text":"ORES IV.d (operator condition): the URD or a person it delegates may, observing all safety precautions, operate the valve in the metering device downstream of the meter, except where seals are fitted or the GRD has given a contrary instruction.","evidenceIds":["e3"]}],"limitations":["Source: ORES 'Règlement de raccordement au réseau de distribution gaz' for connection capacity below 250 m³(n)/h, as approved by the CWaPE management committee on 24 April 2014 (erratum 16 May 2014), archived PDF SHA-256 6dceb5d8…; Poppler text extraction. These are distribution-system-operator connection conditions approved by the Walloon regulator, not legislation; they are subordinate to the Walloon gas technical regulation (R.T. Gaz, AGW of 12 July 2007), which prevails in case of conflict.","In-force status not verified: the regulation says it may be adapted at any time with CWaPE approval and that a new version published on the ORES website replaces it; whether ORES still applies this 2014 text on 9 December 2026, and whether the 2007 R.T. Gaz has since been replaced, was not checked.","Binding text: the Walloon Government decree of 12 July 2007 on the technical regulation for gas distribution networks (R.T. Gaz), archived as walloon-gas-distribution-technical-regulation-2007 (Wallex web text, French); whether it includes every later amendment was not verified. The ORES regulation is subordinate to it; where the two differ, the R.T. Gaz text leads and the ORES wording is stated only as an operator condition.","'URD' (utilisateur du réseau de distribution) is the network user whose internal installation is connected, normally the building owner or occupant; a construction company is the URD only for its own premises and otherwise acts for the URD or owner, so the duties fall on the client unless the contract transfers them.","The ORES valve ('la vanne, située dans le dispositif de comptage en aval du compteur') and the R.T. Gaz tap ('le robinet situé directement en amont de son point d'accès') are described differently; ORES section VIII.a/VIII.b (lk-44f094b9-b3a1-4bbb-849f-9d6c2153f951) also allows the URD to operate the valve directly upstream of its access point and to rearm the pressure regulator; the descriptions were not reconciled.","Same article, not stated as a rule here: R.T. Gaz art. 55, § 4 provides that where gas supply is interrupted following an incident, an emergency or the action of a safety device on the network, only the GRD may restore supply (passage p-fe3b92f504ac68991c54cb1c); the ORES counterpart (VIII.a-VIII.b) is in lk-44f094b9-b3a1-4bbb-849f-9d6c2153f951.","Related records: the cost of manoeuvres (R.T. Gaz art. 55, § 2; ORES IV.d) for these connections is in lk-3b413f99-cbdc-4219-ae2a-7f0e73cb391e; R.T. Gaz art. 55, §§ 1 and 3 with the connection regulation for 250 m³(n)/h or more is in lk-9e83eb20-f9b3-4f85-9beb-99658593e0e0; this record adds the ORES conditions for connections below 250 m³(n)/h.","LR5 improvement 2026-12-24: split from lk-79756110-dc6d-4aab-846e-63a91da8e25e, which two blind Opus final reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-4460830e643c63252a6a0674) found joined the GRD-only interventions and manoeuvres rule with a separate cost-allocation rule (R.T. Gaz art. 55, § 2; ORES IV.d cost sentences); this record states the prohibition with the R.T. Gaz art. 55, § 3 and ORES IV.d valve exceptions, and points to art. 55, § 4. Other successor: lk-3b413f99-cbdc-4219-ae2a-7f0e73cb391e. Quotations re-checked against the archived texts.","Research proposition only (PROPOSED, review null): not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-79756110-dc6d-4aab-846e-63a91da8e25e","evidenceIds":["e1","e4"],"note":"Atomic successor: GRD-only interventions and manoeuvres with the URD tap/valve exceptions (R.T. Gaz art. 55, §§ 1 and 3; ORES IV.d)."}]}
```

## lk-78c3322e-097e-4ac1-9d51-634bbbf68112

- inputSha256: `428a75fb7289b5194c13d9287d3fd42e2966b687a4982364789ce60b56ce967a`
- dependencyDigests: `{}`
- passages: ores-gas-connection-regulation-2014/p-101938e5380559684cc1b6c2 (context), ores-gas-connection-regulation-2014/p-c5d4c5c2af0631f5aeed6dbb (cited), ores-gas-connection-regulation-2014/p-d0d127b90871b35f057e8c1f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-78c3322e-097e-4ac1-9d51-634bbbf68112","kind":"obligation","title":"ORES gas connection regulation (2014), section III.a: the route of the connection on private land and the meter location are set by mutual agreement on the GRD's proposal; failing written detail, the route normally runs in a straight line perpendicular to the road and must take account of the technical requirements of the standards applied","jurisdiction":"BE-WAL","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-c5d4c5c2af0631f5aeed6dbb","quote":"Le tracé du raccordement en domaine privé ainsi que l’emplacement du dispositif de comptage est fixé\nde commun accord sur proposition du GRD. A défaut de précision écrite il est normalement en ligne\ndroite et perpendiculaire à la voirie et devra tenir compte des exigences techniques résultant des\nstandards mis en application."}],"actor":{"text":"The GRD (which proposes) and the URD (which agrees).","evidenceIds":["e1"]},"action":{"text":"The route on private land and the meter location are agreed on the GRD's proposal.","evidenceIds":["e1"]},"conditions":[{"text":"Failing written detail, the route normally runs in a straight line perpendicular to the road and must take account of the technical requirements of the standards applied.","evidenceIds":["e1"]}],"limitations":["Source: ORES 'Règlement de raccordement au réseau de distribution gaz' for connection capacity below 250 m³(n)/h, as approved by the CWaPE management committee on 24 April 2014 (erratum 16 May 2014), archived PDF SHA-256 6dceb5d8…; Poppler text extraction. These are distribution-system-operator connection conditions approved by the Walloon regulator, not legislation; they are subordinate to the Walloon gas technical regulation (R.T. Gaz, AGW of 12 July 2007), which prevails in case of conflict.","In-force status: the regulation says it may be adapted at any time with CWaPE approval and that a new version published on the ORES website replaces it. The archived CWaPE register of regulations and model contracts (cwape-regulations-and-contracts-register; agency page, not law, which refers to events of November 2026) lists for all GRDs the 'Règlement Synergrid raccordement < 250 m³ (n)/h (distribution)' with approved version 24 April 2014, and states that the Walloon Government decree of 12 July 2007 (R.T. Gaz) entered into force on its publication in the Moniteur belge on 21 August 2007; the archived Wallex text of the R.T. Gaz (walloon-gas-distribution-technical-regulation-2007) shows 'En vigueur du 21/08/2007 au ...', with no end date. Whether a newer ORES version has been published on the ORES website, and whether the Wallex text includes every later amendment of the R.T. Gaz, was not checked.","'URD' (utilisateur du réseau de distribution) is the network user whose internal installation is connected, normally the building owner or occupant; a construction company is the URD only for its own premises and otherwise acts for the URD or owner, so the duties fall on the client unless the contract transfers them.","The rest of the route and the location of the connection's parts are chosen by the GRD (next paragraph of III.a, read and not claimed).","Binding frame in the R.T. Gaz, consistent with this rule: the GRD defines the route of the connection work and the nature and characteristics of its components to guarantee general safety and the reliability of the connection and to facilitate consumption readings, control and maintenance (art. 95 § 4); the URD makes available to the GRD a wall part or space (possibly land) of appropriate dimensions for the meter, its extent and location being determined in concertation, taking account of the URD's interest in obtaining the benefit of a free standard connection (art. 61 § 1); the meter is placed in the immediate vicinity of the access point (art. 145).","LR5 improvement 2026-12-24: created as an atomic successor of lk-94da6fb3-4d31-4292-a574-7fb0309b9213 (split after two blind Opus initial reviews, claude-w25-rev-a and claude-w25-rev-b, package lp-96303a61ae5de47dbd2799a0, found the record compound).","LR5 improvement 2026-12-24: added the binding R.T. Gaz frame of the route and meter location (arts. 95 § 4, 61 § 1 and 145); in-force limitation updated (final reviews claude-w25-rev-a and claude-w25-rev-b, package lp-aecb2f40db32dc04ef1976df).","Research proposition only (PROPOSED, review null): not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-94da6fb3-4d31-4292-a574-7fb0309b9213","evidenceIds":["e1"],"note":"Atomic successor: III.a, route on private land and meter location."}]}
```

## lk-79adeec6-10f4-49f1-a575-19782ab48daa

- inputSha256: `9858fb2269c2d895d83a266e6eafd1ad9164e4246119c269be0d47dcb372866f`
- dependencyDigests: `{"lk-745c08a6-6658-4489-bc10-6a69d60a40ef": "20c3cc6d422e74b701a05dcb2c86eef5b2d3d5563c2ddfb120add6af4d2a5997"}`
- passages: ores-gas-connection-regulation-2014/p-48d5d9316f031b5fc9717540 (context), ores-gas-connection-regulation-2014/p-30601f05a5444b8100abacbe (cited), ores-gas-connection-regulation-2014/p-3b4f7d75ce1f7df4ec20826b (context), ores-gas-connection-regulation-2014/p-8e71fdaee0dc722a1a8afc69 (context), ores-gas-connection-regulation-2014/p-afcd98fd8fa896f903c85aaa (cited), ores-gas-connection-regulation-2014/p-7e627905c13a74907da494c3 (context), walloon-gas-distribution-technical-regulation-2007/p-404809cd50f6aa86f21300a6 (context), walloon-gas-distribution-technical-regulation-2007/p-becc2f06f23ac5612d6ba6b3 (cited), walloon-gas-distribution-technical-regulation-2007/p-6c6ac840b312bb23950c12b3 (context), walloon-gas-distribution-technical-regulation-2007/p-52c2b1df27bd60b447f7e0c5 (context), walloon-gas-distribution-technical-regulation-2007/p-24e01ee4c578d8e5093daab7 (cited), walloon-gas-distribution-technical-regulation-2007/p-921ddff437c66a860408721f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-79adeec6-10f4-49f1-a575-19782ab48daa","kind":"obligation","title":"Access of the GRD to installations and the connection (ORES connections below 250 m³(n)/h): the binding R.T. Gaz requires the URD to give the GRD permanent access, or access immediately and at any time on a simple oral request of a qualified GRD delegate, to the installations on its site that the GRD owns or uses (art. 17, § 2, stated in lk-745c08a6), and recognises the GRD's right to access the URD's own installations, even in use, when safety, operation or network management require it (art. 20, § 3); ORES section IV.k (operator term) has the URD ensure easy access at any time to its installations and the connection, including the meter, even on a simple verbal request, and, if for any reason the GRD cannot access an installation to intervene, the GRD charges the URD or the building owner directly all costs of covering the resulting prejudice","jurisdiction":"BE-WAL","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-30601f05a5444b8100abacbe","quote":"L’URD s’engage à assurer l’accès aisé, à tout moment, à ses installations et au raccordement (en ce\ncompris le dispositif de comptage) au profit du GRD et de ses préposés, même sur simple demande\nverbale"},{"id":"e2","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-30601f05a5444b8100abacbe","quote":"Si, pour une raison quelconque, le GRD ne peut accéder à une installation afin d’y exécuter une\nintervention, il facturera directement à l’URD ou au propriétaire de l’immeuble concerné tous les coûts\nrelatifs à la couverture du préjudice qui en découle."},{"id":"e3","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-afcd98fd8fa896f903c85aaa","quote":"l’URD est le seul tenu et bénéficiaire des obligations et droits le concernant issus du\nprésent Règlement"},{"id":"e4","sourceId":"walloon-gas-distribution-technical-regulation-2007","passageId":"p-becc2f06f23ac5612d6ba6b3","quote":"§2. Le GRD a le droit d'accéder à toutes les installations sur lesquelles il possède le droit de propriété ou de jouissance et qui se trouvent sur le site de l'URD. L'URD veille à ce que le GRD y ait un accès permanent ou prend les mesures nécessaires pour le lui donner immédiatement et en tout temps sur simple requête verbale d'un délégué qualifié du GRD."},{"id":"e5","sourceId":"walloon-gas-distribution-technical-regulation-2007","passageId":"p-24e01ee4c578d8e5093daab7","quote":"§3. L'URD reconnaît au GRD le droit d'accéder à ses installations, même en cours d'utilisation, lorsque des raisons de sécurité, d'exploitation ou de gestion du réseau l'exigent."},{"id":"e6","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-afcd98fd8fa896f903c85aaa","quote":"En cas de contradiction entre le présent document et le R.T. Gaz,\nles dispositions de ce dernier primeront."}],"actor":{"text":"The URD (network user), bound by R.T. Gaz arts. 17, § 2 and 20, § 3 and, under ORES section II, the only party bound by the regulation's obligations; a contractor acting for it is bound only through its contract with the URD. The cost recovery may be charged to the URD or to the owner of the building concerned.","evidenceIds":["e4","e5","e1","e3","e2"]},"action":{"text":"Ensures that the GRD has permanent access to the installations on its site that the GRD owns or uses, or gives it immediately and at any time on a simple oral request of a qualified GRD delegate (art. 17, § 2), and allows access to its own installations, even in use, when safety, operation or network management require it (art. 20, § 3); under ORES IV.k it ensures easy access at any time to its installations and the connection, including the meter, even on a verbal request.","evidenceIds":["e4","e5","e1"]},"conditions":[{"text":"Binding scope: art. 17, § 2 covers installations on the URD's site over which the GRD has ownership or use; for the URD's own installations art. 20, § 3 grants access when safety, operation or network management require it. The ORES IV.k wording (access at any time to the URD's installations, without that condition) is an operator term; in case of contradiction the R.T. Gaz prevails.","evidenceIds":["e4","e5","e1","e6"]}],"quantities":[{"text":"Operator term (ORES IV.k): if for any reason the GRD cannot access an installation to intervene, it charges the URD or the building owner all costs of covering the resulting prejudice; no amount is set.","evidenceIds":["e2"]}],"limitations":["Source: ORES 'Règlement de raccordement au réseau de distribution gaz' for connection capacity below 250 m³(n)/h, as approved by the CWaPE management committee on 24 April 2014 (erratum 16 May 2014), archived PDF SHA-256 6dceb5d8…; Poppler text extraction. These are distribution-system-operator connection conditions approved by the Walloon regulator, not legislation; they are subordinate to the Walloon gas technical regulation (R.T. Gaz, AGW of 12 July 2007, archived as walloon-gas-distribution-technical-regulation-2007), which prevails in case of conflict. The access duty has a binding basis in R.T. Gaz art. 17, § 2 (also stated, with the ≥250 m³(n)/h regulation, in lk-745c08a6-6658-4489-bc10-6a69d60a40ef) and art. 20, § 3; the extension to unconditional access to the URD's own installations and the cost recovery come from the ORES text only.","In-force status not verified: the regulation says it may be adapted at any time with CWaPE approval and that a new version published on the ORES website replaces it; whether ORES still applies this 2014 text on 9 December 2026, and whether the 2007 R.T. Gaz has since been replaced, was not checked.","'URD' (utilisateur du réseau de distribution) is the network user whose internal installation is connected, normally the building owner or occupant; a construction company is the URD only for its own premises and otherwise acts for the URD or owner, so the duties fall on the client unless the contract transfers them.","Access by the GRD without notice on serious suspicion of fraud (p-d8a7e5958731ad1f466a1df2) was read and not claimed. Interruption of access where the connection becomes inaccessible is a separate successor of lk-4110802e-d69f-46a6-8c7e-223eb57b7be2.","LR5 improvement 2026-12-24: created as an atomic successor of lk-4110802e-d69f-46a6-8c7e-223eb57b7be2 (split after two blind Opus initial reviews, claude-w25-rev-a and claude-w25-rev-b, package lp-96303a61ae5de47dbd2799a0, found the record compound).","A manifest refusal by the URD to comply with art. 20, § 3 allows the GRD to interrupt access in accordance with art. 131 (art. 20, § 4); interruption is stated in lk-24d45954-c25a-43be-bd55-89469102e827 and was not claimed here.","LR5 improvement 2026-12-24 (claude-w25-imp, after the final reviews claude-w25-rev-a and claude-w25-rev-b, package lp-ebbddd16d7725dd4f61b5a2f): added the binding R.T. Gaz art. 17, § 2 and art. 20, § 3 and the ORES subordination clause, stated the ORES IV.k wording and cost recovery as operator terms, named the building owner as possible debtor of the costs, and linked lk-745c08a6 for art. 17, § 2.","Research proposition only (PROPOSED, review null): not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-4110802e-d69f-46a6-8c7e-223eb57b7be2","evidenceIds":["e1","e2","e3"],"note":"Atomic successor: IV.k, access duty and cost of a failed access."},{"type":"DEPENDS_ON","target":"lk-745c08a6-6658-4489-bc10-6a69d60a40ef","evidenceIds":["e4","e6"],"note":"The binding access duty for GRD-owned or GRD-used installations on the URD's site (R.T. Gaz art. 17, § 2) is stated in lk-745c08a6; the ORES IV.k access duty is subordinate to it."}]}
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

## lk-96a8df1d-c5e7-4b58-8454-b301991ac9d6

- inputSha256: `403439b89b3484b7bdd1cee85668a62390be26f6eb15d78b33b519eb51fd1560`
- dependencyDigests: `{}`
- passages: ores-gas-connection-regulation-2014/p-101938e5380559684cc1b6c2 (context), ores-gas-connection-regulation-2014/p-c5d4c5c2af0631f5aeed6dbb (cited), ores-gas-connection-regulation-2014/p-d0d127b90871b35f057e8c1f (context), ores-gas-connection-regulation-2014/p-1914116695af3a2bb4faed0b (context), ores-gas-connection-regulation-2014/p-01da4f17471b764394106792 (cited), ores-gas-connection-regulation-2014/p-58a6bc8b1d19e2083b736af4 (context), walloon-gas-distribution-technical-regulation-2007/p-b44412462777644604ebd23b (context), walloon-gas-distribution-technical-regulation-2007/p-2491b7580082840cc68759d6 (cited), walloon-gas-distribution-technical-regulation-2007/p-423f15af7c1bf536cb4432be (context), walloon-gas-distribution-technical-regulation-2007/p-73ae1666cb4de4b20f89dbd5 (context), walloon-gas-distribution-technical-regulation-2007/p-66cba9f02b5d2d5036e6ef8c (cited), walloon-gas-distribution-technical-regulation-2007/p-00e121b322924682e8deada5 (context), walloon-gas-distribution-technical-regulation-2007/p-5f097187cb8879c0e15ce814 (context), walloon-gas-distribution-technical-regulation-2007/p-74f05af0f3e377ebee5f36d2 (cited), walloon-gas-distribution-technical-regulation-2007/p-b0afa9950980672f9e32cb76 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-96a8df1d-c5e7-4b58-8454-b301991ac9d6","kind":"financial","title":"ORES gas connection regulation (2014), section III.a: the connection costs are set notably according to the requested connection flow and are borne by the URD, subject to the free standard connection referred to in the R.T. Gaz (arts. 51 and 61 § 1), whose scope is unknown; the GRD sets the connection type on the basis of the R.T. Gaz and the existing network according to the requested flow, and the flow is agreed between the GRD and the URD within the capacity threshold of the R.T. Gaz","jurisdiction":"BE-WAL","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-c5d4c5c2af0631f5aeed6dbb","quote":"Les frais relatifs au raccordement sont définis notamment en fonction\ndu débit de raccordement demandé et à charge de l’URD."},{"id":"e2","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-c5d4c5c2af0631f5aeed6dbb","quote":"Le GRD définit, sur base des dispositions du R.T. GAZ et des caractéristiques du réseau existant, le\ntype de raccordement en fonction du débit de raccordement demandé."},{"id":"e3","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-c5d4c5c2af0631f5aeed6dbb","quote":"Le débit du raccordement est défini de commun accord entre le GRD et l’URD dans les limites du seuil\nde capacité fixé dans le R.T. Gaz."},{"id":"e4","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-01da4f17471b764394106792","quote":"L’étendue et l’emplacement de cet espace sont déterminés en concertation, en tenant compte de\nl’intérêt de l’URD d’obtenir le bénéfice d’un raccordement standard gratuit"},{"id":"e5","sourceId":"walloon-gas-distribution-technical-regulation-2007","passageId":"p-2491b7580082840cc68759d6","quote":"§1er. Afin d'installer le dispositif de comptage et, éventuellement, d'autres appareils reliés à l'ouvrage de raccordement, l'URD met à disposition du GRD une partie de mur ou un espace (éventuellement un terrain) de dimensions appropriées. L'étendue et l'emplacement de cet espace sont déterminés en concertation, en tenant compte de l'intérêt de l'URD d'obtenir le bénéfice d'un raccordement standard gratuit."},{"id":"e6","sourceId":"walloon-gas-distribution-technical-regulation-2007","passageId":"p-66cba9f02b5d2d5036e6ef8c","quote":"Art. 51.\nLe raccordement standard visé à l'article 32, 3°, c du décret correspond à la mise en place complète d'un ouvrage de raccordement qui répond aux conditions suivantes:\n1. la distance entre le point d'accès de l'URD demandé et le point de raccordement est de maximum 8 mètres;\n2. la capacité de raccordement demandée est inférieure ou égale à 10 m³(n) par heure;\n3. la pression de fourniture demandée est comprise entre 21 et 25 mbar;\n4. l'ouvrage de raccordement est mis en service dans les douze mois qui suivent sa mise en place.\nSection 1.3\nPrescriptions techniques générales"},{"id":"e7","sourceId":"walloon-gas-distribution-technical-regulation-2007","passageId":"p-74f05af0f3e377ebee5f36d2","quote":"§3. Le remplacement d'un ouvrage de raccordement à la demande d'un URD ou du propriétaire du bien desservi ne peut être considéré comme un raccordement standard."}],"actor":{"text":"The URD requesting a new or adapted gas connection.","evidenceIds":["e1"]},"action":{"text":"Bears the connection costs, set notably according to the requested flow.","evidenceIds":["e1"]},"conditions":[{"text":"The GRD sets the connection type on the basis of the R.T. Gaz and the characteristics of the existing network, according to the requested flow.","evidenceIds":["e2"]},{"text":"The connection flow is agreed between the GRD and the URD within the capacity threshold of the R.T. Gaz.","evidenceIds":["e3"]}],"exceptions":[{"text":"Possible free standard connection (scope unknown): ORES III.c.5 and the binding R.T. Gaz art. 61 § 1 refer to the URD's interest in obtaining the benefit of a free standard connection ('raccordement standard gratuit'); R.T. Gaz art. 51 defines the standard connection referred to in art. 32, 3°, c of the decree as the complete laying of a connection work whose distance between the requested access point and the connection point is at most 8 metres, whose requested capacity is at most 10 m³(n)/h, whose requested supply pressure is between 21 and 25 mbar, and which is put into service within twelve months of being laid; the replacement of a connection work at the request of a URD or of the owner cannot be considered a standard connection (art. 106 § 3). Whether, for whom and to what extent a standard connection is free is governed by art. 32 of the Walloon gas decree of 19 December 2002, which is not archived, and stays unknown; the URD's liability for the connection costs applies subject to it.","evidenceIds":["e4","e5","e6","e7"]}],"limitations":["Source: ORES 'Règlement de raccordement au réseau de distribution gaz' for connection capacity below 250 m³(n)/h, as approved by the CWaPE management committee on 24 April 2014 (erratum 16 May 2014), archived PDF SHA-256 6dceb5d8…; Poppler text extraction. These are distribution-system-operator connection conditions approved by the Walloon regulator, not legislation; they are subordinate to the Walloon gas technical regulation (R.T. Gaz, AGW of 12 July 2007), which prevails in case of conflict.","In-force status: the regulation says it may be adapted at any time with CWaPE approval and that a new version published on the ORES website replaces it. The archived CWaPE register of regulations and model contracts (cwape-regulations-and-contracts-register; agency page, not law, which refers to events of November 2026) lists for all GRDs the 'Règlement Synergrid raccordement < 250 m³ (n)/h (distribution)' with approved version 24 April 2014, and states that the Walloon Government decree of 12 July 2007 (R.T. Gaz) entered into force on its publication in the Moniteur belge on 21 August 2007; the archived Wallex text of the R.T. Gaz (walloon-gas-distribution-technical-regulation-2007) shows 'En vigueur du 21/08/2007 au ...', with no end date. Whether a newer ORES version has been published on the ORES website, and whether the Wallex text includes every later amendment of the R.T. Gaz, was not checked.","'URD' (utilisateur du réseau de distribution) is the network user whose internal installation is connected, normally the building owner or occupant; a construction company is the URD only for its own premises and otherwise acts for the URD or owner, so the duties fall on the client unless the contract transfers them.","The amounts are not in this source; the tariff basis is in section IX (see the successors of lk-44f0ad79-23d1-47c3-bf86-bcb4ab9a50b3).","LR5 improvement 2026-12-24: created as an atomic successor of lk-94da6fb3-4d31-4292-a574-7fb0309b9213 (split after two blind Opus initial reviews, claude-w25-rev-a and claude-w25-rev-b, package lp-96303a61ae5de47dbd2799a0, found the record compound).","LR5 improvement 2026-12-24: added the possible free standard connection (ORES III.c.5, R.T. Gaz arts. 51, 61 § 1 and 106 § 3) as an exception whose scope under the unarchived art. 32 of the gas decree stays unknown, so the URD's cost liability is no longer stated as unconditional; in-force limitation updated (final reviews claude-w25-rev-a and claude-w25-rev-b, package lp-aecb2f40db32dc04ef1976df).","Research proposition only (PROPOSED, review null): not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-94da6fb3-4d31-4292-a574-7fb0309b9213","evidenceIds":["e1","e2","e3"],"note":"Atomic successor: III.a, connection costs borne by the URD according to the requested flow."}]}
```

## lk-9d5fef5e-245c-4f1e-b08f-72f0dffddf23

- inputSha256: `56bc4c8ec13ed51a3b0d8b7b938e4421293397d3664e8934b989fe75d8646846`
- dependencyDigests: `{}`
- passages: ores-gas-connection-regulation-2014/p-a32d53d3926363ec8b9cebb5 (context), ores-gas-connection-regulation-2014/p-cdeeb8fae935f7906e796052 (cited), ores-gas-connection-regulation-2014/p-2659f5d527a56564ad27c875 (context), ores-gas-connection-regulation-2014/p-ff3a578d47db1e14c5b70071 (context), ores-gas-connection-regulation-2014/p-13cc891a98fd29f5359b73ee (cited), ores-gas-connection-regulation-2014/p-388df628274d6eee5a393b92 (context), walloon-gas-distribution-technical-regulation-2007/p-650e816b6a5aaa33b02ff89f (context), walloon-gas-distribution-technical-regulation-2007/p-c07cdba1fc5b7e034cf8d58d (cited), walloon-gas-distribution-technical-regulation-2007/p-4d9d4addaf3f4218f7018b58 (context), walloon-gas-distribution-technical-regulation-2007/p-f241f212ee9582b37e1add1f (context), walloon-gas-distribution-technical-regulation-2007/p-37703ac9ca0e77655c627255 (cited), walloon-gas-distribution-technical-regulation-2007/p-8b9cb10c362bbe7458cebd37 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9d5fef5e-245c-4f1e-b08f-72f0dffddf23","kind":"prohibition","title":"Network user's or owner's prohibition on moving the equipment of a Walloon gas connection (ORES connections below 250 m³(n)/h): under the ORES gas connection regulation (2014), section IV.f (operator conditions approved by CWaPE, not law), the network user (URD) or, where applicable, the building owner must not move or change the position of the distribution system operator's (GRD) equipment, whether the connection or the metering device, and section IV.b adds that the URD may in no way change the position of the metering device on its own initiative; the binding R.T. Gaz (Government decree of 12 July 2007) art. 4, § 1 reserves moving and removing the network, including the connection works, to the GRD, and art. 55, § 1 allows only the GRD to carry out interventions on the connection works","jurisdiction":"BE-WAL","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-cdeeb8fae935f7906e796052","quote":"En particulier, l’’URD ou le cas échéant le propriétaire de l’immeuble concerné s’interdit tout\ndéplacement/modification de position des équipements du GRD, qu’il s’agisse du raccordement ou du\ndispositif de comptage."},{"id":"e2","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-13cc891a98fd29f5359b73ee","quote":"L’URD ne peut, en aucune façon, modifier la position du dispositif de comptage de sa propre initiative."},{"id":"e3","sourceId":"walloon-gas-distribution-technical-regulation-2007","passageId":"p-c07cdba1fc5b7e034cf8d58d","quote":"Il est le seul habilité, éventuellement par voie de sous-traitance mais sous son entière responsabilité, à installer, étendre, modifier, renforcer, mettre hors service, enlever, déplacer, réparer, entretenir et exploiter son réseau de distribution et notamment les ouvrages de raccordement qu'il comprend."},{"id":"e4","sourceId":"walloon-gas-distribution-technical-regulation-2007","passageId":"p-37703ac9ca0e77655c627255","quote":"Seul le GRD est autorisé à effectuer des interventions et/ou manoeuvres sur l'ouvrage de raccordement."}],"actor":{"text":"The URD or, where applicable, the building owner (ORES IV.f); the URD (ORES IV.b, metering device).","evidenceIds":["e1","e2"]},"action":{"text":"Must not move or change the position of the GRD's equipment, whether the connection or the metering device; the URD may in no way change the position of the metering device on its own initiative.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Binding rule (R.T. Gaz art. 4, § 1): the GRD alone, possibly through subcontracting under its full responsibility, may install, modify, remove, move, repair, maintain and operate its distribution network, including the connection works; under art. 55, § 1 only the GRD may carry out interventions and manoeuvres on the connection works.","evidenceIds":["e3","e4"]}],"limitations":["Source: ORES 'Règlement de raccordement au réseau de distribution gaz' for connection capacity below 250 m³(n)/h, as approved by the CWaPE management committee on 24 April 2014 (erratum 16 May 2014), archived PDF SHA-256 6dceb5d8…; Poppler text extraction. These are distribution-system-operator connection conditions approved by the Walloon regulator, not legislation; they are subordinate to the Walloon gas technical regulation (R.T. Gaz, AGW of 12 July 2007), which prevails in case of conflict.","In-force status not verified: the regulation says it may be adapted at any time with CWaPE approval and that a new version published on the ORES website replaces it; whether ORES still applies this 2014 text on 9 December 2026, and whether the 2007 R.T. Gaz has since been replaced, was not checked.","Binding text: the Walloon Government decree of 12 July 2007 on the technical regulation for gas distribution networks (R.T. Gaz), archived as walloon-gas-distribution-technical-regulation-2007 (Wallex web text, French); whether it includes every later amendment was not verified. The ORES regulation is subordinate to it; where the two differ, the R.T. Gaz text leads and the ORES wording is stated only as an operator condition.","'URD' (utilisateur du réseau de distribution) is the network user whose internal installation is connected, normally the building owner or occupant; a construction company is the URD only for its own premises and otherwise acts for the URD or owner, so the duties fall on the client unless the contract transfers them.","For Flie: a renovation or excavation work order on private land with a gas connection could carry a note that the connection and meter may not be moved and that moving them is a GRD job to be requested; Flie must not mark the connection as safe.","Related records: the GRD-only works on and maintenance of its part of the connection (ORES IV.a-IV.b; R.T. Gaz art. 4, § 1) are in lk-fe9afb9e-e9f8-4ff8-bbe8-10d68b9bed4a; the URD's or land owner's duty to keep the connection usable and accessible (ORES IV.b) is in lk-44df486b-ec12-4a22-97fc-fa34f9162b75; the corresponding condition for connections of 250 m³(n)/h or more is in lk-0d80b8b8-f612-4be4-8ea0-418d8d6aa241. The duty to take precautions and to ask for removal before demolition (ORES IV.f) is in lk-4ffc43d8-9545-4bbb-899e-02e1027b2342.","LR5 improvement 2026-12-24: split from lk-75d178c5-2899-409e-91f3-bbc8498bd678, which two blind Opus final reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-4460830e643c63252a6a0674) found joined the URD's or owner's prohibition on moving the GRD's equipment (ORES IV.f, IV.b) with the separate positive duty of the URD or land owner to keep the connection works on its land usable and accessible (ORES IV.b); this record states the prohibition only, with R.T. Gaz arts. 4, § 1 and 55, § 1 as binding context. Other successor: lk-44df486b-ec12-4a22-97fc-fa34f9162b75. Quotations re-checked against the archived texts.","Research proposition only (PROPOSED, review null): not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-75d178c5-2899-409e-91f3-bbc8498bd678","evidenceIds":["e1","e2"],"note":"Atomic successor: URD/owner prohibition on moving or repositioning GRD equipment, connection or meter (ORES IV.f, IV.b)."}]}
```

## lk-b5cdabd4-75a3-4ff2-94ce-05bf964227f4

- inputSha256: `204bd5634b2d365426e9e146d7af1dc1f3c7925281dd0c2337c3ec13799095bf`
- dependencyDigests: `{}`
- passages: ores-gas-connection-regulation-2014/p-b6100e79692c5415cc8ad4e2 (context), ores-gas-connection-regulation-2014/p-6960a1cbd78d5d3a2991f1ec (cited), ores-gas-connection-regulation-2014/p-2b1a42446c288b18d374092c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b5cdabd4-75a3-4ff2-94ce-05bf964227f4","kind":"financial","title":"ORES gas connection regulation (2014), section IX.a: the costs of renewing a connection at the end of its life are included in the network-use (conveyance) tariff ('tarif d'acheminement') for the part owned by the GRD, provided the replacement is not a pretext for a reinforcement or a change of route requested by the URD; if it is, a contribution is invoiced to the URD","jurisdiction":"BE-WAL","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-6960a1cbd78d5d3a2991f1ec","quote":"les coûts du renouvellement d’un raccordement arrivé en fin de vie sont également compris dans le\ntarif d’acheminement - en ce qui concerne la partie dont le GRD est propriétaire - pour autant que ce\nremplacement ne soit pas prétexte à un renforcement ni à une modification du tracé de raccordement\ndemandé par l’URD. Si tel était le cas, une intervention serait facturée à l’URD."}],"actor":{"text":"The GRD (renewal at its cost within the tariff) and the URD (invoiced where the renewal serves a reinforcement or route change it requested).","evidenceIds":["e1"]},"action":{"text":"Renewal of an end-of-life connection (GRD-owned part) is covered by the network-use (conveyance) tariff ('tarif d'acheminement'); where it is a pretext for a reinforcement or route change requested by the URD, a contribution ('une intervention') is invoiced to the URD.","evidenceIds":["e1"]},"exceptions":[{"text":"Not covered where the replacement is a pretext for a reinforcement or a change of connection route requested by the URD; a contribution is then invoiced to the URD.","evidenceIds":["e1"]}],"limitations":["Source: ORES 'Règlement de raccordement au réseau de distribution gaz' for connection capacity below 250 m³(n)/h, as approved by the CWaPE management committee on 24 April 2014 (erratum 16 May 2014), archived PDF SHA-256 6dceb5d8…; Poppler text extraction. These are distribution-system-operator connection conditions approved by the Walloon regulator, not legislation; they are subordinate to the Walloon gas technical regulation (R.T. Gaz, AGW of 12 July 2007), which prevails in case of conflict.","In-force status not verified: the regulation says it may be adapted at any time with CWaPE approval and that a new version published on the ORES website replaces it; whether ORES still applies this 2014 text on 9 December 2026, and whether the 2007 R.T. Gaz has since been replaced, was not checked.","'URD' (utilisateur du réseau de distribution) is the network user whose internal installation is connected, normally the building owner or occupant; a construction company is the URD only for its own premises and otherwise acts for the URD or owner, so the duties fall on the client unless the contract transfers them.","Extraction: the PDF has no article numbers; from PDF page 25 on, the passages are mechanically labelled 'Art. 25quinquies § 4' because the reproduced decree articles precede them. Section references (III.c.3 etc.) are the document's own headings.","Tariffs: the archived text (IX.a) refers to tariffs approved or imposed by the CREG under the Royal Decree of 2 September 2008; which authority sets gas distribution tariffs in December 2026 is not stated in the archived sources, and the amounts are not in this source.","LR5 improvement 2026-12-24: created as an atomic successor of lk-44f0ad79-23d1-47c3-bf86-bcb4ab9a50b3 (split after two blind Opus initial reviews, claude-w25-rev-a and claude-w25-rev-b, package lp-96303a61ae5de47dbd2799a0, found the record compound).","LR5 improvement 2026-12-24 (claude-w25-imp, after the final reviews claude-w25-rev-a and claude-w25-rev-b, package lp-ebbddd16d7725dd4f61b5a2f): 'tarif d'acheminement' is now rendered as the network-use (conveyance) tariff rather than 'transport tariff', since in Belgian gas terminology 'transport' denotes transmission (non-material wording change).","Research proposition only (PROPOSED, review null): not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-44f0ad79-23d1-47c3-bf86-bcb4ab9a50b3","evidenceIds":["e1"],"note":"Atomic successor: IX.a, end-of-life renewal within the transport tariff."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### ores-gas-connection-regulation-2014 p-13cc891a98fd29f5359b73ee (cited by lk-44df486b-ec12-4a22-97fc-fa34f9162b75, lk-9d5fef5e-245c-4f1e-b08f-72f0dffddf23)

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

### ores-gas-connection-regulation-2014 p-388df628274d6eee5a393b92 (cited by lk-44df486b-ec12-4a22-97fc-fa34f9162b75, lk-5161040a-ac13-4d4e-b555-9e05d5563eb5, lk-9d5fef5e-245c-4f1e-b08f-72f0dffddf23)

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

### ores-gas-connection-regulation-2014 p-949e43d6201a99e054e98adb (cited by lk-44df486b-ec12-4a22-97fc-fa34f9162b75, lk-5161040a-ac13-4d4e-b555-9e05d5563eb5)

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

### walloon-gas-distribution-technical-regulation-2007 p-020ddd37f2ca2a286248df8f (context by lk-44df486b-ec12-4a22-97fc-fa34f9162b75)

```text
§2. Sur demande de l'URD, le GRD peut accepter qu'une modification visée à l'article 102 soit considérée comme mineure. Cette modification mineure fera l'objet d'un avenant au contrat de raccordement sans qu'une étude complémentaire ne doive être effectuée.
```

### walloon-gas-distribution-technical-regulation-2007 p-aef29745394a5365abdde89c (cited by lk-44df486b-ec12-4a22-97fc-fa34f9162b75)

```text
Art. 105.
Toute modification dans ou au local dans lequel se trouve, même partiellement, le raccordement, qui a un effet sur l'accessibilité ou la visibilité du raccordement, ne peut être exécutée qu'en concertation avec le GRD. Une surveillance du raccordement doit toujours être possible.
Section 3.3
Suppression d'un ouvrage de raccordement
```

### walloon-gas-distribution-technical-regulation-2007 p-f983fcf71024e6b5c5808a67 (context by lk-44df486b-ec12-4a22-97fc-fa34f9162b75)

```text
Art. 106.
```

### ores-gas-connection-regulation-2014 p-1914116695af3a2bb4faed0b (context by lk-4f827445-cfa9-46ce-909d-e12d940fecfd, lk-96a8df1d-c5e7-4b58-8454-b301991ac9d6)

```text
adaptations susvisées jusqu’à l’obtention de ce permis), le GRD a le droit, après une mise en
demeure communiquée à la CWaPE, de suspendre l’alimentation à la fin du délai prévu par cette
mise en demeure.
Le GRD peut exiger de l’URD qu’il prenne, à ses frais, toutes les mesures nécessaires pour éviter
que le fonctionnement de ses installations ait des influences néfastes sur le fonctionnement du
réseau ou envers d’autres URD. L’influence néfaste susvisée s’entend de situations qui trouvent leurs
origines dans les installations de l’URD et qui peuvent influencer la sécurité ou la fiabilité du réseau
de distribution et de situations susceptibles de créer un risque tant pour le bon fonctionnement du
réseau que pour la sécurité des personnes ou des biens. A défaut, pour l’URD, de respecter les
règles applicables endéans les délais impartis par le GRD (au maximum six mois, ce délai étant
interrompu à partir de la demande d’un permis nécessaire à la réalisation des adaptations susvisées
jusqu’à l’obtention de ce permis), le GRD a le droit de mettre le raccordement hors service afin de
garantir le bon fonctionnement du réseau.
Tout raccordement ou toute installation d’un URD qui ne serait pas conforme aux prescriptions du
GRD et qui occasionne ainsi des dommages ou des nuisances au réseau du GRD ou à un ou
plusieurs autre(s) URD, devra être mis en conformité par l’URD, à ses frais, dans le cadre et suivant
les modalités prévues à l’art. IV. IV.c, IV.j. ou V.b.. Le GRD ne peut en aucun cas être tenu
responsable des dommages causés à d’autres URD ou à des tiers durant le délai prévu à l’art. IV.c,
IV.j. ou V.b. augmenté du délai entre la demande d’un permis nécessaire à la réalisation des
adaptations susvisées jusqu’à l’obtention de ce permis, ou si, à l’issue de ce délai, augmenté du délai
```

### ores-gas-connection-regulation-2014 p-01da4f17471b764394106792 (cited by lk-4f827445-cfa9-46ce-909d-e12d940fecfd, lk-96a8df1d-c5e7-4b58-8454-b301991ac9d6)

```text
entre la demande d’un permis nécessaire à la réalisation des adaptations susvisées jusqu’à
l’obtention de ce permis la mise en conformité des installations n’est toujours pas réalisée. Dans le
cas où il déciderait d’indemniser les dommages invoqués il sera subrogé dans les droits des tiers
lésés envers l’auteur des dommages.
III.c.5. Mise à disposition d’un espace ou local, percée du mur
Dans le cadre des prescriptions du R.T. GAZ, le GRD a le droit de disposer d’un ou de plusieurs
espaces/locaux ou endroits, dans l’immeuble du propriétaire ou occupé par l’URD, jugé(s) par lui
convenable(s) pour y regrouper les dispositifs de comptage, les autres appareillages de
raccordement et, le cas échéant, des installations de détente.
L’étendue et l’emplacement de cet espace sont déterminés en concertation, en tenant compte de
l’intérêt de l’URD d’obtenir le bénéfice d’un raccordement standard gratuit et dans le respect du
règlement de raccordement.
L’obligation dans le chef du propriétaire ou de l’URD de mettre à disposition pareil local ou
emplacement est gratuite pour le GRD si les installations du GRD ne desservent que l’immeuble
concerné ainsi que ses annexes éventuelles.
Si nécessaire, et sur demande du GRD ou de l’URD,une convention particulière (mise à disposition
gratuite, cession,bail emphytéotique, servitude(s)….) formalisera la mise à disposition d’un local ou
d’un espace ad hoc. A la demande du GRD ou de l’URD cette convention fera l’objet d’un acte
authentique qui devra être dressé avant l’exécution des travaux du GRD dans l’immeuble ou sur le
terrain concerné.
```

### ores-gas-connection-regulation-2014 p-58a6bc8b1d19e2083b736af4 (context by lk-4f827445-cfa9-46ce-909d-e12d940fecfd, lk-816967d6-a455-4e38-bfe9-3ccab751dbcf, lk-96a8df1d-c5e7-4b58-8454-b301991ac9d6)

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

### walloon-gas-distribution-technical-regulation-2007 p-b44412462777644604ebd23b (context by lk-4f827445-cfa9-46ce-909d-e12d940fecfd, lk-96a8df1d-c5e7-4b58-8454-b301991ac9d6)

```text
Art. 61.
```

### walloon-gas-distribution-technical-regulation-2007 p-2491b7580082840cc68759d6 (cited by lk-4f827445-cfa9-46ce-909d-e12d940fecfd, lk-96a8df1d-c5e7-4b58-8454-b301991ac9d6)

```text
§1er. Afin d'installer le dispositif de comptage et, éventuellement, d'autres appareils reliés à l'ouvrage de raccordement, l'URD met à disposition du GRD une partie de mur ou un espace (éventuellement un terrain) de dimensions appropriées. L'étendue et l'emplacement de cet espace sont déterminés en concertation, en tenant compte de l'intérêt de l'URD d'obtenir le bénéfice d'un raccordement standard gratuit.
```

### walloon-gas-distribution-technical-regulation-2007 p-423f15af7c1bf536cb4432be (context by lk-4f827445-cfa9-46ce-909d-e12d940fecfd, lk-96a8df1d-c5e7-4b58-8454-b301991ac9d6)

```text
§2. L'URD veille à ce que l'étanchéité à l'eau et au gaz des murs traversés par l'ouvrage de raccordement, à l'exception des ouvertures de portes, fenêtres, soupiraux et de ventilation soit en tout temps conforme aux règles de l'art.
```

### ores-gas-connection-regulation-2014 p-8e71fdaee0dc722a1a8afc69 (context by lk-4f827445-cfa9-46ce-909d-e12d940fecfd, lk-79adeec6-10f4-49f1-a575-19782ab48daa, lk-7ed94721-551a-4644-9199-65122ff456a7)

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

### ores-gas-connection-regulation-2014 p-afcd98fd8fa896f903c85aaa (cited by lk-4f827445-cfa9-46ce-909d-e12d940fecfd, lk-79adeec6-10f4-49f1-a575-19782ab48daa, lk-7ed94721-551a-4644-9199-65122ff456a7)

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

### ores-gas-connection-regulation-2014 p-7e627905c13a74907da494c3 (context by lk-4f827445-cfa9-46ce-909d-e12d940fecfd, lk-79adeec6-10f4-49f1-a575-19782ab48daa, lk-7ed94721-551a-4644-9199-65122ff456a7)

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

### ores-gas-connection-regulation-2014 p-a32d53d3926363ec8b9cebb5 (cited by lk-5161040a-ac13-4d4e-b555-9e05d5563eb5, lk-9d5fef5e-245c-4f1e-b08f-72f0dffddf23)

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

### ores-gas-connection-regulation-2014 p-cdeeb8fae935f7906e796052 (cited by lk-5161040a-ac13-4d4e-b555-9e05d5563eb5, lk-9d5fef5e-245c-4f1e-b08f-72f0dffddf23)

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

### walloon-gas-distribution-technical-regulation-2007 p-f241f212ee9582b37e1add1f (context by lk-5161040a-ac13-4d4e-b555-9e05d5563eb5, lk-9d5fef5e-245c-4f1e-b08f-72f0dffddf23)

```text
Art. 55.
```

### walloon-gas-distribution-technical-regulation-2007 p-37703ac9ca0e77655c627255 (cited by lk-5161040a-ac13-4d4e-b555-9e05d5563eb5, lk-9d5fef5e-245c-4f1e-b08f-72f0dffddf23)

```text
§1er. Seul le GRD est autorisé à effectuer des interventions et/ou manoeuvres sur l'ouvrage de raccordement.
```

### walloon-gas-distribution-technical-regulation-2007 p-8b9cb10c362bbe7458cebd37 (context by lk-5161040a-ac13-4d4e-b555-9e05d5563eb5, lk-9d5fef5e-245c-4f1e-b08f-72f0dffddf23)

```text
§2. Sous réserve de dispositions légales ou réglementaires relatives aux obligations de service public, si les interventions et/ou les manoeuvres (notamment de mise en ou hors service) s'effectuent à la demande de l'URD, les frais de ces interventions et manoeuvres peuvent être portées à charge de l'URD.
```

### walloon-gas-distribution-technical-regulation-2007 p-9974e3e7ecefdd9e15fe4f86 (cited by lk-5161040a-ac13-4d4e-b555-9e05d5563eb5)

```text
§3. Par dérogation au §1er, l'URD ou la personne déléguée à cette fin par lui, peut toutefois, en respectant toutes les mesures de précaution requises relatives à la sécurité, actionner le robinet situé directement en amont de son point d'accès, à l'exception cependant du cas où des scellés ont été posés ou d'une autre contre-indication émanant du GRD. Le contrat de raccordement établi sur base du présent R.T.GAZ peut comporter des dispositions particulières dérogeant au présent article.
```

### walloon-gas-distribution-technical-regulation-2007 p-fe3b92f504ac68991c54cb1c (context by lk-5161040a-ac13-4d4e-b555-9e05d5563eb5)

```text
§4. Si une interruption de l'alimentation en gaz naturel survient à la suite d'un incident ou d'une situation d'urgence ou en raison de l'action d'un appareil de sécurité sur le réseau, le rétablissement de l'alimentation en gaz naturel ne peut être effectué que par le GRD.
```

### ores-gas-connection-regulation-2014 p-101938e5380559684cc1b6c2 (context by lk-78c3322e-097e-4ac1-9d51-634bbbf68112, lk-96a8df1d-c5e7-4b58-8454-b301991ac9d6)

```text
partiellement ou totalement sur le domaine privé qu’il a en propriété ou en jouissance.
Le délai de préavis ne commence à courir que le premier jour du mois qui suit l’envoi du courrier
recommandé, la date de la poste faisant foi.
Chacune des parties peut résilier immédiatement, sans préavis ni indemnités, le contrat, par l’envoi
d’une lettre recommandée, en cas de faute lourde ou de négligence grave de l’autre partie s’il n’a pas
été remédié à cette situation dans un délai de 1 mois suivant une mise en demeure formelle adressée
à la partie en défaut. Ladite mise en demeure formelle mentionnera la faute lourde ou la négligence
qui a été commise et précisera que le contrat sera résilié à moins qu’il ne soit remédié à la faute ou
négligence commise ou à moins que la partie mise en défaut soit de bonne foi et ait pris toutes les
mesures utiles afin de remédier à la faute ou négligence en question dans le délai d’un mois précisé
ci-avant. Les frais de déconnexion du réseau seront mis à charge de la partie défaillante. Le délai de
préavis est cependant de 6 mois en cas de préavis émanant d’un URD qui utilise exclusivement pour
son compte le branchement sis partiellement ou totalement sur le domaine privé qu’il a en propriété
ou en jouissance, et il est de 12 mois pour l’URD qui n’utilise pas exclusivement pour son compte le
branchement sis partiellement ou totalement sur le domaine privé qu’il a en propriété ou en
jouissance.
Constituent notamment des fautes lourdes : toute infraction sanctionnée pénalement (tels le vol, le
détournement de fonds, le détournement de gaz, le manquement aux obligations d’information et de
communication décrites dans le présent Règlement, le manquement aux obligations de
confidentialité, le manquement aux exigences minimales de sécurité pour les personnes et les biens,
```

### ores-gas-connection-regulation-2014 p-c5d4c5c2af0631f5aeed6dbb (cited by lk-78c3322e-097e-4ac1-9d51-634bbbf68112, lk-7ed94721-551a-4644-9199-65122ff456a7, lk-816967d6-a455-4e38-bfe9-3ccab751dbcf, lk-96a8df1d-c5e7-4b58-8454-b301991ac9d6)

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

### ores-gas-connection-regulation-2014 p-d0d127b90871b35f057e8c1f (cited by lk-78c3322e-097e-4ac1-9d51-634bbbf68112, lk-7ed94721-551a-4644-9199-65122ff456a7, lk-816967d6-a455-4e38-bfe9-3ccab751dbcf, lk-96a8df1d-c5e7-4b58-8454-b301991ac9d6)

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

### ores-gas-connection-regulation-2014 p-48d5d9316f031b5fc9717540 (context by lk-79adeec6-10f4-49f1-a575-19782ab48daa)

```text
savoir qui réalisera les essais) et la planification à suivre. Il avertit les Parties qui, selon lui, sont
concernées par les essais demandés.
Lorsque le GRD soupçonne que l’installation du raccordement ou qu’une installation de l’URD n’est
pas conforme au présent Règlement ou au R.T. GAZ, ou lorsqu’il estime qu’un raccordement ou une
installation de l’URD peut nuire à la sécurité, à la fiabilité ou à l’efficacité du réseau ou nuire à une
autre partie, il peut faire procéder à des essais ou obtenir de l’URD qu’il effectue ces essais,
moyennant une notification préalable aux Parties concernées par ces essais, excepté en cas
d’urgence. Le GRD et l’URD se concerteront quant aux essais à effectuer, quant à la procédure et à
la planification à suivre et quant aux moyens à y consacrer. A défaut d’accord entre ces derniers, le
GRD décide de procéder aux essais selon ses prescriptions raisonnables et non discriminatoires. La
notification préalable et la concertation ne sont pas d’application en cas d’urgence. En cas d’incident,
l’URD veillera à ce que le droit d’accès du GRD puisse effectivement et immédiatement être exercé.
Le GRD qui effectue, ou qui assiste à des essais sur les installations d’un URD, se conformera aux
prescriptions de sécurité éventuelles de cet URD applicables aux personnes et aux biens. Avant
l’accomplissement d’essais sur ses installations, l’URD est tenu de communiquer ses prescriptions de
sécurité éventuellement applicables aux personnes, aux biens et aux préposés du GRD qui effectuent
ou assistent auxdits essais. A défaut pour l’URD de communiquer lesdites prescriptions, le GRD
utilisera ses propres prescriptions de sécurité applicables aux personnes et aux biens.
Dans le mois qui suit les essais effectués par ou sur ordre du GRD, celui-ci transmet un rapport aux
Parties concernées pour autant que les données contenues dans ce rapport ne soient pas
```

### ores-gas-connection-regulation-2014 p-30601f05a5444b8100abacbe (cited by lk-79adeec6-10f4-49f1-a575-19782ab48daa)

```text
confidentielles. Si les essais démontrent qu’une installation ne répond pas aux exigences du R.T.
GAZ, ou ne répond pas aux exigences du présent règlement, le GRD met en demeure l’URD de
procéder, suivant le prescrit du présent règlement, à ses frais et dans un délai de deux mois, aux
modifications et adaptations nécessaires. Le cas échéant, si l’URD n’a pas accompli les modifications
requises, le GRD pourra les réaliser au nom et à charge de ce dernier. Les frais des essais qui ont
révélé l’infraction ainsi que les frais des nouveaux essais qui seront accomplis pour vérifier les
modifications apportées à l’installation, sont à charge de l’URD. Dans les autres cas, les frais des
essais sont supportés par la Partie qui les a demandés.
IV.k. Accès des personnes aux installations de raccordement
L’URD s’engage à assurer l’accès aisé, à tout moment, à ses installations et au raccordement (en ce
compris le dispositif de comptage) au profit du GRD et de ses préposés, même sur simple demande
verbale, afin de lui permettre d’accomplir des manœuvres d’exploitation, d’exercer son droit de
contrôle et d’exécuter en général ses obligations.
Si, pour une raison quelconque, le GRD ne peut accéder à une installation afin d’y exécuter une
intervention, il facturera directement à l’URD ou au propriétaire de l’immeuble concerné tous les coûts
relatifs à la couverture du préjudice qui en découle.
En vue de garantir au GRD les facilités requises pour qu’il puisse intervenir efficacement sur les
installations concernées, l’URD est tenu de consulter le GRD et de suivre son avis au sujet de travaux
ou de construction(s) qui devraient être effectués à proximité immédiate des canalisations afin de
trouver une solution acceptable pour les deux Parties en ce qui concerne la sécurité et le bon
```

### ores-gas-connection-regulation-2014 p-3b4f7d75ce1f7df4ec20826b (context by lk-79adeec6-10f4-49f1-a575-19782ab48daa)

```text
fonctionnement du raccordement. L’URD s’engage à supporter les coûts afférant à ces modifications
du raccordement.
Dans le cas d’installations de raccordement comportant des cabines ou coffrets de détente se
trouvant dans des établissements industriels, le barillet et les clefs d'accès sont mis à la disposition
des parties suivant les prescriptions du GRD.
Le GRD ne pourra en aucun cas être tenu responsable de l’aggravation des dommages au
raccordement ou de l’aggravation des dommages résultant de toute défectuosité de fonctionnement,
d’anomalie, de perturbations du raccordement (en ce compris le dispositif de comptage) qui découle
d’une limitation de l’accès à ses installations
Si, pour des raisons imputables au propriétaire du fonds ou à l’URD, la partie du raccordement ou des
installations sises sur son terrain devient inaccessible, le GRD peut, après mise en demeure du
propriétaire ou de l’URD, interrompre l’accès.
Au cas où l’accès aux installations de l’URD est soumis à des procédures d’accès et de sécurité
spécifiques, celles-ci doivent être préalablement communiquées au GRD. A défaut, le GRD
appliquera ses propres prescriptions en matière de sécurité applicables aux personnes et aux biens.
Le GRD peut, à tout moment, s’assurer du respect des dispositions légales ainsi que du respect de
ses propres prescriptions à l’égard de ses installations auxquelles ses préposés ont accès dans le
cadre de l’exercice de sa mission d’exploitation. Il communiquera ses remarques par écrit à l’URD.
Même en cas d’incident, l’URD veillera à ce que le droit d’accès du GRD puisse effectivement et
immédiatement être exercé.
```

### walloon-gas-distribution-technical-regulation-2007 p-404809cd50f6aa86f21300a6 (context by lk-79adeec6-10f4-49f1-a575-19782ab48daa)

```text
§1er. L'accès à tout bien mobilier ou immobilier sur lequel le GRD possède le droit de propriété ou de jouissance s'effectue à tout moment conformément à la procédure d'accès et aux prescrits de sécurité du GRD et moyennant son accord explicite préalable.
```

### walloon-gas-distribution-technical-regulation-2007 p-becc2f06f23ac5612d6ba6b3 (cited by lk-79adeec6-10f4-49f1-a575-19782ab48daa)

```text
§2. Le GRD a le droit d'accéder à toutes les installations sur lesquelles il possède le droit de propriété ou de jouissance et qui se trouvent sur le site de l'URD. L'URD veille à ce que le GRD y ait un accès permanent ou prend les mesures nécessaires pour le lui donner immédiatement et en tout temps sur simple requête verbale d'un délégué qualifié du GRD.
```

### walloon-gas-distribution-technical-regulation-2007 p-6c6ac840b312bb23950c12b3 (context by lk-79adeec6-10f4-49f1-a575-19782ab48daa)

```text
§3. Si l'accès à un bien mobilier ou immobilier du GRD est subordonné à des procédures d'accès spécifiques et à des prescriptions de sécurité en vigueur chez l'URD, ce dernier doit en informer préalablement et par écrit le GRD qui est tenu de s'y conformer. A défaut, le GRD suit ses propres prescriptions de sécurité.
Section 4.3
Modalités particulières relatives aux installations faisant fonctionnellement partie du réseau de distribution
```

### walloon-gas-distribution-technical-regulation-2007 p-52c2b1df27bd60b447f7e0c5 (context by lk-79adeec6-10f4-49f1-a575-19782ab48daa)

```text
§2. Lorsque la sécurité et la fiabilité du réseau nécessitent une intervention rapide, le GRD est en droit de mettre en demeure l'URD d'accepter les travaux de remédiation nécessaires ainsi que les délais d'exécution. Cette mise en demeure se fait par voie de courrier recommandé.
```

### walloon-gas-distribution-technical-regulation-2007 p-24e01ee4c578d8e5093daab7 (cited by lk-79adeec6-10f4-49f1-a575-19782ab48daa)

```text
§3. L'URD reconnaît au GRD le droit d'accéder à ses installations, même en cours d'utilisation, lorsque des raisons de sécurité, d'exploitation ou de gestion du réseau l'exigent.
```

### walloon-gas-distribution-technical-regulation-2007 p-921ddff437c66a860408721f (context by lk-79adeec6-10f4-49f1-a575-19782ab48daa)

```text
§4. En cas de refus manifeste de la part de l'URD de se conformer aux dispositions des §2 et §3, le GRD peut interrompre l'accès de l'URD à son réseau, conformément aux dispositions de l'article 131 du présent R.T.GAZ.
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

### ores-gas-connection-regulation-2014 p-ff3a578d47db1e14c5b70071 (context by lk-816967d6-a455-4e38-bfe9-3ccab751dbcf, lk-9d5fef5e-245c-4f1e-b08f-72f0dffddf23)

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

### walloon-gas-distribution-technical-regulation-2007 p-73ae1666cb4de4b20f89dbd5 (context by lk-96a8df1d-c5e7-4b58-8454-b301991ac9d6)

```text
§2. Le raccordement non simple est un raccordement pour lequel un ou plusieurs critères énoncés au §1er n'est pas rencontré.
```

### walloon-gas-distribution-technical-regulation-2007 p-66cba9f02b5d2d5036e6ef8c (cited by lk-96a8df1d-c5e7-4b58-8454-b301991ac9d6)

```text
Art. 51.
Le raccordement standard visé à l'article 32, 3°, c du décret correspond à la mise en place complète d'un ouvrage de raccordement qui répond aux conditions suivantes:
1. la distance entre le point d'accès de l'URD demandé et le point de raccordement est de maximum 8 mètres;
2. la capacité de raccordement demandée est inférieure ou égale à 10 m³(n) par heure;
3. la pression de fourniture demandée est comprise entre 21 et 25 mbar;
4. l'ouvrage de raccordement est mis en service dans les douze mois qui suivent sa mise en place.
Section 1.3
Prescriptions techniques générales
```

### walloon-gas-distribution-technical-regulation-2007 p-00e121b322924682e8deada5 (context by lk-96a8df1d-c5e7-4b58-8454-b301991ac9d6)

```text
Art. 52.
Tout ouvrage de raccordement doit satisfaire aux normes, règlements et prescriptions relatifs aux installations de gaz et qui leur sont applicables.
```

### walloon-gas-distribution-technical-regulation-2007 p-5f097187cb8879c0e15ce814 (context by lk-96a8df1d-c5e7-4b58-8454-b301991ac9d6)

```text
§2. Les frais de l'enlèvement d'un ouvrage de raccordement, de même que les frais pour la remise en pristin état des locaux, voies privées et terrains, sont à charge du propriétaire du bien concerné.
```

### walloon-gas-distribution-technical-regulation-2007 p-74f05af0f3e377ebee5f36d2 (cited by lk-96a8df1d-c5e7-4b58-8454-b301991ac9d6)

```text
§3. Le remplacement d'un ouvrage de raccordement à la demande d'un URD ou du propriétaire du bien desservi ne peut être considéré comme un raccordement standard.
```

### walloon-gas-distribution-technical-regulation-2007 p-b0afa9950980672f9e32cb76 (context by lk-96a8df1d-c5e7-4b58-8454-b301991ac9d6)

```text
Art. 107.
Le GRD a le droit, dans la limite des conditions générales visées à l'article 15 et à condition de prévenir et d'entendre au préalable l'URD ou le propriétaire du bien concerné, d'enlever ou de déconnecter, tout ouvrage de raccordement qui n'est plus utilisé depuis plus d'un an. Si l'URD ou le propriétaire du bien concerné souhaite conserver cet ouvrage de raccordement pour la réalisation de projets à l'étude, il participe aux frais d'entretien selon des modalités à convenir avec le GRD.
Section 3.4
Transfert de propriété ou d'usage
```

### ores-gas-connection-regulation-2014 p-2659f5d527a56564ad27c875 (context by lk-9d5fef5e-245c-4f1e-b08f-72f0dffddf23)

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

### walloon-gas-distribution-technical-regulation-2007 p-650e816b6a5aaa33b02ff89f (context by lk-9d5fef5e-245c-4f1e-b08f-72f0dffddf23)

```text
Art. 4.
```

### walloon-gas-distribution-technical-regulation-2007 p-c07cdba1fc5b7e034cf8d58d (cited by lk-9d5fef5e-245c-4f1e-b08f-72f0dffddf23)

```text
§1er. Dans la zone pour laquelle il est désigné, le GRD exécute les tâches et obligations qui lui incombent en vertu du décret et de ses arrêtés d'exécution. Il assure la distribution du gaz, surveille et maintient son réseau de distribution et, si besoin, rétablit la sécurité, la fiabilité et l'efficacité dudit réseau. Il est le seul habilité, éventuellement par voie de sous-traitance mais sous son entière responsabilité, à installer, étendre, modifier, renforcer, mettre hors service, enlever, déplacer, réparer, entretenir et exploiter son réseau de distribution et notamment les ouvrages de raccordement qu'il comprend.
```

### walloon-gas-distribution-technical-regulation-2007 p-4d9d4addaf3f4218f7018b58 (context by lk-9d5fef5e-245c-4f1e-b08f-72f0dffddf23)

```text
§2. Le GRD définit et se dote des moyens nécessaires et proportionnés à la bonne exécution de ses missions. Il met en oeuvre tous les moyens adéquats que les utilisateurs du réseau sont en droit d'attendre de lui et qui peuvent, en tenant compte de la situation particulière, être raisonnablement obtenus.
```

### ores-gas-connection-regulation-2014 p-b6100e79692c5415cc8ad4e2 (context by lk-b5cdabd4-75a3-4ff2-94ce-05bf964227f4)

```text
IX. TARIFICATION, FACTURATION ET PAIEMENTS
IX.a. Tarification
Les tarifs d’utilisation du réseau et des services auxiliaires appliqués par les GRD sont les tarifs
approuvés, ou le cas échéant imposés par la CREG, en application de l’A.R. du 2 septembre 2008
relatif aux règles en matière de fixation et de contrôle du revenu total et de la marge bénéficiaire
équitable, de la structure tarifaire générale, du solde entre les coûts et les recettes et des principes de
base et procédures en matière de proposition et d’approbation des tarifs, du rapport et de la maîtrise
des coûts par les gestionnaires des réseaux de distribution de gaz naturel. En vertu des articles 10 et
suivants de cet Arrêté Royal, il s’agit des tarifs périodiques relatifs au raccordement, des tarifs pour
l’utilisation du réseau et des tarifs pour les services auxiliaires.
L’URD déclare avoir pris connaissance des coûts uniques et périodiques liés au raccordement, ainsi
que des tarifs d’utilisation du réseau et des services auxiliaires.
La Taxe sur la valeur ajoutée (T.V.A) n’est pas incluse dans les tarifs de raccordement. La T.V.A.
s’additionne aux prix du tarif et est intégralement à charge de l’URD. L’URD est considéré avoir pris
connaissance des Tarifs applicables.
Lorsque des interventions et/ou des manœuvres ont lieu à la demande de l’URD ou lorsque ces
interventions trouvent leur origine dans les installations propres à l’URD, les frais et les coûts de ces
interventions et/ou manœuvres sont à charge de ce dernier comme coûts uniques.
Sont totalement à charge de l’URD: les nouveaux impôts directs ou indirects ou taxes de quelque
nature que ce soit, la T.V.A., les augmentations ou indexations d’autres taxes existantes, les
```

### ores-gas-connection-regulation-2014 p-6960a1cbd78d5d3a2991f1ec (cited by lk-b5cdabd4-75a3-4ff2-94ce-05bf964227f4)

```text
rétributions imposées par une instance publique compétente qui se rapportent au raccordement au
réseau de distribution.
Tous les coûts résultant de l’utilisation du réseau sont périodiquement portés en compte par le biais
du contrat d’accès qui est conclu entre le Fournisseur et le GRD en vue du raccordement. De même
les coûts du renouvellement d’un raccordement arrivé en fin de vie sont également compris dans le
tarif d’acheminement - en ce qui concerne la partie dont le GRD est propriétaire - pour autant que ce
remplacement ne soit pas prétexte à un renforcement ni à une modification du tracé de raccordement
demandé par l’URD. Si tel était le cas, une intervention serait facturée à l’URD.
En cas d’annulation d’une demande de travail par l’URD, celui-ci est néanmoins redevable des frais
internes et externes engagés par le GRD avec un minimum de 5 % du montant de l’offre. Dès lors,
une note de crédit sera établie en faveur de l’URD.
IX.b. Facturation
Les coûts d’investissement liés au raccordement ainsi que les autres coûts repris dans un tarif à
caractère unique feront l’objet d’une facturation unique ou récurrente annuelle émanant du GRD.
La facturation est établie sur base du montant de l’offre et des suppléments éventuels et est envoyée
à l’URD ou son mandataire.
IX.c. Délai et modalités de paiement
A défaut de modalités particulières prévues dans l’offre, l’URD ou son mandataire s’engage à verser
la totalité du montant prévu dans l’offre avant réalisation des travaux de raccordement.
Sauf lorsque le paiement du raccordement équivaut commande d’un raccordement, le raccordement
```

### ores-gas-connection-regulation-2014 p-2b1a42446c288b18d374092c (context by lk-b5cdabd4-75a3-4ff2-94ce-05bf964227f4)

```text
ne pourra être mis en service ou maintenu en service qu’après le paiement intégral des factures y
afférentes.
Toute facture du GRD autre que celle concernant le raccordement doit être payée dans les 15 jours à
dater de la date de sa réception. Dans ce délai, le compte bancaire du gestionnaire du réseau doit
être crédité en Euro.
IX.d. Intérêts moratoires
Dans les limites de l’applicabilité ratione personae de la loi du 2 août 2002 concernant la lutte contre
le retard de paiement dans les transactions commerciales ,tout retard de paiement entraîne
l'exigibilité d'intérêts de retard calculés sur la base de cette loi et conformément à l'article 5 de cette
loi prorata temporis au nombre de jours depuis la date ultime de paiement de la facture jusqu’au
moment où le paiement total aura été encaissé. La prise en compte d’intérêts de retard se fonde
simplement sur le non-paiement et ne nécessite pas d’avertissement ou de mise en demeure.
Les frais réels de recouvrement seront portés en charge du Détenteur d’accès, conformément au
prescrit de l'article 6 de la loi du 2 août 2002 précitée, ainsi que les coûts liés à la suspension de
l’accès au réseau (en raison du non-paiement) et d’un nouvel accès au réseau de distribution et tous
les autres coûts résultant du défaut de paiement.
IX.e. Retard de paiement et interruption du raccordement
Après avoir pris un contact avec l’URD, le GRD a le droit d’interrompre le raccordement en cas de
non-paiement des montants principaux, des intérêts ou autres coûts éventuels stipulés dans le
présent document, 15 jours après la date d’expédition d’une mise en demeure notifiée par voie
```

