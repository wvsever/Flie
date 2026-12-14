# P1-011 — cross-instrument stabilization review, 12 December 2026

[Assignment](../research/legal-research-p1-011.md) · [Review factory](../review/README.md)

## Scope and status

Read-only advisory review by GPT-6.2 against main `e39485504d9ed73ec8381dbe7b50c8f97acec575` (batch `rb-b4a1a8b9215f1eaa9a12fbc5`, 10 packages, 198 assigned passages). PRs [#183](https://github.com/wvsever/Flie/pull/183) and [#190](https://github.com/wvsever/Flie/pull/190) remain open/non-mergeable at inspection. This is a targeted follow-up to the earlier PR comments, not a complete passage disposition, a formal LR5 review result or a substitute for an exclusive claim. No new or edited proposition JSON. Do not revive rejected records merely to increase coverage.

Read the three surviving PROPOSED records from merged P1-011 work and the pending BACS record. Checked the relevant archived Codex article-version objects directly in both original JSON sources and the corresponding current per-source passage navigation. Public live consolidated legislation and VEKA operational guidance were compared, and the published Gazette page was visually inspected for the ambiguity below. Source archives remain unchanged: energy decree 2009 SHA-256 `b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c`; energy order 2010 SHA-256 `64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a`. These hashes are recorded in the existing index; not recomputed in this session.

## Findings and disposition

| Existing or pending record | Finding | Advisory disposition |
| --- | --- | --- |
| [lk-f8309631](../propositions/lk-f8309631-9650-4389-a7f3-c58ea029d981.json) | Private network classification and crossing conditions | IMPROVE only if relevant installation/project role confirmed |
| [lk-b02d3e2f](../propositions/lk-b02d3e2f-6bbc-421d-bbd6-aa93226a180b.json) | PV demolition/reconstruction versus roof replacement and procedural deadlines | IMPROVE |
| [lk-9d3139a2](../propositions/lk-9d3139a2-6af2-41df-b9e0-57b037c4f972.json) | Enabling threshold is not an operative installation schedule; public-sector exception wording ambiguous | IMPROVE / BLOCK affected public exemption interpretation |
| [lk-05ff9af8 (PR 183)](https://github.com/wvsever/Flie/blob/e2814f26f3cefc58843a7fe2b1a549b03c02085d/docs/legal-knowledge/propositions/lk-05ff9af8-430a-44b5-b73d-7a13be86c8f3.json) | Major scope, actor and capacity aggregation omission | Retain as candidate for correction, not ready to import |

### F1 — BACS: incorrect actor and missing operative exemption (MAJOR)

Energiedecreet art. 11.1/1.2, version 1540859 (21 March 2026), passage `p-919799b66148ab8069308a60`, archived object 343. Energiebesluit art. 9.4.1, version 1546008 (10 July 2026), passage `p-cb4d0d876dfbd7e6d42cfe18`, archived object 761. Both passages are indexed. Read both whole articles; the order implements the decree's delegated power.

- The non-residential heating or cooling system trigger is strictly greater than 290 kW; from 31 December 2029 strictly greater than 70 kW. The date of the former deadline was 31 December 2025, not the start of the archived amendment.
- Article 9.4.1 exempts a building with only one of space heating, space cooling and ventilation. Do not treat all technically/economically difficult buildings as automatically exempt.
- Sum nominal thermal powers of generators that are hydraulically or refrigerant-technically connected. Assess heating and cooling separately, not as one arbitrary combined kW total. Ministerial calculation and technical criteria still need verification.
- The owner or real-right holder of the system is the liable person; the owner/real-right holder of the building is presumed to own the system unless proved otherwise. The installation contractor or user is not automatically that person. The draft's actor is a building rather than a legal person.
- Keep the four statutory system capabilities, but do not use them alone to certify technical compliance. The implementing order allows ministerial specifications; verify current ministerial requirements and legal basis before any technical checklist is operational.

Boundary probes for improver: 290 vs 290.01 kW; 70 vs 70.01 kW on 30/31 December 2029; heating-only at 400 kW versus heating plus ventilation; two connected 150 kW generators versus two independent units; 200 kW heating plus 200 kW cooling; tenant-owned system with proof versus building-owner presumption; unknown topology/ownership. These are review scenarios, not tests run.

Sources: [Energiedecreet](https://codex.vlaanderen.be/PrintDocument.ashx?geannoteerd=true&id=1018092), [Energiebesluit](https://codex.vlaanderen.be/PrintDocument.ashx?geannoteerd=true&id=1019755), [VEKA BACS guidance](https://www.vlaanderen.be/gebouwautomatisering-en-controlesystemen-voor-niet-residentiele-gebouwen-verplicht-tegen-eind-2025), [technical guidance](https://www.vlaanderen.be/gebouwautomatisering-en-controlesystemen-voor-niet-residentiele-gebouwen-verplicht-tegen-eind-2025/technische-vereisten-voor-een-bacs-building-automation-and-control-system).

### F2 — PV deferral: work commencement and distinct demolition routes (MAJOR if used for planning)

Energiedecreet art. 7.7.3 §1, version 1540854, passage `p-3684105e16f48011aa3ed40a` (21 March 2026). Energiebesluit arts. 6.7.5 §1, version 1536387, passage `p-deda41d559a8b5b6a7f0934b`; 6.7.10 §1, version 1536395, passage `p-829ed911f692bebcb705ef0f` (both 16 April 2026). Also §§2: `p-24b2e2bc79c2d47c91312df3` and `p-94ef88f7259fac125f3fa6fb`. Whole §1 and initial §2 of each reviewed.

- Only the affected horizontal roof area is deferred for approved partial/full replacement or demolition with rebuilding. The notification of VEKA's decision is the start of the five-year period. Work covered by the application may begin only after that notification; applying is not approval.
- The holder must supply a signed roof-replacement offer within two years of notification even if works are already complete, or a required demolition permit within three years. Completion within five years remains necessary. The appeal against a required demolition permit suspends the periods expressly identified in §1; do not broaden that suspension to every appeal.
- Demolition without rebuilding follows the separate notification/exemption route in §2. It is not the same as a five-year approved deferral.
- Current VEKA procedure requires a deferral application at least 60 days before the relevant initial or tightening deadline, and before work; for the 1 April 2026 deadline no retroactive roof-replacement or demolition-with-rebuilding application remains possible. Preserve this as guidance until the exact binding procedural basis is added. Distinguish application deadline from VEKA's own 60-day decision notification period.
- Contractor supplies evidence, not automatically the applicant; retain the owner/long-lease/building-right role. Use precise evidence on partial replacement and affected area.

Boundary probes: roof work starts before vs after decision notification; partial roof 400 of 1,000 m²; offer supplied one day late despite early completion; demolition without rebuilding vs rebuilding; permit not required; appeal suspending designated periods; expired initial deadline vs future tightening deadline.

Sources: consolidated acts above; [VEKA PV overview](https://www.vlaanderen.be/bouwen-wonen-en-energie/groene-energie/zonnepanelen/pv-verplichting); [VEKA roof replacement deferral](https://www.vlaanderen.be/bouwen-wonen-en-energie/groene-energie/zonnepanelen/pv-verplichting/uitstel-voor-dakvervanging-binnen-de-pv-verplichting).

### F3 — PV thresholds, calculation and restart (dependency gap)

The enabling proposition is not itself false for describing the statutory framework, but cannot drive a deadline or installation size. Keep it bounded and improve existing records or links after checking the whole corpus.

- Art. 6.7.3 §1, version 1536384, passage `p-715b52d951325de4ee08a2e6`: strict >1 GWh at EAN withdrawal point in 2021/22 gives 1 April 2026 deadline; first exceedance from 2023 gives 1 January of fourth following calendar year. Art. 6.7.3 §2, `p-4564493775c1c64a44f3c9fc`: 12.5/18.75/25 Wp per m² horizontal roof area from 2026/2030/2035, applicable consumption and grid injection caps, as well as other locations/technologies under associated provisions. No simplified sizing formula should omit the caps or site rules.
- Sole public-organisation ownership condition is already covered by [lk-9934b851](../propositions/lk-9934b851-0df1-4f09-87f4-30d6aff14bdf.json), art. 6.7.6. Reuse it rather than duplicate. Art. 6.7.8 §1 (version 1536390, passage `p-35c601bef69a7465d227c02c`) applies strict >250 MWh to the earlier cohorts and >100 MWh for reference years from 2026; first 100 MWh cohort has its deadline 1 January 2030, not 1 January 2026. Preserve threshold equality semantics and cohort history.
- Art. 6.7.3 §1 includes a three-year-average initial exception with a zero-consumption caveat; distinguish that from later exemption under art. 6.7.5/1 §1 (version 1536388, passage `p-fd47b2d1a1ec044027e27134`): at least one of the three calendar years before the first compliance year below 900 MWh. The latter ends only when subsequent annual consumption exceeds 1 GWh and the preceding three-year average is at least 900 MWh, with repeated assessment on later exceedances. Under §2, passage `p-eead70fd32cd38618467da73`, a coincident granted deferral becomes void by law.
- Check joint liability and insolvency/reorganization exception in art. 6.7.3 §1 and parallel public provisions. No automatic attribution to every building or to the installer.

Boundary probes: exactly 1 GWh; 2022 vs 2023 crossing; exactly 900 MWh vs below; subsequent >1 GWh with average 899 vs 900 MWh; public sole vs mixed ownership; exactly 100 MWh; 2026 first public crossing; partial roof replacement and applicable caps. Existing-record title screen was performed, not complete semantic deduplication.

### F4 — public PV later exemption wording (MAJOR unresolved interpretation)

Article 6.7.10/1 §1, version 1536396 (8 January 2026), passage `p-fa40354d5502996fdc06b9ba`, contains inconsistent eligibility/start formulations. One formulation is less than 10% of the threshold; the other is more than 10% below the threshold. For a 100 MWh threshold these are strictly below 10 and 90 MWh respectively. A 50 MWh observation distinguishes the readings.

Verified both formulations in the archived Codex object 702, current consolidated Codex, and visually in the [Gazette page 97727, 29 December 2025](https://emis.vito.be/sites/emis/files/legislation/91/2026/sb291225-2.pdf#page=16) (art. 53 of the BVR of 12 December 2025, numac 2025009778). This is not a silent OCR fix. The clauses serve different functions (eligibility versus start), so a strict reading may use both; the alternative is a harmonized 90%-of-threshold reading. The restart condition's three-year average and the private-sector parallel suggest the latter but do not settle it. Targeted searches did not locate an erratum; this is not proof of absence. Record once in the [open-question register](../../open-questions-details.md#q-2a6b60cd-e758-456e-a6e3-1cd6f2507341). No operational default for the disputed interpretation; no automatic exemption or rejection.

### F5 — private distribution networks: contextual prerequisite, not a generic site rule

Energiedecreet art. 4.7.1 §2, version 1540846, passage `p-73c4159b553688da0b29791b`, archived object 334. The draft's two exception categories match the text. The same article also requires distribution-operator consent for public-domain crossings and applies arts. 4.1.27 and 4.1.28 after that consent. The operator's response time is 60 days from receipt, with reasoned extension to 90 days. Art. 4.7.2 governs contractual relationships and normally a single connection, and art. 4.7.3 assigns maintenance to the private-network operator. Do not generalize to temporary contractor supply without classifying the network and identifying the role. Main already contains a rejected crossing record and a proposed contractual-relationships record; do not create duplicates or silently reinstate rejected status. Consider whether crossing is an essential contextual condition of an otherwise relevant installation prohibition. Confirm definitions, direct-line and closed-network distinctions and the case-specific construction use before improving.

## Handoff / checks

- Preserve formal review state and history; obtain the actual factory claim, run ADR 0059 bundles, review exact evidence and broader dependencies, and re-review final digests under current priority/policy. The shared claim branch search did not return a branch; this does not establish that no active claim exists. No exclusive lease obtained.
- No local script execution, full corpus duplicate scan, new formal independent review or CI verification in this session. JSON source objects parsed successfully; indexed article/version identifiers compared; Gazette page visually inspected for F4. No executable rule, company data, deployment or government submission.
- Preserve both old PRs until the actual scoped improvements and their review are reconciled on current main. This note does not close #153, #178, #189 or either PR, nor count any new passage as completely researched.
