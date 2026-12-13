# LR2 — Proposition schema, versioning and legal graph

[Back to review index](README.md) · [Review protocol](review-protocol.md)

Status: schema 1.2.0 and the graph checks are implemented; no bulk migration has been performed. The graph, register, duplicate, impact, navigation, coverage and cost tooling is described in [tooling](tooling.md).

## Compatibility and migration

Extend the 1.1.0 proposition contract in a new 1.2.0 version. Keep reading/checking 1.1.0 while writers transition; do not make all existing files fail or rerun the entire corpus in every PR. Publish explicit schema versions and deterministic migration tests. Do not generate purported legal conclusions, new effective dates or relationships merely to fill fields. Optional fields are absent or UNKNOWN until researched. A migration that adds semantic content requires fresh review. Keep existing IDs and exact evidence checks. Make the migration idempotent and support dry-run, selected IDs/packages and an explicit bulk mode. Record migration/tool versions.

## Proposed fields (design contract, not implemented)

| Field | Contract |
|---|---|
| priority | P0/P1/P2/P3 or UNKNOWN; rationale and relevance to product |
| authorityType | Derived from cited source registry when homogeneous; MIXED/UNKNOWN otherwise. Each material claim retains its own evidence/authority. |
| applicability | jurisdiction, sector/PC, activity, actor and explicit status VERIFIED/PARTIAL/UNKNOWN; evidence references and limits |
| legalValidity | publication, entryIntoForce, applicationFrom, applicationUntil (exclusive), transitional provisions, repeal and verifiedOn; each known date must have evidence; distinguish unknown vs open-ended |
| relationships | typed, directed edges with target full proposition ID, supporting evidence IDs and explanatory note; unresolved targets tracked separately |
| semanticClaims | optional typed predicates/quantities and boolean expression trees alongside original prose; evidence per leaf and semantic validation status |
| coverage | conditions, exceptions, dependencies, annexes and contextual scope: COMPLETE/PARTIAL/UNKNOWN/NOT_APPLICABLE with justification and reviewed source references |
| reviewFindings | structured findings stored in revision-bound review results, not duplicated in the core claim; evidence, disposition and resolution |
| lifecycle | ACTIVE/HISTORICAL/SUPERSEDED/SPLIT/MERGED with structured successor edges and reason; distinct from formal review status |

Keep camelCase JSON. Specify allowed enum values, required properties and validation for any added field. Prefer references to canonical facts/units, not untyped arbitrary strings. Missing values never evaluate as false. No semantic expression may enter the runtime compliance engine through this workstream.

Illustrative quantity leaf (not an actual reviewed rule):

```json
{
  "fact": "contractValueExcludingVat",
  "operator": "LT",
  "value": 30000,
  "unit": "EUR",
  "evidenceIds": ["e3", "e4"]
}
```

Support AND, OR, NOT and explicit comparisons LT/LTE/EQ/GTE/GT with typed money (exact decimal or integer minor units), percentages, durations (calendar vs working days), units and fact catalogues. Separate trigger, applicability, exception and consequence. Preserve text and explicit uncertainty; not all legal clauses are safely formalizable.

## Planned quality assessment extension (LR7)

The [implementation contract](quality-dimensions.md) defines independent, revision-bound assessments stored in versioned review results; the generated quality projection is not a second editable source of truth. Reuse legalValidity, applicability, coverage, lifecycle, existing review findings and relationships. Do not modify the 1.1.0 or 1.2.0 digest rules, infer correctness from legacy REJECTED notes, or alter existing review history. A new core schema/digest version is required only if implementation adds substantive legal claims not expressible in 1.2.0.

## Revision-bound attestations

Keep existing formal review vocabulary and register linkage. Version the digest algorithm: reproduce legacy digests exactly, and define canonical serialization for the new contract (sorted object keys, stable arrays where order matters, UTF-8, no self-referential digest fields). Include all material claims, evidence identity and semantic/validity/relationship fields; exclude only documented operational metadata and derived publisher dates already independently checked. Changes to source hashes or meaning must invalidate dependent attestations. Never change legacy hash semantics silently.

Add reviewed proposition digest, digest version, reviewer model/session identifier and timestamp to new second opinions and formal review records, plus report reference. For CORRECTED record input digest and output digest distinctly; it is not an approval of the corrected version. Legacy opinions without a hash are historical only and do not satisfy the new gate. Record observed archive/source snapshot and verification scope. A final P0 agreement must reference the identical final digest by both authorized families. Review records must not be writable merely by a generator that labels itself a reviewer: use orchestrator session assignment, repository review and evidence logs, recognizing model identity is not cryptographically authenticated by schema alone.

## Legal relationship graph

| Edge | Direction / meaning |
|---|---|
| DEPENDS_ON | claim to required definition or prerequisite |
| EXCEPTION_TO | exception to general rule |
| DEFINES | definition to claim/concept it clarifies |
| SUPERSEDES | new claim to historical claim |
| SPLIT_FROM | atomic successor to compound original |
| MERGED_FROM | canonical successor to duplicate |
| AMENDS | proposition describing amendment to affected claim |
| CONFLICTS_WITH | unresolved competing reading (symmetric in derived view) |
| IMPLEMENTS | implementing provision to higher-level legal basis |

Store full IDs, never truncated IDs. Derive inverse navigation without duplicating editable edges. Validate target existence, no self-edges, duplicate edges, lifecycle consistency and acyclicity of replacement edges; legal reference/dependency cycles may be real and should be reported, not automatically rejected. Unresolved references are first-class gaps, not fabricated targets. Similarity/deduplication suggestions are advisory; different periods, parties and exceptions are not duplicates.

For splitting, keep original immutable historical meaning and link all new atomic successors. For merging, preserve all source evidence and the old IDs; choose a canonical successor only after semantic equivalence review. For new legislation, retain the old wording and its period, quote the successor version and record what changed. Do not rewrite past validity or delete old evidence.

## Acceptance

Test 1.1 compatibility; deterministic migration and digest; mutation of claims invalidates reviews; stale second opinion fails new readiness gate; missing target, self-edge and replacement cycle rejected; legal dependency cycle reported; explicit unknown dates; distinction of publisher dates vs legal application; exact decimal/boundary logic; no unsupported expression promoted. Generate graph and impact report from checked-in data without external API or runtime integration.
