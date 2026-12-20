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
  "seconds": 10.6,
  "detail": "run by the remote factory executor at 6e7eb119c4a9a06009b28eb0cc5fe7e505185c35"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.3,
  "detail": "run by the remote factory executor at 6e7eb119c4a9a06009b28eb0cc5fe7e505185c35"
 }
]
```

## lk-06e60156-3f1a-4bd5-ad5b-ccb2483a0d1c

- inputSha256: `84ae0d0b738a0850c458cc9da9d2373c1013021a97b999f452555d66cac7c8e5`
- dependencyDigests: `{}`
- passages: brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-6a99fa788cb4d2418dfb6fcd (context), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-25428e904880ffac285b217c (cited), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-836b329444c6108bb751674c (context), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-6c8fe7553485afb497c37a37 (cited), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-2ab4bbef3a0bc34d9536efa4 (cited), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-757c592bf15353b75c1f9f09 (cited), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-470e225771e99474dc5ffa15 (context), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-e8f1d06b6d9570c3fbbf0afa (context), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-c6ee3ae67817e82cdcc296f0 (cited), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-0751ae05edb8f84ad187c0db (context), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-fe2aa46caee05496187bbdf7 (cited), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-38e1f34dccaab145f18c3283 (cited), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-1d1b5280e369e0b2e0b13704 (cited), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-1bf95df9c7645498b0f1d041 (cited), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-61e0b2fe9401e92b4d4c3984 (cited), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-1b75a4eea255ee87f4f2f51e (cited), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-1df1cf17a6d90d8a1cdb4b28 (cited)

```json
{"schemaVersion":"1.1.0","id":"lk-06e60156-3f1a-4bd5-ad5b-ccb2483a0d1c","kind":"reference","title":"Brussels ministerial decree of 4 April 2019: the Director-General of Brussels Economie et Emploi (Brussels regional public service) receives delegated powers and signature to grant or refuse, commit and pay, refuse as inadmissible or unfounded, and recover the flat-rate compensation aids for businesses affected by works on the public road under arts. 84 to 86 of the ordinance of 3 May 2018 and the government decree of 14 February 2019","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-roadworks-delegation-ministerial-decree-2019-04-04","passageId":"p-25428e904880ffac285b217c","quote":"Vu l'ordonnance du 3 mai 2018 relative aux chantiers en voirie publique, les articles 84 "},{"id":"e2","sourceId":"brussels-roadworks-delegation-ministerial-decree-2019-04-04","passageId":"p-25428e904880ffac285b217c","quote":"relatif � l'indemnisation forfaitaire des commerces impact�s par un chantier en voirie publique ;"},{"id":"e3","sourceId":"brussels-roadworks-delegation-ministerial-decree-2019-04-04","passageId":"p-2ab4bbef3a0bc34d9536efa4","quote":"Art. 3. Pour la d�cision d'octroi ou de refus des aides en ex�cution et en application des articles 84 � 86 l'ordonnance du 3 mai 2018 et de l'arr�t� du 14 f�vrier 2019, ainsi que pour la correspondance relative � ces op�rations, d�l�gation de comp�tences et de signatures est accord�e au Directeur g�n�ral."},{"id":"e4","sourceId":"brussels-roadworks-delegation-ministerial-decree-2019-04-04","passageId":"p-6c8fe7553485afb497c37a37","quote":"1� \" le Directeur g�n�ral \" : le Directeur g�n�ral de Bruxelles Economie et Emploi du Service public r�gional de Bruxelles ;"},{"id":"e5","sourceId":"brussels-roadworks-delegation-ministerial-decree-2019-04-04","passageId":"p-c6ee3ae67817e82cdcc296f0","quote":"Art. 14. Le pr�sent arr�t� entre en vigueur le 4 avril 2019."},{"id":"e6","sourceId":"brussels-roadworks-delegation-ministerial-decree-2019-04-04","passageId":"p-fe2aa46caee05496187bbdf7","quote":"Art. 12. Les comp�tences d�l�gu�es vis�es par le pr�sent arr�t� sont accord�es sous r�serve du droit d'�vocation du Ministre ayant l'Economie dans ses attributions."},{"id":"e7","sourceId":"brussels-roadworks-delegation-ministerial-decree-2019-04-04","passageId":"p-757c592bf15353b75c1f9f09","quote":"Art. 4. Pour l'engagement et la liquidation des cr�dits affect�s � l'ex�cution et � l'application des articles 84 � 86 de l'ordonnance du 3 mai 2018 et de l'arr�t� du 14 f�vrier 2019, ainsi que pour la correspondance relative � ces op�rations, d�l�gation de comp�tences et de signatures est accord�e au Directeur g�n�ral, sans limitation de montant."},{"id":"e8","sourceId":"brussels-roadworks-delegation-ministerial-decree-2019-04-04","passageId":"p-38e1f34dccaab145f18c3283","quote":"Art. 5. Pour les refus de demandes en obtention ou en liquidation des aides motiv�s par leur irrecevabilit� ou non-fond� en vertu des articles 84 � 86 de l'ordonnance du 3 mai 2018 et de l'arr�t� du 14 f�vrier 2019, ainsi que pour la correspondance relative � ces op�rations, d�l�gation de comp�tences et de signatures est accord�e au Directeur g�n�ral, sans limitation de montant."},{"id":"e9","sourceId":"brussels-roadworks-delegation-ministerial-decree-2019-04-04","passageId":"p-1d1b5280e369e0b2e0b13704","quote":"Art. 6. Pour la confirmation des infractions ainsi que pour la d�termination des modalit�s de contr�le et les conditions de restitutions des aides vis�es par les articles 84 � 86 de l'ordonnance du 3 mai 2018 et de l'arr�t� du 14 f�vrier 2019, ainsi que pour la correspondance relative � ces op�rations, d�l�gation de comp�tences et de signatures est accord�e au Directeur g�n�ral, sans limitation de montant."},{"id":"e10","sourceId":"brussels-roadworks-delegation-ministerial-decree-2019-04-04","passageId":"p-1bf95df9c7645498b0f1d041","quote":"Art. 7. Pour l'ex�cution de la restitution des aides vis�es � l'article 6, ainsi que pour la correspondance relative � ces op�rations, d�l�gation de comp�tences et de signature est accord�e au Directeur g�n�ral, sans limitation de montant."},{"id":"e11","sourceId":"brussels-roadworks-delegation-ministerial-decree-2019-04-04","passageId":"p-61e0b2fe9401e92b4d4c3984","quote":"Art. 8. Les d�l�gations accord�es par le pr�sent arr�t� au Directeur g�n�ral sont �galement accord�es � l'agent charg� de la suppl�ance de la fonction du titulaire ou qui le remplace en cas d'absence temporaire ou d'emp�chement, et ce, conform�ment aux dispositions de l'article 7 de l'arr�t� du 25 mars 1999."},{"id":"e12","sourceId":"brussels-roadworks-delegation-ministerial-decree-2019-04-04","passageId":"p-1b75a4eea255ee87f4f2f51e","quote":"Art. 9. Lorsque le Directeur g�n�ral utilise les comp�tences d�l�gu�es par le pr�sent arr�t�, il fait pr�c�der la mention de son grade et sa signature de la formule \" Au nom du Ministre \"."},{"id":"e13","sourceId":"brussels-roadworks-delegation-ministerial-decree-2019-04-04","passageId":"p-1df1cf17a6d90d8a1cdb4b28","quote":"Art. 10. Les comp�tences d�l�gu�es par le pr�sent arr�t� le sont �galement � tous les chefs hi�rarchiques du Directeur g�n�ral."}],"actor":{"text":"Director-General of Brussels Economie et Emploi (and, under arts. 8 and 10, the deputy and hierarchical superiors).","evidenceIds":["e3","e4","e11","e13"]},"action":{"text":"Decides and signs, in the minister's name, on granting or refusing the flat-rate compensation aids for businesses affected by road works, on committing and paying the credits, on refusing applications as inadmissible or unfounded, on confirming infringements and on recovering aids.","evidenceIds":["e1","e2","e3","e7","e8","e9","e10","e12"]},"exceptions":[{"text":"The minister responsible for the economy keeps a right to take over (evocation).","evidenceIds":["e6"]}],"timing":[{"text":"In force from 4 April 2019 (art. 14).","evidenceIds":["e5"]}],"limitations":["Research package rq-4a6da5b183e0814dd1bda2196d4889a4.","Package rq-4a6da5b183e0814dd1bda2196d4889a4 assigns only the preamble passage; arts. 2 to 10, 12 and 14 are cited as context. Art. 11 (the Director-General may sub-delegate in writing, with notice to the ministers and the Court of Audit) was read and is not used.","Source brussels-roadworks-delegation-ministerial-decree-2019-04-04: Justel French text (NUMAC 2021041400, published 17 May 2021). The archived HTML renders accented characters as U+FFFD; quotes keep the extracted characters.","Relevance for Flie is indirect: the aid goes to affected shops, not to the contractor; a company working for or near shopkeepers can only point them to the competent service. The conditions and amounts of the aid are in arts. 84-86 of the ordinance and the decree of 14 February 2019, not read here.","No executable rule. Empty collections do not imply that no conditions, exceptions, timing or quantities exist. Research proposition rejected by Opus; verify the original Gazette text in both languages, later amendments and the provisions of the ordinance it executes before any use."]}
```

## lk-074bf45a-0894-4d5d-a9cd-f960d964d986

- inputSha256: `c06b8aa8c421b5f6eedde3c176aa3b8233e68ce19cc61e7dc1dfb18c09c1bbd4`
- dependencyDigests: `{}`
- passages: brugel-decision-136-2020-technical-regulations/p-8fc55d20e3a7a37d78d755ce (cited), brugel-decision-136-2020-technical-regulations/p-9de6f80e1ae216a35e1c64aa (cited), brugel-decision-136-2020-technical-regulations/p-7823d2d78b38af427e991569 (context), brugel-decision-136-2020-technical-regulations/p-7c1e51234454162abfbabcca (cited), brugel-decision-136-2020-technical-regulations/p-3aea486a3745005299599731 (cited), brugel-decision-136-2020-technical-regulations/p-1753b47c1b072a27fc279960 (context), brugel-decision-136-2020-technical-regulations/p-b0dfc6fc6a4ae764514d32c4 (context), brugel-decision-136-2020-technical-regulations/p-f468065a0c2b81b4b802a8ea (cited), brugel-decision-136-2020-technical-regulations/p-eb0cae88d41e040a251ef79b (cited), brugel-decision-136-2020-technical-regulations/p-eb6656c8c357debb11bf6978 (context), brugel-decision-136-2020-technical-regulations/p-d3523e896ed0f46f3ac6a4aa (cited), brugel-decision-136-2020-technical-regulations/p-168d9d52a7bd8b79b595081c (cited), brugel-decision-136-2020-technical-regulations/p-281906e59340b909b993d3d4 (cited), brugel-decision-136-2020-technical-regulations/p-49a7985e54b6fb307ea9be96 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-074bf45a-0894-4d5d-a9cd-f960d964d986","kind":"financial","title":"Brugel decision 136 of 17 June 2020, sections 3-5 (Sibelga's proposal as described by Brugel): the proposed per-kVA flat-rate contribution would guarantee a standard connection capacity without extra contribution and charge a flat rate per kVA above it, to finance network reinforcement for non-standard capacity requests (excluding connection costs) and to encourage slow charging in residential buildings; it concerns only collective connections of buildings, not charging points on the public road, assumes 3 kVA per charging point and leaves out requests motivated only by decentralised production; Brugel criticised that individual connections were omitted and that the standard-capacity method was not annexed to the technical regulation, and approved the proposal only subject to those remarks, with an amended text to be resubmitted, and for a transitional period ending 31 December 2021","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brugel-decision-136-2020-technical-regulations","passageId":"p-9de6f80e1ae216a35e1c64aa","quote":"- encourager la recharge lente dans les immeubles de logement ;"},{"id":"e2","sourceId":"brugel-decision-136-2020-technical-regulations","passageId":"p-9de6f80e1ae216a35e1c64aa","quote":"- financer les surcouts de renforcement du réseau électrique induits par ces demandes de\ncapacités non standards (hors coûts de raccordements)."},{"id":"e3","sourceId":"brugel-decision-136-2020-technical-regulations","passageId":"p-7c1e51234454162abfbabcca","quote":"En outre, la proposition de\nSIBELGA vise à garantir une capacité standard sans contribution supplémentaire qui tient\ncompte de ces différents usages (production décentralisée, véhicule ou chauffage\nélectrique). Pour limiter des investissements disproportionnés par rapport aux besoins\nlégitimes de ces usagers, SIBELGA propose, un forfait par kVA supplémentaire à cette\ncapacité standard."},{"id":"e4","sourceId":"brugel-decision-136-2020-technical-regulations","passageId":"p-3aea486a3745005299599731","quote":"Le niveau de puissance\nnon-foisonné proposé par SIBELGA pour le rechargement des véhicules électriques (3kVA\npar borne)"},{"id":"e5","sourceId":"brugel-decision-136-2020-technical-regulations","passageId":"p-3aea486a3745005299599731","quote":"Par ailleurs, la FEBEG s’interroge sur l’application de ce nouveau tarif (forfait par kVA) aux\nbornes installées sur la voirie publique. BRUGEL estime que la proposition de SIBELGA\nest suffisamment claire sur son champ d’application et ne concerne que les raccordements\ncollectifs des immeubles."},{"id":"e6","sourceId":"brugel-decision-136-2020-technical-regulations","passageId":"p-f468065a0c2b81b4b802a8ea","quote":"- Les articles proposés ne visent que les raccordements collectifs :\nContrairement aux affirmations exprimées dans le texte introductif de la proposition de\nSIBELGA, les raccordements individuels semblent être oubliés dans les articles modifiant le\nrèglement technique."},{"id":"e7","sourceId":"brugel-decision-136-2020-technical-regulations","passageId":"p-f468065a0c2b81b4b802a8ea","quote":"Toutefois, cette proposition peut\nêtre envisagée comme mesure transitoire et proportionnée aux besoins réels des utilisateurs\n(nouveaux usages et capacités supplémentaires) identifiés à court terme."},{"id":"e8","sourceId":"brugel-decision-136-2020-technical-regulations","passageId":"p-8fc55d20e3a7a37d78d755ce","quote":"En effet, l’article 89 du règlement technique\ngarantie une capacité minimale de raccordement de 9.2 kVA par utilisateur."},{"id":"e9","sourceId":"brugel-decision-136-2020-technical-regulations","passageId":"p-d3523e896ed0f46f3ac6a4aa","quote":"En outre, la proposition de SIBELGA ne précise\npas le cadre, la nature ou l’étendue de la responsabilité des personnes désignées sur les\npuissances appelées sur le raccordement collectif notamment concernant les interruptions\néventuelles des utilisateurs des appartements."},{"id":"e10","sourceId":"brugel-decision-136-2020-technical-regulations","passageId":"p-eb0cae88d41e040a251ef79b","quote":"- Les modalités de calcul de la capacité standard sont imprécises et ne sont pas annexées au\nrèglement technique :"},{"id":"e11","sourceId":"brugel-decision-136-2020-technical-regulations","passageId":"p-168d9d52a7bd8b79b595081c","quote":"La proposition de SIBELGA exclut la contribution forfaitaire pour les demandes de\nrenforcement motivées exclusivement par le raccordement des productions décentralisées.\nSIBELGA ne présente pas de motivations suffisantes pour adopter cette discrimination entre\nles usagers préleveurs et ceux qui injectent sur le réseau."},{"id":"e12","sourceId":"brugel-decision-136-2020-technical-regulations","passageId":"p-281906e59340b909b993d3d4","quote":"o la proposition est approuvée sous réserve de tenir compte des points soulevés\ndans le point 4 de la présente décision. SIBELGA est invité à réexaminer\nl’adaptation des articles concernés par cette proposition, en concertation avec\nBRUGEL. La proposition amendée sera soumise à l’approbation de BRUGEL qui\ndécidera de son entrée en vigueur."},{"id":"e13","sourceId":"brugel-decision-136-2020-technical-regulations","passageId":"p-281906e59340b909b993d3d4","quote":"o Les dispositions relatives à l’intervention forfaitaire par KVA ne pourront être\napplicables que pour une période transitoire, qui s’étalera entre le moment de leur\napprobation jusqu’au 31 décembre 2021."}],"actor":{"text":"Under Sibelga's proposal: owners and users of residential buildings with a collective connection that request capacity above the standard (for example for EV charging points or electric heating); Sibelga would apply the contribution.","evidenceIds":["e3","e5"]},"action":{"text":"Proposed rule: above a standard capacity granted without extra contribution, a flat rate per additional kVA is charged on collective connections. Brugel approved the proposal subject to the points of its section 4; the amended proposal had to be resubmitted to Brugel, which would decide on its entry into force.","evidenceIds":["e3","e12"]},"conditions":[{"text":"Purpose stated: finance network reinforcement for non-standard capacity requests (connection costs excluded) and encourage slow charging in residential buildings.","evidenceIds":["e1","e2"]},{"text":"Scope according to Brugel: only collective connections of buildings, not charging points on the public road; Brugel noted that individual connections were omitted from the articles.","evidenceIds":["e5","e6"]},{"text":"Brugel accepted it only as a transitional measure proportionate to short-term needs and criticised, among other points, that the method for calculating the standard capacity was imprecise and not annexed to the technical regulation, and the lack of rules on responsibility for power drawn on the collective connection.","evidenceIds":["e7","e10","e9"]}],"exceptions":[{"text":"The proposal leaves the flat-rate contribution out for reinforcement requests motivated exclusively by the connection of decentralised production; Brugel found this difference insufficiently justified.","evidenceIds":["e11"]}],"timing":[{"text":"The provisions on the per-kVA flat-rate contribution could apply only for a transitional period from their approval until 31 December 2021.","evidenceIds":["e13"]}],"quantities":[{"text":"Assumed non-diversified power of 3 kVA per charging point; the technical regulation's minimum connection capacity is 9.2 kVA per user (art. 89).","evidenceIds":["e4","e8"]}],"limitations":["Brugel decision 136 of 17 June 2020 (PDF, SHA-256 c5fa3310…); the cover page shows the date as '17/06/20220', a typing error in the original for 17/06/2020. The decision reports Brugel's reasoning and approval; the amended articles of the technical regulations themselves are not in this source, and whether and how they were later changed was not verified as of 9 December 2026.","These are Brugel's descriptions of Sibelga's proposal and of its own position in the reasons of the decision, not the article text or tariff; the flat rate per kVA, the standard-capacity formula and their application were not found in the corpus. The decision approves the proposal conditionally: the amended articles had to be resubmitted to Brugel, which would decide on their entry into force, and they could apply at most until 31 December 2021. Whether the amended articles were approved, whether they ever applied and what replaced them after 2021 was not found in the corpus (the conclusion is also recorded in lk-a9c102d4-2691-4c45-bec0-557c95374fab).","For an installer of EV charging points in an apartment building this signals that capacity above a standard per-building allowance may carry a separate per-kVA charge; the current Sibelga tariff must be checked.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-87b6d2f8-922e-425d-a848-492856161abf

- inputSha256: `f91c8d8149627df12696e822d65b173baeda32a0bf51e6cd9a4f079995b181cb`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-91db95012c8ec3f0330593ff (cited), flemish-vlarel-2010/p-b6f058103c3f2bbe9f2f64e5 (cited), flemish-vlarel-2010/p-b14491bafda3391d2d3bff9a (cited), flemish-vlarel-2010/p-8df62ed7174100cace2313f2 (cited), flemish-vlarel-2010/p-117649a370696673d14a956e (context), flemish-vlarel-2010/p-b3fa8c505d49f9c73182ea88 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-87b6d2f8-922e-425d-a848-492856161abf","kind":"obligation","title":"VLAREL art. 53/3, § 1, 1°-5° and 11°-13°, and § 2 (usage requirements of a recognised soil remediation expert, wording from 23 January 2025): the expert ensures that all samples taken under the Soil Decree are analysed under the CMA and WAC by a soil-remediation laboratory, carries out or supervises the fieldwork under the CMA and WAC, tells OVAM's soil management division immediately on simple request where Soil Decree fieldwork is planned in a given period, performs its tasks under the standard procedures or codes of good practice, keeps a complaints register open to the supervising authority, makes sure field staff are trained for sampling and field measurements and have suitable equipment for sampling soil and groundwater, and meets the Soil Decree audit duties; a type 2 expert also has a mathematical groundwater model accepted by OVAM","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-b6f058103c3f2bbe9f2f64e5","versionStart":"2025-01-23","quote":"1° ziet erop toe dat alle monsters die genomen zijn in het kader van het Bodemdecreet, geanalyseerd worden overeenkomstig het CMA en het WAC, door een laboratorium als vermeld in artikel 6, 5°, f);"},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-b6f058103c3f2bbe9f2f64e5","versionStart":"2025-01-23","quote":"2° voert het veldwerk uit of ziet erop toe dat het veldwerk wordt uitgevoerd overeenkomstig het CMA en het WAC;"},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-b6f058103c3f2bbe9f2f64e5","versionStart":"2025-01-23","quote":"3° deelt op eenvoudig verzoek onmiddellijk aan de afdeling, bevoegd voor bodembeheer, mee waar veldwerk in het kader van het Bodemdecreet en de uitvoeringsbesluiten ervan wordt gepland in de periode die is aangegeven in het verzoek van de afdeling, bevoegd voor bodembeheer;"},{"id":"e4","sourceId":"flemish-vlarel-2010","passageId":"p-b6f058103c3f2bbe9f2f64e5","versionStart":"2025-01-23","quote":"4° voert de taken, vermeld in artikel 6, 6°, uit in overeenstemming met de standaardprocedures of de codes van goede praktijk, vermeld in het Bodemdecreet en de uitvoeringsbesluiten ervan;"},{"id":"e5","sourceId":"flemish-vlarel-2010","passageId":"p-b6f058103c3f2bbe9f2f64e5","versionStart":"2025-01-23","quote":"5° houdt een klachtenregister bij dat ter inzage ligt voor de toezichthoudende overheid;"},{"id":"e6","sourceId":"flemish-vlarel-2010","passageId":"p-b14491bafda3391d2d3bff9a","versionStart":"2025-01-23","quote":"11° zorgt ervoor dat het personeel dat de werken in het kader van de erkenning uitvoert, over het meest geschikte materiaal beschikt dat in goede staat is, voldoet aan alle reglementaire eisen en dat noodzakelijk is voor de uitvoering van de bemonstering van het vaste deel van de aarde en van het grondwater;"},{"id":"e7","sourceId":"flemish-vlarel-2010","passageId":"p-b14491bafda3391d2d3bff9a","versionStart":"2025-01-23","quote":"12° zorgt ervoor dat het personeel dat het veldwerk in het kader van de erkenning uitvoert, opgeleid is om monsters te nemen en veldmetingen uit te voeren;"},{"id":"e8","sourceId":"flemish-vlarel-2010","passageId":"p-b14491bafda3391d2d3bff9a","versionStart":"2025-01-23","quote":"13° voert de auditverplichtingen, opgelegd bij of krachtens artikel 8bis van het Bodemdecreet, uit."},{"id":"e9","sourceId":"flemish-vlarel-2010","passageId":"p-8df62ed7174100cace2313f2","versionStart":"2025-01-23","quote":"De erkende bodemsaneringsdeskundige van type 2 beschikt bovendien over een mathematisch grondwatermodel dat aanvaard wordt door de afdeling, bevoegd voor bodembeheer."},{"id":"e10","sourceId":"flemish-vlarel-2010","passageId":"p-91db95012c8ec3f0330593ff","versionStart":"2025-01-23","quote":"ART. 53/3. (vanaf 2025-01-23)"}],"actor":{"text":"A recognised soil remediation expert (VLAREL art. 6, 6°).","evidenceIds":["e1"]},"action":{"text":"Ensures Soil Decree samples are analysed under the CMA and WAC by a soil-remediation laboratory, carries out or supervises fieldwork under the CMA and WAC, works under the standard procedures or codes of good practice, keeps a complaints register, equips and trains its field staff, and meets the Soil Decree audit duties.","evidenceIds":["e1","e2","e4","e5","e6","e7","e8"]},"conditions":[{"text":"A type 2 expert must also have a mathematical groundwater model accepted by OVAM's soil management division.","evidenceIds":["e9"]}],"timing":[{"text":"On simple request of OVAM's soil management division, the expert immediately reports where Soil Decree fieldwork is planned in the period named in the request.","evidenceIds":["e3"]},{"text":"Wording in force from 23 January 2025.","evidenceIds":["e10"]}],"limitations":["Source: VLAREL (Flemish Government decree of 19 November 2010, Numac 2011035078), Codex Vlaanderen consolidated text archived on 9 December 2026 (SHA-256 a93b4ad3…8bb27f), plain text without version IDs; each article heading gives the start (and, where shown, the end) date of the archived wording. Amendments after the archive date and the authentic Belgian Official Gazette text were not checked.","Points 6° (risk-analysis model for type 2), 8° (quality manual and quality officer tasks), 9° (continuing training of at least 7.5 hours per signing person, with minimum totals) and 10° (signing persons, see lk-1d08c8ca-793d-4a58-ade5-2218425828df) were read; 6°, 8° and 9° are not restated because they concern the expert's internal organisation.","Fieldwork announcements are the expert's duty; a construction company hosting fieldwork on its site has no duty under this article. Laboratory packages for soil are in lk-c20c00dd-1d7d-450d-aab3-d25daee8a0df.","Part B reading (recognitions a construction company hires or meets rather than holds): the duty rests on the recognised laboratory or expert, not on the company that hires it. Flie may record the name, recognition number and report the company enters and show the company's own unvalidated entry, but must not mark a laboratory or expert as recognised, compliant or suitable on that basis.","Research proposition rejected by Fable; not legal advice and not an executable rule. It does not establish that a company, site, installation or person is covered, that a laboratory or expert is recognised, nor that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."]}
```

## lk-a0a759a6-0755-47bd-8239-9e98f5d5527b

- inputSha256: `954f761534fbc076d27b62508adb0a9e6c1eaaeccf368a255e3650338489b721`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-1af57f3051fc717d3181d90c (context), flemish-vlarel-2010/p-82bf3045af04f4191d993bec (cited), flemish-vlarel-2010/p-62e70ce8eec9ecdae4d5dcd8 (context), flemish-vlarel-2010/p-c2027af0c9b7a886dbcdf122 (cited), flemish-vlarel-2010/p-98d55ec38f3f2e31a3b01215 (context), flemish-vlarel-2010/p-f92605f6a45319d2a2a29260 (context), flemish-vlarel-2010/p-a2159a9688e74fe7b131d156 (cited), flemish-vlarel-2010/p-b836f64f4ab9dda3c95104f4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a0a759a6-0755-47bd-8239-9e98f5d5527b","kind":"obligation","title":"VLAREL art. 50, § 2, art. 53 and art. 25, last subparagraph (content of a recognised laboratory's report and outsourcing, wording from 5 September 2016 and 10 July 2021): for every sampling, measurement, test and analysis the laboratory writes a report with at least the name and capacity of the person who took the samples, the full sample identification, the sampling date, the result, the method, the measurement and analysis conditions and any deviation from the method with its reason; a recognised laboratory does its assignments itself except in listed cases — temporary and unforeseen circumstances (to a laboratory recognised for the package), at most 10% of the parameters of a package of ten or more parameters for waste-material and soil-remediation laboratories, sampling by a non-recognised third party for water, soil-protection, manure and waste-material laboratories, and data processing with prior approval — and outsourcing is stated on the reports","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-82bf3045af04f4191d993bec","versionStart":"2016-09-05","quote":"Het erkende laboratorium stelt over de uitgevoerde monsternemingen, metingen, beproevingen en analyses telkens een verslag op dat op zijn minst de volgende gegevens bevat :"},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-82bf3045af04f4191d993bec","versionStart":"2016-09-05","quote":"1° de naam en hoedanigheid van de persoon die de monsters genomen heeft, de volledige identificatie van de monsters en de datum van de monsterneming;"},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-82bf3045af04f4191d993bec","versionStart":"2016-09-05","quote":"2° het resultaat van de uitgevoerde monsternemingen, metingen, beproevingen en analyses, met vermelding van de gebruikte methode, de meet- en analyseomstandigheden en, in voorkomend geval, de afwijkingen van de monsternemingsmethode, de meet- en analysemethode en de reden daarvoor."},{"id":"e4","sourceId":"flemish-vlarel-2010","passageId":"p-c2027af0c9b7a886dbcdf122","versionStart":"2016-09-05","quote":"Het erkende laboratorium voert de opdrachten met betrekking tot de erkenning zelf uit, tenzij in een van de volgende gevallen :"},{"id":"e5","sourceId":"flemish-vlarel-2010","passageId":"p-c2027af0c9b7a886dbcdf122","versionStart":"2016-09-05","quote":"1° bij tijdelijke en onvoorziene omstandigheden, waarbij de opdracht uitbesteed wordt aan een laboratorium dat erkend is voor het pakket inzake de uitvoering van de opdracht;"},{"id":"e6","sourceId":"flemish-vlarel-2010","passageId":"p-c2027af0c9b7a886dbcdf122","versionStart":"2016-09-05","quote":"3° bij monsterneming inzake een erkend laboratorium als vermeld in artikel 6, 5°, a), c), d) en e) waarbij de opdracht uitbesteed wordt aan een derde die niet erkend is voor de betreffende monsterneming;"},{"id":"e7","sourceId":"flemish-vlarel-2010","passageId":"p-c2027af0c9b7a886dbcdf122","versionStart":"2016-09-05","quote":"4° bij dataverwerking waarbij de opdracht uitbesteed wordt aan een derde die niet erkend is voor de betreffende meting, beproeving of analyse en mits voorafgaande goedkeuring door de bevoegde afdeling."},{"id":"e8","sourceId":"flemish-vlarel-2010","passageId":"p-c2027af0c9b7a886dbcdf122","versionStart":"2016-09-05","quote":"De uitbesteding moet vermeld worden op de verslagen en andere documenten die afgeleverd worden door het erkende laboratorium dat de opdracht uitbesteed heeft."},{"id":"e9","sourceId":"flemish-vlarel-2010","passageId":"p-c2027af0c9b7a886dbcdf122","versionStart":"2016-09-05","quote":"Voor de gevallen, vermeld in punt 3° en 4°, is het erkende laboratorium verantwoordelijk voor de correcte uitvoering van de gehele opdracht."},{"id":"e10","sourceId":"flemish-vlarel-2010","passageId":"p-a2159a9688e74fe7b131d156","versionStart":"2021-07-10","quote":"Een laboratorium als vermeld in artikel 6, 5°, e) en f), kan maximaal 10 % van de parameters van een pakket uitbesteden aan andere laboratoria, op voorwaarde dat het pakket tien of meer parameters bevat."}],"actor":{"text":"A laboratory recognised under VLAREL art. 6, 5°.","evidenceIds":["e1","e4"]},"action":{"text":"Writes a report for every sampling, measurement, test and analysis with at least the sampler's name and capacity, full sample identification, sampling date, results, method, measurement and analysis conditions and any deviations with reasons, and carries out its recognised assignments itself.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Any outsourcing is stated on the reports of the outsourcing laboratory; for outsourced sampling (3°) and data processing (4°) the recognised laboratory stays responsible for the whole assignment.","evidenceIds":["e8","e9"]}],"exceptions":[{"text":"Outsourcing allowed in temporary and unforeseen circumstances to a laboratory recognised for the package; sampling by a non-recognised third party for laboratories under art. 6, 5°, a), c), d) and e); data processing by a non-recognised third party with prior approval of the competent division.","evidenceIds":["e5","e6","e7"]},{"text":"A waste-material or soil-remediation laboratory (art. 6, 5°, e) and f)) may outsource at most 10% of the parameters of a package with ten or more parameters to laboratories recognised for those parameters.","evidenceIds":["e10"]}],"quantities":[{"text":"At most 10% of the parameters, only for packages of ten or more parameters.","evidenceIds":["e10"]}],"limitations":["Source: VLAREL (Flemish Government decree of 19 November 2010, Numac 2011035078), Codex Vlaanderen consolidated text archived on 9 December 2026 (SHA-256 a93b4ad3…8bb27f), plain text without version IDs; each article heading gives the start (and, where shown, the end) date of the archived wording. Amendments after the archive date and the authentic Belgian Official Gazette text were not checked.","The exception for sampling by a non-recognised third party (art. 53, 3°) does not list the air laboratory (b)) or the soil-remediation laboratory (f)); for soil under the Soil Decree, field work is the soil remediation expert's duty (lk-87b6d2f8-922e-425d-a848-492856161abf). Whether a construction company's own staff may take a sample that a recognised water laboratory then analyses for a VLAREM II duty (for example dewatering water) depends on VLAREM II, the WAC and the permit and was not resolved here.","Part B reading (recognitions a construction company hires or meets rather than holds): the duty rests on the recognised laboratory or expert, not on the company that hires it. Flie may record the name, recognition number and report the company enters and show the company's own unvalidated entry, but must not mark a laboratory or expert as recognised, compliant or suitable on that basis.","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, that a laboratory or expert is recognised, nor that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."]}
```

## lk-a6449655-17d4-4c76-9724-d23dda17df94

- inputSha256: `969f05ea1866decd9d80beb9dd651cabc6be08ce02173b4a5d802e9fb8dffe0d`
- dependencyDigests: `{}`
- passages: brussels-air-climate-energy-code-2013/p-008d2d314f2a415b4a60c865 (context), brussels-air-climate-energy-code-2013/p-18c42f0ca0528422d5005130 (cited), brussels-air-climate-energy-code-2013/p-5a5648e6224b6649a9b92e94 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a6449655-17d4-4c76-9724-d23dda17df94","kind":"obligation","title":"COBRACE art. 2.5.7: every large enterprise (at least 250 persons employed, or turnover above 50 million euro and annual balance sheet above 43 million euro) must undergo an energy audit by approved auditors by 31 December 2016 at the latest and then at least every four years after the last audit; exempt are enterprises with a certified energy or environmental management system providing for a qualifying audit, and enterprises whose audit made for an environmental permit application is valid when the exemption is invoked","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-18c42f0ca0528422d5005130","quote":"moet tegen uiterlijk 31 december 2016 het voorwerp uitmaken van een energieaudit en daarna min- stens om de vier jaar na de laatste energieaudit."},{"id":"e2","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-18c42f0ca0528422d5005130","quote":"ofwel stelt ze ten minste 250 personen te werk ;"},{"id":"e3","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-18c42f0ca0528422d5005130","quote":"ofwel heeft ze een omzet van meer dan 50 miljoen euro en een jaarlijks balanstotaal van meer dan 43 miljoen euro ;"},{"id":"e4","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-18c42f0ca0528422d5005130","quote":"worden op een onafhankelijke en kosteneffici�nte manier uitgevoerd door erkende auditeurs"},{"id":"e5","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-18c42f0ca0528422d5005130","quote":"elke onderneming die een door een onafhankelijke organisatie gecertificeerd energie- of milieubeheersysteem implementeert"},{"id":"e6","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-18c42f0ca0528422d5005130","quote":"die een audit heeft uitgevoerd in het kader van een aanvraag van milieuvergunning en op voorwaarde dat de audit geldig is op het ogenblik waarop de grote onderneming deze vrijstelling doet gelden]2.]1"},{"id":"e7","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-18c42f0ca0528422d5005130","quote":"voor zover dat systeem in een energieaudit voorziet die aan de op bijlage 2.3 gebaseerde minimumcriteria voldoet;"}],"actor":{"text":"A large enterprise in the Brussels-Capital Region.","evidenceIds":["e2","e3"]},"action":{"text":"Undergo an energy audit by approved auditors.","evidenceIds":["e1","e4"]},"exceptions":[{"text":"Certified energy or environmental management system with a qualifying audit; valid audit made for an environmental permit application.","evidenceIds":["e5","e7","e6"]}],"timing":[{"text":"By 31 December 2016, then at least every four years after the last audit.","evidenceIds":["e1"]}],"quantities":[{"text":"Large enterprise: at least 250 persons, or turnover above 50 million euro and balance sheet above 43 million euro.","evidenceIds":["e2","e3"]}],"limitations":["Archived Justel consolidation of the Brussels Ordinance of 2 May 2013 holding the Brussels Code of Air, Climate and Energy Management (COBRACE / BWLKE), Dutch text updated to 28 March 2025 (SHA-256 3ecf26ae…), art. 2.5.7 §§ 1-2. Later amendments and whether the quoted wording is in force on 9 December 2026 were not verified; the French text, equally authentic, was not compared.","Extraction anomaly: the archived copy replaces accented letters, ° and § by the replacement character U+FFFD (shown as �); the quotations keep it exactly. Justel amendment markers such as '[3 … ]3' are part of the quoted text.","The extracted text splits 'min- stens' with a hyphen and space; quoted as extracted.","Few Flie target companies are large enterprises; noted for completeness. The EU energy efficiency directive recast changes audit triggers; Brussels transposition was not checked.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-a9c102d4-2691-4c45-bec0-557c95374fab

- inputSha256: `8af9e6c2be32c6cb1591c4341f3a2e7e61051714f9ccf9c4a7bd4439d8baed16`
- dependencyDigests: `{}`
- passages: brugel-decision-136-2020-technical-regulations/p-fca4098566cf302d5f75c573 (context), brugel-decision-136-2020-technical-regulations/p-b97f29c7cdaa835d776bb630 (cited), brugel-decision-136-2020-technical-regulations/p-eb6656c8c357debb11bf6978 (cited), brugel-decision-136-2020-technical-regulations/p-8fc55d20e3a7a37d78d755ce (context), brugel-decision-136-2020-technical-regulations/p-d3523e896ed0f46f3ac6a4aa (context), brugel-decision-136-2020-technical-regulations/p-168d9d52a7bd8b79b595081c (cited), brugel-decision-136-2020-technical-regulations/p-281906e59340b909b993d3d4 (cited), brugel-decision-136-2020-technical-regulations/p-49a7985e54b6fb307ea9be96 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a9c102d4-2691-4c45-bec0-557c95374fab","kind":"amendment","title":"Brugel decision 136 of 17 June 2020: on Sibelga's proposal of 24 October 2019 (detail study for low-voltage installations above 56 kVA, postponement or cancellation of planned works, a flat-rate per-kVA contribution to low-voltage network development for dwellings with electric-vehicle charging points or electric heating, metering for low-voltage access points of at least 56 kVA, reduction for early payment), Brugel approves articles 4, 5, 6, 7, 9 and 13, approves articles 3 and 12 subject to replacing 'peuvent faire' by 'font', and approves the per-kVA contribution only subject to the points of section 4 and for a transitional period up to 31 December 2021; the decision enters into force on publication on Brugel's website","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brugel-decision-136-2020-technical-regulations","passageId":"p-b97f29c7cdaa835d776bb630","quote":"Par courrier du 24 octobre 2019, le gestionnaire du réseau de distribution (ci-après « GRD »\nou « SIBELGA ») a introduit une proposition de modification des règlements techniques"},{"id":"e2","sourceId":"brugel-decision-136-2020-technical-regulations","passageId":"p-b97f29c7cdaa835d776bb630","quote":"– la consécration de l’étude de détail pour les installations se trouvant en basse tension\net dont la capacité de raccordement est supérieure à 56 kVA ;\n– les reports ou annulation des travaux planifiés ;"},{"id":"e3","sourceId":"brugel-decision-136-2020-technical-regulations","passageId":"p-eb6656c8c357debb11bf6978","quote":"– l’intervention dans le développement du réseau basse tension pour les logements\ndisposant des points de recharges de véhicules électriques ou de chauffages\nélectriques ;\n– l’adaptation des équipements de comptages pour les points d’accès basse tension pour\nlesquels la capacité de raccordement est de 56 kVA minimum ;\n– La possibilité de réduction pour paiement avant échéance."},{"id":"e4","sourceId":"brugel-decision-136-2020-technical-regulations","passageId":"p-168d9d52a7bd8b79b595081c","quote":"- BRUGEL approuve les articles 4, 5, 6, 7, 9 et 13 de la proposition de SIBELGA.\n- En ce qui concerne les articles 3 et 12, BRUGEL approuve sous réserve de modification\ndes termes « peuvent faire » par le terme « font »."},{"id":"e5","sourceId":"brugel-decision-136-2020-technical-regulations","passageId":"p-281906e59340b909b993d3d4","quote":"o la proposition est approuvée sous réserve de tenir compte des points soulevés\ndans le point 4 de la présente décision. SIBELGA est invité à réexaminer\nl’adaptation des articles concernés par cette proposition, en concertation avec\nBRUGEL. La proposition amendée sera soumise à l’approbation de BRUGEL qui\ndécidera de son entrée en vigueur."},{"id":"e6","sourceId":"brugel-decision-136-2020-technical-regulations","passageId":"p-281906e59340b909b993d3d4","quote":"o Les dispositions relatives à l’intervention forfaitaire par KVA ne pourront être\napplicables que pour une période transitoire, qui s’étalera entre le moment de leur\napprobation jusqu’au 31 décembre 2021."},{"id":"e7","sourceId":"brugel-decision-136-2020-technical-regulations","passageId":"p-281906e59340b909b993d3d4","quote":"La présente décision entre en vigueur le jour de sa publication sur le site internet de BRUGEL."},{"id":"e8","sourceId":"brugel-decision-136-2020-technical-regulations","passageId":"p-281906e59340b909b993d3d4","quote":"BRUGEL invite SIBELGA à lui communiquer, dans les 40 jours suivant la publication de la\nprésente décision, la version coordonnée des règlements techniques électricité et gaz, aussi\nbien en néerlandais qu’en français, en intégrant les articles approuvés."}],"actor":{"text":"Brugel (Brussels energy regulator) approving amendments proposed by Sibelga, the Brussels electricity and gas DSO.","evidenceIds":["e1","e4"]},"action":{"text":"Approves amendments to the Brussels electricity and gas technical regulations, partly unconditionally, partly with a wording change and, for the per-kVA contribution, conditionally and temporarily.","evidenceIds":["e4","e5","e6"]},"conditions":[{"text":"Topics of the proposal: detail study for low-voltage connections above 56 kVA; postponement or cancellation of planned works; per-kVA contribution for dwellings with EV charging points or electric heating; metering for low-voltage access points of at least 56 kVA; reduction for payment before the due date.","evidenceIds":["e1","e2","e3"]},{"text":"Articles 3 and 12 are approved only with 'peuvent faire' replaced by 'font' (turning a possibility into a rule).","evidenceIds":["e4"]},{"text":"The per-kVA contribution is approved subject to section 4; Sibelga is invited to re-examine the articles concerned together with Brugel, and the amended proposal will be submitted to Brugel, which decides on its entry into force.","evidenceIds":["e5"]}],"timing":[{"text":"Per-kVA contribution provisions apply only for a transitional period from approval up to 31 December 2021.","evidenceIds":["e6"]},{"text":"The decision enters into force on the day of its publication on Brugel's website; Brugel invites Sibelga to send the coordinated French and Dutch texts within 40 days of publication.","evidenceIds":["e7","e8"]}],"limitations":["Brugel decision 136 of 17 June 2020 (PDF, SHA-256 c5fa3310…); the cover page shows the date as '17/06/20220', a typing error in the original for 17/06/2020. The decision reports Brugel's reasoning and approval; the amended articles of the technical regulations themselves are not in this source, and whether and how they were later changed was not verified as of 9 December 2026.","Which numbered articles of the proposal correspond to which topic is not stated in the quoted text; the proposal itself is not in the corpus.","The per-kVA transitional period ended on 31 December 2021 on the decision's own terms; what replaced it was not researched.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-d5db7dd0-bca5-4dee-ba8f-707ea9123bae

- inputSha256: `1bef6519cfb29e3e8abd97ff1986efde1b1cee9bc90445897e36a6278ea34d59`
- dependencyDigests: `{}`
- passages: brussels-air-climate-energy-code-2013/p-4f2064ac05f420f5837e3ff6 (context), brussels-air-climate-energy-code-2013/p-c4e081732cb1019a5445fade (cited), brussels-air-climate-energy-code-2013/p-5369be22c8aada4a914f7689 (cited), brussels-air-climate-energy-code-2013/p-c0d15aa179e2104c5b1ce900 (context), brussels-air-climate-energy-code-2013/p-5312be34b6f182cdafe1106a (context), brussels-air-climate-energy-code-2013/p-9548939a016bd318fac66902 (cited), brussels-air-climate-energy-code-2013/p-9c63b938fd01460c91772054 (context), brussels-air-climate-energy-code-2013/p-e429e9799c94a226938d932b (context), brussels-air-climate-energy-code-2013/p-97c4c86e8bb8712b1f6f278e (cited), brussels-air-climate-energy-code-2013/p-4f38ddc269d0f31c37a106d9 (cited), brussels-air-climate-energy-code-2013/p-0adc82dcd5a69454e34f92e1 (context), brussels-air-climate-energy-code-2013/p-8230b467ff4b6eb6a6b4466e (cited), brussels-air-climate-energy-code-2013/p-cc6b6b5e6ab53b9cbd7c32c8 (cited), brussels-air-climate-energy-code-2013/p-21e0361630066555ee7d9d86 (context), brussels-air-climate-energy-code-2013/p-4c6b368c2336eddcb6e1385f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d5db7dd0-bca5-4dee-ba8f-707ea9123bae","kind":"exception","title":"Brussels Code of Air, Climate and Energy (CoBrACE), art. 4.1.1 inserting art. 13ter into the environmental-permits ordinance of 5 June 1997 (excess parking spaces): a holder of an environmental permit running when CoBrACE arts. 2.3.53-2.3.54 entered into force that allows excess parking spaces may at any time renounce them, wholly or partly (removal, conversion into spaces reserved for local residents, or reassignment), definitively and irrevocably, notified under art. 7bis; until renouncing, the holder may seek extension keeping all spaces only if it pays the CoBrACE art. 2.3.55 charge, and the authority may then issue a new permit for existing excess spaces against that charge, whose duration the Government may limit","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-c4e081732cb1019a5445fade","quote":"Art. 13ter. � 1. De houder van een lopende milieuvergunning op de dag van de inwerkingtreding van artikelen 2.3.53 en 2.3.54 van het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing die overtollige parkeerplaatsen in de zin van dat Wetboek toestaat kan, te allen tijde, volledig of gedeeltelijk afzien van het behoud van deze overtollige parkeerplaatsen.\nDeze verzaking neemt de vorm aan, hetzij van een volledige of gedeeltelijke afschaffing van die plaatsen, of van een omzetting van alle of een deel van die plaatsen in parkeerplaatsen die exclusief ter beschikking gesteld worden van de buurtbewoners, via verhuur, verkoop of enig ander mechanisme dat hun een exclusief gebruiksrecht verleent, of een combinatie van beide, of van hun herbestemming voor de andere doeleinden beschreven in artikel 2.3.52, � 3, punt 4�, van het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing."},{"id":"e2","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-c4e081732cb1019a5445fade","quote":"De gevolgen van die verzaking zijn definitief en onherroepbaar.\nDe verzaking wordt betekend overeenkomstig artikel 7bis."},{"id":"e3","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-c4e081732cb1019a5445fade","quote":"� 2. Zolang hij niet heeft afgezien van de overtollige parkeerplaatsen, mag de houder van een milieuvergunning bedoeld in � 1 echter de verlenging ervan aanvragen mits behoud van alle toegestane of overtollige parkeerplaatsen op voorwaarde dat hij de belasting bedoeld in artikel 2.3.55 van het Brussels Wetboek van lucht, klimaat en energiebeheersing betaalt."},{"id":"e4","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-c4e081732cb1019a5445fade","quote":"� 3. Voor de installaties die gedekt zijn door een milieuvergunning bedoeld in � 1 kan de bevoegde overheid, bij het verstrijken van de vergunning en als de exploitant daarom verzoekt, een nieuwe milieuvergunning uitreiken die betrekking heeft op bestaande en voordien toegekende overtollige plaatsen, mits betaling van de belasting bedoeld in artikel 2.3.55 van het Brussels Wetboek van lucht, klimaat en energiebeheersing. In zover ze betrekking heeft op overtollige plaatsen in de zin van dit Wetboek, kan de Regering de duur van deze vergunning beperken vanaf de uitreiking ervan."},{"id":"e5","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-5369be22c8aada4a914f7689","quote":"� 6 wordt aangevuld met een nieuw tweede lid dat als volgt luidt : \" Onverminderd artikel 13ter, � 2 weigert de bevoegde overheid deels de verlenging voor het gedeelte van de milieuvergunning dat betrekking heeft op overtollige parkeerplaatsen in de zin van het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing. \"."},{"id":"e6","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-9548939a016bd318fac66902","quote":"4� \" Overtollige parkeerplaats \" : een parkeerplaats zoals gedefinieerd in punt 3� die het aantal toegestane plaatsen, zoals bepaald krachtens de artikelen 2.3.53 en 2.3.54, met inbegrip van � 4 van artikel 2.3.54 overschrijdt;"},{"id":"e7","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-c4e081732cb1019a5445fade","quote":"� 4. De houders van vergunningen bedoeld in �� 2 en 3 hiervoor mogen, naar aanleiding van hun vraag tot verlenging of aanvraag van een nieuwe milieuvergunning, de bepalingen van artikel 2.3.54, � 4 van het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing inroepen.\nIn voorkomend geval zal de persoon die om de verlenging of de nieuwe milieuvergunning verzoekt, in zijn aanvraag, het aantal parkeerplaatsen opgeven dat opnieuw moet worden aangewend voor de functies bepaald in artikel 2.3.52, � 3, punt 3�, van het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing.\nIn zover ze op toegestane parkeerplaatsen in toepassing van de voorgaande leden betrekking heeft, is de duur van de nieuwe vergunning niet beperkt in toepassing van � 3 van onderhavig artikel. \"."},{"id":"e8","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-97c4c86e8bb8712b1f6f278e","quote":"Art. 2.3.55. � 1. Er bestaat een jaarlijkse belasting, \" milieubelasting \" genoemd, verschuldigd door de houders van de milieuvergunningen die, bij een aanvraag tot verlenging krachtens artikel 62 van de verordening van 5 juni 1997 betreffende de milieuvergunningen of van een nieuwe vergunning voor een bestaande installatie die voordien toegestaan was overeenkomstig artikel 13ter, � 2 of � 3 van dezelfde ordonnantie, ervoor gekozen hebben ��n of meer overtollige parkeerplaatsen te behouden, alsook door de personen die dergelijke plaatsen zonder vergunning of in strijd met de voorwaarden van hun milieuvergunning behouden of ingericht hebben."},{"id":"e9","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-4f38ddc269d0f31c37a106d9","quote":"Het basisbedrag van de milieubelasting is vastgesteld op :\na) 450 euro voor de houders van een milieuvergunning bedoeld in artikel 2.3.54, � 1, 1� ;\nb) 350 euro voor de houders van een milieuvergunning bedoeld in artikel 2.3.54, � 1, 2� ;\nc) 250 euro voor de houders van een milieuvergunning bedoeld in artikel 2.3.54, � 1, 3�.\nDie basisbedragen worden jaarlijks, op 1 januari, aangepast aan het indexcijfer der consumptieprijzen van het Koninkrijk van de maand december van het voorafgaande jaar.\nDe milieubelasting voor het eerste volledige jaar waarin ��n of meer overtollige parkeerplaatsen behouden worden, is gelijk aan het basisbedrag vermenigvuldigd met het aantal overtollige parkeerplaatsen."},{"id":"e10","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-cc6b6b5e6ab53b9cbd7c32c8","quote":"(NOTA : Inwerkingtreding van art. 2.3.51 tot en met 2.3.61 en 2.5.1 vastgesteld op 05-02-2014, door BESL 2014-01-16/14, art. 13)"},{"id":"e11","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-8230b467ff4b6eb6a6b4466e","quote":"� 3. Artikelen 2.3.51 tot 2.3.62 en paragrafen 4 tot 9 van artikel 4.1.1 zijn slechts van toepassing op de aanvragen van milieuvergunning of -certificaat of op de aanvragen tot verlenging van vergunning waarvan de datum van het indieningsattest dat aan de aanvrager uitgereikt werd, na hun inwerkingtreding valt."}],"actor":{"text":"Holder of a Brussels environmental permit, running on the date CoBrACE arts. 2.3.53 and 2.3.54 entered into force, that allows parking spaces which are excess within the meaning of CoBrACE (for example the owner or operator of an office building's car park).","evidenceIds":["e1","e6"]},"action":{"text":"May at any time renounce all or part of the excess spaces by removing them, converting them into spaces made exclusively available to local residents (rent, sale or other exclusive right), or reassigning them to the other uses of CoBrACE art. 2.3.52 § 3, 4°; the renunciation is notified under art. 7bis of the permits ordinance.","evidenceIds":["e1","e2"]},"conditions":[{"text":"An 'excess parking space' is a parking space that exceeds the number allowed under CoBrACE arts. 2.3.53 and 2.3.54, including art. 2.3.54 § 4 (art. 2.3.51, 4°).","evidenceIds":["e6"]},{"text":"As long as the holder has not renounced, an extension keeping all permitted or excess spaces may be requested only on payment of the charge of CoBrACE art. 2.3.55.","evidenceIds":["e3"]},{"text":"At expiry, on the operator's request, the authority may issue a new environmental permit covering existing excess spaces against payment of the art. 2.3.55 charge; for the excess spaces the Government may limit the duration of that permit.","evidenceIds":["e4"]},{"text":"Without prejudice to art. 13ter § 2, the authority partly refuses the extension for the part of the permit concerning excess parking spaces (amendment to art. 62 § 6 of the permits ordinance).","evidenceIds":["e5"]},{"text":"The art. 2.3.55 charge is an annual 'environmental tax' owed by permit holders who, on an extension under art. 62 or a new permit under art. 13ter § 2 or § 3, chose to keep one or more excess parking spaces, and by persons who keep or lay out such spaces without a permit or against its conditions.","evidenceIds":["e8"]},{"text":"On the extension or new-permit application the holder may invoke the derogation of CoBrACE art. 2.3.54 § 4 and then states in the application the number of spaces to be reassigned to the functions of art. 2.3.52 § 3, 3°; for spaces allowed in that way the duration of the new permit is not limited under § 3.","evidenceIds":["e7"]}],"timing":[{"text":"The renunciation is definitive and irrevocable.","evidenceIds":["e2"]},{"text":"Per the Justel note, CoBrACE arts. 2.3.51 to 2.3.61 entered into force on 5 February 2014 (Government decree of 16 January 2014, art. 13); under art. 4.3.1 § 3 they and art. 4.1.1 §§ 4 to 9 apply only to permit, certificate or extension applications whose filing certificate is dated after that entry into force.","evidenceIds":["e10","e11"]}],"quantities":[{"text":"Base amount of the charge per excess space: 450 euro (permit holders of art. 2.3.54 § 1, 1°, zone A), 350 euro (2°, zone B), 250 euro (3°, zone C), indexed each 1 January; the first full year's charge is the base amount times the number of excess spaces.","evidenceIds":["e9"]}],"limitations":["Archived Justel consolidation of the Brussels Code of Air, Climate and Energy Management (CoBrACE, ordinance of 2 May 2013; SHA-256 3ecf26ae…), Dutch text with non-ASCII characters replaced by U+FFFD in the extraction. The quoted text is an amending provision (art. 4.1.1 of the Code) that inserted art. 13ter and amended arts. 18, 26, 37, 48 and 62 of the environmental-permits ordinance of 5 June 1997; the mechanical passage label 'Art. 13ter' follows the inserted text. Whether the inserted wording still stands in the consolidated permits ordinance on 9 December 2026, and any later amendment, was not verified.","CoBrACE arts. 2.3.51 to 2.3.59 and 4.3.1 § 3 are in the same archived source and were read for the second opinion (definition, charge and entry-into-force quotes added). Not covered here: the zone rules of art. 2.3.53, the numbers of allowed spaces in art. 2.3.54 §§ 1-3, the scope exclusions of art. 2.3.52 § 3 (housing, public car parks, craft, industry, logistics, shops, public-interest facilities, hotels, taxis and car sharing), the yearly 10% increase of art. 2.3.56 and the doubled charge of art. 2.3.59. Art. 7bis of the permits ordinance is not archived and was not read. Art. 2.3.56 names as debtors the holders of permits of art. 2.3.54 § 1, 1° and 2°, and from 1 January 2022 those of 3°.","Relevance to a construction company is indirect (a client's or own office car park). The amounts are the base amounts in the archived consolidation; the indexed amounts for a given year were not checked.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-eae1d8c0-5ea3-4b68-80d4-51dbde697270

- inputSha256: `56b8cadaaedfca4a7f7feb8924b25dee5e32604d9a2f7e039b4a27fb2c4f2b00`
- dependencyDigests: `{}`
- passages: brussels-roadworks-decree-2019-gazette-annexes/p-4a2ae72016dec3d3deb5df04 (context), brussels-roadworks-decree-2019-gazette-annexes/p-83fb80ef806ce6b35bc6a99f (cited), brussels-roadworks-decree-2019-gazette-annexes/p-a7f55fe594409945144b87ef (context), brussels-roadworks-decree-2019-gazette-annexes/p-29abf55df057efdf82a02a94 (context), brussels-roadworks-decree-2019-gazette-annexes/p-0c4d8ab0b61a42375adbc5ae (cited), brussels-roadworks-decree-2019-gazette-annexes/p-c9b1619366e665f504fdf46b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-eae1d8c0-5ea3-4b68-80d4-51dbde697270","kind":"obligation","title":"Brussels road-works decree of 4 April 2019, art. 8 (entry into force deferred by art. 49, par. 2, 2°, a)): the authority competent for road authorisations and concessions, parking permits, concessions and reservations, night-work authorisations, police orders limiting or banning traffic, supplementary traffic regulations and decisions imposing vehicle routes uploads those adopted after the decree's entry into force into the IT system (Osiris)","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-83fb80ef806ce6b35bc6a99f","quote":"L’autorité compétente pour adopter les décisions suivantes charge"},{"id":"e2","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-83fb80ef806ce6b35bc6a99f","quote":"dans le système informatique les décisions adoptées après l’entrée en"},{"id":"e3","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-83fb80ef806ce6b35bc6a99f","quote":"1° Les autorisations et les concessions de voirie;"},{"id":"e4","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-83fb80ef806ce6b35bc6a99f","quote":"2° Les permis et les concessions de stationnement;"},{"id":"e5","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-83fb80ef806ce6b35bc6a99f","quote":"3° Les réservations de stationnement;"},{"id":"e6","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-83fb80ef806ce6b35bc6a99f","quote":"4° Les autorisations de travail de nuit;"},{"id":"e7","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-83fb80ef806ce6b35bc6a99f","quote":"5° Les ordonnances de police limitant ou interdisant la circulation en"},{"id":"e8","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-83fb80ef806ce6b35bc6a99f","quote":"6° Les règlements complémentaires sur la circulation routière;"},{"id":"e9","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-83fb80ef806ce6b35bc6a99f","quote":"7° Toute décision imposant le respect d’itinéraires automobiles"},{"id":"e10","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-0c4d8ab0b61a42375adbc5ae","quote":"a) L’article 8, relatif aux autres décisions à charger dans le système"}],"actor":{"text":"Authority competent to adopt the listed decisions (the passage does not name the authorities).","evidenceIds":["e1"]},"action":{"text":"Upload the listed decisions adopted after the decree's entry into force into the IT system.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Decisions covered: road authorisations and concessions; parking permits, concessions and reservations; night-work authorisations; police orders on traffic; supplementary traffic regulations; decisions imposing vehicle routes.","evidenceIds":["e3","e4","e5","e6","e7","e8","e9"]}],"timing":[{"text":"Art. 8 enters into force on a date still to be set.","evidenceIds":["e10"]}],"limitations":["Research package rq-a4b295691c8d6d286db00a0294be2349. Source brussels-roadworks-decree-2019-gazette-annexes: Belgian Official Gazette of 29 April 2019, since 10 December 2026 an excerpt of that issue (PDF pages 220 to 266: the charging-points decree of 28 March 2019, the road-works decree and its annexes 1 to 6), extracted from PDF in two columns (French left, Dutch right, joined on one extracted line). The evidence was first read in the whole issue (SHA-256 b7257ce8…) and was rebound to the excerpt on 10 December 2026: new hash and passage IDs, same wording, every quote checked again as an exact substring. The Brussels government decree of 4 April 2019 executing the ordinance of 3 May 2018 on works on the public road is printed on Gazette pages 41246-41263. Quotes are fragments of the French column; the Dutch column on the same lines is the equally authentic Dutch text. The extraction renders m² as 'm_'.","A duty of authorities, not of contractors; it shows that parking reservations, night-work authorisations and police traffic orders are decisions separate from the site permit. Art. 8 is not in force (see the commencement limitation), so a contractor cannot assume those decisions are visible in Osiris.","Under art. 7, par. 2 (p-4a2ae72016dec3d3deb5df04, read as context), anyone may, after electronic identification, consult issued permits, art. 8 decisions, the annex 5 information and any diversions and signage plan once loaded.","The Justel consolidation archived as brussels-road-works-implementing-decree-2019-04-04 (French) shows the same wording without amendment markers; amendments after that archive, and the consolidated Dutch text, were not checked.","Commencement, checked on 10 December 2026: art. 49, § 2, 2°, of the decree leaves art. 8, Book II, title 4 (coordination of sites, arts. 16 to 18) and art. 33 to enter into force 'à une date à déterminer ultérieurement', and art. 49, § 1, 1°, does the same for Book II, title 4 of the ordinance of 3 May 2018. Justel's list of implementing decrees of the decree of 4 April 2019 (source brussels-road-works-implementing-decree-2019-04-04-implementing-decrees-list: only the three special-powers decrees 2020/002, 2020/034 and 2020/048 on the temporary permit regime) and of the ordinance (source brussels-public-road-works-ordinance-2018-implementing-decrees-list: eleven decrees, the newest of 18 June 2025, published 1 July 2025) name no decree that brings these provisions into force. On those lists, as read on 10 December 2026, arts. 8, 16 to 18 and 33 of the decree and the ordinance's coordination title are not in force. Both lists are secondary sources; a commencement decree published but not yet linked by Justel cannot be ruled out.","No executable rule. Empty collections do not imply that no conditions, exceptions, timing or quantities exist. Research proposition rejected by Opus; verify the original Gazette text in both languages, later amendments and the provisions of the ordinance it executes before any use."]}
```

## lk-f03a22f4-cc94-46ef-8a6a-8be3a7ccc4ca

- inputSha256: `9eb1705fab5c4ee249cfdb29cae3e8ba03eb5be8250e47ceb36e1603003bd229`
- dependencyDigests: `{}`
- passages: brugel-decision-136-2020-technical-regulations/p-3aea486a3745005299599731 (context), brugel-decision-136-2020-technical-regulations/p-1753b47c1b072a27fc279960 (cited), brugel-decision-136-2020-technical-regulations/p-0bd79669a8db37ab7e6a8e6d (context), brugel-decision-136-2020-technical-regulations/p-b97f29c7cdaa835d776bb630 (context), brugel-decision-136-2020-technical-regulations/p-eb6656c8c357debb11bf6978 (cited), brugel-decision-136-2020-technical-regulations/p-8fc55d20e3a7a37d78d755ce (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f03a22f4-cc94-46ef-8a6a-8be3a7ccc4ca","kind":"financial","title":"Brugel decision 136 of 17 June 2020, section 3: Brugel decides to modify the technical-regulation article on reductions for payment before the due date (or a payment plan) so that the reduction becomes a right for every user who meets the conditions, to ensure non-discriminatory treatment; the reduction rates are not yet written into the articles pending a revision of the off-contract and fraudulent consumption regimes","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brugel-decision-136-2020-technical-regulations","passageId":"p-1753b47c1b072a27fc279960","quote":"• Pour ce qui concerne la réduction pour paiement anticipé ou conclusion d’un\nplan de paiement :"},{"id":"e2","sourceId":"brugel-decision-136-2020-technical-regulations","passageId":"p-1753b47c1b072a27fc279960","quote":"BRUGEL considère tout à fait nécessaire de modifier cet article afin de rendre obligation\nle droit de réduction et ce afin d’assurer un traitement non discriminatoire à l’ensemble\ndes usagers qui se trouvent dans les conditions pour en bénéficier. Cette proposition de\nmodification sera intégrée dans la décision d’approbation."},{"id":"e3","sourceId":"brugel-decision-136-2020-technical-regulations","passageId":"p-1753b47c1b072a27fc279960","quote":"Néanmoins, les régimes de consommation hors\ncontrat ou frauduleuse doivent faire l’objet d’une révision importante. Si des modifications\ndevraient être intégrées, BRUGEL préfère les faire après la finalisation de cette révision."},{"id":"e4","sourceId":"brugel-decision-136-2020-technical-regulations","passageId":"p-eb6656c8c357debb11bf6978","quote":"– La possibilité de réduction pour paiement avant échéance."}],"actor":{"text":"Network users invoiced by Sibelga who qualify for the early-payment or payment-plan reduction; Brugel imposes the change.","evidenceIds":["e1","e2"]},"action":{"text":"The reduction for early payment becomes an obligation for the DSO towards every user meeting the conditions.","evidenceIds":["e2","e4"]},"conditions":[{"text":"Applies to users who meet the conditions for the reduction (conditions not stated in this source).","evidenceIds":["e2"]}],"exceptions":[{"text":"Reduction rates are not written into the articles yet; Brugel prefers to wait for the revision of the off-contract and fraudulent consumption regimes.","evidenceIds":["e3"]}],"limitations":["Brugel decision 136 of 17 June 2020 (PDF, SHA-256 c5fa3310…); the cover page shows the date as '17/06/20220', a typing error in the original for 17/06/2020. The decision reports Brugel's reasoning and approval; the amended articles of the technical regulations themselves are not in this source, and whether and how they were later changed was not verified as of 9 December 2026.","The context suggests the reduction concerns invoices for consumption off-contract or after fraud, but the article number, conditions and rates are not in this source. Decision 136 approves articles 3 and 12 only with 'peuvent faire' replaced by 'font'; that this is the change meant here is a plausible but unverified reading.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-fc4c7a16-e632-465a-811e-55c66c68f8df

- inputSha256: `0ccd53417cb77567a8e80f0d4d0f2efd5ae5f64fb3701655f1d0d1c1aeb18248`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-0955143360f760990bc1eb6a (cited), flemish-vlarel-2010/p-e9cb2c9e6e7c2f622b1e1738 (cited), flemish-vlarel-2010/p-b3fa8c505d49f9c73182ea88 (cited), flemish-vlarel-2010/p-91db95012c8ec3f0330593ff (context), flemish-vlarel-2010/p-47c859b0032be308bbe03f05 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-fc4c7a16-e632-465a-811e-55c66c68f8df","kind":"obligation","title":"VLAREL art. 45 (methods of recognised laboratories, wording from 23 January 2025): a recognised laboratory applies the compendium of its discipline — WAC for water laboratories, LUC for air laboratories, and CMA together with WAC for waste-material and soil-remediation laboratories — approved by ministerial decree; where a compendium has no method it applies, in this binding order, methods in Flemish legislation, NBN standards, CEN standards, ISO standards, or methods found suitable by the reference laboratory and the competent division","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-e9cb2c9e6e7c2f622b1e1738","versionStart":"2025-01-23","quote":"Het erkende laboratorium past voor de monsternemingen, beproevingen, metingen en analyses waarvoor het erkend is, de volgende methoden toe :"},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-e9cb2c9e6e7c2f622b1e1738","versionStart":"2025-01-23","quote":"1° een erkend laboratorium als vermeld in artikel 6, 5°, a) : het compendium voor de monsterneming, meting en analyse van water, afgekort WAC;"},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-e9cb2c9e6e7c2f622b1e1738","versionStart":"2025-01-23","quote":"2° een erkend laboratorium als vermeld in artikel 6, 5°, b) : het compendium voor de monsterneming, meting en analyse van lucht, afgekort LUC;"},{"id":"e4","sourceId":"flemish-vlarel-2010","passageId":"p-e9cb2c9e6e7c2f622b1e1738","versionStart":"2025-01-23","quote":"5° een erkend laboratorium als vermeld in artikel 6, 5°, e) en f) : het compendium voor de monsterneming en analyse in het kader van het Materialendecreet en het Bodemdecreet, afgekort CMA, en het WAC."},{"id":"e5","sourceId":"flemish-vlarel-2010","passageId":"p-e9cb2c9e6e7c2f622b1e1738","versionStart":"2025-01-23","quote":"Het compendium wordt op voorstel van de bevoegde afdeling goedgekeurd bij ministerieel besluit en de inhoudstafel wordt bij uittreksel bekendgemaakt in het Belgisch Staatsblad."},{"id":"e6","sourceId":"flemish-vlarel-2010","passageId":"p-b3fa8c505d49f9c73182ea88","versionStart":"2025-01-23","quote":"en waarvoor in de compendia, vermeld onder paragraaf 1, geen methoden opgenomen zijn, de volgende methoden toe :"},{"id":"e7","sourceId":"flemish-vlarel-2010","passageId":"p-b3fa8c505d49f9c73182ea88","versionStart":"2025-01-23","quote":"De volgorde, vermeld in het eerste lid, is bepalend."},{"id":"e8","sourceId":"flemish-vlarel-2010","passageId":"p-0955143360f760990bc1eb6a","versionStart":"2025-01-23","quote":"ART. 45. (vanaf 2025-01-23)"}],"actor":{"text":"A laboratory recognised under VLAREL art. 6, 5°, a), b), e) or f).","evidenceIds":["e1"]},"action":{"text":"Applies the compendium of its discipline: WAC (water), LUC (air), CMA and WAC (waste and other materials, soil remediation).","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Compendia are approved by ministerial decree on the competent division's proposal and their table of contents is published by extract in the Belgian Official Gazette.","evidenceIds":["e5"]},{"text":"Where a compendium contains no method, the laboratory applies other methods in a binding order of priority (Flemish legislation, NBN, CEN, ISO, then methods found suitable by the reference laboratory and the competent division).","evidenceIds":["e6","e7"]}],"timing":[{"text":"Wording in force from 23 January 2025.","evidenceIds":["e8"]}],"limitations":["Source: VLAREL (Flemish Government decree of 19 November 2010, Numac 2011035078), Codex Vlaanderen consolidated text archived on 9 December 2026 (SHA-256 a93b4ad3…8bb27f), plain text without version IDs; each article heading gives the start (and, where shown, the end) date of the archived wording. Amendments after the archive date and the authentic Belgian Official Gazette text were not checked.","The compendia (WAC, LUC, CMA) are not archived in this repository; which compendium method or standard applies to a given measurement (for example EN 17628 for IR-camera leak checks in lk-c50f66c2-0170-47fc-af45-e9555aa98701) follows from VLAREM II or the compendium itself.","Part B reading (recognitions a construction company hires or meets rather than holds): the duty rests on the recognised laboratory or expert, not on the company that hires it. Flie may record the name, recognition number and report the company enters and show the company's own unvalidated entry, but must not mark a laboratory or expert as recognised, compliant or suitable on that basis.","Research proposition rejected by Fable against the saved texts, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, that a laboratory or expert is recognised, nor that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-6a99fa788cb4d2418dfb6fcd (context by lk-06e60156-3f1a-4bd5-ad5b-ccb2483a0d1c)

```text
Signatures
Bruxelles, le 4 avril 2019.
Le Ministre du Gouvernement de la R�gion de Bruxelles-Capitale charg� de l'Economie,
D. GOSUIN
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-25428e904880ffac285b217c (cited by lk-06e60156-3f1a-4bd5-ad5b-ccb2483a0d1c)

```text
Pr�ambule
Le Ministre du Gouvernement de la R�gion de Bruxelles-Capitale charg� de l'Economie,
Vu la loi sp�ciale du 12 janvier 1989 relative aux Institutions bruxelloises, l'article 40, � 1er ;
Vu l'ordonnance du 3 mai 2018 relative aux chantiers en voirie publique, les articles 84 � 86 ;
Vu l'arr�t� du Gouvernement de la R�gion de Bruxelles-Capitale du 18 juillet 2000 portant r�glement de son fonctionnement et r�glant la signature des actes du Gouvernement, les articles 5, 8�, et 10 ;
Vu l'arr�t� du Gouvernement de la R�gion de Bruxelles-Capitale du 14 f�vrier 2019 relatif � l'indemnisation forfaitaire des commerces impact�s par un chantier en voirie publique ;
Consid�rant l'ordonnance organique du 23 f�vrier 2006 portant les dispositions applicables au budget, � la comptabilit� et au contr�le ;
Consid�rant l'arr�t� du Gouvernement de la R�gion de Bruxelles-Capitale du 25 mars 1999 relatif aux d�l�gations de signature en mati�res financi�res accord�es aux fonctionnaires g�n�raux du Minist�re de la R�gion de Bruxelles-Capitale ;
Consid�rant l'arr�t� du Gouvernement de la R�gion de Bruxelles-Capitale du 13 juillet 2006 relatif au contr�le administratif et budg�taire ainsi qu'� l'�tablissement du budget ;
Consid�rant l'arr�t� du Gouvernement de la R�gion de Bruxelles-Capitale du 19 octobre 2006 portant sur les acteurs financiers ;
Consid�rant l'arr�t� du Gouvernement de la R�gion de Bruxelles-Capitale du 21 mars 2018 portant le statut administratif et p�cuniaire des agents du Minist�re de la R�gion de Bruxelles-Capitale, les articles 23 et 24 ;
Consid�rant que les Ministres du Gouvernement de la R�gion de Bruxelles-Capitale peuvent d�l�guer aux fonctionnaires g�n�raux du Service public r�gional de Bruxelles certaines de leurs comp�tences ;
Consid�rant que le Ministre peut autoriser les fonctionnaires g�n�raux, pour autant qu'il en donne connaissance, � d�l�guer ces comp�tences et � les laisser sous-d�l�guer aux agents statutaires et contractuels soumis � son autorit� hi�rarchique ;
Consid�rant que pour remplir la mission de mani�re efficace, dynamique et orient�e vers le client, la d�l�gation de d�cision et de signature sur le plan op�rationnel aux fonctionnaires g�n�raux est indispensable ;
Consid�rant que pour les m�mes raisons, il est indiqu� aux fonctionnaires g�n�raux de sous-d�l�guer leurs comp�tences, jusqu'au niveau le plus fonctionnel ;
Consid�rant que les d�cisions d�l�gu�es doivent toujours �tre prises dans les limites et le respect des conditions et des modalit�s fix�es dans la r�glementation aff�rente, arr�t�e par le Gouvernement de la R�gion de Bruxelles-Capitale,
Arr�te :
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-836b329444c6108bb751674c (context by lk-06e60156-3f1a-4bd5-ad5b-ccb2483a0d1c)

```text
Liens
https://www.ejustice.just.fgov.be/eli/arrete/2019/04/04/2021041400/justel Copier le lien
Image de la publication officielle
PDF version consolid�e
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-6c8fe7553485afb497c37a37 (cited by lk-06e60156-3f1a-4bd5-ad5b-ccb2483a0d1c)

```text
Art. 2. Pour l'application du pr�sent arr�t�, l'on entend par :
1� " le Directeur g�n�ral " : le Directeur g�n�ral de Bruxelles Economie et Emploi du Service public r�gional de Bruxelles ;
2� " l'ordonnance du 3 mai 2018 " : l'ordonnance du 3 mai 2018 relative aux chantiers en voirie publique ;
3� " l'arr�t� du 25 mars 1999 " : l'arr�t� du Gouvernement de la R�gion de Bruxelles-Capitale du 25 mars 1999 relatif aux d�l�gations de signature en mati�res financi�res accord�es aux fonctionnaires g�n�raux du Minist�re de la R�gion de Bruxelles-Capitale ;
4� " l'arr�t� du 14 f�vrier 2019 " : l'arr�t� du Gouvernement de la R�gion de Bruxelles-Capitale du 14 f�vrier 2019 relatif � l'indemnisation forfaitaire des commerces impact�s par un chantier en voirie publique.
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-2ab4bbef3a0bc34d9536efa4 (cited by lk-06e60156-3f1a-4bd5-ad5b-ccb2483a0d1c)

```text
Art. 3. Pour la d�cision d'octroi ou de refus des aides en ex�cution et en application des articles 84 � 86 l'ordonnance du 3 mai 2018 et de l'arr�t� du 14 f�vrier 2019, ainsi que pour la correspondance relative � ces op�rations, d�l�gation de comp�tences et de signatures est accord�e au Directeur g�n�ral.
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-757c592bf15353b75c1f9f09 (cited by lk-06e60156-3f1a-4bd5-ad5b-ccb2483a0d1c)

```text
Art. 4. Pour l'engagement et la liquidation des cr�dits affect�s � l'ex�cution et � l'application des articles 84 � 86 de l'ordonnance du 3 mai 2018 et de l'arr�t� du 14 f�vrier 2019, ainsi que pour la correspondance relative � ces op�rations, d�l�gation de comp�tences et de signatures est accord�e au Directeur g�n�ral, sans limitation de montant.
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-470e225771e99474dc5ffa15 (context by lk-06e60156-3f1a-4bd5-ad5b-ccb2483a0d1c)

```text
Article 1er. Le pr�sent arr�t� s'applique � Bruxelles Economie et Emploi du Service public r�gional de Bruxelles, charg� de l'ex�cution des comp�tences relatives � l'�conomie, vis�e par l'article 6, � 1er, VI, tels que modifi� � ce jour.
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-e8f1d06b6d9570c3fbbf0afa (context by lk-06e60156-3f1a-4bd5-ad5b-ccb2483a0d1c)

```text
Art. 13. Le pr�sent arr�t� est communiqu� au Ministre ayant les Finances et le Budget dans ses attributions, ainsi qu'au Ministre ayant la Fonction publique dans ses attributions, et � la Cour des Comptes.
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-c6ee3ae67817e82cdcc296f0 (cited by lk-06e60156-3f1a-4bd5-ad5b-ccb2483a0d1c)

```text
Art. 14. Le pr�sent arr�t� entre en vigueur le 4 avril 2019.
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-0751ae05edb8f84ad187c0db (context by lk-06e60156-3f1a-4bd5-ad5b-ccb2483a0d1c)

```text
Art. 11. Le Directeur g�n�ral peut d�l�guer tout ou partie des comp�tences qui lui ont �t� d�l�gu�es par le pr�sent arr�t�, et ce, conform�ment aux dispositions de l'arr�t� du 25 mars 1999.
La d�l�gation a lieu par le biais d'un acte �crit que le Directeur g�n�ral communique sans d�lai au Ministre ayant l'Economie dans ses attributions ainsi qu'au Ministre ayant les Finances et le Budget dans ses attributions, au Ministre ayant la Fonction publique dans ses attributions et � la Cour des Comptes.
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-fe2aa46caee05496187bbdf7 (cited by lk-06e60156-3f1a-4bd5-ad5b-ccb2483a0d1c)

```text
Art. 12. Les comp�tences d�l�gu�es vis�es par le pr�sent arr�t� sont accord�es sous r�serve du droit d'�vocation du Ministre ayant l'Economie dans ses attributions.
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-38e1f34dccaab145f18c3283 (cited by lk-06e60156-3f1a-4bd5-ad5b-ccb2483a0d1c)

```text
Art. 5. Pour les refus de demandes en obtention ou en liquidation des aides motiv�s par leur irrecevabilit� ou non-fond� en vertu des articles 84 � 86 de l'ordonnance du 3 mai 2018 et de l'arr�t� du 14 f�vrier 2019, ainsi que pour la correspondance relative � ces op�rations, d�l�gation de comp�tences et de signatures est accord�e au Directeur g�n�ral, sans limitation de montant.
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-1d1b5280e369e0b2e0b13704 (cited by lk-06e60156-3f1a-4bd5-ad5b-ccb2483a0d1c)

```text
Art. 6. Pour la confirmation des infractions ainsi que pour la d�termination des modalit�s de contr�le et les conditions de restitutions des aides vis�es par les articles 84 � 86 de l'ordonnance du 3 mai 2018 et de l'arr�t� du 14 f�vrier 2019, ainsi que pour la correspondance relative � ces op�rations, d�l�gation de comp�tences et de signatures est accord�e au Directeur g�n�ral, sans limitation de montant.
On entend par confirmation de l'infraction, la d�cision du Directeur g�n�ral par laquelle l'existence d'une infraction est reconnue.
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-1bf95df9c7645498b0f1d041 (cited by lk-06e60156-3f1a-4bd5-ad5b-ccb2483a0d1c)

```text
Art. 7. Pour l'ex�cution de la restitution des aides vis�es � l'article 6, ainsi que pour la correspondance relative � ces op�rations, d�l�gation de comp�tences et de signature est accord�e au Directeur g�n�ral, sans limitation de montant.
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-61e0b2fe9401e92b4d4c3984 (cited by lk-06e60156-3f1a-4bd5-ad5b-ccb2483a0d1c)

```text
Art. 8. Les d�l�gations accord�es par le pr�sent arr�t� au Directeur g�n�ral sont �galement accord�es � l'agent charg� de la suppl�ance de la fonction du titulaire ou qui le remplace en cas d'absence temporaire ou d'emp�chement, et ce, conform�ment aux dispositions de l'article 7 de l'arr�t� du 25 mars 1999.
En cas d'absence temporaire ou d'emp�chement, l'agent concern� indique au-dessus de la mention de son grade et de sa signature, la formule " pour le Directeur g�n�ral, absent ".
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-1b75a4eea255ee87f4f2f51e (cited by lk-06e60156-3f1a-4bd5-ad5b-ccb2483a0d1c)

```text
Art. 9. Lorsque le Directeur g�n�ral utilise les comp�tences d�l�gu�es par le pr�sent arr�t�, il fait pr�c�der la mention de son grade et sa signature de la formule " Au nom du Ministre ".
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-1df1cf17a6d90d8a1cdb4b28 (cited by lk-06e60156-3f1a-4bd5-ad5b-ccb2483a0d1c)

```text
Art. 10. Les comp�tences d�l�gu�es par le pr�sent arr�t� le sont �galement � tous les chefs hi�rarchiques du Directeur g�n�ral.
```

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

### flemish-vlarel-2010 p-91db95012c8ec3f0330593ff (cited by lk-87b6d2f8-922e-425d-a848-492856161abf, lk-fc4c7a16-e632-465a-811e-55c66c68f8df)

```text
ART. 53/3. (vanaf 2025-01-23)
```

### flemish-vlarel-2010 p-b6f058103c3f2bbe9f2f64e5 (cited by lk-87b6d2f8-922e-425d-a848-492856161abf)

```text
§ 1. De erkende bodemsaneringsdeskundige, vermeld in artikel 6, 6° :
1° ziet erop toe dat alle monsters die genomen zijn in het kader van het Bodemdecreet, geanalyseerd worden overeenkomstig het CMA en het WAC, door een laboratorium als vermeld in artikel 6, 5°, f);
2° voert het veldwerk uit of ziet erop toe dat het veldwerk wordt uitgevoerd overeenkomstig het CMA en het WAC;
3° deelt op eenvoudig verzoek onmiddellijk aan de afdeling, bevoegd voor bodembeheer, mee waar veldwerk in het kader van het Bodemdecreet en de uitvoeringsbesluiten ervan wordt gepland in de periode die is aangegeven in het verzoek van de afdeling, bevoegd voor bodembeheer;
4° voert de taken, vermeld in artikel 6, 6°, uit in overeenstemming met de standaardprocedures of de codes van goede praktijk, vermeld in het Bodemdecreet en de uitvoeringsbesluiten ervan;
5° houdt een klachtenregister bij dat ter inzage ligt voor de toezichthoudende overheid;
6° beschikt zelf over een model voor risicoanalyse van bodemverontreiniging dat aanvaard wordt door de afdeling, bevoegd voor bodembeheer, als het om een bodemsaneringsdeskundige van type 2 gaat;
7° ...
8° beschikt over een kwaliteitshandboek, en past de inhoud ervan toe bij de uitvoering van taken in het kader van het Bodemdecreet en de uitvoeringsbesluiten ervan. Het kwaliteitshandboek wordt opgesteld conform een code van goede praktijk. Het kwaliteitshandboek bevat ook de omschrijving van de taken van de kwaliteitsverantwoordelijke, vermeld in artikel 25/1, 5°, en artikel 25/2, 12°.
De kwaliteitsverantwoordelijke heeft minstens de volgende taken bij de bodemsaneringsdeskundige:
a) optreden als algemeen aanspreekpunt over de kwaliteit van de uitvoering van de taken van de bodemsaneringsdeskundige in het kader van het Bodemdecreet en de uitvoeringsbesluiten;
b) uitvoeren van interne kwaliteitscontroles;
c) opvolgen van relevante wetgeving;
d) opvolgen van audits;
e) opvolgen en inventariseren van klachten;
9° schoolt zich of de personen die bij hem in dienst zijn, permanent bij wat betreft het milieucompartiment bodem, inclusief milieutechnologie en milieuwetgeving in verband met bodem, door cursussen, seminaries, studiedagen en dergelijke te volgen. De duur van de bijscholing van de bodemsaneringsdeskundige per kalenderjaar is als volgt :
a) in geval van een bodemsaneringsdeskundige van type 1 : de duur van de bijscholing bedraagt minstens 7,5 uur per persoon die voor de bodemsaneringsdeskundige beschikt over een handtekeningsbevoegdheid module 1 of 2. Als er meer dan twee personen beschikken over de voormelde handtekeningsbevoegdheid voor de bodemsaneringsdeskundige, is voldaan aan de bijscholingsvereiste als de totale duur van de bijscholing minstens 15 uur bedraagt;
b) in geval van een bodemsaneringsdeskundige van type 2 : de duur van de bijscholing bedraagt minstens 7,5 uur per persoon die voor de bodemsaneringsdeskundige beschikt over een handtekeningsbevoegdheid module 1 of 2, met een minimum van 20 uur als de totale duur van de bijscholing. Als er meer dan acht personen beschikken over de voormelde handtekeningsbevoegdheid voor de bodemsaneringsdeskundige, is voldaan aan de bijscholingsvereiste als de totale duur van de bijscholing minstens 60 uur bedraagt.
10° beschikt over :
a) als het gaat om een bodemsaneringsdeskundige van type 1 : minstens één persoon met een individuele handtekeningsbevoegdheid als vermeld in artikel 53/4, § 2, eerste lid;
```

### flemish-vlarel-2010 p-b14491bafda3391d2d3bff9a (cited by lk-87b6d2f8-922e-425d-a848-492856161abf)

```text
b) als het gaat om een bodemsaneringsdeskundige van type 2 : minstens één persoon met een individuele handtekeningsbevoegdheid als vermeld in artikel 53/4, § 2, tweede lid;
11° zorgt ervoor dat het personeel dat de werken in het kader van de erkenning uitvoert, over het meest geschikte materiaal beschikt dat in goede staat is, voldoet aan alle reglementaire eisen en dat noodzakelijk is voor de uitvoering van de bemonstering van het vaste deel van de aarde en van het grondwater;
12° zorgt ervoor dat het personeel dat het veldwerk in het kader van de erkenning uitvoert, opgeleid is om monsters te nemen en veldmetingen uit te voeren;
13° voert de auditverplichtingen, opgelegd bij of krachtens artikel 8bis van het Bodemdecreet, uit.
```

### flemish-vlarel-2010 p-8df62ed7174100cace2313f2 (cited by lk-87b6d2f8-922e-425d-a848-492856161abf)

```text
§ 2. De erkende bodemsaneringsdeskundige van type 2 beschikt bovendien over een mathematisch grondwatermodel dat aanvaard wordt door de afdeling, bevoegd voor bodembeheer.
```

### flemish-vlarel-2010 p-117649a370696673d14a956e (context by lk-87b6d2f8-922e-425d-a848-492856161abf)

```text
ART. 53/5. (vanaf 2025-01-23)
```

### flemish-vlarel-2010 p-b3fa8c505d49f9c73182ea88 (cited by lk-87b6d2f8-922e-425d-a848-492856161abf, lk-fc4c7a16-e632-465a-811e-55c66c68f8df)

```text
§ 2. Het erkende laboratorium past voor de monsternemingen, beproevingen, metingen en analyses waarvoor het erkend is, en waarvoor in de compendia, vermeld onder paragraaf 1, geen methoden opgenomen zijn, de volgende methoden toe :
1° de methoden, vermeld in de toepasselijke bepalingen in de wetten, decreten en besluiten die van toepassing zijn in het Vlaamse Gewest;
2° de methoden, vermeld in Belgische normen die uitgegeven zijn door het NBN;
3° de methoden, vermeld in normen die uitgegeven zijn door het Comité Européen de Normalisation (CEN);
4° de methoden, vermeld in normen die uitgegeven zijn door de International Organisation for Standardization (ISO);
5° de methoden van een in die materie onderlegde instelling of erkend laboratorium, die door het referentielaboratorium van het Vlaamse Gewest en de bevoegde afdeling geschikt bevonden zijn.
De volgorde, vermeld in het eerste lid, is bepalend. De minister kan de methoden als vermeld in punt 3° en 4° bepalen.
```

### flemish-vlarel-2010 p-1af57f3051fc717d3181d90c (context by lk-a0a759a6-0755-47bd-8239-9e98f5d5527b)

```text
§ 1. Alle gegevens van de monsternemingen, metingen, beproevingen en analyses die nuttig kunnen zijn, worden bijgehouden en blijven op dusdanige wijze bewaard dat een controle mogelijk is, zowel op het verloop van de verrichtingen als op de wijze waarop de resultaten verkregen zijn. Die gegevens blijven gedurende ten minste drie jaar bewaard en worden ter beschikking gehouden van de bevoegde afdeling en het referentielaboratorium van het Vlaamse Gewest.
```

### flemish-vlarel-2010 p-82bf3045af04f4191d993bec (cited by lk-a0a759a6-0755-47bd-8239-9e98f5d5527b)

```text
§ 2. Het erkende laboratorium stelt over de uitgevoerde monsternemingen, metingen, beproevingen en analyses telkens een verslag op dat op zijn minst de volgende gegevens bevat :
1° de naam en hoedanigheid van de persoon die de monsters genomen heeft, de volledige identificatie van de monsters en de datum van de monsterneming;
2° het resultaat van de uitgevoerde monsternemingen, metingen, beproevingen en analyses, met vermelding van de gebruikte methode, de meet- en analyseomstandigheden en, in voorkomend geval, de afwijkingen van de monsternemingsmethode, de meet- en analysemethode en de reden daarvoor.
Als een erkend laboratorium als vermeld in artikel 6, 5°, e) of f), analyses heeft uitbesteed aan andere erkende laboratoria, vermeldt het analyseverslag dat wordt opgesteld door het erkende laboratorium, waaraan de desbetreffende parameters zijn uitbesteed, de gebruikte methoden en de gedetailleerde verwijzing naar het monster. Dat analyseverslag wordt gevoegd bij het analyseverslag van de parameters die niet zijn uitbesteed.
```

### flemish-vlarel-2010 p-62e70ce8eec9ecdae4d5dcd8 (context by lk-a0a759a6-0755-47bd-8239-9e98f5d5527b)

```text
ART. 51. (vanaf 2016-09-05)
Het erkende laboratorium moet beschikken over :
1° procedures die garanderen dat directie en personeel gevrijwaard zijn van ongepaste interne en externe commerciële, financiële en andere verplichtingen en invloeden die de kwaliteit van hun werk nadelig kunnen beïnvloeden;
2° beleid en procedures die betrokkenheid uitsluiten bij activiteiten die het vertrouwen in zijn bekwaamheid, onpartijdigheid, oordeelkundigheid of operationele integriteit zouden kunnen schaden.
Indien de objectiviteit en onafhankelijkheid door het erkende laboratorium niet kunnen gegarandeerd worden, mag de erkenning niet gebruikt worden.
```

### flemish-vlarel-2010 p-c2027af0c9b7a886dbcdf122 (cited by lk-a0a759a6-0755-47bd-8239-9e98f5d5527b)

```text
ART. 53. (vanaf 2016-09-05)
Het erkende laboratorium voert de opdrachten met betrekking tot de erkenning zelf uit, tenzij in een van de volgende gevallen :
1° bij tijdelijke en onvoorziene omstandigheden, waarbij de opdracht uitbesteed wordt aan een laboratorium dat erkend is voor het pakket inzake de uitvoering van de opdracht;
2° als een erkend laboratorium als vermeld in artikel 6, 5°, e) of f), gebruikmaakt van de mogelijkheid, vermeld in artikel 25, vierde lid;
3° bij monsterneming inzake een erkend laboratorium als vermeld in artikel 6, 5°, a), c), d) en e) waarbij de opdracht uitbesteed wordt aan een derde die niet erkend is voor de betreffende monsterneming;
4° bij dataverwerking waarbij de opdracht uitbesteed wordt aan een derde die niet erkend is voor de betreffende meting, beproeving of analyse en mits voorafgaande goedkeuring door de bevoegde afdeling.
Voor de gevallen, vermeld in punt 1° en 2°, moet het erkende laboratorium dat de opdracht uitbesteedt, kunnen aantonen dat dit besluit voor de desbetreffende uitbesteding nageleefd wordt. Het erkende laboratorium dat de opdracht uitbesteedt, is verantwoordelijk voor de correcte overdracht van de monsters naar of vanuit het andere erkende laboratorium en voor de rapportage, inclusief de correcte vermelding in het verslag van de resultaten en gegevens, verstrekt door het andere erkende laboratorium. Het erkende laboratorium dat de opdracht uitvoert, is voor het overige deel van de opdracht verantwoordelijk. De uitbesteding moet vermeld worden op de verslagen en andere documenten die afgeleverd worden door het erkende laboratorium dat de opdracht uitbesteed heeft.
Voor de gevallen, vermeld in punt 3° en 4°, is het erkende laboratorium verantwoordelijk voor de correcte uitvoering van de gehele opdracht. Het erkende laboratorium moet kunnen aantonen dat dit besluit voor de desbetreffende uitbesteding nageleefd wordt.
```

### flemish-vlarel-2010 p-98d55ec38f3f2e31a3b01215 (context by lk-a0a759a6-0755-47bd-8239-9e98f5d5527b)

```text
ART 53/8. (vanaf 2016-09-05)
Het erkende bedrijf voor brandbeveiligingsapparatuur, vermeld in artikel 6, 7°, c) :
1° zorgt ervoor dat de erkenningsplichtige werkzaamheden aan stationaire brandbeveiligingsapparatuur met gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen uitgevoerd worden door personeel dat beschikt over een erkenning als technicus voor brandbeveiligingsapparatuur als vermeld in artikel 32, § 2, eerste lid, 8° ;
2° bezorgt een afschrift van de volgende registraties aan de eigenaar of beheerder van de brandbeveiligingsapparatuur die gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen bevat :
a) bij de initiële installatie of een aanpassing van de brandbeveiligingsapparatuur waardoor de nominale inhoud aan blusmiddel of het type blusmiddel wijzigt :
1) de nominale inhoud, uitgedrukt in metrische eenheid, en, in geval van gefluoreerde broeikasgassen, eveneens in ton CO2-equivalent;
2) het type blusmiddel;
3) indien bij de installatie gerecycleerde of geregenereerde gefluoreerde broeikasgassen gebruikt worden : de vermelding hiervan en de naam en het adres van het recyclage- of regeneratiebedrijf;
4) de voor- en achternaam en het erkenningsnummer van de technicus voor brandbeveiligingsapparatuur die de initiële installatie of de aanpassing uitgevoerd heeft;
5) de naam en het erkenningsnummer van het bedrijf voor brandbeveiligingsapparatuur waar de technicus werkt;
b) als gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen werden bijgevuld of afgetapt :
1) het type blusmiddel;
2) de hoeveelheid, uitgedrukt in metrische eenheid;
3) de datum van bijvulling of aftapping;
4) de reden van bijvulling of aftapping;
5) de voor- en achternaam en het erkenningsnummer van de technicus voor brandbeveiligingsapparatuur die de bijvulling of aftapping uitgevoerd heeft;
6) als dat van toepassing is : de naam en het erkenningsnummer van het bedrijf voor brandbeveiligingsapparatuur waar de technicus werkt;
c) als lekkagecontroles als vermeld in artikel 4 van verordening nr. 517/2014 of artikel 23 van verordening nr. 1005/2009 uitgevoerd worden :
1) de datum van de lekkagecontrole;
2) een beschrijving en de resultaten van de uitgevoerde controles;
```

### flemish-vlarel-2010 p-f92605f6a45319d2a2a29260 (context by lk-a0a759a6-0755-47bd-8239-9e98f5d5527b)

```text
ART 53/9. (vanaf 2021-01-01)
De erkende keuringsinstelling, vermeld in artikel 6, 8° :
1° is geaccrediteerd als keuringsinstelling van het type A op basis van de criteria van de norm ISO/IEC 17020 voor de keuring, vermeld in artikel 25/4, 4°, of behaalt die accreditatie binnen een termijn van een jaar, te rekenen vanaf de dag nadat de erkenning verkregen is;
2° wijst een of meer keurders aan die beschikken over een erkenning als koeltechnicus als vermeld in artikel 32, § 2, eerste lid, 7°, van categorie I of die over minstens drie jaar praktijkervaring in de koelsector beschikken;
3° reikt binnen een maand nadat een bedrijf met goed gevolg gekeurd werd als vermeld in artikel 25/4, 4°, een certificaat uit. Het certificaat bevat minstens de gegevens, vermeld in bijlage 24, die bij dit besluit is gevoegd. Voor de opmaak van het certificaat volgt de keuringsinstelling de instructies van de bevoegde afdeling. Het model van het certificaat wordt ter goedkeuring voorgelegd aan de de bevoegde afdeling. Een kopie van het uitgereikte certificaat wordt bezorgd aan de bevoegde afdeling;
4° bezorgt maandelijks aan de bevoegde afdeling, een overzicht van de bedrijven die met gunstig gevolg gekeurd zijn. Dat overzicht bevat minstens de gegevens, vermeld in bijlage 22, die bij dit besluit is gevoegd;
5° behandelt en onderzoekt klachten, ingediend door de bevoegde afdeling;
6° moet, als daarom wordt verzocht door de bevoegde afdeling personeelsleden de mogelijkheid bieden om de keuring bij te wonen;
7° bewaart de keuringsrapporten minstens vijf jaar.
```

### flemish-vlarel-2010 p-a2159a9688e74fe7b131d156 (cited by lk-a0a759a6-0755-47bd-8239-9e98f5d5527b)

```text
ART. 25. (vanaf 2021-07-10)
De hierna vermelde bijzondere erkenningsvoorwaarden gelden voor een laboratorium als vermeld in artikel 6, 5° :
1° voor de aangevraagde pakketten over een gunstige beoordeling van het referentielaboratorium van het Vlaamse Gewest beschikken, gegeven op basis van de evaluatie van beproevingen, monsternemingen, metingen en analyses op typemonsters van referentiestalen of reële stalen die door een referentielaboratorium ter beschikking gesteld zijn en die door de aanvrager uitgevoerd zijn, of op basis van de evaluatie van een technische proef. De beproevingen, monsternemingen, metingen en analyses op typemonsters van referentiestalen of reële stalen of de technische proef zijn uitgevoerd volgens de methoden, vermeld in artikel 45. Een gedeelte van een pakket of een volledig pakket wordt beoordeeld :
a) in geval van een ringtest op basis van de evaluatie van de criteria, vermeld in bijlage 10, hoofdstuk 1, die bij dit besluit is gevoegd. Alleen de resultaten van ringtesten die georganiseerd zijn conform de voorwaarden, vermeld in bijlage 10/1, die bij dit besluit is gevoegd, komen in aanmerking voor evaluatie;
b) in geval van een technische proef op basis van de evaluatie van de criteria, vermeld in bijlage 10, hoofdstuk 2, die bij dit besluit is gevoegd;
2° voor ten minste één parameter per discipline waarvoor het laboratorium de erkenning aanvraagt, over een ISO/IEC 17025-accreditatie beschikken voor de te volgen methoden, vermeld in artikel 45. Als het laboratorium over een ISO/IEC 17025-accreditatie beschikt voor een parameter waarvoor het al een erkenning heeft verkregen en die deel uitmaakt van dezelfde discipline als de parameter waarvoor het de erkenning aanvraagt, wordt deze erkenningsvoorwaarde als vervuld beschouwd;
3° voor de overige parameters die het voorwerp uitmaken van de erkenningsaanvraag, beschikken over :
a) hetzij een ISO/IEC 17025-accreditatie voor de te volgen methoden, vermeld in artikel 45;
b) hetzij een gunstige beoordeling van het referentielaboratorium van het Vlaamse Gewest over de toepassing van ISO/IEC 17025 voor de te volgen methoden, vermeld in artikel 45.
In de volgende gevallen is het laboratorium vrijgesteld van de erkenningsvoorwaarde, vermeld in het eerste lid, 2° en 3°, a), op voorwaarde dat het beschikt over een gunstige beoordeling van het referentielaboratorium van het Vlaamse Gewest over de toepassing van ISO/IEC 17025 voor de te volgen methoden, vermeld in artikel 45 :
1° een laboratorium als vermeld in artikel 6, 5°, a), dat alleen erkend wil worden voor het pakket W.1, vermeld in bijlage 3, 1°, die bij dit besluit is gevoegd;
2° een laboratorium als vermeld in artikel 6, 5°, b), dat alleen erkend wil worden voor het pakket L.11.1, L.11.2, L.11.3 of L.18, vermeld in bijlage 3, 2°, die bij dit besluit is gevoegd;
3° een laboratorium als vermeld in artikel 6, 5°, d), dat alleen erkend wil worden voor het pakket M-M1, M-M3, M-M5 of M-M6, vermeld in bijlage 3, 4°, die bij dit besluit is gevoegd;
4° een laboratorium als vermeld in artikel 6, 5°, e), dat alleen erkend wil worden voor het pakket MA.1, MA.2, MA.3, MA.4, MA.5, MA.6, MA.7.1 of MA.7.2, vermeld in bijlage 3, 5°, die bij dit besluit is gevoegd.
De gunstige beoordeling, vermeld in het eerste lid, 1°, en 3°, b), en het tweede lid, mag niet ouder zijn dan één jaar, voorafgaand aan de datum van de indiening van de volledige erkenningsaanvraag.
Een laboratorium als vermeld in artikel 6, 5°, e) en f), kan maximaal 10 % van de parameters van een pakket uitbesteden aan andere laboratoria, op voorwaarde dat het pakket tien of meer parameters bevat. De laboratoria waaraan de parameters worden uitbesteed, moeten erkend zijn voor de analyse van de desbetreffende parameters en moeten de analyses zelf uitvoeren.
```

### flemish-vlarel-2010 p-b836f64f4ab9dda3c95104f4 (context by lk-a0a759a6-0755-47bd-8239-9e98f5d5527b)

```text
ART. 48. (vanaf 2021-07-10)
Het erkende laboratorium beschikt voor ten minste één parameter per discipline waarvoor het erkend is, over een ISO/IEC 17025-accreditatie met betrekking tot de te volgen methoden, vermeld in artikel 45. Voor de overige parameters waarvoor het laboratorium erkend is, wordt ISO/IEC 17025 met betrekking tot de te volgen methoden, vermeld in artikel 45, toegepast.
In de volgende gevallen is het laboratorium vrijgesteld van de gebruikseis, vermeld in het eerste lid, op voorwaarde dat het ISO/IEC 17025 met betrekking tot de te volgen methoden, vermeld in artikel 45, toepast :
1° een laboratorium als vermeld in artikel 6, 5°, a), dat alleen erkend is voor het pakket W.1, vermeld in bijlage 3, 1°, die bij dit besluit is gevoegd;
2° een laboratorium als vermeld in artikel 6, 5°, b), dat alleen erkend is voor het pakket L.11.1, L.11.2, L.11.3 of L.18, vermeld in bijlage 3, 2°, die bij dit besluit is gevoegd;
3° een laboratorium als vermeld in artikel 6, 5°, d), dat alleen erkend is voor het pakket M-M1, M-M3, M-M5 of M-M6, vermeld in bijlage 3, 4°, die bij dit besluit is gevoegd;
4° een laboratorium als vermeld in artikel 6, 5°, e), dat alleen erkend is voor het pakket MA.1, MA.2, MA.3, MA.4, MA.5, MA.6, MA.7.1 of MA.7.2, vermeld in bijlage 3, 5°, die bij dit besluit is gevoegd.
```

### brussels-air-climate-energy-code-2013 p-008d2d314f2a415b4a60c865 (context by lk-a6449655-17d4-4c76-9724-d23dda17df94)

```text
Art. 2.5.6.� 1. De Regering voert een certificeringssysteem in voor installateurs HE voor kleine installaties.
� 2. Het certificeringssysteem is op de volgende principes gebaseerd :
1� Er bestaan verschillende categorie�n certificeringen. Die categorie�n hebben ten minste betrekking op installateurs van ketels en kachels op biomassa, fotovolta�sche zonne- of thermische systemen, [1 ondiepe geothermische systemen en warmtepompen]1.
2� De certificering is ondergeschikt aan het volgen van een opleiding en het slagen voor een examen erkend door een orgaan dat aangesteld is door de Regering.
3� De certificering wordt afgeleverd voor een bepaalde duur en kan hernieuwd worden.
� 3. In uitvoering van � 1 en in overeenstemming met � 2, treft de Regering een besluit over met name :
1� de procedure en de voorwaarden voor de toekenning, schorsing, intrekking en hernieuwing van de certificering;
2� de procedure en de voorwaarden voor de toekenning, de schorsing en de intrekking van de erkenning van de opleiding en het examen zoals bedoeld in � 2, 2�.
� 4. De Regering kan beslissen om een kwaliteitscontroleorgaan te belasten met het controleren van de kwaliteit van de activiteiten van de installateurs HE en kan de modaliteiten voor de aanstelling alsook de opdrachten bepalen.
� 5. In het kader van het certificeringssysteem bedoeld in � 1, kan de Regering deelnemen in een vereniging zonder winstoogmerk die hoofdzakelijk zal instaan voor de volgende opdrachten :
1� de toekenning, hernieuwing, schorsing en intrekking van de certificering;
2� de toekenning, schorsing en intrekking van de erkenning van de opleiding en het examen zoals bedoeld in � 2, 2� ;
3� een kwaliteitscontrole van het werk dat verricht werd door de installateurs HE.
� 6. De certificaten afgeleverd door een andere lidstaat van de Europese Unie of een ermee gelijkgestelde Staat of een ander Gewest in overeenstemming met de criteria vastgelegd in Richtlijn 2009/28/EG, zijn erkend als zijnde gelijkwaardig met de certificaten die krachtens deze bepaling worden afgeleverd.
----------
(1)<ORD 2018-07-23/10, art. 23, 007; Inwerkingtreding : 01-11-2018>
HOOFDSTUK 2. [1 - Verplichte energieaudit voor de grote ondernemingen]1
----------
(1)<Ingevoegd bij ORD 2015-12-18/51, art. 10, 004; Inwerkingtreding : 23-01-2016>
```

### brussels-air-climate-energy-code-2013 p-18c42f0ca0528422d5005130 (cited by lk-a6449655-17d4-4c76-9724-d23dda17df94)

```text
Art. 2.5.7.[1 � 1. [2 Elke grote onderneming]2 moet tegen uiterlijk 31 december 2016 het voorwerp uitmaken van een energieaudit en daarna min- stens om de vier jaar na de laatste energieaudit.
[2 Voor de toepassing van deze bepaling wordt bedoeld met :
1� " grote onderneming " : eender welke entiteit, ongeacht haar rechtsvorm, die een economische activiteit uitoefent in de betekenis van het Europees recht, die voldoet aan de volgende criteria :
- ofwel stelt ze ten minste 250 personen te werk ;
- ofwel heeft ze een omzet van meer dan 50 miljoen euro en een jaarlijks balanstotaal van meer dan 43 miljoen euro ;
2� " energieaudit " : een systematische procedure met als doel toereikende informatie te verzamelen omtrent het huidige energieverbruiksprofiel van een gebouw of groep gebouwen, van een industri�le of commerci�le activiteit of installatie of van private of publieke diensten, mogelijkheden voor kosteneffectieve energiebesparing te signaleren en te kwantificeren en verslag uit te brengen van de resultaten.]2
De energieaudits die in het eerste lid worden beoogd, worden op een onafhankelijke en kosteneffici�nte manier uitgevoerd door erkende auditeurs in overeenstemming met de bepalingen van hoofdstuk 1 van deze titel. Ze voldoen aan de in bijlage 2.3 vastgelegde minimumcriteria.
� 2. Zijn vrijgesteld van de bij � 1 bedoelde verplichting :
- elke onderneming die een door een onafhankelijke organisatie gecertificeerd energie- of milieubeheersysteem implementeert in overeenstemming met de relevante normen, goedgekeurd door het Europees Comit� voor Elektrotechnische Normalisatie, het Europees Instituut voor Telecommunicatienormen of de Internationale Organisatie voor Normalisatie en ter beschikking gesteld van het publiek, voor zover dat systeem in een energieaudit voorziet die aan de op bijlage 2.3 gebaseerde minimumcriteria voldoet; onder " energie- of milieubeheersysteem " moet " een reeks van onderling verband houdende of op elkaar inwerkende elementen van een plan waarin een energie-effici�ntiedoelstelling en een strategie om deze doelstelling te verwezenlijken, is vastgelegd " verstaan worden;
[2 ...]2
- elke onderneming [2 die een audit heeft uitgevoerd in het kader van een aanvraag van milieuvergunning en op voorwaarde dat de audit geldig is op het ogenblik waarop de grote onderneming deze vrijstelling doet gelden]2.]1
----------
(1)<Ingevoegd bij ORD 2015-12-18/51, art. 11, 004; Inwerkingtreding : 23-01-2016>
(2)<ORD 2018-07-23/10, art. 24, 007; Inwerkingtreding : 01-11-2018>
HOOFDSTUK 3.TOEKOMSTIG_RECHT.
[1 Duurzaam en verantwoord digitaal plan [2 en verplichtingen voor datacentra]2]1
----------
(1)<ORD 2023-03-02/16, art. 11, 021; Inwerkingtreding : onbepaald >
(2)<ORD 2024-03-07/16, art. 57, 017; Inwerkingtreding : 01-04-2024>
```

### brussels-air-climate-energy-code-2013 p-5a5648e6224b6649a9b92e94 (context by lk-a6449655-17d4-4c76-9724-d23dda17df94)

```text
Art. 2.5.8.TOEKOMSTIG_RECHT. [1 De operatoren en broadcast-operatoren naar wie wordt verwezen in de ordonnantie van 1 maart 2007 betreffende de bescherming van het leefmilieu tegen de eventuele schadelijke effecten en hinder van niet-ioniserende stralingen en van wie de lijst door de Regering vastgelegd is, zijn verplicht om op de door de Regering vastgelegde datum en uiterlijk binnen twee jaar na de inwerkingtreding van dit artikel een " duurzaam en verantwoord digitaal plan " op te stellen met het doel het energieverbruik en de broeikasgasemissies van hun activiteiten te verminderen, met name door het vergroten van het bewustzijn van het stijgende mobiele dataverbruik. Het plan bestrijkt een periode van vijf jaar en wordt daarna met een periode van telkens vijf jaar verlengd. Het plan wordt goedgekeurd door Leefmilieu Brussel voordat het wordt uitgevoerd.
De Regering bepaalt de modaliteiten voor de opstelling en uitvoering van dit plan. Zij bepaalt met name de minimale inhoud van het plan en de modaliteiten van zijn goedkeuring, wijziging en hernieuwing, alsook de cijferdoelstellingen die het plan moet vooropstellen. De Regering kan de verplichting om een " duurzaam en verantwoord digitaal plan " op te stellen ook uitbreiden tot andere rechtspersonen.]1
----------
(1)<Ingevoegd bij ORD 2023-03-02/16, art. 11, 021; Inwerkingtreding : onbepaald >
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

### brussels-air-climate-energy-code-2013 p-4f2064ac05f420f5837e3ff6 (context by lk-d5db7dd0-bca5-4dee-ba8f-707ea9123bae)

```text
Art. 4.1.1. � 1. In artikel 10 van de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen wordt punt 5� " indien het project onderworpen is aan de bepalingen van de ordonnantie betreffende de energieprestatie en het binnenklimaat van gebouwen, een exemplaar van het EPB-voorstel " opgeheven.
� 2. In artikel 18, � 2, 3� van dezelfde ordonnantie worden de woorden " en de elementen van het EPB-voorstel " opgeheven.
� 3. In artikel 37, 4� worden de woorden " en het EPB-voorstel, met inbegrip van de haalbaarheidsstudie, indien die vereist is " opgeheven.
� 4. Aan dezelfde ordonnantie wordt een artikel 13bis alsook een artikel 13ter toegevoegd die als volgt luiden :
" Artikel 13bis. Parkeerplaatsen
Een milieucertificaat of -vergunning voor parkeerplaatsen bij een gebouw of deel van een gebouw mag slechts worden uitgereikt binnen de grens van het aantal plaatsen voortvloeiend uit de toepassing van artikelen 2.3.53 en 2.3.54 van het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing.
```

### brussels-air-climate-energy-code-2013 p-c4e081732cb1019a5445fade (cited by lk-d5db7dd0-bca5-4dee-ba8f-707ea9123bae)

```text
Art. 13ter. � 1. De houder van een lopende milieuvergunning op de dag van de inwerkingtreding van artikelen 2.3.53 en 2.3.54 van het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing die overtollige parkeerplaatsen in de zin van dat Wetboek toestaat kan, te allen tijde, volledig of gedeeltelijk afzien van het behoud van deze overtollige parkeerplaatsen.
Deze verzaking neemt de vorm aan, hetzij van een volledige of gedeeltelijke afschaffing van die plaatsen, of van een omzetting van alle of een deel van die plaatsen in parkeerplaatsen die exclusief ter beschikking gesteld worden van de buurtbewoners, via verhuur, verkoop of enig ander mechanisme dat hun een exclusief gebruiksrecht verleent, of een combinatie van beide, of van hun herbestemming voor de andere doeleinden beschreven in artikel 2.3.52, � 3, punt 4�, van het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing.
De gevolgen van die verzaking zijn definitief en onherroepbaar.
De verzaking wordt betekend overeenkomstig artikel 7bis.
� 2. Zolang hij niet heeft afgezien van de overtollige parkeerplaatsen, mag de houder van een milieuvergunning bedoeld in � 1 echter de verlenging ervan aanvragen mits behoud van alle toegestane of overtollige parkeerplaatsen op voorwaarde dat hij de belasting bedoeld in artikel 2.3.55 van het Brussels Wetboek van lucht, klimaat en energiebeheersing betaalt.
� 3. Voor de installaties die gedekt zijn door een milieuvergunning bedoeld in � 1 kan de bevoegde overheid, bij het verstrijken van de vergunning en als de exploitant daarom verzoekt, een nieuwe milieuvergunning uitreiken die betrekking heeft op bestaande en voordien toegekende overtollige plaatsen, mits betaling van de belasting bedoeld in artikel 2.3.55 van het Brussels Wetboek van lucht, klimaat en energiebeheersing. In zover ze betrekking heeft op overtollige plaatsen in de zin van dit Wetboek, kan de Regering de duur van deze vergunning beperken vanaf de uitreiking ervan.
� 4. De houders van vergunningen bedoeld in �� 2 en 3 hiervoor mogen, naar aanleiding van hun vraag tot verlenging of aanvraag van een nieuwe milieuvergunning, de bepalingen van artikel 2.3.54, � 4 van het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing inroepen.
In voorkomend geval zal de persoon die om de verlenging of de nieuwe milieuvergunning verzoekt, in zijn aanvraag, het aantal parkeerplaatsen opgeven dat opnieuw moet worden aangewend voor de functies bepaald in artikel 2.3.52, � 3, punt 3�, van het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing.
In zover ze op toegestane parkeerplaatsen in toepassing van de voorgaande leden betrekking heeft, is de duur van de nieuwe vergunning niet beperkt in toepassing van � 3 van onderhavig artikel. ".
� 5. Aan artikel 18, � 2, van dezelfde ordonnantie, zoals gewijzigd door de ordonnantie van 7 juni 2007, wordt het volgende punt toegevoegd :
" 5� in voorkomend geval, de vermelding van een afwijkingsaanvraag krachtens artikel 2.3.54, � 4 van het Brussels Wetboek van Lucht, Klimaat en energiebeheersing alsook van de redenen die tot staving ervan worden ingeroepen; ".
Punten 5�, 6� en 7� van deze bepaling worden respectievelijk punten 6�, 7� en 8�.
� 6. Aan artikel 26, eerste lid van dezelfde ordonnantie, wordt het volgende punt toegevoegd :
" 7� in voorkomend geval, de gedetailleerde en nauwkeurige beschrijving en beoordeling van de redenen die een afwijking krachtens artikel 2.3.54, � 4 van het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing rechtvaardigen; ".
Punten 7� en 8� van deze bepaling worden respectievelijk punten 8� en 9�.
� 7. Artikel 37 van dezelfde ordonnantie wordt als volgt gewijzigd.
a) Aan het tweede lid wordt de volgende bepaling toegevoegd :
" 7� in voorkomend geval, de gedetailleerde en nauwkeurige beschrijving en beoordeling van de redenen die een afwijking krachtens artikel 2.3.54, � 4 van het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing rechtvaardigen; ".
Punten 7� en 8� van deze bepaling worden respectievelijk punten 8� en 9�.
b) Er wordt een nieuw derde lid toegevoegd dat als volgt luidt : " Conform artikel 2.3.54, � 4, van het Brussels Wetboek voor Lucht, Klimaat en Energiebeheersing en als de aanvraag een afwijking behelst die verband houdt met meer dan tien bijkomende plaatsen, moet het in het vorige lid bedoelde effectenrapport worden opgemaakt door een daartoe erkende persoon. ".
```

### brussels-air-climate-energy-code-2013 p-5369be22c8aada4a914f7689 (cited by lk-d5db7dd0-bca5-4dee-ba8f-707ea9123bae)

```text
Het huidige derde lid wordt het vierde lid.
� 8. Aan artikel 48, � 1, van dezelfde ordonnantie wordt een nieuw tweede lid toegevoegd dat als volgt luidt :
" Indien de aanvraag een afwijking krachtens artikel 2.3.54, � 4 van het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing behelst, bevat ze ook een effectenrapport opgemaakt door een daartoe erkende of geregistreerde persoon. Conform artikel 2.3.54, � 4, van het Brussels Wetboek voor Lucht, Klimaat en Energiebeheersing en als de aanvraag een afwijking behelst die verband houdt met meer dan tien bijkomende plaatsen, moet het effectenrapport worden opgesteld door een te dien einde geregistreerd of erkend persoon. Dat effectenrapport bevat een gedetailleerde en nauwkeurige beschrijving van de redenen die deze afwijking rechtvaardigen, van haar gevolgen voor het milieu en de mobiliteit en van de maatregelen om ze te vermijden, te verwijderen of te verminderen. ".
Het huidige tweede lid wordt het derde lid.
� 9. Artikel 62 van dezelfde ordonnantie wordt als volgt gewijzigd.
� 3, eerste lid, wordt als volgt aangevuld :
" 4� in voorkomend geval, een evaluatie opgemaakt door een daartoe erkende of geregistreerde persoon dat een gedetailleerde en nauwkeurige beschrijving bevat van de redenen die een afwijking krachtens artikel 2.3.54, � 4 van het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing rechtvaardigen, van haar gevolgen voor het milieu en de mobiliteit en van de maatregelen om ze te vermijden, te verwijderen of te verminderen. Als de aanvraag een afwijking behelst die verband houdt met meer dan tien bijkomende plaatsen, moet de effectenevaluatie worden opgesteld door een te dien einde geregistreerd of erkend persoon. ".
De tweede zin van � 6, eerste lid, wordt als volgt aangevuld : " en zich, in voorkomend geval, uitspreken over de rechtvaardiging van het aantal parkeerplaatsen toegestaan in toepassing van artikel 2.3.54, � 4 van het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing in afwijking van artikelen 2.3.53 en 2.3.54, �� 1 tot 3 van datzelfde Wetboek. ".
� 6 wordt aangevuld met een nieuw tweede lid dat als volgt luidt : " Onverminderd artikel 13ter, � 2 weigert de bevoegde overheid deels de verlenging voor het gedeelte van de milieuvergunning dat betrekking heeft op overtollige parkeerplaatsen in de zin van het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing. ".
De tweede zin van � 6, tweede lid (nieuw derde lid) wordt als volgt aangevuld :
" In zover ze verband houdt met het gedeelte van de milieuvergunning dat betrekking heeft op parkeerplaatsen die de normen vastgelegd in artikelen 2.3.53 en 2.3.54, �� 1 tot 3 van het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing overschrijden, wordt de vergunning verlengd volgens de voorwaarden die in de verlengingsaanvraag zijn vermeld, onverminderd artikel 13ter, � 2. ".
HOOFDSTUK 2. - Wijzigingen van de ordonnantie van 25 maart 1999 betreffende de opsporing, de vaststelling, de vervolging en de bestraffing van misdrijven inzake leefmilieu
```

### brussels-air-climate-energy-code-2013 p-c0d15aa179e2104c5b1ce900 (context by lk-d5db7dd0-bca5-4dee-ba8f-707ea9123bae)

```text
Art. 4.1.2.� 1. In artikel 2 van de ordonnantie van 25 maart 1999 betreffende de opsporing, de vaststelling, de vervolging en de bestraffing van misdrijven inzake leefmilieu worden de volgende wijzigingen aangebracht :
1� punt 4� wordt als volgt vervangen : " 4� het Brussels Wetboek van lucht, klimaat en energiebeheersing ";
2� punt 19� wordt opgeheven;
3� punt 20� wordt opgeheven;
4� punten 21�, 22�, 23�, 24�, 25�, 26�, 27�, 28� en 29� worden respectievelijk punten 19�, 20�, 21�, 22�, 23�, 24�, 25�, 26� en 27�.
� 2. In artikel 4 van dezelfde ordonnantie worden de woorden " en van hoofdstuk 1 van titel 2 van boek 2 van het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing " toegevoegd na de woorden " de wet van 26 maart 1971 op de bescherming van de grondwateren ".
� 3. In artikel 32, 1�, van dezelfde ordonnantie worden de woorden " de ordonnantie van 25 maart 1999 betreffende de beoordeling en de verbetering van de luchtkwaliteit " vervangen door de woorden " het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing ".
� 4. Artikel 32, 13�, van dezelfde ordonnantie wordt vervangen als volgt :
" 13� in de zin van het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing, hij die :
a) als aangever nalaat de wijziging te betekenen van de aangever, EPB-adviseur of architect overeenkomstig de voorschriften van artikel 2.2.9 � 2;
b) als architect de verplichtingen waarin artikel 2.2.10 voorziet of die vastgelegd werden door de Regering krachtens artikel 2.2.10 niet nakomt;
c) als aangever de verplichtingen opgelegd door artikel 2.2.9, � 4 en artikel 2.2.10, � 6 niet nakomt. ".
� 5. Artikel 33, 14�, van dezelfde ordonnantie wordt als volgt vervangen :
" 14� in de zin van het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing, hij die :
a) als aangever nalaat een EPB-adviseur aan te wijzen overeenkomstig het voorschrift van artikel 2.2.9, � 1;
b) als aangever de kennisgeving van het begin van de werkzaamheden niet bezorgt overeenkomstig de voorschriften van artikel 2.2.8;
c) als architect of aangever respectievelijk het rekenbestand of de EPB-aangifte niet bezorgt in de vormen en binnen de termijnen voorzien in artikel 2.2.11;
d) als de persoon die de verplichtingen volgens de voorwaarden vastgesteld door de Regering krachtens artikel 2.2.17 niet naleeft;
e) zijnde onderworpen aan de erkenning bedoeld in artikel 2.5.1. zonder erkenning werkt;
f) zijnde onderworpen aan de verplichting opgelegd in artikel 2.2.14, � 1, 1� deze niet naleeft;
```

### brussels-air-climate-energy-code-2013 p-5312be34b6f182cdafe1106a (context by lk-d5db7dd0-bca5-4dee-ba8f-707ea9123bae)

```text
Art. 2.3.50. � 1. De Regering definieert milieuprestatie-eisen die van toepassing zijn voor de aan te kopen of te leasen voertuigen van natuurlijke of rechtspersonen die op het grondgebied van het Gewest ��n of meer van de volgende activiteiten uitoefenen :
1� een taxidienst;
2� een dienst voor het verhuren van voertuigen met of zonder chauffeur of voor autodelen;
3� een toeristische busdienst.
� 2. De Regering kan premies toekennen om de aankoop van voertuigen die beantwoorden aan de milieudoelstellingen gedefinieerd krachtens � 1 aan te moedigen.
HOOFDSTUK 3. - Parkings buiten de openbare weg
Afdeling 1. - Algemeenheden
```

### brussels-air-climate-energy-code-2013 p-9548939a016bd318fac66902 (cited by lk-d5db7dd0-bca5-4dee-ba8f-707ea9123bae)

```text
Art. 2.3.51. Met het oog op de toepassing van dit hoofdstuk, verstaat men onder :
1� " Aanvraag " : een aanvraag om milieuvergunning in de zin van de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen, een aanvraag om milieucertificaat in de zin van artikel 8 van dezelfde ordonnantie of een aanvraag tot verlenging van een milieuvergunning in de zin van artikel 62 van dezelfde ordonnantie;
2� " Aanvrager " : elke publieke of priv�persoon die een aanvraag indient;
3� " Parkeerplaats " : een plaats buiten de openbare weg voor het stationeren van een autovoertuig op twee tot vier wielen en waarvan de toegang voorbehouden is aan sommige gebruikers, in tegenstelling tot de openbare parking;
4� " Overtollige parkeerplaats " : een parkeerplaats zoals gedefinieerd in punt 3� die het aantal toegestane plaatsen, zoals bepaald krachtens de artikelen 2.3.53 en 2.3.54, met inbegrip van � 4 van artikel 2.3.54 overschrijdt;
5� " Woning " : geheel van lokalen bestemd voor bewoning, die samen een wooneenheid vormen;
6� " Parking " : elke ingedeelde inrichting in de zin van de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen die parkeerplaatsen of overtollige parkeerplaatsen behelst in de zin van punten 3� en 4� van onderhavig artikel;
7� " Openbare parking " : elke parking die, gratis of tegen betaling, toegankelijk is voor het publiek en die voldoet aan de voorwaarden van de ordonnantie van 22 januari 2009 houdende de organisatie van het parkeerbeleid en de oprichting van het Brussels Hoofdstedelijk Parkeeragentschap, of als dusdanig erkend is in de milieuvergunning waaraan ze onderworpen is, met inbegrip van die welke aan het Gewest of elke andere publiekrechtelijke rechtspersoon toebehoren, met inbegrip van de transitparkings;
8� " Milieuvergunning " of " milieucertificaat " : de vergunning of het certificaat uitgereikt met toepassing van de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen;
9� " Vloeroppervlakte " : som van de overdekte vloeren met een vrije hoogte van minstens 2,20 meter in alle lokalen, met uitsluiting van de lokalen gelegen onder het terreinniveau die voor parkeerplaatsen, kelders, technische voorzieningen en opslagplaatsen bestemd zijn;
10� " Dienstvoertuig " : voertuig bestemd voor leveringen of diensten of een ander voertuig nodig voor de technische activiteiten van een onderneming, met uitsluiting van dienstwagens met chauffeur en van de ter beschikking van het personeel gestelde wagens, zoals de bedrijfswagens.
Afdeling 2. - Toepassingsgebied
```

### brussels-air-climate-energy-code-2013 p-9c63b938fd01460c91772054 (context by lk-d5db7dd0-bca5-4dee-ba8f-707ea9123bae)

```text
Art. 2.3.52.� 1. De bepalingen van dit hoofdstuk zijn van toepassing op de aan te leggen parkings in het Brussels Hoofdstedelijk Gewest, evenals op de bestaande parkings die minstens drie overtollige plaatsen tellen in de zin van de artikel 2.3.51, 4�.
� 2. Het aantal toegestane parkeerplaatsen in een parking wordt bepaald volgens de regels waarin voorzien in de artikelen 2.3.53 en 2.3.54 rekening houdend met :
- enerzijds, de bereikbaarheidszone gedefinieerd in artikel 2.3.53 waarin het gebouw of deel van het gebouw gelegen is dat de inrichting moet bedienen waarvoor een milieuvergunning, een milieucertificaat of een verlenging van milieuvergunning wordt aangevraagd;
- en anderzijds, de vloeroppervlakte van dat gebouw of deel van gebouw.
� 3. Die bepalingen zijn echter niet van toepassing :
1� op de parkeerplaatsen bestemd voor een woonfunctie;
2� op de parkeerplaatsen die fungeren als publieke parking;
3� op de parkeerplaatsen die exclusief bestemd zijn voor ambachts-, nijverheids-, logistieke, opslagactiviteiten of voor activiteiten voor de vervaardiging van materi�le diensten, voor handelszaken, voor groothandel, voor grote speciaalzaken, voor voorzieningen van collectief belang of van openbare dienst en voor hotelinrichtingen. Al deze begrippen moeten worden verstaan in de zin van het Gewestelijk Bestemmingsplan;
4� op de parkeerplaatsen die exclusief bestemd zijn voor taxidiensten zoals gedefinieerd onder artikel 2, 1� van de ordonnantie van 27 april 1995 betreffende de taxidiensten, voor de diensten voor het verhuren van voertuigen met chauffeur of voor een autodeeldienst. In voorkomend geval, zal de aanvrager, in zijn aanvraag, het aantal parkeerplaatsen vermelden die voor deze functies gebruikt moeten worden.
De Regering kan een begeleidingsdienst aanstellen voor aanvragers die al hun parkeerplaatsen of een deel daarvan wensen te herbestemmen als parkeerplaatsen bestemd voor een woonfunctie, openbare parking in de zin van artikel 2.3.51, 7� of andere bestemmingen dan parkeerplaatsen voor voertuigen.
Om de vergunningsaanvrager te garanderen dat hij zich slechts tot ��n instantie moet richten tijdens de aanvraagprocedure van de milieuvergunning, zal [1 Leefmilieu Brussel]1 de contactinstantie voor de aanvrager zijn voor alles wat die milieuvergunning betreft (van de aanvraag van de vergunning tot de aflevering ervan). Deze opdracht zal worden uitgevoerd met de steun van het Parkeeragentschap voor wat de aspecten betreft die betrekking hebben op de terbeschikkingstelling van parkeerplaatsen als " openbare parking ".
Na de aflevering van de vergunning zal het Parkeeragentschap de taak hebben om voor de milieuvergunningshouder de instantie te worden voor wat de aspecten betreft die betrekking hebben op de terbeschikkingstelling van parkeerplaatsen als " openbare parkings " (eventuele bijstand, controle van de naleving van de voorwaarden verbonden aan de toekenning van het label " openbaar gebouw ", bijwerking van het kadaster, eventuele exploitatie van plaatsen enz.).
Op verzoek van de milieuvergunningshouder zal het Parkeeragentschap het beheer van de overtollige parkeerplaatsen in de zin van artikel 2.3.51,4� met een herbestemming als openbare parking in de zin van artikel 2.3.51, 7� op zich kunnen nemen.
----------
(1)<ORD 2018-05-03/03, art. 3, 010; Inwerkingtreding : 24-05-2018>
Afdeling 3. - Aantal toegestane parkeerplaatsen
```

### brussels-air-climate-energy-code-2013 p-e429e9799c94a226938d932b (context by lk-d5db7dd0-bca5-4dee-ba8f-707ea9123bae)

```text
Art. 2.3.54. � 1. Onverminderd � 4 van onderhavig artikel, laat een milieucertificaat, een milieuvergunning of een verlenging van milieuvergunning maximum het volgend aantal parkeerplaatsen bij gebouwen of delen van gebouwen toe :
1� voor de gebouwen gelegen in zone A : 2 parkeerplaatsen voor de eerste schijf van 250 m2 vloeroppervlakte plus 1 parkeerplaats per bijkomende schijf van 200 m2 vloeroppervlakte;
2� voor de gebouwen gelegen in zone B : 1 parkeerplaats per schijf van 100 m2 vloeroppervlakte;
3� voor de gebouwen gelegen in zone C : 1 parkeerplaats per schijf van 60 m2 vloeroppervlakte.
� 2. Het aantal toegestane parkeerplaatsen dat overeenkomstig de vorige paragraaf wordt bepaald, wordt naar de hogere eenheid afgerond.
� 3. Het aantal toegestane parkeerplaatsen wordt bepaald rekening houdend met het gebied waarin het gebouw of deel van het gebouw zich bevindt op het ogenblik dat de vergunningsaanvraag wordt ingediend. De wijziging van de gebieden in de loop van de daaropvolgende jaren doet geen afbreuk aan de geldigheid van de lopende milieuvergunning.
� 4. In afwijking van �� 1 tot 3 van onderhavig artikel, mag de bevoegde overheid, op verzoek van de aanvrager, een milieucertificaat of een milieuvergunning of een verlenging van milieuvergunning uitreiken die een hoger aantal parkeerplaatsen toestaat dan dat wat voortvloeit uit de toepassing van �� 1 en 3. In dat geval, worden de parkeerplaatsen niet beschouwd als overtollige parkeerplaatsen.
Deze afwijking mag slechts worden verleend als ze afdoende gerechtvaardigd is door de noodzaak om over bijkomende plaatsen te beschikken voor de dienstvoertuigen, de bezoekers of de klanten, door de economische of sociale noodwendigheden eigen aan de beoogde activiteit in het gebouw of deel van het gebouw dat door de parking bediend wordt of door zijn beperkte bereikbaarheid gelet op de algemene kenmerken van de zone, gedefinieerd in toepassing van artikel 2.3.53 van onderhavig Wetboek, waarin dat gebouw of deel van gebouw gelegen is.
Indien die afwijking verband houdt met een overschrijding van meer dan tien bijkomende plaatsen ten opzichte van het aantal dat voortvloeit uit de toepassing van � 1 tot � 3, voegt de aanvrager die om een dergelijke afwijking verzoekt, bij zijn aanvraag van milieucertificaat of -vergunning een raming van de impact van de gevraagde overschrijding op het milieu.
Deze beoordeling wordt onafhankelijk opgemaakt door een daartoe geregistreerde of erkende persoon, in overeenstemming met titel 5.
De houders van de erkenning die vereist is om een effectenbeoordeling uit te voeren, worden geacht erkend of geregistreerd te zijn met toepassing van deze bepaling.
De kosten van de effectenbeoordeling vallen ten laste van de aanvrager.
Afdeling 4. - Milieubelasting
```

### brussels-air-climate-energy-code-2013 p-97c4c86e8bb8712b1f6f278e (cited by lk-d5db7dd0-bca5-4dee-ba8f-707ea9123bae)

```text
Art. 2.3.55. � 1. Er bestaat een jaarlijkse belasting, " milieubelasting " genoemd, verschuldigd door de houders van de milieuvergunningen die, bij een aanvraag tot verlenging krachtens artikel 62 van de verordening van 5 juni 1997 betreffende de milieuvergunningen of van een nieuwe vergunning voor een bestaande installatie die voordien toegestaan was overeenkomstig artikel 13ter, � 2 of � 3 van dezelfde ordonnantie, ervoor gekozen hebben ��n of meer overtollige parkeerplaatsen te behouden, alsook door de personen die dergelijke plaatsen zonder vergunning of in strijd met de voorwaarden van hun milieuvergunning behouden of ingericht hebben.
� 2. Deze belasting is verschuldigd op 1 januari van het jaar volgend op het ogenblik van de beslissing tot verlenging of vernieuwing van de milieuvergunning waarbij de schuldenaar heeft gekozen voor de toepassing van artikel 13ter, � 2 of � 3, van de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen.
De belasting is ook verschuldigd op 1 januari van het jaar volgend op de verjaardag van de verlenging of de uitreiking van een nieuwe milieuvergunning die aanleiding gaf tot de belasting die in het vorige lid vermeld wordt.
```

### brussels-air-climate-energy-code-2013 p-4f38ddc269d0f31c37a106d9 (cited by lk-d5db7dd0-bca5-4dee-ba8f-707ea9123bae)

```text
Art. 2.3.56. De schuldenaars van de milieubelasting zijn de houders van een milieuvergunning bedoeld in artikel 2.3.54, � 1, 1� en 2�, en vanaf 1 januari 2022 die bedoeld in artikel 2.3.54, � 1, 3�. Die houders zijn zowel de natuurlijke als de privaat- of publiekrechtelijke rechtspersonen die de milieuvergunning voor zichzelf gevraagd en verkregen hebben als de overnemers van dergelijke vergunning, voor zover de overname conform artikel 63, � 1, 6�, van de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen gebeurd is.
Indien meerdere personen samen houder zijn van een milieuvergunning, zal de milieubelasting hoofdelijk en ondeelbaar aan elk van hen opgelegd worden.
Het basisbedrag van de milieubelasting is vastgesteld op :
a) 450 euro voor de houders van een milieuvergunning bedoeld in artikel 2.3.54, � 1, 1� ;
b) 350 euro voor de houders van een milieuvergunning bedoeld in artikel 2.3.54, � 1, 2� ;
c) 250 euro voor de houders van een milieuvergunning bedoeld in artikel 2.3.54, � 1, 3�.
Die basisbedragen worden jaarlijks, op 1 januari, aangepast aan het indexcijfer der consumptieprijzen van het Koninkrijk van de maand december van het voorafgaande jaar.
De milieubelasting voor het eerste volledige jaar waarin ��n of meer overtollige parkeerplaatsen behouden worden, is gelijk aan het basisbedrag vermenigvuldigd met het aantal overtollige parkeerplaatsen.
Voor de volgende jaren, wordt het basisbedrag jaarlijks met 10 % vermeerderd tijdens de geldigheidsduur van de milieuvergunning waarin de parkeerplaatsen worden toegestaan. Die verhoging wordt van jaar tot jaar gecumuleerd en dat gedurende een periode van 15 jaar. De milieubelasting voor deze jaren is gelijk aan het vermeerderde basisbedrag vermenigvuldigd met het aantal overtollige parkeerplaatsen.
```

### brussels-air-climate-energy-code-2013 p-0adc82dcd5a69454e34f92e1 (context by lk-d5db7dd0-bca5-4dee-ba8f-707ea9123bae)

```text
Art. 2.3.57.De milieubelasting wordt jaarlijks ge�nd via een kohier dat op basis van de gegevens van [1 Leefmilieu Brussel]1 opgesteld en uitvoerbaar verklaard wordt.
Deze door [1 Leefmilieu Brussel]1 geleverde gegevens worden ook bezorgd aan het Parkeeragentschap en aan het Ministerie van het Brussels Hoofdstedelijk Gewest.
Het Ministerie van het Brussels Hoofdstedelijk Gewest stuurt elk jaar een aanslagbiljet naar de schuldenaars met vermelding van de indieningstermijn voor de vordering bedoeld in artikel 2.3.60 en de mogelijkheid om een vraag bedoeld in artikel 2.3.61, � 2 in te dienen.
----------
(1)<ORD 2018-05-03/03, art. 3, 010; Inwerkingtreding : 24-05-2018>
```

### brussels-air-climate-energy-code-2013 p-8230b467ff4b6eb6a6b4466e (cited by lk-d5db7dd0-bca5-4dee-ba8f-707ea9123bae)

```text
Art. 4.3.1.� 1. Artikel 2.2.3, artikelen 2.2.5 tot 2.2.11 en artikel 2.2.13, � 1 zijn niet van toepassing op de aanvragen ingediend v��r de inwerkingtreding van deze artikelen of afdelingen, zoals zal worden bepaald door de Regering.
� 2. Artikel 2.2.13, � 2 is van toepassing :
1� op de overeenkomsten gesloten na de inwerkingtreding van deze bepaling;
2� op de openbare verkopen waarvan de verkoopvoorwaarden worden bepaald na de inwerkingtreding van deze bepaling en op voorwaarde dat de eerste zitting ten minste veertig dagen na de inwerkingtreding van deze bepaling plaatsvindt.
� 3. Artikelen 2.3.51 tot 2.3.62 en paragrafen 4 tot 9 van artikel 4.1.1 zijn slechts van toepassing op de aanvragen van milieuvergunning of -certificaat of op de aanvragen tot verlenging van vergunning waarvan de datum van het indieningsattest dat aan de aanvrager uitgereikt werd, na hun inwerkingtreding valt.
[1 � 4. De artikelen 33 en 34, f) van de ordonnantie van 7 juni 2007 betreffende de energieprestatie en het binnenklimaat van de gebouwen blijven van toepassing zolang de artikelen 20 en 21 van dezelfde ordonnantie van kracht zijn.
De punten h) en l) van artikel 34 van de voornoemde ordonnantie van 7 juni 2007 blijven van toepassing zolang respectievelijk de artikelen 25 en 26 van dezelfde ordonnantie van kracht zijn.
De definities in artikel 3 van de voornoemde ordonnantie van 7 juni 2007, evenals de artikelen 4 en 5, blijven van toepassing op bepalingen van dezelfde ordonnantie die nog van kracht zijn.
� 5. De artikelen 11 tot en met 16, 30, 33 en 34, a), b), c), d), e), j) en m) van de voornoemde ordonnantie van 7 juni 2007 blijven van toepassing voor de aanvragen zoals bedoeld in artikel 3, 15� en ingediend v��r de dag van de inwerkingtreding van artikel 4.2.2 van dit wetboek.
� 6. De artikelen van de voornoemde ordonnantie van 7 juni 2007, bedoeld in de paragrafen 4 en 5, zijn onderworpen aan het Wetboek van inspectie, preventie, vaststelling en bestraffing van milieumisdrijven, en milieuaansprakelijkheid.
� 7. De artikelen 2.5.2, 2.5.3, 2.5.4 en 2.5.5. van dit wetboek zijn van toepassing op personen onderworpen aan de toekenning van een erkenning op grond van de bepalingen van de voornoemde ordonnantie van 7 juni 2007 die nog van kracht zijn.]1
----------
(1)<ORD 2015-12-18/51, art. 17, 004; Inwerkingtreding : 23-01-2016>
TITEL 4. - Inwerkingtreding
```

### brussels-air-climate-energy-code-2013 p-cc6b6b5e6ab53b9cbd7c32c8 (cited by lk-d5db7dd0-bca5-4dee-ba8f-707ea9123bae)

```text
Art. 4.4.1.(vroeger artikel 4.4.2)
De Regering bepaalt de datum waarop de bepalingen van boek 2 in werking treden. Artikel 4.2.4. treedt in werking samen met de bepaling van boek 2, titel 3. De Regering bepaalt ook de datum van inwerkingtreding van artikelen 4.1.2, � 1, 2�, � 2, � 4, � 5, � 6, en 4.2.2.
(NOTA : Inwerkingtreding van art. 2.3.51 tot en met 2.3.61 en 2.5.1 vastgesteld op 05-02-2014, door BESL 2014-01-16/14, art. 13)
(NOTA : Inwerkingtreding van art. 2.1.1 tem 2.2.12, 2.2.13, � 1, 2.2.18, 2.5.1 tem 2.5.5, 2.6.1, 2.6.4, 2.6.5, 4.1.2, � 1, 2�, 4.1.2, � 2, 4.1.2, � 4, 4.1.2, � 5 en bijlagen 2.1 en 2.2 vastgesteld op 01-01-2015, door BESL 2014-04-03/35, art. 37, L1)
(NOTA : Inwerkingtreding van Artikel 4.2.2 vastgesteld op 01-01-2015, , behalve wat de volgende artikelen van de ordonnantie van 7 juni 2007 betreffende de energieprestatie en het binnenklimaat van gebouwen betreft :
1� artikelen 18, �� 2 tem 5, 25 en 26;
2� artikelen 19, 20, 21 en 32,
door BESL 2014-04-03/35, art. 37, L2)
(NOTA : Inwerkingtreding van artikel 2.5.6 vastgesteld op 30-05-2014 door BESL 2014-04-24/36, art. 20)
(NOTA : Inwerkingtreding van art. 2.4.5 en 2.4.7 vastgesteld op 01-08-2014 door BESL 2014-05-15/60, art. 16)
(NOTA : Inwerkingtreding van art. 2.2.13, � 2 en � 4; 2.2.14, � 1 en � 3 vastgesteld op 01-01-2017 door BESL 2016-10-06/14, art. 50, eerste lid)
(NOTA : Inwerkingtreding van art. 2.2.13, � 3 en 2.2.14, � 2 vastgesteld op 01-07-2015 door BESL 2016-10-06/14, art. 50, tweede lid)
(NOTA : Inwerkingtreding van art. 4.2.2 vastgesteld op 01-01-2017 - in wat betreft art. 18, �� 2 tot en met 5; 25 van ORD 2007-06-07/70 - door BESL 2016-10-06/14, art. 50, derde lid, 1�)
(NOTA : Inwerkingtreding van art. 4.2.2 vastgesteld op 01-07-2015 - in wat betreft art. 26 van ORD 2007-06-07/70 - door BESL 2016-10-06/14, art. 50, derde lid, 2�)
(NOTA : Inwerkingtreding van artikelen 2.2.21 tot 2.2.25 ; 2.4.3 ; 2.6.3 ; 2.6.6 vastgesteld op 01-07-2019 door BESL 2018-06-14/19, art. 27)
(NOTA : Inwerkingtreding van artikelen 2.2.15 ; 2.2.16 ; 2.6.2 vastgesteld op 01-01-2019 door BESL 2018-06-21/16, art. 6.2.2)
(NOTA : Inwerkingtreding van artikel 4.2.2 vastgesteld op 01-01-2019 door BESL 2018-06-21/15, art. 7.3.2, voor wat artikelen 20 en 21 van de ordonnantie van 7 juni 2007 houdende de energieprestatie en het binnenklimaat van gebouwen betreft.)
(NOTA : Inwerkingtreding van artikel 4.2.2 vastgesteld op 01-01-2019 door BESL 2018-06-21/16, art. 6.2.2, voor wat artikelen 32 en 19 van de ordonnantie van 7 juni 2007 houdende de energieprestatie en het binnenklimaat van gebouwen betreft.)TITEL 5. - Algemene co�rdinatie
```

### brussels-air-climate-energy-code-2013 p-21e0361630066555ee7d9d86 (context by lk-d5db7dd0-bca5-4dee-ba8f-707ea9123bae)

```text
Art. 4.5.1. � 1. De Regering kan de bepalingen co�rdineren van onderhavig Wetboek met de bepalingen die ze uitdrukkelijk of impliciet zouden hebben gewijzigd.
� 2. Daartoe kan zij :
1� de volgorde, de nummering en, meer in het algemeen, de voorstelling van de te co�rdineren bepalingen wijzigen;
2� de verwijzingen opgenomen in de te co�rdineren bepalingen wijzigen teneinde ze overeen te laten stemmen met de nieuwe nummering;
3� de redactie van de te co�rdineren bepalingen wijzigen ten einde de overeenstemming ervan te verzekeren en de terminologie ervan eenvormig te maken zonder dat afbreuk kan worden gedaan aan de beginselen ingeschreven in deze bepalingen;
4� de voorstelling aanpassen van de verwijzingen naar de bepalingen opgenomen in de co�rdinatie door andere bepalingen die er niet in opgenomen zijn.
```

### brussels-air-climate-energy-code-2013 p-4c6b368c2336eddcb6e1385f (context by lk-d5db7dd0-bca5-4dee-ba8f-707ea9123bae)

```text
Art. 4.2.4. De ordonnantie van 14 mei 2009 betreffende de vervoerplannen wordt opgeheven.
TITEL 3. - Overgangsbepalingen
```

### brussels-roadworks-decree-2019-gazette-annexes p-4a2ae72016dec3d3deb5df04 (context by lk-eae1d8c0-5ea3-4b68-80d4-51dbde697270)

```text
§ 2. Les impétrants, pour les chantiers qui les concernent, et les § 2. De verzoekers, voor de bouwplaatsen die hen aanbelangen, en de
administrateurs de voirie disposent d’un droit de consultation complet wegbestuurders beschikken over een volledig recht tot raadpleging van
des données, informations et documents chargés dans le système de gegevens, informatie en documenten die in het informaticasysteem
informatique. worden geladen.
Toute personne dispose, moyennant identification électronique préa- Elke persoon beschikt, middels een voorafgaande elektronische
lable, d’un droit de consultation limité aux données, informations et identificatie, over een recht tot raadpleging beperkt tot de volgende
documents suivants une fois ceux-ci chargés dans le système informa- gegevens, informatie en documenten eens ze in het informaticasysteem
tique : zijn geladen:
1° Les autorisations d’exécution de chantier délivrées; 1° De verstrekte uitvoerings-vergunningen;
2° Les décisions visées à l’article 8 du présent arrêté; 2° De in artikel 8 bedoelde beslissingen van dit besluit;
3° Les informations et la fiche descriptive visées à l’annexe 5, titre I 3° De in bijlage 5, titel I en II, van dit besluit, bedoelde informatie en
et II, du présent arrêté; beschrijvende fiche;
4° Le cas échéant, les déviations et le plan de signalisation. 4° Desgevallend de omleidingen en het signalisatieplan.
```

### brussels-roadworks-decree-2019-gazette-annexes p-83fb80ef806ce6b35bc6a99f (cited by lk-eae1d8c0-5ea3-4b68-80d4-51dbde697270)

```text
Art. 8. Autres décisions à charger Art. 8. Andere beslissingen die opgeladen moeten worden
L’autorité compétente pour adopter les décisions suivantes charge De autoriteit die bevoegd is om de volgende beslissingen aan te
dans le système informatique les décisions adoptées après l’entrée en nemen laadt de aangenomen beslissingen in het informaticasysteem na
vigueur du présent arrêté : de inwerkingtreding van dit besluit;
1° Les autorisations et les concessions de voirie; 1° Verkeersvergunningen en -concessies;
2° Les permis et les concessions de stationnement; 2° Parkeervergunningen en -concessies;
3° Les réservations de stationnement; 3° Parkeerreserveringen;
4° Les autorisations de travail de nuit; 4° Vergunningen voor nachtarbeid;
5° Les ordonnances de police limitant ou interdisant la circulation en 5° Politiebevelen tot beperking of verbieding van het wegverkeer;
voirie;
6° Les règlements complémentaires sur la circulation routière; 6° Aanvullende voorschriften betreffende het wegverkeer;
41250 MONITEUR BELGE — 29.04.2019 — BELGISCH STAATSBLAD
7° Toute décision imposant le respect d’itinéraires automobiles 7° Elke beslissing die respect voor autowegen oplegt (uitzonderlijke
(convois exceptionnels, permis d’environnement, etc.). konvooien, milieuvergunningen, enz.).
```

### brussels-roadworks-decree-2019-gazette-annexes p-a7f55fe594409945144b87ef (context by lk-eae1d8c0-5ea3-4b68-80d4-51dbde697270)

```text
Art. 9. Redevance Art. 9. Heffing
er
```

### brussels-roadworks-decree-2019-gazette-annexes p-29abf55df057efdf82a02a94 (context by lk-eae1d8c0-5ea3-4b68-80d4-51dbde697270)

```text
§ 1er. L’ordonnance du 3 mai 2018 relative aux chantiers en voirie § 1. De ordonnantie van 3 mei 2018 betreffende de bouwplaatsen op
publique entre en vigueur le 1er octobre 2019, sauf en ce qui concerne de openbare weg treedt in werking op 1 oktober 2019, behalve de
les dispositions suivantes, qui entreront en vigueur à une date à volgende bepalingen, die op een later te bepalen datum in werking
déterminer ultérieurement : zullen treden:
1° Dans le livre II, le titre 4, relatif à la coordination des chantiers; 1° in boek II, titel 4, betreffende de coördinatie van de werven;
er
2° Dans le livre II, titre 5, chapitre 1 , section 1re, la sous-section 4, 2° In boek II, titel 5, hoofdstuk 1, sectie 1, ondersectie 4 betreffende de
relative à la possibilité de délégation à la Commission; mogelijkheid tot delegatie aan de Commissie;
3° L’article 45, relatif à la demande d’autorisation modificative 3° artikel 45, betreffende de vergunningsaanvraag ingediend door
introduite par un impétrant non coordonné; een niet-gecoördineerde verzoeker;
4° L’article 62, relatif à l’identification du matériel; 4° artikel 62, betreffende de identificatie van het materieel;
5° Le livre VI, relatif aux recours; 5° Boek V, betreffende het beroep;
6° L’article 80, § 4, alinéa 2; relatif à l’avertissement de l’administra- 6° artikel 80, § 4, alinea 2 ; betreffende de verwittiging van de
teur et de la Commission lors du chargement dans le système bestuurder en de Commissie tijdens de gegevensinvoer in het informa-
informatique d’un avertissement ou d’un procès-verbal; ticasysteem van een verwittiging of een proces-verbaal;
7° L’article 91 en ce qu’il abroge, dans l’ordonnance du 3 juillet 2008 7° Artikel 91 in zoverre dat het in de ordonnantie van 3 juli 2008
relative aux chantiers en voirie : betreffende de bouwplaatsen op de openbare weg wordt ingetrokken:
a) le titre 3, relatif à la coordination des chantiers; a) titel 3, betreffende de coördinatie van bouwterreinen;
b) le livre V relatif aux recours. b) Boek V met betrekking tot beroepen.
er
```

### brussels-roadworks-decree-2019-gazette-annexes p-0c4d8ab0b61a42375adbc5ae (cited by lk-eae1d8c0-5ea3-4b68-80d4-51dbde697270)

```text
§ 2. Le présent arrêté entre en vigueur le 1 octobre 2019, sauf en ce § 2. Het huidige besluit treedt in werking op 1 oktober 2019, behalve
qui concerne les dispositions suivantes : wat betreft volgende bepalingen:
1° Dans l’article 39, § 1er, le point 1° et le point 2°, a), entrent en 1° in artikel 39, § 1, punt 1° en punt 2°, a), treden in werking op
vigueur le 1er décembre 2020; 1 december 2020;
2° Les dispositions suivantes entreront en vigueur à une date à 2° de volgende bepalingen zullen in werking treden op een later te
déterminer ultérieurement : bepalen datum:
a) L’article 8, relatif aux autres décisions à charger dans le système a) Artikel 8, betreffende andere beslissingen op te laden in het
informatique; informaticasysteem;
b) Dans le livre II, le titre 4, relatif à la coordination des chantiers; b) In boek II, titel 4, betreffende de coördinatie van werven;
c) L’article 33, relatif à l’identification du matériel; c) Artikel 33, betreffende de identificatie van het materieel;
d) L’article 46, § 2, 2°. d) Artikel 46, § 2, 2°.
```

### brussels-roadworks-decree-2019-gazette-annexes p-c9b1619366e665f504fdf46b (context by lk-eae1d8c0-5ea3-4b68-80d4-51dbde697270)

```text
Art. 50. Le Ministre ayant la Mobilité dans ses attributions est Art. 50. De minister bevoegd voor Mobiliteit is belast met de
chargé de l’exécution du présent arrêté. uitvoering van dit besluit.
Bruxelles, le 4 avril 2019. Brussel, 4 april 2019.
Pour le Gouvernement de la Région de Bruxelles-Capitale : Voor de Brusselse Hoofdstedelijke Regering :
Le Ministre-Président du Gouvernement de la Région de Bruxelles- De Minister-President van de Brusselse Hoofdstedelijke Regering,
Capitale chargé des Pouvoirs locaux, du Développement territorial, bevoegd voor Plaatselijke Besturen, Territoriale Ontwikkeling, Stede-
de la Politique de la Ville, des Monuments et Sites, des Affaires lijk Beleid, Monumenten en Landschappen, Studentenaangelegen-
étudiantes, du Tourisme, de la Fonction publique, de la Recherche heden, Toerisme, Openbaar Ambt, Wetenschappelijk Onderzoek en
scientifique et de la Propreté publique, Openbare Netheid,
R. VERVOORT R. VERVOORT
Le Ministre du Gouvernement de la Région de Bruxelles-Capitale, De Minister van de Brusselse Hoofdstedelijke Regering,
chargé de la Mobilité et des Travaux publics, bevoegd voor mobiliteit en Openbare Werken,
P. SMET P. SMET
MONITEUR BELGE — 29.04.2019 — BELGISCH STAATSBLAD 41263
0
1
23345416784191  241691
2 4 141840 84314430
12191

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

### flemish-vlarel-2010 p-0955143360f760990bc1eb6a (cited by lk-fc4c7a16-e632-465a-811e-55c66c68f8df)

```text
ART. 45. (vanaf 2025-01-23)
```

### flemish-vlarel-2010 p-e9cb2c9e6e7c2f622b1e1738 (cited by lk-fc4c7a16-e632-465a-811e-55c66c68f8df)

```text
§ 1. Het erkende laboratorium past voor de monsternemingen, beproevingen, metingen en analyses waarvoor het erkend is, de volgende methoden toe :
1° een erkend laboratorium als vermeld in artikel 6, 5°, a) : het compendium voor de monsterneming, meting en analyse van water, afgekort WAC;
2° een erkend laboratorium als vermeld in artikel 6, 5°, b) : het compendium voor de monsterneming, meting en analyse van lucht, afgekort LUC;
3° een erkend laboratorium als vermeld in artikel 6, 5°, c) : het compendium voor de monsterneming, meting en analyse in het kader van bodembescherming, afgekort BOC;
4° een erkend laboratorium als vermeld in artikel 6, 5°, d) : het compendium bemonsterings- en analysemethodes in het kader van het Mestdecreet, afgekort BAM;
5° een erkend laboratorium als vermeld in artikel 6, 5°, e) en f) : het compendium voor de monsterneming en analyse in het kader van het Materialendecreet en het Bodemdecreet, afgekort CMA, en het WAC.
Het compendium wordt op voorstel van de bevoegde afdeling goedgekeurd bij ministerieel besluit en de inhoudstafel wordt bij uittreksel bekendgemaakt in het Belgisch Staatsblad.
```

### flemish-vlarel-2010 p-47c859b0032be308bbe03f05 (context by lk-fc4c7a16-e632-465a-811e-55c66c68f8df)

```text
9° beschikken over een getuigschrift van aanvullende vorming voor bodemsaneringsdeskundigen, module 2, dat door een erkend opleidingscentrum als vermeld in artikel 6, 4°, g), is uitgereikt met toepassing van de bepalingen van bijlage 17, die bij dit besluit is gevoegd;
10° beschikken over minstens één natuurlijk persoon die met gunstig gevolg een opleiding heeft genoten waarin minstens de volgende onderwerpen aan bod zijn gekomen : de Vlaamse reglementeringen inzake de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, het grondwaterbeheer en de stedenbouw en ruimtelijke ordening;
11° beschikken over minstens één natuurlijk persoon of minstens één natuurlijk persoon contractueel ter beschikking hebben met de nodige ervaring om een mathematisch grondwatermodel te hanteren en de resultaten ervan correct te interpreteren;
12° beschikken over een kwaliteitsverantwoordelijke met minstens drie jaar praktische ervaring in een milieusector die relevant is voor het onderzoek inzake bodemverontreiniging, verworven binnen zes jaar voorafgaand aan de aanvraag, die bij de bodemsaneringsdeskundige de taken, vermeld in artikel 53/3, § 1, 8°, uitvoert.
```

