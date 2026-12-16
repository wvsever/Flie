# Acquisition backlog

The acquisition workflow plans from the existing dated manifests, the registered source manifest, the archive bytes, generated index, historical LR7 assessment leads, and unchecked `docs/texts-to-download.md` items. The checklist remains unchanged; unresolved prose is diagnostic, not permission to download. No source or legal-force status is changed.

Run locally (Node version from .nvmrc):

```sh
node scripts/legal-sources.ts manifest > /tmp/registry.json
python3 .github/scripts/legal-acquisition-backlog.py --registry /tmp/registry.json --output /tmp/acquisition --limit 20
python3 .github/scripts/acquire-legal-sources.py /tmp/candidates /tmp/acquisition/batch.json
```

Only existing fetch-approved primary-legislation candidates are eligible; unknown, restricted, manual or non-legislation sources remain visible. Archive checks use actual bytes and registered SHA-256; indexed and assessment-referenced are separate states. A referenced digest is not a fresh semantic review. Exact original EU CELEX/language and dated consolidations are matched across official locations; Belgian NUMAC is recorded but distinct publication/consolidation URLs are deliberately not collapsed without manifestation evidence. Full Gazette editions are not fetched. Unknown identity and version require human resolution. A retrieved candidate is not an acquired source until the existing reviewed import and archive verification complete. Review identity, version, annex completeness, provenance, reuse and privacy before import; legal force is independent.

Optional dependency input: `--dependencies path.json`, with schemaVersion 1.0.0 and edges containing targetSourceId, propositionId, relationshipType, material (boolean), confidence (EXPLICIT), and constructionRelevance (DIRECT/CONDITIONAL). Other edges remain unresolved; the dependency discovery producer must explicitly adapt to this input. The workflow retains bounded batches and attempt metadata, with backoff and manual disposition of permanent failures. Candidate files are short-lived; a candidate can be retried after retention expires if not imported. Previous metadata can be supplied with `--previous`. Priority is a historical lead count of distinct construction propositions, not a validated current assessment count. No free-text identity inference is used.

The main acquisition workflow runs after acquisition manifest or acquisition implementation changes and daily. Prior successful push, scheduled and manual attempts supply retry metadata. Access challenges are never bypassed; temporary access or incomplete transport failures use conservative backoff. Candidate downloads remain review-only.
