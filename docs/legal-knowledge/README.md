# Legal knowledge navigation

Start here when investigating a Belgian compliance question; construction is the first product domain and current research priority. The legal corpus may retain useful cross-sector or contextual knowledge without implying product support. See [ADR 0061](../adr/0061-belgian-legal-knowledge-quality.md) and the [quality dimensions and remediation contract](review/quality-dimensions.md). The [generated index](generated/README.md) lists every registered source, including sources without a saved copy. It also links topic pages derived from explicit source-ID references in the [regulatory register](../regulations.md). The [source register](../legal-sources.md) and [original archive](../../legal-sources/) remain authoritative for what Flie has saved, not for whether a rule applies today.

A legacy REJECTED decision can mean incorrect, incomplete, historical or outside the current product scope. Do not equate it with legal falsity, or use it as affirmative legal evidence. LR7-A inventory and LR7-B assessments are diagnostic; use existing readiness checks, inspect the decision notes and original evidence, and do not relabel or promote records automatically. See [LR7-B tooling and execution](review/lr7-b-quality-assessments.md).

For the opt-in authenticated legal knowledge API, publication workflow and bounded digest-addressed research bundles, see [ADR 0070](../adr/0070-versioned-legal-distribution.md). Scenario evaluation requires independently approved mappings and does not change the Factory's review gates or runtime compliance rules.

## Agent workflow

1. Open the topic page or search the source index by title and authority. Each source has its own compact Markdown page.
2. Select a passage by article or paragraph candidate, publisher article-version ID, heading, or text range. Follow its original file locator.
3. For an exact extracted passage, use the local command below. Read surrounding text and the original (including annexes, dates, amendments and the authentic publication).
4. Record reviewed interpretation and effective date in the existing regulatory register, not in generated files. Follow the established rule-validation process. No generated label is a legal conclusion.

```bash
node scripts/legal-sources.ts manifest
python3 scripts/legal-index.py --search "declaration works" --limit 20
python3 scripts/legal-index.py --source social-security-act-1969 --search "30bis"
python3 scripts/legal-index.py --source SOURCE_ID --passage PASSAGE_ID
python3 scripts/legal-index.py --build
python3 scripts/legal-index.py --check
python3 scripts/test-legal-index.py
```

Requires the repository Node version, Python 3 and Poppler's pdftotext (Ubuntu: poppler-utils). No network, external AI API or vector service is required. Search is case-insensitive AND matching across a bounded passage range; use words in the source language. Search returns original locators, the version-bound passage ID, a linkable index path and a short excerpt. Exact retrieval re-extracts only the named source. Extractions are cached under `.cache/legal-index/` (gitignored), keyed by the extraction code, the pdftotext version and the source's hash, so a full pass over the archive takes seconds once the cache is warm. `python3 scripts/legal-index.py --prune-extractions` deletes cached extractions of other extraction code.

### Annex references in prepared context

`source.context` and `scripts/legal-context.py` find annex citations mechanically. A listed annex is a place to start reading, never proof that the cited part was found.

- **Annex number only** ("bijlage 5 bij dit besluit"): lists the archived annex. Verify the instrument and the version.
- **Annex with a chapter, or with a column and parts** ("bijlage 5, kolom 2 van deel 1 en 2, bij dit besluit"): keeps the literal scope, lists annex or part locators, and always adds a line under *Not available* saying that the scope itself is unresolved. Open the original table before you use a threshold.
- **No instrument named** ("bijlage 4.4.6, hoofdstuk 3"): only the *Not available* line. Check whether it is the instrument's own annex.
- **Placeholder:** an annex or chapter citation can point to an archived annex that holds only an ellipsis. The entry says so; it is no evidence of the content.

An empty section does not prove that nothing is cited.

Production acceptance of the column and part rule ([#1197](https://github.com/wvsever/Flie/issues/1197), [PR #1204](https://github.com/wvsever/Flie/pull/1204)) on 23 December 2026, for `flemish-vlarem-ii-1995` passage `p-2463ac3168a47ab8a3d703d1` (VLAREM II, art. 5.17.1.3):

- [Before](https://github.com/wvsever/Flie/blob/legal-factory/responses/responses/fr-3bff1745-b938-4ba7-8cb6-264e5ca70b86/source-context.md): the citation appeared only in the article text.
- [After](https://github.com/wvsever/Flie/blob/legal-factory/responses/responses/fr-91604d72-bf2f-4ff1-a8ab-0832deaf019a/source-context.md), on `4af870e898d8555ff311aa9a7b644ffb8eddeba8`: annex 5 is listed with nine passage locators and the scope "kolom 2 van deel 1 en 2", marked unresolved both there and under *Not available*.
- [Required CI on the merge commit](https://github.com/wvsever/Flie/actions/runs/51286427194) passed.

The threshold table itself was not read or verified.

## Personal data in archived sources

The archive is public, so it holds no personal data of private persons ([ADR 0055](../adr/0055-personal-data-in-archived-legal-sources.md)). Save an Official Gazette source as an excerpt of the pages the project needs, record the original file's hash and the pages in the manifest's `excerptOf`, and keep no other copy in the repository, encrypted or not. A complete edition kept as evidence stays outside the repository, encrypted at rest with age to the owner's own key. Never copy notice text (names, addresses, birth dates, national register numbers) into propositions, reports or fixtures, and delete extracted text in `dist/` and scratch files after use.

```bash
python3 scripts/legal-pdf-excerpt.py ORIGINAL.pdf legal-sources/SOURCE_ID.pdf FIRST_PAGE LAST_PAGE
python3 scripts/legal-docx-clean.py ORIGINAL.docx legal-sources/SOURCE_ID.docx
python3 scripts/legal-personal-data.py --check
python3 scripts/test-legal-personal-data.py
python3 scripts/test-legal-docx-clean.py
```

A DOCX whose file properties name its author or last editor is saved with `legal-docx-clean.py`, which clears those names and keeps the document itself; its `excerptOf` records the original's hash with `pages: 'all'`.

The check prints source IDs and counts only. It fails on a national register number with a valid check digit or on notice wording; four earlier copies awaiting the owner's decision are pinned by hash ([risk register](../risks-details.md#k-fba9c3e2-61db-471e-9713-4a3b99ae0f1a)).

## Generated data

- [Master index](generated/README.md): all documents grouped by authority, with extraction coverage and links to individual source and topic pages.
- [Source metadata](generated/sources.jsonl): one record per source, with SHA-256, registry status and explicit topic links.
- [Passage index](generated/passages/): one file per source, `passages/<source-id>.jsonl` ([ADR 0057](../adr/0057-per-source-passage-index.md)). Rows omit `source`, `sourceSha256`, `authority` and `status`; the file name and `sources.jsonl` hold them, and `read_passages` in `scripts/legal-index.py` restores them. Article and paragraph candidates, headings, publisher version metadata, physical locators, and first/last extraction blocks. The passage ID incorporates the source hash and extraction range, so it remains stable for unchanged bytes and extraction. It is not a permanent legal article identifier across amendments. For cross-version comparison, use the source ID, article label, publisher version ID and original text.
- [Coverage](generated/coverage.json): distinguishes successful extraction, gaps, manual review and unavailable copies.

Version dates (`versionStart`, `versionEnd`) come from the publisher: Codex JSON records (current versions, then the future versions listed under `ToekomstigeArtikelVersies`, where a start of `2900-01-01` means a date still to be set), and the `(vanaf START tot END)` article headers of Codex documents converted to plain text, where END is the version's last day. A passage whose lines belong to two dated versions has none. Other formats are undated. A version date says when the wording was the publisher's current version, not that a rule applies ([ADR 0056](../adr/0056-version-dates-of-quoted-legal-text.md)).

HTML locators use original file line and extraction-block number; PDF locators use physical page and Poppler layout lines, not printed page numbers. Codex JSON uses the exact article-version object's JSON path and recorded version metadata. Plain text uses original lines; DOCX uses physical document.xml paragraph ordinals. Unnumbered ranges are navigation aids, not fabricated legal paragraphs. Multi-column PDFs, OCR, embedded images, separately linked annexes, quoted amending provisions, headings and repeated article numbers require human review. Extraction may include navigation or historical passages and cannot establish completeness or current applicability. An empty search does not prove a provision is absent.

### HTML text encoding

Archived HTML is decoded with its declared encoding. The index was first built by reading every file as UTF-8, which turned `é` or `§` in ISO-8859-1 texts into `�` (U+FFFD). Reading them correctly could start new paragraph ranges and so change passage IDs that evidence and review histories cite. So text is corrected, while ranges, IDs and the committed rows stay as they were:

- Search, passage retrieval, structured export, review bundles and dependency evidence show the corrected text.
- A paragraph sign the first extraction lost still gives no paragraph label of its own; read the passage text.
- A quotation recorded with `�` stays valid if it matches the first extraction exactly. Quote the corrected text in new evidence.
- Research signals are still matched on the first extraction (`historicalText` in the structured export), so published assignments keep their packages. Their context snippets can show `�`; matching the corrected text would find other signals and needs a deliberate refresh of the research order.
- `encodingReview` in `sources.jsonl`, and a note on the source page, mark archives that cannot be read with certainty: the copy itself already holds `�`, the file declares no usable encoding, or its bytes contradict the declaration. Their text keeps the first extraction and dependency scanning refuses them. Lost characters come back only with a new archived copy.

The label ISO-8859-1 is read as Windows-1252, as the [WHATWG Encoding Standard](https://encoding.spec.whatwg.org/#names-and-labels) requires of browsers, because Official Gazette pages can hold Windows-1252 bullets and quotes under that label; bytes that are undefined there or look like UTF-8 stay uncertain.

`python3 scripts/legal-index.py --audit-html-encodings` lists the state of every HTML source without printing legal text.

Topic links are based on literal source-ID mentions only, not inferred relationships. Legal amendments, repeals and dependencies must be recorded with verified evidence in [the regulatory register](../regulations-details.md); the index does not infer them.

## Maintenance

Architecture: [ADR 0054](../adr/0054-legal-knowledge-navigation.md).

Regenerate and commit the derived indexes whenever archived sources, source metadata or relevant regulatory-register links change. The read-only GitHub workflow runs synthetic tests and checks deterministic regeneration; stale indexes must be updated, not hand-edited. The checked-in navigation artifacts contain locators and limited headings, not a second complete copy of the archived corpus. Poppler upgrades may change line ordering; review the resulting locator diff and regenerate deliberately. Original bytes and hashes remain unchanged.

## Structured document export

The [JSON schema](document.schema.json) defines the first offline document contract. The exporter reuses the existing extraction and passage IDs; it does not replace the navigation index or reviewed register. It exports every registered source, including explicit placeholders for missing and manual-review sources.

```bash
python3 scripts/test-legal-json.py
python3 scripts/legal-json.py
python3 scripts/legal-json.py --shards 6 --shard 0
```

The default output is `dist/legal-json/shard-0-of-1/`, with one JSON file per source and a manifest of source hashes, output hashes, passage counts and extraction status. Each document includes source metadata, topic links, ordered passages with complete **extracted** text and block locators, and best-effort HTML/DOCX tables. Native Codex JSON retains its publisher structure, including future versions and date conditions. For PDF, text and layout-line locators are retained; table geometry, diagrams, OCR and annex completeness are not guaranteed. Missing and failed sources stay explicit. Extracted text is not a byte-identical transcription. Originals remain the evidence.

A repeated local run checks source hashes and reuses matching output only when its checksum, source/index metadata and converter/tool fingerprint match. Use `--force` to rebuild. Shards partition by a stable hash of source ID; each writes its own directory. CI uses six independent shards on archive, relevant register, index, schema or extraction changes or manual dispatch; authored proposition-only edits instead use the required CI evidence check without rebuilding the corpus; download all six artifacts from the [Structured legal documents workflow](../../.github/workflows/legal-json.yml). Artifacts expire after seven days; regenerate locally at any time. Hosted runs start clean, so incremental reuse currently applies to persistent local output only. No Cloudflare storage, external AI or publication is required. Generated full text is deliberately not committed, avoiding a second permanent copy of the archive.

Example local retrieval with jq:

```bash
jq '.passages[] | select(.article == "Art. 30bis") | {id, locator, text}' \
  dist/legal-json/shard-0-of-1/documents/social-security-act-1969.json
```

The runtime validator checks exact equality with the committed index rows, contiguous block coverage, source integrity, IDs and text/block consistency. The JSON Schema is the published interchange contract; no separate JSON Schema library is required by this initial implementation. Future work: OCR with page-level provenance, reliable PDF table extraction, broader formats when present, cross-version article identifiers, reviewed semantic rules and a production search API. No generated document is a legal conclusion.

## Legal knowledge research candidates

The same six export jobs scan the structured passage text for multilingual (Dutch, French, German and English) lexical signals of obligations, prohibitions, exceptions, definitions, deadlines, thresholds, financial opportunities, amendment wording and article references. A separate coverage job validates all six candidate manifests against the committed source and passage indexes and checks for missing or duplicate sources and candidates. The [candidate JSON schema](candidate.schema.json) is versioned independently of the document schema.

Each candidate stores an exact signal and surrounding context, Unicode code-point offsets into the normalized passage, the original source hash and locator, article/paragraph/version metadata, source authority and status. Candidate IDs bind the version-specific passage and signal offsets; they are not permanent legal-rule IDs. Reference and amendment candidates are unresolved wording, not verified legal edges. Financial wording is not evidence of eligibility. Negation, actor, conditions, exemptions, dates, numeric units, applicability and language require review against the original. No candidate can become an executable rule automatically; all are UNREVIEWED.

Run a local single-shard extraction after the document export:

```bash
python3 scripts/test-legal-knowledge.py
python3 scripts/legal-json.py
python3 scripts/legal-knowledge.py extract \
  --input dist/legal-json/shard-0-of-1 \
  --output dist/knowledge-shards/legal-knowledge-shard-0
python3 scripts/legal-knowledge.py aggregate \
  --input dist/knowledge-shards --output dist/knowledge-coverage --shards 1
```

The [workflow](../../.github/workflows/legal-json.yml) publishes six candidate JSONL artifacts and one coverage artifact with per-source counts and a Markdown summary. Review candidates by category and passage ID, then record reviewed interpretation in the existing regulatory register. The output is heuristic research triage, not a complete semantic extraction, legal advice, current-law verification or proof that an unflagged passage contains no obligation. No external model, deployment, application code or paid service is involved. AI-assisted interpretation can be added later as a separately reviewed layer. Normal CI adds only fast synthetic tests.

## From candidate signals to reviewed research propositions

For the planned systematic review and improvement initiative, start at the [Legal knowledge review and improvement factory](review/README.md). It defines the semantic review protocol, schema and graph extension, orchestration, metrics and 100-proposition pilot; it does not replace the current workflow until implemented.

[Proposition schema](proposition.schema.json) and [authored propositions](propositions/README.md) define a separate review layer. The workflow now groups candidate IDs by version-bound passage, groups passages by source and research priority, and emits deterministic packages of at most 20 passages. Actionable signals come first, then structural signals, then references alone; explicit regulatory-topic links are hints, not legal classifications. Each passage retains every candidate ID, counts per category and one context example per category. Full source text and all signals remain in the existing artifacts. The final job checks the queue against corpus coverage and publishes a review-packages artifact.

Agents should take one package, run `python3 scripts/legal-context.py --package <package ID>` and read the context bundle ([ADR 0059](../adr/0059-legal-context-bundle.md): the whole article, its neighbours, scope and definition articles, and the articles and other archived texts that refer to it, amend it or derogate from it), read the exact source passage and surrounding provisions, resolve references and exceptions, and author one JSON proposition per distinct research claim. Each actor, action, condition, exception, timing or quantity claim references one or more exact quotations in a version-bound passage. An empty array means nothing was recorded, not that no conditions or exceptions exist. Keep a rule's unverified effective period and applicability in limitations; the version dates of the quoted text are added by `fill`, not typed. The checked-in examples are two draft readings of GIPOD articles 7 and 13, not legal certifications.

```bash
python3 scripts/legal-context.py --package rq-...      # context bundle; first run caches the archive
python3 scripts/test-legal-context.py
python3 scripts/test-legal-review.py
python3 scripts/legal-review.py fill
python3 scripts/legal-review.py check
python3 scripts/legal-review.py check --today 2027-01-01 --ends-soon-days 30
```

Every evidence item also carries the version dates of the archived lines its quotation stands on (`versionStart`, `versionEnd`, schema 1.1.0). Never type them: write the proposition with the other fields, then run `fill`, which adds the dates and keeps the file's formatting. `check` re-derives them and fails if they differ, and fails on a 1.0.0 file; `fill` fixes both. For each proposition, `check` reports the period in which every quoted version applies and a status: `IN_FORCE`, `ENDS_SOON` (within 60 days), `ENDED`, `NOT_YET_IN_FORCE`, `EMPTY` (the quoted versions never overlap) or `UNDATED`. It warns about the ones that need a re-check on standard error. A warning does not fail the check, because research on an ended version stays valid history; re-read the new version, write a successor proposition that quotes it and says what changed, and add a limitation naming the successor to the old one. The dates are left out of the proposition hash, so they never invalidate a review ([ADR 0056](../adr/0056-version-dates-of-quoted-legal-text.md)).

Propositions may use schema [1.2.0](proposition-1.2.0.schema.json) next to 1.1.0 ([ADR 0058](../adr/0058-legal-review-factory.md)). It adds only optional fields (priority, applicability, legal validity, relationships, semantic claims, coverage, lifecycle) and revision-bound second opinions and review records; a missing field means *not researched*. `check` accepts both versions and reports `schemaVersion`, `digestVersion` and stale second opinions. Digest version 2 equals the earlier digest for any file without the new fields, so a review stays valid when a file is migrated. Migrate a file when you touch it with `python3 scripts/legal-review.py migrate --ids ID [ID ...]` (or `--package FILE`, or an explicit `--all`; add `--dry-run` to preview). It changes only the `schemaVersion` line and is idempotent. No review is implied by the new schema.

With local candidate shards and coverage output:

```bash
python3 scripts/legal-review.py queue \
  --input dist/knowledge-shards \
  --coverage dist/knowledge-coverage/coverage.json \
  --output dist/legal-review
```

For the second command the candidate folders must have names `legal-knowledge-shard-0`, etc. The queue checks all IDs/counts and retains missing/extraction-gap visibility via the upstream coverage report. A source change invalidates old proposition citations: re-extract and review the new version rather than replacing evidence silently. CI checks the authored records and exact quotations against archived sources; it cannot establish that the interpretation follows from the quotation.

A proposition is PROPOSED until a reviewer explicitly records a research decision. Since 9 December 2026 that reviewer is Fable, which records the decision itself as `"reviewer": "Fable"`, meaning reviewed by Fable against the saved texts, not validated ([D-17105b00-3bfb-4133-9f07-1270a1caa43b](../decisions-details.md#d-17105b00-3bfb-4133-9f07-1270a1caa43b)). Since 10 December 2026 Opus may record the decision under the same rules, as `"reviewer": "Opus"` ([D-9583b168-c77c-49d4-9987-ef999f187fab](../decisions-details.md#d-9583b168-c77c-49d4-9987-ef999f187fab)). The reviewer checks the original and applicability, records the regulatory register entry and binds the review to the proposition SHA-256 printed by the check command. A changed proposition invalidates that decision. The reviewer field is an attestation, not authenticated by this tool: repository review and the existing regulatory research process remain necessary. RESEARCH_REVIEWED does not authorize an application rule. Executable rules require the separate accepted process in [ADR 0025](../adr/0025-compliance-engine.md), including dates, conditions, test cases and rule versions. No AI API, automatic review or runtime deployment is introduced.

A proposition may also carry `secondOpinions`: advisory second readings, oldest first, each with the reviewer, the date, a verdict (`OK`, `CORRECTED`, `NEEDS_HUMAN` or `REJECT_RECOMMENDED`) and the report under `research-results/` that explains it. Fable, the project's specialist reviewer ([D-d511adb2-9424-490a-a640-d6a153b274d6](../decisions-details.md#d-d511adb2-9424-490a-a640-d6a153b274d6)), is recorded as `"reviewer": "Fable"`, meaning reviewed by Fable against the saved texts. `CORRECTED` means the file was changed after that reading, so the current text already holds the correction. A second opinion is not a review decision: it never changes the status, is left out of the proposition hash, and does not replace `review`. Record one only where the report names the reviewer and gives a verdict for that proposition. The check validates the verdict, the date order and that the report exists, and lists each proposition's verdicts in its output.

## Measuring research progress

The authored proposition directory is the source of truth for the number of committed proposition records. Its manually maintained README is a navigation aid and may lag behind concurrent research. GitHub's Contents API directory listing is limited to 1,000 entries; use Git tree traversal (and check the truncation flag), or count tracked files from a checked-out revision:

```bash
git ls-files 'docs/legal-knowledge/propositions/*.json' | wc -l
python3 scripts/legal-review.py check --output dist/legal-research-status
```

The first command counts tracked JSON records, not verified legal interpretations. The second validates the evidence and produces `dist/legal-research-status/propositions.json`, with proposition counts by review status. Record the Git revision alongside any reported count. Do not equate proposition count with completed research packages: a package may produce zero or many propositions and requires a separate coverage report. Neither a passing evidence check nor a completed package is authorization to execute a legal rule.

## Research assignment Markdown

Open the [research assignment index](research/README.md) and assign one batch at a time to an agent. The renderer creates priority-separated Markdown pages of at most ten packages. Within each priority, the [research order](research-order.json) sets the sequence. Every published batch is frozen there: it keeps its number, package membership and order, so research reports and propositions that name a batch stay valid. Batches P1-001 to P1-020 were assigned before relevance ordering. Packages not yet in a frozen batch go into new batches after the last frozen one, and the renderer puts packages from sources in Flie's most needed relevance group first (official attendance, declarations and withholding; then employment, working time, leave and payroll; then privacy; site safety; invoicing; contracts and public works; regional site obligations; and last product, chemical, machinery and vehicle rules), keeping queue order within a group. A source matches the first group with one of its prefixes; a source no group names comes last. Relevance follows the product's ticket priorities in the [construction expansion](../belgian-construction-plan.md), not legal severity or applicability. When a new source is archived, add its ID prefix to the right group. If a frozen package leaves the queue or a withdrawn package returns, the renderer reports every affected batch and package ID, then stops; update the frozen list deliberately with whoever coordinates those batches. The `legal-research-drift` artifact contains machine-readable discrepancies, including an empty report when the frozen order matches. No completion or review automatically transfers to a replacement package. Where one new package of the same source and priority holds all its passages, put the new ID in its place and recompute the batch identity. Where the source was archived again and its packages are gone for good, move the old IDs to the batch's `withdrawn` list with a note that names the new packages, and put the new packages in the first batch that held the source; the page lists the withdrawn IDs, and a batch may be left with withdrawn packages only. Each package lists its stable ID, source hash, source navigation link, candidate count and every exact passage ID, without duplicating legal text. The committed index is a navigation snapshot, not mutable work status. Use package IDs to coordinate claims. Keep assignment decisions and completed/blocked package records separate from generated pages.

The read-only structured legal documents workflow publishes validated `legal-review-packages` and `legal-knowledge-coverage` artifacts before attempting Markdown rendering, so a frozen-order conflict does not prevent access to the verified queue. It publishes fresh Markdown assignments in its `legal-research-markdown` artifact when rendering succeeds. Refresh the repository snapshot deliberately after corpus changes using the latest verified legal-review-packages artifact (or a local queue):

```bash
python3 scripts/legal-research-markdown.py \
  --queue dist/legal-review \
  --output docs/legal-knowledge/research --freeze
python3 scripts/legal-research-markdown.py \
  --queue dist/legal-review \
  --output docs/legal-knowledge/research --check
python3 scripts/test-legal-research-markdown.py
```

The renderer verifies exact package, passage and candidate coverage against the upstream queue and current committed passage index. It does not alter source files, proposition records or agent progress. `--freeze` adds every newly rendered batch to the frozen list in the research order, so the next refresh cannot renumber what this one published. CI checks the generator with synthetic fixtures and generates current assignments without repository write access. If the committed snapshot differs from the current corpus, regenerate it before assigning affected packages.
