# Construction disputes — progress dashboard

Updated by hand at each DSP change; counts are taken from the repository, never estimated. [Research queue](README.md) · [Source register](sources.md) · [Jurisprudence proposal](jurisprudence.md) · [Scenarios](scenarios.md) · [Product proposal](../../construction-disputes.md).

As of 10 December 2026, branches `dsp/r1-l02-judicial-measures` and `dsp/r3-benchmark`.

## Sources (DSP-R1)

| Measure | Value | Note |
|---|---|---|
| Source groups identified for disputes | 24 | 15 saved and 9 missing rows in the [source register](sources.md); a row may group several source IDs |
| Sources acquired in the DSP workstream | 0 | Justel unreachable from the session; blocker recorded |
| Missing | 9 | Book 3 and its Act, old Civil Code arts. 2011 to 2283, Judicial Code Parts I, III, VI, VII, reconciliation guidance, municipal rules (case input) |
| Saved but out of date for some articles | 4 | Books 5 and 8, Breyne Act (Act of 22 July 2026); Book 6 not consolidated |
| Applicable-version checks done | 2 | Judicial Code Parts IV and V copies (annotations to 1 September 2026) |

## Legal research (DSP-L01 to DSP-L12)

| Task | State | Propositions | Reviewed |
|---|---|---|---|
| DSP-L01 property and nuisance | Blocked: Book 3 not saved | 0 | 0 |
| DSP-L02 procedure and enforcement | First batch written and reviewed | 12 | 12 (RESEARCH_REVIEWED) |
| DSP-L03 to DSP-L12 | Not started | 0 | 0 |

Propositions authored: 12. Independently reviewed: 12 (two blind Opus initial reviews each, and two or four Opus final reviews for the ten that were corrected; [sessions](../research-results/dsp-l02-review-2026-12-10.md)). Material defects found by review: 4 MAJOR (3 in the initial reviews, 1 introduced by the first correction and caught in final review), all resolved; 1 MINOR open (split of art. 1385quinquies). Review cost: 857,929 tokens over 6 reviewer runs ([run log](../review/runs/dsp-2026-12-10.jsonl)); improvement runs not measured. Evidence completeness: every claim cites an exact quotation (checked by `legal-review.py check`). Semantic relationships added: 0. Unresolved legal contradictions recorded: 0. Unread texts named in the propositions: Judicial Code Parts I and III, art. 1414, the 2015 transition for art. 1397, Benelux case law on penalty payments.

## Jurisprudence (Phase 3)

Relevant decisions identified: 0. Researched: 0. Proposal written: [jurisprudence](jurisprudence.md).

## Simulations (DSP-R3)

Scenarios specified: 18, with 10 variants: 28 cases, 13 critical. Implemented as executable fixtures: 28 ([benchmark](benchmark/README.md)). Reference analyses: 1 (DSP-S02, hand-written, passes). Model outputs graded: 0, so pass rate, unsupported conclusions and false authorisations are not measured yet.

## Product (DSP-P1 to DSP-P5)

Functional tickets completed: 0. Test coverage: not applicable yet.

## Open blockers

1. No access to `www.ejustice.just.fgov.be` from the agent session, and GitHub Actions artifacts cannot be downloaded from it. Needs the host allowed, or texts saved by the owner in a browser.
2. Numacs of Judicial Code Parts I, III, VI and VII and of old Civil Code arts. 2011 to 2283 not confirmed.
