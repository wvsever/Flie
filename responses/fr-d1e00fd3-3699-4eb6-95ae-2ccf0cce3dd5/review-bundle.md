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
  "seconds": 14.8,
  "detail": "run by the remote factory executor at 606717b61716be963bbdce00ee953b55e0d2a2d8"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 8.3,
  "detail": "run by the remote factory executor at 606717b61716be963bbdce00ee953b55e0d2a2d8"
 }
]
```

## lk-005dc548-e369-4c16-9360-60d667858c48

- inputSha256: `cfe7824589eb794e370efc4d2adeebf0fa8680d004cbd0158a54808b69df23df`
- dependencyDigests: `{}`
- passages: walloon-gas-distribution-technical-regulation-2007/p-52c2b1df27bd60b447f7e0c5 (context), walloon-gas-distribution-technical-regulation-2007/p-24e01ee4c578d8e5093daab7 (cited), walloon-gas-distribution-technical-regulation-2007/p-921ddff437c66a860408721f (context), walloon-gas-distribution-technical-regulation-2007/p-09dcf003cf4c4f2ca463547a (context), walloon-gas-distribution-technical-regulation-2007/p-35d7d00b841e32540fbc7cee (cited), walloon-gas-distribution-technical-regulation-2007/p-850688b6499ec90c92e025a2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-005dc548-e369-4c16-9360-60d667858c48","kind":"obligation","title":"GRD access to the network user's own installations under the Walloon gas technical regulation (R.T. Gaz, Government decree of 12 July 2007), art. 20, § 3: the network user (URD) recognises the distribution system operator's (GRD) right to access its installations, even while they are in use, when reasons of safety, operation or network management require it","jurisdiction":"BE-WAL","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"walloon-gas-distribution-technical-regulation-2007","passageId":"p-24e01ee4c578d8e5093daab7","quote":"§3. L'URD reconnaît au GRD le droit d'accéder à ses installations, même en cours d'utilisation, lorsque des raisons de sécurité, d'exploitation ou de gestion du réseau l'exigent."},{"id":"e2","sourceId":"walloon-gas-distribution-technical-regulation-2007","passageId":"p-35d7d00b841e32540fbc7cee","quote":"comprend les prescriptions et règles relatives à la gestion du réseau de distribution et à son accès."}],"actor":{"text":"The URD (network user) whose installations are concerned; a contractor working on those installations is bound only through its contract with the URD.","evidenceIds":["e1"]},"action":{"text":"Recognises the GRD's right to access its installations, even while they are in use.","evidenceIds":["e1"]},"conditions":[{"text":"Only when reasons of safety, operation or network management require it.","evidenceIds":["e1"]},{"text":"Scope: the R.T. Gaz contains the rules on the management of and access to the Walloon gas distribution network (art. 1).","evidenceIds":["e2"]}],"limitations":["Source: Walloon Government decree of 12 July 2007 on the revision of the technical regulation for the management of gas distribution networks and access to them (R.T. Gaz), archived as walloon-gas-distribution-technical-regulation-2007 (Wallex web text, French); binding regulation.","In-force status: the archived Wallex text of the R.T. Gaz (walloon-gas-distribution-technical-regulation-2007) shows 'En vigueur du 21/08/2007 au ...', with no end date, and the archived CWaPE register of regulations and model contracts (cwape-regulations-and-contracts-register; agency page, not law) states that the decree of 12 July 2007 entered into force on its publication in the Moniteur belge on 21 August 2007; whether the Wallex text includes every later amendment was not checked.","'URD' (utilisateur du réseau de distribution) is the network user whose internal installation is connected, normally the building owner or occupant; a construction company is the URD only for its own premises and otherwise acts for the URD or owner, so the duties fall on the client unless the contract transfers them.","Consequence not claimed here: in case of a manifest refusal by the URD to comply with §§ 2 and 3, the GRD may interrupt the URD's access to its network in accordance with art. 131 (art. 20, § 4); interruption is stated in lk-24d45954-c25a-43be-bd55-89469102e827. The access duty for installations on the URD's site that the GRD owns or uses (art. 17, § 2) is stated in lk-745c08a6-6658-4489-bc10-6a69d60a40ef; the ORES IV.k access term in lk-1c703d03-9b08-45f0-bb44-bc5104feba1c.","LR5 improvement 2026-12-24 (claude-w25-imp): created as an atomic successor of lk-79adeec6-10f4-49f1-a575-19782ab48daa, which the blind Opus initial review claude-w25-rev-b (package lp-8dae762669005d3d9f29992a) found joined this rule with R.T. Gaz art. 17, § 2 and the ORES IV.k access term and cost recovery. Quotations re-checked against the archived text.","Research proposition only (PROPOSED, review null): not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-79adeec6-10f4-49f1-a575-19782ab48daa","evidenceIds":["e1"],"note":"Atomic successor: R.T. Gaz art. 20, § 3."}]}
```

## lk-1c703d03-9b08-45f0-bb44-bc5104feba1c

- inputSha256: `dc51b4489af768be572e04a457cf4f70afa7c342a53ed502a3eb55bb81d79959`
- dependencyDigests: `{"lk-005dc548-e369-4c16-9360-60d667858c48": "cfe7824589eb794e370efc4d2adeebf0fa8680d004cbd0158a54808b69df23df", "lk-745c08a6-6658-4489-bc10-6a69d60a40ef": "20c3cc6d422e74b701a05dcb2c86eef5b2d3d5563c2ddfb120add6af4d2a5997"}`
- passages: ores-gas-connection-regulation-2014/p-48d5d9316f031b5fc9717540 (context), ores-gas-connection-regulation-2014/p-30601f05a5444b8100abacbe (cited), ores-gas-connection-regulation-2014/p-3b4f7d75ce1f7df4ec20826b (context), ores-gas-connection-regulation-2014/p-8e71fdaee0dc722a1a8afc69 (context), ores-gas-connection-regulation-2014/p-afcd98fd8fa896f903c85aaa (cited), ores-gas-connection-regulation-2014/p-7e627905c13a74907da494c3 (context), walloon-gas-distribution-technical-regulation-2007/p-404809cd50f6aa86f21300a6 (context), walloon-gas-distribution-technical-regulation-2007/p-becc2f06f23ac5612d6ba6b3 (cited), walloon-gas-distribution-technical-regulation-2007/p-6c6ac840b312bb23950c12b3 (context), walloon-gas-distribution-technical-regulation-2007/p-52c2b1df27bd60b447f7e0c5 (context), walloon-gas-distribution-technical-regulation-2007/p-24e01ee4c578d8e5093daab7 (cited), walloon-gas-distribution-technical-regulation-2007/p-921ddff437c66a860408721f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1c703d03-9b08-45f0-bb44-bc5104feba1c","kind":"obligation","title":"ORES gas connection regulation (2014), section IV.k (operator term approved by CWaPE, not law; connections below 250 m³(n)/h): the network user (URD) undertakes to ensure easy access at any time to its installations and to the connection, including the meter, for the distribution system operator (GRD) and its staff, even on a simple verbal request, so that the GRD can carry out operating manoeuvres, exercise its right of control and generally perform its obligations; the term is subordinate to the binding R.T. Gaz arts. 17, § 2 (lk-745c08a6) and 20, § 3 (lk-005dc548)","jurisdiction":"BE-WAL","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-30601f05a5444b8100abacbe","quote":"L’URD s’engage à assurer l’accès aisé, à tout moment, à ses installations et au raccordement (en ce\ncompris le dispositif de comptage) au profit du GRD et de ses préposés, même sur simple demande\nverbale, afin de lui permettre d’accomplir des manœuvres d’exploitation, d’exercer son droit de\ncontrôle et d’exécuter en général ses obligations."},{"id":"e2","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-afcd98fd8fa896f903c85aaa","quote":"l’URD est le seul tenu et bénéficiaire des obligations et droits le concernant issus du\nprésent Règlement"},{"id":"e3","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-afcd98fd8fa896f903c85aaa","quote":"En cas de contradiction entre le présent document et le R.T. Gaz,\nles dispositions de ce dernier primeront."},{"id":"e4","sourceId":"walloon-gas-distribution-technical-regulation-2007","passageId":"p-becc2f06f23ac5612d6ba6b3","quote":"§2. Le GRD a le droit d'accéder à toutes les installations sur lesquelles il possède le droit de propriété ou de jouissance et qui se trouvent sur le site de l'URD. L'URD veille à ce que le GRD y ait un accès permanent ou prend les mesures nécessaires pour le lui donner immédiatement et en tout temps sur simple requête verbale d'un délégué qualifié du GRD."},{"id":"e5","sourceId":"walloon-gas-distribution-technical-regulation-2007","passageId":"p-24e01ee4c578d8e5093daab7","quote":"§3. L'URD reconnaît au GRD le droit d'accéder à ses installations, même en cours d'utilisation, lorsque des raisons de sécurité, d'exploitation ou de gestion du réseau l'exigent."}],"actor":{"text":"The URD, which under ORES section II is the only party bound by and entitled to the obligations and rights of the regulation concerning it; a contractor acting for the URD is bound only through its contract with the URD.","evidenceIds":["e1","e2"]},"action":{"text":"Ensures easy access at any time to its installations and to the connection, including the metering device, for the GRD and its staff, even on a simple verbal request.","evidenceIds":["e1"]},"conditions":[{"text":"Purpose stated in IV.k: the access is to allow the GRD to carry out operating manoeuvres, to exercise its right of control and generally to perform its obligations.","evidenceIds":["e1"]},{"text":"Binding context: for installations on the URD's site that the GRD owns or uses, R.T. Gaz art. 17, § 2 requires the URD to ensure permanent access or to give it immediately and at any time on a simple oral request of a qualified GRD delegate (stated in lk-745c08a6); for the URD's own installations, R.T. Gaz art. 20, § 3 recognises the GRD's right of access, even while in use, when safety, operation or network management require it (stated in lk-005dc548). Whether the ORES term reaches further than art. 20, § 3 is not determined here; in case of contradiction the R.T. Gaz prevails (ORES section II).","evidenceIds":["e4","e5","e3"]}],"limitations":["Source: ORES 'Règlement de raccordement au réseau de distribution gaz' for connection capacity below 250 m³(n)/h, as approved by the CWaPE management committee on 24 April 2014 (erratum 16 May 2014), archived PDF SHA-256 6dceb5d8…; Poppler text extraction. These are distribution-system-operator connection conditions approved by the Walloon regulator, not legislation; they are subordinate to the Walloon gas technical regulation (R.T. Gaz, AGW of 12 July 2007, archived as walloon-gas-distribution-technical-regulation-2007), which prevails in case of conflict.","In-force status: the regulation says it may be adapted at any time with CWaPE approval and that a new version published on the ORES website replaces it. The archived CWaPE register of regulations and model contracts (cwape-regulations-and-contracts-register; agency page, not law, which refers to events of November 2026) lists for all GRDs the 'Règlement Synergrid raccordement < 250 m³ (n)/h (distribution)' with approved version 24 April 2014, and states that the Walloon Government decree of 12 July 2007 (R.T. Gaz) entered into force on its publication in the Moniteur belge on 21 August 2007; the archived Wallex text of the R.T. Gaz (walloon-gas-distribution-technical-regulation-2007) shows 'En vigueur du 21/08/2007 au ...', with no end date. Whether a newer ORES version has been published on the ORES website, and whether the Wallex text includes every later amendment of the R.T. Gaz, was not checked.","'URD' (utilisateur du réseau de distribution) is the network user whose internal installation is connected, normally the building owner or occupant; a construction company is the URD only for its own premises and otherwise acts for the URD or owner, so the duties fall on the client unless the contract transfers them.","The cost recovery from the URD or the building owner when the GRD cannot access an installation to intervene (IV.k) is stated in lk-3bb9946b-b4c1-44aa-bd11-3bf151587d39. The separate IV.k cost rule where the GRD cannot reach the meter to carry out a cut-off (including energy unduly taken and any compensation for damage to the meter or connection, p-d8a7e5958731ad1f466a1df2), access without notice on serious suspicion of fraud (same passage) and the interruption of access where the connection becomes inaccessible (lk-24d45954-c25a-43be-bd55-89469102e827) were read and are not claimed here.","LR5 improvement 2026-12-24 (claude-w25-imp): created as an atomic successor of lk-79adeec6-10f4-49f1-a575-19782ab48daa, which the blind Opus initial review claude-w25-rev-b (package lp-8dae762669005d3d9f29992a) found joined R.T. Gaz arts. 17, § 2 and 20, § 3, the ORES IV.k access term and the IV.k cost recovery; the quotation of IV.k now includes its purpose clause (initial review claude-w25-rev-a), so the term is no longer described as unconditional access, and the in-force limitation uses the archived CWaPE register (final review claude-w25-rev-b, package lp-3aa73c15845aeade736cf917). Quotations re-checked against the archived texts.","Research proposition only (PROPOSED, review null): not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-79adeec6-10f4-49f1-a575-19782ab48daa","evidenceIds":["e1","e2"],"note":"Atomic successor: ORES IV.k access term."},{"type":"DEPENDS_ON","target":"lk-745c08a6-6658-4489-bc10-6a69d60a40ef","evidenceIds":["e4","e3"],"note":"The binding access duty for GRD-owned or GRD-used installations on the URD's site (R.T. Gaz art. 17, § 2) is stated in lk-745c08a6; the ORES IV.k term is subordinate to it."},{"type":"DEPENDS_ON","target":"lk-005dc548-e369-4c16-9360-60d667858c48","evidenceIds":["e5","e3"],"note":"The binding access right of the GRD to the URD's own installations (R.T. Gaz art. 20, § 3) is stated in lk-005dc548; the ORES IV.k term is subordinate to it."}]}
```

## lk-22ba23b0-8b33-429b-8d3e-38d9599d0891

- inputSha256: `89183c00bbebbaae9c6050b17256afc81bec0689d12a32d5fe08af2e2bc7e7e0`
- dependencyDigests: `{"lk-90595bc0-ce9f-4537-8988-3b90ec8b6cdd": "202dbc74e5b9aaac63cc01a34a2bf031ce156ebb17ae8d387edeab4ff49bc829", "lk-b1778c04-481f-49fe-b21e-37a4181deeff": "f3b3a546971f53b73b983575f3241945e5abc8492493b1d66a26802ed6e1b681"}`
- passages: walloon-worksite-signalling-decree-2020/p-cdb27db8cec0f6878d3eefdc (context), walloon-worksite-signalling-decree-2020/p-feda4880729267aacbd013f8 (cited), walloon-worksite-signalling-decree-2020/p-066ca7623262c3f43c8e4ce6 (context), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-50bf46de0b08edf3b68131b9 (context), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-c5c5255fe54fb54356153af5 (cited), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-6503517099f8168cf958f953 (context), walloon-worksite-signalling-decree-2020/p-f70259084ced33af36e87607 (context), walloon-worksite-signalling-decree-2020/p-70e9d5bce4b787b270be14a3 (cited), walloon-worksite-signalling-decree-2020/p-dd0a394e64a459594b089656 (context), walloon-worksite-signalling-decree-2020/p-803e47bc430424fb85194b1b (context), walloon-worksite-signalling-decree-2020/p-5bbc4b784641c801bd7e987b (cited), walloon-worksite-signalling-decree-2020/p-9ec2059d1a2ef087414d1a2c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-22ba23b0-8b33-429b-8d3e-38d9599d0891","kind":"reference","title":"Walloon government decree of 16 December 2020 on signalling works, art. 57: daytime-only works (category 5) that strongly hinder traffic on motorways and roads above 90 km/h follow the category 1 signalling, with a type III FLR device carrying A31 at 100 m, guidance by type I beacons at most 5 m apart with at least one D1, on motorways F79 to F85 in a type I frame device at 1,500 and 750 m and a 70 km/h C43 at 250 m, distance signalling repeated on the left only when the left or middle lane is occupied, and without temporary lighting or lane markings","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-feda4880729267aacbd013f8","quote":"De signalisatie bedoeld in de hoofdstukken 2 en 3 is van toepassing voor werken van 5de categorie overdag alleen op de autosnelwegen en op andere openbare wegen waar de maximum toegelaten snelheid hoger is dan 90 km/u, waarbij het verkeer sterk wordt gehinderd, met uitzondering van de dubbele rijstrookvermindering bedoeld in artikel 23, § 1, tweede lid."},{"id":"e2","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-feda4880729267aacbd013f8","quote":"1° moet een FLR-inrichting van het type III bedoeld in bijlage 3, uitgerust met het verkeersbord A31, op 100 m afstand van de werken worden geplaatst;"},{"id":"e3","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-feda4880729267aacbd013f8","quote":"3° worden op de autosnelwegen, de verkeersborden F79 tot F85 geplaatst op 1.500 m en herhaald op 750 m;\n4° wordt op de autosnelwegen het verkeersbord C43 dat de snelheid beperkt tot 70 km/u geplaatst op 250 m. Het moet niet herhaald worden."},{"id":"e4","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-feda4880729267aacbd013f8","quote":"Het gebruik van verkeerskegels van type IId als bedoeld in bijlage 2 is toegestaan voor zijdelingse signalisatie Tijdelijke verlichting en overlangse voorlopige markeringen zijn niet nodig"},{"id":"e5","sourceId":"walloon-road-supervision-signalling-decree-2007-12-19-fr","passageId":"p-c5c5255fe54fb54356153af5","quote":"La signalisation des chantiers établis sur la voie publique incombe à celui qui exécute les travaux."},{"id":"e6","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-70e9d5bce4b787b270be14a3","quote":"Dit besluit treedt in werking op 1 maart 2021."},{"id":"e7","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-feda4880729267aacbd013f8","quote":"(1)<BWG 2024-06-06/35, art. 21, 002; Inwerkingtreding : 28-11-2024>"},{"id":"e8","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-feda4880729267aacbd013f8","quote":"De signalisatie op afstand wordt echter alleen herhaald aan de linkerkant als de werken de linker- of middenbaan in de richting van het werk bezet houden."},{"id":"e9","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-feda4880729267aacbd013f8","quote":"2° wordt de geleiding aangebracht door een van dan de inrichtingen van het type I bedoeld in bijlage 2;"},{"id":"e10","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-feda4880729267aacbd013f8","quote":"Met betrekking tot lid 3, 2°, zijn deze bakens maximum 5 m van elkaar verwijderd en uitgerust met ten minste één verkeersbord D1."},{"id":"e11","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-feda4880729267aacbd013f8","quote":"Met betrekking tot lid 3, 3°, moeten deze verkeersborden opgenomen worden in een kaderinrichting van type I bedoeld in bijlage 3. Ze worden niet links van de rijbaan herhaald en mogen verkleind zijn (1100 mm (hoogte) x 1300 mm (breedte))."},{"id":"e12","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-5bbc4b784641c801bd7e987b","quote":"1° werken die het verkeer sterk hinderen : het betreft werken die op welke plaats ook, zo breed zijn dat ten minste één rijstrook of de breedte van één rijstrook onttrokken wordt aan het verkeer;"}],"actor":{"text":"Whoever carries out works on the public road in the Walloon Region.","evidenceIds":["e5"]},"action":{"text":"Apply the category 1 signalling of chapters II and III with the changes of art. 57: before the works, a type III FLR device of annex 3 with sign A31 at 100 m; guidance by one of the type I devices of annex 2, those beacons at most 5 m apart and carrying at least one D1 sign; on motorways, signs F79 to F85 at 1,500 m, repeated at 750 m, in a type I frame device of annex 3; on motorways, a C43 sign limiting speed to 70 km/h at 250 m, not repeated.","evidenceIds":["e1","e2","e3","e9","e10","e11"]},"conditions":[{"text":"The works strongly hinder traffic: at any place they are so wide that at least one lane, or the width of one lane, is withdrawn from traffic (art. 1, 1°).","evidenceIds":["e1","e12"]}],"exceptions":[{"text":"The double lane reduction of art. 23, § 1, second paragraph, is not required.","evidenceIds":["e1"]},{"text":"The distance signalling is repeated on the left only when the works occupy the left or middle lane in the direction of the works.","evidenceIds":["e8"]},{"text":"Signs F79 to F85 are not repeated on the left of the carriageway and may be reduced to 1100 mm (height) x 1300 mm (width).","evidenceIds":["e11"]},{"text":"Type IId cones may be used for side signalling; temporary lighting and provisional lane markings are not needed.","evidenceIds":["e4"]}],"timing":[{"text":"The decree has applied since 1 March 2021; the current wording of this article since 28 November 2024.","evidenceIds":["e6","e7"]}],"quantities":[{"text":"FLR device at 100 m; F79 to F85 at 1,500 m and 750 m; C43 (70 km/h) at 250 m; guidance beacons at most 5 m apart; reduced F79 to F85 signs 1100 mm x 1300 mm.","evidenceIds":["e2","e3","e10","e11"]}],"limitations":["Read on the archived Dutch Justel consolidation (text updated to 18 November 2024). The French version is not archived: on 24 December 2026 Justel answered the request for it with a CAPTCHA page, which was not bypassed; it is listed for download through the hosted acquisition. The Dutch text has visible drafting and translation slips elsewhere (arts. 9 and 68, § 2), so compare the French text before relying on the wording.","The decree refers to signs of the 1975 Road Code, which the Walloon decree of 17 July 2025 repeals from 1 June 2027 (regulatory register). How those references read from that date was not researched.","The article was amended by the Walloon government decree of 6 June 2024, in force 28 November 2024 according to the Justel note; that decree is not archived and the earlier wording was not compared.","The drawings in the annexes (devices, beacons, barriers) are not in the archived copy, which refers to the Official Gazette of 11 February 2021. Annex text that is archived, such as dimensions and minimum heights, is not recorded here.","The authorisation of the 2007 decree, art. 10, § 2, may add signs or adapt the speed limit; it was not possible to read any individual authorisation or municipal rule.","LR5 improvement 2026-12-24: added the parts of art. 57 that the record left out (repetition on the left only when the left or middle lane is occupied; type I guidance beacons at most 5 m apart with at least one D1; F79 to F85 in a type I frame device, not repeated on the left, reducible to 1100 x 1300 mm), limited the double lane reduction exception to art. 23, § 1, second paragraph, and added the art. 1, 1° definition of strongly hindering works as a condition and dependency.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"legalValidity":{"entryIntoForce":{"status":"KNOWN","value":"2021-03-01","evidenceIds":["e6"]},"applicationFrom":{"status":"KNOWN","value":"2024-11-28","evidenceIds":["e7"],"note":"Date of the current wording of the article according to the Justel amendment note."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; amendments after the archived version were not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"DEPENDS_ON","target":"lk-b1778c04-481f-49fe-b21e-37a4181deeff","evidenceIds":["e1"],"note":"Category 5 is defined in art. 18, 5°."},{"type":"DEPENDS_ON","target":"lk-90595bc0-ce9f-4537-8988-3b90ec8b6cdd","evidenceIds":["e1","e12"],"note":"Works that strongly hinder traffic are defined in art. 1, 1°."}]}
```

## lk-3878be20-9e02-496e-98b7-f290f1eb4c52

- inputSha256: `61d5c823b9fbc362623fc2426c845b3cc3130efd6969767e816336b5e4cc3a25`
- dependencyDigests: `{"lk-1e2de4d7-be16-4e36-955b-4cfac967c5d0": "ee94de64f748f9c9f566ea191e5d4bd3e44b6d8c4977011bf509f39685b4a308"}`
- passages: ores-gas-connection-regulation-2014/p-3b4f7d75ce1f7df4ec20826b (context), ores-gas-connection-regulation-2014/p-d8a7e5958731ad1f466a1df2 (cited), ores-gas-connection-regulation-2014/p-e0f4a23340793d413e2bf6c8 (context), ores-gas-connection-regulation-2014/p-8e71fdaee0dc722a1a8afc69 (context), ores-gas-connection-regulation-2014/p-afcd98fd8fa896f903c85aaa (cited), ores-gas-connection-regulation-2014/p-7e627905c13a74907da494c3 (context), walloon-gas-distribution-technical-regulation-2007/p-020ddd37f2ca2a286248df8f (context), walloon-gas-distribution-technical-regulation-2007/p-aef29745394a5365abdde89c (cited), walloon-gas-distribution-technical-regulation-2007/p-f983fcf71024e6b5c5808a67 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3878be20-9e02-496e-98b7-f290f1eb4c52","kind":"obligation","title":"ORES gas connection regulation (2014), section IV.k: for ORES connections below 250 m³(n)/h the regulation repeats, as a contract term binding the URD, the binding R.T. Gaz art. 105 rule (stated for every Walloon gas connection in lk-1e2de4d7) that any change in or to the room housing the connection that affects its accessibility or visibility may be carried out only in consultation with the GRD and that surveillance of the connection must always remain possible","jurisdiction":"BE-WAL","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-d8a7e5958731ad1f466a1df2","quote":"Toute modification dans ou au local dans lequel se trouve, même partiellement, le raccordement, qui\na un effet sur l’accessibilité ou la visibilité du raccordement, ne peut être exécutée qu’en concertation\navec le GRD.\nUne surveillance du raccordement doit toujours être possible."},{"id":"e2","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-afcd98fd8fa896f903c85aaa","quote":"l’URD est le seul tenu et bénéficiaire des obligations et droits le concernant issus du\nprésent Règlement"},{"id":"e3","sourceId":"walloon-gas-distribution-technical-regulation-2007","passageId":"p-aef29745394a5365abdde89c","quote":"Toute modification dans ou au local dans lequel se trouve, même partiellement, le raccordement, qui a un effet sur l'accessibilité ou la visibilité du raccordement, ne peut être exécutée qu'en concertation avec le GRD. Une surveillance du raccordement doit toujours être possible."},{"id":"e4","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-afcd98fd8fa896f903c85aaa","quote":"En cas de contradiction entre le présent document et le R.T. Gaz,\nles dispositions de ce dernier primeront."}],"actor":{"text":"Under the ORES contract term, the URD (network user), the only party bound by the regulation's obligations (section II); a contractor or the owner acting for it is bound only through its contract with the URD. The binding R.T. Gaz art. 105 does not name the actor (see lk-1e2de4d7).","evidenceIds":["e1","e2","e3"]},"action":{"text":"Carries out changes in or to the connection room that affect the accessibility or visibility of the connection only in consultation with the GRD, as R.T. Gaz art. 105 already requires for every Walloon gas connection; IV.k repeats the rule word for word as an operator condition.","evidenceIds":["e1","e3"]},"conditions":[{"text":"It must always remain possible to watch over (surveiller) the connection.","evidenceIds":["e1"]},{"text":"Binding basis: R.T. Gaz art. 105 states both sentences as regulation; in case of contradiction the R.T. Gaz prevails over the ORES text.","evidenceIds":["e3","e4"]}],"limitations":["Source: ORES 'Règlement de raccordement au réseau de distribution gaz' for connection capacity below 250 m³(n)/h, as approved by the CWaPE management committee on 24 April 2014 (erratum 16 May 2014), archived PDF SHA-256 6dceb5d8…; Poppler text extraction. These are distribution-system-operator connection conditions approved by the Walloon regulator, not legislation; they are subordinate to the Walloon gas technical regulation (R.T. Gaz, AGW of 12 July 2007), which prevails in case of conflict. The rule itself is binding law in R.T. Gaz art. 105 (archived as walloon-gas-distribution-technical-regulation-2007), which applies to every Walloon gas connection whatever its capacity; this record holds only the ORES repetition for connections below 250 m³(n)/h and its section II actor statement, and depends on lk-1e2de4d7-be16-4e36-955b-4cfac967c5d0 for the binding rule.","In-force status: the regulation says it may be adapted at any time with CWaPE approval and that a new version published on the ORES website replaces it. The archived CWaPE register of regulations and model contracts (cwape-regulations-and-contracts-register; agency page, not law, which refers to events of November 2026) lists for all GRDs the 'Règlement Synergrid raccordement < 250 m³ (n)/h (distribution)' with approved version 24 April 2014, and states that the Walloon Government decree of 12 July 2007 (R.T. Gaz) entered into force on its publication in the Moniteur belge on 21 August 2007; the archived Wallex text of the R.T. Gaz (walloon-gas-distribution-technical-regulation-2007) shows 'En vigueur du 21/08/2007 au ...', with no end date. Whether a newer ORES version has been published on the ORES website, and whether the Wallex text includes every later amendment of the R.T. Gaz, was not checked.","'URD' (utilisateur du réseau de distribution) is the network user whose internal installation is connected, normally the building owner or occupant; a construction company is the URD only for its own premises and otherwise acts for the URD or owner, so the duties fall on the client unless the contract transfers them.","The text is impersonal ('ne peut être exécutée'); the actor is read from section II. Flie must not decide whether a change affects accessibility or visibility.","LR5 improvement 2026-12-24: created as an atomic successor of lk-4110802e-d69f-46a6-8c7e-223eb57b7be2 (split after two blind Opus initial reviews, claude-w25-rev-a and claude-w25-rev-b, package lp-96303a61ae5de47dbd2799a0, found the record compound).","LR5 improvement 2026-12-24 (claude-w25-imp, after the final reviews claude-w25-rev-a and claude-w25-rev-b, package lp-ebbddd16d7725dd4f61b5a2f): both final reviews found this record a duplicate of the ACTIVE record lk-1e2de4d7 (R.T. Gaz art. 105). That record is not assigned to this improvement and could not receive a MERGED_FROM back-edge, so this record was narrowed instead of merged: it now cites art. 105 as the binding basis, states IV.k as its operator-condition repetition for ORES connections below 250 m³(n)/h and depends on lk-1e2de4d7. A merge remains open for a session that holds both records.","LR5 improvement 2026-12-24 (claude-w25-imp, package lp-20c4e3b9bdf2ccdc2db05b10, after the initial reviews claude-w25-rev-a and claude-w25-rev-b of package lp-5e7ca0eddc6083752a674b12 and the final reviews of package lp-3aa73c15845aeade736cf917): the in-force limitation now cites the archived CWaPE register and the Wallex text of the R.T. Gaz instead of saying the status was not checked. All four reviews again found this record a duplicate of lk-1e2de4d7 (MERGE); lk-1e2de4d7 was again not assigned and could not receive the MERGED_FROM back-edge a merge needs, so the merge is still open for a session that holds both records.","Research proposition only (PROPOSED, review null): not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-4110802e-d69f-46a6-8c7e-223eb57b7be2","evidenceIds":["e1","e2"],"note":"Atomic successor: IV.k, changes to the connection room only in consultation with the GRD."},{"type":"DEPENDS_ON","target":"lk-1e2de4d7-be16-4e36-955b-4cfac967c5d0","evidenceIds":["e3","e4"],"note":"The binding rule repeated here is R.T. Gaz art. 105, stated in lk-1e2de4d7 for every Walloon gas connection; the ORES text is subordinate to the R.T. Gaz."}]}
```

## lk-3b413f99-cbdc-4219-ae2a-7f0e73cb391e

- inputSha256: `daaaf8121c4067f3e1d5caaf4faba03f1a1ab699a4c378c6b8f92ee7550fefda`
- dependencyDigests: `{"lk-4e8201fb-5dcd-42b9-b2cd-bb3a4f49e8d0": "a90bfe79a3ffa060f53b433496078d08d272917dc45617763d2e3835315fd743"}`
- passages: walloon-gas-distribution-technical-regulation-2007/p-37703ac9ca0e77655c627255 (context), walloon-gas-distribution-technical-regulation-2007/p-8b9cb10c362bbe7458cebd37 (cited), walloon-gas-distribution-technical-regulation-2007/p-9974e3e7ecefdd9e15fe4f86 (context), ores-gas-connection-regulation-2014/p-388df628274d6eee5a393b92 (context), ores-gas-connection-regulation-2014/p-949e43d6201a99e054e98adb (cited), ores-gas-connection-regulation-2014/p-a32d53d3926363ec8b9cebb5 (context), ores-gas-connection-regulation-2014/p-8e71fdaee0dc722a1a8afc69 (context), ores-gas-connection-regulation-2014/p-afcd98fd8fa896f903c85aaa (cited), ores-gas-connection-regulation-2014/p-7e627905c13a74907da494c3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3b413f99-cbdc-4219-ae2a-7f0e73cb391e","kind":"financial","title":"ORES gas connection regulation (2014), section IV.d, for ORES connections below 250 m³(n)/h (operator conditions approved by CWaPE, not law): manoeuvres by the distribution system operator (GRD) at the network user's (URD) request or after an incident originating in the URD's installations are charged to the URD, while normal operating interventions at the GRD's initiative are not invoiced directly to the URD but form part of the network-use tariff; the binding rule is R.T. Gaz (Government decree of 12 July 2007) art. 55, § 2 (stated in lk-4e8201fb), under which, subject to public-service-obligation rules, the costs of interventions and manoeuvres at the URD's request may be charged to the URD","jurisdiction":"BE-WAL","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"walloon-gas-distribution-technical-regulation-2007","passageId":"p-8b9cb10c362bbe7458cebd37","quote":"Sous réserve de dispositions légales ou réglementaires relatives aux obligations de service public, si les interventions et/ou les manoeuvres (notamment de mise en ou hors service) s'effectuent à la demande de l'URD, les frais de ces interventions et manoeuvres peuvent être portées à charge de l'URD."},{"id":"e2","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-949e43d6201a99e054e98adb","quote":"Par contre les manœuvres réalisées par le GRD à la demande de l’URD ou à la suite d’un incident\ndont l’origine se trouve dans les installations de celui-ci sont à charge de ce dernier."},{"id":"e3","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-949e43d6201a99e054e98adb","quote":"Le coût des interventions d’exploitation normales réalisées sur le réseau à l'initiative du GRD n'est\npas facturé directement à l’URD mais fait partie du tarif d’utilisation du réseau."},{"id":"e4","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-afcd98fd8fa896f903c85aaa","quote":"En cas de contradiction entre le présent document et le R.T. Gaz,\nles dispositions de ce dernier primeront."},{"id":"e5","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-afcd98fd8fa896f903c85aaa","quote":"l’URD est le seul tenu et bénéficiaire des obligations et droits le concernant issus du\nprésent Règlement"}],"actor":{"text":"Under the ORES contract term, the URD (network user), the only party bound by the regulation's obligations (section II), as cost bearer, and the GRD, which charges the costs. Under the binding R.T. Gaz art. 55, § 2 (see lk-4e8201fb), the costs may be charged to the URD.","evidenceIds":["e1","e2","e5"]},"action":{"text":"Under ORES IV.d, bears the cost of manoeuvres carried out by the GRD at its request or after an incident originating in its installations; normal operating interventions at the GRD's initiative are not invoiced directly to it but form part of the network-use tariff. The binding R.T. Gaz art. 55, § 2, already stated for every Walloon gas connection in lk-4e8201fb, says only that the costs of interventions and manoeuvres at the URD's request may be charged to it.","evidenceIds":["e2","e3","e1"]},"conditions":[{"text":"Binding basis: R.T. Gaz art. 55, § 2, subject to legal or regulatory provisions on public service obligations; in case of contradiction the R.T. Gaz prevails over the ORES text.","evidenceIds":["e1","e4"]}],"limitations":["Source: ORES 'Règlement de raccordement au réseau de distribution gaz' for connection capacity below 250 m³(n)/h, as approved by the CWaPE management committee on 24 April 2014 (erratum 16 May 2014), archived PDF SHA-256 6dceb5d8…; Poppler text extraction. These are distribution-system-operator connection conditions approved by the Walloon regulator, not legislation; they are subordinate to the Walloon gas technical regulation (R.T. Gaz, AGW of 12 July 2007), which prevails in case of conflict.","In-force status: the regulation says it may be adapted at any time with CWaPE approval and that a new version published on the ORES website replaces it. The archived CWaPE register of regulations and model contracts (cwape-regulations-and-contracts-register; agency page, not law, which refers to events of November 2026) lists for all GRDs the 'Règlement Synergrid raccordement < 250 m³ (n)/h (distribution)' with approved version 24 April 2014, and states that the Walloon Government decree of 12 July 2007 (R.T. Gaz) entered into force on its publication in the Moniteur belge on 21 August 2007; the archived Wallex text of the R.T. Gaz (walloon-gas-distribution-technical-regulation-2007) shows 'En vigueur du 21/08/2007 au ...', with no end date. Whether a newer ORES version has been published on the ORES website, and whether the Wallex text includes every later amendment of the R.T. Gaz, was not checked.","Binding text: the Walloon Government decree of 12 July 2007 on the technical regulation for gas distribution networks (R.T. Gaz), archived as walloon-gas-distribution-technical-regulation-2007 (Wallex web text, French); whether it includes every later amendment was not verified. The ORES regulation is subordinate to it; where the two differ, the R.T. Gaz text leads and the ORES wording is stated only as an operator condition.","'URD' (utilisateur du réseau de distribution) is the network user whose internal installation is connected, normally the building owner or occupant; a construction company is the URD only for its own premises and otherwise acts for the URD or owner, so the duties fall on the client unless the contract transfers them.","The ORES text says manoeuvres at the URD's request 'sont à charge' of the URD, whereas R.T. Gaz art. 55, § 2 says such costs 'peuvent être portées à charge de l'URD' (may be charged) and covers only interventions at the URD's request; the charging after an incident originating in the URD's installations comes from the operator text alone. No amount or tariff is stated in the quoted texts.","Related records: R.T. Gaz art. 55, § 2 is stated as the binding rule, with the connection regulation for 250 m³(n)/h or more, in lk-4e8201fb-5dcd-42b9-b2cd-bb3a4f49e8d0, on which this record depends; this record holds only the ORES IV.d cost sentences for connections below 250 m³(n)/h. The GRD-only manoeuvres rule (R.T. Gaz art. 55, §§ 1 and 3; ORES IV.d) for these connections is in lk-5161040a-ac13-4d4e-b555-9e05d5563eb5. ORES VIII.a adds that a request for manoeuvres may come from a non-residential URD with a connection flow above 25 m³(n)/h, which then bears the costs, or from the GRD; that sentence is stated in lk-44f094b9-b3a1-4bbb-849f-9d6c2153f951. ORES IX.a also charges to the URD as one-off costs the interventions or manoeuvres at its request or originating in its own installations; not quoted here.","LR5 improvement 2026-12-24: split from lk-79756110-dc6d-4aab-846e-63a91da8e25e, which two blind Opus final reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-4460830e643c63252a6a0674) found joined this cost-allocation rule (R.T. Gaz art. 55, § 2; ORES IV.d cost sentences) with the GRD-only interventions and manoeuvres rule; this record states the cost rule only. Other successor: lk-5161040a-ac13-4d4e-b555-9e05d5563eb5. Quotations re-checked against the archived texts.","LR5 improvement 2026-12-24 (claude-w25-imp, package lp-20c4e3b9bdf2ccdc2db05b10, after the initial reviews claude-w25-rev-a and claude-w25-rev-b of package lp-5e7ca0eddc6083752a674b12 and the final review claude-w25-rev-a of package lp-689aa27eeea4b1353ac9d2fd): one initial review found the lead rule (R.T. Gaz art. 55, § 2) a duplicate of the ACTIVE record lk-4e8201fb; that record is not assigned to this improvement and could not receive a MERGED_FROM back-edge, so this record was narrowed instead: it now leads with the ORES IV.d cost sentences, which lk-4e8201fb does not hold, cites art. 55, § 2 as the binding basis with the ORES precedence clause (e4) and the section II actor statement (e5), and depends on lk-4e8201fb. The in-force limitation now cites the archived CWaPE register and the Wallex text of the R.T. Gaz, and the related ORES VIII.a and IX.a cost sentences are noted.","Research proposition only (PROPOSED, review null): not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-79756110-dc6d-4aab-846e-63a91da8e25e","evidenceIds":["e1","e2"],"note":"Atomic successor: cost of manoeuvres at the URD's request (R.T. Gaz art. 55, § 2; ORES IV.d)."},{"type":"DEPENDS_ON","target":"lk-4e8201fb-5dcd-42b9-b2cd-bb3a4f49e8d0","evidenceIds":["e1","e4"],"note":"The binding rule behind the ORES cost sentences is R.T. Gaz art. 55, § 2, stated in lk-4e8201fb for every Walloon gas connection; the ORES text is subordinate to the R.T. Gaz."}]}
```

## lk-3bb9946b-b4c1-44aa-bd11-3bf151587d39

- inputSha256: `b1e137d8bb9f07d57c7df16806b6760f30def8e931825a38357c0169c461aeb6`
- dependencyDigests: `{}`
- passages: ores-gas-connection-regulation-2014/p-48d5d9316f031b5fc9717540 (context), ores-gas-connection-regulation-2014/p-30601f05a5444b8100abacbe (cited), ores-gas-connection-regulation-2014/p-3b4f7d75ce1f7df4ec20826b (context), ores-gas-connection-regulation-2014/p-8e71fdaee0dc722a1a8afc69 (context), ores-gas-connection-regulation-2014/p-afcd98fd8fa896f903c85aaa (cited), ores-gas-connection-regulation-2014/p-7e627905c13a74907da494c3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3bb9946b-b4c1-44aa-bd11-3bf151587d39","kind":"financial","title":"ORES gas connection regulation (2014), section IV.k (operator term approved by CWaPE, not law; connections below 250 m³(n)/h): if, for any reason, the distribution system operator (GRD) cannot access an installation to carry out an intervention, it invoices the network user (URD) or the owner of the building concerned directly for all costs of covering the resulting prejudice; no amount is set","jurisdiction":"BE-WAL","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-30601f05a5444b8100abacbe","quote":"Si, pour une raison quelconque, le GRD ne peut accéder à une installation afin d’y exécuter une\nintervention, il facturera directement à l’URD ou au propriétaire de l’immeuble concerné tous les coûts\nrelatifs à la couverture du préjudice qui en découle."},{"id":"e2","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-afcd98fd8fa896f903c85aaa","quote":"l’URD est le seul tenu et bénéficiaire des obligations et droits le concernant issus du\nprésent Règlement"},{"id":"e3","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-afcd98fd8fa896f903c85aaa","quote":"En cas de contradiction entre le présent document et le R.T. Gaz,\nles dispositions de ce dernier primeront."}],"actor":{"text":"The URD or the owner of the building concerned, as the party invoiced; the GRD invoices. Under ORES section II the URD is the only party bound by and entitled to the obligations and rights of the regulation concerning it.","evidenceIds":["e1","e2"]},"action":{"text":"Is invoiced directly by the GRD for all costs of covering the prejudice resulting from the GRD being unable to access an installation to carry out an intervention.","evidenceIds":["e1"]},"conditions":[{"text":"The GRD cannot, for any reason, access an installation in order to carry out an intervention there.","evidenceIds":["e1"]},{"text":"The ORES regulation is subordinate to the R.T. Gaz, whose provisions prevail in case of contradiction (ORES section II).","evidenceIds":["e3"]}],"quantities":[{"text":"No amount or calculation method is set: 'all costs relating to covering the resulting prejudice'.","evidenceIds":["e1"]}],"limitations":["Source: ORES 'Règlement de raccordement au réseau de distribution gaz' for connection capacity below 250 m³(n)/h, as approved by the CWaPE management committee on 24 April 2014 (erratum 16 May 2014), archived PDF SHA-256 6dceb5d8…; Poppler text extraction. These are distribution-system-operator connection conditions approved by the Walloon regulator, not legislation; they are subordinate to the Walloon gas technical regulation (R.T. Gaz, AGW of 12 July 2007, archived as walloon-gas-distribution-technical-regulation-2007), which prevails in case of conflict.","In-force status: the regulation says it may be adapted at any time with CWaPE approval and that a new version published on the ORES website replaces it. The archived CWaPE register of regulations and model contracts (cwape-regulations-and-contracts-register; agency page, not law, which refers to events of November 2026) lists for all GRDs the 'Règlement Synergrid raccordement < 250 m³ (n)/h (distribution)' with approved version 24 April 2014, and states that the Walloon Government decree of 12 July 2007 (R.T. Gaz) entered into force on its publication in the Moniteur belge on 21 August 2007; the archived Wallex text of the R.T. Gaz (walloon-gas-distribution-technical-regulation-2007) shows 'En vigueur du 21/08/2007 au ...', with no end date. Whether a newer ORES version has been published on the ORES website, and whether the Wallex text includes every later amendment of the R.T. Gaz, was not checked.","'URD' (utilisateur du réseau de distribution) is the network user whose internal installation is connected, normally the building owner or occupant; a construction company is the URD only for its own premises and otherwise acts for the URD or owner, so the duties fall on the client unless the contract transfers them.","ORES section II makes the URD the only party bound by and entitled to the obligations and rights of the regulation concerning it (e2); how a building owner who is not the URD becomes liable for this invoice is not stated in the passages read and is not determined here.","The separate IV.k rule where the GRD cannot reach the meter to carry out a cut-off (costs including energy unduly taken and any compensation for damage to the meter or connection, p-d8a7e5958731ad1f466a1df2) was read and is not claimed here. The access term itself is stated in lk-1c703d03-9b08-45f0-bb44-bc5104feba1c.","LR5 improvement 2026-12-24 (claude-w25-imp): created as an atomic successor of lk-79adeec6-10f4-49f1-a575-19782ab48daa, which the blind Opus initial review claude-w25-rev-b (package lp-8dae762669005d3d9f29992a) found joined the access rules with this independently amendable financial consequence; the in-force limitation uses the archived CWaPE register (final review claude-w25-rev-b, package lp-3aa73c15845aeade736cf917). Quotations re-checked against the archived text.","Research proposition only (PROPOSED, review null): not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-79adeec6-10f4-49f1-a575-19782ab48daa","evidenceIds":["e1"],"note":"Atomic successor: ORES IV.k cost recovery for a failed access."}]}
```

## lk-44df486b-ec12-4a22-97fc-fa34f9162b75

- inputSha256: `16220f7d2f28856b01ca7868192d186d1c6491536156bf8708b4822ad14c1af2`
- dependencyDigests: `{}`
- passages: ores-gas-connection-regulation-2014/p-13cc891a98fd29f5359b73ee (context), ores-gas-connection-regulation-2014/p-388df628274d6eee5a393b92 (cited), ores-gas-connection-regulation-2014/p-949e43d6201a99e054e98adb (context)

```json
{"schemaVersion":"1.2.0","id":"lk-44df486b-ec12-4a22-97fc-fa34f9162b75","kind":"obligation","title":"Network user's or land owner's duty to keep a Walloon gas connection usable and accessible (ORES connections below 250 m³(n)/h): under the ORES gas connection regulation (2014), section IV.b (operator conditions approved by CWaPE, not law), for the connection works and any cables and pipes on its land and their route, the network user (URD) or the land owner must keep the installations concerned usable and must not do or allow any act likely to damage the connection works or make access to them technically or economically substantially more difficult","jurisdiction":"BE-WAL","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-388df628274d6eee5a393b92","quote":"En ce qui concerne l’ouvrage de raccordement et des câbles et conduites éventuels sis sur son\nterrain et leur tracé, l’URD ou le propriétaire du fonds est tenu d’assurer le maintien utile des\ninstallations concernées et veille à ne pas poser ou ne pas autoriser d’acte susceptible\nd’endommager l’ouvrage de raccordement ou / d’en rendre l’accès techniquement ou\néconomiquement sensiblement plus difficile."}],"actor":{"text":"The URD or the owner of the land on which the connection works, cables or pipes lie.","evidenceIds":["e1"]},"action":{"text":"Keeps the installations concerned usable and does not do or allow any act likely to damage the connection works or make access to them technically or economically substantially more difficult.","evidenceIds":["e1"]},"conditions":[{"text":"The duty covers the connection works and any cables and pipes on the URD's or owner's land and their route (ORES IV.b).","evidenceIds":["e1"]}],"limitations":["Source: ORES 'Règlement de raccordement au réseau de distribution gaz' for connection capacity below 250 m³(n)/h, as approved by the CWaPE management committee on 24 April 2014 (erratum 16 May 2014), archived PDF SHA-256 6dceb5d8…; Poppler text extraction. These are distribution-system-operator connection conditions approved by the Walloon regulator, not legislation; they are subordinate to the Walloon gas technical regulation (R.T. Gaz, AGW of 12 July 2007), which prevails in case of conflict.","In-force status not verified: the regulation says it may be adapted at any time with CWaPE approval and that a new version published on the ORES website replaces it; whether ORES still applies this 2014 text on 9 December 2026, and whether the 2007 R.T. Gaz has since been replaced, was not checked.","Binding text: the Walloon Government decree of 12 July 2007 on the technical regulation for gas distribution networks (R.T. Gaz), archived as walloon-gas-distribution-technical-regulation-2007 (Wallex web text, French); whether it includes every later amendment was not verified. The ORES regulation is subordinate to it; where the two differ, the R.T. Gaz text leads and the ORES wording is stated only as an operator condition.","'URD' (utilisateur du réseau de distribution) is the network user whose internal installation is connected, normally the building owner or occupant; a construction company is the URD only for its own premises and otherwise acts for the URD or owner, so the duties fall on the client unless the contract transfers them.","Related binding rule, not a condition of this duty: R.T. Gaz art. 105 allows any change in or to the room in which the connection is located, even partly, that affects the accessibility or visibility of the connection only in consultation with the GRD, and supervision of the connection must always remain possible; it is stated for every Walloon gas distribution connection in lk-1e2de4d7-be16-4e36-955b-4cfac967c5d0, and the same rule as an ORES condition (IV.k) in lk-3878be20-9e02-496e-98b7-f290f1eb4c52. Art. 105 does not name who must consult the GRD. Where the ORES wording ('not substantially more difficult') would be stricter than art. 105 for a change made in consultation with the GRD, the R.T. Gaz prevails in case of contradiction (ORES section II); whether it is stricter is not determined here. ORES IV.k also requires the URD to ensure easy access at all times to its installations and the connection for the GRD (ORES IV.k, PDF page 16); that duty is stated in lk-1c703d03-9b08-45f0-bb44-bc5104feba1c.","Binding basis: R.T. Gaz art. 54, § 1 (the URD manages and maintains, itself or through a duly mandated third party, the installations over which it has ownership or use, and sees to their good working order and maintenance) and art. 57 (prior consultation with the GRD on works near the connection that risk damaging or affecting parts of the distribution network) were read; neither states this ORES IV.b duty for the connection works, and the rest of the R.T. Gaz was not searched for a provision that does.","For Flie: a renovation or excavation work order on private land with a gas connection could carry a note that access to the connection and meter must stay free and that changes to the meter room need prior consultation of the GRD; Flie must not mark the connection as safe.","Related records: the corresponding condition for connections of 250 m³(n)/h or more is in lk-2edc1442-057c-4a3e-9eeb-53c21fac4781; the prohibition on moving the GRD's equipment (ORES IV.f) is in lk-9d5fef5e-245c-4f1e-b08f-72f0dffddf23.","LR5 improvement 2026-12-24: split from lk-75d178c5-2899-409e-91f3-bbc8498bd678, which two blind Opus final reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-4460830e643c63252a6a0674) found joined the prohibition on moving the GRD's equipment with this separate positive duty of the URD or land owner (ORES IV.b); R.T. Gaz art. 105 added as binding context at the reviewers' request. Other successor: lk-9d5fef5e-245c-4f1e-b08f-72f0dffddf23. Quotations re-checked against the archived texts.","LR5 improvement 2026-12-24 (claude-w25-imp, after the initial reviews claude-w25-rev-a and claude-w25-rev-b, package lp-8dae762669005d3d9f29992a, and the final reviews of package lp-689aa27eeea4b1353ac9d2fd): removed R.T. Gaz art. 105 and its quotation (e2, still quoted in lk-1e2de4d7) from the title, conditions and evidence, where it read as a condition of the IV.b duty; it is kept as related binding context in the limitations with pointers to lk-1e2de4d7 and lk-3878be20, and the R.T. Gaz arts. 54, § 1 and 57 read for a binding basis are noted. The IV.b duty itself is unchanged.","Research proposition only (PROPOSED, review null): not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-75d178c5-2899-409e-91f3-bbc8498bd678","evidenceIds":["e1"],"note":"Atomic successor: URD/land owner duty to keep the connection works usable and accessible (ORES IV.b)."}]}
```

## lk-73f6ecdd-a732-496c-a873-4abb0c2ac29d

- inputSha256: `350f3878405b6785a853d74c1ce11654580d6c1dc46b0e6cc3b36d1e9e201615`
- dependencyDigests: `{}`
- passages: ores-gas-connection-regulation-2014/p-101938e5380559684cc1b6c2 (context), ores-gas-connection-regulation-2014/p-c5d4c5c2af0631f5aeed6dbb (cited), ores-gas-connection-regulation-2014/p-d0d127b90871b35f057e8c1f (context), ores-gas-connection-regulation-2014/p-1914116695af3a2bb4faed0b (context), ores-gas-connection-regulation-2014/p-01da4f17471b764394106792 (cited), ores-gas-connection-regulation-2014/p-58a6bc8b1d19e2083b736af4 (context), walloon-gas-distribution-technical-regulation-2007/p-b44412462777644604ebd23b (context), walloon-gas-distribution-technical-regulation-2007/p-2491b7580082840cc68759d6 (cited), walloon-gas-distribution-technical-regulation-2007/p-423f15af7c1bf536cb4432be (context), walloon-gas-distribution-technical-regulation-2007/p-73ae1666cb4de4b20f89dbd5 (context), walloon-gas-distribution-technical-regulation-2007/p-66cba9f02b5d2d5036e6ef8c (cited), walloon-gas-distribution-technical-regulation-2007/p-00e121b322924682e8deada5 (context), walloon-gas-distribution-technical-regulation-2007/p-5f097187cb8879c0e15ce814 (context), walloon-gas-distribution-technical-regulation-2007/p-74f05af0f3e377ebee5f36d2 (cited), walloon-gas-distribution-technical-regulation-2007/p-b0afa9950980672f9e32cb76 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-73f6ecdd-a732-496c-a873-4abb0c2ac29d","kind":"financial","title":"ORES gas connection regulation (2014), section III.a (operator conditions approved by CWaPE, not law; connections below 250 m³(n)/h): the connection costs are set notably according to the requested connection flow and are borne by the URD, subject to the free standard connection referred to in the R.T. Gaz (arts. 51 and 61 § 1), whose scope is unknown","jurisdiction":"BE-WAL","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-c5d4c5c2af0631f5aeed6dbb","quote":"Les frais relatifs au raccordement sont définis notamment en fonction\ndu débit de raccordement demandé et à charge de l’URD."},{"id":"e2","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-01da4f17471b764394106792","quote":"L’étendue et l’emplacement de cet espace sont déterminés en concertation, en tenant compte de\nl’intérêt de l’URD d’obtenir le bénéfice d’un raccordement standard gratuit"},{"id":"e3","sourceId":"walloon-gas-distribution-technical-regulation-2007","passageId":"p-2491b7580082840cc68759d6","quote":"§1er. Afin d'installer le dispositif de comptage et, éventuellement, d'autres appareils reliés à l'ouvrage de raccordement, l'URD met à disposition du GRD une partie de mur ou un espace (éventuellement un terrain) de dimensions appropriées. L'étendue et l'emplacement de cet espace sont déterminés en concertation, en tenant compte de l'intérêt de l'URD d'obtenir le bénéfice d'un raccordement standard gratuit."},{"id":"e4","sourceId":"walloon-gas-distribution-technical-regulation-2007","passageId":"p-66cba9f02b5d2d5036e6ef8c","quote":"Art. 51.\nLe raccordement standard visé à l'article 32, 3°, c du décret correspond à la mise en place complète d'un ouvrage de raccordement qui répond aux conditions suivantes:\n1. la distance entre le point d'accès de l'URD demandé et le point de raccordement est de maximum 8 mètres;\n2. la capacité de raccordement demandée est inférieure ou égale à 10 m³(n) par heure;\n3. la pression de fourniture demandée est comprise entre 21 et 25 mbar;\n4. l'ouvrage de raccordement est mis en service dans les douze mois qui suivent sa mise en place.\nSection 1.3\nPrescriptions techniques générales"},{"id":"e5","sourceId":"walloon-gas-distribution-technical-regulation-2007","passageId":"p-74f05af0f3e377ebee5f36d2","quote":"§3. Le remplacement d'un ouvrage de raccordement à la demande d'un URD ou du propriétaire du bien desservi ne peut être considéré comme un raccordement standard."}],"actor":{"text":"The URD requesting a new or adapted gas connection.","evidenceIds":["e1"]},"action":{"text":"Bears the connection costs, set notably according to the requested flow.","evidenceIds":["e1"]},"conditions":[{"text":"The costs are set notably ('notamment') according to the requested connection flow; other factors are not listed in III.a.","evidenceIds":["e1"]}],"exceptions":[{"text":"Possible free standard connection (scope unknown): ORES III.c.5 and the binding R.T. Gaz art. 61 § 1 refer to the URD's interest in obtaining the benefit of a free standard connection ('raccordement standard gratuit'); R.T. Gaz art. 51 defines the standard connection referred to in art. 32, 3°, c of the decree as the complete laying of a connection work whose distance between the requested access point and the connection point is at most 8 metres, whose requested capacity is at most 10 m³(n)/h, whose requested supply pressure is between 21 and 25 mbar, and which is put into service within twelve months of being laid; the replacement of a connection work at the request of a URD or of the owner cannot be considered a standard connection (art. 106 § 3). Whether, for whom and to what extent a standard connection is free is governed by art. 32 of the Walloon gas decree of 19 December 2002, which is not archived, and stays unknown; the URD's liability for the connection costs applies subject to it.","evidenceIds":["e2","e3","e4","e5"]}],"limitations":["Source: ORES 'Règlement de raccordement au réseau de distribution gaz' for connection capacity below 250 m³(n)/h, as approved by the CWaPE management committee on 24 April 2014 (erratum 16 May 2014), archived PDF SHA-256 6dceb5d8…; Poppler text extraction. These are distribution-system-operator connection conditions approved by the Walloon regulator, not legislation; they are subordinate to the Walloon gas technical regulation (R.T. Gaz, AGW of 12 July 2007), which prevails in case of conflict.","In-force status: the regulation says it may be adapted at any time with CWaPE approval and that a new version published on the ORES website replaces it. The archived CWaPE register of regulations and model contracts (cwape-regulations-and-contracts-register; agency page, not law, which refers to events of November 2026) lists for all GRDs the 'Règlement Synergrid raccordement < 250 m³ (n)/h (distribution)' with approved version 24 April 2014, and states that the Walloon Government decree of 12 July 2007 (R.T. Gaz) entered into force on its publication in the Moniteur belge on 21 August 2007; the archived Wallex text of the R.T. Gaz (walloon-gas-distribution-technical-regulation-2007) shows 'En vigueur du 21/08/2007 au ...', with no end date. Whether a newer ORES version has been published on the ORES website, and whether the Wallex text includes every later amendment of the R.T. Gaz, was not checked.","'URD' (utilisateur du réseau de distribution) is the network user whose internal installation is connected, normally the building owner or occupant; a construction company is the URD only for its own premises and otherwise acts for the URD or owner, so the duties fall on the client unless the contract transfers them.","The amounts are not in this source; the tariff basis is in section IX (see the successors of lk-44f0ad79-23d1-47c3-bf86-bcb4ab9a50b3).","The GRD's determination of the connection type is stated in lk-f2ef716c-ecff-4445-a681-d7bb7e996eb0 and the agreement of the connection flow in lk-a36d82fe-f058-4728-a667-cdf2c4a39c42.","LR5 improvement 2026-12-24 (claude-w25-imp): created as an atomic successor of lk-96a8df1d-c5e7-4b58-8454-b301991ac9d6, which the blind Opus initial review claude-w25-rev-b (package lp-8dae762669005d3d9f29992a) found presented the GRD's determination of the connection type and the agreed connection flow as conditions of the cost liability; this record keeps the cost liability and its standard-connection exception unchanged. Quotations re-checked against the archived texts.","Research proposition only (PROPOSED, review null): not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-96a8df1d-c5e7-4b58-8454-b301991ac9d6","evidenceIds":["e1"],"note":"Atomic successor: III.a, connection costs borne by the URD according to the requested flow."}]}
```

## lk-913f5771-e914-40bf-a320-e2c6f2560dc7

- inputSha256: `a46a0b8cbed8dc3d34a71159a4415fd4d64da796bd10e66da8657fc3e8d8d162`
- dependencyDigests: `{"lk-6a9298e1-6304-4f2a-b2ed-74073663fd07": "107355e6d790f5fc28605251dc42d32b5c6a5444f44265884d2cf66b03658d95"}`
- passages: walloon-worksite-signalling-decree-2020/p-6718a86025728ed7b9420c49 (context), walloon-worksite-signalling-decree-2020/p-692520c4551940610f8f79b1 (cited), walloon-worksite-signalling-decree-2020/p-f770d9ad156f3b4409033270 (context), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-50bf46de0b08edf3b68131b9 (context), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-c5c5255fe54fb54356153af5 (cited), walloon-road-supervision-signalling-decree-2007-12-19-fr/p-6503517099f8168cf958f953 (context), walloon-worksite-signalling-decree-2020/p-f70259084ced33af36e87607 (context), walloon-worksite-signalling-decree-2020/p-70e9d5bce4b787b270be14a3 (cited), walloon-worksite-signalling-decree-2020/p-dd0a394e64a459594b089656 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-913f5771-e914-40bf-a320-e2c6f2560dc7","kind":"obligation","title":"Walloon government decree of 16 December 2020 on signalling works, art. 24: before category 1 works that strongly hinder traffic on roads above 90 km/h other than motorways, the motorway signalling of art. 19 applies with shorter distances: F79 to F85 at 1,000 to 800 m and 250 m, 90 km/h C43 between 750 and 550 m, announced at 200 m by an identical sign with a distance plate, 70 km/h C43 between 550 and 350 m","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-692520c4551940610f8f79b1","quote":"De in artikel 19 bedoelde signalisatie is van toepassing vóór de werken van 1e categorie op de andere openbare wegen die het verkeer sterk hinderen."},{"id":"e2","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-692520c4551940610f8f79b1","quote":"1° De verkeersborden van het model F79 tot F85 worden geplaatst op een afstand van 1.000 m tot 800 m en herhaald op 250 m."},{"id":"e3","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-692520c4551940610f8f79b1","quote":"2°. Het verkeersbord C43 dat de snelheid beperkt tot 90 km/h, wordt geplaatst tussen 750 m en 550 m; het wordt op 200 m aangekondigd door een identiek verkeersbord, aangevuld door een afstandsonderbord;"},{"id":"e4","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-692520c4551940610f8f79b1","quote":"3° Het verkeersbord C43 dat de snelheid beperkt tot 70 km/h, wordt geplaatst tussen 550 m en 350 m."},{"id":"e5","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-692520c4551940610f8f79b1","quote":"4° de afstand tussen de verkeersborden C43 die de snelheid beperken tot 90 km/h en tot 70 km/h, mag niet kleiner zijn dan 200 m.\nDe verkeersborden C43 zijn altijd ten minste 50 m verwijderd van de verkeersborden van het model F79 tot F85."},{"id":"e6","sourceId":"walloon-road-supervision-signalling-decree-2007-12-19-fr","passageId":"p-c5c5255fe54fb54356153af5","quote":"La signalisation des chantiers établis sur la voie publique incombe à celui qui exécute les travaux."},{"id":"e7","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-70e9d5bce4b787b270be14a3","quote":"Dit besluit treedt in werking op 1 maart 2021."}],"actor":{"text":"Whoever carries out works on the public road in the Walloon Region.","evidenceIds":["e6"]},"action":{"text":"Apply the signalling of art. 19 with the distances of art. 24. Art. 24 declares the art. 19 signalling applicable and then ('Evenwel') sets only the listed placements, so the other requirements of art. 19 (see the DEPENDS_ON record) still apply.","evidenceIds":["e1","e2","e3","e4"]},"timing":[{"text":"In force since 1 March 2021.","evidenceIds":["e7"]}],"quantities":[{"text":"The 90 km/h C43 is announced at 200 m by an identical sign with a distance plate.","evidenceIds":["e3"]},{"text":"At least 200 m between the 90 and the 70 km/h signs, and at least 50 m between any C43 and an F79 to F85 sign.","evidenceIds":["e5"]}],"limitations":["LR5 improvement 2026-12-24: quotation e3 now covers the whole of art. 24, 2°, and the title and quantities record the announcement of the 90 km/h C43 at 200 m by an identical sign with a distance plate (in place of the 300 m announcement of art. 19, § 4). Whether the announcing sign stands 200 m before the works or 200 m before the 90 km/h sign is not clear from the Dutch wording; as the 90 km/h sign stands between 750 and 550 m, an announcement 200 m from the works would follow it, which suggests the latter.","LR5 improvement 2026-12-24: the action now says that the art. 19 requirements that art. 24 does not change still apply. Art. 24 does not say whether the repetition of the 70 km/h C43 at 150 m of art. 19, § 4 (or, where the layout requires it, the 50 km/h C43 at 150 m) still applies with the 550 to 350 m placement; this is unknown.","Read on the archived Dutch Justel consolidation (text updated to 18 November 2024). The French version is not archived: on 24 December 2026 Justel answered the request for it with a CAPTCHA page, which was not bypassed; it is listed for download through the hosted acquisition. The Dutch text has visible drafting and translation slips elsewhere (arts. 9 and 68, § 2), so compare the French text before relying on the wording.","The decree refers to signs of the 1975 Road Code, which the Walloon decree of 17 July 2025 repeals from 1 June 2027 (regulatory register). How those references read from that date was not researched.","The authorisation of the 2007 decree, art. 10, § 2, may add signs or adapt the speed limit; it was not possible to read any individual authorisation or municipal rule.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"legalValidity":{"entryIntoForce":{"status":"KNOWN","value":"2021-03-01","evidenceIds":["e7"]},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; amendments after the archived version were not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"DEPENDS_ON","target":"lk-6a9298e1-6304-4f2a-b2ed-74073663fd07","evidenceIds":["e1"],"note":"Art. 24 applies art. 19 with other distances."}]}
```

## lk-a36d82fe-f058-4728-a667-cdf2c4a39c42

- inputSha256: `d41e51e5b9bbcb9fb22c697dc7741e587dd0a44cc8d17bd825c5e871ae0e7897`
- dependencyDigests: `{}`
- passages: ores-gas-connection-regulation-2014/p-101938e5380559684cc1b6c2 (context), ores-gas-connection-regulation-2014/p-c5d4c5c2af0631f5aeed6dbb (cited), ores-gas-connection-regulation-2014/p-d0d127b90871b35f057e8c1f (context), ores-gas-connection-regulation-2014/p-8e71fdaee0dc722a1a8afc69 (context), ores-gas-connection-regulation-2014/p-afcd98fd8fa896f903c85aaa (cited), ores-gas-connection-regulation-2014/p-7e627905c13a74907da494c3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a36d82fe-f058-4728-a667-cdf2c4a39c42","kind":"obligation","title":"ORES gas connection regulation (2014), section III.a (operator conditions approved by CWaPE, not law; connections below 250 m³(n)/h): the connection flow is defined by mutual agreement between the distribution system operator (GRD) and the network user (URD), within the limits of the capacity threshold set in the R.T. Gaz","jurisdiction":"BE-WAL","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-c5d4c5c2af0631f5aeed6dbb","quote":"Le débit du raccordement est défini de commun accord entre le GRD et l’URD dans les limites du seuil\nde capacité fixé dans le R.T. Gaz."},{"id":"e2","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-afcd98fd8fa896f903c85aaa","quote":"En cas de contradiction entre le présent document et le R.T. Gaz,\nles dispositions de ce dernier primeront."}],"actor":{"text":"The GRD and the URD, jointly.","evidenceIds":["e1"]},"action":{"text":"Define the connection flow by mutual agreement.","evidenceIds":["e1"]},"conditions":[{"text":"Within the limits of the capacity threshold set in the R.T. Gaz.","evidenceIds":["e1"]},{"text":"The ORES regulation is subordinate to the R.T. Gaz, whose provisions prevail in case of contradiction (ORES section II).","evidenceIds":["e2"]}],"limitations":["Source: ORES 'Règlement de raccordement au réseau de distribution gaz' for connection capacity below 250 m³(n)/h, as approved by the CWaPE management committee on 24 April 2014 (erratum 16 May 2014), archived PDF SHA-256 6dceb5d8…; Poppler text extraction. These are distribution-system-operator connection conditions approved by the Walloon regulator, not legislation; they are subordinate to the Walloon gas technical regulation (R.T. Gaz, AGW of 12 July 2007), which prevails in case of conflict.","In-force status: the regulation says it may be adapted at any time with CWaPE approval and that a new version published on the ORES website replaces it. The archived CWaPE register of regulations and model contracts (cwape-regulations-and-contracts-register; agency page, not law, which refers to events of November 2026) lists for all GRDs the 'Règlement Synergrid raccordement < 250 m³ (n)/h (distribution)' with approved version 24 April 2014, and states that the Walloon Government decree of 12 July 2007 (R.T. Gaz) entered into force on its publication in the Moniteur belge on 21 August 2007; the archived Wallex text of the R.T. Gaz (walloon-gas-distribution-technical-regulation-2007) shows 'En vigueur du 21/08/2007 au ...', with no end date. Whether a newer ORES version has been published on the ORES website, and whether the Wallex text includes every later amendment of the R.T. Gaz, was not checked.","'URD' (utilisateur du réseau de distribution) is the network user whose internal installation is connected, normally the building owner or occupant; a construction company is the URD only for its own premises and otherwise acts for the URD or owner, so the duties fall on the client unless the contract transfers them.","The capacity threshold of the R.T. Gaz to which III.a refers is not identified in III.a and is not determined here; the regulation covers connections with a capacity below 250 m³(n)/h. What happens if no agreement is reached is not stated in III.a. The connection costs, set notably according to the requested flow, are stated in lk-73f6ecdd-a732-496c-a873-4abb0c2ac29d; the GRD's determination of the connection type in lk-f2ef716c-ecff-4445-a681-d7bb7e996eb0.","LR5 improvement 2026-12-24 (claude-w25-imp): created as an atomic successor of lk-96a8df1d-c5e7-4b58-8454-b301991ac9d6, where this rule was presented as a condition of the URD's cost liability (blind Opus initial review claude-w25-rev-b, package lp-8dae762669005d3d9f29992a). Quotations re-checked against the archived text.","Research proposition only (PROPOSED, review null): not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-96a8df1d-c5e7-4b58-8454-b301991ac9d6","evidenceIds":["e1"],"note":"Atomic successor: III.a, connection flow agreed between GRD and URD."}]}
```

## lk-f2ef716c-ecff-4445-a681-d7bb7e996eb0

- inputSha256: `af64313958c70f97992c86721129e7e79330ab69bee6c6c2189e9d34dcf2f1be`
- dependencyDigests: `{}`
- passages: ores-gas-connection-regulation-2014/p-101938e5380559684cc1b6c2 (context), ores-gas-connection-regulation-2014/p-c5d4c5c2af0631f5aeed6dbb (cited), ores-gas-connection-regulation-2014/p-d0d127b90871b35f057e8c1f (context), ores-gas-connection-regulation-2014/p-8e71fdaee0dc722a1a8afc69 (context), ores-gas-connection-regulation-2014/p-afcd98fd8fa896f903c85aaa (cited), ores-gas-connection-regulation-2014/p-7e627905c13a74907da494c3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f2ef716c-ecff-4445-a681-d7bb7e996eb0","kind":"obligation","title":"ORES gas connection regulation (2014), section III.a (operator conditions approved by CWaPE, not law; connections below 250 m³(n)/h): the distribution system operator (GRD) defines the type of connection according to the requested connection flow, on the basis of the provisions of the R.T. Gaz and the characteristics of the existing network","jurisdiction":"BE-WAL","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-c5d4c5c2af0631f5aeed6dbb","quote":"Le GRD définit, sur base des dispositions du R.T. GAZ et des caractéristiques du réseau existant, le\ntype de raccordement en fonction du débit de raccordement demandé."},{"id":"e2","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-afcd98fd8fa896f903c85aaa","quote":"En cas de contradiction entre le présent document et le R.T. Gaz,\nles dispositions de ce dernier primeront."}],"actor":{"text":"The GRD.","evidenceIds":["e1"]},"action":{"text":"Defines the type of connection according to the requested connection flow.","evidenceIds":["e1"]},"conditions":[{"text":"On the basis of the provisions of the R.T. Gaz and the characteristics of the existing network.","evidenceIds":["e1"]},{"text":"The ORES regulation is subordinate to the R.T. Gaz, whose provisions prevail in case of contradiction (ORES section II).","evidenceIds":["e2"]}],"limitations":["Source: ORES 'Règlement de raccordement au réseau de distribution gaz' for connection capacity below 250 m³(n)/h, as approved by the CWaPE management committee on 24 April 2014 (erratum 16 May 2014), archived PDF SHA-256 6dceb5d8…; Poppler text extraction. These are distribution-system-operator connection conditions approved by the Walloon regulator, not legislation; they are subordinate to the Walloon gas technical regulation (R.T. Gaz, AGW of 12 July 2007), which prevails in case of conflict.","In-force status: the regulation says it may be adapted at any time with CWaPE approval and that a new version published on the ORES website replaces it. The archived CWaPE register of regulations and model contracts (cwape-regulations-and-contracts-register; agency page, not law, which refers to events of November 2026) lists for all GRDs the 'Règlement Synergrid raccordement < 250 m³ (n)/h (distribution)' with approved version 24 April 2014, and states that the Walloon Government decree of 12 July 2007 (R.T. Gaz) entered into force on its publication in the Moniteur belge on 21 August 2007; the archived Wallex text of the R.T. Gaz (walloon-gas-distribution-technical-regulation-2007) shows 'En vigueur du 21/08/2007 au ...', with no end date. Whether a newer ORES version has been published on the ORES website, and whether the Wallex text includes every later amendment of the R.T. Gaz, was not checked.","'URD' (utilisateur du réseau de distribution) is the network user whose internal installation is connected, normally the building owner or occupant; a construction company is the URD only for its own premises and otherwise acts for the URD or owner, so the duties fall on the client unless the contract transfers them.","Which R.T. Gaz provisions govern the choice of connection type is not identified here. The rule that one installation may have only one connection (III.a) is stated from III.c.4 in lk-8e4a0b34-d18c-4112-95be-6d2aab7c6558; the connection costs in lk-73f6ecdd-a732-496c-a873-4abb0c2ac29d; the agreement of the connection flow in lk-a36d82fe-f058-4728-a667-cdf2c4a39c42.","LR5 improvement 2026-12-24 (claude-w25-imp): created as an atomic successor of lk-96a8df1d-c5e7-4b58-8454-b301991ac9d6, where this GRD rule was presented as a condition of the URD's cost liability (blind Opus initial review claude-w25-rev-b, package lp-8dae762669005d3d9f29992a). Quotations re-checked against the archived text.","Research proposition only (PROPOSED, review null): not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-96a8df1d-c5e7-4b58-8454-b301991ac9d6","evidenceIds":["e1"],"note":"Atomic successor: III.a, GRD defines the connection type."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### walloon-gas-distribution-technical-regulation-2007 p-52c2b1df27bd60b447f7e0c5 (context by lk-005dc548-e369-4c16-9360-60d667858c48, lk-1c703d03-9b08-45f0-bb44-bc5104feba1c)

```text
§2. Lorsque la sécurité et la fiabilité du réseau nécessitent une intervention rapide, le GRD est en droit de mettre en demeure l'URD d'accepter les travaux de remédiation nécessaires ainsi que les délais d'exécution. Cette mise en demeure se fait par voie de courrier recommandé.
```

### walloon-gas-distribution-technical-regulation-2007 p-24e01ee4c578d8e5093daab7 (cited by lk-005dc548-e369-4c16-9360-60d667858c48, lk-1c703d03-9b08-45f0-bb44-bc5104feba1c)

```text
§3. L'URD reconnaît au GRD le droit d'accéder à ses installations, même en cours d'utilisation, lorsque des raisons de sécurité, d'exploitation ou de gestion du réseau l'exigent.
```

### walloon-gas-distribution-technical-regulation-2007 p-921ddff437c66a860408721f (context by lk-005dc548-e369-4c16-9360-60d667858c48, lk-1c703d03-9b08-45f0-bb44-bc5104feba1c)

```text
§4. En cas de refus manifeste de la part de l'URD de se conformer aux dispositions des §2 et §3, le GRD peut interrompre l'accès de l'URD à son réseau, conformément aux dispositions de l'article 131 du présent R.T.GAZ.
```

### walloon-gas-distribution-technical-regulation-2007 p-09dcf003cf4c4f2ca463547a (context by lk-005dc548-e369-4c16-9360-60d667858c48)

```text
Art. 202
Annexe
Voir plus
Le Gouvernement wallon,
Vu le décret du 19 décembre 2002 relatif à l'organisation du marché régional du gaz, notamment les articles 14, 16, 17 et 29;
Vu l'arrêté du Gouvernement wallon du 18 novembre 2004 relatif au règlement technique pour la gestion des réseaux de distribution de gaz et l'accès à ceux-ci;
Vu la notification à la Commission européenne le 21 mars 2007, n° 207-0162-B;
Vu l'avis 42.781/4 du Conseil d'Etat, donné le 5 juin 2007 en application de l'article 84, alinéa 1er, 1°, des lois coordonnées sur le Conseil d'Etat;
Sur proposition du Ministre du Logement, des Transports et du Développement territorial;
Après délibération,
Arrête:
Titre premier
Dispositions générales
Chapitre premier
Généralités
Section 1.1
Cadre légal et définitions
```

### walloon-gas-distribution-technical-regulation-2007 p-35d7d00b841e32540fbc7cee (cited by lk-005dc548-e369-4c16-9360-60d667858c48)

```text
Art. 1er.
Le règlement technique pour la distribution du gaz en Région wallonne (appelé ci-après en abrégé: « R.T.GAZ ») est établi en application de l'article 14 du décret du 19 décembre 2002 relatif à l'organisation du marché régional du gaz en Région wallonne et comprend les prescriptions et règles relatives à la gestion du réseau de distribution et à son accès.
```

### walloon-gas-distribution-technical-regulation-2007 p-850688b6499ec90c92e025a2 (context by lk-005dc548-e369-4c16-9360-60d667858c48)

```text
Art. 2.
Les définitions reprises à l'article 2 du décret du 19 décembre 2002 relatif à l'organisation du marché régional du gaz en Région wallonne ainsi que celles reprises à l'article 1er, 4° à 8°, de l'arrêté royal du 28 juin 1971 déterminant les mesures de sécurité à prendre lors de l'établissement et dans l'exploitation des installations de distribution de gaz par canalisations, sont applicables au présent R.T.GAZ; en outre, pour l'application du présent R.T.GAZ, il y a lieu d'entendre par:
1° accès: le droit d'injection ou de prélèvement de gaz à un ou plusieurs point(s) d'accès y compris l'utilisation du réseau de distribution;
2° affréteur: toute personne physique ou morale ayant conclu un contrat d'acheminement avec l'entreprise de transport;
3° allocation: processus d'attribution aux différents fournisseurs et affréteurs des quantités d'énergie, par période élémentaire telle que définie à l'article 136 du présent R.T.GAZ;
4° appareil de conversion de volume: instrument qui convertit les volumes mesurés par le compteur à gaz dans ses conditions de fonctionnement en volumes correspondants dans les conditions normales de pression et de température;
5° ARGB: abréviation pour « Association royale des Gaziers belges »;
6° branchement collectif: canalisation faisant partie du réseau de distribution qui relie la canalisation de distribution à plusieurs branchements individuels;
7° branchement individuel: canalisation faisant partie du réseau de distribution qui relie la canalisation de distribution ou le branchement collectif au dispositif de comptage d'un point d'accès;
8° canalisation de distribution: toute canalisation du réseau de distribution servant au transport du gaz dans ce réseau et sur laquelle sont raccordés les branchements individuels et collectifs;
9° capacité de raccordement: la capacité maximale, mentionnée dans le contrat de raccordement et exprimée en m³(n) par heure, dont peut disposer l'URD;
10° capacité souscrite: pour les URD télémesurés, la capacité horaire figurant dans le contrat d'accès; pour les URD non-télémesurés, la capacité horaire découlant du profil de consommation et attribuée dans le contrat d'accès;
11° comptage: enregistrement au moyen d'un dispositif de comptage de la quantité de gaz injectée ou prélevée pendant une période de temps définie;
12° contrat d'accès: contrat conclu conformément au présent R.T.GAZ entre un fournisseur et le GRD et qui définit leurs droits, obligations et responsabilités respectifs ainsi que les conditions relatives à l'accès au réseau de distribution;
13° contrat d'acheminement: contrat liant un affréteur à l'entreprise de transport pour des prestations de service d'acheminement sur le réseau de transport, impliquant l'injection de gaz en un ou plusieurs points d'entrée du réseau de transport et le prélèvement en un ou plusieurs points de sortie de celui-ci;
14° contrat de raccordement: contrat conclu conformément au présent R.T.GAZ, entre un URD et le GRD, et qui précise et complète les dispositions de celui-ci relatives aux droits, obligations et responsabilités réciproques relatifs à un raccordement déterminé, ainsi que les dispositions techniques pertinentes pour le raccordement des installations. Le contrat de raccordement est constitué des conditions générales de raccordement complétées le cas échéant des dispositions particulières;
15° convention de collaboration: convention conclue entre l'entreprise de transport et un gestionnaire d'un réseau de distribution ou entre gestionnaires de réseaux de distribution et comprenant tous les droits et obligations réciproques des contractants en vue de garantir l'accès des URD aux réseaux ainsi qu'un fonctionnement efficace du marché libéralisé, dans le respect des missions et prérogatives de chacun;
16° décret: le décret du 19 décembre 2002 relatif à l'organisation du marché régional du gaz en Région wallonne;
17° demande d'accès: demande d'accès à un réseau de distribution conformément au présent R.T.GAZ;
18° EAN-GLN: European Article Number/Global Location Number (champ numérique unique de 13 positions pour l'identification univoque d'un participant au marché);
```

### ores-gas-connection-regulation-2014 p-48d5d9316f031b5fc9717540 (context by lk-1c703d03-9b08-45f0-bb44-bc5104feba1c, lk-3bb9946b-b4c1-44aa-bd11-3bf151587d39)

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

### ores-gas-connection-regulation-2014 p-30601f05a5444b8100abacbe (cited by lk-1c703d03-9b08-45f0-bb44-bc5104feba1c, lk-3bb9946b-b4c1-44aa-bd11-3bf151587d39)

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

### ores-gas-connection-regulation-2014 p-3b4f7d75ce1f7df4ec20826b (context by lk-1c703d03-9b08-45f0-bb44-bc5104feba1c, lk-3878be20-9e02-496e-98b7-f290f1eb4c52, lk-3bb9946b-b4c1-44aa-bd11-3bf151587d39)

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

### ores-gas-connection-regulation-2014 p-8e71fdaee0dc722a1a8afc69 (context by lk-1c703d03-9b08-45f0-bb44-bc5104feba1c, lk-3878be20-9e02-496e-98b7-f290f1eb4c52, lk-3b413f99-cbdc-4219-ae2a-7f0e73cb391e, lk-3bb9946b-b4c1-44aa-bd11-3bf151587d39, lk-a36d82fe-f058-4728-a667-cdf2c4a39c42, lk-f2ef716c-ecff-4445-a681-d7bb7e996eb0)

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

### ores-gas-connection-regulation-2014 p-afcd98fd8fa896f903c85aaa (cited by lk-1c703d03-9b08-45f0-bb44-bc5104feba1c, lk-3878be20-9e02-496e-98b7-f290f1eb4c52, lk-3b413f99-cbdc-4219-ae2a-7f0e73cb391e, lk-3bb9946b-b4c1-44aa-bd11-3bf151587d39, lk-a36d82fe-f058-4728-a667-cdf2c4a39c42, lk-f2ef716c-ecff-4445-a681-d7bb7e996eb0)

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

### ores-gas-connection-regulation-2014 p-7e627905c13a74907da494c3 (context by lk-1c703d03-9b08-45f0-bb44-bc5104feba1c, lk-3878be20-9e02-496e-98b7-f290f1eb4c52, lk-3b413f99-cbdc-4219-ae2a-7f0e73cb391e, lk-3bb9946b-b4c1-44aa-bd11-3bf151587d39, lk-a36d82fe-f058-4728-a667-cdf2c4a39c42, lk-f2ef716c-ecff-4445-a681-d7bb7e996eb0)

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

### walloon-gas-distribution-technical-regulation-2007 p-404809cd50f6aa86f21300a6 (context by lk-1c703d03-9b08-45f0-bb44-bc5104feba1c)

```text
§1er. L'accès à tout bien mobilier ou immobilier sur lequel le GRD possède le droit de propriété ou de jouissance s'effectue à tout moment conformément à la procédure d'accès et aux prescrits de sécurité du GRD et moyennant son accord explicite préalable.
```

### walloon-gas-distribution-technical-regulation-2007 p-becc2f06f23ac5612d6ba6b3 (cited by lk-1c703d03-9b08-45f0-bb44-bc5104feba1c)

```text
§2. Le GRD a le droit d'accéder à toutes les installations sur lesquelles il possède le droit de propriété ou de jouissance et qui se trouvent sur le site de l'URD. L'URD veille à ce que le GRD y ait un accès permanent ou prend les mesures nécessaires pour le lui donner immédiatement et en tout temps sur simple requête verbale d'un délégué qualifié du GRD.
```

### walloon-gas-distribution-technical-regulation-2007 p-6c6ac840b312bb23950c12b3 (context by lk-1c703d03-9b08-45f0-bb44-bc5104feba1c)

```text
§3. Si l'accès à un bien mobilier ou immobilier du GRD est subordonné à des procédures d'accès spécifiques et à des prescriptions de sécurité en vigueur chez l'URD, ce dernier doit en informer préalablement et par écrit le GRD qui est tenu de s'y conformer. A défaut, le GRD suit ses propres prescriptions de sécurité.
Section 4.3
Modalités particulières relatives aux installations faisant fonctionnellement partie du réseau de distribution
```

### walloon-worksite-signalling-decree-2020 p-cdb27db8cec0f6878d3eefdc (context by lk-22ba23b0-8b33-429b-8d3e-38d9599d0891)

```text
Art. 56. De werken van 4e categorie die uitgevoerd worden op de bermen die de voetgangers moeten volgen tengevolge van het ontbreken van trottoirs of fietspaden worden afgebakend hetzij met een inrichting bedoeld in bijlage 4, hetzij met een van de middelen van type II bedoeld in bijlage 2, hetzij met een beschermnet en op gepaste manier verlicht.
Er moet een gang van ten minste 1,00 m breed beschikbaar blijven voor de voetgangers.
HOOFDSTUK XIII. - Werken van 5e categorie overdag alleen op de autosnelwegen en op andere openbare wegen waar de maximum toegelaten snelheid hoger is dan 90 km/u, waarbij het verkeer sterk wordt gehinderd
```

### walloon-worksite-signalling-decree-2020 p-feda4880729267aacbd013f8 (cited by lk-22ba23b0-8b33-429b-8d3e-38d9599d0891)

```text
Art. 57.[1 De signalisatie bedoeld in de hoofdstukken 2 en 3 is van toepassing voor werken van 5de categorie overdag alleen op de autosnelwegen en op andere openbare wegen waar de maximum toegelaten snelheid hoger is dan 90 km/u, waarbij het verkeer sterk wordt gehinderd, met uitzondering van de dubbele rijstrookvermindering bedoeld in artikel 23, § 1, tweede lid.
De signalisatie op afstand wordt echter alleen herhaald aan de linkerkant als de werken de linker- of middenbaan in de richting van het werk bezet houden.
Evenwel, voor de signalisatie vóór de werken:
1° moet een FLR-inrichting van het type III bedoeld in bijlage 3, uitgerust met het verkeersbord A31, op 100 m afstand van de werken worden geplaatst;
2° wordt de geleiding aangebracht door een van dan de inrichtingen van het type I bedoeld in bijlage 2;
3° worden op de autosnelwegen, de verkeersborden F79 tot F85 geplaatst op 1.500 m en herhaald op 750 m;
4° wordt op de autosnelwegen het verkeersbord C43 dat de snelheid beperkt tot 70 km/u geplaatst op 250 m. Het moet niet herhaald worden.
Met betrekking tot lid 3, 2°, zijn deze bakens maximum 5 m van elkaar verwijderd en uitgerust met ten minste één verkeersbord D1.
Met betrekking tot lid 3, 3°, moeten deze verkeersborden opgenomen worden in een kaderinrichting van type I bedoeld in bijlage 3. Ze worden niet links van de rijbaan herhaald en mogen verkleind zijn (1100 mm (hoogte) x 1300 mm (breedte)).
Het gebruik van verkeerskegels van type IId als bedoeld in bijlage 2 is toegestaan voor zijdelingse signalisatie Tijdelijke verlichting en overlangse voorlopige markeringen zijn niet nodig ]1.
----------
(1)<BWG 2024-06-06/35, art. 21, 002; Inwerkingtreding : 28-11-2024>
HOOFDSTUK XIV. - Werken van 5e categorie overdag alleen op de autosnelwegen en op andere openbare wegen waar de maximum toegelaten snelheid hoger is dan 90 km/u, waarbij het verkeer weinig wordt gehinderd
```

### walloon-worksite-signalling-decree-2020 p-066ca7623262c3f43c8e4ce6 (context by lk-22ba23b0-8b33-429b-8d3e-38d9599d0891)

```text
Art. 58.De signalisatie bedoeld in de hoofdstukken 4 en 5 is van toepassing voor werken van 5e categorie overdag alleen op de autosnelwegen en op andere openbare wegen waar de maximum toegelaten snelheid hoger is dan 90 km/u, waarbij het verkeer weinig wordt gehinderd.
Evenwel :
1° het A31-verkeersbord wordt omgeven door een lamp die overdag in werking is;
2° moeten de geleiding op afstand, de zijdelingse signalisatie en de afbakening die het verkeer van de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen van dat van de andere weggebruikers scheidt en van het werk zelf, niet verlicht zijn.
[1 3° is het gebruik van verkeerskegels van type IId als bedoeld in bijlage 2 toegestaan voor zijdelingse signalisatie;
4° zijn de tijdelijke overlangse voorlopige markeringen niet nodig.]1
----------
(1)<BWG 2024-06-06/35, art. 22, 002; Inwerkingtreding : 28-11-2024>
HOOFDSTUK XV. - Werken van 5e categorie overdag alleen op openbare wegen waar de maximum toegelaten snelheid hoger is dan 50 km/h en lager dan of gelijk aan 90 km/h
```

### walloon-road-supervision-signalling-decree-2007-12-19-fr p-50bf46de0b08edf3b68131b9 (context by lk-22ba23b0-8b33-429b-8d3e-38d9599d0891, lk-913f5771-e914-40bf-a320-e2c6f2560dc7)

```text
Art. 9. [1 Le placement des signaux routiers qui imposent une obligation ou qui marquent une interdiction incombe à l'autorité qui a pris la mesure. Toute autre signalisation incombe à l'autorité qui a la gestion de la voirie.
Par dérogation à l'alinéa 1er, le placement des signaux routiers formalisant les règlements complémentaires arrêtés en vertu de l'article 2, 2° et 3°, et de l'article 5, alinéa 3, incombe à l'autorité qui a la gestion de la voirie.]1
----------
(1)<Inséré par DRW 2018-07-17/04, art. 89, 004; En vigueur : 01-01-2019>
CHAPITRE VI. [1 - La signalisation des obstacles et des chantiers]1
----------
(1)<Inséré par DRW 2018-07-17/04, art. 89, 004; En vigueur : 01-01-2019>
```

### walloon-road-supervision-signalling-decree-2007-12-19-fr p-c5c5255fe54fb54356153af5 (cited by lk-22ba23b0-8b33-429b-8d3e-38d9599d0891, lk-913f5771-e914-40bf-a320-e2c6f2560dc7)

```text
Art. 10. [1 § 1er. La signalisation des obstacles à la circulation incombe à celui qui crée l'obstacle.
La personne visée à l'alinéa 1er enlève la signalisation routière dès que l'obstacle est évacué.
En cas de carence de la personne visée à l'alinéa 1er ou si l'obstacle n'est pas dû au fait d'un tiers, l'autorité qui a la gestion de la voirie assume cette obligation.
§ 2. La signalisation des chantiers établis sur la voie publique incombe à celui qui exécute les travaux.
S'il est fait usage de signaux lumineux de circulation, de signaux relatifs à la priorité, de signaux d'interdiction, de signaux d'obligation, de signaux relatifs à l'arrêt et au stationnement, de marques longitudinales provisoires indiquant les bandes de circulation ou de marques transversales, cette signalisation peut être placée uniquement moyennant autorisation donnée :
1° par le Gouvernement, lorsqu'il s'agit d'une autoroute;
2° par le bourgmestre, lorsqu'il s'agit d'une autre voirie publique, sauf dérogations prévues par le Gouvernement et selon les modalités qu'il détermine.
L'autorisation visée à l'alinéa 1er détermine dans chaque cas, la signalisation routière à utiliser.
Celui qui exécute les travaux enlève la signalisation routière dès que ceux-ci sont terminés.
§ 3. En cas d'urgence, les gestionnaires de voirie, les services de police et d'intervention peuvent, sans attendre l'autorisation visée au paragraphe 2, alinéa 2, placer des signaux destinés à interdire ou régler temporairement la circulation.
Ces signaux et dispositifs sont enlevés dès que la situation est redevenue normale.
§ 4. Le Gouvernement peut arrêter des règles générales en vue de déterminer la signalisation routière à utiliser pour les chantiers courants et les interventions d'urgence.]1
----------
(1)<Inséré par DRW 2018-07-17/04, art. 89, 004; En vigueur : 01-01-2019>
CHAPITRE VII. [1 - La prise en charge des frais liés à la signalisation routière]1
----------
(1)<Inséré par DRW 2018-07-17/04, art. 89, 004; En vigueur : 01-01-2019>
```

### walloon-road-supervision-signalling-decree-2007-12-19-fr p-6503517099f8168cf958f953 (context by lk-22ba23b0-8b33-429b-8d3e-38d9599d0891, lk-913f5771-e914-40bf-a320-e2c6f2560dc7)

```text
Art. 11. [1 Les frais liés au placement, à l'entretien et au renouvellement de la signalisation routière sont à charge de l'autorité qui l'a placée.
Par dérogation à l'alinéa 1er, les frais :
1° résultant du placement des dispositifs de commande à distance des signaux lumineux de circulation par les véhicules des transports en commun incombent au Gouvernement, les charges résultant de l'entretien et du renouvellement de ces dispositifs incombent à la société de transports en commun désignée par le Gouvernement;
2° de la signalisation des obstacles, placée par l'autorité qui a la gestion de la voirie en cas de carence de celui qui crée l'obstacle, incombent à ce dernier.]1
----------
(1)<Inséré par DRW 2018-07-17/04, art. 89, 004; En vigueur : 01-01-2019>
CHAPITRE VIII. [1 - La circulation dans les ports]1
----------
(1)<Inséré par DRW 2018-07-17/04, art. 89, 004; En vigueur : 01-01-2019>
```

### walloon-worksite-signalling-decree-2020 p-f70259084ced33af36e87607 (context by lk-22ba23b0-8b33-429b-8d3e-38d9599d0891, lk-913f5771-e914-40bf-a320-e2c6f2560dc7)

```text
Art. 72. Het ministerieel besluit van 7 mei 1999 betreffende het signaleren van werken en verkeersbelemmeringen op de openbare weg wordt opgeheven.
```

### walloon-worksite-signalling-decree-2020 p-70e9d5bce4b787b270be14a3 (cited by lk-22ba23b0-8b33-429b-8d3e-38d9599d0891, lk-913f5771-e914-40bf-a320-e2c6f2560dc7)

```text
Art. 73. Dit besluit treedt in werking op 1 maart 2021.
Bij wijze van overgangsmaatregel kunnen voor de toelatingen die overeenkomstig artikel 78.1.1. van de Wegcode of artikel 10, § 2, van het decreet van 19 december 2007 zijn afgeleverd vóór de inwerkingtreding van dit besluit, de signalisatie van werken, met uitzondering van werken van 1e categorie, worden geplaatst overeenkomstig het ministerieel besluit van 7 mei 1999 betreffende het signaleren van werken en verkeersbelemmeringen op de openbare weg.
```

### walloon-worksite-signalling-decree-2020 p-dd0a394e64a459594b089656 (context by lk-22ba23b0-8b33-429b-8d3e-38d9599d0891, lk-913f5771-e914-40bf-a320-e2c6f2560dc7)

```text
Art. 74. De Minister bevoegd voor Verkeersveiligheid is belast met de uitvoering van dit besluit.
BIJLAGEN.
Art. N1. Bijlage 1. De verkeersborden
(Beeld niet opgenomen om technische redenen, zie B.St. van 11-02-2021, p. 13101)
IL. Vermelding van de lengte van de werken
(Beeld niet opgenomen om technische redenen, zie B.St. van 11-02-2021, p. 13102)
IS. Aanduiding uitrit
(Beeld niet opgenomen om technische redenen, zie B.St. van 11-02-2021, p. 13102)
F79c et F79d : korte invoeging
Art. N2. Bijlage 2. De bakens en kegels
Bij de types Ia.2, Ib.2 en IIc (bakens) voldoet de retroreflectie van de afwisselend rode en witte strepen aan klasse RA2 van de norm NBN EN 12899-1 of gelijkwaardig.
Voor type IId (kegels) voldoet de retroreflectie van de afwisselend rode en witte strepen aan de klasse R2A van de norm NBN EN 13422 of gelijkwaardig.
Afmetingen zijn in millimeters.
TYPE I. Bakens voor de signalisatie vóór het werk
Type Ia.2. Rechts van de bestuurder Type Ib.2. Links van de bestuurder
(Beeld niet opgenomen om technische redenen, zie B.St. van 11-02-2021, p. 13102)
TYPE II. Bakens voor zijdelingse signalisatie
Type IIc Type IId. Kegels
(Beeld niet opgenomen om technische redenen, zie B.St. van 11-02-2021, p. 13103)
TYPE III. Bakens of vasthoudinrichting voor fysieke afscheiding.
```

### walloon-worksite-signalling-decree-2020 p-803e47bc430424fb85194b1b (context by lk-22ba23b0-8b33-429b-8d3e-38d9599d0891)

```text
Tekst
HOOFDSTUK I. - Algemene bepalingen
```

### walloon-worksite-signalling-decree-2020 p-5bbc4b784641c801bd7e987b (cited by lk-22ba23b0-8b33-429b-8d3e-38d9599d0891)

```text
Artikel 1.Voor de toepassing van dit besluit dient te worden verstaan onder:
1° werken die het verkeer sterk hinderen : het betreft werken die op welke plaats ook, zo breed zijn dat ten minste één rijstrook of de breedte van één rijstrook onttrokken wordt aan het verkeer;
2° Werken die het verkeer weinig hinderen : Het betreft de werken die op welke plaats ook, zo breed zijn dat minder dan een rijstrook of minder dan de breedte van een rijstrook onttrokken wordt aan het verkeer op de rijbaan, alsook deze die ingeplant zijn buiten de rijbaan maar die het verkeer op die rijbaan beïnvloeden;
3° de Wegcode: het koninklijk besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg;
4° het decreet van 19 december 2007: het decreet van 19 december 2007 betreffende het goedkeuringstoezicht van het Waalse Gewest op de aanvullende reglementen op de openbare wegen en op het verkeer van de gemeenschappelijke vervoermiddelen;
5° de borden: de in de Wegcode bedoelde verkeersborden.
[1 6° achter elkaar knipperen: lampjes die achter elkaar aan en uit gaan, waardoor een schuivend effect ontstaat.]1
----------
(1)<BWG 2024-06-06/35, art. 2, 002; Inwerkingtreding : 28-11-2024>
```

### walloon-worksite-signalling-decree-2020 p-9ec2059d1a2ef087414d1a2c (context by lk-22ba23b0-8b33-429b-8d3e-38d9599d0891)

```text
Art. 2.§ 1. Ter verzekering van de veiligheid van het verkeer mag de machtiging, voorzien in artikel 10, § 2, tweede lid, van het decreet van 19 [1 december]1 2007, naast de door dit besluit opgelegde maatregelen, aanvullende verkeerstekens voorzien.
In de toelating kan worden bepaald dat de snelheidslimiet wordt aangepast aan de tijd, de positie en de activiteits- en rusttijden op de werken. In de toelating kan worden bepaald dat het signaleren op een geprogrammeerde of voorspelbare wijze wordt aangepast aan de voortgang van de werken.
De toelating moet op elk verzoek van de bevoegde overheid vertoond worden.
§ 2. De bepalingen betreffende de afmetingen en de plaatsing van de verkeerstekens en van de onderborden, voorzien in het ministerieel besluit van 11 oktober 1976, waarbij de minimumafmetingen en de bijzondere plaatsingsvoorwaarden van de verkeerstekens worden bepaald, zijn van toepassing.
----------
(1)<BWG 2024-06-06/35, art. 3, 002; Inwerkingtreding : 28-11-2024>
```

### ores-gas-connection-regulation-2014 p-d8a7e5958731ad1f466a1df2 (cited by lk-3878be20-9e02-496e-98b7-f290f1eb4c52)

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

### ores-gas-connection-regulation-2014 p-388df628274d6eee5a393b92 (cited by lk-3b413f99-cbdc-4219-ae2a-7f0e73cb391e, lk-44df486b-ec12-4a22-97fc-fa34f9162b75)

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

### ores-gas-connection-regulation-2014 p-949e43d6201a99e054e98adb (cited by lk-3b413f99-cbdc-4219-ae2a-7f0e73cb391e, lk-44df486b-ec12-4a22-97fc-fa34f9162b75)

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

### ores-gas-connection-regulation-2014 p-13cc891a98fd29f5359b73ee (context by lk-44df486b-ec12-4a22-97fc-fa34f9162b75)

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

### ores-gas-connection-regulation-2014 p-101938e5380559684cc1b6c2 (context by lk-73f6ecdd-a732-496c-a873-4abb0c2ac29d, lk-a36d82fe-f058-4728-a667-cdf2c4a39c42, lk-f2ef716c-ecff-4445-a681-d7bb7e996eb0)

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

### ores-gas-connection-regulation-2014 p-c5d4c5c2af0631f5aeed6dbb (cited by lk-73f6ecdd-a732-496c-a873-4abb0c2ac29d, lk-a36d82fe-f058-4728-a667-cdf2c4a39c42, lk-f2ef716c-ecff-4445-a681-d7bb7e996eb0)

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

### ores-gas-connection-regulation-2014 p-d0d127b90871b35f057e8c1f (context by lk-73f6ecdd-a732-496c-a873-4abb0c2ac29d, lk-a36d82fe-f058-4728-a667-cdf2c4a39c42, lk-f2ef716c-ecff-4445-a681-d7bb7e996eb0)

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

### ores-gas-connection-regulation-2014 p-1914116695af3a2bb4faed0b (context by lk-73f6ecdd-a732-496c-a873-4abb0c2ac29d)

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

### ores-gas-connection-regulation-2014 p-01da4f17471b764394106792 (cited by lk-73f6ecdd-a732-496c-a873-4abb0c2ac29d)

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

### ores-gas-connection-regulation-2014 p-58a6bc8b1d19e2083b736af4 (context by lk-73f6ecdd-a732-496c-a873-4abb0c2ac29d)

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

### walloon-gas-distribution-technical-regulation-2007 p-b44412462777644604ebd23b (context by lk-73f6ecdd-a732-496c-a873-4abb0c2ac29d)

```text
Art. 61.
```

### walloon-gas-distribution-technical-regulation-2007 p-2491b7580082840cc68759d6 (cited by lk-73f6ecdd-a732-496c-a873-4abb0c2ac29d)

```text
§1er. Afin d'installer le dispositif de comptage et, éventuellement, d'autres appareils reliés à l'ouvrage de raccordement, l'URD met à disposition du GRD une partie de mur ou un espace (éventuellement un terrain) de dimensions appropriées. L'étendue et l'emplacement de cet espace sont déterminés en concertation, en tenant compte de l'intérêt de l'URD d'obtenir le bénéfice d'un raccordement standard gratuit.
```

### walloon-gas-distribution-technical-regulation-2007 p-423f15af7c1bf536cb4432be (context by lk-73f6ecdd-a732-496c-a873-4abb0c2ac29d)

```text
§2. L'URD veille à ce que l'étanchéité à l'eau et au gaz des murs traversés par l'ouvrage de raccordement, à l'exception des ouvertures de portes, fenêtres, soupiraux et de ventilation soit en tout temps conforme aux règles de l'art.
```

### walloon-gas-distribution-technical-regulation-2007 p-73ae1666cb4de4b20f89dbd5 (context by lk-73f6ecdd-a732-496c-a873-4abb0c2ac29d)

```text
§2. Le raccordement non simple est un raccordement pour lequel un ou plusieurs critères énoncés au §1er n'est pas rencontré.
```

### walloon-gas-distribution-technical-regulation-2007 p-66cba9f02b5d2d5036e6ef8c (cited by lk-73f6ecdd-a732-496c-a873-4abb0c2ac29d)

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

### walloon-gas-distribution-technical-regulation-2007 p-00e121b322924682e8deada5 (context by lk-73f6ecdd-a732-496c-a873-4abb0c2ac29d)

```text
Art. 52.
Tout ouvrage de raccordement doit satisfaire aux normes, règlements et prescriptions relatifs aux installations de gaz et qui leur sont applicables.
```

### walloon-gas-distribution-technical-regulation-2007 p-5f097187cb8879c0e15ce814 (context by lk-73f6ecdd-a732-496c-a873-4abb0c2ac29d)

```text
§2. Les frais de l'enlèvement d'un ouvrage de raccordement, de même que les frais pour la remise en pristin état des locaux, voies privées et terrains, sont à charge du propriétaire du bien concerné.
```

### walloon-gas-distribution-technical-regulation-2007 p-74f05af0f3e377ebee5f36d2 (cited by lk-73f6ecdd-a732-496c-a873-4abb0c2ac29d)

```text
§3. Le remplacement d'un ouvrage de raccordement à la demande d'un URD ou du propriétaire du bien desservi ne peut être considéré comme un raccordement standard.
```

### walloon-gas-distribution-technical-regulation-2007 p-b0afa9950980672f9e32cb76 (context by lk-73f6ecdd-a732-496c-a873-4abb0c2ac29d)

```text
Art. 107.
Le GRD a le droit, dans la limite des conditions générales visées à l'article 15 et à condition de prévenir et d'entendre au préalable l'URD ou le propriétaire du bien concerné, d'enlever ou de déconnecter, tout ouvrage de raccordement qui n'est plus utilisé depuis plus d'un an. Si l'URD ou le propriétaire du bien concerné souhaite conserver cet ouvrage de raccordement pour la réalisation de projets à l'étude, il participe aux frais d'entretien selon des modalités à convenir avec le GRD.
Section 3.4
Transfert de propriété ou d'usage
```

### walloon-worksite-signalling-decree-2020 p-6718a86025728ed7b9420c49 (context by lk-913f5771-e914-40bf-a320-e2c6f2560dc7)

```text
3° de vertragingsstrook is minstens 70 m lang;
4° de punt van de divergerende lamp is voorzien van bakens Ia.2 en Ib.2 als bedoeld in bijlage 2, die naast elkaar zijn geplaatst en waarop een lamp is aangebracht;
5° aan het begin van de divergerende lamp wordt een tweede aanwijzingsbord van het type IS als bedoeld in bijlage 1 geplaatst, waarbij het uitgangsnummer en eventueel de hoofdbestemming worden herhaald;
§ 4 In het geval van een werk die de rechterrijstrook rechts van een in gebruik zijnde ingang bezet houdt, wordt de signalisatie uitgevoerd overeenkomstig de paragrafen 5 en 6.
§ 5. Als de versnellings- of invoegstrook ten minste 50 m lang is,
1° een C43-verkeersbord dat de snelheid beperkt tot 70 km/u moet 200 m voor het begin van de invoegstrook worden geplaatst;
2° een C43-verkeersbord dat de snelheid beperkt tot 70 km/u wordt geplaatst op de oprit.
§ 6. Als de versnellings- of invoegstrook niet minstens 50 m lang is,
1° een verkeersbord F79c als bedoeld in bijlage 1, met daarbovenop een verkeersbord C43 dat de snelheid beperkt tot 50 km/u, moet 100 m voor het begin van de invoegstrook worden geplaatst;
2° een verkeersbord F79d als bedoeld in bijlage 1, met daarbovenop een verkeersbord C43 dat de snelheid beperkt tot 50 km/u, moet op de oprit worden geplaatst.
----------
(1)<BWG 2024-06-06/35, art. 14, 002; Inwerkingtreding : 28-11-2024>
HOOFDSTUK III. - Werken van 1e categorie op de andere openbare wegen die het verkeer sterk hinderen
Afdeling 1. - Signalisatie vóór de werken
```

### walloon-worksite-signalling-decree-2020 p-692520c4551940610f8f79b1 (cited by lk-913f5771-e914-40bf-a320-e2c6f2560dc7)

```text
Art. 24. De in artikel 19 bedoelde signalisatie is van toepassing vóór de werken van 1e categorie op de andere openbare wegen die het verkeer sterk hinderen.
Evenwel :
1° De verkeersborden van het model F79 tot F85 worden geplaatst op een afstand van 1.000 m tot 800 m en herhaald op 250 m.
2°. Het verkeersbord C43 dat de snelheid beperkt tot 90 km/h, wordt geplaatst tussen 750 m en 550 m; het wordt op 200 m aangekondigd door een identiek verkeersbord, aangevuld door een afstandsonderbord;
3° Het verkeersbord C43 dat de snelheid beperkt tot 70 km/h, wordt geplaatst tussen 550 m en 350 m.
4° de afstand tussen de verkeersborden C43 die de snelheid beperken tot 90 km/h en tot 70 km/h, mag niet kleiner zijn dan 200 m.
De verkeersborden C43 zijn altijd ten minste 50 m verwijderd van de verkeersborden van het model F79 tot F85.
Afdeling 2. - Signalisatie aan het begin van het werk
```

### walloon-worksite-signalling-decree-2020 p-f770d9ad156f3b4409033270 (context by lk-913f5771-e914-40bf-a320-e2c6f2560dc7)

```text
Art. 25. De in artikel 20 bedoelde signalisatie is van toepassing aan het beging van werken van 1e categorie op de andere openbare wegen die het verkeer sterk hinderen.
Indien op het gedeelte van de rijbaan dat voor het verkeer gesloten wordt het plaatselijk verkeer wordt toegelaten, wordt de kaderinrichting van type I bedoeld in bijlage 3 aangevuld met een onderbord "uitgezonderd plaatselijk verkeer".
Afdeling 3. - Zijdelingse signalisatie, signalisatie van het einde van het werk en veelvoorkomende toepassingen
```

