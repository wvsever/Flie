# Incremental evidence validation

The existing Factory evidence-pass cache and the required CI archive validator use the same
content-addressed identity of the complete proposition, actual archived source bytes, full cited
source metadata, indexed passage rows, regulatory topic set, report existence, validator/extractor
code and runtime. PDF dependencies include the pdftotext version. Each cited source is hashed once
per validation context. Unknown inputs or missing archives cannot produce a cache hit. The review-date
constraint is rechecked on every lookup; a later calendar date alone does not invalidate an identical
pass. The CLI recalculates version-status reports on every run. Only successful validations are cached.

The CI cache is opt-in through `legal-review.py check --validation-cache PATH`; the workflow saves it
only after successful validation on main. The Factory continues to use its existing pass-cache
location and LR7 projection cache. The old incomplete evidence keys no longer match. Cache entries
are optimization data, not legal decisions. Missing, unreadable or outdated cache data costs time,
not validation coverage. The cache is trusted local build data, never an externally submitted verdict.

Corpus-wide graph, history, review-result, quality-assessment, temporal validity, legal applicability
and archive/index checks remain mandatory. A pass for unchanged evidence does not establish
legal correctness, dependency closure or readiness. The graph and date-dependent projections are
not skipped or cached here. Measure hit rates and wall time before expanding incremental processing.
