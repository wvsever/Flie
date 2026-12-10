# Review factory tooling

[Back to review index](README.md) · [Orchestration plan](orchestration.md) · [Protocol](review-protocol.md)

Python 3 standard library only, in `scripts/legalfactory/` with the command line `scripts/legal-factory.py`. No model calls, no network, no secrets. `queue`, `validate` and `metrics` only read the corpus; `record` writes propositions and one report and nothing else. CI runs the synthetic-fixture tests (`python3 scripts/test-legal-factory.py`); the corpus-wide commands are run by hand.

## Commands

| Command | Effect |
|---|---|
| `queue [--scope S] [--size 20] [--max-size 25] [--output F]` | Build review packages. Scope is `all` or a comma list of priorities (`P0`..`UNKNOWN`) and register IDs. |
| `queue --check F` | Rebuild with the parameters and base commit stored in F and require a byte-identical file. |
| `claim --queue F --package ID --session S --role IMPROVER or REVIEWER [--ttl 3600] [--base-commit C]` | Take a lease. |
| `heartbeat --package ID --session S [--ttl N]`, `release ... [--reason R]`, `expire` | Extend, give up or requeue expired leases. |
| `complete --package ID --session S [--blocked ID...]` | Finish a claim. Re-reads the corpus and exits 2 with STALE, recording the state, if any member digest changed. |
| `validate [--results DIR] [--package F]` | Validate result files and their names; with `--package` reconcile against a queue or package file. Exit 1 on any problem. |
| `metrics [--output DIR] [--as-of DATE]` | Write `metrics.json` and `metrics.md`. |
| `record --results docs/legal-knowledge/review/results [--ids ID...] [--report docs/legal-knowledge/research-results/NAME.md] [--dry-run]` | Transcribe factory results into the formal fields. Writes `review` only for a factory-ready proposition whose review is missing or stale and whose passing session states "Applicability checked: yes" (FINAL_REVIEW first, then latest; never a session that wrote the digest), and adds a `secondOpinions` entry (verdict OK, bound to the digest, session and result file) for every other clean PASS on the current digest. Needs `--report` when it adds a second opinion: one section per session, heading = session ID. A 1.1.0 file is migrated first. Only those fields change; existing second opinions are kept. Everything is validated with `legal-review.py` rules before any write, and any failure aborts the run. Prints a JSON summary (written, already recorded, ready but not recorded with reason, not ready). |
| `impact ID...` | Records affected, directly or transitively, through the graph (needs `graph.py`). |

Pilot report (`scripts/legal-pilot.py`, logic in `legalfactory/reconcile.py`, tests `scripts/test-legal-pilot.py`): `reconcile --manifest docs/legal-knowledge/review/pilot/manifest.json --results docs/legal-knowledge/review/results [--output F.json] [--markdown F.md]` reads the corpus and results and writes nothing else. For each of the 100 frozen IDs, in manifest order, it reports stratum, package, frozen and current digest, lifecycle with transitive successors (readiness of each successor instead of the original's), formal status, initial, improvement and final dispositions by family, readiness at the current digest and one outcome (READY, NOT_READY_OPEN_FINDING, NOT_READY_PENDING_REVIEW, BLOCKED, REPLACED_ALL_SUCCESSORS_READY, REPLACED_SOME_SUCCESSORS_NOT_READY, UNCHANGED_REJECTED, plus HISTORICAL_NO_SUCCESSOR) with a reason. It also lists records reviewed outside the manifest and the aggregates (outcomes, agreement, findings by phase, open material findings, lifecycle and correction counts, unread sources, self-reported effort, blocked entries). The output is deterministic and has no timestamp; unavailable data is `null` or `unknown`.

Claim commands take `--ledger` (default `docs/legal-knowledge/review/claims.json`, not committed) and `--base-revision N` for compare-and-set. A conflict exits 3.

## Contracts

- **Package ID** `lp-` plus 24 hex of SHA-256 over compact sorted-key JSON of protocol version, scope and sorted (ID, digest) pairs; the same form as the pilot (`pilot.package_id`). **Work ID** `lw-` plus 24 hex over scope and sorted IDs only, so a source refresh gives a new package under the same work.
- **Order**: stale or source-changed P0, unreviewed P0, other P0, then P1, P2, P3, UNKNOWN; inside a group by register ID, primary source ID, then ID. Records joined by relationships stay together (up to the maximum); a larger group is split and the links between packages are listed. Factory-ready and non-ACTIVE records are left out. Package contents shift when records enter or leave the queue.
- **Ledger**: JSON with an integer `revision`; every operation is compare-and-set under a file lock with an atomic replace. An IMPROVER claim is exclusive per proposition, REVIEWER claims overlap. Leases expire and are requeued under the lock, so a newer heartbeat is never overwritten. Each claim records its transitions (actor, time, base commit, reason) and attempt number.
- **Results**: file name `<packageId>-<phase>-<sessionId>.json`; validated with `protocol.validate_result`, readiness with `protocol.readiness`. A proposition recorded twice for one phase by one session of a package is reported.
- **Metrics**: counts by priority, register ID, authority and lifecycle (topic and authority groups overlap). Review coverage counts a split original only when it and every successor are covered. Graph integrity, duplicate candidates and effort read `unknown` when not available.
