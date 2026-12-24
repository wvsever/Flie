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
  "seconds": 12.2,
  "detail": "run by the remote factory executor at 7296a53ad6c21026990126b5a96b15aec78d6e05"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.5,
  "detail": "run by the remote factory executor at 7296a53ad6c21026990126b5a96b15aec78d6e05"
 }
]
```

## lk-a9fad893-c801-4aa7-bff6-4594d3333a84

- inputSha256: `e83e28e1383ea2c47b037430cea16ac4d222638fea520583b066f31474b17bd3`
- dependencyDigests: `{}`
- passages: pc124-cao-2023-06-26-training-employment/p-8501b18fc85e347f45b1ed25 (context), pc124-cao-2023-06-26-training-employment/p-a4ed2c1628ee403dc0ba43cb (cited), pc124-cao-2023-06-26-training-employment/p-f573d1c050b8c169596ca4b0 (cited), pc124-cao-2023-06-26-training-employment/p-8ea5d14514e0f96309eba9e5 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-b5198522dfd29a11290768f2 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-2c100c88cccbc40878edc7d1 (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-5d5f9851b9e9c4b65444fe68 (context), pc124-cao-2023-06-26-training-employment/p-1cf8d2a2b908a6fecc3002d6 (context), pc124-cao-2023-06-26-training-employment/p-1f69a1b81527a627d3ce11ab (cited), pc124-cao-2023-06-26-training-employment/p-50c3905ee5bfae91ddbb233f (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-e18c42587ddaa2f9ade6ebe8 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-6e3e2857f626a447929f0a1b (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-c54ba54530c301a1630269e6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a9fad893-c801-4aa7-bff6-4594d3333a84","kind":"financial","title":"PC 124 training CAO 2023 art. 42: EUR 55 per training day premium from Constructiv to workers who complete a winter training at the employer's request","actor":{"text":"Construction workers who, at the employer's request, followed a winter training in full and completed it successfully.","evidenceIds":["e1","e2"]},"action":{"text":"Receive from Constructiv a training premium per training day of at least 8 hours; Constructiv's committee sets how to apply and which documents to attach.","evidenceIds":["e1","e3","e4"]},"timing":[{"text":"Valid within the CAO's term, extended to 31 December 2026.","evidenceIds":["e5"]}],"quantities":[{"text":"EUR 55.00 per training day of at least 8 hours.","evidenceIds":["e3"]}],"limitations":["Research package rq-e0f8ed87fc5fc2c1b00b48a753350611 (batch P1-039).","Source is the deposited PC 124 collective agreement of 26 June 2023 on training and employment schemes (181689/CO/124) with the registry's erratum; a collective agreement, not legislation. The source title records a binding royal decree of 12 August 2024 that is not in the archived copy. Art. 82 § 1: fixed term 1 January 2023-31 December 2024, extended to 31 December 2026 by the agreements of 3 July 2025, 11 December 2025 and 5 February 2026 (the last made binding by royal decree of 27 August 2026, archived); art. 1 and Title III chapter 1 (arts. 17-18) are indefinite (art. 82 § 2). What applies from 1 January 2027 is unknown. Financial interventions depend on the separate financing CAO and Constructiv's budget.","Paid by Constructiv, not the employer; interaction with temporary unemployment benefits during winter not researched.","Research proposition only (PROPOSED, review null), not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-a4ed2c1628ee403dc0ba43cb","quote":"Artikel 42. § 1. Constructiv kent aan Article 42. § 1er. Constructiv octroie aux ouvriers"},{"id":"e2","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-a4ed2c1628ee403dc0ba43cb","quote":"een winteropleiding volledig hebben gevolgd en l'employeur, ont suivi intégralement et avec fruit"},{"id":"e3","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-a4ed2c1628ee403dc0ba43cb","quote":"toe van € 55,00 per opleidingsdag van minimaal de 55,00 € par journée de formation de 8 heures"},{"id":"e4","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-f573d1c050b8c169596ca4b0","quote":"statuten van Constructiv bepaalt de regels voor de statuts de Constructiv détermine les modalités"},{"id":"e5","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-2c100c88cccbc40878edc7d1","quote":"§ 3. De huidige overeenkomst verlengt de geldigheidsduur nogmaals tot 31 december 2026 van de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de organisatie van opleidings- en tewerkstellingsstelsels (registratienummer : 181689/CO/124) en wijzigt deze overeenkomst."},{"id":"e6","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-1f69a1b81527a627d3ce11ab","quote":"bepaalde duur. Zij treedt in werking op 1 januari janvier 2023 et prend fin le 31 décembre 2024.\n2023 en verstrijkt op 31 december 2024."},{"id":"e7","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-6e3e2857f626a447929f0a1b","quote":"Zij treedt in werking op 1 januari 2023 en verstrijkt op 31 december 2026"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e6"],"note":"Art. 82, para. 1: the fixed-term parts of the agreement are in force from 1 January 2023. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e7"],"note":"Exclusive. Art. 82, para. 1, as replaced by the agreement of 5 February 2026: the fixed-term parts expire on 31 December 2026. The original end date was 31 December 2024."},"verifiedOn":"2026-12-24"}}
```

## lk-ab74e578-43fc-44f6-b51e-9255bb0d2cf7

- inputSha256: `5b258202e76b45daf7b29c0004fa6dc3f5f4da460b433af6a627e5e293d8127d`
- dependencyDigests: `{}`
- passages: pc124-cao-2023-06-26-training-employment/p-a3f45edcd44a48d541398ef0 (context), pc124-cao-2023-06-26-training-employment/p-e9409f33cbe076d65b62b5ba (cited), pc124-cao-2023-06-26-training-employment/p-d87d4aada5ae01d33d9bd49d (cited), pc124-cao-2023-06-26-training-employment/p-d31e7c07ee34d06eeeadc61c (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-b5198522dfd29a11290768f2 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-2c100c88cccbc40878edc7d1 (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-5d5f9851b9e9c4b65444fe68 (context), pc124-cao-2023-06-26-training-employment/p-1cf8d2a2b908a6fecc3002d6 (context), pc124-cao-2023-06-26-training-employment/p-1f69a1b81527a627d3ce11ab (cited), pc124-cao-2023-06-26-training-employment/p-50c3905ee5bfae91ddbb233f (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-e18c42587ddaa2f9ade6ebe8 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-6e3e2857f626a447929f0a1b (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-c54ba54530c301a1630269e6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ab74e578-43fc-44f6-b51e-9255bb0d2cf7","kind":"threshold","title":"PC 124 training CAO 2023 art. 54 §§ 1-2: a master-mentor accompanies at most 3 workers at once in practical training and at most 9 in theoretical training","actor":{"text":"Master-mentor in a PC 124 master-mentor trajectory.","evidenceIds":["e1"]},"action":{"text":"May accompany at most 3 workers simultaneously for the practical part of the training programme and at most 9 workers simultaneously for the complementary theoretical part adapted to the trade.","evidenceIds":["e1","e2","e4","e5"]},"conditions":[{"text":"The programme is drawn up by employer and mentor with Constructiv, mainly practical hours with complementary theory (art. 53).","evidenceIds":["e3"]}],"timing":[{"text":"Valid within the CAO's term, extended to 31 December 2026.","evidenceIds":["e6"]}],"quantities":[{"text":"Maximum 3 (practical) and 9 (theoretical) workers at the same time.","evidenceIds":["e2","e5"]}],"limitations":["Research package rq-e0f8ed87fc5fc2c1b00b48a753350611 (batch P1-039).","Source is the deposited PC 124 collective agreement of 26 June 2023 on training and employment schemes (181689/CO/124) with the registry's erratum; a collective agreement, not legislation. The source title records a binding royal decree of 12 August 2024 that is not in the archived copy. Art. 82 § 1: fixed term 1 January 2023-31 December 2024, extended to 31 December 2026 by the agreements of 3 July 2025, 11 December 2025 and 5 February 2026 (the last made binding by royal decree of 27 August 2026, archived); art. 1 and Title III chapter 1 (arts. 17-18) are indefinite (art. 82 § 2). What applies from 1 January 2027 is unknown. Financial interventions depend on the separate financing CAO and Constructiv's budget.","Not cited here: art. 54 § 3 (normal wage at the employer's charge for in-company training hours; see proposition lk-e15ee799-de6a-4478-8180-d32db1a8cf9e) and art. 55 (employer premium of EUR 1,000 per year per mentor within Constructiv's budget, not cumulable with the risk-groups CAO premium).","Research proposition only (PROPOSED, review null), not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-e9409f33cbe076d65b62b5ba","quote":"Artikel54. § 1. Voor het deel van het Article 54. § 1er• Pour la partie du programme de"},{"id":"e2","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-e9409f33cbe076d65b62b5ba","quote":"bij artikel 47 gelijktijdig maximaal 3 arbeiders simultanément l'accompagnement de maximum"},{"id":"e3","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-e9409f33cbe076d65b62b5ba","quote":"mentor in samenwerking met Constructiv. Het avec Constructiv. Le programme de formation est"},{"id":"e4","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-d87d4aada5ae01d33d9bd49d","quote":"opleiding aangepast aan het beroep mag een adaptée au métier, un maître-mentor peut assurer"},{"id":"e5","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-d87d4aada5ae01d33d9bd49d","quote":"meester-mentor gelijktijdig maximaal 9 arbeiders simultanément l'accompagnement de maximum"},{"id":"e6","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-2c100c88cccbc40878edc7d1","quote":"§ 3. De huidige overeenkomst verlengt de geldigheidsduur nogmaals tot 31 december 2026 van de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de organisatie van opleidings- en tewerkstellingsstelsels (registratienummer : 181689/CO/124) en wijzigt deze overeenkomst."},{"id":"e7","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-1f69a1b81527a627d3ce11ab","quote":"bepaalde duur. Zij treedt in werking op 1 januari janvier 2023 et prend fin le 31 décembre 2024.\n2023 en verstrijkt op 31 december 2024."},{"id":"e8","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-6e3e2857f626a447929f0a1b","quote":"Zij treedt in werking op 1 januari 2023 en verstrijkt op 31 december 2026"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e7"],"note":"Art. 82, para. 1: the fixed-term parts of the agreement are in force from 1 January 2023. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e8"],"note":"Exclusive. Art. 82, para. 1, as replaced by the agreement of 5 February 2026: the fixed-term parts expire on 31 December 2026. The original end date was 31 December 2024."},"verifiedOn":"2026-12-24"}}
```

## lk-b3e1ccf6-9019-4555-b2b5-255b2de99b53

- inputSha256: `f5b2d76e5549e7f3c7e7e38655b97168a1617b6b232966f9d49625be431b7213`
- dependencyDigests: `{}`
- passages: pc124-cao-2023-06-26-training-employment/p-667fd16a1864ca87c06e47f3 (context), pc124-cao-2023-06-26-training-employment/p-c3ccc7cfe269fd3ef564b407 (cited), pc124-cao-2023-06-26-training-employment/p-1a359b4496003d383c565090 (context), pc124-cao-2023-06-26-training-employment/p-407bcc81d3453d91aa373f0a (cited), pc124-cao-2023-06-26-training-employment/p-2a5b15597b801928e62f343a (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-b5198522dfd29a11290768f2 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-2c100c88cccbc40878edc7d1 (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-5d5f9851b9e9c4b65444fe68 (context), pc124-cao-2023-06-26-training-employment/p-1cf8d2a2b908a6fecc3002d6 (context), pc124-cao-2023-06-26-training-employment/p-1f69a1b81527a627d3ce11ab (cited), pc124-cao-2023-06-26-training-employment/p-50c3905ee5bfae91ddbb233f (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-e18c42587ddaa2f9ade6ebe8 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-6e3e2857f626a447929f0a1b (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-c54ba54530c301a1630269e6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b3e1ccf6-9019-4555-b2b5-255b2de99b53","kind":"financial","title":"PC 124 training CAO 2023 art. 39 § 4: the EUR 25 per hour advance is topped up by the difference between the regional wage-cost intervention and EUR 15","actor":{"text":"PC 124 company whose workers' weekday training reaches the minimum duration of trainings recognised for paid educational leave and which mandates Constructiv under the 'reimbursement-subrogation' system (art. 39 § 3).","evidenceIds":["e1","e2"]},"action":{"text":"Where the training gives rise to a wage-cost intervention by the competent regional or community authorities and is not in-company training, the EUR 25 per hour advance is supplemented by an amount equal to the difference between the regional intervention and EUR 15.","evidenceIds":["e2","e3","e4","e5"]},"timing":[{"text":"The supplement is paid at the final settlement before the end of the quarter following the 1 September-31 August period of art. 38 § 2.","evidenceIds":["e6"]},{"text":"Valid within the CAO's term, extended to 31 December 2026.","evidenceIds":["e7"]}],"limitations":["Research package rq-e0f8ed87fc5fc2c1b00b48a753350611 (batch P1-039).","Source is the deposited PC 124 collective agreement of 26 June 2023 on training and employment schemes (181689/CO/124) with the registry's erratum; a collective agreement, not legislation. The source title records a binding royal decree of 12 August 2024 that is not in the archived copy. Art. 82 § 1: fixed term 1 January 2023-31 December 2024, extended to 31 December 2026 by the agreements of 3 July 2025, 11 December 2025 and 5 February 2026 (the last made binding by royal decree of 27 August 2026, archived); art. 1 and Title III chapter 1 (arts. 17-18) are indefinite (art. 82 § 2). What applies from 1 January 2027 is unknown. Financial interventions depend on the separate financing CAO and Constructiv's budget.","Paid educational leave (now regionalised: Flemish training leave, Walloon and Brussels CEP) rules not read; the formula wording ('difference between ... and EUR 15') is ambiguous as to sign and was not verified against Constructiv practice. Employers owing sums to Constructiv (including stamps) are excluded until regularised (art. 39 § 2).","Research proposition only (PROPOSED, review null), not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-c3ccc7cfe269fd3ef564b407","quote":"opleidingen erkend in het kader van de regeling formations reconnues dans le cadre de la"},{"id":"e2","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-c3ccc7cfe269fd3ef564b407","quote":"gelijk aan € 25 per effectief gevolgd opleidingsuur constituée d'un acompte égal à 25,00 € par heure"},{"id":"e3","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-407bcc81d3453d91aa373f0a","quote":"§ 4. Als de opleiding aanleiding geeft tot een § 4. Lorsque la formation donne lieu à une"},{"id":"e4","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-407bcc81d3453d91aa373f0a","quote":"zover het niet om een bedrijfsinterne opleiding gaat, salarial et pour autant qu'il ne s'agisse pas d'une"},{"id":"e5","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-407bcc81d3453d91aa373f0a","quote":"tegemoetkoming van de gewestelijke overheden en autorités régionales et le montant de 15,00 €. Ce"},{"id":"e6","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-407bcc81d3453d91aa373f0a","quote":"afrekening die plaatsvindt vóór het einde van het du trimestre qui suit la période visée à l'article 38,"},{"id":"e7","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-2c100c88cccbc40878edc7d1","quote":"§ 3. De huidige overeenkomst verlengt de geldigheidsduur nogmaals tot 31 december 2026 van de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de organisatie van opleidings- en tewerkstellingsstelsels (registratienummer : 181689/CO/124) en wijzigt deze overeenkomst."},{"id":"e8","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-1f69a1b81527a627d3ce11ab","quote":"bepaalde duur. Zij treedt in werking op 1 januari janvier 2023 et prend fin le 31 décembre 2024.\n2023 en verstrijkt op 31 december 2024."},{"id":"e9","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-6e3e2857f626a447929f0a1b","quote":"Zij treedt in werking op 1 januari 2023 en verstrijkt op 31 december 2026"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e8"],"note":"Art. 82, para. 1: the fixed-term parts of the agreement are in force from 1 January 2023. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e9"],"note":"Exclusive. Art. 82, para. 1, as replaced by the agreement of 5 February 2026: the fixed-term parts expire on 31 December 2026. The original end date was 31 December 2024."},"verifiedOn":"2026-12-24"}}
```

## lk-b426181c-df27-4fe4-ab00-f89406c6d538

- inputSha256: `e9376ef12482f666ee0c353146b2d55ff0f7e59e9db07d3f1b44ecbb9495eddf`
- dependencyDigests: `{}`
- passages: pc124-cao-2023-06-26-training-employment/p-177ed527e5742e84cee5e772 (context), pc124-cao-2023-06-26-training-employment/p-25e088715bef206eaaddba10 (cited), pc124-cao-2023-06-26-training-employment/p-e87364401f58e911993b397b (cited), pc124-cao-2023-06-26-training-employment/p-9fb7d284a495a802198491a8 (cited), pc124-cao-2023-06-26-training-employment/p-eef3771984463551c03ab672 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-b5198522dfd29a11290768f2 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-2c100c88cccbc40878edc7d1 (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-5d5f9851b9e9c4b65444fe68 (context), pc124-cao-2023-06-26-training-employment/p-1cf8d2a2b908a6fecc3002d6 (context), pc124-cao-2023-06-26-training-employment/p-1f69a1b81527a627d3ce11ab (cited), pc124-cao-2023-06-26-training-employment/p-50c3905ee5bfae91ddbb233f (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-e18c42587ddaa2f9ade6ebe8 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-6e3e2857f626a447929f0a1b (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-c54ba54530c301a1630269e6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b426181c-df27-4fe4-ab00-f89406c6d538","kind":"definition","title":"PC 124 training CAO 2023 arts. 27-28: digital training (classroom or remote), at most 20 participants, minimum 2 hours","actor":{"text":"PC 124 blue-collar workers following digital training (all or part of a trade or safety training using digital tools, in person or remotely).","evidenceIds":["e1"]},"action":{"text":"Digital training may be followed in a training centre meeting the CAO's conditions or on company premises; the number of participants may not exceed 20.","evidenceIds":["e2","e3","e4"]},"timing":[{"text":"Valid within the CAO's term, extended to 31 December 2026.","evidenceIds":["e6"]}],"quantities":[{"text":"Minimum duration 2 hours, by derogation from the 4-hour minimum of art. 20 § 2; maximum 20 participants.","evidenceIds":["e4","e5"]}],"limitations":["Research package rq-e0f8ed87fc5fc2c1b00b48a753350611 (batch P1-039).","Source is the deposited PC 124 collective agreement of 26 June 2023 on training and employment schemes (181689/CO/124) with the registry's erratum; a collective agreement, not legislation. The source title records a binding royal decree of 12 August 2024 that is not in the archived copy. Art. 82 § 1: fixed term 1 January 2023-31 December 2024, extended to 31 December 2026 by the agreements of 3 July 2025, 11 December 2025 and 5 February 2026 (the last made binding by royal decree of 27 August 2026, archived); art. 1 and Title III chapter 1 (arts. 17-18) are indefinite (art. 82 § 2). What applies from 1 January 2027 is unknown. Financial interventions depend on the separate financing CAO and Constructiv's budget.","Research proposition only (PROPOSED, review null), not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-25e088715bef206eaaddba10","quote":"Artikel27. Onder digitale opleiding in de zin van Article 27. Par formation digitale au sens de cette"},{"id":"e2","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-e87364401f58e911993b397b","quote":"Deze kan door de arbeider worden gevolgd in een Elle peut être suivie par l'ouvrier dans un centre de"},{"id":"e3","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-e87364401f58e911993b397b","quote":"lokalen van de onderneming. Om de kwaliteit van l'entreprise. Afin d'assurer une formation de"},{"id":"e4","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-e87364401f58e911993b397b","quote":"deelnemers niet meer dan 20 bedragen. dépasser 20 personnes."},{"id":"e5","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-9fb7d284a495a802198491a8","quote":"Artikel 28. In afwijking van artikel20, § 2, bedraagt Article 28. Par dérogation à l'article 20, § 2, une"},{"id":"e6","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-2c100c88cccbc40878edc7d1","quote":"§ 3. De huidige overeenkomst verlengt de geldigheidsduur nogmaals tot 31 december 2026 van de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de organisatie van opleidings- en tewerkstellingsstelsels (registratienummer : 181689/CO/124) en wijzigt deze overeenkomst."},{"id":"e7","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-1f69a1b81527a627d3ce11ab","quote":"bepaalde duur. Zij treedt in werking op 1 januari janvier 2023 et prend fin le 31 décembre 2024.\n2023 en verstrijkt op 31 december 2024."},{"id":"e8","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-6e3e2857f626a447929f0a1b","quote":"Zij treedt in werking op 1 januari 2023 en verstrijkt op 31 december 2026"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e7"],"note":"Art. 82, para. 1: the fixed-term parts of the agreement are in force from 1 January 2023. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e8"],"note":"Exclusive. Art. 82, para. 1, as replaced by the agreement of 5 February 2026: the fixed-term parts expire on 31 December 2026. The original end date was 31 December 2024."},"verifiedOn":"2026-12-24"}}
```

## lk-b7fcb44c-2bfe-42f8-92e6-85f94377c19b

- inputSha256: `01abb57b09466770aedb4161ad47612914a9adc5f29d0be500828a5339dea59f`
- dependencyDigests: `{}`
- passages: pc124-cao-2022-02-10-rest-days/p-25b99353b854ec237609eab0 (context), pc124-cao-2022-02-10-rest-days/p-7352adf1053ac28ec40082b1 (cited), pc124-cao-2022-02-10-rest-days/p-dd14893b35b332ad0ec5171a (context), pc124-cao-2022-02-10-rest-days/p-a30b534b88d30c600c4ab9a5 (context), pc124-cao-2022-02-10-rest-days/p-3fa9430cf8d5eb6e09a6ade9 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-b7fcb44c-2bfe-42f8-92e6-85f94377c19b","kind":"deadline","title":"PC 124 rest days (CAO 10 February 2022 art. 8): employer's notice period suspended during the rest days in listed year-end periods","actor":{"text":"PC 124 employer that gave notice of termination.","evidenceIds":["e1"]},"action":{"text":"The notice period is suspended during the rest days granted under this CAO and royal decree no. 213 that fall within the listed periods.","evidenceIds":["e1","e2"]},"timing":[{"text":"Listed periods: 3-6 January 2023; 26 December 2023-5 January 2024; 23 December 2024-3 January 2025; 22 December 2025-2 January 2026; 21-31 December 2026.","evidenceIds":["e3","e4"]}],"limitations":["Research package rq-89d488793b475d296b4331426c277598 (batch P1-039).","Source is the deposited PC 124 collective agreement of 10 February 2022 on reduction of working time (172954/CO/124), not legislation. It was declared generally binding by royal decree of 8 January 2023 (archived as pc124-rest-days-cao-binding-2023-01-08, Official Gazette 30 March 2023; not re-read here). Art. 15: fixed term from 1 January 2023 to 31 December 2026. The 2026 rest days were replaced by the agreement of 28 October 2025 (196413/CO/124; regimes A and B); rest days 2027-2028 are governed by a new agreement of 2 July 2026 (200903/CO/124). From 2027 this agreement no longer applies.","Notice given by the worker is not mentioned. Rest days of the 2026 regime A/B outside 21-31 December 2026 (April 2026) are not in the listed periods; effect unverified.","Research proposition only (PROPOSED, review null), not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-7352adf1053ac28ec40082b1","quote":"Artikel 8. De opzeggingstermijn betekend door de Article 8. Le préavis notifié par l'employeur est"},{"id":"e2","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-7352adf1053ac28ec40082b1","quote":"werkgever wordt geschorst tijdens de rustdagen die suspendu pendant les jours de repos octroyés en"},{"id":"e3","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-7352adf1053ac28ec40082b1","quote":"In de periode van 3 januari 2023 tot en met 6 Dans la période allant du 3 janvier 2023"},{"id":"e4","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-7352adf1053ac28ec40082b1","quote":"In de periode van 21 december 2026 tot en met Dans la période allant du 21 décembre 2026"},{"id":"e5","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-3fa9430cf8d5eb6e09a6ade9","quote":"bepaalde duur. Ze treedt in werking op 1 januari déterminée. Elle entre en vigueur le 1er janvier 2023\n2023 en verstrijkt op 31 december 2026."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e5"],"note":"Art. 15: the agreement is in force from 1 January 2023. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e5"],"note":"Exclusive. Art. 15: the agreement expires on 31 December 2026."},"verifiedOn":"2026-12-24"}}
```

## lk-c0b84be1-b3ef-4655-a6e8-f338ff45fb2d

- inputSha256: `6b43ad640c5831ead4f57f6c163d7322c855edeacc0f6a92bffdb34c1a17dc6e`
- dependencyDigests: `{}`
- passages: pc124-cao-2022-02-10-rest-days/p-c89af1ce21c86c717ef93d59 (context), pc124-cao-2022-02-10-rest-days/p-5b148db204f41c7b1443fd94 (cited), pc124-cao-2022-02-10-rest-days/p-5d704fe8263ff675637d7fb4 (context), pc124-cao-2022-02-10-rest-days/p-bd68af8a082ff3d07fece8fc (context), pc124-cao-2022-02-10-rest-days/p-3f393ad6fdbfe1edc9a604d4 (cited), pc124-cao-2022-02-10-rest-days/p-ac57612adb7813d35421d999 (context), pc124-cao-2022-02-10-rest-days/p-a30b534b88d30c600c4ab9a5 (context), pc124-cao-2022-02-10-rest-days/p-3fa9430cf8d5eb6e09a6ade9 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-c0b84be1-b3ef-4655-a6e8-f338ff45fb2d","kind":"prohibition","title":"PC 124 rest days 2023-2026 (CAO 10 February 2022 art. 3): working on the collective rest days is prohibited, with three exceptions","actor":{"text":"PC 124 employer. Art. 1, third paragraph, extends the agreement to agency workers placed with a PC 124 undertaking and to the temporary-work agency that places them ('het uitzendkantoor dat hen ter beschikking stelt'); art. 3 does not say whether the user undertaking or the agency bears the prohibition for agency workers.","evidenceIds":["e1","e7","e8"]},"action":{"text":"Must not employ the workers on the art. 2 rest days.","evidenceIds":["e1"]},"exceptions":[{"text":"Allowed when the company usually has a period of intense activity at the time of the rest days; when the workers handle customer service at building-materials traders (excluding transport); and where Sunday work is allowed under art. 12 of the Labour Act of 16 March 1971.","evidenceIds":["e2","e3","e4","e5","e6"]}],"limitations":["Research package rq-89d488793b475d296b4331426c277598 (batch P1-039).","Source is the deposited PC 124 collective agreement of 10 February 2022 on reduction of working time (172954/CO/124), not legislation. It was declared generally binding by royal decree of 8 January 2023 (archived as pc124-rest-days-cao-binding-2023-01-08, Official Gazette 30 March 2023; not re-read here). Art. 15: fixed term from 1 January 2023 to 31 December 2026. The 2026 rest days were replaced by the agreement of 28 October 2025 (196413/CO/124; regimes A and B); rest days 2027-2028 are governed by a new agreement of 2 July 2026 (200903/CO/124). From 2027 this agreement no longer applies.","Working on a rest day under an exception gives a right to compensatory rest (art. 4, separate proposition).","Research proposition only (PROPOSED, review null), not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist.","LR5 improvement 2026-12-11: the actor now cites art. 1, third paragraph, and names the temporary-work agency as well as the user undertaking."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-5b148db204f41c7b1443fd94","quote":"Artikel 3. Het is verboden de bij artikel 1 bedoelde Article 3. II est interdit d'occuper des ouvriers visés"},{"id":"e2","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-5b148db204f41c7b1443fd94","quote":"1° Wanneer de ondernemingen waarin ze 1° Lorsque les entreprises dans lesquelles ils sont"},{"id":"e3","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-5b148db204f41c7b1443fd94","quote":"intense activiteit kennen op het ogenblik van de période d'intense activité à l'époque de l'octroi"},{"id":"e4","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-5b148db204f41c7b1443fd94","quote":"2° Wanneer zij belast zijn met de klantendienst bij 2° Lorsqu'ils sont chargés du service à la clientèle"},{"id":"e5","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-5b148db204f41c7b1443fd94","quote":"uitzondering van het vervoer; l'exclusion du transport;"},{"id":"e6","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-5b148db204f41c7b1443fd94","quote":"3° In de gevallen waar arbeid op zondag is 3° Dans les cas où le travail est autorisé le"},{"id":"e7","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-3f393ad6fdbfe1edc9a604d4","quote":"Deze cao is eveneens van toepassing op de Cette CCT s'applique également aux intérimaires"},{"id":"e8","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-3f393ad6fdbfe1edc9a604d4","quote":"bedoeld in het 1e lid, en op het uitzendkantoor dat aux agences d'intérim qui les mettent à disposition."},{"id":"e9","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-3fa9430cf8d5eb6e09a6ade9","quote":"bepaalde duur. Ze treedt in werking op 1 januari déterminée. Elle entre en vigueur le 1er janvier 2023\n2023 en verstrijkt op 31 december 2026."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e9"],"note":"Art. 15: the agreement is in force from 1 January 2023. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e9"],"note":"Exclusive. Art. 15: the agreement expires on 31 December 2026."},"verifiedOn":"2026-12-24"}}
```

## lk-c31dec2d-91cf-478a-9747-2b3d679f0e55

- inputSha256: `fec2811eaf0bbbf571f546adabcec5d2911d8241ea0feaec9cd15f674c98ced7`
- dependencyDigests: `{}`
- passages: pc124-cao-2023-06-26-training-employment/p-3c7b8a0ff32d6c0975115112 (context), pc124-cao-2023-06-26-training-employment/p-fe705578bd3ff753e5f654f9 (cited), pc124-cao-2023-06-26-training-employment/p-5681b932c8176face94b4ec8 (cited), pc124-cao-2023-06-26-training-employment/p-3550d1190688d5db423e9fb8 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-b5198522dfd29a11290768f2 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-2c100c88cccbc40878edc7d1 (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-5d5f9851b9e9c4b65444fe68 (context), pc124-cao-2023-06-26-training-employment/p-1cf8d2a2b908a6fecc3002d6 (context), pc124-cao-2023-06-26-training-employment/p-1f69a1b81527a627d3ce11ab (cited), pc124-cao-2023-06-26-training-employment/p-50c3905ee5bfae91ddbb233f (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-e18c42587ddaa2f9ade6ebe8 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-6e3e2857f626a447929f0a1b (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-c54ba54530c301a1630269e6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c31dec2d-91cf-478a-9747-2b3d679f0e55","kind":"definition","title":"PC 124 training CAO 2023 art. 47: master-mentor is a qualified worker with 8 hours of Constructiv-recognised pedagogical training, a validation title or a teaching diploma","actor":{"text":"Qualified blue-collar worker of the company acting as master-mentor for the accompanied worker.","evidenceIds":["e1","e2"]},"action":{"text":"Is responsible for supervising, following up and training the worker and must have followed a Constructiv-recognised pedagogical training of at least 8 hours, or hold a certificate of experience (validation of competences) or a teaching diploma.","evidenceIds":["e1","e2","e3","e4","e5"]},"exceptions":[{"text":"The employer meeting these conditions may act as master-mentor if no qualified worker meets them or wishes to, or if the young worker is the company's first employee (art. 47 § 2, context).","evidenceIds":["e6"]}],"timing":[{"text":"Valid within the CAO's term, extended to 31 December 2026.","evidenceIds":["e7"]}],"limitations":["Research package rq-e0f8ed87fc5fc2c1b00b48a753350611 (batch P1-039).","Source is the deposited PC 124 collective agreement of 26 June 2023 on training and employment schemes (181689/CO/124) with the registry's erratum; a collective agreement, not legislation. The source title records a binding royal decree of 12 August 2024 that is not in the archived copy. Art. 82 § 1: fixed term 1 January 2023-31 December 2024, extended to 31 December 2026 by the agreements of 3 July 2025, 11 December 2025 and 5 February 2026 (the last made binding by royal decree of 27 August 2026, archived); art. 1 and Title III chapter 1 (arts. 17-18) are indefinite (art. 82 § 2). What applies from 1 January 2027 is unknown. Financial interventions depend on the separate financing CAO and Constructiv's budget.","Research proposition only (PROPOSED, review null), not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-fe705578bd3ff753e5f654f9","quote":"Artikel 47. § 1. De verantwoordelijkheid voor de Article 47. § 1er. La responsabilité de"},{"id":"e2","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-fe705578bd3ff753e5f654f9","quote":"arbeider wordt toevertrouwd aan een geschoolde l'ouvrier est confiée à un ouvrier qualifié de"},{"id":"e3","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-fe705578bd3ff753e5f654f9","quote":"De geschoolde arbeider moet een door Constructiv Cet ouvrier qualifié de l'entreprise doit avoir suivi"},{"id":"e4","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-fe705578bd3ff753e5f654f9","quote":"erkende pedagogische opleiding van een minimale une formation pédagogique à l'accompagnement"},{"id":"e5","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-fe705578bd3ff753e5f654f9","quote":"ervaringsbewijs of een pedagogisch diploma Constructiv ou avoir un titre de validation de"},{"id":"e6","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-5681b932c8176face94b4ec8","quote":"§ 2. De bij artikel 1 van deze overeenkomst § 2. L'employeur visé à l'article 1er de cette"},{"id":"e7","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-2c100c88cccbc40878edc7d1","quote":"§ 3. De huidige overeenkomst verlengt de geldigheidsduur nogmaals tot 31 december 2026 van de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de organisatie van opleidings- en tewerkstellingsstelsels (registratienummer : 181689/CO/124) en wijzigt deze overeenkomst."},{"id":"e8","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-1f69a1b81527a627d3ce11ab","quote":"bepaalde duur. Zij treedt in werking op 1 januari janvier 2023 et prend fin le 31 décembre 2024.\n2023 en verstrijkt op 31 december 2024."},{"id":"e9","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-6e3e2857f626a447929f0a1b","quote":"Zij treedt in werking op 1 januari 2023 en verstrijkt op 31 december 2026"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e8"],"note":"Art. 82, para. 1: the fixed-term parts of the agreement are in force from 1 January 2023. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e9"],"note":"Exclusive. Art. 82, para. 1, as replaced by the agreement of 5 February 2026: the fixed-term parts expire on 31 December 2026. The original end date was 31 December 2024."},"verifiedOn":"2026-12-24"}}
```

## lk-c3dc6a5e-5961-48aa-a30c-6aa198fe2426

- inputSha256: `b2e34b3907b14bf6c36fc3e70f0e1feab926d5c8fa5f7cab61d2d9c22fca62a5`
- dependencyDigests: `{}`
- passages: pc124-cao-2026-07-02-rest-days/p-ee08ed2f68b95b4bcaf935f1 (context), pc124-cao-2026-07-02-rest-days/p-3083ccfa31ebbd64494e812b (cited), pc124-cao-2026-07-02-rest-days/p-153ebf54326a9a1a58166e7b (cited), pc124-cao-2026-07-02-rest-days/p-050ea9750804db43f089030d (cited), pc124-cao-2026-07-02-rest-days/p-765ef5c26c137eee7503429b (cited), pc124-cao-2026-07-02-rest-days/p-16b28aaf460b2aeeee17c393 (cited), pc124-cao-2026-07-02-rest-days/p-ef14e3b6199bdd0c02ca804d (cited), pc124-cao-2026-07-02-rest-days/p-e72824f537129fe39b9fc29e (cited), pc124-cao-2026-07-02-rest-days/p-78edadedb095c624f30e634f (context), pc124-cao-2026-07-02-rest-days/p-8e796c9308e33012be9f24c4 (context), pc124-cao-2026-07-02-rest-days/p-df0c2846f757a89324db3862 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-c3dc6a5e-5961-48aa-a30c-6aa198fe2426","kind":"obligation","title":"PC 124 rest days 2027-2028 (CAO 2 July 2026 arts. 1-3): six collective rest days per year besides the royal decree no. 213 days; 2027 dates by regime A (Flanders, German-speaking municipalities) or B (Wallonia), Brussels decided at company level","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-3083ccfa31ebbd64494e812b","quote":"Arbeidsduurvermindering Réduction de la durée du travail"},{"id":"e2","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-153ebf54326a9a1a58166e7b","quote":"komst is vantoepassing op de werkgevers van de travail s'applique aux employeurs des"},{"id":"e3","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-153ebf54326a9a1a58166e7b","quote":"eveneens van toepassing op de uitzendkrachten également aux intérimaires occupés chez une"},{"id":"e4","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-050ea9750804db43f089030d","quote":"Artikel 2. Onverminderd het aantal rustdagen Article 2. Sans préjudice du nombre de jours de"},{"id":"e5","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-050ea9750804db43f089030d","quote":"koninklijk besluit nr. 213van 26 september 1983 royal n° 213 du 26 septembre 1983 relatif à la"},{"id":"e6","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-765ef5c26c137eee7503429b","quote":"artikel 1 bedoelde arbeiders recht op 6 droit à 6 jours de repos pour chaque année de la"},{"id":"e7","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-765ef5c26c137eee7503429b","quote":"rustdagen voor elkjaarin de periode 2027-2028. période 2027-2028."},{"id":"e8","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-16b28aaf460b2aeeee17c393","quote":"Artikel 3. Voor 2027 moeten de rustdagen Article 3. Pour 2027, les jours de repos visés à"},{"id":"e9","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-16b28aaf460b2aeeee17c393","quote":"Dinsdag 30 maart 2027; Le mardi 30 mars 2027;"},{"id":"e10","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-16b28aaf460b2aeeee17c393","quote":"Woensdag 31 maart 2027; Le mercredi 31 mars 2027;"},{"id":"e11","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-16b28aaf460b2aeeee17c393","quote":"Dinsdag 4 mei 2027; Le mardi 4 mai 2027 ;"},{"id":"e12","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-16b28aaf460b2aeeee17c393","quote":"Woensdag 5 mei 2027; Le mercredi 5 mai 2027;"},{"id":"e13","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-16b28aaf460b2aeeee17c393","quote":"Dinsdag 28 december 2027; Le mardi 28 décembre 2027 ;"},{"id":"e14","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-16b28aaf460b2aeeee17c393","quote":"Vrijdag 31 december 2027. Le vendredi 31 décembre 2027."},{"id":"e15","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-ef14e3b6199bdd0c02ca804d","quote":"vestigingseenheden, gelegen in het Vlaamse d'établissement, situées dans la Région"},{"id":"e16","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-ef14e3b6199bdd0c02ca804d","quote":"Duitstalige Gemeenschap, van de Communauté germanophone, des entreprises"},{"id":"e17","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-ef14e3b6199bdd0c02ca804d","quote":"Gewest (met uitzondering van de gemeenten die Wallonne des entreprises visées à l'article 1er (à"},{"id":"e18","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-ef14e3b6199bdd0c02ca804d","quote":"afwijking bepaald op ondernemingsvlak"},{"id":"e19","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-e72824f537129fe39b9fc29e","quote":"gelegen in het Brussels Gewest, van de situées en Région de Bruxelles-Capitale des"},{"id":"e20","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-e72824f537129fe39b9fc29e","quote":"toepasselijke regime (A of B) bepaald op applicable (A ou B) est déterminé au niveau de"},{"id":"e21","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-df0c2846f757a89324db3862","quote":"Ze treedt in werking op 1 november 2026 en entre en vigueur le 1er novembre 2026 et expire le"},{"id":"e22","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-df0c2846f757a89324db3862","quote":"verstrijkt op 31 december 2028. 31 décembre 2028."},{"id":"e23","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-df0c2846f757a89324db3862","quote":"Ze treedt in werking op 1 november 2026 en entre en vigueur le 1er novembre 2026 et expire le\nverstrijkt op 31 december 2028."}],"actor":{"text":"Employers of undertakings under Joint Committee 124 (construction) and the blue-collar workers they employ; also temporary agency workers placed with such an undertaking and the agency that places them.","evidenceIds":["e2","e3"]},"action":{"text":"Grant 6 collective rest days for each of the years 2027 and 2028 as working-time reduction, in addition to the rest days fixed under art. 2 of royal decree no. 213 of 26 September 1983; in 2027 the days must be taken on the dates of regime A or regime B.","evidenceIds":["e1","e4","e5","e6","e7","e8"]},"conditions":[{"text":"Regime A applies to workers employed in establishment units in the Flemish Region and in the municipalities of the German-speaking Community; regime B to workers employed in establishment units in the Walloon Region (except the German-speaking municipalities); in both cases unless a company-level derogation under art. 4 applies.","evidenceIds":["e15","e16","e17","e18"]},{"text":"For workers employed in establishment units in the Brussels-Capital Region the applicable regime (A or B) is determined at company level under art. 5.","evidenceIds":["e19","e20"]}],"timing":[{"text":"2027 regime A: Tuesday 30 and Wednesday 31 March 2027 and 28, 29, 30 and 31 December 2027. 2027 regime B: Tuesday 4 and Wednesday 5 May 2027 and 28, 29, 30 and 31 December 2027.","evidenceIds":["e9","e10","e11","e12","e13","e14"]},{"text":"The agreement is in force from 1 November 2026 to 31 December 2028.","evidenceIds":["e21","e22"]}],"quantities":[{"text":"6 rest days per calendar year in 2027 and in 2028.","evidenceIds":["e6","e7"]}],"limitations":["Research package rq-b0e6a6da72b8b1f53883dfd2e0ffc00e (batch P1-041). Assigned passages cited: p-3083ccfa31ebbd64494e812b (title), p-153ebf54326a9a1a58166e7b (art. 1), p-16b28aaf460b2aeeee17c393, p-ef14e3b6199bdd0c02ca804d and p-e72824f537129fe39b9fc29e (art. 3), p-df0c2846f757a89324db3862 (art. 19). Art. 2 (p-050ea9750804db43f089030d, p-765ef5c26c137eee7503429b) is a context passage; the index splits it and labels the second half 'Art. 1'.","Deposited sectoral collective agreement (CAO) of Joint Committee 124 of 2 July 2026 on reduction of working time (rest days 2027-2028), registration number 200903/CO/124, deposited 9 July 2026 and registered 16 July 2026; it is a collective agreement, not legislation. Art. 19: concluded for a fixed term, in force 1 November 2026 and expiring 31 December 2028. An erratum decided on 24 November 2026 (p-ee08ed2f68b95b4bcaf935f1) replaces the reference to 'artikel 3' in art. 8, 1° and 2°, by 'artikel 7' and the reference to 'artikel 11' in art. 14, 5° by 'artikel 15'. The Gazette deposit notice of 17 August 2026 (archived as cao-deposit-notice-2026-08-17) lists the agreement with validity 01/11/2026 to 31/12/2028. No royal decree declaring this agreement generally binding is archived; FOD WASO's agreement search, read 8 December 2026 (not archived), shows the binding declaration as requested with no royal decree yet, so the agreement is not shown to be generally binding.","Predecessor: the CAO of 10 February 2022 (172954/CO/124), declared generally binding by royal decree of 8 January 2023 (archived as pc124-rest-days-cao-binding-2023-01-08, Official Gazette 30 March 2023), governed the rest days 2023-2026; the equivalent 2022 provisions have their own propositions (for example lk-ef4f5403, lk-c0b84be1, lk-ed95c563, lk-91adaa61, lk-e4935b41, lk-c81f3777, lk-2b169cbb). This agreement covers only 2027 and 2028.","The 6 rest days of royal decree no. 213 for 2027 and 2028 are fixed separately by the royal decree of 4 October 2026 (archived as pc124-rest-days-royal-decree-2026-10-04; for example 2-5 and 12 November and 24 December 2027); they are covered by batch P1-042 and are not part of this proposition. Together a PC 124 worker would have 12 collective rest days per year, but that total is an inference, not a statement in either text.","Regime B dates in December 2027 are 28-31 December like regime A; the intermediate lines for 29 and 30 December were read but not all quoted.","The archived PDF is a two-column Dutch/French text extracted line by line, so Dutch and French fragments share lines; evidence quotes are short fragments on one extracted line and keep OCR errors exactly as extracted (for example 'elkjaarin', 'Is ergeen', 'voor15'). The index's article labels for this PDF are partly mechanical (for example p-4b8091147951353753ffdd62 is labelled 'Art. 3' but is the end of art. 8); each proposition names the real article.","For Flie: the 2027 rest-day calendar depends on the region of the establishment unit where the worker is employed (not the site), with a company-level choice for Brussels and an opt-out under art. 4; the Brussels regime and any art. 4 choice must be an administrator setting, never guessed.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: whom agreement 200903/CO/124 binds while it is not generally binding. Under art. 19 of the Act of 5 December 1968 (collective-agreements-act-1968, passage p-384076158ee5caffb9ca3388) it binds, from its entry into force on 1 November 2026, the signatory organisations, their member employers and all workers of a bound employer. Under art. 26 (passage p-a697d61c3b1144682431b98f) its clauses on individual relations between employer and worker also bind the other employers and workers of PC 124 within its scope, fifteen days after the Gazette deposit notice (17 August 2026, cao-deposit-notice-2026-08-17, passage p-d7775e56fefc91e4569c3343; so in practice from 1 November 2026), unless the individual employment contract contains a contrary written clause. Which of its clauses are clauses on individual relations (rather than collective ones, such as company-level choices and notifications) is not settled here. A binding royal decree, if published, may take effect up to one year back (art. 32) and would remove the contrary-clause opt-out. No claim changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-01","evidenceIds":["e23"],"note":"Art. 19: the agreement is in force from 1 November 2026. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2029-01-01","evidenceIds":["e23"],"note":"Exclusive. Art. 19: the agreement expires on 31 December 2028."},"verifiedOn":"2026-12-24"}}
```

## lk-c81f3777-2fd5-4ad2-abf4-b8a314c5380a

- inputSha256: `35fe09fe8469385b2fd950f72e60275c0e895692a593f2de0bb83b509a474abb`
- dependencyDigests: `{}`
- passages: pc124-cao-2022-02-10-rest-days/p-7352adf1053ac28ec40082b1 (context), pc124-cao-2022-02-10-rest-days/p-dd14893b35b332ad0ec5171a (cited), pc124-cao-2022-02-10-rest-days/p-95f9a3e85e8c48c48961aa44 (cited), pc124-cao-2022-02-10-rest-days/p-36a5bf56632b515dd3724b09 (cited), pc124-cao-2022-02-10-rest-days/p-41493304e4db8f4a007089c1 (cited), pc124-cao-2022-02-10-rest-days/p-37bd8482f9f6cadc18362b35 (context), pc124-cao-2022-02-10-rest-days/p-a30b534b88d30c600c4ab9a5 (context), pc124-cao-2022-02-10-rest-days/p-3fa9430cf8d5eb6e09a6ade9 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-c81f3777-2fd5-4ad2-abf4-b8a314c5380a","kind":"financial","title":"PC 124 rest days (CAO 10 February 2022 arts. 9-11): pro rata rest-day allowance for workers with at least 75 days of economic temporary unemployment","actor":{"text":"PC 124 blue-collar worker placed in temporary unemployment for lack of work for economic reasons for at least 75 days in the reference period.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Receives a pro rata daily rest-day allowance instead of the scale daily amount (for fewer than 75 days).","evidenceIds":["e1","e4","e5"]},"conditions":[{"text":"Art. 11 (context): scale daily amount x days worked in the reference period / 229, but not below the unemployment benefit with family burden (code 59) valid on 1 October of the year the main period starts; reference period = 4 quarters before the quarter in which the main period starts; days worked = DmfA days minus rest days (code 12), holidays (codes 2, 3) and economic unemployment (code 71).","evidenceIds":["e6","e7"]}],"timing":[{"text":"The agreement is concluded for a fixed term from 1 January 2023 and expires on 31 December 2026 (art. 15), so this rule covers the rest days of 2023 to 2026 only.","evidenceIds":["e8","e9"]}],"limitations":["Research package rq-89d488793b475d296b4331426c277598 (batch P1-039).","Source is the deposited PC 124 collective agreement of 10 February 2022 on reduction of working time (172954/CO/124), not legislation. It was declared generally binding by royal decree of 8 January 2023 (archived as pc124-rest-days-cao-binding-2023-01-08, Official Gazette 30 March 2023; not re-read here). Art. 15: fixed term from 1 January 2023 to 31 December 2026. The 2026 rest days were replaced by the agreement of 28 October 2025 (196413/CO/124; regimes A and B); rest days 2027-2028 are governed by a new agreement of 2 July 2026 (200903/CO/124). From 2027 this agreement no longer applies.","Arts. 10 (1°-3°) and 11 are context passages, not assigned; the formula and DmfA codes were read in the original but should be checked against Constructiv's practice.","LR5 improvement 2026-12-10: the art. 15 term (1 January 2023 to 31 December 2026) is now a timing claim with evidence e8-e9. The employer-side recovery of arts. 12 to 14 (EUR 60 per compensated rest day where the worker had at least 50 days of economic unemployment in the reference period, passage p-37bd8482f9f6cadc18362b35) is a separate rule, not covered here.","Research proposition only (PROPOSED, review null), not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-dd14893b35b332ad0ec5171a","quote":"Artikel 9. In afwijking op artikel 5 bepaalt dit Article 9. Par dérogation à l'article 5, ce chapitre"},{"id":"e2","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-dd14893b35b332ad0ec5171a","quote":"gedurende tenminste 75 dagen tijdelijk chômage temporaire pour manque de travail"},{"id":"e3","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-dd14893b35b332ad0ec5171a","quote":"werkloos werden gesteld bij gebrek aan werk résultant des causes économiques pendant au"},{"id":"e4","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-36a5bf56632b515dd3724b09","quote":"toegekend aan de arbeider die minder dan 75 de Constructiv à l'ouvrier qui a connu moins de"},{"id":"e5","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-36a5bf56632b515dd3724b09","quote":"5° Pro rata dagbedrag: het dagbedrag voor de 5° Montant journalier au prorata: montant"},{"id":"e6","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-95f9a3e85e8c48c48961aa44","quote":"periode van 4 kwartalen die voorafgaat aan het période de 4 trimestres qui précède le trimestre"},{"id":"e7","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-41493304e4db8f4a007089c1","quote":"code 59, dat geldig is op 1 oktober van het jaar - code 59, valable au 1er octobre de l'année au cours"},{"id":"e8","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-3fa9430cf8d5eb6e09a6ade9","quote":"Ze treedt in werking op 1 januari"},{"id":"e9","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-3fa9430cf8d5eb6e09a6ade9","quote":"2023 en verstrijkt op 31 december 2026."},{"id":"e10","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-3fa9430cf8d5eb6e09a6ade9","quote":"bepaalde duur. Ze treedt in werking op 1 januari déterminée. Elle entre en vigueur le 1er janvier 2023\n2023 en verstrijkt op 31 december 2026."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e10"],"note":"Art. 15: the agreement is in force from 1 January 2023. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e10"],"note":"Exclusive. Art. 15: the agreement expires on 31 December 2026."},"verifiedOn":"2026-12-24"}}
```

## lk-e15ee799-de6a-4478-8180-d32db1a8cf9e

- inputSha256: `2adae5e0031ea7f71132b169d49c75fce0aa351f66954149ea20445bfd0df899`
- dependencyDigests: `{}`
- passages: pc124-cao-2023-06-26-training-employment/p-3c7b8a0ff32d6c0975115112 (cited), pc124-cao-2023-06-26-training-employment/p-fe705578bd3ff753e5f654f9 (cited), pc124-cao-2023-06-26-training-employment/p-5681b932c8176face94b4ec8 (context), pc124-cao-2023-06-26-training-employment/p-78a71a83cdbefd7dd0a3fb1a (context), pc124-cao-2023-06-26-training-employment/p-b1f6ab38ed1a1124151de6cd (cited), pc124-cao-2023-06-26-training-employment/p-d87d4aada5ae01d33d9bd49d (context), pc124-cao-2023-06-26-training-employment/p-d31e7c07ee34d06eeeadc61c (cited), pc124-cao-2023-06-26-training-employment/p-2a293d3b0c9d6abdd33584d2 (context), pc124-cao-2023-06-26-training-employment/p-1cf8d2a2b908a6fecc3002d6 (context), pc124-cao-2023-06-26-training-employment/p-1f69a1b81527a627d3ce11ab (cited), pc124-cao-2023-06-26-training-employment/p-50c3905ee5bfae91ddbb233f (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-e18c42587ddaa2f9ade6ebe8 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-6e3e2857f626a447929f0a1b (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-c54ba54530c301a1630269e6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e15ee799-de6a-4478-8180-d32db1a8cf9e","kind":"obligation","title":"PC 124 mentor scheme: employer pays the normal wage for in-company training hours (CAO 26 June 2023 art. 54 § 3)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-fe705578bd3ff753e5f654f9","quote":"arbeider wordt toevertrouwd aan een geschoolde"},{"id":"e2","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-b1f6ab38ed1a1124151de6cd","quote":"toepassing voor een periode van 12 maanden die"},{"id":"e3","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-3c7b8a0ff32d6c0975115112","quote":"aantal moet een minimum van 80 uur bereiken over"},{"id":"e4","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-d31e7c07ee34d06eeeadc61c","quote":"§ 3. Voor de uren bedrijfsinterne opleiding heeft de"},{"id":"e5","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-d31e7c07ee34d06eeeadc61c","quote":"arbeider recht op de betaling, door de werkgever,"},{"id":"e6","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-d31e7c07ee34d06eeeadc61c","quote":"van zijn normale loon."},{"id":"e7","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-1f69a1b81527a627d3ce11ab","quote":"2023 en verstrijkt op 31 december 2024."},{"id":"e8","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-1f69a1b81527a627d3ce11ab","quote":"bepaalde duur. Zij treedt in werking op 1 januari janvier 2023 et prend fin le 31 décembre 2024.\n2023 en verstrijkt op 31 december 2024."},{"id":"e9","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-6e3e2857f626a447929f0a1b","quote":"Zij treedt in werking op 1 januari 2023 en verstrijkt op 31 december 2026"}],"actor":{"text":"PC 124 employer whose worker follows an in-company training track supervised by a master-mentor (a qualified worker of the company) under the 2023 training and employment CAO.","evidenceIds":["e1","e4"]},"action":{"text":"Pays the worker his normal wage for the hours of in-company training.","evidenceIds":["e4","e5","e6"]},"conditions":[{"text":"The mentoring track runs for 12 months from the date of the annex to the employment contract and the training programme must contain at least 80 hours of in-company training when given by a master-mentor.","evidenceIds":["e2","e3"]}],"timing":[{"text":"Agreement period originally 1 January 2023 to 31 December 2024 for the fixed-term parts; extended to 31 December 2026 by later agreements (see limitations).","evidenceIds":["e7"]}],"quantities":[{"text":"Normal wage for every in-company training hour; minimum 80 training hours over the 12-month track.","evidenceIds":["e3","e6"]}],"limitations":["Research package rq-b6c5cf0701ddeb8b5e3efb36124ab91a. The index labels passage p-d31e7c07ee34d06eeeadc61c as \"Art. 48 § 3\"; the text is art. 54 § 3 (section on the master-mentor track) followed by art. 55.","CAO of 26 June 2023 (181689/CO/124): art. 82 § 1 originally set a fixed term from 1 January 2023 to 31 December 2024, except art. 1 and Title III chapter 1, which are open-ended (art. 82 § 2). Art. 82 § 1 was then replaced three times, each time keeping the start of 1 January 2023: end date 31 December 2025 (CAO of 3 July 2025, 194542/CO/124, in force 1 January 2025), 31 March 2026 (CAO of 11 December 2025, 197114/CO/124) and 31 December 2026 (CAO of 5 February 2026, 198497/CO/124, which otherwise only adds art. 42/1 on monitoring of winter training). These three agreements were read in the Gazette texts of the royal decrees declaring them generally binding (archived as pc124-extension-cao-2025-07-03-binding-2026-01-11, pc124-extension-cao-2025-12-11-binding-2026-03-30 and pc124-training-extension-cao-2026-02-05-binding-2026-08-27); they do not change the article cited here. The provision therefore runs to 31 December 2026; any extension beyond that date was not found in the repository (research date 8 December 2026).","Sectoral collective agreement (CAO) of Joint Committee 124 as deposited and registered; it is not legislation. For the CAO of 26 June 2023 itself the repository source title records a binding royal decree of 12 August 2024 that is not archived, so its generally binding status was not verified from a Gazette text; the three extension agreements are generally binding (royal decrees of 11 January 2026, 30 March 2026 and 27 August 2026, archived).","The archived PDF is a two-column Dutch/French text extracted line by line; evidence quotes are short fragments of the Dutch column on one extracted line and keep OCR errors exactly as extracted (for example 'Artil<el', 'l' for '1', 'S' for '5'). Check the original PDF visually before relying on numbers.","For Flie, in-company training hours would need to be recorded as paid working hours; the definition of 'normal wage' (Act of 4 January 1974 / royal decree of 18 April 1974 method) was not checked.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e8"],"note":"Art. 82, para. 1: the fixed-term parts of the agreement are in force from 1 January 2023. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e9"],"note":"Exclusive. Art. 82, para. 1, as replaced by the agreement of 5 February 2026: the fixed-term parts expire on 31 December 2026. The original end date was 31 December 2024."},"verifiedOn":"2026-12-24"}}
```

## lk-e4935b41-bd25-46f4-a681-9963ef3d87ff

- inputSha256: `3073f7d68b8792fc80044c2d93368ff2dcd1754820245d594dae1056fbbb98ed`
- dependencyDigests: `{}`
- passages: pc124-cao-2022-02-10-rest-days/p-a798e20fd2ec14b4e5764a0f (context), pc124-cao-2022-02-10-rest-days/p-2f66355efddd9498a0c17cc4 (cited), pc124-cao-2022-02-10-rest-days/p-25b99353b854ec237609eab0 (context), pc124-cao-2022-02-10-rest-days/p-a30b534b88d30c600c4ab9a5 (context), pc124-cao-2022-02-10-rest-days/p-3fa9430cf8d5eb6e09a6ade9 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-e4935b41-bd25-46f4-a681-9963ef3d87ff","kind":"financial","title":"PC 124 rest days 2023-2026 (CAO 10 February 2022 art. 5 § 4): pro rata allowance for former fixed-term workers of at least 3 months who are involuntarily unemployed","actor":{"text":"Blue-collar workers who were bound by a fixed-term contract of at least 3 months.","evidenceIds":["e2"]},"action":{"text":"Receive the rest-day allowance pro rata temporis.","evidenceIds":["e1"]},"conditions":[{"text":"They are fully and involuntarily unemployed during the rest-day period.","evidenceIds":["e3"]}],"limitations":["Research package rq-89d488793b475d296b4331426c277598 (batch P1-039).","Source is the deposited PC 124 collective agreement of 10 February 2022 on reduction of working time (172954/CO/124), not legislation. It was declared generally binding by royal decree of 8 January 2023 (archived as pc124-rest-days-cao-binding-2023-01-08, Official Gazette 30 March 2023; not re-read here). Art. 15: fixed term from 1 January 2023 to 31 December 2026. The 2026 rest days were replaced by the agreement of 28 October 2025 (196413/CO/124; regimes A and B); rest days 2027-2028 are governed by a new agreement of 2 July 2026 (200903/CO/124). From 2027 this agreement no longer applies.","The pro rata basis (which period counts) is not defined in the passage; Constructiv rules not read.","Research proposition only (PROPOSED, review null), not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-2f66355efddd9498a0c17cc4","quote":"§ 4. Deze vergoeding wordt pro rata temporis toege- § 4. Cette indemnité est octroyée pro rata temporis"},{"id":"e2","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-2f66355efddd9498a0c17cc4","quote":"voor een bepaalde tijd van minstens 3 maanden en à durée déterminée d'au moins 3 mois et qui sont"},{"id":"e3","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-2f66355efddd9498a0c17cc4","quote":"in volledige onvrijwillige werkloosheid zijn tijdens de en chômage involontaire complet au moment de la"},{"id":"e4","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-3fa9430cf8d5eb6e09a6ade9","quote":"bepaalde duur. Ze treedt in werking op 1 januari déterminée. Elle entre en vigueur le 1er janvier 2023\n2023 en verstrijkt op 31 december 2026."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e4"],"note":"Art. 15: the agreement is in force from 1 January 2023. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e4"],"note":"Exclusive. Art. 15: the agreement expires on 31 December 2026."},"verifiedOn":"2026-12-24"}}
```

## lk-e503c5de-074e-4fa2-ba5c-3e01308b232d

- inputSha256: `1b12b30ed678d32264e7016128086887e34d1e36d97ba750725208be83140959`
- dependencyDigests: `{}`
- passages: pc124-cao-2026-07-02-rest-days/p-be7941f28631eaec1b8d4ceb (context), pc124-cao-2026-07-02-rest-days/p-5d019273b4502c41c5e01d68 (cited), pc124-cao-2026-07-02-rest-days/p-4d0dd4d632b9d618a503e4f4 (cited), pc124-cao-2026-07-02-rest-days/p-28ca13532709006a4eee1ff3 (cited), pc124-cao-2026-07-02-rest-days/p-cc21ec9d2c481c6a4295132d (cited), pc124-cao-2026-07-02-rest-days/p-3bd71be70e2db8797a71390b (context), pc124-cao-2026-07-02-rest-days/p-ee08ed2f68b95b4bcaf935f1 (cited), pc124-cao-2026-07-02-rest-days/p-3083ccfa31ebbd64494e812b (context), pc124-cao-2026-07-02-rest-days/p-8e796c9308e33012be9f24c4 (context), pc124-cao-2026-07-02-rest-days/p-df0c2846f757a89324db3862 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-e503c5de-074e-4fa2-ba5c-3e01308b232d","kind":"financial","title":"PC 124 rest days 2027-2028 (CAO 2 July 2026 arts. 13-15): pro rata daily rest-day allowance (scale amount x days worked / 229, at least the code 59 benefit) for workers with at least 75 days of economic temporary unemployment in the reference period","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-5d019273b4502c41c5e01d68","quote":"Artikel 13. In afwijking op artikel 9 bepaalt dit Article 13. Par dérogation à l'article 9, ce"},{"id":"e2","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-5d019273b4502c41c5e01d68","quote":"1° Specifieke regels voor de berekening van de 1° Des règles spécifiques de calcul de"},{"id":"e3","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-5d019273b4502c41c5e01d68","quote":"gedurende tenminste 75 dagen tijdelijk référence, ont été mis en chômage"},{"id":"e4","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-5d019273b4502c41c5e01d68","quote":"wegens economische oorzaken; des causes économiques pendant au moins"},{"id":"e5","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-4d0dd4d632b9d618a503e4f4","quote":"van de vergoeding is de referteperiode, de prorata de l'indemnité, la période de"},{"id":"e6","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-4d0dd4d632b9d618a503e4f4","quote":"periode van 4 kwartalen die voorafgaat aan référence est la période de 4 trimestres qui"},{"id":"e7","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-4d0dd4d632b9d618a503e4f4","quote":"2° Gepresteerde dagen: alle dagen die 2° Jours prestés : l'ensemble des jours"},{"id":"e8","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-4d0dd4d632b9d618a503e4f4","quote":"verminderd met de rustdagen (code 12), de des jours de repos (code 12), des jours de"},{"id":"e9","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-4d0dd4d632b9d618a503e4f4","quote":"vakantiedagen (codes 2 en 3) en de dagen vacances (codes 2 et 3) et des jours de"},{"id":"e10","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-4d0dd4d632b9d618a503e4f4","quote":"economische werkloosheid (code 71); chômage économique (code 71);"},{"id":"e11","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-28ca13532709006a4eee1ff3","quote":"toegekend aan de arbeider die minder dan barèmes de Constructiv à l'ouvrier qui a"},{"id":"e12","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-28ca13532709006a4eee1ff3","quote":"5° Pro rata dagbedrag: het dagbedrag voor de 5° Montant journalier au prorata: montant"},{"id":"e13","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-28ca13532709006a4eee1ff3","quote":"bepaald bij artikel l+l). selon la formule prévue par l'article 1+."},{"id":"e14","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-cc21ec9d2c481c6a4295132d","quote":"Artikel 15. Als de arbeider tijdens de Article 15. Si l'ouvrier a été mis en chômage"},{"id":"e15","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-cc21ec9d2c481c6a4295132d","quote":"Baremiek dagbedrag x-------------------------------------------------------- Montant journalier barémique x -----------------------------------------------"},{"id":"e16","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-cc21ec9d2c481c6a4295132d","quote":"229 229"},{"id":"e17","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-cc21ec9d2c481c6a4295132d","quote":"Het pro rata dagbedrag kan niet lager zijn dan het Le montant journalier au prorata ne peut pas"},{"id":"e18","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-cc21ec9d2c481c6a4295132d","quote":"gezinslast - code 59, dat geldig is op 1 oktober charge de famille - code 59, valable au 1er"},{"id":"e19","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-cc21ec9d2c481c6a4295132d","quote":"Gepresteerde dagen in referteperiode Jours prestés dans période de réf."},{"id":"e20","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-ee08ed2f68b95b4bcaf935f1","quote":"- A l'article 14, point 5, la référence à l'\"article 11\" - In artikel 14, punt 5 moet volgens de verwij­"},{"id":"e21","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-df0c2846f757a89324db3862","quote":"Ze treedt in werking op 1 november 2026 en entre en vigueur le 1er novembre 2026 et expire le"},{"id":"e22","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-df0c2846f757a89324db3862","quote":"verstrijkt op 31 december 2028. 31 décembre 2028."},{"id":"e23","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-df0c2846f757a89324db3862","quote":"Ze treedt in werking op 1 november 2026 en entre en vigueur le 1er novembre 2026 et expire le\nverstrijkt op 31 december 2028."}],"actor":{"text":"PC 124 blue-collar worker placed in temporary unemployment for lack of work for economic reasons for at least 75 days during the reference period.","evidenceIds":["e3","e4","e14"]},"action":{"text":"Receives, by derogation from art. 9, a pro rata daily amount for the rest days instead of the scale daily amount (baremiek dagbedrag) that Constructiv grants to workers with fewer than 75 days of economic unemployment.","evidenceIds":["e1","e2","e11","e12"]},"conditions":[{"text":"Formula: scale daily amount x (days worked in the reference period / 229).","evidenceIds":["e15","e16","e19"]},{"text":"Reference period for the pro rata calculation: the 4 quarters preceding the quarter in which the main period of the rest days begins.","evidenceIds":["e5","e6"]},{"text":"Days worked: all days declared in the DmfA minus rest days (code 12), holiday days (codes 2 and 3) and economic unemployment days (code 71).","evidenceIds":["e7","e8","e9","e10"]},{"text":"By the erratum of 24 November 2026 the definition in art. 14, 5° refers to the formula of art. 15 (the extracted text reads 'artikel l+l)').","evidenceIds":["e12","e13","e20"]}],"timing":[{"text":"Agreement in force from 1 November 2026 to 31 December 2028.","evidenceIds":["e21","e22"]}],"quantities":[{"text":"Threshold of 75 days of economic unemployment; divisor 229; floor equal to the unemployment benefit of a worker with family burden (code 59) valid on 1 October of the year in which the main period begins.","evidenceIds":["e3","e16","e17","e18"]}],"limitations":["Research package rq-b0e6a6da72b8b1f53883dfd2e0ffc00e (batch P1-041). Assigned passages: p-5d019273b4502c41c5e01d68 (art. 13), p-28ca13532709006a4eee1ff3 (art. 14, 4°-5°) and p-cc21ec9d2c481c6a4295132d (art. 15). p-4d0dd4d632b9d618a503e4f4 (art. 14, 1°-3°) is context; the erratum p-ee08ed2f68b95b4bcaf935f1 is assigned.","Deposited sectoral collective agreement (CAO) of Joint Committee 124 of 2 July 2026 on reduction of working time (rest days 2027-2028), registration number 200903/CO/124, deposited 9 July 2026 and registered 16 July 2026; it is a collective agreement, not legislation. Art. 19: concluded for a fixed term, in force 1 November 2026 and expiring 31 December 2028. An erratum decided on 24 November 2026 (p-ee08ed2f68b95b4bcaf935f1) replaces the reference to 'artikel 3' in art. 8, 1° and 2°, by 'artikel 7' and the reference to 'artikel 11' in art. 14, 5° by 'artikel 15'. The Gazette deposit notice of 17 August 2026 (archived as cao-deposit-notice-2026-08-17) lists the agreement with validity 01/11/2026 to 31/12/2028. No royal decree declaring this agreement generally binding is archived; FOD WASO's agreement search, read 8 December 2026 (not archived), shows the binding declaration as requested with no royal decree yet, so the agreement is not shown to be generally binding.","Predecessor: the CAO of 10 February 2022 (172954/CO/124), declared generally binding by royal decree of 8 January 2023 (archived as pc124-rest-days-cao-binding-2023-01-08, Official Gazette 30 March 2023), governed the rest days 2023-2026; the equivalent 2022 provisions have their own propositions (for example lk-ef4f5403, lk-c0b84be1, lk-ed95c563, lk-91adaa61, lk-e4935b41, lk-c81f3777, lk-2b169cbb). This agreement covers only 2027 and 2028.","The formula is printed as a fraction over several extracted lines (numerator 'Gepresteerde dagen in referteperiode', multiplier 'Baremiek dagbedrag', denominator 229); checked visually on the rendered pages of the archived PDF on 8 December 2026 (printed page 8): scale daily amount x days worked in the reference period / 229, at least the code 59 benefit. The second sentence of art. 15 (minimum equal to that amount if the result is lower) was read but only its start is quoted. In art. 14, 5° the typed '11' is struck through and '15' handwritten in both columns, matching the erratum; the extracted 'l+l)' is that correction.","The scale daily amounts of Constructiv and the code 59 benefit amount are not in this agreement.","The archived PDF is a two-column Dutch/French text extracted line by line, so Dutch and French fragments share lines; evidence quotes are short fragments on one extracted line and keep OCR errors exactly as extracted (for example 'elkjaarin', 'Is ergeen', 'voor15'). The index's article labels for this PDF are partly mechanical (for example p-4b8091147951353753ffdd62 is labelled 'Art. 3' but is the end of art. 8); each proposition names the real article.","For Flie: counts of DmfA economic-unemployment days (code 71) per worker and reference period affect the rest-day allowance; Flie may display them but must not compute the allowance.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-01","evidenceIds":["e23"],"note":"Art. 19: the agreement is in force from 1 November 2026. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2029-01-01","evidenceIds":["e23"],"note":"Exclusive. Art. 19: the agreement expires on 31 December 2028."},"verifiedOn":"2026-12-24"}}
```

## lk-e5d7ab60-9b7e-49ff-a478-fbd70dfc1e93

- inputSha256: `b16183a5e232de7f724fcf4b13b164013b1787a75344cbc263fbf3e73fae074e`
- dependencyDigests: `{}`
- passages: pc124-cao-2023-06-26-training-employment/p-8ae0abdbda14d1d1eb5718b6 (context), pc124-cao-2023-06-26-training-employment/p-177ed527e5742e84cee5e772 (cited), pc124-cao-2023-06-26-training-employment/p-25e088715bef206eaaddba10 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-b5198522dfd29a11290768f2 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-2c100c88cccbc40878edc7d1 (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-5d5f9851b9e9c4b65444fe68 (context), pc124-cao-2023-06-26-training-employment/p-1cf8d2a2b908a6fecc3002d6 (context), pc124-cao-2023-06-26-training-employment/p-1f69a1b81527a627d3ce11ab (cited), pc124-cao-2023-06-26-training-employment/p-50c3905ee5bfae91ddbb233f (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-e18c42587ddaa2f9ade6ebe8 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-6e3e2857f626a447929f0a1b (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-c54ba54530c301a1630269e6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e5d7ab60-9b7e-49ff-a478-fbd70dfc1e93","kind":"reference","title":"PC 124 training CAO 2023 art. 25: workers with less than 5 years in the sector can follow at least 16 hours of safety training (8 theory, 8 trade-specific)","actor":{"text":"PC 124 blue-collar workers with less than 5 years' seniority in the sector.","evidenceIds":["e1","e2"]},"action":{"text":"May follow a safety training of at least 16 hours, split into 8 hours of theoretical safety training and 8 hours of safety training specific to their trade in the company.","evidenceIds":["e2","e3","e4"]},"conditions":[{"text":"Application and possible exemption are governed by a specific collective agreement.","evidenceIds":["e5"]}],"timing":[{"text":"Valid within the CAO's term, extended to 31 December 2026.","evidenceIds":["e6"]}],"limitations":["Research package rq-38c75107f0dfff927c644994a98723b3 (batch P1-039).","Source is the deposited PC 124 collective agreement of 26 June 2023 on training and employment schemes (181689/CO/124) with the registry's erratum; a collective agreement, not legislation. The source title records a binding royal decree of 12 August 2024 that is not in the archived copy. Art. 82 § 1: fixed term 1 January 2023-31 December 2024, extended to 31 December 2026 by the agreements of 3 July 2025, 11 December 2025 and 5 February 2026 (the last made binding by royal decree of 27 August 2026, archived); art. 1 and Title III chapter 1 (arts. 17-18) are indefinite (art. 82 § 2). What applies from 1 January 2027 is unknown. Financial interventions depend on the separate financing CAO and Constructiv's budget.","Worded as an option ('kunnen ... volgen'), not as an obligation; the specific CAO it refers to was not identified. Distinct from the basic safety training obligation (CAO 12 May 2022) and from the 16-hour agency-worker certificate.","Research proposition only (PROPOSED, review null), not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-177ed527e5742e84cee5e772","quote":"Artikel 25. De arbeiders die geen 5 jaar anciënniteit Article 25. Les ouvriers qui n'ont pas 5 ans"},{"id":"e2","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-177ed527e5742e84cee5e772","quote":"in de sector hebben, kunnen een d'ancienneté dans le secteur peuvent bénéficier"},{"id":"e3","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-177ed527e5742e84cee5e772","quote":"veiligheidsopleiding van minimaal 16 uur volgen. d'une formation en matière de sécurité d'une durée"},{"id":"e4","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-177ed527e5742e84cee5e772","quote":"Deze opleiding wordt verdeeld in 8 uur theoretische minimale de 16 heures. Cette formation se répartit"},{"id":"e5","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-177ed527e5742e84cee5e772","quote":"Een specifieke collectieve arbeidsovereenkomst Les modalités d'application et de dispense"},{"id":"e6","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-2c100c88cccbc40878edc7d1","quote":"§ 3. De huidige overeenkomst verlengt de geldigheidsduur nogmaals tot 31 december 2026 van de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de organisatie van opleidings- en tewerkstellingsstelsels (registratienummer : 181689/CO/124) en wijzigt deze overeenkomst."},{"id":"e7","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-1f69a1b81527a627d3ce11ab","quote":"bepaalde duur. Zij treedt in werking op 1 januari janvier 2023 et prend fin le 31 décembre 2024.\n2023 en verstrijkt op 31 december 2024."},{"id":"e8","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-6e3e2857f626a447929f0a1b","quote":"Zij treedt in werking op 1 januari 2023 en verstrijkt op 31 december 2026"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e7"],"note":"Art. 82, para. 1: the fixed-term parts of the agreement are in force from 1 January 2023. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e8"],"note":"Exclusive. Art. 82, para. 1, as replaced by the agreement of 5 February 2026: the fixed-term parts expire on 31 December 2026. The original end date was 31 December 2024."},"verifiedOn":"2026-12-24"}}
```

## lk-ed95c563-bbf5-41c3-834f-f2e43311c9d8

- inputSha256: `cd25c4dd54488f6eb6c3bcf5e37e3478e05940457198267c22468149bcb07401`
- dependencyDigests: `{}`
- passages: pc124-cao-2022-02-10-rest-days/p-5d704fe8263ff675637d7fb4 (context), pc124-cao-2022-02-10-rest-days/p-2375316693f78a34e5bc6ca8 (cited), pc124-cao-2022-02-10-rest-days/p-2d17c0202df2d31c22141bae (cited), pc124-cao-2022-02-10-rest-days/p-fb1097c0c76ef58b59118a57 (cited), pc124-cao-2022-02-10-rest-days/p-8b26ccb2af59379de39b8cf6 (context), pc124-cao-2022-02-10-rest-days/p-a30b534b88d30c600c4ab9a5 (context), pc124-cao-2022-02-10-rest-days/p-3fa9430cf8d5eb6e09a6ade9 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-ed95c563-bbf5-41c3-834f-f2e43311c9d8","kind":"deadline","title":"PC 124 rest days 2023-2026 (CAO 10 February 2022 art. 4): compensatory rest within 7 months or 6 weeks; untaken days on the C4 at termination","actor":{"text":"PC 124 employer whose workers worked on an art. 2 rest day under an art. 3 exception.","evidenceIds":["e1"]},"action":{"text":"Grants compensatory rest days.","evidenceIds":["e1","e2"]},"conditions":[{"text":"When the employment contract ends, the employer states the number of compensatory rest days not granted on the unemployment certificate C4.","evidenceIds":["e7","e8"]}],"timing":[{"text":"Within 7 months after the day worked for the intense-activity exception (art. 3, second paragraph, 1°).","evidenceIds":["e3","e4"]},{"text":"Within 6 weeks after the day worked for the customer-service and Sunday-work exceptions (2° and 3°).","evidenceIds":["e5","e6"]}],"limitations":["Research package rq-89d488793b475d296b4331426c277598 (batch P1-039).","Source is the deposited PC 124 collective agreement of 10 February 2022 on reduction of working time (172954/CO/124), not legislation. It was declared generally binding by royal decree of 8 January 2023 (archived as pc124-rest-days-cao-binding-2023-01-08, Official Gazette 30 March 2023; not re-read here). Art. 15: fixed term from 1 January 2023 to 31 December 2026. The 2026 rest days were replaced by the agreement of 28 October 2025 (196413/CO/124; regimes A and B); rest days 2027-2028 are governed by a new agreement of 2 July 2026 (200903/CO/124). From 2027 this agreement no longer applies.","Whether untaken compensatory days must also be paid at termination is not stated in the passage.","Research proposition only (PROPOSED, review null), not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-2375316693f78a34e5bc6ca8","quote":"artikel 2 bedoelde rustdagen worden tewerkgesteld, les jours de repos visés à l'article 2 ont droit au"},{"id":"e2","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-2375316693f78a34e5bc6ca8","quote":"hebben recht op inhaalrust. Deze inhaalrustdagen repos compensatoire. Ces jours de repos"},{"id":"e3","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-2375316693f78a34e5bc6ca8","quote":"1° Binnen 7 maanden die volgen op de dag 1° Dans les 7 mois qui suivent le jour au cours"},{"id":"e4","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-2d17c0202df2d31c22141bae","quote":"artikel 3, tweede lid, 1°; de l'article 3, alinéa 2, 1° ;"},{"id":"e5","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-2d17c0202df2d31c22141bae","quote":"2° Binnen 6 weken die volgen op de dag waarop 2° Dans les 6 semaines qui suivent le jour au cours"},{"id":"e6","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-fb1097c0c76ef58b59118a57","quote":"artikel 3, tweede lid, 2° en 3°. de l'article 3, alinéa 2, 2° et 3°."},{"id":"e7","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-fb1097c0c76ef58b59118a57","quote":"Bij beëindiging van de arbeidsovereenkomst, moet Lorsque le contrat de travail prend fin, l'employeur"},{"id":"e8","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-fb1097c0c76ef58b59118a57","quote":"inhaalrustdagen vermelden op het bewijs van complet C4 le nombre de jours de repos"},{"id":"e9","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-3fa9430cf8d5eb6e09a6ade9","quote":"bepaalde duur. Ze treedt in werking op 1 januari déterminée. Elle entre en vigueur le 1er janvier 2023\n2023 en verstrijkt op 31 december 2026."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e9"],"note":"Art. 15: the agreement is in force from 1 January 2023. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e9"],"note":"Exclusive. Art. 15: the agreement expires on 31 December 2026."},"verifiedOn":"2026-12-24"}}
```

## lk-ef4f5403-e1af-454e-9e3e-3148464036c2

- inputSha256: `fcb62775657f7709b5a94ef0120cb2bfcef2c730a1a605aaf33e65cf3ea2a77e`
- dependencyDigests: `{}`
- passages: pc124-cao-2022-02-10-rest-days/p-bd68af8a082ff3d07fece8fc (cited), pc124-cao-2022-02-10-rest-days/p-3f393ad6fdbfe1edc9a604d4 (cited), pc124-cao-2022-02-10-rest-days/p-ac57612adb7813d35421d999 (cited), pc124-cao-2022-02-10-rest-days/p-c89af1ce21c86c717ef93d59 (context), pc124-cao-2022-02-10-rest-days/p-a30b534b88d30c600c4ab9a5 (context), pc124-cao-2022-02-10-rest-days/p-3fa9430cf8d5eb6e09a6ade9 (cited), pc124-cao-2025-10-28-rest-days-2026/p-dad0d0d609ca2e400bb7eab3 (context), pc124-cao-2025-10-28-rest-days-2026/p-055670c3c6fffe4e4de0a93b (cited), pc124-cao-2025-10-28-rest-days-2026/p-727c9d178eacf98d951a0113 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ef4f5403-e1af-454e-9e3e-3148464036c2","kind":"obligation","title":"PC 124 rest days 2023-2026 (CAO 10 February 2022 arts. 1-2): six collective rest days per year on fixed dates, also for agency workers","actor":{"text":"PC 124 blue-collar workers, agency workers placed with PC 124 companies and their agencies.","evidenceIds":["e2","e3"]},"action":{"text":"Workers are entitled to 6 rest days for each year 2023-2026, in addition to the rest days under art. 2 of royal decree no. 213 of 26 September 1983, to be taken on the dates fixed in art. 2 (2023: 30 and 31 October and 26-29 December).","evidenceIds":["e1","e4","e5","e6","e7","e8"]},"timing":[{"text":"Fixed term 1 January 2023 to 31 December 2026.","evidenceIds":["e9"]},{"text":"The 2026 dates in art. 2 were replaced by regime A/B dates (by region of the establishment unit) by the agreement of 28 October 2025.","evidenceIds":["e10"]}],"quantities":[{"text":"6 days per year.","evidenceIds":["e5"]}],"limitations":["Research package rq-89d488793b475d296b4331426c277598 (batch P1-039).","Source is the deposited PC 124 collective agreement of 10 February 2022 on reduction of working time (172954/CO/124), not legislation. It was declared generally binding by royal decree of 8 January 2023 (archived as pc124-rest-days-cao-binding-2023-01-08, Official Gazette 30 March 2023; not re-read here). Art. 15: fixed term from 1 January 2023 to 31 December 2026. The 2026 rest days were replaced by the agreement of 28 October 2025 (196413/CO/124; regimes A and B); rest days 2027-2028 are governed by a new agreement of 2 July 2026 (200903/CO/124). From 2027 this agreement no longer applies.","Only the 2023 dates and the first 2024 date are in the assigned passage p-ac57612adb7813d35421d999; the other 2024-2026 dates (context passage p-c89af1ce21c86c717ef93d59) were read but not cited. The 2026 regime A/B choice procedure (arts. 2/1 and 2/2 inserted in 2025) is not covered.","Research proposition only (PROPOSED, review null), not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-bd68af8a082ff3d07fece8fc","quote":"Arbeidsduurvermindering Réduction de la durée du travail"},{"id":"e2","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-3f393ad6fdbfe1edc9a604d4","quote":"Deze cao is eveneens van toepassing op de Cette CCT s'applique également aux intérimaires"},{"id":"e3","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-3f393ad6fdbfe1edc9a604d4","quote":"uitzendkrachten tewerkgesteld bij een onderneming occupés chez une entreprise visée à l'alinéa 1er, et"},{"id":"e4","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-ac57612adb7813d35421d999","quote":"Artikel 2. Onverminderd het aantal rustdagen Article 2. Sans préjudice du nombre de jours de"},{"id":"e5","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-ac57612adb7813d35421d999","quote":"arbeiders recht op 6 rustdagen voor elk jaar in de repos pour chaque année de la période 2023-2026."},{"id":"e6","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-ac57612adb7813d35421d999","quote":"Deze rustdagen moeten genomen worden op de Ces jours de repos doivent être pris aux dates"},{"id":"e7","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-ac57612adb7813d35421d999","quote":"Maandag 30 oktober 2023; Le lundi 30 octobre 2023 ;"},{"id":"e8","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-ac57612adb7813d35421d999","quote":"Vrijdag 29 december 2023. Le vendredi 29 décembre 2023."},{"id":"e9","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-3fa9430cf8d5eb6e09a6ade9","quote":"bepaalde duur. Ze treedt in werking op 1 januari déterminée. Elle entre en vigueur le 1er janvier 2023"},{"id":"e10","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-055670c3c6fffe4e4de0a93b","quote":"Regime A: Régime A :"},{"id":"e11","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-3fa9430cf8d5eb6e09a6ade9","quote":"bepaalde duur. Ze treedt in werking op 1 januari déterminée. Elle entre en vigueur le 1er janvier 2023\n2023 en verstrijkt op 31 december 2026."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e11"],"note":"Art. 15: the agreement is in force from 1 January 2023. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e11"],"note":"Exclusive. Art. 15: the agreement expires on 31 December 2026."},"verifiedOn":"2026-12-24"}}
```

## lk-f6b5eca5-515e-4c34-9d55-065ee539f3e6

- inputSha256: `545b9d80964f04475d26aac157b292ec0076ffb65e498c7cdb4654e3ff820a7f`
- dependencyDigests: `{}`
- passages: pc124-cao-2025-10-28-rest-days-2026/p-efab1d46acad19e07d9efa8c (context), pc124-cao-2025-10-28-rest-days-2026/p-dad0d0d609ca2e400bb7eab3 (cited), pc124-cao-2025-10-28-rest-days-2026/p-055670c3c6fffe4e4de0a93b (cited), pc124-cao-2025-10-28-rest-days-2026/p-727c9d178eacf98d951a0113 (cited), pc124-cao-2025-10-28-rest-days-2026/p-07eb2cd67a2076f555a9aba0 (context), pc124-cao-2025-10-28-rest-days-2026/p-59b4db834bf4e76cc18fd38e (context), pc124-cao-2025-10-28-rest-days-2026/p-88fe8ae9543b0cd815d1dcf4 (cited), pc124-cao-2025-10-28-rest-days-2026/p-0219c10de99ece440716d7c0 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-f6b5eca5-515e-4c34-9d55-065ee539f3e6","kind":"obligation","title":"PC 124 collective rest days 2026: regime A (Flanders and German-speaking municipalities) and regime B (Wallonia) dates, Brussels decided at company level","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-dad0d0d609ca2e400bb7eab3","quote":"eveneens van toepassing op de uitzendkrachten"},{"id":"e2","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-dad0d0d609ca2e400bb7eab3","quote":"het 1e lid, en op het uitzendkantoor dat hen ter"},{"id":"e3","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-dad0d0d609ca2e400bb7eab3","quote":"mer: 172954/CO/124) te wijzigen wat betreft de"},{"id":"e4","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-dad0d0d609ca2e400bb7eab3","quote":"rustdagen voor 2026."},{"id":"e5","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-055670c3c6fffe4e4de0a93b","quote":"• Dinsdag 7 april2026;"},{"id":"e6","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-055670c3c6fffe4e4de0a93b","quote":"El Woensdag 8 april2026;"},{"id":"e7","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-055670c3c6fffe4e4de0a93b","quote":"El Maandag 28 december 2026;"},{"id":"e8","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-055670c3c6fffe4e4de0a93b","quote":"El Dinsdag 29 december 2026;"},{"id":"e9","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-055670c3c6fffe4e4de0a93b","quote":"El Woensdag 30 december 2026;"},{"id":"e10","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-055670c3c6fffe4e4de0a93b","quote":"El Donderdag 31 december 2026."},{"id":"e11","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-055670c3c6fffe4e4de0a93b","quote":"El Woensdag 29 april2026;"},{"id":"e12","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-055670c3c6fffe4e4de0a93b","quote":"• Donderdag 30 april2026;"},{"id":"e13","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-055670c3c6fffe4e4de0a93b","quote":"• Maandag 28 december 2026;"},{"id":"e14","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-055670c3c6fffe4e4de0a93b","quote":"• Woensdag 30 december 2026;"},{"id":"e15","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-055670c3c6fffe4e4de0a93b","quote":"vestigingseenheden, gelegen in het Vlaamse"},{"id":"e16","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-055670c3c6fffe4e4de0a93b","quote":"Gewest en in de gemeenten die behoren tot de"},{"id":"e17","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-727c9d178eacf98d951a0113","quote":"Het regime B is van toepassing op de arbeiders,"},{"id":"e18","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-727c9d178eacf98d951a0113","quote":"vestigingseenheden, gelegen in het Waalse"},{"id":"e19","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-727c9d178eacf98d951a0113","quote":"Gewest (met uitzondering van de gemeenten die"},{"id":"e20","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-727c9d178eacf98d951a0113","quote":"gelegen in het Brussels Gewest, van de"},{"id":"e21","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-727c9d178eacf98d951a0113","quote":"toepasselijke regime (A of B) bepaald op"},{"id":"e22","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-88fe8ae9543b0cd815d1dcf4","quote":"\"§ 5. Voor de toekenning van de vergoeding van"},{"id":"e23","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-0219c10de99ece440716d7c0","quote":"werkgever, en voor de uitzendkrachten.\""},{"id":"e24","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-0219c10de99ece440716d7c0","quote":"is gesloten voor een bepaalde duur. Ze treedt in"},{"id":"e25","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-0219c10de99ece440716d7c0","quote":"werking op 1januari 2026 en houdt op van kracht"},{"id":"e26","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-0219c10de99ece440716d7c0","quote":"te zijn op 31 december 2026."},{"id":"e27","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-0219c10de99ece440716d7c0","quote":"werking op 1januari 2026 en houdt op van kracht entre en vigueur le 1er janvier 2026 et expire le 31\nte zijn op 31 december 2026."}],"actor":{"text":"PC 124 employers and their workers, including agency workers placed with a PC 124 undertaking and the temporary-work agency.","evidenceIds":["e1","e2"]},"action":{"text":"Apply the 2026 rest days (working-time reduction) of the regime that applies to the worker's establishment unit.","evidenceIds":["e3","e4","e15","e17"]},"conditions":[{"text":"Regime A applies to workers in establishment units in the Flemish Region and in municipalities of the German-speaking Community, unless the company opted for the other regime under art. 2/1.","evidenceIds":["e15","e16"]},{"text":"Regime B applies to workers in establishment units in the Walloon Region (excluding German-speaking municipalities), unless the company opted otherwise under art. 2/1.","evidenceIds":["e17","e18","e19"]},{"text":"For establishment units in the Brussels-Capital Region, the regime (A or B) is determined at company level under art. 2/2.","evidenceIds":["e20","e21"]},{"text":"The Constructiv management committee sets the modalities for the rest-day compensation in special cases such as change of employer and for agency workers (new art. 5 § 5).","evidenceIds":["e22","e23"]}],"timing":[{"text":"Regime A: Tuesday 7 April, Wednesday 8 April, Monday 28, Tuesday 29, Wednesday 30 and Thursday 31 December 2026.","evidenceIds":["e5","e6","e7","e8","e9","e10"]},{"text":"Regime B: Wednesday 29 April, Thursday 30 April, Monday 28, Tuesday 29, Wednesday 30 and Thursday 31 December 2026.","evidenceIds":["e11","e12","e13","e8","e14","e10"]},{"text":"Fixed-term CAO in force from 1 January 2026 to 31 December 2026.","evidenceIds":["e24","e25","e26"]}],"quantities":[{"text":"Six CAO rest days in 2026 under each regime; four December days are common to both. These six come on top of the rest days fixed by royal decree (see limitations).","evidenceIds":["e5","e6","e7","e8","e9","e10","e11","e12","e13","e14"]}],"limitations":["Research package rq-8258f1c0c6c4911a49cc4a06e95a3413 (p-dad0d0d609ca2e400bb7eab3, p-055670c3c6fffe4e4de0a93b, p-727c9d178eacf98d951a0113, p-88fe8ae9543b0cd815d1dcf4).","The bullet glyphs are OCR noise (\"El\", \"•\", \"CD\", \"Il\"); dates were read in both Dutch and French columns and match. 31 December 2026 appears in both regimes.","Covers only rest days for 2026 (amendment of the CAO of 10 February 2022 on reduction of working time, 172954/CO/124). Rest days for 2027-2028 are governed by the separate CAO of 2 July 2026 (archived as pc124-cao-2026-07-02-rest-days), not read here.","These six CAO rest days are additional to the rest days fixed under art. 2 of royal decree no. 213 of 26 September 1983 (art. 2 of the CAO of 10 February 2022: \"Onverminderd het aantal rustdagen vastgesteld in toepassing van artikel 2 van het koninklijk besluit nr. 213\"). For 2026 the royal decree of 19 December 2025 (archived as pc124-rest-days-royal-decree-2025-12-19) fixes six further rest days for all PC 124 workers regardless of regime: Friday 2 January, Friday 15 May and Monday 21 to Thursday 24 December 2026. A 2026 calendar therefore needs both sets (12 days).","Payment of rest days (via Constructiv or the employer) and the ban on employing workers on rest days with its exceptions (art. 3) are governed by the 2022 CAO, not read here. For Flie, these dates are candidates for a sector calendar of non-working days per establishment region.","Sectoral collective agreement (CAO) of Joint Committee 124 as deposited and registered; it is not legislation. The CAO of 28 October 2025 (196413/CO/124) was declared generally binding by royal decree of 5 March 2026 (archived as pc124-rest-days-cao-binding-2026-03-05, Official Gazette 17 March 2026), whose annex reproduces the agreement. Evidence quotes come from the deposited copy, not from the Gazette text; the date from which the generally binding effect runs was not analysed.","The archived PDF is a two-column Dutch/French text extracted line by line; evidence quotes are short fragments of the Dutch column on one extracted line and keep OCR errors exactly as extracted (for example 'Artil<el', 'l' for '1', 'S' for '5'). Check the original PDF visually before relying on numbers.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e27"],"note":"Art. 7: the amending agreement takes effect on 1 January 2026. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e27"],"note":"Exclusive. Art. 7: the amending agreement ceases to have effect on 31 December 2026."},"verifiedOn":"2026-12-24"}}
```

## lk-f9b11850-9934-406e-999a-b3d6aba92c56

- inputSha256: `e8cb808a15281bfc59aad6ecc523eca2b2e51a8fc094d345dab2e8bbde8f1b34`
- dependencyDigests: `{}`
- passages: pc124-cao-2023-06-26-training-employment/p-2ebe6be4272acfa6802767ea (context), pc124-cao-2023-06-26-training-employment/p-dfb4f4878b6e00b444138bc1 (cited), pc124-cao-2023-06-26-training-employment/p-17881dc80a0a02a7e6d4c7a5 (context), pc124-cao-2023-06-26-training-employment/p-dac5eb6c15a6c2c38837a111 (context), pc124-cao-2023-06-26-training-employment/p-c4cef2d828418dbf6257b785 (cited), pc124-cao-2023-06-26-training-employment/p-44f849a4699c3a027341e84f (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-b5198522dfd29a11290768f2 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-2c100c88cccbc40878edc7d1 (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-5d5f9851b9e9c4b65444fe68 (context), pc124-cao-2023-06-26-training-employment/p-1cf8d2a2b908a6fecc3002d6 (context), pc124-cao-2023-06-26-training-employment/p-1f69a1b81527a627d3ce11ab (cited), pc124-cao-2023-06-26-training-employment/p-50c3905ee5bfae91ddbb233f (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-e18c42587ddaa2f9ade6ebe8 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-6e3e2857f626a447929f0a1b (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-c54ba54530c301a1630269e6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f9b11850-9934-406e-999a-b3d6aba92c56","kind":"obligation","title":"PC 124 training CAO 2023 art. 31: attendance at digital training is attested through the sector module Checkin@Learning","actor":{"text":"Training centres and companies organising digital training under the CAO.","evidenceIds":["e1"]},"action":{"text":"Attendance of participants is attested by means of the sector-level management module Checkin@Learning, by derogation from art. 36 (which otherwise has the training centre, or for in-company training a body designated by Constructiv, attest effective participation).","evidenceIds":["e1","e2","e3","e4"]},"timing":[{"text":"Valid within the CAO's term, extended to 31 December 2026.","evidenceIds":["e5"]}],"limitations":["Research package rq-e0f8ed87fc5fc2c1b00b48a753350611 (batch P1-039).","Source is the deposited PC 124 collective agreement of 26 June 2023 on training and employment schemes (181689/CO/124) with the registry's erratum; a collective agreement, not legislation. The source title records a binding royal decree of 12 August 2024 that is not in the archived copy. Art. 82 § 1: fixed term 1 January 2023-31 December 2024, extended to 31 December 2026 by the agreements of 3 July 2025, 11 December 2025 and 5 February 2026 (the last made binding by royal decree of 27 August 2026, archived); art. 1 and Title III chapter 1 (arts. 17-18) are indefinite (art. 82 § 2). What applies from 1 January 2027 is unknown. Financial interventions depend on the separate financing CAO and Constructiv's budget.","Checkin@Learning is a sector tool, unrelated to the statutory Checkinatwork/CIAW attendance registration; Flie must not treat one as the other. Technical access and data model not researched.","Research proposition only (PROPOSED, review null), not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-dfb4f4878b6e00b444138bc1","quote":"Artikel 31. In afwijking van artikel 36 wordt de Article 31. Par dérogation à l'article 36,"},{"id":"e2","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-dfb4f4878b6e00b444138bc1","quote":"attestatie van de aanwezigheid van de cursisten l'attestation de la présence des participants se fait"},{"id":"e3","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-dfb4f4878b6e00b444138bc1","quote":"ontwikkelde beheermodule Checkin@Learning. niveau sectoriel Checkin@Learning."},{"id":"e4","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-c4cef2d828418dbf6257b785","quote":"Artikel 36. De effectieve deelname van de Article 36. La participation effective des ouvriers"},{"id":"e5","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-2c100c88cccbc40878edc7d1","quote":"§ 3. De huidige overeenkomst verlengt de geldigheidsduur nogmaals tot 31 december 2026 van de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de organisatie van opleidings- en tewerkstellingsstelsels (registratienummer : 181689/CO/124) en wijzigt deze overeenkomst."},{"id":"e6","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-1f69a1b81527a627d3ce11ab","quote":"bepaalde duur. Zij treedt in werking op 1 januari janvier 2023 et prend fin le 31 décembre 2024.\n2023 en verstrijkt op 31 december 2024."},{"id":"e7","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-6e3e2857f626a447929f0a1b","quote":"Zij treedt in werking op 1 januari 2023 en verstrijkt op 31 december 2026"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e6"],"note":"Art. 82, para. 1: the fixed-term parts of the agreement are in force from 1 January 2023. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e7"],"note":"Exclusive. Art. 82, para. 1, as replaced by the agreement of 5 February 2026: the fixed-term parts expire on 31 December 2026. The original end date was 31 December 2024."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### pc124-cao-2023-06-26-training-employment p-8501b18fc85e347f45b1ed25 (context by lk-a9fad893-c801-4aa7-bff6-4594d3333a84)

```text
§ 3. Constructiv neemt een deel van de kosten voor § 3. Constructiv prend en charge une partie des
de organisatie van de beroepsopleiding in het coûts relatifs à l'organisation de la formation
bevoegde opleidingscentrum op zich. Constructiv professionnelle dans le centre de formation
betaalt aan de werkgever een forfaitair bedrag van compétent. Constructiv rembourse à l'employeur
€ 10,00 per effectief gevolgd opleidingsuur terug, un montant forfaitaire de 10,00 € par heure de
met een maximum van 160 uur per winterperiode. formation effectivement suivie avec un maximum
de 160 heures par période hivernale.
Wanneer de in het vorige lid bedoelde opleiding Lorsque la formation visée à l'alinéa précédent est
gratis door het opleidingscentrum wordt organisée gratuitement par le centre de formation,
georganiseerd, zal Constructiv dit bedrag van € 10 Constructiv verse ce montant de 10,00 €
rechtstreeks aan het opleidingscentrum betalen. directement au centre de formation. Le centre de
Het opleidingscentrum moet op voorhand het formation doit préalablement transmettre le
opleidingsprogramma en de kostenstructuur programme de la formation et la structure du coût.
doorgeven.
```

### pc124-cao-2023-06-26-training-employment p-a4ed2c1628ee403dc0ba43cb (cited by lk-a9fad893-c801-4aa7-bff6-4594d3333a84)

```text
Artikel 42. § 1. Constructiv kent aan Article 42. § 1er. Constructiv octroie aux ouvriers
bouwvakarbeiders, die op vraag van de werkgever, de la construction qui, à la demande de
Organisatie opleidings/tewerkstellingsstelsels - CAO - 26/06/2023 - CCT - Organisation régimes formation/emploi - 16
een winteropleiding volledig hebben gevolgd en l'employeur, ont suivi intégralement et avec fruit
gunstig hebben beëindigd, een opleidingspremie une formation hivernale une prime à la formation
toe van € 55,00 per opleidingsdag van minimaal de 55,00 € par journée de formation de 8 heures
8 uur. au minimum.
```

### pc124-cao-2023-06-26-training-employment p-f573d1c050b8c169596ca4b0 (cited by lk-a9fad893-c801-4aa7-bff6-4594d3333a84)

```text
§ 2. Het Beheerscomité bedoeld in artikel 23 van de § 2. Le Comité de gestion prévu à l'article 23 des
statuten van Constructiv bepaalt de regels voor de statuts de Constructiv détermine les modalités
indiening van de aanvraag van de premie evenals d'introduction de la demande de prime ainsi que
de eventueel bij deze aanvraag te voegen les éventuels documents à joindre à cette
documenten. demande.
Hoofdstuk 4. Avond- of Chapitre 4. Les formations du soir
zaterdagopleidingen ou du samedi
```

### pc124-cao-2023-06-26-training-employment p-8ea5d14514e0f96309eba9e5 (context by lk-a9fad893-c801-4aa7-bff6-4594d3333a84)

```text
Artikel 43. § 1. Als de bij een avond- of Article 43. § 1er. Lorsque l'ouvrier concerné par
zaterdagopleiding betrokken arbeider voldoet aan une formation organisée le soir ou le samedi
de voorwaarden bepaald door de collectieve répond aux conditions prévues par la convention
arbeidsovereenkomst bedoeld in artikel 62, § 1 om collective de travail visée à l'article 62, § 1er pour
recht te hebben op een premie, neemt Constructiv bénéficier d'une prime, Constructiv prend en
een deel van de kosten ten laste voor het charge une partie des coûts relatifs à l'organisation
organiseren van de beroepsopleiding in het de la formation professionnelle dans le centre de
bevoegde opleidingscentrum. Constructiv betaalt formation compétent. Constructiv rembourse à
de werkgever een forfaitair bedrag van € 10,00 per l'employeur un montant forfaitaire de 10,00 € par
effectief gevolgd opleidingsuur terug. heure de formation effectivement suivie.
Als de opleiding 's avonds wordt georganiseerd, is Lorsque la formation est organisée le soir, ce
deze terugbetaling beperkt tot 40 uur per remboursement est limitée à 40 heures par
werknemer en per jaar. Het jaar begint op 1 travailleur et par année débutant le 1er septembre
september en eindigt op 31 augustus van het et se terminant le 31 août de l'année suivante.
volgende jaar.
```

### pc124-training-extension-cao-2026-02-05-binding-2026-08-27 p-b5198522dfd29a11290768f2 (context by lk-a9fad893-c801-4aa7-bff6-4594d3333a84, lk-ab74e578-43fc-44f6-b51e-9255bb0d2cf7, lk-b3e1ccf6-9019-4555-b2b5-255b2de99b53, lk-b426181c-df27-4fe4-ab00-f89406c6d538, lk-c31dec2d-91cf-478a-9747-2b3d679f0e55, lk-e5d7ab60-9b7e-49ff-a478-fbd70dfc1e93, lk-f9b11850-9934-406e-999a-b3d6aba92c56)

```text
§ 2. De geldigheidsduur van deze verschillende overeenkomsten was aanvankelijk verlengd tot eind 2025 door de collectieve arbeidsovereenkomst van 3 juli 2025 (registratienummer : 194542/CO/124) en tot 31 maart 2026 door de collectieve arbeidsovereenkomst van 11 december 2025 (registratienummer : 197114/CO/124).
```

### pc124-training-extension-cao-2026-02-05-binding-2026-08-27 p-2c100c88cccbc40878edc7d1 (cited by lk-a9fad893-c801-4aa7-bff6-4594d3333a84, lk-ab74e578-43fc-44f6-b51e-9255bb0d2cf7, lk-b3e1ccf6-9019-4555-b2b5-255b2de99b53, lk-b426181c-df27-4fe4-ab00-f89406c6d538, lk-c31dec2d-91cf-478a-9747-2b3d679f0e55, lk-e5d7ab60-9b7e-49ff-a478-fbd70dfc1e93, lk-f9b11850-9934-406e-999a-b3d6aba92c56)

```text
§ 3. De huidige overeenkomst verlengt de geldigheidsduur nogmaals tot 31 december 2026 van de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de organisatie van opleidings- en tewerkstellingsstelsels (registratienummer : 181689/CO/124) en wijzigt deze overeenkomst.
Zij verlengt daarnaast de geldigheidsduur nogmaals tot 31 december 2026 van de volgende collectieve arbeidsovereenkomsten :
- De collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de financiering van de sectorale opleidingsregelingen (registratienummer : 181690/CO/124);
- De collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de toekenning van een opleidingspremie (registratienummer : 181720/CO/124);
- De collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de organisatie van de toepassingsprocedures voor de opleidings- en tewerkstellingsregelingen voor werknemers (registratienummer : 181722/CO/124);
- De collectieve arbeidsovereenkomst van 17 november 2022 betreffende de uitvoering van hoofdstuk 9 - Opleidingsplannen van de wet van 3 oktober 2022 houdende diverse arbeidsbepalingen (registratienummer : 176761/CO/124).
```

### pc124-training-extension-cao-2026-02-05-binding-2026-08-27 p-5d5f9851b9e9c4b65444fe68 (context by lk-a9fad893-c801-4aa7-bff6-4594d3333a84, lk-ab74e578-43fc-44f6-b51e-9255bb0d2cf7, lk-b3e1ccf6-9019-4555-b2b5-255b2de99b53, lk-b426181c-df27-4fe4-ab00-f89406c6d538, lk-c31dec2d-91cf-478a-9747-2b3d679f0e55, lk-e5d7ab60-9b7e-49ff-a478-fbd70dfc1e93, lk-f9b11850-9934-406e-999a-b3d6aba92c56)

```text
Art. 3. De huidige overeenkomst heeft ook tot doel de geldigheidsduur van de collectieve arbeidsovereenkomst van 14 september 2023 betreffende de organisatie van een sectorale outplacement (registratienummer : 183902/CO/124) nogmaals te verlengen tot 31 december 2026 en te wijzigen naar aanleiding van de opheffing van afdeling 3 van hoofdstuk V van de wet van 5 september 2001 tot de verbetering van de werkgelegenheidsgraad van de werknemers door artikel 165 van de programmawet van 26 december 2022.
HOOFDSTUK II. - Verlenging van collectieve arbeidsovereenkomsten betreffende opleiding en tewerkstelling
```

### pc124-cao-2023-06-26-training-employment p-1cf8d2a2b908a6fecc3002d6 (context by lk-a9fad893-c801-4aa7-bff6-4594d3333a84, lk-ab74e578-43fc-44f6-b51e-9255bb0d2cf7, lk-b3e1ccf6-9019-4555-b2b5-255b2de99b53, lk-b426181c-df27-4fe4-ab00-f89406c6d538, lk-c31dec2d-91cf-478a-9747-2b3d679f0e55, lk-e15ee799-de6a-4478-8180-d32db1a8cf9e, lk-e5d7ab60-9b7e-49ff-a478-fbd70dfc1e93, lk-f9b11850-9934-406e-999a-b3d6aba92c56)

```text
§ 4. Het uitvoerend bureau van het regionale § 4. Le bureau exécutif de la plateforme régionale
platform van Constructiv Building on People (BOP) de Constructiv Building on People (BOP),
is paritair samengesteld uit vertegenwoordigers van composé, de manière paritaire, de représentants
de patronale en syndicale organisaties van de des organisations patronales et syndicales du
bouwsector. Het spant zich over het algemeen in secteur de la construction s'efforce de manière
om: générale:
" bouwopleidingen te bevorderen; " de promouvoir la formation dans les métiers
de la construction;
" de beroepsoriëntatie van met name de " de stimuler l'orientation professionnelle,
jongeren naar de bouwsector te stimuleren; notamment des jeunes, vers les emplois dans
le secteur de la construction;
" de bijzonderheden van de plaatselijke " d'analyser les particularités du marché local
arbeidsmarkt te analyseren en er de lessen uit du travail et d'en tirer les enseignements pour
te trekken voor de volbrenging van de l'accomplissement de l'action générale de
algemene promotieactie. promotion.
Titel VI. Slotbepalingen Titre VI. Dispositions finales
```

### pc124-cao-2023-06-26-training-employment p-1f69a1b81527a627d3ce11ab (cited by lk-a9fad893-c801-4aa7-bff6-4594d3333a84, lk-ab74e578-43fc-44f6-b51e-9255bb0d2cf7, lk-b3e1ccf6-9019-4555-b2b5-255b2de99b53, lk-b426181c-df27-4fe4-ab00-f89406c6d538, lk-c31dec2d-91cf-478a-9747-2b3d679f0e55, lk-e15ee799-de6a-4478-8180-d32db1a8cf9e, lk-e5d7ab60-9b7e-49ff-a478-fbd70dfc1e93, lk-f9b11850-9934-406e-999a-b3d6aba92c56)

```text
Artikel 82. § 1. Onder voorbehoud van artikel 1 en Article 82. § 1. Sous réserve de l'article 1er et du
van Hoofdstuk 1 van Titel III die worden Chapitre 1 du Titre III qui font l'objet de dispositions
onderworpen aan afzonderlijke bepalingen met distinctes quant à leur durée de validité, cette
betrekking tot hun geldigheidsduur, wordt deze convention collective de travail est conclue pour
collectieve arbeidsovereenkomst gesloten voor une durée déterminée. Elle entre en vigueur le 1er
bepaalde duur. Zij treedt in werking op 1 januari janvier 2023 et prend fin le 31 décembre 2024.
2023 en verstrijkt op 31 december 2024.
Organisatie opleidings/tewerkstellingsstelsels - CAO - 26/06/2023 - CCT - Organisation régimes formation/emploi - 29
```

### pc124-cao-2023-06-26-training-employment p-50c3905ee5bfae91ddbb233f (context by lk-a9fad893-c801-4aa7-bff6-4594d3333a84, lk-ab74e578-43fc-44f6-b51e-9255bb0d2cf7, lk-b3e1ccf6-9019-4555-b2b5-255b2de99b53, lk-b426181c-df27-4fe4-ab00-f89406c6d538, lk-c31dec2d-91cf-478a-9747-2b3d679f0e55, lk-e15ee799-de6a-4478-8180-d32db1a8cf9e, lk-e5d7ab60-9b7e-49ff-a478-fbd70dfc1e93, lk-f9b11850-9934-406e-999a-b3d6aba92c56)

```text
§ 2. Artikel 1 en de bepalingen van Hoofdstuk 1 van § 2. L'article 1er et les dispositions du Chapitre 1 du
Titel III van deze overeenkomst worden voor Titre III de cette convention sont conclus pour une
onbepaalde duur afgesloten. Zij treden in werking durée indéterminée et entrent en vigueur le 1er
op 1 januari 2023. Dit onderdeel van deze janvier 2023. Cette partie de la convention peut
overeenkomst kan worden opgezegd door één der être dénoncée par chacune des parties moyennant
partijen met een opzegtermijn van zes maanden un préavis de six mois notifié par lettre
betekend bij een ter post aangetekende brief recommandée adressée au Président de la
gericht aan de Voorzitter van het Paritair Comité Commission paritaire de la construction.
voor het Bouwbedrijf.
Organisatie opleidings/tewerkstellingsstelsels - CAO - 26/06/2023 - CCT - Organisation régimes formation/emploi - 30
```

### pc124-training-extension-cao-2026-02-05-binding-2026-08-27 p-e18c42587ddaa2f9ade6ebe8 (context by lk-a9fad893-c801-4aa7-bff6-4594d3333a84, lk-ab74e578-43fc-44f6-b51e-9255bb0d2cf7, lk-b3e1ccf6-9019-4555-b2b5-255b2de99b53, lk-b426181c-df27-4fe4-ab00-f89406c6d538, lk-c31dec2d-91cf-478a-9747-2b3d679f0e55, lk-e15ee799-de6a-4478-8180-d32db1a8cf9e, lk-e5d7ab60-9b7e-49ff-a478-fbd70dfc1e93, lk-f9b11850-9934-406e-999a-b3d6aba92c56)

```text
Art. 4. § 1. In de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de organisatie van opleidings- en tewerkstellingsstelsels (registratienummer : 181689/CO/124), waarvan de geldigheidsduur werd verlengd door de collectieve arbeidsovereenkomsten van 3 juli 2025 en 11 december 2025 (registratienummers : 194542/CO/124 en 197114/CO/124), wordt in hoofdstuk III (De regeling van de winteropleidingen) van titel III (Opleidings- en tewerkstellingsregelingen voor arbeiders) een artikel 42/1 toegevoegd dat als volgt luidt :
"Art. 42/1. Het Beheerscomité Building on People, bedoeld in artikel 23 van de statuten van Constructiv, is belast met de regelmatige monitoring van de winteropleidingen en met de kwaliteitscontrole van deze winteropleidingen. Binnen drie maanden na afloop van de toepassingsperiode van de winteropleidingen wordt verslag uitgebracht aan het voormelde Beheerscomité over de evolutie van het gebruik, de inhouden en de kwaliteit, de verhouding tot de andere opleidingsstelsels van deze winteropleidingen.".
```

### pc124-training-extension-cao-2026-02-05-binding-2026-08-27 p-6e3e2857f626a447929f0a1b (cited by lk-a9fad893-c801-4aa7-bff6-4594d3333a84, lk-ab74e578-43fc-44f6-b51e-9255bb0d2cf7, lk-b3e1ccf6-9019-4555-b2b5-255b2de99b53, lk-b426181c-df27-4fe4-ab00-f89406c6d538, lk-c31dec2d-91cf-478a-9747-2b3d679f0e55, lk-e15ee799-de6a-4478-8180-d32db1a8cf9e, lk-e5d7ab60-9b7e-49ff-a478-fbd70dfc1e93, lk-f9b11850-9934-406e-999a-b3d6aba92c56)

```text
§ 2. In de voormelde collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de organisatie van opleidings- en tewerkstellingsstelsels, wordt artikel 82, § 1, vervangen door de volgende bepaling :
"Onder voorbehoud van artikel 1 en van hoofdstuk I van titel III die worden onderworpen aan afzonderlijke bepalingen met betrekking tot hun geldigheidsduur, wordt deze collectieve arbeidsovereenkomst gesloten voor bepaalde duur. Zij treedt in werking op 1 januari 2023 en verstrijkt op 31 december 2026.".
```

### pc124-training-extension-cao-2026-02-05-binding-2026-08-27 p-c54ba54530c301a1630269e6 (context by lk-a9fad893-c801-4aa7-bff6-4594d3333a84, lk-ab74e578-43fc-44f6-b51e-9255bb0d2cf7, lk-b3e1ccf6-9019-4555-b2b5-255b2de99b53, lk-b426181c-df27-4fe4-ab00-f89406c6d538, lk-c31dec2d-91cf-478a-9747-2b3d679f0e55, lk-e15ee799-de6a-4478-8180-d32db1a8cf9e, lk-e5d7ab60-9b7e-49ff-a478-fbd70dfc1e93, lk-f9b11850-9934-406e-999a-b3d6aba92c56)

```text
Art. 5. In de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de financiering van de sectorale opleidingsregelingen (registratienummer : 181690/CO/124), waarvan de geldigheidsduur werd verlengd door de collectieve arbeidsovereenkomsten van 3 juli 2025 en 11 december 2025 (registratienummers : 194542/CO/124 en 197114/CO/124), wordt artikel 5 vervangen door de volgende bepaling :
"Art. 5. Deze collectieve arbeidsovereenkomst wordt gesloten voor een bepaalde duur. Zij treedt in werking op 1 januari 2023 en verstrijkt op 31 december 2026.".
```

### pc124-cao-2023-06-26-training-employment p-a3f45edcd44a48d541398ef0 (context by lk-ab74e578-43fc-44f6-b51e-9255bb0d2cf7)

```text
Artikel51. Uiterlijk op het einde van de 6de maand, Article 51. Au plus tard à la fin du 6éme mois de la
zal de werkgever een functioneringsgesprek met de période d'accompagnement, l'employeur aura un
bij artikel 45 bedoelde arbeider hebben op basis entretien de fonctionnement avec l'ouvrier visé à
van een model dat door Gonstructiv werd l'article 45 sur la base d'un modèle établi par
opgesteld. Gonstructiv.
Het bij artikel 53 bedoelde opleidingsprogramma Sur la base des résultats de cet entretien de
kan op basis van de resultaten van dit fonctionnement, le programme de formation visé à
functioneringsgesprek worden aangepast. l'article 53 pourra être adapté.
Organisatie opleidings/tewerkstellingsstelsels - CAO - 26/06/2023 - CCT - Organisation régimes formation/emploi - 19
Afdeling 5. Opleidingsprogramma Section 5. Programme de formation
Artikel52. Vóór het afsluiten van de bijlage Article 52. Préalablement à la conclusion de
bedoeld bij artikel 49 van deze overeenkomst l'annexe visée à l'article 49 de cette convention,
evalueert de werkgever bedoeld bij artikel 1 de l'employeur visé à l'article 1er procède à une
arbeider. Constructiv verleent zijn medewerking in évaluation de l'ouvrier. Constructiv apporte son
de vorm van roosters om de beroepsbekwaamheid aide sous forme de grilles d'évaluation des
te evalueren ter beschikking gesteld aan de compétences à l'employeur qui le souhaite.
werkgever die dit wenst.
Artikel53. De inhoud van het Article 53. Le contenu du programme de
opleidingsprogramma wordt opgesteld, op grond formation est établi, sur la base de l'évaluation
van de evaluatie bedoeld bij artikel 52 van deze visée à l'article 52 de cette convention, par
```

### pc124-cao-2023-06-26-training-employment p-e9409f33cbe076d65b62b5ba (cited by lk-ab74e578-43fc-44f6-b51e-9255bb0d2cf7)

```text
overeenkomst door de werkgever en de meester- l'employeur et le maître-mentor en collaboration
mentor in samenwerking met Constructiv. Het avec Constructiv. Le programme de formation est
opleidingsprogramma bestaat hoofdzakelijk uit uren composé principalement d'heures de formation
praktische opleiding en bijkomstig uit uren pratique et accessoirement d'heures de formation
aanvullende theoretische opleiding aangepast aan théorique complémentaire adaptée au métier.
het beroep.
Artikel54. § 1. Voor het deel van het Article 54. § 1er• Pour la partie du programme de
opleidingsprogramma dat betrekking heeft op de formation qui concerne la formation pratique, le
praktijkopleiding mag de meester-mentor bedoeld maître-mentor visé à l'article 47 peut assurer
bij artikel 47 gelijktijdig maximaal 3 arbeiders simultanément l'accompagnement de maximum
begeleiden. 3 ouvriers.
```

### pc124-cao-2023-06-26-training-employment p-d87d4aada5ae01d33d9bd49d (cited by lk-ab74e578-43fc-44f6-b51e-9255bb0d2cf7, lk-e15ee799-de6a-4478-8180-d32db1a8cf9e)

```text
§ 2. Voor het deel van het opleidingsprogrammadat § 2. Pour la partie du programme de formation qui
betrekking heeft op de aanvullende theoretische concerne la formation théorique complémentaire
opleiding aangepast aan het beroep mag een adaptée au métier, un maître-mentor peut assurer
meester-mentor gelijktijdig maximaal 9 arbeiders simultanément l'accompagnement de maximum
begeleiden 9 ouvriers.
```

### pc124-cao-2023-06-26-training-employment p-d31e7c07ee34d06eeeadc61c (cited by lk-ab74e578-43fc-44f6-b51e-9255bb0d2cf7, lk-e15ee799-de6a-4478-8180-d32db1a8cf9e)

```text
§ 3. Voor de uren bedrijfsinterne opleiding heeft de § 3. L'ouvrier a droit à sa rémunération normale à
arbeider recht op de betaling, door de werkgever, charge de l'employeur pour les heures de
van zijn normale loon. formation interne en entreprise.
Afdeiing 6. Financiële tussenkomsten Section 6. Interventions financières
Artikel55. Binnen de grenzen van de beschikbare Article 55. Dans les limites des disponibilités
middelen van Constructiv geniet de werkgever een budgétaires de Constructiv, l'employeur bénéficie
premie die jaarlijks 1.000,00 euro per meester- d'une prime d'un montant annuel de 1.000,00 € par
mentor die een bedrijfsinterne opleiding op zich un maître-mentor qui a assuré une formation
heeft genomen. Deze premie wordt ten vroegste interne en entreprise. Cette prime est payée, au
betaald in de loop van de 13de maand volgend op plus tôt dans le courant du 13ème mois qui suit la
het afsluiten van de bij artikel 49 van deze conclusion de l'annexe visée à l'article 49 de cette
overeenkomst bedoelde bijlage. Deze premie is niet convention. Cette prime n'est pas cumulable avec
cumuleerbaar met de door artikel27 van de cao van la prime de 1.000,00 € visée par l'article 27 de la
26 juni 2023 over duurzame beroepsintegratie, cet du 26 juin 2023 relative à l'insertion durable,
herintegratie en opleiding van risicogroepen réinsertion et formation professionnelle des
bepaalde premie van € 1.000,00. groupes à risque.
Bij voortijdig vertrek van de arbeider wordt het En cas de départ anticipé de l'ouvrier, le montant
bedrag van de jaarlijkse premie berekend op basis de la prime annuelle est calculé en fonction du
van het aantal verstreken maanden van de nombre de mois écoulés de la période
Organisatie opleidings/tewerkstellingsstelsels - CAO - 26/06/2023 - CCT - Organisation régimes formation/emploi - 20
```

### pc124-cao-2023-06-26-training-employment p-667fd16a1864ca87c06e47f3 (context by lk-b3e1ccf6-9019-4555-b2b5-255b2de99b53)

```text
artikel 23 van de statuten van Constructiv bedoelde paiement de l'intervention sectorielle aux
Beheerscomité staat de betaling van de sectorale employeurs qui, devenus débiteurs envers
tussenkomst toe aan werkgevers die, nadat ze Constructiv, ont régularisé leur situation.
bedragen verschuldigd waren aan Constructiv, hun
situatie geregulariseerd hebben.
```

### pc124-cao-2023-06-26-training-employment p-c3ccc7cfe269fd3ef564b407 (cited by lk-b3e1ccf6-9019-4555-b2b5-255b2de99b53)

```text
§ 3. Als het aantalopleidingsuren gevolgd per § 3. Lorsque le nombre d'heures de formation
werknemer en per jaar dat begint op 1 september suivies par travailleur et par année débutant le 1er
en eindigt op 31 augustus van het volgende septembre et se terminant le 31 août de l'année
kalenderjaar de minimumduur bereikt van de civile suivante atteint la durée minimale des
opleidingen erkend in het kader van de regeling formations reconnues dans le cadre de la
betaald educatief verlof georganiseerd door réglementation du congé-éducation payé organisé
afdeling ô van hoofdstuk 4 van de herstelwet van par la section 6 du chapitre 4 de !a loi de
22 januari 1985 houdende sociale bepalingen redressement du 22 janvier 1985 contenant des
bestaat de sectorale tussenkomst uit een voorschot dispositions sociales, l'intervention sectorielle est
gelijk aan € 25 per effectief gevolgd opleidingsuur constituée d'un acompte égal à 25,00 € par heure
op voorwaarde dat de geldende reglementering de formation effectivement suivie pour autant que
volgens de vestigingseenheid waartoe de la réglementation applicable en fonction de l'unité
betrokken werknemers behoren, de onderneming d'établissement dont relèvent les travailleurs
toestaat om Constructiv aan te stellen om alle concernés autorise l'entreprise à mandater
administratieve en financiële opvolging van haar Constructiv pour assurer l'ensemble du suivi
dossier uit te voeren. In dit geval wordt een administratif et financier de son dossier. Dans ce
sectoraal stelsel van "terugbetaling- cas, un système sectoriel de "remboursement-
indeplaatsstelling" in werking gesteld, in het kader subrogation" est mis en œuvre dans le cadre de
van de toepassing van de bij paragraaf 1 bepaalde l'application des régimes visés au § 1er. Cet
regelingen. Dit voorschot kan worden aangevuld acompte peut être complété par l'octroi d'un
```

### pc124-cao-2023-06-26-training-employment p-1a359b4496003d383c565090 (context by lk-b3e1ccf6-9019-4555-b2b5-255b2de99b53)

```text
door de toekenning van een bijkomend bedrag montant complémentaire dont les conditions ainsi
waarvan de voorwaarden en het bedrag worden que le montant sont déterminées au § 4.
vastgesteld bij paragraaf 4.
Organisatie opleidings/tewerkstellingsstelsels - CAO - 26/06/2023 - CCT - Organisation régimes formation/emploi - 14
```

### pc124-cao-2023-06-26-training-employment p-407bcc81d3453d91aa373f0a (cited by lk-b3e1ccf6-9019-4555-b2b5-255b2de99b53)

```text
§ 4. Als de opleiding aanleiding geeft tot een § 4. Lorsque la formation donne lieu à une
tussenkomst van de bevoegde gewestelijke of intervention des autorités régionales ou
gemeenschapsoverheden in de loonkosten en voor communautaires compétentes dans le coût
zover het niet om een bedrijfsinterne opleiding gaat, salarial et pour autant qu'il ne s'agisse pas d'une
wordt het bij paragraaf 3 bedoelde voorschot formation interne en entreprise, l'acompte visé au
aangevuld met een bijkomend bedrag dat §3 est complété par un montant complémentaire
overeenstemt met het verschil tussen de équivalent à la différence entre l'intervention des
tegemoetkoming van de gewestelijke overheden en autorités régionales et le montant de 15,00 €. Ce
het bedrag van € 15. Dit bijkomende bedrag wordt montant complémentaire est versé à l'entreprise
uitbetaald aan de onderneming bij de definitieve lors du décompte définitif qui intervient avant la fin
afrekening die plaatsvindt vóór het einde van het du trimestre qui suit la période visée à l'article 38,
kwartaal dat volgt op de periode bedoeld bij artikel § 2.
38, tweede paragraaf.
```

### pc124-cao-2023-06-26-training-employment p-2a5b15597b801928e62f343a (context by lk-b3e1ccf6-9019-4555-b2b5-255b2de99b53)

```text
§ 5. Als dit sectorale stelsel van "terugbetaling- § 5. En l'absence de possibilité d'appliquer ce
indeplaatsstelling" niet kan worden toegepast, système sectoriel de "remboursement-
stuurt de werkgever zijn aanvraag tot terugbetaling subrogation", l'employeur adresse sa demande de
naar de bevoegde gewestelijke administratie. In dit remboursement à l'administration régionale
geval zal geen enkele tussenkomst ten laste van compétente. Dans cette situation, aucune
Constructiv vallen. intervention ne sera à charge de Constructiv.
```

### pc124-cao-2023-06-26-training-employment p-177ed527e5742e84cee5e772 (cited by lk-b426181c-df27-4fe4-ab00-f89406c6d538, lk-e5d7ab60-9b7e-49ff-a478-fbd70dfc1e93)

```text
Artikel 25. De arbeiders die geen 5 jaar anciënniteit Article 25. Les ouvriers qui n'ont pas 5 ans
in de sector hebben, kunnen een d'ancienneté dans le secteur peuvent bénéficier
veiligheidsopleiding van minimaal 16 uur volgen. d'une formation en matière de sécurité d'une durée
Deze opleiding wordt verdeeld in 8 uur theoretische minimale de 16 heures. Cette formation se répartit
veiligheidsopleiding en 8 uur veiligheidsopleiding en 8 heures de formation théorique à la sécurité et
die specifiek gericht is op het beroep dat de en 8 heures de formation à la sécurité spécifique
arbeider in de onderneming uitoefent. au métier que l'ouvrier exerce dans l'entreprise
Een specifieke collectieve arbeidsovereenkomst Les modalités d'application et de dispense
regelt de toepassing en de eventuele vrijstelling van éventuelle font l'objet d'une convention collective
de regels. de travail spécifique.
```

### pc124-cao-2023-06-26-training-employment p-25e088715bef206eaaddba10 (cited by lk-b426181c-df27-4fe4-ab00-f89406c6d538, lk-e5d7ab60-9b7e-49ff-a478-fbd70dfc1e93)

```text
Artikel 26. De sectorintreders zonder Article 26. Les ouvriers entrant dans le secteur
bouwopleiding dienen een veiligheidsopleiding te sans formation en construction doivent pouvoir
kunnen volgen. De inhoud ervan dient aangepast te suivre une formation sécurité. Le contenu de celle-
zijn aan de aard van de functie en van het bedrijf en ci doit être adapté à la nature de la fonction et de
voorziet in een gefaseerde invulling. Deze l'entreprise et prévoir la posslbillté d'être complété
opleidingen worden ontwikkeld door Constructiv. de manière échelonnée. Ces formations sont
développées par Constructiv.
Afdeling 3. Specifieke bepalingen voor digitale Section 3. Dispositions spécifiques aux
opleidingen formations digitales
Artikel27. Onder digitale opleiding in de zin van Article 27. Par formation digitale au sens de cette
deze collectieve arbeidsovereenkomst wordt convention collective de travail, on entend tout ou
Organisatie opleidings/tewerkstellingsstelsels - CAO - 26/06/2023 - CCT - Organisation régimes formation/emploi - 10
verstaan de gehele of gedeeltelijke opleiding in partie d'une formation en lien avec l'exercice de la
verband met de uitoefening van het beroep of op profession ou en matière de sécurité destinée aux
het gebied van de veiligheid die bestemd is voor de ouvriers des entreprises visées à l'article 1er de
arbeiders van de in artikelivan deze cette convention, qui repose sur l'utilisation d'outils
overeenkomst bedoelde ondernemingen, die digitaux et qui permet aux apprenants de se former
gebaseerd is op het gebruik van digitale autrement, tant en présentiel qu'en distanciel.
hulpmiddelen en die de lerenden in staat stelt om
op een andere manier, zowel in een opleidings-
```

### pc124-cao-2023-06-26-training-employment p-e87364401f58e911993b397b (cited by lk-b426181c-df27-4fe4-ab00-f89406c6d538)

```text
centrum als van thuis uit, een opleiding te volgen.
Deze kan door de arbeider worden gevolgd in een Elle peut être suivie par l'ouvrier dans un centre de
opleidingscentrum dat voldoet aan de voorwaarden formation répondant aux conditions fixées dans
van deze collectieve arbeidsovereenkomst of in de cette convention collective ou dans les locaux de
lokalen van de onderneming. Om de kwaliteit van l'entreprise. Afin d'assurer une formation de
de opleiding te vrijwaren, mag het aantal qualité, le nombre de participants ne peut
deelnemers niet meer dan 20 bedragen. dépasser 20 personnes.
```

### pc124-cao-2023-06-26-training-employment p-9fb7d284a495a802198491a8 (cited by lk-b426181c-df27-4fe4-ab00-f89406c6d538)

```text
Artikel 28. In afwijking van artikel20, § 2, bedraagt Article 28. Par dérogation à l'article 20, § 2, une
de minimale duurtijd van een digitale opleiding 2 formation digitale a une durée minimale de
uur. 2 heures.
```

### pc124-cao-2023-06-26-training-employment p-eef3771984463551c03ab672 (context by lk-b426181c-df27-4fe4-ab00-f89406c6d538)

```text
Artikel 29. Een digitale opleiding komt slechts voor Article 29. Pour qu'une formation digitale ouvre le
sectorale ondersteuning in aanmerking indien zij droit à une intervention sectorielle, elle doit être
wordt verstrekt door een centrum dat beschikt over assurée par un centre qui dispose d'un agrément
een structurele sectorale erkenning in de zin van sectoriel structurel au sens de l'article 40, § 1er.
artikel40, § 1.
Het opleidingscentrum beschikt over de nodige Le centre de formation dispose de l'équipement
digitale technische apparatuur. Deze apparatuur technique digital approprié. Cet équipement
voldoet aan de kwaliteitseisen van Constructiv. Het répond aux exigences de qualité requises par
beschikt ook over opleidingsfaciliteiten die voldoen Constructiv. " dispose également de lieux de
aan de kwaliteitseisen voor digitale opleiding. formation adaptés aux exigences de qualité d'une
formation digitale.
```

### pc124-cao-2022-02-10-rest-days p-25b99353b854ec237609eab0 (context by lk-b7fcb44c-2bfe-42f8-92e6-85f94377c19b, lk-e4935b41-bd25-46f4-a681-9963ef3d87ff)

```text
Artikel 6. De Patronale Dienst bedoeld bij artikel12 Article 6. L'Office patronal visé à l'article 12 des
van de statuten van Constructiv is belast met de statuts Constructivest chargé de l'organisation
administratieve, boekhoudkundige en financiële administrative, comptable et financière des
organisatie van de verrichtingen welke voortvloeien opérations résultant de l'application de cette CCT.
uit de toepassing van deze cao.
Artikel7. Overeenkomstig het artikel12 van de wet Article 7. Conformément à l'article 12 de la loi du
van 24 juli 1987 betreffende de tijdelijke arbeid, de 24 juillet 1987 sur le travail temporaire, le travail
uitzendarbeid en het ter beschikking stellen van intérimaire et la mise de travailleurs à la disposition
werknemers ten behoeve van gebruikers, is de d'utilisateurs, la cotisation à Constructiv, fixée à
bijdrage aan Constructiv, vastgesteld in artikel 6 van l'article 6 de l'arrêté royal na 213 précité, est
het voormeld koninklijk besluit nr. 213, eveneens également due par les agences d'intérim pour les
verschuldigd door de uitzendkantoren voor de ouvriers qu'elles mettent à la disposition
arbeiders die zij ter beschikking stellen van d'entreprises de construction.
bouwondernemingen.
```

### pc124-cao-2022-02-10-rest-days p-7352adf1053ac28ec40082b1 (cited by lk-b7fcb44c-2bfe-42f8-92e6-85f94377c19b, lk-c81f3777-2fd5-4ad2-abf4-b8a314c5380a)

```text
Artikel 8. De opzeggingstermijn betekend door de Article 8. Le préavis notifié par l'employeur est
werkgever wordt geschorst tijdens de rustdagen die suspendu pendant les jours de repos octroyés en
krachtens deze cao en het voormeld koninklijk vertu de cette CCT et de l'arrêté royal na 213
besluit nr. 213 worden toegekend: précité:
In de periode van 3 januari 2023 tot en met 6 Dans la période allant du 3 janvier 2023
januari 2023; jusqu'au 6 janvier 2023 1\l<..:.C::u...b ;
In de periode van 26 december 2023 tot en met Dans la période allant du 26 décembre 2023
5 januari 2024; jusqu'au 5 janvier 2024 ine eLLS ~
In de periode van 23 december 2024 tot en met Dans la période allant du 23 décembre 2024
3 januari 2025. jusqu'au 3 janvier 2025 inCe ...L5'"~
In de periode van 22 december 2025 tot en met Dans la période allant du 22 décembre 2025
2 januari 2026 jusqu'au 2 janvier 2026 iiîCe<-<-s 'I
In de periode van 21 december 2026 tot en met Dans la période allant du 21 décembre 2026
31 december 2026. jusqu'au 31 décembre 2026j(")ce ...A5",
cao Arbeidsduurvermindering 2023-2026 -10/02/2022 - CCT Réduction de la durée de travaiI2023-2026 ... 4
Hoofdstuk 4 - Strijd tegen de sociale Chapitre 4 - Lutte contre la fraude sociale
fraude
```

### pc124-cao-2022-02-10-rest-days p-dd14893b35b332ad0ec5171a (cited by lk-b7fcb44c-2bfe-42f8-92e6-85f94377c19b, lk-c81f3777-2fd5-4ad2-abf4-b8a314c5380a)

```text
Artikel 9. In afwijking op artikel 5 bepaalt dit Article 9. Par dérogation à l'article 5, ce chapitre
hoofdstuk: fixe:
1° specifieke regels voor de berekening van de 1° des règles spécifiques de calcul de l'indemnité
dagelijkse forfaitaire vergoeding voor de forfaitaire quotidienne pour les ouvriers qui,
arbeiders die tijdens de referteperiode pendant la période de référence, ont été mis en
gedurende tenminste 75 dagen tijdelijk chômage temporaire pour manque de travail
werkloos werden gesteld bij gebrek aan werk résultant des causes économiques pendant au
wegens economische oorzaken; moins 75 jours;
2° de modaliteiten van terugvordering van een 2° les modalités de récupération d'un montant
forfaitair bedrag bij de werkgevers indien de forfaitaire auprès des employeurs si les
arbeiders tijdens de referteperiode gedurende ouvriers, pendant la période de référence, ont
tenminste 50 dagen tijdelijk werkloos werden été mis en chômage temporaire pour manque
gesteld bij gebrek aan werk wegens de travail résultant des causes économiques
economische oorzaken. pendant au moins 50 jours.
Afdeling 1 - Definities Section 1 - Définitions
```

### pc124-cao-2022-02-10-rest-days p-a30b534b88d30c600c4ab9a5 (context by lk-b7fcb44c-2bfe-42f8-92e6-85f94377c19b, lk-c0b84be1-b3ef-4655-a6e8-f338ff45fb2d, lk-c81f3777-2fd5-4ad2-abf4-b8a314c5380a, lk-e4935b41-bd25-46f4-a681-9963ef3d87ff, lk-ed95c563-bbf5-41c3-834f-f2e43311c9d8, lk-ef4f5403-e1af-454e-9e3e-3148464036c2)

```text
Artikel 14. Indien de arbeider in de referteperiode Article 14. Si au cours de la période de référence,
bij meerdere werkgevers was tewerkgesteld, wordt l'ouvrier a été occupé chez plusieurs employeurs, la
er enkelovergegaan tot terugvordering bij die récupération se fait uniquement chez le(s)
werkgever(s) bij wie er een overmatig gebruik van employeur(s) chez le(s)quel(s) il y a eu une
economische werkloosheid geweest is voor de utilisation excessive du chômage économique pour
betrokken arbeider in de referteperiode. l'ouvrier concerné dans la période de référence.
cao Arbeidsduurvermindering 2023-2026 -10/02/2022 - CCT Réduction de la durée de travai12023-2026 - 6
Er is een overmatig gebruik van economische II Y a une utilisation excessive du chômage
werkloosheid in de zin van vorig lid wanneer het économique au sens de l'alinéa précédent lorsque
resultaat van de volgende formule groter of gelijk is le résultat de la formule suivante est égal ou
aan 0,2185: supérieur à 0,2185 :
Aantal dagen eeo bij WG Nombre de jours eeo chez EMPL
Aantal dagen DmfA bij WG - vakantiedagen - rustdagen Nombre de jours Dmfa EMPL - jours vacances - jours repos
Het terug te vorderen bedrag wordt als volgt Le montant à récupérer est calculé comme suit:
berekend:
Aantal dagen eeo bij WG Nombre de jours eeo chez EMPL
Aantal vergoede dagen € 60 x ---------- Nombre de jours indemnisés € 60 x ----------
Aantal dagen eeo in referteperiode Nombre de jours eeo dans période de réf.
Hoofdstuk 5 - Geldigheidsduur Chapitre 5 - Durée de validité
ArtikeliS. Deze cao wordt gesloten voor een Article 15. Cette CCT est conclue pour une durée
```

### pc124-cao-2022-02-10-rest-days p-3fa9430cf8d5eb6e09a6ade9 (cited by lk-b7fcb44c-2bfe-42f8-92e6-85f94377c19b, lk-c0b84be1-b3ef-4655-a6e8-f338ff45fb2d, lk-c81f3777-2fd5-4ad2-abf4-b8a314c5380a, lk-e4935b41-bd25-46f4-a681-9963ef3d87ff, lk-ed95c563-bbf5-41c3-834f-f2e43311c9d8, lk-ef4f5403-e1af-454e-9e3e-3148464036c2)

```text
bepaalde duur. Ze treedt in werking op 1 januari déterminée. Elle entre en vigueur le 1er janvier 2023
2023 en verstrijkt op 31 december 2026. et expire le 31 décembre 2026.
cao Arbeidsduurverrnindering 2023-2026 -10/02/2022 - CCT Réduction de la durée de travail 2023-2026 - 7
```

### pc124-cao-2022-02-10-rest-days p-c89af1ce21c86c717ef93d59 (context by lk-c0b84be1-b3ef-4655-a6e8-f338ff45fb2d, lk-ef4f5403-e1af-454e-9e3e-3148464036c2)

```text
Dinsdag 24 december 2024; Le mardi 24 décembre 2024 ;
Donderdag 26 december 2024; Le jeudi 26 décembre 2024 ;
Vrijdag 27 december 2024; Le vendredi 27 décembre 2024 ;
Maandag 30 december 2024; Le lundi 30 décembre 2024 ;
Dinsdag 31 december 2024. Le mardi 31 décembre 2024.
Voor 2025: Pour 2025 :
Dinsdag 23 december 2025; Le mardi 23 décembre 2025 ;
Woensdag 24 december 2025; Le mercredi 24 décembre 2025 ;
Vrijdag 26 december 2025; Le vendredi 26 décembre 2025 ;
Maandag 29 december 2025; Le lundi 29 décembre 2025 ;
Dinsdag 30 december 2025; Le mardi 30 décembre 2025 ;
Woensdag 31 december 2025. Le mercredi 31 décembre 2025.
Voor 2026: Pour 2026 :
Woensdag 23 december 2026; Le mercredi 23 décembre 2026 ;
Donderdag 24 december 2026; Le jeudi 24 décembre 2026 ;
Maandag 28 december 2026; Le lundi 28 décembre 2026 ;
Dinsdag 29 december 2026; Le mardi 29 décembre 2026 ;
Woensdag 30 december 2026; Le mercredi 30 décembre 2026 ;
Donderdag 31 december 2026. Le jeudi 31 décembre 2026.
```

### pc124-cao-2022-02-10-rest-days p-5b148db204f41c7b1443fd94 (cited by lk-c0b84be1-b3ef-4655-a6e8-f338ff45fb2d)

```text
Artikel 3. Het is verboden de bij artikel 1 bedoelde Article 3. II est interdit d'occuper des ouvriers visés
arbeiders gedurende de bij artikel 2 bepaalde à l'article 1er pendant les jours de repos prévus par
rustdagen tewerk te stellen. l'article 2.
In afwijking van dit verbod mogen de arbeiders Par dérogation à cette interdiction, ces ouvriers
gedurende deze rustdagen worden tewerkgesteld: peuvent être occupés pendant ces jours de repos:
1° Wanneer de ondernemingen waarin ze 1° Lorsque les entreprises dans lesquelles ils sont
tewerkgesteld zijn, gewoonlijk een periode van occupés connaissent habituellement une
intense activiteit kennen op het ogenblik van de période d'intense activité à l'époque de l'octroi
toekenning van de rustdagen; des jours de repos;
2° Wanneer zij belast zijn met de klantendienst bij 2° Lorsqu'ils sont chargés du service à la clientèle
handelaars in bouwmaterialen, met des négociants en matériaux de construction, à
uitzondering van het vervoer; l'exclusion du transport;
3° In de gevallen waar arbeid op zondag is 3° Dans les cas où le travail est autorisé le
toegestaan bij artikel 12 van de Arbeidswet van dimanche en vertu de l'article 12 de la loi du 16
16 maart 1971. mars 1971 sur le travail.
cao Arbeidsduurvermindering 2023-2026 -10/02/2022 - CCT Réduction de la durée de travai12023-2026 - 2
```

### pc124-cao-2022-02-10-rest-days p-5d704fe8263ff675637d7fb4 (context by lk-c0b84be1-b3ef-4655-a6e8-f338ff45fb2d, lk-ed95c563-bbf5-41c3-834f-f2e43311c9d8)

```text
Artikel 4. De arbeiders die gedurende de bij Article 4. Les ouvriers occupés au travail pendant
```

### pc124-cao-2022-02-10-rest-days p-bd68af8a082ff3d07fece8fc (cited by lk-c0b84be1-b3ef-4655-a6e8-f338ff45fb2d, lk-ef4f5403-e1af-454e-9e3e-3148464036c2)

```text
Neerlegging-Dépôt: 22/02/2022
Regist. -Enregistr.: 24/05/2022
W: 172954/CO/124
PARITAIR COMITE VOOR HET COMMISSION PARITAIRE DE LA
BOUWBEDRIJF CONSTRUCTION
CAO van 10 februari 2022 CCT du 10 février 2022
Arbeidsduurvermindering Réduction de la durée du travail
Hoofdstuk 1 - Toepassingsgebied Chapitre 1er - Champ d'application
```

### pc124-cao-2022-02-10-rest-days p-3f393ad6fdbfe1edc9a604d4 (cited by lk-c0b84be1-b3ef-4655-a6e8-f338ff45fb2d, lk-ef4f5403-e1af-454e-9e3e-3148464036c2)

```text
Artikel 1. Deze cao is van toepassing op de Article 1er. La présente CCT s'applique aux
werkgevers van de ondernemingen die onder het employeurs des entreprises ressortissant à la
Paritair Comité voor het Bouwbedrijf ressorteren en Commission paritaire de la Construction et aux
op de arbeiders die zij tewerkstellen. ouvriers qu'ils occupent.
In deze cao verstaat men onder: Dans cette CCT, on entend par:
arbeiders: de arbeiders en arbeidsters; ouvriers: les ouvriers et les ouvrières;
Constructiv: het fonds voor bestaanszekerheid Constructiv: le fonds de sécurité d'existence
opgericht voor de sector van het bouwbedrijf institué pour le secteur de la construction (CP
(PC 124). 124).
Deze cao is eveneens van toepassing op de Cette CCT s'applique également aux intérimaires
uitzendkrachten tewerkgesteld bij een onderneming occupés chez une entreprise visée à l'alinéa 1er, et
bedoeld in het 1e lid, en op het uitzendkantoor dat aux agences d'intérim qui les mettent à disposition.
hen ter beschikking stelt.
Hoofdstuk 2 - Arbeidsduurvermindering Chapitre 2 - Réduction de la durée du
travail
```

### pc124-cao-2022-02-10-rest-days p-ac57612adb7813d35421d999 (cited by lk-c0b84be1-b3ef-4655-a6e8-f338ff45fb2d, lk-ef4f5403-e1af-454e-9e3e-3148464036c2)

```text
Artikel 2. Onverminderd het aantal rustdagen Article 2. Sans préjudice du nombre de jours de
vastgesteld in toepassing van artikel 2 van het repos fixé en application de l'article 2 de l'arrêté
koninklijk besluit nr. 213 van 26 september 1983 royal na 213 du 26 septembre 1983 relatif à la durée
betreffende de arbeidsduur in de ondernemingen du travail dans les entreprises ressortissant à la
die onder het Paritair Comité voor het Bouwbedrijf Commission paritaire de la Construction, les
ressorteren, hebben de bij artikel 1 bedoelde ouvriers visés à l'article 1er ont droit à 6 jours de
arbeiders recht op 6 rustdagen voor elk jaar in de repos pour chaque année de la période 2023-2026.
periode 2023-2026.
Deze rustdagen moeten genomen worden op de Ces jours de repos doivent être pris aux dates
volgende data: suivantes:
Voor 2023: Pour 2023 :
Maandag 30 oktober 2023; Le lundi 30 octobre 2023 ;
Dinsdag 31 oktober 2023; Le mardi 31 octobre 2023 ;
Dinsdag 26 december 2023; Le mardi 26 décembre 2023 ;
Woensdag 27 december 2023; Le mercredi 27 décembre 2023 ;
Donderdag 28 december 2023; Le jeudi 28 décembre 2023 ;
Vrijdag 29 december 2023. Le vendredi 29 décembre 2023.
cao Arbeidsduurvermindering 2023-2026 -10/02/2022 - CCT Réduction de la durée de travai12023-2026 - 1
Voor 2024: Pour 2024 :
Maandag 23 december 2024; Le lundi 23 décembre 2024 ;
```

### pc124-cao-2023-06-26-training-employment p-3c7b8a0ff32d6c0975115112 (cited by lk-c31dec2d-91cf-478a-9747-2b3d679f0e55, lk-e15ee799-de6a-4478-8180-d32db1a8cf9e)

```text
§ 2. Bij afwijking op artikel 20, § 2 wordt het aantal § 2. Par dérogation à l'article 20, § 2, le nombre
opleidingsuren in de onderneming bepaald in het d'heures de formation en entreprise est déterminé
opleidingsprogramma bedoeld bij artikel53. Dit dans le programme de formation visé à l'article 53.
aantal moet een minimum van 80 uur bereiken over Ce nombre doit atteindre un minimum de 80
de duur bedoeld bij § 1 als de opleiding wordt heures sur la durée prévue au § 1er lorsque la
gegeven door een meester-mentor in het kader van formation est assurée par un maître-mentor dans
een begeleidingstraject georganiseerd le cadre d'un trajet d'accompagnement organisé
overeenkomstig de bepalingen van dit hoofdstuk 5. conformément aux dispositions de ce chapitre 5.
Afdeling 2. De meester-mentor Section 2. Le maÎtre-mentor
```

### pc124-cao-2023-06-26-training-employment p-fe705578bd3ff753e5f654f9 (cited by lk-c31dec2d-91cf-478a-9747-2b3d679f0e55, lk-e15ee799-de6a-4478-8180-d32db1a8cf9e)

```text
Artikel 47. § 1. De verantwoordelijkheid voor de Article 47. § 1er. La responsabilité de
begeleiding, de opvolging en de opleiding van de l'encadrement, du suivi et de la formation de
arbeider wordt toevertrouwd aan een geschoolde l'ouvrier est confiée à un ouvrier qualifié de
arbeider van de onderneming die als meester- l'entreprise qui agit en qualité de maître-mentor de
mentor van de in artikel 45 van deze overeenkomst l'ouvrier visé à l'article 45 de cette convention.
bedoelde arbeider optreedt.
De geschoolde arbeider moet een door Constructiv Cet ouvrier qualifié de l'entreprise doit avoir suivi
erkende pedagogische opleiding van een minimale une formation pédagogique à l'accompagnement
duur van 8 uur hebben gevolgd of een d'une durée minimale de 8 heures reconnue par
ervaringsbewijs of een pedagogisch diploma Constructiv ou avoir un titre de validation de
hebben. compétences ou encore un diplôme pédagogique.
```

### pc124-cao-2023-06-26-training-employment p-5681b932c8176face94b4ec8 (cited by lk-c31dec2d-91cf-478a-9747-2b3d679f0e55, lk-e15ee799-de6a-4478-8180-d32db1a8cf9e)

```text
§ 2. De bij artikel 1 van deze overeenkomst § 2. L'employeur visé à l'article 1er de cette
bedoelde werkgever, die voldoet aan de convention, qui satisfait aux conditions
voorwaarden, bepaald in paragraaf 1, kan de déterminées par le § 1er, peut exercer la fonction
functie van meester-mentor op zich nemen ingeval: de maître-mentor dans les cas où:
• de onderneming geen geschoolde arbeider • l'entreprise ne compte pas d'ouvrier qualifié
heeft die voldoet aan de voorwaarden van § 1 of satisfaisant aux conditions du § 1er ou désireux
die de functie van meester-mentor op zich wenst d'exercer la fonction de maître-mentor;
te nemen;
• de jonge arbeider de eerste werknemer van de • le jeune ouvrier est le premier travailleur
onderneming is. occupé dans l'entreprise.
```

### pc124-cao-2023-06-26-training-employment p-3550d1190688d5db423e9fb8 (context by lk-c31dec2d-91cf-478a-9747-2b3d679f0e55)

```text
§ 3. Constructiv kan een aanvullende opleiding voor § 3. Constructiv peut élaborer une formation
de meester-mentor uitwerken. Het beheerscomité complémentaire pour le maître-mentor. Le Comité
bedoeld in artikel 23 van de statuten van de gestion prévu à l'article 23 des statuts de
Organisatie opleidings/tewerkstellingsstelsels - CAO - 26/06/2023 - CCT - Organisation régimes formation/emploi - 18
Gonstructiv wordt belast met de validering van deze Gonstructiv est chargé de valider cette formation
aanvullende opleiding. complémentaire.
```

### pc124-cao-2026-07-02-rest-days p-ee08ed2f68b95b4bcaf935f1 (cited by lk-c3dc6a5e-5961-48aa-a30c-6aa198fe2426, lk-e503c5de-074e-4fa2-ba5c-3e01308b232d)

```text
FEDERALE OVERHEIDSDIENST SERVICE PUBLIC FEDERAL
Werkgelegenheid, Arbeid Emploi, Travail et
en Sociaal Overleg Concertation sociale
Algemene Directie Collectieve Arbeidsbetrekkingen Direction générale Relations collectives de travail
Afdeling van het sectoraal overleg Division de la concertation sectorielle
ERRATUM ERRATUM
Commission paritaire de la construction Paritair Comité voor het bouwbedrijf
CCT n° 200903/CO/124 CAO nr. 200903/CO/124
du 02/07/2026 van 02/07/2026
Correction dans les deux langues : Verbetering in beide talen :
- A l'article 8 points 1° et 2°, la référence à l'ar­ - In artikel 8, punten 1° en 2° moet de verwij­
ticle 3, (...)" doit être remplacé par "article 7, zing naar "artikel 3,(...)" worden vervangen
(...)". door "artikel 7,(...)".
- A l'article 14, point 5, la référence à l'"article 11" - In artikel 14, punt 5 moet volgens de verwij­
doit être remplacé par "article 15". zing naar "artikel 11" worden vervangen door
"artikel 15".
Décision du Beslissing van
24NOV.2026
Neerlegging-Dépôt: 09/07/2026
Regist-Enregistr.: 16/07/2026
```

### pc124-cao-2026-07-02-rest-days p-3083ccfa31ebbd64494e812b (cited by lk-c3dc6a5e-5961-48aa-a30c-6aa198fe2426, lk-e503c5de-074e-4fa2-ba5c-3e01308b232d)

```text
N°: 200903/CO/124
PARITAIR COMITE VOOR HET COMMISSION PARITAIRE DE LA
BOUWBEDRIJF CONSTRUCTION
Collectieve arbeidsovereenkomst Convention collective de travail du
van 2juli 2026 2 juillet 2026
Arbeidsduurvermindering Réduction de la durée du travail
Hoofdstuk 1-Toepassingsgebied Chapitre 1er - Champ d'application
```

### pc124-cao-2026-07-02-rest-days p-153ebf54326a9a1a58166e7b (cited by lk-c3dc6a5e-5961-48aa-a30c-6aa198fe2426)

```text
Artikel 1. Deze collectieve arbeidsovereen­ Article 1er. La présente convention collective de
komst is vantoepassing op de werkgevers van de travail s'applique aux employeurs des
ondernemingen die onder het Paritair Comité entreprises ressortissant à la Commission
voor het Bouwbedrijf ressorteren en op de paritaire de la Construction et aux ouvriers qu'ils
arbeiders die zij tewerkstellen. occupent.
In deze collectieve arbeidsovereenkomst Dans cette convention collective de travail, on
verstaat men onder: entend par:
Arbeiders: de arbeiders en arbeidsters; Ouvriers : les ouvriers et les ouvrières ;
Constructiv: het fonds voor Constructiv: le fonds de sécurité
bestaanszekerheid opgericht voor de sector d'existence institué pour le secteur de la
van het bouwbedrijf (PC 124). construction (CP 124).
Deze collectieve arbeidsovereenkomst is Cette convention collective de travail s'applique
eveneens van toepassing op de uitzendkrachten également aux intérimaires occupés chez une
tewerkgesteld bij een onderneming bedoeld in entreprise visée à l'alinéa 1er, et aux agences
het 1e lid, en op het uitzendkantoor dat hen ter d'intérim qui les mettent à disposition.
beschikking stelt.
Hoofdstuk 2 - Arbeidsduurvermindering Chapitre 2 - Réduction de la durée du
travail
```

### pc124-cao-2026-07-02-rest-days p-050ea9750804db43f089030d (cited by lk-c3dc6a5e-5961-48aa-a30c-6aa198fe2426)

```text
Artikel 2. Onverminderd het aantal rustdagen Article 2. Sans préjudice du nombre de jours de
vastgesteld in toepassing van artikel 2 van het repos fixé en application de l'article 2 de l'arrêté
koninklijk besluit nr. 213van 26 september 1983 royal n° 213 du 26 septembre 1983 relatif à la
betreffende de arbeidsduur in de durée du travail dans les entreprises
ondernemingen die onder het Paritair Comité ressortissant à la Commission paritaire de la
voor het Bouwbedrijf ressorteren, hebben de bij Construction, les ouvriers visés à l'article 1er ont
```

### pc124-cao-2026-07-02-rest-days p-765ef5c26c137eee7503429b (cited by lk-c3dc6a5e-5961-48aa-a30c-6aa198fe2426)

```text
artikel 1 bedoelde arbeiders recht op 6 droit à 6 jours de repos pour chaque année de la
rustdagen voor elkjaarin de periode 2027-2028. période 2027-2028.
```

### pc124-cao-2026-07-02-rest-days p-16b28aaf460b2aeeee17c393 (cited by lk-c3dc6a5e-5961-48aa-a30c-6aa198fe2426)

```text
Artikel 3. Voor 2027 moeten de rustdagen Article 3. Pour 2027, les jours de repos visés à
bedoeld in artikel 2 genomen worden op de l'article 2 doivent être pris aux dates suivantes :
volgende data:
CAO Arbeidsduurvermindering 2027-2028 -02/07/2026 — CCT Réduction de la durée de travail 2027-2028 - 1
Regime A: RégimeA:
Dinsdag 30 maart 2027; Le mardi 30 mars 2027;
Woensdag 31 maart 2027; Le mercredi 31 mars 2027;
Dinsdag 28 december 2027; Le mardi 28 décembre 2027 ;
Woensdag 29 december 2027; Le mercredi 29 décembre 2027 ;
Donderdag 30 december 2027; Le jeudi 30 décembre 2027;
Vrijdag 31 december 2027. Le vendredi 31 décembre 2027.
Regime B: Régime B :
Dinsdag 4 mei 2027; Le mardi 4 mai 2027 ;
Woensdag 5 mei 2027; Le mercredi 5 mai 2027;
Dinsdag 28 december 2027; Le mardi 28 décembre 2027 ;
Woensdag 29 december 2027; Le mercredi 29 décembre 2027 ;
Donderdag 30 december 2027; Le jeudi 30 décembre 2027 ;
- Vrijdag 31 december 2027. Le vendredi 31 décembre 2027.
Het regime A is van toepassing op de arbeiders, Le régime A s'applique aux ouvriers visés à
bedoeld in artikel 1, die tewerkgesteld zijn in de l'article 1er qui sont occupés dans les unités
```

### pc124-cao-2026-07-02-rest-days p-ef14e3b6199bdd0c02ca804d (cited by lk-c3dc6a5e-5961-48aa-a30c-6aa198fe2426)

```text
vestigingseenheden, gelegen in het Vlaamse d'établissement, situées dans la Région
Gewest en in de gemeenten die behoren tot de Flamande et dans les communes relevant de la
Duitstalige Gemeenschap, van de Communauté germanophone, des entreprises
visées à l'article 1er, sauf dérogation déterminée
ondernemingen bedoeld in artikel 1, behoudens
au niveau de l'entreprise conformément à
afwijking bepaald op ondernemingsvlak
l'article 4 de cette convention collective de
overeenkomstig artikel 4 van deze collectieve
travail.
arbeidsovereenkomst.
Het regime B is van toepassing op de arbeiders, Le régime B s'applique aux ouvriers visés à
bedoeld in artikel 1, die tewerkgesteld zijn in de l'article 1er qui sont occupés dans les unités
vestigingseenheden, gelegen in het Waalse d'établissement situées dans la Région
Gewest (met uitzondering van de gemeenten die Wallonne des entreprises visées à l'article 1er (à
behoren tot de Duitstalige Gemeenschap), van l'exception des communes relevant de la
Communauté germanophone), sauf dérogation
de ondernemingen bedoeld in artikel 1,
déterminée au niveau de l'entreprise
behoudens afwijking bepaald op ondernemings­
```

### pc124-cao-2026-07-02-rest-days p-e72824f537129fe39b9fc29e (cited by lk-c3dc6a5e-5961-48aa-a30c-6aa198fe2426)

```text
conformément à l'article 4 de cette convention
vlak overeenkomstig artikel 4 van deze
collective de travail.
collectieve arbeidsovereenkomst.
Voor de arbeiders, bedoeld in artikel 1, die Pour les ouvriers visés à l'article 1er qui sont
tewerkgesteld zijn in de vestigingseenheden, occupés dans les unités d'établissement
gelegen in het Brussels Gewest, van de situées en Région de Bruxelles-Capitale des
ondernemingen bedoeld in artikel 1, wordt het entreprises visées à l'article 1er, le régime
toepasselijke regime (A of B) bepaald op applicable (A ou B) est déterminé au niveau de
l'entreprise conformément à l'article 5 de cette
ondernemingsvlak overeenkomstig artikel 5 van
convention collective de travail.
deze collectieve arbeidsovereenkomst.
CAO Arbeidsduurvermindering 2027-2028 -02/07/2026 — CCT Réduction de la durée de travail 2027-2028 - 2
```

### pc124-cao-2026-07-02-rest-days p-78edadedb095c624f30e634f (context by lk-c3dc6a5e-5961-48aa-a30c-6aa198fe2426)

```text
Artikel 4. Wanneer voor de rustdagen voor 2027 Article 4. Lorsque pour les jours de repos pour
regime A of B van toepassing is volgens artikel 3 2027, le régime A ou B est applicable selon
van deze collectieve arbeidsovereenkomst, kan l'article 3 de cette convention collective de
op ondernemingsvlak gekozen worden voor de travail, il est possible, au niveau de l'entreprise,
toepassing van het andere regime mits d'opter pour l'application de l'autre régime
toepassing van de volgende modaliteiten: moyennant le respect des modalités suivantes :
• Indien er een syndicale afvaardiging • S'il y a une délégation syndicale dans
aanwezig is in de onderneming, wordt dit l'entreprise, la décision sera prise
samen in een schriftelijk akkoord met de conjointement avec la délégation syndicale
syndicale afvaardiging beslist tegen dans un accord écrit pour le 1er décembre
1 december 2026; 2026;
• Is er geen syndicale afvaardiging, dan moet • S'il n'y a pas de délégation syndicale,
de werkgever, indien hij het andere regime l'employeur, s'il souhaite appliquer l'autre
wenst toe te passen, daartoe een beslissing régime, doit prendre une décision avant le 1er
nemen voor 1 december 2026 en een bericht décembre 2026 et afficher un avis reprenant
met deze beslissing aanplakken in de cette décision dans les locaux de
lokalen van de onderneming voor 15 l'entreprise avant le 15 décembre 2026.
december 2026;
• De werkgever stelt Constructiv in kennis van • L'employeur informe Constructiv de
het akkoord of de beslissing om het andere l'accord ou de la décision d'appliquer l'autre
```

### pc124-cao-2026-07-02-rest-days p-8e796c9308e33012be9f24c4 (context by lk-c3dc6a5e-5961-48aa-a30c-6aa198fe2426, lk-e503c5de-074e-4fa2-ba5c-3e01308b232d)

```text
Artikel 18. Indien de arbeider in de Article 18. Si au cours de la période de
referteperiode bij meerdere werkgevers was référence, l'ouvrier a été occupé chez plusieurs
tewerkgesteld, wordt er enkel overgegaan tot employeurs, la récupération se fait uniquement
terugvordering bij die werkgever(s) bij wie er een chez le(s) employeur(s) chez le(s)quel(s) il y a eu
overmatig gebruik van economische une utilisation excessive du chômage
werkloosheid geweest is voor de betrokken économique pour l'ouvrier concerné dans la
arbeider in de referteperiode. période de référence.
Er is een overmatig gebruik van economische Il y a une utilisation excessive du chômage
werkloosheid in de zin van vorig lid wanneer het économique au sens de l'alinéa précédent
resultaat van de volgende formule groter of gelijk lorsque le résultat de la formule suivante est
is aan 0,2185: égal ou supérieur à 0,2185 :
Aantal dagen eco bijWG Nombre de jours eco chez EMPL
Aantal dagen DmfA bij WG -vakantiedagen - rustdagen Nombre de jours Dmfa EMPL-jours vacances -jours repos
CAO Arbeidsduurvermindering 2027-2028 -02/07/2026 — CCT Réduction de la durée de travail 2027-2028 - 8
Het terug te vorderen bedrag wordt als volgt Le montant à récupérer est calculé comme suit :
berekend:
Aantal dagen eco bijWG Nombre de jours eco chez EMPL
Aantal vergoede dagen € 60 x---------------------- —------------------------------ Nombre de jours indemnisés € 60 x —------- ---------------------- ------------- ----- —
Aantal dagen eco in referteperiode Nombre de jours eco dans période de réf.
Hoofdstuk 5 - Geldigheidsduur Chapitre 5 - Durée de validité
```

### pc124-cao-2026-07-02-rest-days p-df0c2846f757a89324db3862 (cited by lk-c3dc6a5e-5961-48aa-a30c-6aa198fe2426, lk-e503c5de-074e-4fa2-ba5c-3e01308b232d)

```text
Artikel 19. Deze collectieve arbeidsovereen­ Article 19. Cette convention collective de travail
komst wordt gesloten voor een bepaalde duur. est conclue pour une durée déterminée. Elle
Ze treedt in werking op 1 november 2026 en entre en vigueur le 1er novembre 2026 et expire le
verstrijkt op 31 december 2028. 31 décembre 2028.
CAO Arbeidsduurvermindering 2027-2028 -02/07/2026 — CCT Réduction de la durée de travail 2027-2028 - 9
```

### pc124-cao-2022-02-10-rest-days p-95f9a3e85e8c48c48961aa44 (cited by lk-c81f3777-2fd5-4ad2-abf4-b8a314c5380a)

```text
Artikel 10. Voor de toepassing van dit hoofdstuk Article 10. Pour l'application de ce chapitre, on
wordt verstaan onder: entend par:
1° Referteperiode: voor de pro rata berekening 1° Période de référence: pour le calcul au prorata
van de vergoeding is de referteperiode, de de l'indemnité, la période de référence est la
periode van 4 kwartalen die voorafgaat aan het période de 4 trimestres qui précède le trimestre
kwartaal waarin de hoofdperiode van de au cours duquel la période principale des jours
rustdagen een aanvang neemt. Voor de de repos débute. Pour la récupération auprès
terugvordering bij de werkgever is de de l'employeur, la période de référence est
referteperiode het kalenderjaar waarvoor de l'année calendrier pour laquelle les jours de
rustdagen zijn toegekend; repos sont octroyés;
2° Gepresteerde dagen: alle dagen die 2° Jours prestés: l'ensemble des jours déclarés
aangegeven zijn via de DmfA-aangifte via la déclaration DmfA diminué des jours de
verminderd met de rustdagen (code 12), de repos (code 12), des jours de vacances (codes
vakantiedagen (codes 2 en 3) en de dagen 2 et 3) et des jours de chômage économique
economische werkloosheid (code 71); (code 71) ;
3° Dagen economische werkloosheid: de dagen 3° Jours de chômage économique: les jours qui
die zijn aangegeven via de DmfA-aangifte sont déclarés via la déclaration DmfA sous le
onder code 71; code 71 ;
4° 8aremiek dagbedrag: het dagbedrag dat 4° Montant journalier barémique: le montant
volgens de barema's van Constructiv wordt journalier octroyé conformément aux barèmes
```

### pc124-cao-2022-02-10-rest-days p-36a5bf56632b515dd3724b09 (cited by lk-c81f3777-2fd5-4ad2-abf4-b8a314c5380a)

```text
toegekend aan de arbeider die minder dan 75 de Constructiv à l'ouvrier qui a connu moins de
dagen economische werkloosheid kende in de 75 jours de chômage économique au cours de
referteperiode; la période de référence;
5° Pro rata dagbedrag: het dagbedrag voor de 5° Montant journalier au prorata: montant
rustdagen berekend volgens de formule journalier pour les jours de repos calculé selon
bepaald bij artikel 11. la formule prévue par l'article 11.
cao Arbeidsduurvermindering 2023-2026 -10/02/2022 - CCT Réduction de la durée de travai12023-2026 - 5
Afdeling 2 - Berekeningsformule van de Section 2 - Formule de calcul de l'indemnité
vergoeding voor de rustdagen pour les jours de repos
Artikel11. Als de arbeider tijdens de referteperiode Article 11. Si l'ouvrier a été mis en chômage
minstens 75 dagen economisch werkloos werd économique pendant au moins 75 jours au cours de
gesteld, wordt het dagbedrag van de rustdagen pro la période de référence, le montant journalier des
rata berekend volgens de volgende formule: jours de repos est calculé au prorata selon la
formule suivante:
Gepresteerde dagen in referteperiode Jours prestés dans période de réf.
Baremiek dagbedrag x ----------- Montantjournalier barémique x ----------
229 229
Het pro rata dagbedrag kan niet lager zijn dan het Le montant journalier au prorata ne peut pas être
bedrag van de werkloosheidsvergoeding die wordt inférieur au montant de l'indemnité de chômage qui
toegekend aan een werknemer met gezinslast - est octroyée à un travailleur avec charge de famille
```

### pc124-cao-2022-02-10-rest-days p-41493304e4db8f4a007089c1 (cited by lk-c81f3777-2fd5-4ad2-abf4-b8a314c5380a)

```text
code 59, dat geldig is op 1 oktober van het jaar - code 59, valable au 1er octobre de l'année au cours
waarin de hoofdperiode van de rustdagen een de laquelle débute la période principale des jours de
aanvang neemt. Indien het resultaat van de repos. Si le résultat du calcul précité est inférieur à
voormelde berekening kleiner is dan dit ce montant minimum, un montant journalier au
minimumbedrag, wordt een pro rata dagbedrag prorata égal à ce montant minimum est octroyé.
toegekend gelijk aan dit minimumbedrag.
Afdeling 3 - Terugvorderingsmodaliteiten van Section 3 - Modalités de récupération d'un
een fotfaitair bedrag bij de werkgevers montant fotfaitaire auprès des employeurs
```

### pc124-cao-2022-02-10-rest-days p-37bd8482f9f6cadc18362b35 (context by lk-c81f3777-2fd5-4ad2-abf4-b8a314c5380a)

```text
Artikel 12. Indien de arbeider tijdens de Article 12. Si l'ouvrier a été mis en chômage
referteperiode ten minste 50 dagen economische économique pendant au moins 50 jours au cours de
werkloosheid heeft gekend, vordert Constructiv bij la période de référence, Constructiv récupère
de werkgevers een forfaitair bedrag van € 60 terug auprès des employeurs un montant forfaitaire de
voor elke rustdag waarvoor de arbeider de € 60 pour chaque jour de repos qui a donné lieu à
vergoeding heeft ontvangen bedoeld bij artikel 5 en l'octroi de l'indemnité visée par l'article 5 et l'article
```

### pc124-cao-2023-06-26-training-employment p-78a71a83cdbefd7dd0a3fb1a (context by lk-e15ee799-de6a-4478-8180-d32db1a8cf9e)

```text
Artikel 45. Dit begeleidingstraject is, met Article 45. Ce trajet d'accompagnement est
instemming van de partijen, van toepassing op de applicable, moyennant accord des parties, aux
werkgevers bedoeld bij artikel 1 en op de arbeiders employeurs visés à l'article 1er et aux ouvriers qui
die bij het bedrijf komen werken of die, op verzoek intègrent l'entreprise ou qui, à la demande de
van de werkgever, van beroep veranderen of van l'employeur, changent de métier ou dont le métier
wie het beroep evolueert of die wensen door te évolue ou qui souhaitent évoluer vers une plus
groeien naar een betere beheersing van hun grande maîtrise de leur métier.
beroep.
```

### pc124-cao-2023-06-26-training-employment p-b1f6ab38ed1a1124151de6cd (cited by lk-e15ee799-de6a-4478-8180-d32db1a8cf9e)

```text
Artikel 46. § 1. Het begeleidingstraject is van Article 46. § 1er• Le trajet d'accompagnement se
toepassing voor een periode van 12 maanden die déroule sur une durée de 12 mois qui prend cours
aanvangt bij de datum van het afsluiten van de à la date de la conclusion de l'annexe au contrat
bijlage bij de door artikel49 van deze overeenkomst de travail visée à l'article 49 de cette convention.
bedoelde arbeidsovereenkomst.
```

### pc124-cao-2023-06-26-training-employment p-2a293d3b0c9d6abdd33584d2 (context by lk-e15ee799-de6a-4478-8180-d32db1a8cf9e)

```text
mentorperiode overeengekomen in de bij artikel 49 d'accompagnement convenue dans l'annexe visée
van deze overeenkomst bedoelde bijlage. à l'article 49 de cette convention.
Artikel56. § 1. Onverminderd de tussenkomsten Article 56. § 1er• Sans préjudice des interventions
bedoeld in de artikelen 38 en 39 van deze prévues aux articles 38 et 39 de cette convention,
overeenkomst, en binnen de grenzen van de dans les limites des disponibilités budgétaires,
beschikbare middelen, betaalt Constructiv aan de Constructiv paie à l'employeur un montant
werkgever een forfaitair bedrag van € 25,00 per forfaitaire de 25,00 € par heure de formation
effectief gevolgd opleidingsuur. Voor de effectivement suivie. Pour les heures de formation
opleidingsuren in de onderneming die in en entreprise qui peuvent bénéficier d'une
aanmerking kunnen komen voor een tussenkomst intervention des autorités régionales ou
van de gewestelijke of gemeenschapsoverheden communautaires, le système sectoriel de
wordt de sectorale regeling van "terugbetaling- "remboursement-subrogation" prévu par l'article
indeplaatsstelling" bepaald bij artikel 39, § 2 in 39, § 2 de cette convention est mis en œuvre dans
werking gesteld in het kader van de toepassing van le cadre de l'application de ce chapitre 5.
dit hoofdstuk 5.
```

### pc124-cao-2022-02-10-rest-days p-a798e20fd2ec14b4e5764a0f (context by lk-e4935b41-bd25-46f4-a681-9963ef3d87ff)

```text
§ 3. In afwijking op § 2, heeft een arbeider recht op § 3. Par dérogation au § 2, un ouvrier a droit à une
een vergoeding voor bepaalde rustdagen die zich indemnité pour certains jours de repos qui se situent
situeren buiten de duurtijd van zijn arbeidsovereen- en dehors de la durée de son contrat de travail, à
komst, op voorwaarde dat hij ontslagen is, behalve condition qu'il ait été licencié, sauf pour motif grave,
omwille van dringende redenen, door een par un employeur visé à l'article 1er dans les 60 jours
werkgever bedoeld bij artikel 1 in de 60 dagen précédant le début de la période principale et qu'il
voorafgaand aan het begin van de hoofdperiode en soit encore en chômage complet au début de la
dat hij nog volledig werkloos is bij het begin van de période prlncipale.
hoofdperiode.
Het recht op een vergoeding in toepassing van vorig Le droit à une indemnité en application de l'alinéa
lid geldt vanaf de eerste rustdag van de précédent vaut à partir du premier jour de repos de
hoofdperiode tot en met de laatste rustdag la période prlnclpale jusqu'au dernier jour de repos,
toegekend voor het kalenderjaar waarin de inclus, octroyé pour l'année calendrier dans laquelle
arbeidsovereenkomst een einde heeft genomen. le contrat a pris fin.
cao Arbeidsduurvermindering 2023-2026 -10/02/2022 - CCT Réduction de la durée de travai12023-2026 - 3
De hoofdperiode bedoeld in deze paragraaf neemt La période principale visee par ce paragraphe
een aanvang op 26 december 2023 in 2023, op 23 débute le 26 décembre 2023 en 2023, le 23
december 2024 in 2024, op 22 december 2025 in décembre 2024 en 2024, le 22 décembre 2025 en
2025 en op 21 december 2026 in 2026. 2025 et le 21 décembre 2026 en 2026 ..
```

### pc124-cao-2022-02-10-rest-days p-2f66355efddd9498a0c17cc4 (cited by lk-e4935b41-bd25-46f4-a681-9963ef3d87ff)

```text
§ 4. Deze vergoeding wordt pro rata temporis toege- § 4. Cette indemnité est octroyée pro rata temporis
kend aan de arbeiders die verbonden zijn geweest aux ouvriers qui ont été liés par un contrat de travail
voor een bepaalde tijd van minstens 3 maanden en à durée déterminée d'au moins 3 mois et qui sont
in volledige onvrijwillige werkloosheid zijn tijdens de en chômage involontaire complet au moment de la
periode van de rustdagen. période des jours de repos.
Hoofdstuk 3 - Bijzondere bepalingen Chapitre 3 - Dispositions particulières
```

### pc124-cao-2026-07-02-rest-days p-be7941f28631eaec1b8d4ceb (context by lk-e503c5de-074e-4fa2-ba5c-3e01308b232d)

```text
Artikel 12. De opzeggingstermijn betekend door Article 12. Le préavis notifié par l'employeur est
de werkgever wordt geschorst tijdens de suspendu pendant les jours de repos octroyés
rustdagen die krachtens deze collectieve en vertu de cette convention collective de travail
arbeidsovereenkomst en het voormeld et de l'arrêté royal n° 213 précité :
koninklijk besluit nr. 213 worden toegekend:
In de periode van 24 december 2027 tot en Dans la période allant du 24 décembre 2027
met 7 januari 2028; jusqu'au 7 janvier 2028 ;
In de periode van 27 december 2028 tot en Dans la période allant du 27 décembre 2028
met 29 december 2028. jusqu'au 29 décembre 2028.
Hoofdstuk 4 — Strijd tegen de sociale Chapitre 4 — Lutte contre la fraude sociale
fraude
```

### pc124-cao-2026-07-02-rest-days p-5d019273b4502c41c5e01d68 (cited by lk-e503c5de-074e-4fa2-ba5c-3e01308b232d)

```text
Artikel 13. In afwijking op artikel 9 bepaalt dit Article 13. Par dérogation à l'article 9, ce
hoofdstuk: chapitre fixe :
1° Specifieke regels voor de berekening van de 1° Des règles spécifiques de calcul de
dagelijkse forfaitaire vergoeding voor de l'indemnité forfaitaire quotidienne pour les
CAO Arbeidsduurvermindering 2027-2028 -02/07/2026 - CCT Réduction de la durée de travail 2027-2028 - 6
arbeiders die tijdens de referteperiode ouvriers qui, pendant la période de
gedurende tenminste 75 dagen tijdelijk référence, ont été mis en chômage
werkloos werden gesteld bij gebrek aan werk temporaire pour manque de travail résultant
wegens economische oorzaken; des causes économiques pendant au moins
75 jours ;
2° De modaliteiten van terugvordering van een 2° Les modalités de récupération d'un montant
forfaitair bedrag bij de werkgevers indien de forfaitaire auprès des employeurs si les
arbeiders tijdens de referteperiode ouvriers, pendant la période de référence,
gedurende tenminste 50 dagen tijdelijk ont été mis en chômage temporaire pour
werkloos werden gesteld bij gebrek aan werk manque de travail résultant des causes
wegens economische oorzaken. économiques pendant au moins 50 jours.
Afdeling 1 — Definities Section 1 - Définitions
```

### pc124-cao-2026-07-02-rest-days p-4d0dd4d632b9d618a503e4f4 (cited by lk-e503c5de-074e-4fa2-ba5c-3e01308b232d)

```text
Artikel 14. Voor de toepassing van dit hoofdstuk Article 14. Pour l'application de ce chapitre, on
wordt verstaan onder: entend par:
1° Referteperiode: voor de pro rata berekening 1° Période de référence: pour le calcul au
van de vergoeding is de referteperiode, de prorata de l'indemnité, la période de
periode van 4 kwartalen die voorafgaat aan référence est la période de 4 trimestres qui
het kwartaal waarin de hoofdperiode van de précède le trimestre au cours duquel la
rustdagen een aanvang neemt. Voor de période principale des jours de repos
terugvordering bij de werkgever is de débute. Pour la récupération auprès de
referteperiode het kalenderjaar waarvoor de l'employeur, la période de référence est
rustdagen zijn toegekend; l'année calendrier pour laquelle les jours de
repos sont octroyés ;
2° Gepresteerde dagen: alle dagen die 2° Jours prestés : l'ensemble des jours
aangegeven zijn via de DmfA-aangifte déclarés via la déclaration DmfA diminué
verminderd met de rustdagen (code 12), de des jours de repos (code 12), des jours de
vakantiedagen (codes 2 en 3) en de dagen vacances (codes 2 et 3) et des jours de
economische werkloosheid (code 71); chômage économique (code 71);
3° Dagen economische werkloosheid: de 3° Jours de chômage économique: les jours
dagen die zijn aangegeven via de DmfA- qui sont déclarés via la déclaration DmfA
aangifte onder code 71; sous le code 71 ;
4° Baremiek dagbedrag: het dagbedrag dat 4° Montant journalier barémique : le montant
```

### pc124-cao-2026-07-02-rest-days p-28ca13532709006a4eee1ff3 (cited by lk-e503c5de-074e-4fa2-ba5c-3e01308b232d)

```text
volgens de barema's van Constructiv wordt journalier octroyé conformément aux
toegekend aan de arbeider die minder dan barèmes de Constructiv à l'ouvrier qui a
75 dagen economische werkloosheid kende connu moins de 75 jours de chômage
in de referteperiode; économique au cours de la période de
référence ;
5° Pro rata dagbedrag: het dagbedrag voor de 5° Montant journalier au prorata: montant
rustdagen berekend volgens de formule journalier pour les jours de repos calculé
bepaald bij artikel l+l). selon la formule prévue par l'article 1+.
IG
Afdeling 2 — Berekeningsformule van de Section 2 — Formule de calcul de l'indemnité
vergoeding voor de rustdagen pour les jours de repos
```

### pc124-cao-2026-07-02-rest-days p-cc21ec9d2c481c6a4295132d (cited by lk-e503c5de-074e-4fa2-ba5c-3e01308b232d)

```text
Artikel 15. Als de arbeider tijdens de Article 15. Si l'ouvrier a été mis en chômage
referteperiode minstens 75 dagen economisch économique pendant au moins 75 jours au
CAO Arbeidsduurvermindering 2027-2028 -02/07/2026 - CCT Réduction de la durée de travail 2027-2028 - 7
werkloos werd gesteld, wordt hetdagbedragvan cours de la période de référence, le montant
de rustdagen pro rata berekend volgens de journalier des jours de repos est calculé au
volgende formule: prorata selon la formule suivante :
Gepresteerde dagen in referteperiode Jours prestés dans période de réf.
Baremiek dagbedrag x-------------------------------------------------------- Montant journalier barémique x -----------------------------------------------
229 229
Het pro rata dagbedrag kan niet lager zijn dan het Le montant journalier au prorata ne peut pas
bedrag van de werkloosheidsvergoeding die être inférieur au montant de l'indemnité de
wordt toegekend aan een werknemer met chômage qui est octroyée à un travailleur avec
gezinslast - code 59, dat geldig is op 1 oktober charge de famille - code 59, valable au 1er
van het jaar waarin de hoofdperiode van de octobre de l'année au cours de laquelle débute
rustdagen een aanvang neemt. Indien het la période principale des jours de repos. Si le
resultaat van de voormelde berekening kleiner is résultat du calcul précité est inférieur à ce
dan dit minimumbedrag, wordt een pro rata montant minimum, un montant journalier au
dagbedrag toegekend gelijk aan dit prorata égal à ce montant minimum est octroyé.
minimumbedrag.
Afdeling 3 - Terugvorderingsmodaliteiten van Section 3 - Modalités de récupération d'un
```

### pc124-cao-2026-07-02-rest-days p-3bd71be70e2db8797a71390b (context by lk-e503c5de-074e-4fa2-ba5c-3e01308b232d)

```text
een forfaitair bedrag bij de werkgevers montant forfaitaire auprès des employeurs
```

### pc124-cao-2023-06-26-training-employment p-8ae0abdbda14d1d1eb5718b6 (context by lk-e5d7ab60-9b7e-49ff-a478-fbd70dfc1e93)

```text
Artikel 24. Het Beheerscomité bedoeld in artikel 23 Article 24. Le Comité de gestion prévu à l'article
van de statuten van Constructiv bepaalt de 23 des statuts de Constructiv détermine les
voorwaarden waarbij de uitzendkrachten conditions selon lesquelles les travailleurs
technische- of beroepsopleidingen kunnen volgen intérimaires pourront suivre des formations
tijdens de duurtijd van hun uitzendcontract. techniques ou professionnelles pendant la durée
de leur contrat de travail intérimaire.
Afdeling 2. Specifieke regels voor veiligheids- Section 2. Règles spécifiques aux formations
opleidingen en matière de sécurité
```

### pc124-cao-2022-02-10-rest-days p-2375316693f78a34e5bc6ca8 (cited by lk-ed95c563-bbf5-41c3-834f-f2e43311c9d8)

```text
artikel 2 bedoelde rustdagen worden tewerkgesteld, les jours de repos visés à l'article 2 ont droit au
hebben recht op inhaalrust. Deze inhaalrustdagen repos compensatoire. Ces jours de repos
moeten worden toegekend: compensatoire doivent être octroyés:
1° Binnen 7 maanden die volgen op de dag 1° Dans les 7 mois qui suivent le jour au cours
waarop arbeid werd verricht, in het geval de duquel il a été travaillé, dans le cas où
tewerkstelling is gebeurd in toepassing van l'occupation au travail s'est faite en application
```

### pc124-cao-2022-02-10-rest-days p-2d17c0202df2d31c22141bae (cited by lk-ed95c563-bbf5-41c3-834f-f2e43311c9d8)

```text
artikel 3, tweede lid, 1°; de l'article 3, alinéa 2, 1° ;
2° Binnen 6 weken die volgen op de dag waarop 2° Dans les 6 semaines qui suivent le jour au cours
arbeid werd verricht, in het geval de duquel il a été travaillé, dans les cas où
tewerkstelling is gebeurd in toepassing van l'occupation au travail s'est faite en application
```

### pc124-cao-2022-02-10-rest-days p-fb1097c0c76ef58b59118a57 (cited by lk-ed95c563-bbf5-41c3-834f-f2e43311c9d8)

```text
artikel 3, tweede lid, 2° en 3°. de l'article 3, alinéa 2, 2° et 3°.
Bij beëindiging van de arbeidsovereenkomst, moet Lorsque le contrat de travail prend fin, l'employeur
de werkgever het aantal niet-toegekende doit mentionner sur le certificat de chômage
inhaalrustdagen vermelden op het bewijs van complet C4 le nombre de jours de repos
volledige werkloosheid C4. compensatoire qui n'ont pas été octroyés.
```

### pc124-cao-2022-02-10-rest-days p-8b26ccb2af59379de39b8cf6 (context by lk-ed95c563-bbf5-41c3-834f-f2e43311c9d8)

```text
Artikel 5. § 1. De in artikel 2 bedoelde rustdagen Article 5. § 1. Les jours de repos visés à l'article 2
schorsen de uitvoering van de suspendent l'exécution du contrat de travail et
arbeidsovereenkomst en geven recht op een donnent droit à une indemnité forfaitaire
dagelijkse forfaitaire vergoeding die gelijk is aan de quotidienne égale à l'allocation de chômage,
werkloosheidsuitkering, vermeerderd met de augmentée de l'allocation complémentaire de
aanvullende werkloosheidsuitkering die door chômage octroyée par Constructiv.
Constructiv wordt toegekend.
```

### pc124-cao-2025-10-28-rest-days-2026 p-dad0d0d609ca2e400bb7eab3 (cited by lk-ef4f5403-e1af-454e-9e3e-3148464036c2, lk-f6b5eca5-515e-4c34-9d55-065ee539f3e6)

```text
de arbeidsters. ouvrières.
Deze collectieve arbeidsovereenkomst is Cette convention collective de travail s'applique
eveneens van toepassing op de uitzendkrachten également aux intérimaires occupés par une
tewerkgesteld bij een onderneming bedoeld in entreprise visée à l'alinéa 1er et aux agences
het 1e lid, en op het uitzendkantoor dat hen ter d'intérim qui les mettent à disposition.
beschikking stelt.
Artil<el2. Deze collectieve arbeidsovereen- Article 2. Cette convention collective de travail
komst heeft tot doel de collectieve arbeids- a pour objet de modifier la convention collective
overeenkomst van 10 februari 2022 betreffende de travail du 10 février 2022 relative à la
de arbeidsduurvermindering (registratienum- réduction de la durée du travail (numéro
mer: 172954/CO/124) te wijzigen wat betreft de d'enregistrement: 172954/CO/124) pour ce qui
rustdagen voor 2026. concerne les jours de repos pour 2026.
Hoofdstul< 2 - Wijzigende bepalingen Chapitre 2 - Dispositions de modification
Artil<el3. Artikel 2, laatste lid van de voormelde Article 3. L'article 2, dernier alinéa, de la
collectieve arbeidsovereenkomst van 10 convention collective de travail précitée du 10
februari 2022 betreffende de arbeidsduur- février 2022 relative à réduction de la durée de
vermindering, wordtvervangen doordevolgende travail, est remplacé par la disposition suivante:
bepaling:
CAO wijziging rustdagen 2026 - 28.1 0.2025 - CCT modification jours de repos 2026 - 1
"Voor 2026: "Pour2026:
```

### pc124-cao-2025-10-28-rest-days-2026 p-055670c3c6fffe4e4de0a93b (cited by lk-ef4f5403-e1af-454e-9e3e-3148464036c2, lk-f6b5eca5-515e-4c34-9d55-065ee539f3e6)

```text
Regime A: Régime A :
• Dinsdag 7 april2026; • Le mardi 7 avril 2026 ;
El Woensdag 8 april2026; El Le mercredi 8 avril 2026 ;
El Maandag 28 december 2026; El Le lundi 28 décembre 2026 ;
El Dinsdag 29 december 2026; El Le mardi 29 décembre 2026;
El Woensdag 30 december 2026; • Le mercredi 30 décembre 2026 ;
El Donderdag 31 december 2026. CD Le jeudi 31 décembre 2026.
Regime B: Régime B:
El Woensdag 29 april2026; Il Le mercredi 29 avril 2026 ;
• Donderdag 30 april2026; CD Le jeudi 30 avril 2026 ;
• Maandag 28 december 2026; Il Le lundi 28 décembre 2026 ;
El Dinsdag 29 december 2026; Il Le mardi 29 décembre 2026 ;
• Woensdag 30 december 2026; CD Le mercredi 30 décembre 2026 ;
El Donderdag 31 december 2026. • Le jeudi 31 décembre 2026.
Het regime A is van toepassing op de arbeiders, Le régime A s'applique aux ouvriers visés à
bedoeld in artikel 1, die tewerkgesteld zijn in de l'article 1er qui sont occupés dans les unités
vestigingseenheden, gelegen in het Vlaamse d'établissement, situées dans la Région
Gewest en in de gemeenten die behoren tot de Flamande et dans les communes relevant de la
Duitstalige Gemeenschap, van de Communauté germanophone, des entreprises
ondernemingen bedoeld in artikel 1, behoudens visées à l'article 1er, sauf dérogation déterminée
```

### pc124-cao-2025-10-28-rest-days-2026 p-727c9d178eacf98d951a0113 (cited by lk-ef4f5403-e1af-454e-9e3e-3148464036c2, lk-f6b5eca5-515e-4c34-9d55-065ee539f3e6)

```text
afwijking bepaald op ondernemingsvlak au niveau de l'entreprise conformément à
overeenkomstig artikel 2/1 van deze collectieve l'article 2/1 de cette convention collective de
arbeidsovereenkomst. travail.
Het regime B is van toepassing op de arbeiders, Le régime B s'applique aux ouvriers visés à
bedoeld in artikel1, die tewerkgesteld zijn in de l'article 'l " qui sont occupés dans les unités
vestigingseenheden, gelegen in het Waalse d'établissement situées dans la Région
Gewest (met uitzondering van de gemeenten die Wallonne des entreprises visées à l'article 1er (à
behoren tot de Duitstalige Gemeenschap), van l'exception des communes relevant de la
de ondernemingen bedoeld in artikel 1, Communauté germanophone), sauf dérogation
behoudens afwijking bepaald op ondernemings- déterminée au niveau de l'entreprise
vlak overeenkomstig artikel 2/1 van deze conformément à l'article 2/1 de cette
collectieve arbeidsovereenkomst. convention collective de travail.
Voor de arbeiders, bedoeld in artikel 1, die Pour les ouvriers visés à l'article 1er qui sont
tewerkgesteld zijn in de vestigingseenheden, occupés dans les unités d'établissement
gelegen in het Brussels Gewest, van de situées en Région de Bruxelles-Capitale des
ondernemingen bedoeld in artikel 1, wordt het entreprises visées à l'article 1er, le régime
toepasselijke regime (A of B) bepaald op applicable (A ou B) est déterminé au niveau de
ondernemingsvlak overeenkomstig artikel 2/2 l'entreprise conformément à l'article 2/2 de
van deze collectieve overeenkomst." cette convention collective de travail."
CAO wllzlging rustdagen 2026 - 28.10.2025 - CCT modification jours de repos 2026 - 2
```

### pc124-cao-2025-10-28-rest-days-2026 p-efab1d46acad19e07d9efa8c (context by lk-f6b5eca5-515e-4c34-9d55-065ee539f3e6)

```text
Neerlegging-Dépôt: 06/11/2025
Regist.-Enregistr.: 17/11/2025
W: 196413/(0/124
PARITAIR COMITE VOOR HET COMMISSION PARITAIRE DE LA
BOUWBEDRIJF CONSTRUCTION
CoLLectieve arbeidsovereenkomst Convention collective de travail
van 28 oktober 2025 du 28 octobre 2025
Wijziging van de coLlectieve Modification de Laconvention
arbeidsovereenkomst van collective de travail du 10 février
10 februari 2022 betreffende de 2022 relative à Laréduction de La
arbeidsduurvermindering durée du travaiL üours de repos
(rustdagen 2026) 2026)
Hoofdstul< 1 - Toepassingsgebied Chapitre 1er - Champ d'application
Artil<el Deze collectieve arbeidsovereen-
1. Article 1 er. Cette convention collective de travail
kornst is van toepassing op de werkgevers van de s'applique aux employeurs des entreprises
ondernemingen die onder het Paritair Comité ressortissant à la Commission paritaire de la
voor het Bouwbedrijf ressorteren en op de Construction et aux ouvriers qu'ils occupent.
arbeiders die zij tewerkstellen.
Onder arbeiders wordt verstaan de arbeiders en Par ouvriers, on entend les ouvriers et les
```

### pc124-cao-2025-10-28-rest-days-2026 p-07eb2cd67a2076f555a9aba0 (context by lk-f6b5eca5-515e-4c34-9d55-065ee539f3e6)

```text
Artil<el 4. In de voormelde collectieve Article 4. Dans la convention collective de
arbeidsovereenkomst van 10 februari 2022 travail précitée du 10 février 2022, est inséré un
wordt een artiket 2/1 ingevoegd dat als volgt article 2/1 libellé comme suit:
luidt:
"Artikel 2/1. Wanneer voor de rustdagen voor "Article 2/1. Lorsque pour les jours de repos
2026 regime A of B van toepassing is volgens pour 2026, le régime A ou B est applicable selon
```

### pc124-cao-2025-10-28-rest-days-2026 p-59b4db834bf4e76cc18fd38e (context by lk-f6b5eca5-515e-4c34-9d55-065ee539f3e6)

```text
modaliteiten bepaald door het Comité de gestion visé à l'article 21 des
Beheerscomité bedoeld in artikel 21 van de statuts de Constructiv ;
statuten van Constructiv;
Il Bij gebrek aan akkoord of beslissing om het • A défaut d'accord ou de décision d'appliquer
andere regime toe te passen tegen de l'autre régime dans les délais précités, le
voormelde data, is het regime zoals bepaald régime tel que déterminé à l'article 2 de
in artikel 2 van deze collectieve arbeids- cette convention collective de travail est
overeenkomst van toepassing." d'application."
Artil<el 5. In de voormelde collectieve Article 5. Dans la convention collective de
arbeidsovereenkomst van 10 februari 2022 travail précitée du 10 février 2022, est inséré un
wordt een artikel 2/2 ingevoegd dat als volgt article 2/2 libellé comme suit:
luidt:
"Artikel 2/2. Wanneer voor de rustdagen voor "Article 2/2. Lorsque le régime applicable pour
2026 het toepasselijke regime op les jours de repos de 2026 doit être déterminé au
ondernemingsvlak moet bepaald worden, niveau de l'entreprise, cela se fait selon les
gebeurt dit mits toepassing van de volgende modalités suivantes:
modaliteiten:
CAO wijziging rustdagen 2026 - 28.10.2025 - CCT modification jours de repos 2026 - 3
III Indien er een syndicale afvaardiging III S'il Y a une délégation syndicale dans
aanwezig is in de onderneming, wordt dit l'entreprise, la décision sera prise
```

### pc124-cao-2025-10-28-rest-days-2026 p-88fe8ae9543b0cd815d1dcf4 (cited by lk-f6b5eca5-515e-4c34-9d55-065ee539f3e6)

```text
samen in een schriftelijk akkoord met de conjointement avec la délégation syndicale
syndicale afvaardiging beslist tegen dans un accord écrit pour le 1er décembre
1 december 2025; 2025 ;
III Is er geen syndicale afvaardiging of bij gebrek III S'il n'y a pas de délégation syndicale ou à
aan akkoord met de syndicale afvaardiging, défaut d'accord avec la délégation
beslist de werkgever voor 15 december 2025 syndicale, l'employeur décide avant le 15
en een bericht met deze beslissing wordt in décembre 2025 et un avis reprenant cette
de lokalen van de onderneming aangeplakt décision est affiché dans les locaux de
voor de voormelde datum; l'entreprise avant la date susmentionnée:
ID De werkgever stelt Constructiv in kennis van ID L'employeur informe Constructiv de
het akkoord of de beslissing, volgens de l'accord ou de la décision selon les
modaliteiten bepaald door het modalités fixées par le Comité de gestion
Beheerscomité bedoeld in artikel 21 van de visé à l'article 21 des statuts de
statuten van Constructiv." Constructiv."
Artil<el 6. In artikel 5 van de voormelde Article 6. A l'article 5 de la convention collective
collectieve arbeidsovereenkomst van 10 de travail précitée du 10 février 2022, est ajouté
februari 2022, wordt een § 5 toegevoegd die als un § 5 libellé comme suit:
volgt luidt:
"§ 5. Voor de toekenning van de vergoeding van "§ 5. Pour l'octroi de l'indemnité des jours de
de rustdagen in 2026 die verschillend zijn in het repos en 2026 qui diffèrent selon le régime A et
```

### pc124-cao-2025-10-28-rest-days-2026 p-0219c10de99ece440716d7c0 (cited by lk-f6b5eca5-515e-4c34-9d55-065ee539f3e6)

```text
regime A en B bepaalt het Beheerscomité, B, le Comité de gestion, visé à l'article 21 des
bedoeld in artikel 21 van de statuten van statuts de Constructiv, détermine les modalités
Constructiv, de toepassingsmodaliteiten voor d'application pour les cas particuliers, tels
qu'en cas de changement d'employeur, ainsi
de bijzondere gevallen, zoals bij wijziging van
que pour les intérimaires."
werkgever, en voor de uitzendkrachten."
Hoofdstul< 3 - Geldigheidsduur Chapitre 3 - Durée de validité
Artil<el7 Deze collectieve arbeidsovereenkomst Article 7. Cette convention collective de travail
is gesloten voor een bepaalde duur. Ze treedt in est conclue pour une durée déterminée. Elle
werking op 1januari 2026 en houdt op van kracht entre en vigueur le 1er janvier 2026 et expire le 31
te zijn op 31 december 2026. décembre 2026.
CAO wijziging rustdagen 2026 - 28.1 0.2025 - CCT modification jours de repos 2026 - 4
```

### pc124-cao-2023-06-26-training-employment p-2ebe6be4272acfa6802767ea (context by lk-f9b11850-9934-406e-999a-b3d6aba92c56)

```text
§ 3. Het opleidingscentrum eontroleert de interactie § 3. Le centre de formation vérifie l'interaction
tussen de lesgever en de cursisten. Ook wordt entre le formateur et les participants. " vérifie
Organisatie opleidings/tewerkstellingsstelsels - CAO - 26/06/2023 - CCT - Organisation régimes formation/emploi - 11
gecontroleerd of de lesgever hier tijdens de également que le formateur y accorde une
opleiding bijzondere aandacht aan besteedt. attention particulière durant la session de
formation.
```

### pc124-cao-2023-06-26-training-employment p-dfb4f4878b6e00b444138bc1 (cited by lk-f9b11850-9934-406e-999a-b3d6aba92c56)

```text
Artikel 31. In afwijking van artikel 36 wordt de Article 31. Par dérogation à l'article 36,
attestatie van de aanwezigheid van de cursisten l'attestation de la présence des participants se fait
verricht door middel van de op sectoraal niveau au moyen du module de gestion développé au
ontwikkelde beheermodule Checkin@Learning. niveau sectoriel Checkin@Learning.
```

### pc124-cao-2023-06-26-training-employment p-17881dc80a0a02a7e6d4c7a5 (context by lk-f9b11850-9934-406e-999a-b3d6aba92c56)

```text
Artikel 32. De digitale opleidingsmodules moeten Article 32. Les modules de formations digitales
door Constructiv worden erkend. Daartoe gaat devront être reconnus par Constructiv. A cette fin,
Constructiv na of het opleidingscentrum voldoet les services de Constructiv vérifient que le centre
aan de verschillende voorwaarden van deze de formation satisfait aux différentes conditions
collectieve arbeidsovereenkomst en aan de andere fixées dans cette convention collective ainsi qu'aux
kwaliteitseisen die in deze afdeling zijn vastgesteld. autres exigences de qualité requises dans le cadre
de cette section.
In zijn opleidingsaanbod voor de in artikel 1 van Dans son offre de formations à destination des
deze collectieve arbeidsovereenkomst bedoelde entreprises visées à l'article 1er de cette convention
ondernemingen vermeldt het opleidingscentrum dat collective, le centre de formation mentionne que
de door hem georganiseerde digitale opleidingen les formations digitales qu'il organise sont
erkend zijn door Constructiv. reconnues par Constructiv.
```

### pc124-cao-2023-06-26-training-employment p-dac5eb6c15a6c2c38837a111 (context by lk-f9b11850-9934-406e-999a-b3d6aba92c56)

```text
Artikel 35. Een afzonderlijke collectieve Article 35. Une convention collective de travail
arbeidsovereenkomst regelt de procedureregels en distincte détermine les règles de procédure et les
de bijzondere voorwaarden voor de toepassing van modalités particulières d'application des régimes
de door dit hoofdstuk georganiseerde de formation organisés par ce chapitre.
opleidingsstelsels.
```

### pc124-cao-2023-06-26-training-employment p-c4cef2d828418dbf6257b785 (cited by lk-f9b11850-9934-406e-999a-b3d6aba92c56)

```text
Artikel 36. De effectieve deelname van de Article 36. La participation effective des ouvriers
arbeiders wordt door het bevoegde est attestée par le centre de formation compétent
opleidingscentrum bewezen of in geval van ou, en cas de formation dans l'entreprise, par une
opleiding in de onderneming, door een bij het autorité déterminée par le Comité de gestion prévu
Beheerscomité bedoeld in artikel 23 van de statuten à l'article 23 des statuts de Constructiv.
van Constructiv bepaalde instantie.
Afdeling 6. Bezoldiging van de opleidingsdagen Section 6. Rémunération des journées de
formation
```

### pc124-cao-2023-06-26-training-employment p-44f849a4699c3a027341e84f (context by lk-f9b11850-9934-406e-999a-b3d6aba92c56)

```text
Artikel 37. De arbeider die betrokken is bij de Article 37. L'ouvrier concerné par l'application du
toepassing van de regeling van de régime de la formation en semaine a droit, à
weekdagopleiding heeft, ten laste van zijn charge de l'employeur, au paiement de sa
werkgever, recht op de betaling van zijn normale rémunération normale pour les heures de
loon voor de uren opleiding die in toepassing van formation dispensées en application de ce régime.
deze regelingen worden verstrekt.
Afdeling 7. Sectorale tussenkomst in de kosten Section 7. Intervention sectorielle dans les
van weekdagopleidingen coats de la formation en semaine
```

