# LR7-E retrieval modes and LR7-F read-only operations

Status: LR7-E implemented on 14 December 2026; LR7-F's read-only operations implemented. Publishing assessment sidecars through the remote interface is still planned. [Contract](quality-dimensions.md#agent-retrieval-and-metrics) · [ADR 0061](../../adr/0061-belgian-legal-knowledge-quality.md) · [Remote execution](remote-execution.md).

## What it does

`scripts/legalfactory/retrieval.py` builds one compact row per proposition from the LR7-B projection (`quality.build`) for an explicit query date. A row holds the ID, title, actor, action, jurisdiction, authority type, the authority of each cited source, priority, register IDs, formal status, lifecycle and successors, review status, existing-gate readiness, evidence and graph validation, the projected dimensions and per-domain relevance, assessment conflicts, negative assessment values, evidence-backed dates, relationships, and pointers to the original JSON and the cited passages. It copies no source text. Rows are built on demand and not committed.

Each row gets a retrieval mode for the query's domain and as-of date:

| Mode | When | Use |
|---|---|---|
| ACTIONABLE | Active, factory-ready under the existing gate with evidence validated, in force at the as-of date, no negative or disputed assessment, relevance to the domain direct, conditional or not yet assessed | Research input; applicability to the user's scenario must still be confirmed |
| CONTEXTUAL | The same checks pass, but relevance to the domain is indirect or contextual, or the record applies only after the as-of date | Context, not a duty of the user |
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

Tests: `scripts/test-legal-retrieval.py` (12 synthetic tests: each restricted case stays out of the default modes, contextual, historical and excluded labels, the as-of date, filters, determinism, navigation, the remote operations' parameter checks and read-only lane). It runs in required CI; the LR7 pipeline also computes the mode counts twice at the commit date and compares them.
