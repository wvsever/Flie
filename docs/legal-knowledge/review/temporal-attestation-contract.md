# LR7 temporal attestation contract — first increment

ADR 0061, #279, #309. This is a staged, fail-closed implementation, not a second legal timeline engine.

The independent semantic assessment and its linked review remain immutable. A temporal sidecar is content-addressed using the existing canonical digest convention: `ta-<sha256>`. It binds the original assessment and result, a distinct qualifying reviewer result, exact proposition/dependency digests, dimension digests, and exact authoritative indexed passages (including empty publisher version IDs). Legal epochs use half-open boundaries; verification freshness is separately bounded by an inclusive verified-through date no later than independent verification. An open legal end is not open-ended verification. Unresolved conditions and conflicts do not grant eligibility. The existing interval projection is reused.

The history guard forbids modification or deletion. The unified quality report validates sidecars and reports explicit per-attestation blockers. No sidecar is yet usable: a linked reviewer result by itself does not prove that the reviewer authored and submitted the exact temporal payload. Do not publish real sidecars until the fenced submission and publication protocol binds that payload. This increment does not change current assessment validity, legal acceptance, finding resolution, readiness, or retrieval.

## Remaining acceptance work

- Extend existing exclusive REVIEWER claims, submission and publication synchronization to stage and bind the actual immutable temporal payload; ensure idempotent retries and no overlap with active reviews.
- Integrate eligible attestations into the shared predicate and dimension projection only after the actual payload/claim binding is validated; preserve historical projection dates, conflicts, source and dependency checks and legal conditions.
- Add explicit legal event chains and structured applicability binding; report per-dimension reuse, conflict reconciliation and LR7-C/D impact. Expand regression tests and run a real independent pilot.
- No corpus verification, legal dates, independent attestations or cross-date restoration are claimed by this increment.

Baseline: quality pipeline 49756122578 at 490691560c26 (7,991 propositions, 1,188 rejected, 178 valid assessments, 10 currently valid, zero cross-date, 168 each coverage/verification unknown). Claims revision 408 inspected; no claims acquired. PR #533 remains independent targeted reassessment work.
