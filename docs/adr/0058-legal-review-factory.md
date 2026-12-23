# ADR 0058 — Legal knowledge review factory

Status: accepted by the agent on 2026-12-10 at the owner's request ("Implement the Flie Legal Knowledge Review and Improvement Factory … LR1-A through LR4-B"). This is repository research infrastructure. It changes no application code, compliance rule, sign-in, session or personal-data handling, and it reverses no owner decision: Fable and Opus keep recording formal review decisions under [D-17105b00-3bfb-4133-9f07-1270a1caa43b](../decisions-details.md#d-17105b00-3bfb-4133-9f07-1270a1caa43b) and [D-9583b168-c77c-49d4-9987-ef999f187fab](../decisions-details.md#d-9583b168-c77c-49d4-9987-ef999f187fab). The plan is in [the review factory pages](../legal-knowledge/review/README.md).

## Context

About 6,000 authored propositions pass `legal-review.py check`: every quotation is found in the archived passage and every formal review binds the proposition's SHA-256. The check proves quotation and metadata, not meaning. Second opinions carry no digest, so it is unknown which revision they read. Compound propositions, duplicates and superseded versions have no structured links. There is no record of which passages a reviewer inspected, which findings were raised, or whether two reviewers agreed on the same revision.

## Decision

1. **Schema 1.2.0, compatible with 1.1.0.** `legal-review.py check` accepts both versions. A 1.2.0 file may add the optional fields `priority`, `authorityType`, `applicability`, `legalValidity`, `relationships`, `unresolvedReferences`, `semanticClaims`, `coverage` and `lifecycle`, and new second opinions and review records may add `digestVersion`, `sessionId` and `reviewedAt`. The contract is [proposition-1.2.0.schema.json](../legal-knowledge/proposition-1.2.0.schema.json). Missing optional fields mean *not researched*, never *false*. `legal-review.py migrate` rewrites selected files (`--ids`, `--package`) or, only with `--all`, every file to 1.2.0; it adds no legal content, supports `--dry-run` and is idempotent. Files are migrated when touched, not in bulk.
2. **Digest version 2.** The digest hashes the canonical JSON (sorted keys, UTF-8, compact separators) of the proposition without `schemaVersion`, `review`, `secondOpinions`, `priority`, `lifecycle` and the derived `versionStart`/`versionEnd` of each evidence item. For a record without the new semantic fields it equals the legacy digest exactly, so migration does not invalidate a review; any change to a claim, quotation, source hash, applicability, validity, relationship, semantic claim or coverage changes it. `priority` and `lifecycle` are operational: a relevance ranking or a superseded marker does not change what the text says.
3. **Review results bind a revision.** A factory review is recorded in a review result file under `docs/legal-knowledge/review/results/`, validated against [review-result.schema.json](../legal-knowledge/review/review-result.schema.json). Each item names the proposition, the input digest the reviewer read and, for an improvement, the output digest. The actor records role (REVIEWER or IMPROVER), model family and a non-secret session identifier. A model label is not authentication: independence rests on separate agent sessions assigned by the orchestrator and on repository review of the result file.
4. **Factory readiness is separate from formal status.** `PROPOSED`, `RESEARCH_REVIEWED` and `REJECTED` stay the only formal statuses. A proposition is *factory-ready* when its current digest has an independent PASS from an authorized reviewer (Fable or Opus) whose session did not make the last substantive edit, no open CRITICAL or MAJOR finding against that digest, valid graph links and an ACTIVE lifecycle. A P0 proposition additionally needs PASS from both Fable and Opus, in separate sessions, on the identical digest. A missing reviewer leaves the gate pending; it is never filled by a substitute name. The gate ignores every session that wrote the current digest or named the proposition as a successor in an improvement, counts open CRITICAL or MAJOR findings of an improvement at the current digest and blocked entries of any phase as objections, clears a non-PASS only by a later PASS of the same session on the same digest, and uses the stricter of the explicit `priority` and the level derived from register links (an explicit level orders review work but never lowers the gate; UNKNOWN never overrides a derived level).
5. **Typed relationships.** Edges are stored once, on the source proposition, with a full target ID and evidence. Replacement edges (`SUPERSEDES`, `SPLIT_FROM`, `MERGED_FROM`) must be acyclic; reference and dependency cycles are reported, not rejected. A split or merge keeps the original file, sets its lifecycle and links every successor.
6. **Deterministic queue and leases.** `legal-factory.py queue` builds review packages of at most 25 propositions from a snapshot of the propositions, sources and review results, ordered P0 to P3. Package identity is a hash of the protocol version, scope and sorted (ID, digest) pairs. Claims live in a JSON ledger with a compare-and-set revision and expiring leases; the improver of a package holds an exclusive claim, read-only reviewers do not.
7. **Fast CI.** CI runs synthetic-fixture tests of the factory and the existing full `legal-review.py check`. Factory commands that read the whole corpus (`queue`, `metrics`) are run by hand; CI never calls a model or a paid service.

Nothing in this workstream becomes an executable rule. A semantic claim is a research structure; [ADR 0025](0025-compliance-engine.md) still governs any rule.

## Consequences

Legacy second opinions without a digest remain visible history and do not satisfy the new gate. Review effort is measurable per package. Reviewers must record which passages they read; an empty coverage list is not evidence of completeness.

## Amendment: versioned review policy and LR5 rollout (accepted by the agent on 2026-12-10)

The owner accepted the pilot and asked for LR5 with these changes ("Do not use Fable. Token consumption is a major constraint."). This amendment replaces the hard-coded reviewer families of decision 4 and authorizes Sonnet as a factory reviewer under [D-837fb9d3-b08d-4746-a4c2-f556658b28f7](../decisions-details.md#d-837fb9d3-b08d-4746-a4c2-f556658b28f7). It changes no application code, sign-in, session or personal-data handling, and no compliance rule.

1. **Versioned policy.** The gate reads a policy file `docs/legal-knowledge/review/policy/review-policy-<version>.json`; the highest version is current. Each priority lists requirements (`families`, number of distinct `sessions`, `blind`) and an optional deterministic audit. Policy 1.0.0 restates decision 4 (P0: Fable and Opus; otherwise Fable or Opus). Policy 2.0.0:

   | Priority | Requirement |
   |---|---|
   | P0 | Two independent Opus sessions, each attesting a blind initial assessment |
   | P1 | A Sonnet (or Opus) review and a separate Opus verification |
   | P2 | A Sonnet (or Opus) review; an Opus audit for the 10% of IDs selected by SHA-256 of seed and ID |
   | P3 | As P2 with a 5% audit |
   | UNKNOWN | As P1 until a priority is derived |

   Fable is no longer scheduled. A gate met under an honoured earlier policy (2.0.0 honours 1.0.0) stays met for as long as the digest it bound is unchanged, so valid Fable attestations keep their effect and are never removed. Two Opus sessions are separate sessions of the same model family; they do not give the diversity of two families, and the documentation says so.
2. **Revision- and policy-bound results.** Results with protocol 1.1.0 name `policyVersion`; every qualifying review item carries a structured attestation bound to the digest it read (evidence read, context read, applicability `CONFIRMED`, `NOT_APPLICABLE` or `NOT_CHECKED` with a basis, blind initial assessment) and the digests of its material dependencies (`DEPENDS_ON`, `EXCEPTION_TO`, `DEFINES`). A changed dependency digest withdraws the readiness it supported. Free-text "Applicability checked: yes" is accepted only in 1.0.0 results.
3. **Explicit validation.** Readiness needs an explicit successful evidence validation and graph validation of the current digest. A missing result is *not validated*, never success. A 1.1.0 PASS names the checks it ran.
4. **Resolution evidence.** An improver that marks a CRITICAL or MAJOR finding RESOLVED, BOUNDED or DISMISSED gives an explanation and the evidence (evidence item or passage) it rests on, and classifies its edit as substantive, non-material or a stale limitation.
5. **Shared claim ledger.** Leases may live in a git-backed ledger on a dedicated branch; a push that is not a fast-forward is a compare-and-set conflict, so agents in separate environments share one authoritative ledger without a paid service. A `guard` check refuses changes that rewrite or delete review results or overwrite a proposition whose digest moved on `main` since the improver read it.
6. **Formal status unchanged.** Factory readiness, structural validation, semantic research review (formal `RESEARCH_REVIEWED`) and applicability verification are reported separately. Only Fable or Opus write the formal `review`, as D-17105b00 and D-9583b168 require; a Sonnet pass counts toward factory readiness under the policy and is otherwise visible history.

## Amendment: graph and register consistency, source impact, navigation, coverage and cost (accepted by the agent on 2026-12-10)

Research infrastructure only; no application code, rule, sign-in, session or personal-data handling changes.

1. `legal-factory.py graph` checks relationship integrity (missing targets, duplicate and reciprocal edges, replacement cycles, lifecycle and successor links, dependencies on records that are no longer ACTIVE, unresolved references) and the regulatory register (`regulatoryIds` and `review.registerId` against `docs/regulations-details.md`, index and details headings against each other, register text naming a replaced proposition). Errors fail; warnings are research gaps. All nine relationship types are already in the 1.2.0 schema and in `legal-review.py`; neither file changed.
2. `duplicates` suggests candidate pairs by text and passage overlap; it never merges. `impact --sources` and `impact --drift` list the propositions that need renewed review after a source changed, transitively through the dependency edges.
3. The proposition navigation index `propositions/README.md` is generated (`navindex`, `--check` for staleness) from the JSON records alone, replacing the hand-kept list that had fallen behind.
4. Passage coverage is tracked independently of proposition review: a passage counts as covered when a proposition or a review result touched it, and missing sources, extraction failures and unresolved interpretations are reported next to it.
5. Cost comes only from an orchestration run log (`docs/legal-knowledge/review/runs/*.jsonl`, source `"orchestrator"`). A metric whose inputs are missing reads `unknown`, never 0.

## Amendment — GPT-6.2 reviewer authorization, 11 December 2026

Accepted by the agent on 2026-12-11 at the owner's explicit request ([D-71f11da7-5866-4d58-82a5-06cf4aeb631d](../decisions-details.md#d-71f11da7-5866-4d58-82a5-06cf4aeb631d)). Policy 2.1.0 adds GPT-6.2 as a recognized independent reviewer and formal research-review family, and as an improvement actor. P0 still requires two blind Opus sessions; P1 and UNKNOWN require one Sonnet, Opus or GPT-6.2 pass plus a distinct Opus pass; P2 and P3 accept one Sonnet, Opus or GPT-6.2 pass plus the existing deterministic Opus audits (same seeds and rates). GPT-6.2 may add a review or objection at every priority. Existing policies and review records are honoured without rewriting history. No automatic external model invocation is added. Only actual, independent reviewer sessions can be recorded; an improver cannot review its own output. No change to production behavior or legal certification.

Acceptance: synthetic tests cover policy-bound recognition, unchanged P0 requirements and audit selection, distinct P1 sessions, material objections, formal-review eligibility, self-review exclusion, dependency changes and evidence/graph checks. CI must pass before merge.

## Amendment — one review when only a start date is added (23 December 2026)

Accepted by the owner on 23 December 2026 ([D-81b38daf-017a-4081-88eb-6cad2d4b34a9](../decisions-details.md#d-81b38daf-017a-4081-88eb-6cad2d4b34a9)). It takes effect when the pull request that contains it merges; reverting that pull request restores the full requirement.

Default search shows a record only when a sourced start date is recorded in `legalValidity`. On 23 December 2026, 1,117 of the 1,139 active P0 records that met the gate had no `legalValidity` (4,833 of 4,998 at all priorities). Adding a date changes the digest, so every review already made lapses. For P0 that means two new blind Opus reviews per record: 2,234 passes for text that has not changed.

A revision that only adds a start date is ready when all of these hold:

- Removing `legalValidity`, and the evidence that only `legalValidity` cites, gives exactly a digest that met the full gate and has no open objection. The Factory rebuilds and compares that digest; it does not rely on the improver's `changeKind`.
- `legalValidity` states a KNOWN `entryIntoForce` or `applicationFrom` with evidence. A known end date, a repeal, intervals or a transitional rule need the full review.
- One Opus session that neither wrote nor reviewed the earlier text, and did not write the date, passes the dated revision. It reads the whole record and checks that the source sets this date for this provision and this wording.
- Evidence, graph and dependency checks pass, and no objection is open on the dated revision.

A review that binds a dependency stays valid when that dependency only gained a start date. Otherwise dating one record would withdraw the readiness of the records that depend on it. The reviewer of the dependent record has then not seen that date.

Main risk: a wrong start date is seen by one reviewer instead of two. A date taken from the original act for a provision that was amended later would show a rule as applying too early, and default search would present it with that date. The dependency rule carries the same error to dependent records without a new review.

Unchanged: the requirements for the text itself, the formal status, REJECTED records, the exclusion of end dates, and the separate gate for runtime compliance rules. No record is dated or accepted by this amendment. Acceptance: `scripts/test-legal-factory-policy.py`, class `StartDates`.
