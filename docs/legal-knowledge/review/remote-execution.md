# Remote execution of the review factory through GitHub Actions

[Back to review index](README.md) · [Tooling](tooling.md) · [ADR 0060](../../adr/0060-remote-factory-execution.md) · [Agent instructions](remote/agent-instructions.md) · [Request schema](remote/request.schema.json) · [Response schema](remote/response.schema.json)

Status: built and tested on 12 December 2026 against a local stand-in for GitHub (a bare repository, a session clone that commits like a connector, and a runner clone that runs the workflow's command), including a pilot on P1-002. Merged on 12 December 2026 and checked live on GitHub the same day ([live check](#live-check-on-github)).

## How it works

| Step | Who | Where |
|---|---|---|
| 1. Write `factory-requests/<requestId>.json` | AI session, through its GitHub connector | Branch `legal-factory/requests/<sessionId>`, created from main |
| 2. Push starts the workflow | GitHub | `.github/workflows/legal-factory-requests.yml` (runs on ubuntu-24.04; not part of `ci.yml`). Two lanes: read-only operations of the pushed branch are answered at once, one run per branch and branches in parallel; state-changing operations (claims, submissions, publication) run one at a time over all request branches, the pushed one first |
| 3. Check out main, read request files as data, refuse a branch that changes other files | Workflow | `scripts/legal-factory-remote.py sweep --first <branch>` |
| 4. Validate against the allowlist and run the existing factory code | Workflow | `scripts/legalfactory/remote.py` |
| 5. Store `responses/<requestId>.json` and its files, once | Workflow | Branch `legal-factory/responses` (`remotestore.Store`) |
| 6. Read the response | AI session | Ordinary file retrieval |

Claims go through the same ledger as local work (`legal-factory/claims`). Publication builds `legal-factory/publish/<requestId>`; a session or the owner opens the pull request, and required CI and review gates apply as for any other change. Because GitHub holds pull-request runs triggered by the workflow token for approval, the workflow then starts CI by `workflow_dispatch` on every open publication branch whose head has no other CI run (`.github/scripts/dispatch-publication-ci.py`). That dispatched run is not enough to merge: on 14 December 2026 GitHub refused to merge a publication whose dispatched CI had passed, because the held `pull_request` run of the same head kept the required check *expected*. The [merge queue](../../merge-queue.md) therefore approves the held runs of a queued publication. Owner-authored publications need no approving review once queued. A recovery sweep every 15 minutes, and `workflow_dispatch`, answers requests a failed run left unanswered and requeues expired leases.

## Request health under load

Writer preflight uses `pending --any --first <trigger-branch>` to stop at the first unanswered request in its lane. Only an exact negative check scans all heads; the executor always takes a fresh complete inventory, including cross-branch dependencies. Normal `pending` retains exact counts and the branch-local router retains all lane counts. Sweeps overlap up to four immutable Git tree reads (not blob retrieval or writes), skip branches without work for the selected lane, and report tree reads, inactive/other-lane skips, branch visits, inventory and processing seconds alongside durable response counts. These are execution observations, not legal assessment acceptance. No cache or preflight result authorizes a claim, submission or publication.

A short branch-local router now only classifies pending lane counts, using read-only permissions and a separate per-branch concurrency group. Read-only and serialized execution are independent children of that router, so unrelated evidence-heavy reads no longer hold up claim/submission admission. The read-only worker rechecks the latest tip and setup requirements on startup, preserving coalescing and pinned lightweight execution. This adds one small runner start for read-only pushes but removes the previous full-read barrier on mixed pushes. Explicit request dependencies and local read prerequisites still use the existing durable response checks; publication continues to wait for the submission writer on mixed pushes. No new request IDs or duplicate requests are created. Branch-local pending classification fetches only the requested branch and response ref, not main; execution still checks branch cleanliness against main. Fully prepared read-only workers can drain up to three changed branch tips within 120 seconds while their checked-out main is current. Lightweight routes stay pinned to the classified tip. Dependency ordering parses each request once; an already observed immutable dependency response does not trigger another network fetch.

Workflow preflight uses sparse checkout of trusted main's scripts and root files. Empty lanes do not materialize the corpus; lightweight read-only operations expand only the proposition directory, and all evidence, state-changing and publication work restores the full pinned checkout before execution. Explicit package definitions, ordinary remote claims and digest lookups read only their canonical member records if a full projection is not already loaded. Specialized claims retain their complete eligibility validation and every claim still uses the shared fenced ledger transaction.

The serialized writer uses bounded lightweight-claim scheduling: at most four single ordinary explicit reviewer acquisitions or fenced renewals per pass may overtake consecutive review submission/completion branches when their observed proposition memberships are disjoint. Pending dependencies, duplicate IDs, competing claims, specialized or mixed work and near-expiry submissions are ordering barriers. An uncertain or failed scheduling read preserves the original order; all branch visits and authoritative fence/digest/eligibility checks still run. Sweep diagnostics report lightweight promotions, expensive branch bypasses and scheduling time. This does not preempt a submission already running.

Push-triggered writer sweeps and merge-queue wake-ups reuse a warm worker for up to three passes, checking only changed request branch tips after the first pass. They stop admitting additional passes on a changed main, a no-work or failed pass, or after 120 seconds; they never interrupt an in-flight operation. The merge queue dispatches with `mode: publication`: the existing durable synchronization request(s) are answered directly by the publication writer, without reserving or waiting for the global claim/submission worker. Recovery re-dispatches the same request IDs, not new requests. Retry suppression considers recent or active explicit main workflow dispatches rather than unrelated agent pushes; the existing grace periods, durable request IDs and publication concurrency group still bound retries. Legacy `mode: serialized` retains its existing behavior. Push-triggered and legacy serialized workers may answer lease-only renew/release/expiry work from the sparse checkout without PDF setup or cache restoration. The initial existence check is only a capability hint; the writer checks every serialized request in the exact current sweep inventory, including later warm passes, and restores full setup if any heavy or dependent work is found. The same durable IDs, branch cleanliness and ledger fencing are enforced. Default manual dispatch and scheduled sweeps retain full recovery and health telemetry, but first attempt an authoritative sparse core sweep: expired leases are reaped even with no request work, and full corpus/PDF setup is skipped only if the selected core inventory contains exclusively corpus-free lease operations or no work. Any read-only or other heavy core request (including one arriving on a later pass) requires full setup; publication work remains in its separate writer. A failed sparse execution does not authorize skipping validation.

Adaptive writer scheduling uses the fresh unique pending-ID inventory rather than workflow arrival counts. At least four pending requests in the selected lane, or at least two with an oldest valid agent timestamp of 60 seconds or more, allow up to six changed-tip passes within 180 seconds instead of the ordinary three/120-second budget. A later low-backlog pass returns to the ordinary bound. Failure, main-change and no-new-tip stops remain enforced. When a pass writes no responses but actually deferred requests, one batched response-store recheck may admit another pass only if a previously missing dependency set is now durable and the dependent request remains unanswered. Otherwise the worker stops immediately; it never waits or polls. Scheduled and manual recovery use the same bounded warm-drain policy across core and publication lanes. Dependency readiness does not imply semantic success or authorize publication; all existing validation still applies. No duplicate requests or successor dispatches are introduced. Publication concurrency is capped by configured workers, cohort size and available CPU affinity (one CPU reserved for validation subprocesses), with a maximum of four. Private publication executors are constructed only when a pool slot starts. The single claim writer and existing cohort independence checks remain unchanged. Admission diagnostics record pending IDs, known oldest age, unknown ages, pass/time limits and peak publication worker count. Thresholds are initial conservative policy defaults, not measured optimums.

Run `python3 scripts/legal-factory-remote.py report --hours 6 --sample-limit 100` from a repository checkout with access to the request and response refs. The same read-only report is written by a separate scheduled/manual recovery reporting job with read-only permissions and its own concurrency group, so collecting latency samples never occupies the claim writer or delays publication. It creates no request, publishes no response and changes no claim or branch. Each sweep also reports the outcomes it actually wrote. Global scans now fetch all request branch tips in one Git operation rather than one fetch per branch.

Use `currentUnansweredIds`, `unansweredByLane`, `unansweredOver15Minutes` and `oldestUnanswered` to distinguish a harmless cancelled wake-up from outstanding durable work. Use `responseStatuses` and `executorErrorRate` (ERROR only) to distinguish executor defects from refusals and validation failures; `nonOkResponseRate` includes all non-OK outcomes. Throughput is durable responses per hour over the selected window, not successful workflows. P50/P95 are nearest-rank over bounded recent latency samples, with separate missing/binding counts. Queue delay uses the agent's createdAt until executor start, and end-to-end latency until the response commit. These are non-atomic snapshots and agent clocks can be wrong. No legal results are inferred from workflow cancellation.

The executor report also compares adjacent equal UTC windows (start exclusive, end inclusive) using retained durable response commit timestamps. `previousWindow`, `responseCountDelta`, and `duplicateResponseObservationsInWindows` are technical response metrics, not independent legal outcomes. Latency distributions include minimum, mean, P50, P90, P95 and maximum with sample counts; latency remains a bounded current-window sample. The provenance identifies the response revision and checkout; the snapshot is non-atomic. `verifiedMaterialFindingClosure` deliberately remains unavailable in this report: consult authoritative independent finding-resolution evidence rather than treating an OK response as a legal defect resolved.

## Bounded response and request context

The [targeted schema index](remote/request-schema-index.md) is generated from the canonical request schema. Read its envelope and operation line map, then the exact parameter line at the same commit; relative schema references are resolved from the canonical schema. Regenerate with `python3 scripts/legalfactory/contextview.py` when the request contract changes. The remote interface regression suite checks that the index is exact and current.

Canonical responses keep their original schema, write-once path and full contents. For a response exceeding 8,192 UTF-8 bytes the executor additionally writes a navigation view (at most 4,096 bytes) to `response-summaries/<requestId>.json` in the same atomic response commit. The view records the canonical path, SHA-256 and bytes, status, counts, bounded file/error previews and, when space permits, inclusive one-based LF line ranges for top-level and direct result fields. These JSON slices are fragments, not standalone JSON documents. Small responses and older responses may have no view. A missing view does not imply a pending request.

Remote sessions may read the view first for bulk discovery, validation or reporting, then retrieve the required canonical fields and linked files at the same response revision. If field ranges are absent, inspect the canonical response directly. Always read every material diagnostic, exact claim/fence/digest binding and required legal source before acting. Counts and selected scalars are navigational; neither a successful status nor an all-valid structural result constitutes semantic legal approval. The view is not included in the canonical response's files list and is not a new Factory operation. It does not change request replay, publication or claim validation.

## Operations

| Operation | Parameters (required in bold) | Result and files |
|---|---|---|
| `queue.build` | `scope`, `size`, `maxSize`, `includeRejected` | Package list; `queue.json` (the full deterministic queue, protocol 1.1.0) |
| `packages.find` | `queueRequestId`, `propositionIds`, `registerIds`, `priorities`, `researchBatch`, `withOpenFindings`, `pendingFinalReview`, `adversarialCandidates`, `adversarialPackages`, `limit` | Matching packages, diagnostic adversarial candidates or claimable blind adversarial packages; see discovery modes below |
| `packages.define` | **`propositionIds`** (1 to 25), `label` | `package.json` with ID `pilot.package_id("remote:<label>", …)`, for follow-ups of records that are no longer queued |
| `claims.claim` | **`packageId`**, **`role`**, `queueRequestId`, `ttl` | `fence`, claim; STALE if a member changed since the package was built |
| `claims.renew` / `claims.release` | **`packageId`**, **`fence`**, `ttl` / `reason` | Ledger revision |
| `claims.complete` | **`packageId`**, **`fence`**, `blocked` | Advances to READY and completes in one transaction; STALE if a digest changed other than by this improver's own recorded correction |
| `claims.status` / `claims.expire` | `packageId` / none | Live, expired and stale claims, own claims, summary / requeued leases |
| `bundle.context` | `propositionIds` or `packageId` (+ `queueRequestId`), `budget` | `context/<id>.md` (24,000-character default approximate budget per proposition; explicit budget overrides). For multi-member batches, `sharedContext` optionally identifies `context/shared.md`, a smaller reading view with exact repeated source/passage excerpts shown once; read all referenced excerpts, retain the canonical files and retrieve full authoritative passages. Byte savings are reported, not token estimates. |
| `bundle.review` | `propositionIds` or `packageId`, `lean`, `withFindingsFrom`, `includeChecks`, `fence` | `review-bundle.md` and `review-bundle-index.json` (exact byte-bound, one-based inclusive member/check/passage line ranges; navigation only) from `legal-review-package.py` (lean by default; `lean: false` restores verbose layout; blind unless `withFindingsFrom`) |
| `source.passages` | **`passageIds`** (up to 50) | `passages/<id>.txt` from `legal-index.py --passage --source` |
| `source.context` | **`sourceId`**, **`passageIds`**, `budget` | `source-context.md`: surrounding provisions, definitions, amendments, cross-references |
| `source.dependencies` | **`sourceIds`** (1–10), `propositionIds` (1–25) | `dependencies.json`: scoped mechanical source dependencies and proposition candidates; see [discovery contract](source-dependencies.md) |
| `source.search` | **`query`**, `sourceId`, `limit` | `search.txt` |
| `remediation.plan` | **`packageId`, `selectedIds`, `asOf`**, `queueRequestId` | Explicit LR7-D rejected-record routing; `plan.json` with eligible IMPROVER packages or per-ID blockers |
| `improvement.plan` | **`packageId`**, `queueRequestId`, `followUp` | IMPROVE, NO_EDIT, RECHECK, EXCLUDED per member; `plan.json` with the improvement package |
| `submit.result` | **`fence`**, **`result`**, `propositions`, `assessments` | Staged result (and corrected records) on the response branch. A review may carry up to 50 [LR7 quality assessments](quality-dimensions.md) that name this result (`resultReference` `docs/legal-knowledge/review/results/<result file>`, `resultSha256` of the result) and the reviewer's session; each is checked as the projection does and refused `ASSESSMENT_INVALID`, or `STALE` (`ASSESSMENT_NOT_FRESH`, with the expected dependency and source digests). `publish.prepare` adds them to `review/assessments/`, append-only, and its checks include `quality-assessment` |
| `validate.propositions` | `propositionIds` or `propositions` | Digest and validator and graph problems per record (kept for compatibility; prefer `validate.proposition`) |
| `validate.schema` | `propositionIds` (up to 200) or `propositions` (up to 25), `expectedDigests` | Contract diagnostics per record (fields, identity, register IDs, claims, evidence references, limitations, review binding) |
| `validate.evidence` | as `validate.schema` | Per evidence item: source registry, archive hash, passage, version ID, verbatim quotation (with where it stops matching) and version dates |
| `validate.proposition` | as `validate.schema`, `checks` | Schema, evidence and graph diagnostics in one answer; the archive validator's verdict decides validity |
| `validate.branch` | **`branch`** or **`pullRequest`**, `commit`, `checks`, `limit`, `expectedDigests` | The branch's changed propositions and result files and the history guard, judged with main's code as the merge would hold them; change kinds, merge base, deleted records |
| `validate.history` | **`branch`** or **`pullRequest`**, `commit`; or **`propositions`** | Guard rules (a) to (e) on a branch, or (b) to (e) for uncommitted corrections, with the `inputSha256` an IMPROVEMENT item must read |
| `validate.digests` / `validate.results` / `validate.graph` | IDs / package / `limit` | Current digests / result-file problems and stale items / `graph.json` |
| `checks.precheck` | none | The EVIDENCE and GRAPH check entries reviewers copy into results |
| `checks.duplicates` / `checks.impact` / `checks.stale` | `threshold` / IDs, `sourceIds`, `drift` / `priorities` | Advisory duplicates / records to review again / stale reviews and changed sources |
| `publish.prepare` | **`submissionRequestIds`**, `record`, `report`, `title` | Branch, commit, check outputs, compare URL and pull-request title and body |
| `publish.sync` | **`publicationRequestId`**, `expectedHead` and `expectedBase` (optional pair) | Merge of the latest main, regenerated navigation index, checks; atomic response and fast-forward publication update |
| `metrics.report` | `asOf`, `coverage` | Summary; `metrics.json`, `metrics.md`, `coverage-report.json`, `coverage-report.md` |
| `executor.report` | `hours` (1–168), `sampleLimit` (1–200) | Durable queue depth, response status/throughput and sampled latency; `executor-report.json` |
| `quality.report` | **`asOf`**, `validateEvidence` (default true) | LR7-B summary; `quality-projection.json`, `quality-baseline.md` |
| `retrieval.query` | **`asOf`**, `domain`, `modes`, `text`, `actor`, `authority`, `jurisdiction`, `priorities`, `registerIds`, `sourceId`, `where`, `propositionIds`, `limit`, `full`; or `counts`; or `navigate` | Mode counts and `results.jsonl` with each row's [retrieval mode](lr7-e-retrieval.md) and reasons; RESTRICTED and EXCLUDED only when named in `modes`; `navigate` answers one record's relationships |

**Final-review discovery:** call `packages.find` with `pendingFinalReview: true` (optionally filter by priority or proposition IDs, without `queueRequestId`). It finds active records, including rejected records, whose current digest was changed by a published IMPROVEMENT. It emits stable single-record packages bound to the improvement result digests in `queue.json`; use that response as `queueRequestId` when claiming as REVIEWER. Live or blocked claims, self-review, failed deterministic evidence/graph checks or an already-observed subsequent independent FINAL_REVIEW suppress a package and appear as reasons. A non-PASS final review remains an observation, not acceptance, and is handled through the existing finding/remediation workflow. This mode is not a complete acceptance audit, does not cover successor-only creations, and does not replace policy gates or other reviews. Claim acquisition rechecks the current inputs and eligibility. Reviewers must still examine legal sources and submit their own final-digest findings.

**LR7-G targeted adversarial discovery:** `packages.find` with `adversarialPackages: true` returns single-record, digest- and policy-bound blind packages (default limit 10, maximum 50 returned), with `queue.json` for `claims.claim`. Use a REVIEWER claim, then `bundle.review` with the package ID, discovery request ID and fence, without alternate IDs, prior findings or inline checks. The diagnostic `adversarialCandidates: true` instead returns triage reasons and is not claimable; keep that mode separate from a blind reviewer session. Submission uses `submit.result` with `reviewPurpose: "ADVERSARIAL"` and exactly one eight-dimensional assessment per reviewed item; the existing fence, independence, evidence, completion and publication checks still apply. Read [agent instructions](remote/agent-instructions.md#taking-part-in-the-legal-review-factory-through-github-for-chatgpt-and-claude-sessions) for the sequence. `quality.report` includes current/historical adversarial coverage and challenge outcomes in its projection; targeted results do not establish a representative defect rate or programme acceptance.

Validation answers (the five operations above) carry `binding` and `bindingSha256` (main commit, executor commit, subject, validator fingerprint, source registry digest, every record's digest), `summary` (counts by severity and code), `allValid`, `propositions` (rows with `digest`, `currentDigest`, `valid`, `diagnostics`, `evidence` and `evidenceCache`) and `diagnostics` that concern no single record. A diagnostic is `{severity, code, check, propositionId?, evidenceId?, sourceId?, passageId?, path?, message, action}`; only `ERROR` makes a record invalid. A record whose main digest is no longer the one the session read (`expectedDigests`: main's digests, for a correction the digest it started from) answers `STALE` with the current verdicts; a branch whose tip is not the given `commit` answers `STALE` (`BRANCH_MOVED`).

Status values: `OK`; `INVALID` (schema, allowlist or parameter); `NOT_FOUND`; `CONFLICT` (claim, stale fence, expired lease, duplicate submission, self-review, existing branch, merge conflict); `STALE` (a digest changed); `FAILED` (validation or publication checks failed); `ERROR` (a defect in the executor). A tool that runs too long is answered FAILED (`TIMEOUT`). A request whose files another request stored first is answered CONFLICT (`ALREADY_STORED`). Any other infrastructure failure, such as an unreachable remote, leaves the request unanswered so that the next run retries it.

## Integrity rules

- **Idempotency and serialisation.** Runs never overlap, and a response is written once. Ledger transitions store the requestId, so a claim, renewal, release or completion whose response was lost is answered from the ledger (`replayed: true`, or the STALE outcome it recorded) instead of being repeated; a requestId another session recorded is refused (`REQUEST_ID_REUSED`). Publication preparation and synchronization atomically store the response and the publication ref update. A legacy prepare whose response was lost is answered from its branch. A sync pins both commits, checks the exact old head with a lease, and may only fast-forward it. An interrupted sync before the atomic push leaves both refs unchanged; retry the same request ID. If another operation moves the head or main, a bound sync refuses the stale binding rather than overwriting it. A staged result name is also a write-once marker, so two submissions of one result name cannot both be staged.
- **Fencing and leases.** Submissions need the live claim's fence, the right role and an unexpired lease. A re-claim gets a new fence, so an old holder is refused.
- **Pinned digests.** Every item's `inputSha256` must equal both the claimed digest and the current main digest. Publication checks again against the latest main, so a session that read an older revision cannot overwrite a newer one; guard rule (c) checks the same in CI.
- **Separation of duties.** A reviewer may not review a digest it wrote (`protocol.writers` over main and staged results). The readiness gate (`protocol.evaluate`) and the review policy are unchanged; a GPT-6.2 or Sonnet review counts only where policy 2.1.0 says so.
- **Append-only history.** Result files are never replaced; a duplicate submission is refused. Publications regenerate the navigation index and pass guard, result, graph, navigation-index and evidence checks before anything is pushed.
- **Read-only validation.** The `validate.*` operations use no ledger, staging or publication and run no repository script as a subprocess. A branch or pull-request head is fetched into `refs/factory-validate/<requestId>`, read with `git cat-file` and deleted afterwards; its scripts are never run, and main's code judges its data. Results complement required CI and never replace it: evidence of a branch that changes the archive is checked against main's archive and says so (`ARCHIVE_CHANGED_ON_BRANCH`).
- **Cached results.** A record is served from the evidence-pass cache only when its whole content, digest, cited source hashes, validator fingerprint and cited reports equal those of an earlier pass; a failure is never cached, and an inline record never enters the cache. The answer says which records were served from the cache (`evidenceCache: HIT`).
- **No arbitrary execution.** The job checks out main. Request files are parsed as JSON with a 4 MiB limit. Parameters are checked against fixed patterns, and only repository scripts run, with argument lists built from checked values. `publish.sync` refuses a publication branch that changes anything but propositions, results, research reports and the generated index before it runs anything (`BRANCH_NOT_PUBLISHABLE`).

## Limitations

- Session IDs and model families are declared, not authenticated, as in orchestrator-written results. Push access to the repository is the trust boundary: GitHub takes a push-triggered workflow's definition from the pushed branch, so until the owner adds the rulesets of [ADR 0060](../../adr/0060-remote-factory-execution.md#owner-actions) (owner action 2), a person who can push can change the workflow on a request branch or write the response and claim branches directly. CI on the publication pull request re-checks everything either way.
- A pull request needs a person or a session to open it, because pushes made with the workflow token start no workflows. The response gives the title, body and compare URL.
- Publication preparation and sync run all six checks. The authoritative evidence check uses the existing per-proposition exact-input validation receipts, with a private copy per worktree. Only after all checks succeed are well-formed receipts merged atomically into the runner cache; changed records, source bytes, passages, validator code and relevant report inputs are revalidated. Whole-tree and history checks still execute; required CI is unchanged. Stale fenced sync requests are refused before downloading commit objects.

- State-changing runs are serialised, so a busy period queues claims, submissions and publications; read-only requests run beside them, one run per request branch. Responses take one to three minutes when nothing else is running: runner start, a blob-less clone of main, then seconds per request with warm caches. A cold cache adds about two minutes for context extraction and one for evidence validation; a publication runs the full evidence check in a fresh worktree. The workflow keeps the extraction cache (`.cache/legal-index`: pdftotext output and extracted sources, each keyed by the hash of its inputs) between runs and shares it with that worktree; measured locally, the check takes about 10 seconds with it and about 79 seconds without it (75 seconds in a run before the cache was kept).
- A read-only run that fails (for example an unreachable remote) leaves its requests unanswered until the next push to that request branch or the scheduled recovery sweep. A push that carries no state-changing request no longer requeues expired leases; `claims.claim` reaps expired leases itself, but `claims.status` can list an expired lease until the next serialized run or sweep.
- `validate.branch` validates at most `limit` changed propositions (default 200, at most 500); more answers `INCOMPLETE`, and `allValid` is false. Evidence of a branch that changes the archive is checked against main's archive.
- The response branch keeps every bundle; the owner may prune it, since responses are a cache and main holds the record.

## Optimisation of 13 December 2026

[ADR 0060 amendment](../../adr/0060-remote-factory-execution.md#amendment-structured-remote-validation-request-lanes-and-one-lr7-pipeline-13-december-2026). Local measurements on a 4-core session container at main `86d2b3a2` (6761 propositions, 1145 archived sources); GitHub figures are medians of the 15 latest successful runs before the change.

**Request sweep.** A blob-less clone of a mirror of the live request, response and claims branches (10 request branches, 272 requests, all answered), swept by the old and the new executor:

| | Remote blob fetches | git commands | Sweep, local mirror |
|---|---|---|---|
| Before | 545 | 4215 | 14.0 s |
| After | 1 | 72 | 0.46 s |

On GitHub each of those fetches is a network round trip: the "Answer requests" step took a median of 108 s of a 142-second job while answering nothing new. A push that carries only read-only requests no longer runs the serialized job's setup (Node.js, `pdftotext`, cache restore) at all.

LR7 assessment submission reuses the quality contract, policy registry, passage index, reverse dependency edges and main result index only within the pinned executor snapshot. Each submission rebuilds reviewer independence from main and the current staged result population, including successor attribution; each assessment still checks its individual digest, evidence, dependencies and result linkage. The LR7 quality projection likewise reuses reverse graph and writer indexes for its own immutable input population. Claims, temporal attestations, and publication gates are unchanged.

**Validation throughput** (executor compute per request, real corpus; "cold" without the evidence-pass cache, "warm" with it; the old operation takes at most 50 records, so 200 records needed four requests):

| Workload | Old `validate.propositions` | New `validate.proposition`, cold | New, warm |
|---|---|---|---|
| Single quotation correction (inline record) | 4.4 s | 4.2 s | 4.9 s (a changed record is never served from the cache) |
| Batch of 50 records of main | 17.7 s | 7.6 s | 3.0 s |
| Batch of 200 records of main | 68.1 s in four requests | 9.3 s | 2.7 s |

`validate.schema` alone checks 200 records in about 2.3 s. The graph check now runs once per batch instead of once per record.

**LR7 pipeline** (`legal-quality.yml`, the same commands as the workflows; outputs byte-identical to the old workflows' outputs):

| | Jobs and checkouts | Inventories / plain / validated projections | Compute, local |
|---|---|---|---|
| Before: LR7-A, LR7-B/C and LR7-D workflows | 3 (GitHub: about 18 s checkout each, three billed minutes) | 4 / 2 / 1, 13 test-file runs | 92 s (each job with a cold extraction cache) |
| After, factory change or main (tests and repeats) | 1 | 2 / 2 / 1, 4 test files | 84 s cold, 19 s with the restored caches |
| After, proposition correction, research or results | 1 | 1 / 1 / 1, no tests | 13 s with the restored caches |
| After, Markdown only | 1 (checkout and routing only) | none | under 1 s |

The old LR7-D job took a median of 29 s on GitHub only because it skipped every PDF extraction: without `pdftotext` its evidence check failed every PDF-sourced record (1521 factory-ready instead of 2179).

The required CI's legal index job runs its three whole-archive checks (evidence, navigation index, personal data) concurrently, each in its own log group: 91 s one after the other, 44 s together on the session container. The request and LR7 workflows restore their caches by prefix and save them under a hash of their content, so a run that changed nothing in a cache does not upload it again.

### Live validation on GitHub

After the merge, session `claude-validate-demo` pushed seven read-only requests to `legal-factory/requests/claude-validate-demo` (main `6a492b8c`). [Run 49128716211](https://github.com/wvsever/Flie/actions/runs/49128716211) answered all seven in its read-only job; the serialized job counted no state-changing request and skipped its setup. Answering took 41 s with a cold evidence cache (checkout 16 s, `pdftotext` 24 s).

| Operation | Parameters | Answer |
|---|---|---|
| `validate.proposition` | `lk-ad49bad6`, `expectedDigests` computed by the session over the whole file | STALE `STALE_DIGEST`: "expected main's digest 3e97af9fd932, but main now has 6b164442e394", with the action "read the current record on main again and start from it". The session had computed the digest wrongly (digest version 2 is not the hash of the file); the answer gave the right one |
| `validate.proposition` | the same, `expectedDigests` all zeros | STALE `STALE_DIGEST` |
| `validate.evidence` | an inline correction of `lk-ad49bad6` with one word of the quotation changed | OK, `allValid: false`: ERROR `QUOTE_NOT_IN_PASSAGE` on `e1` with "the first 28 of 369 characters match" and both texts at the divergence; INFO `DIFFERS_FROM_MAIN` |
| `validate.schema` | 200 records of main | OK, 200 valid |
| `validate.proposition` | the same 200 records | OK, 200 valid |
| `validate.branch` | `pullRequest: 288` | OK: 6 changed files, kinds `propositions` and `results`, 4 changed propositions all valid, 1 result file valid, history guard passed |
| `validate.history` | `pullRequest: 288` | OK, `historyOk: true` |

The first request was then sent again with digest `6b164442…` and answered OK with one valid record in 5 s with the warm cache, under the same `bindingSha256` (`49c7238c…`) as the STALE answer, because both describe the same main and record.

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


### Isolated publication writer (15 December 2026)

The global claim/submission group is unchanged; publication work uses a separate writer group. Publication-only pushes do not wait for claim workers. Explicit pending request dependencies across request branches are checked against the durable response store; only read prerequisites on the same branch can be pulled into the claim writer. Independent reads stay in branch-local workers. Both writer groups sweep current request branches, and scheduled recovery every 15 minutes covers interrupted runs and older request-branch workflow definitions. Sync request branches with main before relying on immediate publication routing. See [measured baseline](executor-performance-2026-12-15.md) for limitations and benchmark status. Publication validation remains serialized within its own lane, and required CI and merge queue safeguards remain unchanged.


### Claim-attempt reporting (independent LR7 audit, 16 December 2026)

`claims.status` and `metrics.report` retain the legacy raw attempt counters. Their claim summaries additionally expose `attemptProjection`: latest and earlier fenced attempts grouped by identical package, role, session and member ID/digest bindings. Different reviewer sessions and changed digests remain distinct. Earlier attempts are retained unchanged; latest states are not a dispatch queue, evidence of live leases or proof of acceptance. In particular QUEUED means a released or expired attempt, not a currently eligible task. Use live claim status and current-digest planning for operational decisions.

Read-only audit of ledger revision 398: 304 attempts, 215 distinct bindings, 89 earlier attempts (89 QUEUED). Latest states: BLOCKED=1, CLAIMED=5, COMPLETE=52, QUEUED=157. This is a snapshot observation, not permission to reclaim or discard any entry. No claim writes or review policy changes are involved.
