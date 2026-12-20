# LR7 temporal attestation contract — first increment

ADR 0061, #279, #309. This is a staged, fail-closed implementation, not a second legal timeline engine.

The independent semantic assessment and its linked review remain immutable. A temporal sidecar is content-addressed using the existing canonical digest convention: `ta-<sha256>`. It binds the original assessment and result, a distinct qualifying reviewer result, exact proposition/dependency digests, dimension digests, and exact authoritative indexed passages (including empty publisher version IDs). Legal epochs use half-open boundaries; verification freshness is separately bounded by an inclusive verified-through date no later than independent verification. An open legal end is not open-ended verification. Unresolved conditions and conflicts do not grant eligibility. The existing interval projection is reused.

The history guard forbids modification or deletion. The unified quality report validates sidecars and reports explicit per-attestation blockers. No sidecar is yet usable: a linked reviewer result by itself does not prove that the reviewer authored and submitted the exact temporal payload. Only the fenced submission and publication protocol described below may stage real sidecars. Do not treat their presence as projection eligibility. This increment does not change current assessment validity, legal acceptance, finding resolution, readiness, or retrieval.

## Remaining acceptance work

- Extend existing exclusive REVIEWER claims, submission and publication synchronization to stage and bind the actual immutable temporal payload; ensure idempotent retries and no overlap with active reviews.
- Integrate eligible attestations into the shared predicate and dimension projection only after the actual payload/claim binding is validated; preserve historical projection dates, conflicts, source and dependency checks and legal conditions.
- Add explicit legal event chains and structured applicability binding; report per-dimension reuse, conflict reconciliation and LR7-C/D impact. Expand regression tests and run a real independent pilot.
- No corpus verification, legal dates, independent attestations or cross-date restoration are claimed by this increment.

Baseline: quality pipeline 49756122578 at 490691560c26 (7,991 propositions, 1,188 rejected, 178 valid assessments, 10 currently valid, zero cross-date, 168 each coverage/verification unknown). Claims revision 408 inspected; no claims acquired. PR #533 remains independent targeted reassessment work.

## Fenced submission and publication (second increment)

- `temporal.define {assessmentIds}` pins one fresh non-temporal assessment binding per proposition, up to ten, against the current date and repository snapshot. Use `quality.report` to select historical assessments. The original reviewer cannot acquire the package.
- Use `claims.claim` with that response's package and REVIEWER role. Temporal leases are exclusive against all overlapping live claims. Ordinary semantic submission cannot use a temporal claim.
- `submit.temporal {packageId, fence, attestations}` validates the complete set of pinned assessments, exact reviewer identity, independent already-published review result, indexed source and dependency bindings, and the live fence before and after validation. The accepted response binds the exact staged sidecar byte digest, session, package and fence. Duplicate payload identity collides in the existing write-once response store.
- Use normal `publish.prepare` with the accepted submission request ID. The executor revalidates the original semantic bindings and temporal evidence against the latest main and publishes only the staged payloads, with no new semantic review results. `publish.sync` checks that every temporal payload exactly matches its accepted submission and publication marker, and revalidates the current evidence and digests. Normal atomic publication recovery remains in effect.
- A linked independent reviewer result must already be published by the submitting reviewer; there is no separate temporal-only review result protocol yet. This intentionally does not generate PASS or new semantic review records. Projection use remains fail-closed until publication provenance is consumable from the pinned corpus and selective projection/conflict handling is implemented.

The source registry reader now preserves its actual verification status instead of dropping it; missing status remains missing, never inferred.


## Deterministic temporal review preparation

`temporal.define` also emits a read-only `temporal-review.json` response artifact.
The response includes its canonical manifest digest, assessment count and
preparation blocker count. The manifest binds the existing package and base
commit, requested date, registry digest, historical assessment and original
review hashes, exact dimension and dependency digests, declared validity fields,
original findings, reviewed/unread sources and indexed passage candidates.

Passage candidates identify the exact per-source index file and row hash,
source hash, authority, verification status and publisher version (including
the explicit empty version). Missing or inconsistent bindings are reported,
not synthesized. The original evidence and any declared dates are leads,
not independently verified legal events. The manifest is not exhaustive
amendment discovery or proof of continuous legal force.

A reviewer must independently investigate publication, commencement,
application, amendment, repeal, transitional conditions and continuity of each
bound dimension, obtain missing authoritative evidence and use the existing
exclusive REVIEWER claim and fenced submission protocol. The preparation
artifact never contains an authored attestation, grants approval, resolves
findings or changes eligibility. No claim is created by preparation; claim
revalidation does not regenerate the artifact. Re-run temporal.define against
current main if the evidence or assessment changes.

The existing maximum of ten assessments and one assessment per proposition
remains unchanged. The manifest is a response artifact, not a published corpus
record; identical inputs produce the same canonical manifest digest. Hosted
regression checks cover deterministic preparation and missing passage
diagnostics alongside the existing fenced submission and publication test.


### Optional archived temporal source leads

Supply `sourceLeadLimit` (1–10) to `temporal.define` to additionally generate
`temporal-source-leads.json`. This is opt-in to avoid making routine package
preparation and exclusive claim revalidation expensive. The existing source
dependency scanner verifies archive bytes and reuses digest-bound extraction
caches. It scans at most the specified number of verified, bound legislative
or collective-agreement sources in stable source-ID order, including leads
associated with the selected propositions and their bound dependencies.

The artifact is tied to the exact review manifest digest, base commit,
assessment date and scanned source digests. It retains literal evidence,
source/passage identities, unresolved target diagnostics and temporal or
applicability cues, including commencement, application, amendments, repeal,
replacement, transitional provisions and implementing instruments. Dates
mentioned in clauses are candidate dates only. Cache counters are excluded
from the canonical lead digest. Sources outside scanner scope, unavailable,
unverified or deferred by the limit are explicitly listed.

The scan covers only sources already bound to the review package. It does
not establish coverage of incoming amendments from other instruments or
unarchived legislation; the reviewer must investigate these independently.
No absence of a cue establishes legal continuity. No claims, attestations,
semantic approvals or validity projection changes are made.

### Compact discovery of historical assessments

For independent temporal restoration, call `quality.report` with
`{"asOf":"YYYY-MM-DD","temporalCandidatesOnly":true}`. Evidence validation is
mandatory. This optional mode computes the existing quality projection but
serializes only `temporal-review-candidates.json`, not the full projection.
Ordinary quality-report requests are unchanged.

The compact response groups exact historical same-digest assessment IDs by
proposition, ordered P0, P1, P2, P3, UNKNOWN and then by source IDs.
Only validated evidence/graph records with coverage or verification unknown
as their sole stale reasons are included. Other reasons (including actual
transitions, inconsistent projection data, changed policy or digest) are
excluded and counted. Multiple historical candidates remain visible; choose
at most one per proposition and up to ten per `temporal.define` request.
Source IDs are grouping leads, not proof of shared applicability.

This is diagnostic discovery, not eligibility or a claim. Reconcile open PRs
and live claims separately, ensure independent reviewer identity, obtain the
exclusive claim, and independently verify authoritative evidence. No
projection or legal validity rule, review requirement, approval, finding
closure, or retrieval mode is changed.
