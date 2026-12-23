# Remote execution: dated evidence and measurements

[Remote execution](remote-execution.md) · [Back to review index](README.md)

Moved word for word from the remote execution page on 23 December 2026. These are observations of their own date, not operating instructions. Do not read this page by default.

## Verified reports, 21 and 22 December 2026

**Verified executor report sample hydration (22 December 2026; issue #1155).** PR [#1163](https://github.com/wvsever/Flie/pull/1163) batches sampled response paths at the pinned response tip and historical request blobs resolved from their exact commit trees. The existing per-request size and SHA-256 checks and missing-data diagnostics remain authoritative; batch transport failure falls back to the original reads. The synchronized-head [hosted CI](https://github.com/wvsever/Flie/actions/runs/50990524366) tested integration commit `2736741770e732af79a4e4bd4d6d7b207d1f072d` and passed 307 remote Factory tests. Its isolated cold-clone fixture hydrated four sampled responses and three existing request blobs in two batches, reproduced the original report including a digest mismatch and missing request, and verified fallback and unchanged remote refs. The independent [baseline receipt](https://github.com/wvsever/Flie/blob/legal-factory/responses/responses/fr-0739b6ae-8045-4c8f-a277-e3fd19256e07.json) ([run](https://github.com/wvsever/Flie/actions/runs/50989718444), executor `372fb428ce886f5899d63f2c6421e2d5c47f4f3e`) took 127 seconds in the executor and 151.697 seconds in the answer attempt. The [post-merge receipt](https://github.com/wvsever/Flie/blob/legal-factory/responses/responses/fr-0d8c65c7-4a2d-4c67-b5f1-d20ea8344a63.json) ([run](https://github.com/wvsever/Flie/actions/runs/50992190183), executor `3dceae12608c9756cb027fe08fa74c4bfdb479d7`) took 9 seconds and 11.008 seconds respectively. Both used `hours=24`, `sampleLimit=200` and sampled 200 responses in each adjacent window, with zero digest mismatches in both windows. Current-window unavailable counts were two and three respectively; previous-window unavailable counts were zero in both. The observed executor reduction is 92.9% (14.1× speedup), not a controlled identical-input benchmark or proof of CPU/memory savings. Runner scheduling and changing live windows remain separate variables. The original observation was 213 seconds. No resource-utilization measurement or live fetch count is inferred, and the synchronized-head CodeQL and wake-up failures are not counted as passed checks.

**Verified scoped executor resource observations (22 December 2026; issue #1165).** The merged partial implementation [#1174](https://github.com/wvsever/Flie/pull/1174) records Linux calling-thread and process CPU deltas, waited-child CPU deltas, and process/child lifetime peak RSS in durable responses. Its [hosted CI](https://github.com/wvsever/Flie/actions/runs/51006314235) passed on `251c03f2a8a336340fee2fe01cffe90601ba74e6`; other failed workflows are not counted as passed. The independent [allocation receipt](https://github.com/wvsever/Flie/blob/legal-factory/responses/responses/fr-9d0a6e31-4c28-4b9f-8a57-61f2c0d3e745.json) records 143,774,498 ns process CPU, 143,773,827 ns calling-thread CPU, 238,173,000 ns waited-child CPU and 50,044,928 bytes process peak RSS. The independent [post-merge executor report](https://github.com/wvsever/Flie/blob/legal-factory/responses/responses/fr-3b73c4ef-8a3c-4e8c-a9e1-2db1a406dce9.json) ([hosted run](https://github.com/wvsever/Flie/actions/runs/51032271581), executor `18c7bd4ebb63063b5308df53d258c041892800ff`, `hours=24`, `sampleLimit=200`) completed OK with reporting schema 1.7.0. Its current window contains 20 measured and 180 unmeasured responses; the previous window contains zero measured and 200 unmeasured responses. Both windows have zero request-binding mismatches; latency unavailable counts are five and zero respectively. For six issue-claim samples, process CPU P50 is 35.23 ms and maximum 143.77 ms; process peak RSS maximum is 53,256,192 bytes. The report's own execution records 4,442,565 ns process CPU, 9,944,488,000 ns waited-child CPU and 37,699,584 bytes process peak RSS. These are scoped observations, not whole-runner utilization or a controlled before/after benchmark. CPU deltas and lifetime RSS maxima are distributions only; overlapping process/child windows must not be added, and missing historical observations remain unavailable. `actualResourceUtilization` remains null. The existing deterministic resource, persistence and digest-binding regression coverage is retained.

**Historical publication recovery verification (21 December 2026).** The successful scheduled [run 50881458139](https://github.com/wvsever/Flie/actions/runs/50881458139), pinned to main `e68985e4cb1fdda2c1705742b4c87ac311dfda14`, produced [factory-operational-health artifact 17473845592](https://github.com/wvsever/Flie/actions/runs/50881458139/artifacts/17473845592). In `factory-publication-health.json` → `historicalContentReconciliation.rows`, the preparations `fr-56a7c801-2026-4b13-8c70-000000000047` (closed recovery PR #940, original merge #346 at `848ede9e150cbcd72915847d671af1fb4ef9a0b3`) and `fr-6a24c1b0-2026-4d13-8c70-000000000071` (closed recovery PR #901, original merge #284 at `d44285ae181572f19e917830e26ed7d9d43a577d`) both report `EXACT_CONTENT_IN_MAIN`, `EXACT_INTRODUCTION_LOCATED`, one matched path of one, and `DO_NOT_REPUBLISH_IDENTICAL_CONTENT`. Attribution is respectively `EXACT_CONTENT_ONLY` and `DIFFERENT_OR_AMBIGUOUS_TRAILERS`; neither establishes authenticated original preparation attribution. Original fences 121 and 63 are both `EXPIRED_FENCE`, claim state QUEUED, completion null, with `NO_SUPPORTED_EXPIRED_FENCE_COMPLETION`. This is a read-only non-atomic snapshot, not an instruction to complete a historical claim. Never reopen or republish identical results, impersonate the expired owner, or infer legal validity or finding closure. The independent tree, attribution and claim-state regression fixtures from #1052 and #1059 passed [main CI 50779431473](https://github.com/wvsever/Flie/actions/runs/50779431473) and [PR CI 50831796795](https://github.com/wvsever/Flie/actions/runs/50831796795), respectively. This report supplies the missing hosted historical-case verification for #976; the existing recovery and provenance safeguards are unchanged.

**Verified synchronized closure recovery (22 December 2026).** Trusted recovery initially deferred issue #1124 at `SyncReplayUnavailable:BLOBS` ([run 50971311217](https://github.com/wvsever/Flie/actions/runs/50971311217)). The original Git subprocess or validation failure was not retained in the redacted historical logs, so its exact cause cannot be established retrospectively. The [trusted queue](https://github.com/wvsever/Flie/actions/runs/50975257690/job/157370106127) subsequently closed #1124 at 05:12:56 UTC using the existing signed synchronization and exact-tree replay checks. After [#1150](https://github.com/wvsever/Flie/pull/1150) merged, [trusted group recovery](https://github.com/wvsever/Flie/actions/runs/50975280177/job/157381944628) closed #1125 at 05:18:26 UTC. Both closure events were attributed to the Actions bot; fresh immutable [#1124 status](https://github.com/wvsever/Flie/blob/e297454dbfa42782382c6e33952e43343f85e9fd/responses/fr-311e6d44-317b-44c9-85ae-f04b12a9c124.json) and [#1125 status](https://github.com/wvsever/Flie/blob/e297454dbfa42782382c6e33952e43343f85e9fd/responses/fr-311e6d44-317b-44c9-85ae-f04b12a9c125.json) receipts confirm `ISSUE_CLOSED` for their original COMPLETE submissions. Both closures preceded the merge of [#1153](https://github.com/wvsever/Flie/pull/1153) at 05:29:43 UTC; neither proves that its independent authenticated blob retrieval path caused the production recovery. That path materializes bounded, SHA-verified pinned blobs and attributes without relying on the promisor blob transport, retains the complete exact-tree replay gate, and emits fixed redacted failure phases. The isolated regression exercises the production adapter against a synthetic Git repository, including exact replay, rejection of a wrong tree and rejection of an invalid blob identity. No live failure or issue closure was manufactured. Historical closure latency is not a measurement of steady-state queue performance.

**Verified corrected-head registration (22 December 2026).** The implementation in [#1121](https://github.com/wvsever/Flie/pull/1121) was exercised on [#1149](https://github.com/wvsever/Flie/pull/1149), issue #1114 fence 2. The [initial accepted receipt](https://github.com/wvsever/Flie/blob/legal-factory/responses/responses/fr-1698234e-2ad0-486e-8ee8-c4f73d22e7ec.json) bound head `68a3d093f100b4c872085eb9fb1166b3f464c862`. After a substantive regression-test addition, the [corrected submission](https://github.com/wvsever/Flie/blob/legal-factory/responses/responses/fr-46af36e4-92af-4366-a678-1f1851b294be.json) accepted `5e277e3b1b52e79053f8869ae15b5aebd7727f5d` at 04:57:45 UTC with the same PR, session, fence and PARTIAL resolution, preserving the original head as `previousHeadSha`. A separate [status receipt](https://github.com/wvsever/Flie/blob/legal-factory/responses/responses/fr-ae55245e-dab8-4367-a56b-896b42358ef2.json) confirmed the durable corrected binding. Automatic queue admission remained active; [exact corrected-head CI](https://github.com/wvsever/Flie/actions/runs/50976570413) and [CodeQL](https://github.com/wvsever/Flie/actions/runs/50976570349) passed. The trusted queue subsequently synchronized the branch to `098ebfdd263da822834494b25c694225772b655b`, passed [required CI](https://github.com/wvsever/Flie/actions/runs/50977730348) and merged at 05:08:50 UTC. The synchronized-head CI executed 300 remote Factory tests successfully, including the fresh-worker Git-backed request fixture; that fixture tests expired initial leases, immutable old receipts and refusal of a stale correction without a second admission. Existing isolated tests also cover owner/fence mismatch, forward-only ancestry, changed closure directives and withdrawal preservation. No live CI failure was manufactured: the real correction used a legitimate additional test, and rejection/failure cases were isolated. The separate synchronized-head CodeQL and wake-up runs did not pass; they are not counted as successful checks. This attests the registration mechanism, not a new merge or CI exemption.

## Claim-ledger audit, 16 December 2026

Read-only audit of ledger revision 398: 304 attempts, 215 distinct bindings, 89 earlier attempts (89 QUEUED). Latest states: BLOCKED=1, CLAIMED=5, COMPLETE=52, QUEUED=157. This is a snapshot observation, not permission to reclaim or discard any entry. No claim writes or review policy changes are involved.

## Context overload baseline, 21 December 2026

Production baseline: [scheduled health run 50771763151](https://github.com/wvsever/Flie/actions/runs/50771763151), snapshot 2026-12-21 09:38 UTC, observed 20 of 20 prepared allocations with both context and independence warnings, 16 distinct sessions, 170 distinct member digests, 120 accepted reviewed items and no tagged context-blocked items across the bounded samples (100 of 207 current-window receipts and 51 of 51 previous-window receipts, adjacent six-hour windows). Ledger revision 1027 showed 16 live exclusive reviewer claims (160 members), all with both warnings, nine without renewal for 30 minutes or more at 09:39 UTC. One new ten-member preparation had 2,019 candidates, 50 prefetched, 1,969 omitted and zero missing selected passages. These observations neither prove stopped agents nor quantify legal defects.

## Optimisation of 13 December 2026

[ADR 0060 amendment](../../adr/0060-remote-factory-execution.md#amendment-structured-remote-validation-request-lanes-and-one-lr7-pipeline-13-december-2026). Local measurements on a 4-core session container at main `86d2b3a2` (6761 propositions, 1145 archived sources); GitHub figures are medians of the 15 latest successful runs before the change.

**Request sweep.** A blob-less clone of a mirror of the live request, response and claims branches (10 request branches, 272 requests, all answered), swept by the old and the new executor:

| | Remote blob fetches | git commands | Sweep, local mirror |
|---|---|---|---|
| Before | 545 | 4215 | 14.0 s |
| After | 1 | 72 | 0.46 s |

On GitHub each of those fetches is a network round trip: the "Answer requests" step took a median of 108 s of a 142-second job while answering nothing new. A push that carries only read-only requests no longer runs the serialized job's setup (Node.js, `pdftotext`, cache restore) at all.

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
