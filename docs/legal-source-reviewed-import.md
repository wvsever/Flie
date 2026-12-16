# Reusable reviewed legal source import

This extends the historical reviewed importer; no candidate becomes an accepted archive source merely because it was downloaded. The existing dated manifest is historical evidence, not reusable approval.

Create an independently reviewed manifest with schemaVersion `1.0.0`, runId, artifactName `legal-source-candidates`, retrievedOn, and 1–20 sources. Each source requires id, rawSha256, rawBytes, authority, status (VERIFIED or SECONDARY_SOURCE), format (html, txt or pdf), title, exact acquisition URL, language, version and legalForce `UNVERIFIED`. Its review object requires reviewer, notes, decision `APPROVE_ARCHIVE`, reviewedSha256, and explicit PASS checks for identity, version, language, completeness, provenance, copyright, privacy and archiveSafety. PDF additionally requires scope `INDIVIDUAL_DOCUMENT`. Full Gazette editions and excerpts follow ADR 0055 instead.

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
