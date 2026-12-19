# P1-007 — relevance-based research reconciliation (10 December 2026)

Base snapshot: `15eb60468869013068460e63689c686c05ede52b`. Original batch: `rb-379286e56036a42a4b886cd0`; coordination [issue #38](https://github.com/wvsever/Flie/issues/38). Source archive: `eu-reach-regulation-1907-2006`, SHA-256 `182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093`.

## Decision and scope

The 15 previous merged research PRs contributed 169 proposition files. At that point 117 of the 200 assigned passage IDs had evidence citations; this historical count is not current semantic coverage or a claim that all 169 remain relevant. Current main contains subsequent Opus review decisions, including rejections for historical transitions, manufacturer-only registration and agency procedure. Those records and attestations are left unchanged.

Withdraw the eleven unmerged draft records of [PR #191](https://github.com/wvsever/Flie/pull/191) rather than merge obsolete schema files or increase low-relevance review backlog. The original branch and PR retain the draft history. Dispositions below are research triage, not formal REJECTED decisions.

| Assigned passage | Disposition | Reason |
|---|---|---|
| p-f98ed9035ab34f95751bb359 | No relevant standalone claim | Art. 76 ECHA institutional composition |
| p-46b5b5a577a7c8930162b1a9 | No relevant standalone claim | Art. 77 agency publication functions |
| p-a046f8ea3fe472ae63c3ada4 | No relevant standalone claim | Art. 85 committee opinions |
| p-981ad4e5273138c7d5bdffd3 | No relevant standalone claim | Art. 86 enforcement forum coordination |
| p-c012309688fc5174569d4165 | No relevant standalone claim | Art. 87 rapporteur conflicts |
| p-a90157529ad74684d5c7e11e | No relevant standalone claim | Art. 90 appeal board composition and independence |
| p-90d2f7f20b9968b47f3725cd | No relevant standalone claim | Art. 96 agency budget |
| p-fa80b092dedc2f0480c914c3 | No relevant standalone claim | Art. 96 agency property project reporting |
| p-2563af50f9f7bd905cde9f24 | No relevant standalone claim | Art. 97 agency accounts |
| p-e49a65582ea418aee7ee0bd1 | No relevant standalone claim | Art. 103 agency personnel |
| p-540d3c6af7ac605deb66a905 | Supporting reference only | Art. 119(2) public access to certain chemical information subject to accepted confidentiality justification; useful for research retrieval but not a construction-company duty. Preserve the source locator rather than create a separate review item. |

## Targeted new propositions

- [REACH Article 31(5) — language of the safety data sheet](../propositions/lk-e3ea6334-05be-4c8f-aad9-3c11a99cb930.json) — Site chemical documentation must be intelligible and appropriate to the market; procurement checks can distinguish the supplier duty from the employer's own worker-information duties.
- [REACH Annex II 1.4 — SDS emergency information services](../propositions/lk-3f775134-dcf6-4787-8cf4-d1fb863163e4.json) — Directly useful for site emergency preparedness and checking received SDS documents.
- [REACH Annex II 4.2 — acute and delayed exposure symptoms in SDS](../propositions/lk-c6759173-97d9-4c97-9921-50997b765daf.json) — Supports identification of delayed health effects following site exposure and review of received safety documentation.
- [REACH Annex II 6.3.3 — unsuitable spill containment or cleanup techniques](../propositions/lk-fd5d33e8-1c43-4fdc-a321-230d7863c8f5.json) — Site emergency instructions need explicit product-specific warnings against unsuitable cleanup methods; the existing section 6 proposition addresses general recommendations and spill size, not this specific requirement.
- [REACH Article 37(6) — risk assessment despite low-volume chemical safety report exemption](../propositions/lk-1379d6f1-b7a5-4889-89c4-7e758404d2af.json) — Small construction companies may handle low quantities of chemicals; the exemption does not remove this express risk-management obligation.

Compared against the generated proposition title index on main, including existing Article 31, 37, 38 and Annex II section 6 records. No exact duplicate title or apparent equivalent claim found; title search is not proof of corpus-wide semantic uniqueness. The existing general spill proposition was read in full. Evidence version fields are populated programmatically from the committed passage index for undated REACH passages; the local fill/check command could not be executed through this GitHub connector, so CI must rederive and verify them. All new records are PROPOSED and require independent review under the current review policy 2.0.0. No Opus, Sonnet or Fable attestations are created by the author.

Remaining assigned passages are not declared complete: triage future work for construction relevance first, then prioritize chemical exposure, SDS, PPE, product restrictions and downstream-user obligations. Preserve rejected and reviewed records; do not reopen or duplicate them simply to raise citation coverage. No runtime rule, deployment or CI changes.
