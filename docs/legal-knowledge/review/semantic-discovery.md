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
