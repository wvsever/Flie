# Deterministic restoration of existing LR7 assessments

This increment is a **read-only projection** of immutable assessments, not a new
semantic review, a finding resolution, or a new publication protocol. It uses
the independent temporal sidecar validation and existing fenced submission
store. It is complementary to #807 (interval projection), #820 (recovery
discovery), #825 (boundary evidence validation), #833 (exact source and policy
content bindings and hardened publication), and #834 (dependency impact).

## Admission

Only the evidence-validating remote `quality.report` executor supplies the
trusted provenance provider. It rechecks the accepted `submit.temporal`
response, the staged byte digest, reviewer identity, positive fence, publication
marker and successful `publish.prepare` receipt for the exact path on the
pinned main checkout. If a newer receipt lists submission request IDs, the
submission must also occur in that list. A staged but unpublished sidecar,
hand-added sidecar, offline checkout, failed receipt or legacy recovery receipt
without sufficient check evidence is not sufficient. No request parameter can
supply this proof.

The historical assessment must already be structurally valid with exact current
proposition, source, result, dependency and policy bindings. Only
`TEMPORAL_COVERAGE_UNKNOWN` and `TEMPORAL_VERIFICATION_UNKNOWN` may be removed.
A crossed known date, uncertain epoch evidence, unresolved transition, changed
digest or mixed structural blocker remains stale.

In addition to the complete sidecar validation, restoration requires:

- Every original dimension and product-relevance dimension is bound, including
  UNKNOWN and negative dimensions. The original findings and original review
  result remain intact. No partial-review union or latest-writer wins.
- Every proposition and transitively bound dependency is covered by one
  independently evidenced half-open epoch containing both the original and
  requested applicability date. Graph and evidence validation must pass for
  all bound records. Epoch evidence must connect to an exact source of the
  individual bound record; the independent result must bind the full dependency
  digest inventory and all original source digests.
- The explicit `sourceDigests` and `policySha256` fields introduced by #833
  must match the independent result, original assessment and current verified
  source/policy snapshot. Legacy sidecars lacking them remain diagnostic;
  until #833 merges, no real sidecar is eligible for this stricter path.
- For deterministic applicability scope matching, the reviewer sets
  `applicabilityScope` to the exact value returned by
  `legalfactory.temporal_restoration.scope_binding(original_assessment)`.
  This hashes the original reviewed scopes, structured scenarios (actors,
  jurisdiction, facts) and canonical IDs for all bound dimensions. The reviewer
  must independently confirm that precise scope before submitting; the hash
  itself is not evidence or approval. Unknown jurisdiction and mismatched
  assessed jurisdiction are blocked.
- Independent verification must not contain unresolved material temporal,
  authority, evidence, applicability or dependency findings. Conflicting
  authenticated attestations or incomplete competing attestations fail closed;
  differing current epoch payloads are conservatively contested, even if a
  future reconciliation could establish equivalence.

The derived reuse interval is truncated by the earliest known future legal
boundary and the day after the inclusive independently verified-through date.
No extrapolation beyond that date is allowed.

## Reporting and limits

The projection exposes `restoredTemporalAssessments` and
`restoredTemporalPropositions`, with sorted distinct IDs in
`temporalAttestations`. Duplicate equivalent sidecars do not increase counts.
Each restored entry retains its original content-addressed ID, result,
dimensions, finding references and reviewer, and adds only derived temporal
projection metadata referencing the authenticated sidecars.

The offline quality CLI, retrieval, ordinary acceptance and other callers
without trusted executor provenance retain their prior fail-closed behavior.
This deliberately does not enable actionable retrieval or LR7-D acceptance by
virtue of restoration alone. Subsequent integration of provenance across those
consumers requires an independently reviewed durable proof contract.

Regression fixtures use synthetic dates and evidence; they are not legal
attestations. No real corpus restoration is claimed until an evidence-validated
remote report on the merged implementation and a real independently published
sidecar measures a positive result. The previously reported baseline from
#825 is 1,682 structurally valid/stale assessments and zero current, not a
post-change measurement.
