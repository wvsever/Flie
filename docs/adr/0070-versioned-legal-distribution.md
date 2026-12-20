# ADR 0070 — Versioned operational legal knowledge distribution

Status: accepted by the agent on 2026-12-19 for the read-only, non-deployed transport slice. Production activation and publishing authorization remain separate decisions.

## Decision

Use the existing evidence-validating retrieval implementation ([ADR 0061](0061-belgian-legal-knowledge-quality.md)) as the only eligibility producer. A fresh projection for an explicit date and clean pinned Git revision is mandatory. Export only construction ACTIONABLE records; counts distinguish all modes, while historical, contextual, excluded and restricted records remain in the Factory. ACTIONABLE is a research candidate, not an applicable obligation. The transport does not generate executable rules or change the [compliance engine](0025-compliance-engine.md).

Separate the tiers:

- D1 holds an explicit allowlist of published manifest digests and projection dates, with irreversible revocation. No caller-supplied manifest is authoritative.
- R2 holds immutable SHA-256-addressed UTF-8 JSON objects under `legal/v1/objects/<digest>`: manifest, kind-partitioned index pages (maximum 20 entries), and individually requested detail objects. A manifest binds the exact Git revision, corpus and source registry digests, date, and retrieval/policy versions. Index pages contain bounded titles, actors, jurisdictions and exact proposition/detail digests. Details contain scope, action, eligibility reasons and source/passage references resolvable against that pinned revision. No archived text, full assessments or legal research files are copied.
- Existing Git research and archived evidence remain the source of truth. No full-corpus Worker import, vector database, model call, or additional paid service.

Exported files reuse identical content across revisions; changing a manifest, page or detail yields a different digest. Page boundaries may shift when records are inserted or removed. Publish the entire reachable object set before allowing a version in D1; a separate trusted publisher must verify every digest and provenance and reconcile revocations before activation. Never upload an untrusted PR artifact as authoritative data. Revoked versions cannot be served even for conditional requests. The schema in `infrastructure/legal-knowledge/registry.sql` is separate from application migrations and is not deployed.

## API contract (unmounted Worker handler)

The HTTP handler accepts GET and the following query parameters; the caller must pin a published manifest version and exact projection date:

| Query | Result | Object reads, excluding D1 |
| --- | --- | ---: |
| `version=<sha256>&asOf=YYYY-MM-DD` | Manifest with partition locators and mode counts | 1 |
| Add `kind=obligation&page=0` | Bounded page of research candidates, next-page cursor | 2 |
| Add `jurisdiction=BE-VLG` to a page | Exact jurisdiction filter within that page; continue until nextPage is null | 2 |
| Add `id=<proposition-id>` to an unfiltered page | Detail and exact provenance; applicability UNKNOWN | 3 |

Jurisdiction filtering is exact, not a legal jurisdiction inference; callers must also consult relevant federal and EU partitions/pages. An empty page (or bundle) does not establish absence of legal duties. Requests cannot supply facts, arbitrary storage paths, or arbitrary evidence digests. A missing, revoked or date-mismatched version returns 404; malformed queries return 400; corrupt/missing referenced objects return 503 with UNKNOWN. Every read verifies bytes against the digest and enforces a 128 KiB per-object budget. Cache revalidation uses an exact response ETag after the D1 publication check; no shared CDN cache or private scenario cache is introduced.

Applicability stays UNKNOWN, with explicit unresolved information requirements, until an independently verified digest-bound applicability contract exists. Existing runtime rules are not silently joined by title, identifier similarity or register link. The transport is not yet attached to the authenticated company router, does not alter access control, and has no deployment or production publication workflow.

## Verification and resource envelope

The exporter can be invoked in an authorized hosted runner from a clean checkout, with the existing legal tooling dependencies:

```bash
PYTHONPATH=scripts python3 -m legalfactory.distribution \
  --root . --as-of 2026-12-19 --output "$RUNNER_TEMP/legal-objects"
```

The exporter reports bundle bytes, new object bytes, reused and created objects, manifest bytes and elapsed time. The Worker reports reads, bytes and elapsed time in response headers; conditional requests still pay the bounded storage reads. Use response UTF-8 bytes as a context-size proxy, not as measured model tokens. No production traffic or free-tier quota claim follows from these counters.

Synthetic regressions cover deterministic ordering, incremental reuse, restriction exclusion, unknown applicability, duplicate identity, missing evidence, corrupt storage, unlisted objects, query injection and cache revocation. Existing GitHub Actions legal retrieval and backend test jobs own these tests. Actual hosted results must be recorded separately from written tests.

Before activation, implement the trusted publication/revocation workflow, integrate the independently verified applicability contract, review caller authorization and rate limits, test D1/R2 in hosted emulation, and measure actual representative-corpus size, P50/P95/P99 latency, R2 operations, D1 rows read, Worker CPU, request volumes and model token consumption. Compare with current Cloudflare quotas; do not activate paid resources without authorization.
