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
  "seconds": 10.4,
  "detail": "run by the remote factory executor at fdf9e3f8660f6f86edfd4d01502936e77aa1efbe"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.4,
  "detail": "run by the remote factory executor at fdf9e3f8660f6f86edfd4d01502936e77aa1efbe"
 }
]
```

## lk-24d45954-c25a-43be-bd55-89469102e827

- inputSha256: `98a077b1fb3cd8e50e31efe409f62bfb34ba2272e5124a8bbdf3a97b3ebb89bb`
- dependencyDigests: `{}`
- passages: ores-gas-connection-regulation-2014/p-30601f05a5444b8100abacbe (context), ores-gas-connection-regulation-2014/p-3b4f7d75ce1f7df4ec20826b (cited), ores-gas-connection-regulation-2014/p-d8a7e5958731ad1f466a1df2 (context), ores-gas-connection-regulation-2014/p-8e71fdaee0dc722a1a8afc69 (context), ores-gas-connection-regulation-2014/p-afcd98fd8fa896f903c85aaa (cited), ores-gas-connection-regulation-2014/p-7e627905c13a74907da494c3 (cited), ores-gas-connection-regulation-2014/p-101938e5380559684cc1b6c2 (context), walloon-gas-distribution-technical-regulation-2007/p-52c2b1df27bd60b447f7e0c5 (context), walloon-gas-distribution-technical-regulation-2007/p-24e01ee4c578d8e5093daab7 (cited), walloon-gas-distribution-technical-regulation-2007/p-921ddff437c66a860408721f (cited), walloon-gas-distribution-technical-regulation-2007/p-b68ae136d49e81b7e0adc18e (context), walloon-gas-distribution-technical-regulation-2007/p-798cfc84194fa35e36c7186f (context), walloon-gas-distribution-technical-regulation-2007/p-26a90002650e434b19cfd856 (cited), walloon-gas-distribution-technical-regulation-2007/p-132dce364635ab5234b5d65d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-24d45954-c25a-43be-bd55-89469102e827","kind":"obligation","title":"ORES gas connection regulation (2014), section IV.k: if, for reasons attributable to the landowner or the URD, the part of the connection or installations on its land becomes inaccessible, the GRD may interrupt access after giving the owner or URD formal notice; the R.T. Gaz, which prevails, provides for interruption where the URD manifestly refuses to comply with art. 20, §§ 2 and 3 (art. 20, § 4), in accordance with art. 131, whose suspension cases ORES section II calls limitative, so whether mere inaccessibility suffices is not determined","jurisdiction":"BE-WAL","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-3b4f7d75ce1f7df4ec20826b","quote":"Si, pour des raisons imputables au propriétaire du fonds ou à l’URD, la partie du raccordement ou des\ninstallations sises sur son terrain devient inaccessible, le GRD peut, après mise en demeure du\npropriétaire ou de l’URD, interrompre l’accès."},{"id":"e2","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-afcd98fd8fa896f903c85aaa","quote":"En cas de contradiction entre le présent document et le R.T. Gaz,\nles dispositions de ce dernier primeront."},{"id":"e3","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-7e627905c13a74907da494c3","quote":"Sans que l’application des règles qui suivent ne porte préjudice au caractère limitatif des hypothèses\nd’interruption ou de suspensions de l’accès telles que prévues par le R.T. Gaz"},{"id":"e4","sourceId":"walloon-gas-distribution-technical-regulation-2007","passageId":"p-24e01ee4c578d8e5093daab7","quote":"§3. L'URD reconnaît au GRD le droit d'accéder à ses installations, même en cours d'utilisation, lorsque des raisons de sécurité, d'exploitation ou de gestion du réseau l'exigent."},{"id":"e5","sourceId":"walloon-gas-distribution-technical-regulation-2007","passageId":"p-921ddff437c66a860408721f","quote":"§4. En cas de refus manifeste de la part de l'URD de se conformer aux dispositions des §2 et §3, le GRD peut interrompre l'accès de l'URD à son réseau, conformément aux dispositions de l'article 131 du présent R.T.GAZ."},{"id":"e6","sourceId":"walloon-gas-distribution-technical-regulation-2007","passageId":"p-26a90002650e434b19cfd856","quote":"Sous réserve de l'application de dispositions légales ou réglementaires applicables notamment en matière d'obligations de service public, le GRD a le droit de suspendre en tout ou en partie l'accès à son réseau de distribution durant le temps strictement nécessaire à la régularisation des situations suivantes"}],"actor":{"text":"The GRD (which may interrupt access) and the landowner or URD (to whom the inaccessibility is attributable and who receives the formal notice).","evidenceIds":["e1"]},"action":{"text":"The GRD may interrupt access after formal notice to the owner or URD (ORES contract term), but only within the interruption and suspension cases of the R.T. Gaz, which prevails.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"The part of the connection or installations on the land has become inaccessible for reasons attributable to the landowner or the URD.","evidenceIds":["e1"]},{"text":"Binding limits (R.T. Gaz): under art. 20, § 3 the URD recognises the GRD's right to access its installations, even in use, when safety, operation or network management require it, and under art. 20, § 4 the GRD may interrupt the URD's access in case of a manifest refusal by the URD to comply with §§ 2 and 3, in accordance with art. 131. Art. 131, subject to legal or regulatory provisions such as public service obligations, lets the GRD suspend access wholly or partly only for the time strictly necessary to regularise the situations it lists (emergency; a URD's unpaid financial obligations towards the GRD after formal notice, without prejudice to public service obligations for residential final customers; a non-residential URD's supplier failing its financial obligations; no supplier or shipper designated for the access point; a serious risk, as judged by the GRD, to the proper operation of the network or the safety of persons or equipment; repeated and significant overruns of the contracted capacity or imbalances).","evidenceIds":["e4","e5","e6"]}],"timing":[{"text":"Only after formal notice (mise en demeure); no period is stated.","evidenceIds":["e1"]}],"limitations":["Source: ORES 'Règlement de raccordement au réseau de distribution gaz' for connection capacity below 250 m³(n)/h, as approved by the CWaPE management committee on 24 April 2014 (erratum 16 May 2014), archived PDF SHA-256 6dceb5d8…; Poppler text extraction. These are distribution-system-operator connection conditions approved by the Walloon regulator, not legislation; they are subordinate to the Walloon gas technical regulation (R.T. Gaz, AGW of 12 July 2007, archived as walloon-gas-distribution-technical-regulation-2007), which prevails in case of conflict (section II).","In-force status not verified: the regulation says it may be adapted at any time with CWaPE approval and that a new version published on the ORES website replaces it; whether ORES still applies this 2014 text on 9 December 2026, and whether the 2007 R.T. Gaz has since been replaced, was not checked.","'URD' (utilisateur du réseau de distribution) is the network user whose internal installation is connected, normally the building owner or occupant; a construction company is the URD only for its own premises and otherwise acts for the URD or owner, so the duties fall on the client unless the contract transfers them.","The text sets no period between the formal notice and the interruption; the general interruption rules of section V.b are in lk-23a0e312-7f05-44d7-9680-bf5af9db2fbf and were not re-read for this record.","LR5 improvement 2026-12-24: created as an atomic successor of lk-4110802e-d69f-46a6-8c7e-223eb57b7be2 (split after two blind Opus initial reviews, claude-w25-rev-a and claude-w25-rev-b, package lp-96303a61ae5de47dbd2799a0, found the record compound).","Not determined (UNKNOWN): whether an inaccessibility attributable to the owner or URD that is neither a manifest refusal under R.T. Gaz art. 20, § 4 nor one of the art. 131 situations allows the GRD to interrupt access under IV.k. Section II says, in its paragraph on termination of the contract, that the rules that follow do not prejudice the limitative character of the R.T. Gaz interruption and suspension cases. This is a GRD-side power; Flie must not block work or workers on it. The ≥250 m³(n)/h regulation's equivalent sentence is in lk-745c08a6-6658-4489-bc10-6a69d60a40ef.","LR5 improvement 2026-12-24 (claude-w25-imp, after the final reviews claude-w25-rev-a and claude-w25-rev-b, package lp-ebbddd16d7725dd4f61b5a2f): added the binding R.T. Gaz limits (art. 20, §§ 3-4 and art. 131) and the ORES subordination clauses; the IV.k interruption right is now stated as applying only within them, and its reach for mere inaccessibility is left unknown.","Research proposition only (PROPOSED, review null): not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-4110802e-d69f-46a6-8c7e-223eb57b7be2","evidenceIds":["e1"],"note":"Atomic successor: IV.k, interruption of access after formal notice where the connection becomes inaccessible."}]}
```

## lk-3878be20-9e02-496e-98b7-f290f1eb4c52

- inputSha256: `017f438f535d2f4af688013676a66db3ec76a85e03fac40f2ca04823bd71b153`
- dependencyDigests: `{"lk-1e2de4d7-be16-4e36-955b-4cfac967c5d0": "ee94de64f748f9c9f566ea191e5d4bd3e44b6d8c4977011bf509f39685b4a308"}`
- passages: ores-gas-connection-regulation-2014/p-3b4f7d75ce1f7df4ec20826b (context), ores-gas-connection-regulation-2014/p-d8a7e5958731ad1f466a1df2 (cited), ores-gas-connection-regulation-2014/p-e0f4a23340793d413e2bf6c8 (context), ores-gas-connection-regulation-2014/p-8e71fdaee0dc722a1a8afc69 (context), ores-gas-connection-regulation-2014/p-afcd98fd8fa896f903c85aaa (cited), ores-gas-connection-regulation-2014/p-7e627905c13a74907da494c3 (context), walloon-gas-distribution-technical-regulation-2007/p-020ddd37f2ca2a286248df8f (context), walloon-gas-distribution-technical-regulation-2007/p-aef29745394a5365abdde89c (cited), walloon-gas-distribution-technical-regulation-2007/p-f983fcf71024e6b5c5808a67 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3878be20-9e02-496e-98b7-f290f1eb4c52","kind":"obligation","title":"ORES gas connection regulation (2014), section IV.k: for ORES connections below 250 m³(n)/h the regulation repeats, as a contract term binding the URD, the binding R.T. Gaz art. 105 rule (stated for every Walloon gas connection in lk-1e2de4d7) that any change in or to the room housing the connection that affects its accessibility or visibility may be carried out only in consultation with the GRD and that surveillance of the connection must always remain possible","jurisdiction":"BE-WAL","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-d8a7e5958731ad1f466a1df2","quote":"Toute modification dans ou au local dans lequel se trouve, même partiellement, le raccordement, qui\na un effet sur l’accessibilité ou la visibilité du raccordement, ne peut être exécutée qu’en concertation\navec le GRD.\nUne surveillance du raccordement doit toujours être possible."},{"id":"e2","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-afcd98fd8fa896f903c85aaa","quote":"l’URD est le seul tenu et bénéficiaire des obligations et droits le concernant issus du\nprésent Règlement"},{"id":"e3","sourceId":"walloon-gas-distribution-technical-regulation-2007","passageId":"p-aef29745394a5365abdde89c","quote":"Toute modification dans ou au local dans lequel se trouve, même partiellement, le raccordement, qui a un effet sur l'accessibilité ou la visibilité du raccordement, ne peut être exécutée qu'en concertation avec le GRD. Une surveillance du raccordement doit toujours être possible."},{"id":"e4","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-afcd98fd8fa896f903c85aaa","quote":"En cas de contradiction entre le présent document et le R.T. Gaz,\nles dispositions de ce dernier primeront."}],"actor":{"text":"Under the ORES contract term, the URD (network user), the only party bound by the regulation's obligations (section II); a contractor or the owner acting for it is bound only through its contract with the URD. The binding R.T. Gaz art. 105 does not name the actor (see lk-1e2de4d7).","evidenceIds":["e1","e2","e3"]},"action":{"text":"Carries out changes in or to the connection room that affect the accessibility or visibility of the connection only in consultation with the GRD, as R.T. Gaz art. 105 already requires for every Walloon gas connection; IV.k repeats the rule word for word as an operator condition.","evidenceIds":["e1","e3"]},"conditions":[{"text":"It must always remain possible to watch over (surveiller) the connection.","evidenceIds":["e1"]},{"text":"Binding basis: R.T. Gaz art. 105 states both sentences as regulation; in case of contradiction the R.T. Gaz prevails over the ORES text.","evidenceIds":["e3","e4"]}],"limitations":["Source: ORES 'Règlement de raccordement au réseau de distribution gaz' for connection capacity below 250 m³(n)/h, as approved by the CWaPE management committee on 24 April 2014 (erratum 16 May 2014), archived PDF SHA-256 6dceb5d8…; Poppler text extraction. These are distribution-system-operator connection conditions approved by the Walloon regulator, not legislation; they are subordinate to the Walloon gas technical regulation (R.T. Gaz, AGW of 12 July 2007), which prevails in case of conflict. The rule itself is binding law in R.T. Gaz art. 105 (archived as walloon-gas-distribution-technical-regulation-2007), which applies to every Walloon gas connection whatever its capacity; this record holds only the ORES repetition for connections below 250 m³(n)/h and its section II actor statement, and depends on lk-1e2de4d7-be16-4e36-955b-4cfac967c5d0 for the binding rule.","In-force status not verified: the regulation says it may be adapted at any time with CWaPE approval and that a new version published on the ORES website replaces it; whether ORES still applies this 2014 text on 9 December 2026, and whether the 2007 R.T. Gaz has since been replaced, was not checked.","'URD' (utilisateur du réseau de distribution) is the network user whose internal installation is connected, normally the building owner or occupant; a construction company is the URD only for its own premises and otherwise acts for the URD or owner, so the duties fall on the client unless the contract transfers them.","The text is impersonal ('ne peut être exécutée'); the actor is read from section II. Flie must not decide whether a change affects accessibility or visibility.","LR5 improvement 2026-12-24: created as an atomic successor of lk-4110802e-d69f-46a6-8c7e-223eb57b7be2 (split after two blind Opus initial reviews, claude-w25-rev-a and claude-w25-rev-b, package lp-96303a61ae5de47dbd2799a0, found the record compound).","LR5 improvement 2026-12-24 (claude-w25-imp, after the final reviews claude-w25-rev-a and claude-w25-rev-b, package lp-ebbddd16d7725dd4f61b5a2f): both final reviews found this record a duplicate of the ACTIVE record lk-1e2de4d7 (R.T. Gaz art. 105). That record is not assigned to this improvement and could not receive a MERGED_FROM back-edge, so this record was narrowed instead of merged: it now cites art. 105 as the binding basis, states IV.k as its operator-condition repetition for ORES connections below 250 m³(n)/h and depends on lk-1e2de4d7. A merge remains open for a session that holds both records.","Research proposition only (PROPOSED, review null): not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-4110802e-d69f-46a6-8c7e-223eb57b7be2","evidenceIds":["e1","e2"],"note":"Atomic successor: IV.k, changes to the connection room only in consultation with the GRD."},{"type":"DEPENDS_ON","target":"lk-1e2de4d7-be16-4e36-955b-4cfac967c5d0","evidenceIds":["e3","e4"],"note":"The binding rule repeated here is R.T. Gaz art. 105, stated in lk-1e2de4d7 for every Walloon gas connection; the ORES text is subordinate to the R.T. Gaz."}]}
```

## lk-3e4e9036-e2c9-4c4c-b0e7-c09a2a156fc3

- inputSha256: `605a2e6303aeff9889ea033a481011996a2c54680618b39732e672d27ce13eee`
- dependencyDigests: `{}`
- passages: ores-gas-connection-regulation-2014/p-48d5d9316f031b5fc9717540 (context), ores-gas-connection-regulation-2014/p-30601f05a5444b8100abacbe (cited), ores-gas-connection-regulation-2014/p-3b4f7d75ce1f7df4ec20826b (cited), ores-gas-connection-regulation-2014/p-d8a7e5958731ad1f466a1df2 (context), ores-gas-connection-regulation-2014/p-8e71fdaee0dc722a1a8afc69 (context), ores-gas-connection-regulation-2014/p-afcd98fd8fa896f903c85aaa (cited), ores-gas-connection-regulation-2014/p-7e627905c13a74907da494c3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3e4e9036-e2c9-4c4c-b0e7-c09a2a156fc3","kind":"obligation","title":"ORES gas connection regulation (2014), section IV.k: to give the GRD the facilities it needs to intervene efficiently, the URD must consult the GRD and follow its advice on works or constructions to be carried out in the immediate vicinity of the pipes, to find a solution acceptable to both parties for the safety and proper operation of the connection, and bears the costs of the resulting connection changes","jurisdiction":"BE-WAL","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-30601f05a5444b8100abacbe","quote":"l’URD est tenu de consulter le GRD et de suivre son avis au sujet de travaux\nou de construction(s) qui devraient être effectués à proximité immédiate des canalisations afin de\ntrouver une solution acceptable pour les deux Parties en ce qui concerne la sécurité et le bon"},{"id":"e2","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-3b4f7d75ce1f7df4ec20826b","quote":"fonctionnement du raccordement. L’URD s’engage à supporter les coûts afférant à ces modifications\ndu raccordement."},{"id":"e3","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-afcd98fd8fa896f903c85aaa","quote":"l’URD est le seul tenu et bénéficiaire des obligations et droits le concernant issus du\nprésent Règlement"}],"actor":{"text":"The URD (network user), the only party bound by the regulation's obligations (section II); a contractor or the owner acting for it is bound only through its contract with the URD.","evidenceIds":["e1","e3"]},"action":{"text":"Consults the GRD and follows its advice on works or constructions in the immediate vicinity of the pipes, and bears the costs of the resulting connection changes.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Works or constructions to be carried out in the immediate vicinity of the pipes.","evidenceIds":["e1"]}],"quantities":[{"text":"The URD bears the costs of the connection changes.","evidenceIds":["e2"]}],"limitations":["Source: ORES 'Règlement de raccordement au réseau de distribution gaz' for connection capacity below 250 m³(n)/h, as approved by the CWaPE management committee on 24 April 2014 (erratum 16 May 2014), archived PDF SHA-256 6dceb5d8…; Poppler text extraction. These are distribution-system-operator connection conditions approved by the Walloon regulator, not legislation; they are subordinate to the Walloon gas technical regulation (R.T. Gaz, AGW of 12 July 2007), which prevails in case of conflict.","In-force status not verified: the regulation says it may be adapted at any time with CWaPE approval and that a new version published on the ORES website replaces it; whether ORES still applies this 2014 text on 9 December 2026, and whether the 2007 R.T. Gaz has since been replaced, was not checked.","'URD' (utilisateur du réseau de distribution) is the network user whose internal installation is connected, normally the building owner or occupant; a construction company is the URD only for its own premises and otherwise acts for the URD or owner, so the duties fall on the client unless the contract transfers them.","'Immediate vicinity' is not defined. A related but narrower binding duty is R.T. Gaz art. 57, § 1 (where parts of the distribution network risk being damaged or affected by works near the connection by the URD or the building owner, they must consult the GRD beforehand; it does not require following the GRD's advice and sets no cost rule), stated with ORES IV.e and IV.f in lk-ca24060f-521f-4f10-bdb7-4c192fedf94d and alone in lk-49b550b4-7673-45bd-8e8a-8514c5bdffe8 (lk-e8a45c5b-e92e-4329-9570-c2836e548b95, cited earlier, is now SPLIT).","LR5 improvement 2026-12-24: created as an atomic successor of lk-4110802e-d69f-46a6-8c7e-223eb57b7be2 (split after two blind Opus initial reviews, claude-w25-rev-a and claude-w25-rev-b, package lp-96303a61ae5de47dbd2799a0, found the record compound).","LR5 improvement 2026-12-24 (claude-w25-imp, after the final reviews claude-w25-rev-a and claude-w25-rev-b, package lp-ebbddd16d7725dd4f61b5a2f): replaced the cross-reference to the SPLIT record lk-e8a45c5b with its active successor lk-ca24060f and the related R.T. Gaz art. 57, § 1 record lk-49b550b4.","Research proposition only (PROPOSED, review null): not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-4110802e-d69f-46a6-8c7e-223eb57b7be2","evidenceIds":["e1","e2","e3"],"note":"Atomic successor: IV.k, consultation on works near the pipes and cost of the resulting connection changes."}]}
```

## lk-4f827445-cfa9-46ce-909d-e12d940fecfd

- inputSha256: `a774abaf007ff9fcb16a23ec8718a3653c39fb1eb205c04a1c17a0d4c43ea92f`
- dependencyDigests: `{}`
- passages: ores-gas-connection-regulation-2014/p-1914116695af3a2bb4faed0b (context), ores-gas-connection-regulation-2014/p-01da4f17471b764394106792 (cited), ores-gas-connection-regulation-2014/p-58a6bc8b1d19e2083b736af4 (context), walloon-gas-distribution-technical-regulation-2007/p-b44412462777644604ebd23b (context), walloon-gas-distribution-technical-regulation-2007/p-2491b7580082840cc68759d6 (cited), walloon-gas-distribution-technical-regulation-2007/p-423f15af7c1bf536cb4432be (context), ores-gas-connection-regulation-2014/p-8e71fdaee0dc722a1a8afc69 (context), ores-gas-connection-regulation-2014/p-afcd98fd8fa896f903c85aaa (cited), ores-gas-connection-regulation-2014/p-7e627905c13a74907da494c3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4f827445-cfa9-46ce-909d-e12d940fecfd","kind":"obligation","title":"Space for the gas meter (ORES connections below 250 m³(n)/h): under the binding R.T. Gaz art. 61, § 1 the URD makes available to the GRD a part of wall or a space (possibly land) of appropriate dimensions for the metering device and possibly other equipment linked to the connection, its extent and location determined in consultation taking account of the URD's interest in a free standard connection; ORES section III.c.5 adds as operator terms that the GRD is entitled to one or more spaces, rooms or places it deems suitable in the owner's building or the building occupied by the URD, also for any pressure-reducing installations, and that the owner's or URD's duty is free of charge for the GRD where the GRD's installations serve only that building and its annexes","jurisdiction":"BE-WAL","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-01da4f17471b764394106792","quote":"Dans le cadre des prescriptions du R.T. GAZ, le GRD a le droit de disposer d’un ou de plusieurs\nespaces/locaux ou endroits, dans l’immeuble du propriétaire ou occupé par l’URD, jugé(s) par lui\nconvenable(s) pour y regrouper les dispositifs de comptage, les autres appareillages de\nraccordement et, le cas échéant, des installations de détente."},{"id":"e2","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-01da4f17471b764394106792","quote":"L’étendue et l’emplacement de cet espace sont déterminés en concertation, en tenant compte de\nl’intérêt de l’URD d’obtenir le bénéfice d’un raccordement standard gratuit et dans le respect du\nrèglement de raccordement."},{"id":"e3","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-01da4f17471b764394106792","quote":"L’obligation dans le chef du propriétaire ou de l’URD de mettre à disposition pareil local ou\nemplacement est gratuite pour le GRD si les installations du GRD ne desservent que l’immeuble\nconcerné ainsi que ses annexes éventuelles."},{"id":"e4","sourceId":"walloon-gas-distribution-technical-regulation-2007","passageId":"p-2491b7580082840cc68759d6","quote":"§1er. Afin d'installer le dispositif de comptage et, éventuellement, d'autres appareils reliés à l'ouvrage de raccordement, l'URD met à disposition du GRD une partie de mur ou un espace (éventuellement un terrain) de dimensions appropriées. L'étendue et l'emplacement de cet espace sont déterminés en concertation, en tenant compte de l'intérêt de l'URD d'obtenir le bénéfice d'un raccordement standard gratuit."},{"id":"e5","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-afcd98fd8fa896f903c85aaa","quote":"En cas de contradiction entre le présent document et le R.T. Gaz,\nles dispositions de ce dernier primeront."}],"actor":{"text":"Binding (R.T. Gaz art. 61, § 1): the URD, which makes the space available to the GRD. ORES III.c.5 also names the building owner as bound to provide it; the GRD is entitled to it.","evidenceIds":["e4","e1","e3"]},"action":{"text":"Makes available to the GRD a part of wall or a space (possibly land) of appropriate dimensions to install the metering device and possibly other equipment linked to the connection (R.T. Gaz art. 61, § 1); under ORES III.c.5 (operator terms), a room or space the GRD deems suitable for the meters, other connection equipment and any pressure-reducing installations, free of charge where the GRD's installations serve only that building and its annexes.","evidenceIds":["e4","e1","e3"]},"conditions":[{"text":"The extent and location of the space are determined in consultation, taking into account the URD's interest in a free standard connection (R.T. Gaz art. 61, § 1); ORES adds 'and in compliance with the connection regulation'.","evidenceIds":["e4","e2"]},{"text":"Operator term (ORES III.c.5): free of charge for the GRD where its installations serve only the building concerned and its annexes; in case of contradiction the R.T. Gaz prevails.","evidenceIds":["e3","e5"]}],"limitations":["Source: ORES 'Règlement de raccordement au réseau de distribution gaz' for connection capacity below 250 m³(n)/h, as approved by the CWaPE management committee on 24 April 2014 (erratum 16 May 2014), archived PDF SHA-256 6dceb5d8…; Poppler text extraction. These are distribution-system-operator connection conditions approved by the Walloon regulator, not legislation; they are subordinate to the Walloon gas technical regulation (R.T. Gaz, AGW of 12 July 2007, archived as walloon-gas-distribution-technical-regulation-2007), which prevails in case of conflict. The core duty of the URD to provide a space of appropriate dimensions is binding law in R.T. Gaz art. 61, § 1; the owner as alternative obligor, the GRD's judgment of suitability, the pressure-reducing installations and the free-of-charge rule come from the ORES text only.","In-force status not verified: the regulation says it may be adapted at any time with CWaPE approval and that a new version published on the ORES website replaces it; whether ORES still applies this 2014 text on 9 December 2026, and whether the 2007 R.T. Gaz has since been replaced, was not checked.","'URD' (utilisateur du réseau de distribution) is the network user whose internal installation is connected, normally the building owner or occupant; a construction company is the URD only for its own premises and otherwise acts for the URD or owner, so the duties fall on the client unless the contract transfers them.","The text does not say what is owed where the GRD's installations also serve other buildings. A special agreement (free provision, transfer, long lease, easement) may formalise the provision on request of either party; it was read and not claimed. The GRD's technical prescriptions referred to are not archived, except ORES sheets G-02 (ores-gas-meter-location-g02) and G-04 (ores-gas-meter-room-g04), which are operator prescriptions (not law) covered by their own records (for example lk-91c54c9c-bb98-4c92-b931-3dcf15e68ee2 and lk-e1d19b0a-c3f0-4941-b6ff-72203ff2d402).","LR5 improvement 2026-12-24: created as an atomic successor of lk-26f3eedc-9c3d-4dd4-9bba-8ce15ab02b9a (split after two blind Opus initial reviews, claude-w25-rev-a and claude-w25-rev-b, package lp-96303a61ae5de47dbd2799a0, found the record compound).","LR5 improvement 2026-12-24 (claude-w25-imp, after the final reviews claude-w25-rev-a and claude-w25-rev-b, package lp-ebbddd16d7725dd4f61b5a2f): added R.T. Gaz art. 61, § 1 as the binding basis of the duty and marked the ORES additions as operator terms.","Research proposition only (PROPOSED, review null): not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-26f3eedc-9c3d-4dd4-9bba-8ce15ab02b9a","evidenceIds":["e1","e2","e3"],"note":"Atomic successor: III.c.5, provision of a meter room or space, free where the GRD's installations serve only that building."}]}
```

## lk-79adeec6-10f4-49f1-a575-19782ab48daa

- inputSha256: `9858fb2269c2d895d83a266e6eafd1ad9164e4246119c269be0d47dcb372866f`
- dependencyDigests: `{"lk-745c08a6-6658-4489-bc10-6a69d60a40ef": "20c3cc6d422e74b701a05dcb2c86eef5b2d3d5563c2ddfb120add6af4d2a5997"}`
- passages: ores-gas-connection-regulation-2014/p-48d5d9316f031b5fc9717540 (context), ores-gas-connection-regulation-2014/p-30601f05a5444b8100abacbe (cited), ores-gas-connection-regulation-2014/p-3b4f7d75ce1f7df4ec20826b (context), ores-gas-connection-regulation-2014/p-8e71fdaee0dc722a1a8afc69 (context), ores-gas-connection-regulation-2014/p-afcd98fd8fa896f903c85aaa (cited), ores-gas-connection-regulation-2014/p-7e627905c13a74907da494c3 (context), walloon-gas-distribution-technical-regulation-2007/p-404809cd50f6aa86f21300a6 (context), walloon-gas-distribution-technical-regulation-2007/p-becc2f06f23ac5612d6ba6b3 (cited), walloon-gas-distribution-technical-regulation-2007/p-6c6ac840b312bb23950c12b3 (context), walloon-gas-distribution-technical-regulation-2007/p-52c2b1df27bd60b447f7e0c5 (context), walloon-gas-distribution-technical-regulation-2007/p-24e01ee4c578d8e5093daab7 (cited), walloon-gas-distribution-technical-regulation-2007/p-921ddff437c66a860408721f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-79adeec6-10f4-49f1-a575-19782ab48daa","kind":"obligation","title":"Access of the GRD to installations and the connection (ORES connections below 250 m³(n)/h): the binding R.T. Gaz requires the URD to give the GRD permanent access, or access immediately and at any time on a simple oral request of a qualified GRD delegate, to the installations on its site that the GRD owns or uses (art. 17, § 2, stated in lk-745c08a6), and recognises the GRD's right to access the URD's own installations, even in use, when safety, operation or network management require it (art. 20, § 3); ORES section IV.k (operator term) has the URD ensure easy access at any time to its installations and the connection, including the meter, even on a simple verbal request, and, if for any reason the GRD cannot access an installation to intervene, the GRD charges the URD or the building owner directly all costs of covering the resulting prejudice","jurisdiction":"BE-WAL","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-30601f05a5444b8100abacbe","quote":"L’URD s’engage à assurer l’accès aisé, à tout moment, à ses installations et au raccordement (en ce\ncompris le dispositif de comptage) au profit du GRD et de ses préposés, même sur simple demande\nverbale"},{"id":"e2","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-30601f05a5444b8100abacbe","quote":"Si, pour une raison quelconque, le GRD ne peut accéder à une installation afin d’y exécuter une\nintervention, il facturera directement à l’URD ou au propriétaire de l’immeuble concerné tous les coûts\nrelatifs à la couverture du préjudice qui en découle."},{"id":"e3","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-afcd98fd8fa896f903c85aaa","quote":"l’URD est le seul tenu et bénéficiaire des obligations et droits le concernant issus du\nprésent Règlement"},{"id":"e4","sourceId":"walloon-gas-distribution-technical-regulation-2007","passageId":"p-becc2f06f23ac5612d6ba6b3","quote":"§2. Le GRD a le droit d'accéder à toutes les installations sur lesquelles il possède le droit de propriété ou de jouissance et qui se trouvent sur le site de l'URD. L'URD veille à ce que le GRD y ait un accès permanent ou prend les mesures nécessaires pour le lui donner immédiatement et en tout temps sur simple requête verbale d'un délégué qualifié du GRD."},{"id":"e5","sourceId":"walloon-gas-distribution-technical-regulation-2007","passageId":"p-24e01ee4c578d8e5093daab7","quote":"§3. L'URD reconnaît au GRD le droit d'accéder à ses installations, même en cours d'utilisation, lorsque des raisons de sécurité, d'exploitation ou de gestion du réseau l'exigent."},{"id":"e6","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-afcd98fd8fa896f903c85aaa","quote":"En cas de contradiction entre le présent document et le R.T. Gaz,\nles dispositions de ce dernier primeront."}],"actor":{"text":"The URD (network user), bound by R.T. Gaz arts. 17, § 2 and 20, § 3 and, under ORES section II, the only party bound by the regulation's obligations; a contractor acting for it is bound only through its contract with the URD. The cost recovery may be charged to the URD or to the owner of the building concerned.","evidenceIds":["e4","e5","e1","e3","e2"]},"action":{"text":"Ensures that the GRD has permanent access to the installations on its site that the GRD owns or uses, or gives it immediately and at any time on a simple oral request of a qualified GRD delegate (art. 17, § 2), and allows access to its own installations, even in use, when safety, operation or network management require it (art. 20, § 3); under ORES IV.k it ensures easy access at any time to its installations and the connection, including the meter, even on a verbal request.","evidenceIds":["e4","e5","e1"]},"conditions":[{"text":"Binding scope: art. 17, § 2 covers installations on the URD's site over which the GRD has ownership or use; for the URD's own installations art. 20, § 3 grants access when safety, operation or network management require it. The ORES IV.k wording (access at any time to the URD's installations, without that condition) is an operator term; in case of contradiction the R.T. Gaz prevails.","evidenceIds":["e4","e5","e1","e6"]}],"quantities":[{"text":"Operator term (ORES IV.k): if for any reason the GRD cannot access an installation to intervene, it charges the URD or the building owner all costs of covering the resulting prejudice; no amount is set.","evidenceIds":["e2"]}],"limitations":["Source: ORES 'Règlement de raccordement au réseau de distribution gaz' for connection capacity below 250 m³(n)/h, as approved by the CWaPE management committee on 24 April 2014 (erratum 16 May 2014), archived PDF SHA-256 6dceb5d8…; Poppler text extraction. These are distribution-system-operator connection conditions approved by the Walloon regulator, not legislation; they are subordinate to the Walloon gas technical regulation (R.T. Gaz, AGW of 12 July 2007, archived as walloon-gas-distribution-technical-regulation-2007), which prevails in case of conflict. The access duty has a binding basis in R.T. Gaz art. 17, § 2 (also stated, with the ≥250 m³(n)/h regulation, in lk-745c08a6-6658-4489-bc10-6a69d60a40ef) and art. 20, § 3; the extension to unconditional access to the URD's own installations and the cost recovery come from the ORES text only.","In-force status not verified: the regulation says it may be adapted at any time with CWaPE approval and that a new version published on the ORES website replaces it; whether ORES still applies this 2014 text on 9 December 2026, and whether the 2007 R.T. Gaz has since been replaced, was not checked.","'URD' (utilisateur du réseau de distribution) is the network user whose internal installation is connected, normally the building owner or occupant; a construction company is the URD only for its own premises and otherwise acts for the URD or owner, so the duties fall on the client unless the contract transfers them.","Access by the GRD without notice on serious suspicion of fraud (p-d8a7e5958731ad1f466a1df2) was read and not claimed. Interruption of access where the connection becomes inaccessible is a separate successor of lk-4110802e-d69f-46a6-8c7e-223eb57b7be2.","LR5 improvement 2026-12-24: created as an atomic successor of lk-4110802e-d69f-46a6-8c7e-223eb57b7be2 (split after two blind Opus initial reviews, claude-w25-rev-a and claude-w25-rev-b, package lp-96303a61ae5de47dbd2799a0, found the record compound).","A manifest refusal by the URD to comply with art. 20, § 3 allows the GRD to interrupt access in accordance with art. 131 (art. 20, § 4); interruption is stated in lk-24d45954-c25a-43be-bd55-89469102e827 and was not claimed here.","LR5 improvement 2026-12-24 (claude-w25-imp, after the final reviews claude-w25-rev-a and claude-w25-rev-b, package lp-ebbddd16d7725dd4f61b5a2f): added the binding R.T. Gaz art. 17, § 2 and art. 20, § 3 and the ORES subordination clause, stated the ORES IV.k wording and cost recovery as operator terms, named the building owner as possible debtor of the costs, and linked lk-745c08a6 for art. 17, § 2.","Research proposition only (PROPOSED, review null): not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-4110802e-d69f-46a6-8c7e-223eb57b7be2","evidenceIds":["e1","e2","e3"],"note":"Atomic successor: IV.k, access duty and cost of a failed access."},{"type":"DEPENDS_ON","target":"lk-745c08a6-6658-4489-bc10-6a69d60a40ef","evidenceIds":["e4","e6"],"note":"The binding access duty for GRD-owned or GRD-used installations on the URD's site (R.T. Gaz art. 17, § 2) is stated in lk-745c08a6; the ORES IV.k access duty is subordinate to it."}]}
```

## lk-b5cdabd4-75a3-4ff2-94ce-05bf964227f4

- inputSha256: `204bd5634b2d365426e9e146d7af1dc1f3c7925281dd0c2337c3ec13799095bf`
- dependencyDigests: `{}`
- passages: ores-gas-connection-regulation-2014/p-b6100e79692c5415cc8ad4e2 (context), ores-gas-connection-regulation-2014/p-6960a1cbd78d5d3a2991f1ec (cited), ores-gas-connection-regulation-2014/p-2b1a42446c288b18d374092c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b5cdabd4-75a3-4ff2-94ce-05bf964227f4","kind":"financial","title":"ORES gas connection regulation (2014), section IX.a: the costs of renewing a connection at the end of its life are included in the network-use (conveyance) tariff ('tarif d'acheminement') for the part owned by the GRD, provided the replacement is not a pretext for a reinforcement or a change of route requested by the URD; if it is, a contribution is invoiced to the URD","jurisdiction":"BE-WAL","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-6960a1cbd78d5d3a2991f1ec","quote":"les coûts du renouvellement d’un raccordement arrivé en fin de vie sont également compris dans le\ntarif d’acheminement - en ce qui concerne la partie dont le GRD est propriétaire - pour autant que ce\nremplacement ne soit pas prétexte à un renforcement ni à une modification du tracé de raccordement\ndemandé par l’URD. Si tel était le cas, une intervention serait facturée à l’URD."}],"actor":{"text":"The GRD (renewal at its cost within the tariff) and the URD (invoiced where the renewal serves a reinforcement or route change it requested).","evidenceIds":["e1"]},"action":{"text":"Renewal of an end-of-life connection (GRD-owned part) is covered by the network-use (conveyance) tariff ('tarif d'acheminement'); where it is a pretext for a reinforcement or route change requested by the URD, a contribution ('une intervention') is invoiced to the URD.","evidenceIds":["e1"]},"exceptions":[{"text":"Not covered where the replacement is a pretext for a reinforcement or a change of connection route requested by the URD; a contribution is then invoiced to the URD.","evidenceIds":["e1"]}],"limitations":["Source: ORES 'Règlement de raccordement au réseau de distribution gaz' for connection capacity below 250 m³(n)/h, as approved by the CWaPE management committee on 24 April 2014 (erratum 16 May 2014), archived PDF SHA-256 6dceb5d8…; Poppler text extraction. These are distribution-system-operator connection conditions approved by the Walloon regulator, not legislation; they are subordinate to the Walloon gas technical regulation (R.T. Gaz, AGW of 12 July 2007), which prevails in case of conflict.","In-force status not verified: the regulation says it may be adapted at any time with CWaPE approval and that a new version published on the ORES website replaces it; whether ORES still applies this 2014 text on 9 December 2026, and whether the 2007 R.T. Gaz has since been replaced, was not checked.","'URD' (utilisateur du réseau de distribution) is the network user whose internal installation is connected, normally the building owner or occupant; a construction company is the URD only for its own premises and otherwise acts for the URD or owner, so the duties fall on the client unless the contract transfers them.","Extraction: the PDF has no article numbers; from PDF page 25 on, the passages are mechanically labelled 'Art. 25quinquies § 4' because the reproduced decree articles precede them. Section references (III.c.3 etc.) are the document's own headings.","Tariffs: the archived text (IX.a) refers to tariffs approved or imposed by the CREG under the Royal Decree of 2 September 2008; which authority sets gas distribution tariffs in December 2026 is not stated in the archived sources, and the amounts are not in this source.","LR5 improvement 2026-12-24: created as an atomic successor of lk-44f0ad79-23d1-47c3-bf86-bcb4ab9a50b3 (split after two blind Opus initial reviews, claude-w25-rev-a and claude-w25-rev-b, package lp-96303a61ae5de47dbd2799a0, found the record compound).","LR5 improvement 2026-12-24 (claude-w25-imp, after the final reviews claude-w25-rev-a and claude-w25-rev-b, package lp-ebbddd16d7725dd4f61b5a2f): 'tarif d'acheminement' is now rendered as the network-use (conveyance) tariff rather than 'transport tariff', since in Belgian gas terminology 'transport' denotes transmission (non-material wording change).","Research proposition only (PROPOSED, review null): not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-44f0ad79-23d1-47c3-bf86-bcb4ab9a50b3","evidenceIds":["e1"],"note":"Atomic successor: IX.a, end-of-life renewal within the transport tariff."}]}
```

## lk-bd3fb364-fd9b-4d29-a2b1-b7217177db14

- inputSha256: `14d128b28f26634d3dbf504c137f9f528d13f116929ba4a4ddf305003d46c230`
- dependencyDigests: `{}`
- passages: ores-gas-connection-regulation-2014/p-01da4f17471b764394106792 (context), ores-gas-connection-regulation-2014/p-58a6bc8b1d19e2083b736af4 (cited), ores-gas-connection-regulation-2014/p-c97651b46759f330a4fc97fa (cited), ores-gas-connection-regulation-2014/p-ff3a578d47db1e14c5b70071 (context), walloon-gas-distribution-technical-regulation-2007/p-bea273380d6c8690331a0604 (context), walloon-gas-distribution-technical-regulation-2007/p-166631024b0ff3078cc79cc7 (cited), walloon-gas-distribution-technical-regulation-2007/p-b8f0426f0a6335e47ab987db (cited), walloon-gas-distribution-technical-regulation-2007/p-6f49b19c48c9611ab1c0d3b1 (context), walloon-gas-distribution-technical-regulation-2007/p-6655cefb196d3755b37203f8 (context), walloon-gas-distribution-technical-regulation-2007/p-7edf6518ff9da6e4717b9eb4 (cited), walloon-gas-distribution-technical-regulation-2007/p-41208395659463b44ba7af5e (context), ores-gas-connection-regulation-2014/p-8e71fdaee0dc722a1a8afc69 (context), ores-gas-connection-regulation-2014/p-afcd98fd8fa896f903c85aaa (cited), ores-gas-connection-regulation-2014/p-7e627905c13a74907da494c3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-bd3fb364-fd9b-4d29-a2b1-b7217177db14","kind":"obligation","title":"Several suppliers for one gas access point (ORES connections below 250 m³(n)/h): under the binding R.T. Gaz art. 110, § 2, by derogation from the rule of one supplier per access point, a non-residential URD whose usage profile is recorded by telemetering that intends to choose several suppliers simultaneously for a single access point concludes with one of them the agreements needed for it to assume all supplier obligations of the R.T. Gaz, or failing that must apply for a limited supply licence to become its own supplier (art. 161: several suppliers require telemetered recording of the profile); ORES section III.c.6 repeats the arrangement for 'the final customer' and adds as operator terms that the GRD's responsibility is limited to the overall metering, the main supplier splitting consumption, that it applies only where the flow is measured, and that the designation of the supplier or suppliers must last at least three months (whether that applies generally is not determined)","jurisdiction":"BE-WAL","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-58a6bc8b1d19e2083b736af4","quote":"Le client\nfinal peut avoir pour un point d'accès plusieurs fournisseurs titulaires d'une licence de fourniture\nvalable. Pour ce faire, il doit passer un contrat avec un des fournisseurs pour qu’il assume toutes les\nobligations imposées par le R.T. Gaz."},{"id":"e2","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-58a6bc8b1d19e2083b736af4","quote":"La responsabilité du gestionnaire du réseau de distribution se\nlimite à la mesure globale, le fournisseur principal se chargeant lui-même de répartir les"},{"id":"e3","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-c97651b46759f330a4fc97fa","quote":"Cette disposition n'est applicable que lorsque\nle débit est mesuré."},{"id":"e4","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-c97651b46759f330a4fc97fa","quote":"La désignation du ou des fournisseurs doit avoir une durée minimale de 3 mois."},{"id":"e5","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-c97651b46759f330a4fc97fa","quote":"consommations entre les fournisseurs du point d’accès."},{"id":"e6","sourceId":"walloon-gas-distribution-technical-regulation-2007","passageId":"p-166631024b0ff3078cc79cc7","quote":"§1er. L'URD, visé à l'article 109 , choisit pour chaque point d'accès un fournisseur, détenteur d'une licence de fourniture valable. Il conclut un contrat avec lui."},{"id":"e7","sourceId":"walloon-gas-distribution-technical-regulation-2007","passageId":"p-b8f0426f0a6335e47ab987db","quote":"§2. Par dérogation au §1er, l'URD non résidentiel dont le profil d'utilisation est enregistré par télérelève qui entend choisir simultanément plusieurs fournisseurs pour un point d'accès unique conclut avec l'un d'eux les accords nécessaires pour que celui-ci assume toutes les obligations du présent R.T.GAZ imputables au fournisseur. A défaut, l'URD est tenu de demander une licence de fourniture limitée conforme aux dispositions de l'article 30 du décret, lui permettant de devenir son propre fournisseur."},{"id":"e8","sourceId":"walloon-gas-distribution-technical-regulation-2007","passageId":"p-7edf6518ff9da6e4717b9eb4","quote":"Art. 161.\nDans le cas où l'URD choisit plusieurs fournisseurs simultanément, son profil d'utilisation doit être enregistré par télérelève."},{"id":"e9","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-afcd98fd8fa896f903c85aaa","quote":"En cas de contradiction entre le présent document et le R.T. Gaz,\nles dispositions de ce dernier primeront."}],"actor":{"text":"Binding (R.T. Gaz art. 110, § 2): a non-residential URD (producer, storage undertaking or final customer, art. 109) whose usage profile is recorded by telemetering and that intends to choose several suppliers simultaneously for one access point. ORES III.c.6 speaks of 'the final customer' without these limits; the R.T. Gaz prevails.","evidenceIds":["e7","e6","e1","e9"]},"action":{"text":"Concludes with one of the suppliers the agreements needed for it to assume all supplier obligations of the R.T. Gaz; failing that, applies for a limited supply licence under art. 30 of the gas decree, allowing it to become its own supplier.","evidenceIds":["e7","e1"]},"conditions":[{"text":"Binding: the derogation applies only to a non-residential URD whose usage profile is recorded by telemetering (art. 110, § 2); where several suppliers are chosen simultaneously, the profile must be recorded by telemetering (art. 161). Otherwise the URD chooses one supplier holding a valid supply licence for each access point and contracts with it (art. 110, § 1).","evidenceIds":["e7","e8","e6"]},{"text":"Operator term (ORES III.c.6): applies only where the flow is measured.","evidenceIds":["e3"]},{"text":"Operator term (ORES III.c.6): the GRD's responsibility is limited to the overall metering; the main supplier splits consumption between the suppliers of the access point.","evidenceIds":["e2","e5"]}],"timing":[{"text":"The designation of the supplier or suppliers must last at least three months; the sentence follows the multi-supplier rules and also says 'du ou des fournisseurs', so whether it applies to every supplier designation is not determined.","evidenceIds":["e4"]}],"quantities":[{"text":"Minimum duration of the designation: 3 months.","evidenceIds":["e4"]}],"limitations":["Source: ORES 'Règlement de raccordement au réseau de distribution gaz' for connection capacity below 250 m³(n)/h, as approved by the CWaPE management committee on 24 April 2014 (erratum 16 May 2014), archived PDF SHA-256 6dceb5d8…; Poppler text extraction. These are distribution-system-operator connection conditions approved by the Walloon regulator, not legislation; they are subordinate to the Walloon gas technical regulation (R.T. Gaz, AGW of 12 July 2007, archived as walloon-gas-distribution-technical-regulation-2007), which prevails in case of conflict. The multi-supplier arrangement itself is binding law in R.T. Gaz art. 110, § 2 and art. 161, which limit it to non-residential URDs with telemetered profiles.","In-force status not verified: the regulation says it may be adapted at any time with CWaPE approval and that a new version published on the ORES website replaces it; whether ORES still applies this 2014 text on 9 December 2026, and whether the 2007 R.T. Gaz has since been replaced, was not checked.","'URD' (utilisateur du réseau de distribution) is the network user whose internal installation is connected, normally the building owner or occupant; a construction company is the URD only for its own premises and otherwise acts for the URD or owner, so the duties fall on the client unless the contract transfers them.","The supplier obligations to be assumed are those the archived R.T. Gaz imposes on suppliers, notably in its access code (Title IV); they are not itemised here. The limited supply licence rests on art. 30 of the Walloon gas market decree of 19 December 2002, which is not archived; its conditions are unknown. Art. 110, § 2 further says that the supplier provisions of the R.T. Gaz then apply to the URD (not quoted). This is a supply-market arrangement with little bearing on construction work.","LR5 improvement 2026-12-24: created as an atomic successor of lk-2faff152-1a7f-4165-8de7-2af3f6c5534e (split after two blind Opus initial reviews, claude-w25-rev-a and claude-w25-rev-b, package lp-96303a61ae5de47dbd2799a0, found the record compound).","LR5 improvement 2026-12-24 (claude-w25-imp, after the final reviews claude-w25-rev-a and claude-w25-rev-b, package lp-ebbddd16d7725dd4f61b5a2f): added the binding R.T. Gaz art. 110, §§ 1-2 and art. 161: only a non-residential URD with a telemetered profile may choose several suppliers simultaneously, contracting with one of them or else applying for a limited supply licence; the ORES terms are stated as operator conditions; corrected the statement that the R.T. Gaz is not archived.","Research proposition only (PROPOSED, review null): not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-2faff152-1a7f-4165-8de7-2af3f6c5534e","evidenceIds":["e1","e2","e3","e4","e5"],"note":"Atomic successor: III.c.6, several suppliers for one access point (measured flow only) and the three-month minimum designation."}]}
```

## lk-de1412bd-0bdf-41b9-88a5-440a164eca17

- inputSha256: `feb969376534e93a3fbb9d5221a0f048bd8114d3c48361f9fdc80dcbcd311f13`
- dependencyDigests: `{}`
- passages: ores-gas-connection-regulation-2014/p-01da4f17471b764394106792 (context), ores-gas-connection-regulation-2014/p-58a6bc8b1d19e2083b736af4 (cited), ores-gas-connection-regulation-2014/p-c97651b46759f330a4fc97fa (context), walloon-gas-distribution-technical-regulation-2007/p-bea273380d6c8690331a0604 (context), walloon-gas-distribution-technical-regulation-2007/p-166631024b0ff3078cc79cc7 (cited), walloon-gas-distribution-technical-regulation-2007/p-b8f0426f0a6335e47ab987db (context), walloon-gas-distribution-technical-regulation-2007/p-f0bf0196424d395c68ecc681 (context), walloon-gas-distribution-technical-regulation-2007/p-fb0fe00dca7551fa38463e34 (cited), walloon-gas-distribution-technical-regulation-2007/p-303671e15cb9b597212357ce (context), walloon-gas-distribution-technical-regulation-2007/p-7db622b7fac0151615214e26 (context), walloon-gas-distribution-technical-regulation-2007/p-5ce2fbd4cd4a3dcfef548d1e (cited), walloon-gas-distribution-technical-regulation-2007/p-115e7aa8afd0d6ce0f771293 (context), ores-gas-connection-regulation-2014/p-8e71fdaee0dc722a1a8afc69 (context), ores-gas-connection-regulation-2014/p-afcd98fd8fa896f903c85aaa (cited), ores-gas-connection-regulation-2014/p-7e627905c13a74907da494c3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-de1412bd-0bdf-41b9-88a5-440a164eca17","kind":"obligation","title":"Supply contract and access register before a gas connection is put into service (ORES connections below 250 m³(n)/h): under the binding R.T. Gaz the URD chooses for each access point a supplier holding a valid supply licence and concludes a contract with it (art. 110, § 1), access to the network requires a validly concluded supply contract for the access points (art. 123), and an access point is put into service only after its data are recorded in the GRD's access register and the connection code has been complied with (art. 97); ORES section III.c.6 repeats this as an operator term: before commissioning the URD must conclude a supply contract with a supplier licensed in the Walloon Region, which registers it in the GRD's access register (move-in), and, subject notably to the other provisions of sections III and VIII, a connection is put into service only after the URD's supplier is registered","jurisdiction":"BE-WAL","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-58a6bc8b1d19e2083b736af4","quote":"Avant la mise en service du raccordement, l’URD a l’obligation de conclure un contrat de fourniture avec\nun Fournisseur titulaire d’une licence en Région wallonne. Le Fournisseur l’enregistre informatiquement\ndans le registre d’accès du GRD (Move-in)."},{"id":"e2","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-58a6bc8b1d19e2083b736af4","quote":"Sous réserve des dispositions reprises notamment sous le\nprésent article III. et sous l’article VIII, un raccordement n’est mis en service qu’après l’enregistrement\ndu Fournisseur de l’URD dans le registre d’accès tenu par le GRD."},{"id":"e3","sourceId":"walloon-gas-distribution-technical-regulation-2007","passageId":"p-166631024b0ff3078cc79cc7","quote":"§1er. L'URD, visé à l'article 109 , choisit pour chaque point d'accès un fournisseur, détenteur d'une licence de fourniture valable. Il conclut un contrat avec lui."},{"id":"e4","sourceId":"walloon-gas-distribution-technical-regulation-2007","passageId":"p-fb0fe00dca7551fa38463e34","quote":"Art. 97.\nUn point d'accès n'est mis en service qu'après que les données relatives à ce point d'accès aient été enregistrées dans le registre d'accès du GRD et que les dispositions du présent Code aient été respectées."},{"id":"e5","sourceId":"walloon-gas-distribution-technical-regulation-2007","passageId":"p-5ce2fbd4cd4a3dcfef548d1e","quote":"pour les points d'accès visés par la demande d'accès, couvrant la durée d'accès, un contrat de fourniture est valablement conclu entre un fournisseur et l'URD"},{"id":"e6","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-afcd98fd8fa896f903c85aaa","quote":"En cas de contradiction entre le présent document et le R.T. Gaz,\nles dispositions de ce dernier primeront."}],"actor":{"text":"The URD of the connection (a producer, storage undertaking or final customer, R.T. Gaz art. 109; for a new build normally the client, a contractor only where it is itself the URD of a site connection).","evidenceIds":["e3","e1"]},"action":{"text":"Chooses a supplier holding a valid supply licence for each access point and concludes a supply contract with it (R.T. Gaz art. 110, § 1); under ORES III.c.6 this must be done before the connection is put into service, with a supplier licensed in the Walloon Region, which registers it in the GRD's access register.","evidenceIds":["e3","e1"]},"conditions":[{"text":"Binding: an access point is put into service only after its data are recorded in the GRD's access register and the provisions of the connection code have been complied with (art. 97); access to the network requires, among other conditions, a supply contract validly concluded between a supplier and the URD for the access points concerned, covering the access period (art. 123).","evidenceIds":["e4","e5"]},{"text":"Operator term (ORES III.c.6): subject notably to the other provisions of section III (for example the conformity certificate of III.c.3) and of section VIII, the connection is put into service only after the URD's supplier is registered in the access register held by the GRD; in case of contradiction the R.T. Gaz prevails.","evidenceIds":["e2","e6"]}],"timing":[{"text":"The supply contract must exist before the connection is put into service.","evidenceIds":["e1"]}],"limitations":["Source: ORES 'Règlement de raccordement au réseau de distribution gaz' for connection capacity below 250 m³(n)/h, as approved by the CWaPE management committee on 24 April 2014 (erratum 16 May 2014), archived PDF SHA-256 6dceb5d8…; Poppler text extraction. These are distribution-system-operator connection conditions approved by the Walloon regulator, not legislation; they are subordinate to the Walloon gas technical regulation (R.T. Gaz, AGW of 12 July 2007, archived as walloon-gas-distribution-technical-regulation-2007), which prevails in case of conflict. The supply contract per access point (art. 110, § 1; art. 123) and commissioning only after registration in the access register (art. 97) are binding law; the Walloon-licence wording, the move-in registration by the supplier and the 'sous réserve' of sections III and VIII come from the ORES text.","In-force status not verified: the regulation says it may be adapted at any time with CWaPE approval and that a new version published on the ORES website replaces it; whether ORES still applies this 2014 text on 9 December 2026, and whether the 2007 R.T. Gaz has since been replaced, was not checked.","'URD' (utilisateur du réseau de distribution) is the network user whose internal installation is connected, normally the building owner or occupant; a construction company is the URD only for its own premises and otherwise acts for the URD or owner, so the duties fall on the client unless the contract transfers them.","The next sentences of III.c.6 (the GRD assigns an EAN code to the access point; an access point concerns only one URD) are GRD-side rules; they were read and are not claimed here. The rules for several suppliers at one access point are in a separate successor of lk-2faff152-1a7f-4165-8de7-2af3f6c5534e.","LR5 improvement 2026-12-24: created as an atomic successor of lk-2faff152-1a7f-4165-8de7-2af3f6c5534e (split after two blind Opus initial reviews, claude-w25-rev-a and claude-w25-rev-b, package lp-96303a61ae5de47dbd2799a0, found the record compound).","The other access conditions of R.T. Gaz art. 123 (valid access request under the GRD's procedure, application of the connection code, a convention between the supplier and a shipper, compatible capacity) were read and are not claimed here.","LR5 improvement 2026-12-24 (claude-w25-imp, after the final reviews claude-w25-rev-a and claude-w25-rev-b, package lp-ebbddd16d7725dd4f61b5a2f): added the binding R.T. Gaz art. 110, § 1, art. 97 and art. 123 as the basis of the rule and stated the ORES III.c.6 wording as its operator-condition repetition.","Research proposition only (PROPOSED, review null): not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-2faff152-1a7f-4165-8de7-2af3f6c5534e","evidenceIds":["e1","e2"],"note":"Atomic successor: III.c.6, supply contract before commissioning and commissioning after the supplier's registration."}]}
```

## lk-e5bdcf77-0247-44fe-8948-1ea7d97fdab5

- inputSha256: `376a13b35ecee192c62eba1c6cff3458721ad7908c30cec4e261f57fa70cb876`
- dependencyDigests: `{}`
- passages: ores-gas-connection-regulation-2014/p-b6100e79692c5415cc8ad4e2 (context), ores-gas-connection-regulation-2014/p-6960a1cbd78d5d3a2991f1ec (cited), ores-gas-connection-regulation-2014/p-2b1a42446c288b18d374092c (cited), ores-gas-connection-regulation-2014/p-a8fc55b9227d923639ae1752 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e5bdcf77-0247-44fe-8948-1ea7d97fdab5","kind":"financial","title":"ORES gas connection regulation (2014), section IX.c: unless the offer provides special terms, the URD or its agent pays the full amount of the offer before the connection works are carried out; except where payment of the connection amounts to ordering it, the connection is put or kept in service only after full payment of the related invoices; invoicing is based on the offer amount and any supplements (IX.b)","jurisdiction":"BE-WAL","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-6960a1cbd78d5d3a2991f1ec","quote":"A défaut de modalités particulières prévues dans l’offre, l’URD ou son mandataire s’engage à verser\nla totalité du montant prévu dans l’offre avant réalisation des travaux de raccordement."},{"id":"e2","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-6960a1cbd78d5d3a2991f1ec","quote":"Sauf lorsque le paiement du raccordement équivaut commande d’un raccordement, le raccordement"},{"id":"e3","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-2b1a42446c288b18d374092c","quote":"ne pourra être mis en service ou maintenu en service qu’après le paiement intégral des factures y\nafférentes."},{"id":"e4","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-6960a1cbd78d5d3a2991f1ec","quote":"La facturation est établie sur base du montant de l’offre et des suppléments éventuels et est envoyée\nà l’URD ou son mandataire."}],"actor":{"text":"The URD or its agent (mandataire), for example a contractor ordering the connection on the client's behalf.","evidenceIds":["e1"]},"action":{"text":"Pays the full offer amount before the connection works, unless the offer provides otherwise.","evidenceIds":["e1"]},"conditions":[{"text":"Consequence of non-payment, not a condition of the prepayment duty: except where payment of the connection amounts to ordering it, the connection is put or kept in service only after full payment of the related invoices.","evidenceIds":["e2","e3"]}],"exceptions":[{"text":"Special payment terms in the offer take precedence.","evidenceIds":["e1"]}],"limitations":["Source: ORES 'Règlement de raccordement au réseau de distribution gaz' for connection capacity below 250 m³(n)/h, as approved by the CWaPE management committee on 24 April 2014 (erratum 16 May 2014), archived PDF SHA-256 6dceb5d8…; Poppler text extraction. These are distribution-system-operator connection conditions approved by the Walloon regulator, not legislation; they are subordinate to the Walloon gas technical regulation (R.T. Gaz, AGW of 12 July 2007), which prevails in case of conflict.","In-force status not verified: the regulation says it may be adapted at any time with CWaPE approval and that a new version published on the ORES website replaces it; whether ORES still applies this 2014 text on 9 December 2026, and whether the 2007 R.T. Gaz has since been replaced, was not checked.","'URD' (utilisateur du réseau de distribution) is the network user whose internal installation is connected, normally the building owner or occupant; a construction company is the URD only for its own premises and otherwise acts for the URD or owner, so the duties fall on the client unless the contract transfers them.","Extraction: the PDF has no article numbers; from PDF page 25 on, the passages are mechanically labelled 'Art. 25quinquies § 4' because the reproduced decree articles precede them. Section references (III.c.3 etc.) are the document's own headings.","Tariffs: the archived text (IX.a) refers to tariffs approved or imposed by the CREG under the Royal Decree of 2 September 2008; which authority sets gas distribution tariffs in December 2026 is not stated in the archived sources, and the amounts are not in this source.","LR5 improvement 2026-12-24: created as an atomic successor of lk-44f0ad79-23d1-47c3-bf86-bcb4ab9a50b3 (split after two blind Opus initial reviews, claude-w25-rev-a and claude-w25-rev-b, package lp-96303a61ae5de47dbd2799a0, found the record compound).","Context (IX.b, e4): invoicing is based on the offer amount and any supplements and is sent to the URD or its agent; it is a separate invoicing rule, not a condition of the prepayment duty.","LR5 improvement 2026-12-24 (claude-w25-imp, after the final reviews claude-w25-rev-a and claude-w25-rev-b, package lp-ebbddd16d7725dd4f61b5a2f): restated the commissioning hold as the consequence of non-payment and moved the IX.b invoicing sentence from the conditions to the limitations as context (non-material).","Research proposition only (PROPOSED, review null): not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-44f0ad79-23d1-47c3-bf86-bcb4ab9a50b3","evidenceIds":["e1","e2","e3","e4"],"note":"Atomic successor: IX.c, prepayment of the offer and commissioning only after full payment."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### ores-gas-connection-regulation-2014 p-30601f05a5444b8100abacbe (cited by lk-24d45954-c25a-43be-bd55-89469102e827, lk-3e4e9036-e2c9-4c4c-b0e7-c09a2a156fc3, lk-79adeec6-10f4-49f1-a575-19782ab48daa)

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

### ores-gas-connection-regulation-2014 p-3b4f7d75ce1f7df4ec20826b (cited by lk-24d45954-c25a-43be-bd55-89469102e827, lk-3878be20-9e02-496e-98b7-f290f1eb4c52, lk-3e4e9036-e2c9-4c4c-b0e7-c09a2a156fc3, lk-79adeec6-10f4-49f1-a575-19782ab48daa)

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

### ores-gas-connection-regulation-2014 p-d8a7e5958731ad1f466a1df2 (cited by lk-24d45954-c25a-43be-bd55-89469102e827, lk-3878be20-9e02-496e-98b7-f290f1eb4c52, lk-3e4e9036-e2c9-4c4c-b0e7-c09a2a156fc3)

```text
Lorsque le GRD a des raisons sérieuses de soupçonner une fraude dans le chef de l’URD, il peut
accéder, sans notification préalable, et dans les limites de ce que la loi autorise, au raccordement et
aux installations de l’URD concerné. Pendant la visite des installations de l’URD, ce dernier met à la
disposition du GRD toute l’aide nécessaire pour qu’il mène à bien sa mission.
Toute modification dans ou au local dans lequel se trouve, même partiellement, le raccordement, qui
a un effet sur l’accessibilité ou la visibilité du raccordement, ne peut être exécutée qu’en concertation
avec le GRD.
Une surveillance du raccordement doit toujours être possible.
Si, pour une raison quelconque, et sauf dans les cas prévus dans les textes légaux en vigueur, le
GRD ne peut accéder au dispositif de comptage pour réaliser une coupure, il facturera directement à
l’URD ou au propriétaire de l’immeuble concerné tous les coûts relatifs à la couverture du préjudice
qui en découle y compris les montants relatifs à l’énergie prélevée indûment sur le réseau ainsi que
de l’indemnité éventuelle qui est due en cas de dommage aux installations de comptage et/ou au
raccordement.
L’URD est tenu de réaliser, à ses frais, l’ensemble des travaux requis pour assurer la mise en
conformité de ses installations au regard des exigences en matière de protection des personnes et
des biens. En cas d’urgence ou au cas où l’URD n’aurait pas accompli les modifications requises, le
GRD pourra exécuter les travaux de déconnexion au risque et à charge de l’URD.
Les frais pour le GRD résultant du présent alinéa seront portés en compte à l’URD.
V. DISPOSITIONS RELATIVES A LA MISE A DISPOSITION D’UN DEBIT VIA LES
```

### ores-gas-connection-regulation-2014 p-8e71fdaee0dc722a1a8afc69 (context by lk-24d45954-c25a-43be-bd55-89469102e827, lk-3878be20-9e02-496e-98b7-f290f1eb4c52, lk-3e4e9036-e2c9-4c4c-b0e7-c09a2a156fc3, lk-4f827445-cfa9-46ce-909d-e12d940fecfd, lk-79adeec6-10f4-49f1-a575-19782ab48daa, lk-bd3fb364-fd9b-4d29-a2b1-b7217177db14, lk-de1412bd-0bdf-41b9-88a5-440a164eca17)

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

### ores-gas-connection-regulation-2014 p-afcd98fd8fa896f903c85aaa (cited by lk-24d45954-c25a-43be-bd55-89469102e827, lk-3878be20-9e02-496e-98b7-f290f1eb4c52, lk-3e4e9036-e2c9-4c4c-b0e7-c09a2a156fc3, lk-4f827445-cfa9-46ce-909d-e12d940fecfd, lk-79adeec6-10f4-49f1-a575-19782ab48daa, lk-bd3fb364-fd9b-4d29-a2b1-b7217177db14, lk-de1412bd-0bdf-41b9-88a5-440a164eca17)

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

### ores-gas-connection-regulation-2014 p-7e627905c13a74907da494c3 (cited by lk-24d45954-c25a-43be-bd55-89469102e827, lk-3878be20-9e02-496e-98b7-f290f1eb4c52, lk-3e4e9036-e2c9-4c4c-b0e7-c09a2a156fc3, lk-4f827445-cfa9-46ce-909d-e12d940fecfd, lk-79adeec6-10f4-49f1-a575-19782ab48daa, lk-bd3fb364-fd9b-4d29-a2b1-b7217177db14, lk-de1412bd-0bdf-41b9-88a5-440a164eca17)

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

### ores-gas-connection-regulation-2014 p-101938e5380559684cc1b6c2 (context by lk-24d45954-c25a-43be-bd55-89469102e827)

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

### walloon-gas-distribution-technical-regulation-2007 p-52c2b1df27bd60b447f7e0c5 (context by lk-24d45954-c25a-43be-bd55-89469102e827, lk-79adeec6-10f4-49f1-a575-19782ab48daa)

```text
§2. Lorsque la sécurité et la fiabilité du réseau nécessitent une intervention rapide, le GRD est en droit de mettre en demeure l'URD d'accepter les travaux de remédiation nécessaires ainsi que les délais d'exécution. Cette mise en demeure se fait par voie de courrier recommandé.
```

### walloon-gas-distribution-technical-regulation-2007 p-24e01ee4c578d8e5093daab7 (cited by lk-24d45954-c25a-43be-bd55-89469102e827, lk-79adeec6-10f4-49f1-a575-19782ab48daa)

```text
§3. L'URD reconnaît au GRD le droit d'accéder à ses installations, même en cours d'utilisation, lorsque des raisons de sécurité, d'exploitation ou de gestion du réseau l'exigent.
```

### walloon-gas-distribution-technical-regulation-2007 p-921ddff437c66a860408721f (cited by lk-24d45954-c25a-43be-bd55-89469102e827, lk-79adeec6-10f4-49f1-a575-19782ab48daa)

```text
§4. En cas de refus manifeste de la part de l'URD de se conformer aux dispositions des §2 et §3, le GRD peut interrompre l'accès de l'URD à son réseau, conformément aux dispositions de l'article 131 du présent R.T.GAZ.
```

### walloon-gas-distribution-technical-regulation-2007 p-b68ae136d49e81b7e0adc18e (context by lk-24d45954-c25a-43be-bd55-89469102e827)

```text
Art. 21.
Les travaux, y compris les inspections, tests et/ou essais, visés aux articles 18 et 19 , doivent être réalisés conformément aux dispositions et aux contrats conclus en vertu du présent R.T.GAZ, ainsi qu'aux réglementations auxquelles il se réfère.
Chapitre V
Force majeure et situation d'urgence
```

### walloon-gas-distribution-technical-regulation-2007 p-798cfc84194fa35e36c7186f (context by lk-24d45954-c25a-43be-bd55-89469102e827)

```text
Art. 130.
Sans préjudice des dispositions du titre Ier, chapitre 5 du présent R.T.GAZ, en cas d'interruption non planifiée de l'accès au réseau de distribution:
– le GRD informe le plus rapidement possible l'URD et son fournisseur, sur le problème et sa durée probable;
– le GRD, sur demande de l'URD ou de son fournisseur, fait une déclaration circonstanciée relative à cette interruption, endéans les dix jours ouvrables;
– la CWaPE est en droit d'exiger toute information complémentaire.
Section 3.3
Suspension de l'accès
```

### walloon-gas-distribution-technical-regulation-2007 p-26a90002650e434b19cfd856 (cited by lk-24d45954-c25a-43be-bd55-89469102e827)

```text
Art. 131.
Sous réserve de l'application de dispositions légales ou réglementaires applicables notamment en matière d'obligations de service public, le GRD a le droit de suspendre en tout ou en partie l'accès à son réseau de distribution durant le temps strictement nécessaire à la régularisation des situations suivantes:
– en cas de situation d'urgence;
– sans préjudice des obligations de service public relatives au client final résidentiel, si un URD ne respecte pas ses obligations financières envers le GRD, et après mise en demeure de celui-ci;
– si le fournisseur d'un URD non résidentiel manque à ses obligations financières;
– si, pour une période donnée, aucun fournisseur ou aucun affréteur n'est désigné pour le point d'accès suspendu, sans préjudice des dispositions de l'article 117, §2 ;
– si le GRD juge qu'un risque sérieux existe que le bon fonctionnement du réseau de distribution et/ou la sécurité des personnes ou du matériel sont menacées, notamment en application de l'article 100 du présent R.T.GAZ;
– si, de manière répétitive et significative,les limites contractuellement convenues de la capacité souscrite sont dépassées ou l'inadéquation entre injection du fournisseur et prélèvement de l'URD engendrent des déséquilibres.
Chapitre V
Programme d'injection/prélèvement
```

### walloon-gas-distribution-technical-regulation-2007 p-132dce364635ab5234b5d65d (context by lk-24d45954-c25a-43be-bd55-89469102e827)

```text
Art. 132.
```

### ores-gas-connection-regulation-2014 p-e0f4a23340793d413e2bf6c8 (context by lk-3878be20-9e02-496e-98b7-f290f1eb4c52)

```text
INSTALLATIONS DE RACCORDEMENT
V.a. Pression
Le GRD s’engage à mettre en œuvre tous les moyens nécessaires afin de mettre à disposition d’un
Point d’accès la pression prévue, et ce dans des conditions normales de prélèvement.
Des variations de la pression ainsi que certaines perturbations sont inévitables dans l’état actuel de la
technique et suivant ce qui peut être raisonnablement attendu de la part du GRD. En conséquence, le
GRD ne peut être tenu responsable des dommages qui résulteraient de ces phénomènes, sans
préjudice de l’application éventuelle de l’article 25 quater du Décret.
V.b. Interruption et suspension d’accès
- Interruption planifiée
Le GRD a le droit pour les URD disposant d’un raccordement dont la capacité est inférieure à 25
m³(n) par heure, d’interrompre l’accès au réseau de distribution lorsque la sécurité, la fiabilité et/ou
l’efficacité du réseau de distribution ou du raccordement nécessitent des travaux.
Le GRD a le droit, après concertation avec les URD concernés disposant d’un raccordement dont la
capacité est supérieure ou égale à 25 m³(n) par heure, d’interrompre l’accès au réseau de distribution
lorsque la sécurité, la fiabilité et/ou l’efficacité du réseau de distribution ou du raccordement
nécessitent des travaux.
Dans ces cas, le GRD s'efforce néanmoins de choisir le moment où les interruptions gênent le moins
possible l'ensemble des URD et d'en limiter le nombre et la durée.
Sauf en cas de situation d’urgence (la force majeure étant considérée comme une situation
```

### walloon-gas-distribution-technical-regulation-2007 p-020ddd37f2ca2a286248df8f (context by lk-3878be20-9e02-496e-98b7-f290f1eb4c52)

```text
§2. Sur demande de l'URD, le GRD peut accepter qu'une modification visée à l'article 102 soit considérée comme mineure. Cette modification mineure fera l'objet d'un avenant au contrat de raccordement sans qu'une étude complémentaire ne doive être effectuée.
```

### walloon-gas-distribution-technical-regulation-2007 p-aef29745394a5365abdde89c (cited by lk-3878be20-9e02-496e-98b7-f290f1eb4c52)

```text
Art. 105.
Toute modification dans ou au local dans lequel se trouve, même partiellement, le raccordement, qui a un effet sur l'accessibilité ou la visibilité du raccordement, ne peut être exécutée qu'en concertation avec le GRD. Une surveillance du raccordement doit toujours être possible.
Section 3.3
Suppression d'un ouvrage de raccordement
```

### walloon-gas-distribution-technical-regulation-2007 p-f983fcf71024e6b5c5808a67 (context by lk-3878be20-9e02-496e-98b7-f290f1eb4c52)

```text
Art. 106.
```

### ores-gas-connection-regulation-2014 p-48d5d9316f031b5fc9717540 (context by lk-3e4e9036-e2c9-4c4c-b0e7-c09a2a156fc3, lk-79adeec6-10f4-49f1-a575-19782ab48daa)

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

### ores-gas-connection-regulation-2014 p-1914116695af3a2bb4faed0b (context by lk-4f827445-cfa9-46ce-909d-e12d940fecfd)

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

### ores-gas-connection-regulation-2014 p-01da4f17471b764394106792 (cited by lk-4f827445-cfa9-46ce-909d-e12d940fecfd, lk-bd3fb364-fd9b-4d29-a2b1-b7217177db14, lk-de1412bd-0bdf-41b9-88a5-440a164eca17)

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

### ores-gas-connection-regulation-2014 p-58a6bc8b1d19e2083b736af4 (cited by lk-4f827445-cfa9-46ce-909d-e12d940fecfd, lk-bd3fb364-fd9b-4d29-a2b1-b7217177db14, lk-de1412bd-0bdf-41b9-88a5-440a164eca17)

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

### walloon-gas-distribution-technical-regulation-2007 p-b44412462777644604ebd23b (context by lk-4f827445-cfa9-46ce-909d-e12d940fecfd)

```text
Art. 61.
```

### walloon-gas-distribution-technical-regulation-2007 p-2491b7580082840cc68759d6 (cited by lk-4f827445-cfa9-46ce-909d-e12d940fecfd)

```text
§1er. Afin d'installer le dispositif de comptage et, éventuellement, d'autres appareils reliés à l'ouvrage de raccordement, l'URD met à disposition du GRD une partie de mur ou un espace (éventuellement un terrain) de dimensions appropriées. L'étendue et l'emplacement de cet espace sont déterminés en concertation, en tenant compte de l'intérêt de l'URD d'obtenir le bénéfice d'un raccordement standard gratuit.
```

### walloon-gas-distribution-technical-regulation-2007 p-423f15af7c1bf536cb4432be (context by lk-4f827445-cfa9-46ce-909d-e12d940fecfd)

```text
§2. L'URD veille à ce que l'étanchéité à l'eau et au gaz des murs traversés par l'ouvrage de raccordement, à l'exception des ouvertures de portes, fenêtres, soupiraux et de ventilation soit en tout temps conforme aux règles de l'art.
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

### ores-gas-connection-regulation-2014 p-b6100e79692c5415cc8ad4e2 (context by lk-b5cdabd4-75a3-4ff2-94ce-05bf964227f4, lk-e5bdcf77-0247-44fe-8948-1ea7d97fdab5)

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

### ores-gas-connection-regulation-2014 p-6960a1cbd78d5d3a2991f1ec (cited by lk-b5cdabd4-75a3-4ff2-94ce-05bf964227f4, lk-e5bdcf77-0247-44fe-8948-1ea7d97fdab5)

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

### ores-gas-connection-regulation-2014 p-2b1a42446c288b18d374092c (cited by lk-b5cdabd4-75a3-4ff2-94ce-05bf964227f4, lk-e5bdcf77-0247-44fe-8948-1ea7d97fdab5)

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

### ores-gas-connection-regulation-2014 p-c97651b46759f330a4fc97fa (cited by lk-bd3fb364-fd9b-4d29-a2b1-b7217177db14, lk-de1412bd-0bdf-41b9-88a5-440a164eca17)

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

### ores-gas-connection-regulation-2014 p-ff3a578d47db1e14c5b70071 (context by lk-bd3fb364-fd9b-4d29-a2b1-b7217177db14)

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

### walloon-gas-distribution-technical-regulation-2007 p-bea273380d6c8690331a0604 (context by lk-bd3fb364-fd9b-4d29-a2b1-b7217177db14, lk-de1412bd-0bdf-41b9-88a5-440a164eca17)

```text
Art. 110.
```

### walloon-gas-distribution-technical-regulation-2007 p-166631024b0ff3078cc79cc7 (cited by lk-bd3fb364-fd9b-4d29-a2b1-b7217177db14, lk-de1412bd-0bdf-41b9-88a5-440a164eca17)

```text
§1er. L'URD, visé à l'article 109 , choisit pour chaque point d'accès un fournisseur, détenteur d'une licence de fourniture valable. Il conclut un contrat avec lui.
```

### walloon-gas-distribution-technical-regulation-2007 p-b8f0426f0a6335e47ab987db (cited by lk-bd3fb364-fd9b-4d29-a2b1-b7217177db14, lk-de1412bd-0bdf-41b9-88a5-440a164eca17)

```text
§2. Par dérogation au §1er, l'URD non résidentiel dont le profil d'utilisation est enregistré par télérelève qui entend choisir simultanément plusieurs fournisseurs pour un point d'accès unique conclut avec l'un d'eux les accords nécessaires pour que celui-ci assume toutes les obligations du présent R.T.GAZ imputables au fournisseur. A défaut, l'URD est tenu de demander une licence de fourniture limitée conforme aux dispositions de l'article 30 du décret, lui permettant de devenir son propre fournisseur. Dans cette hypothèse les dispositions pertinentes qui sont, dans ce cadre, imposées aux fournisseurs par le présent R.T.GAZ, et notamment celles du présent code relatives à l'accès au réseau, lui sont applicables.
Chapitre II
Registre d'accès
```

### walloon-gas-distribution-technical-regulation-2007 p-6f49b19c48c9611ab1c0d3b1 (context by lk-bd3fb364-fd9b-4d29-a2b1-b7217177db14)

```text
Art. 111.
```

### walloon-gas-distribution-technical-regulation-2007 p-6655cefb196d3755b37203f8 (context by lk-bd3fb364-fd9b-4d29-a2b1-b7217177db14)

```text
§2. Après avis de la CWaPE, le Ministre ayant l'Energie dans ses attribution peut modifier le critère défini au §1er, en vue d'augmenter le nombre de points d'accès concernés.
```

### walloon-gas-distribution-technical-regulation-2007 p-7edf6518ff9da6e4717b9eb4 (cited by lk-bd3fb364-fd9b-4d29-a2b1-b7217177db14)

```text
Art. 161.
Dans le cas où l'URD choisit plusieurs fournisseurs simultanément, son profil d'utilisation doit être enregistré par télérelève.
```

### walloon-gas-distribution-technical-regulation-2007 p-41208395659463b44ba7af5e (context by lk-bd3fb364-fd9b-4d29-a2b1-b7217177db14)

```text
Art. 162.
```

### walloon-gas-distribution-technical-regulation-2007 p-f0bf0196424d395c68ecc681 (context by lk-de1412bd-0bdf-41b9-88a5-440a164eca17)

```text
§4. Lorsqu'il introduit sa demande, l'URD s'assure que toutes les conditions sont réunies pour la mise en service effective du point d'accès. Tout déplacement inutile des services du GRD pourra être porté en compte à l'URD s'il est établi une négligence dans le chef de l'URD.
```

### walloon-gas-distribution-technical-regulation-2007 p-fb0fe00dca7551fa38463e34 (cited by lk-de1412bd-0bdf-41b9-88a5-440a164eca17)

```text
Art. 97.
Un point d'accès n'est mis en service qu'après que les données relatives à ce point d'accès aient été enregistrées dans le registre d'accès du GRD et que les dispositions du présent Code aient été respectées.
```

### walloon-gas-distribution-technical-regulation-2007 p-303671e15cb9b597212357ce (context by lk-de1412bd-0bdf-41b9-88a5-440a164eca17)

```text
Art. 98.
```

### walloon-gas-distribution-technical-regulation-2007 p-7db622b7fac0151615214e26 (context by lk-de1412bd-0bdf-41b9-88a5-440a164eca17)

```text
§3. Dans le cas visé à l'article 121, §2 , un avenant au contrat d'accès peut suffire, consistant au minimum en une actualisation des annexes visées à l'article 124, §2 .
```

### walloon-gas-distribution-technical-regulation-2007 p-5ce2fbd4cd4a3dcfef548d1e (cited by lk-de1412bd-0bdf-41b9-88a5-440a164eca17)

```text
Art. 123.
Pour obtenir l'accès au réseau, les conditions suivantes doivent être remplies:
– la demande est introduite valablement, conformément à la procédure publiée par le GRD;
– pour les points d'accès visés par la demande d'accès, couvrant la durée d'accès, un contrat de fourniture est valablement conclu entre un fournisseur et l'URD;
– les dispositions du code de raccordement ont été valablement appliquées aux points d'accès concernés;
– une convention valable existe entre le fournisseur et au moins un affréteur reconnu par l'entreprise de transport;
– la capacité souhaitée est compatible avec la capacité disponible au point d'accès concerné.
Section 2.2
Contrat d'accès avec le GRD
```

### walloon-gas-distribution-technical-regulation-2007 p-115e7aa8afd0d6ce0f771293 (context by lk-de1412bd-0bdf-41b9-88a5-440a164eca17)

```text
Art. 124.
```

### ores-gas-connection-regulation-2014 p-a8fc55b9227d923639ae1752 (context by lk-e5bdcf77-0247-44fe-8948-1ea7d97fdab5)

```text
recommandée à l’URD (le cachet de la poste faisant foi), sauf paiement de l’incontestablement dû par
l’URD 5 jours ouvrables avant l’expiration du délai susvisé.
Le GRD ne pourra être tenu responsable d’un quelconque dommage, ou d’un manque à gagner de
l’URD, en raison de l’interruption du raccordement réalisée pour défaut de paiement.
Les frais d’interruption et de remise en service de l’accès au réseau ainsi que tous les autres frais
résultant du défaut de paiement sont à charge de l’URD.
Après le paiement de tous les montants, intérêts et autres sommes dus par l’URD, les installations du
GRD pourront à nouveau être mises en service.
IX.f. Rectification des factures
Si l’URD estime qu’une ou plusieurs corrections ou rectifications doivent être apportées à une facture
en raison d’une erreur, il devra contacter le GRD avant le délai ultime de 15 jours prévu pour le
paiement de la facture afin de la rectifier.
Lorsqu’une erreur dans la facture est découverte après ce délai, l’URD et le GRD se concerteront
pour parvenir à un accord quant à la rectification à réaliser. La rectification d’une facture demeure
possible 12 mois après le délai ultime de 15 jours prévu pour le paiement de la facture à corriger.
Passé ce délai de 12 mois, aucune rectification ne pourra être effectuée.
X. DISPOSITIONS DIVERSES
X.a.Cession
Chacune des Parties peut librement céder ses droits et obligations issus du présent Règlement à une
entreprise qui lui est liée, pour autant que cette entreprise liée reprenne, aux mêmes conditions,
```

