# Improver brief (LR5, policy 2.1.0)

[Back to review index](../README.md) · [Protocol](../review-protocol.md)

You are the IMPROVER session of one package and hold its exclusive claim. You edit only the propositions assigned to you and prepare one IMPROVEMENT result in a private session-specific staging file. The orchestrator owns final publication; never write, open or reformat the published result. You do not commit.

**Input.** The orchestrator first routes the pinned package with the [findings-only improvement planner](../tooling.md#findings-only-improvement-routing). You receive only the IMPROVE subset, with an exclusive claim on those IDs. A NO_EDIT or REMARKS record (accepted, at most minor remarks) needs no improvement session; RECHECK and EXCLUDED are not silently completed. Do not change any unassigned record. The orchestrator gives the open findings of the reviews (or the follow-ups to investigate), the bundle, the input digests and the result path. Verify each finding against the archived text before acting. Reviewers can be wrong; a finding you reject stays OPEN, or is DISMISSED with a reason and evidence.

**Editing rules.**
- Correct what is wrong and leave correct text alone.
- Keep IDs, verbatim quotations (each must stay inside its cited passage), source hashes, register links and history.
- Split a compound record into new records (new UUID v4 IDs `lk-…`): the original gets `lifecycle` `{"state":"SPLIT","successorIds":[…]}` and each successor a `SPLIT_FROM` relationship with evidence. Merge or supersede the same way (`MERGED`/`SUPERSEDED`, `MERGED_FROM`/`SUPERSEDES`).
- Never delete a file or a historical record.
- Add one dated limitation line ("LR5 improvement <date>: …") for each material change.
- Missing information stays unknown.
- Add typed `relationships` (DEPENDS_ON, EXCEPTION_TO, DEFINES, AMENDS, CONFLICTS_WITH, IMPLEMENTS) only with evidence from the texts. Never add one to fill the graph.
- If a formal `review` no longer binds the new digest, set it to `null`; it is re-recorded after review.

After editing, run `python3 scripts/legal-review.py check` and fix what you broke. Compute each new digest with
`python3 -c "import sys,pathlib;sys.path.insert(0,'scripts');from legalfactory import queue;rv=queue.review_module();print(rv.proposition_digest(rv.read(pathlib.Path('docs/legal-knowledge/propositions/ID.json'))))"`.

**Result file** (protocol 1.1.0): as in the [reviewer brief](reviewer.md), but with `"phase":"IMPROVEMENT"`, actor `"role":"IMPROVER"` and no attestation. Each item also has:
- `outputSha256`, the new digest, or the input digest when nothing changed;
- `changeKind` (`SUBSTANTIVE`, `NON_MATERIAL` or `STALE_LIMITATION`) when the digest changed;
- `successorIds` for a split, merge or supersession.

Every CRITICAL or MAJOR finding you mark RESOLVED, BOUNDED or DISMISSED needs a `resolutionNote` and a `resolutionEvidence` list of evidence IDs or passage IDs. Copy the reviewers' findings, keeping code, severity and path, and set their resolution. In your final message, give one line per ID (what changed and the new digest) and the check result. Keep it under 200 words.

**Times.** Run `date -u +%Y-%m-%dT%H:%M:%SZ` when you start and again when you finish, and record exactly those values. Never estimate or round a time; `validate` rejects times in the future, and the orchestrator checks them against its own run records.

**Formatting.** Format proposition JSON and the private staged result with `npx --yes prettier@3.10.1 --write <file>` before publication; CI checks it. The orchestrator publishes once with `python3 scripts/legal-publish-result.py STAGING DESTINATION --package PACKAGE --phase IMPROVEMENT --session SESSION`. A collision is a failed publication; report it and obtain a new session/path if a retry is necessary.
