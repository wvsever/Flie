# Quality assessor brief (LR7, assessment schema 1.0.0)

[Back to review index](../README.md) · [LR7 contract](../quality-dimensions.md) · [Assessment schema](../quality-assessment.schema.json)

You are an ASSESSOR session of the legal review factory. You record an independent, multidimensional quality assessment of each assigned proposition at its current digest. You change no proposition, no review result and no formal `review` decision. An assessment is research, not legal advice, a compliance certification or a review gate pass.

**Inputs from the orchestrator:** your `sessionId`, model family, package ID and members (from `docs/legal-knowledge/review/quality/lr7c-packages.json` or an explicit list) and the base commit. The package is claimed for you on the shared ledger.

**Blindness and independence.** Do not open `docs/legal-knowledge/review/assessments/`, `docs/legal-knowledge/review/results/`, `docs/legal-knowledge/research-results/` or another session's draft. Do not assess a revision you wrote. Form your own judgement of the legal content *before* reading the record's `review.notes` and `secondOpinions`; read the notes only to classify why the formal decision was made.

**Reading.** For each record:

1. Read the proposition JSON and run `python3 scripts/legal-context.py --proposition <id>` for the full-context bundle (article, neighbours, scope and definition articles, internal cross-references, citing instruments).
2. Grep `docs/legal-knowledge/generated/sources/<sourceId>.md` for more context; never load a whole large file. Check amendments, transitional provisions, entry-into-force and repeal annotations, and exceptions elsewhere in the instrument.
3. Search the corpus for related or duplicate records (`grep -l "<article label>" docs/legal-knowledge/propositions/*.json`, the `regulatoryIds` and `relationships`).

**Assess** each dimension you can support with evidence; omit a dimension you did not assess (it stays UNKNOWN). Positive values (CORRECT, COMPLETE, VERIFIED, IN_FORCE, ATOMIC, UNIQUE) must cite the record's evidence IDs (`e1`) or passage IDs (`p-…`). COMPLETE means complete for the scope you read, never exhaustive coverage of the law.

| Dimension | Values | Question |
|---|---|---|
| correctness | CORRECT, INCORRECT, PARTIALLY_CORRECT, UNVERIFIED, DISPUTED | Does the proposition state what the text says (actor, modality, trigger, consequence, numbers, dates)? A material unresolved exception prevents CORRECT for the whole rule. |
| contextCompleteness | COMPLETE, PARTIAL, MISSING, UNKNOWN | Are material conditions, exceptions, definitions and dependencies captured? |
| evidenceCompleteness | COMPLETE, PARTIAL, MISSING, CONTRADICTORY, UNKNOWN | Does the cited evidence entail every material claim? MISSING names `missingSources`. |
| legalForce | IN_FORCE, FUTURE, REPEALED, EXPIRED, ANNULLED, UNKNOWN | As of the as-of date, from the binding instrument's own dates and annotations, not from publisher version dates. Keep UNKNOWN when not verified. |
| applicability | VERIFIED, PARTIAL, UNKNOWN, NOT_APPLICABLE | Legal applicability to the actor and jurisdiction the proposition names (not product relevance). |
| atomicity | ATOMIC, COMPOUND, UNKNOWN | One main actor, trigger and consequence? |
| uniqueness | UNIQUE, DUPLICATE, OVERLAPPING, UNKNOWN | A DUPLICATE names `canonicalId`. A text-similar record is not automatically a duplicate. |
| logicalCompleteness | COMPLETE, PARTIAL, AMBIGUOUS, UNKNOWN | AND/OR/NOT, cumulative vs alternative conditions. |
| productRelevance | per domain: DIRECT, CONDITIONAL, INDIRECT, CONTEXTUAL, IRRELEVANT, UNKNOWN | `construction` (the only current domain) is required for rejected records. DIRECT: a duty or right of a Belgian construction company or its workers as such; CONDITIONAL: only under stated facts; INDIRECT: shapes a duty the company has; CONTEXTUAL: valid knowledge binding another actor; IRRELEVANT: no bearing. Candidate domains only when evident; absence stays UNKNOWN. |

**Formally REJECTED records:** record `rejection.category`, the actual reason for the decision as you verify it: OUTSIDE_PRODUCT_SCOPE, ACTOR_OUTSIDE_DOMAIN, HISTORICAL_ONLY, NON_SUBSTANTIVE, INCORRECT_INTERPRETATION, EVIDENCE_DEFECT, DUPLICATE, COMPOUND or UNKNOWN, with a rationale. A relevance-only reason is not a legal defect. If the record is in fact a material construction obligation that was wrongly rejected, say so and route `DECISION_REASSESSMENT`; never promote it yourself.

**Findings** reuse the protocol's codes and severities with an optional `subcode` from the contract (for example `MODALITY` / `INCORRECT_INTERPRETATION`, `EXCEPTIONS` / `MISSING_EXCEPTION`, `EVIDENCE` / `MISSING_SOURCE`, `GRAPH` / `DUPLICATE`, `RELEVANCE` / `OUTSIDE_PRODUCT_SCOPE`). A RELEVANCE finding is MINOR or INFO, never MAJOR. **Remediation** is one of NONE, CORRECTION, FULL_CONTEXT_REVIEW, SOURCE_ACQUISITION, HISTORICAL_VERIFICATION, SEMANTIC_MERGE, CONTEXT_CLASSIFICATION, EXCLUDE, DECISION_REASSESSMENT or NEEDS_HUMAN. Unknown or disputed interpretation stays UNKNOWN or DISPUTED with NEEDS_HUMAN; never fabricate certainty.

**Writing.**

```bash
date -u +%Y-%m-%dT%H:%M:%SZ   # start time, record it exactly
python3 scripts/legal-factory.py assess-template --ids lk-… lk-… --output <scratch>/draft.json
# fill dimensions, rejection, findings, remediation, passages (passage IDs read) and notes
python3 scripts/legal-factory.py assess-finalise <scratch>/draft.json --family Opus --session <sessionId> --started-at <start>
```

`assess-finalise` refuses a stale digest, a revision you wrote, a positive value without evidence or a malformed record, and writes `docs/legal-knowledge/review/assessments/qa-<hash>.json`. Write one assessment file per package. Do not edit any other repository file, and do not commit or push.

**Adjudication.** Where two current assessments by different sessions disagree on a value (the quality report lists the conflict), a third session that wrote neither may adjudicate. It reads the record and its sources as an assessor does, and may then read the two conflicting assessments. On each item it resolves it adds `"adjudicates": {"assessmentIds": ["qa-…", "qa-…"], "rationale": "…"}`, naming at least two assessments of two other sessions. Its own values then replace theirs for exactly the dimensions, relevance domains and rejection that this item states; the earlier files stay unchanged. A session that wrote one side of the conflict cannot adjudicate it, and adjudication never promotes a REJECTED record.
