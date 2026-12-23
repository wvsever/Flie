# LR7 — Belgian legal knowledge scope and proposition quality

Status: specified on 12 December 2026; LR7-A inventory executed, LR7-B assessment infrastructure implemented and validated in [the execution report](lr7-b-quality-assessments.md). [LR7-C](lr7-c-reconciliation.md) and [LR7-D](lr7-d-remediation.md) are in progress. [LR7-E retrieval modes and LR7-F's remote operations](lr7-e-retrieval.md), including remote submission of assessments, are implemented. A first [LR7-G scenario audit](lr7-g-scenario-audit.md) was run on 23 December 2026; LR7-G stays open. [ADR 0061](../../adr/0061-belgian-legal-knowledge-quality.md) · [Factory](README.md) · [Protocol](review-protocol.md) · [Delivery plan](implementation-plan.md).

## Scope and invariants

Belgium is permanent; construction is the first product domain, not the boundary of the legal corpus. Later Belgian domains (for example cleaning, maintenance, logistics, employment agencies or manufacturing) are candidates only. Preserve reusable legal context without proactively researching entire future industries. LR5 stabilization continues: no routine proposition growth, no weakened gates, no unsupported legal claims, no runtime compliance changes.

## Assessment contract

Implement a versioned quality assessment extension to the existing review-result protocol, or a separately schema-validated assessment record linked to a review result if necessary for compatibility. Prefer the latter if a protocol change would invalidate existing remote requests. Store assessments on the reviewed digest, not as freely editable flags in proposition JSON. A generated quality projection is for retrieval and metrics, never authoritative over source evidence or review results. CamelCase keys; enum values below; unknown is explicit. Do not silently reinterpret legacy statuses or digest algorithms.

| Dimension | Values / authoritative input |
|---|---|
| correctness | CORRECT, INCORRECT, PARTIALLY_CORRECT, UNVERIFIED, DISPUTED |
| contextCompleteness | COMPLETE, PARTIAL, MISSING, UNKNOWN; use existing coverage and verified full-context review |
| evidenceCompleteness | COMPLETE, PARTIAL, MISSING, CONTRADICTORY, UNKNOWN; exact quotation validation is necessary but not sufficient |
| legalForce | IN_FORCE, FUTURE, REPEALED, EXPIRED, ANNULLED, UNKNOWN; derive from evidence-backed legalValidity and explicit assessment date, not publisher version dates |
| applicability | VERIFIED, PARTIAL, UNKNOWN, NOT_APPLICABLE; reuse existing applicability, assessed for named facts, actor and jurisdiction |
| atomicity | ATOMIC, COMPOUND, UNKNOWN |
| uniqueness | UNIQUE, DUPLICATE, OVERLAPPING, UNKNOWN; duplicates require semantic review and canonical ID |
| logicalCompleteness | COMPLETE, PARTIAL, AMBIGUOUS, UNKNOWN; use existing semanticClaims when supported |
| productRelevance | per domain: DIRECT, CONDITIONAL, INDIRECT, CONTEXTUAL, IRRELEVANT, UNKNOWN |
| reviewStatus | computed PENDING, IN_REVIEW, PASSED, FAILED, STALE, BLOCKED from existing policy, ledger and results; do not store as editable claim |

Every assessed dimension includes a rationale, evidence/passage IDs or explicit missing-source references, reviewer session and result reference, proposition digest, dependency digests, policy/schema versions and as-of date. Distinguish machine-derived facts from independent semantic judgments. COMPLETE is only for a stated reviewed scope; do not claim exhaustive law coverage. A material unresolved exception prevents an unqualified correctness assessment of the whole rule. Keep disagreements visible and prevent optimistic last-writer-wins; unresolved conflicts stay disputed/unknown. A changed relevant digest invalidates the affected semantic assessment.

Separate legal sector applicability from product relevance. Reuse applicability's supported legal predicates; optional sector classifications should carry versioned NACE-BEL codes, joint committee IDs, activities and actor types, with evidence or unknown status. NACE and PC/CP codes are not standalone legal triggers. Use a stable product-domain registry with construction as current, future domains as uncommitted; absence means UNKNOWN, not irrelevant. Keep phase/priority operational, never weaken policy by lowering priority. No new core schema version unless new substantive fields are necessary; preserve old digests or define a new documented version and require new review.

## Findings and remediation

Reuse existing severity, affected path, evidence, disposition and resolution fields. Add optional structured subcodes through a versioned schema; map to existing primary codes so older results stay valid.

| Existing code | Proposed subcodes |
|---|---|
| EVIDENCE | MISSING_SOURCE, INSUFFICIENT_EVIDENCE, EXTRACTION_ERROR |
| COVERAGE | MISSING_CONTEXT, MISSING_DEFINITION |
| EXCEPTIONS | MISSING_EXCEPTION |
| CONDITIONS | MISSING_CONDITION |
| MODALITY | INCORRECT_INTERPRETATION |
| CURRENCY | OUTDATED_LEGISLATION, INCORRECT_LEGAL_FORCE |
| ACTOR / SCOPE | INCORRECT_ACTOR / INCORRECT_SCOPE |
| QUANTITY / TIME | INCORRECT_QUANTITY / INCORRECT_TIMING |
| LOGIC | AMBIGUOUS_LOGIC |
| AUTHORITY | AUTHORITY_MISMATCH |
| ATOMICITY | NON_ATOMIC |
| GRAPH | DUPLICATE, MISSING_DEPENDENCY |
| RELEVANCE | OUTSIDE_PRODUCT_SCOPE |
| EVIDENCE / AUTHORITY | CONTRADICTORY_SOURCES, with existing CONFLICT disposition |

STALE_REVIEW is a computed state/reason rather than a legal finding. Allow multiple findings per record. Relevance-only findings are not legal correctness defects; if a proposition falsely claims construction applicability, that is a separate SCOPE defect. Preserve open material findings, evidence and resolution history.

Route incorrect/incomplete claims to correction/full-context review; missing sources to acquisition; outdated claims to historical/successor verification; duplicates to semantic merge; valid context/future-sector records to explicit classification; genuinely irrelevant or non-substantive content to excluded retrieval. Missing evidence is not a reason to fabricate a claim. Use claims/fences and independent final-digest reviews; no fabricated attestations, no bypass of existing policy 2.1.0 or subsequent stricter policy.

## Legacy rejection reconciliation

First generate a read-only inventory pinned to main, including full ID, current digest, priority, lifecycle, formal status, decision notes/report, candidate reasons and unresolved evidence. The 12 December snapshot had 1,209 rejected records, including 96 P0/P1; these are reference counts only, recompute at execution. Mechanical classification of notes is a triage suggestion, never a legal finding or approval. Keep unmatched/ambiguous reasons UNKNOWN; report them. Review P0/P1 rejected records first, then remaining records by material construction relevance. Do not force irrelevance into actionable claims. Preserve original REJECTED decisions as immutable history; only an authorized independent reviewer may record a new formal decision through the existing process. No blanket reset or bulk promotion. A migration or status-only change must not make a record factory-ready. A legal correction requires new digest and independent review, with existing graph/evidence checks. Retain historical or replacement relationships and source versions.

## Agent retrieval and metrics

Generate compact, deterministic, searchable proposition metadata rather than loading the full corpus. Include ID, title, legal actor, authority, jurisdiction, applicable dates, per-domain relevance, quality/readiness, restrictions, dependencies and pointers to original JSON/evidence. Follow graph edges and source references on demand; use the full-context bundle for review. Avoid replicating the source archive or embedding private data. Do not infer applicability from search rank or relevance.

Define separate computed retrieval modes: actionable research (active, factory-ready, legal applicability confirmed for the scenario, in force as of query date, evidence/context adequate); contextual research (verified legal content with explicit actor/sector limits; not a duty of the user); historical research (explicit past period and successors); restricted research (unverified, disputed, stale, blocked or rejected; reviewer-only/diagnostic, never affirmative advice); excluded irrelevant/non-substantive. Under the existing gate REJECTED stays restricted; contextual release requires independent reassessment and a versioned policy decision, not a bypass. No mode is a compliance certification or permission to create an executable rule; ADR 0025 still applies. Unknown facts cannot yield a compliance pass or fail.

Report counts/denominators per dimension, explicit unknowns, rejected-reason coverage, verified vs suggested classifications, open material findings, stale assessments, evidence/graph checks, restricted reasons, duplicate dispositions, readiness by domain/priority, and residual major defects in independent audits with sample size and uncertainty. Distinguish correctness assessment coverage from measured accuracy. Raw proposition count and reduced rejection count are not performance targets.

## Ordered implementation tickets and acceptance

| Ticket | Deliverable | Acceptance |
|---|---|---|
| LR7-A | Read-only inventory and assessment schema/version decision | Pin baseline; reconcile every rejected ID; legacy schema/results and digest fixtures unchanged; no mutations |
| LR7-B | Versioned assessments, subcodes and quality projection | Multi-dimensional fixtures; missing/unknown preserved; scope-only rejection not incorrect; conflict and stale dependency detection; policy unchanged |
| LR7-C | Rejected P0/P1 triage and pilot | Recompute population; inspect primary evidence and context; independent assessments; no auto-promotions; account for every selected ID |
| LR7-D | Remediation and remaining rejected inventory | Prioritize material construction defects, missing sources and stale reviews; explicit deferral of future domains; preserve history and graph; independent final review |
| LR7-E | Compact retrieval index and query filters | Deterministic output; domain/date/actor filtering; test that incorrect, stale, rejected and disputed records cannot support affirmative answers; valid contextual and historical records labelled |
| LR7-F | Factory metrics, local/remote interface and CI | Reuse existing allowlisted remote operations or versioned additions; schema validation, fenced requests, append-only results, deterministic reports and lightweight synthetic tests; no model calls in CI |
| LR7-G | Independent scenario audits and rollout | Test positive/negative/unknown facts, cross-industry relevance, missing context, future/repealed versions and conflicts; report residual defect rates; aim below 1% in representative P0 audits, not a guaranteed accuracy claim |

Start LR7-A now without interrupting LR5. Each ticket has an isolated PR, exact baseline and actual validation report; update this status only for completed work. Before release of a new retrieval mode, reconcile the policy and historical review compatibility. No future-sector feature work or bulk source acquisition is authorized.

## Temporal validity of immutable assessments

The quality projection includes `temporalValidity` for each validated sidecar: legal applicability date, linked review completion date, source verification date (unknown/null unless separately attested), bound proposition legal-validity verification dates, known transition boundaries, evaluated date, status and reasons. For legacy sidecars, cross-date reuse requires explicit verified temporal coverage of the record and bound dependencies, an unchanged source/dependency/proposition/policy binding, no crossed boundary and no unresolved transitional text. An unknown date or absent end/repeal coverage is not OPEN_ENDED. A projection does not rewrite `asOf` or the review result. LR7-C/D use the same validated projection predicate; old reports without temporal metadata retain the previous exact-date behavior. This is diagnostic temporal reuse, not a new approval or authorization of actionable retrieval. A newly acquired or unlinked legislative amendment still requires indexing and independent review; this increment detects transitions already represented in bound metadata, not arbitrary undiscovered legislation.

### Temporal blocker provenance

Cross-date reuse of legacy boundary dates, and all legacy dates used alongside explicit epochs, requires the same exact indexed source, digest, authority, verified status and version identity as explicit epoch evidence. A local evidence ID by itself is insufficient. A missing or mismatched indexed row blocks reuse; it does not change the recorded date, create a legal finding or establish a substitute date. Explicit OPEN_ENDED fields remain distinct from absent or UNKNOWN fields; any evidence IDs provided with such a field must also bind exactly. Existing exact-date semantics for legacy assessments without epochs are unchanged.

Each projection reports `temporalBlockersByProposition` for the bound records responsible for temporal blockers, with deterministic reason and field lists. This differentiates missing coverage or independent verification metadata from failed indexed evidence binding, known crossed boundaries and unresolved transitional text. Date-of-projection and review-completion blockers are assessment-level and remain in the overall reasons. The summary counts distinct bound record IDs per reason and field, not publications or repeated dependencies; these are investigation leads, not independently established legal defects. Compare current coverage only on the same corpus, policy, evidence-validation mode and projection date.

## Evidence-bound provision validity epochs

Optional proposition 1.2.0 `legalValidity.intervals` records explicitly reviewed half-open intervals `[from, until)` for the whole proposition's legal scope. Each carries separate legal force and application, a boundary kind (including amendment, partial commencement, suspension/resumption, transition, conditional commencement and historical version), and local evidence IDs. Those IDs bind the exact source digest, version and passage; a publisher's text-version period is not legal force. A null end is an explicit open-ended assertion, not a missing value. Use finite ends whenever only bounded coverage is evidenced. Conditions that have not been independently resolved require UNKNOWN application. Do not copy an instrument-wide date to an unverified provision or scenario.

The existing LR7 projection compiles these records once per proposition per snapshot and requires the original applicability and projection dates to lie within the same supported epoch. Overlapping competing epochs, coverage gaps, unresolved conditions, suspensions, and missing or non-primary archived evidence fail closed. Legacy transitional text continues to block reuse until independently resolved; existing legacy date fields remain supported and contradictions with those fields block projection. Source or dependency digest and policy changes continue to use the original freshness gates. Epochs are claims requiring independent semantic review, not automatic determinations from source metadata. This increment does not discover amendments or create a separate source-wide legal timeline registry; it represents source/provision evidence via the existing proposition bindings. No assessment or historical decision is rewritten.

### Persistent evidence-bound reuse interval

For an assessment whose proposition and every bound dependency have independently reviewed explicit epochs, the quality projection exposes `evidenceBoundReuseInterval` as a half-open date interval `[from, until)`. Its start is no earlier than the original applicability date and completion of the independent review. Its exclusive end is the earliest later known commencement, application, amendment, repeal, transition or other epoch boundary of any bound record, including the start of a competing future epoch. A null end represents explicitly open-ended reviewed epochs, not unknown coverage. The interval stays stable as the projection date advances inside it.

The projected interval is absent (null) for stale structural bindings, legacy-only coverage, missing or unverifiable evidence, competing active epochs, unresolved conditions or transitions, or a crossed boundary. It is not a cache key: each current projection must still validate the current proposition, dependencies, sources, policy, reviewer independence and requested date. It does not activate diagnostic temporal attestation sidecars or authorize retrieval, acceptance or rewriting an immutable assessment.

All epoch evidence, including evidence with a nonempty publisher version ID, must match the exact indexed passage, source digest, version, authority and verified source status. Index metadata restored from the source register must not hide a conflicting explicit value in an indexed passage. A publisher version identifier alone cannot prove legal force or support reuse.

### Temporal recovery discovery

The quality projection includes a diagnostic `temporalRecovery` report. It separates historical assessments with only temporal blockers from those with proposition, source, dependency or policy drift. It preserves all matching assessment IDs rather than assuming a newer review supersedes an earlier scope or finding. Counts distinguish assessment observations from unique propositions, including current evidence-bound reuse intervals. Candidate propositions are ordered by priority, and overlapping source groups support shared legislative evidence review. Source-group counts must not be added as distinct propositions.

Use the candidate assessment IDs as leads for independently verified temporal review. Recheck the current snapshot, source evidence, reviewer independence and exclusive claims before selecting up to ten assessments (at most one per proposition) for the existing temporal definition protocol. Discovery does not acquire a claim, confirm eligibility, validate missing dates, close findings, activate temporal attestations or promote retrieval. An epoch that claims application while its legal force is not in force is a temporal conflict and cannot establish reuse.

### Legacy archived snapshots without publisher version IDs

For independently reviewed explicit epochs and referenced legacy boundary dates, the projection accepts an unversioned evidence item when the exact indexed passage row has an explicitly empty publisher version ID, identical source ID and SHA-256, matching authoritative registry classification and verified status. It records `INDEXED_ARCHIVE_SNAPSHOT` as the binding kind. A missing row, different source or digest, nonempty indexed version, or unverified authority cannot use this fallback. The archived bytes and passage identify the text snapshot, not legal force or its applicability period. No version ID, assessment, digest, or legal date is backfilled. All existing temporal boundaries, independent review and freshness checks still apply; records without explicit coverage remain restricted.

## Explicit LR7 lifecycle reporting

New independent quality sidecars may declare `lifecycleStage` as `CLASSIFICATION`, `REASSESSMENT` or `INDEPENDENT_ACCEPTANCE`. Use the stage that describes the work actually performed through the existing fenced submission process; never rename sessions or rewrite old sidecars to assign a stage. Untagged history remains valid under the original contract and is reported separately. Stage observations are not proof that preceding stages occurred. Current stage coverage uses the unchanged digest, policy, source, dependency and temporal freshness predicate; full accounting requires explicit dimension coverage and no projected conflicts. UNKNOWN remains an assessed value, not verified legal correctness. Conflicting stage tags for the same result and proposition are ambiguous and cannot contribute to current stage counts.

LR7-D separately reports published finding-bound remediation results using the existing remediation claim and per-item mappings, including historical results and current changed digests. An explicit independent acceptance sidecar requires a clean FINAL_REVIEW PASS. Its checklist can be verified only with a published finding-bound current-digest remediation, a subsequent independent current assessment-linked pass, no adverse subsequent review and every existing acceptance diagnostic satisfied. The checklist is not a new approval gate, does not attest formal programme acceptance and never promotes retrieval. No prior result, assessment, digest algorithm, claim or legal decision is rewritten. Historical generic improvements without explicit claim mappings remain observations, not attributed LR7-D completion.

The explicit acceptance checklist additionally requires the qualifying subsequent final-review result itself to account for every core dimension and construction relevance with a known value, cited evidence and no dimension-specific missing source. Coverage from unrelated reviews cannot satisfy that requirement. Multiple sidecars for the same result can supply dimensions, but an unqualified observation of a dimension cannot be hidden by another sidecar. The existing overall conflict, temporal, evidence, independence and material finding checks still apply; BOUNDED material findings are not a clean pass. Remote submission refuses competing explicit lifecycle stages for one proposition within the same result. Older reports without per-result qualified coverage fail closed for this checklist. LR7-B/C/D Markdown summaries expose the distinct stage counts; LR7-B/C JSON additionally includes priority breakdowns. No lifecycle count attests formal programme acceptance.
