# Provision-level legislative timeline candidates

[ADR 0061](../../adr/0061-belgian-legal-knowledge-quality.md) · [Temporal attestation](temporal-attestation-contract.md) · [Source dependency discovery](source-dependencies.md)

The read-only Python API in `scripts/legalfactory/provision_timeline.py` supplies reusable, canonical event inventories for independent review. It does not create legal attestations or change the current assessment projection. An event is a recorded claim about a legal date, not proof of its meaning.

## Contract

- Timeline: schemaVersion 1.0.0, scope, events. The canonical ID is pt- followed by the existing Factory canonical SHA-256 of the normalized payload. Event and evidence order do not affect it.
- Scope: level INSTRUMENT, PROVISION or ACTOR; instrumentId is the exact registered archive source ID, target is a passage binding. PROVISION and ACTOR require the exact indexed article and locator; ACTOR additionally requires explicit actor and scenario conditions. Non-actor scopes use null actor and conditions. Source aliases, versions, language manifestations, articles and actor scopes are never automatically equivalent.
- Passage binding: sourceId, sourceSha256, versionId (explicit empty value permitted for unversioned archives), passageId, article, locator, indexedRowSha256. The row digest covers the metadata-restored row, including its text. Source and index authority, status and digest must agree. Only verified legislation or CAO is supported; other authority types remain outside this contract.
- Event: kind PUBLICATION, COMMENCEMENT, APPLICATION, AMENDMENT, SUSPENSION, REPEAL, TRANSITIONAL or IMPLEMENTING; date; until; evidence (nonempty passage bindings); related (exact related provision/source binding or null, required for amendment and implementing events); uncertainty (explicit text or null); rationale (recorded interpretation). All events refer to the exact enclosing scope. Separate scopes for distinct phases or conditions. Dates are ISO calendar dates; interval ends are exclusive. Unknown dates and unknown suspension/transition ends require uncertainty; null is never evidence of an indefinite interval. Publisher version dates are not legal dates.
- The API validates closed field sets, rejects duplicate events/evidence, and returns deterministic boundary candidates, unresolved events and conflicts. The query compares exact scope, with crossed boundaries in (start, end]. Multiple dates for a singular boundary are flagged for review, not resolved by recency.

## Integration and limits

Use the existing checked-out registry from queue.read_sources and metadata-restored passage rows from quality.index_passages, selecting the target, event evidence and related passage IDs. The binding helper constructs a reference from one such row; normalize validates the entire candidate; project revalidates it against the current snapshot before returning a diagnostic. Do not construct rows from untrusted input or use a stale source/index snapshot; archive/index validation is a prerequisite. Independent reviewers must read authentic publications, verify the semantic scope of every event and investigate incoming amendments, commencement, suspension, repeal, transitional conditions and implementing relationships, including those absent from the archive.

There is deliberately no publication or approval endpoint for this candidate format. A matching scope and absence of known boundaries do not establish completeness, current force, applicable actor obligations or assessment continuity. The existing fenced temporal attestation protocol remains the only route for reviewed temporal payloads. Future integration must bind the actual timeline digest to that independent review and complete dependency set; do not infer applicability from these diagnostic results. No real legal events or restored assessments are introduced by this change.

Synthetic regressions run with the existing source-dependency suite: python3 scripts/test-legal-source-dependencies.py.
