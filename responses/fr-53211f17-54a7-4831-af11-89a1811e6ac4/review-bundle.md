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
  "seconds": 13.2,
  "detail": "run by the remote factory executor at 3b7e8085dc1fc615ad708b37df197672408a19b6"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.2,
  "detail": "run by the remote factory executor at 3b7e8085dc1fc615ad708b37df197672408a19b6"
 }
]
```

## lk-d2eef8e9-99fd-4a0a-893f-5ecc75044ded

- inputSha256: `e10884f95c36145fe6e1d00395aef728add7ba46451d108e5432068e541aefe5`
- dependencyDigests: `{}`
- passages: synergrid-g6-02-gas-non-conformity-2005/p-71634a99c6cda591ab3512ae (context), synergrid-g6-02-gas-non-conformity-2005/p-eed5f410eeda9f7a93bbccbd (cited), synergrid-g6-02-gas-non-conformity-2005/p-e3613b00fa08e0194093fc2d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d2eef8e9-99fd-4a0a-893f-5ecc75044ded","kind":"obligation","title":"Synergrid G6/02 (04/2005), § 6.1: the end user is responsible for the gas installation he (co-)owns or has the use of, and must where relevant call on those ultimately responsible (owner, manager, contractor) and claim indemnity from them","jurisdiction":"BE","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46"],"evidence":[{"id":"e1","sourceId":"synergrid-g6-02-gas-non-conformity-2005","passageId":"p-eed5f410eeda9f7a93bbccbd","quote":"De eindafnemer is verantwoordelijk voor de gasinstallatie die hij in (mede)eigendom heeft of waarover hij het\ngebruik- of genotrecht heeft; desgevallend moet hij hiertoe de eindverantwoordelijken (eigenaar, beheerder,\naannemer) aanspreken en in vrijwaring roepen."}],"actor":{"text":"The end user, who (co-)owns the installation or has the use of it.","evidenceIds":["e1"]},"action":{"text":"Is responsible for the gas installation and, where relevant, calls on the owner, manager or contractor and claims indemnity from them.","evidenceIds":["e1"]},"limitations":["Source: Synergrid technical prescription G6/02, version 04/2005, procedure for the tightness check when a gas meter is opened manually or a non-conformity is found on the end user's gas installation (Dutch PDF, archived SHA-256 b1ec24da…; Poppler text extraction). This is a technical standard of the federation of network operators applied by distribution system operators (DNB), not binding law per se; it says it sets the procedure 'in the framework of' art. 48 of the Royal Decree of 28 June 1971 and lists the regulator's gas distribution technical regulation only as a reference 'where applicable'; neither text was read here, so what they themselves require was not checked.","Currency not verified: version 04/2005 may have been replaced or supplemented by a later Synergrid edition, by regional gas technical regulations or by the DSOs' own procedures; whether it still applies on 9 December 2026 was not checked.","The document rests on art. 48 of the royal decree of 28 June 1971. In Flanders that decree is repealed by art. 77 of the Flemish Government decree of 29 May 2026 (in force 26 July 2026 per the Justel header); art. 72 of the new decree holds the tightness check at meter opening and the conformity certificate there.","Split on 26 December 2026 from lk-8048af7e-84a6-422e-a985-5b58118d15f9; this record states only the responsibility of the end user (§ 6.1).","Research proposition only (PROPOSED, review null): not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-8048af7e-84a6-422e-a985-5b58118d15f9","evidenceIds":["e1"],"note":"Atomic successor: the responsibility of the end user (§ 6.1)."}]}
```

## lk-f794f3ea-34b3-4df2-b3db-c049970dce22

- inputSha256: `198788cf8ee08ba9dec919d13aafec5b2ddd0d36ea97c0c29f4522770c8699f4`
- dependencyDigests: `{}`
- passages: ores-gas-meter-room-g04/p-326ac67e985281f9b39e2c44 (context), ores-gas-meter-room-g04/p-bee87e466dc14756a786af95 (cited), ores-gas-meter-room-g04/p-b1289343d104e4149bda02b2 (context), walloon-gas-distribution-technical-regulation-2007/p-e8b53e00a61c8c161cf5aae5 (context), walloon-gas-distribution-technical-regulation-2007/p-be827efa44a5df5c853cedc6 (cited), walloon-gas-distribution-technical-regulation-2007/p-cb06f21f46cc69c17760c92f (context), ores-gas-connection-regulation-2014/p-5123295a1a0360ac519c424f (context), ores-gas-connection-regulation-2014/p-a20c0c94d6f8a565594134e3 (cited), ores-gas-connection-regulation-2014/p-1914116695af3a2bb4faed0b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f794f3ea-34b3-4df2-b3db-c049970dce22","kind":"obligation","title":"ORES sheet G-04 (version 07, November 2021, not law): in a meter room for 10 or more gas meters the meters are protected against weather, damage and corrosion and sit above any water installations, pipes and meters; storing easily flammable, toxic or corrosive products within 2 m of the meters is prohibited; meters may not share the space with a boiler, power transformer, compressor, fridge or freezer; at least 70 cm free space is kept in front of the meters, the anchoring wall is at least 12 cm thick, each dwelling or shop is identified unambiguously across energies, the developer strictly follows the meter layout table agreed with ORES, and the internal installation ends within 1 m of the meter (G4/G6 with a 1-inch male threaded steel transition piece) and is validated by an approved inspection body","jurisdiction":"BE-WAL","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46"],"evidence":[{"id":"e1","sourceId":"ores-gas-meter-room-g04","passageId":"p-bee87e466dc14756a786af95","quote":"Les compteurs doivent être protégés contre les intempéries, les dégâts et la corrosion."},{"id":"e2","sourceId":"ores-gas-meter-room-g04","passageId":"p-bee87e466dc14756a786af95","quote":"Les compteurs doivent se situer au-dessus des éventuel(le)s installations, conduites et compteurs d’eau."},{"id":"e3","sourceId":"ores-gas-meter-room-g04","passageId":"p-bee87e466dc14756a786af95","quote":"Le stockage de produits facilement inflammables, toxiques ou corrosifs à moins de 2 m des compteurs est interdit."},{"id":"e4","sourceId":"ores-gas-meter-room-g04","passageId":"p-bee87e466dc14756a786af95","quote":"Les compteurs ne peuvent être installés dans le même espace qu’une chaudière, qu’un transformateur de puissance"},{"id":"e5","sourceId":"ores-gas-meter-room-g04","passageId":"p-bee87e466dc14756a786af95","quote":"électrique, qu’un compresseur, qu’un frigo ou congélateur etc."},{"id":"e6","sourceId":"ores-gas-meter-room-g04","passageId":"p-bee87e466dc14756a786af95","quote":"Un espace d’au moins 70 cm doit être maintenu libre devant les compteurs pour en garantir l’accès. Aucun objet ne"},{"id":"e7","sourceId":"ores-gas-meter-room-g04","passageId":"p-bee87e466dc14756a786af95","quote":"Pour l’ancrage des compteurs, un mur d’une épaisseur minimale de 12 cm est nécessaire."},{"id":"e8","sourceId":"ores-gas-meter-room-g04","passageId":"p-bee87e466dc14756a786af95","quote":"Le repérage sur place de chaque appartement ou commerce doit être effectué de façon univoque entre les différentes"},{"id":"e9","sourceId":"ores-gas-meter-room-g04","passageId":"p-bee87e466dc14756a786af95","quote":"maître d’ouvrage. Pendant toute la suite du processus de raccordement, il est demandé au maître d’ouvrage de"},{"id":"e10","sourceId":"ores-gas-meter-room-g04","passageId":"p-bee87e466dc14756a786af95","quote":"respecter scrupuleusement le tableau fixé."},{"id":"e11","sourceId":"ores-gas-meter-room-g04","passageId":"p-bee87e466dc14756a786af95","quote":"terminer en prévoyant une pièce de transition en acier fileté mâle gaz 1’’."},{"id":"e12","sourceId":"ores-gas-meter-room-g04","passageId":"p-bee87e466dc14756a786af95","quote":"Dans les deux cas, l’installation doit se terminer à maximum 1 m du compteur."},{"id":"e13","sourceId":"ores-gas-meter-room-g04","passageId":"p-bee87e466dc14756a786af95","quote":"L’installation intérieure doit être conforme aux normes en vigueur et validée par un organisme de contrôle agréé."},{"id":"e14","sourceId":"walloon-gas-distribution-technical-regulation-2007","passageId":"p-be827efa44a5df5c853cedc6","quote":"Au cas ou l'installation est réalisée par un « installateur habilité », celle-ci est présumée conforme aux prescriptions des normes en vigueur et la validation par un « organisme de contrôle agréé » ne sera pas demandée par le GRD."},{"id":"e15","sourceId":"ores-gas-connection-regulation-2014","passageId":"p-a20c0c94d6f8a565594134e3","quote":"validation réalisée par un organisme de contrôle agréé n’est pas requise par le GRD."}],"actor":{"text":"The developer of a building with 10 or more gas meters and the installer of the internal gas installation.","evidenceIds":["e9","e13"]},"action":{"text":"Arranges the meter room and the internal installation as listed and follows the meter layout table fixed with ORES throughout the connection process.","evidenceIds":["e1","e2","e6","e8","e9","e10","e12","e13"]},"conditions":[{"text":"G4 and G6 meters: installation ends with a 1-inch male threaded steel gas transition piece.","evidenceIds":["e11"]},{"text":"Prohibited: storing easily flammable, toxic or corrosive products within 2 m of the meters; placing the meters in the same space as appliances such as a boiler, power transformer, compressor, fridge or freezer (the list ends with \"etc.\").","evidenceIds":["e3","e4","e5"]}],"exceptions":[{"text":"No validation by an inspection body is required where a habilitated (CERGA) installer did the work (binding R.T. Gaz art. 98, § 3; ORES connection regulation, section III.c.3). The sheet itself does not mention this.","evidenceIds":["e14","e15"]}],"quantities":[{"text":"≥ 70 cm free space in front; anchoring wall ≥ 12 cm; hazards ≥ 2 m away; installation end ≤ 1 m from the meter.","evidenceIds":["e3","e6","e7","e12"]}],"limitations":["Source: ORES (Walloon distribution system operator) technical sheet G-04 'Préparation du local technique pour 10 compteurs et plus', version 07 of November 2021, as archived (SHA-256 63b4f71d…4874); a network operator's connection requirement, not law (TECHNICAL_SPEC). It applies, as far as it applies at all, to connections to the ORES gas distribution network, not to Flanders, Brussels or other Walloon operators. Whether this version is still the one ORES applies on 9 December 2026 was not verified; ORES may impose other or additional measures.","LR5 improvement 2026-12-26: the exception for habilitated installers added from the binding R.T. Gaz.","LR5 improvement 2026-12-26: the prohibitions moved to the conditions.","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, building, work or person is covered, nor that anyone complies or that a premium will be granted. Empty arrays do not establish the absence of conditions or exceptions."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### synergrid-g6-02-gas-non-conformity-2005 p-71634a99c6cda591ab3512ae (context by lk-d2eef8e9-99fd-4a0a-893f-5ecc75044ded)

```text
LEKdebiet
>1 l/10 min. Gasmeterkraan sluiten, verzegelen en indien mogelijk vergrendelen (*)
* Naar gelang de omstandigheden kan de buitenafsluiter worden afgesloten bij het sluiten van de gasmeter.
Verzegeling : gasmeterkraan verzegelen in gesloten stand en indien mogelijk vergrendelen. Een
informatiebriefje met de reden van het verzegelen wordt op de gasmeter bevestigd.
5.5.3 De uitvoerder heeft geen toegang tot de gasmeter en ook niet tot alle zichtbare delen van
de gasinstallatie
De gastoevoer naar de woning wordt onderbroken.
De uitvoerder laat een bericht achter met de vermelding "verwittig onmiddellijk uw DNB”
5.6 Manueel openen van de gasmeter van een gedeeltelijk nieuwe installatie
Het nieuwe gedeelte van de installatie wordt als gasdicht beschouwd wanneer geen lekdebiet wordt
waargenomen.( zie § 5.3) Het is enkel mogelijk om de dichtheid van het nieuwe gedeelte te meten indien er
een kraan staat tussen het bestaande en het nieuwe deel.
De dichtheid van de volledige installatie (bestaand + nieuw deel) dient te voldoen aan § 5.5
5.7 Manueel openen van een afgesloten gasmeter op een bestaande installatie
De eindafnemer of zijn afgevaardigde moet aanwezig zijn.
De uitvoerder volgt de procedure beschreven onder 5.5
5.8 Manueel openen van de gasmeter na uitvoering van werken door de DNB waarbij lucht in
de installatie is gekomen
De werken zijn uitgevoerd door de DNB zelf of een competente onderaannemer.
```

### synergrid-g6-02-gas-non-conformity-2005 p-eed5f410eeda9f7a93bbccbd (cited by lk-d2eef8e9-99fd-4a0a-893f-5ecc75044ded)

```text
We onderscheiden twee mogelijkheden:
5.8.1 De eindafnemer of zijn afgevaardigde is aanwezig
De uitvoerder volgt de in § 5.5.1 opgenomen acties.
5.8.2 Zowel de eindafnemer als zijn afgevaardigde zijn afwezig
De uitvoerder volgt de in § 5.5.2 opgenomen acties.
8 / 10
Versie 04/2005 G6/02
6. PROCEDURE BIJ HET VASTSTELLEN VAN EEN NIET- CONFORMITEIT OP DE
GASINSTALLATIE VAN DE EINDAFNEMER
6.1 Algemeen
De te nemen maatregelen hebben tot doel de veiligheid van personen en goederen, voor zover het
veiligheidsaspecten van de binnenleiding betreft, niet in het gedrang te brengen, rekening houdend met de
geldende wettelijke normen, bepalingen en richtlijnen.
De eindafnemer is verantwoordelijk voor de gasinstallatie die hij in (mede)eigendom heeft of waarover hij het
gebruik- of genotrecht heeft; desgevallend moet hij hiertoe de eindverantwoordelijken (eigenaar, beheerder,
aannemer) aanspreken en in vrijwaring roepen.
De uitvoerder heeft noch de bevoegdheid, noch de plicht om de “conformiteit van de binneninstallatie” te
controleren.
Indien de uitvoerder duidelijke inbreuken tegen de normen, bepalingen en richtlijnen vaststelt, dan heeft hij de
plicht dit aan de gebruiker van de installatie kenbaar te maken en de gepaste maatregelen te nemen.
```

### synergrid-g6-02-gas-non-conformity-2005 p-e3613b00fa08e0194093fc2d (context by lk-d2eef8e9-99fd-4a0a-893f-5ecc75044ded)

```text
Onder het nemen van de gepaste maatregelen verstaat men het sluiten en verzegelen van de stopkraan van
het betrokken verbruikstoestel of het sluiten, verzegelen en indien mogelijk vergrendelen van de
gasmeterkraan, daarbij kan men een volle voeg bij de gasmeter plaatsen. Naargelang de omstandigheden
wordt de buitenafsluiter gesloten bij het sluiten van de gasmeter.
6.2 Procedure te volgen bij een niet-conforme gasinstallatie van de eindafnemer
6.2.1 Niveau van de inbreuk
Uit het oogpunt van de veiligheid onderscheiden we 2 niveaus van inbreuken op de conformiteit van de
gasinstallatie van de eindafnemer:
Niveau 1 inbreuk die geen onmiddellijk risico inhoudt maar die in de toekomst of onder bepaalde
omstandigheden een risico kan worden (latent risico);
Niveau 2 inbreuk die een onmiddellijk risico inhoudt.
6.2.2 Procedure
Afhankelijk van het niveau van de inbreuk worden de volgende maatregelen genomen:
Niveau 1 bij een inbreuk op:
❑ de installatie van een verbruikstoestel of het verbruikstoestel zelf:
► stopkraan van het toestel niet sluiten en niet verzegelen;
► gasmeterkraan niet sluiten;
► klever of kaartje "GEVAAR" op het toestel aanbrengen;
❑ de leidingen en toebehoren:
► gasmeterkraan niet sluiten;
```

### ores-gas-meter-room-g04 p-326ac67e985281f9b39e2c44 (context by lk-f794f3ea-34b3-4df2-b3db-c049970dce22)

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

### ores-gas-meter-room-g04 p-bee87e466dc14756a786af95 (cited by lk-f794f3ea-34b3-4df2-b3db-c049970dce22)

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

### ores-gas-meter-room-g04 p-b1289343d104e4149bda02b2 (context by lk-f794f3ea-34b3-4df2-b3db-c049970dce22)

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

### walloon-gas-distribution-technical-regulation-2007 p-e8b53e00a61c8c161cf5aae5 (context by lk-f794f3ea-34b3-4df2-b3db-c049970dce22)

```text
§2. A l'ouverture du compteur de gaz, le GRD s'assure, selon la procédure en vigueur, que l'installation de l'URD est étanche à la pression de distribution.
```

### walloon-gas-distribution-technical-regulation-2007 p-be827efa44a5df5c853cedc6 (cited by lk-f794f3ea-34b3-4df2-b3db-c049970dce22)

```text
§3. S'il s'agit d'une installation ou partie d'installation de l'URD neuve, l'installateur est tenu de fournir au GRD une attestation de la conformité de l'installation de l'URD aux prescriptions des normes en vigueur. Cette attestation est constituée d'une déclaration en ce sens de l'installateur, c'est-à-dire celui qui a réalisé l'installation, accompagnée d'un schéma de principe de celle-ci; cette attestation doit être validée, après contrôle sur les lieux, par un rapport d'un « organisme de contrôle agréé ». Au cas ou l'installation est réalisée par un « installateur habilité », celle-ci est présumée conforme aux prescriptions des normes en vigueur et la validation par un « organisme de contrôle agréé » ne sera pas demandée par le GRD.
Chapitre III
Modification de statut ou de configuration des ouvrages de raccordement existants
Section 3.1
Période transitoire et régularisation
```

### walloon-gas-distribution-technical-regulation-2007 p-cb06f21f46cc69c17760c92f (context by lk-f794f3ea-34b3-4df2-b3db-c049970dce22)

```text
Art. 99.
```

### ores-gas-connection-regulation-2014 p-5123295a1a0360ac519c424f (context by lk-f794f3ea-34b3-4df2-b3db-c049970dce22)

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

### ores-gas-connection-regulation-2014 p-a20c0c94d6f8a565594134e3 (cited by lk-f794f3ea-34b3-4df2-b3db-c049970dce22)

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

### ores-gas-connection-regulation-2014 p-1914116695af3a2bb4faed0b (context by lk-f794f3ea-34b3-4df2-b3db-c049970dce22)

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

