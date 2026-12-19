# External QA reconciliation — 11 December 2026

[Back to review index](README.md) · [Earlier spot-check](follow-up-2026-12-11.md) · [Seven-record follow-up](independent-followup-2026-12-11.md)

Current inspected main: `8e33fbe0ef5e89bf6dc7f04818d4f0c55dd11a0f`. Original draft: `9eef30205e8fde330086835821906f3d692f3b33` (preserved in PR history). GPT-6.2 is now recognized under review policy 2.1.0 (PR #227). This page is a non-blind QA handoff, not a factory result, an independent final review or a readiness decision.

## Reconciliation

All four original draft records have newer versions on main. Preserve these byte-for-byte; none of their formal reviews is currently recorded. The original nine proposed split successors are withdrawn from the PR's net changes: necessity and absence of duplicate coverage have not been independently established. The prior draft's evidence IDs also overlap newer evidence IDs, especially e11/e12 for health reporting and REACH e2. Do not copy draft JSON over the current records. No new proposition, result or approval is published by this PR.

| Current proposition | Verified change on main | Remaining work |
|---|---|---|
| [Book IX / GPSR](../propositions/lk-0002198c-1858-4b39-aae4-e1b225b203d6.json) | Belgian residual scope, GPSR art. 2 exclusions, exact art. 12(3) trigger and art. 9(3) retention start added | Verify foreseeable consumer use (art. 3(1)), reconcile stale limitation, distinguish non-exemption and actor-specific duties; duplicate search before any split |
| [Health surveillance](../propositions/lk-000ce0a7-da59-44f1-bef6-44afa214abb7.json) | Annual reporting evidence fragments added; highest frequency stated | Verify first 12-month assessment, abnormal-results procedure, inspector powers, additional examinations, health-condition trigger and existing annex target |
| [REACH Annex XII](../propositions/lk-00105970-1905-4e15-979b-9894e588b6ca.json) | Art. 37(4) trigger and six exemptions now recorded with evidence | Verify exact quantity basis and material dependency; keep report trigger distinct from Step 2 and Art. 38 |
| [RSVZ § 5](../propositions/lk-00229757-866c-4d48-a32f-7686e41437c6.json) | Official administrative date distinguished from binding commencement; private-purpose exception and dependency retained | Existing missing-text question for binding commencement and service contract remains open; no new semantic defect established |

Git blob identifiers (not factory proposition digests), in row order: `ec3f3e36cbca8543b4334037aa5dbc6a9d48565e`, `346eb2ed0b657628ef95e34f73c7701db29bfdc4`, `886ecafa5854cf0dadb3db6466adb976e8260683`, `a72aa07a6012b413f7b66167c11e7c43ac28181d`. Recompute actual factory digests before assignments.

## Remaining source-backed checks

### Book IX and GPSR — scope and atomicity

Current conditions already include Art. 2 sector-specific and harmonisation exclusions. The older limitation still describes the worker-only and consumer distinction too broadly. Read archived `eu-gpsr-regulation-2023-988` Art. 3(1), passage `p-3da133a76294cf5c57e173ae`: its product definition includes goods supplied in the course of a service and goods reasonably foreseeable to be used by consumers despite not being intended for them. Distinguish the service itself from a product supplied during it. Verify the actual Belgian residual scope in IX.1 and any later alignment legislation. The warning-not-an-exemption statement belongs with the producer duty, not an exception. Inventory existing actor-specific records before proposing any successor. Use existing claims for Art. 9 and Art. 12 when possible; do not make a nine-record split merely to increase count. Test professional-only, foreseeable consumer use, service-supplied goods, harmonised construction products and the non-exemption.

### Health surveillance — priority follow-up

Retain current e11/e12 annual reporting fragments (Art. I.4-32 § 6). Do not assign those IDs to the first-assessment rule. In archived `wellbeing-at-work-code-2017`, inspect the following passages with their full surrounding conditions; draft readings need exact quotation validation and the current legal version checked:

- `p-3d60d2d9bd035017904681f4`, I.4-25 § 2: workers subject to prior assessment are assessed again after 12 months; subsequent frequency follows risk and Annex I.4-5. Do not make a universal annual interval.
- `p-0cdaf297960b780ba2c8398b`, I.4-32 §§ 2–5: unusual supplementary results trigger contact with the worker; consent is needed to consult the treating physician; verify assessment of same-risk workers, temporary increase until risk controlled, signed reasons, inspector power over supplementary examination content/timing and additional examination for an occupational disorder not sufficiently diagnosable under I.4-27.
- `p-46c0052a3dd4d3e67ad3d1b2`, I.4-33: physician proposes measures when the worker's health requires them. Preserve collective committee notification and individual-measure procedure.
- Existing [Annex I.4-5 record](../propositions/lk-c5c9cb77-6b37-473d-b6a5-efad3d3aefb1.json) covers some frequencies; it explicitly does not cover the whole table. Replace the stale implication that no annex research exists with a partial-coverage statement. Verify a material dependency on that record with exact evidence before binding the edge; no automatic due-date calculation from a partial table.

Acceptance: first assessment versus subsequent interval; overlapping risks; abnormal result; worker consent; temporary increase and inspector adaptation; measures when health requires; annual global report versus worker examination; uncovered annex risk.

### REACH — dependency, not duplicate growth

Keep Annex XII Step 2 atomic. Art. 37(4) passages `p-e5eba2ac8f73340b35fe4a69` and `p-3ab8c8c096a20fac97f8fd66` in the archived REACH text cover trigger and exemptions; Art. 37(8) limits scope for human-health risks. The current record includes the six exemptions; an exact reviewed dependency target is not established. Check existing records before any new claim and verify Art. 38 reporting separately. Test covered/exempt/uncovered uses, total annual amount at the one-tonne boundary, sufficient versus insufficient information. Missing dependency remains unresolved rather than an invented edge.

### RSVZ — bounded, no duplicate work

The current proposition correctly distinguishes a § 5 entitlement from § 6 withholding, has the § 7 private-purpose exception and a material link to the public listing. The [RSVZ guidance](https://www.rsvz.be/nl/inhoudingsplicht-het-sociaal-statuut-van-de-zelfstandigen) date of 30 October 2026 is not itself a binding commencement instrument. Route that existing open question to the source acquisition owner, not to a new proposition. Test private principal, business, payment-time status and unknown or failed check.

## Orchestrator acceptance and publication

Assign remaining semantic findings to the current exclusive improver (or claim a pinned package using the authoritative ledger). The example shared ledger branch could not be read from this connector; absence of a readable ledger does not establish that work is unclaimed. Never write a proposition outside the current claim. Recompute digest and dependency bindings, preserve immutable results and historical opinions, and publish genuine improvement results through the current create-only publication workflow. Run format, evidence, graph, guard and generated-index checks. Obtain independent final review under policy 2.1.0; this GPT-6.2 session has seen prior findings and authored the original draft, so cannot attest a blind or independent final review of its corrections. No new IDs unless verified legal coverage gaps require them. No executable rule.

## Deferred coverage metric

A separate provision-level audit may eventually distinguish passage touched from every material claim covered. This is a proposed design only: do not expand the corpus or weaken readiness to satisfy a coverage metric. Test partial coverage (one of five duties), stale source/digest, blocked annexes, valid duplicate target and independent audit. Do not implement as part of this stabilization PR.

## Checks and boundaries

Compared all four current Git blobs against the original draft; current versions preserved. The net change is documentation only, with no proposition or immutable result rewritten. Full local evidence/graph/guard checks and independent reviews were not run in this connector environment. The earlier failed CI reported JSON formatting in 13 draft files; those files are no longer included in the net change. The new documentation CI must pass before merge.
