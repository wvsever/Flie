# LR7-C — blind Opus assessments of rejected P0/P1 records (archived)

Status: review work stopped on 14 December 2026 at the owner's request ("no more proposition review"); this page archives what was done. Packages LR7C-01 to LR7C-08 (80 of the 96 rejected P0/P1 records) were each assessed by two blind Opus sessions on 12–13 December 2026, pinned to main `4ab1243bc2aa750021c348575c30a6b0573bd566`. Packages LR7C-09 and LR7C-10 (16 records) were not assessed. Every assessed record still has the same digest on main.

**What these files are.** Sixteen assessment files in an earlier draft format (`qa-<24 hex>.json`, schema in [assessment-0.schema.json](lr7-c-opus/assessment-0.schema.json), brief in [assessor-brief.md](lr7-c-opus/assessor-brief.md), packages in [packages.json](lr7-c-opus/packages.json)). Each session read the original passages, surrounding provisions and successors before the formal review notes; one session (05-A) disclosed that it saw one record's review notes early. They are kept here, outside `review/assessments/`, because they are not [LR7-B sidecars](lr7-b-quality-assessments.md): they are not linked to a validated review result. They change no proposition, decision, readiness or retrieval gate, and count toward no LR7-C completion figure until converted into linked sidecars by a reviewer.

**Results.** Both sessions gave the same rejection category for 74 of 80 records; they differ on 6. No record was found to be a wrongly rejected material obligation of a construction company, except one routed to decision reassessment (`lk-cdcd3e17`, Dimona art. 9quinquies, because the PC 124 agreement of 15 October 2026 may allow flexi-jobs in construction; the other session did not check this). Ten MAJOR findings on six records state the law wrongly or incompletely; all six records stay REJECTED and restricted, and correcting them is LR7-D work. No finding is CRITICAL.

## Per package

Columns give session A / session B.

### LR7C-01 (10 records)

| Record | Rejection category (A / B) | Correctness | Construction relevance | Remediation | Digest on main |
|---|---|---|---|---|---|
| `lk-5ecbc2c1` | ACTOR_OUTSIDE_DOMAIN / ACTOR_OUTSIDE_DOMAIN | CORRECT / CORRECT | CONTEXTUAL / CONTEXTUAL | SEMANTIC_MERGE / SEMANTIC_MERGE | current |
| `lk-738f76c4` | HISTORICAL_ONLY / NON_SUBSTANTIVE | CORRECT / CORRECT | CONTEXTUAL / IRRELEVANT | CONTEXT_CLASSIFICATION / EXCLUDE | current |
| `lk-7abe16ad` | HISTORICAL_ONLY / HISTORICAL_ONLY | CORRECT / CORRECT | CONTEXTUAL / IRRELEVANT | CONTEXT_CLASSIFICATION / EXCLUDE | current |
| `lk-7b342a47` | NON_SUBSTANTIVE / NON_SUBSTANTIVE | PARTIALLY_CORRECT / CORRECT | IRRELEVANT / IRRELEVANT | EXCLUDE / EXCLUDE | current |
| `lk-7b78e4c8` | HISTORICAL_ONLY / HISTORICAL_ONLY | CORRECT / CORRECT | CONTEXTUAL / IRRELEVANT | CONTEXT_CLASSIFICATION / NONE | current |
| `lk-9baf03d0` | HISTORICAL_ONLY / HISTORICAL_ONLY | CORRECT / CORRECT | CONTEXTUAL / IRRELEVANT | CONTEXT_CLASSIFICATION / EXCLUDE | current |
| `lk-d7ba004e` | HISTORICAL_ONLY / HISTORICAL_ONLY | CORRECT / CORRECT | CONTEXTUAL / IRRELEVANT | CONTEXT_CLASSIFICATION / EXCLUDE | current |
| `lk-df8ac719` | HISTORICAL_ONLY / HISTORICAL_ONLY | CORRECT / CORRECT | CONTEXTUAL / IRRELEVANT | CONTEXT_CLASSIFICATION / EXCLUDE | current |
| `lk-e77c778a` | ACTOR_OUTSIDE_DOMAIN / ACTOR_OUTSIDE_DOMAIN | CORRECT / CORRECT | CONTEXTUAL / CONTEXTUAL | SEMANTIC_MERGE / CONTEXT_CLASSIFICATION | current |
| `lk-f7956d6b` | HISTORICAL_ONLY / HISTORICAL_ONLY | PARTIALLY_CORRECT / PARTIALLY_CORRECT | CONTEXTUAL / CONTEXTUAL | CONTEXT_CLASSIFICATION / EXCLUDE | current |

### LR7C-02 (10 records)

| Record | Rejection category (A / B) | Correctness | Construction relevance | Remediation | Digest on main |
|---|---|---|---|---|---|
| `lk-808a60a3` | HISTORICAL_ONLY / HISTORICAL_ONLY | PARTIALLY_CORRECT / PARTIALLY_CORRECT | CONTEXTUAL / INDIRECT | HISTORICAL_VERIFICATION / CONTEXT_CLASSIFICATION | current |
| `lk-a5852833` | HISTORICAL_ONLY / HISTORICAL_ONLY | CORRECT / CORRECT | CONTEXTUAL / CONTEXTUAL | CONTEXT_CLASSIFICATION / EXCLUDE | current |
| `lk-b62565af` | HISTORICAL_ONLY / HISTORICAL_ONLY | CORRECT / CORRECT | CONTEXTUAL / INDIRECT | CONTEXT_CLASSIFICATION / CONTEXT_CLASSIFICATION | current |
| `lk-b8f4f1dd` | HISTORICAL_ONLY / HISTORICAL_ONLY | CORRECT / CORRECT | CONTEXTUAL / CONTEXTUAL | CONTEXT_CLASSIFICATION / EXCLUDE | current |
| `lk-c25a0abb` | HISTORICAL_ONLY / HISTORICAL_ONLY | CORRECT / CORRECT | CONTEXTUAL / CONTEXTUAL | CONTEXT_CLASSIFICATION / EXCLUDE | current |
| `lk-c75d68a8` | HISTORICAL_ONLY / HISTORICAL_ONLY | CORRECT / CORRECT | CONTEXTUAL / INDIRECT | HISTORICAL_VERIFICATION / CONTEXT_CLASSIFICATION | current |
| `lk-cead0189` | HISTORICAL_ONLY / HISTORICAL_ONLY | CORRECT / CORRECT | CONTEXTUAL / CONTEXTUAL | EXCLUDE / EXCLUDE | current |
| `lk-d2c9c337` | HISTORICAL_ONLY / HISTORICAL_ONLY | CORRECT / CORRECT | CONTEXTUAL / CONTEXTUAL | CONTEXT_CLASSIFICATION / EXCLUDE | current |
| `lk-dcdb6316` | HISTORICAL_ONLY / HISTORICAL_ONLY | CORRECT / CORRECT | CONTEXTUAL / CONTEXTUAL | CONTEXT_CLASSIFICATION / EXCLUDE | current |
| `lk-e2a08d06` | HISTORICAL_ONLY / HISTORICAL_ONLY | PARTIALLY_CORRECT / PARTIALLY_CORRECT | CONTEXTUAL / INDIRECT | HISTORICAL_VERIFICATION / CONTEXT_CLASSIFICATION | current |

### LR7C-03 (10 records)

| Record | Rejection category (A / B) | Correctness | Construction relevance | Remediation | Digest on main |
|---|---|---|---|---|---|
| `lk-12652118` | ACTOR_OUTSIDE_DOMAIN / ACTOR_OUTSIDE_DOMAIN | CORRECT / CORRECT | CONTEXTUAL / CONTEXTUAL | CONTEXT_CLASSIFICATION / CONTEXT_CLASSIFICATION | current |
| `lk-2f15a43f` | NON_SUBSTANTIVE / NON_SUBSTANTIVE | CORRECT / CORRECT | CONTEXTUAL / CONTEXTUAL | EXCLUDE / CONTEXT_CLASSIFICATION | current |
| `lk-46be29fb` | ACTOR_OUTSIDE_DOMAIN / ACTOR_OUTSIDE_DOMAIN | PARTIALLY_CORRECT / PARTIALLY_CORRECT | CONTEXTUAL / CONTEXTUAL | CORRECTION / CONTEXT_CLASSIFICATION | current |
| `lk-4eb3cba7` | NON_SUBSTANTIVE / NON_SUBSTANTIVE | CORRECT / CORRECT | IRRELEVANT / IRRELEVANT | EXCLUDE / EXCLUDE | current |
| `lk-a30cfe96` | OUTSIDE_PRODUCT_SCOPE / OUTSIDE_PRODUCT_SCOPE | CORRECT / CORRECT | CONTEXTUAL / CONDITIONAL | EXCLUDE / CONTEXT_CLASSIFICATION | current |
| `lk-d58cbd8b` | OUTSIDE_PRODUCT_SCOPE / OUTSIDE_PRODUCT_SCOPE | CORRECT / CORRECT | CONTEXTUAL / CONDITIONAL | EXCLUDE / CONTEXT_CLASSIFICATION | current |
| `lk-d8f14ba0` | ACTOR_OUTSIDE_DOMAIN / ACTOR_OUTSIDE_DOMAIN | CORRECT / CORRECT | INDIRECT / CONTEXTUAL | CONTEXT_CLASSIFICATION / CONTEXT_CLASSIFICATION | current |
| `lk-e50ef0a4` | NON_SUBSTANTIVE / NON_SUBSTANTIVE | CORRECT / CORRECT | IRRELEVANT / IRRELEVANT | EXCLUDE / EXCLUDE | current |
| `lk-e75bc5b6` | HISTORICAL_ONLY / HISTORICAL_ONLY | CORRECT / PARTIALLY_CORRECT | CONTEXTUAL / IRRELEVANT | HISTORICAL_VERIFICATION / EXCLUDE | current |
| `lk-ff882596` | HISTORICAL_ONLY / HISTORICAL_ONLY | CORRECT / CORRECT | CONTEXTUAL / IRRELEVANT | EXCLUDE / EXCLUDE | current |

### LR7C-04 (10 records)

| Record | Rejection category (A / B) | Correctness | Construction relevance | Remediation | Digest on main |
|---|---|---|---|---|---|
| `lk-0233dfbc` | OUTSIDE_PRODUCT_SCOPE / OUTSIDE_PRODUCT_SCOPE | CORRECT / CORRECT | IRRELEVANT / IRRELEVANT | EXCLUDE / EXCLUDE | current |
| `lk-1533ed81` | OUTSIDE_PRODUCT_SCOPE / OUTSIDE_PRODUCT_SCOPE | CORRECT / PARTIALLY_CORRECT | CONTEXTUAL / IRRELEVANT | CONTEXT_CLASSIFICATION / EXCLUDE | current |
| `lk-31d17ac8` | HISTORICAL_ONLY / HISTORICAL_ONLY | CORRECT / CORRECT | IRRELEVANT / IRRELEVANT | EXCLUDE / EXCLUDE | current |
| `lk-36f92498` | ACTOR_OUTSIDE_DOMAIN / ACTOR_OUTSIDE_DOMAIN | CORRECT / CORRECT | IRRELEVANT / CONTEXTUAL | EXCLUDE / CONTEXT_CLASSIFICATION | current |
| `lk-6f01be40` | ACTOR_OUTSIDE_DOMAIN / ACTOR_OUTSIDE_DOMAIN | PARTIALLY_CORRECT / CORRECT | IRRELEVANT / CONTEXTUAL | EXCLUDE / CONTEXT_CLASSIFICATION | current |
| `lk-aba498d3` | NON_SUBSTANTIVE / NON_SUBSTANTIVE | CORRECT / CORRECT | CONTEXTUAL / CONTEXTUAL | EXCLUDE / EXCLUDE | current |
| `lk-cdcd3e17` | OUTSIDE_PRODUCT_SCOPE / OUTSIDE_PRODUCT_SCOPE | CORRECT / CORRECT | CONTEXTUAL / CONDITIONAL | CONTEXT_CLASSIFICATION / DECISION_REASSESSMENT | current |
| `lk-e5aed98e` | ACTOR_OUTSIDE_DOMAIN / ACTOR_OUTSIDE_DOMAIN | CORRECT / CORRECT | CONTEXTUAL / CONTEXTUAL | CONTEXT_CLASSIFICATION / CONTEXT_CLASSIFICATION | current |
| `lk-e9f947f6` | ACTOR_OUTSIDE_DOMAIN / ACTOR_OUTSIDE_DOMAIN | CORRECT / CORRECT | CONTEXTUAL / CONTEXTUAL | EXCLUDE / CONTEXT_CLASSIFICATION | current |
| `lk-efebddf2` | ACTOR_OUTSIDE_DOMAIN / HISTORICAL_ONLY | CORRECT / CORRECT | IRRELEVANT / IRRELEVANT | EXCLUDE / EXCLUDE | current |

### LR7C-05 (10 records)

| Record | Rejection category (A / B) | Correctness | Construction relevance | Remediation | Digest on main |
|---|---|---|---|---|---|
| `lk-3d5fe835` | ACTOR_OUTSIDE_DOMAIN / ACTOR_OUTSIDE_DOMAIN | CORRECT / CORRECT | CONTEXTUAL / CONTEXTUAL | CONTEXT_CLASSIFICATION / CONTEXT_CLASSIFICATION | current |
| `lk-44560b8a` | ACTOR_OUTSIDE_DOMAIN / ACTOR_OUTSIDE_DOMAIN | CORRECT / CORRECT | CONTEXTUAL / CONTEXTUAL | CONTEXT_CLASSIFICATION / CONTEXT_CLASSIFICATION | current |
| `lk-5eb18683` | OUTSIDE_PRODUCT_SCOPE / OUTSIDE_PRODUCT_SCOPE | CORRECT / CORRECT | IRRELEVANT / IRRELEVANT | EXCLUDE / EXCLUDE | current |
| `lk-7f42eb38` | ACTOR_OUTSIDE_DOMAIN / ACTOR_OUTSIDE_DOMAIN | CORRECT / CORRECT | INDIRECT / CONTEXTUAL | CONTEXT_CLASSIFICATION / CONTEXT_CLASSIFICATION | current |
| `lk-883752e0` | OUTSIDE_PRODUCT_SCOPE / OUTSIDE_PRODUCT_SCOPE | CORRECT / CORRECT | IRRELEVANT / IRRELEVANT | EXCLUDE / EXCLUDE | current |
| `lk-89fd86ba` | ACTOR_OUTSIDE_DOMAIN / ACTOR_OUTSIDE_DOMAIN | CORRECT / PARTIALLY_CORRECT | CONTEXTUAL / CONTEXTUAL | CONTEXT_CLASSIFICATION / CONTEXT_CLASSIFICATION | current |
| `lk-a625e791` | HISTORICAL_ONLY / HISTORICAL_ONLY | PARTIALLY_CORRECT / PARTIALLY_CORRECT | IRRELEVANT / IRRELEVANT | EXCLUDE / EXCLUDE | current |
| `lk-ad6c7175` | HISTORICAL_ONLY / HISTORICAL_ONLY | CORRECT / CORRECT | IRRELEVANT / IRRELEVANT | EXCLUDE / EXCLUDE | current |
| `lk-b740989b` | OUTSIDE_PRODUCT_SCOPE / OUTSIDE_PRODUCT_SCOPE | CORRECT / CORRECT | IRRELEVANT / IRRELEVANT | EXCLUDE / EXCLUDE | current |
| `lk-ecb35ede` | OUTSIDE_PRODUCT_SCOPE / OUTSIDE_PRODUCT_SCOPE | CORRECT / CORRECT | IRRELEVANT / IRRELEVANT | EXCLUDE / EXCLUDE | current |

### LR7C-06 (10 records)

| Record | Rejection category (A / B) | Correctness | Construction relevance | Remediation | Digest on main |
|---|---|---|---|---|---|
| `lk-2b7f8030` | ACTOR_OUTSIDE_DOMAIN / OUTSIDE_PRODUCT_SCOPE | PARTIALLY_CORRECT / PARTIALLY_CORRECT | CONTEXTUAL / IRRELEVANT | CONTEXT_CLASSIFICATION / EXCLUDE | current |
| `lk-4957b17a` | ACTOR_OUTSIDE_DOMAIN / ACTOR_OUTSIDE_DOMAIN | CORRECT / CORRECT | CONTEXTUAL / CONTEXTUAL | SEMANTIC_MERGE / CONTEXT_CLASSIFICATION | current |
| `lk-4c0f421c` | NON_SUBSTANTIVE / NON_SUBSTANTIVE | CORRECT / CORRECT | IRRELEVANT / IRRELEVANT | EXCLUDE / EXCLUDE | current |
| `lk-5b9b6b27` | ACTOR_OUTSIDE_DOMAIN / ACTOR_OUTSIDE_DOMAIN | CORRECT / PARTIALLY_CORRECT | IRRELEVANT / IRRELEVANT | EXCLUDE / EXCLUDE | current |
| `lk-631d9121` | HISTORICAL_ONLY / HISTORICAL_ONLY | PARTIALLY_CORRECT / INCORRECT | CONDITIONAL / CONTEXTUAL | HISTORICAL_VERIFICATION / HISTORICAL_VERIFICATION | current |
| `lk-7d67a560` | ACTOR_OUTSIDE_DOMAIN / ACTOR_OUTSIDE_DOMAIN | CORRECT / CORRECT | CONTEXTUAL / INDIRECT | CONTEXT_CLASSIFICATION / CONTEXT_CLASSIFICATION | current |
| `lk-889141c4` | ACTOR_OUTSIDE_DOMAIN / ACTOR_OUTSIDE_DOMAIN | CORRECT / CORRECT | CONTEXTUAL / CONTEXTUAL | CONTEXT_CLASSIFICATION / CONTEXT_CLASSIFICATION | current |
| `lk-a4c49678` | NON_SUBSTANTIVE / NON_SUBSTANTIVE | CORRECT / CORRECT | IRRELEVANT / IRRELEVANT | EXCLUDE / EXCLUDE | current |
| `lk-aa113577` | ACTOR_OUTSIDE_DOMAIN / ACTOR_OUTSIDE_DOMAIN | CORRECT / CORRECT | CONTEXTUAL / CONTEXTUAL | CONTEXT_CLASSIFICATION / CONTEXT_CLASSIFICATION | current |
| `lk-dce5844b` | ACTOR_OUTSIDE_DOMAIN / ACTOR_OUTSIDE_DOMAIN | PARTIALLY_CORRECT / CORRECT | CONTEXTUAL / CONTEXTUAL | CORRECTION / CONTEXT_CLASSIFICATION | current |

### LR7C-07 (10 records)

| Record | Rejection category (A / B) | Correctness | Construction relevance | Remediation | Digest on main |
|---|---|---|---|---|---|
| `lk-19502389` | ACTOR_OUTSIDE_DOMAIN / ACTOR_OUTSIDE_DOMAIN | CORRECT / CORRECT | CONTEXTUAL / CONTEXTUAL | CONTEXT_CLASSIFICATION / CONTEXT_CLASSIFICATION | current |
| `lk-2865ad83` | OUTSIDE_PRODUCT_SCOPE / ACTOR_OUTSIDE_DOMAIN | CORRECT / CORRECT | CONTEXTUAL / CONTEXTUAL | CONTEXT_CLASSIFICATION / CONTEXT_CLASSIFICATION | current |
| `lk-69ff8703` | ACTOR_OUTSIDE_DOMAIN / ACTOR_OUTSIDE_DOMAIN | CORRECT / CORRECT | CONTEXTUAL / IRRELEVANT | CONTEXT_CLASSIFICATION / EXCLUDE | current |
| `lk-72120cff` | ACTOR_OUTSIDE_DOMAIN / ACTOR_OUTSIDE_DOMAIN | PARTIALLY_CORRECT / PARTIALLY_CORRECT | IRRELEVANT / IRRELEVANT | EXCLUDE / EXCLUDE | current |
| `lk-84de28ce` | ACTOR_OUTSIDE_DOMAIN / ACTOR_OUTSIDE_DOMAIN | CORRECT / CORRECT | CONTEXTUAL / CONTEXTUAL | CONTEXT_CLASSIFICATION / CONTEXT_CLASSIFICATION | current |
| `lk-8f886b24` | ACTOR_OUTSIDE_DOMAIN / ACTOR_OUTSIDE_DOMAIN | CORRECT / CORRECT | IRRELEVANT / IRRELEVANT | EXCLUDE / EXCLUDE | current |
| `lk-9c7bcb2d` | ACTOR_OUTSIDE_DOMAIN / ACTOR_OUTSIDE_DOMAIN | CORRECT / CORRECT | CONTEXTUAL / CONTEXTUAL | CONTEXT_CLASSIFICATION / CONTEXT_CLASSIFICATION | current |
| `lk-b6d9ee0b` | OUTSIDE_PRODUCT_SCOPE / ACTOR_OUTSIDE_DOMAIN | CORRECT / CORRECT | CONTEXTUAL / CONTEXTUAL | CONTEXT_CLASSIFICATION / CONTEXT_CLASSIFICATION | current |
| `lk-ed3839c4` | ACTOR_OUTSIDE_DOMAIN / ACTOR_OUTSIDE_DOMAIN | CORRECT / CORRECT | IRRELEVANT / IRRELEVANT | EXCLUDE / EXCLUDE | current |
| `lk-fb36561a` | ACTOR_OUTSIDE_DOMAIN / ACTOR_OUTSIDE_DOMAIN | CORRECT / CORRECT | CONTEXTUAL / CONTEXTUAL | CONTEXT_CLASSIFICATION / CONTEXT_CLASSIFICATION | current |

### LR7C-08 (10 records)

| Record | Rejection category (A / B) | Correctness | Construction relevance | Remediation | Digest on main |
|---|---|---|---|---|---|
| `lk-172709be` | ACTOR_OUTSIDE_DOMAIN / ACTOR_OUTSIDE_DOMAIN | CORRECT / CORRECT | IRRELEVANT / IRRELEVANT | EXCLUDE / EXCLUDE | current |
| `lk-1a0e6b24` | OUTSIDE_PRODUCT_SCOPE / ACTOR_OUTSIDE_DOMAIN | CORRECT / CORRECT | IRRELEVANT / IRRELEVANT | EXCLUDE / EXCLUDE | current |
| `lk-348062cd` | ACTOR_OUTSIDE_DOMAIN / ACTOR_OUTSIDE_DOMAIN | CORRECT / CORRECT | CONTEXTUAL / CONTEXTUAL | CONTEXT_CLASSIFICATION / CONTEXT_CLASSIFICATION | current |
| `lk-37a8682d` | ACTOR_OUTSIDE_DOMAIN / ACTOR_OUTSIDE_DOMAIN | CORRECT / CORRECT | IRRELEVANT / IRRELEVANT | CONTEXT_CLASSIFICATION / EXCLUDE | current |
| `lk-51fb1c50` | OUTSIDE_PRODUCT_SCOPE / OUTSIDE_PRODUCT_SCOPE | CORRECT / CORRECT | IRRELEVANT / IRRELEVANT | CONTEXT_CLASSIFICATION / EXCLUDE | current |
| `lk-56a86b5e` | OUTSIDE_PRODUCT_SCOPE / OUTSIDE_PRODUCT_SCOPE | CORRECT / PARTIALLY_CORRECT | IRRELEVANT / IRRELEVANT | CONTEXT_CLASSIFICATION / EXCLUDE | current |
| `lk-7b6a8bb5` | OUTSIDE_PRODUCT_SCOPE / OUTSIDE_PRODUCT_SCOPE | CORRECT / CORRECT | IRRELEVANT / IRRELEVANT | CONTEXT_CLASSIFICATION / EXCLUDE | current |
| `lk-7b7f06bf` | OUTSIDE_PRODUCT_SCOPE / OUTSIDE_PRODUCT_SCOPE | CORRECT / CORRECT | IRRELEVANT / IRRELEVANT | CONTEXT_CLASSIFICATION / EXCLUDE | current |
| `lk-cbb7d5d4` | ACTOR_OUTSIDE_DOMAIN / ACTOR_OUTSIDE_DOMAIN | CORRECT / CORRECT | IRRELEVANT / IRRELEVANT | EXCLUDE / EXCLUDE | current |
| `lk-e4a3c132` | ACTOR_OUTSIDE_DOMAIN / ACTOR_OUTSIDE_DOMAIN | PARTIALLY_CORRECT / PARTIALLY_CORRECT | CONTEXTUAL / CONTEXTUAL | CORRECTION / CONTEXT_CLASSIFICATION | current |

### LR7C-09 (10 records)

| Record | Rejection category (A / B) | Correctness | Construction relevance | Remediation | Digest on main |
|---|---|---|---|---|---|
| `lk-0571b5a2` | not assessed | | | | |
| `lk-25b1f61b` | not assessed | | | | |
| `lk-261193a7` | not assessed | | | | |
| `lk-5c3def68` | not assessed | | | | |
| `lk-5dd96c7c` | not assessed | | | | |
| `lk-5f11f32e` | not assessed | | | | |
| `lk-98f04a28` | not assessed | | | | |
| `lk-f6ac47c3` | not assessed | | | | |
| `lk-f9547b27` | not assessed | | | | |
| `lk-fb78d612` | not assessed | | | | |

### LR7C-10 (6 records)

| Record | Rejection category (A / B) | Correctness | Construction relevance | Remediation | Digest on main |
|---|---|---|---|---|---|
| `lk-6d378e8f` | not assessed | | | | |
| `lk-7ba3676a` | not assessed | | | | |
| `lk-830a6449` | not assessed | | | | |
| `lk-9bddee59` | not assessed | | | | |
| `lk-b31ac0fa` | not assessed | | | | |
| `lk-c76a76de` | not assessed | | | | |

## Material findings (MAJOR or CRITICAL)

| Record | Session | Severity | Code | Explanation |
|---|---|---|---|---|
| `lk-f7956d6b` | lr7c-opus-01-b | MAJOR | QUANTITY/INCORRECT_QUANTITY | 'Only for sites with a total invoice amount of at least EUR 25,000' is not the law: original art. 31 exempted only contractors without a subcontractor below EUR 25,000 excl. VAT; current thresholds EUR 30,000 / EUR 5,000 (one single subcontractor). |
| `lk-f7956d6b` | lr7c-opus-01-a | MAJOR | QUANTITY/INCORRECT_QUANTITY | Condition 'only for sites with a total invoice amount of at least EUR 25,000' is legally incorrect: operative art. 31 (2007) exempted only contractors without subcontractor below EUR 25,000 excl. VAT; since 1 January 2014 EUR 30,000 / EUR 5,000 (one single subcontractor). |
| `lk-a625e791` | lr7c-opus-05-a | MAJOR | CONDITIONS/MISSING_CONDITION | Art. 21ter § 2 makes the regularisation dependent on filing a detailed inventory; omitted, so the proposition overstates the right. |
| `lk-2b7f8030` | lr7c-opus-06-a | MAJOR | EXCEPTIONS/MISSING_EXCEPTION | Art. VII.1-21, 3°, second sentence (level 3 or 4 where known or suspected necessary; Minister may allow a lower level) and art. VII.1-23 (at least level 3 pending definitive assessment) are not captured. |
| `lk-631d9121` | lr7c-opus-06-a | MAJOR | CURRENCY/OUTDATED_LEGISLATION | Present-tense statement that annex 11 obligations are environmental infringements rests on annex XXII of the decree of 12 December 2008, repealed from 1 April 2026; successor list in the Omgevingshandhavingsbesluit of 23 May 2025. |
| `lk-631d9121` | lr7c-opus-06-b | MAJOR | CURRENCY/OUTDATED_LEGISLATION | Present-tense claim relies on annex XXII to the decree of 12 December 2008, repealed from 1 April 2026 by art. 20, 2° of the Omgevingshandhavingsbesluit of 23 May 2025; the successor list is in that decree. |
| `lk-631d9121` | lr7c-opus-06-b | MAJOR | EVIDENCE/CONTRADICTORY_SOURCES | Repeal evidence (flemish-environmental-enforcement-government-decree-2025-05-23, p-4c9897f575ba170c8670cff4) not cited; current infringement list (p-af43e2efc8e3cf33a0983372 and following) not used. |
| `lk-dce5844b` | lr7c-opus-06-a | MAJOR | EXCEPTIONS/MISSING_EXCEPTION | The exception omits its defining condition: images intended to establish infringements of the well-being-at-work legislation where a workplace accident occurred or could occur. |
| `lk-e4a3c132` | lr7c-opus-08-a | MAJOR | CONDITIONS/MISSING_CONDITION | Harm test stated as harm to the control only; text also covers investigation, preparatory work, criminal-investigation secrecy and safety of persons. |
| `lk-e4a3c132` | lr7c-opus-08-b | MAJOR | CONDITIONS/MISSING_CONDITION | Information-right derogation applies only insofar as art. 14(5)(d) GDPR cannot be invoked; harm test also covers criminal-investigation secrecy and safety of persons. |

## Routed to decision reassessment

- `lk-cdcd3e17-fdfd-4558-aa35-e09a8505863f` (lr7c-opus-04-a)
