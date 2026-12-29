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
  "seconds": 13.8,
  "detail": "run by the remote factory executor at d44fbabbf33a66719665dc3a9a5ba62dd442d84e"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.7,
  "detail": "run by the remote factory executor at d44fbabbf33a66719665dc3a9a5ba62dd442d84e"
 }
]
```

## lk-34e5b890-8383-4df1-a88d-968e0ec3910f

- inputSha256: `1edae992d3780d9acebec07effc23ab75b0893f75d86bae30c2a2b20055de36f`
- dependencyDigests: `{}`
- passages: brugel-decision-80-2018-technical-regulations/p-fb763a1d084ff40e81c5bcf6 (context), brugel-decision-80-2018-technical-regulations/p-b32e93f1436e33fec4f0bbf1 (cited), brugel-decision-80-2018-technical-regulations/p-5c4048eb64251cec8e36f1c5 (context), brugel-decision-80-2018-technical-regulations/p-83411fce9b3f65aea7fe6e69 (context), brugel-decision-80-2018-technical-regulations/p-7a95581f99253ed223ead086 (cited), brugel-decision-80-2018-technical-regulations/p-3143b2b453878a0263d8f9b0 (context), brugel-decision-259-2024-electricity-technical-regulation/p-2a1a123a1f9b4e10779e453d (context), brugel-decision-259-2024-electricity-technical-regulation/p-17d2836c3b9426565496717f (cited), brugel-decision-259-2024-electricity-technical-regulation/p-1b89c597002ad74e646eaa96 (cited), brugel-decision-259-2024-electricity-technical-regulation/p-3e44f42e476d713c1dc3057e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-34e5b890-8383-4df1-a88d-968e0ec3910f","kind":"obligation","title":"Historical, applied 1 January 2019 to 31 March 2024: Brussels electricity distribution technical regulation (Brugel decision 80, 2018) art. 81bis: where the branch runs more than 25 metres on private property from the distribution network, the DSO installs, at its own cost and in consultation with the user, a cabinet with fuses protecting the branch, on private property one metre from the boundary with the public domain and at most four metres from the branch cable, or on the public domain if that is technically impossible; the cabinet is part of the connection","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brugel-decision-80-2018-technical-regulations","passageId":"p-b32e93f1436e33fec4f0bbf1","quote":"Art. 81bis. Le gestionnaire du réseau de distribution installe une armoire équipée de fusibles pour la\nprotection du branchement lorsque la longueur depuis le réseau de distribution excède 25 mètres en\ndomaine privé."},{"id":"e2","sourceId":"brugel-decision-80-2018-technical-regulations","passageId":"p-b32e93f1436e33fec4f0bbf1","quote":"L’armoire visée à l’alinéa 1er est installée, en concertation avec l’utilisateur du réseau, en domaine privé\npour autant que l’armoire puisse être installée à un mètre de la séparation avec le domaine public et à\nmaximum quatre mètres du câble de branchement. Si l’armoire visée à l’alinéa 1er en domaine privé\nne peut pas techniquement être installée, elle est installée en domaine public."},{"id":"e3","sourceId":"brugel-decision-80-2018-technical-regulations","passageId":"p-b32e93f1436e33fec4f0bbf1","quote":"L’armoire visée à l’alinéa 1er fait partie du raccordement.\nLes frais d’installation sont à la charge du gestionnaire du réseau de distribution."},{"id":"e4","sourceId":"brugel-decision-80-2018-technical-regulations","passageId":"p-7a95581f99253ed223ead086","quote":"La présente décision entre en vigueur le 1er janvier 2019, à l’exception de l’article 267ter du\nrèglement technique électricité, qui entrera en vigueur à une date décidée par BRUGEL."},{"id":"e5","sourceId":"brugel-decision-259-2024-electricity-technical-regulation","passageId":"p-17d2836c3b9426565496717f","quote":"Article 2 : D’abroger toutes les précédentes versions des règlements techniques et de les\nremplacer par celui-ci dès son entrée en vigueur ;"},{"id":"e6","sourceId":"brugel-decision-259-2024-electricity-technical-regulation","passageId":"p-1b89c597002ad74e646eaa96","quote":"Article 3 : Que le règlement technique entre en vigueur le 1er avril 2024 ;"}],"actor":{"text":"The DSO; the network user (owner) is consulted on the cabinet's position.","evidenceIds":["e1","e2"]},"action":{"text":"Install a fused cabinet protecting the branch when the branch exceeds 25 m on private property.","evidenceIds":["e1"]},"conditions":[{"text":"Position on private property one metre from the public-domain boundary and at most four metres from the branch cable; otherwise on the public domain.","evidenceIds":["e2"]}],"quantities":[{"text":"Trigger: branch length over 25 m on private property; installation cost borne by the DSO; the cabinet is part of the connection (the article does not say who owns it).","evidenceIds":["e1","e3"]}],"limitations":["Brugel decision 80 of 5 December 2018 (PDF, SHA-256 89ec6a19…, extracted with gaps), annex A: electricity distribution technical regulation for the Brussels-Capital Region, applicable from 1 January 2019. HISTORICAL: Brugel decision 259 of 21 February 2024 (archived; published in the Belgian Official Gazette of 18 March 2024) repealed all previous versions of the technical regulations and replaced them with a new electricity technical regulation in force on 1 April 2024 (decision arts. 2-3). This record states the 2018 rule only for 1 January 2019 to 31 March 2024 and must not be used as current law. Brugel decision 136 of 17 June 2020 approved amendments to the 2018 regulations whose text is not archived (the archived decision lists themes only); whether this article was amended between 2020 and 2024 was not verified.","Current rule UNKNOWN: the 2024 regulation (later amended by Brugel decisions 305 of 2024 and 380 of 2026, archived but not read for this article) is archived only as a Gazette PDF whose regulation text has no usable text layer. Sibelga's unofficial coordinated version of 1 April 2026 (brussels-electricity-technical-regulation-coordinated-2026-04-01, SECONDARY, guidance only) places the corresponding rule in art. 3.21. In that coordination art. 3.21 changes the substance: the branch cable on private property may not exceed ten metres; if it does, the meters go in a specific cabinet at the street front or stay in the building with a DSO-installed fused cabinet; and the cabinet's installation costs are borne by the network user, not the DSO. The 25-metre trigger and the DSO cost rule of this record are therefore not current law; these differences are reported from the unofficial coordination only. No record states the 2024 rule until an authoritative text is archived.","Compare art. 87 § 5 (DSO network on private property limited to 10 m for low voltage unless the DSO agrees), recorded in a separate proposition; how the two lengths interact was not analysed.","LR5 improvement 2026-12-16: record made historical on the wave decision for the 2018 electricity technical regulation: applicationFrom 2019-01-01 (decision 80) and applicationUntil 2024-04-01 exclusive (Brugel decision 259, arts. 2-3), lifecycle HISTORICAL, title marked historical; no successor stating the 2024 rule was created because its binding text cannot be quoted from the archive.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-01-01","evidenceIds":["e4"],"note":"Brugel decision 80 of 5 December 2018 enters into force on 1 January 2019, except art. 267ter of the electricity regulation (at a date Brugel sets)."},"applicationUntil":{"status":"KNOWN","value":"2024-04-01","evidenceIds":["e5","e6"],"note":"Exclusive. Brugel decision 259 of 21 February 2024, art. 2, repeals all previous versions of the technical regulations and replaces them with the new electricity technical regulation from its entry into force, which art. 3 sets on 1 April 2024; published in the Belgian Official Gazette of 18 March 2024 (archived as brussels-electricity-technical-regulation-2024-gazette, decision arts. 2-3)."},"verifiedOn":"2026-12-16"},"lifecycle":{"state":"HISTORICAL","reason":"The 2018 electricity technical regulation (Brugel decision 80, annex A) was repealed and replaced from 1 April 2024 by the regulation approved by Brugel decision 259 of 21 February 2024 (arts. 2-3; Belgian Official Gazette of 18 March 2024). In Sibelga's unofficial coordinated version of 1 April 2026 (secondary source, guidance only) the corresponding provision is art. 3.21. The wording in force since 1 April 2024 stays UNKNOWN until an authoritative text version is archived, so no successor record states it."}}
```

## lk-6df412f6-e660-42d0-a5d9-636afcb042d9

- inputSha256: `788a397352d3206ef8e42c6b95af344b5bc0c55d16b92a9bd674ef8678bee890`
- dependencyDigests: `{}`
- passages: presence-registration-act-2013-12-08/p-f59ee867333ff716d23150f1 (context), presence-registration-act-2013-12-08/p-88bbdde0e3f3c112b0180cd2 (cited), presence-registration-act-2013-12-08/p-cedfae87ff560ee519290f06 (context), presence-registration-act-2013-12-08/p-684e757d7515ff91cb3daf66 (context), presence-registration-act-2013-12-08/p-dad4c71f48f81b06a2585811 (cited), presence-registration-act-2013-12-08/p-b1a5018998a2debb80b4a6d2 (context), threshold-royal-decree-2016-02-15/p-1eb093d684096a70339ea3a0 (context), threshold-royal-decree-2016-02-15/p-b867fd6f1e76d482cb9acb7a (cited), threshold-royal-decree-2016-02-15/p-08a77652cd60e6a4886c35ed (cited), threshold-royal-decree-2016-02-15/p-d55820fbbd57755003e857b6 (context), welfare-act-1996/p-339778fe3192c901481f11f3 (context), welfare-act-1996/p-d03fc06e3dd6188a0260f476 (cited), welfare-act-1996/p-fee3bfac3d569f2235fc79c7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6df412f6-e660-42d0-a5d9-636afcb042d9","kind":"threshold","title":"Act of 8 December 2013, historical text (applicable 1 April 2014 to 29 February 2016): presence registration applied to temporary or mobile construction sites with works of at least €800,000 excluding VAT, and to the listed persons; from 1 March 2016 the amount is €500,000 (royal decree of 15 February 2016)","actor":{"text":"Employers and assimilated persons acting as contractor or subcontractor, their workers, self-employed contractors or subcontractors, the design, execution and control directorates and the safety and health coordinators (art. 31bis § 1 as inserted).","evidenceIds":["e1","e2"]},"action":{"text":"The presence registration section applies to these persons on temporary or mobile sites; the contractor who must make the art. 30bis declaration is assimilated to the directorate in charge of execution.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Temporary or mobile site = any place where art. 30bis § 1, 1°, a) works are executed.","evidenceIds":["e5"]}],"timing":[{"text":"Arts. 6 to 14 in force on 1 April 2014.","evidenceIds":["e7"]},{"text":"The €800,000 amount ended on 29 February 2016: the royal decree of 15 February 2016, art. 1, replaced '800.000' by '500.000' in art. 31bis, § 2, first paragraph, and its art. 2 put that in force on 1 March 2016; the consolidated welfare act art. 31bis, § 2 reads 500.000 with that annotation.","evidenceIds":["e8","e9","e10","e11"]}],"quantities":[{"text":"Total amount of works on the site equal to or above €800,000 excluding VAT in the text as inserted, applicable from 1 April 2014 to 29 February 2016; the King may change the amount, and the royal decree of 15 February 2016 replaced it by €500,000 from 1 March 2016.","evidenceIds":["e4","e6","e8","e9"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Archived Justel text of the Act of 8 December 2013 (NUMAC 2013012282, Belgian Official Gazette 20 December 2013, erratum 4 April 2014). Art. 16: arts. 2 to 5 in force 1 January 2014, arts. 6 to 14 on 1 April 2014, arts. 1, 15 and 16 on publication. This is the original amending act; the provisions it inserted have since been amended (notably by the Programme Acts of 26 December 2022 and 30 May 2026); the current consolidated Welfare Act and Act of 27 June 1969 must be checked.","Amended (a succession by amendment, not a conflict between sources): threshold-royal-decree-2016-02-15 art. 1 (passage p-b867fd6f1e76d482cb9acb7a) replaced EUR 800,000 by EUR 500,000 in art. 31bis § 2, first paragraph, of the Welfare Act, in force 1 March 2016 (art. 2); the archived consolidated welfare-act-1996 art. 31bis § 2 (passage p-d03fc06e3dd6188a0260f476, Justel text updated to 1 June 2026) reads EUR 500,000 excluding VAT. EUR 800,000 is not the amount in the archived consolidated text. Current force not certified.","Cross-check 2026-12-08: royal-decree-2026-09-16 art. 8 (passage p-234af3c95525b1b18e73b4d0, Belgian Official Gazette of 25 September 2026) puts chapter 1 of title 6 of the Programme Act of 30 May 2026 and that royal decree in force on 1 January 2027, which matches the 'at the latest 1 January 2027' of arts. 129 and 131; the archived consolidated welfare-act-1996 (arts. 31ter to 31septies annotations) and the future version of social-penal-code-2010 art. 132/1 (passage p-d8fab7e6a3a2eb27b5c68cf8) also show 1 January 2027. The welfare-act-1996 Justel text is updated only to 1 June 2026 (passage p-39fcd8bccb18fe1c8f5a7e0f), before the royal decree of 16 September 2026, so its 'Inwerkingtreding : 01-01-2027' annotations can only reflect the long-stop date 'uiterlijk op 1 januari 2027' of Programme Act 2026 arts. 129 and 131 (passages p-47597634d45b168bbc6e784a, p-06a50aa47a73d628a4081a40) and are not independent confirmation; the legal basis for 1 January 2027 is royal-decree-2026-09-16 art. 8 together with those long-stop dates. The same royal decree (arts. 2 to 7, e.g. passages p-6300bf80eed500424e7432b0 and p-c60d4822b09911c814937dc7) removes anticipatory registration from royal-decree-2014-02-11 and makes the RSZ receipt timestamp the registration time. Cross-check 2026-12-08: RSZ's service date is now archived as rsz-checkinatwork-portal (passage p-acdc708404197f2bf4df9764, news item dated 30 July 2026; guidance, not law): citing Programme Act of 30 May 2026 arts. 124 to 131, it says the registration obligation will only take effect on 1 April 2027 and that from that date presence registration for works in immovable property can no longer be made in Check in at work. Contradiction: this RSZ guidance date (1 April 2027) differs from the legal commencement of 1 January 2027 in royal-decree-2026-09-16 art. 8 (passage p-234af3c95525b1b18e73b4d0) and Programme Act 2026 arts. 129 and 131; guidance does not change a commencement set by law, and no archived legal text sets 1 April 2027. Treat the gap as unresolved between guidance and law. Current force not certified. (corrected after the Fable review of 2026-12-08)","Cross-check 2026-12-08: the erratum of 19 June 2026 (programme-act-2026-erratum-gazette-2026-06-19, passage p-43d2cc7ea641ddd3ef34418a, Belgian Official Gazette p. 32763) does not correct any article of the Programme Act of 30 May 2026, so the later amendments mentioned above are not affected by it; its only correction concerns the French text of Annex 1, chapter 3, section 35 of the Programme Act (Gazette of 1 June 2026, p. 29.761): item VII.3.1.3 reads 'Demande d'autorisation de fermeture temporaire d'une officine pharmaceutique' instead of '... fermeture temporaire ou définitive ...'.","Cross-check 2026-12-08: two further guidance texts (not law) are now archived. liantis-checkinatwork-postponement-2026-09-11 (passages p-11c7b10b1ca25d1f0689c960 and p-7f9e5914699349f4138ce20a, Liantis article dated 11 September 2026) says the RSZ confirmed that the extended IN and OUT registration for works in immovable property moves from 1 January 2027 to 1 April 2027, and that the current registration system stays in place up to and including 31 March 2027. rsz-dmfa-check-in-at-work (RSZ administrative instructions 2026/4, passage p-04e791e223909a40d165830a) still describes only the current system (registration every day and before the activities, by employers and contractors for their own workers, subcontractors and self-employed subcontractors) and states no date for the IN and OUT rules. Contradiction: like rsz-checkinatwork-portal, the Liantis guidance gives 1 April 2027, while royal-decree-2026-09-16 art. 8 (passage p-234af3c95525b1b18e73b4d0), published after the Liantis article (Belgian Official Gazette of 25 September 2026), sets 1 January 2027; guidance does not move a commencement set by law and no archived legal text sets 1 April 2027. The gap stays unresolved. Current force not certified.","Cross-check 2026-12-08: liantis-checkinatwork-postponement-2026-09-11 (passage p-21f732a0a8e2cc773b8ef4da, Liantis article of 11 September 2026; guidance, not law) also gives EUR 500,000 excluding VAT as the site threshold under the Programme Act of 30 May 2026, consistent with the consolidated welfare-act-1996 art. 31bis § 2; rsz-dmfa-check-in-at-work (passage p-04e791e223909a40d165830a) refers only to 'a specific threshold amount' without a figure.","Cross-check 2026-12-08 (round I; guidance and advisory opinions, not law): beswic-check-out-at-work-2026-10-09 (Beswic news item of FPS Employment, dated 9 October 2026, passages p-2930d3634d838e7ad836b8fe and p-b278fda4a3de262f73aafe01) says registration on leaving the site becomes mandatory from 1 April 2027 and names the royal decree of 16 September 2026 as the implementing decree that adapts royal-decree-2014-02-11 and operationalises the OUT registration; the RSZ leaflet rsz-ciao-leaflet-construction (undated, passages p-4edcc0eb2095a8d3b70bae2e and p-adb995d376d6050a86c68b41) also gives 1 April 2027. The National Labour Council opinion nar-advice-2465-attendance-registration (advice 2.465 of 21 October 2025 on the draft law and draft royal decree, passages p-1f4a58d40d77313b6530b667 and p-9a3725d80fd54c835bfa2c88) records entry into force at the latest on 1 January 2027 for both drafts, and the High Council opinion hrpbw-advice-281-check-out-construction (advice 281 of 2 June 2026, passage p-23fbd5817c4c90410a355e2d) asks for a sufficiently long transition period. Contradiction: unlike the Liantis article, the Beswic item post-dates the publication of royal-decree-2026-09-16 (Belgian Official Gazette of 25 September 2026), so its 1 April 2027 date cannot be explained as pre-publication guidance; it still differs from the 1 January 2027 commencement in royal-decree-2026-09-16 art. 8 (passage p-234af3c95525b1b18e73b4d0) and Programme Act 2026 arts. 129 and 131. No archived legal text sets 1 April 2027 and guidance does not move a commencement set by law; the gap stays unresolved. Current force not certified.","Cross-check 2026-12-08 (round I; guidance and advisory opinion, not law): beswic-check-out-at-work-2026-10-09 (passage p-2dba88609328825894a05e79) says registration applied from a total site value of EUR 800,000 from 1 April 2014 to 29 February 2016 and EUR 500,000 from 1 March 2016, consistent with threshold-royal-decree-2016-02-15. nar-advice-2465-attendance-registration (passage p-8945046442ec80d69e8d90cc) reports that the 2026 reform changes neither the scope nor the EUR 500,000 excluding VAT threshold. The RSZ leaflet rsz-ciao-leaflet-construction (passage p-4edcc0eb2095a8d3b70bae2e) addresses persons performing works in immovable property or delivering ready-mixed concrete; the legal basis for the ready-mixed concrete wording was not checked in this pass. Current force not certified.","Cross-check 2026-12-08 (round J; guidance, not law): rsz-ciao-employer-page (passages p-adde38ff67dfbc2ddda3fed0 and p-1bf8629313e90e92cfb2937d) also gives EUR 500,000 excluding VAT as the site threshold for IN and OUT registration of works in immovable property (except cleaning) and ready-mix concrete deliveries, consistent with the consolidated welfare-act-1996 art. 31bis § 2 (passage p-d03fc06e3dd6188a0260f476). Its start date of 1 April 2027 differs from the 1 January 2027 commencement in royal-decree-2026-09-16 art. 8 (passage p-234af3c95525b1b18e73b4d0); the gap stays unresolved. Current force not certified.","Cross-check 2026-12-09 (guidance, not law; rsz-checkinatwork-faq-2025-10-15 passages p-7c868be1bb51cd35745f94eb and p-22208fd269158bae3587fb95): on a mixed site RSZ applies the cleaning registration only to persons doing cleaning or maintenance, and Checkinatwork to the others where the sum of the main contracts on the same declaration of works reaches EUR 500,000. How the EUR 500,000 of art. 31bis § 2 is computed in law is not settled by this.","LR5 improvement 2026-12-10: the €800,000 threshold was stated without an end date although it applied only from 1 April 2014 to 29 February 2016. Title, quantity and timing are now bounded to that period with the amending royal decree of 15 February 2016 (arts. 1 and 2) and the consolidated art. 31bis, § 2 as evidence, legalValidity is set (applicationUntil 1 March 2016, exclusive) and the record is marked HISTORICAL. The current €500,000 rule is lk-35dba91e-200a-4627-ae4d-00bff61477f4; no SUPERSEDES edge is stored because that record lies outside this package. The 'Contradiction' line above is relabelled 'Amended'."],"jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"],"evidence":[{"id":"e1","sourceId":"presence-registration-act-2013-12-08","passageId":"p-88bbdde0e3f3c112b0180cd2","quote":"de werkgevers bedoeld in artikel 2,"},{"id":"e2","sourceId":"presence-registration-act-2013-12-08","passageId":"p-88bbdde0e3f3c112b0180cd2","quote":"de zelfstandigen die in de hoedanigheid van aannemer of onderaannemer activiteiten verrichten tijdens de uitvoering van de verwezenlijking van het bouwwerk;"},{"id":"e3","sourceId":"presence-registration-act-2013-12-08","passageId":"p-88bbdde0e3f3c112b0180cd2","quote":"wordt, voor de toepassing van deze afdeling, gelijkgesteld met de bouwdirectie belast met de uitvoering."},{"id":"e4","sourceId":"presence-registration-act-2013-12-08","passageId":"p-88bbdde0e3f3c112b0180cd2","quote":"Deze afdeling is van toepassing op de tijdelijke of mobiele bouwplaatsen waar werken worden uitgevoerd waarvan het totale bedrag exclusief btw gelijk is aan of hoger is dan 800.000 euro."},{"id":"e5","sourceId":"presence-registration-act-2013-12-08","passageId":"p-88bbdde0e3f3c112b0180cd2","quote":"wordt onder tijdelijke of mobiele bouwplaats verstaan : elke plaats waar de werken bedoeld in artikel 30bis"},{"id":"e6","sourceId":"presence-registration-act-2013-12-08","passageId":"p-88bbdde0e3f3c112b0180cd2","quote":"De Koning kan het bedrag bedoeld in het eerste lid wijzigen."},{"id":"e7","sourceId":"presence-registration-act-2013-12-08","passageId":"p-dad4c71f48f81b06a2585811","quote":"de artikelen 6 tot 14 treden in werking op 1 april 2014;"},{"id":"e8","sourceId":"threshold-royal-decree-2016-02-15","passageId":"p-b867fd6f1e76d482cb9acb7a","quote":"wordt het bedrag \"800.000\" vervangen door het bedrag \"500.000\"."},{"id":"e9","sourceId":"threshold-royal-decree-2016-02-15","passageId":"p-08a77652cd60e6a4886c35ed","quote":"Dit besluit treedt in werking op 1 maart 2016."},{"id":"e10","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"waarvan het totale bedrag exclusief btw gelijk is aan of hoger is dan [2 500.000]2 euro."},{"id":"e11","sourceId":"welfare-act-1996","passageId":"p-d03fc06e3dd6188a0260f476","quote":"<KB 2016-02-15/04, art. 1, 033; Inwerkingtreding : 01-03-2016>"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-04-01","evidenceIds":["e7"],"note":"Art. 16, 2° of the Act: arts. 6 to 14, including art. 7 that inserts art. 31bis, in force on 1 April 2014."},"applicationUntil":{"status":"KNOWN","value":"2016-03-01","evidenceIds":["e8","e9"],"note":"Exclusive: from 1 March 2016 the amount is €500,000 (royal decree of 15 February 2016, arts. 1 and 2). The rest of art. 31bis continues; the current text is stated in lk-35dba91e-200a-4627-ae4d-00bff61477f4."},"verifiedOn":"2026-12-10"},"lifecycle":{"state":"HISTORICAL","reason":"States the €800,000 threshold of art. 31bis, § 2 as inserted by the Act of 8 December 2013, which applied from 1 April 2014 to 29 February 2016. The threshold since 1 March 2016 (€500,000) is in lk-35dba91e-200a-4627-ae4d-00bff61477f4."}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### brugel-decision-80-2018-technical-regulations p-fb763a1d084ff40e81c5bcf6 (context by lk-34e5b890-8383-4df1-a88d-968e0ec3910f)

```text
Art. 81. L'utilisateur du réseau de distribution veille à ce que les installations dont il a la
jouissance n'occasionnent pas de risque, de dommage ou de nuisance aux installations du gestionnaire
du réseau de distribution ou de tiers, au-delà des seuils prévus par les normes communément admises.
Le gestionnaire du réseau de distribution peut exiger que l'utilisateur du réseau de distribution prenne
à ses frais des mesures visant à éviter que le fonctionnement des installations dont il a la jouissance
n'influence défavorablement d'autres utilisateurs du réseau de distribution ou le fonctionnement du
réseau. A défaut de mesures prises par l’utilisateur du réseau de distribution, le gestionnaire du réseau
de distribution peut suspendre l’accès dans le respect de la procédure visée à l’article 173.
```

### brugel-decision-80-2018-technical-regulations p-b32e93f1436e33fec4f0bbf1 (cited by lk-34e5b890-8383-4df1-a88d-968e0ec3910f)

```text
Art. 81bis. Le gestionnaire du réseau de distribution installe une armoire équipée de fusibles pour la
protection du branchement lorsque la longueur depuis le réseau de distribution excède 25 mètres en
domaine privé.
L’armoire visée à l’alinéa 1er est installée, en concertation avec l’utilisateur du réseau, en domaine privé
pour autant que l’armoire puisse être installée à un mètre de la séparation avec le domaine public et à
maximum quatre mètres du câble de branchement. Si l’armoire visée à l’alinéa 1er en domaine privé
ne peut pas techniquement être installée, elle est installée en domaine public.
L’armoire visée à l’alinéa 1er fait partie du raccordement.
Les frais d’installation sont à la charge du gestionnaire du réseau de distribution.
Chapitre 2. Prescriptions spécifiques aux raccordements en haute tension
Section 2. 1. Environnement des installations
```

### brugel-decision-80-2018-technical-regulations p-5c4048eb64251cec8e36f1c5 (context by lk-34e5b890-8383-4df1-a88d-968e0ec3910f)

```text
Art. 82. Pour le placement de l’équipement de comptage et de tout autre appareillage faisant
partie du raccordement, l'utilisateur du réseau de distribution met à la disposition du gestionnaire du
réseau de distribution un espace qui répond aux besoins de ce dernier. Les modalités de cette mise à
disposition sont déterminées de commun accord entre les parties concernées.
Sauf accord exprès du gestionnaire du réseau de distribution, la longueur du réseau de distribution en
site privatif est limitée à 15 mètres par câble, calculés à partir de la limite de séparation avec la voie
35 / 169 05/12/2018
publique. L'espace visé à l’alinéa 1er devra, dans ces conditions, intégrer cette contrainte. Le cas
échéant, le gestionnaire du réseau de distribution place une installation dans le site privatif. Cette
installation est considérée comme une construction accessoire à l’entrée de l’immeuble au sens de
l’article 11 du Titre Ier, du Règlement régional d’urbanisme, approuvé par le Gouvernement de la
Région de Bruxelles-Capitale le 21 novembre 2006.
Section 2. 2. Conformité des installations
```

### brugel-decision-80-2018-technical-regulations p-83411fce9b3f65aea7fe6e69 (context by lk-34e5b890-8383-4df1-a88d-968e0ec3910f)

```text
Avis 257 du 8 février 2018 relatif aux propositions de règlements techniques électricité et gaz,
https://www.brugel.brussels/publication/document/avis/2018/fr/AVIS-257-ReglTechniques-2017.pdf
2
AVIS COMPLÉMENTAIRE 257bis du 29 mars 2018 relatif aux propositions de règlements techniques électricité
et gaz présentées par le gestionnaire de réseaux de distribution d’électricité et de gaz, SIBELG,
https://www.brugel.brussels/publication/document/avis/2018/fr/AVIS-257bis-COMPLEMENTAIRE-
REGLTECHNIQUE-2017.pdf
4 / 169 05/12/2018
entrée en vigueur. Ainsi, le processus de révision ayant atteint sa phase finale, une décision
d’approbation ou de refus doit être prise par BRUGEL.
3 Analyse
Dans son avis complémentaire 257bis , BRUGEL a proposé au Gouvernement d’approuver la
proposition de RT de Sibelga. Néanmoins, Brugel a insisté sur le caractère transitoire et non
acquis des modifications proposées, dès lors que plusieurs sujets, tels que la flexibilité, les
véhicules électriques, le stockage, n’ont pas encore atteint de maturité suffisante.
Comme déjà souligné dans plusieurs avis, BRUGEL constate que les RTs actuels nécessitent
une révision structurelle compte tenu l’évolution du marché et l’entrée en vigueur d’un
nouveau cadre européen et fédéral. Dès lors, un travail de révision profonde sera mené dans
les prochains mois.
4 Conclusion
```

### brugel-decision-80-2018-technical-regulations p-7a95581f99253ed223ead086 (cited by lk-34e5b890-8383-4df1-a88d-968e0ec3910f)

```text
Au regard des éléments qui précèdent et à la lumière des avis précités, BRUGEL approuve la
proposition du gestionnaire du réseau de distribution, SIBELGA, de modification de l’arrêté du
Gouvernement de la Région de Bruxelles-Capitale du 23 mai 2014 arrêtant le règlement
technique pour la gestion du réseau de distribution d’électricité en Région de Bruxelles-
Capitale et l’accès à celui-ci et de l’arrêté du Gouvernement de la Région de Bruxelles-Capitale
du 23 mai 2014 arrêtant le règlement technique pour la gestion du réseau de distribution de
gaz en Région de Bruxelles-Capitale et l’accès à celui-ci, introduite le 21 novembre 2017.
Dans le respect de la hiérarchie des normes et donc de la supériorité de l’ordonnance du 23
juillet 2018 entrée en vigueur le 30 septembre 2018, la présente décision remplace, dès lors :
– l’arrêté du 23 mai 2014 du Gouvernement de la Région de Bruxelles- Capitale arrêtant
le règlement technique pour la gestion du réseau de distribution d’électricité en Région
de Bruxelles-Capitale et l’accès à celui-ci ;
– l’arrêté du 23 mai 2014 du Gouvernement de la Région de Bruxelles- Capitale arrêtant
le règlement technique pour la gestion du réseau de distribution de gaz en Région de
Bruxelles-Capitale et l’accès à celui-ci .
La présente décision entre en vigueur le 1er janvier 2019, à l’exception de l’article 267ter du
règlement technique électricité, qui entrera en vigueur à une date décidée par BRUGEL.
* *
*
5 / 169 05/12/2018
```

### brugel-decision-80-2018-technical-regulations p-3143b2b453878a0263d8f9b0 (context by lk-34e5b890-8383-4df1-a88d-968e0ec3910f)

```text
ANNEXE A : Règlement technique pour la gestion du
réseau de distribution d’électricité en Région de Bruxelles-
Capitale et l’accès à celui-ci
Titre I. Dispositions générales
Chapitre 1. Principes généraux
Section 1. 1. Champ d’application et définition
```

### brugel-decision-259-2024-electricity-technical-regulation p-2a1a123a1f9b4e10779e453d (context by lk-34e5b890-8383-4df1-a88d-968e0ec3910f)

```text
Article 1 : D’approuver la proposition de SIBELGA de règlement technique pour la gestion de
réseau de distribution d’électricité et l'accès à celui-ci ;
```

### brugel-decision-259-2024-electricity-technical-regulation p-17d2836c3b9426565496717f (cited by lk-34e5b890-8383-4df1-a88d-968e0ec3910f)

```text
Article 2 : D’abroger toutes les précédentes versions des règlements techniques et de les
remplacer par celui-ci dès son entrée en vigueur ;
```

### brugel-decision-259-2024-electricity-technical-regulation p-1b89c597002ad74e646eaa96 (cited by lk-34e5b890-8383-4df1-a88d-968e0ec3910f)

```text
Article 3 : Que le règlement technique entre en vigueur le 1er avril 2024 ;
```

### brugel-decision-259-2024-electricity-technical-regulation p-3e44f42e476d713c1dc3057e (context by lk-34e5b890-8383-4df1-a88d-968e0ec3910f)

```text
Article 4 : De publier la version approuvée du règlement technique sur son site ainsi qu’au
Moniteur belge.
* *
*
9/9 21/02/2024
```

### presence-registration-act-2013-12-08 p-f59ee867333ff716d23150f1 (context by lk-6df412f6-e660-42d0-a5d9-636afcb042d9)

```text
Art. 6. In hoofdstuk V van dezelfde wet, laatstelijk gewijzigd bij de wet van 6 mei 2009, wordt, na artikel 31, een afdeling 4 ingevoegd, luidende :
" Afdeling 4. Aanwezigheidsregistratiesysteem ".
```

### presence-registration-act-2013-12-08 p-88bbdde0e3f3c112b0180cd2 (cited by lk-6df412f6-e660-42d0-a5d9-636afcb042d9)

```text
Art. 7. In hoofdstuk V, afdeling 4, van dezelfde wet, ingevoegd bij artikel 6, wordt een artikel 31bis ingevoegd, luidende :
" Art. 31bis. § 1. Deze afdeling is van toepassing op :
1° de werkgevers bedoeld in artikel 2, § 1, en de daarmee gelijkgestelde personen die in de hoedanigheid van aannemer of onderaannemer activiteiten verrichten tijdens de uitvoering van de verwezenlijking van het bouwwerk;
2° de werknemers en de daarmee gelijkgestelde personen bedoeld in artikel 2, § 1, tweede lid, die opdrachten uitvoeren voor de in 1° bedoelde werkgevers;
3° de zelfstandigen die in de hoedanigheid van aannemer of onderaannemer activiteiten verrichten tijdens de uitvoering van de verwezenlijking van het bouwwerk;
4° de bouwdirectie belast met het ontwerp, zoals gedefinieerd in artikel 3, § 1, 8° ;
5° de bouwdirectie belast met de uitvoering, zoals gedefinieerd in artikel 3, § 1, 9° ;
6° de bouwdirectie belast met de controle op de uitvoering, zoals gedefinieerd in artikel 3, § 1, 10° ;
7° de coördinator inzake veiligheid en gezondheid tijdens de uitwerkingsfase van het ontwerp van het bouwwerk, zoals gedefinieerd in artikel 3, § 1, 12° ;
8° de coördinator inzake veiligheid en gezondheid tijdens de verwezenlijking van het bouwwerk, zoals gedefinieerd in artikel 3, § 1, 13°.
De aannemer die de aangifte moet doen met toepassing van artikel 30bis van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, wordt, voor de toepassing van deze afdeling, gelijkgesteld met de bouwdirectie belast met de uitvoering.
§ 2. Deze afdeling is van toepassing op de tijdelijke of mobiele bouwplaatsen waar werken worden uitgevoerd waarvan het totale bedrag exclusief btw gelijk is aan of hoger is dan 800.000 euro.
Voor de toepassing van deze afdeling wordt onder tijdelijke of mobiele bouwplaats verstaan : elke plaats waar de werken bedoeld in artikel 30bis, § 1, 1°, a) van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders worden uitgevoerd.
De Koning kan het bedrag bedoeld in het eerste lid wijzigen.".
```

### presence-registration-act-2013-12-08 p-cedfae87ff560ee519290f06 (context by lk-6df412f6-e660-42d0-a5d9-636afcb042d9)

```text
Art. 8. In dezelfde afdeling 4, wordt een artikel 31ter ingevoegd, luidende :
"Art. 31ter. § 1. Voor elke tijdelijke of mobiele bouwplaats wordt de aanwezigheid van elke natuurlijke persoon, zoals bepaald in artikel 31bis, § 1, eerste lid, geregistreerd :
1° door middel van een elektronisch aanwezigheidsregistratiesysteem, hierna het registratiesysteem genoemd, of;
2° door een andere automatische registratiewijze te gebruiken of ter beschikking te stellen van hun onderaannemers, indien dit apparaat gelijkwaardige waarborgen biedt als het registratiesysteem bedoeld in 1° en het bewijs geleverd wordt dat de personen die zich aanbieden op de tijdelijke of mobiele bouwplaats daadwerkelijk worden geregistreerd.
De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, de gelijkwaardige waarborgen waaraan de in het eerste lid, 2° bedoelde registratie ten minste moet beantwoorden.
Het registratiesysteem, bedoeld in het eerste lid, 1°, omvat :
1° een gegevensbank : de gegevensbank beheerd door de overheid die bepaalde gegevens verzamelt met het oog op de controle en de exploitatie van deze gegevens;
2° een registratieapparaat : het apparaat waarin de gegevens kunnen geregistreerd worden en dat toelaat om deze gegevens door te zenden naar de gegevensbank of een systeem dat toelaat om de voormelde gegevens te registreren en door te zenden naar de gegevensbank;
3° een registratiemiddel : het middel dat elke natuurlijke persoon moet gebruiken om zijn identiteit te bewijzen bij de registratie.
§ 2. Het registratiesysteem bedoeld in § 1, eerste lid, 1°, en de registratiewijze, bedoeld in § 1, eerste lid, 2°, geeft de volgende gegevens weer :
1° de identificatiegegevens van de natuurlijke persoon;
2° al naargelang het geval, het adres of de geografische omschrijving van de ligging van de tijdelijke of mobiele bouwplaats;
3° de hoedanigheid waarin een natuurlijke persoon prestaties verricht op de tijdelijke of mobiele bouwplaats;
4° de identificatiegegevens van de werkgever, wanneer de natuurlijke persoon een werknemer is;
5° wanneer de natuurlijke persoon een zelfstandige is, de identificatiegegevens van de natuurlijke persoon of rechtspersoon in wiens opdracht een werk wordt uitgevoerd;
6° het tijdstip van de registratie.
De gegevens bedoeld in dit artikel zijn sociale gegevens van persoonlijke aard als bedoeld in artikel 2, eerste lid, 6°, van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid.
De gegevens worden doorgestuurd naar een gegevensbank die bijgehouden wordt door de door de Koning aangeduide overheid.
De Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg is de verantwoordelijke voor de verwerking van de gegevens als bedoeld in artikel 1, § 4, van de wet van 8 december 1992 tot bescherming van de persoonlijke levenssfeer ten opzichte van de verwerking van persoonsgegevens.
Het registratiesysteem waarborgt dat de gegevens niet meer onmerkbaar gewijzigd kunnen worden na het doorsturen ervan en dat hun integriteit gehandhaafd wordt.
```

### presence-registration-act-2013-12-08 p-684e757d7515ff91cb3daf66 (context by lk-6df412f6-e660-42d0-a5d9-636afcb042d9)

```text
Art. 15. De artikelen 2 tot 10 van de wet van 27 december 2012 tot invoering van de elektronische registratie van aanwezigheden op tijdelijke of mobiele bouwplaatsen worden ingetrokken.
```

### presence-registration-act-2013-12-08 p-dad4c71f48f81b06a2585811 (cited by lk-6df412f6-e660-42d0-a5d9-636afcb042d9)

```text
Art. 16. De bepalingen van deze wet treden in werking als volgt :
1° de artikelen 2 tot 5 treden in werking op 1 januari 2014;
2° de artikelen 6 tot 14 treden in werking op 1 april 2014;
3° de artikelen 1, 15 en 16 treden in werking op de dag waarop deze wet in het Belgisch Staatsblad wordt bekendgemaakt.
Kondigen deze wet af, bevelen dat zij met 's Lands zegel zal worden bekleed en door het Belgisch Staatsblad zal worden bekendgemaakt.
Gegeven te Brussel, 8 december 2013.
FILIP
Van Koningswege :
De Minister van Sociale Zaken,
Mevr. L. ONKELINX
De Minister van Werk,
Mevr. M. DE CONINCK
Met 's Lands zegel gezegeld :
De Minister van Justitie,
Mevr. A. TURTELBOOM
```

### presence-registration-act-2013-12-08 p-b1a5018998a2debb80b4a6d2 (context by lk-6df412f6-e660-42d0-a5d9-636afcb042d9)

```text
Parlementaire werkzaamheden
Zitting 2013-2014. Kamer van volksvertegenwoordigers Stuk. - Wetsontwerp, 53-3053/1. - Amendement, 53-3053/2. - Tekst aangenomen door de commissie, 53-3053/3. - Verslag namens de Commissie, 53-3053/4. - Tekst aangenomen in plenaire vergadering en overgezonden aan de Senaat, 53-3053/5 Integraal verslag. - 7 november 2013. Senaat Ontwerp niet geëvoceerd door de Senaat [5-2329/1]. Tekst aan de Koning ter bekrachtiging voorgelegd op 28 november 2013. <Erratum,M.B. 04-04-2014,Ed. 2,p. 29282>
```

### threshold-royal-decree-2016-02-15 p-1eb093d684096a70339ea3a0 (context by lk-6df412f6-e660-42d0-a5d9-636afcb042d9)

```text
Tekst
```

### threshold-royal-decree-2016-02-15 p-b867fd6f1e76d482cb9acb7a (cited by lk-6df412f6-e660-42d0-a5d9-636afcb042d9)

```text
Artikel 1. In artikel 31bis, § 2, eerste lid, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk, ingevoegd bij de wet van 8 december 2013, wordt het bedrag "800.000" vervangen door het bedrag "500.000".
```

### threshold-royal-decree-2016-02-15 p-08a77652cd60e6a4886c35ed (cited by lk-6df412f6-e660-42d0-a5d9-636afcb042d9)

```text
Art. 2. Dit besluit treedt in werking op 1 maart 2016.
```

### threshold-royal-decree-2016-02-15 p-d55820fbbd57755003e857b6 (context by lk-6df412f6-e660-42d0-a5d9-636afcb042d9)

```text
Art. 3. De minister bevoegd voor Werk en de minister bevoegd voor Sociale Zaken zijn, ieder wat hem betreft, belast met de uitvoering van dit besluit.
```

### welfare-act-1996 p-339778fe3192c901481f11f3 (context by lk-6df412f6-e660-42d0-a5d9-636afcb042d9)

```text
Art. 31. De werkgever is er toe gehouden alle maatregelen vastgesteld ter uitvoering van de artikelen 23,5° en 24 na te leven en te doen naleven door zijn werknemers.
Afdeling 4. [1 - Aanwezigheidsregistratiesysteem]1
----------
(1)<Ingevoegd bij W 2013-12-08/07, art. 6, 026; Inwerkingtreding : 01-01-2014
```

### welfare-act-1996 p-d03fc06e3dd6188a0260f476 (cited by lk-6df412f6-e660-42d0-a5d9-636afcb042d9)

```text
Art. 31bis.[1 § 1. Deze afdeling is van toepassing op :
1° de werkgevers bedoeld in artikel 2, § 1, en de daarmee gelijkgestelde personen die in de hoedanigheid van aannemer of onderaannemer activiteiten verrichten tijdens de uitvoering van de verwezenlijking van het bouwwerk;
2° de werknemers en de daarmee gelijkgestelde personen bedoeld in artikel 2, § 1, tweede lid, die opdrachten uitvoeren voor de in 1° bedoelde werkgevers;
3° de zelfstandigen die in de hoedanigheid van aannemer of onderaannemer activiteiten verrichten tijdens de uitvoering van de verwezenlijking van het bouwwerk;
4° de bouwdirectie belast met het ontwerp, zoals gedefinieerd in artikel 3, § 1, 8° ;
5° de bouwdirectie belast met de uitvoering, zoals gedefinieerd in artikel 3, § 1, 9° ;
6° de bouwdirectie belast met de controle op de uitvoering, zoals gedefinieerd in artikel 3, § 1, 10° ;
7° de coördinator inzake veiligheid en gezondheid tijdens de uitwerkingsfase van het ontwerp van het bouwwerk, zoals gedefinieerd in artikel 3, § 1, 12° ;
8° de coördinator inzake veiligheid en gezondheid tijdens de verwezenlijking van het bouwwerk, zoals gedefinieerd in artikel 3, § 1, 13°.
De aannemer die de aangifte moet doen met toepassing van artikel 30bis van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, wordt, voor de toepassing van deze afdeling, gelijkgesteld met de bouwdirectie belast met de uitvoering.
§ 2. Deze afdeling is van toepassing op de tijdelijke of mobiele bouwplaatsen waar werken worden uitgevoerd waarvan het totale bedrag exclusief btw gelijk is aan of hoger is dan [2 500.000]2 euro.
Voor de toepassing van deze afdeling wordt onder tijdelijke of mobiele bouwplaats verstaan : elke plaats waar de werken bedoeld in artikel 30bis, § 1, 1°, a) van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders worden uitgevoerd.
De Koning kan het bedrag bedoeld in het eerste lid wijzigen.]1
----------
(1)<Ingevoegd bij W 2013-12-08/07, art. 7, 026; Inwerkingtreding : 01-04-2014>
(2)<KB 2016-02-15/04, art. 1, 033; Inwerkingtreding : 01-03-2016>
```

### welfare-act-1996 p-fee3bfac3d569f2235fc79c7 (context by lk-6df412f6-e660-42d0-a5d9-636afcb042d9)

```text
Art. 31ter.[1 § 1. Voor elke tijdelijke of mobiele bouwplaats wordt de aanwezigheid van elke natuurlijke persoon, zoals bepaald in artikel 31bis, § 1, eerste lid, geregistreerd :
1° door middel van een elektronisch aanwezigheidsregistratiesysteem, hierna het registratiesysteem genoemd, of;
2° door een andere automatische registratiewijze te gebruiken of ter beschikking te stellen van hun onderaannemers, indien dit apparaat gelijkwaardige waarborgen biedt als het registratiesysteem bedoeld in 1° en het bewijs geleverd wordt dat de personen die zich aanbieden op de tijdelijke of mobiele bouwplaats daadwerkelijk worden geregistreerd.
De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, de gelijkwaardige waarborgen waaraan de in het eerste lid, 2° bedoelde registratie ten minste moet beantwoorden.
Het registratiesysteem, bedoeld in het eerste lid, 1°, omvat :
1° een gegevensbank : de gegevensbank beheerd door de overheid die bepaalde gegevens verzamelt met het oog op de controle en de exploitatie van deze gegevens;
2° een registratieapparaat : het apparaat waarin de gegevens kunnen geregistreerd worden en dat toelaat om deze gegevens door te zenden naar de gegevensbank of een systeem dat toelaat om de voormelde gegevens te registreren en door te zenden naar de gegevensbank;
3° een registratiemiddel : het middel dat elke natuurlijke persoon moet gebruiken om zijn identiteit te bewijzen bij de registratie.
§ 2. Het registratiesysteem bedoeld in § 1, eerste lid, 1°, en de registratiewijze, bedoeld in § 1, eerste lid, 2°, geeft de volgende gegevens weer :
1° de identificatiegegevens van de natuurlijke persoon;
2° al naargelang het geval, het adres of de geografische omschrijving van de ligging van de tijdelijke of mobiele bouwplaats;
3° de hoedanigheid waarin een natuurlijke persoon prestaties verricht op de tijdelijke of mobiele bouwplaats;
4° de identificatiegegevens van de werkgever, wanneer de natuurlijke persoon een werknemer is;
5° [4 wanneer de natuurlijke persoon een zelfstandige of een helper is, het ondernemingsnummer van diens onderneming of van de onderneming die hij helpt;]4
6° [4 het tijdstip van de registratie van elke aankomst op de tijdelijke of mobiele bouwplaats en dat van elk vertrek van de tijdelijke of mobiele bouwplaats;]4
[4 7° het identificatienummer van de melding van werken bedoeld in artikel 30 van het koninklijk besluit van 27 december 2007 tot uitvoering van het artikel 53 van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen en van de artikelen 12, 30bis en 30ter van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en van artikel 6ter van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk.]4
De gegevens bedoeld in dit artikel zijn sociale gegevens van persoonlijke aard als bedoeld in artikel 2, eerste lid, 6°, van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid.
De gegevens worden doorgestuurd naar een gegevensbank die bijgehouden wordt door de door de Koning aangeduide overheid.
De Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg is de [2 verwerkingsverantwoordelijke zoals bedoeld in artikel 4, 7), van de verordening 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van richtlijn 95/46/EG (algemene verordening gegevensbescherming)]2.
Het registratiesysteem waarborgt dat de gegevens niet meer onmerkbaar gewijzigd kunnen worden na het doorsturen ervan en dat hun integriteit gehandhaafd wordt.
```

