# LR7-D — rejected population remediation

Status: initial reconciliation infrastructure merged in PR #281; legal remediation in progress. Baseline main `1010f6d86f5121ce6b42cfc43b64b69c545d7df8`. The baseline is the complete original rejected cohort, derived from original proposition files on that exact commit, not from a mutable navigation snapshot. Reconcile against current main on each run and retain IDs even after a formal decision or priority changes.

## Execution and handoff

The [LR7-C reconciliation](lr7-c-reconciliation.md) provides validated current-digest findings. No LR7-C preparation request or mechanical inventory reason is a legal finding. LR7-D consumes only current, non-conflicted assessment/result pairs, with full context, missing-source and dependency visibility. The read-only routing is deliberately conservative; it cannot assign a lease, change a proposition or release restricted retrieval. Future-sector and contextual routes are candidates only, not verified legal release decisions. Unknowns require research or an explicit documented blocker.

The [remote execution interface](remote-execution.md) remains authoritative: consult live claims, define a disjoint package, obtain an exclusive IMPROVER fence, read findings and primary texts, validate corrections and submit an improvement result. Publish only through the factory and obtain the independent final reviews required by current policy. Existing reviewer claims must finish or be released before LR7-C handoff. No routine proposition generation; splitting, successors and verified gaps only. Existing gates and formal status remain unchanged. No fabricated model identities or attestations.

Session [chatgpt-lr7d-20261213](https://github.com/wvsever/Flie/tree/legal-factory/requests/chatgpt-lr7d-20261213) submitted live claim status, a P2/P3/UNKNOWN queue build including rejections, and metrics requests. The initial preparation requests returned OK. The first run reconciled all 1,209 rejected records against 6,761 propositions; zero independent sidecars existed at that checkpoint. The 42-test dedicated workflow passed and published [the execution artifact](https://github.com/wvsever/Flie/actions/runs/49110300749/artifacts/16674767097). General CI and the LR7 quality workflow passed for the merged infrastructure. No correction or readiness gain is attributed to LR7-D at that checkpoint.

## Deterministic reporting

The LR7 legal quality pipeline (`.github/workflows/legal-quality.yml`, one job since 13 December 2026) archives the pinned baseline proposition directory, runs LR7-A and LR7-B with evidence checks, reconciles the complete baseline and current rejection population, compares two report runs (on main, on manual runs and when the factory's code changes) and publishes JSON/Markdown. Until 13 December 2026 the workflow did not install `pdftotext`, so its evidence check failed every PDF-sourced record: GitHub runs counted 1521 records factory-ready instead of 2179. Reconciliations from those runs understate readiness and must be recomputed. Existing gate readiness is reported only when validated, never inferred from a changed decision. Published current-revision improvement and final-review result references are observations, not proof of qualifying approval or attribution to LR7-D. The report retains original formal decisions, current restrictions, source issues, conflicts, regulatory IDs, historical lifecycle and findings by code and severity. The published history is read-only. The baseline, current checkout and as-of date are explicit.

This is infrastructure, not legal execution completion. The entire population still requires independent assessment and material construction defects must be corrected or individually blocked. No automatic exclusion, deferral release or completion is implemented. Before declaring completion, reconcile action outcomes, independent final digests, newly ready baseline records and all outstanding restrictions; retain original review trails and obtain independent verification.

### Independent resolution throughput

The existing LR7-D artifact includes `resolution-throughput.json`, with a compact summary in reconciliation JSON and Markdown. It consumes the evidence-validated quality projection and the existing explicit independent finding-resolution ledger; no separate store or approval mechanism is introduced. Adjacent 1h, 6h, 24h, 7d and 30d UTC windows are anchored to the pinned checkout's Git committer timestamp for deterministic repeatability. Attestation activity is placed using reviewer-provided result completion timestamps, not publication time. Repeated identical attestation IDs are counted once; conflicting identities fail closed. Currently verified origin observations are counted once at the earliest currently qualifying review completion, and missing, invalid or future timestamps remain explicit. This is snapshot-conditioned reporting, not reconstruction of historical validity or closure transitions. Whole-corpus, original LR7-D baseline and currently rejected populations are separate. Distinct defect closure throughput remains UNKNOWN because semantic defect identity and historical closure transitions are not established. No claim, correction, retrieval release or formal acceptance is inferred.

## Construction-first routing refinement

A current, non-conflicted assessment that establishes construction relevance and material findings can route those findings even when future-domain dimensions remain UNKNOWN or unassessed. Do not spend resources filling future-domain dimensions just to route construction defects. Unknown core dimensions remain explicit, and missing evidence, dependency problems, conflicts and existing review gates are not waived. The report distinguishes improvement disposition (CORRECT, SPLIT, MERGE, SUPERSEDE) from change kind (SUBSTANTIVE, NON_MATERIAL, STALE_LIMITATION); neither is a readiness attestation.


## Explicit remote rejected-record handoff

The `remediation.plan` operation (merged in [PR #312](https://github.com/wvsever/Flie/pull/312)) accepts a pinned package ID, explicit
`selectedIds`, the assessment date `asOf`, and the prior package response
`queueRequestId` when needed. It constructs the LR7-A inventory and LR7-B
projection from main rather than trusting caller-supplied findings. Only ACTIVE,
REJECTED records with current independently reviewed material construction
findings, compatible assessments, validated evidence and graph, no unresolved
source/dependency or review blockers, and no live or current blocked claims can
be routed. The normal `improvement.plan` still excludes rejected records.
Unassessed, scope-only, disputed and stale records receive explicit blockers.

The output is a read-only proposal: use its response ID and resulting package ID
with `claims.claim` (IMPROVER). Eligibility is checked again at acquisition.
Use the normal fenced improvement submission, publication and independent
final-digest review. Neither planning nor claiming resets a legacy rejection,
changes retrieval, or constitutes approval. No source acquisition or correction
is implied by a plan. The workflow is implemented; actual legal remediation and qualifying independent review are separate requirements.

### Live handoff verification, 14 December 2026

PR #312 merged at `d82f927ee243836748447b5e11b735bf5e84141f`; [CI](https://github.com/wvsever/Flie/actions/runs/49275990116) and [LR7 quality](https://github.com/wvsever/Flie/actions/runs/49275990152) succeeded. [Live remediation plan, assessment date 13 December](https://github.com/wvsever/Flie/blob/legal-factory/responses/responses/fr-30900000-2026-4d14-8c09-000000000003.json) returned OK for all three pinned P1-004 records. It returned all eight linked material findings, RECHECK=3 and no improvement package: source/context gaps remain, and construction relevance is unestablished for the CPR record. The [ordinary LR5 plan](https://github.com/wvsever/Flie/blob/legal-factory/responses/responses/fr-30900000-2026-4d14-8c09-000000000002.json) still returns EXCLUDED=3. The [14 December projection](https://github.com/wvsever/Flie/blob/legal-factory/responses/responses/fr-30900000-2026-4d14-8c09-000000000001.json) does not reuse 13 December assessments as though they assessed a later date. Reuse an explicit matching assessment date and verify fresh digests; do not relabel old reviews. No actual legal correction or readiness promotion was performed by the smoke tests. Source acquisition and further assessments remain tracked in [#28](https://github.com/wvsever/Flie/issues/28), [#279](https://github.com/wvsever/Flie/issues/279), [#365](https://github.com/wvsever/Flie/issues/365) and the [#309](https://github.com/wvsever/Flie/issues/309) handoff thread. CLP source import [#348](https://github.com/wvsever/Flie/pull/348) subsequently merged; see the [15 December P1-004 source reconciliation](../research-results/p1-004.md#clp--source-acquisition-reconciliation-15-december-2026). Fresh assessment, exclusive remediation claim and independent final reviews are still required. Historical missing-source sidecars are not overwritten.

### Current-main handoff replay, 21 December 2026

The original three P1-004 record digests still match at executor commit `8b271ca0b5aa2a8ab46c0f4d9c1f5e144ed19b0a`. In hosted [run 50886782267](https://github.com/wvsever/Flie/actions/runs/50886782267), the [ordinary LR5 replay](https://github.com/wvsever/Flie/blob/legal-factory/responses/responses/fr-d0ef84e7-dcb5-4c62-9f81-8c029a47d2c3.json) returned EXCLUDED=3 and no package; the [explicit LR7-D replay as of 21 December](https://github.com/wvsever/Flie/blob/legal-factory/responses/responses/fr-1a48e9b5-75a1-4f2c-8f12-55c1da17202d.json) returned RECHECK=3, IMPROVE=0 and no IMPROVER package. All three report NO_CURRENT_ASSESSMENT, NO_LINKED_MATERIAL_REMEDIATION_FINDING, CONSTRUCTION_RELEVANCE_NOT_ESTABLISHED and UNRESOLVED_REVIEW_DISPOSITION; retrieval promotion is false. These are current eligibility diagnostics, not deletion or resolution of the original findings. The two CLP records have explicit source-bound reviewer recheck packages (`lp-36e323a520a1281d510ebb6a`, `lp-9a8da2fca30d07f966bf8c56`) binding the historical assessment/result and exact indexed 2024/2865 and 2025/2439 source/index digests. The CPR record has no source-recheck package in this response. The packages are advisory until a live exclusive reviewer claim is acquired; replan on a changed digest, source, assessment or claim. The original software handoff exists and the ordinary exclusion remains intact; qualifying independent reassessment, unresolved review disposition and positive live IMPROVER execution for these records remain outstanding under #309. No legal review, correction, claim completion or retrieval release is asserted by this checkpoint.

### Enforcing the explicit handoff at claim and submission

The formal decision is excluded from the semantic proposition digest. Ordinary explicit packages and ordinary LR5 plans therefore cannot authorize an IMPROVER claim for an ACTIVE/REJECTED record, even when a digest matches. The remote executor refuses such claims with `REMEDIATION_CLAIM_REQUIRED`; a formerly eligible or legacy unbound IMPROVER lease also cannot submit improvement items for a record now formally rejected. Existing leases and their history are not rewritten; the holder can release or report blocked work. Use the explicit current finding-bound `remediation.plan` route. The ledger independently checks the exact member/finding digests and rejects overlapping live claims of either role or blocked current revisions in its atomic mutation, so a concurrent reviewer cannot invalidate the exclusivity check between planning and acquisition. Ordinary independent reviewer claims remain supported when no exclusive conflicting claim is live. No decision or retrieval state changes merely because a lease is acquired.

The current [live discovery](https://github.com/wvsever/Flie/blob/legal-factory/responses/responses/fr-437f33dd-a985-4944-93cb-f1649f573eae.json) from [run 50893064076](https://github.com/wvsever/Flie/actions/runs/50893064076) found 44 dispatchable source rechecks of 46 affected propositions, but zero eligible material correction candidates. A positive handoff is therefore exercised in hosted CI using a synthetic validated projection, real remote request receipts and an actual Git-backed claim ledger; it is not fabricated against the live legal corpus. The outstanding legal reassessments and source work for the original three records remain tracked through #28 and the broader LR7-C/D programme, independently of closure of the software workflow defect. Do not equate correction eligibility, a claim, or closure of a software issue with a legal acceptance.

### Planning from explained reviews (23 December 2026)

This applies the 23 December amendment of [ADR 0061](../../adr/0061-belgian-legal-knowledge-quality.md). An item of `remediation.plan` has these fields for it:

- `planningOnlyAssessments`: older assessments used only as a reason to correct. `constructionRelevance` keeps the value of the current projection, so it can stay UNKNOWN.
- `historyReconciliations`: the explanations that cover the reviews. Read them before correcting, because they can show that a finding was wrong. Mark such a finding DISMISSED, with evidence.
- `openSourceGaps`: the missing sources that would block planning without the explanation. The `findingTargets` of the package and claim repeat them.
- `supersededBlockedReviews`: blocked reviews that a later completed review answered with a correction, with the original reason.

`sourceBlockers` still lists every missing source. The improvement item must account for every entry of `openSourceGaps`: repeat its exact text in `unreadSources` if it is still unread, or quote it in `notes` and say how it was read. `submit.result` refuses an item that leaves one out. Read the sources that a finding needs before you mark it resolved. If a source cannot be obtained, leave the finding OPEN or report the item as blocked.

Only the hosted Factory authenticates reconciliations. The advisory CI report therefore shows no candidates from this route.

On main `84f03d592`, with the assessment date 23 December 2026 and the live claim ledger of that afternoon, the planner moved from 0 to 44 of 1,184 rejected records eligible for correction: 37 through an explanation alone and seven that also had a superseded blocked review. All 146 published reconciliations were authenticated against the Factory's own receipts; 116 were current. All 44 records have at least one missing source, so eligibility does not mean that a correction will succeed. On the ordinary route, `improvement.plan` moved three records from RECHECK to IMPROVE. This was a local read-only run, not a Factory response.

## Source-blocker reassessment routing

`remediation.plan` returns separate `recheckPackages` (REVIEWER) and `packages` (IMPROVER, at most ten). A recheck candidate binds the proposition, historical assessment, result and currently indexed source digests. Exact source identifiers or changed existing bindings can generate candidates; unidentified free-text source requests remain manual. Availability is not legal force or semantic correctness. Obtain a live reviewer claim via the same response ID and use the existing independent review submission.

A new independent quality sidecar may explicitly link `sourceRechecks`: each entry names the earlier `resultReference`, `resultSha256`, exact `sourceIds` reviewed, `reviewedBlockers` (every prior unread/missing source label of the review, plus every `missingSources` label that only its assessment sidecar names; while one of those is left out, the earlier review keeps blocking), `findingMap` from every prior open/bounded material finding ID to a distinct new finding ID of the same code and path, and a nonempty `rationale`. Non-open mapped findings require resolution evidence and a justification. A recheck must not contain unresolved source blockers. Historical results remain immutable. Conflicts and human escalation are not superseded by this mechanism. A fresh projection and existing claim-time validation are still required before an IMPROVER can act.

Contextual and future-sector material legal defects may be routed to an IMPROVER without granting construction applicability or retrieval promotion. Scope-only findings do not authorize remediation. All existing formal rejection, review, publication and final-digest safeguards remain in force.

After an acquisition/indexing batch, the existing unified LR7 quality pipeline automatically publishes an advisory `lr7-source-rechecks` artifact, using the evidence-validated projection and inventory from its exact checkout. No claim ledger is used in CI; the candidate packages are not authorization to act. To obtain live claimable work, call `remediation.discover` with `asOf` and optionally `sourceIds` (up to 50 exact registered IDs). Omitting `sourceIds` discovers all matching indexed sources, so a missed acquisition notification does not require reconstructing an acquisition batch. Explicit IDs still filter selection without changing package identities. It returns targeted, stable per-proposition recheck packages, using current source/index digests and existing assessment bindings. Source availability alone does not clear a historical blocker. Use the same `plan.json` response to claim the recheck as REVIEWER and subsequently re-run `remediation.plan` after publication. Completed identical recheck packages are not repeatedly dispatched. Unresolved labels without authoritative identifiers remain explicitly blocked. A source-restricted dimension can be replaced only by a linked independent assessment of the same scope; unchanged dimensions remain usable. The automatic report and remote discovery are read-only; neither downloads sources, grants claims, performs reviews, nor clears findings. The remote executor reconstructs the live plan from repository state and checks the ledger; only its response can be used to acquire a claim.

### Automatic material remediation candidate discovery

The existing LR7 quality workflow runs discovery on assessment and indexed-source
changes and nightly. Its source-rechecks artifact now also includes
`remediationCandidates`, a compact priority-ordered list of records the same
LR7-D planner routes to IMPROVE, including the current proposition digest,
material observation IDs and the hash of the exact finding targets. It is
advisory (no live claim ledger); no package, review or approval is issued.
Unfiltered remote `remediation.discover` returns the same list in plan.json,
using the live claim ledger; explicit source filters retain source-only
semantics. To act, define a package of at most ten candidate IDs using
`packages.define`, verify the current member digests, then invoke
`remediation.plan` with that response and obtain an exclusive IMPROVER claim
through the existing claim-time revalidation. Changed or blocked candidates
must be re-planned. The report never authorizes retrieval promotion or
independent finding closure.

Unfiltered discovery additionally emits `planningPackages`: priority-ordered
input pins of up to ten members, bound to the assessment date, exact member
digests and per-member finding target hashes. Use a fresh live discovery
response ID as `queueRequestId` and an input pin's `packageId` with
`remediation.plan`, explicitly selecting members and the pinned `asOf`.
This replaces the separate `packages.define` request, not the planning or
claim gate. Changed eligibility or finding targets refuse the handoff; discover
again. Input pins are never visible to ordinary package lookup or claim
acquisition. Only the resulting explicit remediation plan can supply an
IMPROVER package, subject to the existing claim-time revalidation. CI pins
remain advisory, not live response IDs.

### Scoped source blockers in remediation.plan

The planner now exposes `sourceBlockers` and per-linked-finding `remediationEligible` / `blockingReasons`. Only explicitly future-domain relevance gaps, not also referenced by core dimensions, construction relevance, unread sources or open findings, can be nonblocking for an otherwise independently authorized construction correction. Unclassified gaps remain blocking. No inference of finding-level independence from free text is allowed. All unresolved references, structural/graph checks, review conflicts, digest checks and exclusive claims remain mandatory. A correction does not change readiness or rejected retrieval restrictions; the unresolved future-domain source still requires independent review. Claim acquisition re-evaluates the authoritative projection for the actual claim date, not the date originally pinned by the package.

## Persistent material finding diagnostics

The unified LR7-D reconciliation artifact also contains `finding-ledger.json` and `finding-ledger.md`. These preserve immutable review-result/finding observation IDs, input/current digest, assessment links and invalidation reasons independently of assessment freshness. Observations linked to validated assessments are distinguished from protocol-review-only observations. Exact semantic-text matches and code/path overlap candidates retain separate reviewer provenance; neither is an automatic merge or contradiction decision. Evidence-backed correction matches are candidates only; an explicit independent finding-resolution contract is still required before verified closure. Existing readiness and dispatch gates are unchanged. Source candidates are deduplicated conservatively, ranked by linked material finding impact and exact source-ID/checklist matches; indexed sources are marked for independent reassessment, never verified by acquisition. Unresolved identity, amendments and other free-text gaps need review rather than guessed URLs or automatic fetching. The report additionally compares legacy exact-date selection and current projection coverage on the identical checkout for the pinned 96 and supplemental P2/P3/UNKNOWN populations. This is a date-filter comparison, not a legal correctness or before/after readiness attestation.


## Independent programme audit — 16 December 2026

Pinned evidence: main `8201944c3f02412f482c9042d58f23462b14b42b`; [successful LR7 pipeline 49735197383](https://github.com/wvsever/Flie/actions/runs/49735197383) on ancestor `9c54e3cb32ef166e8663c124218b1b1bc3963cf0`, three intervening commits limited to source acquisition tooling/docs. [Reconciliation and finding ledger](https://github.com/wvsever/Flie/actions/runs/49735197383/artifacts/16970890106), [inventory](https://github.com/wvsever/Flie/actions/runs/49735197383/artifacts/16969548686), [source coverage](https://github.com/wvsever/Flie/actions/runs/49735197383/artifacts/16970426221). These are snapshot observations, not new semantic attestations.

| Priority | Original cohort | Current rejected | Current rejected with historical sidecars | Currently valid coverage |
| --- | ---: | ---: | ---: | ---: |
| P0 | 48 | 48 | 48 | 0 |
| P1 | 48 | 48 | 48 | 0 |
| P2 | 507 | 490 | 56 | 0 |
| P3 | 606 | 602 | 3 | 0 |
| UNKNOWN | 0 | 0 | 0 | 0 |

All 1,209 original IDs reconciled; 168 structurally valid sidecars, all stale for both TEMPORAL_COVERAGE_UNKNOWN and TEMPORAL_VERIFICATION_UNKNOWN. No complete current multidimensional assessment of the cohort. 155 rejected IDs have historical sidecars; historical coverage is not current legal correctness. Current structured findings/conflicts are zero because current assessment coverage is zero. Persistent ledger: 2,320 material observations (2,263 reassess required, 49 corrected unverified candidates, 8 disputed across seven IDs), 212 validated assessment-linked major open observations, 351 overlap candidates, zero verified closures. 309 acquisition candidates are leads, not distinct verified missing instruments. Source coverage: 1,348 registered rows, 1,342 downloaded, 1,334 indexed, seven fully reviewed; 2,562 propositions source-blocked and 5,335 unknown. The source universe is unknown. All 1,188 rejected records remain restricted by the retrieval contract; exact whole-corpus mode counts must be taken from the LR7-E run output, not inferred from rejection counts.

21 current-digest substantive CORRECT improvements were published (11 with completion date December 12, 10 December 13), all earlier P1-005 work, not demonstrated explicit LR7-D handoffs. 16 lack current-digest final review; two have CORRECT and three PASS final review results. Three pass the existing Factory gate; none is attested as formally accepted under LR7-D. All 1,209 rows route to assessment/conflict resolution, not dispatch. 3,189 of 7,897 corpus records pass the existing evidence-validated gate; zero LR7 current sidecars is a separate measurement. Throughput is matching current-revision completion-date observations, not PR merge dates or all superseded improvements.

Claims snapshot revision 397: 303 ledger entries, 246 queued, 52 complete, one blocked and four claimed reviewer packages; no active improver lease observed. The four lease expirations were 07:17:38, 07:17:42, 07:32:46 and 10:17:46 UTC on December 16; these were unexpired at inspection. Queued claims are not abandoned claims; completion is not acceptance. Re-query live claims before any action. No claim acquired or altered.

### ADR 0061 phase gates

- LR7-A: baseline and current rejection population reconciled; deterministic repeat passed. Inventory infrastructure verified; no claim of independent semantic classification. The inventory reports 1,188 navigation-index omissions and 116 unknown rejection reasons; verify intended retrieval-index scope before classifying omissions as defects.
- LR7-B: assessment infrastructure, structural validation and deterministic tests verified; current coverage and semantic completeness not established. Do not equate valid file with valid current assessment.
- LR7-C: 96/96 historical coverage, zero current; tracker #279 remains open. Reconcile historical divergence and primary evidence at current digest.
- LR7-D: no verified explicit lifecycle acceptance; preserve finding ledger, restricted retrieval and independent final review.
- LR7-E: implementation and deterministic mode-count comparison passed; representative semantic scenarios and rollout acceptance not established.
- LR7-F: existing operations, fenced claims and deterministic CI implemented; actual end-to-end acceptance, recovery and stale-claim reconciliation require execution evidence. #309 remains open; do not infer missing implementation from its historical title.
- LR7-G: no published or current adversarial assessments in the inspected run. Representative independent scenario audit and residual defect rate not established.

### Independently executable follow-up packages

Use current main and live claims, no orchestrator; never duplicate active semantic work. Each package is a diagnostic or conditional handoff, not a claim or authorization.

- AUDIT-01 (temporal/reconciliation): work only on reporting and projection of the 96 pinned IDs; consume independently published temporal results. Verify all dated evidence, conflict and acceptance blockers, keep #279 open until satisfied. Do not duplicate the active temporal or LR7-C reviewers.
- AUDIT-02 (source metrics): reconcile the 309 acquisition candidates against exact authoritative instrument, language, version and index bindings; coordinate with existing acquisition agents. Verify why the source coverage report includes differently worded labels of the same NUMAC; preserve unknown scope and do not infer findings resolved from acquisition.
- AUDIT-03 (final review routing): on latest main identify the 16 current-digest improved records without final review and the two CORRECT dispositions; route through existing claims only after checking active work and exact digest. Keep restrictions until independent gate passes; distinguish LR5 history from LR7-D attribution.
- AUDIT-04 (operational evidence): reconcile live claim leases, submission and publication responses, merge ancestry, review identity, failed/abandoned attempts and per-day accepted throughput; do not reclaim unexpired leases. Distinguish no data from zero.
- AUDIT-05 (LR7-G): prepare independently claimed representative positive, negative, unknown, sector, transition and conflicting-source scenarios; record denominator and residual defect rate with uncertainty. Never fabricate reviewer attestations or promote propositions from test results.

The existing LR7-D reconciliation now exposes historical versus current coverage, complete versus incomplete dimension coverage, matching improvements versus final-review observations, and completion-date observations by priority. The existing quality workflow publishes retrieval counts alongside the reconciliation and logs the machine-readable summary. Neither change alters legal propositions, claims, policy or review gates. No phase completion attested by this audit.

## Explicit finding-resolution attestations (same-proposition corrections)

The existing append-only quality-assessment sidecar supports an optional
`findingResolutions` array. Each entry binds an original open material finding
to a published substantive CORRECT improvement of that exact input digest and
to an explicit finding in the independent FINAL_REVIEW of the exact output
digest. Both prior result references and their canonical SHA-256 digests are
mandatory. Finding IDs are local to their result; the ledger retains its
existing immutable observation ID and derives a resolution ID from the
content-addressed assessment and link.

The final reviewer must explicitly record the finding-specific disposition,
rationale and resolution evidence in the existing review finding, citing
passages actually read. The assessment binds the result, reviewed sources,
dependencies, policy and temporal validity. A fully resolved finding requires
a PASS with evidence/context attestation and no unread sources. A bounded or
open finding does not close. A later contradictory finding or negative final
review prevents current closure. Stale evidence, temporal invalidation or
missing deterministic evidence/graph verdicts require reverification; the
historical attestation remains visible.

The existing quality sidecar validator checks these links during remote
submission and projection. Reporting counts closure **observations**, not
distinct legal defects or accepted propositions. No change to remediation
authorization, claim ownership, acceptance gates, retrieval or semantic
approval is made. The first implementation deliberately does not support
split/merge/supersede chains, cross-proposition mappings or independent
withdrawal of an incorrect finding; those remain unresolved until explicitly
supported. Historical attestations are not proof that their temporal scope
was valid at publication. No existing correction or bare final PASS is
retroactively treated as closure.

## Finding-bound remediation handoff

New `remediation.plan` IMPROVER packages carry sorted `findingTargets`: one
entry per historical observation, with the original result and finding
digests, input proposition digest, complete finding, assessment IDs and
subcodes. Repeated links to the same observation are grouped, never
semantically deduplicated. The package scope includes the hash of these
targets. At claim acquisition the executor re-evaluates the exact targets;
an older or changed plan must be regenerated. The existing claim ledger
retains the targets and the claim response exposes their canonical hash.

A new finding-bound IMPROVEMENT submission must use protocol 1.1.0, include
`remediationClaim: {fence, findingTargetsSha256}` and provide an item-level
`findingMappings` entry for every authorized observation (unless the whole
item is explicitly blocked). Each entry names `observationId`,
`originResultReference`, `originResultSha256`, `originFindingId`,
`originFindingSha256` and `improvementFindingId`. The latter refers to an
existing finding in the submitted item. Its resolution and rationale record
the proposed disposition, including continuing OPEN findings; existing
protocol evidence requirements apply to resolved, bounded and dismissed
findings. Submission checks the live fence, exact scope and provenance.
This does not grant closure. Existing in-flight unbound claims and generic
non-LR7 improvements are not retroactively changed.

Existing pending final-review discovery now exposes
`findingResolutionTargets` with digest-bound origin and correction
references and both findings. Explicit improvement mappings are distinguished
from legacy exact-text match candidates. The latter are leads for an
independent reviewer, not accepted equivalences. A quality sidecar's
resolution link must agree with the explicit published mapping when present.
No change to the final-review claim role, existing publication checks or
acceptance policy is made. Discovery of an additional targeted final review
after a bare final review, successor inheritance and independent withdrawal
remain separate outstanding work.

## Deterministic acceptance checklist

The unified LR7-D artifact includes `acceptance-checklist.json` for current changed revisions in the reconciled population. It joins the existing evidence-validated projection, published improvement and review history, and material finding observation ledger at the same commit/date. It distinguishes a subsequent independent final review, a clean final PASS, a current assessment linked to that PASS, and explicit verified finding closure. Missing checks, formal rejection, source gaps, dependency gaps, incomplete core/construction dimensions and the existing review gate remain visible with stable blocker codes and exact references. Historical unresolved material observations are conservatively retained, including findings on previous digests; future-sector UNKNOWN dimensions alone do not add a core/construction completeness blocker. The checklist is not a new acceptance gate: even `NO_RECORDED_CHECKLIST_BLOCKERS` is not formal acceptance, a retrieval decision, or permission to edit. It does not evaluate live claims or establish that a contextual or historical record should become actionable. Successor-only changes and split/merge/supersede closure chains require separate reconciliation; the existing finding ledger limitations remain. The finding ledger exposes `lifecycleFollowups` for unresolved observations with later published SPLIT/MERGE/SUPERSEDE improvements on the original input digest or reached through an unambiguous chronological same-proposition CORRECT revision path. The latter records the transition input digest and each preceding result reference, result hash, input/output digest, completion time and change classification in `priorRevisionChain`; ambiguous, missing or non-chronological predecessor paths are not inferred. It retains origin and transition hashes, declared successor IDs, current successor digests and projection diagnostics; missing or ambiguous bindings remain explicit. `lifecycleFollowupCounts` counts observation-transition leads, not verified defects or executable claims. Current successor records are not proof of finding-specific coverage or historic successor identity. Cross-proposition multi-hop reconciliation and independent cross-proposition closure attestations remain unsupported; no automatic finding closure or gate change. No independent review is replaced.

## Explicit correction tracking in the finding ledger

The ledger projects published finding mappings even when correction wording
changes. Each candidate retains origin/result and correction finding digests,
current-output-digest matching, proposed disposition and mapping basis.
Explicit mappings take precedence over legacy text matching; a mismatched
explicit mapping is not silently replaced by a heuristic. OPEN and BOUNDED
mapped corrections remain visible as unresolved or unverified. Only the
existing independently validated resolution sidecar can establish closure.
This is reporting only, not a new claim, approval or retrieval gate.

## Correction-chain follow-up diagnostics

Each finding observation now includes `correctionFollowups`: per-candidate
references to subsequent independent exact-output final reviews, clean and
adverse reviews, explicit resolution attestation IDs and an advisory next
action. A clean PASS without a finding-specific link is distinguished from
a verified resolution. Stale linked evidence requires reverification;
changed output digests require reassessment. Self-reviews are excluded,
and later adverse reviews remain visible. The Markdown and JSON summaries
count correction chains, not distinct defects or claimable packages.
These diagnostics do not dispatch work, create new review packages, grant
claims or change existing closure, acceptance or retrieval requirements.

### Material observation identity and baseline reconciliation

The finding ledger retains each immutable observation. Exact work-discovery groups require the same proposition, input digest and full finding payload except the result-local ID. Different digests or payloads are not deduplicated. Groups expose member IDs, first/last observation times, member state counts and unresolved/verified members. A group is wholly verified only when every individual member has its own current verified closure; this is not a semantic distinct-defect count or a new acceptance gate. The projection independently rechecks result hashes and the exact correction/output chain; review sessions that authored an improvement of that output digest cannot verify closure.

The reported 1,389-observation material baseline is not the original LR7-D rejected-proposition cohort. To reconcile its exact identities, supply the original archived finding ledger via `--material-baseline-ledger` and its independently identified checkout via `--material-baseline-commit` to `scripts/legal-lr7-d.py`. The report checks the count, checkout, immutable observation identity and finding/result digest, then lists matched, missing, conflicting, additional, newly verified and reopened observations with snapshot state transitions. Without the original ledger the status is `BASELINE_IDENTITY_UNAVAILABLE`, not zero missing or resolved. Snapshot transitions are not dated closure events. The existing independent attestation throughput remains the measured review-completion activity; distinct legal-defect throughput remains unknown. No proposition, assessment, claim or retrieval state is modified by reconciliation.

### Digest-bound advisory review targets

The ledger's `resolutionReviewTargets` groups independent closure-review work by exact current proposition digest, retaining a distinct target for each origin observation and correction link. It prioritizes P0/P1 and, within a priority, finding-specific verification of an existing clean final review before reverification and new final review. Every target binds the original and correction result/finding hashes; existing clean final review references carry result hashes. Missing or ambiguous bindings, superseded output digests, disputed reviews and remediation-only follow-ups are counted separately, not silently dispatched. Group hashes pin the target set; no claim or assessment is generated. Agents must still revalidate current evidence, policy, dependencies, temporal validity and exclusive claim fences through the existing Factory protocol. A clean final PASS or legacy text match cannot close an observation. Multiple observations sharing a correction never inherit each other's closure.

## Effective legal Factory throughput

The unified LR7-D artifact includes `effective-throughput.json`, with a compact
summary in reconciliation JSON and Markdown. It reuses the evidence-validated
quality projection, independently verified finding-resolution throughput and
the existing acceptance checklist from the same commit/date. Whole-corpus,
original baseline and currently rejected scopes are separate. Counts are by
unique proposition identity at its current digest; multiple current sidecars
are activity rather than additional propositions. Positive correctness requires
complete positive core dimensions, known legal force, verified evidence and
graph checks, and no assessment conflict. Cross-date assessed coverage uses the
existing validated temporal predicate. Cross-date verified correctness requires
older, still-current support in every projected core dimension; an unrelated
older sidecar cannot establish persistence for a newer dimension.

Adjacent 1h, 6h, 24h, 7d and 30d UTC windows use the pinned commit timestamp
and the earliest currently qualifying review completion per proposition. These
are snapshot-conditioned completion observations, not reconstructed historical
state transitions, publication dates or net progress. A repeated same-digest
review can change the earliest currently qualifying timestamp when an earlier
assessment becomes stale; the report does not imply a new legal discovery.
Latency uses the earliest explicit same-digest REJECT result and first
qualifying current assessment completion strictly after it, with measured/unknown counts
and nearest-rank P50/P95/max. Claim-to-publication latency is not established.

Verified finding closures are origin observations, not distinct semantic legal
defects. Current substantive corrections with no recorded checklist blockers
are candidates within the reconciled population, not accepted remediation.
Formal acceptance remains unknown until an explicit verified lifecycle
attestation exists. The report neither changes legal records nor authorizes
retrieval, approval, dispatch or remediation.

### Temporal coverage bottleneck diagnostics

The effective throughput report partitions unique propositions by current coverage state, with a priority breakdown. Stale reason frequencies are reported separately for assessment files and distinct propositions; overlapping reasons must not be summed as unique records. A temporal-evidence-only candidate has no current assessment, passing evidence and graph checks, no projection conflict, and at least one validated historical sidecar whose entire recorded invalidation reason set is limited to TEMPORAL_COVERAGE_UNKNOWN and TEMPORAL_VERIFICATION_UNKNOWN and agrees with the temporal projection for the report date. Other invalidation reasons are retained. The candidate count is a diagnostic upper-bound opportunity for restoring some assessment coverage, not verified legal restoration, independent approval or permission to write an attestation.

Verified-correct completion windows now use the latest of the earliest known completion timestamps of the current projected support for each core dimension. An early partial assessment is not attributed as completion of all dimensions; missing, invalid or future support timestamps prevent window attribution. This remains a snapshot-conditioned observation, not historical reconstruction.

### Comparing pinned effective-throughput artifacts

Version 1.1.0 adds current result-binding counts, complete core assessment
coverage and compact proposition states keyed by proposition ID and current
digest. Compare two chronological artifacts produced under the same review
policy (download the LR7-D reconciliation artifacts from their respective runs):

```sh
PYTHONPATH=scripts python3 -m legalfactory.effective_throughput previous/effective-throughput.json current/effective-throughput.json
```

The comparison distinguishes same-digest gains, losses and retained coverage
from changed revisions, added and removed propositions. Additional assessment
files on unchanged digests with no outcome transition are reported separately.
A changed source registry is disclosed; policy changes and mismatched or
duplicate populations are refused. This is a comparison of observed snapshots,
not proof of ancestry, legal causation, intermediate events or historical
closure transitions. The previous version cannot support an identity-level
comparison; use two version 1.1.0 artifacts. No additional corpus scan or
Factory write is required.
