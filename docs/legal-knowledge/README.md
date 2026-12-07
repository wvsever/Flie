# Legal knowledge navigation

Start here when investigating a Belgian construction compliance question. The [generated index](generated/README.md) lists every registered source, including sources without a saved copy. It also links topic pages derived from explicit source-ID references in the [regulatory register](../regulations.md). The [source register](../legal-sources.md) and [original archive](../../legal-sources/) remain authoritative for what Flie has saved, not for whether a rule applies today.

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

Requires the repository Node version, Python 3 and Poppler's pdftotext (Ubuntu: poppler-utils). No network, external AI API or vector service is required. Search is case-insensitive AND matching across a bounded passage range; use words in the source language. Search returns original locators, the version-bound passage ID, a linkable index path and a short excerpt. Exact retrieval re-extracts only the named source.

## Generated data

- [Master index](generated/README.md): all documents grouped by authority, with extraction coverage and links to individual source and topic pages.
- [Source metadata](generated/sources.jsonl): one record per source, with SHA-256, registry status and explicit topic links.
- [Passage index](generated/search-index.jsonl): article and paragraph candidates, headings, publisher version metadata, physical locators, and first/last extraction blocks. The passage ID incorporates the source hash and extraction range, so it remains stable for unchanged bytes and extraction. It is not a permanent legal article identifier across amendments. For cross-version comparison, use the source ID, article label, publisher version ID and original text.
- [Coverage](generated/coverage.json): distinguishes successful extraction, gaps, manual review and unavailable copies.

HTML locators use original file line and extraction-block number; PDF locators use physical page and Poppler layout lines, not printed page numbers. Codex JSON uses the exact article-version object's JSON path and recorded version metadata. Plain text uses original lines; DOCX uses physical document.xml paragraph ordinals. Unnumbered ranges are navigation aids, not fabricated legal paragraphs. Multi-column PDFs, OCR, embedded images, separately linked annexes, quoted amending provisions, headings and repeated article numbers require human review. Extraction may include navigation or historical passages and cannot establish completeness or current applicability. An empty search does not prove a provision is absent.

Topic links are based on literal source-ID mentions only, not inferred relationships. Legal amendments, repeals and dependencies must be recorded with verified evidence in [the regulatory register](../regulations-details.md); the index does not infer them.

## Maintenance

Architecture: [ADR 0054](../adr/0054-legal-knowledge-navigation.md).

Regenerate and commit the derived indexes whenever archived sources, source metadata or relevant regulatory-register links change. The read-only GitHub workflow runs synthetic tests and checks deterministic regeneration; stale indexes must be updated, not hand-edited. The checked-in navigation artifacts contain locators and limited headings, not a second complete copy of the archived corpus. Poppler upgrades may change line ordering; review the resulting locator diff and regenerate deliberately. Original bytes and hashes remain unchanged.
