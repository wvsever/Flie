# P1-071 to P1-075 follow-up with newly archived texts — 2026-12-09

Follow-up of [P1-071](p1-071.md), [P1-072](p1-072.md), [P1-073](p1-073.md), [P1-074](p1-074.md) and [P1-075](p1-075.md). Those batches listed texts they could not read. The texts below were archived and indexed afterwards (commit "Archive the texts the P1-071 to P1-075 batches named as missing"). This follow-up read the relevant articles, updated the propositions whose limitations said a text was missing or unread, and wrote new propositions where a new text supports a distinct claim relevant to Flie. Every proposition stays PROPOSED with `review: null`. They are unreviewed research, not legal advice and not executable rules.

Validation: `python3 scripts/legal-review.py check > /dev/null` exits 0 after the last write (4733 propositions in the repository, all PROPOSED). Every new quote was checked programmatically as an exact substring of the re-extracted passage text (same loader and block join as `legal-review.py`) before the file was written, every evidence item is used by at least one claim, and no proposition ID changed. Each changed limitation starts "9 December 2026 follow-up:". The proposition files were formatted with `prettier --write`.

Totals: 23 propositions created, 7 changed.

## Texts archived for this follow-up

| Source | Status | Used in |
|---|---|---|
| `public-procurement-award-royal-decree-2017-04-18` | in force, consolidated to 14 January 2026 | section 3 |
| `flemish-architect-exemption-decree-2003-05-23` | in force | section 2 |
| `brussels-permit-architect-exemption-decree-2008-11-13` | in force, consolidated to 10 August 2026 | section 2 |
| `product-liability-directive-2024-2853` | in force; transposition by 9 December 2026 | section 1 |
| `product-liability-directive-85-374` | superseded (repealed from 9 December 2026 with transition) | comparison only |
| `product-liability-act-1991-02-25` | repealed from 1 January 2025 (title only) | comparison only |
| `deposit-consignment-office-royal-decree-150-1935-03-18` | repealed from 1 January 2019 (title only) | section 4 |
| `deposit-consignment-office-act-2018-07-11` | in force, consolidated to 1 June 2026 | section 4 |
| `fps-economy-price-revision-indices-page-2026-12-09` | guidance | section 4 |
| `fps-economy-wage-social-charges-s-values-2026` | guidance, Q4 2026 | section 4 |

No Belgian act transposing Directive (EU) 2024/2853 was found; it is listed as `belgian-product-liability-transposition-2024-2853` under "Sources without a copy" in [legal sources](../../legal-sources.md), to recheck after 6 January 2027. The Walloon architect exemptions were already archived (`walloon-planning-code-codt-regulatory-part-fr`, `gazette-2025-04-29-codt-r-iv-1-1`). The repealed wording of the 1960 Act (P1-073) was not archived: it is historical only.

## 1. Product liability: Directive (EU) 2024/2853

### Texts consulted

| Source | What was read | Used for |
|---|---|---|
| `product-liability-directive-2024-2853` | Arts. 1-24 (all operative articles); recitals 13-26, 36, 39-40, 42, 46, 50-51, 57-58, 63; annex checked: passages from `p-2cdea2bbcb7a7d603f05bb81` onward are the correlation table and were not used | Six new propositions; two limitations updated |
| `civil-code-book-6-extracontractual-liability-2024` (already archived) | Arts. 6.41-6.55 | Comparison claims (arts. 6.42, 6.47, 6.51, 6.52) in the new propositions |
| `product-liability-directive-85-374` | Arts. 9, 17, 19 and recital on immovables, for comparison | Not cited; superseded |
| `product-liability-act-1991-02-25` | Title and status page (repealed from 1 January 2025 by the Act of 7 February 2024, art. 42) | Not cited |
| `belgian-product-liability-transposition-2024-2853` | Register entry only (EXISTENCE_UNCONFIRMED, no file) | Limitation in every new proposition |

### Changed

- [lk-b7caf01a-9431-4fe8-98c4-e3f31cd57102](../propositions/lk-b7caf01a-9431-4fe8-98c4-e3f31cd57102.json) (Book 6 arts. 6.44-6.48, who is producer): the sentence that Directive 2024/2853 "was not read" replaced by a "9 December 2026 follow-up:" sentence naming the new liable persons, the one-month identification rule, software as a product and the presumptions, with links to the new propositions.
- [lk-be18b731-4734-456b-b56a-167beb541261](../propositions/lk-be18b731-4734-456b-b56a-167beb541261.json) (Book 6 arts. 6.51, 6.52, 6.55, damage and time limits): the same replacement, naming no deductible, mixed-use property, non-professional data, the 25-year latent-injury period and the new period after a substantial modification.

### Created

- [lk-7a38237a-2898-4f42-a740-cb3138384436](../propositions/lk-7a38237a-2898-4f42-a740-cb3138384436.json): scope in time and transposition (arts. 2(1), 2(4)(b), 3, 21, 22(1), 24; recital 63): products placed on the market or put into service after 9 December 2026; transposition by 9 December 2026; 85/374/EEC kept for earlier products; maximum harmonisation; addressed to member states.
- [lk-86989a7f-7a73-4aee-8919-cb3384c07b4a](../propositions/lk-86989a7f-7a73-4aee-8919-cb3384c07b4a.json): what counts as a product (arts. 2(2), 4(1)-(5), 11(2); recital 13): software, digital manufacturing files and related services; manufacturer's control through updates; open-source exclusion; compared with art. 6.42.
- [lk-49c923a4-71cd-4d98-8e07-1b9cc926f59e](../propositions/lk-49c923a4-71cd-4d98-8e07-1b9cc926f59e.json): who is liable (arts. 4(18), 8, 11(1)(g), 12(1), 15; recital 39): manufacturer, importer, authorised representative, fulfilment service provider, substantial modifier, distributor after one month; repairs that are not substantial modifications excluded.
- [lk-5c5bf903-4ee9-42c9-ba61-f61923d586b0](../propositions/lk-5c5bf903-4ee9-42c9-ba61-f61923d586b0.json): compensable damage (arts. 5(1), 6; recitals 20, 22, 25): psychological health, mixed-use property, non-professional data, no deductible against art. 6.51's EUR 500.
- [lk-a9bd6b8b-4852-44ac-89a9-b67f2a4fc373](../propositions/lk-a9bd6b8b-4852-44ac-89a9-b67f2a4fc373.json): disclosure of evidence and presumptions (arts. 9, 10; recital 42), compared with art. 6.47.
- [lk-00a2255d-7fa7-4f4f-ac8a-e429f1196e95](../propositions/lk-00a2255d-7fa7-4f4f-ac8a-e429f1196e95.json): limitation (3 years) and expiry (10 years, 25 for latent personal injury, new period after a substantial modification) (arts. 16, 17), compared with art. 6.52.

All six are PROPOSED with `review: null`, jurisdiction EU, register entry REG-600e2dda-9c52-4d23-9743-554e20fddcca. Every limitation states that the directive binds the member states, that no Belgian transposition was found as of 9 December 2026, and that Book 6 arts. 6.41-6.53 remain the Belgian text until amended. Every quote was checked programmatically as an exact substring of the re-extracted passage (same loader and block join as `legal-review.py`), and every evidence item is used by a claim. Before writing, `docs/legal-knowledge/propositions/` was searched for "2024/2853" and the source ID: only the two Book 6 propositions above mentioned it.

### Findings and blockers

- **No Belgian transposition.** The deadline is today (9 December 2026) and no Belgian act was found. Book 6 still holds the 85/374 regime (EUR 500 deductible, private-use goods only, tangible movables, "reasonable time" for a supplier). The effect of late transposition was not researched.
- **The date itself.** Art. 2(1) covers products placed "na" (after) 9 December 2026; art. 21 keeps 85/374/EEC for products placed "vóór" (before) that date. A product placed on the market on 9 December 2026 falls under neither literal wording; recital 63 is consistent with the new directive covering it. This changes no Flie behaviour, so it is recorded as documentation only (in the limitations of lk-7a38237a), not in the open-question register.
- **Flie as software.** Whether the Flie project's software falls under the open-source exclusion (art. 2(2), recitals 14-15), and whether a company deploying it for its own use is a manufacturer that puts it into service (art. 4(9), 4(10)(c)), is not answered. Company records in Flie are professional-use data, which art. 6(1)(c) and recital 22 exclude from compensable damage.
- **Correlation table.** The annex lists "Artikel 2, lid 5" of the new directive, which has no paragraph 5 (art. 2 has four). The table is not used.
- **Retention.** The 10-year and 25-year expiry periods may bear on how long a company keeps installation records; Flie sets no default and this is noted only in a limitation.

**Blockers:** none.

## 2. Works that do not need an architect (Architect Act art. 4)

Duplicates: before writing, `docs/legal-knowledge/propositions/` was searched for the four source IDs and for "architect". No proposition cited the four sources, and none covered the regional architect exemptions.

### Texts consulted

| Source | What was read | Used for |
|---|---|---|
| `flemish-architect-exemption-decree-2003-05-23` | Arts. 1, 1/1 (version from 17 July 2021), 2, 3, 4; arts. 5 to 7 as context | Two Flemish propositions |
| `brussels-permit-architect-exemption-decree-2008-11-13` | Title, Title II heading, arts. 2/4, 4/1/1, 10/1, 11, 13/1, 15, 19, 21 (1°, b), 21/1, 23, 32/1; arts. 9, 10, 13, 14/1, 18, 27 as context | Two Brussels propositions |
| `brussels-planning-code-cobat-2004` | Art. 98 § 1 (context for art. 23, 6°) | Limitation only |
| `walloon-planning-code-codt-regulatory-part-fr` | Arts. R.IV.1-1 (consolidated, including the German-speaking Community version) and R.IV.1-2 | Walloon proposition |
| `gazette-2025-04-29-codt-r-iv-1-1` | Decree of 10 April 2025, art. 1 (introduction of the new R.IV.1-1) and art. 7 (entry into force); table pages tried | Walloon proposition |
| `walloon-planning-code-codt-2016-fr` | Art. D.IV.4 (points referenced by R.IV.1-2) | Walloon proposition |
| `architect-profession-act-1939-02-20` | Art. 4 (existing proposition) | Changed limitation |

### Changed

- [lk-6d292207-ef99-486d-8fdc-0b5d02c312dc](../propositions/lk-6d292207-ef99-486d-8fdc-0b5d02c312dc.json) (Architect Act art. 4): the clause "the royal decree listing works exempt … and regional exemption lists were not read" was replaced by a "9 December 2026 follow-up:" sentence. It names the archived regional texts, links the five new propositions and notes that the Walloon table could not be read and the royal decree of 16 December 1971 was not read. The sentences about the fine in francs are unchanged.

### Created

- [lk-0b854c15-4ac4-4ebc-976f-31588df5be0b](../propositions/lk-0b854c15-4ac4-4ebc-976f-31588df5be0b.json): Flanders, decree of 23 May 2003 art. 1/1. Covers interior works and works on the outer surfaces of a permitted building without a construction problem or stability change; small buildings of at most 40 m² (eaves 3 m, ridge 4.50 m); modular constructions of at most 50 m² and 3.5 m; walls, fences, paving and pools; demolition of detached buildings.
- [lk-c1df48ca-80fa-46c9-be58-5094d1a54bfd](../propositions/lk-c1df48ca-80fa-46c9-be58-5094d1a54bfd.json): Flanders, arts. 2 to 4. Covers acts that only a municipal regulation subjects to a permit, technical works that are not buildings, and other listed acts, including function changes and changes in the number of dwellings without a construction problem or stability change.
- [lk-74bd296f-1606-40b8-a761-b8ea6e159d91](../propositions/lk-74bd296f-1606-40b8-a761-b8ea6e159d91.json): Brussels, arts. 10/1, 11, 13/1, 15 and 19. Covers interior works without stability works or a change of volume or appearance, changes of use or destination (floor area below 200 m² under art. 13/1), and demolition of annexes. Excludes projects in BWRO annexes A and B and protected property.
- [lk-0e443b7a-a838-49e6-bc39-aef11b96edf0](../propositions/lk-0e443b7a-a838-49e6-bc39-aef11b96edf0.json): Brussels, arts. 4/1/1, 23 and 32/1. Covers outbuildings (9 m², 3.00 m), fences and partition walls, antennas and solar collectors, uncovered pools, changes to openings or windows without a stability problem, insulation works of art. 21/1, modular site installations and signs on site hoardings, and tree works and small public toilets.
- [lk-e03f1d26-d2d1-4660-a107-abad6710afed](../propositions/lk-e03f1d26-d2d1-4660-a107-abad6710afed.json): Wallonia, CoDT arts. R.IV.1-1 (as replaced from 1 May 2025) and R.IV.1-2. The nomenclature marks the works that need no architect. R.IV.1-2 adds demolition, relief changes and (de)forestation (D.IV.4, 3°, 9°, 10°); changes of destination without an effect on load-bearing structures or volume; fixed or mobile installations; and technical works.

All say that Flie does not decide whether an architect is required. A project may record the company's or the architect's own assessment as office data.

### Findings and blockers

- **Blocker (Wallonia):** the R.IV.1-1 nomenclature table could not be read. Justel does not reproduce it ("Image non reprise", pointing to the Gazette of 29 April 2025, p. 45482), and the text layer of the table pages in the Gazette excerpt is garbled by font encoding, so no row can be quoted. The rows on façades, roofs, verandas, annexes, carports and demolition therefore remain unstated. They need a visual reading of the Gazette pages or a clean text. The consolidated text still carries an older table for the German-speaking Community version, which was not used.
- **Brussels, two readings:** art. 21, 1°, b and art. 21/1 exempt the outbuilding and the insulation works from a permit. The architect exemption that art. 23, 1° and 7°, gives for the same works would therefore matter only where a permit is still needed. Which conditions art. 23 carries over is not settled. This changes no Flie behaviour, so it is recorded as documentation only.
- **Flanders:** art. 5 of the 2003 decree is noted as repealing the royal decree of 16 December 1971 (the federal exemption list under Architect Act art. 4). That royal decree is not archived, and its status in Brussels and Wallonia was not verified.
- **Undefined terms:** "constructieprobleem", "stabiliteit(swerken)" and "structures portantes" are not defined in the articles read. Whether a job meets them is a professional assessment.
- **Extraction:** the Justel and CoDT texts render accents and degree signs as U+FFFD. Quotes stop before them, which leaves some short fragments in the Walloon proposition.
- **Personal data:** nothing from the Gazette excerpt's other notices was quoted or copied.

### Open points

- Visual or clean-text reading of the Walloon R.IV.1-1 nomenclature (Gazette of 29 April 2025, pp. 45482 and following).
- The royal decree of 16 December 1971 and its status outside Flanders.
- The Brussels Title III exemptions for protected property (arts. 34/3, 35/24, 35/27 and others).
- The Flemish government's list of permit-requiring function changes (art. 4, 5°).

## 3. Public procurement award decree

The royal decree of 18 April 2017 on award in the classic sectors (`public-procurement-award-royal-decree-2017-04-18`, Justel consolidated Dutch text, updated to 14 January 2026) was archived after [P1-075](p1-075.md). Only its operative articles were used, not the Report to the King in the same file. Every proposition is PROPOSED with `review: null`: unreviewed research, not legal advice and not an executable rule.

### Texts consulted

| Source | What was read | Used for |
|---|---|---|
| `public-procurement-award-royal-decree-2017-04-18` | Arts. 4, 7, 11, 38, 39, 62, 63, 70, 90, 124; title and in-force note | Seven new propositions |
| `procurement-execution-rules-2013` | Art. 38/7 (`p-6ce7a2f510eb164c3afd3bdd`); art. 38/8 already covered | New price revision proposition |
| `public-procurement-act-2016` | Art. 42 § 1, 1° a) (`p-b158e8fb7463e41042c84300`), art. 92 (`p-a87745043ee071a5a07da9ba`) | Context evidence for arts. 90 and 124 |

### Changed

- [lk-cfe13ecb-4795-44fc-a120-93a797746c54](../propositions/lk-cfe13ecb-4795-44fc-a120-93a797746c54.json) (Act arts. 9-10, lump sum and price revision): the "not read" limitation now starts "9 December 2026 follow-up:" — the award decree holds no price revision rule; art. 38/7 is in the 2013 execution rules and is covered by lk-18f90b07. The art. 57 (1976 Act) and FPS Economy note parts are kept.

### Created

- [lk-22ee3c05-a395-4cff-b881-735c7c51d416](../propositions/lk-22ee3c05-a395-4cff-b881-735c7c51d416.json) — arts. 7 and 11: European thresholds from 1 January 2026 (works EUR 5,404,000; supplies and services EUR 140,000 / 216,000; social services EUR 750,000) and the estimated value excluding VAT, with no splitting.
- [lk-2af511a5-e3dc-45ce-8dbb-9287b3f00319](../propositions/lk-2af511a5-e3dc-45ce-8dbb-9287b3f00319.json) — arts. 38-39: ESPD only at or above the European threshold; below it the authority may not ask for it and the tender is an implicit sworn statement on exclusion grounds.
- [lk-446a819f-a18d-4bb3-9e3a-96a5c38989ef](../propositions/lk-446a819f-a18d-4bb3-9e3a-96a5c38989ef.json) — art. 62: social security debt, EUR 3,000 tolerance or observed deferral, Telemarc check within 20 days, NSSO certificate for the last expired quarter, one-time regularisation, claims on public bodies at least the debt less EUR 3,000.
- [lk-d8754177-9107-4a75-923f-1a5f9580bb7b](../propositions/lk-d8754177-9107-4a75-923f-1a5f9580bb7b.json) — art. 63: the same for tax debts, plus FPS Finance in doubt and other tax debts only if the documents say so.
- [lk-0faa9958-ab8f-4b8a-87b9-e38424403c71](../propositions/lk-0faa9958-ab8f-4b8a-87b9-e38424403c71.json) — art. 70: required recognition stated in the notice; tender states recognition, foreign certificate or art. 3 first paragraph 2° of the 1991 Act; ESPD shortcuts; no ESPD for works below the threshold. Links lk-0825683e, lk-b4b5aa98, lk-fd674bb9.
- [lk-e1d28ea6-6901-4394-be84-b8454e5e3e75](../propositions/lk-e1d28ea6-6901-4394-be84-b8454e5e3e75.json) — Act art. 42 § 1, 1° a) with decree art. 90: negotiated procedure without prior publication below the art. 11, 2° amount (EUR 140,000), and lots under EUR 100,000 up to 20 percent.
- [lk-4e97f39d-c6f8-451e-9290-257f9a2a9e6c](../propositions/lk-4e97f39d-c6f8-451e-9290-257f9a2a9e6c.json) — arts. 4 § 3 and 124 with Act art. 92: below EUR 30,000 only arts. 6, 7 and 124 apply; consultation of several operators where possible, proof of consultation, accepted invoice.
- [lk-18f90b07-9a53-4b7e-acec-e2fbd8d096e0](../propositions/lk-18f90b07-9a53-4b7e-acec-e2fbd8d096e0.json) — 2013 execution rules art. 38/7: mandatory revision clause for works on wages and social charges plus materials etc.; not mandatory below EUR 120,000 and under 120 working or 180 calendar days.

Duplicates: no existing proposition cited the award decree or art. 38/7 (`p-6ce7a2f…`). lk-b7ea09ba covers arts. 38/8-38/12 only. The Act-level rules (art. 68 debts lk-84cae946, art. 73 ESPD lk-f3149e24, art. 92 limited value lk-c10cd665) are linked, not restated.

### Findings and blockers

- Art. 90, 1° gives no figure; it points to the art. 11, 2° amount (EUR 140,000 since 1 January 2026), so the negotiated-procedure ceiling moves with each threshold adjustment. Point 1° is read as applying to works too.
- The art. 38/7 exemption is read as cumulative (amount below EUR 120,000 **and** short initial period).
- The 2013 execution rules archive is updated only to 16 September 2024; later amendments to art. 38/7 were not verified.
- Damaged characters hide article numbering (°, §) in several passages; numbering was read from context and noted in the limitations.
- Not read: decree arts. 6 and 93, annex 2; 2013 decree art. 38 and annex 1; art. 3 first paragraph 2° of the 1991 recognition Act.

Blockers: none.

## 4. Deposit and Consignment Office and FPS Economy price revision indices

Follow-up of [lk-fe57db13](../propositions/lk-fe57db13-9747-4483-a23e-db2dc311976f.json) (Breyne security) and [lk-8f941c35](../propositions/lk-8f941c35-1dfc-4789-8fc8-4b273b0c3735.json) (Breyne price revision) with newly archived texts. Every proposition stays PROPOSED with `review: null`. Every quote was checked programmatically as an exact substring of the re-extracted passage text (same loader and block join as `legal-review.py`), no quote contains a U+FFFD character, and every evidence item is used by a claim. `python3 scripts/legal-review.py check > /dev/null` exits 0 after the last write.

### Texts consulted

| Source | What was read | Used for |
|---|---|---|
| `deposit-consignment-office-act-2018-07-11` | Whole Act (arts. 1-31), Justel header and change list (text updated to 1 June 2026) | Two new propositions; lk-fe57db13 limitation |
| `deposit-consignment-office-royal-decree-150-1935-03-18` | Title and amendment list only (repealed) | Repeal confirmed from the 2018 Act, arts. 26 and 31 |
| `fps-economy-wage-social-charges-s-values-2026` | Whole PDF (summaries of circulars 544.893 to 544.901); the 1 October 2026 summary quoted | One new proposition; lk-8f941c35 limitation |
| `fps-economy-price-revision-indices-page-2026-12-09` | All fifteen passages | One new proposition; lk-8f941c35 limitation |
| `fps-economy-index-i-2021-price-revision-guide` | Existing proposition lk-e1ddf324 only (duplicate check) | Cross-reference |

### Changed

- [lk-fe57db13-9747-4483-a23e-db2dc311976f](../propositions/lk-fe57db13-9747-4483-a23e-db2dc311976f.json) (Breyne security): the "current rules of the Deposit and Consignment Office were not verified" part replaced by a "9 December 2026 follow-up:" sentence: royal decree no. 150 of 1935 repealed from 1 January 2019 by the Act of 11 July 2018, the Office's role, the receipt as title, return on proof of entitlement and the art. 19/1 release of Breyne securities. The 1926/1937 decrees remain unverified.
- [lk-8f941c35-1dfc-4789-8fc8-4b273b0c3735](../propositions/lk-8f941c35-1dfc-4789-8fc8-4b273b0c3735.json) (Breyne price revision): limitation appended pointing to the S/s values and the index page; guidance only, fourth quarter 2026 only.

### Created

- [lk-1c7ae15d-e5a6-4496-aa20-e9f6078ea29a](../propositions/lk-1c7ae15d-e5a6-4496-aa20-e9f6078ea29a.json) — Act of 11 July 2018, arts. 2-4, 6, 11-12, 26, 30-31: what consigning is, the Office as a separate FPS Finance service that alone receives, keeps and returns consigned goods for the State, compulsory electronic application for legal persons and professionals, receipt as title, repeal of royal decree no. 150 from 1 January 2019.
- [lk-64e32f38-fad2-4c0d-b2af-5f8da725b59a](../propositions/lk-64e32f38-fad2-4c0d-b2af-5f8da725b59a.json) — Act of 11 July 2018, arts. 19, 19/1, 21, 22, 24, 27/1: return on proof of entitlement after costs; release to the depositor of public procurement securities after fifteen years and Breyne securities ten years after provisional acceptance (else fifteen after lodging) unless proceedings to draw on them were started and notified; thirty-year forfeiture.
- [lk-3fd59444-cc9b-49f8-ba0c-1f02e4408cb5](../propositions/lk-3fd59444-cc9b-49f8-ba0c-1f02e4408cb5.json) — FPS Economy summary of circular 544.901 (guidance): construction minimum wages on 1 October 2026 and the S/s values (average wage 20,53517 plus social charges per category A-D and employer size) for 1 October to 31 December 2026.
- [lk-6de3eb08-94ab-4eb7-9db9-66ad7fe25380](../propositions/lk-6de3eb08-94ab-4eb7-9db9-66ad7fe25380.json) — FPS Economy price revision indices page (guidance): what FPS Economy publishes (I-2021 and I+, K1/K2, public works indicators on base December 2023 = 100, old index I; wage scales, social charges, S and s) and the update dates shown on 9 December 2026.

### Findings and blockers

- The 2018 Act itself addresses the Breyne security: art. 19/1, 2° (inserted by the Act of 27 June 2021) lets the Office release a security lodged under art. 3 of the royal decree of 21 October 1971 to the depositor ten years after provisional acceptance. This is a long-stop release, separate from the normal release in halves under art. 3 of that decree (corrected by the Fable review of 10 December 2026; art. 4 is the completion guarantee).
- The 2018 Act does not set the forms a security may take; the 1926 and 1937 decrees and the Act's implementing royal decrees are not archived and were not read.
- The Justel header says arts. 6-9 are amended "in the future" by the Act of 5 July 2022 (in force 1 January 2025), but the consolidated text shows no amendment marks there; the current wording of arts. 6-9 was not verified.
- The S/s summary does not define how S and s enter a revision formula, and its PDF tables are flattened in extraction; the column order A-D was checked against the stated percentages. The formula's legal basis (royal decree of 14 January 2013; Breyne decree art. 1) was not read for these propositions, and whether these FPS Economy publications are the indices the 1971 decree names was not verified.
- Contact e-mail addresses in the FPS Economy sources were not quoted. No personal data of private persons is quoted.

## Second pass on 9 December 2026: texts still missing after the first follow-up

After merging the latest `main`, the texts that the batch reports and sections 1 to 4 still named as missing were checked against the archive: none was there. Nine were saved (commit "Archive the texts P1-071 to P1-075 still named as missing"): Civil Code Book 1 (`civil-code-book-1-general-provisions-2022`, and the Act as published, `civil-code-book-1-act-2022-04-28`), the Book 5 Act as published (`civil-code-book-5-act-2022-04-28`), the royal decree of 16 December 1971 (`architect-exemption-royal-decree-1971-12-16`, title and amendments only), the Flemish decree of 14 April 2000 on permit-requiring function changes, the royal decrees of 11 March 1926 (repealed) and 14 March 2002 on joint securities, the ministerial decree of 23 January 1937 on global securities and the royal decree of 4 May 2020 executing the Deposit and Consignment Office Act. Justel has no newer consolidation of `procurement-execution-rules-2013` (16 September 2024) or `breyne-act-1971` (21 March 2024). Three texts could not be saved and are listed in [texts to download](../../texts-to-download.md#from-legal-research-p1-071-to-p1-075-9-december-2026): a readable text of the Walloon R.IV.1-1 table (the Gazette shows it as an image; Wallex was refused by the network), the ministerial decree under arts. 2 and 3 of the royal decree of 4 May 2020, and the consolidated Directive 85/374/EEC.

Second-pass totals: 10 propositions created, 28 changed.

## 5. Civil Code Books 1 and 5: transitional rules, notification and time limits

Follow-up of the Book 5 propositions from earlier batches, which said that the transitional rules of the Act of 28 April 2022 and Book 1 art. 1.5 were not read. Every proposition stays PROPOSED with `review: null`. Every quote was checked programmatically as an exact substring of the re-extracted passage text (same loader and block join as `legal-review.py`) before the file was written, no quote contains a U+FFFD character, and every evidence item is used by a claim. `python3 scripts/legal-review.py fill` filled no dates (the Justel passages are undated) and `python3 scripts/legal-review.py check > /dev/null` exits 0 after the last write (4797 propositions, all PROPOSED). The files were formatted with `prettier --write`.

Duplicates: before writing, `docs/legal-knowledge/propositions/` was searched for the three source IDs, "civil-code-book-1", "Book 1", "1.5", "1.7" and "28 April 2022". No proposition cited the new sources or stated arts. 1.2, 1.5 or 1.7; "28 April 2022" appeared only in the 24 Book 5 limitations changed below.

### Texts consulted

| Source | What was read | Used for |
|---|---|---|
| `civil-code-book-5-act-2022-04-28` | Header (publication 1 July 2022, in force 1 January 2023), arts. 62-65, art. 29 and the amendment list | Book 5 transitional proposition; 24 changed limitations |
| `civil-code-book-1-act-2022-04-28` | Whole act (arts. 1-5), header and amendment list | Book 1 transitional proposition |
| `civil-code-book-1-general-provisions-2022` | Arts. 1.1-1.12 (all of the archived consolidated text), header (text updated to 27 December 2023) and amendment list | Propositions on arts. 1.2, 1.4-1.5 and 1.7; art. 1.1 and 1.3 in limitations |
| `docs/legal-sources.md` (Book 7 entry) | Note on the Act of 22 July 2026 (Book 7) and its art. 49 transitional rule | Limitation of the art. 1.2 proposition only; Book 7 not re-read |

### Changed

All 24 Book 5 propositions whose limitation said that the transitional rules of the Act of 28 April 2022 were not read or not verified: that clause or sentence was replaced by a "9 December 2026 follow-up:" sentence stating the art. 64 rule and naming [lk-b2febcb4](../propositions/lk-b2febcb4-a032-45aa-ba3f-f40f8833e73d.json); in lk-752764c5 the "art. 1.5 was not read" limitation was also replaced by a follow-up sentence pointing to [lk-38d3ed9c](../propositions/lk-38d3ed9c-04d3-4f8d-89c8-54badfa78c06.json). The rest of each file is unchanged (checked with `git diff`: one line per file, two in lk-752764c5): [lk-01441f08](../propositions/lk-01441f08-510f-43dd-b52c-67980a9027a2.json), [lk-024a2515](../propositions/lk-024a2515-e0e7-4a41-9f64-a4b7bad78aef.json), [lk-1590aa2c](../propositions/lk-1590aa2c-e766-4598-9c57-77c7824d1bd4.json), [lk-1629af6b](../propositions/lk-1629af6b-4e51-4a54-92de-beff1820d0aa.json), [lk-2a59db47](../propositions/lk-2a59db47-8fbf-4810-a6db-5cfb971671b8.json), [lk-4580f520](../propositions/lk-4580f520-5ed1-4c88-9fd0-cf3092ea241e.json), [lk-4d424513](../propositions/lk-4d424513-e0ba-43c2-8a89-060b5f540994.json), [lk-6f057b52](../propositions/lk-6f057b52-eb2d-4dc2-ab62-492002809d84.json), [lk-73e38075](../propositions/lk-73e38075-a369-497f-b5eb-86b263971eba.json), [lk-752764c5](../propositions/lk-752764c5-187a-4725-bfa6-8963841f2f3e.json), [lk-8a386fa6](../propositions/lk-8a386fa6-d3a5-4775-9c43-20b7f7d9569b.json), [lk-8fc90158](../propositions/lk-8fc90158-f2be-4001-aa61-491c9bff121b.json), [lk-9ecc87fb](../propositions/lk-9ecc87fb-356a-4e71-8e4c-8d946410117e.json), [lk-a564cb0a](../propositions/lk-a564cb0a-ddb8-45c1-983d-27af42d81de4.json), [lk-a6d40ae7](../propositions/lk-a6d40ae7-0df1-45be-af85-8205bf1b05ae.json), [lk-a70d4b5b](../propositions/lk-a70d4b5b-9600-430f-92c3-7b480d7461e6.json), [lk-adbc7d22](../propositions/lk-adbc7d22-9c15-4079-b0a6-afbfc378fe68.json), [lk-b04249eb](../propositions/lk-b04249eb-c21e-41fa-9ab3-34a24b2b9058.json), [lk-bf11d1e8](../propositions/lk-bf11d1e8-488c-4681-af12-16e987d768f6.json), [lk-caaac4ec](../propositions/lk-caaac4ec-e6ac-45c0-8b49-7e3a3190a542.json), [lk-d3eaa748](../propositions/lk-d3eaa748-87dd-45b5-b718-b1dafbaefb15.json), [lk-d8fdd2cf](../propositions/lk-d8fdd2cf-a2e6-4d04-9cb5-6d7398f03683.json), [lk-e38da99e](../propositions/lk-e38da99e-ae36-4816-93ad-72bcd8533cb2.json), [lk-ee0f18b1](../propositions/lk-ee0f18b1-f3d3-44c9-9c52-ee87ecd749c6.json).

### Created

- [lk-b2febcb4-a032-45aa-ba3f-f40f8833e73d](../propositions/lk-b2febcb4-a032-45aa-ba3f-f40f8833e73d.json) — Book 5 Act arts. 64-65: Book 5 governs legal acts and facts from 1 January 2023; unless the parties agreed otherwise, the old Civil Code governs the future effects of earlier acts and facts and later acts and facts concerning an obligation that arose from them; art. 29 in force 1 July 2022.
- [lk-4cd487d3-0983-4dd9-97e8-487b74031e9d](../propositions/lk-4cd487d3-0983-4dd9-97e8-487b74031e9d.json) — Book 1 Act arts. 3 and 5: the same rule for Book 1 (so arts. 1.5 and 1.7 do not govern notices and time limits on pre-2023 contracts unless agreed), in force 1 January 2023.
- [lk-5f3b6ba2-2372-4310-9154-24081fcd08af](../propositions/lk-5f3b6ba2-2372-4310-9154-24081fcd08af.json) — art. 1.2: a law provides for the future; retroactivity only for a public-interest objective; a new law reaches future effects of earlier situations, but contracts stay under the old law unless the new law is of public order or mandatory or applies to running contracts; validity follows the law at conclusion; a statute's own transitional rule prevails.
- [lk-38d3ed9c-04d3-4f8d-89c8-54badfa78c06](../propositions/lk-38d3ed9c-04d3-4f8d-89c8-54badfa78c06.json) — arts. 1.4-1.5: a declaration that must reach a person can be withdrawn until it does; a notification reaches the addressee when the addressee takes notice or reasonably could have; for electronic means the "could have" branch needs the addressee's prior acceptance of the address or means used.
- [lk-0c3efb1e-5dfb-4ded-a6df-d9e78987e9c9](../propositions/lk-0c3efb1e-5dfb-4ded-a6df-d9e78987e9c9.json) — art. 1.7: periods start the day after the trigger (hours: immediately); weekends and public holidays count unless excluded or the period is in working days; a last day on a Saturday, Sunday or public holiday moves to the end of the next working day (not for backward periods); at least two working days in any period of two days or more; semester, quarter, half month and non-consecutive months and years defined; all unless the law or a legal act provides otherwise.

All are jurisdiction BE, register entry REG-600e2dda-9c52-4d23-9743-554e20fddcca, PROPOSED with `review: null`.

### Findings and blockers

- **Art. 64 goes further than "contracts before 2023".** The earlier limitations assumed that only pre-2023 contracts stay under the old Civil Code. Art. 64, 2° also keeps the old rules for legal acts and facts after 1 January 2023 that concern an obligation from an earlier act or fact (for example a notice of default or termination given today on a 2022 contract). The parties may agree otherwise. The same rule, almost word for word, is art. 3 of the Book 1 Act, so arts. 1.5 and 1.7 also do not govern notices and time limits on such obligations.
- **Art. 1.2 and art. 64 differ.** Art. 1.2 lets a mandatory or public-order new law reach running contracts. Art. 64 contains no such exception. Art. 1.2 gives way to "andersluidende bepalingen", so art. 64 is read as governing Book 5. Whether a mandatory Book 5 rule still reaches pre-2023 contracts was not researched. This changes no Flie behaviour, so it is recorded as documentation only.
- **Receipt, not dispatch (art. 1.5).** For Flie, "sent" is not legal receipt. An e-mail notice reaches a customer who has not accepted e-mail in advance only when the customer actually takes notice of it. The propositions say Flie records sending and any confirmed receipt as separate facts and decides nothing. Special laws prevail ("onverminderd de bijzondere wetten", art. 1.1), for example registered letters and employment-law notices. They were not read.
- **Art. 1.7 gaps.** The article does not say on which day a period in weeks, months or years ends, or how the two-working-day minimum extends a period. It does not list the public holidays either. The Justel text of § 4 reads "een behaalde prestatie", apparently a typo for "bepaalde"; the Gazette wording was not checked. The Judicial Code, employment-law and procurement period rules were not read.
- **Consolidation lag.** The archived Book 1 text is updated only to 27 December 2023. Justel lists the Act of 22 July 2026 (published 23 September 2026) as amending arts. 1.8 and 1.13, and the archived text has not worked in either change (art. 1.13 is absent). Arts. 1.2, 1.4, 1.5 and 1.7 are not on the amendment list. The 2026 amendments were not read.
- **Extraction.** The section sign and the degree sign are rendered as U+FFFD, so quotes start after the paragraph and point numbers.

**Blockers:** none.

## 6. Securities for contractors and works without an architect

Duplicates: before writing, `docs/legal-knowledge/propositions/` was searched for the six new source IDs. No proposition cited them. Every new quote was checked programmatically as an exact substring of the re-extracted passage (same loader and block join as `legal-review.py`) and stops before any U+FFFD character. Every evidence item is used by a claim. The files were formatted with `prettier --write`, then `python3 scripts/legal-review.py fill` was run. `python3 scripts/legal-review.py check > /dev/null` exits 0 (4802 propositions, all PROPOSED).

### Texts consulted

| Source | What was read | Used for |
|---|---|---|
| `contractor-joint-security-royal-decree-2002-03-14` | Arts. 1-13, preamble, Justel header | Joint-security proposition; Breyne limitation |
| `contractor-joint-security-royal-decree-1926-03-11` | Title and amendment list (repealed; no article text) | Repeal evidence in the joint-security proposition |
| `deposit-consignment-office-global-security-ministerial-decree-1937-01-23` | Arts. 1-8, preamble, Justel header | Global-security proposition |
| `deposit-consignment-office-royal-decree-2020-05-04` | Arts. 1-7 (with 4/1-4/5), preamble, header, amendment list | Lodging and release proposition; limitations of the Breyne and Deposit Office Act propositions |
| `deposit-consignment-office-act-2018-07-11` (already archived) | Arts. 6, 26, 30, 31 | Status of the 1937 decree; electronic application |
| `breyne-royal-decree-1971` (already archived) | Art. 3 (forms of the security) | Joint- and global-security propositions |
| `architect-exemption-royal-decree-1971-12-16` | Title and amendment list only | Repeal proposition |
| `flemish-permit-function-changes-decree-2000-04-14` | Art. 2, §§ 1-3 (version from 28 July 2025), art. 5, §§ 1-3, arts. 6-7; arts. 1, 3 and 4 show only "..." | Function-change and repeal propositions |
| `flemish-architect-exemption-decree-2003-05-23` (already archived) | Art. 4, 5°, and art. 5 | Link to the function-change list; Flemish repeal of the 1971 decree |
| `architect-profession-act-1939-02-20` (already archived) | Art. 4, third paragraph | Basis of the 1971 royal decree |

### Changed

- [lk-fe57db13-9747-4483-a23e-db2dc311976f](../propositions/lk-fe57db13-9747-4483-a23e-db2dc311976f.json) (Breyne security): removed the sentence saying the forms of the security were not verified. The "9 December 2026 follow-up:" text now names the four forms in art. 3, the repeal of the 1926 decree by the 2002 decree, the unclear status of the 1937 decree and the euro-only rule of the 2020 decree. It says which forms are accepted for a Breyne security today was not established.
- [lk-6d292207-ef99-486d-8fdc-0b5d02c312dc](../propositions/lk-6d292207-ef99-486d-8fdc-0b5d02c312dc.json) (Architect Act art. 4): "the royal decree of 16 December 1971 … was not read" is replaced by a follow-up sentence. It covers the repeal by Brussels in 1992 and Flanders in 2003 (art. 2 already in 2000), says no Walloon act is listed, and notes that the article text is not archived.
- [lk-c1df48ca-80fa-46c9-be58-5094d1a54bfd](../propositions/lk-c1df48ca-80fa-46c9-be58-5094d1a54bfd.json) (Flemish architect exemption arts. 2-4): "the list of permit-requiring function changes … was not read" is replaced by a follow-up sentence summarising art. 2 of the 2000 decree. It notes that taking that decree as the list in art. 4, 5°, is a reading.
- [lk-64e32f38-fad2-4c0d-b2af-5f8da725b59a](../propositions/lk-64e32f38-fad2-4c0d-b2af-5f8da725b59a.json) (Deposit Office Act, release): one limitation was added. Under the 2020 decree, art. 3, the Minister of Finance sets the documents needed for release. That ministerial decree was not read.

### Created

- [lk-c8263887-57f2-4f81-82ee-6de2a588b3b2](../propositions/lk-c8263887-57f2-4f81-82ee-6de2a588b3b2.json): the forms of a Breyne security (Breyne RD art. 3). Also the joint security under the royal decree of 14 March 2002: who may act as surety, a deposit of at least EUR 20,000 in cash or eligible securities, a joint and several undertaking for each award, payment on default, and the repeal of the 1926 decree from 29 March 2002.
- [lk-1b98cbb2-ca12-4162-acda-0f14be0f3169](../propositions/lk-1b98cbb2-ca12-4162-acda-0f14be0f3169.json): the global security under the ministerial decree of 23 January 1937. It covers a deposit of at least 500,000 francs in public funds of one type, a top-up on a 10% fall, a deed in duplicate per contract, and exclusions. Its legal basis was repealed from 1 January 2019, and whether the decree still applies is not established.
- [lk-e57aa5bf-b911-4d10-96ae-aa91f5fc2c22](../propositions/lk-e57aa5bf-b911-4d10-96ae-aa91f5fc2c22.json): lodging and release under the royal decree of 4 May 2020. It covers euro only, with exceptions for securities imposed by law and for joint securities; the data, documents and release documents set by the Minister; national register and KBO numbers; interest at the one-year OLO yield, between 0% and 2.50%; and the electronic application under the Act, art. 6.
- [lk-e2c025ea-0afa-4b08-9f0f-b532009be713](../propositions/lk-e2c025ea-0afa-4b08-9f0f-b532009be713.json): the Flemish permit-requiring function changes (art. 2, version from 28 July 2025). It covers ten main functions; exceptions for military use and emergency shelter; a permit always needed for an operator's dwelling; complementary functions in a dwelling exempt up to 100 square metres; and entry into force on 1 May 2000.
- [lk-8ed02982-9ce2-4a39-8fc7-c392d497b816](../propositions/lk-8ed02982-9ce2-4a39-8fc7-c392d497b816.json): the royal decree of 16 December 1971 on exemptions from the architect, the permit or the delegated official's opinion. Brussels repealed it on 29 June 1992 and Flanders on 23 May 2003; Flanders had already repealed art. 2 on 14 April 2000. Its status in Wallonia is not established.

All five are PROPOSED with `review: null` and register entry REG-600e2dda-9c52-4d23-9743-554e20fddcca. The two planning propositions also carry REG-21d350fa-36ce-433c-9ee8-9e67afa27362. Every limitation says that Flie records dates, references and assessments as office data only. Flie does not lodge or release securities and does not decide whether a permit or an architect is needed.

### Findings

- **Forms of a Breyne security are uncertain today.** Breyne RD art. 3 names four forms: cash, public funds, a joint surety under the 1926 decree and a global security under the 1937 decree. The 1926 decree was repealed in 2002. Its successor applies to public procurement contractors and concessionaires and does not mention Breyne. Since 17 May 2020 the Office accepts only euro, except for consignments in securities imposed by law and for joint securities (2020 RD art. 1). Whether public funds, a joint security under the 2002 decree or a global security is still accepted for a Breyne security was not established.
- **The 1937 global security.** It was taken under royal decree no. 150 of 1935, which was repealed from 1 January 2019. Art. 30 of the Act of 11 July 2018 keeps orders under that decree in force where they do not conflict with the Act. Whether this decree survives is not established. Its preamble also cites the royal decree of 12 December 1934, which art. 26, 2°, of the same Act repealed.
- **Outdated reference in the 2002 decree.** Art. 9 still refers to art. 20, § 2, of the annex to the royal decree of 26 September 1996 (general execution rules), which has since been replaced. This was not resolved. Internal cross-references in the decree are also off as archived. Art. 3 refers to the undertakings of art. 5, which are in art. 6. Arts. 7 and 8 refer to the deposit of art. 2, which is in art. 3. Art. 10 refers to the surety "overeenkomstig artikel 8". The cause was not researched.
- **Missing ministerial decree.** The ministerial decree that sets the data, documents and release documents under 2020 RD arts. 2-3 is not archived. So the documents a contractor gives to lodge or release a security are still unknown.
- **The 1971 royal decree.** Only the title and amendment list are archived. No Walloon act is listed, so its status in Wallonia (and the German-speaking area) is not established. The Flemish decree of 14 April 2000 says it enters into force on 1 May 2000, but the list gives its publication as 18 May 2000. This was not researched.
- **Function-change list.** Art. 4, 5°, of the Flemish decree of 23 May 2003 refers to a list "op te stellen" (to be drawn up) by the Flemish government and names no instrument. Treating the decree of 14 April 2000 as that list is a reading, not stated in either text.
- **Date of the 1926 repeal.** The task brief gave 28 March 2002. The archived 2002 decree (art. 12 and the Justel header) and the manifest title give entry into force, and so repeal, from 29 March 2002. The propositions use 29 March 2002.

**Blockers:** none.

## Third pass on 10 December 2026: texts archived on main afterwards

After the Fable review, the latest `main` was merged. It holds `walloon-codt-r-iv-1-1-nomenclature-wallex-2025`, a readable Wallex copy of the R.IV.1-1 table that section 2 could not read. The ministerial decree under arts. 2 and 3 of the royal decree of 4 May 2020 is still not published, and Justel shows no newer consolidation of the Breyne Act, the Recognition Act, Civil Code Books 1 and 5 or the 2013 execution rules ([texts to download](../../texts-to-download.md#from-legal-research-p1-071-to-p1-075-9-december-2026)). Review open point 5 (the Act of 18 May 2026 and the 1960 Act) was researched on the saved texts. Changed propositions returned to PROPOSED and were reviewed again by Fable (see the [review](p1-071-075-review.md#third-pass-10-december-2026)).

## 7. Walloon table of works without an architect (CoDT art. R.IV.1-1)

The follow-up of 9 December 2026 could not read the nomenclature table of CoDT art. R.IV.1-1 (section 2 of the [follow-up report](p1-071-075-followup.md), Walloon blocker). The Wallex consolidated annex has since been archived as `walloon-codt-r-iv-1-1-nomenclature-wallex-2025`, with a readable text layer. Before writing, `docs/legal-knowledge/propositions/` was searched for the source ID. No proposition cited it.

### Texts consulted

| Source | What was read | Used for |
|---|---|---|
| `walloon-codt-r-iv-1-1-nomenclature-wallex-2025` | All 126 passages (43 pages): definitions 11° to 17°, the column headings and headings A to Z. Read closely: A (envelope), B (transformation), C (veranda), D (dwellings), E (annex volumes), F (covered parking), G (garden sheds), J (garden fixtures, terraces, non-boundary fences), L (solar modules, heat pumps), M (boundary fences and walls), P1 (site installations) and X (connections and tanks). The column of every "x" was read from the PDF's text positions (`pdftotext -layout`). | Five new propositions |
| `gazette-2025-04-29-codt-r-iv-1-1` | Art. 1: the opening of the new art. R.IV.1-1 (the three columns and the heritage exclusions from the permit exemption). Art. 7 (entry into force). | Column meaning, exception, timing |

### Changed

- [lk-e03f1d26-d2d1-4660-a107-abad6710afed](../propositions/lk-e03f1d26-d2d1-4660-a107-abad6710afed.json) (Wallonia, R.IV.1-1 and R.IV.1-2):
  - Removed the "Blocker" limitation, which said the table could not be read.
  - Added a sentence starting "10 December 2026 follow-up:" that names the archived table and the five new propositions. It also notes that rows B7 and D2 carry no architect mark. The note on the older German-speaking Community table is kept.
  - Set `review` to `null` because the old Fable record no longer matches the file. `secondOpinions` is kept. The proposition is PROPOSED again until Fable reviews it.

### Created

- [lk-9c7a8c67-bc6c-44f0-b1e3-ec5fcc6136e5](../propositions/lk-9c7a8c67-bc6c-44f0-b1e3-ec5fcc6136e5.json): heading A, changes to the envelope (insulation, façades, roof, openings). It covers:
  - cladding and roof coverings for energy standards: same appearance, thickness increase at most 0,30 m;
  - green façades and roofs, shutters, railings, paint, render and repointing;
  - doors and window frames;
  - openings in roof slopes and elevations: at most a quarter of the elevation's length, one level, not facing the road;
  - chimneys, gutters and exhaust ducts.

  It also notes the heritage exclusions from the permit exemption.
- [lk-fb1716f4-0e2b-4fb0-9f95-a99a5e8a3e71](../propositions/lk-fb1716f4-0e2b-4fb0-9f95-a99a5e8a3e71.json): headings B, C and D, covering transformations, verandas and dwellings:
  - roof structure replaced without a change of volume;
  - transformation without extension;
  - extension of at most 40,00 m², without an upper floor, at least 2,00 m from the boundary;
  - outside staircase;
  - rear veranda: at most 40,00 m², 3,00 m under the cornice, 5,00 m at the ridge;
  - second dwelling.

  B7 (footprint at most doubled) and D2 (other dwellings) have no architect mark.
- [lk-24e3ded2-f1c5-48c7-a6ff-7147dc14ef20](../propositions/lk-24e3ded2-f1c5-48c7-a6ff-7147dc14ef20.json): headings E, F, G and J:
  - annex volume (garage, workshop, pool house): one per property, 40,00 m², at least 2,00 m from the boundary, 2,50 m under the cornice and 3,50 m at the ridge;
  - carport: 40,00 m²;
  - garden shed: 20,00 m², at least 1,00 m from the boundaries;
  - awnings and terrace covers: 3,50 m high, 40,00 m² in total;
  - ground-level terraces and garden greenhouses (20 m2).
- [lk-bc4c42a9-7a84-4a4f-a3d9-fcc08a2539e4](../propositions/lk-bc4c42a9-7a84-4a4f-a3d9-fcc08a2539e4.json): headings M, J6 and J7, covering fences and walls:
  - boundary fences of the listed types up to 2,00 m;
  - gates up to 2,00 m;
  - retaining walls under 0,70 m;
  - walls not on the boundary: 1,00 m if visible, 2,00 m if not.

  Higher retaining walls and boundary walls next to an authorised construction have the limited-impact mark as well as the architect mark.
- [lk-d5f621a9-9eb8-4579-859e-ea99ce38ce26](../propositions/lk-d5f621a9-9eb8-4579-859e-ea99ce38ce26.json): headings L, X and P1:
  - solar modules on an existing building, with the integration thresholds (0,30 m and 15 degrees on a pitched roof, 1,50 m and 35 degrees on a flat roof, 1,20 to 1,50 m and 25 to 45 degrees on an elevation);
  - replacement of solar modules;
  - heat pump 3 m from the boundaries and not visible from the road;
  - private connections, buried tanks and septic tanks on the property;
  - aerial tanks;
  - temporary site huts, canteens and sanitary units during authorised works.

Each proposition says that Flie does not decide whether an architect or a permit is needed. A project may record the company's or the architect's own assessment as office data. All five cite REG-21d350fa-36ce-433c-9ee8-9e67afa27362 and are PROPOSED with `review: null`.

### Findings

- **How the table marks the architect exemption.** Each row has an "x" in up to three columns:
  - "Sont exonérés du permis d'urbanisme" (exempt from a permit);
  - "Sont d'impact limité" (limited impact);
  - "Ne requièrent pas l'intervention obligatoire d'un architecte" (no architect needed).

  Every row's conditions (number per property, situation, distance from the boundary, maximum area, heights, materials, outside a high flood-hazard zone) are in the description column.
- **Columns read from the layout, not the quotes.** The extracted text keeps the marks ("1 x x") but not their column. The column was read from the text positions in the PDF. The quotes therefore show that a row is marked, but not which column holds the mark, and every proposition says so. A reviewer should check the columns against the PDF.
- **Almost everything is architect-free.** 175 mark lines were found:
  - 135 are in the permit-exempt and architect columns;
  - 35 are in the limited-impact and architect columns;
  - 3 are in the architect column only (B5, K1, K2);
  - 2 are in the limited-impact column only (B7, transformation that at most doubles the footprint; D2, other creation of dwellings).

  A row with no mark at all would not show up in this count.
- **Heritage.** Art. R.IV.1-1 takes envelope, enlargement, demolition, veranda and annex works on heritage-protected property out of the permit exemption. The passage speaks of the permit exemption only. Whether the architect mark still applies to such works is left open.
- **Interior works.** The table has no row for purely interior works. The transformation rows B2 and B3 cover transformations without extension. Whether interior works need a permit at all depends on art. D.IV.4, which was not researched here.
- **Wording left open:**
  - whether the unnumbered flat-roof row belongs to A8, which it follows across a page break;
  - whether the location qualifier in M5 applies to both kinds of wall;
  - whether "à une distance de 3 m" in L5 is a minimum;
  - the table writes "1.00 m" in J6 and J7. It is quoted as written.
- **Not covered:**
  - rubrics U1, V1 and V2, in force from 1 July 2025;
  - pools (H), ponds (I), animal shelters (N), farm works (O), heading Y and most of headings T to Z;
  - the German-speaking Community version.

  Whether the table changed after v.41.2, and whether it was in force on 10 December 2026, were not verified.
- **Checks.** Every quote was checked in code as an exact substring of the passage, using `Archive.text` from `scripts/legal-review.py`. The archived text has no U+FFFD. `legal-review.py fill` filled 0 propositions, because the source is undated. `legal-review.py check` exited with 0.

## 8. The 1960 Act on construction work and the Act of 18 May 2026

**Texts consulted**

Every passage was read through the loader and block join of `scripts/legal-review.py` (`Archive.text`). Every new quote was checked in code as an exact substring before it was written. `fill` changed nothing and `check` exits 0.

- `labour-act-2026-05-18` (Act of 18 May 2026, Justel text as published, Gazette 1 June 2026): art. 18 with the heading of subsection 4 (`p-0e2672651bd0c1030ac0dcd7`), art. 19 (`p-f3bbac31fd30bbde2ace9ece`), art. 20 with the heading of subsection 5 (`p-85e756603e1922d816b60b99`), art. 21 (`p-76ba830dd18525c1bbaad57c`), art. 27 (`p-c7941fd8be18b89d8707f501`), and the headings of section 4 "Nachtarbeid" (`p-f8b8c21d2b3ecefc6036adf2`, after art. 10) and section 5 (`p-ee2ac9d30f1dd5f007cf45eb`, after art. 23). Arts. 19 to 21 therefore sit in section 4, which art. 27 brings into force on 1 June 2026. A search of every passage found no amendment of Labour Act arts. 24 or 25.
- `construction-works-act-1960` (consolidated to 1 June 2026): title, arts. 1 to 6, 4bis, 7 to 11 and the list of amendments (`p-d717ed428e341e357cea28ce`). The copy already contains the repeals: art. 4, 1° is shown as "[1 ...]1" with the note "W 2026-05-18/10, art. 19 … Inwerkingtreding : 01-06-2026". Art. 4bis reads "Opgeheven bij W 2026-05-18/10, art. 20 … 01-06-2026". The last amendment listed is the Act of 18 May 2026 (arts. 4 and 4bis).
- `construction-works-royal-decree-1960-05-30` (consolidated to 1 June 2026): title, arts. 1 to 5, the preamble and the list of amendments. Art. 1bis reads "Opgeheven bij W 2026-05-18/10, art. 21 … 01-06-2026". The only amendment listed is the Act of 18 May 2026 (art. 1bis).
- The preamble of `pc124-working-day-limits-royal-decree-2002` (it rests on "artikel 4" of the 1960 Act), read only to check a dependency.
- Not available: the repealed wording of art. 4, 1°, art. 4bis and decree art. 1bis. Live Justel could not be checked either, because the site answered with a bot check. Amendments after 1 June 2026 are therefore not ruled out.

**Changed** (each `review` set to null, `secondOpinions` kept, closing limitation now "Unreviewed research proposition")

- [lk-1e0a77f8](../propositions/lk-1e0a77f8-2b09-4a89-9c29-13ef04dbfcbd.json): Saturday, Sunday and holiday ban (art. 4, 2° to 4°). The claims were right, but the timing rested only on the Justel note. New quotes e9 to e14 cover arts. 19, 20 and 27 of the Act of 18 May 2026, the section 4 and section 5 headings, and the repeal note under art. 4bis. The timing now says that art. 19 repeals only 1°, in section 4, which is in force on 1 June 2026, and that 2° to 4° keep their wording. A second timing claim covers the repeal of art. 4bis on the same date. The title now names both repeals. One limitation records that the earlier wording is not in either text and that amendments after 1 June 2026 could not be checked. Another notes that the 2002 PC 124 working-day decree cites art. 4 as its basis.
- [lk-c03b8859](../propositions/lk-c03b8859-b6b8-4bd6-ba52-5a53312477cb.json): notice of a derogation (art. 5; decree art. 2). The condition "outside the limits of art. 4 (Saturdays, Sundays, public holidays)" holds only from 1 June 2026. It now says so, with the art. 4 note and art. 19 quoted (e7, e8). A new timing claim gives the date (art. 27, e9). It also says that before that date work outside art. 4, 1° also counted, and that decree art. 1bis was repealed by art. 21 on the same date, while art. 2 (the notice rule) is unchanged. That claim is supported by e10 to e12: art. 21, the repeal note and the decree's list of amendments. The decree limitation now also says that the Act of 18 May 2026 does not amend Labour Act arts. 24 or 25. The notice rule itself, its day-before and 24-hour deadlines and the work-rules conditions are unchanged and are in force on 10 December 2026 on the saved texts.
- [lk-ee01f5c4](../propositions/lk-ee01f5c4-25f6-466a-92ef-217dbb546a3b.json): Act of 18 May 2026. The limitation that said arts. 19 to 21 were "not read against the consolidated 1960 texts" now says that they sit in section 4 (in force on 1 June 2026 under art. 27) and that the consolidated 1960 texts carry all three repeals with that date. It also names the propositions that state the remaining rules. Claims and quotes are unchanged.
- [lk-0f6a8227](../propositions/lk-0f6a8227-3231-4f3e-8d5e-959d2fdbc539.json): old Civil Code art. 1649septies. A new limitation names the successor rule from 1 September 2027, Book 7 art. 7.2.67 (with arts. 7.2.63 and 7.2.66), in [lk-c2ebf3c4](../propositions/lk-c2ebf3c4-7a89-4765-aa5d-9f624fea63d3.json), and says that contracts concluded before then stay under the old article. This closes open point 5 of list-073. Claims are unchanged.

**Unchanged**

- [lk-640a0db1](../propositions/lk-640a0db1-87e2-4e0e-9acc-d52f1c5a9b73.json): scope (arts. 1 to 3; decree art. 1). Arts. 19 to 21 touch none of the cited provisions. The consolidated copies list no amendment to arts. 1 to 3 or to decree art. 1 by the Act of 18 May 2026, and the limitation already states the repeals correctly with their date. Its Fable review stands.

**Findings**

- The two archived 1960 texts are consolidated to 1 June 2026 and already contain the three repeals, all with commencement on 1 June 2026. This matches art. 27 of the Act of 18 May 2026: arts. 19 to 21 are in section 4. On the saved texts, the rules the propositions state (the weekend and holiday ban, the derogation notice and the scope) are in force on 10 December 2026. Amendments after 1 June 2026 could not be checked.
- The repeals sit in the Act's section on night work. That suggests art. 4, 1° and art. 4bis concerned working hours of the day, but neither saved text gives their wording, so no proposition claims what they said.
- Possible gap outside this list: `pc124-working-day-limits-royal-decree-2002` (PC 124 agreement extending the start and end limits of the working day) rests on art. 4 of the 1960 Act. Propositions on the PC 124 working day (06:00 to 19:00), such as lk-acf396ee, lk-61abf022 and lk-738f8d47, may depend on the repealed art. 4, 1° or 4bis. Whether those limits still have a legal basis or effect after 1 June 2026 needs a separate check.
- Two other propositions cite the 1960 Act and were not on this list: lk-4735cff0 (unemployment decree art. 48; it quotes art. 4 and states only the weekend and holiday points) and lk-738f8d47 (its limitation already notes the repeals). Neither was changed.

### Review by Fable (10 December 2026)

Fable read these propositions again against the saved texts and recorded the review decision on each; corrections and open points are in the [P1-071 to P1-075 review](p1-071-075-review.md).
