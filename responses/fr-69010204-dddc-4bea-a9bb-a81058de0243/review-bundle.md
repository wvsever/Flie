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
  "seconds": 17.1,
  "detail": "run by the remote factory executor at fb40c26d15f56871ca0b797d6a73f5a5fe3d2b1a"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 11.3,
  "detail": "run by the remote factory executor at fb40c26d15f56871ca0b797d6a73f5a5fe3d2b1a"
 }
]
```

## lk-0f84b621-94a9-427d-b472-3f1f94746028

- inputSha256: `9354b2fba42b3e262559e8b13daba7cd39dbc39d74c8718e8f780c5e4c3e6bf0`
- dependencyDigests: `{}`
- passages: ores-gas-meter-room-g04/p-0074ca14a0f1fada6ebdc238 (cited), ores-gas-meter-room-g04/p-326ac67e985281f9b39e2c44 (context), ores-gas-meter-room-g04/p-bee87e466dc14756a786af95 (cited), ores-gas-meter-room-g04/p-b1289343d104e4149bda02b2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0f84b621-94a9-427d-b472-3f1f94746028","kind":"reference","title":"ORES technical requirement, sheet G-04 version 07 (November 2021), operator connection condition, not law: the gas meters in the meter room are protected against weather, damage and corrosion and are placed above any water installations, pipes and water meters","jurisdiction":"BE-WAL","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46"],"evidence":[{"id":"e1","sourceId":"ores-gas-meter-room-g04","passageId":"p-0074ca14a0f1fada6ebdc238","quote":"Ce document est valable pour un immeuble comprenant au moins 10 logements ou commerces dis-"},{"id":"e2","sourceId":"ores-gas-meter-room-g04","passageId":"p-0074ca14a0f1fada6ebdc238","quote":"tincts et dont le comptage de la consommation de gaz se fait via des compteurs distincts."},{"id":"e3","sourceId":"ores-gas-meter-room-g04","passageId":"p-bee87e466dc14756a786af95","quote":"Les compteurs doivent être protégés contre les intempéries, les dégâts et la corrosion."},{"id":"e4","sourceId":"ores-gas-meter-room-g04","passageId":"p-bee87e466dc14756a786af95","quote":"Les compteurs doivent se situer au-dessus des éventuel(le)s installations, conduites et compteurs d’eau."}],"actor":{"text":"ORES, as distribution system operator, sets this as a technical condition for connecting the building's gas meters; the sheet addresses the developer (maître d'ouvrage) who requests the connection.","evidenceIds":["e1","e2"]},"action":{"text":"The meters are protected against bad weather, damage and corrosion, and are located above any water installations, pipes and water meters.","evidenceIds":["e3","e4"]},"conditions":[{"text":"Sheet scope (the operator's own wording, not a legal scope): a building with at least 10 distinct dwellings or shops whose gas consumption is metered with separate meters.","evidenceIds":["e1","e2"]}],"limitations":["Source: ORES (Walloon distribution system operator) technical sheet G-04 'Préparation du local technique pour 10 compteurs et plus', version 07 of November 2021, as archived (SHA-256 63b4f71d…4874; TECHNICAL_SPEC). It applies, as far as it applies at all, to connections to the ORES gas distribution network, not to Flanders, Brussels or other Walloon operators. Whether this version is still the one ORES applies on 26 December 2026 was not verified; ORES may impose other or additional measures.","Legal force: this is the network operator's technical requirement for connecting to its network, not a legal obligation. The archived ORES gas connection regulation (ores-gas-connection-regulation-2014, as approved by the CWaPE management committee on 24 April 2014; itself an operator document) says that the technical prescriptions of the distribution system operator also apply to that regulation; whether sheet G-04 is such a prescription, and how far it binds a developer through the connection request or contract, is not stated in the archived texts and stays unknown. No law or regulation making G-04 mandatory was identified. Do not present it as a legal duty or retrieve it as one.","For Flie: at most a checklist item an office user could attach to a site's gas connection request; Flie never states that a meter room or an installation complies.","LR5 improvement 2026-12-26: split from lk-f794f3ea-34b3-4df2-b3db-c049970dce22, which joined the separate requirements of the meter-room, meter-layout and internal-installation parts of sheet G-04 in one obligation; this record states the protection of the meters and their position above water installations only, as an operator connection requirement (kind 'reference'). Quotations re-checked against the archived sheet.","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, building, work or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"authorityType":"TECHNICAL_SPEC","relationships":[{"type":"SPLIT_FROM","target":"lk-f794f3ea-34b3-4df2-b3db-c049970dce22","evidenceIds":["e3"],"note":"Atomic successor: protection and position of the meters."}]}
```

## lk-12fbfc6b-8bcc-4526-90cc-9e24b42dffe0

- inputSha256: `d76bcca2f9716dd4d2f7b54776c3b79aa9d2a883cc9d41fce12918025c137c5f`
- dependencyDigests: `{}`
- passages: ores-gas-meter-room-g04/p-0074ca14a0f1fada6ebdc238 (cited), ores-gas-meter-room-g04/p-326ac67e985281f9b39e2c44 (context), ores-gas-meter-room-g04/p-bee87e466dc14756a786af95 (cited), ores-gas-meter-room-g04/p-b1289343d104e4149bda02b2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-12fbfc6b-8bcc-4526-90cc-9e24b42dffe0","kind":"reference","title":"ORES technical requirement, sheet G-04 version 07 (November 2021), operator connection condition, not law: the gas meters may not be installed in the same space as a boiler, an electrical power transformer, a compressor, a fridge or a freezer (the sheet's list ends with \"etc.\")","jurisdiction":"BE-WAL","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46"],"evidence":[{"id":"e1","sourceId":"ores-gas-meter-room-g04","passageId":"p-0074ca14a0f1fada6ebdc238","quote":"Ce document est valable pour un immeuble comprenant au moins 10 logements ou commerces dis-"},{"id":"e2","sourceId":"ores-gas-meter-room-g04","passageId":"p-0074ca14a0f1fada6ebdc238","quote":"tincts et dont le comptage de la consommation de gaz se fait via des compteurs distincts."},{"id":"e3","sourceId":"ores-gas-meter-room-g04","passageId":"p-bee87e466dc14756a786af95","quote":"Les compteurs ne peuvent être installés dans le même espace qu’une chaudière, qu’un transformateur de puissance"},{"id":"e4","sourceId":"ores-gas-meter-room-g04","passageId":"p-bee87e466dc14756a786af95","quote":"électrique, qu’un compresseur, qu’un frigo ou congélateur etc."}],"actor":{"text":"ORES, as distribution system operator, sets this as a technical condition for connecting the building's gas meters; the sheet addresses the developer (maître d'ouvrage) who requests the connection.","evidenceIds":["e1","e2"]},"action":{"text":"The meters are not installed in the same space as a boiler, an electrical power transformer, a compressor, a fridge or a freezer; the list ends with \"etc.\", so it is not exhaustive and the other equipment it covers is not stated.","evidenceIds":["e3","e4"]},"conditions":[{"text":"Sheet scope (the operator's own wording, not a legal scope): a building with at least 10 distinct dwellings or shops whose gas consumption is metered with separate meters.","evidenceIds":["e1","e2"]}],"limitations":["Source: ORES (Walloon distribution system operator) technical sheet G-04 'Préparation du local technique pour 10 compteurs et plus', version 07 of November 2021, as archived (SHA-256 63b4f71d…4874; TECHNICAL_SPEC). It applies, as far as it applies at all, to connections to the ORES gas distribution network, not to Flanders, Brussels or other Walloon operators. Whether this version is still the one ORES applies on 26 December 2026 was not verified; ORES may impose other or additional measures.","Legal force: this is the network operator's technical requirement for connecting to its network, not a legal obligation. The archived ORES gas connection regulation (ores-gas-connection-regulation-2014, as approved by the CWaPE management committee on 24 April 2014; itself an operator document) says that the technical prescriptions of the distribution system operator also apply to that regulation; whether sheet G-04 is such a prescription, and how far it binds a developer through the connection request or contract, is not stated in the archived texts and stays unknown. No law or regulation making G-04 mandatory was identified. Do not present it as a legal duty or retrieve it as one.","For Flie: at most a checklist item an office user could attach to a site's gas connection request; Flie never states that a meter room or an installation complies.","LR5 improvement 2026-12-26: split from lk-f794f3ea-34b3-4df2-b3db-c049970dce22, which joined the separate requirements of the meter-room, meter-layout and internal-installation parts of sheet G-04 in one obligation; this record states the equipment that may not share the space with the meters only, as an operator connection requirement (kind 'reference'). Quotations re-checked against the archived sheet.","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, building, work or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"authorityType":"TECHNICAL_SPEC","relationships":[{"type":"SPLIT_FROM","target":"lk-f794f3ea-34b3-4df2-b3db-c049970dce22","evidenceIds":["e3"],"note":"Atomic successor: equipment that may not share the space with the meters."}]}
```

## lk-1ae83f8e-255f-459c-a603-9016966faed2

- inputSha256: `35638674e38b6a817694806450287961d49d7c4bef6e4b4316c0a9b3c6694f14`
- dependencyDigests: `{}`
- passages: ores-gas-meter-room-g04/p-0074ca14a0f1fada6ebdc238 (cited), ores-gas-meter-room-g04/p-326ac67e985281f9b39e2c44 (context), ores-gas-meter-room-g04/p-bee87e466dc14756a786af95 (cited), ores-gas-meter-room-g04/p-b1289343d104e4149bda02b2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1ae83f8e-255f-459c-a603-9016966faed2","kind":"reference","title":"ORES technical requirement, sheet G-04 version 07 (November 2021), operator connection condition, not law: ORES defines the layout table of the meters in the meter assembly in agreement with the developer, who is asked to follow the fixed table strictly throughout the rest of the connection process","jurisdiction":"BE-WAL","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46"],"evidence":[{"id":"e1","sourceId":"ores-gas-meter-room-g04","passageId":"p-0074ca14a0f1fada6ebdc238","quote":"Ce document est valable pour un immeuble comprenant au moins 10 logements ou commerces dis-"},{"id":"e2","sourceId":"ores-gas-meter-room-g04","passageId":"p-0074ca14a0f1fada6ebdc238","quote":"tincts et dont le comptage de la consommation de gaz se fait via des compteurs distincts."},{"id":"e3","sourceId":"ores-gas-meter-room-g04","passageId":"p-bee87e466dc14756a786af95","quote":"Le tableau d’implantation des compteurs dans l’ensemble de comptages est défini par ORES en accord avec le"},{"id":"e4","sourceId":"ores-gas-meter-room-g04","passageId":"p-bee87e466dc14756a786af95","quote":"maître d’ouvrage. Pendant toute la suite du processus de raccordement, il est demandé au maître d’ouvrage de"},{"id":"e5","sourceId":"ores-gas-meter-room-g04","passageId":"p-bee87e466dc14756a786af95","quote":"respecter scrupuleusement le tableau fixé."}],"actor":{"text":"ORES, as distribution system operator, sets this as a technical condition for connecting the building's gas meters; the sheet addresses the developer (maître d'ouvrage) who requests the connection.","evidenceIds":["e1","e2"]},"action":{"text":"After ORES has defined the layout table of the meters in the meter assembly in agreement with the developer, the developer strictly follows the fixed table during the whole remaining connection process (the sheet words this as a request: 'il est demandé').","evidenceIds":["e3","e4","e5"]},"conditions":[{"text":"Sheet scope (the operator's own wording, not a legal scope): a building with at least 10 distinct dwellings or shops whose gas consumption is metered with separate meters.","evidenceIds":["e1","e2"]}],"limitations":["Source: ORES (Walloon distribution system operator) technical sheet G-04 'Préparation du local technique pour 10 compteurs et plus', version 07 of November 2021, as archived (SHA-256 63b4f71d…4874; TECHNICAL_SPEC). It applies, as far as it applies at all, to connections to the ORES gas distribution network, not to Flanders, Brussels or other Walloon operators. Whether this version is still the one ORES applies on 26 December 2026 was not verified; ORES may impose other or additional measures.","Legal force: this is the network operator's technical requirement for connecting to its network, not a legal obligation. The archived ORES gas connection regulation (ores-gas-connection-regulation-2014, as approved by the CWaPE management committee on 24 April 2014; itself an operator document) says that the technical prescriptions of the distribution system operator also apply to that regulation; whether sheet G-04 is such a prescription, and how far it binds a developer through the connection request or contract, is not stated in the archived texts and stays unknown. No law or regulation making G-04 mandatory was identified. Do not present it as a legal duty or retrieve it as one.","For Flie: at most a checklist item an office user could attach to a site's gas connection request; Flie never states that a meter room or an installation complies.","LR5 improvement 2026-12-26: split from lk-f794f3ea-34b3-4df2-b3db-c049970dce22, which joined the separate requirements of the meter-room, meter-layout and internal-installation parts of sheet G-04 in one obligation; this record states the meter layout table fixed by ORES with the developer and the developer's adherence to it only, as an operator connection requirement (kind 'reference'). Quotations re-checked against the archived sheet.","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, building, work or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"authorityType":"TECHNICAL_SPEC","relationships":[{"type":"SPLIT_FROM","target":"lk-f794f3ea-34b3-4df2-b3db-c049970dce22","evidenceIds":["e3"],"note":"Atomic successor: the meter layout table and the developer's adherence to it."}]}
```

## lk-24fdfc70-f5f0-420d-b4a5-a4c3f0a21492

- inputSha256: `5aa5b1ccdb3268710a781d8c4939554b0aa126fa8267c6602143d0699fc55942`
- dependencyDigests: `{}`
- passages: ores-gas-meter-room-g04/p-0074ca14a0f1fada6ebdc238 (cited), ores-gas-meter-room-g04/p-326ac67e985281f9b39e2c44 (context), ores-gas-meter-room-g04/p-bee87e466dc14756a786af95 (cited), ores-gas-meter-room-g04/p-b1289343d104e4149bda02b2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-24fdfc70-f5f0-420d-b4a5-a4c3f0a21492","kind":"reference","title":"ORES technical requirement, sheet G-04 version 07 (November 2021), operator connection condition, not law: storing easily flammable, toxic or corrosive products within 2 m of the gas meters is prohibited","jurisdiction":"BE-WAL","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46"],"evidence":[{"id":"e1","sourceId":"ores-gas-meter-room-g04","passageId":"p-0074ca14a0f1fada6ebdc238","quote":"Ce document est valable pour un immeuble comprenant au moins 10 logements ou commerces dis-"},{"id":"e2","sourceId":"ores-gas-meter-room-g04","passageId":"p-0074ca14a0f1fada6ebdc238","quote":"tincts et dont le comptage de la consommation de gaz se fait via des compteurs distincts."},{"id":"e3","sourceId":"ores-gas-meter-room-g04","passageId":"p-bee87e466dc14756a786af95","quote":"Le stockage de produits facilement inflammables, toxiques ou corrosifs à moins de 2 m des compteurs est interdit."}],"actor":{"text":"ORES, as distribution system operator, sets this as a technical condition for connecting the building's gas meters; the sheet addresses the developer (maître d'ouvrage) who requests the connection.","evidenceIds":["e1","e2"]},"action":{"text":"No easily flammable, toxic or corrosive products are stored less than 2 m from the meters.","evidenceIds":["e3"]},"conditions":[{"text":"Sheet scope (the operator's own wording, not a legal scope): a building with at least 10 distinct dwellings or shops whose gas consumption is metered with separate meters.","evidenceIds":["e1","e2"]}],"quantities":[{"text":"Minimum distance between the meters and stored easily flammable, toxic or corrosive products: 2 m.","evidenceIds":["e3"]}],"limitations":["Source: ORES (Walloon distribution system operator) technical sheet G-04 'Préparation du local technique pour 10 compteurs et plus', version 07 of November 2021, as archived (SHA-256 63b4f71d…4874; TECHNICAL_SPEC). It applies, as far as it applies at all, to connections to the ORES gas distribution network, not to Flanders, Brussels or other Walloon operators. Whether this version is still the one ORES applies on 26 December 2026 was not verified; ORES may impose other or additional measures.","Legal force: this is the network operator's technical requirement for connecting to its network, not a legal obligation. The archived ORES gas connection regulation (ores-gas-connection-regulation-2014, as approved by the CWaPE management committee on 24 April 2014; itself an operator document) says that the technical prescriptions of the distribution system operator also apply to that regulation; whether sheet G-04 is such a prescription, and how far it binds a developer through the connection request or contract, is not stated in the archived texts and stays unknown. No law or regulation making G-04 mandatory was identified. Do not present it as a legal duty or retrieve it as one.","For Flie: at most a checklist item an office user could attach to a site's gas connection request; Flie never states that a meter room or an installation complies.","LR5 improvement 2026-12-26: split from lk-f794f3ea-34b3-4df2-b3db-c049970dce22, which joined the separate requirements of the meter-room, meter-layout and internal-installation parts of sheet G-04 in one obligation; this record states the prohibition on storing easily flammable, toxic or corrosive products within 2 m of the meters only, as an operator connection requirement (kind 'reference'). Quotations re-checked against the archived sheet.","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, building, work or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"authorityType":"TECHNICAL_SPEC","relationships":[{"type":"SPLIT_FROM","target":"lk-f794f3ea-34b3-4df2-b3db-c049970dce22","evidenceIds":["e3"],"note":"Atomic successor: the 2 m storage prohibition."}]}
```

## lk-80a0d42b-69f2-4a28-a7cc-d1268f1e3b85

- inputSha256: `889ccb272deaf7b66fc30ee96dfe891f4364dc17c6745601ec13e620f296d8d4`
- dependencyDigests: `{}`
- passages: ores-gas-meter-room-g04/p-0074ca14a0f1fada6ebdc238 (cited), ores-gas-meter-room-g04/p-326ac67e985281f9b39e2c44 (context), ores-gas-meter-room-g04/p-bee87e466dc14756a786af95 (cited), ores-gas-meter-room-g04/p-b1289343d104e4149bda02b2 (context), walloon-gas-distribution-technical-regulation-2007/p-e8b53e00a61c8c161cf5aae5 (context), walloon-gas-distribution-technical-regulation-2007/p-be827efa44a5df5c853cedc6 (cited), walloon-gas-distribution-technical-regulation-2007/p-cb06f21f46cc69c17760c92f (context), ores-gas-connection-regulation-2014/p-24afe0deb2d10f2ffdd56ce2 (context), ores-gas-connection-regulation-2014/p-5123295a1a0360ac519c424f (cited), ores-gas-connection-regulation-2014/p-a20c0c94d6f8a565594134e3 (cited), ores-gas-connection-regulation-2014/p-1914116695af3a2bb4faed0b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-80a0d42b-69f2-4a28-a7cc-d1268f1e3b85","kind":"reference","title":"ORES technical requirement, sheet G-04 version 07 (November 2021), operator connection condition, not law: the internal gas installation conforms to the standards in force and is validated by an approved inspection body; under the binding R.T. Gaz art. 98, § 3 no such validation is asked for a new installation made by a habilitated installer","jurisdiction":"BE-WAL","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46"],"evidence":[{"id":"e1","sourceId":"ores-gas-meter-room-g04","passageId":"p-0074ca14a0f1fada6ebdc238","quote":"Ce document est valable pour un immeuble comprenant au moins 10 logements ou commerces dis-"},{"id":"e2","sourceId":"ores-gas-meter-room-g04","passageId":"p-0074ca14a0f1fada6ebdc238","quote":"tincts et dont le comptage de la consommation de gaz se fait via des compteurs distincts."},{"id":"e3","sourceId":"ores-gas-meter-room-g04","passageId":"p-bee87e466dc14756a786af95","quote":"VOTRE INSTALLATION INTERIEURE"},{"id":"e4","sourceId":"ores-gas-meter-room-g04","passageId":"p-bee87e466dc14756a786af95","quote":"L’installation intérieure doit être conforme aux normes en vigueur et validée par un organisme de contrôle agréé."},{"id":"e5","sourceId":"walloon-gas-distribution-technical-regulation-2007","passageId":"p-be827efa44a5df5c853cedc6","quote":"S'il s'agit d'une installation ou partie d'installation de l'URD neuve, l'installateur est tenu de fournir au GRD une attestation de la conformité de l'installation de l'URD aux prescriptions des normes en vigueur."},{"id":"e6","sourceId":"walloon-gas-distribution-technical-regulation-2007","passageId":"p-be827efa44a5df5c853cedc6","quote":"Au cas ou l'installation est réalisée par un « installateur habilité », celle-ci est présumée conforme aux prescriptions des normes en vigueur et la validation par un « organisme de contrôle agréé » ne sera pas demandée par le GRD."},{"id":"e7","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-5123295a1a0360ac519c424f","quote":"réalisé sur les lieux. Dans l’hypothèse où elle est réalisée par un \"Installateur habilité\" (CERGA),"},{"id":"e8","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-a20c0c94d6f8a565594134e3","quote":"validation réalisée par un organisme de contrôle agréé n’est pas requise par le GRD."}],"actor":{"text":"ORES, as distribution system operator, sets this as a technical condition for connecting the building's gas meters to the internal installation; the sheet addresses the applicant for the connection ('votre installation intérieure'); the work itself is done by the gas installer of the internal installation.","evidenceIds":["e1","e2","e3"]},"action":{"text":"The internal installation conforms to the standards in force and is validated by an approved inspection body (organisme de contrôle agréé).","evidenceIds":["e4"]},"conditions":[{"text":"Sheet scope (the operator's own wording, not a legal scope): a building with at least 10 distinct dwellings or shops whose gas consumption is metered with separate meters.","evidenceIds":["e1","e2"]}],"exceptions":[{"text":"Where a new installation, or a new part of an installation, is made by a habilitated installer ('installateur habilité'), it is presumed to conform to the standards in force and the distribution system operator does not ask for validation by an approved inspection body (binding R.T. Gaz art. 98, § 3; the ORES connection regulation, section III.c.3, says the same of a CERGA habilitated installer). The sheet itself does not mention this.","evidenceIds":["e5","e6","e7","e8"]}],"limitations":["Source: ORES (Walloon distribution system operator) technical sheet G-04 'Préparation du local technique pour 10 compteurs et plus', version 07 of November 2021, as archived (SHA-256 63b4f71d…4874; TECHNICAL_SPEC). It applies, as far as it applies at all, to connections to the ORES gas distribution network, not to Flanders, Brussels or other Walloon operators. Whether this version is still the one ORES applies on 26 December 2026 was not verified; ORES may impose other or additional measures.","Legal force: this is the network operator's technical requirement for connecting to its network, not a legal obligation. The archived ORES gas connection regulation (ores-gas-connection-regulation-2014, as approved by the CWaPE management committee on 24 April 2014; itself an operator document) says that the technical prescriptions of the distribution system operator also apply to that regulation; whether sheet G-04 is such a prescription, and how far it binds a developer through the connection request or contract, is not stated in the archived texts and stays unknown. No law or regulation making G-04 mandatory was identified. Do not present it as a legal duty or retrieve it as one.","The exception comes from the Walloon R.T. Gaz of 12 July 2007 (binding law), read in the archived Wallex text, which shows a single version in force from 21 August 2007; whether art. 98, § 3 has since been amended or replaced was not verified and stays unknown.","For Flie: at most a checklist item an office user could attach to a site's gas connection request; Flie never states that a meter room or an installation complies.","LR5 improvement 2026-12-26: split from lk-f794f3ea-34b3-4df2-b3db-c049970dce22, which joined the separate requirements of the meter-room, meter-layout and internal-installation parts of sheet G-04 in one obligation; this record states the conformity and validation of the internal installation with the habilitated-installer exception only, as an operator connection requirement (kind 'reference'). Quotations re-checked against the archived sheet.","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, building, work or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"authorityType":"MIXED","relationships":[{"type":"SPLIT_FROM","target":"lk-f794f3ea-34b3-4df2-b3db-c049970dce22","evidenceIds":["e4"],"note":"Atomic successor: conformity and validation of the internal installation, with the habilitated-installer exception."}]}
```

## lk-8dbae19e-882c-420d-8c93-ba6c841e1cdf

- inputSha256: `66874db58dbf2defd156c85ce81562c0759590bd0469eea5ad931601a6b6beac`
- dependencyDigests: `{}`
- passages: ores-gas-meter-room-g04/p-0074ca14a0f1fada6ebdc238 (cited), ores-gas-meter-room-g04/p-326ac67e985281f9b39e2c44 (context), ores-gas-meter-room-g04/p-bee87e466dc14756a786af95 (cited), ores-gas-meter-room-g04/p-b1289343d104e4149bda02b2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8dbae19e-882c-420d-8c93-ba6c841e1cdf","kind":"reference","title":"ORES technical requirement, sheet G-04 version 07 (November 2021), operator connection condition, not law: a space of at least 70 cm is kept free in front of the gas meters to guarantee access, and no object may obstruct that access","jurisdiction":"BE-WAL","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46"],"evidence":[{"id":"e1","sourceId":"ores-gas-meter-room-g04","passageId":"p-0074ca14a0f1fada6ebdc238","quote":"Ce document est valable pour un immeuble comprenant au moins 10 logements ou commerces dis-"},{"id":"e2","sourceId":"ores-gas-meter-room-g04","passageId":"p-0074ca14a0f1fada6ebdc238","quote":"tincts et dont le comptage de la consommation de gaz se fait via des compteurs distincts."},{"id":"e3","sourceId":"ores-gas-meter-room-g04","passageId":"p-bee87e466dc14756a786af95","quote":"Un espace d’au moins 70 cm doit être maintenu libre devant les compteurs pour en garantir l’accès. Aucun objet ne"},{"id":"e4","sourceId":"ores-gas-meter-room-g04","passageId":"p-bee87e466dc14756a786af95","quote":"peut gêner cet accès."}],"actor":{"text":"ORES, as distribution system operator, sets this as a technical condition for connecting the building's gas meters; the sheet addresses the developer (maître d'ouvrage) who requests the connection.","evidenceIds":["e1","e2"]},"action":{"text":"A space of at least 70 cm is kept free in front of the meters to guarantee access to them; no object may obstruct this access.","evidenceIds":["e3","e4"]},"conditions":[{"text":"Sheet scope (the operator's own wording, not a legal scope): a building with at least 10 distinct dwellings or shops whose gas consumption is metered with separate meters.","evidenceIds":["e1","e2"]}],"quantities":[{"text":"Free space in front of the meters: at least 70 cm.","evidenceIds":["e3"]}],"limitations":["Source: ORES (Walloon distribution system operator) technical sheet G-04 'Préparation du local technique pour 10 compteurs et plus', version 07 of November 2021, as archived (SHA-256 63b4f71d…4874; TECHNICAL_SPEC). It applies, as far as it applies at all, to connections to the ORES gas distribution network, not to Flanders, Brussels or other Walloon operators. Whether this version is still the one ORES applies on 26 December 2026 was not verified; ORES may impose other or additional measures.","Legal force: this is the network operator's technical requirement for connecting to its network, not a legal obligation. The archived ORES gas connection regulation (ores-gas-connection-regulation-2014, as approved by the CWaPE management committee on 24 April 2014; itself an operator document) says that the technical prescriptions of the distribution system operator also apply to that regulation; whether sheet G-04 is such a prescription, and how far it binds a developer through the connection request or contract, is not stated in the archived texts and stays unknown. No law or regulation making G-04 mandatory was identified. Do not present it as a legal duty or retrieve it as one.","For Flie: at most a checklist item an office user could attach to a site's gas connection request; Flie never states that a meter room or an installation complies.","LR5 improvement 2026-12-26: split from lk-f794f3ea-34b3-4df2-b3db-c049970dce22, which joined the separate requirements of the meter-room, meter-layout and internal-installation parts of sheet G-04 in one obligation; this record states the free access space in front of the meters only, as an operator connection requirement (kind 'reference'). Quotations re-checked against the archived sheet.","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, building, work or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"authorityType":"TECHNICAL_SPEC","relationships":[{"type":"SPLIT_FROM","target":"lk-f794f3ea-34b3-4df2-b3db-c049970dce22","evidenceIds":["e3"],"note":"Atomic successor: the free access space in front of the meters."}]}
```

## lk-d1f098e2-236a-4b85-8f69-68e364f567cf

- inputSha256: `855157f073c2cc603d1ed5ad668b041eab32072aab4e2e65129094ec19972a4f`
- dependencyDigests: `{}`
- passages: ores-gas-meter-room-g04/p-0074ca14a0f1fada6ebdc238 (cited), ores-gas-meter-room-g04/p-326ac67e985281f9b39e2c44 (context), ores-gas-meter-room-g04/p-bee87e466dc14756a786af95 (cited), ores-gas-meter-room-g04/p-b1289343d104e4149bda02b2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d1f098e2-236a-4b85-8f69-68e364f567cf","kind":"reference","title":"ORES technical requirement, sheet G-04 version 07 (November 2021), operator connection condition, not law: each dwelling or shop is identified on site unambiguously across the different energies","jurisdiction":"BE-WAL","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46"],"evidence":[{"id":"e1","sourceId":"ores-gas-meter-room-g04","passageId":"p-0074ca14a0f1fada6ebdc238","quote":"Ce document est valable pour un immeuble comprenant au moins 10 logements ou commerces dis-"},{"id":"e2","sourceId":"ores-gas-meter-room-g04","passageId":"p-0074ca14a0f1fada6ebdc238","quote":"tincts et dont le comptage de la consommation de gaz se fait via des compteurs distincts."},{"id":"e3","sourceId":"ores-gas-meter-room-g04","passageId":"p-bee87e466dc14756a786af95","quote":"Le repérage sur place de chaque appartement ou commerce doit être effectué de façon univoque entre les différentes"},{"id":"e4","sourceId":"ores-gas-meter-room-g04","passageId":"p-bee87e466dc14756a786af95","quote":"énergies."}],"actor":{"text":"ORES, as distribution system operator, sets this as a technical condition for connecting the building's gas meters; the sheet addresses the developer (maître d'ouvrage) who requests the connection.","evidenceIds":["e1","e2"]},"action":{"text":"The on-site identification (marking) of each apartment or shop is unambiguous between the different energies.","evidenceIds":["e3","e4"]},"conditions":[{"text":"Sheet scope (the operator's own wording, not a legal scope): a building with at least 10 distinct dwellings or shops whose gas consumption is metered with separate meters.","evidenceIds":["e1","e2"]}],"limitations":["Source: ORES (Walloon distribution system operator) technical sheet G-04 'Préparation du local technique pour 10 compteurs et plus', version 07 of November 2021, as archived (SHA-256 63b4f71d…4874; TECHNICAL_SPEC). It applies, as far as it applies at all, to connections to the ORES gas distribution network, not to Flanders, Brussels or other Walloon operators. Whether this version is still the one ORES applies on 26 December 2026 was not verified; ORES may impose other or additional measures.","Legal force: this is the network operator's technical requirement for connecting to its network, not a legal obligation. The archived ORES gas connection regulation (ores-gas-connection-regulation-2014, as approved by the CWaPE management committee on 24 April 2014; itself an operator document) says that the technical prescriptions of the distribution system operator also apply to that regulation; whether sheet G-04 is such a prescription, and how far it binds a developer through the connection request or contract, is not stated in the archived texts and stays unknown. No law or regulation making G-04 mandatory was identified. Do not present it as a legal duty or retrieve it as one.","The sheet does not say how the identification is made or which energies are meant beyond 'les différentes énergies'; that stays unknown.","For Flie: at most a checklist item an office user could attach to a site's gas connection request; Flie never states that a meter room or an installation complies.","LR5 improvement 2026-12-26: split from lk-f794f3ea-34b3-4df2-b3db-c049970dce22, which joined the separate requirements of the meter-room, meter-layout and internal-installation parts of sheet G-04 in one obligation; this record states the unambiguous on-site identification of each dwelling or shop across energies only, as an operator connection requirement (kind 'reference'). Quotations re-checked against the archived sheet.","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, building, work or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"authorityType":"TECHNICAL_SPEC","relationships":[{"type":"SPLIT_FROM","target":"lk-f794f3ea-34b3-4df2-b3db-c049970dce22","evidenceIds":["e3"],"note":"Atomic successor: identification of each dwelling or shop across energies."}]}
```

## lk-dc894aec-2edb-4560-9fa0-481b6cec7e11

- inputSha256: `da44df8d1d9de5a4c53e310e315d4d32766d3033ba4a16bdb437800704c754bd`
- dependencyDigests: `{}`
- passages: ores-gas-meter-room-g04/p-0074ca14a0f1fada6ebdc238 (cited), ores-gas-meter-room-g04/p-326ac67e985281f9b39e2c44 (context), ores-gas-meter-room-g04/p-bee87e466dc14756a786af95 (cited), ores-gas-meter-room-g04/p-b1289343d104e4149bda02b2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-dc894aec-2edb-4560-9fa0-481b6cec7e11","kind":"reference","title":"ORES technical requirement, sheet G-04 version 07 (November 2021), operator connection condition, not law: the internal gas installation ends at most 1 m from the meter; for G4 and G6 meters it ends with a 1-inch male threaded steel gas transition piece, for other meter types the end is set in agreement with ORES when the request is analysed","jurisdiction":"BE-WAL","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46"],"evidence":[{"id":"e1","sourceId":"ores-gas-meter-room-g04","passageId":"p-0074ca14a0f1fada6ebdc238","quote":"Ce document est valable pour un immeuble comprenant au moins 10 logements ou commerces dis-"},{"id":"e2","sourceId":"ores-gas-meter-room-g04","passageId":"p-0074ca14a0f1fada6ebdc238","quote":"tincts et dont le comptage de la consommation de gaz se fait via des compteurs distincts."},{"id":"e3","sourceId":"ores-gas-meter-room-g04","passageId":"p-bee87e466dc14756a786af95","quote":"VOTRE INSTALLATION INTERIEURE"},{"id":"e4","sourceId":"ores-gas-meter-room-g04","passageId":"p-bee87e466dc14756a786af95","quote":"Pour les types de compteurs G4 et G6 (compteurs ayant un débit maximum respectif de 6 ou 10m³/h), l’installation doit se"},{"id":"e5","sourceId":"ores-gas-meter-room-g04","passageId":"p-bee87e466dc14756a786af95","quote":"terminer en prévoyant une pièce de transition en acier fileté mâle gaz 1’’."},{"id":"e6","sourceId":"ores-gas-meter-room-g04","passageId":"p-bee87e466dc14756a786af95","quote":"Pour les autres types de compteur, la fin de l’installation à prévoir sera établie en accord avec ORES lors de l’analyse de la"},{"id":"e7","sourceId":"ores-gas-meter-room-g04","passageId":"p-bee87e466dc14756a786af95","quote":"Dans les deux cas, l’installation doit se terminer à maximum 1 m du compteur."}],"actor":{"text":"ORES, as distribution system operator, sets this as a technical condition for connecting the building's gas meters to the internal installation; the sheet addresses the applicant for the connection ('votre installation intérieure'); the work itself is done by the gas installer of the internal installation.","evidenceIds":["e1","e2","e3"]},"action":{"text":"The internal installation ends at most 1 m from the meter, with the end piece the meter type requires.","evidenceIds":["e7"]},"conditions":[{"text":"Sheet scope (the operator's own wording, not a legal scope): a building with at least 10 distinct dwellings or shops whose gas consumption is metered with separate meters.","evidenceIds":["e1","e2"]},{"text":"G4 and G6 meters (maximum flow rate 6 and 10 m³/h respectively): the installation ends with a 1-inch male threaded steel gas transition piece.","evidenceIds":["e4","e5"]},{"text":"Other meter types: the end of the installation is set in agreement with ORES when the connection request is analysed.","evidenceIds":["e6"]}],"quantities":[{"text":"End of the internal installation: at most 1 m from the meter; G4/G6 transition piece: 1 inch, male threaded steel.","evidenceIds":["e5","e7"]}],"limitations":["Source: ORES (Walloon distribution system operator) technical sheet G-04 'Préparation du local technique pour 10 compteurs et plus', version 07 of November 2021, as archived (SHA-256 63b4f71d…4874; TECHNICAL_SPEC). It applies, as far as it applies at all, to connections to the ORES gas distribution network, not to Flanders, Brussels or other Walloon operators. Whether this version is still the one ORES applies on 26 December 2026 was not verified; ORES may impose other or additional measures.","Legal force: this is the network operator's technical requirement for connecting to its network, not a legal obligation. The archived ORES gas connection regulation (ores-gas-connection-regulation-2014, as approved by the CWaPE management committee on 24 April 2014; itself an operator document) says that the technical prescriptions of the distribution system operator also apply to that regulation; whether sheet G-04 is such a prescription, and how far it binds a developer through the connection request or contract, is not stated in the archived texts and stays unknown. No law or regulation making G-04 mandatory was identified. Do not present it as a legal duty or retrieve it as one.","For Flie: at most a checklist item an office user could attach to a site's gas connection request; Flie never states that a meter room or an installation complies.","LR5 improvement 2026-12-26: split from lk-f794f3ea-34b3-4df2-b3db-c049970dce22, which joined the separate requirements of the meter-room, meter-layout and internal-installation parts of sheet G-04 in one obligation; this record states where and how the internal installation ends at the meter only, as an operator connection requirement (kind 'reference'). Quotations re-checked against the archived sheet.","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, building, work or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"authorityType":"TECHNICAL_SPEC","relationships":[{"type":"SPLIT_FROM","target":"lk-f794f3ea-34b3-4df2-b3db-c049970dce22","evidenceIds":["e7"],"note":"Atomic successor: the end of the internal installation at the meter."}]}
```

## lk-ddb579d9-c248-4d57-9399-e4db9e6445ef

- inputSha256: `2f6693c99c9504d4311bfc112e9c06db4bd7eb19900b06b540b4ade7e4c6a02e`
- dependencyDigests: `{}`
- passages: ores-gas-meter-room-g04/p-0074ca14a0f1fada6ebdc238 (cited), ores-gas-meter-room-g04/p-326ac67e985281f9b39e2c44 (context), ores-gas-meter-room-g04/p-bee87e466dc14756a786af95 (cited), ores-gas-meter-room-g04/p-b1289343d104e4149bda02b2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ddb579d9-c248-4d57-9399-e4db9e6445ef","kind":"reference","title":"ORES technical requirement, sheet G-04 version 07 (November 2021), operator connection condition, not law: a wall at least 12 cm thick is needed to anchor the gas meters","jurisdiction":"BE-WAL","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46"],"evidence":[{"id":"e1","sourceId":"ores-gas-meter-room-g04","passageId":"p-0074ca14a0f1fada6ebdc238","quote":"Ce document est valable pour un immeuble comprenant au moins 10 logements ou commerces dis-"},{"id":"e2","sourceId":"ores-gas-meter-room-g04","passageId":"p-0074ca14a0f1fada6ebdc238","quote":"tincts et dont le comptage de la consommation de gaz se fait via des compteurs distincts."},{"id":"e3","sourceId":"ores-gas-meter-room-g04","passageId":"p-bee87e466dc14756a786af95","quote":"Pour l’ancrage des compteurs, un mur d’une épaisseur minimale de 12 cm est nécessaire."}],"actor":{"text":"ORES, as distribution system operator, sets this as a technical condition for connecting the building's gas meters; the sheet addresses the developer (maître d'ouvrage) who requests the connection.","evidenceIds":["e1","e2"]},"action":{"text":"The meters are anchored to a wall with a minimum thickness of 12 cm.","evidenceIds":["e3"]},"conditions":[{"text":"Sheet scope (the operator's own wording, not a legal scope): a building with at least 10 distinct dwellings or shops whose gas consumption is metered with separate meters.","evidenceIds":["e1","e2"]}],"quantities":[{"text":"Minimum thickness of the anchoring wall: 12 cm.","evidenceIds":["e3"]}],"limitations":["Source: ORES (Walloon distribution system operator) technical sheet G-04 'Préparation du local technique pour 10 compteurs et plus', version 07 of November 2021, as archived (SHA-256 63b4f71d…4874; TECHNICAL_SPEC). It applies, as far as it applies at all, to connections to the ORES gas distribution network, not to Flanders, Brussels or other Walloon operators. Whether this version is still the one ORES applies on 26 December 2026 was not verified; ORES may impose other or additional measures.","Legal force: this is the network operator's technical requirement for connecting to its network, not a legal obligation. The archived ORES gas connection regulation (ores-gas-connection-regulation-2014, as approved by the CWaPE management committee on 24 April 2014; itself an operator document) says that the technical prescriptions of the distribution system operator also apply to that regulation; whether sheet G-04 is such a prescription, and how far it binds a developer through the connection request or contract, is not stated in the archived texts and stays unknown. No law or regulation making G-04 mandatory was identified. Do not present it as a legal duty or retrieve it as one.","For Flie: at most a checklist item an office user could attach to a site's gas connection request; Flie never states that a meter room or an installation complies.","LR5 improvement 2026-12-26: split from lk-f794f3ea-34b3-4df2-b3db-c049970dce22, which joined the separate requirements of the meter-room, meter-layout and internal-installation parts of sheet G-04 in one obligation; this record states the minimum thickness of the anchoring wall only, as an operator connection requirement (kind 'reference'). Quotations re-checked against the archived sheet.","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, building, work or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"authorityType":"TECHNICAL_SPEC","relationships":[{"type":"SPLIT_FROM","target":"lk-f794f3ea-34b3-4df2-b3db-c049970dce22","evidenceIds":["e3"],"note":"Atomic successor: the anchoring wall."}]}
```

## lk-e69b5b07-7c94-4d96-b9e5-4fd963ef5006

- inputSha256: `218c5f49115d33ec455a346650d1573559e1db0401b9a5bf9023abf18f0f76d9`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-24414755f55fe4fb69110694 (context), eu-clp-regulation-1272-2008/p-78eabc3c9c249102542f8d2e (cited), eu-clp-regulation-1272-2008/p-278f2f9bc1ffc1fc8aeb3b1c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e69b5b07-7c94-4d96-b9e5-4fd963ef5006","kind":"obligation","title":"CLP Annex I 3.11 mixture table note: SDS on request","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-78eabc3c9c249102542f8d2e","quote":"Als een hormoonontregelaar met gevolgen voor de menselijke gezondheid van categorie 2 in een concentratie ≥ 0,1 % in het mengsel aanwezig is, dan moet op aanvraag een veiligheidsinformatieblad voor het mengsel beschikbaar zijn."},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-78eabc3c9c249102542f8d2e","quote":"Uiterlijk vanaf 1 mei 2026 worden mengsels op grond van de criteria van de punten 3.11.3.1, 3.11.3.2 en 3.11.3.3 ingedeeld."},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-78eabc3c9c249102542f8d2e","quote":"Mengsels die vóór 1 mei 2026 in de handel zijn gebracht, hoeven echter tot 1 mei 2028 niet op grond van de criteria van de punten 3.11.3.1, 3.11.3.2 en 3.11.3.3 te worden ingedeeld."}],"actor":{"text":"Supplier of a qualifying mixture.","evidenceIds":["e1"]},"action":{"text":"Make SDS available on request when the mixture contains a category 2 human-health endocrine disruptor at the stated concentration.","evidenceIds":["e1"]},"timing":[{"text":"Point 3.11.3.4: mixtures are classified under the criteria of points 3.11.3.1 to 3.11.3.3 from 1 May 2026 at the latest; mixtures placed on the market before 1 May 2026 need not be classified under those criteria until 1 May 2028. Note 1 belongs to table 3.11.2 of point 3.11.3.1; whether this transition also covers note 1 is not said expressly.","evidenceIds":["e2","e3"]}],"limitations":["Verify applicable transition dates and current REACH obligations; no independent classification.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule.","LR5 improvement 2026-12-26: added the point 3.11.3.4 timing of the mixture criteria (e2, e3). REACH Article 31(3) (not quoted here) lists the cases in which a supplier provides a safety data sheet on request for a mixture not classified as hazardous; in the archived REACH consolidation of 22.06.2026 that list does not name category 2 endocrine disruptors for human health, so whether REACH Article 31(3) itself carries the duty in note 1 is not established here."]}
```

## lk-e69b5b14-7c94-4d96-b9e5-4fd963ef5013

- inputSha256: `2918bdebcb20c04ad890174ee7e97e265ef75f3cd838ceaaebf425aee47448f1`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-7dad0d12521d48082e2d49d8 (context), eu-clp-regulation-1272-2008/p-1ab5be143e9220eee8f5cdea (cited), eu-clp-regulation-1272-2008/p-7b78ec5238529ccc199054db (cited), eu-clp-regulation-1272-2008/p-bb86ebb53a2fbf949d5983c7 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e69b5b14-7c94-4d96-b9e5-4fd963ef5013","kind":"obligation","title":"CLP Annex I 4.4.4.1: PMT and vPvM label elements","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-1ab5be143e9220eee8f5cdea","quote":"Voor stoffen en mengsels die aan de criteria voor indeling in deze gevarenklasse (PMT- en zPzM-eigenschappen) voldoen, worden de in tabel 4.4.1 vermelde etiketteringselementen gebruikt."},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-7b78ec5238529ccc199054db","quote":"Uiterlijk vanaf 1 mei 2025 worden stoffen overeenkomstig punt 4.4.4.1 geëtiketteerd."},{"id":"e3","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-7b78ec5238529ccc199054db","quote":"Stoffen die vóór 1 mei 2025 in de handel zijn gebracht, hoeven echter tot 1 november 2026 niet te worden geëtiketteerd overeenkomstig punt 4.4.4.1."}],"actor":{"text":"Supplier responsible for hazard communication.","evidenceIds":["e1"]},"action":{"text":"Use applicable table 4.4.1 label elements.","evidenceIds":["e1"]},"timing":[{"text":"Substances: labelled this way from 1 May 2025 at the latest; substances placed on the market before 1 May 2025 need not be labelled this way until 1 November 2026.","evidenceIds":["e2","e3"]}],"limitations":["Verify transition dates and supplier classification.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule.","LR5 improvement 2026-12-26: narrowed to point 4.4.4.1 and the substance dates of point 4.4.4.2 (e2, e3); the mixture labelling dates of point 4.4.4.3 are held in lk-d2394544-0c57-4c55-8e6e-d0502f71b7e9."]}
```

## lk-f794f3ea-34b3-4df2-b3db-c049970dce22

- inputSha256: `198788cf8ee08ba9dec919d13aafec5b2ddd0d36ea97c0c29f4522770c8699f4`
- dependencyDigests: `{}`
- passages: ores-gas-meter-room-g04/p-326ac67e985281f9b39e2c44 (context), ores-gas-meter-room-g04/p-bee87e466dc14756a786af95 (cited), ores-gas-meter-room-g04/p-b1289343d104e4149bda02b2 (context), walloon-gas-distribution-technical-regulation-2007/p-e8b53e00a61c8c161cf5aae5 (context), walloon-gas-distribution-technical-regulation-2007/p-be827efa44a5df5c853cedc6 (cited), walloon-gas-distribution-technical-regulation-2007/p-cb06f21f46cc69c17760c92f (context), ores-gas-connection-regulation-2014/p-5123295a1a0360ac519c424f (context), ores-gas-connection-regulation-2014/p-a20c0c94d6f8a565594134e3 (cited), ores-gas-connection-regulation-2014/p-1914116695af3a2bb4faed0b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f794f3ea-34b3-4df2-b3db-c049970dce22","kind":"obligation","title":"ORES sheet G-04 (version 07, November 2021, not law): in a meter room for 10 or more gas meters the meters are protected against weather, damage and corrosion and sit above any water installations, pipes and meters; storing easily flammable, toxic or corrosive products within 2 m of the meters is prohibited; meters may not share the space with a boiler, power transformer, compressor, fridge or freezer; at least 70 cm free space is kept in front of the meters, the anchoring wall is at least 12 cm thick, each dwelling or shop is identified unambiguously across energies, the developer strictly follows the meter layout table agreed with ORES, and the internal installation ends within 1 m of the meter (G4/G6 with a 1-inch male threaded steel transition piece) and is validated by an approved inspection body","jurisdiction":"BE-WAL","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46"],"evidence":[{"id":"e1","sourceId":"ores-gas-meter-room-g04","passageId":"p-bee87e466dc14756a786af95","quote":"Les compteurs doivent être protégés contre les intempéries, les dégâts et la corrosion."},{"id":"e2","sourceId":"ores-gas-meter-room-g04","passageId":"p-bee87e466dc14756a786af95","quote":"Les compteurs doivent se situer au-dessus des éventuel(le)s installations, conduites et compteurs d’eau."},{"id":"e3","sourceId":"ores-gas-meter-room-g04","passageId":"p-bee87e466dc14756a786af95","quote":"Le stockage de produits facilement inflammables, toxiques ou corrosifs à moins de 2 m des compteurs est interdit."},{"id":"e4","sourceId":"ores-gas-meter-room-g04","passageId":"p-bee87e466dc14756a786af95","quote":"Les compteurs ne peuvent être installés dans le même espace qu’une chaudière, qu’un transformateur de puissance"},{"id":"e5","sourceId":"ores-gas-meter-room-g04","passageId":"p-bee87e466dc14756a786af95","quote":"électrique, qu’un compresseur, qu’un frigo ou congélateur etc."},{"id":"e6","sourceId":"ores-gas-meter-room-g04","passageId":"p-bee87e466dc14756a786af95","quote":"Un espace d’au moins 70 cm doit être maintenu libre devant les compteurs pour en garantir l’accès. Aucun objet ne"},{"id":"e7","sourceId":"ores-gas-meter-room-g04","passageId":"p-bee87e466dc14756a786af95","quote":"Pour l’ancrage des compteurs, un mur d’une épaisseur minimale de 12 cm est nécessaire."},{"id":"e8","sourceId":"ores-gas-meter-room-g04","passageId":"p-bee87e466dc14756a786af95","quote":"Le repérage sur place de chaque appartement ou commerce doit être effectué de façon univoque entre les différentes"},{"id":"e9","sourceId":"ores-gas-meter-room-g04","passageId":"p-bee87e466dc14756a786af95","quote":"maître d’ouvrage. Pendant toute la suite du processus de raccordement, il est demandé au maître d’ouvrage de"},{"id":"e10","sourceId":"ores-gas-meter-room-g04","passageId":"p-bee87e466dc14756a786af95","quote":"respecter scrupuleusement le tableau fixé."},{"id":"e11","sourceId":"ores-gas-meter-room-g04","passageId":"p-bee87e466dc14756a786af95","quote":"terminer en prévoyant une pièce de transition en acier fileté mâle gaz 1’’."},{"id":"e12","sourceId":"ores-gas-meter-room-g04","passageId":"p-bee87e466dc14756a786af95","quote":"Dans les deux cas, l’installation doit se terminer à maximum 1 m du compteur."},{"id":"e13","sourceId":"ores-gas-meter-room-g04","passageId":"p-bee87e466dc14756a786af95","quote":"L’installation intérieure doit être conforme aux normes en vigueur et validée par un organisme de contrôle agréé."},{"id":"e14","sourceId":"walloon-gas-distribution-technical-regulation-2007","passageId":"p-be827efa44a5df5c853cedc6","quote":"Au cas ou l'installation est réalisée par un « installateur habilité », celle-ci est présumée conforme aux prescriptions des normes en vigueur et la validation par un « organisme de contrôle agréé » ne sera pas demandée par le GRD."},{"id":"e15","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-a20c0c94d6f8a565594134e3","quote":"validation réalisée par un organisme de contrôle agréé n’est pas requise par le GRD."}],"actor":{"text":"The developer of a building with 10 or more gas meters and the installer of the internal gas installation.","evidenceIds":["e9","e13"]},"action":{"text":"Arranges the meter room and the internal installation as listed and follows the meter layout table fixed with ORES throughout the connection process.","evidenceIds":["e1","e2","e6","e8","e9","e10","e12","e13"]},"conditions":[{"text":"G4 and G6 meters: installation ends with a 1-inch male threaded steel gas transition piece.","evidenceIds":["e11"]},{"text":"Prohibited: storing easily flammable, toxic or corrosive products within 2 m of the meters; placing the meters in the same space as appliances such as a boiler, power transformer, compressor, fridge or freezer (the list ends with \"etc.\").","evidenceIds":["e3","e4","e5"]}],"exceptions":[{"text":"No validation by an inspection body is required where a habilitated (CERGA) installer did the work (binding R.T. Gaz art. 98, § 3; ORES connection regulation, section III.c.3). The sheet itself does not mention this.","evidenceIds":["e14","e15"]}],"quantities":[{"text":"≥ 70 cm free space in front; anchoring wall ≥ 12 cm; hazards ≥ 2 m away; installation end ≤ 1 m from the meter.","evidenceIds":["e3","e6","e7","e12"]}],"limitations":["Source: ORES (Walloon distribution system operator) technical sheet G-04 'Préparation du local technique pour 10 compteurs et plus', version 07 of November 2021, as archived (SHA-256 63b4f71d…4874); a network operator's connection requirement, not law (TECHNICAL_SPEC). It applies, as far as it applies at all, to connections to the ORES gas distribution network, not to Flanders, Brussels or other Walloon operators. Whether this version is still the one ORES applies on 9 December 2026 was not verified; ORES may impose other or additional measures.","LR5 improvement 2026-12-26: the exception for habilitated installers added from the binding R.T. Gaz.","LR5 improvement 2026-12-26: the prohibitions moved to the conditions.","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, building, work or person is covered, nor that anyone complies or that a premium will be granted. Empty arrays do not establish the absence of conditions or exceptions."],"lifecycle":{"state":"SPLIT","reason":"Split by requirement: the meter-room bullets, the meter layout table and the internal-installation paragraph of ORES sheet G-04 (an operator's technical sheet, not law) set separate requirements, and the R.T. Gaz habilitated-installer exception concerns only the validation of the internal installation. Original meaning and history are kept.","successorIds":["lk-0f84b621-94a9-427d-b472-3f1f94746028","lk-24fdfc70-f5f0-420d-b4a5-a4c3f0a21492","lk-12fbfc6b-8bcc-4526-90cc-9e24b42dffe0","lk-8dbae19e-882c-420d-8c93-ba6c841e1cdf","lk-ddb579d9-c248-4d57-9399-e4db9e6445ef","lk-d1f098e2-236a-4b85-8f69-68e364f567cf","lk-1ae83f8e-255f-459c-a603-9016966faed2","lk-dc894aec-2edb-4560-9fa0-481b6cec7e11","lk-80a0d42b-69f2-4a28-a7cc-d1268f1e3b85"]}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### ores-gas-meter-room-g04 p-0074ca14a0f1fada6ebdc238 (cited by lk-0f84b621-94a9-427d-b472-3f1f94746028, lk-12fbfc6b-8bcc-4526-90cc-9e24b42dffe0, lk-1ae83f8e-255f-459c-a603-9016966faed2, lk-24fdfc70-f5f0-420d-b4a5-a4c3f0a21492, lk-80a0d42b-69f2-4a28-a7cc-d1268f1e3b85, lk-8dbae19e-882c-420d-8c93-ba6c841e1cdf, lk-d1f098e2-236a-4b85-8f69-68e364f567cf, lk-dc894aec-2edb-4560-9fa0-481b6cec7e11, lk-ddb579d9-c248-4d57-9399-e4db9e6445ef)

```text
G-04 Préparation du local technique pour
10 compteurs et plus
Ce document est valable pour un immeuble comprenant au moins 10 logements ou commerces dis-
tincts et dont le comptage de la consommation de gaz se fait via des compteurs distincts.
EMPLACEMENT DU LOCAL À L’INTÉRIEUR DU BÂTIMENT
Le choix de l’emplacement des compteurs est défini par ORES en concertation avec vous.
Limite de propriété
TRACÉ DU BRANCHEMENT
Max 25 m
Si la distance entre l’endroit de pénétration de la conduite dans le bâtiment et la limite du domaine privé est supé-
rieure à 25 mètres, les compteurs devront être placés dans un abri en limite de propriété.
• Les compteurs seront regroupés dans un local au plus près de la voirie, au rez-de-chaussée ou au 1er sous-sol.
Ce local est mis à disposition par le maître d’ouvrage et les plans de situation et de détail sont soumis à l’approbation
d’ORES. Il est implanté de manière à ce que le branchement soit le plus court possible.
• Le local où sont installés les compteurs ne peut être en contact direct avec les cages d’ascenseur, d’escaliers ou
vide-ordures.
• Les dimensions du local doivent être suffisantes pour abriter l’ensemble de comptages. La hauteur du local est au mini-
mum de 2,2 m. Lorsque l’immeuble est de nature essentiellement professionnelle, il y a lieu de prévoir la place suffisante
pour permettre l’extension éventuelle de l’ensemble de comptages.
• Le local doit toujours être accessible aux techniciens d’ORES et aux occupants. L’accès s’effectue par l’extérieur du bâti-
```

### ores-gas-meter-room-g04 p-326ac67e985281f9b39e2c44 (context by lk-0f84b621-94a9-427d-b472-3f1f94746028, lk-12fbfc6b-8bcc-4526-90cc-9e24b42dffe0, lk-1ae83f8e-255f-459c-a603-9016966faed2, lk-24fdfc70-f5f0-420d-b4a5-a4c3f0a21492, lk-80a0d42b-69f2-4a28-a7cc-d1268f1e3b85, lk-8dbae19e-882c-420d-8c93-ba6c841e1cdf, lk-d1f098e2-236a-4b85-8f69-68e364f567cf, lk-dc894aec-2edb-4560-9fa0-481b6cec7e11, lk-ddb579d9-c248-4d57-9399-e4db9e6445ef, lk-f794f3ea-34b3-4df2-b3db-c049970dce22)

```text
ment ou par un espace à usage commun. La porte d’accès doit s’ouvrir en direction de la sortie et doit pouvoir s’ouvrir
sans clé depuis l’intérieur mais il doit être inaccessible à tout tiers, pour éviter le vandalisme par exemple.
• Ce local réservé aux compteurs gaz et éventuellement aux compteurs d’eau doit offrir une protection contre le feu.
• Seul le matériel électrique basse tension nécessaire à l’éclairage est admis dans le local. Il doit être ATEX et avoir un
indice de protection IP54 au minimum. Le local doit être bien éclairé.
• Les parois de l’espace doivent présenter une résistance au feu d’au moins deux heures et la porte d’entrée une résistance
au feu d’une heure, sauf s’il s’agit d’une porte extérieure. Dans les bâtiments existants, si ces dispositions ne peuvent être
réalisées, une armoire en matériau présentant une résistance au feu d’une demi-heure peut être prévue.
• L’espace possède au moins une aération en partie haute, permanente, non obturable avec une surface minimale de 500 cm².
L’aération haute est en contact direct avec l’extérieur, elle est située dans la partie la plus élevée de l’espace. Elle peut
être remplacée par un canal d’aération vertical ayant la même résistance au feu que l’espace et qui débouche au-dessus
du toit du bâtiment. Ce canal doit être protégé contre les précipitations et la pénétration d’objets étrangers.
• En cas de bâtiments passifs ou à basse énergie, le local doit être à l’extérieur du volume protégé (volume isolé thermi-
quement et étanche à l’air).
Le bâtiment doit être accessible pour la pose du compteur et doit ensuite pouvoir être fermé.
G-04
Préparation du local technique pour 10 compteurs et plus 11/2021 Version 07 1/ 3
CARACTÉRISTIQUES INTÉRIEURES DU LOCAL
500 CM²
OPTIONNEL
```

### ores-gas-meter-room-g04 p-bee87e466dc14756a786af95 (cited by lk-0f84b621-94a9-427d-b472-3f1f94746028, lk-12fbfc6b-8bcc-4526-90cc-9e24b42dffe0, lk-1ae83f8e-255f-459c-a603-9016966faed2, lk-24fdfc70-f5f0-420d-b4a5-a4c3f0a21492, lk-80a0d42b-69f2-4a28-a7cc-d1268f1e3b85, lk-8dbae19e-882c-420d-8c93-ba6c841e1cdf, lk-d1f098e2-236a-4b85-8f69-68e364f567cf, lk-dc894aec-2edb-4560-9fa0-481b6cec7e11, lk-ddb579d9-c248-4d57-9399-e4db9e6445ef, lk-f794f3ea-34b3-4df2-b3db-c049970dce22)

```text
• Les compteurs doivent être protégés contre les intempéries, les dégâts et la corrosion.
• Les compteurs doivent se situer au-dessus des éventuel(le)s installations, conduites et compteurs d’eau.
• Le stockage de produits facilement inflammables, toxiques ou corrosifs à moins de 2 m des compteurs est interdit.
• Les compteurs ne peuvent être installés dans le même espace qu’une chaudière, qu’un transformateur de puissance
électrique, qu’un compresseur, qu’un frigo ou congélateur etc.
• Un espace d’au moins 70 cm doit être maintenu libre devant les compteurs pour en garantir l’accès. Aucun objet ne
peut gêner cet accès.
• Pour l’ancrage des compteurs, un mur d’une épaisseur minimale de 12 cm est nécessaire.
• Le repérage sur place de chaque appartement ou commerce doit être effectué de façon univoque entre les différentes
énergies.
Le tableau d’implantation des compteurs dans l’ensemble de comptages est défini par ORES en accord avec le
maître d’ouvrage. Pendant toute la suite du processus de raccordement, il est demandé au maître d’ouvrage de
respecter scrupuleusement le tableau fixé.
VOTRE INSTALLATION INTERIEURE
Pour les types de compteurs G4 et G6 (compteurs ayant un débit maximum respectif de 6 ou 10m³/h), l’installation doit se
terminer en prévoyant une pièce de transition en acier fileté mâle gaz 1’’.
Pour les autres types de compteur, la fin de l’installation à prévoir sera établie en accord avec ORES lors de l’analyse de la
demande.
Dans les deux cas, l’installation doit se terminer à maximum 1 m du compteur.
L’installation intérieure doit être conforme aux normes en vigueur et validée par un organisme de contrôle agréé.
```

### ores-gas-meter-room-g04 p-b1289343d104e4149bda02b2 (context by lk-0f84b621-94a9-427d-b472-3f1f94746028, lk-12fbfc6b-8bcc-4526-90cc-9e24b42dffe0, lk-1ae83f8e-255f-459c-a603-9016966faed2, lk-24fdfc70-f5f0-420d-b4a5-a4c3f0a21492, lk-80a0d42b-69f2-4a28-a7cc-d1268f1e3b85, lk-8dbae19e-882c-420d-8c93-ba6c841e1cdf, lk-d1f098e2-236a-4b85-8f69-68e364f567cf, lk-dc894aec-2edb-4560-9fa0-481b6cec7e11, lk-ddb579d9-c248-4d57-9399-e4db9e6445ef, lk-f794f3ea-34b3-4df2-b3db-c049970dce22)

```text
INTERVENTION D’ORES
Les compteurs ainsi que la conduite de raccordement sont placés par ORES. Le raccordement des compteurs gaz aux instal-
lations intérieures sera effectué par nos techniciens si les conditions reprises dans le paragraphe ci-dessus, « VOTRE INSTAL-
LATION INTERIEURE », sont respectées.
La responsabilité d’ORES s’arrête à la sortie des compteurs.
G-04
Préparation du local technique pour 10 compteurs et plus 11/2021 Version 07 2/ 3
Il est préférable que votre installation intérieure soit terminée et agréée le jour de la pose du compteur pour que
vous puissiez profiter de la mise en service du compteur le même jour. Pour cela, il faudra avoir conclu un contrat
de fourniture d’énergie chez le fournisseur de votre choix et pouvoir présenter l’attestation de conformité de votre
installation intérieure que vous aurez obtenue auprès d’un organisme agréé. Si vous n’avez pas terminé votre ins-
tallation pour le jour des travaux, vous devrez reprendre rendez-vous auprès de votre conseiller clientèle.
Si le jour du rendez-vous ces travaux préparatoires ne sont pas accomplis ou que vous êtes absent, vous serez
redevable des frais de déplacement occasionnés et responsable du nouveau délai d’exécution engendré par le
report du rendez-vous.
En cas de doute ou de contradiction dans les propos, les prescriptions techniques détaillées dans les documents sous format PDF prévalent
toujours sur les commentaires ou mentions figurant dans les vidéos mises à votre disposition.
G-04
Préparation du local technique pour 10 compteurs et plus 11/2021 Version 07 3/ 3
```

### walloon-gas-distribution-technical-regulation-2007 p-e8b53e00a61c8c161cf5aae5 (context by lk-80a0d42b-69f2-4a28-a7cc-d1268f1e3b85, lk-f794f3ea-34b3-4df2-b3db-c049970dce22)

```text
§2. A l'ouverture du compteur de gaz, le GRD s'assure, selon la procédure en vigueur, que l'installation de l'URD est étanche à la pression de distribution.
```

### walloon-gas-distribution-technical-regulation-2007 p-be827efa44a5df5c853cedc6 (cited by lk-80a0d42b-69f2-4a28-a7cc-d1268f1e3b85, lk-f794f3ea-34b3-4df2-b3db-c049970dce22)

```text
§3. S'il s'agit d'une installation ou partie d'installation de l'URD neuve, l'installateur est tenu de fournir au GRD une attestation de la conformité de l'installation de l'URD aux prescriptions des normes en vigueur. Cette attestation est constituée d'une déclaration en ce sens de l'installateur, c'est-à-dire celui qui a réalisé l'installation, accompagnée d'un schéma de principe de celle-ci; cette attestation doit être validée, après contrôle sur les lieux, par un rapport d'un « organisme de contrôle agréé ». Au cas ou l'installation est réalisée par un « installateur habilité », celle-ci est présumée conforme aux prescriptions des normes en vigueur et la validation par un « organisme de contrôle agréé » ne sera pas demandée par le GRD.
Chapitre III
Modification de statut ou de configuration des ouvrages de raccordement existants
Section 3.1
Période transitoire et régularisation
```

### walloon-gas-distribution-technical-regulation-2007 p-cb06f21f46cc69c17760c92f (context by lk-80a0d42b-69f2-4a28-a7cc-d1268f1e3b85, lk-f794f3ea-34b3-4df2-b3db-c049970dce22)

```text
Art. 99.
```

### ores-gas-connection-regulation-2014 p-24afe0deb2d10f2ffdd56ce2 (context by lk-80a0d42b-69f2-4a28-a7cc-d1268f1e3b85)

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

### ores-gas-connection-regulation-2014 p-5123295a1a0360ac519c424f (cited by lk-80a0d42b-69f2-4a28-a7cc-d1268f1e3b85, lk-f794f3ea-34b3-4df2-b3db-c049970dce22)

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

### ores-gas-connection-regulation-2014 p-a20c0c94d6f8a565594134e3 (cited by lk-80a0d42b-69f2-4a28-a7cc-d1268f1e3b85, lk-f794f3ea-34b3-4df2-b3db-c049970dce22)

```text
validation réalisée par un organisme de contrôle agréé n’est pas requise par le GRD.
III.c.4. Le fonctionnement des installations de l’URD et du raccordement
Des installations gaz alimentées par des raccordements distincts ne peuvent être connectées entre
elles. Il n’y a donc qu’un seul raccordement par installation.
Le client final est responsable de son installation intérieure. L’agent du GRD n’a ni le pouvoir, ni le
devoir de contrôler la conformité de l’installation intérieure. Néanmoins, l’agent a – comme toute
personne prudente qui n’a pas les connaissances techniques requises – l’obligation de communiquer au
client les infractions évidentes aux mesures de sécurité essentielles qu’il a constatées et de prendre les
mesures adaptées, à savoir la fermeture, le verrouillage et le scellement du robinet compteur gaz.
Le fonctionnement des installations de l’URD et du raccordement ne peut perturber l’exploitation du
réseau auquel ils sont connectés, tant au niveau des caractéristiques techniques qu’au niveau des
aspects de sécurité liés à l’exploitation.
Sans préjudice des dispositions du R.T. GAZ, si les installations ou le fonctionnement d'un appareil
d'utilisation perturbent l’exploitation du réseau, l’URD ou le propriétaire de l'immeuble est tenu d'y
apporter les modifications exigées par le GRD dans les délais fixés par ce dernier. Ces modifications
seront effectuées par l’URD ou le propriétaire de l'immeuble, et à leurs frais selon leurs
responsabilités respectives, s'il s'avère que les installations de l’URD ou du propriétaire sont à
l'origine de la perturbation ou s’il s’avère que les travaux requis sont dus à des manquements de
l’URD. En cas de non-exécution des travaux requis endéans les délais impartis (au maximum six
mois, ce délai étant interrompu à partir de la demande d’un permis nécessaire à la réalisation des
```

### ores-gas-connection-regulation-2014 p-1914116695af3a2bb4faed0b (context by lk-80a0d42b-69f2-4a28-a7cc-d1268f1e3b85, lk-f794f3ea-34b3-4df2-b3db-c049970dce22)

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

### eu-clp-regulation-1272-2008 p-24414755f55fe4fb69110694 (context by lk-e69b5b07-7c94-4d96-b9e5-4fd963ef5006)

```text
3.11.2.3.1. De indeling als hormoonontregelaar met gevolgen voor de menselijke gezondheid vindt plaats op basis van een bepaling van de totale bewijskracht met behulp van de mening van deskundigen (zie punt 1.1.1). Dit betekent dat alle beschikbare informatie die relevant is voor de vaststelling van hormoonontregeling met gevolgen voor de menselijke gezondheid, naast elkaar wordt gelegd, bijvoorbeeld:
a) in-vivostudies of andere studies (bv. in vitro, in silico) die schadelijke effecten, endocriene activiteit of een biologisch plausibel verband bij mens of dier voorspellen;
b) gegevens over analoge stoffen waarop structuur-activiteitsrelaties (SAR) worden toegepast;
c) een mogelijk daarnaast op te nemen beoordeling van stoffen die chemisch verwant zijn aan de onderzochte stof (groepering, „read-across”), met name wanneer de hoeveelheid informatie over de stof beperkt is;
d) alle aanvullende relevante en aanvaardbare wetenschappelijke gegevens.
3.11.2.3.2. Bij de toepassing van de bepaling van de bewijskracht en de mening van deskundigen worden bij de in punt 3.11.2.3.1 bedoelde beoordeling van de wetenschappelijke gegevens met name alle volgende factoren in aanmerking genomen:
a) zowel positieve als negatieve resultaten;
b) de relevantie van de onderzoeksopzetten voor de beoordeling van de schadelijke effecten en van de endocriene activiteit;
c) de kwaliteit en de consistentie van de gegevens, rekening houdend met het patroon en de samenhang van de resultaten binnen en tussen onderzoeken met een soortgelijke opzet, alsook met betrekking tot verschillende soorten;
d) het onderzoek naar de blootstellingsroute, de toxicokinetiek en het metabolisme;
e) het concept van de limietdosis (limietconcentratie) en de internationale richtsnoeren inzake aanbevolen maximale doses (concentraties) en betreffende de beoordeling van verstorende effecten van excessieve toxiciteit.
3.11.2.3.3. Aan de hand van een bepaling van de bewijskracht wordt het verband tussen de endocriene activiteit en de schadelijke effecten vastgesteld op basis van de biologische plausibiliteit, die wordt bepaald in het licht van de beschikbare wetenschappelijke kennis. Het biologisch plausibele verband hoeft niet te worden aangetoond met stofspecifieke gegevens.
3.11.2.3.4. Met gebruikmaking van een bepaling van de bewijskracht wordt bij de beoordeling van de indeling van de stof als hormoonontregelaar met gevolgen voor de menselijke gezondheid overeenkomstig punt 3.11 rekening gehouden met gegevens die in aanmerking worden genomen voor de indeling van een stof als hormoonontregelaar met gevolgen voor het milieu zoals bedoeld in punt 4.2.
3.11.2.4. Toepassing in de tijd
Uiterlijk vanaf 1 mei 2025 worden stoffen op grond van de criteria van de punten 3.11.2.1 tot en met 3.11.2.3 ingedeeld.
Stoffen die vóór 1 mei 2025 in de handel zijn gebracht, hoeven echter tot 1 november 2026 niet op grond van de criteria van de punten 3.11.2.1 tot en met 3.11.2.3 te worden ingedeeld.
3.11.3. Indelingscriteria voor mengsels
3.11.3.1. Indeling van mengsels wanneer gegevens over alle of sommige bestanddelen beschikbaar zijn
3.11.3.1.1. Een mengsel wordt als hormoonontregelaar met gevolgen voor de menselijke gezondheid ingedeeld als ten minste één bestanddeel als hormoonontregelaar met gevolgen voor de menselijke gezondheid, categorie 1 of 2, is ingedeeld en ten minste in een hoeveelheid van de toepasselijke in tabel 3.11.2 vermelde algemene concentratiegrens voor respectievelijk categorie 1 of categorie 2 in het mengsel aanwezig is.
Tabel 3.11.2.
```

### eu-clp-regulation-1272-2008 p-78eabc3c9c249102542f8d2e (cited by lk-e69b5b07-7c94-4d96-b9e5-4fd963ef5006)

```text
Algemene concentratiegrenzen voor als hormoonontregelaar met gevolgen voor de menselijke gezondheid ingedeelde bestanddelen van een mengsel waarbij het mengsel wordt ingedeeld
Bestanddeel ingedeeld als: | Algemene concentratiegrenzen waarbij het mengsel wordt ingedeeld als:
Hormoonontregelaar met gevolgen voor de menselijke gezondheid, categorie 1 | Hormoonontregelaar met gevolgen voor de menselijke gezondheid, categorie 2
Hormoonontregelaar met gevolgen voor de menselijke gezondheid, categorie 1 | ≥ 0,1 %
Hormoonontregelaar met gevolgen voor de menselijke gezondheid, categorie 2 | | ≥ 1 % [Noot 1]
Noot: de concentratiegrenzen in deze tabel zijn van toepassing op vaste stoffen en vloeistoffen (gewichtspercent) alsmede op gassen (volumepercent).
Noot 1: Als een hormoonontregelaar met gevolgen voor de menselijke gezondheid van categorie 2 in een concentratie ≥ 0,1 % in het mengsel aanwezig is, dan moet op aanvraag een veiligheidsinformatieblad voor het mengsel beschikbaar zijn.
3.11.3.2. Indeling van mengsels wanneer gegevens over het mengsel als geheel beschikbaar zijn
3.11.3.2.1. De indeling van mengsels wordt gebaseerd op de beschikbare testgegevens over de afzonderlijke bestanddelen van het mengsel, met gebruikmaking van de concentratiegrenzen voor de bestanddelen die als hormoonontregelaar met gevolgen voor de menselijke gezondheid zijn ingedeeld. Per geval kan worden overwogen testgegevens over het mengsel als geheel voor de indeling te gebruiken wanneer die een hormoonontregeling met gevolgen voor de menselijke gezondheid aantonen die niet uit de beoordeling op basis van de afzonderlijke bestanddelen blijkt. In dergelijke gevallen moet aangetoond zijn dat uit de testresultaten voor het mengsel als geheel een conclusie kan worden getrokken, rekening houdend met de dosis (concentratie) en andere factoren zoals duur, waarnemingen, gevoeligheid en statistische analyses van de testsystemen. Passende documentatie die de indeling onderbouwt, wordt bewaard en op verzoek ter beschikking gesteld om te worden bestudeerd.
3.11.3.3. Indeling van mengsels wanneer geen gegevens over het mengsel als geheel beschikbaar zijn: extrapolatieprincipes
3.11.3.3.1. Wanneer het mengsel zelf niet op hormoonontregeling met gevolgen voor de menselijke gezondheid is getest, maar wel voldoende gegevens over de afzonderlijke bestanddelen en over soortgelijke geteste mengsels beschikbaar zijn (waarvoor punt 3.11.3.2.1 geldt) om de gevaren van het mengsel adequaat te typeren, worden die gegevens gebruikt overeenkomstig de extrapolatiebeginselen in punt 1.1.3.
3.11.3.4. Toepassing in de tijd
Uiterlijk vanaf 1 mei 2026 worden mengsels op grond van de criteria van de punten 3.11.3.1, 3.11.3.2 en 3.11.3.3 ingedeeld.
Mengsels die vóór 1 mei 2026 in de handel zijn gebracht, hoeven echter tot 1 mei 2028 niet op grond van de criteria van de punten 3.11.3.1, 3.11.3.2 en 3.11.3.3 te worden ingedeeld.
3.11.4. Voorlichting over de gevaren
3.11.4.1. Voor stoffen en mengsels die aan de criteria voor indeling in deze gevarenklasse (Hormoonontregeling met gevolgen voor de menselijke gezondheid) voldoen, worden de in tabel 3.11.3 vermelde etiketteringselementen gebruikt.
Tabel 3.11.3
Etiketteringselementen voor hormoonontregeling met gevolgen voor de menselijke gezondheid
Indeling | Categorie 1 | Categorie 2
Symbool/pictogram
```

### eu-clp-regulation-1272-2008 p-278f2f9bc1ffc1fc8aeb3b1c (context by lk-e69b5b07-7c94-4d96-b9e5-4fd963ef5006)

```text
Signaalwoord | Gevaar | Waarschuwing
Gevarenaanduiding | EUH380: Kan hormoonontregeling bij de mens veroorzaken | EUH381: Wordt ervan verdacht hormoonontregeling bij de mens te veroorzaken
Veiligheidsaanbevelingen i.v.m. preventie | P201 P202 P263 P280 | P201 P202 P263 P280
Veiligheidsaanbevelingen i.v.m. reactie | P308 + P313 | P308 + P313
Veiligheidsaanbeveling i.v.m. opslag | P405 | P405
Veiligheidsaanbeveling i.v.m. verwijdering | P501 | P501
3.11.4.2. Toepassing in de tijd voor stoffen
Uiterlijk vanaf 1 mei 2025 worden stoffen overeenkomstig punt 3.11.4.1 geëtiketteerd.
Stoffen die vóór 1 mei 2025 in de handel zijn gebracht, hoeven echter tot 1 november 2026 niet te worden geëtiketteerd overeenkomstig punt 3.11.4.1.
3.11.4.3. Toepassing in de tijd voor mengsels
Uiterlijk vanaf 1 mei 2026 worden mengsels overeenkomstig punt 3.11.4.1 geëtiketteerd.
Mengsels die vóór 1 mei 2026 in de handel zijn gebracht, hoeven echter tot 1 mei 2028 niet te worden geëtiketteerd overeenkomstig punt 3.11.4.1.
▼M2
4. DEEL 4: MILIEUGEVAREN
4.1. Gevaar voor het aquatisch milieu
4.1.1. Definities en algemene overwegingen
4.1.1.1. Definities
a) Onder „acute aquatische toxiciteit” wordt verstaan de intrinsieke eigenschap van een stof om bij korte aquatische blootstelling schade aan een waterorganisme te berokkenen.
b) Onder „ ►M12 (acuut) gevaar op korte termijn ◄ ” wordt met het oog op de indeling verstaan het gevaar van een stof of mengsel als gevolg van de acute toxiciteit daarvan voor een organisme bij korte aquatische blootstelling aan die stof of dat mengsel.
c) Onder de „beschikbaarheid” van een stof wordt verstaan de mate waarin de stof een oplosbare of afsplitsbare vorm krijgt. Voor metalen is dit de mate waarin het metaalion van de metaalverbinding (M°) zich van de rest van de verbinding (het molecuul) kan losmaken.
```

### eu-clp-regulation-1272-2008 p-7dad0d12521d48082e2d49d8 (context by lk-e69b5b14-7c94-4d96-b9e5-4fd963ef5013)

```text
4.4.2.4.1. Bij de toepassing van de bepaling van de bewijskracht met behulp van de mening van deskundigen, zoals bedoeld in punt 1.1.1, worden alle beschikbare relevante wetenschappelijke gegevens tezamen genomen, zoals:
a) in-vivostudies of andere studies (bv. in vitro, in silico);
b) informatie afkomstig uit de categoriebenadering (groepering, „read-across”);
c) gegevens van analoge stoffen waarop structuur-activiteitsrelaties (SAR) worden toegepast, en die informatie verschaffen over P-, zP-, M-, zM- en T-eigenschappen;
d) resultaten van monitoring en modellering;
e) ervaringen bij mensen, zoals beroepsgegevens en gegevens uit ongevallendatabanken;
f) epidemiologische en klinische studies;
g) goed gedocumenteerde casusverslagen, collegiaal getoetste gepubliceerde studies en waarnemingen;
h) alle aanvullende aanvaardbare gegevens.
Aan de kwaliteit en de consistentie van de gegevens wordt een passend gewicht toegekend. Bij de bepaling van de bewijskracht worden alle beschikbare resultaten, ongeacht de conclusies waartoe deze afzonderlijk kunnen leiden, meegenomen.
4.4.2.4.2. Bij de toepassing van de bepaling van de bewijskracht wordt, naast de in de punten 4.4.2.3.1, 4.4.2.3.2 en 4.4.2.3.3 bedoelde informatie, de volgende informatie in aanmerking genomen als onderdeel van de wetenschappelijke beoordeling van de informatie die relevant is voor de P-, zP-, M-, zM- en T-eigenschappen:
a) indicatie van P- of zP-eigenschappen:
i) resultaten van testen op gemakkelijke biologische afbreekbaarheid;
ii) resultaten van andere screeningtesten voor afbraak (bv. de „enhanced ready test”, testen voor intrinsieke biologische afbreekbaarheid);
iii) resultaten van goed ontwikkelde en betrouwbare (Q)SAR-modellen voor biodegradatie;
iv) andere informatie, mits de geschiktheid en betrouwbaarheid ervan redelijkerwijze kunnen worden aangetoond;
b) informatie die relevant is voor de M- of zM-eigenschappen:
i) de verdelingscoëfficiënt organische koolstof/water (Koc), geraamd aan de hand van goed ontwikkelde en betrouwbare (Q)SAR-modellen;
ii) andere informatie, mits de geschiktheid en betrouwbaarheid ervan redelijkerwijze kunnen worden aangetoond;
c) informatie die relevant is voor de T-eigenschappen:
```

### eu-clp-regulation-1272-2008 p-1ab5be143e9220eee8f5cdea (cited by lk-e69b5b14-7c94-4d96-b9e5-4fd963ef5013)

```text
i) aquatische toxiciteit op korte termijn (bv. resultaten van onderzoek naar acute toxiciteit bij ongewervelde dieren, algen of waterplanten of vissen, in-vitro-onderzoek naar acute toxiciteit met viscellijn);
ii) andere informatie, mits de geschiktheid en betrouwbaarheid ervan redelijkerwijze kunnen worden aangetoond;
4.4.2.5. Toepassing in de tijd
Uiterlijk vanaf 1 mei 2025 worden stoffen op grond van de criteria van de punten 4.4.2.1 tot en met 4.4.2.4 ingedeeld.
Stoffen die vóór 1 mei 2025 in de handel zijn gebracht, hoeven echter tot 1 november 2026 niet op grond van de criteria van de punten 4.4.2.1 tot en met 4.4.2.4 te worden ingedeeld.
4.4.3. Indelingscriteria voor mengsels
4.4.3.1. Een mengsel wordt als PMT of zPzM ingedeeld als ten minste één bestanddeel ervan is ingedeeld als PMT of zPzM en ten minste in een hoeveelheid aanwezig is die overeenstemt met 0,1 gewichtsprocent.
4.4.3.2. Toepassing in de tijd
Uiterlijk vanaf 1 mei 2026 worden mengsels op grond van de criteria van punt 4.4.3.1 ingedeeld.
Mengsels die vóór 1 mei 2026 in de handel zijn gebracht, hoeven echter tot 1 mei 2028 niet op grond van de criteria van punt 4.4.3.1 te worden ingedeeld.
4.4.4. Voorlichting over de gevaren
4.4.4.1. Voor stoffen en mengsels die aan de criteria voor indeling in deze gevarenklasse (PMT- en zPzM-eigenschappen) voldoen, worden de in tabel 4.4.1 vermelde etiketteringselementen gebruikt.
Tabel 4.4.1
Etiketteringselementen voor PMT- en zPzM-eigenschappen
| PMT | zPzM
Symbool/pictogram
Signaalwoord | Gevaar | Gevaar
Gevarenaanduiding | ►C15 EUH450: Kan langdurige en diffuse verontreiniging van watervoorraden veroorzaken ◄ | ►C15 EUH451: Kan zeer langdurige en diffuse verontreiniging van watervoorraden veroorzaken ◄
Veiligheidsaanbevelingen i.v.m. preventie | P201 P202 P273 | P201 P202 P273
Veiligheidsaanbevelingen i.v.m. reactie | P391 | P391
```

### eu-clp-regulation-1272-2008 p-7b78ec5238529ccc199054db (cited by lk-e69b5b14-7c94-4d96-b9e5-4fd963ef5013)

```text
Veiligheidsaanbevelingen i.v.m. verwijdering | P501 | P501
4.4.4.2. Toepassing in de tijd voor stoffen
Uiterlijk vanaf 1 mei 2025 worden stoffen overeenkomstig punt 4.4.4.1 geëtiketteerd.
Stoffen die vóór 1 mei 2025 in de handel zijn gebracht, hoeven echter tot 1 november 2026 niet te worden geëtiketteerd overeenkomstig punt 4.4.4.1.
4.4.4.3. Toepassing in de tijd voor mengsels
Uiterlijk vanaf 1 mei 2026 worden mengsels overeenkomstig punt 4.4.4.1 geëtiketteerd.
Mengsels die vóór 1 mei 2026 in de handel zijn gebracht, hoeven echter tot 1 mei 2028 niet te worden geëtiketteerd overeenkomstig punt 4.4.4.1.
▼M2
5. DEEL 5: VERDERE GEVAREN
5.1. Gevaar voor de ozonlaag
5.1.1. Definities en algemene overwegingen
5.1.1.1. | Het ozonafbrekend vermogen (ODP, ozone depleting potential) is een geïntegreerde grootheid die voor elke gehalogeneerde koolwaterstof verschilt en de mate van ozonafbraak in de stratosfeer aangeeft die de gehalogeneerde koolwaterstof naar verwachting op massabasis in vergelijking met CFC-11 zal veroorzaken. De formele definitie van de ODP is de verhouding tussen de geïntegreerde verstoringen en de totale hoeveelheid ozon, voor een differentiële massa-emissie van een bepaalde verbinding ten opzichte van een even grote emissie van CFC-11. Onder „stoffen die gevaarlijk zijn voor de ozonlaag” worden verstaan stoffen die op basis van de beschikbare gegevens over hun eigenschappen en hun voorspelde of waargenomen gedrag en uiteindelijke plaats en vorm in het milieu een gevaar kunnen vormen voor de structuur en/of werking van de ozonlaag. Hieronder vallen de stoffen die zijn opgenomen in bijlage I bij Verordening (EG) nr. 1005/2009 van het Europees Parlement en de Raad van 16 september 2009 betreffende de ozonlaag afbrekende stoffen ( 19 ).
5.1.2. Indelingscriteria voor stoffen
5.1.2.1. | Stoffen worden ingedeeld als gevaarlijk voor de ozonlaag (categorie 1) wanneer de beschikbare gegevens over hun eigenschappen en hun voorspelde of waargenomen gedrag en uiteindelijke plaats en vorm in het milieu uitwijzen dat zij een gevaar kunnen vormen voor de structuur en/of werking van de ozonlaag.
5.1.3. Indelingscriteria voor mengsels
5.1.3.1. | Mengsels worden overeenkomstig tabel 5.1 ingedeeld als gevaarlijk voor de ozonlaag (categorie 1) op basis van de afzonderlijke concentratie van de als gevaarlijk voor de ozonlaag (categorie 1) ingedeeld stoffen die zij bevatten. Tabel 5.1 Algemene concentratiegrenzen voor als gevaarlijk voor de ozonlaag (categorie 1) ingedeelde stoffen (in een mengsel) waarbij het mengsel als gevaarlijk voor de ozonlaag (categorie 1) wordt ingedeeld Indeling van de stof | Indeling van het mengsel Gevaar voor de ozonlaag (categorie 1) | C ≥ 0,1 %
5.1.4. Voorlichting over de gevaren
5.1.4.1. | Voor stoffen en mengsels die aan de criteria voor indeling in deze gevarenklasse voldoen, worden de in tabel 5.2 vermelde etiketteringselementen gebruikt. Tabel 5.2 Etiketteringselementen voor gevaar voor de ozonlaag Symbool/pictogram | [image: image] Signaalwoord | Waarschuwing Gevarenaanduiding | H420: Schadelijk voor de volksgezondheid en het milieu door afbraak van ozon in de bovenste lagen van de atmosfeer Voorzorgsmaatregelen | P502
▼B
BIJLAGE II
```

### eu-clp-regulation-1272-2008 p-bb86ebb53a2fbf949d5983c7 (context by lk-e69b5b14-7c94-4d96-b9e5-4fd963ef5013)

```text
SPECIALE VOORSCHRIFTEN VOOR DE ETIKETTERING EN VERPAKKING VAN BEPAALDE STOFFEN EN MENGSELS
De bijlage bestaat uit vijf delen.
— deel 1 bevat speciale voorschriften voor de etikettering van bepaalde ingedeelde stoffen en mengsels;
— deel 2 bevat de voorschriften voor nadere gevarenaanduidingen die op het etiket van bepaalde mengsels moeten worden aangebracht
— deel 3 bevat speciale voorschriften voor de verpakking;
— deel 4 bevat een speciaal voorschrift voor de etikettering van gewasbeschermingsmiddelen.
— deel 5 bevat een lijst van gevaarlijke stoffen en mengsels waarop artikel 29, lid 3, van toepassing is.
1. DEEL 1: AANVULLENDE GEVARENINFORMATIE
De aanduidingen in de punten 1.1 en 1.2 worden overeenkomstig artikel 25, lid 1, toegekend aan stoffen en mengsels die vanwege materiële, gezondheids- of milieugevaren worden ingedeeld.
1.1. Materiële eigenschappen
▼M19 —————
▼M4 —————
▼B
►M19 1.1.1. ◄ EUH014 — „Reageert heftig met water”
Stoffen en mengsels die heftig met water reageren, bijvoorbeeld acetylchloride, alkalimetalen, titaantetrachloride.
►M19 1.1.2. ◄ EUH018 — „Kan bij gebruik een ontvlambaar/ontplofbaar damp-luchtmengsel vormen”
Stoffen en mengsels die zelf niet als ontvlambaar zijn ingedeeld maar die ontvlambare/ontplofbare damp-luchtmengsels kunnen vormen. Voor stoffen kan dit het geval zijn bij gehalogeneerde koolwaterstoffen en voor mengsels kan dit het geval zijn als gevolg van een vluchtig ontvlambaar bestanddeel of als gevolg van het ontsnappen van een vluchtig niet-ontvlambaar bestanddeel.
►M19 1.1.3. ◄ EUH019 — „Kan ontplofbare peroxiden vormen”
Stoffen en mengsels die tijdens opslag peroxiden kunnen vormen, bijvoorbeeld diethylether, 1,4-dioxaan.
►M19 1.1.4. ◄ EUH044 — „Ontploffingsgevaar bij verwarming in afgesloten toestand”
```

