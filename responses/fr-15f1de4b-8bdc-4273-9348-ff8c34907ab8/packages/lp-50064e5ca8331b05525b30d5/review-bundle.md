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
  "detail": "run by the remote factory executor at 17cd333691538bcebad1934853008c08c438099a"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.7,
  "detail": "run by the remote factory executor at 17cd333691538bcebad1934853008c08c438099a"
 }
]
```

## lk-872288c3-0e92-4d51-ad18-65e1144b6dc9

- inputSha256: `4efe5d215d06c605ccef2df2d846149ef97a066a1220794cda2ecd0fc44fb2ea`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-c3d6289294de78d0e6eb6f2d (context), flemish-energy-decree-2010/p-d10739ff268779d4b7556cf5 (cited), flemish-energy-decree-2010/p-974534895b6a2ab570e698d5 (context), flemish-energy-decree-2010/p-7896c212c9d2a41d7f633c65 (context), flemish-energy-decree-2010/p-395066559418d9b096c27d53 (cited), flemish-energy-decree-2010/p-152f4671f4746db56f0da591 (context), flemish-energy-decree-2009/p-fec35aa385277d88b870c83e (context), flemish-energy-decree-2009/p-ee9fc4812325e08dc7241f7a (cited), flemish-energy-decree-2009/p-3d8f30a5d798ef5271921ad0 (context), flemish-energy-decree-2009/p-32b153004d516d1908ddfeaf (context), flemish-energy-decree-2009/p-b0eb01d70159bafe32ace7fe (cited), flemish-energy-decree-2009/p-45ebfb52dac74f3e4ba5991a (context), flemish-energy-decree-2009/p-ce289a8c65f644aa07002043 (context), flemish-energy-decree-2009/p-f3e3270558aba6e7250f0ec6 (cited), flemish-energy-decree-2009/p-c02d3eb6c9a01c89bac8b503 (context), flemish-energy-decree-2010/p-fb6c9cafc75113798a9697da (context), flemish-energy-decree-2010/p-5873610b28245c0d5d6e16fc (cited), flemish-energy-decree-2010/p-e780fc308fad666b0da5cca4 (context), flemish-energy-decree-2010/p-96007c69d09fd61d224daf8b (context), flemish-energy-decree-2010/p-fe04d8cfeaf9a1664b349d1c (cited), flemish-energy-decree-2010/p-5804142fb907709b840304d9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-872288c3-0e92-4d51-ad18-65e1144b6dc9","kind":"definition","title":"Energiebesluit art. 1.1.1, § 2, 110° (version to 31 December 2026, same wording from 1 January 2027): new construction (nieuwbouw) is erecting a new building, or erecting a large new part to an existing building with a protected volume over 800 m3 or with at least one dwelling unit","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-d10739ff268779d4b7556cf5","versionId":"1545945","versionStart":"2026-07-20","versionEnd":"2026-12-31","quote":"§ 2. In dit besluit wordt verstaan onder :"},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-395066559418d9b096c27d53","versionId":"1545945","versionStart":"2026-07-20","versionEnd":"2026-12-31","quote":"110° nieuwbouw : het optrekken van een nieuw gebouw of het optrekken van een groot nieuw deel aan een bestaand gebouw met een beschermd volume dat groter is dan 800 m3, of met minstens een wooneenheid, al dan niet voorafgegaan door sloopwerken, gedeeltelijke herbouw, herbouw, of het ontmantelen van een gebouw;"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-ee9fc4812325e08dc7241f7a","versionId":"1462758","versionStart":"2023-04-01","quote":"§ 1. Als er voor een gebouw EPB-eisen gelden volgens artikel 11.1.1, § 1, is de houder van de omgevingsvergunning voor stedenbouwkundige handelingen of de meldingsplichtige de aangifteplichtige."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-b0eb01d70159bafe32ace7fe","versionId":"1547365","versionStart":"2026-08-13","quote":"14° beschermd volume : het beschermde volume van het gebouw zoals dat gedefinieerd is in de Belgische norm of de door de Vlaamse overheid vastgelegde specificaties;"},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-f3e3270558aba6e7250f0ec6","versionId":"1547365","versionStart":"2026-08-13","quote":"139° wooneenheid : elke eenheid in een woongebouw die over de nodige woonvoorzieningen beschikt om autonoom te kunnen functioneren;"},{"id":"e6","sourceId":"flemish-energy-decree-2010","passageId":"p-5873610b28245c0d5d6e16fc","versionId":"1552302","versionStart":"2027-01-01","quote":"§ 2. In dit besluit wordt verstaan onder :"},{"id":"e7","sourceId":"flemish-energy-decree-2010","passageId":"p-fe04d8cfeaf9a1664b349d1c","versionId":"1552302","versionStart":"2027-01-01","quote":"110° nieuwbouw : het optrekken van een nieuw gebouw of het optrekken van een groot nieuw deel aan een bestaand gebouw met een beschermd volume dat groter is dan 800 m3, of met minstens een wooneenheid, al dan niet voorafgegaan door sloopwerken, gedeeltelijke herbouw, herbouw, of het ontmantelen van een gebouw;"}],"actor":{"text":"Nobody is addressed: the item defines a term for the whole Energiebesluit. It is used by whoever classifies the works for the EPB requirements, usually the permit holder or notifier as EPB declarant (Energy Decree art. 11.1.9, § 1), not specifically the contractor.","evidenceIds":["e1","e2","e3"]},"action":{"text":"New construction means erecting a new building, or erecting a large new part to an existing building with a protected volume over 800 m3 or with at least one dwelling unit, whether or not preceded by demolition works; the item also names partial rebuilding, rebuilding and dismantling a building.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Protected volume (beschermd volume) is the protected volume of the building as defined in the Belgian standard or the specifications laid down by the Flemish authorities (Energy Decree art. 1.1.3, 14°).","evidenceIds":["e4"]},{"text":"A dwelling unit (wooneenheid) is a unit in a residential building with the housing facilities needed to function autonomously (Energy Decree art. 1.1.3, 139°).","evidenceIds":["e5"]}],"timing":[{"text":"The same definition stands in the version from 1 January 2027.","evidenceIds":["e6","e7"]}],"quantities":[{"text":"New part to an existing building: more than 800 m3 protected volume, or at least one dwelling unit.","evidenceIds":["e2"]}],"limitations":["The definition stands in the version of art. 1.1.1 from 20 July 2026, which ends on 31 December 2026; the archived successor version from 1 January 2027 (Codex 1552302) has the same wording for this item. Dates are publisher metadata, not verified legal applicability; earlier versions are not archived.","The sentence is ambiguous: \"al dan niet voorafgegaan door sloopwerken, gedeeltelijke herbouw, herbouw, of het ontmantelen van een gebouw\" can mean that partial rebuilding, rebuilding and dismantling are themselves new construction, or only that new construction may be preceded by them. The difference matters for the applicable EPB requirements and is unresolved here.","A new part of at most 800 m3 without extra dwelling units falls under \"renovatie\" (112°, a). \"Met een beschermd volume dat groter is dan 800 m3\" is read as qualifying the new part, in line with 112°, a, which states this expressly.","Many EPB articles use \"nieuw op te richten\" or \"nieuwe\" instead of \"nieuwbouw\"; that these words follow this definition is not stated.","Whether given works fall in this category is a question of fact for the file; the paragraph names no authority that decides it. Research record only. No executable rule, compliance conclusion or government submission."]}
```

## lk-95b1a331-8136-49c8-bca6-7b067a928bc8

- inputSha256: `07280f666d35feb3041436b16f724e961b3d42edf75ae67c644a126803954475`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-c3d6289294de78d0e6eb6f2d (context), flemish-energy-decree-2010/p-d10739ff268779d4b7556cf5 (cited), flemish-energy-decree-2010/p-974534895b6a2ab570e698d5 (context), flemish-energy-decree-2010/p-7896c212c9d2a41d7f633c65 (context), flemish-energy-decree-2010/p-395066559418d9b096c27d53 (cited), flemish-energy-decree-2010/p-152f4671f4746db56f0da591 (context), flemish-energy-decree-2009/p-fec35aa385277d88b870c83e (context), flemish-energy-decree-2009/p-ee9fc4812325e08dc7241f7a (cited), flemish-energy-decree-2009/p-3d8f30a5d798ef5271921ad0 (context), flemish-energy-decree-2009/p-32b153004d516d1908ddfeaf (context), flemish-energy-decree-2009/p-b0eb01d70159bafe32ace7fe (cited), flemish-energy-decree-2009/p-45ebfb52dac74f3e4ba5991a (context), flemish-energy-decree-2010/p-fb6c9cafc75113798a9697da (context), flemish-energy-decree-2010/p-5873610b28245c0d5d6e16fc (cited), flemish-energy-decree-2010/p-e780fc308fad666b0da5cca4 (context), flemish-energy-decree-2010/p-96007c69d09fd61d224daf8b (context), flemish-energy-decree-2010/p-fe04d8cfeaf9a1664b349d1c (cited), flemish-energy-decree-2010/p-5804142fb907709b840304d9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-95b1a331-8136-49c8-bca6-7b067a928bc8","kind":"definition","title":"Energiebesluit art. 1.1.1, § 2, 111° (version to 31 December 2026, same wording from 1 January 2027): dismantling (ontmantelen) is converting a building of more than 3,000 m3 protected volume before the works, keeping the load-bearing structure but replacing the indoor-climate installations and at least 75% of the outer separating structures","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-d10739ff268779d4b7556cf5","versionId":"1545945","versionStart":"2026-07-20","versionEnd":"2026-12-31","quote":"§ 2. In dit besluit wordt verstaan onder :"},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-395066559418d9b096c27d53","versionId":"1545945","versionStart":"2026-07-20","versionEnd":"2026-12-31","quote":"111° ontmantelen : het verbouwen van een gebouw met een beschermd volume dat, voorafgaand aan de werken, groter is dan 3 000 m3, waarbij de dragende structuur van het gebouw behouden blijft, maar waarbij de installaties om een specifiek binnenklimaat te realiseren en minstens 75% van de scheidingsconstructies die grenzen aan de buitenomgeving worden vervangen;"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-ee9fc4812325e08dc7241f7a","versionId":"1462758","versionStart":"2023-04-01","quote":"§ 1. Als er voor een gebouw EPB-eisen gelden volgens artikel 11.1.1, § 1, is de houder van de omgevingsvergunning voor stedenbouwkundige handelingen of de meldingsplichtige de aangifteplichtige."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-b0eb01d70159bafe32ace7fe","versionId":"1547365","versionStart":"2026-08-13","quote":"14° beschermd volume : het beschermde volume van het gebouw zoals dat gedefinieerd is in de Belgische norm of de door de Vlaamse overheid vastgelegde specificaties;"},{"id":"e5","sourceId":"flemish-energy-decree-2010","passageId":"p-5873610b28245c0d5d6e16fc","versionId":"1552302","versionStart":"2027-01-01","quote":"§ 2. In dit besluit wordt verstaan onder :"},{"id":"e6","sourceId":"flemish-energy-decree-2010","passageId":"p-fe04d8cfeaf9a1664b349d1c","versionId":"1552302","versionStart":"2027-01-01","quote":"111° ontmantelen : het verbouwen van een gebouw met een beschermd volume dat, voorafgaand aan de werken, groter is dan 3 000 m3, waarbij de dragende structuur van het gebouw behouden blijft, maar waarbij de installaties om een specifiek binnenklimaat te realiseren en minstens 75% van de scheidingsconstructies die grenzen aan de buitenomgeving worden vervangen;"}],"actor":{"text":"Nobody is addressed: the item defines a term for the whole Energiebesluit. It is used by whoever classifies the works for the EPB requirements, usually the permit holder or notifier as EPB declarant (Energy Decree art. 11.1.9, § 1), not specifically the contractor.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Dismantling means converting a building whose load-bearing structure is kept while the installations for a specific indoor climate and at least 75% of the separating structures bordering the outside are replaced.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The building has a protected volume over 3,000 m3 before the works.","evidenceIds":["e2"]},{"text":"Protected volume (beschermd volume) is the protected volume of the building as defined in the Belgian standard or the specifications laid down by the Flemish authorities (Energy Decree art. 1.1.3, 14°).","evidenceIds":["e4"]}],"timing":[{"text":"The same definition stands in the version from 1 January 2027.","evidenceIds":["e5","e6"]}],"quantities":[{"text":"More than 3,000 m3 protected volume before the works; at least 75% of the outer separating structures replaced.","evidenceIds":["e2"]}],"limitations":["The definition stands in the version of art. 1.1.1 from 20 July 2026, which ends on 31 December 2026; the archived successor version from 1 January 2027 (Codex 1552302) has the same wording for this item. Dates are publisher metadata, not verified legal applicability; earlier versions are not archived.","All elements are cumulative. In a building of at most 3,000 m3 the same works are not dismantling under this item; partial rebuilding (46/2°) or major energy renovation (50°) must then be checked. How the 75% share is measured is not stated.","Not to be confused with the everyday meaning of taking a building down. Dismantling is excluded from \"renovatie\" (112°), \"functiewijziging\" (113°) and \"ingrijpende energetische renovatie\" (50°).","Whether given works fall in this category is a question of fact for the file; the paragraph names no authority that decides it. Research record only. No executable rule, compliance conclusion or government submission."]}
```

## lk-a3bae6f3-d246-46a5-873f-639baf252f37

- inputSha256: `64a4d9b56f636f2a5c09a2243203e19648668d10607abee07c64b05227f4b8e5`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-c3d6289294de78d0e6eb6f2d (context), flemish-energy-decree-2010/p-d10739ff268779d4b7556cf5 (cited), flemish-energy-decree-2010/p-974534895b6a2ab570e698d5 (context), flemish-energy-decree-2010/p-a6ed129b25d42fd3032830cf (context), flemish-energy-decree-2010/p-fefdee3c1a89aaa44de7fa6c (cited), flemish-energy-decree-2010/p-13a618f326bae84e2b8c23e0 (context), flemish-energy-decree-2009/p-fec35aa385277d88b870c83e (context), flemish-energy-decree-2009/p-ee9fc4812325e08dc7241f7a (cited), flemish-energy-decree-2009/p-3d8f30a5d798ef5271921ad0 (context), flemish-energy-decree-2010/p-fb6c9cafc75113798a9697da (context), flemish-energy-decree-2010/p-5873610b28245c0d5d6e16fc (cited), flemish-energy-decree-2010/p-e780fc308fad666b0da5cca4 (context), flemish-energy-decree-2010/p-88287c8ca7f8844a161b441e (context), flemish-energy-decree-2010/p-468516ec0598161f706a8331 (cited), flemish-energy-decree-2010/p-a7fb04f81bac8b86c5357a5c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a3bae6f3-d246-46a5-873f-639baf252f37","kind":"definition","title":"Energiebesluit art. 1.1.1, § 2, 47/2° (version to 31 December 2026, same wording from 1 January 2027): rebuilding (herbouw) is constructing a new building after the prior complete demolition of an existing building","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-d10739ff268779d4b7556cf5","versionId":"1545945","versionStart":"2026-07-20","versionEnd":"2026-12-31","quote":"§ 2. In dit besluit wordt verstaan onder :"},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-fefdee3c1a89aaa44de7fa6c","versionId":"1545945","versionStart":"2026-07-20","versionEnd":"2026-12-31","quote":"47/2° herbouw: het bouwen van een nieuw gebouw na de voorafgaande volledige sloop van een bestaand gebouw;"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-ee9fc4812325e08dc7241f7a","versionId":"1462758","versionStart":"2023-04-01","quote":"§ 1. Als er voor een gebouw EPB-eisen gelden volgens artikel 11.1.1, § 1, is de houder van de omgevingsvergunning voor stedenbouwkundige handelingen of de meldingsplichtige de aangifteplichtige."},{"id":"e4","sourceId":"flemish-energy-decree-2010","passageId":"p-5873610b28245c0d5d6e16fc","versionId":"1552302","versionStart":"2027-01-01","quote":"§ 2. In dit besluit wordt verstaan onder :"},{"id":"e5","sourceId":"flemish-energy-decree-2010","passageId":"p-468516ec0598161f706a8331","versionId":"1552302","versionStart":"2027-01-01","quote":"47/2° herbouw: het bouwen van een nieuw gebouw na de voorafgaande volledige sloop van een bestaand gebouw;"}],"actor":{"text":"Nobody is addressed: the item defines a term for the whole Energiebesluit. It is used by whoever classifies the works for the EPB requirements, usually the permit holder or notifier as EPB declarant (Energy Decree art. 11.1.9, § 1), not specifically the contractor.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Rebuilding means constructing a new building after the prior complete demolition (volledige sloop) of an existing building.","evidenceIds":["e1","e2"]},"timing":[{"text":"The same definition stands in the version from 1 January 2027.","evidenceIds":["e4","e5"]}],"limitations":["The definition stands in the version of art. 1.1.1 from 20 July 2026, which ends on 31 December 2026; the archived successor version from 1 January 2027 (Codex 1552302) has the same wording for this item. Dates are publisher metadata, not verified legal applicability; earlier versions are not archived.","If only part of the building is demolished, the definition of partial rebuilding (46/2°) is the one to check. Whether keeping foundations or a cellar excludes \"volledige sloop\" is not stated and is unknown.","Rebuilding is excluded from \"renovatie\" (112°) and \"ingrijpende energetische renovatie\" (50°).","Whether given works fall in this category is a question of fact for the file; the paragraph names no authority that decides it. Research record only. No executable rule, compliance conclusion or government submission."]}
```

## lk-e6cdcb22-446a-400b-af8f-494eb46aaf63

- inputSha256: `1863675b7e9f06f562cd84162d700f4da5e3331eb7b1945579b3f7ef7c34cf52`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-cc9eb74291e939f5a293bc2c (context), flemish-energy-decree-2010/p-eea9bafb0106b803be1ddab4 (cited), flemish-energy-decree-2010/p-1fcb983536f16b0c5bfc1f7d (context), flemish-energy-decree-2010/p-a8ffea5390e2e603f823a234 (context), flemish-energy-decree-2010/p-0b2205b0fa5c00b10c7caea2 (cited), flemish-energy-decree-2010/p-5642b37efec4129ba9c6eb51 (context), flemish-energy-decree-2010/p-1a4b09e2bd864e8c79ed5b02 (context), flemish-energy-decree-2010/p-979efdf8ebc0919ef15bd0f7 (cited), flemish-energy-decree-2010/p-891ed3edc4e3fb3cafc42768 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e6cdcb22-446a-400b-af8f-494eb46aaf63","kind":"obligation","title":"Flemish Energiebesluit art. 6.2.2, § 1 (version from 7 September 2023): a CHP-certificate (warmtekrachtcertificaten) expertise dossier is submitted by sending VEKA an application dossier with the items of § 1, 1° to 5°; the final application must be filed, on pain of inadmissibility, at the latest two years after commissioning or after completion of the substantial modification","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-eea9bafb0106b803be1ddab4","versionId":"1482778","versionStart":"2023-09-07","quote":"Een expertisedossier met betrekking tot warmtekrachtcertificaten wordt ingediend door een aanvraagdossier op te sturen naar het VEKA."},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-eea9bafb0106b803be1ddab4","versionId":"1482778","versionStart":"2023-09-07","quote":"Een aanvraagdossier bestaat uit :"},{"id":"e3","sourceId":"flemish-energy-decree-2010","passageId":"p-eea9bafb0106b803be1ddab4","versionId":"1482778","versionStart":"2023-09-07","quote":"1° een correct en volledig ingevuld aanvraagformulier, waarvan het model wordt bepaald door het VEKA en waarvan de vorm verschillend kan zijn naargelang van de gebruikte energiebron;"},{"id":"e4","sourceId":"flemish-energy-decree-2010","passageId":"p-eea9bafb0106b803be1ddab4","versionId":"1482778","versionStart":"2023-09-07","quote":"2° voor een warmtekrachtinstallatie met een elektrisch of mechanisch nominaal vermogen dat kleiner is dan of gelijk is aan 200 kW : technische bewijsstukken ter staving van de berekening van de warmtekrachtbesparing;"},{"id":"e5","sourceId":"flemish-energy-decree-2010","passageId":"p-eea9bafb0106b803be1ddab4","versionId":"1482778","versionStart":"2023-09-07","quote":"3° voor een warmtekrachtinstallatie met een elektrisch of mechanisch nominaal vermogen, groter dan 200 kW : de meetresultaten van de metingen die met behulp van de meetapparatuur, vermeld in 6.2.5, § 1, werden verricht, met een bijgevoegde berekeningsnota van de warmtekrachtbesparing;"},{"id":"e6","sourceId":"flemish-energy-decree-2010","passageId":"p-eea9bafb0106b803be1ddab4","versionId":"1482778","versionStart":"2023-09-07","quote":"4° voor een warmtekrachtinstallatie met een elektrisch of mechanisch nominaal vermogen van meer dan 200 kW : een keuringsverslag van een volgens NBN EN ISO/IEC 17020 geaccrediteerde keuringsinstantie, waarin de geaccrediteerde keuringsinstantie bevestigt dat de metingen die met behulp van de meetapparatuur, vermeld in 6.2.5, § 1, werden verricht, voldoen aan de voorwaarden, vermeld in artikel 6.2.5, § 1."},{"id":"e7","sourceId":"flemish-energy-decree-2010","passageId":"p-eea9bafb0106b803be1ddab4","versionId":"1482778","versionStart":"2023-09-07","quote":"Het keuringsverslag vermeldt ook de meterstand, de datum van indienstname en de gebruikte energiebron."},{"id":"e8","sourceId":"flemish-energy-decree-2010","passageId":"p-eea9bafb0106b803be1ddab4","versionId":"1482778","versionStart":"2023-09-07","quote":"5° voor een warmtekrachtinstallatie waarin afvalstoffen worden aangewend : een correct en volledig ingevuld inlichtingenformulier, waarvan het model wordt bepaald door de OVAM, met betrekking tot de verwerking van de afvalstoffen."},{"id":"e9","sourceId":"flemish-energy-decree-2010","passageId":"p-eea9bafb0106b803be1ddab4","versionId":"1482778","versionStart":"2023-09-07","quote":"De definitieve aanvraag voor de toekenning van warmtekrachtcertificaten wordt, op straffe van niet-ontvankelijkheid van de aanvraag, voor nieuwe warmtekracht-installaties ten laatste twee jaar na de datum van indienstneming van de installatie ingediend, of ten laatste twee jaar na de voltooiing van de ingrijpende wijziging als het een ingrijpende wijziging betreft."},{"id":"e10","sourceId":"flemish-energy-decree-2010","passageId":"p-0b2205b0fa5c00b10c7caea2","versionId":"1482778","versionStart":"2023-09-07","quote":"Voor projecten met een startdatum vanaf 1 januari 2020 kunnen geen expertisedossiers worden ingediend als de certificaatgerechtigde een onderneming in moeilijkheden is."},{"id":"e11","sourceId":"flemish-energy-decree-2010","passageId":"p-979efdf8ebc0919ef15bd0f7","versionId":"1414449","versionStart":"2021-01-01","quote":"Warmtekrachtcertificaten worden enkel toegekend voor de warmtekrachtbesparing die gerealiseerd werd door gebruik te maken van een warmtekrachtinstallatie die gelegen is in het Vlaamse Gewest, die voldoet aan de voorwaarden voor kwalitatieve warmtekrachtinstallaties, vermeld in bijlage I, die bij dit besluit is gevoegd."}],"actor":{"text":"Applicant (aanvrager) for CHP certificates under an expertise dossier; § 4 refers to the certificate beneficiary (certificaatgerechtigde).","evidenceIds":["e1","e10"]},"action":{"text":"Submit the expertise dossier by sending VEKA an application dossier consisting of: 1° a correctly and fully completed application form on VEKA's model; 2° for a CHP installation with a nominal electrical or mechanical power of at most 200 kW, technical supporting documents for the calculation of the CHP saving; 3° above 200 kW, the results of the measurements made with the measuring equipment of art. 6.2.5, § 1, with a calculation note of the CHP saving; 4° above 200 kW, an inspection report of an inspection body accredited under NBN EN ISO/IEC 17020 confirming that those measurements meet art. 6.2.5, § 1, which also states the meter reading, the commissioning date and the energy source used; 5° for a CHP installation using waste, a correctly and fully completed information form on OVAM's model on the processing of the waste.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8"]},"conditions":[{"text":"Context: CHP certificates are awarded only for CHP savings achieved with a CHP installation located in the Flemish Region that meets the quality conditions of annex I (art. 6.2.3); those conditions are not stated here.","evidenceIds":["e11"]}],"exceptions":[{"text":"For projects with a start date from 1 January 2020, no expertise dossier can be submitted if the certificate beneficiary is an undertaking in difficulty (art. 6.2.2, § 4; with the definitions of 'onderneming in moeilijkheden' and 'startdatum' stated in lk-723b0032-09d7-4e51-87d3-cd60bcdcd217).","evidenceIds":["e10"]}],"timing":[{"text":"The final application for the award of CHP certificates is filed, on pain of inadmissibility, at the latest two years after the commissioning date for new CHP installations, or at the latest two years after completion of a substantial modification.","evidenceIds":["e9"]}],"limitations":["Archived article 6.2.2., publisher version 1482778, recorded start 2023-09-07T00:00:00, recorded end unknown; these are source metadata, not verified legal applicability.","Related rules of art. 6.2.2 not stated here: VEKA's notice of an incomplete dossier within two months and the completion term (lk-103c20a0-fd83-490d-8e83-aa6ea61fa68d); the optional principle application (principe-aanvraag) for an installation not yet in operation or being substantially modified, and VEKA's principle decision; VEKA's decision within two months of the complete dossier (§ 2) and notice within five working days (§ 3). The VEKA and OVAM form models and any inspection-report model are set by those bodies and are not law in this record.","Only version 1482778 of art. 6.2.2 (from 7 September 2023, open-ended) and version 1414449 of art. 6.2.3 are archived in the Codex Vlaanderen consolidation; no later or future version of art. 6.2.2 is archived. The Codex consolidation is a reading aid; the authentic Belgian Official Gazette text and amendment chain were not checked and stay unknown.","LR5 improvement 2026-12-23: following blind Opus reviews claude-w25-rev-a (EXCEPTIONS and TIME, MAJOR) and claude-w25-rev-b (CONDITIONS, MAJOR) and GPT-6.2 reviews (CONDITIONS, MAJOR), the record now quotes the dossier items of § 1, 1° to 5°, the two-year inadmissibility deadline for the final application (no other ACTIVE record states it) and the § 4 bar for undertakings in difficulty, with the art. 6.2.3 scope as context; the title names art. 6.2.2, § 1. CURRENCY (MAJOR) is bounded by the version limitation. Arts. 6.2.2 and 6.2.3 re-read in the archived text.","Only the narrow cited claim is proposed; check surrounding conditions, exceptions, subsequent law and current applicability independently. No executable rule or entitlement."]}
```

## lk-e7c971bc-b5dc-4510-b7f9-9112648db6f2

- inputSha256: `e011231854a5d58b49942c2c4fc1dbb9bb95d50675107379fa1bfeb12b70b7be`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-e9db44510cd4d8b286de9997 (context), flemish-energy-decree-2010/p-fa8bf92af0effead3587a19b (cited), flemish-energy-decree-2010/p-8e8af39db2e5730b1e5b70ed (context), flemish-energy-decree-2009/p-d030e7d678baa89435ee3b0e (context), flemish-energy-decree-2009/p-883643dd6a8a7fb2e7bd4929 (cited), flemish-energy-decree-2009/p-1b9bf07febef307ac233e18d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e7c971bc-b5dc-4510-b7f9-9112648db6f2","kind":"prohibition","title":"Flemish Energiebesluit art. 6.1.15 (version from 1 January 2025): where large or grouped consumers within Energiedecreet art. 7.1.10, § 3, 5° surrender green electricity certificates themselves, the supplier cannot attach additional conditions to that self-surrender","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-fa8bf92af0effead3587a19b","versionId":"1512720","versionStart":"2025-01-01","quote":"De leverancier kan aan het zelf inleveren van groenestroomcertificaten geen bijkomende voorwaarden koppelen."},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-fa8bf92af0effead3587a19b","versionId":"1512720","versionStart":"2025-01-01","quote":"Indien de inlevering van groenestroomcertificaten gebeurt door grote verbruikers of gegroepeerde verbruikers zoals bepaald in artikel 7.1.10, § 3, 5° van het Energiedecreet van 8 mei 2009, melden zij dat ze zelf wensen in te leveren voor de inleveringsronde eindigend op 30 april van jaar n, ofwel vóór 1 oktober van jaar n-2 aan de betrokken leverancier ofwel bij het afsluiten van een nieuw leveringscontract."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-883643dd6a8a7fb2e7bd4929","versionId":"1540849","versionStart":"2026-03-21","versionEnd":"2027-10-31","quote":"5° de hoeveelheid elektriciteit waarvoor grote verbruikers of gegroepeerde verbruikers met een totaal verbruik van meer dan 5 GWh in naam van de certificaatplichtige groenestroomcertificaten hebben ingediend."},{"id":"e4","sourceId":"flemish-energy-decree-2010","passageId":"p-fa8bf92af0effead3587a19b","versionId":"1512720","versionStart":"2025-01-01","quote":"Indien de groenestroomcertificaten voor de inleveringsronde eindigend op 30 april van jaar n echter niet ingeleverd worden zoals gemeld voor 1 oktober van jaar n-2, kan de leverancier de boete voor te weinig ingeleverde groenestroomcertificaten zoals bepaald in artikel 13.3.5, § 1, 1°, verhalen op de verbruiker."},{"id":"e5","sourceId":"flemish-energy-decree-2010","passageId":"p-fa8bf92af0effead3587a19b","versionId":"1512720","versionStart":"2025-01-01","quote":"De Vlaamse Nutsregulator bepaalt de procedure voor de inlevering van groenestroomcertificaten om te voldoen aan de certificatenverplichting."}],"actor":{"text":"Supplier (leverancier) of the large or grouped consumer.","evidenceIds":["e1","e2"]},"action":{"text":"Cannot attach additional conditions to the self-surrender of green electricity certificates by the large or grouped consumer. This does not affect the supplier's statutory right, where the certificates for the round ending on 30 April of year n are not surrendered as notified before 1 October of year n-2, to recover from the consumer the fine for too few surrendered certificates of art. 13.3.5, § 1, 1°.","evidenceIds":["e1","e4"]},"conditions":[{"text":"The green electricity certificates are surrendered by large consumers or grouped consumers as defined in Energiedecreet art. 7.1.10, § 3, 5° (large or grouped consumers with a total consumption of more than 5 GWh that have submitted green electricity certificates in the name of the certificate-obligated party).","evidenceIds":["e2","e3"]},{"text":"The consumers notify that they wish to surrender themselves for the surrender round ending on 30 April of year n, either to the supplier concerned before 1 October of year n-2 or when concluding a new supply contract; the surrender procedure itself is set by the Vlaamse Nutsregulator.","evidenceIds":["e2","e5"]}],"limitations":["Archived article 6.1.15., publisher version 1512720, recorded start 2025-01-01T00:00:00, recorded end unknown; these are source metadata, not verified legal applicability.","The surrender procedure is set by the Vlaamse Nutsregulator (art. 6.1.15, first sentence, e5); that procedure is not archived as law and was not read. The consumers' separate report to the regulator (access points, periods, offtake and number of certificates) is not stated here. This record sets no surrender deadline; the certificate obligation and its deadlines in the Energiedecreet were not reconciled here and must not be derived from this clause.","Only version 1512720 of art. 6.1.15 (from 1 January 2025, open-ended) is archived in the Codex Vlaanderen consolidation; Energiedecreet art. 7.1.10, § 3, 5° has the same wording in version 1540849 (21 March 2026 to 31 October 2027) and in the future version 1547375 from 1 November 2027. The Codex consolidation is a reading aid; the authentic Belgian Official Gazette text and amendment chain were not checked and stay unknown.","LR5 improvement 2026-12-23: following blind Opus reviews claude-w25-rev-a and claude-w25-rev-b (CONDITIONS, MAJOR) and GPT-6.2 reviews (SCOPE, MAJOR), the record now states that the prohibition concerns self-surrender by large or grouped consumers of Energiedecreet art. 7.1.10, § 3, 5° (above 5 GWh) with their notification route, distinguishes the supplier's statutory fine recourse, and names the regulator's procedure as unread; the title names art. 6.1.15. CURRENCY (MAJOR) is bounded by the version limitation. Art. 6.1.15 and Energiedecreet art. 7.1.10 re-read in the archived text.","Only the narrow cited claim is proposed; check surrounding conditions, exceptions, subsequent law and current applicability independently. No executable rule or entitlement."]}
```

## lk-e8d354b7-09b3-4f8e-b5a1-726e3c9df04a

- inputSha256: `035bccef05a468047d2d5d6b52e557b85831f94a2bed65644a505f0d1bd7ade4`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-bb1975b01d992c64b96452a9 (context), flemish-energy-decree-2010/p-67f230aaeb9a8ccd6a5b87ac (cited), flemish-energy-decree-2010/p-3e5e2bf23a491936487cd332 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e8d354b7-09b3-4f8e-b5a1-726e3c9df04a","kind":"obligation","title":"Flemish Energiebesluit art. 6.1.5 (version from 1 January 2021): the certificate beneficiary of a green-electricity-certificate expertise dossier notifies VEKA immediately of changes affecting eligibility, the number of certificates or minimum support, or the beneficiary","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-67f230aaeb9a8ccd6a5b87ac","versionId":"1414437","versionStart":"2021-01-01","quote":"De certificaatgerechtigde van een expertisedossier meldt aan het VEKA onmiddellijk :"},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-67f230aaeb9a8ccd6a5b87ac","versionId":"1414437","versionStart":"2021-01-01","quote":"1° alle wijzigingen die ervoor kunnen zorgen dat niet langer voldaan wordt aan de voorwaarden voor de toekenning van groenestroomcertificaten, vermeld in de artikelen 6.1.3 en 6.1.4;"},{"id":"e3","sourceId":"flemish-energy-decree-2010","passageId":"p-67f230aaeb9a8ccd6a5b87ac","versionId":"1414437","versionStart":"2021-01-01","quote":"2° alle wijzigingen die een invloed kunnen hebben op het aantal toe te kennen groenestroomcertificaten, vermeld in artikel 6.1.8 tot en met 6.1.13, of die een invloed kunnen hebben op de bepaling van de minimumsteun voor de toe te kennen certificaten, vermeld in artikel 7.1.6 van het Energiedecreet van 8 mei 2009;"},{"id":"e4","sourceId":"flemish-energy-decree-2010","passageId":"p-67f230aaeb9a8ccd6a5b87ac","versionId":"1414437","versionStart":"2021-01-01","quote":"3° iedere wijziging met betrekking tot de natuurlijke of rechtspersoon waaraan de groenestroomcertificaten toegekend moeten worden, zoals vermeld in artikel 7.1.1.van het Energiedecreet van 8 mei 2009."},{"id":"e5","sourceId":"flemish-energy-decree-2010","passageId":"p-67f230aaeb9a8ccd6a5b87ac","versionId":"1414437","versionStart":"2021-01-01","quote":"De certificaatgerechtigde voor een productie-installatie met een elektrisch nominaal vermogen uit hernieuwbare energiebronnen van meer dan 1 MW, legt een nieuw keuringsverslag voor als vermeld in artikel 6.1.4, bij de melding van een wijziging als vermeld in het eerste lid, 2°."},{"id":"e6","sourceId":"flemish-energy-decree-2010","passageId":"p-67f230aaeb9a8ccd6a5b87ac","versionId":"1414437","versionStart":"2021-01-01","quote":"Wijzigingen in standaarddossiers, zoals vermeld in het eerste lid, worden door de certificaatgerechtigde gemeld aan de beheerder van het net, bedoeld in artikel 6.1.2., § 4."}],"actor":{"text":"Certificate beneficiary of an expertise dossier","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Notify VEKA of changes affecting eligibility, certificate quantity, minimum support or beneficiary identity","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Applies to expertise dossiers only; changes in standard dossiers are notified by the certificate beneficiary to the network operator referred to in art. 6.1.2, § 4, not to VEKA.","evidenceIds":["e1","e6"]},{"text":"For a production installation with a nominal electrical capacity from renewable energy sources of more than 1 MW, the notification of a change under 2° (changes that may affect the number of certificates or the minimum support) is accompanied by a new inspection report as referred to in art. 6.1.4.","evidenceIds":["e5","e3"]}],"timing":[{"text":"Immediately.","evidenceIds":["e1","e2","e3","e4"]}],"limitations":["Archived article 6.1.5., publisher version 1414437; start metadata 2021-01-01T00:00:00, end metadata unknown. Dates are not a current applicability conclusion.","Applies to expertise dossiers only: changes in standard dossiers are notified by the certificate beneficiary to the network operator referred to in art. 6.1.2, § 4, not to VEKA (e6). Related rules of art. 6.1.5 not stated here: VEKA may revoke or amend its decision under art. 6.1.2, § 2 after a 1° or 2° change, or where it has well-founded reasons, and may correct over- or under-allocation with retroactive effect after hearing the beneficiary; the beneficiary may appeal to the minister by registered letter within twenty days of receipt of VEKA's decision. The conditions of arts. 6.1.3, 6.1.4 and 6.1.8 to 6.1.13 and Energiedecreet arts. 7.1.1 and 7.1.6 are not restated. 'Immediately' (onmiddellijk) is not further defined.","Only version 1414437 of art. 6.1.5 (from 1 January 2021, open-ended) is archived in the Codex Vlaanderen consolidation; no later or future version is archived. The Codex consolidation is a reading aid; the authentic Belgian Official Gazette text and amendment chain were not checked and stay unknown.","LR5 improvement 2026-12-23: following GPT-6.2 reviews chatgpt-20261220-1724-c9e8 (COVERAGE, MAJOR) and chatgpt-20261220-1725-6d3e (CONDITIONS, MAJOR) and the Opus reviews (SCOPE/COVERAGE, MINOR), the record now quotes the above-1 MW new inspection report that accompanies a 2° change notification (the text names only 2°, not 1°) and the standard-dossier route to the network operator, and names VEKA's revocation and amendment powers; the title names art. 6.1.5. CURRENCY (MAJOR) is bounded by the version limitation. Art. 6.1.5 re-read in the archived text.","Proposed reading only. Independent review, operative dates, cross-references, implementing instruments and authentic publication must be checked before use as a rule."]}
```

## lk-f7e21c94-7c2b-4e19-9a3f-5e86d02bc174

- inputSha256: `eec618daa84aa0a3f209db9a94532d33ec8e121736147dd3c0c7b4b5487bd53a`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-a41a8213268cb83adc13ffbd (context), flemish-energy-decree-2010/p-df8cbde6c67b63fa63f0f8b9 (cited), flemish-energy-decree-2010/p-842b7e7a3df3776c9e4b351b (context), flemish-energy-decree-2010/p-4a44814030a1243a693dce52 (context), flemish-energy-decree-2010/p-f35aa7198109dd0fb6092f82 (cited), flemish-energy-decree-2010/p-98b4b963e73aafdb607f3194 (cited), flemish-energy-decree-2010/p-26a90008bcfcdb4e9469ff67 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f7e21c94-7c2b-4e19-9a3f-5e86d02bc174","kind":"financial","title":"Energiebesluit art. 7.18.2 § 2 (version from 10 September 2022): for a sector federation agreement subsidy, only personnel, operating and investment costs directly and exclusively linked to the project are eligible; personnel costs for at most 2 FTE a year are subsidised at 100% and operating and investment costs at a flat 15% of the subsidy for accepted personnel costs","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-df8cbde6c67b63fa63f0f8b9","versionId":"1454269","versionStart":"2022-09-10","quote":"§ 2. Alleen personeels-, werkings- en investeringskosten die direct en uitsluitend verbonden zijn aan het project, komen in aanmerking voor subsidiëring. Personeelskosten kunnen aanvaard worden voor maximaal 2 vte op jaarbasis. De aanvaarde personeelskosten worden gesubsidieerd voor 100%. De subsidie voor de werkings- en investeringskosten bedraagt forfaitair 15% van de subsidie voor de aanvaarde personeelskosten."},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-f35aa7198109dd0fb6092f82","versionId":"1454268","versionStart":"2022-09-10","quote":"kan conform dit hoofdstuk aan niet-commerciële instellingen steun worden verleend voor sectorfederatieovereenkomsten in het Vlaamse Gewest."},{"id":"e3","sourceId":"flemish-energy-decree-2010","passageId":"p-98b4b963e73aafdb607f3194","versionId":"1454270","versionStart":"2022-09-10","quote":"De niet-commerciële instellingen dienen een aanvraag voor een subsidie als vermeld in artikel 7.18.2, in na een oproep die de minister bekend maakt in het Belgisch Staatsblad."}],"actor":{"text":"Non-commercial institution (sector federation) applying, after a ministerial call published in the Belgian Official Gazette, for a sector federation agreement subsidy (arts. 7.18.1 and 7.18.3 § 1).","evidenceIds":["e2","e3"]},"action":{"text":"Claim only personnel, operating and investment costs directly and exclusively linked to project","evidenceIds":["e1"]},"quantities":[{"text":"Personnel costs up to two FTE annually, accepted personnel costs subsidised 100%, flat-rate operating/investment costs 15% of accepted personnel subsidy.","evidenceIds":["e1"]}],"limitations":["Archived Energiebesluit art. 7.18.2, publisher version 1454269 from 10 September 2022, no end date and no later version in the archive; arts. 7.18.1 (version 1454268) and 7.18.3 (version 1454270) also from 10 September 2022. The authentic Belgian Official Gazette text was not verified.","Art. 7.18.2 § 1 caps the subsidy at EUR 100,000 per sector federation agreement per year and assigns it through calls in which the minister sets the maximum support amount (lk-a41a8213-268c-483a-ac13-ffbdd4e5f6a7); § 3 limits an agreement to four years; art. 7.18.1 makes support subject to the available budget. These limits are not restated here.","Whether a call is open, its period and budget are not archived and stay unknown. A construction company that is a member of the sector federation is not itself the beneficiary.","Proposed reading only; not an executable rule or entitlement.","LR5 improvement 2026-12-23: the actor now names the non-commercial institution applying after a ministerial call (evidence e2, e3); the title names the article and version; the limitations cross-refer to the § 1 ceiling and § 3 duration and record the version facts."]}
```

## lk-f9cec5b0-5ad8-4681-aaee-022bd4e5f6a7

- inputSha256: `c4e94c53ea899569f7b793c6ef705e3bd5322274165d5fd89eafb6294881ed0a`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-cf445c85783899851a888001 (cited), flemish-energy-decree-2010/p-f9cec5b05ad8d6811aee022b (cited), flemish-energy-decree-2010/p-0e9325c44f942e1f53ae711a (context), flemish-energy-decree-2010/p-4c26f46cce178d2e18018a34 (context), flemish-energy-decree-2010/p-bc7d68d911463f477a2418e6 (cited), flemish-energy-decree-2010/p-b1852dc55be058ac8ba005e2 (context), flemish-energy-decree-2010/p-4821ad1e4800fadc2035e778 (cited), flemish-energy-decree-2010/p-53b70519656c81c66623aab1 (cited), flemish-energy-decree-2010/p-df9cdfbef905b42f9ba3b858 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f9cec5b0-5ad8-4681-aaee-022bd4e5f6a7","kind":"exception","title":"Energiebesluit art. 7.9.2/0 § 3 (version from 1 September 2022): by derogation from the interest rate of § 2, no interest is due on an energielening+ (for homes acquired by inheritance or gift from 1 January 2021 to 31 December 2022) if the borrower has met the conditions of art. 7.9.2/0/1","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-f9cec5b05ad8d6811aee022b","versionId":"1454622","versionStart":"2022-09-01","quote":"§ 3. In afwijking van § 2 is echter geen interest verschuldigd als de kredietnemer de voorwaarden heeft nageleefd die worden bepaald in artikel 7.9.2/0/1."},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-bc7d68d911463f477a2418e6","versionId":"1454622","versionStart":"2022-09-01","quote":"Het energiehuis kent een energielening+ toe aan natuurlijke personen die nieuwe eigenaars worden van niet-energiezuinige woningen of appartementen, die vanaf 1 januari 2021 tot en met 31 december 2022 via een erfenis of schenking in volle eigendom worden verworven."},{"id":"e3","sourceId":"flemish-energy-decree-2010","passageId":"p-cf445c85783899851a888001","versionId":"1454622","versionStart":"2022-09-01","quote":"De interestvoet van de energielening+ is gelijk aan de wettelijke rente zoals die geldt op het ogenblik dat de kredietovereenkomst wordt gesloten, met een minimum van 2%."},{"id":"e4","sourceId":"flemish-energy-decree-2010","passageId":"p-4821ad1e4800fadc2035e778","versionId":"1439327","versionStart":"2022-01-02","quote":"De niet-energiezuinige woning of het niet-energiezuinig appartement ligt in het Vlaamse Gewest."},{"id":"e5","sourceId":"flemish-energy-decree-2010","passageId":"p-53b70519656c81c66623aab1","versionId":"1439327","versionStart":"2022-01-02","quote":"Tegenover de energielening+ van maximaal 30.000 euro staat de resultaatsverbintenis in hoofde van de kredietnemer om binnen de vijf jaar na de datum van het openvallen van de erfenis of het aanvaarden van de schenking, waarvan het bewijs dient geleverd te worden, de niet-energiezuinige woning energetisch te renoveren tot minstens energielabel C en het niet-energiezuinige appartement tot minstens energielabel B."},{"id":"e6","sourceId":"flemish-energy-decree-2010","passageId":"p-53b70519656c81c66623aab1","versionId":"1439327","versionStart":"2022-01-02","quote":"Tegenover de energielening+ van maximaal 45.000 euro staat de resultaatsverbintenis in hoofde van de kredietnemer om binnen de vijf jaar na de datum van het openvallen van de erfenis of het aanvaarden van de schenking, de niet-energiezuinige woning energetisch te renoveren tot minstens energielabel B en het niet-energiezuinige appartement tot minstens energielabel A."},{"id":"e7","sourceId":"flemish-energy-decree-2010","passageId":"p-53b70519656c81c66623aab1","versionId":"1439327","versionStart":"2022-01-02","quote":"Tegenover de energielening+ van maximaal 60.000 euro staat de resultaatsverbintenis in hoofde van de kredietnemer om binnen de vijf jaar na de datum van het openvallen van de erfenis of het aanvaarden van de schenking, de niet-energiezuinige woning energetisch te renoveren tot minstens energielabel A."},{"id":"e8","sourceId":"flemish-energy-decree-2010","passageId":"p-53b70519656c81c66623aab1","versionId":"1439327","versionStart":"2022-01-02","quote":"De steun wordt verleend onder de ontbindende voorwaarde dat de grondige energetische renovatie of de sloop-en-heropbouw van de niet-energiezuinige woning of het niet-energiezuinige appartement wordt gerealiseerd."}],"actor":{"text":"Borrower of an energielening+: a natural person who became the new owner of a non-energy-efficient home or apartment acquired in full ownership by inheritance or gift from 1 January 2021 to 31 December 2022 (art. 7.9.2/0 § 1, third paragraph).","evidenceIds":["e2"]},"action":{"text":"By derogation from § 2 (statutory interest rate at the time the credit agreement is concluded, at least 2%), no interest is due if the borrower has met the conditions of art. 7.9.2/0/1.","evidenceIds":["e1","e3"]},"conditions":[{"text":"Art. 7.9.2/0/1 § 1: the home or apartment lies in the Flemish Region.","evidenceIds":["e4"]},{"text":"Art. 7.9.2/0/1 § 2: the support is granted under the resolutive condition that the thorough energy renovation or demolition and rebuilding is carried out; within five years of the opening of the inheritance or the acceptance of the gift, the borrower renovates a home to at least label C and an apartment to at least label B (loan up to EUR 30,000), a home to at least B and an apartment to at least A (loan up to EUR 45,000), or a home to at least A (loan up to EUR 60,000).","evidenceIds":["e8","e5","e6","e7"]}],"limitations":["Archived Energiebesluit art. 7.9.2/0, publisher version 1454622 from 1 September 2022, and art. 7.9.2/0/1, version 1439327 from 2 January 2022; no end date and no later version of either in the archive. The authentic Belgian Official Gazette text was not verified.","The acquisition window (1 January 2021 to 31 December 2022) is closed, but under art. 7.9.2/0 § 4 the loan runs up to twenty years, so the exemption can still matter for running loans. Art. 7.9.2/0/1 § 2/1 (same label requirement for all units created) and § 3 (ministerial rules on proof of acquisition) and the loan itself (lk-bc7d68d9-1146-4f47-aa24-18e6d4e5f6a7) are not restated here.","Proposed reading only; not current loan eligibility, not an executable rule or entitlement.","LR5 improvement 2026-12-23: the actor now names the natural-person borrower of the energielening+ and the acquisition window; the § 2 interest rate and the art. 7.9.2/0/1 conditions (Flemish Region, five-year label result obligation by loan tier, resolutive condition) were added with quotations (e2 to e8)."]}
```

## lk-fbd8a1e7-756a-47eb-ad45-d496ae2cb260

- inputSha256: `2b760f27f33b458320891f037ae59d332cd9d17752cedea6679d715e64c15444`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-3e8c750b8a27bbf7adc7bf86 (context), flemish-energy-decree-2010/p-50e8d67d7e72e0df5501297c (cited), flemish-energy-decree-2010/p-b5457853cb10d734c92a84e6 (context), flemish-energy-decree-2010/p-644e6de45eb2fe5f5dbd8c2b (context), flemish-energy-decree-2010/p-a154499f549e6c2870b58841 (cited), flemish-energy-decree-2010/p-161b068f659f8e363058334a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fbd8a1e7-756a-47eb-ad45-d496ae2cb260","kind":"threshold","title":"Energiebesluit art. 6.7.7 (version from 5 July 2024): VEKA may request roof-area and other monitoring data from public organisations that are the sole owner, leaseholder or holder of building rights of buildings, or from the electricity offtakers of those buildings, on an offtake point with a gross electricity offtake of more than 250 MWh per calendar year from 2021 and at least 100 MWh per calendar year from 2026","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-50e8d67d7e72e0df5501297c","versionId":"1508305","versionStart":"2024-07-05","quote":"De voormelde afgenomen brutohoeveelheid elektriciteit bedraagt minimaal 100 MWh per kalenderjaar vanaf het jaar 2026."},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-50e8d67d7e72e0df5501297c","versionId":"1508305","versionStart":"2024-07-05","quote":"Het VEKA kan de horizontale dakoppervlakte en andere gegevens die nodig zijn om de verplichtingen, vermeld in dit hoofdstuk, op te volgen en te controleren, opvragen bij publieke organisaties die de enige eigenaar, erfpachter of opstalhouder zijn van gebouwen, of bij afnemers van elektriciteit van die gebouwen, aangesloten op hetzelfde afnamepunt, met een afgenomen brutohoeveelheid elektriciteit van meer dan 250 MWh per kalenderjaar vanaf het jaar 2021."},{"id":"e3","sourceId":"flemish-energy-decree-2010","passageId":"p-a154499f549e6c2870b58841","versionId":"1471367","versionStart":"2023-06-24","quote":"In afwijking van artikel 6.7.2 tot en met 6.7.5 gelden de bepalingen in deze afdeling voor publieke organisaties als vermeld in artikel 7.7.3, §1, derde lid, van het Energiedecreet van 8 mei 2009, die de enige eigenaars, erfpachters of opstalhouders zijn van de gebouwen achter het afnamepunt, vermeld in artikel 6.7.7, eerste lid."}],"actor":{"text":"VEKA (may request the data); addressees: public organisations within art. 7.7.3 § 1, third paragraph, of the Energy Decree that are the sole owner, leaseholder or holder of building rights of the buildings, or the electricity offtakers of those buildings, connected to the same offtake point.","evidenceIds":["e2","e3"]},"action":{"text":"VEKA may request the horizontal roof area and other data needed to monitor and check the obligations of this chapter where the offtake point exceeds the threshold; this is a data-request threshold, not itself a PV installation obligation.","evidenceIds":["e2"]},"conditions":[{"text":"The section of arts. 6.7.6 ff. applies, by derogation from arts. 6.7.2 to 6.7.5, to public organisations that are the sole owners, leaseholders or holders of building rights of the buildings behind the offtake point referred to in art. 6.7.7, first paragraph.","evidenceIds":["e3"]}],"quantities":[{"text":"Gross electricity offtake on the offtake point of more than 250 MWh per calendar year from 2021; at least 100 MWh per calendar year from 2026.","evidenceIds":["e2","e1"]}],"limitations":["Archived Energiebesluit art. 6.7.7, publisher version 1508305 from 5 July 2024, no end date and no later version in the archive; art. 6.7.6 version 1471367 from 23 June 2023. The authentic Belgian Official Gazette text was not verified.","Art. 6.7.7 says 'minimaal 100 MWh' from 2026, while art. 6.7.8 § 1 (version from 16 April 2026) uses 'meer dan 100 MWh' for the PV obligation; the boundary at exactly 100 MWh is not resolved here. Through art. 6.7.6 the offtake point of art. 6.7.7, first paragraph also delimits the public-organisation section that contains the PV obligation of art. 6.7.8, which is a separate rule not stated here.","Art. 6.7.7, second paragraph (owners, leaseholders, holders of building rights or offtakers send the requested data within sixty days of receiving VEKA's request) is a separate duty and is not stated as a claim here.","Proposed reading only; no executable rule or entitlement.","LR5 improvement 2026-12-23: the actor now names VEKA and the public organisations or offtakers on the same offtake point (evidence e2, e3); the 250 MWh (from 2021) and 100 MWh (from 2026) thresholds, the art. 6.7.6 scope, the 'minimaal'/'meer dan' boundary question and the separate sixty-day reply duty are recorded."]}
```

## lk-fe8a217b-4f6c-4e21-b7d9-08ac35e1f692

- inputSha256: `e68b11698ac3c9adb509c3229c41fc6744fba5450c46a3c59b15e119ae762e2d`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-867211b9b699b7721d8e0776 (cited), flemish-energy-decree-2010/p-0594c8c73e1e78cbcd78d7f9 (cited), flemish-energy-decree-2010/p-c984186de090aaf02f135bdb (context), flemish-energy-decree-2010/p-e1195e3ec1fcc2961188364a (context), flemish-energy-decree-2010/p-399cfd02e9f07ed9acdaea90 (cited)

```json
{"schemaVersion":"1.1.0","id":"lk-fe8a217b-4f6c-4e21-b7d9-08ac35e1f692","kind":"deadline","title":"Energiebesluit art. 6.4.2 § 3 (version from 1 July 2022, closed window): an applicant for the premium covering the repeated charging of distribution tariffs after the annulment of the compensation scheme (decentralised production installations of at most 10 kVA) had to register via the web application of the electricity distribution system operator before 1 January 2023, failing which the application is inadmissible","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-0594c8c73e1e78cbcd78d7f9","versionId":"1449251","versionStart":"2022-07-01","quote":"§ 3. De aanvrager komt in aanmerking voor de premie, vermeld in paragraaf 1, als hij zich, op straffe van onontvankelijkheid van de aanvraag, uiterlijk voor 1 januari 2023 aanmeldt via een webapplicatie die de elektriciteitsdistributienetbeheerder of zijn werkmaatschappij ter beschikking stelt. De aanmelding bevat minstens al de volgende gegevens en documenten:"},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-399cfd02e9f07ed9acdaea90","versionId":"1449251","versionStart":"2022-07-01","quote":"Aan de elektriciteitsdistributienetbeheerders wordt een financiële openbaredienstverplichting opgelegd om netgebruikers die beschikken over een decentrale productie-installaties met een nominaal vermogen van maximaal 10 kVA, een premie te geven"},{"id":"e3","sourceId":"flemish-energy-decree-2010","passageId":"p-867211b9b699b7721d8e0776","versionId":"1449251","versionStart":"2022-07-01","quote":"1° de aanvrager was op 1 maart 2021 de afnemer van een toegangspunt waar ook een decentrale productie-installatie met een nominaal vermogen van maximaal 10 kVA op is aangesloten die in dienst genomen is in de periode van 1 januari 2006 tot en met 31 december 2020."},{"id":"e4","sourceId":"flemish-energy-decree-2010","passageId":"p-867211b9b699b7721d8e0776","versionId":"1449251","versionStart":"2022-07-01","quote":"3° voor de decentrale productie-installatie gold op 28 februari 2021 nog de regeling over de compensatie van injectie en afname, vermeld in artikel 15.3.5/12 van het Energiedecreet van 8 mei 2009, vernietigd bij arrest nr. 5/2021 van 14 januari 2021 van het Grondwettelijk Hof;"},{"id":"e5","sourceId":"flemish-energy-decree-2010","passageId":"p-867211b9b699b7721d8e0776","versionId":"1449251","versionStart":"2022-07-01","quote":"4° er is voor het toegangspunt in kwestie door de elektriciteitsdistributienetbeheerder een digitale meter geplaatst of een andere meter geplaatst die de injectie en afname afzonderlijk kan meten."}],"actor":{"text":"Applicant for the art. 6.4.2 premium paid by electricity distribution system operators to network users with a decentralised production installation of at most 10 kVA.","evidenceIds":["e1","e2"]},"action":{"text":"Register via network operator web application by the stated deadline or application is inadmissible","evidenceIds":["e1"]},"conditions":[{"text":"Eligibility under art. 6.4.2 § 2 (all conditions): on 1 March 2021 the applicant was the offtaker of an access point with a decentralised production installation of at most 10 kVA commissioned from 1 January 2006 to 31 December 2020; the installation was connected and injected during the twelve months before 1 March 2021 (or before the meter was placed, if later); the compensation scheme of art. 15.3.5/12 Energy Decree, annulled by Constitutional Court judgment 5/2021, still applied on 28 February 2021; and a digital meter or another meter measuring injection and offtake separately has been placed.","evidenceIds":["e3","e4","e5"]}],"timing":[{"text":"Before 1 January 2023.","evidenceIds":["e1"]}],"limitations":["Archived Energiebesluit art. 6.4.2, publisher version 1449251 from 1 July 2022, the only archived version, no end date. No amendment, extension or reopening of the deadline appears in the archive; the authentic Belgian Official Gazette text and any instrument not archived were not verified and stay unknown.","The registration must contain at least the applicant's identification and contact details, the account number for payment, the EAN number of the access point of the installation and a signed declaration on honour that the beneficiary paid the prosumer tariff (art. 6.4.2 § 3, 1° to 4°); the operator may ask for further data (§ 4). Premium amounts (§ 6) are not restated here (one premium per EAN: lk-42232b72).","Expired application window in this archived paragraph; not an open 2026 subsidy. Proposed reading only; no executable rule or entitlement.","LR5 improvement 2026-12-23: title and actor name the art. 6.4.2 premium; the § 2 eligibility conditions were added with quotations (e2 to e5); the registration content of § 3, 1° to 4° and the version facts are recorded."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-energy-decree-2010 p-c3d6289294de78d0e6eb6f2d (context by lk-872288c3-0e92-4d51-ad18-65e1144b6dc9, lk-95b1a331-8136-49c8-bca6-7b067a928bc8, lk-a3bae6f3-d246-46a5-873f-639baf252f37)

```text
§ 1. De begrippen en definities, vermeld in het decreet van 8 mei 2009 houdende algemene bepalingen betreffende het energiebeleid, zijn van toepassing op dit besluit.
```

### flemish-energy-decree-2010 p-d10739ff268779d4b7556cf5 (cited by lk-872288c3-0e92-4d51-ad18-65e1144b6dc9, lk-95b1a331-8136-49c8-bca6-7b067a928bc8, lk-a3bae6f3-d246-46a5-873f-639baf252f37)

```text
§ 2. In dit besluit wordt verstaan onder :
1° aangesloten wooneenheid of residentieel gebouw : wooneenheid of residentieel gebouw, aangesloten op het distributienet;
2° aanvraag tot het verkrijgen van een stedenbouwkundige vergunning : de aanvraag tot het verkrijgen van een stedenbouwkundige vergunning als vermeld in artikel 4.2.1 van de Vlaamse Codex Ruimtelijke Ordening, zoals dat artikel gold voor de wijziging ervan bij het decreet van 25 april 2014 betreffende de omgevingsvergunning;
2° /1 aardwarmte uit de diepe ondergrond: aardwarmte vanaf een diepte van ten minste 500 meter ten opzichte van het TAW-referentiepunt (Tweede Algemene Waterpassing);
3° afrekeningsfactuur : de factuur voor de afrekening van een gemeten, geschatte of conventioneel overeengekomen verbruik over een bepaalde periode, met uitzondering van de facturen voor de betaling van voorschotten;
3°/0 afvalstof: elke stof of elk voorwerp waarvan de houder zich ontdoet, voornemens is zich te ontdoen of zich moet ontdoen met uitzondering van stoffen die doelbewust zijn gewijzigd of besmet om aan die definitie te voldoen;
3° /0/1 afvalwarmte en -koude: de warmte of koude die onvermijdelijk als bijproduct in industriële of stroomopwekkingsinstallaties of in de tertiaire sector wordt opgewekt, die ongebruikt zou terechtkomen in lucht of water zonder verbinding met een stadsverwarmings- of -koelingssysteem, als een warmte-krachtkoppelingsproces is gebruikt of zal worden gebruikt of als warmtekrachtkoppeling niet haalbaar is;
3°/0/2 agrarisch gebied: gebied zoals vermeld in artikel 2.2.6, §2, tweede lid, 4°, a), van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009;
3° /1 Algemene Groepsvrijstellingsverordening: verordening EG nr. 651/2014 van de Commissie van 17 juni 2014 waarbij bepaalde categorieën steun op grond van de artikelen 107 en 108 van het Verdrag met de interne markt verenigbaar worden verklaard, en alle latere wijzigingen;
3/2° appartementengebouw of multifunctioneel gebouw: een gebouw met minstens twee wooneenheden, een wooneenheid en minstens een andere eenheid, of minstens twee andere eenheden waarover de energiefactuur voor verwarming, koeling of warmwatervoorziening verdeeld moet worden;
4° ...;
4° /1 ...;
5° batterij elektrisch voertuig : een motorvoertuig, uitgerust met een aandrijving die bestaat uit uitsluitend een niet-perifere elektromotor als energieomzetter met een elektrisch oplaadbaar energieopslagsysteem, dat extern kan worden opgeladen;
6° beglazing: geheel van sponning, en de ruit of ruiten bestaande uit glas of een ander transparant materiaal;
7° beschermde afnemer : huishoudelijke eindafnemer of huishoudelijke eindafnemer van thermische energie waarbij op het adres van de aansluiting minstens één persoon gedomicilieerd is die behoort tot de lijst van residentiële klanten met een laag inkomen of in een kwetsbare situatie, vermeld in artikel 4 van de Programmawet van 27 april 2007, in artikel 2 van het ministerieel besluit van 30 maart 2007 tot vaststelling van maximumprijzen voor de levering van aardgas aan de beschermde residentiële afnemers met een laag inkomen of in een kwetsbare positie en artikel 2 van het ministerieel besluit van 30 maart 2007 tot vaststelling van maximumprijzen voor de levering van elektriciteit aan de beschermde residentiële afnemers met een laag inkomen of in een kwetsbare positie.;
8° besluit 2012/21/EU: het besluit 2012/21/EU van de Europese Commissie van 20 december 2011 betreffende de toepassing van artikel 106, lid 2, van het Verdrag betreffende de werking van de Europese Unie op staatssteun in de vorm van compensatie voor de openbare dienst, verleend aan bepaalde met het beheer van diensten van algemeen economisch belang belaste ondernemingen;
8° /1 beveiligde zending: een van de hierna volgende betekeningswijzen:
a) een aangetekend schrijven;
b) een afgifte tegen ontvangstbewijs;
c) een andere door de Vlaamse Regering of de minister toegelaten betekeningswijze waarbij de datum van kennisgeving met zekerheid kan worden vastgesteld;
```

### flemish-energy-decree-2010 p-974534895b6a2ab570e698d5 (context by lk-872288c3-0e92-4d51-ad18-65e1144b6dc9, lk-95b1a331-8136-49c8-bca6-7b067a928bc8, lk-a3bae6f3-d246-46a5-873f-639baf252f37)

```text
9° ...;
9°/0 biomassabrandstoffen: gasvormige of vaste brandstoffen die uit biomassa worden geproduceerd;
9° /1 biomethaan : een gas uit organisch-biologische stof dat geproduceerd is met hernieuwbare energiebronnen waarvan de eigenschappen werden gewijzigd als gevolg van een fysische en/of chemische behandeling om het uitwisselbaar te maken met aardgas van het net of het aardgas gebruikt voor voertuigen;
10° biotransportbrandstof : biomassa die wordt aangewend om een voertuig aan te drijven;
10°/0 bosbiomassa: van bosbouw afkomstige biomassa;
10° /1 brandstofcelwagen: een motorvoertuig, uitgerust met een aandrijving die bestaat uit uitsluitend een niet-perifere elektromotor als energieomzetter, gevoed door een brandstofcel;
11° bruikbare vloeroppervlakte : de som van de brutovloeroppervlakten van alle vloerniveaus binnen het beschermde volume van het gebouw, berekend volgens de door het VEKA vastgelegde specificaties;
11° /0 bruto nominaal (elektrisch) vermogen: het bruto geïnstalleerd elektrisch vermogen dat de productie-installatie maximaal kan leveren, en dat niet softwarematig of op een andere manier wordt begrensd;
11° /1 bruto thermisch vermogen : het door de constructeur in de technische specificaties van de installatie vermelde maximaal thermisch vermogen, met uitsluiting van het ingaand thermisch vermogen;
11/1/1° burgerparticipatie: het betrekken van minstens 200 burgers door hen financieel te laten participeren, bijvoorbeeld door het aanbieden van aandelen via een coöperatieve vennootschap, of door het aanbieden van een obligatielening;".
11/2° cataloguswaarde : de aanbevolen catalogusprijs van het voertuig in nieuwe staat bij verkoop aan een particulier, exclusief opties en inclusief werkelijk betaalde belasting over de toegevoegde waarde, zonder rekening te houden met enige korting, vermindering, rabat of restorno. Indien het voertuig zonder batterij wordt verkocht, maar deze batterij wordt gehuurd of geleased, dan wordt bij de cataloguswaarde standaard de huurprijs van de batterij, inclusief BTW, voor een periode van 36 maanden gerekend;
11/3° centrale verbruiksmeter voor het warmte-, koelings- of warmwaterverbruik: een warmtemeter of een warmwatermeter om het verbruik van verwarming, koeling en warm water te meten, op te slaan en weer te geven, geïnstalleerd bij de warmtewisselaar of het leveringspunt als de verwarming, de koeling of de warmwatervoorziening van een gebouw geleverd wordt door een warmte- of koudenet of door een centrale bron die verschillende gebouwen bedient;
12° certificaatgerechtigde : natuurlijke persoon of rechtspersoon die recht heeft op groenestroomcertificaten, overeenkomstig artikel 7.1.1 van het Energiedecreet van 8 mei 2009, of op warmtekrachtcertificaten, overeenkomstig artikel 7.1.2 van het Energiedecreet van 8 mei 2009;
13° certificatenverplichting : verplichting tot het inleveren van een aantal groenestroomcertificaten of warmtekrachtcertificaten, als vermeld in respectievelijk artikel 7.1.10 en 7.1.11 van het Energiedecreet van 8 mei 2009;
14° certificatiesoftware niet-residentieel: de software die ter beschikking wordt gesteld door het VEKA aan de energiedeskundigen type D voor de certificering van een of meer types van bestaande niet-residentiële gebouwen, waarmee het energieprestatiecertificaat niet-residentiële gebouwen kan worden opgesteld en waarmee de berekende resultaten en de gegevens die aan de grondslag liggen van het energieprestatiecertificaat niet-residentiële gebouwen, kunnen worden doorgestuurd naar de energieprestatiecertificatendatabank;
15° certificatiesoftware residentieel: de software die ter beschikking wordt gesteld door het VEKA aan de energiedeskundigen type A voor de certificering van bestaande residentiële gebouwen en bestaande kleine niet-residentiële gebouwen, en waarmee het energieprestatiecertificaat residentiële gebouwen, het energieprestatiecertificaat gemeenschappelijke delen en het energieprestatiecertificaat kleine niet-residentiële gebouwen kan worden opgesteld en waarmee de berekende resultaten en de gegevens die aan de grondslag liggen van het energieprestatiecertificaat residentiële gebouwen, het energieprestatiecertificaat gemeenschappelijke delen en het energieprestatiecertificaat kleine niet-residentiële gebouwen kunnen worden doorgestuurd naar de energieprestatiecertificatendatabank;
15° /1 collectief woongebouw: een residentiële gebouweenheid waarbij verschillende personen die geen huishouden vormen samen wonen met uitzondering van welzijns- of gezondheidsvoorzieningen, internaten in een onderwijsinstelling, slaap-, verblijf- en leefruimtes in kazernes, religieuze gebouwen en penitentiaire voorzieningen;
16° collectieve huisvesting : huisvesting waarbij verschillende personen buiten gezinsverband in hetzelfde residentiële gebouw zijn gedomicilieerd;
16° /1 DABM : het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
17° dagmeter : elektriciteitsmeter waarmee het verbruik wordt gemeten tijdens de normale uren, zoals vastgelegd door de netbeheerder;
```

### flemish-energy-decree-2010 p-7896c212c9d2a41d7f633c65 (context by lk-872288c3-0e92-4d51-ad18-65e1144b6dc9, lk-95b1a331-8136-49c8-bca6-7b067a928bc8)

```text
101° unieke code : een code die op een unieke wijze het energieprestatiecertificaat residentiële gebouwen of niet-residentiële gebouwen identificeert en onder andere een unieke identificatie van de ligging van het gebouw en van de energiedeskundige respectievelijk type A of type D bevat;
101° /1 uniek loket: het unieke loket dat opgericht is bij het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021;
102° utiliteitsvoorzieningen : voorzieningen die nodig zijn voor de goede werking van de warmtekrachtinstallatie of de installatie voor productie van energie uit hernieuwbare energiebronnen, of die nodig zijn om de gebruikte energiebron voor de opwekking van elektriciteit of mechanische energie geschikt te maken;
102/1° van landbouw, aquacultuur, visserij of bosbouw afkomstige residuen: de residuen die rechtstreeks afkomstig zijn uit de landbouw, de aquacultuur, de visserij of de bosbouw, met uitsluiting van residuen van aanverwante bedrijfstakken of van verwerking;
102/2° vaste biomassa: vaste brandstof voor andere energiedoeleinden dan vervoer, waaronder elektriciteit, verwarming en koeling, die geproduceerd is uit biomassa;
102° /3 verbouwlening: de lening, vermeld in artikel 7.9.2/0/8;
102°/4 vereniging van mede-eigenaars: wat titel VII, hoofdstuk IX, afdeling II, onderafdeling I/2 betreft: de vereniging van mede-eigenaars zoals vermeld in artikel 3.86 van het Burgerlijk Wetboek, of, indien van toepassing, de deelvereniging of hoofdvereniging zoals vermeld in artikel 3.84, vierde lid, van het Burgerlijk Wetboek, elk voor de gemeenschappelijke delen waarvoor deze bevoegd zijn zoals bepaald in de basisakte;
103° verhuur :
a) de gewone huur, als het gaat over een verhuur over een periode van meer dan twee maanden, de onroerende leasing en de woninghuur van residentiële gebouwen of residentiële gebouweenheden;
b) de gewone huur, als het gaat over een verhuur over een periode van meer dan twee maanden, de handelshuur, de onroerende leasing en de concessies van niet-residentiële gebouwen of niet-residentiële gebouweenheden;
103° /1 verificatiebureau: de onafhankelijke en neutrale organisatie opgericht bij artikel 4 van de Energiebeleidsovereenkomst voor de verankering van en voor blijvende energie-efficiëntie in de Vlaamse energie-intensieve industrie;
104° ...;
104/1° vernieuwd constructieonderdeel : het constructieonderdeel waarvan de bestaande dragende structuur geheel of gedeeltelijk wordt vervangen;
104°/2 verordening (EU) 2023/2831: verordening (EU) 2023/2831 van de Commissie van 13 december 2023 betreffende de toepassing van de artikelen 107 en 108 van het Verdrag betreffende de werking van de Europese Unie op de-minimissteun;
104° /3 verwarmingssysteem: een combinatie van de bestanddelen die nodig zijn voor een vorm van inpandige luchtbehandeling, waardoor de temperatuur wordt verhoogd;
105° vestigingseenheid : een plaats die geografisch gezien geïdentificeerd kan worden door een adres, waar ten minste een activiteit van de onderneming, de niet-commerciële instelling of de publiekrechtelijke rechtspersoon wordt uitgeoefend of vanwaaruit de activiteit wordt uitgeoefend, als vermeld in artikel I.2, 16° van het Wetboek van economisch recht;
105/1° VLAREL : het besluit van de Vlaamse Regering van 19 november 2010 tot vaststelling van het Vlaams reglement inzake erkenningen met betrekking tot het leefmilieu;
105° /1/1. Voertuigdelen: het systematisch en beurtelings door vooraf bepaalde personen gebruiken van één of meerdere voertuigen tegen betaling via een vereniging voor voertuigdelen, met uitzondering van het gebruik van voertuigen bestemd voor gewone verhuur of huurkoop;
105/2° warmtekostenverdeler: een instrument om het energieverbruik van verwarmingsradiatoren onderling te verdelen;
105° /2/1 warmteopwekker: het onderdeel van een verwarmingssysteem dat nuttige warmte genereert via één of meerdere van de volgende processen:
```

### flemish-energy-decree-2010 p-395066559418d9b096c27d53 (cited by lk-872288c3-0e92-4d51-ad18-65e1144b6dc9, lk-95b1a331-8136-49c8-bca6-7b067a928bc8)

```text
a) de verbranding van brandstof in bijvoorbeeld een cv-ketel;
b) het joule-effect, dat plaatsvindt in de verwarmingselementen van een verwarmingssysteem met elektrische weerstand;
c) het opvangen van warmte uit de lucht, ventilatieafvoerlucht, of een water- of aardwarmtebron met behulp van een warmtepomp.
105/3° waterrijke gebieden: de gebieden met moerassen, vennen, veen- of plasgebieden, natuurlijk of kunstmatig, blijvend of tijdelijk, met stilstaand of stromend water, zoet, brak of zout, met inbegrip van zeewater, waarvan de diepte bij eb niet meer dan zes meter bedraagt;
106° welzijnsvoorziening : een organisatie die erkend is door de Vlaamse Gemeenschap en activiteiten uitoefent op het gebied van het gezin, het maatschappelijk welzijn, het onthaal en de integratie van inwijkelingen, de mindervaliden, de bejaarden, de jeugdbescherming en de sociale hulpverlening aan gedetineerden met het oog op hun sociale re-integratie, vermeld in artikel 5, § 1, II, van de bijzondere wet van 8 augustus 1980 tot hervorming der instellingen;
107° werkdag : elke dag van de week, met uitzondering van zaterdag, zondag en de wettelijke feestdagen;
107° /1 wettelijke rentevoet: wat hoofdstuk IX van titel VII betreft: de rentevoet zoals bepaald in artikel 2, § 1, van de wet van 5 mei 1865 betreffende de lening tegen interest;
108° Wonen-Vlaanderen : het intern verzelfstandigd agentschap zonder rechtspersoonlijkheid Wonen-Vlaanderen, opgericht bij het besluit van de Vlaamse Regering van 16 december 2005 tot oprichting van het intern verzelfstandigd agentschap zonder rechtspersoonlijkheid Wonen-Vlaanderen;
108° /1° woning: wat hoofdstuk IX van titel VII betreft: elk onroerend goed of het deel ervan dat ontworpen of aangepast is om afzonderlijk te worden gebruikt, dat hoofdzakelijk bestemd is voor de huisvesting, dat gelegen is in het Vlaamse Gewest, dat dient als hoofdverblijfplaats van een gezin of alleenstaande en waarvan één of meer uitsluitend natuurlijke personen eigenaar zijn;
108° /2° woongebouw: wat afdeling I, hoofdstuk IV van titel VI en hoofdstuk XI van titel VII betreft: een gebouw met minstens twee wooneenheden of een wooneenheid en minstens een niet-residentiële eenheid;
108° /3 Woonmaatschappij: de vennootschap zoals vermeld in artikel 4.36, § 1 van de Vlaamse Codex wonen van 2021
109° zelfopwekkingsinstallatie : een elektriciteitsopwekkingsinstallatie, zonder warmtebenuttiging, waarmee een natuurlijke of rechtspersoon elektriciteit produceert die hoofdzakelijk bestemd is voor eigen gebruik;
109/1° zero-emissie voertuig : een batterij elektrisch voertuig of een voertuig uitsluitend aangedreven door een elektrische motor gevoed door een brandstofcel;
110° nieuwbouw : het optrekken van een nieuw gebouw of het optrekken van een groot nieuw deel aan een bestaand gebouw met een beschermd volume dat groter is dan 800 m3, of met minstens een wooneenheid, al dan niet voorafgegaan door sloopwerken, gedeeltelijke herbouw, herbouw, of het ontmantelen van een gebouw;
111° ontmantelen : het verbouwen van een gebouw met een beschermd volume dat, voorafgaand aan de werken, groter is dan 3 000 m3, waarbij de dragende structuur van het gebouw behouden blijft, maar waarbij de installaties om een specifiek binnenklimaat te realiseren en minstens 75% van de scheidingsconstructies die grenzen aan de buitenomgeving worden vervangen;
112° renovatie: voor zover het geen ontmanteling, gedeeltelijke herbouw, herbouw of ingrijpende energetisch renovatie betreft:
a) het uitvoeren van aanpassingswerkzaamheden aan een bestaand gebouw, met inbegrip van het bouwen van een klein nieuw deel aan een bestaand gebouw, waarbij het nieuwe deel een beschermd volume heeft dat kleiner is dan of gelijk is aan 800 m® en geen extra wooneenheden bevat, al dan niet voorafgegaan door sloopwerken;
b) een functiewijziging met een beschermd volume kleiner dan of gelijk aan 800m3;
113° functiewijziging: de wijziging van de functie van een bestaand gebouw of een deel ervan, waarbij na de functiewijziging, in tegenstelling tot voordien energie verbruikt wordt om een specifieke binnentemperatuur te verkrijgen of de wijziging van industrie naar residentieel of niet-residentieel gebouw, als het geen ontmanteling betreft.
```

### flemish-energy-decree-2010 p-152f4671f4746db56f0da591 (context by lk-872288c3-0e92-4d51-ad18-65e1144b6dc9, lk-95b1a331-8136-49c8-bca6-7b067a928bc8)

```text
Als gereserveerde technische flexibiliteit wordt toegepast, ontvangen de netgebruiker en de gebruiker die aangesloten is op het plaatselijk vervoernet van elektriciteit een kostenreflectieve en transparante compensatie, die respectievelijk de elektriciteitsdistributienetbeheerder of de beheerder van het plaatselijk vervoernet van elektriciteit berekent aan de hand van ten minste de volgende elementen:
1° het flexibiliteitsvolume dat is berekend volgens de specificaties die de netbeheerder bepaald heeft conform artikel 4.1.6, § 1, 15°, van het Energiedecreet van 8 mei 2009. Het flexibiliteitsvolume, waaronder het referentieprofiel dat gebruikt wordt om het flexibiliteitsvolume van de productie-installatie te bepalen, wordt op kwartierbasis bepaald en benadert de werkelijk gemoduleerde energie zo goed mogelijk;
2° een compensatie voor de gemoduleerde energie die enkel negatief kan zijn wanneer de onbalansimpact van de modulatie wordt geneutraliseerd in de perimeter van de balanceringsverantwoordelijke, op basis van:
a) de waarde van de gederfde groenestroomcertificaten in geval van productie-installaties op basis van hernieuwbare bronnen die groenestroomcertificaten ontvangen;
b) de waarde van de gederfde warmte-krachtcertificaten in geval van warmte-krachtinstallaties die warmte-krachtcertificaten ontvangen;
c) de marktprijs voor de gederfde garanties van oorsprong;
d) een financiële neutralisatie van de modulatie, tenzij de impact van de modulatie wordt geneutraliseerd in de perimeter van de balanceringsverantwoordelijke;
e) de exploitatiekosten, zoals de brandstofkosten of de kosten voor het opladen van een elektriciteitsopslagfaciliteit, die door de producent of de elektriciteitsopslagfaciliteit werden opgelopen of vermeden door de modulatie, worden in rekening gebracht bij de compensatie voor de gemoduleerde energie;
3° in geval van warmte-krachtinstallaties, de door de exploitant aangetoonde aanvullende exploitatiekosten ten gevolge van back-upwarmtevoorziening en bijkomende afname;
4° in geval van productie-installaties of elektriciteitsopslagfaciliteiten die ondersteunende diensten of flexibiliteitsdiensten leveren aan een markpartij, een aanvullende compensatie voor de door de producent of de exploitant van de elektriciteitsopslagfaciliteit aangetoonde aanvullende kosten die rechtstreeks verbonden zijn aan de modulatie.
Met behoud van toepassing van het eerste lid, kan de elektriciteitsdistributienetbeheerder of de beheerder van het plaatselijk vervoernet van elektriciteit bij de berekening van de compensatie, vermeld in het eerste lid, bijkomende elementen hanteren, op voorwaarde dat deze elementen betrekking hebben op aanvullende exploitatiekosten en dat die de waarde van de compensatie verhogen. De aanvullende exploitatiekosten komen slechts in aanmerking wanneer ze aantoonbaar zijn, rechtstreeks het gevolg zijn van de modulatie en niet op een andere manier worden vergoed.
In afwijking van het eerste lid ontvangen de netgebruikers aangesloten op laagspanning, vermeld in artikel 3.1.34/1, eerste lid, 3°, in geval van toepassing van gereserveerde technische flexibiliteit ten minste een compensatie waarvan de elektriciteitsdistributienetbeheerder de hoogte jaarlijks tegen 31 oktober bepaalt, rekening houdend met de volgende elementen:
1° de gemiddelde prijs van elektriciteit voor afname en injectie en een productieverlies van 34 kWh/kVA van het gekende omvormervermogen:
a) er wordt uitgegaan van een verlies aan zelfverbruik van 12 kWh/kVA met een afnameprijs die wordt bepaald op basis van de gemiddelde afnameprijs van de afgelopen twaalf maanden, gerekend vanaf oktober van het voorgaande jaar tot en met september van het jaar van de uitbetaling van de compensatie, hierbij wordt uitgegaan van de gemiddelde afnameprijs voor die periode van een gezin met een verbruik van 3500 kWh zoals gepubliceerd door de Vlaamse Nutsregulator;
b) er wordt uitgegaan aan een verlies aan injectie van 22 kWh/kVA met een terugleververgoeding die wordt bepaald op basis van de gemiddelde terugleververgoeding van de afgelopen twaalf maanden, gerekend vanaf oktober van het voorgaande jaar tot en met september van het jaar van de uitbetaling van de compensatie, hierbij wordt uitgegaan van de terugleververgoeding voor die periode van een woning met een enkelvoudige meter zoals gepubliceerd door de Vlaamse Nutsregulator;
2° de waarde van de gederfde groenestroomcertificaten, er wordt uitgegaan van een productieverlies van 34 kWh/kVA en dit volgens de waarde van groenestroomcertificaten als vermeld in artikel 7.1.6 van het Energiedecreet van 8 mei 2009;
3° het vermogen van de decentrale productie-installatie.
De elektriciteitsdistributienetbeheerder publiceert de berekeningswijze en het bedrag van die compensatie jaarlijks op zijn website en betaalt die compensatie jaarlijks tegen 30 november. Het recht op compensatie begint vanaf de melding, vermeld in artikel 3.1.34/1, eerste lid, 3°, en loopt zolang de netgebruiker aangesloten op laagspanning door een lokale congestie wordt getroffen
```

### flemish-energy-decree-2009 p-fec35aa385277d88b870c83e (context by lk-872288c3-0e92-4d51-ad18-65e1144b6dc9, lk-95b1a331-8136-49c8-bca6-7b067a928bc8, lk-a3bae6f3-d246-46a5-873f-639baf252f37)

```text
De Vlaamse Regering bepaalt de voorwaarden waaraan de energiehuizen moeten voldoen om in het kader van de taken, vermeld in artikel 9.1.1, door het Vlaamse Gewest te worden aanvaard.
Onverminderd het eerste lid voldoet elk energiehuis om als kredietbemiddelaar of kredietgever als vermeld in artikel 9.1.1, 1°, op te treden minstens aan de volgende voorwaarden:
1° het beschikt over rechtspersoonlijkheid;
2° het beschikt over de nodige expertise en kritische capaciteit op technisch, juridisch, financieel en boekhoudkundig vlak;
3° het kan werken volgens het derde-investeerderprincipe en fungeren als lokale ESCO in het kader van de financiering van tussenkomsten voor de door de Vlaamse Regering vastgestelde doelgroep;
4° het kan de sociale begeleiding van de door de Vlaamse Regering vastgestelde doelgroep garanderen.
```

### flemish-energy-decree-2009 p-ee9fc4812325e08dc7241f7a (cited by lk-872288c3-0e92-4d51-ad18-65e1144b6dc9, lk-95b1a331-8136-49c8-bca6-7b067a928bc8, lk-a3bae6f3-d246-46a5-873f-639baf252f37)

```text
§ 1. Als er voor een gebouw EPB-eisen gelden volgens artikel 11.1.1, § 1, is de houder van de omgevingsvergunning voor stedenbouwkundige handelingen of de meldingsplichtige de aangifteplichtige.
Als een gebouw dat gebouwd moet worden of in aanbouw is, door de aangifteplichtige wordt vervreemd voor een EPB-aangifte is ingediend, of als de omgevingsvergunning voor stedenbouwkundige handelingen door de aangifte- plichtige wordt overgedragen voor een EPB-aangifte is ingediend, wordt respectievelijk de nieuwe eigenaar of de nieuwe houder van de omgevingsvergunning voor stedenbouwkundige handelingen de nieuwe aangifteplichtige als aan de volgende voorwaarden is voldaan:
1° op het moment van de vervreemding of overdacht van de omgevingsvergunning voor stedenbouwkundige handelingen is het gebouw nog niet voorlopig opgeleverd;
2° in de authentieke akte wordt vermeld dat de aangifteplicht wordt overgedragen en aan wie;
3° bij de authentieke akte wordt een tussentijds verslag overgedragen dat opgemaakt is door de verslaggever die door de oorspronkelijke aangifteplichtige is aangesteld, en dat is ondertekend door de verslaggever, de oorspronkelijke aangifteplichtige en de nieuwe aangifteplichtige. In het tussentijdse verslag worden alle maatregelen die uitgevoerd zijn of die uitgevoerd moeten worden om aan de EPB-eisen te voldoen, opgesomd en wordt vermeld wie voor de uitvoering van de verschillende maatregelen instaat;
4° de oorspronkelijke aangifteplichtige stelt de nodige gegevens van werken die door hem of in zijn opdracht zijn uitgevoerd, ter beschikking van de nieuwe aangifteplichtige om de definitieve EPB-aangifte op te stellen.
De Vlaamse Regering kan nadere regels bepalen voor de vaststelling van de vorm en de inhoud van het tussentijdse verslag, vermeld in het tweede lid, 3°.
```

### flemish-energy-decree-2009 p-3d8f30a5d798ef5271921ad0 (context by lk-872288c3-0e92-4d51-ad18-65e1144b6dc9, lk-95b1a331-8136-49c8-bca6-7b067a928bc8, lk-a3bae6f3-d246-46a5-873f-639baf252f37)

```text
§ 2. In afwijking van paragraaf 1 is bij een overeenkomst tussen een promotor-bouwheer en een natuurlijke persoon of een rechtspersoon, en die tot doel heeft een gebouw te verkopen, te bouwen of te verbouwen, de promotor-bouwheer altijd de aangifteplichtige, tenzij aan de volgende drie voorwaarden is voldaan:
1° in de authentieke akte wordt vermeld dat de aangifteplicht wordt overgedragen en aan wie;
2° bij de authentieke akte wordt een tussentijds verslag overgedragen dat opgemaakt is door de verslaggever die door de promotor-bouwheer is aangesteld, en dat is ondertekend door de verslaggever, de promotor-bouwheer en de nieuwe aangifteplichtige. In het tussentijdse verslag worden alle maatregelen die uitgevoerd zijn of die uitgevoerd moeten worden om aan de EPB-eisen te voldoen, opgesomd en wordt vermeld wie voor de uitvoering van de verschillende maatregelen zal instaan;
3° de promotor-bouwheer stelt na de beëindiging van de werken de nodige gegevens van de door hem of in zijn opdracht uitgevoerde werken, ter beschikking van de aangifteplichtige met het oog op het opstellen van de definitieve EPB-aangifte.
Het eerste lid is ook van toepassing op elke overeenkomst waarbij de Woningbouwwet van toepassing is of contractueel van toepassing is gemaakt.
De Vlaamse Regering kan nadere regels bepalen met betrekking tot de vaststelling van de vorm en de inhoud van het tussentijdse verslag, vermeld in het eerste lid, 2°.
```

### flemish-energy-decree-2009 p-32b153004d516d1908ddfeaf (context by lk-872288c3-0e92-4d51-ad18-65e1144b6dc9, lk-95b1a331-8136-49c8-bca6-7b067a928bc8)

```text
9° /2 afgeleide persoonsgegevens: persoonsgegevens die afgeleid kunnen worden uit de persoonsgegevens die in het kader van dit decreet verzameld worden;
10° afnamepunt : punt waar elektriciteit of aardgas van het net wordt afgenomen en verbruikt;
10° /1 afnamepunt voor thermische energie: punt waar thermische energie van het warmte- of koudenet wordt afgenomen en verbruikt;
10°/2 afnamepunt voor waterstof: punt waar waterstof van een waterstofnet wordt afgenomen en verbruikt;
11° afnemer : elke natuurlijke persoon of rechtspersoon die elektriciteit of aardgas afneemt om te voorzien in zijn eigen behoeftes;
11° /1 afnemer van thermische energie: elke natuurlijke persoon of rechtspersoon die thermische energie afneemt om te voorzien in zijn eigen behoeftes;
12° afsluiten : het buiten dienst stellen van de aansluiting of het ontzeggen van de toegang tot het net door de aansluiting af te koppelen van de installaties van de afnemer;
12° /0 aggregatie: een functie van een natuurlijke persoon of rechtspersoon die verschillende energiehoeveelheden voor afname, consumptie, productie of injectie combineert om op een elektriciteitsmarkt aan te kopen, te verkopen of te veilen;
12° /1 aggregator: een natuurlijke persoon of rechtspersoon die als dienstverrichter verschillende energiehoeveelheden van verschillende afnemers, tussenpersonen en producenten voor afname, consumptie, productie of injectie combineert om op een elektriciteitsmarkt aan te kopen, te verkopen of te veilen;
12° /2 algemene verordening gegevensbescherming: de verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van richtlijn 95/46/EG ("algemene verordening gegevensbescherming" of "AVG");
13° allocatie : toewijzing van energiehoeveelheden aan de verschillende marktpartijen;
13° /0 analoge meter: meter die op een elektromechanische manier energiestromen meet en registreert;
13° /1 bandingdeler : de bandingdeler is gelijk aan :
a) 97 euro per groenestroomcertificaat voor de berekening van de bandingfactor voor de toekenning van groenestroomcertificaten;
b) 35 euro per warmte-krachtcertificaat voor de berekening van de bandingfactor voor de toekenning van warmte-krachtcertificaten;
13° /2 bandingfactor : onrendabele top gedeeld door de bandingdeler;
13°/2/1 bedrijfsdatacentrum: een datacentrum dat door een onderneming wordt geëxploiteerd en dat uitsluitend tot doel heeft de benodigde informatietechnologieapparatuur van de onderneming te leveren en te beheren;
13° /3 beheerder van een gesloten distributienet: iedere natuurlijke persoon of rechtspersoon die exploitant is van een gesloten distributienet;
13°/4 beheerder van het vervoersnet: de instantie die overeenkomstig de federale Gaswet als beheerder van het vervoersnet is aangewezen;
13°/5 belangrijke investeringsbeslissing: een beslissing met concrete financiële gevolgen voor specifieke, individuele projecten met een aanzienlijke impact op het energieverbruik;
```

### flemish-energy-decree-2009 p-b0eb01d70159bafe32ace7fe (cited by lk-872288c3-0e92-4d51-ad18-65e1144b6dc9, lk-95b1a331-8136-49c8-bca6-7b067a928bc8)

```text
13°/6 beleidsbeslissing: de ontwikkeling, de evaluatie en uitvoering van beleid of regelgeving door nationale, regionale of lokale overheden met een aanzienlijke impact op het energieverbruik;
14° beschermd volume : het beschermde volume van het gebouw zoals dat gedefinieerd is in de Belgische norm of de door de Vlaamse overheid vastgelegde specificaties;
15° ...
16° bevrachter : rechtspersoon die een contract heeft afgesloten met een vervoeronderneming met betrekking tot het vervoer van aardgas tussen een of meer injectiepunten en afnamepunten op het vervoernet;
16/1° bijna-energieneutraal gebouw : een gebouw met een zeer hoge energieprestatie, waarbij de dichtbij nul liggende of zeer lage hoeveelheid energie die nog vereist is, in zeer aanzienlijke mate wordt geleverd uit hernieuwbare energiebronnen die ter plaatse of dichtbij wordt geproduceerd;
17° binnenmilieukwaliteit: het resultaat van een beoordeling van de omstan-digheden in een gebouw die de gezondheid en het welzijn van de bewo-ners beïnvloeden, op basis van parameters zoals de temperatuur, de voch-tigheid, de ventilatiesnelheid en de aanwezigheid van verontreinigende stoffen;
18° ...
18°/1 biobrandstoffen: vloeibare brandstoffen voor vervoer die geproduceerd zijn uit biomassa;
18° /1/1 biogas: gas uit de anaerobe vergisting van organisch-biologische stoffen;
18°/2 biomassa : de biologisch afbreekbare fractie van producten, afvalstoffen en residuen van biologische oorsprong uit de landbouw (met inbegrip van plantaardige en dierlijke stoffen), de bosbouw en aanverwante bedrijfstakken, met inbegrip van de visserij en de aquacultuur, alsmede de biologisch afbreekbare fractie van afval, met inbegrip van industrieel en huishoudelijk afval van biologische oorsprong;
19° BKG-installatie: een vaste technische eenheid met inrichtingen of activiteiten die in de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, als BKG-inrichting of activiteit zijn aangeduid, alsook andere op dezelfde locatie ten uitvoer gebrachte en daarmee rechtstreeks samenhangende inrichtingen of activiteiten die technisch in verband staan met de voormelde inrichtingen of activiteiten en die gevolgen kunnen hebben voor de emissies en de verontreiniging;
20° brandstofleveranciers : elke natuurlijke persoon of rechtspersoon die aan afnemers aardgas, stookolie, steenkool, methaan, butaan en propaan levert;
21° ...
22° bruto binnenlands energieverbruik : het primaire energieverbruik verminderd met de geleverde energie aan de internationale lucht- en scheepvaartbunkers;
22/1° Btot: de totale bandingcoëfficiënt, dat is de verhouding tussen het aantal toegekende, voor de certificatenverplichting aanvaardbare groenestroomcertificaten in kalenderjaar n-2 en de totale brutoproductie van groene stroom in het Vlaamse Gewest in datzelfde kalenderjaar zoals te rapporteren in het kader van de richtlijn 2009/28/EG en volgens de daarin vastgelegde berekeningsmethode;
23° budgetmeter : een budgetmeter voor elektriciteit of een budgetmeter voor aardgas;
24° budgetmeter voor aardgas: aardgasmeter met hulpkrediet die toelaat te werken via een systeem van voorafbetaling in het kader van een aan de netbeheerder opgelegde openbaredienstverplichting inzake de bescherming van huishoudelijke afnemers bij wanbetaling;
25° budgetmeter voor elektriciteit: elektriciteitsmeter met begrenzer en hulpkrediet die toelaat te werken via een systeem van voorafbetaling in het kader van een aan de netbeheerder opgelegde openbaredienstverplichting inzake de bescherming van huishoudelijke afnemers bij wanbetaling;
25°/0/0 congestiegebied: een gebied waar de elektriciteitsnetcapaciteit voor nieuwe aansluitingen of het verhogen van de capaciteit van bestaande aansluitingen op het elektriciteitsdistributienet of plaatselijk vervoernet van elektriciteit beperkt of niet beschikbaar is;
25°/0/2 colocatiedatacentrum: een datacentrum waarin een of meer klanten hun eigen netwerk of netwerken, servers en opslagapparatuur en -diensten installeren en beheren;
```

### flemish-energy-decree-2009 p-45ebfb52dac74f3e4ba5991a (context by lk-872288c3-0e92-4d51-ad18-65e1144b6dc9, lk-95b1a331-8136-49c8-bca6-7b067a928bc8)

```text
25° /0/3 datacentrum: een datacentrum als vermeld in bijlage A, punt 2.6.3.1.16, van verordening (EG) nr. 1099/2008, gewijzigd bij verordening (EU) 2022/132 van de Commissie van 28 januari 2022;
25°/1 datum van indienstneming : datum waarop een productie-installatie voor het eerst in dienst werd genomen of datum waarop een warmte-krachtinstallatie ingrijpend gewijzigd werd. Voor groenestroominstallaties is dit de datum waarop de productie-installatie voor het eerst elektriciteit uit een hernieuwbare energiebron produceerde. Voor warmte-krachtinstallaties is dat de datum waarop de eerste gelijktijdige productie van elektriciteit of mechanische energie, en nuttige warmte plaatsvond, of de datum waarop de laatste ingrijpende wijziging voor het eerst gelijktijdig elektriciteit of mechanische energie, en nuttige warmte produceerde;
25° /1/1 deelnemer aan flexibiliteit: een natuurlijke persoon of rechtspersoon die flexibiliteit aanbiedt aan de dienstverlener van flexibiliteit of in het kader van gereserveerde of niet-gereserveerde technische flexibiliteit aan de aanvrager van flexibiliteit;
25° /1/1/1 Departement Financiën en Begroting: het departement, vermeld in artikel 19 van het besluit van de Vlaamse Regering van 3 juni 2005 met betrekking tot de organisatie van de Vlaamse administratie;
25° /1/2 dienstverlener van flexibiliteit: een natuurlijke persoon of rechtspersoon die als dienstverrichter flexibiliteitsdiensten aan een of meer aanvragers van flexibiliteit levert of die flexibiliteit van zichzelf of van een of meer deelnemers aan flexibiliteit als flexibiliteitsdienst aan een of meer aanvragers van flexibiliteit levert;
25° /2 digitale meter: een elektronische meter die energiestromen en aanverwante fysische grootheden meet en registreert en die uitgerust is met een tweerichtingscommunicatiemiddel, dat ervoor zorgt dat de gegevens niet alleen lokaal, maar ook op afstand uitgelezen kunnen worden zodat de meter in staat is om op basis van de gegevens die hij lokaal of van op afstand ontvangt bepaalde acties uit te voeren;
26° directe lijn : een elektriciteitslijn met een nominale spanning die gelijk is aan of minder is dan 70 kilovolt, die een productieinstallatie met een afnemer verbindt;
27° directe leiding : elke leiding voor aardgasdistributie die geen deel uitmaakt van een aardgasdistributienet;
28° distributie : de activiteit die erin bestaat elektriciteit via elektrische lijnen met een nominale spanning die gelijk is aan of minder is dan 70 kilovolt, of aardgas via plaatselijke aardgasleidingen te brengen tot bij afnemers, de levering zelf niet inbegrepen;
29° distributienet : elektriciteitsdistributienet of aardgasdistributienet;
30° distributienetbeheerder : elektriciteitsdistributienetbeheerder of aardgasdistributienetbeheerder;
30° /0 dynamisch prijscontract: een contract waarin de prijsvariatie op de spotmarkten van elektriciteit, waaronder de day-ahead- en de intradaymarkten, wordt weerspiegeld in intervallen die ten minste overeenkomen met de marktvereffeningsperiode;
30° /0/1 EAN-code: code die bestaat uit achttien cijfers voor de unieke identificatie van een toegangspunt op het elektriciteits- of aardgasnet en die staat voor het begrip European Article Numbering;
30°/1 eigen site : het kadastrale perceel of de aansluitende kadastrale percelen van dezelfde natuurlijke persoon of rechtspersoon als eigenaar, erfpachter, opstalhouder of concessiehouder;
30/2° eilandwerking : de situatie waarin, met uitzondering van mobiele installaties,een productie-installatie in normale werking niet gekoppeld is aan :
a) het elektriciteitsdistributienet of daaraan gekoppelde gesloten distributienetten;
b) het plaatselijk vervoernet van elektriciteit of daaraan gekoppelde gesloten distributienetten;
c) het transmissienet of daaraan gekoppelde gesloten distributienetten of gesloten industriële netten als vermeld in artikel 2, 41°, van de federale Elektriciteitswet;
30°/3 eindgebruiker van thermische energie: een natuurlijke persoon of rechtspersoon die verwarming, koeling of warm water voor zijn eigen eindgebruik aankoopt, of een natuurlijke persoon of rechtspersoon die bewoner is van een afzonderlijk gebouw of van een eenheid in een appartementsgebouw of multifunctioneel gebouw dat beschikt over een warmte- of koudenet of een centrale bron voor verwarming, koeling of warm water, en die hiervan verwarming, koeling of warm water gebruikt, maar die geen rechtstreekse of individuele overeenkomst met de leverancier of warmte- of koudeleverancier heeft;
31° eindverbruiksector : ondernemingen en particulieren die energie afnemen of produceren om geheel of overwegend in de eigen energiebehoefte te voorzien;
```

### flemish-energy-decree-2009 p-ce289a8c65f644aa07002043 (context by lk-872288c3-0e92-4d51-ad18-65e1144b6dc9)

```text
127° verslaggever: de natuurlijke persoon of de rechtspersoon die in het kader van de energieprestatieregelgeving energieadvies aan de aangifteplichtige verstrekt en die instaat voor de decretaal verplichte rapporteringen, vermeld in titel XI, hoofdstuk I;
128° vervoersnet : het vervoersnet, vermeld in artikel 1, 10°, van de federale Gaswet;
129° vervoeronderneming : vervoeronderneming, vermeld in artikel 1, 9°, van de federale Gaswet;
130° ...;
131° Vlaamse Belastingdienst: het agentschap dat opgericht werd door het besluit van de Vlaamse Regering van 11 juni 2004 tot oprichting van het agentschap Vlaamse Belastingdienst;
131°/0 Vlaamse overheid: de entiteiten die vallen onder het toepassingsgebied van artikel I.3, 1°, van het Bestuursdecreet van 7 december 2018;
131°/0 Vlaamse Nutsregulator: de autonome dienst met rechtspersoonlijkheid, vermeld in het decreet van […] over de operationalisering van een Vlaamse Nutsregulator;
131°/0/1 Vlaamse Ombudsdienst: ombudsdienst, opgericht door het decreet van 7 juli 1998 houdende instelling van de Vlaamse Ombudsdienst;
131°/1 vloeibare biomassa : vloeibare brandstof voor energiedoeleinden andere dan vervoer, waaronder elektriciteit, verwarming en koeling, die geproduceerd is uit biomassa;
131/2° vollasturen :
a) voor groenestroomproductie is dit de netto groenestroomproductie over een bepaalde periode die in aanmerking komt voor groenestroomcertificaten, gedeeld door het nominaal vermogen uit hernieuwbare energiebronnen, rekening houdend met de groenfactor;
b) voor warmte-krachtbesparing is dit de netto warmte-krachtbesparing over een bepaalde periode die in aanmerking komt voor warmte-krachtcertificaten, gedeeld door het theoretisch vermogen aan warmte-krachtbesparing, dat berekend wordt op basis van de constructeursgegevens zoals die gebruikt werden voor het berekenen van de RPE die werd vastgelegd in de beslissing van de Vlaamse Nutsregulator;
131° /3 volledig geïntegreerde netwerkcomponenten: netwerkcomponenten die in het elektriciteitsdistributienet of het plaatselijk vervoernet van elektriciteit, met inbegrip van elektriciteitsopslagfaciliteiten, geïntegreerd zijn en die uitsluitend gebruikt worden om een veilig en betrouwbaar beheer van het elektriciteitsdistributienet of het plaatselijk vervoernet van elektriciteit te waarborgen, en niet voor balancerings- of congestiebeheer;
131° /4 vraagrespons: een vorm van flexibiliteit, namelijk de wijziging van het profiel van verbruik of de afname van elektriciteit door afnemers ten opzichte van hun normale of bestaande verbruikspatronen, in reactie op de externe signalen of lokaal gemeten netgerelateerde grootheden, of in reactie op de aanvaarding van het bod van de eindafnemer, individueel of via aggregatie, enerzijds om vraagvermindering of -verhoging voor een bepaalde prijs te verkopen op een elektriciteitsmarkt, de markt voor lokale congestie of op de georganiseerde markt, vermeld in artikel 2.4 van uitvoeringsverordening (EU) nr. 1348/2014 van de Commissie van 17 december 2014 inzake de informatieverstrekking overeenkomstig artikel 8, leden 2 en 6, van verordening (EU) nr. 1227/2011 van het Europees Parlement en de Raad betreffende de integriteit en transparantie van de groothandelsmarkt voor energie, of anderzijds om een dienst in het energiesysteem te verlenen;
132° ...;
133° wanbetaling : de niet-betaling of onvolledige betaling van minstens één elektriciteits- of aardgasfactuur;
133° /1 warmte- of koudeleverancier: elke natuurlijke persoon of rechtspersoon die thermische energie verkoopt via een warmte- of koudenet aan afnemers van thermische energie of aan tussenpersonen bij de levering van thermische energie;
133° /2 warmte- of koudenet: geheel van onderling verbonden leidingen en de daarmee verbonden hulpmiddelen die noodzakelijk zijn voor stadsverwarming of -koeling, met uitsluiting van netwerken op een industriële site;
133° /3 warmte- of koudenetbeheerder: de beheerder van een warmte- of koudenet;
133° /4 warmte- of koudeneteigenaar: de eigenaar van een warmte- of koudenet;
```

### flemish-energy-decree-2009 p-f3e3270558aba6e7250f0ec6 (cited by lk-872288c3-0e92-4d51-ad18-65e1144b6dc9)

```text
133° /5 warmte- of koudenetgebruiker: een natuurlijke persoon of rechtspersoon die warmte injecteert op of afneemt van een warmte- of koudenet;
133° /6 warmte- of koudeproducent: iedere natuurlijke persoon of rechtspersoon die thermische energie opwekt voor een warmte- of koudenet;
134° warmtedoorgangscoëfficiënt (of U-waarde) : de warmtedoorgang door een constructieonderdeel per eenheid van oppervlakte, eenheid van tijd en eenheid van temperatuurverschil tussen de omgevingen aan beide zijden van het deel, zoals die gedefinieerd is volgens de Belgische norm of de door de Vlaamse overheid vastgelegde specificaties;
135° warmtekrachtcertificaat : uniek, verhandelbaar, elektronisch en overdraagbaar immaterieel goed dat aantoont dat een bepaalde productie-installatie in een bepaalde periode een hoeveelheid primaire energiebesparing heeft gerealiseerd door gebruik te maken van kwalitatieve warmtekrachtkoppeling ten opzichte van een moderne referentiecentrale en een moderne referentieketel;
136° warmtekrachtinstallatie : installatie die in één proces thermische warmte en elektrische of mechanische energie opwekt;
137° warmtekrachtkoppeling : gelijktijdige opwekking in één proces van thermische warmte en elektrische of mechanische energie;
137/1° warmtepomp: voor wat de toepassing van titel VII, hoofdstuk VII, en titel X en XI betreft, een machine, toestel of installatie dat/die warmte uit de natuurlijke omgeving, zoals de lucht, het water of de bodem overdraagt aan gebouwen of industriële installaties door de natuurlijke warmtestroming om te keren van een lagere naar een hogere temperatuur of waar bij omkeerbare warmtepompen de warmtestroming ook van het gebouw naar de natuurlijke omgeving kan plaatsvinden;
137°/1/1 waterstof: elk product dat hoofdzakelijk bestaat uit waterstofmoleculen
137° /2 welzijnsvoorziening: een organisatie die erkend is door de Vlaamse Gemeenschap en activiteiten uitoefent op het gebied van het gezin, het maatschappelijk welzijn, het onthaal en de integratie van inwijkelingen, de mindervaliden, de bejaarden, de jeugdbescherming en de sociale hulpverlening aan gedetineerden met het oog op hun sociale re-integratie, vermeld in artikel 5, § 1, II, van de bijzondere wet van 8 augustus 1980 tot hervorming der instellingen;
138° werkmaatschappij : de privaatrechtelijke vennootschap waarin de distributienetbeheerder participeert of de publiekrechtelijke rechtspersoon die participeert in de distributienetbeheerder, die in naam en voor rekening van de distributienetbeheerder belast is met de exploitatie van zijn net en de toepassing van openbaredienstverplichtingen;
138° /0 Wonen in Vlaanderen: het intern verzelfstandigd agentschap dat is opgericht bij het besluit van de Vlaamse Regering van 16 december 2005 tot oprichting van het intern verzelfstandigd agentschap zonder rechtspersoonlijkheid Wonen in Vlaanderen;
138/1° Woningbouwwet: de wet van 9 juli 1971 tot regeling van de woningbouw en de verkoop van te bouwen of in aanbouw zijnde woningen;
139° wooneenheid : elke eenheid in een woongebouw die over de nodige woonvoorzieningen beschikt om autonoom te kunnen functioneren;
139° /1 zelfverbruik van energie: het zelf produceren en vervolgens momentaan verbruiken of opslaan van energie zonder dat de energie in het elektriciteitsdistributienet, het plaatselijk vervoernet van elektriciteit, een gesloten distributienet van elektriciteit of een warmtenet of koudenet geïnjecteerd wordt;
140° zorgwoning: gebouweenheid die voldoet aan de voorwaarden, vermeld in artikel 4.1.1, 18°, van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009.
```

### flemish-energy-decree-2009 p-c02d3eb6c9a01c89bac8b503 (context by lk-872288c3-0e92-4d51-ad18-65e1144b6dc9)

```text
Een netbeheerder en zijn werkmaatschappij kunnen geen activiteiten ondernemen inzake de levering van elektriciteit en aardgas, tenzij voor de levering ervan in het kader van een openbaredienstverplichting die door of krachtens dit decreet is opgelegd.
```

### flemish-energy-decree-2010 p-fb6c9cafc75113798a9697da (context by lk-872288c3-0e92-4d51-ad18-65e1144b6dc9, lk-95b1a331-8136-49c8-bca6-7b067a928bc8, lk-a3bae6f3-d246-46a5-873f-639baf252f37)

```text
§ 1. De begrippen en definities, vermeld in het decreet van 8 mei 2009 houdende algemene bepalingen betreffende het energiebeleid, zijn van toepassing op dit besluit.
```

### flemish-energy-decree-2010 p-5873610b28245c0d5d6e16fc (cited by lk-872288c3-0e92-4d51-ad18-65e1144b6dc9, lk-95b1a331-8136-49c8-bca6-7b067a928bc8, lk-a3bae6f3-d246-46a5-873f-639baf252f37)

```text
§ 2. In dit besluit wordt verstaan onder :
1° aangesloten wooneenheid of residentieel gebouw : wooneenheid of residentieel gebouw, aangesloten op het distributienet;
2° aanvraag tot het verkrijgen van een stedenbouwkundige vergunning : de aanvraag tot het verkrijgen van een stedenbouwkundige vergunning als vermeld in artikel 4.2.1 van de Vlaamse Codex Ruimtelijke Ordening, zoals dat artikel gold voor de wijziging ervan bij het decreet van 25 april 2014 betreffende de omgevingsvergunning;
2° /1 aardwarmte uit de diepe ondergrond: aardwarmte vanaf een diepte van ten minste 500 meter ten opzichte van het TAW-referentiepunt (Tweede Algemene Waterpassing);
3° afrekeningsfactuur : de factuur voor de afrekening van een gemeten, geschatte of conventioneel overeengekomen verbruik over een bepaalde periode, met uitzondering van de facturen voor de betaling van voorschotten;
3°/0 afvalstof: elke stof of elk voorwerp waarvan de houder zich ontdoet, voornemens is zich te ontdoen of zich moet ontdoen met uitzondering van stoffen die doelbewust zijn gewijzigd of besmet om aan die definitie te voldoen;
3° /0/1 afvalwarmte en -koude: de warmte of koude die onvermijdelijk als bijproduct in industriële of stroomopwekkingsinstallaties of in de tertiaire sector wordt opgewekt, die ongebruikt zou terechtkomen in lucht of water zonder verbinding met een stadsverwarmings- of -koelingssysteem, als een warmte-krachtkoppelingsproces is gebruikt of zal worden gebruikt of als warmtekrachtkoppeling niet haalbaar is;
3°/0/2 agrarisch gebied: gebied zoals vermeld in artikel 2.2.6, §2, tweede lid, 4°, a), van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009;
3° /1 Algemene Groepsvrijstellingsverordening: verordening EG nr. 651/2014 van de Commissie van 17 juni 2014 waarbij bepaalde categorieën steun op grond van de artikelen 107 en 108 van het Verdrag met de interne markt verenigbaar worden verklaard, en alle latere wijzigingen;
3/2° appartementengebouw of multifunctioneel gebouw: een gebouw met minstens twee wooneenheden, een wooneenheid en minstens een andere eenheid, of minstens twee andere eenheden waarover de energiefactuur voor verwarming, koeling of warmwatervoorziening verdeeld moet worden;
4° ...;
4° /1 ...;
5° batterij elektrisch voertuig : een motorvoertuig, uitgerust met een aandrijving die bestaat uit uitsluitend een niet-perifere elektromotor als energieomzetter met een elektrisch oplaadbaar energieopslagsysteem, dat extern kan worden opgeladen;
6° beglazing: geheel van sponning, en de ruit of ruiten bestaande uit glas of een ander transparant materiaal;
7° beschermde afnemer : huishoudelijke eindafnemer of huishoudelijke eindafnemer van thermische energie waarbij op het adres van de aansluiting minstens één persoon gedomicilieerd is die behoort tot de lijst van residentiële klanten met een laag inkomen of in een kwetsbare situatie, vermeld in artikel 4 van de Programmawet van 27 april 2007, in artikel 2 van het ministerieel besluit van 30 maart 2007 tot vaststelling van maximumprijzen voor de levering van aardgas aan de beschermde residentiële afnemers met een laag inkomen of in een kwetsbare positie en artikel 2 van het ministerieel besluit van 30 maart 2007 tot vaststelling van maximumprijzen voor de levering van elektriciteit aan de beschermde residentiële afnemers met een laag inkomen of in een kwetsbare positie.;
8° besluit 2012/21/EU: het besluit 2012/21/EU van de Europese Commissie van 20 december 2011 betreffende de toepassing van artikel 106, lid 2, van het Verdrag betreffende de werking van de Europese Unie op staatssteun in de vorm van compensatie voor de openbare dienst, verleend aan bepaalde met het beheer van diensten van algemeen economisch belang belaste ondernemingen;
8°/0 besluit (EU) 2025/2630: besluit (EU) 2025/2630 van de Europese Commissie van 16 december 2025 betreffende de toepassing van artikel 106, lid 2, van het Verdrag betreffende de werking van de Europese Unie op staatssteun in de vorm van compensatie voor de openbare dienst, verleend aan bepaalde met het beheer van diensten van algemeen economisch belang belaste ondernemingen en tot intrekking van Besluit 2012/21/EU;
8° /1 beveiligde zending: een van de hierna volgende betekeningswijzen:
a) een aangetekend schrijven;
b) een afgifte tegen ontvangstbewijs;
```

### flemish-energy-decree-2010 p-e780fc308fad666b0da5cca4 (context by lk-872288c3-0e92-4d51-ad18-65e1144b6dc9, lk-95b1a331-8136-49c8-bca6-7b067a928bc8, lk-a3bae6f3-d246-46a5-873f-639baf252f37)

```text
c) een andere door de Vlaamse Regering of de minister toegelaten betekeningswijze waarbij de datum van kennisgeving met zekerheid kan worden vastgesteld;
9° ...;
9°/0 biomassabrandstoffen: gasvormige of vaste brandstoffen die uit biomassa worden geproduceerd;
9° /1 biomethaan : een gas uit organisch-biologische stof dat geproduceerd is met hernieuwbare energiebronnen waarvan de eigenschappen werden gewijzigd als gevolg van een fysische en/of chemische behandeling om het uitwisselbaar te maken met aardgas van het net of het aardgas gebruikt voor voertuigen;
10° biotransportbrandstof : biomassa die wordt aangewend om een voertuig aan te drijven;
10°/0 bosbiomassa: van bosbouw afkomstige biomassa;
10° /1 brandstofcelwagen: een motorvoertuig, uitgerust met een aandrijving die bestaat uit uitsluitend een niet-perifere elektromotor als energieomzetter, gevoed door een brandstofcel;
11° bruikbare vloeroppervlakte : de som van de brutovloeroppervlakten van alle vloerniveaus binnen het beschermde volume van het gebouw, berekend volgens de door het VEKA vastgelegde specificaties;
11° /0 bruto nominaal (elektrisch) vermogen: het bruto geïnstalleerd elektrisch vermogen dat de productie-installatie maximaal kan leveren, en dat niet softwarematig of op een andere manier wordt begrensd;
11° /1 bruto thermisch vermogen : het door de constructeur in de technische specificaties van de installatie vermelde maximaal thermisch vermogen, met uitsluiting van het ingaand thermisch vermogen;
11/1/1° burgerparticipatie: het betrekken van minstens 200 burgers door hen financieel te laten participeren, bijvoorbeeld door het aanbieden van aandelen via een coöperatieve vennootschap, of door het aanbieden van een obligatielening;".
11/2° cataloguswaarde : de aanbevolen catalogusprijs van het voertuig in nieuwe staat bij verkoop aan een particulier, exclusief opties en inclusief werkelijk betaalde belasting over de toegevoegde waarde, zonder rekening te houden met enige korting, vermindering, rabat of restorno. Indien het voertuig zonder batterij wordt verkocht, maar deze batterij wordt gehuurd of geleased, dan wordt bij de cataloguswaarde standaard de huurprijs van de batterij, inclusief BTW, voor een periode van 36 maanden gerekend;
11/3° centrale verbruiksmeter voor het warmte-, koelings- of warmwaterverbruik: een warmtemeter of een warmwatermeter om het verbruik van verwarming, koeling en warm water te meten, op te slaan en weer te geven, geïnstalleerd bij de warmtewisselaar of het leveringspunt als de verwarming, de koeling of de warmwatervoorziening van een gebouw geleverd wordt door een warmte- of koudenet of door een centrale bron die verschillende gebouwen bedient;
12° certificaatgerechtigde : natuurlijke persoon of rechtspersoon die recht heeft op groenestroomcertificaten, overeenkomstig artikel 7.1.1 van het Energiedecreet van 8 mei 2009, of op warmtekrachtcertificaten, overeenkomstig artikel 7.1.2 van het Energiedecreet van 8 mei 2009;
13° certificatenverplichting : verplichting tot het inleveren van een aantal groenestroomcertificaten of warmtekrachtcertificaten, als vermeld in respectievelijk artikel 7.1.10 en 7.1.11 van het Energiedecreet van 8 mei 2009;
14° certificatiesoftware niet-residentieel: de software die ter beschikking wordt gesteld door het VEKA aan de energiedeskundigen type D voor de certificering van een of meer types van bestaande niet-residentiële gebouwen, waarmee het energieprestatiecertificaat niet-residentiële gebouwen kan worden opgesteld en waarmee de berekende resultaten en de gegevens die aan de grondslag liggen van het energieprestatiecertificaat niet-residentiële gebouwen, kunnen worden doorgestuurd naar de energieprestatiecertificatendatabank;
15° certificatiesoftware residentieel: de software die ter beschikking wordt gesteld door het VEKA aan de energiedeskundigen type A voor de certificering van bestaande residentiële gebouwen en bestaande kleine niet-residentiële gebouwen, en waarmee het energieprestatiecertificaat residentiële gebouwen, het energieprestatiecertificaat gemeenschappelijke delen en het energieprestatiecertificaat kleine niet-residentiële gebouwen kan worden opgesteld en waarmee de berekende resultaten en de gegevens die aan de grondslag liggen van het energieprestatiecertificaat residentiële gebouwen, het energieprestatiecertificaat gemeenschappelijke delen en het energieprestatiecertificaat kleine niet-residentiële gebouwen kunnen worden doorgestuurd naar de energieprestatiecertificatendatabank;
15° /1 collectief woongebouw: een residentiële gebouweenheid waarbij verschillende personen die geen huishouden vormen samen wonen met uitzondering van welzijns- of gezondheidsvoorzieningen, internaten in een onderwijsinstelling, slaap-, verblijf- en leefruimtes in kazernes, religieuze gebouwen en penitentiaire voorzieningen;
16° collectieve huisvesting : huisvesting waarbij verschillende personen buiten gezinsverband in hetzelfde residentiële gebouw zijn gedomicilieerd;
16° /1 DABM : het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
```

### flemish-energy-decree-2010 p-96007c69d09fd61d224daf8b (context by lk-872288c3-0e92-4d51-ad18-65e1144b6dc9, lk-95b1a331-8136-49c8-bca6-7b067a928bc8)

```text
100/2° uitkapbos: ongelijkjarig en meestal meersoortig bos waaruit periodiek bomen worden geoogst terwijl het bos tot in lengte van jaren in stand blijft. Hier vindt dus geen vlaktegewijze eindkap plaats;
101° unieke code : een code die op een unieke wijze het energieprestatiecertificaat residentiële gebouwen of niet-residentiële gebouwen identificeert en onder andere een unieke identificatie van de ligging van het gebouw en van de energiedeskundige respectievelijk type A of type D bevat;
101° /1 uniek loket: het unieke loket dat opgericht is bij het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021;
102° utiliteitsvoorzieningen : voorzieningen die nodig zijn voor de goede werking van de warmtekrachtinstallatie of de installatie voor productie van energie uit hernieuwbare energiebronnen, of die nodig zijn om de gebruikte energiebron voor de opwekking van elektriciteit of mechanische energie geschikt te maken;
102/1° van landbouw, aquacultuur, visserij of bosbouw afkomstige residuen: de residuen die rechtstreeks afkomstig zijn uit de landbouw, de aquacultuur, de visserij of de bosbouw, met uitsluiting van residuen van aanverwante bedrijfstakken of van verwerking;
102/2° vaste biomassa: vaste brandstof voor andere energiedoeleinden dan vervoer, waaronder elektriciteit, verwarming en koeling, die geproduceerd is uit biomassa;
102° /3 verbouwlening: de lening, vermeld in artikel 7.9.2/0/8;
102°/4 vereniging van mede-eigenaars: wat titel VII, hoofdstuk IX, afdeling II, onderafdeling I/2 betreft: de vereniging van mede-eigenaars zoals vermeld in artikel 3.86 van het Burgerlijk Wetboek, of, indien van toepassing, de deelvereniging of hoofdvereniging zoals vermeld in artikel 3.84, vierde lid, van het Burgerlijk Wetboek, elk voor de gemeenschappelijke delen waarvoor deze bevoegd zijn zoals bepaald in de basisakte;
103° verhuur :
a) de gewone huur, als het gaat over een verhuur over een periode van meer dan twee maanden, de onroerende leasing en de woninghuur van residentiële gebouwen of residentiële gebouweenheden;
b) de gewone huur, als het gaat over een verhuur over een periode van meer dan twee maanden, de handelshuur, de onroerende leasing en de concessies van niet-residentiële gebouwen of niet-residentiële gebouweenheden;
103° /1 verificatiebureau: de onafhankelijke en neutrale organisatie opgericht bij artikel 4 van de Energiebeleidsovereenkomst voor de verankering van en voor blijvende energie-efficiëntie in de Vlaamse energie-intensieve industrie;
104° ...;
104/1° vernieuwd constructieonderdeel : het constructieonderdeel waarvan de bestaande dragende structuur geheel of gedeeltelijk wordt vervangen;
104°/2 verordening (EU) 2023/2831: verordening (EU) 2023/2831 van de Commissie van 13 december 2023 betreffende de toepassing van de artikelen 107 en 108 van het Verdrag betreffende de werking van de Europese Unie op de-minimissteun;
104° /3 verwarmingssysteem: een combinatie van de bestanddelen die nodig zijn voor een vorm van inpandige luchtbehandeling, waardoor de temperatuur wordt verhoogd;
105° vestigingseenheid : een plaats die geografisch gezien geïdentificeerd kan worden door een adres, waar ten minste een activiteit van de onderneming, de niet-commerciële instelling of de publiekrechtelijke rechtspersoon wordt uitgeoefend of vanwaaruit de activiteit wordt uitgeoefend, als vermeld in artikel I.2, 16° van het Wetboek van economisch recht;
105/1° VLAREL : het besluit van de Vlaamse Regering van 19 november 2010 tot vaststelling van het Vlaams reglement inzake erkenningen met betrekking tot het leefmilieu;
105° /1/1. Voertuigdelen: het systematisch en beurtelings door vooraf bepaalde personen gebruiken van één of meerdere voertuigen tegen betaling via een vereniging voor voertuigdelen, met uitzondering van het gebruik van voertuigen bestemd voor gewone verhuur of huurkoop;
105/2° warmtekostenverdeler: een instrument om het energieverbruik van verwarmingsradiatoren onderling te verdelen;
```

### flemish-energy-decree-2010 p-fe04d8cfeaf9a1664b349d1c (cited by lk-872288c3-0e92-4d51-ad18-65e1144b6dc9, lk-95b1a331-8136-49c8-bca6-7b067a928bc8)

```text
105° /2/1 warmteopwekker: het onderdeel van een verwarmingssysteem dat nuttige warmte genereert via één of meerdere van de volgende processen:
a) de verbranding van brandstof in bijvoorbeeld een cv-ketel;
b) het joule-effect, dat plaatsvindt in de verwarmingselementen van een verwarmingssysteem met elektrische weerstand;
c) het opvangen van warmte uit de lucht, ventilatieafvoerlucht, of een water- of aardwarmtebron met behulp van een warmtepomp.
105/3° waterrijke gebieden: de gebieden met moerassen, vennen, veen- of plasgebieden, natuurlijk of kunstmatig, blijvend of tijdelijk, met stilstaand of stromend water, zoet, brak of zout, met inbegrip van zeewater, waarvan de diepte bij eb niet meer dan zes meter bedraagt;
106° welzijnsvoorziening : een organisatie die erkend is door de Vlaamse Gemeenschap en activiteiten uitoefent op het gebied van het gezin, het maatschappelijk welzijn, het onthaal en de integratie van inwijkelingen, de mindervaliden, de bejaarden, de jeugdbescherming en de sociale hulpverlening aan gedetineerden met het oog op hun sociale re-integratie, vermeld in artikel 5, § 1, II, van de bijzondere wet van 8 augustus 1980 tot hervorming der instellingen;
107° werkdag : elke dag van de week, met uitzondering van zaterdag, zondag en de wettelijke feestdagen;
107° /1 wettelijke rentevoet: wat hoofdstuk IX van titel VII betreft: de rentevoet zoals bepaald in artikel 2, § 1, van de wet van 5 mei 1865 betreffende de lening tegen interest;
108° Wonen-Vlaanderen : het intern verzelfstandigd agentschap zonder rechtspersoonlijkheid Wonen-Vlaanderen, opgericht bij het besluit van de Vlaamse Regering van 16 december 2005 tot oprichting van het intern verzelfstandigd agentschap zonder rechtspersoonlijkheid Wonen-Vlaanderen;
108° /1° woning: wat hoofdstuk IX van titel VII betreft: elk onroerend goed of het deel ervan dat ontworpen of aangepast is om afzonderlijk te worden gebruikt, dat hoofdzakelijk bestemd is voor de huisvesting, dat gelegen is in het Vlaamse Gewest, dat dient als hoofdverblijfplaats van een gezin of alleenstaande en waarvan één of meer uitsluitend natuurlijke personen eigenaar zijn;
108° /2° woongebouw: wat afdeling I, hoofdstuk IV van titel VI en hoofdstuk XI van titel VII betreft: een gebouw met minstens twee wooneenheden of een wooneenheid en minstens een niet-residentiële eenheid;
108° /3 Woonmaatschappij: de vennootschap zoals vermeld in artikel 4.36, § 1 van de Vlaamse Codex wonen van 2021
109° zelfopwekkingsinstallatie : een elektriciteitsopwekkingsinstallatie, zonder warmtebenuttiging, waarmee een natuurlijke of rechtspersoon elektriciteit produceert die hoofdzakelijk bestemd is voor eigen gebruik;
109/1° zero-emissie voertuig : een batterij elektrisch voertuig of een voertuig uitsluitend aangedreven door een elektrische motor gevoed door een brandstofcel;
110° nieuwbouw : het optrekken van een nieuw gebouw of het optrekken van een groot nieuw deel aan een bestaand gebouw met een beschermd volume dat groter is dan 800 m3, of met minstens een wooneenheid, al dan niet voorafgegaan door sloopwerken, gedeeltelijke herbouw, herbouw, of het ontmantelen van een gebouw;
111° ontmantelen : het verbouwen van een gebouw met een beschermd volume dat, voorafgaand aan de werken, groter is dan 3 000 m3, waarbij de dragende structuur van het gebouw behouden blijft, maar waarbij de installaties om een specifiek binnenklimaat te realiseren en minstens 75% van de scheidingsconstructies die grenzen aan de buitenomgeving worden vervangen;
112° renovatie: voor zover het geen ontmanteling, gedeeltelijke herbouw, herbouw of ingrijpende energetisch renovatie betreft:
a) het uitvoeren van aanpassingswerkzaamheden aan een bestaand gebouw, met inbegrip van het bouwen van een klein nieuw deel aan een bestaand gebouw, waarbij het nieuwe deel een beschermd volume heeft dat kleiner is dan of gelijk is aan 800 m® en geen extra wooneenheden bevat, al dan niet voorafgegaan door sloopwerken;
b) een functiewijziging met een beschermd volume kleiner dan of gelijk aan 800m3;
113° functiewijziging: de wijziging van de functie van een bestaand gebouw of een deel ervan, waarbij na de functiewijziging, in tegenstelling tot voordien energie verbruikt wordt om een specifieke binnentemperatuur te verkrijgen of de wijziging van industrie naar residentieel of niet-residentieel gebouw, als het geen ontmanteling betreft.
```

### flemish-energy-decree-2010 p-5804142fb907709b840304d9 (context by lk-872288c3-0e92-4d51-ad18-65e1144b6dc9, lk-95b1a331-8136-49c8-bca6-7b067a928bc8)

```text
§ 1. Het energiehuis voorziet, naast het verstrekken en beheren van leningen, in elke stad of gemeente binnen zijn werkingsgebied verplicht in de volgende dienstverlening en activiteiten:
1° inwoners informeren, adviseren en begeleiden door een laagdrempelig energieloket aan te bieden waar inwoners terecht kunnen met hun energievragen en vragen over woningkwaliteit;
2° gestructureerde basisinformatie aanbieden over minstens:
a) relevante gemeentelijke, provinciale, gewestelijke en federale energiebeleidsmaatregelen;
b) energiepremies en -leningen, inclusief leningen bij de financiële sector;
c) energetische renovatie;
d) woningkwaliteit;
e) de verbouwlening;
3° particulieren begeleiden en ondersteunen bij minstens:
a) de aanvragen van de premies en leningen, vermeld in punt 2°;
b) het uitvoeren van de leveranciersvergelijking en, in voorkomend geval, bij de wijziging van energieleverancier;
c) het aanvragen en vergelijken van offertes voor energetische renovatiewerken en renovatiewerken in het kader van de woningkwaliteit;
d) de voorbereiding en de uitvoering van energetische renovatiewerken en renovatiewerken in het kader van de woningkwaliteit, inclusief via een collectieve aanpak;
e) de interpretatie van thermografische informatie, de zonnekaart, de resultaten na een energiescan en het energieprestatiecertificaat;
4° uitvoerende lokale diensten coördineren, onder meer van de door de respectievelijke gemeente aangeduide uitvoerders van de energiescans, en, in voorkomend geval, correct doorverwijzen;
5° voor huishoudelijke afnemers van wie het inkomen, berekend conform artikel 5.186, eerste lid, 6° en 7°, tweede, derde en vierde lid, en artikel 5.187, eerste lid, van het Besluit Vlaamse Codex Wonen van 2021, niet hoger is dan de grenzen, vermeld in artikel 5.187, tweede lid, 2°, van het voormelde besluit, tot en met 31 juli 2032 één begeleidings- en ondersteuningstraject opstarten voor energetische renovatiewerken en renovatiewerken in het kader van de woningkwaliteit;
6° het opstarten tot en met 31 december 2026 van een renovatiebegeleiding bij de uitvoering van energetische investeringen en investeringen in het kader van de woningkwaliteit in residentiële gebouwen, gelegen in het Vlaamse Gewest, met een energieprestatiecertificaat dat niet ouder is dan 2019, met het oog op een verbetering tot energielabel C of beter in het geval van eengezinswoningen en collectieve woongebouwen met een label E of F, of een verbetering tot label B of beter voor wooneenheden met een label D, E of F, en waarbij de eigenaar behoort tot de doelgroep van:
a) huishoudelijke afnemers met een inkomen dat de inkomensgrenzen, vermeld in artikel 5.187, tweede lid, 3°, van het Besluit Vlaamse Codex Wonen van 2021, niet overstijgt en die de woning uiterlijk na de werken waarvoor de begeleiding is aangevraagd, en in elk geval binnen zesendertig maanden nadat de begeleiding werd toegekend zelf bewonen als hoofdverblijfplaats;
b) huishoudelijke afnemers die zich samen met een woonmaatschappij in een huurbelofte ertoe verbinden om de woning waarvoor de begeleiding werd aangevraagd, uiterlijk na de werken en voor een duur van minstens negen jaar te verhuren aan de betreffende woonmaatschappij met het oog op onderverhuring door de woonmaatschappij met een geldig conformiteitsattest, als vermeld in als vermeld in artikel 3.6 van de Vlaamse Codex Wonen van 2021, voor de gehele periode van onderverhuring;
c) huishoudelijke afnemers die op eer verklaren om de woning, die zij verhuren en waarvoor de begeleiding werd aangevraagd, uiterlijk na de uitvoering van de werken te verhuren aan een gezin of een alleenstaande met een huurovereenkomst op basis van titel 2 van het Vlaams Woninghuurdecreet van 9 november 2018, waarbij het gezin of de alleenstaande de woning gebruikt als hoofdverblijfplaats, aan een in de huurovereenkomst opgenomen huurprijs die werd vastgelegd op basis van het gemiddelde van de vork van de webtoepassing, vermeld in artikel 5.111 van de Vlaamse Codex Wonen van 2021, en die maximaal 900 euro bedraagt;
```

### flemish-energy-decree-2010 p-a6ed129b25d42fd3032830cf (context by lk-a3bae6f3-d246-46a5-873f-639baf252f37; excerpt; retrieve the complete passage with source.passages)

```text
b) over de nodige expertise en kritische capaciteit beschikken op technisch, juridisch, financieel en boekhoudkundig vlak;
c) kunnen werken volgens het derde investeerderprincipe en fungeren als lokale ESCO in het kader van de financiering van tussenkomsten voor de doelgroep;
d) de sociale begeleiding van de doelgroep kunnen garanderen;
34° energie-intensieve vestiging: een vestiging van een onderneming, niet-commerciële instelling of publiekrechtelijke rechtspersoon met een jaarlijks finaal energiegebruik van ten minste 0,1 PJ;
35° energieprestatiecertificaat bij de bouw : het certificaat waarin het resultaat is vermeld van de berekening van de totale energie-efficiëntie van een nieuw gebouw, uitgedrukt in een of meer numerieke indicatoren;
35° /1 ...;
35° /2 energieprestatiecertificaat kleine niet-residentiële gebouwen: het certificaat waarin het resultaat is vermeld van de berekening van de totale energie-efficiëntie van een bestaand kleine niet-residentiële eenheid, uitgedrukt in een of meer numerieke indicatoren;
35° /3 energieprestatiecertificaat gemeenschappelijke delen: het certificaat waarin het resultaat is vermeld van de berekening van de energie-efficiëntie van de gemeenschappelijke delen van een bestaand appartementsgebouw, uitgedrukt in één of meer numerieke indicatoren;
36° energieprestatiecertificaat niet-residentiële gebouwen: het certificaat waarin het resultaat is vermeld van de bepaling van de totale energie-efficiëntie van een bestaand niet-residentieel gebouw of een bestaande niet-residentiële eenheid, uitgedrukt in een of meer numerieke indicatoren;
37° energieprestatiecertificaat residentiële gebouwen : het certificaat waarin het resultaat is vermeld van de berekening van de totale energie-efficiëntie van een bestaand residentieel gebouw of een bestaande residentiële eenheid, uitgedrukt in één of meer numerieke indicatoren
38° energiescan: een doorlichting die, op basis van een bezoek ter plaatse, een eerste beeld geeft van de energiesituatie en het energiebesparingspotentieel op het vlak van gebouwschil, verwarming, sanitair warm water, verlichting, elektrische apparaten en gedrag, en waarbij tijdens het eerste bezoek de energiefactuur kan worden gescreend met het oog op optimalisatie op basis van onder meer een leveranciersvergelijking, premies voor energiebesparende investeringen kunnen worden toegelicht en op de plaatsen waar dat zinvol wordt geacht, spaarlampen, een spaardouchekop, radiatorfolie, buisisolatie, tochtstrips, een timer voor een waterboiler, een stroomverdeeldoos met schakelaar kunnen worden geplaatst en radiatoren kunnen worden ontlucht, of een daaropvolgende dienstverlening ofwel eenmalig een dienstverlening gericht op begeleiding op maat voor kwetsbare groepen ofwel dienstverlening gericht op begeleiding bij de uitvoering van energiebesparende investeringen. In tegenstelling tot het eerste type dienstverlening kan het tweede type dienstverlening wel meerdere malen uitgevoerd worden op voorwaarde dat hierbij telkens andere soorten investeringen beoogd worden;
39° energiezorgsysteem : een systeem dat systematisch het energieverbruik in eigen beheer controleert en dat tot eenvoudige ingrepen leidt om onnodig energieverbruik te vermijden en het duurzame energiebeleid te versterken. De energieboekhouding vormt het geraamte van energiezorg. Een energieaudit van een of meer entiteiten kan ook een onderdeel zijn van een energiezorgsysteem voor zover de resultaten ervan leiden tot concrete besparingsmaatregelen met controleerbare effecten. Ook de effectieve besparingsmaatregelen vormen een onderdeel van een energiezorgsysteem;
40° EPB-haalbaarheidsstudie : studie waaruit blijkt dat de technische, milieukundige en economische haalbaarheid van alternatieve energiesystemen voor de start van de bouw in aanmerking werd genomen;
40/1° EPN-eenheid : elke eenheid van aangrenzende lokalen die in hetzelfde gebouw liggen, die het voorwerp zijn van werken van dezelfde aard, die ontworpen of aangepast zijn om afzonderlijk te worden gebruikt en die een niet-residentiële bestemming hebben met uitzondering van industriële gebouwen;
40/2° EPW-eenheid : elke eenheid van aangrenzende lokalen die in hetzelfde gebouw liggen, die het voorwerp zijn van werken van dezelfde aard, die ontworpen of aangepast zijn om afzonderlijk te worden gebruikt, die een residentiële bestemming hebben en slechts één wooneenheid bevatten;
40° /3 ESCO : voor de toepassing van titel VII, hoofdstuk IX van dit besluit is het energiehuis de ESCO, en werkt volgens het derde-investeerdersprincipe voor de prioritaire doelgroep en waarbij de terugbetaling van de energielening gebeurt op basis van de terugverdientijd van de investering;
40° /3/1° expertisedossier: een dossier over de aanvraag tot toekenning van groenestroomcertificaten, warmte-krachtcertificaten en garanties van oorsprong aan een warmte-krachtinstallatie of installatie die elektriciteit produceert uit hernieuwbare energiebronnen, met uitzondering van zonne-energie, met inbegrip van de wijzigingen, rapporteringen en controles in dit dossier na de goedkeuring ervan;
40/4° externe koudelevering : voor de toepassing van titel IX worden volgende gevallen als externe koudelevering beschouwd : de distributie van thermische energie in de vorm van gekoelde vloeistoffen of gassen vanuit één of meerdere productie-installaties via een netwerk dat verbonden is met minstens twee gebouwen waarvan minstens één zich niet op de eigen site bevindt, voor het koelen van ruimten of processen;
40/5° externe warmtelevering : voor de toepassing van titel IX worden volgende gevallen als externe warmtelevering beschouwd : de distributie van thermische energie in de vorm van opgewarmde vloeistoffen of gassen vanuit één of meerdere productie-installaties via een netwerk dat verbonden is met minstens twee gebouwen waarvan minstens één zich niet op de eigen site bevindt, voor het verwarmen van ruimten of processen;
40° /6 factureringsinformatie: de informatie die word
[... 78 more characters]
```

### flemish-energy-decree-2010 p-fefdee3c1a89aaa44de7fa6c (cited by lk-a3bae6f3-d246-46a5-873f-639baf252f37)

```text
41° feitelijke waarde: de broeikasgasemissiereductie die bereikt wordt met bepaalde of met alle stappen van een specifiek productieproces voor vloeibare biomassa of biomassabrandstof. Ze wordt berekend conform de methode, vermeld in deel B van bijlage XI, die bij dit besluit is gevoegd;
41°/1 finaal energiegebruik: wat hoofdstuk V van titel VI betreft: het energetische eindverbruik van energiedragers waarbij de energie-inhoud ervan benut wordt in een vestiging van een onderneming, niet-commerciële instelling of publiekrechtelijke rechtspersoon;
41°/2 fotovoltaïsch-thermische installatie: een installatie die bestaat uit zonnepanelen die elektriciteit en nuttige warmte opwekt;
42° gasvormige biomassa: een gasvormige brandstof voor andere energiedoeleinden dan vervoer, waaronder elektriciteit, verwarming en koeling, die geproduceerd is uit biomassa;
43° ...;
44° gebouw:
a) voor de toepassing van titel VI, hoofdstuk IV, afdeling I, titel VIII, titel IX en titel IX/1, elk gebouw in zijn geheel of delen ervan die zijn ontworpen of aangepast om afzonderlijk te worden gebruikt en waarvoor energie verbruikt wordt om een specifieke binnentemperatuur te bereiken;
b) in afwijking van a), voor de toepassing van artikel 6.4.1/5/2, § 3, elk gebouw in zijn geheel of delen ervan die zijn ontworpen of aangepast om afzonderlijk te worden gebruikt en waar geen gebouwgebonden warmteafgiftetoestel voorzien is;
c) in afwijking van a), voor de toepassing van artikel 6.4.1/1/2, 6.4.1/5/2, § 1, § 2 en § 4 en artikel 7.14.1, elk gebouw in zijn geheel of delen ervan die zijn ontworpen of aangepast om afzonderlijk te worden gebruikt;
44° /1 gebouweenheid: de kleinste eenheid binnen een gebouw die voldoet aan al de volgende voorwaarden:
a) geschikt zijn voor woon-, bedrijfsmatige, of recreatieve doeleinden of een gemeenschappelijk deel zijn;
b) ontsloten worden via een eigen afsluitbare toegang vanaf de openbare weg, een erf of een gedeelde circulatieruimte;
c) in functioneel opzicht zelfstandig zijn;
45° geconcentreerde zonnethermie-installatie: een installatie die ingestraalde zonne-energie concentreert voor nuttige toepassing door van reflecterende oppervlakken gebruik te maken;
46° ...
46/2° gedeeltelijke herbouw: het bouwen van een nieuw gebouw na voorafgaande sloopwerken van een deel van een bestaand gebouw, al dan niet gecombineerd met de renovatie van overblijvende delen van het bestaande gebouw, waarbij het nieuwe deel een beschermd volume heeft dat groter is dan 800m3 of minstens een wooneenheid bevat of een renovatie van een bestaand gebouw, waarbij minstens 75% van de scheidingsconstructies die het totale beschermd volume van het gebouw na de werken omhullen en die grenzen aan de buitenomgeving, nieuw zijn;
47° gezondheidsvoorziening : een organisatie die erkend is door de Vlaamse Gemeenschap en activiteiten uitoefent op het gebied van de zorgverstrekking, de gezondheidsopvoeding en de preventieve gezondheidszorg, vermeld in artikel 5, § 1, I, van de bijzondere wet van 8 augustus 1980 tot hervorming der instellingen, met uitzondering van de voorzieningen werkzaam op het vlak van de medisch verantwoorde sportbeoefening;
47° /1 grote niet-residentiële eenheid: een niet-residentiële eenheid die geen kleine niet-residentiële eenheid is;
47°/1/1 herbebossing: het herstel van een bosareaal langs natuurlijke of kunstmatige weg, nadat de vorige begroeiing door het omhakken ervan of als gevolg van natuurlijke oorzaken, zoals brand of storm, is verwijderd;
47/2° herbouw: het bouwen van een nieuw gebouw na de voorafgaande volledige sloop van een bestaand gebouw;
```

### flemish-energy-decree-2010 p-13a618f326bae84e2b8c23e0 (context by lk-a3bae6f3-d246-46a5-873f-639baf252f37)

```text
47° /2/1 hoofdbestemming: voor een gebouweenheid die bestaat uit verschillende gebouwdelen met een verschillende bestemming, wordt de hoofdbestemming van de gebouweenheid bepaald op basis van de totale bruikbare vloeroppervlakte die ingenomen is door elke bestemming in de gebouweenheid. Als gebouwdelen met de bestemming industrie meer dan 70% van de bruikbare vloeroppervlakte innemen, is de hoofdbestemming industrie. In alle andere gevallen wordt de hoofdbestemming gelijkgesteld aan de bestemming van de gebouwdelen met een andere bestemming dan industrie die de grootste bruikbare vloeroppervlakte beslaan. Als er geen grootste bruikbare vloeroppervlakte bepaald kan worden, is de hoofdbestemming niet residentieel;
47° /3 hoofdkrediet: een hypothecair krediet met een onroerende bestemming, als vermeld in artikel I.9, 53/1°, van het Wetboek van economisch recht, dat uitsluitend of hoofdzakelijk bestemd is om het verwerven van woningen of appartementen te financieren, en dat wanneer er in dit kader meerdere kredieten werden afgesloten aan de volgende cumulatieve voorwaarden voldoet:
a) het hoofdkrediet kan nooit een overbruggingskrediet zijn;
b) het hoofdkrediet is het krediet dat betrekking heeft op het hoogste bedrag;
47° /3/1 horizontale dakoppervlakte: voor de toepassing van titel VI, hoofdstuk VII, de oppervlakte van de projectie van de buitenafmetingen van de overdekte constructie op een horizontaal vlak;
47/4° houtplantage: bos bestaande uit gelijkjarige bomen van één of enkele soorten, meestal exoten, aangelegd in een gelijkmatig verband door planten of zaaien met houtproductie als doel;
48° huishoudelijke eindafnemer : ofwel elke natuurlijke persoon die elektriciteit afneemt om te voorzien in zijn behoeften of die van de personen die samen met hem in de woning in kwestie verblijven, behalve als het leveringscontract voor de levering van elektriciteit op het afnamepunt in kwestie werd gesloten door een rechtspersoon, ofwel de eigenaar van de woning in kwestie, behalve als het leveringscontract voor de levering van elektriciteit op het afnamepunt in kwestie werd gesloten door een rechtspersoon;
48° /0 hypothecair krediet: een hypothecair krediet als vermeld in artikel I.9, 53/1°, van het Wetboek van economisch recht;
48/1° individuele verbruiksmeter voor het warmte-, koelings- of warmwaterverbruik: een instrument dat ontworpen is om het verbruik van verwarming, koeling en warm water in een eenheid te meten, op te slaan en weer te geven;
49° industrieel gebouw : gebouw dat bestemd is voor de productie, de bewerking, de opslag of manipulatie van goederen;
50° ingrijpende energetische renovatie : een functiewijziging met een beschermd volume groter dan 800 m3 of een renovatie waarbij minstens de opwekkers om een specifiek binnenklimaat te realiseren volledig worden vervangen en minstens 75% van de bestaande en nieuwe scheidingsconstructies die het beschermd volume omhullen en die grenzen aan de buitenomgeving worden geïsoleerd, voor zover het geen ontmanteling, gedeeltelijke herbouw of herbouw betreft;
50° /1 ingrijpende renovatie: voor de toepassing van titel IX/1, de renovatie van een gebouw of parkeergebouw, waarbij meer dan 25% van de oppervlakte van de bouwschil een renovatie ondergaat;
51° inspectieprotocol niet-residentieel: het document dat de minister bepaalt en dat de werkwijze vastlegt voor de opmaak van het EPC. De minister bepaalt minstens op welke wijze de inspectie ter plaatse wordt uitgevoerd, op welke wijze het projectdossier wordt samengesteld alsook de manier waarop de energiedeskundige type D de gegevens op een uniforme manier moet verzamelen, meten en omzetten bij gebruik van de certificatiesoftware niet-residentieel;
52° inspectieprotocol residentieel : het document dat de minister bepaalt en dat de werkwijze vastlegt voor de opmaak van het EPC. De minister bepaalt minstens op welke wijze de inspectie ter plaatse wordt uitgevoerd, op welke wijze het projectdossier wordt samengesteld alsook de manier waarop de energiedeskundige type A de gegevens op een uniforme manier moet verzamelen, meten en omzetten bij gebruik van de certificatiesoftware residentieel;
53° Inspectieprotocol : inspectieprotocol residentieel of inspectieprotocol niet-residentieel;
53° /1 integraal milieujaarverslag: het verslag waarvan het model is opgenomen in bijlage I die gevoegd is bij het besluit van de Vlaamse Regering van 2 april 2004 tot invoering van het integrale milieujaarverslag;
54° intern verzelfstandigd agentschap: een agentschap als vermeld in artikel III.1, tweede lid, van het bestuursdecreet van 7 december 2018;
55° inventaris van het bouwkundig erfgoed : de inventaris van het bouwkundig erfgoed, vermeld in artikel 4.1.1 van het Onroerenderfgoeddecreet van 12 juli 2013;
55° /1 investeerder: de natuurlijke persoon of rechtspersoon die de werkzaamheden financiert en aan wie de facturen voor de werkzaamheden gericht zijn
56° kantoorgebouw : gebouw dat bestemd is voor een dienstverleningsfunctie, waarin voornamelijk administratief werk wordt verricht, en waaronder ook de gebouwen vallen die bestemd zijn om te worden gebruikt voor de uitoefening van een vrij beroep als vermeld in artikel I.8, 35° van het Wetboek van economisch recht (tweede vermelding);
```

### flemish-energy-decree-2010 p-88287c8ca7f8844a161b441e (context by lk-a3bae6f3-d246-46a5-873f-639baf252f37)

```text
40° /6 factureringsinformatie: de informatie die wordt verstrekt op een factuur van een afnemer, afgezien van een betalingsverzoek;
41° feitelijke waarde: de broeikasgasemissiereductie die bereikt wordt met bepaalde of met alle stappen van een specifiek productieproces voor vloeibare biomassa of biomassabrandstof. Ze wordt berekend conform de methode, vermeld in deel B van bijlage XI, die bij dit besluit is gevoegd;
41°/1 finaal energiegebruik: wat hoofdstuk V van titel VI betreft: het energetische eindverbruik van energiedragers waarbij de energie-inhoud ervan benut wordt in een vestiging van een onderneming, niet-commerciële instelling of publiekrechtelijke rechtspersoon;
41°/2 fotovoltaïsch-thermische installatie: een installatie die bestaat uit zonnepanelen die elektriciteit en nuttige warmte opwekt;
42° gasvormige biomassa: een gasvormige brandstof voor andere energiedoeleinden dan vervoer, waaronder elektriciteit, verwarming en koeling, die geproduceerd is uit biomassa;
43° ...;
44° gebouw:
a) voor de toepassing van titel VI, hoofdstuk IV, afdeling I, titel VIII, titel IX en titel IX/1, elk gebouw in zijn geheel of delen ervan die zijn ontworpen of aangepast om afzonderlijk te worden gebruikt en waarvoor energie verbruikt wordt om een specifieke binnentemperatuur te bereiken;
b) in afwijking van a), voor de toepassing van artikel 6.4.1/5/2, § 3, elk gebouw in zijn geheel of delen ervan die zijn ontworpen of aangepast om afzonderlijk te worden gebruikt en waar geen gebouwgebonden warmteafgiftetoestel voorzien is;
c) in afwijking van a), voor de toepassing van artikel 6.4.1/1/2, 6.4.1/5/2, § 1, § 2 en § 4 en artikel 7.14.1, elk gebouw in zijn geheel of delen ervan die zijn ontworpen of aangepast om afzonderlijk te worden gebruikt;
44° /1 gebouweenheid: de kleinste eenheid binnen een gebouw die voldoet aan al de volgende voorwaarden:
a) geschikt zijn voor woon-, bedrijfsmatige, of recreatieve doeleinden of een gemeenschappelijk deel zijn;
b) ontsloten worden via een eigen afsluitbare toegang vanaf de openbare weg, een erf of een gedeelde circulatieruimte;
c) in functioneel opzicht zelfstandig zijn;
45° geconcentreerde zonnethermie-installatie: een installatie die ingestraalde zonne-energie concentreert voor nuttige toepassing door van reflecterende oppervlakken gebruik te maken;
46° ...
46/2° gedeeltelijke herbouw: het bouwen van een nieuw gebouw na voorafgaande sloopwerken van een deel van een bestaand gebouw, al dan niet gecombineerd met de renovatie van overblijvende delen van het bestaande gebouw, waarbij het nieuwe deel een beschermd volume heeft dat groter is dan 800m3 of minstens een wooneenheid bevat of een renovatie van een bestaand gebouw, waarbij minstens 75% van de scheidingsconstructies die het totale beschermd volume van het gebouw na de werken omhullen en die grenzen aan de buitenomgeving, nieuw zijn;
47° gezondheidsvoorziening : een organisatie die erkend is door de Vlaamse Gemeenschap en activiteiten uitoefent op het gebied van de zorgverstrekking, de gezondheidsopvoeding en de preventieve gezondheidszorg, vermeld in artikel 5, § 1, I, van de bijzondere wet van 8 augustus 1980 tot hervorming der instellingen, met uitzondering van de voorzieningen werkzaam op het vlak van de medisch verantwoorde sportbeoefening;
47° /1 grote niet-residentiële eenheid: een niet-residentiële eenheid die geen kleine niet-residentiële eenheid is;
47°/1/1 herbebossing: het herstel van een bosareaal langs natuurlijke of kunstmatige weg, nadat de vorige begroeiing door het omhakken ervan of als gevolg van natuurlijke oorzaken, zoals brand of storm, is verwijderd;
```

### flemish-energy-decree-2010 p-468516ec0598161f706a8331 (cited by lk-a3bae6f3-d246-46a5-873f-639baf252f37)

```text
47/2° herbouw: het bouwen van een nieuw gebouw na de voorafgaande volledige sloop van een bestaand gebouw;
47° /2/1 hoofdbestemming: voor een gebouweenheid die bestaat uit verschillende gebouwdelen met een verschillende bestemming, wordt de hoofdbestemming van de gebouweenheid bepaald op basis van de totale bruikbare vloeroppervlakte die ingenomen is door elke bestemming in de gebouweenheid. Als gebouwdelen met de bestemming industrie meer dan 70% van de bruikbare vloeroppervlakte innemen, is de hoofdbestemming industrie. In alle andere gevallen wordt de hoofdbestemming gelijkgesteld aan de bestemming van de gebouwdelen met een andere bestemming dan industrie die de grootste bruikbare vloeroppervlakte beslaan. Als er geen grootste bruikbare vloeroppervlakte bepaald kan worden, is de hoofdbestemming niet residentieel;
47° /3 hoofdkrediet: een hypothecair krediet met een onroerende bestemming, als vermeld in artikel I.9, 53/1°, van het Wetboek van economisch recht, dat uitsluitend of hoofdzakelijk bestemd is om het verwerven van woningen of appartementen te financieren, en dat wanneer er in dit kader meerdere kredieten werden afgesloten aan de volgende cumulatieve voorwaarden voldoet:
a) het hoofdkrediet kan nooit een overbruggingskrediet zijn;
b) het hoofdkrediet is het krediet dat betrekking heeft op het hoogste bedrag;
47° /3/1 horizontale dakoppervlakte: voor de toepassing van titel VI, hoofdstuk VII, de oppervlakte van de projectie van de buitenafmetingen van de overdekte constructie op een horizontaal vlak;
47/4° houtplantage: bos bestaande uit gelijkjarige bomen van één of enkele soorten, meestal exoten, aangelegd in een gelijkmatig verband door planten of zaaien met houtproductie als doel;
48° huishoudelijke eindafnemer : ofwel elke natuurlijke persoon die elektriciteit afneemt om te voorzien in zijn behoeften of die van de personen die samen met hem in de woning in kwestie verblijven, behalve als het leveringscontract voor de levering van elektriciteit op het afnamepunt in kwestie werd gesloten door een rechtspersoon, ofwel de eigenaar van de woning in kwestie, behalve als het leveringscontract voor de levering van elektriciteit op het afnamepunt in kwestie werd gesloten door een rechtspersoon;
48° /0 hypothecair krediet: een hypothecair krediet als vermeld in artikel I.9, 53/1°, van het Wetboek van economisch recht;
48/1° individuele verbruiksmeter voor het warmte-, koelings- of warmwaterverbruik: een instrument dat ontworpen is om het verbruik van verwarming, koeling en warm water in een eenheid te meten, op te slaan en weer te geven;
49° industrieel gebouw : gebouw dat bestemd is voor de productie, de bewerking, de opslag of manipulatie van goederen;
50° ingrijpende energetische renovatie : een functiewijziging met een beschermd volume groter dan 800 m3 of een renovatie waarbij minstens de opwekkers om een specifiek binnenklimaat te realiseren volledig worden vervangen en minstens 75% van de bestaande en nieuwe scheidingsconstructies die het beschermd volume omhullen en die grenzen aan de buitenomgeving worden geïsoleerd, voor zover het geen ontmanteling, gedeeltelijke herbouw of herbouw betreft;
50° /1 ingrijpende renovatie: voor de toepassing van titel IX/1, de renovatie van een gebouw of parkeergebouw, waarbij meer dan 25% van de oppervlakte van de bouwschil een renovatie ondergaat;
51° inspectieprotocol niet-residentieel: het document dat de minister bepaalt en dat de werkwijze vastlegt voor de opmaak van het EPC. De minister bepaalt minstens op welke wijze de inspectie ter plaatse wordt uitgevoerd, op welke wijze het projectdossier wordt samengesteld alsook de manier waarop de energiedeskundige type D de gegevens op een uniforme manier moet verzamelen, meten en omzetten bij gebruik van de certificatiesoftware niet-residentieel;
52° inspectieprotocol residentieel : het document dat de minister bepaalt en dat de werkwijze vastlegt voor de opmaak van het EPC. De minister bepaalt minstens op welke wijze de inspectie ter plaatse wordt uitgevoerd, op welke wijze het projectdossier wordt samengesteld alsook de manier waarop de energiedeskundige type A de gegevens op een uniforme manier moet verzamelen, meten en omzetten bij gebruik van de certificatiesoftware residentieel;
53° Inspectieprotocol : inspectieprotocol residentieel of inspectieprotocol niet-residentieel;
53° /1 integraal milieujaarverslag: het verslag waarvan het model is opgenomen in bijlage I die gevoegd is bij het besluit van de Vlaamse Regering van 2 april 2004 tot invoering van het integrale milieujaarverslag;
54° intern verzelfstandigd agentschap: een agentschap als vermeld in artikel III.1, tweede lid, van het bestuursdecreet van 7 december 2018;
55° inventaris van het bouwkundig erfgoed : de inventaris van het bouwkundig erfgoed, vermeld in artikel 4.1.1 van het Onroerenderfgoeddecreet van 12 juli 2013;
55° /1 investeerder: de natuurlijke persoon of rechtspersoon die de werkzaamheden financiert en aan wie de facturen voor de werkzaamheden gericht zijn
```

### flemish-energy-decree-2010 p-a7fb04f81bac8b86c5357a5c (context by lk-a3bae6f3-d246-46a5-873f-639baf252f37)

```text
56° kantoorgebouw : gebouw dat bestemd is voor een dienstverleningsfunctie, waarin voornamelijk administratief werk wordt verricht, en waaronder ook de gebouwen vallen die bestemd zijn om te worden gebruikt voor de uitoefening van een vrij beroep als vermeld in artikel I.8, 35° van het Wetboek van economisch recht (tweede vermelding);
56/2° gesloten industrieel net: gesloten industrieel net, vermeld in artikel 2, 41° van de wet van 29 april 1999 betreffende de organisatie van de elektriciteitsmarkt;";
57° kengetal niet-residentieel : de verhouding tussen enerzijds het primaire energieverbruik dat nodig is voor onder meer de verwarming, de sanitaire warmwatervoorziening, de koeling, de ventilatie en de ingebouwde lichtinstallatie van een niet-residentieel gebouw, en anderzijds de bruikbare vloeroppervlakte van het niet-residentiële gebouw, namelijk de som van de brutovloeroppervlakten van alle vloerniveaus binnen het beschermde volume van het niet-residentiële gebouw, zoals berekend volgens de door het VEKA vastgelegde specificaties;
58° kengetal publiek : de verhouding tussen enerzijds het bijgehouden gemeten globaal energieverbruik voor de verwarming, de warmtapwatervoorziening, de koeling, de ventilatie, de verlichting van een publiek gebouw en andere energieverbruik, en anderzijds de bruikbare vloeroppervlakte van het publieke gebouw;
59° kengetal residentieel : de verhouding tussen enerzijds het primair energieverbruik dat nodig is voor de verwarming, de sanitairwarmwatervoorziening, de koeling en de ventilatie van een residentieel gebouw, en anderzijds de bruikbare vloeroppervlakte van het residentiële gebouw, namelijk de som van de brutovloeroppervlakten van alle vloerniveaus binnen het beschermde volume van het residentiële gebouw, zoals berekend volgens de door het VEKA vastgelegde specificaties;
60° klantenkantoor : elk permanent kantoor dat toegankelijk is voor de eindafnemers die bij een elektriciteitsdistributienetbeheerder zijn aangesloten, waar onder andere informatie verstrekt wordt over aansluitingsmogelijkheden, elektriciteitstarieven of tarieven voor het gebruik van het elektriciteitsdistributienet;
60° /1 kleine niet-residentiële eenheid: een gebouweenheid met een niet-residentiële hoofdbestemming met een bruikbare vloeroppervlakte die niet groter dan 500 m2 is en waarbij het aaneengesloten geheel van niet-residentiële gebouweenheden binnen hetzelfde gebouw waarvan de gebouweenheid deel uitmaakt, een bruikbare vloeroppervlakte heeft die niet groter dan 1000 m2 is en geen niet-residentiële eenheid bevat die groter dan 500 m2 is;
61° kleinschalige warmtekrachtkoppeling : productie, afkomstig van warmtekrachtkoppelingseenheden met een geïnstalleerd vermogen van minder dan 1 MWe;
61° /1 kleinverbruiksmeetinrichting: de meetinrichting waarmee een kleinverbruiksmeting elektriciteit wordt uitgevoerd;
61° /2 kleinverbruiksmeting elektriciteit: meting bij een elektriciteitsdistributienetgebruiker met een aansluitingsvermogen onder de 56 kVA;
62° korteomloophout : hout van snelgroeiende houtachtige gewassen, waarbij de bovengrondse biomassa periodiek tot maximaal acht jaar na de aanplanting of na de vorige oogst in haar totaliteit wordt geoogst;
62/1° Oplaadpunt voor een elektrisch voertuig: een aansluiting, waarmee telkens één elektrisch voertuig kan worden opgeladen of waarmee de batterij van telkens één elektrisch voertuig kan worden vervangen;
63° laagspanning : spanningsniveau van 1 000 V of lager;
64° leesrecht : recht op toegang tot de centrale databank als vermeld in artikel 6.1.14 en 6.2.11, om gegevens over bepaalde groenestroomcertificaten of warmtekrachtcertificaten te consulteren;
64/1° ...;
64° /2 leveringscontract: contract dat de relatie regelt tussen de netgebruiker en zijn leverancier van energie;
65° leveringsvergunning : vergunning voor de levering van elektriciteit of aardgas, als vermeld in artikel 4.3.1 van het Energiedecreet van 8 mei 2009;
65°/1° marginale gronden: bermen en gesloten stortgebieden niet bestemd als natuurgebied of landbouwgebied, onverminderd andere verplichtingen ter zake;
65/2° mest en/of land- en tuinbouwgerelateerde stromen : 1) dierlijke mest, 2) land- en tuinbouwproducten van plantaardige of dierlijke oorsprong, met name gewassen of delen van gewassen geteeld op een land- en tuinbouwbedrijf die niet als afval beschouwd worden en dierlijke producten afkomstig van veeteelt die niet als afval beschouwd worden en 3) land- en tuinbouwafval van plantaardige of dierlijke oorsprong, inclusief natuur- en bermmaaisel, waarbij dit land- en tuinbouwafval enkel een bewerking mag ondergaan hebben met als doel het te scheiden van land- en tuinbouwproducten die bestemd zijn voor rechtstreekse consumptie of voor verdere verwerking of met als doel het te kunnen transporteren;
66° micro-WKK : warmtekrachtkoppelingseenheid met een maximumcapaciteit van minder dan 50 kWe
```

### flemish-energy-decree-2010 p-cc9eb74291e939f5a293bc2c (context by lk-e6cdcb22-446a-400b-af8f-494eb46aaf63)

```text
§ 4. In afwijking van paragraaf 1 en 2, is automatisch voldaan aan de informatie over maatregelen ter bescherming van bodem, water en lucht, vermeld in § 2, derde lid, en aan die duurzaamheidscriteria, vermeld in artikel 6.1.16, § 1/1, waarvoor bewijsmiddelen of gegevens worden ingediend die zijn verkregen overeenkomstig een overeenkomst of systeem waarvoor door de Europese Commissie conform artikel 18, lid 4 van de richtlijn 2009/28/EG een besluit is genomen.
```

### flemish-energy-decree-2010 p-eea9bafb0106b803be1ddab4 (cited by lk-e6cdcb22-446a-400b-af8f-494eb46aaf63)

```text
§ 1. Een expertisedossier met betrekking tot warmtekrachtcertificaten wordt ingediend door een aanvraagdossier op te sturen naar het VEKA.
Een aanvraagdossier bestaat uit :
1° een correct en volledig ingevuld aanvraagformulier, waarvan het model wordt bepaald door het VEKA en waarvan de vorm verschillend kan zijn naargelang van de gebruikte energiebron;
2° voor een warmtekrachtinstallatie met een elektrisch of mechanisch nominaal vermogen dat kleiner is dan of gelijk is aan 200 kW : technische bewijsstukken ter staving van de berekening van de warmtekrachtbesparing;
3° voor een warmtekrachtinstallatie met een elektrisch of mechanisch nominaal vermogen, groter dan 200 kW : de meetresultaten van de metingen die met behulp van de meetapparatuur, vermeld in 6.2.5, § 1, werden verricht, met een bijgevoegde berekeningsnota van de warmtekrachtbesparing;
4° voor een warmtekrachtinstallatie met een elektrisch of mechanisch nominaal vermogen van meer dan 200 kW : een keuringsverslag van een volgens NBN EN ISO/IEC 17020 geaccrediteerde keuringsinstantie, waarin de geaccrediteerde keuringsinstantie bevestigt dat de metingen die met behulp van de meetapparatuur, vermeld in 6.2.5, § 1, werden verricht, voldoen aan de voorwaarden, vermeld in artikel 6.2.5, § 1. Het keuringsverslag vermeldt ook de meterstand, de datum van indienstname en de gebruikte energiebron. Het VEKA kan een model voor dit keuringsverslag vastleggen waarvan de vorm verschillend kan zijn naargelang onder meer de gebruikte energiebron en technologie;
5° voor een warmtekrachtinstallatie waarin afvalstoffen worden aangewend : een correct en volledig ingevuld inlichtingenformulier, waarvan het model wordt bepaald door de OVAM, met betrekking tot de verwerking van de afvalstoffen.
Als het aanvraagdossier niet volledig is, brengt het VEKA binnen twee maanden na de ontvangst van de aanvraag de aanvrager daarvan schriftelijk op de hoogte. Daarbij worden de redenen vermeld waarom de aanvraag niet volledig werd bevonden en de termijn waarin de aanvrager, op straffe van verval van de aanvraag, het aanvraagdossier kan vervolledigen. Die termijn kan op eenvoudig verzoek van de aanvrager verlengd worden tot maximaal drie jaar.
Voor een warmtekrachtinstallatie die nog niet in werking is of ingrijpend wordt gewijzigd, kan de aanvrager een principe-aanvraag indienen bij het VEKA aan de hand van een ingevuld aanvraagformulier, waarvan het model wordt bepaald door het VEKA. Als er minstens duidelijkheid bestaat over het brandstofverbruik, de warmteproductie en -benutting en de productie van elektriciteit of mechanische energie, neemt het VEKA een principebeslissing over het expertisedossier van de warmtekrachtinstallatie in kwestie. In de principebeslissing geeft het VEKA op basis van de meegedeelde gegevens een verduidelijking over de uit te voeren metingen, en over de bepaling van de maandelijks gerealiseerde primaire energiebesparing, zoals bedoeld in artikel 6.2.7, tweede lid en in artikel 12.3.3, eerste lid. De aanvrager kan zich beroepen op een principebeslissing van het VEKA gedurende de periode waarin de startdatum gerelateerd aan de principe-aanvraag van toepassing is, voor zover hiermee niet wordt ingegaan tegen de van toepassing zijnde wetgeving. Evenwel zal het aantal certificaten slechts bepaald worden bij definitieve goedkeuring op basis van de meest recente gegevens van de installatie.
De definitieve aanvraag voor de toekenning van warmtekrachtcertificaten wordt, op straffe van niet-ontvankelijkheid van de aanvraag, voor nieuwe warmtekracht-installaties ten laatste twee jaar na de datum van indienstneming van de installatie ingediend, of ten laatste twee jaar na de voltooiing van de ingrijpende wijziging als het een ingrijpende wijziging betreft.
```

### flemish-energy-decree-2010 p-1fcb983536f16b0c5bfc1f7d (context by lk-e6cdcb22-446a-400b-af8f-494eb46aaf63)

```text
§ 2. Het VEKA beslist binnen twee maanden na de ontvangst van het volledige aanvraagdossier of de warmtekrachtbesparing, gerealiseerd door de warmtekrachtinstallatie in kwestie, voldoet aan de voorwaarden voor de toekenning van de warmtekrachtcertificaten, vermeld in artikel 6.2.3, en op welke wijze de hoeveelheid toe te kennen warmtekrachtcertificaten zal worden berekend, overeenkomstig artikel 6.2.8 tot en met 6.2.10, met inbegrip van de metingen die daarvoor nodig zijn.
```

### flemish-energy-decree-2010 p-a8ffea5390e2e603f823a234 (context by lk-e6cdcb22-446a-400b-af8f-494eb46aaf63)

```text
§ 3. Binnen vijf werkdagen nadat het VEKA de beslissing, vermeld in paragraaf 2, heeft genomen, wordt de aanvrager daarvan op de hoogte gebracht. Als de warmtekrachtinstallatie gebruikmaakt van afvalstoffen, wordt de beslissing ook bezorgd aan de OVAM.
```

### flemish-energy-decree-2010 p-0b2205b0fa5c00b10c7caea2 (cited by lk-e6cdcb22-446a-400b-af8f-494eb46aaf63)

```text
§ 4. Voor projecten met een startdatum vanaf 1 januari 2020 kunnen geen expertisedossiers worden ingediend als de certificaatgerechtigde een onderneming in moeilijkheden is.
```

### flemish-energy-decree-2010 p-5642b37efec4129ba9c6eb51 (context by lk-e6cdcb22-446a-400b-af8f-494eb46aaf63)

```text
§ 1. De warmtekrachtbesparing die gerealiseerd wordt door een warmtekrachtinstallatie voor elektriciteitsproductie, wordt berekend als de primaire energiebesparing die wordt gerealiseerd door gebruik te maken van een warmtekrachtinstallatie in plaats van een referentie-installatie die dezelfde nettohoeveelheid elektriciteit en nuttige warmte zou opwekken als die warmtekrachtinstallatie.
Voor de berekening van de warmtekrachtbesparing door een warmtekrachtinstallatie met elektriciteitsproductie, wordt uitgegaan van de netto-elektriciteitsproductie die op de locatie zelf verbruikt wordt of die geleverd wordt aan het distributienet, aan het plaatselijk vervoernet van elektriciteit, aan het transmissienet of aan directe lijnen. Die netto-elektriciteitsproductie wordt gemeten voor de eventuele transformatie naar netspanning.
```

### flemish-energy-decree-2010 p-1a4b09e2bd864e8c79ed5b02 (context by lk-e6cdcb22-446a-400b-af8f-494eb46aaf63)

```text
§ 2. Groenestroomcertificaten worden toegekend voor de hoeveelheid netto-elektriciteitsproductie, gemeten vóór de eventuele transformatie naar netspanning.
De hoeveelheid netto-elektriciteitsproductie is de geproduceerde elektriciteit, verminderd met de gemeten elektriciteitsafname of de equivalente elektriciteitsafname van de utiliteitsvoorzieningen die horen bij de productie-installatie of die nodig zijn om de gebruikte hernieuwbare energiebron voor elektriciteitsopwekking geschikt te maken.
Als die utiliteitsvoorzieningen andere energiebronnen dan elektriciteit gebruiken, wordt hun equivalente elektriciteitsafname berekend door het VEKA als de elektriciteit die in een referentie-installatie met dezelfde hoeveelheid energie opgewekt kan worden.
Als uit de aanvraag, vermeld in artikel 6.1.2 blijkt dat die elektriciteitsafname of de equivalente elektriciteitsafname klein is in verhouding tot de geproduceerde elektriciteit, kan het VEKA beslissen om de netto-elektriciteitsproductie op basis van een raming te berekenen uit de totale elektriciteitsproductie.
Het VEKA brengt de elektriciteitsafname of de equivalente elektriciteitsafname van de utiliteitsvoorzieningen niet in mindering van de elektriciteit, geproduceerd uit mest, afval of afvalwater, voor zover de certificaatgerechtigde aantoont dat een overeenkomstig energieverbruik ook vereist is bij de toepassing van de best beschikbare techniek voor de verwerking of noodzakelijke behandeling van mest, afval of afvalwater.
Het VEKA brengt de equivalente elektriciteitsafname van de niet-elektrische utiliteitsvoorzieningen niet in mindering van de geproduceerde elektriciteit voor zover de certificaatgerechtigde aantoont dat de utiliteitsvoorzieningen met brandstoffen uit hernieuwbare energiebronnen worden gevoed.
Voor productie-installaties waarvan de aanvraag, vermeld in artikel 6.1.2 goedgekeurd werd voor 1 juni 2007, moet de certificaatgerechtigde voor 1 december 2007 aan het VEKA in voorkomend geval schriftelijk het bewijs voorleggen dat voor de niet-elektrische utiliteitsvoorzieningen brandstoffen uit hernieuwbare energiebronnen aangewend worden. Het VEKA zal op basis daarvan de beslissing in het expertisedossier van de installatie in kwestie zo aanpassen dat vanaf 1 juni 2007 bij de bepaling van het maandelijkse aantal toe te kennen groenestroomcertificaten rekening gehouden wordt met de regeling, vermeld in het tweede lid.
Het VEKA kan een uniforme aanpak voorstellen per hernieuwbare energiebron om de netto-elektriciteitsproductie te berekenen en om het gebruik van brandstoffen uit hernieuwbare energiebronnen aan te tonen.
```

### flemish-energy-decree-2010 p-979efdf8ebc0919ef15bd0f7 (cited by lk-e6cdcb22-446a-400b-af8f-494eb46aaf63)

```text
Warmtekrachtcertificaten worden enkel toegekend voor de warmtekrachtbesparing die gerealiseerd werd door gebruik te maken van een warmtekrachtinstallatie die gelegen is in het Vlaamse Gewest, die voldoet aan de voorwaarden voor kwalitatieve warmtekrachtinstallaties, vermeld in bijlage I, die bij dit besluit is gevoegd. De minister legt de referentierendementen vast die nodig zijn voor de toepassing van bijlage I.
Warmte-krachtinstallaties met een nominaal elektrisch of mechanisch vermogen van meer dan 1 MW kunnen alleen warmte-krachtcertificaten blijven krijgen na de voorlegging van een nieuw keuringsverslag om de twee jaar.
Het VEKA kan een kwalitatieve warmtekrachtinstallatie op ieder moment controleren om na te gaan of de meting van het energieverbruik en van de geproduceerde elektriciteit, warmte en mechanische energie en andere metingen die noodzakelijk zijn om het aantal toe te kennen warmtekrachtcertificaten en de productie van elektriciteit uit kwalitatieve warmtekrachtkoppeling te bepalen, overeenstemmen met de werkelijkheid.
```

### flemish-energy-decree-2010 p-891ed3edc4e3fb3cafc42768 (context by lk-e6cdcb22-446a-400b-af8f-494eb46aaf63)

```text
Er worden geen warmtekrachtcertificaten toegekend voor de warmtekrachtbesparing gedurende de periodes waarin de day-ahead prijzen op de Belgische spotmarkt negatief zijn gedurende minstens 6 opeenvolgende uren.
Als de situatie, vermeld in het eerste lid, minstens één keer in een bepaalde kalendermaand voorkomt, dan informeert de beheerder van het net waarop de installatie is aangesloten het VEKA over de hoeveelheid elektriciteit geproduceerd door de betreffende installatie gedurende de periode waarin de day-ahead prijzen op de Belgische spotmarkt negatief waren gedurende minstens 6 opeenvolgende uren. De beheerder van het net deelt deze gegevens ten laatste de volgende kalendermaand mee aan het VEKA. Het VEKA kan nadere regels bepalen met betrekking tot de wijze waarop deze gegevens worden medegedeeld.
Het aantal warmtekrachtcertificaten voor de betreffende kalendermaand zal in dit geval vermenigvuldigd worden met een factor die berekend wordt als 1 verminderd met de verhouding tussen de hoeveelheid elektriciteit geproduceerd door de betreffende installatie gedurende de periode waarin de day-ahead prijzen op de Belgische spotmarkt negatief waren gedurende minstens 6 opeenvolgende uren en de totale elektriciteitsproductie van de installatie gedurende deze kalendermaand.
De regeling, vermeld in het eerste tot en met derde lid, is niet van toepassing op installaties met een bruto nominaal elektrisch vermogen lager dan 500 kW zoals bepaald in de beslissing van het VEKA, vermeld in artikel 6.2.2, § 2.
```

### flemish-energy-decree-2010 p-e9db44510cd4d8b286de9997 (context by lk-e7c971bc-b5dc-4510-b7f9-9112648db6f2)

```text
§ 10. In de centrale databank wordt per installatie de van toepassing zijnde minimumsteun en de looptijd van het recht op minimumsteun, evenals het beginpunt van deze looptijd, vermeld.
Voor wat betreft de installaties die elektriciteit opwekken uit zonne-energie, wordt de hoogte en de looptijd van het recht op minimumsteun, vermeld in artikel 7.1.6., § 1, vierde tot en met achtste lid, van het Energiedecreet, bepaald op basis van de datum van het volledige AREI-keuringsverslag, behoudens in de gevallen waarin een andersluidende regeling geldt.
Voor wat betreft installaties die elektriciteit opwekken uit zonne-energie start de looptijd van het recht op minimumsteun, zoals vermeld in artikel 7.1.6., § 1, achtste lid, van het Energiedecreet, op de datum van het volledige verslag van het gelijkvormigheidsonderzoek of de controle van de technische installaties, vermeld in het Algemeen Reglement op de Elektrische Installaties, behoudens voor wat betreft de installaties die elektriciteit produceren uit zonne-energie, met een maximaal vermogen van de omvormers groter dan 10 kW, waarbij de looptijd start op de datum van de plaatsing van de productiemeter door de netbeheerder.
```

### flemish-energy-decree-2010 p-fa8bf92af0effead3587a19b (cited by lk-e7c971bc-b5dc-4510-b7f9-9112648db6f2)

```text
De Vlaamse Nutsregulator bepaalt de procedure voor de inlevering van groenestroomcertificaten om te voldoen aan de certificatenverplichting.
Indien de inlevering van groenestroomcertificaten gebeurt door grote verbruikers of gegroepeerde verbruikers zoals bepaald in artikel 7.1.10, § 3, 5° van het Energiedecreet van 8 mei 2009, melden zij dat ze zelf wensen in te leveren voor de inleveringsronde eindigend op 30 april van jaar n, ofwel vóór 1 oktober van jaar n-2 aan de betrokken leverancier ofwel bij het afsluiten van een nieuw leveringscontract. Indien de groenestroomcertificaten voor de inleveringsronde eindigend op 30 april van jaar n echter niet ingeleverd worden zoals gemeld voor 1 oktober van jaar n-2, kan de leverancier de boete voor te weinig ingeleverde groenestroomcertificaten zoals bepaald in artikel 13.3.5, § 1, 1°, verhalen op de verbruiker. De leverancier kan aan het zelf inleveren van groenestroomcertificaten geen bijkomende voorwaarden koppelen. Tevens melden deze grote verbruikers of gegroepeerde verbruikers aan de Vlaamse Nutsregulator voor welke afnamepunten zij als netgebruiker geregistreerd stonden, voor welke periode zij als netgebruiker geregistreerd stonden op deze afnamepunten en wat de afnames zijn op deze afnamepunten voor de periode waarin de betrokken verbruiker geregistreerd stond als netgebruiker op het afnamepunt, evenals het aantal groenestroomcertificaten dat ze zelf wensen in te leveren.
```

### flemish-energy-decree-2010 p-8e8af39db2e5730b1e5b70ed (context by lk-e7c971bc-b5dc-4510-b7f9-9112648db6f2)

```text
§ 1. Groenestroomcertificaten zijn vrij verhandelbaar.
```

### flemish-energy-decree-2009 p-d030e7d678baa89435ee3b0e (context by lk-e7c971bc-b5dc-4510-b7f9-9112648db6f2)

```text
1° 0,14 in 2013;
2° 0,155 in 2014;
3° 0,168 in 2015;
4° 0,18 in 2016;
5° 0,23 in 2017;
6° 0,205 in 2018;
7° 0,215 in 2019 tot 2023;
8° 0,18 in 2024;
9° 0,11 in 2025;
10° 0,11 in 2026;
11° 0,11 in 2027;
12° 0,11 in 2028;
13° 0,10 in 2029;
14° 0,09 in 2030;
15° 0,08 in 2031 en daarna.
Wanneer een bandingfactor wordt vastgelegd voor een installatie voor de productie van groene stroom met een nominaal elektrisch vermogen van meer dan 20 MW, wordt het aantal in te dienen groenestroomcertificaten geëvalueerd en eventueel verhoogd door de Vlaamse Regering.
De Vlaamse Regering stelt ook voor elk jaar een bruto binnenlandse groenestroomproductie voorop en legt indicatieve subdoelstellingen per hernieuwbare energiebron vast die erop gericht zijn de vooropgestelde bruto binnenlandse groenestroomproductie te bereiken.
```

### flemish-energy-decree-2009 p-883643dd6a8a7fb2e7bd4929 (cited by lk-e7c971bc-b5dc-4510-b7f9-9112648db6f2)

```text
§ 3. In afwijking van paragraaf 2 wordt Ev vanaf 31 maart 2017 verminderd met de volgende hoeveelheden:
1° voor de afname tussen 1000 MWh en 20.000 MWh elektriciteit in het jaar n-1 op een bepaald afnamepunt, 47% van die afnameschijf, uitgedrukt in MWh, naar rato van de hoeveelheid elektriciteit die werd afgenomen op het afnamepunt gedurende de periode in het jaar n-1 waarin de betrokken persoon toegangshouder was. Die vermindering geldt alleen voor bedrijfsvestigingen waarvan de hoofdactiviteit behoort tot NACE-BEL 2025 RSZ-code 05 tot en met 33 (industrie en winning van delfstoffen), RSZ-code 46391, RSZ-code 52100 of RSZ-code 52241 en geldt enkel voor bedrijfsvestigingen waarvan hogervermelde RSZ-codes op 31 december van het afnamejaar door de toegangshouder in het toegangsregister zijn geregistreerd. Hiertoe dient de afnemer de betreffende RSZ-code mee te delen aan zijn toegangshouder;
2° voor de afname tussen 20.000 MWh en 100.000 MWh elektriciteit in het jaar n-1 op een bepaald afnamepunt, 80% van die afnameschijf, uitgedrukt in MWh, naar rato van de hoeveelheid elektriciteit die werd afgenomen op het afnamepunt gedurende de periode in het jaar n-1 waarin de betrokken persoon toegangshouder was;
3° voor de afname tussen 100.000 MWh en 250.000 MWh elektriciteit in het jaar n-1 op een bepaald afnamepunt, 80% van die afnameschijf, uitgedrukt in MWh, naar rato van de hoeveelheid elektriciteit die werd afgenomen op het afnamepunt gedurende de periode in het jaar n-1 waarin de betrokken persoon toegangshouder was;
4° voor de afname boven 250.000 MWh elektriciteit in het jaar n-1 op een bepaald afnamepunt, 98% van die afnameschijf, uitgedrukt in MWh, naar rato van de hoeveelheid elektriciteit die werd afgenomen op het afnamepunt gedurende de periode in het jaar n-1 waarin de betrokken persoon toegangshouder was;
5° de hoeveelheid elektriciteit waarvoor grote verbruikers of gegroepeerde verbruikers met een totaal verbruik van meer dan 5 GWh in naam van de certificaatplichtige groenestroomcertificaten hebben ingediend.
De modaliteiten en de te volgen procedure voor de indiening van de groenestroomcertificaten door grote verbruikers of gegroepeerde verbruikers zullen worden bepaald door de Vlaamse Regering.
Het geheel van afnamepunten van afnemers op een op 1 juli 2011 bestaand net dat voldoet aan de criteria van artikel 1.1.3, 56°/2, wordt als één afnamepunt beschouwd.
Het geheel van afnamepunten van afnemers van een na 1 juli 2011 aangelegd net dat voldoet aan de criteria van artikel 1.1.3, 56°/2, wordt als één afnamepunt beschouwd, voor zover het gesloten distributienet is aangesloten op het transmissienet of het plaatselijk vervoersnet van elektriciteit.
In afwijking van het derde en vierde lid wordt het geheel van afnemers die instaan voor het verzorgen van openbaar vervoer niet als één afnamepunt beschouwd.
§ 3/1. In afwijking van paragraaf 2 wordt voor de afnamepunten van stationaire elektriciteitsopslagfaciliteiten die rechtstreeks op het elektriciteitsdistributienet, het plaatselijk vervoernet van elektriciteit of het transmissienet zijn aangesloten en voor zover deze elektriciteitsopslagfaciliteit als enige aangesloten is op dit toegangspunt, de factor Ev, vermeld in paragraaf 2, verminderd met 100% van de hoeveelheid elektriciteit die in n-1 werd afgenomen op het afnamepunt van de betrokken elektriciteitsopslagfaciliteiten en die via het toegangspunt van de betrokken elektriciteitsopslagfaciliteiten gedurende de periode in het jaar n-1 waarvan de certificaatplichtige, vermeld in paragraaf 1, toegangshouder was, terug werd geïnjecteerd in het net.
```

### flemish-energy-decree-2009 p-1b9bf07febef307ac233e18d (context by lk-e7c971bc-b5dc-4510-b7f9-9112648db6f2)

```text
§ 4. Het VEKA legt hoogstens eenmaal per twaalf maanden een evaluatie van de quota- en productiedoelstellingen, vermeld in § 2, voor aan de Vlaamse Regering indien :
1° het aantal beschikbare certificaten minder dan 105 % of meer dan 125 % bedraagt van het aantal voor te leggen certificaten;
2° de verhouding tussen het aantal toegekende voor de certificatenverplichting aanvaardbare certificaten en de totale bruto geproduceerde groene stroom meer dan 5 % afwijkt van de verhouding bij de vorige evaluatie;
3° de werkelijke productie per hernieuwbare energiebron meer dan 10 % afwijkt van de subdoelstellingen per hernieuwbare energiebron, vermeld in § 2. In dat geval wordt tevens geëvalueerd welke de oorzaken zijn van die afwijkingen en worden remediërende maatregelen of bijsturing van de subdoelstellingen voorgesteld.
De resultaten van de evaluatie worden door het VEKA publiek gemaakt.
Indien uit deze evaluatie blijkt dat een verwachte daling van het bruto binnenlands elektriciteitsverbruik groter zal zijn dan de verplichte stijging van de doelstelling, vermeld in § 2, doet de Vlaamse Regering een voorstel om de doelstellingen, vermeld in § 2 te verhogen.
Indien Europese verplichtingen aanleiding geven tot een met de in § 2 vermelde doelstellingen niet haalbaar aandeel groene stroom, doet de Vlaamse Regering een voorstel om de doelstellingen, vermeld in § 2, te verhogen.
Indien de Vlaamse Regering certificaten aanvaardt voor groene stroom die niet is geproduceerd in het Vlaamse Gewest, doet de Vlaamse Regering een voorstel om de doelstellingen, vermeld in § 2, te verhogen.
```

### flemish-energy-decree-2010 p-bb1975b01d992c64b96452a9 (context by lk-e8d354b7-09b3-4f8e-b5a1-726e3c9df04a)

```text
§ 3. De verplichting, vermeld in § 1, is niet van toepassing voor installaties die elektriciteit opwekken uit zonne-energie.
```

### flemish-energy-decree-2010 p-67f230aaeb9a8ccd6a5b87ac (cited by lk-e8d354b7-09b3-4f8e-b5a1-726e3c9df04a)

```text
De certificaatgerechtigde van een expertisedossier meldt aan het VEKA onmiddellijk :
1° alle wijzigingen die ervoor kunnen zorgen dat niet langer voldaan wordt aan de voorwaarden voor de toekenning van groenestroomcertificaten, vermeld in de artikelen 6.1.3 en 6.1.4;
2° alle wijzigingen die een invloed kunnen hebben op het aantal toe te kennen groenestroomcertificaten, vermeld in artikel 6.1.8 tot en met 6.1.13, of die een invloed kunnen hebben op de bepaling van de minimumsteun voor de toe te kennen certificaten, vermeld in artikel 7.1.6 van het Energiedecreet van 8 mei 2009;
3° iedere wijziging met betrekking tot de natuurlijke of rechtspersoon waaraan de groenestroomcertificaten toegekend moeten worden, zoals vermeld in artikel 7.1.1.van het Energiedecreet van 8 mei 2009.
Bij wijzigingen als vermeld in het eerste lid, 1°, kan het VEKA haar beslissing als vermeld in artikel 6.1.2, § 2, herroepen. Vanaf de herroeping van haar beslissing worden geen groenestroomcertificaten meer toegekend voor de elektriciteit, opgewekt in de productie-installatie in kwestie.
Bij wijzigingen als vermeld in het eerste lid, 2°, kan het VEKA haar beslissing, vermeld in artikel 6.1.2, § 2, wijzigen.
Als het VEKA gegronde argumenten heeft om te oordelen dat geen groenestroomcertificaten meer mogen worden toegekend aan de certificaatgerechtigde, kan het VEKA haar oorspronkelijke beslissing wijzigen of herroepen, al dan niet met terugwerkende kracht tot het ogenblik waarop het recht op de toekenning van groenestroomcertificaten moet ophouden.
Als het VEKA vaststelt dat er meer of minder groenestroomcertificaten zijn toegekend dan waar de certificaatgerechtigde recht op had, dan kan het VEKA, na de certificaatgerechtigde gehoord te hebben, haar oorspronkelijke beslissing met terugwerkende kracht wijzigen, inclusief een rechtzetting van de toegekende groenestroomcertificaten doorvoeren.
De certificaatgerechtigde kan binnen twintig dagen na de dag van de ontvangst van de beslissing van het VEKA, met een aangetekende brief bij de minister een gemotiveerd beroep indienen tegen de beslissing van het VEKA.
De certificaatgerechtigde voor een productie-installatie met een elektrisch nominaal vermogen uit hernieuwbare energiebronnen van meer dan 1 MW, legt een nieuw keuringsverslag voor als vermeld in artikel 6.1.4, bij de melding van een wijziging als vermeld in het eerste lid, 2°.
Wijzigingen in standaarddossiers, zoals vermeld in het eerste lid, worden door de certificaatgerechtigde gemeld aan de beheerder van het net, bedoeld in artikel 6.1.2., § 4. Het tweede, derde en vierde lid zijn in dat geval van overeenkomstige toepassing.
```

### flemish-energy-decree-2010 p-3e5e2bf23a491936487cd332 (context by lk-e8d354b7-09b3-4f8e-b5a1-726e3c9df04a)

```text
De groenestroomcertificaten worden maandelijks toegekend voor de elektriciteit, geproduceerd in een productie-installatie waarvoor een aanvraag tot toekenning van groenestroomcertificaten werd goedgekeurd.
Het aantal groenestroomcertificaten dat maandelijks wordt toegekend aan een installatie, wordt berekend door het VEKA door de opgewekte elektriciteit uit hernieuwbare energiebronnen, uitgedrukt in MWh, te vermenigvuldigen met de voor die installatie vastgestelde bandingfactoren dit vervolgens op te tellen bij het eventuele overschot van de voorgaande maand. Het resultaat wordt naar beneden afgerond tot een geheel getal. Dit geheel getal is het aantal groenestroomcertificaten dat wordt toegekend. Het overschot, in MWh, bekomen door de afronding naar beneden van het resultaat van deze berekening tot een geheel aantal MWh, wordt overgedragen naar de volgende maand.
De eerste groenestroomcertificaten worden toegekend op basis van de elektriciteit die is geproduceerd vanaf de datum van het volledige keuringsverslag, vermeld in artikel 6.1.4. Aan installaties met een elektrisch nominaal vermogen uit hernieuwbare energiebronnen dat kleiner is of gelijk aan 200 kW, worden groenestroomcertificaten toegekend voor de elektriciteit die werd geproduceerd vanaf de datum van het verslag van het gelijkvormigheidsonderzoek of de controle van de technische installaties, vermeld in het Algemeen Reglement op de Elektrische Installaties, op voorwaarde dat de aanvraag, vermeld in artikel 6.1.2, wordt ontvangen binnen een jaar na de datum van het verslag. Als de aanvraag, vermeld in artikel 6.1.2., niet binnen die termijn wordt ontvangen, worden de groenestroomcertificaten toegekend voor de elektriciteit die werd geproduceerd vanaf de datum van de aanvraag tot toekenning van groenestroomcertificaten.
In afwijking van het vorige lid, worden, voor wat betreft de installaties die elektriciteit produceren uit zonne-energie, de eerste groenestroomcertificaten toegekend op basis van de elektriciteit die is geproduceerd vanaf de meterstand vermeld in het volledige verslag van het gelijkvormigheidsonderzoek of de controle van de technische installaties, vermeld in het Algemeen Reglement op de Elektrische Installaties, behoudens voor wat betreft de installaties die elektriciteit produceren uit zonne-energie, met een maximaal vermogen van de omvormer groter dan 10 kW, die hun eerste groenestroomcertificaten toegekend krijgen op basis van de elektriciteit die is geproduceerd vanaf de plaatsing van de productiemeter door de netbeheerder.
```

### flemish-energy-decree-2010 p-a41a8213268cb83adc13ffbd (context by lk-f7e21c94-7c2b-4e19-9a3f-5e86d02bc174)

```text
§ 1. De steun voor een sectorfederatieovereenkomst wordt toegekend in de vorm van een subsidie. De subsidie wordt toegewezen via een call-systeem. De minister bepaalt per call het maximale steunbedrag waarvoor projecten geselecteerd kunnen worden. De subsidie bedraagt per sectorfederatieovereenkomst maximaal 100.000 euro op jaarbasis.
Een sectorfederatieovereenkomst heeft tot doel om de niet energie-intensieve ondernemingen die lid zijn van de niet-commerciële instelling, aan te zetten om investeringen voor de verbetering van de energie-efficiëntie uit te voeren die niet verplicht zijn door de regelgeving die van toepassing is op de leden van die niet-commerciële instelling. Hierbij kan onder andere ontzorging door de niet-commerciële instelling aangeboden worden aan haar leden om te voldoen aan de wettelijke verplichtingen, zoals bijvoorbeeld het opstellen van een energieaudit onderneming, of een energiebalans onderneming, en ook het ontzorgen van de uitvoering van de verplichte maatregelen, of no-regret maatregelen. Het doel is om door die ontzorging de leden ook aan te zetten om verder te gaan dan de verplichtingen en ook om de realisatie van niet-verplichte maatregelen te bewerkstelligen.
```

### flemish-energy-decree-2010 p-df8cbde6c67b63fa63f0f8b9 (cited by lk-f7e21c94-7c2b-4e19-9a3f-5e86d02bc174)

```text
§ 2. Alleen personeels-, werkings- en investeringskosten die direct en uitsluitend verbonden zijn aan het project, komen in aanmerking voor subsidiëring. Personeelskosten kunnen aanvaard worden voor maximaal 2 vte op jaarbasis. De aanvaarde personeelskosten worden gesubsidieerd voor 100%. De subsidie voor de werkings- en investeringskosten bedraagt forfaitair 15% van de subsidie voor de aanvaarde personeelskosten.
```

### flemish-energy-decree-2010 p-842b7e7a3df3776c9e4b351b (context by lk-f7e21c94-7c2b-4e19-9a3f-5e86d02bc174)

```text
§ 3. Een sectorfederatieovereenkomst heeft een duur van maximaal vier jaar.
```

### flemish-energy-decree-2010 p-4a44814030a1243a693dce52 (context by lk-f7e21c94-7c2b-4e19-9a3f-5e86d02bc174)

```text
De steun wordt toegekend in de vorm van een rentesubsidie die rechtstreeks uitbetaald wordt aan de nieuwe eigenaar(s).
De rentesubsidie is gelijk aan het bedrag van de op de contractuele vervaldagen van het renovatiekrediet door de kredietgever aangerekende en door de kredietnemet effectief betaalde interesten, met uitsluiting van enige nalatigheidsinteresten of andere interesten, vermenigvuldigd met de verhouding tussen een kortingspercentage, in functie van het beoogd label, en de rentevoet waaraan het renovatiekrediet initieel is tegekend. Het kortinspercentage bedraagt voor de volledige looptijd van de lening:
1° 3,5% als label A wordt beoogd;
2° 3% als label B wordt beoogd;
3° 2,5% als label C wordt beoogd;
4° 2% als label D wordt beoogd.
.
De rentesubsidie wordt jaarlijks toegekend gedurende zowel de opnameperiode als de volledige looptijd van het renovatiekrediet, voor zover en zolang voldaan is aan de voorwaarden zoals bepaald in artikel 7.15.2.
In afwijking van het eerste lid wordt vanaf het moment dat de resultaatsverbintenis, vermeld in artikel 7.15.2, § 5, moet zijn behaald het resterend bedrag van de nog uit te keren rentesubsidie beperkt tot:
1° 50% als:
a) de kredietnemer voor zijn niet-energiezuinige woning of appartement middels zijn resultaatsverbintenis label A beoogde maar label B behaalde;
b) de kredietnemer voor zijn niet-energiezuinige woning of appartement middels zijn resultaatsverbintenis label B beoogde maar label C behaalde;
2° 25% als de kredietnemer voor zijn niet-energiezuinige woning of appartement middels zijn resultaatsverbintenis label A beoogde maar label C behaalde.
Het VEKA staat in voor de toekenning en uitbetaling van deze rentesubsidie.
```

### flemish-energy-decree-2010 p-f35aa7198109dd0fb6092f82 (cited by lk-f7e21c94-7c2b-4e19-9a3f-5e86d02bc174)

```text
Binnen de perken van de beschikbare begrotingsmiddelen of de middelen die de minister daarvoor, na beslissing van de Vlaamse Regering, in het Energiefonds reserveert, kan conform dit hoofdstuk aan niet-commerciële instellingen steun worden verleend voor sectorfederatieovereenkomsten in het Vlaamse Gewest.
```

### flemish-energy-decree-2010 p-98b4b963e73aafdb607f3194 (cited by lk-f7e21c94-7c2b-4e19-9a3f-5e86d02bc174)

```text
§ 1. De niet-commerciële instellingen dienen een aanvraag voor een subsidie als vermeld in artikel 7.18.2, in na een oproep die de minister bekend maakt in het Belgisch Staatsblad.
De oproep wordt voor de minister opgesteld door het VEKA en bevat minstens de volgende elementen:
1° de te bereiken doelgroepen;
2° de budgettaire enveloppe;
3° de activiteiten waarvoor minimaal resultaatsverbintenissen moeten worden behaald;
4° de minimale rapporteringsvereisten;
5° de uiterste indieningsdatum;
6° de beoordelingscriteria en de weging ervan;
7° de beoordelingsprocedure en de wijze van jurering;
8° de minimumscore die behaald moet worden.
De niet-commerciële instellingen dienen de aanvraag voor een subsidie als vermeld in artikel 7.18.2 in met de documenten die het VEKA daarvoor ter beschikking stelt op haar website.
```

### flemish-energy-decree-2010 p-26a90008bcfcdb4e9469ff67 (context by lk-f7e21c94-7c2b-4e19-9a3f-5e86d02bc174)

```text
§ 2. Het VEKA beoordeelt de ontvankelijkheid van de aanvragen aan de hand van volgende criteria:
1° de aanvrager is een niet-commerciële instelling;
2° de aanvraag is ingediend op de formulieren die daarvoor zijn voorzien;
3° de aanvraag is volledig en correct ingevuld;
4° de aanvraag is tijdig ingediend.
Het VEKA brengt de aanvrager van wie het aanvraagdossier ontvankelijk is, daarvan binnen een maand nadat het VEKA de aanvraag heeft gekregen, op de hoogte van zijn beslissing over de ontvankelijkheid.
Het VEKA brengt de aanvrager van wie het aanvraagdossier niet ontvankelijk is, binnen een maand nadat het VEKA de aanvraag heeft gekregen, op de hoogte van zijn beslissing over de onontvankelijkheid . Die kennisgeving bevat al de volgende elementen:
1° de motivering conform artikel 2 van de wet van 29 juli 1991 betreffende de uitdrukkelijke motivering van de bestuurshandelingen;
2° de mogelijkheid om alsnog binnen tien dagen vanaf de datum van de kennisgeving de aanvraag te vervolledigen.
```

### flemish-energy-decree-2010 p-cf445c85783899851a888001 (cited by lk-f9cec5b0-5ad8-4681-aaee-022bd4e5f6a7)

```text
§ 2. De interestvoet van de energielening+ is gelijk aan de wettelijke rente zoals die geldt op het ogenblik dat de kredietovereenkomst wordt gesloten, met een minimum van 2%.
```

### flemish-energy-decree-2010 p-f9cec5b05ad8d6811aee022b (cited by lk-f9cec5b0-5ad8-4681-aaee-022bd4e5f6a7)

```text
§ 3. In afwijking van § 2 is echter geen interest verschuldigd als de kredietnemer de voorwaarden heeft nageleefd die worden bepaald in artikel 7.9.2/0/1.
```

### flemish-energy-decree-2010 p-0e9325c44f942e1f53ae711a (context by lk-f9cec5b0-5ad8-4681-aaee-022bd4e5f6a7)

```text
§ 4. De volledige looptijd van de energielening+ bedraagt maximaal twintig jaar.
De looptijd, vermeld in het eerste lid, bevat niet de opnameperiode van de energielening+ die niet langer kan duren dan 24 maanden. Deze opnameperiode kan op gemotiveerd verzoek van het energiehuis en mits voorafgaand schriftelijk akkoord van het energiehuis door de administrateur-generaal van het VEKA met maximaal zes maanden worden verlengd.
```

### flemish-energy-decree-2010 p-4c26f46cce178d2e18018a34 (context by lk-f9cec5b0-5ad8-4681-aaee-022bd4e5f6a7)

```text
*** Als het VEKA in zijn definitieve rapport voor de berekening van de onrendabele toppen en de bandingfactoren, vermeld in artikel 6.2/1.5, vaststelt dat de prijs voor de ingaande stromen gedaald is tot minder dan 15 euro/ton, wordt voor nieuwe aanvragen tot verlenging, ingediend na de publicatie van het definitieve rapport op de website van het VEKA, de prijs voor ingaande stromen gehanteerd uit het meest recente definitieve rapport van het VEKA
3.1.1 M 3.1
Het VEKA legt de waarde vast op basis van de projectparameters. Voor biogas- en biomassainstallaties is de waarde van r gelijk aan 6%. Voor andere technologieën is de waarde van r gelijk aan 3.5%.
3.1.2 M 3.2
...
3.1.3 M 3.3
Het percentage van de verhoogde investeringsaftrek wordt overgenomen zoals gepubliceerd in het Staatsblad.
3.1.4 M 3.4
De marktwaarde van de elektriciteit bij zelfafname of verkoop wordt voor het volgende kalenderjaar vastgesteld door het VEKA op basis van de gemiddelde ENDEX (year ahead) tijdens de meest recente periode van twaalf maanden voor injectie, en op basis van referentiebronnen die vastgesteld worden door het VEKA voor elektriciteit die niet geïnjecteerd wordt. Voor de daaropvolgende jaren wordt deze marktwaarde geïndexeerd.
In afwijking van het eerste lid, wordt voor projecten waarvoor de onrendabele top niet geactualiseerd wordt, zoals bepaald in art. 7.1.4/1, § 4, derde lid van het Energiedecreet, de marktwaarde van de elektriciteit bij zelfafname of verkoop voor het volgende kalenderjaar vastgesteld door het VEKA op basis van de gemiddelde ENDEX (year ahead) tijdens de meest recente periode van 24 maanden voor injectie, en op basis van referentiebronnen die vastgesteld worden door het VEKA voor elektriciteit die niet geïnjecteerd wordt.
3.1.5 M 3.5
Het VEA legt de waarde vast volgens modelparameters zoals gebruikt door VITO of andere referentiebronnen. Parameter b wordt voor alle lopende projecten met startdatum voor 1 januari 2013 geactualiseerd.
```

### flemish-energy-decree-2010 p-bc7d68d911463f477a2418e6 (cited by lk-f9cec5b0-5ad8-4681-aaee-022bd4e5f6a7)

```text
§ 1. Binnen de beschikbare begrotingskredieten stelt het Vlaamse Gewest met een kredietlijn leningen ter beschikking van een energiehuis, dat optreedt als sociale kredietgever, als vermeld in artikel VII.3, § 4, 2°, van het Wetboek van economisch recht.
De leningen, vermeld in het eerste lid, zijn terugbetaalbaar op basis van het aflossingsgedeelte van de mensualiteiten, die door de ontleners, vermeld in het derde lid, aan het energiehuis verschuldigd zijn, met behoud van toepassing van afdeling IV.
Het energiehuis kent een energielening+ toe aan natuurlijke personen die nieuwe eigenaars worden van niet-energiezuinige woningen of appartementen, die vanaf 1 januari 2021 tot en met 31 december 2022 via een erfenis of schenking in volle eigendom worden verworven. Die lening dient ter ondersteuning van de grondige energetische renovatie of de sloop-en-heropbouw van niet-energiezuinige woningen of appartementen onder de voorwaarden, vermeld in artikel 7.9.2/0/1.
Indien ten gevolge de renovatie of de sloop-en-heropbouw het aantal wooneenheden lager zal zijn dan het aantal wooneenheden die voor de start van de renovatie of sloop-en-heropbouw aanwezig waren, dan kunnen slechts energieleningen+ worden verkregen ten belope van maximaal het beoogd aantal wooneenheden na de renovatie of sloop-en-heropbouw. Het aantal wooneenheden voor en na de renovatie of sloop-en-heropbouw wordt bepaald in functie van het aantal beschikbare energieprestatiecertificaten voor de desbetreffende wooneenheden.
De Energielening+ kan niet gecumuleerd worden met de rentesubsidie, vermeld in artikel 7.15.2 tot en met 7.15.5.
```

### flemish-energy-decree-2010 p-b1852dc55be058ac8ba005e2 (context by lk-f9cec5b0-5ad8-4681-aaee-022bd4e5f6a7)

```text
...
```

### flemish-energy-decree-2010 p-4821ad1e4800fadc2035e778 (cited by lk-f9cec5b0-5ad8-4681-aaee-022bd4e5f6a7)

```text
§ 1. De niet-energiezuinige woning of het niet-energiezuinig appartement ligt in het Vlaamse Gewest.
```

### flemish-energy-decree-2010 p-53b70519656c81c66623aab1 (cited by lk-f9cec5b0-5ad8-4681-aaee-022bd4e5f6a7)

```text
§ 2. De steun wordt verleend onder de ontbindende voorwaarde dat de grondige energetische renovatie of de sloop-en-heropbouw van de niet-energiezuinige woning of het niet-energiezuinige appartement wordt gerealiseerd.
Tegenover de energielening+ van maximaal 30.000 euro staat de resultaatsverbintenis in hoofde van de kredietnemer om binnen de vijf jaar na de datum van het openvallen van de erfenis of het aanvaarden van de schenking, waarvan het bewijs dient geleverd te worden, de niet-energiezuinige woning energetisch te renoveren tot minstens energielabel C en het niet-energiezuinige appartement tot minstens energielabel B.
Tegenover de energielening+ van maximaal 45.000 euro staat de resultaatsverbintenis in hoofde van de kredietnemer om binnen de vijf jaar na de datum van het openvallen van de erfenis of het aanvaarden van de schenking, de niet-energiezuinige woning energetisch te renoveren tot minstens energielabel B en het niet-energiezuinige appartement tot minstens energielabel A.
Tegenover de energielening+ van maximaal 60.000 euro staat de resultaatsverbintenis in hoofde van de kredietnemer om binnen de vijf jaar na de datum van het openvallen van de erfenis of het aanvaarden van de schenking, de niet-energiezuinige woning energetisch te renoveren tot minstens energielabel A.
§ 2/1. In afwijking van paragraaf 2 geldt, indien bij een renovatie of sloop-en-heropbouw meerdere wooneenheden worden gecreëerd, dezelfde energielabel-eis, zoals vermeld in paragraaf 2, voor alle wooneenheden.
```

### flemish-energy-decree-2010 p-df9cdfbef905b42f9ba3b858 (context by lk-f9cec5b0-5ad8-4681-aaee-022bd4e5f6a7)

```text
§ 3. De minister kan nadere regels bepalen met betrekking tot de wijze waarop die verwerving kan worden aangetoond.
```

### flemish-energy-decree-2010 p-3e8c750b8a27bbf7adc7bf86 (context by lk-fbd8a1e7-756a-47eb-ad45-d496ae2cb260)

```text
Het VEKA kan de horizontale dakoppervlakte en andere gegevens die nodig zijn om de verplichtingen, vermeld in dit hoofdstuk, op te volgen en te controleren, opvragen bij eigenaars, erfpachters of opstalhouders van gebouwen, of bij afnemers van elektriciteit van die gebouwen, aangesloten op hetzelfde afnamepunt, met een afgenomen brutohoeveelheid elektriciteit van meer dan 1 GWh per kalenderjaar vanaf het jaar 2021.
De eigenaars, erfpachters of opstalhouders van de gebouwen of de afnemers bezorgen de gevraagde gegevens, vermeld in het eerste lid, binnen zestig dagen na de dag waarop ze de vraag van het VEKA, vermeld in het eerste lid, hebben ontvangen.
```

### flemish-energy-decree-2010 p-50e8d67d7e72e0df5501297c (cited by lk-fbd8a1e7-756a-47eb-ad45-d496ae2cb260)

```text
Het VEKA kan de horizontale dakoppervlakte en andere gegevens die nodig zijn om de verplichtingen, vermeld in dit hoofdstuk, op te volgen en te controleren, opvragen bij publieke organisaties die de enige eigenaar, erfpachter of opstalhouder zijn van gebouwen, of bij afnemers van elektriciteit van die gebouwen, aangesloten op hetzelfde afnamepunt, met een afgenomen brutohoeveelheid elektriciteit van meer dan 250 MWh per kalenderjaar vanaf het jaar 2021. De voormelde afgenomen brutohoeveelheid elektriciteit bedraagt minimaal 100 MWh per kalenderjaar vanaf het jaar 2026.
De eigenaars, erfpachters of opstalhouders van de gebouwen of de afnemers bezorgen de gevraagde gegevens, vermeld in het eerste lid, binnen zestig dagen na de dag waarop ze de vraag van het VEKA, vermeld in het eerste lid, hebben ontvangen.
```

### flemish-energy-decree-2010 p-b5457853cb10d734c92a84e6 (context by lk-fbd8a1e7-756a-47eb-ad45-d496ae2cb260)

```text
Het platform waarbinnen de energieverbruiks- en productiegegevens en, waar beschikbaar, de fysische kenmerken van de installaties en gebouwen, van de gebouwen waarvan openbare besturen gebruiker zijn publiek beschikbaar is als open data, is de databank “Terra Patrimonium- en energiedatabank Vlaanderen” die wordt beheerd door het Vlaams Energiebedrijf.
```

### flemish-energy-decree-2010 p-644e6de45eb2fe5f5dbd8c2b (context by lk-fbd8a1e7-756a-47eb-ad45-d496ae2cb260)

```text
([12]) Het resultaat van de deling van het moleculaire gewicht van CO2 (44,010 g/mol) door het moleculaire gewicht van koolstof (12,011 g/mol) is 3,664.
([13]) Akkerland als gedefinieerd door het IPCC.
([14]) Vaste gewassen worden gedefinieerd als meerjarige gewassen waarvan de stam gewoonlijk niet jaarlijks wordt geoogst, zoals hakhout met een korte omlooptijd en oliepalm.
([15]) Besluit 2010/335/EU van de Commissie van 10 juni 2010 betreffende richtsnoeren voor de berekening van de terrestrische koolstofvoorraden voor de doeleinden van bijlage V van Richtlijn 2009/28/EG (PB L 151 van 17.6.2010, blz. 19).
([16]) Verordening (EU) 2018/841 van het Europees Parlement en de Raad van 30 mei 2018 inzake de opname van broeikasgasemissies en -verwijderingen door landgebruik, verandering in landgebruik en bosbouw in het klimaat- en energiekader 2030 en tot wijziging van Verordening (EU) nr. 525/2013 en Besluit nr. 529/2013/EU (PB L 156 van 19.6.2018, blz. 1).
([17]) Richtlijn 2009/31/EG van het Europees Parlement en de Raad van 23 april 2009 betreffende de geologische opslag van kooldioxide en tot wijziging van Richtlijn 85/337/EEG van de Raad, de Richtlijnen 2000/60/EG, 2001/80/EG, 2004/35/EG, 2006/12/EG en 2008/1/EG en Verordening (EG) nr. 1013/2006 van het Europees Parlement en de Raad (PB L 140 van 5.6.2009, blz. 114).
([18]) Geldt alleen voor biobrandstoffen vervaardigd uit dierlijke bijproducten die als categorie 1- en categorie 2-materiaal zijn ingedeeld overeenkomstig Verordening (EG) nr. 1069/2009, waarvoor de emissies in verband met de hygiënisatie bij het uitsmelten niet in aanmerking worden genomen.
([19]) Standaardwaarden voor processen die gebruikmaken van WKK gelden alleen als alle proceswarmte van WKK afkomstig is.
([20]) Het vervoer van landbouwgrondstoffen naar de verwerkingsinstallatie is opgenomen in de waarde voor „teelt” overeenkomstig de methode in het verslag van de Commissie van 25 februari 2010 betreffende de duurzaamheidseisen voor het gebruik van vaste en gasvormige biomassa bij elektriciteitsproductie, verwarming en koeling. De waarde voor vervoer van silomais stemt overeen met 0,4 g CO2eq/MJ biogas.
([21]) Open opslag van digestaat leidt tot bijkomende emissies van methaan, die afhankelijk zijn van het weer, het substraat en de efficiëntie van de vergisting. Bij deze berekeningen worden de waarden geacht gelijk te zijn aan 0,05 MJ CH4/MJ biogas voor mest, 0,035 MJ CH4/MJ biogas voor mais en 0,01 MJ CH4/MJ biogas voor bioafval.
([22]) Gesloten opslag betekent dat het door het vergistingsproces verkregen digestaat wordt opgeslagen in een gasdichte tank, en het bijkomende biogas dat vrijkomt tijdens de opslag wordt beschouwd als gerecupereerd voor de productie van extra elektriciteit of biomethaan.
([23]) Deze categorie omvat de volgende categorieën van technologieën voor de omzetting van biogas in biomethaan: Pressure Swing Adsorption (PSA), Pressure Water Scrubbing (PWS), Membranes, Cryogenic, en Organic Physical Scrubbing (OPS). Het omvat een emissie van 0,03 MJ CH4/MJ biomethaan voor de emissie van methaan in de rookgassen.
([24]) Deze categorie omvat de volgende categorieën van technologieën voor de omzetting van biogas in biomethaan: Pressure Water Scrubbing (PWS) wanneer water wordt gerecycled, Pressure Swing Adsorption (PSA), Chemical Scrubbing, Organic Physical Scrubbing (OPS), Membranes en Cryogenic upgrading. Voor deze categorie wordt geen rekening gehouden met methaanemissies (als het rookgas methaan bevat, wordt dit verbrand).
```

### flemish-energy-decree-2010 p-a154499f549e6c2870b58841 (cited by lk-fbd8a1e7-756a-47eb-ad45-d496ae2cb260)

```text
In afwijking van artikel 6.7.2 tot en met 6.7.5 gelden de bepalingen in deze afdeling voor publieke organisaties als vermeld in artikel 7.7.3, §1, derde lid, van het Energiedecreet van 8 mei 2009, die de enige eigenaars, erfpachters of opstalhouders zijn van de gebouwen achter het afnamepunt, vermeld in artikel 6.7.7, eerste lid.
```

### flemish-energy-decree-2010 p-161b068f659f8e363058334a (context by lk-fbd8a1e7-756a-47eb-ad45-d496ae2cb260)

```text
Als een netgebruiker verzoekt om een digitale meter te plaatsen, zoals vermeld in artikel 4.1.22/2, 1° en 7° van het Energiedecreet van 8 mei 2009, bevestigt de distributienetbeheerder de ontvangst van deze aanvraag binnen tien werkdagen nadat hij de aanvraag van de netgebruiker heeft ontvangen.
Daarbij meldt de distributienetbeheerder aan de netgebruiker dat de centrale verwarmingsketel gekeurd moet zijn in overeenstemming met artikel 8 van het Besluit van de Vlaamse Regering van 8 december 2006 betreffende het onderhoud en het nazicht van centrale stooktoestellen voor de verwarming van gebouwen of voor de aanmaak van warm verbruikswater en dat enkel indien dit het geval is, de distributienetbeheerder instaat voor de eventuele kost voor heropstart of het opnieuw afstellen van de ketel, zoals bepaald in het zesde lid.
In geval van nieuwe decentrale productie-installaties met een AC-vermogen van meer dan 10 kVA, wordt tot 1 januari 2021 bij een metervervanging op verzoek van de netgebruiker een AMR-meter geplaatst.
In geval de plaatsing een expliciete vraag tot vervroegde plaatsing van een digitale meter voor elektriciteit of aardgas betreft, zoals vermeld in artikel 4.1.22/2, eerste lid, 7° van het Energiedecreet, wordt de digitale meter voor aardgas respectievelijk elektriciteit op hetzelfde moment geplaatst en staat de distributienetbeheerder in voor de kosten van de plaatsing en indienststelling van de meter die niet expliciet werd aangevraagd door de netgebruiker.
Behoudens ingeval de plaatsing van de digitale meter een aanpassing aan de aansluiting vergt of een wijziging of aanpassing van de meterlocatie dient te gebeuren, neemt de distributienetbeheerder de oude meetinrichting weg en plaatst hij een digitale meter binnen dertig werkdagen na de verzending aan de netgebruiker van de ontvangstbevestiging van de aanvraag.
Indien er kosten ontstaan voor de heropstart of het opnieuw afstellen van de centrale verwarmingsinstallatie als gevolg van de plaatsing van een digitale meter voor aardgas staat de distributienetbeheerder hiervoor in, indien de ketel gekeurd is in overeenstemming met artikel 8 van het besluit van de Vlaamse Regering van 8 december 2006 betreffende het onderhoud en het nazicht van centrale stooktoestellen voor de verwarming van gebouwen of voor de aanmaak van warm verbruikswater.
```

### flemish-energy-decree-2010 p-867211b9b699b7721d8e0776 (cited by lk-fe8a217b-4f6c-4e21-b7d9-08ac35e1f692)

```text
§ 2. Een aanvrager komt in aanmerking voor de premie, vermeld in paragraaf 1, als al de volgende voorwaarden zijn vervuld:
1° de aanvrager was op 1 maart 2021 de afnemer van een toegangspunt waar ook een decentrale productie-installatie met een nominaal vermogen van maximaal 10 kVA op is aangesloten die in dienst genomen is in de periode van 1 januari 2006 tot en met 31 december 2020. Als op dat toegangspunt verschillende decentrale productie-installaties zijn aangesloten worden alle decentrale installaties die op hetzelfde EAN-nummer aangesloten zijn, in rekening gebracht om het nominaal vermogen te bepalen;
2° de decentrale productie-installatie, vermeld in 1°, is aangesloten op het elektriciteitsdistributienet, is in staat haar elektriciteit te injecteren op het elektriciteitsdistributienet en heeft dat gedurende de twaalf maanden vóór 1 maart 2021, of als dat later was gedurende de twaalf maanden voorafgaand aan de plaatsing van de digitale meter of een andere meter die de injectie en afname afzonderlijk kan meten, nog gedaan;
3° voor de decentrale productie-installatie gold op 28 februari 2021 nog de regeling over de compensatie van injectie en afname, vermeld in artikel 15.3.5/12 van het Energiedecreet van 8 mei 2009, vernietigd bij arrest nr. 5/2021 van 14 januari 2021 van het Grondwettelijk Hof;
4° er is voor het toegangspunt in kwestie door de elektriciteitsdistributienetbeheerder een digitale meter geplaatst of een andere meter geplaatst die de injectie en afname afzonderlijk kan meten.
```

### flemish-energy-decree-2010 p-0594c8c73e1e78cbcd78d7f9 (cited by lk-fe8a217b-4f6c-4e21-b7d9-08ac35e1f692)

```text
§ 3. De aanvrager komt in aanmerking voor de premie, vermeld in paragraaf 1, als hij zich, op straffe van onontvankelijkheid van de aanvraag, uiterlijk voor 1 januari 2023 aanmeldt via een webapplicatie die de elektriciteitsdistributienetbeheerder of zijn werkmaatschappij ter beschikking stelt. De aanmelding bevat minstens al de volgende gegevens en documenten:
1° de unieke identificatie, het rijksregisternummer, het bis-nummer of het ondernemingsnummer, en de contactgegevens van de aanvrager van de premie;
2° het rekeningnummer waarop de premie wordt uitbetaald;
3° de identificatie van de decentrale productie-installatie aan de hand van het EAN-nummer van het toegangspunt;
4° een verklaring op erewoord die is ondertekend door de aanvrager en waarin wordt vermeld dat de begunstigde het elektriciteitsdistributienettarief onder de vorm van het prosumententarief heeft betaald.
```

### flemish-energy-decree-2010 p-c984186de090aaf02f135bdb (context by lk-fe8a217b-4f6c-4e21-b7d9-08ac35e1f692)

```text
§ 4. De elektriciteitsdistributienetbeheerder of zijn werkmaatschappij kunnen bij de aanvrager de nodige bijkomende gegevens opvragen die aantonen dat aan de voorwaarden, vermeld in paragraaf 2 en 3, is voldaan.
```

### flemish-energy-decree-2010 p-e1195e3ec1fcc2961188364a (context by lk-fe8a217b-4f6c-4e21-b7d9-08ac35e1f692)

```text
§ 4. Elektriciteitsdistributienetbeheerders en beheerders van het plaatselijk vervoersnet van elektriciteit stellen per premiecategorie, vermeld in titel VI, hoofdstuk IV, afdeling I, alle informatie waarover ze beschikken over de interpretatie- en beslissingsregels voor het verstrekken van die premies, alsook wijzigingen ervan, ter beschikking van het VEKA, op eenvoudig verzoek van het VEKA of uit eigen beweging.
```

### flemish-energy-decree-2010 p-399cfd02e9f07ed9acdaea90 (cited by lk-fe8a217b-4f6c-4e21-b7d9-08ac35e1f692)

```text
§ 1. Aan de elektriciteitsdistributienetbeheerders wordt een financiële openbaredienstverplichting opgelegd om netgebruikers die beschikken over een decentrale productie-installaties met een nominaal vermogen van maximaal 10 kVA, een premie te geven om de kosten van het meermaals aanrekenen van de elektriciteitsdistributienettarieven bij de inwerkingtreding van de vernietiging bij arrest nr. 5/2021 van 14 januari 2021 van de regeling over de compensatie van injectie en afname, vermeld in artikel 15.3.5/12 van het Energiedecreet van 8 mei 2009, te dekken.
```

