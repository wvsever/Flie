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
  "seconds": 14.4,
  "detail": "run by the remote factory executor at 7c7a8abfd5e544383a810a129eddbada3b422a9d"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.3,
  "detail": "run by the remote factory executor at 7c7a8abfd5e544383a810a129eddbada3b422a9d"
 }
]
```

## lk-0ca82e02-574d-427f-a45f-a8f6fcb2e1bb

- inputSha256: `6df48225b76b3dfcc674c1fd884a45d5fbabfac87195454e462baa0cef22d823`
- dependencyDigests: `{}`
- passages: ores-gas-connection-regulation-2014/p-d0d127b90871b35f057e8c1f (context), ores-gas-connection-regulation-2014/p-5fda2126b1a9fa6c68cbafa4 (cited), ores-gas-connection-regulation-2014/p-172fe6b82095732212ead192 (cited), ores-gas-connection-regulation-2014/p-24afe0deb2d10f2ffdd56ce2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0ca82e02-574d-427f-a45f-a8f6fcb2e1bb","kind":"obligation","title":"ORES gas connection regulation (2014), section III.b: if the building served is not in the immediate vicinity of the public-domain boundary, the GRD may, in compliance with arts. 61 § 1 and 95 § 4 of the R.T. Gaz, have the meter placed at that boundary in an outside cabinet, erected under terms agreed by contract between the GRD and the URD, by the GRD at its applicable tariffs at the expense of the URD or the building owner, who maintains it","jurisdiction":"BE-WAL","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-5fda2126b1a9fa6c68cbafa4","quote":"Si l’immeuble desservi par le branchement ne se situe pas à proximité immédiate de la limite avec le"},{"id":"e2","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-172fe6b82095732212ead192","quote":"domaine public, le GRD peut, dans le respect des articles 61, §1 et 95, §4 du R.T. Gaz, faire placer\nle dispositif de comptage à la limite du domaine public, dans un abri extérieur à ériger selon des\nmodalités convenues contractuellement entre le GRD et l’URD, par les soins et selon les tarifs\napplicables du GRD à charge de l’URD ou du propriétaire de l'immeuble qui en assurera l'entretien."}],"actor":{"text":"The GRD (which may require the outside cabinet) and the URD or building owner (who pays for and maintains it).","evidenceIds":["e1","e2"]},"action":{"text":"The URD or owner bears the cost of the outside cabinet erected by the GRD at its tariffs and maintains it.","evidenceIds":["e2"]},"conditions":[{"text":"The building served is not in the immediate vicinity of the public-domain boundary.","evidenceIds":["e1"]},{"text":"In compliance with arts. 61 § 1 and 95 § 4 of the R.T. Gaz, under terms agreed by contract between the GRD and the URD.","evidenceIds":["e2"]}],"limitations":["Source: ORES 'Règlement de raccordement au réseau de distribution gaz' for connection capacity below 250 m³(n)/h, as approved by the CWaPE management committee on 24 April 2014 (erratum 16 May 2014), archived PDF SHA-256 6dceb5d8…; Poppler text extraction. These are distribution-system-operator connection conditions approved by the Walloon regulator, not legislation; they are subordinate to the Walloon gas technical regulation (R.T. Gaz, AGW of 12 July 2007), which prevails in case of conflict.","In-force status not verified: the regulation says it may be adapted at any time with CWaPE approval and that a new version published on the ORES website replaces it; whether ORES still applies this 2014 text on 9 December 2026, and whether the 2007 R.T. Gaz has since been replaced, was not checked.","'URD' (utilisateur du réseau de distribution) is the network user whose internal installation is connected, normally the building owner or occupant; a construction company is the URD only for its own premises and otherwise acts for the URD or owner, so the duties fall on the client unless the contract transfers them.","Arts. 61 § 1 and 95 § 4 of the R.T. Gaz, which condition the outside cabinet, are not archived. 'Immediate vicinity' is not defined here; the records lk-91c54c9c-bb98-4c92-b931-3dcf15e68ee2 and lk-e1d19b0a-c3f0-4941-b6ff-72203ff2d402 on ORES sheets G-02 and G-04 (operator prescriptions, not law) state a 25 m distance; the sheets were not re-read for this record.","LR5 improvement 2026-12-24: created as an atomic successor of lk-77eba064-8a55-49b9-bd5f-371e62b8cabf (split after two blind Opus initial reviews, claude-w25-rev-a and claude-w25-rev-b, package lp-96303a61ae5de47dbd2799a0, found the record compound).","Research proposition only (PROPOSED, review null): not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-77eba064-8a55-49b9-bd5f-371e62b8cabf","evidenceIds":["e1","e2"],"note":"Atomic successor: III.b, outside meter cabinet at the public-domain boundary at the URD's or owner's cost."}]}
```

## lk-239e9eba-5734-4b50-8b69-d1774fe71e7f

- inputSha256: `75897f28431a7cca596efd10704f9a813467fcae1ea5ee1a3c7ce9e971d24686`
- dependencyDigests: `{}`
- passages: ores-gas-connection-regulation-2014/p-d0d127b90871b35f057e8c1f (context), ores-gas-connection-regulation-2014/p-5fda2126b1a9fa6c68cbafa4 (cited), ores-gas-connection-regulation-2014/p-172fe6b82095732212ead192 (context), ores-gas-connection-regulation-2014/p-8e71fdaee0dc722a1a8afc69 (context), ores-gas-connection-regulation-2014/p-afcd98fd8fa896f903c85aaa (cited), ores-gas-connection-regulation-2014/p-7e627905c13a74907da494c3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-239e9eba-5734-4b50-8b69-d1774fe71e7f","kind":"obligation","title":"ORES gas connection regulation (2014), section III.b: the room in which the meter is installed must comply with the legal provisions, standards and prescriptions, and the place where the meter and the connection are installed must stay dry and ventilated and must not be cluttered in a way that would make access to the installations dangerous or difficult","jurisdiction":"BE-WAL","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-5fda2126b1a9fa6c68cbafa4","quote":"Le local dans lequel le dispositif de comptage est installé doit respecter les dispositions légales,\nnormes et prescriptions.\nL'endroit dans lequel le dispositif de comptage et le raccordement sont installés, doit rester sec, aéré,\nne pas être encombré de manière telle que cela rendrait l’accès aux installations dangereux ou\ndifficile."},{"id":"e2","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-afcd98fd8fa896f903c85aaa","quote":"l’URD est le seul tenu et bénéficiaire des obligations et droits le concernant issus du\nprésent Règlement"}],"actor":{"text":"The URD, the only party bound by the regulation (section II); the text itself is impersonal. A contractor building or fitting out the room is bound only through its contract with the URD or owner.","evidenceIds":["e1","e2"]},"action":{"text":"Keeps the meter room compliant with the legal provisions, standards and prescriptions, dry, ventilated and not cluttered in a way that would make access to the installations dangerous or difficult.","evidenceIds":["e1"]},"limitations":["Source: ORES 'Règlement de raccordement au réseau de distribution gaz' for connection capacity below 250 m³(n)/h, as approved by the CWaPE management committee on 24 April 2014 (erratum 16 May 2014), archived PDF SHA-256 6dceb5d8…; Poppler text extraction. These are distribution-system-operator connection conditions approved by the Walloon regulator, not legislation; they are subordinate to the Walloon gas technical regulation (R.T. Gaz, AGW of 12 July 2007), which prevails in case of conflict.","In-force status not verified: the regulation says it may be adapted at any time with CWaPE approval and that a new version published on the ORES website replaces it; whether ORES still applies this 2014 text on 9 December 2026, and whether the 2007 R.T. Gaz has since been replaced, was not checked.","'URD' (utilisateur du réseau de distribution) is the network user whose internal installation is connected, normally the building owner or occupant; a construction company is the URD only for its own premises and otherwise acts for the URD or owner, so the duties fall on the client unless the contract transfers them.","The legal provisions, standards and prescriptions referred to are not identified in the text. ORES sheets G-02 (ores-gas-meter-location-g02) and G-04 (ores-gas-meter-room-g04) are archived and set the operator's detailed meter-location and meter-room prescriptions (not law); they are covered by their own records, for example lk-91c54c9c-bb98-4c92-b931-3dcf15e68ee2, lk-3e463c4f-0b35-480e-982b-90b278e96a69 and lk-e1d19b0a-c3f0-4941-b6ff-72203ff2d402.","The next sentence of III.b (the URD ensures the meter is not subjected to shocks, vibrations, handling, extreme temperatures or excessive humidity) was read and is not claimed here.","LR5 improvement 2026-12-24: created as an atomic successor of lk-77eba064-8a55-49b9-bd5f-371e62b8cabf (split after two blind Opus initial reviews, claude-w25-rev-a and claude-w25-rev-b, package lp-96303a61ae5de47dbd2799a0, found the record compound).","Research proposition only (PROPOSED, review null): not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-77eba064-8a55-49b9-bd5f-371e62b8cabf","evidenceIds":["e1","e2"],"note":"Atomic successor: III.b, meter room conditions."}]}
```

## lk-3ec11a24-52f4-4991-bf76-26f996ea6201

- inputSha256: `002f8b2e13f8b2276436503c7825083ac468193d34accbdb28a4ab5c831824e7`
- dependencyDigests: `{}`
- passages: ores-gas-connection-regulation-2014/p-101938e5380559684cc1b6c2 (context), ores-gas-connection-regulation-2014/p-c5d4c5c2af0631f5aeed6dbb (cited), ores-gas-connection-regulation-2014/p-d0d127b90871b35f057e8c1f (cited), ores-gas-connection-regulation-2014/p-5fda2126b1a9fa6c68cbafa4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3ec11a24-52f4-4991-bf76-26f996ea6201","kind":"obligation","title":"ORES gas connection regulation (2014), section III.a: for the route of the connection installations on its land, the URD or the holder of the real rights in the land must grant the GRD, on terms agreed between them, the easements or easement rights required to lay and usefully maintain those installations","jurisdiction":"BE-WAL","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-c5d4c5c2af0631f5aeed6dbb","quote":"En ce qui concerne le tracé des installations de raccordement sis sur son terrain, l’URD ou le détenteur"},{"id":"e2","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-d0d127b90871b35f057e8c1f","quote":"des droits réels concernés sur le fonds est tenu de concéder au GRD, selon des modalités convenues\nentre eux, les servitudes et/ou les droits de servitudes requis en vue d’assurer la pose et le maintien\nutile des installations concernées."}],"actor":{"text":"The URD or the holder of the real rights in the land concerned.","evidenceIds":["e1","e2"]},"action":{"text":"Grants the GRD the easements or easement rights needed to lay and maintain the connection installations on its land, on terms agreed between them.","evidenceIds":["e2"]},"limitations":["Source: ORES 'Règlement de raccordement au réseau de distribution gaz' for connection capacity below 250 m³(n)/h, as approved by the CWaPE management committee on 24 April 2014 (erratum 16 May 2014), archived PDF SHA-256 6dceb5d8…; Poppler text extraction. These are distribution-system-operator connection conditions approved by the Walloon regulator, not legislation; they are subordinate to the Walloon gas technical regulation (R.T. Gaz, AGW of 12 July 2007), which prevails in case of conflict.","In-force status not verified: the regulation says it may be adapted at any time with CWaPE approval and that a new version published on the ORES website replaces it; whether ORES still applies this 2014 text on 9 December 2026, and whether the 2007 R.T. Gaz has since been replaced, was not checked.","'URD' (utilisateur du réseau de distribution) is the network user whose internal installation is connected, normally the building owner or occupant; a construction company is the URD only for its own premises and otherwise acts for the URD or owner, so the duties fall on the client unless the contract transfers them.","LR5 improvement 2026-12-24: created as an atomic successor of lk-94da6fb3-4d31-4292-a574-7fb0309b9213 (split after two blind Opus initial reviews, claude-w25-rev-a and claude-w25-rev-b, package lp-96303a61ae5de47dbd2799a0, found the record compound).","Research proposition only (PROPOSED, review null): not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-94da6fb3-4d31-4292-a574-7fb0309b9213","evidenceIds":["e1","e2"],"note":"Atomic successor: III.a, easements for the connection on private land."}]}
```

## lk-454f4aec-6408-4c63-9ee5-9db18116946d

- inputSha256: `7a59c5b7fdf8569b897f7628439a0a394e3f93c3c0ce4ff3ba7fa15499803662`
- dependencyDigests: `{}`
- passages: ores-gas-connection-regulation-2014/p-c5d4c5c2af0631f5aeed6dbb (context), ores-gas-connection-regulation-2014/p-d0d127b90871b35f057e8c1f (cited), ores-gas-connection-regulation-2014/p-5fda2126b1a9fa6c68cbafa4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-454f4aec-6408-4c63-9ee5-9db18116946d","kind":"obligation","title":"ORES gas connection regulation (2014), section III.a: the execution terms and lead times of a connection or of an adaptation of an existing connection are given to the URD in the offer; for the connection works the GRD respects the terms of the offer accepted by the URD","jurisdiction":"BE-WAL","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-d0d127b90871b35f057e8c1f","quote":"Les modalités d’exécution et les délais de réalisation d’un raccordement ou d’une adaptation d’un\nraccordement existant sont transmis à l’URD dans le cadre de l’offre qui lui est transmise. Pour\nl’exécution des travaux de raccordement, le GRD respectera les modalités de l’offre acceptée par\nl’URD."}],"actor":{"text":"The GRD.","evidenceIds":["e1"]},"action":{"text":"States the execution terms and lead times in the offer and respects the terms of the offer accepted by the URD when carrying out the connection works.","evidenceIds":["e1"]},"timing":[{"text":"Lead times are those stated in the accepted offer; the text sets none itself.","evidenceIds":["e1"]}],"limitations":["Source: ORES 'Règlement de raccordement au réseau de distribution gaz' for connection capacity below 250 m³(n)/h, as approved by the CWaPE management committee on 24 April 2014 (erratum 16 May 2014), archived PDF SHA-256 6dceb5d8…; Poppler text extraction. These are distribution-system-operator connection conditions approved by the Walloon regulator, not legislation; they are subordinate to the Walloon gas technical regulation (R.T. Gaz, AGW of 12 July 2007), which prevails in case of conflict.","In-force status not verified: the regulation says it may be adapted at any time with CWaPE approval and that a new version published on the ORES website replaces it; whether ORES still applies this 2014 text on 9 December 2026, and whether the 2007 R.T. Gaz has since been replaced, was not checked.","'URD' (utilisateur du réseau de distribution) is the network user whose internal installation is connected, normally the building owner or occupant; a construction company is the URD only for its own premises and otherwise acts for the URD or owner, so the duties fall on the client unless the contract transfers them.","For Flie: the offer's lead time must not be treated as a guaranteed date.","LR5 improvement 2026-12-24: created as an atomic successor of lk-94da6fb3-4d31-4292-a574-7fb0309b9213 (split after two blind Opus initial reviews, claude-w25-rev-a and claude-w25-rev-b, package lp-96303a61ae5de47dbd2799a0, found the record compound).","Research proposition only (PROPOSED, review null): not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-94da6fb3-4d31-4292-a574-7fb0309b9213","evidenceIds":["e1"],"note":"Atomic successor: III.a, execution terms and lead times of the accepted offer."}]}
```

## lk-49a8f8ff-493b-4d3d-8696-fe8efaafe4ae

- inputSha256: `c770f678b6e98ead11fc760d417dd9ad4de1e0d368d407cc55c0d09833aab76b`
- dependencyDigests: `{}`
- passages: ores-gas-connection-regulation-2014/p-c5d4c5c2af0631f5aeed6dbb (context), ores-gas-connection-regulation-2014/p-d0d127b90871b35f057e8c1f (cited), ores-gas-connection-regulation-2014/p-5fda2126b1a9fa6c68cbafa4 (cited), ores-gas-connection-regulation-2014/p-172fe6b82095732212ead192 (context), ores-gas-connection-regulation-2014/p-8e71fdaee0dc722a1a8afc69 (context), ores-gas-connection-regulation-2014/p-afcd98fd8fa896f903c85aaa (cited), ores-gas-connection-regulation-2014/p-7e627905c13a74907da494c3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-49a8f8ff-493b-4d3d-8696-fe8efaafe4ae","kind":"obligation","title":"ORES gas connection regulation (2014), section III.b: in new buildings or buildings undergoing major renovation within the meaning of art. 26 § 3 of the Walloon gas decree that are occupied by several URDs, the meters are individual (save derogations under art. 26 § 3 of the decree) and placed grouped, save exceptions; the meter is supplied and installed by the GRD, which sets its characteristics and owns it","jurisdiction":"BE-WAL","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-d0d127b90871b35f057e8c1f","quote":"Dans\nles immeubles neufs ou faisant l’objet de travaux de rénovation importants tels que définis par l’article\n26, §3 du décret et qui sont occupés par plusieurs URD, les dispositifs de comptage sont"},{"id":"e2","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-5fda2126b1a9fa6c68cbafa4","quote":"individualisés sauf dérogations visées à l’article 26 § 3 du Décret et placés groupés, sauf exceptions."},{"id":"e3","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-d0d127b90871b35f057e8c1f","quote":"Le volume de gaz prélevé est enregistré par un dispositif de comptage, conforme aux exigences\nimposées par les directives européennes et la législation belge transposant ces directives, qui est fourni\net installé par le GRD qui en fixe les caractéristiques et en a la propriété."},{"id":"e4","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-afcd98fd8fa896f903c85aaa","quote":"l’URD est le seul tenu et bénéficiaire des obligations et droits le concernant issus du\nprésent Règlement"}],"actor":{"text":"The text is passive ('sont individualisés … et placés groupés') and the GRD supplies and installs the meters; the URD, the only party bound by the regulation (section II), must accommodate them. Who prepares the building for this (for example a developer) is not stated.","evidenceIds":["e2","e3","e4"]},"action":{"text":"In such buildings the meters are individual and placed grouped.","evidenceIds":["e1","e2"]},"conditions":[{"text":"New buildings, or buildings undergoing major renovation as defined by art. 26 § 3 of the decree, occupied by several URDs.","evidenceIds":["e1"]},{"text":"The meter is supplied and installed by the GRD, which sets its characteristics and owns it.","evidenceIds":["e3"]}],"exceptions":[{"text":"Derogations under art. 26 § 3 of the decree (individual meters) and unspecified exceptions (grouped placement).","evidenceIds":["e2"]}],"limitations":["Source: ORES 'Règlement de raccordement au réseau de distribution gaz' for connection capacity below 250 m³(n)/h, as approved by the CWaPE management committee on 24 April 2014 (erratum 16 May 2014), archived PDF SHA-256 6dceb5d8…; Poppler text extraction. These are distribution-system-operator connection conditions approved by the Walloon regulator, not legislation; they are subordinate to the Walloon gas technical regulation (R.T. Gaz, AGW of 12 July 2007), which prevails in case of conflict.","In-force status not verified: the regulation says it may be adapted at any time with CWaPE approval and that a new version published on the ORES website replaces it; whether ORES still applies this 2014 text on 9 December 2026, and whether the 2007 R.T. Gaz has since been replaced, was not checked.","'URD' (utilisateur du réseau de distribution) is the network user whose internal installation is connected, normally the building owner or occupant; a construction company is the URD only for its own premises and otherwise acts for the URD or owner, so the duties fall on the client unless the contract transfers them.","What counts as 'major renovation', and the derogations, follow art. 26 § 3 of the Walloon gas decree of 19 December 2002, which was not read. The GRD's ownership of the meter is stated here as context of who installs it.","ORES sheets G-02 (ores-gas-meter-location-g02) and G-04 (ores-gas-meter-room-g04) are archived and set the operator's detailed meter-location and meter-room prescriptions (not law); they are covered by their own records, for example lk-91c54c9c-bb98-4c92-b931-3dcf15e68ee2, lk-3e463c4f-0b35-480e-982b-90b278e96a69 and lk-e1d19b0a-c3f0-4941-b6ff-72203ff2d402.","LR5 improvement 2026-12-24: created as an atomic successor of lk-77eba064-8a55-49b9-bd5f-371e62b8cabf (split after two blind Opus initial reviews, claude-w25-rev-a and claude-w25-rev-b, package lp-96303a61ae5de47dbd2799a0, found the record compound).","Research proposition only (PROPOSED, review null): not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-77eba064-8a55-49b9-bd5f-371e62b8cabf","evidenceIds":["e1","e2","e3","e4"],"note":"Atomic successor: III.b, individual grouped meters in new or majorly renovated multi-URD buildings."}]}
```

## lk-74323038-3963-434a-9a7f-41bf1804de62

- inputSha256: `1bdbf1bb59a2e5554850bf2ab7ad32450dac7f7e5c60c3cb87242a46aeefd4f7`
- dependencyDigests: `{}`
- passages: ghent-works-execution-police-regulation/p-a1ac1150208b36affc4d181a (context), ghent-works-execution-police-regulation/p-9b20ee0dcda098dd574b6aa3 (cited), ghent-works-execution-police-regulation/p-7a1c9145092248e7bbdc5826 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-74323038-3963-434a-9a7f-41bf1804de62","kind":"financial","title":"Ghent police regulation on the execution of works, art. 12, second sentence: road surfaces, pavements, gullies, plantings, hydrants, cable boxes and the like damaged as a result of the works are repaired or renewed ex officio at the cost of the person concerned","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-works-execution-police-regulation","passageId":"p-9b20ee0dcda098dd574b6aa3","quote":"Wegdek, trottoirs, rioolkolken, beplantingen, hydranten, kabelkasten, e.d. die ten\ngevolge van de werken werden beschadigd, zullen ambtshalve en op kosten van\nde betrokkene hersteld of vernieuwd worden."},{"id":"e2","sourceId":"ghent-works-execution-police-regulation","passageId":"p-7a1c9145092248e7bbdc5826","quote":"Dit reglement is niet van toepassing in het Havengebied zoals omschreven krachtens"}],"actor":{"text":"The person concerned (de betrokkene) by the works that caused the damage; the text does not define who that is.","evidenceIds":["e1"]},"action":{"text":"Bears the cost of the ex officio repair or renewal of public infrastructure damaged as a result of the works.","evidenceIds":["e1"]},"conditions":[{"text":"Road surfaces, pavements, gullies, plantings, hydrants, cable boxes and the like are damaged as a result of the works.","evidenceIds":["e1"]}],"exceptions":[{"text":"Art. 13: the regulation does not apply in the port area defined under the Flemish Port Decree of 2 March 1999, except in its residential streets.","evidenceIds":["e2"]}],"limitations":["Source: City of Ghent, 'Politiereglement betreffende de uitvoering van werken' (council 3 December 1991, amended 21 March 2005, 24 November 2014, 20 February 2017 and 27 June 2023, last published 29 June 2023), PDF archived with SHA-256 a2c35f94…85e, no version IDs and no per-article dates; later amendments not verified.","The repair rule does not depend on a breach and is not a sanction; how the costs are set and recovered is not stated.","Research only, not legal advice. Flie builds no rule from it; dates and checklists the office types stay the company's own records and never block a plan.","LR5 improvement 2026-12-24: created as an atomic successor of lk-d47a6609-7e45-4317-98d4-132ff2e0d3d1 (split after two blind Opus initial reviews, claude-w25-rev-a and claude-w25-rev-b, package lp-96303a61ae5de47dbd2799a0, found the record compound)."],"relationships":[{"type":"SPLIT_FROM","target":"lk-d47a6609-7e45-4317-98d4-132ff2e0d3d1","evidenceIds":["e1","e2"],"note":"Atomic successor: art. 12, second sentence, ex officio repair at the cost of the person concerned."}]}
```

## lk-78c3322e-097e-4ac1-9d51-634bbbf68112

- inputSha256: `6c79c5d8275fca0958c9dfc92e5267a611afec5173d4307cd0e8078fc63cfcab`
- dependencyDigests: `{}`
- passages: ores-gas-connection-regulation-2014/p-101938e5380559684cc1b6c2 (context), ores-gas-connection-regulation-2014/p-c5d4c5c2af0631f5aeed6dbb (cited), ores-gas-connection-regulation-2014/p-d0d127b90871b35f057e8c1f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-78c3322e-097e-4ac1-9d51-634bbbf68112","kind":"obligation","title":"ORES gas connection regulation (2014), section III.a: the route of the connection on private land and the meter location are set by mutual agreement on the GRD's proposal; failing written detail, the route normally runs in a straight line perpendicular to the road and must take account of the technical requirements of the standards applied","jurisdiction":"BE-WAL","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-c5d4c5c2af0631f5aeed6dbb","quote":"Le tracé du raccordement en domaine privé ainsi que l’emplacement du dispositif de comptage est fixé\nde commun accord sur proposition du GRD. A défaut de précision écrite il est normalement en ligne\ndroite et perpendiculaire à la voirie et devra tenir compte des exigences techniques résultant des\nstandards mis en application."}],"actor":{"text":"The GRD (which proposes) and the URD (which agrees).","evidenceIds":["e1"]},"action":{"text":"The route on private land and the meter location are agreed on the GRD's proposal.","evidenceIds":["e1"]},"conditions":[{"text":"Failing written detail, the route normally runs in a straight line perpendicular to the road and must take account of the technical requirements of the standards applied.","evidenceIds":["e1"]}],"limitations":["Source: ORES 'Règlement de raccordement au réseau de distribution gaz' for connection capacity below 250 m³(n)/h, as approved by the CWaPE management committee on 24 April 2014 (erratum 16 May 2014), archived PDF SHA-256 6dceb5d8…; Poppler text extraction. These are distribution-system-operator connection conditions approved by the Walloon regulator, not legislation; they are subordinate to the Walloon gas technical regulation (R.T. Gaz, AGW of 12 July 2007), which prevails in case of conflict.","In-force status not verified: the regulation says it may be adapted at any time with CWaPE approval and that a new version published on the ORES website replaces it; whether ORES still applies this 2014 text on 9 December 2026, and whether the 2007 R.T. Gaz has since been replaced, was not checked.","'URD' (utilisateur du réseau de distribution) is the network user whose internal installation is connected, normally the building owner or occupant; a construction company is the URD only for its own premises and otherwise acts for the URD or owner, so the duties fall on the client unless the contract transfers them.","The rest of the route and the location of the connection's parts are chosen by the GRD (next paragraph of III.a, read and not claimed).","LR5 improvement 2026-12-24: created as an atomic successor of lk-94da6fb3-4d31-4292-a574-7fb0309b9213 (split after two blind Opus initial reviews, claude-w25-rev-a and claude-w25-rev-b, package lp-96303a61ae5de47dbd2799a0, found the record compound).","Research proposition only (PROPOSED, review null): not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-94da6fb3-4d31-4292-a574-7fb0309b9213","evidenceIds":["e1"],"note":"Atomic successor: III.a, route on private land and meter location."}]}
```

## lk-96a8df1d-c5e7-4b58-8454-b301991ac9d6

- inputSha256: `437fba7b3a3c4e2cd9efc6c09c1d5bbf0053f646c7c725434813bc78668e87b1`
- dependencyDigests: `{}`
- passages: ores-gas-connection-regulation-2014/p-101938e5380559684cc1b6c2 (context), ores-gas-connection-regulation-2014/p-c5d4c5c2af0631f5aeed6dbb (cited), ores-gas-connection-regulation-2014/p-d0d127b90871b35f057e8c1f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-96a8df1d-c5e7-4b58-8454-b301991ac9d6","kind":"financial","title":"ORES gas connection regulation (2014), section III.a: the connection costs are set notably according to the requested connection flow and are borne by the URD; the GRD sets the connection type on the basis of the R.T. Gaz and the existing network according to the requested flow, and the flow is agreed between the GRD and the URD within the capacity threshold of the R.T. Gaz","jurisdiction":"BE-WAL","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-c5d4c5c2af0631f5aeed6dbb","quote":"Les frais relatifs au raccordement sont définis notamment en fonction\ndu débit de raccordement demandé et à charge de l’URD."},{"id":"e2","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-c5d4c5c2af0631f5aeed6dbb","quote":"Le GRD définit, sur base des dispositions du R.T. GAZ et des caractéristiques du réseau existant, le\ntype de raccordement en fonction du débit de raccordement demandé."},{"id":"e3","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-c5d4c5c2af0631f5aeed6dbb","quote":"Le débit du raccordement est défini de commun accord entre le GRD et l’URD dans les limites du seuil\nde capacité fixé dans le R.T. Gaz."}],"actor":{"text":"The URD requesting a new or adapted gas connection.","evidenceIds":["e1"]},"action":{"text":"Bears the connection costs, set notably according to the requested flow.","evidenceIds":["e1"]},"conditions":[{"text":"The GRD sets the connection type on the basis of the R.T. Gaz and the characteristics of the existing network, according to the requested flow.","evidenceIds":["e2"]},{"text":"The connection flow is agreed between the GRD and the URD within the capacity threshold of the R.T. Gaz.","evidenceIds":["e3"]}],"limitations":["Source: ORES 'Règlement de raccordement au réseau de distribution gaz' for connection capacity below 250 m³(n)/h, as approved by the CWaPE management committee on 24 April 2014 (erratum 16 May 2014), archived PDF SHA-256 6dceb5d8…; Poppler text extraction. These are distribution-system-operator connection conditions approved by the Walloon regulator, not legislation; they are subordinate to the Walloon gas technical regulation (R.T. Gaz, AGW of 12 July 2007), which prevails in case of conflict.","In-force status not verified: the regulation says it may be adapted at any time with CWaPE approval and that a new version published on the ORES website replaces it; whether ORES still applies this 2014 text on 9 December 2026, and whether the 2007 R.T. Gaz has since been replaced, was not checked.","'URD' (utilisateur du réseau de distribution) is the network user whose internal installation is connected, normally the building owner or occupant; a construction company is the URD only for its own premises and otherwise acts for the URD or owner, so the duties fall on the client unless the contract transfers them.","The amounts are not in this source; the tariff basis is in section IX (see the successors of lk-44f0ad79-23d1-47c3-bf86-bcb4ab9a50b3).","LR5 improvement 2026-12-24: created as an atomic successor of lk-94da6fb3-4d31-4292-a574-7fb0309b9213 (split after two blind Opus initial reviews, claude-w25-rev-a and claude-w25-rev-b, package lp-96303a61ae5de47dbd2799a0, found the record compound).","Research proposition only (PROPOSED, review null): not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-94da6fb3-4d31-4292-a574-7fb0309b9213","evidenceIds":["e1","e2","e3"],"note":"Atomic successor: III.a, connection costs borne by the URD according to the requested flow."}]}
```

## lk-9f701a64-f55a-4d27-b3e5-3f5ef941d304

- inputSha256: `3190dee31e32722290dc1c66bfa55b89c00dcb1de6d11297d95cfa038ff33953`
- dependencyDigests: `{}`
- passages: ghent-works-execution-police-regulation/p-a1ac1150208b36affc4d181a (context), ghent-works-execution-police-regulation/p-9b20ee0dcda098dd574b6aa3 (cited), ghent-works-execution-police-regulation/p-7a1c9145092248e7bbdc5826 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-9f701a64-f55a-4d27-b3e5-3f5ef941d304","kind":"financial","title":"Ghent police regulation on the execution of works, art. 12, first sentence: every breach of arts. 1 to 11 of the regulation or of the decisions taken under it by the mayor is sanctioned with an administrative fine of at most €120 for adult offenders and at most €60 for minor offenders, unless a law provides otherwise","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-works-execution-police-regulation","passageId":"p-9b20ee0dcda098dd574b6aa3","quote":"Elke inbreuk op artikelen 1. t.e.m. 11 van dit reglement of op de besluiten krachtens\ndit reglement genomen door de burgemeester zal met een maximale\nadministratieve geldboete van 120 euro worden gesanctioneerd voor meerderjarige\novertreders, en een maximale administratieve geldboete van 60 euro voor\nminderjarige overtreders tenzij een wet hieromtrent andere bepalingen voorziet."},{"id":"e2","sourceId":"ghent-works-execution-police-regulation","passageId":"p-7a1c9145092248e7bbdc5826","quote":"Dit reglement is niet van toepassing in het Havengebied zoals omschreven krachtens"}],"actor":{"text":"Adult and minor offenders against arts. 1 to 11 of the regulation or the mayor's decisions under it.","evidenceIds":["e1"]},"action":{"text":"Faces an administrative fine of at most €120 (adults) or €60 (minors).","evidenceIds":["e1"]},"conditions":[{"text":"A breach of arts. 1 to 11 of the regulation or of a decision taken under it by the mayor.","evidenceIds":["e1"]}],"exceptions":[{"text":"Unless a law provides otherwise.","evidenceIds":["e1"]},{"text":"Art. 13: the regulation does not apply in the port area defined under the Flemish Port Decree of 2 March 1999, except in its residential streets.","evidenceIds":["e2"]}],"quantities":[{"text":"At most €120 for adult offenders and €60 for minor offenders.","evidenceIds":["e1"]}],"limitations":["Source: City of Ghent, 'Politiereglement betreffende de uitvoering van werken' (council 3 December 1991, amended 21 March 2005, 24 November 2014, 20 February 2017 and 27 June 2023, last published 29 June 2023), PDF archived with SHA-256 a2c35f94…85e, no version IDs and no per-article dates; later amendments not verified.","The federal framework for municipal administrative sanctions (Act of 24 June 2013) is not archived; the procedure, the competent official and the regime for minors therefore remain unknown.","Research only, not legal advice. Flie builds no rule from it; dates and checklists the office types stay the company's own records and never block a plan.","LR5 improvement 2026-12-24: created as an atomic successor of lk-d47a6609-7e45-4317-98d4-132ff2e0d3d1 (split after two blind Opus initial reviews, claude-w25-rev-a and claude-w25-rev-b, package lp-96303a61ae5de47dbd2799a0, found the record compound)."],"relationships":[{"type":"SPLIT_FROM","target":"lk-d47a6609-7e45-4317-98d4-132ff2e0d3d1","evidenceIds":["e1","e2"],"note":"Atomic successor: art. 12, first sentence, administrative fine."}]}
```

## lk-c0491758-37ec-49e4-b2c9-866f2ac9575a

- inputSha256: `70c7c6d939489266b8e17a2ce61a131b29af499913e4483a202d3c6d488e5255`
- dependencyDigests: `{}`
- passages: ores-gas-connection-regulation-2014/p-d0d127b90871b35f057e8c1f (context), ores-gas-connection-regulation-2014/p-5fda2126b1a9fa6c68cbafa4 (cited), ores-gas-connection-regulation-2014/p-172fe6b82095732212ead192 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c0491758-37ec-49e4-b2c9-866f2ac9575a","kind":"obligation","title":"ORES gas connection regulation (2014), section III.b: the URD or the building owner has custody of the seals placed on the meter and informs the GRD as soon as possible of any damage or anomaly it notices","jurisdiction":"BE-WAL","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-5fda2126b1a9fa6c68cbafa4","quote":"L’URD ou le propriétaire de l'immeuble a la garde des scellés placés sur le dispositif de comptage. Il\navise le GRD dans le plus bref délai de toutes dégradations ou anomalies qu'il constaterait."}],"actor":{"text":"The URD or the building owner.","evidenceIds":["e1"]},"action":{"text":"Keeps custody of the meter seals and informs the GRD as soon as possible of any damage or anomaly it notices.","evidenceIds":["e1"]},"timing":[{"text":"As soon as possible (dans le plus bref délai).","evidenceIds":["e1"]}],"limitations":["Source: ORES 'Règlement de raccordement au réseau de distribution gaz' for connection capacity below 250 m³(n)/h, as approved by the CWaPE management committee on 24 April 2014 (erratum 16 May 2014), archived PDF SHA-256 6dceb5d8…; Poppler text extraction. These are distribution-system-operator connection conditions approved by the Walloon regulator, not legislation; they are subordinate to the Walloon gas technical regulation (R.T. Gaz, AGW of 12 July 2007), which prevails in case of conflict.","In-force status not verified: the regulation says it may be adapted at any time with CWaPE approval and that a new version published on the ORES website replaces it; whether ORES still applies this 2014 text on 9 December 2026, and whether the 2007 R.T. Gaz has since been replaced, was not checked.","'URD' (utilisateur du réseau de distribution) is the network user whose internal installation is connected, normally the building owner or occupant; a construction company is the URD only for its own premises and otherwise acts for the URD or owner, so the duties fall on the client unless the contract transfers them.","LR5 improvement 2026-12-24: created as an atomic successor of lk-77eba064-8a55-49b9-bd5f-371e62b8cabf (split after two blind Opus initial reviews, claude-w25-rev-a and claude-w25-rev-b, package lp-96303a61ae5de47dbd2799a0, found the record compound).","Research proposition only (PROPOSED, review null): not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-77eba064-8a55-49b9-bd5f-371e62b8cabf","evidenceIds":["e1"],"note":"Atomic successor: III.b, custody of seals and prompt reporting."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### ores-gas-connection-regulation-2014 p-d0d127b90871b35f057e8c1f (cited by lk-0ca82e02-574d-427f-a45f-a8f6fcb2e1bb, lk-239e9eba-5734-4b50-8b69-d1774fe71e7f, lk-3ec11a24-52f4-4991-bf76-26f996ea6201, lk-454f4aec-6408-4c63-9ee5-9db18116946d, lk-49a8f8ff-493b-4d3d-8696-fe8efaafe4ae, lk-78c3322e-097e-4ac1-9d51-634bbbf68112, lk-96a8df1d-c5e7-4b58-8454-b301991ac9d6, lk-c0491758-37ec-49e4-b2c9-866f2ac9575a)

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

### ores-gas-connection-regulation-2014 p-5fda2126b1a9fa6c68cbafa4 (cited by lk-0ca82e02-574d-427f-a45f-a8f6fcb2e1bb, lk-239e9eba-5734-4b50-8b69-d1774fe71e7f, lk-3ec11a24-52f4-4991-bf76-26f996ea6201, lk-454f4aec-6408-4c63-9ee5-9db18116946d, lk-49a8f8ff-493b-4d3d-8696-fe8efaafe4ae, lk-c0491758-37ec-49e4-b2c9-866f2ac9575a)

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

### ores-gas-connection-regulation-2014 p-172fe6b82095732212ead192 (cited by lk-0ca82e02-574d-427f-a45f-a8f6fcb2e1bb, lk-239e9eba-5734-4b50-8b69-d1774fe71e7f, lk-49a8f8ff-493b-4d3d-8696-fe8efaafe4ae, lk-c0491758-37ec-49e4-b2c9-866f2ac9575a)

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

### ores-gas-connection-regulation-2014 p-8e71fdaee0dc722a1a8afc69 (context by lk-239e9eba-5734-4b50-8b69-d1774fe71e7f, lk-49a8f8ff-493b-4d3d-8696-fe8efaafe4ae)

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

### ores-gas-connection-regulation-2014 p-afcd98fd8fa896f903c85aaa (cited by lk-239e9eba-5734-4b50-8b69-d1774fe71e7f, lk-49a8f8ff-493b-4d3d-8696-fe8efaafe4ae)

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

### ores-gas-connection-regulation-2014 p-7e627905c13a74907da494c3 (context by lk-239e9eba-5734-4b50-8b69-d1774fe71e7f, lk-49a8f8ff-493b-4d3d-8696-fe8efaafe4ae)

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

### ores-gas-connection-regulation-2014 p-c5d4c5c2af0631f5aeed6dbb (cited by lk-3ec11a24-52f4-4991-bf76-26f996ea6201, lk-454f4aec-6408-4c63-9ee5-9db18116946d, lk-49a8f8ff-493b-4d3d-8696-fe8efaafe4ae, lk-78c3322e-097e-4ac1-9d51-634bbbf68112, lk-96a8df1d-c5e7-4b58-8454-b301991ac9d6)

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

### ghent-works-execution-police-regulation p-a1ac1150208b36affc4d181a (context by lk-74323038-3963-434a-9a7f-41bf1804de62, lk-9f701a64-f55a-4d27-b3e5-3f5ef941d304)

```text
§6.Voor het voeren van publiciteit op werfafsluitingen, steigers of ander
materiaal dat gebruikt wordt bij het uitvoeren van werken, is een afzonderlijke
vergunning vereist.
```

### ghent-works-execution-police-regulation p-9b20ee0dcda098dd574b6aa3 (cited by lk-74323038-3963-434a-9a7f-41bf1804de62, lk-9f701a64-f55a-4d27-b3e5-3f5ef941d304)

```text
Artikel 12
Elke inbreuk op artikelen 1. t.e.m. 11 van dit reglement of op de besluiten krachtens
dit reglement genomen door de burgemeester zal met een maximale
administratieve geldboete van 120 euro worden gesanctioneerd voor meerderjarige
overtreders, en een maximale administratieve geldboete van 60 euro voor
minderjarige overtreders tenzij een wet hieromtrent andere bepalingen voorziet.
Wegdek, trottoirs, rioolkolken, beplantingen, hydranten, kabelkasten, e.d. die ten
gevolge van de werken werden beschadigd, zullen ambtshalve en op kosten van
de betrokkene hersteld of vernieuwd worden.
```

### ghent-works-execution-police-regulation p-7a1c9145092248e7bbdc5826 (cited by lk-74323038-3963-434a-9a7f-41bf1804de62, lk-9f701a64-f55a-4d27-b3e5-3f5ef941d304)

```text
Artikel 13
Dit reglement is niet van toepassing in het Havengebied zoals omschreven krachtens
het Havendecreet van 2 maart 1999 van het Vlaamse Gewest houdende het beleid
en het beheer van zeehavens, behalve in de woonstraten ervan
```

