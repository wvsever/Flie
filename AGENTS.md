# Flie — agent development instructions

## Mission
Build a genuinely usable, free/open-source workforce management application for small field-service and construction companies. Belgian construction companies are the first audience, and Flie aims to cover as much of their work as software can. Each company deploys Flie into its own cloud account with an AI agent and operates it there. The project runs no hosted service for companies and provides no support, so installation, upgrade and recovery must work from the release and its documentation alone. Optimise for usability, security, maintainability, low operating cost and reliable offline operation, in that order when they conflict.

## Non-negotiable constraints
- Keep the public project company-neutral. Never include real deployment names, customer data, employee identities, production URLs, secrets, certificates or credentials. Use invented fixtures and example.invalid domains.
- Preserve Apache-2.0 licensing. Check dependencies for compatible terms. Never copy proprietary code.
- Write all application code in strict TypeScript, including the Angular frontend, domain logic and Worker API. Use Cloudflare D1/R2 adapters and prefer native browser APIs.
- Use camelCase for TypeScript and JSON contracts, idiomatic snake_case for SQL; use explicit serialization mapping.
- One company per installation. Do not build multi-tenancy: no tenant identifiers, organisation switching or shared multi-company data. Derive access from the authenticated user's role and assignments, never from an untrusted request body. Server-side authorization for every resource and mutation.
- Do not implement authentication cryptography yourself. Prefer standards-based OIDC and audited libraries. Keep sign-in provider-neutral: each company chooses its own identity provider and sign-in method, and validates its quota, cost and security before production.
- Never claim government registration success unless positively confirmed by the authoritative service. No guessed statutory payloads, no fake attendance, no silent backdating.
- Never deploy to production, create paid services, access real data, or send real government requests without explicit human authorization. Default to local and mock environments.
- No continuous employee location tracking; request only proportionate data for a defined purpose.
- Frontend first. Put new logic in the frontend unless it must run on the server. The server keeps only what a phone cannot be trusted with: sign-in and sessions, authorisation, the rules that keep records valid (one timeline, idempotency, versions, approvals), storage, audit, retention and erasure, scheduled work, and anything that holds a secret such as provider or government credentials. Everything else belongs in the frontend: screens, wording, calculations for display, filtering, sorting, summaries, file formatting, suggestions and warnings. A check the frontend makes for the user's convenience never replaces the server's check.

## Workflow
1. Read README, STATUS, ARCHITECTURE, ROADMAP, SECURITY and relevant docs. Inspect existing files before changing them.
2. Pick one small roadmap slice, state assumptions and acceptance criteria. Record significant architecture changes in an ADR under docs/adr/.
3. Implement end-to-end with synthetic data and tests; keep vendor adapters separate from domain logic.
   - **Menu:** every new page a role can use is reachable from the navigation in `frontend/src/app/shell/shell.ts` for that role. The tab bar shows four items and **More** holds the rest, so add the page to the role's list and extend the shell browser test in `tests/e2e/shell.spec.ts`. A page that belongs to another page, such as a detail or a settings sub-page, may instead be linked from that page.
   - **Demo data:** extend `scripts/demo-data.ts` (with names and text in `scripts/demo-fixtures.ts`) so the demo company shows the feature in use, then regenerate the public demo's snapshot with `npm run demo:snapshot` and add the steps to try it to [the demo guide](docs/demo-guide.md). Only synthetic data; nothing that reaches a live government or provider service.
4. Run formatters, lint, type checks, tests and applicable build commands. Report actual results and failures. Never invent test results.
5. Update docs and roadmap only for genuinely completed work. Keep diffs reviewable. Do not commit generated build outputs or secrets.

## Test expectations
Unit tests for domain rules and state transitions; API integration tests for user status, RBAC, assigned-site and own-record boundaries, idempotency and errors; browser tests for mobile layout, offline reconnection, upload permissions and accessibility. Test other workers' and unassigned sites' resource identifiers and replayed mutations explicitly. Government adapters require mock tests plus separate simulation acceptance evidence.

## Next task
A0, A1, A2, I1, I2 and T1 are done, the local part of A3 is done, F1 (work orders and planning), the dashboard (DASH1) and work-order photos with retention and a storage budget (F2) are done, T2 is done with its offline grace accepted, T3 (review, approval, corrections, export) is done, and REL1's backup and restore runbook (rehearsed locally), personal data export, automated accessibility gate, local capacity gate, retention of sessions, invitations and time records, erasure of one person, the draft 0.1.0 release notes, the first-administrator command and keyboard checks of the main flows are done, and so are search in long site lists on Today (U1), retention of plans, accepted work orders and audit events, and rate limits (REL1), BE1's contract manifest and Worker signing probes, offline work-order actions (F1, T2), retention of ended engagements, assignments, sites, projects and former workers (REL1), the official CIaO link per worksite (BE2, first slice), changing an entry's time in one correction (T4), BE2's official attendance ports, policy resolver and mock provider, alerts when a rate limit is hit (REL1), BE2's declarations of works per site with an explicit registration through the mock, BE2's administrator page for official attendance with retention of settled submissions, BE2's CIaO adapter against synthetic fixtures, BE2's restricted official identifiers, and the CIAW signing comparison (ADR 0020, proposed); the plan's **Current state** paragraph and the roadmap's status column show where work stands. Take the next ticket from the copy-ready task in docs/implementation-plan.md, not the full product. Run `npm run check` before committing ([local development](docs/deployment.md#local-development)). Record actual measurements and blockers. Do not deploy or use production credentials.

## Keeping documentation current
In the same change as the code, update every page whose statements the change affects: STATUS.md, the roadmap status column, the implementation-plan ticket row and **Current state**, feature **Status** lines, register progress notes, local development commands and the evidence page with actual results. Never describe planned work as done.

## Reading the documentation

Start at the tier-one [documentation index](docs/README.md). Open the implementation plan and only the tier-two topic pages relevant to the ticket. When adding a detail page, link it directly from the documentation index and keep detailed requirements in one owning page.

The root README is for construction and field-service companies deciding whether to run Flie: what it does for them, why it is worth it, the official-attendance notice and how to get started. Keep it short and honest, and keep engineering progress, ticket IDs and evidence out of it; those belong in [STATUS.md](STATUS.md) and the pages it links. Change the README only when a capability a company would notice is done, or when the pre-release notice changes.

Use the registers linked from the documentation index when a ticket changes an agreed decision, resolves an open question, declines a proposal or changes a material risk. Record the reason and evidence once in the owning register. Routine implementation PRs can simply link an existing entry when applicable.

For decisions, open questions, refusals, risks, security and release evidence, maintain the index/details pair. Keep the index row to a stable linked ID and short description. Put the explanation under a matching ID heading in the details file. Never renumber entries. Link the topic index from the documentation index.

Generate each new governance register ID independently as the existing category prefix, a hyphen and a full lowercase UUID v4 (use `crypto.randomUUID()` in TypeScript). Generate it once and reuse it in the index and detail heading. GitHub heading fragments use the lowercase ID. Before merging, verify uniqueness, one matching heading per index row and valid links. When concurrent changes touch the same file, retain both entries during the merge.

Maintain the [feature index](docs/features.md) and its companion details when product scope changes. Use a stable FEAT-prefixed UUID v4 per capability. Link the delivery tickets and include an observable acceptance scenario.

## Belgian expansion research

BC1–BC21 are the approved direction of the project, built in the plan's order and through its gates. For that work, read [construction expansion](docs/belgian-construction-plan.md), [regulatory register](docs/regulations.md) and [integration register](docs/government-integrations.md). The existing next task and accepted decisions remain in force. Maintain the new index/details registers with UUID v4 IDs and source/effective-date evidence. Do not treat research candidates as binding law: build a rule only after its legal instrument, effective date and official contract are recorded, and show what could not be validated as unknown. Record each ticket's architecture in an ADR. Keep frontend-first previews, server-side integrity checks, separate internal and official time, and no live filings or payments without explicit authorisation.

## Authenticated hosted demo (accepted, planned)

Implement [DEMO-AUTH](docs/implementation-plan.md#ticket-demo-auth) and [ADR 0016 amendment](docs/adr/0016-public-demo-mode.md#amendment-authenticated-shared-demo-approved-30-november-2026). One shared synthetic company; Google and Microsoft authentication followed by server-validated selection of an active employee, supervisor or administrator. Reviewer identity is separate from effective business actor. No client role override, real company membership, workspace/tenant ID, database clone or private reset. Preserve local loopback and production invitation-based OIDC. Separate restrictions/reset from provider presence; fail closed, no anonymous fallback, live integrations/uploads/invitations or reviewer data in shared UI/snapshots. Require real-provider and security regression evidence before cutover. Do not mark planned work implemented.
