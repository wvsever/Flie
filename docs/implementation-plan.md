# Flie implementation plan

> Accepted parallel work: [DEMO-AUTH](#ticket-demo-auth) — authenticated shared demo; deployed, with Google, a personal Microsoft account and a code by email verified on 2 December 2026; the privacy notice and the hosted workload remain (a successful work or school sign-in is not required, [D-Q](decisions-details.md#d-9ba4e45b-8fba-48c1-b259-b890187c1eac)). Existing regulatory work sequence remains unchanged.
29 November 2026 · Architecture review and Claude Code work queue

## Review and release decision

<a id="current-state"></a>

**Current state.** [STATUS](../STATUS.md) says what works now; the ticket rows below say what is done and what remains. The narrative log kept here until 23 December 2026 is in the [plan history](implementation-plan-history.md#current-state-log).

**Identifiers.** Ticket IDs are the anchored IDs in the backlog below and in the linked work-package pages. DASH1 is the dashboard ticket and REL1/REL2 are the release tickets. "D1" and "R2" always mean the Cloudflare database and object store. Product requirements are identified by FEAT IDs in the [feature index](features.md). The [roadmap](../ROADMAP.md) maps each phase to its tickets.

Ship an internal field pilot first. Its demonstration starts with a worker tapping **Start work** offline at their single previously synced assigned site and ends with a supervisor approving one timesheet after reconnect. A separate, explicitly initiated official attendance flow can be enabled by provider and activity when independently qualified. Schedule Belgian contract research in the first milestone because the law changes during the likely development window.

## Architecture decisions for the first pull requests

| Baseline issue | Proposed decision | Evidence required |
|---|---|---|
| A worker type alone cannot represent a subcontracting relationship | Model employing organisations, worker records and dated engagements inside the company's installation. A supplier relationship conveys no access. Separate project, physical site and authority declaration identifiers. | One site with two employers and two activities. Ending an engagement removes access without rewriting time history. |
| A current site flag cannot route the 2027 transition | Version policy by activity, date, declaration and authority guidance. Store rule version and selected provider on the submission. Unknown applicability requires review. | Boundary dates and mixed-site examples in Belgian section. |
| SQLite has no row-level safety net for omitted access filters | One company per installation, so there is no tenant dimension ([ADR 0002](adr/0002-single-company-installation.md)). Pass the authenticated user, role and assigned sites to repository methods. Resolve permitted site/worker scope on server for reads, counts, exports and files. | CI requests another worker's records as a worker and tests supervisor access outside assigned sites. |
| Web sessions and offline editing have different lifetimes | Use OIDC authorization code with PKCE, server sessions and CSRF controls. Bind drafts to issuer and subject. Support an offline grace period decided in the identity ADR. Verify the user is still active at replay. | Expired session prompts same-account reauthentication. Revoked actor cannot upload. Switch user cannot read prior drafts. Explicit discard flow for pending work. |
| Concurrent phones and long-disconnected devices can duplicate work | Persist client event UUID as a durable unique business key. Atomically record event and receipt. Reject reused keys with changed content. Use entity versions for edits, bounded delta cursors and deletion tombstones. | Kill app before receipt, resend weeks later, reconnect two tabs, edit on two devices, upgrade pending IndexedDB schema. Duplicate returns original outcome. Conflicting events reach supervisor review. |
| White-label and translations lack acceptance tests | Begin with company name, approved raster logo, safe colour tokens and language preference as installation settings. Keep the default shell neutral. Add a company-specific install identity only after testing browser manifest and cache scope. | Change branding in settings, verify the installed app updates after sync and works offline. Complete primary flow in NL/FR/EN on narrow screens, with keyboard and screen reader. |
| Media reservation and upload can race | Issue short-lived staging keys, verify actual bytes and validated snapshot, publish immutable final object. Attachments become visible only after authorisation and finalization. Reap abandoned reservations by age. | Repeated finalize, post-validation overwrite attempt, wrong MIME, quota exhaustion, EXIF removal, deletion and thumbnail access by an unassigned worker. |
| Self-hosting and zero cost are unproven | Deliver Cloudflare runtime first. Keep TypeScript domain/application independent of worker bindings. Use SQLite-compatible migrations, S3-like object-store port and export manifest. | Round-trip synthetic company metadata + objects into clean storage. Claim alternate hosting only after native adapter passes same contract tests. Locally met by REL2's first slice ([ADR 0022](adr/0022-node-host.md)); a hosted S3 provider and a server install remain unproven. |

## Belgian integration decision record

| Applicable case | Official behaviour to model | Acceptance example |
|---|---|---|
| Covered construction until the CIaO start date | CIAW registers presence by person, declaration and day, before work begins. An authorised employer or representative may register. It closes for works in immovable property on the CIaO start date. Flie builds this adapter ([D-c6725738-dbf8-4fc3-b344-2e4d1ae609ec](decisions-details.md#d-c6725738-dbf8-4fc3-b344-2e4d1ae609ec)). | Two workers on one site get separate daily records. An internal stop never generates a CIAW checkout. A registration dated on or after the CIaO start date is refused. |
| Covered cleaning today | CIaO REST covers start, end and rest breaks. Applicability follows declaration-of-works rules for the activity. | Cleaning and construction on the same site can use different providers. An internal lunch entry alone triggers no submission. |
| Covered other immovable works and ready-mixed concrete from 1 January 2027 in law (RSZ's service from 1 April 2027) | Each person registers arrival and departure personally and in real time at workplaces meeting €500,000 excluding VAT. Breaks are not registered. The employer cannot register for a worker and a registration more than 10 minutes old is refused. The instrument is the royal decree of 16 September 2026, art. 8, with the Programme Act of 30 May 2026, arts. 129 and 131; 1 April 2027 is RSZ's administrative service date ([D-e2e3ebc9-92b2-4b85-a6f2-cc1fa0a29bdc](decisions-details.md#d-e2e3ebc9-92b2-4b85-a6f2-cc1fa0a29bdc)). | Test the day before and the day of the configured start in Europe/Brussels, amount just below and at threshold, exempt activity, unknown declaration, and a shift crossing midnight requiring policy review. |

The verified rules and web service findings are in [Belgian statutory attendance](belgium.md). The CIaO portal publishes OpenAPI 1.4.1, release notes up to 1.7, a simulation endpoint, immediate on-site registration and asynchronous remarks; its manual mentions a release 2.0.0 whose contract is not published. The CIAW service is SOAP v1.11 behind a SAML holder-of-key token from the SecurityTokenService, with a GlobalSign certificate and a technical user. The [source manifest](belgium-sources.md) lists each document. Keep stored-pending, validated and stored-with-remarks distinct using the actual contract. A successful mock cannot establish mandate, approved test identity, signature compatibility, status-query scope or authority acceptance.

BE1 deliverable: produce a dated source manifest with issuing authority, language, version, download hash, retrieval date, applicable activity and known transition gaps. Check redistribution rights before vendoring files. For each operation record required actor, identifiers, declaration source, authentication/signing profile, environments, timing, result semantics, lookup and correction windows. Record unavailable information explicitly. Cross-check new construction-specific instructions against the older cleaning manual. Use official defect instructions for the applicable activity. Review on specification change and again before activation.

Persist intent before network dispatch. Track prepared, dispatching, received, rejected and outcome-unknown with provider-specific status and receipts. Use a unique logical submission and conditional dispatch lease. A crash after sending leaves an unknown outcome. Query only through documented authority operations and move to human reconciliation if the result cannot be determined. Display the official channel and record externally resolved references separately. Never queue statutory filings for automatic submission after offline capture. Keep identity mappings, delegated credentials and restricted receipts outside general timekeeping, logs and device caches.

## Cost acceptance model

| Resource | Published free allowance | Qualification method |
|---|---|---|
| Static Assets / Workers | Asset requests free; dynamic Workers 100,000 requests/day, 10 ms CPU per request | Route only API traffic through the Worker. Report CPU distribution and observed maximum for session, sync, export, signature and photo-validation paths on representative hardware/runtime. Collect real edge measurements in authorised staging. |
| D1 | 5M rows read/day, 100k rows written/day, 500 MB/database, 5 GB/account and 10 databases | Seed a full year; capture query plans and D1 rows read/written including indexes, audit receipts, retries and dashboard reads. Test quota rejection and account-wide contention. |
| R2 Standard | 10 GB-month, 1M Class A and 10M Class B operations/month | Include derivatives, staging, orphan cleanup, and backups. Set a byte budget and alerts. Reject new uploads gracefully before exceeding the operator's chosen budget. |

Planning assumption: 20 workers, 220 working days/year, five 150 KB photos per person/day gives 3.3 GB added/year before derivatives. A backup copy doubles that to 6.6 GB stored by the end of year one before thumbnails, and 13.2 GB by the end of year two if everything is retained. That passes the 10 GB-month R2 allowance during the second year. A lasting €0 profile needs fewer photos, a retention limit or a backup kept outside the R2 allowance. At four internal time actions per worker and ten dynamic requests per action, time capture alone generates 800 requests/workday. These are forecasts. Replay a shift-start burst, full-year export and outage backlog; record quotas consumed, edge CPU, cold-start behaviour and error rates. The company chooses its own headroom. Price identity, domain, recovery storage and any certificate or external signing service separately. The project publishes these measurements and no guaranteed €0 profile. Each company decides its workload, retention and charge exposure ([D-617450fd-c57e-4347-8a6c-b8f609c3e3a5](decisions-details.md#d-617450fd-c57e-4347-8a6c-b8f609c3e3a5)). A failed signing spike moves only the provider adapter to separately costed hosting.

## Ordered implementation backlog

Each row is a reviewable outcome. Split implementation by PR when one row spans multiple contracts. Dependencies are merge prerequisites; research tickets can start earlier. P0 establishes feasibility, P1 delivers internal pilot workflows, P2 completes operations and extensions. Production gates apply to every priority.

Each ticket has its own page with its deliverable, acceptance and status. Record progress there, not here.

| ID / priority | Depends on | Title |
|---|---|---|
| <a id="ticket-a0"></a>[A0](implementation-plan/a0.md) / P0 | — | Reviewed baseline and documentation |
| <a id="ticket-a1"></a>[A1](implementation-plan/a1.md) / P0 | A0 | Scaffold and toolchain |
| <a id="ticket-a2"></a>[A2](implementation-plan/a2.md) / P0 | A1 | Pull request checks |
| <a id="ticket-be1"></a>[BE1](implementation-plan/be1.md) / P0 | A0 | Belgian evidence matrix and signing probes |
| <a id="ticket-a3"></a>[A3](implementation-plan/a3.md) / P0 | A1 | Local cost workload |
| <a id="ticket-i1"></a>[I1](implementation-plan/i1.md) / P1 | A1, A2 | Sessions, company settings, invitations and roles |
| <a id="ticket-i2"></a>[I2](implementation-plan/i2.md) / P1 | I1 | Projects, worksites, workers and assignments |
| <a id="ticket-u1"></a>[U1](implementation-plan/u1.md) / P1 | I1 | Mobile Today view, accessibility and languages |
| <a id="ticket-t1"></a>[T1](implementation-plan/t1.md) / P1 | I2, U1 | Internal time events and corrections |
| <a id="ticket-t2"></a>[T2](implementation-plan/t2.md) / P1 | T1 | Offline outbox |
| <a id="ticket-t3"></a>[T3](implementation-plan/t3.md) / P1 | T2 | Review, approval and export |
| <a id="ticket-t4"></a>[T4](implementation-plan/t4.md) / P1 | T3 | Changing a recorded time in one correction |
| <a id="ticket-f1"></a>[F1](implementation-plan/f1.md) / P1 | I2, U1 | Planning and work orders |
| <a id="ticket-f2"></a>[F2](implementation-plan/f2.md) / P1 | F1, T2 | Private site photos |
| <a id="ticket-dash1"></a>[DASH1](implementation-plan/dash1.md) / P1 | T3, F1 | Role-scoped dashboard |
| <a id="ticket-be2"></a>[BE2](implementation-plan/be2.md) / P1 | BE1, I2 | Official attendance: link, ports and mock |
| <a id="ticket-be3"></a>[BE3](implementation-plan/be3.md) / gated | BE2, A3 | Official attendance: qualification in simulation |
| <a id="ticket-e1"></a>[E1](implementation-plan/e1.md) / P2 | F1, F2 | Materials ledger and customer signature |
| <a id="ticket-e2"></a>[E2](implementation-plan/e2.md) / P2 | I2, F1, T3 | Leave requests and payroll mappings |
| <a id="ticket-e3"></a>[E3](implementation-plan/e3.md) / P2 | I2, T3 | Vehicles and mileage |
| <a id="ticket-rel1"></a>[REL1](implementation-plan/rel1.md) / pilot gate | I1–I2, U1, T1–T3, F1–F2, DASH1, A3 | Pilot release gates |
| <a id="ticket-rel2"></a>[REL2](implementation-plan/rel2.md) / portability | REL1 | Alternate Node.js host |

## Pilot release evidence

- **Privacy and security owner:** document purposes, categories, recipients, access, retention and legal bases per feature. Assess controller/processor roles, DPA, subprocessors, transfers and DPIA need. Verify export, deletion, retention holds and reapplication of deletions after restore. Review lost-device exposure, absence reasons, images, signatures and authority identifiers separately. Prohibit real records in public issues, screenshots, logs, demos and agent prompts.
- **Recovery owner:** the project sets no recovery targets; each company decides its own ([D-1c4cdf61-6e39-49cd-8a88-5c7fd334fa9e](decisions-details.md#d-1c4cdf61-6e39-49cd-8a88-5c7fd334fa9e)). Pause writes or checkpoint a consistent metadata/object manifest. Restore to isolated storage, verify counts, hashes, approvals and pending submissions; disable outbound government transport during recovery. Reconcile receipts before enabling it.
- **QA owner:** unit tests for domain transitions; local Worker/D1/R2 contract tests; mobile Chromium/WebKit browser journeys; physical iOS and Android install, camera and interrupted-sync check. Add upgrade tests with pending offline drafts and previous schema fixtures. Workers see pending, rejected, needs-review and confirmed text in each language.
- **Release owner:** pin dependencies, produce dependency inventory and licence report, verify secret scanning and restricted deployment roles. Exercise compatible expand–migrate–contract releases with old clients. Restore drill and capacity run must identify commit, environment, date and results. Keep staging credentials and authority evidence outside public CI. Recheck upstream terms, quotas and sector guidance before each statutory activation.

## Claude Code execution

Give each agent the ticket ID, dependency commits, allowed paths, synthetic scenarios and acceptance row. Keep one owner for migrations and one for OpenAPI changes per merge window. Integrate contract changes before consuming them. A reviewer independently exercises unauthorised-access denial, offline recovery or receipt semantics as appropriate. Each PR records executed commands, results, assumptions, unresolved gates and rollback instructions. Mark work complete only after its acceptance evidence exists.

**Copy-ready next task**

> B3's invoice lines bill B1's accepted quotation lines, and the two tax-code lists are one ([ADR 0068 amendment](adr/0068-invoices.md#amendment-billing-an-accepted-quotation-line-23-december-2026), migration 0101). Left over: once a release with that migration has shipped, a contract migration rebuilds `quotation_lines` and drops `quotation_tax_codes`; whether a quotation line caps billing is the owner's decision. A candidate needing no new law: item 178's mark in the remaining PC 124 notes ([ADR 0050](adr/0050-joint-committee-per-staff-group.md)).
>
> On 16 December 2026, later, the owner accepted item 178 and BC42's Part B ([D-8decdb08-01de-49df-bb37-6c2b38d7e1bf](decisions-details.md#d-8decdb08-01de-49df-bb37-6c2b38d7e1bf)); both are built locally with synthetic data. BC29: each engagement records whether the worker is a manual worker, set by administrators on **Workers** (migration 0099, [ADR 0050 as built](adr/0050-joint-committee-per-staff-group.md#as-built-16-december-2026)). BC42 Part B: economic days on the plan per worker, the notices with the RVA's number, the per-worker counts and the RVA checklist on a page linked from Hours and the Plan page (migration 0100, [ADR 0064 amendment](adr/0064-economic-unemployment-pc124.md#amendment-part-b-as-built-16-december-2026)). The full check's results are in [EV-08f9cfbe-01d9-49d9-9712-0bda7a444a51](test-and-release-evidence-details.md#ev-08f9cfbe-01d9-49d9-9712-0bda7a444a51). Still unknown: the RVA application's fields; a social secretariat's confirmation of the counts.
>
> Everything awaiting the owner is listed in one [checklist](owner-decisions.md); remove an item there when the owner decides it.
>
> BC4's supervisor view of dossier validity is done locally ([ADR 0031 amendment](adr/0031-subcontractor-dossier.md#amendment-a-supervisors-view-of-validity-on-the-site-page-4-december-2026), accepted 5 December 2026). What remains of BC4 needing no new law: reminders by e-mail through the configured provider, KBO working partners and helpers, Dimona references.
>
> BC3's first slice, counterparty withholding checks recorded by hand ([ADR 0041](adr/0041-counterparty-withholding-checks.md), accepted, migration 0055), may now be built on; keep [Q-f4b4d169-ee6c-44d2-82ee-fdc4e852498b](open-questions-details.md#q-f4b4d169-ee6c-44d2-82ee-fdc4e852498b) open until the regime's instrument, freshness and retention are recorded. BC11's reminder the evening before remains a candidate; it needs scheduled sending through the configured mail provider. Avoid Angular's `afterNextRender` in new code (about 2 kB in the main chunk; use `afterPaint` from `shared/focus.ts`).
>
> Ask the owner which ticket comes next, and write its ADR for them to accept before building it. The owner chose on 3 December 2026 to keep building the Belgian tickets. BC11's first slice, the ready-to-start check on the Plan page, is done locally ([ADR 0032](adr/0032-ready-to-start-check.md), accepted), after BC4's dossier ([ADR 0031](adr/0031-subcontractor-dossier.md)) and BC12's days off in planning ([ADR 0033](adr/0033-company-calendar.md)), which leaves an iCalendar import, regional or per-site calendars and counting days off in holiday balances and payroll (E2, BC5). Candidates that need no new law: the rest of BC11 (a supervisor's view of their own sites, a count on the Overview, a reminder the evening before), the rest of BC4 (reminders by e-mail through the configured provider, a supervisor view of validity only, KBO working partners and helpers, Dimona references, which BC11 would then read), BC3's counterparty check records, or the U1 and REL1 work still open. Any rule on posted workers, Limosa or onward subcontracting first needs its instrument and effective date recorded in [REG-780d9ef1-f339-41fe-8732-1c158757b304](regulations-details.md#reg-780d9ef1-f339-41fe-8732-1c158757b304). The first download is at 299.88 of 300 kB: new code must live in lazily loaded pages, and `@defer` costs about 8 kB in the main chunk. Keep every request within Cloudflare's free tier.

Parts left open when earlier slices were merged are listed in the [merge notes](implementation-plan-history.md#merge-and-owner-decision-notes-december-2026); check each against its ticket row and ADR before starting it. [Previous copy-ready tasks](implementation-plan-history.md#previous-copy-ready-tasks) are kept for reference only.

## Source register

Reviewed 29 November 2026. Recheck at the indicated deployment or regulatory gate.

- CIAW scope, onboarding and technical specification links: https://www.socialsecurity.be/foreign/working_in_belgium/en/checkinatwork.html
- Construction and cleaning thresholds: https://www.socialsecurity.be/site_nl/employer/applics/checkinatwork/general/construction-works.htm
- Effective date, activities and threshold: https://www.socialsecurity.be/citizen/nl/static/applics/check-in-and-out-at-work/index.htm
- CIaO version, environments, guide and incidents: https://www.socialsecurity.be/site_nl/employer/applics/check-in-and-out-at-work/introduction/webservice.htm
- GDPR, especially Articles 5, 25, 28, 32 and 35: https://eur-lex.europa.eu/eli/reg/2016/679
- Workers and assets: https://developers.cloudflare.com/workers/platform/limits/ and https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/
- D1: https://developers.cloudflare.com/d1/platform/pricing/ and https://developers.cloudflare.com/d1/platform/limits/
- R2: https://developers.cloudflare.com/r2/pricing/

## Field usability pilot

Ask five first-time users to open Today with one previously synced assignment, start work offline with one tap, stop and identify whether their hours have synced. Run this pilot with the camera disabled. Exercise the multiple-site chooser separately. Target four of five completing the flow without coaching. Record time, wrong taps and unclear labels using synthetic records. Resolve repeated failures before expanding the pilot.

## Additional work packages

Pilot candidate C1 covers foreman entry for workers without a phone. Prioritise it after T3 and exercise it with the field pilot. C2–C6 are post-pilot options for shared devices, site suggestions, hardware, equipment and the operations overview. Dependencies and acceptance scenarios are in [crew and site operations](crew-and-site-operations.md). B1–B6 and H1 are optional post-pilot office, integration and hosting packages. H2 is declined. Use the dependency and test rows in [commercial workflows and hosting](commercial-and-hosting-options.md) as individual agent tickets. For all packages, add unit tests for rules and integration tests for relevant authorisation, replay and provider failures. Do not mark a module shipped until its acceptance evidence exists.

## Belgian construction expansion (proposed queue)

See [BC1–BC21 delivery plan](belgian-construction-plan.md) for priority, dependencies, acceptance scenarios and qualification gates. Research BC1–BC3 alongside BE1–BE3, but retain the existing next engineering task and internal pilot exit criteria. Owner prioritisation and specialist review required before implementation/activation. Market evidence is in [market research](market-research.md). No ticket is marked completed.

## DEMO-AUTH — Authenticated shared demo

<a id="ticket-demo-auth"></a>

**Status:** accepted 30 November 2026; DEMO-AUTH1, 3, 4 and 5 and the reviewer part of DEMO-AUTH2 implemented and tested locally the same day ([implementation](adr/0016-public-demo-mode.md#implementation-30-november-2026), [evidence](test-and-release-evidence-details.md#ev-c6322b48-19aa-4e89-ad15-395f5e37f8f7)). Microsoft multi-tenant issuer validation, the demo's deployment configuration with a post-deploy sign-in check, and a browser test followed. Deployed 2 December 2026: Google, a personal Microsoft account and a code by email signed in on the hosted demo ([evidence](test-and-release-evidence-details.md#ev-c6322b48-19aa-4e89-ad15-395f5e37f8f7)). Open (a refused work or school sign-in is no longer a condition, and a work or school account signed in on 6 December 2026; the sign-in page's hint is built, [D-Q](decisions-details.md#d-9ba4e45b-8fba-48c1-b259-b890187c1eac)), the privacy notice with the operator's identity, and the hosted free-tier workload (DEMO-AUTH6). **Priority:** independent demo track; no change to regulatory pilot critical path. **Dependencies:** I1, T2, ADR 0016 snapshot/reset/deployment. [Decision](decisions-details.md#d-9b53b3a2-c4ac-4e06-9585-0b19631090b1) · [ADR](adr/0016-public-demo-mode.md#amendment-authenticated-shared-demo-approved-30-november-2026).

| Subtask | Deliverable and acceptance |
|---|---|
| DEMO-AUTH1 — mode (done locally) | Explicit authenticated-demo mode and dedicated deployment guard. Separate demo restrictions/reset from provider presence. No invalid-config fallback, production bypass or hosted dev route. Keep free-tier refresh/deploy. |
| DEMO-AUTH2 — provider/reviewer (done; Google, personal Microsoft and email code verified on the hosted demo, a work or school account open) | Reuse OIDC code/PKCE/state/nonce; qualify Google and Microsoft personal/work-school issuer, tenant and audience validation. Auto-provision reviewer only, minimal identity, separate session; document registration and secrets. |
| DEMO-AUTH3 — persona UI/API (done locally) | Authenticated list and switch routes (GET /api/v1/demo/personas, POST /api/v1/demo/persona). Active synthetic member only, derive role/site scope server-side. Role filter, persona list, persistent label/banner, switching and logout, NL/FR/EN, mobile. |
| DEMO-AUTH4 — security/privacy (done locally; privacy notice open) | No business actor before selection; secure cookies, short expiry, same-origin, version/rotation on switch and stale-tab rejection. Persona-bound offline queue or require settlement/discard before switching. Clear caches. Restricted reviewer/persona audit, minimal retention, reviewer/client rate limits. |
| DEMO-AUTH5 — lifecycle (done locally) | Preserve no invitations/uploads/live authority submissions/payments/external side effects. Nightly reset and morning refresh invalidate sessions; exclude reviewer metadata from snapshots. Two reviewers see same data but cannot change each other's session persona. |
| DEMO-AUTH6 — gate (local and browser tests done; deployed sign-in verified for three providers; Microsoft hint built; work or school sign-in verified 6 December 2026; privacy notice and hosted workload open) | Unit, Worker API, Angular and browser tests for all roles/personas, unauthenticated/forged/deactivated requests, cross-tab/offline/logout/reset, invalid providers and mix-up, local and production regression, free-tier workload. Real Google and Microsoft personal/work-school staging tests. Update OpenAPI, release evidence and deployment; cut over only after passing. |

**Non-goals:** isolated workspaces, multi-tenancy, D1 cloning, personal reset, custom passwords, mandatory provider for companies or additional paid hosting. Existing public demo remains until verified cutover; no silent fallback. Mark implemented only with evidence.
