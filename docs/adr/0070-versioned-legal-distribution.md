# ADR 0070 — Versioned operational legal knowledge distribution

Status: initial transport accepted by the agent on 2026-12-19; opt-in publication and authenticated research evaluation amendment accepted by the agent on 2026-12-20 at the owner's request. Production activation remains a separate decision.

## Decision

Use the existing evidence-validating retrieval implementation ([ADR 0061](0061-belgian-legal-knowledge-quality.md)) as the only eligibility producer. A fresh projection for an explicit date and clean pinned Git revision is mandatory. Export only construction ACTIONABLE records that also satisfy the strict trusted-retrieval contract for their exact recorded scope; counts distinguish all modes and withheld ACTIONABLE candidates. Historical, contextual, excluded, restricted and insufficiently verified records remain in the Factory. ACTIONABLE is a research candidate, not an applicable obligation. The transport does not generate executable rules or change the [compliance engine](0025-compliance-engine.md).

Separate the tiers:

- D1 holds an explicit allowlist of published manifest digests and projection dates, with irreversible revocation. No caller-supplied manifest is authoritative.
- R2 holds immutable SHA-256-addressed UTF-8 JSON objects under `legal/v2/objects/<digest>`: manifest, kind-partitioned index pages (maximum 20 entries), and individually requested detail objects. A manifest binds the exact Git revision, corpus and source registry digests, date, and retrieval/policy versions. Index pages contain bounded titles, actors, jurisdictions and exact proposition/detail digests. Details contain scope, action, eligibility reasons and source/passage references resolvable against that pinned revision. No archived text, full assessments or legal research files are copied.
- Existing Git research and archived evidence remain the source of truth. No full-corpus Worker import, vector database, model call, or additional paid service.

Exported files reuse identical content across revisions; changing a manifest, page or detail yields a different digest. Page boundaries may shift when records are inserted or removed. Publish the entire reachable object set before allowing a version in D1; a separate trusted publisher must verify every digest and provenance and reconcile revocations before activation. Never upload an untrusted PR artifact as authoritative data. Revoked versions cannot be served even for conditional requests. The schema in `infrastructure/legal-knowledge/registry.sql` is separate from application migrations and is not deployed.

## API contract (optional authenticated Worker route)

The same-origin endpoint `/api/v1/legal-knowledge` accepts GET and POST with the following query parameters; the caller must pin a published manifest version and exact projection date:

| Query | Result | Object reads, excluding D1 |
| --- | --- | ---: |
| `version=<sha256>&asOf=YYYY-MM-DD` | Manifest with partition locators and mode counts | 1 |
| Add `kind=obligation&page=0` | Bounded page of research candidates, next-page cursor | 2 |
| Add `jurisdiction=BE-VLG` to a page | Exact jurisdiction filter within that page; continue until nextPage is null | 2 |
| Add `id=<proposition-id>` to an unfiltered page | Detail and exact provenance; applicability UNKNOWN | 3 |

Jurisdiction filtering is exact, not a legal jurisdiction inference; callers must also consult relevant federal and EU partitions/pages. An empty page (or bundle) does not establish absence of legal duties. GET accepts no facts; neither method accepts arbitrary storage paths, evidence digests or mapping approvals. A missing, revoked or date-mismatched version returns 404; malformed queries return 400; corrupt/missing referenced objects return 503 with UNKNOWN. Every read verifies bytes against the digest and enforces a 128 KiB per-object budget. Cache revalidation uses an exact response ETag after the D1 publication check; no shared CDN cache or private scenario cache is introduced.

GET always returns research, not a scenario decision. POST on an exact detail locator accepts at most 8 KiB of the closed scenario-fact object (see the [OpenAPI contract](../../contracts/openapi.yaml)). The handler uses the existing independently reviewed mapping admission contract, exact manifest/proposition bindings and three-valued logic; a missing approved mapping returns UNKNOWN. Missing or invalid typed facts remain unknown; false conditions, verified exceptions and reviewed transition conditions are handled deterministically. Facts are not stored, logged or returned, and POST has no ETag or shared cache. The existing runtime compliance engine is unchanged. The production mapping catalogue starts empty: no legal rule is approved by this amendment.

Access requires an existing administrator session; employees, supervisors, customers and public/authenticated demos cannot use the route. GET and POST share the existing per-member rate limit. Both separate bindings `LEGAL_DB` and `LEGAL_OBJECTS` must be configured; otherwise the endpoint is unavailable. Neither production configuration nor deployment is changed. The Node host without these optional bindings also refuses access.

## Verification and resource envelope

The exporter can be invoked in an authorized hosted runner from a clean checkout, with the existing legal tooling dependencies:

```bash
PYTHONPATH=scripts python3 -m legalfactory.distribution \
  --root . --as-of 2026-12-19 --output "$RUNNER_TEMP/legal-objects"
```

The exporter reports bundle bytes, new object bytes, reused and created objects, manifest bytes and elapsed time. The Worker reports reads, bytes and elapsed time in response headers; conditional requests still pay the bounded storage reads. Use response UTF-8 bytes as a context-size proxy, not as measured model tokens. No production traffic or free-tier quota claim follows from these counters.

Synthetic regressions cover deterministic ordering, incremental reuse, restriction exclusion, unknown applicability, duplicate identity, missing evidence, corrupt storage, unlisted objects, query injection and cache revocation. Existing GitHub Actions legal retrieval and backend test jobs own these tests. Actual hosted results must be recorded separately from written tests.

The existing LR7 full/code-change projection emits distribution-metrics.json using its fresh in-process evidence-validated report, without a second corpus validation. A blocked export is reported separately. The backend hosted D1/R2 emulator test logs a 30-request workload with P50/P95/P99 wall latency, D1 registry rows read, R2 operations and bytes, bundle bytes and response-context bytes. It also checks authorization, rate limiting, three-valued results, revocation and no scenario caching. Actual deployed edge CPU, production traffic, and model tokens are deliberately null until an authorized measurement exists. A byte count is not a token count.

## Owner-authorized publication

The [manual publication workflow](../../.github/workflows/legal-knowledge-publication.yml) is restricted to protected main, uses a clean checkout, and never accepts a PR artifact as authority. It reuses the strict eligibility and mapping gate, verifies the entire reachable graph, then uploads missing content-addressed R2 objects, verifies existing and uploaded bytes, and registers the version last. A failed operation may leave unreferenced immutable objects but never registers an incomplete graph. Repeated publication reuses matching objects. Revocation inserts or updates an irreversible tombstone for the exact version and date; subsequent conditional requests fail closed. Schema v1 objects are not accepted by the v2 route.

Before enabling it, the installation owner must authorize the target account and budget, create a private standard-storage R2 bucket and separate D1 database, apply `infrastructure/legal-knowledge/registry.sql`, and configure the optional bindings on the Worker. Configure a GitHub environment named `legal-knowledge-publication` with main-only deployment policy and required owner approval; set the environment variable `FLIE_LEGAL_PUBLICATION_AUTHORIZED=true`, the target account/database/bucket variables (`CLOUDFLARE_ACCOUNT_ID`, `FLIE_LEGAL_D1_ID`, `FLIE_LEGAL_R2_BUCKET`) and a narrowly scoped `CLOUDFLARE_API_TOKEN` secret with D1 query/write and private R2 object read/write. Use a separate publication identity, not application credentials. Do not configure production secrets on PR workflows. Trigger publish with an explicit date and blank version; for revocation supply the exact version/date. Preserve the published manifest digest for pinned consumers. No automatic publication or deployment is enabled.

Consult [Workers limits](https://developers.cloudflare.com/workers/platform/limits/), [D1 pricing](https://developers.cloudflare.com/d1/platform/pricing/) and [R2 pricing](https://developers.cloudflare.com/r2/pricing/) before activation. Account-level limits and other workloads share the free allowances. Measure real Worker CPU, request volumes, storage over retained versions and agent token usage on the authorized deployment; do not infer them from synthetic tests or enable paid services. The environment and resources have not been created by this implementation.
