# Legal knowledge review and improvement factory

Status: LR1 to LR4 implemented on 10 December 2026 (ADR 0058); the 100-proposition pilot is finished and its [evaluation](pilot/evaluation-2026-12-10.md) was accepted by the owner. LR5 is in progress under review policy 2.1.0; progress is in the [factory plan](implementation-plan.md). A factory-ready proposition is reviewed research, not a compliance rule.

[Legal knowledge navigation](../README.md) · [Review protocol](review-protocol.md) · [Schema and graph](schema-and-graph.md) · [Orchestration and metrics](orchestration.md) · [Tooling](tooling.md) · [Implementation and pilot](implementation-plan.md) · [Cost trial 11 December 2026](cost-trial-2026-12-11.md) · [Independent corrections 11 December](independent-corrections-2026-12-11.md)

**LR7 architecture work (incremental delivery):** [Belgian scope, independent quality dimensions and rejection remediation](quality-dimensions.md) ([ADR 0061](../../adr/0061-belgian-legal-knowledge-quality.md)). [LR7-A inventory](lr7-a-inventory.md) · [LR7-B assessment infrastructure](lr7-b-quality-assessments.md) · [LR7-C reconciliation](lr7-c-reconciliation.md) · [LR7-D remediation](lr7-d-remediation.md) (in progress) · [LR7-G first scenario audit](lr7-g-scenario-audit.md) (LR7-G stays open). Construction remains the only committed product domain. Keep legal correctness independent of sector relevance; retain valid contextual and future-sector research, without diluting the current stabilization priority or review gates.

## Objective

Turn the authored propositions into consistent, versioned, independently reviewed research knowledge, suitable for retrieval by agents and eventual separate implementation of deterministic compliance rules. Preserve original sources, exact evidence, historical versions and regulatory registers. A research review by Fable, Opus or GPT-6.2 is not professional legal validation, a compliance certification or authorization to implement a rule.

| Workstream | Owning document | Deliverable |
|---|---|---|
| LR1 | [Review protocol](review-protocol.md) | Claim-level review rubric, dispositions, separation of duties |
| LR2 | [Schema and graph](schema-and-graph.md) | Compatible schema migration, version-bound attestations and typed relationships |
| LR3 | [Orchestration](orchestration.md) | Deterministic packages, exclusive claims, results and quality dashboard |
| LR4 | [Implementation plan](implementation-plan.md) | Stratified 100-proposition pilot, measurable gates and backlog rollout |
| LR6 | [Remote execution](remote-execution.md) ([dated evidence](remote-execution-history.md)) | Factory operations for sessions that only have GitHub access, through request files and GitHub Actions ([agent instructions](remote/agent-instructions.md), [ADR 0060](../../adr/0060-remote-factory-execution.md)) |

Follow the ordered tickets in the implementation plan, including LR7's incremental quality classification and remediation. **Owner-directed stabilization priority (11 December 2026):** prioritize factory readiness of existing propositions over proposition growth. Suspend routine expansion; create a new proposition only to close a verified legal coverage gap, including an independently verified missing atomic claim that cannot be represented correctly by an existing record. Preserve historical records and any necessary successor chains. Read [AGENTS.md](../../../AGENTS.md), the [existing research workflow](../README.md#from-candidate-signals-to-reviewed-research-propositions), [schema](../proposition.schema.json) and [compliance engine ADR](../../adr/0025-compliance-engine.md) before implementation.

## Stabilization acceptance

- Route unresolved CRITICAL/MAJOR findings, stale reviews and evidence failures first, with P0 before lower priorities unless a documented urgent exception applies. Finish in-flight corrections and final-digest independent reviews before starting speculative extraction.
- Read authentic primary instruments, archived evidence, amendments, definitions, exceptions and applicable dates; distinguish legislation from guidance and record unavailable evidence explicitly.
- Resolve duplicate candidates semantically before merging; retain distinct actors, periods, conditions and exceptions. Preserve the graph and review history. Register unresolved behaviour-changing conflicts once and leave the affected interpretation bounded or blocked.
- Before creating any proposition, record the verified uncovered claim, its primary evidence, the existing-record search and why correction or reuse cannot close the gap. A split or successor needed for correctness is not a growth target.
- Measure readiness, open material findings, stale reviews, duplicate dispositions and missing evidence separately from raw proposition count. Do not waive current review policy, evidence/graph checks or exclusive claims. Existing generation-only assignments must be reconciled with this priority.

## Boundaries

- No executable rules, production deployment, external paid services, government submissions or customer data as part of this initiative.
- Legislation, official guidance and secondary commentary remain separately identified; current publisher wording does not prove applicability. Unresolved conflict remains unknown, using the existing open-question register for behaviour-changing conflicts.
- Maintain fast deterministic CI; no model calls in CI. AI review runs outside CI.
- Preserve the existing formal status vocabulary and regulatory-register linkage. Fable and Opus review authorizations remain in force, with GPT-6.2 added by policy 2.1.0; P0 still requires two blind Opus sessions.
- Do not claim completion from JSON counts alone. Record exact commit, source snapshot, checks, evidence coverage, known gaps and review findings.

## Follow-up findings

- [Issue #217 primary-source verification](qa-217-source-verification-2026-12-14.md): authentic ASTRID Gazette page, remaining archive import and independent final review.
- [Reconciled external QA follow-up](external-qa-2026-12-11.md): four current records, remaining source and dependency checks, and withdrawn unverified successors. No new gate attestation.

- [Full-context re-review of factory-ready P0 records](fullctx-rereview-2026-12-11.md): all 738 PC 124 and withholding P0 records in seven waves (56, 7.6%, had a MAJOR) and the other 503 factory-ready P0 records in six more (25, 5.0%); all corrected and re-reviewed.

- [Second spot-check of already-passed packages, 11 December 2026](passed-spot-check-2-2026-12-11.md): 3 of 184 more factory-ready records had a MAJOR defect (7 of 249, 2.8%, over both rounds, all P0); corrected and re-reviewed.

- [Spot-check of already-passed packages, 11 December 2026](passed-spot-check-2026-12-11.md): 4 of 65 factory-ready records had a MAJOR defect; corrected and re-reviewed.

- [Seven-record independent follow-up](independent-followup-2026-12-11.md): five additional corrections and two reconciled with the more recent main versions; final review pending.

- [Independent spot-check, 11 December 2026](follow-up-2026-12-11.md): four records requiring targeted verification and improvement under their existing factory claims; not gate attestations.

## Tooling

- `scripts/legalfactory/graph.py`: pure checks over a dict of propositions (`check_graph`, `inverse`, `impact`, `duplicate_candidates`, `validate_semantics`). It rejects missing targets, self-edges, duplicate edges, replacement cycles, inconsistent lifecycle/successor links and edge evidence IDs the record does not have. Cycles over dependency and reference edges are reported in `dependencyCycles`, not rejected. Duplicate candidates and impact lists are advisory reasons, never legal conclusions or automatic merges. Tests: `python3 scripts/test-legal-factory-graph.py`.
