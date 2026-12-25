# Detailed agent development instructions (tier two)

[Agent entry point](../AGENTS.md) · [Task-specific context](agent-context.md)

This is the detailed policy companion to AGENTS.md. Read only the sections applicable to your assigned task. AGENTS.md is always loaded and binding; this page adds detail and does not repeat it.

## Mission
Flie aims to cover as much of the work of Belgian construction companies as software can; they are the first product domain. Design reusable legal knowledge and shared capabilities for potential later Belgian industries with substantial administrative burdens. Each company deploys Flie into its own cloud account with an AI agent and operates it there, so installation, upgrade and recovery must work from the release and its documentation alone.

## Non-negotiable constraints
The full list is in [AGENTS.md](../AGENTS.md#non-negotiable-constraints). These points add detail.

- No multi-tenancy means no tenant identifiers, organisation switching or shared multi-company data. Never derive access from an untrusted request body.
- Sign-in is provider-neutral: each company chooses its own identity provider and sign-in method, and validates its quota, cost and security before production.
- Conflicts between legal sources are settled by the construction company, not by Flie. Where law texts, official guidance or other official sources disagree on a value Flie's behaviour depends on (a start date, threshold, amount or scope), record the conflict once in the open-question register with both readings and their sources, and let the company's administrator provide the value the company applies, after consulting its own advisor. Show both readings; default to the value of a legal instrument in force, or *unknown* where there is none (an annotation or a provision not yet in force is not such a value); let only a legal instrument change the default, never guidance or an authority's answer; do not reopen a point an owner's decision already covers. Record who set the value, when and, where given, on whose advice in the audit trail; show it as the company's own unvalidated value; never claim compliance because of it, never block a worker on it and never report it to a government service as fact. A conflict that changes no behaviour is recorded as documentation only ([D-047877e9-2593-41f5-8123-bc55b8264a28](decisions-details.md#d-047877e9-2593-41f5-8123-bc55b8264a28)).
- Request only proportionate personal data, for a defined purpose.
- Frontend first. Put new logic in the frontend unless it must run on the server. The server keeps only what a phone cannot be trusted with: sign-in and sessions, authorisation, the rules that keep records valid (one timeline, idempotency, versions, approvals), storage, audit, retention and erasure, scheduled work, and anything that holds a secret such as provider or government credentials. Everything else belongs in the frontend: screens, wording, calculations for display, filtering, sorting, summaries, file formatting, suggestions and warnings. A check the frontend makes for the user's convenience never replaces the server's check.

## Company-owned AI and intensive development

The owner confirmed on 25 December 2026 that Flie remains in intensive pre-release development: no production pilot, real data or release activation is a current development objective. Continue parallel product development, legal quality, deterministic evaluation, API/MCP integration and synthetic end-to-end testing; preserve all existing release, security and legal acceptance gates for a future separately authorised pilot.

Flie is AI-ready, not AI-dependent. Never add a required AI provider API key, model SDK dependency for runtime inference, built-in model calls, autonomous LLM orchestration, or paid AI service. Company assistants run outside Flie under their company's responsibility and access only explicitly approved MCP/REST use cases through the existing scoped Flie credential or OAuth boundary. Flie credentials are not AI provider credentials. Follow [the architecture](ARCHITECTURE.md#company-owned-ai-agents) and [ADR 0071](docs/adr/0071-company-agents.md#extension-direction-25-december-2026); no new permissions, legal mappings, live operations or security changes are authorised by the architectural direction alone. Preserve the human proposal-review boundary and use deterministic software for authoritative evaluations. Test with synthetic clients and fixtures, not a paid LLM or real company data.

## Legal knowledge scope and quality

Follow [ADR 0061](adr/0061-belgian-legal-knowledge-quality.md) and its [implementation contract](legal-knowledge/review/quality-dimensions.md). Quality before quantity. A correct claim outside construction is not an incorrect claim. Until the new contract is implemented, preserve legacy REJECTED decisions and do not fabricate new status fields or bypass existing gates. Review agents may classify rejected records as a planned research task; no automatic approval or expansion into future sectors. Sessions without a checkout validate propositions, batches and branches with the read-only `validate.*` requests of the [remote factory interface](legal-knowledge/review/remote-execution.md); their answers are bound to a commit and digests and complement required CI, never replace it.

Remote Factory sessions put independent requests in one commit and use multi-record operations. See the [remote agent instructions](legal-knowledge/review/remote/agent-instructions.md).

## Workflow

For pull requests, follow the [merge queue instructions](#merge-queue).
1. Follow the [task-specific context route](agent-context.md). Read only relevant sections of README, STATUS, ARCHITECTURE, ROADMAP, SECURITY and other detail documents when needed. Inspect existing files before changing them.
2. Pick one small roadmap slice, state assumptions and acceptance criteria. Record significant architecture changes in an ADR under docs/adr/. Accept your own ADR or amendment (status line "accepted by the agent on <date>"), build it and name it in your report. Leave it *proposed* and ask the owner before building only if it deploys to production, creates a paid service or spends money, sends a real government filing or payment, uses real credentials, changes sign-in, sessions, security or personal-data handling, turns a legal rule into a block, or reverses an owner's decision ([D-5976a360-08f0-45f3-8a76-b0a6ea58eac6](decisions-details.md#d-5976a360-08f0-45f3-8a76-b0a6ea58eac6)).
3. Implement end-to-end with synthetic data and tests; keep vendor adapters separate from domain logic.
   - **Worker screens stay simple:** checking in and checking out is the worker's main task. Do not add fields, sections or steps to a worker's screens by default. An extra worker feature is off by default, and the company's administrator switches it on under **Settings → Company choices**, or the setting that owns it, when the company needs it. Office and administrator screens may hold more.
   - **Menu:** every new page a role can use is reachable from the navigation in `frontend/src/app/shell/shell.ts` for that role. The tab bar shows four items and **More** holds the rest, so add the page to the role's list and extend the shell browser test in `tests/e2e/shell.spec.ts`. A page that belongs to another page, such as a detail or a settings sub-page, may instead be linked from that page.
   - **Demo data:** extend `scripts/demo-data.ts` (with names and text in `scripts/demo-fixtures.ts`) so the demo company shows the feature in use, then regenerate the public demo's snapshot with `npm run demo:snapshot` and add the steps to try it to [the demo guide](demo-guide.md). Only synthetic data; nothing that reaches a live government or provider service.
4. Add or update applicable tests and publish the PR for hosted CI (GitHub Actions or authorized Cloudflare runtime checks). Do not require an agent-local checkout, shell or test run. Report actual hosted run URLs, tested revisions, results and failures; distinguish written tests from executed tests. Never invent test results.
5. Update docs and roadmap only for genuinely completed work. Keep diffs reviewable. Do not commit generated build outputs or secrets.

## Merge queue

The active [merge queue](merge-queue.md) synchronizes branches, reruns CI and merges under the rulesets. AGENTS.md says when to set `queue:ready` and `queue:priority`; priority cannot overtake the reserved head. The other labels are worker-managed:

- `queue:waiting`: worker-managed; wait for CI, approval or the reserved head.
- `queue:stale`: worker-managed; behind main, synchronizing or waiting its turn. Do not synchronize manually.
- `queue:blocked`: worker-managed; inspect the queue reason and fix the actual blocker.

Other authors' PRs still need owner approval; failed CI, conflicts, unresolved conversations and stale legal propositions prevent merging. The queue handles research branches and Factory `publish.sync`; if the Factory refuses a stale publication, use a new Factory improvement and independent review, never edit propositions to pass the history guard.

## Test expectations

Authoritative CI runs exclusively on GitHub-hosted Actions runners or authorized Cloudflare runtime/deployment infrastructure. The existing required GitHub CI and exact-head merge gate remain mandatory; Cloudflare checks supplement rather than replace them. Synthetic emulators running inside Actions are hosted CI. Local developer commands are optional diagnostics and are not merge evidence. No new paid service, self-hosted runner, deployment authorization or credential is implied. A queued or incomplete run is unverified, not passed.

Unit tests for domain rules and state transitions; API integration tests for user status, RBAC, assigned-site and own-record boundaries, idempotency and errors; browser tests for mobile layout, offline reconnection, upload permissions and accessibility. Test other workers' and unassigned sites' resource identifiers and replayed mutations explicitly. Government adapters require mock tests plus separate simulation acceptance evidence.

## Next task
What is done and what remains is in [STATUS](../STATUS.md), the roadmap's status column and the plan's ticket rows. When no task has been assigned, select the next applicable ticket from the [copy-ready task](implementation-plan.md#claude-code-execution), not the full product. Publish tests and use [hosted CI](deployment.md#cicd) for verification. Record actual hosted measurements and blockers.

## Keeping documentation current
In the same change as the code, update every page whose statements the change affects: the area page linked from STATUS.md, the roadmap status column, the ticket's page, feature **Status** lines, register progress notes, local development commands and the evidence page with actual results. Never describe planned work as done.

State the current situation in those pages: replace what no longer holds instead of appending a dated note. Put superseded notes, measurements and verification evidence in the [status history](status-history.md), the [plan history](implementation-plan-history.md), the [remote execution history](legal-knowledge/review/remote-execution-history.md) or the entry's page in the [evidence register](test-and-release-evidence.md). `npm run check:docs` limits the pages agents are routed to: a section (up to the next heading of any level) to 8,000 UTF-16 code units and a line to 1,000. Older sections and lines over the limit are listed as exemptions in `scripts/check-docs.ts`; shorten them when you edit them and lower the exemption. Never shorten legal evidence to meet a limit.

## Reading the documentation

Start at the tier-one [task context router](agent-context.md). The [documentation index](README.md), implementation plan and topic pages are tier-two reference material. Retrieve the applicable ticket or section, not the entire document by default. When adding a detail page, link it directly from the documentation index and keep detailed requirements in one owning page.

The root README is for construction and field-service companies deciding whether to run Flie: what it does for them, why it is worth it, the official-attendance notice and how to get started. Keep it short and honest, and keep engineering progress, ticket IDs and evidence out of it; those belong in [STATUS.md](../STATUS.md) and the pages it links. Change the README only when a capability a company would notice is done, when the pre-release notice changes, or to communicate an owner-approved product scope decision without implying new capabilities.

Use the registers linked from the documentation index when a ticket changes an agreed decision, resolves an open question, declines a proposal or changes a material risk. Record the reason and evidence once in the owning register. Routine implementation PRs can simply link an existing entry when applicable.

For decisions, open questions, refusals, risks, security and release evidence, maintain the index/details pair. Keep the index row to a stable linked ID and short description. Put the explanation under a matching ID heading: for decisions, features and release evidence on the entry's own page in `docs/decisions/`, `docs/features/` or `docs/evidence/`, and in the details file for the others. Never renumber entries. Link the topic index from the documentation index.

Generate each new governance register ID independently as the existing category prefix, a hyphen and a full lowercase UUID v4 (use `crypto.randomUUID()` in TypeScript). Generate it once and reuse it in the index and detail heading. GitHub heading fragments use the lowercase ID. Before merging, verify uniqueness, one matching heading per index row and valid links. When concurrent changes touch the same file, retain both entries during the merge.

Maintain the [feature index](features.md) and its companion details when product scope changes. Use a stable FEAT-prefixed UUID v4 per capability. Link the delivery tickets and include an observable acceptance scenario.

When researching legal wording, start at the [legal knowledge index](legal-knowledge/README.md), select only relevant source and passage references, then read the original version and surrounding text. Mechanical article labels and topic links are navigation aids, not proof of legal applicability. Regenerate the derived index when changing the legal source archive or regulatory source references.

## Belgian expansion research

BC1–BC21 are the approved direction of the project, built in the plan's order and through its gates. For that work, read [construction expansion](belgian-construction-plan.md) and the page of the assigned ticket it links, [regulatory register](regulations.md) and [integration register](government-integrations.md). The existing next task and accepted decisions remain in force. Maintain the new index/details registers with UUID v4 IDs and source/effective-date evidence. Do not treat research candidates as binding law: build a rule only after its legal instrument, effective date and official contract are recorded, and show what could not be validated as unknown. Record each ticket's architecture in an ADR. Keep frontend-first previews, server-side integrity checks, separate internal and official time, and no live filings or payments without explicit authorisation.

## Authenticated hosted demo (accepted, planned)

Implement [DEMO-AUTH](implementation-plan.md#ticket-demo-auth) and [ADR 0016 amendment](adr/0016-public-demo-mode.md#amendment-authenticated-shared-demo-approved-30-november-2026). One shared synthetic company; Google and Microsoft authentication followed by server-validated selection of an active employee, supervisor or administrator. Reviewer identity is separate from effective business actor. No client role override, real company membership, workspace/tenant ID, database clone or private reset. Preserve local loopback and production invitation-based OIDC. Separate restrictions/reset from provider presence; fail closed, no anonymous fallback, live integrations/uploads/invitations or reviewer data in shared UI/snapshots. Require real-provider and security regression evidence before cutover. Do not mark planned work implemented.
