# Remote execution of the review factory through GitHub Actions

[Back to review index](README.md) · [Tooling](tooling.md) · [ADR 0060](../../adr/0060-remote-factory-execution.md) · [Agent instructions](remote/agent-instructions.md) · [Request schema](remote/request.schema.json) · [Response schema](remote/response.schema.json)

Status: built and tested on 12 December 2026 against a local stand-in for GitHub (a bare repository, a session clone that commits like a connector, and a runner clone that runs the workflow's command), including a pilot on P1-002. Merged on 12 December 2026 and checked live on GitHub the same day ([live check](#live-check-on-github)).

## How it works

| Step | Who | Where |
|---|---|---|
| 1. Write `factory-requests/<requestId>.json` | AI session, through its GitHub connector | Branch `legal-factory/requests/<sessionId>`, created from main |
| 2. Push starts the workflow | GitHub | `.github/workflows/legal-factory-requests.yml` (runs on ubuntu-24.04; not part of `ci.yml`). One run at a time; each run answers every request branch, the pushed one first |
| 3. Check out main, read request files as data, refuse a branch that changes other files | Workflow | `scripts/legal-factory-remote.py sweep --first <branch>` |
| 4. Validate against the allowlist and run the existing factory code | Workflow | `scripts/legalfactory/remote.py` |
| 5. Store `responses/<requestId>.json` and its files, once | Workflow | Branch `legal-factory/responses` (`remotestore.Store`) |
| 6. Read the response | AI session | Ordinary file retrieval |

Claims go through the same ledger as local work (`legal-factory/claims`). Publication builds `legal-factory/publish/<requestId>`; a session or the owner opens the pull request, and required CI and review gates apply as for any other change. A sweep every six hours, and `workflow_dispatch`, answers requests a failed run left unanswered and requeues expired leases.

## Operations

| Operation | Parameters (required in bold) | Result and files |
|---|---|---|
| `queue.build` | `scope`, `size`, `maxSize`, `includeRejected` | Package list; `queue.json` (the full deterministic queue, protocol 1.1.0) |
| `packages.find` | `queueRequestId`, `propositionIds`, `registerIds`, `priorities`, `researchBatch`, `withOpenFindings`, `limit` | Matching packages, and matching records that are not queued, with readiness reasons and open findings |
| `packages.define` | **`propositionIds`** (1 to 25), `label` | `package.json` with ID `pilot.package_id("remote:<label>", …)`, for follow-ups of records that are no longer queued |
| `claims.claim` | **`packageId`**, **`role`**, `queueRequestId`, `ttl` | `fence`, claim; STALE if a member changed since the package was built |
| `claims.renew` / `claims.release` | **`packageId`**, **`fence`**, `ttl` / `reason` | Ledger revision |
| `claims.complete` | **`packageId`**, **`fence`**, `blocked` | Advances to READY and completes in one transaction; STALE if a digest changed other than by this improver's own recorded correction |
| `claims.status` / `claims.expire` | `packageId` / none | Live, expired and stale claims, own claims, summary / requeued leases |
| `bundle.context` | `propositionIds` or `packageId` (+ `queueRequestId`), `budget` | `context/<id>.md` from `legal-context.py --proposition` |
| `bundle.review` | `propositionIds` or `packageId`, `lean`, `withFindingsFrom`, `includeChecks` | `review-bundle.md` from `legal-review-package.py` (blind unless `withFindingsFrom`) |
| `source.passages` | **`passageIds`** (up to 50) | `passages/<id>.txt` from `legal-index.py --passage --source` |
| `source.context` | **`sourceId`**, **`passageIds`**, `budget` | `source-context.md`: surrounding provisions, definitions, amendments, cross-references |
| `source.search` | **`query`**, `sourceId`, `limit` | `search.txt` |
| `improvement.plan` | **`packageId`**, `queueRequestId`, `followUp` | IMPROVE, NO_EDIT, RECHECK, EXCLUDED per member; `plan.json` with the improvement package |
| `submit.result` | **`fence`**, **`result`**, `propositions` | Staged result (and corrected records) on the response branch |
| `validate.propositions` | `propositionIds` or `propositions` | Digest and validator and graph problems per record |
| `validate.digests` / `validate.results` / `validate.graph` | IDs / package / `limit` | Current digests / result-file problems and stale items / `graph.json` |
| `checks.precheck` | none | The EVIDENCE and GRAPH check entries reviewers copy into results |
| `checks.duplicates` / `checks.impact` / `checks.stale` | `threshold` / IDs, `sourceIds`, `drift` / `priorities` | Advisory duplicates / records to review again / stale reviews and changed sources |
| `publish.prepare` | **`submissionRequestIds`**, `record`, `report`, `title` | Branch, commit, check outputs, compare URL and pull-request title and body |
| `publish.sync` | **`publicationRequestId`** | Merge of the latest main, regenerated navigation index, checks |
| `metrics.report` | `asOf`, `coverage` | Summary; `metrics.json`, `metrics.md`, `coverage-report.json`, `coverage-report.md` |
| `quality.report` | `asOf` | Retrieval-mode counts; `quality-report.json`, `quality-report.md` (LR7, read-only) |
| `retrieval.query` | `asOf`, `domain`, `modes`, `text`, `actor`, `priorities`, `registers`, `propositionIds`, `includeForceUnknown`, `limit`, `navigate` | Compact records with their retrieval mode at `asOf`, and neighbours of `navigate` records (LR7, read-only; only ACTIONABLE supports an affirmative answer) |

Status values: `OK`; `INVALID` (schema, allowlist or parameter); `NOT_FOUND`; `CONFLICT` (claim, stale fence, expired lease, duplicate submission, self-review, existing branch, merge conflict); `STALE` (a digest changed); `FAILED` (validation or publication checks failed); `ERROR` (a defect in the executor). A tool that runs too long is answered FAILED (`TIMEOUT`). A request whose files another request stored first is answered CONFLICT (`ALREADY_STORED`). Any other infrastructure failure, such as an unreachable remote, leaves the request unanswered so that the next run retries it.

## Integrity rules

- **Idempotency and serialisation.** Runs never overlap, and a response is written once. Ledger transitions store the requestId, so a claim, renewal, release or completion whose response was lost is answered from the ledger (`replayed: true`, or the STALE outcome it recorded) instead of being repeated; a requestId another session recorded is refused (`REQUEST_ID_REUSED`). A publication whose response was lost is answered from its branch. A staged result name is also a write-once marker, so two submissions of one result name cannot both be staged.
- **Fencing and leases.** Submissions need the live claim's fence, the right role and an unexpired lease. A re-claim gets a new fence, so an old holder is refused.
- **Pinned digests.** Every item's `inputSha256` must equal both the claimed digest and the current main digest. Publication checks again against the latest main, so a session that read an older revision cannot overwrite a newer one; guard rule (c) checks the same in CI.
- **Separation of duties.** A reviewer may not review a digest it wrote (`protocol.writers` over main and staged results). The readiness gate (`protocol.evaluate`) and the review policy are unchanged; a GPT-6.2 or Sonnet review counts only where policy 2.1.0 says so.
- **Append-only history.** Result files are never replaced; a duplicate submission is refused. Publications regenerate the navigation index and pass guard, result, graph, navigation-index and evidence checks before anything is pushed.
- **No arbitrary execution.** The job checks out main. Request files are parsed as JSON with a 4 MiB limit. Parameters are checked against fixed patterns, and only repository scripts run, with argument lists built from checked values. `publish.sync` refuses a publication branch that changes anything but propositions, results, research reports and the generated index before it runs anything (`BRANCH_NOT_PUBLISHABLE`).

## Limitations

- Session IDs and model families are declared, not authenticated, as in orchestrator-written results. Push access to the repository is the trust boundary: GitHub takes a push-triggered workflow's definition from the pushed branch, so until the owner adds the rulesets of [ADR 0060](../../adr/0060-remote-factory-execution.md#owner-actions) (owner action 2), a person who can push can change the workflow on a request branch or write the response and claim branches directly. CI on the publication pull request re-checks everything either way.
- A pull request needs a person or a session to open it, because pushes made with the workflow token start no workflows. The response gives the title, body and compare URL.
- Runs are serialised, so a busy period queues requests. Responses take one to three minutes when nothing else is running: runner start, a blob-less clone of main, then seconds per request with warm caches. A cold cache adds about two minutes for context extraction and one for evidence validation; a publication runs the full evidence check in a fresh worktree. The workflow keeps the pdftotext cache (`.cache/legal-index`) between runs and shares it with that worktree; measured locally, the check takes about 18 seconds with it and about 79 seconds without it (75 seconds in a run before the cache was kept).
- The response branch keeps every bundle; the owner may prune it, since responses are a cache and main holds the record.

## Pilot

Run on 12 December 2026 against the local stand-in, with the real corpus at this change's base commit. Session `claude-p1-002-pilot` (Opus) used only request files; the executor ran the workflow's command on a separate runner clone. Measured times are wall-clock times on the session container.

| Step | Request operation | Outcome |
|---|---|---|
| Find P1-002 work | `packages.find` `researchBatch: p1-002` | 164 records; 15 queued packages; 58 not queued. `lk-ad49bad6` (factory-ready) had two OPEN MINOR TIME findings from reviews r82-a and r82-b; 5 s |
| Package and claim | `packages.define`, `improvement.plan`, `claims.claim` IMPROVER | Plan: `lk-ad49bad6` IMPROVE, `lk-d7e5b888` NO_EDIT; fence 1 |
| Context | `bundle.context`, `source.passages` | The first `source.passages` call returned NOT_FOUND: `legal-index.py --passage` needs `--source`. Fixed in the same change (the executor now resolves the source) and re-run |
| Correction | `validate.propositions`, `submit.result` | The repeal of art. 4 of the royal decree of 8 July 2025 now takes effect on publication of the royal decree of 17 December 2025 (art. 33, second paragraph; Gazette of 31 December 2025), and the Justel date of 1 January 2026 is named as an annotation. The conflict changes no behaviour and is recorded as documentation only. A second identical submission returned CONFLICT `DUPLICATE_SUBMISSION` |
| Publication | `publish.prepare` | Branch built from main; guard, results, graph, navigation index and evidence checks exit 0; 82 s (65 s evidence check). Main's navigation index was already stale and was regenerated |
| Completion | `claims.complete` | First run: STALE, because the claim pinned the digest that the session's own correction had replaced. Fixed (`own_improvements`) and re-run: OK |

| Final reviews | two separate sessions, `claude-opus-final-a` and `claude-opus-final-b` (Opus), each blind: `packages.define`, `claims.claim` REVIEWER, `bundle.review`, `bundle.context`, `source.context`, `source.passages`, `submit.result` FINAL_REVIEW, `claims.complete` | Both PASS on digest `6b164442…`, accepted at `fr-33ea2638-03d9-4b5e-b1c5-657be442fc44` and `fr-5d8ef4cc-e664-4cd2-8783-63c7b448b439`. One MINOR finding each (cite the report to the King's sentence that art. 4 "in geen geval in werking kan treden"; quote the chapter 4 heading), plus INFO notes, all left open. Session B's first submission was INVALID because `attestation.blind` was missing; the corrected one was accepted |
| Publication of the reviews | `publish.prepare` with both submissions, `fr-3028e3a9-49f2-4546-a67e-b2e135143f67` | Two result files; all checks exit 0; 73 s |
| Readiness and metrics | `packages.find`, `metrics.report` (`fr-3a976619-fb3c-437c-87d2-517b16444cfa`) | `lk-ad49bad6` is factory-ready on the new digest, and r82-a and r82-b are resolved. Ledger revision 6: 3 packages COMPLETE, none live or stale. 6761 records, 2179 factory-ready; 8 s |

The task named "ADR review consistency findings" for P1-002 too. No open finding of P1-002 records mentions an ADR, so the pilot handled only the VAT effective-date discrepancy; the owner should say which findings were meant. The pilot's commits (the correction and both publications) were merged with this change; the claims, requests and responses stayed on the stand-in.

### Live check on GitHub

After the merge, session `claude-live-check` pushed two read-only requests to `legal-factory/requests/claude-live-check`. The push started [run 48950294158](https://github.com/wvsever/Flie/actions/runs/48950294158), which finished successfully about two minutes later (cold caches, setup included). Both answers were stored on `legal-factory/responses`:

| Request | Operation | Outcome |
|---|---|---|
| `fr-4b5a9c6b-b785-4490-8c33-a294cb412292` | `claims.status` | OK in 1 s; the GitHub ledger is empty (revision 0), as expected before the first remote claim |
| `fr-53d95e67-7f84-463d-9d8f-9f58f37f76b3` | `metrics.report` (`coverage: false`) | OK in 57 s with a cold evidence cache; 6761 records, 2179 factory-ready, 4415 pending, 112 stale, the same as the stand-in after the pilot |

Claims, submissions and publication have not yet been run on GitHub itself.
