# LR7 source blocker diagnostics (ADR 0061)

The additive `sourceBlockerDiagnostics` field in LR7-B quality projection, LR7-C/D reconciliation and remote `remediation.plan` items is versioned independently (`sourceBlockerSchemaVersion: 1.0.0`). The existing `quality.report` remote operation returns the structured projection as `quality-projection.json`. Its existing request and response envelope is unchanged. The legacy remediation reason and existing claim, review, evidence, readiness and retrieval gates are unchanged. No historical assessment or result is rewritten.

Each observation includes code, propositionId, sourceId (registered or explicitly bound identity when known), sourceReference (original text), legalProvision (null when not known), dependencyPropositionId, scope, supportingEvidence, severity, recommendedResolution and classificationBasis. Multiple distinct observations are retained. The summary counts observations, not unique absent instruments. Do not equate any diagnostic with a legal conclusion or automatic remediation authorization.

| Code | Basis / independently actionable resolution |
|---|---|
| SOURCE_NOT_DOWNLOADED | Registered archive file absent from the checkout; acquire that file, not an assumption that the law does not exist. |
| SOURCE_NOT_INDEXED | Archive file present but per-source passage index empty or absent; rebuild index. |
| SOURCE_NOT_REVIEWED | Explicit unreadSources in a current linked independent review; review context. |
| SOURCE_VERSION_MISSING | Required source hash or publisher version not present under the registered identity/current index; locate correct version. |
| AMENDMENT_CHAIN_INCOMPLETE | Explicit independent finding subcode; verify the amendment chain. |
| IMPLEMENTING_INSTRUMENT_MISSING | Explicit independent finding subcode; identify/verify required implementing legislation. Not a claim that no instrument exists. |
| LEGAL_FORCE_UNVERIFIED | Explicit unknown legal-force dimension or incorrect-force finding; verify legal dates and transitions. |
| EVIDENCE_NOT_LINKED | Empty evidence, absent binding, or linked passage absent from existing index; repair linkage. |
| SOURCE_IDENTITY_UNVERIFIED | Source ID absent from registry, unresolvable textual reference or explicit independent finding; verify authoritative identity. |
| SOURCE_CONFLICT | Explicit contradictory-source finding or contradictory evidence dimension; resolve independently. |
| UNKNOWN | Legacy missingSources or missingSource with no granular observation; investigate before acquisition. |

Three additive finding subcodes allow independently reviewed semantic gaps to be named precisely without changing result format or digest algorithms. They require a linked finding naming a source or evidence. Older sidecars remain readable. Only current validated sidecars contribute review-reported observations; snapshot observations remain separate. Existing free-text sources are not guessed or fuzzy-matched. Unknown provision or identity stays null. A source may be present but unread, and absence from the registry alone is not evidence that archive content or legislation is missing. Scope is retained for future-domain gaps; diagnostic severity does not replace existing gating policy.

Regression tests: `python3 scripts/test-legal-lr7-source-blockers.py`. The LR7 quality pipeline runs them with the existing compatibility and deterministic projection checks.

## Historical source leads

The additive quality-projection field `historicalSourceBlockerObservations` retains review-reported source gaps from structurally valid but stale assessments of the **same proposition digest**, excluding reviews after the projection date. Each row is explicitly historical, includes its assessment ID, original as-of date and invalidation reasons, and sets `currentBlockerConfirmed` and `remediationAuthorized` to false. It does not replay physical archive/index/dependency observations or imply that a previously reported gap remains unresolved today. Use these leads to select independent source verification work; do not treat them as acquisition approval, current findings, retrieval eligibility or an IMPROVER claim input. Current `sourceBlockerDiagnostics` and existing gate behavior are unchanged. The summary separately reports historical observation counts and affected proposition counts.
