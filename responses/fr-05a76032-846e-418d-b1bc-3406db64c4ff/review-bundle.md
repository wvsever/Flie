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
  "seconds": 14.5,
  "detail": "run by the remote factory executor at a0da36416bfb73222e75aa98fa4c8992e8dac74b"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 9.6,
  "detail": "run by the remote factory executor at a0da36416bfb73222e75aa98fa4c8992e8dac74b"
 }
]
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

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### ores-gas-meter-room-g04 p-0074ca14a0f1fada6ebdc238 (cited by lk-dc894aec-2edb-4560-9fa0-481b6cec7e11, lk-ddb579d9-c248-4d57-9399-e4db9e6445ef)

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

### ores-gas-meter-room-g04 p-326ac67e985281f9b39e2c44 (context by lk-dc894aec-2edb-4560-9fa0-481b6cec7e11, lk-ddb579d9-c248-4d57-9399-e4db9e6445ef)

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

### ores-gas-meter-room-g04 p-bee87e466dc14756a786af95 (cited by lk-dc894aec-2edb-4560-9fa0-481b6cec7e11, lk-ddb579d9-c248-4d57-9399-e4db9e6445ef)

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

### ores-gas-meter-room-g04 p-b1289343d104e4149bda02b2 (context by lk-dc894aec-2edb-4560-9fa0-481b6cec7e11, lk-ddb579d9-c248-4d57-9399-e4db9e6445ef)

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

