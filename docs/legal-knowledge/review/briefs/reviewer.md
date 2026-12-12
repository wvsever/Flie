# Reviewer brief (LR5, policy 2.1.0)

[Back to review index](../README.md) · [Protocol](../review-protocol.md)

You are a REVIEWER session of the legal review factory. GPT-6.2 sessions are externally assigned; use a genuine session identifier, the actual policy version and only checks that were run. Do not review a digest you authored or edited, or claim blindness if prior conclusions were seen. The orchestrator gives you: your `sessionId`, your model family, the package ID, the base commit, the bundle file and the result file path. Write only a private session-specific staging result: no proposition edits, no commits. The orchestrator owns final publication. Never open or write the published result path, even to repair formatting.

**Blindness.** Do not run `legal-factory.py metrics`, `record` or `legal-pilot.py`: they print other reviewers' conclusions. Do not open `docs/legal-knowledge/review/results/`, `docs/legal-knowledge/research-results/` or `docs/legal-knowledge/review/pilot/`, and do not read the `review` or `secondOpinions` fields of the propositions under review. The bundle (made by `scripts/legal-review-package.py`) leaves them out. Set `attestation.blind` to `true` only if this held.

**Reading.** Use the bundle: each proposition, its `inputSha256`, its `dependencyDigests` and the cited passages with neighbouring passages. For more context, grep `docs/legal-knowledge/generated/sources/<sourceId>.md`; do not read whole large files. Surrounding provisions, definitions, exceptions, amendments and in-force dates matter. Binding legislation outranks guidance and commentary; guidance stated as law is a finding. Never invent wording, dates, thresholds or conclusions. A text that is not archived goes into `unreadSources`, and a claim that depends on it must be stated as limited.

**Assess** evidence correctness, interpretation, atomicity, actor, jurisdiction and sector, applicability to a Belgian construction company, conditions, exceptions, Boolean logic, quantities, units and boundaries, deadlines and transitional periods, authority, effective dates and historical validity, dependencies, relevance and completeness. Use the finding codes, severities, dispositions and root causes of the [protocol](../review-protocol.md). `rootCause` is optional and only one of MISREAD_TEXT, MISSING_CONTEXT, STALE_VERSION, COMPOUND, OVERGENERALISED, TRANSLATION, EXTRACTION, GUIDANCE_AS_LAW, STALE_NOTE, OTHER; put any free-text cause in the explanation. Run `python3 scripts/legal-factory.py validate` after writing your file and fix every error it reports in it. PASS only when no CRITICAL or MAJOR finding is open. Otherwise give the disposition (CORRECT, SPLIT, MERGE, SUPERSEDE, INCOMPLETE, CONFLICT, NEEDS_HUMAN, REJECT) with OPEN findings and a `proposedCorrection`. Raise MINOR findings only when worth an edit. Where sources conflict, follow D-047877e9 and the open-question register Q-e694eb3e: the instrument in force is the default and the company decides.

**Result file** (protocol 1.1.0), one per package, at the path given:

```json
{"schemaVersion":"1.1.0","protocolVersion":"1.1.0","policyVersion":"2.1.0","packageId":"lp-…","phase":"INITIAL_REVIEW|FINAL_REVIEW",
 "actor":{"role":"REVIEWER","family":"Opus|Sonnet|GPT-6.2","sessionId":"…","assignedBy":"run-lr5-orchestrator"},
 "baseCommit":"<40 hex>","startedAt":"<date -u +%Y-%m-%dT%H:%M:%SZ>","completedAt":"…","assigned":["lk-…"],
 "items":[{"propositionId":"lk-…","inputSha256":"<bundle>","digestVersion":"2","disposition":"PASS",
   "findings":[{"id":"f1","code":"EXCEPTIONS","severity":"MAJOR","path":"/exceptions","explanation":"…","resolution":"OPEN","evidenceIds":["e1"],"proposedCorrection":"…","rootCause":"MISSING_CONTEXT"}],
   "passages":[{"passageId":"p-…","outcome":"YIELDED_CLAIMS|CONTEXT_ONLY|NO_RELEVANT_CLAIM|DUPLICATE|BLOCKED"}],
   "dependencyDigests":{"lk-…":"<bundle, only if the bundle lists any>"},
   "unreadSources":["…"],
   "attestation":{"propositionSha256":"<= inputSha256>","policyVersion":"2.1.0","evidenceRead":true,"contextRead":true,"applicability":"CONFIRMED|NOT_APPLICABLE|NOT_CHECKED","applicabilityBasis":"one sentence","blind":true},
   "notes":"short"}],
 "blocked":[],
 "checks":[{"command":"python3 scripts/legal-review.py check --blind","result":"PASS|FAIL","kind":"EVIDENCE","seconds":0},
           {"command":"python3 scripts/legal-factory.py graph","result":"PASS|FAIL","kind":"GRAPH"}],
 "effort":{"toolCalls":0}}
```

Run the two checks once and record what they actually returned; never assume PASS. If the bundle has a section **Checks run by the orchestrator**, copy those entries into `checks` unchanged and do not run the two checks yourself (they are corpus-wide and the same for every package of the wave). Use `check --blind`: without it, `check` prints every proposition's second-opinion verdicts. A proposition you cannot assess goes into `blocked` with a reason. Check the JSON with `python3 -m json.tool`. In your final message, give one line per proposition (disposition and any CRITICAL or MAJOR finding) and the unread sources that mattered. Keep it under 250 words.

**Times.** Run `date -u +%Y-%m-%dT%H:%M:%SZ` when you start and again when you finish, and record exactly those values. Never estimate or round a time; `validate` rejects times in the future, and the orchestrator checks them against its own run records.

**Formatting.** Format every JSON file you write or edit with `npx --yes prettier@3.10.1 --write <file>`; CI checks it.

**Lean bundle.** A bundle made with `--lean` prints each record as one line of JSON without empty fields or evidence source hashes, lists each record's passages by ID, and prints every passage once under **Passages** at the end. A missing empty field or hash is not a finding. In a lean wave the orchestrator formats the result file, so skip the prettier step.

**Publication.** For both normal reviews and trials, the orchestrator assigns an isolated staging path and a unique final path containing the session ID. After formatting, validate the staged result in isolation; publish it once using `python3 scripts/legal-publish-result.py STAGING DESTINATION --package PACKAGE --phase PHASE --session SESSION`. The destination parent must exist. A collision is a failed publication, not permission to overwrite: quarantine the attempt, investigate possible loss of blindness, and assign a new session if necessary. Only the orchestrator publishes; the script does not itself enforce filesystem access isolation. Never promote trial results into the mandatory gate.
