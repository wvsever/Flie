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

## lk-200e6aa6-6207-4c0b-81c9-f712880c39dc

- inputSha256: `aa5bda27faeb219b6053efcac0b31024b5fe5d041bec6b813b5723172d9d0933`
- dependencyDigests: `{}`
- passages: klip-delegation-decree-2014/p-8879b82f31bdca30659dc886 (cited), klip-delegation-decree-2014/p-6bbb3682fb737d549841ac50 (cited), klip-delegation-decree-2014/p-7d5cd054ce432e69f17e95b3 (context), klip-amendment-decree-2014-01-17/p-bea4ff0cfef6249324cc4df3 (context), klip-amendment-decree-2014-01-17/p-0e11d027dbcbdd76896ee526 (cited), klip-amendment-decree-2014-01-17/p-1b96f3a95dd53294d54c5f8f (cited), klip-amendment-decree-2014-01-17/p-109fc6d41dadaf29ef9b0ed9 (context), klip-amendment-decree-2014-01-17/p-ab9a8a2c2f9c0a34f8dbf1f1 (cited), klip-amendment-decree-2014-01-17/p-cc6ce89586378b3f9328ae2f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-200e6aa6-6207-4c0b-81c9-f712880c39dc","kind":"amendment","title":"KLIP delegation decree of 6 June 2014, art. 2: the decree of 17 January 2014 amending the KLIP decree of 14 March 2008 on how a plan request is handled enters into force on 1 January 2016, except its art. 3, 3° (the PMKL is set and introduced after approval by the Flemish Government), which enters into force on the date this government decree enters into force","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"klip-delegation-decree-2014","passageId":"p-6bbb3682fb737d549841ac50","versionId":"1252735","versionStart":"2014-10-16","quote":"Het decreet van 17 januari 2014 houdende wijziging van het KLIP-decreet van 14 maart 2008, wat betreft de wijze van het afhandelen van een planaanvraag, treedt in werking op 1 januari 2016"},{"id":"e2","sourceId":"klip-delegation-decree-2014","passageId":"p-6bbb3682fb737d549841ac50","versionId":"1252735","versionStart":"2014-10-16","quote":"met uitzondering van artikel 3, 3°, dat in werking treedt op datum van inwerkingtreding van dit besluit."},{"id":"e3","sourceId":"klip-delegation-decree-2014","passageId":"p-8879b82f31bdca30659dc886","versionId":"1252733","quote":"Gelet op het decreet van 17 januari 2014 houdende wijziging van het KLIP-decreet van 14 maart 2008, wat betreft de wijze van het afhandelen van een planaanvraag, artikel 13;"},{"id":"e4","sourceId":"klip-amendment-decree-2014-01-17","passageId":"p-0e11d027dbcbdd76896ee526","versionId":"1232225","versionStart":"2016-01-01","quote":"3° in het eerste lid, 4°, worden de woorden \"de invoering ervan in het KLIP\" vervangen door de zinsnede \"een PMKL, het vaststellen en invoeren ervan na goedkeuring door de Vlaamse Regering, het onderhoud en het gebruik ervan in het KLIP;\";"},{"id":"e5","sourceId":"klip-amendment-decree-2014-01-17","passageId":"p-ab9a8a2c2f9c0a34f8dbf1f1","versionId":"1232235","versionStart":"2016-01-01","quote":"De Vlaamse Regering bepaalt voor elk artikel van dit decreet, of voor onderdelen ervan, de datum van inwerkingtreding."},{"id":"e6","sourceId":"klip-amendment-decree-2014-01-17","passageId":"p-1b96f3a95dd53294d54c5f8f","versionId":"1232226","versionStart":"2016-01-01","quote":"« § 1. Per planaanvraag die via het KLIP wordt ingediend, is de planaanvrager een retributie van 10 euro verschuldigd aan het AGIV."},{"id":"e7","sourceId":"klip-amendment-decree-2014-01-17","passageId":"p-1b96f3a95dd53294d54c5f8f","versionId":"1232226","versionStart":"2016-01-01","quote":"De Vlaamse Regering kan het bedrag van de retributie aanpassen of diversifiëren"}],"actor":{"text":"The Flemish Government, setting the entry into force of the KLIP amendment decree of 17 January 2014 on the basis of that decree's art. 13, which lets it set the date for each article or part of an article.","evidenceIds":["e3","e5"]},"action":{"text":"Puts the decree of 17 January 2014 amending the KLIP decree (handling of a plan request) into force.","evidenceIds":["e1"]},"exceptions":[{"text":"Art. 3, 3° of the amending decree enters into force on the date this government decree itself enters into force, not on 1 January 2016. Art. 3, 3° amends art. 4, first subparagraph, 4° of the KLIP decree so that the agency's task covers a PMKL, set and introduced after approval by the Flemish Government, its maintenance and its use in KLIP.","evidenceIds":["e2","e4"]}],"timing":[{"text":"1 January 2016 for the amending decree, except art. 3, 3°.","evidenceIds":["e1","e2"]}],"quantities":[{"text":"Context only, not a rule of this record: from 1 January 2016, art. 4 of the amending decree inserts a fee of EUR 10 per plan request submitted through KLIP, owed to the AGIV, which the Flemish Government may adjust or diversify; the fee rule is stated in lk-61c62134-3f52-4cb8-aa15-d9470b4ac6ad.","evidenceIds":["e1","e6","e7"]}],"limitations":["Source: Flemish Government decree of 6 June 2014 (delegation for approving IMKL and PMKL and entry into force of the KLIP amendment of 17 January 2014) as archived from Codex Vlaanderen open data. The archived Codex metadata give the Gazette publication date 6 October 2014 (BSDatum, numac 2014036672) and a document start date of 16 October 2014, and Codex dates arts. 2 and 3 (version 1252735 for art. 2) from 16 October 2014. These are publisher metadata: the copy holds no entry-into-force article of the government decree itself, and the Gazette text is not archived, so the commencement date of art. 3, 3° of the amending decree (16 October 2014 on the Codex reading) is not verified against the Gazette.","Follow-up 10 December 2026, corrected 24 December 2026: the amending decree of 17 January 2014 is archived (klip-amendment-decree-2014-01-17, Codex, Gazette 10 February 2014) and was read: art. 3, 3° (PMKL) is quoted above and art. 13 is the delegation the government decree uses. Codex's version dates show every article of the amending decree, art. 3 included, from 1 January 2016, but Codex's commentary on art. 3 (version 1232225) states that art. 3, 3° entered into force on 16 October 2014 (BVR 6 June 2014, B.S. 6 October 2014), and its commentary on art. 13 (version 1232235) states that the decree enters into force on 1 January 2016 except art. 3, 3° on 16 October 2014. That commentary is publisher metadata, not law, and is consistent with art. 2 of the government decree; the 16 October 2014 date remains unverified against the Gazette. The register (REG-21d350fa) records the KLIP decree's art. 8 in its version from 1 January 2016, consistent with this commencement.","Context, not part of this commencement rule: art. 4 of the amending decree, in force from 1 January 2016 under art. 2 of this government decree, inserts a fee of EUR 10 per plan request owed to the AGIV, which the Flemish Government may adjust or diversify (e6, e7). The fee rule, its diversification by the fee decree of 8 September 2017 and its indexation from 1 February 2026 are stated in lk-61c62134-3f52-4cb8-aa15-d9470b4ac6ad. The AGIV named in art. 4 is now 'het agentschap' in the current KLIP decree.","Historical commencement provision: it fixes a past date and creates no current duty by itself.","LR5 improvement 2026-12-24: the EUR 10 fee was removed from the title and kept in quantities only as marked context pointing to lk-61c62134-3f52-4cb8-aa15-d9470b4ac6ad, and the source notes now state the archived Codex Gazette date (6 October 2014) and Codex's commentary giving 16 October 2014 for art. 3, 3° (blind Opus initial reviews claude-w25-rev-a and claude-w25-rev-b, package lp-96303a61ae5de47dbd2799a0).","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, site, work or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."]}
```

## lk-26f3eedc-9c3d-4dd4-9bba-8ce15ab02b9a

- inputSha256: `ca978572f9b24ae15da40012f1aa3031087f92d07a723c38ce19f3af101c273b`
- dependencyDigests: `{}`
- passages: ores-gas-connection-regulation-2014/p-172fe6b82095732212ead192 (context), ores-gas-connection-regulation-2014/p-24afe0deb2d10f2ffdd56ce2 (cited), ores-gas-connection-regulation-2014/p-5123295a1a0360ac519c424f (context), ores-gas-connection-regulation-2014/p-01da4f17471b764394106792 (cited), ores-gas-connection-regulation-2014/p-58a6bc8b1d19e2083b736af4 (cited), ores-gas-connection-regulation-2014/p-c97651b46759f330a4fc97fa (context), ores-gas-connection-regulation-2014/p-1914116695af3a2bb4faed0b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-26f3eedc-9c3d-4dd4-9bba-8ce15ab02b9a","kind":"prohibition","title":"ORES gas connection regulation (2014), sections III.c.1 and III.c.5: the connection must not be exposed to harmful effects or contact with metals or products that may damage it, may not be used to earth an electrical installation, and may not be embedded (made inaccessible by objects or materials that cannot be moved without damage) without the GRD's agreement and then only if effectively protected; the wall penetration may be made by the URD or owner and must be sealed water- and gas-tight by them unless the GRD offers it; outside buildings in private land up to 1 m from the wall penetration the GRD may ask the URD to lay the connection pipe to its prescriptions or a waiting sleeve; the penetration may not be used for other pipes; the owner or URD provides free of charge a suitable space for meters where the GRD's installations serve only that building","jurisdiction":"BE-WAL","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-24afe0deb2d10f2ffdd56ce2","quote":"Le raccordement ne peut être soumis à aucun effet nuisible ni mis en contact avec un métal ou\nproduit risquant de provoquer sa détérioration. Il ne peut être utilisé pour la mise à la terre d'une\ninstallation électrique.\nLe raccordement ne peut être encastré à savoir être rendu inaccessible par des objets ou matériaux\nnon déplaçables sans être endommagés, sans l'accord du GRD et, dans ce cas, il doit être\nefficacement protégé."},{"id":"e2","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-58a6bc8b1d19e2083b736af4","quote":"La percée du mur de l'immeuble peut être confiée aux soins de l’URD ou du propriétaire de l'immeuble\nselon les dispositions du R.T. GAZ, et le cas échéant les indications du GRD.\nLa percée dans le mur doit être obturée soit par l’URD soit par le propriétaire de l'immeuble, de manière\nà la rendre étanche à l’eau et au gaz, sauf dans le cas où le GRD offre cette prestation."},{"id":"e3","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-58a6bc8b1d19e2083b736af4","quote":"En dehors des immeubles bâtis en domaine privé et jusqu’ y compris 1 mètre de la percée du mur, le\nGRD peut demander à l’URD la pose de la conduite de raccordement suivant les prescriptions du\nGRD ou la pose d’une gaine en attente pour placer la future conduite de raccordement.\nL'orifice de passage du branchement ne peut être utilisé pour d'autres canalisations."},{"id":"e4","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-01da4f17471b764394106792","quote":"L’obligation dans le chef du propriétaire ou de l’URD de mettre à disposition pareil local ou\nemplacement est gratuite pour le GRD si les installations du GRD ne desservent que l’immeuble\nconcerné ainsi que ses annexes éventuelles."}],"actor":{"text":"The URD or building owner and, in practice, the contractor building or renovating the building for them.","evidenceIds":["e1","e2"]},"action":{"text":"Must not expose the connection to harmful effects, use it for electrical earthing, or embed it without the GRD's agreement; seals the wall penetration water- and gas-tight unless the GRD does it; does not use the penetration for other pipes.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Embedding is allowed only with the GRD's agreement and with effective protection.","evidenceIds":["e1"]},{"text":"The wall penetration may be entrusted to the URD or owner under the R.T. Gaz and the GRD's indications.","evidenceIds":["e2"]},{"text":"Outside built areas in private land and up to and including 1 m from the wall penetration, the GRD may ask the URD to lay the connection pipe to its prescriptions or a waiting sleeve for the future pipe.","evidenceIds":["e3"]},{"text":"Providing a room or space for meters and connection equipment is free for the GRD where its installations serve only that building and its annexes.","evidenceIds":["e4"]}],"exceptions":[{"text":"The URD or owner need not seal the wall penetration where the GRD offers that service.","evidenceIds":["e2"]}],"quantities":[{"text":"Up to and including 1 m from the wall penetration.","evidenceIds":["e3"]}],"limitations":["Source: ORES 'Règlement de raccordement au réseau de distribution gaz' for connection capacity below 250 m³(n)/h, as approved by the CWaPE management committee on 24 April 2014 (erratum 16 May 2014), archived PDF SHA-256 6dceb5d8…; Poppler text extraction. These are distribution-system-operator connection conditions approved by the Walloon regulator, not legislation; they are subordinate to the Walloon gas technical regulation (R.T. Gaz, AGW of 12 July 2007), which prevails in case of conflict.","In-force status not verified: the regulation says it may be adapted at any time with CWaPE approval and that a new version published on the ORES website replaces it; whether ORES still applies this 2014 text on 9 December 2026, and whether the 2007 R.T. Gaz has since been replaced, was not checked.","'URD' (utilisateur du réseau de distribution) is the network user whose internal installation is connected, normally the building owner or occupant; a construction company is the URD only for its own premises and otherwise acts for the URD or owner, so the duties fall on the client unless the contract transfers them.","p-01da4f17471b764394106792 is a context passage. The GRD's own technical prescriptions referred to are not archived.","For Flie: a gas-connection preparation task (sleeve, wall penetration, sealing) could be planned on a work order with the GRD's prescriptions attached by the company.","LR5 improvement 2026-12-24: split into lk-82265e82-499a-4045-a6e5-d0856527f986 (III.c.1 protection of the connection); lk-a22e6ca1-4775-4ee9-96bf-81eb9bc1ef27 (III.c.5 wall penetration and sealing, no other pipes); lk-f153d0db-b2f8-4ee4-945d-3de284759e13 (III.c.5 GRD request to lay the pipe or a waiting sleeve up to 1 m); lk-4f827445-cfa9-46ce-909d-e12d940fecfd (III.c.5 meter room or space, free where the GRD serves only that building). This record keeps its original meaning and history and is no longer the record to cite.","Research proposition only (PROPOSED, review null): not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"lifecycle":{"state":"SPLIT","reason":"Compound record joining independently amendable rules with different actors or triggers; two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-96303a61ae5de47dbd2799a0) asked for a split. Original meaning and history are kept.","successorIds":["lk-82265e82-499a-4045-a6e5-d0856527f986","lk-a22e6ca1-4775-4ee9-96bf-81eb9bc1ef27","lk-f153d0db-b2f8-4ee4-945d-3de284759e13","lk-4f827445-cfa9-46ce-909d-e12d940fecfd"]}}
```

## lk-2faff152-1a7f-4165-8de7-2af3f6c5534e

- inputSha256: `55078f1b9977b65a51282b2fc429931c9aa1375a62e65eeb6d06f338f9cdbb12`
- dependencyDigests: `{}`
- passages: ores-gas-connection-regulation-2014/p-01da4f17471b764394106792 (context), ores-gas-connection-regulation-2014/p-58a6bc8b1d19e2083b736af4 (cited), ores-gas-connection-regulation-2014/p-c97651b46759f330a4fc97fa (cited), ores-gas-connection-regulation-2014/p-ff3a578d47db1e14c5b70071 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2faff152-1a7f-4165-8de7-2af3f6c5534e","kind":"obligation","title":"ORES gas connection regulation (2014), section III.c.6: before the connection is put into service the URD must conclude a supply contract with a supplier licensed in Wallonia, who registers it in the GRD's access register (move-in); subject notably to the other provisions of sections III and VIII, a connection is commissioned only after that registration; the GRD gives the access point an EAN code and an access point concerns only one URD; where several suppliers serve one access point the designation lasts at least three months","jurisdiction":"BE-WAL","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-58a6bc8b1d19e2083b736af4","quote":"Avant la mise en service du raccordement, l’URD a l’obligation de conclure un contrat de fourniture avec\nun Fournisseur titulaire d’une licence en Région wallonne. Le Fournisseur l’enregistre informatiquement\ndans le registre d’accès du GRD (Move-in)."},{"id":"e2","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-58a6bc8b1d19e2083b736af4","quote":"Sous réserve des dispositions reprises notamment sous le\nprésent article III. et sous l’article VIII, un raccordement n’est mis en service qu’après l’enregistrement\ndu Fournisseur de l’URD dans le registre d’accès tenu par le GRD."},{"id":"e3","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-58a6bc8b1d19e2083b736af4","quote":"Le GRD attribue un code EAN au point d’accès. Un point d’accès ne peut concerner qu’un seul URD."},{"id":"e4","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-c97651b46759f330a4fc97fa","quote":"La désignation du ou des fournisseurs doit avoir une durée minimale de 3 mois."}],"actor":{"text":"The URD of a new connection (for a new build, the client; a contractor where it needs gas on its own site connection).","evidenceIds":["e1"]},"action":{"text":"Concludes a supply contract with a supplier licensed in Wallonia before the connection is put into service; the supplier registers it in the GRD's access register.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Subject notably to the other provisions of section III (for example the conformity certificate of III.c.3) and of section VIII, the connection is commissioned only after the supplier is registered in the access register held by the GRD.","evidenceIds":["e2"]},{"text":"The GRD assigns an EAN code to the access point; one access point concerns one URD only.","evidenceIds":["e3"]}],"timing":[{"text":"The supply contract must exist before commissioning; a designation of supplier(s) lasts at least three months.","evidenceIds":["e1","e4"]}],"limitations":["Source: ORES 'Règlement de raccordement au réseau de distribution gaz' for connection capacity below 250 m³(n)/h, as approved by the CWaPE management committee on 24 April 2014 (erratum 16 May 2014), archived PDF SHA-256 6dceb5d8…; Poppler text extraction. These are distribution-system-operator connection conditions approved by the Walloon regulator, not legislation; they are subordinate to the Walloon gas technical regulation (R.T. Gaz, AGW of 12 July 2007), which prevails in case of conflict.","In-force status not verified: the regulation says it may be adapted at any time with CWaPE approval and that a new version published on the ORES website replaces it; whether ORES still applies this 2014 text on 9 December 2026, and whether the 2007 R.T. Gaz has since been replaced, was not checked.","'URD' (utilisateur du réseau de distribution) is the network user whose internal installation is connected, normally the building owner or occupant; a construction company is the URD only for its own premises and otherwise acts for the URD or owner, so the duties fall on the client unless the contract transfers them.","The three-month minimum is stated in the context of several suppliers for one access point; whether it applies generally was not determined.","For Flie: a new-build handover checklist could include 'EAN and supply contract arranged by client' as company-entered status; Flie must not register supply.","LR5 improvement 2026-12-24: split into lk-de1412bd-0bdf-41b9-88a5-440a164eca17 (supply contract before commissioning); lk-bd3fb364-fd9b-4d29-a2b1-b7217177db14 (several suppliers for one access point, measured flow only, three-month designation). This record keeps its original meaning and history and is no longer the record to cite.","Research proposition reviewed by Opus against the saved texts, not validated: not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"lifecycle":{"state":"SPLIT","reason":"Compound record joining the URD's supply-contract duty before commissioning with GRD-side EAN rules and the multi-supplier arrangement, whose measured-flow condition was omitted; the blind Opus initial review claude-w25-rev-a asked for a split and claude-w25-rev-b noted the same atomicity point as minor (package lp-96303a61ae5de47dbd2799a0). Original meaning and history are kept.","successorIds":["lk-de1412bd-0bdf-41b9-88a5-440a164eca17","lk-bd3fb364-fd9b-4d29-a2b1-b7217177db14"]}}
```

## lk-4110802e-d69f-46a6-8c7e-223eb57b7be2

- inputSha256: `d6d6d9315f8383869a02c9f2ac51f175ea7e3f41f8c573bfa9d1ad5a29b459bc`
- dependencyDigests: `{}`
- passages: ores-gas-connection-regulation-2014/p-48d5d9316f031b5fc9717540 (context), ores-gas-connection-regulation-2014/p-30601f05a5444b8100abacbe (cited), ores-gas-connection-regulation-2014/p-3b4f7d75ce1f7df4ec20826b (cited), ores-gas-connection-regulation-2014/p-d8a7e5958731ad1f466a1df2 (cited), ores-gas-connection-regulation-2014/p-e0f4a23340793d413e2bf6c8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4110802e-d69f-46a6-8c7e-223eb57b7be2","kind":"obligation","title":"ORES gas connection regulation (2014), section IV.k: the URD ensures easy access at any time to its installations and the connection, including the meter, for the GRD, even on a verbal request; if the GRD cannot access an installation it charges the resulting costs to the URD or owner; the URD consults the GRD and follows its advice on works or constructions in the immediate vicinity of the pipes and bears the costs of resulting connection changes; changes in or to the room containing the connection that affect its accessibility or visibility may be made only in consultation with the GRD, and the connection must always remain inspectable; if the connection becomes inaccessible for reasons attributable to the owner or URD, the GRD may interrupt access after formal notice","jurisdiction":"BE-WAL","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-30601f05a5444b8100abacbe","quote":"L’URD s’engage à assurer l’accès aisé, à tout moment, à ses installations et au raccordement (en ce\ncompris le dispositif de comptage) au profit du GRD et de ses préposés, même sur simple demande\nverbale"},{"id":"e2","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-30601f05a5444b8100abacbe","quote":"Si, pour une raison quelconque, le GRD ne peut accéder à une installation afin d’y exécuter une\nintervention, il facturera directement à l’URD ou au propriétaire de l’immeuble concerné tous les coûts\nrelatifs à la couverture du préjudice qui en découle."},{"id":"e3","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-30601f05a5444b8100abacbe","quote":"l’URD est tenu de consulter le GRD et de suivre son avis au sujet de travaux\nou de construction(s) qui devraient être effectués à proximité immédiate des canalisations afin de\ntrouver une solution acceptable pour les deux Parties en ce qui concerne la sécurité et le bon"},{"id":"e4","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-3b4f7d75ce1f7df4ec20826b","quote":"fonctionnement du raccordement. L’URD s’engage à supporter les coûts afférant à ces modifications\ndu raccordement."},{"id":"e5","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-3b4f7d75ce1f7df4ec20826b","quote":"Si, pour des raisons imputables au propriétaire du fonds ou à l’URD, la partie du raccordement ou des\ninstallations sises sur son terrain devient inaccessible, le GRD peut, après mise en demeure du\npropriétaire ou de l’URD, interrompre l’accès."},{"id":"e6","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-d8a7e5958731ad1f466a1df2","quote":"Toute modification dans ou au local dans lequel se trouve, même partiellement, le raccordement, qui\na un effet sur l’accessibilité ou la visibilité du raccordement, ne peut être exécutée qu’en concertation\navec le GRD.\nUne surveillance du raccordement doit toujours être possible."}],"actor":{"text":"The URD (and, for works, the owner or contractor acting for it).","evidenceIds":["e1","e3"]},"action":{"text":"Keeps the installations, connection and meter easily accessible to the GRD at any time; consults the GRD and follows its advice on works or constructions in the immediate vicinity of the pipes; makes changes in or to the connection room that affect its accessibility or visibility only in consultation with the GRD.","evidenceIds":["e1","e3","e4","e6"]},"conditions":[{"text":"The connection must always remain inspectable.","evidenceIds":["e6"]}],"timing":[{"text":"If the connection on the land becomes inaccessible for reasons attributable to the owner or URD, the GRD may interrupt access after formal notice.","evidenceIds":["e5"]}],"quantities":[{"text":"The URD bears the costs of connection changes resulting from works or constructions near the pipes.","evidenceIds":["e4"]},{"text":"If the GRD cannot access an installation to intervene, it charges all resulting costs to the URD or owner.","evidenceIds":["e2"]}],"limitations":["Source: ORES 'Règlement de raccordement au réseau de distribution gaz' for connection capacity below 250 m³(n)/h, as approved by the CWaPE management committee on 24 April 2014 (erratum 16 May 2014), archived PDF SHA-256 6dceb5d8…; Poppler text extraction. These are distribution-system-operator connection conditions approved by the Walloon regulator, not legislation; they are subordinate to the Walloon gas technical regulation (R.T. Gaz, AGW of 12 July 2007), which prevails in case of conflict.","In-force status not verified: the regulation says it may be adapted at any time with CWaPE approval and that a new version published on the ORES website replaces it; whether ORES still applies this 2014 text on 9 December 2026, and whether the 2007 R.T. Gaz has since been replaced, was not checked.","'URD' (utilisateur du réseau de distribution) is the network user whose internal installation is connected, normally the building owner or occupant; a construction company is the URD only for its own premises and otherwise acts for the URD or owner, so the duties fall on the client unless the contract transfers them.","Access by the GRD without notice on serious suspicion of fraud (p-d8a7e5958731ad1f466a1df2) was read and not claimed.","For Flie: interior renovation (boxing in a meter, tiling a meter room, extensions over a service pipe) could carry a reminder that the GRD must be consulted; Flie must not decide that a change affects accessibility.","LR5 improvement 2026-12-24: split into lk-79adeec6-10f4-49f1-a575-19782ab48daa (access duty and cost of a failed access); lk-3e4e9036-e2c9-4c4c-b0e7-c09a2a156fc3 (consultation on works near the pipes); lk-3878be20-9e02-496e-98b7-f290f1eb4c52 (changes to the connection room only in consultation); lk-24d45954-c25a-43be-bd55-89469102e827 (interruption of access after formal notice). This record keeps its original meaning and history and is no longer the record to cite.","Research proposition only (PROPOSED, review null): not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"lifecycle":{"state":"SPLIT","reason":"Compound record joining independently amendable rules with different actors or triggers; two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-96303a61ae5de47dbd2799a0) asked for a split. Original meaning and history are kept.","successorIds":["lk-79adeec6-10f4-49f1-a575-19782ab48daa","lk-3e4e9036-e2c9-4c4c-b0e7-c09a2a156fc3","lk-3878be20-9e02-496e-98b7-f290f1eb4c52","lk-24d45954-c25a-43be-bd55-89469102e827"]}}
```

## lk-44f0ad79-23d1-47c3-bf86-bcb4ab9a50b3

- inputSha256: `104f8dc88242c526938541890fd803c13668de306da9313ec269bda48a39cc26`
- dependencyDigests: `{}`
- passages: ores-gas-connection-regulation-2014/p-b6100e79692c5415cc8ad4e2 (context), ores-gas-connection-regulation-2014/p-6960a1cbd78d5d3a2991f1ec (cited), ores-gas-connection-regulation-2014/p-2b1a42446c288b18d374092c (cited), ores-gas-connection-regulation-2014/p-a8fc55b9227d923639ae1752 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-44f0ad79-23d1-47c3-bf86-bcb4ab9a50b3","kind":"financial","title":"ORES gas connection regulation (2014), sections IX.a-IX.c: unless the offer provides otherwise the URD or its agent pays the full offer amount before the connection works; except where payment equals the order, the connection is put or kept into service only after full payment of the related invoices; other GRD invoices are payable within 15 days of receipt; if the URD cancels a work request it owes the GRD's internal and external costs with a minimum of 5% of the offer; invoicing is based on the offer plus any supplements; renewal of an end-of-life connection (GRD's part) is in the transport tariff unless used to reinforce or reroute at the URD's request","jurisdiction":"BE-WAL","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-6960a1cbd78d5d3a2991f1ec","quote":"A défaut de modalités particulières prévues dans l’offre, l’URD ou son mandataire s’engage à verser\nla totalité du montant prévu dans l’offre avant réalisation des travaux de raccordement."},{"id":"e2","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-6960a1cbd78d5d3a2991f1ec","quote":"Sauf lorsque le paiement du raccordement équivaut commande d’un raccordement, le raccordement"},{"id":"e3","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-2b1a42446c288b18d374092c","quote":"ne pourra être mis en service ou maintenu en service qu’après le paiement intégral des factures y\nafférentes.\nToute facture du GRD autre que celle concernant le raccordement doit être payée dans les 15 jours à\ndater de la date de sa réception."},{"id":"e4","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-6960a1cbd78d5d3a2991f1ec","quote":"En cas d’annulation d’une demande de travail par l’URD, celui-ci est néanmoins redevable des frais\ninternes et externes engagés par le GRD avec un minimum de 5 % du montant de l’offre."},{"id":"e5","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-6960a1cbd78d5d3a2991f1ec","quote":"La facturation est établie sur base du montant de l’offre et des suppléments éventuels et est envoyée\nà l’URD ou son mandataire."},{"id":"e6","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-6960a1cbd78d5d3a2991f1ec","quote":"les coûts du renouvellement d’un raccordement arrivé en fin de vie sont également compris dans le\ntarif d’acheminement - en ce qui concerne la partie dont le GRD est propriétaire - pour autant que ce\nremplacement ne soit pas prétexte à un renforcement ni à une modification du tracé de raccordement\ndemandé par l’URD. Si tel était le cas, une intervention serait facturée à l’URD."}],"actor":{"text":"The URD or its agent (mandataire), for example a contractor ordering the connection on the client's behalf.","evidenceIds":["e1"]},"action":{"text":"Pays the full offer amount before the connection works, unless the offer says otherwise.","evidenceIds":["e1"]},"conditions":[{"text":"Except where payment equals the order, the connection is put or kept in service only after full payment of the related invoices.","evidenceIds":["e2","e3"]},{"text":"Invoicing is based on the offer amount plus any supplements and is sent to the URD or its agent.","evidenceIds":["e5"]}],"exceptions":[{"text":"Renewal of an end-of-life connection (GRD-owned part) is covered by the transport tariff, unless it serves as a pretext for a reinforcement or route change requested by the URD; in that case a contribution ('une intervention') is invoiced to the URD.","evidenceIds":["e6"]}],"timing":[{"text":"Other GRD invoices are payable within 15 days of receipt.","evidenceIds":["e3"]}],"quantities":[{"text":"Cancellation of a work request: the GRD's internal and external costs, at least 5% of the offer amount (a credit note follows).","evidenceIds":["e4"]}],"limitations":["Source: ORES 'Règlement de raccordement au réseau de distribution gaz' for connection capacity below 250 m³(n)/h, as approved by the CWaPE management committee on 24 April 2014 (erratum 16 May 2014), archived PDF SHA-256 6dceb5d8…; Poppler text extraction. These are distribution-system-operator connection conditions approved by the Walloon regulator, not legislation; they are subordinate to the Walloon gas technical regulation (R.T. Gaz, AGW of 12 July 2007), which prevails in case of conflict.","In-force status not verified: the regulation says it may be adapted at any time with CWaPE approval and that a new version published on the ORES website replaces it; whether ORES still applies this 2014 text on 9 December 2026, and whether the 2007 R.T. Gaz has since been replaced, was not checked.","'URD' (utilisateur du réseau de distribution) is the network user whose internal installation is connected, normally the building owner or occupant; a construction company is the URD only for its own premises and otherwise acts for the URD or owner, so the duties fall on the client unless the contract transfers them.","Extraction: the PDF has no article numbers; from PDF page 25 on, the passages are mechanically labelled 'Art. 25quinquies § 4' because the reproduced decree articles precede them. Section references (III.c.3 etc.) are the document's own headings.","Tariffs: the archived text (IX.a) refers to tariffs approved or imposed by the CREG under the Royal Decree of 2 September 2008; which authority sets gas distribution tariffs in December 2026 is not stated in the archived sources, and the amounts are not in this source.","For Flie: an office task 'connection offer paid' before the planned connection date could be tracked as company data; the 5% cancellation minimum is useful when a client postpones a project.","LR5 improvement 2026-12-24: split into lk-e5bdcf77-0247-44fe-8948-1ea7d97fdab5 (prepayment of the offer and commissioning after full payment); lk-adb7c69b-6ce6-4d6f-bad5-b9b3b8477e4d (15-day term for other GRD invoices); lk-3325cb6d-0474-49f0-9d3f-7dcb790803c3 (cancellation charge of at least 5%); lk-b5cdabd4-75a3-4ff2-94ce-05bf964227f4 (end-of-life renewal within the tariff). This record keeps its original meaning and history and is no longer the record to cite.","Research proposition reviewed by Opus against the saved texts, not validated: not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"lifecycle":{"state":"SPLIT","reason":"Compound record joining independently amendable rules with different actors or triggers; two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-96303a61ae5de47dbd2799a0) asked for a split. Original meaning and history are kept.","successorIds":["lk-e5bdcf77-0247-44fe-8948-1ea7d97fdab5","lk-adb7c69b-6ce6-4d6f-bad5-b9b3b8477e4d","lk-3325cb6d-0474-49f0-9d3f-7dcb790803c3","lk-b5cdabd4-75a3-4ff2-94ce-05bf964227f4"]}}
```

## lk-61c62134-3f52-4cb8-aa15-d9470b4ac6ad

- inputSha256: `3dfe04aa6ea294c1499f1a909f42054baf4df22b94077ca8f4f4df12d7a159cb`
- dependencyDigests: `{}`
- passages: klip-fee-decree-2017/p-cdd2f38406cc4d384dc499ba (context), klip-fee-decree-2017/p-7ba42d4895f00703105b50d7 (cited), klip-fee-decree-2017/p-6f93ff5e6ddb81cc62229803 (context), klip-fee-decree-2017/p-ebd31c70529b645641435535 (cited), klip-fee-decree-2017/p-ce4a3105d9fc7ac8b04ed4a3 (cited), klip-fee-decree-2017/p-bc299b641db6edae23fe7011 (cited), flemish-klip-decree-2008/p-360d849d67e2c853a928d4f2 (context), flemish-klip-decree-2008/p-a6bff9ea39f2525e70793d32 (cited), flemish-klip-decree-2008/p-b28d94bda027d27dcda66b7c (context), klip-fee-decree-2017/p-73baaf9b2eb23a05f9a4aa21 (cited), klip-amendment-decree-2014-01-17/p-0e11d027dbcbdd76896ee526 (context), klip-amendment-decree-2014-01-17/p-1b96f3a95dd53294d54c5f8f (cited), klip-amendment-decree-2014-01-17/p-cc6ce89586378b3f9328ae2f (context), flemish-gipod-klip-amendment-decree-2026-01-30/p-8d5658dbca37d468bb57da7a (context), flemish-gipod-klip-amendment-decree-2026-01-30/p-b81d32dcfc1e1ced4e7cf3f8 (cited), flemish-gipod-klip-amendment-decree-2026-01-30/p-b14677bf6c033592689fcdd9 (cited), flemish-gipod-klip-amendment-decree-2026-01-30/p-5e1295051e5331fdf89b09b5 (context), flemish-gipod-klip-amendment-decree-2026-01-30/p-971a6d55b1076d174c45ac60 (context), flemish-gipod-klip-amendment-decree-2026-01-30/p-fc37b7b2fbb6a624608a8adb (cited), flemish-gipod-klip-amendment-decree-2026-01-30/p-ecfe14413a6262a88d89394c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-61c62134-3f52-4cb8-aa15-d9470b4ac6ad","kind":"financial","title":"KLIP decree art. 5, § 1 and KLIP fee decree of 8 September 2017: the plan-request fee is EUR 10 per request (KLIP decree, from 1 January 2016), diversified by the fee decree from 1 January 2018 to EUR 5 for a zone of at most 200 m² (the minister may set it between EUR 5 and 8) and EUR 5 extra for vector data; art. 3/1 (version from 1 February 2026) indexes these amounts every year from 1 February 2026 with the consumer price index (base November 2017; new index of the second month before the month the indexed fee takes effect), rounded up to the next ten cents; no indexed amounts are collected for the period before 1 February 2026","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"klip-fee-decree-2017","passageId":"p-7ba42d4895f00703105b50d7","versionId":"1538510","versionStart":"2026-02-01","quote":"De bedragen, vermeld in artikel 5, §1, eerste lid, van het KLIP-decreet van 14 maart 2008 en artikel 1, 2 en 3 van dit besluit, zijn gekoppeld aan de schommelingen van het indexcijfer en worden berekend met de volgende formule: geïndexeerd tarief = retributie x nieuw indexcijfer/basisindexcijfer waarbij:"},{"id":"e2","sourceId":"klip-fee-decree-2017","passageId":"p-7ba42d4895f00703105b50d7","versionId":"1538510","versionStart":"2026-02-01","quote":"1° basisindexcijfer: het indexcijfer van de consumptieprijzen van de maand november 2017;"},{"id":"e3","sourceId":"klip-fee-decree-2017","passageId":"p-7ba42d4895f00703105b50d7","versionId":"1538510","versionStart":"2026-02-01","quote":"2° nieuw indexcijfer: het indexcijfer van de consumptieprijzen van de tweede maand voor de maand waarin de geïndexeerde retributie ingaat;"},{"id":"e4","sourceId":"klip-fee-decree-2017","passageId":"p-7ba42d4895f00703105b50d7","versionId":"1538510","versionStart":"2026-02-01","quote":"Het bedrag van de retributie wordt vanaf 1 februari 2026 jaarlijks geïndexeerd."},{"id":"e5","sourceId":"klip-fee-decree-2017","passageId":"p-7ba42d4895f00703105b50d7","versionId":"1538510","versionStart":"2026-02-01","quote":"Het bedrag na de indexering wordt afgerond naar de hogere tien cent."},{"id":"e6","sourceId":"klip-fee-decree-2017","passageId":"p-7ba42d4895f00703105b50d7","versionId":"1538510","versionStart":"2026-02-01","quote":"Voor de periode voor 1 februari 2026 worden geen bedragen ingevorderd die conform dit artikel worden geïndexeerd."},{"id":"e7","sourceId":"klip-fee-decree-2017","passageId":"p-ebd31c70529b645641435535","versionId":"1323828","versionStart":"2018-01-01","quote":"De retributie, vermeld in artikel 5, § 1, eerste lid, van het KLIP-decreet van 14 maart 2008, bedraagt 5 euro als de planaanvraagzone niet groter is dan 200 m²."},{"id":"e8","sourceId":"klip-fee-decree-2017","passageId":"p-ce4a3105d9fc7ac8b04ed4a3","versionId":"1323829","versionStart":"2018-01-01","quote":"Een professionele planaanvrager kan in zijn planaanvraag aangeven dat hij ook plandata in vectorformaat wil ontvangen, waarvoor hij een bijkomende retributie van 5 euro verschuldigd is."},{"id":"e9","sourceId":"flemish-klip-decree-2008","passageId":"p-a6bff9ea39f2525e70793d32","versionId":"1461192","versionStart":"2024-01-01","quote":"§ 1. Per planaanvraag die via het KLIP wordt ingediend, is de planaanvrager een retributie van 10 euro verschuldigd aan het agentschap."},{"id":"e10","sourceId":"flemish-klip-decree-2008","passageId":"p-a6bff9ea39f2525e70793d32","versionId":"1461192","versionStart":"2024-01-01","quote":"De Vlaamse Regering kan het bedrag van de retributie aanpassen of diversifiëren"},{"id":"e11","sourceId":"klip-fee-decree-2017","passageId":"p-bc299b641db6edae23fe7011","versionId":"1323830","versionStart":"2018-01-01","quote":"Voor het bedrag, vermeld in artikel 1, worden de minimum- en maximumgrenzen vastgesteld op respectievelijk 5 en 8 euro als de planaanvraagzone niet groter is dan 200 m². Voor het bedrag, vermeld in artikel 2, worden de minimum- en maximumgrenzen vastgesteld op respectievelijk 5 en 30 euro."},{"id":"e12","sourceId":"klip-fee-decree-2017","passageId":"p-73baaf9b2eb23a05f9a4aa21","versionId":"1323831","versionStart":"2018-01-01","quote":"Dit besluit treedt in werking op 1 januari 2018."},{"id":"e13","sourceId":"klip-amendment-decree-2014-01-17","passageId":"p-1b96f3a95dd53294d54c5f8f","versionId":"1232226","versionStart":"2016-01-01","quote":"« § 1. Per planaanvraag die via het KLIP wordt ingediend, is de planaanvrager een retributie van 10 euro verschuldigd aan het AGIV."},{"id":"e14","sourceId":"flemish-gipod-klip-amendment-decree-2026-01-30","passageId":"p-b81d32dcfc1e1ced4e7cf3f8","quote":"wordt een artikel 3/1 ingevoegd, dat luidt als volgt"},{"id":"e15","sourceId":"flemish-gipod-klip-amendment-decree-2026-01-30","passageId":"p-b14677bf6c033592689fcdd9","quote":"Art. 3. Artikel 2 van dit besluit treedt in werking op 1 februari 2026."},{"id":"e16","sourceId":"flemish-gipod-klip-amendment-decree-2026-01-30","passageId":"p-fc37b7b2fbb6a624608a8adb","quote":"Publicatie: 5 februari 2026"}],"actor":{"text":"Whoever submits a plan request through KLIP and owes the fee (retributie), including a professional plan requester who also asks for vector plan data.","evidenceIds":["e7","e8","e9"]},"action":{"text":"Pays the fee in its indexed amount: indexed fee = fee x new index / base index.","evidenceIds":["e1"]},"conditions":[{"text":"The base index is the consumer price index of November 2017; the new index is that of the second month before the month in which the indexed fee takes effect.","evidenceIds":["e2","e3"]}],"exceptions":[{"text":"No amounts indexed under this article are collected for the period before 1 February 2026.","evidenceIds":["e6"]}],"timing":[{"text":"The EUR 10 per request applies from 1 January 2016 (inserted by art. 4 of the decree of 17 January 2014; the current wording, with 'het agentschap', is the Codex version from 1 January 2024); the fee decree's amounts apply from 1 January 2018.","evidenceIds":["e9","e12","e13"]},{"text":"Yearly indexation from 1 February 2026; art. 3/1 was inserted by art. 2 of the Flemish Government decree of 30 January 2026, which its art. 3 puts into force on 1 February 2026 (published 5 February 2026, so with retroactive effect).","evidenceIds":["e4","e14","e15","e16"]}],"quantities":[{"text":"Base amount in the KLIP decree: EUR 10 per plan request, which the Flemish Government may adjust or diversify.","evidenceIds":["e9","e10"]},{"text":"Diversified amounts in the fee decree: EUR 5 for a plan-request zone of at most 200 m² (art. 1) and EUR 5 extra for vector plan data (art. 2); the minister may adjust them within EUR 5 to 8 (art. 1) and EUR 5 to 30 (art. 2); indexed amounts are rounded up to the next ten cents.","evidenceIds":["e5","e7","e8","e11"]}],"limitations":["Source: Flemish Government decree of 8 September 2017 on the fee for a KLIP plan request, as archived from Codex Vlaanderen open data; art. 3/1 is the version 1538510 dated from 1 February 2026, arts. 1 to 4 are dated from 1 January 2018. The amending Flemish Government decree of 30 January 2026 is archived (flemish-gipod-klip-amendment-decree-2026-01-30, Justel text) and was read on 24 December 2026: its art. 2 inserts art. 3/1 with the wording quoted here, and its art. 3 puts art. 2 into force on 1 February 2026, a binding provision and not only a Codex date; Justel gives publication on 5 February 2026 and a general entry into force on 15 February 2026, which art. 3 overrides for art. 2. That amending act is stated in lk-5dc39719-ed92-4826-8c79-07ef5a2af5be. The Gazette texts were not read.","Follow-up 10 December 2026: KLIP decree art. 5, § 1 (flemish-klip-decree-2008, version 1461192 from 1 January 2024) and the amending decree of 17 January 2014 (klip-amendment-decree-2014-01-17, art. 4, Codex from 1 January 2016) are now read. The EUR 10 is the decree's base amount since 1 January 2016; the Codex version from 1 January 2024 comes from the decree of 2 December 2022 (Datanutsbedrijf), which changed who the fee is owed to, not the amount. The EUR 5 of the fee decree is the diversified amount for small zones. Reading, not stated in the texts: a zone larger than 200 m² has no amount of its own in the fee decree, so the base EUR 10 applies to it. This settles the batch's open point on EUR 5 against EUR 10; it was not a conflict between sources.","Second opinion 10 December 2026: the body the fee is owed to changed three times and the amount never did. The saved texts show 'AGIV' in the amending decree of 17 January 2014 and 'het agentschap' in the version from 1 January 2024, and the preamble of the fee decree names an amendment of art. 5 by the Flemish Government decree of 18 March 2016. Codex's list of amending provisions for version 1461192 (consulted on 10 December 2026; the amending texts are not archived) gives the steps: 'AGIV' became the Eigen Vermogen Informatie Vlaanderen from 1 January 2016 (Flemish Government decree of 18 March 2016, art. 12), that became the Eigen Vermogen Digitaal Vlaanderen from 10 May 2021 (decree of 2 April 2021, art. 22), and that became 'het agentschap' from 1 January 2024 (decree of 2 December 2022, art. 32). The 2024 version therefore did not replace 'AGIV' directly. The versions of art. 5 between 1 January 2016 and 31 December 2023 are not in the saved copy.","The current indexed amounts are not in the source, and the index figures are not archived; no amount is computed here. Whether the minister adjusted the amounts under art. 3 is not known.","Flie does not pay KLIP fees; the claim matters only for showing a company the cost basis of plan requests.","Atomicity: the base fee, its diversification, the ministerial bounds and the indexation come from three instruments with different dates and could each change on its own; they are kept together because the amount owed needs all of them, and the base fee's commencement is in lk-200e6aa6-6207-4c0b-81c9-f712880c39dc and the indexation act in lk-5dc39719-ed92-4826-8c79-07ef5a2af5be.","LR5 improvement 2026-12-24: the commencement of art. 3/1 on 1 February 2026 now rests on art. 3 of the amending decree of 30 January 2026 (e14 to e16), which was read; the non-split is explained (blind Opus initial reviews claude-w25-rev-a and claude-w25-rev-b, package lp-96303a61ae5de47dbd2799a0).","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, site, work or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."]}
```

## lk-77eba064-8a55-49b9-bd5f-371e62b8cabf

- inputSha256: `2dd48bc849973768aeb1c8c62d96c8836fde9a026e324ae135fd07ad5327f161`
- dependencyDigests: `{}`
- passages: ores-gas-connection-regulation-2014/p-c5d4c5c2af0631f5aeed6dbb (context), ores-gas-connection-regulation-2014/p-d0d127b90871b35f057e8c1f (cited), ores-gas-connection-regulation-2014/p-5fda2126b1a9fa6c68cbafa4 (cited), ores-gas-connection-regulation-2014/p-172fe6b82095732212ead192 (cited), ores-gas-connection-regulation-2014/p-24afe0deb2d10f2ffdd56ce2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-77eba064-8a55-49b9-bd5f-371e62b8cabf","kind":"obligation","title":"ORES gas connection regulation (2014), section III.b: the meter is supplied, installed and owned by the GRD; in new buildings or buildings undergoing major renovation within the meaning of art. 26 § 3 of the Walloon gas decree that are occupied by several URDs, meters are individual (unless derogations under art. 26 § 3) and grouped, save exceptions; the meter room must meet legal rules, standards and prescriptions and stay dry, ventilated and unobstructed; the URD or owner keeps the seals and reports damage or anomalies to the GRD promptly; where the building is not near the public-domain boundary the GRD may, in compliance with arts. 61 § 1 and 95 § 4 of the R.T. Gaz, have the meter placed in an outside cabinet at the boundary at the URD's or owner's cost","jurisdiction":"BE-WAL","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-d0d127b90871b35f057e8c1f","quote":"Le volume de gaz prélevé est enregistré par un dispositif de comptage, conforme aux exigences\nimposées par les directives européennes et la législation belge transposant ces directives, qui est fourni\net installé par le GRD qui en fixe les caractéristiques et en a la propriété."},{"id":"e2","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-d0d127b90871b35f057e8c1f","quote":"Dans\nles immeubles neufs ou faisant l’objet de travaux de rénovation importants tels que définis par l’article\n26, §3 du décret et qui sont occupés par plusieurs URD, les dispositifs de comptage sont"},{"id":"e3","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-5fda2126b1a9fa6c68cbafa4","quote":"individualisés sauf dérogations visées à l’article 26 § 3 du Décret et placés groupés, sauf exceptions.\nLe local dans lequel le dispositif de comptage est installé doit respecter les dispositions légales,\nnormes et prescriptions.\nL'endroit dans lequel le dispositif de comptage et le raccordement sont installés, doit rester sec, aéré,\nne pas être encombré de manière telle que cela rendrait l’accès aux installations dangereux ou\ndifficile."},{"id":"e4","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-5fda2126b1a9fa6c68cbafa4","quote":"L’URD ou le propriétaire de l'immeuble a la garde des scellés placés sur le dispositif de comptage. Il\navise le GRD dans le plus bref délai de toutes dégradations ou anomalies qu'il constaterait."},{"id":"e5","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-5fda2126b1a9fa6c68cbafa4","quote":"Si l’immeuble desservi par le branchement ne se situe pas à proximité immédiate de la limite avec le"},{"id":"e6","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-172fe6b82095732212ead192","quote":"domaine public, le GRD peut, dans le respect des articles 61, §1 et 95, §4 du R.T. Gaz, faire placer\nle dispositif de comptage à la limite du domaine public, dans un abri extérieur à ériger selon des\nmodalités convenues contractuellement entre le GRD et l’URD, par les soins et selon les tarifs\napplicables du GRD à charge de l’URD ou du propriétaire de l'immeuble qui en assurera l'entretien."}],"actor":{"text":"The URD or building owner (in a new or majorly renovated multi-occupancy building, in practice the developer or builder preparing the meter room) and ORES as GRD.","evidenceIds":["e2","e4"]},"action":{"text":"Provides a meter location that is legally compliant, dry, ventilated and unobstructed; in new or majorly renovated multi-user buildings plans individual, grouped meters; keeps the meter seals and reports damage or anomalies to the GRD promptly.","evidenceIds":["e2","e3","e4"]},"conditions":[{"text":"The meter is supplied and installed by the GRD, which fixes its characteristics and owns it.","evidenceIds":["e1"]},{"text":"Individual grouped meters apply to new buildings or buildings undergoing major renovation within the meaning of art. 26 § 3 of the decree and occupied by several URDs, save derogations under that article and exceptions.","evidenceIds":["e2","e3"]}],"exceptions":[{"text":"If the building is not in the immediate vicinity of the public-domain boundary, the GRD may, in compliance with arts. 61 § 1 and 95 § 4 of the R.T. Gaz, have the meter placed at that boundary in an outside cabinet, erected under terms agreed by contract between the GRD and the URD, by the GRD at its tariffs at the expense of the URD or owner, who maintains it.","evidenceIds":["e5","e6"]}],"timing":[{"text":"Damage or anomalies to the meter are reported to the GRD as soon as possible.","evidenceIds":["e4"]}],"limitations":["Source: ORES 'Règlement de raccordement au réseau de distribution gaz' for connection capacity below 250 m³(n)/h, as approved by the CWaPE management committee on 24 April 2014 (erratum 16 May 2014), archived PDF SHA-256 6dceb5d8…; Poppler text extraction. These are distribution-system-operator connection conditions approved by the Walloon regulator, not legislation; they are subordinate to the Walloon gas technical regulation (R.T. Gaz, AGW of 12 July 2007), which prevails in case of conflict.","In-force status not verified: the regulation says it may be adapted at any time with CWaPE approval and that a new version published on the ORES website replaces it; whether ORES still applies this 2014 text on 9 December 2026, and whether the 2007 R.T. Gaz has since been replaced, was not checked.","'URD' (utilisateur du réseau de distribution) is the network user whose internal installation is connected, normally the building owner or occupant; a construction company is the URD only for its own premises and otherwise acts for the URD or owner, so the duties fall on the client unless the contract transfers them.","What counts as 'major renovation' follows art. 26 § 3 of the Walloon gas decree of 19 December 2002, which was not read; arts. 61 § 1 and 95 § 4 of the R.T. Gaz, which condition the outside cabinet, were not read either. p-172fe6b82095732212ead192 is a context passage.","For Flie: a renovation or new-build project could carry a checklist item 'meter room per GRD prescriptions' entered by the company; Flie must not certify the room.","LR5 improvement 2026-12-24: split into lk-49a8f8ff-493b-4d3d-8696-fe8efaafe4ae (individual grouped meters in new or majorly renovated multi-URD buildings); lk-239e9eba-5734-4b50-8b69-d1774fe71e7f (meter room conditions); lk-c0491758-37ec-49e4-b2c9-866f2ac9575a (custody of seals and prompt reporting); lk-0ca82e02-574d-427f-a45f-a8f6fcb2e1bb (outside cabinet at the boundary). This record keeps its original meaning and history and is no longer the record to cite.","Research proposition reviewed by Opus against the saved texts, not validated: not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"lifecycle":{"state":"SPLIT","reason":"Compound record joining independently amendable rules with different actors or triggers; two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-96303a61ae5de47dbd2799a0) asked for a split. Original meaning and history are kept.","successorIds":["lk-49a8f8ff-493b-4d3d-8696-fe8efaafe4ae","lk-239e9eba-5734-4b50-8b69-d1774fe71e7f","lk-c0491758-37ec-49e4-b2c9-866f2ac9575a","lk-0ca82e02-574d-427f-a45f-a8f6fcb2e1bb"]}}
```

## lk-82265e82-499a-4045-a6e5-d0856527f986

- inputSha256: `2bd049db766811307498ae67ec84ca8b57267a541bd924932c7baaee970512f5`
- dependencyDigests: `{}`
- passages: ores-gas-connection-regulation-2014/p-172fe6b82095732212ead192 (context), ores-gas-connection-regulation-2014/p-24afe0deb2d10f2ffdd56ce2 (cited), ores-gas-connection-regulation-2014/p-5123295a1a0360ac519c424f (context), ores-gas-connection-regulation-2014/p-8e71fdaee0dc722a1a8afc69 (context), ores-gas-connection-regulation-2014/p-afcd98fd8fa896f903c85aaa (cited), ores-gas-connection-regulation-2014/p-7e627905c13a74907da494c3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-82265e82-499a-4045-a6e5-d0856527f986","kind":"prohibition","title":"ORES gas connection regulation (2014), section III.c.1: the connection may not be exposed to any harmful effect or put in contact with a metal or product that may damage it, may not be used to earth an electrical installation, and may not be embedded (made inaccessible by objects or materials that cannot be moved without damage) without the GRD's agreement, in which case it must be effectively protected","jurisdiction":"BE-WAL","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-24afe0deb2d10f2ffdd56ce2","quote":"Le raccordement ne peut être soumis à aucun effet nuisible ni mis en contact avec un métal ou\nproduit risquant de provoquer sa détérioration. Il ne peut être utilisé pour la mise à la terre d'une\ninstallation électrique.\nLe raccordement ne peut être encastré à savoir être rendu inaccessible par des objets ou matériaux\nnon déplaçables sans être endommagés, sans l'accord du GRD et, dans ce cas, il doit être\nefficacement protégé."},{"id":"e2","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-afcd98fd8fa896f903c85aaa","quote":"l’URD est le seul tenu et bénéficiaire des obligations et droits le concernant issus du\nprésent Règlement"}],"actor":{"text":"The URD (network user). The text is impersonal ('le raccordement ne peut…'); under section II the URD is the only party bound by the regulation's obligations. A contractor working on the building is bound only through its contract with the URD or owner.","evidenceIds":["e1","e2"]},"action":{"text":"Does not expose the connection to harmful effects or to contact with damaging metals or products, does not use it to earth an electrical installation, and does not embed it without the GRD's agreement.","evidenceIds":["e1"]},"exceptions":[{"text":"Embedding is allowed with the GRD's agreement; the connection must then be effectively protected.","evidenceIds":["e1"]}],"limitations":["Source: ORES 'Règlement de raccordement au réseau de distribution gaz' for connection capacity below 250 m³(n)/h, as approved by the CWaPE management committee on 24 April 2014 (erratum 16 May 2014), archived PDF SHA-256 6dceb5d8…; Poppler text extraction. These are distribution-system-operator connection conditions approved by the Walloon regulator, not legislation; they are subordinate to the Walloon gas technical regulation (R.T. Gaz, AGW of 12 July 2007), which prevails in case of conflict.","In-force status not verified: the regulation says it may be adapted at any time with CWaPE approval and that a new version published on the ORES website replaces it; whether ORES still applies this 2014 text on 9 December 2026, and whether the 2007 R.T. Gaz has since been replaced, was not checked.","'URD' (utilisateur du réseau de distribution) is the network user whose internal installation is connected, normally the building owner or occupant; a construction company is the URD only for its own premises and otherwise acts for the URD or owner, so the duties fall on the client unless the contract transfers them.","Other rules of III.c.1 (installations and appliances must meet the rules in force; proof of conformity) are in lk-e8d19deb-d1e5-42cc-912d-831f6cfbd5c3.","LR5 improvement 2026-12-24: created as an atomic successor of lk-26f3eedc-9c3d-4dd4-9bba-8ce15ab02b9a (split after two blind Opus initial reviews, claude-w25-rev-a and claude-w25-rev-b, package lp-96303a61ae5de47dbd2799a0, found the record compound).","Research proposition only (PROPOSED, review null): not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-26f3eedc-9c3d-4dd4-9bba-8ce15ab02b9a","evidenceIds":["e1","e2"],"note":"Atomic successor: III.c.1, protection of the connection and no embedding without the GRD's agreement."}]}
```

## lk-94da6fb3-4d31-4292-a574-7fb0309b9213

- inputSha256: `d6fb47b866ec60efac14a9e6b31223e87dafebf1c000e8e9cf2051707006d22c`
- dependencyDigests: `{}`
- passages: ores-gas-connection-regulation-2014/p-101938e5380559684cc1b6c2 (context), ores-gas-connection-regulation-2014/p-c5d4c5c2af0631f5aeed6dbb (cited), ores-gas-connection-regulation-2014/p-d0d127b90871b35f057e8c1f (cited), ores-gas-connection-regulation-2014/p-5fda2126b1a9fa6c68cbafa4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-94da6fb3-4d31-4292-a574-7fb0309b9213","kind":"obligation","title":"ORES gas connection regulation (2014), section III.a: the GRD sets the connection type from the requested flow, on the basis of the R.T. Gaz and the existing network; one installation may have only one connection; connection costs depend notably on the requested flow and are borne by the URD; the route in private land and the meter location are agreed on the GRD's proposal and, failing written detail, run straight and perpendicular to the road; the URD or holder of real rights grants the GRD the easements needed to lay and keep the connection; execution terms and lead times are given in the offer, which the GRD respects once accepted","jurisdiction":"BE-WAL","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-c5d4c5c2af0631f5aeed6dbb","quote":"Une même installation ne peut avoir plus d’un raccordement"},{"id":"e2","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-c5d4c5c2af0631f5aeed6dbb","quote":"Les frais relatifs au raccordement sont définis notamment en fonction\ndu débit de raccordement demandé et à charge de l’URD."},{"id":"e3","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-c5d4c5c2af0631f5aeed6dbb","quote":"Le tracé du raccordement en domaine privé ainsi que l’emplacement du dispositif de comptage est fixé\nde commun accord sur proposition du GRD. A défaut de précision écrite il est normalement en ligne\ndroite et perpendiculaire à la voirie et devra tenir compte des exigences techniques résultant des\nstandards mis en application."},{"id":"e4","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-c5d4c5c2af0631f5aeed6dbb","quote":"En ce qui concerne le tracé des installations de raccordement sis sur son terrain, l’URD ou le détenteur"},{"id":"e5","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-d0d127b90871b35f057e8c1f","quote":"des droits réels concernés sur le fonds est tenu de concéder au GRD, selon des modalités convenues\nentre eux, les servitudes et/ou les droits de servitudes requis en vue d’assurer la pose et le maintien\nutile des installations concernées."},{"id":"e6","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-d0d127b90871b35f057e8c1f","quote":"Les modalités d’exécution et les délais de réalisation d’un raccordement ou d’une adaptation d’un\nraccordement existant sont transmis à l’URD dans le cadre de l’offre qui lui est transmise. Pour\nl’exécution des travaux de raccordement, le GRD respectera les modalités de l’offre acceptée par\nl’URD."},{"id":"e7","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-c5d4c5c2af0631f5aeed6dbb","quote":"Le GRD définit, sur base des dispositions du R.T. GAZ et des caractéristiques du réseau existant, le\ntype de raccordement en fonction du débit de raccordement demandé."},{"id":"e8","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-c5d4c5c2af0631f5aeed6dbb","quote":"Le débit du raccordement est défini de commun accord entre le GRD et l’URD dans les limites du seuil\nde capacité fixé dans le R.T. Gaz."}],"actor":{"text":"The URD (or the holder of real rights in the land) requesting a new or adapted gas connection, and ORES as GRD.","evidenceIds":["e2","e4","e5"]},"action":{"text":"The URD bears the connection costs and grants the easements needed for laying and keeping the connection on its land; the route in private land and the meter location are agreed on the GRD's proposal; the GRD carries out the works under the accepted offer.","evidenceIds":["e2","e3","e4","e5","e6"]},"conditions":[{"text":"Failing written detail, the route in private land normally runs in a straight line perpendicular to the road and must respect the technical standards applied.","evidenceIds":["e3"]},{"text":"One installation may not have more than one connection.","evidenceIds":["e1"]},{"text":"The GRD sets the connection type on the basis of the R.T. Gaz and the characteristics of the existing network, according to the requested connection flow; the flow itself is agreed between the GRD and the URD within the capacity threshold of the R.T. Gaz.","evidenceIds":["e7","e8"]}],"timing":[{"text":"Execution terms and lead times of a connection or adaptation are stated in the offer; the GRD follows the accepted offer.","evidenceIds":["e6"]}],"limitations":["Source: ORES 'Règlement de raccordement au réseau de distribution gaz' for connection capacity below 250 m³(n)/h, as approved by the CWaPE management committee on 24 April 2014 (erratum 16 May 2014), archived PDF SHA-256 6dceb5d8…; Poppler text extraction. These are distribution-system-operator connection conditions approved by the Walloon regulator, not legislation; they are subordinate to the Walloon gas technical regulation (R.T. Gaz, AGW of 12 July 2007), which prevails in case of conflict.","In-force status not verified: the regulation says it may be adapted at any time with CWaPE approval and that a new version published on the ORES website replaces it; whether ORES still applies this 2014 text on 9 December 2026, and whether the 2007 R.T. Gaz has since been replaced, was not checked.","'URD' (utilisateur du réseau de distribution) is the network user whose internal installation is connected, normally the building owner or occupant; a construction company is the URD only for its own premises and otherwise acts for the URD or owner, so the duties fall on the client unless the contract transfers them.","p-c5d4c5c2af0631f5aeed6dbb is a context passage before the assigned p-d0d127b90871b35f057e8c1f.","For Flie: a site or work order could record the accepted offer reference, the agreed route and planned connection date as company data; Flie must not treat the offer's lead time as a guaranteed date (see the late-connection proposition of this batch).","LR5 improvement 2026-12-24: split into lk-96a8df1d-c5e7-4b58-8454-b301991ac9d6 (connection costs borne by the URD); lk-78c3322e-097e-4ac1-9d51-634bbbf68112 (route and meter location); lk-3ec11a24-52f4-4991-bf76-26f996ea6201 (easements); lk-454f4aec-6408-4c63-9ee5-9db18116946d (execution terms and lead times of the accepted offer). This record keeps its original meaning and history and is no longer the record to cite.","Research proposition reviewed by Opus against the saved texts, not validated: not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"lifecycle":{"state":"SPLIT","reason":"Compound record joining independently amendable rules with different actors or triggers; two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-96303a61ae5de47dbd2799a0) asked for a split. Original meaning and history are kept. The rule that one installation may have only one connection (III.a) is not given a new record: lk-8e4a0b34-d18c-4112-95be-6d2aab7c6558 states it from III.c.4.","successorIds":["lk-96a8df1d-c5e7-4b58-8454-b301991ac9d6","lk-78c3322e-097e-4ac1-9d51-634bbbf68112","lk-3ec11a24-52f4-4991-bf76-26f996ea6201","lk-454f4aec-6408-4c63-9ee5-9db18116946d"]}}
```

## lk-a22e6ca1-4775-4ee9-96bf-81eb9bc1ef27

- inputSha256: `f97f9bdc62554327773008860025e13ea4e3ec714a8d0aa861602235a668cda1`
- dependencyDigests: `{}`
- passages: ores-gas-connection-regulation-2014/p-01da4f17471b764394106792 (context), ores-gas-connection-regulation-2014/p-58a6bc8b1d19e2083b736af4 (cited), ores-gas-connection-regulation-2014/p-c97651b46759f330a4fc97fa (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a22e6ca1-4775-4ee9-96bf-81eb9bc1ef27","kind":"obligation","title":"ORES gas connection regulation (2014), section III.c.5: the wall penetration of the building may be entrusted to the URD or the building owner under the R.T. Gaz and, where applicable, the GRD's indications; the URD or the owner must seal it so that it is water- and gas-tight, unless the GRD offers that service; the passage opening of the connection may not be used for other pipes","jurisdiction":"BE-WAL","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-58a6bc8b1d19e2083b736af4","quote":"La percée du mur de l'immeuble peut être confiée aux soins de l’URD ou du propriétaire de l'immeuble\nselon les dispositions du R.T. GAZ, et le cas échéant les indications du GRD.\nLa percée dans le mur doit être obturée soit par l’URD soit par le propriétaire de l'immeuble, de manière\nà la rendre étanche à l’eau et au gaz, sauf dans le cas où le GRD offre cette prestation."},{"id":"e2","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-58a6bc8b1d19e2083b736af4","quote":"L'orifice de passage du branchement ne peut être utilisé pour d'autres canalisations."}],"actor":{"text":"The URD or the building owner (the text names both for the sealing). A contractor making or sealing the penetration for them is bound only through its contract with them, not by the regulation.","evidenceIds":["e1"]},"action":{"text":"Seals the wall penetration water- and gas-tight unless the GRD offers that service, and does not use the passage opening of the connection for other pipes.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The wall penetration may be entrusted to the URD or owner under the R.T. Gaz and, where applicable, the GRD's indications.","evidenceIds":["e1"]}],"exceptions":[{"text":"The URD or owner need not seal the penetration where the GRD offers that service.","evidenceIds":["e1"]}],"limitations":["Source: ORES 'Règlement de raccordement au réseau de distribution gaz' for connection capacity below 250 m³(n)/h, as approved by the CWaPE management committee on 24 April 2014 (erratum 16 May 2014), archived PDF SHA-256 6dceb5d8…; Poppler text extraction. These are distribution-system-operator connection conditions approved by the Walloon regulator, not legislation; they are subordinate to the Walloon gas technical regulation (R.T. Gaz, AGW of 12 July 2007), which prevails in case of conflict.","In-force status not verified: the regulation says it may be adapted at any time with CWaPE approval and that a new version published on the ORES website replaces it; whether ORES still applies this 2014 text on 9 December 2026, and whether the 2007 R.T. Gaz has since been replaced, was not checked.","'URD' (utilisateur du réseau de distribution) is the network user whose internal installation is connected, normally the building owner or occupant; a construction company is the URD only for its own premises and otherwise acts for the URD or owner, so the duties fall on the client unless the contract transfers them.","The R.T. Gaz provisions on the wall penetration are not archived. The GRD's technical prescriptions referred to are not archived, except ORES sheets G-02 (ores-gas-meter-location-g02) and G-04 (ores-gas-meter-room-g04), which are operator prescriptions (not law) covered by their own records (for example lk-91c54c9c-bb98-4c92-b931-3dcf15e68ee2 and lk-e1d19b0a-c3f0-4941-b6ff-72203ff2d402).","LR5 improvement 2026-12-24: created as an atomic successor of lk-26f3eedc-9c3d-4dd4-9bba-8ce15ab02b9a (split after two blind Opus initial reviews, claude-w25-rev-a and claude-w25-rev-b, package lp-96303a61ae5de47dbd2799a0, found the record compound).","Research proposition only (PROPOSED, review null): not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-26f3eedc-9c3d-4dd4-9bba-8ce15ab02b9a","evidenceIds":["e1","e2"],"note":"Atomic successor: III.c.5, wall penetration and sealing, and no other pipes through the passage opening."}]}
```

## lk-d47a6609-7e45-4317-98d4-132ff2e0d3d1

- inputSha256: `1f1de3c53c46432dfc81d84b374fa3eb38671d9d338e80eb75240b470117ad56`
- dependencyDigests: `{}`
- passages: ghent-works-execution-police-regulation/p-a1ac1150208b36affc4d181a (context), ghent-works-execution-police-regulation/p-9b20ee0dcda098dd574b6aa3 (cited), ghent-works-execution-police-regulation/p-7a1c9145092248e7bbdc5826 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d47a6609-7e45-4317-98d4-132ff2e0d3d1","kind":"financial","title":"Ghent police regulation on the execution of works, art. 12: every breach of arts. 1-11 or of the mayor's decisions under the regulation is sanctioned with an administrative fine of at most €120 for adults and €60 for minors unless a law provides otherwise, and road surfaces, pavements, gullies, plantings, hydrants, cable boxes and the like damaged by the works are repaired or renewed ex officio at the cost of the person concerned","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-works-execution-police-regulation","passageId":"p-9b20ee0dcda098dd574b6aa3","quote":"Elke inbreuk op artikelen 1. t.e.m. 11 van dit reglement of op de besluiten krachtens\ndit reglement genomen door de burgemeester zal met een maximale\nadministratieve geldboete van 120 euro worden gesanctioneerd voor meerderjarige\novertreders, en een maximale administratieve geldboete van 60 euro voor\nminderjarige overtreders tenzij een wet hieromtrent andere bepalingen voorziet.\nWegdek, trottoirs, rioolkolken, beplantingen, hydranten, kabelkasten, e.d. die ten\ngevolge van de werken werden beschadigd, zullen ambtshalve en op kosten van\nde betrokkene hersteld of vernieuwd worden."}],"actor":{"text":"Offenders against arts. 1-11 or the mayor's decisions under the regulation; the person concerned by damage from the works.","evidenceIds":["e1"]},"action":{"text":"Faces an administrative fine; damaged public infrastructure is repaired or renewed ex officio at the cost of the person concerned.","evidenceIds":["e1"]},"exceptions":[{"text":"Unless a law provides otherwise.","evidenceIds":["e1"]}],"quantities":[{"text":"Administrative fine of at most €120 for adult offenders and €60 for minors.","evidenceIds":["e1"]}],"limitations":["Source: City of Ghent, 'Politiereglement betreffende de uitvoering van werken' (council 3 December 1991, amended 21 March 2005, 24 November 2014, 20 February 2017 and 27 June 2023, last published 29 June 2023), PDF archived with SHA-256 a2c35f94…85e, no version IDs and no per-article dates; later amendments not verified.","Art. 13: the regulation does not apply in the port area defined under the Flemish Port Decree of 2 March 1999, except in its residential streets.","LR5 improvement 2026-12-24: split into lk-9f701a64-f55a-4d27-b3e5-3f5ef941d304 (art. 12 first sentence, administrative fine); lk-74323038-3963-434a-9a7f-41bf1804de62 (art. 12 second sentence, ex officio repair at cost). This record keeps its original meaning and history and is no longer the record to cite.","Research only, not legal advice. Flie builds no rule from it; dates and checklists the office types stay the company's own records and never block a plan."],"lifecycle":{"state":"SPLIT","reason":"Compound record joining the administrative fine for breaches (art. 12, first sentence) with the ex officio repair of damaged infrastructure at the cost of the person concerned (art. 12, second sentence), which does not depend on a breach; the blind Opus initial review claude-w25-rev-a asked for a split and claude-w25-rev-b noted it as minor (package lp-96303a61ae5de47dbd2799a0). Original meaning and history are kept.","successorIds":["lk-9f701a64-f55a-4d27-b3e5-3f5ef941d304","lk-74323038-3963-434a-9a7f-41bf1804de62"]}}
```

## lk-f4329111-8e63-4892-b9fe-26cd7cb1cd40

- inputSha256: `097520c868215fd9193001c3078807de59b485c9ff2b2ac3e68ac8cb11aa2390`
- dependencyDigests: `{"lk-7a6c53e0-32c7-4f47-a6c9-2d3a6fb88336": "9b52dbe78808294949efcd6077cc3e1cdf90bf58b4c362daf922b1171b13cb3e"}`
- passages: klip-gigabit-decree-2026/p-e5cb1250b90df026b8b7c42e (context), klip-gigabit-decree-2026/p-6c2e4700eeceb3fa60c78fe8 (cited), klip-gigabit-decree-2026/p-94286962816dcaecb6dc3571 (cited), klip-gigabit-decree-2026/p-c4110a3878ad382d57dbd65b (context), klip-gigabit-decree-2026-justel/p-68e40fe8727145a574c5e27e (context), klip-gigabit-decree-2026-justel/p-b8cf56478a2a57a4e7910082 (cited), klip-gigabit-decree-2026-justel/p-865059a9ee34950a3d90a619 (context), eu-gigabit-infrastructure-act-2024-1309/p-f7a2c15973eb6f728c58dfe2 (context), eu-gigabit-infrastructure-act-2024-1309/p-2a014a8e397da066df025d96 (cited), eu-gigabit-infrastructure-act-2024-1309/p-d54207350bf721a7c404980d (context), eu-gigabit-infrastructure-act-2024-1309/p-024aa56d348552ac9fabeb30 (context), eu-gigabit-infrastructure-act-2024-1309/p-3b09cc7daff7fd3d0fc3eb3c (cited), eu-gigabit-infrastructure-act-2024-1309/p-a71f8e2f43e79d90d83ed923 (context), flemish-gipod-decree-2014/p-99f3481021252dffe47169d6 (context), flemish-gipod-decree-2014/p-6db8908ee5b05f887ebb5b51 (cited), flemish-gipod-decree-2014/p-c07249f3d02846aeb6bb196c (context), flemish-gipod-decree-2014/p-1f5ea6647be7806e4b7bd2a9 (context), flemish-gipod-decree-2014/p-0d424b20f8ea420e5675c2cf (cited), flemish-gipod-decree-2014/p-2a9564610d4a8904a9140f25 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f4329111-8e63-4892-b9fe-26cd7cb1cd40","kind":"deadline","title":"GIPOD decree art. 11/1, § 1, third to fifth subparagraphs, and § 2 (inserted by the decree of 3 July 2026, Gazette 13 July 2026, in force 23 July 2026 according to Codex and Justel; implements Regulation (EU) 2024/1309, applicable from 12 November 2025): the initiatiefnemer who enters a project request sets a response term of at least twenty days and a term of at least fifty-five days for recipients who answered positively to couple a ground work, both counted from the day after the recipients received the request; no answer, or no coupling in time, counts as a negative answer; there is no duty to respond where the zone includes critical national or Flemish infrastructure","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"klip-gigabit-decree-2026","passageId":"p-6c2e4700eeceb3fa60c78fe8","versionId":"1546570","versionStart":"2026-07-23","quote":"De initiatiefnemer die de projectaanvraag, vermeld in het eerste lid, ingeeft in het GIPOD, bepaalt de termijn waarin de ontvangers van de projectaanvraag op de projectaanvraag moeten antwoorden."},{"id":"e2","sourceId":"klip-gigabit-decree-2026","passageId":"p-6c2e4700eeceb3fa60c78fe8","versionId":"1546570","versionStart":"2026-07-23","quote":"De termijn bedraagt minstens twintig dagen na de dag waarop de ontvangers van de projectaanvraag de projectaanvraag hebben ontvangen."},{"id":"e3","sourceId":"klip-gigabit-decree-2026","passageId":"p-6c2e4700eeceb3fa60c78fe8","versionId":"1546570","versionStart":"2026-07-23","quote":"Als de ontvanger van de projectaanvraag binnen die antwoordtermijn geen antwoord heeft verstrekt, geldt dat als een negatief antwoord van die ontvanger."},{"id":"e4","sourceId":"klip-gigabit-decree-2026","passageId":"p-6c2e4700eeceb3fa60c78fe8","versionId":"1546570","versionStart":"2026-07-23","quote":"De initiatiefnemer die de projectvraag, vermeld in het eerste lid, ingeeft in het GIPOD, bepaalt de termijn waarin de ontvangers van de projectaanvraag die een positief antwoord hebben verstrekt binnen de termijn, vermeld in het derde lid, een grondwerk moeten koppelen."},{"id":"e5","sourceId":"klip-gigabit-decree-2026","passageId":"p-6c2e4700eeceb3fa60c78fe8","versionId":"1546570","versionStart":"2026-07-23","quote":"De termijn bedraagt minstens vijfenvijftig dagen na de dag waarop de ontvangers van de projectaanvraag de projectaanvraag hebben ontvangen."},{"id":"e6","sourceId":"klip-gigabit-decree-2026","passageId":"p-6c2e4700eeceb3fa60c78fe8","versionId":"1546570","versionStart":"2026-07-23","quote":"Als de ontvangers van de projectaanvraag die een positief antwoord hebben verstrekt binnen de termijn, vermeld in het derde lid, geen grondwerk koppelen binnen de termijn, vermeld in het vierde lid, geldt dat als een negatief antwoord."},{"id":"e7","sourceId":"klip-gigabit-decree-2026","passageId":"p-94286962816dcaecb6dc3571","versionId":"1546570","versionStart":"2026-07-23","quote":"Er is geen verplichting om in te gaan op de projectaanvraag, vermeld in paragraaf 1, als de zone van de synergieaanvraag kritieke nationale of Vlaamse infrastructuur omvat."},{"id":"e8","sourceId":"klip-gigabit-decree-2026-justel","passageId":"p-b8cf56478a2a57a4e7910082","quote":"Publicatie: 13 juli 2026"},{"id":"e9","sourceId":"klip-gigabit-decree-2026-justel","passageId":"p-b8cf56478a2a57a4e7910082","quote":"Inwerkingtreding : 23 juli 2026"},{"id":"e10","sourceId":"eu-gigabit-infrastructure-act-2024-1309","passageId":"p-2a014a8e397da066df025d96","quote":"2. Zij is van toepassing met ingang van 12 november 2025."},{"id":"e11","sourceId":"eu-gigabit-infrastructure-act-2024-1309","passageId":"p-3b09cc7daff7fd3d0fc3eb3c","quote":"De lidstaten kunnen, op basis van naar behoren gerechtvaardigde en evenredige redenen, bepalen welke soorten civiele werken worden geacht van beperkte omvang te zijn, bijvoorbeeld in termen van waarde, grootte of duur, of verband houden met nationale kritieke infrastructuur, en kunnen worden vrijgesteld van de verplichting om civiele werken te coördineren op grond van lid 2."},{"id":"e12","sourceId":"flemish-gipod-decree-2014","passageId":"p-6db8908ee5b05f887ebb5b51","versionId":"1546589","versionStart":"2026-07-23","quote":"7° /1 kritieke nationale infrastructuur: de infrastructuur die als kritiek is aangeduid ter uitvoering van de wet van 1 juli 2011 betreffende de beveiliging en de bescherming van kritieke infrastructuren;"},{"id":"e13","sourceId":"flemish-gipod-decree-2014","passageId":"p-6db8908ee5b05f887ebb5b51","versionId":"1546589","versionStart":"2026-07-23","quote":"8° /2 projectaanvraag: een aanvraag van een initiatiefnemer tot samenwerking met andere initiatiefnemers, met als doel het creëren van een project om grondwerken, werken, of de combinatie van beide gecoördineerd uit te voeren;"},{"id":"e14","sourceId":"flemish-gipod-decree-2014","passageId":"p-6db8908ee5b05f887ebb5b51","versionId":"1546589","versionStart":"2026-07-23","quote":"10° synergieaanvraag: een aanvraag van een initiatiefnemer tot samenwerking met andere initiatiefnemers, met als doel het creëren van een synergie;"},{"id":"e15","sourceId":"flemish-gipod-decree-2014","passageId":"p-6db8908ee5b05f887ebb5b51","versionId":"1546589","versionStart":"2026-07-23","quote":"13° werk: een geplande inname, met uitzondering van een inname voor grondwerken of evenementen;"},{"id":"e16","sourceId":"flemish-gipod-decree-2014","passageId":"p-0d424b20f8ea420e5675c2cf","versionId":"1440061","versionStart":"2022-01-01","quote":"Die ingegeven zone bepaalt het gebied waarvoor de initiatiefnemer samenwerkingsaanvragen ontvangt."},{"id":"e17","sourceId":"flemish-gipod-decree-2014","passageId":"p-0d424b20f8ea420e5675c2cf","versionId":"1440061","versionStart":"2022-01-01","quote":"De samenwerkingsaanvraag, vermeld in het eerste lid, kan bestaan uit een sleufsynergieaanvraag of een projectaanvraag."}],"actor":{"text":"The initiatiefnemer who enters the project request in GIPOD; the recipients of the project request. On the reading of art. 10 of the GIPOD decree (not stated in art. 11/1), the recipients are the initiatiefnemers whose cooperation zone covers the zone of the project request.","evidenceIds":["e1","e4","e16","e17"]},"action":{"text":"The initiatiefnemer sets the term in which recipients must answer and the term in which recipients that answered positively must couple a ground work; recipients answer and, if positive, couple a ground work within those terms.","evidenceIds":["e1","e4"]},"conditions":[{"text":"The project request is the one of § 1, entered for a 'werk' larger than 50 m²: in the GIPOD decree a planned occupation of the public road other than for ground works or events (art. 3, 13°); a project request is a request to cooperate with other initiatiefnemers to carry out ground works, works or both in a coordinated way (art. 3, 8°/2).","evidenceIds":["e1","e13","e15"]}],"exceptions":[{"text":"There is no obligation to respond to the project request where the zone includes critical national or Flemish infrastructure. The GIPOD decree defines critical national infrastructure as the infrastructure designated as critical under the Act of 1 July 2011 on the security and protection of critical infrastructures (art. 3, 7°/1); it does not define Flemish critical infrastructure, for which the Flemish Government may draw up a list. The clause names the zone of the 'synergieaanvraag', which the decree defines separately as a request to cooperate in order to create a synergy (art. 3, 10°); it is read here as the zone of the project request. Regulation (EU) 2024/1309 lets Member States exempt civil works linked to national critical infrastructure from the coordination duty (art. 5(5)); reading: the Flemish clause uses that option.","evidenceIds":["e7","e11","e12","e14"]}],"timing":[{"text":"Response term: at least twenty days after the day on which the recipients received the project request; no answer within it counts as a negative answer.","evidenceIds":["e2","e3"]},{"text":"Coupling term: at least fifty-five days after the day on which the recipients received the project request; no coupling within it by a recipient that answered positively counts as a negative answer.","evidenceIds":["e5","e6"]},{"text":"Art. 11/1 applies from 23 July 2026: the decree, published in the Gazette on 13 July 2026, has no entry-into-force article and Justel gives 23 July 2026. The Regulation it implements applies from 12 November 2025.","evidenceIds":["e8","e9","e10"]}],"quantities":[{"text":"Minimum terms of 20 and 55 days, counted from the day after the recipients received the project request.","evidenceIds":["e2","e5"]}],"limitations":["Source: Flemish decree of 3 July 2026 implementing Regulation (EU) 2024/1309 (gigabit infrastructure), archived from Codex Vlaanderen open data (art. 16, version 1546570, dated from 23 July 2026) and, since 10 December 2026, as the Justel text (klip-gigabit-decree-2026-justel: Gazette 13 July 2026, p. 37195, numac 2026005305). The decree has no entry-into-force article (its last article, art. 23, repeals the decree of 10 November 2017); Justel gives 23 July 2026, the same date as Codex. Both dates are publisher metadata, not a provision of the decree; no source gives another date. Art. 16 inserts art. 11/1 into the GIPOD decree of 4 April 2014 ('hetzelfde decreet', identified through art. 9 of the amending decree); the consolidated GIPOD decree is archived separately (flemish-gipod-decree-2014) and its art. 11/1 (Codex version 1546595 from 23 July 2026, no later or future version in the copy) was compared on 24 December 2026: it has the same wording as the quoted text of art. 16, including 'projectvraag' and 'synergieaanvraag'. The Justel text of art. 16 has the same wording as the Codex text quoted here.","Regulation (EU) 2024/1309 (eu-gigabit-infrastructure-act-2024-1309, read 10 December 2026) applies from 12 November 2025 (art. 19(2)), with arts. 5(6) and 11(6) from 11 May 2024, art. 17 from 15 May 2024, art. 10(1) to (3) from 12 February 2026 and arts. 4(3), 6(1), 7(2) and (3) and 12(1) to (3) from 12 May 2026 (art. 19(3)). Its art. 5 (coordination of civil works) obliges public bodies and network operators whose civil works are wholly or partly publicly funded to meet reasonable written coordination requests, made as early as possible and at least one month before the final project is submitted for a permit, and lets Member States exempt civil works of limited size (for example by value, size or duration) or linked to national critical infrastructure (art. 5(5)). Reading, not stated in the decree: the 50 m² threshold and the critical-infrastructure clause of art. 11/1 use that option. The Flemish article goes further than the Regulation by applying to every initiatiefnemer of a work larger than 50 m²; nothing in the saved texts makes that a conflict, and the Regulation's dates do not make art. 11/1 apply before 23 July 2026.","Second opinion 10 December 2026: the definitions of the consolidated GIPOD decree (flemish-gipod-decree-2014, art. 3, Codex version 1546589 from 23 July 2026) were read; 'werk' (13°), 'projectaanvraag' (8°/2), 'synergieaanvraag' (10°) and 'kritieke nationale infrastructuur' (7°/1) are quoted above, and 'initiatiefnemer' is the natural or legal person who carries out an occupation of the public road or has it carried out (7°). On those definitions art. 11/1 concerns planned occupations of the public road other than ground works or events. Who the 'recipients' of a project request are is not stated in art. 11/1; art. 10 of the GIPOD decree (Codex version 1440061 from 1 January 2022, read 24 December 2026) makes every initiatiefnemer enter a cooperation zone covering at least its existing operating area, that zone determines the area for which it receives cooperation requests, and a cooperation request can be a project request (e16, e17); reading, not stated in the text: the recipients are the initiatiefnemers whose cooperation zone covers the zone of the project request; whether a small contractor is an initiatiefnemer or a recipient in a given case, and how the 50 m² is measured, remain unknown (as the register REG-21d350fa also notes).","The fourth subparagraph says 'projectvraag' and § 2 says 'synergieaanvraag' where the rest of the article says 'projectaanvraag'. 'Projectvraag' is not a defined term and is read as a drafting variation. 'Synergieaanvraag' is a separately defined term of the GIPOD decree (art. 3, 10°: a request to cooperate in order to create a synergy), different from 'projectaanvraag' (art. 3, 8°/2); § 2 is read here as meaning the zone of the project request of § 1, which the text does not say and which is not verified. The Justel text of 13 July 2026 has the same words, so they are the published wording, not a Codex transcription error.","'Kritieke nationale infrastructuur' is defined in art. 3, 7°/1 of the GIPOD decree by reference to the Act of 1 July 2011, which was not read for this proposition; which infrastructure is designated under it is not public knowledge in the saved texts. Flemish critical infrastructure is not defined; the Flemish Government may draw up a list, which is not archived.","LR5 improvement 2026-12-24: added art. 10 of the GIPOD decree as the basis for who receives a project request, recorded the comparison with the consolidated art. 11/1, and added a DEPENDS_ON edge to lk-7a6c53e0-32c7-4f47-a6c9-2d3a6fb88336, which states the triggering duty of art. 11/1, § 1, first subparagraph (blind Opus initial reviews claude-w25-rev-a and claude-w25-rev-b, package lp-96303a61ae5de47dbd2799a0).","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, site, work or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"relationships":[{"type":"DEPENDS_ON","target":"lk-7a6c53e0-32c7-4f47-a6c9-2d3a6fb88336","evidenceIds":["e1"],"note":"The terms apply to the project request 'vermeld in het eerste lid' of art. 11/1, § 1, whose duty to enter it for every work larger than 50 m² is stated in lk-7a6c53e0-32c7-4f47-a6c9-2d3a6fb88336."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### klip-delegation-decree-2014 p-8879b82f31bdca30659dc886 (cited by lk-200e6aa6-6207-4c0b-81c9-f712880c39dc)

```text
De Vlaamse Regering,
Gelet op het KLIP-decreet van 14 maart 2008, artikel 4, gewijzigd bij het decreet van 17 januari 2014;
Gelet op het decreet van 17 januari 2014 houdende wijziging van het KLIP-decreet van 14 maart 2008, wat betreft de wijze van het afhandelen van een planaanvraag, artikel 13;
Gelet op het advies van de Inspectie van Financiën, gegeven op 3 april 2014;
Gelet op het akkoord van de Vlaamse minister, bevoegd voor de begroting, gegeven op 22 april 2014;
Gelet op advies 56.260/1 van de Raad van State, gegeven op 27 mei 2014, met toepassing van artikel 84, § 1, eerste lid, 2°, van de wetten op de Raad van State, gecoördineerd op 12 januari 1973;
Op voorstel van de minister-president van de Vlaamse Regering;
Na beraadslaging,
Besluit :
```

### klip-delegation-decree-2014 p-6bbb3682fb737d549841ac50 (cited by lk-200e6aa6-6207-4c0b-81c9-f712880c39dc)

```text
Het decreet van 17 januari 2014 houdende wijziging van het KLIP-decreet van 14 maart 2008, wat betreft de wijze van het afhandelen van een planaanvraag, treedt in werking op 1 januari 2016, met uitzondering van artikel 3, 3°, dat in werking treedt op datum van inwerkingtreding van dit besluit.
```

### klip-delegation-decree-2014 p-7d5cd054ce432e69f17e95b3 (context by lk-200e6aa6-6207-4c0b-81c9-f712880c39dc)

```text
De Vlaamse minister, bevoegd voor de uitbouw van een geografische informatie-infrastructuur, is belast met de uitvoering van dit besluit.
```

### klip-amendment-decree-2014-01-17 p-bea4ff0cfef6249324cc4df3 (context by lk-200e6aa6-6207-4c0b-81c9-f712880c39dc)

```text
Aan artikel 2, § 1, van het KLIP-decreet van 14 maart 2008 wordt een punt 15° toegevoegd, dat luidt als volgt :
« 15° presentatiemodel Kabels en Leidingen, hierna PMKL te noemen : het geheel van visualisatieafspraken met als doel de wijze van voorstelling van IMKL-conforme informatie over kabels en leidingen van KLB's te standaardiseren zodat die informatie via het KLIP op uniforme wijze aan de planaanvragers meegedeeld kan worden. ».
```

### klip-amendment-decree-2014-01-17 p-0e11d027dbcbdd76896ee526 (cited by lk-200e6aa6-6207-4c0b-81c9-f712880c39dc, lk-61c62134-3f52-4cb8-aa15-d9470b4ac6ad)

```text
In artikel 4 van hetzelfde decreet worden de volgende wijzigingen aangebracht :
1° in het eerste lid, 1°, worden de woorden "het beheer en de dienstverlening" vervangen door de woorden "het beheer, de dienstverlening en het vaststellen van de gebruiksvoorwaarden";
2° aan het eerste lid, 3°, wordt de zinsnede ", van de informatie die door de KLB via het KLIP in IMKL aan het AGIV wordt meegedeeld en van de informatie die door het AGIV in PMKL via het KLIP aan de planaanvrager ter beschikking wordt gesteld, gedurende een periode van tien jaar vanaf de dag na de planaanvraag" toegevoegd;
3° in het eerste lid, 4°, worden de woorden "de invoering ervan in het KLIP" vervangen door de zinsnede "een PMKL, het vaststellen en invoeren ervan na goedkeuring door de Vlaamse Regering, het onderhoud en het gebruik ervan in het KLIP;";
4° aan het eerste lid worden een punt 5° en een punt 6° toegevoegd, die luiden als volgt :
« 5° het innen van de retributies, verschuldigd aan het AGIV voor het gebruik van het KLIP;
6° alle andere taken die rechtstreeks of onrechtstreeks kunnen bijdragen tot de verwezenlijking van de taken, vermeld in punt 1° tot en met 5°, en het doel, vermeld in artikel 3. »;
5° in het tweede lid wordt de zinsnede "4°" vervangen door de zinsnede "5°".
```

### klip-amendment-decree-2014-01-17 p-1b96f3a95dd53294d54c5f8f (cited by lk-200e6aa6-6207-4c0b-81c9-f712880c39dc, lk-61c62134-3f52-4cb8-aa15-d9470b4ac6ad)

```text
In artikel 5 van hetzelfde decreet worden de volgende wijzigingen aangebracht :
1° het bestaande eerste lid, dat paragraaf 1 wordt, wordt vervangen door wat volgt :
« § 1. Per planaanvraag die via het KLIP wordt ingediend, is de planaanvrager een retributie van 10 euro verschuldigd aan het AGIV.
De Vlaamse Regering kan het bedrag van de retributie aanpassen of diversifiëren, een regeling vaststellen voor de gevallen waarin de retributie niet of te laat betaald wordt, en de nadere regels en praktische voorwaarden voor de inning van de retributie vaststellen. »;
2° in het bestaande tweede lid, dat paragraaf 2 wordt, worden de woorden "bepalen voor het" vervangen door de woorden "vaststellen voor het bepalen en".
```

### klip-amendment-decree-2014-01-17 p-109fc6d41dadaf29ef9b0ed9 (context by lk-200e6aa6-6207-4c0b-81c9-f712880c39dc)

```text
In artikel 20 van hetzelfde decreet worden tussen het woord "verlenen" en de woorden "van de verplichtingen" de woorden "van een of meer" ingevoegd.
```

### klip-amendment-decree-2014-01-17 p-ab9a8a2c2f9c0a34f8dbf1f1 (cited by lk-200e6aa6-6207-4c0b-81c9-f712880c39dc)

```text
De Vlaamse Regering bepaalt voor elk artikel van dit decreet, of voor onderdelen ervan, de datum van inwerkingtreding.
```

### klip-amendment-decree-2014-01-17 p-cc6ce89586378b3f9328ae2f (context by lk-200e6aa6-6207-4c0b-81c9-f712880c39dc, lk-61c62134-3f52-4cb8-aa15-d9470b4ac6ad)

```text
In artikel 8 van hetzelfde decreet, gewijzigd bij het decreet van 10 december 2010, worden de volgende wijzigingen aangebracht :
1° in het eerste lid worden de woorden "en uiterlijk twintig werkdagen voor de aanvang van de grondwerken" opgeheven;
2° het tweede lid wordt opgeheven.
```

### ores-gas-connection-regulation-2014 p-172fe6b82095732212ead192 (cited by lk-26f3eedc-9c3d-4dd4-9bba-8ce15ab02b9a, lk-77eba064-8a55-49b9-bd5f-371e62b8cabf, lk-82265e82-499a-4045-a6e5-d0856527f986)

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

### ores-gas-connection-regulation-2014 p-24afe0deb2d10f2ffdd56ce2 (cited by lk-26f3eedc-9c3d-4dd4-9bba-8ce15ab02b9a, lk-77eba064-8a55-49b9-bd5f-371e62b8cabf, lk-82265e82-499a-4045-a6e5-d0856527f986)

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

### ores-gas-connection-regulation-2014 p-5123295a1a0360ac519c424f (context by lk-26f3eedc-9c3d-4dd4-9bba-8ce15ab02b9a, lk-82265e82-499a-4045-a6e5-d0856527f986)

```text
III.c.2. Appareils d’utilisation
Complémentairement à l’article précédent, la qualité et le bon fonctionnement des appareils
d'utilisation au gaz naturel doivent être garantis par le marquage CE avec la mention prouvant
l'adéquation à la distribution de gaz naturel en Belgique ou par la marque d'agréation AGB ou Benor.
Les labels de qualité "HR", "HR+" et "HR TOP" apposés sur ces appareils à gaz constituent
notamment une garantie supplémentaire de l'adéquation aux spécificités belges prévues dans le
cadre du marquage CE et l’applicabilité du marquage CE (BE) et de la famille de gaz I2E+.
III.c.3. Contrôle et attestation
A l’ouverture du compteur, le GRD ou son délégué s’assure que les installations intérieures sont
étanches à la pression de fourniture.
Les essais de pression (essai de résistance mécanique, essai combiné de résistance mécanique et
d’étanchéité, essai d’étanchéité) sont exécutés conformément à la législation et les normes en
vigueur et à une pression minimale en fonction de la pression de fourniture.
En cas de nouvelle installation intérieure ou en cas de rénovation partielle de l’installation intérieure,
l’URD doit fournir au GRD une attestation de conformité des installations concernées au regard des
normes en application. Cette attestation consiste en une déclaration de l’installateur à laquelle est
joint un schéma de l’installation réalisée par ses soins. Cette attestation doit être validée par le
rapport d’un organisme de contrôle agréé sur base de la législation fédérale à l’issue d’un contrôle
réalisé sur les lieux. Dans l’hypothèse où elle est réalisée par un "Installateur habilité" (CERGA),
l’installation est considérée comme étant conforme aux prescriptions et normes en application et la
```

### ores-gas-connection-regulation-2014 p-01da4f17471b764394106792 (cited by lk-26f3eedc-9c3d-4dd4-9bba-8ce15ab02b9a, lk-2faff152-1a7f-4165-8de7-2af3f6c5534e, lk-a22e6ca1-4775-4ee9-96bf-81eb9bc1ef27)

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

### ores-gas-connection-regulation-2014 p-58a6bc8b1d19e2083b736af4 (cited by lk-26f3eedc-9c3d-4dd4-9bba-8ce15ab02b9a, lk-2faff152-1a7f-4165-8de7-2af3f6c5534e, lk-a22e6ca1-4775-4ee9-96bf-81eb9bc1ef27)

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

### ores-gas-connection-regulation-2014 p-c97651b46759f330a4fc97fa (cited by lk-26f3eedc-9c3d-4dd4-9bba-8ce15ab02b9a, lk-2faff152-1a7f-4165-8de7-2af3f6c5534e, lk-a22e6ca1-4775-4ee9-96bf-81eb9bc1ef27)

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

### ores-gas-connection-regulation-2014 p-1914116695af3a2bb4faed0b (context by lk-26f3eedc-9c3d-4dd4-9bba-8ce15ab02b9a)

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

### ores-gas-connection-regulation-2014 p-ff3a578d47db1e14c5b70071 (context by lk-2faff152-1a7f-4165-8de7-2af3f6c5534e)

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

### ores-gas-connection-regulation-2014 p-48d5d9316f031b5fc9717540 (context by lk-4110802e-d69f-46a6-8c7e-223eb57b7be2)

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

### ores-gas-connection-regulation-2014 p-30601f05a5444b8100abacbe (cited by lk-4110802e-d69f-46a6-8c7e-223eb57b7be2)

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

### ores-gas-connection-regulation-2014 p-3b4f7d75ce1f7df4ec20826b (cited by lk-4110802e-d69f-46a6-8c7e-223eb57b7be2)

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

### ores-gas-connection-regulation-2014 p-d8a7e5958731ad1f466a1df2 (cited by lk-4110802e-d69f-46a6-8c7e-223eb57b7be2)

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

### ores-gas-connection-regulation-2014 p-e0f4a23340793d413e2bf6c8 (context by lk-4110802e-d69f-46a6-8c7e-223eb57b7be2)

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

### ores-gas-connection-regulation-2014 p-b6100e79692c5415cc8ad4e2 (context by lk-44f0ad79-23d1-47c3-bf86-bcb4ab9a50b3)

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

### ores-gas-connection-regulation-2014 p-6960a1cbd78d5d3a2991f1ec (cited by lk-44f0ad79-23d1-47c3-bf86-bcb4ab9a50b3)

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

### ores-gas-connection-regulation-2014 p-2b1a42446c288b18d374092c (cited by lk-44f0ad79-23d1-47c3-bf86-bcb4ab9a50b3)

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

### ores-gas-connection-regulation-2014 p-a8fc55b9227d923639ae1752 (context by lk-44f0ad79-23d1-47c3-bf86-bcb4ab9a50b3)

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

### klip-fee-decree-2017 p-cdd2f38406cc4d384dc499ba (context by lk-61c62134-3f52-4cb8-aa15-d9470b4ac6ad)

```text
De Vlaamse minister, bevoegd voor de uitbouw van een geografische informatie-infrastructuur, is belast met de uitvoering van dit besluit.
```

### klip-fee-decree-2017 p-7ba42d4895f00703105b50d7 (cited by lk-61c62134-3f52-4cb8-aa15-d9470b4ac6ad)

```text
De bedragen, vermeld in artikel 5, §1, eerste lid, van het KLIP-decreet van 14 maart 2008 en artikel 1, 2 en 3 van dit besluit, zijn gekoppeld aan de schommelingen van het indexcijfer en worden berekend met de volgende formule: geïndexeerd tarief = retributie x nieuw indexcijfer/basisindexcijfer waarbij:
1° basisindexcijfer: het indexcijfer van de consumptieprijzen van de maand november 2017;
2° nieuw indexcijfer: het indexcijfer van de consumptieprijzen van de tweede maand voor de maand waarin de geïndexeerde retributie ingaat;
3° retributie: de respectieve bedragen, vermeld in artikel 5, §1, eerste lid, van het KLIP-decreet van 14 maart 2008 en artikel 1, 2 en 3 van dit besluit.
Het bedrag van de retributie wordt vanaf 1 februari 2026 jaarlijks geïndexeerd.
Het bedrag na de indexering wordt afgerond naar de hogere tien cent.
Voor de periode voor 1 februari 2026 worden geen bedragen ingevorderd die conform dit artikel worden geïndexeerd.
```

### klip-fee-decree-2017 p-6f93ff5e6ddb81cc62229803 (context by lk-61c62134-3f52-4cb8-aa15-d9470b4ac6ad)

```text
De Vlaamse Regering,
Gelet op het KLIP-decreet van 14 maart 2008, artikel 5, § 1, tweede lid, en § 2, gewijzigd bij het decreet van 17 januari 2014 en het besluit van de Vlaamse Regering van 18 maart 2016;
Gelet op het akkoord van de Vlaamse minister, bevoegd voor de begroting, gegeven op 16 juni 2017;
Gelet op advies 61.792/1/V van de Raad van State, gegeven op 4 augustus 2017, met toepassing van artikel 84, § 1, eerste lid, 2°, van de wetten op de Raad van State, gecoördineerd op 12 januari 1973;
Op voorstel van de Vlaamse minister van Binnenlands Bestuur, Inburgering, Wonen, Gelijke Kansen en Armoedebestrijding;
Na beraadslaging,
Besluit :
```

### klip-fee-decree-2017 p-ebd31c70529b645641435535 (cited by lk-61c62134-3f52-4cb8-aa15-d9470b4ac6ad)

```text
De retributie, vermeld in artikel 5, § 1, eerste lid, van het KLIP-decreet van 14 maart 2008, bedraagt 5 euro als de planaanvraagzone niet groter is dan 200 m².
```

### klip-fee-decree-2017 p-ce4a3105d9fc7ac8b04ed4a3 (cited by lk-61c62134-3f52-4cb8-aa15-d9470b4ac6ad)

```text
Een professionele planaanvrager kan in zijn planaanvraag aangeven dat hij ook plandata in vectorformaat wil ontvangen, waarvoor hij een bijkomende retributie van 5 euro verschuldigd is.
```

### klip-fee-decree-2017 p-bc299b641db6edae23fe7011 (cited by lk-61c62134-3f52-4cb8-aa15-d9470b4ac6ad)

```text
De Vlaamse minister, bevoegd voor de uitbouw van een geografische informatie-infrastructuur, kan de bedragen, vermeld in artikel 1 en 2, aanpassen met als doel de inkomsten en uitgaven van het KLIP in evenwicht te houden. Voor het bedrag, vermeld in artikel 1, worden de minimum- en maximumgrenzen vastgesteld op respectievelijk 5 en 8 euro als de planaanvraagzone niet groter is dan 200 m². Voor het bedrag, vermeld in artikel 2, worden de minimum- en maximumgrenzen vastgesteld op respectievelijk 5 en 30 euro.
```

### flemish-klip-decree-2008 p-360d849d67e2c853a928d4f2 (context by lk-61c62134-3f52-4cb8-aa15-d9470b4ac6ad)

```text
In het kader van het KLIP zullen er persoonsgegevens verwerkt worden. Het agentschap wordt hierbij aangewezen als de verwerkingsverantwoordelijke als vermeld in artikel 4, 7), van verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van richtlijn 95/46/EG (algemene verordening gegevensbescherming).
In het kader van het KLIP worden persoonsgegevens verwerkt om het doel van het KLIP, vermeld in artikel 3, te realiseren en om de taken uit te voeren die door dit decreet aan het agentschap worden toegewezen.
```

### flemish-klip-decree-2008 p-a6bff9ea39f2525e70793d32 (cited by lk-61c62134-3f52-4cb8-aa15-d9470b4ac6ad)

```text
§ 1. Per planaanvraag die via het KLIP wordt ingediend, is de planaanvrager een retributie van 10 euro verschuldigd aan het agentschap.
De Vlaamse Regering kan het bedrag van de retributie aanpassen of diversifiëren, een regeling vaststellen voor de gevallen waarin de retributie niet of te laat betaald wordt, en de nadere regels en praktische voorwaarden voor de inning van de retributie vaststellen.
```

### flemish-klip-decree-2008 p-b28d94bda027d27dcda66b7c (context by lk-61c62134-3f52-4cb8-aa15-d9470b4ac6ad)

```text
§ 2. De Vlaamse Regering kan nadere regels vaststellen voor het bepalen en aanrekenen van kosten voor andere functionaliteiten van het KLIP.
```

### klip-fee-decree-2017 p-73baaf9b2eb23a05f9a4aa21 (cited by lk-61c62134-3f52-4cb8-aa15-d9470b4ac6ad)

```text
Dit besluit treedt in werking op 1 januari 2018.
```

### flemish-gipod-klip-amendment-decree-2026-01-30 p-8d5658dbca37d468bb57da7a (context by lk-61c62134-3f52-4cb8-aa15-d9470b4ac6ad)

```text
Artikel 1. In artikel 1, 1°, van het besluit van de Vlaamse Regering van 9 december 2016 houdende de uitvoering van het decreet van 4 april 2014 houdende de uitwisseling van informatie over een inname van het openbaar domein in het Vlaamse Gewest en van het decreet van 10 november 2017 inzake maatregelen ter verlaging van de kosten voor de aanleg van elektronische communicatienetwerken met hoge snelheid en tot wijziging van diverse decreten, ingevoegd bij het besluit van de Vlaamse Regering van 9 september 2022, wordt de zinsnede "artikel 3, 1°, van het GIPOD-decreet van 4 april 2014" vervangen door de zinsnede "artikel 1, 2°, van het besluit van de Vlaamse Regering van 18 maart 2016 houdende de oprichting van het intern verzelfstandigd agentschap Digitaal Vlaanderen en de vaststelling van de werking, het beheer en de boekhouding van het Eigen Vermogen Digitaal Vlaanderen".
```

### flemish-gipod-klip-amendment-decree-2026-01-30 p-b81d32dcfc1e1ced4e7cf3f8 (cited by lk-61c62134-3f52-4cb8-aa15-d9470b4ac6ad)

```text
Art. 2. In het besluit van de Vlaamse Regering van 8 september 2017 tot diversificatie van het bedrag van de retributie voor een planaanvraag en het bepalen van een bijkomende retributie voor een andere functionaliteit van het KLIP als vermeld in artikel 5 van het KLIP-decreet van 14 maart 2008 wordt een artikel 3/1 ingevoegd, dat luidt als volgt:
"Art. 3/1. De bedragen, vermeld in artikel 5, § 1, eerste lid, van het KLIP-decreet van 14 maart 2008 en artikel 1, 2 en 3 van dit besluit, zijn gekoppeld aan de schommelingen van het indexcijfer en worden berekend met de volgende formule: geïndexeerd tarief = retributie x nieuw indexcijfer/basisindexcijfer waarbij:
1° basisindexcijfer: het indexcijfer van de consumptieprijzen van de maand november 2017;
2° nieuw indexcijfer: het indexcijfer van de consumptieprijzen van de tweede maand voor de maand waarin de geïndexeerde retributie ingaat;
3° retributie: de respectieve bedragen, vermeld in artikel 5, § 1, eerste lid, van het KLIP-decreet van 14 maart 2008 en artikel 1, 2 en 3 van dit besluit.
Het bedrag van de retributie wordt vanaf 1 februari 2026 jaarlijks geïndexeerd.
Het bedrag na de indexering wordt afgerond naar de hogere tien cent.
Voor de periode voor 1 februari 2026 worden geen bedragen ingevorderd die conform dit artikel worden geïndexeerd.".
```

### flemish-gipod-klip-amendment-decree-2026-01-30 p-b14677bf6c033592689fcdd9 (cited by lk-61c62134-3f52-4cb8-aa15-d9470b4ac6ad)

```text
Art. 3. Artikel 2 van dit besluit treedt in werking op 1 februari 2026.
```

### flemish-gipod-klip-amendment-decree-2026-01-30 p-5e1295051e5331fdf89b09b5 (context by lk-61c62134-3f52-4cb8-aa15-d9470b4ac6ad)

```text
Art. 4. De Vlaamse minister, bevoegd voor de digitalisering, is belast met de uitvoering van dit besluit.
```

### flemish-gipod-klip-amendment-decree-2026-01-30 p-971a6d55b1076d174c45ac60 (context by lk-61c62134-3f52-4cb8-aa15-d9470b4ac6ad)

```text
NL
FR
DE
Andere informatie en diensten van de overheid: www.belgium.be
Menu
Belgisch Staatsblad
Bijlage van de
Rechtspersonen
Justel
databank
FAQ
Home
Justel databank
Dossiernummer : 2026013001
Naar boven
Naar boven
```

### flemish-gipod-klip-amendment-decree-2026-01-30 p-fc37b7b2fbb6a624608a8adb (cited by lk-61c62134-3f52-4cb8-aa15-d9470b4ac6ad)

```text
Titel
2026000794
30 JANUARI 2026. - Besluit van de Vlaamse Regering tot wijziging van twee besluiten van de Vlaamse Regering tot uitvoering van het GIPOD en van het KLIP
Bron: Vlaamse Overheid
Publicatie: 5 februari 2026
Nummer: 2026000794
bladzijde: 5456
Dossiernummer: 2026-01-30/01
Inwerkingtreding : 15 februari 2026
Deze tekst heeft de volgende teksten gewijzigd:
2017010315 2017013440
```

### flemish-gipod-klip-amendment-decree-2026-01-30 p-ecfe14413a6262a88d89394c (context by lk-61c62134-3f52-4cb8-aa15-d9470b4ac6ad)

```text
Inhoudstafel
```

### ores-gas-connection-regulation-2014 p-c5d4c5c2af0631f5aeed6dbb (cited by lk-77eba064-8a55-49b9-bd5f-371e62b8cabf, lk-94da6fb3-4d31-4292-a574-7fb0309b9213)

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

### ores-gas-connection-regulation-2014 p-d0d127b90871b35f057e8c1f (cited by lk-77eba064-8a55-49b9-bd5f-371e62b8cabf, lk-94da6fb3-4d31-4292-a574-7fb0309b9213)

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

### ores-gas-connection-regulation-2014 p-5fda2126b1a9fa6c68cbafa4 (cited by lk-77eba064-8a55-49b9-bd5f-371e62b8cabf, lk-94da6fb3-4d31-4292-a574-7fb0309b9213)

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

### ores-gas-connection-regulation-2014 p-8e71fdaee0dc722a1a8afc69 (context by lk-82265e82-499a-4045-a6e5-d0856527f986)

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

### ores-gas-connection-regulation-2014 p-afcd98fd8fa896f903c85aaa (cited by lk-82265e82-499a-4045-a6e5-d0856527f986)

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

### ores-gas-connection-regulation-2014 p-7e627905c13a74907da494c3 (context by lk-82265e82-499a-4045-a6e5-d0856527f986)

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

### ores-gas-connection-regulation-2014 p-101938e5380559684cc1b6c2 (context by lk-94da6fb3-4d31-4292-a574-7fb0309b9213)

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

### ghent-works-execution-police-regulation p-a1ac1150208b36affc4d181a (context by lk-d47a6609-7e45-4317-98d4-132ff2e0d3d1)

```text
§6.Voor het voeren van publiciteit op werfafsluitingen, steigers of ander
materiaal dat gebruikt wordt bij het uitvoeren van werken, is een afzonderlijke
vergunning vereist.
```

### ghent-works-execution-police-regulation p-9b20ee0dcda098dd574b6aa3 (cited by lk-d47a6609-7e45-4317-98d4-132ff2e0d3d1)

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

### ghent-works-execution-police-regulation p-7a1c9145092248e7bbdc5826 (context by lk-d47a6609-7e45-4317-98d4-132ff2e0d3d1)

```text
Artikel 13
Dit reglement is niet van toepassing in het Havengebied zoals omschreven krachtens
het Havendecreet van 2 maart 1999 van het Vlaamse Gewest houdende het beleid
en het beheer van zeehavens, behalve in de woonstraten ervan
```

### klip-gigabit-decree-2026 p-e5cb1250b90df026b8b7c42e (context by lk-f4329111-8e63-4892-b9fe-26cd7cb1cd40)

```text
Aan artikel 11 van hetzelfde decreet, vervangen bij het decreet van 17 december 2021, wordt een paragraaf 5 toegevoegd, die luidt als volgt:
“§5. Er is geen verplichting om in te gaan op de sleufsynergieaanvraag, vermeld in paragraaf 3, als de zone van de sleufsynergieaanvraag kritieke nationale of Vlaamse kritieke infrastructuur omvat. De Vlaamse Regering kan een lijst van Vlaamse kritieke infrastructuur opstellen.”.
```

### klip-gigabit-decree-2026 p-6c2e4700eeceb3fa60c78fe8 (cited by lk-f4329111-8e63-4892-b9fe-26cd7cb1cd40)

```text
Aan hoofdstuk 5 van hetzelfde decreet, gewijzigd bij het decreet van 17 december 2021, wordt een artikel 11/1 toegevoegd, dat luidt als volgt:
“Art. 11/1. §1. Voor elk werk dat groter is dan 50 m2, geeft de initiatiefnemer, of de natuurlijke persoon of rechtspersoon die de initiatiefnemer heeft aangewezen, een projectaanvraag in het GIPOD in, uiterlijk zestig dagen voor de geplande start van het werk.
Als uiterlijk zes maanden voor de geplande start van de werkzaamheden een coördinatievergadering heeft plaatsgevonden, is de initiatiefnemer vrijgesteld van de verplichting, vermeld in het eerste lid. De coördinatievergadering wordt georganiseerd door de initiatiefnemer met als doel werkzaamheden in de grondwerkzone op elkaar af te stemmen. Als de samenwerkingszone van de volgende partijen overlapt met de grondwerkzone, nodigt de initiatiefnemer al de volgende partijen uit voor de coördinatievergadering:
1° de gemeente in kwestie;
2° de domeinbeheerders;
3° de maatschappijen voor geregeld vervoer;
4° de beheerders van kabels en leidingen.
De initiatiefnemer die de projectaanvraag, vermeld in het eerste lid, ingeeft in het GIPOD, bepaalt de termijn waarin de ontvangers van de projectaanvraag op de projectaanvraag moeten antwoorden. De termijn bedraagt minstens twintig dagen na de dag waarop de ontvangers van de projectaanvraag de projectaanvraag hebben ontvangen. Als de ontvanger van de projectaanvraag binnen die antwoordtermijn geen antwoord heeft verstrekt, geldt dat als een negatief antwoord van die ontvanger.
De initiatiefnemer die de projectvraag, vermeld in het eerste lid, ingeeft in het GIPOD, bepaalt de termijn waarin de ontvangers van de projectaanvraag die een positief antwoord hebben verstrekt binnen de termijn, vermeld in het derde lid, een grondwerk moeten koppelen. De termijn bedraagt minstens vijfenvijftig dagen na de dag waarop de ontvangers van de projectaanvraag de projectaanvraag hebben ontvangen.
Als de ontvangers van de projectaanvraag die een positief antwoord hebben verstrekt binnen de termijn, vermeld in het derde lid, geen grondwerk koppelen binnen de termijn, vermeld in het vierde lid, geldt dat als een negatief antwoord.
```

### klip-gigabit-decree-2026 p-94286962816dcaecb6dc3571 (cited by lk-f4329111-8e63-4892-b9fe-26cd7cb1cd40)

```text
§2. Er is geen verplichting om in te gaan op de projectaanvraag, vermeld in paragraaf 1, als de zone van de synergieaanvraag kritieke nationale of Vlaamse infrastructuur omvat. De Vlaamse Regering kan een lijst van Vlaamse kritieke infrastructuur opstellen.”.
```

### klip-gigabit-decree-2026 p-c4110a3878ad382d57dbd65b (context by lk-f4329111-8e63-4892-b9fe-26cd7cb1cd40)

```text
In hoofdstuk 10 van hetzelfde decreet wordt vóór artikel 16 een opschrift ingevoegd, dat luidt als volgt:
“Afdeling 1. Administratieve sancties”.
```

### klip-gigabit-decree-2026-justel p-68e40fe8727145a574c5e27e (context by lk-f4329111-8e63-4892-b9fe-26cd7cb1cd40)

```text
NL
FR
DE
Andere informatie en diensten van de overheid: www.belgium.be
Menu
Belgisch Staatsblad
Bijlage van de
Rechtspersonen
Justel
databank
FAQ
Home
Justel databank
Dossiernummer : 2026070301
Naar boven
Naar boven
```

### klip-gigabit-decree-2026-justel p-b8cf56478a2a57a4e7910082 (cited by lk-f4329111-8e63-4892-b9fe-26cd7cb1cd40)

```text
Titel
2026005305
3 JULI 2026. - Decreet tot wijziging van diverse regelingen, wat betreft de uitvoering van verordening (EU) 2024/1309 van het Europees Parlement en de Raad van 29 april 2024 inzake maatregelen om de kosten van de uitrol van elektronische communicatienetwerken met gigabitsnelheden te verlagen, tot wijziging van Verordening (EU) 2015/2120 en tot intrekking van Richtlijn 2014/61/EU (gigabitinfrastructuurverordening)
Bron: Vlaamse Overheid
Publicatie: 13 juli 2026
Nummer: 2026005305
bladzijde: 37195
Dossiernummer: 2026-07-03/01
Inwerkingtreding : 23 juli 2026
Deze tekst heeft de volgende teksten gewijzigd:
1992036312 2008201457 2013035861 2014035450 2017040792 1991021064
```

### klip-gigabit-decree-2026-justel p-865059a9ee34950a3d90a619 (context by lk-f4329111-8e63-4892-b9fe-26cd7cb1cd40)

```text
Inhoudstafel
HOOFDSTUK 1. - Inleidende bepaling
```

### eu-gigabit-infrastructure-act-2024-1309 p-f7a2c15973eb6f728c58dfe2 (context by lk-f4329111-8e63-4892-b9fe-26cd7cb1cd40)

```text
Artikel 18
Intrekking
1. Richtlijn 2014/61/EU wordt met ingang van 11 mei 2024 ingetrokken.
2. In afwijking van lid 1 van dit artikel blijven, wanneer de bepalingen van deze verordening ter vervanging van de bepalingen van Richtlijn 2014/61/EU vanaf een latere datum van toepassing zijn, de volgende overeenkomstige bepalingen van die richtlijn tot diezelfde datum van kracht, zoals hieronder uiteengezet:
a) | artikel 4, leden 2 en 3, artikel 4, lid 4, eerste zin, artikel 6, leden 1, 2, 3 en 5, en artikel 7, leden 1 en 2, van die richtlijn blijven van kracht tot en met 12 mei 2026;
b) | artikel 8, leden 1 tot en met 4, van die richtlijn blijft van kracht tot en met 12 februari 2026.
3. Verwijzingen naar de ingetrokken richtlijn gelden als verwijzingen naar deze verordening en worden gelezen volgens de concordantietabel in de bijlage.
```

### eu-gigabit-infrastructure-act-2024-1309 p-2a014a8e397da066df025d96 (cited by lk-f4329111-8e63-4892-b9fe-26cd7cb1cd40)

```text
Artikel 19
Inwerkingtreding en toepassing
1. Deze verordening treedt in werking op de derde dag na die van de bekendmaking ervan in het Publicatieblad van de Europese Unie.
2. Zij is van toepassing met ingang van 12 november 2025.
3. In afwijking van lid 2 van dit artikel:
a) | zijn artikel 5, lid 6, en artikel 11, lid 6, van toepassing met ingang van 11 mei 2024;
b) | is artikel 17 van toepassing met ingang van 15 mei 2024;
c) | is artikel 10, leden 1, 2 en 3, van toepassing met ingang van 12 februari 2026;
d) | zijn artikel 4, lid 3, artikel 6, lid 1, artikel 7, leden 2 en 3, en artikel 12, leden 1, 2 en 3, van toepassing met ingang van 12 mei 2026.
Deze verordening is verbindend in al haar onderdelen en is rechtstreeks toepasselijk in elke lidstaat.
Gedaan te Brussel, 29 april 2024.
Voor het Europees
De voorzitter
R. METSOLA
Parlement Voor de Raad
De voorzitter
M. MICHEL
(1) PB C 349 van 29.9.2023, blz. 116.
(2) Standpunt van het Europees Parlement van 23 april 2024 (nog niet bekendgemaakt in het Publicatieblad) en besluit van de Raad van 29 april 2024.
(3) Richtlijn (EU) 2018/1972 van het Europees Parlement en de Raad van 11 december 2018 tot vaststelling van het Europees wetboek voor elektronische communicatie (PB L 321 van 17.12.2018, blz. 36).
```

### eu-gigabit-infrastructure-act-2024-1309 p-d54207350bf721a7c404980d (context by lk-f4329111-8e63-4892-b9fe-26cd7cb1cd40)

```text
(4) Besluit (EU) 2022/2481 van het Europees Parlement en de Raad van 14 december 2022 tot vaststelling van het beleidsprogramma voor het digitale decennium tot 2030 (PB L 323 van 19.12.2022, blz. 4).
(5) Verordening (EU) 2023/588 van het Europees Parlement en de Raad van 15 maart 2023 tot vaststelling van het programma van de Unie voor beveiligde connectiviteit voor de periode 2023-2027 (PB L 79 van 17.3.2023, blz. 1).
(6) Richtlijn 2014/61/EU van het Europees Parlement en de Raad van 15 mei 2014 inzake maatregelen ter verlaging van de kosten van de aanleg van elektronischecommunicatienetwerken met hoge snelheid (PB L 155 van 23.5.2014, blz. 1).
(7) Aanbeveling (EU) 2020/1307 van de Commissie van 18 september 2020 betreffende een gemeenschappelijke toolbox van de Unie om de kosten van de uitrol van netwerken met zeer hoge capaciteit te verlagen en een tijdige en investeringsvriendelijke toegang tot 5G-radiospectrum te waarborgen, ter bevordering van de connectiviteit als ondersteuning van het economisch herstel na de COVID-19-crisis in de Unie (PB L 305 van 21.9.2020, blz. 33).
(8) Richtlijn 2002/77/EG van de Commissie van 16 september 2002 betreffende de mededinging op de markten voor elektronische-communicatienetwerken en -diensten (PB L 249 van 17.9.2002, blz. 21).
(9) Richtlijn (EU) 2022/2555 van het Europees Parlement en de Raad van 14 december 2022 betreffende maatregelen voor een hoog gezamenlijk niveau van cyberbeveiliging in de Unie, tot wijziging van Verordening (EU) nr. 910/2014 en Richtlijn (EU) 2018/1972 en tot intrekking van Richtlijn (EU) 2016/1148 (NIS 2-richtlijn) (PB L 333 van 27.12.2022, blz. 80).
(10) Aanbeveling (EU) 2020/2245 van de Commissie van 18 december 2020 betreffende relevante producten- en dienstenmarkten in de elektronische-communicatiesector die aan regelgeving ex ante kunnen worden onderworpen overeenkomstig Richtlijn (EU) 2018/1972 van het Europees Parlement en de Raad tot vaststelling van het Europees wetboek voor elektronische communicatie, 18.12.2020, C(2020) 8750 (PB L 439 van 29.12.2020, blz. 23).
(11) Richtlijn 2007/2/EG van het Europees Parlement en de Raad van 14 maart 2007 tot oprichting van een infrastructuur voor ruimtelijke informatie in de Gemeenschap (Inspire) (PB L 108 van 25.4.2007, blz. 1).
(12) Richtlijn 2010/31/EU van het Europees Parlement en de Raad van 19 mei 2010 betreffende de energieprestatie van gebouwen (PB L 153 van 18.6.2010, blz. 13).
(13) Richtlijn 2006/123/EG van het Europees Parlement en de Raad van 12 december 2006 betreffende diensten op de interne markt (PB L 376 van 27.12.2006, blz. 36).
(14) Verordening (EU) 2018/1724 van het Europees Parlement en de Raad van 2 oktober 2018 tot oprichting van één digitale toegangspoort voor informatie, procedures en diensten voor ondersteuning en probleemoplossing en houdende wijziging van Verordening (EU) nr. 1024/2012 (PB L 295 van 21.11.2018, blz. 1).
(15) Artikel 3, lid 1, punt a), van Verordening (EU) 2021/1058 van het Europees Parlement en de Raad van 24 juni 2021 inzake het Europees Fonds voor regionale ontwikkeling en het Cohesiefonds (PB L 231 van 30.6.2021, blz. 60).
(16) Artikel 8 van Verordening (EU) 2021/694 van het Europees Parlement en de Raad van 29 april 2021 tot oprichting van het programma Digitaal Europa en tot intrekking van Besluit (EU) 2015/2240 (PB L 166 van 11.5.2021, blz. 1).
(17) Artikel 3 van Verordening (EU) 2021/241 van het Europees Parlement en de Raad van 12 februari 2021 tot instelling van de herstel- en veerkrachtfaciliteit (PB L 57 van 18.2.2021, blz. 17).
(18) Verordening (EU) 2018/1971 van het Europees Parlement en de Raad van 11 december 2018 tot instelling van het Orgaan van Europese regulerende instanties voor elektronische communicatie (Berec) en het Bureau voor ondersteuning van Berec (Berec-Bureau), tot wijziging van Verordening (EU) 2015/2120 en tot intrekking van Verordening (EG) nr. 1211/2009 (PB L 321 van 17.12.2018, blz. 1).
(19) Verordening (EU) 2015/2120 van het Europees Parlement en de Raad van 25 november 2015 tot vaststelling van maatregelen betreffende open-internettoegang en tot wijziging van Richtlijn 2002/22/EG inzake de universele dienst en gebruikersrechten met betrekking tot elektronische-communicatienetwerken en -diensten en Verordening (EU) nr. 531/2012 betreffende roaming op openbare mobielecommunicatienetwerken binnen de Unie (PB L 310 van 26.11.2015, blz. 1).
(20) Verordening (EU) 2022/612 van het Europees Parlement en de Raad van 6 april 2022 betreffende roaming op openbare mobielecommunicatienetwerken binnen de Unie (PB L 115 van 13.4.2022, blz. 1).
(21) Richtlijn (EU) 2020/2184 van het Europees Parlement en de Raad van 16 december 2020 betreffende de kwaliteit van voor menselijke consumptie bestemd water (PB L 435 van 23.12.2020, blz. 1).
BIJLAGE
Concordantietabel
```

### eu-gigabit-infrastructure-act-2024-1309 p-024aa56d348552ac9fabeb30 (context by lk-f4329111-8e63-4892-b9fe-26cd7cb1cd40)

```text
Artikel 4
Transparantie over fysieke infrastructuur
1. Om overeenkomstig artikel 3 om toegang tot fysieke infrastructuur te kunnen verzoeken, heeft een exploitant het recht om op verzoek via een centraal informatiepunt elektronisch toegang te krijgen tot de volgende minimuminformatie over bestaande fysieke infrastructuur:
a) | gegeorefereerde locatie en route;
b) | type en huidig gebruik van de infrastructuur;
c) | een contactpunt.
Dergelijke minimuminformatie is toegankelijk , onder evenredige, niet-discriminerende en transparante voorwaarden en in ieder geval uiterlijk tien werkdagen na de datum van indiening van het verzoek om toegang tot informatie. In naar behoren gemotiveerde gevallen kan die termijn één keer worden verlengd met vijf werkdagen. Exploitanten die om toegang verzoeken, worden via een centraal informatiepunt in kennis gesteld van iedere verlenging van de termijn.
Elke exploitant die op grond van dit artikel om toegang tot informatie verzoekt, specificeert in welk geografisch gebied hij voornemens is elementen van VHC-netwerken of bijbehorende faciliteiten uit te rollen.
De toegang tot de minimuminformatie kan worden beperkt of geweigerd op voorwaarde dat dat noodzakelijk is met het oog op de veiligheid van bepaalde gebouwen die eigendom zijn of onder zeggenschap staan van overheidsinstanties, de veiligheid en integriteit van de netwerken, de nationale veiligheid, de veiligheid van nationale kritieke infrastructuur, de volksgezondheid of de openbare veiligheid, of om redenen van vertrouwelijkheid of handels- en bedrijfsgeheimen.
2. Bovenop de in lid 1, eerste alinea, bedoelde minimuminformatie kunnen de lidstaten informatie over bestaande fysieke infrastructuur vragen, zoals informatie over het bezettingsniveau van de fysieke infrastructuur.
3. Netwerkexploitanten en overheidsinstanties stellen ten minste de in lid 1 bedoelde minimuminformatie en, indien van toepassing, de in lid 2 bedoelde bijkomende informatie beschikbaar via een centraal informatiepunt en in elektronisch formaat, en elke actualisering van die informatie stellen zij onmiddellijk beschikbaar. Indien netwerkexploitanten of overheidsinstanties niet voldoen aan dit lid, kunnen de bevoegde autoriteiten verzoeken dat de ontbrekende in lid 1 bedoelde informatie binnen tien werkdagen na de datum van ontvangst van een dergelijk verzoek, in elektronische vorm beschikbaar wordt gesteld via een centraal informatiepunt, onverminderd de mogelijkheid voor de lidstaten om sancties op te leggen aan netwerkexploitanten en overheidsinstanties die eigenaar zijn van of zeggenschap hebben over fysieke infrastructuur wegens niet-naleving van die verplichting.
4. Gedurende een zo kort mogelijke overgangsperiode van ten hoogste twaalf maanden kunnen de lidstaten gemeenten met minder dan 3 500 inwoners vrijstellen van de in lid 3 bedoelde verplichting. De lidstaten stellen een stappenplan op met termijnen voor het beschikbaar stellen van de in lid 1 bedoelde minimuminformatie via een centraal informatiepunt in elektronisch formaat. Die vrijstellingen en de stappenplannen worden via een centraal informatiepunt bekendgemaakt. Tijdens die overgangsperiode zorgen die gemeenten ervoor dat de beschikbare informatie toegankelijk is voor exploitanten.
5. Netwerkexploitanten en overheidsinstanties voldoen op specifiek schriftelijk verzoek van een exploitant aan redelijke verzoeken om specifieke elementen van hun fysieke infrastructuur ter plaatse te inspecteren. In dergelijke verzoeken worden de betrokken elementen van de fysieke infrastructuur met het oog op de uitrol van elementen van VHC-netwerken of bijbehorende faciliteiten gespecificeerd. Verzoeken om inspecties ter plaatse van de gespecificeerde elementen van de fysieke infrastructuur worden onder evenredige, niet-discriminerende en transparante voorwaarden ingewilligd binnen één maand na de datum van ontvangst van het verzoek, met inachtneming van de in lid 1, vierde alinea, vastgestelde beperkingen. De lidstaten kunnen gedetailleerde voorschriften vaststellen met betrekking tot de administratieve aspecten van de verzoeken.
6. De lidstaten kunnen, op basis van naar behoren gerechtvaardigde en evenredige redenen, bepalen welke nationale kritieke infrastructuur zoals gedefinieerd in het nationale recht, of welke delen daarvan, niet onderworpen is (zijn) aan de verplichtingen van de leden 1, 3 en 5.
7. De leden 1, 3 en 5 zijn niet van toepassing indien:
a) | de fysieke infrastructuur in technisch opzicht niet geschikt is voor de uitrol van VHC-netwerken of bijbehorende faciliteiten;
b) | de verplichting tot het verstrekken van informatie over bepaalde bestaande soorten fysieke infrastructuur op grond van lid 1, eerste alinea, onevenredig zou zijn op basis van een door de lidstaten uitgevoerde kosten-batenanalyse en van overleg met belanghebbenden, of
c) | de fysieke infrastructuur niet onder de toegangsverplichtingen overeenkomstig artikel 3, lid 10, valt.
De rechtvaardiging, criteria en voorwaarden voor de toepassing van dergelijke uitzonderingen worden via een centraal informatiepunt bekendgemaakt en aan de Commissie meegedeeld.
8. Exploitanten die op grond van dit artikel toegang tot informatie krijgen, nemen passende maatregelen om ervoor te zorgen dat de vertrouwelijkheid en handels- en bedrijfsgeheimen worden gewaarborgd. Daartoe houden zij de informatie vertrouwelijk en gebruiken zij die uitsluitend voor de uitrol van hun netwerken.
```

### eu-gigabit-infrastructure-act-2024-1309 p-3b09cc7daff7fd3d0fc3eb3c (cited by lk-f4329111-8e63-4892-b9fe-26cd7cb1cd40; excerpt; retrieve the complete passage with source.passages)

```text
[... 2877 characters before]
diend door een onderneming die openbare elektronischecommunicatienetwerken aanbiedt of gemachtigd is die aan te bieden, en dat is gericht aan een onderneming die openbare elektronischecommunicatienetwerken aanbiedt of gemachtigd is die aan te bieden, kan als onredelijk worden beschouwd indien aan de twee volgende voorwaarden is voldaan:
a) | het verzoek heeft betrekking op een gebied dat het voorwerp is geweest van een van de volgende zaken: i) | een prognose van het bereik van breedbandnetwerken, met inbegrip van VHC-netwerken op grond van artikel 22, lid 1, van Richtlijn (EU) 2018/1972; ii) | een uitnodiging om het voornemen kenbaar te maken om VHC-netwerken uit te rollen op grond van artikel 22, lid 3, van Richtlijn (EU) 2018/1972; iii) | een openbare raadpleging bij de toepassing van staatssteunregels van de Unie;
b) | de verzoekende onderneming heeft geen blijk gegeven van haar voornemen om in het onder punt a) bedoelde gebied VHC-netwerken uit te rollen in een van de recentste van de in dat punt genoemde procedures voor de periode waarin het verzoek om coördinatie is ingediend.
Indien een verzoek om coördinatie op grond van de eerste alinea als onredelijk wordt beschouwd, rolt de onderneming die openbare elektronischecommunicatienetwerken aanbiedt of gemachtigd is die aan te bieden en die de coördinatie van civiele werken weigert, fysieke infrastructuur uit met voldoende capaciteit om aan mogelijke toekomstige redelijke behoeften voor toegang door derden te voldoen.
5. De lidstaten kunnen, op basis van naar behoren gerechtvaardigde en evenredige redenen, bepalen welke soorten civiele werken worden geacht van beperkte omvang te zijn, bijvoorbeeld in termen van waarde, grootte of duur, of verband houden met nationale kritieke infrastructuur, en kunnen worden vrijgesteld van de verplichting om civiele werken te coördineren op grond van lid 2. De rechtvaardiging, criteria en voorwaarden voor de toepassing van uitzonderingen voor dergelijke soorten civiele werken worden bekendgemaakt via een centraal informatiepunt.
De lidstaten kunnen besluiten dat overheidsinstanties die eigenaar zijn van of zeggenschap hebben over fysieke infrastructuur en netwerkexploitanten de leden 2 en 4 niet mogen toepassen op soorten civiele werken die verband houden met nationale kritieke infrastructuur of om redenen van nationale veiligheid die op grond van de eerste alinea van dit lid door de lidstaten zijn vastgesteld.
Overheidsinstanties die eigenaar zijn van of zeggenschap hebben over fysieke infrastructuur en netwerkexploitanten kunnen besluiten de leden 2 en 4 niet toe te passen op soorten werken waarvan de lidstaten op grond van de eerste alinea van dit lid hebben vastgesteld dat de omvang beperkt is.
6. Uiterlijk op 12 november 2025 verstrekt Berec, na raadpleging van de belanghebbenden, de nationale instanties voor geschillenbeslechting en andere bevoegde organen of agentschappen van de Unie in de relevante sectoren, naargelang het geval, en rekening houdend met beproefde beginselen en de specifieke situatie van elke lidstaat, in nauwe samenwerking met de Commissie, richtsnoeren voor de toepassing van dit artikel, met name met betrekking tot:
a) | de verdeling van de kosten in verband met de coördinatie van civiele werken zoals bedoeld in lid 1;
b) | de criteria waaraan de organen voor geschillenbeslechting zich moeten houden bi
[... 296 characters after]
```

### eu-gigabit-infrastructure-act-2024-1309 p-a71f8e2f43e79d90d83ed923 (context by lk-f4329111-8e63-4892-b9fe-26cd7cb1cd40)

```text
Artikel 6
Transparantie over geplande civiele werken
1. Met het oog op onderhandelingen over overeenkomsten met betrekking tot de coördinatie van civiele werken zoals bedoeld in artikel 5, stelt elke netwerkexploitant en elke overheidsinstantie die eigenaar is van of zeggenschap heeft over fysieke infrastructuur via een centraal informatiepunt de volgende minimuminformatie in elektronische vorm beschikbaar:
a) | de gegeorefereerde locatie en het type werken;
b) | de elementen van de betrokken fysieke infrastructuur;
c) | de datum waarop de werken naar verwachting zullen aanvangen en de duur ervan;
d) | de geraamde datum voor de indiening van het definitieve project bij de bevoegde autoriteiten met het oog op het verkrijgen van vergunningen, indien van toepassing;
e) | een contactpunt.
De netwerkexploitant en de overheidsinstantie die eigenaar is van of zeggenschap heeft over fysieke infrastructuur zorgen ervoor dat de in de eerste alinea bedoelde informatie voor geplande civiele werken in verband met zijn fysieke infrastructuur correct en actueel is en onmiddellijk beschikbaar wordt gesteld via een centraal informatiepunt, zodra de netwerkexploitant over de informatie beschikt voor zijn geplande civiele werkzaamheden in de komende zes maanden en, in ieder geval en indien een vergunning wordt beoogd, uiterlijk twee maanden voordat de vergunningsaanvraag voor het eerst bij de bevoegde autoriteiten wordt ingediend.
Exploitanten hebben het recht om op gemotiveerd verzoek via een centraal informatiepunt toegang te krijgen tot de in de eerste alinea bedoelde minimuminformatie in elektronische vorm. In het verzoek om toegang tot informatie wordt vermeld in welk gebied de verzoekende exploitant voornemens is elementen van VHC-netwerken of bijbehorende faciliteiten uit te rollen. Binnen tien werkdagen na de datum van ontvangst van het verzoek om toegang tot informatie wordt de gevraagde informatie onder evenredige, niet-discriminerende en transparante voorwaarden beschikbaar gesteld. In naar behoren gemotiveerde gevallen kan die termijn één keer worden verlengd met vijf werkdagen. De toegang tot de minimuminformatie mag alleen worden beperkt of geweigerd indien dat noodzakelijk is met het oog op de veiligheid en integriteit van de netwerken, de nationale veiligheid, de veiligheid van kritieke infrastructuur, de volksgezondheid of de openbare veiligheid, of om redenen van vertrouwelijkheid of handels- en bedrijfsgeheimen.
2. De lidstaten kunnen, op basis van naar behoren gerechtvaardigde en evenredige redenen, bepalen welke soorten civiele werken worden geacht van beperkte omvang te zijn, bijvoorbeeld in termen van waarde, grootte of duur, of verband houden met nationale kritieke infrastructuur, en welke noodsituaties of redenen van nationale veiligheid rechtvaardigen dat de verplichting om de minimuminformatie beschikbaar te stellen niet van toepassing is op grond van lid 1. De rechtvaardiging, criteria en voorwaarden voor de toepassing van uitzonderingen voor dergelijke soorten civiele werken worden bekendgemaakt via een centraal informatiepunt.
De lidstaten kunnen besluiten dat overheidsinstanties die eigenaar zijn van of zeggenschap hebben over fysieke infrastructuur en netwerkexploitanten lid 1 niet mogen toepassen op soorten civiele werken die verband houden met nationale kritieke infrastructuur of om redenen van nationale veiligheid die op grond van de eerste alinea van dit lid door de lidstaten zijn vastgesteld.
Overheidsinstanties die eigenaar zijn van of zeggenschap hebben over fysieke infrastructuur en netwerkexploitanten kunnen besluiten lid 1 niet toe te passen op informatie over soorten civiele werken die beperkt zijn in omvang en om de door de lidstaten op grond van de eerste alinea van dit lid vastgestelde noodredenen.
```

### flemish-gipod-decree-2014 p-99f3481021252dffe47169d6 (context by lk-f4329111-8e63-4892-b9fe-26cd7cb1cd40)

```text
In dit decreet wordt verstaan onder:
1° agentschap: het privaatrechtelijk vormgegeven extern verzelfstandigd agentschap Vlaams Datanutsbedrijf, opgericht krachtens het decreet van 2 december 2022 houdende machtiging tot oprichting van het privaatrechtelijk vormgegeven extern verzelfstandigd agentschap Vlaams Datanutsbedrijf in de vorm van een naamloze vennootschap;
2° ...
2° /1 ...;
2° /1/1 dringend grondwerk: een niet-geplande inname waarbij de openbare weg wordt opengebroken en die, onafhankelijk van de grootte, onmiddellijk moet worden uitgevoerd voor de veiligheid of voor de continuïteit van de nutsfunctie of dienstverlening, of om verdere schade te voorkomen;
2° /2 ...;
2° /3 ...;
3° evenement: een geplande inname voor een gebeurtenis waarbij muziek, kunst, cultuur, sport, religie, wetenschap, een economische activiteit, of een combinatie daarvan centraal staat;
3° /0/1 evenementenzone: een zone die de plaats van de geplande inname aangeeft voor de organisatie van een evenement;
3° /1 ...;
4° Generiek Informatieplatform Openbaar Domein, hierna GIPOD te noemen: het elektronisch informatiesysteem voor de uitwisseling van informatie over innames en geplande hinder en voor de ontsluiting voor het grote publiek over innames, geplande hinder en omleidingen;
5° ...
5° /1 geschillencommissie: de geschillencommissie, vermeld in artikel 16/4;
5°/1/1 Gigabitinfrastructuurverordening: verordening (EU) 2024/1309 van het Europees Parlement en de Raad van 29 april 2024 inzake maatregelen om de kosten van de uitrol van elektronischecommunicatienetwerken met gigabitsnelheden te verlagen, tot wijziging van Verordening (EU) 2015/2120 en tot intrekking van Richtlijn 2014/61/EU (Gigabitinfrastructuurverordening);
5° /2 grondwerk: een geplande inname waarbij de openbare weg wordt opengebroken;
5° /3 grondwerkzone: een zone, een adres, of de x/y-coördinaten die de plaats aangeven waar de openbare weg wordt opengebroken voor de uitvoering van grondwerken;
6° Grootschalig Referentie Bestand, hierna GRB te noemen: het databanksysteem, vermeld in artikel 2, 3°, van het decreet van 16 april 2004 houdende het Grootschalig Referentie Bestand;
6° /1 hinder: gevolgen van een inname voor de normale mobiliteit van een bepaalde doelgroep;
7° initiatiefnemer: de natuurlijke persoon of rechtspersoon die een inname uitvoert of laat uitvoeren;
7° /0/1 inname: een activiteit waardoor voor bepaalde of onbepaalde duur een bepaalde zone van de openbare weg wordt ingenomen om grondwerken, dringende grondwerken, werken of evenementen te realiseren;
```

### flemish-gipod-decree-2014 p-6db8908ee5b05f887ebb5b51 (cited by lk-f4329111-8e63-4892-b9fe-26cd7cb1cd40)

```text
7° /0/2 jaartoelating signalisatie: een toelating op jaarbasis om signalisatie te plaatsen;
7° /1 kritieke nationale infrastructuur: de infrastructuur die als kritiek is aangeduid ter uitvoering van de wet van 1 juli 2011 betreffende de beveiliging en de bescherming van kritieke infrastructuren;
7° /2 ...;
8° omleiding: een alternatieve route die de weggebruikers kunnen volgen in geval van een inname;
8° /1 project: een groepering van geplande innames, hinder en omleidingen die gecoördineerd worden uitgevoerd;
8° /2 projectaanvraag: een aanvraag van een initiatiefnemer tot samenwerking met andere initiatiefnemers, met als doel het creëren van een project om grondwerken, werken, of de combinatie van beide gecoördineerd uit te voeren;
8° /3 signalisatievergunning: de vergunning van de bevoegde overheid om voor de uitvoering van grondwerken, werken of evenementen signalisatie te plaatsen, conform artikel 78.1.1 van het koninklijk besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg. De signalisatievergunning kan in voorkomend geval ook de werfzone of evenementenzone aanduiden;
8° /4 sleufsynergie: de registratie van een samenwerking tussen initiatiefnemers om nutswerken in dezelfde sleuf gecoördineerd uit te voeren;
8° /5 sleufsynergieaanvraag: een aanvraag van een initiatiefnemer tot samenwerking met andere initiatiefnemers, met als doel het creëren van een sleufsynergie;
9° synergie: de registratie van een samenwerking tussen initiatiefnemers om welbepaalde werken gecoördineerd uit te voeren;
10° synergieaanvraag: een aanvraag van een initiatiefnemer tot samenwerking met andere initiatiefnemers, met als doel het creëren van een synergie;
11° verplaatsingswerk: een grondwerk voor de verplaatsing of de heraanleg van nutsleidingen, dat veroorzaakt wordt door een ander grondwerk;
12° werfzone: een zone die de plaats aangeeft van de geplande inname die nodig is voor de uitvoering van de grondwerken of werken, de stockage of doorgang van materiaal, werfvoertuigen en toestellen en de veilige doorgang van voetgangers en fietsers;
13° werk: een geplande inname, met uitzondering van een inname voor grondwerken of evenementen;
```

### flemish-gipod-decree-2014 p-c07249f3d02846aeb6bb196c (context by lk-f4329111-8e63-4892-b9fe-26cd7cb1cd40)

```text
Het GIPOD is het unieke uitwisselingsplatform dat de volgende doelstellingen heeft:
1° hinder door geplande innames op openbaar domein minimaliseren, in het bijzonder door de afstemming tussen grondwerken te faciliteren en conflicten tussen geplande innames te vermijden;
2° een overzicht bieden van de locatie en de initiatiefnemer van de geregistreerde innames op het openbaar domein;
3° de informatiestromen en administratieve processen die gerelateerd zijn aan innames op het openbaar domein optimaliseren en vereenvoudigen;
4° toegang geven tot informatie in het GIPOD aan de diensten die het algemeen belang behartigen zodat ze hun dienstverlening kunnen verzekeren;
5° het principe van unieke gegevensinzameling realiseren door data en systemen te linken.
Naast de doelstellingen, vermeld in het eerste lid, voert het GIPOD de doelstelling, vermeld in artikel 1, lid 1, van de Gigabitinfrastructuurverordening, uit.
```

### flemish-gipod-decree-2014 p-1f5ea6647be7806e4b7bd2a9 (context by lk-f4329111-8e63-4892-b9fe-26cd7cb1cd40)

```text
De gemeente, of een natuurlijk persoon of rechtspersoon die de gemeente heeft aangewezen, geeft de hinder die de inname veroorzaakt in het GIPOD in als een geplande inname leidt tot minstens een van de volgende situaties:
1° er wordt een rijstrook ingenomen, inclusief de inname van de rijstrook door de verplichte gang voor fietsers of voetgangers;
2° er wordt een deel van een rijstrook ingenomen, inclusief de inname van de rijstrook door de verplichte gang voor fietsers of voetgangers, waardoor er een beurtelingse voorrangsregeling moet worden ingesteld of het gebruik van tijdelijke verkeerslichten;
3° eenrichtingsverkeer wordt opgeheven of ingesteld;
4° een straat wordt afgesloten;
5° er wordt een omleiding ingesteld.
Bij hinder wordt minstens een duidelijke beschrijving ingegeven van de hinder en van de hinderzone waarin de hinder zich bevindt en ook van de gevolgen van de hinder, rekening houdend met de informatie die op dat moment beschikbaar is. Die informatie wordt zo nauwkeurig mogelijk ingetekend op basis van het GRB.
In het tweede lid wordt verstaan onder hinderzone: de plaats op de openbare weg waar de gevolgen van een inname zich voordoen.
De initiatiefnemer of een natuurlijk of rechtspersoon die de initiatiefnemer heeft aangewezen, dient de aanvraag tot een signalisatievergunning in met de vereiste gegevens conform artikel 8, § 5, en artikel 9, § 3.
```

### flemish-gipod-decree-2014 p-0d424b20f8ea420e5675c2cf (cited by lk-f4329111-8e63-4892-b9fe-26cd7cb1cd40)

```text
Om samenwerkingsaanvragen van andere initiatiefnemers te kunnen ontvangen en beantwoorden, geeft elke initiatiefnemer in het GIPOD een samenwerkingszone in die minstens zijn bestaande werkingsgebied dekt. Die ingegeven zone bepaalt het gebied waarvoor de initiatiefnemer samenwerkingsaanvragen ontvangt.
De samenwerkingsaanvraag, vermeld in het eerste lid, kan bestaan uit een sleufsynergieaanvraag of een projectaanvraag.
```

### flemish-gipod-decree-2014 p-2a9564610d4a8904a9140f25 (context by lk-f4329111-8e63-4892-b9fe-26cd7cb1cd40)

```text
Als een omleiding wordt ingesteld voor een grondwerk, een werk of een evenement, wordt die in het GIPOD ingegeven.
De Vlaamse Regering bepaalt:
1° de informatie die minstens moet worden ingegeven bij de omleiding;
2° de procedure die de verschillende betrokken actoren moeten volgen bij het ingeven van een omleiding in het GIPOD;
3° de verantwoordelijkheden voor de betrokken actoren bij de ingave en het beheer van informatie over de omleiding in het GIPOD;
4° de uiterlijke termijnen waarbinnen de omleidingen in het GIPOD moeten zijn ingegeven.
```

