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
  "seconds": 9.8,
  "detail": "run by the remote factory executor at 7296a53ad6c21026990126b5a96b15aec78d6e05"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.6,
  "detail": "run by the remote factory executor at 7296a53ad6c21026990126b5a96b15aec78d6e05"
 }
]
```

## lk-01d1e553-8c05-4534-b4a5-2415e51cf5a6

- inputSha256: `218bbc2288733155579ccad6eef5c12e63805e82a686e445b1d62a61f6746a18`
- dependencyDigests: `{}`
- passages: pc124-cao-2023-06-26-training-employment/p-cf39f09ed427c49b601cdcd2 (context), pc124-cao-2023-06-26-training-employment/p-dde4b794acaa9f932734d747 (cited), pc124-cao-2023-06-26-training-employment/p-c56e65ae6cf9d2cbfbdb2c0a (context), pc124-cao-2023-06-26-training-employment/p-a30926d0d57a846bf15aa443 (cited), pc124-cao-2023-06-26-training-employment/p-6b7e2af6ff3ae44ea396e65a (cited), pc124-cao-2023-06-26-training-employment/p-d7d4bc7190bf0c91070f635d (context), pc124-cao-2023-06-26-training-employment/p-9e70c505d1ebf27a9aeb4366 (cited), pc124-cao-2023-06-26-training-employment/p-56375bf9e2c1c74657e012ea (context), pc124-cao-2023-06-26-training-employment/p-1cf8d2a2b908a6fecc3002d6 (context), pc124-cao-2023-06-26-training-employment/p-1f69a1b81527a627d3ce11ab (cited), pc124-cao-2023-06-26-training-employment/p-50c3905ee5bfae91ddbb233f (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-e18c42587ddaa2f9ade6ebe8 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-6e3e2857f626a447929f0a1b (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-c54ba54530c301a1630269e6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-01d1e553-8c05-4534-b4a5-2415e51cf5a6","kind":"financial","title":"PC 124 training CAO 2023 arts. 12 § 1 and 13 §§ 1-2: Constructiv premiums of EUR 400 and EUR 500 for young people progressing in 2- or 3-year alternating training","actor":{"text":"Young person in a recognised alternating training of 2 or 3 years organised by the communities or regions.","evidenceIds":["e1","e2","e4"]},"action":{"text":"Receives from Constructiv EUR 400 after successfully completing the first year (2- or 3-year training) and, in a 3-year training, EUR 500 after successfully completing the second year. For art. 13 § 1 the requirement of a successfully completed first year rests in Dutch on the registry's erratum, which corrects the first paragraph to 'een aanmoedigingspremie van € 400 toegekend aan de jongere die met succes zijn eerste opleidingsjaar heeft voltooid op voorwaarde dat'; the French text already says so.","evidenceIds":["e2","e4","e5","e7","e8"]},"conditions":[{"text":"The young person must still be active at the end of the first quarter of the next training year.","evidenceIds":["e3","e6"]}],"limitations":["Research package rq-38c75107f0dfff927c644994a98723b3 (batch P1-039).","Source is the deposited PC 124 collective agreement of 26 June 2023 on training and employment schemes (181689/CO/124) with the registry's erratum; a collective agreement, not legislation. The source title records a binding royal decree of 12 August 2024 that is not in the archived copy. Art. 82 § 1: fixed term 1 January 2023-31 December 2024, extended to 31 December 2026 by the agreements of 3 July 2025, 11 December 2025 and 5 February 2026 (made binding by royal decrees of 11 January 2026, 30 March 2026 and 27 August 2026 respectively, all archived; the agreement of 5 February 2026 also inserts art. 42/1 on monitoring of winter training); art. 1 and Title III chapter 1 (arts. 17-18) are indefinite (art. 82 § 2). What applies from 1 January 2027 is unknown. Financial interventions depend on the separate financing CAO and Constructiv's budget.","Payment timing, at the earliest, when the conditions are met: art. 12 § 1 (EUR 400, 2-year training), the second month of the first quarter that follows the end of the first training year; art. 13 § 1 (EUR 400, 3-year training), the second month of the first quarter that follows the end of the second training year ('van het tweede opleidingsjaar', 'qui suit la deuxième année de formation'), although the premium rewards the first year; art. 13 § 2 (EUR 500), the end of December of the third training year. Premiums are paid within Constructiv's budget (art. 15).","Erratum: the registry's erratum to 181689/CO/124 corrects only the Dutch text of art. 13 § 1, first paragraph (and art. 48 § 2); it is a correction of the text, not a separate condition.","Research proposition only (PROPOSED, review null), not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist.","LR5 improvement 2026-12-11: the payment moments are stated per premium (art. 13 § 1 pays after the second training year); the erratum moved from conditions to the action's evidence and a limitation, its evidence e7 and e8 kept."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-dde4b794acaa9f932734d747","quote":"Artikel 12. § 1. Wanneer een door de Article 12. § 1 er. Lorsqu'une formation en"},{"id":"e2","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-dde4b794acaa9f932734d747","quote":"twee jaar wordt georganiseerd, dan wordt door d'encouragement de 400 € est octroyée par"},{"id":"e3","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-dde4b794acaa9f932734d747","quote":"het einde van het eerste kwartaal van zijn tweede de formation."},{"id":"e4","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-a30926d0d57a846bf15aa443","quote":"jaar wordt georganiseerd, wordt door Constructiv d'encouragement de 400 € est octroyée par"},{"id":"e5","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-6b7e2af6ff3ae44ea396e65a","quote":"Constructiv een aanmoedigingspremie van € 500 d'encouragement de 500 € est octroyée par"},{"id":"e6","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-6b7e2af6ff3ae44ea396e65a","quote":"aan het einde van het eerste kwartaal van zijn derde actif à la fin du premier trimestre de sa troisième"},{"id":"e7","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-9e70c505d1ebf27a9aeb4366","quote":"Le 1er alinéa de l' article 13, § 1er doit être modifié - Het 1ste lid van artikel 13, § 1 moet als volgt"},{"id":"e8","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-9e70c505d1ebf27a9aeb4366","quote":"€ 400 toegekend aan de jongere die met succes mie van € 400 toegekend aan de jongere die"},{"id":"e9","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-1f69a1b81527a627d3ce11ab","quote":"bepaalde duur. Zij treedt in werking op 1 januari janvier 2023 et prend fin le 31 décembre 2024.\n2023 en verstrijkt op 31 december 2024."},{"id":"e10","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-6e3e2857f626a447929f0a1b","quote":"Zij treedt in werking op 1 januari 2023 en verstrijkt op 31 december 2026"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e9"],"note":"Art. 82, para. 1: the fixed-term parts of the agreement are in force from 1 January 2023. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e10"],"note":"Exclusive. Art. 82, para. 1, as replaced by the agreement of 5 February 2026: the fixed-term parts expire on 31 December 2026. The original end date was 31 December 2024."},"verifiedOn":"2026-12-24"}}
```

## lk-05eeba3d-7f20-4ad9-8703-a5d491127a00

- inputSha256: `28544592ca7ba8e1a48a57bdfe4a8ff4358dae5242073a95ac3699c4f71b3ea6`
- dependencyDigests: `{}`
- passages: pc124-cao-2025-10-28-rest-days-2026/p-727c9d178eacf98d951a0113 (context), pc124-cao-2025-10-28-rest-days-2026/p-07eb2cd67a2076f555a9aba0 (cited), pc124-cao-2025-10-28-rest-days-2026/p-614668f932fd2b12c3858033 (cited), pc124-cao-2025-10-28-rest-days-2026/p-59b4db834bf4e76cc18fd38e (cited), pc124-cao-2025-10-28-rest-days-2026/p-88fe8ae9543b0cd815d1dcf4 (context), pc124-cao-2025-10-28-rest-days-2026/p-0219c10de99ece440716d7c0 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-05eeba3d-7f20-4ad9-8703-a5d491127a00","kind":"deadline","title":"PC 124 rest days 2026: opting for the other regime by 1 December 2025 (written agreement with the union delegation) or, without a delegation, by an employer decision before 1 December 2025 posted before 15 December 2025, notified to Constructiv","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-07eb2cd67a2076f555a9aba0","quote":"\"Artikel 2/1. Wanneer voor de rustdagen voor"},{"id":"e2","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-614668f932fd2b12c3858033","quote":"gekozen worden voor de toepassing van het"},{"id":"e3","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-614668f932fd2b12c3858033","quote":"andere regime mits toepassing van de volgende"},{"id":"e4","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-614668f932fd2b12c3858033","quote":"• Indien er een syndicale afvaardiging"},{"id":"e5","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-614668f932fd2b12c3858033","quote":"samen in een schriftelijk akkoord met de"},{"id":"e6","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-614668f932fd2b12c3858033","quote":"syndicale afvaardiging beslist tegen"},{"id":"e7","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-614668f932fd2b12c3858033","quote":"1 december 2025;"},{"id":"e8","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-614668f932fd2b12c3858033","quote":"• Is er geen syndicale afvaardiging, dan moet"},{"id":"e9","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-614668f932fd2b12c3858033","quote":"wenst toe te passen, daartoe een beslissing"},{"id":"e10","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-614668f932fd2b12c3858033","quote":"nemen voor 1 december 2025 en een bericht"},{"id":"e11","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-614668f932fd2b12c3858033","quote":"met deze beslissing aanplakken in de"},{"id":"e12","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-614668f932fd2b12c3858033","quote":"lokalen van de onderneming voor 15"},{"id":"e13","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-614668f932fd2b12c3858033","quote":"Il De werkgever stelt Constructiv in kennis van"},{"id":"e14","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-59b4db834bf4e76cc18fd38e","quote":"modaliteiten bepaald door het"},{"id":"e15","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-59b4db834bf4e76cc18fd38e","quote":"Il Bij gebrek aan akkoord of beslissing om het"},{"id":"e16","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-59b4db834bf4e76cc18fd38e","quote":"voormelde data, is het regime zoals bepaald"},{"id":"e17","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-0219c10de99ece440716d7c0","quote":"is gesloten voor een bepaalde duur. Ze treedt in"},{"id":"e18","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-0219c10de99ece440716d7c0","quote":"werking op 1januari 2026 en houdt op van kracht"},{"id":"e19","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-0219c10de99ece440716d7c0","quote":"te zijn op 31 december 2026."},{"id":"e20","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-0219c10de99ece440716d7c0","quote":"werking op 1januari 2026 en houdt op van kracht entre en vigueur le 1er janvier 2026 et expire le 31\nte zijn op 31 december 2026."}],"actor":{"text":"PC 124 employer whose establishment units fall under regime A or B for the 2026 rest days by region (art. 2/1); establishment units in the Brussels region follow art. 2/2 instead, which is not covered here.","evidenceIds":["e1","e2"]},"action":{"text":"May opt at company level for the other regime, following the prescribed procedure and notifying Constructiv.","evidenceIds":["e2","e3","e13","e14"]},"conditions":[{"text":"With a union delegation: decision taken jointly in a written agreement with the delegation by 1 December 2025.","evidenceIds":["e4","e5","e6","e7"]},{"text":"Without a union delegation: the employer takes a decision before 1 December 2025 and posts a notice of it in the company premises before 15 December 2025.","evidenceIds":["e8","e9","e10","e11","e12"]},{"text":"The employer informs Constructiv of the agreement or decision according to the modalities of the Constructiv management committee.","evidenceIds":["e13","e14"]}],"exceptions":[{"text":"Without a timely agreement or decision, the regime of art. 2 (by region of the establishment unit) applies.","evidenceIds":["e15","e16"]}],"timing":[{"text":"Deadlines: 1 December 2025 (agreement or decision) and 15 December 2025 (posting where there is no union delegation).","evidenceIds":["e7","e10","e12"]},{"text":"Fixed-term CAO in force from 1 January 2026 to 31 December 2026.","evidenceIds":["e17","e18","e19"]}],"limitations":["Research package rq-8258f1c0c6c4911a49cc4a06e95a3413 (p-614668f932fd2b12c3858033, p-59b4db834bf4e76cc18fd38e); art. 2/1 starts on the preceding passage p-07eb2cd67a2076f555a9aba0 (context).","The deadlines are in the past relative to research date (8 December 2026); this matters for reconstructing which regime a company applied in 2026. The Constructiv notification modalities were not read.","Covers only rest days for 2026 (amendment of the CAO of 10 February 2022 on reduction of working time, 172954/CO/124). Rest days for 2027-2028 are governed by the separate CAO of 2 July 2026 (archived as pc124-cao-2026-07-02-rest-days), not read here.","Sectoral collective agreement (CAO) of Joint Committee 124 as deposited and registered; it is not legislation. The CAO of 28 October 2025 (196413/CO/124) was declared generally binding by royal decree of 5 March 2026 (archived as pc124-rest-days-cao-binding-2026-03-05, Official Gazette 17 March 2026), whose annex reproduces the agreement. Evidence quotes come from the deposited copy, not from the Gazette text; the date from which the generally binding effect runs was not analysed.","The archived PDF is a two-column Dutch/French text extracted line by line; evidence quotes are short fragments of the Dutch column on one extracted line and keep OCR errors exactly as extracted (for example 'Artil<el', 'l' for '1', 'S' for '5'). Check the original PDF visually before relying on numbers.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Initial review: with a union delegation the Dutch text says 'tegen 1 december 2025' (by 1 December), without a delegation 'voor 1 december 2025' (before 1 December); whether the date itself is inside the first deadline is not stated beyond the wording. Art. 2/1 applies by region under art. 2; Brussels establishment units follow art. 2/2 (decision before 15 December 2025), not read here. The amending agreement enters into force on 1 January 2026 (art. 7) while its deadlines lie in December 2025; what binds a non-signatory employer for a December 2025 step was not analysed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e20"],"note":"Art. 7: the amending agreement takes effect on 1 January 2026. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e20"],"note":"Exclusive. Art. 7: the amending agreement ceases to have effect on 31 December 2026."},"verifiedOn":"2026-12-24"}}
```

## lk-09753673-97e8-42d0-9b61-b2e2c6b43fb3

- inputSha256: `5acac3c3c65273df1cde0082fdbe6e1260e721d8575b77e6e08533dd7bb200ed`
- dependencyDigests: `{}`
- passages: pc124-cao-2023-06-26-training-employment/p-78a71a83cdbefd7dd0a3fb1a (cited), pc124-cao-2023-06-26-training-employment/p-b1f6ab38ed1a1124151de6cd (cited), pc124-cao-2023-06-26-training-employment/p-3c7b8a0ff32d6c0975115112 (cited), pc124-cao-2023-06-26-training-employment/p-fe705578bd3ff753e5f654f9 (context), pc124-cao-2023-06-26-training-employment/p-85a5f402b8226627ffab9503 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-b5198522dfd29a11290768f2 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-2c100c88cccbc40878edc7d1 (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-5d5f9851b9e9c4b65444fe68 (context), pc124-cao-2023-06-26-training-employment/p-1cf8d2a2b908a6fecc3002d6 (context), pc124-cao-2023-06-26-training-employment/p-1f69a1b81527a627d3ce11ab (cited), pc124-cao-2023-06-26-training-employment/p-50c3905ee5bfae91ddbb233f (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-e18c42587ddaa2f9ade6ebe8 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-6e3e2857f626a447929f0a1b (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-c54ba54530c301a1630269e6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-09753673-97e8-42d0-9b61-b2e2c6b43fb3","kind":"threshold","title":"PC 124 training CAO 2023 art. 46: master-mentor trajectory lasts 12 months with at least 80 hours of in-company training","actor":{"text":"PC 124 employer and blue-collar worker (new hire, changing or evolving trade) in a master-mentor trajectory, by agreement of the parties (art. 45).","evidenceIds":["e5"]},"action":{"text":"The number of in-company training hours is set in the training programme of art. 53 and must reach at least 80 hours over the trajectory, by derogation from art. 20 § 2.","evidenceIds":["e3","e4"]},"timing":[{"text":"The trajectory runs 12 months from the date the annex to the employment contract (art. 49) is concluded.","evidenceIds":["e1","e2"]},{"text":"Valid within the CAO's term, extended to 31 December 2026.","evidenceIds":["e6"]}],"quantities":[{"text":"Minimum 80 hours over 12 months.","evidenceIds":["e4"]}],"limitations":["Research package rq-e0f8ed87fc5fc2c1b00b48a753350611 (batch P1-039).","Source is the deposited PC 124 collective agreement of 26 June 2023 on training and employment schemes (181689/CO/124) with the registry's erratum; a collective agreement, not legislation. The source title records a binding royal decree of 12 August 2024 that is not in the archived copy. Art. 82 § 1: fixed term 1 January 2023-31 December 2024, extended to 31 December 2026 by the agreements of 3 July 2025, 11 December 2025 and 5 February 2026 (made binding by royal decrees of 11 January 2026, 30 March 2026 and 27 August 2026 respectively, all archived; the agreement of 5 February 2026 also inserts art. 42/1 on monitoring of winter training); art. 1 and Title III chapter 1 (arts. 17-18) are indefinite (art. 82 § 2). What applies from 1 January 2027 is unknown. Financial interventions depend on the separate financing CAO and Constructiv's budget.","Research proposition only (PROPOSED, review null), not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-b1f6ab38ed1a1124151de6cd","quote":"Artikel 46. § 1. Het begeleidingstraject is van Article 46. § 1er• Le trajet d'accompagnement se"},{"id":"e2","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-b1f6ab38ed1a1124151de6cd","quote":"toepassing voor een periode van 12 maanden die déroule sur une durée de 12 mois qui prend cours"},{"id":"e3","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-3c7b8a0ff32d6c0975115112","quote":"§ 2. Bij afwijking op artikel 20, § 2 wordt het aantal § 2. Par dérogation à l'article 20, § 2, le nombre"},{"id":"e4","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-3c7b8a0ff32d6c0975115112","quote":"aantal moet een minimum van 80 uur bereiken over Ce nombre doit atteindre un minimum de 80"},{"id":"e5","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-78a71a83cdbefd7dd0a3fb1a","quote":"Artikel 45. Dit begeleidingstraject is, met Article 45. Ce trajet d'accompagnement est"},{"id":"e6","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-2c100c88cccbc40878edc7d1","quote":"§ 3. De huidige overeenkomst verlengt de geldigheidsduur nogmaals tot 31 december 2026 van de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de organisatie van opleidings- en tewerkstellingsstelsels (registratienummer : 181689/CO/124) en wijzigt deze overeenkomst."},{"id":"e7","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-1f69a1b81527a627d3ce11ab","quote":"bepaalde duur. Zij treedt in werking op 1 januari janvier 2023 et prend fin le 31 décembre 2024.\n2023 en verstrijkt op 31 december 2024."},{"id":"e8","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-6e3e2857f626a447929f0a1b","quote":"Zij treedt in werking op 1 januari 2023 en verstrijkt op 31 december 2026"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e7"],"note":"Art. 82, para. 1: the fixed-term parts of the agreement are in force from 1 January 2023. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e8"],"note":"Exclusive. Art. 82, para. 1, as replaced by the agreement of 5 February 2026: the fixed-term parts expire on 31 December 2026. The original end date was 31 December 2024."},"verifiedOn":"2026-12-24"}}
```

## lk-19cc09b7-12ff-4a99-83c2-ef6017fb68c6

- inputSha256: `98e00394b1ef5bc2960bb792092346348bc8863013080e40705f775d56220c2c`
- dependencyDigests: `{}`
- passages: pc124-cao-2023-06-26-training-employment/p-f573d1c050b8c169596ca4b0 (context), pc124-cao-2023-06-26-training-employment/p-8ea5d14514e0f96309eba9e5 (cited), pc124-cao-2023-06-26-training-employment/p-90efbdffb4f90a9ffee76686 (cited), pc124-cao-2023-06-26-training-employment/p-cbfec413fa25ba73c7918f57 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-b5198522dfd29a11290768f2 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-2c100c88cccbc40878edc7d1 (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-5d5f9851b9e9c4b65444fe68 (context), pc124-cao-2023-06-26-training-employment/p-1cf8d2a2b908a6fecc3002d6 (context), pc124-cao-2023-06-26-training-employment/p-1f69a1b81527a627d3ce11ab (cited), pc124-cao-2023-06-26-training-employment/p-50c3905ee5bfae91ddbb233f (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-e18c42587ddaa2f9ade6ebe8 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-6e3e2857f626a447929f0a1b (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-c54ba54530c301a1630269e6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-19cc09b7-12ff-4a99-83c2-ef6017fb68c6","kind":"financial","title":"PC 124 training CAO 2023 art. 43: evening or Saturday training; Constructiv refunds the employer EUR 10 per hour, evening training capped at 40 hours per worker per year","actor":{"text":"PC 124 employer whose worker follows an evening or Saturday training and meets the premium conditions of the CAO referred to in art. 62 § 1.","evidenceIds":["e1","e2"]},"action":{"text":"Constructiv bears part of the training costs by refunding the employer a flat amount per hour actually followed, at centres on the list drawn up by Constructiv's committee.","evidenceIds":["e3","e7"]},"timing":[{"text":"Year from 1 September to 31 August.","evidenceIds":["e6"]},{"text":"Valid within the CAO's term, extended to 31 December 2026.","evidenceIds":["e8"]}],"quantities":[{"text":"EUR 10.00 per hour; for evening training at most 40 hours per worker per year.","evidenceIds":["e3","e4","e5"]}],"limitations":["Research package rq-e0f8ed87fc5fc2c1b00b48a753350611 (batch P1-039).","Source is the deposited PC 124 collective agreement of 26 June 2023 on training and employment schemes (181689/CO/124) with the registry's erratum; a collective agreement, not legislation. The source title records a binding royal decree of 12 August 2024 that is not in the archived copy. Art. 82 § 1: fixed term 1 January 2023-31 December 2024, extended to 31 December 2026 by the agreements of 3 July 2025, 11 December 2025 and 5 February 2026 (made binding by royal decrees of 11 January 2026, 30 March 2026 and 27 August 2026 respectively, all archived; the agreement of 5 February 2026 also inserts art. 42/1 on monitoring of winter training); art. 1 and Title III chapter 1 (arts. 17-18) are indefinite (art. 82 § 2). What applies from 1 January 2027 is unknown. Financial interventions depend on the separate financing CAO and Constructiv's budget.","The worker's entitlement depends on the separate premium CAO referred to in art. 62 § 1, which was not identified or reviewed in this batch.","Research proposition only (PROPOSED, review null), not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-8ea5d14514e0f96309eba9e5","quote":"Artikel 43. § 1. Als de bij een avond- of Article 43. § 1er. Lorsque l'ouvrier concerné par"},{"id":"e2","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-8ea5d14514e0f96309eba9e5","quote":"de voorwaarden bepaald door de collectieve répond aux conditions prévues par la convention"},{"id":"e3","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-8ea5d14514e0f96309eba9e5","quote":"de werkgever een forfaitair bedrag van € 10,00 per l'employeur un montant forfaitaire de 10,00 € par"},{"id":"e4","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-8ea5d14514e0f96309eba9e5","quote":"Als de opleiding 's avonds wordt georganiseerd, is Lorsque la formation est organisée le soir, ce"},{"id":"e5","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-8ea5d14514e0f96309eba9e5","quote":"deze terugbetaling beperkt tot 40 uur per remboursement est limitée à 40 heures par"},{"id":"e6","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-8ea5d14514e0f96309eba9e5","quote":"september en eindigt op 31 augustus van het et se terminant le 31 août de l'année suivante."},{"id":"e7","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-90efbdffb4f90a9ffee76686","quote":"statuten van Constructiv stelt de lijst op van statuts de Constructiv établit la liste des centres de"},{"id":"e8","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-2c100c88cccbc40878edc7d1","quote":"§ 3. De huidige overeenkomst verlengt de geldigheidsduur nogmaals tot 31 december 2026 van de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de organisatie van opleidings- en tewerkstellingsstelsels (registratienummer : 181689/CO/124) en wijzigt deze overeenkomst."},{"id":"e9","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-1f69a1b81527a627d3ce11ab","quote":"bepaalde duur. Zij treedt in werking op 1 januari janvier 2023 et prend fin le 31 décembre 2024.\n2023 en verstrijkt op 31 december 2024."},{"id":"e10","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-6e3e2857f626a447929f0a1b","quote":"Zij treedt in werking op 1 januari 2023 en verstrijkt op 31 december 2026"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e9"],"note":"Art. 82, para. 1: the fixed-term parts of the agreement are in force from 1 January 2023. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e10"],"note":"Exclusive. Art. 82, para. 1, as replaced by the agreement of 5 February 2026: the fixed-term parts expire on 31 December 2026. The original end date was 31 December 2024."},"verifiedOn":"2026-12-24"}}
```

## lk-2b169cbb-4b4c-4ad2-ba65-e84cdcf7a7e1

- inputSha256: `5c65c189f7145eea334a1b66faa00c5645d827185eb839662f1fdefa1be02a5b`
- dependencyDigests: `{}`
- passages: pc124-cao-2022-02-10-rest-days/p-41493304e4db8f4a007089c1 (context), pc124-cao-2022-02-10-rest-days/p-37bd8482f9f6cadc18362b35 (cited), pc124-cao-2022-02-10-rest-days/p-f54231d1641dc3650a85ce25 (context), pc124-cao-2022-02-10-rest-days/p-74b86e1bd100994ed1f76d32 (cited), pc124-cao-2022-02-10-rest-days/p-a30b534b88d30c600c4ab9a5 (cited), pc124-cao-2022-02-10-rest-days/p-3fa9430cf8d5eb6e09a6ade9 (cited), pc124-cao-2022-02-10-rest-days/p-7352adf1053ac28ec40082b1 (context), pc124-cao-2022-02-10-rest-days/p-dd14893b35b332ad0ec5171a (cited), pc124-cao-2022-02-10-rest-days/p-95f9a3e85e8c48c48961aa44 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2b169cbb-4b4c-4ad2-ba65-e84cdcf7a7e1","kind":"financial","title":"PC 124 rest days (CAO 10 February 2022 arts. 12-14): Constructiv recovers EUR 60 per paid rest day from employers when a worker had at least 50 days of economic unemployment","actor":{"text":"PC 124 employers of a blue-collar worker who had at least 50 days of economic temporary unemployment in the reference period (the calendar year for which the rest days are granted).","evidenceIds":["e1","e2","e9"]},"action":{"text":"Constructiv recovers a flat EUR 60 from the employer for each rest day for which the worker received the allowance.","evidenceIds":["e3"]},"conditions":[{"text":"Single employer in the reference period: EUR 60 per paid rest day is recovered from that employer.","evidenceIds":["e4"]},{"text":"Several employers: recovery only from employer(s) with excessive use of economic unemployment, i.e. days of economic unemployment at that employer / (DmfA days at that employer - holiday days - rest days) >= 0.2185; amount = paid days x EUR 60 x days of economic unemployment at that employer / days of economic unemployment in the reference period.","evidenceIds":["e5","e6","e7","e8"]}],"quantities":[{"text":"EUR 60 per rest day; ratio threshold 0.2185.","evidenceIds":["e3","e7"]}],"limitations":["Research package rq-89d488793b475d296b4331426c277598 (batch P1-039).","Source is the deposited PC 124 collective agreement of 10 February 2022 on reduction of working time (172954/CO/124), not legislation. It was declared generally binding by royal decree of 8 January 2023 (archived as pc124-rest-days-cao-binding-2023-01-08, Official Gazette 30 March 2023; not re-read here). Art. 15: fixed term from 1 January 2023 to 31 December 2026. For 2026 the agreement of 28 October 2025 (196413/CO/124, arts. 3-6) only replaces the last paragraph of art. 2 (the 2026 rest-day dates, regimes A and B), inserts arts. 2/1 and 2/2 and supplements art. 5; arts. 12-14 are unchanged and set the recovery for the 2026 rest days. Rest days 2027-2028 are governed by a new agreement of 2 July 2026 (200903/CO/124, in force 1 November 2026 to 31 December 2028, art. 19), whose arts. 16-18 repeat the recovery rules but tie them to the allowances of its own arts. 9 and 13. This agreement expires on 31 December 2026 (art. 15), while the recovery for 2026 can only be computed after the calendar-year reference period ends; the legal basis for recovering 2026 amounts after expiry (this expired agreement, Constructiv's statutes or another text) is not shown by the archived texts and is unknown.","The reference period for recovery is the calendar year for which the rest days are granted (art. 10, 1°, context). The formulas were transcribed from the two-column extraction; verify against the original layout. Recovery practice and invoicing by Constructiv not checked.","Research proposition only (PROPOSED, review null), not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist.","LR5 improvement 2026-12-10: the note on the agreement of 28 October 2025 was corrected: it amends only the 2026 dates and regimes, not the recovery rules of arts. 12-14 (pc124-cao-2025-10-28-rest-days-2026, arts. 3-6).","LR5 improvement 2026-12-10: the note on the 2026 recovery was corrected: the basis for recovering 2026 amounts after this agreement expires is stated as unknown (pc124-cao-2026-07-02-rest-days, arts. 16 and 19, checked)."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-37bd8482f9f6cadc18362b35","quote":"Artikel 12. Indien de arbeider tijdens de Article 12. Si l'ouvrier a été mis en chômage"},{"id":"e2","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-37bd8482f9f6cadc18362b35","quote":"referteperiode ten minste 50 dagen economische économique pendant au moins 50 jours au cours de"},{"id":"e3","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-37bd8482f9f6cadc18362b35","quote":"de werkgevers een forfaitair bedrag van € 60 terug auprès des employeurs un montant forfaitaire de"},{"id":"e4","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-74b86e1bd100994ed1f76d32","quote":"bij slechts één werkgever was tewerkgesteld, wordt l'ouvrier a été occupé chez un seul employeur, le"},{"id":"e5","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-a30b534b88d30c600c4ab9a5","quote":"Artikel 14. Indien de arbeider in de referteperiode Article 14. Si au cours de la période de référence,"},{"id":"e6","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-a30b534b88d30c600c4ab9a5","quote":"werkgever(s) bij wie er een overmatig gebruik van employeur(s) chez le(s)quel(s) il y a eu une"},{"id":"e7","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-a30b534b88d30c600c4ab9a5","quote":"aan 0,2185: supérieur à 0,2185 :"},{"id":"e8","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-a30b534b88d30c600c4ab9a5","quote":"Aantal vergoede dagen € 60 x ---------- Nombre de jours indemnisés € 60 x ----------"},{"id":"e9","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-dd14893b35b332ad0ec5171a","quote":"2° de modaliteiten van terugvordering van een 2° les modalités de récupération d'un montant"},{"id":"e10","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-3fa9430cf8d5eb6e09a6ade9","quote":"bepaalde duur. Ze treedt in werking op 1 januari déterminée. Elle entre en vigueur le 1er janvier 2023\n2023 en verstrijkt op 31 december 2026."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e10"],"note":"Art. 15: the agreement is in force from 1 January 2023. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e10"],"note":"Exclusive. Art. 15: the agreement expires on 31 December 2026."},"verifiedOn":"2026-12-24"}}
```

## lk-2ddce50b-e64a-4b69-b877-cfe99d5a6998

- inputSha256: `9dae7ecc8069f7a154bcbc777760667109ba3e83d2fb0c31f3c61a9808c9dd20`
- dependencyDigests: `{}`
- passages: pc124-cao-2023-06-26-training-employment/p-53a808f4efa22ff7308ad4c5 (context), pc124-cao-2023-06-26-training-employment/p-2a7997c632725b28a88f3fb5 (cited), pc124-cao-2023-06-26-training-employment/p-9bc6f18d92d2fd75a790d9b3 (context), pc124-cao-2023-06-26-training-employment/p-1ab6c7e8bd6c849da226292c (context), pc124-cao-2023-06-26-training-employment/p-305310cd15881806304c1f95 (cited), pc124-cao-2023-06-26-training-employment/p-50f4bc26d834f223de491dff (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-b5198522dfd29a11290768f2 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-2c100c88cccbc40878edc7d1 (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-5d5f9851b9e9c4b65444fe68 (context), pc124-cao-2023-06-26-training-employment/p-9fb7d284a495a802198491a8 (context), pc124-cao-2023-06-26-training-employment/p-eef3771984463551c03ab672 (cited), pc124-cao-2023-06-26-training-employment/p-69fe3e9e0e4319bac229fec4 (context), pc124-cao-2023-06-26-training-employment/p-06f7b443cc2fdffdc8cd18b7 (context), pc124-cao-2023-06-26-training-employment/p-53ed9a995914087194b61d69 (cited), pc124-cao-2023-06-26-training-employment/p-98453b9a1e91ce56dc999ca0 (context), pc124-cao-2023-06-26-training-employment/p-dfb4f4878b6e00b444138bc1 (context), pc124-cao-2023-06-26-training-employment/p-17881dc80a0a02a7e6d4c7a5 (cited), pc124-cao-2023-06-26-training-employment/p-1cf8d2a2b908a6fecc3002d6 (context), pc124-cao-2023-06-26-training-employment/p-1f69a1b81527a627d3ce11ab (cited), pc124-cao-2023-06-26-training-employment/p-50c3905ee5bfae91ddbb233f (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-e18c42587ddaa2f9ade6ebe8 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-6e3e2857f626a447929f0a1b (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-c54ba54530c301a1630269e6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2ddce50b-e64a-4b69-b877-cfe99d5a6998","kind":"obligation","title":"PC 124 training CAO 2023 art. 40 §§ 1 and 3: the sector training interventions of arts. 38-39 require training by a structurally recognised centre of the listed partners or, except for digital training, another centre recognised by Constructiv","actor":{"text":"PC 124 company seeking the sector interventions of arts. 38-39 for vocational training.","evidenceIds":["e1"]},"action":{"text":"The training must be organised by a training centre with structural sector recognition under the authority of the listed public and sector partners (VDAB, Forem, Bruxelles-Formation, Arbeitsamt, Construcity.Brussels, IFAPME, SYNTRA, EFPME, IAWM, Embuild, Bouwunie, FEMA).","evidenceIds":["e1","e2","e3"]},"exceptions":[{"text":"For other training centres, Constructiv grants the intervention if the centre has or obtained a Constructiv recognition. This route does not apply to digital training: under art. 29 a digital training qualifies for sector support only if given by a centre with structural sector recognition within the meaning of art. 40 § 1, art. 32 requires the digital modules to be recognised by Constructiv, and art. 33 § 2 allows the art. 38-39 interventions only for digital trainings meeting that chapter's conditions.","evidenceIds":["e4","e5","e7","e8","e9","e10"]}],"timing":[{"text":"Valid within the CAO's term, extended to 31 December 2026.","evidenceIds":["e6"]}],"limitations":["Research package rq-e0f8ed87fc5fc2c1b00b48a753350611 (batch P1-039).","Source is the deposited PC 124 collective agreement of 26 June 2023 on training and employment schemes (181689/CO/124) with the registry's erratum; a collective agreement, not legislation. The source title records a binding royal decree of 12 August 2024 that is not in the archived copy. Art. 82 § 1: fixed term 1 January 2023-31 December 2024, extended to 31 December 2026 by the agreements of 3 July 2025, 11 December 2025 and 5 February 2026 (made binding by royal decrees of 11 January 2026, 30 March 2026 and 27 August 2026 respectively, all archived; the agreement of 5 February 2026 also inserts art. 42/1 on monitoring of winter training); art. 1 and Title III chapter 1 (arts. 17-18) are indefinite (art. 82 § 2). What applies from 1 January 2027 is unknown. Financial interventions depend on the separate financing CAO and Constructiv's budget.","Art. 40 § 2 is not covered by this record: for in-company training hours that can receive a regional or community intervention, the sector remboursement-subrogation system of art. 39 § 2 also applies (employers owing Constructiv are excluded). Whether such hours must also meet § 1 or § 3 is not stated and stays unknown.","LR5 improvement 2026-12-11: the art. 40 § 3 exception now states that it does not apply to digital training (arts. 29, 32 and 33 § 2); the title no longer says 'only' and art. 40 § 2 (in-company training hours with regional or community support) is recorded as uncovered.","Research proposition only (PROPOSED, review null), not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-2a7997c632725b28a88f3fb5","quote":"Artikel 40. § 1. Om in aanmerking te komen voor Article 40. § 1er• Pour ouvrir le droit aux"},{"id":"e2","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-2a7997c632725b28a88f3fb5","quote":"opleidingscentrum dat over een structurele de formation disposant d'un agrément sectoriel"},{"id":"e3","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-2a7997c632725b28a88f3fb5","quote":"partners valt: VDAB, Forem, Bruxelles-Formation, Formation, Arbeitsamt, Construcity. Brussels,"},{"id":"e4","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-305310cd15881806304c1f95","quote":"§ 3. Bij opleidingen die verstrekt worden door § 3. Pour les formations dispensées par d'autres"},{"id":"e5","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-305310cd15881806304c1f95","quote":"tussenkomst toe als het centrum beschikt over een lorsque le centre dispose ou a obtenu un agrément"},{"id":"e6","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-2c100c88cccbc40878edc7d1","quote":"§ 3. De huidige overeenkomst verlengt de geldigheidsduur nogmaals tot 31 december 2026 van de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de organisatie van opleidings- en tewerkstellingsstelsels (registratienummer : 181689/CO/124) en wijzigt deze overeenkomst."},{"id":"e7","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-eef3771984463551c03ab672","quote":"sectorale ondersteuning in aanmerking indien zij droit à une intervention sectorielle, elle doit être"},{"id":"e8","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-eef3771984463551c03ab672","quote":"een structurele sectorale erkenning in de zin van sectoriel structurel au sens de l'article 40, § 1er."},{"id":"e9","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-53ed9a995914087194b61d69","quote":"§ 2. Alleen de digitale opleidingen die aan de § 2. Seules les formations digitales qui répondent"},{"id":"e10","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-17881dc80a0a02a7e6d4c7a5","quote":"Artikel 32. De digitale opleidingsmodules moeten Article 32. Les modules de formations digitales"},{"id":"e11","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-1f69a1b81527a627d3ce11ab","quote":"bepaalde duur. Zij treedt in werking op 1 januari janvier 2023 et prend fin le 31 décembre 2024.\n2023 en verstrijkt op 31 december 2024."},{"id":"e12","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-6e3e2857f626a447929f0a1b","quote":"Zij treedt in werking op 1 januari 2023 en verstrijkt op 31 december 2026"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e11"],"note":"Art. 82, para. 1: the fixed-term parts of the agreement are in force from 1 January 2023. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e12"],"note":"Exclusive. Art. 82, para. 1, as replaced by the agreement of 5 February 2026: the fixed-term parts expire on 31 December 2026. The original end date was 31 December 2024."},"verifiedOn":"2026-12-24"}}
```

## lk-37d86984-9c5d-49f4-96f7-635737d0743f

- inputSha256: `05f4f22d6fa3421eb1de730360228eb7991411792eb046fa474e442936352c86`
- dependencyDigests: `{}`
- passages: pc124-cao-2023-06-26-training-employment/p-a4e8b006b9176edf44b0bbd6 (context), pc124-cao-2023-06-26-training-employment/p-40f80d4047e43b653c037575 (cited), pc124-cao-2023-06-26-training-employment/p-2a3b4cb9c00da0c05eb9edbe (cited), pc124-cao-2023-06-26-training-employment/p-a3f45edcd44a48d541398ef0 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-b5198522dfd29a11290768f2 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-2c100c88cccbc40878edc7d1 (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-5d5f9851b9e9c4b65444fe68 (context), pc124-cao-2023-06-26-training-employment/p-1cf8d2a2b908a6fecc3002d6 (context), pc124-cao-2023-06-26-training-employment/p-1f69a1b81527a627d3ce11ab (cited), pc124-cao-2023-06-26-training-employment/p-50c3905ee5bfae91ddbb233f (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-e18c42587ddaa2f9ade6ebe8 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-6e3e2857f626a447929f0a1b (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-c54ba54530c301a1630269e6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-37d86984-9c5d-49f4-96f7-635737d0743f","kind":"deadline","title":"PC 124 training CAO 2023 art. 49: annex to the employment contract for the mentor trajectory, signed by employer, worker and Constructiv within 30 days of the start","actor":{"text":"PC 124 employer, the accompanied worker and Constructiv.","evidenceIds":["e3"]},"action":{"text":"Draw up an annex to the employment contract, signed by employer, worker and Constructiv, containing at least the identities of employer, worker and mentor and the in-company training programme (art. 49 § 2, context).","evidenceIds":["e1","e3","e4"]},"timing":[{"text":"At the latest within 30 days from the start of the mentor trajectory.","evidenceIds":["e1","e2"]},{"text":"Valid within the CAO's term, extended to 31 December 2026.","evidenceIds":["e5"]}],"limitations":["Research package rq-e0f8ed87fc5fc2c1b00b48a753350611 (batch P1-039).","Source is the deposited PC 124 collective agreement of 26 June 2023 on training and employment schemes (181689/CO/124) with the registry's erratum; a collective agreement, not legislation. The source title records a binding royal decree of 12 August 2024 that is not in the archived copy. Art. 82 § 1: fixed term 1 January 2023-31 December 2024, extended to 31 December 2026 by the agreements of 3 July 2025, 11 December 2025 and 5 February 2026 (made binding by royal decrees of 11 January 2026, 30 March 2026 and 27 August 2026 respectively, all archived; the agreement of 5 February 2026 also inserts art. 42/1 on monitoring of winter training); art. 1 and Title III chapter 1 (arts. 17-18) are indefinite (art. 82 § 2). What applies from 1 January 2027 is unknown. Financial interventions depend on the separate financing CAO and Constructiv's budget.","Art. 46 § 1 counts the 12-month trajectory from the conclusion of this annex, while art. 49 allows the annex up to 30 days after the trajectory starts; the two starting points may differ. Unresolved.","Research proposition only (PROPOSED, review null), not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-40f80d4047e43b653c037575","quote":"Artikel49. § 1. Ten laatste binnen de 30 dagen Article 49. § 1er• Une annexe au contrat de travail"},{"id":"e2","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-40f80d4047e43b653c037575","quote":"vanaf het begin van het mentortraject wordt een est établie au plus tard dans les 30 jours du début"},{"id":"e3","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-40f80d4047e43b653c037575","quote":"Deze bijlage wordt door de werkgever, de arbeider signée par l'employeur, l'ouvrier et Gonstructiv."},{"id":"e4","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-2a3b4cb9c00da0c05eb9edbe","quote":"§ 2. Deze bijlage omvat minstens de volgende § 2. Gette annexe comporte au moins les mentions"},{"id":"e5","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-2c100c88cccbc40878edc7d1","quote":"§ 3. De huidige overeenkomst verlengt de geldigheidsduur nogmaals tot 31 december 2026 van de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de organisatie van opleidings- en tewerkstellingsstelsels (registratienummer : 181689/CO/124) en wijzigt deze overeenkomst."},{"id":"e6","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-1f69a1b81527a627d3ce11ab","quote":"bepaalde duur. Zij treedt in werking op 1 januari janvier 2023 et prend fin le 31 décembre 2024.\n2023 en verstrijkt op 31 december 2024."},{"id":"e7","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-6e3e2857f626a447929f0a1b","quote":"Zij treedt in werking op 1 januari 2023 en verstrijkt op 31 december 2026"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e6"],"note":"Art. 82, para. 1: the fixed-term parts of the agreement are in force from 1 January 2023. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e7"],"note":"Exclusive. Art. 82, para. 1, as replaced by the agreement of 5 February 2026: the fixed-term parts expire on 31 December 2026. The original end date was 31 December 2024."},"verifiedOn":"2026-12-24"}}
```

## lk-3a39f16c-9f8b-4dbc-973a-335b25682558

- inputSha256: `c859e82f5564f2cfaa1da5b87420e20d7e4bbf6d8ee765aa0fe73d2307f00345`
- dependencyDigests: `{}`
- passages: pc124-cao-2023-06-26-training-employment/p-53ed9a995914087194b61d69 (context), pc124-cao-2023-06-26-training-employment/p-98453b9a1e91ce56dc999ca0 (cited), pc124-cao-2023-06-26-training-employment/p-07dabdee13073a6c10f3b053 (cited), pc124-cao-2023-06-26-training-employment/p-dac5eb6c15a6c2c38837a111 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-b5198522dfd29a11290768f2 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-2c100c88cccbc40878edc7d1 (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-5d5f9851b9e9c4b65444fe68 (context), pc124-cao-2023-06-26-training-employment/p-1cf8d2a2b908a6fecc3002d6 (context), pc124-cao-2023-06-26-training-employment/p-1f69a1b81527a627d3ce11ab (cited), pc124-cao-2023-06-26-training-employment/p-50c3905ee5bfae91ddbb233f (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-e18c42587ddaa2f9ade6ebe8 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-6e3e2857f626a447929f0a1b (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-c54ba54530c301a1630269e6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3a39f16c-9f8b-4dbc-973a-335b25682558","kind":"threshold","title":"PC 124 training CAO 2023 art. 34: trainings that cannot be given in one day must total at least 8 hours with parts of at least 2 hours","actor":{"text":"PC 124 companies organising 'short' trainings that, due to specific circumstances, cannot be given in one day.","evidenceIds":["e1","e2"]},"action":{"text":"The minimum duration is 8 hours and each part lasts at least 2 hours; Constructiv's committee works out practical arrangements.","evidenceIds":["e1","e3","e4"]},"conditions":[{"text":"Only short trainings meeting these conditions can receive the sector interventions of arts. 38-39.","evidenceIds":["e5"]}],"timing":[{"text":"Valid within the CAO's term, extended to 31 December 2026.","evidenceIds":["e6"]}],"limitations":["Research package rq-e0f8ed87fc5fc2c1b00b48a753350611 (batch P1-039).","Source is the deposited PC 124 collective agreement of 26 June 2023 on training and employment schemes (181689/CO/124) with the registry's erratum; a collective agreement, not legislation. The source title records a binding royal decree of 12 August 2024 that is not in the archived copy. Art. 82 § 1: fixed term 1 January 2023-31 December 2024, extended to 31 December 2026 by the agreements of 3 July 2025, 11 December 2025 and 5 February 2026 (made binding by royal decrees of 11 January 2026, 30 March 2026 and 27 August 2026 respectively, all archived; the agreement of 5 February 2026 also inserts art. 42/1 on monitoring of winter training); art. 1 and Title III chapter 1 (arts. 17-18) are indefinite (art. 82 § 2). What applies from 1 January 2027 is unknown. Financial interventions depend on the separate financing CAO and Constructiv's budget.","Research proposition only (PROPOSED, review null), not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-98453b9a1e91ce56dc999ca0","quote":"Artikel 34. § 1. In afwijking van artikel 20, §2 van Article 34. § 1er. Par dérogation à l'article 20,§2 de"},{"id":"e2","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-98453b9a1e91ce56dc999ca0","quote":"een opleiding die wegens specifieke qui ne peuvent être dispensées en un jour en"},{"id":"e3","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-98453b9a1e91ce56dc999ca0","quote":"gegeven 8 uur. De minimale duur van elk onderdeel heures. La durée minimale de chaque partie de"},{"id":"e4","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-98453b9a1e91ce56dc999ca0","quote":"Constructiv werkt de praktische modaliteiten uit om Constructiv élabore les modalités pratiques pour"},{"id":"e5","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-07dabdee13073a6c10f3b053","quote":"§ 2. Alleen korte opleidingen die aan de in dit § 2. Seules les formations courtes qui répondent"},{"id":"e6","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-2c100c88cccbc40878edc7d1","quote":"§ 3. De huidige overeenkomst verlengt de geldigheidsduur nogmaals tot 31 december 2026 van de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de organisatie van opleidings- en tewerkstellingsstelsels (registratienummer : 181689/CO/124) en wijzigt deze overeenkomst."},{"id":"e7","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-1f69a1b81527a627d3ce11ab","quote":"bepaalde duur. Zij treedt in werking op 1 januari janvier 2023 et prend fin le 31 décembre 2024.\n2023 en verstrijkt op 31 december 2024."},{"id":"e8","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-6e3e2857f626a447929f0a1b","quote":"Zij treedt in werking op 1 januari 2023 en verstrijkt op 31 december 2026"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e7"],"note":"Art. 82, para. 1: the fixed-term parts of the agreement are in force from 1 January 2023. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e8"],"note":"Exclusive. Art. 82, para. 1, as replaced by the agreement of 5 February 2026: the fixed-term parts expire on 31 December 2026. The original end date was 31 December 2024."},"verifiedOn":"2026-12-24"}}
```

## lk-47888a71-8740-498c-8e8b-e25fb4cfd131

- inputSha256: `ee3f4f7527d50e2787bdbd9c8b2c909e9fd6b86170979ba680431faa7e49e17a`
- dependencyDigests: `{}`
- passages: pc124-cao-2023-06-26-training-employment/p-f4ed54a9738a3b105bcadc87 (context), pc124-cao-2023-06-26-training-employment/p-987325190c97d83b04c6a1a4 (cited), pc124-cao-2023-06-26-training-employment/p-e7b1831519e8a916faa80ac7 (context), pc124-cao-2023-06-26-training-employment/p-293f072ba508debef4e15918 (context), pc124-cao-2023-06-26-training-employment/p-ded9b5eb292f45718be15b14 (cited), pc124-cao-2023-06-26-training-employment/p-40d05c4e233a3084d6f07582 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-b5198522dfd29a11290768f2 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-2c100c88cccbc40878edc7d1 (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-5d5f9851b9e9c4b65444fe68 (context), pc124-cao-2023-06-26-training-employment/p-1cf8d2a2b908a6fecc3002d6 (context), pc124-cao-2023-06-26-training-employment/p-1f69a1b81527a627d3ce11ab (cited), pc124-cao-2023-06-26-training-employment/p-50c3905ee5bfae91ddbb233f (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-e18c42587ddaa2f9ade6ebe8 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-6e3e2857f626a447929f0a1b (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-c54ba54530c301a1630269e6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-47888a71-8740-498c-8e8b-e25fb4cfd131","kind":"threshold","title":"PC 124 training CAO 2023 art. 21: sector-funded weekday training capped at 140 hours per worker per year (1 September-31 August)","actor":{"text":"PC 124 company requesting sector financing for training programmes in its training plan.","evidenceIds":["e1"]},"action":{"text":"All programmes for which sector financing is requested may not exceed 140 hours per worker per year; companies can join Constructiv's programmed trainings by adopting a training plan (art. 22).","evidenceIds":["e1","e2","e4"]},"timing":[{"text":"The year runs from 1 September to 31 August of the following calendar year.","evidenceIds":["e3"]},{"text":"Valid within the CAO's term, extended to 31 December 2026.","evidenceIds":["e6"]}],"quantities":[{"text":"Maximum 140 hours per worker per year; each programme between 4 and 140 hours (art. 20 § 2, context).","evidenceIds":["e2","e5"]}],"limitations":["Research package rq-38c75107f0dfff927c644994a98723b3 (batch P1-039).","Source is the deposited PC 124 collective agreement of 26 June 2023 on training and employment schemes (181689/CO/124) with the registry's erratum; a collective agreement, not legislation. The source title records a binding royal decree of 12 August 2024 that is not in the archived copy. Art. 82 § 1: fixed term 1 January 2023-31 December 2024, extended to 31 December 2026 by the agreements of 3 July 2025, 11 December 2025 and 5 February 2026 (made binding by royal decrees of 11 January 2026, 30 March 2026 and 27 August 2026 respectively, all archived; the agreement of 5 February 2026 also inserts art. 42/1 on monitoring of winter training); art. 1 and Title III chapter 1 (arts. 17-18) are indefinite (art. 82 § 2). What applies from 1 January 2027 is unknown. Financial interventions depend on the separate financing CAO and Constructiv's budget.","Research proposition only (PROPOSED, review null), not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-987325190c97d83b04c6a1a4","quote":"Artikel 21. Het geheel van opleidingsprogramma's, Article 21. L'ensemble des programmes de"},{"id":"e2","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-987325190c97d83b04c6a1a4","quote":"van 140 uur per werknemer en per jaar. Het jaar heures par travailleur et par année débutant le 1er"},{"id":"e3","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-987325190c97d83b04c6a1a4","quote":"loopt van 1 september tot 31 augustus van het septembre et se terminant le 31 août de l'année"},{"id":"e4","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-987325190c97d83b04c6a1a4","quote":"De bij artikel1 bedoelde ondernemingen kunnen tot Les entreprises visees à l'article 1er peuvent"},{"id":"e5","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-ded9b5eb292f45718be15b14","quote":"plan van de onderneming is vastgesteld, bedraagt par le plan de formation de l'entreprise a une durée"},{"id":"e6","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-2c100c88cccbc40878edc7d1","quote":"§ 3. De huidige overeenkomst verlengt de geldigheidsduur nogmaals tot 31 december 2026 van de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de organisatie van opleidings- en tewerkstellingsstelsels (registratienummer : 181689/CO/124) en wijzigt deze overeenkomst."},{"id":"e7","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-1f69a1b81527a627d3ce11ab","quote":"bepaalde duur. Zij treedt in werking op 1 januari janvier 2023 et prend fin le 31 décembre 2024.\n2023 en verstrijkt op 31 december 2024."},{"id":"e8","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-6e3e2857f626a447929f0a1b","quote":"Zij treedt in werking op 1 januari 2023 en verstrijkt op 31 december 2026"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e7"],"note":"Art. 82, para. 1: the fixed-term parts of the agreement are in force from 1 January 2023. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e8"],"note":"Exclusive. Art. 82, para. 1, as replaced by the agreement of 5 February 2026: the fixed-term parts expire on 31 December 2026. The original end date was 31 December 2024."},"verifiedOn":"2026-12-24"}}
```

## lk-52e05ac6-9365-4576-908b-53c657fbc87d

- inputSha256: `30f06af29670df52df775158641ad6f75a46d751c6e30fe3f9f8b456f93854b1`
- dependencyDigests: `{}`
- passages: pc124-cao-2023-06-26-training-employment/p-2b9cdf98b703bb32d339ba3a (context), pc124-cao-2023-06-26-training-employment/p-bd21b38d336f5a72df6f8f96 (cited), pc124-cao-2023-06-26-training-employment/p-578c11adc30f2f026e0cd908 (cited), pc124-cao-2023-06-26-training-employment/p-874edf3fb28c304322bf1ac0 (context), pc124-cao-2023-06-26-training-employment/p-722e8be5285667509d901cf0 (cited), pc124-cao-2023-06-26-training-employment/p-76ac2562f622e59c80c1413a (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-b5198522dfd29a11290768f2 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-2c100c88cccbc40878edc7d1 (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-5d5f9851b9e9c4b65444fe68 (context), pc124-cao-2023-06-26-training-employment/p-1cf8d2a2b908a6fecc3002d6 (context), pc124-cao-2023-06-26-training-employment/p-1f69a1b81527a627d3ce11ab (cited), pc124-cao-2023-06-26-training-employment/p-50c3905ee5bfae91ddbb233f (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-e18c42587ddaa2f9ade6ebe8 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-6e3e2857f626a447929f0a1b (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-c54ba54530c301a1630269e6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-52e05ac6-9365-4576-908b-53c657fbc87d","kind":"obligation","title":"PC 124 training CAO 2023 art. 6: to use the sector training schemes the employer completes the training table, returned via the local employers' organisation to the Constructiv regional manager","actor":{"text":"PC 124 employer wishing to use the training and employment schemes of the CAO.","evidenceIds":["e1"]},"action":{"text":"Must use and complete the training table; the first application to use one of the schemes is treated as the training table.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"The table is distributed by local employers' organisations; once completed it is returned to a local employers' organisation, which forwards it to the competent Constructiv regional manager.","evidenceIds":["e4","e5"]},{"text":"Context (art. 6 § 4): the employer consults the union delegation on how the schemes in the table are applied in the company.","evidenceIds":["e6"]}],"timing":[{"text":"Valid within the CAO's term, extended to 31 December 2026.","evidenceIds":["e7"]}],"limitations":["Research package rq-38c75107f0dfff927c644994a98723b3 (batch P1-039).","Source is the deposited PC 124 collective agreement of 26 June 2023 on training and employment schemes (181689/CO/124) with the registry's erratum; a collective agreement, not legislation. The source title records a binding royal decree of 12 August 2024 that is not in the archived copy. Art. 82 § 1: fixed term 1 January 2023-31 December 2024, extended to 31 December 2026 by the agreements of 3 July 2025, 11 December 2025 and 5 February 2026 (made binding by royal decrees of 11 January 2026, 30 March 2026 and 27 August 2026 respectively, all archived; the agreement of 5 February 2026 also inserts art. 42/1 on monitoring of winter training); art. 1 and Title III chapter 1 (arts. 17-18) are indefinite (art. 82 § 2). What applies from 1 January 2027 is unknown. Financial interventions depend on the separate financing CAO and Constructiv's budget.","Research proposition only (PROPOSED, review null), not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-bd21b38d336f5a72df6f8f96","quote":"Artikel 6. § 1. Om gebruik te kunnen maken van de Article 6. § 1er• Pour pouvoir accéder aux"},{"id":"e2","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-bd21b38d336f5a72df6f8f96","quote":"werkgever de opleidingstabel gebruiken en formation."},{"id":"e3","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-bd21b38d336f5a72df6f8f96","quote":"Wordt met de opleidingstabel gelijkgesteld de eer- Est assimilée au tableau de formation la première"},{"id":"e4","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-578c11adc30f2f026e0cd908","quote":"§ 2. Deze opleidingstabel bedoeld in § t, wordt ver- § 2. Le tableau de formation visé au § 1er est"},{"id":"e5","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-578c11adc30f2f026e0cd908","quote":"versorganisatie, die de opleidingstabel vervolgens tableau de formation ensuite au manager régional"},{"id":"e6","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-722e8be5285667509d901cf0","quote":"pleegt de werkgever de syndicale afvaardiging over l'employeur consulte la délégation syndicale sur"},{"id":"e7","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-2c100c88cccbc40878edc7d1","quote":"§ 3. De huidige overeenkomst verlengt de geldigheidsduur nogmaals tot 31 december 2026 van de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de organisatie van opleidings- en tewerkstellingsstelsels (registratienummer : 181689/CO/124) en wijzigt deze overeenkomst."},{"id":"e8","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-1f69a1b81527a627d3ce11ab","quote":"bepaalde duur. Zij treedt in werking op 1 januari janvier 2023 et prend fin le 31 décembre 2024.\n2023 en verstrijkt op 31 december 2024."},{"id":"e9","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-6e3e2857f626a447929f0a1b","quote":"Zij treedt in werking op 1 januari 2023 en verstrijkt op 31 december 2026"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e8"],"note":"Art. 82, para. 1: the fixed-term parts of the agreement are in force from 1 January 2023. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e9"],"note":"Exclusive. Art. 82, para. 1, as replaced by the agreement of 5 February 2026: the fixed-term parts expire on 31 December 2026. The original end date was 31 December 2024."},"verifiedOn":"2026-12-24"}}
```

## lk-5c39045c-33e8-425e-9bf5-6930d5531c70

- inputSha256: `7ae8fb53e639ab9a8e0c4f12e6fd8c3bb5ce9e0e6a52fd7fbdd84f6e985d4104`
- dependencyDigests: `{}`
- passages: pc124-cao-2025-10-28-rest-days-2026/p-614668f932fd2b12c3858033 (context), pc124-cao-2025-10-28-rest-days-2026/p-59b4db834bf4e76cc18fd38e (cited), pc124-cao-2025-10-28-rest-days-2026/p-88fe8ae9543b0cd815d1dcf4 (cited), pc124-cao-2025-10-28-rest-days-2026/p-0219c10de99ece440716d7c0 (cited), pc124-cao-2025-10-28-rest-days-2026/p-055670c3c6fffe4e4de0a93b (context), pc124-cao-2025-10-28-rest-days-2026/p-727c9d178eacf98d951a0113 (cited), pc124-cao-2025-10-28-rest-days-2026/p-07eb2cd67a2076f555a9aba0 (context), pc124-cao-2025-10-28-rest-days-2026/p-efab1d46acad19e07d9efa8c (context), pc124-cao-2025-10-28-rest-days-2026/p-dad0d0d609ca2e400bb7eab3 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-5c39045c-33e8-425e-9bf5-6930d5531c70","kind":"deadline","title":"PC 124 rest days 2026 in Brussels: regime chosen by written union agreement by 1 December 2025 or employer decision posted before 15 December 2025","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-59b4db834bf4e76cc18fd38e","quote":"\"Artikel 2/2. Wanneer voor de rustdagen voor"},{"id":"e2","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-59b4db834bf4e76cc18fd38e","quote":"2026 het toepasselijke regime op"},{"id":"e3","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-59b4db834bf4e76cc18fd38e","quote":"ondernemingsvlak moet bepaald worden,"},{"id":"e4","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-59b4db834bf4e76cc18fd38e","quote":"III Indien er een syndicale afvaardiging"},{"id":"e5","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-88fe8ae9543b0cd815d1dcf4","quote":"samen in een schriftelijk akkoord met de"},{"id":"e6","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-88fe8ae9543b0cd815d1dcf4","quote":"1 december 2025;"},{"id":"e7","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-88fe8ae9543b0cd815d1dcf4","quote":"III Is er geen syndicale afvaardiging of bij gebrek"},{"id":"e8","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-88fe8ae9543b0cd815d1dcf4","quote":"aan akkoord met de syndicale afvaardiging,"},{"id":"e9","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-88fe8ae9543b0cd815d1dcf4","quote":"beslist de werkgever voor 15 december 2025"},{"id":"e10","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-88fe8ae9543b0cd815d1dcf4","quote":"en een bericht met deze beslissing wordt in"},{"id":"e11","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-88fe8ae9543b0cd815d1dcf4","quote":"de lokalen van de onderneming aangeplakt"},{"id":"e12","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-88fe8ae9543b0cd815d1dcf4","quote":"ID De werkgever stelt Constructiv in kennis van"},{"id":"e13","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-727c9d178eacf98d951a0113","quote":"gelegen in het Brussels Gewest, van de"},{"id":"e14","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-0219c10de99ece440716d7c0","quote":"is gesloten voor een bepaalde duur. Ze treedt in"},{"id":"e15","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-0219c10de99ece440716d7c0","quote":"werking op 1januari 2026 en houdt op van kracht"},{"id":"e16","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-0219c10de99ece440716d7c0","quote":"te zijn op 31 december 2026."},{"id":"e17","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-dad0d0d609ca2e400bb7eab3","quote":"Deze collectieve arbeidsovereenkomst is Cette convention collective de travail s'applique\neveneens van toepassing op de uitzendkrachten également aux intérimaires occupés par une\ntewerkgesteld bij een onderneming bedoeld in entreprise visée à l'alinéa 1er et aux agences\nhet 1e lid, en op het uitzendkantoor dat hen ter d'intérim qui les mettent à disposition.\nbeschikking stelt."},{"id":"e18","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-0219c10de99ece440716d7c0","quote":"regime A en B bepaalt het Beheerscomité, B, le Comité de gestion, visé à l'article 21 des\nbedoeld in artikel 21 van de statuten van statuts de Constructiv, détermine les modalités\nConstructiv, de toepassingsmodaliteiten voor d'application pour les cas particuliers, tels\nqu'en cas de changement d'employeur, ainsi\nde bijzondere gevallen, zoals bij wijziging van\nque pour les intérimaires.\"\nwerkgever, en voor de uitzendkrachten.\""},{"id":"e19","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-0219c10de99ece440716d7c0","quote":"werking op 1januari 2026 en houdt op van kracht entre en vigueur le 1er janvier 2026 et expire le 31\nte zijn op 31 december 2026."}],"actor":{"text":"PC 124 employer with establishment units in the Brussels-Capital Region (regime to be determined at company level). The amending agreement also applies to agency workers placed with such an undertaking and to the agency that places them (art. 1); for the allowance for the 2026 rest days that differ between regimes A and B, the Constructiv management committee sets the application rules for special cases, including agency workers (art. 5, § 5 of the 2022 agreement, added by art. 6).","evidenceIds":["e1","e2","e3","e13","e17","e18"]},"action":{"text":"Determines whether regime A or B applies to the 2026 rest days and informs Constructiv of the agreement or decision.","evidenceIds":["e1","e2","e3","e12"]},"conditions":[{"text":"With a union delegation: joint written agreement with the delegation by 1 December 2025.","evidenceIds":["e4","e5","e6"]},{"text":"Without a union delegation, or failing agreement with it: the employer decides before 15 December 2025 and posts a notice of the decision in the company premises before that date.","evidenceIds":["e7","e8","e9","e10","e11"]}],"timing":[{"text":"Deadlines: 1 December 2025 (union agreement); 15 December 2025 (employer decision and posting).","evidenceIds":["e6","e9"]},{"text":"Fixed-term CAO in force from 1 January 2026 to 31 December 2026.","evidenceIds":["e14","e15","e16"]}],"limitations":["Research package rq-8258f1c0c6c4911a49cc4a06e95a3413 (p-59b4db834bf4e76cc18fd38e, p-88fe8ae9543b0cd815d1dcf4).","The text gives no default regime for a Brussels employer that fails to decide, unlike the opt-out article 2/1 of the same agreement, under which the regime of art. 2 applies 'Bij gebrek aan akkoord of beslissing' (see lk-05eeba3d). This is a gap in one text, not a conflict between legal sources; the 2027 agreement repeats it (lk-29269499). Constructiv's guidance on the point was not searched. The gap is recorded in the open-question register as Q-3da18fd8-1110-4e3f-9ea7-eba0e267d95c: absent a legal instrument the default is unknown, and the company's administrator records the regime it applies as its own unvalidated value.","Covers only rest days for 2026 (amendment of the CAO of 10 February 2022 on reduction of working time, 172954/CO/124). Rest days for 2027-2028 are governed by the separate CAO of 2 July 2026 (archived as pc124-cao-2026-07-02-rest-days), not read here.","Sectoral collective agreement (CAO) of Joint Committee 124 as deposited and registered; it is not legislation. The CAO of 28 October 2025 (196413/CO/124) was declared generally binding by royal decree of 5 March 2026 (archived as pc124-rest-days-cao-binding-2026-03-05, Official Gazette 17 March 2026), whose annex reproduces the agreement. Evidence quotes come from the deposited copy, not from the Gazette text; the date from which the generally binding effect runs was not analysed.","The archived PDF is a two-column Dutch/French text extracted line by line; evidence quotes are short fragments of the Dutch column on one extracted line and keep OCR errors exactly as extracted (for example 'Artil<el', 'l' for '1', 'S' for '5'). Check the original PDF visually before relying on numbers.","LR5 improvement 2026-12-11: added the coverage of agency workers and the placing agency (art. 1) to the actor and linked open question Q-3da18fd8-1110-4e3f-9ea7-eba0e267d95c.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e19"],"note":"Art. 7: the amending agreement takes effect on 1 January 2026. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e19"],"note":"Exclusive. Art. 7: the amending agreement ceases to have effect on 31 December 2026."},"verifiedOn":"2026-12-24"}}
```

## lk-6453bebd-f0ea-4ab2-8872-f51bf7e30a8f

- inputSha256: `be53252cbf379477ad85f0c8e7808b7ce867b1474fe02c79ccdb4ba0c3e45325`
- dependencyDigests: `{}`
- passages: pc124-cao-2023-06-26-training-employment/p-1ab6c7e8bd6c849da226292c (context), pc124-cao-2023-06-26-training-employment/p-305310cd15881806304c1f95 (cited), pc124-cao-2023-06-26-training-employment/p-50f4bc26d834f223de491dff (cited), pc124-cao-2023-06-26-training-employment/p-8501b18fc85e347f45b1ed25 (cited), pc124-cao-2023-06-26-training-employment/p-a4ed2c1628ee403dc0ba43cb (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-b5198522dfd29a11290768f2 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-2c100c88cccbc40878edc7d1 (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-5d5f9851b9e9c4b65444fe68 (context), pc124-cao-2023-06-26-training-employment/p-1cf8d2a2b908a6fecc3002d6 (context), pc124-cao-2023-06-26-training-employment/p-1f69a1b81527a627d3ce11ab (cited), pc124-cao-2023-06-26-training-employment/p-50c3905ee5bfae91ddbb233f (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-e18c42587ddaa2f9ade6ebe8 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-6e3e2857f626a447929f0a1b (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-c54ba54530c301a1630269e6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6453bebd-f0ea-4ab2-8872-f51bf7e30a8f","kind":"financial","title":"PC 124 training CAO 2023 art. 41: winter training at the employer's initiative; Constructiv refunds EUR 10 per hour, at most 160 hours per winter period","actor":{"text":"PC 124 employer that takes the initiative to use the winter-training scheme coordinated by Constructiv.","evidenceIds":["e1"]},"action":{"text":"May use the scheme without first exhausting its weekday-training rights; Constructiv refunds the employer a flat amount per hour of training actually followed at a structurally recognised centre.","evidenceIds":["e1","e2","e3","e4"]},"exceptions":[{"text":"If the centre provides the training free of charge, Constructiv pays the EUR 10 directly to the centre, which must submit the programme and cost structure in advance.","evidenceIds":["e6","e7"]}],"timing":[{"text":"Valid within the CAO's term, extended to 31 December 2026.","evidenceIds":["e8"]}],"quantities":[{"text":"EUR 10.00 per hour actually followed, maximum 160 hours per winter period.","evidenceIds":["e4","e5"]}],"limitations":["Research package rq-e0f8ed87fc5fc2c1b00b48a753350611 (batch P1-039).","Source is the deposited PC 124 collective agreement of 26 June 2023 on training and employment schemes (181689/CO/124) with the registry's erratum; a collective agreement, not legislation. The source title records a binding royal decree of 12 August 2024 that is not in the archived copy. Art. 82 § 1: fixed term 1 January 2023-31 December 2024, extended to 31 December 2026 by the agreements of 3 July 2025, 11 December 2025 and 5 February 2026 (made binding by royal decrees of 11 January 2026, 30 March 2026 and 27 August 2026 respectively, all archived; the agreement of 5 February 2026 also inserts art. 42/1 on monitoring of winter training); art. 1 and Title III chapter 1 (arts. 17-18) are indefinite (art. 82 § 2). What applies from 1 January 2027 is unknown. Financial interventions depend on the separate financing CAO and Constructiv's budget.","'Winter period' is not defined in the passages read. Art. 41 § 2 (cited) limits winter training to structurally recognised centres of the listed partners; the art. 40 § 3 route for other centres does not appear to apply.","Research proposition only (PROPOSED, review null), not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-305310cd15881806304c1f95","quote":"Artikel41. § 1. De werkgever die het initiatief Article 41. § 1er. L'employeur qui prend l'initiative"},{"id":"e2","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-305310cd15881806304c1f95","quote":"toepassen zonder te moeten wachten tot de régime sans attendre d'avoir épuisé le droit de"},{"id":"e3","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-50f4bc26d834f223de491dff","quote":"§ 2. De winteropleiding kan enkel worden § 2. La formation hivernale ne peut être organisée"},{"id":"e4","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-8501b18fc85e347f45b1ed25","quote":"betaalt aan de werkgever een forfaitair bedrag van compétent. Constructiv rembourse à l'employeur"},{"id":"e5","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-8501b18fc85e347f45b1ed25","quote":"met een maximum van 160 uur per winterperiode. formation effectivement suivie avec un maximum"},{"id":"e6","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-8501b18fc85e347f45b1ed25","quote":"gratis door het opleidingscentrum wordt organisée gratuitement par le centre de formation,"},{"id":"e7","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-8501b18fc85e347f45b1ed25","quote":"opleidingsprogramma en de kostenstructuur programme de la formation et la structure du coût."},{"id":"e8","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-2c100c88cccbc40878edc7d1","quote":"§ 3. De huidige overeenkomst verlengt de geldigheidsduur nogmaals tot 31 december 2026 van de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de organisatie van opleidings- en tewerkstellingsstelsels (registratienummer : 181689/CO/124) en wijzigt deze overeenkomst."},{"id":"e9","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-1f69a1b81527a627d3ce11ab","quote":"bepaalde duur. Zij treedt in werking op 1 januari janvier 2023 et prend fin le 31 décembre 2024.\n2023 en verstrijkt op 31 december 2024."},{"id":"e10","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-6e3e2857f626a447929f0a1b","quote":"Zij treedt in werking op 1 januari 2023 en verstrijkt op 31 december 2026"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e9"],"note":"Art. 82, para. 1: the fixed-term parts of the agreement are in force from 1 January 2023. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e10"],"note":"Exclusive. Art. 82, para. 1, as replaced by the agreement of 5 February 2026: the fixed-term parts expire on 31 December 2026. The original end date was 31 December 2024."},"verifiedOn":"2026-12-24"}}
```

## lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07

- inputSha256: `6c62fc1d8ba552ff21d01c0794d457ff29e3138fb4a4adba83338e7d2717f93a`
- dependencyDigests: `{}`
- passages: pc124-cao-2023-06-26-training-employment/p-7c4916a697ae1524159d220e (context), pc124-cao-2023-06-26-training-employment/p-4896ce0289f032161d25194e (cited), pc124-cao-2023-06-26-training-employment/p-ce8d444012dc6704ab7a7acd (cited), pc124-cao-2023-06-26-training-employment/p-1674c477262a19cf2ed8a9d4 (context), pc124-cao-2023-06-26-training-employment/p-1cf8d2a2b908a6fecc3002d6 (context), pc124-cao-2023-06-26-training-employment/p-1f69a1b81527a627d3ce11ab (cited), pc124-cao-2023-06-26-training-employment/p-50c3905ee5bfae91ddbb233f (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-b36aa9abe8b2f8d01317d50b (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-0c8e2ed747542323c4706280 (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-3af220cdf5396c6fc0236d2c (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-29cb04cc16e9964cbf6c29ff (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-c2b02aba753f12e84d37f0ee (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-68b43383ad0fca03262c0083 (context), employment-contracts-act-1978/p-a851ebcda6c7c46f0e521e57 (context), employment-contracts-act-1978/p-038e741e60ed092ad4665868 (cited), employment-contracts-act-1978/p-a31121073cf382246b87969b (cited), employment-contracts-act-1978/p-94cb15ee6fa1a523e8d43bef (context), employment-contracts-act-1978/p-445f55e2ce3e3b5f034c665d (context), employment-contracts-act-1978/p-46aa00c0ca055ed8df1ce0d9 (cited), employment-contracts-act-1978/p-ce2dd41a05b3df89c035d6bb (context), collective-agreements-act-1968/p-3c6444b488166fbcc6140a58 (context), collective-agreements-act-1968/p-920f95048c6992602c4a3b16 (cited), collective-agreements-act-1968/p-2f84901b25f47bcff4ec264d (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-e18c42587ddaa2f9ade6ebe8 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-6e3e2857f626a447929f0a1b (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-c54ba54530c301a1630269e6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07","kind":"obligation","title":"PC 124: worker repays employer-paid competence certificate or VCA attestation cost on leaving within one year (CAO 26 June 2023 art. 59; limit by art. 22bis Employment Contracts Act unresolved)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-4896ce0289f032161d25194e","quote":"Artikel59. Indien de werkgever de kosten heeft"},{"id":"e2","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-4896ce0289f032161d25194e","quote":"betaald voor het behalen van een certificaat van"},{"id":"e3","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-4896ce0289f032161d25194e","quote":"verworven competenties of VCA-attest, dient de"},{"id":"e4","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-4896ce0289f032161d25194e","quote":"arbeider deze kosten terug te betalen indien hij"},{"id":"e5","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-4896ce0289f032161d25194e","quote":"tijdens het jaar na het behalen van het certificaat of"},{"id":"e6","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-4896ce0289f032161d25194e","quote":"attest de onderneming vrijwillig verlaat of ontslagen"},{"id":"e7","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-4896ce0289f032161d25194e","quote":"wordt wegens dringende redenen."},{"id":"e8","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-ce8d444012dc6704ab7a7acd","quote":"Artikel 60. Op het ogenblik dat de arbeider een"},{"id":"e9","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-1f69a1b81527a627d3ce11ab","quote":"2023 en verstrijkt op 31 december 2024."},{"id":"e10","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-0c8e2ed747542323c4706280","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage"},{"id":"e11","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-c2b02aba753f12e84d37f0ee","quote":"dient de arbeider deze kosten terug te betalen indien hij tijdens het jaar"},{"id":"e12","sourceId":"employment-contracts-act-1978","passageId":"p-038e741e60ed092ad4665868","quote":"Onder scholingsbeding wordt verstaan het beding waarbij de werknemer, die gedurende de uitvoering van zijn arbeidsovereenkomst een vorming volgt op kosten van de werkgever, zich ertoe verbindt om aan deze laatste een gedeelte van de vormingskosten terug te betalen ingeval hij de onderneming verlaat voor het einde van de overeengekomen periode."},{"id":"e13","sourceId":"employment-contracts-act-1978","passageId":"p-038e741e60ed092ad4665868","quote":"Op straffe van nietigheid moet het beding schriftelijk worden vastgesteld, voor elke werknemer afzonderlijk ten laatste op het moment waarop de door het betrokken beding beoogde vorming een aanvang neemt."},{"id":"e14","sourceId":"employment-contracts-act-1978","passageId":"p-038e741e60ed092ad4665868","quote":"Het kan enkel worden bepaald in het kader van een arbeidsovereenkomst gesloten voor onbepaalde duur."},{"id":"e15","sourceId":"employment-contracts-act-1978","passageId":"p-a31121073cf382246b87969b","quote":"- 80 % van de vormingskost ingeval van vertrek van de werknemer voor 1/3 van de overeengekomen periode;"},{"id":"e16","sourceId":"employment-contracts-act-1978","passageId":"p-a31121073cf382246b87969b","quote":"In elk geval mag dit bedrag nooit meer dan 30 % van het jaarlijks loon van de werknemer bedragen."},{"id":"e17","sourceId":"employment-contracts-act-1978","passageId":"p-46aa00c0ca055ed8df1ce0d9","quote":"Alle met de bepalingen van deze wet en van haar uitvoeringsbesluiten strijdige bedingen zijn nietig voor zover zij ertoe strekken de rechten van de werknemer in te korten of zijn verplichtingen te verzwaren."},{"id":"e18","sourceId":"collective-agreements-act-1968","passageId":"p-920f95048c6992602c4a3b16","quote":"1. de dwingende bepalingen van de wet;"},{"id":"e19","sourceId":"collective-agreements-act-1968","passageId":"p-920f95048c6992602c4a3b16","quote":"2. de algemeen verbindend verklaarde collectieve arbeidsovereenkomsten in volgende orde :"},{"id":"e20","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-1f69a1b81527a627d3ce11ab","quote":"bepaalde duur. Zij treedt in werking op 1 januari janvier 2023 et prend fin le 31 décembre 2024.\n2023 en verstrijkt op 31 december 2024."},{"id":"e21","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-6e3e2857f626a447929f0a1b","quote":"Zij treedt in werking op 1 januari 2023 en verstrijkt op 31 december 2026"}],"actor":{"text":"PC 124 worker for whom the employer paid the cost of obtaining a certificate of acquired competences or a VCA attestation.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Must, under art. 59 of the generally binding CAO, repay that cost to the employer. Whether this full repayment can be enforced where the mandatory training-clause rules of art. 22bis of the Employment Contracts Act are not met is unknown (see exceptions); it is a possible claim for the company to check with its advisor, not a computed amount owed or a deduction.","evidenceIds":["e4","e10","e11"]},"conditions":[{"text":"The worker voluntarily leaves the company, or is dismissed for serious cause (dringende redenen), during the year after obtaining the certificate or attestation.","evidenceIds":["e5","e6","e7"]}],"exceptions":[{"text":"Possible limit, not settled by the archived texts: art. 22bis of the Employment Contracts Act of 3 July 1978 defines a training clause (scholingsbeding) as the worker's undertaking to repay part of employer-paid training costs if he leaves before the agreed period, and requires, on pain of nullity, an individual written clause made at the latest when the training starts, only in an open-ended contract, with repayment capped degressively at 80/50/20 % of the cost and never above 30 % of annual pay (§ 4 also deems the clause non-existent below an indexed pay threshold, for training required by law and for training under 80 hours or below a value threshold). Clauses contrary to that Act are void insofar as they increase the worker's obligations (art. 6), and mandatory statute ranks above a generally binding sectoral CAO (art. 51 of the Act of 5 December 1968). Art. 59 requires repayment of the whole cost without those conditions. Whether art. 59 is a training clause within art. 22bis, and so whether the repayment is enforceable in full, limited or not at all, is unknown. Art. 60 of the same CAO separately allows a training clause under art. 22bis to be added to the contract when the worker follows training.","evidenceIds":["e12","e13","e14","e15","e16","e17","e18","e19","e8"]}],"timing":[{"text":"Repayment window: the year following the date the certificate or attestation was obtained; agreement period from 1 January 2023, originally to 31 December 2024 and extended to 31 December 2026 by later agreements (see limitations).","evidenceIds":["e5","e9"]}],"limitations":["Research package rq-b6c5cf0701ddeb8b5e3efb36124ab91a. Index label \"Art. 48 § 2\" is mechanical; the passage contains the end of art. 58 (Constructiv evaluation report, institutional) and art. 59.","CAO of 26 June 2023 (181689/CO/124): art. 82 § 1 originally set a fixed term from 1 January 2023 to 31 December 2024, except art. 1 and Title III chapter 1, which are open-ended (art. 82 § 2). Art. 82 § 1 was then replaced three times, each time keeping the start of 1 January 2023: end date 31 December 2025 (CAO of 3 July 2025, 194542/CO/124, in force 1 January 2025), 31 March 2026 (CAO of 11 December 2025, 197114/CO/124) and 31 December 2026 (CAO of 5 February 2026, 198497/CO/124, which otherwise only adds art. 42/1 on monitoring of winter training). These three agreements were read in the Gazette texts of the royal decrees declaring them generally binding (archived as pc124-extension-cao-2025-07-03-binding-2026-01-11, pc124-extension-cao-2025-12-11-binding-2026-03-30 and pc124-training-extension-cao-2026-02-05-binding-2026-08-27); they do not change the article cited here. The provision therefore runs to 31 December 2026; any extension beyond that date was not found in the repository (research date 8 December 2026).","Sectoral collective agreement (CAO) of Joint Committee 124 (181689/CO/124); it is not legislation. The CAO of 26 June 2023 was declared generally binding by royal decree of 12 August 2024 (archived as pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12, Gazette 27 August 2024, art. 1), whose annexed text reproduces art. 59 unchanged; the three extension agreements are also generally binding (royal decrees of 11 January 2026, 30 March 2026 and 27 August 2026, archived).","The archived PDF is a two-column Dutch/French text extracted line by line; evidence quotes are short fragments of the Dutch column on one extracted line and keep OCR errors exactly as extracted (for example 'Artil<el', 'l' for '1', 'S' for '5'). Check the original PDF visually before relying on numbers.","Whether the employer may set off this amount against final pay is governed by the Wage Protection Act of 12 April 1965 (art. 23 limits on deductions), which was not checked; Flie should at most flag the repayment, not deduct automatically.","LR5 improvement 2026-12-15: corrected the CURRENCY note: the royal decree of 12 August 2024 declaring the CAO generally binding is archived and was read (art. 1 and annexed art. 59); evidence e10-e11 added.","LR5 improvement 2026-12-15: replaced the art. 60 'exception' (not an exception) with the unresolved relation between art. 59 and the mandatory conditions of art. 22bis of the Employment Contracts Act (with arts. 6 of that Act and 51 of the Act of 5 December 1968), qualified the action and title accordingly; evidence e12-e19 added. The relation was not analysed against case law or doctrine, which were not archived. This possible conflict between sources is not yet recorded in the open-question register; it should be recorded there with both readings (art. 59 enforceable in full; art. 59 limited or void under art. 22bis) and the company decides the reading it applies with its advisor. Flie should at most flag a possible repayment, never compute an amount owed or deduct it.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e20"],"note":"Art. 82, para. 1: the fixed-term parts of the agreement are in force from 1 January 2023. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e21"],"note":"Exclusive. Art. 82, para. 1, as replaced by the agreement of 5 February 2026: the fixed-term parts expire on 31 December 2026. The original end date was 31 December 2024."},"verifiedOn":"2026-12-24"}}
```

## lk-7e43de17-2561-432b-b438-a77f016a5a3d

- inputSha256: `20bac11fa12ba4718a7e95200c98de586e56cab6aa38a404ebd7ab09433e7d40`
- dependencyDigests: `{}`
- passages: pc124-cao-2023-06-26-training-employment/p-9fb7d284a495a802198491a8 (context), pc124-cao-2023-06-26-training-employment/p-eef3771984463551c03ab672 (cited), pc124-cao-2023-06-26-training-employment/p-69fe3e9e0e4319bac229fec4 (context), pc124-cao-2023-06-26-training-employment/p-7e4ca40d36f39d802880912a (cited), pc124-cao-2023-06-26-training-employment/p-2ebe6be4272acfa6802767ea (context), pc124-cao-2023-06-26-training-employment/p-dfb4f4878b6e00b444138bc1 (context), pc124-cao-2023-06-26-training-employment/p-17881dc80a0a02a7e6d4c7a5 (cited), pc124-cao-2023-06-26-training-employment/p-06f7b443cc2fdffdc8cd18b7 (cited), pc124-cao-2023-06-26-training-employment/p-53ed9a995914087194b61d69 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-b5198522dfd29a11290768f2 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-2c100c88cccbc40878edc7d1 (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-5d5f9851b9e9c4b65444fe68 (context), pc124-cao-2023-06-26-training-employment/p-1cf8d2a2b908a6fecc3002d6 (context), pc124-cao-2023-06-26-training-employment/p-1f69a1b81527a627d3ce11ab (cited), pc124-cao-2023-06-26-training-employment/p-50c3905ee5bfae91ddbb233f (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-e18c42587ddaa2f9ade6ebe8 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-6e3e2857f626a447929f0a1b (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-c54ba54530c301a1630269e6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7e43de17-2561-432b-b438-a77f016a5a3d","kind":"obligation","title":"PC 124 training CAO 2023 arts. 29-30 and 32: digital training qualifies for sector support only from a structurally recognised centre with suitable equipment, qualified trainers and Constructiv-recognised modules","actor":{"text":"Training centre providing digital training to PC 124 companies, and the company seeking sector support.","evidenceIds":["e1","e2"]},"action":{"text":"Sector support requires delivery by a centre with structural sector recognition (art. 40 § 1) that has digital equipment and facilities meeting Constructiv's quality requirements; the centre ensures trainers have the content and pedagogical competences adapted to digital delivery (art. 30 § 2); the modules must be recognised by Constructiv (art. 32).","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"conditions":[{"text":"Training costs are borne by the company and the worker keeps normal pay for digital training hours (art. 33 § 1, context).","evidenceIds":["e7"]}],"timing":[{"text":"Valid within the CAO's term, extended to 31 December 2026.","evidenceIds":["e8"]}],"limitations":["Research package rq-e0f8ed87fc5fc2c1b00b48a753350611 (batch P1-039).","Source is the deposited PC 124 collective agreement of 26 June 2023 on training and employment schemes (181689/CO/124) with the registry's erratum; a collective agreement, not legislation. The source title records a binding royal decree of 12 August 2024 that is not in the archived copy. Art. 82 § 1: fixed term 1 January 2023-31 December 2024, extended to 31 December 2026 by the agreements of 3 July 2025, 11 December 2025 and 5 February 2026 (made binding by royal decrees of 11 January 2026, 30 March 2026 and 27 August 2026 respectively, all archived; the agreement of 5 February 2026 also inserts art. 42/1 on monitoring of winter training); art. 1 and Title III chapter 1 (arts. 17-18) are indefinite (art. 82 § 2). What applies from 1 January 2027 is unknown. Financial interventions depend on the separate financing CAO and Constructiv's budget.","Art. 30 § 1 (not cited) additionally requires the centre to give participants a short prior introduction to the digital platform; other paragraphs of art. 30 were not reviewed.","Research proposition only (PROPOSED, review null), not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-eef3771984463551c03ab672","quote":"Artikel 29. Een digitale opleiding komt slechts voor Article 29. Pour qu'une formation digitale ouvre le"},{"id":"e2","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-eef3771984463551c03ab672","quote":"wordt verstrekt door een centrum dat beschikt over assurée par un centre qui dispose d'un agrément"},{"id":"e3","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-eef3771984463551c03ab672","quote":"Het opleidingscentrum beschikt over de nodige Le centre de formation dispose de l'équipement"},{"id":"e4","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-7e4ca40d36f39d802880912a","quote":"§ 2. Het opleidingscentrum moet ervoor zorgen dat § 2. Le centre de formation s'assure que le"},{"id":"e5","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-17881dc80a0a02a7e6d4c7a5","quote":"Artikel 32. De digitale opleidingsmodules moeten Article 32. Les modules de formations digitales"},{"id":"e6","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-17881dc80a0a02a7e6d4c7a5","quote":"door Constructiv worden erkend. Daartoe gaat devront être reconnus par Constructiv. A cette fin,"},{"id":"e7","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-06f7b443cc2fdffdc8cd18b7","quote":"Artikel 33. § 1. De kosten van de opleiding vallen Article 33. § 1er• Le coût de la formation est à"},{"id":"e8","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-2c100c88cccbc40878edc7d1","quote":"§ 3. De huidige overeenkomst verlengt de geldigheidsduur nogmaals tot 31 december 2026 van de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de organisatie van opleidings- en tewerkstellingsstelsels (registratienummer : 181689/CO/124) en wijzigt deze overeenkomst."},{"id":"e9","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-1f69a1b81527a627d3ce11ab","quote":"bepaalde duur. Zij treedt in werking op 1 januari janvier 2023 et prend fin le 31 décembre 2024.\n2023 en verstrijkt op 31 december 2024."},{"id":"e10","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-6e3e2857f626a447929f0a1b","quote":"Zij treedt in werking op 1 januari 2023 en verstrijkt op 31 december 2026"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e9"],"note":"Art. 82, para. 1: the fixed-term parts of the agreement are in force from 1 January 2023. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e10"],"note":"Exclusive. Art. 82, para. 1, as replaced by the agreement of 5 February 2026: the fixed-term parts expire on 31 December 2026. The original end date was 31 December 2024."},"verifiedOn":"2026-12-24"}}
```

## lk-88086299-df3e-4dad-bac4-7b5dd048826b

- inputSha256: `1896e4040fe924b091b251477521b288b32f4f4d2ef0bca4b5fbdc6eb4f606de`
- dependencyDigests: `{}`
- passages: pc124-cao-2023-06-26-training-employment/p-44f849a4699c3a027341e84f (context), pc124-cao-2023-06-26-training-employment/p-8753e065b64a9ad6903795aa (cited), pc124-cao-2023-06-26-training-employment/p-39e341f6ed237686f61fb2bb (cited), pc124-cao-2023-06-26-training-employment/p-a0cf04c5a4c5e83d7d9be0f2 (context), pc124-cao-2023-06-26-training-employment/p-f7fc84102933a3948a1111c5 (cited), pc124-cao-2023-06-26-training-employment/p-c35714797f77995720b5c52e (context), pc124-cao-2023-06-26-training-employment/p-1674c477262a19cf2ed8a9d4 (context), pc124-cao-2023-06-26-training-employment/p-d57322cd80af73a590db0f59 (cited), pc124-cao-2023-06-26-training-employment/p-555e421c80be5b00d277b00b (context), pc124-cao-2023-06-26-training-employment/p-d1d1d62079cd7d9b69906056 (cited), pc124-cao-2023-06-26-training-employment/p-780f33dd47da25458de9aefa (context), pc124-cao-2023-06-26-training-employment/p-1cf8d2a2b908a6fecc3002d6 (context), pc124-cao-2023-06-26-training-employment/p-1f69a1b81527a627d3ce11ab (cited), pc124-cao-2023-06-26-training-employment/p-50c3905ee5bfae91ddbb233f (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-e18c42587ddaa2f9ade6ebe8 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-6e3e2857f626a447929f0a1b (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-c54ba54530c301a1630269e6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-88086299-df3e-4dad-bac4-7b5dd048826b","kind":"exception","title":"PC 124: sectoral weekday-training and paid-educational-leave benefits not cumulable with sectoral employment or training premiums (CAO 26 June 2023 art. 62 § 3)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-8753e065b64a9ad6903795aa","quote":"tussenkomst in de kosten van de weekdagopleiding"},{"id":"e2","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-39e341f6ed237686f61fb2bb","quote":"gelijk aan € 25 per effectief gevolgd opleidingsuur."},{"id":"e3","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-f7fc84102933a3948a1111c5","quote":"Artikel 39. § 1. Onder voorbehoud van"},{"id":"e4","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-d57322cd80af73a590db0f59","quote":"arbeidsovereenkomst regelt de toekenning van te-"},{"id":"e5","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-d1d1d62079cd7d9b69906056","quote":"§ 3. De bij artikels 38 en 39 van deze overeenkomst"},{"id":"e6","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-d1d1d62079cd7d9b69906056","quote":"bedoelde voordelen mogen niet worden"},{"id":"e7","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-d1d1d62079cd7d9b69906056","quote":"gecumuleerd met de premies die werden"},{"id":"e8","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-d1d1d62079cd7d9b69906056","quote":"vastgesteld bij de bij § 1 bedoelde collectieve ar-"},{"id":"e9","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-1f69a1b81527a627d3ce11ab","quote":"2023 en verstrijkt op 31 december 2024."},{"id":"e10","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-1f69a1b81527a627d3ce11ab","quote":"bepaalde duur. Zij treedt in werking op 1 januari janvier 2023 et prend fin le 31 décembre 2024.\n2023 en verstrijkt op 31 december 2024."},{"id":"e11","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-6e3e2857f626a447929f0a1b","quote":"Zij treedt in werking op 1 januari 2023 en verstrijkt op 31 december 2026"}],"actor":{"text":"PC 124 employer using the sectoral weekday-training intervention (art. 38) or the paid-educational-leave recognition and reimbursement-subrogation scheme (art. 39).","evidenceIds":["e1","e3"]},"action":{"text":"May not combine those art. 38/39 benefits with the employment or training premiums set by the separate CAO referred to in art. 62 § 1.","evidenceIds":["e4","e5","e6","e7","e8"]},"conditions":[{"text":"Art. 38 benefit: flat sectoral intervention, EUR 25 per training hour actually followed when the paid-educational-leave minimum duration is not reached.","evidenceIds":["e1","e2"]}],"timing":[{"text":"Agreement period from 1 January 2023; fixed-term parts originally to 31 December 2024, extended to 31 December 2026 by later agreements (see limitations).","evidenceIds":["e9"]}],"quantities":[{"text":"EUR 25 per effectively followed training hour (art. 38 § 2), within Constructiv budget limits.","evidenceIds":["e2"]}],"limitations":["Research package rq-b6c5cf0701ddeb8b5e3efb36124ab91a. The separate CAO on employment or training premiums (art. 62 § 1) is not identified in the text and was not read.","CAO of 26 June 2023 (181689/CO/124): art. 82 § 1 originally set a fixed term from 1 January 2023 to 31 December 2024, except art. 1 and Title III chapter 1, which are open-ended (art. 82 § 2). Art. 82 § 1 was then replaced three times, each time keeping the start of 1 January 2023: end date 31 December 2025 (CAO of 3 July 2025, 194542/CO/124, in force 1 January 2025), 31 March 2026 (CAO of 11 December 2025, 197114/CO/124) and 31 December 2026 (CAO of 5 February 2026, 198497/CO/124, which otherwise only adds art. 42/1 on monitoring of winter training). These three agreements were read in the Gazette texts of the royal decrees declaring them generally binding (archived as pc124-extension-cao-2025-07-03-binding-2026-01-11, pc124-extension-cao-2025-12-11-binding-2026-03-30 and pc124-training-extension-cao-2026-02-05-binding-2026-08-27); they do not change the article cited here. The provision therefore runs to 31 December 2026; any extension beyond that date was not found in the repository (research date 8 December 2026).","Sectoral collective agreement (CAO) of Joint Committee 124 as deposited and registered; it is not legislation. For the CAO of 26 June 2023 itself the repository source title records a binding royal decree of 12 August 2024 that is not archived, so its generally binding status was not verified from a Gazette text; the three extension agreements are generally binding (royal decrees of 11 January 2026, 30 March 2026 and 27 August 2026, archived).","The archived PDF is a two-column Dutch/French text extracted line by line; evidence quotes are short fragments of the Dutch column on one extracted line and keep OCR errors exactly as extracted (for example 'Artil<el', 'l' for '1', 'S' for '5'). Check the original PDF visually before relying on numbers.","Relevant only if Flie tracks training subsidies; it creates no payroll obligation.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e10"],"note":"Art. 82, para. 1: the fixed-term parts of the agreement are in force from 1 January 2023. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e11"],"note":"Exclusive. Art. 82, para. 1, as replaced by the agreement of 5 February 2026: the fixed-term parts expire on 31 December 2026. The original end date was 31 December 2024."},"verifiedOn":"2026-12-24"}}
```

## lk-91adaa61-07cf-4029-bf50-627f393d7fb1

- inputSha256: `840e2326c1e8be05b884ed5ee678cd7793eb20d79cc3f293a4457785a04b7810`
- dependencyDigests: `{}`
- passages: pc124-cao-2022-02-10-rest-days/p-fb1097c0c76ef58b59118a57 (context), pc124-cao-2022-02-10-rest-days/p-8b26ccb2af59379de39b8cf6 (cited), pc124-cao-2022-02-10-rest-days/p-6ddbba8c9dcac8203a633a84 (context), pc124-cao-2022-02-10-rest-days/p-5d59cb5de6df8a6254eb1877 (context), pc124-cao-2022-02-10-rest-days/p-a798e20fd2ec14b4e5764a0f (cited), pc124-cao-2022-02-10-rest-days/p-2f66355efddd9498a0c17cc4 (context), pc124-cao-2022-02-10-rest-days/p-a30b534b88d30c600c4ab9a5 (context), pc124-cao-2022-02-10-rest-days/p-3fa9430cf8d5eb6e09a6ade9 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-91adaa61-07cf-4029-bf50-627f393d7fb1","kind":"financial","title":"PC 124 rest days 2023-2026 (CAO 10 February 2022 art. 5 § 3): allowance for rest days after the contract ends for workers dismissed within 60 days before the main period","actor":{"text":"PC 124 blue-collar worker dismissed (other than for serious cause) by a PC 124 employer in the 60 days before the start of the main rest-day period and still fully unemployed when it starts.","evidenceIds":["e3","e4","e5"]},"action":{"text":"Is entitled to the rest-day allowance (unemployment benefit plus Constructiv's supplementary allowance, art. 5 § 1, charged to Constructiv) for certain rest days outside the contract.","evidenceIds":["e1","e2","e3"]},"timing":[{"text":"From the first rest day of the main period up to and including the last rest day granted for the calendar year in which the contract ended; the main period starts on 26 December 2023, 23 December 2024, 22 December 2025 and 21 December 2026.","evidenceIds":["e6","e7"]}],"limitations":["Research package rq-89d488793b475d296b4331426c277598 (batch P1-039).","Source is the deposited PC 124 collective agreement of 10 February 2022 on reduction of working time (172954/CO/124), not legislation. It was declared generally binding by royal decree of 8 January 2023 (archived as pc124-rest-days-cao-binding-2023-01-08, Official Gazette 30 March 2023; not re-read here). Art. 15: fixed term from 1 January 2023 to 31 December 2026. The 2026 rest days were replaced by the agreement of 28 October 2025 (196413/CO/124; regimes A and B); rest days 2027-2028 are governed by a new agreement of 2 July 2026 (200903/CO/124). From 2027 this agreement no longer applies.","Art. 5 §§ 1-2 (context, not assigned) set the general allowance; the allowance is paid by the unions and the employers' office, not by the employer. The 2025 amendment added § 5 on special cases for 2026 (regime A/B), not covered here.","LR5 improvement 2026-12-10: the 2026 main-period start was checked against the later texts. The agreement of 28 October 2025 (pc124-cao-2025-10-28-rest-days-2026, 196413/CO/124, arts. 3 and 6, passages p-dad0d0d609ca2e400bb7eab3, p-055670c3c6fffe4e4de0a93b, p-0219c10de99ece440716d7c0) replaced only the 2026 day list of art. 2 (regime A or B, year-end days 28 to 31 December 2026 in both) and added art. 5, § 5; it left art. 5, § 3 and its 21 December 2026 start unchanged. That start falls on the first year-end rest day of the royal decree of 19 December 2025 (pc124-rest-days-royal-decree-2025-12-19, p-3d7cc53f22a05f2740c3ed79: 21 to 24 December 2026), and art. 8 still suspends notice from 21 to 31 December 2026; the original 2022 text likewise started the main period before the first art. 2 day in 2025 (22 December, art. 2 days from 23 December). The text therefore shows no conflict in the start date. Which of the 21 to 31 December 2026 days are paid under § 3 (only art. 2 days or also royal-decree days), and how the management committee applies § 5 to these workers, is not stated in the texts read and stays unknown.","Research proposition only (PROPOSED, review null), not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-8b26ccb2af59379de39b8cf6","quote":"Artikel 5. § 1. De in artikel 2 bedoelde rustdagen Article 5. § 1. Les jours de repos visés à l'article 2"},{"id":"e2","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-8b26ccb2af59379de39b8cf6","quote":"werkloosheidsuitkering, vermeerderd met de augmentée de l'allocation complémentaire de"},{"id":"e3","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-a798e20fd2ec14b4e5764a0f","quote":"§ 3. In afwijking op § 2, heeft een arbeider recht op § 3. Par dérogation au § 2, un ouvrier a droit à une"},{"id":"e4","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-a798e20fd2ec14b4e5764a0f","quote":"komst, op voorwaarde dat hij ontslagen is, behalve condition qu'il ait été licencié, sauf pour motif grave,"},{"id":"e5","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-a798e20fd2ec14b4e5764a0f","quote":"voorafgaand aan het begin van de hoofdperiode en soit encore en chômage complet au début de la"},{"id":"e6","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-a798e20fd2ec14b4e5764a0f","quote":"Het recht op een vergoeding in toepassing van vorig Le droit à une indemnité en application de l'alinéa"},{"id":"e7","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-a798e20fd2ec14b4e5764a0f","quote":"een aanvang op 26 december 2023 in 2023, op 23 débute le 26 décembre 2023 en 2023, le 23"},{"id":"e8","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-3fa9430cf8d5eb6e09a6ade9","quote":"bepaalde duur. Ze treedt in werking op 1 januari déterminée. Elle entre en vigueur le 1er janvier 2023\n2023 en verstrijkt op 31 december 2026."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e8"],"note":"Art. 15: the agreement is in force from 1 January 2023. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e8"],"note":"Exclusive. Art. 15: the agreement expires on 31 December 2026."},"verifiedOn":"2026-12-24"}}
```

## lk-95942fdc-06ba-48f3-825e-056b16107724

- inputSha256: `e8bc793818933e1e905c869f77bdd7d9cb1c88c266bbbd55434226f8f57eabdc`
- dependencyDigests: `{}`
- passages: pc124-cao-2023-06-26-training-employment/p-177ed527e5742e84cee5e772 (context), pc124-cao-2023-06-26-training-employment/p-25e088715bef206eaaddba10 (cited), pc124-cao-2023-06-26-training-employment/p-e87364401f58e911993b397b (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-b5198522dfd29a11290768f2 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-2c100c88cccbc40878edc7d1 (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-5d5f9851b9e9c4b65444fe68 (context), pc124-cao-2023-06-26-training-employment/p-1cf8d2a2b908a6fecc3002d6 (context), pc124-cao-2023-06-26-training-employment/p-1f69a1b81527a627d3ce11ab (cited), pc124-cao-2023-06-26-training-employment/p-50c3905ee5bfae91ddbb233f (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-e18c42587ddaa2f9ade6ebe8 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-6e3e2857f626a447929f0a1b (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-c54ba54530c301a1630269e6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-95942fdc-06ba-48f3-825e-056b16107724","kind":"reference","title":"PC 124 training CAO 2023 art. 26: sector entrants without construction training must be able to follow a phased safety training developed by Constructiv","actor":{"text":"Blue-collar workers entering the construction sector without construction training.","evidenceIds":["e1","e2"]},"action":{"text":"Must be able to follow a safety training whose content is adapted to the function and the company and can be completed in phases; Constructiv develops these trainings.","evidenceIds":["e2","e3","e4"]},"timing":[{"text":"Valid within the CAO's term, extended to 31 December 2026.","evidenceIds":["e5"]}],"limitations":["Research package rq-38c75107f0dfff927c644994a98723b3 (batch P1-039).","Source is the deposited PC 124 collective agreement of 26 June 2023 on training and employment schemes (181689/CO/124) with the registry's erratum; a collective agreement, not legislation. The source title records a binding royal decree of 12 August 2024 that is not in the archived copy. Art. 82 § 1: fixed term 1 January 2023-31 December 2024, extended to 31 December 2026 by the agreements of 3 July 2025, 11 December 2025 and 5 February 2026 (the last made binding by royal decree of 27 August 2026, archived); art. 1 and Title III chapter 1 (arts. 17-18) are indefinite (art. 82 § 2). What applies from 1 January 2027 is unknown. Financial interventions depend on the separate financing CAO and Constructiv's budget.","Wording gives the worker an opportunity, not a stated employer duty; relation with the basic safety training deadline for sector entrants (CAO 12 May 2022 art. 8 as amended) not analysed.","Research proposition only, not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist.","Initial review: Dutch 'dienen een veiligheidsopleiding te kunnen volgen' and French 'doivent pouvoir suivre' state an opportunity with no named debtor. The Dutch 'voorziet in een gefaseerde invulling' is firmer than the French 'prévoir la possibilité d'être complété de manière échelonnée'; the record follows the French reading. 'Blue-collar' rests on the French 'ouvriers entrant dans le secteur' and the agreement's scope rather than on the Dutch 'sectorintreders' alone. What applies from 1 January 2027 is unknown and should be rechecked once a 2027 agreement is archived."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-25e088715bef206eaaddba10","quote":"Artikel 26. De sectorintreders zonder Article 26. Les ouvriers entrant dans le secteur"},{"id":"e2","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-25e088715bef206eaaddba10","quote":"bouwopleiding dienen een veiligheidsopleiding te sans formation en construction doivent pouvoir"},{"id":"e3","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-25e088715bef206eaaddba10","quote":"zijn aan de aard van de functie en van het bedrijf en ci doit être adapté à la nature de la fonction et de"},{"id":"e4","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-25e088715bef206eaaddba10","quote":"opleidingen worden ontwikkeld door Constructiv. de manière échelonnée. Ces formations sont"},{"id":"e5","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-2c100c88cccbc40878edc7d1","quote":"§ 3. De huidige overeenkomst verlengt de geldigheidsduur nogmaals tot 31 december 2026 van de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de organisatie van opleidings- en tewerkstellingsstelsels (registratienummer : 181689/CO/124) en wijzigt deze overeenkomst."},{"id":"e6","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-1f69a1b81527a627d3ce11ab","quote":"bepaalde duur. Zij treedt in werking op 1 januari janvier 2023 et prend fin le 31 décembre 2024.\n2023 en verstrijkt op 31 december 2024."},{"id":"e7","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-6e3e2857f626a447929f0a1b","quote":"Zij treedt in werking op 1 januari 2023 en verstrijkt op 31 december 2026"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e6"],"note":"Art. 82, para. 1: the fixed-term parts of the agreement are in force from 1 January 2023. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e7"],"note":"Exclusive. Art. 82, para. 1, as replaced by the agreement of 5 February 2026: the fixed-term parts expire on 31 December 2026. The original end date was 31 December 2024."},"verifiedOn":"2026-12-24"}}
```

## lk-980b24a1-2a8e-4202-8cee-cfe65f348610

- inputSha256: `a6ed10d4cfa65b6a861d4379c4e9608cdcd3825b2b895657d206bfcddedb0cb6`
- dependencyDigests: `{}`
- passages: pc124-cao-2023-06-26-training-employment/p-3550d1190688d5db423e9fb8 (context), pc124-cao-2023-06-26-training-employment/p-a4e8b006b9176edf44b0bbd6 (cited), pc124-cao-2023-06-26-training-employment/p-40f80d4047e43b653c037575 (cited), pc124-cao-2023-06-26-training-employment/p-2a3b4cb9c00da0c05eb9edbe (context), pc124-cao-2023-06-26-training-employment/p-9e70c505d1ebf27a9aeb4366 (cited), pc124-cao-2023-06-26-training-employment/p-56375bf9e2c1c74657e012ea (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-b5198522dfd29a11290768f2 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-2c100c88cccbc40878edc7d1 (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-5d5f9851b9e9c4b65444fe68 (context), pc124-cao-2023-06-26-training-employment/p-1cf8d2a2b908a6fecc3002d6 (context), pc124-cao-2023-06-26-training-employment/p-1f69a1b81527a627d3ce11ab (cited), pc124-cao-2023-06-26-training-employment/p-50c3905ee5bfae91ddbb233f (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-e18c42587ddaa2f9ade6ebe8 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-6e3e2857f626a447929f0a1b (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-c54ba54530c301a1630269e6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-980b24a1-2a8e-4202-8cee-cfe65f348610","kind":"obligation","title":"PC 124 training CAO 2023 art. 48: mentor's training duty; employer keeps mentor at the same workplace and replaces a mentor absent more than six continuous weeks, informing Constructiv","actor":{"text":"Master-mentor and PC 124 employer in a master-mentor trajectory.","evidenceIds":["e1","e3"]},"action":{"text":"The mentor must take all necessary initiatives for the practical and theoretical training of the worker; the employer ensures the mentor works at the same workplace as that worker.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"The employer must replace a mentor absent from the company for a continuous period of more than six weeks and inform Constructiv (Dutch text as corrected by the registry erratum).","evidenceIds":["e4","e5","e6","e7"]}],"timing":[{"text":"Valid within the CAO's term, extended to 31 December 2026.","evidenceIds":["e8"]}],"limitations":["Research package rq-e0f8ed87fc5fc2c1b00b48a753350611 (batch P1-039).","Source is the deposited PC 124 collective agreement of 26 June 2023 on training and employment schemes (181689/CO/124) with the registry's erratum; a collective agreement, not legislation. The source title records a binding royal decree of 12 August 2024 that is not in the archived copy. Art. 82 § 1: fixed term 1 January 2023-31 December 2024, extended to 31 December 2026 by the agreements of 3 July 2025, 11 December 2025 and 5 February 2026 (the last made binding by royal decree of 27 August 2026, archived); art. 1 and Title III chapter 1 (arts. 17-18) are indefinite (art. 82 § 2). What applies from 1 January 2027 is unknown. Financial interventions depend on the separate financing CAO and Constructiv's budget.","No deadline is stated for the replacement or the notice to Constructiv.","Research proposition only (PROPOSED, review null), not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-a4e8b006b9176edf44b0bbd6","quote":"Artikel 48. § 1. De meester-mentor is verplicht alle Article 48. § 1er• Le maître-mentor est tenu de"},{"id":"e2","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-a4e8b006b9176edf44b0bbd6","quote":"praktische en theoretische opleiding van de formation pratique et théorique de l'ouvrier dont il"},{"id":"e3","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-40f80d4047e43b653c037575","quote":"§ 2. De werkgever ziet erop toe dat de meester- § 2. L'employeur veille à ce que le maître-mentor"},{"id":"e4","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-40f80d4047e43b653c037575","quote":"De werkgever moet de meester-mentor die remplacer le maître-mentor qui est absent de"},{"id":"e5","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-40f80d4047e43b653c037575","quote":"gedurende een aaneengesloten periode van\"zes l'entreprise pendant une période continue de plus"},{"id":"e6","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-40f80d4047e43b653c037575","quote":"weken afwezig is, vervangen en Gonstructiv erover de 6 semaines et d'en informer Gonstructiv."},{"id":"e7","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-9e70c505d1ebf27a9aeb4366","quote":"suit: « ... die gedurende een aaneengesloten peri- den: \" ... die gedurende een aaneengesloten pe-"},{"id":"e8","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-2c100c88cccbc40878edc7d1","quote":"§ 3. De huidige overeenkomst verlengt de geldigheidsduur nogmaals tot 31 december 2026 van de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de organisatie van opleidings- en tewerkstellingsstelsels (registratienummer : 181689/CO/124) en wijzigt deze overeenkomst."},{"id":"e9","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-1f69a1b81527a627d3ce11ab","quote":"bepaalde duur. Zij treedt in werking op 1 januari janvier 2023 et prend fin le 31 décembre 2024.\n2023 en verstrijkt op 31 december 2024."},{"id":"e10","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-6e3e2857f626a447929f0a1b","quote":"Zij treedt in werking op 1 januari 2023 en verstrijkt op 31 december 2026"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e9"],"note":"Art. 82, para. 1: the fixed-term parts of the agreement are in force from 1 January 2023. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e10"],"note":"Exclusive. Art. 82, para. 1, as replaced by the agreement of 5 February 2026: the fixed-term parts expire on 31 December 2026. The original end date was 31 December 2024."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### pc124-cao-2023-06-26-training-employment p-cf39f09ed427c49b601cdcd2 (context by lk-01d1e553-8c05-4534-b4a5-2415e51cf5a6)

```text
Artikel 11. Een aanmoedigingspremie van € 700 Article 11. Une prime d'encouragement de 700 €
wordt door Constructiv toegekend aan de jongere est octroyée par Constructiv au jeune qui, après
die met succes een door de gemeenschappen en avoir terminé avec succès une formation en
gewesten georganiseerde alternerende opleiding alternance d'une durée minimale d'1 an organisée
met een minimale duur van ten minste één jaar par les communautés et les régions qui a été
heeft voltooid, die door het in artikel 23 van de reconnue par le Comité de gestion prévu à l'article
statuten van Constructiv overeenkomstig artikel 23 des statuts de Constructiv conformément à
2, § 3 van deze overeenkomst bedoelde l'article 2, § 3 de cette convention, est embauché
Beheerscomité is erkend wordt aangeworven in een dans une entreprise visée à l'article t= de cette
onderneming bedoeld bij artikel 1 van deze convention dans le cadre d'une convention
overeenkomst in het kader van een d'emploi-tremplin construction (ETC) telle que
bouwingroeibaanovereenkomst (BIB), zoals définie par le Chapitre 5 de la CCT du 26 juin 2023
bepaald bij Hoofdstuk 5 van de cao van 26 juni 2023 relative à l'insertion durable, réinsertion et
over duurzame beroepsintegratie, herintegratie en formation professionnelle des groupes à risque.
opleiding van risicogroepen.
Wanneer aan deze voorwaarden is voldaan, wordt Lorsque ces conditions sont réunies, la prime est
de premie ten vroegste betaald aan het einde van payée au plus tôt à la fin du premier trimestre
het eerste kwartaal dat volgt op de aanwerving in suivant l'engagement dans le cadre d'un ETC.
het kader van een BIB.
```

### pc124-cao-2023-06-26-training-employment p-dde4b794acaa9f932734d747 (cited by lk-01d1e553-8c05-4534-b4a5-2415e51cf5a6)

```text
Artikel 12. § 1. Wanneer een door de Article 12. § 1 er. Lorsqu'une formation en
gemeenschappen en gewesten georganiseerde alternance organisée par les communautés et les
alternerende opleiding die door het in artikel 23 van régions et reconnue par le Comité de gestion prévu
Organisatie opleidings/tewerkstellingsstelsels - CAO - 26106/2023 - CCT - Organisation régimes formation/emploi -4
de statuten van Constructiv overeenkomstig artikel à l'article 23 des statuts de Constructiv
2, § 3 van deze overeenkomst bedoelde conformément à l'article 2, § 3 de cette convention
Beheerscomité is erkend, over een duurtijd van se déroule sur une durée de 2 ans, une prime
twee jaar wordt georganiseerd, dan wordt door d'encouragement de 400 € est octroyée par
Constructiveen aanmoedigingspremie van € 400 Constructiv au jeune qui a terminé avec succès sa
toegekend aan de jongere die met succes zijn première année pour autant qu'il soit toujours actif
eerste jaar heeft voltooid, op voorwaarde dat hij aan à la fin du premier trimestre de sa deuxième année
het einde van het eerste kwartaal van zijn tweede de formation.
opleidingsjaar nog actief is.
Wanneer aan deze voorwaarden is voldaan, wordt Lorsque ces conditions sont réunies, la prime est
de premie ten vroegste betaald de tweede maand payée au plus tôt le deuxième mois du premier
van het eerste trimester dat aansluit op het einde trimestre qui suit la première année de formation.
van het eerste opleidingsjaar.
```

### pc124-cao-2023-06-26-training-employment p-c56e65ae6cf9d2cbfbdb2c0a (context by lk-01d1e553-8c05-4534-b4a5-2415e51cf5a6)

```text
§ 2. Wanneer een jongere die met succes een § 2. Lorsqu'un jeune ayant terminé avec succès
alternerende opleiding heeft voltooid die voldoet une formation en alternance répondant aux
aan de voorwaarden bepaald bij § 1 van dit artikel conditions prévues par le § 1er de cet article est
wordt aangeworven in een onderneming bedoeld bij embauché dans une entreprise visée à l'article 1er
artikelivan deze overeenkomst in het kader van de cette convention dans le cadre d'une convention
een bouwingroeibaanovereenkomst (BIB), zoals d'emploi-tremplin construction (ETC), telle que
bepaald bij Hoofdstuk 5 van de cao van 26 juni 2023 définie par le Chapitre 5 de la CCT du 26 juin 2023,
wordt de aanmoedigingspremie bedoeld bij artikel la prime d'encouragement prévue par l'article 11 de
11 van deze overeenkomst hem door Constructiv cette convention lui est octroyée par Constructiv.
toegekend.
Wanneer aan deze voorwaarden is voldaan, wordt Lorsque ces conditions sont réunies, la prime est
de premie ten vroegste betaald aan het einde van payée au plus tôt à la fin du premier trimestre
het eerste kwartaal dat volgt op de aanwerving in suivant l'engagement dans le cadre d'un ETC.
het kader van een BIB.
```

### pc124-cao-2023-06-26-training-employment p-a30926d0d57a846bf15aa443 (cited by lk-01d1e553-8c05-4534-b4a5-2415e51cf5a6)

```text
Artikel 13. § 1. Wanneer een door de Article 13. § 1er. Lorsqu'une formation en
gemeenschappen en gewesten georganiseerde alternance organisée par les communautés et les
alternerende opleiding die door het in artikel 23 van régions et reconnue par le Comité de gestion prévu
de statuten van Constructiv overeenkomstig artikel à l'article 23 des statuts de Constructiv
2, § 3 van deze overeenkomst bedoelde conformément à l'article 2, § 3 de cette convention
Beheerscomité is erkend, over een duurtijd van drie se déroule sur une durée de 3 ans, une prime
jaar wordt georganiseerd, wordt door Constructiv d'encouragement de 400 € est octroyée par
een aanmoedigingspremie van € 400 toegekend Constructiv au jeune qui a terminé avec succès sa
aan de [onqere'op voorwaarde dat hij aan het einde première année pour autant qu'il soit toujours actif
van het eerste kwartaal van zijn tweede à la fin du premier trimestre de sa deuxième année
opleidingsjaar nog actief is. de formation.
Wanneer aan deze voorwaarden is voldaan, wordt Lorsque ces conditions sont réunies, la prime est
de premie ten vroegste betaald de tweede maand payée au plus tôt le deuxième mois du premier
van het eerste trimester dat aansluit op het einde trimestre qui suit la deuxième année de formation.
van het tweede opleidingsjaar.
```

### pc124-cao-2023-06-26-training-employment p-6b7e2af6ff3ae44ea396e65a (cited by lk-01d1e553-8c05-4534-b4a5-2415e51cf5a6)

```text
§ 2. Wanneer de jongere met succes zijn tweede § 2. Lorsque le jeune a terminé avec succès sa
opleidingsjaar heeft voltooid, dan wordt door deuxième année de formation, une prime
Constructiv een aanmoedigingspremie van € 500 d'encouragement de 500 € est octroyée par
toegekend aan de jongere op voorwaarde dat hij Constructiv au jeune pour autant qu'il soit toujours
aan het einde van het eerste kwartaal van zijn derde actif à la fin du premier trimestre de sa troisième
opleidingsjaar nog actief is. année de formation.
Organisatie opleidings/tewerkstellingsstelsels - CAO - 26/06/2023 - CCT - Organisation régimes formation/emploi -5
Wanneer aan deze voorwaarden is voldaan, wordt Lorsque ces conditions sont réunies, la prime est
de premie ten vroegste betaald eind december van payée au plus tôt à la fin du mois de décembre de
het derde opleidingsjaar. la troisième année de formation.
```

### pc124-cao-2023-06-26-training-employment p-d7d4bc7190bf0c91070f635d (context by lk-01d1e553-8c05-4534-b4a5-2415e51cf5a6)

```text
§ 3. Wanneer een jongere met succes een § 3. Lorsqu'un jeune ayant terminé avec succès
alternerende opleiding heeft voltooid die voldoet une formation en alternance répondant aux
aan de voorwaarden bedoeld bij paragraaf 1 van dit conditions prévues par le paragraphe 1er de cet
artikel wordt aangeworven in een onderneming article est embauché dans une entreprise visée à
bedoeld bij artikel 1 van deze overeenkomst in het l'article 1er de cette convention dans le cadre d'une
kader van een bouwingroeibaanovereenkomst convention d'emploi-tremplin construction (ETC),
(BIB), zoals bepaald bij Hoofdstuk 5 van de cao van telle que définie par le Chapitre 5 de la CCT du 26
26 juni 2023 over de duurzame beroepsintegratie, juin 2023 relative à l'insertion durable, réinsertion et
herintegratie en opleiding van risicogroepen, dan formation professionnelle des groupes à risque, la
wordt de aanmoedigingspremie bepaald bij artikel prime d'encouragement prévue par l'article 11 de
11 van deze overeenkomst hem door Constructiv cette convention lui est octroyée par Constructiv.
toegekend.
Wanneer aan deze voorwaarden is voldaan, wordt Lorsque ces conditions sont réunies, la prime est
de premie ten vroegste betaald aan het einde van payée au plus tôt à la fin du premier trimestre
het eerste kwartaal dat volgt op de aanwerving in suivant l'engagement dans le cadre d'un ETC.
het kader van een BIB.
```

### pc124-cao-2023-06-26-training-employment p-9e70c505d1ebf27a9aeb4366 (cited by lk-01d1e553-8c05-4534-b4a5-2415e51cf5a6, lk-980b24a1-2a8e-4202-8cee-cfe65f348610)

```text
Service public fédéral Emploi, Travail et Federale overheidsdienst
Concertation sociale Werkgelegenheid, Arbeid
en SociaalOverleg
DIRECTION GÉNÉRALE ALGEMENE DIRECTIE
RELATIONS COLLECTIVES DU COLLECTIEVE ARBEIDSBE-
TRAVAIL TREKKINGEN
Direction du Greffe Directie van de Griffie
ERRATUM ERRATUM
Commission paritaire de la construction Paritair Comité voor het bouwbedrijf
CCT n? 181689/CO/124 CAO nr. 181689/CO/124
du 26/06/2023 van 26/06/2023
Correction du texte néerlandais : Verbetering van de Nederlandstalige tekst:
Le 1er alinéa de l' article 13, § 1er doit être modifié - Het 1ste lid van artikel 13, § 1 moet als volgt
comme suit: « ... een aanmoedigingspremie van verbeterd worden : " ... een aanmoedigingspre-
€ 400 toegekend aan de jongere die met succes mie van € 400 toegekend aan de jongere die
zijn eerste opleidingsjaar heeft voltooid op met succes zijn eerste opleidingajaar heeft
voorwaarde dat ... ». voltooid op voorwaarde dat ... ".
L'article 48, § 2 doit être modifié comme Artikel 48, § 2 moet als volgt verbeterd wor-
suit: « ... die gedurende een aaneengesloten peri- den: " ... die gedurende een aaneengesloten pe-
ode van meer dan zes weken afwezig is, ... ». riode van meer dan zes weken afwezig is, ... ".
```

### pc124-cao-2023-06-26-training-employment p-56375bf9e2c1c74657e012ea (context by lk-01d1e553-8c05-4534-b4a5-2415e51cf5a6, lk-980b24a1-2a8e-4202-8cee-cfe65f348610)

```text
Correction du texte français : Verbetering van de Franstalige tekst:
Le 2ème chapitre 4 doit être corrigé comme suit: Het 2de hoofdstuk 4 moet als volgt verbeterd
« Chapitre-4 5. Le régime des formations ... ». worden: "Chapitre-4 5. Le régime des forma-
tions ... ".
Correction dans les deux langues : Verbetering van beide talen:
Au chapitre 2 du titre IV, « Section 1. » doit être In hoofdstuk 2 van titel IV moet "Afdeling I."
supprimée. geschrapt worden."
Décision du Beslissing van
n :.l
Neerlegging-Dépôt: 24107/2023
Regisl.-Enregistr.: 21/08/2023
W: 181689/CO/124
PARITAIR COMITÉ VOOR HET COMMISSION PARITAIRE DE LA
BOUWBEDRIJF CONSTRUCTION
CAO van 26 juni 2023 CCT du 26 juin 2023
Organisatie van opleidings- en Organisation des régimes de
tewerkstellingsstelsels formation et d'emploi
Titel I. Algemene bepalingen Titre 1er• Dispositions générales
Hoofdstuk 1. Toepassingsgebied, Chapitre 1er• Champ d'application,
referenties en definities références et définitions
```

### pc124-cao-2023-06-26-training-employment p-1cf8d2a2b908a6fecc3002d6 (context by lk-01d1e553-8c05-4534-b4a5-2415e51cf5a6, lk-09753673-97e8-42d0-9b61-b2e2c6b43fb3, lk-19cc09b7-12ff-4a99-83c2-ef6017fb68c6, lk-2ddce50b-e64a-4b69-b877-cfe99d5a6998, lk-37d86984-9c5d-49f4-96f7-635737d0743f, lk-3a39f16c-9f8b-4dbc-973a-335b25682558, lk-47888a71-8740-498c-8e8b-e25fb4cfd131, lk-52e05ac6-9365-4576-908b-53c657fbc87d, lk-6453bebd-f0ea-4ab2-8872-f51bf7e30a8f, lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07, lk-7e43de17-2561-432b-b438-a77f016a5a3d, lk-88086299-df3e-4dad-bac4-7b5dd048826b, lk-95942fdc-06ba-48f3-825e-056b16107724, lk-980b24a1-2a8e-4202-8cee-cfe65f348610)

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

### pc124-cao-2023-06-26-training-employment p-1f69a1b81527a627d3ce11ab (cited by lk-01d1e553-8c05-4534-b4a5-2415e51cf5a6, lk-09753673-97e8-42d0-9b61-b2e2c6b43fb3, lk-19cc09b7-12ff-4a99-83c2-ef6017fb68c6, lk-2ddce50b-e64a-4b69-b877-cfe99d5a6998, lk-37d86984-9c5d-49f4-96f7-635737d0743f, lk-3a39f16c-9f8b-4dbc-973a-335b25682558, lk-47888a71-8740-498c-8e8b-e25fb4cfd131, lk-52e05ac6-9365-4576-908b-53c657fbc87d, lk-6453bebd-f0ea-4ab2-8872-f51bf7e30a8f, lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07, lk-7e43de17-2561-432b-b438-a77f016a5a3d, lk-88086299-df3e-4dad-bac4-7b5dd048826b, lk-95942fdc-06ba-48f3-825e-056b16107724, lk-980b24a1-2a8e-4202-8cee-cfe65f348610)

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

### pc124-cao-2023-06-26-training-employment p-50c3905ee5bfae91ddbb233f (context by lk-01d1e553-8c05-4534-b4a5-2415e51cf5a6, lk-09753673-97e8-42d0-9b61-b2e2c6b43fb3, lk-19cc09b7-12ff-4a99-83c2-ef6017fb68c6, lk-2ddce50b-e64a-4b69-b877-cfe99d5a6998, lk-37d86984-9c5d-49f4-96f7-635737d0743f, lk-3a39f16c-9f8b-4dbc-973a-335b25682558, lk-47888a71-8740-498c-8e8b-e25fb4cfd131, lk-52e05ac6-9365-4576-908b-53c657fbc87d, lk-6453bebd-f0ea-4ab2-8872-f51bf7e30a8f, lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07, lk-7e43de17-2561-432b-b438-a77f016a5a3d, lk-88086299-df3e-4dad-bac4-7b5dd048826b, lk-95942fdc-06ba-48f3-825e-056b16107724, lk-980b24a1-2a8e-4202-8cee-cfe65f348610)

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

### pc124-training-extension-cao-2026-02-05-binding-2026-08-27 p-e18c42587ddaa2f9ade6ebe8 (context by lk-01d1e553-8c05-4534-b4a5-2415e51cf5a6, lk-09753673-97e8-42d0-9b61-b2e2c6b43fb3, lk-19cc09b7-12ff-4a99-83c2-ef6017fb68c6, lk-2ddce50b-e64a-4b69-b877-cfe99d5a6998, lk-37d86984-9c5d-49f4-96f7-635737d0743f, lk-3a39f16c-9f8b-4dbc-973a-335b25682558, lk-47888a71-8740-498c-8e8b-e25fb4cfd131, lk-52e05ac6-9365-4576-908b-53c657fbc87d, lk-6453bebd-f0ea-4ab2-8872-f51bf7e30a8f, lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07, lk-7e43de17-2561-432b-b438-a77f016a5a3d, lk-88086299-df3e-4dad-bac4-7b5dd048826b, lk-95942fdc-06ba-48f3-825e-056b16107724, lk-980b24a1-2a8e-4202-8cee-cfe65f348610)

```text
Art. 4. § 1. In de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de organisatie van opleidings- en tewerkstellingsstelsels (registratienummer : 181689/CO/124), waarvan de geldigheidsduur werd verlengd door de collectieve arbeidsovereenkomsten van 3 juli 2025 en 11 december 2025 (registratienummers : 194542/CO/124 en 197114/CO/124), wordt in hoofdstuk III (De regeling van de winteropleidingen) van titel III (Opleidings- en tewerkstellingsregelingen voor arbeiders) een artikel 42/1 toegevoegd dat als volgt luidt :
"Art. 42/1. Het Beheerscomité Building on People, bedoeld in artikel 23 van de statuten van Constructiv, is belast met de regelmatige monitoring van de winteropleidingen en met de kwaliteitscontrole van deze winteropleidingen. Binnen drie maanden na afloop van de toepassingsperiode van de winteropleidingen wordt verslag uitgebracht aan het voormelde Beheerscomité over de evolutie van het gebruik, de inhouden en de kwaliteit, de verhouding tot de andere opleidingsstelsels van deze winteropleidingen.".
```

### pc124-training-extension-cao-2026-02-05-binding-2026-08-27 p-6e3e2857f626a447929f0a1b (cited by lk-01d1e553-8c05-4534-b4a5-2415e51cf5a6, lk-09753673-97e8-42d0-9b61-b2e2c6b43fb3, lk-19cc09b7-12ff-4a99-83c2-ef6017fb68c6, lk-2ddce50b-e64a-4b69-b877-cfe99d5a6998, lk-37d86984-9c5d-49f4-96f7-635737d0743f, lk-3a39f16c-9f8b-4dbc-973a-335b25682558, lk-47888a71-8740-498c-8e8b-e25fb4cfd131, lk-52e05ac6-9365-4576-908b-53c657fbc87d, lk-6453bebd-f0ea-4ab2-8872-f51bf7e30a8f, lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07, lk-7e43de17-2561-432b-b438-a77f016a5a3d, lk-88086299-df3e-4dad-bac4-7b5dd048826b, lk-95942fdc-06ba-48f3-825e-056b16107724, lk-980b24a1-2a8e-4202-8cee-cfe65f348610)

```text
§ 2. In de voormelde collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de organisatie van opleidings- en tewerkstellingsstelsels, wordt artikel 82, § 1, vervangen door de volgende bepaling :
"Onder voorbehoud van artikel 1 en van hoofdstuk I van titel III die worden onderworpen aan afzonderlijke bepalingen met betrekking tot hun geldigheidsduur, wordt deze collectieve arbeidsovereenkomst gesloten voor bepaalde duur. Zij treedt in werking op 1 januari 2023 en verstrijkt op 31 december 2026.".
```

### pc124-training-extension-cao-2026-02-05-binding-2026-08-27 p-c54ba54530c301a1630269e6 (context by lk-01d1e553-8c05-4534-b4a5-2415e51cf5a6, lk-09753673-97e8-42d0-9b61-b2e2c6b43fb3, lk-19cc09b7-12ff-4a99-83c2-ef6017fb68c6, lk-2ddce50b-e64a-4b69-b877-cfe99d5a6998, lk-37d86984-9c5d-49f4-96f7-635737d0743f, lk-3a39f16c-9f8b-4dbc-973a-335b25682558, lk-47888a71-8740-498c-8e8b-e25fb4cfd131, lk-52e05ac6-9365-4576-908b-53c657fbc87d, lk-6453bebd-f0ea-4ab2-8872-f51bf7e30a8f, lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07, lk-7e43de17-2561-432b-b438-a77f016a5a3d, lk-88086299-df3e-4dad-bac4-7b5dd048826b, lk-95942fdc-06ba-48f3-825e-056b16107724, lk-980b24a1-2a8e-4202-8cee-cfe65f348610)

```text
Art. 5. In de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de financiering van de sectorale opleidingsregelingen (registratienummer : 181690/CO/124), waarvan de geldigheidsduur werd verlengd door de collectieve arbeidsovereenkomsten van 3 juli 2025 en 11 december 2025 (registratienummers : 194542/CO/124 en 197114/CO/124), wordt artikel 5 vervangen door de volgende bepaling :
"Art. 5. Deze collectieve arbeidsovereenkomst wordt gesloten voor een bepaalde duur. Zij treedt in werking op 1 januari 2023 en verstrijkt op 31 december 2026.".
```

### pc124-cao-2025-10-28-rest-days-2026 p-727c9d178eacf98d951a0113 (cited by lk-05eeba3d-7f20-4ad9-8703-a5d491127a00, lk-5c39045c-33e8-425e-9bf5-6930d5531c70)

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

### pc124-cao-2025-10-28-rest-days-2026 p-07eb2cd67a2076f555a9aba0 (cited by lk-05eeba3d-7f20-4ad9-8703-a5d491127a00, lk-5c39045c-33e8-425e-9bf5-6930d5531c70)

```text
Artil<el 4. In de voormelde collectieve Article 4. Dans la convention collective de
arbeidsovereenkomst van 10 februari 2022 travail précitée du 10 février 2022, est inséré un
wordt een artiket 2/1 ingevoegd dat als volgt article 2/1 libellé comme suit:
luidt:
"Artikel 2/1. Wanneer voor de rustdagen voor "Article 2/1. Lorsque pour les jours de repos
2026 regime A of B van toepassing is volgens pour 2026, le régime A ou B est applicable selon
```

### pc124-cao-2025-10-28-rest-days-2026 p-614668f932fd2b12c3858033 (cited by lk-05eeba3d-7f20-4ad9-8703-a5d491127a00, lk-5c39045c-33e8-425e-9bf5-6930d5531c70)

```text
artikel 2 van deze collectieve arbeids- l'article 2 de cette convention collective de
overeenkomst, kan op ondernemingsvlak travail, il est possible, au niveau de l'entreprise,
gekozen worden voor de toepassing van het d'opter pour l'application de l'autre régime
andere regime mits toepassing van de volgende moyennant le respect des modalités suivantes:
modaliteiten:
• Indien er een syndicale afvaardiging • S'il Y a une délégation syndicale dans
aanwezig is in de onderneming, wordt dit l'entreprise, la décision sera prise
samen in een schriftelijk akkoord met de conjointement avec la délégation syndicale
syndicale afvaardiging beslist tegen dans un accord écrit pour le 1er décembre
1 december 2025; 2025 ;
• Is er geen syndicale afvaardiging, dan moet • S'il n'y a pas de délégation syndicale,
de werkgever, indien hij het andere regime l'employeur, s'il souhaite appliquer l'autre
wenst toe te passen, daartoe een beslissing régime, doit prendre une décision avant le 1er
nemen voor 1 december 2025 en een bericht décembre 2025 et afficher un avis reprenant
met deze beslissing aanplakken in de cette décision dans les locaux de
lokalen van de onderneming voor 15 l'entreprise avant le 15 décembre 2025.
december 2025;
Il De werkgever stelt Constructiv in kennis van • L'employeur informe Constructiv de
het akkoord of de beslissing om het andere l'accord ou de la décision d'appliquer l'autre
regime toe te passen, volgens de régime, selon les modalités fixées par le
```

### pc124-cao-2025-10-28-rest-days-2026 p-59b4db834bf4e76cc18fd38e (cited by lk-05eeba3d-7f20-4ad9-8703-a5d491127a00, lk-5c39045c-33e8-425e-9bf5-6930d5531c70)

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

### pc124-cao-2025-10-28-rest-days-2026 p-88fe8ae9543b0cd815d1dcf4 (cited by lk-05eeba3d-7f20-4ad9-8703-a5d491127a00, lk-5c39045c-33e8-425e-9bf5-6930d5531c70)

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

### pc124-cao-2025-10-28-rest-days-2026 p-0219c10de99ece440716d7c0 (cited by lk-05eeba3d-7f20-4ad9-8703-a5d491127a00, lk-5c39045c-33e8-425e-9bf5-6930d5531c70)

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

### pc124-cao-2023-06-26-training-employment p-78a71a83cdbefd7dd0a3fb1a (cited by lk-09753673-97e8-42d0-9b61-b2e2c6b43fb3)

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

### pc124-cao-2023-06-26-training-employment p-b1f6ab38ed1a1124151de6cd (cited by lk-09753673-97e8-42d0-9b61-b2e2c6b43fb3)

```text
Artikel 46. § 1. Het begeleidingstraject is van Article 46. § 1er• Le trajet d'accompagnement se
toepassing voor een periode van 12 maanden die déroule sur une durée de 12 mois qui prend cours
aanvangt bij de datum van het afsluiten van de à la date de la conclusion de l'annexe au contrat
bijlage bij de door artikel49 van deze overeenkomst de travail visée à l'article 49 de cette convention.
bedoelde arbeidsovereenkomst.
```

### pc124-cao-2023-06-26-training-employment p-3c7b8a0ff32d6c0975115112 (cited by lk-09753673-97e8-42d0-9b61-b2e2c6b43fb3)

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

### pc124-cao-2023-06-26-training-employment p-fe705578bd3ff753e5f654f9 (context by lk-09753673-97e8-42d0-9b61-b2e2c6b43fb3)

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

### pc124-cao-2023-06-26-training-employment p-85a5f402b8226627ffab9503 (context by lk-09753673-97e8-42d0-9b61-b2e2c6b43fb3)

```text
§ 2. Onder voorbehoud van de specifieke § 2. Sous réserve des dispositions spécifiques
bepalingen bedoeld in dit hoofdstuk 5 is deze prévues par ce Chapitre 5, ce régime de formation
bedrijfsinterne opleidingsregeling onderworpen aan interne en entreprise est soumis aux mêmes
dezelfde regels die van toepassing zijn op het règles qui s'appliquent au régime des formations
en semaine organisé par le Chapitre 2 de ce titre.
Organisatie opleidings/tewerkstellingsstelsels - CAO - 26/06/2023 - CCT - Organisation régimes formation/emploi - 17
stelsel weekdagopleiding georganiseerd door
hoofdstuk 2 van deze titel.
```

### pc124-training-extension-cao-2026-02-05-binding-2026-08-27 p-b5198522dfd29a11290768f2 (context by lk-09753673-97e8-42d0-9b61-b2e2c6b43fb3, lk-19cc09b7-12ff-4a99-83c2-ef6017fb68c6, lk-2ddce50b-e64a-4b69-b877-cfe99d5a6998, lk-37d86984-9c5d-49f4-96f7-635737d0743f, lk-3a39f16c-9f8b-4dbc-973a-335b25682558, lk-47888a71-8740-498c-8e8b-e25fb4cfd131, lk-52e05ac6-9365-4576-908b-53c657fbc87d, lk-6453bebd-f0ea-4ab2-8872-f51bf7e30a8f, lk-7e43de17-2561-432b-b438-a77f016a5a3d, lk-95942fdc-06ba-48f3-825e-056b16107724, lk-980b24a1-2a8e-4202-8cee-cfe65f348610)

```text
§ 2. De geldigheidsduur van deze verschillende overeenkomsten was aanvankelijk verlengd tot eind 2025 door de collectieve arbeidsovereenkomst van 3 juli 2025 (registratienummer : 194542/CO/124) en tot 31 maart 2026 door de collectieve arbeidsovereenkomst van 11 december 2025 (registratienummer : 197114/CO/124).
```

### pc124-training-extension-cao-2026-02-05-binding-2026-08-27 p-2c100c88cccbc40878edc7d1 (cited by lk-09753673-97e8-42d0-9b61-b2e2c6b43fb3, lk-19cc09b7-12ff-4a99-83c2-ef6017fb68c6, lk-2ddce50b-e64a-4b69-b877-cfe99d5a6998, lk-37d86984-9c5d-49f4-96f7-635737d0743f, lk-3a39f16c-9f8b-4dbc-973a-335b25682558, lk-47888a71-8740-498c-8e8b-e25fb4cfd131, lk-52e05ac6-9365-4576-908b-53c657fbc87d, lk-6453bebd-f0ea-4ab2-8872-f51bf7e30a8f, lk-7e43de17-2561-432b-b438-a77f016a5a3d, lk-95942fdc-06ba-48f3-825e-056b16107724, lk-980b24a1-2a8e-4202-8cee-cfe65f348610)

```text
§ 3. De huidige overeenkomst verlengt de geldigheidsduur nogmaals tot 31 december 2026 van de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de organisatie van opleidings- en tewerkstellingsstelsels (registratienummer : 181689/CO/124) en wijzigt deze overeenkomst.
Zij verlengt daarnaast de geldigheidsduur nogmaals tot 31 december 2026 van de volgende collectieve arbeidsovereenkomsten :
- De collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de financiering van de sectorale opleidingsregelingen (registratienummer : 181690/CO/124);
- De collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de toekenning van een opleidingspremie (registratienummer : 181720/CO/124);
- De collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de organisatie van de toepassingsprocedures voor de opleidings- en tewerkstellingsregelingen voor werknemers (registratienummer : 181722/CO/124);
- De collectieve arbeidsovereenkomst van 17 november 2022 betreffende de uitvoering van hoofdstuk 9 - Opleidingsplannen van de wet van 3 oktober 2022 houdende diverse arbeidsbepalingen (registratienummer : 176761/CO/124).
```

### pc124-training-extension-cao-2026-02-05-binding-2026-08-27 p-5d5f9851b9e9c4b65444fe68 (context by lk-09753673-97e8-42d0-9b61-b2e2c6b43fb3, lk-19cc09b7-12ff-4a99-83c2-ef6017fb68c6, lk-2ddce50b-e64a-4b69-b877-cfe99d5a6998, lk-37d86984-9c5d-49f4-96f7-635737d0743f, lk-3a39f16c-9f8b-4dbc-973a-335b25682558, lk-47888a71-8740-498c-8e8b-e25fb4cfd131, lk-52e05ac6-9365-4576-908b-53c657fbc87d, lk-6453bebd-f0ea-4ab2-8872-f51bf7e30a8f, lk-7e43de17-2561-432b-b438-a77f016a5a3d, lk-95942fdc-06ba-48f3-825e-056b16107724, lk-980b24a1-2a8e-4202-8cee-cfe65f348610)

```text
Art. 3. De huidige overeenkomst heeft ook tot doel de geldigheidsduur van de collectieve arbeidsovereenkomst van 14 september 2023 betreffende de organisatie van een sectorale outplacement (registratienummer : 183902/CO/124) nogmaals te verlengen tot 31 december 2026 en te wijzigen naar aanleiding van de opheffing van afdeling 3 van hoofdstuk V van de wet van 5 september 2001 tot de verbetering van de werkgelegenheidsgraad van de werknemers door artikel 165 van de programmawet van 26 december 2022.
HOOFDSTUK II. - Verlenging van collectieve arbeidsovereenkomsten betreffende opleiding en tewerkstelling
```

### pc124-cao-2023-06-26-training-employment p-f573d1c050b8c169596ca4b0 (context by lk-19cc09b7-12ff-4a99-83c2-ef6017fb68c6)

```text
§ 2. Het Beheerscomité bedoeld in artikel 23 van de § 2. Le Comité de gestion prévu à l'article 23 des
statuten van Constructiv bepaalt de regels voor de statuts de Constructiv détermine les modalités
indiening van de aanvraag van de premie evenals d'introduction de la demande de prime ainsi que
de eventueel bij deze aanvraag te voegen les éventuels documents à joindre à cette
documenten. demande.
Hoofdstuk 4. Avond- of Chapitre 4. Les formations du soir
zaterdagopleidingen ou du samedi
```

### pc124-cao-2023-06-26-training-employment p-8ea5d14514e0f96309eba9e5 (cited by lk-19cc09b7-12ff-4a99-83c2-ef6017fb68c6)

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

### pc124-cao-2023-06-26-training-employment p-90efbdffb4f90a9ffee76686 (cited by lk-19cc09b7-12ff-4a99-83c2-ef6017fb68c6)

```text
§ 2. Het Beheerscomité bedoeld in artikel 23 van de § 2. Le Comité de gestion prévu à l'article 23 des
statuten van Constructiv stelt de lijst op van statuts de Constructiv établit la liste des centres de
opleidingscentra die het recht op deze tussenkomst formation qui ouvrent le droit à cette intervention.
openen.
Hoofdstuk 5. De regeling van de Chapitre Le régime des formations
bedrijfsinterne opleidingen met een internes en entreprise avec un maître-
meester-mentor mentor
Afdeling 1. Definitie en toepassingsgebied Section 1. Définition et champ d'application
```

### pc124-cao-2023-06-26-training-employment p-cbfec413fa25ba73c7918f57 (context by lk-19cc09b7-12ff-4a99-83c2-ef6017fb68c6)

```text
Artikel 44. § 1. Het traject van begeleiding door Article 44. § 1er• Le trajet d'accompagnement par
een meester-mentor is een bedrijfsinterne un maître-mentor est un régime de formation
opleidingsregeling met als doel, overeenkomstig interne en entreprise qui a pour objet,
het opleidingsprogramma opgesteld in conformément au programme de formation établi
samenwerking met Constructiv, theoretische en en collaboration avec Constructiv, la transmission
praktische beroepskennis over te dragen die vereist des compétences professionnelles théoriques et
is voor de uitoefening van het beroep door de pratiques requises par l'exercice du métier de
begeleide arbeider. l'ouvrier accompagné.
```

### pc124-cao-2022-02-10-rest-days p-41493304e4db8f4a007089c1 (context by lk-2b169cbb-4b4c-4ad2-ba65-e84cdcf7a7e1)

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

### pc124-cao-2022-02-10-rest-days p-37bd8482f9f6cadc18362b35 (cited by lk-2b169cbb-4b4c-4ad2-ba65-e84cdcf7a7e1)

```text
Artikel 12. Indien de arbeider tijdens de Article 12. Si l'ouvrier a été mis en chômage
referteperiode ten minste 50 dagen economische économique pendant au moins 50 jours au cours de
werkloosheid heeft gekend, vordert Constructiv bij la période de référence, Constructiv récupère
de werkgevers een forfaitair bedrag van € 60 terug auprès des employeurs un montant forfaitaire de
voor elke rustdag waarvoor de arbeider de € 60 pour chaque jour de repos qui a donné lieu à
vergoeding heeft ontvangen bedoeld bij artikel 5 en l'octroi de l'indemnité visée par l'article 5 et l'article
```

### pc124-cao-2022-02-10-rest-days p-f54231d1641dc3650a85ce25 (context by lk-2b169cbb-4b4c-4ad2-ba65-e84cdcf7a7e1)

```text
artikel 9 van deze cao. 9 de cette CCT .
```

### pc124-cao-2022-02-10-rest-days p-74b86e1bd100994ed1f76d32 (cited by lk-2b169cbb-4b4c-4ad2-ba65-e84cdcf7a7e1)

```text
Artikel 13. Indien de arbeider in de referteperiode Article 13. Si au cours de la période de référence,
bij slechts één werkgever was tewerkgesteld, wordt l'ouvrier a été occupé chez un seul employeur, le
bij deze werkgever het forfaitaire bedrag van € 60 montant forfaitaire de € 60 est récupéré auprès de
teruggevorderd voor elke vergoede rustdag. cet employeur pour chaque jour de repos qui a
donné lieu à l'octroi d'une indemnité.
```

### pc124-cao-2022-02-10-rest-days p-a30b534b88d30c600c4ab9a5 (cited by lk-2b169cbb-4b4c-4ad2-ba65-e84cdcf7a7e1, lk-91adaa61-07cf-4029-bf50-627f393d7fb1)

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

### pc124-cao-2022-02-10-rest-days p-3fa9430cf8d5eb6e09a6ade9 (cited by lk-2b169cbb-4b4c-4ad2-ba65-e84cdcf7a7e1, lk-91adaa61-07cf-4029-bf50-627f393d7fb1)

```text
bepaalde duur. Ze treedt in werking op 1 januari déterminée. Elle entre en vigueur le 1er janvier 2023
2023 en verstrijkt op 31 december 2026. et expire le 31 décembre 2026.
cao Arbeidsduurverrnindering 2023-2026 -10/02/2022 - CCT Réduction de la durée de travail 2023-2026 - 7
```

### pc124-cao-2022-02-10-rest-days p-7352adf1053ac28ec40082b1 (context by lk-2b169cbb-4b4c-4ad2-ba65-e84cdcf7a7e1)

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

### pc124-cao-2022-02-10-rest-days p-dd14893b35b332ad0ec5171a (cited by lk-2b169cbb-4b4c-4ad2-ba65-e84cdcf7a7e1)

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

### pc124-cao-2022-02-10-rest-days p-95f9a3e85e8c48c48961aa44 (context by lk-2b169cbb-4b4c-4ad2-ba65-e84cdcf7a7e1)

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

### pc124-cao-2023-06-26-training-employment p-53a808f4efa22ff7308ad4c5 (context by lk-2ddce50b-e64a-4b69-b877-cfe99d5a6998)

```text
§ 7. Ongeacht de in het kader van § 5 en 6 § 7. Indépendamment du choix posé dans le cadre
gemaakte keuze, kan de onderneming Constructiv des § 5 et 6, l'entreprise peut mandater
opdracht geven om de volledige administratieve en Constructiv pour prendre en charge l'ensemble du
financiële opvolging van haar dossier op zich te suivi administratif et financier de son dossier.
nemen.
```

### pc124-cao-2023-06-26-training-employment p-2a7997c632725b28a88f3fb5 (cited by lk-2ddce50b-e64a-4b69-b877-cfe99d5a6998)

```text
Artikel 40. § 1. Om in aanmerking te komen voor Article 40. § 1er• Pour ouvrir le droit aux
de sectorale steunmaatregelen waarin de artikelen interventions sectorielles prévues par les articles
38 en 39 van deze overeenkomst voorzien, moet de 38 et 39 de cette convention, la formation
beroepsopleiding worden georganiseerd door een professionnelle doit être organisée par un centre
opleidingscentrum dat over een structurele de formation disposant d'un agrément sectoriel
sectorale erkenning beschikt en dat onder het structurel et relevant des partenaires publics et
gezag van de volgende publieke en sectorale sectoriels suivants: VDAB, Forem, Bruxelles-
partners valt: VDAB, Forem, Bruxelles-Formation, Formation, Arbeitsamt, Construcity. Brussels,
Arbeitsamt, Construcity.Brussels, IFAPME, IFAPME, SYNTRA, EFPME, IAWM, Embuild,
SYNTRA, EFPME, IAWM, Embuild, Bouwunie en Bouwunie et FEMA.
FEMA.
```

### pc124-cao-2023-06-26-training-employment p-9bc6f18d92d2fd75a790d9b3 (context by lk-2ddce50b-e64a-4b69-b877-cfe99d5a6998)

```text
§ 2. Voor de opleidingsuren in de onderneming die § 2. Pour les heures de formation en entreprise qui
in aanmerking kunnen komen voor een peuvent bénéficier d'une intervention des autorités
tussenkomst van de gewestelijke of régionales ou communautaires, le système
gemeenschapsoverheden, is de sectorale regeling sectoriel de "remboursement-subrogation" prévu
van "terugbetaling-indeplaatsstelling" bedoeld bij par l'article 39, § 2 de cette convention est
```

### pc124-cao-2023-06-26-training-employment p-1ab6c7e8bd6c849da226292c (context by lk-2ddce50b-e64a-4b69-b877-cfe99d5a6998, lk-6453bebd-f0ea-4ab2-8872-f51bf7e30a8f)

```text
artikel 39, § 2 van deze overeenkomst ook van également d'application. Les employeurs qui sont
Organisatie opleidings/tewerkstellingsstelsels - CAO - 26/06/2023 - CCT - Organisation régimes formation/emploi - 15
toepassing. Werkgevers die nog betalingen débiteurs envers Constructiv, en ce compris le
verschuldigd zijn aan Constructiv, met inbegrip van régime des timbres fidélité et intempéries, sont
het stelsel van getrouwheids- en weerverletzegels, exclus de l'application de ce système sectoriel. Le
worden uitgesloten van de toepassing van deze Comité de gestion prévu à l'article 23 des statuts
sectorale regeling. Het in artikel 23 van de statuten de Constructiv autorise le paiement de
van Constructiv bedoelde Beheerscomité staat de l'intervention sectorielle aux employeurs qui,
betaling van de sectorale tussenkomst toe aan devenus débiteurs envers Constructiv, ont
werkgevers die, nadat ze bedragen verschuldigd régularisé leur situation.
waren aan Constructiv, hun situatie geregulariseerd
hebben.
```

### pc124-cao-2023-06-26-training-employment p-305310cd15881806304c1f95 (cited by lk-2ddce50b-e64a-4b69-b877-cfe99d5a6998, lk-6453bebd-f0ea-4ab2-8872-f51bf7e30a8f)

```text
§ 3. Bij opleidingen die verstrekt worden door § 3. Pour les formations dispensées par d'autres
andere opleidingscentra dan die welke in paragraaf centres de formation que ceux qui sont visés au
1 worden bedoeld, kent Constructiv de sectorale § 1er, Constructiv octroie l'intervention
sectorielle
tussenkomst toe als het centrum beschikt over een lorsque le centre dispose ou a obtenu un agrément
erkenning verleend door Constructiv of een octroyé par Constructiv.
dergelijke erkenning heeft behaald.
Hoofdstuk 3. De regeling van de Chapitre 3. Le régime des formations
winteropleidingen hivernales
Artikel41. § 1. De werkgever die het initiatief Article 41. § 1er. L'employeur qui prend l'initiative
neemt om een beroep te doen op de regeling van du recours au régime des formations hivernales,
de winteropleidingen, waarvan de uitvoering wordt dont la mise en œuvre est coordonnée par
gecoördineerd door Constructiv, kan deze regeling Constructiv, peut bénéficier de l'application de ce
toepassen zonder te moeten wachten tot de régime sans attendre d'avoir épuisé le droit de
uitputting van het recht van de onderneming op de l'entreprise à l'application des régimes de
toepassing van de door hoofdstuk 2 van deze titel formation organisés par le Chapitre 2 de ce titre.
georganiseerde opleidingsregelingen.
```

### pc124-cao-2023-06-26-training-employment p-50f4bc26d834f223de491dff (cited by lk-2ddce50b-e64a-4b69-b877-cfe99d5a6998, lk-6453bebd-f0ea-4ab2-8872-f51bf7e30a8f)

```text
§ 2. De winteropleiding kan enkel worden § 2. La formation hivernale ne peut être organisée
georganiseerd door een opleidingscentrum dat over que par un centre de formation disposant d'un
een structurele sectorale erkenning beschikt en agrément sectoriel structurel et relevant des
meer bepaald bij volgende partners: VDAB, partenaires suivants: VDAB, Forem, Bruxelles-
Construcity. Brussels, Bruxelles-Formation, Forem, Formation, Arbeitsamt, Construcity. Brussels,
Arbeitsamt, IFAPME, EFPME, IAWM, Embuild, IFAPME, EFPME, IAWM, Embuild, Bouwunie et
Bouwunie en FEMA. FEMA.
```

### pc124-cao-2023-06-26-training-employment p-9fb7d284a495a802198491a8 (context by lk-2ddce50b-e64a-4b69-b877-cfe99d5a6998, lk-7e43de17-2561-432b-b438-a77f016a5a3d)

```text
Artikel 28. In afwijking van artikel20, § 2, bedraagt Article 28. Par dérogation à l'article 20, § 2, une
de minimale duurtijd van een digitale opleiding 2 formation digitale a une durée minimale de
uur. 2 heures.
```

### pc124-cao-2023-06-26-training-employment p-eef3771984463551c03ab672 (cited by lk-2ddce50b-e64a-4b69-b877-cfe99d5a6998, lk-7e43de17-2561-432b-b438-a77f016a5a3d)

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

### pc124-cao-2023-06-26-training-employment p-69fe3e9e0e4319bac229fec4 (context by lk-2ddce50b-e64a-4b69-b877-cfe99d5a6998, lk-7e43de17-2561-432b-b438-a77f016a5a3d)

```text
Artikel 30. § 1. Het opleidingscentrum geeft de Article 30. § 1er. Le centre de formation fournit aux
deelnemers een voorafgaande (korte) opleiding participants une (brève) formation préalable sur
over het gebruik van het digitale platform tijdens de l'utilisation de la plateforme digitale durant la
opleiding en verzekert zich ervan dat al!e formation et s'assure que tous les participants
deelnemers over voldoende technische voorkennis disposent des prérequis techniques suffisants
beschikken om te kunnen deelnemen aan de pour participer à la formation.
opleiding.
Het opleidingscentrum communiceert duidelijk hoe Le centre de formation communique de façon
het ondersteunende materiaal voor de opleiding claire la manière dont le matériel de support
aan de cursisten ter beschikking wordt gesteld didactique est mis à disposition des participants
```

### pc124-cao-2023-06-26-training-employment p-06f7b443cc2fdffdc8cd18b7 (cited by lk-2ddce50b-e64a-4b69-b877-cfe99d5a6998, lk-7e43de17-2561-432b-b438-a77f016a5a3d)

```text
Artikel 33. § 1. De kosten van de opleiding vallen Article 33. § 1er• Le coût de la formation est à
ten laste van de onderneming. charge de l'entreprise.
Overeenkomstig artikel 37 heeft de arbeider recht Conformément à l'article 37, l'ouvrier a droit à sa
op zijn normale loon ten laste van de werkgever rémunération normale à charge de l'employeur
voor de uren die hij aan digitale opleiding besteedt. pour les heures de formation digitale.
```

### pc124-cao-2023-06-26-training-employment p-53ed9a995914087194b61d69 (cited by lk-2ddce50b-e64a-4b69-b877-cfe99d5a6998, lk-3a39f16c-9f8b-4dbc-973a-335b25682558, lk-7e43de17-2561-432b-b438-a77f016a5a3d)

```text
§ 2. Alleen de digitale opleidingen die aan de § 2. Seules les formations digitales qui répondent
voorwaarden van dit hoofdsuk voldoen, kunnen, in aux conditions fixées par ce chapitre peuvent
voorkomend geval, in aanmerking komen voor de bénéficier, selon le cas, des interventions
sectorale tegemoetkomingen waarin de artikelen 38 sectorielles prévues par les articles 38 et 39.
en 39 voorzien.
Afdeling 4. Specifieke bepalingen voor korte Section 4. Dispositions spécifiques aux
opleidingen formations courtes
```

### pc124-cao-2023-06-26-training-employment p-98453b9a1e91ce56dc999ca0 (cited by lk-2ddce50b-e64a-4b69-b877-cfe99d5a6998, lk-3a39f16c-9f8b-4dbc-973a-335b25682558)

```text
Artikel 34. § 1. In afwijking van artikel 20, §2 van Article 34. § 1er. Par dérogation à l'article 20,§2 de
deze overeenkomst bedraagt de minimale duur van cette convention, la durée minimale des formations
een opleiding die wegens specifieke qui ne peuvent être dispensées en un jour en
omstandigheden niet op één dag kan worden raison de circonstances spécifiques est de 8
gegeven 8 uur. De minimale duur van elk onderdeel heures. La durée minimale de chaque partie de
van deze opleiding is 2 uur. Het Beheerscomité cette formation est de 2 heures. Le Comité de
bedoeld in artikel 23 van de statuten van gestion prévu à l'article 23 des statuts de
Constructiv werkt de praktische modaliteiten uit om Constructiv élabore les modalités pratiques pour
de korte opleidingen te faciliteren. faciliter ces formations courtes.
```

### pc124-cao-2023-06-26-training-employment p-dfb4f4878b6e00b444138bc1 (context by lk-2ddce50b-e64a-4b69-b877-cfe99d5a6998, lk-7e43de17-2561-432b-b438-a77f016a5a3d)

```text
Artikel 31. In afwijking van artikel 36 wordt de Article 31. Par dérogation à l'article 36,
attestatie van de aanwezigheid van de cursisten l'attestation de la présence des participants se fait
verricht door middel van de op sectoraal niveau au moyen du module de gestion développé au
ontwikkelde beheermodule Checkin@Learning. niveau sectoriel Checkin@Learning.
```

### pc124-cao-2023-06-26-training-employment p-17881dc80a0a02a7e6d4c7a5 (cited by lk-2ddce50b-e64a-4b69-b877-cfe99d5a6998, lk-7e43de17-2561-432b-b438-a77f016a5a3d)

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

### pc124-cao-2023-06-26-training-employment p-a4e8b006b9176edf44b0bbd6 (cited by lk-37d86984-9c5d-49f4-96f7-635737d0743f, lk-980b24a1-2a8e-4202-8cee-cfe65f348610)

```text
Artikel 48. § 1. De meester-mentor is verplicht alle Article 48. § 1er• Le maître-mentor est tenu de
noodzakelijke initiatieven te nemen voor de développer toutes les actions nécessaires à la
praktische en theoretische opleiding van de formation pratique et théorique de l'ouvrier dont il
arbeider waarvoor hij instaat. a la responsabilité.
```

### pc124-cao-2023-06-26-training-employment p-40f80d4047e43b653c037575 (cited by lk-37d86984-9c5d-49f4-96f7-635737d0743f, lk-980b24a1-2a8e-4202-8cee-cfe65f348610)

```text
§ 2. De werkgever ziet erop toe dat de meester- § 2. L'employeur veille à ce que le maître-mentor
mentor op dezelfde arbeidsplaats wordt soit occupé sur le même lieu de travail que l'ouvrier
tewerkgesteld als de arbeider waarvoor hij instaat. dont il a la responsabilité. L'employeur est tenu de
De werkgever moet de meester-mentor die remplacer le maître-mentor qui est absent de
gedurende een aaneengesloten periode van"zes l'entreprise pendant une période continue de plus
weken afwezig is, vervangen en Gonstructiv erover de 6 semaines et d'en informer Gonstructiv.
inlichten.
Afdeling 3. Bijlage bij de arbeidsovereenkomst Section 3. Annexe au contrat de travail
Artikel49. § 1. Ten laatste binnen de 30 dagen Article 49. § 1er• Une annexe au contrat de travail
vanaf het begin van het mentortraject wordt een est établie au plus tard dans les 30 jours du début
bijlage bij de arbeidsovereenkomst opgemaakt. du trajet d'accompagnement. Gette annexe est
Deze bijlage wordt door de werkgever, de arbeider signée par l'employeur, l'ouvrier et Gonstructiv.
en Gonstructiv ondertekend.
```

### pc124-cao-2023-06-26-training-employment p-2a3b4cb9c00da0c05eb9edbe (cited by lk-37d86984-9c5d-49f4-96f7-635737d0743f, lk-980b24a1-2a8e-4202-8cee-cfe65f348610)

```text
§ 2. Deze bijlage omvat minstens de volgende § 2. Gette annexe comporte au moins les mentions
vermeldingen: suivantes:
• de identiteit van de werkgever en van de .. l'identité de l'employeur et de l'ouvrier visé à
arbeider bedoeld bij artikel 45; l'article 45;
• de identiteit van de meester-mentor van de .. l'identité du maître-mentor de l'ouvrier visé à
arbeider bedoeld bij artikel47; l'article 47;
• het bedrijfsinterne opleidingsprogramma • Ie programme de la formation interne en
opgesteld overeenkomstig artikel 53 van deze entreprise établi conformément à l'article 53
overeenkomst. de cette convention.
Afdeling 4. Rechten en plichten van de partijen Section 4. Droits et obligations des parties
Artikel50. De regeling van de begeleiding door Article 50. Le régime d'accompagnement par un
een meester-mentor houdt de verplichting in: maître mentor comporte !'obligation:
• voor de werkgever om erover te waken dat de .. pour l'employeur, de veiller à ce que l'ouvrier
arbeider de nodige begeleiding, opvolging en bénéficie de l'encadrement, du suivi et de la
opleiding krijgt om de theoretische en formation nécessaires à l'acquisition des
praktische beroepsvaardigheden aan te leren compétences professionnelles théoriques et
die vereist zijn om ervoor te zorgen dat de pratiques requises par l'exercice du métier de
begeleide arbeider het beroep kan uitoefenen; l'ouvrier accompagné;
.. voor de arbeider om alles in het werk te stellen .. pour l'ouvrier, de mettre tout en œuvre pour
om zijn opleiding succesvol af te ronden. terminer sa formation avec succès.
```

### pc124-cao-2023-06-26-training-employment p-a3f45edcd44a48d541398ef0 (context by lk-37d86984-9c5d-49f4-96f7-635737d0743f)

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

### pc124-cao-2023-06-26-training-employment p-07dabdee13073a6c10f3b053 (cited by lk-3a39f16c-9f8b-4dbc-973a-335b25682558)

```text
§ 2. Alleen korte opleidingen die aan de in dit § 2. Seules les formations courtes qui répondent
hoofdstuk vastgestelde voorwaarden voldoen, aux conditions fixées par ce chapitre peuvent
komen in voorkomend geval in aanmerking voor de bénéficier, selon le cas, des interventions
in de artikelen 38 en 39 bedoelde sectorale steun. sectorielles prévues par les articles 38 et 39.
Organisatie opleidings/tewerkstellingsstelsels - CAO - 26/06/2023 - CCT - Organisation régimes formation/emploi - 12
Afdeling 5. Procedureregels Section 5. Règles de procédure
```

### pc124-cao-2023-06-26-training-employment p-dac5eb6c15a6c2c38837a111 (context by lk-3a39f16c-9f8b-4dbc-973a-335b25682558)

```text
Artikel 35. Een afzonderlijke collectieve Article 35. Une convention collective de travail
arbeidsovereenkomst regelt de procedureregels en distincte détermine les règles de procédure et les
de bijzondere voorwaarden voor de toepassing van modalités particulières d'application des régimes
de door dit hoofdstuk georganiseerde de formation organisés par ce chapitre.
opleidingsstelsels.
```

### pc124-cao-2023-06-26-training-employment p-f4ed54a9738a3b105bcadc87 (context by lk-47888a71-8740-498c-8e8b-e25fb4cfd131)

```text
§ 4. Alle opleidingen komen in aanmerking voor een § 4. Toutes les formations, pour autant qu'elles
sectorale financiering op voorwaarde dat zij répondent aux critères définis au § 3 entrent en
voldoen aan de criteria bepaald in § 3. considération pour un financement sectoriel.
```

### pc124-cao-2023-06-26-training-employment p-987325190c97d83b04c6a1a4 (cited by lk-47888a71-8740-498c-8e8b-e25fb4cfd131)

```text
Artikel 21. Het geheel van opleidingsprogramma's, Article 21. L'ensemble des programmes de
waarvoor een sectorale financiering wordt formation pour lesquels un financement sectoriel
gevraagd, mag niet meer bedragen dan het plafond est demandé ne peut excéder le plafond de 140
van 140 uur per werknemer en per jaar. Het jaar heures par travailleur et par année débutant le 1er
Organisatie opleidings/tewerkstellingsstelsels - CAO - 26/06/2023 - CCT - Organisation régimes formation/emploi -9
loopt van 1 september tot 31 augustus van het septembre et se terminant le 31 août de l'année
volgende kalenderjaar. civile suivante.
Artikel22. Ten behoeve van de kleine en Article 22. Constructiv détermine, à l'intention des
middelgrote ondernemingen stelt Constructiv petites et moyennes entreprises, des modèles de
modellen van opleidingsprogramma's op die in de programme de formation pouvant être insérés
opleidingsplannen, die in de ondernemingen dans les plans de formation adoptés au sein de
worden aangenomen, kunnen worden ingevoegd. ces entreprises.
De bij artikel1 bedoelde ondernemingen kunnen tot Les entreprises visees à l'article 1er peuvent
de geprogrammeerde opleidingen van Constructiv accéder aux régimes des formations
toetreden door het aannemen van een programmées de Constructiv par l'adoption d'un
opleidingsplan. plan de formation.
```

### pc124-cao-2023-06-26-training-employment p-e7b1831519e8a916faa80ac7 (context by lk-47888a71-8740-498c-8e8b-e25fb4cfd131)

```text
Artikel 23. Het vereenvoudigd opleidingsplan wordt Article 23. Le plan de formation simplifié est établi
opgesteld voor de duur van de geprogrammeerde pour la durée de la formation programmée. Ce
opleiding. Dit plan vermeldt de bij de opleiding plan mentionne les métiers ou fonctions concernés
betrokken beroepen of functies, het aantal aan de par la formation, le nombre de travailleurs
opleiding deelnemende arbeiders en de periode participant à la formation et la période au cours de
waarin deze opleiding zal worden verstrekt. laquelle cette formation sera donnée.
```

### pc124-cao-2023-06-26-training-employment p-293f072ba508debef4e15918 (context by lk-47888a71-8740-498c-8e8b-e25fb4cfd131)

```text
Artikel 20. § 1. Het opleidingsplan bepaalt, Article 20. § 1er. Tenant compte des besoins
rekening houdend met de collectieve noden van de collectifs de l'entreprise en matière de formation
onderneming op het vlak van de opleiding van de des ouvriers, le plan de formation détermine:
arbeiders:
• de in de onderneming uitgeoefende beroepen • les types de métiers ou de fonctions exercés
of functies waarvoor een nood aan opleiding dans l'entreprise, pour lesquels un besoin de
zich manifesteert; formation se manifeste;
• per beroep of functie, het aantal arbeiders dat • le nombre de travailleurs, par type de métier
betrokken is bij het opleidingsplan; ou de fonction, concernés par le plan de
formation;
• de programma's en het aantalopleidingsuren • les programmes et le nombre d'heures de for-
voor elk van de in het plan bedoelde beroepen mation pour chacun des métiers ou fonctions
of functies; distincts visés par le plan;
• de ogenblikken, binnen de periode van één • les moments de la période annuelle prévus
jaar, waarop de verschillende pour l'application des divers programmes de
opleidingsprogramma's zullen plaatsvinden. formation.
```

### pc124-cao-2023-06-26-training-employment p-ded9b5eb292f45718be15b14 (cited by lk-47888a71-8740-498c-8e8b-e25fb4cfd131)

```text
§ 2. Elk opleidingsprogrammadat in het opleidings- § 2. Chaque programme de formation déterminé
plan van de onderneming is vastgesteld, bedraagt par le plan de formation de l'entreprise a une durée
minimaal4 uur en maximaal140 uur. minimale de 4 heures et une durée maximale de
140 heures.
```

### pc124-cao-2023-06-26-training-employment p-40d05c4e233a3084d6f07582 (context by lk-47888a71-8740-498c-8e8b-e25fb4cfd131)

```text
§ 3. Een opleidingsprogramma kan samengesteld § 3. Un programme de formation peut être
zijn uit verschillende modules van technische vor- composé de différents modules de formation
ming, algemene vorming en/of veiligheidsopleiding technique, de formation générale et/ou de
op voorwaarde dat die modules verband houden formation en matière de sécurité à la condition que
met de taken die in de onderneming worden uitge- ces modules se rapportent aux tâches qui sont
voerd. De verschillende opleidingsmodules mogen exécutées dans l'entreprise. Les différents
niet korter duren dan de minimale duur die § 2 modules de formation ne peuvent avoir une durée
voorsch rijft. inférieure à la durée minimale prévue au § 2.
```

### pc124-cao-2023-06-26-training-employment p-2b9cdf98b703bb32d339ba3a (context by lk-52e05ac6-9365-4576-908b-53c657fbc87d)

```text
Artikel 5. De plaatselijke representatieve Article 5. Les organisations représentatives des
werkgeversorganisaties krijgen een prioritaire rol employeurs au plan local ont un rôle prioritaire
toebedeeld bij de promotie van de opleidingscultuur dans la promotion de la culture de formation dans
in de ondernemingen bedoeld in artikel 1 en in de les entreprises visées à l'Article 1er et dans la
bij deze overeenkomst bepaalde opleidings- en te- promotion des régimes de formation et d'emploi
werkstellingsregelingen. déterminés par cette convention.
```

### pc124-cao-2023-06-26-training-employment p-bd21b38d336f5a72df6f8f96 (cited by lk-52e05ac6-9365-4576-908b-53c657fbc87d)

```text
Artikel 6. § 1. Om gebruik te kunnen maken van de Article 6. § 1er• Pour pouvoir accéder aux
verschillende opleidings- en tewerkstellingsre- différents régimes de formation et d'emploi
gelingen die door de bepalingen van deze organisés par les dispositions de cette convention
collectieve arbeidsovereenkomst worden collective de travail, l'employeur visé à l'Article 1er
georganiseerd, moet de in artikel 1 bedoelde est tenu d'utiliser et de compléter le tableau de
werkgever de opleidingstabel gebruiken en formation.
invullen.
Wordt met de opleidingstabel gelijkgesteld de eer- Est assimilée au tableau de formation la première
ste aanvraag om gebruik te kunnen maken van één demande d'accès à l'un des régimes de formation
van de opleidingsstelsels geregeld door deze over- et d'emploi organisés par les dispositions de cette
eenkomst ingediend door een werkgever bedoeld convention introduite par un employeur visé à
in artikel 1. l'Article 1er.
```

### pc124-cao-2023-06-26-training-employment p-578c11adc30f2f026e0cd908 (cited by lk-52e05ac6-9365-4576-908b-53c657fbc87d)

```text
§ 2. Deze opleidingstabel bedoeld in § t, wordt ver- § 2. Le tableau de formation visé au § 1er est
spreid door de lokale werkgeversorganisaties. De diffusé par les organisations patronales locales.
werkgever bedoeld in artikel 1 die de tabel heeft in- Lorsqu'il a été complété par l'employeur visé à
l'Article 1er, ce tableau doit être renvoyé à une
Organisatie opleidings/tewerkstellingsstelsels - CAO - 26/06/2023 - CCT - Organisation régimes formation/emploi -2
gevuld, moet ze terugsturen naar de lokale werkge- organisation patronale locale. Celle-ci transmet le
versorganisatie, die de opleidingstabel vervolgens tableau de formation ensuite au manager régional
overmaakt aan de bevoegde regiomanager van de Constructiv compétent.
Constructiv.
```

### pc124-cao-2023-06-26-training-employment p-874edf3fb28c304322bf1ac0 (context by lk-52e05ac6-9365-4576-908b-53c657fbc87d)

```text
§ 3. De regiomanager van Constructiv neemt § 3. Le manager régional de Constructiv prend
contact op met de werkgever om de contact avec l'employeur afin de mettre en œuvre
opleidingsregelingen aangeduid op de au niveau de l'entreprise les régimes de formation
opleidingstabel bedoeld in § 1 op het niveau van de désignés dans tableau de formation visé au § 1er
onderneming in werking te stellen en om het et de constituer le dossier de formation pour
opleidingsdossier voor de onderneming samen te l'entreprise.
stellen.
Het opleidingsdossier bevat enkel de opleidingsta- Le dossier de formation contient uniquement le
bel bedoeld in § 1 en een kopie van de documenten tableau de formation visé au § 1er et la copie des
nodig voor het in werking stellen van de regelingen documents requis par la mise en œuvre des
aangeduid op de opleidingstabel. régimes visés par le tableau de formation.
```

### pc124-cao-2023-06-26-training-employment p-722e8be5285667509d901cf0 (cited by lk-52e05ac6-9365-4576-908b-53c657fbc87d)

```text
§ 4. Naar analogie van artikel 8 van de collectieve § 4. Par analogie à l'Article 8 de la convention
arbeidsovereenkomst nr. 9 van 9 maart 1972, raad- collective de travail n° 9 du 9 mars 1972,
pleegt de werkgever de syndicale afvaardiging over l'employeur consulte la délégation syndicale sur
de toepassingsmodaliteiten in de onderneming van les modalités d'application dans l'entreprise des
de verschillende opleidingsregelingen aangeduid différents régimes de formation désignés dans le
op de opleidingstabel tableau de formation.
Titel II. Opleiding en tewerkstelling van Titre II. Formation et emploi
jongeren desjeunes
Hoofdstuk 1. Sectoraal referentiekader Chapitre 1. Cadre de référence sectoriel
Artikel7. Het Beheerscomité bedoeld in artikel 23 Article 7. Le Comité de gestion prévu à l'article 23
van de statuten van Constructiv legt het sectoraal des statuts de Constructiv définit le cadre de
referentiekader vast waarin de acties van de référence sectoriel dans lequel les actions des
regionale oriëntatiegroepen bedoeld in Titel V, groupes d'orientation régionaux visés au Titre V,
Hoofdstuk 2 van deze overeenkomst zullen worden Chapitre 2 de cette convention vont s'inscrire pour
ondergebracht om hun strategie te bepalen définir leur stratégie vis-à-vis des jeunes qui suivent
tegenover de jongeren die een alternerende une formation en alternance organisée par les
opleiding volgen georganiseerd door de communautés et les régions et reconnue sur la
gemeenschappen en gewesten en erkend op basis base de l'article 2, § 3 de cette convention.
van artikel 2, § 3 van deze overeenkomst.
```

### pc124-cao-2023-06-26-training-employment p-76ac2562f622e59c80c1413a (context by lk-52e05ac6-9365-4576-908b-53c657fbc87d)

```text
Artikel 8. Om het sectoraal referentiekader te Article 8. Afin de finaliser le cadre de référence
finaliseren, wordt rekening gehouden met de sectoriel, il est tenu compte des objectifs suivants:
volgende doelstellingen:
• het verhogen van het aantal deelnemers aan de • augmenter le nombre de participants aux
stelsels van alternerende opleiding ontwikkeld systèmes de formation en alternance organisés
door de gemeenschappen en gewesten en par les communautés et les régions et
erkend op basis van artikel 2, § 3 van deze reconnus sur la base de l'article 2, § 3 de cette
overeenkomst; convention;
• het verhogen van de doorstroming naar de • accroître la transition vers le secteur de la
bouwsector van jongeren die met succes aan construction des jeunes qui ont participé avec
een alternerend stelsel hebben deelgenomen; succès à ces systèmes de formation en
alternance;
Organisatie opleidings/tewerkstellingsstelsels - CAO - 26/06/2023 - CCT - Organisation régimes formation/emploi -3
II een betere afstemming van het alternerend Il mieux harmoniser ces systèmes d'alternance
stelsel op de bouwrealiteit; avec la réalité de la construction;
II het verbeteren van de kwaliteit van de opleiding; Il améliorer la qualité de la formation;
II het verminderen van het aantal afhakers in deze Il réduire le nombre d'élèves en décrochage dans
alternerende stelsels. ces systèmes d'alternance.
```

### pc124-cao-2025-10-28-rest-days-2026 p-055670c3c6fffe4e4de0a93b (context by lk-5c39045c-33e8-425e-9bf5-6930d5531c70)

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

### pc124-cao-2025-10-28-rest-days-2026 p-efab1d46acad19e07d9efa8c (context by lk-5c39045c-33e8-425e-9bf5-6930d5531c70)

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

### pc124-cao-2025-10-28-rest-days-2026 p-dad0d0d609ca2e400bb7eab3 (cited by lk-5c39045c-33e8-425e-9bf5-6930d5531c70)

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

### pc124-cao-2023-06-26-training-employment p-8501b18fc85e347f45b1ed25 (cited by lk-6453bebd-f0ea-4ab2-8872-f51bf7e30a8f)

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

### pc124-cao-2023-06-26-training-employment p-a4ed2c1628ee403dc0ba43cb (context by lk-6453bebd-f0ea-4ab2-8872-f51bf7e30a8f)

```text
Artikel 42. § 1. Constructiv kent aan Article 42. § 1er. Constructiv octroie aux ouvriers
bouwvakarbeiders, die op vraag van de werkgever, de la construction qui, à la demande de
Organisatie opleidings/tewerkstellingsstelsels - CAO - 26/06/2023 - CCT - Organisation régimes formation/emploi - 16
een winteropleiding volledig hebben gevolgd en l'employeur, ont suivi intégralement et avec fruit
gunstig hebben beëindigd, een opleidingspremie une formation hivernale une prime à la formation
toe van € 55,00 per opleidingsdag van minimaal de 55,00 € par journée de formation de 8 heures
8 uur. au minimum.
```

### pc124-cao-2023-06-26-training-employment p-7c4916a697ae1524159d220e (context by lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

```text
§ 2. Werkgevers die nog betalingen verschuldigd § 2. Les employeurs qui sont débiteurs envers
zijn aan Constructiv, met inbegrip van het stelsel Constructiv, en ce compris le régime des timbres
van de getrouwheids- en weerverletzegels, worden fidélité et intempéries, sont exclus de l'application
uitgesloten van de toepassing van deze sectorale de ce système sectoriel. Le Comité de gestion
regeling. Het in artikel 23 van de statuten van prévu à l'article 23 des statuts de Constructiv
Constructiv bedoelde Beheerscomité staat de autorise le paiement de l'intervention sectorielle
betaling van de sectorale tussenkomst toe aan aux employeurs qui, devenus débiteurs envers
werkgevers die, nadat ze bedragen verschuldigd Constructiv, ont régularisé leur situation.
waren aan Constructiv, hun situatie geregulariseerd
hebben.
Hoofdstuk 6. Gemeenschappelijke Chapitre 6. Dispositions communes
bepalingen
Artikel57. Constructiv is belast met de organisatie Article 57. Constructiv est chargé de
van en de controle op de toepassing van de door l'organisation et du contrôle de l'application des
deze titel georganiseerde opleidingsstelsels. régimes de formation organisés par ce titre.
Artikel58. Het Beheerscomité bedoeld in artikel 23 Article 58. Le Comité de gestion prévu à l'article
van de statuten van Constructiv stelt jaarlijks een 23 des statuts de Constructiv établira un rapport
evaluatieverslag op met de volgende gegevens: d'évaluation annuel qui contiendra les données
suivantes:
• de deelname van alle looncategorieën en leef- • la participation de toutes les catégories
```

### pc124-cao-2023-06-26-training-employment p-4896ce0289f032161d25194e (cited by lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

```text
tijdscategorieën aan de opleidingen; salariales et de toutes les catégories d'âge aux
formations;
• de VCA-opleidingen; • les formations VCA;
• een actieprogramma voor het volgende jaar. • un programme d'action pour l'année suivante.
Artikel59. Indien de werkgever de kosten heeft Article 59. Si, à l'occasion de l'obtention d'un
betaald voor het behalen van een certificaat van certificat de compétences acquises ou d'une
verworven competenties of VCA-attest, dient de attestation VCA, le coût de ce certificat ou de cette
arbeider deze kosten terug te betalen indien hij attestation a été pris en charge par l'employeur,
tijdens het jaar na het behalen van het certificaat of l'ouvrier est tenu de rembourser ce coût si, dans
attest de onderneming vrijwillig verlaat of ontslagen l'année à compter à partir de l'obtention de ce
wordt wegens dringende redenen. certificat ou de cette attestation, il quitte
volontairement l'entreprise ou est licencié pour
motif grave.
Organisatie opleidings/tewerkstellingsstelsels - CAO - 26/06/2023 - CCT - Organisation régimes formation/emploi - 21
```

### pc124-cao-2023-06-26-training-employment p-ce8d444012dc6704ab7a7acd (cited by lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

```text
Artikel 60. Op het ogenblik dat de arbeider een Article 60. Au moment où l'ouvrier suit une
opleiding volgt, kan een scholingsbeding bij de formation, une clause d'écolage peut être ajoutée
arbeidsovereenkomst worden gevoegd overeen- au contrat de travail conformément à l'article 22bis
komstig artikel 22bis in de wet op de dans la loi du 3 juillet 1978 sur les contrats de
arbeidsovereenkomsten van 3 juli 1978. travail.
Titel IV - Aanvullende stelsels en Titre IV. Régimes et mesures
maatregelen ter bevordering van de complémentaires de promotion de
tewerkstelling l'emploi
Hoofdstuk 1. Ontwikkeling van specifieke Chapitre 1er• Développement de
opleidingsprogramma's programmes spécifiques de formation
Afdeling 1. De opleiding van ongeschoolde Section 1. Formation des travailleurs non quali-
arbeiders fiés
```

### pc124-cao-2023-06-26-training-employment p-1674c477262a19cf2ed8a9d4 (context by lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07, lk-88086299-df3e-4dad-bac4-7b5dd048826b)

```text
Artikel 61. Constructiv stelt specifieke Article 61. Constructiv établit des modules
opleidingsmodules op die afgestemd zijn op de spécifiques de formation adaptés aux ouvriers des
arbeiders van de in artikel 1 bedoelde entreprises visées à l'article 1er qui ne disposent
ondernemingen die geen enkele d'aucune qualification professionnelle.
beroepsbekwaamheid hebben.
Het Beheerscomité bedoeld in artikel 23 van de Le Comité de gestion prévu à l'article 23 des
statuten van Constructiv spreekt zich uit over de statuts de Constructiv se prononce sur la nature et
aard en de duur van deze bij lid 1 bedoelde la durée des modules spécifiques visées à
specifieke modules. l'alinéa 1er.
Afdeling 2. De tewerkstellings- of opleidings- Section 2. Les primes à l'emploi ou à la forma-
premies tion
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-b36aa9abe8b2f8d01317d50b (context by lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

```text
artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf; Vu la demande de la Commission paritaire de la construction;
Op de voordracht van de Minister van Werk, Sur la proposition du Ministre du Travail,
Hebben Wij besloten en besluiten Wij : Nous avons arrêté et arrêtons :
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-0c8e2ed747542323c4706280 (cited by lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail
overgenomen collectieve arbeidsovereenkomst van 26 juni 2023, gesloten du 26 juin 2023, reprise en annexe, conclue au sein de la Commission
in het Paritair Comité voor het bouwbedrijf, betreffende de organisatie paritaire de la construction, relative à l’organisation des régimes de
van opleidings- en tewerkstellingsstelsels. formation et d’emploi.
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-3af220cdf5396c6fc0236d2c (context by lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering Art. 2. Le ministre qui a le Travail dans ses attributions est chargé de
van dit besluit. l’exécution du présent arrêté.
Gegeven te L’lle-d’Yeu, 12 augustus 2024. Donné à L’lle-d’Yeu, le 12 aoù̂t 2024.
FILIP PHILIPPE
Van Koningswege : Par le Roi :
De Minister van Werk, Le Ministre du Travail,
P.-Y. DERMAGNE P.-Y. DERMAGNE
Nota Note
(1) Verwijzing naar het Belgisch Staatsblad : (1) Référence au Moniteur belge :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969. Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969.
Bijlage Annexe
Paritair Comité voor het bouwbedrijf Commission paritaire de la construction
Collectieve arbeidsovereenkomst van 26 juni 2023 Convention collective de travail du 26 juin 2023
Organisatie van opleidings- en tewerkstellingsstelsels (Overeenkomst Organisation des régimes de formation et d’emploi (Convention
geregistreerd op 21 augustus 2023 onder het nummer 181689/CO/124) enregistrée le 21 août 2023 sous le numéro 181689/CO/124)
TITEL I. — Algemene bepalingen TITRE I. — Dispositions générales
HOOFDSTUK I. — Toepassingsgebied, referenties en definities CHAPITRE Ier. — Champ d’application, références et définitions
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-29cb04cc16e9964cbf6c29ff (context by lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

```text
Art. 58. Het beheerscomité bedoeld in artikel 23 van de statuten van Art. 58. Le comité de gestion prévu à l’article 23 des statuts de
Constructiv stelt jaarlijks een evaluatieverslag op met de volgende Constructiv établira un rapport d’évaluation annuel qui contiendra les
gegevens : données suivantes :
- de deelname van alle looncategorieën en leeftijdscategorieën aan de - la participation de toutes les catégories salariales et de toutes les
opleidingen; catégories d’âge aux formations;
- de VCA-opleidingen; - les formations VCA;
- een actieprogramma voor het volgende jaar. - un programme d’action pour l’année suivante.
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-c2b02aba753f12e84d37f0ee (cited by lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

```text
Art. 59. Indien de werkgever de kosten heeft betaald voor het Art. 59. Si, à l’occasion de l’obtention d’un certificat de compétences
behalen van een certificaat van verworven competenties of VCA-attest, acquises ou d’une attestation VCA, le coût de ce certificat ou de cette
dient de arbeider deze kosten terug te betalen indien hij tijdens het jaar attestation a été pris en charge par l’employeur, l’ouvrier est tenu de
na het behalen van het certificaat of attest de onderneming vrijwillig rembourser ce coût si, dans l’année à compter à partir de l’obtention de
verlaat of ontslagen wordt wegens dringende redenen. ce certificat ou de cette attestation, il quitte volontairement l’entreprise
ou est licencié pour motif grave.
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-68b43383ad0fca03262c0083 (context by lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

```text
Art. 60. Op het ogenblik dat de arbeider een opleiding volgt, kan Art. 60. Au moment où l’ouvrier suit une formation, une clause
een scholingsbeding bij de arbeidsovereenkomst worden gevoegd d’écolage peut être ajoutée au contrat de travail conformément à
overeenkomstig artikel 22bis in de wet op de arbeidsovereenkomsten l’article 22bis dans la loi du 3 juillet 1978 sur les contrats de travail.
van 3 juli 1978.
TITEL IV. — Aanvullende stelsels en maatregelen ter bevordering TITRE IV. — Régimes et mesures complémentaires de promotion
van de tewerkstelling de l’emploi
HOOFDSTUK I. — Ontwikkeling van specifieke opleidingsprogramma’s CHAPITRE Ier. — Développement de programmes spécifiques de formation
Afdeling 1. — De opleiding van ongeschoolde arbeiders Section 1re. — Formation des travailleurs non qualifiés
```

### employment-contracts-act-1978 p-a851ebcda6c7c46f0e521e57 (context by lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

```text
Art. 22. De werkgever is aansprakelijk voor het gebrekkig werk, te wijten aan de slechte hoedanigheid van de door hem geleverde grondstoffen, gegevens, gereedschappen of apparatuur.
```

### employment-contracts-act-1978 p-038e741e60ed092ad4665868 (cited by lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

```text
Art. 22bis.<Ingevoegd bij W 2006-12-27/32, art. 179; Inwerkingtreding : 07-01-2007> � 1. Onder scholingsbeding wordt verstaan het beding waarbij de werknemer, die gedurende de uitvoering van zijn arbeidsovereenkomst een vorming volgt op kosten van de werkgever, zich ertoe verbindt om aan deze laatste een gedeelte van de vormingskosten terug te betalen ingeval hij de onderneming verlaat voor het einde van de overeengekomen periode.
Bij collectieve arbeidsovereenkomst gesloten in het bevoegde paritair comit� en algemeen verbindend verklaard door de Koning kunnen bepaalde categorie�n van werknemers en/of vormingen worden uitgesloten van de toepassing van het scholingsbeding.
� 2. Op straffe van nietigheid moet het beding schriftelijk worden vastgesteld, voor elke werknemer afzonderlijk ten laatste op het moment waarop de door het betrokken beding beoogde vorming een aanvang neemt.
Het kan enkel worden bepaald in het kader van een arbeidsovereenkomst gesloten voor onbepaalde duur.
� 3. Het geschrift moet het volgende bevatten :
1� een omschrijving van de overeengekomen vorming, de duur van de vorming en de plaats waar de vorming zal doorgaan;
2� de kost van deze vorming of in het geval waarin de kost niet kan worden bepaald in zijn geheel, de kostenelementen die toelaten om de waarde te schatten van de vorming; de vergoeding verschuldigd aan de werknemer in het kader van de uitvoering van de arbeidsovereenkomst evenals verplaatsings- of verblijfskosten kunnen geen onderdeel vormen van de vormingskost;
3� de begindatum en de geldingsduur van het scholingsbeding vastgesteld overeenkomstig paragraaf 5. Indien de vorming aanleiding geeft tot het afleveren van een attest, valt de begindatum van de gelding van het scholingsbeding samen met de aflevering daarvan;
4� het terug te betalen bedrag van een gedeelte van de scholingskosten dat ten laste is genomen door de werkgever met betrekking tot dewelke de werknemer zich ertoe verbindt deze te betalen na afloop van de vorming, dit bedrag wordt op degressieve wijze uitgedrukt in functie van de geldingsduur van het scholingsbeding; dit bedrag mag niet hoger liggen dan de grenzen vastgesteld door paragraaf 5.
De Koning kan, op voorstel van het bevoegde paritair orgaan, voormelde bepalingen wijzigen of vervolledigen.
� 4. Het scholingsbeding wordt geacht onbestaande te zijn :
- wanneer het jaarloon 16 100 euro niet overschrijdt;
- wanneer het niet gaat om een specifieke vorming die toelaat om nieuwe professionele competenties te verwerven die desgevallend ook buiten de onderneming kunnen gevaloriseerd worden;
[3 - wanneer de aan de werknemer gegeven vorming voortvloeit uit een wettelijke of reglementaire bepaling om het beroep waarvoor de werknemer werd aangeworven uit te oefenen;
- wanneer de vorming geen duur van 80 uren bereikt of een waarde gelijk aan het dubbel van het gemiddeld minimum maandinkomen, zoals vastgesteld, voor de werknemers van [5 18 jaar of meer]5, bij collectieve arbeidsovereenkomst gesloten door de Nationale Arbeidsraad.]3
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 28.580 EUR <VARIA 2007-11-30/31, art. M, Inwerkingtreding : 01-01-2008>>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 29.729 EUR <VARIA 2008-11-12/30, art. M, Inwerkingtreding : 01-01-2009>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 30.327 EUR <VARIA 2009-10-27/01, art. M; Inwerkingtreding : 01-01-2010>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 30.535 EUR )<VARIA 2010-11-12/14, art. M; Inwerkingtreding : 01-01-2011>
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 31.467 EUR <VARIA 2011-11-22/01, art. M, 075; Inwerkingtreding : 01-01-2012>)
```

### employment-contracts-act-1978 p-a31121073cf382246b87969b (cited by lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

```text
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 32.254 EUR <VARIA 2012-10-23/04, art. M; Inwerkingtreding : 01-01-2013>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 32.886 EUR <VARIA 2013-10-25/01, art. M; Inwerkingtreding : 01-01-2014>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 33.203 EUR <VARIA 2014-12-09/01, art. M; Inwerkingtreding : 01-01-2015>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 33.221 EUR <VARIA 2015-11-04/01, art. M; Inwerkingtreding : 01-01-2016>)
� 5. De geldingsduur van het scholingsbeding mag niet meer dan drie jaar bedragen en moet worden vastgesteld rekening houdend met de kost en de duur van de vorming.
Het bedrag van terugbetaling verschuldigd door de werknemer ingeval de duur overeengekomen in het scholingsbeding niet wordt gerespecteerd mag niet meer bedragen dan :
- 80 % van de vormingskost ingeval van vertrek van de werknemer voor 1/3 van de overeengekomen periode;
- 50 % van de vormingskost ingeval van vertrek van de werknemer tussen 1/3 en uiterlijk 2/3 van de overeengekomen periode;
- 20 % van de vormingskost ingeval van vertrek van de werknemer na 2/3 van de overeengekomen periode.
In elk geval mag dit bedrag nooit meer dan 30 % van het jaarlijks loon van de werknemer bedragen.
� 6. Het scholingsbeding heeft geen uitwerking wanneer een einde wordt gesteld aan de overeenkomst, hetzij [1 gedurende de eerste zes maanden vanaf de aanvang van de overeenkomst]1, hetzij na deze periode door de werkgever zonder dringende reden, of door de werknemer omwille van een dringende reden.
Het scholingsbeding heeft geen uitwerking wanneer de arbeidsovereenkomst wordt be�indigd in het kader van een herstructurering zoals bedoeld door de wet van 23 december 2005 betreffende het generatiepact en zijn uitvoeringsbesluiten.
� 7. De werknemer blijft de bezitter van zijn diploma's of certificaten en moet beschikken over het origineel of een door de opleidingsinstantie gewaarmerkt afschrift of het scholingsbeding al dan niet uitwerking heeft.
[2 � 8. [4 De voorwaarden in paragraaf 4, eerste en derde gedachtestreepje, zijn niet van toepassing]4 indien het scholingsbeding betrekking heeft op een opleiding voor een beroep dat of een functie die voorkomt op de lijsten van knelpuntberoepen of moeilijk in te vullen functies van de Gewesten. De plaats van tewerkstelling bepaalt welke van deze lijsten van toepassing is.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad en na advies van de Nationale Arbeidsraad, een lijst opmaken die afwijkt van de lijsten zoals vermeld in het eerste lid.]2
[6 � 9. De opleidingen voorzien in artikel 21 van de wet van 7 oktober 2022 houdende gedeeltelijke omzetting van Richtlijn (EU) 2019/1152 van het Europees Parlement en van de Raad van 20 juni 2019 betreffende transparante en voorspelbare arbeidsvoorwaarden in de Europese Unie kunnen niet het voorwerp uitmaken van een scholingsbeding.]6
----------
(1)<W 2013-12-26/08, art. 13, 080; Inwerkingtreding : 01-01-2014>
(2)<W 2018-10-14/15, art. 2, 091; Inwerkingtreding : 10-11-2018>
(3)<W 2019-04-07/06, art. 13, 094; Inwerkingtreding : 29-04-2019>
```

### employment-contracts-act-1978 p-94cb15ee6fa1a523e8d43bef (context by lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

```text
(4)<W 2019-04-07/06, art. 14, 094; Inwerkingtreding : 29-04-2019>
(5)<W 2022-05-08/02, art. 17, 103; Inwerkingtreding : 01-04-2022; Opheffing : 30-06-2022>
(6)<W 2022-10-07/09, art. 22, 105; Inwerkingtreding : 10-11-2022>
```

### employment-contracts-act-1978 p-445f55e2ce3e3b5f034c665d (context by lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

```text
Art. 5bis. <Ingevoegd bij W 1993-06-10/32, art. 13, 029; Inwerkingtreding : 10-07-1993> Bijkomende dienstprestaties die in uitvoering van een aannemingsovereenkomst worden uitgevoerd, worden geacht te zijn uitgevoerd op basis van een arbeidsovereenkomst zonder dat het bewijs van het tegendeel kan worden geleverd, wanneer diegene die de diensten uitvoert en diegene voor wie hij die uitvoert, verbonden zijn door een arbeidsovereenkomst voor het uitvoeren van gelijkaardige prestaties.
```

### employment-contracts-act-1978 p-46aa00c0ca055ed8df1ce0d9 (cited by lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

```text
Art. 6. Alle met de bepalingen van deze wet en van haar uitvoeringsbesluiten strijdige bedingen zijn nietig voor zover zij ertoe strekken de rechten van de werknemer in te korten of zijn verplichtingen te verzwaren.
```

### employment-contracts-act-1978 p-ce2dd41a05b3df89c035d6bb (context by lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

```text
Art. 7. De arbeidsovereenkomst wordt gesloten hetzij voor een bepaalde tijd of voor een duidelijk omschreven werk, hetzij voor onbepaalde tijd.
Zij kan nooit voor het leven worden gesloten.
```

### collective-agreements-act-1968 p-3c6444b488166fbcc6140a58 (context by lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

```text
Art. 50/2.
<Opgeheven bij W 2013-07-12/05, art. 3, 027; Inwerkingtreding : 01-07-2013>
HOOFDSTUK IV. _ BRONNEN VAN DE VERBINTENISSEN IN DE ARBEIDSBETREKKINGEN TUSSEN WERKGEVERS EN WERKNEMERS.
```

### collective-agreements-act-1968 p-920f95048c6992602c4a3b16 (cited by lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

```text
Art. 51. De hiërarchie van de bronnen der verbintenissen in de arbeidsbetrekkingen tussen werkgevers en werknemers is als volgt vastgesteld :
1. de dwingende bepalingen van de wet;
2. de algemeen verbindend verklaarde collectieve arbeidsovereenkomsten in volgende orde :
a) de overeenkomsten gesloten in de Nationale Arbeidsraad;
b) de overeenkomsten gesloten in een paritair comité;
c) de overeenkomsten gesloten in een paritair subcomité;
3. de niet algemeen verbindend verklaarde collectieve arbeidsovereenkomsten, wanneer de werkgever de overeenkomst ondertekend heeft of aangesloten is bij een organisatie die deze overeenkomsten heeft ondertekend, in volgende orde :
a) de overeenkomsten gesloten in de Nationale Arbeidsraad;
b) de overeenkomsten gesloten in een paritair comité;
c) de overeenkomsten gesloten in een paritair subcomité;
d) de overeenkomsten gesloten buiten een paritair orgaan;
4. de geschreven individuele overeenkomst;
5. de niet algemeen verbindend verklaarde collectieve arbeidsovereenkomst, gesloten in een paritair orgaan, wanneer de werkgever, hoewel hij de overeenkomst niet ondertekend heeft of niet aangesloten is bij een organisatie die deze heeft ondertekend, behoort tot het ressort van het paritair orgaan waarin de overeenkomst is gesloten;
6. het arbeidsreglement;
7. de aanvullende bepalingen van de wet;
8. de mondelinge individuele overeenkomst;
9. het gebruik.
```

### collective-agreements-act-1968 p-2f84901b25f47bcff4ec264d (context by lk-64b2c2dc-bb57-4f69-9772-cae8ca950e07)

```text
Art. 51/1. [1 § 1. Voor de toepassing van dit artikel wordt verstaan onder:
1° Paritair comité: paritair comité of paritair subcomité:
2° Het oude paritair comité: het paritair comité of paritair subcomité waartoe de werkgevers en werknemers behoren voor deze wijzigingen;
3° Het nieuwe paritair comité: het paritair comité of paritair subcomité waartoe de werkgevers en werknemers behoren na deze wijzigingen;
§ 2. Wanneer de Koning de werkingssfeer van een paritair comité wijzigt of opheft of een paritair comité opricht op basis van de artikelen 35 tot 37, bepaalt hij, op eenparig advies van het oude paritair comité, de koninklijke besluiten inzake de loon- of arbeidsvoorwaarden in de schoot van het oude paritair comité, die van toepassing blijven na deze wijzigingen, alsook de werkgevers en werknemers die aan deze besluiten zijn onderworpen;
§ 3. Bij gebreke aan een eenparig advies van het oude paritair comité, uitgebracht vóór de inwerkingtreding van het op basis van de artikelen 35 tot 37 aangenomen koninklijk besluit, blijven de van het oude naar het nieuwe paritair comité overgegane werkgevers en werknemers onderworpen aan de op basis van de arbeidswetgeving aangenomen koninklijke besluiten tot vaststelling van loon- en arbeidsvoorwaarden binnen het oude paritair comité die op het ogenblik van de overgang op hen van toepassing zijn, totdat deze besluiten worden opgeheven of gewijzigd.]1
----------
(1)<Ingevoegd bij W 2022-12-26/27, art. 5, 034; Inwerkingtreding : 01-01-2023>
HOOFDSTUK V. _ TOEZICHT EN STRAFBEPALINGEN.
AFDELING I. _ TOEZICHT.
```

### pc124-cao-2023-06-26-training-employment p-7e4ca40d36f39d802880912a (cited by lk-7e43de17-2561-432b-b438-a77f016a5a3d)

```text
§ 2. Het opleidingscentrum moet ervoor zorgen dat § 2. Le centre de formation s'assure que le
de lesgever over de nodige competenties beschikt formateur dispose des compétences nécessaires
met betrekking tot de opleidingsinhoud en met relatives au contenu de la formation ainsi que des
betrekking tot de noodzakelijke pedagogische aptitudes pédagogiques nécessaires. Ces
vaardigheden. Deze pedagogische vaardigheden aptitudes pédagogiques seront adaptées à la
zullen worden afgestemd op de digitale aard van de nature digitale de la formation.
opleiding.
```

### pc124-cao-2023-06-26-training-employment p-2ebe6be4272acfa6802767ea (context by lk-7e43de17-2561-432b-b438-a77f016a5a3d)

```text
§ 3. Het opleidingscentrum eontroleert de interactie § 3. Le centre de formation vérifie l'interaction
tussen de lesgever en de cursisten. Ook wordt entre le formateur et les participants. " vérifie
Organisatie opleidings/tewerkstellingsstelsels - CAO - 26/06/2023 - CCT - Organisation régimes formation/emploi - 11
gecontroleerd of de lesgever hier tijdens de également que le formateur y accorde une
opleiding bijzondere aandacht aan besteedt. attention particulière durant la session de
formation.
```

### pc124-cao-2023-06-26-training-employment p-44f849a4699c3a027341e84f (context by lk-88086299-df3e-4dad-bac4-7b5dd048826b)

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

### pc124-cao-2023-06-26-training-employment p-8753e065b64a9ad6903795aa (cited by lk-88086299-df3e-4dad-bac4-7b5dd048826b)

```text
Artikel 38. § 1. Binnen de grenzen van de Article 38. § 1er. Dans les limites des disponibilités
beschikbare middelen en mits de in deze afdeling budgétaires et moyennant le respect des
vastgestelde voorwaarden worden nageleefd, kent conditions fixées dans cette section, Constructiv
Constructiv aan de bij artikel 1 bedoelde octroie aux entreprises visées à l'article 1er une
ondernemingen een forfaitaire sectorale intervention sectorielle forfaitaire dans la formation
tussenkomst in de kosten van de weekdagopleiding en semaine. Cette intervention couvre
toe. Deze tussenkomst dekt de tussenkomst in de l'intervention dans le coût salarial ainsi que
loonkosten en de tussenkomst in de l'intervention dans les frais de formation.
opleidingskosten.
```

### pc124-cao-2023-06-26-training-employment p-39e341f6ed237686f61fb2bb (cited by lk-88086299-df3e-4dad-bac4-7b5dd048826b)

```text
§ 2. Als het aantalopleidingsuren gevolgd per § 2. Lorsque le nombre d'heures de formation
werknemer en per jaar dat begint op 1 september suivies par travailleur et par année débutant le t=
en eindigt op 31 augustus van het volgende septembre et se terminant le 31 août de l'année
kalenderjaar niet de minimumduur bereikt van de civile suivante n'atteint pas la durée minimale des
opleidingen erkend in het kader van de regeling formations reconnues dans le cadre de la
betaald educatief verlof georganiseerd door réglementation du congé-éducation payé organisé
afdeling 6 van hoofdstuk 4 van de herstelwet van par la section 6 du chapitre 4 de la loi de
22 januari 1985 houdende sociale bepalingen, is de redressement du 22 janvier 1985 contenant des
forfaitaire sectorale tussenkomst bedoeld bij § 1 dispositions sociales, l'intervention sectorielle
gelijk aan € 25 per effectief gevolgd opleidingsuur. forfaitaire visée au §1er est égale à 25,00 € par
heure de formation effectivement suivie.
```

### pc124-cao-2023-06-26-training-employment p-a0cf04c5a4c5e83d7d9be0f2 (context by lk-88086299-df3e-4dad-bac4-7b5dd048826b)

```text
§ 3. Het in artikel 23 van de statuten van Constructiv § 3. Le Comité de gestion prévu à l'article 23 des
bedoelde Beheerscomité legt de betalings- statuts de Constructiv arrête les modalités et délai
modaliteiten en -termijn voor de sectorale du paiement de l'intervention sectorielle. Les
tussenkomst vast. Werkgevers die nog betalingen employeurs qui sont débiteurs envers Constructiv,
aan Constructiv verschuldigd zijn, met inbegrip van en ce compris le régime des timbres fidélité et
het stelsel van de getrouwheids- en intempéries, sont exclus de l'intervention
Organisatie opleidings/tewerkstellingsstelsels - CAO - 26/06/2023 - CCT - Organisation régimes formation/emploi - 13
weerverletzegels, worden uitgesloten uit de sectorielle. Le Comité de gestion prévu à l'article
sectorale tussenkomst. Het in artikel 23 van de 23 des statuts de Constructiv autorise le paiement
statuten van Constructiv bedoelde Beheerscomité de l'intervention sectorielle aux employeurs qui,
staat de betaling van de sectorale tussenkomst toe devenus débiteurs envers Constructiv, ont
aan werkgevers die, nadat ze bedragen régularisé leur situation.
verschuldigd waren aan Constructiv, hun situatie
geregulariseerd hebben.
```

### pc124-cao-2023-06-26-training-employment p-f7fc84102933a3948a1111c5 (cited by lk-88086299-df3e-4dad-bac4-7b5dd048826b)

```text
Artikel 39. § 1. Onder voorbehoud van Article 39. § 1er. Sous réserve de ratification par la
bekrachtiging door het Paritair Comité voor het Commission paritaire de la construction,
Bouwbedrijf erkent Constructiv de opleidingen die Constructiv procède à la reconnaissance des
worden georganiseerd in uitvoering van dit formations organisées en exécution de ce chapitre
hoofdstuk met het oog op de toepassing van de en vue de l'application du régime du congé-
regeling betaald educatief verlof georganiseerd éducation payé organisé par la section 6 du
door afdeling 6 van hoofdstuk 4 van de herstelwet chapitre 4 de la loi de redressement du 22 janvier
van 22 januari 1985 houdende sociale bepalingen. 1985 contenant des dispositions sociales.
```

### pc124-cao-2023-06-26-training-employment p-c35714797f77995720b5c52e (context by lk-88086299-df3e-4dad-bac4-7b5dd048826b)

```text
§ 2. Een sectoraal stelsel van "terugbetaling- § 2. Un système sectoriel de "remboursement-
indeplaatsstelling" wordt in werking gesteld in het subrogation" est mis en œuvre dans le cadre de
kader van de toepassing van de bij paragraaf 1 l'application des régimes visés au § 1er. Les
bepaalde regelingen. Werkgevers die nog employeurs qui sont débiteurs envers Constructiv,
betalingen aan Constructiv verschuldigd zijn, met en ce compris le régime des timbres fidélité et
inbegrip van het stelsel van de getrouwheids- en intempéries, sont exclus de l'application de ce
weerverletzegels, worden uitgesloten uit de système sectoriel. Le Comité de gestion prévu à
toepassing van deze sectorale regeling. Het in l'article 23 des statuts de Constructiv autorise le
```

### pc124-cao-2023-06-26-training-employment p-d57322cd80af73a590db0f59 (cited by lk-88086299-df3e-4dad-bac4-7b5dd048826b)

```text
Artikel 62. § 1. Een afzonderlijke collectieve Article 62. § 1er• Une convention collective de tra-
arbeidsovereenkomst regelt de toekenning van te- vail distincte réglemente l'octroi de primes à
werkstellings- of opleidingspremies aan de werkge- l'emploi ou à la formation aux employeurs de la
vers van de bouwen aan hun arbeiders. construction et à leurs ouvriers.
```

### pc124-cao-2023-06-26-training-employment p-555e421c80be5b00d277b00b (context by lk-88086299-df3e-4dad-bac4-7b5dd048826b)

```text
§ 2. Voor de opleidingsdagen die worden georgani- § 2. Pour les journées de formation organisées en
seerd bij toepassing van de bij hoofdstuk 2 van titel application des régimes de formation définis par le
III van deze overeenkomst bepaalde Chapitre 2 du Titre III de cette convention, les
opleidingsregelingen hebben de arbeiders geen ouvriers n'ont pas droit à l'octroi des primes
recht op de premies voorzien in de bij § 1 bedoelde déterminées par la convention collective de travail
collectieve arbeidsovereenkomst. visée au § 1er.
```

### pc124-cao-2023-06-26-training-employment p-d1d1d62079cd7d9b69906056 (cited by lk-88086299-df3e-4dad-bac4-7b5dd048826b)

```text
§ 3. De bij artikels 38 en 39 van deze overeenkomst § 3. Les avantages visés aux articles 38 et 39 de
bedoelde voordelen mogen niet worden cette convention ne peuvent pas être cumulés
gecumuleerd met de premies die werden avec les primes déterminées par la convention
vastgesteld bij de bij § 1 bedoelde collectieve ar- collective de travail visée au § 1er.
beidsovereenkomst.
Hoofdstuk 2. De initiatieven ten voordele Chapitre 2. Les actions en faveur de
van de specifieke risicogroepen groupes à risques spécifiques
Afdeling 1 :Veortzettingvan Ge~inspanningen Section1;Poursuitedesefforts
```

### pc124-cao-2023-06-26-training-employment p-780f33dd47da25458de9aefa (context by lk-88086299-df3e-4dad-bac4-7b5dd048826b)

```text
Artikel 63. De inspanningen ten voordele van de Article 63. Les efforts en faveur des "groupes à
"risicogroepen bouw" die worden geleverd in risques construction", entrepris en application des
Organisatie opleidings/tewerkstellingsstelsels - CAO - 26/06/2023 - CCT - Organisation régimes formation/emploi - 22
toepassing van de opeenvolgende conventions successives relatives à l'insertion
overeenkomsten over de duurzame durable, la réinsertion et la formation
beroepsintegratie, herintegratie en opleiding van professionnelle des groupes à risques, seront
risicogroepen, worden voortgezet gedurende de poursuivis durant la période d'application de cette
toepassingsperiode van deze overeenkomst. convention.
De in lid 1 bedoelde inspanningen hebben hoofdza- Les efforts vises à l'alinéa 1er portent
kelijk betrekking op de inschakeling van onge- principalement sur l'insertion des jeunes peu ou
schoolde of laaggeschoolde jongeren, op de oplei- non qualifiés, sur la formation des travailleurs peu
ding van laaggeschoolde arbeiders en op de qualifiés et sur le développement d'actions de
ontwikkeling van gezamenlijke initiatieven met het partenariat avec les réseaux d'enseignement.
onderwijs.
Een collectieve arbeidsovereenkomst over de Une convention collective de travail relative à l'in-
integratie, herintegratie en opleiding van risico- sertion, la réinsertion et la formation profession-
groepen omschrijft nader de inhoud van de in de nelle des groupes à risques précise le contenu des
vorige leden bedoelde inspanningen. efforts, visés aux alinéas précédents.
```

### pc124-cao-2022-02-10-rest-days p-fb1097c0c76ef58b59118a57 (context by lk-91adaa61-07cf-4029-bf50-627f393d7fb1)

```text
artikel 3, tweede lid, 2° en 3°. de l'article 3, alinéa 2, 2° et 3°.
Bij beëindiging van de arbeidsovereenkomst, moet Lorsque le contrat de travail prend fin, l'employeur
de werkgever het aantal niet-toegekende doit mentionner sur le certificat de chômage
inhaalrustdagen vermelden op het bewijs van complet C4 le nombre de jours de repos
volledige werkloosheid C4. compensatoire qui n'ont pas été octroyés.
```

### pc124-cao-2022-02-10-rest-days p-8b26ccb2af59379de39b8cf6 (cited by lk-91adaa61-07cf-4029-bf50-627f393d7fb1)

```text
Artikel 5. § 1. De in artikel 2 bedoelde rustdagen Article 5. § 1. Les jours de repos visés à l'article 2
schorsen de uitvoering van de suspendent l'exécution du contrat de travail et
arbeidsovereenkomst en geven recht op een donnent droit à une indemnité forfaitaire
dagelijkse forfaitaire vergoeding die gelijk is aan de quotidienne égale à l'allocation de chômage,
werkloosheidsuitkering, vermeerderd met de augmentée de l'allocation complémentaire de
aanvullende werkloosheidsuitkering die door chômage octroyée par Constructiv.
Constructiv wordt toegekend.
```

### pc124-cao-2022-02-10-rest-days p-6ddbba8c9dcac8203a633a84 (context by lk-91adaa61-07cf-4029-bf50-627f393d7fb1)

```text
§ 2. Deze vergoeding valt ten laste van Constructiv § 2. Cette indemnité est à charge de Constructiv et
en wordt betaald door de organisaties die deze cao est payée par les organisations signataires de cette
ondertekenen en door de Patronale Dienst bedoeld CCT et par l'Office patronal visé à l'article 12 des
bij artikel 12 van de statuten van Constructiv, aan statuts de Constructiv, aux ouvriers qui, à la date du
de arbeiders die op datum van de rustdag door een jour de repos, sont liés par un contrat de travail à un
arbeidsovereenkomst gebonden zijn aan een bij employeur visé à l'article 1er.
```

### pc124-cao-2022-02-10-rest-days p-5d59cb5de6df8a6254eb1877 (context by lk-91adaa61-07cf-4029-bf50-627f393d7fb1)

```text
artikel 1 bedoelde werkgever.
```

### pc124-cao-2022-02-10-rest-days p-a798e20fd2ec14b4e5764a0f (cited by lk-91adaa61-07cf-4029-bf50-627f393d7fb1)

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

### pc124-cao-2022-02-10-rest-days p-2f66355efddd9498a0c17cc4 (context by lk-91adaa61-07cf-4029-bf50-627f393d7fb1)

```text
§ 4. Deze vergoeding wordt pro rata temporis toege- § 4. Cette indemnité est octroyée pro rata temporis
kend aan de arbeiders die verbonden zijn geweest aux ouvriers qui ont été liés par un contrat de travail
voor een bepaalde tijd van minstens 3 maanden en à durée déterminée d'au moins 3 mois et qui sont
in volledige onvrijwillige werkloosheid zijn tijdens de en chômage involontaire complet au moment de la
periode van de rustdagen. période des jours de repos.
Hoofdstuk 3 - Bijzondere bepalingen Chapitre 3 - Dispositions particulières
```

### pc124-cao-2023-06-26-training-employment p-177ed527e5742e84cee5e772 (context by lk-95942fdc-06ba-48f3-825e-056b16107724)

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

### pc124-cao-2023-06-26-training-employment p-25e088715bef206eaaddba10 (cited by lk-95942fdc-06ba-48f3-825e-056b16107724)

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

### pc124-cao-2023-06-26-training-employment p-e87364401f58e911993b397b (context by lk-95942fdc-06ba-48f3-825e-056b16107724)

```text
centrum als van thuis uit, een opleiding te volgen.
Deze kan door de arbeider worden gevolgd in een Elle peut être suivie par l'ouvrier dans un centre de
opleidingscentrum dat voldoet aan de voorwaarden formation répondant aux conditions fixées dans
van deze collectieve arbeidsovereenkomst of in de cette convention collective ou dans les locaux de
lokalen van de onderneming. Om de kwaliteit van l'entreprise. Afin d'assurer une formation de
de opleiding te vrijwaren, mag het aantal qualité, le nombre de participants ne peut
deelnemers niet meer dan 20 bedragen. dépasser 20 personnes.
```

### pc124-cao-2023-06-26-training-employment p-3550d1190688d5db423e9fb8 (context by lk-980b24a1-2a8e-4202-8cee-cfe65f348610)

```text
§ 3. Constructiv kan een aanvullende opleiding voor § 3. Constructiv peut élaborer une formation
de meester-mentor uitwerken. Het beheerscomité complémentaire pour le maître-mentor. Le Comité
bedoeld in artikel 23 van de statuten van de gestion prévu à l'article 23 des statuts de
Organisatie opleidings/tewerkstellingsstelsels - CAO - 26/06/2023 - CCT - Organisation régimes formation/emploi - 18
Gonstructiv wordt belast met de validering van deze Gonstructiv est chargé de valider cette formation
aanvullende opleiding. complémentaire.
```

