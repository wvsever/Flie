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

## lk-24d45954-c25a-43be-bd55-89469102e827

- inputSha256: `07ec13ca2f87073a43e1b0f74c1dbb5ed0dfa700e602567e8b0e513f2d214ac8`
- dependencyDigests: `{}`
- passages: ores-gas-connection-regulation-2014/p-30601f05a5444b8100abacbe (context), ores-gas-connection-regulation-2014/p-3b4f7d75ce1f7df4ec20826b (cited), ores-gas-connection-regulation-2014/p-d8a7e5958731ad1f466a1df2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-24d45954-c25a-43be-bd55-89469102e827","kind":"obligation","title":"ORES gas connection regulation (2014), section IV.k: if, for reasons attributable to the landowner or the URD, the part of the connection or installations on its land becomes inaccessible, the GRD may interrupt access after giving the owner or URD formal notice","jurisdiction":"BE-WAL","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-3b4f7d75ce1f7df4ec20826b","quote":"Si, pour des raisons imputables au propriétaire du fonds ou à l’URD, la partie du raccordement ou des\ninstallations sises sur son terrain devient inaccessible, le GRD peut, après mise en demeure du\npropriétaire ou de l’URD, interrompre l’accès."}],"actor":{"text":"The GRD (which may interrupt access) and the landowner or URD (to whom the inaccessibility is attributable and who receives the formal notice).","evidenceIds":["e1"]},"action":{"text":"The GRD may interrupt access after formal notice to the owner or URD.","evidenceIds":["e1"]},"conditions":[{"text":"The part of the connection or installations on the land has become inaccessible for reasons attributable to the landowner or the URD.","evidenceIds":["e1"]}],"timing":[{"text":"Only after formal notice (mise en demeure); no period is stated.","evidenceIds":["e1"]}],"limitations":["Source: ORES 'Règlement de raccordement au réseau de distribution gaz' for connection capacity below 250 m³(n)/h, as approved by the CWaPE management committee on 24 April 2014 (erratum 16 May 2014), archived PDF SHA-256 6dceb5d8…; Poppler text extraction. These are distribution-system-operator connection conditions approved by the Walloon regulator, not legislation; they are subordinate to the Walloon gas technical regulation (R.T. Gaz, AGW of 12 July 2007), which prevails in case of conflict.","In-force status not verified: the regulation says it may be adapted at any time with CWaPE approval and that a new version published on the ORES website replaces it; whether ORES still applies this 2014 text on 9 December 2026, and whether the 2007 R.T. Gaz has since been replaced, was not checked.","'URD' (utilisateur du réseau de distribution) is the network user whose internal installation is connected, normally the building owner or occupant; a construction company is the URD only for its own premises and otherwise acts for the URD or owner, so the duties fall on the client unless the contract transfers them.","The text sets no period between the formal notice and the interruption; the general interruption rules of section V.b are in lk-23a0e312-7f05-44d7-9680-bf5af9db2fbf and were not re-read for this record.","LR5 improvement 2026-12-24: created as an atomic successor of lk-4110802e-d69f-46a6-8c7e-223eb57b7be2 (split after two blind Opus initial reviews, claude-w25-rev-a and claude-w25-rev-b, package lp-96303a61ae5de47dbd2799a0, found the record compound).","Research proposition only (PROPOSED, review null): not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-4110802e-d69f-46a6-8c7e-223eb57b7be2","evidenceIds":["e1"],"note":"Atomic successor: IV.k, interruption of access after formal notice where the connection becomes inaccessible."}]}
```

## lk-3325cb6d-0474-49f0-9d3f-7dcb790803c3

- inputSha256: `fe12c8427fd983fbfbe8cb65bdf859ea6e4849c67428ddd18266d2bdb68fa8b6`
- dependencyDigests: `{}`
- passages: ores-gas-connection-regulation-2014/p-b6100e79692c5415cc8ad4e2 (context), ores-gas-connection-regulation-2014/p-6960a1cbd78d5d3a2991f1ec (cited), ores-gas-connection-regulation-2014/p-2b1a42446c288b18d374092c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3325cb6d-0474-49f0-9d3f-7dcb790803c3","kind":"financial","title":"ORES gas connection regulation (2014), section IX.a: if the URD cancels a work request, it still owes the internal and external costs incurred by the GRD, with a minimum of 5% of the offer amount; a credit note is then issued in its favour","jurisdiction":"BE-WAL","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-6960a1cbd78d5d3a2991f1ec","quote":"En cas d’annulation d’une demande de travail par l’URD, celui-ci est néanmoins redevable des frais\ninternes et externes engagés par le GRD avec un minimum de 5 % du montant de l’offre."},{"id":"e2","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-6960a1cbd78d5d3a2991f1ec","quote":"Dès lors,\nune note de crédit sera établie en faveur de l’URD."}],"actor":{"text":"The URD that cancels a work request.","evidenceIds":["e1"]},"action":{"text":"Pays the GRD's internal and external costs incurred, at least 5% of the offer amount.","evidenceIds":["e1"]},"conditions":[{"text":"The URD cancels a work request.","evidenceIds":["e1"]}],"quantities":[{"text":"Minimum 5% of the offer amount.","evidenceIds":["e1"]}],"limitations":["Source: ORES 'Règlement de raccordement au réseau de distribution gaz' for connection capacity below 250 m³(n)/h, as approved by the CWaPE management committee on 24 April 2014 (erratum 16 May 2014), archived PDF SHA-256 6dceb5d8…; Poppler text extraction. These are distribution-system-operator connection conditions approved by the Walloon regulator, not legislation; they are subordinate to the Walloon gas technical regulation (R.T. Gaz, AGW of 12 July 2007), which prevails in case of conflict.","In-force status not verified: the regulation says it may be adapted at any time with CWaPE approval and that a new version published on the ORES website replaces it; whether ORES still applies this 2014 text on 9 December 2026, and whether the 2007 R.T. Gaz has since been replaced, was not checked.","'URD' (utilisateur du réseau de distribution) is the network user whose internal installation is connected, normally the building owner or occupant; a construction company is the URD only for its own premises and otherwise acts for the URD or owner, so the duties fall on the client unless the contract transfers them.","Extraction: the PDF has no article numbers; from PDF page 25 on, the passages are mechanically labelled 'Art. 25quinquies § 4' because the reproduced decree articles precede them. Section references (III.c.3 etc.) are the document's own headings.","The text says a credit note is then issued in the URD's favour ('Dès lors'); it does not say how it is calculated, presumably against amounts already paid, which is not verified.","LR5 improvement 2026-12-24: created as an atomic successor of lk-44f0ad79-23d1-47c3-bf86-bcb4ab9a50b3 (split after two blind Opus initial reviews, claude-w25-rev-a and claude-w25-rev-b, package lp-96303a61ae5de47dbd2799a0, found the record compound).","Research proposition only (PROPOSED, review null): not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-44f0ad79-23d1-47c3-bf86-bcb4ab9a50b3","evidenceIds":["e1","e2"],"note":"Atomic successor: IX.a, cancellation charge of at least 5% of the offer."}]}
```

## lk-3878be20-9e02-496e-98b7-f290f1eb4c52

- inputSha256: `e6796ef64c611d02dc080bc0b48c0d302232e5fa6b8c0a98606a3d15d22b18c7`
- dependencyDigests: `{}`
- passages: ores-gas-connection-regulation-2014/p-3b4f7d75ce1f7df4ec20826b (context), ores-gas-connection-regulation-2014/p-d8a7e5958731ad1f466a1df2 (cited), ores-gas-connection-regulation-2014/p-e0f4a23340793d413e2bf6c8 (context), ores-gas-connection-regulation-2014/p-8e71fdaee0dc722a1a8afc69 (context), ores-gas-connection-regulation-2014/p-afcd98fd8fa896f903c85aaa (cited), ores-gas-connection-regulation-2014/p-7e627905c13a74907da494c3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3878be20-9e02-496e-98b7-f290f1eb4c52","kind":"obligation","title":"ORES gas connection regulation (2014), section IV.k: any change in or to the room in which the connection is located, even partly, that affects the accessibility or visibility of the connection may be carried out only in consultation with the GRD; it must always remain possible to watch over the connection","jurisdiction":"BE-WAL","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-d8a7e5958731ad1f466a1df2","quote":"Toute modification dans ou au local dans lequel se trouve, même partiellement, le raccordement, qui\na un effet sur l’accessibilité ou la visibilité du raccordement, ne peut être exécutée qu’en concertation\navec le GRD.\nUne surveillance du raccordement doit toujours être possible."},{"id":"e2","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-afcd98fd8fa896f903c85aaa","quote":"l’URD est le seul tenu et bénéficiaire des obligations et droits le concernant issus du\nprésent Règlement"}],"actor":{"text":"The URD (network user), the only party bound by the regulation's obligations (section II); a contractor or the owner acting for it is bound only through its contract with the URD.","evidenceIds":["e1","e2"]},"action":{"text":"Carries out changes in or to the connection room that affect the accessibility or visibility of the connection only in consultation with the GRD.","evidenceIds":["e1"]},"conditions":[{"text":"It must always remain possible to watch over (surveiller) the connection.","evidenceIds":["e1"]}],"limitations":["Source: ORES 'Règlement de raccordement au réseau de distribution gaz' for connection capacity below 250 m³(n)/h, as approved by the CWaPE management committee on 24 April 2014 (erratum 16 May 2014), archived PDF SHA-256 6dceb5d8…; Poppler text extraction. These are distribution-system-operator connection conditions approved by the Walloon regulator, not legislation; they are subordinate to the Walloon gas technical regulation (R.T. Gaz, AGW of 12 July 2007), which prevails in case of conflict.","In-force status not verified: the regulation says it may be adapted at any time with CWaPE approval and that a new version published on the ORES website replaces it; whether ORES still applies this 2014 text on 9 December 2026, and whether the 2007 R.T. Gaz has since been replaced, was not checked.","'URD' (utilisateur du réseau de distribution) is the network user whose internal installation is connected, normally the building owner or occupant; a construction company is the URD only for its own premises and otherwise acts for the URD or owner, so the duties fall on the client unless the contract transfers them.","The text is impersonal ('ne peut être exécutée'); the actor is read from section II. Flie must not decide whether a change affects accessibility or visibility.","LR5 improvement 2026-12-24: created as an atomic successor of lk-4110802e-d69f-46a6-8c7e-223eb57b7be2 (split after two blind Opus initial reviews, claude-w25-rev-a and claude-w25-rev-b, package lp-96303a61ae5de47dbd2799a0, found the record compound).","Research proposition only (PROPOSED, review null): not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-4110802e-d69f-46a6-8c7e-223eb57b7be2","evidenceIds":["e1","e2"],"note":"Atomic successor: IV.k, changes to the connection room only in consultation with the GRD."}]}
```

## lk-3e4e9036-e2c9-4c4c-b0e7-c09a2a156fc3

- inputSha256: `4305212e7b752b1924069f9ba7b124d25bf842328cf398474177efbc039a6520`
- dependencyDigests: `{}`
- passages: ores-gas-connection-regulation-2014/p-48d5d9316f031b5fc9717540 (context), ores-gas-connection-regulation-2014/p-30601f05a5444b8100abacbe (cited), ores-gas-connection-regulation-2014/p-3b4f7d75ce1f7df4ec20826b (cited), ores-gas-connection-regulation-2014/p-d8a7e5958731ad1f466a1df2 (context), ores-gas-connection-regulation-2014/p-8e71fdaee0dc722a1a8afc69 (context), ores-gas-connection-regulation-2014/p-afcd98fd8fa896f903c85aaa (cited), ores-gas-connection-regulation-2014/p-7e627905c13a74907da494c3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3e4e9036-e2c9-4c4c-b0e7-c09a2a156fc3","kind":"obligation","title":"ORES gas connection regulation (2014), section IV.k: to give the GRD the facilities it needs to intervene efficiently, the URD must consult the GRD and follow its advice on works or constructions to be carried out in the immediate vicinity of the pipes, to find a solution acceptable to both parties for the safety and proper operation of the connection, and bears the costs of the resulting connection changes","jurisdiction":"BE-WAL","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-30601f05a5444b8100abacbe","quote":"l’URD est tenu de consulter le GRD et de suivre son avis au sujet de travaux\nou de construction(s) qui devraient être effectués à proximité immédiate des canalisations afin de\ntrouver une solution acceptable pour les deux Parties en ce qui concerne la sécurité et le bon"},{"id":"e2","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-3b4f7d75ce1f7df4ec20826b","quote":"fonctionnement du raccordement. L’URD s’engage à supporter les coûts afférant à ces modifications\ndu raccordement."},{"id":"e3","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-afcd98fd8fa896f903c85aaa","quote":"l’URD est le seul tenu et bénéficiaire des obligations et droits le concernant issus du\nprésent Règlement"}],"actor":{"text":"The URD (network user), the only party bound by the regulation's obligations (section II); a contractor or the owner acting for it is bound only through its contract with the URD.","evidenceIds":["e1","e3"]},"action":{"text":"Consults the GRD and follows its advice on works or constructions in the immediate vicinity of the pipes, and bears the costs of the resulting connection changes.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Works or constructions to be carried out in the immediate vicinity of the pipes.","evidenceIds":["e1"]}],"quantities":[{"text":"The URD bears the costs of the connection changes.","evidenceIds":["e2"]}],"limitations":["Source: ORES 'Règlement de raccordement au réseau de distribution gaz' for connection capacity below 250 m³(n)/h, as approved by the CWaPE management committee on 24 April 2014 (erratum 16 May 2014), archived PDF SHA-256 6dceb5d8…; Poppler text extraction. These are distribution-system-operator connection conditions approved by the Walloon regulator, not legislation; they are subordinate to the Walloon gas technical regulation (R.T. Gaz, AGW of 12 July 2007), which prevails in case of conflict.","In-force status not verified: the regulation says it may be adapted at any time with CWaPE approval and that a new version published on the ORES website replaces it; whether ORES still applies this 2014 text on 9 December 2026, and whether the 2007 R.T. Gaz has since been replaced, was not checked.","'URD' (utilisateur du réseau de distribution) is the network user whose internal installation is connected, normally the building owner or occupant; a construction company is the URD only for its own premises and otherwise acts for the URD or owner, so the duties fall on the client unless the contract transfers them.","'Immediate vicinity' is not defined. A related consultation duty for works near the connection in sections IV.e and IV.f is in lk-e8a45c5b-e92e-4329-9570-c2836e548b95.","LR5 improvement 2026-12-24: created as an atomic successor of lk-4110802e-d69f-46a6-8c7e-223eb57b7be2 (split after two blind Opus initial reviews, claude-w25-rev-a and claude-w25-rev-b, package lp-96303a61ae5de47dbd2799a0, found the record compound).","Research proposition only (PROPOSED, review null): not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-4110802e-d69f-46a6-8c7e-223eb57b7be2","evidenceIds":["e1","e2","e3"],"note":"Atomic successor: IV.k, consultation on works near the pipes and cost of the resulting connection changes."}]}
```

## lk-4f827445-cfa9-46ce-909d-e12d940fecfd

- inputSha256: `ff06d124c450bef0d97e2007d1ba4368c41f2283ac51e27785b811ddaea24b41`
- dependencyDigests: `{}`
- passages: ores-gas-connection-regulation-2014/p-1914116695af3a2bb4faed0b (context), ores-gas-connection-regulation-2014/p-01da4f17471b764394106792 (cited), ores-gas-connection-regulation-2014/p-58a6bc8b1d19e2083b736af4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4f827445-cfa9-46ce-909d-e12d940fecfd","kind":"obligation","title":"ORES gas connection regulation (2014), section III.c.5: within the R.T. Gaz prescriptions the GRD is entitled to one or more spaces, rooms or places it deems suitable in the owner's building or the building occupied by the URD to group the meters, other connection equipment and any pressure-reducing installations; their extent and location are determined in consultation; the owner's or URD's duty to provide such a room or space is free of charge for the GRD where the GRD's installations serve only that building and its annexes","jurisdiction":"BE-WAL","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-01da4f17471b764394106792","quote":"Dans le cadre des prescriptions du R.T. GAZ, le GRD a le droit de disposer d’un ou de plusieurs\nespaces/locaux ou endroits, dans l’immeuble du propriétaire ou occupé par l’URD, jugé(s) par lui\nconvenable(s) pour y regrouper les dispositifs de comptage, les autres appareillages de\nraccordement et, le cas échéant, des installations de détente."},{"id":"e2","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-01da4f17471b764394106792","quote":"L’étendue et l’emplacement de cet espace sont déterminés en concertation, en tenant compte de\nl’intérêt de l’URD d’obtenir le bénéfice d’un raccordement standard gratuit et dans le respect du\nrèglement de raccordement."},{"id":"e3","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-01da4f17471b764394106792","quote":"L’obligation dans le chef du propriétaire ou de l’URD de mettre à disposition pareil local ou\nemplacement est gratuite pour le GRD si les installations du GRD ne desservent que l’immeuble\nconcerné ainsi que ses annexes éventuelles."}],"actor":{"text":"The building owner or the URD, who must make the room or space available; the GRD, which is entitled to it.","evidenceIds":["e1","e3"]},"action":{"text":"Makes available to the GRD a suitable room or space for the meters, other connection equipment and any pressure-reducing installations, free of charge where the GRD's installations serve only that building and its annexes.","evidenceIds":["e1","e3"]},"conditions":[{"text":"The extent and location of the space are determined in consultation, taking into account the URD's interest in a free standard connection and the connection regulation.","evidenceIds":["e2"]},{"text":"Free of charge for the GRD where its installations serve only the building concerned and its annexes.","evidenceIds":["e3"]}],"limitations":["Source: ORES 'Règlement de raccordement au réseau de distribution gaz' for connection capacity below 250 m³(n)/h, as approved by the CWaPE management committee on 24 April 2014 (erratum 16 May 2014), archived PDF SHA-256 6dceb5d8…; Poppler text extraction. These are distribution-system-operator connection conditions approved by the Walloon regulator, not legislation; they are subordinate to the Walloon gas technical regulation (R.T. Gaz, AGW of 12 July 2007), which prevails in case of conflict.","In-force status not verified: the regulation says it may be adapted at any time with CWaPE approval and that a new version published on the ORES website replaces it; whether ORES still applies this 2014 text on 9 December 2026, and whether the 2007 R.T. Gaz has since been replaced, was not checked.","'URD' (utilisateur du réseau de distribution) is the network user whose internal installation is connected, normally the building owner or occupant; a construction company is the URD only for its own premises and otherwise acts for the URD or owner, so the duties fall on the client unless the contract transfers them.","The text does not say what is owed where the GRD's installations also serve other buildings. A special agreement (free provision, transfer, long lease, easement) may formalise the provision on request of either party; it was read and not claimed. The GRD's technical prescriptions referred to are not archived, except ORES sheets G-02 (ores-gas-meter-location-g02) and G-04 (ores-gas-meter-room-g04), which are operator prescriptions (not law) covered by their own records (for example lk-91c54c9c-bb98-4c92-b931-3dcf15e68ee2 and lk-e1d19b0a-c3f0-4941-b6ff-72203ff2d402).","LR5 improvement 2026-12-24: created as an atomic successor of lk-26f3eedc-9c3d-4dd4-9bba-8ce15ab02b9a (split after two blind Opus initial reviews, claude-w25-rev-a and claude-w25-rev-b, package lp-96303a61ae5de47dbd2799a0, found the record compound).","Research proposition only (PROPOSED, review null): not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-26f3eedc-9c3d-4dd4-9bba-8ce15ab02b9a","evidenceIds":["e1","e2","e3"],"note":"Atomic successor: III.c.5, provision of a meter room or space, free where the GRD's installations serve only that building."}]}
```

## lk-79adeec6-10f4-49f1-a575-19782ab48daa

- inputSha256: `bce8ee2030734f648be3218da40de1ea0c891885bfa8f8f22c685bc0161c2a56`
- dependencyDigests: `{}`
- passages: ores-gas-connection-regulation-2014/p-48d5d9316f031b5fc9717540 (context), ores-gas-connection-regulation-2014/p-30601f05a5444b8100abacbe (cited), ores-gas-connection-regulation-2014/p-3b4f7d75ce1f7df4ec20826b (context), ores-gas-connection-regulation-2014/p-8e71fdaee0dc722a1a8afc69 (context), ores-gas-connection-regulation-2014/p-afcd98fd8fa896f903c85aaa (cited), ores-gas-connection-regulation-2014/p-7e627905c13a74907da494c3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-79adeec6-10f4-49f1-a575-19782ab48daa","kind":"obligation","title":"ORES gas connection regulation (2014), section IV.k: the URD ensures easy access at any time to its installations and to the connection, including the meter, for the GRD and its staff, even on a simple verbal request; if for any reason the GRD cannot access an installation to carry out an intervention, it charges the URD or the building owner directly all costs of covering the resulting prejudice","jurisdiction":"BE-WAL","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-30601f05a5444b8100abacbe","quote":"L’URD s’engage à assurer l’accès aisé, à tout moment, à ses installations et au raccordement (en ce\ncompris le dispositif de comptage) au profit du GRD et de ses préposés, même sur simple demande\nverbale"},{"id":"e2","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-30601f05a5444b8100abacbe","quote":"Si, pour une raison quelconque, le GRD ne peut accéder à une installation afin d’y exécuter une\nintervention, il facturera directement à l’URD ou au propriétaire de l’immeuble concerné tous les coûts\nrelatifs à la couverture du préjudice qui en découle."},{"id":"e3","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-afcd98fd8fa896f903c85aaa","quote":"l’URD est le seul tenu et bénéficiaire des obligations et droits le concernant issus du\nprésent Règlement"}],"actor":{"text":"The URD (network user), the only party bound by the regulation's obligations (section II); a contractor or the owner acting for it is bound only through its contract with the URD.","evidenceIds":["e1","e3"]},"action":{"text":"Ensures easy access at any time to its installations and the connection, including the meter, for the GRD and its staff, even on a verbal request.","evidenceIds":["e1"]},"quantities":[{"text":"If the GRD cannot access an installation to intervene, it charges the URD or owner all costs of covering the resulting prejudice.","evidenceIds":["e2"]}],"limitations":["Source: ORES 'Règlement de raccordement au réseau de distribution gaz' for connection capacity below 250 m³(n)/h, as approved by the CWaPE management committee on 24 April 2014 (erratum 16 May 2014), archived PDF SHA-256 6dceb5d8…; Poppler text extraction. These are distribution-system-operator connection conditions approved by the Walloon regulator, not legislation; they are subordinate to the Walloon gas technical regulation (R.T. Gaz, AGW of 12 July 2007), which prevails in case of conflict.","In-force status not verified: the regulation says it may be adapted at any time with CWaPE approval and that a new version published on the ORES website replaces it; whether ORES still applies this 2014 text on 9 December 2026, and whether the 2007 R.T. Gaz has since been replaced, was not checked.","'URD' (utilisateur du réseau de distribution) is the network user whose internal installation is connected, normally the building owner or occupant; a construction company is the URD only for its own premises and otherwise acts for the URD or owner, so the duties fall on the client unless the contract transfers them.","Access by the GRD without notice on serious suspicion of fraud (p-d8a7e5958731ad1f466a1df2) was read and not claimed. Interruption of access where the connection becomes inaccessible is a separate successor of lk-4110802e-d69f-46a6-8c7e-223eb57b7be2.","LR5 improvement 2026-12-24: created as an atomic successor of lk-4110802e-d69f-46a6-8c7e-223eb57b7be2 (split after two blind Opus initial reviews, claude-w25-rev-a and claude-w25-rev-b, package lp-96303a61ae5de47dbd2799a0, found the record compound).","Research proposition only (PROPOSED, review null): not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-4110802e-d69f-46a6-8c7e-223eb57b7be2","evidenceIds":["e1","e2","e3"],"note":"Atomic successor: IV.k, access duty and cost of a failed access."}]}
```

## lk-adb7c69b-6ce6-4d6f-bad5-b9b3b8477e4d

- inputSha256: `58ac19bf0e210c7ff66efd77b126e6ceb05c8f8f290da9c7ac1cc3f19e2e10b0`
- dependencyDigests: `{}`
- passages: ores-gas-connection-regulation-2014/p-6960a1cbd78d5d3a2991f1ec (context), ores-gas-connection-regulation-2014/p-2b1a42446c288b18d374092c (cited), ores-gas-connection-regulation-2014/p-a8fc55b9227d923639ae1752 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-adb7c69b-6ce6-4d6f-bad5-b9b3b8477e4d","kind":"deadline","title":"ORES gas connection regulation (2014), section IX.c: any GRD invoice other than the one for the connection must be paid within 15 days of its receipt, the GRD's bank account being credited in euro within that period","jurisdiction":"BE-WAL","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-2b1a42446c288b18d374092c","quote":"Toute facture du GRD autre que celle concernant le raccordement doit être payée dans les 15 jours à\ndater de la date de sa réception."},{"id":"e2","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-2b1a42446c288b18d374092c","quote":"Dans ce délai, le compte bancaire du gestionnaire du réseau doit\nêtre crédité en Euro."}],"actor":{"text":"The URD receiving a GRD invoice other than the connection invoice.","evidenceIds":["e1"]},"action":{"text":"Pays the invoice so that the GRD's account is credited in euro within 15 days of receipt.","evidenceIds":["e1","e2"]},"timing":[{"text":"Within 15 days from the date of receipt of the invoice.","evidenceIds":["e1"]}],"quantities":[{"text":"15 days.","evidenceIds":["e1"]}],"limitations":["Source: ORES 'Règlement de raccordement au réseau de distribution gaz' for connection capacity below 250 m³(n)/h, as approved by the CWaPE management committee on 24 April 2014 (erratum 16 May 2014), archived PDF SHA-256 6dceb5d8…; Poppler text extraction. These are distribution-system-operator connection conditions approved by the Walloon regulator, not legislation; they are subordinate to the Walloon gas technical regulation (R.T. Gaz, AGW of 12 July 2007), which prevails in case of conflict.","In-force status not verified: the regulation says it may be adapted at any time with CWaPE approval and that a new version published on the ORES website replaces it; whether ORES still applies this 2014 text on 9 December 2026, and whether the 2007 R.T. Gaz has since been replaced, was not checked.","'URD' (utilisateur du réseau de distribution) is the network user whose internal installation is connected, normally the building owner or occupant; a construction company is the URD only for its own premises and otherwise acts for the URD or owner, so the duties fall on the client unless the contract transfers them.","Extraction: the PDF has no article numbers; from PDF page 25 on, the passages are mechanically labelled 'Art. 25quinquies § 4' because the reproduced decree articles precede them. Section references (III.c.3 etc.) are the document's own headings.","Late-payment interest and interruption for non-payment (IX.d to IX.f) are in lk-1b320aad-917a-4ce2-ab4c-62886aa5b353 and were not re-read for this record.","LR5 improvement 2026-12-24: created as an atomic successor of lk-44f0ad79-23d1-47c3-bf86-bcb4ab9a50b3 (split after two blind Opus initial reviews, claude-w25-rev-a and claude-w25-rev-b, package lp-96303a61ae5de47dbd2799a0, found the record compound).","Research proposition only (PROPOSED, review null): not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-44f0ad79-23d1-47c3-bf86-bcb4ab9a50b3","evidenceIds":["e1","e2"],"note":"Atomic successor: IX.c, 15-day payment term for other GRD invoices."}]}
```

## lk-b5cdabd4-75a3-4ff2-94ce-05bf964227f4

- inputSha256: `f48bf071caffd81682c62b9d73bdea41e9599d9ba1c01dab8b4222361c55c6aa`
- dependencyDigests: `{}`
- passages: ores-gas-connection-regulation-2014/p-b6100e79692c5415cc8ad4e2 (context), ores-gas-connection-regulation-2014/p-6960a1cbd78d5d3a2991f1ec (cited), ores-gas-connection-regulation-2014/p-2b1a42446c288b18d374092c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b5cdabd4-75a3-4ff2-94ce-05bf964227f4","kind":"financial","title":"ORES gas connection regulation (2014), section IX.a: the costs of renewing a connection at the end of its life are included in the transport tariff for the part owned by the GRD, provided the replacement is not a pretext for a reinforcement or a change of route requested by the URD; if it is, a contribution is invoiced to the URD","jurisdiction":"BE-WAL","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-6960a1cbd78d5d3a2991f1ec","quote":"les coûts du renouvellement d’un raccordement arrivé en fin de vie sont également compris dans le\ntarif d’acheminement - en ce qui concerne la partie dont le GRD est propriétaire - pour autant que ce\nremplacement ne soit pas prétexte à un renforcement ni à une modification du tracé de raccordement\ndemandé par l’URD. Si tel était le cas, une intervention serait facturée à l’URD."}],"actor":{"text":"The GRD (renewal at its cost within the tariff) and the URD (invoiced where the renewal serves a reinforcement or route change it requested).","evidenceIds":["e1"]},"action":{"text":"Renewal of an end-of-life connection (GRD-owned part) is covered by the transport tariff; where it is a pretext for a reinforcement or route change requested by the URD, a contribution ('une intervention') is invoiced to the URD.","evidenceIds":["e1"]},"exceptions":[{"text":"Not covered where the replacement is a pretext for a reinforcement or a change of connection route requested by the URD; a contribution is then invoiced to the URD.","evidenceIds":["e1"]}],"limitations":["Source: ORES 'Règlement de raccordement au réseau de distribution gaz' for connection capacity below 250 m³(n)/h, as approved by the CWaPE management committee on 24 April 2014 (erratum 16 May 2014), archived PDF SHA-256 6dceb5d8…; Poppler text extraction. These are distribution-system-operator connection conditions approved by the Walloon regulator, not legislation; they are subordinate to the Walloon gas technical regulation (R.T. Gaz, AGW of 12 July 2007), which prevails in case of conflict.","In-force status not verified: the regulation says it may be adapted at any time with CWaPE approval and that a new version published on the ORES website replaces it; whether ORES still applies this 2014 text on 9 December 2026, and whether the 2007 R.T. Gaz has since been replaced, was not checked.","'URD' (utilisateur du réseau de distribution) is the network user whose internal installation is connected, normally the building owner or occupant; a construction company is the URD only for its own premises and otherwise acts for the URD or owner, so the duties fall on the client unless the contract transfers them.","Extraction: the PDF has no article numbers; from PDF page 25 on, the passages are mechanically labelled 'Art. 25quinquies § 4' because the reproduced decree articles precede them. Section references (III.c.3 etc.) are the document's own headings.","Tariffs: the archived text (IX.a) refers to tariffs approved or imposed by the CREG under the Royal Decree of 2 September 2008; which authority sets gas distribution tariffs in December 2026 is not stated in the archived sources, and the amounts are not in this source.","LR5 improvement 2026-12-24: created as an atomic successor of lk-44f0ad79-23d1-47c3-bf86-bcb4ab9a50b3 (split after two blind Opus initial reviews, claude-w25-rev-a and claude-w25-rev-b, package lp-96303a61ae5de47dbd2799a0, found the record compound).","Research proposition only (PROPOSED, review null): not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-44f0ad79-23d1-47c3-bf86-bcb4ab9a50b3","evidenceIds":["e1"],"note":"Atomic successor: IX.a, end-of-life renewal within the transport tariff."}]}
```

## lk-bd3fb364-fd9b-4d29-a2b1-b7217177db14

- inputSha256: `5940e196b04f2add4afd948fdd0bb9272cb6951c2b6a4566e22e0da752b72911`
- dependencyDigests: `{}`
- passages: ores-gas-connection-regulation-2014/p-01da4f17471b764394106792 (context), ores-gas-connection-regulation-2014/p-58a6bc8b1d19e2083b736af4 (cited), ores-gas-connection-regulation-2014/p-c97651b46759f330a4fc97fa (cited), ores-gas-connection-regulation-2014/p-ff3a578d47db1e14c5b70071 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-bd3fb364-fd9b-4d29-a2b1-b7217177db14","kind":"obligation","title":"ORES gas connection regulation (2014), section III.c.6: a final customer may have several suppliers holding a valid supply licence for one access point, and must then contract with one of them so that it assumes all obligations imposed by the R.T. Gaz; the GRD's responsibility is limited to the overall metering, the main supplier splitting consumption between the suppliers; this applies only where the flow is measured; the designation of the supplier or suppliers must last at least three months (stated after the multi-supplier rules; whether it applies generally is not determined)","jurisdiction":"BE-WAL","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-58a6bc8b1d19e2083b736af4","quote":"Le client\nfinal peut avoir pour un point d'accès plusieurs fournisseurs titulaires d'une licence de fourniture\nvalable. Pour ce faire, il doit passer un contrat avec un des fournisseurs pour qu’il assume toutes les\nobligations imposées par le R.T. Gaz."},{"id":"e2","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-58a6bc8b1d19e2083b736af4","quote":"La responsabilité du gestionnaire du réseau de distribution se\nlimite à la mesure globale, le fournisseur principal se chargeant lui-même de répartir les"},{"id":"e3","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-c97651b46759f330a4fc97fa","quote":"Cette disposition n'est applicable que lorsque\nle débit est mesuré."},{"id":"e4","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-c97651b46759f330a4fc97fa","quote":"La désignation du ou des fournisseurs doit avoir une durée minimale de 3 mois."},{"id":"e5","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-c97651b46759f330a4fc97fa","quote":"consommations entre les fournisseurs du point d’accès."}],"actor":{"text":"The final customer (client final) of an access point that wants several suppliers.","evidenceIds":["e1"]},"action":{"text":"Contracts with one of the suppliers so that it assumes all obligations imposed by the R.T. Gaz.","evidenceIds":["e1"]},"conditions":[{"text":"Applies only where the flow is measured.","evidenceIds":["e3"]},{"text":"The GRD's responsibility is limited to the overall metering; the main supplier splits consumption between the suppliers of the access point.","evidenceIds":["e2","e5"]}],"timing":[{"text":"The designation of the supplier or suppliers must last at least three months; the sentence follows the multi-supplier rules and also says 'du ou des fournisseurs', so whether it applies to every supplier designation is not determined.","evidenceIds":["e4"]}],"quantities":[{"text":"Minimum duration of the designation: 3 months.","evidenceIds":["e4"]}],"limitations":["Source: ORES 'Règlement de raccordement au réseau de distribution gaz' for connection capacity below 250 m³(n)/h, as approved by the CWaPE management committee on 24 April 2014 (erratum 16 May 2014), archived PDF SHA-256 6dceb5d8…; Poppler text extraction. These are distribution-system-operator connection conditions approved by the Walloon regulator, not legislation; they are subordinate to the Walloon gas technical regulation (R.T. Gaz, AGW of 12 July 2007), which prevails in case of conflict.","In-force status not verified: the regulation says it may be adapted at any time with CWaPE approval and that a new version published on the ORES website replaces it; whether ORES still applies this 2014 text on 9 December 2026, and whether the 2007 R.T. Gaz has since been replaced, was not checked.","'URD' (utilisateur du réseau de distribution) is the network user whose internal installation is connected, normally the building owner or occupant; a construction company is the URD only for its own premises and otherwise acts for the URD or owner, so the duties fall on the client unless the contract transfers them.","The R.T. Gaz obligations the supplier assumes are not archived. This is a supply-market arrangement with little bearing on construction work.","LR5 improvement 2026-12-24: created as an atomic successor of lk-2faff152-1a7f-4165-8de7-2af3f6c5534e (split after two blind Opus initial reviews, claude-w25-rev-a and claude-w25-rev-b, package lp-96303a61ae5de47dbd2799a0, found the record compound).","Research proposition only (PROPOSED, review null): not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-2faff152-1a7f-4165-8de7-2af3f6c5534e","evidenceIds":["e1","e2","e3","e4","e5"],"note":"Atomic successor: III.c.6, several suppliers for one access point (measured flow only) and the three-month minimum designation."}]}
```

## lk-de1412bd-0bdf-41b9-88a5-440a164eca17

- inputSha256: `a069dd9e72e4458095dcb1b8788f86b48aec1539462edc77bfdeb44f675fccaf`
- dependencyDigests: `{}`
- passages: ores-gas-connection-regulation-2014/p-01da4f17471b764394106792 (context), ores-gas-connection-regulation-2014/p-58a6bc8b1d19e2083b736af4 (cited), ores-gas-connection-regulation-2014/p-c97651b46759f330a4fc97fa (context)

```json
{"schemaVersion":"1.2.0","id":"lk-de1412bd-0bdf-41b9-88a5-440a164eca17","kind":"obligation","title":"ORES gas connection regulation (2014), section III.c.6: before the connection is put into service the URD must conclude a supply contract with a supplier holding a licence in the Walloon Region, which registers it in the GRD's access register (move-in); subject notably to the other provisions of section III and of section VIII, a connection is put into service only after the URD's supplier is registered in the access register held by the GRD","jurisdiction":"BE-WAL","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-58a6bc8b1d19e2083b736af4","quote":"Avant la mise en service du raccordement, l’URD a l’obligation de conclure un contrat de fourniture avec\nun Fournisseur titulaire d’une licence en Région wallonne. Le Fournisseur l’enregistre informatiquement\ndans le registre d’accès du GRD (Move-in)."},{"id":"e2","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-58a6bc8b1d19e2083b736af4","quote":"Sous réserve des dispositions reprises notamment sous le\nprésent article III. et sous l’article VIII, un raccordement n’est mis en service qu’après l’enregistrement\ndu Fournisseur de l’URD dans le registre d’accès tenu par le GRD."}],"actor":{"text":"The URD of the connection (for a new build, normally the client; a contractor only where it is itself the URD of a site connection).","evidenceIds":["e1"]},"action":{"text":"Concludes a supply contract with a supplier licensed in the Walloon Region before the connection is put into service; the supplier registers it in the GRD's access register.","evidenceIds":["e1"]},"conditions":[{"text":"Subject notably to the other provisions of section III (for example the conformity certificate of III.c.3) and of section VIII, the connection is put into service only after the URD's supplier is registered in the access register held by the GRD.","evidenceIds":["e2"]}],"timing":[{"text":"The supply contract must exist before the connection is put into service.","evidenceIds":["e1"]}],"limitations":["Source: ORES 'Règlement de raccordement au réseau de distribution gaz' for connection capacity below 250 m³(n)/h, as approved by the CWaPE management committee on 24 April 2014 (erratum 16 May 2014), archived PDF SHA-256 6dceb5d8…; Poppler text extraction. These are distribution-system-operator connection conditions approved by the Walloon regulator, not legislation; they are subordinate to the Walloon gas technical regulation (R.T. Gaz, AGW of 12 July 2007), which prevails in case of conflict.","In-force status not verified: the regulation says it may be adapted at any time with CWaPE approval and that a new version published on the ORES website replaces it; whether ORES still applies this 2014 text on 9 December 2026, and whether the 2007 R.T. Gaz has since been replaced, was not checked.","'URD' (utilisateur du réseau de distribution) is the network user whose internal installation is connected, normally the building owner or occupant; a construction company is the URD only for its own premises and otherwise acts for the URD or owner, so the duties fall on the client unless the contract transfers them.","The next sentences of III.c.6 (the GRD assigns an EAN code to the access point; an access point concerns only one URD) are GRD-side rules; they were read and are not claimed here. The rules for several suppliers at one access point are in a separate successor of lk-2faff152-1a7f-4165-8de7-2af3f6c5534e.","LR5 improvement 2026-12-24: created as an atomic successor of lk-2faff152-1a7f-4165-8de7-2af3f6c5534e (split after two blind Opus initial reviews, claude-w25-rev-a and claude-w25-rev-b, package lp-96303a61ae5de47dbd2799a0, found the record compound).","Research proposition only (PROPOSED, review null): not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-2faff152-1a7f-4165-8de7-2af3f6c5534e","evidenceIds":["e1","e2"],"note":"Atomic successor: III.c.6, supply contract before commissioning and commissioning after the supplier's registration."}]}
```

## lk-e5bdcf77-0247-44fe-8948-1ea7d97fdab5

- inputSha256: `197043ad0fe5e055965a566c2ded878ae0dac7f9720de48e8caceb59f36517e9`
- dependencyDigests: `{}`
- passages: ores-gas-connection-regulation-2014/p-b6100e79692c5415cc8ad4e2 (context), ores-gas-connection-regulation-2014/p-6960a1cbd78d5d3a2991f1ec (cited), ores-gas-connection-regulation-2014/p-2b1a42446c288b18d374092c (cited), ores-gas-connection-regulation-2014/p-a8fc55b9227d923639ae1752 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e5bdcf77-0247-44fe-8948-1ea7d97fdab5","kind":"financial","title":"ORES gas connection regulation (2014), section IX.c: unless the offer provides special terms, the URD or its agent pays the full amount of the offer before the connection works are carried out; except where payment of the connection amounts to ordering it, the connection is put or kept in service only after full payment of the related invoices; invoicing is based on the offer amount and any supplements (IX.b)","jurisdiction":"BE-WAL","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-6960a1cbd78d5d3a2991f1ec","quote":"A défaut de modalités particulières prévues dans l’offre, l’URD ou son mandataire s’engage à verser\nla totalité du montant prévu dans l’offre avant réalisation des travaux de raccordement."},{"id":"e2","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-6960a1cbd78d5d3a2991f1ec","quote":"Sauf lorsque le paiement du raccordement équivaut commande d’un raccordement, le raccordement"},{"id":"e3","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-2b1a42446c288b18d374092c","quote":"ne pourra être mis en service ou maintenu en service qu’après le paiement intégral des factures y\nafférentes."},{"id":"e4","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-6960a1cbd78d5d3a2991f1ec","quote":"La facturation est établie sur base du montant de l’offre et des suppléments éventuels et est envoyée\nà l’URD ou son mandataire."}],"actor":{"text":"The URD or its agent (mandataire), for example a contractor ordering the connection on the client's behalf.","evidenceIds":["e1"]},"action":{"text":"Pays the full offer amount before the connection works, unless the offer provides otherwise.","evidenceIds":["e1"]},"conditions":[{"text":"Except where payment of the connection amounts to ordering it, the connection is put or kept in service only after full payment of the related invoices.","evidenceIds":["e2","e3"]},{"text":"Invoicing is based on the offer amount and any supplements and is sent to the URD or its agent.","evidenceIds":["e4"]}],"exceptions":[{"text":"Special payment terms in the offer take precedence.","evidenceIds":["e1"]}],"limitations":["Source: ORES 'Règlement de raccordement au réseau de distribution gaz' for connection capacity below 250 m³(n)/h, as approved by the CWaPE management committee on 24 April 2014 (erratum 16 May 2014), archived PDF SHA-256 6dceb5d8…; Poppler text extraction. These are distribution-system-operator connection conditions approved by the Walloon regulator, not legislation; they are subordinate to the Walloon gas technical regulation (R.T. Gaz, AGW of 12 July 2007), which prevails in case of conflict.","In-force status not verified: the regulation says it may be adapted at any time with CWaPE approval and that a new version published on the ORES website replaces it; whether ORES still applies this 2014 text on 9 December 2026, and whether the 2007 R.T. Gaz has since been replaced, was not checked.","'URD' (utilisateur du réseau de distribution) is the network user whose internal installation is connected, normally the building owner or occupant; a construction company is the URD only for its own premises and otherwise acts for the URD or owner, so the duties fall on the client unless the contract transfers them.","Extraction: the PDF has no article numbers; from PDF page 25 on, the passages are mechanically labelled 'Art. 25quinquies § 4' because the reproduced decree articles precede them. Section references (III.c.3 etc.) are the document's own headings.","Tariffs: the archived text (IX.a) refers to tariffs approved or imposed by the CREG under the Royal Decree of 2 September 2008; which authority sets gas distribution tariffs in December 2026 is not stated in the archived sources, and the amounts are not in this source.","LR5 improvement 2026-12-24: created as an atomic successor of lk-44f0ad79-23d1-47c3-bf86-bcb4ab9a50b3 (split after two blind Opus initial reviews, claude-w25-rev-a and claude-w25-rev-b, package lp-96303a61ae5de47dbd2799a0, found the record compound).","Research proposition only (PROPOSED, review null): not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-44f0ad79-23d1-47c3-bf86-bcb4ab9a50b3","evidenceIds":["e1","e2","e3","e4"],"note":"Atomic successor: IX.c, prepayment of the offer and commissioning only after full payment."}]}
```

## lk-f153d0db-b2f8-4ee4-945d-3de284759e13

- inputSha256: `685a95ee6284140ce7e29212637d51418cf42a058733f8224fc84d8f0fbdf724`
- dependencyDigests: `{}`
- passages: ores-gas-connection-regulation-2014/p-01da4f17471b764394106792 (context), ores-gas-connection-regulation-2014/p-58a6bc8b1d19e2083b736af4 (cited), ores-gas-connection-regulation-2014/p-c97651b46759f330a4fc97fa (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f153d0db-b2f8-4ee4-945d-3de284759e13","kind":"obligation","title":"ORES gas connection regulation (2014), section III.c.5: outside built-up buildings on private land, up to and including 1 m from the wall penetration, the GRD may ask the URD to lay the connection pipe according to the GRD's prescriptions or to lay a waiting sleeve for the future connection pipe","jurisdiction":"BE-WAL","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-58a6bc8b1d19e2083b736af4","quote":"En dehors des immeubles bâtis en domaine privé et jusqu’ y compris 1 mètre de la percée du mur, le\nGRD peut demander à l’URD la pose de la conduite de raccordement suivant les prescriptions du\nGRD ou la pose d’une gaine en attente pour placer la future conduite de raccordement."}],"actor":{"text":"The GRD (which may make the request) and the URD (which is asked to lay the pipe or sleeve). A contractor doing the work for the URD acts under its contract with the URD.","evidenceIds":["e1"]},"action":{"text":"On the GRD's request, the URD lays the connection pipe to the GRD's prescriptions, or a waiting sleeve for the future pipe, outside built-up buildings on private land up to and including 1 m from the wall penetration.","evidenceIds":["e1"]},"quantities":[{"text":"Up to and including 1 m from the wall penetration.","evidenceIds":["e1"]}],"limitations":["Source: ORES 'Règlement de raccordement au réseau de distribution gaz' for connection capacity below 250 m³(n)/h, as approved by the CWaPE management committee on 24 April 2014 (erratum 16 May 2014), archived PDF SHA-256 6dceb5d8…; Poppler text extraction. These are distribution-system-operator connection conditions approved by the Walloon regulator, not legislation; they are subordinate to the Walloon gas technical regulation (R.T. Gaz, AGW of 12 July 2007), which prevails in case of conflict.","In-force status not verified: the regulation says it may be adapted at any time with CWaPE approval and that a new version published on the ORES website replaces it; whether ORES still applies this 2014 text on 9 December 2026, and whether the 2007 R.T. Gaz has since been replaced, was not checked.","'URD' (utilisateur du réseau de distribution) is the network user whose internal installation is connected, normally the building owner or occupant; a construction company is the URD only for its own premises and otherwise acts for the URD or owner, so the duties fall on the client unless the contract transfers them.","The text says the GRD 'peut demander'; it does not say what happens if the URD declines, nor who bears the cost. The GRD's technical prescriptions referred to are not archived, except ORES sheets G-02 (ores-gas-meter-location-g02) and G-04 (ores-gas-meter-room-g04), which are operator prescriptions (not law) covered by their own records (for example lk-91c54c9c-bb98-4c92-b931-3dcf15e68ee2 and lk-e1d19b0a-c3f0-4941-b6ff-72203ff2d402).","LR5 improvement 2026-12-24: created as an atomic successor of lk-26f3eedc-9c3d-4dd4-9bba-8ce15ab02b9a (split after two blind Opus initial reviews, claude-w25-rev-a and claude-w25-rev-b, package lp-96303a61ae5de47dbd2799a0, found the record compound).","Research proposition only (PROPOSED, review null): not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-26f3eedc-9c3d-4dd4-9bba-8ce15ab02b9a","evidenceIds":["e1"],"note":"Atomic successor: III.c.5, GRD request to lay the connection pipe or a waiting sleeve up to 1 m from the wall penetration."}]}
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

### ores-gas-connection-regulation-2014 p-b6100e79692c5415cc8ad4e2 (context by lk-3325cb6d-0474-49f0-9d3f-7dcb790803c3, lk-b5cdabd4-75a3-4ff2-94ce-05bf964227f4, lk-e5bdcf77-0247-44fe-8948-1ea7d97fdab5)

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

### ores-gas-connection-regulation-2014 p-6960a1cbd78d5d3a2991f1ec (cited by lk-3325cb6d-0474-49f0-9d3f-7dcb790803c3, lk-adb7c69b-6ce6-4d6f-bad5-b9b3b8477e4d, lk-b5cdabd4-75a3-4ff2-94ce-05bf964227f4, lk-e5bdcf77-0247-44fe-8948-1ea7d97fdab5)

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

### ores-gas-connection-regulation-2014 p-2b1a42446c288b18d374092c (cited by lk-3325cb6d-0474-49f0-9d3f-7dcb790803c3, lk-adb7c69b-6ce6-4d6f-bad5-b9b3b8477e4d, lk-b5cdabd4-75a3-4ff2-94ce-05bf964227f4, lk-e5bdcf77-0247-44fe-8948-1ea7d97fdab5)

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

### ores-gas-connection-regulation-2014 p-8e71fdaee0dc722a1a8afc69 (context by lk-3878be20-9e02-496e-98b7-f290f1eb4c52, lk-3e4e9036-e2c9-4c4c-b0e7-c09a2a156fc3, lk-79adeec6-10f4-49f1-a575-19782ab48daa)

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

### ores-gas-connection-regulation-2014 p-afcd98fd8fa896f903c85aaa (cited by lk-3878be20-9e02-496e-98b7-f290f1eb4c52, lk-3e4e9036-e2c9-4c4c-b0e7-c09a2a156fc3, lk-79adeec6-10f4-49f1-a575-19782ab48daa)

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

### ores-gas-connection-regulation-2014 p-7e627905c13a74907da494c3 (context by lk-3878be20-9e02-496e-98b7-f290f1eb4c52, lk-3e4e9036-e2c9-4c4c-b0e7-c09a2a156fc3, lk-79adeec6-10f4-49f1-a575-19782ab48daa)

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

### ores-gas-connection-regulation-2014 p-01da4f17471b764394106792 (cited by lk-4f827445-cfa9-46ce-909d-e12d940fecfd, lk-bd3fb364-fd9b-4d29-a2b1-b7217177db14, lk-de1412bd-0bdf-41b9-88a5-440a164eca17, lk-f153d0db-b2f8-4ee4-945d-3de284759e13)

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

### ores-gas-connection-regulation-2014 p-58a6bc8b1d19e2083b736af4 (cited by lk-4f827445-cfa9-46ce-909d-e12d940fecfd, lk-bd3fb364-fd9b-4d29-a2b1-b7217177db14, lk-de1412bd-0bdf-41b9-88a5-440a164eca17, lk-f153d0db-b2f8-4ee4-945d-3de284759e13)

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

### ores-gas-connection-regulation-2014 p-a8fc55b9227d923639ae1752 (context by lk-adb7c69b-6ce6-4d6f-bad5-b9b3b8477e4d, lk-e5bdcf77-0247-44fe-8948-1ea7d97fdab5)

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

### ores-gas-connection-regulation-2014 p-c97651b46759f330a4fc97fa (cited by lk-bd3fb364-fd9b-4d29-a2b1-b7217177db14, lk-de1412bd-0bdf-41b9-88a5-440a164eca17, lk-f153d0db-b2f8-4ee4-945d-3de284759e13)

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

