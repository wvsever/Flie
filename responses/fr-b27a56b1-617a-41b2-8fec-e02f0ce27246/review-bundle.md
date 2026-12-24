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
  "seconds": 13.4,
  "detail": "run by the remote factory executor at aae41979032e7bbaab5a462742204d98f0868ecc"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.3,
  "detail": "run by the remote factory executor at aae41979032e7bbaab5a462742204d98f0868ecc"
 }
]
```

## lk-d1c20cca-d45d-4cc8-b033-70ddff1205a8

- inputSha256: `29baf4238c05b8477ddc3633cf0f1a0c2f37907dc63c5a6e8b21bbe7f9d7eaac`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-8fc75fa7d5dc05c62a81cd76 (context), wellbeing-at-work-code-2017/p-685153e1a2e4d346c18054c9 (cited), wellbeing-at-work-code-2017/p-eb16a5aee552931c947e086b (context), wellbeing-at-work-code-2017/p-e752788d2b1b42b4c9b44620 (context), wellbeing-at-work-code-2017/p-9e4c19e5733ef047dccdbf49 (cited), wellbeing-at-work-code-2017/p-598c73bea55d29eda00e9247 (context), wellbeing-at-work-code-2017/p-15db2b915912afec182e4de0 (context), wellbeing-at-work-code-2017/p-a0dbedf713bfc60f880283a6 (cited), wellbeing-at-work-code-2017/p-85e8b506bc912ad98520a083 (context), wellbeing-at-work-code-2017/p-4159bcd85783cf64eb1cbfc6 (cited), wellbeing-at-work-code-2017/p-ce88b6173587764d8cba9e3f (context), wellbeing-at-work-code-2017/p-f708e3f8567fb96ca0372518 (context), wellbeing-at-work-code-2017/p-bb19f0c489db9f3087b57d4d (cited), wellbeing-at-work-code-2017/p-27b0bec4def42d8a7cd9b9e0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d1c20cca-d45d-4cc8-b033-70ddff1205a8","kind":"obligation","title":"Maintenance of work equipment must be possible while it is shut down; where that is not possible, appropriate protective measures are taken or the maintenance can be done outside the danger zones (Codex annex IV.2-2, point 3.13, first and second paragraphs; arts. IV.2-2 and IV.2-12)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-685153e1a2e4d346c18054c9","quote":"moeten door de werkgever ten volle in aanmerking worden genomen bij de toepassing van de algemene minimumvoorschriften van bijlage IV.2-2"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9e4c19e5733ef047dccdbf49","quote":"Voor zover de bepalingen bedoeld in het eerste lid niet of slechts ten dele van toepassing zijn moeten de arbeidsmiddelen die ter beschikking van de werknemers zijn gesteld in de onderneming of inrichting voldoen aan de algemene minimumvoorschriften bedoeld in de bijlage IV.2-2"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-a0dbedf713bfc60f880283a6","quote":"zijn van toepassing met inachtneming van de voorschriften van artikel IV.2-12 en wanneer het overeenkomstig gevaar voor het betrokken arbeidsmiddel bestaat."},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-a0dbedf713bfc60f880283a6","quote":"voor zover van toepassing op arbeidsmiddelen die in gebruik zijn, vergen niet noodzakelijkerwijs dezelfde maatregelen als de essenti"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-4159bcd85783cf64eb1cbfc6","quote":"Onderhoudswerkzaamheden moeten kunnen plaatsvinden wanneer het arbeidsmiddel uitgeschakeld is."},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-4159bcd85783cf64eb1cbfc6","quote":"Indien dat niet mogelijk is, moeten er passende beveiligingsmaatregelen voor het verrichten van deze werkzaamheden worden genomen of moeten de werkzaamheden buiten de gevaarlijke zones kunnen plaatsvinden."},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bb19f0c489db9f3087b57d4d","quote":"Inwerkingtreding : 12 juni 2017"}],"actor":{"text":"The employer making work equipment available to workers (art. IV.2-2 names the employer as applying the general minimum requirements of annex IV.2-2; art. IV.2-12 requires the equipment made available to meet them).","evidenceIds":["e1"]},"action":{"text":"Ensure maintenance can be carried out while the equipment is shut down; where that is not possible, take appropriate protective measures for the maintenance or ensure it can be done outside the danger zones.","evidenceIds":["e5","e6"]},"conditions":[{"text":"Annex IV.2-2 applies to work equipment made available in the undertaking only to the extent that the rules implementing the EU directives applicable to that equipment (such as the machinery rules) do not apply or apply only in part (art. IV.2-12, second paragraph; annex IV.2-2, point 1).","evidenceIds":["e2","e3"]},{"text":"The requirement applies where the corresponding danger exists for the equipment concerned (annex IV.2-2, point 1).","evidenceIds":["e3"]},{"text":"For equipment already in use, the general minimum requirements do not necessarily require the same measures as the essential requirements for new equipment (annex IV.2-2, point 1, second paragraph; quote e4).","evidenceIds":["e4"]}],"limitations":["Research package rq-476c5312c81a4d2bf6bedccd635ec521 (wellbeing-at-work-code-2017). Passage: p-4159bcd85783cf64eb1cbfc6 (annex IV.2-2, points 3.12 and 3.13); scope: annex IV.2-2 point 1 (p-a0dbedf713bfc60f880283a6), arts. IV.2-2 (p-685153e1a2e4d346c18054c9) and IV.2-12 (p-9e4c19e5733ef047dccdbf49).","Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-phrase.","'Danger zone' is defined in annex IV.2-2, point 2.1 (any zone in or around the equipment where an exposed worker's presence endangers that worker's well-being). The word 'well-being' applies since 20 June 2024; before that date the definition named the worker's safety or health (royal decree of 12 May 2024, art. 104, wellbeing-codex-simplification-royal-decree-2024-05-12, passage p-b95da91d9684c196853ff9ec).","Related: record lk-c3a91862-41ec-4473-b2ea-d82d1fabbc31 summarises other general minimum requirements of annex IV.2-2. Point 3.13, third and fourth paragraphs, still prohibits some work while tools or machines are in motion or in operation, also where the second paragraph allows maintenance without shutdown: cleaning or repairing (lk-bee88215-80b4-49ae-af15-f2d355e28217), certain tightening of wedges, bolts or similar parts (lk-6e9fab35-bc8d-4999-af99-241d39710a51) and lubricating dangerous parts unless the procedures offer all desirable safety guarantees (lk-e4196ac6-2d3a-4ed6-beea-57706f5b4d09).","LR5 improvement 2026-12-12: split from the compound record lk-a9d699c7-5309-4d6e-baf7-6425cb7fee68, which bundled independently triggered duties; this record states annex IV.2-2, point 3.13, first and second paragraphs (maintenance while shut down). The original keeps its text and history.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-a9d699c7-5309-4d6e-baf7-6425cb7fee68","evidenceIds":["e5","e6"],"note":"Atomic successor: annex IV.2-2, point 3.13, first and second paragraphs (maintenance while shut down)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-12","evidenceIds":["e7"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. IV.2-2, Art. IV.2-12, Art. NIV.2-2."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-dc04cf35-9863-4808-8bd2-bf47e087581e

- inputSha256: `6fc89fc72546edc41cfd25c255c69c1fefec2c38e8f54c10a505b852dd8fe4d4`
- dependencyDigests: `{}`
- passages: economic-law-code-2013/p-6b486450fa2c0652d6ea10fd (context), economic-law-code-2013/p-f7c4804c10787c0c09983f33 (cited), economic-law-code-2013/p-048ca0d4969ab32f1fcc952e (cited), economic-law-code-2013/p-c0466a7265e2ca8d1f77e705 (context), economic-law-code-2013/p-5e31d9180c5f305c5825fb75 (context), economic-law-code-2013/p-9794f1b7686cf48995297390 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-dc04cf35-9863-4808-8bd2-bf47e087581e","kind":"obligation","title":"For an electronically concluded distance contract with a payment obligation, the order button is labelled only 'bestelling met betalingsverplichting' or equivalent; otherwise the consumer is not bound (Code of Economic Law art. VI.46 § 2)","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"economic-law-code-2013","passageId":"p-f7c4804c10787c0c09983f33","quote":"Indien een overeenkomst op afstand die op elektronische wijze wordt gesloten een betalingsverplichting voor de consument inhoudt"},{"id":"e2","sourceId":"economic-law-code-2013","passageId":"p-f7c4804c10787c0c09983f33","quote":"De onderneming ziet erop toe dat de consument bij het plaatsen van zijn bestelling, uitdrukkelijk erkent dat de bestelling een betalingsverplichting inhoudt."},{"id":"e3","sourceId":"economic-law-code-2013","passageId":"p-f7c4804c10787c0c09983f33","quote":"bestelling met betalingsverplichting"},{"id":"e4","sourceId":"economic-law-code-2013","passageId":"p-f7c4804c10787c0c09983f33","quote":"Indien aan de bepalingen van dit lid niet is voldaan is de consument niet door de overeenkomst of de bestelling gebonden."},{"id":"e5","sourceId":"economic-law-code-2013","passageId":"p-f7c4804c10787c0c09983f33","quote":"wijst de onderneming de consument op duidelijke en in het oog springende manier en onmiddellijk voordat de consument zijn bestelling plaatst"},{"id":"e6","sourceId":"economic-law-code-2013","passageId":"p-048ca0d4969ab32f1fcc952e","quote":"<W 2026-07-22/06, art. 9, 148; Inwerkingtreding : 27-09-2026>"},{"id":"e7","sourceId":"economic-law-code-2013","passageId":"p-f7c4804c10787c0c09983f33","quote":"[5 , 16� en 22�]5, genoemde informatie."},{"id":"e8","sourceId":"economic-law-code-2013","passageId":"p-9794f1b7686cf48995297390","quote":"van meer dan twee jaar die het gehele goed dekt, zonder extra kosten aan de consument aanbiedt en deze informatie ter beschikking stelt van de onderneming, de informatie dat dat goed onder een dergelijke garantie valt"}],"actor":{"text":"An enterprise concluding a distance contract electronically that involves a payment obligation for the consumer.","evidenceIds":["e1"]},"action":{"text":"Draws the consumer's attention, clearly and immediately before the order, to the main characteristics, total price, duration and minimum duration and, where applicable, the producer's commercial durability guarantee of more than two years (art. VI.45 § 1, 22°), and ensures the consumer expressly acknowledges the payment obligation; an order button is labelled only with 'bestelling met betalingsverplichting' or an equivalent unambiguous wording.","evidenceIds":["e2","e3","e5","e7","e8"]},"exceptions":[{"text":"The consumer is not bound by the contract or order if the requirements of the second paragraph of § 2 are not met: the express acknowledgement of the payment obligation and, where an order button or similar function is used, its label. That sentence does not cover the information duty just before the order in the first paragraph of § 2.","evidenceIds":["e4","e2","e3","e5"]}],"limitations":["Research package rq-077921129c6531e832feb9dd8bb9659b. The information items referred to (art. VI.45 § 1, 1°, 5°, 15° and 16°) are summarised from the reference, not quoted; item 22° is quoted in part. It applies where the producer offers the consumer the guarantee without extra cost, for the entire good, and makes the information available to the enterprise. Whether another sanction applies to a breach of the information duty in the first paragraph of § 2 was not examined. Since 14 August 2026 art. VI.44/4 limits this section to contracts that do not concern financial services (passage p-d7075bb4c2744bd5b5d01845).","For Flie: if Flie ever lets a private customer accept a quotation online, the acceptance button would need such a label; Flie currently has no such customer-facing acceptance (not verified against the code).","Applies to contracts between an enterprise and a consumer; the definitions of consumer, enterprise and product (art. I.1) and the Book VI definitions (art. I.8) were not re-read in full for this batch, so whether a given customer (for example a private homeowner acting partly for a business) is a consumer is not established.","Evidence is the archived Dutch Justel consolidated text of the Code of Economic Law (copy updated to 4 August 2026, saved 4 December 2026). The passages have no versionId; Justel consolidations are reading aids, so check the Belgian Official Gazette, the French text and amendments after 4 August 2026. Current force not certified (research date 8 December 2026).","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-09-27","evidenceIds":["e6"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. VI.46. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f2df1028-b27a-4171-8901-11cc1b9ebbc1

- inputSha256: `0d9dcd301c9432f9a2fa97393133fbf08b0fd4befab3e82f072a9b6bb24f289d`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-798c4ca1882e30c6326a06cf (context), wellbeing-at-work-code-2017/p-d07409b243a0555fe1fdcd3d (cited), wellbeing-at-work-code-2017/p-39c07527e0e725326566b1f3 (cited), wellbeing-at-work-code-2017/p-271fb3d6c1a8b0032fd68b96 (context), wellbeing-at-work-code-2017/p-410cf574ce683670011c838d (context), wellbeing-at-work-code-2017/p-08d89fb84094c2a1c8a8920f (cited), wellbeing-at-work-code-2017/p-31b7be74df395657cf3a68d3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f2df1028-b27a-4171-8901-11cc1b9ebbc1","kind":"obligation","title":"Codex on well-being at work arts. V.5-18, V.5-19 and V.5-23: workers no longer exposed to ionising radiation may stay under continued health surveillance as long as the approved physician deems necessary; the Federal agency for occupational risks takes it over at its cost once the worker leaves the company or, for an outside worker (externe werker), once that worker is no longer exposed, and the employer of the outside company sends the outside worker to the agency; the employer declares such workers without delay to that agency and to the TWW directorate using the FPS form","jurisdiction":"BE","regulatoryIds":["REG-8e0f99f0-88ee-4621-995c-e5ee181a2b66"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d07409b243a0555fe1fdcd3d","quote":"mogen de werknemers die niet meer beroepshalve aan ioniserende straling worden blootgesteld, aan voortgezet gezondheidstoezicht onderworpen blijven."},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d07409b243a0555fe1fdcd3d","quote":"moet hierin worden voorzien door het Federaal agentschap voor beroepsrisico's en op kosten van deze instelling."},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-39c07527e0e725326566b1f3","quote":"onverwijld aangifte van de werknemers voor wie in dit voortgezet gezondheidstoezicht moet worden voorzien."},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-39c07527e0e725326566b1f3","quote":"eveneens aangifte aan de algemene directie TWW"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-39c07527e0e725326566b1f3","quote":"en aan de hand van het formulier dat op de website van de FOD Werkgelegenheid ter beschikking wordt gesteld"},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d07409b243a0555fe1fdcd3d","quote":"zolang deze laatsten het nodig oordelen om de gezondheid van de betrokkenen te vrijwaren"},{"id":"e7","sourceId":"wellbeing-at-work-code-2017","passageId":"p-39c07527e0e725326566b1f3","quote":"<KB 2024-05-12/20, art. 109, 029; Inwerkingtreding : 20-06-2024>"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d07409b243a0555fe1fdcd3d","quote":"<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>"},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-39c07527e0e725326566b1f3","quote":"van de werknemers die zijn onderworpen aan het uitzonderlijk of voortgezet gezondheidstoezicht, voorgeschreven in de artikelen V.5-17 en V.5-18."},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-39c07527e0e725326566b1f3","quote":"De werkgever doet, onverwijld"},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d07409b243a0555fe1fdcd3d","quote":"Als de externe werker niet langer wordt blootgesteld, zendt die werkgever hem naar het Federaal agentschap voor beroepsrisico's."},{"id":"e12","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d07409b243a0555fe1fdcd3d","quote":"de externe werkers aan het voortgezet gezondheidstoezicht te onderwerpen, deelt hij dit mede aan de werkgever van de externe onderneming."},{"id":"e13","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d07409b243a0555fe1fdcd3d","quote":"Dit agentschap voorziet in het voortgezet gezondheidstoezicht op zijn kosten en treedt op onder dezelfde voorwaarden als die bepaald in"},{"id":"e14","sourceId":"wellbeing-at-work-code-2017","passageId":"p-d07409b243a0555fe1fdcd3d","quote":"voor dit gezondheidstoezicht zorgen en over de duur ervan beslissen."},{"id":"e15","sourceId":"wellbeing-at-work-code-2017","passageId":"p-08d89fb84094c2a1c8a8920f","quote":"Het uitzonderlijk en het voortgezet gezondheidstoezicht bedoeld in de artikelen V.5-17 en V.5-18 mogen eveneens door de"},{"id":"e16","sourceId":"wellbeing-at-work-code-2017","passageId":"p-08d89fb84094c2a1c8a8920f","quote":"arts sociaal inspecteurs]1 worden opgelegd."},{"id":"e17","sourceId":"wellbeing-at-work-code-2017","passageId":"p-08d89fb84094c2a1c8a8920f","quote":"<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>"}],"actor":{"text":"The employer of workers formerly exposed to ionising radiation; for outside workers (externe werkers), the employer of the outside company.","evidenceIds":["e3","e11"]},"action":{"text":"Declare to the Federal agency for occupational risks the workers for whom continued surveillance must be provided. Declare to the TWW directorate the workers who are under exceptional or continued surveillance (arts. V.5-17 and V.5-18). Use the FPS form for both declarations. Outside workers: once an outside worker for whom the approved occupational physician finds continued surveillance necessary is no longer exposed, the employer of the outside company sends that worker to the Federal agency for occupational risks (art. V.5-18, § 2).","evidenceIds":["e3","e4","e5","e9","e11","e12"]},"conditions":[{"text":"Continued surveillance is at the request of the approved occupational physicians and lasts as long as they deem necessary (art. V.5-18, § 1). The medical social inspectors may also impose exceptional and continued surveillance (art. V.5-23).","evidenceIds":["e1","e6","e15","e16"]},{"text":"When the worker no longer belongs to the staff of the company, the agency provides the surveillance at its cost; a doctor designated by the agency then carries it out and decides how long it lasts (art. V.5-18, § 1, third paragraph).","evidenceIds":["e2","e14"]},{"text":"Outside workers (art. V.5-18, § 2): when the approved occupational physician finds continued surveillance necessary, the physician informs the employer of the outside company. Once the worker is no longer exposed (§ 2 does not require that the worker has left that company), the agency provides the surveillance at its cost, under the same conditions as in § 1, third paragraph.","evidenceIds":["e11","e12","e13"]}],"timing":[{"text":"Both declarations are made without delay.","evidenceIds":["e3","e10"]}],"limitations":["Research package rq-6c82e1501d9c3af1dc797c1c2f1775af (wellbeing-at-work-code-2017). Assigned passages p-39c07527e0e725326566b1f3, p-d07409b243a0555fe1fdcd3d.","Source: Codex on well-being at work of 28 April 2017, Justel consolidated Dutch text updated to 3 June 2026 (archived copy). Amendments after that date and force on 8 December 2026 were not verified. The extraction replaces the section sign, degree sign and some accented letters with U+FFFD; quotes avoid those characters.","Form reference as amended by the royal decree of 12 May 2024 (in force 20 June 2024). The form itself was not read.","Flie must not file these declarations.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-06-20","evidenceIds":["e7","e8","e17"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. V.5-19, Art. V.5-18, Art. V.5-23. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-fafd84eb-d939-435e-84af-d1551e2fb517

- inputSha256: `3236a5f74cb423c25ff7579034e55aba9a12a88e03c26aecae4fe8e7e450c9fa`
- dependencyDigests: `{}`
- passages: pc124-cao-2023-06-26-working-time-organisation/p-2a3a71b513e730ef08f43759 (context), pc124-cao-2023-06-26-working-time-organisation/p-e7ddbc5d0e4d0221750d8750 (cited), pc124-cao-2023-06-26-working-time-organisation/p-d7e5b08b518595318aebcd1b (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-fafd84eb-d939-435e-84af-d1551e2fb517","kind":"deadline","title":"PC 124 students employed on Saturday must complete basic safety training within 5 working days (art. 8bis CAO 12 May 2022, inserted 2023)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-e7ddbc5d0e4d0221750d8750","quote":"Artikel 7. Een artikel 8bis wordt in Hoofdstuk 3"},{"id":"e2","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-e7ddbc5d0e4d0221750d8750","quote":"\"Artikel 8bis. Voor de studenten die op zaterdag"},{"id":"e3","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-e7ddbc5d0e4d0221750d8750","quote":"worden tewerkgesteld conform de regels bepaald"},{"id":"e4","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-e7ddbc5d0e4d0221750d8750","quote":"door artikel 53bis van de CAO van 22 december"},{"id":"e5","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-e7ddbc5d0e4d0221750d8750","quote":"basisveiligheidsopleiding gevolgd worden binnen"},{"id":"e6","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-e7ddbc5d0e4d0221750d8750","quote":"de 5 werkdagen zoals door bepaald door het de"},{"id":"e7","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-e7ddbc5d0e4d0221750d8750","quote":"arbeidsregime van deze student, onverminderd"},{"id":"e8","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-e7ddbc5d0e4d0221750d8750","quote":"de bepalingen van het 1<8 van 7 april 2023"},{"id":"e9","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-d7e5b08b518595318aebcd1b","quote":"Artikel 8. Deze CAO is gesloten voor een"},{"id":"e10","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-d7e5b08b518595318aebcd1b","quote":"onbepaalde duur. Ze treedt in werking op 1 juli"},{"id":"e11","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-d7e5b08b518595318aebcd1b","quote":"onbepaalde duur. Ze treedt in werking op 1 juli indéterminée. Elle entre en vigueur le 1er juillet\n2023. Zij kan door één der partijen worden 2023. Elle peut être dénoncée par l'une des"}],"actor":{"text":"Student employed on Saturday in a PC 124 undertaking under art. 53bis of the working-time CAO of 22 December 2005.","evidenceIds":["e2","e3","e4"]},"action":{"text":"Must follow the basic safety training (CAO of 12 May 2022 on basic safety training, chapter 3 on sector entrants).","evidenceIds":["e1","e5"]},"conditions":[{"text":"Without prejudice to the royal decree of 7 April 2023 on basic safety training for temporary or mobile construction sites.","evidenceIds":["e7","e8"]}],"timing":[{"text":"Within 5 working days as determined by the student's work schedule. The article does not say from which event these five working days run; the start of the employment is a possible reading, not stated in the text.","evidenceIds":["e5","e6","e7"]},{"text":"Amending CAO concluded for an indefinite period, in force from 1 July 2023.","evidenceIds":["e9","e10"]}],"quantities":[{"text":"5 working days.","evidenceIds":["e6"]}],"limitations":["Research package rq-e445a9cac33070f2020ea38e635f6253 (p-e7ddbc5d0e4d0221750d8750). \"1<8\" is the OCR rendering of \"KB\" (royal decree).","Interplay with the royal decree of 7 April 2023 (arts. 50bis-50septies of the royal decree of 25 January 2001) and with the general sector-entrant deadline (within the month after starting site work, CAO of 14 September 2023) was not resolved; the royal decree prevails as higher-ranking law.","For Flie, a Saturday student assignment could trigger a training-deadline reminder counted in the student's working days; the company chooses the starting point, because the article does not give one.","Sectoral collective agreement (CAO) of Joint Committee 124 as deposited and registered; it is not legislation. The royal decree of 25 December 2023 (Official Gazette table of contents of 23 January 2024, archived as pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25) declares the agreement of 26 June 2023 (registered under 181723/CO/124) generally binding (art. 1, p-9afaa515fc4c689bd0e3cc7a) and reproduces art. 7 with the new art. 8bis (p-5564e5bcf0aaf1a7edf03b8c). The date from which the binding effect runs was not analysed.","The archived PDF is a two-column Dutch/French text extracted line by line; evidence quotes are short fragments of the Dutch column on one extracted line and keep OCR errors exactly as extracted (for example 'Artil<el', 'l' for '1', 'S' for '5'). Check the original PDF visually before relying on numbers.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-07-01","evidenceIds":["e11"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 7, Art. 8."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-9a4b9d71-d7be-4442-a816-9feda8d5a654

- inputSha256: `7691099e02db19a8166cbbf055336c8c113154ef2dde938a25dcae831e6ec435`
- dependencyDigests: `{}`
- passages: pc124-cao-2014-09-11-student-saturday-work/p-c04d81409493c53a50f6ece7 (context), pc124-cao-2014-09-11-student-saturday-work/p-7501ccc4566278d7b99bb676 (cited), pc124-cao-2014-09-11-student-saturday-work/p-140dbe4cb05ef28e3466cd5e (context), pc124-cao-2023-06-26-working-time-organisation/p-c5a96c0153c34f6189fde5f2 (context), pc124-cao-2023-06-26-working-time-organisation/p-85244ef82725765788e7f837 (cited), pc124-cao-2023-06-26-working-time-organisation/p-05855a55006c11c994b3134c (context), pc124-cao-2014-09-11-student-saturday-work/p-189c3f2443bd948b13928702 (context), pc124-cao-2014-09-11-student-saturday-work/p-737caa05983cc18140f14dab (cited), pc124-cao-2023-06-26-working-time-organisation/p-e7ddbc5d0e4d0221750d8750 (context), pc124-cao-2023-06-26-working-time-organisation/p-d7e5b08b518595318aebcd1b (cited), pc124-saturday-student-work-cao-2014-09-11-binding-2015-04-10/p-f0ccb3f055d7c41185996677 (context), pc124-saturday-student-work-cao-2014-09-11-binding-2015-04-10/p-6ab04558917f1d83ad37660b (cited), pc124-saturday-student-work-cao-2014-09-11-binding-2015-04-10/p-c0f3cd971954b51190b6ce5f (context), pc124-saturday-student-work-cao-2014-09-11-binding-2015-04-10/p-1f72a6da27d5c68e8eb46933 (context), pc124-saturday-student-work-cao-2014-09-11-binding-2015-04-10/p-e2d5154369938452177b1a6f (cited), pc124-saturday-student-work-cao-2014-09-11-binding-2015-04-10/p-e948fc1dd49f57e764ab5dbd (context), pc124-saturday-student-work-cao-2014-09-11-binding-2015-04-10/p-dbec7c56646df93eb705380e (cited), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-cao-2014-06-12-working-time-organisation/p-2a7cc5943fd7a93f7153881a (context), pc124-cao-2014-06-12-working-time-organisation/p-119962e3159f3a08032b7d52 (cited), pc124-cao-2014-06-12-working-time-organisation/p-62e7e8e2ccfe2933185c0027 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9a4b9d71-d7be-4442-a816-9feda8d5a654","kind":"obligation","title":"PC 124 student Saturday work (CAO 11 September 2014 art. 4): employer informs the PC 124 chair in writing, copy to the union delegation","actor":{"text":"PC 124 employer that wishes to employ students on Saturdays under art. 53bis of the working-time CAO of 22 December 2005 (a derogation from art. 4, 2° of the Act of 6 April 1960 on the execution of construction works).","evidenceIds":["e1","e2","e5"]},"action":{"text":"Informs the chair of the Joint Committee for Construction in writing; a copy of the letter goes to the union delegation where the company has one.","evidenceIds":["e2","e3","e4"]},"timing":[{"text":"The CAO entered into force on 1 September 2014 for an indefinite period; the agreement sets no deadline for the letter beyond it being a prior formality (chapter heading 'Voorafgaande formaliteiten').","evidenceIds":["e6","e1"]}],"limitations":["Research package rq-740985462c882963dc6b25eb20f984af (batch P1-039).","Source is the deposited PC 124 collective agreement of 11 September 2014 (123592/CO/124), a collective agreement, not legislation; it was declared generally binding by royal decree of 10 April 2015, published in the Official Gazette of 8 May 2015 (archived as pc124-saturday-student-work-cao-2014-09-11-binding-2015-04-10). Later amendments or an end of that binding force were not checked. Art. 8 (context): indefinite duration, in force 1 September 2014, terminable with six months' notice. The PC 124 agreement of 26 June 2023 (181723/CO/124, in force 1 July 2023) replaced art. 53bis of the CAO of 22 December 2005 (dropping the reference to students following construction education) and added art. 8bis on basic safety training; check for later changes.","Students remain subject to the general rules on student employment (contract, Dimona, student quota) and youth protection, which are not covered here.","Research proposition only (PROPOSED, review null), not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2014-09-11-student-saturday-work","passageId":"p-7501ccc4566278d7b99bb676","quote":"Artikel 4. De in artikel 1 van deze Article 4. L'employeur visé à l'article 1 er de"},{"id":"e2","sourceId":"pc124-cao-2014-09-11-student-saturday-work","passageId":"p-7501ccc4566278d7b99bb676","quote":"22 december 2005 is ertoe gehouden de d'en informer par écrit le Président de la"},{"id":"e3","sourceId":"pc124-cao-2014-09-11-student-saturday-work","passageId":"p-7501ccc4566278d7b99bb676","quote":"Bouwbedrijf schriftelijk hiervan op de hoogte te copie de ce courrier est également"},{"id":"e4","sourceId":"pc124-cao-2014-09-11-student-saturday-work","passageId":"p-7501ccc4566278d7b99bb676","quote":"bezorgd aan de syndicale afvaardiging wanneer celle-ci existe dans l'entreprise."},{"id":"e5","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-85244ef82725765788e7f837","quote":"ondernemingen zoals bedoeld in artikel 1 op entreprises visées à l'article I'\" d'occuper des"},{"id":"e6","sourceId":"pc124-cao-2014-09-11-student-saturday-work","passageId":"p-737caa05983cc18140f14dab","quote":"september 2014. Zij kan door één der partijen 1 er septembre 2014. Elle peut être dénoncée"},{"id":"e7","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-d7e5b08b518595318aebcd1b","quote":"onbepaalde duur. Ze treedt in werking op 1 juli indéterminée. Elle entre en vigueur le 1er juillet\n2023. Zij kan door één der partijen worden 2023. Elle peut être dénoncée par l'une des"},{"id":"e8","sourceId":"pc124-cao-2014-09-11-student-saturday-work","passageId":"p-737caa05983cc18140f14dab","quote":"onbepaalde duur. Ze treedt in werking op 1 durée indéterminée. Elle entre en vigueur le\nseptember 2014. Zij kan door één der partijen 1 er septembre 2014. Elle peut être dénoncée"},{"id":"e9","sourceId":"pc124-saturday-student-work-cao-2014-09-11-binding-2015-04-10","passageId":"p-6ab04558917f1d83ad37660b","quote":"Ze treedt in werking op 1 september 2014."},{"id":"e10","sourceId":"pc124-saturday-student-work-cao-2014-09-11-binding-2015-04-10","passageId":"p-e2d5154369938452177b1a6f","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 11 september 2014"},{"id":"e11","sourceId":"pc124-saturday-student-work-cao-2014-09-11-binding-2015-04-10","passageId":"p-dbec7c56646df93eb705380e","quote":"Inhoudstafel van 8 mei 2015"},{"id":"e12","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e13","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e14","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-119962e3159f3a08032b7d52","quote":"zaterdag studenten te werk te stellen die samedi des étudiants qui suivent un enseignement\nbouwonderwijs volgen."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-09-01","evidenceIds":["e7","e8","e9","e10","e11","e12","e13","e14","e5"],"note":"Art. 8: the agreement is in force from 1 September 2014, and the text of art. 4 has not been changed by the archived later agreement of 26 June 2023. The royal decree of 10 April 2015 that makes it generally binding was published on 8 May 2015, less than one year after that date, so art. 32 of the Act of 5 December 1968 lets it reach back to 1 September 2014. The agreement of 26 June 2023, in force on 1 July 2023, replaced art. 53bis of the agreement of 22 December 2005, to which art. 4 refers: before that date art. 53bis covered only students following construction education, since then students in general."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a8218031-50cb-4526-a771-1e9c6f7c786a

- inputSha256: `460ad54d56098877d7e4fa3606d08dba9874ab55eeb9e32a02e7ba13b47ec1aa`
- dependencyDigests: `{}`
- passages: pc124-cao-2014-09-11-student-saturday-work/p-7501ccc4566278d7b99bb676 (context), pc124-cao-2014-09-11-student-saturday-work/p-140dbe4cb05ef28e3466cd5e (cited), pc124-cao-2014-09-11-student-saturday-work/p-cf18eb95d7fe5f774b8531f3 (cited), pc124-cao-2014-09-11-student-saturday-work/p-189c3f2443bd948b13928702 (context), pc124-cao-2023-06-26-working-time-organisation/p-2a3a71b513e730ef08f43759 (context), pc124-cao-2023-06-26-working-time-organisation/p-e7ddbc5d0e4d0221750d8750 (cited), pc124-cao-2023-06-26-working-time-organisation/p-d7e5b08b518595318aebcd1b (cited), pc124-cao-2014-09-11-student-saturday-work/p-737caa05983cc18140f14dab (cited), pc124-saturday-student-work-cao-2014-09-11-binding-2015-04-10/p-f0ccb3f055d7c41185996677 (context), pc124-saturday-student-work-cao-2014-09-11-binding-2015-04-10/p-6ab04558917f1d83ad37660b (cited), pc124-saturday-student-work-cao-2014-09-11-binding-2015-04-10/p-c0f3cd971954b51190b6ce5f (context), pc124-saturday-student-work-cao-2014-09-11-binding-2015-04-10/p-1f72a6da27d5c68e8eb46933 (context), pc124-saturday-student-work-cao-2014-09-11-binding-2015-04-10/p-e2d5154369938452177b1a6f (cited), pc124-saturday-student-work-cao-2014-09-11-binding-2015-04-10/p-e948fc1dd49f57e764ab5dbd (context), pc124-saturday-student-work-cao-2014-09-11-binding-2015-04-10/p-dbec7c56646df93eb705380e (cited), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a8218031-50cb-4526-a771-1e9c6f7c786a","kind":"prohibition","title":"PC 124 student Saturday work (CAO 11 September 2014 art. 5): no activities forbidden for young workers under the royal decree of 3 May 1999","actor":{"text":"PC 124 employer employing students on Saturdays.","evidenceIds":["e1","e2"]},"action":{"text":"May not employ students on activities that are not allowed under the well-being code (royal decree of 3 May 1999 on the protection of young people at work).","evidenceIds":["e2","e3","e4"]},"conditions":[{"text":"Context: art. 6 requires a risk analysis based on the job description (toolbox meeting) before the first employment, evidenced by a document signed by the student.","evidenceIds":["e5"]}],"timing":[{"text":"Since 1 July 2023, art. 8bis of the basic safety training CAO of 12 May 2022 (inserted by art. 7 of the agreement of 26 June 2023) requires Saturday students to follow basic safety training within the 5 working days as determined by the student's work regime, without prejudice to the royal decree of 7 April 2023; art. 8bis inserted in this CAO by art. 6 of the same agreement only states that this chapter does not affect those basic safety training rules.","evidenceIds":["e6"]}],"limitations":["Research package rq-740985462c882963dc6b25eb20f984af (batch P1-039).","Source is the deposited PC 124 collective agreement of 11 September 2014 (123592/CO/124), a collective agreement, not legislation; it was declared generally binding by royal decree of 10 April 2015, published in the Official Gazette of 8 May 2015 (archived as pc124-saturday-student-work-cao-2014-09-11-binding-2015-04-10). Later amendments or an end of that binding force were not checked. Art. 8 (context): indefinite duration, in force 1 September 2014, terminable with six months' notice. The PC 124 agreement of 26 June 2023 (181723/CO/124, in force 1 July 2023) replaced art. 53bis of the CAO of 22 December 2005 (dropping the reference to students following construction education) and added art. 8bis on basic safety training; check for later changes.","The CAO only refers to the royal decree of 3 May 1999, which is itself not archived; its rules are now in book X title 3 of the Code on well-being at work, archived as wellbeing-at-work-code-2017 (see the follow-up below).","Research proposition only (PROPOSED, review null), not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist.","Follow-up 2026-12-09: the royal decree of 3 May 1999 is not archived, but the provisions that took its place, book X title 3 (young people at work) of the Code on well-being at work, are archived as wellbeing-at-work-code-2017 (Justel consolidated text updated to 3 June 2026) and arts. X.3-2 and X.3-8 to X.3-11/1 were read; that title 3 reproduces the 1999 decree was not verified against the decree. The Code confirms that there is a list of forbidden work for young people at work, a term that includes student-workers under a student employment contract (art. X.3-2, 1°, e)): art. X.3-8 (p-99eee061294d1ca3cbfbc025) forbids work regarded as dangerous and in any case the agents, processes, works and places of annex X.3-1. A reviewer should note that the ban is not absolute for students: art. X.3-11 (p-62176f84d4d93e814357c1a1, as replaced from 30 June 2019) lifts it for student-workers who are at least 18, follow a course of study matching the work, where the employer takes the prevention measures of art. X.3-10, § 1, 3° and 4° and first asks the opinion of the committee and the prevention adviser, and art. X.3-11/1 forbids student-workers to operate motorised handling equipment, with a conditional exception from 18 for a platform truck or pallet truck. Annex X.3-1 itself was not read. Current force not certified."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2014-09-11-student-saturday-work","passageId":"p-140dbe4cb05ef28e3466cd5e","quote":"Artikel 5. Volgens de geldende veiligheidsre- Article 5. Conformément aux réglementations"},{"id":"e2","sourceId":"pc124-cao-2014-09-11-student-saturday-work","passageId":"p-140dbe4cb05ef28e3466cd5e","quote":"glementering mogen studenten niet worden en vigueur en matière de sécurité, les étudiants"},{"id":"e3","sourceId":"pc124-cao-2014-09-11-student-saturday-work","passageId":"p-140dbe4cb05ef28e3466cd5e","quote":"tewerkgesteld aan niet-toegestane activiteiten ne peuvent pas être occupé à des activités non"},{"id":"e4","sourceId":"pc124-cao-2014-09-11-student-saturday-work","passageId":"p-140dbe4cb05ef28e3466cd5e","quote":"bescherming van jongeren op het werk). des jeunes au travail)."},{"id":"e5","sourceId":"pc124-cao-2014-09-11-student-saturday-work","passageId":"p-cf18eb95d7fe5f774b8531f3","quote":"Artikel 6. V66r de eerste tewerkstelling wordt Article 6. Avant la première occupation, une"},{"id":"e6","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-e7ddbc5d0e4d0221750d8750","quote":"de 5 werkdagen zoals door bepaald door het de dans les 5 jours de travail tels que déterminés par"},{"id":"e7","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-d7e5b08b518595318aebcd1b","quote":"onbepaalde duur. Ze treedt in werking op 1 juli indéterminée. Elle entre en vigueur le 1er juillet\n2023. Zij kan door één der partijen worden 2023. Elle peut être dénoncée par l'une des"},{"id":"e8","sourceId":"pc124-cao-2014-09-11-student-saturday-work","passageId":"p-737caa05983cc18140f14dab","quote":"onbepaalde duur. Ze treedt in werking op 1 durée indéterminée. Elle entre en vigueur le\nseptember 2014. Zij kan door één der partijen 1 er septembre 2014. Elle peut être dénoncée"},{"id":"e9","sourceId":"pc124-saturday-student-work-cao-2014-09-11-binding-2015-04-10","passageId":"p-6ab04558917f1d83ad37660b","quote":"Ze treedt in werking op 1 september 2014."},{"id":"e10","sourceId":"pc124-saturday-student-work-cao-2014-09-11-binding-2015-04-10","passageId":"p-e2d5154369938452177b1a6f","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 11 september 2014"},{"id":"e11","sourceId":"pc124-saturday-student-work-cao-2014-09-11-binding-2015-04-10","passageId":"p-dbec7c56646df93eb705380e","quote":"Inhoudstafel van 8 mei 2015"},{"id":"e12","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e13","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-09-01","evidenceIds":["e7","e8","e9","e10","e11","e12","e13"],"note":"Art. 8: the agreement is in force from 1 September 2014, and the text of arts. 5 and 6 has not been changed by the archived later agreement of 26 June 2023. The royal decree of 10 April 2015 that makes it generally binding was published on 8 May 2015, less than one year after that date, so art. 32 of the Act of 5 December 1968 lets it reach back to 1 September 2014. The basic safety training rule of art. 8bis, mentioned under timing, applies only from 1 July 2023, when the agreement of 26 June 2023 entered into force."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d6d2ae58-4d1d-4c9f-8282-304368beccba

- inputSha256: `24a3f81987603b0a75bd64ca255497c5504957caabf78ec55a533799b20dcca7`
- dependencyDigests: `{}`
- passages: pc124-cao-2014-09-11-student-saturday-work/p-cf18eb95d7fe5f774b8531f3 (context), pc124-cao-2014-09-11-student-saturday-work/p-189c3f2443bd948b13928702 (cited), pc124-cao-2014-09-11-student-saturday-work/p-737caa05983cc18140f14dab (cited), pc124-saturday-student-work-cao-2014-09-11-binding-2015-04-10/p-f0ccb3f055d7c41185996677 (context), pc124-saturday-student-work-cao-2014-09-11-binding-2015-04-10/p-6ab04558917f1d83ad37660b (cited), pc124-saturday-student-work-cao-2014-09-11-binding-2015-04-10/p-c0f3cd971954b51190b6ce5f (context), pc124-saturday-student-work-cao-2014-09-11-binding-2015-04-10/p-1f72a6da27d5c68e8eb46933 (context), pc124-saturday-student-work-cao-2014-09-11-binding-2015-04-10/p-e2d5154369938452177b1a6f (cited), pc124-saturday-student-work-cao-2014-09-11-binding-2015-04-10/p-e948fc1dd49f57e764ab5dbd (context), pc124-saturday-student-work-cao-2014-09-11-binding-2015-04-10/p-dbec7c56646df93eb705380e (cited), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d6d2ae58-4d1d-4c9f-8282-304368beccba","kind":"prohibition","title":"PC 124 student Saturday work (CAO 11 September 2014 art. 7): no students on a Saturday when economic temporary unemployment applies in that week or the next","actor":{"text":"PC 124 employer employing students on Saturdays.","evidenceIds":["e1"]},"action":{"text":"Must not employ students on a Saturday when there is effective temporary unemployment for economic reasons.","evidenceIds":["e1","e2","e3"]},"timing":[{"text":"The relevant period is the week of that Saturday and the following week ('in de week van en volgend op die zaterdag').","evidenceIds":["e4"]}],"limitations":["Research package rq-740985462c882963dc6b25eb20f984af (batch P1-039).","Source is the deposited PC 124 collective agreement of 11 September 2014 (123592/CO/124), a collective agreement, not legislation; it was declared generally binding by royal decree of 10 April 2015, published in the Official Gazette of 8 May 2015 (archived as pc124-saturday-student-work-cao-2014-09-11-binding-2015-04-10). Later amendments or an end of that binding force were not checked. Art. 8 (context): indefinite duration, in force 1 September 2014, terminable with six months' notice. The PC 124 agreement of 26 June 2023 (181723/CO/124, in force 1 July 2023) replaced art. 53bis of the CAO of 22 December 2005 (dropping the reference to students following construction education) and added art. 8bis on basic safety training; check for later changes.","The text does not say whether the economic unemployment must concern the same workers, the same site or any worker of the company; read literally it refers to effective economic temporary unemployment in the company. Interpretation unverified.","Research proposition only (PROPOSED, review null), not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2014-09-11-student-saturday-work","passageId":"p-189c3f2443bd948b13928702","quote":"Artikel 7. Studenten mogen niet worden Article 7. Les étudiants ne peuvent pas être"},{"id":"e2","sourceId":"pc124-cao-2014-09-11-student-saturday-work","passageId":"p-189c3f2443bd948b13928702","quote":"tewerkgesteld op zaterdag wanneer er occupés le samedi lorsqu'il y a du chômage"},{"id":"e3","sourceId":"pc124-cao-2014-09-11-student-saturday-work","passageId":"p-189c3f2443bd948b13928702","quote":"effectieve tijdelijke werkloosheid wegens temporaire effectif pour cause économique"},{"id":"e4","sourceId":"pc124-cao-2014-09-11-student-saturday-work","passageId":"p-189c3f2443bd948b13928702","quote":"economische reden is in de week van en durant la semaine et celle qui suit ce samedi."},{"id":"e5","sourceId":"pc124-cao-2014-09-11-student-saturday-work","passageId":"p-737caa05983cc18140f14dab","quote":"onbepaalde duur. Ze treedt in werking op 1 durée indéterminée. Elle entre en vigueur le\nseptember 2014. Zij kan door één der partijen 1 er septembre 2014. Elle peut être dénoncée"},{"id":"e6","sourceId":"pc124-saturday-student-work-cao-2014-09-11-binding-2015-04-10","passageId":"p-6ab04558917f1d83ad37660b","quote":"Ze treedt in werking op 1 september 2014."},{"id":"e7","sourceId":"pc124-saturday-student-work-cao-2014-09-11-binding-2015-04-10","passageId":"p-e2d5154369938452177b1a6f","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 11 september 2014"},{"id":"e8","sourceId":"pc124-saturday-student-work-cao-2014-09-11-binding-2015-04-10","passageId":"p-dbec7c56646df93eb705380e","quote":"Inhoudstafel van 8 mei 2015"},{"id":"e9","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e10","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-09-01","evidenceIds":["e5","e6","e7","e8","e9","e10"],"note":"Art. 8: the agreement is in force from 1 September 2014, and the text of art. 7 has not been changed by the archived later agreement of 26 June 2023. The royal decree of 10 April 2015 that makes it generally binding was published on 8 May 2015, less than one year after that date, so art. 32 of the Act of 5 December 1968 lets it reach back to 1 September 2014."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ef4f5403-e1af-454e-9e3e-3148464036c2

- inputSha256: `645244f81546d1f54d8d213d8d7e989b0be9ac04909a03309af0ebed0b97c097`
- dependencyDigests: `{}`
- passages: pc124-cao-2022-02-10-rest-days/p-bd68af8a082ff3d07fece8fc (cited), pc124-cao-2022-02-10-rest-days/p-3f393ad6fdbfe1edc9a604d4 (cited), pc124-cao-2022-02-10-rest-days/p-ac57612adb7813d35421d999 (cited), pc124-cao-2022-02-10-rest-days/p-c89af1ce21c86c717ef93d59 (context), pc124-cao-2022-02-10-rest-days/p-a30b534b88d30c600c4ab9a5 (context), pc124-cao-2022-02-10-rest-days/p-3fa9430cf8d5eb6e09a6ade9 (cited), pc124-cao-2025-10-28-rest-days-2026/p-dad0d0d609ca2e400bb7eab3 (context), pc124-cao-2025-10-28-rest-days-2026/p-055670c3c6fffe4e4de0a93b (cited), pc124-cao-2025-10-28-rest-days-2026/p-727c9d178eacf98d951a0113 (context), pc124-rest-days-cao-binding-2023-01-08/p-58bdec29b8a4fd7e2f51dab1 (context), pc124-rest-days-cao-binding-2023-01-08/p-558d216e861e8ce1106c92aa (cited), pc124-rest-days-cao-binding-2023-01-08/p-e16b59d5dbe20a8084be7849 (cited), pc124-rest-days-cao-binding-2023-01-08/p-f690931e0c97c0c15ec3f688 (context), pc124-rest-days-cao-binding-2026-03-05/p-36804b13844d9867194b24b0 (context), pc124-rest-days-cao-binding-2026-03-05/p-035ec41ab0312403a353a835 (cited), pc124-rest-days-cao-binding-2026-03-05/p-1a719c7fa7b86700863a2363 (context), pc124-rest-days-cao-binding-2023-01-08/p-65b01ed074b433d21263d8a5 (cited), pc124-rest-days-cao-binding-2023-01-08/p-6dbf8a6cb566fd52ddf2abdf (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ef4f5403-e1af-454e-9e3e-3148464036c2","kind":"obligation","title":"PC 124 rest days 2023-2026 (CAO 10 February 2022 arts. 1-2): six collective rest days per year on fixed dates, also for agency workers","actor":{"text":"PC 124 blue-collar workers, agency workers placed with PC 124 companies and their agencies.","evidenceIds":["e2","e3"]},"action":{"text":"Workers are entitled to 6 rest days for each year 2023-2026, in addition to the rest days under art. 2 of royal decree no. 213 of 26 September 1983, to be taken on the dates fixed in art. 2 (2023: 30 and 31 October and 26-29 December).","evidenceIds":["e1","e4","e5","e6","e7","e8"]},"timing":[{"text":"Fixed term 1 January 2023 to 31 December 2026.","evidenceIds":["e9"]},{"text":"Dates fixed in art. 2 for 2024: 23, 24, 26, 27, 30 and 31 December 2024. For 2025: 23, 24, 26, 29, 30 and 31 December 2025.","evidenceIds":["e12","e13","e14"]},{"text":"The agreement of 28 October 2025 (art. 3) replaced the 2026 dates in art. 2 by two regimes. Regime A: 7 and 8 April and 28, 29, 30 and 31 December 2026, for workers of establishment units in the Flemish Region and in the municipalities of the German-speaking Community. Regime B: 29 and 30 April and 28, 29, 30 and 31 December 2026, for workers of establishment units in the Walloon Region without those municipalities. An undertaking may deviate from this under art. 2/1; for establishment units in the Brussels-Capital Region the regime is set at undertaking level under art. 2/2.","evidenceIds":["e10","e15","e16","e17","e18","e19"]}],"quantities":[{"text":"6 days per year.","evidenceIds":["e5"]}],"limitations":["Research package rq-89d488793b475d296b4331426c277598 (batch P1-039).","Source is the deposited PC 124 collective agreement of 10 February 2022 on reduction of working time (172954/CO/124), not legislation. It was declared generally binding by royal decree of 8 January 2023 (archived as pc124-rest-days-cao-binding-2023-01-08, Official Gazette 30 March 2023). Art. 15: fixed term from 1 January 2023 to 31 December 2026. The 2026 rest days were replaced by the agreement of 28 October 2025 (196413/CO/124; regimes A and B); rest days 2027-2028 are governed by a new agreement of 2 July 2026 (200903/CO/124). From 2027 this agreement no longer applies.","The procedure to choose or change the 2026 regime (arts. 2/1 and 2/2, inserted in 2025) is not covered.","Research proposition only (PROPOSED, review null), not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-bd68af8a082ff3d07fece8fc","quote":"Arbeidsduurvermindering Réduction de la durée du travail"},{"id":"e2","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-3f393ad6fdbfe1edc9a604d4","quote":"Deze cao is eveneens van toepassing op de Cette CCT s'applique également aux intérimaires"},{"id":"e3","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-3f393ad6fdbfe1edc9a604d4","quote":"uitzendkrachten tewerkgesteld bij een onderneming occupés chez une entreprise visée à l'alinéa 1er, et"},{"id":"e4","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-ac57612adb7813d35421d999","quote":"Artikel 2. Onverminderd het aantal rustdagen Article 2. Sans préjudice du nombre de jours de"},{"id":"e5","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-ac57612adb7813d35421d999","quote":"arbeiders recht op 6 rustdagen voor elk jaar in de repos pour chaque année de la période 2023-2026."},{"id":"e6","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-ac57612adb7813d35421d999","quote":"Deze rustdagen moeten genomen worden op de Ces jours de repos doivent être pris aux dates"},{"id":"e7","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-ac57612adb7813d35421d999","quote":"Maandag 30 oktober 2023; Le lundi 30 octobre 2023 ;"},{"id":"e8","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-ac57612adb7813d35421d999","quote":"Vrijdag 29 december 2023. Le vendredi 29 décembre 2023."},{"id":"e9","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-3fa9430cf8d5eb6e09a6ade9","quote":"bepaalde duur. Ze treedt in werking op 1 januari déterminée. Elle entre en vigueur le 1er janvier 2023"},{"id":"e10","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-055670c3c6fffe4e4de0a93b","quote":"Regime A: Régime A :"},{"id":"e11","sourceId":"pc124-cao-2022-02-10-rest-days","passageId":"p-3fa9430cf8d5eb6e09a6ade9","quote":"bepaalde duur. Ze treedt in werking op 1 januari déterminée. Elle entre en vigueur le 1er janvier 2023\n2023 en verstrijkt op 31 december 2026."},{"id":"e12","sourceId":"pc124-rest-days-cao-binding-2023-01-08","passageId":"p-558d216e861e8ce1106c92aa","quote":"Voor 2024 :\n- Maandag 23 december 2024;\n- Dinsdag 24 december 2024;\n- Donderdag 26 december 2024;\n- Vrijdag 27 december 2024;\n- Maandag 30 december 2024;\n- Dinsdag 31 december 2024."},{"id":"e13","sourceId":"pc124-rest-days-cao-binding-2023-01-08","passageId":"p-558d216e861e8ce1106c92aa","quote":"Voor 2025 :\n- Dinsdag 23 december 2025;\n- Woensdag 24 december 2025;\n- Vrijdag 26 december 2025;"},{"id":"e14","sourceId":"pc124-rest-days-cao-binding-2023-01-08","passageId":"p-e16b59d5dbe20a8084be7849","quote":"- Maandag 29 december 2025;\n- Dinsdag 30 december 2025;\n- Woensdag 31 december 2025."},{"id":"e15","sourceId":"pc124-rest-days-cao-binding-2026-03-05","passageId":"p-035ec41ab0312403a353a835","quote":"Artikel 2, laatste lid van de voormelde collectieve arbeidsovereenkomst van 10 februari 2022 betreffende de arbeidsduurvermindering, wordt vervangen door de volgende bepaling :"},{"id":"e16","sourceId":"pc124-rest-days-cao-binding-2026-03-05","passageId":"p-035ec41ab0312403a353a835","quote":"Regime A :\n- Dinsdag 7 april 2026;\n- Woensdag 8 april 2026;\n- Maandag 28 december 2026;\n- Dinsdag 29 december 2026;\n- Woensdag 30 december 2026;\n- Donderdag 31 december 2026.\nRegime B :\n- Woensdag 29 april 2026;\n- Donderdag 30 april 2026;\n- Maandag 28 december 2026;\n- Dinsdag 29 december 2026;\n- Woensdag 30 december 2026;\n- Donderdag 31 december 2026."},{"id":"e17","sourceId":"pc124-rest-days-cao-binding-2026-03-05","passageId":"p-035ec41ab0312403a353a835","quote":"Het regime A is van toepassing op de arbeiders, bedoeld in artikel 1, die tewerkgesteld zijn in de vestigingseenheden, gelegen in het Vlaamse Gewest en in de gemeenten die behoren tot de Duitstalige Gemeenschap, van de ondernemingen bedoeld in artikel 1, behoudens afwijking bepaald op ondernemingsvlak overeenkomstig artikel 2/1 van deze collectieve arbeidsovereenkomst."},{"id":"e18","sourceId":"pc124-rest-days-cao-binding-2026-03-05","passageId":"p-035ec41ab0312403a353a835","quote":"Het regime B is van toepassing op de arbeiders, bedoeld in artikel 1, die tewerkgesteld zijn in de vestigingseenheden, gelegen in het Waalse Gewest (met uitzondering van de gemeenten die behoren tot de Duitstalige Gemeenschap), van de ondernemingen bedoeld in artikel 1, behoudens afwijking bepaald op ondernemingsvlak overeenkomstig artikel 2/1 van deze collectieve arbeidsovereenkomst."},{"id":"e19","sourceId":"pc124-rest-days-cao-binding-2026-03-05","passageId":"p-035ec41ab0312403a353a835","quote":"Voor de arbeiders, bedoeld in artikel 1, die tewerkgesteld zijn in de vestigingseenheden, gelegen in het Brusselse Hoofdstedelijk Gewest, van de ondernemingen bedoeld in artikel 1, wordt het toepasselijke regime (A of B) bepaald op ondernemingsvlak overeenkomstig artikel 2/2 van deze collectieve overeenkomst"},{"id":"e20","sourceId":"pc124-rest-days-cao-binding-2023-01-08","passageId":"p-65b01ed074b433d21263d8a5","quote":"Publicatie van 30 maart 2023"},{"id":"e21","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e22","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e11","e20","e21","e22"],"note":"Art. 15: the agreement is in force from 1 January 2023. The royal decree of 8 January 2023 that makes it generally binding was published on 30 March 2023, less than one year after that date, so art. 32 of the Act of 5 December 1968 lets it reach back to 1 January 2023."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e11"],"note":"Exclusive. Art. 15: the agreement expires on 31 December 2026."},"verifiedOn":"2026-12-24"}}
```

## lk-07faa13f-d975-4d69-8ddb-e170c6e878f4

- inputSha256: `c8b7cadb2b9831e691fe70053e61f55edb80265454f99e8f1375dff5a518f42b`
- dependencyDigests: `{}`
- passages: pc124-conditions-cao-2011-binding-2012-09-20-b/p-f20204544745e16c3484fbf0 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-09c54faa235e00f8704646bc (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-99d3cf778c90849a909b091c (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-e778c38b2a904a9897916ce4 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-ec7249aec97e19f7e38d8404 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-7064d8d68c5cadf4162bd44f (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-7e2d08947078792eb5449932 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-d35f2fce6f441104bb384bc9 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-1e59f9feb379e19c1b7ba894 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-e8339f9fef16ab37d05bfbe6 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-d0bb91de9c5c1a52346cfb3c (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-12ed61cf2ec46070a1b14e99 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-37b83310721b7986d222f4a6 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-466a897a879c0182a404f445 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-8c6138092bfe9397c4fe90dc (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-7618c1e186327c29e78fd974 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (cited), collective-agreements-act-1968/p-36a9cc3e736c8903030147ce (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-07faa13f-d975-4d69-8ddb-e170c6e878f4","kind":"financial","title":"PC 124 working conditions 2009-2010 (CAO 13 October 2011, art. 22; expired): wage supplements of 10 to 100 percent of the regulation wage for dangerous or height work, only for the hours actually spent on it","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-09c54faa235e00f8704646bc","quote":"is de werkgever verantwoordelijk voor de arbeidsveiligheid."},{"id":"e2","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-09c54faa235e00f8704646bc","quote":"De in dit artikel bedoelde loonbijslagen zijn dus niet bestemd tot compenseren van het gevaar dat eventueel bestaat bij de uitvoering van de betrokken prestaties."},{"id":"e3","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-09c54faa235e00f8704646bc","quote":"Deze loonbijslagen zijn bijgevolg enkel verschuldigd over de tijd waarin de arbeiders bezig zijn met de hierna nader omschreven werken :"},{"id":"e4","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-09c54faa235e00f8704646bc","quote":"Rioleringswerken en andere leidingen uitgevoerd in nauwe sleuven met een diepte van tenminste 1,70 meter . . . . . 10"},{"id":"e5","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-09c54faa235e00f8704646bc","quote":"Slopingswerken aan gebouwen die in wankele toestand verkeren . . . . . 25"},{"id":"e6","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-99d3cf778c90849a909b091c","quote":"Bouwen van fabrieksschoorstenen . . . . . 40"},{"id":"e7","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-99d3cf778c90849a909b091c","quote":"Plaatsen, wegnemen en onderhouden van torenhanen . . . . . 100"},{"id":"e8","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-99d3cf778c90849a909b091c","quote":"- werken op een hoogte van 25 tot 40 meter . . . . . 10"},{"id":"e9","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-99d3cf778c90849a909b091c","quote":"- werken op een hoogte van 80 m en hoger . . . . . 40"},{"id":"e10","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-e778c38b2a904a9897916ce4","quote":"- meer dan 15 meter in de ruimte . . . . . 25"},{"id":"e11","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-e778c38b2a904a9897916ce4","quote":"De aangeduide percentages moeten berekend worden op het regelingsloon en hoeven slechts uitbetaald te worden aan de arbeiders die werken op de verschillende aangeduide hoogten en voor de uren die aan deze werken besteed worden."},{"id":"e12","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-e778c38b2a904a9897916ce4","quote":"zijn niet van toepassing voor de werken uitgevoerd door de dakdekkers."},{"id":"e13","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-7e2d08947078792eb5449932","quote":"Bovendien mag de samenvoeging van de loonbijslagen niet leiden tot een totaal bedrag dat 50 pct. van het normale loon overschrijdt."},{"id":"e14","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-7e2d08947078792eb5449932","quote":"Het samenvoegen van de bijslagen is evenwel niet mogelijk voor de in eenzelfde artikel vermelde werken."},{"id":"e15","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-e8339f9fef16ab37d05bfbe6","quote":"regelt de arbeidsvoorwaarden voor de periode van 1 januari 2009 tot 31 december 2010."},{"id":"e16","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-37b83310721b7986d222f4a6","quote":"Ze treedt in werking op 1 januari 2009 en houdt op van kracht te zijn op 31 december 2010."},{"id":"e17","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-8c6138092bfe9397c4fe90dc","quote":"Inhoudstafel van 16 oktober 2012"},{"id":"e18","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e19","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e20","sourceId":"collective-agreements-act-1968","passageId":"p-6f9801d9ef90a1d85a94b6e4","quote":"Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd."},{"id":"e21","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-37b83310721b7986d222f4a6","quote":"Art. 35. Deze collectieve arbeidsovereenkomst wordt gesloten voor een bepaalde duur."},{"id":"e22","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e23","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"alle werknemers van een gebonden werkgever."},{"id":"e24","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-99d3cf778c90849a909b091c","quote":"Deze loonbijslag is toegekend aan de arbeiders die gespecialiseerd zijn in de bouw van fabrieksschoorstenen met uitzondering van hen die op de grond tewerkgesteld zijn."}],"actor":{"text":"PC 124 employer whose workers perform the dangerous or height work listed in art. 22.","evidenceIds":["e3"]},"action":{"text":"Pays the listed percentage supplement on the regulation wage, only to the workers doing the listed work and only for the hours spent on it; the employer remains responsible for safety and the supplements do not compensate the danger.","evidenceIds":["e1","e2","e3","e11"]},"conditions":[{"text":"Examples: sewer and pipe work in narrow trenches at least 1.70 m deep 10%; demolition of unstable buildings 25%; building factory chimneys 40% (only for workers specialised in that work, not for those working on the ground); placing, removing and maintaining weather vanes 100%; shell work at height while standing directly in open space 10% (25-40 m) to 40% (80 m and higher); erecting and dismantling scaffolding more than 15 m in open space 25%.","evidenceIds":["e4","e5","e6","e7","e8","e9","e10","e24"]}],"exceptions":[{"text":"The supplements for scaffolding above 15 m and for gutter work on hanging ladders, platforms and scaffolds do not apply to work done by roofers.","evidenceIds":["e12"]},{"text":"Supplements of arts. 22 and 23 may be combined in some cases, but not for works listed in the same article, and the total may not exceed 50% of the normal wage (art. 24).","evidenceIds":["e13","e14"]}],"timing":[{"text":"Applied from 1 January 2009 to 31 December 2010.","evidenceIds":["e15","e16"]},{"text":"Binding status: the royal decree of 20 September 2012 declaring the agreement generally binding was published in the Official Gazette of 16 October 2012. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the agreement's entry into force but can never reach back more than one year before its publication, so here not before 16 October 2011; under art. 33 the binding decree of a fixed-term agreement ceases to have effect when that term expires, here on 31 December 2010 (art. 35). On that wording the decree gave the agreement no general binding effect for 1 January 2009 to 31 December 2010. For that period the agreement bound, under art. 19 of the Act, the organisations that concluded it and the employers that are members of them (from its entry into force), and all workers of a bound employer.","evidenceIds":["e17","e18","e19","e20","e21","e22","e23"]}],"quantities":[{"text":"Percentages from 10 to 100 of the regulation wage; cap of 50% of the normal wage when combining supplements.","evidenceIds":["e4","e7","e13"]}],"limitations":["Research package rq-3d1fe61a3d79dea409b63fa1cd7eaf0e (batch P1-041). Assigned passage(s): p-09c54faa235e00f8704646bc, p-99d3cf778c90849a909b091c and p-e778c38b2a904a9897916ce4 (art. 22); p-7e2d08947078792eb5449932 (art. 24) is context.","Source: Official Gazette text (table of contents of 16 October 2012, Numac 2012012039) of the royal decree of 20 September 2012 declaring generally binding the PC 124 collective agreement of 13 October 2011 on working conditions 2009-2010 (registered 14 November 2011 under 106850/CO/124), reproduced as its annex. The decree is legislation; the annexed text is a sectoral collective agreement that the decree declares generally binding, although on the wording of arts. 32 and 33 of the Act of 5 December 1968 that declaration had no effect for the agreement's term (see the binding-status timing entry). Art. 1 § 2 and art. 35: the agreement regulates working conditions for 1 January 2009 to 31 December 2010, is concluded for a fixed term and replaces the agreements of 21 June 2007 and 14 May 2009. It expired on 31 December 2010 (repository status SUPERSEDED). The open-ended agreement of 13 October 2011 on working conditions from 1 January 2011, made binding by a royal decree of the same date, is archived as pc124-conditions-cao-2011-binding-2012-09-20-a and its equivalent provisions have separate propositions. This proposition is historical only and does not state current law.","Only examples from the list are quoted; the full list (also the 25% for oil refineries and hot zones of nuclear plants, with a local interpretation procedure and a 15% floor) was read. The 2011 equivalents are lk-43fd402a and lk-ee114bef.","HTML Gazette text extracted per block; characters such as é and § are partly replaced by '�' in the extraction and quotes stop before them; OCR errors (for example 'ais' for 'als', 'nninimumlonen') are kept exactly.","For Flie: historical value only (wage, allowance or rule as applied in 2009-2010, for example when correcting old records); current rules come from later PC 124 agreements.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Whether the agreement reached other PC 124 employers for 2009-2010 on another basis (for example art. 26 of the Act of 5 December 1968, or the agreements of 21 June 2007 and 14 May 2009 that it replaces) was not analysed and stays unknown; do not rely on the binding decree for employers not otherwise bound."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-01-01","evidenceIds":["e16","e17","e18","e19","e20","e21","e22","e23"],"note":"Art. 35: the agreement takes effect on 1 January 2009. This is the start under the agreement itself, for those whom it binds under art. 19 of the Act of 5 December 1968. On the wording of arts. 32 and 33 of that Act the binding decree of 20 September 2012, published on 16 October 2012, had no effect within this term (see the binding-status timing entry)."},"applicationUntil":{"status":"KNOWN","value":"2011-01-01","evidenceIds":["e16"],"note":"Exclusive. Art. 35: the agreement ceases to have effect on 31 December 2010."},"verifiedOn":"2026-12-24"}}
```

## lk-20b9db32-ba78-429b-8e2c-3d2daa9e7ab0

- inputSha256: `7610e0e5d1b583fb53b668eed690ee2ee92675f25d2e6d93bc66e824e2c7422b`
- dependencyDigests: `{}`
- passages: pc124-conditions-cao-2011-binding-2012-09-20-b/p-951be539ae8cb7fcb2d451af (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-12ed61cf2ec46070a1b14e99 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-37b83310721b7986d222f4a6 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-1e59f9feb379e19c1b7ba894 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-e8339f9fef16ab37d05bfbe6 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-d0bb91de9c5c1a52346cfb3c (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-466a897a879c0182a404f445 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-8c6138092bfe9397c4fe90dc (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-7618c1e186327c29e78fd974 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (cited), collective-agreements-act-1968/p-36a9cc3e736c8903030147ce (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-20b9db32-ba78-429b-8e2c-3d2daa9e7ab0","kind":"obligation","title":"PC 124 working conditions 2009-2010 (CAO 13 October 2011, art. 34; expired): employer bears the cost of the tachograph driver card; worker repays a pro rata part if leaving within 5 years or dismissed for serious cause","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-12ed61cf2ec46070a1b14e99","quote":"De werkgever neemt de kosten op zich die verbonden zijn aan de persoonlijke kaart voor het gebruik van de tachograaf."},{"id":"e2","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-12ed61cf2ec46070a1b14e99","quote":"Indien de betrokken arbeider binnen de 5 jaar de onderneming verlaat of ontslagen wordt om dringende redenen, dan dient hij een deel van deze kost (pro rata temporis) terug te betalen."},{"id":"e3","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-e8339f9fef16ab37d05bfbe6","quote":"regelt de arbeidsvoorwaarden voor de periode van 1 januari 2009 tot 31 december 2010."},{"id":"e4","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-37b83310721b7986d222f4a6","quote":"Ze treedt in werking op 1 januari 2009 en houdt op van kracht te zijn op 31 december 2010."},{"id":"e5","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-8c6138092bfe9397c4fe90dc","quote":"Inhoudstafel van 16 oktober 2012"},{"id":"e6","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e7","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e8","sourceId":"collective-agreements-act-1968","passageId":"p-6f9801d9ef90a1d85a94b6e4","quote":"Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd."},{"id":"e9","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-37b83310721b7986d222f4a6","quote":"Art. 35. Deze collectieve arbeidsovereenkomst wordt gesloten voor een bepaalde duur."},{"id":"e10","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e11","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"alle werknemers van een gebonden werkgever."}],"actor":{"text":"PC 124 employer of a worker who needs a personal tachograph driver card.","evidenceIds":["e1"]},"action":{"text":"Bears the cost of the personal card for using the tachograph.","evidenceIds":["e1"]},"exceptions":[{"text":"If the worker leaves the undertaking within 5 years or is dismissed for serious cause, the worker repays part of the cost pro rata temporis.","evidenceIds":["e2"]}],"timing":[{"text":"Applied from 1 January 2009 to 31 December 2010.","evidenceIds":["e3","e4"]},{"text":"Binding status: the royal decree of 20 September 2012 declaring the agreement generally binding was published in the Official Gazette of 16 October 2012. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the agreement's entry into force but can never reach back more than one year before its publication, so here not before 16 October 2011; under art. 33 the binding decree of a fixed-term agreement ceases to have effect when that term expires, here on 31 December 2010 (art. 35). On that wording the decree gave the agreement no general binding effect for 1 January 2009 to 31 December 2010. For that period the agreement bound, under art. 19 of the Act, the organisations that concluded it and the employers that are members of them (from its entry into force), and all workers of a bound employer.","evidenceIds":["e5","e6","e7","e8","e9","e10","e11"]}],"quantities":[{"text":"Repayment window of 5 years, pro rata temporis.","evidenceIds":["e2"]}],"limitations":["Research package rq-3d1fe61a3d79dea409b63fa1cd7eaf0e (batch P1-041). Assigned passage(s): p-12ed61cf2ec46070a1b14e99 (art. 34).","Source: Official Gazette text (table of contents of 16 October 2012, Numac 2012012039) of the royal decree of 20 September 2012 declaring generally binding the PC 124 collective agreement of 13 October 2011 on working conditions 2009-2010 (registered 14 November 2011 under 106850/CO/124), reproduced as its annex. The decree is legislation; the annexed text is a sectoral collective agreement that the decree declares generally binding, although on the wording of arts. 32 and 33 of the Act of 5 December 1968 that declaration had no effect for the agreement's term (see the binding-status timing entry). Art. 1 § 2 and art. 35: the agreement regulates working conditions for 1 January 2009 to 31 December 2010, is concluded for a fixed term and replaces the agreements of 21 June 2007 and 14 May 2009. It expired on 31 December 2010 (repository status SUPERSEDED). The open-ended agreement of 13 October 2011 on working conditions from 1 January 2011, made binding by a royal decree of the same date, is archived as pc124-conditions-cao-2011-binding-2012-09-20-a and its equivalent provisions have separate propositions. This proposition is historical only and does not state current law.","The 2011 equivalent is lk-45a78abf. Art. 33 (cost of medical screening of drivers borne by the employer, p-951be539ae8cb7fcb2d451af) is outside the package and not proposed.","HTML Gazette text extracted per block; characters such as é and § are partly replaced by '�' in the extraction and quotes stop before them; OCR errors (for example 'ais' for 'als', 'nninimumlonen') are kept exactly.","For Flie: historical value only (wage, allowance or rule as applied in 2009-2010, for example when correcting old records); current rules come from later PC 124 agreements.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Whether the agreement reached other PC 124 employers for 2009-2010 on another basis (for example art. 26 of the Act of 5 December 1968, or the agreements of 21 June 2007 and 14 May 2009 that it replaces) was not analysed and stays unknown; do not rely on the binding decree for employers not otherwise bound.","Language of the repayment exception: only the Dutch text of this 2009-2010 agreement is archived; its French text was not read. The closest parallel is art. 34 of the agreement concluded on the same day for the period from 1 January 2011 (106851/CO/124, archived as pc124-cao-2011-10-13-conditions, p-d1e2aa396eeac74dfa6d3d23): it has the same Dutch wording 'de onderneming verlaat' (leaves the undertaking), and its French text says 'quitte volontairement l'entreprise ou est licencié pour motif grave' (leaves voluntarily or is dismissed for serious cause). Art. 7 of the later agreement 123026/CO/124 (p-3874b65e820b4486bed8247a) has the same difference; see lk-45a78abf and row 66 of Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d. This supports reading 'verlaat' as leaving voluntarily, so that an ordinary dismissal by the employer would not trigger repayment, but for this agreement the point is not settled and stays unknown."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-01-01","evidenceIds":["e4","e5","e6","e7","e8","e9","e10","e11"],"note":"Art. 35: the agreement takes effect on 1 January 2009. This is the start under the agreement itself, for those whom it binds under art. 19 of the Act of 5 December 1968. On the wording of arts. 32 and 33 of that Act the binding decree of 20 September 2012, published on 16 October 2012, had no effect within this term (see the binding-status timing entry)."},"applicationUntil":{"status":"KNOWN","value":"2011-01-01","evidenceIds":["e4"],"note":"Exclusive. Art. 35: the agreement ceases to have effect on 31 December 2010."},"verifiedOn":"2026-12-24"}}
```

## lk-4b5f52e6-c84b-41c2-b346-cf17f4ac4da6

- inputSha256: `988ad528c6a31a02ae8c3d6c6dca7d339556d13b1f800226f599ff9ba1f8350b`
- dependencyDigests: `{}`
- passages: pc124-conditions-cao-2011-binding-2012-09-20-b/p-e778c38b2a904a9897916ce4 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-ec7249aec97e19f7e38d8404 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-8140ed3b1b7fad253d73b878 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-7064d8d68c5cadf4162bd44f (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-7e2d08947078792eb5449932 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-1e59f9feb379e19c1b7ba894 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-e8339f9fef16ab37d05bfbe6 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-d0bb91de9c5c1a52346cfb3c (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-12ed61cf2ec46070a1b14e99 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-37b83310721b7986d222f4a6 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-466a897a879c0182a404f445 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-8c6138092bfe9397c4fe90dc (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-7618c1e186327c29e78fd974 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (cited), collective-agreements-act-1968/p-36a9cc3e736c8903030147ce (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4b5f52e6-c84b-41c2-b346-cf17f4ac4da6","kind":"financial","title":"PC 124 working conditions 2009-2010 (CAO 13 October 2011, art. 23 B; expired): supplements for arduous work (4 to 50 percent) and compressed-air work (50 to 300 percent with shift limits); employer supplies boots or waders","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-ec7249aec97e19f7e38d8404","quote":"zijn de aangegeven loonbijslagen wegens de bijzondere aard van deze werken alleen maar verschuldigd voor de tijd waarin bedoelde werken worden uitgevoerd."},{"id":"e2","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-8140ed3b1b7fad253d73b878","quote":"Werkzaamheden van arbeiders belast met werken van effectieve dakbedekking . . . . . 4"},{"id":"e3","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-8140ed3b1b7fad253d73b878","quote":"Het hanteren van de betonbreker, het mechanische heiblok of de pneumatische hamer . . . . . 10"},{"id":"e4","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-8140ed3b1b7fad253d73b878","quote":"Bedienen van een pneumatische boorhamer of betonbreker van minstens 15 kilo . . . . . 15"},{"id":"e5","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-8140ed3b1b7fad253d73b878","quote":"Bestratingwerken . . . . . 10"},{"id":"e6","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-8140ed3b1b7fad253d73b878","quote":"- binnen . . . . . 50"},{"id":"e7","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-8140ed3b1b7fad253d73b878","quote":"0 tot 1.250 g/cm2 . . . . . 50"},{"id":"e8","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-8140ed3b1b7fad253d73b878","quote":"2.501 tot 3.000 g/cm2 . . . . . 300"},{"id":"e9","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-7064d8d68c5cadf4162bd44f","quote":"0 tot 1.250 g/cm2 : 3 ploegen van 8 uur"},{"id":"e10","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-7064d8d68c5cadf4162bd44f","quote":"2.501 tot 3.000 g/cm2 : 8 ploegen van 3 uur"},{"id":"e11","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-7064d8d68c5cadf4162bd44f","quote":"Voor de werken waarbij men zich bedient van botten of dijlaarzen, moeten deze door de werkgever verschaft worden."},{"id":"e12","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-e8339f9fef16ab37d05bfbe6","quote":"regelt de arbeidsvoorwaarden voor de periode van 1 januari 2009 tot 31 december 2010."},{"id":"e13","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-37b83310721b7986d222f4a6","quote":"Ze treedt in werking op 1 januari 2009 en houdt op van kracht te zijn op 31 december 2010."},{"id":"e14","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-8c6138092bfe9397c4fe90dc","quote":"Inhoudstafel van 16 oktober 2012"},{"id":"e15","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e16","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e17","sourceId":"collective-agreements-act-1968","passageId":"p-6f9801d9ef90a1d85a94b6e4","quote":"Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd."},{"id":"e18","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-37b83310721b7986d222f4a6","quote":"Art. 35. Deze collectieve arbeidsovereenkomst wordt gesloten voor een bepaalde duur."},{"id":"e19","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e20","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"alle werknemers van een gebonden werkgever."}],"actor":{"text":"PC 124 employer whose workers perform the arduous or troublesome work listed in art. 23 B, including work in compressed air.","evidenceIds":["e2","e7"]},"action":{"text":"Pays the listed percentage supplement only for the time spent on that work; for compressed-air work, organises the shifts per pressure band; supplies boots or waders where the work requires them.","evidenceIds":["e1","e9","e10","e11"]},"conditions":[{"text":"Examples: effective roofing 4%; concrete breaker, mechanical pile driver or pneumatic hammer 10%; pneumatic drill or breaker of at least 15 kg 15%; paving 10%; thermal lance indoors 50%. Compressed air: 50% (0-1,250 g/cm2) up to 300% (2,501-3,000 g/cm2).","evidenceIds":["e2","e3","e4","e5","e6","e7","e8"]},{"text":"Compressed-air shifts: 3 shifts of 8 hours at 0-1,250 g/cm2 up to 8 shifts of 3 hours at 2,501-3,000 g/cm2.","evidenceIds":["e9","e10"]}],"timing":[{"text":"Applied from 1 January 2009 to 31 December 2010.","evidenceIds":["e12","e13"]},{"text":"Binding status: the royal decree of 20 September 2012 declaring the agreement generally binding was published in the Official Gazette of 16 October 2012. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the agreement's entry into force but can never reach back more than one year before its publication, so here not before 16 October 2011; under art. 33 the binding decree of a fixed-term agreement ceases to have effect when that term expires, here on 31 December 2010 (art. 35). On that wording the decree gave the agreement no general binding effect for 1 January 2009 to 31 December 2010. For that period the agreement bound, under art. 19 of the Act, the organisations that concluded it and the employers that are members of them (from its entry into force), and all workers of a bound employer.","evidenceIds":["e14","e15","e16","e17","e18","e19","e20"]}],"quantities":[{"text":"Supplements 4% to 300%; shift lengths 8 to 3 hours by pressure band.","evidenceIds":["e2","e8","e9","e10"]}],"limitations":["Research package rq-3d1fe61a3d79dea409b63fa1cd7eaf0e (batch P1-041). Assigned passage(s): p-8140ed3b1b7fad253d73b878 and p-7064d8d68c5cadf4162bd44f (art. 23 B); p-ec7249aec97e19f7e38d8404 (art. 23 A) is context.","Source: Official Gazette text (table of contents of 16 October 2012, Numac 2012012039) of the royal decree of 20 September 2012 declaring generally binding the PC 124 collective agreement of 13 October 2011 on working conditions 2009-2010 (registered 14 November 2011 under 106850/CO/124), reproduced as its annex. The decree is legislation; the annexed text is a sectoral collective agreement that the decree declares generally binding, although on the wording of arts. 32 and 33 of the Act of 5 December 1968 that declaration had no effect for the agreement's term (see the binding-status timing entry). Art. 1 § 2 and art. 35: the agreement regulates working conditions for 1 January 2009 to 31 December 2010, is concluded for a fixed term and replaces the agreements of 21 June 2007 and 14 May 2009. It expired on 31 December 2010 (repository status SUPERSEDED). The open-ended agreement of 13 October 2011 on working conditions from 1 January 2011, made binding by a royal decree of the same date, is archived as pc124-conditions-cao-2011-binding-2012-09-20-a and its equivalent provisions have separate propositions. This proposition is historical only and does not state current law.","Art. 23 A (unhealthy work, 10-100%) was read as context and is not proposed. The 50% cap on combined supplements (art. 24) is in the art. 22 proposition. The 2011 equivalent is lk-4126323b. Compressed-air work is also governed by welfare-at-work law, not checked here.","HTML Gazette text extracted per block; characters such as é and § are partly replaced by '�' in the extraction and quotes stop before them; OCR errors (for example 'ais' for 'als', 'nninimumlonen') are kept exactly.","For Flie: historical value only (wage, allowance or rule as applied in 2009-2010, for example when correcting old records); current rules come from later PC 124 agreements.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Whether the agreement reached other PC 124 employers for 2009-2010 on another basis (for example art. 26 of the Act of 5 December 1968, or the agreements of 21 June 2007 and 14 May 2009 that it replaces) was not analysed and stays unknown; do not rely on the binding decree for employers not otherwise bound."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-01-01","evidenceIds":["e13","e14","e15","e16","e17","e18","e19","e20"],"note":"Art. 35: the agreement takes effect on 1 January 2009. This is the start under the agreement itself, for those whom it binds under art. 19 of the Act of 5 December 1968. On the wording of arts. 32 and 33 of that Act the binding decree of 20 September 2012, published on 16 October 2012, had no effect within this term (see the binding-status timing entry)."},"applicationUntil":{"status":"KNOWN","value":"2011-01-01","evidenceIds":["e13"],"note":"Exclusive. Art. 35: the agreement ceases to have effect on 31 December 2010."},"verifiedOn":"2026-12-24"}}
```

## lk-7f5f1785-9353-429a-91e7-9a598bafd168

- inputSha256: `b6c152d19bb58eb2f0a43e39821a9443d7070a746d2621b36795950910735b04`
- dependencyDigests: `{}`
- passages: pc124-conditions-cao-2011-binding-2012-09-20-b/p-7e2d08947078792eb5449932 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-d35f2fce6f441104bb384bc9 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-594f940538117a3cc870862a (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-1e59f9feb379e19c1b7ba894 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-e8339f9fef16ab37d05bfbe6 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-d0bb91de9c5c1a52346cfb3c (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-12ed61cf2ec46070a1b14e99 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-37b83310721b7986d222f4a6 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-466a897a879c0182a404f445 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-8c6138092bfe9397c4fe90dc (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-7618c1e186327c29e78fd974 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (cited), collective-agreements-act-1968/p-36a9cc3e736c8903030147ce (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7f5f1785-9353-429a-91e7-9a598bafd168","kind":"obligation","title":"PC 124 working conditions 2009-2010 (CAO 13 October 2011, art. 25; expired): employer provides rain and cold protective clothing to exposed workers","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-d35f2fce6f441104bb384bc9","quote":"De werkgevers zijn verplicht beschermingskledij tegen regen en koude ter beschikking te stellen van de arbeiders die aan dergelijk weer zijn blootgesteld."},{"id":"e2","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-d35f2fce6f441104bb384bc9","quote":"De kledij moet de bescherming geven zoals bepaald in het ARAB, de Codex over het welzijn op het werk en de welzijnswet van 4 augustus 1996 en haar uitvoeringsbesluiten."},{"id":"e3","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-e8339f9fef16ab37d05bfbe6","quote":"regelt de arbeidsvoorwaarden voor de periode van 1 januari 2009 tot 31 december 2010."},{"id":"e4","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-37b83310721b7986d222f4a6","quote":"Ze treedt in werking op 1 januari 2009 en houdt op van kracht te zijn op 31 december 2010."},{"id":"e5","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-8c6138092bfe9397c4fe90dc","quote":"Inhoudstafel van 16 oktober 2012"},{"id":"e6","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e7","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e8","sourceId":"collective-agreements-act-1968","passageId":"p-6f9801d9ef90a1d85a94b6e4","quote":"Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd."},{"id":"e9","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-37b83310721b7986d222f4a6","quote":"Art. 35. Deze collectieve arbeidsovereenkomst wordt gesloten voor een bepaalde duur."},{"id":"e10","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e11","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"alle werknemers van een gebonden werkgever."}],"actor":{"text":"PC 124 employer with workers exposed to rain and cold.","evidenceIds":["e1"]},"action":{"text":"Must make protective clothing against rain and cold available to those workers.","evidenceIds":["e1"]},"conditions":[{"text":"The clothing must give the protection required by the ARAB, the Code on well-being at work and the Act of 4 August 1996 with its implementing decrees.","evidenceIds":["e2"]}],"timing":[{"text":"Applied from 1 January 2009 to 31 December 2010.","evidenceIds":["e3","e4"]},{"text":"Binding status: the royal decree of 20 September 2012 declaring the agreement generally binding was published in the Official Gazette of 16 October 2012. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the agreement's entry into force but can never reach back more than one year before its publication, so here not before 16 October 2011; under art. 33 the binding decree of a fixed-term agreement ceases to have effect when that term expires, here on 31 December 2010 (art. 35). On that wording the decree gave the agreement no general binding effect for 1 January 2009 to 31 December 2010. For that period the agreement bound, under art. 19 of the Act, the organisations that concluded it and the employers that are members of them (from its entry into force), and all workers of a bound employer.","evidenceIds":["e5","e6","e7","e8","e9","e10","e11"]}],"limitations":["Research package rq-3d1fe61a3d79dea409b63fa1cd7eaf0e (batch P1-041). Assigned passage(s): p-d35f2fce6f441104bb384bc9 (art. 25).","Source: Official Gazette text (table of contents of 16 October 2012, Numac 2012012039) of the royal decree of 20 September 2012 declaring generally binding the PC 124 collective agreement of 13 October 2011 on working conditions 2009-2010 (registered 14 November 2011 under 106850/CO/124), reproduced as its annex. The decree is legislation; the annexed text is a sectoral collective agreement that the decree declares generally binding, although on the wording of arts. 32 and 33 of the Act of 5 December 1968 that declaration had no effect for the agreement's term (see the binding-status timing entry). Art. 1 § 2 and art. 35: the agreement regulates working conditions for 1 January 2009 to 31 December 2010, is concluded for a fixed term and replaces the agreements of 21 June 2007 and 14 May 2009. It expired on 31 December 2010 (repository status SUPERSEDED). The open-ended agreement of 13 October 2011 on working conditions from 1 January 2011, made binding by a royal decree of the same date, is archived as pc124-conditions-cao-2011-binding-2012-09-20-a and its equivalent provisions have separate propositions. This proposition is historical only and does not state current law.","The 2011 equivalent is lk-eae89cc0; the welfare-at-work duties on personal protective equipment apply independently.","HTML Gazette text extracted per block; characters such as é and § are partly replaced by '�' in the extraction and quotes stop before them; OCR errors (for example 'ais' for 'als', 'nninimumlonen') are kept exactly.","For Flie: historical value only (wage, allowance or rule as applied in 2009-2010, for example when correcting old records); current rules come from later PC 124 agreements.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Whether the agreement reached other PC 124 employers for 2009-2010 on another basis (for example art. 26 of the Act of 5 December 1968, or the agreements of 21 June 2007 and 14 May 2009 that it replaces) was not analysed and stays unknown; do not rely on the binding decree for employers not otherwise bound."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-01-01","evidenceIds":["e4","e5","e6","e7","e8","e9","e10","e11"],"note":"Art. 35: the agreement takes effect on 1 January 2009. This is the start under the agreement itself, for those whom it binds under art. 19 of the Act of 5 December 1968. On the wording of arts. 32 and 33 of that Act the binding decree of 20 September 2012, published on 16 October 2012, had no effect within this term (see the binding-status timing entry)."},"applicationUntil":{"status":"KNOWN","value":"2011-01-01","evidenceIds":["e4"],"note":"Exclusive. Art. 35: the agreement ceases to have effect on 31 December 2010."},"verifiedOn":"2026-12-24"}}
```

## lk-849c8580-7c9d-4845-a986-e24a5e657d3e

- inputSha256: `d6628eeac2e507debec9f097614b1a453453fdad1932d02dddd05751f4e365d9`
- dependencyDigests: `{}`
- passages: pc124-conditions-cao-2011-binding-2012-09-20-b/p-c374e5b2223a6ab3f38cda67 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-c43150ef7933588ce4664905 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-ae6897cb1eee89d4cde37bbf (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-a1141c34aa668671e87f6589 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-726327e3332f7b2666196682 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-27500b15bb47e5557b584b78 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-1e59f9feb379e19c1b7ba894 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-e8339f9fef16ab37d05bfbe6 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-d0bb91de9c5c1a52346cfb3c (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-12ed61cf2ec46070a1b14e99 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-37b83310721b7986d222f4a6 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-466a897a879c0182a404f445 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-5447b9a1501850c1f4d35b94 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-8c6138092bfe9397c4fe90dc (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-7618c1e186327c29e78fd974 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (cited), collective-agreements-act-1968/p-36a9cc3e736c8903030147ce (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-849c8580-7c9d-4845-a986-e24a5e657d3e","kind":"definition","title":"PC 124 working conditions 2009-2010 (CAO 13 October 2011, art. 8; expired): wage category II A for category II workers of above-average competence, category II workers in marble and stone-cutting firms, and drivers of vehicles under 18 tonnes (category III for truck drivers with at least 3 years' experience, art. 9)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-c43150ef7933588ce4664905","quote":"Tot de categorie II A behoren de arbeiders bedoeld in artikel 7 die naar het oordeel van de werkgever blijk geven van een meer dan gemiddelde bekwaamheid."},{"id":"e2","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-c43150ef7933588ce4664905","quote":"ln de ondernemingen van marmerbewerking en in de ondernenningen waar witte en blauwe steen wordt gehouwen"},{"id":"e3","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-c43150ef7933588ce4664905","quote":"worden de arbeiders zoals bedoeld in artikel 7 beschouwd als arbeiders van de categorie II A."},{"id":"e4","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-c43150ef7933588ce4664905","quote":"De chauffeurs van bedrijfsvoertuigen met een laadvermogen van minder dan 18 ton worden beschouwd ais arbeiders van de categorie II A."},{"id":"e5","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-726327e3332f7b2666196682","quote":"Alleen de werkgever oordeelt de graad van beroepsbekwaamheid van ieder bij hem in dienst zijnde arbeider."},{"id":"e6","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-e8339f9fef16ab37d05bfbe6","quote":"regelt de arbeidsvoorwaarden voor de periode van 1 januari 2009 tot 31 december 2010."},{"id":"e7","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-37b83310721b7986d222f4a6","quote":"Ze treedt in werking op 1 januari 2009 en houdt op van kracht te zijn op 31 december 2010."},{"id":"e8","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-ae6897cb1eee89d4cde37bbf","quote":"De bestuurders van de andere vrachtwagens worden eveneens gelijkgesteld met arbeiders van de categorie III als zij tenminste 3 jaren ervaring hebben."},{"id":"e9","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-ae6897cb1eee89d4cde37bbf","quote":"De bestuurders van motorvoertuigen met een nuttig draagvermogen van 18 ton en meer worden gelijkgesteld met arbeiders van de categorie III."},{"id":"e10","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-8c6138092bfe9397c4fe90dc","quote":"Inhoudstafel van 16 oktober 2012"},{"id":"e11","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e12","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan"},{"id":"e13","sourceId":"collective-agreements-act-1968","passageId":"p-6f9801d9ef90a1d85a94b6e4","quote":"Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd."},{"id":"e14","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-37b83310721b7986d222f4a6","quote":"Art. 35. Deze collectieve arbeidsovereenkomst wordt gesloten voor een bepaalde duur."},{"id":"e15","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e16","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"alle werknemers van een gebonden werkgever."}],"actor":{"text":"PC 124 employer classifying blue-collar workers in the wage categories of the 2009-2010 agreement.","evidenceIds":["e1","e5"]},"action":{"text":"Classifies in category II A: category II workers (art. 7) who in the employer's judgement show above-average competence; category II workers in marble-working and white and blue stone-cutting firms; drivers of company vehicles with a load capacity below 18 tonnes.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"The employer alone judges each worker's degree of professional competence (art. 13).","evidenceIds":["e5"]}],"exceptions":[{"text":"Art. 9, last paragraph: drivers of the other trucks (those below the 18-tonne payload of motor vehicles that art. 9 places in category III) are likewise assimilated to category III workers when they have at least 3 years' experience; such drivers are therefore category III, not II A.","evidenceIds":["e8","e9"]}],"timing":[{"text":"Applied from 1 January 2009 to 31 December 2010.","evidenceIds":["e6","e7"]},{"text":"Binding status: the royal decree of 20 September 2012 declaring the agreement generally binding was published in the Official Gazette of 16 October 2012. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the agreement's entry into force but can never reach back more than one year before its publication, so here not before 16 October 2011; under art. 33 the binding decree of a fixed-term agreement ceases to have effect when that term expires, here on 31 December 2010 (art. 35). On that wording the decree gave the agreement no general binding effect for 1 January 2009 to 31 December 2010. For that period the agreement bound, under art. 19 of the Act, the organisations that concluded it and the employers that are members of them (from its entry into force), and all workers of a bound employer.","evidenceIds":["e10","e11","e12","e13","e14","e15","e16"]}],"quantities":[{"text":"Load capacity below 18 tonnes for drivers.","evidenceIds":["e4"]}],"limitations":["Research package rq-3d1fe61a3d79dea409b63fa1cd7eaf0e (batch P1-041). Assigned passage(s): p-c43150ef7933588ce4664905 (art. 8); p-726327e3332f7b2666196682 (art. 13) is context.","Source: Official Gazette text (table of contents of 16 October 2012, Numac 2012012039) of the royal decree of 20 September 2012 declaring generally binding the PC 124 collective agreement of 13 October 2011 on working conditions 2009-2010 (registered 14 November 2011 under 106850/CO/124), reproduced as its annex. The decree is legislation; the annexed text is a sectoral collective agreement that the decree declares generally binding, although on the wording of arts. 32 and 33 of the Act of 5 December 1968 that declaration had no effect for the agreement's term (see the binding-status timing entry). Art. 1 § 2 and art. 35: the agreement regulates working conditions for 1 January 2009 to 31 December 2010, is concluded for a fixed term and replaces the agreements of 21 June 2007 and 14 May 2009. It expired on 31 December 2010 (repository status SUPERSEDED). The open-ended agreement of 13 October 2011 on working conditions from 1 January 2011, made binding by a royal decree of the same date, is archived as pc124-conditions-cao-2011-binding-2012-09-20-a and its equivalent provisions have separate propositions. This proposition is historical only and does not state current law.","The 2011 equivalent is lk-e6c17041. The category definitions were later moved to the PC 124 agreements on worker categories (for example 12 June 2014, 123570), which were not read here.","HTML Gazette text extracted per block; characters such as é and § are partly replaced by '�' in the extraction and quotes stop before them; OCR errors (for example 'ais' for 'als', 'nninimumlonen') are kept exactly.","For Flie: historical value only (wage, allowance or rule as applied in 2009-2010, for example when correcting old records); current rules come from later PC 124 agreements.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: added the exception of art. 9, last paragraph (p-ae6897cb1eee89d4cde37bbf, quoted in e8 and e9): drivers of trucks other than motor vehicles of 18 tonnes payload and more are assimilated to category III after at least 3 years' experience; the title was qualified. Art. 8 speaks of 'bedrijfsvoertuigen' with a 'laadvermogen' below 18 tonnes and art. 9 of 'vrachtwagens' and 'nuttig draagvermogen'; whether every company vehicle under 18 tonnes is a 'vrachtwagen' in the sense of art. 9 is not settled by the text and stays unknown.","LR5 improvement 2026-12-11: added the binding-status timing entry (e10, e11, e12, e13, e14, e15, e16) and qualified 'made generally binding' in the source limitation. On the wording of arts. 32 and 33 of the Act of 5 December 1968 the binding decree, published on 16 October 2012, could take effect no earlier than 16 October 2011 and ceased with the fixed term on 31 December 2010, so it gave no general binding effect for 2009-2010; the agreement bound the signatory organisations and their members (art. 19). Whether it reached other PC 124 employers for 2009-2010, for example under art. 26 of the Act (individual clauses of an agreement concluded in a joint committee, applicable fifteen days after the Gazette notice of art. 25, a notice not archived here) or through the replaced agreements of 21 June 2007 and 14 May 2009 and their own binding decrees, was not analysed and stays unknown; do not rely on the decree for employers not otherwise bound (same reading as lk-f32cc4e9)."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-01-01","evidenceIds":["e7","e10","e11","e12","e13","e14","e15","e16"],"note":"Art. 35: the agreement takes effect on 1 January 2009. This is the start under the agreement itself, for those whom it binds under art. 19 of the Act of 5 December 1968. On the wording of arts. 32 and 33 of that Act the binding decree of 20 September 2012, published on 16 October 2012, had no effect within this term (see the binding-status timing entry)."},"applicationUntil":{"status":"KNOWN","value":"2011-01-01","evidenceIds":["e7"],"note":"Exclusive. Art. 35: the agreement ceases to have effect on 31 December 2010."},"verifiedOn":"2026-12-24"}}
```

## lk-99e809c7-50ea-43eb-aaf9-82afb0a0f830

- inputSha256: `329c43c0ae391719e497d0bf4f30a1339e8aaa336d638ff32566131fd8aa9a78`
- dependencyDigests: `{}`
- passages: pc124-conditions-cao-2011-binding-2012-09-20-b/p-d6695e47b10aa76b3a5ed4f9 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-4d2263afde0ba370210ec1a6 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-6a4a821b7c6a9c30383e7bf5 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-951be539ae8cb7fcb2d451af (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-1e59f9feb379e19c1b7ba894 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-e8339f9fef16ab37d05bfbe6 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-d0bb91de9c5c1a52346cfb3c (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-12ed61cf2ec46070a1b14e99 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-37b83310721b7986d222f4a6 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-466a897a879c0182a404f445 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-8c6138092bfe9397c4fe90dc (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-7618c1e186327c29e78fd974 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (cited), collective-agreements-act-1968/p-36a9cc3e736c8903030147ce (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-99e809c7-50ea-43eb-aaf9-82afb0a0f830","kind":"financial","title":"PC 124 working conditions 2009-2010 (CAO 13 October 2011, arts. 31-32; expired): board and lodging when daily return home is impossible, or a daily allowance of EUR 11.55 (lodging) and EUR 23.81 (board) from 1 January 2009, indexed quarterly","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-4d2263afde0ba370210ec1a6","quote":"Wanneer de arbeider werkzaam is op een werkplaats die zo ver van zijn woonplaats verwijderd is, dat hij onmogelijk dagelijks naar huis kan terugkeren, moet de werkgever hem naar behoren kost en huisvesting verstrekken."},{"id":"e2","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-6a4a821b7c6a9c30383e7bf5","quote":"De werkgever kan zich door uitkering van een vergoeding voor kost en huisvesting per werkdag, van de verplichting voorzien bij artikel 31 kwijten."},{"id":"e3","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-6a4a821b7c6a9c30383e7bf5","quote":"- huisvestingsvergoeding : 11,55 EUR;"},{"id":"e4","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-6a4a821b7c6a9c30383e7bf5","quote":"- kostvergoeding : 23,81 EUR."},{"id":"e5","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-6a4a821b7c6a9c30383e7bf5","quote":"Deze bedragen worden bij het begin van elk kwartaal aangepast aan de evolutie van het indexcijfer der consumptieprijzen."},{"id":"e6","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-6a4a821b7c6a9c30383e7bf5","quote":"- het aanvangsindexcijfer : 112,525."},{"id":"e7","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-6a4a821b7c6a9c30383e7bf5","quote":"a) verhoging of verlaging met 0,02 EUR voor de huisvestingsvergoeding;"},{"id":"e8","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-6a4a821b7c6a9c30383e7bf5","quote":"b) verhoging of verlaging met 0,05 EUR voor de kostvergoeding."},{"id":"e9","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-e8339f9fef16ab37d05bfbe6","quote":"regelt de arbeidsvoorwaarden voor de periode van 1 januari 2009 tot 31 december 2010."},{"id":"e10","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-37b83310721b7986d222f4a6","quote":"Ze treedt in werking op 1 januari 2009 en houdt op van kracht te zijn op 31 december 2010."},{"id":"e11","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-8c6138092bfe9397c4fe90dc","quote":"Inhoudstafel van 16 oktober 2012"},{"id":"e12","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e13","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan"},{"id":"e14","sourceId":"collective-agreements-act-1968","passageId":"p-6f9801d9ef90a1d85a94b6e4","quote":"Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd."},{"id":"e15","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-37b83310721b7986d222f4a6","quote":"Art. 35. Deze collectieve arbeidsovereenkomst wordt gesloten voor een bepaalde duur."},{"id":"e16","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e17","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"alle werknemers van een gebonden werkgever."}],"actor":{"text":"PC 124 employer of a worker working on a site so far from home that a daily return home is impossible.","evidenceIds":["e1"]},"action":{"text":"Must provide proper board and lodging, or may instead pay a board and lodging allowance per working day.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Quarterly indexation: new amount = base amount (1 January 2009) x new index (average consumer price index of the first two months of the previous quarter) / starting index 112.525; adjusted only when the change is at least EUR 0.02 (lodging) or EUR 0.05 (board).","evidenceIds":["e5","e6","e7","e8"]}],"timing":[{"text":"Adjusted at the start of each quarter. Applied from 1 January 2009 to 31 December 2010.","evidenceIds":["e5","e9","e10"]},{"text":"Binding status: the royal decree of 20 September 2012 declaring the agreement generally binding was published in the Official Gazette of 16 October 2012. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the agreement's entry into force but can never reach back more than one year before its publication, so here not before 16 October 2011; under art. 33 the binding decree of a fixed-term agreement ceases to have effect when that term expires, here on 31 December 2010 (art. 35). On that wording the decree gave the agreement no general binding effect for 1 January 2009 to 31 December 2010. For that period the agreement bound, under art. 19 of the Act, the organisations that concluded it and the employers that are members of them (from its entry into force), and all workers of a bound employer.","evidenceIds":["e11","e12","e13","e14","e15","e16","e17"]}],"quantities":[{"text":"Lodging allowance EUR 11.55 and board allowance EUR 23.81 per working day from 1 January 2009.","evidenceIds":["e3","e4"]}],"limitations":["Research package rq-3d1fe61a3d79dea409b63fa1cd7eaf0e (batch P1-041). Assigned passage(s): p-4d2263afde0ba370210ec1a6 (art. 31) and p-6a4a821b7c6a9c30383e7bf5 (art. 32).","Source: Official Gazette text (table of contents of 16 October 2012, Numac 2012012039) of the royal decree of 20 September 2012 declaring generally binding the PC 124 collective agreement of 13 October 2011 on working conditions 2009-2010 (registered 14 November 2011 under 106850/CO/124), reproduced as its annex. The decree is legislation; the annexed text is a sectoral collective agreement that the decree declares generally binding, although on the wording of arts. 32 and 33 of the Act of 5 December 1968 that declaration had no effect for the agreement's term (see the binding-status timing entry). Art. 1 § 2 and art. 35: the agreement regulates working conditions for 1 January 2009 to 31 December 2010, is concluded for a fixed term and replaces the agreements of 21 June 2007 and 14 May 2009. It expired on 31 December 2010 (repository status SUPERSEDED). The open-ended agreement of 13 October 2011 on working conditions from 1 January 2011, made binding by a royal decree of the same date, is archived as pc124-conditions-cao-2011-binding-2012-09-20-a and its equivalent provisions have separate propositions. This proposition is historical only and does not state current law.","The 2011 equivalents are lk-0bf95f62 and lk-a82a0bfb. For comparison, the FOD WASO minimum-wage page for PC 124 in force on 1 October 2026 (pc124-minimum-wages-2026, p-df83450e35479e764bf6ae6f, an administrative instruction) shows EUR 16.9503 lodging and EUR 35.4838 board per day; those values were not checked against the current agreement.","HTML Gazette text extracted per block; characters such as é and § are partly replaced by '�' in the extraction and quotes stop before them; OCR errors (for example 'ais' for 'als', 'nninimumlonen') are kept exactly.","For Flie: historical value only (wage, allowance or rule as applied in 2009-2010, for example when correcting old records); current rules come from later PC 124 agreements.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: added the binding-status timing entry (e11, e12, e13, e14, e15, e16, e17) and qualified 'made generally binding' in the source limitation, in the same wording as lk-2a2135ab. On the wording of arts. 32 and 33 of the Act of 5 December 1968 the binding decree, published on 16 October 2012, could take effect no earlier than 16 October 2011 and ceased with the fixed term on 31 December 2010, so it gave no general binding effect for 2009-2010; the agreement bound the signatory organisations and their members (art. 19). Whether it reached other PC 124 employers for 2009-2010, for example under art. 26 of the Act (individual clauses of an agreement concluded in a joint committee, applicable fifteen days after the Gazette notice of art. 25, a notice not archived here) or through the replaced agreements of 21 June 2007 and 14 May 2009 and their own binding decrees, was not analysed and stays unknown; do not rely on the decree for employers not otherwise bound (same reading as lk-2a2135ab and lk-f32cc4e9)."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-01-01","evidenceIds":["e10","e11","e12","e13","e14","e15","e16","e17"],"note":"Art. 35: the agreement takes effect on 1 January 2009. This is the start under the agreement itself, for those whom it binds under art. 19 of the Act of 5 December 1968. On the wording of arts. 32 and 33 of that Act the binding decree of 20 September 2012, published on 16 October 2012, had no effect within this term (see the binding-status timing entry)."},"applicationUntil":{"status":"KNOWN","value":"2011-01-01","evidenceIds":["e10"],"note":"Exclusive. Art. 35: the agreement ceases to have effect on 31 December 2010."},"verifiedOn":"2026-12-24"}}
```

## lk-c0965c31-8f32-40eb-ba2a-b3f804540976

- inputSha256: `5a22cff2b9f628676012449d41d8b87effbaff5ff33d2b53a596569f19e31724`
- dependencyDigests: `{}`
- passages: pc124-conditions-cao-2011-binding-2012-09-20-b/p-ee090cfdca404488847aa2e8 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-2a779b891fc0aace5e1de871 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-1f818e33ccb88efcb4e78851 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-1e59f9feb379e19c1b7ba894 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-e8339f9fef16ab37d05bfbe6 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-d0bb91de9c5c1a52346cfb3c (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-12ed61cf2ec46070a1b14e99 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-37b83310721b7986d222f4a6 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-466a897a879c0182a404f445 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-8c6138092bfe9397c4fe90dc (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-7618c1e186327c29e78fd974 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (cited), collective-agreements-act-1968/p-36a9cc3e736c8903030147ce (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c0965c31-8f32-40eb-ba2a-b3f804540976","kind":"financial","title":"PC 124 working conditions 2009-2010 (CAO 13 October 2011, art. 29; expired): tool-wear allowance of EUR 0.035 or 0.04 per hour for listed trades owning the tool list for their trade (white-stone sawyers and sculptors: working with their own tools), paid on 15 April and 15 October; separately (art. 29 B), shell-construction firms supply tools to earthworkers and steel fixers","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-2a779b891fc0aace5e1de871","quote":"Een vergoeding voor slijtage aan gereedschap ten belope van 0,04 EUR per uur werkelijke arbeid, dient uitgekeerd te worden aan de marmerbewerkers en steenhouwers"},{"id":"e2","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-2a779b891fc0aace5e1de871","quote":"Een vergoeding wegens slijtage aan gereedschap ten belope van 0,035 EUR per uur werkelijke arbeid dient uitgekeerd te worden aan de stukadoors"},{"id":"e3","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-2a779b891fc0aace5e1de871","quote":"Een vergoeding wegens slijtage aan gereedschap ten belope van 0,035 EUR per uur werkelijke arbeid dient uitgekeerd te worden aan de metselaars"},{"id":"e4","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-2a779b891fc0aace5e1de871","quote":"Een vergoeding wegens slijtage aan gereedschap ten belope van 0,04 EUR per uur werkelijke arbeid dient uitgekeerd te worden aan de timmerlieden en timmerlieden-bekisters van ruwbouwondernemingen"},{"id":"e5","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-2a779b891fc0aace5e1de871","quote":"De betaling van de vergoeding wegens slijtage aan gereedschap wordt afhankelijk gesteld van het bezitten van alle in de lijst opgenomen werktuigen."},{"id":"e6","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-2a779b891fc0aace5e1de871","quote":"mag geen reden betekenen om de vergoeding niet te betalen."},{"id":"e7","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-2a779b891fc0aace5e1de871","quote":"De vergoedingen moeten tweemaal per jaar worden uitgekeerd : dit wil zeggen respectievelijk op 15 april en 15 oktober"},{"id":"e8","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-2a779b891fc0aace5e1de871","quote":"wanneer de arbeider niet meer tot het bedrijf behoort, dient men hem het verschuldigde bedrag uit te betalen tegelijk met de eindloonafrekening"},{"id":"e9","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-2a779b891fc0aace5e1de871","quote":"De ruwbouwondernemingen zijn verplicht aan de grondwerkers en ijzervlechters"},{"id":"e10","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-e8339f9fef16ab37d05bfbe6","quote":"regelt de arbeidsvoorwaarden voor de periode van 1 januari 2009 tot 31 december 2010."},{"id":"e11","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-37b83310721b7986d222f4a6","quote":"Ze treedt in werking op 1 januari 2009 en houdt op van kracht te zijn op 31 december 2010."},{"id":"e12","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-2a779b891fc0aace5e1de871","quote":"aan de schrijnwerkers, timmerlieden en trapmakers, werkzaam in een schrijnwerkerij, en in het bezit van het gereedschap"},{"id":"e13","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-2a779b891fc0aace5e1de871","quote":"aan de loodgieters-zinkbewerkers die in het bezit zijn van het in goede staat verkerende gereedschap"},{"id":"e14","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-2a779b891fc0aace5e1de871","quote":"aan de timmerlieden en timmerlieden-bekisters van ruwbouwondernemingen, die op de bouwplaats in het bezit zijn van het gereedschap"},{"id":"e15","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-2a779b891fc0aace5e1de871","quote":"aan de metselaars die op de bouwplaats in het bezit zijn van het gereedschap"},{"id":"e16","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-2a779b891fc0aace5e1de871","quote":"aan de witsteenzagers en -houwers, beeldhouwers en beeldhouwers ornamentwerkers, die met eigen gereedschap werken."},{"id":"e17","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-8c6138092bfe9397c4fe90dc","quote":"Inhoudstafel van 16 oktober 2012"},{"id":"e18","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e19","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan"},{"id":"e20","sourceId":"collective-agreements-act-1968","passageId":"p-6f9801d9ef90a1d85a94b6e4","quote":"Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd."},{"id":"e21","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-37b83310721b7986d222f4a6","quote":"Art. 35. Deze collectieve arbeidsovereenkomst wordt gesloten voor een bepaalde duur."},{"id":"e22","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e23","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"alle werknemers van een gebonden werkgever."}],"actor":{"text":"PC 124 employer of workers in the trades listed in art. 29 A who own the tools on the list for their trade: marble workers and stonemasons; joiners, carpenters and stair-makers working in a joinery workshop (2°); plumbers-zinc workers whose tools are in good condition (3°); plasterers; carpenters and formwork carpenters of shell-construction firms, and bricklayers, who have the tools on the building site (5°, 6°); white-stone sawyers and cutters, sculptors and ornamental sculptors who work with their own tools (7°); floor layers.","evidenceIds":["e1","e2","e3","e4","e12","e13","e14","e15","e16"]},"action":{"text":"Pays a tool-wear allowance per hour of actual work, twice a year. Separately, and not as an exception to the allowance, art. 29 B obliges shell-construction firms to supply earthworkers and steel fixers with all the tools they need for their work; these two trades are not among those entitled to the allowance.","evidenceIds":["e1","e7","e9"]},"conditions":[{"text":"For the trades with a tool list, payment depends on owning all tools on that list (decision of the joint committee of 27 June 1963); 7° (white-stone sawyers and cutters, sculptors and ornamental sculptors) names no list and requires only that they work with their own tools (e16); the occasional absence of tools not needed for a given day's work is no reason to refuse the allowance.","evidenceIds":["e5","e6","e16"]}],"timing":[{"text":"Paid on 15 April and 15 October; for a worker who has left, with the final pay settlement.","evidenceIds":["e7","e8"]},{"text":"Applied from 1 January 2009 to 31 December 2010.","evidenceIds":["e10","e11"]},{"text":"Binding status: the royal decree of 20 September 2012 declaring the agreement generally binding was published in the Official Gazette of 16 October 2012. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the agreement's entry into force but can never reach back more than one year before its publication, so here not before 16 October 2011; under art. 33 the binding decree of a fixed-term agreement ceases to have effect when that term expires, here on 31 December 2010 (art. 35). On that wording the decree gave the agreement no general binding effect for 1 January 2009 to 31 December 2010. For that period the agreement bound, under art. 19 of the Act, the organisations that concluded it and the employers that are members of them (from its entry into force), and all workers of a bound employer.","evidenceIds":["e17","e18","e19","e20","e21","e22","e23"]}],"quantities":[{"text":"EUR 0.04 per hour of actual work (marble workers and stonemasons, carpenters, plumbers, shell-construction carpenters, white-stone sawyers and sculptors) or EUR 0.035 (plasterers, bricklayers, floor layers).","evidenceIds":["e1","e2","e3","e4"]}],"limitations":["Research package rq-3d1fe61a3d79dea409b63fa1cd7eaf0e (batch P1-041). Assigned passage(s): p-2a779b891fc0aace5e1de871 (art. 29).","Source: Official Gazette text (table of contents of 16 October 2012, Numac 2012012039) of the royal decree of 20 September 2012 declaring generally binding the PC 124 collective agreement of 13 October 2011 on working conditions 2009-2010 (registered 14 November 2011 under 106850/CO/124), reproduced as its annex. The decree is legislation; the annexed text is a sectoral collective agreement that the decree declares generally binding, although on the wording of arts. 32 and 33 of the Act of 5 December 1968 that declaration had no effect for the agreement's term (see the binding-status timing entry). Art. 1 § 2 and art. 35: the agreement regulates working conditions for 1 January 2009 to 31 December 2010, is concluded for a fixed term and replaces the agreements of 21 June 2007 and 14 May 2009. It expired on 31 December 2010 (repository status SUPERSEDED). The open-ended agreement of 13 October 2011 on working conditions from 1 January 2011, made binding by a royal decree of the same date, is archived as pc124-conditions-cao-2011-binding-2012-09-20-a and its equivalent provisions have separate propositions. This proposition is historical only and does not state current law.","Only some of the eight trade rates are quoted; the rest were read. The 2011 equivalent is lk-38f2bf6f. Amounts are 2009-2010 values.","HTML Gazette text extracted per block; characters such as é and § are partly replaced by '�' in the extraction and quotes stop before them; OCR errors (for example 'ais' for 'als', 'nninimumlonen') are kept exactly.","For Flie: historical value only (wage, allowance or rule as applied in 2009-2010, for example when correcting old records); current rules come from later PC 124 agreements.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: art. 29 B (shell-construction firms supply earthworkers and steel fixers with all tools, e9) was moved out of exceptions: it is a separate employer obligation, not a derogation from the art. 29 A allowance, and is now stated as such in the action. It was not split into its own record. The per-trade qualifiers of art. 29 A (2° working in a joinery workshop, 3° tools in good condition, 5° and 6° tools on the building site, 7° working with their own tools) were added to the actor with quotes e12 to e16.","LR5 improvement 2026-12-11: added the binding-status timing entry (e17, e18, e19, e20, e21, e22, e23) and qualified 'made generally binding' in the source limitation. On the wording of arts. 32 and 33 of the Act of 5 December 1968 the binding decree, published on 16 October 2012, could take effect no earlier than 16 October 2011 and ceased with the fixed term on 31 December 2010, so it gave no general binding effect for 2009-2010; the agreement bound the signatory organisations and their members (art. 19). Whether it reached other PC 124 employers for 2009-2010, for example under art. 26 of the Act (individual clauses of an agreement concluded in a joint committee, applicable fifteen days after the Gazette notice of art. 25, a notice not archived here) or through the replaced agreements of 21 June 2007 and 14 May 2009 and their own binding decrees, was not analysed and stays unknown; do not rely on the decree for employers not otherwise bound (same reading as lk-f32cc4e9).","LR5 improvement 2026-12-11: the title and the tool-list condition no longer say that every listed trade must own a full tool list: art. 29 A 7° names no list for white-stone sawyers and cutters, sculptors and ornamental sculptors and requires only that they work with their own tools (e16)."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-01-01","evidenceIds":["e11","e17","e18","e19","e20","e21","e22","e23"],"note":"Art. 35: the agreement takes effect on 1 January 2009. This is the start under the agreement itself, for those whom it binds under art. 19 of the Act of 5 December 1968. On the wording of arts. 32 and 33 of that Act the binding decree of 20 September 2012, published on 16 October 2012, had no effect within this term (see the binding-status timing entry)."},"applicationUntil":{"status":"KNOWN","value":"2011-01-01","evidenceIds":["e11"],"note":"Exclusive. Art. 35: the agreement ceases to have effect on 31 December 2010."},"verifiedOn":"2026-12-24"}}
```

## lk-2903c68b-2155-4ba4-aff8-0c869f27bea8

- inputSha256: `a5d022db74b9c84101e6860cd3f09809de5d98348ed0f98c339c0663d03721c8`
- dependencyDigests: `{}`
- passages: pc124-conditions-cao-2011-binding-2012-09-20-b/p-d0bb91de9c5c1a52346cfb3c (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-3a94af6f4ab2c861f5080f96 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-84c5a5a3a45687a4ec160e66 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-1e59f9feb379e19c1b7ba894 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-e8339f9fef16ab37d05bfbe6 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-12ed61cf2ec46070a1b14e99 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-37b83310721b7986d222f4a6 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-466a897a879c0182a404f445 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-8c6138092bfe9397c4fe90dc (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-7618c1e186327c29e78fd974 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (cited), collective-agreements-act-1968/p-36a9cc3e736c8903030147ce (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2903c68b-2155-4ba4-aff8-0c869f27bea8","kind":"reference","title":"PC 124 working conditions 2009-2010 (CAO 13 October 2011, art. 3; expired): dredging workers and ready-mix concrete plant workers covered by separate supplementary agreements","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-3a94af6f4ab2c861f5080f96","quote":"Een aanvullende overeenkomst regelt bepaalde arbeidsvoorwaarden van de aan boord van het baggermaterieel tewerkgestelde arbeiders"},{"id":"e2","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-3a94af6f4ab2c861f5080f96","quote":"met uitzondering van diegenen die tewerkgesteld zijn aan de voorbereiding van het stort en aan het ophogen van de dijken."},{"id":"e3","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-3a94af6f4ab2c861f5080f96","quote":"Een andere aanvullende overeenkomst regelt bepaalde arbeidsvoorwaarden van de arbeiders tewerkgesteld in de betoncentrales die stortklaar beton produceren en leveren aan derden."},{"id":"e4","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-3a94af6f4ab2c861f5080f96","quote":"Voor de bij deze aanvullende overeenkomsten niet beoogde gevallen, geldt de huidige collectieve arbeidsovereenkomst."},{"id":"e5","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-e8339f9fef16ab37d05bfbe6","quote":"regelt de arbeidsvoorwaarden voor de periode van 1 januari 2009 tot 31 december 2010."},{"id":"e6","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-37b83310721b7986d222f4a6","quote":"Ze treedt in werking op 1 januari 2009 en houdt op van kracht te zijn op 31 december 2010."},{"id":"e7","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-8c6138092bfe9397c4fe90dc","quote":"Inhoudstafel van 16 oktober 2012"},{"id":"e8","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e9","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan"},{"id":"e10","sourceId":"collective-agreements-act-1968","passageId":"p-6f9801d9ef90a1d85a94b6e4","quote":"Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd."},{"id":"e11","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-37b83310721b7986d222f4a6","quote":"Art. 35. Deze collectieve arbeidsovereenkomst wordt gesloten voor een bepaalde duur."},{"id":"e12","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e13","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"alle werknemers van een gebonden werkgever."},{"id":"e14","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-3a94af6f4ab2c861f5080f96","quote":"alsmede van de arbeiders die na het aanleggen van de dijken op het stort zijn tewerkgesteld"}],"actor":{"text":"PC 124 workers on board dredging equipment, workers employed on the dump after the dikes are built, and workers of ready-mix concrete plants supplying third parties.","evidenceIds":["e1","e2","e3","e14"]},"action":{"text":"Certain working conditions of these groups are governed by separate supplementary agreements; the general 2009-2010 agreement applies to cases not covered by them.","evidenceIds":["e1","e3","e4","e14"]},"exceptions":[{"text":"Workers preparing the dump and raising the dikes are not within the dredging supplementary agreement.","evidenceIds":["e2"]}],"timing":[{"text":"Applied from 1 January 2009 to 31 December 2010.","evidenceIds":["e5","e6"]},{"text":"Binding status: the royal decree of 20 September 2012 declaring the agreement generally binding was published in the Official Gazette of 16 October 2012. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the agreement's entry into force but can never reach back more than one year before its publication, so here not before 16 October 2011; under art. 33 the binding decree of a fixed-term agreement ceases to have effect when that term expires, here on 31 December 2010 (art. 35). On that wording the decree gave the agreement no general binding effect for 1 January 2009 to 31 December 2010. For that period the agreement bound, under art. 19 of the Act, the organisations that concluded it and the employers that are members of them (from its entry into force), and all workers of a bound employer.","evidenceIds":["e7","e8","e9","e10","e11","e12","e13"]}],"limitations":["Research package rq-3d1fe61a3d79dea409b63fa1cd7eaf0e (batch P1-041). Assigned passage(s): p-3a94af6f4ab2c861f5080f96 (art. 3).","Source: Official Gazette text (table of contents of 16 October 2012, Numac 2012012039) of the royal decree of 20 September 2012 declaring generally binding the PC 124 collective agreement of 13 October 2011 on working conditions 2009-2010 (registered 14 November 2011 under 106850/CO/124), reproduced as its annex. The decree is legislation; the annexed text is a sectoral collective agreement that the decree declares generally binding, although on the wording of arts. 32 and 33 of the Act of 5 December 1968 that declaration had no effect for the agreement's term (see the binding-status timing entry). Art. 1 § 2 and art. 35: the agreement regulates working conditions for 1 January 2009 to 31 December 2010, is concluded for a fixed term and replaces the agreements of 21 June 2007 and 14 May 2009. It expired on 31 December 2010 (repository status SUPERSEDED). The open-ended agreement of 13 October 2011 on working conditions from 1 January 2011, made binding by a royal decree of the same date, is archived as pc124-conditions-cao-2011-binding-2012-09-20-a and its equivalent provisions have separate propositions. This proposition is historical only and does not state current law.","The 2011 equivalent is lk-b2ec4db5. The FOD WASO minimum-wage page for PC 124 (pc124-minimum-wages-2026) still states that these groups' wages are regulated in other agreements; see lk-cdf16042.","HTML Gazette text extracted per block; characters such as é and § are partly replaced by '�' in the extraction and quotes stop before them; OCR errors (for example 'ais' for 'als', 'nninimumlonen') are kept exactly.","For Flie: historical value only (wage, allowance or rule as applied in 2009-2010, for example when correcting old records); current rules come from later PC 124 agreements.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Whether the agreement reached other PC 124 employers for 2009-2010 on another basis, for example art. 26 of the Act of 5 December 1968, was not analysed and stays unknown."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-01-01","evidenceIds":["e6","e7","e8","e9","e10","e11","e12","e13"],"note":"Art. 35: the agreement takes effect on 1 January 2009. This is the start under the agreement itself, for those whom it binds under art. 19 of the Act of 5 December 1968. On the wording of arts. 32 and 33 of that Act the binding decree of 20 September 2012, published on 16 October 2012, had no effect within this term (see the binding-status timing entry)."},"applicationUntil":{"status":"KNOWN","value":"2011-01-01","evidenceIds":["e6"],"note":"Exclusive. Art. 35: the agreement ceases to have effect on 31 December 2010."},"verifiedOn":"2026-12-24"}}
```

## lk-2a2135ab-95dd-433b-9218-856ea3d5789a

- inputSha256: `a57aac7010acb4a9dd0474552788dce5c85408d49a0d7865724cacfef2deafb2`
- dependencyDigests: `{}`
- passages: pc124-conditions-cao-2011-binding-2012-09-20-b/p-84cc046cd1651c18646e7a28 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-027d85355172236bd79669ab (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-978ae49e5d7864012357cd6b (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-17d8709ab9f8c7cc0a4eb835 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-1faa9c33028c2e0ef7d9d32d (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-c5eb559f06afd76bed146dd6 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-1e59f9feb379e19c1b7ba894 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-e8339f9fef16ab37d05bfbe6 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-d0bb91de9c5c1a52346cfb3c (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-12ed61cf2ec46070a1b14e99 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-37b83310721b7986d222f4a6 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-466a897a879c0182a404f445 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-ebbbbf60f47739c35d6b29ac (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-12d5efe218a700c3a7f6f7d9 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-1f818e33ccb88efcb4e78851 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-8c6138092bfe9397c4fe90dc (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-7618c1e186327c29e78fd974 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (cited), collective-agreements-act-1968/p-36a9cc3e736c8903030147ce (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-4bd96010e20d8ce837fc9b75 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-281f185e4acb9a6f71a21801 (context), pc124-conditions-cao-2011-binding-2012-09-20-b/p-96bee57af2769aa29afad7d3 (cited), pc124-conditions-cao-2011-binding-2012-09-20-b/p-a9b4f0f18d5ffd8ea7c57d2e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2a2135ab-95dd-433b-9218-856ea3d5789a","kind":"financial","title":"PC 124 working conditions 2009-2010 (CAO 13 October 2011, art. 30 § 5; expired): mobility allowance per kilometre for all kilometres once the 10 km minimum is reached (train EUR 0.0744, from 1 July 2009 EUR 0.0818; own means by distance band), and EUR 0.1076 (0.1237 from 1 July 2009) per km for workers driving colleagues","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-027d85355172236bd79669ab","quote":"is de mobiliteitsvergoeding verschuldigd voor alle werkelijk afgelegde kilometers."},{"id":"e2","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-027d85355172236bd79669ab","quote":"is het dagbedrag van de mobiliteitsvergoeding gelijk aan 0,0744 EUR vermenigvuldigd met het aantal kilometers vermeld op de treinkaart. Met ingang van 1 juli 2009 wordt dit bedrag verhoogd tot 0,0818 EUR."},{"id":"e3","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-027d85355172236bd79669ab","quote":"Het per dag verschuldigde bedrag van de mobiliteitsvergoeding wordt bekomen door het basisbedrag te vermenigvuldigen met het totaal aantal werkelijk afgelegde kilometers."},{"id":"e4","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-027d85355172236bd79669ab","quote":"0 tot 59 km 0,0441 EUR 0,0485 EUR"},{"id":"e5","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-027d85355172236bd79669ab","quote":"260 km en meer 0,0618 EUR 0,0680 EUR"},{"id":"e6","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-027d85355172236bd79669ab","quote":"De arbeider die personeel naar en van de werkplaats vervoert, buiten de werkuren met een voertuig ter beschikking gesteld door de werkgever"},{"id":"e7","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-027d85355172236bd79669ab","quote":"Deze is gelijk aan 0,1076 EUR per werkelijk afgelegde kilometer vanaf de eerste kilometer. Met ingang van 1 juli 2009 wordt dit laatste bedrag verhoogd tot 0,1237 EUR per werkelijk afgelegde kilometer."},{"id":"e8","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-027d85355172236bd79669ab","quote":"Indien de reistijd per rit de 2 uur overschrijdt, zijn er twee chauffeurs."},{"id":"e9","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-027d85355172236bd79669ab","quote":"Bestaande onkostenvergoedingen die minstens gelijkwaardig zijn blijven van kracht."},{"id":"e10","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-1faa9c33028c2e0ef7d9d32d","quote":"Werkelijke totale afstand per dag* Bedrag per week Passagier Bestuurder"},{"id":"e11","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-e8339f9fef16ab37d05bfbe6","quote":"regelt de arbeidsvoorwaarden voor de periode van 1 januari 2009 tot 31 december 2010."},{"id":"e12","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-37b83310721b7986d222f4a6","quote":"Ze treedt in werking op 1 januari 2009 en houdt op van kracht te zijn op 31 december 2010."},{"id":"e13","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-12d5efe218a700c3a7f6f7d9","quote":"De werkgever is echter vrijgesteld van de betaling van de tussenkomsten indien de werkelijke totale afstand die die per dag wordt afgelegd minder dan 10 km bedraagt."},{"id":"e14","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-ebbbbf60f47739c35d6b29ac","quote":"genieten de arbeiders van een terugbetaling van de reiskosten zoals hierna bepaald voor de eventuele verplaatsing tussen hun woonplaats en de opstapplaats en van de mobiliteitsvergoeding over het ganse traject."},{"id":"e15","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-8c6138092bfe9397c4fe90dc","quote":"Inhoudstafel van 16 oktober 2012"},{"id":"e16","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e17","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan"},{"id":"e18","sourceId":"collective-agreements-act-1968","passageId":"p-6f9801d9ef90a1d85a94b6e4","quote":"Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd."},{"id":"e19","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-37b83310721b7986d222f4a6","quote":"Art. 35. Deze collectieve arbeidsovereenkomst wordt gesloten voor een bepaalde duur."},{"id":"e20","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e21","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"alle werknemers van een gebonden werkgever."},{"id":"e22","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-1faa9c33028c2e0ef7d9d32d","quote":"1 0,1076\n2 0,2152"},{"id":"e23","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-c5eb559f06afd76bed146dd6","quote":"9 0,9684\n10 11,00 0,4410 1,0760"},{"id":"e24","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-b","passageId":"p-96bee57af2769aa29afad7d3","quote":"1 0,1237\n2 0,2474"}],"actor":{"text":"PC 124 employer of blue-collar workers who reach the minimum distance of § 3 (the employer owes no contributions where the real total distance per day is less than 10 km), and of workers who drive colleagues, for whom scale B lists an allowance from the first kilometre.","evidenceIds":["e1","e13","e6","e7","e22"]},"action":{"text":"Pays a mobility allowance for all kilometres actually travelled: train travellers a daily amount per kilometre on the train ticket; own-means travellers a base amount per kilometre set by the real total daily distance band, multiplied by the total kilometres. Workers who travel in a vehicle provided by the employer receive the mobility allowance over the whole journey (§ 2); scale B has separate passenger and driver columns.","evidenceIds":["e1","e2","e3","e4","e5","e14","e10"]},"conditions":[{"text":"A worker who transports staff to and from the workplace outside working hours in an employer-provided vehicle receives instead a corrected mobility allowance per kilometre from the first kilometre (shown as the driver column of scale B); if travel time per trip exceeds 2 hours there are two drivers.","evidenceIds":["e6","e7","e8","e10"]}],"exceptions":[{"text":"Existing expense allowances that are at least equivalent remain in force. The sentence directly follows the drivers' corrected mobility allowance in the same paragraph; whether it preserves only existing equivalent allowances for those drivers or existing allowances in place of the mobility allowance generally is not settled by the text.","evidenceIds":["e9","e6"]},{"text":"The corrected allowance of a worker who drives colleagues is set per kilometre actually travelled 'from the first kilometre' (vanaf de eerste kilometer), while § 3 exempts the employer when the real total distance is less than 10 km a day. Scale B points to the allowance also being due to a driver below 10 km: it lists an amount at the driver's rate from 1 km (EUR 0.1076 in annex 2; EUR 0.1237 in annex 4, from 1 July 2009), while in annex 2 the weekly and the passenger amounts start only at 10 km. § 3 itself makes no express exception for drivers.","evidenceIds":["e7","e13","e10","e22","e23","e24"]}],"timing":[{"text":"Applied from 1 January 2009 to 31 December 2010, with rate changes on 1 July 2009.","evidenceIds":["e2","e11","e12"]},{"text":"Binding status: the royal decree of 20 September 2012 declaring the agreement generally binding was published in the Official Gazette of 16 October 2012. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the agreement's entry into force but can never reach back more than one year before its publication, so here not before 16 October 2011; under art. 33 the binding decree of a fixed-term agreement ceases to have effect when that term expires, here on 31 December 2010 (art. 35). On that wording the decree gave the agreement no general binding effect for 1 January 2009 to 31 December 2010. For that period the agreement bound, under art. 19 of the Act, the organisations that concluded it and the employers that are members of them (from its entry into force), and all workers of a bound employer.","evidenceIds":["e15","e16","e17","e18","e19","e20","e21"]}],"quantities":[{"text":"Train: EUR 0.0744/km, EUR 0.0818/km from 1 July 2009. Own means: EUR 0.0441/km (0-59 km) up to EUR 0.0618/km (260 km and more) from 1 January 2009; EUR 0.0485 to 0.0680 from 1 July 2009. Driver: EUR 0.1076/km, EUR 0.1237/km from 1 July 2009.","evidenceIds":["e2","e4","e5","e7"]}],"limitations":["Research package rq-3d1fe61a3d79dea409b63fa1cd7eaf0e (batch P1-041). Assigned passage(s): p-027d85355172236bd79669ab (art. 30 § 5).","Source: Official Gazette text (table of contents of 16 October 2012, Numac 2012012039) of the royal decree of 20 September 2012 declaring generally binding the PC 124 collective agreement of 13 October 2011 on working conditions 2009-2010 (registered 14 November 2011 under 106850/CO/124), reproduced as its annex. The decree is legislation; the annexed text is a sectoral collective agreement that the decree declares generally binding, although on the wording of arts. 32 and 33 of the Act of 5 December 1968 that declaration had no effect for the agreement's term (see the binding-status timing entry). Art. 1 § 2 and art. 35: the agreement regulates working conditions for 1 January 2009 to 31 December 2010, is concluded for a fixed term and replaces the agreements of 21 June 2007 and 14 May 2009. It expired on 31 December 2010 (repository status SUPERSEDED). The open-ended agreement of 13 October 2011 on working conditions from 1 January 2011, made binding by a royal decree of the same date, is archived as pc124-conditions-cao-2011-binding-2012-09-20-a and its equivalent provisions have separate propositions. This proposition is historical only and does not state current law.","Research package rq-03467fbd22bc688ce510bbbab990c83e (batch P1-041). p-1faa9c33028c2e0ef7d9d32d (annex 2 heading) is cited for the passenger and driver columns.","Intermediate distance bands (60-77, 78-103, 104-129, 130-155, 156-207, 208-259 km) were read but not all quoted. The 2011 equivalents are lk-fe18a541 and lk-aeab4141.","HTML Gazette text extracted per block; characters such as é and § are partly replaced by '�' in the extraction and quotes stop before them; OCR errors (for example 'ais' for 'als', 'nninimumlonen') are kept exactly.","For Flie: historical value only (wage, allowance or rule as applied in 2009-2010, for example when correcting old records); current rules come from later PC 124 agreements.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: the 10 km minimum is now quoted from § 3 (p-12d5efe218a700c3a7f6f7d9, e13), to which § 5 refers ('de minimumafstand bepaald in § 3, laatste lid'); in the archived text the 10 km sentence is the penultimate paragraph of § 3 and the last one is the train exception, so 'laatste lid' is read as referring to the 10 km threshold. Workers carried in an employer-provided vehicle (mobility allowance over the whole journey, § 2, e14) were added to the action. The reach of the saving clause for existing equivalent allowances is now stated as not settled by the text.","LR5 improvement 2026-12-11: added the binding-status timing entry (e15, e16, e17, e18, e19, e20, e21) and qualified 'made generally binding' in the source limitation. On the wording of arts. 32 and 33 of the Act of 5 December 1968 the binding decree, published on 16 October 2012, could take effect no earlier than 16 October 2011 and ceased with the fixed term on 31 December 2010, so it gave no general binding effect for 2009-2010; the agreement bound the signatory organisations and their members (art. 19). Whether it reached other PC 124 employers for 2009-2010, for example under art. 26 of the Act (individual clauses of an agreement concluded in a joint committee, applicable fifteen days after the Gazette notice of art. 25, a notice not archived here) or through the replaced agreements of 21 June 2007 and 14 May 2009 and their own binding decrees, was not analysed and stays unknown; do not rely on the decree for employers not otherwise bound (same reading as lk-f32cc4e9)."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-01-01","evidenceIds":["e12","e15","e16","e17","e18","e19","e20","e21"],"note":"Art. 35: the agreement takes effect on 1 January 2009. This is the start under the agreement itself, for those whom it binds under art. 19 of the Act of 5 December 1968. On the wording of arts. 32 and 33 of that Act the binding decree of 20 September 2012, published on 16 October 2012, had no effect within this term (see the binding-status timing entry)."},"applicationUntil":{"status":"KNOWN","value":"2011-01-01","evidenceIds":["e12"],"note":"Exclusive. Art. 35: the agreement ceases to have effect on 31 December 2010."},"verifiedOn":"2026-12-24"}}
```

## lk-19c1db3b-6189-4221-94b5-e61f5046f56e

- inputSha256: `8f8eb195c4c847fbf8da08f8ee218312f2d121e955452b73113b2c502ffc232d`
- dependencyDigests: `{}`
- passages: pc124-training-employment-cao-2021-12-16/p-da070d52527e8f0f112e3eb7 (context), pc124-training-employment-cao-2021-12-16/p-054a5e0c9242b579be43934f (cited), pc124-training-employment-cao-2021-12-16/p-cabef91df7cc445049761c0b (context), pc124-training-employment-cao-2021-12-16/p-dbc951de9dbd883139962086 (context), pc124-training-employment-cao-2021-12-16/p-24eb0f022bb574667f1d0703 (cited), pc124-cao-2023-06-26-training-employment/p-9e70c505d1ebf27a9aeb4366 (cited), pc124-cao-2023-06-26-training-employment/p-56375bf9e2c1c74657e012ea (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-d23c1f7b072a5a3b99b2cf34 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eb3a2d1677a64b7bcf231253 (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-b44c42ae752b8896aed383dc (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-a17050e697340b125590ae0d (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eac2f8ce51a973bfacd70aed (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-f1930fb10f29455c308e3452 (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-296626c037ed8c1874779e40 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-4871786a48bdade4c227f496 (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr/p-0bf86f4b71cd13b9acd83447 (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr/p-5a0fc4c9de80002889a0f837 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr/p-f382171b5dd06a4d658b1a6d (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr/p-0cec7e6ea5293a74fbfb2751 (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr/p-31ae32217acf978e6150811a (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr/p-841b83823a283ac2bbdc41f9 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context), pc124-training-employment-cao-2021-12-16/p-a39785f9b7637e4b03f8009e (context), pc124-training-employment-cao-2021-12-16/p-471f9886df5d2ccab04cbb5d (cited), pc124-training-employment-cao-2021-12-16/p-8cfdaa60b914490ed133fda5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-19c1db3b-6189-4221-94b5-e61f5046f56e","kind":"obligation","title":"PC 124 training CAO 2021 art. 41 (historical, 2021-2022, with art. 75 survival for mentor tracks concluded in that period): employer keeps the master-mentor at the same workplace as the worker and replaces a mentor absent for six continuous weeks (Dutch text) or more than six weeks (French text), informing Constructiv","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-054a5e0c9242b579be43934f","quote":"De werkgever ziet erop toe dat de"},{"id":"e2","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-054a5e0c9242b579be43934f","quote":"meester-mentor op dezelfde arbeidsplaats wordt"},{"id":"e3","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-054a5e0c9242b579be43934f","quote":"tewerkgesteld als de arbeider waarvoor hij instaat."},{"id":"e4","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-054a5e0c9242b579be43934f","quote":"De werkgever moet de meester-mentor die"},{"id":"e5","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-054a5e0c9242b579be43934f","quote":"gedurende een aaneengesloten periode van zes"},{"id":"e6","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-054a5e0c9242b579be43934f","quote":"weken afwezig is, vervangen en Constructiv erover"},{"id":"e7","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"op 1 september 2021 en eindigt op 31 december"},{"id":"e8","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-9e70c505d1ebf27a9aeb4366","quote":"Artikel 48, § 2 moet als volgt verbeterd wor-"},{"id":"e9","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-9e70c505d1ebf27a9aeb4366","quote":"riode van meer dan zes weken afwezig is"},{"id":"e10","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-d23c1f7b072a5a3b99b2cf34","quote":"Inhoudstafel van 30 januari 2023"},{"id":"e11","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"a) de als bijlage 1 overgenomen collectieve arbeidsovereenkomst van 16 december 2021"},{"id":"e12","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-a17050e697340b125590ae0d","quote":"(Overeenkomst geregistreerd op 8 maart 2022 onder het nummer 170940/CO/124)"},{"id":"e13","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"b) de als bijlage 2 overgenomen collectieve arbeidsovereenkomst van 12 mei 2022"},{"id":"e14","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-296626c037ed8c1874779e40","quote":"De werkgever moet de meester-mentor die gedurende een aaneengesloten periode van zes weken afwezig is, vervangen en Constructiv erover inlichten."},{"id":"e15","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr","passageId":"p-5a0fc4c9de80002889a0f837","quote":"(Convention enregistrée le 8 mars 2022 sous le numéro 170940/CO/124)"},{"id":"e16","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr","passageId":"p-31ae32217acf978e6150811a","quote":"L'employeur est tenu de remplacer le maître-mentor qui est absent de l'entreprise pendant une période continue de plus de six semaines et d'en informer Constructiv."},{"id":"e17","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"Ze behoudt echter haar uitwerking tijdens de"},{"id":"e18","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"op 1 september 2021 en eindigt op 31 december 1er septembre 2021 et prend fin le 31 décembre\n2022."},{"id":"e19","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e20","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan"},{"id":"e21","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e22","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"looptijd van de overeenkomsten die tijdens de in"},{"id":"e23","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"lid 1 vastgestelde geldigheidsperiode werden"},{"id":"e24","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"gesloten overeenkomstig de bepalingen van titel II"},{"id":"e25","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"en van hoofdstuk 5 van titellil."},{"id":"e26","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-471f9886df5d2ccab04cbb5d","quote":"toepassing voor een periode van 12 maanden die"},{"id":"e27","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-471f9886df5d2ccab04cbb5d","quote":"aanvangt bij de datum van het afsluiten van de"}],"actor":{"text":"PC 124 employer running a master-mentor track.","evidenceIds":["e1","e4"]},"action":{"text":"HISTORICAL rule (1 September 2021 - 31 December 2022, and under art. 75 for the duration of master-mentor agreements concluded in that period): Ensures that the master-mentor works at the same workplace as the worker in his charge, and replaces a master-mentor who is absent for a continuous period of six weeks (Dutch text; the French text reads more than six weeks, see timing) and informs Constructiv.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e17"]},"timing":[{"text":"Replacement duty triggered by a continuous absence of six weeks (Dutch text, deposited and Gazette); the French text, deposited and Gazette, reads more than six weeks. The registry's erratum to the 2023 successor agreement corrected the equivalent Dutch art. 48 § 2 to 'meer dan zes weken', matching the French. Agreement in force 1 September 2021 to 31 December 2022.","evidenceIds":["e5","e6","e7","e8","e9","e14","e16"]},{"text":"Generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023): art. 1 a) declares binding this agreement, reproduced as annex 1 (registered 8 March 2022 under 170940/CO/124); art. 1 b) declares binding the amending agreement of 12 May 2022 (174205/CO/124), reproduced as annex 2. The French Gazette text reproduces the same agreement as annex 1 with the same registration. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the agreement's entry into force but never more than one year before its publication, so the general binding effect runs from 30 January 2022, not from 1 September 2021; from 1 September 2021 to 29 January 2022 the agreement (and the amending agreement of 12 May 2022, retroactive to 1 September 2021) bound the signatory organisations and their member employers (art. 19).","evidenceIds":["e10","e11","e12","e13","e15","e19","e20","e21"]},{"text":"Art. 75, second paragraph: for master-mentor tracks concluded from 1 September 2021 to 31 December 2022 the agreement keeps its effect for the duration of the track, also after 31 December 2022.","evidenceIds":["e17","e22","e23","e24","e25"]}],"quantities":[{"text":"Six weeks of continuous absence (Dutch text) or more than six weeks of continuous absence (French text); both Gazette texts keep the difference, so the boundary is open.","evidenceIds":["e5","e6"]}],"limitations":["Research package rq-d708d598b8761c8a988612f635e0d84f. Passage p-054a5e0c9242b579be43934f (art. 41).","PC 124 collective agreement (CAO) of 16 December 2021 on the organisation of training and employment schemes (170940/CO/124); a sectoral collective agreement, not legislation. Art. 75 (p-24eb0f022bb574667f1d0703): concluded for a fixed term, in force 1 September 2021 and ending 31 December 2022, but it keeps its effects for the duration of agreements concluded during that period under Title II and Chapter 5 of Title III (the master-mentor annexes). From 1 January 2023 the subject is governed by the successor CAO of 26 June 2023 (181689/CO/124, archived as pc124-cao-2023-06-26-training-employment); no express repeal clause for the 2021 text was found in the 2023 text. The rule stated here is therefore historical (1 September 2021 to 31 December 2022, plus the survival of annexes concluded in that period).","Binding status: made generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023, numac 2022205126; archived as pc124-training-cao-2021-binding-royal-decree-2022-10-07), whose art. 1 declares binding this agreement as annex 1 and the amending agreement of 12 May 2022 (174205/CO/124) as annex 2; this confirms the date FOD WASO's agreement search gave. The amending agreement only replaces art. 37 (scope of the master-mentor track), in force 1 September 2021. A word-level comparison on 9 December 2026 of the Dutch annex 1 with the deposited Dutch text found editorial differences only ('Art.' for 'Artikel', 'collectieve arbeidsovereenkomst' for 'cao', amounts written as '700 EUR' or '10,00 EUR' for '€ 700' or '€ 10'), so the deposited-text quotes stand; the French Gazette text (archived as pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr) was read on 9 December 2026 for art. 41 only; it differs from the deposited French column editorially ('six semaines' for '6 semaines').","Language difference: the Dutch text says 'gedurende een aaneengesloten periode van zes weken afwezig', the French text 'pendant une période continue de plus de 6 semaines'. The threshold (six weeks or more than six weeks) is therefore ambiguous in this text; both readings are recorded. The registry's erratum printed on page 1 of the archived 2023 successor agreement (pc124-cao-2023-06-26-training-employment, 181689/CO/124) corrects the Dutch art. 48 § 2 of that agreement to 'meer dan zes weken', so the French reading was kept for the successor; whether the same applies to this 2021 text was not settled: both Gazette annexes of the royal decree of 7 October 2022 keep the difference (see the Gazette limitation below). Language difference in a historical text; documentation only.","Successor 2023 rule: existing proposition lk-980b24a1-2a8e-4202-8cee-cfe65f348610 (art. 48 of the CAO of 26 June 2023).","The archived PDF is a two-column Dutch/French text extracted line by line; quotes are fragments of the Dutch column on one extracted line and keep extraction errors exactly.","For Flie, planning could warn when a mentor and the mentored worker are planned on different sites, and absence records could show a mentor absent for more than six weeks (French reading; the Dutch reading is six weeks); the replacement and notice to Constructiv remain the employer's own steps.","Gazette annexes (evidence e14 and e16): annex 1 to the royal decree of 7 October 2022 reproduces the Dutch art. 41 with 'gedurende een aaneengesloten periode van zes weken', as in the deposited Dutch column, and the French annex 1 (pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr, passage p-31ae32217acf978e6150811a, read 9 December 2026) keeps 'pendant une période continue de plus de six semaines', as in the deposited French column. Both languages of the Official Gazette therefore keep the difference; the publication does not settle it. The French Gazette text writes 'maîtrementor' without a hyphen in the first sentence; quotes keep it. The difference stays documentation only (row 32 of Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d).","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Reading note: art. 41 holds two duties of the same employer (same workplace; replacement and notice after an absence). One article and one actor, so the record is kept as one historical proposition; if the successor art. 48 proposition (lk-980b24a1-2a8e-4202-8cee-cfe65f348610) is split, this record can follow.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-09-01","evidenceIds":["e18"],"note":"Art. 75: the agreement is in force from 1 September 2021. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"UNKNOWN","note":"The agreement ended on 31 December 2022, so no new track could be concluded under it from 1 January 2023. For tracks concluded before, the rule continued for their duration (see transitional); the source gives no single end date. Because a track lasts 12 months from the conclusion of the annex to the employment contract (art. 38 § 1), tracks concluded by 31 December 2022 ended by the end of December 2023 at the latest.","evidenceIds":["e26","e27"]},"verifiedOn":"2026-12-24","transitional":[{"text":"Art. 75, second paragraph: the agreement keeps its effect for the duration of the agreements concluded from 1 September 2021 to 31 December 2022 under Title II and chapter 5 of Title III (master-mentor tracks). This rule therefore continued after 31 December 2022 for such a track, for its duration (12 months from the annex, art. 38 para. 1).","evidenceIds":["e17","e22","e23","e24","e25"]}]}}
```

## lk-336aed9e-f962-4e2c-999a-349d58774457

- inputSha256: `1bc66f188c7025a63f6fa2ea9d9158bb010353c6fc3aac7e7ad87e8a2ff691c4`
- dependencyDigests: `{}`
- passages: pc124-training-employment-cao-2021-12-16/p-8cfdaa60b914490ed133fda5 (context), pc124-training-employment-cao-2021-12-16/p-7d04da4d86608d92cf6b479c (cited), pc124-training-employment-cao-2021-12-16/p-4142a0de03cd6a59fdde64a0 (cited), pc124-training-employment-cao-2021-12-16/p-da070d52527e8f0f112e3eb7 (cited), pc124-training-employment-cao-2021-12-16/p-054a5e0c9242b579be43934f (context), pc124-training-employment-cao-2021-12-16/p-dbc951de9dbd883139962086 (context), pc124-training-employment-cao-2021-12-16/p-24eb0f022bb574667f1d0703 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-d23c1f7b072a5a3b99b2cf34 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eb3a2d1677a64b7bcf231253 (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-b44c42ae752b8896aed383dc (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-a17050e697340b125590ae0d (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eac2f8ce51a973bfacd70aed (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-3f063159390d374f01cede65 (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-98a63e2446dcdc5d3c23560d (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-9d95da548d804d174a369613 (context), pc124-training-employment-cao-2021-12-16/p-a39785f9b7637e4b03f8009e (context), pc124-training-employment-cao-2021-12-16/p-471f9886df5d2ccab04cbb5d (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-336aed9e-f962-4e2c-999a-349d58774457","kind":"obligation","title":"PC 124 training CAO 2021 arts. 39-40 (historical, 2021-2022): master-mentor must be a qualified worker with 8 hours of Constructiv-recognised pedagogical training, a validation title or a teaching diploma, and must organise the worker's training","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-7d04da4d86608d92cf6b479c","quote":"begeleiding, de opvolging en de opleiding van de"},{"id":"e2","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-7d04da4d86608d92cf6b479c","quote":"arbeider van de onderneming die als meester-"},{"id":"e3","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-7d04da4d86608d92cf6b479c","quote":"De geschoolde arbeider moet een door Constructiv"},{"id":"e4","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-7d04da4d86608d92cf6b479c","quote":"erkende pedagogische opleiding van een minimale"},{"id":"e5","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-7d04da4d86608d92cf6b479c","quote":"duur van 8 uur hebben gevolgd of een"},{"id":"e6","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-7d04da4d86608d92cf6b479c","quote":"ervaringsbewijs of een pedagogisch diploma"},{"id":"e7","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-da070d52527e8f0f112e3eb7","quote":"De meester-mentor is verplicht alle"},{"id":"e8","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-da070d52527e8f0f112e3eb7","quote":"praktische en theoretische opleiding van de"},{"id":"e9","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-4142a0de03cd6a59fdde64a0","quote":"functie van meester-mentor op zich nemen ingeval:"},{"id":"e10","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"op 1 september 2021 en eindigt op 31 december"},{"id":"e11","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-d23c1f7b072a5a3b99b2cf34","quote":"Inhoudstafel van 30 januari 2023"},{"id":"e12","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"a) de als bijlage 1 overgenomen collectieve arbeidsovereenkomst van 16 december 2021"},{"id":"e13","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-a17050e697340b125590ae0d","quote":"(Overeenkomst geregistreerd op 8 maart 2022 onder het nummer 170940/CO/124)"},{"id":"e14","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"b) de als bijlage 2 overgenomen collectieve arbeidsovereenkomst van 12 mei 2022"},{"id":"e15","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e16","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan"},{"id":"e17","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e18","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-98a63e2446dcdc5d3c23560d","quote":"De verantwoordelijkheid voor de begeleiding, de opvolging en de opleiding van de arbeider wordt toevertrouw aan een geschoolde arbeider van de onderneming"},{"id":"e19","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"op 1 september 2021 en eindigt op 31 december 1er septembre 2021 et prend fin le 31 décembre\n2022."},{"id":"e20","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"Ze behoudt echter haar uitwerking tijdens de"},{"id":"e21","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"looptijd van de overeenkomsten die tijdens de in"},{"id":"e22","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"lid 1 vastgestelde geldigheidsperiode werden"},{"id":"e23","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"gesloten overeenkomstig de bepalingen van titel II"},{"id":"e24","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"en van hoofdstuk 5 van titellil."},{"id":"e25","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-471f9886df5d2ccab04cbb5d","quote":"toepassing voor een periode van 12 maanden die"},{"id":"e26","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-471f9886df5d2ccab04cbb5d","quote":"aanvangt bij de datum van het afsluiten van de"}],"actor":{"text":"The master-mentor: a qualified worker of the PC 124 company responsible for guiding, following up and training a worker in the master-mentor track.","evidenceIds":["e1","e2","e3","e18"]},"action":{"text":"HISTORICAL rule (1 September 2021 - 31 December 2022): The master-mentor must have followed a pedagogical training of at least 8 hours recognised by Constructiv, or hold an experience certificate (validation of competences) or a teaching diploma, and must take all initiatives needed for the practical and theoretical training of the worker in his charge.","evidenceIds":["e3","e4","e5","e6","e7","e8"]},"exceptions":[{"text":"The employer himself may act as master-mentor, if he meets the same conditions, where the company has no qualified worker meeting them or willing to take the role, or where the young worker is the company's first employee (art. 39 § 2, read from the original layout; the quote only shows the opening words).","evidenceIds":["e9"]}],"timing":[{"text":"Agreement in force 1 September 2021 to 31 December 2022 (art. 75).","evidenceIds":["e10"]},{"text":"Generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023): art. 1 a) declares binding this agreement, reproduced as annex 1 (registered 8 March 2022 under 170940/CO/124); art. 1 b) declares binding the amending agreement of 12 May 2022 (174205/CO/124), reproduced as annex 2. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the agreement's entry into force but never more than one year before its publication, so the general binding effect runs from 30 January 2022, not from 1 September 2021; from 1 September 2021 to 29 January 2022 the agreement (and the amending agreement of 12 May 2022, retroactive to 1 September 2021) bound the signatory organisations and their member employers (art. 19).","evidenceIds":["e11","e12","e13","e14","e15","e16","e17"]},{"text":"Art. 75, second paragraph: for master-mentor tracks concluded from 1 September 2021 to 31 December 2022 the agreement keeps its effect for the duration of the track, also after 31 December 2022.","evidenceIds":["e20","e21","e22","e23","e24"]}],"quantities":[{"text":"Pedagogical training of at least 8 hours.","evidenceIds":["e5"]}],"limitations":["Research package rq-d708d598b8761c8a988612f635e0d84f. Assigned passages p-7d04da4d86608d92cf6b479c (art. 39 § 1) and p-da070d52527e8f0f112e3eb7 (art. 40). Art. 39 § 2 (p-4142a0de03cd6a59fdde64a0) is context outside the package; its list of cases was read in pdftotext -layout output of the original PDF.","PC 124 collective agreement (CAO) of 16 December 2021 on the organisation of training and employment schemes (170940/CO/124); a sectoral collective agreement, not legislation. Art. 75 (p-24eb0f022bb574667f1d0703): concluded for a fixed term, in force 1 September 2021 and ending 31 December 2022, but it keeps its effects for the duration of agreements concluded during that period under Title II and Chapter 5 of Title III (the master-mentor annexes). From 1 January 2023 the subject is governed by the successor CAO of 26 June 2023 (181689/CO/124, archived as pc124-cao-2023-06-26-training-employment); no express repeal clause for the 2021 text was found in the 2023 text. The rule stated here is therefore historical (1 September 2021 to 31 December 2022, plus the survival of annexes concluded in that period).","Binding status: made generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023, numac 2022205126; archived as pc124-training-cao-2021-binding-royal-decree-2022-10-07), whose art. 1 declares binding this agreement as annex 1 and the amending agreement of 12 May 2022 (174205/CO/124) as annex 2; this confirms the date FOD WASO's agreement search gave. The amending agreement only replaces art. 37 (scope of the master-mentor track), in force 1 September 2021. A word-level comparison on 9 December 2026 of the Dutch annex 1 with the deposited Dutch text found editorial differences only ('Art.' for 'Artikel', 'collectieve arbeidsovereenkomst' for 'cao', amounts written as '700 EUR' or '10,00 EUR' for '€ 700' or '€ 10'), so the deposited-text quotes stand; the French Gazette text (pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr, Moniteur belge of 30 January 2023, numac 2022205126) was read on 2026-12-11 and agrees with the Dutch annex on arts. 39 § 1 and 40.","Extraction caveat: one line of art. 39 § 1 is garbled in the extraction (PDF page 15, line 56); the requirement that the mentor be a qualified worker ('geschoolde arbeider') is read from the following lines and the pdftotext layout output. The Gazette texts resolve it: the Dutch annex 1 of the binding royal decree reads 'wordt toevertrouw aan een geschoolde arbeider van de onderneming' (p-98a63e2446dcdc5d3c23560d, e18) and the French text 'est confiée à un ouvrier qualifié de l'entreprise' (p-b5037c94dde0c227edba13c9 of the French source, not quoted because the extraction damages the accented letters).","Successor 2023 rules: existing propositions lk-c31dec2d-91cf-478a-9747-2b3d679f0e55 (art. 47) and lk-980b24a1-2a8e-4202-8cee-cfe65f348610 (art. 48) of the CAO of 26 June 2023.","The archived PDF is a two-column Dutch/French text extracted line by line; quotes are fragments of the Dutch column on one extracted line and keep extraction errors exactly.","For Flie, a mentor's qualification (8-hour course, validation title or diploma) is a training record that could be stored with the worker; Flie should not decide eligibility.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: the binding-status timing entry now applies art. 32 of the Act of 5 December 1968 (e15, e16, e17): the decree published on 30 January 2023 makes the agreement generally binding from 30 January 2022, not from 1 September 2021; before that date it bound the signatory organisations and their members (art. 19), and whether it bound other PC 124 employers in that period (for example under art. 26 of the Act) is not established. Under art. 33 the binding decree of a fixed-term agreement ceases to have effect when its term expires (31 December 2022); whether the general binding effect covers annexes surviving under art. 75 after that date is not settled by the texts read and stays unknown. The stale note that the French Gazette text could not be read was replaced: it is archived and was read; art. 39 § 1 is now also quoted from the Dutch Gazette annex (e18), which resolves the garbled line."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-09-01","evidenceIds":["e19"],"note":"Art. 75: the agreement is in force from 1 September 2021. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"UNKNOWN","note":"The agreement ended on 31 December 2022, so no new track could be concluded under it from 1 January 2023. For tracks concluded before, the rule continued for their duration (see transitional); the source gives no single end date. Because a track lasts 12 months from the conclusion of the annex to the employment contract (art. 38 § 1), tracks concluded by 31 December 2022 ended by the end of December 2023 at the latest.","evidenceIds":["e25","e26"]},"verifiedOn":"2026-12-24","transitional":[{"text":"Art. 75, second paragraph: the agreement keeps its effect for the duration of the agreements concluded from 1 September 2021 to 31 December 2022 under Title II and chapter 5 of Title III (master-mentor tracks). This rule therefore continued after 31 December 2022 for such a track, for its duration (12 months from the annex, art. 38 para. 1).","evidenceIds":["e20","e21","e22","e23","e24"]}]}}
```

## lk-51c6054a-1ade-4048-b70d-b61128cc1b66

- inputSha256: `f059c63d042b52d31deec62f185d727ea684e1532fc271a1764c8eef9a57e0ef`
- dependencyDigests: `{}`
- passages: pc124-training-employment-cao-2021-12-16/p-07d30d3877be51d2c053ee34 (context), pc124-training-employment-cao-2021-12-16/p-a39785f9b7637e4b03f8009e (cited), pc124-training-employment-cao-2021-12-16/p-471f9886df5d2ccab04cbb5d (cited), pc124-training-employment-cao-2021-12-16/p-8cfdaa60b914490ed133fda5 (cited), pc124-training-employment-cao-2021-12-16/p-7d04da4d86608d92cf6b479c (context), pc124-training-employment-cao-2021-12-16/p-dbc951de9dbd883139962086 (context), pc124-training-employment-cao-2021-12-16/p-24eb0f022bb574667f1d0703 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-d23c1f7b072a5a3b99b2cf34 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eb3a2d1677a64b7bcf231253 (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-b44c42ae752b8896aed383dc (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-a17050e697340b125590ae0d (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eac2f8ce51a973bfacd70aed (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-4dd1950edb2ecf2a1ca7dbe3 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-1e267c82eba7f15ff45852ea (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-39af250876e80decda994766 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-76a41a3a7130d26b0509b0a1 (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-837a39978a7c5635efc4e7da (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context), pc124-training-employment-cao-2021-12-16/p-dcd28753feee47b36bf29cc4 (context), pc124-training-employment-cao-2021-12-16/p-16097ccd07911e2f09efefd0 (cited), pc124-training-employment-cao-2021-12-16/p-f6266986032ed9b460f95ccf (context)

```json
{"schemaVersion":"1.2.0","id":"lk-51c6054a-1ade-4048-b70d-b61128cc1b66","kind":"definition","title":"PC 124 training CAO 2021 arts. 37-38 (historical, 2021-2022): master-mentor track applies by agreement to workers who join, change or develop their trade (the full-time open-ended contract condition was struck retroactively from 1 September 2021 by the binding amending CAO of 12 May 2022), runs 12 months and needs at least 80 hours of in-company training","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-a39785f9b7637e4b03f8009e","quote":"instemming van de partijen, van toepassing op de"},{"id":"e2","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-a39785f9b7637e4b03f8009e","quote":"die bij het bedrijf komen werken of die, op verzoek"},{"id":"e3","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-a39785f9b7637e4b03f8009e","quote":"van de werkgever, van beroep veranderen of van"},{"id":"e4","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-a39785f9b7637e4b03f8009e","quote":"beroep. Deze arbeiders moeten met een voltijdse"},{"id":"e5","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-a39785f9b7637e4b03f8009e","quote":"arbeidsovereenkomst voor onbepaalde duur"},{"id":"e6","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-471f9886df5d2ccab04cbb5d","quote":"toepassing voor een periode van 12 maanden die"},{"id":"e7","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-471f9886df5d2ccab04cbb5d","quote":"aanvangt bij de datum van het afsluiten van de"},{"id":"e8","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-8cfdaa60b914490ed133fda5","quote":"opleidingsuren in de onderneming bepaald in het"},{"id":"e9","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-8cfdaa60b914490ed133fda5","quote":"aantal moet een minimum van 80 uur bereiken over"},{"id":"e10","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-8cfdaa60b914490ed133fda5","quote":"gegeven door een meester-mentor in het kader van"},{"id":"e11","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"op 1 september 2021 en eindigt op 31 december"},{"id":"e12","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-d23c1f7b072a5a3b99b2cf34","quote":"Inhoudstafel van 30 januari 2023"},{"id":"e13","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"a) de als bijlage 1 overgenomen collectieve arbeidsovereenkomst van 16 december 2021"},{"id":"e14","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-a17050e697340b125590ae0d","quote":"(Overeenkomst geregistreerd op 8 maart 2022 onder het nummer 170940/CO/124)"},{"id":"e15","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"b) de als bijlage 2 overgenomen collectieve arbeidsovereenkomst van 12 mei 2022"},{"id":"e16","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-1e267c82eba7f15ff45852ea","quote":"Art. 3. Artikel 37 van de collectieve arbeidsovereenkomst van 16 december 2021 wordt vervangen door de volgende bepaling :"},{"id":"e17","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-1e267c82eba7f15ff45852ea","quote":"op de arbeiders die bij het bedrijf komen werken of die, op verzoek van de werkgever, van beroep veranderen of van wie het beroep evolueert of die wensen door te groeien naar een betere beheersing van hun beroep.\"."},{"id":"e18","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-39af250876e80decda994766","quote":"Art. 4. Deze collectieve arbeidsovereenkomst wordt gesloten voor bepaalde duur, treedt in werking op 1 september 2021 en eindigt op 31 december 2022."},{"id":"e19","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-4dd1950edb2ecf2a1ca7dbe3","quote":"(registratienummer : 170940/CO/124) te wijzigen."},{"id":"e20","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e21","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan"},{"id":"e22","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e23","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-16097ccd07911e2f09efefd0","quote":"minimaal4 uur en maximaal140 uur."},{"id":"e24","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"op 1 september 2021 en eindigt op 31 december 1er septembre 2021 et prend fin le 31 décembre\n2022."},{"id":"e25","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"Ze behoudt echter haar uitwerking tijdens de"},{"id":"e26","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"looptijd van de overeenkomsten die tijdens de in"},{"id":"e27","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"lid 1 vastgestelde geldigheidsperiode werden"},{"id":"e28","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"gesloten overeenkomstig de bepalingen van titel II"},{"id":"e29","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"en van hoofdstuk 5 van titellil."}],"actor":{"text":"PC 124 employers and workers who join the company, change trade at the employer's request, whose trade evolves, or who want to grow towards better mastery of their trade.","evidenceIds":["e2","e3"]},"action":{"text":"HISTORICAL rule (1 September 2021 - 31 December 2022): The in-company training track with a master-mentor applies to them with the agreement of the parties; the track runs for 12 months from the date the annex to the employment contract is concluded, and the training programme sets the number of in-company training hours, which must reach at least 80 hours over those 12 months when the training is given by a master-mentor.","evidenceIds":["e1","e6","e7","e8","e9","e10"]},"conditions":[{"text":"Participation requires the agreement of the parties.","evidenceIds":["e1"]}],"exceptions":[{"text":"As deposited (and as reproduced in annex 1 of the binding royal decree), art. 37 ended with the requirement that these workers be employed under a full-time employment contract of indefinite duration. The amending agreement of 12 May 2022 (174205/CO/124, annex 2 of the same royal decree) replaced art. 37 by a text without that sentence, in force from 1 September 2021, the start of the 2021 agreement; read together, the track had no contract-type condition in the binding text for the whole 2021-2022 period.","evidenceIds":["e4","e5","e16","e17","e18","e19"]}],"timing":[{"text":"12 months from the conclusion of the annex (art. 42); agreement in force 1 September 2021 to 31 December 2022, with annexes concluded in that period surviving (art. 75).","evidenceIds":["e6","e7","e11"]},{"text":"Generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023): art. 1 a) declares binding this agreement, reproduced as annex 1 (registered 8 March 2022 under 170940/CO/124); art. 1 b) declares binding the amending agreement of 12 May 2022 (174205/CO/124), reproduced as annex 2. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the agreement's entry into force but never more than one year before its publication, so the general binding effect runs from 30 January 2022, not from 1 September 2021; from 1 September 2021 to 29 January 2022 the agreement (and the amending agreement of 12 May 2022, retroactive to 1 September 2021) bound the signatory organisations and their member employers (art. 19).","evidenceIds":["e12","e13","e14","e15","e20","e21","e22"]},{"text":"Art. 75, second paragraph: for master-mentor tracks concluded from 1 September 2021 to 31 December 2022 the agreement keeps its effect for the duration of the track, also after 31 December 2022.","evidenceIds":["e25","e26","e27","e28","e29"]}],"quantities":[{"text":"Track of 12 months; at least 80 hours of in-company training given by a master-mentor, by derogation from art. 20 § 2 (each programme in the company training plan lasts at least 4 and at most 140 hours).","evidenceIds":["e6","e9","e23"]}],"limitations":["Research package rq-d708d598b8761c8a988612f635e0d84f. Assigned passages p-a39785f9b7637e4b03f8009e (art. 37) and p-8cfdaa60b914490ed133fda5 (art. 38 § 2); art. 38 § 1 (p-471f9886df5d2ccab04cbb5d) is context outside the package. Art. 38 § 2 derogates from art. 20 § 2 (p-16097ccd07911e2f09efefd0, quoted in e23): each programme in the company training plan lasts at least 4 and at most 140 hours; for the master-mentor track the training programme sets the in-company hours instead, with at least 80 hours over the 12 months.","PC 124 collective agreement (CAO) of 16 December 2021 on the organisation of training and employment schemes (170940/CO/124); a sectoral collective agreement, not legislation. Art. 75 (p-24eb0f022bb574667f1d0703): concluded for a fixed term, in force 1 September 2021 and ending 31 December 2022, but it keeps its effects for the duration of agreements concluded during that period under Title II and Chapter 5 of Title III (the master-mentor annexes). From 1 January 2023 the subject is governed by the successor CAO of 26 June 2023 (181689/CO/124, archived as pc124-cao-2023-06-26-training-employment); no express repeal clause for the 2021 text was found in the 2023 text. The rule stated here is therefore historical (1 September 2021 to 31 December 2022, plus the survival of annexes concluded in that period).","Binding status: made generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023, numac 2022205126; archived as pc124-training-cao-2021-binding-royal-decree-2022-10-07), whose art. 1 declares binding this agreement as annex 1 and the amending agreement of 12 May 2022 (174205/CO/124) as annex 2; this confirms the date FOD WASO's agreement search gave. The amending agreement only replaces art. 37 (scope of the master-mentor track), in force 1 September 2021. A word-level comparison on 9 December 2026 of the Dutch annex 1 with the deposited Dutch text found editorial differences only ('Art.' for 'Artikel', 'collectieve arbeidsovereenkomst' for 'cao', amounts written as '700 EUR' or '10,00 EUR' for '€ 700' or '€ 10'), so the deposited-text quotes stand; the French Gazette text (pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr, Moniteur belge of 30 January 2023, numac 2022205126) was read on 2026-12-11 and agrees with the Dutch annex on arts. 37, 38 and 20 § 2 and the replacement art. 37 of annex 2.","Successor 2023 rule: existing proposition lk-09753673-97e8-42d0-9b61-b2e2c6b43fb3 (art. 46 of the CAO of 26 June 2023: 12 months, at least 80 hours); the 2023 scope article for the track was not compared here.","The archived PDF is a two-column Dutch/French text extracted line by line; quotes are fragments of the Dutch column on one extracted line and keep extraction errors exactly.","For Flie, a mentor track is a training status attached to a worker; under the replaced art. 37 it is not limited to full-time open-ended contracts; in-company training hours would be tracked against the 80-hour minimum.","Correction of 9 December 2026: this proposition previously stated the full-time open-ended contract as a condition, from the deposited text; the binding royal decree of 7 October 2022 (pc124-training-cao-2021-binding-royal-decree-2022-10-07) also declares binding the amending agreement of 12 May 2022 that replaced art. 37 retroactively without it. Whether the 2023 successor (lk-09753673) keeps or drops the condition was not compared.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: the binding-status timing entry now applies art. 32 of the Act of 5 December 1968 (e20, e21, e22): the decree published on 30 January 2023 makes the agreement generally binding from 30 January 2022, not from 1 September 2021; before that date it bound the signatory organisations and their members (art. 19), and whether it bound other PC 124 employers in that period (for example under art. 26 of the Act) is not established. Under art. 33 the binding decree of a fixed-term agreement ceases to have effect when its term expires (31 December 2022); whether the general binding effect covers annexes surviving under art. 75 after that date is not settled by the texts read and stays unknown. The stale note that the French Gazette text could not be read was replaced: it is archived and was read; art. 20 § 2, from which art. 38 § 2 derogates, is now stated and quoted (e23)."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-09-01","evidenceIds":["e24"],"note":"Art. 75: the agreement is in force from 1 September 2021. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"UNKNOWN","note":"The agreement ended on 31 December 2022, so no new track could be concluded under it from 1 January 2023. For tracks concluded before, the rule continued for their duration (see transitional); the source gives no single end date. Because a track lasts 12 months from the conclusion of the annex to the employment contract (art. 38 § 1), tracks concluded by 31 December 2022 ended by the end of December 2023 at the latest.","evidenceIds":["e6","e7"]},"verifiedOn":"2026-12-24","transitional":[{"text":"Art. 75, second paragraph: the agreement keeps its effect for the duration of the agreements concluded from 1 September 2021 to 31 December 2022 under Title II and chapter 5 of Title III (master-mentor tracks). This rule therefore continued after 31 December 2022 for such a track, for its duration (12 months from the annex, art. 38 para. 1).","evidenceIds":["e25","e26","e27","e28","e29"]}]}}
```

## lk-33c517bf-b7f5-48bc-90d9-55b274939d26

- inputSha256: `37e5f2674a80f95ff80030f824bd0613d901ec2b2cba98ad235e0de4ee306677`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-e3c10cc98e4a645217a341a4 (context), flemish-vlarem-ii-1995/p-54ff44ac08f26944db24fb6e (cited), flemish-vlarem-ii-1995/p-4f8b3198ac9d0c083b26ed41 (cited), flemish-vlarem-ii-1995/p-ff39ed8846f1a9ed094d5f6e (context), flemish-vlarem-ii-1995/p-a2300d3a73ff4ef366d18961 (context), flemish-vlarem-ii-1995/p-a4f55eb337eb0996be2c044a (cited), flemish-vlarem-ii-1995/p-58194de3c671807a6bd4c83c (context), flemish-vlarem-ii-1995/p-0f774482b41e248fe316019b (context), flemish-vlarem-ii-1995/p-28bbdbf39532d9e4451d2714 (cited), flemish-vlarem-ii-1995/p-c2725fe15e6d8116eaf96dcb (context), flemish-vlarem-ii-1995/p-76d913b130a59cad16b0a94c (context), flemish-vlarem-ii-1995/p-9f032c885f5f4c0eaf3a4c3f (cited), flemish-vlarem-ii-1995/p-9ed01e47fe7b27bb9dc23111 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-33c517bf-b7f5-48bc-90d9-55b274939d26","kind":"obligation","title":"VLAREM II annex 5.17.7, point 1 (systems to prevent overfilling built from 1 January 2025, version from 1 January 2025): the overfill system is an emergency system that limits human error and may not be a means to reach maximum filling; the systems must be designed and tuned so that the working of the installation can be checked before filling starts; an overfill system and a level measurement are two separate, independent systems; the 95 % acoustic-warning and 98 % automatic shut-off settings that the annex describes are set by the referring articles (for example art. 5.6.1.1.10, 4°, and art. 6.5.1.3, 1°, with alarm-whistle transitions until 31 December 2027 and 31 December 2035)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-54ff44ac08f26944db24fb6e","versionStart":"2025-01-01","quote":"BIJLAGE 5.17.7. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4f8b3198ac9d0c083b26ed41","versionStart":"2025-01-01","quote":"Er wordt benadrukt dat het systeem tegen overvulling een noodsysteem is dat menselijke fouten beperkt. Het systeem tegen overvulling mag geen systeem zijn om maximale vulling van de houder te verkrijgen. Bijgevolg zal bij een correcte vuloperatie het systeem tegen overvulling niet geactiveerd worden."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4f8b3198ac9d0c083b26ed41","versionStart":"2025-01-01","quote":"De bovenvermelde systemen moeten zodanig ontworpen en afgestemd worden dat een controle van de goede werking van de installatie mogelijk is vóór het starten van de vuloperatie."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4f8b3198ac9d0c083b26ed41","versionStart":"2025-01-01","quote":"Om overvulling te voorkomen, voorziet de reglementering in de plaatsing van een systeem tegen overvulling dat ingesteld moet worden op maximaal 95% van het nominale waterinhoudsvermogen als het gaat om een waarschuwingssysteem dat een akoestisch signaal geeft, of op maximaal 98% van het nominale waterinhoudsvermogen als het gaat om een beveiligingssysteem dat automatisch de vloeistoftoevoer zal afsluiten, als de houder de maximale vullingsgraad bereikt heeft."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4f8b3198ac9d0c083b26ed41","versionStart":"2025-01-01","quote":"Een systeem tegen overvulling en een peilmeting zijn twee aparte, van elkaar onafhankelijke systemen."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f55eb337eb0996be2c044a","versionStart":"2025-01-01","quote":"4° om overvulling te voorkomen, wordt bij de vaste houders in een van de volgende systemen tegen overvulling voorzien conform bijlage 5.17.7, die bij dit besluit is gevoegd:"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f55eb337eb0996be2c044a","versionStart":"2025-01-01","quote":"a) een overvulwaarschuwingssysteem met een akoestisch signaal dat verwittigt zodra de te vullen houder voor 95% is gevuld, en dat hoorbaar is voor de leverancier. Het voormelde systeem kan mechanisch of elektronisch zijn. Een houder die is geplaatst voor 1 januari 2025, met alleen een alarmfluit als waarschuwingssysteem is maar afdoende tot en met 31 december 2027 om te voldoen aan deze bepaling;"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f55eb337eb0996be2c044a","versionStart":"2025-01-01","quote":"b) een overvulbeveiligingssysteem waarbij de vloeistoftoevoer automatisch wordt afgesloten zodra de te vullen houder voor maximaal 98% is gevuld."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-28bbdbf39532d9e4451d2714","versionStart":"2025-01-01","quote":"1° een van de volgende systemen conform bijlage 5.17.7:"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-28bbdbf39532d9e4451d2714","versionStart":"2025-01-01","quote":"Een houder die geplaatst is voor 1 januari 2025, met alleen een alarmfluit als waarschuwingssysteem is maar afdoende tot en met 31 december 2035;"},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f55eb337eb0996be2c044a","versionStart":"2025-01-01","quote":"ART. 5.6.1.1.10. (vanaf 2025-01-01)"},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-28bbdbf39532d9e4451d2714","versionStart":"2025-01-01","quote":"ART. 6.5.1.3. (vanaf 2025-01-01)"},{"id":"e14","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9f032c885f5f4c0eaf3a4c3f","versionStart":"2025-01-01","quote":"Deze bijlage is van toepassing op systemen om overvulling te voorkomen, die gebouwd zijn vanaf 1 januari 2025."},{"id":"e15","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9f032c885f5f4c0eaf3a4c3f","versionStart":"2025-01-01","quote":"Behoudens andersluidende bepalingen voldoen systemen om overvulling te voorkomen die vóór 1 januari 2025 gebouwd zijn, aan de bepalingen van bijlage 5.17.7, zoals van toepassing vóór 1 januari 2025."}],"actor":{"text":"The annex names no actor; the design rules address whoever designs, builds and tunes the overfill system, and the referring articles require the tank to be fitted with such a system.","evidenceIds":["e3","e6","e9"]},"action":{"text":"The systems against overfilling are designed and tuned so that a check of the working of the installation is possible before filling starts; an overfill system and a level measurement are kept as two separate, independent systems.","evidenceIds":["e3","e5"]},"conditions":[{"text":"The overfill system is an emergency system limiting human error and must not be a system to reach maximum filling; in a correct filling it is not activated.","evidenceIds":["e2"]},{"text":"The annex describes the settings as what 'de reglementering' provides: at most 95 % of the nominal water capacity for an acoustic warning system or at most 98 % for an automatic shut-off system.","evidenceIds":["e4"]},{"text":"Art. 5.6.1.1.10, 4° (rubric 6.4 flammable liquids): an overfill warning system with an acoustic signal at 95 %, audible to the supplier, or an overfill protection system shutting off supply automatically at no more than 98 %.","evidenceIds":["e6","e7","e8"]},{"text":"Art. 6.5.1.3, 1° (chapter 6.5 private heating-oil tanks): the tank is fitted with one of the systems conforming to annex 5.17.7.","evidenceIds":["e9"]},{"text":"The annex applies to systems to prevent overfilling that were built from 1 January 2025 (annex 5.17.7, point 2.6).","evidenceIds":["e14"]}],"exceptions":[{"text":"Art. 5.6.1.1.10, 4°, a): a tank placed before 1 January 2025 with only an alarm whistle as warning system suffices until 31 December 2027.","evidenceIds":["e7"]},{"text":"Art. 6.5.1.3, 1°, a): a tank placed before 1 January 2025 with only an alarm whistle as warning system suffices until 31 December 2035.","evidenceIds":["e10"]},{"text":"Systems built before 1 January 2025 meet annex 5.17.7 as it applied before that date, unless provided otherwise (point 2.6).","evidenceIds":["e15"]}],"timing":[{"text":"Annex and articles in their versions from 1 January 2025; alarm-whistle transitions until 31 December 2027 (art. 5.6.1.1.10) and 31 December 2035 (art. 6.5.1.3).","evidenceIds":["e1","e7","e10"]}],"quantities":[{"text":"95 % (acoustic warning) and 98 % (automatic shut-off) of the nominal water capacity.","evidenceIds":["e4","e7","e8"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995, SHA-256 1acee144…), annex 5.17.7 in the version 'vanaf 2025-01-01', the only version in that copy. The later dated Codex copy flemish-vlarem-ii-1995-codex-2026-12-13 (versions in force on 13 December 2026) lists the same single version of annex 5.17.7, word for word identical, with no later or future version; force rests on the Codex consolidation, and the Official Gazette texts of the amending decrees were not read. Arts. 5.6.1.1.10 and 6.5.1.3 are quoted in their versions from 1 January 2025; the dated copy of 13 December 2026 lists the same single versions.","The annex applies through the articles that refer to it, for example art. 5.6.1.1.10, 4° (rubric 6.4 flammable liquids) and art. 6.5.1.3, 1° (private heating-oil tanks of chapter 6.5), both quoted here as context; other referring articles (for example art. 5.17.4.1.16 for dangerous liquids) were not re-read for this record.","Extraction anomaly: the annex text is mechanically labelled 'Art. 6.5.7.2' in the passage index because it follows that article; the annex heading in the text ('BIJLAGE 5.17.7. (vanaf 2025-01-01)') shows the real location.","Other referring articles (for example art. 5.17.4.1.16 for dangerous liquids) may carry their own settings and transitions; they were not re-read for this record. Much of the annex addresses system builders and the experts who inspect them.","The yearly test and the determination before filling are separate successors, lk-27646243-d5eb-4155-8b0f-4cd90d9c5791 and lk-9c90e34e-76a2-4cab-befa-2a3105314825.","The text of annex 5.17.7 as it applied before 1 January 2025 is not archived and was not read; whether it held the same rule for older systems is unknown.","Split from the compound record lk-6d01c539-7f20-4888-a7bf-45c678918023, which joined rules of annex 5.17.7, point 1, with different addressees and triggers (yearly test, determination before each filling, design of the systems); this record states the design and setting rules of the systems, with the settings bound to the referring articles.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-6d01c539-7f20-4888-a7bf-45c678918023","evidenceIds":["e3","e5"],"note":"Atomic successor: annex 5.17.7, point 1, design of the overfill and level-measuring systems, settings bound to the referring articles."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e12","e13","e1","e14"],"note":"Start of the version printed in the Codex Vlaanderen text: the date in the heading of the quoted annex 5.17.7, the same as that of the quoted Art. 5.6.1.1.10 and Art. 6.5.1.3. It applies to systems built from that date; an earlier version may have applied before it."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### wellbeing-at-work-code-2017 p-8fc75fa7d5dc05c62a81cd76 (context by lk-d1c20cca-d45d-4cc8-b033-70ddff1205a8)

```text
Art. IV.2-1.De werkgever neemt de nodige maatregelen om ervoor te zorgen dat de arbeidsmiddelen die in de onderneming of in de inrichting ter beschikking van de werknemers worden gesteld, geschikt zijn voor het uit te voeren werk of daartoe behoorlijk zijn aangepast, zodat [1 het welzijn]1 van de werknemers tijdens het gebruik van deze arbeidsmiddelen kunnen worden gewaarborgd.
Bij de keuze van de arbeidsmiddelen die hij overweegt te gebruiken, houdt de werkgever rekening met de arbeidsomstandigheden en de specifieke kenmerken van de arbeid en met de in de onderneming of inrichting, met name op de werkpost, bestaande risico's voor [1 het welzijn]1 van de werknemers en, in voorkomend geval, de risico's die daaraan zouden kunnen worden toegevoegd door het gebruik van de desbetreffende arbeidsmiddelen.
Wanneer het niet mogelijk is [1 het welzijn]1 van de werknemers aldus volledig te waarborgen bij het gebruik van arbeidsmiddelen, treft de werkgever passende maatregelen om de risico's tot een minimum te beperken.
----------
(1)<KB 2024-05-12/20, art. 103, 029; Inwerkingtreding : 20-06-2024>
```

### wellbeing-at-work-code-2017 p-685153e1a2e4d346c18054c9 (cited by lk-d1c20cca-d45d-4cc8-b033-70ddff1205a8)

```text
Art. IV.2-2. De werkpost en de houding van de werknemers bij het gebruik van arbeidsmiddelen, alsmede de ergonomische beginselen, moeten door de werkgever ten volle in aanmerking worden genomen bij de toepassing van de algemene minimumvoorschriften van bijlage IV.2-2 en de specifieke minimumvoorschriften van titel 3, hoofdstuk I en titel 4, hoofdstuk I van dit boek.
```

### wellbeing-at-work-code-2017 p-eb16a5aee552931c947e086b (context by lk-d1c20cca-d45d-4cc8-b033-70ddff1205a8)

```text
Art. IV.2-3.De werkgever treft de nodige maatregelen opdat de arbeidsmiddelen worden opgesteld, gebruikt en, in voorkomend geval, gemonteerd en gedemonteerd, in overeenstemming met de bepalingen van bijlage IV.2-1.
Wanneer het gebruik van een arbeidsmiddel een specifiek gevaar voor [1 het welzijn]1 van de werknemers kan opleveren, neemt de werkgever de nodige maatregelen om ervoor te zorgen dat :
1� het gebruik van het arbeidsmiddel voorbehouden blijft aan de werknemers die met het gebruik belast zijn;
2� de betrokken werknemers in geval van herstelling, het ombouwen, het in goede staat houden of het onderhoud daartoe een specifieke bekwaamheid bezitten.
----------
(1)<KB 2024-05-12/20, art. 103, 029; Inwerkingtreding : 20-06-2024>
```

### wellbeing-at-work-code-2017 p-e752788d2b1b42b4c9b44620 (context by lk-d1c20cca-d45d-4cc8-b033-70ddff1205a8)

```text
Art. IV.2-11. De documenten en attesten bedoeld in de artikelen IV.2-6, IV.2-7, IV.2-8, IV.2-9 en IV.2-10 worden ter beschikking gehouden van de met het toezicht belaste ambtenaren en medegedeeld aan het Comit�.
```

### wellbeing-at-work-code-2017 p-9e4c19e5733ef047dccdbf49 (cited by lk-d1c20cca-d45d-4cc8-b033-70ddff1205a8)

```text
Art. IV.2-12. Onverminderd de bepalingen van artikel IV.2-1, moeten de arbeidsmiddelen die ter beschikking van de werknemers zijn gesteld in de onderneming of inrichting, voldoen aan de bepalingen van de besluiten genomen in uitvoering van de communautaire richtlijnen die op deze arbeidsmiddelen van toepassing zijn.
Voor zover de bepalingen bedoeld in het eerste lid niet of slechts ten dele van toepassing zijn moeten de arbeidsmiddelen die ter beschikking van de werknemers zijn gesteld in de onderneming of inrichting voldoen aan de algemene minimumvoorschriften bedoeld in de bijlage IV.2-2, aan de bepalingen van het ARAB die er op van toepassing zijn en aan de specifieke minimumvoorschriften die er op van toepassing zijn bedoeld in titel 3, hoofdstuk I en titel 4, hoofdstuk I van dit boek.
```

### wellbeing-at-work-code-2017 p-598c73bea55d29eda00e9247 (context by lk-d1c20cca-d45d-4cc8-b033-70ddff1205a8)

```text
Art. IV.2-13. De werkgever neemt de nodige maatregelen om ervoor te zorgen dat de arbeidsmiddelen door een adequaat onderhoud in zodanige staat worden gehouden dat zij tijdens de gehele gebruiksduur voldoen aan de toepasselijke bepalingen.
```

### wellbeing-at-work-code-2017 p-15db2b915912afec182e4de0 (context by lk-d1c20cca-d45d-4cc8-b033-70ddff1205a8)

```text
Art. NIV.2-1. BIJLAGE IV.2-1
Bepalingen betreffende het gebruik van arbeidsmiddelen conform artikel IV.2-3, eerste lid
0. Voorafgaande opmerking
De bepalingen van deze bijlage en de bepalingen betreffende het gebruik van arbeidsmiddelen bedoeld in boek IV, titels 3, 4 en 5 zijn van toepassing met inachtneming van het bepaalde in boek IV, titel 2 en wanneer het overeenkomstige risico voor het betrokken arbeidsmiddel bestaat.
1. Arbeidsmiddelen moeten zodanig ge�nstalleerd, opgesteld en gebruikt worden dat de gevaren voor de gebruikers van het arbeidsmiddel en de andere blootgestelde werknemers beperkt worden, bijvoorbeeld door ervoor te zorgen dat er voldoende vrije ruimte is tussen de bewegende delen van de arbeidsmiddelen en de vaste of de bewegende delen van hun omgeving en dat alle gebruikte of geproduceerde energie�n of stoffen op veilige wijze kunnen worden aan en/of afgevoerd.
2. De montage en de demontage van arbeidsmiddelen moeten op veilige wijze plaatsvinden, met name onder naleving van de eventuele aanwijzingen van de fabrikant.
3. Arbeidsmiddelen die bij gebruik door bliksem kunnen worden getroffen, moeten door passende inrichtingen of maatregelen tegen blikseminslag worden beschermd.
```

### wellbeing-at-work-code-2017 p-a0dbedf713bfc60f880283a6 (cited by lk-d1c20cca-d45d-4cc8-b033-70ddff1205a8)

```text
Art. NIV.2-2. BIJLAGE IV.2-2
Algemene minimumvoorschriften bedoeld in de artikelen IV.2-2 en IV.2-12
1. Voorafgaande opmerking
De in deze bijlage genoemde algemene minimumvoorschriften en de specifieke minimumvoorschriften bedoeld in boek IV, titel 3, hoofdstuk I en titel 4, hoofdstuk I zijn van toepassing met inachtneming van de voorschriften van artikel IV.2-12 en wanneer het overeenkomstig gevaar voor het betrokken arbeidsmiddel bestaat.
De onderstaande algemene minimumvoorschriften en de specifieke minimumvoorschriften bedoeld in boek IV, titel 3, hoofdstuk I en titel 4, hoofdstuk I, voor zover van toepassing op arbeidsmiddelen die in gebruik zijn, vergen niet noodzakelijkerwijs dezelfde maatregelen als de essenti�le eisen die van toepassing zijn op nieuwe arbeidsmiddelen.
2. Voor deze bijlage verstaat men onder:
2.1. gevaarlijke zone: elke zone in of rondom een arbeidsmiddel waar de aanwezigheid van een blootgestelde werknemer een gevaar voor [1 diens welzijn]1 oplevert;
2.2. bij het gebruik van een arbeidsmiddel blootgestelde werknemer: elke werknemer die zich geheel of gedeeltelijk in een gevaarlijke zone bevindt;
2.3. bediener: de werknemer(s) die tot taak heeft (hebben) een arbeidsmiddel te gebruiken.
3. Algemene minimumvoorschriften voor de arbeidsmiddelen
3.1. De bedieningssystemen van een arbeidsmiddel die van invloed zijn op de veiligheid, moeten duidelijk zichtbaar en herkenbaar zijn en, waar nodig, op passende wijze zijn gemerkt.
De bedieningssystemen dienen zich buiten de gevaarlijke zones te bevinden, behalve zo nodig in bepaalde gevallen, en zodanig te zijn geplaatst dat de bediening geen extra gevaren met zich brengt. Zij mogen bij onopzettelijke handelingen geen gevaar opleveren.
Zo nodig moet de bedienaar vanaf de hoofdbedieningspost kunnen vaststellen of zich personen in de gevaarlijke zones bevinden.
Indien dit onmogelijk is, moet elke inschakeling automatisch worden voorafgegaan door een veilig systeem zoals een waarschuwend geluids- of lichtsignaal.
De blootgestelde werknemer moet de tijd of de middelen hebben om het gevaar dat ontstaat door het starten of stoppen van het arbeidsmiddel snel te ontlopen.
De bedieningssystemen moeten veilig zijn en bij de keuze moet rekening worden gehouden met defecten, storingen en belastingen die bij het gebruik kunnen worden verwacht.
3.2. Het in werking stellen van een arbeidsmiddel mag alleen kunnen geschieden door een opzettelijk verrichte handeling met een hiervoor bestemd bedieningssysteem.
Dit geldt ook:
- voor het opnieuw in werking stellen na stilstand, ongeacht de oorzaak daarvan;
- voor het bewerkstelligen van een belangrijke wijziging in de werking (bijvoorbeeld snelheid, druk, enz. ),
```

### wellbeing-at-work-code-2017 p-85e8b506bc912ad98520a083 (context by lk-d1c20cca-d45d-4cc8-b033-70ddff1205a8)

```text
behalve indien dit opnieuw inwerking stellen of deze wijziging geen risico voor de blootgestelde werknemers inhoudt.
Het opnieuw in werking stellen of wijzigen van de werking in het kader van het normale programma van een automatische cyclus valt niet onder dit voorschrift.
3.3. Elk arbeidsmiddel moet voorzien zijn van een bedieningssysteem waarmee het op veilige wijze binnen de kortst mogelijke tijd volledig kan worden stopgezet.
De bediening van deze systemen moet geplaatst zijn binnen handbereik van de bediener.
Elke werkpost moet voorzien zijn van een bedieningssysteem waarmee, naargelang van het risico, hetzij het gehele arbeidsmiddel, hetzij een deel daarvan kan worden stilgelegd, zodat het arbeidsmiddel in veilige toestand is.
De stopopdracht aan het arbeidsmiddel moet voorrang hebben op startopdrachten.
Wanneer het arbeidsmiddel of gevaarlijke onderdelen ervan tot stilstand zijn gekomen, moet de energievoorziening van de betrokken aandrijfmechanismen onderbroken zijn.
3.4. Indien dit nodig is met het oog op de gevaren van het arbeidsmiddel en de normale uitschakeltijd, moet een arbeidsmiddel voorzien zijn van een noodstopinrichting.
3.5. Een arbeidsmiddel dat gevaar van vallende of wegschietende voorwerpen oplevert, moet voorzien zijn van geschikte veiligheidsinrichtingen die op dat gevaar zijn afgestemd.
Een arbeidsmiddel dat gevaar van gas-, damp- of stofontwikkeling dan wel het vrijkomen van vloeistoffen oplevert, moet voorzien zijn van geschikte opvang- of afvoerinrichtingen nabij de bron van die gevaren.
3.6. Arbeidsmiddelen en hun onderdelen moeten, door bevestiging of met andere middelen, gestabiliseerd zijn, indien zulks noodzakelijk is voor [1 het welzijn]1 van de werknemers.
3.7. Indien het risico bestaat dat delen van het arbeidsmiddel uiteenspringen of breken, waardoor re�le gevaren voor [1 het welzijn]1 van de werknemers zouden kunnen ontstaan, moeten passende beveiligingsmiddelen worden genomen.
De gereedschappen van werktuigmachines die aan de invloed van de middelpuntvliedende kracht onderworpen zijn moeten zodanig bevestigd zijn dat zij niet uitgeslingerd kunnen worden.
3.8. Wanneer bij bewegende delen van een arbeidsmiddel het risico bestaat van mechanisch contact waardoor zich ongelukken zouden kunnen voordoen, moeten zij uitgerust zijn met schermen of inrichtingen waarmee de toegang tot de gevaarlijke zones wordt verhinderd of de bewegingen van gevaarlijke delen worden stilgezet voordat de gevaarlijke zones worden bereikt.
De schermen en beveiligingsinrichtingen:
- moeten stevig zijn uitgevoerd;
- mogen geen bijkomende gevaren met zich brengen;
- mogen niet op eenvoudige wijze omzeild of buiten werking kunnen worden gesteld;
- moeten voldoende ver van de gevaarlijke zone verwijderd zijn;
- moeten het zicht op het verloop van het werk zo min mogelijk belemmeren;
```

### wellbeing-at-work-code-2017 p-4159bcd85783cf64eb1cbfc6 (cited by lk-d1c20cca-d45d-4cc8-b033-70ddff1205a8)

```text
- moeten de noodzakelijke handelingen voor het aanbrengen of de vervanging van de delen alsmede voor de verzorgingswerkzaamheden mogelijk maken, waarbij de toegang wordt beperkt tot de sector waar het werk moet worden verricht en, zo mogelijk, demontage van het scherm of de beveiligingsinrichting niet nodig is.
3.9. De werk- en onderhoudspunten van een arbeidsmiddel moeten voor de te verrichten werkzaamheden voldoende zijn verlicht.
3.10. Delen van een arbeidsmiddel met een hoge of zeer lage temperatuur moeten zo nodig tegen gevaar van aanraking of nabijheid van werknemers zijn beveiligd.
3.11. De waarschuwings- en alarmsignalen van een arbeidsmiddel moeten overeenstemmen met de bepalingen betreffende de veiligheids- en gezondheidssignalering op het werk van titel 6 van boek III; inzonderheid moeten zij gemakkelijk en zonder onduidelijkheid waarneembaar en te begrijpen zijn.
3.12. Een arbeidsmiddel mag niet worden gebruikt voor bewerkingen en onder omstandigheden waarvoor het niet geschikt is.
3.13. Onderhoudswerkzaamheden moeten kunnen plaatsvinden wanneer het arbeidsmiddel uitgeschakeld is.
Indien dat niet mogelijk is, moeten er passende beveiligingsmaatregelen voor het verrichten van deze werkzaamheden worden genomen of moeten de werkzaamheden buiten de gevaarlijke zones kunnen plaatsvinden.
Terwijl de werktuigen of toestellen in beweging zijn, is het verboden:
- ze te reinigen of te herstellen;
- de wiggen, bouten of andere dergelijke stukken vast te draaien, wanneer deze verrichtingen ongevallen kunnen veroorzaken of indien zij op of nabij gevaarlijke, in beweging zijnde werktuigdelen moeten geschieden.
Het is insgelijks verboden de in werking zijnde gevaarlijke delen van drijfwerken, drijf- of andere machines te smeren, tenzij de daarvoor aangenomen proc�d�s al de wenselijke veiligheidswaarborgen bieden.
Bij arbeidsmiddelen horende onderhoudsboekjes dienen consequent te worden bijgehouden.
3.14. Elk arbeidsmiddel moet voorzien zijn van duidelijk identificeerbare inrichtingen waarmee het van elk van zijn krachtbronnen kan worden losgekoppeld.
De herverbinding mag geen gevaar voor de betrokken werknemers opleveren.
3.15. Arbeidsmiddelen moeten voorzien zijn van de waarschuwingen en signaliseringen die noodzakelijk zijn voor de veiligheid van de werknemers.
3.16. Voor het verrichten van productie-, afstel- en onderhoudswerkzaamheden met of aan de arbeidsmiddelen moeten de werknemers onder voortdurend veilige omstandigheden alle nodige punten kunnen bereiken.
3.17. Elk arbeidsmiddel moet de werknemers op passende wijze beschermen tegen de gevaren van brand of verhitting van de arbeidsmiddelen, gas-, stof- of dampontwikkeling dan wel het vrijkomen van vloeistoffen of andere stoffen die in het arbeidsmiddel worden gebruikt of opgeslagen of tegen schadelijke stralingen.
3.18. Elk arbeidsmiddel moet op passende wijze voorkomen dat er risico's van ontploffing van het arbeidsmiddel of van in het arbeidsmiddel vrijkomende, gebruikte of opgeslagen stoffen bestaat.
3.19. Elk arbeidsmiddel moet de blootgestelde werknemers op passende wijze beschermen tegen het gevaar van rechtstreeks of indirect contact met elektriciteit.
----------
```

### wellbeing-at-work-code-2017 p-ce88b6173587764d8cba9e3f (context by lk-d1c20cca-d45d-4cc8-b033-70ddff1205a8)

```text
(1)<KB 2024-05-12/20, art. 104, 029; Inwerkingtreding : 20-06-2024>
```

### wellbeing-at-work-code-2017 p-f708e3f8567fb96ca0372518 (context by lk-d1c20cca-d45d-4cc8-b033-70ddff1205a8)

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
Justel databank
Dossiernummer : 2017042827
Naar boven
Naar boven
```

### wellbeing-at-work-code-2017 p-bb19f0c489db9f3087b57d4d (cited by lk-d1c20cca-d45d-4cc8-b033-70ddff1205a8)

```text
Titel
2017A10461
28 APRIL 2017. - Codex over het welzijn op het werk (2017)(NOTA : Raadpleging van vroegere versies vanaf 02-06-2017 en tekstbijwerking tot 03-06-2026)
Bron: Werkgelegenheid, Arbeid en Sociaal Overleg
Publicatie: 2 juni 2017
Nummer: 2017A10461
bladzijde: 60905
Dossiernummer: 2017-04-28/27
Inwerkingtreding : 12 juni 2017
33 gearchiveerde versies
24 uitvoeringbesluiten
```

### wellbeing-at-work-code-2017 p-27b0bec4def42d8a7cd9b9e0 (context by lk-d1c20cca-d45d-4cc8-b033-70ddff1205a8)

```text
Inhoudstafel
BOEK I. - ALGEMENE BEGINSELEN
TITEL 1. - INLEIDENDE BEPALINGEN
HOOFDSTUK I. - Oorsprong van de bepalingen
```

### economic-law-code-2013 p-6b486450fa2c0652d6ea10fd (context by lk-dc04cf35-9863-4808-8bd2-bf47e087581e)

```text
Art. VI.45/2. [1 � 1. Onverminderd de overige verplichtingen die worden opgelegd door deze afdeling biedt de onderneming aan de consument, voordat de consument door een overeenkomst op afstand gebonden is, minstens twee verschillende leveringswijzen voor de goederen die hij te koop aanbiedt.
Deze bepaling is enkel van toepassing op overeenkomsten waarbij de levering van de bestelde goederen op Belgisch grondgebied plaatsvindt.
� 2. Paragraaf 1 is niet van toepassing indien er objectieve redenen eigen aan de aangekochte goederen of eigen aan de plaats waar de aangekochte goederen geleverd of gebruikt zijn om slechts ��n leveringswijze aan te bieden. In dat geval verstrekt de onderneming objectieve informatie over de reden waarom aan de consument geen tweede leveringswijze wordt aangeboden.
Paragraaf 1 is niet van toepassing indien de enige aangeboden leveringswijze bestaat in het ophalen van het bestelde goed in een vestigingseenheid van de onderneming.
Paragraaf 1 is niet van toepassing op ondernemingen die minder dan drie jaar geleden zijn opgericht.
De Koning kan na beraadslaging in Ministerraad de goederen of de categorie�n van goederen aanwijzen waarvoor paragraaf 1 niet van toepassing is.
� 3. Vier jaar na de datum van inwerkingtreding evalueert de Federale Overheidsdienst Economie, K.M.O., Middenstand en Energie de toepassing van deze bepaling. Het verslag van deze evaluatie wordt overgemaakt aan de minister, de minister bevoegd voor Middenstand, de minister bevoegd voor Consumenten, en de minister bevoegd voor Post.]1
----------
(1)<Ingevoegd bij W 2024-02-09/19, art. 18, 129; Inwerkingtreding : 31-03-2024>
```

### economic-law-code-2013 p-f7c4804c10787c0c09983f33 (cited by lk-dc04cf35-9863-4808-8bd2-bf47e087581e)

```text
Art. VI.46.[1 � 1. De onderneming verstrekt de in artikel VI.45, � 1, genoemde informatie aan de consument of stelt deze beschikbaar, op een wijze die passend is voor de gebruikte techniek voor communicatie op afstand, in een duidelijke en begrijpelijke taal. Voor zover deze informatie op een duurzame gegevensdrager wordt verstrekt, is zij in leesbare vorm.
� 2. Indien een overeenkomst op afstand die op elektronische wijze wordt gesloten een betalingsverplichting voor de consument inhoudt, wijst de onderneming de consument op duidelijke en in het oog springende manier en onmiddellijk voordat de consument zijn bestelling plaatst, op de in artikel VI.45, � 1, 1�, 5�, 15� [5 , 16� en 22�]5, genoemde informatie.
De onderneming ziet erop toe dat de consument bij het plaatsen van zijn bestelling, uitdrukkelijk erkent dat de bestelling een betalingsverplichting inhoudt. Indien het plaatsen van een bestelling inhoudt dat een knop of een soortgelijke functie moet worden aangeklikt, wordt de knop of soortgelijke functie op een goed leesbare wijze aangemerkt met alleen de woorden "bestelling met betalingsverplichting" of een overeenkomstige ondubbelzinnige formulering waaruit blijkt dat het plaatsen van de bestelling een verplichting inhoudt om de onderneming te betalen. Indien aan de bepalingen van dit lid niet is voldaan is de consument niet door de overeenkomst of de bestelling gebonden.
� 3. Op de websites waarop handel wordt gedreven wordt uiterlijk aan het begin van het bestelproces duidelijk en leesbaar aangegeven of er beperkingen gelden voor de levering en welke betaalmiddelen worden aanvaard.
� 4. [3 Indien de overeenkomst wordt gesloten met behulp van een middel voor communicatie op afstand dat beperkte ruimte of tijd biedt voor het tonen van de informatie, verstrekt de onderneming, bij of via dat specifieke middel voordat de overeenkomst wordt gesloten, ten minste de precontractuele informatie betreffende de voornaamste kenmerken van de goederen of diensten, de identiteit van de onderneming, de totale prijs, het herroepingsrecht, de duur van de overeenkomst en, in geval van overeenkomsten voor onbepaalde tijd, de voorwaarden om de overeenkomst te be�indigen, zoals bedoeld in respectievelijk artikel VI.45, � 1, 1�, 2�, 5�, 8� en 15�, met uitzondering van het onder 8� bedoelde en in bijlage 2 bij dit boek opgenomen modelformulier voor herroeping. De overige in artikel VI.45, � 1, bedoelde informatie, met inbegrip van het modelformulier voor herroeping, wordt door de onderneming op passende wijze aan de consument verstrekt overeenkomstig paragraaf 1.]3
� 5. Onverminderd paragraaf 4 maakt de onderneming, indien zij de consument opbelt met het oogmerk een overeenkomst op afstand te sluiten, aan het begin van het gesprek met de consument, haar identiteit, en desgevallend, de identiteit van de persoon namens wie zij opbelt, alsmede het commerci�le doel van de oproep kenbaar.
� 6. De Koning kan, voor de sectoren van de professionele activiteit of voor de categorie�n van producten die Hij aanwijst, bepalen dat wanneer een overeenkomst per telefoon wordt gesloten, de onderneming het aanbod moet bevestigen aan de consument, die alleen gebonden is nadat hij het aanbod heeft getekend of zijn [2 instemming met behulp van een duurzame gegevensdrager]2 heeft gestuurd. [2 ...]2
[4 � 6/1. Wanneer een overeenkomst per telefoon wordt gesloten, moet de onderneming het aanbod bevestigen aan de consument, die alleen gebonden is nadat hij het aanbod heeft getekend of zijn instemming met behulp van een duurzame gegevensdrager heeft gestuurd voor:
1� overeenkomsten voor de levering van gas of elektriciteit, die niet gereed voor verkoop zijn gemaakt in een beperkt volume of in een bepaalde hoeveelheid, behalve indien de oorspronkelijke duurtijd gelijk blijft en de essenti�le voorwaarden niet wijzigen in het nadeel van de consument;
2� dienstenovereenkomsten of verkoopovereenkomsten betreffende regelmatige levering van goederen, tijdens een commercieel proces ge�nitieerd door de onderneming voor zover de consument nog geen bestaande contractuele relatie heeft met de onderneming.
Het eerste lid is niet van toepassing op contracten gesloten in toepassing van artikel 108, �� 2 en 3, van de wet van 13 juni 2005 betreffende de elektronische communicatie.]4
� 7. De onderneming verstrekt de consument op een duurzame gegevensdrager de bevestiging van de gesloten overeenkomst binnen een redelijke periode na sluiting van de overeenkomst en uiterlijk bij de levering van de goederen of voordat de uitvoering van de dienst begint.
Deze bevestiging omvat:
a) alle in artikel VI.45, � 1, bedoelde informatie, tenzij de onderneming die informatie al v��r de sluiting van de overeenkomst op afstand op een duurzame gegevensdrager aan de consument heeft verstrekt, en
b) desgevallend, de bevestiging van de uitdrukkelijke voorafgaande toestemming en de erkenning van de consument overeenkomstig artikel VI.53, 13�.
� 8. [3 Wanneer de consument wenst dat de verrichting van diensten of de levering van water, gas of elektriciteit, die niet gereed voor verkoop zijn gemaakt in een beperkt volume of in een bepaalde hoeveelheid, of van stadsverwarming, aanvangt tijdens de in artikel VI.47, � 2 bepaalde herroepingstermijn, en de overeenkomst voor de consument een betalingsverplichting inhoudt, vereist de onderneming dat de consument daar uitdrukkelijk om verzoekt en verzoekt de onderneming de consument te erkennen dat hij, zodra de overeenkomst volledig is uitgevoerd door de onderneming, niet meer over een herroepingsrecht zal beschikken.]3]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
(2)<W 2018-09-20/14, art. 5, 067; Inwerkingtreding : 20-10-2018>
(3)<W 2022-05-08/01, art. 18, 107; Inwerkingtreding : 28-05-2022>
```

### economic-law-code-2013 p-048ca0d4969ab32f1fcc952e (cited by lk-dc04cf35-9863-4808-8bd2-bf47e087581e)

```text
(4)<W 2024-05-03/21, art. 5, 135; Inwerkingtreding : 10-06-2024>
(5)<W 2026-07-22/06, art. 9, 148; Inwerkingtreding : 27-09-2026>
```

### economic-law-code-2013 p-c0466a7265e2ca8d1f77e705 (context by lk-dc04cf35-9863-4808-8bd2-bf47e087581e)

```text
Art. VI.47. [1 � 1. Onverminderd artikel VI.53 beschikt de consument over een termijn van 14 dagen om de overeenkomst op afstand zonder opgave van redenen te herroepen, en zonder andere kosten te moeten dragen dan die welke in artikel VI.50, � 2, en artikel VI.51 zijn vermeld.
� 2. Onverminderd artikel VI.48, verstrijkt de in paragraaf 1 bedoelde herroepingstermijn 14 dagen na:
1� voor dienstenovereenkomsten, de dag waarop de overeenkomst wordt gesloten;
2� voor verkoopovereenkomsten, de dag waarop de consument of een door de consument aangewezen derde partij, die niet de vervoerder is, de goederen fysiek in bezit neemt of:
a) indien de consument in dezelfde bestelling meerdere goederen heeft besteld die afzonderlijk worden geleverd, de dag waarop de consument of een door de consument aangewezen derde partij, die niet de vervoerder is, het laatste goed fysiek in bezit neemt;
b) indien de levering van een goed bestaat uit verschillende zendingen of onderdelen, de dag waarop de consument of een door de consument aangewezen derde partij, die niet de vervoerder is, de laatste zending of het laatste onderdeel fysiek in bezit neemt;
c) voor overeenkomsten betreffende regelmatige levering van goederen gedurende een bepaalde periode, de dag waarop de consument of een door de consument aangewezen derde partij, die niet de vervoerder is, het eerste goed fysiek in bezit neemt.
3� wat betreft overeenkomsten voor de levering van water, gas of elektriciteit, die niet gereed voor verkoop zijn gemaakt in een beperkt volume of in een bepaalde hoeveelheid, van stadsverwarming, de dag van de sluiting van de overeenkomst.]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
```

### economic-law-code-2013 p-5e31d9180c5f305c5825fb75 (context by lk-dc04cf35-9863-4808-8bd2-bf47e087581e)

```text
Art. VI.45.[1 � 1. Voordat de consument door een overeenkomst op afstand daartoe gebonden is, verstrekt de onderneming de consument op duidelijke en begrijpelijke wijze de volgende informatie:
1� de voornaamste kenmerken van de goederen en de diensten voor zover aangepast is aan de gebruikte drager en de goederen of diensten;
2� de identiteit van de onderneming, onder meer haar ondernemingsnummer, haar handelsnaam;
3� [3 het geografisch adres waar de onderneming gevestigd is en het telefoonnummer en e-mailadres van de onderneming; daarnaast bevat de informatie, wanneer de onderneming andere vormen van online communicatie verstrekt waarmee de consument de schriftelijke correspondentie met de onderneming, waaronder de datum en het tijdstip van dergelijke correspondentie, op een duurzame gegevensdrager kan bewaren, gedetailleerde informatie over deze andere vormen; al deze door de onderneming aangeboden communicatiemethoden stellen de consument in staat snel contact met de onderneming op te nemen en effici�nt met haar te communiceren; indien van toepassing verstrekt de onderneming ook het geografische adres en de identiteit van de onderneming namens wie zij optreedt;]3
4� wanneer dat verschilt van het overeenkomstig punt 3� verstrekte adres, het geografische adres van de bedrijfsvestiging van de onderneming, en desgevallend dat van de onderneming voor wiens rekening ze optreedt, waaraan de consument eventuele klachten kan richten;
5� de totale prijs van de goederen of diensten, met inbegrip van alle belastingen, of, als door de aard van het goed of de dienst de prijs redelijkerwijs niet vooraf kan worden berekend, de manier waarop de prijs moet worden berekend, en, desgevallend, alle extra vracht-, leverings- of portokosten en eventuele andere kosten of, indien deze kosten redelijkerwijs niet vooraf kunnen worden berekend, het feit dat er eventueel dergelijke extra kosten verschuldigd kunnen zijn. In het geval van een overeenkomst van onbepaalde duur of een overeenkomst die een abonnement inhoudt, omvat de totale prijs de totale kosten per factureringsperiode. Indien voor dergelijke overeenkomsten een vast tarief van toepassing is, omvat de totale prijs ook de totale maandelijkse kosten. Indien de totale kosten niet redelijkerwijze vooraf kunnen worden berekend, wordt de manier waarop de prijs moet worden berekend, meegedeeld;
6� de kosten voor het gebruik van technieken voor communicatie op afstand voor het sluiten van de overeenkomst wanneer deze kosten op een andere grondslag dan het basistarief worden berekend;
7� de [5 regelingen voor de]5 betaling, levering [5 met inbegrip van, in voorkomend geval, milieuvriendelijke leveringsopties,]5, uitvoering, de termijn waarbinnen de onderneming zich verbindt het goed te leveren of de diensten te verlenen en, desgevallend, het beleid van de onderneming inzake klachtenbehandeling;
8� wanneer een herroepingsrecht bestaat, de voorwaarden, de termijn en de modaliteiten voor de uitoefening van dat recht overeenkomstig artikel VI.49, � 1, alsmede het modelformulier voor herroeping opgenomen als bijlage 2 bij dit boek [4 en, in voorkomend geval, informatie over de beschikbaarheid en de plaats van de herroepingsfunctie bedoeld in artikel VI.61/2]4;
9� desgevallend, het feit dat de consument de kosten van het terugzenden van de goederen zal moeten dragen in geval van herroeping en, indien de goederen door hun aard niet per gewone post kunnen worden teruggezonden, de kosten van het terugzenden van de goederen;
10� ingeval de consument het herroepingsrecht uitoefent nadat hij een verzoek overeenkomstig artikel VI.46, � 8, heeft gedaan, dat de consument gebonden is de onderneming zijn redelijke kosten te vergoeden overeenkomstig artikel VI.51, � 3;
11� indien er niet voorzien is in een herroepingsrecht overeenkomstig artikel VI.53, de informatie dat de consument geen herroepingsrecht heeft of, desgevallend, de omstandigheden waarin de consument zijn herroepingsrecht verliest;
12� een herinnering aan het bestaan van de wettelijke waarborg van conformiteit [2 van de goederen, digitale inhoud en digitale diensten, bepaald door de artikelen 1649bis tot 1649nonies en 1701/1 tot 1701/19 van het oud Burgerlijk Wetboek]2 [5 en, voor wat betreft goederen, de belangrijkste elementen ervan, met inbegrip van de duur van twee jaar, die op een in het oog springende manier wordt verstrekt met behulp van de in paragraaf 1/1 bedoelde geharmoniseerde kennisgeving]5;
13� desgevallend, het bestaan en de voorwaarden van bijstand aan de consument na verkoop, diensten na verkoop en commerci�le garanties;
14� desgevallend, het bestaan van relevante gedragscodes en hoe kopie�n daarvan verkrijgbaar zijn;
15� de duur van de overeenkomst, desgevallend, of, wanneer de overeenkomst van onbepaalde duur is of automatisch verlengd wordt, de voorwaarden voor het opzeggen van de overeenkomst;
16� desgevallend, de minimumduur van de verplichtingen van de consument uit hoofde van de overeenkomst;
17� desgevallend, het bestaan en de voorwaarden van waarborgsommen of andere financi�le garanties die de consument op verzoek van de onderneming moet betalen of bieden;
18� [3 desgevallend, de functionaliteit van goederen met digitale elementen, digitale inhoud en digitale diensten, met inbegrip van toepasselijke technische beveiligingsvoorzieningen;]3
19� [3 desgevallend, iedere relevante compatibiliteit en interoperabiliteit van goederen met digitale elementen, digitale inhoud en digitale diensten waarvan de onderneming op de hoogte is of redelijkerwijs kan worden geacht op de hoogte te zijn;]3
```

### economic-law-code-2013 p-9794f1b7686cf48995297390 (cited by lk-dc04cf35-9863-4808-8bd2-bf47e087581e)

```text
20� desgevallend, de mogelijkheid van toegang tot buitengerechtelijke klachten- en geschillenbeslechtingsprocedures waaraan de onderneming is onderworpen, en de wijze waarop daar toegang toe is;
[3 21� desgevallend, dat de prijs is gepersonaliseerd op basis van geautomatiseerde besluitvorming;]3
[5 22� indien de producent een commerci�le levensduurgarantie van meer dan twee jaar die het gehele goed dekt, zonder extra kosten aan de consument aanbiedt en deze informatie ter beschikking stelt van de onderneming, de informatie dat dat goed onder een dergelijke garantie valt, de duur daarvan en een herinnering aan het bestaan van de wettelijke conformiteitsgarantie, die op een in het oog springende manier worden verstrekt met behulp van het in paragraaf 1/1 bedoelde geharmoniseerde etiket;
23� voor goederen met digitale elementen, voor digitale inhoud en voor digitale diensten, wanneer de informatie door de producent of de aanbieder ter beschikking is gesteld van de onderneming, de minimumperiode, uitgedrukt als een tijdsduur of onder verwijzing naar een datum, waarin de producent of de aanbieder software-updates ter beschikking stelt;
24� desgevallend, de repareerbaarheidsscore voor de goederen;
25� indien de bepaling onder 24� niet van toepassing is en mits de producent de informatie ter beschikking stelt van de onderneming, informatie over de beschikbaarheid en de geraamde kostprijs van, en de procedure voor het bestellen van reserveonderdelen die noodzakelijk zijn om de goederen conform te houden, over de beschikbaarheid van reparatie- en onderhoudsinstructies en over reparatiebeperkingen.]5
[5 � 1/1. De vorm en de inhoud van de in paragraaf 1, 12�, bedoelde geharmoniseerde kennisgeving en van het in paragraaf 1, 22�, bedoelde geharmoniseerde etiket zijn identiek aan de vorm en de inhoud bepaald in de Uitvoeringsverordening (EU) 2025/1960 van de Commissie van 25 september 2025 betreffende het ontwerp en de inhoud van de geharmoniseerde kennisgeving over de wettelijke conformiteitsgarantie en van het geharmoniseerde etiket voor de commerci�le levensduurgarantie.]5
� 2. Bij een openbare veiling, kan de in paragraaf 1, onder 2�, 3� en 4�, bedoelde informatie vervangen worden door de overeenkomstige gegevens van de ministeri�le ambtenaar die belast is met de openbare verkoopverrichtingen.
� 3. De in paragraaf 1, 8�, 9� en 10�, bedoelde informatie kan worden verstrekt door middel van de modelinstructies voor herroeping vermeld in bijlage 1 bij dit boek. De onderneming die deze instructies correct ingevuld aan de consument heeft verstrekt, heeft voldaan aan de informatievoorschriften vastgelegd in paragraaf 1, 8�, 9� en 10�.
� 4. De in paragraaf 1 bedoelde informatie vormt een integraal onderdeel van de overeenkomst op afstand en wordt niet gewijzigd, tenzij de partijen bij de overeenkomst uitdrukkelijk anders overeenkomen.
� 5. Indien de onderneming niet voldaan heeft aan de informatievoorschriften betreffende extra lasten en andere kosten zoals bedoeld in paragraaf 1, 5�, of betreffende de kosten van het terugzenden van de goederen zoals bedoeld in paragraaf 1, 9�, draagt de consument deze lasten of kosten niet.
� 6. De bewijslast voor de naleving van de in dit artikel neergelegde informatievoorschriften ligt bij de onderneming.]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
(2)<W 2022-03-20/05, art. 14, 106; Inwerkingtreding : 01-06-2022>
(3)<W 2022-05-08/01, art. 16, 107; Inwerkingtreding : 28-05-2022>
(4)<W 2026-07-19/05, art. 9, 147; Inwerkingtreding : 14-08-2026>
(5)<W 2026-07-22/06, art. 8, 148; Inwerkingtreding : 27-09-2026>
Art. VI.45/1.
<Opgeheven bij W 2026-07-19/05, art. 10, 147; Inwerkingtreding : 14-08-2026>
```

### wellbeing-at-work-code-2017 p-798c4ca1882e30c6326a06cf (context by lk-f2df1028-b27a-4171-8901-11cc1b9ebbc1)

```text
Art. V.5-17.Onverminderd de toepassing van artikel I.4-32, � 2, eerste lid, onderwerpen de erkende [1 arbeidsartsen]1 de eigen werknemers en externe werkers die een blootstelling hebben ondergaan die de limieten vastgesteld bij het algemeen reglement ioniserende stralingen overschrijdt, aan een uitzonderlijk gezondheidstoezicht.
In dat geval worden de geneeskundige onderzoeken voorgeschreven in artikel V.5-5 aangevuld met alle onderzoeken, ontsmettingsmaatregelen en dringende behandelingen die de erkende [1 arbeidsarts]1 noodzakelijk acht.
Deze [1 arts]1 doet een uitspraak over het behoud van de werknemer op zijn post of zijn verwijdering, waarbij hij een oordeel geeft inzake geschiktheid, geschiktheid onder bepaalde voorwaarden of ongeschiktheid. De overlegprocedure en de beroepsprocedure geschieden overeenkomstig de bepalingen van de [2 afdelingen 4 en 5]2 van boek I, titel 4, hoofdstuk V.
De toepassing van de bepalingen van de artikelen I.4-55 en I.4-68, behoort tot de verantwoordelijkheid van de werkgever van de externe onderneming.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
(2)<KB 2020-04-28/11, art. 10, 012; Inwerkingtreding : 01-12-2020>
```

### wellbeing-at-work-code-2017 p-d07409b243a0555fe1fdcd3d (cited by lk-f2df1028-b27a-4171-8901-11cc1b9ebbc1)

```text
Art. V.5-18.� 1. Op verzoek van de erkende [1 arbeidsartsen]1 en zolang deze laatsten het nodig oordelen om de gezondheid van de betrokkenen te vrijwaren, mogen de werknemers die niet meer beroepshalve aan ioniserende straling worden blootgesteld, aan voortgezet gezondheidstoezicht onderworpen blijven.
Dit voortgezet gezondheidstoezicht omvat al de onderzoeken die noodzakelijk zijn gelet op de gezondheidstoestand van de betrokken werknemer en de omstandigheden waarin deze is blootgesteld of besmet.
Wanneer de betrokken werknemer geen deel meer uitmaakt van het personeel van de onderneming waarvan de erkende [1 arbeidsarts]1 het nodig heeft geoordeeld hem aan het voortgezet gezondheidstoezicht te onderwerpen, moet hierin worden voorzien door het Federaal agentschap voor beroepsrisico's en op kosten van deze instelling. In dat geval moet een door dit agentschap aangewezen [1 arts]1 voor dit gezondheidstoezicht zorgen en over de duur ervan beslissen.
� 2. Wanneer de erkende [1 arbeidsarts]1 het nodig acht de externe werkers aan het voortgezet gezondheidstoezicht te onderwerpen, deelt hij dit mede aan de werkgever van de externe onderneming. Als de externe werker niet langer wordt blootgesteld, zendt die werkgever hem naar het Federaal agentschap voor beroepsrisico's. Dit agentschap voorziet in het voortgezet gezondheidstoezicht op zijn kosten en treedt op onder dezelfde voorwaarden als die bepaald in � 1, derde lid.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
```

### wellbeing-at-work-code-2017 p-39c07527e0e725326566b1f3 (cited by lk-f2df1028-b27a-4171-8901-11cc1b9ebbc1)

```text
Art. V.5-19.De werkgever doet, aan bovengenoemd agentschap [1 en aan de hand van het formulier dat op de website van de FOD Werkgelegenheid ter beschikking wordt gesteld]1, onverwijld aangifte van de werknemers voor wie in dit voortgezet gezondheidstoezicht moet worden voorzien.
De werkgever doet, onverwijld [1 en aan de hand van het formulier dat op de website van de FOD Werkgelegenheid ter beschikking wordt gesteld]1, eveneens aangifte aan de algemene directie TWW, van de werknemers die zijn onderworpen aan het uitzonderlijk of voortgezet gezondheidstoezicht, voorgeschreven in de artikelen V.5-17 en V.5-18.
----------
(1)<KB 2024-05-12/20, art. 109, 029; Inwerkingtreding : 20-06-2024>
Afdeling 2. - Andere inrichtingen dan die bedoeld in afdeling 1
```

### wellbeing-at-work-code-2017 p-271fb3d6c1a8b0032fd68b96 (context by lk-f2df1028-b27a-4171-8901-11cc1b9ebbc1)

```text
Art. V.5-20. De werkgever ziet erop toe dat, voor de werknemers die beroepshalve aan het risico van ioniserende straling worden of kunnen worden blootgesteld, de voorschriften van de artikelen V.5-21 en V.5-22 worden nageleefd.
```

### wellbeing-at-work-code-2017 p-410cf574ce683670011c838d (context by lk-f2df1028-b27a-4171-8901-11cc1b9ebbc1)

```text
Art. V.5-22.� 1. Wanneer een externe werker een blootstelling heeft ondergaan die de limieten overschrijdt die zijn vastgesteld in het algemeen reglement ioniserende stralingen en moet worden onderworpen aan het uitzonderlijk gezondheidstoezicht, moet de exploitant deze beslissing aan de externe onderneming mededelen.
In dat geval moet de externe onderneming dit toezicht laten uitoefenen door een erkende [1 arbeidsarts]1 aan wie elke nuttige informatie in verband met de blootstellings- en besmettingsomstandigheden of -omvang worden medegedeeld.
De externe onderneming dient eveneens de naam, de voornamen en het adres van de betrokken werknemer, alsook de beslissing die te zijnen opzichte werd genomen, kenbaar te maken aan het departement of de afdeling belast met het medisch toezicht van de bevoegde interne of externe dienst waarvan zij zich de medewerking heeft verzekerd, zelfs als de erkende [1 arts]1 die met het hierboven genoemde toezicht is belast geen deel uitmaakt van die dienst.
� 2. In de mate dat uit de omstandigheden blijkt dat het dringend of noodzakelijk is, moet, in hetzelfde geval, [2 het in paragraaf 1 bedoelde toezicht]2, ten minste in het begin, worden uitgeoefend door de erkende [1 arbeidsarts]1 van de exploitant van de inrichting waar de externe werker is blootgesteld of besmet. Deze [1 arts]1 doet eveneens een uitspraak over de eventuele afzondering van de externe werker en de toe te passen medische spoedbehandeling, de ontsmettingsmaatregelen inbegrepen.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
(2)<KB 2020-04-28/11, art. 11, 012; Inwerkingtreding : 01-12-2020>
```

### wellbeing-at-work-code-2017 p-08d89fb84094c2a1c8a8920f (cited by lk-f2df1028-b27a-4171-8901-11cc1b9ebbc1)

```text
Art. V.5-23.Het uitzonderlijk en het voortgezet gezondheidstoezicht bedoeld in de artikelen V.5-17 en V.5-18 mogen eveneens door de [1 arts sociaal inspecteurs]1 worden opgelegd.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
Afdeling 3. [1 - Bijzondere maatregelen betreffende de personen belast met het toezicht ]1
----------
(1)<Ingevoegd bij KB 2020-04-28/11, art. 12, 012; Inwerkingtreding : 01-12-2020>
```

### wellbeing-at-work-code-2017 p-31b7be74df395657cf3a68d3 (context by lk-f2df1028-b27a-4171-8901-11cc1b9ebbc1)

```text
Art. V.5-24.De bepalingen van de artikelen V.5-13 tot V.5-15 zijn niet van toepassing op de personen die met het toezicht zijn belast krachtens internationale of Europese verdragen, een wet, een decreet, een ordonnantie of een besluit, en die hierna worden opgesomd:
1� de inspecteurs van het Internationaal Agentschap voor Atoomenergie;
2� de personen die belast zijn met het toezicht krachtens het verdrag van 25 maart 1957 tot oprichting van de Europese Gemeenschap voor Atoomenergie;
3� de sociale inspecteurs bedoeld bij de wet van 6 juni 2010 tot invoering van het Sociaal Strafwetboek;
4� [2 de nucleaire inspecteurs van het FANC]2, bedoeld bij artikel 9 van de wet van 15 april 1994 betreffende de bescherming van de bevolking en van het leefmilieu tegen de uit ioniserende stralingen voortspruitende gevaren en betreffende het Federaal Agentschap voor Nucleaire Controle.
De erkende [1 arbeidsartsen]1 van de inrichtingen van klasse I doen bovendien geen uitspraak over het behoud op het werk of de verwijdering van deze personen.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
(2)<KB 2020-04-28/11, art. 13, 012; Inwerkingtreding : 01-12-2020>
HOOFDSTUK VI.
<Opgeheven bij KB 2020-04-28/11, art. 14, 012; Inwerkingtreding : 01-12-2020>
```

### pc124-cao-2023-06-26-working-time-organisation p-2a3a71b513e730ef08f43759 (context by lk-fafd84eb-d939-435e-84af-d1551e2fb517, lk-a8218031-50cb-4526-a771-1e9c6f7c786a)

```text
Artikel 6. Een artikel 8bis wordt op het einde van Article 6. Un article 8bis est ajouté à la fin du
Hoofdstuk 4 (Veiligheidsregels) van de cao van 11 Chapitre 4 (Règles en matière de sécurité) de la
september 2014 - Studentenarbeid op zaterdag in CCT du 11 septembre 2014 - Travail des étudiants
de ondernemingen die ressorteren onder het le samedi dans les entreprises qui ressortissent à
Paritair Comité voor het Bouwbedrijf ingevoegd. la Commission paritaire de la construction. Cet
Dit artikelluidt als volgt: article est libellé comme suit:
"Artikel 8bis. De bepalingen van dit hoofdstuk "Article 8bis. Les dispositions de ce chapitre ne
doen geen afbreuk aan de bepalingen over de portent pas préjudice aux règles relatives aux
basisveiligheidsopleidingen bepaald door de CAO formations à la sécurité de base qui sont fixées par
van 12 mei 2022 en door het KB van 7 april 2023 la CCT du 12 mai 2022 et par l' AR du 7 avril 2023
(opleiding basisveiligheid tijdelijke en mobiele (formation de base à la sécurité concernant les
bouwplaatsen)." chantiers temporaires et mobiles)."
Hoofdstuk 5 - Wijzigingen aan de cao van Chapitre 5 - Modification à la CCT du 12 mai
12 mei 2022 2022
```

### pc124-cao-2023-06-26-working-time-organisation p-e7ddbc5d0e4d0221750d8750 (cited by lk-fafd84eb-d939-435e-84af-d1551e2fb517, lk-9a4b9d71-d7be-4442-a816-9feda8d5a654, lk-a8218031-50cb-4526-a771-1e9c6f7c786a)

```text
Artikel 7. Een artikel 8bis wordt in Hoofdstuk 3 Article 7. Un article 8bis est ajouté dans le
(Specifieke bepalingen voor sectorintreders) van Chapitre 3 (Dispositions spécifiques pour les
de CAO van 12 mei 2022 entrants dans le secteur) de la CCTdu 12 mai 2022
Basisveiligheidsopleidingen toegevoegd. Dit - Formations à la sécurité de base. Cet article est
artikelluidt als volgt: libellé comme suit:
"Artikel 8bis. Voor de studenten die op zaterdag "Article 8bis. Pour les étudiants qui sont occupés
worden tewerkgesteld conform de regels bepaald le samedi conformément aux règles fixées par
door artikel 53bis van de CAO van 22 december l'article 53bis de la CCT du 22 décembre 2005 -
2005 Arbeidstijdorganisatie, moet de Organisation du temps de travail, la formation à la
basisveiligheidsopleiding gevolgd worden binnen sécurité de base doit être suivie par l'étudiant
de 5 werkdagen zoals door bepaald door het de dans les 5 jours de travail tels que déterminés par
arbeidsregime van deze student, onverminderd le régime de travail de cet étudiant, sans préjudice
de bepalingen van het 1<8 van 7 april 2023 des dispositions de l' AR du 7 avril 2023 (formation
(opleiding basisveiligheid tijdelijke en mobiele de base à la sécurité concernant les chantiers
bouwplaatsen)." temporaires et mobiles)."
Hoofdstuk 6 - Geldigheidsduur Chapitre 6 - Dispositions finales
```

### pc124-cao-2023-06-26-working-time-organisation p-d7e5b08b518595318aebcd1b (cited by lk-fafd84eb-d939-435e-84af-d1551e2fb517, lk-9a4b9d71-d7be-4442-a816-9feda8d5a654, lk-a8218031-50cb-4526-a771-1e9c6f7c786a)

```text
Artikel 8. Deze CAO is gesloten voor een Article 8. Cette CCT est conclue pour une durée
onbepaalde duur. Ze treedt in werking op 1 juli indéterminée. Elle entre en vigueur le 1er juillet
2023. Zij kan door één der partijen worden 2023. Elle peut être dénoncée par l'une des
opgezegd met in achtneming van een parties, moyennant un préavis de six mois. La
opzeggingstermijn van zes maanden. De dénonciation est signifiée par lettre
opzegging wordt betekend bij aangetekend recommandée au Président de la Commission
schrijven, gericht aan de Voorzitter van het paritaire de la construction.
Paritair Comité voor het Bouwbedrijf.
Arbeidstijdorganisatie - CAO - 26/06/20234 - CCT - Organisation du temps de travail - 3
```

### pc124-cao-2014-09-11-student-saturday-work p-c04d81409493c53a50f6ece7 (context by lk-9a4b9d71-d7be-4442-a816-9feda8d5a654)

```text
Artikel 3. Deze CAO is gesloten onder meer in Article 3. Cette CCT est notamment conclue en
toepassing van de bepalingen van: exécution des dispositions:
• het sectoraal akkoord van 10 april 2014, • de l'accord sectoriel du 10 avril 2014,
• de arbeidswet van 16 maart 1971, • de la loi du 16 mars 1971 sur le travail,
• de wet van 17 maart 1987 en de collectieve • de la loi du 17 mars 1987 et de la
arbeidsovereenkomst nr. 42 van 2 juni 1987 convention collective de travail n° 42 du 2
betreffende de invoering van nieuwe juin 1987 relatives à l'instauration de
arbeidsregelingen in de ondernemingen, nouveaux régimes de travail dans les
entreprises,
• het koninklijk besluit van 3 mei 1999 • de l'arrêté royal du 3 mai 1999 relatif à la
betreffende de bescherming van de protection des jeunes au travail,
jongeren op het werk,
• de CAO van 22 december 2005 betreffende • de la CCT du 22 décembre 2005 relative à
de arbeidstijdorganisatie (registratienummer l'organisation du temps de travail (n°
78810/C0/124); d'enregistrement 78810/C0/124);
• de CAO van 12 juni 2014 — modernisering • de la CCT du 12 juin 2014 — modernisation
van het arbeidsrecht (registratienummer du droit du travail (n° d'enregistrement
Studentenarbeid op zaterdag — CAO — 11/09/2014 — CCT — Travail des étudiants le samedi - 1
/C0/124). /C0/124).
Hoofdstuk 3. Voorafgaande formaliteiten Chapitre 3. Formalités préalables
```

### pc124-cao-2014-09-11-student-saturday-work p-7501ccc4566278d7b99bb676 (cited by lk-9a4b9d71-d7be-4442-a816-9feda8d5a654, lk-a8218031-50cb-4526-a771-1e9c6f7c786a)

```text
Artikel 4. De in artikel 1 van deze Article 4. L'employeur visé à l'article 1 er de
overeenkomst bedoelde werkgever die cette convention qui souhaite occuper des
studenten op zaterdag wenst tewerk te stellen étudiants le samedi conformément à l'article
overeenkomstig artikel 53bis van de CAO van 53bis de la CCT du 22 décembre 2005 est tenu
22 december 2005 is ertoe gehouden de d'en informer par écrit le Président de la
Voorzitter van het Paritair Comité voor het Commission paritaire de la construction. Une
Bouwbedrijf schriftelijk hiervan op de hoogte te copie de ce courrier est également
brengen. Een kopie van deze brief wordt ook communiquée à la délégation syndicale lorsque
bezorgd aan de syndicale afvaardiging wanneer celle-ci existe dans l'entreprise.
die bestaat in het bedrijf.
Hoofdstuk 4. Veiligheidsregels Chapitre 4. Règles en matière de
sécurité
```

### pc124-cao-2014-09-11-student-saturday-work p-140dbe4cb05ef28e3466cd5e (cited by lk-9a4b9d71-d7be-4442-a816-9feda8d5a654, lk-a8218031-50cb-4526-a771-1e9c6f7c786a)

```text
Artikel 5. Volgens de geldende veiligheidsre- Article 5. Conformément aux réglementations
glementering mogen studenten niet worden en vigueur en matière de sécurité, les étudiants
tewerkgesteld aan niet-toegestane activiteiten ne peuvent pas être occupé à des activités non
op basis van de Codex Welzijn (koninklijk autorisées sur la base du code du bien-être
besluit van 3 mei 1999 betreffende de (arrêté royal du 3 mai 1999 relatif à la protection
bescherming van jongeren op het werk). des jeunes au travail).
```

### pc124-cao-2023-06-26-working-time-organisation p-c5a96c0153c34f6189fde5f2 (context by lk-9a4b9d71-d7be-4442-a816-9feda8d5a654)

```text
Artikel 3. Deze CAO is gesloten onder meer in Article 3. Cette CCT est notamment conclue en
toepassing van de bepalingen van: exécution des dispositions:
II het sectoraal akkoord van 26 juni 2023, Il de l'accord sectoriel du 26 juin 2023,
II de arbeidswet van 16 maart 1971, Il de la loi du 16 mars 1971 sur le travail,
Arbeidstijdorganisatie - CAO - 26/06/20234 - CCT - Organisation du temps de travail - 1
41 de wet van 17 maart 1987 en de collectieve 41 de la loi du 17 mars 1987 et de la convention
arbeidsovereenkomst nr. 42 van 2 juni 1987 collective de travail n° 42 du 2 juin 1987
betreffende de invoering van nieuwe arbeids- relatives à l'instauration de nouveaux régimes
regelingen in de ondernemingen. de travail dans les entreprises.
Hoofdstuk 3 - Wijzigingen van de cao van Chapitre 3 - Modifications à la CCTdu 22
22 december 2005 décembre 2005
```

### pc124-cao-2023-06-26-working-time-organisation p-85244ef82725765788e7f837 (cited by lk-9a4b9d71-d7be-4442-a816-9feda8d5a654)

```text
Artikel 4. Artikel 53bis van de cao van 22 Article 4. L'article 53bis de la CCT du 22 décembre
december 2005 (Arbeidstijdorganisatie), 2005 (Organisation du temps de travail), inséré
ingevoegd bij de cao van 12 juni 2014 par la CCTdu 12 juin 2014 (Modernisation du droit
(Modernisering van het arbeidsrecht en wijziging du travail et modification de différentes CCT
van verschillende CAO's over arbeidstijd- relatives à l'organisation du temps de travail dans
organisatie in de ondernemingen die ressorteren les entreprises qui ressortissent à la Commission
onder het Paritair Comité voor het Bouwbedrijf) paritaire de la construction), est remplacé par la
wordt vervangen door de volgende bepaling: disposition suivante:
"Artikel 53bis. Bij afwijking van artikel4,2° van de "Article 53bis. Par dérogation à l'article 4, 2° de la
wet van 6 april 1960 betreffende de uitvoering loi du 6 avril 1960 concernant l'exécution de
van bouwwerken, is het toegestaan om in de travaux de construction, il est permis dans les
ondernemingen zoals bedoeld in artikel 1 op entreprises visées à l'article I'" d'occuper des
zaterdag studenten te werk te stellen. Deze étudiants le samedi. Cette occupation s'effectue
tewerkstelling heeft plaats overeenkomstig de conformément aux règles relatives à l'occupation
regels betreffende de tewerkstelling van des étudiants, notamment en ce qui concerne la
studenten, meer bepaald met betrekking tot de réglementation de la sécurité. Une CCT distincte
veiligheidsreglementering. Een afzonderlijke CAO détermine les règles de procédure et les
regelt de procedureregels en de bijzondere modalités particulières relatives à cette
voorwaarden voor deze tewerkstelling." occupation."
ArtikelS. Artikel 54 van de cao van 22 december Article 5. L'article 54 de la CCT du 22 décembre
```

### pc124-cao-2023-06-26-working-time-organisation p-05855a55006c11c994b3134c (context by lk-9a4b9d71-d7be-4442-a816-9feda8d5a654)

```text
2005 (Arbeidstijdorganisatie), vervangen bij de 2005 (Organisation du temps de travail), remplacé
cao van 8 oktober 2009 (Wijziging van de cao van par la CCT du 8 octobre 2009 (Modification de la
22 december 2005 betreffende de CCTdu 22 décembre 2005 relative à l'organisation
arbeidstijdorganisatie registratienummer du temps de travail - n° d'enregistrement
96322/CO/124) wordt aangevuld met het 96322/CO/124), est complété par l'alinéa
volgende lid: suivant:
"Via een specifieke machtiging kan ook "Moyennant une autorisation spécifique, il peut
afgeweken worden van de verplichte rust op aussi être dérogé au repos obligatoire du samedi
zaterdag voor levering van bouwmaterialen pour la livraison de matériaux de construction (à
(levering stortklaar beton uitgezonderd). De l'exception de la livraison de béton prêt à
specifieke machtiging wordt verleend via dezelfde l'emploi). L'autorisation spécifique est accordée
procedure en onder dezelfde voorwaarden als via la même procédure et aux mêmes conditions
voor de arbeiders die op zaterdag ten dienste que pour les ouvriers qui sont au service de la
staan van het cliënteel, zoals bepaald in het 2e en clientèle le samedi, comme le prévoit les alinéas 2
3e lid van dit artikel. De arbeiders die ten dienste et 3 de cet article. Les ouvriers qui sont au service
staan van het cliënteel op zaterdag en de la clientèle le samedi et qui sont occupés dans
tewerkgesteld in bedrijven, bedoeld in artikel l, des entreprises, visées à l'article l, qui livrent
die effectief op zaterdag leveren, moeten effectivement le samedi, doivent recevoir au
minimaal het loon van categorie II ontvangen." moins le salaire de la catégorie Il.''
Arbeidstijdorganisatie - CAO - 26/06/20234 - CCT - Organisation du temps de travail - 2
```

### pc124-cao-2014-09-11-student-saturday-work p-189c3f2443bd948b13928702 (cited by lk-9a4b9d71-d7be-4442-a816-9feda8d5a654, lk-a8218031-50cb-4526-a771-1e9c6f7c786a, lk-d6d2ae58-4d1d-4c9f-8282-304368beccba)

```text
Artikel 7. Studenten mogen niet worden Article 7. Les étudiants ne peuvent pas être
tewerkgesteld op zaterdag wanneer er occupés le samedi lorsqu'il y a du chômage
effectieve tijdelijke werkloosheid wegens temporaire effectif pour cause économique
economische reden is in de week van en durant la semaine et celle qui suit ce samedi.
volgend op die zaterdag.
Hoofdstuk 5 — Geldigheidsduur Chapitre 5 — Durée de validité
```

### pc124-cao-2014-09-11-student-saturday-work p-737caa05983cc18140f14dab (cited by lk-9a4b9d71-d7be-4442-a816-9feda8d5a654, lk-a8218031-50cb-4526-a771-1e9c6f7c786a, lk-d6d2ae58-4d1d-4c9f-8282-304368beccba)

```text
Artikel 8. Deze CAO is gesloten voor een Article 8. Cette CCT est conclue pour une
onbepaalde duur. Ze treedt in werking op 1 durée indéterminée. Elle entre en vigueur le
september 2014. Zij kan door één der partijen 1 er septembre 2014. Elle peut être dénoncée
worden opgezegd met inachtneming van een par l'une des parties, moyennant un préavis de
opzeggingstermijn van zes maanden. De six mois, signifié par lettre recommandée au
opzegging wordt betekend bij aangetekend Président de la Commission paritaire de la
schrijven, gericht aan de Voorzitter van het construction.
Paritair Comité voor het Bouwbedrijf.
Studentenarbeid op zaterdag — CAO — 11/09/2014 — CCT — Travail des étudiants le samedi - 2
```

### pc124-saturday-student-work-cao-2014-09-11-binding-2015-04-10 p-f0ccb3f055d7c41185996677 (context by lk-9a4b9d71-d7be-4442-a816-9feda8d5a654, lk-a8218031-50cb-4526-a771-1e9c6f7c786a, lk-d6d2ae58-4d1d-4c9f-8282-304368beccba)

```text
Art. 7. Studenten mogen niet worden tewerkgesteld op zaterdag wanneer er effectieve tijdelijke werkloosheid wegens economische reden is in de week van en volgend op die zaterdag.
HOOFDSTUK V. - Geldigheidsduur
```

### pc124-saturday-student-work-cao-2014-09-11-binding-2015-04-10 p-6ab04558917f1d83ad37660b (cited by lk-9a4b9d71-d7be-4442-a816-9feda8d5a654, lk-a8218031-50cb-4526-a771-1e9c6f7c786a, lk-d6d2ae58-4d1d-4c9f-8282-304368beccba)

```text
Art. 8. Deze collectieve arbeidsovereenkomst is gesloten voor een onbepaalde duur. Ze treedt in werking op 1 september 2014. Zij kan door één der partijen worden opgezegd met inachtneming van een opzeggingstermijn van zes maanden. De opzegging wordt betekend bij aangetekend schrijven, gericht aan de voorzitter van het Paritair Comité voor het bouwbedrijf.
Gezien om te worden gevoegd bij het koninklijk besluit van 10 april 2015.
De Minister van Werk,
K. PEETERS
```

### pc124-saturday-student-work-cao-2014-09-11-binding-2015-04-10 p-c0f3cd971954b51190b6ce5f (context by lk-9a4b9d71-d7be-4442-a816-9feda8d5a654, lk-a8218031-50cb-4526-a771-1e9c6f7c786a, lk-d6d2ae58-4d1d-4c9f-8282-304368beccba)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2015-05-08&lg_txt=n&numac_search=2015201148 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 8 mei 2015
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

### pc124-saturday-student-work-cao-2014-09-11-binding-2015-04-10 p-1f72a6da27d5c68e8eb46933 (context by lk-9a4b9d71-d7be-4442-a816-9feda8d5a654, lk-a8218031-50cb-4526-a771-1e9c6f7c786a, lk-d6d2ae58-4d1d-4c9f-8282-304368beccba)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
10 APRIL 2015. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 11 september 2014, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de studentenarbeid op zaterdag in de ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-saturday-student-work-cao-2014-09-11-binding-2015-04-10 p-e2d5154369938452177b1a6f (cited by lk-9a4b9d71-d7be-4442-a816-9feda8d5a654, lk-a8218031-50cb-4526-a771-1e9c6f7c786a, lk-d6d2ae58-4d1d-4c9f-8282-304368beccba)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 11 september 2014, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de studentenarbeid op zaterdag in de ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf.
```

### pc124-saturday-student-work-cao-2014-09-11-binding-2015-04-10 p-e948fc1dd49f57e764ab5dbd (context by lk-9a4b9d71-d7be-4442-a816-9feda8d5a654, lk-a8218031-50cb-4526-a771-1e9c6f7c786a, lk-d6d2ae58-4d1d-4c9f-8282-304368beccba)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 10 april 2015.
FILIP
Van Koningswege :
De Minister van Werk,
K. PEETERS
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Paritair Comité voor het bouwbedrijf
Collectieve arbeidsovereenkomst van 11 september 2014
Studentenarbeid op zaterdag in de ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf (Overeenkomst geregistreerd op 25 september 2014 onder het nummer 123592/CO/124)
HOOFDSTUK I. - Toepassingsgebied
```

### pc124-saturday-student-work-cao-2014-09-11-binding-2015-04-10 p-dbec7c56646df93eb705380e (cited by lk-9a4b9d71-d7be-4442-a816-9feda8d5a654, lk-a8218031-50cb-4526-a771-1e9c6f7c786a, lk-d6d2ae58-4d1d-4c9f-8282-304368beccba)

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
Inhoudstafel van 8 mei 2015
Numac : 2015201148
2015201148
```

### collective-agreements-act-1968 p-577d811dd337a771f8867700 (context by lk-9a4b9d71-d7be-4442-a816-9feda8d5a654, lk-a8218031-50cb-4526-a771-1e9c6f7c786a, lk-d6d2ae58-4d1d-4c9f-8282-304368beccba, lk-ef4f5403-e1af-454e-9e3e-3148464036c2, lk-07faa13f-d975-4d69-8ddb-e170c6e878f4, lk-20b9db32-ba78-429b-8e2c-3d2daa9e7ab0, lk-4b5f52e6-c84b-41c2-b346-cf17f4ac4da6, lk-7f5f1785-9353-429a-91e7-9a598bafd168, lk-849c8580-7c9d-4845-a986-e24a5e657d3e, lk-99e809c7-50ea-43eb-aaf9-82afb0a0f830, lk-c0965c31-8f32-40eb-ba2a-b3f804540976, lk-2903c68b-2155-4ba4-aff8-0c869f27bea8, lk-2a2135ab-95dd-433b-9218-856ea3d5789a, lk-19c1db3b-6189-4221-94b5-e61f5046f56e, lk-336aed9e-f962-4e2c-999a-349d58774457, lk-51c6054a-1ade-4048-b70d-b61128cc1b66)

```text
Art. 31. De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald.
```

### collective-agreements-act-1968 p-0bdd4ed71d11f396d4bbc92d (cited by lk-9a4b9d71-d7be-4442-a816-9feda8d5a654, lk-a8218031-50cb-4526-a771-1e9c6f7c786a, lk-d6d2ae58-4d1d-4c9f-8282-304368beccba, lk-ef4f5403-e1af-454e-9e3e-3148464036c2, lk-07faa13f-d975-4d69-8ddb-e170c6e878f4, lk-20b9db32-ba78-429b-8e2c-3d2daa9e7ab0, lk-4b5f52e6-c84b-41c2-b346-cf17f4ac4da6, lk-7f5f1785-9353-429a-91e7-9a598bafd168, lk-849c8580-7c9d-4845-a986-e24a5e657d3e, lk-99e809c7-50ea-43eb-aaf9-82afb0a0f830, lk-c0965c31-8f32-40eb-ba2a-b3f804540976, lk-2903c68b-2155-4ba4-aff8-0c869f27bea8, lk-2a2135ab-95dd-433b-9218-856ea3d5789a, lk-19c1db3b-6189-4221-94b5-e61f5046f56e, lk-336aed9e-f962-4e2c-999a-349d58774457, lk-51c6054a-1ade-4048-b70d-b61128cc1b66)

```text
Art. 32. Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken.
```

### collective-agreements-act-1968 p-6f9801d9ef90a1d85a94b6e4 (cited by lk-9a4b9d71-d7be-4442-a816-9feda8d5a654, lk-a8218031-50cb-4526-a771-1e9c6f7c786a, lk-d6d2ae58-4d1d-4c9f-8282-304368beccba, lk-ef4f5403-e1af-454e-9e3e-3148464036c2, lk-07faa13f-d975-4d69-8ddb-e170c6e878f4, lk-20b9db32-ba78-429b-8e2c-3d2daa9e7ab0, lk-4b5f52e6-c84b-41c2-b346-cf17f4ac4da6, lk-7f5f1785-9353-429a-91e7-9a598bafd168, lk-849c8580-7c9d-4845-a986-e24a5e657d3e, lk-99e809c7-50ea-43eb-aaf9-82afb0a0f830, lk-c0965c31-8f32-40eb-ba2a-b3f804540976, lk-2903c68b-2155-4ba4-aff8-0c869f27bea8, lk-2a2135ab-95dd-433b-9218-856ea3d5789a, lk-19c1db3b-6189-4221-94b5-e61f5046f56e, lk-336aed9e-f962-4e2c-999a-349d58774457, lk-51c6054a-1ade-4048-b70d-b61128cc1b66)

```text
Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd.
Wanneer een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding regelmatig wordt opgezegd, heft de Koning het besluit tot algemeen verbindend verklaring op met ingang van de datum waarop de overeenkomst een einde neemt.
```

### pc124-cao-2014-06-12-working-time-organisation p-2a7cc5943fd7a93f7153881a (context by lk-9a4b9d71-d7be-4442-a816-9feda8d5a654)

```text
Artikel 11. De Voorzitter van het Paritair comité Article 11. Le président de la Commission paritaire
brengt de werkgever binnen 8 dagen op de hoogte informe l'employeur dans les 8 jours de la décision
van de beslissing van het beperkt comité. arrêtée par le Comité restreint.
Indien binnen de in artikel 10 bedoelde termijn A défaut d'une décision dans le délai visé à l'article
geen beslissing wordt genomen, wordt de 10, la convention d'adhésion ou l'acte d'adhésion
toetredingsovereenkomst of -akte ais goedgekeurd est considéré comme ayant été approuvé.
beschouwd.
In geval van een gemotiveerde weigering tot En cas de refus motivé d'approbation dans le délai
goedkeuring binnen de in artikel 10 bedoelde visé à l'article 10, la convention ou l'acte
termijn, kan de toetredingsovereenkomst of -akte d'adhésion ne peuvent être considérés comme
niet worden beschouwd ais opgesteld in uitvoering ayant été établis en exécution de cette convention.
van deze overeenkomst.
Arbeidstijdorganisatie - CAO - 12/06/2014 - CCT - Organisation du temps de travail -5
Areme 7 4t 41/ .1e/A eeid:
Hoofdstuk 4 — Wijziging van de CAO van 22 Chapitre 4— Modification à la CCT du 22
december 2005 décembre 2005
```

### pc124-cao-2014-06-12-working-time-organisation p-119962e3159f3a08032b7d52 (cited by lk-9a4b9d71-d7be-4442-a816-9feda8d5a654)

```text
Artikel 12. Er wordt een artikel 53b1s toegevoegd Article 12. Un article 53bis est ajouté dans le
in Hoofdstuk 7 (Andere arbeidsregelingen) van de Chapitre 7 (Autres régimes de travail) de la CCT du
CAO van 22 december 2005. Dit artikel luidt ais 22 décembre 2005. Cet article est libellé comme
volgt: suit:
"Artikel 53bis. § 1. Bi] afwijking van artikel 4,2° van "Article 53bis. § 1 er. Par dérogation à l'article 4, 2°
de wet van 6 april 1960 betreffende de uitvoering de la loi du 6 avril 1960 concernant l'exécution de
van bouvvwerken, is het toegestaan om in de travaux de construction, il est permis dans les
ondernemingen zoals bedoeld in artikel 1 op entreprises visées à l'article 1 er d'occuper le
zaterdag studenten te werk te stellen die samedi des étudiants qui suivent un enseignement
bouwonderwijs volgen. Deze tewerkstelling heeft construction. Cette occupation s'effectue
plaats overeenkomstig de regels betreffende de conformément aux règles relatives à l'occupation
tewerkstelling van studenten, meer bepaald met des étudiants, notamment en ce qui concerne la
betrekking tot de veiligheidsreglementering. Een réglementation de la sécurité. Une CCT distincte
afzonderlijke CAO regelt de procedureregels en de détermine les règles de procédure et les modalités
bijzondere voorwaarden voor deze tewerkstelling." particulières relatives à cette occupation."
Hoofdstuk 5— Wijziging van de CAO van 27 Chapitre 5— Modification à la CCT du 27
november 2008 novembre 2008
```

### pc124-cao-2014-06-12-working-time-organisation p-62e7e8e2ccfe2933185c0027 (context by lk-9a4b9d71-d7be-4442-a816-9feda8d5a654)

```text
Artikel 13. ln het 2de lid van artikel 4 van de cao Article 13. Au 2ème alinéa de l'article 4 de la CCT
van 27 november 2008 worden de termen du 27 novembre 2008, les termes «arrêté royal du
`koninklijk besluit van 12 augustus 2008' vervangen 12 août 2008» sont remplacés par «arrêté royal du
door `koninklijk besluit van 12 juli 2009'. Deze 12 juillet 2009». Cette modification entre en vigueur
wijziging treedt in werking op de datum waarop het à la date d'entrée en vigueur de l'arrêté royal du 12
koninklijk besluit van 12 juli 2009 van kracht wordt. juillet 2009.
Hoofdstuk 6 — Geldigheidsduur Chapitre 6 — Durée de validité
```

### pc124-cao-2014-09-11-student-saturday-work p-cf18eb95d7fe5f774b8531f3 (cited by lk-a8218031-50cb-4526-a771-1e9c6f7c786a, lk-d6d2ae58-4d1d-4c9f-8282-304368beccba)

```text
Artikel 6. V66r de eerste tewerkstelling wordt Article 6. Avant la première occupation, une
een risicoanalyse uitgevoerd op basis van de analyse des risques basée sur la description de
functiebeschrijving (toolboxmeeting). Het la fonction (toolbox meeting) est effectuée.
uitvoeren van deze risicoanalyse wordt L'accomplissement de cette analyse des
bewezen door een document ondertekend door risques est attesté par un document signé par
de student. l'étudiant.
```

### pc124-cao-2022-02-10-rest-days p-bd68af8a082ff3d07fece8fc (cited by lk-ef4f5403-e1af-454e-9e3e-3148464036c2)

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

### pc124-cao-2022-02-10-rest-days p-3f393ad6fdbfe1edc9a604d4 (cited by lk-ef4f5403-e1af-454e-9e3e-3148464036c2)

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

### pc124-cao-2022-02-10-rest-days p-ac57612adb7813d35421d999 (cited by lk-ef4f5403-e1af-454e-9e3e-3148464036c2)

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

### pc124-cao-2022-02-10-rest-days p-c89af1ce21c86c717ef93d59 (context by lk-ef4f5403-e1af-454e-9e3e-3148464036c2)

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

### pc124-cao-2022-02-10-rest-days p-a30b534b88d30c600c4ab9a5 (context by lk-ef4f5403-e1af-454e-9e3e-3148464036c2)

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

### pc124-cao-2022-02-10-rest-days p-3fa9430cf8d5eb6e09a6ade9 (cited by lk-ef4f5403-e1af-454e-9e3e-3148464036c2)

```text
bepaalde duur. Ze treedt in werking op 1 januari déterminée. Elle entre en vigueur le 1er janvier 2023
2023 en verstrijkt op 31 december 2026. et expire le 31 décembre 2026.
cao Arbeidsduurverrnindering 2023-2026 -10/02/2022 - CCT Réduction de la durée de travail 2023-2026 - 7
```

### pc124-cao-2025-10-28-rest-days-2026 p-dad0d0d609ca2e400bb7eab3 (context by lk-ef4f5403-e1af-454e-9e3e-3148464036c2)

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

### pc124-cao-2025-10-28-rest-days-2026 p-055670c3c6fffe4e4de0a93b (cited by lk-ef4f5403-e1af-454e-9e3e-3148464036c2)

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

### pc124-cao-2025-10-28-rest-days-2026 p-727c9d178eacf98d951a0113 (context by lk-ef4f5403-e1af-454e-9e3e-3148464036c2)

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

### pc124-rest-days-cao-binding-2023-01-08 p-58bdec29b8a4fd7e2f51dab1 (context by lk-ef4f5403-e1af-454e-9e3e-3148464036c2)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers van de ondernemingen die onder het Paritair Comité voor het bouwbedrijf ressorteren en op de arbeiders die zij tewerkstellen.
In deze collectieve arbeidsovereenkomst verstaat men onder :
- "arbeiders" : de arbeiders en arbeidsters;
- "Constructiv" : het fonds voor bestaanszekerheid opgericht voor de sector van het bouwbedrijf (PC 124).
Deze collectieve arbeidsovereenkomst is eveneens van toepassing op de uitzendkrachten tewerkgesteld bij een onderneming bedoeld in het 1ste lid, en op het uitzendkantoor dat hen ter beschikking stelt.
HOOFDSTUK II. - Arbeidsduurvermindering
```

### pc124-rest-days-cao-binding-2023-01-08 p-558d216e861e8ce1106c92aa (cited by lk-ef4f5403-e1af-454e-9e3e-3148464036c2)

```text
Art. 2. Onverminderd het aantal rustdagen vastgesteld in toepassing van artikel 2 van het koninklijk besluit nr. 213 van 26 september 1983 betreffende de arbeidsduur in de ondernemingen die onder het Paritair Comité voor het bouwbedrijf ressorteren, hebben de bij artikel 1 bedoelde arbeiders recht op 6 rustdagen voor elk jaar in de periode 2023-2026.
Deze rustdagen moeten genomen worden op de volgende data :
Voor 2023 :
- Maandag 30 oktober 2023;
- Dinsdag 31 oktober 2023;
- Dinsdag 26 december 2023;
- Woensdag 27 december 2023;
- Donderdag 28 december 2023;
- Vrijdag 29 december 2023.
Voor 2024 :
- Maandag 23 december 2024;
- Dinsdag 24 december 2024;
- Donderdag 26 december 2024;
- Vrijdag 27 december 2024;
- Maandag 30 december 2024;
- Dinsdag 31 december 2024.
Voor 2025 :
- Dinsdag 23 december 2025;
- Woensdag 24 december 2025;
- Vrijdag 26 december 2025;
```

### pc124-rest-days-cao-binding-2023-01-08 p-e16b59d5dbe20a8084be7849 (cited by lk-ef4f5403-e1af-454e-9e3e-3148464036c2)

```text
- Maandag 29 december 2025;
- Dinsdag 30 december 2025;
- Woensdag 31 december 2025.
Voor 2026 :
- Woensdag 23 december 2026;
- Donderdag 24 december 2026;
- Maandag 28 december 2026;
- Dinsdag 29 december 2026;
- Woensdag 30 december 2026;
- Donderdag 31 december 2026.
```

### pc124-rest-days-cao-binding-2023-01-08 p-f690931e0c97c0c15ec3f688 (context by lk-ef4f5403-e1af-454e-9e3e-3148464036c2)

```text
Art. 3. Het is verboden de bij artikel 1 bedoelde arbeiders gedurende de bij artikel 2 bepaalde rustdagen tewerk te stellen.
In afwijking van dit verbod mogen de arbeiders gedurende deze rustdagen worden tewerkgesteld :
1° Wanneer de ondernemingen waarin ze tewerkgesteld zijn, gewoonlijk een periode van intense activiteit kennen op het ogenblik van de toekenning van de rustdagen;
2° Wanneer zij belast zijn met de klantendienst bij handelaars in bouwmaterialen, met uitzondering van het vervoer;
3° In de gevallen waar arbeid op zondag is toegestaan bij artikel 12 van de arbeidswet van 16 maart 1971.
```

### pc124-rest-days-cao-binding-2026-03-05 p-36804b13844d9867194b24b0 (context by lk-ef4f5403-e1af-454e-9e3e-3148464036c2)

```text
Art. 2. Deze collectieve arbeidsovereenkomst heeft tot doel de collectieve arbeidsovereenkomst van 10 februari 2022 betreffende de arbeidsduurvermindering (registratienummer : 172954/CO/124) te wijzigen wat betreft de rustdagen voor 2026.
HOOFDSTUK II. - Wijzigende bepalingen
```

### pc124-rest-days-cao-binding-2026-03-05 p-035ec41ab0312403a353a835 (cited by lk-ef4f5403-e1af-454e-9e3e-3148464036c2)

```text
Art. 3. Artikel 2, laatste lid van de voormelde collectieve arbeidsovereenkomst van 10 februari 2022 betreffende de arbeidsduurvermindering, wordt vervangen door de volgende bepaling :
"Voor 2026 :
Regime A :
- Dinsdag 7 april 2026;
- Woensdag 8 april 2026;
- Maandag 28 december 2026;
- Dinsdag 29 december 2026;
- Woensdag 30 december 2026;
- Donderdag 31 december 2026.
Regime B :
- Woensdag 29 april 2026;
- Donderdag 30 april 2026;
- Maandag 28 december 2026;
- Dinsdag 29 december 2026;
- Woensdag 30 december 2026;
- Donderdag 31 december 2026.
Het regime A is van toepassing op de arbeiders, bedoeld in artikel 1, die tewerkgesteld zijn in de vestigingseenheden, gelegen in het Vlaamse Gewest en in de gemeenten die behoren tot de Duitstalige Gemeenschap, van de ondernemingen bedoeld in artikel 1, behoudens afwijking bepaald op ondernemingsvlak overeenkomstig artikel 2/1 van deze collectieve arbeidsovereenkomst.
Het regime B is van toepassing op de arbeiders, bedoeld in artikel 1, die tewerkgesteld zijn in de vestigingseenheden, gelegen in het Waalse Gewest (met uitzondering van de gemeenten die behoren tot de Duitstalige Gemeenschap), van de ondernemingen bedoeld in artikel 1, behoudens afwijking bepaald op ondernemingsvlak overeenkomstig artikel 2/1 van deze collectieve arbeidsovereenkomst.
Voor de arbeiders, bedoeld in artikel 1, die tewerkgesteld zijn in de vestigingseenheden, gelegen in het Brusselse Hoofdstedelijk Gewest, van de ondernemingen bedoeld in artikel 1, wordt het toepasselijke regime (A of B) bepaald op ondernemingsvlak overeenkomstig artikel 2/2 van deze collectieve overeenkomst.".
```

### pc124-rest-days-cao-binding-2026-03-05 p-1a719c7fa7b86700863a2363 (context by lk-ef4f5403-e1af-454e-9e3e-3148464036c2)

```text
Art. 4. In de voormelde collectieve arbeidsovereenkomst van 10 februari 2022 wordt een artikel 2/1 ingevoegd dat als volgt luidt :
"Art. 2/1. Wanneer voor de rustdagen voor 2026 regime A of B van toepassing is volgens artikel 2 van deze collectieve arbeidsovereenkomst, kan op ondernemingsvlak gekozen worden voor de toepassing van het andere regime mits toepassing van de volgende modaliteiten :
- Indien er een syndicale afvaardiging aanwezig is in de onderneming, wordt dit samen in een schriftelijk akkoord met de syndicale afvaardiging beslist tegen 1 december 2025;
- Is er geen syndicale afvaardiging, dan moet de werkgever, indien hij het andere regime wenst toe te passen, daartoe een beslissing nemen vóór 1 december 2025 en een bericht met deze beslissing aanplakken in de lokalen van de onderneming vóór 15 december 2025;
- De werkgever stelt Constructiv in kennis van het akkoord of de beslissing om het andere regime toe te passen, volgens de modaliteiten bepaald door het beheerscomité bedoeld in artikel 21 van de statuten van Constructiv;
- Bij gebrek aan akkoord of beslissing om het andere regime toe te passen tegen de voormelde data, is het regime zoals bepaald in artikel 2 van deze collectieve arbeidsovereenkomst van toepassing.".
```

### pc124-rest-days-cao-binding-2023-01-08 p-65b01ed074b433d21263d8a5 (cited by lk-ef4f5403-e1af-454e-9e3e-3148464036c2)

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
Inhoudstafel van 0 x
Zoeken
Lijst
Numac : 2022034349
Publicatie van 30 maart 2023
2022034349
```

### pc124-rest-days-cao-binding-2023-01-08 p-6dbf8a6cb566fd52ddf2abdf (context by lk-ef4f5403-e1af-454e-9e3e-3148464036c2)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
8 JANUARI 2023. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 10 februari 2022, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de arbeidsduurvermindering (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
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

### pc124-conditions-cao-2011-binding-2012-09-20-b p-7e2d08947078792eb5449932 (cited by lk-07faa13f-d975-4d69-8ddb-e170c6e878f4, lk-4b5f52e6-c84b-41c2-b346-cf17f4ac4da6, lk-7f5f1785-9353-429a-91e7-9a598bafd168)

```text
Art. 24. In bepaalde gevallen kan men de loonbijslagen bepaald bij de artikelen 22 en 23 samenvoegen.
Het samenvoegen van de bijslagen is evenwel niet mogelijk voor de in eenzelfde artikel vermelde werken. Bovendien mag de samenvoeging van de loonbijslagen niet leiden tot een totaal bedrag dat 50 pct. van het normale loon overschrijdt.
Net als bij de artikelen 22 en 23 zijn deze loonbijslagen, wegens de bijzondere aard van deze werken, alleen maar verschuldigd voor de tijd waarin bedoelde werken inderdaad worden uitgevoerd.
HOOFDSTUK XI. - Beschermingskleding
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-d35f2fce6f441104bb384bc9 (cited by lk-07faa13f-d975-4d69-8ddb-e170c6e878f4, lk-7f5f1785-9353-429a-91e7-9a598bafd168)

```text
Art. 25. De werkgevers zijn verplicht beschermingskledij tegen regen en koude ter beschikking te stellen van de arbeiders die aan dergelijk weer zijn blootgesteld. De kledij moet de bescherming geven zoals bepaald in het ARAB, de Codex over het welzijn op het werk en de welzijnswet van 4 augustus 1996 en haar uitvoeringsbesluiten.
HOOFDSTUK XII. - Arbeid in opeenvolgende ploegen
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-1e59f9feb379e19c1b7ba894 (context by lk-07faa13f-d975-4d69-8ddb-e170c6e878f4, lk-20b9db32-ba78-429b-8e2c-3d2daa9e7ab0, lk-4b5f52e6-c84b-41c2-b346-cf17f4ac4da6, lk-7f5f1785-9353-429a-91e7-9a598bafd168, lk-849c8580-7c9d-4845-a986-e24a5e657d3e, lk-99e809c7-50ea-43eb-aaf9-82afb0a0f830, lk-c0965c31-8f32-40eb-ba2a-b3f804540976, lk-2903c68b-2155-4ba4-aff8-0c869f27bea8, lk-2a2135ab-95dd-433b-9218-856ea3d5789a)

```text
Artikel 1. § 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers van de ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf en op de arbeiders die zij tewerkstellen.
Onder "arbeiders" verstaat men : de arbeiders en ar- beidsters tewerkgesteld krachtens een arbeidsover- eenkomst voor werklieden, bedoeld in artikel 2 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten.
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-e8339f9fef16ab37d05bfbe6 (cited by lk-07faa13f-d975-4d69-8ddb-e170c6e878f4, lk-20b9db32-ba78-429b-8e2c-3d2daa9e7ab0, lk-4b5f52e6-c84b-41c2-b346-cf17f4ac4da6, lk-7f5f1785-9353-429a-91e7-9a598bafd168, lk-849c8580-7c9d-4845-a986-e24a5e657d3e, lk-99e809c7-50ea-43eb-aaf9-82afb0a0f830, lk-c0965c31-8f32-40eb-ba2a-b3f804540976, lk-2903c68b-2155-4ba4-aff8-0c869f27bea8, lk-2a2135ab-95dd-433b-9218-856ea3d5789a)

```text
§ 2. Deze collectieve arbeidsovereenkomst regelt de arbeidsvoorwaarden voor de periode van 1 januari 2009 tot 31 december 2010. Zij vervangt de collectieve arbeidsovereenkomsten van 21 juni 2007 en 14 mei 2009 betreffende de arbeidsvoorwaarden.
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-d0bb91de9c5c1a52346cfb3c (context by lk-07faa13f-d975-4d69-8ddb-e170c6e878f4, lk-20b9db32-ba78-429b-8e2c-3d2daa9e7ab0, lk-4b5f52e6-c84b-41c2-b346-cf17f4ac4da6, lk-7f5f1785-9353-429a-91e7-9a598bafd168, lk-849c8580-7c9d-4845-a986-e24a5e657d3e, lk-99e809c7-50ea-43eb-aaf9-82afb0a0f830, lk-c0965c31-8f32-40eb-ba2a-b3f804540976, lk-2903c68b-2155-4ba4-aff8-0c869f27bea8, lk-2a2135ab-95dd-433b-9218-856ea3d5789a)

```text
Art. 2. Onverminderd de bevoegdheid van de andere paritaire comités, zijn de arbeidsvoorwaarden bepaald in deze collectieve arbeidsovereenkomst ook van toepassing op de arbeiders in dienst van gedeelten van ondernemingen, zoals bedoeld in artikel 1, die werken uitvoeren die niet gerekend worden tot het bouwbedrijf, maar die in wezen bijdragen tot de verwezenlijking van de hoofdbedrijvigheid van die ondernemingen.
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-12ed61cf2ec46070a1b14e99 (cited by lk-07faa13f-d975-4d69-8ddb-e170c6e878f4, lk-20b9db32-ba78-429b-8e2c-3d2daa9e7ab0, lk-4b5f52e6-c84b-41c2-b346-cf17f4ac4da6, lk-7f5f1785-9353-429a-91e7-9a598bafd168, lk-849c8580-7c9d-4845-a986-e24a5e657d3e, lk-99e809c7-50ea-43eb-aaf9-82afb0a0f830, lk-c0965c31-8f32-40eb-ba2a-b3f804540976, lk-2903c68b-2155-4ba4-aff8-0c869f27bea8, lk-2a2135ab-95dd-433b-9218-856ea3d5789a)

```text
Art. 34. De werkgever neemt de kosten op zich die verbonden zijn aan de persoonlijke kaart voor het gebruik van de tachograaf. Indien de betrokken arbeider binnen de 5 jaar de onderneming verlaat of ontslagen wordt om dringende redenen, dan dient hij een deel van deze kost (pro rata temporis) terug te betalen.
HOOFDTUK XVIII. - Geldigheidsduur
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-37b83310721b7986d222f4a6 (cited by lk-07faa13f-d975-4d69-8ddb-e170c6e878f4, lk-20b9db32-ba78-429b-8e2c-3d2daa9e7ab0, lk-4b5f52e6-c84b-41c2-b346-cf17f4ac4da6, lk-7f5f1785-9353-429a-91e7-9a598bafd168, lk-849c8580-7c9d-4845-a986-e24a5e657d3e, lk-99e809c7-50ea-43eb-aaf9-82afb0a0f830, lk-c0965c31-8f32-40eb-ba2a-b3f804540976, lk-2903c68b-2155-4ba4-aff8-0c869f27bea8, lk-2a2135ab-95dd-433b-9218-856ea3d5789a)

```text
Art. 35. Deze collectieve arbeidsovereenkomst wordt gesloten voor een bepaalde duur. Ze treedt in werking op 1 januari 2009 en houdt op van kracht te zijn op 31 december 2010.
Zij vervangt de collectieve arbeidsovereenkomsten van 21 juni 2007 en 14 mei 2009 betreffende de arbeidsvoorwaarden.
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-466a897a879c0182a404f445 (context by lk-07faa13f-d975-4d69-8ddb-e170c6e878f4, lk-20b9db32-ba78-429b-8e2c-3d2daa9e7ab0, lk-4b5f52e6-c84b-41c2-b346-cf17f4ac4da6, lk-7f5f1785-9353-429a-91e7-9a598bafd168, lk-849c8580-7c9d-4845-a986-e24a5e657d3e, lk-99e809c7-50ea-43eb-aaf9-82afb0a0f830, lk-c0965c31-8f32-40eb-ba2a-b3f804540976, lk-2903c68b-2155-4ba4-aff8-0c869f27bea8, lk-2a2135ab-95dd-433b-9218-856ea3d5789a)

```text
Art. 36. In afwijking op artikel 35, 1ste lid heeft artikel 17, 3de lid van deze overeenkomst pas uitwerking nadat een koninklijk besluit in uitvoering van artikel 19 van de arbeidswet van 16 maart 1971 werd genomen op verzoek van het paritair comité.
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-8c6138092bfe9397c4fe90dc (cited by lk-07faa13f-d975-4d69-8ddb-e170c6e878f4, lk-20b9db32-ba78-429b-8e2c-3d2daa9e7ab0, lk-4b5f52e6-c84b-41c2-b346-cf17f4ac4da6, lk-7f5f1785-9353-429a-91e7-9a598bafd168, lk-849c8580-7c9d-4845-a986-e24a5e657d3e, lk-99e809c7-50ea-43eb-aaf9-82afb0a0f830, lk-c0965c31-8f32-40eb-ba2a-b3f804540976, lk-2903c68b-2155-4ba4-aff8-0c869f27bea8, lk-2a2135ab-95dd-433b-9218-856ea3d5789a)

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

### pc124-conditions-cao-2011-binding-2012-09-20-b p-7618c1e186327c29e78fd974 (context by lk-07faa13f-d975-4d69-8ddb-e170c6e878f4, lk-20b9db32-ba78-429b-8e2c-3d2daa9e7ab0, lk-4b5f52e6-c84b-41c2-b346-cf17f4ac4da6, lk-7f5f1785-9353-429a-91e7-9a598bafd168, lk-849c8580-7c9d-4845-a986-e24a5e657d3e, lk-99e809c7-50ea-43eb-aaf9-82afb0a0f830, lk-c0965c31-8f32-40eb-ba2a-b3f804540976, lk-2903c68b-2155-4ba4-aff8-0c869f27bea8, lk-2a2135ab-95dd-433b-9218-856ea3d5789a)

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

### collective-agreements-act-1968 p-36a9cc3e736c8903030147ce (context by lk-07faa13f-d975-4d69-8ddb-e170c6e878f4, lk-20b9db32-ba78-429b-8e2c-3d2daa9e7ab0, lk-4b5f52e6-c84b-41c2-b346-cf17f4ac4da6, lk-7f5f1785-9353-429a-91e7-9a598bafd168, lk-849c8580-7c9d-4845-a986-e24a5e657d3e, lk-99e809c7-50ea-43eb-aaf9-82afb0a0f830, lk-c0965c31-8f32-40eb-ba2a-b3f804540976, lk-2903c68b-2155-4ba4-aff8-0c869f27bea8, lk-2a2135ab-95dd-433b-9218-856ea3d5789a)

```text
Art. 34. De Koning kan het besluit tot algemeen verbindend verklaring geheel of gedeeltelijk opheffen, in de mate waarin de overeenkomst niet meer beantwoordt aan de toestand en de voorwaarden die de algemeen verbindend verklaring hebben verantwoord.
De Minister kan evenwel slechts dan de Koning voorstellen dit besluit op te heffen indien het paritair orgaan, waarin de overeenkomst werd gesloten, met deze opheffing zijn instemming betuigd heeft.
De Koning kan eveneens het besluit tot algemeen verbindend verklaring opheffen wanneer de overeenkomst een bepaling bevat die ingevolge artikel 9 of 10 nietig is. Is de nietigheid ontstaan na de inwerkingtreding van het besluit, dan wordt dit opgeheven met ingang van de datum waarop de nietigheid is ontstaan.
Indien de Minister overweegt aan de Koning voor te stellen het besluit op te heffen in toepassing van het bij het derde lid bepaalde, verwittigt hij vooraf het betrokken paritair orgaan.
HOOFDSTUK III. _ PARITAIRE COMITES.
AFDELING I. _ OPRICHTING EN BEVOEGDHEID.
```

### collective-agreements-act-1968 p-a3ad05756a53178d34f9bc2b (context by lk-07faa13f-d975-4d69-8ddb-e170c6e878f4, lk-20b9db32-ba78-429b-8e2c-3d2daa9e7ab0, lk-4b5f52e6-c84b-41c2-b346-cf17f4ac4da6, lk-7f5f1785-9353-429a-91e7-9a598bafd168, lk-849c8580-7c9d-4845-a986-e24a5e657d3e, lk-99e809c7-50ea-43eb-aaf9-82afb0a0f830, lk-c0965c31-8f32-40eb-ba2a-b3f804540976, lk-2903c68b-2155-4ba4-aff8-0c869f27bea8, lk-2a2135ab-95dd-433b-9218-856ea3d5789a, lk-19c1db3b-6189-4221-94b5-e61f5046f56e, lk-336aed9e-f962-4e2c-999a-349d58774457, lk-51c6054a-1ade-4048-b70d-b61128cc1b66)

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

### collective-agreements-act-1968 p-384076158ee5caffb9ca3388 (cited by lk-07faa13f-d975-4d69-8ddb-e170c6e878f4, lk-20b9db32-ba78-429b-8e2c-3d2daa9e7ab0, lk-4b5f52e6-c84b-41c2-b346-cf17f4ac4da6, lk-7f5f1785-9353-429a-91e7-9a598bafd168, lk-849c8580-7c9d-4845-a986-e24a5e657d3e, lk-99e809c7-50ea-43eb-aaf9-82afb0a0f830, lk-c0965c31-8f32-40eb-ba2a-b3f804540976, lk-2903c68b-2155-4ba4-aff8-0c869f27bea8, lk-2a2135ab-95dd-433b-9218-856ea3d5789a, lk-19c1db3b-6189-4221-94b5-e61f5046f56e, lk-336aed9e-f962-4e2c-999a-349d58774457, lk-51c6054a-1ade-4048-b70d-b61128cc1b66)

```text
Art. 19. De overeenkomst is bindend voor :
1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;
2. de organisaties en werkgevers die tot de overeenkomst toetreden en de werkgevers die lid van die organisaties zijn, vanaf de toetreding;
3. de werkgevers die lid worden van een gebonden organisatie, vanaf de datum van hun lidmaatschap;
4. alle werknemers van een gebonden werkgever.
```

### collective-agreements-act-1968 p-f7af872a5b2e30a00d83a99b (context by lk-07faa13f-d975-4d69-8ddb-e170c6e878f4, lk-20b9db32-ba78-429b-8e2c-3d2daa9e7ab0, lk-4b5f52e6-c84b-41c2-b346-cf17f4ac4da6, lk-7f5f1785-9353-429a-91e7-9a598bafd168, lk-849c8580-7c9d-4845-a986-e24a5e657d3e, lk-99e809c7-50ea-43eb-aaf9-82afb0a0f830, lk-c0965c31-8f32-40eb-ba2a-b3f804540976, lk-2903c68b-2155-4ba4-aff8-0c869f27bea8, lk-2a2135ab-95dd-433b-9218-856ea3d5789a, lk-19c1db3b-6189-4221-94b5-e61f5046f56e, lk-336aed9e-f962-4e2c-999a-349d58774457, lk-51c6054a-1ade-4048-b70d-b61128cc1b66)

```text
Art. 20. Wanneer een onderneming geheel of gedeeltelijk wordt overgedragen, moet de nieuwe werkgever de overeenkomst die de vroegere werkgever bond, eerbiedigen totdat zij ophoudt uitwerking te hebben.
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-951be539ae8cb7fcb2d451af (context by lk-20b9db32-ba78-429b-8e2c-3d2daa9e7ab0, lk-99e809c7-50ea-43eb-aaf9-82afb0a0f830)

```text
Art. 33. De kosten die verbonden zijn aan de geneeskundige schifting en het geneeskundig toezicht op de bestuurders van motorvoertuigen, ingesteld door het koninklijk besluit van 23 maart 1998 (Belgisch Staatsblad van 30 april 1998), worden gedragen door de werkgever. De administratieve kost wordt terugbetaald door de werknemer, indien hij de onderneming vrijwillig verlaat of ontslagen wordt omwille van dringende reden binnen het jaar van het bekomen van het bewijs.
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

### pc124-conditions-cao-2011-binding-2012-09-20-b p-594f940538117a3cc870862a (context by lk-7f5f1785-9353-429a-91e7-9a598bafd168)

```text
Art. 26. Bij het berekenen van de vergoeding voor ploegwerk, wordt enkel rekening gehouden met het tijdstip van het etmaal waarop de werken worden uitgevoerd.
Ongeacht de benaming van de verschillende ploegen en ongeacht het uur waarop het werk wordt aangevat of beéindigd, worden de uurprestaties tussen :
- 6 en 14 uur betaald tegen 110 pct. van het loon;
- 14 en 22 uur betaald tegen 110 pct. van het loon;
- 22 en 6 uur betaald tegen 125 pct. van het loon.
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-c374e5b2223a6ab3f38cda67 (context by lk-849c8580-7c9d-4845-a986-e24a5e657d3e)

```text
Art. 7. Categorie II
Tot de categorie II behoren de arbeiders die niet volledig vertrouwd zijn met één der in de artikelen 9 en 10 opgesomde beroepen.
Behoren verder tot deze categorie : de arbeiders die bij de uitvoering van hun gewoon werk enige vaardigheid aan de dag leggen.
Onder meer worden volgende taken door de arbeiders van categorie II uitgeoefend :
- Algemene bouwwerken : aanstampers van kasseiwerken; bestuurders van betonmengmachines; dekapeerders met zandstraal; gasfitters; gewone betonwerkers; gewone polijsters van beton; grondwerkers; helpermetselaars; helpers-mijnleggers; helpers-ovenmetsers; helpers-plafonneerders; marmerpolijsters; nivelleerders-voorbereiders der bekisting (wegenwerken); slopers; spoorleggers; teerders; voegleggers bij stampmachines (wegenwerken); voorbereiders van gegoten asfalt;
- Werken in samengeperste lucht : boutenklinkers; cementspuiters; loodmateerders;
- Afbraak en/of verwijdering van asbest of van asbesthoudende materialen : arbéiders die specifieke beschermingsmiddelen gebruiken en die blootgesteld zijn aan het asbestrisico;
- Allerlei : bedieners van eenvoudige hijstoestellen; stokers van vaste of beweegbare stoommachines; voerlui.
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-c43150ef7933588ce4664905 (cited by lk-849c8580-7c9d-4845-a986-e24a5e657d3e)

```text
Art. 8. Categorie II A
Tot de categorie II A behoren de arbeiders bedoeld in artikel 7 die naar het oordeel van de werkgever blijk geven van een meer dan gemiddelde bekwaamheid.
ln de ondernemingen van marmerbewerking en in de ondernenningen waar witte en blauwe steen wordt gehouwen, worden de arbeiders zoals bedoeld in artikel 7 beschouwd als arbeiders van de categorie II A.
De chauffeurs van bedrijfsvoertuigen met een laadvermogen van minder dan 18 ton worden beschouwd ais arbeiders van de categorie II A.
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-ae6897cb1eee89d4cde37bbf (cited by lk-849c8580-7c9d-4845-a986-e24a5e657d3e)

```text
Art. 9. Categorie III
Tot de categorie Ill behoren de arbeiders die hun vak grondig kennen, welke kennis slechts verworven wordt dankzij een ernstige leertijd in de werkplaats, op de bouwplaats of in een vakschool, en dit vak sedert tenminste drie jaar met een normale vaardigheid en een normaal rendement uitoefenen.
Dit driejarig tijdvak kan naar het oordeel van de werkgever worden verminderd :
- voor de arbeiders die in het bezit zijn van een einddiploma, uitgereikt door een vakschool;
- voor de afbrekers en verwijderaars van asbest of van asbesthoudende materialen.
Voor zover aan bovenvermelde eisen is voldaan, worden onder meer volgende taken en beroepen door arbeiders van de categorie III uitgeoefend :
- Algemene bouwwerken : asfaltwerkers; asfalthakkers en asfalt-profielmeters van koolwaterstofbeton; bestuurders van mixer-wagen; bestuurders van een voertuig met grindzuiger; betonpolijstersspecialisten; betonwerkerspecialisten; bevloerders; bouwslopers-specialisten; bestuurders van stampen trilmachines voor wegenwerken; bouwbeeldhouwers; behangers; cementeerders; gidsen van de bedienaar van grondwerkrriachines; gipsvormers en kartonneerders; glazenmakers voor gewoon of kunstglas en spiegelplaatsers; heiers; ijzervlechters; kasseiers; lei- of pannendekkers; leggers-nivelleerders van waterleidingen; loodgieters-zinkbewerkers; marmerhouwers, marmermoeleerders en -plaatsers; metselaars; mijnleggers; mijnontstekers; monteerders van verluchtingsinstallaties; monteerders van thermische isolatie; mozaïekbewerkers; nivelleerders-spoorleggers; nivelleerders en leggers van kantstenen voor wegenwerken; paklaagzetters; parketleggers; plafonneerders; putgravers-beschoeiers; rioolkolkleggers-nivelleerders; rioolleggers-nivelleerders; rolluikmakers; smeden; schrijnwerkers; steigermakers; schilders; steenhouwers van witte of blauwe steen; tegelleggers; timmerlieden; timmerlieden-bekisters; timmerlieden voor galerijen; trapmakers; voegers; wittesteenzagers; zelfstandig werkende zager-bereider van stenen volgens plan;
- Werken in samengeperste lucht : sasmeester (voor het versassen van personeel); aangestelden voor de erektor; ringplaatsers; duikers;
- Allerlei : boorders (putten); kraanmannen; machinisten van mechanische werktuigen; machinisten van locomotieven; mecaniciens voor het onderhoud; monteerders van pylonen; peilers; plaatsers van bliksemafleiders.
De bestuurders van motorvoertuigen met een nuttig draagvermogen van 18 ton en meer worden gelijkgesteld met arbeiders van de categorie III. De bestuurders van de andere vrachtwagens worden eveneens gelijkgesteld met arbeiders van de categorie III als zij tenminste 3 jaren ervaring hebben.
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-a1141c34aa668671e87f6589 (context by lk-849c8580-7c9d-4845-a986-e24a5e657d3e)

```text
Art. 12. Graad van beroepsbekwaamheid van de arbeiders die zekere taken of functies eigen aan het werk van stortklaar beton uitvoeren.
De taken en functies van de arbeiders die zich bezighouden met de bereiding of het vervoer van stortklaar beton en met het onderhoud worden beloond aan het niveau dat tegenover hun kwalificatie staat :
a) arbeiders die zich bezighouden met de bereiding en/of vervoer van stortklaar beton :
- categorie I : werklui belast met het schoonmaken van binnenplaatsen, lokalen, eetzalen, sanitair, transportbanden en garages;
- categorie II : laders, lossers;
- categorie III : hulp bij de productie, hulp bij de pomp, hulplaborant, nieuwkomers in het beroep van betonmixerchauffeur en pompbedienaar;
- categorie IV : betonmixerchauffeur en pompbedienaar, na 1 jaar ervaring in dit beroep op voorwaarde dat het attest van betonmixer-chauffeur en/of pompbedienaar werd behaald. De nieuwkomers die gedurende hun eerste jaar ervaring in deze functie niet werden ingeschreven in de opleiding om het bedoelde attest te halen, gaan automatisch over naar categorie IV;
- categorie IV : chauffeur bulldozer, kraanmachinist, doseerder, dispatcher, geschoolde laborant met een erkend certificaat in de basiskennis in de betontechnologie;
- leidinggevend personeel : zie artikel 20.
b) arbeiders voor het onderhoud :
- minstens categorie III (te bepalen door de onderneming naar gelang de bekwaamheid) : beginnend mecanicien, invetter;
- categorie IV : mecanicien, algemeen mecanicien;
- minstens categorie IV (te bepalen door de onderneming naar gelang de bekwaamheid) : bivalent mecanicien, mecanicien elektricien, mecanicien dieselist;
- leidinggevend personeel : zie artikel 20.
c) schippermotoristen : categorie IV (cf. aanvullende overeenkomst baggerwerken).
HOOFDSTUK IV. - Beoordeling van de beroepsbekwaamheid
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-726327e3332f7b2666196682 (cited by lk-849c8580-7c9d-4845-a986-e24a5e657d3e)

```text
Art. 13. Alleen de werkgever oordeelt de graad van beroepsbekwaamheid van ieder bij hem in dienst zijnde arbeider. De werkgever bepaalt ook het hiermee overeenstemmende loon op grond van de schaal der regelingslonen.
HOOFDSTUK V. - Koppeling aan het gezondheldsindexcljfer
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-27500b15bb47e5557b584b78 (context by lk-849c8580-7c9d-4845-a986-e24a5e657d3e)

```text
Art. 14. De in artikel 4 opgenomen nninimumlonen worden per kwartaal aangepast aan de evolutie van het gezondheidsindexcijfer waarbij het indexpercentage gelijk is aan de breuk van het gemiddelde van de eerste twee maanden van het laatste kwartaal gedeeld door het gemiddelde van de eerste twee maanden van het voorlaatste kwartaal, hetzij :
a) de minimumlonen voor het 1ste kwartaal (januari, februari, maart) worden verkregen door de minimumlonen van het 4de kwartaal te vermenigvuldigen met het gemiddelde van de viermaandelijkse indexcijfers voor oktober en november gedeeld door het gemiddelde van de viermaandelijkse indexcijfers voor juli en augustus;
b) de minimumlonen voor het 2de kwartaal (april, mei, juni) worden verkregen door de minimumlonen van het 1ste kwartaal te vermenigvuldigen met het gemiddelde van de viermaandelijkse indexcijfers voor januari en februari gedeeld door het gemiddelde van de viermaandelijkse indexcijfers voor oktober en november;
c) de minimumlonen voor het 3de kwartaal (juli, augustus, september) worden verkregen door de minimumlonen van het 2de kwartaal te vermenigvuldigen met het gemiddelde van de viermaandelijkse indexcijfers voor april en mei gedeeld door het gemiddelde van de viermaandelijkse indexcijfers voor januari en februari;
d) de minimumlonen voor het 4de kwartaal (oktober, november, december) worden verkregen door de minimumlonen van het 3de kwartaal te vermenigvuldigen met het gemiddelde van de viermaandelijkse indexcijfers van juli en augustus gedeeld door het gemiddelde van de viermaandelijkse indexcijfers voor april en mei.
Indien het resultaat van deze berekening een negatief bedrag geeft, wordt dit bedrag niet toegepast, maar verrekend met het volgend kwartaal. In dit geval worden de minimumlonen van dat volgend kwartaal aangepast, rekening houdend met liet feit dat de noemer van de breuk gevormd wordt door de noemer dienstig voor de berekening van de lonen van het voorgaand kwartaal.
Het op deze wijze verkregen uurloon, wordt afgerond tot op drie decimalen volgens volgende methode :
- indien de vierde decimaal gelijk is aan of kleiner dan 4, blijft de derde decimaal ongewijzigd;
- indien de vierde decimaal gelijk is aan of hoger dan 5, wordt de derde decimaal met één eenheid vermeerderd.
HOOFDSTUK VI. - Verschillende modaliteiten
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-5447b9a1501850c1f4d35b94 (context by lk-849c8580-7c9d-4845-a986-e24a5e657d3e)

```text
Art. 10. Categorie IV
Tot de categorie IV behoren de arbeiders wier beroepsbekwaamheid kennelijk hoger ligt dan die van de arbeiders van categorie III.
Hun aantal ten opzichte van het totaal der arbeiders kan variëren naar gelang van de beschouwde beroepen, onder meer :
a) in de ruwbouwondernemingen kan het aantal arbeiders van de categorie IV de verhouding van één op vijf tewerkgestelde arbeiders overtreffen, ongeacht de beroepsbekwaamheid van deze laatsten.
De arbeiders die de onderstaande machines besturen, dienen evenwel, wanneer de machines een vermogen ontwikkelen van minstens 50 PK, het loon van de arbeider van categorie IV te krijgen, als zij minstens twee jaar praktijk hebben (de praktijkperiode wordt tot één jaar teruggebracht voor arbeiders die in centra voor bestuurders van machines van burgerlijke bouwkunde erkend door het "Fonds voor Vakopleiding voor het bouwbedrijf", met succes vakcursussen of cursussen voor versnelde beroepsopleiding hebben gevolgd) :
- asfaltgietmachines met doseerinrichting en silo's;
- drukwalsen op ballast banden, motorisch aangedreven of gesleept;
- dieseldumpers;
- emmergraafmachines op rupsbanden, diesel of elektrisch;
- portaalkranen;
- torenkranen met een minimumcapaciteit van 50 ton/meter;
- wegenschaafmachines voor koolwaterstofverhardingen;
- dieselmotorscrapers met 2 of 3 assen, zelfladers, diesel of elektrisch;
- nivelleermachines met dieselmotor;
- lepelexcavatoren, grijpers of draglines, op rupsbanden, elektrisch, diesel of dieselelektrisch;
- lepelexcavatoren, grijpers of draglines op vrachtwagen gemonteerd;
- hydraulische bediende lepelexcavatoren en graafmachines, op rupsbanden of op vrachtwagen gemonteerd;
- grondverplaatsers en dieselladers, op rupsbanden of luchtbanden;
- duwtractoren op luchtbanden;
- dieselwalsrollen (type "driewieler" of "tandem") met gladde loopvlakken, motorisch aangedreven trilwalsen met gladde loopvlakken;
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-d6695e47b10aa76b3a5ed4f9 (context by lk-99e809c7-50ea-43eb-aaf9-82afb0a0f830)

```text
§ 8. Er wordt aanbevolen om in de ondernemingen een mobiliteitsplan op te stellen in overleg met de syndicale delegatie en de werknemers.
De werkgever zal de principes opstellen voor het vervoer van de arbeiders naar de bouwplaatsen, waarbij zal rekening gehouden worden met volgende elementen : de plaats van de bouwplaats, de woonplaats van de arbeiders en de competenties nodig op de bouwplaats.
HOOFDSTUK XVI. - Kost en huisvesting
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-4d2263afde0ba370210ec1a6 (cited by lk-99e809c7-50ea-43eb-aaf9-82afb0a0f830)

```text
Art. 31. Wanneer de arbeider werkzaam is op een werkplaats die zo ver van zijn woonplaats verwijderd is, dat hij onmogelijk dagelijks naar huis kan terugkeren, moet de werkgever hem naar behoren kost en huisvesting verstrekken.
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-6a4a821b7c6a9c30383e7bf5 (cited by lk-99e809c7-50ea-43eb-aaf9-82afb0a0f830)

```text
Art. 32. De werkgever kan zich door uitkering van een vergoeding voor kost en huisvesting per werkdag, van de verplichting voorzien bij artikel 31 kwijten.
De vergoedingen geldig vanaf 1 januari 2009 bedragen :
- huisvestingsvergoeding : 11,55 EUR;
- kostvergoeding : 23,81 EUR.
Deze bedragen worden bij het begin van elk kwartaal aangepast aan de evolutie van het indexcijfer der consumptieprijzen. De nieuwe bedragen van de vergoedingen zijn gelijk aan de basisbedragen vermenigvuldigd met het nieuwe indexcijfer en gedeeld door het aanvangsindexcijfer.
Voor de toepassing van het 3de lid wordt verstaan onder :
- basisbedragen : de bedragen geldig op 1 januari 2009;
- het nieuwe indexcijfer : het gemiddelde van de indexcijfers van de consumptieprijzen voor de eerste 2 maanden van het kwartaal voorgaand aan het kwartaal waarin de aanpassing gebeurt;
- het aanvangsindexcijfer : 112,525.
Het bedrag van die vergoedingen wordt evenwel slechts aangepast wanneer de koppeling aan het indexcijfer volgende weerslag heeft :
a) verhoging of verlaging met 0,02 EUR voor de huisvestingsvergoeding;
b) verhoging of verlaging met 0,05 EUR voor de kostvergoeding.
HOOFDSTUK XVII. - Kosten verbonden
aan medische schifting en tachograaf
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-ee090cfdca404488847aa2e8 (context by lk-c0965c31-8f32-40eb-ba2a-b3f804540976)

```text
Art. 28. 's Nachts gepresteerde uren tussen 22 en 6 uur worden betaald tegen 125 pct. van het loon.
ln dit geval wordt er eveneens een half uur dienstonderbreking voor schafttijd toegekend, zonder loonverlies.
Voor de werken die de invloed van de getijden ondergaan (zoals werken aan dijken en golfbrekers), worden de 's ochtends tussen 6 en 7 uur en 's avonds tussen 18 en 22 uur gepresteerde uren betaald tegen 115 pct. van het loon.
Deze bepaling mag echter niet tot gevolg hebben dat het bedrag vermindert van hetgeen de werkgever tot hiertoe in het kader van de beschikkingen eigen aan de onderneming, toekende.
HOOFDSTUK XIV. - Gereedschap
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-2a779b891fc0aace5e1de871 (cited by lk-c0965c31-8f32-40eb-ba2a-b3f804540976)

```text
Art. 29. A. Vergoeding voor slijtage aan gereedschap
1° Een vergoeding voor slijtage aan gereedschap ten belope van 0,04 EUR per uur werkelijke arbeid, dient uitgekeerd te worden aan de marmerbewerkers en steenhouwers, die in het bezit zijn van het gereedschap, vermeld in de lijsten die op hen betrekking hebben.
2° Een vergoeding voor slijtage aan gereedschap ten belope van 0,04 EUR per uur werkelijke arbeid dient uitgekeerd te worden aan de schrijnwerkers, timmerlieden en trapmakers, werkzaam in een schrijnwerkerij, en in het bezit van het gereedschap, vermeld in de lijsten die op hen betrekking hebben.
3° Een vergoeding wegens slijtage aan gereedschap ten belope van 0,04 EUR per uur werkelijke arbeid dient uitgekeerd te worden aan de loodgieters-zinkbewerkers die in het bezit zijn van het in goede staat verkerende gereedschap, vermeld in de lijst die op hen betrekking heeft.
4° Een vergoeding wegens slijtage aan gereedschap ten belope van 0,035 EUR per uur werkelijke arbeid dient uitgekeerd te worden aan de stukadoors die in het bezit zijn van het gereedschap vermeld in de lijst die op hen betrekking heeft.
5° Een vergoeding wegens slijtage aan gereedschap ten belope van 0,04 EUR per uur werkelijke arbeid dient uitgekeerd te worden aan de timmerlieden en timmerlieden-bekisters van ruwbouwondernemingen, die op de bouwplaats in het bezit zijn van het gereedschap vermeld in de lijst die op hen betrekking heeft.
6° Een vergoeding wegens slijtage aan gereedschap ten belope van 0,035 EUR per uur werkelijke arbeid dient uitgekeerd te worden aan de metselaars die op de bouwplaats in het bezit zijn van het gereedschap vermeld in de lijst die op hen betrekking heeft.
7° Een vergoeding wegens slijtage aan gereedschap ten belope van 0,04 EUR per uur werkelijke arbeid dient uitgekeerd te worden aan de witsteenzagers en -houwers, beeldhouwers en beeldhouwers ornamentwerkers, die met eigen gereedschap werken.
8° Een vergoeding wegens slijtage aan gereedschap ten belope van 0,035 EUR per uur werkelijke arbeid dient uitgekeerd te worden aan de bevloerders die in het bezit zijn van het gereedschap vermeld in de lijst die op hen betrekking heett.
De gereedschapslijsten waarvan hierboven sprake zijn die welke het voorwerp uitmaken van artikel 3 van de beslissing van 27 juni 1963 van het Paritair Comité voor het bouwbedrijf, algemeen verbindend verklaard bij koninklijk besluit van 5 september 1963 (Belgisch Staatsblad van 21 september 1963).
De betaling van de vergoeding wegens slijtage aan gereedschap wordt afhankelijk gesteld van het bezitten van alle in de lijst opgenomen werktuigen.
Het gebeurlijk ontbreken van bepaalde werktuigen die niet noodzakelijk zijn voor het uitvoeren van een werk op een bepaalde dag, mag geen reden betekenen om de vergoeding niet te betalen.
De vergoedingen moeten tweemaal per jaar worden uitgekeerd : dit wil zeggen respectievelijk op 15 april en 15 oktober (wanneer de arbeider niet meer tot het bedrijf behoort, dient men hem het verschuldigde bedrag uit te betalen tegelijk met de eindloonafrekening).
B. Verlening van gereedschap
De ruwbouwondernemingen zijn verplicht aan de grondwerkers en ijzervlechters aile gereedschappen ter hand te stellen die zij voor hun werk nodig hebben.
HOOFDSTUK XV. - Tegemoetkoming in de reiskosten
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-1f818e33ccb88efcb4e78851 (context by lk-c0965c31-8f32-40eb-ba2a-b3f804540976, lk-2a2135ab-95dd-433b-9218-856ea3d5789a)

```text
Art. 30. § 1. De verplaatsingen die de arbeiders moeten doen tussen hun woonplaats en de sociale zetel of de plaats van tewerkstelling dienen te gebeuren op eigen kracht uitgezonderd indien de werkgever voor deze verplaatsingen een voertuig ter beschikking stelt.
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

### pc124-conditions-cao-2011-binding-2012-09-20-b p-c5eb559f06afd76bed146dd6 (cited by lk-2a2135ab-95dd-433b-9218-856ea3d5789a)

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

### pc124-conditions-cao-2011-binding-2012-09-20-b p-4bd96010e20d8ce837fc9b75 (context by lk-2a2135ab-95dd-433b-9218-856ea3d5789a)

```text
29 18,35 1,2789 3,1204
30 18,70 1,3230 3,2280
31 19,05 1,3671 3,3356
32 19,40 1,4112 3,4432
33 19,75 1,4553 3,5508
34 20,10 1,4994 3,6584
35 20,85 1,5435 3,7660
36 21,60 1,5876 3,8736
37 21,60 1,6317 3,9812
38 21,60 1,6758 4,0888
39 21,95 1,7199 4,1964
40 22,30 1,7640 4,3040
41 22,65 1,8081 4,4116
42 23,00 1,8522 4,5192
43 23,70 1,8963 4,6268
44 24,40 1,9404 4,7344
45 24,70 1,9845 4,8420
46 25,00 2,0286 4,9496
47 25,50 2,0727 5,0572
48 26,00 2,1168 5,1648
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-281f185e4acb9a6f71a21801 (context by lk-2a2135ab-95dd-433b-9218-856ea3d5789a)

```text
130 72,00 10,6340
131 74,00 10,7158
132 74,00 10,7976
133 74,00 10,8794
134 74,00 10,9612
135 74,00 11,0430
136 76,00 11,1248
137 76,00 11,2066
138 76,00 11,2884
139 76,00 11,3702
140 76,00 11,4520
141 78,00 11,5338
142 78,00 11,6156
143 78,00 11,6974
144 78,00 11,7792
145 78,00 11,8610
146 81,00 11,9428
147 81,00 12,0246
148 81,00 12,1064
149 81,00 12,1882
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-96bee57af2769aa29afad7d3 (cited by lk-2a2135ab-95dd-433b-9218-856ea3d5789a)

```text
150 81,00 12,2700
Gezien om te worden gevoegd bij het koninklijk besluit van 20 september 2012.
De Minister van Werk,
Mevr. M. DE CONINCK
Bijlage 4 aan de collectieve arbeidsovereenkomst van 13 oktober 2011, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de arbeidsvoorwaarden 2009-2010
Barema B. Arbeiders die zich met andere
vervoermiddelen verplaatsen (geldig vanaf 1 juli 2009)
Afstand in km Dagelijkse verplaatsing Mobiliteitsvergoeding
Bedrag per dag
Werkelijke totale afstand per dag* Bedrag per week Passagier Bestuurder
Distance en km Déplacement quotidien Indemnité de mobilité
Montant par jour
Distance totale réelle par jour* Montant par semaine Passager Chauffeur
1 0,1237
2 0,2474
3 0,3711
4 0,4948
5 0,6185
6 0,7422
7 0,8659
```

### pc124-conditions-cao-2011-binding-2012-09-20-b p-a9b4f0f18d5ffd8ea7c57d2e (context by lk-2a2135ab-95dd-433b-9218-856ea3d5789a)

```text
8 0,9896
9 1,1133
10 11,00 0,4850 1,2370
11 11,35 0,5335 1,3607
12 11,70 0,5820 1,4844
13 12,05 0,6305 1,6081
14 12,40 0,6790 1,7318
15 12,75 0,7275 1,8555
16 13,10 0,7760 1,9792
17 13,80 0,8245 2,1029
18 14,50 0,8730 2,2266
19 14,85 0,9215 2,3503
20 15,20 0,9700 2,4740
21 15,55 1,0185 2,5977
22 15,90 1,0670 2,7214
23 16,25 1,1155 2,8451
24 16,60 1,1640 2,9688
25 16,95 1,2125 3,0925
26 17,30 1,2610 3,2162
27 17,65 1,3095 3,3399
```

### pc124-training-employment-cao-2021-12-16 p-da070d52527e8f0f112e3eb7 (cited by lk-19c1db3b-6189-4221-94b5-e61f5046f56e, lk-336aed9e-f962-4e2c-999a-349d58774457)

```text
Artikel 40. De meester-mentor is verplicht alle Article 40. Le maître-mentor est tenu de
noodzakelijke initiatieven te nemen voor de développer toutes les actions nécessaires à la
praktische en theoretische opleiding van de formation pratique et théorique de l'ouvrier dont il
arbeider waarvoor hij instaat. a la responsabilité.
```

### pc124-training-employment-cao-2021-12-16 p-054a5e0c9242b579be43934f (cited by lk-19c1db3b-6189-4221-94b5-e61f5046f56e, lk-336aed9e-f962-4e2c-999a-349d58774457)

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

### pc124-training-employment-cao-2021-12-16 p-cabef91df7cc445049761c0b (context by lk-19c1db3b-6189-4221-94b5-e61f5046f56e)

```text
Artikel 42. §1. Ten laatste binnen de 30 dagen Article 42. §1er• Une annexe au contrat de travail
vanaf het begin van het mentortraject wordt een est établie au plus tard dans les 30 jours du début
bijlage bij de arbeidsovereenkomst opgemaakt. du trajet d'accompagnement. Cette annexe est
Deze bijlage wordt door de werkgever, de arbeider signée par l'employeur, l'ouvrier et Constructiv.
en Constructiv ondertekend.
```

### pc124-training-employment-cao-2021-12-16 p-dbc951de9dbd883139962086 (context by lk-19c1db3b-6189-4221-94b5-e61f5046f56e, lk-336aed9e-f962-4e2c-999a-349d58774457, lk-51c6054a-1ade-4048-b70d-b61128cc1b66)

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

### pc124-training-employment-cao-2021-12-16 p-24eb0f022bb574667f1d0703 (cited by lk-19c1db3b-6189-4221-94b5-e61f5046f56e, lk-336aed9e-f962-4e2c-999a-349d58774457, lk-51c6054a-1ade-4048-b70d-b61128cc1b66)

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

### pc124-cao-2023-06-26-training-employment p-9e70c505d1ebf27a9aeb4366 (cited by lk-19c1db3b-6189-4221-94b5-e61f5046f56e)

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

### pc124-cao-2023-06-26-training-employment p-56375bf9e2c1c74657e012ea (context by lk-19c1db3b-6189-4221-94b5-e61f5046f56e)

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

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-d23c1f7b072a5a3b99b2cf34 (cited by lk-19c1db3b-6189-4221-94b5-e61f5046f56e, lk-336aed9e-f962-4e2c-999a-349d58774457, lk-51c6054a-1ade-4048-b70d-b61128cc1b66)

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

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-eb3a2d1677a64b7bcf231253 (context by lk-19c1db3b-6189-4221-94b5-e61f5046f56e, lk-336aed9e-f962-4e2c-999a-349d58774457, lk-51c6054a-1ade-4048-b70d-b61128cc1b66)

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

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-b44c42ae752b8896aed383dc (cited by lk-19c1db3b-6189-4221-94b5-e61f5046f56e, lk-336aed9e-f962-4e2c-999a-349d58774457, lk-51c6054a-1ade-4048-b70d-b61128cc1b66)

```text
Artikel 1. Algemeen verbindend worden verklaard :
a) de als bijlage 1 overgenomen collectieve arbeidsovereenkomst van 16 december 2021, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de organisatie van opleidings- en tewerkstellingsstelsels;
b) de als bijlage 2 overgenomen collectieve arbeidsovereenkomst van 12 mei 2022, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 16 december 2021 betreffende de organisatie van opleidings- en tewerkstellingsstelsels.
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-a17050e697340b125590ae0d (cited by lk-19c1db3b-6189-4221-94b5-e61f5046f56e, lk-336aed9e-f962-4e2c-999a-349d58774457, lk-51c6054a-1ade-4048-b70d-b61128cc1b66)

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

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-eac2f8ce51a973bfacd70aed (context by lk-19c1db3b-6189-4221-94b5-e61f5046f56e, lk-336aed9e-f962-4e2c-999a-349d58774457, lk-51c6054a-1ade-4048-b70d-b61128cc1b66)

```text
Artikel 1. Deze overeenkomst is van toepassing op de werkgevers van de ondernemingen die onder het Paritair Comité voor het bouwbedrijf ressorteren en op de arbeiders die zij tewerkstellen.
Onder "arbeiders" wordt verstaan : de arbeiders en arbeidsters.
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-f1930fb10f29455c308e3452 (context by lk-19c1db3b-6189-4221-94b5-e61f5046f56e)

```text
Art. 40. De meester-mentor is verplicht alle noodzakelijke initiatieven te nemen voor de praktische en theoretische opleiding van de arbeider waarvoor hij instaat.
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-296626c037ed8c1874779e40 (cited by lk-19c1db3b-6189-4221-94b5-e61f5046f56e)

```text
Art. 41. De werkgever ziet erop toe dat de meester-mentor op dezelfde arbeidsplaats wordt tewerkgesteld als de arbeider waarvoor hij instaat. De werkgever moet de meester-mentor die gedurende een aaneengesloten periode van zes weken afwezig is, vervangen en Constructiv erover inlichten.
Afdeling 3. - Bijlage bij de arbeidsovereenkomst
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-4871786a48bdade4c227f496 (context by lk-19c1db3b-6189-4221-94b5-e61f5046f56e)

```text
Art. 42. § 1. Ten laatste binnen de 30 dagen vanaf het begin van het mentortraject wordt een bijlage bij de arbeidsovereenkomst opgemaakt. Deze bijlage wordt door de werkgever, de arbeider en Constructiv ondertekend.
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr p-0bf86f4b71cd13b9acd83447 (context by lk-19c1db3b-6189-4221-94b5-e61f5046f56e)

```text
Article 1er. Sont rendues obligatoires :
a) la convention collective de travail du 16 décembre 2021, reprise en annexe 1ère, conclue au sein de la Commission paritaire de la construction, relative à l'organisation des régimes de formation et d'emploi;
b) la convention collective de travail du 12 mai 2022, reprise en annexe 2, conclue au sein de la Commission paritaire de la construction, modifiant la convention collective de travail du 16 décembre 2021 relative à l'organisation des régimes de formation et d'emploi.
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr p-5a0fc4c9de80002889a0f837 (cited by lk-19c1db3b-6189-4221-94b5-e61f5046f56e)

```text
Art. 2. Le ministre qui a le Travail dans ses attributions est chargé de l'exécution du présent arrêté.
Donné à Bruxelles, le 7 octobre 2022.
PHILIPPE
Par le Roi :
Le Ministre du Travail,
P.-Y. DERMAGNE
_______
Note
(1) Référence au Moniteur belge :
Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969.
Annexe 1ère
Commission paritaire de la construction
Convention collective de travail du 16 décembre 2021
Organisation des régimes de formation et d'emploi (Convention enregistrée le 8 mars 2022 sous le numéro 170940/CO/124)
TITRE Ier. - Dispositions générales
CHAPITRE Ier. - Champ d'application, références et définitions
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr p-f382171b5dd06a4d658b1a6d (context by lk-19c1db3b-6189-4221-94b5-e61f5046f56e)

```text
Article 1er. Cette convention est applicable aux employeurs et aux ouvriers des entreprises qui ressortissent à la Commission paritaire de la construction.
Par « ouvriers », on entend : les ouvriers et ouvrières.
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr p-0cec7e6ea5293a74fbfb2751 (context by lk-19c1db3b-6189-4221-94b5-e61f5046f56e)

```text
Art. 40. Le maître-mentor est tenu de développer toutes les actions nécessaires à la formation pratique et théorique de l'ouvrier dont il a la responsabilité.
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr p-31ae32217acf978e6150811a (cited by lk-19c1db3b-6189-4221-94b5-e61f5046f56e)

```text
Art. 41. L'employeur veille à ce que le maîtrementor soit occupé sur le même lieu de travail que l'ouvrier dont il a la responsabilité. L'employeur est tenu de remplacer le maître-mentor qui est absent de l'entreprise pendant une période continue de plus de six semaines et d'en informer Constructiv.
Section 3. - Annexe au contrat de travail
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr p-841b83823a283ac2bbdc41f9 (context by lk-19c1db3b-6189-4221-94b5-e61f5046f56e)

```text
Art. 42. § 1er. Une annexe au contrat de travail est établie au plus tard dans les 30 jours du début du trajet d'accompagnement. Cette annexe est signée par l'employeur, l'ouvrier et Constructiv.
```

### pc124-training-employment-cao-2021-12-16 p-a39785f9b7637e4b03f8009e (cited by lk-19c1db3b-6189-4221-94b5-e61f5046f56e, lk-336aed9e-f962-4e2c-999a-349d58774457, lk-51c6054a-1ade-4048-b70d-b61128cc1b66)

```text
Artikel 37. Dit begeleidingstraject is, met Article 37. Ce trajet d'accompagnement est
instemming van de partijen, van toepassing op de applicable, moyennant accord des parties, aux
werkgevers bedoeld bij artikel 1 en op de arbeiders employeurs visés à l'article 1er et aux ouvriers qui
die bij het bedrijf komen werken of die, op verzoek intègrent l'entreprise ou qui, à la demande de
van de werkgever, van beroep veranderen of van l'employeur, changent de métier ou dont le métier
wie het beroep evolueert of die wensen door te évolue ou qui souhaitent évoluer vers une plus
groeien naar een betere beheersing van hun grande maîtrise de leur métier. Ces ouvriers
beroep. Deze arbeiders moeten met een voltijdse doivent être occupés dans les liens d'un contrat de
arbeidsovereenkomst voor onbepaalde duur travail à temps plein conclu pour une durée
worden tewerkgesteld. indéterminée.
```

### pc124-training-employment-cao-2021-12-16 p-471f9886df5d2ccab04cbb5d (cited by lk-19c1db3b-6189-4221-94b5-e61f5046f56e, lk-336aed9e-f962-4e2c-999a-349d58774457, lk-51c6054a-1ade-4048-b70d-b61128cc1b66)

```text
Artikel 38. § 1. Het begeleidingstraject is van Article 38. § 1er• Le trajet d'accompagnement se
toepassing voor een periode van 12 maanden die déroule sur une durée de 12 mois qui prend cours
aanvangt bij de datum van het afsluiten van de à la date de la conclusion de l'annexe au contrat
bijlage bij de door artikel42 van deze overeenkomst de travail visée à l'article 42 de cette convention.
bedoelde arbeidsovereenkomst.
```

### pc124-training-employment-cao-2021-12-16 p-8cfdaa60b914490ed133fda5 (cited by lk-19c1db3b-6189-4221-94b5-e61f5046f56e, lk-336aed9e-f962-4e2c-999a-349d58774457, lk-51c6054a-1ade-4048-b70d-b61128cc1b66)

```text
§ 2. Bij afwijking op artikel 20, § 2 wordt het aantal § 2. Par dérogation à l'article 20, § 2, le nombre
opleidingsuren in de onderneming bepaald in het d'heures de formation en entreprise est déterminé
opleidingsprogramma bedoeld bij artikel 46. Dit dans le programme de formation visé à l'article 46.
aantal moet een minimum van 80 uur bereiken over Ce nombre doit atteindre un minimum de 80
de duur bedoeld bij § 1 als de opleiding wordt heures sur la durée prévue au § 1er lorsque la
gegeven door een meester-mentor in het kader van formation est assurée par un maître-mentor dans
een begeleidingstraject georganiseerd le cadre d'un trajet d'accompagnement organisé
overeenkomstig de bepalingen van dit hoofdstuk 5. conformément aux dispositions de ce chapitre 5.
Afdeling 2. De meester-mentor Section 2. Le maÎtre-mentor
```

### pc124-training-employment-cao-2021-12-16 p-7d04da4d86608d92cf6b479c (cited by lk-336aed9e-f962-4e2c-999a-349d58774457, lk-51c6054a-1ade-4048-b70d-b61128cc1b66)

```text
Artikel 39. §1. De verantwoordelijkheid voor de Article 39. §1 er. La responsabilité de
begeleiding, de opvolging en de opleiding van de l'encadrement, du suivi et de la formation de
rfîë~-â""è~"~~~
Organisatie opleidings/tewerkstellingsstelsels - CAO - 16/12/2021 - CCT - Organisation régimes formation/emploi - 15
arbeider van de onderneming die als meester- l'entreprise qui agit en qualité de maître-mentor de
mentor van de in artikel 37 van deze overeenkomst l'ouvrier visé à l'article 37 de cette convention.
bedoelde arbeider optreedt.
De geschoolde arbeider moet een door Constructiv Cet ouvrier qualifié de l'entreprise doit avoir suivi
erkende pedagogische opleiding van een minimale une formation pédagogique à l'accompagnement
duur van 8 uur hebben gevolgd of een d'une durée minimale de 8 heures reconnue par
ervaringsbewijs of een pedagogisch diploma Constructiv ou avoir un titre de validation de
hebben. compétences ou encore un diplôme pédagogique.
```

### pc124-training-employment-cao-2021-12-16 p-4142a0de03cd6a59fdde64a0 (cited by lk-336aed9e-f962-4e2c-999a-349d58774457)

```text
§ 2. De bij artikel 1 van deze overeenkomst § 2. L'employeur visé à l'article 1 er de cette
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

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-3f063159390d374f01cede65 (context by lk-336aed9e-f962-4e2c-999a-349d58774457)

```text
§ 2. Bij afwijking op artikel 20, § 2 wordt het aantal opleidingsuren in de onderneming bepaald in het opleidingsprogramma bedoeld bij artikel 46. Dit aantal moet een minimum van 80 uur bereiken over de duur bedoeld bij § 1 als de opleiding wordt gegeven door een meester-mentor in het kader van een begeleidingstraject georganiseerd overeenkomstig de bepalingen van dit hoofdstuk V.
Afdeling 2. - De meester-mentor
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-98a63e2446dcdc5d3c23560d (cited by lk-336aed9e-f962-4e2c-999a-349d58774457)

```text
Art. 39. § 1. De verantwoordelijkheid voor de begeleiding, de opvolging en de opleiding van de arbeider wordt toevertrouw aan een geschoolde arbeider van de onderneming die als meester-mentor van de in artikel 37 van deze overeenkomst bedoelde arbeider optreedt.
De geschoolde arbeider moet een door Constructiv erkende pedagogische opleiding van een minimale duur van 8 uur hebben gevolgd of een ervaringsbewijs of een pedagogisch diploma hebben.
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-9d95da548d804d174a369613 (context by lk-336aed9e-f962-4e2c-999a-349d58774457)

```text
§ 2. De bij artikel 1 van deze overeenkomst bedoelde werkgever, die voldoet aan de voorwaarden, bepaald in § 1, kan de functie van meester-mentor op zich nemen ingeval :
- de onderneming geen geschoolde arbeider heeft die voldoet aan de voorwaarden van § 1 of die de functie van meester-mentor op zich wenst te nemen;
- de jonge arbeider de eerste werknemer van de onderneming is.
```

### pc124-training-employment-cao-2021-12-16 p-07d30d3877be51d2c053ee34 (context by lk-51c6054a-1ade-4048-b70d-b61128cc1b66)

```text
§ 2. Onder voorbehoud van de specifieke § 2. Sous réserve des dispositions spécifiques
bepalingen bedoeld in dit hoofdstuk 5 is deze prévues par ce Chapitre 5, ce régime de formation
bedrijfsinterne opleidingsregeling onderworpen aan interne en entreprise est soumis aux mêmes
dezelfde regels die van toepassing zijn op het règles qui s'appliquent au régime des formations
stelsel weekdagopleiding georganiseerd door en semaine organisé par le Chapitre 2 de ce titre.
hoofdstuk 2 van deze titel.
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-4dd1950edb2ecf2a1ca7dbe3 (cited by lk-51c6054a-1ade-4048-b70d-b61128cc1b66)

```text
Art. 2. Deze collectieve arbeidsovereenkomst heeft tot doel de collectieve arbeidsovereenkomst van 16 december 2021 - Organisatie van opleidings- en tewerkstellingsstelsels (registratienummer : 170940/CO/124) te wijzigen.
HOOFDSTUK II. - Vervanging van artikel 37 van de collectieve arbeidsovereenkomst van 16 december 2021
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-1e267c82eba7f15ff45852ea (cited by lk-51c6054a-1ade-4048-b70d-b61128cc1b66)

```text
Art. 3. Artikel 37 van de collectieve arbeidsovereenkomst van 16 december 2021 wordt vervangen door de volgende bepaling :
"Art. 37. Dit begeleidingstraject is, met instemming van de partijen, van toepassing op de werkgevers bedoeld bij artikel 1 en op de arbeiders die bij het bedrijf komen werken of die, op verzoek van de werkgever, van beroep veranderen of van wie het beroep evolueert of die wensen door te groeien naar een betere beheersing van hun beroep.".
HOOFDSTUK III. - Slotbepalingen
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-39af250876e80decda994766 (cited by lk-51c6054a-1ade-4048-b70d-b61128cc1b66)

```text
Art. 4. Deze collectieve arbeidsovereenkomst wordt gesloten voor bepaalde duur, treedt in werking op 1 september 2021 en eindigt op 31 december 2022.
Gezien om te worden gevoegd bij het koninklijk besluit van 7 oktober 2022.
De Minister van Werk,
P.-Y. DERMAGNE
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-76a41a3a7130d26b0509b0a1 (context by lk-51c6054a-1ade-4048-b70d-b61128cc1b66)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2023-01-30&lg_txt=n&numac_search=2022205126 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 30 januari 2023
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

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-837a39978a7c5635efc4e7da (context by lk-51c6054a-1ade-4048-b70d-b61128cc1b66)

```text
Artikel 1. Deze overeenkomst is van toepassing op de werkgevers van de ondernemingen die onder het Paritair Comité voor het bouwbedrijf ressorteren en op de arbeiders die zij tewerkstellen.
In deze collectieve arbeidsovereenkomst verstaat men onder :
- "arbeiders" : de arbeiders en arbeidsters;
- "Constructiv" : het fonds voor bestaanszekerheid opgericht voor de sector van het bouwbedrijf (PC 124).
```

### pc124-training-employment-cao-2021-12-16 p-dcd28753feee47b36bf29cc4 (context by lk-51c6054a-1ade-4048-b70d-b61128cc1b66)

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

### pc124-training-employment-cao-2021-12-16 p-16097ccd07911e2f09efefd0 (cited by lk-51c6054a-1ade-4048-b70d-b61128cc1b66)

```text
§ 2. Elk opleidingsprogramma dat in het opleidings- § 2. Chaque programme de formation déterminé
plan van de onderneming is vastgesteld, bedraagt par le plan de formation de l'entreprise a une durée
minimaal4 uur en maximaal140 uur. minimale de 4 heures et une durée maximale de
140 heures.
```

### pc124-training-employment-cao-2021-12-16 p-f6266986032ed9b460f95ccf (context by lk-51c6054a-1ade-4048-b70d-b61128cc1b66)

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

### flemish-vlarem-ii-1995 p-e3c10cc98e4a645217a341a4 (context by lk-33c517bf-b7f5-48bc-90d9-55b274939d26)

```text
De plaats van de peilputten alsook de kenmerken ervan (diepte, aard van de bodem enzovoort) worden vermeld op een plan dat ter beschikking blijft in de inrichting. Het lekdetectietoestel met kwantitatieve registratie moet in principe het verschil tussen het toevallige morsen van het opgeslagen product (afnemende concentratie na een piek) en een lek in de houder (stijgende concentratie) kunnen aanduiden. Om de herkomst van een lek zo goed mogelijk te kunnen lokaliseren, moeten de peilputten oordeelkundig rond elke houder worden aangebracht.
5.2. Lekdetectie in het grondwater
Als de grondwaterstand ongeveer gelijk is aan of hoger is dan de bodem van de uitgraving, zullen eventuele lekken van het opgeslagen product opgespoord kunnen worden aan de oppervlakte van de grondwatertafel.
Het grondwaterlekdetectiesysteem bestaat uit een peilbuis en een lekdetectiesysteem. De diameter van de peilbuis varieert van 50 tot 100 millimeter en de diepte in de laagste grondwatertafel bedraagt enkele tientallen centimeters.
Het zeefgedeelte van de peilbuis reikt van de bodem tot enkele tientallen centimeters boven de grondwatertafel.
Eventuele lekken van het product dat in de houder aanwezig is, zullen zich op de grondwatertafel verzamelen en afdrijven naar de peilbuis. Een lek dat in de peilbuis aanwezig is, kan automatisch of manueel worden gedetecteerd. Alleen een automatische detectie voldoet.
Het ontwerp, de constructie en het plaatsen van een grondwaterlekdetectiesysteem kan herleid worden tot de volgende zes stappen:
1° het bodemonderzoek van de opslagplaats;
2° de keuze van het monitorsysteem;
3° het ontwerp van het monitornetwerk;
4° de bouw en het plaatsen van de peilbuis;
5° de werking en het onderhoud van het monitorsysteem;
6° de interpretatie van de monitorgegevens.
Bij het verloop van die stappen moet rekening worden gehouden met de volgende opmerkingen:
1° het grondwaterlekdetectiesysteem is aangewezen als de grondwatertafel minstens de uitgraving evenaart. De peilbuis wordt geplaatst in de aanvulzone van de uitgraving. Het systeem is minder geschikt bij een te diepe grondwatertafel wegens het risico op een te grote lekverspreiding en een te lange detectietijd. Een te hoge stand van de grondwatertafel kan anderzijds het indringen in de peilbuis verhinderen. Het indringen van verontreinigingen in de peilbuis kan verhinderd worden door het afsluiten met een schroefdeksel. De hydraulische geleidbaarheid van het opvulmateriaal tussen de houder en de peilbuis moet groter zijn dan 0,01 centimeter/seconde (EPA) zodat een eventueel lek zo snel mogelijk de peilbuis bereikt. Peilbuizen worden bij voorkeur aangebracht in de richting van de grondwaterstroming. Als de stromingsrichting niet bekend is, worden peilbuizen aangebracht aan de vier zijden van de opslaghouder;
2° keuze van de sensor: de sensor wordt aangepast aan het opgeslagen product. De volgende principes (EPA) kunnen toegepast worden in het meetsysteem:
a) meetsystemen die steunen op het verschil in dichtheid tussen het grondwater en de lekvloeistof;
b) meetsystemen met een element waarvan de eigenschappen (bijvoorbeeld weerstand) veranderen door het lek;
c) systemen die het verschil meten in thermische geleidbaarheid;
3° omvang van het netwerk: het aantal peilputten wordt bepaald op basis van de hydrogeologische gegevens van de opslagplaats en van het aantal houders. Er moet rekening worden gehouden met vreemde bronnen en met bestaande ingegraven leidingen die een gemakkelijke weg kunnen vormen voor lekken;
```

### flemish-vlarem-ii-1995 p-54ff44ac08f26944db24fb6e (cited by lk-33c517bf-b7f5-48bc-90d9-55b274939d26)

```text
4° constructie en plaatsing: de meest geschikte materialen voor een peilbuis zijn roestvast staal of PVC (EPA). De binnendiameter varieert tussen 50 en 100 millimeter.
De afmetingen van de filteropeningen moeten gekozen worden op basis van het opvulmateriaal (0,2 - 3,0 millimeter). De lengte van de filter wordt bepaald op basis van de hoogste en de laagste stand van de grondwatertafel. De filterbuis wordt omringd door aangepast proper poreus materiaal;
5° boven de filter wordt een dichte ringvormige stop aangebracht tussen de wand van de boorholte en de peilbuis. Voor die stop komen bentoniet of cement in aanmerking. De ruimte boven de ringvormige stop wordt verder tot aan de grondoppervlakte aangevuld met bentoniet. Bovenaan kan nog een beschermd deksel uit staal of pvc aangebracht worden om mechanische beschadiging te voorkomen;
6° werking en onderhoud: een regelmatig onderhoud van het monitorsysteem is noodzakelijk om vals alarm of gebrekkige werking te voorkomen. De ijking moet verricht worden door de constructeur in aanwezigheid van de erkende milieudeskundige;
7° interpretatie van de meetresultaten: vals alarm kan veroorzaakt worden door defecten in het netwerk, door verontreiniging die afkomstig is van het morsen bij overslag, door vroegere lekken of door lekken die afkomstig zijn van andere opslagplaatsen.
6. Overgangsbepalingen en uitzonderingen
Deze bijlage is van toepassing op lekdetectiesystemen die gebouwd zijn vanaf 1 januari 2025.
Behoudens andersluidende bepalingen voldoen lekdetectiesystemen die vóór 1 januari 2025 gebouwd zijn, met uitzondering van de bepalingen rond het akoestische of visuele signaal, aan de bepalingen van bijlage 5.17.3, zoals van toepassing vóór 1 januari 2025.
Lekdetectiesystemen die gebouwd zijn vóór 1 januari 2025, die alleen een akoestisch of alleen een visueel signaal geven, mogen verder ingezet worden tot en met 31 december 2027. Uiterlijk 1 januari 2028 zijn die lekdetectiesystemen vervangen door een permanent lekdetectiesysteem met een akoestisch en een visueel signaal, conform deze bijlage.
In afwijking van het vorige lid mogen lekdetectiesystemen bij particuliere stookolietanks met een inhoud van minder dan 5000 kilogram die alleen een akoestisch of alleen een visueel signaal geven verder ingezet worden tot en met 31 december 2035. Uiterlijk 1 januari 2036 zijn die lekdetectiesystemen vervangen door een permanent lekdetectiesysteem met een akoestisch én een visueel signaal, conform deze bijlage.
Deze bijlage is van toepassing op nieuwe prototypekeuringen die uitgevoerd worden vanaf 1 januari 2025. Lopende prototypekeuringen worden aangepast conform de eisen van deze bijlage uiterlijk op 1 januari 2026.
BIJLAGE 5.17.7. (vanaf 2025-01-01)
Bijlage 5.17.7. Bouw en controle van een systeem om overvulling te voorkomen; KWS-afscheiders en andere opvangsystemen
1. Algemeen
Veel verontreinigingen door gevaarlijke vloeistoffen of brandbare vloeistoffen worden veroorzaakt door morsen bij het vullen van houders. Om dat te voorkomen, bevat de reglementering algemene voorzorgsmaatregelen, zoals de verplichting dat de vuloperatie moet gebeuren onder het toezicht van de exploitant of zijn aangestelde.
Bij het vullen van houders kan verontreiniging ontstaan ten gevolge van onder andere:
1° een foutieve of onzorgvuldige aansluiting van de bevoorradende leiding, met morsen van gevaarlijke vloeistoffen of brandbare vloeistoffen als gevolg;
2° de overvulling van de houder;
3° het lekken van pompen of aansluitingen;
4° het falen van pompen of leidingen.
```

### flemish-vlarem-ii-1995 p-4f8b3198ac9d0c083b26ed41 (cited by lk-33c517bf-b7f5-48bc-90d9-55b274939d26)

```text
Door een geschikt systeem tegen overvulling aan te brengen op een houder, zal de vuloperatie tijdig gestopt kunnen worden, zodat het overvullen uitgesloten wordt. Er wordt benadrukt dat het systeem tegen overvulling een noodsysteem is dat menselijke fouten beperkt. Het systeem tegen overvulling mag geen systeem zijn om maximale vulling van de houder te verkrijgen. Bijgevolg zal bij een correcte vuloperatie het systeem tegen overvulling niet geactiveerd worden.
Als in deze bijlage wordt verwezen naar een deskundige, wordt hier specifiek bedoeld een bevoegde deskundige of een milieudeskundige in de discipline houders voor gassen en gevaarlijke stoffen, erkend in de toepasselijke (deel)domeinen.
De bouw en de controle op de bouw van alle systemen tegen overvulling voor de opslag van brandbare vloeistoffen en gevaarlijke vloeistoffen moeten gebeuren overeenkomstig de geldende Belgische of Europese normen of een andere code van goede praktijk, aanvaard door een deskundige.
Voor de codes van goede praktijk die van toepassing zijn, moet voor deze bijlage gebruikgemaakt worden van bijlage 5.17.2 en de volgorde die daarin vermeld wordt.
Het verkrijgen van een prototypekeuring ontslaat niet van andere wettelijke verplichtingen.
De bovenvermelde systemen moeten zodanig ontworpen en afgestemd worden dat een controle van de goede werking van de installatie mogelijk is vóór het starten van de vuloperatie.
Gezien het brand- en ontploffingsgevaar moet het systeem tegen overvulling voldoen aan de bepalingen van het Algemeen Reglement op de Elektrische Installaties (AREI).
De maximale vullingsgraad (dat is de nuttige inhoud) van de houder wordt bepaald door de constructiecode die van toepassing is of die opgegeven is in de verklaring van conformiteit van de in serie gebouwde houder of in het verslag van de deskundige van het onderzoek van de afzonderlijk gebouwde houder.
Om overvulling te voorkomen, voorziet de reglementering in de plaatsing van een systeem tegen overvulling dat ingesteld moet worden op maximaal 95% van het nominale waterinhoudsvermogen als het gaat om een waarschuwingssysteem dat een akoestisch signaal geeft, of op maximaal 98% van het nominale waterinhoudsvermogen als het gaat om een beveiligingssysteem dat automatisch de vloeistoftoevoer zal afsluiten, als de houder de maximale vullingsgraad bereikt heeft.
Het nominale waterinhoudsvermogen van een houder is de berekende theoretische totale inhoud. Als het gaat om een houder met een conisch of bol dak, mag de inhoud van het dak niet meegerekend worden voor de bepaling van het nominale waterinhoudsvermogen tegenover dewelke de nuttige inhoud berekend moet worden.
Daarnaast moet rekening gehouden worden met het feit dat de nuttige inhoud of het nominale waterinhoudsvermogen om constructieredenen of normvereisten gelimiteerd kan zijn, onder andere om de volgende redenen:
1° de hoogte van de lekdetectieruimte bij dubbelwandige houders: in sommige gevallen is de hoogte van de buitenwand lager dan de hoogte van de binnenwand en is de houder dus niet volledig dubbelwandig;
2° de houder is voorzien van een overloop;
3° de norm laat maar een maximale vullingsgraad van 95% toe;
4° de sterkteberekening laat maar een lagere vulling toe.
Er moet ook rekening gehouden worden met de maximaal vergunde hoeveelheden en het nominale waterinhoudsvermogen, zoals opgenomen en toegestaan in de omgevingsvergunning.
Voor het vullen mag beginnen, moet de maximaal toegelaten toe te voegen hoeveelheid vloeistof van een houder voorafgaandelijk bepaald worden aan de hand van een geschikt niveaumetingssysteem en de eventueel bijbehorende peiltabel. Bijgevolg moet het vloeistofniveau in de houder beschikbaar zijn ter hoogte van de vulzone.
Een systeem tegen overvulling en een peilmeting zijn twee aparte, van elkaar onafhankelijke systemen.
De goede werking van het systeem tegen overvulling wordt jaarlijks getest door de exploitant of zijn aangestelde.
De controle van de goede werking van het systeem tegen overvulling maakt deel uit van het periodieke onderzoek door de erkende milieudeskundige, de bevoegde deskundige of de erkende technicus.
```

### flemish-vlarem-ii-1995 p-ff39ed8846f1a9ed094d5f6e (context by lk-33c517bf-b7f5-48bc-90d9-55b274939d26)

```text
2. Overvulbeveiligings- en overvulwaarschuwingssystemen
2.1. Het overvulwaarschuwingssysteem
Het doel van het overvulwaarschuwingssysteem is de toezichter (exploitant of zijn aangestelde) van de vuloperatie op de hoogte te brengen zodra de te vullen houder voor maximaal 95% van het nominale waterinhoudsvermogen is gevuld (zoals beschreven onder punt 1).
Om in voldoende mate de aandacht van de toezichter (exploitant of zijn aangestelde) te hebben, wordt gekozen voor een akoestisch signaal. De meting van het alarmniveau van de vloeistof kan op verschillende manieren, zoals mechanisch met vlotter, hydrostatisch, elektrisch, akoestisch, optisch, elektromagnetisch, radiometrisch of met trilvorken gebeuren. Dat geldt ook voor de overbrenging van het meetsignaal naar het akoestische signaal. Het afstellen van het waarschuwingssysteem op een vullingsgraad van maximaal 95% geeft aan de toezichter (exploitant of zijn aangestelde) de nodige tijd om de vuloperatie stil te zetten vóór overvulling kan ontstaan.
Het systeem wordt zo ingesteld dat een waarschuwingssignaal hoorbaar (≥ 70 dB) is op de vulplaats als de inhoud van het compartiment of de houder het alarmniveau bereikt.
Het audiosignaal kan gecombineerd worden met een visueel signaal. Het visuele signaal mag pas doven als het volume in de houder daalt onder de vullingsgraad van maximaal 95% van het nominale waterinhoudsvermogen.
Bij langeafstandsvulling is het noodzakelijk rekening te houden met de inhoud van de houder, de vulleiding en de vulslang van de vrachtwagen. Daarvoor moet het peilmetingssysteem voorzien zijn van een systeem om de vuloperatie tijdig te kunnen stoppen.
Het gebruik van een alarmfluit als waarschuwingssysteem is niet afdoende. Bijkomende voorzieningen om het signaal over te brengen zijn dus vereist in de gevallen waar de vulopening relatief ver verwijderd is van de ontluchtingsleiding.
Bij opstelling van een houder in een zone waar geen elektriciteitsvoorziening voorhanden is, kan gebruikgemaakt worden van systemen met batterijen. In een dergelijk geval zal het systeem tegen overvulling uitgerust moeten zijn met een auditief alarm als de batterijen niet meer voldoende spanning aanleveren (low battery).
2.2. Het beveiligingssysteem
Het doel van het beveiligingssysteem is de automatische onderbreking bij overvulling van de vuloperatie zonder tussenkomst van de toezichter (exploitant of zijn aangestelde). Het onderbreken van de vuloperatie moet ingaan als de houder voor maximaal 98% van het nominale waterinhoudsvermogen is gevuld (zoals beschreven onder punt 1).
De meting van het alarmniveau van de vloeistof kan zoals vermeld onder punt 2.1. Het overbrengen van het alarmsignaal naar een afsluitkraan bij gravitaire vulling of naar een vulpomp kan ook mechanisch of elektrisch. Aangezien de afsluitkraan of de vulpomp alsook een signaalversterker in de praktijk opgesteld zijn op de bevoorradende tankwagen, moet de meetsonde of de grenswaardeschakelaar verenigbaar zijn met de installatie op de bevoorradende tankwagen.
Elke houder die voorzien is van een grenswaardeschakelaar moet afzonderlijk kunnen worden aangesloten op de signaalversterker.
Bij toestellen die de voeding rechtstreeks onderbreken in de vulpijp (mechanische kleppen) op de houder, moeten de nodige voorzieningen getroffen worden om een gevaarlijke overdruk door de vulpomp in de vulslang te voorkomen.
De bemerkingen voor langeafstandsvulling, zoals vermeld onder punt 2.1, over het lager instellen van het alarmsignaal gelden ook voor het automatische beveiligingssysteem.
2.3. De controle op de bouw van een systeem tegen overvulling
2.3.1. Controle op de bouw van een afzonderlijk gebouwd systeem tegen overvulling
2.3.1.1. Voorafgaand onderzoek van het uitvoeringsdossier van een afzonderlijk gebouwd systeem tegen overvulling
Het uitvoeringsdossier bevat ten minste:
1° de naam en het adres van de constructielocatie;
```

### flemish-vlarem-ii-1995 p-a2300d3a73ff4ef366d18961 (context by lk-33c517bf-b7f5-48bc-90d9-55b274939d26)

```text
§1. De exploitant staat in voor het toezicht op de laad- en losactiviteiten van kunststof granulaat op de ingedeelde inrichting of activiteit en zorgt ervoor dat bij het verlaten van de ingedeelde inrichting of activiteit:
1° de laadruimte van de container of trailer van het voertuig veegschoon is na het lossen;
2° het laadcompartiment van het voertuig goed afgesloten is om verliezen te voorkomen;
3° de buitenkant van het voertuig vrij is van kunststof granulaat.
De exploitant verzamelt de restladingen kunststof granulaat en het veegvuil in een recipiënt dat daarvoor is bestemd. Als dat mogelijk is, worden de restladingen kunststof granulaat en het veegvuil opnieuw ingezet als grondstof. Als de restladingen kunststof granulaat en het veegvuil niet opnieuw als grondstof kunnen worden ingezet, worden ze opgehaald en afgevoerd conform de regelgeving over afvalstoffen.
```

### flemish-vlarem-ii-1995 p-a4f55eb337eb0996be2c044a (cited by lk-33c517bf-b7f5-48bc-90d9-55b274939d26)

```text
ART. 5.6.1.1.10. (vanaf 2025-01-01)
Met betrekking tot het vullen van de vaste houders en tankwagens gelden de volgende regels:
1° de nodige maatregelen worden getroffen om het morsen van brandbare vloeistoffen en verontreiniging van de bodem, het grond- en oppervlaktewater te voorkomen;
2° de soepele slang, die dient voor het bevoorraden, wordt door een toestel met schroefkoppeling of een gelijkwaardig systeem met de opening van de houder of van de kanalisatie verbonden;
3° elke vulverrichting gebeurt onder het toezicht van de exploitant of zijn aangestelde; dit toezicht wordt zo georganiseerd dat de vuloperatie kan gecontroleerd worden en in geval van een incident onverwijld kan worden ingegrepen;
4° om overvulling te voorkomen, wordt bij de vaste houders in een van de volgende systemen tegen overvulling voorzien conform bijlage 5.17.7, die bij dit besluit is gevoegd:
a) een overvulwaarschuwingssysteem met een akoestisch signaal dat verwittigt zodra de te vullen houder voor 95% is gevuld, en dat hoorbaar is voor de leverancier. Het voormelde systeem kan mechanisch of elektronisch zijn. Een houder die is geplaatst voor 1 januari 2025, met alleen een alarmfluit als waarschuwingssysteem is maar afdoende tot en met 31 december 2027 om te voldoen aan deze bepaling;
b) een overvulbeveiligingssysteem waarbij de vloeistoftoevoer automatisch wordt afgesloten zodra de te vullen houder voor maximaal 98% is gevuld. Het voormelde systeem kan mechanisch of elektronisch zijn;
5° elke houder wordt voorzien van een mogelijkheid tot peilmeting;
6° de standplaats van de tankwagen of -wagon, de zones waar de vul- en lospunten van de vaste houders gegroepeerd zijn, en de vulzones bij de verdeelinstallatie bevinden zich altijd op het terrein van de inrichting, zijn voldoende draagkrachtig en bestand tegen de vloeistoffen die er verladen worden. Om gelekte vloeistoffen te kunnen opvangen en afvoeren, en brandverspreiding tegen te gaan, zijn de voormelde zones op de volgende wijze uitgerust:
a) de standplaats van de tankwagen of -wagon voor het vullen van de vaste houders is uitgerust met een vaste vloeistofdichte zone van minimaal 8 m² waarboven de pompen van de tankwagen of -wagon en de aansluitingen tussen de tankwagen of -wagon en de leidingen naar de vul- en lospunten zich moeten bevinden. De voormelde vaste vloeistofdichte zone wordt duidelijk en onuitwisbaar gemarkeerd, behalve als de volledige standplaats van de tankwagen of -wagon vloeistofdicht is ingericht. De voormelde vaste vloeistofdichte zone is voorzien van de nodige hellingen en eventueel opstaande randen, zodat alle gelekte vloeistoffen afvloeien naar een opvangsysteem, rekening houdend met de bepalingen, vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd;
b) de volledige standplaats van de tankwagen of -wagon voor het vullen van de tankwagen of -wagon is uitgerust met een vaste vloeistofdichte zone. De voormelde vaste vloeistofdichte zone is voorzien van de nodige hellingen en eventueel opstaande randen, zodat alle gelekte vloeistoffen afvloeien naar een opvangsysteem, rekening houdend met de bepalingen, vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd;
c) als de vul- en lospunten van de vaste houders zich buiten de inkuiping en buiten de vaste vloeistofdichte zone bevinden, is die zone rond de vul- en lospunten voorzien van een vaste vloeistofdichte voorziening;
d) eventuele koppelingen van leidingen tussen de tankwagen of -wagon en de vul- en lospunten zijn voorzien van een vloeistofdichte voorziening, wanneer deze zich buiten de inkuiping en buiten de vaste vloeistofdichte zone bevinden;
e) de vulzones bij de verdeelinstallatie zijn vloeistofdicht uitgevoerd;
f) de opgevangen vloeistoffen worden verwijderd conform de reglementaire bepalingen, met name over de verwijdering van afvalstoffen;
g) naargelang de eigenschappen van de opgeslagen producten en de manier en frequentie van verladen bepaalt de exploitant de capaciteit en inrichting van het opvangsysteem, en treft de exploitant de nodige bijkomende maatregelen ter bescherming van mens en milieu, rekening houdend met de bepalingen, vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd;
7° afdoende maatregelen worden getroffen voor het handhaven van de opslag bij atmosferische druk;
Het ondergronds verluchtings- en dampterugvoerleidingwerk voldoet aan dezelfde eisen als het overige leidingwerk; het bovengronds geïnstalleerd verluchtingsleidingwerk is bovendien mechanisch voldoende sterk;
8° een houder kan niet gevuld worden met een andere vloeistof dan de vloeistof waarvoor de houder is ontworpen, tenzij na een onderzoek conform bijlage 5.17.2, die bij dit besluit is gevoegd, door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, of door een bevoegd deskundige is bewezen dat die houder geschikt is en dat de installatie voldoet aan de voorschriften, vermeld in dit besluit.
```

### flemish-vlarem-ii-1995 p-58194de3c671807a6bd4c83c (context by lk-33c517bf-b7f5-48bc-90d9-55b274939d26)

```text
In afwijking van het eerste lid, 6°, kunnen gelijkwaardige voorzieningen of maatregelen in de omgevingsvergunning worden toegelaten.
Het eerste lid, 6°, is niet van toepassing op:
1° opslagplaatsen die uitsluitend bestemd zijn voor de verwarming van gebouwen;
2° opslagplaatsen van brandbare vloeistoffen die in klasse 3 zijn ingedeeld.
```

### flemish-vlarem-ii-1995 p-0f774482b41e248fe316019b (context by lk-33c517bf-b7f5-48bc-90d9-55b274939d26)

```text
ART. 6.5.1.1. (vanaf 2025-01-01)
De bepalingen van dit hoofdstuk zijn van toepassing op particuliere opslaginstallaties waarvan de stookolietank een inhoud heeft van minder dan 5.000 kg. Met opslaginstallatie wordt bedoeld het geheel van vaste houder(s), het systeem tegen overvulling, leidingen, in voorkomend geval inkuiping en lekdetectiesysteem en alle toebehoren tot aan de verbrandingsinstallatie en dienstig voor de verwarming van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt.
De opslaginstallaties en hun onderdelen dienen gebouwd, getransporteerd, geplaatst en aangesloten volgens bijlage 5.17.2 en de toepasselijke codes van goede praktijk.
```

### flemish-vlarem-ii-1995 p-28bbdbf39532d9e4451d2714 (cited by lk-33c517bf-b7f5-48bc-90d9-55b274939d26)

```text
ART. 6.5.1.3. (vanaf 2025-01-01)
De houder is uitgerust met:
1° een van de volgende systemen conform bijlage 5.17.7:
a) een overvulwaarschuwingssysteem met een akoestisch signaal dat verwittigt zodra de te vullen houder voor 95% is gevuld, en dat hoorbaar is voor de leverancier. Het voormelde systeem kan mechanisch of elektronisch zijn. Een houder die geplaatst is voor 1 januari 2025, met alleen een alarmfluit als waarschuwingssysteem is maar afdoende tot en met 31 december 2035;
b) een overvulbeveiligingssysteem waarbij de vloeistoftoevoer automatisch wordt afgesloten zodra de te vullen houder voor maximaal 98% is gevuld. Het voormelde systeem kan mechanisch of elektronisch zijn;
2° een ontluchtingssysteem dat uitmondt op een plaats waar de mogelijke hinder voor de buurt zo beperkt mogelijk is. Alle nodige maatregelen worden getroffen om waterinfiltratie via het ontluchtingssysteem te voorkomen;
3° een mogelijkheid tot peilmeting.
```

### flemish-vlarem-ii-1995 p-c2725fe15e6d8116eaf96dcb (context by lk-33c517bf-b7f5-48bc-90d9-55b274939d26)

```text
ART. 6.5.1.5. (vanaf 2025-01-01)
De houder mag alleen gevuld zijn met die brandstoffen waarvoor hij gebouwd is. De nodige maatregelen dienen genomen om het morsen van brandstof tijdens het vullen te voorkomen. Elke vulverrichting gebeurt onder het toezicht van de persoon, rechtspersoon of zijn aangestelde die instaat voor het gebruik of het in stand houden van de houder.
Een houder met een rode merkplaat of een houder waarvan de merkplaat ontbreekt, kan niet worden gevuld. Vóór de levering wordt op verzoek van de brandstofleverancier het attest van de installatie of het attest van de laatste periodieke controle voorgelegd.
```

### flemish-vlarem-ii-1995 p-76d913b130a59cad16b0a94c (context by lk-33c517bf-b7f5-48bc-90d9-55b274939d26)

```text
ordernummer:
2. Opdrachtgever
ordernummer:
andere informatie:
3. Gegevens van het systeem tegen overvulling
model / type:
fabricagenummer toestel:
fabricagedatum (maand/jaar):
gebruikte constructiecode:
constructielocatie:
geldigheidsgebied:
chemische resistentie onderdelen:
gebruikstemperaturen (min/max in °C):
toegestane drukken (in bar of kPa):
verwachte levensduur (in jaar):
inzetbaarheid (waarschuwings- of beveiligingssysteem):
materialen uitvoering (delen in contact met vloeistof/dampen):
prestatieverklaring CE aanwezig (Declaration of Performance):
4. Dit systeem tegen overvulling is geproduceerd conform het prototypekeuringsverslag met nummer: ……………., afgeleverd door de bevoegde deskundige of milieudeskundige in de discipline houders voor gassen en gevaarlijke stoffen (naam en erkenningsnummer en eventueel naam controleorgaan)
originele aanvangsdatum prototypekeuring:
```

### flemish-vlarem-ii-1995 p-9f032c885f5f4c0eaf3a4c3f (cited by lk-33c517bf-b7f5-48bc-90d9-55b274939d26)

```text
originele einddatum prototypekeuring:
5. Wijzigingen/verlengingen/uitbreidingen van het geldigheidsgebied:
datum verlenging: van … tot …
geldigheidsgebied verlenging:
datum uitbreiding: van … tot …
geldigheidsgebied uitbreiding:
datum wijziging: van … tot …
geldigheidsgebied wijziging:
6. Met deze verklaring van conformiteit wordt bevestigd dat het systeem tegen overvulling, gebouwd en onderzocht in de werkplaats in … (adres), conform is met de volgende bepalingen van titel II van het VLAREM*:
- hoofdstuk 5.6;
- hoofdstuk 5.17;
- hoofdstuk 6.5;
- bijlage 5.17.7.
( *Schrap wat niet van toepassing is.)
De constructeur (met titel ondergetekende) De deskundige (handtekening)
Bijlagen: gebruikshandleiding met inbouw-, gebruiks- en onderhoudsaanwijzingen.
2.6. Overgangsbepalingen en uitzonderingen
Deze bijlage is van toepassing op systemen om overvulling te voorkomen, die gebouwd zijn vanaf 1 januari 2025.
Behoudens andersluidende bepalingen voldoen systemen om overvulling te voorkomen die vóór 1 januari 2025 gebouwd zijn, aan de bepalingen van bijlage 5.17.7, zoals van toepassing vóór 1 januari 2025.
Houders die gebouwd zijn vóór 1 januari 2025, met alleen een alarmfluit als systeem tegen overvulling, mogen verder ingezet worden tot en met 31 december 2027. Uiterlijk 1 januari 2028 is de alarmfluit vervangen door een systeem tegen overvulling conform deze bijlage.
```

### flemish-vlarem-ii-1995 p-9ed01e47fe7b27bb9dc23111 (context by lk-33c517bf-b7f5-48bc-90d9-55b274939d26)

```text
In afwijking van het vorige lid mogen particuliere stookolietanks met een inhoud van minder dan 5000 kilogram die gebouwd zijn vóór 1 januari 2025 verder gebruikmaken van louter een alarmfluit tot en met 31 december 2035.
Deze bijlage is van toepassing op nieuwe prototypekeuringen die uitgevoerd worden vanaf 1 januari 2025. Lopende prototypekeuringen worden aangepast conform de eisen van deze bijlage uiterlijk op 1 januari 2026.
3. KWS-afscheiders en andere opvangsystemen
3.1. Algemeen
Omdat zelfs met al die voorzorgsmaatregelen lekincidenten niet uit te sluiten zijn, voorziet de reglementering in specifieke maatregelen om eventuele lekken zo goed mogelijk op te vangen en te verzamelen. Het meest geschikte middel daarvoor is al de verlaadoperaties (vullen van de houders, vullen van de tankwagens en bevoorrading bij de verdeelpompen) alleen te laten plaatsvinden op een vloeistofdichte standplaats. De vloeistofdichtheid kan verkregen worden door een kunststoffolie, een kleilaag of een evenwaardige afdichting onder de rijvloer aan te brengen. Een evenwaardige afdichting kan ook verwezenlijkt worden door de voegen tussen de tegels van de rijvloer vloeistofdicht te maken of door gebruik te maken van vloeistofdichte beton, vloeistofdichte asfalt of vloeistofdichte resistente coating. In beide gevallen moet in de nodige hellingen of greppels worden voorzien, zodat alle gemorste vloeistoffen afvloeien naar een opvangsysteem.
De opgevangen vloeistoffen worden verwijderd overeenkomstig de reglementaire bepalingen, inzonderheid inzake de verwijdering van afvalstoffen.
Hemelwater dat op de vloeistofdichte vloeren terechtkomt, wordt via een koolwaterstofafscheider of een ander geschikt opvangsysteem geleid en gecontroleerd afgevoerd. Tijdens de verlading worden rechtstreekse verbindingen met de openbare riolering voor afvoer van hemelwater of met oppervlaktewater afgesloten. Een koolwaterstofafscheider kan daarbij ook beschouwd worden als een ‘opvangsysteem’, met doorgaans voldoende capaciteit bij zones met beperkt risico. Bij grotere risico’s (bijvoorbeeld vullen van de tankwagen) is een uitgebreider opvangsysteem aangewezen, zoals een calamiteitenopvang. Een koolwaterstofafscheider is ook niet geschikt in combinatie met schuimblussing. Daarvoor is een calamiteitenopvang aangewezen.
Een calamiteitenopvang kan de volledige tankinhoud van de tankwagen of -wagon (tijdelijk) opvangen, hetzij in een afgelegen opvangvoorziening die zich niet in de vul- en loszone bevindt, hetzij door de vul- en loszone zelf in te richten als voldoende grote vloeistofdichte opvangvoorziening.
De afgelegen opvangvoorziening is zo gedimensioneerd dat er geen overloop van vloeistof mogelijk is bij eventuele aankomst in de voorziening. De aanleg en de helling van de grond rondom de tankwagen of -wagon is zo dat lekkages van gevaarlijke of brandbare vloeistoffen alleen in de richting van de afgelegen opvangvoorziening geleid worden. Het traject van de accidentele stroom tussen de tankwagen of -wagon en de afgelegen opvangvoorziening kruist niet met een zone met open vuur en onderbreekt de toegangswegen tot de tanks niet.
Een andere manier om vloeistoffen op te vangen bij calamiteiten zoals een fatale tankbreuk is de vul- en loszone zelf in te richten als voldoende grote vloeistofdichte opvangvoorziening. Dat kan door rond de los- of laadplaats in de nodige hellingen te voorzien of door een put aan te brengen onder de verlaadplaats van de tankwagen. Dat systeem bespaart plaats en kan om die reden interessanter zijn dan de afgelegen opvangvoorziening. Daarbij moet er wel bijzondere aandacht zijn voor het brandrisico en het risico op ongewenste chemische reacties.
In beide gevallen van calamiteitenopvang moeten het ruimtebeslag en de kostprijs afgewogen worden tegen het risico dat de volledige inhoud van de tankwagen vrijkomt. Het risico kan worden beperkt door onder andere preventieve maatregelen. In bepaalde gevallen waarbij zeer frequent grote hoeveelheden verladen worden (bijvoorbeeld installaties voor het vullen van tankwagens of - wagons bij op- en overslagbedrijven), en afhankelijk van de gevaareigenschappen van het product, kan het nodig zijn in een calamiteitenopvang voor de volledige inhoud van de tankwagen of -wagon te voorzien.
Bij overdekte vul- en loszones, waar geen hemelwater op de vloeistofdichte pistes kan komen, kan de capaciteit van het opvangsysteem beperkt worden.
3.2. KWS-afscheiders
Met behoud van de toepassing van de bepalingen die opgenomen zijn in artikel 4.2.3.bis van dit besluit over de werking en het onderhoud van een koolwaterstofafscheider, en de bepalingen die opgenomen zijn in punt 52 of punt 53 van bijlage 5.3.2 bij dit besluit, gelden de onderstaande bepalingen voor KWS- afscheiders.
Een KWS-afscheider is vereist om te beletten dat met koolwaterstoffen verontreinigd hemelwater afgevoerd wordt. Bij lozing op oppervlaktewater is de koolwaterstofafscheider bovendien uitgerust met een coalescentiefilter of een gelijkwaardig systeem.
De KWS-afscheider voldoet aan de geldende Europese normen, onder andere qua nominale afmeting en inspecties. Alleen KWS-afscheiders die voorzien zijn van CE- markering, zijn toegelaten.
3.2.1 Nominale afmeting van een KWS-afscheider
Om de goede werking van de KWS-afscheider te kunnen garanderen, wordt die aangepast aan de situatie waarin de KWS-afscheider gebruikt wordt. Als die te klein wordt gebouwd, zal er een risico op vervuiling van oppervlaktewateren of de riolering bestaan. Om die reden wordt rekening gehouden met een aantal parameters bij de berekening van de noodzakelijke nominale afmeting, zoals de hoeveelheid regen, het debiet van het effluent, de densiteit van de koolwaterstoffen en de aanwezigheid van substanties die de afscheiding kunnen vertragen (bijvoorbeeld detergent van een carwash).
Een correcte berekening van de nominale afmeting en de klasse van de KWS- afscheider is vóór de installatie ervan beschikbaar.
3.2.2. Installatie van een KWS-afscheider
```

