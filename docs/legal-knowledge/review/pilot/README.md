# LR4 pilot — 100 stratified propositions

[Back to review index](../README.md) · [Implementation plan](../implementation-plan.md) · [Manifest](manifest.json) · [Packages](packages.json)

Status: pilot finished on 10 December 2026; see the [evaluation](evaluation-2026-12-10.md). The rollout gate awaits the owner's decision.

## Selection

`python3 scripts/legal-pilot.py select --output docs/legal-knowledge/review/pilot/manifest.json` selected exactly 100 distinct proposition IDs from main at commit `efdc6231996caef21527fa742202ad97e2227937`; propositions there are identical to main `0f9422f582f8e7424c336f88a3f48d57a8f89923`. `--check` re-derives the membership and digests from that base commit in a temporary Git worktree, so later research on main does not disturb it, and fails if either changed. The manifest records the seed, each ID's stratum, digest (version 2), derived priority, features and the reason it was selected.

- **Strata** by regulatory register link, in this order (a record linked to several takes the first): attendance and declaration of works 25 (pool 125), RSZ/RSVZ/fiscal withholding 25 (pool 189), employment, PC 124 and working time 20 (pool 871), construction safety and liability 15 (pool 721), environment, waste and inspections 15 (pool 931). No stratum fell short; no reallocation was needed.
- **Order** within a stratum: SHA-256 of `flie-lr4-pilot-2026-12-10:<ID>`.
- **Known cases** first. The plan names them without IDs; the closest records on main were chosen: the historical declaration-of-works threshold of EUR 25,000 (`lk-7b78e4c8-993a-43ce-ab81-306a5f8158ea`, formally REJECTED, included on purpose), the RSVZ withholding start (`lk-c64ce158-f637-4f6e-b2b1-ab5153bdd601` statutory latest date, `lk-2927c93f-04ea-4a12-93be-570ac89d159b` guidance date), the waste transport actor distinction (`lk-470a2ac8-80f7-47d5-8d50-a412f135d245`) and the tank inspection compound proposition (`lk-6fdadc6a-677f-4814-8051-e6d010cd6126`).
- **Feature slots**, then hash order: for each feature the stratum's picks lack (guidance source, ended, future or undated quoted version, dated in force, with and without second opinion, formally proposed, compound, duplicate candidate, multi-source), the first record in hash order that has it. 77 records came from hash order, 18 from feature slots, 5 are known cases. Rejected records are otherwise excluded.
- **Result:** 70 P0, 16 P1, 14 P2; 87 formally reviewed, 12 proposed, 1 rejected; 93 with a legacy second opinion, 57 compound candidates, 33 multi-source, 29 citing guidance or secondary sources.

## Reconciliation report

`python3 scripts/legal-pilot.py reconcile --manifest docs/legal-knowledge/review/pilot/manifest.json --results docs/legal-knowledge/review/results [--output F.json] [--markdown F.md]` reports, per frozen ID, what happened to it (outcome, dispositions by phase and family, readiness, successors) with the pilot aggregates. Read-only and deterministic; see [tooling](../tooling.md).

## Packages and reviewers

[packages.json](packages.json) splits each stratum into packages of at most 13, grouped by primary source. The six P0 packages (70 records) are each read independently by Opus and by Fable in separate agent sessions, blind to each other. The four P1/P2 packages get one authorized reviewer each, with escalation to the other family on a material dispute. A Sonnet improvement session then applies accepted corrections; the final revision is reviewed by sessions that did not edit it. Session identifiers and the agent that ran each are listed in the results.
