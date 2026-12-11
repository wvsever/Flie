# LR4 — Delivery plan, pilot and rollout

[Back to review index](README.md) · [Protocol](review-protocol.md) · [Schema](schema-and-graph.md) · [Orchestration](orchestration.md)

Status: LR1 to LR4 done; LR5 in progress (see the LR5 row). Only work recorded in result files under `results/` counts as reviewed.

## Ordered tickets and gates

| Ticket | Work | Acceptance |
|---|---|---|
| LR1-A | Inventory current scripts, schema, orchestrator, review decisions and active agents; record baseline by exact commit | Existing commands and statuses documented; no invented metrics; no concurrent work overwritten |
| LR1-B | Implement protocol, finding/disposition schema and independent review requirements | Synthetic checklist failure cases; document Fable/Opus separation and unresolved handling |
| LR2-A | Add compatible 1.2.0 schema, migration/digest contract, revision-bound opinions | Legacy fixture passes; changed claim invalidates approval; migration dry-run/idempotence |
| LR2-B | Typed relationships and graph checks; optional applicability, dates, coverage and semantic predicates | Missing/duplicate edges and invalid replacement cycles detected; unknowns preserved; no runtime rule |
| LR3-A | Deterministic prioritized review queue integrated with existing orchestrator | Stable packages, dependency groups, stale requeue and lease tests |
| LR3-B | Structured review results, metrics and lightweight CI | Reconciled IDs/digests, blocked items counted, documented actual test times |
| LR4-A | Select and freeze 100-proposition pilot; run independent review, improvements and final review | All 100 accounted for, P0 gate evaluated, no claims of legal certification |
| LR4-B | Evaluate and publish pilot report, adjust protocol and tooling | Measured defects, disagreement, cost/time and omissions; owner-facing go/no-go |
| LR5 | Gradual prioritized backlog rollout | Only after pilot gate; small PRs, no bulk blind migration, current generation remains active. **In progress since 10 December 2026** under policy 2.0.0: infrastructure changes 1–13 of the owner's LR5 brief are built and tested; the P0 queue (1,118 records, packages of about 10) is being reviewed from the attendance registers first. On 10 December 2026, after the merge of the pilot work, every role ran on Opus: 342 propositions were factory-ready and 916 P0 records remained queued; corrections included bounding the Checkinatwork rules to 31 December 2026 with linked records for the duties from 1 January 2027, the historical EUR 800,000 site threshold, and statute instead of guidance for collective-agreement timing. Later that day, still all on Opus, 480 propositions were factory-ready and 792 P0 records remained queued; further corrections included the statutory bar on combining art. 275/5 exemptions from 1 April 2022, the dated history of the paid-suspension counting rule (law from 1 April 2022, an earlier circular labelled guidance), the RSVZ check stated as a possibility with the § 6 withholding as the duty, and the collective holiday closure split into five records. By 11 December 2026, 586 propositions were factory-ready and 700 P0 records remained queued; corrections in the invoice-withholding group stated the law as the default where RSZ or FOD guidance differed (the EUR 7,143 threshold, the payment-plan exclusion now in register Q-e694eb3e row 64, the surcharge reduction with both readings), added the exceptions to joint liability (correct withholding at each payment, the private-client exclusion, Recovery Code art. 54 § 7), restored the labour-provider limb of the subcontractor definition, and marked lk-e89abbb2 as superseded by lk-851bdea3 with its evidence merged. A date-entry bug on the plan page found through a failing browser test was fixed in the same branch. Later on 11 December 2026, 689 propositions were factory-ready; corrections stated art. 30quinquies § 5–6 and the art. 35/6/8 65% rate until art. 30quinquies applies, the per-day deduction of art. 49 and the art. 3bis definition of starting an activity in the 1967 holiday decree, the activation contribution of art. 38 § 3septdecies of the 1981 Act from its archived text, and the duplicate copy of the royal decree of 17 January 2002, whose third sibling decree stays unknown. One run lost its usage report in a container restart, so its token count is recorded as unknown. By the early hours of 11 December 2026 UTC, 934 propositions were factory-ready and about 340 P0 records remained queued; corrections included marking art. 48 of the repealed Act of 26 January 1951 as historical (royal decree no. 5 of 1978, art. 28, from 1 January 1981), splitting Temporary Work Act arts. 20, 21 and 23 into separate records, the art. 40bis presumption triggers, the art. 49 pay-slip notice being unconditional, the construction bicycle allowance from 1 September 2023 and 1 October 2026 with the general binding force of the 2026 agreement unknown, and tax codes 82/83 remaining after the royal decree of 22 July 2026. Later on 11 December 2026, 1,199 propositions were factory-ready (1,164 of 1,335 P0, with 123 P0 records still pending); corrections included the single EUR 700 advance of art. 34bis § 1 from the third manual worker, the 360 overtime hours limited to joint committee 302 (240 for construction), the bicycle allowance's EUR 0.178/km and EUR 1,795 stated as base amounts with the tax office's indexed figures labelled guidance, the wage-replacement rule for meal, eco and sport/culture vouchers, the Work Rules Act art. 15 copy to the official within 8 days, apprentices' coverage limited by arts. 1bis and 4, the art. 17bis 650 student hours, gifts exempt only within the caps and only in cash or gift cheques for distinctions and retirement, the per-worker multiplication of Social Penal Code fines capped by art. 103, and the six-month retention of working-time notices counted from the end of the reference period. One reviewer run whose first tool call never returned is logged with its tokens and was rerun. Token use per run is in `runs/lr5-2026-12-10.jsonl`. |

Write ADRs for significant changes as AGENTS.md requires; proposed decisions requiring owner authorization remain proposed. Each implementation PR updates owning docs and relevant registers. No runtime rule, worker block or legal default change in this initiative.

## Pilot selection

Sample exactly 100 distinct existing proposition IDs from current main. Freeze manifest and digests before reviewers start; use deterministic hash ordering within strata, document exceptions/replacements and avoid cherry-picking only easy records.

| Stratum | Count |
|---|---:|
| Attendance and declaration of works | 25 |
| RSZ/RSVZ/fiscal withholding | 25 |
| Employment, PC 124 and working time | 20 |
| Construction safety and liability | 15 |
| Environment, waste and inspections | 15 |

If a stratum lacks enough records, document and reallocate before freeze. Include current, historical, future/undated and guidance-based propositions, records with and without existing second opinions, and compound/duplicate candidates. Ensure several difficult multi-source cases. Where necessary review connected propositions outside the sample, counting them separately. Include the known historical declaration threshold, RSVZ start ambiguity, waste transport actor distinction and tank inspection compound proposition if still present; document any successors selected instead.

## Execution

1. Baseline: run existing deterministic evidence checks, inventory formal statuses and second opinions, collect missing sources and review coverage. Record exact commands and results.
2. Independently assign Opus and Fable to blind-read P0; for the remaining sample assign an authorized independent reviewer with escalation on material disputes. Review original text, not just selected snippets; use protocol rubric. Improvement agents (e.g. Sonnet) implement corrections and atomic splits, preserving historical records.
3. Review final digest independently of the last editor; P0 requires both families. If the second reviewer is unavailable or critical ambiguity persists, mark blocked; do not substitute a fabricated identity or approval. Keep separate formal research status and factory readiness.
4. Re-run checks on merged revision, reconcile original sample IDs to outcomes/successors and publish reproducible results. Inspect relevant omitted passages, not just existing propositions.
5. Report baseline versus final: major/critical findings, type and root cause, correction rate (separate stale notes from substantive defects), split/merge counts, reviewer agreement before discussion, unresolved issues, evidence/graph integrity, passage coverage, actual agent effort and CI timings. Where data is unavailable report unknown, not estimates.

## Pilot gate

All 100 original IDs must have traceable dispositions, including blocked records. All records declared ready must pass exact evidence, graph and revision-bound review checks, with no unresolved critical/major findings; all P0 ready records have independent Opus/Fable agreement on identical final revision. Review coverage targets do not justify hiding blockers. Report blocked fraction, omitted provisions and resource cost. Propose proceed/adjust/stop and seek owner decision before large-scale rollout if material design changes or unresolved risks remain. A passed pilot validates the process, not the law or the full corpus.

## Rollout

Start P0, then P1, P2, P3 in dependency-aware packages. Keep ongoing generation compatible and include new propositions in queue snapshots. Each package passes gates independently; batch PRs small enough for review. Avoid global formatting churn or schema rewrites; migrate on touch with an explicit eventual compatibility retirement decision. Track source changes and successor propositions continuously. Maintain legal knowledge index and existing open-question/regulatory registers without duplicate entries. Once reviewed research is ready, any application rule conversion follows ADR 0025 separately with explicit legal basis, application dates, deterministic tests and approvals.

## Orchestrator assignment

Implement LR1-A through LR4-B in order, while parallelizing independent engineering tasks and keeping generation running. Delegate code and mechanical tasks to suitable agents, legal semantic review to Opus/Fable; use separate sessions for author/improver and final reviewer. Start with inventory and protocol, then schema, queue, results and pilot. Report exact commits, tests, blockers and next action after each slice; merge only verified changes under normal repository rules. Do not claim completion until the documented gates are met. Do not begin LR5 or executable rules simply to increase counts.
