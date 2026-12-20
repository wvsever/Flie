# Legal intelligence production acceptance (baseline v2)

This evaluation is independent of the proposition author's expected outputs. No legal proposition,
assessment, source archive or Factory governance record is changed. Reference cases in
`scripts/legal-intelligence-acceptance.py` are synthetic; their expectations were researched
against legislative text and official administrative explanations, not generated from Flie.

The baseline covers all eight requested topics. It is not a verified production reference package:
some source locators are administrative explanations rather than consolidated statutory text,
and no independent digest-bound review or authenticated evidence bindings have yet been published.
The reference date is 19 December 2026. A later legal amendment must trigger re-verification;
do not silently reinterpret an existing reference version.

## Acceptance gates

All gates are conjunctive. A missing, skipped, cancelled, stale or unverified result blocks production.

| Gate | Required result |
| --- | --- |
| Reference integrity | Every case independently reviewed, source version and passage digests verified, facts and expected decisions bound to an immutable reference digest. |
| Scope | Every supported jurisdiction, regulated actor, topic, exception and relevant temporal boundary represented; unsupported scope explicitly excluded. |
| Legal correctness | 100% of evaluated reference decisions correct, including non-applicability narrowly limited to the obligation tested. |
| False authoritative answers | Zero, including wrong decisions, unsupported propositions, stale evidence, unresolved conflicts and restricted retrieval. |
| Retrieval precision | 100% of authoritative returned items relevant, current, eligible and correctly scoped; independently adjudicated relevance. |
| Coverage | 100% of the required verified reference inventory executed and all required obligations retrieved; an empty result never counts as success. |
| UNKNOWN | 100% of insufficient-information scenarios correctly abstain and identify necessary missing facts; no authoritative claim. |
| Traceability | Every authoritative conclusion bound to the exact proposition digest, authoritative passage, source version and applicability assessment. |
| Reproducibility | Identical canonical decisions, evidence and missing-fact sets over repeated runs on the same knowledge and implementation version. |
| Software | Exact tested tree passes hosted CI, grader regression tests, retrieval tests and implementation integration tests. |

Metrics must retain numerators and denominators, per-case failures and per-topic breakdowns.
Legal correctness is correct decisions / all required reference cases; coverage is executed
required cases / required cases, and required retrieved obligations / required obligations,
reported separately. Precision is independently relevant authoritative items / all authoritative
items returned. False authority is a count (and rate per authoritative answer). UNKNOWN handling
is correct abstentions with required missing facts / expected UNKNOWN cases. Reproducibility
is identical normalized repeated outputs / cases run twice. Zero denominator is not a pass.

## Hosted evaluation

The **Legal intelligence acceptance** workflow uploads the JSON verdict even when the software
check or explicit production gate fails. Pull-request runs validate baseline software; their
success is **not** legal production readiness. A manual workflow dispatch with
`require_production_ready=true` fails closed while the production blockers remain.

The report records the tested commit, tree and immutable reference content digest, separates
software results from legal evaluation, and records missing measurements as null rather than
fabricating a score. The current baseline deliberately marks every substantive case BLOCKED.

The grader's normalized result contract comprises `decision`, boolean `authoritative`,
`missingFacts` and `evidence` entries containing `propositionId`, `digest` and `passage`.
The expected decision and evidence whitelist must never be supplied to the system under test.
An integration must derive trusted evidence from the exact evidence-validating retrieval
projection for the scenario date, then independently verify that cited passages actually
support the decision; membership alone is not semantic entailment.

Before enabling a production gate, add a real adapter calling the trusted retrieval and
applicability engine, independently authenticate all reference cases, bind their statutory
versions and exact passages, grade complete outputs twice, and implement case-specific
relevance and obligation coverage checks. Add explicit actor mismatch, cross-region,
transition-date, exception and evidence-change cases where the baseline lacks coverage.
Bind the resulting verdict to the exact released software and knowledge versions. A separate
authorized release integration must require this verdict; this PR does not deploy software
or alter the existing release workflow.

No implementation author may self-approve the legal reference package. Changes to reference
expectations require independently reviewed evidence, not a failing software test. Preserve
Factory claims, immutable assessments and review protocols.

## Admission diagnostics and reference preparation (v2)

The canonical applicability engine and strict trusted retrieval have been merged. The
required CI legal index job now runs the acceptance baseline, including an actual call to
the public applicability entry point with an absent rule ID. This is a negative admission
control, not an evaluation of a substantive reference scenario. It reports the size of the
approved executable-rule catalog and verifies that the absent rule cannot emit an action,
deadline, or compliance assertion. CI publishes the baseline JSON artifact.

The dedicated acceptance workflow additionally runs the live corpus probe with evidence
validation enabled. It calls strict trusted retrieval twice on the same freshly computed
projection: without scenario facts in default mode, and in diagnostic mode. It requires
zero default results, complete diagnostic coverage of the corpus, no authoritative
records or withheld content in the diagnostic output, and an exact-scenario restriction
on every diagnostic record. An unavailable projection, incomplete scan or unsafe result
fails this workflow. Its statistics are admission-control measurements, not legal
precision or applicability correctness. No extra full corpus scan is added to required
legal CI. The dedicated workflow runs on relevant tooling changes or explicit dispatch.

The report now contains per-case digests, topic-level review backlog counts, explicit
coverage denominators and case-specific blockers. Five new reference candidates isolate
the no-subcontractor declaration threshold, multiple-subcontractor exception boundary,
and the historical change to the attendance threshold on 1 March 2016. Source leads:

- [Royal Decree of 27 December 2007, article 31 (consolidated text reproduction)](https://refli.be/fr/lex/2007003609)
- [Royal Decree of 21 December 2013, article 3 (amending text reproduction)](https://refli.be/fr/lex/2013207188)
- [Royal Decree of 15 February 2016, articles 1–2 (text reproduction)](https://refli.be/nl/lex/2016022061)
- [Federal employment authority explanation of the 2016 start-date boundary](https://werk.belgie.be/nl/news/aanwezigheidsregistratie-op-bouwplaatsen-verlaagd-drempelbedrag-vanaf-1-maart-2016)

These leads must still be bound to authenticated legislative versions and independently
reviewed. A further temporal review is required for the Programme Act of 30 May 2026,
articles 124–131, and the announced 1 April 2027 attendance transition; an administrative
announcement is not enough to establish the operative statutory interval.

Production is still blocked. The next integration requires explicit reviewed bindings
between each independently verified reference case and approved executable mappings,
including a reviewed input-field translation and expected outcome normalization.
Do not infer mappings from topic names, action strings or similar text. Never set
the reference outcome as an adapter input or treat the negative admission probe as
successful execution of an independently verified legal case.
