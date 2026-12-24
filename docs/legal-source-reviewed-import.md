# Reusable reviewed legal source import

This extends the historical reviewed importer; no candidate becomes an accepted archive source merely because it was downloaded. The existing dated manifest is historical evidence, not reusable approval.

Create an independently reviewed manifest with schemaVersion `1.0.0`, runId, artifactName `legal-source-candidates`, retrievedOn, and 1–20 sources. Each source requires id, rawSha256, rawBytes, authority, status (VERIFIED or SECONDARY_SOURCE), format (html, txt or pdf), title, exact acquisition URL, language, version and legalForce `UNVERIFIED`. Its review object requires reviewer, notes, decision `APPROVE_ARCHIVE`, reviewedSha256, and explicit PASS checks for identity, version, language, completeness, provenance, copyright, privacy and archiveSafety. PDF additionally requires scope `INDIVIDUAL_DOCUMENT`. Full Gazette editions and excerpts follow ADR 0055 instead.

The importer refuses a PDF with pages without text. If such pages are really empty, for example the back of a chapter title page, the reviewer lists their physical page numbers in `reviewedBlankPages` on the source. The list must match the pages without text exactly, and each page must render entirely white. A scan, figure or stray mark still blocks the import. The index keeps the state `EXTRACTED_WITH_GAPS` for that source.

Retrieve the actual original artifact from the recorded GitHub Actions run. The importer validates supplied review metadata and raw bytes; it cannot authenticate reviewer independence or prove that a locally supplied report came from the asserted run. Verify that provenance independently. Never generate review attestations from the downloader report.

Preflight, without archive writes:

```sh
python3 .github/scripts/import-reviewed-legal-sources.py /path/to/original-artifact --manifest /path/to/reviewed.json --run-id RUN_ID
```

Only after independent review, on a separate clean branch, rerun with `--apply`. The importer checks extraction and applies the existing personal-data detection before archive writes. It refuses existing source IDs, invalid raw digests, unknown version/language and incomplete extraction. Privacy detection is not a substitute for human review, especially for images and PDF metadata.

Then run the existing archive and index checks:

```sh
node scripts/legal-sources.ts verify
python3 scripts/legal-personal-data.py --check
python3 scripts/legal-index.py --build
python3 scripts/legal-index.py --check
```

Submit the reviewed manifest and archive/index changes through normal PR validation. After merge and indexing, use existing Factory remediation.discover for targeted source reassessment. No import operation verifies legal force, clears legal findings, invokes Factory operations automatically or replaces existing sources. Raw PDF and HTML remain subject to the existing repository security checks.

## New copies of damaged pages

An archived page that holds U+FFFD lost characters when it was saved. Records quote it by its hash, so it is never overwritten. A fresh copy is archived beside it under its own ID, for example `<old id>-recopy-2026-12`.

1. The dated acquisition manifest and the review source both carry `recopyOf` with the old copy's `sourceId` and `sha256`. The address must be the same, and only one new copy per old copy is accepted.
2. The acquisition job repeats the wrong decoding on the fresh bytes and compares the result with the old copy. `recopyComparison` in the acquisition report and in the Factory receipt is `IDENTICAL_EXCEPT_LOST_CHARACTERS`, `SAME_EXTRACTED_TEXT`, `TEXT_CHANGED` (with the changed, added and removed article labels), `NEW_COPY_UNREADABLE` or `ORIGINAL_UNAVAILABLE`.
3. The independent review records that status as `recopyStatus`. The preparation job repeats the comparison and refuses a different result, an unreadable copy or an unbound original.
4. The registry entry gets `recopyOf`, and both source pages link to each other. Packages of a new copy are left out of new research assignments, because the old copy's packages already cover them. After `TEXT_CHANGED`, assign the changed articles deliberately.

The comparison is mechanical. It is not an archive approval, and it moves no evidence: a record that quotes the new copy is a new revision and needs its own independent review.

## Hosted preparation of reviewed imports

The [Reviewed legal source import preparation workflow](../.github/workflows/legal-source-reviewed-import.yml) runs after reviewed manifest merges on main, daily, or by manual dispatch with an optional exact source ID. Pull requests run synthetic regressions only. The preparation job has read-only GitHub permissions and uses a disposable checkout of main. It does not create review decisions, fetch publisher URLs, write remote branches, open pull requests or merge changes.

It selects up to 20 independently reviewed, unregistered primary-legislation candidates in bounded batches (oldest review first). An explicit source ID can target a later batch without bypassing duplicate checks. Candidates must still match an existing fetch-approved manifestation and a v1 committed review with exact acquisition run and artifact ID. Existing registered IDs, competing reviews, known equivalent manifestations, same URLs or duplicate raw hashes require reconciliation; no existing source is overwritten. The worker verifies trusted successful main acquisition-run metadata, live artifact identity, ZIP digest and length, exact report and raw bytes. Only the expected named root members are materialized. Each source passes the existing importer's preflight independently before a grouped scratch-checkout import. Missing, expired, ambiguous or invalid artifacts and failed source preflights remain explicit blockers.

The worker verifies the source registry, archive privacy, deterministic index build/check, and nonempty passage indexing against every newly archived digest. Only after all these checks pass does it emit the binary-capable Git patch and a JSON/Markdown report in the `reviewed-legal-import-preparation` Actions artifact. The report binds source review manifest hashes, artifact and archive digests, exact base commit, passage counts and patch SHA-256. A batch write or index-validation failure emits diagnostics without a publishable patch. This is preparation, not admission on main.

A publishing agent must inspect the report and patch, verify the patch digest and exact base, reconcile concurrent source changes, apply the patch to an isolated branch, inspect the complete diff, open a normal PR and label it `queue:ready`. Required exact-tree CI remains mandatory; a changed base or ambiguous source identity needs fresh preparation or independent reconciliation. The worker does not authenticate semantic reviewer independence, establish legal force, restore assessment validity or close findings. Older reviews without an exact artifact ID need explicit provenance reconciliation rather than invented metadata.
