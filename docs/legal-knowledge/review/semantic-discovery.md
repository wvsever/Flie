# Corpus-wide semantic candidate discovery

This read-only LR7 diagnostic supplements (does not replace) the existing
`legal-factory.py duplicates` passage-local report. It scans every proposition
in a clean pinned checkout, including rejected, historical and inactive records.
It does not create review results, claims, dispositions, canonical IDs, findings
or retrieval permissions. No model calls, network or paid dependencies.

Run from the repository root:

```sh
python3 scripts/test-legal-lr7-semantic-discovery.py
PYTHONPATH=scripts python3 -m legalfactory.semantic_discovery --output /tmp/flie-semantic-discovery
```

Choose a new directory outside the repository. The LR7 quality pipeline publishes
a separate artifact and compares repeated outputs on comprehensive runs.

## Candidate signals and limitations

- Corpus-wide action and title/action Unicode case-folded token sets, with a
  fixed stopword list retaining negation and quantities. A globally ordered
  prefix filter screens every pair meeting Jaccard 7/20 in either channel;
  it has no arbitrary oversized-bucket cutoff. Shared source passages also
  screen pairs and retain those with action Jaccard at least 1/5.
- Same structured role/fact identifiers (including nested expressions) and
  explicit CONFLICTS_WITH relationships provide additional screening channels.
  Opposed obligation/prohibition kinds with similar text and conservative
  disjoint direct CONSEQUENCE predicates are contradiction *candidates*.
  Nested logical expressions are not flattened into asserted consequences.
  Units, operators and exact decimals matter; different scopes may explain
  every apparent contradiction.
- Exact normalized action, matching kind, actor and jurisdiction, and no
  recorded scope differences suggest potential duplicates. Other similar
  records suggest overlap. Missing scope information remains UNKNOWN;
  comparison of recorded scope fields is not a legal applicability judgment.
  Identical wording does not establish duplicate legal meaning.
- Each candidate group contains exactly two members, not a transitive
  equivalence class. Existing relationship edges are retained, and historical
  or different actor, condition, exception, timing, quantity, jurisdiction,
  applicability, legal validity and lifecycle values are surfaced. Reviewers
  must read authoritative passages and verify actual scope, dates, source
  hierarchy, amendments, exceptions and dependencies independently.

No embeddings, translation, synonym expansion, legal entailment, or full
logical satisfiability is claimed. Paraphrases with no shared tokens, passages
or fact IDs can be missed. Candidate screening coverage is not measured
semantic recall or legal accuracy. High-frequency buckets can be quadratic;
no pairs are silently discarded and groups are streamed rather than accumulated.
Tune only after measuring actual corpus runtime and independently reviewed
precision/recall on representative labelled examples.

## Evidence and coverage

- `corpus-manifest.jsonl`: all scanned IDs, paths, canonical proposition
  digests, exact file SHA-256 (also binds review/lifecycle metadata excluded
  from proposition digests), and source/passage/version pointers.
- `candidate-groups.jsonl`: deterministic pair IDs bound to both digests and
  file hashes, screening channels, exact score fractions, structured paths,
  validation states, shared references and recorded scope comparisons.
- `coverage.json`: pinned commit, algorithm version, output hashes, indexed
  records, records with no signals, possible/screened/not-screened pairs,
  channel counts (not disjoint), candidate groups by type and lifecycle.
  Zero candidates does not imply absence of semantic defects.

Use the pinned commit to retrieve the exact member files, reproduce the
report, and compare the current digest and file hash before any independent
review. A changed record requires a new candidate verification. Apply the
existing Factory claims, quality contract and independent review workflow
for any subsequent legal decision. Never merge, delete, modify or promote a
proposition on the basis of this report alone.

## Version 1.1 follow-up

The initial successful run (50473502259) scanned 8,502 records, emitted 6,252
groups (129 potential contradictions, 6,123 overlaps, zero duplicates), and
screened 8,352,168 of 36,137,751 pairs. No structured facts were present.
This is a historical measured baseline, not a current corpus count.

- Exact Jaccard length-ratio filtering partitions postings without dropping
  any qualifying lexical match. Other candidate channels remain independent.
  The new lengthFilteredPostingHits metric counts posting hits, not unique
  pairs or saved CPU seconds. Pair-screening denominators still reconcile;
  a lower screened count can mean a more selective lossless lexical filter.
- Near-action copies (at least four common tokens, Jaccard >= 4/5 and
  character sequence ratio >= 0.85) can be duplicate candidates only with
  the existing kind, actor, jurisdiction and no-recorded-difference checks.
  A separate duplicateReviewCandidate flag retains similar wording even
  where scope differs, unless a contradiction or number/negation contrast
  is present. Structured claims and unresolved references are compared too.
- Same-passage containment retains pairs with at least four shared action
  tokens and at least 4/5 coverage of the shorter token set, even when
  overall Jaccard is low. Exact negation-token contrasts suggest possible
  contradictions; numeric token variation is a review signal only, not a
  legal contradiction. The signals do not resolve double negation,
  modality, equivalent numbers, conditions, units or meaning.
- Candidate rows include token differences and review priority (most
  urgent member, not a legal severity judgment), with counts by priority
  and signal. Output hashes are streamed in bounded memory.
- Version 1.1 remains a deterministic triage algorithm, not a legal
  classifier. Compare only equivalent metrics across version boundaries.

### Version 1.1.1 corpus execution correction

The v1.1 synthetic suite passed (20 tests), but full-corpus Actions run
50488321885 failed because priority is a schema 1.2.0 object, not a string.
Use the existing Factory `priority_of` resolver (explicit level or derived
register priority) for both review routing and manifest evidence. Add realistic
schema-shaped and legacy register-linked fixtures. The gate priority is
unchanged. Suppress near-duplicate suggestions when any number or negation
tokens differ, even if the remaining text also changes; keep those signals
advisory and retain overlap candidates. Cache resolved priority per record,
use constant-time length-bucket membership, reuse action overlap counts and
avoid redundant empty fact/passage intersections. These optimizations do not
alter the candidate inclusion thresholds.
