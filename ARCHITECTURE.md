# Architecture

Status: proposed baseline (2026-11-29). Implementation decisions must be validated through Phase 0. The repository implements the layout below. Toolchain choices are in [ADR 0003](docs/adr/0003-scaffold-toolchain.md); sign-in and sessions are in [ADR 0004](docs/adr/0004-provider-neutral-sign-in.md); worksite access and effective dates are in [ADR 0005](docs/adr/0005-worksite-access-and-effective-dates.md); internal time events are in [ADR 0006](docs/adr/0006-internal-time-events.md); the offline outbox is in [ADR 0007](docs/adr/0007-offline-outbox.md); timesheet approval and export are in [ADR 0008](docs/adr/0008-timesheet-approval.md); work orders are in [ADR 0009](docs/adr/0009-work-orders.md); work-order photos are in [ADR 0010](docs/adr/0010-work-order-photos.md); shift planning is in [ADR 0011](docs/adr/0011-shift-planning.md). Edge CPU and quota behaviour remain unmeasured (A3).

## Product domains and legal knowledge

Belgium is the permanent jurisdictional boundary; construction is the first product domain. A shared, source-backed Belgian legal knowledge layer is reusable across future industry modules. Legal applicability, legal correctness and current product relevance are independent; cross-sector or contextual knowledge does not activate a feature or a compliance rule. No new deployment model, runtime rule or future-sector feature is authorized by this direction. See [ADR 0061](docs/adr/0061-belgian-legal-knowledge-quality.md) and [implementation contract](docs/legal-knowledge/review/quality-dimensions.md).

## Topology

```mermaid
flowchart TD
    U[Employee PWA / Manager portal] --> A[Angular static assets]
    U -->|Same-origin HTTPS API| W[TypeScript Worker]
    U --> I[IndexedDB outbox / local drafts]
    W --> D[(D1 SQLite)]
    W --> R[(Private R2 bucket)]
    W --> O[OIDC identity provider]
    W --> G[Country integration adapters]
    G --> S[Government services]
```

Prefer one Worker deployment with static assets and same-origin `/api/v1/*` routes. Keep the domain module independent of Cloudflare bindings. Make cloud bindings explicit. Local development uses Wrangler/Miniflare and local D1/R2 emulation; remote bindings disabled by default. Do not assume full server portability until a second adapter exists.

## Company-owned AI agents

Direction confirmed by the owner on 25 December 2026: Flie is an AI-ready, independently usable construction operating platform, not an AI provider or agent orchestrator. Each company's external assistant chooses its own model, provider, credentials, execution schedule and cost. Flie never initiates model calls, requires an AI provider API key, or relies on an LLM for normal operation. Existing deterministic jobs, CI and the manually initiated Legal Factory research and review sessions remain separate from company-agent operation.

```mermaid
flowchart TD
    E[Company-owned external assistant] -->|MCP or agent REST API| B[Scoped agent authentication and authorisation]
    B --> C[Shared application use cases]
    C --> R[Authorised records and bounded proposals]
    C --> L[Deterministic legal evaluation]
    K[Versioned independently reviewed legal knowledge] --> L
    R --> H[Authorised human review]
    H --> S[Business records and audit]
```

This is the target architecture, not a claim that every depicted capability is implemented. The current agent permissions and five dossier tools are defined by [ADR 0071](docs/adr/0071-company-agents.md) and its [remote connection extension](docs/adr/0076-remote-agent-connection.md). Do not widen these permissions without a separately reviewed feature decision. The agent REST API and MCP are alternative transports for explicitly exposed, versioned use cases, not unrestricted access to the staff API, database or Factory control plane. Keep tool schemas and business semantics shared between transports; enforce permissions, object scope, validation, rate limits, idempotency and audit on the server. An external agent is an untrusted, independently revocable principal, never a borrowed staff session. Use the existing Flie access key or OAuth consent flows; neither is an AI provider key.

Extend in small vertical slices: authorised read-only facts; deterministic readiness, obligation and deadline queries; then narrowly scoped proposals for an authorised person to review. Do not expose execution of filings, payments, signatures, approvals, exports, security settings or other currently prohibited operations. Any later change to those boundaries needs a separate explicit owner decision. Proposals remain isolated from authoritative records and evaluations until accepted through the existing application use case.

Legal responses must distinguish facts, research candidates and approved applicable rules. Use the existing [versioned distribution and reviewed mapping contract](docs/adr/0070-versioned-legal-distribution.md), pinned evidence and temporal applicability, and [production acceptance gates](docs/legal-knowledge/production-acceptance.md). Missing facts, stale or revoked knowledge, unapproved mappings and unresolved contradictions fail closed with UNKNOWN or unavailable, never a guessed obligation or compliance assertion. Do not make the assistant's interpretation authoritative. Do not grant agent access to the existing administrator-only legal route; introduce a dedicated, separately approved minimal scope and shared deterministic application use case if required. The frontend-first rule remains; server evaluation is justified where an authoritative contract, shared integrity or protected facts require it, not to move display-only calculations to the server.

The company's AI provider receives the data it reads; minimise fields and context, make the scope and disclosure visible to the consenting administrator, and treat retrieved documents and agent input as untrusted. Do not put AI credentials or confidential company data in repository fixtures or logs. Test the application without any assistant, plus synthetic agent requests and hostile inputs, without requiring a model API in CI. See the [agent integration direction](docs/adr/0071-company-agents.md#extension-direction-25-december-2026).

## Monorepo

```text
frontend/                  Angular PWA, employee and admin views
backend/
  src/domain/           TypeScript entities and rules
  src/application/      Use cases and repository ports
  src/worker/           HTTP routes, Cloudflare adapters
  src/integrations/     Country-specific integration adapters
  test/                 Backend unit and local D1/R2 integration tests
database/migrations/       Ordered SQLite migrations
database/seed/             Synthetic demonstration data
infrastructure/            Wrangler templates and deployment docs
contracts/                 OpenAPI and shared API examples
scripts/                   TypeScript tooling (local smoke test)
tests/e2e/                 Playwright browser tests
assets/                    Brand assets
docs/                      Specs and ADRs
.github/workflows/         CI; explicit deployment approvals
```

## Identity and access model
Each company deploys Flie into its own cloud account. An installation serves exactly one company and the project runs no shared service. There is no multi-tenancy: no tenant identifier, organisation switching or shared multi-company data. A group with several legal entities runs one installation per entity. See [ADR 0002](docs/adr/0002-single-company-installation.md). Every user belongs to the installation's company. Roles: employee, supervisor (assigned sites), company admin; separate operator role only when needed. Authenticate using a vetted OIDC provider (implemented provider-neutrally, see [ADR 0004](docs/adr/0004-provider-neutral-sign-in.md)); verify issuer, audience, expiry, nonce/state and active user status as applicable. Prefer server-managed secure sessions with HttpOnly, Secure, SameSite cookies and CSRF protection for mutations. No browser-stored long-lived secrets. MFA for administrators where supported. No global admin access to business data by default.

Isolation between companies comes from separate deployments, databases and buckets. Inside an installation, authorise every read and write by role, assigned sites and record ownership: a worker reaches their own records, a supervisor their assigned sites and crews. Enforce object authorization before upload/download. D1 does not provide automatic row-level security: test every data path. Use prepared statements, indexed queries and pagination.

## Where code runs

Frontend first ([D-4af09161-0295-485a-bbdc-c8442983d726](docs/decisions-details.md#d-4af09161-0295-485a-bbdc-c8442983d726)). Put new logic in the frontend unless it must run on the server. The server keeps only what a phone cannot be trusted with: sign-in and sessions, authorisation, the rules that keep records valid (one timeline, idempotency, versions, approvals), storage, audit, retention and erasure, scheduled work, and anything that holds a secret such as provider or government credentials. Everything else belongs in the frontend: screens, wording, calculations for display, filtering, sorting, summaries, file formatting, suggestions and warnings. A check the frontend makes for the user's convenience never replaces the server's check. The API returns authorised records and the frontend shapes them, so an endpoint that only reformats or summarises data the caller may already read is not added. Existing server code is not rewritten for this rule; it applies to new work and to code that is changed anyway.

## API conventions
`/api/v1` JSON, documented OpenAPI, camelCase, UTC ISO 8601 timestamps plus IANA timezone for display, opaque IDs. Use consistent problem responses, explicit status codes, validation and request IDs. Mutations have idempotency keys scoped to actor and operation; same key with different payload returns conflict. Never trust client-calculated totals or permissions. Optimistic versions detect concurrent edits. Workflows use immutable raw events and auditable corrections.

## Offline model
Cache application shell, not sensitive API responses in the service worker. IndexedDB holds bounded, account-scoped drafts and a durable outbox with client mutation UUIDs, capturedAt and sync state. Retry on app start, reconnect and explicit user action; background sync is optional and not guaranteed on iOS. On sign-out or account switch, hide the previous account's cached records and keep its unsynced drafts unreadable to the next account. Warn about unsynced drafts before sign-out. Those drafts are kept for the same account and sent when that member signs in again. The app opens offline for the last confirmed member for 14 days ([ADR 0007](docs/adr/0007-offline-outbox.md)). Limit retention and storage, handle quota errors, and display pending/rejected/confirmed separately. Offline statutory attendance must never be represented as successful or queued for blind historical submission; direct users to official fallback when appropriate.

## Data and files
D1 stores business records and file metadata. R2 stores private binary objects only. Use randomized object keys and server-authorized short-lived upload/download URLs or a streaming authenticated Worker route. Upload reservations expire; finalize only after object size/type/ownership checks; clean up abandoned uploads. See docs/photos.md. Backup and restore procedures must cover both D1 and R2, including consistency and deletion obligations.

## Statutory attendance
Internal timekeeping and official submissions are separate bounded contexts. Provide `AttendanceProvider` abstraction and capability discovery, mock by default. Persist official request references, acknowledgement/rejection, idempotency and reconciliation state. After an ambiguous external timeout, reconcile before retrying. See docs/belgium.md.

## Cost and reliability
Free tier is a target, not an SLA. Monitor Worker CPU, bundle size, requests, D1 scanned/written rows and R2 bytes/operations. Prefer efficient indexes, bounded requests, direct compressed uploads, caching static assets only, and no polling loops. Free quotas can reject requests; provide graceful failure and official statutory fallback. Benchmark signing/authentication within the Worker limits. EU D1/R2 jurisdiction does not ensure EU-only compute; assess transfer terms and alternative EU-hosted deployment before real personal data.

## Portability
Keep domain rules independent, SQL migrations SQLite-compatible where possible, and storage behind an object-store interface. Document exports in CSV/JSON and object manifest. Cloudflare is first deployment target, not a promise of zero vendor dependencies. An experimental [Node.js host](docs/node-host.md) runs the same Worker module with SQLite and an S3-compatible bucket in place of D1 and R2 and passes the same API conformance suite ([ADR 0022](docs/adr/0022-node-host.md)).

## Official platform references
- https://developers.cloudflare.com/workers/languages/typescript/
- https://developers.cloudflare.com/workers/platform/limits/
- https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/
- https://developers.cloudflare.com/workers/local-development/
- https://developers.cloudflare.com/d1/platform/pricing/
- https://developers.cloudflare.com/r2/pricing/

## Hosted demo target (accepted; implementation pending)

One shared synthetic company on existing Cloudflare Worker/D1/KV, independent reviewer sessions through Google and Microsoft OIDC. Reviewer principal is not a company member; active fictional member is the effective RBAC actor. Selection is server-side and role/site scope is checked on each request. No workspace or tenant dimension. Demo environment detection is separate from provider configuration; preserve restrictions/reset, no anonymous fallback and no production persona API. [ADR amendment](docs/adr/0016-public-demo-mode.md#amendment-authenticated-shared-demo-approved-30-november-2026) · [DEMO-AUTH](docs/implementation-plan.md#ticket-demo-auth).
