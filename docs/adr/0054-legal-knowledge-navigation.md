# ADR 0054 — Offline legal knowledge navigation

Status: accepted by the agent on 2026-12-07; requested by the owner. This is repository research infrastructure, not an application or compliance-rule change.

## Context and decision

The source register contains 484 records, including 482 archived copies. Its long analysis page is expensive for agents to navigate, and article-level references are dispersed through regulatory notes. Keep the existing source register, original archived bytes, SHA-256 hashes, reviewed analysis and regulatory IDs as the authorities for their respective roles. Add a derived, offline index with one page per source, topic pages linking literal source-ID mentions, a machine-readable locator index and an extraction coverage report. Use the existing source manifest and Python's standard library with Poppler for PDF extraction. Keep the mechanically generated navigation documents in version control specifically so future agents can open them on GitHub without rerunning extraction; they are research indexes, not compiled application outputs. Avoid storing a second full corpus or creating a paid search service.

A passage ID binds the source ID, exact archived hash and extraction range. Publisher article-version IDs and recorded dates are preserved for Codex JSON. HTML/PDF/DOCX/plain-text structure is best-effort; do not infer missing paragraph numbers, effective dates, amendments or legal applicability. Low-text PDFs, failed extraction and missing copies remain visible, rather than silently dropping sources. The topic mapping is explicit-reference-only, not a complete semantic classification.

## Acceptance and consequences

Every registered source receives a navigation page. Verify archive hashes before extracting; keep deterministic outputs, test representative source formats and ensure obsolete or stale output is rejected. GitHub CI checks regeneration without repository write access. Regenerate on archive or relevant regulatory-register changes. Source and legal rule validation remain independent. Future agents must read the source passage before relying on its wording, and record legal interpretations in the existing regulatory register. The [agent workflow](../legal-knowledge/README.md) is the owning operational documentation.

Alternatives rejected for this slice: manually indexing hundreds of files (high ongoing maintenance), vector-only retrieval (poor exact legal citations and external cost), automatically inferred legal relationships (unverified semantic conclusions). Visual review/OCR and verified amendment mapping are separate future research tasks.

## Amendment: structured document export — 7 December 2026

Status: accepted by the agent on 2026-12-07; requested by the owner.

Extend navigation rather than introduce a second parser or identifier scheme. Publish a versioned JSON contract and an offline exporter for all registered sources; include actual extracted passage text and physical block locators, retain native publisher JSON structure, and add best-effort HTML/DOCX physical tables. Compare exported passage metadata to the committed index, verify original hashes, and preserve explicit missing/gap/review states. Full text remains generated under ignored build output or short-lived read-only CI artifacts, not in Git history. This qualifies the earlier decision against a second full corpus: no permanent second copy is added. Shard by source ID and reuse locally cached output only when source, index, tool and output checksums match. Normal CI adds only synthetic export tests; bulk export is a separate legal-path-triggered or manually dispatched workflow.

The output is not lossless or legally reviewed: PDF geometry, scans, diagrams, linked annexes, encoding and legal applicability still require verification. No cloud deployment, AI interpretation or executable legal rule is authorized by this amendment. See the [operational documentation](../legal-knowledge/README.md#structured-document-export).

## Amendment: offline legal knowledge research candidates — 7 December 2026

Status: accepted by the agent on 2026-12-07; requested by the owner.

Reuse the six structured export shards to produce deterministic multilingual lexical candidates with exact text spans and source/version evidence. A final coverage job checks all candidate shards against the existing source and passage indexes. Keep outputs generated and unreviewed; never infer verified relationships, eligibility, numeric rules or legal applicability from a signal. No AI API, Cloudflare resources or application changes are required. The semantic review layer remains separate. See [candidate extraction](../legal-knowledge/README.md#legal-knowledge-research-candidates).

## Amendment: authored legal research propositions and review queue — 7 December 2026

Status: accepted by the agent on 2026-12-07; requested by the owner.

Group unreviewed signals into bounded source-based work packages, preserving every candidate ID and original passage reference. Keep separately authored propositions in version control with stable UUIDs, independently cited actor/action/condition/exception/timing/quantity claims, and explicit limitations. Require exact quote and source-version verification in CI. A manual research review binds the proposition hash to a regulatory register entry and recorded checks; automated extraction never approves a claim. This is repository research infrastructure only, not a change to the application's compliance engine. The reviewed register and ADR 0025 remain the gate for executable rules. See [the review workflow](../legal-knowledge/README.md#from-candidate-signals-to-reviewed-research-propositions).

## Amendment: research assignment navigation — 7 December 2026

Status: accepted by the agent on 2026-12-07; requested by the owner.

Publish compact priority-separated Markdown batches (at most ten review packages each) with stable package IDs, exact passage IDs, source hashes and direct source navigation. Retain the full machine-readable review queue as the authoritative generated dataset. Commit a deliberately refreshed navigation snapshot for agents to browse on GitHub, and render fresh Markdown in the read-only legal workflow. Do not commit full generated candidate text or mix mutable assignments and progress with generated pages. See the [research assignment index](../legal-knowledge/research/README.md).

## Amendment: research order by product relevance — 8 December 2026

Status: accepted by the agent on 2026-12-08; requested by the owner.

The queue ordered packages within each priority by source ID, so research went first to chemicals, machinery and vehicle rules and reached the Social Security Act (art. 30bis), Limosa and holidays only at P1 batches 126, 99 and 42. Order assignments by product relevance instead. A committed [research order](../legal-knowledge/research-order.json) names relevance groups by source-ID prefix, in the order of the [construction expansion](../belgian-construction-plan.md) ticket priorities. The renderer places packages by first matching group and keeps queue order within a group. Batches already assigned (P1-001 to P1-020) are frozen by package ID and batch identity and stay byte-identical; if one of their packages leaves the queue, rendering stops rather than renumbering silently. Package IDs and the queue itself are unchanged, so existing propositions and coordination by package ID still hold. Relevance is a research order, not legal severity or applicability.

## Amendment: every published research batch is frozen — 11 December 2026

Status: accepted by the agent on 2026-12-11; requested by the owner.

Only P1-001 to P1-020 were frozen, but research reports, review records and proposition limitations name batches up to P1-129 by number. The committed snapshot had 348 batch pages while the current queue renders 722, and regenerating it would have renumbered every batch from P1-021 on, so "P1-061" in history would have pointed to different packages. Freeze every published batch instead: the research order now lists all of them (schema 1.1.0), batches that followed relevance ordering are marked `relevanceOrdered` and keep their relevance line, and packages not yet in a frozen batch go into new batches after the last frozen one, still ordered by relevance among themselves. `--freeze` adds the newly rendered batches to the frozen list, so a later refresh cannot renumber them either.

Two kinds of frozen package had left the queue. In 21 batches the source's last package grew (82 passages added in total); as in the 11 December refresh of P1-011 to P1-018, the successor that holds every passage of the old package takes its place. The 62 packages of `brussels-roadworks-decree-2019-gazette-annexes` in P1-101 to P1-103, P2-016 and P3-104 to P3-107 are gone for good, because the source was archived again on 10 December 2026 as a narrower excerpt with new passage IDs. A frozen batch may now list such packages under `withdrawn` with a note; the batch identity binds the live and the withdrawn IDs, the page lists the withdrawn IDs, and the renderer stops if a withdrawn package returns. The source's seven new packages go into the first batch of each priority that held it (P1-101, P2-016 and P3-104); P1-102, P3-105 and P3-106 keep their numbers with withdrawn packages only. Propositions already cite 40 of the 104 new passages; the others, and the 82 added passages, still need research.

The refreshed snapshot has 730 batch pages (P1-001 to P1-334, P2-001 to P2-059, P3-001 to P3-337); every page with packages to claim tells writers to run `scripts/legal-context.py` first ([ADR 0059](0059-legal-context-bundle.md)). Cost: a package that later appears in a more relevant group no longer moves ahead of published batches, and any change to a frozen package stops the render until the frozen list is updated. Alternatives rejected: renumbering (breaks history), and freezing only batches with research history (the next refresh would renumber the rest, which may be claimed by then).

## Amendment: second opinions recorded on propositions — 9 December 2026

Status: accepted by the agent on 2026-12-09; requested by the owner.

Fable's reviews of the research propositions were recorded only in report pages and in free-text limitation lines, so no tool could tell which proposition Fable had read, when, or with what verdict. Add an optional `secondOpinions` array to the proposition schema: reviewer, date, one of the verdicts already used in the review reports (`OK`, `CORRECTED`, `NEEDS_HUMAN`, `REJECT_RECOMMENDED`) and a link to the report under `research-results/`. It is advisory. The schema version and the queue's package IDs are unchanged, the status stays PROPOSED until the manual `review` record exists, and the proposition hash leaves the array out, so a later second opinion does not invalidate a manual review. The check rejects unknown verdicts, future or out-of-order dates and missing reports. The `review` record was not used, because it is a research decision bound to a register entry with checked original and applicability, which an AI reading is not ([D-d511adb2-9424-490a-a640-d6a153b274d6](../decisions-details.md#d-d511adb2-9424-490a-a640-d6a153b274d6)).

Backfilled from the reports that name Fable and give a verdict per proposition: the 184 propositions of P1-021 to P1-025 (a proposition changed after the review is `CORRECTED`, `NEEDS_HUMAN` where the added line says the point is unsettled, otherwise `OK`), the 171 of the P1-031 to P1-035 second-reader check (`AGREE` is `OK`, `FIXED` is `CORRECTED`, `UNSURE` is `NEEDS_HUMAN`) the nine of them re-checked against newly archived texts and the 14 Labour Act propositions checked on 9 December 2026, the 28 of the P1-036 to P1-040 follow-up review and the 223 of P1-046 to P1-050. The first P1-036 to P1-040 review does not name the model that made it, so it is not recorded as Fable's. Alternatives rejected: a free-text limitation line on each proposition (not machine-readable), and filling `review` (would present an AI reading as a research decision). See the [review workflow](../legal-knowledge/README.md#from-candidate-signals-to-reviewed-research-propositions).

## Amendment: recover validated queue data and report complete frozen-order drift — 12 December 2026

Status: accepted by the agent on 2026-12-12; requested by the owner.

Retain the schema 1.1.0 published assignment order and deliberate withdrawal/replacement process. Before rendering, collect every missing frozen package and returned withdrawn package by batch number and identity. Export the diagnostics and fail closed on discrepancies, without editing the order or transferring research completion or review. Publish validated queue and candidate coverage artifacts before the presentation step, and upload the diagnostic report even if rendering fails. This supersedes the automatic-retirement approach in PR 204 while preserving all newer published batches and review history. Synthetic tests cover simultaneous drift, a returning package and clean regeneration. No application or legal proposition changes.
