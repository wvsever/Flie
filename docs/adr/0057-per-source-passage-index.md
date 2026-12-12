# ADR 0057 — Per-source passage index

Status: accepted by the agent on 10 December 2026. This is repository research infrastructure. It changes no application code, compliance rule, sign-in or personal-data handling, and no proposition.

## Context

`docs/legal-knowledge/generated/search-index.jsonl` held every passage of every source in one file. It was 58 MB and grew about 7 MB a day as sources were added. GitHub refuses files over 100 MB, and every rebuild committed a whole new copy of the file, although most sources had not changed.

Each row also repeated `source`, `sourceSha256`, `authority` and `status`, which `sources.jsonl` already holds once per source.

## Decision

`scripts/legal-index.py` writes `generated/passages/<source-id>.jsonl`, one file per source with passages, in the same row order as before. `search-index.jsonl` no longer exists.

Rows drop `source` (the file name gives it), `sourceSha256`, `authority` and `status`. `read_passages` in `scripts/legal-index.py` reads the folder sorted by file name and restores these four fields from `sources.jsonl`. All readers use it: `legal-review.py`, `legal-knowledge.py`, `legal-json.py` and `legal-research-markdown.py`. Empty-string and zero fields are kept, so readers do not need defaults.

Passage IDs do not change. `--build` deletes passage files of removed sources, and `--check` fails on them.

## Consequences

- A rebuild changes only the files of sources that changed, so commits and diffs shrink.
- No single file approaches the GitHub limit.
- Git history keeps the old large blobs of `search-index.jsonl`.
- Code that read `search-index.jsonl` directly must use `read_passages`.
- No proposition, passage ID or review status changes.
