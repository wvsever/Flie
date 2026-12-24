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
  "seconds": 16.8,
  "detail": "run by the remote factory executor at f5af9ba66ef7230dfdb56b6ba01922c63c2b36ed"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.3,
  "detail": "run by the remote factory executor at f5af9ba66ef7230dfdb56b6ba01922c63c2b36ed"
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

## lk-07faa13f-d975-4d69-8ddb-e170c6e878f4

- inputSha256: `bb1ac301b138381171943bb6d30a1196b8e6973f426f1082c63dd69aa0f88f6a`
- dependencyDigests: `{}`
- passages: pc124-conditions-cao-2011-binding-2012-09-20-b/p-f20204544745e16c3484fbf0 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-09c54faa235e00f8704646bc (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-99d3cf778c90849a909b091c (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-e778c38b2a904a9897916ce4 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-ec7249aec97e19f7e38d8404 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-7064d8d68c5cadf4162bd44f (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-7e2d08947078792eb5449932 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-d35f2fce6f441104bb384bc9 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-1e59f9feb379e19c1b7ba894 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-e8339f9fef16ab37d05bfbe6 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-d0bb91de9c5c1a52346cfb3c (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-12ed61cf2ec46070a1b14e99 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-37b83310721b7986d222f4a6 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-466a897a879c0182a404f445 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-07faa13f-d975-4d69-8ddb-e170c6e878f4","kind":"financial","title":"PC 124 working conditions 2009-2010 (CAO 13 October 2011, art. 22; expired): wage supplements of 10 to 100 percent of the regulation wage for dangerous or height work, only for the hours actually spent on it","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-09c54faa235e00f8704646bc","quote":"is de werkgever verantwoordelijk voor de arbeidsveiligheid."},{"id":"e2","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-09c54faa235e00f8704646bc","quote":"De in dit artikel bedoelde loonbijslagen zijn dus niet bestemd tot compenseren van het gevaar dat eventueel bestaat bij de uitvoering van de betrokken prestaties."},{"id":"e3","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-09c54faa235e00f8704646bc","quote":"Deze loonbijslagen zijn bijgevolg enkel verschuldigd over de tijd waarin de arbeiders bezig zijn met de hierna nader omschreven werken :"},{"id":"e4","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-09c54faa235e00f8704646bc","quote":"Rioleringswerken en andere leidingen uitgevoerd in nauwe sleuven met een diepte van tenminste 1,70 meter . . . . . 10"},{"id":"e5","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-09c54faa235e00f8704646bc","quote":"Slopingswerken aan gebouwen die in wankele toestand verkeren . . . . . 25"},{"id":"e6","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-99d3cf778c90849a909b091c","quote":"Bouwen van fabrieksschoorstenen . . . . . 40"},{"id":"e7","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-99d3cf778c90849a909b091c","quote":"Plaatsen, wegnemen en onderhouden van torenhanen . . . . . 100"},{"id":"e8","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-99d3cf778c90849a909b091c","quote":"- werken op een hoogte van 25 tot 40 meter . . . . . 10"},{"id":"e9","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-99d3cf778c90849a909b091c","quote":"- werken op een hoogte van 80 m en hoger . . . . . 40"},{"id":"e10","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-e778c38b2a904a9897916ce4","quote":"- meer dan 15 meter in de ruimte . . . . . 25"},{"id":"e11","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-e778c38b2a904a9897916ce4","quote":"De aangeduide percentages moeten berekend worden op het regelingsloon en hoeven slechts uitbetaald te worden aan de arbeiders die werken op de verschillende aangeduide hoogten en voor de uren die aan deze werken besteed worden."},{"id":"e12","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-e778c38b2a904a9897916ce4","quote":"zijn niet van toepassing voor de werken uitgevoerd door de dakdekkers."},{"id":"e13","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-7e2d08947078792eb5449932","quote":"Bovendien mag de samenvoeging van de loonbijslagen niet leiden tot een totaal bedrag dat 50 pct. van het normale loon overschrijdt."},{"id":"e14","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-7e2d08947078792eb5449932","quote":"Het samenvoegen van de bijslagen is evenwel niet mogelijk voor de in eenzelfde artikel vermelde werken."},{"id":"e15","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-e8339f9fef16ab37d05bfbe6","quote":"regelt de arbeidsvoorwaarden voor de periode van 1 januari 2009 tot 31 december 2010."},{"id":"e16","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-37b83310721b7986d222f4a6","quote":"Ze treedt in werking op 1 januari 2009 en houdt op van kracht te zijn op 31 december 2010."}],"actor":{"text":"PC 124 employer whose workers perform the dangerous or height work listed in art. 22.","evidenceIds":["e3"]},"action":{"text":"Pays the listed percentage supplement on the regulation wage, only to the workers doing the listed work and only for the hours spent on it; the employer remains responsible for safety and the supplements do not compensate the danger.","evidenceIds":["e1","e2","e3","e11"]},"conditions":[{"text":"Examples: sewer and pipe work in narrow trenches at least 1.70 m deep 10%; demolition of unstable buildings 25%; building factory chimneys 40%; placing, removing and maintaining weather vanes 100%; shell work at height while standing directly in open space 10% (25-40 m) to 40% (80 m and higher); erecting and dismantling scaffolding more than 15 m in open space 25%.","evidenceIds":["e4","e5","e6","e7","e8","e9","e10"]}],"exceptions":[{"text":"The supplements for scaffolding above 15 m and for gutter work on hanging ladders, platforms and scaffolds do not apply to work done by roofers.","evidenceIds":["e12"]},{"text":"Supplements of arts. 22 and 23 may be combined in some cases, but not for works listed in the same article, and the total may not exceed 50% of the normal wage (art. 24).","evidenceIds":["e13","e14"]}],"timing":[{"text":"Applied from 1 January 2009 to 31 December 2010.","evidenceIds":["e15","e16"]}],"quantities":[{"text":"Percentages from 10 to 100 of the regulation wage; cap of 50% of the normal wage when combining supplements.","evidenceIds":["e4","e7","e13"]}],"limitations":["Research package rq-3d1fe61a3d79dea409b63fa1cd7eaf0e (batch P1-041). Assigned passage(s): p-09c54faa235e00f8704646bc, p-99d3cf778c90849a909b091c and p-e778c38b2a904a9897916ce4 (art. 22); p-7e2d08947078792eb5449932 (art. 24) is context.","Source: Official Gazette text (table of contents of 16 October 2012, Numac 2012012039) of the royal decree of 20 September 2012 declaring generally binding the PC 124 collective agreement of 13 October 2011 on working conditions 2009-2010 (registered 14 November 2011 under 106850/CO/124), reproduced as its annex. The decree is legislation; the annexed text is a sectoral collective agreement made generally binding. Art. 1 § 2 and art. 35: the agreement regulates working conditions for 1 January 2009 to 31 December 2010, is concluded for a fixed term and replaces the agreements of 21 June 2007 and 14 May 2009. It expired on 31 December 2010 (repository status SUPERSEDED). The open-ended agreement of 13 October 2011 on working conditions from 1 January 2011, made binding by a royal decree of the same date, is archived as pc124-conditions-cao-2011-binding-2012-09-20-a and its equivalent provisions have separate propositions. This proposition is historical only and does not state current law.","Only examples from the list are quoted; the full list (also the 25% for oil refineries and hot zones of nuclear plants, with a local interpretation procedure and a 15% floor) was read. The 2011 equivalents are lk-43fd402a and lk-ee114bef.","HTML Gazette text extracted per block; characters such as é and § are partly replaced by '�' in the extraction and quotes stop before them; OCR errors (for example 'ais' for 'als', 'nninimumlonen') are kept exactly.","For Flie: historical value only (wage, allowance or rule as applied in 2009-2010, for example when correcting old records); current rules come from later PC 124 agreements.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-15: binding force for 2009-2010 qualified. The royal decree of 20 September 2012 appears in the Official Gazette of 16 October 2012 (p-8c6138092bfe9397c4fe90dc). Under art. 32 of the Act of 5 December 1968 (p-0bdd4ed71d11f396d4bbc92d) a binding decree takes effect from the agreement's entry into force but can never reach back more than one year before its publication, so not before 16 October 2011; under art. 33 (p-6f9801d9ef90a1d85a94b6e4) the binding decree of a fixed-term agreement ceases to have effect when that term expires, and this agreement is fixed-term and ended on 31 December 2010 (art. 35, p-37b83310721b7986d222f4a6). General binding force for 2009-2010 is therefore doubtful, and 'made generally binding' in the source line and 'Applied from 1 January 2009 to 31 December 2010' in timing must be read with that limit. Whether and on what basis the agreement bound a given employer in 2009-2010 (for example as an ordinary agreement under arts. 19 and 26 of the Act, given that it was concluded only on 13 October 2011, or through the agreements of 21 June 2007 and 14 May 2009 it replaces) was not analysed and stays unknown; do not rely on the decree for employers not otherwise bound. Same limit as in lk-f32cc4e9."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-01-01","evidenceIds":["e16"],"note":"Art. 35: the agreement takes effect on 1 January 2009. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2011-01-01","evidenceIds":["e16"],"note":"Exclusive. Art. 35: the agreement ceases to have effect on 31 December 2010."},"verifiedOn":"2026-12-24"}}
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

## lk-20b9db32-ba78-429b-8e2c-3d2daa9e7ab0

- inputSha256: `c89088f65c00aa7cc27a1d761e6dcbe7278537029c2c5c1b4d7220af31bc284b`
- dependencyDigests: `{}`
- passages: pc124-conditions-cao-2011-binding-2012-09-20-b/p-951be539ae8cb7fcb2d451af (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-12ed61cf2ec46070a1b14e99 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-37b83310721b7986d222f4a6 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-1e59f9feb379e19c1b7ba894 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-e8339f9fef16ab37d05bfbe6 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-d0bb91de9c5c1a52346cfb3c (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-466a897a879c0182a404f445 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-20b9db32-ba78-429b-8e2c-3d2daa9e7ab0","kind":"obligation","title":"PC 124 working conditions 2009-2010 (CAO 13 October 2011, art. 34; expired): employer bears the cost of the tachograph driver card; worker repays a pro rata part if leaving within 5 years or dismissed for serious cause","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-12ed61cf2ec46070a1b14e99","quote":"De werkgever neemt de kosten op zich die verbonden zijn aan de persoonlijke kaart voor het gebruik van de tachograaf."},{"id":"e2","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-12ed61cf2ec46070a1b14e99","quote":"Indien de betrokken arbeider binnen de 5 jaar de onderneming verlaat of ontslagen wordt om dringende redenen, dan dient hij een deel van deze kost (pro rata temporis) terug te betalen."},{"id":"e3","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-e8339f9fef16ab37d05bfbe6","quote":"regelt de arbeidsvoorwaarden voor de periode van 1 januari 2009 tot 31 december 2010."},{"id":"e4","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-37b83310721b7986d222f4a6","quote":"Ze treedt in werking op 1 januari 2009 en houdt op van kracht te zijn op 31 december 2010."}],"actor":{"text":"PC 124 employer of a worker who needs a personal tachograph driver card.","evidenceIds":["e1"]},"action":{"text":"Bears the cost of the personal card for using the tachograph.","evidenceIds":["e1"]},"exceptions":[{"text":"If the worker leaves the undertaking within 5 years or is dismissed for serious cause, the worker repays part of the cost pro rata temporis.","evidenceIds":["e2"]}],"timing":[{"text":"Applied from 1 January 2009 to 31 December 2010.","evidenceIds":["e3","e4"]}],"quantities":[{"text":"Repayment window of 5 years, pro rata temporis.","evidenceIds":["e2"]}],"limitations":["Research package rq-3d1fe61a3d79dea409b63fa1cd7eaf0e (batch P1-041). Assigned passage(s): p-12ed61cf2ec46070a1b14e99 (art. 34).","Source: Official Gazette text (table of contents of 16 October 2012, Numac 2012012039) of the royal decree of 20 September 2012 declaring generally binding the PC 124 collective agreement of 13 October 2011 on working conditions 2009-2010 (registered 14 November 2011 under 106850/CO/124), reproduced as its annex. The decree is legislation; the annexed text is a sectoral collective agreement made generally binding. Art. 1 § 2 and art. 35: the agreement regulates working conditions for 1 January 2009 to 31 December 2010, is concluded for a fixed term and replaces the agreements of 21 June 2007 and 14 May 2009. It expired on 31 December 2010 (repository status SUPERSEDED). The open-ended agreement of 13 October 2011 on working conditions from 1 January 2011, made binding by a royal decree of the same date, is archived as pc124-conditions-cao-2011-binding-2012-09-20-a and its equivalent provisions have separate propositions. This proposition is historical only and does not state current law.","The 2011 equivalent is lk-45a78abf. Art. 33 (cost of medical screening of drivers borne by the employer, p-951be539ae8cb7fcb2d451af) is outside the package and not proposed.","HTML Gazette text extracted per block; characters such as é and § are partly replaced by '�' in the extraction and quotes stop before them; OCR errors (for example 'ais' for 'als', 'nninimumlonen') are kept exactly.","For Flie: historical value only (wage, allowance or rule as applied in 2009-2010, for example when correcting old records); current rules come from later PC 124 agreements.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-15: binding force for 2009-2010 qualified. The royal decree of 20 September 2012 appears in the Official Gazette of 16 October 2012 (p-8c6138092bfe9397c4fe90dc). Under art. 32 of the Act of 5 December 1968 (p-0bdd4ed71d11f396d4bbc92d) a binding decree takes effect from the agreement's entry into force but can never reach back more than one year before its publication, so not before 16 October 2011; under art. 33 (p-6f9801d9ef90a1d85a94b6e4) the binding decree of a fixed-term agreement ceases to have effect when that term expires, and this agreement is fixed-term and ended on 31 December 2010 (art. 35, p-37b83310721b7986d222f4a6). General binding force for 2009-2010 is therefore doubtful, and 'made generally binding' in the source line and 'Applied from 1 January 2009 to 31 December 2010' in timing must be read with that limit. Whether and on what basis the agreement bound a given employer in 2009-2010 (for example as an ordinary agreement under arts. 19 and 26 of the Act, given that it was concluded only on 13 October 2011, or through the agreements of 21 June 2007 and 14 May 2009 it replaces) was not analysed and stays unknown; do not rely on the decree for employers not otherwise bound. Same limit as in lk-f32cc4e9.","LR5 improvement 2026-12-15: language of the repayment exception. Only the Dutch text of this 2009-2010 agreement is archived; its French text was not read. In the successor rule, art. 7 of 123026/CO/124 (p-3874b65e820b4486bed8247a), the French says 'quitte volontairement l'entreprise' (leaves voluntarily) while the Dutch says 'de onderneming verlaat' (leaves the undertaking); see lk-45a78abf and row 66 of Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d. Whether an ordinary dismissal by the employer triggered repayment under this agreement is therefore not settled and stays unknown."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-01-01","evidenceIds":["e4"],"note":"Art. 35: the agreement takes effect on 1 January 2009. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2011-01-01","evidenceIds":["e4"],"note":"Exclusive. Art. 35: the agreement ceases to have effect on 31 December 2010."},"verifiedOn":"2026-12-24"}}
```

## lk-22b3506c-875f-4360-bc2d-943a2526e9ad

- inputSha256: `00b7c71b533e86cf77dc6404cb3a01025a2d028cf59a05e50773ece80f162fcf`
- dependencyDigests: `{}`
- passages: pc124-training-employment-cao-2021-12-16/p-054a5e0c9242b579be43934f (context), pc124-training-employment-cao-2021-12-16/p-cabef91df7cc445049761c0b (cited), pc124-training-employment-cao-2021-12-16/p-9694f4efcf23882c2452d92a (context), pc124-training-employment-cao-2021-12-16/p-dbc951de9dbd883139962086 (context), pc124-training-employment-cao-2021-12-16/p-24eb0f022bb574667f1d0703 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-d23c1f7b072a5a3b99b2cf34 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eb3a2d1677a64b7bcf231253 (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-b44c42ae752b8896aed383dc (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-a17050e697340b125590ae0d (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eac2f8ce51a973bfacd70aed (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-22b3506c-875f-4360-bc2d-943a2526e9ad","kind":"deadline","title":"PC 124 training CAO 2021 art. 42 § 1 (historical, 2021-2022): annex to the employment contract for the master-mentor track drawn up within 30 days of the start and signed by employer, worker and Constructiv","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-cabef91df7cc445049761c0b","quote":"Ten laatste binnen de 30 dagen"},{"id":"e2","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-cabef91df7cc445049761c0b","quote":"vanaf het begin van het mentortraject wordt een"},{"id":"e3","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-cabef91df7cc445049761c0b","quote":"bijlage bij de arbeidsovereenkomst opgemaakt."},{"id":"e4","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-cabef91df7cc445049761c0b","quote":"Deze bijlage wordt door de werkgever, de arbeider"},{"id":"e5","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-cabef91df7cc445049761c0b","quote":"en Constructiv ondertekend."},{"id":"e6","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"op 1 september 2021 en eindigt op 31 december"},{"id":"e7","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-d23c1f7b072a5a3b99b2cf34","quote":"Inhoudstafel van 30 januari 2023"},{"id":"e8","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"a) de als bijlage 1 overgenomen collectieve arbeidsovereenkomst van 16 december 2021"},{"id":"e9","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-a17050e697340b125590ae0d","quote":"(Overeenkomst geregistreerd op 8 maart 2022 onder het nummer 170940/CO/124)"},{"id":"e10","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"b) de als bijlage 2 overgenomen collectieve arbeidsovereenkomst van 12 mei 2022"},{"id":"e11","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e12","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan"},{"id":"e13","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e14","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"op 1 september 2021 en eindigt op 31 december 1er septembre 2021 et prend fin le 31 décembre\n2022."},{"id":"e15","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"Ze behoudt echter haar uitwerking tijdens de"},{"id":"e16","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"looptijd van de overeenkomsten die tijdens de in"},{"id":"e17","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"lid 1 vastgestelde geldigheidsperiode werden"},{"id":"e18","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"gesloten overeenkomstig de bepalingen van titel II"},{"id":"e19","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"en van hoofdstuk 5 van titellil."}],"actor":{"text":"PC 124 employer and worker entering a master-mentor track, with Constructiv.","evidenceIds":["e4","e5"]},"action":{"text":"HISTORICAL rule (1 September 2021 - 31 December 2022): An annex to the employment contract is drawn up and signed by the employer, the worker and Constructiv.","evidenceIds":["e3","e4","e5"]},"timing":[{"text":"At the latest within 30 days from the start of the mentor track; the 12-month track runs from the conclusion of this annex (art. 38 § 1).","evidenceIds":["e1","e2"]},{"text":"Agreement in force 1 September 2021 to 31 December 2022; annexes concluded in that period keep their effect for their term (art. 75).","evidenceIds":["e6"]},{"text":"Generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023): art. 1 a) declares binding this agreement, reproduced as annex 1 (registered 8 March 2022 under 170940/CO/124); art. 1 b) declares binding the amending agreement of 12 May 2022 (174205/CO/124), reproduced as annex 2. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the agreement's entry into force but never more than one year before its publication, so the general binding effect runs from 30 January 2022, not from 1 September 2021; from 1 September 2021 to 29 January 2022 the agreement (and the amending agreement of 12 May 2022, retroactive to 1 September 2021) bound the signatory organisations and their member employers (art. 19).","evidenceIds":["e7","e8","e9","e10","e11","e12","e13"]},{"text":"Art. 75, second paragraph: for master-mentor tracks concluded from 1 September 2021 to 31 December 2022 the agreement keeps its effect for the duration of the track, also after 31 December 2022.","evidenceIds":["e15","e16","e17","e18","e19"]}],"quantities":[{"text":"30 days.","evidenceIds":["e1"]}],"limitations":["Research package rq-d708d598b8761c8a988612f635e0d84f. Passage p-cabef91df7cc445049761c0b (art. 42 § 1). Art. 42 § 2 (minimum content: identities of employer, worker and master-mentor; in-company training programme under art. 46) was read in the original layout and is not separately proposed.","PC 124 collective agreement (CAO) of 16 December 2021 on the organisation of training and employment schemes (170940/CO/124); a sectoral collective agreement, not legislation. Art. 75 (p-24eb0f022bb574667f1d0703): concluded for a fixed term, in force 1 September 2021 and ending 31 December 2022, but it keeps its effects for the duration of agreements concluded during that period under Title II and Chapter 5 of Title III (the master-mentor annexes). From 1 January 2023 the subject is governed by the successor CAO of 26 June 2023 (181689/CO/124, archived as pc124-cao-2023-06-26-training-employment); no express repeal clause for the 2021 text was found in the 2023 text. The rule stated here is therefore historical (1 September 2021 to 31 December 2022, plus the survival of annexes concluded in that period).","Binding status: made generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023, numac 2022205126; archived as pc124-training-cao-2021-binding-royal-decree-2022-10-07), whose art. 1 declares binding this agreement as annex 1 and the amending agreement of 12 May 2022 (174205/CO/124) as annex 2; this confirms the date FOD WASO's agreement search gave. The amending agreement only replaces art. 37 (scope of the master-mentor track), in force 1 September 2021. A word-level comparison on 9 December 2026 of the Dutch annex 1 with the deposited Dutch text found editorial differences only ('Art.' for 'Artikel', 'collectieve arbeidsovereenkomst' for 'cao', amounts written as '700 EUR' or '10,00 EUR' for '€ 700' or '€ 10'), so the deposited-text quotes stand; the French Gazette text (pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr, Moniteur belge of 30 January 2023, numac 2022205126) was read on 2026-12-11 and agrees with the Dutch annex on art. 42 § 1 and art. 75.","Successor 2023 rule: existing proposition lk-37d86984-9c5d-49f4-96f7-635737d0743f (art. 49 of the CAO of 26 June 2023).","The archived PDF is a two-column Dutch/French text extracted line by line; quotes are fragments of the Dutch column on one extracted line and keep extraction errors exactly.","For Flie, a document deadline 30 days after a track start could be shown to the office; Flie does not sign or file the annex.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: the binding-status timing entry now applies art. 32 of the Act of 5 December 1968 (e11, e12, e13): the decree published on 30 January 2023 makes the agreement generally binding from 30 January 2022, not from 1 September 2021; before that date it bound the signatory organisations and their members (art. 19), and whether it bound other PC 124 employers in that period (for example under art. 26 of the Act) is not established. Under art. 33 the binding decree of a fixed-term agreement ceases to have effect when its term expires (31 December 2022); whether the general binding effect covers annexes surviving under art. 75 after that date is not settled by the texts read and stays unknown. The stale note that the French Gazette text could not be read was replaced: it is archived and was read."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-09-01","evidenceIds":["e14"],"note":"Art. 75: the agreement is in force from 1 September 2021. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e14"],"note":"Exclusive. Art. 75: the agreement ends on 31 December 2022. Under the same article it keeps effect for mentor tracks concluded in that period."},"verifiedOn":"2026-12-24","transitional":[{"text":"Art. 75, second paragraph: the agreement keeps its effect for the duration of the agreements concluded from 1 September 2021 to 31 December 2022 under Title II and chapter 5 of Title III (master-mentor tracks). An annex concluded in that period keeps its effect for the duration of the track; the duty to draw up an annex itself concerns tracks that start under this agreement.","evidenceIds":["e15","e16","e17","e18","e19"]}]}}
```

## lk-2903c68b-2155-4ba4-aff8-0c869f27bea8

- inputSha256: `e72ff353d772887d4e5a4ac4a0cc1f6cb035746d302a67c832d8e1cb980182e1`
- dependencyDigests: `{}`
- passages: pc124-conditions-cao-2011-binding-2012-09-20-b/p-d0bb91de9c5c1a52346cfb3c (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-3a94af6f4ab2c861f5080f96 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-84c5a5a3a45687a4ec160e66 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-1e59f9feb379e19c1b7ba894 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-e8339f9fef16ab37d05bfbe6 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-12ed61cf2ec46070a1b14e99 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-37b83310721b7986d222f4a6 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-466a897a879c0182a404f445 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-8c6138092bfe9397c4fe90dc (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-7618c1e186327c29e78fd974 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (cited), collective-agreements-act-1968/p-36a9cc3e736c8903030147ce (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2903c68b-2155-4ba4-aff8-0c869f27bea8","kind":"reference","title":"PC 124 working conditions 2009-2010 (CAO 13 October 2011, art. 3; expired): dredging workers and ready-mix concrete plant workers covered by separate supplementary agreements","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-3a94af6f4ab2c861f5080f96","quote":"Een aanvullende overeenkomst regelt bepaalde arbeidsvoorwaarden van de aan boord van het baggermaterieel tewerkgestelde arbeiders"},{"id":"e2","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-3a94af6f4ab2c861f5080f96","quote":"met uitzondering van diegenen die tewerkgesteld zijn aan de voorbereiding van het stort en aan het ophogen van de dijken."},{"id":"e3","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-3a94af6f4ab2c861f5080f96","quote":"Een andere aanvullende overeenkomst regelt bepaalde arbeidsvoorwaarden van de arbeiders tewerkgesteld in de betoncentrales die stortklaar beton produceren en leveren aan derden."},{"id":"e4","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-3a94af6f4ab2c861f5080f96","quote":"Voor de bij deze aanvullende overeenkomsten niet beoogde gevallen, geldt de huidige collectieve arbeidsovereenkomst."},{"id":"e5","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-e8339f9fef16ab37d05bfbe6","quote":"regelt de arbeidsvoorwaarden voor de periode van 1 januari 2009 tot 31 december 2010."},{"id":"e6","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-37b83310721b7986d222f4a6","quote":"Ze treedt in werking op 1 januari 2009 en houdt op van kracht te zijn op 31 december 2010."},{"id":"e7","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-8c6138092bfe9397c4fe90dc","quote":"Inhoudstafel van 16 oktober 2012"},{"id":"e8","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e9","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan"},{"id":"e10","sourceId":"collective-agreements-act-1968","passageId":"p-6f9801d9ef90a1d85a94b6e4","quote":"Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd."},{"id":"e11","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-37b83310721b7986d222f4a6","quote":"Art. 35. Deze collectieve arbeidsovereenkomst wordt gesloten voor een bepaalde duur."},{"id":"e12","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e13","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"alle werknemers van een gebonden werkgever."}],"actor":{"text":"PC 124 workers on board dredging equipment, workers employed on the dump after the dikes are built, and workers of ready-mix concrete plants supplying third parties.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Certain working conditions of these groups are governed by separate supplementary agreements; the general 2009-2010 agreement applies to cases not covered by them.","evidenceIds":["e1","e3","e4"]},"exceptions":[{"text":"Workers preparing the dump and raising the dikes are not within the dredging supplementary agreement.","evidenceIds":["e2"]}],"timing":[{"text":"Applied from 1 January 2009 to 31 December 2010.","evidenceIds":["e5","e6"]},{"text":"Binding status: the royal decree of 20 September 2012 declaring the agreement generally binding was published in the Official Gazette of 16 October 2012. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the agreement's entry into force but can never reach back more than one year before its publication, so here not before 16 October 2011; under art. 33 the binding decree of a fixed-term agreement ceases to have effect when that term expires, here on 31 December 2010 (art. 35). On that wording the decree gave the agreement no general binding effect for 1 January 2009 to 31 December 2010. For that period the agreement bound, under art. 19 of the Act, the organisations that concluded it and the employers that are members of them (from its entry into force), and all workers of a bound employer.","evidenceIds":["e7","e8","e9","e10","e11","e12","e13"]}],"limitations":["Research package rq-3d1fe61a3d79dea409b63fa1cd7eaf0e (batch P1-041). Assigned passage(s): p-3a94af6f4ab2c861f5080f96 (art. 3).","Source: Official Gazette text (table of contents of 16 October 2012, Numac 2012012039) of the royal decree of 20 September 2012 declaring generally binding the PC 124 collective agreement of 13 October 2011 on working conditions 2009-2010 (registered 14 November 2011 under 106850/CO/124), reproduced as its annex. The decree is legislation; the annexed text is a sectoral collective agreement that the decree declares generally binding, although on the wording of arts. 32 and 33 of the Act of 5 December 1968 that declaration had no effect for the agreement's term (see the binding-status timing entry). Art. 1 § 2 and art. 35: the agreement regulates working conditions for 1 January 2009 to 31 December 2010, is concluded for a fixed term and replaces the agreements of 21 June 2007 and 14 May 2009. It expired on 31 December 2010 (repository status SUPERSEDED). The open-ended agreement of 13 October 2011 on working conditions from 1 January 2011, made binding by a royal decree of the same date, is archived as pc124-conditions-cao-2011-binding-2012-09-20-a and its equivalent provisions have separate propositions. This proposition is historical only and does not state current law.","The 2011 equivalent is lk-b2ec4db5. The FOD WASO minimum-wage page for PC 124 (pc124-minimum-wages-2026) still states that these groups' wages are regulated in other agreements; see lk-cdf16042.","HTML Gazette text extracted per block; characters such as é and § are partly replaced by '�' in the extraction and quotes stop before them; OCR errors (for example 'ais' for 'als', 'nninimumlonen') are kept exactly.","For Flie: historical value only (wage, allowance or rule as applied in 2009-2010, for example when correcting old records); current rules come from later PC 124 agreements.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Whether the agreement reached other PC 124 employers for 2009-2010 on another basis, for example art. 26 of the Act of 5 December 1968, was not analysed and stays unknown."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-01-01","evidenceIds":["e6"],"note":"Art. 35: the agreement takes effect on 1 January 2009. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2011-01-01","evidenceIds":["e6"],"note":"Exclusive. Art. 35: the agreement ceases to have effect on 31 December 2010."},"verifiedOn":"2026-12-24"}}
```

## lk-2a2135ab-95dd-433b-9218-856ea3d5789a

- inputSha256: `feb39f066d95279299f0ad6dd984df2e4d2ddc96431c97c004972f5ebe11c936`
- dependencyDigests: `{}`
- passages: pc124-conditions-cao-2011-binding-2012-09-20-b/p-84cc046cd1651c18646e7a28 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-027d85355172236bd79669ab (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-978ae49e5d7864012357cd6b (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-17d8709ab9f8c7cc0a4eb835 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-1faa9c33028c2e0ef7d9d32d (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-c5eb559f06afd76bed146dd6 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-1e59f9feb379e19c1b7ba894 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-e8339f9fef16ab37d05bfbe6 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-d0bb91de9c5c1a52346cfb3c (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-12ed61cf2ec46070a1b14e99 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-37b83310721b7986d222f4a6 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-466a897a879c0182a404f445 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-ebbbbf60f47739c35d6b29ac (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-12d5efe218a700c3a7f6f7d9 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-1f818e33ccb88efcb4e78851 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-8c6138092bfe9397c4fe90dc (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-7618c1e186327c29e78fd974 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (cited), collective-agreements-act-1968/p-36a9cc3e736c8903030147ce (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2a2135ab-95dd-433b-9218-856ea3d5789a","kind":"financial","title":"PC 124 working conditions 2009-2010 (CAO 13 October 2011, art. 30 § 5; expired): mobility allowance per kilometre for all kilometres once the 10 km minimum is reached (train EUR 0.0744, from 1 July 2009 EUR 0.0818; own means by distance band), and EUR 0.1076 (0.1237 from 1 July 2009) per km for workers driving colleagues","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-027d85355172236bd79669ab","quote":"is de mobiliteitsvergoeding verschuldigd voor alle werkelijk afgelegde kilometers."},{"id":"e2","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-027d85355172236bd79669ab","quote":"is het dagbedrag van de mobiliteitsvergoeding gelijk aan 0,0744 EUR vermenigvuldigd met het aantal kilometers vermeld op de treinkaart. Met ingang van 1 juli 2009 wordt dit bedrag verhoogd tot 0,0818 EUR."},{"id":"e3","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-027d85355172236bd79669ab","quote":"Het per dag verschuldigde bedrag van de mobiliteitsvergoeding wordt bekomen door het basisbedrag te vermenigvuldigen met het totaal aantal werkelijk afgelegde kilometers."},{"id":"e4","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-027d85355172236bd79669ab","quote":"0 tot 59 km 0,0441 EUR 0,0485 EUR"},{"id":"e5","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-027d85355172236bd79669ab","quote":"260 km en meer 0,0618 EUR 0,0680 EUR"},{"id":"e6","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-027d85355172236bd79669ab","quote":"De arbeider die personeel naar en van de werkplaats vervoert, buiten de werkuren met een voertuig ter beschikking gesteld door de werkgever"},{"id":"e7","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-027d85355172236bd79669ab","quote":"Deze is gelijk aan 0,1076 EUR per werkelijk afgelegde kilometer vanaf de eerste kilometer. Met ingang van 1 juli 2009 wordt dit laatste bedrag verhoogd tot 0,1237 EUR per werkelijk afgelegde kilometer."},{"id":"e8","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-027d85355172236bd79669ab","quote":"Indien de reistijd per rit de 2 uur overschrijdt, zijn er twee chauffeurs."},{"id":"e9","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-027d85355172236bd79669ab","quote":"Bestaande onkostenvergoedingen die minstens gelijkwaardig zijn blijven van kracht."},{"id":"e10","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-1faa9c33028c2e0ef7d9d32d","quote":"Werkelijke totale afstand per dag* Bedrag per week Passagier Bestuurder"},{"id":"e11","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-e8339f9fef16ab37d05bfbe6","quote":"regelt de arbeidsvoorwaarden voor de periode van 1 januari 2009 tot 31 december 2010."},{"id":"e12","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-37b83310721b7986d222f4a6","quote":"Ze treedt in werking op 1 januari 2009 en houdt op van kracht te zijn op 31 december 2010."},{"id":"e13","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-12d5efe218a700c3a7f6f7d9","quote":"De werkgever is echter vrijgesteld van de betaling van de tussenkomsten indien de werkelijke totale afstand die die per dag wordt afgelegd minder dan 10 km bedraagt."},{"id":"e14","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-ebbbbf60f47739c35d6b29ac","quote":"genieten de arbeiders van een terugbetaling van de reiskosten zoals hierna bepaald voor de eventuele verplaatsing tussen hun woonplaats en de opstapplaats en van de mobiliteitsvergoeding over het ganse traject."},{"id":"e15","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-8c6138092bfe9397c4fe90dc","quote":"Inhoudstafel van 16 oktober 2012"},{"id":"e16","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e17","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan"},{"id":"e18","sourceId":"collective-agreements-act-1968","passageId":"p-6f9801d9ef90a1d85a94b6e4","quote":"Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd."},{"id":"e19","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-37b83310721b7986d222f4a6","quote":"Art. 35. Deze collectieve arbeidsovereenkomst wordt gesloten voor een bepaalde duur."},{"id":"e20","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e21","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"alle werknemers van een gebonden werkgever."}],"actor":{"text":"PC 124 employer of blue-collar workers who reach the minimum distance of § 3 (the employer owes no contributions where the real total distance per day is less than 10 km).","evidenceIds":["e1","e13"]},"action":{"text":"Pays a mobility allowance for all kilometres actually travelled: train travellers a daily amount per kilometre on the train ticket; own-means travellers a base amount per kilometre set by the real total daily distance band, multiplied by the total kilometres. Workers who travel in a vehicle provided by the employer receive the mobility allowance over the whole journey (§ 2); scale B has separate passenger and driver columns.","evidenceIds":["e1","e2","e3","e4","e5","e14","e10"]},"conditions":[{"text":"A worker who transports staff to and from the workplace outside working hours in an employer-provided vehicle receives instead a corrected mobility allowance per kilometre from the first kilometre (shown as the driver column of scale B); if travel time per trip exceeds 2 hours there are two drivers.","evidenceIds":["e6","e7","e8","e10"]}],"exceptions":[{"text":"Existing expense allowances that are at least equivalent remain in force. The sentence directly follows the drivers' corrected mobility allowance in the same paragraph; whether it preserves only existing equivalent allowances for those drivers or existing allowances in place of the mobility allowance generally is not settled by the text.","evidenceIds":["e9","e6"]},{"text":"The corrected allowance of a worker who drives colleagues is set per kilometre actually travelled 'from the first kilometre' (vanaf de eerste kilometer), while § 3 exempts the employer when the real total distance is less than 10 km a day. How the two relate for a driver below 10 km is not settled by the text.","evidenceIds":["e7","e13"]}],"timing":[{"text":"Applied from 1 January 2009 to 31 December 2010, with rate changes on 1 July 2009.","evidenceIds":["e2","e11","e12"]},{"text":"Binding status: the royal decree of 20 September 2012 declaring the agreement generally binding was published in the Official Gazette of 16 October 2012. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the agreement's entry into force but can never reach back more than one year before its publication, so here not before 16 October 2011; under art. 33 the binding decree of a fixed-term agreement ceases to have effect when that term expires, here on 31 December 2010 (art. 35). On that wording the decree gave the agreement no general binding effect for 1 January 2009 to 31 December 2010. For that period the agreement bound, under art. 19 of the Act, the organisations that concluded it and the employers that are members of them (from its entry into force), and all workers of a bound employer.","evidenceIds":["e15","e16","e17","e18","e19","e20","e21"]}],"quantities":[{"text":"Train: EUR 0.0744/km, EUR 0.0818/km from 1 July 2009. Own means: EUR 0.0441/km (0-59 km) up to EUR 0.0618/km (260 km and more) from 1 January 2009; EUR 0.0485 to 0.0680 from 1 July 2009. Driver: EUR 0.1076/km, EUR 0.1237/km from 1 July 2009.","evidenceIds":["e2","e4","e5","e7"]}],"limitations":["Research package rq-3d1fe61a3d79dea409b63fa1cd7eaf0e (batch P1-041). Assigned passage(s): p-027d85355172236bd79669ab (art. 30 § 5).","Source: Official Gazette text (table of contents of 16 October 2012, Numac 2012012039) of the royal decree of 20 September 2012 declaring generally binding the PC 124 collective agreement of 13 October 2011 on working conditions 2009-2010 (registered 14 November 2011 under 106850/CO/124), reproduced as its annex. The decree is legislation; the annexed text is a sectoral collective agreement that the decree declares generally binding, although on the wording of arts. 32 and 33 of the Act of 5 December 1968 that declaration had no effect for the agreement's term (see the binding-status timing entry). Art. 1 § 2 and art. 35: the agreement regulates working conditions for 1 January 2009 to 31 December 2010, is concluded for a fixed term and replaces the agreements of 21 June 2007 and 14 May 2009. It expired on 31 December 2010 (repository status SUPERSEDED). The open-ended agreement of 13 October 2011 on working conditions from 1 January 2011, made binding by a royal decree of the same date, is archived as pc124-conditions-cao-2011-binding-2012-09-20-a and its equivalent provisions have separate propositions. This proposition is historical only and does not state current law.","Research package rq-03467fbd22bc688ce510bbbab990c83e (batch P1-041). p-1faa9c33028c2e0ef7d9d32d (annex 2 heading) is cited for the passenger and driver columns.","Intermediate distance bands (60-77, 78-103, 104-129, 130-155, 156-207, 208-259 km) were read but not all quoted. The 2011 equivalents are lk-fe18a541 and lk-aeab4141.","HTML Gazette text extracted per block; characters such as é and § are partly replaced by '�' in the extraction and quotes stop before them; OCR errors (for example 'ais' for 'als', 'nninimumlonen') are kept exactly.","For Flie: historical value only (wage, allowance or rule as applied in 2009-2010, for example when correcting old records); current rules come from later PC 124 agreements.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: the 10 km minimum is now quoted from § 3 (p-12d5efe218a700c3a7f6f7d9, e13), to which § 5 refers ('de minimumafstand bepaald in § 3, laatste lid'); in the archived text the 10 km sentence is the penultimate paragraph of § 3 and the last one is the train exception, so 'laatste lid' is read as referring to the 10 km threshold. Workers carried in an employer-provided vehicle (mobility allowance over the whole journey, § 2, e14) were added to the action. The reach of the saving clause for existing equivalent allowances is now stated as not settled by the text.","LR5 improvement 2026-12-11: added the binding-status timing entry (e15, e16, e17, e18, e19, e20, e21) and qualified 'made generally binding' in the source limitation. On the wording of arts. 32 and 33 of the Act of 5 December 1968 the binding decree, published on 16 October 2012, could take effect no earlier than 16 October 2011 and ceased with the fixed term on 31 December 2010, so it gave no general binding effect for 2009-2010; the agreement bound the signatory organisations and their members (art. 19). Whether it reached other PC 124 employers for 2009-2010, for example under art. 26 of the Act (individual clauses of an agreement concluded in a joint committee, applicable fifteen days after the Gazette notice of art. 25, a notice not archived here) or through the replaced agreements of 21 June 2007 and 14 May 2009 and their own binding decrees, was not analysed and stays unknown; do not rely on the decree for employers not otherwise bound (same reading as lk-f32cc4e9)."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-01-01","evidenceIds":["e12"],"note":"Art. 35: the agreement takes effect on 1 January 2009. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2011-01-01","evidenceIds":["e12"],"note":"Exclusive. Art. 35: the agreement ceases to have effect on 31 December 2010."},"verifiedOn":"2026-12-24"}}
```

## lk-2b169cbb-4b4c-4ad2-ba65-e84cdcf7a7e1

- inputSha256: `5c65c189f7145eea334a1b66faa00c5645d827185eb839662f1fdefa1be02a5b`
- dependencyDigests: `{}`
- passages: pc124-cao-2022-02-10-rest-days/p-41493304e4db8f4a007089c1 (context), pc124-cao-2022-02-10-rest-days/p-37bd8482f9f6cadc18362b35 (cited), pc124-cao-2022-02-10-rest-days/p-f54231d1641dc3650a85ce25 (context), pc124-cao-2022-02-10-rest-days/p-74b86e1bd100994ed1f76d32 (cited), pc124-cao-2022-02-10-rest-days/p-a30b534b88d30c600c4ab9a5 (cited), pc124-cao-2022-02-10-rest-days/p-3fa9430cf8d5eb6e09a6ade9 (cited), pc124-cao-2022-02-10-rest-days/p-7352adf1053ac28ec40082b1 (context), pc124-cao-2022-02-10-rest-days/p-dd14893b35b332ad0ec5171a (cited), pc124-cao-2022-02-10-rest-days/p-95f9a3e85e8c48c48961aa44 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2b169cbb-4b4c-4ad2-ba65-e84cdcf7a7e1","kind":"financial","title":"PC 124 rest days (CAO 10 February 2022 arts. 12-14): Constructiv recovers EUR 60 per paid rest day from employers when a worker had at least 50 days of economic unemployment","actor":{"text":"PC 124 employers of a blue-collar worker who had at least 50 days of economic temporary unemployment in the reference period (the calendar year for which the rest days are granted).","evidenceIds":["e1","e2","e9"]},"action":{"text":"Constructiv recovers a flat EUR 60 from the employer for each rest day for which the worker received the allowance.","evidenceIds":["e3"]},"conditions":[{"text":"Single employer in the reference period: EUR 60 per paid rest day is recovered from that employer.","evidenceIds":["e4"]},{"text":"Several employers: recovery only from employer(s) with excessive use of economic unemployment, i.e. days of economic unemployment at that employer / (DmfA days at that employer - holiday days - rest days) >= 0.2185; amount = paid days x EUR 60 x days of economic unemployment at that employer / days of economic unemployment in the reference period.","evidenceIds":["e5","e6","e7","e8"]}],"quantities":[{"text":"EUR 60 per rest day; ratio threshold 0.2185.","evidenceIds":["e3","e7"]}],"limitations":["Research package rq-89d488793b475d296b4331426c277598 (batch P1-039).","Source is the deposited PC 124 collective agreement of 10 February 2022 on reduction of working time (172954/CO/124), not legislation. It was declared generally binding by royal decree of 8 January 2023 (archived as pc124-rest-days-cao-binding-2023-01-08, Official Gazette 30 March 2023; not re-read here). Art. 15: fixed term from 1 January 2023 to 31 December 2026. For 2026 the agreement of 28 October 2025 (196413/CO/124, arts. 3-6) only replaces the last paragraph of art. 2 (the 2026 rest-day dates, regimes A and B), inserts arts. 2/1 and 2/2 and supplements art. 5; arts. 12-14 are unchanged and set the recovery for the 2026 rest days. Rest days 2027-2028 are governed by a new agreement of 2 July 2026 (200903/CO/124, in force 1 November 2026 to 31 December 2028, art. 19), whose arts. 16-18 repeat the recovery rules but tie them to the allowances of its own arts. 9 and 13. This agreement expires on 31 December 2026 (art. 15), while the recovery for 2026 can only be computed after the calendar-year reference period ends; the legal basis for recovering 2026 amounts after expiry (this expired agreement, Constructiv's statutes or another text) is not shown by the archived texts and is unknown.","The reference period for recovery is the calendar year for which the rest days are granted (art. 10, 1°, context). The formulas were transcribed from the two-column extraction; verify against the original layout. Recovery practice and invoicing by Constructiv not checked.","Research proposition only (PROPOSED, review null), not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist.","LR5 improvement 2026-12-10: the note on the agreement of 28 October 2025 was corrected: it amends only the 2026 dates and regimes, not the recovery rules of arts. 12-14 (pc124-cao-2025-10-28-rest-days-2026, arts. 3-6).","LR5 improvement 2026-12-10: the note on the 2026 recovery was corrected: the basis for recovering 2026 amounts after this agreement expires is stated as unknown (pc124-cao-2026-07-02-rest-days, arts. 16 and 19, checked)."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-37bd8482f9f6cadc18362b35","quote":"Artikel 12. Indien de arbeider tijdens de Article 12. Si l'ouvrier a été mis en chômage"},{"id":"e2","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-37bd8482f9f6cadc18362b35","quote":"referteperiode ten minste 50 dagen economische économique pendant au moins 50 jours au cours de"},{"id":"e3","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-37bd8482f9f6cadc18362b35","quote":"de werkgevers een forfaitair bedrag van € 60 terug auprès des employeurs un montant forfaitaire de"},{"id":"e4","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-74b86e1bd100994ed1f76d32","quote":"bij slechts één werkgever was tewerkgesteld, wordt l'ouvrier a été occupé chez un seul employeur, le"},{"id":"e5","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-a30b534b88d30c600c4ab9a5","quote":"Artikel 14. Indien de arbeider in de referteperiode Article 14. Si au cours de la période de référence,"},{"id":"e6","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-a30b534b88d30c600c4ab9a5","quote":"werkgever(s) bij wie er een overmatig gebruik van employeur(s) chez le(s)quel(s) il y a eu une"},{"id":"e7","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-a30b534b88d30c600c4ab9a5","quote":"aan 0,2185: supérieur à 0,2185 :"},{"id":"e8","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-a30b534b88d30c600c4ab9a5","quote":"Aantal vergoede dagen € 60 x ---------- Nombre de jours indemnisés € 60 x ----------"},{"id":"e9","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-dd14893b35b332ad0ec5171a","quote":"2° de modaliteiten van terugvordering van een 2° les modalités de récupération d'un montant"},{"id":"e10","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-3fa9430cf8d5eb6e09a6ade9","quote":"bepaalde duur. Ze treedt in werking op 1 januari déterminée. Elle entre en vigueur le 1er janvier 2023\n2023 en verstrijkt op 31 december 2026."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e10"],"note":"Art. 15: the agreement is in force from 1 January 2023. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e10"],"note":"Exclusive. Art. 15: the agreement expires on 31 December 2026."},"verifiedOn":"2026-12-24"}}
```

## lk-2d23fe78-1ae2-4d27-b4f4-3738baead418

- inputSha256: `23e70b0c93d31bd0f382f17d111dc39e6bdb03fa7827461c1c2d83056fa10ba0`
- dependencyDigests: `{}`
- passages: pc124-training-employment-cao-2021-12-16/p-17241c4631c28f49475dd3f6 (context), pc124-training-employment-cao-2021-12-16/p-7f7747f87da9b471522389b4 (cited), pc124-training-employment-cao-2021-12-16/p-8fab9266d2f37d46d4061b51 (context), pc124-training-employment-cao-2021-12-16/p-7dfb87f66e82bfde4e6bc596 (context), pc124-training-employment-cao-2021-12-16/p-44bc9a532521fa46c0273ac3 (cited), pc124-training-employment-cao-2021-12-16/p-e6ec923666cf5e909b3a7840 (context), pc124-training-employment-cao-2021-12-16/p-dbc951de9dbd883139962086 (context), pc124-training-employment-cao-2021-12-16/p-24eb0f022bb574667f1d0703 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-d23c1f7b072a5a3b99b2cf34 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eb3a2d1677a64b7bcf231253 (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-b44c42ae752b8896aed383dc (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-a17050e697340b125590ae0d (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eac2f8ce51a973bfacd70aed (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2d23fe78-1ae2-4d27-b4f4-3738baead418","kind":"obligation","title":"PC 124 training CAO 2021 art. 32 §§ 1 and 3 (historical, 2021-2022): sector support for weekday training only for training by a structurally recognised centre of the listed public and sector partners, or by another centre recognised by Constructiv","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-7f7747f87da9b471522389b4","quote":"Artikel 32. § 1. Om in aanmerking te komen voor"},{"id":"e2","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-7f7747f87da9b471522389b4","quote":"30 en 31 van deze overeenkomst voorzien, moet de"},{"id":"e3","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-7f7747f87da9b471522389b4","quote":"beroepsopleiding worden georganiseerd door een"},{"id":"e4","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-7f7747f87da9b471522389b4","quote":"opleidingscentrum dat over een structurele"},{"id":"e5","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-7f7747f87da9b471522389b4","quote":"partners valt: VDAB, Forem, Bruxelles-Formation,"},{"id":"e6","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-7f7747f87da9b471522389b4","quote":"Arbeitsamt, BRC Bouw, IFAPME, SYNTRA,"},{"id":"e7","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-7f7747f87da9b471522389b4","quote":"EFPME, IAWM, Confederatie Bouw, Bouwunie en"},{"id":"e8","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-44bc9a532521fa46c0273ac3","quote":"1 worden bedoeld, kent Constructiv de sectorale"},{"id":"e9","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-44bc9a532521fa46c0273ac3","quote":"tussenkomst toe als het centrum beschikt over een"},{"id":"e10","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"op 1 september 2021 en eindigt op 31 december"},{"id":"e11","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-d23c1f7b072a5a3b99b2cf34","quote":"Inhoudstafel van 30 januari 2023"},{"id":"e12","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"a) de als bijlage 1 overgenomen collectieve arbeidsovereenkomst van 16 december 2021"},{"id":"e13","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-a17050e697340b125590ae0d","quote":"(Overeenkomst geregistreerd op 8 maart 2022 onder het nummer 170940/CO/124)"},{"id":"e14","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"b) de als bijlage 2 overgenomen collectieve arbeidsovereenkomst van 12 mei 2022"},{"id":"e15","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e16","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan"},{"id":"e17","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e18","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"op 1 september 2021 en eindigt op 31 december 1er septembre 2021 et prend fin le 31 décembre\n2022."}],"actor":{"text":"PC 124 employer seeking the sector interventions for weekday training under arts. 30 and 31.","evidenceIds":["e1","e2"]},"action":{"text":"Must have the vocational training organised by a training centre with structural sector recognition that falls under one of the listed public and sector partners.","evidenceIds":["e3","e4","e5","e6","e7"]},"conditions":[{"text":"Listed partners: VDAB, Forem, Bruxelles-Formation, Arbeitsamt, BRC Bouw, IFAPME, SYNTRA, EFPME, IAWM, Confederatie Bouw, Bouwunie and FEMA.","evidenceIds":["e5","e6","e7"]}],"exceptions":[{"text":"Art. 32 § 3 (context): training by another centre also qualifies if the centre has (or has obtained) a recognition granted by Constructiv.","evidenceIds":["e8","e9"]}],"timing":[{"text":"CAO in force from 1 September 2021 to 31 December 2022.","evidenceIds":["e10"]},{"text":"Generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023): art. 1 a) declares binding this agreement, reproduced as annex 1 (registered 8 March 2022 under 170940/CO/124); art. 1 b) declares binding the amending agreement of 12 May 2022 (174205/CO/124), reproduced as annex 2. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the agreement's entry into force but never more than one year before its publication, so the general binding effect runs from 30 January 2022, not from 1 September 2021; from 1 September 2021 to 29 January 2022 the agreement (and the amending agreement of 12 May 2022, retroactive to 1 September 2021) bound the signatory organisations and their member employers (art. 19).","evidenceIds":["e11","e12","e13","e14","e15","e16","e17"]}],"limitations":["Research package rq-b9c66c362c8b6832caa6190ede0554e2 (assigned passage p-7f7747f87da9b471522389b4, art. 32 § 1; § 3 (p-44bc9a532521fa46c0273ac3) is context).","'FEMA' is on the next extracted line of the same passage and is not quoted. Art. 32 § 2 (context, not cited) extends the reimbursement-subrogation system to in-company training hours eligible for a regional intervention, with the same exclusion of employers in debt to Constructiv.","Condition for sector money only; it does not restrict which training an employer may organise.","Sectoral collective agreement (CAO) of Joint Committee 124 of 16 December 2021 on the organisation of training and employment schemes (170940/CO/124; deposited 21 December 2021, registered 8 March 2022), as deposited; it is not legislation. Binding status: made generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023, numac 2022205126; archived as pc124-training-cao-2021-binding-royal-decree-2022-10-07), whose art. 1 declares binding this agreement as annex 1 and the amending agreement of 12 May 2022 (174205/CO/124) as annex 2; this confirms the date FOD WASO's agreement search gave. The amending agreement only replaces art. 37 (scope of the master-mentor track), in force 1 September 2021. A word-level comparison on 9 December 2026 of the Dutch annex 1 with the deposited Dutch text found editorial differences only ('Art.' for 'Artikel', 'collectieve arbeidsovereenkomst' for 'cao', amounts written as '700 EUR' or '10,00 EUR' for '€ 700' or '€ 10'), so the deposited-text quotes stand; the French Gazette text (pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr, Moniteur belge of 30 January 2023, numac 2022205126) was read on 2026-12-11 and agrees with the Dutch annex on art. 32 §§ 1 and 3.","Art. 75 (context passage p-24eb0f022bb574667f1d0703): fixed term from 1 September 2021 to 31 December 2022; the agreement keeps its effect for the duration of agreements concluded during that period under Title II and Title III chapter 5 (master-mentor scheme). From 1 January 2023 the successor CAO of 26 June 2023 (181689/CO/124, archived as pc124-cao-2023-06-26-training-employment, extended to 31 December 2026) governs the same schemes; a search of its text found no explicit reference to the 2021 agreement. This proposition is therefore historical (training years 2021-2022), useful only for payroll and training history.","Successor rule from 1 January 2023: proposition lk-2ddce50b-e64a-4b69-b877-cfe99d5a6998 (CAO of 26 June 2023); not compared line by line beyond the points noted.","The archived PDF is a two-column Dutch/French text extracted line by line; each evidence quote is a fragment of the Dutch column on one extracted line and keeps OCR errors exactly as extracted (for example 'artikelivan' for 'artikel 1 van', 'Artikel15' without a space). Check the original PDF visually before relying on numbers.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: the binding-status timing entry now applies art. 32 of the Act of 5 December 1968 (e15, e16, e17): the decree published on 30 January 2023 makes the agreement generally binding from 30 January 2022, not from 1 September 2021; before that date it bound the signatory organisations and their members (art. 19), and whether it bound other PC 124 employers in that period (for example under art. 26 of the Act) is not established. Under art. 33 the binding decree of a fixed-term agreement ceases to have effect when its term expires (31 December 2022); whether the general binding effect covers annexes surviving under art. 75 after that date is not settled by the texts read and stays unknown. The stale note that the French Gazette text could not be read was replaced: it is archived and was read."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-09-01","evidenceIds":["e18"],"note":"Art. 75: the agreement is in force from 1 September 2021. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e18"],"note":"Exclusive. Art. 75: the agreement ends on 31 December 2022. Under the same article it keeps effect for mentor tracks concluded in that period."},"verifiedOn":"2026-12-24"}}
```

## lk-2ddce50b-e64a-4b69-b877-cfe99d5a6998

- inputSha256: `9dae7ecc8069f7a154bcbc777760667109ba3e83d2fb0c31f3c61a9808c9dd20`
- dependencyDigests: `{}`
- passages: pc124-cao-2023-06-26-training-employment/p-53a808f4efa22ff7308ad4c5 (context), pc124-cao-2023-06-26-training-employment/p-2a7997c632725b28a88f3fb5 (cited), pc124-cao-2023-06-26-training-employment/p-9bc6f18d92d2fd75a790d9b3 (context), pc124-cao-2023-06-26-training-employment/p-1ab6c7e8bd6c849da226292c (context), pc124-cao-2023-06-26-training-employment/p-305310cd15881806304c1f95 (cited), pc124-cao-2023-06-26-training-employment/p-50f4bc26d834f223de491dff (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-b5198522dfd29a11290768f2 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-2c100c88cccbc40878edc7d1 (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-5d5f9851b9e9c4b65444fe68 (context), pc124-cao-2023-06-26-training-employment/p-9fb7d284a495a802198491a8 (context), pc124-cao-2023-06-26-training-employment/p-eef3771984463551c03ab672 (cited), pc124-cao-2023-06-26-training-employment/p-69fe3e9e0e4319bac229fec4 (context), pc124-cao-2023-06-26-training-employment/p-06f7b443cc2fdffdc8cd18b7 (context), pc124-cao-2023-06-26-training-employment/p-53ed9a995914087194b61d69 (cited), pc124-cao-2023-06-26-training-employment/p-98453b9a1e91ce56dc999ca0 (context), pc124-cao-2023-06-26-training-employment/p-dfb4f4878b6e00b444138bc1 (context), pc124-cao-2023-06-26-training-employment/p-17881dc80a0a02a7e6d4c7a5 (cited), pc124-cao-2023-06-26-training-employment/p-1cf8d2a2b908a6fecc3002d6 (context), pc124-cao-2023-06-26-training-employment/p-1f69a1b81527a627d3ce11ab (cited), pc124-cao-2023-06-26-training-employment/p-50c3905ee5bfae91ddbb233f (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-e18c42587ddaa2f9ade6ebe8 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-6e3e2857f626a447929f0a1b (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-c54ba54530c301a1630269e6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2ddce50b-e64a-4b69-b877-cfe99d5a6998","kind":"obligation","title":"PC 124 training CAO 2023 art. 40 §§ 1 and 3: the sector training interventions of arts. 38-39 require training by a structurally recognised centre of the listed partners or, except for digital training, another centre recognised by Constructiv","actor":{"text":"PC 124 company seeking the sector interventions of arts. 38-39 for vocational training.","evidenceIds":["e1"]},"action":{"text":"The training must be organised by a training centre with structural sector recognition under the authority of the listed public and sector partners (VDAB, Forem, Bruxelles-Formation, Arbeitsamt, Construcity.Brussels, IFAPME, SYNTRA, EFPME, IAWM, Embuild, Bouwunie, FEMA).","evidenceIds":["e1","e2","e3"]},"exceptions":[{"text":"For other training centres, Constructiv grants the intervention if the centre has or obtained a Constructiv recognition. This route does not apply to digital training: under art. 29 a digital training qualifies for sector support only if given by a centre with structural sector recognition within the meaning of art. 40 § 1, art. 32 requires the digital modules to be recognised by Constructiv, and art. 33 § 2 allows the art. 38-39 interventions only for digital trainings meeting that chapter's conditions.","evidenceIds":["e4","e5","e7","e8","e9","e10"]}],"timing":[{"text":"Valid within the CAO's term, extended to 31 December 2026.","evidenceIds":["e6"]}],"limitations":["Research package rq-e0f8ed87fc5fc2c1b00b48a753350611 (batch P1-039).","Source is the deposited PC 124 collective agreement of 26 June 2023 on training and employment schemes (181689/CO/124) with the registry's erratum; a collective agreement, not legislation. The source title records a binding royal decree of 12 August 2024 that is not in the archived copy. Art. 82 § 1: fixed term 1 January 2023-31 December 2024, extended to 31 December 2026 by the agreements of 3 July 2025, 11 December 2025 and 5 February 2026 (made binding by royal decrees of 11 January 2026, 30 March 2026 and 27 August 2026 respectively, all archived; the agreement of 5 February 2026 also inserts art. 42/1 on monitoring of winter training); art. 1 and Title III chapter 1 (arts. 17-18) are indefinite (art. 82 § 2). What applies from 1 January 2027 is unknown. Financial interventions depend on the separate financing CAO and Constructiv's budget.","Art. 40 § 2 is not covered by this record: for in-company training hours that can receive a regional or community intervention, the sector remboursement-subrogation system of art. 39 § 2 also applies (employers owing Constructiv are excluded). Whether such hours must also meet § 1 or § 3 is not stated and stays unknown.","LR5 improvement 2026-12-11: the art. 40 § 3 exception now states that it does not apply to digital training (arts. 29, 32 and 33 § 2); the title no longer says 'only' and art. 40 § 2 (in-company training hours with regional or community support) is recorded as uncovered.","Research proposition only (PROPOSED, review null), not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-2a7997c632725b28a88f3fb5","quote":"Artikel 40. § 1. Om in aanmerking te komen voor Article 40. § 1er• Pour ouvrir le droit aux"},{"id":"e2","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-2a7997c632725b28a88f3fb5","quote":"opleidingscentrum dat over een structurele de formation disposant d'un agrément sectoriel"},{"id":"e3","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-2a7997c632725b28a88f3fb5","quote":"partners valt: VDAB, Forem, Bruxelles-Formation, Formation, Arbeitsamt, Construcity. Brussels,"},{"id":"e4","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-305310cd15881806304c1f95","quote":"§ 3. Bij opleidingen die verstrekt worden door § 3. Pour les formations dispensées par d'autres"},{"id":"e5","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-305310cd15881806304c1f95","quote":"tussenkomst toe als het centrum beschikt over een lorsque le centre dispose ou a obtenu un agrément"},{"id":"e6","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-2c100c88cccbc40878edc7d1","quote":"§ 3. De huidige overeenkomst verlengt de geldigheidsduur nogmaals tot 31 december 2026 van de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de organisatie van opleidings- en tewerkstellingsstelsels (registratienummer : 181689/CO/124) en wijzigt deze overeenkomst."},{"id":"e7","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-eef3771984463551c03ab672","quote":"sectorale ondersteuning in aanmerking indien zij droit à une intervention sectorielle, elle doit être"},{"id":"e8","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-eef3771984463551c03ab672","quote":"een structurele sectorale erkenning in de zin van sectoriel structurel au sens de l'article 40, § 1er."},{"id":"e9","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-53ed9a995914087194b61d69","quote":"§ 2. Alleen de digitale opleidingen die aan de § 2. Seules les formations digitales qui répondent"},{"id":"e10","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-17881dc80a0a02a7e6d4c7a5","quote":"Artikel 32. De digitale opleidingsmodules moeten Article 32. Les modules de formations digitales"},{"id":"e11","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-1f69a1b81527a627d3ce11ab","quote":"bepaalde duur. Zij treedt in werking op 1 januari janvier 2023 et prend fin le 31 décembre 2024.\n2023 en verstrijkt op 31 december 2024."},{"id":"e12","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-6e3e2857f626a447929f0a1b","quote":"Zij treedt in werking op 1 januari 2023 en verstrijkt op 31 december 2026"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e11"],"note":"Art. 82, para. 1: the fixed-term parts of the agreement are in force from 1 January 2023. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e12"],"note":"Exclusive. Art. 82, para. 1, as replaced by the agreement of 5 February 2026: the fixed-term parts expire on 31 December 2026. The original end date was 31 December 2024."},"verifiedOn":"2026-12-24"}}
```

## lk-31f532fd-c2d3-4e0f-b8de-e5086754a1e4

- inputSha256: `ae3070a4406d0cab7ab4beb8aff1ad7539e5fbf79b9dd1f4c0b80146e93f7016`
- dependencyDigests: `{}`
- passages: pc124-training-employment-cao-2021-12-16/p-de3b9b5f9c91bed4f2911e1b (context), pc124-training-employment-cao-2021-12-16/p-f13288f8beaabddfc8a2ddc3 (cited), pc124-training-employment-cao-2021-12-16/p-d4e80f620d18249fd0cbd841 (context), pc124-training-employment-cao-2021-12-16/p-dcd28753feee47b36bf29cc4 (context), pc124-training-employment-cao-2021-12-16/p-16097ccd07911e2f09efefd0 (cited), pc124-training-employment-cao-2021-12-16/p-f6266986032ed9b460f95ccf (context), pc124-training-employment-cao-2021-12-16/p-dbc951de9dbd883139962086 (context), pc124-training-employment-cao-2021-12-16/p-24eb0f022bb574667f1d0703 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-d23c1f7b072a5a3b99b2cf34 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eb3a2d1677a64b7bcf231253 (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-b44c42ae752b8896aed383dc (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-a17050e697340b125590ae0d (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eac2f8ce51a973bfacd70aed (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-31f532fd-c2d3-4e0f-b8de-e5086754a1e4","kind":"threshold","title":"PC 124 training CAO 2021 art. 21 (historical, 2021-2022): sector-funded weekday training capped at 140 hours per worker per year (1 September-31 August)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-f13288f8beaabddfc8a2ddc3","quote":"Artikel 21. Het geheel van opleidingsprogramma's,"},{"id":"e2","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-f13288f8beaabddfc8a2ddc3","quote":"waarvoor een sectorale financiering wordt"},{"id":"e3","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-f13288f8beaabddfc8a2ddc3","quote":"van 140 uur per werknemer en per jaar. Het jaar"},{"id":"e4","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-f13288f8beaabddfc8a2ddc3","quote":"loopt van 1 september tot 31 augustus van het"},{"id":"e5","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-16097ccd07911e2f09efefd0","quote":"minimaal4 uur en maximaal140 uur."},{"id":"e6","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"op 1 september 2021 en eindigt op 31 december"},{"id":"e7","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-d23c1f7b072a5a3b99b2cf34","quote":"Inhoudstafel van 30 januari 2023"},{"id":"e8","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"a) de als bijlage 1 overgenomen collectieve arbeidsovereenkomst van 16 december 2021"},{"id":"e9","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-a17050e697340b125590ae0d","quote":"(Overeenkomst geregistreerd op 8 maart 2022 onder het nummer 170940/CO/124)"},{"id":"e10","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"b) de als bijlage 2 overgenomen collectieve arbeidsovereenkomst van 12 mei 2022"},{"id":"e11","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e12","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan"},{"id":"e13","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e14","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"op 1 september 2021 en eindigt op 31 december 1er septembre 2021 et prend fin le 31 décembre\n2022."}],"actor":{"text":"PC 124 employer requesting sector funding for weekday training programmes in its training plan.","evidenceIds":["e1","e2"]},"action":{"text":"The training programmes for which sector funding is requested may not exceed 140 hours per worker per year.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Context (art. 20 § 2): each programme in the company training plan lasts at least 4 and at most 140 hours.","evidenceIds":["e5"]}],"timing":[{"text":"The year runs from 1 September to 31 August of the following calendar year.","evidenceIds":["e4"]},{"text":"CAO in force from 1 September 2021 to 31 December 2022.","evidenceIds":["e6"]},{"text":"Generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023): art. 1 a) declares binding this agreement, reproduced as annex 1 (registered 8 March 2022 under 170940/CO/124); art. 1 b) declares binding the amending agreement of 12 May 2022 (174205/CO/124), reproduced as annex 2. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the agreement's entry into force but never more than one year before its publication, so the general binding effect runs from 30 January 2022, not from 1 September 2021; from 1 September 2021 to 29 January 2022 the agreement (and the amending agreement of 12 May 2022, retroactive to 1 September 2021) bound the signatory organisations and their member employers (art. 19).","evidenceIds":["e7","e8","e9","e10","e11","e12","e13"]}],"quantities":[{"text":"Maximum 140 hours per worker per training year.","evidenceIds":["e3"]}],"limitations":["Research package rq-b9c66c362c8b6832caa6190ede0554e2 (assigned passage p-f13288f8beaabddfc8a2ddc3, art. 21; art. 20 § 2 (p-16097ccd07911e2f09efefd0) is context).","The cap limits sector funding requests, not the training hours an employer may organise at its own cost. Training hours are paid as normal wage by the employer (art. 29, context, not cited).","For Flie: a per-worker counter of sector-funded training hours per 1 September-31 August year would be needed to warn before the cap; not an application rule.","Sectoral collective agreement (CAO) of Joint Committee 124 of 16 December 2021 on the organisation of training and employment schemes (170940/CO/124; deposited 21 December 2021, registered 8 March 2022), as deposited; it is not legislation. Binding status: made generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023, numac 2022205126; archived as pc124-training-cao-2021-binding-royal-decree-2022-10-07), whose art. 1 declares binding this agreement as annex 1 and the amending agreement of 12 May 2022 (174205/CO/124) as annex 2; this confirms the date FOD WASO's agreement search gave. The amending agreement only replaces art. 37 (scope of the master-mentor track), in force 1 September 2021. A word-level comparison on 9 December 2026 of the Dutch annex 1 with the deposited Dutch text found editorial differences only ('Art.' for 'Artikel', 'collectieve arbeidsovereenkomst' for 'cao', amounts written as '700 EUR' or '10,00 EUR' for '€ 700' or '€ 10'), so the deposited-text quotes stand; the French Gazette text (pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr, Moniteur belge of 30 January 2023, numac 2022205126) was read on 2026-12-11 and agrees with the Dutch annex on arts. 20 § 2 and 21.","Art. 75 (context passage p-24eb0f022bb574667f1d0703): fixed term from 1 September 2021 to 31 December 2022; the agreement keeps its effect for the duration of agreements concluded during that period under Title II and Title III chapter 5 (master-mentor scheme). From 1 January 2023 the successor CAO of 26 June 2023 (181689/CO/124, archived as pc124-cao-2023-06-26-training-employment, extended to 31 December 2026) governs the same schemes; a search of its text found no explicit reference to the 2021 agreement. This proposition is therefore historical (training years 2021-2022), useful only for payroll and training history.","Successor rule from 1 January 2023: proposition lk-47888a71-8740-498c-8e8b-e25fb4cfd131 (CAO of 26 June 2023); not compared line by line beyond the points noted.","The archived PDF is a two-column Dutch/French text extracted line by line; each evidence quote is a fragment of the Dutch column on one extracted line and keeps OCR errors exactly as extracted (for example 'artikelivan' for 'artikel 1 van', 'Artikel15' without a space). Check the original PDF visually before relying on numbers.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: the binding-status timing entry now applies art. 32 of the Act of 5 December 1968 (e11, e12, e13): the decree published on 30 January 2023 makes the agreement generally binding from 30 January 2022, not from 1 September 2021; before that date it bound the signatory organisations and their members (art. 19), and whether it bound other PC 124 employers in that period (for example under art. 26 of the Act) is not established. Under art. 33 the binding decree of a fixed-term agreement ceases to have effect when its term expires (31 December 2022); whether the general binding effect covers annexes surviving under art. 75 after that date is not settled by the texts read and stays unknown. The stale note that the French Gazette text could not be read was replaced: it is archived and was read."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-09-01","evidenceIds":["e14"],"note":"Art. 75: the agreement is in force from 1 September 2021. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e14"],"note":"Exclusive. Art. 75: the agreement ends on 31 December 2022. Under the same article it keeps effect for mentor tracks concluded in that period."},"verifiedOn":"2026-12-24"}}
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

## lk-4b5f52e6-c84b-41c2-b346-cf17f4ac4da6

- inputSha256: `9aaa3bf52d63721e028fd6b865b3a793c788214c44cb1cb6704a9afad5f206e9`
- dependencyDigests: `{}`
- passages: pc124-conditions-cao-2011-binding-2012-09-20-b/p-e778c38b2a904a9897916ce4 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-ec7249aec97e19f7e38d8404 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-8140ed3b1b7fad253d73b878 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-7064d8d68c5cadf4162bd44f (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-7e2d08947078792eb5449932 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-1e59f9feb379e19c1b7ba894 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-e8339f9fef16ab37d05bfbe6 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-d0bb91de9c5c1a52346cfb3c (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-12ed61cf2ec46070a1b14e99 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-37b83310721b7986d222f4a6 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-466a897a879c0182a404f445 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4b5f52e6-c84b-41c2-b346-cf17f4ac4da6","kind":"financial","title":"PC 124 working conditions 2009-2010 (CAO 13 October 2011, art. 23 B; expired): supplements for arduous work (4 to 50 percent) and compressed-air work (50 to 300 percent with shift limits); employer supplies boots or waders","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-ec7249aec97e19f7e38d8404","quote":"zijn de aangegeven loonbijslagen wegens de bijzondere aard van deze werken alleen maar verschuldigd voor de tijd waarin bedoelde werken worden uitgevoerd."},{"id":"e2","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-8140ed3b1b7fad253d73b878","quote":"Werkzaamheden van arbeiders belast met werken van effectieve dakbedekking . . . . . 4"},{"id":"e3","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-8140ed3b1b7fad253d73b878","quote":"Het hanteren van de betonbreker, het mechanische heiblok of de pneumatische hamer . . . . . 10"},{"id":"e4","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-8140ed3b1b7fad253d73b878","quote":"Bedienen van een pneumatische boorhamer of betonbreker van minstens 15 kilo . . . . . 15"},{"id":"e5","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-8140ed3b1b7fad253d73b878","quote":"Bestratingwerken . . . . . 10"},{"id":"e6","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-8140ed3b1b7fad253d73b878","quote":"- binnen . . . . . 50"},{"id":"e7","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-8140ed3b1b7fad253d73b878","quote":"0 tot 1.250 g/cm2 . . . . . 50"},{"id":"e8","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-8140ed3b1b7fad253d73b878","quote":"2.501 tot 3.000 g/cm2 . . . . . 300"},{"id":"e9","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-7064d8d68c5cadf4162bd44f","quote":"0 tot 1.250 g/cm2 : 3 ploegen van 8 uur"},{"id":"e10","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-7064d8d68c5cadf4162bd44f","quote":"2.501 tot 3.000 g/cm2 : 8 ploegen van 3 uur"},{"id":"e11","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-7064d8d68c5cadf4162bd44f","quote":"Voor de werken waarbij men zich bedient van botten of dijlaarzen, moeten deze door de werkgever verschaft worden."},{"id":"e12","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-e8339f9fef16ab37d05bfbe6","quote":"regelt de arbeidsvoorwaarden voor de periode van 1 januari 2009 tot 31 december 2010."},{"id":"e13","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-37b83310721b7986d222f4a6","quote":"Ze treedt in werking op 1 januari 2009 en houdt op van kracht te zijn op 31 december 2010."}],"actor":{"text":"PC 124 employer whose workers perform the arduous or troublesome work listed in art. 23 B, including work in compressed air.","evidenceIds":["e2","e7"]},"action":{"text":"Pays the listed percentage supplement only for the time spent on that work; for compressed-air work, organises the shifts per pressure band; supplies boots or waders where the work requires them.","evidenceIds":["e1","e9","e10","e11"]},"conditions":[{"text":"Examples: effective roofing 4%; concrete breaker, mechanical pile driver or pneumatic hammer 10%; pneumatic drill or breaker of at least 15 kg 15%; paving 10%; thermal lance indoors 50%. Compressed air: 50% (0-1,250 g/cm2) up to 300% (2,501-3,000 g/cm2).","evidenceIds":["e2","e3","e4","e5","e6","e7","e8"]},{"text":"Compressed-air shifts: 3 shifts of 8 hours at 0-1,250 g/cm2 up to 8 shifts of 3 hours at 2,501-3,000 g/cm2.","evidenceIds":["e9","e10"]}],"timing":[{"text":"Applied from 1 January 2009 to 31 December 2010.","evidenceIds":["e12","e13"]}],"quantities":[{"text":"Supplements 4% to 300%; shift lengths 8 to 3 hours by pressure band.","evidenceIds":["e2","e8","e9","e10"]}],"limitations":["Research package rq-3d1fe61a3d79dea409b63fa1cd7eaf0e (batch P1-041). Assigned passage(s): p-8140ed3b1b7fad253d73b878 and p-7064d8d68c5cadf4162bd44f (art. 23 B); p-ec7249aec97e19f7e38d8404 (art. 23 A) is context.","Source: Official Gazette text (table of contents of 16 October 2012, Numac 2012012039) of the royal decree of 20 September 2012 declaring generally binding the PC 124 collective agreement of 13 October 2011 on working conditions 2009-2010 (registered 14 November 2011 under 106850/CO/124), reproduced as its annex. The decree is legislation; the annexed text is a sectoral collective agreement made generally binding. Art. 1 § 2 and art. 35: the agreement regulates working conditions for 1 January 2009 to 31 December 2010, is concluded for a fixed term and replaces the agreements of 21 June 2007 and 14 May 2009. It expired on 31 December 2010 (repository status SUPERSEDED). The open-ended agreement of 13 October 2011 on working conditions from 1 January 2011, made binding by a royal decree of the same date, is archived as pc124-conditions-cao-2011-binding-2012-09-20-a and its equivalent provisions have separate propositions. This proposition is historical only and does not state current law.","Art. 23 A (unhealthy work, 10-100%) was read as context and is not proposed. The 50% cap on combined supplements (art. 24) is in the art. 22 proposition. The 2011 equivalent is lk-4126323b. Compressed-air work is also governed by welfare-at-work law, not checked here.","HTML Gazette text extracted per block; characters such as é and § are partly replaced by '�' in the extraction and quotes stop before them; OCR errors (for example 'ais' for 'als', 'nninimumlonen') are kept exactly.","For Flie: historical value only (wage, allowance or rule as applied in 2009-2010, for example when correcting old records); current rules come from later PC 124 agreements.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-15: binding force for 2009-2010 qualified. The royal decree of 20 September 2012 appears in the Official Gazette of 16 October 2012 (p-8c6138092bfe9397c4fe90dc). Under art. 32 of the Act of 5 December 1968 (p-0bdd4ed71d11f396d4bbc92d) a binding decree takes effect from the agreement's entry into force but can never reach back more than one year before its publication, so not before 16 October 2011; under art. 33 (p-6f9801d9ef90a1d85a94b6e4) the binding decree of a fixed-term agreement ceases to have effect when that term expires, and this agreement is fixed-term and ended on 31 December 2010 (art. 35, p-37b83310721b7986d222f4a6). General binding force for 2009-2010 is therefore doubtful, and 'made generally binding' in the source line and 'Applied from 1 January 2009 to 31 December 2010' in timing must be read with that limit. Whether and on what basis the agreement bound a given employer in 2009-2010 (for example as an ordinary agreement under arts. 19 and 26 of the Act, given that it was concluded only on 13 October 2011, or through the agreements of 21 June 2007 and 14 May 2009 it replaces) was not analysed and stays unknown; do not rely on the decree for employers not otherwise bound. Same limit as in lk-f32cc4e9."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-01-01","evidenceIds":["e13"],"note":"Art. 35: the agreement takes effect on 1 January 2009. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2011-01-01","evidenceIds":["e13"],"note":"Exclusive. Art. 35: the agreement ceases to have effect on 31 December 2010."},"verifiedOn":"2026-12-24"}}
```

## lk-52e05ac6-9365-4576-908b-53c657fbc87d

- inputSha256: `30f06af29670df52df775158641ad6f75a46d751c6e30fe3f9f8b456f93854b1`
- dependencyDigests: `{}`
- passages: pc124-cao-2023-06-26-training-employment/p-2b9cdf98b703bb32d339ba3a (context), pc124-cao-2023-06-26-training-employment/p-bd21b38d336f5a72df6f8f96 (cited), pc124-cao-2023-06-26-training-employment/p-578c11adc30f2f026e0cd908 (cited), pc124-cao-2023-06-26-training-employment/p-874edf3fb28c304322bf1ac0 (context), pc124-cao-2023-06-26-training-employment/p-722e8be5285667509d901cf0 (cited), pc124-cao-2023-06-26-training-employment/p-76ac2562f622e59c80c1413a (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-b5198522dfd29a11290768f2 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-2c100c88cccbc40878edc7d1 (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-5d5f9851b9e9c4b65444fe68 (context), pc124-cao-2023-06-26-training-employment/p-1cf8d2a2b908a6fecc3002d6 (context), pc124-cao-2023-06-26-training-employment/p-1f69a1b81527a627d3ce11ab (cited), pc124-cao-2023-06-26-training-employment/p-50c3905ee5bfae91ddbb233f (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-e18c42587ddaa2f9ade6ebe8 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-6e3e2857f626a447929f0a1b (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-c54ba54530c301a1630269e6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-52e05ac6-9365-4576-908b-53c657fbc87d","kind":"obligation","title":"PC 124 training CAO 2023 art. 6: to use the sector training schemes the employer completes the training table, returned via the local employers' organisation to the Constructiv regional manager","actor":{"text":"PC 124 employer wishing to use the training and employment schemes of the CAO.","evidenceIds":["e1"]},"action":{"text":"Must use and complete the training table; the first application to use one of the schemes is treated as the training table.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"The table is distributed by local employers' organisations; once completed it is returned to a local employers' organisation, which forwards it to the competent Constructiv regional manager.","evidenceIds":["e4","e5"]},{"text":"Context (art. 6 § 4): the employer consults the union delegation on how the schemes in the table are applied in the company.","evidenceIds":["e6"]}],"timing":[{"text":"Valid within the CAO's term, extended to 31 December 2026.","evidenceIds":["e7"]}],"limitations":["Research package rq-38c75107f0dfff927c644994a98723b3 (batch P1-039).","Source is the deposited PC 124 collective agreement of 26 June 2023 on training and employment schemes (181689/CO/124) with the registry's erratum; a collective agreement, not legislation. The source title records a binding royal decree of 12 August 2024 that is not in the archived copy. Art. 82 § 1: fixed term 1 January 2023-31 December 2024, extended to 31 December 2026 by the agreements of 3 July 2025, 11 December 2025 and 5 February 2026 (made binding by royal decrees of 11 January 2026, 30 March 2026 and 27 August 2026 respectively, all archived; the agreement of 5 February 2026 also inserts art. 42/1 on monitoring of winter training); art. 1 and Title III chapter 1 (arts. 17-18) are indefinite (art. 82 § 2). What applies from 1 January 2027 is unknown. Financial interventions depend on the separate financing CAO and Constructiv's budget.","Research proposition only (PROPOSED, review null), not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-bd21b38d336f5a72df6f8f96","quote":"Artikel 6. § 1. Om gebruik te kunnen maken van de Article 6. § 1er• Pour pouvoir accéder aux"},{"id":"e2","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-bd21b38d336f5a72df6f8f96","quote":"werkgever de opleidingstabel gebruiken en formation."},{"id":"e3","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-bd21b38d336f5a72df6f8f96","quote":"Wordt met de opleidingstabel gelijkgesteld de eer- Est assimilée au tableau de formation la première"},{"id":"e4","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-578c11adc30f2f026e0cd908","quote":"§ 2. Deze opleidingstabel bedoeld in § t, wordt ver- § 2. Le tableau de formation visé au § 1er est"},{"id":"e5","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-578c11adc30f2f026e0cd908","quote":"versorganisatie, die de opleidingstabel vervolgens tableau de formation ensuite au manager régional"},{"id":"e6","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-722e8be5285667509d901cf0","quote":"pleegt de werkgever de syndicale afvaardiging over l'employeur consulte la délégation syndicale sur"},{"id":"e7","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-2c100c88cccbc40878edc7d1","quote":"§ 3. De huidige overeenkomst verlengt de geldigheidsduur nogmaals tot 31 december 2026 van de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de organisatie van opleidings- en tewerkstellingsstelsels (registratienummer : 181689/CO/124) en wijzigt deze overeenkomst."},{"id":"e8","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-1f69a1b81527a627d3ce11ab","quote":"bepaalde duur. Zij treedt in werking op 1 januari janvier 2023 et prend fin le 31 décembre 2024.\n2023 en verstrijkt op 31 december 2024."},{"id":"e9","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-6e3e2857f626a447929f0a1b","quote":"Zij treedt in werking op 1 januari 2023 en verstrijkt op 31 december 2026"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e8"],"note":"Art. 82, para. 1: the fixed-term parts of the agreement are in force from 1 January 2023. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e9"],"note":"Exclusive. Art. 82, para. 1, as replaced by the agreement of 5 February 2026: the fixed-term parts expire on 31 December 2026. The original end date was 31 December 2024."},"verifiedOn":"2026-12-24"}}
```

## lk-6453bebd-f0ea-4ab2-8872-f51bf7e30a8f

- inputSha256: `be53252cbf379477ad85f0c8e7808b7ce867b1474fe02c79ccdb4ba0c3e45325`
- dependencyDigests: `{}`
- passages: pc124-cao-2023-06-26-training-employment/p-1ab6c7e8bd6c849da226292c (context), pc124-cao-2023-06-26-training-employment/p-305310cd15881806304c1f95 (cited), pc124-cao-2023-06-26-training-employment/p-50f4bc26d834f223de491dff (cited), pc124-cao-2023-06-26-training-employment/p-8501b18fc85e347f45b1ed25 (cited), pc124-cao-2023-06-26-training-employment/p-a4ed2c1628ee403dc0ba43cb (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-b5198522dfd29a11290768f2 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-2c100c88cccbc40878edc7d1 (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-5d5f9851b9e9c4b65444fe68 (context), pc124-cao-2023-06-26-training-employment/p-1cf8d2a2b908a6fecc3002d6 (context), pc124-cao-2023-06-26-training-employment/p-1f69a1b81527a627d3ce11ab (cited), pc124-cao-2023-06-26-training-employment/p-50c3905ee5bfae91ddbb233f (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-e18c42587ddaa2f9ade6ebe8 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-6e3e2857f626a447929f0a1b (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-c54ba54530c301a1630269e6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6453bebd-f0ea-4ab2-8872-f51bf7e30a8f","kind":"financial","title":"PC 124 training CAO 2023 art. 41: winter training at the employer's initiative; Constructiv refunds EUR 10 per hour, at most 160 hours per winter period","actor":{"text":"PC 124 employer that takes the initiative to use the winter-training scheme coordinated by Constructiv.","evidenceIds":["e1"]},"action":{"text":"May use the scheme without first exhausting its weekday-training rights; Constructiv refunds the employer a flat amount per hour of training actually followed at a structurally recognised centre.","evidenceIds":["e1","e2","e3","e4"]},"exceptions":[{"text":"If the centre provides the training free of charge, Constructiv pays the EUR 10 directly to the centre, which must submit the programme and cost structure in advance.","evidenceIds":["e6","e7"]}],"timing":[{"text":"Valid within the CAO's term, extended to 31 December 2026.","evidenceIds":["e8"]}],"quantities":[{"text":"EUR 10.00 per hour actually followed, maximum 160 hours per winter period.","evidenceIds":["e4","e5"]}],"limitations":["Research package rq-e0f8ed87fc5fc2c1b00b48a753350611 (batch P1-039).","Source is the deposited PC 124 collective agreement of 26 June 2023 on training and employment schemes (181689/CO/124) with the registry's erratum; a collective agreement, not legislation. The source title records a binding royal decree of 12 August 2024 that is not in the archived copy. Art. 82 § 1: fixed term 1 January 2023-31 December 2024, extended to 31 December 2026 by the agreements of 3 July 2025, 11 December 2025 and 5 February 2026 (made binding by royal decrees of 11 January 2026, 30 March 2026 and 27 August 2026 respectively, all archived; the agreement of 5 February 2026 also inserts art. 42/1 on monitoring of winter training); art. 1 and Title III chapter 1 (arts. 17-18) are indefinite (art. 82 § 2). What applies from 1 January 2027 is unknown. Financial interventions depend on the separate financing CAO and Constructiv's budget.","'Winter period' is not defined in the passages read. Art. 41 § 2 (cited) limits winter training to structurally recognised centres of the listed partners; the art. 40 § 3 route for other centres does not appear to apply.","Research proposition only (PROPOSED, review null), not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-305310cd15881806304c1f95","quote":"Artikel41. § 1. De werkgever die het initiatief Article 41. § 1er. L'employeur qui prend l'initiative"},{"id":"e2","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-305310cd15881806304c1f95","quote":"toepassen zonder te moeten wachten tot de régime sans attendre d'avoir épuisé le droit de"},{"id":"e3","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-50f4bc26d834f223de491dff","quote":"§ 2. De winteropleiding kan enkel worden § 2. La formation hivernale ne peut être organisée"},{"id":"e4","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-8501b18fc85e347f45b1ed25","quote":"betaalt aan de werkgever een forfaitair bedrag van compétent. Constructiv rembourse à l'employeur"},{"id":"e5","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-8501b18fc85e347f45b1ed25","quote":"met een maximum van 160 uur per winterperiode. formation effectivement suivie avec un maximum"},{"id":"e6","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-8501b18fc85e347f45b1ed25","quote":"gratis door het opleidingscentrum wordt organisée gratuitement par le centre de formation,"},{"id":"e7","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-8501b18fc85e347f45b1ed25","quote":"opleidingsprogramma en de kostenstructuur programme de la formation et la structure du coût."},{"id":"e8","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-2c100c88cccbc40878edc7d1","quote":"§ 3. De huidige overeenkomst verlengt de geldigheidsduur nogmaals tot 31 december 2026 van de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de organisatie van opleidings- en tewerkstellingsstelsels (registratienummer : 181689/CO/124) en wijzigt deze overeenkomst."},{"id":"e9","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-1f69a1b81527a627d3ce11ab","quote":"bepaalde duur. Zij treedt in werking op 1 januari janvier 2023 et prend fin le 31 décembre 2024.\n2023 en verstrijkt op 31 december 2024."},{"id":"e10","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-6e3e2857f626a447929f0a1b","quote":"Zij treedt in werking op 1 januari 2023 en verstrijkt op 31 december 2026"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e9"],"note":"Art. 82, para. 1: the fixed-term parts of the agreement are in force from 1 January 2023. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e10"],"note":"Exclusive. Art. 82, para. 1, as replaced by the agreement of 5 February 2026: the fixed-term parts expire on 31 December 2026. The original end date was 31 December 2024."},"verifiedOn":"2026-12-24"}}
```

## lk-655e75b9-e1e0-4dd0-9c69-c6c048be0be8

- inputSha256: `28603923cf5f0f704e6ff132d68d3209f8d6fcbdd90f3040e57311d0f910ad92`
- dependencyDigests: `{}`
- passages: pc124-training-employment-cao-2021-12-16/p-44bc9a532521fa46c0273ac3 (context), pc124-training-employment-cao-2021-12-16/p-e6ec923666cf5e909b3a7840 (cited), pc124-training-employment-cao-2021-12-16/p-3370e2b03b034837c2aa3739 (cited), pc124-training-employment-cao-2021-12-16/p-f480da733cdbc1945baea741 (cited), pc124-training-employment-cao-2021-12-16/p-c6f0fe2586aaee893ca68cbc (context), pc124-training-employment-cao-2021-12-16/p-dbc951de9dbd883139962086 (context), pc124-training-employment-cao-2021-12-16/p-24eb0f022bb574667f1d0703 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-d23c1f7b072a5a3b99b2cf34 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eb3a2d1677a64b7bcf231253 (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-b44c42ae752b8896aed383dc (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-a17050e697340b125590ae0d (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eac2f8ce51a973bfacd70aed (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-655e75b9-e1e0-4dd0-9c69-c6c048be0be8","kind":"financial","title":"PC 124 training CAO 2021 art. 33 (historical, 2021-2022): winter training at the employer's initiative without first exhausting weekday-training rights; Constructiv refunds EUR 10 per hour, at most 160 hours per winter period","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-e6ec923666cf5e909b3a7840","quote":"Artikel 33. § 1. De werkgever die het initiatief neemt"},{"id":"e2","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-e6ec923666cf5e909b3a7840","quote":"winteropleidingen, waarvan de uitvoering wordt"},{"id":"e3","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-e6ec923666cf5e909b3a7840","quote":"toepassen zonder te moeten wachten tot de"},{"id":"e4","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-e6ec923666cf5e909b3a7840","quote":"uitputting van het recht van de onderneming op de"},{"id":"e5","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-3370e2b03b034837c2aa3739","quote":"§ 2. De winteropleiding kan enkel worden"},{"id":"e6","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-3370e2b03b034837c2aa3739","quote":"georganiseerd door een opleidingscentrum dat over"},{"id":"e7","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-f480da733cdbc1945baea741","quote":"§ 3. Constructiv neemt een deel van de kosten voor"},{"id":"e8","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-f480da733cdbc1945baea741","quote":"betaalt aan de werkgever een forfaitair bedrag van"},{"id":"e9","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-f480da733cdbc1945baea741","quote":"€ 10 per effectief gevolgd opleidingsuur terug, met"},{"id":"e10","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-f480da733cdbc1945baea741","quote":"een maximum van 160 uur per winterperiode."},{"id":"e11","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-f480da733cdbc1945baea741","quote":"gratis door het opleidingscentrum wordt"},{"id":"e12","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-f480da733cdbc1945baea741","quote":"georganiseerd, zal Constructiv dit bedrag van € 10"},{"id":"e13","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-f480da733cdbc1945baea741","quote":"Het opleidingscentrum moet op voorhand het"},{"id":"e14","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"op 1 september 2021 en eindigt op 31 december"},{"id":"e15","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-d23c1f7b072a5a3b99b2cf34","quote":"Inhoudstafel van 30 januari 2023"},{"id":"e16","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"a) de als bijlage 1 overgenomen collectieve arbeidsovereenkomst van 16 december 2021"},{"id":"e17","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-a17050e697340b125590ae0d","quote":"(Overeenkomst geregistreerd op 8 maart 2022 onder het nummer 170940/CO/124)"},{"id":"e18","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"b) de als bijlage 2 overgenomen collectieve arbeidsovereenkomst van 12 mei 2022"},{"id":"e19","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"op 1 september 2021 en eindigt op 31 december 1er septembre 2021 et prend fin le 31 décembre\n2022."},{"id":"e20","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e21","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan"},{"id":"e22","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"}],"actor":{"text":"PC 124 employer that takes the initiative to use the winter-training scheme coordinated by Constructiv.","evidenceIds":["e1","e2"]},"action":{"text":"May apply the scheme without waiting until the company's weekday-training rights (chapter 2) are exhausted; Constructiv bears part of the training cost by refunding the employer a flat amount per hour actually followed.","evidenceIds":["e3","e4","e7","e8","e9"]},"conditions":[{"text":"Context (art. 33 § 2): winter training can only be organised by a centre with structural sector recognition under the listed partners.","evidenceIds":["e5","e6"]}],"exceptions":[{"text":"If the training centre provides the training free of charge, Constructiv pays the EUR 10 directly to the centre, which must send the training programme and cost structure in advance.","evidenceIds":["e11","e12","e13"]}],"timing":[{"text":"CAO in force from 1 September 2021 to 31 December 2022.","evidenceIds":["e14"]},{"text":"Generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023): art. 1 a) declares binding this agreement, reproduced as annex 1 (registered 8 March 2022 under 170940/CO/124); art. 1 b) declares binding the amending agreement of 12 May 2022 (174205/CO/124), reproduced as annex 2. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the agreement's entry into force but never more than one year before its publication, so the general binding effect runs from 30 January 2022, not from 1 September 2021; from 1 September 2021 to 29 January 2022 the agreement (and the amending agreement of 12 May 2022, retroactive to 1 September 2021) bound the signatory organisations and their member employers (art. 19).","evidenceIds":["e15","e16","e17","e18","e20","e21","e22"]}],"quantities":[{"text":"EUR 10 per hour actually followed, maximum 160 hours per winter period.","evidenceIds":["e9","e10"]}],"limitations":["Research package rq-b9c66c362c8b6832caa6190ede0554e2 (assigned passages p-e6ec923666cf5e909b3a7840 and p-f480da733cdbc1945baea741, art. 33 §§ 1 and 3; § 2 (p-3370e2b03b034837c2aa3739) is context).","The list of partners in art. 33 § 2 is partly garbled in the PDF text layer (page 13, bottom). 'Winter period' is not defined in the passages read. Winter training interacts with temporary unemployment for bad weather (allowances paid during scheduled winter training do not reduce the construction-allowance credit under later CAOs); that link was not researched for 2021-2022.","For Flie: winter-training hours per worker per winter period would be the counted quantity; the refund goes to the employer, not to the worker.","Sectoral collective agreement (CAO) of Joint Committee 124 of 16 December 2021 on the organisation of training and employment schemes (170940/CO/124; deposited 21 December 2021, registered 8 March 2022), as deposited; it is not legislation. Binding status: made generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023, numac 2022205126; archived as pc124-training-cao-2021-binding-royal-decree-2022-10-07), whose art. 1 declares binding this agreement as annex 1 and the amending agreement of 12 May 2022 (174205/CO/124) as annex 2; this confirms the date FOD WASO's agreement search gave. The amending agreement only replaces art. 37 (scope of the master-mentor track), in force 1 September 2021. A word-level comparison on 9 December 2026 of the Dutch annex 1 with the deposited Dutch text found editorial differences only ('Art.' for 'Artikel', 'collectieve arbeidsovereenkomst' for 'cao', amounts written as '700 EUR' or '10,00 EUR' for '€ 700' or '€ 10'), so the deposited-text quotes stand; the French Gazette text is archived separately as pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr.","Art. 75 (context passage p-24eb0f022bb574667f1d0703): fixed term from 1 September 2021 to 31 December 2022; the agreement keeps its effect for the duration of agreements concluded during that period under Title II and Title III chapter 5 (master-mentor scheme). From 1 January 2023 the successor CAO of 26 June 2023 (181689/CO/124, archived as pc124-cao-2023-06-26-training-employment, extended to 31 December 2026) governs the same schemes; a search of its text found no explicit reference to the 2021 agreement. This proposition is therefore historical (training years 2021-2022), useful only for payroll and training history.","Successor rule from 1 January 2023: proposition lk-6453bebd-f0ea-4ab2-8872-f51bf7e30a8f (CAO of 26 June 2023); not compared line by line beyond the points noted.","The archived PDF is a two-column Dutch/French text extracted line by line; each evidence quote is a fragment of the Dutch column on one extracted line and keeps OCR errors exactly as extracted (for example 'artikelivan' for 'artikel 1 van', 'Artikel15' without a space). Check the original PDF visually before relying on numbers.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-09-01","evidenceIds":["e19"],"note":"Art. 75: the agreement is in force from 1 September 2021. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e19"],"note":"Exclusive. Art. 75: the agreement ends on 31 December 2022. Under the same article it keeps effect for mentor tracks concluded in that period."},"verifiedOn":"2026-12-24"}}
```

## lk-72b6266c-dd27-41f2-ab5f-db19907c521e

- inputSha256: `ea75e98e2eb9aed36a4d5d4a5a31857fbd266bf92516a868ccded394bf2cf154`
- dependencyDigests: `{}`
- passages: pc124-training-employment-cao-2021-12-16/p-ad1aa5a00544f4043f15c72d (context), pc124-training-employment-cao-2021-12-16/p-1545778ab61106865117c066 (cited), pc124-training-employment-cao-2021-12-16/p-bf0463d41abfed834c083a36 (context), pc124-training-employment-cao-2021-12-16/p-d4e83977ae0cf4c963569d58 (context), pc124-training-employment-cao-2021-12-16/p-0c8636933c496f96385c8696 (cited), pc124-training-employment-cao-2021-12-16/p-ab3d13a4ed9a1ff9bfc35116 (context), pc124-training-employment-cao-2021-12-16/p-95db7a1671508ce653c0b498 (cited), pc124-training-employment-cao-2021-12-16/p-0613d01be4c6951ec818f51c (context), pc124-training-employment-cao-2021-12-16/p-403ab7e8ec6d66c1fd6a6116 (context), pc124-training-employment-cao-2021-12-16/p-d34e974b62911e2f818487f1 (cited), pc124-training-employment-cao-2021-12-16/p-e6a9334d45901d53efca8c5e (context), pc124-training-employment-cao-2021-12-16/p-dbc951de9dbd883139962086 (context), pc124-training-employment-cao-2021-12-16/p-24eb0f022bb574667f1d0703 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-d23c1f7b072a5a3b99b2cf34 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eb3a2d1677a64b7bcf231253 (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-b44c42ae752b8896aed383dc (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-a17050e697340b125590ae0d (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eac2f8ce51a973bfacd70aed (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-72b6266c-dd27-41f2-ab5f-db19907c521e","kind":"exception","title":"PC 124 training CAO 2021 art. 55 § 3 (historical, 2021-2022): sector weekday-training intervention and paid-educational-leave advance (arts. 30-31) not cumulable with the sector employment or training premiums","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-1545778ab61106865117c066","quote":"bedoelde voordelen mogen niet worden"},{"id":"e2","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-1545778ab61106865117c066","quote":"gecumuleerd met de premies die werden"},{"id":"e3","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-1545778ab61106865117c066","quote":"§ 3. De bij artikels 30 en 31 van deze overeenkomst"},{"id":"e4","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-0c8636933c496f96385c8696","quote":"arbeidsovereenkomst regelt de toekenning van te-"},{"id":"e5","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-95db7a1671508ce653c0b498","quote":"Constructiv aan de bij artikel 1 bedoelde"},{"id":"e6","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-d34e974b62911e2f818487f1","quote":"regeling betaald educatief verlof georganiseerd"},{"id":"e7","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"op 1 september 2021 en eindigt op 31 december"},{"id":"e8","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-d23c1f7b072a5a3b99b2cf34","quote":"Inhoudstafel van 30 januari 2023"},{"id":"e9","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"a) de als bijlage 1 overgenomen collectieve arbeidsovereenkomst van 16 december 2021"},{"id":"e10","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-a17050e697340b125590ae0d","quote":"(Overeenkomst geregistreerd op 8 maart 2022 onder het nummer 170940/CO/124)"},{"id":"e11","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"b) de als bijlage 2 overgenomen collectieve arbeidsovereenkomst van 12 mei 2022"},{"id":"e12","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e13","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan"},{"id":"e14","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e15","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"op 1 september 2021 en eindigt op 31 december 1er septembre 2021 et prend fin le 31 décembre\n2022."}],"actor":{"text":"PC 124 employer applying for sector training support from Constructiv.","evidenceIds":["e5"]},"action":{"text":"HISTORICAL rule (1 September 2021 - 31 December 2022): The advantages of art. 30 (Constructiv's flat-rate intervention in weekday-training costs) and art. 31 (training recognised for paid educational leave, with the sector 'reimbursement-subrogation' scheme) may not be cumulated with the employment or training premiums set by the separate collective agreement referred to in art. 55 § 1.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"timing":[{"text":"Agreement in force 1 September 2021 to 31 December 2022.","evidenceIds":["e7"]},{"text":"Generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023): art. 1 a) declares binding this agreement, reproduced as annex 1 (registered 8 March 2022 under 170940/CO/124); art. 1 b) declares binding the amending agreement of 12 May 2022 (174205/CO/124), reproduced as annex 2. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the agreement's entry into force but never more than one year before its publication, so the general binding effect runs from 30 January 2022, not from 1 September 2021; from 1 September 2021 to 29 January 2022 the agreement (and the amending agreement of 12 May 2022, retroactive to 1 September 2021) bound the signatory organisations and their member employers (art. 19).","evidenceIds":["e8","e9","e10","e11","e12","e13","e14"]}],"limitations":["Research package rq-d708d598b8761c8a988612f635e0d84f. Passage p-1545778ab61106865117c066 (art. 55 § 3); arts. 30 § 1, 31 § 1 and 55 § 1 (p-95db7a1671508ce653c0b498, p-d34e974b62911e2f818487f1, p-0c8636933c496f96385c8696) are context outside the package. The separate premiums agreement referred to in art. 55 § 1 is not identified by date in the text and was not read.","PC 124 collective agreement (CAO) of 16 December 2021 on the organisation of training and employment schemes (170940/CO/124); a sectoral collective agreement, not legislation. Art. 75 (p-24eb0f022bb574667f1d0703): concluded for a fixed term, in force 1 September 2021 and ending 31 December 2022, but it keeps its effects for the duration of agreements concluded during that period under Title II and Chapter 5 of Title III (the master-mentor annexes). From 1 January 2023 the subject is governed by the successor CAO of 26 June 2023 (181689/CO/124, archived as pc124-cao-2023-06-26-training-employment); no express repeal clause for the 2021 text was found in the 2023 text. The rule stated here is therefore historical (1 September 2021 to 31 December 2022, plus the survival of annexes concluded in that period).","Binding status: made generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023, numac 2022205126; archived as pc124-training-cao-2021-binding-royal-decree-2022-10-07), whose art. 1 declares binding this agreement as annex 1 and the amending agreement of 12 May 2022 (174205/CO/124) as annex 2; this confirms the date FOD WASO's agreement search gave. The amending agreement only replaces art. 37 (scope of the master-mentor track), in force 1 September 2021. A word-level comparison on 9 December 2026 of the Dutch annex 1 with the deposited Dutch text found editorial differences only ('Art.' for 'Artikel', 'collectieve arbeidsovereenkomst' for 'cao', amounts written as '700 EUR' or '10,00 EUR' for '€ 700' or '€ 10'), so the deposited-text quotes stand; the French Gazette text (pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr, Moniteur belge of 30 January 2023, numac 2022205126) was read on 2026-12-11 and agrees with the Dutch annex on art. 55 § 3.","Successor 2023 rule: existing proposition lk-88086299-df3e-4dad-bac4-7b5dd048826b (art. 62 § 3 of the CAO of 26 June 2023).","The archived PDF is a two-column Dutch/French text extracted line by line; quotes are fragments of the Dutch column on one extracted line and keep extraction errors exactly.","For Flie, this matters only if the office records which sector support was claimed for a training; Flie does not claim support.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: the binding-status timing entry now applies art. 32 of the Act of 5 December 1968 (e12, e13, e14): the decree published on 30 January 2023 makes the agreement generally binding from 30 January 2022, not from 1 September 2021; before that date it bound the signatory organisations and their members (art. 19), and whether it bound other PC 124 employers in that period (for example under art. 26 of the Act) is not established. Under art. 33 the binding decree of a fixed-term agreement ceases to have effect when its term expires (31 December 2022); whether the general binding effect covers annexes surviving under art. 75 after that date is not settled by the texts read and stays unknown. The stale note that the French Gazette text could not be read was replaced: it is archived and was read."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-09-01","evidenceIds":["e15"],"note":"Art. 75: the agreement is in force from 1 September 2021. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e15"],"note":"Exclusive. Art. 75: the agreement ends on 31 December 2022. Under the same article it keeps effect for mentor tracks concluded in that period."},"verifiedOn":"2026-12-24"}}
```

## lk-7e43de17-2561-432b-b438-a77f016a5a3d

- inputSha256: `20bac11fa12ba4718a7e95200c98de586e56cab6aa38a404ebd7ab09433e7d40`
- dependencyDigests: `{}`
- passages: pc124-cao-2023-06-26-training-employment/p-9fb7d284a495a802198491a8 (context), pc124-cao-2023-06-26-training-employment/p-eef3771984463551c03ab672 (cited), pc124-cao-2023-06-26-training-employment/p-69fe3e9e0e4319bac229fec4 (context), pc124-cao-2023-06-26-training-employment/p-7e4ca40d36f39d802880912a (cited), pc124-cao-2023-06-26-training-employment/p-2ebe6be4272acfa6802767ea (context), pc124-cao-2023-06-26-training-employment/p-dfb4f4878b6e00b444138bc1 (context), pc124-cao-2023-06-26-training-employment/p-17881dc80a0a02a7e6d4c7a5 (cited), pc124-cao-2023-06-26-training-employment/p-06f7b443cc2fdffdc8cd18b7 (cited), pc124-cao-2023-06-26-training-employment/p-53ed9a995914087194b61d69 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-b5198522dfd29a11290768f2 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-2c100c88cccbc40878edc7d1 (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-5d5f9851b9e9c4b65444fe68 (context), pc124-cao-2023-06-26-training-employment/p-1cf8d2a2b908a6fecc3002d6 (context), pc124-cao-2023-06-26-training-employment/p-1f69a1b81527a627d3ce11ab (cited), pc124-cao-2023-06-26-training-employment/p-50c3905ee5bfae91ddbb233f (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-e18c42587ddaa2f9ade6ebe8 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-6e3e2857f626a447929f0a1b (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-c54ba54530c301a1630269e6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7e43de17-2561-432b-b438-a77f016a5a3d","kind":"obligation","title":"PC 124 training CAO 2023 arts. 29-30 and 32: digital training qualifies for sector support only from a structurally recognised centre with suitable equipment, qualified trainers and Constructiv-recognised modules","actor":{"text":"Training centre providing digital training to PC 124 companies, and the company seeking sector support.","evidenceIds":["e1","e2"]},"action":{"text":"Sector support requires delivery by a centre with structural sector recognition (art. 40 § 1) that has digital equipment and facilities meeting Constructiv's quality requirements; the centre ensures trainers have the content and pedagogical competences adapted to digital delivery (art. 30 § 2); the modules must be recognised by Constructiv (art. 32).","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"conditions":[{"text":"Training costs are borne by the company and the worker keeps normal pay for digital training hours (art. 33 § 1, context).","evidenceIds":["e7"]}],"timing":[{"text":"Valid within the CAO's term, extended to 31 December 2026.","evidenceIds":["e8"]}],"limitations":["Research package rq-e0f8ed87fc5fc2c1b00b48a753350611 (batch P1-039).","Source is the deposited PC 124 collective agreement of 26 June 2023 on training and employment schemes (181689/CO/124) with the registry's erratum; a collective agreement, not legislation. The source title records a binding royal decree of 12 August 2024 that is not in the archived copy. Art. 82 § 1: fixed term 1 January 2023-31 December 2024, extended to 31 December 2026 by the agreements of 3 July 2025, 11 December 2025 and 5 February 2026 (made binding by royal decrees of 11 January 2026, 30 March 2026 and 27 August 2026 respectively, all archived; the agreement of 5 February 2026 also inserts art. 42/1 on monitoring of winter training); art. 1 and Title III chapter 1 (arts. 17-18) are indefinite (art. 82 § 2). What applies from 1 January 2027 is unknown. Financial interventions depend on the separate financing CAO and Constructiv's budget.","Art. 30 § 1 (not cited) additionally requires the centre to give participants a short prior introduction to the digital platform; other paragraphs of art. 30 were not reviewed.","Research proposition only (PROPOSED, review null), not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-eef3771984463551c03ab672","quote":"Artikel 29. Een digitale opleiding komt slechts voor Article 29. Pour qu'une formation digitale ouvre le"},{"id":"e2","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-eef3771984463551c03ab672","quote":"wordt verstrekt door een centrum dat beschikt over assurée par un centre qui dispose d'un agrément"},{"id":"e3","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-eef3771984463551c03ab672","quote":"Het opleidingscentrum beschikt over de nodige Le centre de formation dispose de l'équipement"},{"id":"e4","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-7e4ca40d36f39d802880912a","quote":"§ 2. Het opleidingscentrum moet ervoor zorgen dat § 2. Le centre de formation s'assure que le"},{"id":"e5","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-17881dc80a0a02a7e6d4c7a5","quote":"Artikel 32. De digitale opleidingsmodules moeten Article 32. Les modules de formations digitales"},{"id":"e6","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-17881dc80a0a02a7e6d4c7a5","quote":"door Constructiv worden erkend. Daartoe gaat devront être reconnus par Constructiv. A cette fin,"},{"id":"e7","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-06f7b443cc2fdffdc8cd18b7","quote":"Artikel 33. § 1. De kosten van de opleiding vallen Article 33. § 1er• Le coût de la formation est à"},{"id":"e8","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-2c100c88cccbc40878edc7d1","quote":"§ 3. De huidige overeenkomst verlengt de geldigheidsduur nogmaals tot 31 december 2026 van de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de organisatie van opleidings- en tewerkstellingsstelsels (registratienummer : 181689/CO/124) en wijzigt deze overeenkomst."},{"id":"e9","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-1f69a1b81527a627d3ce11ab","quote":"bepaalde duur. Zij treedt in werking op 1 januari janvier 2023 et prend fin le 31 décembre 2024.\n2023 en verstrijkt op 31 december 2024."},{"id":"e10","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-6e3e2857f626a447929f0a1b","quote":"Zij treedt in werking op 1 januari 2023 en verstrijkt op 31 december 2026"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e9"],"note":"Art. 82, para. 1: the fixed-term parts of the agreement are in force from 1 January 2023. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e10"],"note":"Exclusive. Art. 82, para. 1, as replaced by the agreement of 5 February 2026: the fixed-term parts expire on 31 December 2026. The original end date was 31 December 2024."},"verifiedOn":"2026-12-24"}}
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

### pc124-cao-2023-06-26-training-employment p-9e70c505d1ebf27a9aeb4366 (cited by lk-01d1e553-8c05-4534-b4a5-2415e51cf5a6)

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

### pc124-cao-2023-06-26-training-employment p-56375bf9e2c1c74657e012ea (context by lk-01d1e553-8c05-4534-b4a5-2415e51cf5a6)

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

### pc124-cao-2023-06-26-training-employment p-1cf8d2a2b908a6fecc3002d6 (context by lk-01d1e553-8c05-4534-b4a5-2415e51cf5a6, lk-09753673-97e8-42d0-9b61-b2e2c6b43fb3, lk-19cc09b7-12ff-4a99-83c2-ef6017fb68c6, lk-2ddce50b-e64a-4b69-b877-cfe99d5a6998, lk-37d86984-9c5d-49f4-96f7-635737d0743f, lk-3a39f16c-9f8b-4dbc-973a-335b25682558, lk-47888a71-8740-498c-8e8b-e25fb4cfd131, lk-52e05ac6-9365-4576-908b-53c657fbc87d, lk-6453bebd-f0ea-4ab2-8872-f51bf7e30a8f, lk-7e43de17-2561-432b-b438-a77f016a5a3d)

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

### pc124-cao-2023-06-26-training-employment p-1f69a1b81527a627d3ce11ab (cited by lk-01d1e553-8c05-4534-b4a5-2415e51cf5a6, lk-09753673-97e8-42d0-9b61-b2e2c6b43fb3, lk-19cc09b7-12ff-4a99-83c2-ef6017fb68c6, lk-2ddce50b-e64a-4b69-b877-cfe99d5a6998, lk-37d86984-9c5d-49f4-96f7-635737d0743f, lk-3a39f16c-9f8b-4dbc-973a-335b25682558, lk-47888a71-8740-498c-8e8b-e25fb4cfd131, lk-52e05ac6-9365-4576-908b-53c657fbc87d, lk-6453bebd-f0ea-4ab2-8872-f51bf7e30a8f, lk-7e43de17-2561-432b-b438-a77f016a5a3d)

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

### pc124-cao-2023-06-26-training-employment p-50c3905ee5bfae91ddbb233f (context by lk-01d1e553-8c05-4534-b4a5-2415e51cf5a6, lk-09753673-97e8-42d0-9b61-b2e2c6b43fb3, lk-19cc09b7-12ff-4a99-83c2-ef6017fb68c6, lk-2ddce50b-e64a-4b69-b877-cfe99d5a6998, lk-37d86984-9c5d-49f4-96f7-635737d0743f, lk-3a39f16c-9f8b-4dbc-973a-335b25682558, lk-47888a71-8740-498c-8e8b-e25fb4cfd131, lk-52e05ac6-9365-4576-908b-53c657fbc87d, lk-6453bebd-f0ea-4ab2-8872-f51bf7e30a8f, lk-7e43de17-2561-432b-b438-a77f016a5a3d)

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

### pc124-training-extension-cao-2026-02-05-binding-2026-08-27 p-e18c42587ddaa2f9ade6ebe8 (context by lk-01d1e553-8c05-4534-b4a5-2415e51cf5a6, lk-09753673-97e8-42d0-9b61-b2e2c6b43fb3, lk-19cc09b7-12ff-4a99-83c2-ef6017fb68c6, lk-2ddce50b-e64a-4b69-b877-cfe99d5a6998, lk-37d86984-9c5d-49f4-96f7-635737d0743f, lk-3a39f16c-9f8b-4dbc-973a-335b25682558, lk-47888a71-8740-498c-8e8b-e25fb4cfd131, lk-52e05ac6-9365-4576-908b-53c657fbc87d, lk-6453bebd-f0ea-4ab2-8872-f51bf7e30a8f, lk-7e43de17-2561-432b-b438-a77f016a5a3d)

```text
Art. 4. § 1. In de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de organisatie van opleidings- en tewerkstellingsstelsels (registratienummer : 181689/CO/124), waarvan de geldigheidsduur werd verlengd door de collectieve arbeidsovereenkomsten van 3 juli 2025 en 11 december 2025 (registratienummers : 194542/CO/124 en 197114/CO/124), wordt in hoofdstuk III (De regeling van de winteropleidingen) van titel III (Opleidings- en tewerkstellingsregelingen voor arbeiders) een artikel 42/1 toegevoegd dat als volgt luidt :
"Art. 42/1. Het Beheerscomité Building on People, bedoeld in artikel 23 van de statuten van Constructiv, is belast met de regelmatige monitoring van de winteropleidingen en met de kwaliteitscontrole van deze winteropleidingen. Binnen drie maanden na afloop van de toepassingsperiode van de winteropleidingen wordt verslag uitgebracht aan het voormelde Beheerscomité over de evolutie van het gebruik, de inhouden en de kwaliteit, de verhouding tot de andere opleidingsstelsels van deze winteropleidingen.".
```

### pc124-training-extension-cao-2026-02-05-binding-2026-08-27 p-6e3e2857f626a447929f0a1b (cited by lk-01d1e553-8c05-4534-b4a5-2415e51cf5a6, lk-09753673-97e8-42d0-9b61-b2e2c6b43fb3, lk-19cc09b7-12ff-4a99-83c2-ef6017fb68c6, lk-2ddce50b-e64a-4b69-b877-cfe99d5a6998, lk-37d86984-9c5d-49f4-96f7-635737d0743f, lk-3a39f16c-9f8b-4dbc-973a-335b25682558, lk-47888a71-8740-498c-8e8b-e25fb4cfd131, lk-52e05ac6-9365-4576-908b-53c657fbc87d, lk-6453bebd-f0ea-4ab2-8872-f51bf7e30a8f, lk-7e43de17-2561-432b-b438-a77f016a5a3d)

```text
§ 2. In de voormelde collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de organisatie van opleidings- en tewerkstellingsstelsels, wordt artikel 82, § 1, vervangen door de volgende bepaling :
"Onder voorbehoud van artikel 1 en van hoofdstuk I van titel III die worden onderworpen aan afzonderlijke bepalingen met betrekking tot hun geldigheidsduur, wordt deze collectieve arbeidsovereenkomst gesloten voor bepaalde duur. Zij treedt in werking op 1 januari 2023 en verstrijkt op 31 december 2026.".
```

### pc124-training-extension-cao-2026-02-05-binding-2026-08-27 p-c54ba54530c301a1630269e6 (context by lk-01d1e553-8c05-4534-b4a5-2415e51cf5a6, lk-09753673-97e8-42d0-9b61-b2e2c6b43fb3, lk-19cc09b7-12ff-4a99-83c2-ef6017fb68c6, lk-2ddce50b-e64a-4b69-b877-cfe99d5a6998, lk-37d86984-9c5d-49f4-96f7-635737d0743f, lk-3a39f16c-9f8b-4dbc-973a-335b25682558, lk-47888a71-8740-498c-8e8b-e25fb4cfd131, lk-52e05ac6-9365-4576-908b-53c657fbc87d, lk-6453bebd-f0ea-4ab2-8872-f51bf7e30a8f, lk-7e43de17-2561-432b-b438-a77f016a5a3d)

```text
Art. 5. In de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de financiering van de sectorale opleidingsregelingen (registratienummer : 181690/CO/124), waarvan de geldigheidsduur werd verlengd door de collectieve arbeidsovereenkomsten van 3 juli 2025 en 11 december 2025 (registratienummers : 194542/CO/124 en 197114/CO/124), wordt artikel 5 vervangen door de volgende bepaling :
"Art. 5. Deze collectieve arbeidsovereenkomst wordt gesloten voor een bepaalde duur. Zij treedt in werking op 1 januari 2023 en verstrijkt op 31 december 2026.".
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-f20204544745e16c3484fbf0 (context by lk-07faa13f-d975-4d69-8ddb-e170c6e878f4)

```text
Art. 21. De ploegbazen
Onder ploegbaas wordt verstaan : de arbeider die geholpen wordt door verschillende arbeiders en die toezicht houdt op de uit te voeren werken waarbij hij handenarbeid pleegt te verrichten.
De ploegbaas heeft recht op een uurloon dat tenminste 10 pct. hoger ligt dan datgene wat overeenkomt met zijn eigen beroepsbekwaamheid.
Wanneer het een ploegbaas betreft die aan het hoofd staat van een ploeg bestaande uit arbeiders met verschillende beroepsbekwaamheden dan mag het aan deze ploegbaas verschuldigde loon niet lager liggen dan het regelingsloon van de arbeider met de hoogste beroepsbekwaamheid, verhoogd met 10 pct.
HOOFDSTUK X. - Loonbijslagen voor bijzondere werken
I. Werken bij de uitvoering waarvan de arbeiders gevoelens van onzekerheid, vrees, onrust, kunnen ondervinden, in weerwil van de getroffen veiligheidsmaatregelen.
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-09c54faa235e00f8704646bc (cited by lk-07faa13f-d975-4d69-8ddb-e170c6e878f4)

```text
Art. 22. Onverminderd de dwingende bepalingen van het Algemeen Reglement voor de Arbeidsbescherming, de Codex over het welzijn op het werk en de welzijnswet van 4 augustus 1996 en haar uitvoeringsbesluiten, die verplichtingen opleggen aan de arbeiders, is de werkgever verantwoordelijk voor de arbeidsveiligheid.
Hierbij wordt hij bijgestaan door de dienst voor bescherming en preventie op het werk en door de vakbondsafvaardiging, indien er één is.
De in dit artikel bedoelde loonbijslagen zijn dus niet bestemd tot compenseren van het gevaar dat eventueel bestaat bij de uitvoering van de betrokken prestaties.
Alle voorzorgsmaatregelen en aangepaste maatregelen moeten immers steeds getroffen zijn om de uitvoering van het werk mogelijk te maken in omstandigheden die voldoende veiligheid en bescherming waarborgen.
Het blijft niettemin waar dat het, wegens de bijzondere omstandigheden waarin bepaalde taken moeten uitgevoerd worden, gerechtvaardigd is hiervoor een loonbijslag uit te keren aangezien de arbeiders af te rekenen hebben met spanningen of emoties verbonden aan buitengewone omstandigheden.
Deze loonbijslagen zijn bijgevolg enkel verschuldigd over de tijd waarin de arbeiders bezig zijn met de hierna nader omschreven werken :
Toe te kennen loonbijslag (pct.)
Herstelling van leidaken (natuurlijke of kunstmatige) of pannendaken op normaal dakwerk gelegen op minimum 20 meter hoogte wanneer er kroonlijsten ontbreken . . . . . 10
Schilderen van metalen gebinten en pylonen op een minimum van 15 meter hoogte . . . . . 10
Werken met continu glijbekisting op minder dan 25 meter hoogte . . . . . 10
Rioleringswerken en andere leidingen uitgevoerd in nauwe sleuven met een diepte van tenminste 1,70 meter . . . . . 10
Werken in galerijen : doorboringswerken tot bij de voltooiing van de voorlopige verlichtingsen ventilatieinstallaties en tot dat de veiligheid, overeenkomstig het algemeen reglement voor de arbeidsbescherming, is gewaarborgd . . . . . 10
Bedienaars van rots-ripmachines ais het werk in moeilijke omstandigheden moet worden uitgevoerd (rotsachtig talud en gevaarlijke werkomstandigheden) . . . . . 10
Het werk aan de topmachine . . . . . 15
Nieuwe bekledingen van torenspitsen en koepeldaken . . . . . 25
Bouwen en herstellen van torenspitsen . . . . . 25
Slopingswerken aan gebouwen die in wankele toestand verkeren . . . . . 25
Werken in de omheining of aan gebouwen van in werking zijnde petroleumraffinaderijen (onder "omheining van petroleumraffinaderijen" wordt verstaan : de plaats waar gevaar bestaat of waar speciale voorzorgsmaatregelen wegens gevaar opgelegd zijn), en werken in de warme zone van kerncentrales . . . . . 25
Gezien de installaties van de petroleumraffinaderijen en kemcentrales verschillen van streek tot streek, wordt overeengekomen dat de verschillende interpretatiemogelijkheden, die eventueel kunnen oprijzen tussen de plaatselijke werknemers en werkgeversorganisaties, samen door dezen dienen onderzocht. Gevraagd wordt de bijslag van 25 pct. als een maximum te beschouwen. In ieder geval kan deze bijslag nooit minder dan 15 pct. bedragen. Bij ontstentenis van een plaatselijk interpretatievergelijk wordt de normale verzoeningsprocedure ingesteld op verzoek van de meest gerede partij.
Werken uitgevoerd door de "rotskammers" vanaf 15 meter hoogte in de ruimte . . . . . 25
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-99d3cf778c90849a909b091c (cited by lk-07faa13f-d975-4d69-8ddb-e170c6e878f4)

```text
Bouwen van fabrieksschoorstenen . . . . . 40
Deze loonbijslag is toegekend aan de arbeiders die gespecialiseerd zijn in de bouw van fabrieksschoorstenen met uitzondering van hen die op de grond tewerkgesteld zijn.
Herstellingen in opzoeking uitgevoerd aan de bekleding van torenspitsen en koepels . . . . . 50
Vernieuwing van dakbedekkingen van torenspitsen en koepels, wanneer er kroonlijsten ontbreken . . . . . 50
Herstellingen van fabrieksschoorstenen . . . . . 50
Deze loonbijslag is toegekend aan de arbeiders die gespecialiseerd zijn in het herstellen van fabrieksschoorstenen met uitzondering van hen die op de grond tewerkgesteld zijn.
Plaatsen, wegnemen en onderhouden van torenhanen . . . . . 100
Plaatsen en herstellingen van dakbekledingen op rolend raam . . . . . 100
Bouwen van koeltorens in monolietbeton :
- werken op een hoogte van 25 tot 40 meter . . . . . 10
- werken op een hoogte van 40 tot 60 meter . . . . . 20
- werken op een hoogte van 60 tot 80 meter . . . . . 30
- werken op een hoogte van 80 meter en hoger . . . . . 40
De hoogte wordt altijd berekend van de funderingsplaat af.
In de hoogte uitgevoerde ruwbouwwerken (toren- en flatgebouwen), wanneer degene die deze werken uitvoert zich rechtstreeks in de ruimte bevindt :
- werken op een hoogte van 25 tot 40 meter . . . . . 10
- werken op een hoogte van 40 tot 60 meter . . . . . 20
- werken op een hoogte van 60 tot 80 meter . . . . . 30
- werken op een hoogte van 80 m en hoger . . . . . 40
Het oprichten en het afbreken van steigers :
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-e778c38b2a904a9897916ce4 (cited by lk-07faa13f-d975-4d69-8ddb-e170c6e878f4, lk-4b5f52e6-c84b-41c2-b346-cf17f4ac4da6)

```text
- meer dan 10 meter in de ruimte . . . . . 10
- meer dan 15 meter in de ruimte . . . . . 25
Alleen voor stukadoorswerk : werken aan dakgoten, op hangladders, hangende loopplanken, hangbruggen en hangsteigers . . . . . 10
Voor de schilders : het werk aan dakgoten met behulp van de haakladders, "dakgootladder" genaamd waarbij genoemde dakgoot zich ten minste 15 meters boven de grond bevindt . . . . . 10
Voor de loodgieters-zinkbewerkers alleen : werken aan dakgoten in de ruimte en meer dan 15 meter hoog voorzover de arbeiders zich bevinden op hangladders, hangende loopplanken, hangbruggen of hangsteigers . . . . . 10
Werken in de dakgoten zijn uitgesloten.
De loonbijslagen voor het oprichten en het afbreken van steigers meer dan 15 meters in de ruimte en voor werken aan dakgoten op hangladders, hangende loopplanken, hangbruggen en hangsteigers zijn niet van toepassing voor de werken uitgevoerd door de dakdekkers.
De aangeduide percentages moeten berekend worden op het regelingsloon en hoeven slechts uitbetaald te worden aan de arbeiders die werken op de verschillende aangeduide hoogten en voor de uren die aan deze werken besteed worden.
II. Ongezonde, hinderlijke of lastige werken
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-ec7249aec97e19f7e38d8404 (cited by lk-07faa13f-d975-4d69-8ddb-e170c6e878f4, lk-4b5f52e6-c84b-41c2-b346-cf17f4ac4da6)

```text
Art. 23. Zoals voor artikel 22 zijn de aangegeven loonbijslagen wegens de bijzondere aard van deze werken alleen maar verschuldigd voor de tijd waarin bedoelde werken worden uitgevoerd.
A. Lijst der ongezonde werken
Toe te kennen loonbijslag (pct.)
Werken met de steekvlam met gas of met elektrische boogvlam op geschilderde, gegalvaniseerde of verloodde metalen . . . . . 10
Pistoolschilderwerken en verstuivingwerken . . . . . 10
Het werk met pistool in de stukadoorwerken . . . . . 10
Reinigen met zandstralen . . . . . 10
Werk uitgeoefend door arbeiders die met de spuit koolwaterstofhoudende producten (teer of bitumen) in de vorm van vloeistof en onder druk spreiden, of die rechtstreeks in contact komen met die producten . . . . . 10
Het werken met een snijschijf als tenminste 1 uur lang ononderbroken wordt gewerkt . . . . . 10
Het uitgieten van zakken cement in de betonmole . . . . . 12,5
Behandeling van los cement wanneer er geen speciale installaties zijn en de arbeider ernstig blootgesteld is aan stuivend cement . . . . . 12,5
Belangrijke schraapwerkzaamheden op stukadoorswerken door arbeiders stukadoors . . . . . 12,5
lmpregneren van hout door bevochtiging met schadelijke producten en/of bewerking van het aldus behandelde hout . . . . . 15
Deze loonbijslag is niet toepasselijk op de dakdekkers.
Herstelling van stookketels (vuurvaste stenen) . . . . . 25
Graven van putten en tunnels met de kaphamer . . . . . 25
Werken in ingebruik zijnde tunnels . . . . . 25
Werken bij de uitvoering waarvan de arbeider op ernstige wijze blootgesteld is aan aanrakingen met in ontbinding verkerende organische stoffen, aan de uitwerkselen van vuur, water, radioactieve bestralingen, moerassen, slijk, roet, gassen, bijtende stoffen, zuren, stof in gesloten lokalen; werken voor ontstopping van riolen in gebouwen . . . . . 25
Reinigen en herstellen van oude beerputten; reinigen en herstellen van nijverheidsovens, wanneer deze schadelijke gassen uitwasemen; het buitenwerk met het cementgum . . . . . 50
Het teren van beerputten, het binnenwerk met het cementgum . . . . . 100
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-7064d8d68c5cadf4162bd44f (cited by lk-07faa13f-d975-4d69-8ddb-e170c6e878f4, lk-4b5f52e6-c84b-41c2-b346-cf17f4ac4da6)

```text
Druk van :
0 tot 1.250 g/cm2 : 3 ploegen van 8 uur 0 à 1.250 g/cm2 : 3 équipes de 8 heures
1.251 tot 2.000 g/cm2 : 4 ploegen van 6 uur 1.251 à 2.000 g/cm2 : 4 équipes de 6 heures
2.001 tot 2.500 g/cm2 : 6 ploegen van 4 uur 2.001 à 2.500 g/cm2 : 6 équipes de 4 heures
2.501 tot 3.000 g/cm2 : 8 ploegen van 3 uur 2.501 à 3.000 g/cm2 : 8 équipes de 3 heures
Voor de werken waarbij men zich bedient van botten of dijlaarzen, moeten deze door de werkgever verschaft worden.
III. Samenvoeging van de loonbijslagen voor bijzondere werken
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-7e2d08947078792eb5449932 (cited by lk-07faa13f-d975-4d69-8ddb-e170c6e878f4, lk-4b5f52e6-c84b-41c2-b346-cf17f4ac4da6)

```text
Art. 24. In bepaalde gevallen kan men de loonbijslagen bepaald bij de artikelen 22 en 23 samenvoegen.
Het samenvoegen van de bijslagen is evenwel niet mogelijk voor de in eenzelfde artikel vermelde werken. Bovendien mag de samenvoeging van de loonbijslagen niet leiden tot een totaal bedrag dat 50 pct. van het normale loon overschrijdt.
Net als bij de artikelen 22 en 23 zijn deze loonbijslagen, wegens de bijzondere aard van deze werken, alleen maar verschuldigd voor de tijd waarin bedoelde werken inderdaad worden uitgevoerd.
HOOFDSTUK XI. - Beschermingskleding
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-d35f2fce6f441104bb384bc9 (context by lk-07faa13f-d975-4d69-8ddb-e170c6e878f4)

```text
Art. 25. De werkgevers zijn verplicht beschermingskledij tegen regen en koude ter beschikking te stellen van de arbeiders die aan dergelijk weer zijn blootgesteld. De kledij moet de bescherming geven zoals bepaald in het ARAB, de Codex over het welzijn op het werk en de welzijnswet van 4 augustus 1996 en haar uitvoeringsbesluiten.
HOOFDSTUK XII. - Arbeid in opeenvolgende ploegen
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-1e59f9feb379e19c1b7ba894 (context by lk-07faa13f-d975-4d69-8ddb-e170c6e878f4, lk-20b9db32-ba78-429b-8e2c-3d2daa9e7ab0, lk-2903c68b-2155-4ba4-aff8-0c869f27bea8, lk-2a2135ab-95dd-433b-9218-856ea3d5789a, lk-4b5f52e6-c84b-41c2-b346-cf17f4ac4da6)

```text
Artikel 1. § 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers van de ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf en op de arbeiders die zij tewerkstellen.
Onder "arbeiders" verstaat men : de arbeiders en ar- beidsters tewerkgesteld krachtens een arbeidsover- eenkomst voor werklieden, bedoeld in artikel 2 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten.
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-e8339f9fef16ab37d05bfbe6 (cited by lk-07faa13f-d975-4d69-8ddb-e170c6e878f4, lk-20b9db32-ba78-429b-8e2c-3d2daa9e7ab0, lk-2903c68b-2155-4ba4-aff8-0c869f27bea8, lk-2a2135ab-95dd-433b-9218-856ea3d5789a, lk-4b5f52e6-c84b-41c2-b346-cf17f4ac4da6)

```text
§ 2. Deze collectieve arbeidsovereenkomst regelt de arbeidsvoorwaarden voor de periode van 1 januari 2009 tot 31 december 2010. Zij vervangt de collectieve arbeidsovereenkomsten van 21 juni 2007 en 14 mei 2009 betreffende de arbeidsvoorwaarden.
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-d0bb91de9c5c1a52346cfb3c (context by lk-07faa13f-d975-4d69-8ddb-e170c6e878f4, lk-20b9db32-ba78-429b-8e2c-3d2daa9e7ab0, lk-2903c68b-2155-4ba4-aff8-0c869f27bea8, lk-2a2135ab-95dd-433b-9218-856ea3d5789a, lk-4b5f52e6-c84b-41c2-b346-cf17f4ac4da6)

```text
Art. 2. Onverminderd de bevoegdheid van de andere paritaire comités, zijn de arbeidsvoorwaarden bepaald in deze collectieve arbeidsovereenkomst ook van toepassing op de arbeiders in dienst van gedeelten van ondernemingen, zoals bedoeld in artikel 1, die werken uitvoeren die niet gerekend worden tot het bouwbedrijf, maar die in wezen bijdragen tot de verwezenlijking van de hoofdbedrijvigheid van die ondernemingen.
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-12ed61cf2ec46070a1b14e99 (cited by lk-07faa13f-d975-4d69-8ddb-e170c6e878f4, lk-20b9db32-ba78-429b-8e2c-3d2daa9e7ab0, lk-2903c68b-2155-4ba4-aff8-0c869f27bea8, lk-2a2135ab-95dd-433b-9218-856ea3d5789a, lk-4b5f52e6-c84b-41c2-b346-cf17f4ac4da6)

```text
Art. 34. De werkgever neemt de kosten op zich die verbonden zijn aan de persoonlijke kaart voor het gebruik van de tachograaf. Indien de betrokken arbeider binnen de 5 jaar de onderneming verlaat of ontslagen wordt om dringende redenen, dan dient hij een deel van deze kost (pro rata temporis) terug te betalen.
HOOFDTUK XVIII. - Geldigheidsduur
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-37b83310721b7986d222f4a6 (cited by lk-07faa13f-d975-4d69-8ddb-e170c6e878f4, lk-20b9db32-ba78-429b-8e2c-3d2daa9e7ab0, lk-2903c68b-2155-4ba4-aff8-0c869f27bea8, lk-2a2135ab-95dd-433b-9218-856ea3d5789a, lk-4b5f52e6-c84b-41c2-b346-cf17f4ac4da6)

```text
Art. 35. Deze collectieve arbeidsovereenkomst wordt gesloten voor een bepaalde duur. Ze treedt in werking op 1 januari 2009 en houdt op van kracht te zijn op 31 december 2010.
Zij vervangt de collectieve arbeidsovereenkomsten van 21 juni 2007 en 14 mei 2009 betreffende de arbeidsvoorwaarden.
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-466a897a879c0182a404f445 (context by lk-07faa13f-d975-4d69-8ddb-e170c6e878f4, lk-20b9db32-ba78-429b-8e2c-3d2daa9e7ab0, lk-2903c68b-2155-4ba4-aff8-0c869f27bea8, lk-2a2135ab-95dd-433b-9218-856ea3d5789a, lk-4b5f52e6-c84b-41c2-b346-cf17f4ac4da6)

```text
Art. 36. In afwijking op artikel 35, 1ste lid heeft artikel 17, 3de lid van deze overeenkomst pas uitwerking nadat een koninklijk besluit in uitvoering van artikel 19 van de arbeidswet van 16 maart 1971 werd genomen op verzoek van het paritair comité.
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

### pc124-training-extension-cao-2026-02-05-binding-2026-08-27 p-b5198522dfd29a11290768f2 (context by lk-09753673-97e8-42d0-9b61-b2e2c6b43fb3, lk-19cc09b7-12ff-4a99-83c2-ef6017fb68c6, lk-2ddce50b-e64a-4b69-b877-cfe99d5a6998, lk-37d86984-9c5d-49f4-96f7-635737d0743f, lk-3a39f16c-9f8b-4dbc-973a-335b25682558, lk-47888a71-8740-498c-8e8b-e25fb4cfd131, lk-52e05ac6-9365-4576-908b-53c657fbc87d, lk-6453bebd-f0ea-4ab2-8872-f51bf7e30a8f, lk-7e43de17-2561-432b-b438-a77f016a5a3d)

```text
§ 2. De geldigheidsduur van deze verschillende overeenkomsten was aanvankelijk verlengd tot eind 2025 door de collectieve arbeidsovereenkomst van 3 juli 2025 (registratienummer : 194542/CO/124) en tot 31 maart 2026 door de collectieve arbeidsovereenkomst van 11 december 2025 (registratienummer : 197114/CO/124).
```

### pc124-training-extension-cao-2026-02-05-binding-2026-08-27 p-2c100c88cccbc40878edc7d1 (cited by lk-09753673-97e8-42d0-9b61-b2e2c6b43fb3, lk-19cc09b7-12ff-4a99-83c2-ef6017fb68c6, lk-2ddce50b-e64a-4b69-b877-cfe99d5a6998, lk-37d86984-9c5d-49f4-96f7-635737d0743f, lk-3a39f16c-9f8b-4dbc-973a-335b25682558, lk-47888a71-8740-498c-8e8b-e25fb4cfd131, lk-52e05ac6-9365-4576-908b-53c657fbc87d, lk-6453bebd-f0ea-4ab2-8872-f51bf7e30a8f, lk-7e43de17-2561-432b-b438-a77f016a5a3d)

```text
§ 3. De huidige overeenkomst verlengt de geldigheidsduur nogmaals tot 31 december 2026 van de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de organisatie van opleidings- en tewerkstellingsstelsels (registratienummer : 181689/CO/124) en wijzigt deze overeenkomst.
Zij verlengt daarnaast de geldigheidsduur nogmaals tot 31 december 2026 van de volgende collectieve arbeidsovereenkomsten :
- De collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de financiering van de sectorale opleidingsregelingen (registratienummer : 181690/CO/124);
- De collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de toekenning van een opleidingspremie (registratienummer : 181720/CO/124);
- De collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de organisatie van de toepassingsprocedures voor de opleidings- en tewerkstellingsregelingen voor werknemers (registratienummer : 181722/CO/124);
- De collectieve arbeidsovereenkomst van 17 november 2022 betreffende de uitvoering van hoofdstuk 9 - Opleidingsplannen van de wet van 3 oktober 2022 houdende diverse arbeidsbepalingen (registratienummer : 176761/CO/124).
```

### pc124-training-extension-cao-2026-02-05-binding-2026-08-27 p-5d5f9851b9e9c4b65444fe68 (context by lk-09753673-97e8-42d0-9b61-b2e2c6b43fb3, lk-19cc09b7-12ff-4a99-83c2-ef6017fb68c6, lk-2ddce50b-e64a-4b69-b877-cfe99d5a6998, lk-37d86984-9c5d-49f4-96f7-635737d0743f, lk-3a39f16c-9f8b-4dbc-973a-335b25682558, lk-47888a71-8740-498c-8e8b-e25fb4cfd131, lk-52e05ac6-9365-4576-908b-53c657fbc87d, lk-6453bebd-f0ea-4ab2-8872-f51bf7e30a8f, lk-7e43de17-2561-432b-b438-a77f016a5a3d)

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

### pc124-conditions-cao-2011-binding-2012-09-20-b p-951be539ae8cb7fcb2d451af (context by lk-20b9db32-ba78-429b-8e2c-3d2daa9e7ab0)

```text
Art. 33. De kosten die verbonden zijn aan de geneeskundige schifting en het geneeskundig toezicht op de bestuurders van motorvoertuigen, ingesteld door het koninklijk besluit van 23 maart 1998 (Belgisch Staatsblad van 30 april 1998), worden gedragen door de werkgever. De administratieve kost wordt terugbetaald door de werknemer, indien hij de onderneming vrijwillig verlaat of ontslagen wordt omwille van dringende reden binnen het jaar van het bekomen van het bewijs.
```

### pc124-training-employment-cao-2021-12-16 p-054a5e0c9242b579be43934f (context by lk-22b3506c-875f-4360-bc2d-943a2526e9ad)

```text
Artikel 41. De werkgever ziet erop toe dat de Article 41. L'employeur veille à ce que le maître-
meester-mentor op dezelfde arbeidsplaats wordt mentor soit occupé sur le même lieu de travail que
tewerkgesteld als de arbeider waarvoor hij instaat. l'ouvrier dont il a la responsabilité. L'employeur est
De werkgever moet de meester-mentor die tenu de remplacer le maître-mentor qui est absent
gedurende een aaneengesloten periode van zes de l'entreprise pendant une période continue de
weken afwezig is, vervangen en Constructiv erover plus de 6 semaines et d'en informer Constructiv.
inlichten.
Afdeling 3. Bijlage bij de arbeidsovereenkomst Section 3. Annexe au contrat de travail
```

### pc124-training-employment-cao-2021-12-16 p-cabef91df7cc445049761c0b (cited by lk-22b3506c-875f-4360-bc2d-943a2526e9ad)

```text
Artikel 42. §1. Ten laatste binnen de 30 dagen Article 42. §1er• Une annexe au contrat de travail
vanaf het begin van het mentortraject wordt een est établie au plus tard dans les 30 jours du début
bijlage bij de arbeidsovereenkomst opgemaakt. du trajet d'accompagnement. Cette annexe est
Deze bijlage wordt door de werkgever, de arbeider signée par l'employeur, l'ouvrier et Constructiv.
en Constructiv ondertekend.
```

### pc124-training-employment-cao-2021-12-16 p-9694f4efcf23882c2452d92a (context by lk-22b3506c-875f-4360-bc2d-943a2526e9ad)

```text
§ 2. Deze bijlage omvat minstens de volgende § 2. Cette annexe comporte au moins les mentions
vermeldingen: suivantes:
• de identiteit van de werkgever en van de • l'identité de l'employeur et de l'ouvrier visé à
arbeider bedoeld bij artikel 37; l'article 37;
• de identiteit van de meester-mentor van de • l'identité du maître-mentor de l'ouvrier visé à
arbeider bedoeld bij artikel 39; l'article 39;
• het bedrijfsinterne opleidingsprogramma • Ie programme de la formation interne en
opgesteld overeenkomstig artikel 46 van deze entreprise établi conformément à l'article 46
overeenkomst. de cette convention.
Afdeling 4. Rechten en plichten van de partijen Section 4. Droits et obligations des parties
```

### pc124-training-employment-cao-2021-12-16 p-dbc951de9dbd883139962086 (context by lk-22b3506c-875f-4360-bc2d-943a2526e9ad, lk-2d23fe78-1ae2-4d27-b4f4-3738baead418, lk-31f532fd-c2d3-4e0f-b8de-e5086754a1e4, lk-655e75b9-e1e0-4dd0-9c69-c6c048be0be8, lk-72b6266c-dd27-41f2-ab5f-db19907c521e)

```text
§ 4. Het uitvoerend bureau van het regionale § 4. Le bureau exécutif de la plateforme régionale
platform van Constructiv Building on People is de Constructiv Building on People, composé, de
paritair samengesteld uit vertegenwoordigers van manière paritaire, de représentants des
de patronale en syndicale organisaties van de organisations patronales et syndicales du secteur
bouwsector. Het spant zich over het algemeen in de la construction s'efforce de manière générale:
om: • de promouvoir la formation dans les métiers
• bouwopleidingen te bevorderen; de la construction;
• de beroepsoriëntatie van met name de .. de stimuler l'orientation professionnelle,
jongeren naar de bouwsector te stimuleren; notamment des jeunes, vers les emplois dans
.. de bijzonderheden van de plaatselijke le secteur de la construction;
arbeidsmarkt te analyseren en er de lessen uit ti d'analyser les particularités du marché local
te trekken voor de volbrenging van de du travail et d'en tirer les enseignements pour
algemene promotieactie. l'accomplissement de l'action générale de
promotion.
Organisatie opleidings/tewerkstellingsstelsels - CAO -16/12/2021 - CCT - Organisation régimes formation/emploi - 26
Titel VI. Slotbepalingen Titre VI. Dispositions finales
```

### pc124-training-employment-cao-2021-12-16 p-24eb0f022bb574667f1d0703 (cited by lk-22b3506c-875f-4360-bc2d-943a2526e9ad, lk-2d23fe78-1ae2-4d27-b4f4-3738baead418, lk-31f532fd-c2d3-4e0f-b8de-e5086754a1e4, lk-655e75b9-e1e0-4dd0-9c69-c6c048be0be8, lk-72b6266c-dd27-41f2-ab5f-db19907c521e)

```text
Artikel 75. Deze collectieve arbeidsovereenkomst Article 75. Cette convention collective de travail
wordt gesloten voor bepaalde duur. Deze est conclue pour une durée déterminée. Cette
collectieve arbeidsovereenkomst treedt in werking convention collective de travail entre en vigueur le
op 1 september 2021 en eindigt op 31 december 1er septembre 2021 et prend fin le 31 décembre
2022. 2022.
Ze behoudt echter haar uitwerking tijdens de Elle maintient toutefois ses effets pendant la durée
looptijd van de overeenkomsten die tijdens de in de validité des conventions conclues en application
lid 1 vastgestelde geldigheidsperiode werden des dispositions du Titre II et du Chapitre 5 du
gesloten overeenkomstig de bepalingen van titel II Titre III pendant la période de validité déterminée à
en van hoofdstuk 5 van titellil. l'alinéa 1er.
Organisatie opleidings/tewerkstellingsstelsels - CAO -16/12/2021 - CCT - Organisation régimes formation/emploi - 27
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-d23c1f7b072a5a3b99b2cf34 (cited by lk-22b3506c-875f-4360-bc2d-943a2526e9ad, lk-2d23fe78-1ae2-4d27-b4f4-3738baead418, lk-31f532fd-c2d3-4e0f-b8de-e5086754a1e4, lk-655e75b9-e1e0-4dd0-9c69-c6c048be0be8, lk-72b6266c-dd27-41f2-ab5f-db19907c521e)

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
Inhoudstafel van 30 januari 2023
Numac : 2022205126
2022205126
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-eb3a2d1677a64b7bcf231253 (context by lk-22b3506c-875f-4360-bc2d-943a2526e9ad, lk-2d23fe78-1ae2-4d27-b4f4-3738baead418, lk-31f532fd-c2d3-4e0f-b8de-e5086754a1e4, lk-655e75b9-e1e0-4dd0-9c69-c6c048be0be8, lk-72b6266c-dd27-41f2-ab5f-db19907c521e)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
7 OKTOBER 2022. - Koninklijk besluit waarbij algemeen verbindend worden verklaard : a) de collectieve arbeidsovereenkomst van 16 december 2021, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de organisatie van opleidings- en tewerkstellingsstelsels; b) de collectieve arbeidsovereenkomst van 12 mei 2022, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 16 december 2021 betreffende de organisatie van opleidings- en tewerkstellingsstelsels (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-b44c42ae752b8896aed383dc (cited by lk-22b3506c-875f-4360-bc2d-943a2526e9ad, lk-2d23fe78-1ae2-4d27-b4f4-3738baead418, lk-31f532fd-c2d3-4e0f-b8de-e5086754a1e4, lk-655e75b9-e1e0-4dd0-9c69-c6c048be0be8, lk-72b6266c-dd27-41f2-ab5f-db19907c521e)

```text
Artikel 1. Algemeen verbindend worden verklaard :
a) de als bijlage 1 overgenomen collectieve arbeidsovereenkomst van 16 december 2021, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de organisatie van opleidings- en tewerkstellingsstelsels;
b) de als bijlage 2 overgenomen collectieve arbeidsovereenkomst van 12 mei 2022, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 16 december 2021 betreffende de organisatie van opleidings- en tewerkstellingsstelsels.
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-a17050e697340b125590ae0d (cited by lk-22b3506c-875f-4360-bc2d-943a2526e9ad, lk-2d23fe78-1ae2-4d27-b4f4-3738baead418, lk-31f532fd-c2d3-4e0f-b8de-e5086754a1e4, lk-655e75b9-e1e0-4dd0-9c69-c6c048be0be8, lk-72b6266c-dd27-41f2-ab5f-db19907c521e)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 7 oktober 2022.
FILIP
Van Koningswege :
De Minister van Werk,
P.-Y. DERMAGNE
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage 1
Paritair Comité voor het bouwbedrijf
Collectieve arbeidsovereenkomst van 16 december 2021
Organisatie van opleidings- en tewerkstellingsstelsels (Overeenkomst geregistreerd op 8 maart 2022 onder het nummer 170940/CO/124)
TITEL I. - Algemene bepalingen
HOOFDSTUK I. - Toepassingsgebied, referenties en definities
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-eac2f8ce51a973bfacd70aed (context by lk-22b3506c-875f-4360-bc2d-943a2526e9ad, lk-2d23fe78-1ae2-4d27-b4f4-3738baead418, lk-31f532fd-c2d3-4e0f-b8de-e5086754a1e4, lk-655e75b9-e1e0-4dd0-9c69-c6c048be0be8, lk-72b6266c-dd27-41f2-ab5f-db19907c521e)

```text
Artikel 1. Deze overeenkomst is van toepassing op de werkgevers van de ondernemingen die onder het Paritair Comité voor het bouwbedrijf ressorteren en op de arbeiders die zij tewerkstellen.
Onder "arbeiders" wordt verstaan : de arbeiders en arbeidsters.
```

### collective-agreements-act-1968 p-577d811dd337a771f8867700 (context by lk-22b3506c-875f-4360-bc2d-943a2526e9ad, lk-2903c68b-2155-4ba4-aff8-0c869f27bea8, lk-2a2135ab-95dd-433b-9218-856ea3d5789a, lk-2d23fe78-1ae2-4d27-b4f4-3738baead418, lk-31f532fd-c2d3-4e0f-b8de-e5086754a1e4, lk-655e75b9-e1e0-4dd0-9c69-c6c048be0be8, lk-72b6266c-dd27-41f2-ab5f-db19907c521e)

```text
Art. 31. De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald.
```

### collective-agreements-act-1968 p-0bdd4ed71d11f396d4bbc92d (cited by lk-22b3506c-875f-4360-bc2d-943a2526e9ad, lk-2903c68b-2155-4ba4-aff8-0c869f27bea8, lk-2a2135ab-95dd-433b-9218-856ea3d5789a, lk-2d23fe78-1ae2-4d27-b4f4-3738baead418, lk-31f532fd-c2d3-4e0f-b8de-e5086754a1e4, lk-655e75b9-e1e0-4dd0-9c69-c6c048be0be8, lk-72b6266c-dd27-41f2-ab5f-db19907c521e)

```text
Art. 32. Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken.
```

### collective-agreements-act-1968 p-6f9801d9ef90a1d85a94b6e4 (cited by lk-22b3506c-875f-4360-bc2d-943a2526e9ad, lk-2903c68b-2155-4ba4-aff8-0c869f27bea8, lk-2a2135ab-95dd-433b-9218-856ea3d5789a, lk-2d23fe78-1ae2-4d27-b4f4-3738baead418, lk-31f532fd-c2d3-4e0f-b8de-e5086754a1e4, lk-655e75b9-e1e0-4dd0-9c69-c6c048be0be8, lk-72b6266c-dd27-41f2-ab5f-db19907c521e)

```text
Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd.
Wanneer een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding regelmatig wordt opgezegd, heft de Koning het besluit tot algemeen verbindend verklaring op met ingang van de datum waarop de overeenkomst een einde neemt.
```

### collective-agreements-act-1968 p-a3ad05756a53178d34f9bc2b (context by lk-22b3506c-875f-4360-bc2d-943a2526e9ad, lk-2903c68b-2155-4ba4-aff8-0c869f27bea8, lk-2a2135ab-95dd-433b-9218-856ea3d5789a, lk-2d23fe78-1ae2-4d27-b4f4-3738baead418, lk-31f532fd-c2d3-4e0f-b8de-e5086754a1e4, lk-655e75b9-e1e0-4dd0-9c69-c6c048be0be8, lk-72b6266c-dd27-41f2-ab5f-db19907c521e)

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

### collective-agreements-act-1968 p-384076158ee5caffb9ca3388 (cited by lk-22b3506c-875f-4360-bc2d-943a2526e9ad, lk-2903c68b-2155-4ba4-aff8-0c869f27bea8, lk-2a2135ab-95dd-433b-9218-856ea3d5789a, lk-2d23fe78-1ae2-4d27-b4f4-3738baead418, lk-31f532fd-c2d3-4e0f-b8de-e5086754a1e4, lk-655e75b9-e1e0-4dd0-9c69-c6c048be0be8, lk-72b6266c-dd27-41f2-ab5f-db19907c521e)

```text
Art. 19. De overeenkomst is bindend voor :
1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;
2. de organisaties en werkgevers die tot de overeenkomst toetreden en de werkgevers die lid van die organisaties zijn, vanaf de toetreding;
3. de werkgevers die lid worden van een gebonden organisatie, vanaf de datum van hun lidmaatschap;
4. alle werknemers van een gebonden werkgever.
```

### collective-agreements-act-1968 p-f7af872a5b2e30a00d83a99b (context by lk-22b3506c-875f-4360-bc2d-943a2526e9ad, lk-2903c68b-2155-4ba4-aff8-0c869f27bea8, lk-2a2135ab-95dd-433b-9218-856ea3d5789a, lk-2d23fe78-1ae2-4d27-b4f4-3738baead418, lk-31f532fd-c2d3-4e0f-b8de-e5086754a1e4, lk-655e75b9-e1e0-4dd0-9c69-c6c048be0be8, lk-72b6266c-dd27-41f2-ab5f-db19907c521e)

```text
Art. 20. Wanneer een onderneming geheel of gedeeltelijk wordt overgedragen, moet de nieuwe werkgever de overeenkomst die de vroegere werkgever bond, eerbiedigen totdat zij ophoudt uitwerking te hebben.
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-3a94af6f4ab2c861f5080f96 (cited by lk-2903c68b-2155-4ba4-aff8-0c869f27bea8)

```text
Art. 3. Een aanvullende overeenkomst regelt bepaalde arbeidsvoorwaarden van de aan boord van het baggermaterieel tewerkgestelde arbeiders, alsmede van de arbeiders die na het aanleggen van de dijken op het stort zijn tewerkgesteld, met uitzondering van diegenen die tewerkgesteld zijn aan de voorbereiding van het stort en aan het ophogen van de dijken.
Een andere aanvullende overeenkomst regelt bepaalde arbeidsvoorwaarden van de arbeiders tewerkgesteld in de betoncentrales die stortklaar beton produceren en leveren aan derden.
Voor de bij deze aanvullende overeenkomsten niet beoogde gevallen, geldt de huidige collectieve arbeidsovereenkomst.
HOOFDSTUK II. - Lonen, basisschalen
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-84c5a5a3a45687a4ec160e66 (context by lk-2903c68b-2155-4ba4-aff8-0c869f27bea8)

```text
Art. 4. De minimumlonen van de arbeiders tewerkgesteld in de ondernemingen bedoeld in artikel 1, zijn per 1 januari 2009 als volgt vastgesteld :
Categorie I 12,197 EUR Catégorie I 12,197 EUR
Categorie I A 12,807 EUR Catégorie I A 12,807 EUR
Categorie II 13,003 EUR Catégorie II 13,003 EUR
Categorie II A 13,653 EUR Catégorie II A 13,653 EUR
Categorie III 13,828 EUR Catégorie III 13,828 EUR
Categorie IV 14,681 EUR Catégorie IV 14,681 EUR
HOOFDSTUK III. - Categorieën van arbeiders : definities
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-8c6138092bfe9397c4fe90dc (cited by lk-2903c68b-2155-4ba4-aff8-0c869f27bea8, lk-2a2135ab-95dd-433b-9218-856ea3d5789a)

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
Inhoudstafel van 16 oktober 2012
Numac : 2012012039
2012012039
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-7618c1e186327c29e78fd974 (context by lk-2903c68b-2155-4ba4-aff8-0c869f27bea8, lk-2a2135ab-95dd-433b-9218-856ea3d5789a)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
20 SEPTEMBER 2012. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 13 oktober 2011, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de arbeidsvoorwaarden 2009-2010 (1)
ALBERT II, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### collective-agreements-act-1968 p-36a9cc3e736c8903030147ce (context by lk-2903c68b-2155-4ba4-aff8-0c869f27bea8, lk-2a2135ab-95dd-433b-9218-856ea3d5789a)

```text
Art. 34. De Koning kan het besluit tot algemeen verbindend verklaring geheel of gedeeltelijk opheffen, in de mate waarin de overeenkomst niet meer beantwoordt aan de toestand en de voorwaarden die de algemeen verbindend verklaring hebben verantwoord.
De Minister kan evenwel slechts dan de Koning voorstellen dit besluit op te heffen indien het paritair orgaan, waarin de overeenkomst werd gesloten, met deze opheffing zijn instemming betuigd heeft.
De Koning kan eveneens het besluit tot algemeen verbindend verklaring opheffen wanneer de overeenkomst een bepaling bevat die ingevolge artikel 9 of 10 nietig is. Is de nietigheid ontstaan na de inwerkingtreding van het besluit, dan wordt dit opgeheven met ingang van de datum waarop de nietigheid is ontstaan.
Indien de Minister overweegt aan de Koning voor te stellen het besluit op te heffen in toepassing van het bij het derde lid bepaalde, verwittigt hij vooraf het betrokken paritair orgaan.
HOOFDSTUK III. _ PARITAIRE COMITES.
AFDELING I. _ OPRICHTING EN BEVOEGDHEID.
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-84cc046cd1651c18646e7a28 (context by lk-2a2135ab-95dd-433b-9218-856ea3d5789a)

```text
§ 4. Voor de arbeiders die zich met de trein verplaatsten is het bedrag van de terugbetaling van de reiskosten opgenomen in barema A. Dit barema bepaalt het wekelijks verschuldigd bedrag per afstand in kilometer, zoals vermeld op de treinkaart.
Voor de arbeiders die zich op eigen kracht met een ander vervoermiddel dan de trein verplaatsen is het bedrag van de terugbetaling van de reiskosten opgenomen in barema B. Dit barema bepaalt het wekelijks verschuldigd bedrag voor de werkelijke totale afstand die per dag wordt afgelegd.
Bij elke wijziging van de tarieven van het spoorwegvervoer wordt het bedrag van de terugbetaling van de reiskosten vermeld in de barema's A en B aangepast. De nieuwe barema's maken telkens het voorwerp uit van een document dat, na akkoord van de ondertekenende partijen van deze overeenkomst, wordt neergelegd op de Griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg.
Ingeval de arbeider voor zijn verplaatsing gebruik maakt van meerdere vervoermiddelen (trein, autobus, persoonlijk vervoermiddel, enz.), moet de tegemoetkoming afzonderlijk berekend worden voor het traject dat de arbeider per trein aflegt (barema A) en voor het traject dat hij met andere vervoermiddelen aflegt (barema B), en worden de aldus bekomen bedragen opgeteld.
Als alle nodige gegevens voor de berekening van het overeenstemmend bedrag niet kunnen worden teruggevonden in de barema's, wordt voor de ontbrekende afstanden van minder dan 10 km gebruik gemaakt van een éénvormig valorisatietarief van 0,25 EUR per wekelijk afgelegde kilometer.
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-027d85355172236bd79669ab (cited by lk-2a2135ab-95dd-433b-9218-856ea3d5789a)

```text
§ 5. Voor zover de minimumafstand bepaald in § 3, laatste lid bereikt wordt, is de mobiliteitsvergoeding verschuldigd voor alle werkelijk afgelegde kilometers.
Voor de arbeiders die zich met de trein verplaatsen is het dagbedrag van de mobiliteitsvergoeding gelijk aan 0,0744 EUR vermenigvuldigd met het aantal kilometers vermeld op de treinkaart. Met ingang van 1 juli 2009 wordt dit bedrag verhoogd tot 0,0818 EUR.
Voor de arbeiders die zich op eigen kracht met een ander vervoermiddel dan de trein verplaatsen is het basisbedrag van de mobiliteitsvergoeding vastgesteld in functie van de werkelijke totale afstand die per dag wordt afgelegd, overeenkomstig de hieronder vermelde tabel. Het per dag verschuldigde bedrag van de mobiliteitsvergoeding wordt bekomen door het basisbedrag te vermenigvuldigen met het totaal aantal werkelijk afgelegde kilometers.
Werkelijke totale afgelegde afstand
per dag Mobiliteitsvergoeding per km heen en terug Distance totale
réllement parcourue par jour Indemnité de mobilité par km aller et retour
Bedrag per 1 januari 2009 Bedrag vanaf 1 juli 2009 Montant au
1er janvier 2009 Montant à partir
du 1er juillet 2009
0 tot 59 km 0,0441 EUR 0,0485 EUR 0 à 59 km 0,0441 EUR 0,0485 EUR
60 tot 77 km 0,0481 EUR 0,0529 EUR 60 à 77 km 0,0481 EUR 0,0529 EUR
78 tot 103 km 0,0498 EUR 0,0548 EUR 78 à 103 km 0,0498 EUR 0,0548 EUR
104 tot 129 km 0,0515 EUR 0,0567 EUR 104 à 129 km 0,0515 EUR 0,0567 EUR
130 tot 155 km 0,0550 EUR 0,0605 EUR 130 à 155 km 0,0550 EUR 0,0605 EUR
156 tot 207 km 0,0583 EUR 0,0641 EUR 156 à 207 km 0,0583 EUR 0,0641 EUR
208 tot 259 km 0,0601 EUR 0,0661 EUR 208 à 259 km 0,0601 EUR 0,0661 EUR
260 km en meer 0,0618 EUR 0,0680 EUR 260 km et plus 0,0618 EUR 0,0680 EUR
De arbeider die personeel naar en van de werkplaats vervoert, buiten de werkuren met een voertuig ter beschikking gesteld door de werkgever, heeft, gelet op de afstanden die moeten worden afgelegd en de bijzondere onkosten eigen aan de werkgever, recht ten titel van forfaitaire compensatie op en gecorrigeerde mobiliteitsvergoeding. Deze is gelijk aan 0,1076 EUR per werkelijk afgelegde kilometer vanaf de eerste kilometer. Met ingang van 1 juli 2009 wordt dit laatste bedrag verhoogd tot 0,1237 EUR per werkelijk afgelegde kilometer. Bestaande onkostenvergoedingen die minstens gelijkwaardig zijn blijven van kracht.
Indien de reistijd per rit de 2 uur overschrijdt, zijn er twee chauffeurs.
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-978ae49e5d7864012357cd6b (context by lk-2a2135ab-95dd-433b-9218-856ea3d5789a)

```text
§ 6. De patronale tussenkomst wordt, voor wat betreft zijn berekeningswijze, in twee delen gesplitst. Het eerste deel betreft de normale verplaatsing tussen de woonplaats en de sociale zetel of de opstapplaats. Het tweede deel betreft de ex-sedentaire verplaatsing tot aan de werf.
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-17d8709ab9f8c7cc0a4eb835 (context by lk-2a2135ab-95dd-433b-9218-856ea3d5789a)

```text
56 42,50 4,1664 132 74,00 9,8208
57 42,50 4,2408 133 74,00 9,8952
58 44,00 4,3152 134 74,00 9,9696
59 44,00 4,3896 135 74,00 10,0440
60 44,00 4,4640 136 76,00 10,1184
61 45,50 4,5384 137 76,00 10,1928
62 45,50 4,6128 138 76,00 10,2672
63 45,50 4,6872 139 76,00 10,3416
64 45,50 4,7616 140 76,00 10,4160
65 45,50 4,8360 141 78,00 10,4904
66 47,50 4,9104 142 78,00 10,5648
67 47,50 4,9848 143 78,00 10,6392
68 47,50 5,0592 144 78,00 10,7136
69 47,50 5,1336 145 78,00 10,7880
70 47,50 5,2080 146 81,00 10,8624
71 49,50 5,2824 147 81,00 10,9368
72 49,50 5,3568 148 81,00 11,0112
73 49,50 5,4312 149 81,00 11,0856
74 49,50 5,5056 150 81,00 11,1600
75 49,50 5,5800
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-1faa9c33028c2e0ef7d9d32d (cited by lk-2a2135ab-95dd-433b-9218-856ea3d5789a)

```text
76 52,00 5,6544
Gezien om te worden gevoegd bij het koninklijk besluit van 20 september 2012.
De Minister van Werk,
Mevr. M. DE CONINCK
Bijlage 2 aan de collectieve arbeidsovereenkomst van 13 oktober 2011, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de arbeidsvoorwaarden 2009-2010
Barema B. Arbeiders die zich met andere vervoermiddelen verplaatsen (geldig vanaf 1 februari 2009)
Afstand in km Dagelijkse verplaatsing Mobiliteitsvergoeding
Bedrag per dag
Werkelijke totale afstand per dag* Bedrag per week Passagier Bestuurder
Distance en km Déplacement quotidien Indemnité de mobilité
Montant par jour
Distance totale réelle par jour* Montant par semaine Passager Chauffeur
1 0,1076
2 0,2152
3 0,3228
4 0,4304
5 0,5380
6 0,6456
7 0,7532
8 0,8608
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-c5eb559f06afd76bed146dd6 (context by lk-2a2135ab-95dd-433b-9218-856ea3d5789a)

```text
9 0,9684
10 11,00 0,4410 1,0760
11 11,35 0,4851 1,1836
12 11,70 0,5292 1,2912
13 12,05 0,5733 1,3988
14 12,40 0,6174 1,5064
15 12,75 0,6615 1,6140
16 13,10 0,7056 1,7216
17 13,80 0,7497 1,8292
18 14,50 0,7938 1,9368
19 14,85 0,8379 2,0444
20 15,20 0,8820 2,1520
21 15,55 0,9281 2,2596
22 15,90 0,9702 2,3672
23 16,25 1,0143 2,4748
24 16,60 1,0584 2,5824
25 16,95 1,1025 2,6900
26 17,30 1,1466 2,7976
27 17,65 1,1907 2,9052
28 18,00 1,2348 3,0128
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-ebbbbf60f47739c35d6b29ac (cited by lk-2a2135ab-95dd-433b-9218-856ea3d5789a)

```text
§ 2. De werkgever moet tussenkomen in de kosten die de arbeider daarvoor maakt. Deze tussenkomst omvat een terugbetaling van de reiskosten berekend op basis van de tarieven van het spoorwegvervoer wanneer de arbeider zich op eigen kracht verplaatst. Ze wordt aangevuld met een mobiliteitsvergoeding die de arbeider eveneens geniet wanneer hij zich verplaatst met een voertuig dat de werkgever ter beschikking stelt.
Wanneer de werkgever voor de verplaatsingen een voertuig ter beschikking stelt, genieten de arbeiders van een terugbetaling van de reiskosten zoals hierna bepaald voor de eventuele verplaatsing tussen hun woonplaats en de opstapplaats en van de mobiliteitsvergoeding over het ganse traject. Onder opstapplaats wordt verstaan de op ondernemingsniveau afgesproken plaats van waaruit en tot waar de arbeider gebruik maakt van het voertuig dat de werkgever ter beschikking stelt.
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-12d5efe218a700c3a7f6f7d9 (cited by lk-2a2135ab-95dd-433b-9218-856ea3d5789a)

```text
§ 3. Het bedrag van de tussenkomsten van de werkgever wordt bepaald op basis van het aantal werkelijk afgelegde kilometers. De wijze en de modaliteiten van de berekening van de werkelijk afgelegde afstand, worden in overleg op ondernemingsniveau vastgesteld. Voor verplaatsingen met de trein geldt ais werkelijk afgelegde afstand steeds het aantal kilometer vermeld op de treinkaart.
Indien de berekeningswijze niet is vastgelegd op ondernemingsniveau of bij betwisting wordt het aantal te vergoeden kilometers bepaald met toepassing van de routeplanner Mappy beschikbaar op het internet ().
De werkgever is echter vrijgesteld van de betaling van de tussenkomsten indien de werkelijke totale afstand die die per dag wordt afgelegd minder dan 10 km bedraagt.
Deze vrijstelling geldt niet voor de terugbetaling van de reiskosten voor de verplaatsingen met de trein.
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-1f818e33ccb88efcb4e78851 (context by lk-2a2135ab-95dd-433b-9218-856ea3d5789a)

```text
Art. 30. § 1. De verplaatsingen die de arbeiders moeten doen tussen hun woonplaats en de sociale zetel of de plaats van tewerkstelling dienen te gebeuren op eigen kracht uitgezonderd indien de werkgever voor deze verplaatsingen een voertuig ter beschikking stelt.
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

### pc124-cao-2022-02-10-rest-days p-a30b534b88d30c600c4ab9a5 (cited by lk-2b169cbb-4b4c-4ad2-ba65-e84cdcf7a7e1)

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

### pc124-cao-2022-02-10-rest-days p-3fa9430cf8d5eb6e09a6ade9 (cited by lk-2b169cbb-4b4c-4ad2-ba65-e84cdcf7a7e1)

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

### pc124-training-employment-cao-2021-12-16 p-17241c4631c28f49475dd3f6 (context by lk-2d23fe78-1ae2-4d27-b4f4-3738baead418)

```text
§ 6. Onverminderd de bepalingen van § 3 heeft de § 6. Sans préjudice des dispositions du § 3, aussi
werkgever de keuze om zijn aanvraag tot longtemps que le système sectoriel de
terugbetaling rechtstreeks naar de bevoegde "remboursement-subrogation" est autorisé sur la
gewestelijke administratie te sturen of een beroep base de la réglementation en vigueur dans la
te doen op het stelsel van "terugbetaling- région de l'unité d'établissement de l'entreprise,
indeplaatsstelling" zolang het sectorale stelsel van l'employeur a le choix d'adresser directement sa
"terugbetaling-indeplaatsstelling" wordt toegestaan demande de remboursement à l'administration
op grond van de reglementering die geldt in het régionale compétente ou de faire appel au
gewest waar de vestigingseenheid van de système sectoriel de "remboursement-
onderneming is gevestigd. subrogation".
§ 1-: Ongeacht de in het kader van §.§5 en 6 § 7. Indépendamment du choix posé dans le cadre
c ~ ~ gemaakte~keu2::e~k'8n~de-~onderneming~eonstruetiv~~~~~fles~g§~=et~6~,~~'l1entreprise=peut~~mandatet'~~=c~~
Organisatie opleidings/tewerkstellingsstelsels - CAO - 16/12/2021 - CCT - Organisation régimes formation/emploi - 12
opdracht geven om de volledige administratieve en Constructiv pour prendre en charge l'ensemble du
financiële opvolging van haar dossier op zich te suivi administratif et financier de son dossier.
nemen.
```

### pc124-training-employment-cao-2021-12-16 p-7f7747f87da9b471522389b4 (cited by lk-2d23fe78-1ae2-4d27-b4f4-3738baead418)

```text
Artikel 32. § 1. Om in aanmerking te komen voor Article 32. § 1er• Pour ouvrir le droit aux
de sectorale steunmaatregelen waarin de artikelen interventions sectorielles prévues par les articles
30 en 31 van deze overeenkomst voorzien, moet de 30 et 31 de cette convention, la formation
beroepsopleiding worden georganiseerd door een professionnelle doit être organisée par un centre
opleidingscentrum dat over een structurele de formation disposant d'un agrément sectoriel
sectorale erkenning beschikt en dat onder het structurel et relevant des partenaires publics et
gezag van de volgende publieke en sectorale sectoriels suivants: VDAB, Forem, Bruxelles-
partners valt: VDAB, Forem, Bruxelles-Formation, Formation, Arbeitsamt, CDR Construction,
Arbeitsamt, BRC Bouw, IFAPME, SYNTRA, IFAPME, SYNTRA, EFPME, IAWM,
EFPME, IAWM, Confederatie Bouw, Bouwunie en Confédération Construction, Bouwunie et FEMA.
FEMA.
```

### pc124-training-employment-cao-2021-12-16 p-8fab9266d2f37d46d4061b51 (context by lk-2d23fe78-1ae2-4d27-b4f4-3738baead418)

```text
§ 2. Voor de opleidingsuren in de onderneming die § 2. Pour les heures de formation en entreprise qui
in aanmerking kunnen komen voor een peuvent bénéficier d'une intervention des autorités
tussenkomst van de gewestelijke of régionales ou communautaires, le système
gemeenschapsoverheden, is de sectorale regeling sectoriel de "remboursement-subrogation" prévu
van "terugbetaling-indeplaatsstelling" bedoeld bij par l'article 31, § 2 de cette convention est
```

### pc124-training-employment-cao-2021-12-16 p-7dfb87f66e82bfde4e6bc596 (context by lk-2d23fe78-1ae2-4d27-b4f4-3738baead418)

```text
artikel 31, § 2 van deze overeenkomst ook van également d'application. Les employeurs qui sont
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

### pc124-training-employment-cao-2021-12-16 p-44bc9a532521fa46c0273ac3 (cited by lk-2d23fe78-1ae2-4d27-b4f4-3738baead418, lk-655e75b9-e1e0-4dd0-9c69-c6c048be0be8)

```text
§ 3. Bij opleidingen die verstrekt worden door § 3. Pour les formations dispensées par d'autres
andere opleidingscentra dan die welke in paragraaf centres de formation que ceux qui sont visés au
1 worden bedoeld, kent Constructiv de sectorale § 1er, Constructiv octroie l'intervention sectorielle
tussenkomst toe als het centrum beschikt over een lorsque le centre dispose ou a obtenu un agrément
erkenning verleend door Constructiv of een octroyé par Constructiv.
dergelijke erkenning heeft behaald.
Hoofdstuk 3. De regeling van de Chapitre 3. Le régime des formations
winteropleidingen hivernales
```

### pc124-training-employment-cao-2021-12-16 p-e6ec923666cf5e909b3a7840 (cited by lk-2d23fe78-1ae2-4d27-b4f4-3738baead418, lk-655e75b9-e1e0-4dd0-9c69-c6c048be0be8)

```text
Artikel 33. § 1. De werkgever die het initiatief neemt Article 33. § 1er. L'employeur qui prend l'initiative
om een beroep te doen op de regeling van de du recours au régime des formations hivernales,
winteropleidingen, waarvan de uitvoering wordt dont la mise en œuvre est coordonnée par
gecoördineerd door Constructiv, kan deze regeling Constructiv, peut bénéficier de l'application de ce
toepassen zonder te moeten wachten tot de régime sans attendre d'avoir épuisé le droit de
uitputting van het recht van de onderneming op de l'entreprise à l'application des régimes de
toepassing van de door hoofdstuk 2 van deze titel formation organisés par le Chapitre 2 de ce titre.
georgan iseerde opleidingsregelingen.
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

### pc124-training-employment-cao-2021-12-16 p-de3b9b5f9c91bed4f2911e1b (context by lk-31f532fd-c2d3-4e0f-b8de-e5086754a1e4)

```text
§ 4. Alle opleidingen komen in aanmerking voor een § 4. Toutes les formations, pour autant qu'elles
sectorale financiering op voorwaarde dat zij répondent aux critères définis au § 3 entrent en
voldoen aan de criteria bepaald in § 3. considération pour un financement sectoriel.
```

### pc124-training-employment-cao-2021-12-16 p-f13288f8beaabddfc8a2ddc3 (cited by lk-31f532fd-c2d3-4e0f-b8de-e5086754a1e4)

```text
Artikel 21. Het geheel van opleidingsprogramma's, Article 21. L'ensemble des programmes de
waarvoor een sectorale financiering wordt formation pour lesquels un financement sectoriel
gevraagd, mag niet meer bedragen dan het plafond est demandé ne peut excéder le plafond de 140
van 140 uur per werknemer en per jaar. Het jaar heures par travailleur et par année débutant le 1er
loopt van 1 september tot 31 augustus van het septembre et se terminant le 31 août de l'année
volgende kalenderjaar. civile suivante.
```

### pc124-training-employment-cao-2021-12-16 p-d4e80f620d18249fd0cbd841 (context by lk-31f532fd-c2d3-4e0f-b8de-e5086754a1e4)

```text
Artikel 22. Ten behoeve van de kleine en Article 22. Constructiv détermine, à l'intention des
middelgrote ondernemingen stelt Constructiv petites et moyennes entreprises, des modèles de
modellen van opleidingsprogramma's op die in de programme de formation pouvant être insérés
opleidingsplannen, die in de ondernemingen dans les plans de formation adoptés au sein de
worden aangenomen, kunnen worden ingevoegd. ces entreprises.
De bij artikel1 bedoelde ondernemingen kunnen tot Les entreprises visées à l'article 1er peuvent
de geprogrammeerde opleidingen van Constructiv accéder aux regimes des formations
toetreden door het aannemen van een programmées de Constructiv par l'adoption d'un
opleidingsplan. plan de formation.
```

### pc124-training-employment-cao-2021-12-16 p-dcd28753feee47b36bf29cc4 (context by lk-31f532fd-c2d3-4e0f-b8de-e5086754a1e4)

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
Organisatieopleidings/tewerkstellingsstelsels- CAO -16/12/2021- CCT - Organisationrégimesformation/emploi- 8
• de ogenblikken, binnen de periode van één • les moments de la période annuelle prévus
jaar, waarop de verschillende pour l'application des divers programmes de
opleidingsprogramma's zullen plaatsvinden. formation.
```

### pc124-training-employment-cao-2021-12-16 p-16097ccd07911e2f09efefd0 (cited by lk-31f532fd-c2d3-4e0f-b8de-e5086754a1e4)

```text
§ 2. Elk opleidingsprogramma dat in het opleidings- § 2. Chaque programme de formation déterminé
plan van de onderneming is vastgesteld, bedraagt par le plan de formation de l'entreprise a une durée
minimaal4 uur en maximaal140 uur. minimale de 4 heures et une durée maximale de
140 heures.
```

### pc124-training-employment-cao-2021-12-16 p-f6266986032ed9b460f95ccf (context by lk-31f532fd-c2d3-4e0f-b8de-e5086754a1e4)

```text
§ 3. Een opleidingsprogramma kan samengesteld § 3. Un programme de formation peut être
zijn uit verschillende modules van technische vor- composé de différents modules de formation
ming, algemene vorming en/of veiligheidsopleiding technique, de formation générale et/ou de
op voorwaarde dat die modules verband houden formation en matière de sécurité à la condition que
met de taken die in de onderneming worden uitge- ces modules se rapportent aux tâches qui sont
voerd. De verschillende opleidingsmodules mogen exécutées dans l'entreprise. Les différents
niet korter duren dan de minimale duur die § 2 modules de formation ne peuvent avoir une durée
voorschrijft. inférieure à la durée minimale prévue au § 2.
```

### pc124-cao-2023-06-26-training-employment p-a4e8b006b9176edf44b0bbd6 (context by lk-37d86984-9c5d-49f4-96f7-635737d0743f)

```text
Artikel 48. § 1. De meester-mentor is verplicht alle Article 48. § 1er• Le maître-mentor est tenu de
noodzakelijke initiatieven te nemen voor de développer toutes les actions nécessaires à la
praktische en theoretische opleiding van de formation pratique et théorique de l'ouvrier dont il
arbeider waarvoor hij instaat. a la responsabilité.
```

### pc124-cao-2023-06-26-training-employment p-40f80d4047e43b653c037575 (cited by lk-37d86984-9c5d-49f4-96f7-635737d0743f)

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

### pc124-cao-2023-06-26-training-employment p-2a3b4cb9c00da0c05eb9edbe (cited by lk-37d86984-9c5d-49f4-96f7-635737d0743f)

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

### pc124-conditions-cao-2011-binding-2012-09-20-b p-8140ed3b1b7fad253d73b878 (cited by lk-4b5f52e6-c84b-41c2-b346-cf17f4ac4da6)

```text
B. Lijst der hinderlijke of lastige werken
Toe te kennen loonbijslag (pct.)
Werkzaamheden van arbeiders belast met werken van effectieve dakbedekking . . . . . 4
Werk van de kalorifugeurs wanneer zij los glaswol gebruiken . . . . . 5
Het hanteren van de betonbreker, het mechanische heiblok of de pneumatische hamer . . . . . 10
Bedienen van een pneumatische boorhamer of betonbreker van minstens 15 kilo . . . . . 15
Bestratingwerken . . . . . 10
Uitblazen van bestratingsvoegen met samengeperste lucht . . . . . 10
Aanleggen van wegenasfalt : voor de bestuurders van de afwerkmachine, de aanstampers, de harkers en de walsbestuurders . . . . . 10
Grondstabilisatiewerken met kalk met inbegrip van de chauffeurs doorlopend tewerkgesteld op een der gelijke bouwplaats . . . . . 25
Het werken met een thermische lans :
- buiten . . . . . 25
- binnen . . . . . 50
Werken in samengeperste lucht :
Druk van :
0 tot 1.250 g/cm2 . . . . . 50
1.251 tot 2.000 g/cm2 . . . . . 100
2.001 tot 2.500 g/cm2 . . . . . 200
2.501 tot 3.000 g/cm2 . . . . . 300
De volgende prestaties worden van de arbeiders gevraagd :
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

### pc124-training-employment-cao-2021-12-16 p-3370e2b03b034837c2aa3739 (cited by lk-655e75b9-e1e0-4dd0-9c69-c6c048be0be8)

```text
§ 2. De winteropleiding kan enkel worden § 2. La formation hivernale ne peut être organisée
georganiseerd door een opleidingscentrum dat over que par un centre de formation disposant d'un
een structurele sectorale erkenning beschikt en agrément sectoriel structurel et relevant des
~c~c~
C~~ "me"8ïb'epâald~bij~volgem:le~partners':""VBAB7"'eBR~""'~'~~
~cpartenaire~suivants:~"VBAB~·Forem;·Bruxettes" .~ ·····00
Organisatie opleidings/tewerkstellingsstelsels - CAO - 16/12/2021 - CCT - Organisation régimes formation/emploi -13
Bouw, Bruxelles-Formation, Forem, Arbeitsamt, Formation, Arbeitsamt, CDR Construction,
IFAPME, EFPME, IAWM, Confederatie Bouw, IFAPME, EFPME, IAWM, Confédération
Bouwunie en FEMA. Construction, Bouwunie et FEMA.
```

### pc124-training-employment-cao-2021-12-16 p-f480da733cdbc1945baea741 (cited by lk-655e75b9-e1e0-4dd0-9c69-c6c048be0be8)

```text
§ 3. Constructiv neemt een deel van de kosten voor § 3. Constructiv prend en charge une partie des
de organisatie van de beroepsopleiding in het coûts relatifs à l'organisation de la formation
bevoegde opleidingscentrum op zich. Constructiv professionnelle dans le centre de formation
betaalt aan de werkgever een forfaitair bedrag van compétent. Constructiv rembourse à l'employeur
€ 10 per effectief gevolgd opleidingsuur terug, met un montant forfaitaire de 1D,DO € par heure de
een maximum van 160 uur per winterperiode. formation effectivement suivie avec un maximum
de 160 heures par période hivernale.
Wanneer de in het vorige lid bedoelde opleiding Lorsque la formation visée à l'alinéa précédent est
gratis door het opleidingscentrum wordt organisée gratuitement par le centre de formation,
georganiseerd, zal Constructiv dit bedrag van € 10 Constructiv verse ce montant de 1D,DO €
rechtstreeks aan het opleidingscentrum betalen. directement au centre de formation. Le centre de
Het opleidingscentrum moet op voorhand het formation doit préalablement transmettre le
opleidingsprogramma en de kostenstructuur programme de la formation et la structure du coût.
doorgeven.
```

### pc124-training-employment-cao-2021-12-16 p-c6f0fe2586aaee893ca68cbc (context by lk-655e75b9-e1e0-4dd0-9c69-c6c048be0be8)

```text
Artikel 34. § 1. Constructiv kent aan Article 34. § 1er. Constructiv octroie aux ouvriers
bouwvakarbeiders, die op vraag van de werkgever, de la construction qui, à la demande de
een winteropleiding volledig hebben gevolgd en l'employeur, ont suivi intégralement et avec fruit
gunstig hebben beëindigd, een opleidingspremie une formation hivernale une prime à la formation
toe van € 55 per opleidingsdag van minimaal 8 uur. de 55,00 € par journée de formation de 8 heures
au minimum.
```

### pc124-training-employment-cao-2021-12-16 p-ad1aa5a00544f4043f15c72d (context by lk-72b6266c-dd27-41f2-ab5f-db19907c521e)

```text
§ 2. Voor de opleidingsdagen die worden georgani- § 2. Pour les journées de formation organisées en
seerd bij toepassing van de bij hoofdstuk 2 van titel application des régimes de formation définis par Ie
III van deze overeenkomst bepaalde Chapitre 2 du Titre III de cette convention, les
,~, ~~.,~ , , .. ople.id.ingsrefleHnge.n
•.•hebbe.tl~de~arb.e.iders~.eelll~ ~ ~ ..~o.uvr.iers~n.'.otlt.."pas.dr.oi.Là~l:o.ctro..i~.es~pdme."",s
~~~
Organisatie opleidings/tewerkstellingsstelsels - CAO - 16/12/2021 - CCT - Organisation régimes formation/emploi - 19
recht op de premies voorzien in de bij § 1 bedoelde déterminées par la convention collective de travail
collectieve arbeidsovereenkomst. visée au § 1er.
```

### pc124-training-employment-cao-2021-12-16 p-1545778ab61106865117c066 (cited by lk-72b6266c-dd27-41f2-ab5f-db19907c521e)

```text
§ 3. De bij artikels 30 en 31 van deze overeenkomst § 3. Les avantages visés aux articles 30 et 31 de
bedoelde voordelen mogen niet worden cette convention ne peuvent pas être cumulés
gecumuleerd met de premies die werden avec les primes déterminées par la convention
vastgesteld bij de bij § 1 bedoelde collectieve ar- collective de travail visée au § 1er.
beidsovereenkomst.
Hoofdstuk 2. De initiatieven ten voordele Chapitre 2. Les actions en faveur de
van de specifieke risicogroepen groupes à risques spécifiques
Afdeling 1. Voortzetting van de inspanningen Section 1. Poursuite des efforts
```

### pc124-training-employment-cao-2021-12-16 p-bf0463d41abfed834c083a36 (context by lk-72b6266c-dd27-41f2-ab5f-db19907c521e)

```text
Artikel 56. De inspanningen ten voordele van de Article 56. Les efforts en faveur des "groupes à
"risicogroepen bouw" die worden geleverd in risques construction", entrepris en application des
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

### pc124-training-employment-cao-2021-12-16 p-d4e83977ae0cf4c963569d58 (context by lk-72b6266c-dd27-41f2-ab5f-db19907c521e)

```text
Artikel 54. Constructiv stelt specifieke Article 54. Constructiv établit des modules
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

### pc124-training-employment-cao-2021-12-16 p-0c8636933c496f96385c8696 (cited by lk-72b6266c-dd27-41f2-ab5f-db19907c521e)

```text
Artikel 55. § 1. Een afzonderlijke collectieve Article 55. § 1er• Une convention collective de tra-
arbeidsovereenkomst regelt de toekenning van te- vail distincte réglemente l'octroi de primes à
werkstellings- of opleidingspremies aan de werkge- l'emploi ou à la formation aux employeurs de la
vers van de bouwen aan hun arbeiders. construction et à leurs ouvriers.
```

### pc124-training-employment-cao-2021-12-16 p-ab3d13a4ed9a1ff9bfc35116 (context by lk-72b6266c-dd27-41f2-ab5f-db19907c521e)

```text
Artikel 29. De arbeider die betrokken is bij de Article 29. L'ouvrier concerné par l'application du
toepassing van de regeling van de régime de la formation en semaine a droit, à
weekdagopleiding heeft, ten laste van zijn charge de l'employeur, au paiement de sa
werkgever, recht op de betaling van zijn normale rémunération normale pour les heures de
loon voor de uren opleiding die in toepassing van formation dispensées en application de ce régime.
deze regelingen worden verstrekt.
Afdeling 5. Sectorale tussenkomst in de kosten Section 5. Intervention sectorielle dans les
van weekdagopleidingen coûts de la formation en semaine
```

### pc124-training-employment-cao-2021-12-16 p-95db7a1671508ce653c0b498 (cited by lk-72b6266c-dd27-41f2-ab5f-db19907c521e)

```text
Artikel 30. § 1. Binnen de grenzen van de Article 30. § 1er. Dans les limites des disponibilités
beschikbare middelen en mits de in deze afdeling budgétaires et moyennant Ie respect des
vastgestelde voorwaarden worden nageleefd, kent conditions fixées dans cette section, Constructiv
Constructiv aan de bij artikel 1 bedoelde octroie aux entreprises visées à l'article 1er une
. ····~··~on€lefnemingen~een· ·~··faFfaitaife~",··~seetafale···~·intefVentiancSeetarielle·farfaitaire·dans·la·fafmatiaR···
Organisatie opleidings/tewerkstellingsstelsels - CAO - 16/12/2021 - CCT - Organisation régimes formation/emploi - 10
tussenkomst in de kosten van de weekdagopleiding en semaine. Cette intervention couvre
toe. Deze tussenkomst dekt de tussenkomst in de l'intervention dans le coût salarial ainsi que
loonkosten en de tussenkomst in de l'intervention dans les frais de formation.
opleidingskosten.
```

### pc124-training-employment-cao-2021-12-16 p-0613d01be4c6951ec818f51c (context by lk-72b6266c-dd27-41f2-ab5f-db19907c521e)

```text
§ 2. Als het aantalopleidingsuren gevolgd per § 2. Lorsque le nombre d'heures de formation
werknemer en per jaar dat begint op 1 september suivies par travailleur et par année débutant le 1er
en eindigt op 31 augustus van het volgende septembre et se terminant le 31 août de l'année
kalenderjaar niet de minimumduur bereikt van de civile suivante n'atteint pas la durée minimale des
opleidingen erkend in het kader van de regeling formations reconnues dans le cadre de la
betaald educatief verlof georganiseerd door réglementation du congé-éducation payé organisé
afdeling 6 van hoofdstuk 4 van de herstelwet van par la section 6 du chapitre 4 de la loi de
22 januari 1985 houdende sociale bepalingen, is de redressement du 22 janvier 1985 contenant des
forfaitaire sectorale tussenkomst bedoeld bij § 1 dispositions sociales, l'intervention sectorielle
gelijk aan € 25 per effectief gevolgd opleidingsuur. forfaitaire visée au §1 er est égale à 25,00 € par
heure de formation effectivement suivie.
```

### pc124-training-employment-cao-2021-12-16 p-403ab7e8ec6d66c1fd6a6116 (context by lk-72b6266c-dd27-41f2-ab5f-db19907c521e)

```text
§ 3. Het in artikel 23 van de statuten van Constructiv § 3. Le Comité de gestion prévu à l'article 23 des
bedoelde Beheerscomité legt de betalings- statuts de Constructiv arrête les modalités et délai
modaliteiten en -termijn voor de sectorale du paiement de l'intervention sectorielle. Les
tussenkomst vast. Werkgevers die nog betalingen employeurs qui sont débiteurs envers Constructiv,
aan Constructiv verschuldigd zijn, met inbegrip van en ce compris le régime des timbres fidélité et
het stelsel van de getrouwheids- en intempéries, sont exclus de l'intervention
weerverletzegels, worden uitgesloten uit de sectorielle. Le Comité de gestion prévu à l'article
sectorale tussenkomst. Het in artikel 23 van de 23 des statuts de Constructiv autorise le paiement
statuten van Constructiv bedoelde Beheerscomité de l'intervention sectorielle aux employeurs qui,
staat de betaling van de sectorale tussenkomst toe devenus débiteurs envers Constructiv, ont
aan werkgevers die, nadat ze bedragen régularisé leur situation.
verschuldigd waren aan Constructiv, hun situatie
geregulariseerd hebben.
```

### pc124-training-employment-cao-2021-12-16 p-d34e974b62911e2f818487f1 (cited by lk-72b6266c-dd27-41f2-ab5f-db19907c521e)

```text
Artikel 31. § 1. Onder voorbehoud van Article 31. § 1er. SOUS réserve de ratification par la
bekrachtiging door het Paritair Comité voor het Commission paritaire de la construction,
Bouwbedrijf erkent Constructiv de opleidingen die Constructiv procède à la reconnaissance des
worden georganiseerd in uitvoering van dit formations organisées en exécution de ce chapitre
hoofdstuk met het oog op de toepassing van de en vue de l'application du régime du congé-
regeling betaald educatief verlof georganiseerd éducation payé organisé par la section 6 du
door afdeling 6 van hoofdstuk 4 van de herstelwet chapitre 4 de la loi de redressement du 22 janvier
van 22 januari 1985 houdende sociale bepalingen. 1985 contenant des dispositions sociales.
```

### pc124-training-employment-cao-2021-12-16 p-e6a9334d45901d53efca8c5e (context by lk-72b6266c-dd27-41f2-ab5f-db19907c521e)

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

