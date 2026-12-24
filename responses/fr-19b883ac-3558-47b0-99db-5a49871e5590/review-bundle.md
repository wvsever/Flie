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
  "seconds": 12.0,
  "detail": "run by the remote factory executor at 402baf6cb1618b4cbc48c44c93df2c6158e8b4ce"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.6,
  "detail": "run by the remote factory executor at 402baf6cb1618b4cbc48c44c93df2c6158e8b4ce"
 }
]
```

## lk-3228140e-b2b6-415b-91e0-36b355e56ede

- inputSha256: `ec25b897a2a1e7f41d8e96aaedcaf3d352c048c150a51d8f8b82998341e8966f`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-50ecfa17794aec7337e7f871 (context), ghent-infrastructure-works-regulation-2021/p-58061a16b7c2c842845af468 (cited), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3228140e-b2b6-415b-91e0-36b355e56ede","kind":"deadline","title":"Ghent NINF regulation, art. 67, second to fourth paragraphs (chapter III): repeated breaches of chapter III or of other provisions of the regulation may lead to amendment, suspension or revocation of an annual authorisation by reasoned decision of the college; suspension or revocation only after a notice of default by registered letter with e-mail copy and consideration of the holder's defence if filed in time, which must reach the IPR in writing or electronically at the latest 30 calendar days after the (postal) date of the notice, the holder bearing the burden of proving timely filing","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-58061a16b7c2c842845af468","quote":"Onverminderd de toepassing van andere maatregelen of sancties binnen de bevoegdheden\nvan de Stad Gent, kunnen herhaalde inbreuken op onderhavig hoofdstuk aanleiding geven\ntot een wijziging, schorsing of opheffing van de jaartoelating op basis van een gemotiveerd\nbesluit van het college van burgemeester en schepenen.\nDe wijziging, schorsing of opheffing van de jaartoelating kan op basis van een gemotiveerd\nbesluit van het college van burgemeester en schepenen ook toegepast worden in geval van\nherhaalde inbreuken op andere bepalingen van dit reglement."},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-58061a16b7c2c842845af468","quote":"Het college van burgemeester van schepenen kan enkel beslissen over de schorsing of\nopheffing van een jaartoelating na ingebrekestelling van de houder van de jaartoelating en\nkennisname van diens verweer, voor zover dit tijdig is ingediend. De ingebrekestelling gebeurt\nper aangetekend schrijven met e-mail kopie. Het verweer moet uiterlijk 30 kalenderdagen na\n(post)datum van de ingebrekestelling via schriftelijke of elektronische weg overgemaakt\nworden aan de bevoegde dienst (IPR). De bewijslast voor de tijdige indiening van het verweer\nna ingebrekestelling ligt bij de houder van de jaartoelating."},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating\nvoor bepaalde nuts- en infrastructuurwerken en signalisatie). Het college van burgemeester en\nschepenen bepaalt wanneer dit hoofdstuk in werking treedt en kan hierbij overgangsbepalingen\nvaststellen"}],"actor":{"text":"The college of mayor and aldermen, which may amend, suspend or revoke an annual authorisation for repeated breaches, and the holder of the authorisation, which may file a defence before a suspension or revocation.","evidenceIds":["e1","e2"]},"action":{"text":"May file a defence, in writing or electronically, with the competent IPR service after a notice of default, and bears the burden of proving that it was filed in time.","evidenceIds":["e2"]},"conditions":[{"text":"Repeated breaches of chapter III, or of other provisions of the regulation, may lead to amendment, suspension or revocation of the authorisation by reasoned decision of the college, without prejudice to other measures or sanctions within the City's powers.","evidenceIds":["e1"]},{"text":"Suspension or revocation only after a notice of default sent by registered letter with an e-mail copy, and after taking note of the holder's defence if filed in time.","evidenceIds":["e2"]},{"text":"Chapter III enters into force on a date the college sets, possibly with transitional provisions (art. 69); that date is unknown.","evidenceIds":["e3"]}],"timing":[{"text":"Defence at the latest 30 calendar days after the (postal) date of the notice of default.","evidenceIds":["e2"]}],"limitations":["Source: City of Ghent, 'Reglement over nuts- en infrastructuurwerken in Gent (NINF-reglement)' (council 25 January 2021, published 28 January 2021), 56-page PDF archived with SHA-256 907f63f1…21d2, no version IDs. Art. 69: in force 1 April 2021 except chapter III (annual authorisation, arts. 62-67), which enters into force on a date set by the college of mayor and aldermen, which may also set transitional provisions; that decision is not in the copy, so whether and how chapter III applies on any given date is unknown. Later amendments of the regulation were not checked.","Research only, not legal advice. Chapter III concerns annual authorisations for network operators, utility companies, public services and their contractors; Flie builds no rule from it.","The fourth paragraph of art. 67 names suspension and revocation only; the text does not say whether an amendment for repeated breaches also requires the notice of default and defence. The amendment for poor fit (first paragraph) is in lk-6b5acf97-d15b-4b4e-8758-18c1699cfbd3. The text writes 'burgemeester van schepenen' in the fourth paragraph, as quoted.","LR5 improvement 2026-12-24: split from the compound record lk-56462e53-31b0-4239-975c-26c9e2bcf5c9, which a blind Opus final review (claude-w25-rev-a, package lp-11e38e08391e7b6ed14137f7) found joined two separately amendable rules of art. 67 with different triggers (amendment for poor fit, and measures for repeated breaches with the suspension and revocation procedure); this record states one of them. The original keeps its text and history.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-56462e53-31b0-4239-975c-26c9e2bcf5c9","evidenceIds":["e1","e2"],"note":"Atomic successor of the compound original, from the same archived text (art. 67, second to fourth paragraphs)."}]}
```

## lk-3b413f99-cbdc-4219-ae2a-7f0e73cb391e

- inputSha256: `4e8f4e3541f405c180a5fe152f000fded08e404355dd480c74fa48f817564e1b`
- dependencyDigests: `{}`
- passages: walloon-gas-distribution-technical-regulation-2007/p-37703ac9ca0e77655c627255 (context), walloon-gas-distribution-technical-regulation-2007/p-8b9cb10c362bbe7458cebd37 (cited), walloon-gas-distribution-technical-regulation-2007/p-9974e3e7ecefdd9e15fe4f86 (context), ores-gas-connection-regulation-2014/p-388df628274d6eee5a393b92 (context), ores-gas-connection-regulation-2014/p-949e43d6201a99e054e98adb (cited), ores-gas-connection-regulation-2014/p-a32d53d3926363ec8b9cebb5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3b413f99-cbdc-4219-ae2a-7f0e73cb391e","kind":"financial","title":"Cost of operator manoeuvres on a Walloon gas connection (ORES connections below 250 m³(n)/h): under the binding R.T. Gaz (Government decree of 12 July 2007) art. 55, § 2, subject to public-service-obligation rules, the costs of interventions and manoeuvres carried out at the network user's (URD) request may be charged to it; the ORES gas connection regulation (2014), section IV.d (operator conditions approved by CWaPE, not law), charges to the URD the manoeuvres by the distribution system operator (GRD) at its request or after an incident originating in its installations, while normal operating interventions at the GRD's initiative are not invoiced directly to the URD but form part of the network-use tariff","jurisdiction":"BE-WAL","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"walloon-gas-distribution-technical-regulation-2007","passageId":"p-8b9cb10c362bbe7458cebd37","quote":"Sous réserve de dispositions légales ou réglementaires relatives aux obligations de service public, si les interventions et/ou les manoeuvres (notamment de mise en ou hors service) s'effectuent à la demande de l'URD, les frais de ces interventions et manoeuvres peuvent être portées à charge de l'URD."},{"id":"e2","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-949e43d6201a99e054e98adb","quote":"Par contre les manœuvres réalisées par le GRD à la demande de l’URD ou à la suite d’un incident\ndont l’origine se trouve dans les installations de celui-ci sont à charge de ce dernier."},{"id":"e3","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-949e43d6201a99e054e98adb","quote":"Le coût des interventions d’exploitation normales réalisées sur le réseau à l'initiative du GRD n'est\npas facturé directement à l’URD mais fait partie du tarif d’utilisation du réseau."}],"actor":{"text":"The URD, as cost bearer, and the GRD, which may charge the costs.","evidenceIds":["e1","e2"]},"action":{"text":"The costs of interventions and manoeuvres (in particular putting into or out of service) carried out at the URD's request may be charged to the URD (R.T. Gaz art. 55, § 2).","evidenceIds":["e1"]},"conditions":[{"text":"Subject to legal or regulatory provisions on public service obligations (R.T. Gaz art. 55, § 2).","evidenceIds":["e1"]}],"quantities":[{"text":"ORES IV.d (operator condition): normal operating interventions on the network at the GRD's initiative are not invoiced directly to the URD but form part of the network-use tariff; manoeuvres by the GRD at the URD's request or after an incident originating in the URD's installations are charged to the URD.","evidenceIds":["e3","e2"]}],"limitations":["Source: ORES 'Règlement de raccordement au réseau de distribution gaz' for connection capacity below 250 m³(n)/h, as approved by the CWaPE management committee on 24 April 2014 (erratum 16 May 2014), archived PDF SHA-256 6dceb5d8…; Poppler text extraction. These are distribution-system-operator connection conditions approved by the Walloon regulator, not legislation; they are subordinate to the Walloon gas technical regulation (R.T. Gaz, AGW of 12 July 2007), which prevails in case of conflict.","In-force status not verified: the regulation says it may be adapted at any time with CWaPE approval and that a new version published on the ORES website replaces it; whether ORES still applies this 2014 text on 9 December 2026, and whether the 2007 R.T. Gaz has since been replaced, was not checked.","Binding text: the Walloon Government decree of 12 July 2007 on the technical regulation for gas distribution networks (R.T. Gaz), archived as walloon-gas-distribution-technical-regulation-2007 (Wallex web text, French); whether it includes every later amendment was not verified. The ORES regulation is subordinate to it; where the two differ, the R.T. Gaz text leads and the ORES wording is stated only as an operator condition.","'URD' (utilisateur du réseau de distribution) is the network user whose internal installation is connected, normally the building owner or occupant; a construction company is the URD only for its own premises and otherwise acts for the URD or owner, so the duties fall on the client unless the contract transfers them.","The ORES text says manoeuvres at the URD's request 'sont à charge' of the URD, whereas R.T. Gaz art. 55, § 2 says such costs 'peuvent être portées à charge de l'URD' (may be charged) and covers only interventions at the URD's request; the charging after an incident originating in the URD's installations comes from the operator text alone. No amount or tariff is stated in the quoted texts.","Related records: R.T. Gaz art. 55, § 2 with the connection regulation for 250 m³(n)/h or more is in lk-4e8201fb-5dcd-42b9-b2cd-bb3a4f49e8d0; this record adds the ORES conditions for connections below 250 m³(n)/h. The GRD-only manoeuvres rule (R.T. Gaz art. 55, §§ 1 and 3; ORES IV.d) for these connections is in lk-5161040a-ac13-4d4e-b555-9e05d5563eb5.","LR5 improvement 2026-12-24: split from lk-79756110-dc6d-4aab-846e-63a91da8e25e, which two blind Opus final reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-4460830e643c63252a6a0674) found joined this cost-allocation rule (R.T. Gaz art. 55, § 2; ORES IV.d cost sentences) with the GRD-only interventions and manoeuvres rule; this record states the cost rule only. Other successor: lk-5161040a-ac13-4d4e-b555-9e05d5563eb5. Quotations re-checked against the archived texts.","Research proposition only (PROPOSED, review null): not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-79756110-dc6d-4aab-846e-63a91da8e25e","evidenceIds":["e1","e2"],"note":"Atomic successor: cost of manoeuvres at the URD's request (R.T. Gaz art. 55, § 2; ORES IV.d)."}]}
```

## lk-44df486b-ec12-4a22-97fc-fa34f9162b75

- inputSha256: `138dafdcdc16bb1b56f1ea8885a7b27a6bd988996261558fbbc6ae7169da7694`
- dependencyDigests: `{}`
- passages: ores-gas-connection-regulation-2014/p-13cc891a98fd29f5359b73ee (context), ores-gas-connection-regulation-2014/p-388df628274d6eee5a393b92 (cited), ores-gas-connection-regulation-2014/p-949e43d6201a99e054e98adb (context), walloon-gas-distribution-technical-regulation-2007/p-020ddd37f2ca2a286248df8f (context), walloon-gas-distribution-technical-regulation-2007/p-aef29745394a5365abdde89c (cited), walloon-gas-distribution-technical-regulation-2007/p-f983fcf71024e6b5c5808a67 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-44df486b-ec12-4a22-97fc-fa34f9162b75","kind":"obligation","title":"Network user's or land owner's duty to keep a Walloon gas connection usable and accessible (ORES connections below 250 m³(n)/h): under the ORES gas connection regulation (2014), section IV.b (operator conditions approved by CWaPE, not law), for the connection works and any cables and pipes on its land and their route, the network user (URD) or the land owner must keep the installations concerned usable and must not do or allow any act likely to damage the connection works or make access to them technically or economically substantially more difficult; the binding R.T. Gaz (Government decree of 12 July 2007) art. 105 allows any change in or to the room holding the connection that affects its accessibility or visibility only in consultation with the distribution system operator (GRD), supervision of the connection always having to remain possible","jurisdiction":"BE-WAL","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-388df628274d6eee5a393b92","quote":"En ce qui concerne l’ouvrage de raccordement et des câbles et conduites éventuels sis sur son\nterrain et leur tracé, l’URD ou le propriétaire du fonds est tenu d’assurer le maintien utile des\ninstallations concernées et veille à ne pas poser ou ne pas autoriser d’acte susceptible\nd’endommager l’ouvrage de raccordement ou / d’en rendre l’accès techniquement ou\néconomiquement sensiblement plus difficile."},{"id":"e2","sourceId":"walloon-gas-distribution-technical-regulation-2007","passageId":"p-aef29745394a5365abdde89c","quote":"Toute modification dans ou au local dans lequel se trouve, même partiellement, le raccordement, qui a un effet sur l'accessibilité ou la visibilité du raccordement, ne peut être exécutée qu'en concertation avec le GRD. Une surveillance du raccordement doit toujours être possible."}],"actor":{"text":"The URD or the owner of the land on which the connection works, cables or pipes lie.","evidenceIds":["e1"]},"action":{"text":"Keeps the installations concerned usable and does not do or allow any act likely to damage the connection works or make access to them technically or economically substantially more difficult.","evidenceIds":["e1"]},"conditions":[{"text":"The duty covers the connection works and any cables and pipes on the URD's or owner's land and their route (ORES IV.b).","evidenceIds":["e1"]},{"text":"Binding rule (R.T. Gaz art. 105): any change in or to the room in which the connection is located, even partly, that affects the accessibility or visibility of the connection may be carried out only in consultation with the GRD; supervision of the connection must always remain possible.","evidenceIds":["e2"]}],"limitations":["Source: ORES 'Règlement de raccordement au réseau de distribution gaz' for connection capacity below 250 m³(n)/h, as approved by the CWaPE management committee on 24 April 2014 (erratum 16 May 2014), archived PDF SHA-256 6dceb5d8…; Poppler text extraction. These are distribution-system-operator connection conditions approved by the Walloon regulator, not legislation; they are subordinate to the Walloon gas technical regulation (R.T. Gaz, AGW of 12 July 2007), which prevails in case of conflict.","In-force status not verified: the regulation says it may be adapted at any time with CWaPE approval and that a new version published on the ORES website replaces it; whether ORES still applies this 2014 text on 9 December 2026, and whether the 2007 R.T. Gaz has since been replaced, was not checked.","Binding text: the Walloon Government decree of 12 July 2007 on the technical regulation for gas distribution networks (R.T. Gaz), archived as walloon-gas-distribution-technical-regulation-2007 (Wallex web text, French); whether it includes every later amendment was not verified. The ORES regulation is subordinate to it; where the two differ, the R.T. Gaz text leads and the ORES wording is stated only as an operator condition.","'URD' (utilisateur du réseau de distribution) is the network user whose internal installation is connected, normally the building owner or occupant; a construction company is the URD only for its own premises and otherwise acts for the URD or owner, so the duties fall on the client unless the contract transfers them.","R.T. Gaz art. 105 is stated for every Walloon gas distribution connection in lk-1e2de4d7-be16-4e36-955b-4cfac967c5d0, and the same rule as an ORES condition (IV.k) in lk-3878be20-9e02-496e-98b7-f290f1eb4c52; art. 105 does not name who must consult the GRD. ORES IV.k also requires the URD to ensure easy access at all times to its installations and the connection for the GRD (ORES IV.k, PDF page 16); that duty is not stated as a rule here.","For Flie: a renovation or excavation work order on private land with a gas connection could carry a note that access to the connection and meter must stay free and that changes to the meter room need prior consultation of the GRD; Flie must not mark the connection as safe.","Related records: the corresponding condition for connections of 250 m³(n)/h or more is in lk-2edc1442-057c-4a3e-9eeb-53c21fac4781; the prohibition on moving the GRD's equipment (ORES IV.f) is in lk-9d5fef5e-245c-4f1e-b08f-72f0dffddf23.","LR5 improvement 2026-12-24: split from lk-75d178c5-2899-409e-91f3-bbc8498bd678, which two blind Opus final reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-4460830e643c63252a6a0674) found joined the prohibition on moving the GRD's equipment with this separate positive duty of the URD or land owner (ORES IV.b); R.T. Gaz art. 105 added as binding context at the reviewers' request. Other successor: lk-9d5fef5e-245c-4f1e-b08f-72f0dffddf23. Quotations re-checked against the archived texts.","Research proposition only (PROPOSED, review null): not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-75d178c5-2899-409e-91f3-bbc8498bd678","evidenceIds":["e1"],"note":"Atomic successor: URD/land owner duty to keep the connection works usable and accessible (ORES IV.b)."}]}
```

## lk-5161040a-ac13-4d4e-b555-9e05d5563eb5

- inputSha256: `755ac631a2a0306af9644e79755cad45c0af4d46b9ddce5a7c4a94555580bccb`
- dependencyDigests: `{}`
- passages: ores-gas-connection-regulation-2014/p-388df628274d6eee5a393b92 (context), ores-gas-connection-regulation-2014/p-949e43d6201a99e054e98adb (cited), ores-gas-connection-regulation-2014/p-a32d53d3926363ec8b9cebb5 (cited), ores-gas-connection-regulation-2014/p-cdeeb8fae935f7906e796052 (context), walloon-gas-distribution-technical-regulation-2007/p-f241f212ee9582b37e1add1f (context), walloon-gas-distribution-technical-regulation-2007/p-37703ac9ca0e77655c627255 (cited), walloon-gas-distribution-technical-regulation-2007/p-8b9cb10c362bbe7458cebd37 (context), walloon-gas-distribution-technical-regulation-2007/p-9974e3e7ecefdd9e15fe4f86 (cited), walloon-gas-distribution-technical-regulation-2007/p-fe3b92f504ac68991c54cb1c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5161040a-ac13-4d4e-b555-9e05d5563eb5","kind":"prohibition","title":"Manoeuvres on a Walloon gas connection (ORES connections below 250 m³(n)/h): under the binding R.T. Gaz (Government decree of 12 July 2007) art. 55, only the distribution system operator (GRD) may carry out interventions and manoeuvres on the connection works (§ 1), and by derogation the network user (URD) or its delegate may, with all safety precautions, operate the tap directly upstream of its access point unless sealed or contra-indicated by the GRD, the connection contract being able to derogate (§ 3); the ORES gas connection regulation (2014), section IV.d (operator conditions approved by CWaPE, not law), also reserves connection manoeuvres, operation of the connection equipment and any outside valves to the GRD and lets the URD operate the valve in the metering device downstream of the meter","jurisdiction":"BE-WAL","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-949e43d6201a99e054e98adb","quote":"Seul le GRD est autorisé à effectuer des interventions et/ou manœuvres sur l’ouvrage de\nraccordement."},{"id":"e2","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-949e43d6201a99e054e98adb","quote":"Les manœuvres de connexion au réseau et d’exploitation des appareils constitutifs du raccordement\nrelèvent de la compétence exclusive du GRD. Les vannes extérieures éventuelles ne peuvent être\nmanœuvrées que par le GRD."},{"id":"e3","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-a32d53d3926363ec8b9cebb5","quote":"L’URD ou la personne déléguée à cette fin par lui, peut en respectant toutes les mesures de\nprécaution requises relatives à la sécurité, actionner la vanne, située dans le dispositif de comptage\nen aval du compteur à l’exception cependant du cas où des scellés ont été posés ou en cas de\ncontre-indication émanant du GRD."},{"id":"e4","sourceId":"walloon-gas-distribution-technical-regulation-2007","passageId":"p-37703ac9ca0e77655c627255","quote":"Seul le GRD est autorisé à effectuer des interventions et/ou manoeuvres sur l'ouvrage de raccordement."},{"id":"e5","sourceId":"walloon-gas-distribution-technical-regulation-2007","passageId":"p-9974e3e7ecefdd9e15fe4f86","quote":"Par dérogation au §1er, l'URD ou la personne déléguée à cette fin par lui, peut toutefois, en respectant toutes les mesures de précaution requises relatives à la sécurité, actionner le robinet situé directement en amont de son point d'accès, à l'exception cependant du cas où des scellés ont été posés ou d'une autre contre-indication émanant du GRD."},{"id":"e6","sourceId":"walloon-gas-distribution-technical-regulation-2007","passageId":"p-9974e3e7ecefdd9e15fe4f86","quote":"Le contrat de raccordement établi sur base du présent R.T.GAZ peut comporter des dispositions particulières dérogeant au présent article."}],"actor":{"text":"Anyone other than the GRD, in particular the URD, the building owner and contractors working for them.","evidenceIds":["e1","e4"]},"action":{"text":"May not carry out interventions or manoeuvres on the connection works, connection manoeuvres or operation of the connection equipment, nor operate any outside valves.","evidenceIds":["e1","e2","e4"]},"exceptions":[{"text":"R.T. Gaz art. 55, § 3: by derogation, the URD or a person it delegates may, observing all required safety precautions, operate the tap directly upstream of its access point, except where seals are fitted or the GRD has given another contra-indication; the connection contract may contain special provisions derogating from art. 55.","evidenceIds":["e5","e6"]},{"text":"ORES IV.d (operator condition): the URD or a person it delegates may, observing all safety precautions, operate the valve in the metering device downstream of the meter, except where seals are fitted or the GRD has given a contrary instruction.","evidenceIds":["e3"]}],"limitations":["Source: ORES 'Règlement de raccordement au réseau de distribution gaz' for connection capacity below 250 m³(n)/h, as approved by the CWaPE management committee on 24 April 2014 (erratum 16 May 2014), archived PDF SHA-256 6dceb5d8…; Poppler text extraction. These are distribution-system-operator connection conditions approved by the Walloon regulator, not legislation; they are subordinate to the Walloon gas technical regulation (R.T. Gaz, AGW of 12 July 2007), which prevails in case of conflict.","In-force status not verified: the regulation says it may be adapted at any time with CWaPE approval and that a new version published on the ORES website replaces it; whether ORES still applies this 2014 text on 9 December 2026, and whether the 2007 R.T. Gaz has since been replaced, was not checked.","Binding text: the Walloon Government decree of 12 July 2007 on the technical regulation for gas distribution networks (R.T. Gaz), archived as walloon-gas-distribution-technical-regulation-2007 (Wallex web text, French); whether it includes every later amendment was not verified. The ORES regulation is subordinate to it; where the two differ, the R.T. Gaz text leads and the ORES wording is stated only as an operator condition.","'URD' (utilisateur du réseau de distribution) is the network user whose internal installation is connected, normally the building owner or occupant; a construction company is the URD only for its own premises and otherwise acts for the URD or owner, so the duties fall on the client unless the contract transfers them.","The ORES valve ('la vanne, située dans le dispositif de comptage en aval du compteur') and the R.T. Gaz tap ('le robinet situé directement en amont de son point d'accès') are described differently; ORES section VIII.a/VIII.b (lk-44f094b9-b3a1-4bbb-849f-9d6c2153f951) also allows the URD to operate the valve directly upstream of its access point and to rearm the pressure regulator; the descriptions were not reconciled.","Same article, not stated as a rule here: R.T. Gaz art. 55, § 4 provides that where gas supply is interrupted following an incident, an emergency or the action of a safety device on the network, only the GRD may restore supply (passage p-fe3b92f504ac68991c54cb1c); the ORES counterpart (VIII.a-VIII.b) is in lk-44f094b9-b3a1-4bbb-849f-9d6c2153f951.","Related records: the cost of manoeuvres (R.T. Gaz art. 55, § 2; ORES IV.d) for these connections is in lk-3b413f99-cbdc-4219-ae2a-7f0e73cb391e; R.T. Gaz art. 55, §§ 1 and 3 with the connection regulation for 250 m³(n)/h or more is in lk-9e83eb20-f9b3-4f85-9beb-99658593e0e0; this record adds the ORES conditions for connections below 250 m³(n)/h.","LR5 improvement 2026-12-24: split from lk-79756110-dc6d-4aab-846e-63a91da8e25e, which two blind Opus final reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-4460830e643c63252a6a0674) found joined the GRD-only interventions and manoeuvres rule with a separate cost-allocation rule (R.T. Gaz art. 55, § 2; ORES IV.d cost sentences); this record states the prohibition with the R.T. Gaz art. 55, § 3 and ORES IV.d valve exceptions, and points to art. 55, § 4. Other successor: lk-3b413f99-cbdc-4219-ae2a-7f0e73cb391e. Quotations re-checked against the archived texts.","Research proposition only (PROPOSED, review null): not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-79756110-dc6d-4aab-846e-63a91da8e25e","evidenceIds":["e1","e4"],"note":"Atomic successor: GRD-only interventions and manoeuvres with the URD tap/valve exceptions (R.T. Gaz art. 55, §§ 1 and 3; ORES IV.d)."}]}
```

## lk-6b5acf97-d15b-4b4e-8758-18c1699cfbd3

- inputSha256: `81ea57d42e50eea5955f1e92c634920b9998a85fac4d7bc981a7eca48ed7bb66`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-50ecfa17794aec7337e7f871 (context), ghent-infrastructure-works-regulation-2021/p-58061a16b7c2c842845af468 (cited), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6b5acf97-d15b-4b4e-8758-18c1699cfbd3","kind":"reference","title":"Ghent NINF regulation, art. 67, first paragraph (chapter III): the college of mayor and aldermen may amend an annual authorisation by reasoned decision when it is not or insufficiently tailored to certain works or signalling","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-58061a16b7c2c842845af468","quote":"Het college van burgemeester en schepenen kan een jaartoelating op basis van een\ngemotiveerd besluit wijzigen wanneer deze jaartoelating niet of onvoldoende op maat is voor\nbepaalde werken en/of signalisatie."},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-58061a16b7c2c842845af468","quote":"Het college van burgemeester van schepenen kan enkel beslissen over de schorsing of\nopheffing van een jaartoelating na ingebrekestelling van de houder van de jaartoelating en\nkennisname van diens verweer, voor zover dit tijdig is ingediend."},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating\nvoor bepaalde nuts- en infrastructuurwerken en signalisatie). Het college van burgemeester en\nschepenen bepaalt wanneer dit hoofdstuk in werking treedt en kan hierbij overgangsbepalingen\nvaststellen"}],"actor":{"text":"The college of mayor and aldermen of the City of Ghent.","evidenceIds":["e1"]},"action":{"text":"May amend an annual authorisation by reasoned decision.","evidenceIds":["e1"]},"conditions":[{"text":"The annual authorisation is not or insufficiently tailored to certain works and/or signalling; the text does not require a breach by the holder for this amendment.","evidenceIds":["e1"]},{"text":"The notice of default and the holder's defence of art. 67 are required only before a suspension or revocation (see lk-3228140e-b2b6-415b-91e0-36b355e56ede); the text sets no such procedure for this amendment.","evidenceIds":["e2"]},{"text":"Chapter III enters into force on a date the college sets, possibly with transitional provisions (art. 69); that date is unknown.","evidenceIds":["e3"]}],"limitations":["Source: City of Ghent, 'Reglement over nuts- en infrastructuurwerken in Gent (NINF-reglement)' (council 25 January 2021, published 28 January 2021), 56-page PDF archived with SHA-256 907f63f1…21d2, no version IDs. Art. 69: in force 1 April 2021 except chapter III (annual authorisation, arts. 62-67), which enters into force on a date set by the college of mayor and aldermen, which may also set transitional provisions; that decision is not in the copy, so whether and how chapter III applies on any given date is unknown. Later amendments of the regulation were not checked.","Research only, not legal advice. Chapter III concerns annual authorisations for network operators, utility companies, public services and their contractors; Flie builds no rule from it.","LR5 improvement 2026-12-24: split from the compound record lk-56462e53-31b0-4239-975c-26c9e2bcf5c9, which a blind Opus final review (claude-w25-rev-a, package lp-11e38e08391e7b6ed14137f7) found joined two separately amendable rules of art. 67 with different triggers (amendment for poor fit, and measures for repeated breaches with the suspension and revocation procedure); this record states one of them. The original keeps its text and history.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-56462e53-31b0-4239-975c-26c9e2bcf5c9","evidenceIds":["e1"],"note":"Atomic successor of the compound original, from the same archived text (art. 67, first paragraph)."}]}
```

## lk-7016b71a-2f4a-42a2-af92-000000000123

- inputSha256: `67fd9dc7b12c25037a96ae5a0c8cff5b74c207017f0e6833205a998b87178cb0`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-f9c84475edb48ed67ae4e308 (context), flemish-vlarebo-2007/p-8321c7c4196dfeb5727f7fc3 (cited), flemish-vlarebo-2007/p-0d986d75fe995ccf0ddf52a2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000123","kind":"reference","title":"VLAREBO Annex I (pre-June 2015) 15.2 motor vehicle workshop","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-8321c7c4196dfeb5727f7fc3","versionId":"1540305","versionStart":"2014-10-04","quote":"15.2. Werkplaatsen voor het nazicht, het herstellen en het onderhouden van motorvoertuigen (met inbegrip van carrosseriewerkzaamheden), andere dan deze bedoeld in rubriek 15.3 en 15.5 A"}],"actor":{"text":"Motor vehicle maintenance, repair and inspection workshops including bodywork, other than rubrics 15.3 and 15.5.","evidenceIds":["e1"]},"action":{"text":"Category A.","evidenceIds":["e1"]},"limitations":["Applicability guard (VLAREBO art. 21, consolidation checked 2026-12-12): Annex I concerns activities begun before 1 June 2015. A new activity begun on that date or later is not classified by this row; consult the applicable column 8 list. A qualifying temporary or mobile activity is excluded from risk-installation status under art. 21. Check all exclusions, actual site facts and subsequent activities or supplementary permits. The Annex I rubric numbering and incorporated VLAREM I notes refer to 31 May 2015, not today's permit classes.","Unreviewed research on the archived Annex I classification. OVAM explains that Annex I is relevant to installations started before 1 June 2015; for later starts consult the applicable VLAREM list and check the actual activity, expansions, article 21 exclusions and applicable permit.","Classification labels are not authorisation to carry out the activity or universal investigation triggers. Resolve historical wording, table hierarchy, footnotes, overlap and source amendments before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","LR5 improvement 2026-12-24: two blind Opus reviews (claude-w25-rev-a f1, claude-w25-rev-b f1) found that ACTIVE record lk-3ddbbc43-882d-403f-af80-dec29ca41aa3 states the same Annex I rubric 15.2 category A row from Codex item version 1356683, with the art. 21 conditions and exclusions. That row reads word for word as quoted here. A merge into lk-3ddbbc43-882d-403f-af80-dec29ca41aa3 needs a MERGED_FROM back-edge on that record, which this improvement could not add; until the merge, use lk-3ddbbc43-882d-403f-af80-dec29ca41aa3 for the rule and do not count both records."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-10-04","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of Unnumbered Codex item, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex table of contents lists a single version of Annex I rubric 15 (04/10/2014 - ..., version 1540305) with no end date and no later or future version. The archived Codex item version 1356683 (from 2019-04-01, no end date), which holds the Annex I table, gives the quoted row word for word. Chapter 5 (arts. 22 to 29) of the archived decree of 16 October 2026 amends VLAREBO arts. 62, 135, 137, 140, 155, 211 and 212 and inserts arts. 157/1 and 157/2, not Annex I. Amending acts that are not archived were not read."},"verifiedOn":"2026-12-24"}}
```

## lk-7016b71a-2f4a-42a2-af92-000000000125

- inputSha256: `8e7db8be9f7e9337f5016e77d74c273a34b49a1e86fbad6f7468dd92283fba95`
- dependencyDigests: `{}`
- passages: flemish-vlarebo-2007/p-f9c84475edb48ed67ae4e308 (context), flemish-vlarebo-2007/p-8321c7c4196dfeb5727f7fc3 (cited), flemish-vlarebo-2007/p-0d986d75fe995ccf0ddf52a2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7016b71a-2f4a-42a2-af92-000000000125","kind":"reference","title":"VLAREBO Annex I (pre-June 2015) 15.5 standard garages and body shops","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-8321c7c4196dfeb5727f7fc3","versionId":"1540305","versionStart":"2014-10-04","quote":"15.5. STANDAARDGARAGES EN -CAROSSERIEBEDRIJVEN A"}],"actor":{"text":"Standard garages and vehicle body shops.","evidenceIds":["e1"]},"action":{"text":"Category A.","evidenceIds":["e1"]},"limitations":["Applicability guard (VLAREBO art. 21, consolidation checked 2026-12-12): Annex I concerns activities begun before 1 June 2015. A new activity begun on that date or later is not classified by this row; consult the applicable column 8 list. A qualifying temporary or mobile activity is excluded from risk-installation status under art. 21. Check all exclusions, actual site facts and subsequent activities or supplementary permits. The Annex I rubric numbering and incorporated VLAREM I notes refer to 31 May 2015, not today's permit classes.","Unreviewed research on the archived Annex I classification. OVAM explains that Annex I is relevant to installations started before 1 June 2015; for later starts consult the applicable VLAREM list and check the actual activity, expansions, article 21 exclusions and applicable permit.","Classification labels are not authorisation to carry out the activity or universal investigation triggers. Resolve historical wording, table hierarchy, footnotes, overlap and source amendments before use.","Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","LR5 improvement 2026-12-24: two blind Opus reviews (claude-w25-rev-a f1, claude-w25-rev-b f1) found that ACTIVE record lk-1241ac74-12bd-45b8-9241-925e1d39cefe states the same Annex I rubric 15.5 category A row from Codex item version 1356683, with the art. 21 conditions and exclusions. That row reads word for word as quoted here. A merge into lk-1241ac74-12bd-45b8-9241-925e1d39cefe needs a MERGED_FROM back-edge on that record, which this improvement could not add; until the merge, use lk-1241ac74-12bd-45b8-9241-925e1d39cefe for the rule and do not count both records."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-10-04","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of Unnumbered Codex item, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex table of contents lists a single version of Annex I rubric 15 (04/10/2014 - ..., version 1540305) with no end date and no later or future version. The archived Codex item version 1356683 (from 2019-04-01, no end date), which holds the Annex I table, gives the quoted row word for word. Chapter 5 (arts. 22 to 29) of the archived decree of 16 October 2026 amends VLAREBO arts. 62, 135, 137, 140, 155, 211 and 212 and inserts arts. 157/1 and 157/2, not Annex I. Amending acts that are not archived were not read."},"verifiedOn":"2026-12-24"}}
```

## lk-9d5fef5e-245c-4f1e-b08f-72f0dffddf23

- inputSha256: `56bc4c8ec13ed51a3b0d8b7b938e4421293397d3664e8934b989fe75d8646846`
- dependencyDigests: `{}`
- passages: ores-gas-connection-regulation-2014/p-a32d53d3926363ec8b9cebb5 (context), ores-gas-connection-regulation-2014/p-cdeeb8fae935f7906e796052 (cited), ores-gas-connection-regulation-2014/p-2659f5d527a56564ad27c875 (context), ores-gas-connection-regulation-2014/p-ff3a578d47db1e14c5b70071 (context), ores-gas-connection-regulation-2014/p-13cc891a98fd29f5359b73ee (cited), ores-gas-connection-regulation-2014/p-388df628274d6eee5a393b92 (context), walloon-gas-distribution-technical-regulation-2007/p-650e816b6a5aaa33b02ff89f (context), walloon-gas-distribution-technical-regulation-2007/p-c07cdba1fc5b7e034cf8d58d (cited), walloon-gas-distribution-technical-regulation-2007/p-4d9d4addaf3f4218f7018b58 (context), walloon-gas-distribution-technical-regulation-2007/p-f241f212ee9582b37e1add1f (context), walloon-gas-distribution-technical-regulation-2007/p-37703ac9ca0e77655c627255 (cited), walloon-gas-distribution-technical-regulation-2007/p-8b9cb10c362bbe7458cebd37 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9d5fef5e-245c-4f1e-b08f-72f0dffddf23","kind":"prohibition","title":"Network user's or owner's prohibition on moving the equipment of a Walloon gas connection (ORES connections below 250 m³(n)/h): under the ORES gas connection regulation (2014), section IV.f (operator conditions approved by CWaPE, not law), the network user (URD) or, where applicable, the building owner must not move or change the position of the distribution system operator's (GRD) equipment, whether the connection or the metering device, and section IV.b adds that the URD may in no way change the position of the metering device on its own initiative; the binding R.T. Gaz (Government decree of 12 July 2007) art. 4, § 1 reserves moving and removing the network, including the connection works, to the GRD, and art. 55, § 1 allows only the GRD to carry out interventions on the connection works","jurisdiction":"BE-WAL","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-cdeeb8fae935f7906e796052","quote":"En particulier, l’’URD ou le cas échéant le propriétaire de l’immeuble concerné s’interdit tout\ndéplacement/modification de position des équipements du GRD, qu’il s’agisse du raccordement ou du\ndispositif de comptage."},{"id":"e2","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-13cc891a98fd29f5359b73ee","quote":"L’URD ne peut, en aucune façon, modifier la position du dispositif de comptage de sa propre initiative."},{"id":"e3","sourceId":"walloon-gas-distribution-technical-regulation-2007","passageId":"p-c07cdba1fc5b7e034cf8d58d","quote":"Il est le seul habilité, éventuellement par voie de sous-traitance mais sous son entière responsabilité, à installer, étendre, modifier, renforcer, mettre hors service, enlever, déplacer, réparer, entretenir et exploiter son réseau de distribution et notamment les ouvrages de raccordement qu'il comprend."},{"id":"e4","sourceId":"walloon-gas-distribution-technical-regulation-2007","passageId":"p-37703ac9ca0e77655c627255","quote":"Seul le GRD est autorisé à effectuer des interventions et/ou manoeuvres sur l'ouvrage de raccordement."}],"actor":{"text":"The URD or, where applicable, the building owner (ORES IV.f); the URD (ORES IV.b, metering device).","evidenceIds":["e1","e2"]},"action":{"text":"Must not move or change the position of the GRD's equipment, whether the connection or the metering device; the URD may in no way change the position of the metering device on its own initiative.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Binding rule (R.T. Gaz art. 4, § 1): the GRD alone, possibly through subcontracting under its full responsibility, may install, modify, remove, move, repair, maintain and operate its distribution network, including the connection works; under art. 55, § 1 only the GRD may carry out interventions and manoeuvres on the connection works.","evidenceIds":["e3","e4"]}],"limitations":["Source: ORES 'Règlement de raccordement au réseau de distribution gaz' for connection capacity below 250 m³(n)/h, as approved by the CWaPE management committee on 24 April 2014 (erratum 16 May 2014), archived PDF SHA-256 6dceb5d8…; Poppler text extraction. These are distribution-system-operator connection conditions approved by the Walloon regulator, not legislation; they are subordinate to the Walloon gas technical regulation (R.T. Gaz, AGW of 12 July 2007), which prevails in case of conflict.","In-force status not verified: the regulation says it may be adapted at any time with CWaPE approval and that a new version published on the ORES website replaces it; whether ORES still applies this 2014 text on 9 December 2026, and whether the 2007 R.T. Gaz has since been replaced, was not checked.","Binding text: the Walloon Government decree of 12 July 2007 on the technical regulation for gas distribution networks (R.T. Gaz), archived as walloon-gas-distribution-technical-regulation-2007 (Wallex web text, French); whether it includes every later amendment was not verified. The ORES regulation is subordinate to it; where the two differ, the R.T. Gaz text leads and the ORES wording is stated only as an operator condition.","'URD' (utilisateur du réseau de distribution) is the network user whose internal installation is connected, normally the building owner or occupant; a construction company is the URD only for its own premises and otherwise acts for the URD or owner, so the duties fall on the client unless the contract transfers them.","For Flie: a renovation or excavation work order on private land with a gas connection could carry a note that the connection and meter may not be moved and that moving them is a GRD job to be requested; Flie must not mark the connection as safe.","Related records: the GRD-only works on and maintenance of its part of the connection (ORES IV.a-IV.b; R.T. Gaz art. 4, § 1) are in lk-fe9afb9e-e9f8-4ff8-bbe8-10d68b9bed4a; the URD's or land owner's duty to keep the connection usable and accessible (ORES IV.b) is in lk-44df486b-ec12-4a22-97fc-fa34f9162b75; the corresponding condition for connections of 250 m³(n)/h or more is in lk-0d80b8b8-f612-4be4-8ea0-418d8d6aa241. The duty to take precautions and to ask for removal before demolition (ORES IV.f) is in lk-4ffc43d8-9545-4bbb-899e-02e1027b2342.","LR5 improvement 2026-12-24: split from lk-75d178c5-2899-409e-91f3-bbc8498bd678, which two blind Opus final reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-4460830e643c63252a6a0674) found joined the URD's or owner's prohibition on moving the GRD's equipment (ORES IV.f, IV.b) with the separate positive duty of the URD or land owner to keep the connection works on its land usable and accessible (ORES IV.b); this record states the prohibition only, with R.T. Gaz arts. 4, § 1 and 55, § 1 as binding context. Other successor: lk-44df486b-ec12-4a22-97fc-fa34f9162b75. Quotations re-checked against the archived texts.","Research proposition only (PROPOSED, review null): not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-75d178c5-2899-409e-91f3-bbc8498bd678","evidenceIds":["e1","e2"],"note":"Atomic successor: URD/owner prohibition on moving or repositioning GRD equipment, connection or meter (ORES IV.f, IV.b)."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### ghent-infrastructure-works-regulation-2021 p-50ecfa17794aec7337e7f871 (context by lk-3228140e-b2b6-415b-91e0-36b355e56ede, lk-6b5acf97-d15b-4b4e-8758-18c1699cfbd3)

```text
§4. De algemene bepalingen inzake de uitvoering van werken (artikel 28), de uren voor uitvoering
van de werken (artikel 29) en op het vlak van veiligheid van de werf, minderhinder-maatregelen en
toegankelijkheid (artikel 34) moeten ook in het kader van werken onder jaartoelating strikt nageleefd
worden.
Reglement over infrastructuur- en nutswerken in Gent - pag 51 van 56
```

### ghent-infrastructure-works-regulation-2021 p-58061a16b7c2c842845af468 (cited by lk-3228140e-b2b6-415b-91e0-36b355e56ede, lk-6b5acf97-d15b-4b4e-8758-18c1699cfbd3)

```text
Artikel 67. Maatregelen en sancties
Het college van burgemeester en schepenen kan een jaartoelating op basis van een
gemotiveerd besluit wijzigen wanneer deze jaartoelating niet of onvoldoende op maat is voor
bepaalde werken en/of signalisatie.
Onverminderd de toepassing van andere maatregelen of sancties binnen de bevoegdheden
van de Stad Gent, kunnen herhaalde inbreuken op onderhavig hoofdstuk aanleiding geven
tot een wijziging, schorsing of opheffing van de jaartoelating op basis van een gemotiveerd
besluit van het college van burgemeester en schepenen.
De wijziging, schorsing of opheffing van de jaartoelating kan op basis van een gemotiveerd
besluit van het college van burgemeester en schepenen ook toegepast worden in geval van
herhaalde inbreuken op andere bepalingen van dit reglement.
Het college van burgemeester van schepenen kan enkel beslissen over de schorsing of
opheffing van een jaartoelating na ingebrekestelling van de houder van de jaartoelating en
kennisname van diens verweer, voor zover dit tijdig is ingediend. De ingebrekestelling gebeurt
per aangetekend schrijven met e-mail kopie. Het verweer moet uiterlijk 30 kalenderdagen na
(post)datum van de ingebrekestelling via schriftelijke of elektronische weg overgemaakt
worden aan de bevoegde dienst (IPR). De bewijslast voor de tijdige indiening van het verweer
na ingebrekestelling ligt bij de houder van de jaartoelating.
HOOFDSTUK IV. SLOTBEPALINGEN
```

### ghent-infrastructure-works-regulation-2021 p-447b5c75683b8eba0eaa4672 (context by lk-3228140e-b2b6-415b-91e0-36b355e56ede, lk-6b5acf97-d15b-4b4e-8758-18c1699cfbd3)

```text
Artikel 68. Opheffingsbepaling
Het reglement op werken aan nutsvoorzieningen op het gemeentelijk openbaar domein,
goedgekeurd door de gemeenteraad op 24 juni 2003, wordt opgeheven door de inwerkingtreding
van onderhavig reglement.
```

### ghent-infrastructure-works-regulation-2021 p-71377f919189b37521664418 (cited by lk-3228140e-b2b6-415b-91e0-36b355e56ede, lk-6b5acf97-d15b-4b4e-8758-18c1699cfbd3)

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

### ghent-infrastructure-works-regulation-2021 p-23ee74bdfa03b522e12998a0 (context by lk-3228140e-b2b6-415b-91e0-36b355e56ede, lk-6b5acf97-d15b-4b4e-8758-18c1699cfbd3)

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

### walloon-gas-distribution-technical-regulation-2007 p-37703ac9ca0e77655c627255 (cited by lk-3b413f99-cbdc-4219-ae2a-7f0e73cb391e, lk-5161040a-ac13-4d4e-b555-9e05d5563eb5, lk-9d5fef5e-245c-4f1e-b08f-72f0dffddf23)

```text
§1er. Seul le GRD est autorisé à effectuer des interventions et/ou manoeuvres sur l'ouvrage de raccordement.
```

### walloon-gas-distribution-technical-regulation-2007 p-8b9cb10c362bbe7458cebd37 (cited by lk-3b413f99-cbdc-4219-ae2a-7f0e73cb391e, lk-5161040a-ac13-4d4e-b555-9e05d5563eb5, lk-9d5fef5e-245c-4f1e-b08f-72f0dffddf23)

```text
§2. Sous réserve de dispositions légales ou réglementaires relatives aux obligations de service public, si les interventions et/ou les manoeuvres (notamment de mise en ou hors service) s'effectuent à la demande de l'URD, les frais de ces interventions et manoeuvres peuvent être portées à charge de l'URD.
```

### walloon-gas-distribution-technical-regulation-2007 p-9974e3e7ecefdd9e15fe4f86 (cited by lk-3b413f99-cbdc-4219-ae2a-7f0e73cb391e, lk-5161040a-ac13-4d4e-b555-9e05d5563eb5)

```text
§3. Par dérogation au §1er, l'URD ou la personne déléguée à cette fin par lui, peut toutefois, en respectant toutes les mesures de précaution requises relatives à la sécurité, actionner le robinet situé directement en amont de son point d'accès, à l'exception cependant du cas où des scellés ont été posés ou d'une autre contre-indication émanant du GRD. Le contrat de raccordement établi sur base du présent R.T.GAZ peut comporter des dispositions particulières dérogeant au présent article.
```

### ores-gas-connection-regulation-2014 p-388df628274d6eee5a393b92 (cited by lk-3b413f99-cbdc-4219-ae2a-7f0e73cb391e, lk-44df486b-ec12-4a22-97fc-fa34f9162b75, lk-5161040a-ac13-4d4e-b555-9e05d5563eb5, lk-9d5fef5e-245c-4f1e-b08f-72f0dffddf23)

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

### ores-gas-connection-regulation-2014 p-949e43d6201a99e054e98adb (cited by lk-3b413f99-cbdc-4219-ae2a-7f0e73cb391e, lk-44df486b-ec12-4a22-97fc-fa34f9162b75, lk-5161040a-ac13-4d4e-b555-9e05d5563eb5)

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

### ores-gas-connection-regulation-2014 p-a32d53d3926363ec8b9cebb5 (cited by lk-3b413f99-cbdc-4219-ae2a-7f0e73cb391e, lk-5161040a-ac13-4d4e-b555-9e05d5563eb5, lk-9d5fef5e-245c-4f1e-b08f-72f0dffddf23)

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

### walloon-gas-distribution-technical-regulation-2007 p-fe3b92f504ac68991c54cb1c (context by lk-5161040a-ac13-4d4e-b555-9e05d5563eb5)

```text
§4. Si une interruption de l'alimentation en gaz naturel survient à la suite d'un incident ou d'une situation d'urgence ou en raison de l'action d'un appareil de sécurité sur le réseau, le rétablissement de l'alimentation en gaz naturel ne peut être effectué que par le GRD.
```

### flemish-vlarebo-2007 p-f9c84475edb48ed67ae4e308 (context by lk-7016b71a-2f4a-42a2-af92-000000000123, lk-7016b71a-2f4a-42a2-af92-000000000125)

```text
Verklaring van de symbolen aangegeven in de kolom 'categorie'
O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement.
A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar.
B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar.
Rubriek (1) Omschrijving en Subrubrieken (2) (3) (4) Categorie
Rubriek 14. FOTOGRAFISCHE PRODUCTEN
14. Fotografische producten (lichtgevoelige films, platen papier, enz.).
Inrichtingen voor het vervaardigen van fotografische producten met een geïnstalleerde totale drijfkracht van:
1° a) 5 kW tot en met 200 kW, wanneer de inrichting volledig is gelegen in een industriegebied O
b) 5 kW tot en met 100 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied O
2° a) meer dan 200 kW tot en met 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied A
b) meer dan 100 kW tot en met 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied A
3° a) meer dan 1.000 kW, wanneer de inrichting volledig is gelegen in een industriegebied B
b) meer dan 500 kW, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied B
Toelichting
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-8321c7c4196dfeb5727f7fc3 (cited by lk-7016b71a-2f4a-42a2-af92-000000000123, lk-7016b71a-2f4a-42a2-af92-000000000125)

```text
Verklaring van de symbolen aangegeven in de kolom 'categorie'
O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement.
A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar.
B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar.
Rubriek (1) Omschrijving en Subrubrieken (2) (3) (4) Categorie
Rubriek 15. GARAGES, PARKEERPLAATSEN EN HERSTELLINGSWERKPLAATSEN VOOR MOTORVOERTUIGEN
15.2. Werkplaatsen voor het nazicht, het herstellen en het onderhouden van motorvoertuigen (met inbegrip van carrosseriewerkzaamheden), andere dan deze bedoeld in rubriek 15.3 en 15.5 A
15.3. Werkplaatsen voor het nazicht, het herstellen en het onderhouden van motorvoertuigen (met inbegrip van carrosseriewerkzaamheden), andere dan deze bedoeld in rubriek 15.5, met gebruik van meer dan:
1° 10 schouwputten of hefbruggen, wanneer de inrichting volledig is gelegen in een industriegebied A
2° 4 schouwputten of hefbruggen, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan het sub 1° vermelde industriegebied A
15.5. STANDAARDGARAGES EN -CAROSSERIEBEDRIJVEN A
15.6. Het al dan niet overdekt stallen van geaccidenteerde voertuigen van:
1° maximaal 25 geaccidenteerde voertuigen A
2° meer dan 25 geaccidenteerde voertuigen B
Toelichting
(1) In deze lijst worden de inrichtingen voorafgegaan door een nummer dat overeenstemt met de indelingsrubriek uit de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. Deze nummervermelding is echter louter indicatief, wat inhoudt dat een eventuele wijziging van voormelde indelingslijst geen invloed heeft op de verplichtingen voor de exploitant en overdrager die voortvloeien uit het Bodemdecreet of het VLAREBO.
(2) Tenzij uitdrukkelijk anders vermeld, is de wetgeving waar in de omschrijving van een rubriek of subrubriek in bovenstaande tabel naar verwezen wordt de wetgeving zoals die van kracht was op 31 mei 2015. De betreffende wetgeving kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(3) De verwijzing naar een rubriek of subrubriek in de omschrijving in bovenstaande tabel heeft betrekking op de betreffende rubriek of subrubriek zoals vermeld in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015. De betreffende indelingslijst kan geraadpleegd worden op de website van de OVAM (www.ovam.be).
(4) De toelichtingen, opmerkingen en uitzonderingen die worden vermeld in de omschrijving van de rubrieken en subrubrieken in de indelingslijst in bijlage 1 van VLAREM I zoals die van kracht was op 31 mei 2015 zijn van overeenkomstige toepassing op de overeenstemmende rubrieken en subrubrieken, vermeld in bovenstaande tabel.
```

### flemish-vlarebo-2007 p-0d986d75fe995ccf0ddf52a2 (context by lk-7016b71a-2f4a-42a2-af92-000000000123, lk-7016b71a-2f4a-42a2-af92-000000000125)

```text
Verklaring van de symbolen aangegeven in de kolom 'categorie'
O= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement.
A= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend bodemonderzoek verplicht is bij overdracht, sluiting en faillissement, en om de twintig jaar.
B= Inrichting waarvoor conform het Bodemdecreet en dit besluit een oriënterend onderzoek verplicht is bij overdracht, sluiting en faillissement, en om de tien jaar.
Rubriek (1) Omschrijving en Subrubrieken (2) (3) (4) Categorie
Rubriek 17. GEVAARLIJKE PRODUCTEN
17.2. Industriële activiteiten en opslagplaatsen met risico's van zware ongevallen (EU-richtlijn 96/82/EG van 9 december 1996 betreffende de beheersing van de gevaren van zware ongevallen waarbij gevaarlijke stoffen zijn betrokken) :
17.2.1. inrichting waar gevaarlijke producten in hoeveelheden gelijk aan of groter dan de in bijlage 6, delen 1 en 2, kolom 2, gevoegd bij titel I van het VLAREM vermelde hoeveelheid aanwezig zijn [...] B
17.2.2. VR-plichtige inrichting waar gevaarlijke producten in hoeveelheden gelijk aan of groter dan de in bijlage 6, delen 1 en 2, kolom 3, gevoegd bij titel I van het VLAREM vermelde hoeveelheid aanwezig zijn [...] B
17.3. Niet onder 17.2 en 17.4 vallende inrichtingen op opslagplaatsen voor gevaarlijke producten.
Voor de toepassing van deze rubriek worden als "gevaarlijke producten" beschouwd, de stoffen bedoeld in bijlage 7 bij titel I van het VLAREM
17.3.1. Inrichtingen voor de industriële productie van zeer giftige, giftige, zeer licht ontvlambare, licht ontvlambare, ontplofbare of milieugevaarlijke stoffen met een jaarcapaciteit:
1° tot en met 10 ton A
2° van meer dan 10 ton B
17.3.2. Inrichtingen voor de opslag voor zeer giftige, giftige en ontplofbare stoffen met uitzondering van deze bedoeld onder rubriek 48, met een opslagcapaciteit van:
2° meer dan 100 kg tot en met 1 ton A
3° meer dan 1 ton B
17.3.3. Opslagplaatsen voor oxiderende, schadelijke, corrosieve en irriterende stoffen, met uitzondering van deze bedoeld onder rubriek 48, met een totaal inhoudsvermogen van:
2° a) meer dan 10.000 kg tot en met 50.000 kg wanneer de inrichting volledig is gelegen in een industriegebied A
b) meer dan 1.000 kg tot en met 50.000 kg, wanneer de inrichting volledig of gedeeltelijk is gelegen in een gebied ander dan industriegebied A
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

### ores-gas-connection-regulation-2014 p-ff3a578d47db1e14c5b70071 (context by lk-9d5fef5e-245c-4f1e-b08f-72f0dffddf23)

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

