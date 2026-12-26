# VLAREM II and VLAREBO temporal recovery: closing state — 2026-12-25

Closing report for [issue #875](https://github.com/wvsever/Flie/issues/875), a handoff of blockers from 19 December. Computed with the Factory's own readiness function, evidence and graph validation included, on main `7f800caaf5724e81d00820564fe0cea755843741`. *Ready* means that a record passed the Factory's review gate on its current digest. It is not legal validation, and it does not mean that the dates of a rule are fully established.

## Result

- **Scope:** 8 records: the three on VLAREM II air quality, and the five in the VLAREBO package `lp-8c4790c7209a54ed4438df44`.
- **Corrected:** 6 of the 8 were corrected or split. They are now 10 current records, all reviewed again by independent sessions and all ready.
- **Still rejected:** `lk-0ef33276` and `lk-ac5fdc0b` are unchanged and stay out of ordinary retrieval. Both have a new independent review, and the differences between their reviews are explained ([PR #1658](https://github.com/wvsever/Flie/pull/1658)). The Factory offers no correction for them now. They are not approved by this report.
- **Temporal assessments:** of the 12 current records, 3 have an assessment that is valid today: `lk-cd341b92` and the two asbestos records `lk-7016b71a`. For the others the coverage of later amendments stays UNKNOWN. Nothing is claimed as temporally restored.
- **Publications:** the work is on main through PRs [#1256](https://github.com/wvsever/Flie/pull/1256), [#1658](https://github.com/wvsever/Flie/pull/1658), [#1664](https://github.com/wvsever/Flie/pull/1664), [#1704](https://github.com/wvsever/Flie/pull/1704), [#1712](https://github.com/wvsever/Flie/pull/1712) and [#1739](https://github.com/wvsever/Flie/pull/1739), and the Factory's bulk publications.

## Blockers named in the issue

- **Missing passage bindings of the old VLAREM II review:**
  - `lk-ac5fdc0b`: repaired after an independent check of the evidence (PR #1256). The repair closes no finding.
  - `lk-40607c35`: replaced by two records, one per table of the annex, with their own evidence and reviews.
  - `lk-0ef33276`: the old review keeps its defect as history. The new independent review does not rest on it.
- **Annex table:** the current records cite the archived Codex and Justel copies of the annex. The Gazette page of 1 December 2026 is not archived.
- **Start dates in VLAREBO:** art. 135, third paragraph, and art. 202 have their current wording since 23 January 2025, from the decree of 6 December 2024. The new first and second paragraphs of art. 135 apply from 6 December 2026. The records state which parts may be older.
- **Asbestos categories:** the records now also use the VLAREM I list of 31 May 2015, in an unofficial consolidation. The official text of that list is not archived.
- **Order of the temporal steps:** the Factory keeps ordinary reviews and temporal attestations as separate operations, and refuses one under the claim of the other. The temporal claim on the VLAREBO package has lapsed; no fence is live. No guard was bypassed.

## Still open

- Who enforces the air quality rules under annex 3 of the enforcement decree and title IX of the DABM, for `lk-0ef33276`.
- The definition of air and its link to the workplace definition, for `lk-ac5fdc0b`.

## Current records, ready

| Original record | Current record | Digest (first 16) |
| --- | --- | --- |
| lk-40607c35 | [lk-4ef48495](../propositions/lk-4ef48495-6fdf-40d6-ab30-c0a06ad01ab5.json) | `a93a96f4e7f946d2` |
| lk-40607c35 | [lk-738d1016](../propositions/lk-738d1016-0a2a-4291-b746-90fd9f2dd2f5.json) | `860e957818162951` |
| lk-bf1690e5 | [lk-08c1c0af](../propositions/lk-08c1c0af-04d6-4e08-a0c6-4671cedf3a8a.json) | `4e1d2aa7ab34c4f9` |
| lk-bf1690e5 | [lk-44e99c83](../propositions/lk-44e99c83-71a3-452f-903a-84881e7ec05d.json) | `8a7343a2ac65f8a5` |
| lk-bf1690e5 | [lk-d2dbea3b](../propositions/lk-d2dbea3b-0349-4d4f-b6a0-0fd80a959a0d.json) | `52c1396ec6938b2a` |
| lk-cc3354e1 | [lk-5dbaaf82](../propositions/lk-5dbaaf82-c3f0-4406-ac75-39a2e2ccf0d3.json) | `db296f2f337621bb` |
| lk-cc3354e1 | [lk-6c8ffa71](../propositions/lk-6c8ffa71-fde0-4f87-bd18-ef25d14e18bc.json) | `cc491889285c75eb` |
| lk-cd341b92 | [lk-cd341b92](../propositions/lk-cd341b92-185c-4512-a33d-6ec338d6e3e3.json) | `2b6c69b859087a8c` |
| lk-7016b71a (…111) | [lk-7016b71a (…111)](../propositions/lk-7016b71a-2f4a-42a2-af92-000000000111.json) | `c789c4bc5ad48396` |
| lk-7016b71a (…112) | [lk-7016b71a (…112)](../propositions/lk-7016b71a-2f4a-42a2-af92-000000000112.json) | `afa6f86c097dfb47` |

## Records that stay rejected

| Record | Title | Digest (first 16) |
| --- | --- | --- |
| [lk-0ef33276](../propositions/lk-0ef33276-41d0-40ab-91b7-fd31debe5504.json) | Environmental enforcement decree of 23 May 2025 (Omgevingshandhavingsbesluit, annex 3, art. 1, 1°, as amended by art. 41 of the decree of 1 October 2026, from 11 December 2026): 'titel IX' of the decree of 5 April 1995 on general provisions of environmental policy (DABM) is inserted next to title III, so that the new air-quality title of the DABM is added to the regulation that provision lists | `a19aec49ea2b8c36` |
| [lk-ac5fdc0b](../propositions/lk-ac5fdc0b-8ca4-4187-83f3-e5e1487a326e.json) | Definition of air for the air-quality standards and policy tasks of VLAREM II part 2 (art. 1.1.2, definition 21°, as replaced by art. 1 of the decree of 1 October 2026, from 11 December 2026): 'lucht' is outdoor air in the troposphere, excluding places defined in 'artikel III.1-1.2, eerste lid' of the Codex on well-being at work where health and safety provisions at the workplace apply and to which members of the public normally have no access | `bbca5dcb00d2f3d2` |
