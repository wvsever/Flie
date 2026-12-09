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

- The 2018 Act itself addresses the Breyne security: art. 19/1, 2° (inserted by the Act of 27 June 2021) lets the Office release a security lodged under art. 3 of the royal decree of 21 October 1971 to the depositor ten years after provisional acceptance. This is a long-stop release, separate from the normal release in halves under art. 4 of that decree.
- The 2018 Act does not set the forms a security may take; the 1926 and 1937 decrees and the Act's implementing royal decrees are not archived and were not read.
- The Justel header says arts. 6-9 are amended "in the future" by the Act of 5 July 2022 (in force 1 January 2025), but the consolidated text shows no amendment marks there; the current wording of arts. 6-9 was not verified.
- The S/s summary does not define how S and s enter a revision formula, and its PDF tables are flattened in extraction; the column order A-D was checked against the stated percentages. The formula's legal basis (royal decree of 14 January 2013; Breyne decree art. 1) was not read for these propositions, and whether these FPS Economy publications are the indices the 1971 decree names was not verified.
- Contact e-mail addresses in the FPS Economy sources were not quoted. No personal data of private persons is quoted.

