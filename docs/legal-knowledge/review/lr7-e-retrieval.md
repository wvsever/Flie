# LR7-E retrieval modes and LR7-F read-only operations

Status: LR7-E implemented on 14 December 2026; LR7-F implemented: the read-only operations, and LR7 assessments submitted with a review through `submit.result` and published with it by `publish.prepare`. [Contract](quality-dimensions.md#agent-retrieval-and-metrics) · [ADR 0061](../../adr/0061-belgian-legal-knowledge-quality.md) · [Remote execution](remote-execution.md).

## What it does

`scripts/legalfactory/retrieval.py` builds one compact row per proposition from the LR7-B projection (`quality.build`) for an explicit query date. A row holds the ID, title, actor, action, jurisdiction, authority type, the authority of each cited source, priority, register IDs, formal status, lifecycle and successors, review status, existing-gate readiness, evidence and graph validation, the projected dimensions and per-domain relevance, assessment conflicts, negative assessment values, evidence-backed dates, relationships, and pointers to the original JSON and the cited passages. It copies no source text. Rows are built on demand and not committed.

Each row gets a retrieval mode for the query's domain and as-of date:

| Mode | When | Use |
|---|---|---|
| ACTIONABLE | Active, factory-ready under the existing gate with evidence validated, in force at the as-of date, no negative or disputed assessment, relevance to the domain assessed direct or conditional, independently verified applicability with a recorded actor, jurisdiction and facts | Research input limited to recorded scope; applicability to the user's scenario must still be confirmed |
| CONTEXTUAL | The same checks pass, but relevance to the domain is indirect, contextual or unknown, applicability is unknown/partial/not applicable to the assessed scenario or the recorded scope is missing, or the record applies only after the as-of date | Context, not a duty of the user |
| HISTORICAL | Verified content that no longer applies: historical lifecycle, or a repeal, end date or annulment on or before the as-of date | Past periods; successors are listed |
| RESTRICTED | Everything else: REJECTED, split, merged or superseded, not factory-ready, evidence not validated, stale, failed or in review, an incorrect, partially correct, incomplete, compound or duplicate assessment, an assessment conflict, or legal force unknown | Reviewer-only or diagnostic; never an affirmative answer |
| EXCLUDED | Verified content assessed as irrelevant to the domain | Kept for other domains |

A query returns ACTIONABLE, CONTEXTUAL and HISTORICAL rows unless RESTRICTED or EXCLUDED is asked for by name. REJECTED stays RESTRICTED, also when it is assessed as irrelevant. Legal force comes from an assessment for the as-of date when one states it; otherwise it is derived from evidence-backed `legalValidity` dates only (`applicationUntil` is exclusive), never from publisher dates. Without evidence validation no record is factory-ready, so nothing is ACTIONABLE or HISTORICAL. No mode certifies compliance or permits an executable rule ([ADR 0025](../../adr/0025-compliance-engine.md)); search order never implies applicability.

## Commands

```bash
python3 scripts/legal-factory.py retrieve --as-of 2026-12-14 --text "presence" --actor employer
```

```bash
python3 scripts/legal-factory.py retrieve --as-of 2026-12-14 --counts
```

```bash
python3 scripts/legal-factory.py retrieve --as-of 2026-12-14 --navigate lk-...
```

Other filters: `--domain`, `--mode`, `--authority`, `--jurisdiction`, `--priority`, `--register`, `--source`, `--where correctness=CORRECT construction=DIRECT`, `--id`, `--limit`, `--full`. The evidence check is cached in `.cache/legal-quality/` (about a minute cold, a few seconds warm).

The remote interface answers the same queries in the read-only lane: `retrieval.query` and `quality.report` ([parameters](remote-execution.md)). Both only read main.

## Results on 14 December 2026

Main `8d4bf7ceb477def10f9fd0f92bc538183344b9a5`, as of 14 December 2026, construction, evidence validated, 7,242 propositions; two runs were byte-identical.

| Mode | Count |
|---|---:|
| ACTIONABLE | 23 |
| CONTEXTUAL | 1 |
| HISTORICAL | 3 |
| RESTRICTED | 7,215 |
| EXCLUDED | 0 |

First restriction reason: not factory-ready 3,656; legal force unknown 2,149 (factory-ready records without evidence-backed dates); formal status REJECTED 1,187; split 139; stale 55; historical without a passed review 18; superseded 8; merged 2; failed 1. Most factory-ready records are restricted only because their dates are not yet recorded in `legalValidity`; recording them is remediation work, not a change to these modes. With `--skip-evidence-validation` all 7,242 records are RESTRICTED.

Tests: `scripts/test-legal-retrieval.py` (12 synthetic tests: each restricted case stays out of the default modes, contextual, historical and excluded labels, candidate domains, the as-of date, filters, determinism, navigation, the remote operations' parameter checks and read-only lane). It runs in required CI; the LR7 pipeline also computes the mode counts twice at the commit date and compares them.

## Scenario spot checks on 14 December 2026

A small test of the modes against the real corpus, not an LR7-G audit: no sample size or defect rate is claimed.

| Query | Result |
|---|---|
| Construction, "presence", as of 14 December 2026 | Act of 8 December 2013 arts. 31ter and 31sexies and the EUR 500,000 threshold record ACTIONABLE; the 2021–2025 guidance record HISTORICAL (expired) |
| The same as of 1 February 2027 | All four HISTORICAL: the evidence-backed end date (`applicationUntil` 1 January 2027, exclusive) has passed |
| The same as of 1 June 2013 | The three duties CONTEXTUAL (FUTURE: they apply from 1 April 2014) |
| The same, RESTRICTED asked by name | Bill texts and records without evidence-backed dates restricted for unknown legal force; a historical text without a passed review restricted |
| Cleaning, "presence" | Before the fix: the construction-site duties were ACTIONABLE for a cleaning company because nobody had assessed their relevance to cleaning. Now CONTEXTUAL: in a candidate domain an unassessed relevance is context only |
| Every record with an LR7 assessment (20) | All RESTRICTED; none with a negative assessment appears in any other mode |

The threshold record names a conflict in its title (legal default 31 December 2026; RSZ guidance 31 March 2027). Retrieval follows the evidence-backed legal date and shows the title; settling such a conflict stays with the company ([conflict rule](../../decisions-details.md#d-047877e9-2593-41f5-8123-bc55b8264a28)).


## Restriction diagnostics (independent programme audit, 16 December 2026)

The existing local counts and remote `retrieval.query` summary retain `restrictedFirstReason` for compatibility. First-reason counts are mutually exclusive presentation categories, not a complete blocker inventory: lifecycle restrictions can mask formal rejection, and review or evidence failures can mask unknown legal force. The additive `restrictionDiagnostics` reports overlapping observed conditions on restricted records, per-priority mode/condition counts, existing Factory gate-ready counts by mode, formal rejection count regardless of first reason, restricted gate-ready records with unknown legal force, and unknown relevance/applicability among actionable rows. These are diagnostic facts, not independently sufficient causes, legal defect counts or dispatch eligibility. No mode, policy, legal proposition or claim is modified.

[Main pipeline 49816109261](https://github.com/wvsever/Flie/actions/runs/49816109261) at `4e1a5799d072c5b9ad2c077d17ef8f287b41e1c9` reported 8,177 propositions, 83 ACTIONABLE, 1 CONTEXTUAL, 3 HISTORICAL and 8,090 RESTRICTED. The first reason was unknown legal force for 3,672, not factory-ready for 2,462, and formal rejection for 1,187; the inventory contains 1,188 formal rejections. These first-reason counts understate co-occurring conditions. Current LR7 coverage is 20/96 pinned P0/P1 IDs, none complete across every dimension; zero explicit finding closure attestations. Do not equate retrieval mode or existing gate readiness with LR7 acceptance. The new metrics can be used to prioritize independent legal-force, review and relevance verification after checking current evidence and active claims.


## Independent LR7-E retrieval correctness audit (19 December 2026)

Evidence-validated [main run 50475872295](https://github.com/wvsever/Flie/actions/runs/50475872295), reconciliation artifact 17304718993, projection base `593c1a2157b5bd278aa2e423653ee62005c3ff3d`, policy 2.1.0: 8,502 propositions, 112 ACTIONABLE (P0 23, P1 60, P2 29), 11 CONTEXTUAL, 3 HISTORICAL, 8,376 RESTRICTED, zero EXCLUDED. All 112 ACTIONABLE had both UNKNOWN applicability and UNKNOWN construction relevance. Archive CRC and counts were independently checked; the artifact contains aggregate counts, not the exact actionable IDs. The separate quality baseline artifact 17304923139 was not evidence validated and cannot identify the ready cohort.

Root cause: prior mode admitted unassessed relevance for committed domains and did not check applicability. Existing readiness is independent of the current LR7 projection; expired or absent assessments do not establish positive scope. Under retrieval version 1.1.0 such otherwise-ready in-force records are contextual only; explicit unknown legal force remains restricted before relevance filtering, non-PASS graph validation is restricted, a positive force assessment cannot override a recorded end or entry boundary, and future application is contextual even if force has commenced. Scenario facts are exposed as the recorded assessment scope, not as verified facts about a query or the user. No rejected records are released; no historical proposition or assessment is rewritten, no Factory policy/readiness decision changes, and no legal defect or acceptance is inferred from unknown scope.

The additive `contextualActionableScopeWithheld` diagnostic reports the distinct affected population, overlapping gap counts, priority breakdown and up to 250 sorted ID/digest records with explicit truncation. These are review discovery candidates, not legal findings or claims. Compare the same evidence-validated corpus/date/domain before attributing changes to this patch. On the pinned aggregate baseline, all 112 previously actionable rows would fail the new scope predicate (not a measured post-change corpus run). The archived aggregate does not allow proposition-level legal re-verification. Exact-head CI and evidence-validated counts are required to verify the post-change population. Local full checkout is unavailable (GitHub DNS failure).

The earlier 14 and 16 December results above are historical observations under the previous retrieval version, not expectations for 1.1.0.
