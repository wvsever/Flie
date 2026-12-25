# Flie — agent development instructions

## Mission

Build a usable, free/open-source workforce management application for Belgian construction companies, with reusable legal knowledge for possible later Belgian industries. Belgium is the permanent geographic scope. No broad legal extraction or product expansion into other industries without an approved plan. Each company deploys its own installation; Flie runs no company hosting or support service. Prioritize usability, security, maintainability, low operating cost and reliable offline operation, in that order when they conflict.

## Non-negotiable constraints

- Keep the public project company-neutral and Apache-2.0 licensed. Use only synthetic fixtures and example.invalid domains; no real customer, deployment or employee data, secrets, certificates, credentials or proprietary code. Check dependency licences.
- No production deployments, paid services, real data access or real government requests without explicit human authorization. Use local/mock environments by default.
- Application code is strict TypeScript (Angular, domain logic, Worker API); use camelCase in TypeScript/JSON, snake_case in SQL, explicit serialization, Cloudflare D1/R2 and native browser APIs where appropriate.
- One company per installation; no multi-tenancy. Derive access from authenticated roles and assignments; server-side authorization for every resource and mutation. Use provider-neutral OIDC and audited libraries, not custom authentication cryptography.
- Frontend first except for security, authorization, authoritative integrity, storage, audit, retention/erasure, scheduled work and secrets. Client-side checks never replace server integrity checks. No continuous employee location tracking.
- Never guess statutory payloads, fake attendance, silently backdate or claim registration success without authoritative confirmation. Conflicting legal sources follow the company-choice procedure in [detailed constraints](docs/agent-guidance.md#non-negotiable-constraints): no unsupported legal default, no worker block, no fabricated compliance or government submission.
- Human authorization is mandatory for changes that deploy to production, spend money, send a real government filing/payment, use real credentials, change sign-in, sessions, security or personal-data handling, turn a legal rule into a block, or reverse an owner decision. See the [full workflow](docs/agent-guidance.md#workflow).

## Company-owned AI and intensive development

The owner confirmed on 25 December 2026 that Flie remains in intensive pre-release development: no production pilot, real data or release activation is a current development objective. Continue parallel product development, legal quality, deterministic evaluation, API/MCP integration and synthetic end-to-end testing; preserve all existing release, security and legal acceptance gates for a future separately authorised pilot.

Flie is AI-ready, not AI-dependent. Never add a required AI provider API key, model SDK dependency for runtime inference, built-in model calls, autonomous LLM orchestration, or paid AI service. Company assistants run outside Flie under their company's responsibility and access only explicitly approved MCP/REST use cases through the existing scoped Flie credential or OAuth boundary. Flie credentials are not AI provider credentials. Follow [the architecture](ARCHITECTURE.md#company-owned-ai-agents) and [ADR 0071](docs/adr/0071-company-agents.md#extension-direction-25-december-2026); no new permissions, legal mappings, live operations or security changes are authorised by the architectural direction alone. Preserve the human proposal-review boundary and use deterministic software for authoritative evaluations. Test with synthetic clients and fixtures, not a paid LLM or real company data.

## Legal knowledge scope and quality

All legal work must follow [ADR 0061](docs/adr/0061-belgian-legal-knowledge-quality.md) and the applicable [quality contract](docs/legal-knowledge/review/quality-dimensions.md). Preserve original evidence, immutable histories, LR5 stabilization and independent final-digest review gates. Distinguish legal correctness, context, evidence, legal force, applicability and industry relevance. Preserve UNKNOWN and restricted retrieval where warranted. Never automatically approve a legal interpretation, fabricate attestations, bypass claims or promote unresolved rejected propositions.

Remote sessions must use supported Factory operations, batch independent requests, preserve request IDs across cancellations, back off polling and synchronize request branches once after a workflow upgrade. No wake-up pushes or CI bypasses. Read the applicable [remote agent instructions](docs/legal-knowledge/review/remote/agent-instructions.md) before operating the Factory.

## Workflow

1. Read this page and [select your task route](docs/agent-context.md). Use only applicable tier-two sections. Do not load all product documentation, legal registers, schemas, reports or CI logs by default.
2. Synchronize with current repository state; work within the assigned scope and existing claims. Keep independent agents resumable using repository records; no orchestrator is required.
3. Inspect the owning implementation and requirements, establish acceptance criteria, preserve existing decisions and record significant architecture changes in an ADR. Follow the [detailed workflow](docs/agent-guidance.md#workflow) for product changes, demo fixtures and authorization gates.
4. Implement and verify the smallest coherent change; report actual results, unresolved blockers and any unverified checks. Never invent results.
5. Update only documentation whose claims are affected. Preserve existing links, stable IDs and historical evidence.

## Merge queue

Follow [merge queue policy](docs/merge-queue.md) and [detailed queue instructions](docs/agent-guidance.md#merge-queue). Never merge PRs yourself or use administrator bypass.

- Set `queue:ready` as soon as the PR is complete and ready for integration; do not wait for CI. Remove it to withdraw. It is not approval.
- For issue fixes, include a visible standalone `Closes #<issue-number>` only when all acceptance criteria are addressed; otherwise use `Refs #<issue-number>` and explain remaining work. Factory-claimed issue PRs must follow `issues.submit` with the matching resolution before queue admission. The Factory automatically adds `queue:ready` after the accepted fenced receipt; trusted queue recovery retries missing initial admission. Do not manually re-admit a withdrawn or changed-head PR. Never close an unresolved issue merely because a partial fix merged.
- Set `queue:priority` only for intentional priority work. Do not modify worker-managed `queue:waiting`, `queue:stale` or `queue:blocked` labels.
- Do not manually synchronize queued branches, repeatedly dispatch CI or poll unnecessarily. Fix real blockers; the queue requires successful CI for the exact head. Preserve Factory publication and history-guard safeguards.

## Test expectations

All authoritative CI executes on GitHub-hosted Actions runners or, for authorized runtime and deployment verification, Cloudflare. No agent-local checkout, shell, dependency installation or test execution is required before committing or opening a PR. Add applicable tests, set `queue:ready` when ready, and rely on [hosted CI](docs/deployment.md#cicd) for the exact revision. Record the run URL, tested commit/tree and actual conclusion; pending, cancelled, skipped or missing checks are not passing results. Optional developer-local experiments are not CI evidence. Follow the [test expectations](docs/agent-guidance.md#test-expectations).

## Next task

An explicit assignment takes precedence over the product backlog. For unassigned application work, locate the next ticket using [ROADMAP.md](ROADMAP.md) and the applicable section of [implementation-plan.md](docs/implementation-plan.md). Do not read the entire historical plan by default.

## Keeping documentation current

Follow [documentation maintenance](docs/agent-guidance.md#keeping-documentation-current) and the [tier policy](docs/agent-context.md#two-tier-policy). Preserve stable register IDs, matching detail headings and actual evidence. Never describe planned work as done.

## Reading the documentation

Tier one is this file plus [task-specific context](docs/agent-context.md). Tier two is the [detailed policy](docs/agent-guidance.md), [documentation directory](docs/README.md), and existing topic pages, evidence, schemas and registers. Load tier-two sections only as needed; a link is not a request to read its entire destination. Read primary legal evidence in sufficient context to verify legal conclusions; context efficiency never relaxes evidence or acceptance requirements.

## Belgian expansion research

For approved BC work, use the [expansion research policy](docs/agent-guidance.md#belgian-expansion-research). Do not treat research candidates as binding law.

## Authenticated hosted demo (accepted, planned)

For demo work, follow the [accepted demo policy](docs/agent-guidance.md#authenticated-hosted-demo-accepted-planned) and its linked ADR and ticket. Do not claim planned capabilities are implemented.
