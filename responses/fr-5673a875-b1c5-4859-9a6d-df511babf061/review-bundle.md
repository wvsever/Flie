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

## lk-0ca82e02-574d-427f-a45f-a8f6fcb2e1bb

- inputSha256: `4dc9fd7f3abde944d8ca0f82bec5fda8db9abb57fa95fdce775846f5e1fce6dc`
- dependencyDigests: `{}`
- passages: ores-gas-connection-regulation-2014/p-d0d127b90871b35f057e8c1f (context), ores-gas-connection-regulation-2014/p-5fda2126b1a9fa6c68cbafa4 (cited), ores-gas-connection-regulation-2014/p-172fe6b82095732212ead192 (cited), ores-gas-connection-regulation-2014/p-24afe0deb2d10f2ffdd56ce2 (context), walloon-gas-distribution-technical-regulation-2007/p-b44412462777644604ebd23b (context), walloon-gas-distribution-technical-regulation-2007/p-2491b7580082840cc68759d6 (cited), walloon-gas-distribution-technical-regulation-2007/p-423f15af7c1bf536cb4432be (context), walloon-gas-distribution-technical-regulation-2007/p-d8c77877bf0a9553b5772985 (context), walloon-gas-distribution-technical-regulation-2007/p-b01a90c57726a7dd1bce51fe (cited), walloon-gas-distribution-technical-regulation-2007/p-9aff97c8d63caf77f860bf14 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0ca82e02-574d-427f-a45f-a8f6fcb2e1bb","kind":"obligation","title":"ORES gas connection regulation (2014), section III.b: if the building served is not in the immediate vicinity of the public-domain boundary, the GRD may, in compliance with arts. 61 § 1 and 95 § 4 of the R.T. Gaz, have the meter placed at that boundary in an outside cabinet, erected under terms agreed by contract between the GRD and the URD, by the GRD at its applicable tariffs at the expense of the URD or the building owner, who maintains it","jurisdiction":"BE-WAL","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-5fda2126b1a9fa6c68cbafa4","quote":"Si l’immeuble desservi par le branchement ne se situe pas à proximité immédiate de la limite avec le"},{"id":"e2","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-172fe6b82095732212ead192","quote":"domaine public, le GRD peut, dans le respect des articles 61, §1 et 95, §4 du R.T. Gaz, faire placer\nle dispositif de comptage à la limite du domaine public, dans un abri extérieur à ériger selon des\nmodalités convenues contractuellement entre le GRD et l’URD, par les soins et selon les tarifs\napplicables du GRD à charge de l’URD ou du propriétaire de l'immeuble qui en assurera l'entretien."},{"id":"e3","sourceId":"walloon-gas-distribution-technical-regulation-2007","passageId":"p-2491b7580082840cc68759d6","quote":"§1er. Afin d'installer le dispositif de comptage et, éventuellement, d'autres appareils reliés à l'ouvrage de raccordement, l'URD met à disposition du GRD une partie de mur ou un espace (éventuellement un terrain) de dimensions appropriées. L'étendue et l'emplacement de cet espace sont déterminés en concertation, en tenant compte de l'intérêt de l'URD d'obtenir le bénéfice d'un raccordement standard gratuit."},{"id":"e4","sourceId":"walloon-gas-distribution-technical-regulation-2007","passageId":"p-b01a90c57726a7dd1bce51fe","quote":"§4. Le GRD veille à définir le tracé de l'ouvrage de raccordement ainsi que la nature et les caractéristiques de ses éléments constitutifs pour garantir la sécurité générale, la fiabilité du raccordement et faciliter les relevés de consommation, le contrôle et l'entretien.\nSection 2.8\nMise en service d'un point d'accès"}],"actor":{"text":"The GRD (which may require the outside cabinet) and the URD or building owner (who pays for and maintains it).","evidenceIds":["e1","e2"]},"action":{"text":"The URD or owner bears the cost of the outside cabinet erected by the GRD at its tariffs and maintains it.","evidenceIds":["e2"]},"conditions":[{"text":"The building served is not in the immediate vicinity of the public-domain boundary.","evidenceIds":["e1"]},{"text":"In compliance with arts. 61 § 1 and 95 § 4 of the R.T. Gaz (binding): the URD makes available to the GRD a wall part or space (possibly land) of appropriate dimensions for the meter, its extent and location being determined in concertation, taking account of the URD's interest in obtaining the benefit of a free standard connection (art. 61 § 1); the GRD defines the route of the connection work and the nature and characteristics of its components to guarantee general safety and the reliability of the connection and to facilitate consumption readings, control and maintenance (art. 95 § 4). The cabinet is erected under terms agreed by contract between the GRD and the URD.","evidenceIds":["e2","e3","e4"]}],"limitations":["Source: ORES 'Règlement de raccordement au réseau de distribution gaz' for connection capacity below 250 m³(n)/h, as approved by the CWaPE management committee on 24 April 2014 (erratum 16 May 2014), archived PDF SHA-256 6dceb5d8…; Poppler text extraction. These are distribution-system-operator connection conditions approved by the Walloon regulator, not legislation; they are subordinate to the Walloon gas technical regulation (R.T. Gaz, AGW of 12 July 2007), which prevails in case of conflict.","In-force status: the regulation says it may be adapted at any time with CWaPE approval and that a new version published on the ORES website replaces it. The archived CWaPE register of regulations and model contracts (cwape-regulations-and-contracts-register; agency page, not law, which refers to events of November 2026) lists for all GRDs the 'Règlement Synergrid raccordement < 250 m³ (n)/h (distribution)' with approved version 24 April 2014, and states that the Walloon Government decree of 12 July 2007 (R.T. Gaz) entered into force on its publication in the Moniteur belge on 21 August 2007; the archived Wallex text of the R.T. Gaz (walloon-gas-distribution-technical-regulation-2007) shows 'En vigueur du 21/08/2007 au ...', with no end date. Whether a newer ORES version has been published on the ORES website, and whether the Wallex text includes every later amendment of the R.T. Gaz, was not checked.","'URD' (utilisateur du réseau de distribution) is the network user whose internal installation is connected, normally the building owner or occupant; a construction company is the URD only for its own premises and otherwise acts for the URD or owner, so the duties fall on the client unless the contract transfers them.","Arts. 61 § 1 and 95 § 4 of the R.T. Gaz, to which the cabinet rule refers, are archived (walloon-gas-distribution-technical-regulation-2007) and summarised in the conditions; R.T. Gaz art. 145 also requires the meter to be placed in the immediate vicinity of the access point. 'Immediate vicinity' is defined neither in the ORES text nor in the R.T. Gaz; the records lk-91c54c9c-bb98-4c92-b931-3dcf15e68ee2 and lk-e1d19b0a-c3f0-4941-b6ff-72203ff2d402 on ORES sheets G-02 and G-04 (operator prescriptions, not law) state a 25 m distance; the sheets were not re-read for this record.","LR5 improvement 2026-12-24: created as an atomic successor of lk-77eba064-8a55-49b9-bd5f-371e62b8cabf (split after two blind Opus initial reviews, claude-w25-rev-a and claude-w25-rev-b, package lp-96303a61ae5de47dbd2799a0, found the record compound).","LR5 improvement 2026-12-24: the R.T. Gaz arts. 61 § 1 and 95 § 4 were wrongly called not archived; their content is now quoted (e3, e4) and stated in the conditions, and art. 145 is noted; in-force limitation updated (final reviews claude-w25-rev-a and claude-w25-rev-b, package lp-aecb2f40db32dc04ef1976df).","Research proposition only (PROPOSED, review null): not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-77eba064-8a55-49b9-bd5f-371e62b8cabf","evidenceIds":["e1","e2"],"note":"Atomic successor: III.b, outside meter cabinet at the public-domain boundary at the URD's or owner's cost."}]}
```

## lk-239e9eba-5734-4b50-8b69-d1774fe71e7f

- inputSha256: `460ca833121a2dd94b5bd111e954fed93c0fbc6ad08ac3cd648188ff8524de8f`
- dependencyDigests: `{}`
- passages: ores-gas-connection-regulation-2014/p-d0d127b90871b35f057e8c1f (context), ores-gas-connection-regulation-2014/p-5fda2126b1a9fa6c68cbafa4 (cited), ores-gas-connection-regulation-2014/p-172fe6b82095732212ead192 (context), ores-gas-connection-regulation-2014/p-8e71fdaee0dc722a1a8afc69 (context), ores-gas-connection-regulation-2014/p-afcd98fd8fa896f903c85aaa (cited), ores-gas-connection-regulation-2014/p-7e627905c13a74907da494c3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-239e9eba-5734-4b50-8b69-d1774fe71e7f","kind":"obligation","title":"ORES gas connection regulation (2014), section III.b: the room in which the meter is installed must comply with the legal provisions, standards and prescriptions, and the place where the meter and the connection are installed must stay dry and ventilated and must not be cluttered in a way that would make access to the installations dangerous or difficult","jurisdiction":"BE-WAL","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-5fda2126b1a9fa6c68cbafa4","quote":"Le local dans lequel le dispositif de comptage est installé doit respecter les dispositions légales,\nnormes et prescriptions.\nL'endroit dans lequel le dispositif de comptage et le raccordement sont installés, doit rester sec, aéré,\nne pas être encombré de manière telle que cela rendrait l’accès aux installations dangereux ou\ndifficile."},{"id":"e2","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-afcd98fd8fa896f903c85aaa","quote":"l’URD est le seul tenu et bénéficiaire des obligations et droits le concernant issus du\nprésent Règlement"}],"actor":{"text":"The URD, the only party bound by the regulation (section II); the text itself is impersonal. A contractor building or fitting out the room is bound only through its contract with the URD or owner.","evidenceIds":["e1","e2"]},"action":{"text":"Keeps the meter room compliant with the legal provisions, standards and prescriptions, dry, ventilated and not cluttered in a way that would make access to the installations dangerous or difficult.","evidenceIds":["e1"]},"limitations":["Source: ORES 'Règlement de raccordement au réseau de distribution gaz' for connection capacity below 250 m³(n)/h, as approved by the CWaPE management committee on 24 April 2014 (erratum 16 May 2014), archived PDF SHA-256 6dceb5d8…; Poppler text extraction. These are distribution-system-operator connection conditions approved by the Walloon regulator, not legislation; they are subordinate to the Walloon gas technical regulation (R.T. Gaz, AGW of 12 July 2007), which prevails in case of conflict.","In-force status: the regulation says it may be adapted at any time with CWaPE approval and that a new version published on the ORES website replaces it. The archived CWaPE register of regulations and model contracts (cwape-regulations-and-contracts-register; agency page, not law, which refers to events of November 2026) lists for all GRDs the 'Règlement Synergrid raccordement < 250 m³ (n)/h (distribution)' with approved version 24 April 2014, and states that the Walloon Government decree of 12 July 2007 (R.T. Gaz) entered into force on its publication in the Moniteur belge on 21 August 2007; the archived Wallex text of the R.T. Gaz (walloon-gas-distribution-technical-regulation-2007) shows 'En vigueur du 21/08/2007 au ...', with no end date. Whether a newer ORES version has been published on the ORES website, and whether the Wallex text includes every later amendment of the R.T. Gaz, was not checked.","'URD' (utilisateur du réseau de distribution) is the network user whose internal installation is connected, normally the building owner or occupant; a construction company is the URD only for its own premises and otherwise acts for the URD or owner, so the duties fall on the client unless the contract transfers them.","The legal provisions, standards and prescriptions referred to are not identified in the text. One identified binding requirement is R.T. Gaz art. 60: all electrical installations connected to a connection work or located in the rooms or enclosures containing it must comply with the RGIE, and the performance of the conformity and periodic inspection obligations under the regulations in force, and the resulting costs, are borne by the URD. ORES sheets G-02 (ores-gas-meter-location-g02) and G-04 (ores-gas-meter-room-g04) are archived and set the operator's detailed meter-location and meter-room prescriptions (not law); they are covered by their own records, for example lk-91c54c9c-bb98-4c92-b931-3dcf15e68ee2, lk-3e463c4f-0b35-480e-982b-90b278e96a69 and lk-e1d19b0a-c3f0-4941-b6ff-72203ff2d402.","The next sentence of III.b (the URD ensures the meter is not subjected to shocks, vibrations, handling, extreme temperatures or excessive humidity) was read and is not claimed here.","LR5 improvement 2026-12-24: created as an atomic successor of lk-77eba064-8a55-49b9-bd5f-371e62b8cabf (split after two blind Opus initial reviews, claude-w25-rev-a and claude-w25-rev-b, package lp-96303a61ae5de47dbd2799a0, found the record compound).","LR5 improvement 2026-12-24: limitation 3 names R.T. Gaz art. 60 (RGIE conformity of electrical installations in the meter room, inspections at the URD's cost) as an identified binding requirement; in-force limitation updated (final reviews claude-w25-rev-a and claude-w25-rev-b, package lp-aecb2f40db32dc04ef1976df).","Research proposition only (PROPOSED, review null): not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-77eba064-8a55-49b9-bd5f-371e62b8cabf","evidenceIds":["e1","e2"],"note":"Atomic successor: III.b, meter room conditions."}]}
```

## lk-3ec11a24-52f4-4991-bf76-26f996ea6201

- inputSha256: `2de5cac66415b78923ae5365752ce5900a9510f1bcf081083f1a1413cd3eac11`
- dependencyDigests: `{}`
- passages: ores-gas-connection-regulation-2014/p-101938e5380559684cc1b6c2 (context), ores-gas-connection-regulation-2014/p-c5d4c5c2af0631f5aeed6dbb (cited), ores-gas-connection-regulation-2014/p-d0d127b90871b35f057e8c1f (cited), ores-gas-connection-regulation-2014/p-5fda2126b1a9fa6c68cbafa4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3ec11a24-52f4-4991-bf76-26f996ea6201","kind":"obligation","title":"ORES gas connection regulation (2014), section III.a: for the route of the connection installations on its land, the URD or the holder of the real rights in the land must grant the GRD, on terms agreed between them, the easements or easement rights required to lay and usefully maintain those installations","jurisdiction":"BE-WAL","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-c5d4c5c2af0631f5aeed6dbb","quote":"En ce qui concerne le tracé des installations de raccordement sis sur son terrain, l’URD ou le détenteur"},{"id":"e2","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-d0d127b90871b35f057e8c1f","quote":"des droits réels concernés sur le fonds est tenu de concéder au GRD, selon des modalités convenues\nentre eux, les servitudes et/ou les droits de servitudes requis en vue d’assurer la pose et le maintien\nutile des installations concernées."}],"actor":{"text":"The URD or the holder of the real rights in the land concerned.","evidenceIds":["e1","e2"]},"action":{"text":"Grants the GRD the easements or easement rights needed to lay and maintain the connection installations on its land, on terms agreed between them.","evidenceIds":["e2"]},"limitations":["Source: ORES 'Règlement de raccordement au réseau de distribution gaz' for connection capacity below 250 m³(n)/h, as approved by the CWaPE management committee on 24 April 2014 (erratum 16 May 2014), archived PDF SHA-256 6dceb5d8…; Poppler text extraction. These are distribution-system-operator connection conditions approved by the Walloon regulator, not legislation; they are subordinate to the Walloon gas technical regulation (R.T. Gaz, AGW of 12 July 2007), which prevails in case of conflict.","In-force status: the regulation says it may be adapted at any time with CWaPE approval and that a new version published on the ORES website replaces it. The archived CWaPE register of regulations and model contracts (cwape-regulations-and-contracts-register; agency page, not law, which refers to events of November 2026) lists for all GRDs the 'Règlement Synergrid raccordement < 250 m³ (n)/h (distribution)' with approved version 24 April 2014, and states that the Walloon Government decree of 12 July 2007 (R.T. Gaz) entered into force on its publication in the Moniteur belge on 21 August 2007; the archived Wallex text of the R.T. Gaz (walloon-gas-distribution-technical-regulation-2007) shows 'En vigueur du 21/08/2007 au ...', with no end date. Whether a newer ORES version has been published on the ORES website, and whether the Wallex text includes every later amendment of the R.T. Gaz, was not checked.","'URD' (utilisateur du réseau de distribution) is the network user whose internal installation is connected, normally the building owner or occupant; a construction company is the URD only for its own premises and otherwise acts for the URD or owner, so the duties fall on the client unless the contract transfers them.","LR5 improvement 2026-12-24: created as an atomic successor of lk-94da6fb3-4d31-4292-a574-7fb0309b9213 (split after two blind Opus initial reviews, claude-w25-rev-a and claude-w25-rev-b, package lp-96303a61ae5de47dbd2799a0, found the record compound).","LR5 improvement 2026-12-24: the in-force limitation now cites the archived CWaPE register and the Wallex text of the R.T. Gaz instead of saying the status was not checked (final reviews claude-w25-rev-a and claude-w25-rev-b, package lp-aecb2f40db32dc04ef1976df).","Research proposition only (PROPOSED, review null): not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-94da6fb3-4d31-4292-a574-7fb0309b9213","evidenceIds":["e1","e2"],"note":"Atomic successor: III.a, easements for the connection on private land."}]}
```

## lk-454f4aec-6408-4c63-9ee5-9db18116946d

- inputSha256: `3697ffb9d5abf8405a3702316db5c8770a268bc60820c99414d156b0f1b343e3`
- dependencyDigests: `{}`
- passages: ores-gas-connection-regulation-2014/p-c5d4c5c2af0631f5aeed6dbb (context), ores-gas-connection-regulation-2014/p-d0d127b90871b35f057e8c1f (cited), ores-gas-connection-regulation-2014/p-5fda2126b1a9fa6c68cbafa4 (context), walloon-gas-distribution-technical-regulation-2007/p-7543c1e0138a87b2bc870270 (context), walloon-gas-distribution-technical-regulation-2007/p-503d14dbed940e2e48cf802d (cited), walloon-gas-distribution-technical-regulation-2007/p-73ae1666cb4de4b20f89dbd5 (context), walloon-gas-distribution-technical-regulation-2007/p-34d3256e4f7929117e74fea6 (context), walloon-gas-distribution-technical-regulation-2007/p-6237bd8bd2f09f885de87e11 (cited), walloon-gas-distribution-technical-regulation-2007/p-34af8164b48adb32d598f004 (context), walloon-gas-distribution-technical-regulation-2007/p-ce25338d4e94d625223b5635 (context), walloon-gas-distribution-technical-regulation-2007/p-c3366dc6a4b6d207885912d4 (cited), walloon-gas-distribution-technical-regulation-2007/p-e2d514fd056aa91c82f7b3c6 (cited), walloon-gas-distribution-technical-regulation-2007/p-04d79b3624e7ba4730245bf7 (cited), walloon-gas-distribution-technical-regulation-2007/p-49959ba845e71beae2c9996d (cited), walloon-gas-distribution-technical-regulation-2007/p-5c78ad37cdfb4ecb591d027b (cited), walloon-gas-distribution-technical-regulation-2007/p-5f749ce4bd46226923ea32f9 (context), walloon-gas-distribution-technical-regulation-2007/p-9011adaee8b7a1707f3084e6 (context), walloon-gas-distribution-technical-regulation-2007/p-b00efd04c42b75f6a9646c52 (cited), walloon-gas-distribution-technical-regulation-2007/p-eb7358d230cf1d66d78ca227 (context), walloon-gas-distribution-technical-regulation-2007/p-8b8c5b698bb584c596901b12 (context), walloon-gas-distribution-technical-regulation-2007/p-0f4535aed0dbe0fb866cf4f2 (cited), walloon-gas-distribution-technical-regulation-2007/p-3eebd709ed0a82757b54595b (cited), walloon-gas-distribution-technical-regulation-2007/p-1c8ad5994146243fbbb569fa (cited), walloon-gas-distribution-technical-regulation-2007/p-c647fb3db9d639b3c1f4c075 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-454f4aec-6408-4c63-9ee5-9db18116946d","kind":"obligation","title":"ORES gas connection regulation (2014), section III.a: the execution terms and lead times of a connection or of an adaptation of an existing connection are given to the URD in the offer; for the connection works the GRD respects the terms of the offer accepted by the URD","jurisdiction":"BE-WAL","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-d0d127b90871b35f057e8c1f","quote":"Les modalités d’exécution et les délais de réalisation d’un raccordement ou d’une adaptation d’un\nraccordement existant sont transmis à l’URD dans le cadre de l’offre qui lui est transmise. Pour\nl’exécution des travaux de raccordement, le GRD respectera les modalités de l’offre acceptée par\nl’URD."},{"id":"e2","sourceId":"walloon-gas-distribution-technical-regulation-2007","passageId":"p-503d14dbed940e2e48cf802d","quote":"§1er. Le raccordement simple correspond à la mise en place complète d'un ouvrage de raccordement répondant aux conditions suivantes:\n1. la capacité de raccordement est inférieure ou égale à 16 m³(n) par heure;\n2. la pression de fourniture demandée est comprise entre 21 et 25 mbar.\n3. la pression maximale de service admissible de l'ouvrage de raccordement est inférieure ou égale à 4,90 bars"},{"id":"e3","sourceId":"walloon-gas-distribution-technical-regulation-2007","passageId":"p-6237bd8bd2f09f885de87e11","quote":"§2. L'offre de raccordement contient un devis, la mention du délai de réalisation après commande ferme et, le cas échéant, un descriptif technique et les mentions spécifiques liées à l'accessibilité des installations, à la sécurité et à l'exploitation."},{"id":"e4","sourceId":"walloon-gas-distribution-technical-regulation-2007","passageId":"p-c3366dc6a4b6d207885912d4","quote":"§1er. Dans les 5 jours ouvrables suivant la réception d'une commande ferme de la part du demandeur respectant les modalités visées à l'article 72 , le GRD entreprend les démarches nécessaires en vue de recevoir les autorisations administratives nécessaires à la réalisation du raccordement."},{"id":"e5","sourceId":"walloon-gas-distribution-technical-regulation-2007","passageId":"p-e2d514fd056aa91c82f7b3c6","quote":"§2. Sauf accord entre les parties et sans préjudice des §§3 à 4, le délai de réalisation normal du raccordement simple ne peut excéder 15 jours ouvrables non statés après réception par le GRD de toutes les autorisations administratives nécessaires, et pour autant que l'URD ait réalisé les travaux à sa charge."},{"id":"e6","sourceId":"walloon-gas-distribution-technical-regulation-2007","passageId":"p-04d79b3624e7ba4730245bf7","quote":"§3. Lorsque la situation de la canalisation de distribution nécessite des travaux en voirie, le délai visé au §2 est porté à 30 jours ouvrables non statés."},{"id":"e7","sourceId":"walloon-gas-distribution-technical-regulation-2007","passageId":"p-49959ba845e71beae2c9996d","quote":"§4. Lorsqu'une extension du réseau de distribution est nécessaire, le délai visé au §2 peut être porté à 60 jours ouvrables."},{"id":"e8","sourceId":"walloon-gas-distribution-technical-regulation-2007","passageId":"p-5c78ad37cdfb4ecb591d027b","quote":"§5. Le GRD peut allonger ce délai, moyennant justification auprès du demandeur et précision si possible dans l'offre de raccordement visée à l'article 72 :\n– pour des raisons techniques liées au raccordement;\n– pour des raisons administratives indépendantes de la volonté du GRD, consécutives à la survenance d'événements non prévisibles ou non quantifiable pour le GRD;\n– suite à une imprévoyance de l'URD rendant nécessaire un tel allongement.\nSection 2.3\nDemande d'étude d'orientation et avant-projet de raccordement"},{"id":"e9","sourceId":"walloon-gas-distribution-technical-regulation-2007","passageId":"p-b00efd04c42b75f6a9646c52","quote":"§6. L'offre de raccordement contient:\n– un plan de pose ou un descriptif technique;\n– les mentions spécifiques liées à l'accessibilité, la sécurité et l'exploitation des installations;\n– un devis;\n– les délais de réalisation après commande ferme.\nLes conditions générales de raccordement sont jointes à l'offre de raccordement, ainsi que, le cas échéant, les conditions particulières proposées, en vue de la rédaction d'un contrat."},{"id":"e10","sourceId":"walloon-gas-distribution-technical-regulation-2007","passageId":"p-0f4535aed0dbe0fb866cf4f2","quote":"§1er. Sauf accord entre les parties, le délai de réalisation normal du raccordement non simple, dès réception d'une commande ferme, ne peut excéder six mois."},{"id":"e11","sourceId":"walloon-gas-distribution-technical-regulation-2007","passageId":"p-3eebd709ed0a82757b54595b","quote":"§2. Le GRD peut allonger ce délai, moyennant justification auprès du demandeur et précision si possible dans l'offre de raccordement visée à l'article 84, §6 :\n– pour des raisons techniques liées au raccordement;\n– pour des raisons administratives indépendantes de la volonté du GRD, consécutives à la survenance d'événements non prévisibles ou non quantifiable pour le GRD;\n– suite à une imprévoyance de l'URD rendant nécessaire un tel allongement."},{"id":"e12","sourceId":"walloon-gas-distribution-technical-regulation-2007","passageId":"p-1c8ad5994146243fbbb569fa","quote":"§3. Lorsque la demande concerne un raccordement d'une capacité supérieure ou égale à 250 m³(n) par heure, le délai visé au §1er peut être défini d'un commun accord entre les parties."}],"actor":{"text":"The GRD.","evidenceIds":["e1"]},"action":{"text":"States the execution terms and lead times in the offer and respects the terms of the offer accepted by the URD when carrying out the connection works.","evidenceIds":["e1"]},"timing":[{"text":"The ORES text sets no lead time itself: the execution terms and lead times are those stated in the offer, and the GRD respects the terms of the accepted offer.","evidenceIds":["e1"]},{"text":"Binding frame for a simple connection under the R.T. Gaz (art. 50 § 1: connection capacity at most 16 m³(n)/h, requested supply pressure between 21 and 25 mbar, maximum admissible operating pressure of the connection work at most 4.90 bar): the offer states the realisation period after firm order (art. 72 § 2); within 5 working days of a firm order the GRD starts the steps to obtain the necessary administrative authorisations (art. 73 § 1); save agreement between the parties, the normal realisation period may not exceed 15 working days ('jours ouvrables non statés') after the GRD has received all necessary administrative authorisations, and provided the URD has carried out the works at its charge (art. 73 § 2), 30 such working days where the position of the distribution pipe requires roadworks (§ 3), and may be raised to 60 working days where a network extension is needed (§ 4); the GRD may extend the period, with justification to the applicant and, if possible, stated in the offer, for technical reasons linked to the connection, for administrative reasons beyond its control following unforeseeable or unquantifiable events, or following a lack of foresight of the URD (§ 5).","evidenceIds":["e2","e3","e4","e5","e6","e7","e8"]},{"text":"Binding frame for a non-simple connection under the R.T. Gaz: the offer states the realisation periods after firm order (art. 84 § 6); save agreement between the parties, the normal realisation period may not exceed six months from receipt of a firm order (art. 85 § 1), with the same justified extensions (§ 2); for a capacity of 250 m³(n)/h or more the period may be set by agreement between the parties (§ 3).","evidenceIds":["e9","e10","e11","e12"]}],"limitations":["Source: ORES 'Règlement de raccordement au réseau de distribution gaz' for connection capacity below 250 m³(n)/h, as approved by the CWaPE management committee on 24 April 2014 (erratum 16 May 2014), archived PDF SHA-256 6dceb5d8…; Poppler text extraction. These are distribution-system-operator connection conditions approved by the Walloon regulator, not legislation; they are subordinate to the Walloon gas technical regulation (R.T. Gaz, AGW of 12 July 2007), which prevails in case of conflict.","In-force status: the regulation says it may be adapted at any time with CWaPE approval and that a new version published on the ORES website replaces it. The archived CWaPE register of regulations and model contracts (cwape-regulations-and-contracts-register; agency page, not law, which refers to events of November 2026) lists for all GRDs the 'Règlement Synergrid raccordement < 250 m³ (n)/h (distribution)' with approved version 24 April 2014, and states that the Walloon Government decree of 12 July 2007 (R.T. Gaz) entered into force on its publication in the Moniteur belge on 21 August 2007; the archived Wallex text of the R.T. Gaz (walloon-gas-distribution-technical-regulation-2007) shows 'En vigueur du 21/08/2007 au ...', with no end date. Whether a newer ORES version has been published on the ORES website, and whether the Wallex text includes every later amendment of the R.T. Gaz, was not checked.","'URD' (utilisateur du réseau de distribution) is the network user whose internal installation is connected, normally the building owner or occupant; a construction company is the URD only for its own premises and otherwise acts for the URD or owner, so the duties fall on the client unless the contract transfers them.","For Flie: the offer's lead time must not be treated as a guaranteed date.","LR5 improvement 2026-12-24: created as an atomic successor of lk-94da6fb3-4d31-4292-a574-7fb0309b9213 (split after two blind Opus initial reviews, claude-w25-rev-a and claude-w25-rev-b, package lp-96303a61ae5de47dbd2799a0, found the record compound).","LR5 improvement 2026-12-24: the timing no longer presents the offer as the only source of lead times; it states the binding maxima and extension grounds of R.T. Gaz arts. 50 § 1, 72 § 2, 73, 84 § 6 and 85 within which the offer operates (e2-e12); in-force limitation updated (final reviews claude-w25-rev-a and claude-w25-rev-b, package lp-aecb2f40db32dc04ef1976df).","Research proposition only (PROPOSED, review null): not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-94da6fb3-4d31-4292-a574-7fb0309b9213","evidenceIds":["e1"],"note":"Atomic successor: III.a, execution terms and lead times of the accepted offer."}]}
```

## lk-78c3322e-097e-4ac1-9d51-634bbbf68112

- inputSha256: `428a75fb7289b5194c13d9287d3fd42e2966b687a4982364789ce60b56ce967a`
- dependencyDigests: `{}`
- passages: ores-gas-connection-regulation-2014/p-101938e5380559684cc1b6c2 (context), ores-gas-connection-regulation-2014/p-c5d4c5c2af0631f5aeed6dbb (cited), ores-gas-connection-regulation-2014/p-d0d127b90871b35f057e8c1f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-78c3322e-097e-4ac1-9d51-634bbbf68112","kind":"obligation","title":"ORES gas connection regulation (2014), section III.a: the route of the connection on private land and the meter location are set by mutual agreement on the GRD's proposal; failing written detail, the route normally runs in a straight line perpendicular to the road and must take account of the technical requirements of the standards applied","jurisdiction":"BE-WAL","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-c5d4c5c2af0631f5aeed6dbb","quote":"Le tracé du raccordement en domaine privé ainsi que l’emplacement du dispositif de comptage est fixé\nde commun accord sur proposition du GRD. A défaut de précision écrite il est normalement en ligne\ndroite et perpendiculaire à la voirie et devra tenir compte des exigences techniques résultant des\nstandards mis en application."}],"actor":{"text":"The GRD (which proposes) and the URD (which agrees).","evidenceIds":["e1"]},"action":{"text":"The route on private land and the meter location are agreed on the GRD's proposal.","evidenceIds":["e1"]},"conditions":[{"text":"Failing written detail, the route normally runs in a straight line perpendicular to the road and must take account of the technical requirements of the standards applied.","evidenceIds":["e1"]}],"limitations":["Source: ORES 'Règlement de raccordement au réseau de distribution gaz' for connection capacity below 250 m³(n)/h, as approved by the CWaPE management committee on 24 April 2014 (erratum 16 May 2014), archived PDF SHA-256 6dceb5d8…; Poppler text extraction. These are distribution-system-operator connection conditions approved by the Walloon regulator, not legislation; they are subordinate to the Walloon gas technical regulation (R.T. Gaz, AGW of 12 July 2007), which prevails in case of conflict.","In-force status: the regulation says it may be adapted at any time with CWaPE approval and that a new version published on the ORES website replaces it. The archived CWaPE register of regulations and model contracts (cwape-regulations-and-contracts-register; agency page, not law, which refers to events of November 2026) lists for all GRDs the 'Règlement Synergrid raccordement < 250 m³ (n)/h (distribution)' with approved version 24 April 2014, and states that the Walloon Government decree of 12 July 2007 (R.T. Gaz) entered into force on its publication in the Moniteur belge on 21 August 2007; the archived Wallex text of the R.T. Gaz (walloon-gas-distribution-technical-regulation-2007) shows 'En vigueur du 21/08/2007 au ...', with no end date. Whether a newer ORES version has been published on the ORES website, and whether the Wallex text includes every later amendment of the R.T. Gaz, was not checked.","'URD' (utilisateur du réseau de distribution) is the network user whose internal installation is connected, normally the building owner or occupant; a construction company is the URD only for its own premises and otherwise acts for the URD or owner, so the duties fall on the client unless the contract transfers them.","The rest of the route and the location of the connection's parts are chosen by the GRD (next paragraph of III.a, read and not claimed).","Binding frame in the R.T. Gaz, consistent with this rule: the GRD defines the route of the connection work and the nature and characteristics of its components to guarantee general safety and the reliability of the connection and to facilitate consumption readings, control and maintenance (art. 95 § 4); the URD makes available to the GRD a wall part or space (possibly land) of appropriate dimensions for the meter, its extent and location being determined in concertation, taking account of the URD's interest in obtaining the benefit of a free standard connection (art. 61 § 1); the meter is placed in the immediate vicinity of the access point (art. 145).","LR5 improvement 2026-12-24: created as an atomic successor of lk-94da6fb3-4d31-4292-a574-7fb0309b9213 (split after two blind Opus initial reviews, claude-w25-rev-a and claude-w25-rev-b, package lp-96303a61ae5de47dbd2799a0, found the record compound).","LR5 improvement 2026-12-24: added the binding R.T. Gaz frame of the route and meter location (arts. 95 § 4, 61 § 1 and 145); in-force limitation updated (final reviews claude-w25-rev-a and claude-w25-rev-b, package lp-aecb2f40db32dc04ef1976df).","Research proposition only (PROPOSED, review null): not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-94da6fb3-4d31-4292-a574-7fb0309b9213","evidenceIds":["e1"],"note":"Atomic successor: III.a, route on private land and meter location."}]}
```

## lk-96a8df1d-c5e7-4b58-8454-b301991ac9d6

- inputSha256: `403439b89b3484b7bdd1cee85668a62390be26f6eb15d78b33b519eb51fd1560`
- dependencyDigests: `{}`
- passages: ores-gas-connection-regulation-2014/p-101938e5380559684cc1b6c2 (context), ores-gas-connection-regulation-2014/p-c5d4c5c2af0631f5aeed6dbb (cited), ores-gas-connection-regulation-2014/p-d0d127b90871b35f057e8c1f (context), ores-gas-connection-regulation-2014/p-1914116695af3a2bb4faed0b (context), ores-gas-connection-regulation-2014/p-01da4f17471b764394106792 (cited), ores-gas-connection-regulation-2014/p-58a6bc8b1d19e2083b736af4 (context), walloon-gas-distribution-technical-regulation-2007/p-b44412462777644604ebd23b (context), walloon-gas-distribution-technical-regulation-2007/p-2491b7580082840cc68759d6 (cited), walloon-gas-distribution-technical-regulation-2007/p-423f15af7c1bf536cb4432be (context), walloon-gas-distribution-technical-regulation-2007/p-73ae1666cb4de4b20f89dbd5 (context), walloon-gas-distribution-technical-regulation-2007/p-66cba9f02b5d2d5036e6ef8c (cited), walloon-gas-distribution-technical-regulation-2007/p-00e121b322924682e8deada5 (context), walloon-gas-distribution-technical-regulation-2007/p-5f097187cb8879c0e15ce814 (context), walloon-gas-distribution-technical-regulation-2007/p-74f05af0f3e377ebee5f36d2 (cited), walloon-gas-distribution-technical-regulation-2007/p-b0afa9950980672f9e32cb76 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-96a8df1d-c5e7-4b58-8454-b301991ac9d6","kind":"financial","title":"ORES gas connection regulation (2014), section III.a: the connection costs are set notably according to the requested connection flow and are borne by the URD, subject to the free standard connection referred to in the R.T. Gaz (arts. 51 and 61 § 1), whose scope is unknown; the GRD sets the connection type on the basis of the R.T. Gaz and the existing network according to the requested flow, and the flow is agreed between the GRD and the URD within the capacity threshold of the R.T. Gaz","jurisdiction":"BE-WAL","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-c5d4c5c2af0631f5aeed6dbb","quote":"Les frais relatifs au raccordement sont définis notamment en fonction\ndu débit de raccordement demandé et à charge de l’URD."},{"id":"e2","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-c5d4c5c2af0631f5aeed6dbb","quote":"Le GRD définit, sur base des dispositions du R.T. GAZ et des caractéristiques du réseau existant, le\ntype de raccordement en fonction du débit de raccordement demandé."},{"id":"e3","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-c5d4c5c2af0631f5aeed6dbb","quote":"Le débit du raccordement est défini de commun accord entre le GRD et l’URD dans les limites du seuil\nde capacité fixé dans le R.T. Gaz."},{"id":"e4","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-01da4f17471b764394106792","quote":"L’étendue et l’emplacement de cet espace sont déterminés en concertation, en tenant compte de\nl’intérêt de l’URD d’obtenir le bénéfice d’un raccordement standard gratuit"},{"id":"e5","sourceId":"walloon-gas-distribution-technical-regulation-2007","passageId":"p-2491b7580082840cc68759d6","quote":"§1er. Afin d'installer le dispositif de comptage et, éventuellement, d'autres appareils reliés à l'ouvrage de raccordement, l'URD met à disposition du GRD une partie de mur ou un espace (éventuellement un terrain) de dimensions appropriées. L'étendue et l'emplacement de cet espace sont déterminés en concertation, en tenant compte de l'intérêt de l'URD d'obtenir le bénéfice d'un raccordement standard gratuit."},{"id":"e6","sourceId":"walloon-gas-distribution-technical-regulation-2007","passageId":"p-66cba9f02b5d2d5036e6ef8c","quote":"Art. 51.\nLe raccordement standard visé à l'article 32, 3°, c du décret correspond à la mise en place complète d'un ouvrage de raccordement qui répond aux conditions suivantes:\n1. la distance entre le point d'accès de l'URD demandé et le point de raccordement est de maximum 8 mètres;\n2. la capacité de raccordement demandée est inférieure ou égale à 10 m³(n) par heure;\n3. la pression de fourniture demandée est comprise entre 21 et 25 mbar;\n4. l'ouvrage de raccordement est mis en service dans les douze mois qui suivent sa mise en place.\nSection 1.3\nPrescriptions techniques générales"},{"id":"e7","sourceId":"walloon-gas-distribution-technical-regulation-2007","passageId":"p-74f05af0f3e377ebee5f36d2","quote":"§3. Le remplacement d'un ouvrage de raccordement à la demande d'un URD ou du propriétaire du bien desservi ne peut être considéré comme un raccordement standard."}],"actor":{"text":"The URD requesting a new or adapted gas connection.","evidenceIds":["e1"]},"action":{"text":"Bears the connection costs, set notably according to the requested flow.","evidenceIds":["e1"]},"conditions":[{"text":"The GRD sets the connection type on the basis of the R.T. Gaz and the characteristics of the existing network, according to the requested flow.","evidenceIds":["e2"]},{"text":"The connection flow is agreed between the GRD and the URD within the capacity threshold of the R.T. Gaz.","evidenceIds":["e3"]}],"exceptions":[{"text":"Possible free standard connection (scope unknown): ORES III.c.5 and the binding R.T. Gaz art. 61 § 1 refer to the URD's interest in obtaining the benefit of a free standard connection ('raccordement standard gratuit'); R.T. Gaz art. 51 defines the standard connection referred to in art. 32, 3°, c of the decree as the complete laying of a connection work whose distance between the requested access point and the connection point is at most 8 metres, whose requested capacity is at most 10 m³(n)/h, whose requested supply pressure is between 21 and 25 mbar, and which is put into service within twelve months of being laid; the replacement of a connection work at the request of a URD or of the owner cannot be considered a standard connection (art. 106 § 3). Whether, for whom and to what extent a standard connection is free is governed by art. 32 of the Walloon gas decree of 19 December 2002, which is not archived, and stays unknown; the URD's liability for the connection costs applies subject to it.","evidenceIds":["e4","e5","e6","e7"]}],"limitations":["Source: ORES 'Règlement de raccordement au réseau de distribution gaz' for connection capacity below 250 m³(n)/h, as approved by the CWaPE management committee on 24 April 2014 (erratum 16 May 2014), archived PDF SHA-256 6dceb5d8…; Poppler text extraction. These are distribution-system-operator connection conditions approved by the Walloon regulator, not legislation; they are subordinate to the Walloon gas technical regulation (R.T. Gaz, AGW of 12 July 2007), which prevails in case of conflict.","In-force status: the regulation says it may be adapted at any time with CWaPE approval and that a new version published on the ORES website replaces it. The archived CWaPE register of regulations and model contracts (cwape-regulations-and-contracts-register; agency page, not law, which refers to events of November 2026) lists for all GRDs the 'Règlement Synergrid raccordement < 250 m³ (n)/h (distribution)' with approved version 24 April 2014, and states that the Walloon Government decree of 12 July 2007 (R.T. Gaz) entered into force on its publication in the Moniteur belge on 21 August 2007; the archived Wallex text of the R.T. Gaz (walloon-gas-distribution-technical-regulation-2007) shows 'En vigueur du 21/08/2007 au ...', with no end date. Whether a newer ORES version has been published on the ORES website, and whether the Wallex text includes every later amendment of the R.T. Gaz, was not checked.","'URD' (utilisateur du réseau de distribution) is the network user whose internal installation is connected, normally the building owner or occupant; a construction company is the URD only for its own premises and otherwise acts for the URD or owner, so the duties fall on the client unless the contract transfers them.","The amounts are not in this source; the tariff basis is in section IX (see the successors of lk-44f0ad79-23d1-47c3-bf86-bcb4ab9a50b3).","LR5 improvement 2026-12-24: created as an atomic successor of lk-94da6fb3-4d31-4292-a574-7fb0309b9213 (split after two blind Opus initial reviews, claude-w25-rev-a and claude-w25-rev-b, package lp-96303a61ae5de47dbd2799a0, found the record compound).","LR5 improvement 2026-12-24: added the possible free standard connection (ORES III.c.5, R.T. Gaz arts. 51, 61 § 1 and 106 § 3) as an exception whose scope under the unarchived art. 32 of the gas decree stays unknown, so the URD's cost liability is no longer stated as unconditional; in-force limitation updated (final reviews claude-w25-rev-a and claude-w25-rev-b, package lp-aecb2f40db32dc04ef1976df).","Research proposition only (PROPOSED, review null): not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-94da6fb3-4d31-4292-a574-7fb0309b9213","evidenceIds":["e1","e2","e3"],"note":"Atomic successor: III.a, connection costs borne by the URD according to the requested flow."}]}
```

## lk-c0491758-37ec-49e4-b2c9-866f2ac9575a

- inputSha256: `a63ebf3712e0d3cca6f08162f3b4459b2117bc4f54f6c16c024e00ea39b58cad`
- dependencyDigests: `{}`
- passages: ores-gas-connection-regulation-2014/p-d0d127b90871b35f057e8c1f (context), ores-gas-connection-regulation-2014/p-5fda2126b1a9fa6c68cbafa4 (cited), ores-gas-connection-regulation-2014/p-172fe6b82095732212ead192 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c0491758-37ec-49e4-b2c9-866f2ac9575a","kind":"obligation","title":"ORES gas connection regulation (2014), section III.b: the URD or the building owner has custody of the seals placed on the meter and informs the GRD as soon as possible of any damage or anomaly it notices","jurisdiction":"BE-WAL","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-5fda2126b1a9fa6c68cbafa4","quote":"L’URD ou le propriétaire de l'immeuble a la garde des scellés placés sur le dispositif de comptage. Il\navise le GRD dans le plus bref délai de toutes dégradations ou anomalies qu'il constaterait."}],"actor":{"text":"The URD or the building owner.","evidenceIds":["e1"]},"action":{"text":"Keeps custody of the meter seals and informs the GRD as soon as possible of any damage or anomaly it notices.","evidenceIds":["e1"]},"timing":[{"text":"As soon as possible (dans le plus bref délai).","evidenceIds":["e1"]}],"limitations":["Source: ORES 'Règlement de raccordement au réseau de distribution gaz' for connection capacity below 250 m³(n)/h, as approved by the CWaPE management committee on 24 April 2014 (erratum 16 May 2014), archived PDF SHA-256 6dceb5d8…; Poppler text extraction. These are distribution-system-operator connection conditions approved by the Walloon regulator, not legislation; they are subordinate to the Walloon gas technical regulation (R.T. Gaz, AGW of 12 July 2007), which prevails in case of conflict.","In-force status: the regulation says it may be adapted at any time with CWaPE approval and that a new version published on the ORES website replaces it. The archived CWaPE register of regulations and model contracts (cwape-regulations-and-contracts-register; agency page, not law, which refers to events of November 2026) lists for all GRDs the 'Règlement Synergrid raccordement < 250 m³ (n)/h (distribution)' with approved version 24 April 2014, and states that the Walloon Government decree of 12 July 2007 (R.T. Gaz) entered into force on its publication in the Moniteur belge on 21 August 2007; the archived Wallex text of the R.T. Gaz (walloon-gas-distribution-technical-regulation-2007) shows 'En vigueur du 21/08/2007 au ...', with no end date. Whether a newer ORES version has been published on the ORES website, and whether the Wallex text includes every later amendment of the R.T. Gaz, was not checked.","'URD' (utilisateur du réseau de distribution) is the network user whose internal installation is connected, normally the building owner or occupant; a construction company is the URD only for its own premises and otherwise acts for the URD or owner, so the duties fall on the client unless the contract transfers them.","Related rules: under the binding R.T. Gaz the connection of the meter to the service pipe is sealed by the GRD and the seals may be broken or removed only by the GRD or after its prior written agreement (art. 148), and the URD must inform the GRD immediately of any damage, infringement or non-conformity with legal or regulatory prescriptions, in so far as it can reasonably notice it (art. 56 § 2); ORES section IV.b repeats that the URD or the building owner also has custody of the seals placed by the GRD on the meter or on any connection equipment in general.","LR5 improvement 2026-12-24: created as an atomic successor of lk-77eba064-8a55-49b9-bd5f-371e62b8cabf (split after two blind Opus initial reviews, claude-w25-rev-a and claude-w25-rev-b, package lp-96303a61ae5de47dbd2799a0, found the record compound).","LR5 improvement 2026-12-24: added the related rules of R.T. Gaz arts. 148 and 56 § 2 and ORES IV.b; in-force limitation updated (final reviews claude-w25-rev-a and claude-w25-rev-b, package lp-aecb2f40db32dc04ef1976df).","Research proposition only (PROPOSED, review null): not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-77eba064-8a55-49b9-bd5f-371e62b8cabf","evidenceIds":["e1"],"note":"Atomic successor: III.b, custody of seals and prompt reporting."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### ores-gas-connection-regulation-2014 p-d0d127b90871b35f057e8c1f (cited by lk-0ca82e02-574d-427f-a45f-a8f6fcb2e1bb, lk-239e9eba-5734-4b50-8b69-d1774fe71e7f, lk-3ec11a24-52f4-4991-bf76-26f996ea6201, lk-454f4aec-6408-4c63-9ee5-9db18116946d, lk-78c3322e-097e-4ac1-9d51-634bbbf68112, lk-96a8df1d-c5e7-4b58-8454-b301991ac9d6, lk-c0491758-37ec-49e4-b2c9-866f2ac9575a)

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

### ores-gas-connection-regulation-2014 p-5fda2126b1a9fa6c68cbafa4 (cited by lk-0ca82e02-574d-427f-a45f-a8f6fcb2e1bb, lk-239e9eba-5734-4b50-8b69-d1774fe71e7f, lk-3ec11a24-52f4-4991-bf76-26f996ea6201, lk-454f4aec-6408-4c63-9ee5-9db18116946d, lk-c0491758-37ec-49e4-b2c9-866f2ac9575a)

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

### ores-gas-connection-regulation-2014 p-172fe6b82095732212ead192 (cited by lk-0ca82e02-574d-427f-a45f-a8f6fcb2e1bb, lk-239e9eba-5734-4b50-8b69-d1774fe71e7f, lk-c0491758-37ec-49e4-b2c9-866f2ac9575a)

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

### ores-gas-connection-regulation-2014 p-24afe0deb2d10f2ffdd56ce2 (context by lk-0ca82e02-574d-427f-a45f-a8f6fcb2e1bb)

```text
Synergrid ainsi que les Prescriptions du GRD et éventuellement complétés par les dispositions
particulières du GRD résultant des relations contractuelles ou précontractuelles du cas d’espèce
(offre…).
Lesdites Prescriptions contiennent les exigences auxquelles doivent répondre les installations de
l’URD. Si celles-ci sont incomplètes, l’URD est tenu de respecter le document qui remplacerait ces
prescriptions sans que celui-ci puisse avoir d’effet rétroactif.
La preuve du respect de ces prescriptions est apportée soit par une attestation délivrée par
l’installateur ayant installé l’installation et dont la connaissance des prescriptions est attestée par son
agréation CERGA, soit par un rapport d’un organisme agréé sur base de la législation fédérale pour
les installations intérieures gaz. Les frais liés à ces rapports sont à charge de l’URD de même que les
frais des nouveaux tests qui sont effectués après que les modifications requises ont été apportées à
l'installation.
Le raccordement ne peut être soumis à aucun effet nuisible ni mis en contact avec un métal ou
produit risquant de provoquer sa détérioration. Il ne peut être utilisé pour la mise à la terre d'une
installation électrique.
Le raccordement ne peut être encastré à savoir être rendu inaccessible par des objets ou matériaux
non déplaçables sans être endommagés, sans l'accord du GRD et, dans ce cas, il doit être
efficacement protégé.
La position de groupe de comptage doit tenir compte de la présence dans les environs d’autres
équipements de comptage.
```

### walloon-gas-distribution-technical-regulation-2007 p-b44412462777644604ebd23b (context by lk-0ca82e02-574d-427f-a45f-a8f6fcb2e1bb, lk-96a8df1d-c5e7-4b58-8454-b301991ac9d6)

```text
Art. 61.
```

### walloon-gas-distribution-technical-regulation-2007 p-2491b7580082840cc68759d6 (cited by lk-0ca82e02-574d-427f-a45f-a8f6fcb2e1bb, lk-96a8df1d-c5e7-4b58-8454-b301991ac9d6)

```text
§1er. Afin d'installer le dispositif de comptage et, éventuellement, d'autres appareils reliés à l'ouvrage de raccordement, l'URD met à disposition du GRD une partie de mur ou un espace (éventuellement un terrain) de dimensions appropriées. L'étendue et l'emplacement de cet espace sont déterminés en concertation, en tenant compte de l'intérêt de l'URD d'obtenir le bénéfice d'un raccordement standard gratuit.
```

### walloon-gas-distribution-technical-regulation-2007 p-423f15af7c1bf536cb4432be (context by lk-0ca82e02-574d-427f-a45f-a8f6fcb2e1bb, lk-96a8df1d-c5e7-4b58-8454-b301991ac9d6)

```text
§2. L'URD veille à ce que l'étanchéité à l'eau et au gaz des murs traversés par l'ouvrage de raccordement, à l'exception des ouvertures de portes, fenêtres, soupiraux et de ventilation soit en tout temps conforme aux règles de l'art.
```

### walloon-gas-distribution-technical-regulation-2007 p-d8c77877bf0a9553b5772985 (context by lk-0ca82e02-574d-427f-a45f-a8f6fcb2e1bb)

```text
§3. Les conditions d'accès aux installations, conformes aux articles 17 à 19 (soit, les articles 17 , 18 , et 19 ) , sont d'application lors de la réalisation du raccordement.
```

### walloon-gas-distribution-technical-regulation-2007 p-b01a90c57726a7dd1bce51fe (cited by lk-0ca82e02-574d-427f-a45f-a8f6fcb2e1bb)

```text
§4. Le GRD veille à définir le tracé de l'ouvrage de raccordement ainsi que la nature et les caractéristiques de ses éléments constitutifs pour garantir la sécurité générale, la fiabilité du raccordement et faciliter les relevés de consommation, le contrôle et l'entretien.
Section 2.8
Mise en service d'un point d'accès
```

### walloon-gas-distribution-technical-regulation-2007 p-9aff97c8d63caf77f860bf14 (context by lk-0ca82e02-574d-427f-a45f-a8f6fcb2e1bb)

```text
Art. 96.
```

### ores-gas-connection-regulation-2014 p-8e71fdaee0dc722a1a8afc69 (context by lk-239e9eba-5734-4b50-8b69-d1774fe71e7f)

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

### ores-gas-connection-regulation-2014 p-afcd98fd8fa896f903c85aaa (cited by lk-239e9eba-5734-4b50-8b69-d1774fe71e7f)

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

### ores-gas-connection-regulation-2014 p-7e627905c13a74907da494c3 (context by lk-239e9eba-5734-4b50-8b69-d1774fe71e7f)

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

### ores-gas-connection-regulation-2014 p-101938e5380559684cc1b6c2 (context by lk-3ec11a24-52f4-4991-bf76-26f996ea6201, lk-78c3322e-097e-4ac1-9d51-634bbbf68112, lk-96a8df1d-c5e7-4b58-8454-b301991ac9d6)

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

### ores-gas-connection-regulation-2014 p-c5d4c5c2af0631f5aeed6dbb (cited by lk-3ec11a24-52f4-4991-bf76-26f996ea6201, lk-454f4aec-6408-4c63-9ee5-9db18116946d, lk-78c3322e-097e-4ac1-9d51-634bbbf68112, lk-96a8df1d-c5e7-4b58-8454-b301991ac9d6)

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

### walloon-gas-distribution-technical-regulation-2007 p-7543c1e0138a87b2bc870270 (context by lk-454f4aec-6408-4c63-9ee5-9db18116946d)

```text
Art. 50.
```

### walloon-gas-distribution-technical-regulation-2007 p-503d14dbed940e2e48cf802d (cited by lk-454f4aec-6408-4c63-9ee5-9db18116946d)

```text
§1er. Le raccordement simple correspond à la mise en place complète d'un ouvrage de raccordement répondant aux conditions suivantes:
1. la capacité de raccordement est inférieure ou égale à 16 m³(n) par heure;
2. la pression de fourniture demandée est comprise entre 21 et 25 mbar.
3. la pression maximale de service admissible de l'ouvrage de raccordement est inférieure ou égale à 4,90 bars
```

### walloon-gas-distribution-technical-regulation-2007 p-73ae1666cb4de4b20f89dbd5 (context by lk-454f4aec-6408-4c63-9ee5-9db18116946d, lk-96a8df1d-c5e7-4b58-8454-b301991ac9d6)

```text
§2. Le raccordement non simple est un raccordement pour lequel un ou plusieurs critères énoncés au §1er n'est pas rencontré.
```

### walloon-gas-distribution-technical-regulation-2007 p-34d3256e4f7929117e74fea6 (context by lk-454f4aec-6408-4c63-9ee5-9db18116946d)

```text
§1er. Le GRD notifie par écrit au demandeur son offre de raccordement.
```

### walloon-gas-distribution-technical-regulation-2007 p-6237bd8bd2f09f885de87e11 (cited by lk-454f4aec-6408-4c63-9ee5-9db18116946d)

```text
§2. L'offre de raccordement contient un devis, la mention du délai de réalisation après commande ferme et, le cas échéant, un descriptif technique et les mentions spécifiques liées à l'accessibilité des installations, à la sécurité et à l'exploitation.
```

### walloon-gas-distribution-technical-regulation-2007 p-34af8164b48adb32d598f004 (context by lk-454f4aec-6408-4c63-9ee5-9db18116946d)

```text
§3. Les conditions générales de raccordement sont jointes à l'offre de raccordement.
```

### walloon-gas-distribution-technical-regulation-2007 p-ce25338d4e94d625223b5635 (context by lk-454f4aec-6408-4c63-9ee5-9db18116946d)

```text
Art. 73.
```

### walloon-gas-distribution-technical-regulation-2007 p-c3366dc6a4b6d207885912d4 (cited by lk-454f4aec-6408-4c63-9ee5-9db18116946d)

```text
§1er. Dans les 5 jours ouvrables suivant la réception d'une commande ferme de la part du demandeur respectant les modalités visées à l'article 72 , le GRD entreprend les démarches nécessaires en vue de recevoir les autorisations administratives nécessaires à la réalisation du raccordement.
```

### walloon-gas-distribution-technical-regulation-2007 p-e2d514fd056aa91c82f7b3c6 (cited by lk-454f4aec-6408-4c63-9ee5-9db18116946d)

```text
§2. Sauf accord entre les parties et sans préjudice des §§3 à 4, le délai de réalisation normal du raccordement simple ne peut excéder 15 jours ouvrables non statés après réception par le GRD de toutes les autorisations administratives nécessaires, et pour autant que l'URD ait réalisé les travaux à sa charge.
```

### walloon-gas-distribution-technical-regulation-2007 p-04d79b3624e7ba4730245bf7 (cited by lk-454f4aec-6408-4c63-9ee5-9db18116946d)

```text
§3. Lorsque la situation de la canalisation de distribution nécessite des travaux en voirie, le délai visé au §2 est porté à 30 jours ouvrables non statés.
```

### walloon-gas-distribution-technical-regulation-2007 p-49959ba845e71beae2c9996d (cited by lk-454f4aec-6408-4c63-9ee5-9db18116946d)

```text
§4. Lorsqu'une extension du réseau de distribution est nécessaire, le délai visé au §2 peut être porté à 60 jours ouvrables.
```

### walloon-gas-distribution-technical-regulation-2007 p-5c78ad37cdfb4ecb591d027b (cited by lk-454f4aec-6408-4c63-9ee5-9db18116946d)

```text
§5. Le GRD peut allonger ce délai, moyennant justification auprès du demandeur et précision si possible dans l'offre de raccordement visée à l'article 72 :
– pour des raisons techniques liées au raccordement;
– pour des raisons administratives indépendantes de la volonté du GRD, consécutives à la survenance d'événements non prévisibles ou non quantifiable pour le GRD;
– suite à une imprévoyance de l'URD rendant nécessaire un tel allongement.
Section 2.3
Demande d'étude d'orientation et avant-projet de raccordement
```

### walloon-gas-distribution-technical-regulation-2007 p-5f749ce4bd46226923ea32f9 (context by lk-454f4aec-6408-4c63-9ee5-9db18116946d)

```text
Art. 74.
L'objectif d'une étude d'orientation est d'obtenir une estimation préalable relative à un avant-projet de raccordement non simple.
```

### walloon-gas-distribution-technical-regulation-2007 p-9011adaee8b7a1707f3084e6 (context by lk-454f4aec-6408-4c63-9ee5-9db18116946d)

```text
§5. Les délais visés aux §§1er à 4 peuvent être prolongés d'un commun accord.
```

### walloon-gas-distribution-technical-regulation-2007 p-b00efd04c42b75f6a9646c52 (cited by lk-454f4aec-6408-4c63-9ee5-9db18116946d)

```text
§6. L'offre de raccordement contient:
– un plan de pose ou un descriptif technique;
– les mentions spécifiques liées à l'accessibilité, la sécurité et l'exploitation des installations;
– un devis;
– les délais de réalisation après commande ferme.
Les conditions générales de raccordement sont jointes à l'offre de raccordement, ainsi que, le cas échéant, les conditions particulières proposées, en vue de la rédaction d'un contrat.
```

### walloon-gas-distribution-technical-regulation-2007 p-eb7358d230cf1d66d78ca227 (context by lk-454f4aec-6408-4c63-9ee5-9db18116946d)

```text
§7. Le GRD précise la durée de validité de son offre, ainsi que les modalités précises de commande et de contact relatifs au dossier de demande. Cette durée de validité ne peut être inférieure à six mois à partir de la réception de l'offre.
```

### walloon-gas-distribution-technical-regulation-2007 p-8b8c5b698bb584c596901b12 (context by lk-454f4aec-6408-4c63-9ee5-9db18116946d)

```text
Art. 85.
```

### walloon-gas-distribution-technical-regulation-2007 p-0f4535aed0dbe0fb866cf4f2 (cited by lk-454f4aec-6408-4c63-9ee5-9db18116946d)

```text
§1er. Sauf accord entre les parties, le délai de réalisation normal du raccordement non simple, dès réception d'une commande ferme, ne peut excéder six mois.
```

### walloon-gas-distribution-technical-regulation-2007 p-3eebd709ed0a82757b54595b (cited by lk-454f4aec-6408-4c63-9ee5-9db18116946d)

```text
§2. Le GRD peut allonger ce délai, moyennant justification auprès du demandeur et précision si possible dans l'offre de raccordement visée à l'article 84, §6 :
– pour des raisons techniques liées au raccordement;
– pour des raisons administratives indépendantes de la volonté du GRD, consécutives à la survenance d'événements non prévisibles ou non quantifiable pour le GRD;
– suite à une imprévoyance de l'URD rendant nécessaire un tel allongement.
```

### walloon-gas-distribution-technical-regulation-2007 p-1c8ad5994146243fbbb569fa (cited by lk-454f4aec-6408-4c63-9ee5-9db18116946d)

```text
§3. Lorsque la demande concerne un raccordement d'une capacité supérieure ou égale à 250 m³(n) par heure, le délai visé au §1er peut être défini d'un commun accord entre les parties.
```

### walloon-gas-distribution-technical-regulation-2007 p-c647fb3db9d639b3c1f4c075 (context by lk-454f4aec-6408-4c63-9ee5-9db18116946d)

```text
Art. 86.
Les coûts engagés par le GRD pour l'élaboration de l'étude détaillée sont à charge du demandeur selon le tarif applicable
Section 2.5
Conditions générales de raccordement
```

### ores-gas-connection-regulation-2014 p-1914116695af3a2bb4faed0b (context by lk-96a8df1d-c5e7-4b58-8454-b301991ac9d6)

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

### ores-gas-connection-regulation-2014 p-01da4f17471b764394106792 (cited by lk-96a8df1d-c5e7-4b58-8454-b301991ac9d6)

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

### ores-gas-connection-regulation-2014 p-58a6bc8b1d19e2083b736af4 (context by lk-96a8df1d-c5e7-4b58-8454-b301991ac9d6)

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

