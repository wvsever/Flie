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

## lk-0ca82e02-574d-427f-a45f-a8f6fcb2e1bb

- inputSha256: `4dc9fd7f3abde944d8ca0f82bec5fda8db9abb57fa95fdce775846f5e1fce6dc`
- dependencyDigests: `{}`
- passages: ores-gas-connection-regulation-2014/p-d0d127b90871b35f057e8c1f (context), ores-gas-connection-regulation-2014/p-5fda2126b1a9fa6c68cbafa4 (cited), ores-gas-connection-regulation-2014/p-172fe6b82095732212ead192 (cited), ores-gas-connection-regulation-2014/p-24afe0deb2d10f2ffdd56ce2 (context), walloon-gas-distribution-technical-regulation-2007/p-b44412462777644604ebd23b (context), walloon-gas-distribution-technical-regulation-2007/p-2491b7580082840cc68759d6 (cited), walloon-gas-distribution-technical-regulation-2007/p-423f15af7c1bf536cb4432be (context), walloon-gas-distribution-technical-regulation-2007/p-d8c77877bf0a9553b5772985 (context), walloon-gas-distribution-technical-regulation-2007/p-b01a90c57726a7dd1bce51fe (cited), walloon-gas-distribution-technical-regulation-2007/p-9aff97c8d63caf77f860bf14 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0ca82e02-574d-427f-a45f-a8f6fcb2e1bb","kind":"obligation","title":"ORES gas connection regulation (2014), section III.b: if the building served is not in the immediate vicinity of the public-domain boundary, the GRD may, in compliance with arts. 61 § 1 and 95 § 4 of the R.T. Gaz, have the meter placed at that boundary in an outside cabinet, erected under terms agreed by contract between the GRD and the URD, by the GRD at its applicable tariffs at the expense of the URD or the building owner, who maintains it","jurisdiction":"BE-WAL","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-5fda2126b1a9fa6c68cbafa4","quote":"Si l’immeuble desservi par le branchement ne se situe pas à proximité immédiate de la limite avec le"},{"id":"e2","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-172fe6b82095732212ead192","quote":"domaine public, le GRD peut, dans le respect des articles 61, §1 et 95, §4 du R.T. Gaz, faire placer\nle dispositif de comptage à la limite du domaine public, dans un abri extérieur à ériger selon des\nmodalités convenues contractuellement entre le GRD et l’URD, par les soins et selon les tarifs\napplicables du GRD à charge de l’URD ou du propriétaire de l'immeuble qui en assurera l'entretien."},{"id":"e3","sourceId":"walloon-gas-distribution-technical-regulation-2007","passageId":"p-2491b7580082840cc68759d6","quote":"§1er. Afin d'installer le dispositif de comptage et, éventuellement, d'autres appareils reliés à l'ouvrage de raccordement, l'URD met à disposition du GRD une partie de mur ou un espace (éventuellement un terrain) de dimensions appropriées. L'étendue et l'emplacement de cet espace sont déterminés en concertation, en tenant compte de l'intérêt de l'URD d'obtenir le bénéfice d'un raccordement standard gratuit."},{"id":"e4","sourceId":"walloon-gas-distribution-technical-regulation-2007","passageId":"p-b01a90c57726a7dd1bce51fe","quote":"§4. Le GRD veille à définir le tracé de l'ouvrage de raccordement ainsi que la nature et les caractéristiques de ses éléments constitutifs pour garantir la sécurité générale, la fiabilité du raccordement et faciliter les relevés de consommation, le contrôle et l'entretien.\nSection 2.8\nMise en service d'un point d'accès"}],"actor":{"text":"The GRD (which may require the outside cabinet) and the URD or building owner (who pays for and maintains it).","evidenceIds":["e1","e2"]},"action":{"text":"The URD or owner bears the cost of the outside cabinet erected by the GRD at its tariffs and maintains it.","evidenceIds":["e2"]},"conditions":[{"text":"The building served is not in the immediate vicinity of the public-domain boundary.","evidenceIds":["e1"]},{"text":"In compliance with arts. 61 § 1 and 95 § 4 of the R.T. Gaz (binding): the URD makes available to the GRD a wall part or space (possibly land) of appropriate dimensions for the meter, its extent and location being determined in concertation, taking account of the URD's interest in obtaining the benefit of a free standard connection (art. 61 § 1); the GRD defines the route of the connection work and the nature and characteristics of its components to guarantee general safety and the reliability of the connection and to facilitate consumption readings, control and maintenance (art. 95 § 4). The cabinet is erected under terms agreed by contract between the GRD and the URD.","evidenceIds":["e2","e3","e4"]}],"limitations":["Source: ORES 'Règlement de raccordement au réseau de distribution gaz' for connection capacity below 250 m³(n)/h, as approved by the CWaPE management committee on 24 April 2014 (erratum 16 May 2014), archived PDF SHA-256 6dceb5d8…; Poppler text extraction. These are distribution-system-operator connection conditions approved by the Walloon regulator, not legislation; they are subordinate to the Walloon gas technical regulation (R.T. Gaz, AGW of 12 July 2007), which prevails in case of conflict.","In-force status: the regulation says it may be adapted at any time with CWaPE approval and that a new version published on the ORES website replaces it. The archived CWaPE register of regulations and model contracts (cwape-regulations-and-contracts-register; agency page, not law, which refers to events of November 2026) lists for all GRDs the 'Règlement Synergrid raccordement < 250 m³ (n)/h (distribution)' with approved version 24 April 2014, and states that the Walloon Government decree of 12 July 2007 (R.T. Gaz) entered into force on its publication in the Moniteur belge on 21 August 2007; the archived Wallex text of the R.T. Gaz (walloon-gas-distribution-technical-regulation-2007) shows 'En vigueur du 21/08/2007 au ...', with no end date. Whether a newer ORES version has been published on the ORES website, and whether the Wallex text includes every later amendment of the R.T. Gaz, was not checked.","'URD' (utilisateur du réseau de distribution) is the network user whose internal installation is connected, normally the building owner or occupant; a construction company is the URD only for its own premises and otherwise acts for the URD or owner, so the duties fall on the client unless the contract transfers them.","Arts. 61 § 1 and 95 § 4 of the R.T. Gaz, to which the cabinet rule refers, are archived (walloon-gas-distribution-technical-regulation-2007) and summarised in the conditions; R.T. Gaz art. 145 also requires the meter to be placed in the immediate vicinity of the access point. 'Immediate vicinity' is defined neither in the ORES text nor in the R.T. Gaz; the records lk-91c54c9c-bb98-4c92-b931-3dcf15e68ee2 and lk-e1d19b0a-c3f0-4941-b6ff-72203ff2d402 on ORES sheets G-02 and G-04 (operator prescriptions, not law) state a 25 m distance; the sheets were not re-read for this record.","LR5 improvement 2026-12-24: created as an atomic successor of lk-77eba064-8a55-49b9-bd5f-371e62b8cabf (split after two blind Opus initial reviews, claude-w25-rev-a and claude-w25-rev-b, package lp-96303a61ae5de47dbd2799a0, found the record compound).","LR5 improvement 2026-12-24: the R.T. Gaz arts. 61 § 1 and 95 § 4 were wrongly called not archived; their content is now quoted (e3, e4) and stated in the conditions, and art. 145 is noted; in-force limitation updated (final reviews claude-w25-rev-a and claude-w25-rev-b, package lp-aecb2f40db32dc04ef1976df).","Research proposition only (PROPOSED, review null): not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-77eba064-8a55-49b9-bd5f-371e62b8cabf","evidenceIds":["e1","e2"],"note":"Atomic successor: III.b, outside meter cabinet at the public-domain boundary at the URD's or owner's cost."}]}
```

## lk-1fa09e80-8fa8-4619-801d-4812c6606b43

- inputSha256: `552af8e95c3bf8d6ba643352e1b8c84e59641f38a66df8ede1ef7751aca60e86`
- dependencyDigests: `{}`
- passages: ghent-works-execution-police-regulation/p-b0d7ccd56f66e0517b189624 (context), ghent-works-execution-police-regulation/p-dec8d94ab1a7880a1ef0ed76 (cited), ghent-works-execution-police-regulation/p-f51b6c262851184bc1201a51 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1fa09e80-8fa8-4619-801d-4812c6606b43","kind":"obligation","title":"Ghent police regulation on the execution of works, art. 11, § 2, third sentence: after the works are carried out, and at the latest on the permit's expiry date, the occupation of the public road must stop immediately","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-works-execution-police-regulation","passageId":"p-dec8d94ab1a7880a1ef0ed76","quote":"Na de uitvoering van de werken en uiterlijk op de vervaldag van de vergunning\ndient de inname onmiddellijk op te houden."}],"actor":{"text":"Whoever occupies the public road in Ghent for works (the sentence is impersonal).","evidenceIds":["e1"]},"action":{"text":"Ends the occupation immediately after the works are carried out, and at the latest on the permit's expiry date.","evidenceIds":["e1"]},"timing":[{"text":"End: immediately after the works, and at the latest on the permit's expiry date.","evidenceIds":["e1"]}],"limitations":["Source: City of Ghent, 'Politiereglement betreffende de uitvoering van werken' (council 3 December 1991, amended 21 March 2005, 24 November 2014, 20 February 2017 and 27 June 2023, last published 29 June 2023), PDF archived with SHA-256 a2c35f94…85e, no version IDs and no per-article dates; later amendments not verified.","Art. 13: the regulation does not apply in the port area defined under the Flemish Port Decree of 2 March 1999, except in its residential streets.","LR5 improvement 2026-12-24: split from lk-d44ee91a-4d52-4852-b440-7f36c259b3b5, which a blind Opus final review (claude-w25-rev-b, package lp-aa0cf1501daa2e4e676f8913) found joined the start and end limits of art. 11, § 2 (ATOMICITY, MAJOR). This record states the third sentence of § 2 only; the start limit and the mayor's exception are stated in lk-29f42de1-05ae-4e1f-86df-3cb7d61b2812. The text of § 2 states no exception for the end of the occupation. Quotation re-checked against the archived text.","§ 5 (notice to the city when the occupation ends wholly or partly; extension on a reasoned application before the expiry date) is stated in lk-0d1bff74-2050-47f8-9d9e-9bac03baa80c.","Research only, not legal advice. Flie builds no rule from it; dates and checklists the office types stay the company's own records and never block a plan.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-d44ee91a-4d52-4852-b440-7f36c259b3b5","evidenceIds":["e1"],"note":"Atomic successor: art. 11, § 2, third sentence (end of the occupation)."}]}
```

## lk-239e9eba-5734-4b50-8b69-d1774fe71e7f

- inputSha256: `460ca833121a2dd94b5bd111e954fed93c0fbc6ad08ac3cd648188ff8524de8f`
- dependencyDigests: `{}`
- passages: ores-gas-connection-regulation-2014/p-d0d127b90871b35f057e8c1f (context), ores-gas-connection-regulation-2014/p-5fda2126b1a9fa6c68cbafa4 (cited), ores-gas-connection-regulation-2014/p-172fe6b82095732212ead192 (context), ores-gas-connection-regulation-2014/p-8e71fdaee0dc722a1a8afc69 (context), ores-gas-connection-regulation-2014/p-afcd98fd8fa896f903c85aaa (cited), ores-gas-connection-regulation-2014/p-7e627905c13a74907da494c3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-239e9eba-5734-4b50-8b69-d1774fe71e7f","kind":"obligation","title":"ORES gas connection regulation (2014), section III.b: the room in which the meter is installed must comply with the legal provisions, standards and prescriptions, and the place where the meter and the connection are installed must stay dry and ventilated and must not be cluttered in a way that would make access to the installations dangerous or difficult","jurisdiction":"BE-WAL","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-5fda2126b1a9fa6c68cbafa4","quote":"Le local dans lequel le dispositif de comptage est installé doit respecter les dispositions légales,\nnormes et prescriptions.\nL'endroit dans lequel le dispositif de comptage et le raccordement sont installés, doit rester sec, aéré,\nne pas être encombré de manière telle que cela rendrait l’accès aux installations dangereux ou\ndifficile."},{"id":"e2","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-afcd98fd8fa896f903c85aaa","quote":"l’URD est le seul tenu et bénéficiaire des obligations et droits le concernant issus du\nprésent Règlement"}],"actor":{"text":"The URD, the only party bound by the regulation (section II); the text itself is impersonal. A contractor building or fitting out the room is bound only through its contract with the URD or owner.","evidenceIds":["e1","e2"]},"action":{"text":"Keeps the meter room compliant with the legal provisions, standards and prescriptions, dry, ventilated and not cluttered in a way that would make access to the installations dangerous or difficult.","evidenceIds":["e1"]},"limitations":["Source: ORES 'Règlement de raccordement au réseau de distribution gaz' for connection capacity below 250 m³(n)/h, as approved by the CWaPE management committee on 24 April 2014 (erratum 16 May 2014), archived PDF SHA-256 6dceb5d8…; Poppler text extraction. These are distribution-system-operator connection conditions approved by the Walloon regulator, not legislation; they are subordinate to the Walloon gas technical regulation (R.T. Gaz, AGW of 12 July 2007), which prevails in case of conflict.","In-force status: the regulation says it may be adapted at any time with CWaPE approval and that a new version published on the ORES website replaces it. The archived CWaPE register of regulations and model contracts (cwape-regulations-and-contracts-register; agency page, not law, which refers to events of November 2026) lists for all GRDs the 'Règlement Synergrid raccordement < 250 m³ (n)/h (distribution)' with approved version 24 April 2014, and states that the Walloon Government decree of 12 July 2007 (R.T. Gaz) entered into force on its publication in the Moniteur belge on 21 August 2007; the archived Wallex text of the R.T. Gaz (walloon-gas-distribution-technical-regulation-2007) shows 'En vigueur du 21/08/2007 au ...', with no end date. Whether a newer ORES version has been published on the ORES website, and whether the Wallex text includes every later amendment of the R.T. Gaz, was not checked.","'URD' (utilisateur du réseau de distribution) is the network user whose internal installation is connected, normally the building owner or occupant; a construction company is the URD only for its own premises and otherwise acts for the URD or owner, so the duties fall on the client unless the contract transfers them.","The legal provisions, standards and prescriptions referred to are not identified in the text. One identified binding requirement is R.T. Gaz art. 60: all electrical installations connected to a connection work or located in the rooms or enclosures containing it must comply with the RGIE, and the performance of the conformity and periodic inspection obligations under the regulations in force, and the resulting costs, are borne by the URD. ORES sheets G-02 (ores-gas-meter-location-g02) and G-04 (ores-gas-meter-room-g04) are archived and set the operator's detailed meter-location and meter-room prescriptions (not law); they are covered by their own records, for example lk-91c54c9c-bb98-4c92-b931-3dcf15e68ee2, lk-3e463c4f-0b35-480e-982b-90b278e96a69 and lk-e1d19b0a-c3f0-4941-b6ff-72203ff2d402.","The next sentence of III.b (the URD ensures the meter is not subjected to shocks, vibrations, handling, extreme temperatures or excessive humidity) was read and is not claimed here.","LR5 improvement 2026-12-24: created as an atomic successor of lk-77eba064-8a55-49b9-bd5f-371e62b8cabf (split after two blind Opus initial reviews, claude-w25-rev-a and claude-w25-rev-b, package lp-96303a61ae5de47dbd2799a0, found the record compound).","LR5 improvement 2026-12-24: limitation 3 names R.T. Gaz art. 60 (RGIE conformity of electrical installations in the meter room, inspections at the URD's cost) as an identified binding requirement; in-force limitation updated (final reviews claude-w25-rev-a and claude-w25-rev-b, package lp-aecb2f40db32dc04ef1976df).","Research proposition only (PROPOSED, review null): not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-77eba064-8a55-49b9-bd5f-371e62b8cabf","evidenceIds":["e1","e2"],"note":"Atomic successor: III.b, meter room conditions."}]}
```

## lk-24d45954-c25a-43be-bd55-89469102e827

- inputSha256: `98a077b1fb3cd8e50e31efe409f62bfb34ba2272e5124a8bbdf3a97b3ebb89bb`
- dependencyDigests: `{}`
- passages: ores-gas-connection-regulation-2014/p-30601f05a5444b8100abacbe (context), ores-gas-connection-regulation-2014/p-3b4f7d75ce1f7df4ec20826b (cited), ores-gas-connection-regulation-2014/p-d8a7e5958731ad1f466a1df2 (context), ores-gas-connection-regulation-2014/p-8e71fdaee0dc722a1a8afc69 (context), ores-gas-connection-regulation-2014/p-afcd98fd8fa896f903c85aaa (cited), ores-gas-connection-regulation-2014/p-7e627905c13a74907da494c3 (cited), ores-gas-connection-regulation-2014/p-101938e5380559684cc1b6c2 (context), walloon-gas-distribution-technical-regulation-2007/p-52c2b1df27bd60b447f7e0c5 (context), walloon-gas-distribution-technical-regulation-2007/p-24e01ee4c578d8e5093daab7 (cited), walloon-gas-distribution-technical-regulation-2007/p-921ddff437c66a860408721f (cited), walloon-gas-distribution-technical-regulation-2007/p-b68ae136d49e81b7e0adc18e (context), walloon-gas-distribution-technical-regulation-2007/p-798cfc84194fa35e36c7186f (context), walloon-gas-distribution-technical-regulation-2007/p-26a90002650e434b19cfd856 (cited), walloon-gas-distribution-technical-regulation-2007/p-132dce364635ab5234b5d65d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-24d45954-c25a-43be-bd55-89469102e827","kind":"obligation","title":"ORES gas connection regulation (2014), section IV.k: if, for reasons attributable to the landowner or the URD, the part of the connection or installations on its land becomes inaccessible, the GRD may interrupt access after giving the owner or URD formal notice; the R.T. Gaz, which prevails, provides for interruption where the URD manifestly refuses to comply with art. 20, §§ 2 and 3 (art. 20, § 4), in accordance with art. 131, whose suspension cases ORES section II calls limitative, so whether mere inaccessibility suffices is not determined","jurisdiction":"BE-WAL","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-3b4f7d75ce1f7df4ec20826b","quote":"Si, pour des raisons imputables au propriétaire du fonds ou à l’URD, la partie du raccordement ou des\ninstallations sises sur son terrain devient inaccessible, le GRD peut, après mise en demeure du\npropriétaire ou de l’URD, interrompre l’accès."},{"id":"e2","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-afcd98fd8fa896f903c85aaa","quote":"En cas de contradiction entre le présent document et le R.T. Gaz,\nles dispositions de ce dernier primeront."},{"id":"e3","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-7e627905c13a74907da494c3","quote":"Sans que l’application des règles qui suivent ne porte préjudice au caractère limitatif des hypothèses\nd’interruption ou de suspensions de l’accès telles que prévues par le R.T. Gaz"},{"id":"e4","sourceId":"walloon-gas-distribution-technical-regulation-2007","passageId":"p-24e01ee4c578d8e5093daab7","quote":"§3. L'URD reconnaît au GRD le droit d'accéder à ses installations, même en cours d'utilisation, lorsque des raisons de sécurité, d'exploitation ou de gestion du réseau l'exigent."},{"id":"e5","sourceId":"walloon-gas-distribution-technical-regulation-2007","passageId":"p-921ddff437c66a860408721f","quote":"§4. En cas de refus manifeste de la part de l'URD de se conformer aux dispositions des §2 et §3, le GRD peut interrompre l'accès de l'URD à son réseau, conformément aux dispositions de l'article 131 du présent R.T.GAZ."},{"id":"e6","sourceId":"walloon-gas-distribution-technical-regulation-2007","passageId":"p-26a90002650e434b19cfd856","quote":"Sous réserve de l'application de dispositions légales ou réglementaires applicables notamment en matière d'obligations de service public, le GRD a le droit de suspendre en tout ou en partie l'accès à son réseau de distribution durant le temps strictement nécessaire à la régularisation des situations suivantes"}],"actor":{"text":"The GRD (which may interrupt access) and the landowner or URD (to whom the inaccessibility is attributable and who receives the formal notice).","evidenceIds":["e1"]},"action":{"text":"The GRD may interrupt access after formal notice to the owner or URD (ORES contract term), but only within the interruption and suspension cases of the R.T. Gaz, which prevails.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"The part of the connection or installations on the land has become inaccessible for reasons attributable to the landowner or the URD.","evidenceIds":["e1"]},{"text":"Binding limits (R.T. Gaz): under art. 20, § 3 the URD recognises the GRD's right to access its installations, even in use, when safety, operation or network management require it, and under art. 20, § 4 the GRD may interrupt the URD's access in case of a manifest refusal by the URD to comply with §§ 2 and 3, in accordance with art. 131. Art. 131, subject to legal or regulatory provisions such as public service obligations, lets the GRD suspend access wholly or partly only for the time strictly necessary to regularise the situations it lists (emergency; a URD's unpaid financial obligations towards the GRD after formal notice, without prejudice to public service obligations for residential final customers; a non-residential URD's supplier failing its financial obligations; no supplier or shipper designated for the access point; a serious risk, as judged by the GRD, to the proper operation of the network or the safety of persons or equipment; repeated and significant overruns of the contracted capacity or imbalances).","evidenceIds":["e4","e5","e6"]}],"timing":[{"text":"Only after formal notice (mise en demeure); no period is stated.","evidenceIds":["e1"]}],"limitations":["Source: ORES 'Règlement de raccordement au réseau de distribution gaz' for connection capacity below 250 m³(n)/h, as approved by the CWaPE management committee on 24 April 2014 (erratum 16 May 2014), archived PDF SHA-256 6dceb5d8…; Poppler text extraction. These are distribution-system-operator connection conditions approved by the Walloon regulator, not legislation; they are subordinate to the Walloon gas technical regulation (R.T. Gaz, AGW of 12 July 2007, archived as walloon-gas-distribution-technical-regulation-2007), which prevails in case of conflict (section II).","In-force status not verified: the regulation says it may be adapted at any time with CWaPE approval and that a new version published on the ORES website replaces it; whether ORES still applies this 2014 text on 9 December 2026, and whether the 2007 R.T. Gaz has since been replaced, was not checked.","'URD' (utilisateur du réseau de distribution) is the network user whose internal installation is connected, normally the building owner or occupant; a construction company is the URD only for its own premises and otherwise acts for the URD or owner, so the duties fall on the client unless the contract transfers them.","The text sets no period between the formal notice and the interruption; the general interruption rules of section V.b are in lk-23a0e312-7f05-44d7-9680-bf5af9db2fbf and were not re-read for this record.","LR5 improvement 2026-12-24: created as an atomic successor of lk-4110802e-d69f-46a6-8c7e-223eb57b7be2 (split after two blind Opus initial reviews, claude-w25-rev-a and claude-w25-rev-b, package lp-96303a61ae5de47dbd2799a0, found the record compound).","Not determined (UNKNOWN): whether an inaccessibility attributable to the owner or URD that is neither a manifest refusal under R.T. Gaz art. 20, § 4 nor one of the art. 131 situations allows the GRD to interrupt access under IV.k. Section II says, in its paragraph on termination of the contract, that the rules that follow do not prejudice the limitative character of the R.T. Gaz interruption and suspension cases. This is a GRD-side power; Flie must not block work or workers on it. The ≥250 m³(n)/h regulation's equivalent sentence is in lk-745c08a6-6658-4489-bc10-6a69d60a40ef.","LR5 improvement 2026-12-24 (claude-w25-imp, after the final reviews claude-w25-rev-a and claude-w25-rev-b, package lp-ebbddd16d7725dd4f61b5a2f): added the binding R.T. Gaz limits (art. 20, §§ 3-4 and art. 131) and the ORES subordination clauses; the IV.k interruption right is now stated as applying only within them, and its reach for mere inaccessibility is left unknown.","Research proposition only (PROPOSED, review null): not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-4110802e-d69f-46a6-8c7e-223eb57b7be2","evidenceIds":["e1"],"note":"Atomic successor: IV.k, interruption of access after formal notice where the connection becomes inaccessible."}]}
```

## lk-29f42de1-05ae-4e1f-86df-3cb7d61b2812

- inputSha256: `d8e596ebc0de3010e40ee81442d03a3c977471006386d17ad2ab57167bc26050`
- dependencyDigests: `{}`
- passages: ghent-works-execution-police-regulation/p-b0d7ccd56f66e0517b189624 (context), ghent-works-execution-police-regulation/p-dec8d94ab1a7880a1ef0ed76 (cited), ghent-works-execution-police-regulation/p-f51b6c262851184bc1201a51 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-29f42de1-05ae-4e1f-86df-3cb7d61b2812","kind":"prohibition","title":"Ghent police regulation on the execution of works, art. 11, § 2, first and second sentences: the public road may not be occupied earlier than one working day before the works begin; in duly justified circumstances the mayor may allow an exception","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-works-execution-police-regulation","passageId":"p-dec8d94ab1a7880a1ef0ed76","quote":"§2. De openbare weg mag niet vroeger worden ingenomen dan één werkdag voor\nde aanvang van de werken."},{"id":"e2","sourceId":"ghent-works-execution-police-regulation","passageId":"p-dec8d94ab1a7880a1ef0ed76","quote":"In behoorlijk verantwoorde omstandigheden kan de\nburgemeester hierop een uitzondering toestaan."}],"actor":{"text":"Whoever occupies the public road in Ghent for works (the sentence is impersonal); the mayor for the exception.","evidenceIds":["e1","e2"]},"action":{"text":"Does not occupy the public road earlier than one working day before the works begin.","evidenceIds":["e1"]},"exceptions":[{"text":"In duly justified circumstances the mayor may allow an exception to the one-working-day limit.","evidenceIds":["e2"]}],"timing":[{"text":"Start of the occupation: at the earliest one working day before the works begin.","evidenceIds":["e1"]}],"limitations":["Source: City of Ghent, 'Politiereglement betreffende de uitvoering van werken' (council 3 December 1991, amended 21 March 2005, 24 November 2014, 20 February 2017 and 27 June 2023, last published 29 June 2023), PDF archived with SHA-256 a2c35f94…85e, no version IDs and no per-article dates; later amendments not verified.","Art. 13: the regulation does not apply in the port area defined under the Flemish Port Decree of 2 March 1999, except in its residential streets.","LR5 improvement 2026-12-24: split from lk-d44ee91a-4d52-4852-b440-7f36c259b3b5, which a blind Opus final review (claude-w25-rev-b, package lp-aa0cf1501daa2e4e676f8913) found joined the start and end limits of art. 11, § 2 (ATOMICITY, MAJOR). This record states the first and second sentences of § 2 (start limit and the mayor's exception) only; the end of the occupation is stated in lk-1fa09e80-8fa8-4619-801d-4812c6606b43. Quotations re-checked against the archived text.","Research only, not legal advice. Flie builds no rule from it; dates and checklists the office types stay the company's own records and never block a plan.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-d44ee91a-4d52-4852-b440-7f36c259b3b5","evidenceIds":["e1"],"note":"Atomic successor: art. 11, § 2, first and second sentences (start limit and the mayor's exception)."}]}
```

## lk-3878be20-9e02-496e-98b7-f290f1eb4c52

- inputSha256: `017f438f535d2f4af688013676a66db3ec76a85e03fac40f2ca04823bd71b153`
- dependencyDigests: `{"lk-1e2de4d7-be16-4e36-955b-4cfac967c5d0": "ee94de64f748f9c9f566ea191e5d4bd3e44b6d8c4977011bf509f39685b4a308"}`
- passages: ores-gas-connection-regulation-2014/p-3b4f7d75ce1f7df4ec20826b (context), ores-gas-connection-regulation-2014/p-d8a7e5958731ad1f466a1df2 (cited), ores-gas-connection-regulation-2014/p-e0f4a23340793d413e2bf6c8 (context), ores-gas-connection-regulation-2014/p-8e71fdaee0dc722a1a8afc69 (context), ores-gas-connection-regulation-2014/p-afcd98fd8fa896f903c85aaa (cited), ores-gas-connection-regulation-2014/p-7e627905c13a74907da494c3 (context), walloon-gas-distribution-technical-regulation-2007/p-020ddd37f2ca2a286248df8f (context), walloon-gas-distribution-technical-regulation-2007/p-aef29745394a5365abdde89c (cited), walloon-gas-distribution-technical-regulation-2007/p-f983fcf71024e6b5c5808a67 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3878be20-9e02-496e-98b7-f290f1eb4c52","kind":"obligation","title":"ORES gas connection regulation (2014), section IV.k: for ORES connections below 250 m³(n)/h the regulation repeats, as a contract term binding the URD, the binding R.T. Gaz art. 105 rule (stated for every Walloon gas connection in lk-1e2de4d7) that any change in or to the room housing the connection that affects its accessibility or visibility may be carried out only in consultation with the GRD and that surveillance of the connection must always remain possible","jurisdiction":"BE-WAL","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-d8a7e5958731ad1f466a1df2","quote":"Toute modification dans ou au local dans lequel se trouve, même partiellement, le raccordement, qui\na un effet sur l’accessibilité ou la visibilité du raccordement, ne peut être exécutée qu’en concertation\navec le GRD.\nUne surveillance du raccordement doit toujours être possible."},{"id":"e2","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-afcd98fd8fa896f903c85aaa","quote":"l’URD est le seul tenu et bénéficiaire des obligations et droits le concernant issus du\nprésent Règlement"},{"id":"e3","sourceId":"walloon-gas-distribution-technical-regulation-2007","passageId":"p-aef29745394a5365abdde89c","quote":"Toute modification dans ou au local dans lequel se trouve, même partiellement, le raccordement, qui a un effet sur l'accessibilité ou la visibilité du raccordement, ne peut être exécutée qu'en concertation avec le GRD. Une surveillance du raccordement doit toujours être possible."},{"id":"e4","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-afcd98fd8fa896f903c85aaa","quote":"En cas de contradiction entre le présent document et le R.T. Gaz,\nles dispositions de ce dernier primeront."}],"actor":{"text":"Under the ORES contract term, the URD (network user), the only party bound by the regulation's obligations (section II); a contractor or the owner acting for it is bound only through its contract with the URD. The binding R.T. Gaz art. 105 does not name the actor (see lk-1e2de4d7).","evidenceIds":["e1","e2","e3"]},"action":{"text":"Carries out changes in or to the connection room that affect the accessibility or visibility of the connection only in consultation with the GRD, as R.T. Gaz art. 105 already requires for every Walloon gas connection; IV.k repeats the rule word for word as an operator condition.","evidenceIds":["e1","e3"]},"conditions":[{"text":"It must always remain possible to watch over (surveiller) the connection.","evidenceIds":["e1"]},{"text":"Binding basis: R.T. Gaz art. 105 states both sentences as regulation; in case of contradiction the R.T. Gaz prevails over the ORES text.","evidenceIds":["e3","e4"]}],"limitations":["Source: ORES 'Règlement de raccordement au réseau de distribution gaz' for connection capacity below 250 m³(n)/h, as approved by the CWaPE management committee on 24 April 2014 (erratum 16 May 2014), archived PDF SHA-256 6dceb5d8…; Poppler text extraction. These are distribution-system-operator connection conditions approved by the Walloon regulator, not legislation; they are subordinate to the Walloon gas technical regulation (R.T. Gaz, AGW of 12 July 2007), which prevails in case of conflict. The rule itself is binding law in R.T. Gaz art. 105 (archived as walloon-gas-distribution-technical-regulation-2007), which applies to every Walloon gas connection whatever its capacity; this record holds only the ORES repetition for connections below 250 m³(n)/h and its section II actor statement, and depends on lk-1e2de4d7-be16-4e36-955b-4cfac967c5d0 for the binding rule.","In-force status not verified: the regulation says it may be adapted at any time with CWaPE approval and that a new version published on the ORES website replaces it; whether ORES still applies this 2014 text on 9 December 2026, and whether the 2007 R.T. Gaz has since been replaced, was not checked.","'URD' (utilisateur du réseau de distribution) is the network user whose internal installation is connected, normally the building owner or occupant; a construction company is the URD only for its own premises and otherwise acts for the URD or owner, so the duties fall on the client unless the contract transfers them.","The text is impersonal ('ne peut être exécutée'); the actor is read from section II. Flie must not decide whether a change affects accessibility or visibility.","LR5 improvement 2026-12-24: created as an atomic successor of lk-4110802e-d69f-46a6-8c7e-223eb57b7be2 (split after two blind Opus initial reviews, claude-w25-rev-a and claude-w25-rev-b, package lp-96303a61ae5de47dbd2799a0, found the record compound).","LR5 improvement 2026-12-24 (claude-w25-imp, after the final reviews claude-w25-rev-a and claude-w25-rev-b, package lp-ebbddd16d7725dd4f61b5a2f): both final reviews found this record a duplicate of the ACTIVE record lk-1e2de4d7 (R.T. Gaz art. 105). That record is not assigned to this improvement and could not receive a MERGED_FROM back-edge, so this record was narrowed instead of merged: it now cites art. 105 as the binding basis, states IV.k as its operator-condition repetition for ORES connections below 250 m³(n)/h and depends on lk-1e2de4d7. A merge remains open for a session that holds both records.","Research proposition only (PROPOSED, review null): not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-4110802e-d69f-46a6-8c7e-223eb57b7be2","evidenceIds":["e1","e2"],"note":"Atomic successor: IV.k, changes to the connection room only in consultation with the GRD."},{"type":"DEPENDS_ON","target":"lk-1e2de4d7-be16-4e36-955b-4cfac967c5d0","evidenceIds":["e3","e4"],"note":"The binding rule repeated here is R.T. Gaz art. 105, stated in lk-1e2de4d7 for every Walloon gas connection; the ORES text is subordinate to the R.T. Gaz."}]}
```

## lk-3b413f99-cbdc-4219-ae2a-7f0e73cb391e

- inputSha256: `4e8f4e3541f405c180a5fe152f000fded08e404355dd480c74fa48f817564e1b`
- dependencyDigests: `{}`
- passages: walloon-gas-distribution-technical-regulation-2007/p-37703ac9ca0e77655c627255 (context), walloon-gas-distribution-technical-regulation-2007/p-8b9cb10c362bbe7458cebd37 (cited), walloon-gas-distribution-technical-regulation-2007/p-9974e3e7ecefdd9e15fe4f86 (context), ores-gas-connection-regulation-2014/p-388df628274d6eee5a393b92 (context), ores-gas-connection-regulation-2014/p-949e43d6201a99e054e98adb (cited), ores-gas-connection-regulation-2014/p-a32d53d3926363ec8b9cebb5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3b413f99-cbdc-4219-ae2a-7f0e73cb391e","kind":"financial","title":"Cost of operator manoeuvres on a Walloon gas connection (ORES connections below 250 m³(n)/h): under the binding R.T. Gaz (Government decree of 12 July 2007) art. 55, § 2, subject to public-service-obligation rules, the costs of interventions and manoeuvres carried out at the network user's (URD) request may be charged to it; the ORES gas connection regulation (2014), section IV.d (operator conditions approved by CWaPE, not law), charges to the URD the manoeuvres by the distribution system operator (GRD) at its request or after an incident originating in its installations, while normal operating interventions at the GRD's initiative are not invoiced directly to the URD but form part of the network-use tariff","jurisdiction":"BE-WAL","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"walloon-gas-distribution-technical-regulation-2007","passageId":"p-8b9cb10c362bbe7458cebd37","quote":"Sous réserve de dispositions légales ou réglementaires relatives aux obligations de service public, si les interventions et/ou les manoeuvres (notamment de mise en ou hors service) s'effectuent à la demande de l'URD, les frais de ces interventions et manoeuvres peuvent être portées à charge de l'URD."},{"id":"e2","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-949e43d6201a99e054e98adb","quote":"Par contre les manœuvres réalisées par le GRD à la demande de l’URD ou à la suite d’un incident\ndont l’origine se trouve dans les installations de celui-ci sont à charge de ce dernier."},{"id":"e3","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-949e43d6201a99e054e98adb","quote":"Le coût des interventions d’exploitation normales réalisées sur le réseau à l'initiative du GRD n'est\npas facturé directement à l’URD mais fait partie du tarif d’utilisation du réseau."}],"actor":{"text":"The URD, as cost bearer, and the GRD, which may charge the costs.","evidenceIds":["e1","e2"]},"action":{"text":"The costs of interventions and manoeuvres (in particular putting into or out of service) carried out at the URD's request may be charged to the URD (R.T. Gaz art. 55, § 2).","evidenceIds":["e1"]},"conditions":[{"text":"Subject to legal or regulatory provisions on public service obligations (R.T. Gaz art. 55, § 2).","evidenceIds":["e1"]}],"quantities":[{"text":"ORES IV.d (operator condition): normal operating interventions on the network at the GRD's initiative are not invoiced directly to the URD but form part of the network-use tariff; manoeuvres by the GRD at the URD's request or after an incident originating in the URD's installations are charged to the URD.","evidenceIds":["e3","e2"]}],"limitations":["Source: ORES 'Règlement de raccordement au réseau de distribution gaz' for connection capacity below 250 m³(n)/h, as approved by the CWaPE management committee on 24 April 2014 (erratum 16 May 2014), archived PDF SHA-256 6dceb5d8…; Poppler text extraction. These are distribution-system-operator connection conditions approved by the Walloon regulator, not legislation; they are subordinate to the Walloon gas technical regulation (R.T. Gaz, AGW of 12 July 2007), which prevails in case of conflict.","In-force status not verified: the regulation says it may be adapted at any time with CWaPE approval and that a new version published on the ORES website replaces it; whether ORES still applies this 2014 text on 9 December 2026, and whether the 2007 R.T. Gaz has since been replaced, was not checked.","Binding text: the Walloon Government decree of 12 July 2007 on the technical regulation for gas distribution networks (R.T. Gaz), archived as walloon-gas-distribution-technical-regulation-2007 (Wallex web text, French); whether it includes every later amendment was not verified. The ORES regulation is subordinate to it; where the two differ, the R.T. Gaz text leads and the ORES wording is stated only as an operator condition.","'URD' (utilisateur du réseau de distribution) is the network user whose internal installation is connected, normally the building owner or occupant; a construction company is the URD only for its own premises and otherwise acts for the URD or owner, so the duties fall on the client unless the contract transfers them.","The ORES text says manoeuvres at the URD's request 'sont à charge' of the URD, whereas R.T. Gaz art. 55, § 2 says such costs 'peuvent être portées à charge de l'URD' (may be charged) and covers only interventions at the URD's request; the charging after an incident originating in the URD's installations comes from the operator text alone. No amount or tariff is stated in the quoted texts.","Related records: R.T. Gaz art. 55, § 2 with the connection regulation for 250 m³(n)/h or more is in lk-4e8201fb-5dcd-42b9-b2cd-bb3a4f49e8d0; this record adds the ORES conditions for connections below 250 m³(n)/h. The GRD-only manoeuvres rule (R.T. Gaz art. 55, §§ 1 and 3; ORES IV.d) for these connections is in lk-5161040a-ac13-4d4e-b555-9e05d5563eb5.","LR5 improvement 2026-12-24: split from lk-79756110-dc6d-4aab-846e-63a91da8e25e, which two blind Opus final reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-4460830e643c63252a6a0674) found joined this cost-allocation rule (R.T. Gaz art. 55, § 2; ORES IV.d cost sentences) with the GRD-only interventions and manoeuvres rule; this record states the cost rule only. Other successor: lk-5161040a-ac13-4d4e-b555-9e05d5563eb5. Quotations re-checked against the archived texts.","Research proposition only (PROPOSED, review null): not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-79756110-dc6d-4aab-846e-63a91da8e25e","evidenceIds":["e1","e2"],"note":"Atomic successor: cost of manoeuvres at the URD's request (R.T. Gaz art. 55, § 2; ORES IV.d)."}]}
```

## lk-3e4e9036-e2c9-4c4c-b0e7-c09a2a156fc3

- inputSha256: `605a2e6303aeff9889ea033a481011996a2c54680618b39732e672d27ce13eee`
- dependencyDigests: `{}`
- passages: ores-gas-connection-regulation-2014/p-48d5d9316f031b5fc9717540 (context), ores-gas-connection-regulation-2014/p-30601f05a5444b8100abacbe (cited), ores-gas-connection-regulation-2014/p-3b4f7d75ce1f7df4ec20826b (cited), ores-gas-connection-regulation-2014/p-d8a7e5958731ad1f466a1df2 (context), ores-gas-connection-regulation-2014/p-8e71fdaee0dc722a1a8afc69 (context), ores-gas-connection-regulation-2014/p-afcd98fd8fa896f903c85aaa (cited), ores-gas-connection-regulation-2014/p-7e627905c13a74907da494c3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3e4e9036-e2c9-4c4c-b0e7-c09a2a156fc3","kind":"obligation","title":"ORES gas connection regulation (2014), section IV.k: to give the GRD the facilities it needs to intervene efficiently, the URD must consult the GRD and follow its advice on works or constructions to be carried out in the immediate vicinity of the pipes, to find a solution acceptable to both parties for the safety and proper operation of the connection, and bears the costs of the resulting connection changes","jurisdiction":"BE-WAL","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-30601f05a5444b8100abacbe","quote":"l’URD est tenu de consulter le GRD et de suivre son avis au sujet de travaux\nou de construction(s) qui devraient être effectués à proximité immédiate des canalisations afin de\ntrouver une solution acceptable pour les deux Parties en ce qui concerne la sécurité et le bon"},{"id":"e2","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-3b4f7d75ce1f7df4ec20826b","quote":"fonctionnement du raccordement. L’URD s’engage à supporter les coûts afférant à ces modifications\ndu raccordement."},{"id":"e3","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-afcd98fd8fa896f903c85aaa","quote":"l’URD est le seul tenu et bénéficiaire des obligations et droits le concernant issus du\nprésent Règlement"}],"actor":{"text":"The URD (network user), the only party bound by the regulation's obligations (section II); a contractor or the owner acting for it is bound only through its contract with the URD.","evidenceIds":["e1","e3"]},"action":{"text":"Consults the GRD and follows its advice on works or constructions in the immediate vicinity of the pipes, and bears the costs of the resulting connection changes.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Works or constructions to be carried out in the immediate vicinity of the pipes.","evidenceIds":["e1"]}],"quantities":[{"text":"The URD bears the costs of the connection changes.","evidenceIds":["e2"]}],"limitations":["Source: ORES 'Règlement de raccordement au réseau de distribution gaz' for connection capacity below 250 m³(n)/h, as approved by the CWaPE management committee on 24 April 2014 (erratum 16 May 2014), archived PDF SHA-256 6dceb5d8…; Poppler text extraction. These are distribution-system-operator connection conditions approved by the Walloon regulator, not legislation; they are subordinate to the Walloon gas technical regulation (R.T. Gaz, AGW of 12 July 2007), which prevails in case of conflict.","In-force status not verified: the regulation says it may be adapted at any time with CWaPE approval and that a new version published on the ORES website replaces it; whether ORES still applies this 2014 text on 9 December 2026, and whether the 2007 R.T. Gaz has since been replaced, was not checked.","'URD' (utilisateur du réseau de distribution) is the network user whose internal installation is connected, normally the building owner or occupant; a construction company is the URD only for its own premises and otherwise acts for the URD or owner, so the duties fall on the client unless the contract transfers them.","'Immediate vicinity' is not defined. A related but narrower binding duty is R.T. Gaz art. 57, § 1 (where parts of the distribution network risk being damaged or affected by works near the connection by the URD or the building owner, they must consult the GRD beforehand; it does not require following the GRD's advice and sets no cost rule), stated with ORES IV.e and IV.f in lk-ca24060f-521f-4f10-bdb7-4c192fedf94d and alone in lk-49b550b4-7673-45bd-8e8a-8514c5bdffe8 (lk-e8a45c5b-e92e-4329-9570-c2836e548b95, cited earlier, is now SPLIT).","LR5 improvement 2026-12-24: created as an atomic successor of lk-4110802e-d69f-46a6-8c7e-223eb57b7be2 (split after two blind Opus initial reviews, claude-w25-rev-a and claude-w25-rev-b, package lp-96303a61ae5de47dbd2799a0, found the record compound).","LR5 improvement 2026-12-24 (claude-w25-imp, after the final reviews claude-w25-rev-a and claude-w25-rev-b, package lp-ebbddd16d7725dd4f61b5a2f): replaced the cross-reference to the SPLIT record lk-e8a45c5b with its active successor lk-ca24060f and the related R.T. Gaz art. 57, § 1 record lk-49b550b4.","Research proposition only (PROPOSED, review null): not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-4110802e-d69f-46a6-8c7e-223eb57b7be2","evidenceIds":["e1","e2","e3"],"note":"Atomic successor: IV.k, consultation on works near the pipes and cost of the resulting connection changes."}]}
```

## lk-3ec11a24-52f4-4991-bf76-26f996ea6201

- inputSha256: `2de5cac66415b78923ae5365752ce5900a9510f1bcf081083f1a1413cd3eac11`
- dependencyDigests: `{}`
- passages: ores-gas-connection-regulation-2014/p-101938e5380559684cc1b6c2 (context), ores-gas-connection-regulation-2014/p-c5d4c5c2af0631f5aeed6dbb (cited), ores-gas-connection-regulation-2014/p-d0d127b90871b35f057e8c1f (cited), ores-gas-connection-regulation-2014/p-5fda2126b1a9fa6c68cbafa4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3ec11a24-52f4-4991-bf76-26f996ea6201","kind":"obligation","title":"ORES gas connection regulation (2014), section III.a: for the route of the connection installations on its land, the URD or the holder of the real rights in the land must grant the GRD, on terms agreed between them, the easements or easement rights required to lay and usefully maintain those installations","jurisdiction":"BE-WAL","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-c5d4c5c2af0631f5aeed6dbb","quote":"En ce qui concerne le tracé des installations de raccordement sis sur son terrain, l’URD ou le détenteur"},{"id":"e2","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-d0d127b90871b35f057e8c1f","quote":"des droits réels concernés sur le fonds est tenu de concéder au GRD, selon des modalités convenues\nentre eux, les servitudes et/ou les droits de servitudes requis en vue d’assurer la pose et le maintien\nutile des installations concernées."}],"actor":{"text":"The URD or the holder of the real rights in the land concerned.","evidenceIds":["e1","e2"]},"action":{"text":"Grants the GRD the easements or easement rights needed to lay and maintain the connection installations on its land, on terms agreed between them.","evidenceIds":["e2"]},"limitations":["Source: ORES 'Règlement de raccordement au réseau de distribution gaz' for connection capacity below 250 m³(n)/h, as approved by the CWaPE management committee on 24 April 2014 (erratum 16 May 2014), archived PDF SHA-256 6dceb5d8…; Poppler text extraction. These are distribution-system-operator connection conditions approved by the Walloon regulator, not legislation; they are subordinate to the Walloon gas technical regulation (R.T. Gaz, AGW of 12 July 2007), which prevails in case of conflict.","In-force status: the regulation says it may be adapted at any time with CWaPE approval and that a new version published on the ORES website replaces it. The archived CWaPE register of regulations and model contracts (cwape-regulations-and-contracts-register; agency page, not law, which refers to events of November 2026) lists for all GRDs the 'Règlement Synergrid raccordement < 250 m³ (n)/h (distribution)' with approved version 24 April 2014, and states that the Walloon Government decree of 12 July 2007 (R.T. Gaz) entered into force on its publication in the Moniteur belge on 21 August 2007; the archived Wallex text of the R.T. Gaz (walloon-gas-distribution-technical-regulation-2007) shows 'En vigueur du 21/08/2007 au ...', with no end date. Whether a newer ORES version has been published on the ORES website, and whether the Wallex text includes every later amendment of the R.T. Gaz, was not checked.","'URD' (utilisateur du réseau de distribution) is the network user whose internal installation is connected, normally the building owner or occupant; a construction company is the URD only for its own premises and otherwise acts for the URD or owner, so the duties fall on the client unless the contract transfers them.","LR5 improvement 2026-12-24: created as an atomic successor of lk-94da6fb3-4d31-4292-a574-7fb0309b9213 (split after two blind Opus initial reviews, claude-w25-rev-a and claude-w25-rev-b, package lp-96303a61ae5de47dbd2799a0, found the record compound).","LR5 improvement 2026-12-24: the in-force limitation now cites the archived CWaPE register and the Wallex text of the R.T. Gaz instead of saying the status was not checked (final reviews claude-w25-rev-a and claude-w25-rev-b, package lp-aecb2f40db32dc04ef1976df).","Research proposition only (PROPOSED, review null): not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-94da6fb3-4d31-4292-a574-7fb0309b9213","evidenceIds":["e1","e2"],"note":"Atomic successor: III.a, easements for the connection on private land."}]}
```

## lk-cd77f9d6-e34c-4804-a65d-743b6b35bbb3

- inputSha256: `ce52ee9e28a0d5abeed65194a6a9b66620d5dcdd2baa37dad05659e47d853224`
- dependencyDigests: `{}`
- passages: ghent-public-space-occupation-general-conditions/p-62075e0ea8740e95b256eb31 (context), ghent-public-space-occupation-general-conditions/p-b34a6dc234f24bef79bc07a6 (cited), ghent-public-space-occupation-general-conditions/p-583a56d8a7a7682025d92ebc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cd77f9d6-e34c-4804-a65d-743b6b35bbb3","kind":"financial","title":"Ghent general conditions for public-space occupations (not law), 2.4, first indent: if the city intervenes ex officio because the permit holder defaults, all costs that follow from it are borne by the holder","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-public-space-occupation-general-conditions","passageId":"p-b34a6dc234f24bef79bc07a6","quote":"Indien het\ngemeentebestuur ambtshalve tussenkomt omdat de houder van de toelating in gebreke blijft,\nzijn alle daaruit voortvloeiende kosten ten laste van deze laatste;"}],"actor":{"text":"The holder of a Ghent public-space occupation permit ('de houder van de toelating', 'deze laatste').","evidenceIds":["e1"]},"action":{"text":"Bears all costs that follow from an ex officio intervention of the city administration made because the holder defaults.","evidenceIds":["e1"]},"conditions":[{"text":"The city administration ('gemeentebestuur') intervenes ex officio because the holder of the permit defaults ('in gebreke blijft').","evidenceIds":["e1"]}],"limitations":["Source: City of Ghent, 'Algemene voorwaarden Innames Publieke Ruimte' of the Dienst Wegen, Bruggen en Waterlopen, Afdeling Innames Publieke Ruimte, PDF archived with SHA-256 50fa39d0…6ec36006, registered as INSTRUCTION: the city's general conditions attached to occupation permits, not a regulation; they bind a permit holder through the permit, and a specific permit may deviate. The copy carries no date or version.","LR5 improvement 2026-12-24: split from lk-601ce02f-7a5f-4d15-965c-a604b69afb69, which a blind Opus final review (claude-w25-rev-b, package lp-aa0cf1501daa2e4e676f8913) found joined the mayor's power to impose signalling corrections with this cost liability (ATOMICITY, MAJOR). This record states the third sentence of 2.4, first indent, only; the mayor's power to impose signalling corrections is stated in lk-1bbd114d-34d7-42f2-b5da-c5186abf2a1e. Quotation re-checked against the archived text.","The sentence stands in 2.4 ('Wijzigende omstandigheden van de werken') after the signalling sentence and itself names no subject matter for the intervention; whether it reaches defaults outside 2.4 is not stated. 2.7 separately provides removal or placement of signalling ex officio 'op kosten en risico van de overtreder'. The text sets no amount and no procedure for recovering the costs.","Research only, not legal advice. Flie never says whether a job needs a permit and never blocks a plan; dates the office types stay the company's own records.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-601ce02f-7a5f-4d15-965c-a604b69afb69","evidenceIds":["e1"],"note":"Atomic successor: 2.4, first indent, third sentence (costs of an ex officio intervention borne by the holder)."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### ores-gas-connection-regulation-2014 p-d0d127b90871b35f057e8c1f (cited by lk-0ca82e02-574d-427f-a45f-a8f6fcb2e1bb, lk-239e9eba-5734-4b50-8b69-d1774fe71e7f, lk-3ec11a24-52f4-4991-bf76-26f996ea6201)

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

### ores-gas-connection-regulation-2014 p-5fda2126b1a9fa6c68cbafa4 (cited by lk-0ca82e02-574d-427f-a45f-a8f6fcb2e1bb, lk-239e9eba-5734-4b50-8b69-d1774fe71e7f, lk-3ec11a24-52f4-4991-bf76-26f996ea6201)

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

### ores-gas-connection-regulation-2014 p-172fe6b82095732212ead192 (cited by lk-0ca82e02-574d-427f-a45f-a8f6fcb2e1bb, lk-239e9eba-5734-4b50-8b69-d1774fe71e7f)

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

### walloon-gas-distribution-technical-regulation-2007 p-b44412462777644604ebd23b (context by lk-0ca82e02-574d-427f-a45f-a8f6fcb2e1bb)

```text
Art. 61.
```

### walloon-gas-distribution-technical-regulation-2007 p-2491b7580082840cc68759d6 (cited by lk-0ca82e02-574d-427f-a45f-a8f6fcb2e1bb)

```text
§1er. Afin d'installer le dispositif de comptage et, éventuellement, d'autres appareils reliés à l'ouvrage de raccordement, l'URD met à disposition du GRD une partie de mur ou un espace (éventuellement un terrain) de dimensions appropriées. L'étendue et l'emplacement de cet espace sont déterminés en concertation, en tenant compte de l'intérêt de l'URD d'obtenir le bénéfice d'un raccordement standard gratuit.
```

### walloon-gas-distribution-technical-regulation-2007 p-423f15af7c1bf536cb4432be (context by lk-0ca82e02-574d-427f-a45f-a8f6fcb2e1bb)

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

### ghent-works-execution-police-regulation p-b0d7ccd56f66e0517b189624 (context by lk-1fa09e80-8fa8-4619-801d-4812c6606b43, lk-29f42de1-05ae-4e1f-86df-3cb7d61b2812)

```text
§1.De privatieve ingebruikneming van de openbare weg voor het uitvoeren
van werken mag op geen enkele manier dienen als parkeerruimte voor
personenvoertuigen.
```

### ghent-works-execution-police-regulation p-dec8d94ab1a7880a1ef0ed76 (cited by lk-1fa09e80-8fa8-4619-801d-4812c6606b43, lk-29f42de1-05ae-4e1f-86df-3cb7d61b2812)

```text
§2. De openbare weg mag niet vroeger worden ingenomen dan één werkdag voor
de aanvang van de werken. In behoorlijk verantwoorde omstandigheden kan de
burgemeester hierop een uitzondering toestaan.
Na de uitvoering van de werken en uiterlijk op de vervaldag van de vergunning
dient de inname onmiddellijk op te houden.
```

### ghent-works-execution-police-regulation p-f51b6c262851184bc1201a51 (context by lk-1fa09e80-8fa8-4619-801d-4812c6606b43, lk-29f42de1-05ae-4e1f-86df-3cb7d61b2812)

```text
§3.Indien door de ingebruikneming van het trottoir geen 1m20 vrije doorgang meer
aanwezig is voor de voetgangers, dient een obstakelvrij noodtrottoir te worden
aangelegd tot 1m20 vrije breedte, dat eveneens toegankelijk is voor
rolstoelgebruikers. In uitzonderlijke gevallen kan de burgemeester afwijkingen
toestaan.
```

### ores-gas-connection-regulation-2014 p-8e71fdaee0dc722a1a8afc69 (context by lk-239e9eba-5734-4b50-8b69-d1774fe71e7f, lk-24d45954-c25a-43be-bd55-89469102e827, lk-3878be20-9e02-496e-98b7-f290f1eb4c52, lk-3e4e9036-e2c9-4c4c-b0e7-c09a2a156fc3)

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

### ores-gas-connection-regulation-2014 p-afcd98fd8fa896f903c85aaa (cited by lk-239e9eba-5734-4b50-8b69-d1774fe71e7f, lk-24d45954-c25a-43be-bd55-89469102e827, lk-3878be20-9e02-496e-98b7-f290f1eb4c52, lk-3e4e9036-e2c9-4c4c-b0e7-c09a2a156fc3)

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

### ores-gas-connection-regulation-2014 p-7e627905c13a74907da494c3 (cited by lk-239e9eba-5734-4b50-8b69-d1774fe71e7f, lk-24d45954-c25a-43be-bd55-89469102e827, lk-3878be20-9e02-496e-98b7-f290f1eb4c52, lk-3e4e9036-e2c9-4c4c-b0e7-c09a2a156fc3)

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

### ores-gas-connection-regulation-2014 p-30601f05a5444b8100abacbe (cited by lk-24d45954-c25a-43be-bd55-89469102e827, lk-3e4e9036-e2c9-4c4c-b0e7-c09a2a156fc3)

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

### ores-gas-connection-regulation-2014 p-3b4f7d75ce1f7df4ec20826b (cited by lk-24d45954-c25a-43be-bd55-89469102e827, lk-3878be20-9e02-496e-98b7-f290f1eb4c52, lk-3e4e9036-e2c9-4c4c-b0e7-c09a2a156fc3)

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

### ores-gas-connection-regulation-2014 p-101938e5380559684cc1b6c2 (context by lk-24d45954-c25a-43be-bd55-89469102e827, lk-3ec11a24-52f4-4991-bf76-26f996ea6201)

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

### walloon-gas-distribution-technical-regulation-2007 p-52c2b1df27bd60b447f7e0c5 (context by lk-24d45954-c25a-43be-bd55-89469102e827)

```text
§2. Lorsque la sécurité et la fiabilité du réseau nécessitent une intervention rapide, le GRD est en droit de mettre en demeure l'URD d'accepter les travaux de remédiation nécessaires ainsi que les délais d'exécution. Cette mise en demeure se fait par voie de courrier recommandé.
```

### walloon-gas-distribution-technical-regulation-2007 p-24e01ee4c578d8e5093daab7 (cited by lk-24d45954-c25a-43be-bd55-89469102e827)

```text
§3. L'URD reconnaît au GRD le droit d'accéder à ses installations, même en cours d'utilisation, lorsque des raisons de sécurité, d'exploitation ou de gestion du réseau l'exigent.
```

### walloon-gas-distribution-technical-regulation-2007 p-921ddff437c66a860408721f (cited by lk-24d45954-c25a-43be-bd55-89469102e827)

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

### walloon-gas-distribution-technical-regulation-2007 p-37703ac9ca0e77655c627255 (context by lk-3b413f99-cbdc-4219-ae2a-7f0e73cb391e)

```text
§1er. Seul le GRD est autorisé à effectuer des interventions et/ou manoeuvres sur l'ouvrage de raccordement.
```

### walloon-gas-distribution-technical-regulation-2007 p-8b9cb10c362bbe7458cebd37 (cited by lk-3b413f99-cbdc-4219-ae2a-7f0e73cb391e)

```text
§2. Sous réserve de dispositions légales ou réglementaires relatives aux obligations de service public, si les interventions et/ou les manoeuvres (notamment de mise en ou hors service) s'effectuent à la demande de l'URD, les frais de ces interventions et manoeuvres peuvent être portées à charge de l'URD.
```

### walloon-gas-distribution-technical-regulation-2007 p-9974e3e7ecefdd9e15fe4f86 (context by lk-3b413f99-cbdc-4219-ae2a-7f0e73cb391e)

```text
§3. Par dérogation au §1er, l'URD ou la personne déléguée à cette fin par lui, peut toutefois, en respectant toutes les mesures de précaution requises relatives à la sécurité, actionner le robinet situé directement en amont de son point d'accès, à l'exception cependant du cas où des scellés ont été posés ou d'une autre contre-indication émanant du GRD. Le contrat de raccordement établi sur base du présent R.T.GAZ peut comporter des dispositions particulières dérogeant au présent article.
```

### ores-gas-connection-regulation-2014 p-388df628274d6eee5a393b92 (context by lk-3b413f99-cbdc-4219-ae2a-7f0e73cb391e)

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

### ores-gas-connection-regulation-2014 p-949e43d6201a99e054e98adb (cited by lk-3b413f99-cbdc-4219-ae2a-7f0e73cb391e)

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

### ores-gas-connection-regulation-2014 p-a32d53d3926363ec8b9cebb5 (context by lk-3b413f99-cbdc-4219-ae2a-7f0e73cb391e)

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

### ores-gas-connection-regulation-2014 p-48d5d9316f031b5fc9717540 (context by lk-3e4e9036-e2c9-4c4c-b0e7-c09a2a156fc3)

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

### ores-gas-connection-regulation-2014 p-c5d4c5c2af0631f5aeed6dbb (cited by lk-3ec11a24-52f4-4991-bf76-26f996ea6201)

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

### ghent-public-space-occupation-general-conditions p-62075e0ea8740e95b256eb31 (context by lk-cd77f9d6-e34c-4804-a65d-743b6b35bbb3)

```text
verkeer worden hersteld;
> de houder van dit besluit zorgt voor een duidelijke, volledige en ondubbelzinnige aanduiding van
alle vereiste wegomleggingen;
Algemene voorwaarden
Afdeling Innames Publieke Ruimte Stad Gent 3
> de arbeiders die werken uitvoeren op de openbare weg waar nog gemotoriseerd verkeer is
toegestaan, moeten signaalkleding dragen;
> de houder van dit besluit evalueert de signalisatie voortdurend, zowel op vlak van
verkeersveiligheid als die van mobiliteit. Hij zal noodzakelijke aanpassingen, opgelegd door het
bevoegde stadspersoneel, zoals herstellingen en bijsturingen onmiddellijk realiseren;
> de hulpdiensten dienen steeds over een obstakelvrije doorgang van 4m te beschikken,
behoudens een afwijking hierop expliciet in de vergunning is opgenomen.
2.3. Infrastructuur en schade
> de aanvrager is steeds verantwoordelijk voor elke beschadiging te wijten aan de inname en
draagt de kosten voor de nodige herstellingen. Gebeurlijke schade wordt voor herstel gemeld
aan de Dienst Wegen, Bruggen en Waterlopen (wegen@stad.gent );
> grondverankeringen in de openbare weg, bevuiling van of schade aan de straatbevloering zijn
niet toegelaten;
> fietsstallingen, verankerd wegmeubilair en verkeersborden mogen niet op eigen initiatief
worden verplaatst of weggenomen. Deze worden door de betrokken stadsdiensten weggehaald,
```

### ghent-public-space-occupation-general-conditions p-b34a6dc234f24bef79bc07a6 (cited by lk-cd77f9d6-e34c-4804-a65d-743b6b35bbb3)

```text
indien goedgekeurd in bijhorende vergunning.
2.4. Wijzigende omstandigheden van de werken
> ingevolge de evolutie van de werken in tijd en ruimte kunnen onvoorziene aanpassingen
noodzakelijk zijn. Ingeval de houder van de toelating in gebreke blijft kunnen de burgemeester of
zijn gemachtigde de vereiste verbeteringen aan de signalisatie opleggen. Indien het
gemeentebestuur ambtshalve tussenkomt omdat de houder van de toelating in gebreke blijft,
zijn alle daaruit voortvloeiende kosten ten laste van deze laatste;
> bijzondere voorvallen of wijzigingen zullen onmiddellijk ter kennis worden gebracht aan Dienst
Wegen, Bruggen en Waterlopen, afdeling Innames Publieke Ruimte.
2.5. Timing van uitvoering
> er geldt een algemeen verbod om te leveren of nachtrumoer te veroorzaken tussen 22u en 6u,
(artikel 6 van de Politieverordening betreffende de uitvoering van werken, alsook artikel 7 van
de politieverordening op de openbare rust en de veiligheid). Elke afwijking hiervan dient
expliciet opgenomen in de afgeleverde vergunning;
> de aanvang der werken, incl. het plaatsen van de signalisatie, vindt plaats buiten de spitsuren,
tussen 9u en 16u. Elke afwijking hiervan dient expliciet opgenomen in de afgeleverde
vergunning.
Algemene voorwaarden
Afdeling Innames Publieke Ruimte Stad Gent 4
2.6. Informatieverplichting
```

### ghent-public-space-occupation-general-conditions p-583a56d8a7a7682025d92ebc (context by lk-cd77f9d6-e34c-4804-a65d-743b6b35bbb3)

```text
> de houder van de toelating verwittigt de buurtbewoners en de handelaars dewelke hinder
kunnen ondervinden tijdig schriftelijk van de aard en duur der werken. Hij doet dit minstens 5
dagen voor de aanvang der werken;
> indien de rijbaan volledig wordt afgesloten zodat er geen doorgang meer mogelijk is, dient de
houder van de toelating de bewoners van de betrokken straten 10 dagen vooraf, per nota, in
kennis te stellen van deze tijdelijke verkeersmaatregel.
2.7. Verkeerd geplaatste of foutieve signalisatie
> verkeerssignalisatie geplaatst zonder vergunning kan ambtshalve verwijderd worden op kosten
en risico van de overtreder;
> verkeerd geplaatste signalisatie of foutieve verkeerssignalisatie dient binnen 24 uur na de
vaststelling ervan conform de vergunning te worden geplaatst. Indien bij een tweede controle
(na 24uur) blijkt dat de verkeerssignalisatie ter plaatse nog niet conform de vergunning is zal
ambtshalve de nodige signalisatie worden aangebracht op kosten en risico van de overtreder.
2.8. Verlenging
> minstens 7 dagen vóór de einddatum dient de vergunninghouder een nieuwe aanvraag tot
verlenging in te dienen.
3. Beroepsprocedure
Ter voldoening aan artikel 19, tweede lid van de gecoördineerde wetten op de Raad van
State wordt hierbij gewezen op de mogelijkheid een vordering tot nietigverklaring en/of tot
schorsing in te stellen, tegen de beslissing die u heden wordt betekend.
```

