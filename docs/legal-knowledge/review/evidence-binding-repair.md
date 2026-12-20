# Controlled evidence binding repair

Engineering protocol under [ADR 0061](../../adr/0061-belgian-legal-knowledge-quality.md) and the [quality contract](quality-dimensions.md).

A missing historical review source snapshot or dependency binding can be a
technical migration defect when the immutable assessment and current archive
still identify the exact evidence. Missing evidence, different source hashes,
wrong source associations, conflicting findings, unknown dependencies and
changed proposition or policy digests require fresh legal work. Never infer
historical evidence from current registry metadata alone.

## Preparation and independent verification

On a pinned checkout, the read-only Factory command
`PYTHONPATH=scripts python3 -m legalfactory.evidence_binding_repair --assessment qa-…`
emits a deterministic proposal. It binds the original assessment and review,
exact proposition and dependencies, policy content, source versions, indexed
passage rows and declared evidence hashes. A proposal with evidence blockers
cannot produce an equivalence receipt. A proposal without a technical defect
does not need repair. The current archive hash and exact passage index are
necessary, not sufficient, for legal equivalence.

An independent REVIEWER must acquire an exclusive claim using the existing
Factory protocol, read the original and proposed evidence (including exact
provisions and surrounding context), verify the legal and evidentiary
equivalence, and submit the review through the existing fenced result
publication process. The review item must include every bound passage,
exact dependency digests, the exact source snapshot, and a separate notes
line `Evidence binding repair ebr-<proposal SHA-256>: EQUIVALENT`.
The reviewer must not make this statement if historical evidence cannot be
reconstructed or equivalence remains unknown. Material findings and unread
sources remain blockers. The original reviewer and proposition writers cannot
verify the repair.

After publication, use the same command with `--proposal proposal.json
--verification-result <published result path>`. The validator recomputes
the proposal against the current snapshot, rejects drift and missing or
contradictory review evidence, and emits a content-addressed repair receipt.
Preserve the immutable original assessment and result. A receipt records
an explicit independent attestation, not a legal approval or a finding closure.

## Publication boundary

The original command is read-only. Remote repair proposals and verified receipts
are now retained by the existing immutable Factory response store. Neither operation
changes the temporal projection or automatically restores any historical assessment. A verified receipt is an input to a fresh,
independently reviewed assessment through the existing Factory lifecycle.
The caller must use the existing claim and publication protocol; the receipt
validator alone does not establish that a result was submitted with a valid
fence. The new assessment must satisfy all normal semantic, temporal, retrieval
and history guards. No new retrieval eligibility or automatic finding closure
is introduced.

Remote receipt verification binds the proposal to the accepted fenced review and
its successful publication on pinned main. Main-tree repair sidecars use the guarded publication mechanism below;
no receipt or sidecar authorizes historical assessment reuse. Do not treat this diagnostic
protocol as a replacement for the fenced temporal attestation work.

## Remote workflow

1. Request `repair.prepare` with `assessmentIds` (one to ten). The response contains
   explicit technical candidates, blockers or no-repair-needed dispositions, plus
   the canonical `repair-proposals.json` artifact. Read the full proposal. A
   missing or malformed historical assessment is reported separately; valid peers
   are still prepared. Counts account for every requested assessment, and invalid
   records never produce proposals. Shared corpus, policy or index failures still
   refuse the request, and single-record verification remains strict. A candidate
   is not an equivalence attestation.
2. An independent reviewer uses ordinary `packages.define`, `claims.claim`, source
   and context operations, and `submit.result` with a live REVIEWER fence. Include
   the exact repair marker and an explicit evidence-read and context-read attestation.
   Publish the normal review using `publish.prepare`, open the PR and follow required
   CI and queue rules. The exact review must be present on main.
3. The same reviewer requests `repair.verify` with the original
   `proposalRequestId`, `assessmentId` and `verificationSubmissionId`. The executor
   checks immutable response file hashes, the accepted fence and result-name marker,
   the publication marker, successful publication checks and exact review on pinned
   main. It recomputes the original proposal and validates legal equivalence evidence.
   A successful response retains the content-addressed `repair-receipt.json` and
   its publication binding in the write-once response store. A staged-only review,
   manually added result, legacy submission without an explicit accepted fence,
   or changed evidence cannot authorize a receipt. Repeating verification after
   unchanged inputs produces the same repair ID; count unique IDs, not requests.

The remote verification operation does not itself publish a main-tree sidecar or modify a
historical assessment, promote retrieval, close findings or grant assessment reuse.
Fresh legal review and temporal safeguards still apply.

## Guarded sidecar publication

After successful `repair.verify`, the same independent reviewer submits
`submit.repair` with `verificationRequestId`. This uses the already accepted fenced
review, not a new semantic claim. The writer authenticates the exact receipt,
recomputes its evidence bindings and stages a unique `er-...` record. Pass the
submission ID to `publish.prepare` and use normal PR CI and queue admission.
Preparation, recovery and sync reject missing, modified, unexpected or newly stale
sidecars. Already merged immutable records remain history. The guard checks
content-addressed identity and append-only history; structural checks alone are
not publication authentication.

`repair.report` inventories main-tree sidecars, checks the immutable accepted
submission and publication receipts and separately revalidates current evidence
bindings within `freshnessLimit` (default 10, maximum 100). Unchecked, invalid or
unauthenticated records are not counted as current. Report distinct assessments
and propositions as well as receipt counts. These counts do not measure restored
assessments or closed findings; the repair protocol authorizes neither.
