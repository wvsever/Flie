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
  "seconds": 12.0,
  "detail": "run by the remote factory executor at c0b04d2bca33431c6f4c749c39a62bdf65973fb1"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.1,
  "detail": "run by the remote factory executor at c0b04d2bca33431c6f4c749c39a62bdf65973fb1"
 }
]
```

## lk-01d1e553-8c05-4534-b4a5-2415e51cf5a6

- inputSha256: `c4f3b94ba2dbaa9ab0229dfb5ef2c501c01223db93844fa407be1ae5e3b6e280`
- dependencyDigests: `{}`
- passages: pc124-cao-2023-06-26-training-employment/p-cf39f09ed427c49b601cdcd2 (context), pc124-cao-2023-06-26-training-employment/p-dde4b794acaa9f932734d747 (cited), pc124-cao-2023-06-26-training-employment/p-c56e65ae6cf9d2cbfbdb2c0a (context), pc124-cao-2023-06-26-training-employment/p-a30926d0d57a846bf15aa443 (cited), pc124-cao-2023-06-26-training-employment/p-6b7e2af6ff3ae44ea396e65a (cited), pc124-cao-2023-06-26-training-employment/p-d7d4bc7190bf0c91070f635d (context), pc124-cao-2023-06-26-training-employment/p-9e70c505d1ebf27a9aeb4366 (cited), pc124-cao-2023-06-26-training-employment/p-56375bf9e2c1c74657e012ea (context), pc124-cao-2023-06-26-training-employment/p-1cf8d2a2b908a6fecc3002d6 (context), pc124-cao-2023-06-26-training-employment/p-1f69a1b81527a627d3ce11ab (cited), pc124-cao-2023-06-26-training-employment/p-50c3905ee5bfae91ddbb233f (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-e18c42587ddaa2f9ade6ebe8 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-6e3e2857f626a447929f0a1b (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-c54ba54530c301a1630269e6 (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-6fb6f9b06cf3b552c9993be8 (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-b36aa9abe8b2f8d01317d50b (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-0c8e2ed747542323c4706280 (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-3af220cdf5396c6fc0236d2c (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-8068c2dc14a2949aa9da50f5 (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-0fc40ce24092c291da26dd52 (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-25ced9cd9132df652cf7c6dd (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-5a94dd69d9d4f1ec3f394453 (context), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-9fc514291667222eecafd1d5 (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-9e2ae274120236b51364fc09 (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-d1b27ed170deb56369e8ccbd (context), collective-agreements-act-1968/p-36a9cc3e736c8903030147ce (context), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-45832e2b742ea7f37a7887e7 (cited), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-fa62c8147e946f7cb029fb13 (context), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-570a9cf8be09073fa704809f (cited), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-a90632d1e1e2ae50188db9df (context), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-eeb072ac42033c73336c40c8 (context), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-b5528c425be2fd5f050ae298 (cited), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-14a815b99e2f90cf284a7ec7 (context), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-a55451a476d8bf4a01688b77 (context), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-ad492a1848842f83193deeff (cited), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-2d9531bf87846732f48f85de (context), pc124-extension-cao-2025-12-11-binding-2026-03-30/p-2ce5038896c5a1f964abfa58 (cited), pc124-extension-cao-2025-12-11-binding-2026-03-30/p-ec4cb03e970685678ed18c89 (context), pc124-extension-cao-2025-12-11-binding-2026-03-30/p-58e88cffefe068c557136e98 (context), pc124-extension-cao-2025-12-11-binding-2026-03-30/p-28346577f41908ccc240b74f (cited), pc124-extension-cao-2025-12-11-binding-2026-03-30/p-7fc6ed8e8c34888d80f6382c (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-c7eab7fa81c14d1aa65787b9 (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-b9fb6dfb444d47445cce1e82 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-b6ca515416c651065e621c86 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-0ebf6cebaec868fc0a59dfe9 (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-329e7aa1f160672b1caf3a3c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-01d1e553-8c05-4534-b4a5-2415e51cf5a6","kind":"financial","title":"PC 124 training CAO 2023 arts. 12 § 1 and 13 §§ 1-2: Constructiv premiums of EUR 400 and EUR 500 for young people progressing in 2- or 3-year alternating training","actor":{"text":"Young person in a recognised alternating training of 2 or 3 years organised by the communities or regions.","evidenceIds":["e1","e2","e4"]},"action":{"text":"Receives from Constructiv EUR 400 after successfully completing the first year (2- or 3-year training) and, in a 3-year training, EUR 500 after successfully completing the second year. For art. 13 § 1 the requirement of a successfully completed first year rests in Dutch on the registry's erratum, which corrects the first paragraph to 'een aanmoedigingspremie van € 400 toegekend aan de jongere die met succes zijn eerste opleidingsjaar heeft voltooid op voorwaarde dat'; the French text already says so. The Gazette annex of the binding decree prints the corrected Dutch wording.","evidenceIds":["e2","e4","e5","e7","e8","e19"]},"conditions":[{"text":"The young person must still be active at the end of the first quarter of the next training year.","evidenceIds":["e3","e6"]}],"timing":[{"text":"General binding force: the agreement (181689/CO/124) was made generally binding by the royal decree of 12 August 2024 (Belgian Official Gazette of 27 August 2024), which reproduces it as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement entered into force on 1 January 2023, more than a year before 27 August 2024, so it is generally binding on all PC 124 employers and workers within its scope (art. 31 of that Act) only from 27 August 2023. That decree ceased to have effect when the original term ended on 31 December 2024 (art. 33 of that Act). The agreement of 3 July 2025, which extends the fixed-term parts from 1 January 2025, was made generally binding by the royal decree of 11 January 2026 (Belgian Official Gazette of 23 January 2026), so on the same rule only from 23 January 2025; no binding decree covers 1 to 22 January 2025. The decrees for the two later extensions reach back to the start of those agreements (1 January and 1 April 2026; see limitations).","evidenceIds":["e11","e12","e13","e14","e15","e16","e17","e18","e20","e21","e22","e23","e24","e25","e26","e27","e28"]}],"limitations":["Research package rq-38c75107f0dfff927c644994a98723b3 (batch P1-039).","Source is the deposited PC 124 collective agreement of 26 June 2023 on training and employment schemes (181689/CO/124) with the registry's erratum; a collective agreement, not legislation. It was made generally binding by the royal decree of 12 August 2024 (Belgian Official Gazette of 27 August 2024), archived as pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 (see timing). Art. 82 § 1: fixed term 1 January 2023-31 December 2024, extended to 31 December 2026 by the agreements of 3 July 2025, 11 December 2025 and 5 February 2026 (made binding by royal decrees of 11 January 2026, 30 March 2026 and 27 August 2026 respectively, all archived; the agreement of 5 February 2026 also inserts art. 42/1 on monitoring of winter training); art. 1 and Title III chapter 1 (arts. 17-18) are indefinite (art. 82 § 2). What applies from 1 January 2027 is unknown. Financial interventions depend on the separate financing CAO and Constructiv's budget.","Payment timing, at the earliest, when the conditions are met: art. 12 § 1 (EUR 400, 2-year training), the second month of the first quarter that follows the end of the first training year; art. 13 § 1 (EUR 400, 3-year training), the second month of the first quarter that follows the end of the second training year ('van het tweede opleidingsjaar', 'qui suit la deuxième année de formation'), although the premium rewards the first year; art. 13 § 2 (EUR 500), the end of December of the third training year. Premiums are paid within Constructiv's budget (art. 15).","Erratum: the registry's erratum to 181689/CO/124 corrects only the Dutch text of art. 13 § 1, first paragraph (and art. 48 § 2); it is a correction of the text, not a separate condition.","Research proposition only (PROPOSED, review null), not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist.","LR5 improvement 2026-12-11: the payment moments are stated per premium (art. 13 § 1 pays after the second training year); the erratum moved from conditions to the action's evidence and a limitation, its evidence e7 and e8 kept."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-dde4b794acaa9f932734d747","quote":"Artikel 12. § 1. Wanneer een door de Article 12. § 1 er. Lorsqu'une formation en"},{"id":"e2","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-dde4b794acaa9f932734d747","quote":"twee jaar wordt georganiseerd, dan wordt door d'encouragement de 400 € est octroyée par"},{"id":"e3","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-dde4b794acaa9f932734d747","quote":"het einde van het eerste kwartaal van zijn tweede de formation."},{"id":"e4","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-a30926d0d57a846bf15aa443","quote":"jaar wordt georganiseerd, wordt door Constructiv d'encouragement de 400 € est octroyée par"},{"id":"e5","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-6b7e2af6ff3ae44ea396e65a","quote":"Constructiv een aanmoedigingspremie van € 500 d'encouragement de 500 € est octroyée par"},{"id":"e6","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-6b7e2af6ff3ae44ea396e65a","quote":"aan het einde van het eerste kwartaal van zijn derde actif à la fin du premier trimestre de sa troisième"},{"id":"e7","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-9e70c505d1ebf27a9aeb4366","quote":"Le 1er alinéa de l' article 13, § 1er doit être modifié - Het 1ste lid van artikel 13, § 1 moet als volgt"},{"id":"e8","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-9e70c505d1ebf27a9aeb4366","quote":"€ 400 toegekend aan de jongere die met succes mie van € 400 toegekend aan de jongere die"},{"id":"e9","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-1f69a1b81527a627d3ce11ab","quote":"bepaalde duur. Zij treedt in werking op 1 januari janvier 2023 et prend fin le 31 décembre 2024.\n2023 en verstrijkt op 31 december 2024."},{"id":"e10","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-6e3e2857f626a447929f0a1b","quote":"Zij treedt in werking op 1 januari 2023 en verstrijkt op 31 december 2026"},{"id":"e11","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-6fb6f9b06cf3b552c9993be8","quote":"98576 BELGISCH STAATSBLAD — 27.08.2024 — MONITEUR BELGE"},{"id":"e12","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-6fb6f9b06cf3b552c9993be8","quote":"12 AUGUSTUS 2024. — Koninklijk besluit waarbij algemeen verbin- 12 AOUT 2024. — Arrêté royal rendant obligatoire la convention"},{"id":"e13","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-0c8e2ed747542323c4706280","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail\novergenomen collectieve arbeidsovereenkomst van 26 juni 2023, gesloten du 26 juin 2023, reprise en annexe, conclue au sein de la Commission"},{"id":"e14","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-3af220cdf5396c6fc0236d2c","quote":"geregistreerd op 21 augustus 2023 onder het nummer 181689/CO/124) enregistrée le 21 août 2023 sous le numéro 181689/CO/124)"},{"id":"e15","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-25ced9cd9132df652cf7c6dd","quote":"overeenkomst gesloten voor bepaalde duur. Zij treedt in werking op durée déterminée. Elle entre en vigueur le 1er janvier 2023 et prend fin\n1 januari 2023 en verstrijkt op 31 december 2024. le 31 décembre 2024."},{"id":"e16","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald."},{"id":"e17","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e18","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e19","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-9e2ae274120236b51364fc09","quote":"gingspremie van 400 EUR toegekend aan de jongere die met succes zijn a terminé avec succès sa première année pour autant qu’il soit toujours\neerste opleidingsjaar heeft voltooid op voorwaarde dat hij aan het einde"},{"id":"e20","sourceId":"collective-agreements-act-1968","passageId":"p-6f9801d9ef90a1d85a94b6e4","quote":"Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd."},{"id":"e21","sourceId":"pc124-extension-cao-2025-07-03-binding-2026-01-11","passageId":"p-45832e2b742ea7f37a7887e7","quote":"Inhoudstafel van 23 januari 2026"},{"id":"e22","sourceId":"pc124-extension-cao-2025-07-03-binding-2026-01-11","passageId":"p-570a9cf8be09073fa704809f","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 3 juli 2025"},{"id":"e23","sourceId":"pc124-extension-cao-2025-07-03-binding-2026-01-11","passageId":"p-b5528c425be2fd5f050ae298","quote":"In de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de organisatie van opleidings- en tewerkstellingsstelsels (registratienummer : 181689/CO/124), wordt artikel 82, § 1 vervangen"},{"id":"e24","sourceId":"pc124-extension-cao-2025-07-03-binding-2026-01-11","passageId":"p-ad492a1848842f83193deeff","quote":"Ze treedt in werking op 1 januari 2025 en houdt op van kracht te zijn op 31 december 2025."},{"id":"e25","sourceId":"pc124-extension-cao-2025-12-11-binding-2026-03-30","passageId":"p-2ce5038896c5a1f964abfa58","quote":"Inhoudstafel van 20 april 2026"},{"id":"e26","sourceId":"pc124-extension-cao-2025-12-11-binding-2026-03-30","passageId":"p-28346577f41908ccc240b74f","quote":"Ze treedt in werking op 1 januari 2026 en houdt op van kracht te zijn op 31 maart 2026."},{"id":"e27","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-c7eab7fa81c14d1aa65787b9","quote":"Inhoudstafel van 21 september 2026"},{"id":"e28","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-0ebf6cebaec868fc0a59dfe9","quote":"Ze treedt in werking op 1 april 2026 en houdt op van kracht te zijn op 31 december 2026."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e9"],"note":"Art. 82, para. 1: the fixed-term parts of the agreement are in force from 1 January 2023. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e10"],"note":"Exclusive. Art. 82, para. 1, as replaced by the agreement of 5 February 2026: the fixed-term parts expire on 31 December 2026. The original end date was 31 December 2024."},"verifiedOn":"2026-12-24"}}
```

## lk-09753673-97e8-42d0-9b61-b2e2c6b43fb3

- inputSha256: `ee88261e593785c33ef20498ed9b9322925455382ab0706ef0a2de065968c82e`
- dependencyDigests: `{}`
- passages: pc124-cao-2023-06-26-training-employment/p-78a71a83cdbefd7dd0a3fb1a (cited), pc124-cao-2023-06-26-training-employment/p-b1f6ab38ed1a1124151de6cd (cited), pc124-cao-2023-06-26-training-employment/p-3c7b8a0ff32d6c0975115112 (cited), pc124-cao-2023-06-26-training-employment/p-fe705578bd3ff753e5f654f9 (context), pc124-cao-2023-06-26-training-employment/p-85a5f402b8226627ffab9503 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-b5198522dfd29a11290768f2 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-2c100c88cccbc40878edc7d1 (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-5d5f9851b9e9c4b65444fe68 (context), pc124-cao-2023-06-26-training-employment/p-1cf8d2a2b908a6fecc3002d6 (context), pc124-cao-2023-06-26-training-employment/p-1f69a1b81527a627d3ce11ab (cited), pc124-cao-2023-06-26-training-employment/p-50c3905ee5bfae91ddbb233f (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-e18c42587ddaa2f9ade6ebe8 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-6e3e2857f626a447929f0a1b (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-c54ba54530c301a1630269e6 (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-6fb6f9b06cf3b552c9993be8 (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-b36aa9abe8b2f8d01317d50b (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-0c8e2ed747542323c4706280 (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-3af220cdf5396c6fc0236d2c (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-8068c2dc14a2949aa9da50f5 (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-0fc40ce24092c291da26dd52 (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-25ced9cd9132df652cf7c6dd (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-5a94dd69d9d4f1ec3f394453 (context), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-76e43a13b2ff1413188dde88 (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-225eeb09565a2072d7342629 (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-27f17a0535e285b81ca0c163 (context), collective-agreements-act-1968/p-36a9cc3e736c8903030147ce (context), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-45832e2b742ea7f37a7887e7 (cited), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-fa62c8147e946f7cb029fb13 (context), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-570a9cf8be09073fa704809f (cited), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-a90632d1e1e2ae50188db9df (context), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-eeb072ac42033c73336c40c8 (context), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-b5528c425be2fd5f050ae298 (cited), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-14a815b99e2f90cf284a7ec7 (context), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-a55451a476d8bf4a01688b77 (context), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-ad492a1848842f83193deeff (cited), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-2d9531bf87846732f48f85de (context), pc124-extension-cao-2025-12-11-binding-2026-03-30/p-2ce5038896c5a1f964abfa58 (cited), pc124-extension-cao-2025-12-11-binding-2026-03-30/p-ec4cb03e970685678ed18c89 (context), pc124-extension-cao-2025-12-11-binding-2026-03-30/p-58e88cffefe068c557136e98 (context), pc124-extension-cao-2025-12-11-binding-2026-03-30/p-28346577f41908ccc240b74f (cited), pc124-extension-cao-2025-12-11-binding-2026-03-30/p-7fc6ed8e8c34888d80f6382c (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-c7eab7fa81c14d1aa65787b9 (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-b9fb6dfb444d47445cce1e82 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-b6ca515416c651065e621c86 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-0ebf6cebaec868fc0a59dfe9 (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-329e7aa1f160672b1caf3a3c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-09753673-97e8-42d0-9b61-b2e2c6b43fb3","kind":"threshold","title":"PC 124 training CAO 2023 art. 46: master-mentor trajectory lasts 12 months with at least 80 hours of in-company training","actor":{"text":"PC 124 employer and blue-collar worker (new hire, changing trade at the employer's request, in an evolving trade, or wishing to progress to a better command of the trade) in a master-mentor trajectory, by agreement of the parties (art. 45).","evidenceIds":["e5","e17"]},"action":{"text":"The number of in-company training hours is set in the training programme of art. 53 and must reach at least 80 hours over the trajectory, by derogation from art. 20 § 2.","evidenceIds":["e3","e4"]},"timing":[{"text":"The trajectory runs 12 months from the date the annex to the employment contract (art. 49) is concluded.","evidenceIds":["e1","e2"]},{"text":"Valid within the CAO's term, extended to 31 December 2026.","evidenceIds":["e6"]},{"text":"General binding force: the agreement (181689/CO/124) was made generally binding by the royal decree of 12 August 2024 (Belgian Official Gazette of 27 August 2024), which reproduces it as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement entered into force on 1 January 2023, more than a year before 27 August 2024, so it is generally binding on all PC 124 employers and workers within its scope (art. 31 of that Act) only from 27 August 2023. That decree ceased to have effect when the original term ended on 31 December 2024 (art. 33 of that Act). The agreement of 3 July 2025, which extends the fixed-term parts from 1 January 2025, was made generally binding by the royal decree of 11 January 2026 (Belgian Official Gazette of 23 January 2026), so on the same rule only from 23 January 2025; no binding decree covers 1 to 22 January 2025. The decrees for the two later extensions reach back to the start of those agreements (1 January and 1 April 2026; see limitations).","evidenceIds":["e9","e10","e11","e12","e13","e14","e15","e16","e18","e19","e20","e21","e22","e23","e24","e25","e26"]}],"quantities":[{"text":"Minimum 80 hours over 12 months.","evidenceIds":["e4"]}],"limitations":["Research package rq-e0f8ed87fc5fc2c1b00b48a753350611 (batch P1-039).","Source is the deposited PC 124 collective agreement of 26 June 2023 on training and employment schemes (181689/CO/124) with the registry's erratum; a collective agreement, not legislation. It was made generally binding by the royal decree of 12 August 2024 (Belgian Official Gazette of 27 August 2024), archived as pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 (see timing). Art. 82 § 1: fixed term 1 January 2023-31 December 2024, extended to 31 December 2026 by the agreements of 3 July 2025, 11 December 2025 and 5 February 2026 (made binding by royal decrees of 11 January 2026, 30 March 2026 and 27 August 2026 respectively, all archived; the agreement of 5 February 2026 also inserts art. 42/1 on monitoring of winter training); art. 1 and Title III chapter 1 (arts. 17-18) are indefinite (art. 82 § 2). What applies from 1 January 2027 is unknown. Financial interventions depend on the separate financing CAO and Constructiv's budget.","Research proposition only (PROPOSED, review null), not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-b1f6ab38ed1a1124151de6cd","quote":"Artikel 46. § 1. Het begeleidingstraject is van Article 46. § 1er• Le trajet d'accompagnement se"},{"id":"e2","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-b1f6ab38ed1a1124151de6cd","quote":"toepassing voor een periode van 12 maanden die déroule sur une durée de 12 mois qui prend cours"},{"id":"e3","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-3c7b8a0ff32d6c0975115112","quote":"§ 2. Bij afwijking op artikel 20, § 2 wordt het aantal § 2. Par dérogation à l'article 20, § 2, le nombre"},{"id":"e4","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-3c7b8a0ff32d6c0975115112","quote":"aantal moet een minimum van 80 uur bereiken over Ce nombre doit atteindre un minimum de 80"},{"id":"e5","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-78a71a83cdbefd7dd0a3fb1a","quote":"Artikel 45. Dit begeleidingstraject is, met Article 45. Ce trajet d'accompagnement est"},{"id":"e6","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-2c100c88cccbc40878edc7d1","quote":"§ 3. De huidige overeenkomst verlengt de geldigheidsduur nogmaals tot 31 december 2026 van de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de organisatie van opleidings- en tewerkstellingsstelsels (registratienummer : 181689/CO/124) en wijzigt deze overeenkomst."},{"id":"e7","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-1f69a1b81527a627d3ce11ab","quote":"bepaalde duur. Zij treedt in werking op 1 januari janvier 2023 et prend fin le 31 décembre 2024.\n2023 en verstrijkt op 31 december 2024."},{"id":"e8","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-6e3e2857f626a447929f0a1b","quote":"Zij treedt in werking op 1 januari 2023 en verstrijkt op 31 december 2026"},{"id":"e9","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-6fb6f9b06cf3b552c9993be8","quote":"98576 BELGISCH STAATSBLAD — 27.08.2024 — MONITEUR BELGE"},{"id":"e10","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-6fb6f9b06cf3b552c9993be8","quote":"12 AUGUSTUS 2024. — Koninklijk besluit waarbij algemeen verbin- 12 AOUT 2024. — Arrêté royal rendant obligatoire la convention"},{"id":"e11","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-0c8e2ed747542323c4706280","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail\novergenomen collectieve arbeidsovereenkomst van 26 juni 2023, gesloten du 26 juin 2023, reprise en annexe, conclue au sein de la Commission"},{"id":"e12","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-3af220cdf5396c6fc0236d2c","quote":"geregistreerd op 21 augustus 2023 onder het nummer 181689/CO/124) enregistrée le 21 août 2023 sous le numéro 181689/CO/124)"},{"id":"e13","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-25ced9cd9132df652cf7c6dd","quote":"overeenkomst gesloten voor bepaalde duur. Zij treedt in werking op durée déterminée. Elle entre en vigueur le 1er janvier 2023 et prend fin\n1 januari 2023 en verstrijkt op 31 december 2024. le 31 décembre 2024."},{"id":"e14","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald."},{"id":"e15","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e16","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e17","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-225eeb09565a2072d7342629","quote":"arbeiders die bij het bedrijf komen werken of die, op verzoek van de qui intègrent l’entreprise ou qui, à la demande de l’employeur,\nwerkgever, van beroep veranderen of van wie het beroep evolueert of changent de métier ou dont le métier évolue ou qui souhaitent évoluer\ndie wensen door te groeien naar een betere beheersing van hun beroep. vers une plus grande maîtrise de leur métier."},{"id":"e18","sourceId":"collective-agreements-act-1968","passageId":"p-6f9801d9ef90a1d85a94b6e4","quote":"Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd."},{"id":"e19","sourceId":"pc124-extension-cao-2025-07-03-binding-2026-01-11","passageId":"p-45832e2b742ea7f37a7887e7","quote":"Inhoudstafel van 23 januari 2026"},{"id":"e20","sourceId":"pc124-extension-cao-2025-07-03-binding-2026-01-11","passageId":"p-570a9cf8be09073fa704809f","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 3 juli 2025"},{"id":"e21","sourceId":"pc124-extension-cao-2025-07-03-binding-2026-01-11","passageId":"p-b5528c425be2fd5f050ae298","quote":"In de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de organisatie van opleidings- en tewerkstellingsstelsels (registratienummer : 181689/CO/124), wordt artikel 82, § 1 vervangen"},{"id":"e22","sourceId":"pc124-extension-cao-2025-07-03-binding-2026-01-11","passageId":"p-ad492a1848842f83193deeff","quote":"Ze treedt in werking op 1 januari 2025 en houdt op van kracht te zijn op 31 december 2025."},{"id":"e23","sourceId":"pc124-extension-cao-2025-12-11-binding-2026-03-30","passageId":"p-2ce5038896c5a1f964abfa58","quote":"Inhoudstafel van 20 april 2026"},{"id":"e24","sourceId":"pc124-extension-cao-2025-12-11-binding-2026-03-30","passageId":"p-28346577f41908ccc240b74f","quote":"Ze treedt in werking op 1 januari 2026 en houdt op van kracht te zijn op 31 maart 2026."},{"id":"e25","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-c7eab7fa81c14d1aa65787b9","quote":"Inhoudstafel van 21 september 2026"},{"id":"e26","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-0ebf6cebaec868fc0a59dfe9","quote":"Ze treedt in werking op 1 april 2026 en houdt op van kracht te zijn op 31 december 2026."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e7"],"note":"Art. 82, para. 1: the fixed-term parts of the agreement are in force from 1 January 2023. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e8"],"note":"Exclusive. Art. 82, para. 1, as replaced by the agreement of 5 February 2026: the fixed-term parts expire on 31 December 2026. The original end date was 31 December 2024."},"verifiedOn":"2026-12-24"}}
```

## lk-19cc09b7-12ff-4a99-83c2-ef6017fb68c6

- inputSha256: `f09a92d51f8e62e4504d4462d7a28f26f07b8f947b6ac45271b0e5c9d1b9a39d`
- dependencyDigests: `{}`
- passages: pc124-cao-2023-06-26-training-employment/p-f573d1c050b8c169596ca4b0 (context), pc124-cao-2023-06-26-training-employment/p-8ea5d14514e0f96309eba9e5 (cited), pc124-cao-2023-06-26-training-employment/p-90efbdffb4f90a9ffee76686 (cited), pc124-cao-2023-06-26-training-employment/p-cbfec413fa25ba73c7918f57 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-b5198522dfd29a11290768f2 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-2c100c88cccbc40878edc7d1 (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-5d5f9851b9e9c4b65444fe68 (context), pc124-cao-2023-06-26-training-employment/p-1cf8d2a2b908a6fecc3002d6 (context), pc124-cao-2023-06-26-training-employment/p-1f69a1b81527a627d3ce11ab (cited), pc124-cao-2023-06-26-training-employment/p-50c3905ee5bfae91ddbb233f (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-e18c42587ddaa2f9ade6ebe8 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-6e3e2857f626a447929f0a1b (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-c54ba54530c301a1630269e6 (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-6fb6f9b06cf3b552c9993be8 (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-b36aa9abe8b2f8d01317d50b (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-0c8e2ed747542323c4706280 (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-3af220cdf5396c6fc0236d2c (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-8068c2dc14a2949aa9da50f5 (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-0fc40ce24092c291da26dd52 (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-25ced9cd9132df652cf7c6dd (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-5a94dd69d9d4f1ec3f394453 (context), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (cited), pc124-training-premium-cao-binding-2023-12-14/p-55bb2cd52d396699ff797b55 (cited), pc124-training-premium-cao-binding-2023-12-14/p-798a477705ee09ed621586b4 (cited), pc124-training-premium-cao-binding-2023-12-14/p-ef6b54c118ec5f05a4598ac0 (cited), pc124-training-premium-cao-binding-2023-12-14/p-a0f74cf0283f9d68117fe28e (context), collective-agreements-act-1968/p-36a9cc3e736c8903030147ce (context), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-45832e2b742ea7f37a7887e7 (cited), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-fa62c8147e946f7cb029fb13 (context), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-570a9cf8be09073fa704809f (cited), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-a90632d1e1e2ae50188db9df (context), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-eeb072ac42033c73336c40c8 (context), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-b5528c425be2fd5f050ae298 (cited), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-14a815b99e2f90cf284a7ec7 (context), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-a55451a476d8bf4a01688b77 (context), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-ad492a1848842f83193deeff (cited), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-2d9531bf87846732f48f85de (context), pc124-extension-cao-2025-12-11-binding-2026-03-30/p-2ce5038896c5a1f964abfa58 (cited), pc124-extension-cao-2025-12-11-binding-2026-03-30/p-ec4cb03e970685678ed18c89 (context), pc124-extension-cao-2025-12-11-binding-2026-03-30/p-58e88cffefe068c557136e98 (context), pc124-extension-cao-2025-12-11-binding-2026-03-30/p-28346577f41908ccc240b74f (cited), pc124-extension-cao-2025-12-11-binding-2026-03-30/p-7fc6ed8e8c34888d80f6382c (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-c7eab7fa81c14d1aa65787b9 (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-b9fb6dfb444d47445cce1e82 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-b6ca515416c651065e621c86 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-0ebf6cebaec868fc0a59dfe9 (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-329e7aa1f160672b1caf3a3c (context), pc124-application-procedures-binding-royal-decree-2024-01-24/p-385b4494d0457631564dbecd (context), pc124-application-procedures-binding-royal-decree-2024-01-24/p-c8ccfe5b0b4e74025bfd196d (cited), pc124-application-procedures-binding-royal-decree-2024-01-24/p-400a9c1a7a2b5ed81e1323c1 (cited), pc124-application-procedures-binding-royal-decree-2024-01-24/p-60d9c6b3851a9e6cbe9f204d (context), pc124-application-procedures-binding-royal-decree-2024-01-24/p-58d1ce2ea42dcb4490c3861e (cited), pc124-application-procedures-binding-royal-decree-2024-01-24/p-fe8675391cf65cb89e366f20 (context), pc124-application-procedures-binding-royal-decree-2024-01-24/p-1269611852325819ceea8303 (context), pc124-application-procedures-binding-royal-decree-2024-01-24/p-243a79d72a2c0fd4edf1b3ea (context), pc124-application-procedures-binding-royal-decree-2024-01-24/p-e709c231076a7f7fd7625014 (cited), pc124-application-procedures-binding-royal-decree-2024-01-24/p-ee6e8f921b80fefa6af00ac1 (context), pc124-application-procedures-binding-royal-decree-2024-01-24/p-37551fa2f9a84bf847f644e5 (context), pc124-application-procedures-binding-royal-decree-2024-01-24/p-a49691d7ce8cc181952aa8a8 (cited), pc124-application-procedures-binding-royal-decree-2024-01-24/p-39bc7ad4f5920744783becdd (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-81ec09d443a3866e58ab615e (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-0d0a0d57fe4f76e82cb9cd46 (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-17033e0032462715d4293e1c (context), pc124-training-premium-cao-binding-2023-12-14/p-2ac748f2e18e1238fb1164ec (context)

```json
{"schemaVersion":"1.2.0","id":"lk-19cc09b7-12ff-4a99-83c2-ef6017fb68c6","kind":"financial","title":"PC 124 training CAO 2023 art. 43: evening or Saturday training; Constructiv refunds the employer EUR 10 per hour, evening training capped at 40 hours per worker per year","actor":{"text":"PC 124 employer whose worker follows an evening or Saturday training and meets the premium conditions of the CAO referred to in art. 62 § 1.","evidenceIds":["e1","e2"]},"action":{"text":"Constructiv bears part of the training costs by refunding the employer a flat amount per hour actually followed, at centres on the list drawn up by Constructiv's committee.","evidenceIds":["e3","e7"]},"conditions":[{"text":"The worker must meet the premium conditions. Under the PC 124 agreement of 26 June 2023 on the training premium (181720/CO/124), the training must relate to the activities that the worker carries out or could carry out in the undertaking (art. 5), and the worker must have followed the training in full and completed it successfully: a Saturday training at the employer's request, with a premium per training day of at least 8 hours (art. 6), or an evening training, with a premium per training evening of at least 4 hours (art. 7).","evidenceIds":["e2","e19","e20","e21","e37"]},{"text":"Access to the worker training schemes of title III (PC 124 agreement of 26 June 2023 on the application procedures, 181722/CO/124, made generally binding by the royal decree of 24 January 2024 and extended to 31 December 2026): they are not open to an undertaking whose employer owes sums to Constructiv, including under the loyalty and bad-weather stamp scheme (art. 9). Before starting the procedure the employer informs and consults the union delegation or, if there is none, the workers (art. 4), and access is granted by a visa from Constructiv (art. 12 § 2).","evidenceIds":["e31","e32","e33","e34","e35","e36"]}],"timing":[{"text":"Year from 1 September to 31 August.","evidenceIds":["e6"]},{"text":"Valid within the CAO's term, extended to 31 December 2026.","evidenceIds":["e8"]},{"text":"General binding force: the agreement (181689/CO/124) was made generally binding by the royal decree of 12 August 2024 (Belgian Official Gazette of 27 August 2024), which reproduces it as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement entered into force on 1 January 2023, more than a year before 27 August 2024, so it is generally binding on all PC 124 employers and workers within its scope (art. 31 of that Act) only from 27 August 2023. That decree ceased to have effect when the original term ended on 31 December 2024 (art. 33 of that Act). The agreement of 3 July 2025, which extends the fixed-term parts from 1 January 2025, was made generally binding by the royal decree of 11 January 2026 (Belgian Official Gazette of 23 January 2026), so on the same rule only from 23 January 2025; no binding decree covers 1 to 22 January 2025. The decrees for the two later extensions reach back to the start of those agreements (1 January and 1 April 2026; see limitations).","evidenceIds":["e11","e12","e13","e14","e15","e16","e17","e18","e22","e23","e24","e25","e26","e27","e28","e29","e30"]}],"quantities":[{"text":"EUR 10.00 per hour; for evening training at most 40 hours per worker per year.","evidenceIds":["e3","e4","e5"]}],"limitations":["Research package rq-e0f8ed87fc5fc2c1b00b48a753350611 (batch P1-039).","Source is the deposited PC 124 collective agreement of 26 June 2023 on training and employment schemes (181689/CO/124) with the registry's erratum; a collective agreement, not legislation. It was made generally binding by the royal decree of 12 August 2024 (Belgian Official Gazette of 27 August 2024), archived as pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 (see timing). Art. 82 § 1: fixed term 1 January 2023-31 December 2024, extended to 31 December 2026 by the agreements of 3 July 2025, 11 December 2025 and 5 February 2026 (made binding by royal decrees of 11 January 2026, 30 March 2026 and 27 August 2026 respectively, all archived; the agreement of 5 February 2026 also inserts art. 42/1 on monitoring of winter training); art. 1 and Title III chapter 1 (arts. 17-18) are indefinite (art. 82 § 2). What applies from 1 January 2027 is unknown. Financial interventions depend on the separate financing CAO and Constructiv's budget.","Art. 62 § 1 does not name the separate premium CAO. The agreement of 26 June 2023 on the training premium (181720/CO/124, made generally binding by the royal decree of 14 December 2023, archived as pc124-training-premium-cao-binding-2023-12-14, and extended to 31 December 2026) sets the premiums for Saturday and evening training and is taken as that CAO.","Research proposition only (PROPOSED, review null), not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-8ea5d14514e0f96309eba9e5","quote":"Artikel 43. § 1. Als de bij een avond- of Article 43. § 1er. Lorsque l'ouvrier concerné par"},{"id":"e2","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-8ea5d14514e0f96309eba9e5","quote":"de voorwaarden bepaald door de collectieve répond aux conditions prévues par la convention"},{"id":"e3","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-8ea5d14514e0f96309eba9e5","quote":"de werkgever een forfaitair bedrag van € 10,00 per l'employeur un montant forfaitaire de 10,00 € par"},{"id":"e4","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-8ea5d14514e0f96309eba9e5","quote":"Als de opleiding 's avonds wordt georganiseerd, is Lorsque la formation est organisée le soir, ce"},{"id":"e5","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-8ea5d14514e0f96309eba9e5","quote":"deze terugbetaling beperkt tot 40 uur per remboursement est limitée à 40 heures par"},{"id":"e6","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-8ea5d14514e0f96309eba9e5","quote":"september en eindigt op 31 augustus van het et se terminant le 31 août de l'année suivante."},{"id":"e7","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-90efbdffb4f90a9ffee76686","quote":"statuten van Constructiv stelt de lijst op van statuts de Constructiv établit la liste des centres de"},{"id":"e8","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-2c100c88cccbc40878edc7d1","quote":"§ 3. De huidige overeenkomst verlengt de geldigheidsduur nogmaals tot 31 december 2026 van de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de organisatie van opleidings- en tewerkstellingsstelsels (registratienummer : 181689/CO/124) en wijzigt deze overeenkomst."},{"id":"e9","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-1f69a1b81527a627d3ce11ab","quote":"bepaalde duur. Zij treedt in werking op 1 januari janvier 2023 et prend fin le 31 décembre 2024.\n2023 en verstrijkt op 31 december 2024."},{"id":"e10","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-6e3e2857f626a447929f0a1b","quote":"Zij treedt in werking op 1 januari 2023 en verstrijkt op 31 december 2026"},{"id":"e11","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-6fb6f9b06cf3b552c9993be8","quote":"98576 BELGISCH STAATSBLAD — 27.08.2024 — MONITEUR BELGE"},{"id":"e12","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-6fb6f9b06cf3b552c9993be8","quote":"12 AUGUSTUS 2024. — Koninklijk besluit waarbij algemeen verbin- 12 AOUT 2024. — Arrêté royal rendant obligatoire la convention"},{"id":"e13","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-0c8e2ed747542323c4706280","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail\novergenomen collectieve arbeidsovereenkomst van 26 juni 2023, gesloten du 26 juin 2023, reprise en annexe, conclue au sein de la Commission"},{"id":"e14","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-3af220cdf5396c6fc0236d2c","quote":"geregistreerd op 21 augustus 2023 onder het nummer 181689/CO/124) enregistrée le 21 août 2023 sous le numéro 181689/CO/124)"},{"id":"e15","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-25ced9cd9132df652cf7c6dd","quote":"overeenkomst gesloten voor bepaalde duur. Zij treedt in werking op durée déterminée. Elle entre en vigueur le 1er janvier 2023 et prend fin\n1 januari 2023 en verstrijkt op 31 december 2024. le 31 décembre 2024."},{"id":"e16","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald."},{"id":"e17","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e18","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e19","sourceId":"pc124-training-premium-cao-binding-2023-12-14","passageId":"p-798a477705ee09ed621586b4","quote":"Art. 6. Constructiv kent aan bouwvakarbeiders, die op vraag van de werkgever een in artikel 5 bedoelde zaterdagopleiding volledig hebben gevolgd en gunstig hebben beëindigd, een opleidingspremie voor zaterdagopleiding toe van 55 EUR per opleidingsdag van minimum 8 uur."},{"id":"e20","sourceId":"pc124-training-premium-cao-binding-2023-12-14","passageId":"p-ef6b54c118ec5f05a4598ac0","quote":"Art. 7. Constructiv kent aan bouwvakarbeiders, die een in artikel 5 bedoelde avondopleiding volledig hebben gevolgd en gunstig hebben beëindigd, een opleidingspremie voor avondopleiding toe van 10 EUR per effectief gevolgde uur per opleidingsavond van minimum 4 uur."},{"id":"e21","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-2c100c88cccbc40878edc7d1","quote":"- De collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de toekenning van een opleidingspremie (registratienummer : 181720/CO/124);"},{"id":"e22","sourceId":"collective-agreements-act-1968","passageId":"p-6f9801d9ef90a1d85a94b6e4","quote":"Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd."},{"id":"e23","sourceId":"pc124-extension-cao-2025-07-03-binding-2026-01-11","passageId":"p-45832e2b742ea7f37a7887e7","quote":"Inhoudstafel van 23 januari 2026"},{"id":"e24","sourceId":"pc124-extension-cao-2025-07-03-binding-2026-01-11","passageId":"p-570a9cf8be09073fa704809f","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 3 juli 2025"},{"id":"e25","sourceId":"pc124-extension-cao-2025-07-03-binding-2026-01-11","passageId":"p-b5528c425be2fd5f050ae298","quote":"In de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de organisatie van opleidings- en tewerkstellingsstelsels (registratienummer : 181689/CO/124), wordt artikel 82, § 1 vervangen"},{"id":"e26","sourceId":"pc124-extension-cao-2025-07-03-binding-2026-01-11","passageId":"p-ad492a1848842f83193deeff","quote":"Ze treedt in werking op 1 januari 2025 en houdt op van kracht te zijn op 31 december 2025."},{"id":"e27","sourceId":"pc124-extension-cao-2025-12-11-binding-2026-03-30","passageId":"p-2ce5038896c5a1f964abfa58","quote":"Inhoudstafel van 20 april 2026"},{"id":"e28","sourceId":"pc124-extension-cao-2025-12-11-binding-2026-03-30","passageId":"p-28346577f41908ccc240b74f","quote":"Ze treedt in werking op 1 januari 2026 en houdt op van kracht te zijn op 31 maart 2026."},{"id":"e29","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-c7eab7fa81c14d1aa65787b9","quote":"Inhoudstafel van 21 september 2026"},{"id":"e30","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-0ebf6cebaec868fc0a59dfe9","quote":"Ze treedt in werking op 1 april 2026 en houdt op van kracht te zijn op 31 december 2026."},{"id":"e31","sourceId":"pc124-application-procedures-binding-royal-decree-2024-01-24","passageId":"p-c8ccfe5b0b4e74025bfd196d","quote":"Deze overeenkomst bepaalt de toepassingsprocedure en de toegangsvoorwaarden tot de opleidingsregelingen die door titel III van de kader-collectieve arbeidsovereenkomst worden vastgesteld."},{"id":"e32","sourceId":"pc124-application-procedures-binding-royal-decree-2024-01-24","passageId":"p-58d1ce2ea42dcb4490c3861e","quote":"De regelingen voor de opleiding van werknemers gelden niet voor de ondernemingen waarvan de werkgever schulden heeft bij Constructiv, met inbegrip van de toepassing van het stelsel van de getrouwheids- en weerverletzegels."},{"id":"e33","sourceId":"pc124-application-procedures-binding-royal-decree-2024-01-24","passageId":"p-400a9c1a7a2b5ed81e1323c1","quote":"De werkgever informeert en raadpleegt, vóór het opstarten van de bij artikel 3 bepaalde toetredingsprocedure, de vakbondsafvaardiging van de onderneming of bij ontstentenis, de arbeiders."},{"id":"e34","sourceId":"pc124-application-procedures-binding-royal-decree-2024-01-24","passageId":"p-e709c231076a7f7fd7625014","quote":"Het in § 1 bedoelde akkoord leidt tot de afgifte aan de werkgever van een toegangsvisum tot het in het ontwerp vermelde opleidingsstelsel."},{"id":"e35","sourceId":"pc124-application-procedures-binding-royal-decree-2024-01-24","passageId":"p-a49691d7ce8cc181952aa8a8","quote":"Gegeven te Brussel, 24 januari 2024."},{"id":"e36","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-0d0a0d57fe4f76e82cb9cd46","quote":"Zij treedt in werking op 1 januari 2023 en verstrijkt op 31 december 2026."},{"id":"e37","sourceId":"pc124-training-premium-cao-binding-2023-12-14","passageId":"p-55bb2cd52d396699ff797b55","quote":"De bij lid 1 bedoelde vervolmakingsopleidingen moeten betrekking hebben op de activiteiten die de betrokken arbeiders uitoefenen of die ze zouden kunnen uitoefenen in de onderneming die hen te werk stelt."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e9"],"note":"Art. 82, para. 1: the fixed-term parts of the agreement are in force from 1 January 2023. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e10"],"note":"Exclusive. Art. 82, para. 1, as replaced by the agreement of 5 February 2026: the fixed-term parts expire on 31 December 2026. The original end date was 31 December 2024."},"verifiedOn":"2026-12-24"}}
```

## lk-2ddce50b-e64a-4b69-b877-cfe99d5a6998

- inputSha256: `d6aa856cb07b4ce43be8fa383723b034347f46a136dd09635f73f70c5c125058`
- dependencyDigests: `{}`
- passages: pc124-cao-2023-06-26-training-employment/p-53a808f4efa22ff7308ad4c5 (context), pc124-cao-2023-06-26-training-employment/p-2a7997c632725b28a88f3fb5 (cited), pc124-cao-2023-06-26-training-employment/p-9bc6f18d92d2fd75a790d9b3 (context), pc124-cao-2023-06-26-training-employment/p-1ab6c7e8bd6c849da226292c (context), pc124-cao-2023-06-26-training-employment/p-305310cd15881806304c1f95 (cited), pc124-cao-2023-06-26-training-employment/p-50f4bc26d834f223de491dff (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-b5198522dfd29a11290768f2 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-2c100c88cccbc40878edc7d1 (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-5d5f9851b9e9c4b65444fe68 (context), pc124-cao-2023-06-26-training-employment/p-9fb7d284a495a802198491a8 (context), pc124-cao-2023-06-26-training-employment/p-eef3771984463551c03ab672 (cited), pc124-cao-2023-06-26-training-employment/p-69fe3e9e0e4319bac229fec4 (context), pc124-cao-2023-06-26-training-employment/p-06f7b443cc2fdffdc8cd18b7 (context), pc124-cao-2023-06-26-training-employment/p-53ed9a995914087194b61d69 (cited), pc124-cao-2023-06-26-training-employment/p-98453b9a1e91ce56dc999ca0 (context), pc124-cao-2023-06-26-training-employment/p-dfb4f4878b6e00b444138bc1 (context), pc124-cao-2023-06-26-training-employment/p-17881dc80a0a02a7e6d4c7a5 (cited), pc124-cao-2023-06-26-training-employment/p-1cf8d2a2b908a6fecc3002d6 (context), pc124-cao-2023-06-26-training-employment/p-1f69a1b81527a627d3ce11ab (cited), pc124-cao-2023-06-26-training-employment/p-50c3905ee5bfae91ddbb233f (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-e18c42587ddaa2f9ade6ebe8 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-6e3e2857f626a447929f0a1b (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-c54ba54530c301a1630269e6 (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-6fb6f9b06cf3b552c9993be8 (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-b36aa9abe8b2f8d01317d50b (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-0c8e2ed747542323c4706280 (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-3af220cdf5396c6fc0236d2c (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-8068c2dc14a2949aa9da50f5 (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-0fc40ce24092c291da26dd52 (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-25ced9cd9132df652cf7c6dd (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-5a94dd69d9d4f1ec3f394453 (context), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (cited), collective-agreements-act-1968/p-36a9cc3e736c8903030147ce (context), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-45832e2b742ea7f37a7887e7 (cited), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-fa62c8147e946f7cb029fb13 (context), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-570a9cf8be09073fa704809f (cited), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-a90632d1e1e2ae50188db9df (context), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-eeb072ac42033c73336c40c8 (context), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-b5528c425be2fd5f050ae298 (cited), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-14a815b99e2f90cf284a7ec7 (context), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-a55451a476d8bf4a01688b77 (context), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-ad492a1848842f83193deeff (cited), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-2d9531bf87846732f48f85de (context), pc124-extension-cao-2025-12-11-binding-2026-03-30/p-2ce5038896c5a1f964abfa58 (cited), pc124-extension-cao-2025-12-11-binding-2026-03-30/p-ec4cb03e970685678ed18c89 (context), pc124-extension-cao-2025-12-11-binding-2026-03-30/p-58e88cffefe068c557136e98 (context), pc124-extension-cao-2025-12-11-binding-2026-03-30/p-28346577f41908ccc240b74f (cited), pc124-extension-cao-2025-12-11-binding-2026-03-30/p-7fc6ed8e8c34888d80f6382c (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-c7eab7fa81c14d1aa65787b9 (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-b9fb6dfb444d47445cce1e82 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-b6ca515416c651065e621c86 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-0ebf6cebaec868fc0a59dfe9 (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-329e7aa1f160672b1caf3a3c (context), pc124-application-procedures-binding-royal-decree-2024-01-24/p-385b4494d0457631564dbecd (context), pc124-application-procedures-binding-royal-decree-2024-01-24/p-c8ccfe5b0b4e74025bfd196d (cited), pc124-application-procedures-binding-royal-decree-2024-01-24/p-400a9c1a7a2b5ed81e1323c1 (cited), pc124-application-procedures-binding-royal-decree-2024-01-24/p-60d9c6b3851a9e6cbe9f204d (context), pc124-application-procedures-binding-royal-decree-2024-01-24/p-58d1ce2ea42dcb4490c3861e (cited), pc124-application-procedures-binding-royal-decree-2024-01-24/p-fe8675391cf65cb89e366f20 (context), pc124-application-procedures-binding-royal-decree-2024-01-24/p-1269611852325819ceea8303 (context), pc124-application-procedures-binding-royal-decree-2024-01-24/p-243a79d72a2c0fd4edf1b3ea (context), pc124-application-procedures-binding-royal-decree-2024-01-24/p-e709c231076a7f7fd7625014 (cited), pc124-application-procedures-binding-royal-decree-2024-01-24/p-ee6e8f921b80fefa6af00ac1 (context), pc124-application-procedures-binding-royal-decree-2024-01-24/p-37551fa2f9a84bf847f644e5 (context), pc124-application-procedures-binding-royal-decree-2024-01-24/p-a49691d7ce8cc181952aa8a8 (cited), pc124-application-procedures-binding-royal-decree-2024-01-24/p-39bc7ad4f5920744783becdd (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-81ec09d443a3866e58ab615e (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-0d0a0d57fe4f76e82cb9cd46 (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-17033e0032462715d4293e1c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2ddce50b-e64a-4b69-b877-cfe99d5a6998","kind":"obligation","title":"PC 124 training CAO 2023 art. 40 §§ 1 and 3: the sector training interventions of arts. 38-39 require training by a structurally recognised centre of the listed partners or, except for digital training, another centre recognised by Constructiv","actor":{"text":"PC 124 company seeking the sector interventions of arts. 38-39 for vocational training.","evidenceIds":["e1"]},"action":{"text":"The training must be organised by a training centre with structural sector recognition under the authority of the listed public and sector partners (VDAB, Forem, Bruxelles-Formation, Arbeitsamt, Construcity.Brussels, IFAPME, SYNTRA, EFPME, IAWM, Embuild, Bouwunie, FEMA).","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Access to the worker training schemes of title III (PC 124 agreement of 26 June 2023 on the application procedures, 181722/CO/124, made generally binding by the royal decree of 24 January 2024 and extended to 31 December 2026): they are not open to an undertaking whose employer owes sums to Constructiv, including under the loyalty and bad-weather stamp scheme (art. 9). Before starting the procedure the employer informs and consults the union delegation or, if there is none, the workers (art. 4), and access is granted by a visa from Constructiv (art. 12 § 2).","evidenceIds":["e30","e31","e32","e33","e34","e35"]}],"exceptions":[{"text":"For other training centres, Constructiv grants the intervention if the centre has or obtained a Constructiv recognition. This route does not apply to digital training: under art. 29 a digital training qualifies for sector support only if given by a centre with structural sector recognition within the meaning of art. 40 § 1, art. 32 requires the digital modules to be recognised by Constructiv, and art. 33 § 2 allows the art. 38-39 interventions only for digital trainings meeting that chapter's conditions.","evidenceIds":["e4","e5","e7","e8","e9","e10"]}],"timing":[{"text":"Valid within the CAO's term, extended to 31 December 2026.","evidenceIds":["e6"]},{"text":"General binding force: the agreement (181689/CO/124) was made generally binding by the royal decree of 12 August 2024 (Belgian Official Gazette of 27 August 2024), which reproduces it as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement entered into force on 1 January 2023, more than a year before 27 August 2024, so it is generally binding on all PC 124 employers and workers within its scope (art. 31 of that Act) only from 27 August 2023. That decree ceased to have effect when the original term ended on 31 December 2024 (art. 33 of that Act). The agreement of 3 July 2025, which extends the fixed-term parts from 1 January 2025, was made generally binding by the royal decree of 11 January 2026 (Belgian Official Gazette of 23 January 2026), so on the same rule only from 23 January 2025; no binding decree covers 1 to 22 January 2025. The decrees for the two later extensions reach back to the start of those agreements (1 January and 1 April 2026; see limitations).","evidenceIds":["e13","e14","e15","e16","e17","e18","e19","e20","e21","e22","e23","e24","e25","e26","e27","e28","e29"]}],"limitations":["Research package rq-e0f8ed87fc5fc2c1b00b48a753350611 (batch P1-039).","Source is the deposited PC 124 collective agreement of 26 June 2023 on training and employment schemes (181689/CO/124) with the registry's erratum; a collective agreement, not legislation. It was made generally binding by the royal decree of 12 August 2024 (Belgian Official Gazette of 27 August 2024), archived as pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 (see timing). Art. 82 § 1: fixed term 1 January 2023-31 December 2024, extended to 31 December 2026 by the agreements of 3 July 2025, 11 December 2025 and 5 February 2026 (made binding by royal decrees of 11 January 2026, 30 March 2026 and 27 August 2026 respectively, all archived; the agreement of 5 February 2026 also inserts art. 42/1 on monitoring of winter training); art. 1 and Title III chapter 1 (arts. 17-18) are indefinite (art. 82 § 2). What applies from 1 January 2027 is unknown. Financial interventions depend on the separate financing CAO and Constructiv's budget.","Art. 40 § 2 is not covered by this record: for in-company training hours that can receive a regional or community intervention, the sector remboursement-subrogation system of art. 39 § 2 also applies (employers owing Constructiv are excluded). Whether such hours must also meet § 1 or § 3 is not stated and stays unknown.","LR5 improvement 2026-12-11: the art. 40 § 3 exception now states that it does not apply to digital training (arts. 29, 32 and 33 § 2); the title no longer says 'only' and art. 40 § 2 (in-company training hours with regional or community support) is recorded as uncovered.","Research proposition only (PROPOSED, review null), not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-2a7997c632725b28a88f3fb5","quote":"Artikel 40. § 1. Om in aanmerking te komen voor Article 40. § 1er• Pour ouvrir le droit aux"},{"id":"e2","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-2a7997c632725b28a88f3fb5","quote":"opleidingscentrum dat over een structurele de formation disposant d'un agrément sectoriel"},{"id":"e3","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-2a7997c632725b28a88f3fb5","quote":"partners valt: VDAB, Forem, Bruxelles-Formation, Formation, Arbeitsamt, Construcity. Brussels,"},{"id":"e4","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-305310cd15881806304c1f95","quote":"§ 3. Bij opleidingen die verstrekt worden door § 3. Pour les formations dispensées par d'autres"},{"id":"e5","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-305310cd15881806304c1f95","quote":"tussenkomst toe als het centrum beschikt over een lorsque le centre dispose ou a obtenu un agrément"},{"id":"e6","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-2c100c88cccbc40878edc7d1","quote":"§ 3. De huidige overeenkomst verlengt de geldigheidsduur nogmaals tot 31 december 2026 van de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de organisatie van opleidings- en tewerkstellingsstelsels (registratienummer : 181689/CO/124) en wijzigt deze overeenkomst."},{"id":"e7","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-eef3771984463551c03ab672","quote":"sectorale ondersteuning in aanmerking indien zij droit à une intervention sectorielle, elle doit être"},{"id":"e8","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-eef3771984463551c03ab672","quote":"een structurele sectorale erkenning in de zin van sectoriel structurel au sens de l'article 40, § 1er."},{"id":"e9","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-53ed9a995914087194b61d69","quote":"§ 2. Alleen de digitale opleidingen die aan de § 2. Seules les formations digitales qui répondent"},{"id":"e10","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-17881dc80a0a02a7e6d4c7a5","quote":"Artikel 32. De digitale opleidingsmodules moeten Article 32. Les modules de formations digitales"},{"id":"e11","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-1f69a1b81527a627d3ce11ab","quote":"bepaalde duur. Zij treedt in werking op 1 januari janvier 2023 et prend fin le 31 décembre 2024.\n2023 en verstrijkt op 31 december 2024."},{"id":"e12","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-6e3e2857f626a447929f0a1b","quote":"Zij treedt in werking op 1 januari 2023 en verstrijkt op 31 december 2026"},{"id":"e13","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-6fb6f9b06cf3b552c9993be8","quote":"98576 BELGISCH STAATSBLAD — 27.08.2024 — MONITEUR BELGE"},{"id":"e14","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-6fb6f9b06cf3b552c9993be8","quote":"12 AUGUSTUS 2024. — Koninklijk besluit waarbij algemeen verbin- 12 AOUT 2024. — Arrêté royal rendant obligatoire la convention"},{"id":"e15","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-0c8e2ed747542323c4706280","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail\novergenomen collectieve arbeidsovereenkomst van 26 juni 2023, gesloten du 26 juin 2023, reprise en annexe, conclue au sein de la Commission"},{"id":"e16","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-3af220cdf5396c6fc0236d2c","quote":"geregistreerd op 21 augustus 2023 onder het nummer 181689/CO/124) enregistrée le 21 août 2023 sous le numéro 181689/CO/124)"},{"id":"e17","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-25ced9cd9132df652cf7c6dd","quote":"overeenkomst gesloten voor bepaalde duur. Zij treedt in werking op durée déterminée. Elle entre en vigueur le 1er janvier 2023 et prend fin\n1 januari 2023 en verstrijkt op 31 december 2024. le 31 décembre 2024."},{"id":"e18","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald."},{"id":"e19","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e20","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e21","sourceId":"collective-agreements-act-1968","passageId":"p-6f9801d9ef90a1d85a94b6e4","quote":"Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd."},{"id":"e22","sourceId":"pc124-extension-cao-2025-07-03-binding-2026-01-11","passageId":"p-45832e2b742ea7f37a7887e7","quote":"Inhoudstafel van 23 januari 2026"},{"id":"e23","sourceId":"pc124-extension-cao-2025-07-03-binding-2026-01-11","passageId":"p-570a9cf8be09073fa704809f","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 3 juli 2025"},{"id":"e24","sourceId":"pc124-extension-cao-2025-07-03-binding-2026-01-11","passageId":"p-b5528c425be2fd5f050ae298","quote":"In de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de organisatie van opleidings- en tewerkstellingsstelsels (registratienummer : 181689/CO/124), wordt artikel 82, § 1 vervangen"},{"id":"e25","sourceId":"pc124-extension-cao-2025-07-03-binding-2026-01-11","passageId":"p-ad492a1848842f83193deeff","quote":"Ze treedt in werking op 1 januari 2025 en houdt op van kracht te zijn op 31 december 2025."},{"id":"e26","sourceId":"pc124-extension-cao-2025-12-11-binding-2026-03-30","passageId":"p-2ce5038896c5a1f964abfa58","quote":"Inhoudstafel van 20 april 2026"},{"id":"e27","sourceId":"pc124-extension-cao-2025-12-11-binding-2026-03-30","passageId":"p-28346577f41908ccc240b74f","quote":"Ze treedt in werking op 1 januari 2026 en houdt op van kracht te zijn op 31 maart 2026."},{"id":"e28","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-c7eab7fa81c14d1aa65787b9","quote":"Inhoudstafel van 21 september 2026"},{"id":"e29","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-0ebf6cebaec868fc0a59dfe9","quote":"Ze treedt in werking op 1 april 2026 en houdt op van kracht te zijn op 31 december 2026."},{"id":"e30","sourceId":"pc124-application-procedures-binding-royal-decree-2024-01-24","passageId":"p-c8ccfe5b0b4e74025bfd196d","quote":"Deze overeenkomst bepaalt de toepassingsprocedure en de toegangsvoorwaarden tot de opleidingsregelingen die door titel III van de kader-collectieve arbeidsovereenkomst worden vastgesteld."},{"id":"e31","sourceId":"pc124-application-procedures-binding-royal-decree-2024-01-24","passageId":"p-58d1ce2ea42dcb4490c3861e","quote":"De regelingen voor de opleiding van werknemers gelden niet voor de ondernemingen waarvan de werkgever schulden heeft bij Constructiv, met inbegrip van de toepassing van het stelsel van de getrouwheids- en weerverletzegels."},{"id":"e32","sourceId":"pc124-application-procedures-binding-royal-decree-2024-01-24","passageId":"p-400a9c1a7a2b5ed81e1323c1","quote":"De werkgever informeert en raadpleegt, vóór het opstarten van de bij artikel 3 bepaalde toetredingsprocedure, de vakbondsafvaardiging van de onderneming of bij ontstentenis, de arbeiders."},{"id":"e33","sourceId":"pc124-application-procedures-binding-royal-decree-2024-01-24","passageId":"p-e709c231076a7f7fd7625014","quote":"Het in § 1 bedoelde akkoord leidt tot de afgifte aan de werkgever van een toegangsvisum tot het in het ontwerp vermelde opleidingsstelsel."},{"id":"e34","sourceId":"pc124-application-procedures-binding-royal-decree-2024-01-24","passageId":"p-a49691d7ce8cc181952aa8a8","quote":"Gegeven te Brussel, 24 januari 2024."},{"id":"e35","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-0d0a0d57fe4f76e82cb9cd46","quote":"Zij treedt in werking op 1 januari 2023 en verstrijkt op 31 december 2026."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e11"],"note":"Art. 82, para. 1: the fixed-term parts of the agreement are in force from 1 January 2023. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e12"],"note":"Exclusive. Art. 82, para. 1, as replaced by the agreement of 5 February 2026: the fixed-term parts expire on 31 December 2026. The original end date was 31 December 2024."},"verifiedOn":"2026-12-24"}}
```

## lk-37d86984-9c5d-49f4-96f7-635737d0743f

- inputSha256: `f50d9a056ed607fa55bc672335d27e53e9982892e30fcd368c1db26465e955ad`
- dependencyDigests: `{}`
- passages: pc124-cao-2023-06-26-training-employment/p-a4e8b006b9176edf44b0bbd6 (context), pc124-cao-2023-06-26-training-employment/p-40f80d4047e43b653c037575 (cited), pc124-cao-2023-06-26-training-employment/p-2a3b4cb9c00da0c05eb9edbe (cited), pc124-cao-2023-06-26-training-employment/p-a3f45edcd44a48d541398ef0 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-b5198522dfd29a11290768f2 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-2c100c88cccbc40878edc7d1 (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-5d5f9851b9e9c4b65444fe68 (context), pc124-cao-2023-06-26-training-employment/p-1cf8d2a2b908a6fecc3002d6 (context), pc124-cao-2023-06-26-training-employment/p-1f69a1b81527a627d3ce11ab (cited), pc124-cao-2023-06-26-training-employment/p-50c3905ee5bfae91ddbb233f (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-e18c42587ddaa2f9ade6ebe8 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-6e3e2857f626a447929f0a1b (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-c54ba54530c301a1630269e6 (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-6fb6f9b06cf3b552c9993be8 (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-b36aa9abe8b2f8d01317d50b (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-0c8e2ed747542323c4706280 (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-3af220cdf5396c6fc0236d2c (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-8068c2dc14a2949aa9da50f5 (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-0fc40ce24092c291da26dd52 (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-25ced9cd9132df652cf7c6dd (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-5a94dd69d9d4f1ec3f394453 (context), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (cited), collective-agreements-act-1968/p-36a9cc3e736c8903030147ce (context), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-45832e2b742ea7f37a7887e7 (cited), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-fa62c8147e946f7cb029fb13 (context), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-570a9cf8be09073fa704809f (cited), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-a90632d1e1e2ae50188db9df (context), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-eeb072ac42033c73336c40c8 (context), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-b5528c425be2fd5f050ae298 (cited), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-14a815b99e2f90cf284a7ec7 (context), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-a55451a476d8bf4a01688b77 (context), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-ad492a1848842f83193deeff (cited), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-2d9531bf87846732f48f85de (context), pc124-extension-cao-2025-12-11-binding-2026-03-30/p-2ce5038896c5a1f964abfa58 (cited), pc124-extension-cao-2025-12-11-binding-2026-03-30/p-ec4cb03e970685678ed18c89 (context), pc124-extension-cao-2025-12-11-binding-2026-03-30/p-58e88cffefe068c557136e98 (context), pc124-extension-cao-2025-12-11-binding-2026-03-30/p-28346577f41908ccc240b74f (cited), pc124-extension-cao-2025-12-11-binding-2026-03-30/p-7fc6ed8e8c34888d80f6382c (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-c7eab7fa81c14d1aa65787b9 (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-b9fb6dfb444d47445cce1e82 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-b6ca515416c651065e621c86 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-0ebf6cebaec868fc0a59dfe9 (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-329e7aa1f160672b1caf3a3c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-37d86984-9c5d-49f4-96f7-635737d0743f","kind":"deadline","title":"PC 124 training CAO 2023 art. 49: annex to the employment contract for the mentor trajectory, drawn up within 30 days of the start and signed by employer, worker and Constructiv","actor":{"text":"PC 124 employer, the accompanied worker and Constructiv.","evidenceIds":["e3"]},"action":{"text":"Draw up an annex to the employment contract, signed by employer, worker and Constructiv, containing at least the identities of employer, worker and mentor and the in-company training programme (art. 49 § 2, context).","evidenceIds":["e1","e3","e4"]},"timing":[{"text":"At the latest within 30 days from the start of the mentor trajectory.","evidenceIds":["e1","e2"]},{"text":"Valid within the CAO's term, extended to 31 December 2026.","evidenceIds":["e5"]},{"text":"General binding force: the agreement (181689/CO/124) was made generally binding by the royal decree of 12 August 2024 (Belgian Official Gazette of 27 August 2024), which reproduces it as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement entered into force on 1 January 2023, more than a year before 27 August 2024, so it is generally binding on all PC 124 employers and workers within its scope (art. 31 of that Act) only from 27 August 2023. That decree ceased to have effect when the original term ended on 31 December 2024 (art. 33 of that Act). The agreement of 3 July 2025, which extends the fixed-term parts from 1 January 2025, was made generally binding by the royal decree of 11 January 2026 (Belgian Official Gazette of 23 January 2026), so on the same rule only from 23 January 2025; no binding decree covers 1 to 22 January 2025. The decrees for the two later extensions reach back to the start of those agreements (1 January and 1 April 2026; see limitations).","evidenceIds":["e8","e9","e10","e11","e12","e13","e14","e15","e16","e17","e18","e19","e20","e21","e22","e23","e24"]}],"limitations":["Research package rq-e0f8ed87fc5fc2c1b00b48a753350611 (batch P1-039).","Source is the deposited PC 124 collective agreement of 26 June 2023 on training and employment schemes (181689/CO/124) with the registry's erratum; a collective agreement, not legislation. It was made generally binding by the royal decree of 12 August 2024 (Belgian Official Gazette of 27 August 2024), archived as pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 (see timing). Art. 82 § 1: fixed term 1 January 2023-31 December 2024, extended to 31 December 2026 by the agreements of 3 July 2025, 11 December 2025 and 5 February 2026 (made binding by royal decrees of 11 January 2026, 30 March 2026 and 27 August 2026 respectively, all archived; the agreement of 5 February 2026 also inserts art. 42/1 on monitoring of winter training); art. 1 and Title III chapter 1 (arts. 17-18) are indefinite (art. 82 § 2). What applies from 1 January 2027 is unknown. Financial interventions depend on the separate financing CAO and Constructiv's budget.","Art. 46 § 1 counts the 12-month trajectory from the conclusion of this annex, while art. 49 allows the annex up to 30 days after the trajectory starts; the two starting points may differ. Unresolved.","Research proposition only (PROPOSED, review null), not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-40f80d4047e43b653c037575","quote":"Artikel49. § 1. Ten laatste binnen de 30 dagen Article 49. § 1er• Une annexe au contrat de travail"},{"id":"e2","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-40f80d4047e43b653c037575","quote":"vanaf het begin van het mentortraject wordt een est établie au plus tard dans les 30 jours du début"},{"id":"e3","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-40f80d4047e43b653c037575","quote":"Deze bijlage wordt door de werkgever, de arbeider signée par l'employeur, l'ouvrier et Gonstructiv."},{"id":"e4","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-2a3b4cb9c00da0c05eb9edbe","quote":"§ 2. Deze bijlage omvat minstens de volgende § 2. Gette annexe comporte au moins les mentions"},{"id":"e5","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-2c100c88cccbc40878edc7d1","quote":"§ 3. De huidige overeenkomst verlengt de geldigheidsduur nogmaals tot 31 december 2026 van de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de organisatie van opleidings- en tewerkstellingsstelsels (registratienummer : 181689/CO/124) en wijzigt deze overeenkomst."},{"id":"e6","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-1f69a1b81527a627d3ce11ab","quote":"bepaalde duur. Zij treedt in werking op 1 januari janvier 2023 et prend fin le 31 décembre 2024.\n2023 en verstrijkt op 31 december 2024."},{"id":"e7","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-6e3e2857f626a447929f0a1b","quote":"Zij treedt in werking op 1 januari 2023 en verstrijkt op 31 december 2026"},{"id":"e8","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-6fb6f9b06cf3b552c9993be8","quote":"98576 BELGISCH STAATSBLAD — 27.08.2024 — MONITEUR BELGE"},{"id":"e9","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-6fb6f9b06cf3b552c9993be8","quote":"12 AUGUSTUS 2024. — Koninklijk besluit waarbij algemeen verbin- 12 AOUT 2024. — Arrêté royal rendant obligatoire la convention"},{"id":"e10","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-0c8e2ed747542323c4706280","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail\novergenomen collectieve arbeidsovereenkomst van 26 juni 2023, gesloten du 26 juin 2023, reprise en annexe, conclue au sein de la Commission"},{"id":"e11","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-3af220cdf5396c6fc0236d2c","quote":"geregistreerd op 21 augustus 2023 onder het nummer 181689/CO/124) enregistrée le 21 août 2023 sous le numéro 181689/CO/124)"},{"id":"e12","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-25ced9cd9132df652cf7c6dd","quote":"overeenkomst gesloten voor bepaalde duur. Zij treedt in werking op durée déterminée. Elle entre en vigueur le 1er janvier 2023 et prend fin\n1 januari 2023 en verstrijkt op 31 december 2024. le 31 décembre 2024."},{"id":"e13","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald."},{"id":"e14","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e15","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e16","sourceId":"collective-agreements-act-1968","passageId":"p-6f9801d9ef90a1d85a94b6e4","quote":"Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd."},{"id":"e17","sourceId":"pc124-extension-cao-2025-07-03-binding-2026-01-11","passageId":"p-45832e2b742ea7f37a7887e7","quote":"Inhoudstafel van 23 januari 2026"},{"id":"e18","sourceId":"pc124-extension-cao-2025-07-03-binding-2026-01-11","passageId":"p-570a9cf8be09073fa704809f","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 3 juli 2025"},{"id":"e19","sourceId":"pc124-extension-cao-2025-07-03-binding-2026-01-11","passageId":"p-b5528c425be2fd5f050ae298","quote":"In de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de organisatie van opleidings- en tewerkstellingsstelsels (registratienummer : 181689/CO/124), wordt artikel 82, § 1 vervangen"},{"id":"e20","sourceId":"pc124-extension-cao-2025-07-03-binding-2026-01-11","passageId":"p-ad492a1848842f83193deeff","quote":"Ze treedt in werking op 1 januari 2025 en houdt op van kracht te zijn op 31 december 2025."},{"id":"e21","sourceId":"pc124-extension-cao-2025-12-11-binding-2026-03-30","passageId":"p-2ce5038896c5a1f964abfa58","quote":"Inhoudstafel van 20 april 2026"},{"id":"e22","sourceId":"pc124-extension-cao-2025-12-11-binding-2026-03-30","passageId":"p-28346577f41908ccc240b74f","quote":"Ze treedt in werking op 1 januari 2026 en houdt op van kracht te zijn op 31 maart 2026."},{"id":"e23","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-c7eab7fa81c14d1aa65787b9","quote":"Inhoudstafel van 21 september 2026"},{"id":"e24","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-0ebf6cebaec868fc0a59dfe9","quote":"Ze treedt in werking op 1 april 2026 en houdt op van kracht te zijn op 31 december 2026."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e6"],"note":"Art. 82, para. 1: the fixed-term parts of the agreement are in force from 1 January 2023. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e7"],"note":"Exclusive. Art. 82, para. 1, as replaced by the agreement of 5 February 2026: the fixed-term parts expire on 31 December 2026. The original end date was 31 December 2024."},"verifiedOn":"2026-12-24"}}
```

## lk-3a39f16c-9f8b-4dbc-973a-335b25682558

- inputSha256: `0e40b85069897f831cad6c6e319ff62ede87b713428a4f525912dcda77fed514`
- dependencyDigests: `{}`
- passages: pc124-cao-2023-06-26-training-employment/p-53ed9a995914087194b61d69 (context), pc124-cao-2023-06-26-training-employment/p-98453b9a1e91ce56dc999ca0 (cited), pc124-cao-2023-06-26-training-employment/p-07dabdee13073a6c10f3b053 (cited), pc124-cao-2023-06-26-training-employment/p-dac5eb6c15a6c2c38837a111 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-b5198522dfd29a11290768f2 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-2c100c88cccbc40878edc7d1 (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-5d5f9851b9e9c4b65444fe68 (context), pc124-cao-2023-06-26-training-employment/p-1cf8d2a2b908a6fecc3002d6 (context), pc124-cao-2023-06-26-training-employment/p-1f69a1b81527a627d3ce11ab (cited), pc124-cao-2023-06-26-training-employment/p-50c3905ee5bfae91ddbb233f (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-e18c42587ddaa2f9ade6ebe8 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-6e3e2857f626a447929f0a1b (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-c54ba54530c301a1630269e6 (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-6fb6f9b06cf3b552c9993be8 (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-b36aa9abe8b2f8d01317d50b (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-0c8e2ed747542323c4706280 (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-3af220cdf5396c6fc0236d2c (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-8068c2dc14a2949aa9da50f5 (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-0fc40ce24092c291da26dd52 (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-25ced9cd9132df652cf7c6dd (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-5a94dd69d9d4f1ec3f394453 (context), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (cited), collective-agreements-act-1968/p-36a9cc3e736c8903030147ce (context), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-45832e2b742ea7f37a7887e7 (cited), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-fa62c8147e946f7cb029fb13 (context), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-570a9cf8be09073fa704809f (cited), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-a90632d1e1e2ae50188db9df (context), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-eeb072ac42033c73336c40c8 (context), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-b5528c425be2fd5f050ae298 (cited), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-14a815b99e2f90cf284a7ec7 (context), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-a55451a476d8bf4a01688b77 (context), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-ad492a1848842f83193deeff (cited), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-2d9531bf87846732f48f85de (context), pc124-extension-cao-2025-12-11-binding-2026-03-30/p-2ce5038896c5a1f964abfa58 (cited), pc124-extension-cao-2025-12-11-binding-2026-03-30/p-ec4cb03e970685678ed18c89 (context), pc124-extension-cao-2025-12-11-binding-2026-03-30/p-58e88cffefe068c557136e98 (context), pc124-extension-cao-2025-12-11-binding-2026-03-30/p-28346577f41908ccc240b74f (cited), pc124-extension-cao-2025-12-11-binding-2026-03-30/p-7fc6ed8e8c34888d80f6382c (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-c7eab7fa81c14d1aa65787b9 (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-b9fb6dfb444d47445cce1e82 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-b6ca515416c651065e621c86 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-0ebf6cebaec868fc0a59dfe9 (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-329e7aa1f160672b1caf3a3c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3a39f16c-9f8b-4dbc-973a-335b25682558","kind":"threshold","title":"PC 124 training CAO 2023 art. 34: trainings that cannot be given in one day must total at least 8 hours with parts of at least 2 hours","actor":{"text":"PC 124 companies organising 'short' trainings that, due to specific circumstances, cannot be given in one day.","evidenceIds":["e1","e2"]},"action":{"text":"The minimum duration is 8 hours and each part lasts at least 2 hours; Constructiv's committee works out practical arrangements.","evidenceIds":["e1","e3","e4"]},"conditions":[{"text":"Only short trainings meeting these conditions can receive the sector interventions of arts. 38-39.","evidenceIds":["e5"]}],"timing":[{"text":"Valid within the CAO's term, extended to 31 December 2026.","evidenceIds":["e6"]},{"text":"General binding force: the agreement (181689/CO/124) was made generally binding by the royal decree of 12 August 2024 (Belgian Official Gazette of 27 August 2024), which reproduces it as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement entered into force on 1 January 2023, more than a year before 27 August 2024, so it is generally binding on all PC 124 employers and workers within its scope (art. 31 of that Act) only from 27 August 2023. That decree ceased to have effect when the original term ended on 31 December 2024 (art. 33 of that Act). The agreement of 3 July 2025, which extends the fixed-term parts from 1 January 2025, was made generally binding by the royal decree of 11 January 2026 (Belgian Official Gazette of 23 January 2026), so on the same rule only from 23 January 2025; no binding decree covers 1 to 22 January 2025. The decrees for the two later extensions reach back to the start of those agreements (1 January and 1 April 2026; see limitations).","evidenceIds":["e9","e10","e11","e12","e13","e14","e15","e16","e17","e18","e19","e20","e21","e22","e23","e24","e25"]}],"limitations":["Research package rq-e0f8ed87fc5fc2c1b00b48a753350611 (batch P1-039).","Source is the deposited PC 124 collective agreement of 26 June 2023 on training and employment schemes (181689/CO/124) with the registry's erratum; a collective agreement, not legislation. It was made generally binding by the royal decree of 12 August 2024 (Belgian Official Gazette of 27 August 2024), archived as pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 (see timing). Art. 82 § 1: fixed term 1 January 2023-31 December 2024, extended to 31 December 2026 by the agreements of 3 July 2025, 11 December 2025 and 5 February 2026 (made binding by royal decrees of 11 January 2026, 30 March 2026 and 27 August 2026 respectively, all archived; the agreement of 5 February 2026 also inserts art. 42/1 on monitoring of winter training); art. 1 and Title III chapter 1 (arts. 17-18) are indefinite (art. 82 § 2). What applies from 1 January 2027 is unknown. Financial interventions depend on the separate financing CAO and Constructiv's budget.","Research proposition only (PROPOSED, review null), not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-98453b9a1e91ce56dc999ca0","quote":"Artikel 34. § 1. In afwijking van artikel 20, §2 van Article 34. § 1er. Par dérogation à l'article 20,§2 de"},{"id":"e2","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-98453b9a1e91ce56dc999ca0","quote":"een opleiding die wegens specifieke qui ne peuvent être dispensées en un jour en"},{"id":"e3","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-98453b9a1e91ce56dc999ca0","quote":"gegeven 8 uur. De minimale duur van elk onderdeel heures. La durée minimale de chaque partie de"},{"id":"e4","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-98453b9a1e91ce56dc999ca0","quote":"Constructiv werkt de praktische modaliteiten uit om Constructiv élabore les modalités pratiques pour"},{"id":"e5","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-07dabdee13073a6c10f3b053","quote":"§ 2. Alleen korte opleidingen die aan de in dit § 2. Seules les formations courtes qui répondent"},{"id":"e6","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-2c100c88cccbc40878edc7d1","quote":"§ 3. De huidige overeenkomst verlengt de geldigheidsduur nogmaals tot 31 december 2026 van de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de organisatie van opleidings- en tewerkstellingsstelsels (registratienummer : 181689/CO/124) en wijzigt deze overeenkomst."},{"id":"e7","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-1f69a1b81527a627d3ce11ab","quote":"bepaalde duur. Zij treedt in werking op 1 januari janvier 2023 et prend fin le 31 décembre 2024.\n2023 en verstrijkt op 31 december 2024."},{"id":"e8","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-6e3e2857f626a447929f0a1b","quote":"Zij treedt in werking op 1 januari 2023 en verstrijkt op 31 december 2026"},{"id":"e9","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-6fb6f9b06cf3b552c9993be8","quote":"98576 BELGISCH STAATSBLAD — 27.08.2024 — MONITEUR BELGE"},{"id":"e10","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-6fb6f9b06cf3b552c9993be8","quote":"12 AUGUSTUS 2024. — Koninklijk besluit waarbij algemeen verbin- 12 AOUT 2024. — Arrêté royal rendant obligatoire la convention"},{"id":"e11","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-0c8e2ed747542323c4706280","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail\novergenomen collectieve arbeidsovereenkomst van 26 juni 2023, gesloten du 26 juin 2023, reprise en annexe, conclue au sein de la Commission"},{"id":"e12","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-3af220cdf5396c6fc0236d2c","quote":"geregistreerd op 21 augustus 2023 onder het nummer 181689/CO/124) enregistrée le 21 août 2023 sous le numéro 181689/CO/124)"},{"id":"e13","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-25ced9cd9132df652cf7c6dd","quote":"overeenkomst gesloten voor bepaalde duur. Zij treedt in werking op durée déterminée. Elle entre en vigueur le 1er janvier 2023 et prend fin\n1 januari 2023 en verstrijkt op 31 december 2024. le 31 décembre 2024."},{"id":"e14","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald."},{"id":"e15","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e16","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e17","sourceId":"collective-agreements-act-1968","passageId":"p-6f9801d9ef90a1d85a94b6e4","quote":"Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd."},{"id":"e18","sourceId":"pc124-extension-cao-2025-07-03-binding-2026-01-11","passageId":"p-45832e2b742ea7f37a7887e7","quote":"Inhoudstafel van 23 januari 2026"},{"id":"e19","sourceId":"pc124-extension-cao-2025-07-03-binding-2026-01-11","passageId":"p-570a9cf8be09073fa704809f","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 3 juli 2025"},{"id":"e20","sourceId":"pc124-extension-cao-2025-07-03-binding-2026-01-11","passageId":"p-b5528c425be2fd5f050ae298","quote":"In de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de organisatie van opleidings- en tewerkstellingsstelsels (registratienummer : 181689/CO/124), wordt artikel 82, § 1 vervangen"},{"id":"e21","sourceId":"pc124-extension-cao-2025-07-03-binding-2026-01-11","passageId":"p-ad492a1848842f83193deeff","quote":"Ze treedt in werking op 1 januari 2025 en houdt op van kracht te zijn op 31 december 2025."},{"id":"e22","sourceId":"pc124-extension-cao-2025-12-11-binding-2026-03-30","passageId":"p-2ce5038896c5a1f964abfa58","quote":"Inhoudstafel van 20 april 2026"},{"id":"e23","sourceId":"pc124-extension-cao-2025-12-11-binding-2026-03-30","passageId":"p-28346577f41908ccc240b74f","quote":"Ze treedt in werking op 1 januari 2026 en houdt op van kracht te zijn op 31 maart 2026."},{"id":"e24","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-c7eab7fa81c14d1aa65787b9","quote":"Inhoudstafel van 21 september 2026"},{"id":"e25","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-0ebf6cebaec868fc0a59dfe9","quote":"Ze treedt in werking op 1 april 2026 en houdt op van kracht te zijn op 31 december 2026."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e7"],"note":"Art. 82, para. 1: the fixed-term parts of the agreement are in force from 1 January 2023. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e8"],"note":"Exclusive. Art. 82, para. 1, as replaced by the agreement of 5 February 2026: the fixed-term parts expire on 31 December 2026. The original end date was 31 December 2024."},"verifiedOn":"2026-12-24"}}
```

## lk-47888a71-8740-498c-8e8b-e25fb4cfd131

- inputSha256: `094703e566f40440de40288cc80530ac1ea00c32185c015b5aa43360877bcf0e`
- dependencyDigests: `{}`
- passages: pc124-cao-2023-06-26-training-employment/p-f4ed54a9738a3b105bcadc87 (context), pc124-cao-2023-06-26-training-employment/p-987325190c97d83b04c6a1a4 (cited), pc124-cao-2023-06-26-training-employment/p-e7b1831519e8a916faa80ac7 (context), pc124-cao-2023-06-26-training-employment/p-293f072ba508debef4e15918 (context), pc124-cao-2023-06-26-training-employment/p-ded9b5eb292f45718be15b14 (cited), pc124-cao-2023-06-26-training-employment/p-40d05c4e233a3084d6f07582 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-b5198522dfd29a11290768f2 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-2c100c88cccbc40878edc7d1 (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-5d5f9851b9e9c4b65444fe68 (context), pc124-cao-2023-06-26-training-employment/p-1cf8d2a2b908a6fecc3002d6 (context), pc124-cao-2023-06-26-training-employment/p-1f69a1b81527a627d3ce11ab (cited), pc124-cao-2023-06-26-training-employment/p-50c3905ee5bfae91ddbb233f (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-e18c42587ddaa2f9ade6ebe8 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-6e3e2857f626a447929f0a1b (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-c54ba54530c301a1630269e6 (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-6fb6f9b06cf3b552c9993be8 (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-b36aa9abe8b2f8d01317d50b (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-0c8e2ed747542323c4706280 (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-3af220cdf5396c6fc0236d2c (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-8068c2dc14a2949aa9da50f5 (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-0fc40ce24092c291da26dd52 (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-25ced9cd9132df652cf7c6dd (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-5a94dd69d9d4f1ec3f394453 (context), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (cited), collective-agreements-act-1968/p-36a9cc3e736c8903030147ce (context), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-45832e2b742ea7f37a7887e7 (cited), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-fa62c8147e946f7cb029fb13 (context), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-570a9cf8be09073fa704809f (cited), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-a90632d1e1e2ae50188db9df (context), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-eeb072ac42033c73336c40c8 (context), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-b5528c425be2fd5f050ae298 (cited), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-14a815b99e2f90cf284a7ec7 (context), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-a55451a476d8bf4a01688b77 (context), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-ad492a1848842f83193deeff (cited), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-2d9531bf87846732f48f85de (context), pc124-extension-cao-2025-12-11-binding-2026-03-30/p-2ce5038896c5a1f964abfa58 (cited), pc124-extension-cao-2025-12-11-binding-2026-03-30/p-ec4cb03e970685678ed18c89 (context), pc124-extension-cao-2025-12-11-binding-2026-03-30/p-58e88cffefe068c557136e98 (context), pc124-extension-cao-2025-12-11-binding-2026-03-30/p-28346577f41908ccc240b74f (cited), pc124-extension-cao-2025-12-11-binding-2026-03-30/p-7fc6ed8e8c34888d80f6382c (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-c7eab7fa81c14d1aa65787b9 (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-b9fb6dfb444d47445cce1e82 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-b6ca515416c651065e621c86 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-0ebf6cebaec868fc0a59dfe9 (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-329e7aa1f160672b1caf3a3c (context), pc124-application-procedures-binding-royal-decree-2024-01-24/p-385b4494d0457631564dbecd (context), pc124-application-procedures-binding-royal-decree-2024-01-24/p-c8ccfe5b0b4e74025bfd196d (cited), pc124-application-procedures-binding-royal-decree-2024-01-24/p-400a9c1a7a2b5ed81e1323c1 (cited), pc124-application-procedures-binding-royal-decree-2024-01-24/p-60d9c6b3851a9e6cbe9f204d (context), pc124-application-procedures-binding-royal-decree-2024-01-24/p-58d1ce2ea42dcb4490c3861e (cited), pc124-application-procedures-binding-royal-decree-2024-01-24/p-fe8675391cf65cb89e366f20 (context), pc124-application-procedures-binding-royal-decree-2024-01-24/p-1269611852325819ceea8303 (context), pc124-application-procedures-binding-royal-decree-2024-01-24/p-243a79d72a2c0fd4edf1b3ea (context), pc124-application-procedures-binding-royal-decree-2024-01-24/p-e709c231076a7f7fd7625014 (cited), pc124-application-procedures-binding-royal-decree-2024-01-24/p-ee6e8f921b80fefa6af00ac1 (context), pc124-application-procedures-binding-royal-decree-2024-01-24/p-37551fa2f9a84bf847f644e5 (context), pc124-application-procedures-binding-royal-decree-2024-01-24/p-a49691d7ce8cc181952aa8a8 (cited), pc124-application-procedures-binding-royal-decree-2024-01-24/p-39bc7ad4f5920744783becdd (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-81ec09d443a3866e58ab615e (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-0d0a0d57fe4f76e82cb9cd46 (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-17033e0032462715d4293e1c (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-101a6f0f9971eed3a6798c37 (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-b6a5006d5137750518cb2fed (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-03540fbb988bd915c5b46c16 (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-54eb837eaaf80b6d386718f9 (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-d0fd6d3196e34533e1e4ab5b (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-352a68c647798e29379fe327 (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-27f17a0535e285b81ca0c163 (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-8dc7efbd78aa2443c001b401 (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-553e2c99329349a8bd0e8ad5 (context), pc124-cao-2023-06-26-training-employment/p-b1f6ab38ed1a1124151de6cd (context), pc124-cao-2023-06-26-training-employment/p-3c7b8a0ff32d6c0975115112 (cited), pc124-cao-2023-06-26-training-employment/p-fe705578bd3ff753e5f654f9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-47888a71-8740-498c-8e8b-e25fb4cfd131","kind":"threshold","title":"PC 124 training CAO 2023 art. 21: sector-funded weekday training capped at 140 hours per worker per year (1 September-31 August)","actor":{"text":"PC 124 company requesting sector financing for training programmes in its training plan.","evidenceIds":["e1"]},"action":{"text":"All programmes for which sector financing is requested may not exceed 140 hours per worker per year; companies can join Constructiv's programmed trainings by adopting a training plan (art. 22).","evidenceIds":["e1","e2","e4"]},"conditions":[{"text":"Access to the worker training schemes of title III (PC 124 agreement of 26 June 2023 on the application procedures, 181722/CO/124, made generally binding by the royal decree of 24 January 2024 and extended to 31 December 2026): they are not open to an undertaking whose employer owes sums to Constructiv, including under the loyalty and bad-weather stamp scheme (art. 9). Before starting the procedure the employer informs and consults the union delegation or, if there is none, the workers (art. 4), and access is granted by a visa from Constructiv (art. 12 § 2).","evidenceIds":["e26","e27","e28","e29","e30","e31"]}],"timing":[{"text":"The year runs from 1 September to 31 August of the following calendar year.","evidenceIds":["e3"]},{"text":"Valid within the CAO's term, extended to 31 December 2026.","evidenceIds":["e6"]},{"text":"General binding force: the agreement (181689/CO/124) was made generally binding by the royal decree of 12 August 2024 (Belgian Official Gazette of 27 August 2024), which reproduces it as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement entered into force on 1 January 2023, more than a year before 27 August 2024, so it is generally binding on all PC 124 employers and workers within its scope (art. 31 of that Act) only from 27 August 2023. That decree ceased to have effect when the original term ended on 31 December 2024 (art. 33 of that Act). The agreement of 3 July 2025, which extends the fixed-term parts from 1 January 2025, was made generally binding by the royal decree of 11 January 2026 (Belgian Official Gazette of 23 January 2026), so on the same rule only from 23 January 2025; no binding decree covers 1 to 22 January 2025. The decrees for the two later extensions reach back to the start of those agreements (1 January and 1 April 2026; see limitations).","evidenceIds":["e9","e10","e11","e12","e13","e14","e15","e16","e17","e18","e19","e20","e21","e22","e23","e24","e25"]}],"quantities":[{"text":"Maximum 140 hours per worker per year; each programme between 4 and 140 hours (art. 20 § 2, context), except digital training (at least 2 hours, art. 28), training that cannot be given in one day (at least 8 hours, in parts of at least 2 hours, art. 34 § 1) and the mentor trajectory (hours set in its programme, at least 80, art. 46 § 2).","evidenceIds":["e2","e5","e32","e33","e34","e35","e36"]}],"limitations":["Research package rq-38c75107f0dfff927c644994a98723b3 (batch P1-039).","Source is the deposited PC 124 collective agreement of 26 June 2023 on training and employment schemes (181689/CO/124) with the registry's erratum; a collective agreement, not legislation. It was made generally binding by the royal decree of 12 August 2024 (Belgian Official Gazette of 27 August 2024), archived as pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 (see timing). Art. 82 § 1: fixed term 1 January 2023-31 December 2024, extended to 31 December 2026 by the agreements of 3 July 2025, 11 December 2025 and 5 February 2026 (made binding by royal decrees of 11 January 2026, 30 March 2026 and 27 August 2026 respectively, all archived; the agreement of 5 February 2026 also inserts art. 42/1 on monitoring of winter training); art. 1 and Title III chapter 1 (arts. 17-18) are indefinite (art. 82 § 2). What applies from 1 January 2027 is unknown. Financial interventions depend on the separate financing CAO and Constructiv's budget.","Research proposition only (PROPOSED, review null), not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-987325190c97d83b04c6a1a4","quote":"Artikel 21. Het geheel van opleidingsprogramma's, Article 21. L'ensemble des programmes de"},{"id":"e2","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-987325190c97d83b04c6a1a4","quote":"van 140 uur per werknemer en per jaar. Het jaar heures par travailleur et par année débutant le 1er"},{"id":"e3","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-987325190c97d83b04c6a1a4","quote":"loopt van 1 september tot 31 augustus van het septembre et se terminant le 31 août de l'année"},{"id":"e4","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-987325190c97d83b04c6a1a4","quote":"De bij artikel1 bedoelde ondernemingen kunnen tot Les entreprises visees à l'article 1er peuvent"},{"id":"e5","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-ded9b5eb292f45718be15b14","quote":"plan van de onderneming is vastgesteld, bedraagt par le plan de formation de l'entreprise a une durée"},{"id":"e6","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-2c100c88cccbc40878edc7d1","quote":"§ 3. De huidige overeenkomst verlengt de geldigheidsduur nogmaals tot 31 december 2026 van de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de organisatie van opleidings- en tewerkstellingsstelsels (registratienummer : 181689/CO/124) en wijzigt deze overeenkomst."},{"id":"e7","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-1f69a1b81527a627d3ce11ab","quote":"bepaalde duur. Zij treedt in werking op 1 januari janvier 2023 et prend fin le 31 décembre 2024.\n2023 en verstrijkt op 31 december 2024."},{"id":"e8","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-6e3e2857f626a447929f0a1b","quote":"Zij treedt in werking op 1 januari 2023 en verstrijkt op 31 december 2026"},{"id":"e9","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-6fb6f9b06cf3b552c9993be8","quote":"98576 BELGISCH STAATSBLAD — 27.08.2024 — MONITEUR BELGE"},{"id":"e10","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-6fb6f9b06cf3b552c9993be8","quote":"12 AUGUSTUS 2024. — Koninklijk besluit waarbij algemeen verbin- 12 AOUT 2024. — Arrêté royal rendant obligatoire la convention"},{"id":"e11","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-0c8e2ed747542323c4706280","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail\novergenomen collectieve arbeidsovereenkomst van 26 juni 2023, gesloten du 26 juin 2023, reprise en annexe, conclue au sein de la Commission"},{"id":"e12","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-3af220cdf5396c6fc0236d2c","quote":"geregistreerd op 21 augustus 2023 onder het nummer 181689/CO/124) enregistrée le 21 août 2023 sous le numéro 181689/CO/124)"},{"id":"e13","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-25ced9cd9132df652cf7c6dd","quote":"overeenkomst gesloten voor bepaalde duur. Zij treedt in werking op durée déterminée. Elle entre en vigueur le 1er janvier 2023 et prend fin\n1 januari 2023 en verstrijkt op 31 december 2024. le 31 décembre 2024."},{"id":"e14","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald."},{"id":"e15","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e16","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e17","sourceId":"collective-agreements-act-1968","passageId":"p-6f9801d9ef90a1d85a94b6e4","quote":"Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd."},{"id":"e18","sourceId":"pc124-extension-cao-2025-07-03-binding-2026-01-11","passageId":"p-45832e2b742ea7f37a7887e7","quote":"Inhoudstafel van 23 januari 2026"},{"id":"e19","sourceId":"pc124-extension-cao-2025-07-03-binding-2026-01-11","passageId":"p-570a9cf8be09073fa704809f","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 3 juli 2025"},{"id":"e20","sourceId":"pc124-extension-cao-2025-07-03-binding-2026-01-11","passageId":"p-b5528c425be2fd5f050ae298","quote":"In de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de organisatie van opleidings- en tewerkstellingsstelsels (registratienummer : 181689/CO/124), wordt artikel 82, § 1 vervangen"},{"id":"e21","sourceId":"pc124-extension-cao-2025-07-03-binding-2026-01-11","passageId":"p-ad492a1848842f83193deeff","quote":"Ze treedt in werking op 1 januari 2025 en houdt op van kracht te zijn op 31 december 2025."},{"id":"e22","sourceId":"pc124-extension-cao-2025-12-11-binding-2026-03-30","passageId":"p-2ce5038896c5a1f964abfa58","quote":"Inhoudstafel van 20 april 2026"},{"id":"e23","sourceId":"pc124-extension-cao-2025-12-11-binding-2026-03-30","passageId":"p-28346577f41908ccc240b74f","quote":"Ze treedt in werking op 1 januari 2026 en houdt op van kracht te zijn op 31 maart 2026."},{"id":"e24","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-c7eab7fa81c14d1aa65787b9","quote":"Inhoudstafel van 21 september 2026"},{"id":"e25","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-0ebf6cebaec868fc0a59dfe9","quote":"Ze treedt in werking op 1 april 2026 en houdt op van kracht te zijn op 31 december 2026."},{"id":"e26","sourceId":"pc124-application-procedures-binding-royal-decree-2024-01-24","passageId":"p-c8ccfe5b0b4e74025bfd196d","quote":"Deze overeenkomst bepaalt de toepassingsprocedure en de toegangsvoorwaarden tot de opleidingsregelingen die door titel III van de kader-collectieve arbeidsovereenkomst worden vastgesteld."},{"id":"e27","sourceId":"pc124-application-procedures-binding-royal-decree-2024-01-24","passageId":"p-58d1ce2ea42dcb4490c3861e","quote":"De regelingen voor de opleiding van werknemers gelden niet voor de ondernemingen waarvan de werkgever schulden heeft bij Constructiv, met inbegrip van de toepassing van het stelsel van de getrouwheids- en weerverletzegels."},{"id":"e28","sourceId":"pc124-application-procedures-binding-royal-decree-2024-01-24","passageId":"p-400a9c1a7a2b5ed81e1323c1","quote":"De werkgever informeert en raadpleegt, vóór het opstarten van de bij artikel 3 bepaalde toetredingsprocedure, de vakbondsafvaardiging van de onderneming of bij ontstentenis, de arbeiders."},{"id":"e29","sourceId":"pc124-application-procedures-binding-royal-decree-2024-01-24","passageId":"p-e709c231076a7f7fd7625014","quote":"Het in § 1 bedoelde akkoord leidt tot de afgifte aan de werkgever van een toegangsvisum tot het in het ontwerp vermelde opleidingsstelsel."},{"id":"e30","sourceId":"pc124-application-procedures-binding-royal-decree-2024-01-24","passageId":"p-a49691d7ce8cc181952aa8a8","quote":"Gegeven te Brussel, 24 januari 2024."},{"id":"e31","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-0d0a0d57fe4f76e82cb9cd46","quote":"Zij treedt in werking op 1 januari 2023 en verstrijkt op 31 december 2026."},{"id":"e32","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-b6a5006d5137750518cb2fed","quote":"duurtijd van een digitale opleiding 2 uur."},{"id":"e33","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-d0fd6d3196e34533e1e4ab5b","quote":"omstandigheden niet op één dag kan worden gegeven 8 uur. De"},{"id":"e34","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-d0fd6d3196e34533e1e4ab5b","quote":"minimale duur van elk onderdeel van deze opleiding is 2 uur."},{"id":"e35","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-8dc7efbd78aa2443c001b401","quote":"§ 2. Bij afwijking op artikel 20, § 2 wordt het aantal opleidingsuren in"},{"id":"e36","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-3c7b8a0ff32d6c0975115112","quote":"aantal moet een minimum van 80 uur bereiken over"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e7"],"note":"Art. 82, para. 1: the fixed-term parts of the agreement are in force from 1 January 2023. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e8"],"note":"Exclusive. Art. 82, para. 1, as replaced by the agreement of 5 February 2026: the fixed-term parts expire on 31 December 2026. The original end date was 31 December 2024."},"verifiedOn":"2026-12-24"}}
```

## lk-52e05ac6-9365-4576-908b-53c657fbc87d

- inputSha256: `b2a133c067a55928a210c6d3debc8ec480aeba4147f2e400f52307dfb079bf6b`
- dependencyDigests: `{}`
- passages: pc124-cao-2023-06-26-training-employment/p-2b9cdf98b703bb32d339ba3a (context), pc124-cao-2023-06-26-training-employment/p-bd21b38d336f5a72df6f8f96 (cited), pc124-cao-2023-06-26-training-employment/p-578c11adc30f2f026e0cd908 (cited), pc124-cao-2023-06-26-training-employment/p-874edf3fb28c304322bf1ac0 (context), pc124-cao-2023-06-26-training-employment/p-722e8be5285667509d901cf0 (cited), pc124-cao-2023-06-26-training-employment/p-76ac2562f622e59c80c1413a (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-b5198522dfd29a11290768f2 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-2c100c88cccbc40878edc7d1 (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-5d5f9851b9e9c4b65444fe68 (context), pc124-cao-2023-06-26-training-employment/p-1cf8d2a2b908a6fecc3002d6 (context), pc124-cao-2023-06-26-training-employment/p-1f69a1b81527a627d3ce11ab (cited), pc124-cao-2023-06-26-training-employment/p-50c3905ee5bfae91ddbb233f (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-e18c42587ddaa2f9ade6ebe8 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-6e3e2857f626a447929f0a1b (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-c54ba54530c301a1630269e6 (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-6fb6f9b06cf3b552c9993be8 (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-b36aa9abe8b2f8d01317d50b (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-0c8e2ed747542323c4706280 (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-3af220cdf5396c6fc0236d2c (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-8068c2dc14a2949aa9da50f5 (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-0fc40ce24092c291da26dd52 (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-25ced9cd9132df652cf7c6dd (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-5a94dd69d9d4f1ec3f394453 (context), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (cited), collective-agreements-act-1968/p-36a9cc3e736c8903030147ce (context), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-45832e2b742ea7f37a7887e7 (cited), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-fa62c8147e946f7cb029fb13 (context), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-570a9cf8be09073fa704809f (cited), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-a90632d1e1e2ae50188db9df (context), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-eeb072ac42033c73336c40c8 (context), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-b5528c425be2fd5f050ae298 (cited), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-14a815b99e2f90cf284a7ec7 (context), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-a55451a476d8bf4a01688b77 (context), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-ad492a1848842f83193deeff (cited), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-2d9531bf87846732f48f85de (context), pc124-extension-cao-2025-12-11-binding-2026-03-30/p-2ce5038896c5a1f964abfa58 (cited), pc124-extension-cao-2025-12-11-binding-2026-03-30/p-ec4cb03e970685678ed18c89 (context), pc124-extension-cao-2025-12-11-binding-2026-03-30/p-58e88cffefe068c557136e98 (context), pc124-extension-cao-2025-12-11-binding-2026-03-30/p-28346577f41908ccc240b74f (cited), pc124-extension-cao-2025-12-11-binding-2026-03-30/p-7fc6ed8e8c34888d80f6382c (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-c7eab7fa81c14d1aa65787b9 (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-b9fb6dfb444d47445cce1e82 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-b6ca515416c651065e621c86 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-0ebf6cebaec868fc0a59dfe9 (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-329e7aa1f160672b1caf3a3c (context), pc124-application-procedures-binding-royal-decree-2024-01-24/p-385b4494d0457631564dbecd (context), pc124-application-procedures-binding-royal-decree-2024-01-24/p-c8ccfe5b0b4e74025bfd196d (cited), pc124-application-procedures-binding-royal-decree-2024-01-24/p-400a9c1a7a2b5ed81e1323c1 (cited), pc124-application-procedures-binding-royal-decree-2024-01-24/p-60d9c6b3851a9e6cbe9f204d (context), pc124-application-procedures-binding-royal-decree-2024-01-24/p-58d1ce2ea42dcb4490c3861e (cited), pc124-application-procedures-binding-royal-decree-2024-01-24/p-fe8675391cf65cb89e366f20 (context), pc124-application-procedures-binding-royal-decree-2024-01-24/p-1269611852325819ceea8303 (context), pc124-application-procedures-binding-royal-decree-2024-01-24/p-243a79d72a2c0fd4edf1b3ea (context), pc124-application-procedures-binding-royal-decree-2024-01-24/p-e709c231076a7f7fd7625014 (cited), pc124-application-procedures-binding-royal-decree-2024-01-24/p-ee6e8f921b80fefa6af00ac1 (context), pc124-application-procedures-binding-royal-decree-2024-01-24/p-37551fa2f9a84bf847f644e5 (context), pc124-application-procedures-binding-royal-decree-2024-01-24/p-a49691d7ce8cc181952aa8a8 (cited), pc124-application-procedures-binding-royal-decree-2024-01-24/p-39bc7ad4f5920744783becdd (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-81ec09d443a3866e58ab615e (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-0d0a0d57fe4f76e82cb9cd46 (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-17033e0032462715d4293e1c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-52e05ac6-9365-4576-908b-53c657fbc87d","kind":"obligation","title":"PC 124 training CAO 2023 art. 6: to use the sector training schemes the employer completes the training table, returned via the local employers' organisation to the Constructiv regional manager","actor":{"text":"PC 124 employer wishing to use the training and employment schemes of the CAO.","evidenceIds":["e1"]},"action":{"text":"Must use and complete the training table; the first application to use one of the schemes is treated as the training table.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"The table is distributed by local employers' organisations; once completed it is returned to a local employers' organisation, which forwards it to the competent Constructiv regional manager.","evidenceIds":["e4","e5"]},{"text":"Context (art. 6 § 4): the employer consults the union delegation on how the schemes in the table are applied in the company.","evidenceIds":["e6"]},{"text":"Access to the worker training schemes of title III (PC 124 agreement of 26 June 2023 on the application procedures, 181722/CO/124, made generally binding by the royal decree of 24 January 2024 and extended to 31 December 2026): they are not open to an undertaking whose employer owes sums to Constructiv, including under the loyalty and bad-weather stamp scheme (art. 9). Before starting the procedure the employer informs and consults the union delegation or, if there is none, the workers (art. 4), and access is granted by a visa from Constructiv (art. 12 § 2).","evidenceIds":["e27","e28","e29","e30","e31","e32"]}],"timing":[{"text":"Valid within the CAO's term, extended to 31 December 2026.","evidenceIds":["e7"]},{"text":"General binding force: the agreement (181689/CO/124) was made generally binding by the royal decree of 12 August 2024 (Belgian Official Gazette of 27 August 2024), which reproduces it as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement entered into force on 1 January 2023, more than a year before 27 August 2024, so it is generally binding on all PC 124 employers and workers within its scope (art. 31 of that Act) only from 27 August 2023. That decree ceased to have effect when the original term ended on 31 December 2024 (art. 33 of that Act). The agreement of 3 July 2025, which extends the fixed-term parts from 1 January 2025, was made generally binding by the royal decree of 11 January 2026 (Belgian Official Gazette of 23 January 2026), so on the same rule only from 23 January 2025; no binding decree covers 1 to 22 January 2025. The decrees for the two later extensions reach back to the start of those agreements (1 January and 1 April 2026; see limitations).","evidenceIds":["e10","e11","e12","e13","e14","e15","e16","e17","e18","e19","e20","e21","e22","e23","e24","e25","e26"]}],"limitations":["Research package rq-38c75107f0dfff927c644994a98723b3 (batch P1-039).","Source is the deposited PC 124 collective agreement of 26 June 2023 on training and employment schemes (181689/CO/124) with the registry's erratum; a collective agreement, not legislation. It was made generally binding by the royal decree of 12 August 2024 (Belgian Official Gazette of 27 August 2024), archived as pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 (see timing). Art. 82 § 1: fixed term 1 January 2023-31 December 2024, extended to 31 December 2026 by the agreements of 3 July 2025, 11 December 2025 and 5 February 2026 (made binding by royal decrees of 11 January 2026, 30 March 2026 and 27 August 2026 respectively, all archived; the agreement of 5 February 2026 also inserts art. 42/1 on monitoring of winter training); art. 1 and Title III chapter 1 (arts. 17-18) are indefinite (art. 82 § 2). What applies from 1 January 2027 is unknown. Financial interventions depend on the separate financing CAO and Constructiv's budget.","Research proposition only (PROPOSED, review null), not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-bd21b38d336f5a72df6f8f96","quote":"Artikel 6. § 1. Om gebruik te kunnen maken van de Article 6. § 1er• Pour pouvoir accéder aux"},{"id":"e2","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-bd21b38d336f5a72df6f8f96","quote":"werkgever de opleidingstabel gebruiken en formation."},{"id":"e3","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-bd21b38d336f5a72df6f8f96","quote":"Wordt met de opleidingstabel gelijkgesteld de eer- Est assimilée au tableau de formation la première"},{"id":"e4","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-578c11adc30f2f026e0cd908","quote":"§ 2. Deze opleidingstabel bedoeld in § t, wordt ver- § 2. Le tableau de formation visé au § 1er est"},{"id":"e5","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-578c11adc30f2f026e0cd908","quote":"versorganisatie, die de opleidingstabel vervolgens tableau de formation ensuite au manager régional"},{"id":"e6","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-722e8be5285667509d901cf0","quote":"pleegt de werkgever de syndicale afvaardiging over l'employeur consulte la délégation syndicale sur"},{"id":"e7","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-2c100c88cccbc40878edc7d1","quote":"§ 3. De huidige overeenkomst verlengt de geldigheidsduur nogmaals tot 31 december 2026 van de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de organisatie van opleidings- en tewerkstellingsstelsels (registratienummer : 181689/CO/124) en wijzigt deze overeenkomst."},{"id":"e8","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-1f69a1b81527a627d3ce11ab","quote":"bepaalde duur. Zij treedt in werking op 1 januari janvier 2023 et prend fin le 31 décembre 2024.\n2023 en verstrijkt op 31 december 2024."},{"id":"e9","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-6e3e2857f626a447929f0a1b","quote":"Zij treedt in werking op 1 januari 2023 en verstrijkt op 31 december 2026"},{"id":"e10","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-6fb6f9b06cf3b552c9993be8","quote":"98576 BELGISCH STAATSBLAD — 27.08.2024 — MONITEUR BELGE"},{"id":"e11","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-6fb6f9b06cf3b552c9993be8","quote":"12 AUGUSTUS 2024. — Koninklijk besluit waarbij algemeen verbin- 12 AOUT 2024. — Arrêté royal rendant obligatoire la convention"},{"id":"e12","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-0c8e2ed747542323c4706280","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail\novergenomen collectieve arbeidsovereenkomst van 26 juni 2023, gesloten du 26 juin 2023, reprise en annexe, conclue au sein de la Commission"},{"id":"e13","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-3af220cdf5396c6fc0236d2c","quote":"geregistreerd op 21 augustus 2023 onder het nummer 181689/CO/124) enregistrée le 21 août 2023 sous le numéro 181689/CO/124)"},{"id":"e14","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-25ced9cd9132df652cf7c6dd","quote":"overeenkomst gesloten voor bepaalde duur. Zij treedt in werking op durée déterminée. Elle entre en vigueur le 1er janvier 2023 et prend fin\n1 januari 2023 en verstrijkt op 31 december 2024. le 31 décembre 2024."},{"id":"e15","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald."},{"id":"e16","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e17","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e18","sourceId":"collective-agreements-act-1968","passageId":"p-6f9801d9ef90a1d85a94b6e4","quote":"Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd."},{"id":"e19","sourceId":"pc124-extension-cao-2025-07-03-binding-2026-01-11","passageId":"p-45832e2b742ea7f37a7887e7","quote":"Inhoudstafel van 23 januari 2026"},{"id":"e20","sourceId":"pc124-extension-cao-2025-07-03-binding-2026-01-11","passageId":"p-570a9cf8be09073fa704809f","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 3 juli 2025"},{"id":"e21","sourceId":"pc124-extension-cao-2025-07-03-binding-2026-01-11","passageId":"p-b5528c425be2fd5f050ae298","quote":"In de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de organisatie van opleidings- en tewerkstellingsstelsels (registratienummer : 181689/CO/124), wordt artikel 82, § 1 vervangen"},{"id":"e22","sourceId":"pc124-extension-cao-2025-07-03-binding-2026-01-11","passageId":"p-ad492a1848842f83193deeff","quote":"Ze treedt in werking op 1 januari 2025 en houdt op van kracht te zijn op 31 december 2025."},{"id":"e23","sourceId":"pc124-extension-cao-2025-12-11-binding-2026-03-30","passageId":"p-2ce5038896c5a1f964abfa58","quote":"Inhoudstafel van 20 april 2026"},{"id":"e24","sourceId":"pc124-extension-cao-2025-12-11-binding-2026-03-30","passageId":"p-28346577f41908ccc240b74f","quote":"Ze treedt in werking op 1 januari 2026 en houdt op van kracht te zijn op 31 maart 2026."},{"id":"e25","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-c7eab7fa81c14d1aa65787b9","quote":"Inhoudstafel van 21 september 2026"},{"id":"e26","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-0ebf6cebaec868fc0a59dfe9","quote":"Ze treedt in werking op 1 april 2026 en houdt op van kracht te zijn op 31 december 2026."},{"id":"e27","sourceId":"pc124-application-procedures-binding-royal-decree-2024-01-24","passageId":"p-c8ccfe5b0b4e74025bfd196d","quote":"Deze overeenkomst bepaalt de toepassingsprocedure en de toegangsvoorwaarden tot de opleidingsregelingen die door titel III van de kader-collectieve arbeidsovereenkomst worden vastgesteld."},{"id":"e28","sourceId":"pc124-application-procedures-binding-royal-decree-2024-01-24","passageId":"p-58d1ce2ea42dcb4490c3861e","quote":"De regelingen voor de opleiding van werknemers gelden niet voor de ondernemingen waarvan de werkgever schulden heeft bij Constructiv, met inbegrip van de toepassing van het stelsel van de getrouwheids- en weerverletzegels."},{"id":"e29","sourceId":"pc124-application-procedures-binding-royal-decree-2024-01-24","passageId":"p-400a9c1a7a2b5ed81e1323c1","quote":"De werkgever informeert en raadpleegt, vóór het opstarten van de bij artikel 3 bepaalde toetredingsprocedure, de vakbondsafvaardiging van de onderneming of bij ontstentenis, de arbeiders."},{"id":"e30","sourceId":"pc124-application-procedures-binding-royal-decree-2024-01-24","passageId":"p-e709c231076a7f7fd7625014","quote":"Het in § 1 bedoelde akkoord leidt tot de afgifte aan de werkgever van een toegangsvisum tot het in het ontwerp vermelde opleidingsstelsel."},{"id":"e31","sourceId":"pc124-application-procedures-binding-royal-decree-2024-01-24","passageId":"p-a49691d7ce8cc181952aa8a8","quote":"Gegeven te Brussel, 24 januari 2024."},{"id":"e32","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-0d0a0d57fe4f76e82cb9cd46","quote":"Zij treedt in werking op 1 januari 2023 en verstrijkt op 31 december 2026."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e8"],"note":"Art. 82, para. 1: the fixed-term parts of the agreement are in force from 1 January 2023. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e9"],"note":"Exclusive. Art. 82, para. 1, as replaced by the agreement of 5 February 2026: the fixed-term parts expire on 31 December 2026. The original end date was 31 December 2024."},"verifiedOn":"2026-12-24"}}
```

## lk-6453bebd-f0ea-4ab2-8872-f51bf7e30a8f

- inputSha256: `725046c13c8a940daced13e8efc60c6e764a79038d0ab70a808590541c28745e`
- dependencyDigests: `{}`
- passages: pc124-cao-2023-06-26-training-employment/p-1ab6c7e8bd6c849da226292c (context), pc124-cao-2023-06-26-training-employment/p-305310cd15881806304c1f95 (cited), pc124-cao-2023-06-26-training-employment/p-50f4bc26d834f223de491dff (cited), pc124-cao-2023-06-26-training-employment/p-8501b18fc85e347f45b1ed25 (cited), pc124-cao-2023-06-26-training-employment/p-a4ed2c1628ee403dc0ba43cb (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-b5198522dfd29a11290768f2 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-2c100c88cccbc40878edc7d1 (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-5d5f9851b9e9c4b65444fe68 (context), pc124-cao-2023-06-26-training-employment/p-1cf8d2a2b908a6fecc3002d6 (context), pc124-cao-2023-06-26-training-employment/p-1f69a1b81527a627d3ce11ab (cited), pc124-cao-2023-06-26-training-employment/p-50c3905ee5bfae91ddbb233f (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-e18c42587ddaa2f9ade6ebe8 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-6e3e2857f626a447929f0a1b (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-c54ba54530c301a1630269e6 (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-6fb6f9b06cf3b552c9993be8 (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-b36aa9abe8b2f8d01317d50b (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-0c8e2ed747542323c4706280 (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-3af220cdf5396c6fc0236d2c (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-8068c2dc14a2949aa9da50f5 (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-0fc40ce24092c291da26dd52 (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-25ced9cd9132df652cf7c6dd (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-5a94dd69d9d4f1ec3f394453 (context), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (cited), collective-agreements-act-1968/p-36a9cc3e736c8903030147ce (context), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-45832e2b742ea7f37a7887e7 (cited), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-fa62c8147e946f7cb029fb13 (context), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-570a9cf8be09073fa704809f (cited), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-a90632d1e1e2ae50188db9df (context), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-eeb072ac42033c73336c40c8 (context), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-b5528c425be2fd5f050ae298 (cited), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-14a815b99e2f90cf284a7ec7 (context), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-a55451a476d8bf4a01688b77 (context), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-ad492a1848842f83193deeff (cited), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-2d9531bf87846732f48f85de (context), pc124-extension-cao-2025-12-11-binding-2026-03-30/p-2ce5038896c5a1f964abfa58 (cited), pc124-extension-cao-2025-12-11-binding-2026-03-30/p-ec4cb03e970685678ed18c89 (context), pc124-extension-cao-2025-12-11-binding-2026-03-30/p-58e88cffefe068c557136e98 (context), pc124-extension-cao-2025-12-11-binding-2026-03-30/p-28346577f41908ccc240b74f (cited), pc124-extension-cao-2025-12-11-binding-2026-03-30/p-7fc6ed8e8c34888d80f6382c (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-c7eab7fa81c14d1aa65787b9 (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-b9fb6dfb444d47445cce1e82 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-b6ca515416c651065e621c86 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-0ebf6cebaec868fc0a59dfe9 (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-329e7aa1f160672b1caf3a3c (context), pc124-application-procedures-binding-royal-decree-2024-01-24/p-385b4494d0457631564dbecd (context), pc124-application-procedures-binding-royal-decree-2024-01-24/p-c8ccfe5b0b4e74025bfd196d (cited), pc124-application-procedures-binding-royal-decree-2024-01-24/p-400a9c1a7a2b5ed81e1323c1 (cited), pc124-application-procedures-binding-royal-decree-2024-01-24/p-60d9c6b3851a9e6cbe9f204d (context), pc124-application-procedures-binding-royal-decree-2024-01-24/p-58d1ce2ea42dcb4490c3861e (cited), pc124-application-procedures-binding-royal-decree-2024-01-24/p-fe8675391cf65cb89e366f20 (context), pc124-application-procedures-binding-royal-decree-2024-01-24/p-1269611852325819ceea8303 (context), pc124-application-procedures-binding-royal-decree-2024-01-24/p-243a79d72a2c0fd4edf1b3ea (context), pc124-application-procedures-binding-royal-decree-2024-01-24/p-e709c231076a7f7fd7625014 (cited), pc124-application-procedures-binding-royal-decree-2024-01-24/p-ee6e8f921b80fefa6af00ac1 (context), pc124-application-procedures-binding-royal-decree-2024-01-24/p-37551fa2f9a84bf847f644e5 (context), pc124-application-procedures-binding-royal-decree-2024-01-24/p-a49691d7ce8cc181952aa8a8 (cited), pc124-application-procedures-binding-royal-decree-2024-01-24/p-39bc7ad4f5920744783becdd (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-81ec09d443a3866e58ab615e (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-0d0a0d57fe4f76e82cb9cd46 (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-17033e0032462715d4293e1c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6453bebd-f0ea-4ab2-8872-f51bf7e30a8f","kind":"financial","title":"PC 124 training CAO 2023 art. 41: winter training at the employer's initiative; Constructiv refunds EUR 10 per hour, at most 160 hours per winter period","actor":{"text":"PC 124 employer that takes the initiative to use the winter-training scheme coordinated by Constructiv.","evidenceIds":["e1"]},"action":{"text":"May use the scheme without first exhausting its weekday-training rights; Constructiv refunds the employer a flat amount per hour of training actually followed at a structurally recognised centre.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Access to the worker training schemes of title III (PC 124 agreement of 26 June 2023 on the application procedures, 181722/CO/124, made generally binding by the royal decree of 24 January 2024 and extended to 31 December 2026): they are not open to an undertaking whose employer owes sums to Constructiv, including under the loyalty and bad-weather stamp scheme (art. 9). Before starting the procedure the employer informs and consults the union delegation or, if there is none, the workers (art. 4), and access is granted by a visa from Constructiv (art. 12 § 2).","evidenceIds":["e28","e29","e30","e31","e32","e33"]}],"exceptions":[{"text":"If the centre provides the training free of charge, Constructiv pays the EUR 10 directly to the centre, which must submit the programme and cost structure in advance.","evidenceIds":["e6","e7"]}],"timing":[{"text":"Valid within the CAO's term, extended to 31 December 2026.","evidenceIds":["e8"]},{"text":"General binding force: the agreement (181689/CO/124) was made generally binding by the royal decree of 12 August 2024 (Belgian Official Gazette of 27 August 2024), which reproduces it as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement entered into force on 1 January 2023, more than a year before 27 August 2024, so it is generally binding on all PC 124 employers and workers within its scope (art. 31 of that Act) only from 27 August 2023. That decree ceased to have effect when the original term ended on 31 December 2024 (art. 33 of that Act). The agreement of 3 July 2025, which extends the fixed-term parts from 1 January 2025, was made generally binding by the royal decree of 11 January 2026 (Belgian Official Gazette of 23 January 2026), so on the same rule only from 23 January 2025; no binding decree covers 1 to 22 January 2025. The decrees for the two later extensions reach back to the start of those agreements (1 January and 1 April 2026; see limitations).","evidenceIds":["e11","e12","e13","e14","e15","e16","e17","e18","e19","e20","e21","e22","e23","e24","e25","e26","e27"]}],"quantities":[{"text":"EUR 10.00 per hour actually followed, maximum 160 hours per winter period.","evidenceIds":["e4","e5"]}],"limitations":["Research package rq-e0f8ed87fc5fc2c1b00b48a753350611 (batch P1-039).","Source is the deposited PC 124 collective agreement of 26 June 2023 on training and employment schemes (181689/CO/124) with the registry's erratum; a collective agreement, not legislation. It was made generally binding by the royal decree of 12 August 2024 (Belgian Official Gazette of 27 August 2024), archived as pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 (see timing). Art. 82 § 1: fixed term 1 January 2023-31 December 2024, extended to 31 December 2026 by the agreements of 3 July 2025, 11 December 2025 and 5 February 2026 (made binding by royal decrees of 11 January 2026, 30 March 2026 and 27 August 2026 respectively, all archived; the agreement of 5 February 2026 also inserts art. 42/1 on monitoring of winter training); art. 1 and Title III chapter 1 (arts. 17-18) are indefinite (art. 82 § 2). What applies from 1 January 2027 is unknown. Financial interventions depend on the separate financing CAO and Constructiv's budget.","The agreement does not define 'winter period'. Art. 41 § 2 (cited) limits winter training to structurally recognised centres of the listed partners; that list is the one of art. 40 § 1 without SYNTRA; the art. 40 § 3 route for other centres does not appear to apply.","Research proposition only (PROPOSED, review null), not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-305310cd15881806304c1f95","quote":"Artikel41. § 1. De werkgever die het initiatief Article 41. § 1er. L'employeur qui prend l'initiative"},{"id":"e2","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-305310cd15881806304c1f95","quote":"toepassen zonder te moeten wachten tot de régime sans attendre d'avoir épuisé le droit de"},{"id":"e3","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-50f4bc26d834f223de491dff","quote":"§ 2. De winteropleiding kan enkel worden § 2. La formation hivernale ne peut être organisée"},{"id":"e4","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-8501b18fc85e347f45b1ed25","quote":"betaalt aan de werkgever een forfaitair bedrag van compétent. Constructiv rembourse à l'employeur"},{"id":"e5","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-8501b18fc85e347f45b1ed25","quote":"met een maximum van 160 uur per winterperiode. formation effectivement suivie avec un maximum"},{"id":"e6","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-8501b18fc85e347f45b1ed25","quote":"gratis door het opleidingscentrum wordt organisée gratuitement par le centre de formation,"},{"id":"e7","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-8501b18fc85e347f45b1ed25","quote":"opleidingsprogramma en de kostenstructuur programme de la formation et la structure du coût."},{"id":"e8","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-2c100c88cccbc40878edc7d1","quote":"§ 3. De huidige overeenkomst verlengt de geldigheidsduur nogmaals tot 31 december 2026 van de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de organisatie van opleidings- en tewerkstellingsstelsels (registratienummer : 181689/CO/124) en wijzigt deze overeenkomst."},{"id":"e9","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-1f69a1b81527a627d3ce11ab","quote":"bepaalde duur. Zij treedt in werking op 1 januari janvier 2023 et prend fin le 31 décembre 2024.\n2023 en verstrijkt op 31 december 2024."},{"id":"e10","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-6e3e2857f626a447929f0a1b","quote":"Zij treedt in werking op 1 januari 2023 en verstrijkt op 31 december 2026"},{"id":"e11","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-6fb6f9b06cf3b552c9993be8","quote":"98576 BELGISCH STAATSBLAD — 27.08.2024 — MONITEUR BELGE"},{"id":"e12","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-6fb6f9b06cf3b552c9993be8","quote":"12 AUGUSTUS 2024. — Koninklijk besluit waarbij algemeen verbin- 12 AOUT 2024. — Arrêté royal rendant obligatoire la convention"},{"id":"e13","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-0c8e2ed747542323c4706280","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail\novergenomen collectieve arbeidsovereenkomst van 26 juni 2023, gesloten du 26 juin 2023, reprise en annexe, conclue au sein de la Commission"},{"id":"e14","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-3af220cdf5396c6fc0236d2c","quote":"geregistreerd op 21 augustus 2023 onder het nummer 181689/CO/124) enregistrée le 21 août 2023 sous le numéro 181689/CO/124)"},{"id":"e15","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-25ced9cd9132df652cf7c6dd","quote":"overeenkomst gesloten voor bepaalde duur. Zij treedt in werking op durée déterminée. Elle entre en vigueur le 1er janvier 2023 et prend fin\n1 januari 2023 en verstrijkt op 31 december 2024. le 31 décembre 2024."},{"id":"e16","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald."},{"id":"e17","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e18","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e19","sourceId":"collective-agreements-act-1968","passageId":"p-6f9801d9ef90a1d85a94b6e4","quote":"Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd."},{"id":"e20","sourceId":"pc124-extension-cao-2025-07-03-binding-2026-01-11","passageId":"p-45832e2b742ea7f37a7887e7","quote":"Inhoudstafel van 23 januari 2026"},{"id":"e21","sourceId":"pc124-extension-cao-2025-07-03-binding-2026-01-11","passageId":"p-570a9cf8be09073fa704809f","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 3 juli 2025"},{"id":"e22","sourceId":"pc124-extension-cao-2025-07-03-binding-2026-01-11","passageId":"p-b5528c425be2fd5f050ae298","quote":"In de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de organisatie van opleidings- en tewerkstellingsstelsels (registratienummer : 181689/CO/124), wordt artikel 82, § 1 vervangen"},{"id":"e23","sourceId":"pc124-extension-cao-2025-07-03-binding-2026-01-11","passageId":"p-ad492a1848842f83193deeff","quote":"Ze treedt in werking op 1 januari 2025 en houdt op van kracht te zijn op 31 december 2025."},{"id":"e24","sourceId":"pc124-extension-cao-2025-12-11-binding-2026-03-30","passageId":"p-2ce5038896c5a1f964abfa58","quote":"Inhoudstafel van 20 april 2026"},{"id":"e25","sourceId":"pc124-extension-cao-2025-12-11-binding-2026-03-30","passageId":"p-28346577f41908ccc240b74f","quote":"Ze treedt in werking op 1 januari 2026 en houdt op van kracht te zijn op 31 maart 2026."},{"id":"e26","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-c7eab7fa81c14d1aa65787b9","quote":"Inhoudstafel van 21 september 2026"},{"id":"e27","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-0ebf6cebaec868fc0a59dfe9","quote":"Ze treedt in werking op 1 april 2026 en houdt op van kracht te zijn op 31 december 2026."},{"id":"e28","sourceId":"pc124-application-procedures-binding-royal-decree-2024-01-24","passageId":"p-c8ccfe5b0b4e74025bfd196d","quote":"Deze overeenkomst bepaalt de toepassingsprocedure en de toegangsvoorwaarden tot de opleidingsregelingen die door titel III van de kader-collectieve arbeidsovereenkomst worden vastgesteld."},{"id":"e29","sourceId":"pc124-application-procedures-binding-royal-decree-2024-01-24","passageId":"p-58d1ce2ea42dcb4490c3861e","quote":"De regelingen voor de opleiding van werknemers gelden niet voor de ondernemingen waarvan de werkgever schulden heeft bij Constructiv, met inbegrip van de toepassing van het stelsel van de getrouwheids- en weerverletzegels."},{"id":"e30","sourceId":"pc124-application-procedures-binding-royal-decree-2024-01-24","passageId":"p-400a9c1a7a2b5ed81e1323c1","quote":"De werkgever informeert en raadpleegt, vóór het opstarten van de bij artikel 3 bepaalde toetredingsprocedure, de vakbondsafvaardiging van de onderneming of bij ontstentenis, de arbeiders."},{"id":"e31","sourceId":"pc124-application-procedures-binding-royal-decree-2024-01-24","passageId":"p-e709c231076a7f7fd7625014","quote":"Het in § 1 bedoelde akkoord leidt tot de afgifte aan de werkgever van een toegangsvisum tot het in het ontwerp vermelde opleidingsstelsel."},{"id":"e32","sourceId":"pc124-application-procedures-binding-royal-decree-2024-01-24","passageId":"p-a49691d7ce8cc181952aa8a8","quote":"Gegeven te Brussel, 24 januari 2024."},{"id":"e33","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-0d0a0d57fe4f76e82cb9cd46","quote":"Zij treedt in werking op 1 januari 2023 en verstrijkt op 31 december 2026."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e9"],"note":"Art. 82, para. 1: the fixed-term parts of the agreement are in force from 1 January 2023. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e10"],"note":"Exclusive. Art. 82, para. 1, as replaced by the agreement of 5 February 2026: the fixed-term parts expire on 31 December 2026. The original end date was 31 December 2024."},"verifiedOn":"2026-12-24"}}
```

## lk-7e43de17-2561-432b-b438-a77f016a5a3d

- inputSha256: `b6eeefafdf1eb26ec866c44939a88d4d0f76de7ca678dcb3a715ffe701f88143`
- dependencyDigests: `{}`
- passages: pc124-cao-2023-06-26-training-employment/p-9fb7d284a495a802198491a8 (context), pc124-cao-2023-06-26-training-employment/p-eef3771984463551c03ab672 (cited), pc124-cao-2023-06-26-training-employment/p-69fe3e9e0e4319bac229fec4 (context), pc124-cao-2023-06-26-training-employment/p-7e4ca40d36f39d802880912a (cited), pc124-cao-2023-06-26-training-employment/p-2ebe6be4272acfa6802767ea (context), pc124-cao-2023-06-26-training-employment/p-dfb4f4878b6e00b444138bc1 (context), pc124-cao-2023-06-26-training-employment/p-17881dc80a0a02a7e6d4c7a5 (cited), pc124-cao-2023-06-26-training-employment/p-06f7b443cc2fdffdc8cd18b7 (cited), pc124-cao-2023-06-26-training-employment/p-53ed9a995914087194b61d69 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-b5198522dfd29a11290768f2 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-2c100c88cccbc40878edc7d1 (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-5d5f9851b9e9c4b65444fe68 (context), pc124-cao-2023-06-26-training-employment/p-1cf8d2a2b908a6fecc3002d6 (context), pc124-cao-2023-06-26-training-employment/p-1f69a1b81527a627d3ce11ab (cited), pc124-cao-2023-06-26-training-employment/p-50c3905ee5bfae91ddbb233f (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-e18c42587ddaa2f9ade6ebe8 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-6e3e2857f626a447929f0a1b (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-c54ba54530c301a1630269e6 (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-6fb6f9b06cf3b552c9993be8 (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-b36aa9abe8b2f8d01317d50b (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-0c8e2ed747542323c4706280 (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-3af220cdf5396c6fc0236d2c (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-8068c2dc14a2949aa9da50f5 (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-0fc40ce24092c291da26dd52 (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-25ced9cd9132df652cf7c6dd (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-5a94dd69d9d4f1ec3f394453 (context), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-03540fbb988bd915c5b46c16 (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-709fa3f47b7ece314f205201 (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-93566fb84425acae5fa29a90 (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-a293f9acda9197bb3b30bd5a (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-ec7fecd9a989c88978e32fe3 (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-34f43d37d392bd1a5ec3bc2e (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-bb68634e9237c521ccc2bede (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-54eb837eaaf80b6d386718f9 (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-d0fd6d3196e34533e1e4ab5b (context), collective-agreements-act-1968/p-36a9cc3e736c8903030147ce (context), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-45832e2b742ea7f37a7887e7 (cited), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-fa62c8147e946f7cb029fb13 (context), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-570a9cf8be09073fa704809f (cited), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-a90632d1e1e2ae50188db9df (context), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-eeb072ac42033c73336c40c8 (context), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-b5528c425be2fd5f050ae298 (cited), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-14a815b99e2f90cf284a7ec7 (context), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-a55451a476d8bf4a01688b77 (context), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-ad492a1848842f83193deeff (cited), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-2d9531bf87846732f48f85de (context), pc124-extension-cao-2025-12-11-binding-2026-03-30/p-2ce5038896c5a1f964abfa58 (cited), pc124-extension-cao-2025-12-11-binding-2026-03-30/p-ec4cb03e970685678ed18c89 (context), pc124-extension-cao-2025-12-11-binding-2026-03-30/p-58e88cffefe068c557136e98 (context), pc124-extension-cao-2025-12-11-binding-2026-03-30/p-28346577f41908ccc240b74f (cited), pc124-extension-cao-2025-12-11-binding-2026-03-30/p-7fc6ed8e8c34888d80f6382c (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-c7eab7fa81c14d1aa65787b9 (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-b9fb6dfb444d47445cce1e82 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-b6ca515416c651065e621c86 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-0ebf6cebaec868fc0a59dfe9 (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-329e7aa1f160672b1caf3a3c (context), pc124-cao-2023-06-26-training-employment/p-25e088715bef206eaaddba10 (context), pc124-cao-2023-06-26-training-employment/p-e87364401f58e911993b397b (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-101a6f0f9971eed3a6798c37 (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-b6a5006d5137750518cb2fed (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-7e43de17-2561-432b-b438-a77f016a5a3d","kind":"obligation","title":"PC 124 training CAO 2023 arts. 29-30 and 32: digital training qualifies for sector support only from a structurally recognised centre with suitable equipment, qualified trainers and Constructiv-recognised modules","actor":{"text":"Training centre providing digital training to PC 124 companies, and the company seeking sector support.","evidenceIds":["e1","e2"]},"action":{"text":"Sector support requires delivery by a centre with structural sector recognition (art. 40 § 1) that has digital equipment and facilities meeting Constructiv's quality requirements; the centre ensures trainers have the content and pedagogical competences adapted to digital delivery (art. 30 § 2); the modules must be recognised by Constructiv (art. 32).","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"conditions":[{"text":"Training costs are borne by the company and the worker keeps normal pay for digital training hours (art. 33 § 1, context).","evidenceIds":["e7"]},{"text":"The centre gives participants a short prior training on the digital platform, makes sure that they have enough technical knowledge to take part and tells them clearly how the supporting material is made available (art. 30 § 1). It checks the interaction between trainer and participants and that the trainer pays special attention to it (art. 30 § 3). There are at most 20 participants (art. 27) and the training lasts at least 2 hours (art. 28). Attendance is certified through the sector's Checkin@Learning module (art. 31). Only digital trainings that meet the conditions of this chapter can receive the interventions of arts. 38 and 39 (art. 33 § 2).","evidenceIds":["e19","e20","e21","e22","e23","e33","e34"]}],"timing":[{"text":"Valid within the CAO's term, extended to 31 December 2026.","evidenceIds":["e8"]},{"text":"General binding force: the agreement (181689/CO/124) was made generally binding by the royal decree of 12 August 2024 (Belgian Official Gazette of 27 August 2024), which reproduces it as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement entered into force on 1 January 2023, more than a year before 27 August 2024, so it is generally binding on all PC 124 employers and workers within its scope (art. 31 of that Act) only from 27 August 2023. That decree ceased to have effect when the original term ended on 31 December 2024 (art. 33 of that Act). The agreement of 3 July 2025, which extends the fixed-term parts from 1 January 2025, was made generally binding by the royal decree of 11 January 2026 (Belgian Official Gazette of 23 January 2026), so on the same rule only from 23 January 2025; no binding decree covers 1 to 22 January 2025. The decrees for the two later extensions reach back to the start of those agreements (1 January and 1 April 2026; see limitations).","evidenceIds":["e11","e12","e13","e14","e15","e16","e17","e18","e24","e25","e26","e27","e28","e29","e30","e31","e32"]}],"limitations":["Research package rq-e0f8ed87fc5fc2c1b00b48a753350611 (batch P1-039).","Source is the deposited PC 124 collective agreement of 26 June 2023 on training and employment schemes (181689/CO/124) with the registry's erratum; a collective agreement, not legislation. It was made generally binding by the royal decree of 12 August 2024 (Belgian Official Gazette of 27 August 2024), archived as pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 (see timing). Art. 82 § 1: fixed term 1 January 2023-31 December 2024, extended to 31 December 2026 by the agreements of 3 July 2025, 11 December 2025 and 5 February 2026 (made binding by royal decrees of 11 January 2026, 30 March 2026 and 27 August 2026 respectively, all archived; the agreement of 5 February 2026 also inserts art. 42/1 on monitoring of winter training); art. 1 and Title III chapter 1 (arts. 17-18) are indefinite (art. 82 § 2). What applies from 1 January 2027 is unknown. Financial interventions depend on the separate financing CAO and Constructiv's budget.","Research proposition only (PROPOSED, review null), not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-eef3771984463551c03ab672","quote":"Artikel 29. Een digitale opleiding komt slechts voor Article 29. Pour qu'une formation digitale ouvre le"},{"id":"e2","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-eef3771984463551c03ab672","quote":"wordt verstrekt door een centrum dat beschikt over assurée par un centre qui dispose d'un agrément"},{"id":"e3","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-eef3771984463551c03ab672","quote":"Het opleidingscentrum beschikt over de nodige Le centre de formation dispose de l'équipement"},{"id":"e4","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-7e4ca40d36f39d802880912a","quote":"§ 2. Het opleidingscentrum moet ervoor zorgen dat § 2. Le centre de formation s'assure que le"},{"id":"e5","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-17881dc80a0a02a7e6d4c7a5","quote":"Artikel 32. De digitale opleidingsmodules moeten Article 32. Les modules de formations digitales"},{"id":"e6","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-17881dc80a0a02a7e6d4c7a5","quote":"door Constructiv worden erkend. Daartoe gaat devront être reconnus par Constructiv. A cette fin,"},{"id":"e7","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-06f7b443cc2fdffdc8cd18b7","quote":"Artikel 33. § 1. De kosten van de opleiding vallen Article 33. § 1er• Le coût de la formation est à"},{"id":"e8","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-2c100c88cccbc40878edc7d1","quote":"§ 3. De huidige overeenkomst verlengt de geldigheidsduur nogmaals tot 31 december 2026 van de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de organisatie van opleidings- en tewerkstellingsstelsels (registratienummer : 181689/CO/124) en wijzigt deze overeenkomst."},{"id":"e9","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-1f69a1b81527a627d3ce11ab","quote":"bepaalde duur. Zij treedt in werking op 1 januari janvier 2023 et prend fin le 31 décembre 2024.\n2023 en verstrijkt op 31 december 2024."},{"id":"e10","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-6e3e2857f626a447929f0a1b","quote":"Zij treedt in werking op 1 januari 2023 en verstrijkt op 31 december 2026"},{"id":"e11","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-6fb6f9b06cf3b552c9993be8","quote":"98576 BELGISCH STAATSBLAD — 27.08.2024 — MONITEUR BELGE"},{"id":"e12","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-6fb6f9b06cf3b552c9993be8","quote":"12 AUGUSTUS 2024. — Koninklijk besluit waarbij algemeen verbin- 12 AOUT 2024. — Arrêté royal rendant obligatoire la convention"},{"id":"e13","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-0c8e2ed747542323c4706280","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail\novergenomen collectieve arbeidsovereenkomst van 26 juni 2023, gesloten du 26 juin 2023, reprise en annexe, conclue au sein de la Commission"},{"id":"e14","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-3af220cdf5396c6fc0236d2c","quote":"geregistreerd op 21 augustus 2023 onder het nummer 181689/CO/124) enregistrée le 21 août 2023 sous le numéro 181689/CO/124)"},{"id":"e15","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-25ced9cd9132df652cf7c6dd","quote":"overeenkomst gesloten voor bepaalde duur. Zij treedt in werking op durée déterminée. Elle entre en vigueur le 1er janvier 2023 et prend fin\n1 januari 2023 en verstrijkt op 31 december 2024. le 31 décembre 2024."},{"id":"e16","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald."},{"id":"e17","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e18","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e19","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-709fa3f47b7ece314f205201","quote":"afgaande (korte) opleiding over het gebruik van het digitale platform (brève) formation préalable sur l’utilisation de la plateforme digitale\ntijdens de opleiding en verzekert zich ervan dat alle deelnemers over durant la formation et s’assure que tous les participants disposent des\nvoldoende technische voorkennis beschikken om te kunnen deelnemen prérequis techniques suffisants pour participer à la formation."},{"id":"e20","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-709fa3f47b7ece314f205201","quote":"Het opleidingscentrum communiceert duidelijk hoe het ondersteu- Le centre de formation communique de façon claire la manière dont\nnende materiaal voor de opleiding aan de cursisten ter beschikking le matériel de support didactique est mis à disposition des participants.\nwordt gesteld."},{"id":"e21","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-a293f9acda9197bb3b30bd5a","quote":"§ 3. Het opleidingscentrum controleert de interactie tussen de § 3. Le centre de formation vérifie l’interaction entre le formateur et\nlesgever en de cursisten. Ook wordt gecontroleerd of de lesgever hier les participants. Il vérifie également que le formateur y accorde une"},{"id":"e22","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-ec7fecd9a989c88978e32fe3","quote":"aanwezigheid van de cursisten verricht door middel van de op participants se fait au moyen du module de gestion développé au\nsectoraal niveau ontwikkelde beheermodule Checkin@Learning. niveau sectoriel Checkin@Learning."},{"id":"e23","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-54eb837eaaf80b6d386718f9","quote":"§ 2. Alleen de digitale opleidingen die aan de voorwaarden van dit § 2. Seules les formations digitales qui répondent aux conditions\nhoofdstuk voldoen, kunnen, in voorkomend geval, in aanmerking fixées par ce chapitre peuvent bénéficier, selon le cas, des interventions"},{"id":"e24","sourceId":"collective-agreements-act-1968","passageId":"p-6f9801d9ef90a1d85a94b6e4","quote":"Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd."},{"id":"e25","sourceId":"pc124-extension-cao-2025-07-03-binding-2026-01-11","passageId":"p-45832e2b742ea7f37a7887e7","quote":"Inhoudstafel van 23 januari 2026"},{"id":"e26","sourceId":"pc124-extension-cao-2025-07-03-binding-2026-01-11","passageId":"p-570a9cf8be09073fa704809f","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 3 juli 2025"},{"id":"e27","sourceId":"pc124-extension-cao-2025-07-03-binding-2026-01-11","passageId":"p-b5528c425be2fd5f050ae298","quote":"In de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de organisatie van opleidings- en tewerkstellingsstelsels (registratienummer : 181689/CO/124), wordt artikel 82, § 1 vervangen"},{"id":"e28","sourceId":"pc124-extension-cao-2025-07-03-binding-2026-01-11","passageId":"p-ad492a1848842f83193deeff","quote":"Ze treedt in werking op 1 januari 2025 en houdt op van kracht te zijn op 31 december 2025."},{"id":"e29","sourceId":"pc124-extension-cao-2025-12-11-binding-2026-03-30","passageId":"p-2ce5038896c5a1f964abfa58","quote":"Inhoudstafel van 20 april 2026"},{"id":"e30","sourceId":"pc124-extension-cao-2025-12-11-binding-2026-03-30","passageId":"p-28346577f41908ccc240b74f","quote":"Ze treedt in werking op 1 januari 2026 en houdt op van kracht te zijn op 31 maart 2026."},{"id":"e31","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-c7eab7fa81c14d1aa65787b9","quote":"Inhoudstafel van 21 september 2026"},{"id":"e32","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-0ebf6cebaec868fc0a59dfe9","quote":"Ze treedt in werking op 1 april 2026 en houdt op van kracht te zijn op 31 december 2026."},{"id":"e33","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-e87364401f58e911993b397b","quote":"deelnemers niet meer dan 20 bedragen. dépasser 20 personnes."},{"id":"e34","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-b6a5006d5137750518cb2fed","quote":"duurtijd van een digitale opleiding 2 uur."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e9"],"note":"Art. 82, para. 1: the fixed-term parts of the agreement are in force from 1 January 2023. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e10"],"note":"Exclusive. Art. 82, para. 1, as replaced by the agreement of 5 February 2026: the fixed-term parts expire on 31 December 2026. The original end date was 31 December 2024."},"verifiedOn":"2026-12-24"}}
```

## lk-9292201f-6ad0-475f-b1c2-eee0cf0b99a3

- inputSha256: `7720ae3c20b9612d2f6cd3fdce55af1776f256748a51e856738b9754303e8d34`
- dependencyDigests: `{}`
- passages: pc124-cao-2019-09-30-travel/p-5745ea50a274910ddb0803a2 (context), pc124-cao-2019-09-30-travel/p-3fd7ab4fee623bcf7bf369cd (cited), pc124-cao-2019-09-30-travel/p-5324fda7d3e7536fdc511653 (cited), pc124-cao-2019-09-30-travel/p-6e8c6c669f9a0f79208290ac (cited), pc124-cao-2019-09-30-travel/p-3c723f2d0ab71b83977b92d4 (context), pc124-travel-cao-2019-binding-2020-09-06/p-b2e31b08ac953248532881dc (cited), pc124-travel-cao-2019-binding-2020-09-06/p-2ea7b7bdf00ece43f5a51340 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-a53255fc3d1bd0c39471a5c5 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-8f1e22026bff8b2811e48e85 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-e039303bf87e4359f6a75525 (context), pc124-travel-cao-2019-binding-2020-09-06/p-49dfe9b21cff230147645817 (context), pc124-travel-cao-2019-binding-2020-09-06/p-f225974f6fee2172acb7043b (cited), pc124-travel-cao-2019-binding-2020-09-06/p-f0ca026f5264d89acb617943 (context), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-travel-cao-2019-binding-2020-09-06/p-5b840e083428d4c78d360f4c (cited), pc124-travel-cao-2019-binding-2020-09-06/p-47a0d51bd5e07fe4c6e6d87e (cited), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context), pc124-travel-cao-2019-binding-2020-09-06/p-1e2cfa2094d9c720769c7c00 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9292201f-6ad0-475f-b1c2-eee0cf0b99a3","kind":"amendment","title":"PC 124 travel CAO 2019 art. 12 §§ 1-3: in force 1 December 2019 for an indefinite period, replaces the CAO of 12 June 2014; arts. 1 and 10 from 1 January 2019","actor":{"text":"Parties to the PC 124 travel-cost agreement of 30 September 2019 and the employers and workers it covers.","evidenceIds":["e1"]},"action":{"text":"The agreement enters into force on 1 December 2019 for an indefinite period, may be adapted to other PC 124 agreements, and replaces the travel-cost CAO of 12 June 2014 (123377/CO/124).","evidenceIds":["e1","e2","e4"]},"exceptions":[{"text":"Arts. 1 (scope incl. dual-learning youth) and 10 (mobility day) take effect from 1 January 2019; art. 5 § 5 takes effect only when the royal decree raising the RSZ ceiling of the mobility allowance enters into force (art. 12 § 4; recorded in lk-4da50b71-aa03-4c62-a61d-d3dfbc2ae778).","evidenceIds":["e5","e17"]}],"timing":[{"text":"Termination by any party with six months' notice by registered letter to the PC 124 chair.","evidenceIds":["e3"]},{"text":"General binding force: the agreement (156421/CO/124) was made generally binding by the royal decree of 6 September 2020 (Belgian Official Gazette of 7 October 2020), which reproduces it as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement entered into force on 1 December 2019, less than a year before 7 October 2020, so it is generally binding on all PC 124 employers and workers within its scope (art. 31 of that Act) from 1 December 2019. Arts. 1 and 10 have effect from 1 January 2019 (art. 12 § 3), more than a year before 7 October 2020, so they are generally binding only from 7 October 2019; before that date they bound the signatory organisations and the employers that are members of them (art. 19 of that Act).","evidenceIds":["e7","e8","e9","e10","e11","e12","e13","e14","e15","e16"]}],"limitations":["Research package rq-7323e0d163ed8f43588d8c8de1993d79 (batch P1-039).","Source is the deposited PC 124 collective agreement of 30 September 2019 on travel costs (156421/CO/124), not legislation. It was made generally binding by the royal decree of 6 September 2020 (Belgian Official Gazette of 7 October 2020), archived as pc124-travel-cao-2019-binding-2020-09-06 (see timing). Art. 12: in force 1 December 2019, indefinite, replaces the CAO of 12 June 2014 (123377/CO/124); arts. 1 and 10 apply from 1 January 2019. Amended by the PC 124 agreements of 26 June 2023 (181686/CO/124, in force 1 September 2023; royal decree of 1 September 2024, Gazette of 7 January 2025, archived as pc124-travel-cao-binding-2024-09-01, so generally binding from 7 January 2024) and 5 February 2026 (198496/CO/124, in force 1 January 2026, art. 4 from 1 October 2026; no royal decree making it generally binding is archived); check for later amendments and indexation.","The start of general binding force of arts. 1 and 10 on 7 October 2019 takes the date of effect that art. 12 § 3 gives to them as the date meant in art. 32 of the Act of 5 December 1968; counted from the general entry into force of the agreement (art. 12 § 1), it would be 1 December 2019. No archived source settles this.","Research proposition only, not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-3fd7ab4fee623bcf7bf369cd","quote":"Artikel 12. Deze cao treedt in werking op 1 §1er Cette CCT entre en vigueur le t= décembre"},{"id":"e2","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-3fd7ab4fee623bcf7bf369cd","quote":"december 2019 en wordt gesloten voor 2019 et est conclue pour une durée indéterminée,"},{"id":"e3","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-3fd7ab4fee623bcf7bf369cd","quote":"in achtneming van een opzeggingstermijn van zes signataire, moyennant un préavis de six mois. La"},{"id":"e4","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-5324fda7d3e7536fdc511653","quote":"§2. Deze cao vervangt de cao van 12 juni 2014 §2. La présente convention collective de travail"},{"id":"e5","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-6e8c6c669f9a0f79208290ac","quote":"artikelen 1 en 10 uitwerking vanaf 1 januari 2019 des articles 1 et 10 produisent leur effets à partir du"},{"id":"e6","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-3fd7ab4fee623bcf7bf369cd","quote":"Artikel 12. Deze cao treedt in werking op 1 §1er Cette CCT entre en vigueur le t= décembre\ndecember 2019 en wordt gesloten voor 2019 et est conclue pour une durée indéterminée,"},{"id":"e7","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-b2e31b08ac953248532881dc","quote":"Inhoudstafel van 7 oktober 2020"},{"id":"e8","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-2ea7b7bdf00ece43f5a51340","quote":"6 SEPTEMBER 2020. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 30 september 2019"},{"id":"e9","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-a53255fc3d1bd0c39471a5c5","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 30 september 2019, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de tegemoetkoming in de reiskosten."},{"id":"e10","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-8f1e22026bff8b2811e48e85","quote":"(Overeenkomst geregistreerd op 16 januari 2020 onder het nummer 156421/CO/124)"},{"id":"e11","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-f225974f6fee2172acb7043b","quote":"Art. 12. § 1. Deze collectieve arbeidsovereenkomst treedt in werking op 1 december 2019 en wordt gesloten voor onbepaalde duur"},{"id":"e12","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald."},{"id":"e13","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e14","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e15","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-5b840e083428d4c78d360f4c","quote":"§ 3. In afwijking van § 1 hebben de bepalingen van artikelen 1 en 10 uitwerking vanaf 1 januari 2019"},{"id":"e16","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e17","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-47a0d51bd5e07fe4c6e6d87e","quote":"§ 4. In afwijking van § 1 heeft de bepaling van artikel 5, § 5 slechts uitwerking op het ogenblik van de inwerkingtreding van het koninklijk besluit waarbij het grensbedrag van de mobiliteitsvergoeding"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-12-01","evidenceIds":["e6"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 12."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-940116fc-c2fe-44fd-b947-c654e43af560

- inputSha256: `19c6229173e71ab2ff80108221e4de7474799d9adbf0dfd4e76ac08579407a72`
- dependencyDigests: `{}`
- passages: pc124-cao-2019-09-30-travel/p-4ecb9ec4a302af2a5bdaebec (cited), pc124-cao-2019-09-30-travel/p-52cfe2e7cc6b5001e5b36441 (cited), pc124-cao-2019-09-30-travel/p-8262e0ee12922336ba6a91dc (context), pc124-cao-2019-09-30-travel/p-046873c5553234bdf81b9b70 (cited), pc124-cao-2019-09-30-travel/p-1da68a93dc586a20c53ab09c (cited), pc124-cao-2019-09-30-travel/p-c2ba45ddbf2eeb0f0158a3b2 (cited), pc124-cao-2019-09-30-travel/p-3ee22c1f441bc55334569a5b (context), pc124-cao-2026-02-05-travel/p-a371ed733b548acf050c5e94 (context), pc124-cao-2026-02-05-travel/p-5b1e1b74edfb9dc667719693 (cited), pc124-cao-2026-02-05-travel/p-06bbf511c15d67ac256e6d15 (context), pc124-cao-2026-02-05-travel/p-b408f177a0c7fc3829e14a26 (context), pc124-cao-2026-02-05-travel/p-d8aa833bce7307c9268be136 (cited), pc124-cao-2019-09-30-travel/p-5745ea50a274910ddb0803a2 (context), pc124-cao-2019-09-30-travel/p-3fd7ab4fee623bcf7bf369cd (cited), pc124-cao-2019-09-30-travel/p-5324fda7d3e7536fdc511653 (context), pc124-travel-cao-2019-binding-2020-09-06/p-b2e31b08ac953248532881dc (cited), pc124-travel-cao-2019-binding-2020-09-06/p-2ea7b7bdf00ece43f5a51340 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-a53255fc3d1bd0c39471a5c5 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-8f1e22026bff8b2811e48e85 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-e039303bf87e4359f6a75525 (context), pc124-travel-cao-2019-binding-2020-09-06/p-49dfe9b21cff230147645817 (context), pc124-travel-cao-2019-binding-2020-09-06/p-f225974f6fee2172acb7043b (cited), pc124-travel-cao-2019-binding-2020-09-06/p-f0ca026f5264d89acb617943 (context), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-travel-cao-2019-binding-2020-09-06/p-85a59317d3973ab6969be3e4 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-64c733c503a868bb4f127292 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-954001785c527da755c820e5 (context), pc124-travel-cao-2019-binding-2020-09-06/p-e44829585be2fbef060941d4 (context), pc124-travel-cao-2019-binding-2020-09-06/p-4aea565dda6372420894a8dd (cited), pc124-travel-cao-2019-binding-2020-09-06/p-c40548867028329640005dea (context), pc124-travel-cao-2019-binding-2020-09-06/p-07202676326dc00d245a7580 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-940116fc-c2fe-44fd-b947-c654e43af560","kind":"obligation","title":"PC 124 travel CAO 2019 art. 2: employer contributes to home-work travel by reimbursing travel costs and paying a mobility allowance (from 10 km actually travelled per day), also when it provides a vehicle","actor":{"text":"PC 124 employers and their blue-collar workers (art. 1; mobility allowance provisions also cover young people in dual learning).","evidenceIds":["e9"]},"action":{"text":"Workers travel between home and the registered office or workplace by their own means unless the employer provides a vehicle; the employer must contribute to the worker's costs by reimbursing travel costs calculated on railway tariffs when the worker travels by own means, supplemented by a mobility allowance, which is due only if the actual total distance travelled per day is at least 10 km (art. 5 § 1, see conditions) and which also applies when travelling in an employer-provided vehicle. From 1 January 2026 art. 1 also provides that trips to and from places where planned winter training is given give rise to these contributions (travel-cost reimbursement and mobility allowance) under the agreement's rules and conditions (amending agreement of 5 February 2026, 198496/CO/124, art. 3; its generally binding decree is not archived).","evidenceIds":["e1","e2","e3","e4","e5","e6","e10","e11","e12","e23"]},"conditions":[{"text":"With an employer vehicle, the worker receives travel-cost reimbursement for any trip between home and the agreed pick-up point and, from 10 km actually travelled per day (art. 5 § 1), the mobility allowance for the whole route; the pick-up point is agreed at company level.","evidenceIds":["e8","e23"]},{"text":"The mobility allowance is due only if the actual total distance travelled per day is at least 10 km, and then for all kilometres actually travelled (art. 5 § 1). The reimbursement of travel costs has no such threshold: it runs from the first kilometre (art. 4).","evidenceIds":["e23","e26"]}],"exceptions":[{"text":"A worker travelling by bicycle receives a bicycle allowance instead of travel-cost reimbursement and mobility allowance.","evidenceIds":["e7"]},{"text":"The corrected mobility allowance of art. 5 § 5, for a worker who drives staff to and from the workplace outside working hours in a vehicle provided by the employer, is set per kilometre actually travelled from the first kilometre; it is recorded in lk-5c6e3d64-05e7-47b7-a494-1af97f74784c.","evidenceIds":["e24","e25"]}],"timing":[{"text":"General binding force: the agreement (156421/CO/124) was made generally binding by the royal decree of 6 September 2020 (Belgian Official Gazette of 7 October 2020), which reproduces it as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement entered into force on 1 December 2019, less than a year before 7 October 2020, so art. 2 is generally binding on all PC 124 employers and workers within its scope (art. 31 of that Act) from 1 December 2019. The extension of art. 1 to planned winter training (198496/CO/124) is not covered by this decree.","evidenceIds":["e15","e16","e17","e18","e19","e20","e21","e22"]}],"limitations":["Research package rq-7323e0d163ed8f43588d8c8de1993d79 (batch P1-039).","Source is the deposited PC 124 collective agreement of 30 September 2019 on travel costs (156421/CO/124), not legislation. It was made generally binding by the royal decree of 6 September 2020 (Belgian Official Gazette of 7 October 2020), archived as pc124-travel-cao-2019-binding-2020-09-06 (see timing). Art. 12: in force 1 December 2019, indefinite, replaces the CAO of 12 June 2014 (123377/CO/124); arts. 1 and 10 apply from 1 January 2019. Amended by the PC 124 agreements of 26 June 2023 (181686/CO/124, in force 1 September 2023; royal decree of 1 September 2024, Gazette of 7 January 2025, archived as pc124-travel-cao-binding-2024-09-01, so generally binding from 7 January 2024) and 5 February 2026 (198496/CO/124, in force 1 January 2026, art. 4 from 1 October 2026; no royal decree making it generally binding is archived); check for later amendments and indexation.","Related older reading: existing propositions on the 2011 working-conditions CAO (e.g. lk-23236fa4-f425-4b38-80bf-a78114252b06) describe the predecessor rules; this proposition reflects the 2019 text.","LR5 improvement 2026-12-11: added the extension of art. 1 to trips to and from planned winter training, from 1 January 2026 (198496/CO/124 arts. 3 and 6).","Research proposition only, not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-4ecb9ec4a302af2a5bdaebec","quote":"Tegemoetkoming in de Intervention dans les frais de"},{"id":"e2","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-046873c5553234bdf81b9b70","quote":"Artikel 2. § 1. De verplaatsingen die de arbeiders Article 2. § 1er. Les travailleurs doivent effectuer le"},{"id":"e3","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-046873c5553234bdf81b9b70","quote":"gebeuren op eigen kracht uitgezonderd indien de si l'employeur met un véhicule à disposition pour"},{"id":"e4","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-1da68a93dc586a20c53ab09c","quote":"§ 2. De werkgever moet tussenkomen in de kosten § 2. L'employeur est tenu d'intervenir dans les frais"},{"id":"e5","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-1da68a93dc586a20c53ab09c","quote":"berekend op basis van de tarieven van het déplacement, calculé sur la base des tarifs des"},{"id":"e6","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-1da68a93dc586a20c53ab09c","quote":"een mobiliteitsvergoeding die de arbeider indemnité de mobilité, dont l'ouvrier bénéficie"},{"id":"e7","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-1da68a93dc586a20c53ab09c","quote":"De arbeider die zich met de fiets verplaatst Le travailleur qui se déplace à vélo reçoit une"},{"id":"e8","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-c2ba45ddbf2eeb0f0158a3b2","quote":"het ganse traject. Onder opstapplaats wordt du trajet. L'endroit de prise en charge est l'endroit"},{"id":"e9","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-52cfe2e7cc6b5001e5b36441","quote":"Artikel 1. Deze cao is van toepassing op de Article 1er• Cette CCT s'applique aux employeurs"},{"id":"e10","sourceId":"pc124-cao-2026-02-05-travel","passageId":"p-5b1e1b74edfb9dc667719693","quote":"Artikel3. Artikel 1 van de voormelde collectieve Article 3. L'article 1er de la convention collective"},{"id":"e11","sourceId":"pc124-cao-2026-02-05-travel","passageId":"p-5b1e1b74edfb9dc667719693","quote":"geprogrammeerde winteropleidingen worden formations hivernales planifiées sont"},{"id":"e12","sourceId":"pc124-cao-2026-02-05-travel","passageId":"p-d8aa833bce7307c9268be136","quote":"komst treedt in werking op 1 januari 2026. 1er janvier 2026."},{"id":"e13","sourceId":"pc124-cao-2026-02-05-travel","passageId":"p-d8aa833bce7307c9268be136","quote":"komst treedt in werking op 1 januari 2026. 1er janvier 2026."},{"id":"e14","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-3fd7ab4fee623bcf7bf369cd","quote":"Artikel 12. Deze cao treedt in werking op 1 §1er Cette CCT entre en vigueur le t= décembre\ndecember 2019 en wordt gesloten voor 2019 et est conclue pour une durée indéterminée,"},{"id":"e15","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-b2e31b08ac953248532881dc","quote":"Inhoudstafel van 7 oktober 2020"},{"id":"e16","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-2ea7b7bdf00ece43f5a51340","quote":"6 SEPTEMBER 2020. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 30 september 2019"},{"id":"e17","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-a53255fc3d1bd0c39471a5c5","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 30 september 2019, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de tegemoetkoming in de reiskosten."},{"id":"e18","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-8f1e22026bff8b2811e48e85","quote":"(Overeenkomst geregistreerd op 16 januari 2020 onder het nummer 156421/CO/124)"},{"id":"e19","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-f225974f6fee2172acb7043b","quote":"Art. 12. § 1. Deze collectieve arbeidsovereenkomst treedt in werking op 1 december 2019 en wordt gesloten voor onbepaalde duur"},{"id":"e20","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald."},{"id":"e21","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e22","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e23","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-64c733c503a868bb4f127292","quote":"Voor zover de werkelijke totale afstand die per dag wordt afgelegd minstens 10 kilometers bedraagt, is de mobiliteitsvergoeding verschuldigd voor alle werkelijk afgelegde kilometers."},{"id":"e24","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-4aea565dda6372420894a8dd","quote":"heeft de arbeider die personeel naar en van de werkplaats vervoert, buiten de werkuren met een voertuig ter beschikking gesteld door de werkgever"},{"id":"e25","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-4aea565dda6372420894a8dd","quote":"Deze is gelijk aan 0,1579 EUR per werkelijk afgelegde kilometer vanaf de eerste kilometer."},{"id":"e26","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-85a59317d3973ab6969be3e4","quote":"De terugbetaling van de reiskosten gebeurt vanaf de eerste kilometer."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e13","e14"],"note":"1 January 2026 is the start of the latest wording quoted: the paragraph on planned winter training in art. 1, inserted by the agreement of 5 February 2026. The duty of art. 2 itself has applied since 1 December 2019 (art. 12 of the agreement of 30 September 2019)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-980b24a1-2a8e-4202-8cee-cfe65f348610

- inputSha256: `08b159ab235a586e05c1dd307638d3cb04c5bd952c99c6a903c8987ebf272bf7`
- dependencyDigests: `{}`
- passages: pc124-cao-2023-06-26-training-employment/p-3550d1190688d5db423e9fb8 (context), pc124-cao-2023-06-26-training-employment/p-a4e8b006b9176edf44b0bbd6 (cited), pc124-cao-2023-06-26-training-employment/p-40f80d4047e43b653c037575 (cited), pc124-cao-2023-06-26-training-employment/p-2a3b4cb9c00da0c05eb9edbe (context), pc124-cao-2023-06-26-training-employment/p-9e70c505d1ebf27a9aeb4366 (cited), pc124-cao-2023-06-26-training-employment/p-56375bf9e2c1c74657e012ea (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-b5198522dfd29a11290768f2 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-2c100c88cccbc40878edc7d1 (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-5d5f9851b9e9c4b65444fe68 (context), pc124-cao-2023-06-26-training-employment/p-1cf8d2a2b908a6fecc3002d6 (context), pc124-cao-2023-06-26-training-employment/p-1f69a1b81527a627d3ce11ab (cited), pc124-cao-2023-06-26-training-employment/p-50c3905ee5bfae91ddbb233f (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-e18c42587ddaa2f9ade6ebe8 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-6e3e2857f626a447929f0a1b (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-c54ba54530c301a1630269e6 (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-6fb6f9b06cf3b552c9993be8 (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-b36aa9abe8b2f8d01317d50b (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-0c8e2ed747542323c4706280 (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-3af220cdf5396c6fc0236d2c (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-8068c2dc14a2949aa9da50f5 (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-0fc40ce24092c291da26dd52 (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-25ced9cd9132df652cf7c6dd (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-5a94dd69d9d4f1ec3f394453 (context), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-5c92c18ff1920566e9a21bf2 (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-adfc99af00704334efd41c91 (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-cebf55e7cf24a249ca03bea0 (context), collective-agreements-act-1968/p-36a9cc3e736c8903030147ce (context), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-45832e2b742ea7f37a7887e7 (cited), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-fa62c8147e946f7cb029fb13 (context), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-570a9cf8be09073fa704809f (cited), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-a90632d1e1e2ae50188db9df (context), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-eeb072ac42033c73336c40c8 (context), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-b5528c425be2fd5f050ae298 (cited), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-14a815b99e2f90cf284a7ec7 (context), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-a55451a476d8bf4a01688b77 (context), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-ad492a1848842f83193deeff (cited), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-2d9531bf87846732f48f85de (context), pc124-extension-cao-2025-12-11-binding-2026-03-30/p-2ce5038896c5a1f964abfa58 (cited), pc124-extension-cao-2025-12-11-binding-2026-03-30/p-ec4cb03e970685678ed18c89 (context), pc124-extension-cao-2025-12-11-binding-2026-03-30/p-58e88cffefe068c557136e98 (context), pc124-extension-cao-2025-12-11-binding-2026-03-30/p-28346577f41908ccc240b74f (cited), pc124-extension-cao-2025-12-11-binding-2026-03-30/p-7fc6ed8e8c34888d80f6382c (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-c7eab7fa81c14d1aa65787b9 (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-b9fb6dfb444d47445cce1e82 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-b6ca515416c651065e621c86 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-0ebf6cebaec868fc0a59dfe9 (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-329e7aa1f160672b1caf3a3c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-980b24a1-2a8e-4202-8cee-cfe65f348610","kind":"obligation","title":"PC 124 training CAO 2023 art. 48: mentor's training duty; employer keeps mentor at the same workplace and replaces a mentor absent more than six continuous weeks, informing Constructiv","actor":{"text":"Master-mentor and PC 124 employer in a master-mentor trajectory.","evidenceIds":["e1","e3"]},"action":{"text":"The mentor must take all necessary initiatives for the practical and theoretical training of the worker; the employer ensures the mentor works at the same workplace as that worker.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"The employer must replace a mentor absent from the company for a continuous period of more than six weeks and inform Constructiv (Dutch text as corrected by the registry erratum).","evidenceIds":["e4","e5","e6","e7"]}],"timing":[{"text":"Valid within the CAO's term, extended to 31 December 2026.","evidenceIds":["e8"]},{"text":"General binding force: the agreement (181689/CO/124) was made generally binding by the royal decree of 12 August 2024 (Belgian Official Gazette of 27 August 2024), which reproduces it as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement entered into force on 1 January 2023, more than a year before 27 August 2024, so it is generally binding on all PC 124 employers and workers within its scope (art. 31 of that Act) only from 27 August 2023. The Gazette annex prints art. 48 § 2 in the wording of the erratum (the weeks as a figure). That decree ceased to have effect when the original term ended on 31 December 2024 (art. 33 of that Act). The agreement of 3 July 2025, which extends the fixed-term parts from 1 January 2025, was made generally binding by the royal decree of 11 January 2026 (Belgian Official Gazette of 23 January 2026), so on the same rule only from 23 January 2025; no binding decree covers 1 to 22 January 2025. The decrees for the two later extensions reach back to the start of those agreements (1 January and 1 April 2026; see limitations).","evidenceIds":["e11","e12","e13","e14","e15","e16","e17","e18","e19","e20","e21","e22","e23","e24","e25","e26","e27","e28"]}],"limitations":["Research package rq-e0f8ed87fc5fc2c1b00b48a753350611 (batch P1-039).","Source is the deposited PC 124 collective agreement of 26 June 2023 on training and employment schemes (181689/CO/124) with the registry's erratum; a collective agreement, not legislation. It was made generally binding by the royal decree of 12 August 2024 (Belgian Official Gazette of 27 August 2024), archived as pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 (see timing). Art. 82 § 1: fixed term 1 January 2023-31 December 2024, extended to 31 December 2026 by the agreements of 3 July 2025, 11 December 2025 and 5 February 2026 (made binding by royal decrees of 11 January 2026, 30 March 2026 and 27 August 2026 respectively, all archived; the agreement of 5 February 2026 also inserts art. 42/1 on monitoring of winter training); art. 1 and Title III chapter 1 (arts. 17-18) are indefinite (art. 82 § 2). What applies from 1 January 2027 is unknown. Financial interventions depend on the separate financing CAO and Constructiv's budget.","No deadline is stated for the replacement or the notice to Constructiv.","Research proposition only (PROPOSED, review null), not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-a4e8b006b9176edf44b0bbd6","quote":"Artikel 48. § 1. De meester-mentor is verplicht alle Article 48. § 1er• Le maître-mentor est tenu de"},{"id":"e2","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-a4e8b006b9176edf44b0bbd6","quote":"praktische en theoretische opleiding van de formation pratique et théorique de l'ouvrier dont il"},{"id":"e3","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-40f80d4047e43b653c037575","quote":"§ 2. De werkgever ziet erop toe dat de meester- § 2. L'employeur veille à ce que le maître-mentor"},{"id":"e4","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-40f80d4047e43b653c037575","quote":"De werkgever moet de meester-mentor die remplacer le maître-mentor qui est absent de"},{"id":"e5","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-40f80d4047e43b653c037575","quote":"gedurende een aaneengesloten periode van\"zes l'entreprise pendant une période continue de plus"},{"id":"e6","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-40f80d4047e43b653c037575","quote":"weken afwezig is, vervangen en Gonstructiv erover de 6 semaines et d'en informer Gonstructiv."},{"id":"e7","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-9e70c505d1ebf27a9aeb4366","quote":"suit: « ... die gedurende een aaneengesloten peri- den: \" ... die gedurende een aaneengesloten pe-"},{"id":"e8","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-2c100c88cccbc40878edc7d1","quote":"§ 3. De huidige overeenkomst verlengt de geldigheidsduur nogmaals tot 31 december 2026 van de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de organisatie van opleidings- en tewerkstellingsstelsels (registratienummer : 181689/CO/124) en wijzigt deze overeenkomst."},{"id":"e9","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-1f69a1b81527a627d3ce11ab","quote":"bepaalde duur. Zij treedt in werking op 1 januari janvier 2023 et prend fin le 31 décembre 2024.\n2023 en verstrijkt op 31 december 2024."},{"id":"e10","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-6e3e2857f626a447929f0a1b","quote":"Zij treedt in werking op 1 januari 2023 en verstrijkt op 31 december 2026"},{"id":"e11","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-6fb6f9b06cf3b552c9993be8","quote":"98576 BELGISCH STAATSBLAD — 27.08.2024 — MONITEUR BELGE"},{"id":"e12","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-6fb6f9b06cf3b552c9993be8","quote":"12 AUGUSTUS 2024. — Koninklijk besluit waarbij algemeen verbin- 12 AOUT 2024. — Arrêté royal rendant obligatoire la convention"},{"id":"e13","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-0c8e2ed747542323c4706280","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail\novergenomen collectieve arbeidsovereenkomst van 26 juni 2023, gesloten du 26 juin 2023, reprise en annexe, conclue au sein de la Commission"},{"id":"e14","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-3af220cdf5396c6fc0236d2c","quote":"geregistreerd op 21 augustus 2023 onder het nummer 181689/CO/124) enregistrée le 21 août 2023 sous le numéro 181689/CO/124)"},{"id":"e15","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-25ced9cd9132df652cf7c6dd","quote":"overeenkomst gesloten voor bepaalde duur. Zij treedt in werking op durée déterminée. Elle entre en vigueur le 1er janvier 2023 et prend fin\n1 januari 2023 en verstrijkt op 31 december 2024. le 31 décembre 2024."},{"id":"e16","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald."},{"id":"e17","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e18","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e19","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-adfc99af00704334efd41c91","quote":"De werkgever moet de meester-mentor die gedurende een aaneenge- L’employeur est tenu de remplacer le maître-mentor qui est absent de\nsloten periode van meer dan 6 weken afwezig is, vervangen en l’entreprise pendant une période continue de plus de 6 semaines et d’en"},{"id":"e20","sourceId":"collective-agreements-act-1968","passageId":"p-6f9801d9ef90a1d85a94b6e4","quote":"Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd."},{"id":"e21","sourceId":"pc124-extension-cao-2025-07-03-binding-2026-01-11","passageId":"p-45832e2b742ea7f37a7887e7","quote":"Inhoudstafel van 23 januari 2026"},{"id":"e22","sourceId":"pc124-extension-cao-2025-07-03-binding-2026-01-11","passageId":"p-570a9cf8be09073fa704809f","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 3 juli 2025"},{"id":"e23","sourceId":"pc124-extension-cao-2025-07-03-binding-2026-01-11","passageId":"p-b5528c425be2fd5f050ae298","quote":"In de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de organisatie van opleidings- en tewerkstellingsstelsels (registratienummer : 181689/CO/124), wordt artikel 82, § 1 vervangen"},{"id":"e24","sourceId":"pc124-extension-cao-2025-07-03-binding-2026-01-11","passageId":"p-ad492a1848842f83193deeff","quote":"Ze treedt in werking op 1 januari 2025 en houdt op van kracht te zijn op 31 december 2025."},{"id":"e25","sourceId":"pc124-extension-cao-2025-12-11-binding-2026-03-30","passageId":"p-2ce5038896c5a1f964abfa58","quote":"Inhoudstafel van 20 april 2026"},{"id":"e26","sourceId":"pc124-extension-cao-2025-12-11-binding-2026-03-30","passageId":"p-28346577f41908ccc240b74f","quote":"Ze treedt in werking op 1 januari 2026 en houdt op van kracht te zijn op 31 maart 2026."},{"id":"e27","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-c7eab7fa81c14d1aa65787b9","quote":"Inhoudstafel van 21 september 2026"},{"id":"e28","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-0ebf6cebaec868fc0a59dfe9","quote":"Ze treedt in werking op 1 april 2026 en houdt op van kracht te zijn op 31 december 2026."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e9"],"note":"Art. 82, para. 1: the fixed-term parts of the agreement are in force from 1 January 2023. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e10"],"note":"Exclusive. Art. 82, para. 1, as replaced by the agreement of 5 February 2026: the fixed-term parts expire on 31 December 2026. The original end date was 31 December 2024."},"verifiedOn":"2026-12-24"}}
```

## lk-a9fad893-c801-4aa7-bff6-4594d3333a84

- inputSha256: `21d43729daf8b6f60efd2da2e95493e9f335a89a40bbfa5d6c7014804234d266`
- dependencyDigests: `{}`
- passages: pc124-cao-2023-06-26-training-employment/p-8501b18fc85e347f45b1ed25 (context), pc124-cao-2023-06-26-training-employment/p-a4ed2c1628ee403dc0ba43cb (cited), pc124-cao-2023-06-26-training-employment/p-f573d1c050b8c169596ca4b0 (cited), pc124-cao-2023-06-26-training-employment/p-8ea5d14514e0f96309eba9e5 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-b5198522dfd29a11290768f2 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-2c100c88cccbc40878edc7d1 (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-5d5f9851b9e9c4b65444fe68 (context), pc124-cao-2023-06-26-training-employment/p-1cf8d2a2b908a6fecc3002d6 (context), pc124-cao-2023-06-26-training-employment/p-1f69a1b81527a627d3ce11ab (cited), pc124-cao-2023-06-26-training-employment/p-50c3905ee5bfae91ddbb233f (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-e18c42587ddaa2f9ade6ebe8 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-6e3e2857f626a447929f0a1b (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-c54ba54530c301a1630269e6 (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-6fb6f9b06cf3b552c9993be8 (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-b36aa9abe8b2f8d01317d50b (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-0c8e2ed747542323c4706280 (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-3af220cdf5396c6fc0236d2c (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-8068c2dc14a2949aa9da50f5 (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-0fc40ce24092c291da26dd52 (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-25ced9cd9132df652cf7c6dd (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-5a94dd69d9d4f1ec3f394453 (context), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (cited), collective-agreements-act-1968/p-36a9cc3e736c8903030147ce (context), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-45832e2b742ea7f37a7887e7 (cited), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-fa62c8147e946f7cb029fb13 (context), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-570a9cf8be09073fa704809f (cited), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-a90632d1e1e2ae50188db9df (context), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-eeb072ac42033c73336c40c8 (context), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-b5528c425be2fd5f050ae298 (cited), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-14a815b99e2f90cf284a7ec7 (context), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-a55451a476d8bf4a01688b77 (context), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-ad492a1848842f83193deeff (cited), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-2d9531bf87846732f48f85de (context), pc124-extension-cao-2025-12-11-binding-2026-03-30/p-2ce5038896c5a1f964abfa58 (cited), pc124-extension-cao-2025-12-11-binding-2026-03-30/p-ec4cb03e970685678ed18c89 (context), pc124-extension-cao-2025-12-11-binding-2026-03-30/p-58e88cffefe068c557136e98 (context), pc124-extension-cao-2025-12-11-binding-2026-03-30/p-28346577f41908ccc240b74f (cited), pc124-extension-cao-2025-12-11-binding-2026-03-30/p-7fc6ed8e8c34888d80f6382c (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-c7eab7fa81c14d1aa65787b9 (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-b9fb6dfb444d47445cce1e82 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-b6ca515416c651065e621c86 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-0ebf6cebaec868fc0a59dfe9 (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-329e7aa1f160672b1caf3a3c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a9fad893-c801-4aa7-bff6-4594d3333a84","kind":"financial","title":"PC 124 training CAO 2023 art. 42: EUR 55 per training day premium from Constructiv to workers who complete a winter training at the employer's request","actor":{"text":"Construction workers who, at the employer's request, followed a winter training in full and completed it successfully.","evidenceIds":["e1","e2"]},"action":{"text":"Receive from Constructiv a training premium per training day of at least 8 hours; Constructiv's committee sets how to apply and which documents to attach.","evidenceIds":["e1","e3","e4"]},"timing":[{"text":"Valid within the CAO's term, extended to 31 December 2026.","evidenceIds":["e5"]},{"text":"General binding force: the agreement (181689/CO/124) was made generally binding by the royal decree of 12 August 2024 (Belgian Official Gazette of 27 August 2024), which reproduces it as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement entered into force on 1 January 2023, more than a year before 27 August 2024, so it is generally binding on all PC 124 employers and workers within its scope (art. 31 of that Act) only from 27 August 2023. That decree ceased to have effect when the original term ended on 31 December 2024 (art. 33 of that Act). The agreement of 3 July 2025, which extends the fixed-term parts from 1 January 2025, was made generally binding by the royal decree of 11 January 2026 (Belgian Official Gazette of 23 January 2026), so on the same rule only from 23 January 2025; no binding decree covers 1 to 22 January 2025. The decrees for the two later extensions reach back to the start of those agreements (1 January and 1 April 2026; see limitations).","evidenceIds":["e8","e9","e10","e11","e12","e13","e14","e15","e16","e17","e18","e19","e20","e21","e22","e23","e24"]}],"quantities":[{"text":"EUR 55.00 per training day of at least 8 hours.","evidenceIds":["e3"]}],"limitations":["Research package rq-e0f8ed87fc5fc2c1b00b48a753350611 (batch P1-039).","Source is the deposited PC 124 collective agreement of 26 June 2023 on training and employment schemes (181689/CO/124) with the registry's erratum; a collective agreement, not legislation. It was made generally binding by the royal decree of 12 August 2024 (Belgian Official Gazette of 27 August 2024), archived as pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 (see timing). Art. 82 § 1: fixed term 1 January 2023-31 December 2024, extended to 31 December 2026 by the agreements of 3 July 2025, 11 December 2025 and 5 February 2026 (made binding by royal decrees of 11 January 2026, 30 March 2026 and 27 August 2026 respectively, all archived; the agreement of 5 February 2026 also inserts art. 42/1 on monitoring of winter training); art. 1 and Title III chapter 1 (arts. 17-18) are indefinite (art. 82 § 2). What applies from 1 January 2027 is unknown. Financial interventions depend on the separate financing CAO and Constructiv's budget.","Paid by Constructiv, not the employer; interaction with temporary unemployment benefits during winter not researched.","Research proposition only (PROPOSED, review null), not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-a4ed2c1628ee403dc0ba43cb","quote":"Artikel 42. § 1. Constructiv kent aan Article 42. § 1er. Constructiv octroie aux ouvriers"},{"id":"e2","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-a4ed2c1628ee403dc0ba43cb","quote":"een winteropleiding volledig hebben gevolgd en l'employeur, ont suivi intégralement et avec fruit"},{"id":"e3","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-a4ed2c1628ee403dc0ba43cb","quote":"toe van € 55,00 per opleidingsdag van minimaal de 55,00 € par journée de formation de 8 heures"},{"id":"e4","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-f573d1c050b8c169596ca4b0","quote":"statuten van Constructiv bepaalt de regels voor de statuts de Constructiv détermine les modalités"},{"id":"e5","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-2c100c88cccbc40878edc7d1","quote":"§ 3. De huidige overeenkomst verlengt de geldigheidsduur nogmaals tot 31 december 2026 van de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de organisatie van opleidings- en tewerkstellingsstelsels (registratienummer : 181689/CO/124) en wijzigt deze overeenkomst."},{"id":"e6","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-1f69a1b81527a627d3ce11ab","quote":"bepaalde duur. Zij treedt in werking op 1 januari janvier 2023 et prend fin le 31 décembre 2024.\n2023 en verstrijkt op 31 december 2024."},{"id":"e7","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-6e3e2857f626a447929f0a1b","quote":"Zij treedt in werking op 1 januari 2023 en verstrijkt op 31 december 2026"},{"id":"e8","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-6fb6f9b06cf3b552c9993be8","quote":"98576 BELGISCH STAATSBLAD — 27.08.2024 — MONITEUR BELGE"},{"id":"e9","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-6fb6f9b06cf3b552c9993be8","quote":"12 AUGUSTUS 2024. — Koninklijk besluit waarbij algemeen verbin- 12 AOUT 2024. — Arrêté royal rendant obligatoire la convention"},{"id":"e10","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-0c8e2ed747542323c4706280","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail\novergenomen collectieve arbeidsovereenkomst van 26 juni 2023, gesloten du 26 juin 2023, reprise en annexe, conclue au sein de la Commission"},{"id":"e11","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-3af220cdf5396c6fc0236d2c","quote":"geregistreerd op 21 augustus 2023 onder het nummer 181689/CO/124) enregistrée le 21 août 2023 sous le numéro 181689/CO/124)"},{"id":"e12","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-25ced9cd9132df652cf7c6dd","quote":"overeenkomst gesloten voor bepaalde duur. Zij treedt in werking op durée déterminée. Elle entre en vigueur le 1er janvier 2023 et prend fin\n1 januari 2023 en verstrijkt op 31 december 2024. le 31 décembre 2024."},{"id":"e13","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald."},{"id":"e14","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e15","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e16","sourceId":"collective-agreements-act-1968","passageId":"p-6f9801d9ef90a1d85a94b6e4","quote":"Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd."},{"id":"e17","sourceId":"pc124-extension-cao-2025-07-03-binding-2026-01-11","passageId":"p-45832e2b742ea7f37a7887e7","quote":"Inhoudstafel van 23 januari 2026"},{"id":"e18","sourceId":"pc124-extension-cao-2025-07-03-binding-2026-01-11","passageId":"p-570a9cf8be09073fa704809f","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 3 juli 2025"},{"id":"e19","sourceId":"pc124-extension-cao-2025-07-03-binding-2026-01-11","passageId":"p-b5528c425be2fd5f050ae298","quote":"In de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de organisatie van opleidings- en tewerkstellingsstelsels (registratienummer : 181689/CO/124), wordt artikel 82, § 1 vervangen"},{"id":"e20","sourceId":"pc124-extension-cao-2025-07-03-binding-2026-01-11","passageId":"p-ad492a1848842f83193deeff","quote":"Ze treedt in werking op 1 januari 2025 en houdt op van kracht te zijn op 31 december 2025."},{"id":"e21","sourceId":"pc124-extension-cao-2025-12-11-binding-2026-03-30","passageId":"p-2ce5038896c5a1f964abfa58","quote":"Inhoudstafel van 20 april 2026"},{"id":"e22","sourceId":"pc124-extension-cao-2025-12-11-binding-2026-03-30","passageId":"p-28346577f41908ccc240b74f","quote":"Ze treedt in werking op 1 januari 2026 en houdt op van kracht te zijn op 31 maart 2026."},{"id":"e23","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-c7eab7fa81c14d1aa65787b9","quote":"Inhoudstafel van 21 september 2026"},{"id":"e24","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-0ebf6cebaec868fc0a59dfe9","quote":"Ze treedt in werking op 1 april 2026 en houdt op van kracht te zijn op 31 december 2026."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e6"],"note":"Art. 82, para. 1: the fixed-term parts of the agreement are in force from 1 January 2023. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e7"],"note":"Exclusive. Art. 82, para. 1, as replaced by the agreement of 5 February 2026: the fixed-term parts expire on 31 December 2026. The original end date was 31 December 2024."},"verifiedOn":"2026-12-24"}}
```

## lk-ab74e578-43fc-44f6-b51e-9255bb0d2cf7

- inputSha256: `e8c5cb04b50ee17686494a2ac9e8255c046c81c9dcaad3c65ed8d38968e168ae`
- dependencyDigests: `{}`
- passages: pc124-cao-2023-06-26-training-employment/p-a3f45edcd44a48d541398ef0 (context), pc124-cao-2023-06-26-training-employment/p-e9409f33cbe076d65b62b5ba (cited), pc124-cao-2023-06-26-training-employment/p-d87d4aada5ae01d33d9bd49d (cited), pc124-cao-2023-06-26-training-employment/p-d31e7c07ee34d06eeeadc61c (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-b5198522dfd29a11290768f2 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-2c100c88cccbc40878edc7d1 (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-5d5f9851b9e9c4b65444fe68 (context), pc124-cao-2023-06-26-training-employment/p-1cf8d2a2b908a6fecc3002d6 (context), pc124-cao-2023-06-26-training-employment/p-1f69a1b81527a627d3ce11ab (cited), pc124-cao-2023-06-26-training-employment/p-50c3905ee5bfae91ddbb233f (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-e18c42587ddaa2f9ade6ebe8 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-6e3e2857f626a447929f0a1b (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-c54ba54530c301a1630269e6 (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-6fb6f9b06cf3b552c9993be8 (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-b36aa9abe8b2f8d01317d50b (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-0c8e2ed747542323c4706280 (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-3af220cdf5396c6fc0236d2c (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-8068c2dc14a2949aa9da50f5 (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-0fc40ce24092c291da26dd52 (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-25ced9cd9132df652cf7c6dd (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-5a94dd69d9d4f1ec3f394453 (context), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (cited), collective-agreements-act-1968/p-36a9cc3e736c8903030147ce (context), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-45832e2b742ea7f37a7887e7 (cited), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-fa62c8147e946f7cb029fb13 (context), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-570a9cf8be09073fa704809f (cited), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-a90632d1e1e2ae50188db9df (context), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-eeb072ac42033c73336c40c8 (context), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-b5528c425be2fd5f050ae298 (cited), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-14a815b99e2f90cf284a7ec7 (context), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-a55451a476d8bf4a01688b77 (context), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-ad492a1848842f83193deeff (cited), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-2d9531bf87846732f48f85de (context), pc124-extension-cao-2025-12-11-binding-2026-03-30/p-2ce5038896c5a1f964abfa58 (cited), pc124-extension-cao-2025-12-11-binding-2026-03-30/p-ec4cb03e970685678ed18c89 (context), pc124-extension-cao-2025-12-11-binding-2026-03-30/p-58e88cffefe068c557136e98 (context), pc124-extension-cao-2025-12-11-binding-2026-03-30/p-28346577f41908ccc240b74f (cited), pc124-extension-cao-2025-12-11-binding-2026-03-30/p-7fc6ed8e8c34888d80f6382c (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-c7eab7fa81c14d1aa65787b9 (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-b9fb6dfb444d47445cce1e82 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-b6ca515416c651065e621c86 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-0ebf6cebaec868fc0a59dfe9 (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-329e7aa1f160672b1caf3a3c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ab74e578-43fc-44f6-b51e-9255bb0d2cf7","kind":"threshold","title":"PC 124 training CAO 2023 art. 54 §§ 1-2: a master-mentor accompanies at most 3 workers at once in practical training and at most 9 in theoretical training","actor":{"text":"Master-mentor in a PC 124 master-mentor trajectory.","evidenceIds":["e1"]},"action":{"text":"May accompany at most 3 workers simultaneously for the practical part of the training programme and at most 9 workers simultaneously for the complementary theoretical part adapted to the trade.","evidenceIds":["e1","e2","e4","e5"]},"conditions":[{"text":"The programme is drawn up by employer and mentor with Constructiv, mainly practical hours with complementary theory (art. 53).","evidenceIds":["e3"]}],"timing":[{"text":"Valid within the CAO's term, extended to 31 December 2026.","evidenceIds":["e6"]},{"text":"General binding force: the agreement (181689/CO/124) was made generally binding by the royal decree of 12 August 2024 (Belgian Official Gazette of 27 August 2024), which reproduces it as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement entered into force on 1 January 2023, more than a year before 27 August 2024, so it is generally binding on all PC 124 employers and workers within its scope (art. 31 of that Act) only from 27 August 2023. That decree ceased to have effect when the original term ended on 31 December 2024 (art. 33 of that Act). The agreement of 3 July 2025, which extends the fixed-term parts from 1 January 2025, was made generally binding by the royal decree of 11 January 2026 (Belgian Official Gazette of 23 January 2026), so on the same rule only from 23 January 2025; no binding decree covers 1 to 22 January 2025. The decrees for the two later extensions reach back to the start of those agreements (1 January and 1 April 2026; see limitations).","evidenceIds":["e9","e10","e11","e12","e13","e14","e15","e16","e17","e18","e19","e20","e21","e22","e23","e24","e25"]}],"quantities":[{"text":"Maximum 3 (practical) and 9 (theoretical) workers at the same time.","evidenceIds":["e2","e5"]}],"limitations":["Research package rq-e0f8ed87fc5fc2c1b00b48a753350611 (batch P1-039).","Source is the deposited PC 124 collective agreement of 26 June 2023 on training and employment schemes (181689/CO/124) with the registry's erratum; a collective agreement, not legislation. It was made generally binding by the royal decree of 12 August 2024 (Belgian Official Gazette of 27 August 2024), archived as pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 (see timing). Art. 82 § 1: fixed term 1 January 2023-31 December 2024, extended to 31 December 2026 by the agreements of 3 July 2025, 11 December 2025 and 5 February 2026 (made binding by royal decrees of 11 January 2026, 30 March 2026 and 27 August 2026 respectively, all archived; the agreement of 5 February 2026 also inserts art. 42/1 on monitoring of winter training); art. 1 and Title III chapter 1 (arts. 17-18) are indefinite (art. 82 § 2). What applies from 1 January 2027 is unknown. Financial interventions depend on the separate financing CAO and Constructiv's budget.","Not cited here: art. 54 § 3 (normal wage at the employer's charge for in-company training hours; see proposition lk-e15ee799-de6a-4478-8180-d32db1a8cf9e) and art. 55 (employer premium of EUR 1,000 per year per mentor within Constructiv's budget, not cumulable with the risk-groups CAO premium).","Research proposition only (PROPOSED, review null), not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-e9409f33cbe076d65b62b5ba","quote":"Artikel54. § 1. Voor het deel van het Article 54. § 1er• Pour la partie du programme de"},{"id":"e2","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-e9409f33cbe076d65b62b5ba","quote":"bij artikel 47 gelijktijdig maximaal 3 arbeiders simultanément l'accompagnement de maximum"},{"id":"e3","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-e9409f33cbe076d65b62b5ba","quote":"mentor in samenwerking met Constructiv. Het avec Constructiv. Le programme de formation est"},{"id":"e4","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-d87d4aada5ae01d33d9bd49d","quote":"opleiding aangepast aan het beroep mag een adaptée au métier, un maître-mentor peut assurer"},{"id":"e5","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-d87d4aada5ae01d33d9bd49d","quote":"meester-mentor gelijktijdig maximaal 9 arbeiders simultanément l'accompagnement de maximum"},{"id":"e6","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-2c100c88cccbc40878edc7d1","quote":"§ 3. De huidige overeenkomst verlengt de geldigheidsduur nogmaals tot 31 december 2026 van de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de organisatie van opleidings- en tewerkstellingsstelsels (registratienummer : 181689/CO/124) en wijzigt deze overeenkomst."},{"id":"e7","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-1f69a1b81527a627d3ce11ab","quote":"bepaalde duur. Zij treedt in werking op 1 januari janvier 2023 et prend fin le 31 décembre 2024.\n2023 en verstrijkt op 31 december 2024."},{"id":"e8","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-6e3e2857f626a447929f0a1b","quote":"Zij treedt in werking op 1 januari 2023 en verstrijkt op 31 december 2026"},{"id":"e9","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-6fb6f9b06cf3b552c9993be8","quote":"98576 BELGISCH STAATSBLAD — 27.08.2024 — MONITEUR BELGE"},{"id":"e10","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-6fb6f9b06cf3b552c9993be8","quote":"12 AUGUSTUS 2024. — Koninklijk besluit waarbij algemeen verbin- 12 AOUT 2024. — Arrêté royal rendant obligatoire la convention"},{"id":"e11","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-0c8e2ed747542323c4706280","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail\novergenomen collectieve arbeidsovereenkomst van 26 juni 2023, gesloten du 26 juin 2023, reprise en annexe, conclue au sein de la Commission"},{"id":"e12","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-3af220cdf5396c6fc0236d2c","quote":"geregistreerd op 21 augustus 2023 onder het nummer 181689/CO/124) enregistrée le 21 août 2023 sous le numéro 181689/CO/124)"},{"id":"e13","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-25ced9cd9132df652cf7c6dd","quote":"overeenkomst gesloten voor bepaalde duur. Zij treedt in werking op durée déterminée. Elle entre en vigueur le 1er janvier 2023 et prend fin\n1 januari 2023 en verstrijkt op 31 december 2024. le 31 décembre 2024."},{"id":"e14","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald."},{"id":"e15","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e16","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e17","sourceId":"collective-agreements-act-1968","passageId":"p-6f9801d9ef90a1d85a94b6e4","quote":"Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd."},{"id":"e18","sourceId":"pc124-extension-cao-2025-07-03-binding-2026-01-11","passageId":"p-45832e2b742ea7f37a7887e7","quote":"Inhoudstafel van 23 januari 2026"},{"id":"e19","sourceId":"pc124-extension-cao-2025-07-03-binding-2026-01-11","passageId":"p-570a9cf8be09073fa704809f","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 3 juli 2025"},{"id":"e20","sourceId":"pc124-extension-cao-2025-07-03-binding-2026-01-11","passageId":"p-b5528c425be2fd5f050ae298","quote":"In de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de organisatie van opleidings- en tewerkstellingsstelsels (registratienummer : 181689/CO/124), wordt artikel 82, § 1 vervangen"},{"id":"e21","sourceId":"pc124-extension-cao-2025-07-03-binding-2026-01-11","passageId":"p-ad492a1848842f83193deeff","quote":"Ze treedt in werking op 1 januari 2025 en houdt op van kracht te zijn op 31 december 2025."},{"id":"e22","sourceId":"pc124-extension-cao-2025-12-11-binding-2026-03-30","passageId":"p-2ce5038896c5a1f964abfa58","quote":"Inhoudstafel van 20 april 2026"},{"id":"e23","sourceId":"pc124-extension-cao-2025-12-11-binding-2026-03-30","passageId":"p-28346577f41908ccc240b74f","quote":"Ze treedt in werking op 1 januari 2026 en houdt op van kracht te zijn op 31 maart 2026."},{"id":"e24","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-c7eab7fa81c14d1aa65787b9","quote":"Inhoudstafel van 21 september 2026"},{"id":"e25","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-0ebf6cebaec868fc0a59dfe9","quote":"Ze treedt in werking op 1 april 2026 en houdt op van kracht te zijn op 31 december 2026."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e7"],"note":"Art. 82, para. 1: the fixed-term parts of the agreement are in force from 1 January 2023. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e8"],"note":"Exclusive. Art. 82, para. 1, as replaced by the agreement of 5 February 2026: the fixed-term parts expire on 31 December 2026. The original end date was 31 December 2024."},"verifiedOn":"2026-12-24"}}
```

## lk-b3e1ccf6-9019-4555-b2b5-255b2de99b53

- inputSha256: `fabf7fc68b14d0479bb858e2516f4938b95d7cd712a3fc7c9225c0a866d9d8ce`
- dependencyDigests: `{}`
- passages: pc124-cao-2023-06-26-training-employment/p-667fd16a1864ca87c06e47f3 (context), pc124-cao-2023-06-26-training-employment/p-c3ccc7cfe269fd3ef564b407 (cited), pc124-cao-2023-06-26-training-employment/p-1a359b4496003d383c565090 (context), pc124-cao-2023-06-26-training-employment/p-407bcc81d3453d91aa373f0a (cited), pc124-cao-2023-06-26-training-employment/p-2a5b15597b801928e62f343a (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-b5198522dfd29a11290768f2 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-2c100c88cccbc40878edc7d1 (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-5d5f9851b9e9c4b65444fe68 (context), pc124-cao-2023-06-26-training-employment/p-1cf8d2a2b908a6fecc3002d6 (context), pc124-cao-2023-06-26-training-employment/p-1f69a1b81527a627d3ce11ab (cited), pc124-cao-2023-06-26-training-employment/p-50c3905ee5bfae91ddbb233f (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-e18c42587ddaa2f9ade6ebe8 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-6e3e2857f626a447929f0a1b (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-c54ba54530c301a1630269e6 (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-6fb6f9b06cf3b552c9993be8 (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-b36aa9abe8b2f8d01317d50b (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-0c8e2ed747542323c4706280 (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-3af220cdf5396c6fc0236d2c (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-8068c2dc14a2949aa9da50f5 (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-0fc40ce24092c291da26dd52 (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-25ced9cd9132df652cf7c6dd (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-5a94dd69d9d4f1ec3f394453 (context), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-f51fdca70c485597ed223f51 (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-59e0d4bf1f6af6534d7346a6 (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-d1f1f5d65b4b44fd4572e8ad (context), collective-agreements-act-1968/p-36a9cc3e736c8903030147ce (context), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-45832e2b742ea7f37a7887e7 (cited), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-fa62c8147e946f7cb029fb13 (context), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-570a9cf8be09073fa704809f (cited), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-a90632d1e1e2ae50188db9df (context), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-eeb072ac42033c73336c40c8 (context), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-b5528c425be2fd5f050ae298 (cited), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-14a815b99e2f90cf284a7ec7 (context), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-a55451a476d8bf4a01688b77 (context), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-ad492a1848842f83193deeff (cited), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-2d9531bf87846732f48f85de (context), pc124-extension-cao-2025-12-11-binding-2026-03-30/p-2ce5038896c5a1f964abfa58 (cited), pc124-extension-cao-2025-12-11-binding-2026-03-30/p-ec4cb03e970685678ed18c89 (context), pc124-extension-cao-2025-12-11-binding-2026-03-30/p-58e88cffefe068c557136e98 (context), pc124-extension-cao-2025-12-11-binding-2026-03-30/p-28346577f41908ccc240b74f (cited), pc124-extension-cao-2025-12-11-binding-2026-03-30/p-7fc6ed8e8c34888d80f6382c (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-c7eab7fa81c14d1aa65787b9 (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-b9fb6dfb444d47445cce1e82 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-b6ca515416c651065e621c86 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-0ebf6cebaec868fc0a59dfe9 (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-329e7aa1f160672b1caf3a3c (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-fdb493810ee8e238cbf6b330 (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-9b19b7f50b6c78a29469e22f (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-1a225a9138cfa95bfdb68b54 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b3e1ccf6-9019-4555-b2b5-255b2de99b53","kind":"financial","title":"PC 124 training CAO 2023 art. 39 § 4: the EUR 25 per hour advance is topped up by the difference between the regional wage-cost intervention and EUR 15","actor":{"text":"PC 124 company whose workers' weekday training reaches the minimum duration of trainings recognised for paid educational leave and which mandates Constructiv under the 'reimbursement-subrogation' system (art. 39 § 3).","evidenceIds":["e1","e2"]},"action":{"text":"Where the training gives rise to a wage-cost intervention by the competent regional or community authorities and is not in-company training, the EUR 25 per hour advance is supplemented by an amount equal to the difference between the regional intervention and EUR 15.","evidenceIds":["e2","e3","e4","e5"]},"conditions":[{"text":"The advance that is topped up is due only if the rules that apply to the establishment unit of the workers concerned allow the company to mandate Constructiv for the whole administrative and financial follow-up of its file (art. 39 § 3). Where that system cannot be applied, the employer sends its claim to the competent regional administration and Constructiv pays nothing (art. 39 § 5).","evidenceIds":["e18","e28"]}],"timing":[{"text":"The supplement is paid at the final settlement before the end of the quarter following the 1 September-31 August period of art. 38 § 2.","evidenceIds":["e6"]},{"text":"Valid within the CAO's term, extended to 31 December 2026.","evidenceIds":["e7"]},{"text":"General binding force: the agreement (181689/CO/124) was made generally binding by the royal decree of 12 August 2024 (Belgian Official Gazette of 27 August 2024), which reproduces it as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement entered into force on 1 January 2023, more than a year before 27 August 2024, so it is generally binding on all PC 124 employers and workers within its scope (art. 31 of that Act) only from 27 August 2023. That decree ceased to have effect when the original term ended on 31 December 2024 (art. 33 of that Act). The agreement of 3 July 2025, which extends the fixed-term parts from 1 January 2025, was made generally binding by the royal decree of 11 January 2026 (Belgian Official Gazette of 23 January 2026), so on the same rule only from 23 January 2025; no binding decree covers 1 to 22 January 2025. The decrees for the two later extensions reach back to the start of those agreements (1 January and 1 April 2026; see limitations).","evidenceIds":["e10","e11","e12","e13","e14","e15","e16","e17","e19","e20","e21","e22","e23","e24","e25","e26","e27"]}],"limitations":["Research package rq-e0f8ed87fc5fc2c1b00b48a753350611 (batch P1-039).","Source is the deposited PC 124 collective agreement of 26 June 2023 on training and employment schemes (181689/CO/124) with the registry's erratum; a collective agreement, not legislation. It was made generally binding by the royal decree of 12 August 2024 (Belgian Official Gazette of 27 August 2024), archived as pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 (see timing). Art. 82 § 1: fixed term 1 January 2023-31 December 2024, extended to 31 December 2026 by the agreements of 3 July 2025, 11 December 2025 and 5 February 2026 (made binding by royal decrees of 11 January 2026, 30 March 2026 and 27 August 2026 respectively, all archived; the agreement of 5 February 2026 also inserts art. 42/1 on monitoring of winter training); art. 1 and Title III chapter 1 (arts. 17-18) are indefinite (art. 82 § 2). What applies from 1 January 2027 is unknown. Financial interventions depend on the separate financing CAO and Constructiv's budget.","Paid educational leave (now regionalised: Flemish training leave, Walloon and Brussels CEP) rules not read; the formula wording ('difference between ... and EUR 15') is ambiguous as to sign and was not verified against Constructiv practice. Employers owing sums to Constructiv (including stamps) are excluded until regularised (art. 39 § 2).","Research proposition only (PROPOSED, review null), not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-c3ccc7cfe269fd3ef564b407","quote":"opleidingen erkend in het kader van de regeling formations reconnues dans le cadre de la"},{"id":"e2","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-c3ccc7cfe269fd3ef564b407","quote":"gelijk aan € 25 per effectief gevolgd opleidingsuur constituée d'un acompte égal à 25,00 € par heure"},{"id":"e3","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-407bcc81d3453d91aa373f0a","quote":"§ 4. Als de opleiding aanleiding geeft tot een § 4. Lorsque la formation donne lieu à une"},{"id":"e4","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-407bcc81d3453d91aa373f0a","quote":"zover het niet om een bedrijfsinterne opleiding gaat, salarial et pour autant qu'il ne s'agisse pas d'une"},{"id":"e5","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-407bcc81d3453d91aa373f0a","quote":"tegemoetkoming van de gewestelijke overheden en autorités régionales et le montant de 15,00 €. Ce"},{"id":"e6","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-407bcc81d3453d91aa373f0a","quote":"afrekening die plaatsvindt vóór het einde van het du trimestre qui suit la période visée à l'article 38,"},{"id":"e7","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-2c100c88cccbc40878edc7d1","quote":"§ 3. De huidige overeenkomst verlengt de geldigheidsduur nogmaals tot 31 december 2026 van de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de organisatie van opleidings- en tewerkstellingsstelsels (registratienummer : 181689/CO/124) en wijzigt deze overeenkomst."},{"id":"e8","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-1f69a1b81527a627d3ce11ab","quote":"bepaalde duur. Zij treedt in werking op 1 januari janvier 2023 et prend fin le 31 décembre 2024.\n2023 en verstrijkt op 31 december 2024."},{"id":"e9","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-6e3e2857f626a447929f0a1b","quote":"Zij treedt in werking op 1 januari 2023 en verstrijkt op 31 december 2026"},{"id":"e10","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-6fb6f9b06cf3b552c9993be8","quote":"98576 BELGISCH STAATSBLAD — 27.08.2024 — MONITEUR BELGE"},{"id":"e11","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-6fb6f9b06cf3b552c9993be8","quote":"12 AUGUSTUS 2024. — Koninklijk besluit waarbij algemeen verbin- 12 AOUT 2024. — Arrêté royal rendant obligatoire la convention"},{"id":"e12","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-0c8e2ed747542323c4706280","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail\novergenomen collectieve arbeidsovereenkomst van 26 juni 2023, gesloten du 26 juin 2023, reprise en annexe, conclue au sein de la Commission"},{"id":"e13","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-3af220cdf5396c6fc0236d2c","quote":"geregistreerd op 21 augustus 2023 onder het nummer 181689/CO/124) enregistrée le 21 août 2023 sous le numéro 181689/CO/124)"},{"id":"e14","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-25ced9cd9132df652cf7c6dd","quote":"overeenkomst gesloten voor bepaalde duur. Zij treedt in werking op durée déterminée. Elle entre en vigueur le 1er janvier 2023 et prend fin\n1 januari 2023 en verstrijkt op 31 december 2024. le 31 décembre 2024."},{"id":"e15","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald."},{"id":"e16","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e17","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e18","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-59e0d4bf1f6af6534d7346a6","quote":"voorwaarde dat de geldende reglementering volgens de vestigingseen- formation effectivement suivie pour autant que la réglementation\nheid waartoe de betrokken werknemers behoren, de onderneming applicable en fonction de l’unité d’établissement dont relèvent les\ntoestaat om Constructiv aan te stellen om alle administratieve en travailleurs concernés autorise l’entreprise à mandater Constructiv"},{"id":"e19","sourceId":"collective-agreements-act-1968","passageId":"p-6f9801d9ef90a1d85a94b6e4","quote":"Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd."},{"id":"e20","sourceId":"pc124-extension-cao-2025-07-03-binding-2026-01-11","passageId":"p-45832e2b742ea7f37a7887e7","quote":"Inhoudstafel van 23 januari 2026"},{"id":"e21","sourceId":"pc124-extension-cao-2025-07-03-binding-2026-01-11","passageId":"p-570a9cf8be09073fa704809f","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 3 juli 2025"},{"id":"e22","sourceId":"pc124-extension-cao-2025-07-03-binding-2026-01-11","passageId":"p-b5528c425be2fd5f050ae298","quote":"In de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de organisatie van opleidings- en tewerkstellingsstelsels (registratienummer : 181689/CO/124), wordt artikel 82, § 1 vervangen"},{"id":"e23","sourceId":"pc124-extension-cao-2025-07-03-binding-2026-01-11","passageId":"p-ad492a1848842f83193deeff","quote":"Ze treedt in werking op 1 januari 2025 en houdt op van kracht te zijn op 31 december 2025."},{"id":"e24","sourceId":"pc124-extension-cao-2025-12-11-binding-2026-03-30","passageId":"p-2ce5038896c5a1f964abfa58","quote":"Inhoudstafel van 20 april 2026"},{"id":"e25","sourceId":"pc124-extension-cao-2025-12-11-binding-2026-03-30","passageId":"p-28346577f41908ccc240b74f","quote":"Ze treedt in werking op 1 januari 2026 en houdt op van kracht te zijn op 31 maart 2026."},{"id":"e26","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-c7eab7fa81c14d1aa65787b9","quote":"Inhoudstafel van 21 september 2026"},{"id":"e27","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-0ebf6cebaec868fc0a59dfe9","quote":"Ze treedt in werking op 1 april 2026 en houdt op van kracht te zijn op 31 december 2026."},{"id":"e28","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-9b19b7f50b6c78a29469e22f","quote":"geen enkele tussenkomst ten laste van Constructiv vallen."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e8"],"note":"Art. 82, para. 1: the fixed-term parts of the agreement are in force from 1 January 2023. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e9"],"note":"Exclusive. Art. 82, para. 1, as replaced by the agreement of 5 February 2026: the fixed-term parts expire on 31 December 2026. The original end date was 31 December 2024."},"verifiedOn":"2026-12-24"}}
```

## lk-c065dfa8-d7d3-4033-aba4-daff86430744

- inputSha256: `a1be9689497e7030783568c6f50e1a1e05411d6e81204753f5fe5201ed1081fa`
- dependencyDigests: `{}`
- passages: pc124-cao-2019-09-30-travel/p-b0370f71ff5bf31e05189b19 (context), pc124-cao-2019-09-30-travel/p-b58ae6a35eb29b7e06bee24b (cited), pc124-cao-2019-09-30-travel/p-1afff080f2d15a104b222dca (context), pc124-cao-2019-09-30-travel/p-5745ea50a274910ddb0803a2 (context), pc124-cao-2019-09-30-travel/p-3fd7ab4fee623bcf7bf369cd (cited), pc124-cao-2019-09-30-travel/p-5324fda7d3e7536fdc511653 (context), pc124-travel-cao-2019-binding-2020-09-06/p-b2e31b08ac953248532881dc (cited), pc124-travel-cao-2019-binding-2020-09-06/p-2ea7b7bdf00ece43f5a51340 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-a53255fc3d1bd0c39471a5c5 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-8f1e22026bff8b2811e48e85 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-e039303bf87e4359f6a75525 (context), pc124-travel-cao-2019-binding-2020-09-06/p-49dfe9b21cff230147645817 (context), pc124-travel-cao-2019-binding-2020-09-06/p-f225974f6fee2172acb7043b (cited), pc124-travel-cao-2019-binding-2020-09-06/p-f0ca026f5264d89acb617943 (context), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c065dfa8-d7d3-4033-aba4-daff86430744","kind":"obligation","title":"PC 124 travel CAO 2019 art. 9: mobility allowance on the payslip and a monthly written per-day kilometre detail, unless the worker or union delegation dispenses","actor":{"text":"PC 124 employer paying the mobility allowance.","evidenceIds":["e1","e2"]},"action":{"text":"States the mobility allowance amount on the payslip and gives the worker each month a written detail listing per day the actual kilometres (per the art. 3 method applied) and the amount granted, together with the payslip.","evidenceIds":["e1","e2","e3","e4"]},"exceptions":[{"text":"The worker individually or the union delegation collectively can dispense the employer from the monthly detail; existing company-level arrangements on the distance calculation method are not affected.","evidenceIds":["e5","e6","e7"]}],"timing":[{"text":"General binding force: the agreement (156421/CO/124) was made generally binding by the royal decree of 6 September 2020 (Belgian Official Gazette of 7 October 2020), which reproduces it as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement entered into force on 1 December 2019, less than a year before 7 October 2020, so art. 9 is generally binding on all PC 124 employers and workers within its scope (art. 31 of that Act) from 1 December 2019.","evidenceIds":["e9","e10","e11","e12","e13","e14","e15","e16"]}],"limitations":["Research package rq-7323e0d163ed8f43588d8c8de1993d79 (batch P1-039).","Source is the deposited PC 124 collective agreement of 30 September 2019 on travel costs (156421/CO/124), not legislation. It was made generally binding by the royal decree of 6 September 2020 (Belgian Official Gazette of 7 October 2020), archived as pc124-travel-cao-2019-binding-2020-09-06 (see timing). Art. 12: in force 1 December 2019, indefinite, replaces the CAO of 12 June 2014 (123377/CO/124); arts. 1 and 10 apply from 1 January 2019. Amended by the PC 124 agreements of 26 June 2023 (181686/CO/124, in force 1 September 2023; royal decree of 1 September 2024, Gazette of 7 January 2025, archived as pc124-travel-cao-binding-2024-09-01, so generally binding from 7 January 2024) and 5 February 2026 (198496/CO/124, in force 1 January 2026, art. 4 from 1 October 2026; no royal decree making it generally binding is archived); neither agreement amends art. 9; check for later amendments and indexation.","The quarterly detail of the 2011 working-conditions CAO (proposition lk-94d596fb-056f-43bc-9cf3-7ff96b214452) applied until 30 June 2014. The travel-cost agreement of 12 June 2014 made the detail monthly from July 2014 (proposition lk-4cdca7b6-f3cc-464e-8882-cf817b56965f), and the 2019 agreement keeps it monthly from 1 December 2019.","Research proposition only, not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-b58ae6a35eb29b7e06bee24b","quote":"Artikel 9. Op de loonfiche staat het bedrag vermeld Article 9. La fiche de salaire comprend le montant"},{"id":"e2","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-b58ae6a35eb29b7e06bee24b","quote":"De werkgever is verplicht om per maand een L'employeur est tenu de délivrer par mois un détail"},{"id":"e3","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-b58ae6a35eb29b7e06bee24b","quote":"Het detail vermeldt per dag het aantal werkelijk Le détail comprend par jour le nombre réel de"},{"id":"e4","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-b58ae6a35eb29b7e06bee24b","quote":"samen met de loonfiche afgegeven. délivré en même temps que la fiche de salaire."},{"id":"e5","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-b58ae6a35eb29b7e06bee24b","quote":"De arbeider individueel of de syndicale L'ouvrier individuellement ou la délégation"},{"id":"e6","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-b58ae6a35eb29b7e06bee24b","quote":"afvaardiging collectief kunnen de werkgever syndicale collectivement peuvent dispenser"},{"id":"e7","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-b58ae6a35eb29b7e06bee24b","quote":"Er wordt geen afbreuk gedaan aan de bestaande Aucune modification n'est apportée aux"},{"id":"e8","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-3fd7ab4fee623bcf7bf369cd","quote":"Artikel 12. Deze cao treedt in werking op 1 §1er Cette CCT entre en vigueur le t= décembre\ndecember 2019 en wordt gesloten voor 2019 et est conclue pour une durée indéterminée,"},{"id":"e9","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-b2e31b08ac953248532881dc","quote":"Inhoudstafel van 7 oktober 2020"},{"id":"e10","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-2ea7b7bdf00ece43f5a51340","quote":"6 SEPTEMBER 2020. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 30 september 2019"},{"id":"e11","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-a53255fc3d1bd0c39471a5c5","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 30 september 2019, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de tegemoetkoming in de reiskosten."},{"id":"e12","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-8f1e22026bff8b2811e48e85","quote":"(Overeenkomst geregistreerd op 16 januari 2020 onder het nummer 156421/CO/124)"},{"id":"e13","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-f225974f6fee2172acb7043b","quote":"Art. 12. § 1. Deze collectieve arbeidsovereenkomst treedt in werking op 1 december 2019 en wordt gesloten voor onbepaalde duur"},{"id":"e14","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald."},{"id":"e15","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e16","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-12-01","evidenceIds":["e8"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 9."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-ce83c28d-5293-42c2-acc3-f4278fcfb23c

- inputSha256: `c366a308edd78a9964157533b8454ff1ed69c80f2b5ef7bb36068a8369fb2f91`
- dependencyDigests: `{}`
- passages: pc124-cao-2019-09-30-travel/p-c2ba45ddbf2eeb0f0158a3b2 (context), pc124-cao-2019-09-30-travel/p-3ee22c1f441bc55334569a5b (cited), pc124-cao-2019-09-30-travel/p-222b8229f807b0af64a20df2 (context), pc124-cao-2019-09-30-travel/p-5745ea50a274910ddb0803a2 (context), pc124-cao-2019-09-30-travel/p-3fd7ab4fee623bcf7bf369cd (cited), pc124-cao-2019-09-30-travel/p-5324fda7d3e7536fdc511653 (context), pc124-travel-cao-2019-binding-2020-09-06/p-b2e31b08ac953248532881dc (cited), pc124-travel-cao-2019-binding-2020-09-06/p-2ea7b7bdf00ece43f5a51340 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-a53255fc3d1bd0c39471a5c5 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-8f1e22026bff8b2811e48e85 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-e039303bf87e4359f6a75525 (context), pc124-travel-cao-2019-binding-2020-09-06/p-49dfe9b21cff230147645817 (context), pc124-travel-cao-2019-binding-2020-09-06/p-f225974f6fee2172acb7043b (cited), pc124-travel-cao-2019-binding-2020-09-06/p-f0ca026f5264d89acb617943 (context), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ce83c28d-5293-42c2-acc3-f4278fcfb23c","kind":"definition","title":"PC 124 travel CAO 2019 art. 3: allowances based on actual kilometres; method agreed at company level, train-card distance for rail, Google Maps on dispute","actor":{"text":"PC 124 employer calculating travel-cost reimbursement and mobility allowance.","evidenceIds":["e1"]},"action":{"text":"The amounts are calculated on the actual number of kilometres travelled; the method and arrangements for measuring the distance are set in consultation at company level.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"For train travel the actual distance is always the number of kilometres on the train card or the NMBS/SNCB website.","evidenceIds":["e4"]}],"exceptions":[{"text":"If no method is set at company level, or in case of dispute, the kilometres are determined with the Google Maps route planner, taking account of the route actually travelled.","evidenceIds":["e5","e6","e7"]}],"timing":[{"text":"General binding force: the agreement (156421/CO/124) was made generally binding by the royal decree of 6 September 2020 (Belgian Official Gazette of 7 October 2020), which reproduces it as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement entered into force on 1 December 2019, less than a year before 7 October 2020, so art. 3 is generally binding on all PC 124 employers and workers within its scope (art. 31 of that Act) from 1 December 2019.","evidenceIds":["e9","e10","e11","e12","e13","e14","e15","e16"]}],"limitations":["Research package rq-7323e0d163ed8f43588d8c8de1993d79 (batch P1-039).","Source is the deposited PC 124 collective agreement of 30 September 2019 on travel costs (156421/CO/124), not legislation. It was made generally binding by the royal decree of 6 September 2020 (Belgian Official Gazette of 7 October 2020), archived as pc124-travel-cao-2019-binding-2020-09-06 (see timing). Art. 12: in force 1 December 2019, indefinite, replaces the CAO of 12 June 2014 (123377/CO/124); arts. 1 and 10 apply from 1 January 2019. Amended by the PC 124 agreements of 26 June 2023 (181686/CO/124, in force 1 September 2023; royal decree of 1 September 2024, Gazette of 7 January 2025, archived as pc124-travel-cao-binding-2024-09-01, so generally binding from 7 January 2024) and 5 February 2026 (198496/CO/124, in force 1 January 2026, art. 4 from 1 October 2026; no royal decree making it generally binding is archived); neither agreement amends art. 3; check for later amendments and indexation.","Flie mileage features must not assume a single calculation method; the company-level method governs, with the Google Maps fallback only absent agreement or on dispute.","Research proposition only, not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-3ee22c1f441bc55334569a5b","quote":"Artikel 3. Het bedrag van de tussenkomsten van Article 3. Le montant des interventions de"},{"id":"e2","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-3ee22c1f441bc55334569a5b","quote":"aantal werkelijk afgelegde kilometers. De wijze en de kilomètres parcourus. Le mode et les modalités"},{"id":"e3","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-3ee22c1f441bc55334569a5b","quote":"afgelegde afstand, worden in overleg op fixés en concertation au niveau de l'entreprise. En"},{"id":"e4","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-3ee22c1f441bc55334569a5b","quote":"afgelegde afstand steeds het aantal kilometer nombre de kilomètres mentionné sur la carte-train"},{"id":"e5","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-3ee22c1f441bc55334569a5b","quote":"Indien de berekeningswijze niet is vastgelegd op Si le mode de calcul n'est pas fixé au niveau de"},{"id":"e6","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-3ee22c1f441bc55334569a5b","quote":"toepassing van de routeplanner Google Maps l'aide du calculateur d'itinéraires Google Maps,"},{"id":"e7","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-3ee22c1f441bc55334569a5b","quote":"worden met het reëel afgelegde traject. compte du trajet réellement parcouru."},{"id":"e8","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-3fd7ab4fee623bcf7bf369cd","quote":"Artikel 12. Deze cao treedt in werking op 1 §1er Cette CCT entre en vigueur le t= décembre\ndecember 2019 en wordt gesloten voor 2019 et est conclue pour une durée indéterminée,"},{"id":"e9","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-b2e31b08ac953248532881dc","quote":"Inhoudstafel van 7 oktober 2020"},{"id":"e10","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-2ea7b7bdf00ece43f5a51340","quote":"6 SEPTEMBER 2020. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 30 september 2019"},{"id":"e11","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-a53255fc3d1bd0c39471a5c5","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 30 september 2019, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de tegemoetkoming in de reiskosten."},{"id":"e12","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-8f1e22026bff8b2811e48e85","quote":"(Overeenkomst geregistreerd op 16 januari 2020 onder het nummer 156421/CO/124)"},{"id":"e13","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-f225974f6fee2172acb7043b","quote":"Art. 12. § 1. Deze collectieve arbeidsovereenkomst treedt in werking op 1 december 2019 en wordt gesloten voor onbepaalde duur"},{"id":"e14","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald."},{"id":"e15","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e16","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-12-01","evidenceIds":["e8"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 3."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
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

### pc124-cao-2023-06-26-training-employment p-1cf8d2a2b908a6fecc3002d6 (context by lk-01d1e553-8c05-4534-b4a5-2415e51cf5a6, lk-09753673-97e8-42d0-9b61-b2e2c6b43fb3, lk-19cc09b7-12ff-4a99-83c2-ef6017fb68c6, lk-2ddce50b-e64a-4b69-b877-cfe99d5a6998, lk-37d86984-9c5d-49f4-96f7-635737d0743f, lk-3a39f16c-9f8b-4dbc-973a-335b25682558, lk-47888a71-8740-498c-8e8b-e25fb4cfd131, lk-52e05ac6-9365-4576-908b-53c657fbc87d, lk-6453bebd-f0ea-4ab2-8872-f51bf7e30a8f, lk-7e43de17-2561-432b-b438-a77f016a5a3d, lk-980b24a1-2a8e-4202-8cee-cfe65f348610, lk-a9fad893-c801-4aa7-bff6-4594d3333a84, lk-ab74e578-43fc-44f6-b51e-9255bb0d2cf7, lk-b3e1ccf6-9019-4555-b2b5-255b2de99b53)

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

### pc124-cao-2023-06-26-training-employment p-1f69a1b81527a627d3ce11ab (cited by lk-01d1e553-8c05-4534-b4a5-2415e51cf5a6, lk-09753673-97e8-42d0-9b61-b2e2c6b43fb3, lk-19cc09b7-12ff-4a99-83c2-ef6017fb68c6, lk-2ddce50b-e64a-4b69-b877-cfe99d5a6998, lk-37d86984-9c5d-49f4-96f7-635737d0743f, lk-3a39f16c-9f8b-4dbc-973a-335b25682558, lk-47888a71-8740-498c-8e8b-e25fb4cfd131, lk-52e05ac6-9365-4576-908b-53c657fbc87d, lk-6453bebd-f0ea-4ab2-8872-f51bf7e30a8f, lk-7e43de17-2561-432b-b438-a77f016a5a3d, lk-980b24a1-2a8e-4202-8cee-cfe65f348610, lk-a9fad893-c801-4aa7-bff6-4594d3333a84, lk-ab74e578-43fc-44f6-b51e-9255bb0d2cf7, lk-b3e1ccf6-9019-4555-b2b5-255b2de99b53)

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

### pc124-cao-2023-06-26-training-employment p-50c3905ee5bfae91ddbb233f (context by lk-01d1e553-8c05-4534-b4a5-2415e51cf5a6, lk-09753673-97e8-42d0-9b61-b2e2c6b43fb3, lk-19cc09b7-12ff-4a99-83c2-ef6017fb68c6, lk-2ddce50b-e64a-4b69-b877-cfe99d5a6998, lk-37d86984-9c5d-49f4-96f7-635737d0743f, lk-3a39f16c-9f8b-4dbc-973a-335b25682558, lk-47888a71-8740-498c-8e8b-e25fb4cfd131, lk-52e05ac6-9365-4576-908b-53c657fbc87d, lk-6453bebd-f0ea-4ab2-8872-f51bf7e30a8f, lk-7e43de17-2561-432b-b438-a77f016a5a3d, lk-980b24a1-2a8e-4202-8cee-cfe65f348610, lk-a9fad893-c801-4aa7-bff6-4594d3333a84, lk-ab74e578-43fc-44f6-b51e-9255bb0d2cf7, lk-b3e1ccf6-9019-4555-b2b5-255b2de99b53)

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

### pc124-training-extension-cao-2026-02-05-binding-2026-08-27 p-e18c42587ddaa2f9ade6ebe8 (context by lk-01d1e553-8c05-4534-b4a5-2415e51cf5a6, lk-09753673-97e8-42d0-9b61-b2e2c6b43fb3, lk-19cc09b7-12ff-4a99-83c2-ef6017fb68c6, lk-2ddce50b-e64a-4b69-b877-cfe99d5a6998, lk-37d86984-9c5d-49f4-96f7-635737d0743f, lk-3a39f16c-9f8b-4dbc-973a-335b25682558, lk-47888a71-8740-498c-8e8b-e25fb4cfd131, lk-52e05ac6-9365-4576-908b-53c657fbc87d, lk-6453bebd-f0ea-4ab2-8872-f51bf7e30a8f, lk-7e43de17-2561-432b-b438-a77f016a5a3d, lk-980b24a1-2a8e-4202-8cee-cfe65f348610, lk-a9fad893-c801-4aa7-bff6-4594d3333a84, lk-ab74e578-43fc-44f6-b51e-9255bb0d2cf7, lk-b3e1ccf6-9019-4555-b2b5-255b2de99b53)

```text
Art. 4. § 1. In de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de organisatie van opleidings- en tewerkstellingsstelsels (registratienummer : 181689/CO/124), waarvan de geldigheidsduur werd verlengd door de collectieve arbeidsovereenkomsten van 3 juli 2025 en 11 december 2025 (registratienummers : 194542/CO/124 en 197114/CO/124), wordt in hoofdstuk III (De regeling van de winteropleidingen) van titel III (Opleidings- en tewerkstellingsregelingen voor arbeiders) een artikel 42/1 toegevoegd dat als volgt luidt :
"Art. 42/1. Het Beheerscomité Building on People, bedoeld in artikel 23 van de statuten van Constructiv, is belast met de regelmatige monitoring van de winteropleidingen en met de kwaliteitscontrole van deze winteropleidingen. Binnen drie maanden na afloop van de toepassingsperiode van de winteropleidingen wordt verslag uitgebracht aan het voormelde Beheerscomité over de evolutie van het gebruik, de inhouden en de kwaliteit, de verhouding tot de andere opleidingsstelsels van deze winteropleidingen.".
```

### pc124-training-extension-cao-2026-02-05-binding-2026-08-27 p-6e3e2857f626a447929f0a1b (cited by lk-01d1e553-8c05-4534-b4a5-2415e51cf5a6, lk-09753673-97e8-42d0-9b61-b2e2c6b43fb3, lk-19cc09b7-12ff-4a99-83c2-ef6017fb68c6, lk-2ddce50b-e64a-4b69-b877-cfe99d5a6998, lk-37d86984-9c5d-49f4-96f7-635737d0743f, lk-3a39f16c-9f8b-4dbc-973a-335b25682558, lk-47888a71-8740-498c-8e8b-e25fb4cfd131, lk-52e05ac6-9365-4576-908b-53c657fbc87d, lk-6453bebd-f0ea-4ab2-8872-f51bf7e30a8f, lk-7e43de17-2561-432b-b438-a77f016a5a3d, lk-980b24a1-2a8e-4202-8cee-cfe65f348610, lk-a9fad893-c801-4aa7-bff6-4594d3333a84, lk-ab74e578-43fc-44f6-b51e-9255bb0d2cf7, lk-b3e1ccf6-9019-4555-b2b5-255b2de99b53)

```text
§ 2. In de voormelde collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de organisatie van opleidings- en tewerkstellingsstelsels, wordt artikel 82, § 1, vervangen door de volgende bepaling :
"Onder voorbehoud van artikel 1 en van hoofdstuk I van titel III die worden onderworpen aan afzonderlijke bepalingen met betrekking tot hun geldigheidsduur, wordt deze collectieve arbeidsovereenkomst gesloten voor bepaalde duur. Zij treedt in werking op 1 januari 2023 en verstrijkt op 31 december 2026.".
```

### pc124-training-extension-cao-2026-02-05-binding-2026-08-27 p-c54ba54530c301a1630269e6 (context by lk-01d1e553-8c05-4534-b4a5-2415e51cf5a6, lk-09753673-97e8-42d0-9b61-b2e2c6b43fb3, lk-19cc09b7-12ff-4a99-83c2-ef6017fb68c6, lk-2ddce50b-e64a-4b69-b877-cfe99d5a6998, lk-37d86984-9c5d-49f4-96f7-635737d0743f, lk-3a39f16c-9f8b-4dbc-973a-335b25682558, lk-47888a71-8740-498c-8e8b-e25fb4cfd131, lk-52e05ac6-9365-4576-908b-53c657fbc87d, lk-6453bebd-f0ea-4ab2-8872-f51bf7e30a8f, lk-7e43de17-2561-432b-b438-a77f016a5a3d, lk-980b24a1-2a8e-4202-8cee-cfe65f348610, lk-a9fad893-c801-4aa7-bff6-4594d3333a84, lk-ab74e578-43fc-44f6-b51e-9255bb0d2cf7, lk-b3e1ccf6-9019-4555-b2b5-255b2de99b53)

```text
Art. 5. In de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de financiering van de sectorale opleidingsregelingen (registratienummer : 181690/CO/124), waarvan de geldigheidsduur werd verlengd door de collectieve arbeidsovereenkomsten van 3 juli 2025 en 11 december 2025 (registratienummers : 194542/CO/124 en 197114/CO/124), wordt artikel 5 vervangen door de volgende bepaling :
"Art. 5. Deze collectieve arbeidsovereenkomst wordt gesloten voor een bepaalde duur. Zij treedt in werking op 1 januari 2023 en verstrijkt op 31 december 2026.".
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-6fb6f9b06cf3b552c9993be8 (cited by lk-01d1e553-8c05-4534-b4a5-2415e51cf5a6, lk-09753673-97e8-42d0-9b61-b2e2c6b43fb3, lk-19cc09b7-12ff-4a99-83c2-ef6017fb68c6, lk-2ddce50b-e64a-4b69-b877-cfe99d5a6998, lk-37d86984-9c5d-49f4-96f7-635737d0743f, lk-3a39f16c-9f8b-4dbc-973a-335b25682558, lk-47888a71-8740-498c-8e8b-e25fb4cfd131, lk-52e05ac6-9365-4576-908b-53c657fbc87d, lk-6453bebd-f0ea-4ab2-8872-f51bf7e30a8f, lk-7e43de17-2561-432b-b438-a77f016a5a3d, lk-980b24a1-2a8e-4202-8cee-cfe65f348610, lk-a9fad893-c801-4aa7-bff6-4594d3333a84, lk-ab74e578-43fc-44f6-b51e-9255bb0d2cf7, lk-b3e1ccf6-9019-4555-b2b5-255b2de99b53)

```text
98576 BELGISCH STAATSBLAD — 27.08.2024 — MONITEUR BELGE
WETTEN, DECRETEN, ORDONNANTIES EN VERORDENINGEN
LOIS, DECRETS, ORDONNANCES ET REGLEMENTS
FEDERALE OVERHEIDSDIENST WERKGELEGENHEID, SERVICE PUBLIC FEDERAL EMPLOI,
ARBEID EN SOCIAAL OVERLEG TRAVAIL ET CONCERTATION SOCIALE
[2024/202832] [2024/202832]
12 AUGUSTUS 2024. — Koninklijk besluit waarbij algemeen verbin- 12 AOUT 2024. — Arrêté royal rendant obligatoire la convention
dend wordt verklaard de collectieve arbeidsovereenkomst van collective de travail du 26 juin 2023, conclue au sein de la
26 juni 2023, gesloten in het Paritair Comité voor het bouwbedrijf, Commission paritaire de la construction, relative à l’organisation
betreffende de organisatie van opleidings- en tewerkstellingsstel- des régimes de formation et d’emploi (1)
sels (1)
FILIP, Koning der Belgen, PHILIPPE, Roi des Belges,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet. A tous, présents et à venir, Salut.
Gelet op de wet van 5 december 1968 betreffende de collectieve Vu la loi du 5 décembre 1968 sur les conventions collectives de travail
arbeidsovereenkomsten en de paritaire comités, inzonderheid op et les commissions paritaires, notamment l’article 28;
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-b36aa9abe8b2f8d01317d50b (context by lk-01d1e553-8c05-4534-b4a5-2415e51cf5a6, lk-09753673-97e8-42d0-9b61-b2e2c6b43fb3, lk-19cc09b7-12ff-4a99-83c2-ef6017fb68c6, lk-2ddce50b-e64a-4b69-b877-cfe99d5a6998, lk-37d86984-9c5d-49f4-96f7-635737d0743f, lk-3a39f16c-9f8b-4dbc-973a-335b25682558, lk-47888a71-8740-498c-8e8b-e25fb4cfd131, lk-52e05ac6-9365-4576-908b-53c657fbc87d, lk-6453bebd-f0ea-4ab2-8872-f51bf7e30a8f, lk-7e43de17-2561-432b-b438-a77f016a5a3d, lk-980b24a1-2a8e-4202-8cee-cfe65f348610, lk-a9fad893-c801-4aa7-bff6-4594d3333a84, lk-ab74e578-43fc-44f6-b51e-9255bb0d2cf7, lk-b3e1ccf6-9019-4555-b2b5-255b2de99b53)

```text
artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf; Vu la demande de la Commission paritaire de la construction;
Op de voordracht van de Minister van Werk, Sur la proposition du Ministre du Travail,
Hebben Wij besloten en besluiten Wij : Nous avons arrêté et arrêtons :
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-0c8e2ed747542323c4706280 (cited by lk-01d1e553-8c05-4534-b4a5-2415e51cf5a6, lk-09753673-97e8-42d0-9b61-b2e2c6b43fb3, lk-19cc09b7-12ff-4a99-83c2-ef6017fb68c6, lk-2ddce50b-e64a-4b69-b877-cfe99d5a6998, lk-37d86984-9c5d-49f4-96f7-635737d0743f, lk-3a39f16c-9f8b-4dbc-973a-335b25682558, lk-47888a71-8740-498c-8e8b-e25fb4cfd131, lk-52e05ac6-9365-4576-908b-53c657fbc87d, lk-6453bebd-f0ea-4ab2-8872-f51bf7e30a8f, lk-7e43de17-2561-432b-b438-a77f016a5a3d, lk-980b24a1-2a8e-4202-8cee-cfe65f348610, lk-a9fad893-c801-4aa7-bff6-4594d3333a84, lk-ab74e578-43fc-44f6-b51e-9255bb0d2cf7, lk-b3e1ccf6-9019-4555-b2b5-255b2de99b53)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail
overgenomen collectieve arbeidsovereenkomst van 26 juni 2023, gesloten du 26 juin 2023, reprise en annexe, conclue au sein de la Commission
in het Paritair Comité voor het bouwbedrijf, betreffende de organisatie paritaire de la construction, relative à l’organisation des régimes de
van opleidings- en tewerkstellingsstelsels. formation et d’emploi.
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-3af220cdf5396c6fc0236d2c (cited by lk-01d1e553-8c05-4534-b4a5-2415e51cf5a6, lk-09753673-97e8-42d0-9b61-b2e2c6b43fb3, lk-19cc09b7-12ff-4a99-83c2-ef6017fb68c6, lk-2ddce50b-e64a-4b69-b877-cfe99d5a6998, lk-37d86984-9c5d-49f4-96f7-635737d0743f, lk-3a39f16c-9f8b-4dbc-973a-335b25682558, lk-47888a71-8740-498c-8e8b-e25fb4cfd131, lk-52e05ac6-9365-4576-908b-53c657fbc87d, lk-6453bebd-f0ea-4ab2-8872-f51bf7e30a8f, lk-7e43de17-2561-432b-b438-a77f016a5a3d, lk-980b24a1-2a8e-4202-8cee-cfe65f348610, lk-a9fad893-c801-4aa7-bff6-4594d3333a84, lk-ab74e578-43fc-44f6-b51e-9255bb0d2cf7, lk-b3e1ccf6-9019-4555-b2b5-255b2de99b53)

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

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-8068c2dc14a2949aa9da50f5 (context by lk-01d1e553-8c05-4534-b4a5-2415e51cf5a6, lk-09753673-97e8-42d0-9b61-b2e2c6b43fb3, lk-19cc09b7-12ff-4a99-83c2-ef6017fb68c6, lk-2ddce50b-e64a-4b69-b877-cfe99d5a6998, lk-37d86984-9c5d-49f4-96f7-635737d0743f, lk-3a39f16c-9f8b-4dbc-973a-335b25682558, lk-47888a71-8740-498c-8e8b-e25fb4cfd131, lk-52e05ac6-9365-4576-908b-53c657fbc87d, lk-6453bebd-f0ea-4ab2-8872-f51bf7e30a8f, lk-7e43de17-2561-432b-b438-a77f016a5a3d, lk-980b24a1-2a8e-4202-8cee-cfe65f348610, lk-a9fad893-c801-4aa7-bff6-4594d3333a84, lk-ab74e578-43fc-44f6-b51e-9255bb0d2cf7, lk-b3e1ccf6-9019-4555-b2b5-255b2de99b53)

```text
Artikel 1. Deze overeenkomst is van toepassing op de werkgevers Article 1er. Cette convention est applicable aux employeurs et aux
van de ondernemingen die onder het Paritair Comité voor het ouvriers des entreprises qui ressortissent à la Commission paritaire de
bouwbedrijf ressorteren en op de arbeiders die zij tewerkstellen. la construction.
Onder ″arbeiders″ wordt verstaan : de arbeiders en arbeidsters. Par ″ouvriers″, on entend : les ouvriers et ouvrières.
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-0fc40ce24092c291da26dd52 (context by lk-01d1e553-8c05-4534-b4a5-2415e51cf5a6, lk-09753673-97e8-42d0-9b61-b2e2c6b43fb3, lk-19cc09b7-12ff-4a99-83c2-ef6017fb68c6, lk-2ddce50b-e64a-4b69-b877-cfe99d5a6998, lk-37d86984-9c5d-49f4-96f7-635737d0743f, lk-3a39f16c-9f8b-4dbc-973a-335b25682558, lk-47888a71-8740-498c-8e8b-e25fb4cfd131, lk-52e05ac6-9365-4576-908b-53c657fbc87d, lk-6453bebd-f0ea-4ab2-8872-f51bf7e30a8f, lk-7e43de17-2561-432b-b438-a77f016a5a3d, lk-980b24a1-2a8e-4202-8cee-cfe65f348610, lk-a9fad893-c801-4aa7-bff6-4594d3333a84, lk-ab74e578-43fc-44f6-b51e-9255bb0d2cf7, lk-b3e1ccf6-9019-4555-b2b5-255b2de99b53)

```text
§ 4. Het uitvoerend bureau van het regionale platform van Constructiv § 4. Le bureau exécutif de la plateforme régionale de Constructiv
Building on People (BOP) is paritair samengesteld uit vertegenwoor- Building on People (BOP), composé, de manière paritaire, de représen-
digers van de patronale en syndicale organisaties van de bouwsector. tants des organisations patronales et syndicales du secteur de la
Het spant zich over het algemeen in om : construction s’efforce de manière générale :
- bouwopleidingen te bevorderen; - de promouvoir la formation dans les métiers de la construction;
- de beroepsoriëntatie van met name de jongeren naar de bouwsector - de stimuler l’orientation professionnelle, notamment des jeunes,
te stimuleren; vers les emplois dans le secteur de la construction;
- de bijzonderheden van de plaatselijke arbeidsmarkt te analyseren - d’analyser les particularités du marché local du travail et d’en tirer
en er de lessen uit te trekken voor de volbrenging van de algemene les enseignements pour l’accomplissement de l’action générale de
promotieactie. promotion.
TITEL VI. — Slotbepalingen TITRE VI. — Dispositions finales
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-25ced9cd9132df652cf7c6dd (cited by lk-01d1e553-8c05-4534-b4a5-2415e51cf5a6, lk-09753673-97e8-42d0-9b61-b2e2c6b43fb3, lk-19cc09b7-12ff-4a99-83c2-ef6017fb68c6, lk-2ddce50b-e64a-4b69-b877-cfe99d5a6998, lk-37d86984-9c5d-49f4-96f7-635737d0743f, lk-3a39f16c-9f8b-4dbc-973a-335b25682558, lk-47888a71-8740-498c-8e8b-e25fb4cfd131, lk-52e05ac6-9365-4576-908b-53c657fbc87d, lk-6453bebd-f0ea-4ab2-8872-f51bf7e30a8f, lk-7e43de17-2561-432b-b438-a77f016a5a3d, lk-980b24a1-2a8e-4202-8cee-cfe65f348610, lk-a9fad893-c801-4aa7-bff6-4594d3333a84, lk-ab74e578-43fc-44f6-b51e-9255bb0d2cf7, lk-b3e1ccf6-9019-4555-b2b5-255b2de99b53)

```text
Art. 82. § 1. Onder voorbehoud van artikel 1 en van hoofdstuk I van Art. 82. § 1er. Sous réserve de l’article 1er et du chapitre Ier du titre
titel III die worden onderworpen aan afzonderlijke bepalingen met III qui font l’objet de dispositions distinctes quant à leur durée de
betrekking tot hun geldigheidsduur, wordt deze collectieve arbeids- validité, cette convention collective de travail est conclue pour une
overeenkomst gesloten voor bepaalde duur. Zij treedt in werking op durée déterminée. Elle entre en vigueur le 1er janvier 2023 et prend fin
1 januari 2023 en verstrijkt op 31 december 2024. le 31 décembre 2024.
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-5a94dd69d9d4f1ec3f394453 (context by lk-01d1e553-8c05-4534-b4a5-2415e51cf5a6, lk-09753673-97e8-42d0-9b61-b2e2c6b43fb3, lk-19cc09b7-12ff-4a99-83c2-ef6017fb68c6, lk-2ddce50b-e64a-4b69-b877-cfe99d5a6998, lk-37d86984-9c5d-49f4-96f7-635737d0743f, lk-3a39f16c-9f8b-4dbc-973a-335b25682558, lk-47888a71-8740-498c-8e8b-e25fb4cfd131, lk-52e05ac6-9365-4576-908b-53c657fbc87d, lk-6453bebd-f0ea-4ab2-8872-f51bf7e30a8f, lk-7e43de17-2561-432b-b438-a77f016a5a3d, lk-980b24a1-2a8e-4202-8cee-cfe65f348610, lk-a9fad893-c801-4aa7-bff6-4594d3333a84, lk-ab74e578-43fc-44f6-b51e-9255bb0d2cf7, lk-b3e1ccf6-9019-4555-b2b5-255b2de99b53)

```text
§ 2. Artikel 1 en de bepalingen van hoofdstuk I van titel III van deze § 2. L’article 1er et les dispositions du chapitre Ier du titre III de cette
overeenkomst worden voor onbepaalde duur afgesloten. Zij treden in convention sont conclus pour une durée indéterminée et entrent en
werking op 1 januari 2023. Dit onderdeel van deze overeenkomst kan vigueur le 1er janvier 2023. Cette partie de la convention peut être
worden opgezegd door één der partijen met een opzegtermijn van dénoncée par chacune des parties moyennant un préavis de six mois,
zes maanden betekend bij een ter post aangetekende brief gericht aan notifié par lettre recommandée à la poste adressée au président de la
de voorzitter van het Paritair Comité voor het bouwbedrijf. Commission paritaire de la construction.
Gezien om te worden gevoegd bij het koninklijk besluit van Vu pour être annexé à l’arrêté royal du 12 aoù̂t 2024.
12 augustus 2024.
De Minister van Werk, Le Ministre du Travail,
P.-Y. DERMAGNE P.-Y. DERMAGNE
```

### collective-agreements-act-1968 p-a7ce1092ff0d21bb87c13459 (context by lk-01d1e553-8c05-4534-b4a5-2415e51cf5a6, lk-09753673-97e8-42d0-9b61-b2e2c6b43fb3, lk-19cc09b7-12ff-4a99-83c2-ef6017fb68c6, lk-2ddce50b-e64a-4b69-b877-cfe99d5a6998, lk-37d86984-9c5d-49f4-96f7-635737d0743f, lk-3a39f16c-9f8b-4dbc-973a-335b25682558, lk-47888a71-8740-498c-8e8b-e25fb4cfd131, lk-52e05ac6-9365-4576-908b-53c657fbc87d, lk-6453bebd-f0ea-4ab2-8872-f51bf7e30a8f, lk-7e43de17-2561-432b-b438-a77f016a5a3d, lk-9292201f-6ad0-475f-b1c2-eee0cf0b99a3, lk-940116fc-c2fe-44fd-b947-c654e43af560, lk-980b24a1-2a8e-4202-8cee-cfe65f348610, lk-a9fad893-c801-4aa7-bff6-4594d3333a84, lk-ab74e578-43fc-44f6-b51e-9255bb0d2cf7, lk-b3e1ccf6-9019-4555-b2b5-255b2de99b53, lk-c065dfa8-d7d3-4033-aba4-daff86430744, lk-ce83c28d-5293-42c2-acc3-f4278fcfb23c)

```text
Art. 30. Het beschikkend gedeelte van de algemeen verbindend verklaarde overeenkomst wordt als bijlage bij het koninklijk besluit tot algemeen verbindend verklaring in het Belgisch Staatsblad bekendgemaakt.
Wanneer de overeenkomst in een taal is gesteld, geschiedt de bekendmaking ervan evenwel in het Nederlands en in het Frans.
```

### collective-agreements-act-1968 p-577d811dd337a771f8867700 (cited by lk-01d1e553-8c05-4534-b4a5-2415e51cf5a6, lk-09753673-97e8-42d0-9b61-b2e2c6b43fb3, lk-19cc09b7-12ff-4a99-83c2-ef6017fb68c6, lk-2ddce50b-e64a-4b69-b877-cfe99d5a6998, lk-37d86984-9c5d-49f4-96f7-635737d0743f, lk-3a39f16c-9f8b-4dbc-973a-335b25682558, lk-47888a71-8740-498c-8e8b-e25fb4cfd131, lk-52e05ac6-9365-4576-908b-53c657fbc87d, lk-6453bebd-f0ea-4ab2-8872-f51bf7e30a8f, lk-7e43de17-2561-432b-b438-a77f016a5a3d, lk-9292201f-6ad0-475f-b1c2-eee0cf0b99a3, lk-940116fc-c2fe-44fd-b947-c654e43af560, lk-980b24a1-2a8e-4202-8cee-cfe65f348610, lk-a9fad893-c801-4aa7-bff6-4594d3333a84, lk-ab74e578-43fc-44f6-b51e-9255bb0d2cf7, lk-b3e1ccf6-9019-4555-b2b5-255b2de99b53, lk-c065dfa8-d7d3-4033-aba4-daff86430744, lk-ce83c28d-5293-42c2-acc3-f4278fcfb23c)

```text
Art. 31. De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald.
```

### collective-agreements-act-1968 p-0bdd4ed71d11f396d4bbc92d (cited by lk-01d1e553-8c05-4534-b4a5-2415e51cf5a6, lk-09753673-97e8-42d0-9b61-b2e2c6b43fb3, lk-19cc09b7-12ff-4a99-83c2-ef6017fb68c6, lk-2ddce50b-e64a-4b69-b877-cfe99d5a6998, lk-37d86984-9c5d-49f4-96f7-635737d0743f, lk-3a39f16c-9f8b-4dbc-973a-335b25682558, lk-47888a71-8740-498c-8e8b-e25fb4cfd131, lk-52e05ac6-9365-4576-908b-53c657fbc87d, lk-6453bebd-f0ea-4ab2-8872-f51bf7e30a8f, lk-7e43de17-2561-432b-b438-a77f016a5a3d, lk-9292201f-6ad0-475f-b1c2-eee0cf0b99a3, lk-940116fc-c2fe-44fd-b947-c654e43af560, lk-980b24a1-2a8e-4202-8cee-cfe65f348610, lk-a9fad893-c801-4aa7-bff6-4594d3333a84, lk-ab74e578-43fc-44f6-b51e-9255bb0d2cf7, lk-b3e1ccf6-9019-4555-b2b5-255b2de99b53, lk-c065dfa8-d7d3-4033-aba4-daff86430744, lk-ce83c28d-5293-42c2-acc3-f4278fcfb23c)

```text
Art. 32. Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken.
```

### collective-agreements-act-1968 p-6f9801d9ef90a1d85a94b6e4 (cited by lk-01d1e553-8c05-4534-b4a5-2415e51cf5a6, lk-09753673-97e8-42d0-9b61-b2e2c6b43fb3, lk-19cc09b7-12ff-4a99-83c2-ef6017fb68c6, lk-2ddce50b-e64a-4b69-b877-cfe99d5a6998, lk-37d86984-9c5d-49f4-96f7-635737d0743f, lk-3a39f16c-9f8b-4dbc-973a-335b25682558, lk-47888a71-8740-498c-8e8b-e25fb4cfd131, lk-52e05ac6-9365-4576-908b-53c657fbc87d, lk-6453bebd-f0ea-4ab2-8872-f51bf7e30a8f, lk-7e43de17-2561-432b-b438-a77f016a5a3d, lk-9292201f-6ad0-475f-b1c2-eee0cf0b99a3, lk-940116fc-c2fe-44fd-b947-c654e43af560, lk-980b24a1-2a8e-4202-8cee-cfe65f348610, lk-a9fad893-c801-4aa7-bff6-4594d3333a84, lk-ab74e578-43fc-44f6-b51e-9255bb0d2cf7, lk-b3e1ccf6-9019-4555-b2b5-255b2de99b53, lk-c065dfa8-d7d3-4033-aba4-daff86430744, lk-ce83c28d-5293-42c2-acc3-f4278fcfb23c)

```text
Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd.
Wanneer een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding regelmatig wordt opgezegd, heft de Koning het besluit tot algemeen verbindend verklaring op met ingang van de datum waarop de overeenkomst een einde neemt.
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-9fc514291667222eecafd1d5 (context by lk-01d1e553-8c05-4534-b4a5-2415e51cf5a6)

```text
§ 2. Wanneer een jongere die met succes een alternerende opleiding § 2. Lorsqu’un jeune ayant terminé avec succès une formation en
heeft voltooid die voldoet aan de voorwaarden bepaald bij § 1 van dit alternance répondant aux conditions prévues par le § 1er de cet article
artikel wordt aangeworven in een onderneming bedoeld bij artikel 1 est embauché dans une entreprise visée à l’article 1er de cette
van deze overeenkomst in het kader van een bouwingroeibaanovereen- convention dans le cadre d’une convention d’emploi-tremplin construc-
komst (BIB), zoals bepaald bij hoofdstuk V van de collectieve arbeids- tion (ETC), telle que définie par le chapitre V de la convention collective
overeenkomst van 26 juni 2023 wordt de aanmoedigingspremie de travail du 26 juin 2023, la prime d’encouragement prévue par
bedoeld bij artikel 11 van deze overeenkomst hem door Constructiv l’article 11 de cette convention lui est octroyée par Constructiv.
toegekend.
Wanneer aan deze voorwaarden is voldaan, wordt de premie ten Lorsque ces conditions sont réunies, la prime est payée au plus tôt à
vroegste betaald aan het einde van het eerste kwartaal dat volgt op de la fin du premier trimestre suivant l’engagement dans le cadre d’un
aanwerving in het kader van een BIB. ETC.
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-9e2ae274120236b51364fc09 (cited by lk-01d1e553-8c05-4534-b4a5-2415e51cf5a6)

```text
Art. 13. § 1. Wanneer een door de gemeenschappen en gewesten Art. 13. § 1er. Lorsqu’une formation en alternance organisée par les
georganiseerde alternerende opleiding die door het in artikel 23 van de communautés et les régions et reconnue par le comité de gestion prévu
statuten van Constructiv overeenkomstig artikel 2, § 3 van deze à l’article 23 des statuts de Constructiv conformément à l’article 2, § 3
overeenkomst bedoelde beheerscomité is erkend, over een duurtijd van de cette convention se déroule sur une durée de trois ans, une prime
drie jaar wordt georganiseerd, wordt door Constructiv een aanmoedi- d’encouragement de 400 EUR est octroyée par Constructiv au jeune qui
gingspremie van 400 EUR toegekend aan de jongere die met succes zijn a terminé avec succès sa première année pour autant qu’il soit toujours
eerste opleidingsjaar heeft voltooid op voorwaarde dat hij aan het einde actif à la fin du premier trimestre de sa deuxième année de formation.
van het eerste kwartaal van zijn tweede opleidingsjaar nog actief is.
BELGISCH STAATSBLAD — 27.08.2024 — MONITEUR BELGE 98579
Wanneer aan deze voorwaarden is voldaan, wordt de premie ten Lorsque ces conditions sont réunies, la prime est payée au plus tôt le
vroegste betaald de tweede maand van het eerste trimester dat aansluit deuxième mois du premier trimestre qui suit la deuxième année de
op het einde van het tweede opleidingsjaar. formation.
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-d1b27ed170deb56369e8ccbd (context by lk-01d1e553-8c05-4534-b4a5-2415e51cf5a6)

```text
§ 2. Wanneer de jongere met succes zijn tweede opleidingsjaar heeft § 2. Lorsque le jeune a terminé avec succès sa deuxième année de
voltooid, dan wordt door Constructiv een aanmoedigingspremie van formation, une prime d’encouragement de 500 EUR est octroyée par
500 EUR toegekend aan de jongere op voorwaarde dat hij aan het einde Constructiv au jeune pour autant qu’il soit toujours actif à la fin du
van het eerste kwartaal van zijn derde opleidingsjaar nog actief is. premier trimestre de sa troisième année de formation.
Wanneer aan deze voorwaarden is voldaan, wordt de premie ten Lorsque ces conditions sont réunies, la prime est payée au plus tôt à
vroegste betaald eind december van het derde opleidingsjaar. la fin du mois de décembre de la troisième année de formation.
```

### collective-agreements-act-1968 p-36a9cc3e736c8903030147ce (context by lk-01d1e553-8c05-4534-b4a5-2415e51cf5a6, lk-09753673-97e8-42d0-9b61-b2e2c6b43fb3, lk-19cc09b7-12ff-4a99-83c2-ef6017fb68c6, lk-2ddce50b-e64a-4b69-b877-cfe99d5a6998, lk-37d86984-9c5d-49f4-96f7-635737d0743f, lk-3a39f16c-9f8b-4dbc-973a-335b25682558, lk-47888a71-8740-498c-8e8b-e25fb4cfd131, lk-52e05ac6-9365-4576-908b-53c657fbc87d, lk-6453bebd-f0ea-4ab2-8872-f51bf7e30a8f, lk-7e43de17-2561-432b-b438-a77f016a5a3d, lk-980b24a1-2a8e-4202-8cee-cfe65f348610, lk-a9fad893-c801-4aa7-bff6-4594d3333a84, lk-ab74e578-43fc-44f6-b51e-9255bb0d2cf7, lk-b3e1ccf6-9019-4555-b2b5-255b2de99b53)

```text
Art. 34. De Koning kan het besluit tot algemeen verbindend verklaring geheel of gedeeltelijk opheffen, in de mate waarin de overeenkomst niet meer beantwoordt aan de toestand en de voorwaarden die de algemeen verbindend verklaring hebben verantwoord.
De Minister kan evenwel slechts dan de Koning voorstellen dit besluit op te heffen indien het paritair orgaan, waarin de overeenkomst werd gesloten, met deze opheffing zijn instemming betuigd heeft.
De Koning kan eveneens het besluit tot algemeen verbindend verklaring opheffen wanneer de overeenkomst een bepaling bevat die ingevolge artikel 9 of 10 nietig is. Is de nietigheid ontstaan na de inwerkingtreding van het besluit, dan wordt dit opgeheven met ingang van de datum waarop de nietigheid is ontstaan.
Indien de Minister overweegt aan de Koning voor te stellen het besluit op te heffen in toepassing van het bij het derde lid bepaalde, verwittigt hij vooraf het betrokken paritair orgaan.
HOOFDSTUK III. _ PARITAIRE COMITES.
AFDELING I. _ OPRICHTING EN BEVOEGDHEID.
```

### pc124-extension-cao-2025-07-03-binding-2026-01-11 p-45832e2b742ea7f37a7887e7 (cited by lk-01d1e553-8c05-4534-b4a5-2415e51cf5a6, lk-09753673-97e8-42d0-9b61-b2e2c6b43fb3, lk-19cc09b7-12ff-4a99-83c2-ef6017fb68c6, lk-2ddce50b-e64a-4b69-b877-cfe99d5a6998, lk-37d86984-9c5d-49f4-96f7-635737d0743f, lk-3a39f16c-9f8b-4dbc-973a-335b25682558, lk-47888a71-8740-498c-8e8b-e25fb4cfd131, lk-52e05ac6-9365-4576-908b-53c657fbc87d, lk-6453bebd-f0ea-4ab2-8872-f51bf7e30a8f, lk-7e43de17-2561-432b-b438-a77f016a5a3d, lk-980b24a1-2a8e-4202-8cee-cfe65f348610, lk-a9fad893-c801-4aa7-bff6-4594d3333a84, lk-ab74e578-43fc-44f6-b51e-9255bb0d2cf7, lk-b3e1ccf6-9019-4555-b2b5-255b2de99b53)

```text
NL
FR
DE
Andere informatie en diensten van de overheid: www.belgium.be
Menu
Belgisch Staatsblad
Bijlage van de
Rechtspersonen
Justel
databank
FAQ
Home
Belgisch Staatsblad
Inhoudstafel van 23 januari 2026
Numac : 2025202474
2025202474
```

### pc124-extension-cao-2025-07-03-binding-2026-01-11 p-fa62c8147e946f7cb029fb13 (context by lk-01d1e553-8c05-4534-b4a5-2415e51cf5a6, lk-09753673-97e8-42d0-9b61-b2e2c6b43fb3, lk-19cc09b7-12ff-4a99-83c2-ef6017fb68c6, lk-2ddce50b-e64a-4b69-b877-cfe99d5a6998, lk-37d86984-9c5d-49f4-96f7-635737d0743f, lk-3a39f16c-9f8b-4dbc-973a-335b25682558, lk-47888a71-8740-498c-8e8b-e25fb4cfd131, lk-52e05ac6-9365-4576-908b-53c657fbc87d, lk-6453bebd-f0ea-4ab2-8872-f51bf7e30a8f, lk-7e43de17-2561-432b-b438-a77f016a5a3d, lk-980b24a1-2a8e-4202-8cee-cfe65f348610, lk-a9fad893-c801-4aa7-bff6-4594d3333a84, lk-ab74e578-43fc-44f6-b51e-9255bb0d2cf7, lk-b3e1ccf6-9019-4555-b2b5-255b2de99b53)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
11 JANUARI 2026. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 3 juli 2025, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de verlenging van bepaalde collectieve arbeidsovereenkomsten afgesloten in uitvoering van het sectoraal akkoord 2023-2024 (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-extension-cao-2025-07-03-binding-2026-01-11 p-570a9cf8be09073fa704809f (cited by lk-01d1e553-8c05-4534-b4a5-2415e51cf5a6, lk-09753673-97e8-42d0-9b61-b2e2c6b43fb3, lk-19cc09b7-12ff-4a99-83c2-ef6017fb68c6, lk-2ddce50b-e64a-4b69-b877-cfe99d5a6998, lk-37d86984-9c5d-49f4-96f7-635737d0743f, lk-3a39f16c-9f8b-4dbc-973a-335b25682558, lk-47888a71-8740-498c-8e8b-e25fb4cfd131, lk-52e05ac6-9365-4576-908b-53c657fbc87d, lk-6453bebd-f0ea-4ab2-8872-f51bf7e30a8f, lk-7e43de17-2561-432b-b438-a77f016a5a3d, lk-980b24a1-2a8e-4202-8cee-cfe65f348610, lk-a9fad893-c801-4aa7-bff6-4594d3333a84, lk-ab74e578-43fc-44f6-b51e-9255bb0d2cf7, lk-b3e1ccf6-9019-4555-b2b5-255b2de99b53)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 3 juli 2025, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de verlenging van bepaalde collectieve arbeidsovereenkomsten afgesloten in uitvoering van het sectoraal akkoord 2023-2024.
```

### pc124-extension-cao-2025-07-03-binding-2026-01-11 p-a90632d1e1e2ae50188db9df (context by lk-01d1e553-8c05-4534-b4a5-2415e51cf5a6, lk-09753673-97e8-42d0-9b61-b2e2c6b43fb3, lk-19cc09b7-12ff-4a99-83c2-ef6017fb68c6, lk-2ddce50b-e64a-4b69-b877-cfe99d5a6998, lk-37d86984-9c5d-49f4-96f7-635737d0743f, lk-3a39f16c-9f8b-4dbc-973a-335b25682558, lk-47888a71-8740-498c-8e8b-e25fb4cfd131, lk-52e05ac6-9365-4576-908b-53c657fbc87d, lk-6453bebd-f0ea-4ab2-8872-f51bf7e30a8f, lk-7e43de17-2561-432b-b438-a77f016a5a3d, lk-980b24a1-2a8e-4202-8cee-cfe65f348610, lk-a9fad893-c801-4aa7-bff6-4594d3333a84, lk-ab74e578-43fc-44f6-b51e-9255bb0d2cf7, lk-b3e1ccf6-9019-4555-b2b5-255b2de99b53)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 11 januari 2026.
FILIP
Van Koningswege :
De Minister van Werk,
D. CLARINVAL
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Paritair Comité voor het bouwbedrijf
Collectieve arbeidsovereenkomst van 3 juli 2025
Verlenging van bepaalde collectieve arbeidsovereenkomsten afgesloten in uitvoering van het sectoraal akkoord 2023-2024 (Overeenkomst geregistreerd op 23 juli 2025 onder het nummer 194542/CO/124)
HOOFDSTUK I. - Toepassingsgebied
```

### pc124-extension-cao-2025-07-03-binding-2026-01-11 p-eeb072ac42033c73336c40c8 (context by lk-01d1e553-8c05-4534-b4a5-2415e51cf5a6, lk-09753673-97e8-42d0-9b61-b2e2c6b43fb3, lk-19cc09b7-12ff-4a99-83c2-ef6017fb68c6, lk-2ddce50b-e64a-4b69-b877-cfe99d5a6998, lk-37d86984-9c5d-49f4-96f7-635737d0743f, lk-3a39f16c-9f8b-4dbc-973a-335b25682558, lk-47888a71-8740-498c-8e8b-e25fb4cfd131, lk-52e05ac6-9365-4576-908b-53c657fbc87d, lk-6453bebd-f0ea-4ab2-8872-f51bf7e30a8f, lk-7e43de17-2561-432b-b438-a77f016a5a3d, lk-980b24a1-2a8e-4202-8cee-cfe65f348610, lk-a9fad893-c801-4aa7-bff6-4594d3333a84, lk-ab74e578-43fc-44f6-b51e-9255bb0d2cf7, lk-b3e1ccf6-9019-4555-b2b5-255b2de99b53)

```text
Art. 6. In de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende het tijdskrediet met motief (registratienummer : 181695/CO/124), wordt artikel 5, 1ste lid vervangen door de volgende bepaling :
"Deze collectieve arbeidsovereenkomst is gesloten voor een bepaalde duur. Zij treedt in werking op 1 juli 2023 en houdt op van kracht te zijn op 31 december 2025.".
HOOFDSTUK IV. - Verlenging van collectieve arbeidsovereenkomsten betreffende opleiding en tewerkstelling
```

### pc124-extension-cao-2025-07-03-binding-2026-01-11 p-b5528c425be2fd5f050ae298 (cited by lk-01d1e553-8c05-4534-b4a5-2415e51cf5a6, lk-09753673-97e8-42d0-9b61-b2e2c6b43fb3, lk-19cc09b7-12ff-4a99-83c2-ef6017fb68c6, lk-2ddce50b-e64a-4b69-b877-cfe99d5a6998, lk-37d86984-9c5d-49f4-96f7-635737d0743f, lk-3a39f16c-9f8b-4dbc-973a-335b25682558, lk-47888a71-8740-498c-8e8b-e25fb4cfd131, lk-52e05ac6-9365-4576-908b-53c657fbc87d, lk-6453bebd-f0ea-4ab2-8872-f51bf7e30a8f, lk-7e43de17-2561-432b-b438-a77f016a5a3d, lk-980b24a1-2a8e-4202-8cee-cfe65f348610, lk-a9fad893-c801-4aa7-bff6-4594d3333a84, lk-ab74e578-43fc-44f6-b51e-9255bb0d2cf7, lk-b3e1ccf6-9019-4555-b2b5-255b2de99b53)

```text
Art. 7. In de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de organisatie van opleidings- en tewerkstellingsstelsels (registratienummer : 181689/CO/124), wordt artikel 82, § 1 vervangen door de volgende bepaling :
"Onder voorbehoud van artikel 1 en van hoofdstuk I van titel III die worden onderworpen aan afzonderlijke bepalingen met betrekking tot hun geldigheidsduur, wordt deze collectieve arbeidsovereenkomst gesloten voor bepaalde duur. Zij treedt in werking op 1 januari 2023 en verstrijkt op 31 december 2025.".
```

### pc124-extension-cao-2025-07-03-binding-2026-01-11 p-14a815b99e2f90cf284a7ec7 (context by lk-01d1e553-8c05-4534-b4a5-2415e51cf5a6, lk-09753673-97e8-42d0-9b61-b2e2c6b43fb3, lk-19cc09b7-12ff-4a99-83c2-ef6017fb68c6, lk-2ddce50b-e64a-4b69-b877-cfe99d5a6998, lk-37d86984-9c5d-49f4-96f7-635737d0743f, lk-3a39f16c-9f8b-4dbc-973a-335b25682558, lk-47888a71-8740-498c-8e8b-e25fb4cfd131, lk-52e05ac6-9365-4576-908b-53c657fbc87d, lk-6453bebd-f0ea-4ab2-8872-f51bf7e30a8f, lk-7e43de17-2561-432b-b438-a77f016a5a3d, lk-980b24a1-2a8e-4202-8cee-cfe65f348610, lk-a9fad893-c801-4aa7-bff6-4594d3333a84, lk-ab74e578-43fc-44f6-b51e-9255bb0d2cf7, lk-b3e1ccf6-9019-4555-b2b5-255b2de99b53)

```text
Art. 8. In de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de financiering van de sectorale opleidingsregelingen (registratienummer : 181690/CO/124), wordt artikel 5 vervangen door de volgende bepaling :
"Art. 5. Deze collectieve arbeidsovereenkomst wordt gesloten voor een bepaalde duur. Zij treedt in werking op 1 januari 2023 en verstrijkt op 31 december 2025.".
```

### pc124-extension-cao-2025-07-03-binding-2026-01-11 p-a55451a476d8bf4a01688b77 (context by lk-01d1e553-8c05-4534-b4a5-2415e51cf5a6, lk-09753673-97e8-42d0-9b61-b2e2c6b43fb3, lk-19cc09b7-12ff-4a99-83c2-ef6017fb68c6, lk-2ddce50b-e64a-4b69-b877-cfe99d5a6998, lk-37d86984-9c5d-49f4-96f7-635737d0743f, lk-3a39f16c-9f8b-4dbc-973a-335b25682558, lk-47888a71-8740-498c-8e8b-e25fb4cfd131, lk-52e05ac6-9365-4576-908b-53c657fbc87d, lk-6453bebd-f0ea-4ab2-8872-f51bf7e30a8f, lk-7e43de17-2561-432b-b438-a77f016a5a3d, lk-980b24a1-2a8e-4202-8cee-cfe65f348610, lk-a9fad893-c801-4aa7-bff6-4594d3333a84, lk-ab74e578-43fc-44f6-b51e-9255bb0d2cf7, lk-b3e1ccf6-9019-4555-b2b5-255b2de99b53)

```text
Art. 13. In de collectieve arbeidsovereenkomst van 14 september 2023 betreffende de organisatie van een sectoraal outplacement (registratienummer : 183902/CO/124), wordt artikel 24, 1ste lid vervangen door de volgende bepaling :
"Deze collectieve arbeidsovereenkomst treedt in werking op 1 juli 2023 en verstrijkt op 31 december 2025.".
HOOFDSTUK VI. - Geldigheidsduur
```

### pc124-extension-cao-2025-07-03-binding-2026-01-11 p-ad492a1848842f83193deeff (cited by lk-01d1e553-8c05-4534-b4a5-2415e51cf5a6, lk-09753673-97e8-42d0-9b61-b2e2c6b43fb3, lk-19cc09b7-12ff-4a99-83c2-ef6017fb68c6, lk-2ddce50b-e64a-4b69-b877-cfe99d5a6998, lk-37d86984-9c5d-49f4-96f7-635737d0743f, lk-3a39f16c-9f8b-4dbc-973a-335b25682558, lk-47888a71-8740-498c-8e8b-e25fb4cfd131, lk-52e05ac6-9365-4576-908b-53c657fbc87d, lk-6453bebd-f0ea-4ab2-8872-f51bf7e30a8f, lk-7e43de17-2561-432b-b438-a77f016a5a3d, lk-980b24a1-2a8e-4202-8cee-cfe65f348610, lk-a9fad893-c801-4aa7-bff6-4594d3333a84, lk-ab74e578-43fc-44f6-b51e-9255bb0d2cf7, lk-b3e1ccf6-9019-4555-b2b5-255b2de99b53)

```text
Art. 14. Deze collectieve arbeidsovereenkomst is gesloten voor een bepaalde duur. Ze treedt in werking op 1 januari 2025 en houdt op van kracht te zijn op 31 december 2025.
In afwijking op het 1ste lid treden de artikelen 3 en 4 in werking op 1 oktober 2025 en houden op van kracht te zijn op 31 december 2025.
In afwijking op het 1ste lid treden de artikelen 6 en 13 in werking op 1 juli 2025 en houden op van kracht te zijn op 31 december 2025.
Gezien om te worden gevoegd bij het koninklijk besluit van 11 januari 2026.
De Minister van Werk,
D. CLARINVAL
```

### pc124-extension-cao-2025-07-03-binding-2026-01-11 p-2d9531bf87846732f48f85de (context by lk-01d1e553-8c05-4534-b4a5-2415e51cf5a6, lk-09753673-97e8-42d0-9b61-b2e2c6b43fb3, lk-19cc09b7-12ff-4a99-83c2-ef6017fb68c6, lk-2ddce50b-e64a-4b69-b877-cfe99d5a6998, lk-37d86984-9c5d-49f4-96f7-635737d0743f, lk-3a39f16c-9f8b-4dbc-973a-335b25682558, lk-47888a71-8740-498c-8e8b-e25fb4cfd131, lk-52e05ac6-9365-4576-908b-53c657fbc87d, lk-6453bebd-f0ea-4ab2-8872-f51bf7e30a8f, lk-7e43de17-2561-432b-b438-a77f016a5a3d, lk-980b24a1-2a8e-4202-8cee-cfe65f348610, lk-a9fad893-c801-4aa7-bff6-4594d3333a84, lk-ab74e578-43fc-44f6-b51e-9255bb0d2cf7, lk-b3e1ccf6-9019-4555-b2b5-255b2de99b53)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2026-01-23&lg_txt=n&numac_search=2025202474 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 23 januari 2026
Naar boven
Algemene informatie
Gebruiksvoorwaarden
Nuttige links
FOD Justitie
Openbaar Ministerie
Rechtbanken en Hoven
Hof van Cassatie
Copyright © 2024 Belgische Federale Overheidsdiensten
```

### pc124-extension-cao-2025-12-11-binding-2026-03-30 p-2ce5038896c5a1f964abfa58 (cited by lk-01d1e553-8c05-4534-b4a5-2415e51cf5a6, lk-09753673-97e8-42d0-9b61-b2e2c6b43fb3, lk-19cc09b7-12ff-4a99-83c2-ef6017fb68c6, lk-2ddce50b-e64a-4b69-b877-cfe99d5a6998, lk-37d86984-9c5d-49f4-96f7-635737d0743f, lk-3a39f16c-9f8b-4dbc-973a-335b25682558, lk-47888a71-8740-498c-8e8b-e25fb4cfd131, lk-52e05ac6-9365-4576-908b-53c657fbc87d, lk-6453bebd-f0ea-4ab2-8872-f51bf7e30a8f, lk-7e43de17-2561-432b-b438-a77f016a5a3d, lk-980b24a1-2a8e-4202-8cee-cfe65f348610, lk-a9fad893-c801-4aa7-bff6-4594d3333a84, lk-ab74e578-43fc-44f6-b51e-9255bb0d2cf7, lk-b3e1ccf6-9019-4555-b2b5-255b2de99b53)

```text
NL
FR
DE
Andere informatie en diensten van de overheid: www.belgium.be
Menu
Belgisch Staatsblad
Bijlage van de
Rechtspersonen
Justel
databank
FAQ
Home
Belgisch Staatsblad
Inhoudstafel van 20 april 2026
Numac : 2026200825
2026200825
```

### pc124-extension-cao-2025-12-11-binding-2026-03-30 p-ec4cb03e970685678ed18c89 (context by lk-01d1e553-8c05-4534-b4a5-2415e51cf5a6, lk-09753673-97e8-42d0-9b61-b2e2c6b43fb3, lk-19cc09b7-12ff-4a99-83c2-ef6017fb68c6, lk-2ddce50b-e64a-4b69-b877-cfe99d5a6998, lk-37d86984-9c5d-49f4-96f7-635737d0743f, lk-3a39f16c-9f8b-4dbc-973a-335b25682558, lk-47888a71-8740-498c-8e8b-e25fb4cfd131, lk-52e05ac6-9365-4576-908b-53c657fbc87d, lk-6453bebd-f0ea-4ab2-8872-f51bf7e30a8f, lk-7e43de17-2561-432b-b438-a77f016a5a3d, lk-980b24a1-2a8e-4202-8cee-cfe65f348610, lk-a9fad893-c801-4aa7-bff6-4594d3333a84, lk-ab74e578-43fc-44f6-b51e-9255bb0d2cf7, lk-b3e1ccf6-9019-4555-b2b5-255b2de99b53)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
30 MAART 2026. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 11 december 2025, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de verlenging van bepaalde collectieve arbeidsovereenkomsten afgesloten in uitvoering van het sectoraal akkoord 2023-2024 (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-extension-cao-2025-12-11-binding-2026-03-30 p-58e88cffefe068c557136e98 (context by lk-01d1e553-8c05-4534-b4a5-2415e51cf5a6, lk-09753673-97e8-42d0-9b61-b2e2c6b43fb3, lk-19cc09b7-12ff-4a99-83c2-ef6017fb68c6, lk-2ddce50b-e64a-4b69-b877-cfe99d5a6998, lk-37d86984-9c5d-49f4-96f7-635737d0743f, lk-3a39f16c-9f8b-4dbc-973a-335b25682558, lk-47888a71-8740-498c-8e8b-e25fb4cfd131, lk-52e05ac6-9365-4576-908b-53c657fbc87d, lk-6453bebd-f0ea-4ab2-8872-f51bf7e30a8f, lk-7e43de17-2561-432b-b438-a77f016a5a3d, lk-980b24a1-2a8e-4202-8cee-cfe65f348610, lk-a9fad893-c801-4aa7-bff6-4594d3333a84, lk-ab74e578-43fc-44f6-b51e-9255bb0d2cf7, lk-b3e1ccf6-9019-4555-b2b5-255b2de99b53)

```text
Art. 12. In de collectieve arbeidsovereenkomst van 14 september 2023 betreffende de organisatie van een sectoraal outplacement (registratienummer : 183902/CO/124), waarvan de geldigheidsduur werd verlengd door de collectieve arbeidsovereenkomst van 3 juli 2025 (registratienummer : 194542/CO/124), wordt artikel 24, 1ste lid, vervangen door de volgende bepaling :
"Deze collectieve arbeidsovereenkomst treedt in werking op 1 juli 2023 en verstrijkt op 31 maart 2026.".
HOOFDSTUK VI. - Geldigheidsduur
```

### pc124-extension-cao-2025-12-11-binding-2026-03-30 p-28346577f41908ccc240b74f (cited by lk-01d1e553-8c05-4534-b4a5-2415e51cf5a6, lk-09753673-97e8-42d0-9b61-b2e2c6b43fb3, lk-19cc09b7-12ff-4a99-83c2-ef6017fb68c6, lk-2ddce50b-e64a-4b69-b877-cfe99d5a6998, lk-37d86984-9c5d-49f4-96f7-635737d0743f, lk-3a39f16c-9f8b-4dbc-973a-335b25682558, lk-47888a71-8740-498c-8e8b-e25fb4cfd131, lk-52e05ac6-9365-4576-908b-53c657fbc87d, lk-6453bebd-f0ea-4ab2-8872-f51bf7e30a8f, lk-7e43de17-2561-432b-b438-a77f016a5a3d, lk-980b24a1-2a8e-4202-8cee-cfe65f348610, lk-a9fad893-c801-4aa7-bff6-4594d3333a84, lk-ab74e578-43fc-44f6-b51e-9255bb0d2cf7, lk-b3e1ccf6-9019-4555-b2b5-255b2de99b53)

```text
Art. 13. Deze collectieve arbeidsovereenkomst is gesloten voor een bepaalde duur. Ze treedt in werking op 1 januari 2026 en houdt op van kracht te zijn op 31 maart 2026.
Gezien om te worden gevoegd bij het koninklijk besluit van 30 maart 2026.
De Minister van Werk,
D. CLARINVAL
```

### pc124-extension-cao-2025-12-11-binding-2026-03-30 p-7fc6ed8e8c34888d80f6382c (context by lk-01d1e553-8c05-4534-b4a5-2415e51cf5a6, lk-09753673-97e8-42d0-9b61-b2e2c6b43fb3, lk-19cc09b7-12ff-4a99-83c2-ef6017fb68c6, lk-2ddce50b-e64a-4b69-b877-cfe99d5a6998, lk-37d86984-9c5d-49f4-96f7-635737d0743f, lk-3a39f16c-9f8b-4dbc-973a-335b25682558, lk-47888a71-8740-498c-8e8b-e25fb4cfd131, lk-52e05ac6-9365-4576-908b-53c657fbc87d, lk-6453bebd-f0ea-4ab2-8872-f51bf7e30a8f, lk-7e43de17-2561-432b-b438-a77f016a5a3d, lk-980b24a1-2a8e-4202-8cee-cfe65f348610, lk-a9fad893-c801-4aa7-bff6-4594d3333a84, lk-ab74e578-43fc-44f6-b51e-9255bb0d2cf7, lk-b3e1ccf6-9019-4555-b2b5-255b2de99b53)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2026-04-20&lg_txt=n&numac_search=2026200825 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 20 april 2026
Naar boven
Algemene informatie
Gebruiksvoorwaarden
Nuttige links
FOD Justitie
Openbaar Ministerie
Rechtbanken en Hoven
Hof van Cassatie
Copyright © 2024 Belgische Federale Overheidsdiensten
```

### pc124-training-extension-cao-2026-02-05-binding-2026-08-27 p-c7eab7fa81c14d1aa65787b9 (cited by lk-01d1e553-8c05-4534-b4a5-2415e51cf5a6, lk-09753673-97e8-42d0-9b61-b2e2c6b43fb3, lk-19cc09b7-12ff-4a99-83c2-ef6017fb68c6, lk-2ddce50b-e64a-4b69-b877-cfe99d5a6998, lk-37d86984-9c5d-49f4-96f7-635737d0743f, lk-3a39f16c-9f8b-4dbc-973a-335b25682558, lk-47888a71-8740-498c-8e8b-e25fb4cfd131, lk-52e05ac6-9365-4576-908b-53c657fbc87d, lk-6453bebd-f0ea-4ab2-8872-f51bf7e30a8f, lk-7e43de17-2561-432b-b438-a77f016a5a3d, lk-980b24a1-2a8e-4202-8cee-cfe65f348610, lk-a9fad893-c801-4aa7-bff6-4594d3333a84, lk-ab74e578-43fc-44f6-b51e-9255bb0d2cf7, lk-b3e1ccf6-9019-4555-b2b5-255b2de99b53)

```text
NL
FR
DE
Andere informatie en diensten van de overheid: www.belgium.be
Menu
Belgisch Staatsblad
Bijlage van de
Rechtspersonen
Justel
databank
FAQ
Home
Belgisch Staatsblad
Inhoudstafel van 21 september 2026
Numac : 2026201855
2026201855
```

### pc124-training-extension-cao-2026-02-05-binding-2026-08-27 p-b9fb6dfb444d47445cce1e82 (context by lk-01d1e553-8c05-4534-b4a5-2415e51cf5a6, lk-09753673-97e8-42d0-9b61-b2e2c6b43fb3, lk-19cc09b7-12ff-4a99-83c2-ef6017fb68c6, lk-2ddce50b-e64a-4b69-b877-cfe99d5a6998, lk-37d86984-9c5d-49f4-96f7-635737d0743f, lk-3a39f16c-9f8b-4dbc-973a-335b25682558, lk-47888a71-8740-498c-8e8b-e25fb4cfd131, lk-52e05ac6-9365-4576-908b-53c657fbc87d, lk-6453bebd-f0ea-4ab2-8872-f51bf7e30a8f, lk-7e43de17-2561-432b-b438-a77f016a5a3d, lk-980b24a1-2a8e-4202-8cee-cfe65f348610, lk-a9fad893-c801-4aa7-bff6-4594d3333a84, lk-ab74e578-43fc-44f6-b51e-9255bb0d2cf7, lk-b3e1ccf6-9019-4555-b2b5-255b2de99b53)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
27 AUGUSTUS 2026. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 5 februari 2026, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging en verlenging van de collectieve arbeidsovereenkomsten betreffende de tewerkstelling en opleiding en het sectoraal outplacement (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-training-extension-cao-2026-02-05-binding-2026-08-27 p-b6ca515416c651065e621c86 (context by lk-01d1e553-8c05-4534-b4a5-2415e51cf5a6, lk-09753673-97e8-42d0-9b61-b2e2c6b43fb3, lk-19cc09b7-12ff-4a99-83c2-ef6017fb68c6, lk-2ddce50b-e64a-4b69-b877-cfe99d5a6998, lk-37d86984-9c5d-49f4-96f7-635737d0743f, lk-3a39f16c-9f8b-4dbc-973a-335b25682558, lk-47888a71-8740-498c-8e8b-e25fb4cfd131, lk-52e05ac6-9365-4576-908b-53c657fbc87d, lk-6453bebd-f0ea-4ab2-8872-f51bf7e30a8f, lk-7e43de17-2561-432b-b438-a77f016a5a3d, lk-980b24a1-2a8e-4202-8cee-cfe65f348610, lk-a9fad893-c801-4aa7-bff6-4594d3333a84, lk-ab74e578-43fc-44f6-b51e-9255bb0d2cf7, lk-b3e1ccf6-9019-4555-b2b5-255b2de99b53)

```text
Art. 9. In de collectieve arbeidsovereenkomst van 14 september 2023 betreffende de organisatie van een sectoraal outplacement (registratienummer : 183902/CO/124), waarvan de geldigheidsduur werd verlengd door de collectieve arbeidsovereenkomsten 3 juli 2025 en 11 december 2025 (registratienummers : 194542/CO/124 en 197114/CO/124), wordt artikel 24 vervangen door de volgende bepalingen :
"Art. 24. Deze collectieve arbeidsovereenkomst treedt in werking op 1 juli 2023 en verstrijkt op 31 december 2026.
In afwijking op het vorige lid hebben de specifieke bepalingen over het sectoraal outplacement in toepassing van de bijzondere regeling wanneer de werkgever zich beroept op medische overmacht om een einde te stellen aan de arbeidsovereenkomst, alsook de terugbetaling van de kosten in het kader van deze regeling, een einde genomen op 31 maart 2024, gelet op de inwerkingtreding op 1 april 2024 van artikel 165 van de programmawet van 26 december 2022 (opheffing van afdeling 3 van hoofdstuk V van de wet van 5 september 2001 tot de verbetering van de werkgelegenheidsgraad van de werknemers).
Het paritair comité zal jaarlijks een evaluatie maken over de resultaten van de outplacementbegeleiding. Hiertoe zal Constructiv de nodige gegevens ter beschikking stellen.".
HOOFDSTUK IV. - Geldigheidsduur
```

### pc124-training-extension-cao-2026-02-05-binding-2026-08-27 p-0ebf6cebaec868fc0a59dfe9 (cited by lk-01d1e553-8c05-4534-b4a5-2415e51cf5a6, lk-09753673-97e8-42d0-9b61-b2e2c6b43fb3, lk-19cc09b7-12ff-4a99-83c2-ef6017fb68c6, lk-2ddce50b-e64a-4b69-b877-cfe99d5a6998, lk-37d86984-9c5d-49f4-96f7-635737d0743f, lk-3a39f16c-9f8b-4dbc-973a-335b25682558, lk-47888a71-8740-498c-8e8b-e25fb4cfd131, lk-52e05ac6-9365-4576-908b-53c657fbc87d, lk-6453bebd-f0ea-4ab2-8872-f51bf7e30a8f, lk-7e43de17-2561-432b-b438-a77f016a5a3d, lk-980b24a1-2a8e-4202-8cee-cfe65f348610, lk-a9fad893-c801-4aa7-bff6-4594d3333a84, lk-ab74e578-43fc-44f6-b51e-9255bb0d2cf7, lk-b3e1ccf6-9019-4555-b2b5-255b2de99b53)

```text
Art. 10. Deze collectieve arbeidsovereenkomst is gesloten voor een bepaalde duur. Ze treedt in werking op 1 april 2026 en houdt op van kracht te zijn op 31 december 2026.
Gezien om te worden gevoegd bij het koninklijk besluit van 27 augustus 2026.
De Minister van Werk,
D. CLARINVAL
```

### pc124-training-extension-cao-2026-02-05-binding-2026-08-27 p-329e7aa1f160672b1caf3a3c (context by lk-01d1e553-8c05-4534-b4a5-2415e51cf5a6, lk-09753673-97e8-42d0-9b61-b2e2c6b43fb3, lk-19cc09b7-12ff-4a99-83c2-ef6017fb68c6, lk-2ddce50b-e64a-4b69-b877-cfe99d5a6998, lk-37d86984-9c5d-49f4-96f7-635737d0743f, lk-3a39f16c-9f8b-4dbc-973a-335b25682558, lk-47888a71-8740-498c-8e8b-e25fb4cfd131, lk-52e05ac6-9365-4576-908b-53c657fbc87d, lk-6453bebd-f0ea-4ab2-8872-f51bf7e30a8f, lk-7e43de17-2561-432b-b438-a77f016a5a3d, lk-980b24a1-2a8e-4202-8cee-cfe65f348610, lk-a9fad893-c801-4aa7-bff6-4594d3333a84, lk-ab74e578-43fc-44f6-b51e-9255bb0d2cf7, lk-b3e1ccf6-9019-4555-b2b5-255b2de99b53)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2026-09-21&lg_txt=n&numac_search=2026201855 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 21 september 2026
Naar boven
Algemene informatie
Gebruiksvoorwaarden
Nuttige links
FOD Justitie
Openbaar Ministerie
Rechtbanken en Hoven
Hof van Cassatie
Copyright © 2024 Belgische Federale Overheidsdiensten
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

### pc124-cao-2023-06-26-training-employment p-b1f6ab38ed1a1124151de6cd (cited by lk-09753673-97e8-42d0-9b61-b2e2c6b43fb3, lk-47888a71-8740-498c-8e8b-e25fb4cfd131)

```text
Artikel 46. § 1. Het begeleidingstraject is van Article 46. § 1er• Le trajet d'accompagnement se
toepassing voor een periode van 12 maanden die déroule sur une durée de 12 mois qui prend cours
aanvangt bij de datum van het afsluiten van de à la date de la conclusion de l'annexe au contrat
bijlage bij de door artikel49 van deze overeenkomst de travail visée à l'article 49 de cette convention.
bedoelde arbeidsovereenkomst.
```

### pc124-cao-2023-06-26-training-employment p-3c7b8a0ff32d6c0975115112 (cited by lk-09753673-97e8-42d0-9b61-b2e2c6b43fb3, lk-47888a71-8740-498c-8e8b-e25fb4cfd131)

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

### pc124-cao-2023-06-26-training-employment p-fe705578bd3ff753e5f654f9 (context by lk-09753673-97e8-42d0-9b61-b2e2c6b43fb3, lk-47888a71-8740-498c-8e8b-e25fb4cfd131)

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

### pc124-training-extension-cao-2026-02-05-binding-2026-08-27 p-b5198522dfd29a11290768f2 (context by lk-09753673-97e8-42d0-9b61-b2e2c6b43fb3, lk-19cc09b7-12ff-4a99-83c2-ef6017fb68c6, lk-2ddce50b-e64a-4b69-b877-cfe99d5a6998, lk-37d86984-9c5d-49f4-96f7-635737d0743f, lk-3a39f16c-9f8b-4dbc-973a-335b25682558, lk-47888a71-8740-498c-8e8b-e25fb4cfd131, lk-52e05ac6-9365-4576-908b-53c657fbc87d, lk-6453bebd-f0ea-4ab2-8872-f51bf7e30a8f, lk-7e43de17-2561-432b-b438-a77f016a5a3d, lk-980b24a1-2a8e-4202-8cee-cfe65f348610, lk-a9fad893-c801-4aa7-bff6-4594d3333a84, lk-ab74e578-43fc-44f6-b51e-9255bb0d2cf7, lk-b3e1ccf6-9019-4555-b2b5-255b2de99b53)

```text
§ 2. De geldigheidsduur van deze verschillende overeenkomsten was aanvankelijk verlengd tot eind 2025 door de collectieve arbeidsovereenkomst van 3 juli 2025 (registratienummer : 194542/CO/124) en tot 31 maart 2026 door de collectieve arbeidsovereenkomst van 11 december 2025 (registratienummer : 197114/CO/124).
```

### pc124-training-extension-cao-2026-02-05-binding-2026-08-27 p-2c100c88cccbc40878edc7d1 (cited by lk-09753673-97e8-42d0-9b61-b2e2c6b43fb3, lk-19cc09b7-12ff-4a99-83c2-ef6017fb68c6, lk-2ddce50b-e64a-4b69-b877-cfe99d5a6998, lk-37d86984-9c5d-49f4-96f7-635737d0743f, lk-3a39f16c-9f8b-4dbc-973a-335b25682558, lk-47888a71-8740-498c-8e8b-e25fb4cfd131, lk-52e05ac6-9365-4576-908b-53c657fbc87d, lk-6453bebd-f0ea-4ab2-8872-f51bf7e30a8f, lk-7e43de17-2561-432b-b438-a77f016a5a3d, lk-980b24a1-2a8e-4202-8cee-cfe65f348610, lk-a9fad893-c801-4aa7-bff6-4594d3333a84, lk-ab74e578-43fc-44f6-b51e-9255bb0d2cf7, lk-b3e1ccf6-9019-4555-b2b5-255b2de99b53)

```text
§ 3. De huidige overeenkomst verlengt de geldigheidsduur nogmaals tot 31 december 2026 van de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de organisatie van opleidings- en tewerkstellingsstelsels (registratienummer : 181689/CO/124) en wijzigt deze overeenkomst.
Zij verlengt daarnaast de geldigheidsduur nogmaals tot 31 december 2026 van de volgende collectieve arbeidsovereenkomsten :
- De collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de financiering van de sectorale opleidingsregelingen (registratienummer : 181690/CO/124);
- De collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de toekenning van een opleidingspremie (registratienummer : 181720/CO/124);
- De collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de organisatie van de toepassingsprocedures voor de opleidings- en tewerkstellingsregelingen voor werknemers (registratienummer : 181722/CO/124);
- De collectieve arbeidsovereenkomst van 17 november 2022 betreffende de uitvoering van hoofdstuk 9 - Opleidingsplannen van de wet van 3 oktober 2022 houdende diverse arbeidsbepalingen (registratienummer : 176761/CO/124).
```

### pc124-training-extension-cao-2026-02-05-binding-2026-08-27 p-5d5f9851b9e9c4b65444fe68 (context by lk-09753673-97e8-42d0-9b61-b2e2c6b43fb3, lk-19cc09b7-12ff-4a99-83c2-ef6017fb68c6, lk-2ddce50b-e64a-4b69-b877-cfe99d5a6998, lk-37d86984-9c5d-49f4-96f7-635737d0743f, lk-3a39f16c-9f8b-4dbc-973a-335b25682558, lk-47888a71-8740-498c-8e8b-e25fb4cfd131, lk-52e05ac6-9365-4576-908b-53c657fbc87d, lk-6453bebd-f0ea-4ab2-8872-f51bf7e30a8f, lk-7e43de17-2561-432b-b438-a77f016a5a3d, lk-980b24a1-2a8e-4202-8cee-cfe65f348610, lk-a9fad893-c801-4aa7-bff6-4594d3333a84, lk-ab74e578-43fc-44f6-b51e-9255bb0d2cf7, lk-b3e1ccf6-9019-4555-b2b5-255b2de99b53)

```text
Art. 3. De huidige overeenkomst heeft ook tot doel de geldigheidsduur van de collectieve arbeidsovereenkomst van 14 september 2023 betreffende de organisatie van een sectorale outplacement (registratienummer : 183902/CO/124) nogmaals te verlengen tot 31 december 2026 en te wijzigen naar aanleiding van de opheffing van afdeling 3 van hoofdstuk V van de wet van 5 september 2001 tot de verbetering van de werkgelegenheidsgraad van de werknemers door artikel 165 van de programmawet van 26 december 2022.
HOOFDSTUK II. - Verlenging van collectieve arbeidsovereenkomsten betreffende opleiding en tewerkstelling
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-76e43a13b2ff1413188dde88 (context by lk-09753673-97e8-42d0-9b61-b2e2c6b43fb3)

```text
§ 2. Onder voorbehoud van de specifieke bepalingen bedoeld in dit § 2. Sous réserve des dispositions spécifiques prévues par ce chapitre
hoofdstuk V is deze bedrijfsinterne opleidingsregeling onderworpen V, ce régime de formation interne en entreprise est soumis aux mêmes
aan dezelfde regels die van toepassing zijn op het stelsel weekdagop- règles qui s’appliquent au régime des formations en semaine organisé
leiding georganiseerd door hoofdstuk II van deze titel. par le chapitre II de ce titre.
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-225eeb09565a2072d7342629 (cited by lk-09753673-97e8-42d0-9b61-b2e2c6b43fb3)

```text
Art. 45. Dit begeleidingstraject is, met instemming van de partijen, Art. 45. Ce trajet d’accompagnement est applicable, moyennant
van toepassing op de werkgevers bedoeld bij artikel 1 en op de accord des parties, aux employeurs visés à l’article 1er et aux ouvriers
arbeiders die bij het bedrijf komen werken of die, op verzoek van de qui intègrent l’entreprise ou qui, à la demande de l’employeur,
werkgever, van beroep veranderen of van wie het beroep evolueert of changent de métier ou dont le métier évolue ou qui souhaitent évoluer
die wensen door te groeien naar een betere beheersing van hun beroep. vers une plus grande maîtrise de leur métier.
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-27f17a0535e285b81ca0c163 (context by lk-09753673-97e8-42d0-9b61-b2e2c6b43fb3, lk-47888a71-8740-498c-8e8b-e25fb4cfd131)

```text
Art. 46. § 1. Het begeleidingstraject is van toepassing voor een Art. 46. § 1er. Le trajet d’accompagnement se déroule sur une durée
periode van 12 maanden die aanvangt bij de datum van het afsluiten de 12 mois qui prend cours à la date de la conclusion de l’annexe au
van de bijlage bij de door artikel 49 van deze overeenkomst bedoelde contrat de travail visée à l’article 49 de cette convention.
arbeidsovereenkomst.
```

### pc124-cao-2023-06-26-training-employment p-f573d1c050b8c169596ca4b0 (cited by lk-19cc09b7-12ff-4a99-83c2-ef6017fb68c6, lk-a9fad893-c801-4aa7-bff6-4594d3333a84)

```text
§ 2. Het Beheerscomité bedoeld in artikel 23 van de § 2. Le Comité de gestion prévu à l'article 23 des
statuten van Constructiv bepaalt de regels voor de statuts de Constructiv détermine les modalités
indiening van de aanvraag van de premie evenals d'introduction de la demande de prime ainsi que
de eventueel bij deze aanvraag te voegen les éventuels documents à joindre à cette
documenten. demande.
Hoofdstuk 4. Avond- of Chapitre 4. Les formations du soir
zaterdagopleidingen ou du samedi
```

### pc124-cao-2023-06-26-training-employment p-8ea5d14514e0f96309eba9e5 (cited by lk-19cc09b7-12ff-4a99-83c2-ef6017fb68c6, lk-a9fad893-c801-4aa7-bff6-4594d3333a84)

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

### pc124-training-premium-cao-binding-2023-12-14 p-55bb2cd52d396699ff797b55 (cited by lk-19cc09b7-12ff-4a99-83c2-ef6017fb68c6)

```text
Art. 5. Onder "zaterdagopleiding en avondopleiding" verstaat men : de vervolmakingsopleidingenbouw die op zaterdag of 's avonds door de VDAB, Bruxelles-Formation, de FOREm of het Arbeitsamt in samenwerking met Constructiv, of door opleidingscentra erkend door Constructiv, worden verstrekt aan bouwvakarbeiders die worden tewerkgesteld in de in artikel 1 bedoelde ondernemingen.
De bij lid 1 bedoelde vervolmakingsopleidingen moeten betrekking hebben op de activiteiten die de betrokken arbeiders uitoefenen of die ze zouden kunnen uitoefenen in de onderneming die hen te werk stelt.
```

### pc124-training-premium-cao-binding-2023-12-14 p-798a477705ee09ed621586b4 (cited by lk-19cc09b7-12ff-4a99-83c2-ef6017fb68c6)

```text
Art. 6. Constructiv kent aan bouwvakarbeiders, die op vraag van de werkgever een in artikel 5 bedoelde zaterdagopleiding volledig hebben gevolgd en gunstig hebben beëindigd, een opleidingspremie voor zaterdagopleiding toe van 55 EUR per opleidingsdag van minimum 8 uur.
Deze premie wordt toegekend voor alle aanwezigheden op de gunstig beëindigde opleidingsmodule- zaterdagopleiding.
```

### pc124-training-premium-cao-binding-2023-12-14 p-ef6b54c118ec5f05a4598ac0 (cited by lk-19cc09b7-12ff-4a99-83c2-ef6017fb68c6)

```text
Art. 7. Constructiv kent aan bouwvakarbeiders, die een in artikel 5 bedoelde avondopleiding volledig hebben gevolgd en gunstig hebben beëindigd, een opleidingspremie voor avondopleiding toe van 10 EUR per effectief gevolgde uur per opleidingsavond van minimum 4 uur.
Deze premie wordt toegekend voor alle aanwezigheden op de gunstig beëindigde opleidingsmodule-avondopleiding.
Het maximumbedrag van deze opleidingspremie voor avondopleiding wordt tot maximum 300 EUR per schooljaar beperkt.
```

### pc124-training-premium-cao-binding-2023-12-14 p-a0f74cf0283f9d68117fe28e (context by lk-19cc09b7-12ff-4a99-83c2-ef6017fb68c6)

```text
Art. 8. De opleidingspremie voor zaterdagopleiding en de opleidingspremie voor avondopleiding worden onmiddellijk uitbetaald na het gunstig beëindigen van het volledige opleidingspakket aan de bouwvakarbeiders, bedoeld in de artikelen 6 en 7.
Het Beheerscomité bedoeld in artikel 23 van de statuten van Constructiv bepaalt de regels voor de indiening van de aanvraag van de premie evenals de eventueel bij deze aanvraag te voegen documenten.
```

### pc124-application-procedures-binding-royal-decree-2024-01-24 p-385b4494d0457631564dbecd (context by lk-19cc09b7-12ff-4a99-83c2-ef6017fb68c6, lk-2ddce50b-e64a-4b69-b877-cfe99d5a6998, lk-47888a71-8740-498c-8e8b-e25fb4cfd131, lk-52e05ac6-9365-4576-908b-53c657fbc87d, lk-6453bebd-f0ea-4ab2-8872-f51bf7e30a8f)

```text
Art. 2. Deze overeenkomst is gesloten overeenkomstig artikel 35 van de collectieve arbeidsovereenkomst van 26 juni 2023 - Organisatie van opleidings- en tewerkstellingsstelsels, hierna "kader-collectieve arbeidsovereenkomst" genoemd.
```

### pc124-application-procedures-binding-royal-decree-2024-01-24 p-c8ccfe5b0b4e74025bfd196d (cited by lk-19cc09b7-12ff-4a99-83c2-ef6017fb68c6, lk-2ddce50b-e64a-4b69-b877-cfe99d5a6998, lk-47888a71-8740-498c-8e8b-e25fb4cfd131, lk-52e05ac6-9365-4576-908b-53c657fbc87d, lk-6453bebd-f0ea-4ab2-8872-f51bf7e30a8f)

```text
Art. 3. Deze overeenkomst bepaalt de toepassingsprocedure en de toegangsvoorwaarden tot de opleidingsregelingen die door titel III van de kader-collectieve arbeidsovereenkomst worden vastgesteld.
Afdeling 1. - Toepassingsregeling van de stelsels
Onderafdeling 1. - Informatie en raadpleging van de werknemers
```

### pc124-application-procedures-binding-royal-decree-2024-01-24 p-400a9c1a7a2b5ed81e1323c1 (cited by lk-19cc09b7-12ff-4a99-83c2-ef6017fb68c6, lk-2ddce50b-e64a-4b69-b877-cfe99d5a6998, lk-47888a71-8740-498c-8e8b-e25fb4cfd131, lk-52e05ac6-9365-4576-908b-53c657fbc87d, lk-6453bebd-f0ea-4ab2-8872-f51bf7e30a8f)

```text
Art. 4. De werkgever informeert en raadpleegt, vóór het opstarten van de bij artikel 3 bepaalde toetredingsprocedure, de vakbondsafvaardiging van de onderneming of bij ontstentenis, de arbeiders.
De informatie en raadpleging hebben betrekking op de toepassing van de regeling in de onderneming.
```

### pc124-application-procedures-binding-royal-decree-2024-01-24 p-60d9c6b3851a9e6cbe9f204d (context by lk-19cc09b7-12ff-4a99-83c2-ef6017fb68c6, lk-2ddce50b-e64a-4b69-b877-cfe99d5a6998, lk-47888a71-8740-498c-8e8b-e25fb4cfd131, lk-52e05ac6-9365-4576-908b-53c657fbc87d, lk-6453bebd-f0ea-4ab2-8872-f51bf7e30a8f)

```text
Art. 8. Deze onderafdeling bepaalt de voorwaarden en toepassingsregels van de toetredingsprocedure tot de opleidingsstelsels voor de werknemers.
```

### pc124-application-procedures-binding-royal-decree-2024-01-24 p-58d1ce2ea42dcb4490c3861e (cited by lk-19cc09b7-12ff-4a99-83c2-ef6017fb68c6, lk-2ddce50b-e64a-4b69-b877-cfe99d5a6998, lk-47888a71-8740-498c-8e8b-e25fb4cfd131, lk-52e05ac6-9365-4576-908b-53c657fbc87d, lk-6453bebd-f0ea-4ab2-8872-f51bf7e30a8f)

```text
Art. 9. De regelingen voor de opleiding van werknemers gelden niet voor de ondernemingen waarvan de werkgever schulden heeft bij Constructiv, met inbegrip van de toepassing van het stelsel van de getrouwheids- en weerverletzegels.
```

### pc124-application-procedures-binding-royal-decree-2024-01-24 p-fe8675391cf65cb89e366f20 (context by lk-19cc09b7-12ff-4a99-83c2-ef6017fb68c6, lk-2ddce50b-e64a-4b69-b877-cfe99d5a6998, lk-47888a71-8740-498c-8e8b-e25fb4cfd131, lk-52e05ac6-9365-4576-908b-53c657fbc87d, lk-6453bebd-f0ea-4ab2-8872-f51bf7e30a8f)

```text
Art. 10. § 1. Het bij artikel 7 bedoelde ontwerp is slechts ontvankelijk voor zover de geplande opleiding behoort tot de door Constructiv in toepassing van artikel 20 van de kaderovereenkomst erkende opleidingsmodules.
```

### pc124-application-procedures-binding-royal-decree-2024-01-24 p-1269611852325819ceea8303 (context by lk-19cc09b7-12ff-4a99-83c2-ef6017fb68c6, lk-2ddce50b-e64a-4b69-b877-cfe99d5a6998, lk-47888a71-8740-498c-8e8b-e25fb4cfd131, lk-52e05ac6-9365-4576-908b-53c657fbc87d, lk-6453bebd-f0ea-4ab2-8872-f51bf7e30a8f)

```text
Art. 5. § 1. Het overleg met de vakbondsafvaardiging gebeurt op basis van een document met als titel "ontwerp van opleidingsplan".
Dit ontwerp vermeldt op zijn minst :
- de aard van de geplande opleidingsmodule(s);
- de categorieën en het aantal werknemers die betrokken zijn bij de toepassing van de modules;
- het aantal opleidingsuren per betrokken werknemer;
- de periode van het jaar waarin de toepassing van de opleidingsmodules worden gepland.
Na het overleg over het in lid 1 bedoelde ontwerp overhandigt de vakbondsafvaardiging aan de werkgever een document ter bevestiging ervan.
```

### pc124-application-procedures-binding-royal-decree-2024-01-24 p-243a79d72a2c0fd4edf1b3ea (context by lk-19cc09b7-12ff-4a99-83c2-ef6017fb68c6, lk-2ddce50b-e64a-4b69-b877-cfe99d5a6998, lk-47888a71-8740-498c-8e8b-e25fb4cfd131, lk-52e05ac6-9365-4576-908b-53c657fbc87d, lk-6453bebd-f0ea-4ab2-8872-f51bf7e30a8f)

```text
Art. 12. § 1. Wanneer de voorwaarden van de artikelen 9 en 10 zijn nagegaan, stellen Constructiv en de werkgever in onderling overleg het volgende vast :
- de in het kader van het ontwerp uit te werken opleidingsprogramma's;
- de categorieën en het aantal bij de uitvoering van het ontwerp betrokken arbeiders;
- de nauwkeurige toepassingsregelingen van de programma's, meer bepaald de duur en de plaats waar ze zullen worden verstrekt;
- de periode van het jaar waarin het ontwerp zal worden uitgevoerd.
```

### pc124-application-procedures-binding-royal-decree-2024-01-24 p-e709c231076a7f7fd7625014 (cited by lk-19cc09b7-12ff-4a99-83c2-ef6017fb68c6, lk-2ddce50b-e64a-4b69-b877-cfe99d5a6998, lk-47888a71-8740-498c-8e8b-e25fb4cfd131, lk-52e05ac6-9365-4576-908b-53c657fbc87d, lk-6453bebd-f0ea-4ab2-8872-f51bf7e30a8f)

```text
§ 2. Het in § 1 bedoelde akkoord leidt tot de afgifte aan de werkgever van een toegangsvisum tot het in het ontwerp vermelde opleidingsstelsel.
Constructiv stuurt een kopie van het toegangsvisum naar het opleidingscentrum dat betrokken is bij de uitvoering van het ontwerp.
```

### pc124-application-procedures-binding-royal-decree-2024-01-24 p-ee6e8f921b80fefa6af00ac1 (context by lk-19cc09b7-12ff-4a99-83c2-ef6017fb68c6, lk-2ddce50b-e64a-4b69-b877-cfe99d5a6998, lk-47888a71-8740-498c-8e8b-e25fb4cfd131, lk-52e05ac6-9365-4576-908b-53c657fbc87d, lk-6453bebd-f0ea-4ab2-8872-f51bf7e30a8f)

```text
§ 3. Het ontwerp moet worden uitgevoerd in de periode van een jaar die begint op 1 september en eindigt op 31 augustus van het kalenderjaar dat volgt op het jaar waarin het toegangsvisum werd toegekend aan de in artikel 1 van deze overeenkomst bedoelde werkgever.
Afdeling 2. - Slotbepaling
```

### pc124-application-procedures-binding-royal-decree-2024-01-24 p-37551fa2f9a84bf847f644e5 (context by lk-19cc09b7-12ff-4a99-83c2-ef6017fb68c6, lk-2ddce50b-e64a-4b69-b877-cfe99d5a6998, lk-47888a71-8740-498c-8e8b-e25fb4cfd131, lk-52e05ac6-9365-4576-908b-53c657fbc87d, lk-6453bebd-f0ea-4ab2-8872-f51bf7e30a8f)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 26 juni 2023, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de organisatie van de toepassingsprocedures voor de opleidings- en tewerkstellingsregelingen voor werknemers.
```

### pc124-application-procedures-binding-royal-decree-2024-01-24 p-a49691d7ce8cc181952aa8a8 (cited by lk-19cc09b7-12ff-4a99-83c2-ef6017fb68c6, lk-2ddce50b-e64a-4b69-b877-cfe99d5a6998, lk-47888a71-8740-498c-8e8b-e25fb4cfd131, lk-52e05ac6-9365-4576-908b-53c657fbc87d, lk-6453bebd-f0ea-4ab2-8872-f51bf7e30a8f)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 24 januari 2024.
FILIP
Van Koningswege :
De Minister van Werk,
P.-Y. DERMAGNE
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Paritair Comité voor het bouwbedrijf
Collectieve arbeidsovereenkomst van 26 juni 2023
Organisatie van de toepassingsprocedures voor de opleidings- en tewerkstellingsregelingen voor werknemers (Overeenkomst geregistreerd op 21 augustus 2023 onder het nummer 181722/CO/124)
```

### pc124-application-procedures-binding-royal-decree-2024-01-24 p-39bc7ad4f5920744783becdd (context by lk-19cc09b7-12ff-4a99-83c2-ef6017fb68c6, lk-2ddce50b-e64a-4b69-b877-cfe99d5a6998, lk-47888a71-8740-498c-8e8b-e25fb4cfd131, lk-52e05ac6-9365-4576-908b-53c657fbc87d, lk-6453bebd-f0ea-4ab2-8872-f51bf7e30a8f)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers van de ondernemingen die onder het Paritair Comité voor het bouwbedrijf ressorteren en op de arbeiders die zij tewerkstellen.
In deze collectieve arbeidsovereenkomst verstaat men onder :
- "arbeiders" : de arbeiders en arbeidsters;
- "Constructiv" : het fonds voor bestaanszekerheid opgericht voor de sector van het bouwbedrijf (PC 124).
```

### pc124-training-extension-cao-2026-02-05-binding-2026-08-27 p-81ec09d443a3866e58ab615e (context by lk-19cc09b7-12ff-4a99-83c2-ef6017fb68c6, lk-2ddce50b-e64a-4b69-b877-cfe99d5a6998, lk-47888a71-8740-498c-8e8b-e25fb4cfd131, lk-52e05ac6-9365-4576-908b-53c657fbc87d, lk-6453bebd-f0ea-4ab2-8872-f51bf7e30a8f)

```text
Art. 6. In de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de toekenning van een opleidingspremie (registratienummer : 181720/CO/124), waarvan de geldigheidsduur werd verlengd door de collectieve arbeidsovereenkomsten van 3 juli 2025 en 11 december 2025 (registratienummers : 194542/CO/124 en 197114/CO/124), wordt artikel 13 vervangen door de volgende bepaling :
"Art. 13. Deze collectieve arbeidsovereenkomst wordt gesloten voor een bepaalde duur. Zij treedt in werking op 1 januari 2023 en verstrijkt op 31 december 2026.".
```

### pc124-training-extension-cao-2026-02-05-binding-2026-08-27 p-0d0a0d57fe4f76e82cb9cd46 (cited by lk-19cc09b7-12ff-4a99-83c2-ef6017fb68c6, lk-2ddce50b-e64a-4b69-b877-cfe99d5a6998, lk-47888a71-8740-498c-8e8b-e25fb4cfd131, lk-52e05ac6-9365-4576-908b-53c657fbc87d, lk-6453bebd-f0ea-4ab2-8872-f51bf7e30a8f)

```text
Art. 7. In de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de organisatie van de toepassingsprocedures voor de opleidings- en tewerkstellingsregelingen voor werknemers (registratienummer : 181722/CO/124), waarvan de geldigheidsduur werd verlengd door de collectieve arbeidsovereenkomsten van 3 juli 2025 en 11 december 2025 (registratienummers : 194542/CO/124 en 197114/CO/124), wordt artikel 13 vervangen door de volgende bepaling :
"Art. 13. Deze collectieve arbeidsovereenkomst wordt gesloten voor een bepaalde duur. Zij treedt in werking op 1 januari 2023 en verstrijkt op 31 december 2026.".
```

### pc124-training-extension-cao-2026-02-05-binding-2026-08-27 p-17033e0032462715d4293e1c (context by lk-19cc09b7-12ff-4a99-83c2-ef6017fb68c6, lk-2ddce50b-e64a-4b69-b877-cfe99d5a6998, lk-47888a71-8740-498c-8e8b-e25fb4cfd131, lk-52e05ac6-9365-4576-908b-53c657fbc87d, lk-6453bebd-f0ea-4ab2-8872-f51bf7e30a8f)

```text
Art. 8. In de collectieve arbeidsovereenkomst van 17 november 2022 betreffende de uitvoering van hoofdstuk 9 - Opleidingsplannen van de wet van 3 oktober 2022 houdende diverse arbeidsbepalingen (registratienummer : 176761/CO/124), zoals gewijzigd en verlengd bij de collectieve arbeidsovereenkomsten van 26 juni 2023, van 3 juli 2025 en 11 december 2025 (registratienummers : 181721/CO/124, 194542/CO/124 en 197114/CO/124), wordt artikel 8 vervangen door de volgende bepaling :
"Art. 8. Deze collectieve arbeidsovereenkomst wordt gesloten voor een bepaalde duur. Zij treedt in werking op 1 november 2022 en verstrijkt op 31 december 2026.".
HOOFDSTUK III. - Verlenging van de collectieve arbeidsovereenkomst betreffende de organisatie van het sectoraal outplacement
```

### pc124-training-premium-cao-binding-2023-12-14 p-2ac748f2e18e1238fb1164ec (context by lk-19cc09b7-12ff-4a99-83c2-ef6017fb68c6)

```text
Art. 4. Constructiv kent de premie voor de basisopleiding toe wanneer aan al de volgende voorwaarden wordt voldaan :
- de aanvrager heeft met succes een basisopleiding gevolgd van minimum 200 uur;
- de aanvrager van de premie bewijst een minimale tewerkstellingsduur van 3 maanden tijdens de 18 maanden die volgen op het einde van de opleiding in dienst van één of meer werkgevers bedoeld in artikel 1 van deze overeenkomst;
- de aanvrager van de premie bewijst dat hij een opleiding veiligheid heeft gevolgd.
Afdeling 2. - Opleidingspremie voor zaterdagopleiding
en opleidingspremie voor avondopleiding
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

### pc124-cao-2023-06-26-training-employment p-a3f45edcd44a48d541398ef0 (context by lk-37d86984-9c5d-49f4-96f7-635737d0743f, lk-ab74e578-43fc-44f6-b51e-9255bb0d2cf7)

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

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-101a6f0f9971eed3a6798c37 (context by lk-47888a71-8740-498c-8e8b-e25fb4cfd131, lk-7e43de17-2561-432b-b438-a77f016a5a3d)

```text
Art. 27. Onder ″digitale opleiding″ in de zin van deze collectieve Art. 27. Par ″formation digitale″ au sens de cette convention collec-
arbeidsovereenkomst wordt verstaan : de gehele of gedeeltelijke oplei- tive de travail, on entend : tout ou partie d’une formation en lien avec
ding in verband met de uitoefening van het beroep of op het gebied van l’exercice de la profession ou en matière de sécurité destinée aux
de veiligheid die bestemd is voor de arbeiders van de in artikel 1 van ouvriers des entreprises visées à l’article 1er de cette convention, qui
deze overeenkomst bedoelde ondernemingen, die gebaseerd is op het repose sur l’utilisation d’outils digitaux et qui permet aux apprenants
gebruik van digitale hulpmiddelen en die de lerenden in staat stelt om de se former autrement, tant en présentiel qu’en distanciel.
op een andere manier, zowel in een opleidingscentrum als van thuis uit,
een opleiding te volgen.
Deze kan door de arbeider worden gevolgd in een opleidingscen- Elle peut être suivie par l’ouvrier dans un centre de formation
trum dat voldoet aan de voorwaarden van deze collectieve arbeids- répondant aux conditions fixées dans cette convention collective ou
overeenkomst of in de lokalen van de onderneming. Om de kwaliteit dans les locaux de l’entreprise. Afin d’assurer une formation de qualité,
van de opleiding te vrijwaren, mag het aantal deelnemers niet meer dan le nombre de participants ne peut dépasser 20 personnes.
20 bedragen.
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-b6a5006d5137750518cb2fed (cited by lk-47888a71-8740-498c-8e8b-e25fb4cfd131, lk-7e43de17-2561-432b-b438-a77f016a5a3d)

```text
Art. 28. In afwijking van artikel 20, § 2, bedraagt de minimale Art. 28. Par dérogation à l’article 20, § 2, une formation digitale a
duurtijd van een digitale opleiding 2 uur. une durée minimale de 2 heures.
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-03540fbb988bd915c5b46c16 (context by lk-47888a71-8740-498c-8e8b-e25fb4cfd131, lk-7e43de17-2561-432b-b438-a77f016a5a3d)

```text
Art. 29. Een digitale opleiding komt slechts voor sectorale onder- Art. 29. Pour qu’une formation digitale ouvre le droit à une
steuning in aanmerking indien zij wordt verstrekt door een centrum dat intervention sectorielle, elle doit être assurée par un centre qui dispose
beschikt over een structurele sectorale erkenning in de zin van artikel d’un agrément sectoriel structurel au sens de l’article 40, § 1er.
40, § 1.
Het opleidingscentrum beschikt over de nodige digitale technische Le centre de formation dispose de l’équipement technique digital
apparatuur. Deze apparatuur voldoet aan de kwaliteitseisen van approprié. Cet équipement répond aux exigences de qualité requises
Constructiv. Het beschikt ook over opleidingsfaciliteiten die voldoen par Constructiv. Il dispose également de lieux de formation adaptés aux
aan de kwaliteitseisen voor digitale opleiding. exigences de qualité d’une formation digitale.
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-54eb837eaaf80b6d386718f9 (cited by lk-47888a71-8740-498c-8e8b-e25fb4cfd131, lk-7e43de17-2561-432b-b438-a77f016a5a3d)

```text
§ 2. Alleen de digitale opleidingen die aan de voorwaarden van dit § 2. Seules les formations digitales qui répondent aux conditions
hoofdstuk voldoen, kunnen, in voorkomend geval, in aanmerking fixées par ce chapitre peuvent bénéficier, selon le cas, des interventions
komen voor de sectorale tegemoetkomingen waarin de artikelen 38 en sectorielles prévues par les articles 38 et 39.
39 voorzien.
Afdeling 4. — Specifieke bepalingen voor korte opleidingen Section 4. — Dispositions spécifiques aux formations courtes
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-d0fd6d3196e34533e1e4ab5b (cited by lk-47888a71-8740-498c-8e8b-e25fb4cfd131, lk-7e43de17-2561-432b-b438-a77f016a5a3d)

```text
Art. 34. § 1. In afwijking van artikel 20, § 2 van deze overeenkomst Art. 34. § 1er. Par dérogation à l’article 20, § 2 de cette convention, la
bedraagt de minimale duur van een opleiding die wegens specifieke durée minimale des formations qui ne peuvent être dispensées en un
omstandigheden niet op één dag kan worden gegeven 8 uur. De jour en raison de circonstances spécifiques est de 8 heures. La durée
minimale duur van elk onderdeel van deze opleiding is 2 uur. Het minimale de chaque partie de cette formation est de 2 heures. Le comité
beheerscomité bedoeld in artikel 23 van de statuten van Constructiv de gestion prévu à l’article 23 des statuts de Constructiv élabore les
werkt de praktische modaliteiten uit om de korte opleidingen te modalités pratiques pour faciliter ces formations courtes.
faciliteren.
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-352a68c647798e29379fe327 (context by lk-47888a71-8740-498c-8e8b-e25fb4cfd131)

```text
§ 2. Alleen korte opleidingen die aan de in dit hoofdstuk vastgestelde § 2. Seules les formations courtes qui répondent aux conditions fixées
voorwaarden voldoen, komen in voorkomend geval in aanmerking par ce chapitre peuvent bénéficier, selon le cas, des interventions
voor de in de artikelen 38 en 39 bedoelde sectorale steun. sectorielles prévues par les articles 38 et 39.
Afdeling 5. — Procedureregels Section 5. — Règles de procédure
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-8dc7efbd78aa2443c001b401 (cited by lk-47888a71-8740-498c-8e8b-e25fb4cfd131)

```text
§ 2. Bij afwijking op artikel 20, § 2 wordt het aantal opleidingsuren in § 2. Par dérogation à l’article 20, § 2, le nombre d’heures de formation
de onderneming bepaald in het opleidingsprogramma bedoeld bij en entreprise est déterminé dans le programme de formation visé à
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-553e2c99329349a8bd0e8ad5 (context by lk-47888a71-8740-498c-8e8b-e25fb4cfd131)

```text
artikel 53. Dit aantal moet een minimum van 80 uur bereiken over de l’article 53. Ce nombre doit atteindre un minimum de 80 heures sur la
duur bedoeld bij § 1 als de opleiding wordt gegeven door een durée prévue au § 1er lorsque la formation est assurée par un
meester-mentor in het kader van een begeleidingstraject georganiseerd maître-mentor dans le cadre d’un trajet d’accompagnement organisé
overeenkomstig de bepalingen van dit hoofdstuk V. conformément aux dispositions de ce chapitre V.
BELGISCH STAATSBLAD — 27.08.2024 — MONITEUR BELGE 98585
Afdeling 2. — De meester-mentor Section 2. — Le maître-mentor
er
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

### pc124-cao-2023-06-26-training-employment p-8501b18fc85e347f45b1ed25 (cited by lk-6453bebd-f0ea-4ab2-8872-f51bf7e30a8f, lk-a9fad893-c801-4aa7-bff6-4594d3333a84)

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

### pc124-cao-2023-06-26-training-employment p-a4ed2c1628ee403dc0ba43cb (cited by lk-6453bebd-f0ea-4ab2-8872-f51bf7e30a8f, lk-a9fad893-c801-4aa7-bff6-4594d3333a84)

```text
Artikel 42. § 1. Constructiv kent aan Article 42. § 1er. Constructiv octroie aux ouvriers
bouwvakarbeiders, die op vraag van de werkgever, de la construction qui, à la demande de
Organisatie opleidings/tewerkstellingsstelsels - CAO - 26/06/2023 - CCT - Organisation régimes formation/emploi - 16
een winteropleiding volledig hebben gevolgd en l'employeur, ont suivi intégralement et avec fruit
gunstig hebben beëindigd, een opleidingspremie une formation hivernale une prime à la formation
toe van € 55,00 per opleidingsdag van minimaal de 55,00 € par journée de formation de 8 heures
8 uur. au minimum.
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

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-709fa3f47b7ece314f205201 (cited by lk-7e43de17-2561-432b-b438-a77f016a5a3d)

```text
Art. 30. § 1. Het opleidingscentrum geeft de deelnemers een voor- Art. 30. § 1er. Le centre de formation fournit aux participants une
afgaande (korte) opleiding over het gebruik van het digitale platform (brève) formation préalable sur l’utilisation de la plateforme digitale
tijdens de opleiding en verzekert zich ervan dat alle deelnemers over durant la formation et s’assure que tous les participants disposent des
voldoende technische voorkennis beschikken om te kunnen deelnemen prérequis techniques suffisants pour participer à la formation.
aan de opleiding.
Het opleidingscentrum communiceert duidelijk hoe het ondersteu- Le centre de formation communique de façon claire la manière dont
nende materiaal voor de opleiding aan de cursisten ter beschikking le matériel de support didactique est mis à disposition des participants.
wordt gesteld.
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-93566fb84425acae5fa29a90 (context by lk-7e43de17-2561-432b-b438-a77f016a5a3d)

```text
§ 2. Het opleidingscentrum moet ervoor zorgen dat de lesgever over § 2. Le centre de formation s’assure que le formateur dispose des
de nodige competenties beschikt met betrekking tot de opleidingsin- compétences nécessaires relatives au contenu de la formation ainsi que
houd en met betrekking tot de noodzakelijke pedagogische vaardig- des aptitudes pédagogiques nécessaires. Ces aptitudes pédagogiques
heden. Deze pedagogische vaardigheden zullen worden afgestemd op seront adaptées à la nature digitale de la formation.
de digitale aard van de opleiding.
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-a293f9acda9197bb3b30bd5a (cited by lk-7e43de17-2561-432b-b438-a77f016a5a3d)

```text
§ 3. Het opleidingscentrum controleert de interactie tussen de § 3. Le centre de formation vérifie l’interaction entre le formateur et
lesgever en de cursisten. Ook wordt gecontroleerd of de lesgever hier les participants. Il vérifie également que le formateur y accorde une
tijdens de opleiding bijzondere aandacht aan besteedt. attention particulière durant la session de formation.
98582 BELGISCH STAATSBLAD — 27.08.2024 — MONITEUR BELGE
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-ec7fecd9a989c88978e32fe3 (cited by lk-7e43de17-2561-432b-b438-a77f016a5a3d)

```text
Art. 31. In afwijking van artikel 36 wordt de attestatie van de Art. 31. Par dérogation à l’article 36, l’attestation de la présence des
aanwezigheid van de cursisten verricht door middel van de op participants se fait au moyen du module de gestion développé au
sectoraal niveau ontwikkelde beheermodule Checkin@Learning. niveau sectoriel Checkin@Learning.
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-34f43d37d392bd1a5ec3bc2e (context by lk-7e43de17-2561-432b-b438-a77f016a5a3d)

```text
Art. 32. De digitale opleidingsmodules moeten door Constructiv Art. 32. Les modules de formations digitales devront être reconnus
worden erkend. Daartoe gaat Constructiv na of het opleidingscentrum par Constructiv. A cette fin, les services de Constructiv vérifient que le
voldoet aan de verschillende voorwaarden van deze collectieve arbeids- centre de formation satisfait aux différentes conditions fixées dans cette
overeenkomst en aan de andere kwaliteitseisen die in deze afdeling zijn convention collective de travail ainsi qu’aux autres exigences de qualité
vastgesteld. requises dans le cadre de cette section.
In zijn opleidingsaanbod voor de in artikel 1 van deze collectieve Dans son offre de formations à destination des entreprises visées à
arbeidsovereenkomst bedoelde ondernemingen vermeldt het opleidings- l’article 1er de cette convention collective de travail, le centre de
centrum dat de door hem georganiseerde digitale opleidingen erkend formation mentionne que les formations digitales qu’il organise sont
zijn door Constructiv. reconnues par Constructiv.
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-bb68634e9237c521ccc2bede (context by lk-7e43de17-2561-432b-b438-a77f016a5a3d)

```text
Art. 33. § 1. De kosten van de opleiding vallen ten laste van de Art. 33. § 1er. Le coût de la formation est à charge de l’entreprise.
onderneming.
Overeenkomstig artikel 37 heeft de arbeider recht op zijn normale Conformément à l’article 37, l’ouvrier a droit à sa rémunération
loon ten laste van de werkgever voor de uren die hij aan digitale normale à charge de l’employeur pour les heures de formation digitale.
opleiding besteedt.
```

### pc124-cao-2023-06-26-training-employment p-25e088715bef206eaaddba10 (context by lk-7e43de17-2561-432b-b438-a77f016a5a3d)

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

### pc124-cao-2023-06-26-training-employment p-e87364401f58e911993b397b (cited by lk-7e43de17-2561-432b-b438-a77f016a5a3d)

```text
centrum als van thuis uit, een opleiding te volgen.
Deze kan door de arbeider worden gevolgd in een Elle peut être suivie par l'ouvrier dans un centre de
opleidingscentrum dat voldoet aan de voorwaarden formation répondant aux conditions fixées dans
van deze collectieve arbeidsovereenkomst of in de cette convention collective ou dans les locaux de
lokalen van de onderneming. Om de kwaliteit van l'entreprise. Afin d'assurer une formation de
de opleiding te vrijwaren, mag het aantal qualité, le nombre de participants ne peut
deelnemers niet meer dan 20 bedragen. dépasser 20 personnes.
```

### pc124-cao-2019-09-30-travel p-5745ea50a274910ddb0803a2 (context by lk-9292201f-6ad0-475f-b1c2-eee0cf0b99a3, lk-940116fc-c2fe-44fd-b947-c654e43af560, lk-c065dfa8-d7d3-4033-aba4-daff86430744, lk-ce83c28d-5293-42c2-acc3-f4278fcfb23c)

```text
Article 12.
```

### pc124-cao-2019-09-30-travel p-3fd7ab4fee623bcf7bf369cd (cited by lk-9292201f-6ad0-475f-b1c2-eee0cf0b99a3, lk-940116fc-c2fe-44fd-b947-c654e43af560, lk-c065dfa8-d7d3-4033-aba4-daff86430744, lk-ce83c28d-5293-42c2-acc3-f4278fcfb23c)

```text
Artikel 12. Deze cao treedt in werking op 1 §1er Cette CCT entre en vigueur le t= décembre
december 2019 en wordt gesloten voor 2019 et est conclue pour une durée indéterminée,
onbepaalde duur, met dien verstande dat deze ten étant entendu qu'elle peut être modifiée à tout
allen tijde kan worden aangepast aan de moment pour tenir compte des dispositions
bepalingen van andere cao's gesloten in het d'autres CCT conclues au sein de la Commission
Paritair Comité voor het Bouwbedrijf. paritaire de la construction. .
Zij kan door één der partijen worden opgezegd met Elle peut être dénoncée par chaque partie
in achtneming van een opzeggingstermijn van zes signataire, moyennant un préavis de six mois. La
maanden. De opzegging wordt betekend bij dénonciation doit être signifiée par lettre
aangetekend schrijven, gericht aan de Voorzitter recommandée au Président de la Commission
van het Paritair Comité voor het Bouwbedrijf. paritaire.
```

### pc124-cao-2019-09-30-travel p-5324fda7d3e7536fdc511653 (cited by lk-9292201f-6ad0-475f-b1c2-eee0cf0b99a3, lk-940116fc-c2fe-44fd-b947-c654e43af560, lk-c065dfa8-d7d3-4033-aba4-daff86430744, lk-ce83c28d-5293-42c2-acc3-f4278fcfb23c)

```text
§2. Deze cao vervangt de cao van 12 juni 2014 §2. La présente convention collective de travail
betreffende de tegemoetkoming in de reiskosten remplace la CCT du 12 juin 2014 relative aux
(registratienummer 123377IC0/1240000) interventions dans les frais de déplacement
(numéro d'enregistrement: 123377ICOI 1240000).
```

### pc124-cao-2019-09-30-travel p-6e8c6c669f9a0f79208290ac (cited by lk-9292201f-6ad0-475f-b1c2-eee0cf0b99a3)

```text
§3. In afwijking van §1 hebben de bepalingen van §3. Par dérogation au 1er alinéa, les dispositions
artikelen 1 en 10 uitwerking vanaf 1 januari 2019 des articles 1 et 10 produisent leur effets à partir du
en worden gesloten voor dezelfde 1er janvier 2019 et sont conclues pour la même
geldigheidsduur en onder dezelfde voorwaarde
durée de validité et à la même condition qu'au §1er
als deze bepaald in §1.
```

### pc124-cao-2019-09-30-travel p-3c723f2d0ab71b83977b92d4 (context by lk-9292201f-6ad0-475f-b1c2-eee0cf0b99a3)

```text
§4. In afwijking van §1 heeft de bepaling van artikel §4. Par dérogation au 1er alinéa, la disposition de
5, §5, slechts uitwerking op het ogenblik van de l'article 5, § 5, ne prend effet qu'à l'entrée en
inwerkingtreding van het koninklijk besluit waarbij vigueur de l'arrêté royal par lequel la limite de
het grensbedrag van de mobiliteitsvergoeding,
l'allocation de mobilité prévue par l'AR du 28
bepaald in het KB van 28 november 1969 tot
uitvoering van de wet van 27 juni 1969 tot novembre 1969 pris en exécution de la loi du 27
herziening van de besluitwet van 28 december juin 1969 révisant l'arrêté-loi du 28 décembre 1944
Tegemoetkoming in de reiskosten - CAO - 30/09/2019 - CCT -Intervention dans les frais de déplacement - 6
1944 betreffende de maatschappelijke zekerheid concernant la sécurité sociale des travailleurs, est
der arbeiders, minimaal wordt verhoogd tot € portée au minimum à 0,1579 euro.
0,1579.
Jusqu'à l'entrée en vigueur de l'arrêté royal par
Tot het ogenblik van de inwerkingtreding van het
koninklijk besluit waarbij het grensbedrag van de lequella limite de l'allocation de mobilité prévue par
mobiliteitsvergoeding, bepaald in het KB van 28 l'AR du 28 novembre 1969 portant exécution de la
november 1969 tot uitvoering van de wet van 27 loi du 27 juin 1969 révisant l'arrêté-loi du 28
juni 1969 tot herziening van de besluitwet van 28 décembre 1944 concernant la sécurité sociale des
december 1944 betreffende de maatschappelijke travailleurs, est portée au minimum à 0,1579 euro,
zekerheid der arbeiders, minimaal wordt verhoogd les dispositions suivantes restent d'application:
```

### pc124-travel-cao-2019-binding-2020-09-06 p-b2e31b08ac953248532881dc (cited by lk-9292201f-6ad0-475f-b1c2-eee0cf0b99a3, lk-940116fc-c2fe-44fd-b947-c654e43af560, lk-c065dfa8-d7d3-4033-aba4-daff86430744, lk-ce83c28d-5293-42c2-acc3-f4278fcfb23c)

```text
NL
FR
DE
Andere informatie en diensten van de overheid: www.belgium.be
Menu
Belgisch Staatsblad
Bijlage van de
Rechtspersonen
Justel
databank
FAQ
Home
Belgisch Staatsblad
Inhoudstafel van 7 oktober 2020
Numac : 2020042670
2020042670
```

### pc124-travel-cao-2019-binding-2020-09-06 p-2ea7b7bdf00ece43f5a51340 (cited by lk-9292201f-6ad0-475f-b1c2-eee0cf0b99a3, lk-940116fc-c2fe-44fd-b947-c654e43af560, lk-c065dfa8-d7d3-4033-aba4-daff86430744, lk-ce83c28d-5293-42c2-acc3-f4278fcfb23c)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
6 SEPTEMBER 2020. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 30 september 2019, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de tegemoetkoming in de reiskosten (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-travel-cao-2019-binding-2020-09-06 p-a53255fc3d1bd0c39471a5c5 (cited by lk-9292201f-6ad0-475f-b1c2-eee0cf0b99a3, lk-940116fc-c2fe-44fd-b947-c654e43af560, lk-c065dfa8-d7d3-4033-aba4-daff86430744, lk-ce83c28d-5293-42c2-acc3-f4278fcfb23c)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 30 september 2019, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de tegemoetkoming in de reiskosten.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-8f1e22026bff8b2811e48e85 (cited by lk-9292201f-6ad0-475f-b1c2-eee0cf0b99a3, lk-940116fc-c2fe-44fd-b947-c654e43af560, lk-c065dfa8-d7d3-4033-aba4-daff86430744, lk-ce83c28d-5293-42c2-acc3-f4278fcfb23c)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 6 september 2020.
FILIP
Van Koningswege :
De Minister van Werk,
N. MUYLLE
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Paritair Comité voor het bouwbedrijf
Collectieve arbeidsovereenkomst van 30 september 2019
Tegemoetkoming in de reiskosten
(Overeenkomst geregistreerd op 16 januari 2020 onder het nummer 156421/CO/124)
```

### pc124-travel-cao-2019-binding-2020-09-06 p-e039303bf87e4359f6a75525 (context by lk-9292201f-6ad0-475f-b1c2-eee0cf0b99a3, lk-940116fc-c2fe-44fd-b947-c654e43af560, lk-c065dfa8-d7d3-4033-aba4-daff86430744, lk-ce83c28d-5293-42c2-acc3-f4278fcfb23c)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers van de ondernemingen die onder het Paritair Comité voor het bouwbedrijf ressorteren en op de arbeiders die zij tewerkstellen.
Onder "arbeiders" verstaat men : de arbeiders en arbeidsters tewerkgesteld krachtens een arbeidsovereenkomst voor werklieden, bedoeld in artikel 2 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten.
De bepalingen van deze collectieve arbeidsovereenkomst betreffende de toekenning van een mobiliteitsvergoeding zijn eveneens van toepassing op de jongeren tewerkgesteld met een overeenkomst in een stelsel van duaal leren.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-49dfe9b21cff230147645817 (context by lk-9292201f-6ad0-475f-b1c2-eee0cf0b99a3, lk-940116fc-c2fe-44fd-b947-c654e43af560, lk-c065dfa8-d7d3-4033-aba4-daff86430744, lk-ce83c28d-5293-42c2-acc3-f4278fcfb23c)

```text
Art. 11. De ondernemingen werken op bedrijfsniveau een mobiliteitsplan uit in overleg met de syndicale delegatie en de werknemers.
De werkgever zal de principes opstellen voor het vervoer van de arbeiders naar de bouwplaatsen, waarbij zal rekening gehouden worden met volgende elementen : de plaats van de bouwplaats, de woonplaats van de arbeiders en de competenties nodig op de bouwplaats.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-f225974f6fee2172acb7043b (cited by lk-9292201f-6ad0-475f-b1c2-eee0cf0b99a3, lk-940116fc-c2fe-44fd-b947-c654e43af560, lk-c065dfa8-d7d3-4033-aba4-daff86430744, lk-ce83c28d-5293-42c2-acc3-f4278fcfb23c)

```text
Art. 12. § 1. Deze collectieve arbeidsovereenkomst treedt in werking op 1 december 2019 en wordt gesloten voor onbepaalde duur, met dien verstande dat deze ten allen tijde kan worden aangepast aan de bepalingen van andere collectieve arbeidsovereenkomsten gesloten in het Paritair Comité voor het bouwbedrijf.
Zij kan door één der ondertekenende partijen worden opgezegd met in achtneming van een opzeggingstermijn van zes maanden. De opzegging wordt betekend bij aangetekend schrijven, gericht aan de voorzitter van het Paritair Comité voor het bouwbedrijf.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-f0ca026f5264d89acb617943 (context by lk-9292201f-6ad0-475f-b1c2-eee0cf0b99a3, lk-940116fc-c2fe-44fd-b947-c654e43af560, lk-c065dfa8-d7d3-4033-aba4-daff86430744, lk-ce83c28d-5293-42c2-acc3-f4278fcfb23c)

```text
§ 2. Deze collectieve arbeidsovereenkomst vervangt de collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de tegemoetkoming in de reiskosten (registratienummer : 123377/CO/124).
```

### pc124-travel-cao-2019-binding-2020-09-06 p-5b840e083428d4c78d360f4c (cited by lk-9292201f-6ad0-475f-b1c2-eee0cf0b99a3)

```text
§ 3. In afwijking van § 1 hebben de bepalingen van artikelen 1 en 10 uitwerking vanaf 1 januari 2019 en worden gesloten voor dezelfde geldigheidsduur en onder dezelfde voorwaarde als deze bepaald in § 1.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-47a0d51bd5e07fe4c6e6d87e (cited by lk-9292201f-6ad0-475f-b1c2-eee0cf0b99a3)

```text
§ 4. In afwijking van § 1 heeft de bepaling van artikel 5, § 5 slechts uitwerking op het ogenblik van de inwerkingtreding van het koninklijk besluit waarbij het grensbedrag van de mobiliteitsvergoeding, bepaald in het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, minimaal wordt verhoogd tot 0,1579 EUR.
Tot het ogenblik van de inwerkingtreding van het koninklijk besluit waarbij het grensbedrag van de mobiliteitsvergoeding, bepaald in het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, minimaal wordt verhoogd tot 0,1579 EUR, blijven de volgende bepalingen van kracht :
1. De arbeider die personeel naar en van de werkplaats vervoert, buiten de werkuren met een voertuig ter beschikking gesteld door de werkgever, heeft, gelet op de afstanden die moeten worden afgelegd en de bijzondere onkosten eigen aan de werkgever, recht ten titel van forfaitaire compensatie op een gecorrigeerde mobiliteitsvergoeding. Deze is gelijk aan 0,1316 EUR per werkelijk afgelegde kilometer vanaf de eerste kilometer. Bestaande onkostenvergoedingen die minstens gelijkwaardig zijn blijven van kracht;
2. Indien de reistijd per rit de 2 uur overschrijdt, zijn er twee chauffeurs;
3. De chauffeur die in opdracht van de werkgever personeel naar de plaats van tewerkstelling vervoert en/of terug met een voertuig van de werkgever, ontvangt de mobiliteitsvergoeding "chauffeur" voor de volledige rit, dus ook voor het traject dat hij alleen rijdt.
Gezien om te worden gevoegd bij het koninklijk besluit van 6 september 2020.
De Minister van Werk,
N. MUYLLE
```

### collective-agreements-act-1968 p-a3ad05756a53178d34f9bc2b (context by lk-9292201f-6ad0-475f-b1c2-eee0cf0b99a3)

```text
Art. 18.[1 § 1. De overeenkomst, de toetreding van een organisatie of een werkgever tot de overeenkomst en de opzegging van een overeenkomst voor onbepaalde tijd of van een overeenkomst voor bepaalde tijd met verlengingsbeding, worden neergelegd bij de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg.
De neerlegging van een overeenkomst, toetreding of opzegging, op papier opgemaakt en ondertekend met de handgeschreven handtekening, moet gebeuren bij de Griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen, via post of aanbieding ter Griffie.
De neerlegging van een overeenkomst, toetreding of opzegging die werd ondertekend met de elektronische handtekening, zoals bepaald in artikel 2, § 1, tweede lid, punt 6, moet gebeuren op elektronische wijze op de door de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg op haar website gepreciseerde manier.
§ 2. De neerlegging wordt geweigerd, wanneer de overeenkomst niet voldoet aan het bepaalde in de artikelen 13, 14 en 16.
§ 3. De Koning regelt alle nadere modaliteiten van de neerlegging.]1
----------
(1)<KB 37 2020-06-24/10, art. 2, 030; Inwerkingtreding : 01-03-2020>
AFDELING III. _ BINDING.
```

### collective-agreements-act-1968 p-384076158ee5caffb9ca3388 (cited by lk-9292201f-6ad0-475f-b1c2-eee0cf0b99a3)

```text
Art. 19. De overeenkomst is bindend voor :
1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;
2. de organisaties en werkgevers die tot de overeenkomst toetreden en de werkgevers die lid van die organisaties zijn, vanaf de toetreding;
3. de werkgevers die lid worden van een gebonden organisatie, vanaf de datum van hun lidmaatschap;
4. alle werknemers van een gebonden werkgever.
```

### collective-agreements-act-1968 p-f7af872a5b2e30a00d83a99b (context by lk-9292201f-6ad0-475f-b1c2-eee0cf0b99a3)

```text
Art. 20. Wanneer een onderneming geheel of gedeeltelijk wordt overgedragen, moet de nieuwe werkgever de overeenkomst die de vroegere werkgever bond, eerbiedigen totdat zij ophoudt uitwerking te hebben.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-1e2cfa2094d9c720769c7c00 (context by lk-9292201f-6ad0-475f-b1c2-eee0cf0b99a3)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2020-10-07&lg_txt=n&numac_search=2020042670 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 7 oktober 2020
Naar boven
Algemene informatie
Gebruiksvoorwaarden
Nuttige links
FOD Justitie
Openbaar Ministerie
Rechtbanken en Hoven
Hof van Cassatie
Copyright © 2024 Belgische Federale Overheidsdiensten
```

### pc124-cao-2019-09-30-travel p-4ecb9ec4a302af2a5bdaebec (cited by lk-940116fc-c2fe-44fd-b947-c654e43af560)

```text
lJeerltigging-Dépôt: 18/10/2019
Regi!' Enregistr.: 16/01/2020
N°: 156,421/CO/124
PARITAIR COMITE VOOR HET COMMISSION PARITAIRE DE LA
BOUWBEDRIJF CONSTRUCTION
CAO van 30 september 2019 ceT du 30 septembre 2019
Tegemoetkoming in de Intervention dans les frais de
reiskosten déplacement
```

### pc124-cao-2019-09-30-travel p-52cfe2e7cc6b5001e5b36441 (cited by lk-940116fc-c2fe-44fd-b947-c654e43af560)

```text
Artikel 1. Deze cao is van toepassing op de Article 1er• Cette CCT s'applique aux employeurs
werkgevers van de ondernemingen die onder het des entreprises ressortissant à la Commission
Paritair Comité voor het Bouwbedrijf ressorteren paritaire de la construction et aux ouvriers qu'ils
en op de arbeiders die zij tewerkstellen. occupent.
Onder "arbeiders" verstaat men, de arbeiders en On entend par "ouvriers", les ouvriers et les
arbeidsters tewerkgesteld krachtens een ouvrières occupés en vertu d'un contrat de travail
arbeidsovereenkomst voor werklieden, bedoeld in d'ouvrier, visé à l'article 2 de la loi du 3 juillet 1978
```

### pc124-cao-2019-09-30-travel p-8262e0ee12922336ba6a91dc (context by lk-940116fc-c2fe-44fd-b947-c654e43af560)

```text
artikel 2 van de wet van 3 juli 1978 betreffende de relative aux contrats de travail.
arbeidsovereenkomsten.
De bepalingen van deze cao betreffende de Les dispositions de cette CCT relatives à l'octroi
toekenning van een mobiliteitsvergoeding zijn d'une indemnité de mobilité sont également
eveneens van toepassing op de jongeren d'application aux jeunes occupés avec un contrat
tewerkgesteld met een overeenkomst in een dans le cadre d'un régime d'alternance.
stelsel van duaalleren.
```

### pc124-cao-2019-09-30-travel p-046873c5553234bdf81b9b70 (cited by lk-940116fc-c2fe-44fd-b947-c654e43af560)

```text
Artikel 2. § 1. De verplaatsingen die de arbeiders Article 2. § 1er. Les travailleurs doivent effectuer le
moeten doen tussen hun woonplaats en de sociale déplacement entre leur domicile et le siège social
zetel of de plaats van tewerkstelling dienen te ou le lieu de travail par leurs propres moyens sauf
gebeuren op eigen kracht uitgezonderd indien de si l'employeur met un véhicule à disposition pour
werkgever voor deze verplaatsingen een voertuig ces déplacements.
ter beschikking stelt.
```

### pc124-cao-2019-09-30-travel p-1da68a93dc586a20c53ab09c (cited by lk-940116fc-c2fe-44fd-b947-c654e43af560)

```text
§ 2. De werkgever moet tussenkomen in de kosten § 2. L'employeur est tenu d'intervenir dans les frais
die de arbeider daarvoor maakt. Deze tussenkomst supportés par l'ouvrier. Cette intervention prend la
omvat een terugbetaling van de reiskosten forme d'un remboursement des frais de
berekend op basis van de tarieven van het déplacement, calculé sur la base des tarifs des
spoorwegvervoer wanneer de arbeider zich op chemins de fer, lorsque l'ouvrier se déplace par ses
eigen kracht verplaatst. Ze wordt aangevuld met propres moyens. Elle est complétée par une
een mobiliteitsvergoeding die de arbeider indemnité de mobilité, dont l'ouvrier bénéficie
eveneens geniet wanneer hij zich verplaatst met également lorsqu'il se déplace avec un véhicule
een voertuig dat de werkgever ter beschikking stelt. mis à disposition par l'employeur.
De arbeider die zich met de fiets verplaatst Le travailleur qui se déplace à vélo reçoit une
ontvangt een fietsvergoeding in plaats van een indemnité de déplacement à bicyclette au lieu d'un
terugbetaling van de reiskosten en de remboursement des frais de déplacement et de
mobiliteitsvergoeding. l'indemnité de mobilité.
Tegemoetkoming in de reiskosten - CAO - 30/09/2019 - CCT - Intervention dans les frais de déplacement - 1
Wanneer de werkgever voor de verplaatsingen een Lorsque l'employeur met un véhicule à disposition
voertuig ter beschikking stelt, genieten de pour les déplacements, les travailleurs bénéficient
arbeiders van een terugbetaling van de reiskosten du remboursement des frais de déplacement tel
zoals hierna bepaald voor de eventuele que prévu ci-après pour leur déplacement éventuel
verplaatsing tussen hun woonplaats en de entre leur domicile et l'endroit de prise en charge,
opstapplaats en van de mobiliteitsvergoeding over ainsi que de l'indemnité de mobilité pour la totalité
```

### pc124-cao-2019-09-30-travel p-c2ba45ddbf2eeb0f0158a3b2 (cited by lk-940116fc-c2fe-44fd-b947-c654e43af560, lk-ce83c28d-5293-42c2-acc3-f4278fcfb23c)

```text
het ganse traject. Onder opstapplaats wordt du trajet. L'endroit de prise en charge est l'endroit
verstaan de op ondernemingsniveau afgesproken convenu au niveau de l'entreprise à partir duquel et
plaats van waaruit en tot waar de arbeider gebruik jusqu'où l'ouvrier peut utiliser le véhicule mis à
maakt van het voertuig dat de werkgever ter disposition par l'employeur.
beschikking stelt.
```

### pc124-cao-2019-09-30-travel p-3ee22c1f441bc55334569a5b (cited by lk-940116fc-c2fe-44fd-b947-c654e43af560, lk-ce83c28d-5293-42c2-acc3-f4278fcfb23c)

```text
Artikel 3. Het bedrag van de tussenkomsten van Article 3. Le montant des interventions de
de werkgever wordt bepaald op basis van het l'employeur est calculé sur la base du nombre réel
aantal werkelijk afgelegde kilometers. De wijze en de kilomètres parcourus. Le mode et les modalités
de modaliteiten van de berekening van de werkelijk du calcul de la distance réellement parcourue sont
afgelegde afstand, worden in overleg op fixés en concertation au niveau de l'entreprise. En
ondernemingsniveau vastgesteld. Voor cas de déplacements en train, la distance
verplaatsingen met de trein geldt als werkelijk réellement parcourue sera toujours égale au
afgelegde afstand steeds het aantal kilometer nombre de kilomètres mentionné sur la carte-train
vermeld op de treinkaart of op de website van de ou sur le site web de la SNCB (distance à consulter
NMBS (afstand te raadplegen via de module "welk via le module "Quel titre de transport me convient
biljet of abonnement past bij mij?" onder "Biljetten le mieux?" sous "Billets & abonnements" sur
en abonnementen" op www.belgiantrain.be). www.belgiantrain.be ).
Indien de berekeningswijze niet is vastgelegd op Si le mode de calcul n'est pas fixé au niveau de
ondernemingsniveau of bij betwisting wordt het l'entreprise ou en cas de contestation, le nombre
aantal te vergoeden kilometers bepaald met de kilomètres à indemniser est alors déterminé à
toepassing van de routeplanner Google Maps l'aide du calculateur d'itinéraires Google Maps,
beschikbaar op het internet disponible sur internet
(https://www.google.be/maps). Bij het gebruik van (https://www.google.be/maps). Lors de l'usage de
deze routeplanner moet rekening gehouden ce calculateur d'itinéraires, il y a lieu de tenir
worden met het reëel afgelegde traject. compte du trajet réellement parcouru.
```

### pc124-cao-2026-02-05-travel p-a371ed733b548acf050c5e94 (context by lk-940116fc-c2fe-44fd-b947-c654e43af560)

```text
Artikel 1. Deze collectieve arbeidsovereen- Article 1e,. La présente convention collective de
komst is van toepassing op de werkgevers van travail s'applique aux employeurs des
de ondernemingen die ressorteren onder het entreprises ressortissant à la Commission
Paritair Comité voor het Bouwbedrijf en op de paritaire de la Construction et aux ouvriers qu'ils
arbeiders die zij tewerkstellen. occupent.
Onder "arbeiders" verstaat men, de arbeiders en On entend par "ouvriers", les ouvriers et les
arbeidsters tewerkgesteld krachtens een ouvrières occupés en vertu d'un contrat de
arbeidsovereenkomst voor werklieden, bedoeld travail d'ouvrier, visé à l'article 2 de la loi du 3
in artikel2 van de wet van 3 juli 1978 betreffende juillet 1978 relative aux contrats de travail.
de arbeidsovereenkomsten.
```

### pc124-cao-2026-02-05-travel p-5b1e1b74edfb9dc667719693 (cited by lk-940116fc-c2fe-44fd-b947-c654e43af560)

```text
Artikel 2. Deze collectieve arbeidsovereen- Article 2. La présente convention collective de
kornst heeft tot doel de collectieve arbeids- travail a pour but de modifier la convention
overeenkomst van 30 september 2019 collective de travail du 30 septembre 2019
betreffende de tegemoetkoming in de reiskosten relative à l'intervention dans les frais de
(registratienummer: 156421/CO/124) te déplacement (numéro d'enregistrement
wijzigen. 156421/CO/124).
Hootdstuk 2 - Wijzigende bepalingen Chapitre 2 - Dispositions modificatives
Artikel3. Artikel 1 van de voormelde collectieve Article 3. L'article 1er de la convention collective
arbeidsovereenkomst van 30 september 2019 de travail précitée du 30 septembre 2019 relative
betreffende de tegemoetkoming in de à l'intervention dans les frais de déplacement,
reiskosten, wordt aangevuld met een 4 lid, dat
e
est complété par un 4ième alinéa, rédigé comme
als volgt luidt: suit:
"De verplaatsingen van en naar de plaats waar "Les déplacements de et vers les lieux où des
geprogrammeerde winteropleidingen worden formations hivernales planifiées sont
gegeven, geven aanleiding tot tussenkomsten dispensées, donnent lieu aux interventions
(terugbetaling reiskosten en mobiliteits- (remboursement des frais de déplacement et
vergoeding) overeenkomstig de regels en indemnité de mobilité) conformément aux
voorwaarden zoals bepaald in deze collectieve règles et conditions fixées par la présente
```

### pc124-cao-2026-02-05-travel p-06bbf511c15d67ac256e6d15 (context by lk-940116fc-c2fe-44fd-b947-c654e43af560)

```text
arbeidsovereen komst." convention collective de travail."
Mobiliteit - cao - 05/02/2026 CCT- Mobilité - 1
Artikel4. Artikel6 van de voormelde collectieve Article 4. L'article 6 de la la convention
arbeidsovereenkomst van 30 september 2019 collective de travail précitée du
betreffende de tegemoetkoming in de 30 septembre 2019 relative à l'intervention dans
reiskosten, zoals gewijzigd door de collectieve les frais de déplacement, tel que modifié par la
arbeidsovereenkomst van 26 juni 2023 convention collective de travail du 26 juin 2023
(registratienummer: 181686/CO/124), wordt (numéro d'enregistrement: 181686/CO/124),
vervangen door de volgende bepalingen: est remplacé par les dispositions suivantes:
"Artikel 6. De arbeider die zich met de fiets "Article 6. Le travailleur qui se déplace à vélo
verplaatst, ontvangt een fietsvergoeding in reçoit une indemnité de déplacement à
plaats van de terugbetaling van de reiskosten en bicyclette au lieu d'un remboursement des frais
de mobiliteitsvergoeding bedoeld in de artikelen de déplacement et de l'indemnité de mobilité
4 en 5 van deze collectieve arbeidsovereen- visés aux articles 4 et 5 de cette convention
komst. De fietsvergoeding bedraagt 0,32 euro collective de travail. L'indemnité de déplace-
per werkelijk afgelegde kilometer. ment à bicyclette s'élève à 0,32 euros par
kilomètre effectivement parcouru.
ln afwijldng op het vorige lid is het bedrag van de Par dérogation à l'alinéa précédent, le montant
fietsvergoeding gelijk aan het bedrag per de l'indemnité de déplacement à bicyclette est
kilometer bepaald overeenkomstig artikel 6 van égal au montant par kilomètre fixé
```

### pc124-cao-2026-02-05-travel p-b408f177a0c7fc3829e14a26 (context by lk-940116fc-c2fe-44fd-b947-c654e43af560)

```text
Artikel 5. Artikel 10, 1e lid van de voormelde Article 5. L'article 10, alinéa 1 de la convention
collectieve arbeidsovereenkomst van collective de travail précitée du
30 september 2019 betreffende de 30 septembre 2019 relative à l'intervention dans
tegemoetkoming in de reiskosten, zoals les frais de déplacement, tel que modifié par la
gewijzigd door de collectieve arbeids- convention collective de travail du 26 juin 2023
overeenkomst van 26 juni 2023 (registratie- (numéro d'enregistrement: 181686/CO/124),
nummer: 181686/CO/124), wordt vervangen est remplacé par la disposition suivante:
door de volgende bepaling:
"De arbeider die op jaarbasis (jan uari- "L'ouvrier qui sur base annuelle (janvier-
december) een mobiliteitsvergoeding ontvangt décembre) reçoit une indemnité de mobilité
voor in totaal 28.500 km of meer, heeft recht op pour un total de 28.500 km ou plus, a droit à un
een "mobiliteitsdag", op te nemen in onderling «jour mobilité », à prendre en accord avec
akkoord met de werkgever." l'employeur."
Hoofdstul< 3 - Geldigheidsduur Chapitre 3 - Durée de validité
```

### pc124-cao-2026-02-05-travel p-d8aa833bce7307c9268be136 (cited by lk-940116fc-c2fe-44fd-b947-c654e43af560)

```text
Artikel 6. Deze collectieve arbeidsovereen- Article 6. La présente CCT entre en vigueur le
komst treedt in werking op 1 januari 2026. 1er janvier 2026.
ln afwijking op het vorige lid, treedt artikel4 van Par dérogation à l'alinéa précédent, l'article 4 de
deze collectieve arbeidsovereenkomst in la présente convention collective de travail entre
werking op 1 oktober 2026. en vigueur le t " octobre 2026.
Mobiliteit - cao - 05/02/2026 - CCT- Mobilité 2
De geldigheidsduur en opzegmodaliteiten van La durée de validité et les modalités de
deze collectieve arbeidsovereenkomst zijn dénonciation de la présente convention
dezelfde als deze van de voormelde collectieve collective de travail sont identiques à celles de
arbeidsovereenkomst van 30 september 2019 la convention collective de travail précitée du
betreffende de tegemoetkoming in de reiskosten 30 septembre 2019 relative à l'intervention dans
die zij wijzigt. les frais de déplacement qu'elle modifie.
Mobiliteit - cao - 05/02/2026 - CCT - Mobilité - 3
```

### pc124-travel-cao-2019-binding-2020-09-06 p-85a59317d3973ab6969be3e4 (cited by lk-940116fc-c2fe-44fd-b947-c654e43af560)

```text
Art. 4. De terugbetaling van de reiskosten gebeurt vanaf de eerste kilometer.
Voor de arbeiders die zich met de trein verplaatsten, is het bedrag van de terugbetaling van de reiskosten opgenomen in barema A. Dit barema bepaalt het wekelijks verschuldigd bedrag per afstand in kilometer, zoals vermeld op de treinkaart of op de website van de NMBS.
Voor de arbeiders die zich op eigen kracht met een ander vervoermiddel dan de trein verplaatsen, is het bedrag van de terugbetaling van de reiskosten opgenomen in barema B. Dit barema bepaalt het wekelijks verschuldigd bedrag voor de werkelijke totale afstand die per dag wordt afgelegd.
Bij elke wijziging van de tarieven van het spoorwegvervoer wordt het bedrag van de terugbetaling van de reiskosten vermeld in de barema's A en B aangepast. De nieuwe barema's maken telkens het voorwerp uit van een document dat, na akkoord van de ondertekenende partijen van deze collectieve arbeidsovereenkomst, wordt neergelegd op de Griffie van de Administratie van de Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg.
Ingeval de arbeider voor zijn verplaatsing gebruik maakt van meerdere vervoermiddelen (trein, autobus, persoonlijk vervoermiddel, enz.), moet de tegemoetkoming afzonderlijk berekend worden voor het traject dat de arbeider per trein aflegt (barema A) en voor het traject dat hij met andere vervoermiddelen aflegt (barema B), en worden de aldus bekomen bedragen opgeteld.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-64c733c503a868bb4f127292 (cited by lk-940116fc-c2fe-44fd-b947-c654e43af560)

```text
Art. 5. § 1. Voor zover de werkelijke totale afstand die per dag wordt afgelegd minstens 10 kilometers bedraagt, is de mobiliteitsvergoeding verschuldigd voor alle werkelijk afgelegde kilometers.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-954001785c527da755c820e5 (context by lk-940116fc-c2fe-44fd-b947-c654e43af560)

```text
§ 2. Voor de arbeiders die zich met de trein verplaatsen, is het dagbedrag van de mobiliteitsvergoeding gelijk aan 0,0870 EUR vermenigvuldigd met het aantal kilometers vermeld op de treinkaart of op de website van de NMBS.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-e44829585be2fbef060941d4 (context by lk-940116fc-c2fe-44fd-b947-c654e43af560)

```text
§ 4. In afwijking op § 3 zijn de basisbedragen van de mobiliteitsvergoeding voor de arbeiders die op vraag van de werkgever met een bedrijfsvoertuig zich alleen verplaatsen naar de werf en voor wie geen collectief vervoer mogelijk is, als volgt vastgesteld :
Werkelijke totale afgelegde afstand per dag Mobiliteitsvergoeding per km heen en terug Distance totale réellement parcourue par jour Indemnité de mobilité par km aller et retour
0 tot 59 km 0,0650 EUR 0 à 59 km 0,0650 EUR
60 tot 77 km 0,0710 EUR 60 à 77 km 0,0710 EUR
78 tot 103 km 0,0735 EUR 78 à 103 km 0,0735 EUR
104 tot 129 km 0,0760 EUR 104 à 129 km 0,0760 EUR
130 tot 155 km 0,0812 EUR 130 à 155 km 0,0812 EUR
156 tot 207 km 0,0859 EUR 156 à 207 km 0,0859 EUR
208 tot 259 km 0,0886 EUR 208 à 259 km 0,0886 EUR
260 km en meer 0,0911 EUR 260 km et plus 0,0911 EUR
```

### pc124-travel-cao-2019-binding-2020-09-06 p-4aea565dda6372420894a8dd (cited by lk-940116fc-c2fe-44fd-b947-c654e43af560)

```text
§ 5. In afwijking op §§ 3 en 4 heeft de arbeider die personeel naar en van de werkplaats vervoert, buiten de werkuren met een voertuig ter beschikking gesteld door de werkgever, gelet op de afstanden die moeten worden afgelegd en de bijzondere onkosten eigen aan de werkgever, recht ten titel van forfaitaire compensatie op een gecorrigeerde mobiliteitsvergoeding. Deze is gelijk aan 0,1579 EUR per werkelijk afgelegde kilometer vanaf de eerste kilometer. Bestaande onkostenvergoedingen die minstens gelijkwaardig zijn blijven van kracht.
Indien de reistijd per rit de 2 uur overschrijdt, zijn er twee chauffeurs.
De chauffeur die in opdracht van de werkgever personeel naar de plaats van tewerkstelling vervoert en/of terug met een voertuig van de werkgever, ontvangt de mobiliteitsvergoeding "chauffeur" voor de volledige rit, dus ook voor het traject dat hij alleen rijdt.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-c40548867028329640005dea (context by lk-940116fc-c2fe-44fd-b947-c654e43af560)

```text
§ 6. De bestuurder die geen personeel vervoert en niet voldoet aan de voorwaarden bepaald in § 4, ontvangt de mobiliteitsvergoeding "passagier" zoals bepaald in § 3.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-07202676326dc00d245a7580 (context by lk-940116fc-c2fe-44fd-b947-c654e43af560)

```text
Art. 3. Het bedrag van de tussenkomsten van de werkgever wordt bepaald op basis van het aantal werkelijk afgelegde kilometers. De wijze en de modaliteiten van de berekening van de werkelijk afgelegde afstand worden in overleg op ondernemingsniveau vastgesteld. Voor verplaatsingen met de trein geldt als werkelijk afgelegde afstand steeds het aantal kilometer vermeld op de treinkaart of op de website van de NMBS (afstand te raadplegen via de module "Welk biljet of abonnement past bij mij?" onder "Biljetten en abonnementen" op www.belgiantrain.be).
Indien de berekeningswijze niet is vastgelegd op ondernemingsniveau of bij betwisting, wordt het aantal te vergoeden kilometers bepaald met toepassing van de routeplanner Google Maps beschikbaar op het internet (https://www.google.be/maps). Bij het gebruik van deze routeplanner moet rekening gehouden worden met het reëel afgelegde traject.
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

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-5c92c18ff1920566e9a21bf2 (context by lk-980b24a1-2a8e-4202-8cee-cfe65f348610)

```text
Art. 48. § 1. De meester-mentor is verplicht alle noodzakelijke Art. 48. § 1er. Le maître-mentor est tenu de développer toutes les
initiatieven te nemen voor de praktische en theoretische opleiding van actions nécessaires à la formation pratique et théorique de l’ouvrier
de arbeider waarvoor hij instaat. dont il a la responsabilité.
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-adfc99af00704334efd41c91 (cited by lk-980b24a1-2a8e-4202-8cee-cfe65f348610)

```text
§ 2. De werkgever ziet erop toe dat de meester-mentor op dezelfde § 2. L’employeur veille à ce que le maître-mentor soit occupé sur le
arbeidsplaats wordt tewerkgesteld als de arbeider waarvoor hij instaat. même lieu de travail que l’ouvrier dont il a la responsabilité.
De werkgever moet de meester-mentor die gedurende een aaneenge- L’employeur est tenu de remplacer le maître-mentor qui est absent de
sloten periode van meer dan 6 weken afwezig is, vervangen en l’entreprise pendant une période continue de plus de 6 semaines et d’en
Constructiv erover inlichten. informer Constructiv.
Afdeling 3. — Bijlage bij de arbeidsovereenkomst Section 3. — Annexe au contrat de travail
er
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-cebf55e7cf24a249ca03bea0 (context by lk-980b24a1-2a8e-4202-8cee-cfe65f348610)

```text
Art. 49. §1. Ten laatste binnen de 30 dagen vanaf het begin van het Art. 49. § 1 . Une annexe au contrat de travail est établie au plus
mentortraject wordt een bijlage bij de arbeidsovereenkomst opgemaakt. tard dans les 30 jours du début du trajet d’accompagnement. Cette
Deze bijlage wordt door de werkgever, de arbeider en Constructiv annexe est signée par l’employeur, l’ouvrier et Constructiv.
ondertekend.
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

### pc124-cao-2023-06-26-training-employment p-d87d4aada5ae01d33d9bd49d (cited by lk-ab74e578-43fc-44f6-b51e-9255bb0d2cf7)

```text
§ 2. Voor het deel van het opleidingsprogrammadat § 2. Pour la partie du programme de formation qui
betrekking heeft op de aanvullende theoretische concerne la formation théorique complémentaire
opleiding aangepast aan het beroep mag een adaptée au métier, un maître-mentor peut assurer
meester-mentor gelijktijdig maximaal 9 arbeiders simultanément l'accompagnement de maximum
begeleiden 9 ouvriers.
```

### pc124-cao-2023-06-26-training-employment p-d31e7c07ee34d06eeeadc61c (context by lk-ab74e578-43fc-44f6-b51e-9255bb0d2cf7)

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

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-f51fdca70c485597ed223f51 (context by lk-b3e1ccf6-9019-4555-b2b5-255b2de99b53)

```text
§ 2. Een sectoraal stelsel van ″terugbetalingindeplaatsstelling″ wordt § 2. Un système sectoriel de ″remboursementsubrogation″ est mis en
in werking gesteld in het kader van de toepassing van de bij § 1 œuvre dans le cadre de l’application des régimes visés au § 1er. Les
bepaalde regelingen. Werkgevers die nog betalingen aan Constructiv employeurs qui sont débiteurs envers Constructiv, en ce compris le
verschuldigd zijn, met inbegrip van het stelsel van de getrouwheids- en régime des timbres fidélité et intempéries, sont exclus de l’application
weerverletzegels, worden uitgesloten uit de toepassing van deze de ce système sectoriel. Le comité de gestion prévu à l’article 23 des
sectorale regeling. Het in artikel 23 van de statuten van Constructiv statuts de Constructiv autorise le paiement de l’intervention sectorielle
bedoelde beheerscomité staat de betaling van de sectorale tussenkomst aux employeurs qui, devenus débiteurs envers Constructiv, ont régu-
toe aan werkgevers die, nadat ze bedragen verschuldigd waren aan larisé leur situation.
Constructiv, hun situatie geregulariseerd hebben.
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-59e0d4bf1f6af6534d7346a6 (cited by lk-b3e1ccf6-9019-4555-b2b5-255b2de99b53)

```text
§ 3. Als het aantal opleidingsuren gevolgd per werknemer en per jaar § 3. Lorsque le nombre d’heures de formation suivies par travailleur
dat begint op 1 september en eindigt op 31 augustus van het volgende et par année débutant le 1er septembre et se terminant le 31 août de
kalenderjaar de minimumduur bereikt van de opleidingen erkend in l’année civile suivante atteint la durée minimale des formations
het kader van de regeling betaald educatief verlof georganiseerd door reconnues dans le cadre de la réglementation du congé-éducation payé
afdeling 6 van hoofdstuk 4 van de herstelwet van 22 januari 1985 organisé par la section 6 du chapitre 4 de la loi de redressement du
houdende sociale bepalingen bestaat de sectorale tussenkomst uit een 22 janvier 1985 contenant des dispositions sociales, l’intervention
voorschot gelijk aan 25,00 EUR per effectief gevolgd opleidingsuur op sectorielle est constituée d’un acompte égal à 25,00 EUR par heure de
voorwaarde dat de geldende reglementering volgens de vestigingseen- formation effectivement suivie pour autant que la réglementation
heid waartoe de betrokken werknemers behoren, de onderneming applicable en fonction de l’unité d’établissement dont relèvent les
toestaat om Constructiv aan te stellen om alle administratieve en travailleurs concernés autorise l’entreprise à mandater Constructiv
financiële opvolging van haar dossier uit te voeren. In dit geval wordt pour assurer l’ensemble du suivi administratif et financier de son
een sectoraal stelsel van ″terugbetaling-indeplaatsstelling″ in werking dossier. Dans ce cas, un système sectoriel de ″remboursement-
gesteld, in het kader van de toepassing van de bij § 1 bepaalde subrogation″ est mis en œuvre dans le cadre de l’application des
regelingen. Dit voorschot kan worden aangevuld door de toekenning régimes visés au § 1er. Cet acompte peut être complété par l’octroi d’un
van een bijkomend bedrag waarvan de voorwaarden en het bedrag montant complémentaire dont les conditions ainsi que le montant sont
worden vastgesteld bij paragraaf 4. déterminés au § 4.
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-d1f1f5d65b4b44fd4572e8ad (context by lk-b3e1ccf6-9019-4555-b2b5-255b2de99b53)

```text
§ 4. Als de opleiding aanleiding geeft tot een tussenkomst van de § 4. Lorsque la formation donne lieu à une intervention des autorités
bevoegde gewestelijke of gemeenschapsoverheden in de loonkosten en régionales ou communautaires compétentes dans le coût salarial et
voor zover het niet om een bedrijfsinterne opleiding gaat, wordt het bij pour autant qu’il ne s’agisse pas d’une formation interne en entreprise,
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-fdb493810ee8e238cbf6b330 (context by lk-b3e1ccf6-9019-4555-b2b5-255b2de99b53)

```text
§ 3 bedoelde voorschot aangevuld met een bijkomend bedrag dat l’acompte visé au § 3 est complété par un montant complémentaire
overeenstemt met het verschil tussen de tegemoetkoming van de équivalant à la différence entre l’intervention des autorités régionales et
gewestelijke overheden en het bedrag van 15,00 EUR. Dit bijkomende le montant de 15,00 EUR. Ce montant complémentaire est versé à
bedrag wordt uitbetaald aan de onderneming bij de definitieve l’entreprise lors du décompte définitif qui intervient avant la fin du
afrekening die plaatsvindt vóór het einde van het kwartaal dat volgt op trimestre qui suit la période visée à l’article 38, § 2.
de periode bedoeld bij artikel 38, § 2.
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-9b19b7f50b6c78a29469e22f (cited by lk-b3e1ccf6-9019-4555-b2b5-255b2de99b53)

```text
§ 5. Als dit sectorale stelsel van ″terugbetalingindeplaatsstelling″ niet § 5. En l’absence de possibilité d’appliquer ce système sectoriel de
kan worden toegepast, stuurt de werkgever zijn aanvraag tot terugbe- ″remboursement-subrogation″, l’employeur adresse sa demande de
taling naar de bevoegde gewestelijke administratie. In dit geval zal remboursement à l’administration régionale compétente. Dans cette
geen enkele tussenkomst ten laste van Constructiv vallen. situation, aucune intervention ne sera à charge de Constructiv.
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-1a225a9138cfa95bfdb68b54 (context by lk-b3e1ccf6-9019-4555-b2b5-255b2de99b53)

```text
§ 6. Onverminderd de bepalingen van § 3 heeft de werkgever de § 6. Sans préjudice des dispositions du § 3, aussi longtemps que le
keuze om zijn aanvraag tot terugbetaling rechtstreeks naar de bevoegde système sectoriel de ″remboursement-subrogation″ est autorisé sur la
gewestelijke administratie te sturen of een beroep te doen op het stelsel base de la réglementation en vigueur dans la région de l’unité
van ″terugbetaling-indeplaatsstelling″ zolang het sectorale stelsel van d’établissement de l’entreprise, l’employeur a le choix d’adresser
″terugbetaling-indeplaatsstelling″ wordt toegestaan op grond van de directement sa demande de remboursement à l’administration régio-
reglementering die geldt in het gewest waar de vestigingseenheid van nale compétente ou de faire appel au système sectoriel de
de onderneming is gevestigd. ″remboursement-subrogation″.
```

### pc124-cao-2019-09-30-travel p-b0370f71ff5bf31e05189b19 (context by lk-c065dfa8-d7d3-4033-aba4-daff86430744)

```text
Artikel 8. Het betalen van de mobiliteitsvergoeding Article 8. Le paiement de l'indemnité de mobilité a
gebeurt tezelfdertijd als de terugbetaling van de lieu en même temps que le remboursement des
prijs van de reiskosten, die op die wijze wordt frais de déplacement, celui-ci étant ainsi complété.
aangevuld.
```

### pc124-cao-2019-09-30-travel p-b58ae6a35eb29b7e06bee24b (cited by lk-c065dfa8-d7d3-4033-aba4-daff86430744)

```text
Artikel 9. Op de loonfiche staat het bedrag vermeld Article 9. La fiche de salaire comprend le montant
van de mobiliteitsvergoeding. de l'indemnité de mobilité.
De werkgever is verplicht om per maand een L'employeur est tenu de délivrer par mois un détail
schriftelijk detail af te geven aan de arbeider. écrit à l'ouvrier.
Het detail vermeldt per dag het aantal werkelijk Le détail comprend par jour le nombre réel de
afgelegde kilometers volgens de berekeningswijze kilomètres parcourus selon le mode de calcul
die de werkgever toepast conform artikel 3 van appliqué par l'employeur conformément à l'article 3
deze cao, en het toegekende bedrag. Het wordt de cette CCT et le montant octroyé. Le détail est
samen met de loonfiche afgegeven. délivré en même temps que la fiche de salaire.
De arbeider individueel of de syndicale L'ouvrier individuellement ou la délégation
afvaardiging collectief kunnen de werkgever syndicale collectivement peuvent dispenser
vrijstellen van deze verplichting. l'employeur de cette obligation.
Er wordt geen afbreuk gedaan aan de bestaande Aucune modification n'est apportée aux
regelingen op ondernemingsniveau met betrekking dispositions existantes au niveau de l'entreprise et
tot de wijze en de modaliteiten van de berekening relatives au mode et modalités de calcul de la
van de werkelijk afgelegde afstand. distance réellement parcourue.
```

### pc124-cao-2019-09-30-travel p-1afff080f2d15a104b222dca (context by lk-c065dfa8-d7d3-4033-aba4-daff86430744)

```text
Artikel 10. De arbeider die op jaarbasis (januari- Article 10. l'ouvrier qui sur base annuelle (janvier-
december) een mobiliteitsvergoeding ontvangt décembre) reçoit une indemnité de mobilité pour
voor in totaa143.000 km of meer, heeft recht op een un total de 43.000 km ou plus, a droit à un « jour
"mobiliteitsdag", op te nemen in onderling akkoord mobilité », à prendre en accord avec l'employeur.
met de werkgever.
De werkgever betaalt voor de "mobiliteitsdag" het L'employeur paie le salaire normal pour le « jour
normaal loon, berekend conform het KB van 18 mobilité », calculé conformément à l'AR du 18 avril
april 1974 tot bepaling van de algemene wijze van 1974 déterminant les modalités générales
uitvoering van de wet van 4 januari 1974 d'exécution de la loi du 4 janvier 1974 relative aux
betreffende de feestdagen. jours fériés.
Tegemoetkoming in de reiskosten - CAO - 30/09/2019 - CCT - Intervention dans les frais de déplacement - 5
De "mobiliteitsdag" wordt in onderling akkoord met Le {(jour mobilité» est prise en accord avec
de werkgever opgenomen uiterlijk op 31 maart l'employeur au plus tard le 31 mars suivant l'année
volgend op het jaar waarop de "mobiliteitsdag" à laquelle se rapporte le {(jour mobilté ».
betrekking heeft.
De werkgever is het normaal loon enkel L'employeur ne doit le salaire normal que si le
verschuldigd indien de "mobiliteitsdag" effectief {(jour mobilité» est effectivement pris. II ne doit
wordt opgenomen. Hij moet het loon voor die dag pas verser de salaire pour ce jour si l'ouvrier ne
niet uitbetalen indien de arbeider de prend pas le {(jour mobilité» ou s'il n'a pas pu le
"mobiliteitsdag" niet opneemt of niet heeft kunnen prendre en raison d'une suspension ou de la
```

### pc124-cao-2019-09-30-travel p-222b8229f807b0af64a20df2 (context by lk-ce83c28d-5293-42c2-acc3-f4278fcfb23c)

```text
Artikel 4. De terugbetaling van de reiskosten Article 4. Le remboursement des frais de
gebeurt vanaf de eerste km. déplacement est effectif dès le premier kilomètre.
Voor de arbeiders die zich met de trein Pour les ouvriers qui se déplacent en train, le
verplaatsten is het bedrag van de terugbetaling van montant du remboursement des frais de
de reiskosten opgenomen in barema A. Dit barema déplacement est repris dans le barème A. Ce
bepaalt het wekelijks verschuldigd bedrag per barème détermine le montant hebdomadaire dû
afstand in kilometer, zoals vermeld op de treinkaart pour la distance en kilomètres mentionnée sur la
of op de website van de NMBS. carte-train ou sur le site web de la SNCB.
Voor de arbeiders die zich op eigen kracht met een Pour les ouvriers qui utilisent un autre moyen de
ander vervoermiddel dan de trein verplaatsen is het transport que le train, le montant du
bedrag van de terugbetaling van de reiskosten remboursement des frais de déplacement est
opgenomen in barema B. Dit barema bepaalt het repris dans le barème B. Ce barème détermine le
wekelijks verschuldigd bedrag voor de werkelijke montant hebdomadaire dû pour la distance totale
totale afstand die per dag wordt afgelegd. réellement parcourue par jour.
Tegemoetkoming in de reiskosten - CAO - 30/09/2019 - CCT - Intervention dans les frais de déplacement - 2
Bij elke wIJziging van de tarieven van het A chaque modification des tarifs des chemins de
spoorwegvervoer wordt het bedrag van de fer, le montant du remboursement des frais de
terugbetaling van de reiskosten vermeld in de déplacement mentionné dans les barèmes A et B
barema's A en B aangepast. De nieuwe barema's est adapté. Les nouveaux barèmes feront à
maken telkens het voorwerp uit van een document chaque fois l'objet d'un document qui, après accord
```

