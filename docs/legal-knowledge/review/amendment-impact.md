# Amendment impact diagnostics

Compare two clean, pinned repository worktrees using the current implementation:

```sh
PYTHONPATH=scripts python3 -m legalfactory.amendment_impact \
  --before /path/to/baseline --after /path/to/current \
  --as-of 2026-12-19 --output /tmp/amendment-impact.json
```

The report covers structurally validated assessments in the baseline quality projection, not newly created assessments after that baseline. It compares registered source snapshots, exact archive/index bindings and entire indexed article groups, checks proposition and transitive dependency digests, and propagates possible impacts through recorded legislative references in both snapshots. New or removed amendment references are candidates, including ambiguous instrument identities. Unscoped failed scans of changed sources are uncertainty, not absence.

- `BOUND_PROVISION_CHANGED`: at least one exactly located bound article has a different indexed content/version fingerprint.
- `IMPACT_UNCERTAIN`: changed sources, incomplete evidence, missing locators, changed proposition/dependency digests or candidate legislative relationships prevent a reliable no-impact conclusion.
- `UNCHANGED_BOUND_INPUTS`: no impact was detected in the recorded comparison scope. This is not a legal finding of unchanged applicability.

The report records original assessment IDs, exact source and article fingerprints, candidate edge IDs and distinct assessment/proposition counts. The source-drift denominator and detected provision-change numerator quantify selective diagnostic coverage; neither is a count of restored assessments. Even identical article text does not establish semantic equivalence across changes to definitions, exceptions, implementation, transitional law or unrecorded dependencies. All existing quality invalidation gates remain in force; this report cannot authorize reuse, close findings, grant acceptance or change retrieval. Independent review remains mandatory for legal continuity. The full scans use the existing extraction cache; results do not depend on cache-hit counters.
