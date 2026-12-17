# Blind review bundle

Other reviewers' conclusions (`review`, `secondOpinions`) are removed. Do not open `docs/legal-knowledge/review/results/` or `docs/legal-knowledge/research-results/` for these IDs before your own assessment is written.

## Checks run by the orchestrator

The orchestrator ran these corpus checks at the base commit. Copy the entries unchanged into the result's `checks` array and do not run the two checks yourself.

```json
[
 {
  "command": "python3 scripts/legal-review.py check --blind",
  "result": "PASS",
  "kind": "EVIDENCE",
  "seconds": 11.5,
  "detail": "run by the remote factory executor at 53ed176683bd4a9ac3e83834e13741994228c9b4"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.5,
  "detail": "run by the remote factory executor at 53ed176683bd4a9ac3e83834e13741994228c9b4"
 }
]
```

## lk-074bf45a-0894-4d5d-a9cd-f960d964d986

- inputSha256: `c06b8aa8c421b5f6eedde3c176aa3b8233e68ce19cc61e7dc1dfb18c09c1bbd4`
- dependencyDigests: `{}`
- passages: brugel-decision-136-2020-technical-regulations/p-8fc55d20e3a7a37d78d755ce (cited), brugel-decision-136-2020-technical-regulations/p-9de6f80e1ae216a35e1c64aa (cited), brugel-decision-136-2020-technical-regulations/p-7823d2d78b38af427e991569 (context), brugel-decision-136-2020-technical-regulations/p-7c1e51234454162abfbabcca (cited), brugel-decision-136-2020-technical-regulations/p-3aea486a3745005299599731 (cited), brugel-decision-136-2020-technical-regulations/p-1753b47c1b072a27fc279960 (context), brugel-decision-136-2020-technical-regulations/p-b0dfc6fc6a4ae764514d32c4 (context), brugel-decision-136-2020-technical-regulations/p-f468065a0c2b81b4b802a8ea (cited), brugel-decision-136-2020-technical-regulations/p-eb0cae88d41e040a251ef79b (cited), brugel-decision-136-2020-technical-regulations/p-eb6656c8c357debb11bf6978 (context), brugel-decision-136-2020-technical-regulations/p-d3523e896ed0f46f3ac6a4aa (cited), brugel-decision-136-2020-technical-regulations/p-168d9d52a7bd8b79b595081c (cited), brugel-decision-136-2020-technical-regulations/p-281906e59340b909b993d3d4 (cited), brugel-decision-136-2020-technical-regulations/p-49a7985e54b6fb307ea9be96 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-074bf45a-0894-4d5d-a9cd-f960d964d986","kind":"financial","title":"Brugel decision 136 of 17 June 2020, sections 3-5 (Sibelga's proposal as described by Brugel): the proposed per-kVA flat-rate contribution would guarantee a standard connection capacity without extra contribution and charge a flat rate per kVA above it, to finance network reinforcement for non-standard capacity requests (excluding connection costs) and to encourage slow charging in residential buildings; it concerns only collective connections of buildings, not charging points on the public road, assumes 3 kVA per charging point and leaves out requests motivated only by decentralised production; Brugel criticised that individual connections were omitted and that the standard-capacity method was not annexed to the technical regulation, and approved the proposal only subject to those remarks, with an amended text to be resubmitted, and for a transitional period ending 31 December 2021","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brugel-decision-136-2020-technical-regulations","passageId":"p-9de6f80e1ae216a35e1c64aa","quote":"- encourager la recharge lente dans les immeubles de logement ;"},{"id":"e2","sourceId":"brugel-decision-136-2020-technical-regulations","passageId":"p-9de6f80e1ae216a35e1c64aa","quote":"- financer les surcouts de renforcement du réseau électrique induits par ces demandes de\ncapacités non standards (hors coûts de raccordements)."},{"id":"e3","sourceId":"brugel-decision-136-2020-technical-regulations","passageId":"p-7c1e51234454162abfbabcca","quote":"En outre, la proposition de\nSIBELGA vise à garantir une capacité standard sans contribution supplémentaire qui tient\ncompte de ces différents usages (production décentralisée, véhicule ou chauffage\nélectrique). Pour limiter des investissements disproportionnés par rapport aux besoins\nlégitimes de ces usagers, SIBELGA propose, un forfait par kVA supplémentaire à cette\ncapacité standard."},{"id":"e4","sourceId":"brugel-decision-136-2020-technical-regulations","passageId":"p-3aea486a3745005299599731","quote":"Le niveau de puissance\nnon-foisonné proposé par SIBELGA pour le rechargement des véhicules électriques (3kVA\npar borne)"},{"id":"e5","sourceId":"brugel-decision-136-2020-technical-regulations","passageId":"p-3aea486a3745005299599731","quote":"Par ailleurs, la FEBEG s’interroge sur l’application de ce nouveau tarif (forfait par kVA) aux\nbornes installées sur la voirie publique. BRUGEL estime que la proposition de SIBELGA\nest suffisamment claire sur son champ d’application et ne concerne que les raccordements\ncollectifs des immeubles."},{"id":"e6","sourceId":"brugel-decision-136-2020-technical-regulations","passageId":"p-f468065a0c2b81b4b802a8ea","quote":"- Les articles proposés ne visent que les raccordements collectifs :\nContrairement aux affirmations exprimées dans le texte introductif de la proposition de\nSIBELGA, les raccordements individuels semblent être oubliés dans les articles modifiant le\nrèglement technique."},{"id":"e7","sourceId":"brugel-decision-136-2020-technical-regulations","passageId":"p-f468065a0c2b81b4b802a8ea","quote":"Toutefois, cette proposition peut\nêtre envisagée comme mesure transitoire et proportionnée aux besoins réels des utilisateurs\n(nouveaux usages et capacités supplémentaires) identifiés à court terme."},{"id":"e8","sourceId":"brugel-decision-136-2020-technical-regulations","passageId":"p-8fc55d20e3a7a37d78d755ce","quote":"En effet, l’article 89 du règlement technique\ngarantie une capacité minimale de raccordement de 9.2 kVA par utilisateur."},{"id":"e9","sourceId":"brugel-decision-136-2020-technical-regulations","passageId":"p-d3523e896ed0f46f3ac6a4aa","quote":"En outre, la proposition de SIBELGA ne précise\npas le cadre, la nature ou l’étendue de la responsabilité des personnes désignées sur les\npuissances appelées sur le raccordement collectif notamment concernant les interruptions\néventuelles des utilisateurs des appartements."},{"id":"e10","sourceId":"brugel-decision-136-2020-technical-regulations","passageId":"p-eb0cae88d41e040a251ef79b","quote":"- Les modalités de calcul de la capacité standard sont imprécises et ne sont pas annexées au\nrèglement technique :"},{"id":"e11","sourceId":"brugel-decision-136-2020-technical-regulations","passageId":"p-168d9d52a7bd8b79b595081c","quote":"La proposition de SIBELGA exclut la contribution forfaitaire pour les demandes de\nrenforcement motivées exclusivement par le raccordement des productions décentralisées.\nSIBELGA ne présente pas de motivations suffisantes pour adopter cette discrimination entre\nles usagers préleveurs et ceux qui injectent sur le réseau."},{"id":"e12","sourceId":"brugel-decision-136-2020-technical-regulations","passageId":"p-281906e59340b909b993d3d4","quote":"o la proposition est approuvée sous réserve de tenir compte des points soulevés\ndans le point 4 de la présente décision. SIBELGA est invité à réexaminer\nl’adaptation des articles concernés par cette proposition, en concertation avec\nBRUGEL. La proposition amendée sera soumise à l’approbation de BRUGEL qui\ndécidera de son entrée en vigueur."},{"id":"e13","sourceId":"brugel-decision-136-2020-technical-regulations","passageId":"p-281906e59340b909b993d3d4","quote":"o Les dispositions relatives à l’intervention forfaitaire par KVA ne pourront être\napplicables que pour une période transitoire, qui s’étalera entre le moment de leur\napprobation jusqu’au 31 décembre 2021."}],"actor":{"text":"Under Sibelga's proposal: owners and users of residential buildings with a collective connection that request capacity above the standard (for example for EV charging points or electric heating); Sibelga would apply the contribution.","evidenceIds":["e3","e5"]},"action":{"text":"Proposed rule: above a standard capacity granted without extra contribution, a flat rate per additional kVA is charged on collective connections. Brugel approved the proposal subject to the points of its section 4; the amended proposal had to be resubmitted to Brugel, which would decide on its entry into force.","evidenceIds":["e3","e12"]},"conditions":[{"text":"Purpose stated: finance network reinforcement for non-standard capacity requests (connection costs excluded) and encourage slow charging in residential buildings.","evidenceIds":["e1","e2"]},{"text":"Scope according to Brugel: only collective connections of buildings, not charging points on the public road; Brugel noted that individual connections were omitted from the articles.","evidenceIds":["e5","e6"]},{"text":"Brugel accepted it only as a transitional measure proportionate to short-term needs and criticised, among other points, that the method for calculating the standard capacity was imprecise and not annexed to the technical regulation, and the lack of rules on responsibility for power drawn on the collective connection.","evidenceIds":["e7","e10","e9"]}],"exceptions":[{"text":"The proposal leaves the flat-rate contribution out for reinforcement requests motivated exclusively by the connection of decentralised production; Brugel found this difference insufficiently justified.","evidenceIds":["e11"]}],"timing":[{"text":"The provisions on the per-kVA flat-rate contribution could apply only for a transitional period from their approval until 31 December 2021.","evidenceIds":["e13"]}],"quantities":[{"text":"Assumed non-diversified power of 3 kVA per charging point; the technical regulation's minimum connection capacity is 9.2 kVA per user (art. 89).","evidenceIds":["e4","e8"]}],"limitations":["Brugel decision 136 of 17 June 2020 (PDF, SHA-256 c5fa3310…); the cover page shows the date as '17/06/20220', a typing error in the original for 17/06/2020. The decision reports Brugel's reasoning and approval; the amended articles of the technical regulations themselves are not in this source, and whether and how they were later changed was not verified as of 9 December 2026.","These are Brugel's descriptions of Sibelga's proposal and of its own position in the reasons of the decision, not the article text or tariff; the flat rate per kVA, the standard-capacity formula and their application were not found in the corpus. The decision approves the proposal conditionally: the amended articles had to be resubmitted to Brugel, which would decide on their entry into force, and they could apply at most until 31 December 2021. Whether the amended articles were approved, whether they ever applied and what replaced them after 2021 was not found in the corpus (the conclusion is also recorded in lk-a9c102d4-2691-4c45-bec0-557c95374fab).","For an installer of EV charging points in an apartment building this signals that capacity above a standard per-building allowance may carry a separate per-kVA charge; the current Sibelga tariff must be checked.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-27b82057-31cd-4272-bc83-32e882a25d9b

- inputSha256: `c74d4dd63570cdf8ed331cf7303598c52a82359fb77eeb6cf456e3e04f4ad8c9`
- dependencyDigests: `{}`
- passages: sibelga-gas-technical-regulation-proposal-2024/p-438741b538906f0f069d3c60 (cited), sibelga-gas-technical-regulation-proposal-2024/p-5652ca3cf6e59154c5fc4da5 (cited), sibelga-gas-technical-regulation-proposal-2024/p-6abab2198ea9df84f9dd32b2 (cited), sibelga-gas-technical-regulation-proposal-2024/p-22c8b67c01252c5deba4d0d5 (cited), sibelga-gas-technical-regulation-proposal-2024/p-558b9f08aa1cd68f2748748e (cited), sibelga-gas-technical-regulation-proposal-2024/p-8a5ff0bd49a7228d0d75608e (context), sibelga-gas-technical-regulation-proposal-2024/p-3ae2b7a194f3de50193364e9 (context), sibelga-gas-technical-regulation-proposal-2024/p-56c7f9679f58f883dd96870a (cited), sibelga-gas-technical-regulation-proposal-2024/p-3e6532f11b360ff4e0f70308 (context), sibelga-gas-technical-regulation-proposal-2024/p-cd9c6484aa7c62b10cb3e427 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-27b82057-31cd-4272-bc83-32e882a25d9b","kind":"obligation","title":"Sibelga 2024 proposal for the Brussels gas technical regulation, art. 9quinquies §§ 2-5 and 8: where gas is consumed without a contract on a point with a closed or disconnected meter recorded less than 13 months earlier, the DSO writes to the network user at the address and to the owner (who is presumed to be the user) inviting regularisation with an access holder; regularisation within six weeks closes the file without cost; otherwise, or if the closed-meter record is older than 13 months, the DSO plans visits, closes the valve upstream of the meter if it has access to the metering equipment and takes the actions needed to end the off-contract consumption; the quantity is determined by the meter and split pro rata between successive beneficiaries, with costs charged to the first","jurisdiction":"BE-BRU","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"sibelga-gas-technical-regulation-proposal-2024","passageId":"p-5652ca3cf6e59154c5fc4da5","quote":"Lorsque le gestionnaire du réseau de distribution constate que du gaz a été consommé sans base\ncontractuelle, en dehors d’une obligation légale ou réglementaire, sur un point pour lequel un constat\nde compteur fermé et/ou déconnecté date de moins de 13 mois, le gestionnaire du réseau de\ndistribution envoie à l’ utilisateur du réseau de distribution de l’adresse du point d’accès et au\npropriétaire du site de consommation un courrier ou un courriel les informant de l’absence de contrat\net les invitant à régulariser la situation."},{"id":"e2","sourceId":"sibelga-gas-technical-regulation-proposal-2024","passageId":"p-5652ca3cf6e59154c5fc4da5","quote":"Dans ce courrier, le gestionnaire du réseau de distribution invite les destinataires à régulariser la\nsituation via la prise d’un contrat avec un détenteur d’accès."},{"id":"e3","sourceId":"sibelga-gas-technical-regulation-proposal-2024","passageId":"p-438741b538906f0f069d3c60","quote":"Le propriétaire du lieu de consommation est présumé être l’utilisateur du réseau de distribution\nvisé au paragraphe 1er."},{"id":"e4","sourceId":"sibelga-gas-technical-regulation-proposal-2024","passageId":"p-6abab2198ea9df84f9dd32b2","quote":"Si l’utilisateur du réseau de distribution se régularise dans les six semaines du courrier visé au\nparagraphe 3 via son détenteur d’accès en indiquant l’index communiqué par le gestionnaire de réseau\nde distribution, le gestionnaire du réseau de distribution clôture le dossier, sans frais."},{"id":"e5","sourceId":"sibelga-gas-technical-regulation-proposal-2024","passageId":"p-558b9f08aa1cd68f2748748e","quote":"Une visite est planifiée lorsque le constat de compteur fermé et/ou déconnecté sur le point d'accès\nconcerné date de plus de 13 mois ou dans les cas où l'utilisateur du réseau de distribution ne se\nrégularise pas endéans les six semaines de l'envoi du courrier visé au §3."},{"id":"e6","sourceId":"sibelga-gas-technical-regulation-proposal-2024","passageId":"p-558b9f08aa1cd68f2748748e","quote":"de distribution a accès à l’équipement de comptage, il ferme le robinet en amont du compteur et\ndépose à proximité de l’équipement de comptage le courrier de demande de régularisation."},{"id":"e7","sourceId":"sibelga-gas-technical-regulation-proposal-2024","passageId":"p-558b9f08aa1cd68f2748748e","quote":"Le gestionnaire du réseau de distribution prend\nles actions nécessaires pour mettre fin à la consommation hors contrat."},{"id":"e8","sourceId":"sibelga-gas-technical-regulation-proposal-2024","passageId":"p-56c7f9679f58f883dd96870a","quote":"La quantité de gaz consommée sans base contractuelle, en dehors d’une obligation légale ou\nréglementaire est déterminée par le compteur."},{"id":"e9","sourceId":"sibelga-gas-technical-regulation-proposal-2024","passageId":"p-56c7f9679f58f883dd96870a","quote":"Si plusieurs bénéficiaires de consommation en dehors d’un contrat, d’une obligation légale ou\nrèglementaire se sont succédés, la répartition de la quantité de gaz se fait par principe, au prorata , sauf\nexceptions justifiées par le gestionnaire du réseau de distribution."},{"id":"e10","sourceId":"sibelga-gas-technical-regulation-proposal-2024","passageId":"p-56c7f9679f58f883dd96870a","quote":"Les frais techniques et/ou administratifs sont facturés au premier bénéficiaire."},{"id":"e11","sourceId":"sibelga-gas-technical-regulation-proposal-2024","passageId":"p-22c8b67c01252c5deba4d0d5","quote":"Le présent article s’applique pour le gaz consommée sans base contractuelle sans\nqu’il n’y ait eu atteinte à l’équipement de comptage, en dehors d’une obligation légale ou\nréglementaire."}],"actor":{"text":"The Brussels gas DSO, towards the network user and the owner of a consumption site where gas is used without a supply contract (for example a building under renovation whose meter was closed and is used again).","evidenceIds":["e1","e3"]},"action":{"text":"Informs the user and the owner and invites them to take a contract with an access holder; if they do not regularise, plans visits, closes the valve upstream of the meter where it has access to the metering equipment and ends the off-contract consumption.","evidenceIds":["e1","e2","e5","e6","e7"]},"conditions":[{"text":"Gas consumed without contractual, legal or regulatory basis on a point with a closed and/or disconnected meter record less than 13 months old (for the letter procedure).","evidenceIds":["e1"]},{"text":"The owner of the consumption site is presumed to be the network user.","evidenceIds":["e3"]},{"text":"The article applies to gas consumed without a contractual basis and outside a legal or regulatory obligation, where the metering equipment has not been tampered with (§ 1).","evidenceIds":["e11"]}],"exceptions":[{"text":"If the user regularises within six weeks through the access holder with the index communicated by the DSO, the file is closed without cost.","evidenceIds":["e4"]}],"timing":[{"text":"Six weeks from the letter to regularise; a visit is planned if not regularised by then or if the closed-meter record is older than 13 months.","evidenceIds":["e4","e5"]}],"quantities":[{"text":"The off-contract quantity is determined by the meter, shared pro rata between successive beneficiaries unless the DSO justifies an exception; technical and/or administrative costs are invoiced to the first beneficiary.","evidenceIds":["e8","e9","e10"]}],"limitations":["Source: Sibelga proposal of 2024 to amend the Brussels gas distribution technical regulation, as published by Brugel (archived PDF SHA-256 dac9a245…; Poppler text extraction). This is a PROPOSAL by the distribution system operator, not the text in force and not binding law per se: whether Brugel approved it, with or without changes, and what the Brussels gas technical regulation in force on 9 December 2026 says was not verified.","The proposal's own Article 20 states an entry into force on 1 April 2024 (context passage p-11fee40916afff0be83fe8b4); that date is the proposed one and was not confirmed against a published approval.","'Utilisateur du réseau de distribution' is the network user at the connection point, normally the occupant or owner; a construction company is concerned only for its own premises or when it handles the meter or connection on a client's behalf.","The owner's rebuttal of the presumption (§ 2, second sentence), retroactive contracts and tariffs (§ 4, § 9), and the degree-day proration (§ 8 with art. 9ter) were read and not claimed in detail; personal identification details mentioned in § 2 are not reproduced.","Passage p-22c8b67c01252c5deba4d0d5 (§ 1, scope of art. 9quinquies) is a context passage.","Research proposition rejected by Opus: not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-49b2896c-7f49-4c48-bef4-d61bb7fe8ea1

- inputSha256: `297fa90b8ea1732dd6522b0bf6beaf07d1a32bfe390c9cfcca3b4ecbbf11ee69`
- dependencyDigests: `{}`
- passages: arei-amendment-royal-decree-2026-07-20/p-e13d9cb3a07979bae0b41847 (context), arei-amendment-royal-decree-2026-07-20/p-871f20b189d407abda5374df (cited), arei-amendment-royal-decree-2026-07-20/p-9e962b10a4ccd34d25c23d69 (context), arei-amendment-royal-decree-2026-07-20/p-c6150b9715ee7f61d4ea7bac (context), arei-amendment-royal-decree-2026-07-20/p-023941382c71827971e97f83 (cited), arei-amendment-royal-decree-2026-07-20/p-43a419b99cb925f7dee013ed (context)

```json
{"schemaVersion":"1.1.0","id":"lk-49b2896c-7f49-4c48-bef4-d61bb7fe8ea1","kind":"amendment","title":"AREI Book 3 revisions to metal support provisions and table references","jurisdiction":"BE","regulatoryIds":["REG-36746b90-b0ee-4a77-aa2a-efbe3ec886d7"],"evidence":[{"id":"e1","sourceId":"arei-amendment-royal-decree-2026-07-20","passageId":"p-871f20b189d407abda5374df","quote":"de titel van het punt d.7.1. wordt opgeheven;"},{"id":"e2","sourceId":"arei-amendment-royal-decree-2026-07-20","passageId":"p-871f20b189d407abda5374df","quote":"Met uitzondering van hoogspanningslijnen van 2e categorie met vakwerkpylonen (zie punt 2. hierna) zijn de volgende voorschriften van toepassing.\" vervangen door de woorden \"De volgende voorschriften zijn van toepassing:"},{"id":"e3","sourceId":"arei-amendment-royal-decree-2026-07-20","passageId":"p-871f20b189d407abda5374df","quote":"de tabel 7.10 vernummerd en wordt tabel 7.9.;"},{"id":"e4","sourceId":"arei-amendment-royal-decree-2026-07-20","passageId":"p-023941382c71827971e97f83","quote":"De voorschriften hieronder vermeldt in de punten d.1. tot en met d.10. zijn van toepassing op steunen van luchtlijnen op laagspanning en van hoogspanningsluchtlijnen van de 1e categorie."},{"id":"e5","sourceId":"arei-amendment-royal-decree-2026-07-20","passageId":"p-871f20b189d407abda5374df","quote":"Voor de met enkelvoudige afschuiving belaste bouten worden de hierboven voorgeschreven grenswaarden voor de gemiddelde druk op het diametrale contactoppervlak met 1/5 verminderd."}],"actor":{"text":"Technical provisions for overhead line supports in subsection 7.1.6.3(d.7).","evidenceIds":["e1"]},"action":{"text":"Article 25 removes the former d.7.1 title, replaces its introductory exception wording, renumbers table 7.10 to 7.9 and revises specified calculations and wording.","evidenceIds":["e1","e2","e3","e4","e5"]},"limitations":["Research package rq-edaf4f19e610056a7f5a14b304891048; Royal Decree of 20 July 2026, NUMAC 2026005788. Book 3 chapter 7.1 concerns electricity transmission and distribution installations; not general building wiring. Independent verification required.","Article 25 contains further detailed substitutions and a repeal of d.7.2; this proposition records the selected structural amendments, not complete engineering requirements. Read the full article, following passage and consolidated tables. Article 17 supplies the overarching scope.","No executable rule. Empty collections do not imply absence. Commencement must be verified against article 36 and authentic publication."]}
```

## lk-6733a4fd-805b-458e-82de-a9de4349f4d0

- inputSha256: `b778ed79991a4b647816b98d834cb7309206ca97a18971fd889554100915b83b`
- dependencyDigests: `{}`
- passages: arei-amendment-royal-decree-2026-07-20/p-7424b8cb0225f1f5d562c4dd (context), arei-amendment-royal-decree-2026-07-20/p-b6db403200fb7de955e2c989 (cited), arei-amendment-royal-decree-2026-07-20/p-7da455f2ad6172d83b58a7a5 (context), arei-amendment-royal-decree-2026-07-20/p-c6150b9715ee7f61d4ea7bac (context), arei-amendment-royal-decree-2026-07-20/p-023941382c71827971e97f83 (cited), arei-amendment-royal-decree-2026-07-20/p-43a419b99cb925f7dee013ed (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6733a4fd-805b-458e-82de-a9de4349f4d0","kind":"amendment","title":"AREI Book 3 amendment of overturning-moment criterion","jurisdiction":"BE","regulatoryIds":["REG-36746b90-b0ee-4a77-aa2a-efbe3ec886d7"],"evidence":[{"id":"e1","sourceId":"arei-amendment-royal-decree-2026-07-20","passageId":"p-b6db403200fb7de955e2c989","quote":"In de veronderstelling van het grootste kipmoment is hij ten minste gelijk aan 1,25 wanneer de windbelasting berekend is voor zijn normale maximumkracht of zijn herleide kracht."},{"id":"e2","sourceId":"arei-amendment-royal-decree-2026-07-20","passageId":"p-023941382c71827971e97f83","quote":"De voorschriften hieronder vermeldt in de punten d.1. tot en met d.10. zijn van toepassing op steunen van luchtlijnen op laagspanning en van hoogspanningsluchtlijnen van de 1e categorie."}],"actor":{"text":"Technical stability provisions for overhead line supports in subsection 7.1.6.3(d.10).","evidenceIds":["e1"]},"action":{"text":"Article 28 replaces the fourth paragraph with the stated minimum criterion for the greatest overturning moment when wind load is calculated for normal maximum or reduced force.","evidenceIds":["e1","e2"]},"quantities":[{"text":"The replacement paragraph specifies a minimum of 1.25 under its stated conditions.","evidenceIds":["e1"]}],"limitations":["Research package rq-edaf4f19e610056a7f5a14b304891048; Royal Decree of 20 July 2026, NUMAC 2026005788. Book 3 chapter 7.1 concerns electricity transmission and distribution installations; not general building wiring. Independent verification required.","The pronoun hij refers to a quantity defined by the surrounding consolidated text; its exact definition and calculation must be verified before interpretation. This is not a standalone calculation.","No executable rule. Empty collections do not imply absence. Commencement must be verified against article 36 and authentic publication."]}
```

## lk-8c821449-f71c-44d4-b0aa-727d30648191

- inputSha256: `38fdef5820fcc64a1382077c10a2aa1eb6d13f78fe338d1fdd7102ca82ebe6b2`
- dependencyDigests: `{}`
- passages: arei-amendment-royal-decree-2026-07-20/p-46b69ed35f3fd23eb415bbcd (context), arei-amendment-royal-decree-2026-07-20/p-8c15d628bfbb8220527bb507 (cited), arei-amendment-royal-decree-2026-07-20/p-a1f695b402d74d2c96e1d23d (cited), arei-amendment-royal-decree-2026-07-20/p-8e019539eb8b91450c2e7f71 (context), arei-amendment-royal-decree-2026-07-20/p-834d3f92542077d599b40ae9 (cited), arei-amendment-royal-decree-2026-07-20/p-9c9f2b7ae1f4afcfd96acb31 (cited), arei-amendment-royal-decree-2026-07-20/p-28d3f08b96956e202ffe98f2 (cited), arei-amendment-royal-decree-2026-07-20/p-19b7ee91aab76e3576f0d868 (cited), arei-amendment-royal-decree-2026-07-20/p-0d5d5786b08e3c2e47d537b9 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8c821449-f71c-44d4-b0aa-727d30648191","kind":"amendment","title":"AREI Book 3 Dutch wording substitutions in articles 2–8","jurisdiction":"BE","regulatoryIds":["REG-36746b90-b0ee-4a77-aa2a-efbe3ec886d7"],"evidence":[{"id":"e1","sourceId":"arei-amendment-royal-decree-2026-07-20","passageId":"p-8c15d628bfbb8220527bb507","quote":"worden de woorden \"moet elektrisch en mechanisch verzekerd worden\" vervangen door de woorden \"wordt elektrisch en mechanisch verzekerd\";"},{"id":"e2","sourceId":"arei-amendment-royal-decree-2026-07-20","passageId":"p-8c15d628bfbb8220527bb507","quote":"2� in de Nederlandse tekst, tweede alinea, worden de woorden \"moet verwezenlijkt worden\" vervangen door de woorden \"wordt verwezenlijkt\";\n3� in de Nederlandse tekst, derde alinea, worden de woorden \"moet verwezenlijkt worden\" vervangen door de woorden \"wordt verwezenlijkt\"."},{"id":"e3","sourceId":"arei-amendment-royal-decree-2026-07-20","passageId":"p-a1f695b402d74d2c96e1d23d","quote":"de woorden \"moeten deze kabels tegen mechanische inwerkingen beschermd worden\" vervangen door de woorden \"worden deze kabels tegen mechanische inwerking beschermd\"."},{"id":"e4","sourceId":"arei-amendment-royal-decree-2026-07-20","passageId":"p-834d3f92542077d599b40ae9","quote":"de woorden \"moet op 4 m gebracht worden\" vervangen door de woorden \"wordt op 4 m gebracht\"."},{"id":"e5","sourceId":"arei-amendment-royal-decree-2026-07-20","passageId":"p-9c9f2b7ae1f4afcfd96acb31","quote":"de woorden \"moeten ge�soleerd worden\" vervangen door de woorden \"worden ge�soleerd\"."},{"id":"e6","sourceId":"arei-amendment-royal-decree-2026-07-20","passageId":"p-28d3f08b96956e202ffe98f2","quote":"de woorden \"moet verwezenlijkt worden\" vervangen door de woorden \"wordt verwezenlijkt\"."},{"id":"e7","sourceId":"arei-amendment-royal-decree-2026-07-20","passageId":"p-19b7ee91aab76e3576f0d868","quote":"de woorden \"moeten uitgevoerd worden\" vervangen door de woorden \"worden uitgevoerd\"."}],"actor":{"text":"AREI Book 3 chapter 7.1 provisions for electricity transmission and distribution installations.","evidenceIds":["e1"]},"action":{"text":"Articles 2, 3 and 5–8 replace specified Dutch modal wording in subsections 7.1.3.1, 7.1.3.3(b), 7.1.3.6(c.2), 7.1.4.2, 7.1.5.1 and 7.1.5.2. The amendment retains the stated four-metre value in article 5; no independent new technical duty is inferred.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"limitations":["Research package rq-edaf4f19e610056a7f5a14b304891048; Royal Decree of 20 July 2026, NUMAC 2026005788. General commencement discrepancy remains unresolved. Consult article 36 and authentic publication.","The four-metre reference and insulation wording are not standalone specifications. Determine the subject, scope and conditions from the consolidated text. The archived extractor replaces some legacy characters with U+FFFD.","Exact quotations from the successful structured-document artifact. Independent review required. No executable rule; empty collections do not imply absence."]}
```

## lk-8fdb868c-c648-4a0d-87b4-46f71f66e17b

- inputSha256: `63f65235979e7df770bfdc0ab6e5f1921a173a71572c270d2ab8404aefa633c8`
- dependencyDigests: `{}`
- passages: sibelga-gas-technical-regulation-proposal-2024/p-691176d9f246f90dd4d0755d (context), sibelga-gas-technical-regulation-proposal-2024/p-01c84f9b1322ad4c1dbe5f29 (cited), sibelga-gas-technical-regulation-proposal-2024/p-8f8c43acf5bf807d6605d5c1 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8fdb868c-c648-4a0d-87b4-46f71f66e17b","kind":"obligation","title":"Sibelga 2024 proposal for the Brussels gas technical regulation, new art. 22bis: save duly justified exceptional circumstances, a planned service postponed by the DSO is rescheduled on the first following working day with priority for the network user, who may claim compensation under the Civil Code if the DSO did not warn them on the working day before the service and the postponement is attributable only to the DSO","jurisdiction":"BE-BRU","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"sibelga-gas-technical-regulation-proposal-2024","passageId":"p-01c84f9b1322ad4c1dbe5f29","quote":"Sauf circonstance exceptionnelle dûment justifiée par le gestionnaire du réseau de distribution, tout\nreport d’une prestation planifiée du fait du gestionnaire du réseau de distribution fait l’objet d’une\nreplanification dans le premier jour ouvrable qui suit."},{"id":"e2","sourceId":"sibelga-gas-technical-regulation-proposal-2024","passageId":"p-01c84f9b1322ad4c1dbe5f29","quote":"l’utilisateur du réseau de distribution peut demander, sur la base des dispositions pertinentes du Code\ncivil, une indemnisation pour le report visé à l’alinéa 1er, si le gestionnaire du réseau de distribution n’a\npas averti l’utilisateur du réseau de distribution dans le jour ouvrable qui précède la prestation et que\nce report n’est attribuable qu’au gestionnaire du réseau de distribution."},{"id":"e3","sourceId":"sibelga-gas-technical-regulation-proposal-2024","passageId":"p-01c84f9b1322ad4c1dbe5f29","quote":"Lors de la replanification visée à l’alinéa 1er, le gestionnaire du réseau de distribution donne priorité à\nl’utilisateur du réseau de distribution concerné et l’informe, le cas échéant, de sa possibilité visée à\nl’alinéa 2."}],"actor":{"text":"The Brussels gas DSO, for a planned service (for example a connection or meter appointment) it postpones.","evidenceIds":["e1"]},"action":{"text":"Reschedules the postponed service on the first following working day, gives the network user priority and informs them of the possible compensation claim.","evidenceIds":["e1","e3"]},"conditions":[{"text":"The postponement is caused by the DSO.","evidenceIds":["e1"]},{"text":"Compensation may be claimed under the Civil Code only if the DSO did not warn the user on the working day before the service and the postponement is attributable solely to the DSO.","evidenceIds":["e2"]}],"exceptions":[{"text":"Exceptional circumstances duly justified by the DSO.","evidenceIds":["e1"]}],"timing":[{"text":"Rescheduling within the first following working day; warning needed by the working day before the service to avoid a compensation claim.","evidenceIds":["e1","e2"]}],"limitations":["Source: Sibelga proposal of 2024 to amend the Brussels gas distribution technical regulation, as published by Brugel (archived PDF SHA-256 dac9a245…; Poppler text extraction). This is a PROPOSAL by the distribution system operator, not the text in force and not binding law per se: whether Brugel approved it, with or without changes, and what the Brussels gas technical regulation in force on 9 December 2026 says was not verified.","The proposal's own Article 20 states an entry into force on 1 April 2024 (context passage p-11fee40916afff0be83fe8b4); that date is the proposed one and was not confirmed against a published approval.","'Utilisateur du réseau de distribution' is the network user at the connection point, normally the occupant or owner; a construction company is concerned only for its own premises or when it handles the meter or connection on a client's behalf.","Passage label 'Art. 8' is the article of the amending proposal that inserts art. 22bis; the article numbering in the regulation actually in force may differ. Flie may use this only as an informational planning note for a client's gas appointment, never to promise compensation.","Research proposition only (PROPOSED, review null): not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-90619c70-a9c9-454c-afb2-0fc26dcd3739

- inputSha256: `facfe4f89fefc4ec81924873d946078d3646c9721563e59b97e73b91e7cb8f05`
- dependencyDigests: `{}`
- passages: arei-amendment-royal-decree-2026-07-20/p-8561c9d579ec47e868d24e1e (context), arei-amendment-royal-decree-2026-07-20/p-1733c44866731c63e4306ee3 (cited), arei-amendment-royal-decree-2026-07-20/p-e13d9cb3a07979bae0b41847 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-90619c70-a9c9-454c-afb2-0fc26dcd3739","kind":"amendment","title":"AREI Book 3 aerodynamic coefficient and associated table amendments","jurisdiction":"BE","regulatoryIds":["REG-36746b90-b0ee-4a77-aa2a-efbe3ec886d7"],"evidence":[{"id":"e1","sourceId":"arei-amendment-royal-decree-2026-07-20","passageId":"p-1733c44866731c63e4306ee3","quote":"- actieve geleiders, waakdraden en aardgeleiders:\nde waarde van de aerodynamische co�ffici�nt bedraagt 1,45."},{"id":"e2","sourceId":"arei-amendment-royal-decree-2026-07-20","passageId":"p-1733c44866731c63e4306ee3","quote":"het tweede streepje en de tabel 7.6. worden opgeheven;"},{"id":"e3","sourceId":"arei-amendment-royal-decree-2026-07-20","passageId":"p-1733c44866731c63e4306ee3","quote":"de tabel 7.7. wordt vernummerd en wordt de tabel 7.6.;"},{"id":"e4","sourceId":"arei-amendment-royal-decree-2026-07-20","passageId":"p-1733c44866731c63e4306ee3","quote":"de tabel 7.8. wordt vernummerd en wordt de tabel 7.7."}],"actor":{"text":"Design documentation for active conductors, guard wires and earth conductors in the scope of subsection 7.1.6.3(d.5).","evidenceIds":["e1"]},"action":{"text":"Article 23 replaces the first dash, repeals the second dash and table 7.6, and renumbers tables 7.7 and 7.8.","evidenceIds":["e1","e2","e3","e4"]},"quantities":[{"text":"The replacement text specifies an aerodynamic coefficient of 1.45 for the listed conductors.","evidenceIds":["e1"]}],"limitations":["Research package rq-edaf4f19e610056a7f5a14b304891048; Royal Decree of 20 July 2026, NUMAC 2026005788. Book 3 chapter 7.1 concerns electricity transmission and distribution installations; not general building wiring. Independent verification required.","This is a research reading of a specific technical clause, not a standalone calculation or permission to apply the coefficient to unrelated structures. The extracted quotation contains U+FFFD for legacy-encoded characters; verify the original.","No executable rule. Empty collections do not imply absence. Commencement must be verified against article 36 and authentic publication."]}
```

## lk-a95704cc-9110-4639-9405-2fc3389e4ec9

- inputSha256: `8f720466e68c200171af3aa97e5765d34cce5d0fb98867aec87678349ab0288a`
- dependencyDigests: `{}`
- passages: sibelga-gas-technical-regulation-proposal-2024/p-e47f2ba1f3ee875b77852537 (context), sibelga-gas-technical-regulation-proposal-2024/p-7f81523b0cece1a370d9e7f3 (cited), sibelga-gas-technical-regulation-proposal-2024/p-d48e4448f607aa776b7b82a2 (context), sibelga-gas-technical-regulation-proposal-2024/p-e9afca820ff665bf7c400cd0 (cited), sibelga-gas-technical-regulation-proposal-2024/p-9caf1636d49ff6e71dc6e731 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a95704cc-9110-4639-9405-2fc3389e4ec9","kind":"obligation","title":"Sibelga 2024 proposal for the Brussels gas technical regulation, art. 9 §§ 1 and 3: where gas was consumed with a contract but not correctly measured because the integrity of the connection or metering equipment was breached, the DSO invoices the network user for the unmeasured volume (less the quantity already billed by the access holder) at the applicable tariff plus technical and administrative costs; a specialised DSO agent, identified by staff number, draws up a report of the manipulations with photographs (unless this endangers the agents), a replaced meter is kept at least three years, and the report is valid until proof to the contrary","jurisdiction":"BE-BRU","regulatoryIds":["REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"sibelga-gas-technical-regulation-proposal-2024","passageId":"p-7f81523b0cece1a370d9e7f3","quote":"Le présent article s’applique pour le gaz consommé avec une base contractuelle mais sans\nmesure correcte de la consommation suite à une atteinte à l’intégrité du raccordement et/ou de\nl’équipement de comptage."},{"id":"e2","sourceId":"sibelga-gas-technical-regulation-proposal-2024","passageId":"p-7f81523b0cece1a370d9e7f3","quote":"Le gestionnaire du réseau de distribution facture et récupère, auprès de l’utilisateur du réseau de\ndistribution :\n1° les coûts du volume total de gaz consommé non mesuré correctement, déduction faite de la\nquantité de gaz facturée avec une base contractuelle par le détenteur d'accès, selon le tarif\napplicable et,\n2° les frais techniques et administratifs liés à l’accomplissement de cette tâche."},{"id":"e3","sourceId":"sibelga-gas-technical-regulation-proposal-2024","passageId":"p-e9afca820ff665bf7c400cd0","quote":"Lorsque le gestionnaire du réseau de distribution constate qu’il a été porté atteinte à l’intégrité du\nraccordement et/ou de l’équipement de comptage de quelque manière que ce soit, le gestionnaire du\nréseau de distribution dresse un constat des manipulations opérées."},{"id":"e4","sourceId":"sibelga-gas-technical-regulation-proposal-2024","passageId":"p-e9afca820ff665bf7c400cd0","quote":"Le constat visé à l’alinéa 1er est dressé par un agent spécialisé du gestionnaire du réseau de distribution."},{"id":"e5","sourceId":"sibelga-gas-technical-regulation-proposal-2024","passageId":"p-e9afca820ff665bf7c400cd0","quote":"Le gestionnaire du réseau de distribution prend des photographies des manipulations observées et les\njoint au constat, sauf en cas de risque pour la sécurité de ses agents dûment notifiée dans le constat."},{"id":"e6","sourceId":"sibelga-gas-technical-regulation-proposal-2024","passageId":"p-e9afca820ff665bf7c400cd0","quote":"Si le compteur est remplacé, le compteur auquel il a été porté atteinte est conservé sur\nle site du gestionnaire du réseau de distribution pendant un délai de minimum trois ans à dater du\nremplacement."},{"id":"e7","sourceId":"sibelga-gas-technical-regulation-proposal-2024","passageId":"p-e9afca820ff665bf7c400cd0","quote":"Les constats du gestionnaire de réseau de distribution font foi jusqu’à preuve du contraire."},{"id":"e8","sourceId":"sibelga-gas-technical-regulation-proposal-2024","passageId":"p-e9afca820ff665bf7c400cd0","quote":"L’agent spécialisé instrumentant est valablement identifié, dans\nle constat et vis-à-vis des tiers, par son numéro de matricule."}],"actor":{"text":"The Brussels gas distribution system operator (Sibelga), towards the network user at a connection whose connection or metering equipment was tampered with.","evidenceIds":["e2","e3"]},"action":{"text":"Draws up a report of the manipulations and invoices the network user for the unmeasured gas and the technical and administrative costs.","evidenceIds":["e2","e3"]},"conditions":[{"text":"Applies to gas consumed with a contractual basis but not correctly measured following a breach of the integrity of the connection and/or metering equipment.","evidenceIds":["e1"]},{"text":"The report is drawn up by a specialised DSO agent, identified in the report and towards third parties by staff number.","evidenceIds":["e4","e8"]},{"text":"Photographs of the observed manipulations are attached to the report.","evidenceIds":["e5"]},{"text":"The DSO's reports are valid until proof to the contrary.","evidenceIds":["e7"]}],"exceptions":[{"text":"No photographs where there is a risk to the agents' safety, duly noted in the report.","evidenceIds":["e5"]}],"timing":[{"text":"A replaced tampered meter is kept at the DSO's site for at least three years from replacement.","evidenceIds":["e6"]}],"quantities":[{"text":"Invoiced volume: total gas not correctly measured, less the quantity billed with a contractual basis by the access holder, at the applicable tariff.","evidenceIds":["e2"]}],"limitations":["Source: Sibelga proposal of 2024 to amend the Brussels gas distribution technical regulation, as published by Brugel (archived PDF SHA-256 dac9a245…; Poppler text extraction). This is a PROPOSAL by the distribution system operator, not the text in force and not binding law per se: whether Brugel approved it, with or without changes, and what the Brussels gas technical regulation in force on 9 December 2026 says was not verified.","The proposal's own Article 20 states an entry into force on 1 April 2024 (context passage p-11fee40916afff0be83fe8b4); that date is the proposed one and was not confirmed against a published approval.","'Utilisateur du réseau de distribution' is the network user at the connection point, normally the occupant or owner; a construction company is concerned only for its own premises or when it handles the meter or connection on a client's behalf.","Read and not claimed: art. 9 § 2 (the network user invoiced is the one linked to the access point in the access register for the period concerned; exceptionally a third party shown by supporting evidence to be the actual beneficiary), § 4 (the unmeasured volume is estimated under art. 9ter, less the consumption actually measured), § 5 (what the technical and administrative costs cover, set by tariff) and § 6 (the DSO does its utmost to send the payment request within fourteen months of replacing or repairing the meter and sends the report at least three months before it). The tariffs themselves are not in the source. Flie should only use this to warn that handling a sealed meter or connection without the DSO is treated as tampering, not to compute any amount.","Research proposition rejected by Opus: not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-a9c102d4-2691-4c45-bec0-557c95374fab

- inputSha256: `8af9e6c2be32c6cb1591c4341f3a2e7e61051714f9ccf9c4a7bd4439d8baed16`
- dependencyDigests: `{}`
- passages: brugel-decision-136-2020-technical-regulations/p-fca4098566cf302d5f75c573 (context), brugel-decision-136-2020-technical-regulations/p-b97f29c7cdaa835d776bb630 (cited), brugel-decision-136-2020-technical-regulations/p-eb6656c8c357debb11bf6978 (cited), brugel-decision-136-2020-technical-regulations/p-8fc55d20e3a7a37d78d755ce (context), brugel-decision-136-2020-technical-regulations/p-d3523e896ed0f46f3ac6a4aa (context), brugel-decision-136-2020-technical-regulations/p-168d9d52a7bd8b79b595081c (cited), brugel-decision-136-2020-technical-regulations/p-281906e59340b909b993d3d4 (cited), brugel-decision-136-2020-technical-regulations/p-49a7985e54b6fb307ea9be96 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a9c102d4-2691-4c45-bec0-557c95374fab","kind":"amendment","title":"Brugel decision 136 of 17 June 2020: on Sibelga's proposal of 24 October 2019 (detail study for low-voltage installations above 56 kVA, postponement or cancellation of planned works, a flat-rate per-kVA contribution to low-voltage network development for dwellings with electric-vehicle charging points or electric heating, metering for low-voltage access points of at least 56 kVA, reduction for early payment), Brugel approves articles 4, 5, 6, 7, 9 and 13, approves articles 3 and 12 subject to replacing 'peuvent faire' by 'font', and approves the per-kVA contribution only subject to the points of section 4 and for a transitional period up to 31 December 2021; the decision enters into force on publication on Brugel's website","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brugel-decision-136-2020-technical-regulations","passageId":"p-b97f29c7cdaa835d776bb630","quote":"Par courrier du 24 octobre 2019, le gestionnaire du réseau de distribution (ci-après « GRD »\nou « SIBELGA ») a introduit une proposition de modification des règlements techniques"},{"id":"e2","sourceId":"brugel-decision-136-2020-technical-regulations","passageId":"p-b97f29c7cdaa835d776bb630","quote":"– la consécration de l’étude de détail pour les installations se trouvant en basse tension\net dont la capacité de raccordement est supérieure à 56 kVA ;\n– les reports ou annulation des travaux planifiés ;"},{"id":"e3","sourceId":"brugel-decision-136-2020-technical-regulations","passageId":"p-eb6656c8c357debb11bf6978","quote":"– l’intervention dans le développement du réseau basse tension pour les logements\ndisposant des points de recharges de véhicules électriques ou de chauffages\nélectriques ;\n– l’adaptation des équipements de comptages pour les points d’accès basse tension pour\nlesquels la capacité de raccordement est de 56 kVA minimum ;\n– La possibilité de réduction pour paiement avant échéance."},{"id":"e4","sourceId":"brugel-decision-136-2020-technical-regulations","passageId":"p-168d9d52a7bd8b79b595081c","quote":"- BRUGEL approuve les articles 4, 5, 6, 7, 9 et 13 de la proposition de SIBELGA.\n- En ce qui concerne les articles 3 et 12, BRUGEL approuve sous réserve de modification\ndes termes « peuvent faire » par le terme « font »."},{"id":"e5","sourceId":"brugel-decision-136-2020-technical-regulations","passageId":"p-281906e59340b909b993d3d4","quote":"o la proposition est approuvée sous réserve de tenir compte des points soulevés\ndans le point 4 de la présente décision. SIBELGA est invité à réexaminer\nl’adaptation des articles concernés par cette proposition, en concertation avec\nBRUGEL. La proposition amendée sera soumise à l’approbation de BRUGEL qui\ndécidera de son entrée en vigueur."},{"id":"e6","sourceId":"brugel-decision-136-2020-technical-regulations","passageId":"p-281906e59340b909b993d3d4","quote":"o Les dispositions relatives à l’intervention forfaitaire par KVA ne pourront être\napplicables que pour une période transitoire, qui s’étalera entre le moment de leur\napprobation jusqu’au 31 décembre 2021."},{"id":"e7","sourceId":"brugel-decision-136-2020-technical-regulations","passageId":"p-281906e59340b909b993d3d4","quote":"La présente décision entre en vigueur le jour de sa publication sur le site internet de BRUGEL."},{"id":"e8","sourceId":"brugel-decision-136-2020-technical-regulations","passageId":"p-281906e59340b909b993d3d4","quote":"BRUGEL invite SIBELGA à lui communiquer, dans les 40 jours suivant la publication de la\nprésente décision, la version coordonnée des règlements techniques électricité et gaz, aussi\nbien en néerlandais qu’en français, en intégrant les articles approuvés."}],"actor":{"text":"Brugel (Brussels energy regulator) approving amendments proposed by Sibelga, the Brussels electricity and gas DSO.","evidenceIds":["e1","e4"]},"action":{"text":"Approves amendments to the Brussels electricity and gas technical regulations, partly unconditionally, partly with a wording change and, for the per-kVA contribution, conditionally and temporarily.","evidenceIds":["e4","e5","e6"]},"conditions":[{"text":"Topics of the proposal: detail study for low-voltage connections above 56 kVA; postponement or cancellation of planned works; per-kVA contribution for dwellings with EV charging points or electric heating; metering for low-voltage access points of at least 56 kVA; reduction for payment before the due date.","evidenceIds":["e1","e2","e3"]},{"text":"Articles 3 and 12 are approved only with 'peuvent faire' replaced by 'font' (turning a possibility into a rule).","evidenceIds":["e4"]},{"text":"The per-kVA contribution is approved subject to section 4; Sibelga is invited to re-examine the articles concerned together with Brugel, and the amended proposal will be submitted to Brugel, which decides on its entry into force.","evidenceIds":["e5"]}],"timing":[{"text":"Per-kVA contribution provisions apply only for a transitional period from approval up to 31 December 2021.","evidenceIds":["e6"]},{"text":"The decision enters into force on the day of its publication on Brugel's website; Brugel invites Sibelga to send the coordinated French and Dutch texts within 40 days of publication.","evidenceIds":["e7","e8"]}],"limitations":["Brugel decision 136 of 17 June 2020 (PDF, SHA-256 c5fa3310…); the cover page shows the date as '17/06/20220', a typing error in the original for 17/06/2020. The decision reports Brugel's reasoning and approval; the amended articles of the technical regulations themselves are not in this source, and whether and how they were later changed was not verified as of 9 December 2026.","Which numbered articles of the proposal correspond to which topic is not stated in the quoted text; the proposal itself is not in the corpus.","The per-kVA transitional period ended on 31 December 2021 on the decision's own terms; what replaced it was not researched.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-bdd58f43-6933-4f82-b34f-4157b575d534

- inputSha256: `33c6be93f47473ca5adf3a1852fd73da0d29ee24d900fb5a3324fcdd4c10f6b9`
- dependencyDigests: `{}`
- passages: arei-amendment-royal-decree-2026-07-20/p-0d5d5786b08e3c2e47d537b9 (context), arei-amendment-royal-decree-2026-07-20/p-b81f09fbddd13f13007c5fec (cited), arei-amendment-royal-decree-2026-07-20/p-8889de344c86fd742ed3eb6e (cited), arei-amendment-royal-decree-2026-07-20/p-e19af7943fe17db537b3a3f9 (cited), arei-amendment-royal-decree-2026-07-20/p-470e57b5780cfbd7ba7b882c (cited), arei-amendment-royal-decree-2026-07-20/p-4dca679c7803382e7a285ffb (context), arei-amendment-royal-decree-2026-07-20/p-bb300560ccaee39c4be39b42 (cited), arei-amendment-royal-decree-2026-07-20/p-c6150b9715ee7f61d4ea7bac (context), arei-amendment-royal-decree-2026-07-20/p-023941382c71827971e97f83 (context), arei-amendment-royal-decree-2026-07-20/p-43a419b99cb925f7dee013ed (cited), arei-amendment-royal-decree-2026-07-20/p-5cca744d5272151192c9abab (context)

```json
{"schemaVersion":"1.1.0","id":"lk-bdd58f43-6933-4f82-b34f-4157b575d534","kind":"amendment","title":"AREI Book 3 Dutch wording substitutions in articles 10–18","jurisdiction":"BE","regulatoryIds":["REG-36746b90-b0ee-4a77-aa2a-efbe3ec886d7"],"evidence":[{"id":"e1","sourceId":"arei-amendment-royal-decree-2026-07-20","passageId":"p-b81f09fbddd13f13007c5fec","quote":"de woorden \"moeten samengesteld zijn\" vervangen door de woorden \"zijn samengesteld\"."},{"id":"e2","sourceId":"arei-amendment-royal-decree-2026-07-20","passageId":"p-8889de344c86fd742ed3eb6e","quote":"de woorden \"moet geen enkele controle op hun weerstand uitgevoerd worden\" vervangen door de woorden \"wordt geen enkele controle op hun weerstand uitgevoerd\" en worden de woorden \"moet de maximum toegelaten belasting berekend worden\" vervangen door de woorden \"wordt de maximum toegelaten belasting berekend\"."},{"id":"e3","sourceId":"arei-amendment-royal-decree-2026-07-20","passageId":"p-e19af7943fe17db537b3a3f9","quote":"de woorden \"moeten de bevestigingsstukken van de geleiders aan de isolatoren het verschuiven verhinderen\" vervangen door de woorden \"verhinderen de bevestigingsstukken van de geleiders aan de isolatoren het verschuiven\"."},{"id":"e4","sourceId":"arei-amendment-royal-decree-2026-07-20","passageId":"p-470e57b5780cfbd7ba7b882c","quote":"de woorden \"moeten beschermd zijn\" vervangen door de woorden \"zijn beschermd\" en worden de woorden \"moet verzekerd zijn\" vervangen door de woorden \"is verzekerd\"."},{"id":"e5","sourceId":"arei-amendment-royal-decree-2026-07-20","passageId":"p-bb300560ccaee39c4be39b42","quote":"de woorden \"De tuikabels moeten geaard zijn\" vervangen door de woorden \"De tuikabels zijn geaard\"."},{"id":"e6","sourceId":"arei-amendment-royal-decree-2026-07-20","passageId":"p-43a419b99cb925f7dee013ed","quote":"de woorden \"moeten berekend worden\" vervangen door de woorden \"worden berekend\"."}],"actor":{"text":"AREI Book 3 chapter 7.1 provisions for electricity transmission and distribution installations.","evidenceIds":["e1"]},"action":{"text":"Articles 10–13, 15 and 18 replace specified Dutch wording relating to composition, resistance checks and maximum load, conductor attachment, protection, guy-wire earthing and calculation. These are textual amendments to existing provisions, not blanket exemptions from testing or protection.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"limitations":["Research package rq-edaf4f19e610056a7f5a14b304891048; Royal Decree of 20 July 2026, NUMAC 2026005788. General commencement discrepancy remains unresolved. Consult article 36 and authentic publication.","The referenced subsections and the scope rule in article 17 must be read in full. No inference that removing modal verbs removes safety obligations.","Exact quotations from the successful structured-document artifact. Independent review required. No executable rule; empty collections do not imply absence."]}
```

## lk-c820c7bc-dce2-48f5-8ee3-1d3ac255ed67

- inputSha256: `99491c4c2438d56992d1441ee681ccbccb3b30bf285a92decfa6c89caee85da3`
- dependencyDigests: `{}`
- passages: arei-amendment-royal-decree-2026-07-20/p-2524cd2f109f4b3b3c2a05a5 (context), arei-amendment-royal-decree-2026-07-20/p-8561c9d579ec47e868d24e1e (cited), arei-amendment-royal-decree-2026-07-20/p-1733c44866731c63e4306ee3 (context), arei-amendment-royal-decree-2026-07-20/p-7d92c2a690729fd2be794ea1 (context), arei-amendment-royal-decree-2026-07-20/p-7424b8cb0225f1f5d562c4dd (cited), arei-amendment-royal-decree-2026-07-20/p-b6db403200fb7de955e2c989 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c820c7bc-dce2-48f5-8ee3-1d3ac255ed67","kind":"amendment","title":"AREI Book 3 Dutch wording substitutions in articles 22 and 27","jurisdiction":"BE","regulatoryIds":["REG-36746b90-b0ee-4a77-aa2a-efbe3ec886d7"],"evidence":[{"id":"e1","sourceId":"arei-amendment-royal-decree-2026-07-20","passageId":"p-8561c9d579ec47e868d24e1e","quote":"de woorden \"moet de in aanmerking te nemen effectieve dynamische druk gelijk genomen worden aan 0,25 qb\" vervangen door de woorden \"wordt de in aanmerking te nemen effectieve dynamische druk gelijk genomen aan 0,25 qb\"."},{"id":"e2","sourceId":"arei-amendment-royal-decree-2026-07-20","passageId":"p-7424b8cb0225f1f5d562c4dd","quote":"de woorden \"Houten palen moeten voldoen aan\" vervangen door de woorden \"Houten palen voldoen aan\" en worden de woorden \"moeten houten palen berekend worden\" vervangen door de woorden \"worden houten palen berekend\"."}],"actor":{"text":"AREI Book 3 chapter 7.1 provisions for electricity transmission and distribution installations.","evidenceIds":["e1"]},"action":{"text":"Articles 22 and 27 revise the Dutch wording of the effective dynamic pressure clause and wooden-pole clauses; article 22 retains the value 0.25 qb.","evidenceIds":["e1","e2"]},"limitations":["Research package rq-edaf4f19e610056a7f5a14b304891048; Royal Decree of 20 July 2026, NUMAC 2026005788. General commencement discrepancy remains unresolved. Consult article 36 and authentic publication.","The amendments do not provide the definition of qb or a complete design method. Read consolidated d.4 and d.9 and article 17; no engineering calculation is authorised.","Exact quotations from the successful structured-document artifact. Independent review required. No executable rule; empty collections do not imply absence."]}
```

## lk-ec1d2af8-7452-42e5-bf1f-c91f7b26435f

- inputSha256: `b437b990856961cc2dc13aecab540e930b9906f164ad60835eaeff8b164bcc2b`
- dependencyDigests: `{}`
- passages: arei-amendment-royal-decree-2026-07-20/p-9e962b10a4ccd34d25c23d69 (context), arei-amendment-royal-decree-2026-07-20/p-7d92c2a690729fd2be794ea1 (cited), arei-amendment-royal-decree-2026-07-20/p-7424b8cb0225f1f5d562c4dd (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ec1d2af8-7452-42e5-bf1f-c91f7b26435f","kind":"amendment","title":"AREI Book 3 restructuring of subsection 7.1.6.3(d.8)","jurisdiction":"BE","regulatoryIds":["REG-36746b90-b0ee-4a77-aa2a-efbe3ec886d7"],"evidence":[{"id":"e1","sourceId":"arei-amendment-royal-decree-2026-07-20","passageId":"p-7d92c2a690729fd2be794ea1","quote":"de titel van het punt 8.1. wordt opgeheven;"},{"id":"e2","sourceId":"arei-amendment-royal-decree-2026-07-20","passageId":"p-7d92c2a690729fd2be794ea1","quote":"in de Nederlandse tekst van het vroegere punt d.8.1 wordt het woord \"moeten\" opgeheven;"},{"id":"e3","sourceId":"arei-amendment-royal-decree-2026-07-20","passageId":"p-7d92c2a690729fd2be794ea1","quote":"het punt d.8.2. wordt opgeheven."}],"actor":{"text":"Subsection 7.1.6.3(d.8) in Book 3.","evidenceIds":["e1"]},"action":{"text":"Article 26 removes the title of point 8.1, deletes the word moeten in the former Dutch d.8.1 text and repeals d.8.2.","evidenceIds":["e1","e2","e3"]},"limitations":["Research package rq-edaf4f19e610056a7f5a14b304891048; Royal Decree of 20 July 2026, NUMAC 2026005788. Book 3 chapter 7.1 concerns electricity transmission and distribution installations; not general building wiring. Independent verification required.","Do not infer that the entire d.8 obligation is repealed. Compare the consolidated subsection and article 17 before use.","No executable rule. Empty collections do not imply absence. Commencement must be verified against article 36 and authentic publication."]}
```

## lk-f03a22f4-cc94-46ef-8a6a-8be3a7ccc4ca

- inputSha256: `9eb1705fab5c4ee249cfdb29cae3e8ba03eb5be8250e47ceb36e1603003bd229`
- dependencyDigests: `{}`
- passages: brugel-decision-136-2020-technical-regulations/p-3aea486a3745005299599731 (context), brugel-decision-136-2020-technical-regulations/p-1753b47c1b072a27fc279960 (cited), brugel-decision-136-2020-technical-regulations/p-0bd79669a8db37ab7e6a8e6d (context), brugel-decision-136-2020-technical-regulations/p-b97f29c7cdaa835d776bb630 (context), brugel-decision-136-2020-technical-regulations/p-eb6656c8c357debb11bf6978 (cited), brugel-decision-136-2020-technical-regulations/p-8fc55d20e3a7a37d78d755ce (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f03a22f4-cc94-46ef-8a6a-8be3a7ccc4ca","kind":"financial","title":"Brugel decision 136 of 17 June 2020, section 3: Brugel decides to modify the technical-regulation article on reductions for payment before the due date (or a payment plan) so that the reduction becomes a right for every user who meets the conditions, to ensure non-discriminatory treatment; the reduction rates are not yet written into the articles pending a revision of the off-contract and fraudulent consumption regimes","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brugel-decision-136-2020-technical-regulations","passageId":"p-1753b47c1b072a27fc279960","quote":"• Pour ce qui concerne la réduction pour paiement anticipé ou conclusion d’un\nplan de paiement :"},{"id":"e2","sourceId":"brugel-decision-136-2020-technical-regulations","passageId":"p-1753b47c1b072a27fc279960","quote":"BRUGEL considère tout à fait nécessaire de modifier cet article afin de rendre obligation\nle droit de réduction et ce afin d’assurer un traitement non discriminatoire à l’ensemble\ndes usagers qui se trouvent dans les conditions pour en bénéficier. Cette proposition de\nmodification sera intégrée dans la décision d’approbation."},{"id":"e3","sourceId":"brugel-decision-136-2020-technical-regulations","passageId":"p-1753b47c1b072a27fc279960","quote":"Néanmoins, les régimes de consommation hors\ncontrat ou frauduleuse doivent faire l’objet d’une révision importante. Si des modifications\ndevraient être intégrées, BRUGEL préfère les faire après la finalisation de cette révision."},{"id":"e4","sourceId":"brugel-decision-136-2020-technical-regulations","passageId":"p-eb6656c8c357debb11bf6978","quote":"– La possibilité de réduction pour paiement avant échéance."}],"actor":{"text":"Network users invoiced by Sibelga who qualify for the early-payment or payment-plan reduction; Brugel imposes the change.","evidenceIds":["e1","e2"]},"action":{"text":"The reduction for early payment becomes an obligation for the DSO towards every user meeting the conditions.","evidenceIds":["e2","e4"]},"conditions":[{"text":"Applies to users who meet the conditions for the reduction (conditions not stated in this source).","evidenceIds":["e2"]}],"exceptions":[{"text":"Reduction rates are not written into the articles yet; Brugel prefers to wait for the revision of the off-contract and fraudulent consumption regimes.","evidenceIds":["e3"]}],"limitations":["Brugel decision 136 of 17 June 2020 (PDF, SHA-256 c5fa3310…); the cover page shows the date as '17/06/20220', a typing error in the original for 17/06/2020. The decision reports Brugel's reasoning and approval; the amended articles of the technical regulations themselves are not in this source, and whether and how they were later changed was not verified as of 9 December 2026.","The context suggests the reduction concerns invoices for consumption off-contract or after fraud, but the article number, conditions and rates are not in this source. Decision 136 approves articles 3 and 12 only with 'peuvent faire' replaced by 'font'; that this is the change meant here is a plausible but unverified reading.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### brugel-decision-136-2020-technical-regulations p-8fc55d20e3a7a37d78d755ce (cited by lk-074bf45a-0894-4d5d-a9cd-f960d964d986, lk-a9c102d4-2691-4c45-bec0-557c95374fab, lk-f03a22f4-cc94-46ef-8a6a-8be3a7ccc4ca)

```text
3 Consultation et le rapport de BRUGEL sur cette
consultation
La consultation publique organisée par SIBELGA a suscité les réactions du Conseil des usagers
de l’électricité et du gaz en Région de Bruxelles-Capitale (ci-après « le Conseil »), de la FEBEG,
de Bruxelles-Environnement et d’InfoGazElec (ci-après « IGE »). Une synthèse consolidée des
différentes réponses reçues est développée ci-après, réparties selon les deux principaux
thèmes abordés. Après chaque point soulevé, une position de BRUGEL est exprimée en
fonction de l’état actuel de ses réflexions sur la problématique.
- Pour ce qui concerne l’intervention forfaitaire par kVA dans le développement du
réseau basse tension :
Pour rappel, la proposition de SIBELGA visait la définition des conditions d’application d’un
forfait kVA sur le compteur et sur le branchement collectif pour couvrir les investissements
supplémentaires dans le réseau et pour éviter des demandes de raccordement pour les
maximums des puissances garanties par le règlement technique par compteur ou pour la
recharge semi-rapide des véhicules électriques. En effet, l’article 89 du règlement technique
garantie une capacité minimale de raccordement de 9.2 kVA par utilisateur.
Par cette proposition, SIBELGA souhaite :
- inciter les utilisateurs à limiter la demande en capacité en tenant compte de leurs besoins
de prélèvement effectifs et plus spécifiquement au vu de la percée attendue du véhicule
électrique ;
```

### brugel-decision-136-2020-technical-regulations p-9de6f80e1ae216a35e1c64aa (cited by lk-074bf45a-0894-4d5d-a9cd-f960d964d986)

```text
- encourager la recharge lente dans les immeubles de logement ;
- inciter à un pilotage optimisé de la consommation dans l’immeuble ;
- financer les surcouts de renforcement du réseau électrique induits par ces demandes de
capacités non standards (hors coûts de raccordements).
• Concernant les objectifs poursuivis par la proposition de SIBELGA :
La FEBEG, BE et le Conseil sont d’avis qu’il faut, au regard des objectifs de réduction des
émissions de CO2, apporter une réponse adéquate au coût sociétal le plus faible, dans la
gestion et le développement des réseaux, à l’essor progressif de l’électrification (chauffage
et transport) et l’intégration des nouveaux usages, tant en consommation qu’en
production. Ces acteurs s’accordent sur le besoin d’une réponse complète qui intègre
l’ensemble des enjeux. BE et le Conseil attirent l’attention sur le besoin d’assurer un
caractère équitable du financement du réseau, d’optimiser les besoins d’investissements
sans entraver l’électrification ou dissuader l’utilisation rationnelle d’énergie. La FEBEG et
le Conseil demandent en outre, que l’impact des décisions tarifaires sur l’atteinte des
objectifs de la transition énergétique fasse l’objet d’une analyse préalable. Tous ces acteurs
considèrent donc que la proposition de SIBELGA devrait être complétée et que d’autres
mesures devraient être prises pour répondre aux enjeux de la transition énergétique.
5 / 12 17/06/2020
BRUGEL partage cette conclusion et estime que la question du développement des réseaux
dans le contexte de la transition énergétique doit être traitée selon une vision globale,
```

### brugel-decision-136-2020-technical-regulations p-7823d2d78b38af427e991569 (context by lk-074bf45a-0894-4d5d-a9cd-f960d964d986)

```text
intégrée et qui tient compte des considérations et enjeux évoqués par les acteurs
(accroissement de l’électrification, intégration des nouveaux usages, optimisation des
investissements, tarifs équitables…). Toutefois, BRUGEL ne rejette pas l’idée
d’implémenter progressivement des mesures visant à répondre à ces enjeux en tenant
compte des contraintes sur le réseau à court et moyen termes.
Les autres points soulevés lors de la consultation publique viennent principalement de la
FEBEG et sont commentés ci-après.
• Concernant le principe de la création d’un nouveau tarif via une modification
du règlement technique :
Etant donné que la proposition de SIBELGA visait l’application d’un forfait par kVA, la
FEBEG s’interroge sur le principe de la création d’un nouveau tarif via une modification du
règlement technique, qui serait contraire aux dispositions de l’ordonnance électricité
(articles 9 et 9 sexies) et au principe de stabilité tarifaire. BRUGEL rappelle que la
proposition de modification du règlement technique ne vise qu’à encadrer l’application d’un
tarif non-périodique (forfait par kVA) introduit selon les règles établies dans la
méthodologie tarifaire. Il ne s’agit donc pas de création d’un nouveau tarif via le règlement
technique.
• Concernant le niveau de solidarité dans le financement des coûts de
développement du réseau :
La FEBEG trouve fondamental de déterminer le niveau de solidarité nécessaire et opportun
```

### brugel-decision-136-2020-technical-regulations p-7c1e51234454162abfbabcca (cited by lk-074bf45a-0894-4d5d-a9cd-f960d964d986)

```text
autour des investissements du réseau pour éviter de faire reposer de facto l’ensemble des
coûts de développement du réseau sur les seuls utilisateurs des nouveaux usages. La FEBEG
pense que la proposition de SIBELGA repose sur le principe que l’utilisateur doit
individuellement supporter la charge des coûts de renforcement du réseau induit par ses
usages (véhicule ou chauffage électrique) sans aucune solidarité malgré leur participation,
via ces usages, aux objectifs sociétaux notamment climatiques. BRUGEL trouve ses craintes
compréhensibles mais souhaite nuancer car la solidarité entre utilisateurs est déjà
organisée via les tarifs (notamment de raccordement), le placement des compteurs
intelligents pour certaines niches et le développement des solutions propres à certains
usages (productions décentralisées, services de flexibilité…). En outre, la proposition de
SIBELGA vise à garantir une capacité standard sans contribution supplémentaire qui tient
compte de ces différents usages (production décentralisée, véhicule ou chauffage
électrique). Pour limiter des investissements disproportionnés par rapport aux besoins
légitimes de ces usagers, SIBELGA propose, un forfait par kVA supplémentaire à cette
capacité standard.
6 / 12 17/06/2020
• Concernant la volonté de SIBELGA d’encourager la recharge lente dans les
immeubles au détriment d’une recharge semi-rapide des véhicules
électriques :
La FEBEG trouve que la position de SIBELGA souffre de manque d’analyse préalable ou
```

### brugel-decision-136-2020-technical-regulations p-3aea486a3745005299599731 (cited by lk-074bf45a-0894-4d5d-a9cd-f960d964d986, lk-f03a22f4-cc94-46ef-8a6a-8be3a7ccc4ca)

```text
d’argumentaires clairs et structurés ou d’oublis de certains usages (pompes-à-chaleur). En
effet, selon la FEBEG, la proposition de SIBELGA n’intègre pas la contribution d’une gestion
optimale de ces nouveaux usages (véhicule et chauffage électrique) dans l’intégration des
productions intermittentes (consommer au moment où l’électricité est bon marché). Pour
la FEBEG, une recharge rapide prend tout son sens dans cette perspective. BRUGEL
partage l’avis de la FEBEG et du Conseil sur l’absence d’une analyse étayée concernant les
niveaux de puissance accordés particulièrement aux rechargements de véhicules
électriques. Toutefois, SIBELGA s’appuie sur les données publiées par BE concernant les
équipements de chauffage ou des besoins en chaleur des bâtiments. Le niveau de puissance
non-foisonné proposé par SIBELGA pour le rechargement des véhicules électriques (3kVA
par borne) semble correspondre vaguement aux puissances standards des principaux
véhicules électriques commercialisés actuellement. BRUGEL demande donc un réexamen
de ce niveau de puissance en tenant compte des puissances réellement nécessaires pour le
raccordement des véhicules électriques, des foisonnements naturels éventuels et des
moyens de gestion des puissances appelées collectivement par ces véhicules derrière un
même raccordement au réseau.
Par ailleurs, la FEBEG s’interroge sur l’application de ce nouveau tarif (forfait par kVA) aux
bornes installées sur la voirie publique. BRUGEL estime que la proposition de SIBELGA
est suffisamment claire sur son champ d’application et ne concerne que les raccordements
collectifs des immeubles.
```

### brugel-decision-136-2020-technical-regulations p-1753b47c1b072a27fc279960 (cited by lk-074bf45a-0894-4d5d-a9cd-f960d964d986, lk-f03a22f4-cc94-46ef-8a6a-8be3a7ccc4ca)

```text
• Pour ce qui concerne la réduction pour paiement anticipé ou conclusion d’un
plan de paiement :
En ce qui concerne la remarque d’IGE sur les réductions pour paiement avant échéance,
BRUGEL considère tout à fait nécessaire de modifier cet article afin de rendre obligation
le droit de réduction et ce afin d’assurer un traitement non discriminatoire à l’ensemble
des usagers qui se trouvent dans les conditions pour en bénéficier. Cette proposition de
modification sera intégrée dans la décision d’approbation. En ce qui concerne le point d’IGE
sur la nécessité d’intégrer les taux de réduction dans les articles du Règlement technique,
BRUGEL est d’accord sur le principe. Néanmoins, les régimes de consommation hors
contrat ou frauduleuse doivent faire l’objet d’une révision importante. Si des modifications
devraient être intégrées, BRUGEL préfère les faire après la finalisation de cette révision.
7 / 12 17/06/2020
4 Position de BRUGEL concernant l’intervention
forfaitaire par kVA dans le développement du réseau
basse tension
En complément des réactions de BRUGEL aux principales remarques formulées par les acteurs
lors de la consultation publique (voir paragraphe précèdent de cette décision), BRUGEL
développe ci-après les fondements de sa position sur la proposition de SIBELGA.
- Pour ce qui concerne les finalités visées par la proposition de SIBELGA :
Conformément aux orientations européennes et aux principes énoncés dans l’ordonnance
```

### brugel-decision-136-2020-technical-regulations p-b0dfc6fc6a4ae764514d32c4 (context by lk-074bf45a-0894-4d5d-a9cd-f960d964d986)

```text
o Au niveau de l’utilisation optimale des capacités disponibles et de la gestion des congestions :
Il y a lieu de procéder au changement de paradigme actuel « foisonnement statistique des appels
de charges » vers des mesures de lissage de charges par les utilisateurs pour obtenir un
résultat équivalent en termes d’optimisation des investissements. Pour permettre ces
mesures, il y a lieu d’inciter les utilisateurs à lisser leur charge pour bénéficier des meilleurs
tarifs de distribution, pour participer aux offres du marché ou pour la gestion des congestions.
Pour y arriver, il y a lieu de mettre en œuvre un système de type « traffic light » associé
éventuellement à des instants tarifaires pour mieux informer le marché et les utilisateurs sur
les opportunités de soutien au réseau.
8 / 12 17/06/2020
Tenant compte de ce qui précède, BRUGEL partage l’avis des différents acteurs sur le
caractère incomplet de la proposition et incite SIBELGA à proposer de nouvelles mesures
règlementaires et tarifaires pour un traitement optimal des enjeux visés notamment au regard
des objectifs de la transition énergétique. Dans cette perspective, BRUGEL souhaite
démarrer rapidement les discussions avec SIBELGA pour la définition des mesures qui
inciteraient les utilisateurs à moduler les prélèvements de certains usages notamment pour
une utilisation rationnelle de la capacité du réseau de distribution. Toutefois, compte tenu
des enjeux à court terme, BRUGEL formule ci-après les principaux points qui empêchent
l’approbation de la proposition de SIBELGA comme mesure transitoire dans l’attente de
l’implémentation des règles complémentaires qui tiennent compte des préoccupations des
```

### brugel-decision-136-2020-technical-regulations p-f468065a0c2b81b4b802a8ea (cited by lk-074bf45a-0894-4d5d-a9cd-f960d964d986)

```text
acteurs exprimées lors de la consultation.
- Pour ce qui concerne le cadre d’application du forfait par kVA :
L’examen du texte introductif de la proposition de SIBELGA et des articles modifiant le
règlement technique, BRUGEL attire l’attention de SIBELGA sur les manquements suivants :
o La proposition semble peu efficace compte tenu des moyens proposés pour répondre aux enjeux
cités :
BRUGEL pense que l’instauration d’un simple forfait kVA ne permet pas, comme mesure
unique, de répondre efficacement aux finalités souhaitées. Toutefois, cette proposition peut
être envisagée comme mesure transitoire et proportionnée aux besoins réels des utilisateurs
(nouveaux usages et capacités supplémentaires) identifiés à court terme. Cette proposition
doit donc être complétée à moyen terme pour tenir compte de l’évolution des usages et des
besoins en capacité des utilisateurs. SIBELGA doit donc accompagner sa proposition d’une
vision intégrée et déclinée en roadmap sur l’implémentation des différentes mesures
(réglementaires et tarifaires) à moyen terme.
o La proposition est imprécise et incomplète sur les points suivants
- Les articles proposés ne visent que les raccordements collectifs :
Contrairement aux affirmations exprimées dans le texte introductif de la proposition de
SIBELGA, les raccordements individuels semblent être oubliés dans les articles modifiant le
règlement technique. Cet oubli risque de créer une discrimination entre les utilisateurs
raccordés derrière un branchement collectif et ceux raccordés individuellement au réseau
```

### brugel-decision-136-2020-technical-regulations p-eb0cae88d41e040a251ef79b (cited by lk-074bf45a-0894-4d5d-a9cd-f960d964d986)

```text
électrique. Ces derniers continueront à bénéficier des anciennes dispositions du règlement
technique et des tarifs non périodiques pour les demandes de renforcement du
raccordement, alors que les utilisateurs des immeubles à appartements devront partager la
capacité de raccordement du branchement collectif avec les bornes de recharges pour
véhicules électriques avec tous les risques d’interruption de leur alimentation que cela peut
engendrer.
9 / 12 17/06/2020
- Les modalités de calcul de la capacité standard sont imprécises et ne sont pas annexées au
règlement technique :
Les modalités de calculs de la capacité standard sont indiquées dans le texte introductif de la
proposition de SIBELGA des articles modifiant le règlement technique. SIBELGA prévoit de
soumettre ces modalités à l’approbation de BRUGEL sans spécifier la forme envisagée
(prescription spécifique ou annexe au règlement technique). BRUGEL pense que ces
modalités d’estimation de la capacité standard modifient substantiellement les paradigmes
actuels (garantie minimale de 9.2kVA par utilisateur et foisonnement statistique dans la mise
en œuvre de cette capacité) et dès lors devraient faire partie du règlement technique (ou
dans une prescription spécifique citée dans le règlement technique). BRUGEL pense qu’il
serait préférable d’établir une prescription spécifique pour faciliter ses modifications futures
pour tenir compte de l’évolution des usages ou des besoins en capacités des utilisateurs.
Ces modalités souffrent en outre d’imprécisions notamment concernant la formule utilisée
```

### brugel-decision-136-2020-technical-regulations p-eb6656c8c357debb11bf6978 (cited by lk-074bf45a-0894-4d5d-a9cd-f960d964d986, lk-a9c102d4-2691-4c45-bec0-557c95374fab, lk-f03a22f4-cc94-46ef-8a6a-8be3a7ccc4ca)

```text
– l’intervention dans le développement du réseau basse tension pour les logements
disposant des points de recharges de véhicules électriques ou de chauffages
électriques ;
– l’adaptation des équipements de comptages pour les points d’accès basse tension pour
lesquels la capacité de raccordement est de 56 kVA minimum ;
– La possibilité de réduction pour paiement avant échéance.
À la suite d’échanges avec le GRD, il est apparu raisonnable pour BRUGEL de demander à
SIBELGA de motiver davantage les modifications proposées, notamment en ce qui concerne le
développement du réseau basse tension pour logements disposant des points de recharges de
véhicules électriques ou de chauffages électrique. SIBELGA a complété son dossier initial par
courrier du 7 janvier 2020.
Conformément aux articles précités, l’avis du Conseil des Usagers a été demandé par courrier
du 3 février 2020. Ce dernier a rendu son avis le 13 mars 2020.
BRUGEL a également organisé une consultation publique sur cette proposition s’étalant du 3
février jusqu’au 3 mars 2020. Ce délai a été prolongé jusqu’au 13 avril à la demande de certains
acteurs.
Le résultat de la consultation, ainsi que l’analyse de BRUGEL se trouvent dans les chapitres qui
suivent. Il est intéressant de souligner que l’essentiel des réactions concernait le point relatif à
l’intervention forfaitaire par kVA dans le développement du réseau basse tension.
4 / 12 17/06/2020
```

### brugel-decision-136-2020-technical-regulations p-d3523e896ed0f46f3ac6a4aa (cited by lk-074bf45a-0894-4d5d-a9cd-f960d964d986, lk-a9c102d4-2691-4c45-bec0-557c95374fab)

```text
dans le texte introductif (voir page 5 de la proposition de SIBELGA) qui est contraire aux
informations données à la page 3 de cette proposition sur l’application du facteur de
foisonnement (0.75) pour les professionnels. En outre, la proposition de SIBELGA ne précise
pas le cadre, la nature ou l’étendue de la responsabilité des personnes désignées sur les
puissances appelées sur le raccordement collectif notamment concernant les interruptions
éventuelles des utilisateurs des appartements.
o La proposition ne semble pas suffisamment motivée :
Les critères de choix des puissances pour certains usages sont basés uniquement sur des
données publiées par BE ou sur des considérations légitimes mais imprécises (favoriser le
rechargement lent des véhicules électriques dans les bâtiments). En effet, des analyses
effectuées par BRUGEL montrent que l’évaluation de la capacité de raccordement des
véhicules électriques peut s’appuyer sur les capacités standards des batteries des véhicules
électriques commercialisés actuellement (dont la plupart peuvent être raccordées à plus de
3.7 kW) ou sur des expériences qui semblent bien abouties (cas en France qui propose des
puissance minimales plus élevées et des facteurs de foisonnement en fonction du nombre de
places de parking) ou en tenant compte des solutions de gestion de la puissance appelée
collectivement par les bornes de recharge.
o La proposition ne présente pas de garantie de la continuité d’alimentation des logements en cas
de non-respect des limites fixés pour les véhicules électriques :
En l’absence de mesure de contrôle de la puissance appelée par les bornes de recharges pour
```

### brugel-decision-136-2020-technical-regulations p-168d9d52a7bd8b79b595081c (cited by lk-074bf45a-0894-4d5d-a9cd-f960d964d986, lk-a9c102d4-2691-4c45-bec0-557c95374fab)

```text
véhicules électriques dans les parkings d’immeubles à appartement, la proposition de
SIBELGA ne présente pas de garanties suffisantes sur le partage de la capacité disponible sur
le raccordement collectif entre les appartements et les bornes de recharge. Le risque de
voir le dépassement de la capacité allouée aux véhicules électriques est élevé à certains
moments de la journée qui pourrait induire des interruptions dans l’alimentation de ces
appartements.
10 / 12 17/06/2020
o La proposition ne semble pas cohérente par l’exclusion de la contribution forfaitaire pour les
demandes de capacité motivées par le raccordement de productions décentralisées :
La proposition de SIBELGA exclut la contribution forfaitaire pour les demandes de
renforcement motivées exclusivement par le raccordement des productions décentralisées.
SIBELGA ne présente pas de motivations suffisantes pour adopter cette discrimination entre
les usagers préleveurs et ceux qui injectent sur le réseau.
11 / 12 17/06/2020
5 Conclusion
Au regard de l’analyse qui précède :
- BRUGEL approuve les articles 4, 5, 6, 7, 9 et 13 de la proposition de SIBELGA.
- En ce qui concerne les articles 3 et 12, BRUGEL approuve sous réserve de modification
des termes « peuvent faire » par le terme « font ».
- En ce qui concerne la proposition de SIBELGA, relative à l’intervention forfaitaire par kVA
```

### brugel-decision-136-2020-technical-regulations p-281906e59340b909b993d3d4 (cited by lk-074bf45a-0894-4d5d-a9cd-f960d964d986, lk-a9c102d4-2691-4c45-bec0-557c95374fab)

```text
dans le développement du réseau basse tension et les articles y relatifs, BRUGEL prend les
décisions suivantes :
o la proposition est approuvée sous réserve de tenir compte des points soulevés
dans le point 4 de la présente décision. SIBELGA est invité à réexaminer
l’adaptation des articles concernés par cette proposition, en concertation avec
BRUGEL. La proposition amendée sera soumise à l’approbation de BRUGEL qui
décidera de son entrée en vigueur.
o Les dispositions relatives à l’intervention forfaitaire par KVA ne pourront être
applicables que pour une période transitoire, qui s’étalera entre le moment de leur
approbation jusqu’au 31 décembre 2021. BRUGEL invite SIBELGA à réintroduire
avant cette date une nouvelle proposition qui tient compte des préoccupations
des acteurs du marché et élaborée selon une vision intégrée pour la prise en
compte des mesures de la transition énergétique.
La présente décision entre en vigueur le jour de sa publication sur le site internet de BRUGEL.
Le régulateur procédera également à une publication par extrait de la présente décision au
Moniteur belge.
BRUGEL invite SIBELGA à lui communiquer, dans les 40 jours suivant la publication de la
présente décision, la version coordonnée des règlements techniques électricité et gaz, aussi
bien en néerlandais qu’en français, en intégrant les articles approuvés. Pour faciliter la
compréhension et la lisibilité du cadre réglementaire par les usagers, cette version coordonnée
```

### brugel-decision-136-2020-technical-regulations p-49a7985e54b6fb307ea9be96 (context by lk-074bf45a-0894-4d5d-a9cd-f960d964d986, lk-a9c102d4-2691-4c45-bec0-557c95374fab)

```text
fera également l’objet de publication par BRUGEL.
* *
*
12 / 12 17/06/2020
```

### sibelga-gas-technical-regulation-proposal-2024 p-438741b538906f0f069d3c60 (cited by lk-27b82057-31cd-4272-bc83-32e882a25d9b)

```text
§2. Le propriétaire du lieu de consommation est présumé être l’utilisateur du réseau de distribution
visé au paragraphe 1er. Le propriétaire du site de consommation peut toutefois communiquer au
gestionnaire du réseau de distribution une identification suffisamment certaine de l’utilisateur du
réseau de distribution, sur la base d‘éléments probants qui permettent de considérer que cet utilisateur
du réseau de distribution a consommé de gaz sans base contractuelle, légale ou règlementaire (soit un
bail dûment enregistré, des données d’identification suffisantes pour une recherche par huissier telles
que le nom, prénom et date de naissance, etc.).
```

### sibelga-gas-technical-regulation-proposal-2024 p-5652ca3cf6e59154c5fc4da5 (cited by lk-27b82057-31cd-4272-bc83-32e882a25d9b)

```text
§3. Lorsque le gestionnaire du réseau de distribution constate que du gaz a été consommé sans base
contractuelle, en dehors d’une obligation légale ou réglementaire, sur un point pour lequel un constat
de compteur fermé et/ou déconnecté date de moins de 13 mois, le gestionnaire du réseau de
distribution envoie à l’ utilisateur du réseau de distribution de l’adresse du point d’accès et au
propriétaire du site de consommation un courrier ou un courriel les informant de l’absence de contrat
et les invitant à régulariser la situation.
5 / 13
Un constat de compteur fermé et/ou déconnecté au sens du présent article résulte soit d’un compteur
fermé et/ou déconnecté par un technicien du gestionnaire du réseau de distribution, soit de relevés
d’index inchangés par rapport au relevé de fermeture.
Le courrier visé à l’alinéa 1er reprend l’index du dernier relevé probant ou de fin du précédent contrat.
Dans ce courrier, le gestionnaire du réseau de distribution invite les destinataires à régulariser la
situation via la prise d’un contrat avec un détenteur d’accès. Lorsque la personne qui se régularise est
le bénéficiaire de la consommation hors contrat, il lui est proposé de se régulariser via la prise d’un
contrat dans le passé sur la base des index du dernier relevé probant ou de la fin du précédent contrat.
Lorsque la personne qui doit se régulariser n’est pas la personne bénéficiaire de toute la consommation
hors contrat, elle contacte le gestionnaire du réseau de distribution et prend un contrat avec un
détenteur d’accès à la date et à l’index de son entrée dans les lieux.
```

### sibelga-gas-technical-regulation-proposal-2024 p-6abab2198ea9df84f9dd32b2 (cited by lk-27b82057-31cd-4272-bc83-32e882a25d9b)

```text
§4. Si l’utilisateur du réseau de distribution se régularise dans les six semaines du courrier visé au
paragraphe 3 via son détenteur d’accès en indiquant l’index communiqué par le gestionnaire de réseau
de distribution, le gestionnaire du réseau de distribution clôture le dossier, sans frais.
Si un détenteur d’accès refuse une prise de contrat rétroactive mais que l’utilisateur du réseau de
distribution s’est régularisé en prenant un contrat avec une date d’effet immédiate et maintient sa
volonté de se régulariser pour le passé en prenant contact avec le gestionnaire du réseau de
distribution, le gestionnaire du réseau de distribution facture à l’utilisateur du réseau de distribution la
consommation sur la base des index, sans frais, au tarif défini conformément au paragraphe 9, 3°. Ce
tarif n’est pas applicable lorsque l’utilisateur du réseau de distribution concerné a déjà été identifié par
le gestionnaire du réseau de distribution pour une consommation sans contrat. Dans ce dernier cas, il
sera facturé sur base du tarif défini au paragraphe 9, 2°.
Si l’utilisateur du réseau de distribution, en prenant un contrat de fourniture, lors de son entrée sur un
point, met en lumière une consommation hors contrat qui ne lui est pas imputable, cette
consommation sera facturée au bénéficiaire que le gestionnaire de réseau de distribution pourra
identifier conformément au paragraphe 2, sur base des tarifs définis au paragraphe 9.
```

### sibelga-gas-technical-regulation-proposal-2024 p-22c8b67c01252c5deba4d0d5 (cited by lk-27b82057-31cd-4272-bc83-32e882a25d9b)

```text
Art. 9quinquies. §1er. Le présent article s’applique pour le gaz consommée sans base contractuelle sans
qu’il n’y ait eu atteinte à l’équipement de comptage, en dehors d’une obligation légale ou
réglementaire.
Le gestionnaire du réseau de distribution facture et récupère auprès de l’utilisateur du réseau de
distribution :
1° les coûts du gaz consommé sans base contractuelle, en dehors d’une obligation légale ou
réglementaire au tarif visé au paragraphe 9,
2° les frais techniques liés à l’accomplissement de cette tâche, et
3° les frais administratifs liés à l’accomplissement de cette tâche.
```

### sibelga-gas-technical-regulation-proposal-2024 p-558b9f08aa1cd68f2748748e (cited by lk-27b82057-31cd-4272-bc83-32e882a25d9b)

```text
§5. Une visite est planifiée lorsque le constat de compteur fermé et/ou déconnecté sur le point d'accès
concerné date de plus de 13 mois ou dans les cas où l'utilisateur du réseau de distribution ne se
régularise pas endéans les six semaines de l'envoi du courrier visé au §3. Dans ce dernier cas, un courrier
est adressé au propriétaire pour l’aviser de la situation, de ses conséquences et de la visite planifiée.
Dans le cadre de cette visite, le gestionnaire du réseau de distribution dépose un courrier de demande
de régularisation dans l’entrée donnant accès aux lieux de consommation. Si le gestionnaire du réseau
de distribution a accès à l’équipement de comptage, il ferme le robinet en amont du compteur et
dépose à proximité de l’équipement de comptage le courrier de demande de régularisation. Tant que
le robinet en amont du compteur est fermé, le gestionnaire du réseau de distribution veille à ne pas
quitter immédiatement les lieux afin de donner des informations utiles à quiconque qui se
manifesterait. Tant que la situation contractuelle n’est pas régularisée, le gestionnaire du réseau de
distribution planifie autant de visites que nécessaire. Le gestionnaire du réseau de distribution prend
les actions nécessaires pour mettre fin à la consommation hors contrat.
```

### sibelga-gas-technical-regulation-proposal-2024 p-8a5ff0bd49a7228d0d75608e (context by lk-27b82057-31cd-4272-bc83-32e882a25d9b)

```text
§6. En toute hypothèse et lors de chaque passage, le gestionnaire du réseau de distribution informe
l’utilisateur du réseau de distribution qu’à défaut de se régulariser, l’accès au réseau sera suspendu et
la consommation sera facturée à un tarif supérieur au tarif d’un détenteur d’accès, sans préjudice des
coûts (frais administratifs ou techniques) pouvant être facturés en fonction des interventions du
gestionnaire du réseau de distribution.
```

### sibelga-gas-technical-regulation-proposal-2024 p-3ae2b7a194f3de50193364e9 (context by lk-27b82057-31cd-4272-bc83-32e882a25d9b)

```text
§7. Les coûts sont définis comme suit :
1° Les coûts du gaz consommé sans base contractuelle comme définis au §1er.
2° Les frais techniques visés comprennent, sur la base des tarifs applicables, un montant fixe avec
une ou plusieurs visites sur le terrain.
6 / 13
3° Les frais administratifs comprennent, sur la base des tarifs applicables, un montant fixe sans
visite terrain.
Ces coûts s’appliquent lorsque le constat de compteur fermé sur le point d’accès date de plus de treize
mois ou dans le cas où l’utilisateur du réseau de distribution ne se régularise pas endéans les six
semaines de l’envoi du courrier visé au paragraphe 3.
```

### sibelga-gas-technical-regulation-proposal-2024 p-56c7f9679f58f883dd96870a (cited by lk-27b82057-31cd-4272-bc83-32e882a25d9b)

```text
§8. La quantité de gaz consommée sans base contractuelle, en dehors d’une obligation légale ou
réglementaire est déterminée par le compteur.
Si plusieurs bénéficiaires de consommation en dehors d’un contrat, d’une obligation légale ou
règlementaire se sont succédés, la répartition de la quantité de gaz se fait par principe, au prorata , sauf
exceptions justifiées par le gestionnaire du réseau de distribution. Le prorata sera basé sur les
différentes attributions de période de consommation et sur une consommation moyenne par
degré/jour au sens de l’article 9ter, §1er, lorsque la majorité de la consommation est sensiblement
impactée par les facteurs climatiques. Dans les autres cas de prorata, ce sera basé sur les différentes
attributions de période de consommation et ce sur une consommation moyenne par jour.
Les frais techniques et/ou administratifs sont facturés au premier bénéficiaire.
```

### sibelga-gas-technical-regulation-proposal-2024 p-3e6532f11b360ff4e0f70308 (context by lk-27b82057-31cd-4272-bc83-32e882a25d9b)

```text
§9. Le gestionnaire de réseau applique :
1° Le tarif par défaut ;
2° Le tarif majoré, si :
- l’accès au point d’accès est refusé et que le gestionnaire du réseau de distribution peut prouver
qu’il n’y a eu aucune volonté de donner accès au point d’accès, ou
- un utilisateur du réseau de distribution a déjà été facturé par le gestionnaire du réseau de
distribution pour du gaz consommé sans base contractuelle, en dehors d'une obligation légale ou
réglementaire, ou avec une base contractuelle mais sans mesure correcte de la consommation
3° le tarif minoré.
```

### sibelga-gas-technical-regulation-proposal-2024 p-cd9c6484aa7c62b10cb3e427 (context by lk-27b82057-31cd-4272-bc83-32e882a25d9b)

```text
article 9quinquies rédigé comme suit :
```

### arei-amendment-royal-decree-2026-07-20 p-e13d9cb3a07979bae0b41847 (context by lk-49b2896c-7f49-4c48-bef4-d61bb7fe8ea1, lk-90619c70-a9c9-454c-afb2-0fc26dcd3739)

```text
Art. 24. In bijlage 3, boek 3, deel 7, hoofdstuk 7.1., afdeling 7.1.6., onderafdeling 7.1.6.3., punt d.6., van hetzelfde besluit, worden de volgende wijzigingen aangebracht:
1� in de eerste alinea worden de woorden "tabel 7.9." vervangen door de woorden "tabel 7.8.";
2� de tabel 7.9. wordt vernummerd en wordt de tabel 7.8.;
3� de tweede alinea wordt opgeheven.
```

### arei-amendment-royal-decree-2026-07-20 p-871f20b189d407abda5374df (cited by lk-49b2896c-7f49-4c48-bef4-d61bb7fe8ea1)

```text
Art. 25. In bijlage 3, boek 3, deel 7, hoofdstuk 7.1., afdeling 7.1.6., onderafdeling 7.1.6.3., punt d.7., van hetzelfde besluit, worden de volgende wijzigingen aangebracht:
1� de titel van het punt d.7.1. wordt opgeheven;
2� in het vroegere punt d.7.1., worden de woorden "Met uitzondering van hoogspanningslijnen van 2e categorie met vakwerkpylonen (zie punt 2. hierna) zijn de volgende voorschriften van toepassing." vervangen door de woorden "De volgende voorschriften zijn van toepassing:";
3� in de Nederlandse tekst van het vroegere punt d.7.1., eerste streepje, worden de woorden "moeten de " netto " doorsneden beschouwd worden" vervangen door de woorden "worden de " netto " doorsneden beschouwd";
4� in de Nederlandse tekst van het vroegere punt d.7.1., tweede streepje, eerste alinea, worden de woorden "moeten zodanig berekend worden" vervangen door de woorden "worden zodanig berekend";
5� in het vroegere punt d.7.1., tweede streepje, tweede alinea, worden de woorden "tabel 7.10." vervangen door de woorden "tabel 7.9.";
6� in het vroegere punt d.7.1., tweede streepje, wordt de tabel 7.10 vernummerd en wordt tabel 7.9.;
7� in de Nederlandse tekst van het vroegere punt d.7.1., tweede streepje, derde alinea, worden de woorden "De herleide doorsnede moet voor de meest ongunstige slankheid berekend worden." vervangen door de woorden "De herleide doorsnede wordt voor de meest ongunstige slankheid berekend.";
8� in de Nederlandse tekst van het vroegere punt d.7.1., derde streepje, eerste alinea, worden de woorden "moet de herleidingsfactor van het gehele stuk bepaald worden" vervangen door de woorden "wordt de herleidingsfactor van het gehele stuk bepaald";
9� in het vroegere punt d.7.1., derde streepje, eerste alinea, worden de woorden "tabel 7.10." vervangen door de woorden "tabel 7.9.";
10� in de Nederlandse tekst van het vroegere punt d.7.1., derde streepje, tweede alinea, worden de woorden "moet bepaald worden" vervangen door de woorden "wordt bepaald";
11� in de Nederlandse tekst van het vroegere punt d.7.1., derde streepje, derde alinea, worden de woorden "moet enkel de vermindering van het geheel in aanmerking genomen worden" vervangen door de woorden "wordt enkel de vermindering van het geheel in aanmerking genomen";
12� in de Nederlandse tekst van het vroegere punt d.7.1. vierde streepje, eerste alinea, worden de woorden "moet de in aanmerking te nemen traagheidsstraal voor de berekening van de herleide doorsnede gelijk zijn aan de minimale traagheidsstraal." vervangen door de woorden "is de in aanmerking te nemen traagheidsstraal voor de berekening van de herleide doorsnede gelijk aan de minimale traagheidsstraal.";
13� in de Nederlandse tekst van het vroegere punt d.7.1., vierde streepje, derde alinea, worden de woorden "in welk geval 8/10 van deze lengte moet genomen worden." vervangen door de woorden "in welk geval 8/10 van deze lengte wordt genomen.";
14� in de Nederlandse tekst van het vroegere punt d.7.1., vijfde streepje, wordt de eerste alinea vervangen als volgt:
"Wanneer een stuk tegelijkertijd gedrukt en gebogen is, worden de spanningen met gelijk teken voortkomende uit beide krachten samengesteld. De drukspanning wordt daarbij berekend op de herleide doorsnede overeenstemmend met het meest waarschijnlijke knikvlak en de buigspanning wordt verhoogd om rekening te houden met de weerstand tegen zijdelingse knik van de op druk belaste hoekstijl.";
15� in de Nederlandse tekst van het vroegere punt d.7.1., vijfde streepje, tweede alinea, worden de woorden "moet gelijk genomen worden aan:" vervangen door de woorden "wordt gelijk genomen aan:";
16� in de Nederlandse tekst van het vroegere punt d.7.1., zesde streepje, wordt de derde alinea vervangen als volgt:
"Voor de met enkelvoudige afschuiving belaste bouten worden de hierboven voorgeschreven grenswaarden voor de gemiddelde druk op het diametrale contactoppervlak met 1/5 verminderd.";
17� in de Nederlandse tekst van het vroegere punt d.7.1., zevende streepje, worden de woorden "Gelaste verbindingen moeten, voor de hoogste kracht waaraan zij worden onderworpen, een veiligheidsco�ffici�nt hebben" vervangen door de woorden "Gelaste verbindingen hebben, voor de hoogste kracht waaraan zij worden onderworpen, een veiligheidsco�ffici�nt";
```

### arei-amendment-royal-decree-2026-07-20 p-9e962b10a4ccd34d25c23d69 (context by lk-49b2896c-7f49-4c48-bef4-d61bb7fe8ea1, lk-ec1d2af8-7452-42e5-bf1f-c91f7b26435f)

```text
18� het punt d.7.2. wordt opgeheven.
```

### arei-amendment-royal-decree-2026-07-20 p-c6150b9715ee7f61d4ea7bac (context by lk-49b2896c-7f49-4c48-bef4-d61bb7fe8ea1, lk-6733a4fd-805b-458e-82de-a9de4349f4d0, lk-bdd58f43-6933-4f82-b34f-4157b575d534)

```text
Art. 16. In bijlage 3, boek 3, deel 7, hoofdstuk 7.1., afdeling 7.1.6., onderafdeling 7.1.6.3., van hetzelfde besluit, wordt het punt c.3. aangevuld met een derde streepje, luidende:
"- bij gebruik van tijdelijke hoogspanningsluchtlijnen.".
```

### arei-amendment-royal-decree-2026-07-20 p-023941382c71827971e97f83 (cited by lk-49b2896c-7f49-4c48-bef4-d61bb7fe8ea1, lk-6733a4fd-805b-458e-82de-a9de4349f4d0, lk-bdd58f43-6933-4f82-b34f-4157b575d534)

```text
Art. 17. In bijlage 3, boek 3, deel 7, hoofdstuk 7.1., afdeling 7.1.6., onderafdeling 7.1.6.3., van hetzelfde besluit, worden v��r het punt d.1. drie alinea's ingevoegd, luidende:
"De voorschriften hieronder vermeldt in de punten d.1. tot en met d.10. zijn van toepassing op steunen van luchtlijnen op laagspanning en van hoogspanningsluchtlijnen van de 1e categorie.
De nieuwe steunen en aanpassingen van bestaande steunen van hoogspanningsluchtlijnen van de 2e categorie worden uitgevoerd volgens de regels van goed vakmanschap wat betreft hun mechanische stabiliteit.
In afwijking van het voorgaande alinea is het toegestaan om voor de bestaande steunen van hoogspanningsluchtlijnen van de 2e categorie te voldoen aan de regels van goed vakmanschap van toepassing op het ogenblik van hun installatie wat betreft hun mechanische stabiliteit.".
```

### arei-amendment-royal-decree-2026-07-20 p-43a419b99cb925f7dee013ed (cited by lk-49b2896c-7f49-4c48-bef4-d61bb7fe8ea1, lk-6733a4fd-805b-458e-82de-a9de4349f4d0, lk-bdd58f43-6933-4f82-b34f-4157b575d534)

```text
Art. 18. In bijlage 3, boek 3, deel 7, hoofdstuk 7.1., afdeling 7.1.6., onderafdeling 7.1.6.3., punt d.1., eerste alinea, van hetzelfde besluit, worden in de Nederlandse tekst de woorden "moeten berekend worden" vervangen door de woorden "worden berekend".
```

### arei-amendment-royal-decree-2026-07-20 p-7424b8cb0225f1f5d562c4dd (cited by lk-6733a4fd-805b-458e-82de-a9de4349f4d0, lk-c820c7bc-dce2-48f5-8ee3-1d3ac255ed67, lk-ec1d2af8-7452-42e5-bf1f-c91f7b26435f)

```text
Art. 27. In bijlage 3, boek 3, deel 7, hoofdstuk 7.1., afdeling 7.1.6., onderafdeling 7.1.6.3., punt d.9., van hetzelfde besluit, worden in de Nederlandse tekst de woorden "Houten palen moeten voldoen aan" vervangen door de woorden "Houten palen voldoen aan" en worden de woorden "moeten houten palen berekend worden" vervangen door de woorden "worden houten palen berekend".
```

### arei-amendment-royal-decree-2026-07-20 p-b6db403200fb7de955e2c989 (cited by lk-6733a4fd-805b-458e-82de-a9de4349f4d0, lk-c820c7bc-dce2-48f5-8ee3-1d3ac255ed67)

```text
Art. 28. In bijlage 3, boek 3, deel 7, hoofdstuk 7.1., afdeling 7.1.6., onderafdeling 7.1.6.3., punt d.10., van hetzelfde besluit, worden de volgende wijzigingen aangebracht:
1� in de Nederlandse tekst, eerste alinea, worden de woorden "moet berekend worden" vervangen door de woorden "wordt berekend";
2� de vierde alinea wordt vervangen als volgt:
"In de veronderstelling van het grootste kipmoment is hij ten minste gelijk aan 1,25 wanneer de windbelasting berekend is voor zijn normale maximumkracht of zijn herleide kracht.".
```

### arei-amendment-royal-decree-2026-07-20 p-7da455f2ad6172d83b58a7a5 (context by lk-6733a4fd-805b-458e-82de-a9de4349f4d0)

```text
Art. 29. In bijlage 3, boek 3, deel 7, hoofdstuk 7.1., afdeling 7.1.6., onderafdeling 7.1.6.3., van hetzelfde besluit, wordt het punt d.11. opgeheven.
```

### arei-amendment-royal-decree-2026-07-20 p-46b69ed35f3fd23eb415bbcd (context by lk-8c821449-f71c-44d4-b0aa-727d30648191)

```text
Artikel 1. In bijlage 3, boek 3, deel 7, hoofdstuk 7.1., afdeling 7.1.2., van het koninklijk besluit van 8 september 2019 tot vaststelling van Boek 1 betreffende de elektrische installaties op laagspanning en op zeer lage spanning, Boek 2 betreffende de elektrische installaties op hoogspanning en Boek 3 betreffende de installaties voor transmissie en distributie van elektrische energie, wordt de onderafdeling 7.1.2.2. aangevuld met een alinea, luidende:
"Ontdubbelingsbretel: tegen de geleider geplaatste ontdubbelingsgeleider die aan weerszijde van het bevestigingspunt wordt vastgemaakt.".
```

### arei-amendment-royal-decree-2026-07-20 p-8c15d628bfbb8220527bb507 (cited by lk-8c821449-f71c-44d4-b0aa-727d30648191)

```text
Art. 2. In bijlage 3, boek 3, deel 7, hoofdstuk 7.1., afdeling 7.1.3., onderafdeling 7.1.3.1., van hetzelfde besluit, worden de volgende wijzigingen aangebracht:
1� in de Nederlandse tekst, eerste alinea, worden de woorden "moet elektrisch en mechanisch verzekerd worden" vervangen door de woorden "wordt elektrisch en mechanisch verzekerd";
2� in de Nederlandse tekst, tweede alinea, worden de woorden "moet verwezenlijkt worden" vervangen door de woorden "wordt verwezenlijkt";
3� in de Nederlandse tekst, derde alinea, worden de woorden "moet verwezenlijkt worden" vervangen door de woorden "wordt verwezenlijkt".
```

### arei-amendment-royal-decree-2026-07-20 p-a1f695b402d74d2c96e1d23d (cited by lk-8c821449-f71c-44d4-b0aa-727d30648191)

```text
Art. 3. In bijlage 3, boek 3, deel 7, hoofdstuk 7.1., afdeling 7.1.3., onderafdeling 7.1.3.3., punt b., derde alinea, van hetzelfde besluit, worden in de Nederlandse tekst de woorden "moeten deze kabels tegen mechanische inwerkingen beschermd worden" vervangen door de woorden "worden deze kabels tegen mechanische inwerking beschermd".
```

### arei-amendment-royal-decree-2026-07-20 p-8e019539eb8b91450c2e7f71 (context by lk-8c821449-f71c-44d4-b0aa-727d30648191)

```text
Art. 4. In bijlage 3, boek 3, deel 7, hoofdstuk 7.1., afdeling 7.1.3., onderafdeling 7.1.3.4., van hetzelfde besluit, wordt de tweede alinea aangevuld met een punt 3, luidende:
"3. voor de steunen van tijdelijke hoogspanningsluchtlijnen op voorwaarde van het nemen van technische maatregelen (met materi�le elementen) en/of organisatorische maatregelen die ten minste een gelijkwaardig veiligheidsniveau bieden (bijvoorbeeld door het verhinderen van de toegang door middel van een afsluiting, camerabewaking, toegangsdetectie).".
```

### arei-amendment-royal-decree-2026-07-20 p-834d3f92542077d599b40ae9 (cited by lk-8c821449-f71c-44d4-b0aa-727d30648191)

```text
Art. 5. In bijlage 3, boek 3, deel 7, hoofdstuk 7.1., afdeling 7.1.3., onderafdeling 7.1.3.6., punt c.2., tweede streepje, van hetzelfde besluit, worden in de Nederlandse tekst de woorden "moet op 4 m gebracht worden" vervangen door de woorden "wordt op 4 m gebracht".
```

### arei-amendment-royal-decree-2026-07-20 p-9c9f2b7ae1f4afcfd96acb31 (cited by lk-8c821449-f71c-44d4-b0aa-727d30648191)

```text
Art. 6. In bijlage 3, boek 3, deel 7, hoofdstuk 7.1., afdeling 7.1.4., onderafdeling 7.1.4.2., eerste alinea, van hetzelfde besluit, worden in de Nederlandse tekst de woorden "moeten ge�soleerd worden" vervangen door de woorden "worden ge�soleerd".
```

### arei-amendment-royal-decree-2026-07-20 p-28d3f08b96956e202ffe98f2 (cited by lk-8c821449-f71c-44d4-b0aa-727d30648191)

```text
Art. 7. In bijlage 3, boek 3, deel 7, hoofdstuk 7.1., afdeling 7.1.5., onderafdeling 7.1.5.1., eerste alinea, van hetzelfde besluit, worden in de Nederlandse tekst de woorden "moet verwezenlijkt worden" vervangen door de woorden "wordt verwezenlijkt".
```

### arei-amendment-royal-decree-2026-07-20 p-19b7ee91aab76e3576f0d868 (cited by lk-8c821449-f71c-44d4-b0aa-727d30648191)

```text
Art. 8. In bijlage 3, boek 3, deel 7, hoofdstuk 7.1., afdeling 7.1.5., onderafdeling 7.1.5.2., van hetzelfde besluit, worden in de Nederlandse tekst de woorden "moeten uitgevoerd worden" vervangen door de woorden "worden uitgevoerd".
```

### arei-amendment-royal-decree-2026-07-20 p-0d5d5786b08e3c2e47d537b9 (context by lk-8c821449-f71c-44d4-b0aa-727d30648191, lk-bdd58f43-6933-4f82-b34f-4157b575d534)

```text
Art. 9. In bijlage 3, boek 3, deel 7, hoofdstuk 7.1., afdeling 7.1.6., onderafdeling 7.1.6.1., vijfde alinea, van hetzelfde besluit, wordt het woord "bretel" vervangen door het woord "ontdubbelingsbretel".
```

### sibelga-gas-technical-regulation-proposal-2024 p-691176d9f246f90dd4d0755d (context by lk-8fdb868c-c648-4a0d-87b4-46f71f66e17b)

```text
§3. Le constat et la facturation seront effectués conformément aux articles 9 et suivants.
```

### sibelga-gas-technical-regulation-proposal-2024 p-01c84f9b1322ad4c1dbe5f29 (cited by lk-8fdb868c-c648-4a0d-87b4-46f71f66e17b)

```text
Article 8. Il est inséré, après l’article 22 du même règlement technique, un article 22bis, rédigé comme suit :
« Sauf circonstance exceptionnelle dûment justifiée par le gestionnaire du réseau de distribution, tout
report d’une prestation planifiée du fait du gestionnaire du réseau de distribution fait l’objet d’une
replanification dans le premier jour ouvrable qui suit.
Sauf circonstance exceptionnelle dûment justifiée par le gestionnaire du réseau de distribution,
l’utilisateur du réseau de distribution peut demander, sur la base des dispositions pertinentes du Code
civil, une indemnisation pour le report visé à l’alinéa 1er, si le gestionnaire du réseau de distribution n’a
pas averti l’utilisateur du réseau de distribution dans le jour ouvrable qui précède la prestation et que
ce report n’est attribuable qu’au gestionnaire du réseau de distribution.
Lors de la replanification visée à l’alinéa 1er, le gestionnaire du réseau de distribution donne priorité à
l’utilisateur du réseau de distribution concerné et l’informe, le cas échéant, de sa possibilité visée à
l’alinéa 2. »
```

### sibelga-gas-technical-regulation-proposal-2024 p-8f8c43acf5bf807d6605d5c1 (context by lk-8fdb868c-c648-4a0d-87b4-46f71f66e17b)

```text
Article 9. A l’article 135 du même règlement technique, à l’alinéa 3, les mots « article 9 » est remplacé par les
mots « article 9quinquies ».
```

### arei-amendment-royal-decree-2026-07-20 p-8561c9d579ec47e868d24e1e (cited by lk-90619c70-a9c9-454c-afb2-0fc26dcd3739, lk-c820c7bc-dce2-48f5-8ee3-1d3ac255ed67)

```text
Art. 22. In bijlage 3, boek 3, deel 7, hoofdstuk 7.1., afdeling 7.1.6., onderafdeling 7.1.6.3., punt d.4., van hetzelfde besluit, worden in de Nederlandse tekst de woorden "moet de in aanmerking te nemen effectieve dynamische druk gelijk genomen worden aan 0,25 qb" vervangen door de woorden "wordt de in aanmerking te nemen effectieve dynamische druk gelijk genomen aan 0,25 qb".
```

### arei-amendment-royal-decree-2026-07-20 p-1733c44866731c63e4306ee3 (cited by lk-90619c70-a9c9-454c-afb2-0fc26dcd3739, lk-c820c7bc-dce2-48f5-8ee3-1d3ac255ed67)

```text
Art. 23. In bijlage 3, boek 3, deel 7, hoofdstuk 7.1., afdeling 7.1.6., onderafdeling 7.1.6.3., punt d.5., van hetzelfde besluit, worden de volgende wijzigingen aangebracht:
1� de woorden "Waarden van de aerodynamische co�ffici�nt c bij:" worden vervangen door de woorden "De waarde van de aerodynamische co�ffici�nt c:";
2� het eerste streepje wordt vervangen als volgt:
"- actieve geleiders, waakdraden en aardgeleiders:
de waarde van de aerodynamische co�ffici�nt bedraagt 1,45.";
3� het tweede streepje en de tabel 7.6. worden opgeheven;
4� in de Nederlandse tekst van het derde streepje worden de woorden "moeten worden gehanteerd" vervangen door de woorden "gehanteerd worden";
5� de tabel 7.7. wordt vernummerd en wordt de tabel 7.6.;
6� de tabel 7.8. wordt vernummerd en wordt de tabel 7.7.
```

### sibelga-gas-technical-regulation-proposal-2024 p-e47f2ba1f3ee875b77852537 (context by lk-a95704cc-9110-4639-9405-2fc3389e4ec9)

```text
Article 2. Dans la sous-section 1.3.1., insérée par l’article 1er, l’article 9 du même règlement technique est
remplacé comme suit :
```

### sibelga-gas-technical-regulation-proposal-2024 p-7f81523b0cece1a370d9e7f3 (cited by lk-a95704cc-9110-4639-9405-2fc3389e4ec9)

```text
Art. 9. §1er. Le présent article s’applique pour le gaz consommé avec une base contractuelle mais sans
mesure correcte de la consommation suite à une atteinte à l’intégrité du raccordement et/ou de
l’équipement de comptage.
Le gestionnaire du réseau de distribution facture et récupère, auprès de l’utilisateur du réseau de
distribution :
1° les coûts du volume total de gaz consommé non mesuré correctement, déduction faite de la
quantité de gaz facturée avec une base contractuelle par le détenteur d'accès, selon le tarif
applicable et,
2° les frais techniques et administratifs liés à l’accomplissement de cette tâche.
```

### sibelga-gas-technical-regulation-proposal-2024 p-d48e4448f607aa776b7b82a2 (context by lk-a95704cc-9110-4639-9405-2fc3389e4ec9)

```text
§2. L’utilisateur du réseau de distribution visé au paragraphe 1er est l’utilisateur du réseau de
distribution lié au point d’accès dans le registre d’accès pour la période de consommation concernée.
A titre exceptionnel lorsque l’utilisateur du réseau de distribution lié au point d’accès dans le registre
d’accès pour la période de consommation concernée peut démontrer, sur la base d’éléments probants,
qu’un tiers est effectivement le bénéficiaire de la consommation non mesurée, l’utilisateur du réseau
de de distribution visé au paragraphe 1er est ce tiers bénéficiaire de la consommation non mesurée de
gaz.
Si, pour la période de consommation concernée, l’utilisateur du réseau de distribution lié au point
d’accès dans le registre d’accès ne permet pas d’identifier une personne physique ou une personne
morale, le gestionnaire du réseau de distribution identifie l’utilisateur du réseau de distribution, par
toutes voies de droit, sur la base des informations dont il peut disposer.
```

### sibelga-gas-technical-regulation-proposal-2024 p-e9afca820ff665bf7c400cd0 (cited by lk-a95704cc-9110-4639-9405-2fc3389e4ec9)

```text
§3. Lorsque le gestionnaire du réseau de distribution constate qu’il a été porté atteinte à l’intégrité du
raccordement et/ou de l’équipement de comptage de quelque manière que ce soit, le gestionnaire du
réseau de distribution dresse un constat des manipulations opérées.
Le constat visé à l’alinéa 1er est dressé par un agent spécialisé du gestionnaire du réseau de distribution.
Les agents spécialisés sont engagés sur la base de leurs compétences et de critères d’honorabilité.
Le constat visé à l’alinéa 1er reprend les éléments de manipulation observés et les opérations effectuées
sur le compteur par l’agent spécialisé. L’agent spécialisé instrumentant est valablement identifié, dans
le constat et vis-à-vis des tiers, par son numéro de matricule.
Le gestionnaire du réseau de distribution prend des photographies des manipulations observées et les
joint au constat, sauf en cas de risque pour la sécurité de ses agents dûment notifiée dans le constat.
Les photographies doivent permettre l'identification claire de l'équipement de comptage ou du
raccordement. Si le compteur est remplacé, le compteur auquel il a été porté atteinte est conservé sur
le site du gestionnaire du réseau de distribution pendant un délai de minimum trois ans à dater du
remplacement.
Les constats du gestionnaire de réseau de distribution font foi jusqu’à preuve du contraire.
```

### sibelga-gas-technical-regulation-proposal-2024 p-9caf1636d49ff6e71dc6e731 (context by lk-a95704cc-9110-4639-9405-2fc3389e4ec9)

```text
§4. Sur la base du constat du gestionnaire du réseau de distribution et de l’analyse de l’historique des
consommations, le gestionnaire du réseau de distribution opère la facturation des coûts visés au
paragraphe 1er, al. 2, 1°, par estimation de la quantité du volume total de gaz consommée non mesuré
correctement et ce, en estimant la consommation totale de l’utilisateur du réseau de distribution
conformément à l’article 9ter, à laquelle le gestionnaire du réseau de distribution soustrait la
consommation effectivement mesurée. Pour la facturation, le gestionnaire du réseau de distribution
prend en compte les spécificités du constat et l’évolution de la consommation de l’utilisateur du réseau
concerné.
```

### brugel-decision-136-2020-technical-regulations p-fca4098566cf302d5f75c573 (context by lk-a9c102d4-2691-4c45-bec0-557c95374fab)

```text
1 Base légale
L’article 9ter de l’ordonnance du 19 juillet 2001 relative à l'organisation du marché de
l'électricité en Région de Bruxelles-Capitale (ci-après « ordonnance électricité « ) prévoit que :
« Chaque gestionnaire du réseau élabore une proposition de règlement technique pour la gestion de
son réseau propre et l'accès à celui-ci et le soumet à l'approbation de Brugel.
Brugel soumet, pour avis, la proposition de règlement technique aux administrations concernées, aux
utilisateurs effectifs ou potentiels du réseau et au Conseil. Ces avis sont remis dans les trente jours.
Brugel notifie cette proposition, pour information, au Gouvernement. Elle adopte ensuite le règlement
technique, après examen de la proposition et des résultats du processus de consultation.
Des modifications aux règlements techniques en vigueur peuvent être proposées à Brugel par le
Gouvernement ou par chaque gestionnaire du réseau pour le réseau dont il a la charge. Lorsqu'une
proposition de modification d'un règlement technique provient du Gouvernement, Brugel la soumet,
pour avis, au gestionnaire du réseau concerné. Celui-ci dispose d'un délai de deux mois pour
communiquer son avis à Brugel. Brugel statue ensuite sur les modifications proposées et les adopte, le
cas échéant, en tout ou en partie.
Lorsqu'elle identifie, sur la base de plaintes ou de ses propres constatations, un dysfonctionnement ou
un fonctionnement peu efficace en rapport avec l'exécution de l'un ou l'autre règlement technique, ou
pour tout autre juste motif, Brugel peut décider de modifier un règlement technique. En ce cas, elle
établit une liste des modifications à y apporter ; elle soumet cette liste pour avis aux administrations
concernées, aux utilisateurs effectifs ou potentiels du réseau et au Conseil. Ces avis sont remis dans
```

### brugel-decision-136-2020-technical-regulations p-b97f29c7cdaa835d776bb630 (cited by lk-a9c102d4-2691-4c45-bec0-557c95374fab, lk-f03a22f4-cc94-46ef-8a6a-8be3a7ccc4ca)

```text
les trente jours ; elle notifie celle-ci, à titre informatif, au Gouvernement et la soumet, pour avis, au
gestionnaire du réseau. Celui-ci dispose d'un délai de deux mois pour communiquer son avis à Brugel.
Dans le mois qui suit l'avis du gestionnaire du réseau concerné ou, à l'expiration du délai qui lui était
imparti pour rendre son avis, Brugel adopte, le cas échéant, tout ou partie de ces modifications. […]».
Il en est de même de l’article 9 de l’ordonnance du 1er avril 2004 relative à l'organisation du
marché du gaz en Région de Bruxelles-Capitale, concernant des redevances de voiries en
matière de gaz et d'électricité et portant modification de l'ordonnance du 19 juillet 2001
relative à l'organisation du marché de l'électricité en Région de Bruxelles-Capitale (ci-après «
ordonnance gaz »).
La présente décision répond à ces dispositions légales.
3 / 12 17/06/2020
2 Introduction
Par courrier du 24 octobre 2019, le gestionnaire du réseau de distribution (ci-après « GRD »
ou « SIBELGA ») a introduit une proposition de modification des règlements techniques ( ci-
après « proposition de SIBELGA »). SIBELGA justifie cette demande au regard de la nécessité de
prévoir des bases légales à certains tarifs proposées dans les propositions tarifaires.
Les modifications visaient les thématiques suivantes :
– la consécration de l’étude de détail pour les installations se trouvant en basse tension
et dont la capacité de raccordement est supérieure à 56 kVA ;
– les reports ou annulation des travaux planifiés ;
```

### arei-amendment-royal-decree-2026-07-20 p-b81f09fbddd13f13007c5fec (cited by lk-bdd58f43-6933-4f82-b34f-4157b575d534)

```text
Art. 10. In bijlage 3, boek 3, deel 7, hoofdstuk 7.1., afdeling 7.1.6., onderafdeling 7.1.6.2., punt a.2., van hetzelfde besluit, worden in de Nederlandse tekst de woorden "moeten samengesteld zijn" vervangen door de woorden "zijn samengesteld".
```

### arei-amendment-royal-decree-2026-07-20 p-8889de344c86fd742ed3eb6e (cited by lk-bdd58f43-6933-4f82-b34f-4157b575d534)

```text
Art. 11. In bijlage 3, boek 3, deel 7, hoofdstuk 7.1., afdeling 7.1.6., onderafdeling 7.1.6.2., punt b., eerste alinea, van hetzelfde besluit, worden in de Nederlandse tekst de woorden "moet geen enkele controle op hun weerstand uitgevoerd worden" vervangen door de woorden "wordt geen enkele controle op hun weerstand uitgevoerd" en worden de woorden "moet de maximum toegelaten belasting berekend worden" vervangen door de woorden "wordt de maximum toegelaten belasting berekend".
```

### arei-amendment-royal-decree-2026-07-20 p-e19af7943fe17db537b3a3f9 (cited by lk-bdd58f43-6933-4f82-b34f-4157b575d534)

```text
Art. 12. In bijlage 3, boek 3, deel 7, hoofdstuk 7.1., afdeling 7.1.6., onderafdeling 7.1.6.2., punt d.1., van hetzelfde besluit, worden in de Nederlandse tekst de woorden "moeten de bevestigingsstukken van de geleiders aan de isolatoren het verschuiven verhinderen" vervangen door de woorden "verhinderen de bevestigingsstukken van de geleiders aan de isolatoren het verschuiven".
```

### arei-amendment-royal-decree-2026-07-20 p-470e57b5780cfbd7ba7b882c (cited by lk-bdd58f43-6933-4f82-b34f-4157b575d534)

```text
Art. 13. In bijlage 3, boek 3, deel 7, hoofdstuk 7.1., afdeling 7.1.6., onderafdeling 7.1.6.3., punt a.1., tweede alinea, van hetzelfde besluit, worden in de Nederlandse tekst de woorden "moeten beschermd zijn" vervangen door de woorden "zijn beschermd" en worden de woorden "moet verzekerd zijn" vervangen door de woorden "is verzekerd".
```

### arei-amendment-royal-decree-2026-07-20 p-4dca679c7803382e7a285ffb (context by lk-bdd58f43-6933-4f82-b34f-4157b575d534)

```text
Art. 14. In bijlage 3, boek 3, deel 7, hoofdstuk 7.1., afdeling 7.1.6., onderafdeling 7.1.6.3., punt b.2., van hetzelfde besluit, wordt de eerste alinea vervangen als volgt:
"Steunen van hoogspanningsluchtlijnen worden bevestigd op of in funderingen met uitzondering van steunen van tijdelijke hoogspanningsluchtlijnen.".
```

### arei-amendment-royal-decree-2026-07-20 p-bb300560ccaee39c4be39b42 (cited by lk-bdd58f43-6933-4f82-b34f-4157b575d534)

```text
Art. 15. In bijlage 3, boek 3, deel 7, hoofdstuk 7.1., afdeling 7.1.6., onderafdeling 7.1.6.3., punt c.1., van hetzelfde besluit, worden in de Nederlandse tekst de woorden "De tuikabels moeten geaard zijn" vervangen door de woorden "De tuikabels zijn geaard".
```

### arei-amendment-royal-decree-2026-07-20 p-5cca744d5272151192c9abab (context by lk-bdd58f43-6933-4f82-b34f-4157b575d534)

```text
Art. 19. In bijlage 3, boek 3, deel 7, hoofdstuk 7.1., afdeling 7.1.6., onderafdeling 7.1.6.3., punt d.1., tweede alinea, van hetzelfde besluit, worden de woorden "bij een temperatuur van +15 � C, met zijn normale of uitzonderlijke maximumkracht;" vervangen door de woorden "bij een temperatuur van +15 � C, met zijn normale maximumkracht;".
```

### arei-amendment-royal-decree-2026-07-20 p-2524cd2f109f4b3b3c2a05a5 (context by lk-c820c7bc-dce2-48f5-8ee3-1d3ac255ed67)

```text
Art. 21. In bijlage 3, boek 3, deel 7, hoofdstuk 7.1., afdeling 7.1.6., onderafdeling 7.1.6.3., van hetzelfde besluit, wordt het punt d.3. vervangen als volgt:
"d.3 Normale horizontale maximum windbelasting
Voor de berekening van de windbelasting op de steunen, armen, isolatoren wordt de dynamische druk q gelijk aan 0,8 qb voor normale horizontale maximumwind.
Voor de berekening van de windbelasting op de actieve geleiders, de waakdraden en de aardgeleiders wordt de dynamische druk q gelijk aan:
-voor spanwijdten kleiner of gelijk aan 100 m 0,7 qb voor normale horizontale wind;
- voor spanwijdten groter dan 100 m 0,5 qb voor normale horizontale wind.".
```

### arei-amendment-royal-decree-2026-07-20 p-7d92c2a690729fd2be794ea1 (cited by lk-c820c7bc-dce2-48f5-8ee3-1d3ac255ed67, lk-ec1d2af8-7452-42e5-bf1f-c91f7b26435f)

```text
Art. 26. In bijlage 3, boek 3, deel 7, hoofdstuk 7.1., afdeling 7.1.6., onderafdeling 7.1.6.3., punt d.8., van hetzelfde besluit, worden de volgende wijzigingen aangebracht:
1� de titel van het punt 8.1. wordt opgeheven;
2� in de Nederlandse tekst van het vroegere punt d.8.1 wordt het woord "moeten" opgeheven;
3� het punt d.8.2. wordt opgeheven.
```

### brugel-decision-136-2020-technical-regulations p-0bd79669a8db37ab7e6a8e6d (context by lk-f03a22f4-cc94-46ef-8a6a-8be3a7ccc4ca)

```text
électricité pour ce qui concerne le développement des réseaux de distribution, BRUGEL
adhère aux finalités souhaitées par SIBELGA par sa proposition d’instaurer un forfait kVA
pour les demandes de capacité au-delà des limites fixées préalablement. En effet, dans le
contexte de la transition énergétique, le réseau de distribution d’électricité est amené à
répondre aux nouveaux besoins, indispensables pour atteindre les objectifs qui visent la
neutralité carbone à l’horizon 2050. Il s’agit principalement :
- d’augmenter la capacité d’accueil du réseau pour les productions décentralisées et des
charges flexibles ;
- de gérer les nouvelles demandes : électrification des solutions de chauffage et de mobilité ;
- de donner accès aux clients aux nouveaux marchés : couplage marché de détails-marchés
de gros, balancing, équilibrage portefeuille BRP, congestions…
- d’offrir les nouveaux services aux clients : communauté d’énergies, tarifs dynamiques,
opérations de modification de la puissance de raccordement à distance….
Etant donné que le réseau de distribution n’est pas une simple plaque de cuivre avec une
capacité d’accueil illimitée des productions et des charges flexibles, BRUGEL plaide pour une
utilisation rationnelle des capacités du réseau qui peut s’effectuer à plusieurs niveaux :
o Au niveau de la planification :
Il y a lieu de procéder au changement de paradigme actuel « fit and forget » vers un arbitrage
économique systématique avec les mesures de gestion de la demande qui permettent d’éviter
l’augmentation ou le remplacement de capacité.
```

