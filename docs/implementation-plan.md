# Flie implementation plan
29 November 2026 · Architecture review and Claude Code work queue

## Review and release decision

The public main branch lists README.md (blob ae2fa4c08474ad9bc1db6611d7e534245d3790e1) and the Apache 2.0 LICENSE (261eeb9e9f8b2b4b0d119366dda99c6fd7d35c64). The supplied flie-project-baseline.zip contains 15 entries including the expanded README, logo, CLAUDE.md, architecture, security and contribution guides, PR template, roadmap, initial ADR and five topical specifications plus deployment guidance. Its proposed directories and F01–F12 are designs. There is no application, executable migration, OpenAPI contract, workflow or test suite in either input. Preserve the existing licence when importing. Review logo provenance and metadata before publication.

Ship an internal field pilot first. Its demonstration starts with a worker tapping **Start work** offline at their single previously synced assigned site and ends with a supervisor approving one timesheet after reconnect. A separate, explicitly initiated official attendance flow can be enabled by provider and activity when independently qualified. Schedule Belgian contract research in the first milestone because the law changes during the likely development window.

## Architecture decisions for the first pull requests

| Baseline issue | Proposed decision | Evidence required |
|---|---|---|
| A worker type alone cannot represent a subcontracting relationship | Model employing organisations, tenant-local worker records and dated engagements. A supplier relationship conveys no access to another organisation. Separate project, physical site and authority declaration identifiers. | One site with two employers and two activities. Ending an engagement removes access without rewriting time history. |
| A current site flag cannot route the 2027 transition | Version policy by activity, date, declaration and authority guidance. Store rule version and selected provider on the submission. Unknown applicability requires review. | Boundary dates and mixed-site examples in Belgian section. |
| Multi-tenant SQLite has no application-level safety net for omitted filters | Pass authenticated membership context to repository methods. Use composite foreign keys and tenant-leading indexes. Resolve permitted site/worker scope on server for reads, counts, exports and files. | CI runs identical object identifiers in two tenants and tests supervisor access outside assigned sites. |
| Web sessions and offline editing have different lifetimes | Use OIDC authorization code with PKCE, server sessions and CSRF controls. Bind drafts to issuer, subject and tenant. Support an offline grace period decided in the identity ADR. Verify membership again at replay. | Expired session prompts same-account reauthentication. Revoked actor cannot upload. Switch user cannot read prior drafts. Explicit discard flow for pending work. |
| Concurrent phones and long-disconnected devices can duplicate work | Persist client event UUID as a durable unique business key. Atomically record event and receipt. Reject reused keys with changed content. Use entity versions for edits, bounded delta cursors and deletion tombstones. | Kill app before receipt, resend weeks later, reconnect two tabs, edit on two devices, upgrade pending IndexedDB schema. Duplicate returns original outcome. Conflicting events reach supervisor review. |
| White-label and translations lack acceptance tests | Begin with tenant name, approved raster logo, safe colour tokens and language preference. Keep shared shell neutral. Add tenant-specific install identity only after testing browser manifest and cache scope. | Switch tenants while offline, verify no previous brand or private records appear. Complete primary flow in NL/FR/EN on narrow screens, with keyboard and screen reader. |
| Media reservation and upload can race | Issue short-lived staging keys, verify actual bytes and validated snapshot, publish immutable final object. Attachments become visible only after authorisation and finalization. Reap abandoned reservations by age. | Repeated finalize, post-validation overwrite attempt, wrong MIME, quota exhaustion, EXIF removal, deletion and cross-tenant thumbnail access. |
| Self-hosting and zero cost are unproven | Deliver Cloudflare runtime first. Keep TypeScript domain/application independent of worker bindings. Use SQLite-compatible migrations, S3-like object-store port and export manifest. | Round-trip synthetic tenant metadata + objects into clean storage. Claim alternate hosting only after native adapter passes same contract tests. |

## Belgian integration decision record

| Applicable case | Official behaviour to model | Acceptance example |
|---|---|---|
| Current covered construction | CIAW SOAP registers presence by person, declaration and day. Confirm eligibility and timing against NSSO instructions. €500,000 threshold concerns total relevant works at the workplace. | Two workers on one site get separate daily records. An internal stop never generates a CIAW checkout. |
| Covered cleaning today | CIaO REST covers start, end and rest breaks. Applicability follows declaration-of-works rules for the activity. | Cleaning and construction on the same site can use different providers. An internal lunch entry alone triggers no submission. |
| Covered other immovable works and ready-mixed concrete from 1 April 2027 | NSSO announces real-time arrival and departure at workplaces meeting €500,000 excluding VAT. Do not inherit cleaning break rules. Verify exclusions and declaration identifiers at release. | Test 31 March vs 1 April in Europe/Brussels, amount just below and at threshold, exempt activity, unknown declaration, and a shift crossing midnight requiring policy review. |

The CIaO employer portal currently lists OpenAPI 1.4.1, a simulation endpoint, immediate on-site registration and asynchronous processing of remarks. Keep 'received' and 'processed with remarks' distinct using the actual contract. The CIAW portal points to technical-user and certificate onboarding plus its SOAP specification. A successful mock cannot establish mandate, approved test identity, signature compatibility, status-query scope or authority acceptance.

BE1 deliverable: produce a dated source manifest with issuing authority, language, version, download hash, retrieval date, applicable activity and known transition gaps. Check redistribution rights before vendoring files. For each operation record required actor, identifiers, declaration source, authentication/signing profile, environments, timing, result semantics, lookup and correction windows. Record unavailable information explicitly. Cross-check new construction-specific instructions against the older cleaning manual. Use official defect instructions for the applicable activity. Review on specification change and again before activation.

Persist intent before network dispatch. Track prepared, dispatching, received, rejected and outcome-unknown with provider-specific status and receipts. Use a unique logical submission and conditional dispatch lease. A crash after sending leaves an unknown outcome. Query only through documented authority operations and move to human reconciliation if the result cannot be determined. Display the official channel and record externally resolved references separately. Never queue statutory filings for automatic submission after offline capture. Keep identity mappings, delegated credentials and restricted receipts outside general timekeeping, logs and device caches.

## Cost acceptance model

| Resource | Published free allowance | Qualification method |
|---|---|---|
| Static Assets / Workers | Asset requests free; dynamic Workers 100,000 requests/day, 10 ms CPU per request | Route only API traffic through the Worker. Report CPU distribution and observed maximum for session, sync, export, signature and photo-validation paths on representative hardware/runtime. Collect real edge measurements in authorised staging. |
| D1 | 5M rows read/day, 100k rows written/day, 500 MB/database, 5 GB/account and 10 databases | Seed a full year; capture query plans and D1 rows read/written including indexes, audit receipts, retries and dashboard reads. Test quota rejection and account-wide contention. |
| R2 Standard | 10 GB-month, 1M Class A and 10M Class B operations/month | Include derivatives, staging, orphan cleanup, backups and all tenants. Set tenant byte reservations and alerts. Reject new uploads gracefully before exceeding the operator's chosen budget. |

Planning assumption: 20 workers, 220 working days/year, five 150 KB photos per person/day gives 3.3 GB added/year before derivatives. A second tenant and a backup copy of both give 13.2 GB stored by year-end before thumbnails if retained. At four internal time actions per worker and ten dynamic requests per action, time capture alone generates 800 requests/workday. These are forecasts. Replay a shift-start burst, full-year export and outage backlog; record quotas consumed, edge CPU, cold-start behaviour and error rates. Use a proposed 2× headroom target at pilot peak. Price identity, domain, recovery storage and any certificate or external signing service separately. Publish a €0 deployment profile only with a stated account workload, retention policy and verified dependencies. A failed signing spike moves only the provider adapter to separately costed hosting.

## Ordered implementation backlog

Each row is a reviewable outcome. Split implementation by PR when one row spans multiple contracts. Dependencies are merge prerequisites; research tickets can start earlier. P0 establishes feasibility, P1 delivers internal pilot workflows, P2 completes operations and extensions. Production gates apply to every priority.

| ID / priority | Depends on | Agent deliverable and acceptance |
|---|---|---|
| <a id="ticket-a0"></a>A0 / P0 | — | Import reviewed baseline and reconcile README and roadmap. Preserve LICENSE. Add source/provenance inventory, synthetic-fixture convention and CI prohibition on real credentials. Check links and asset metadata. |
| <a id="ticket-a1"></a>A1 / P0 | A0 | Pin Angular, Node and Wrangler. Add frontend, domain and application modules, Worker, migrations, contracts and local scripts. Clean checkout builds PWA and Worker; local health, D1 migration and private R2 put/get pass; unknown API route returns JSON 404. Ship executable Worker and Angular unit suites with documented non-interactive commands. Cover known and unknown route classification in the Worker and healthy and unavailable API states in the Angular component using a test double. Both suites must pass from a clean checkout without cloud credentials. |
| <a id="ticket-a2"></a>A2 / P0 | A1 | Implement GitHub Actions PR checks, immutable action references, minimum permissions, lockfile builds, licence and secret checks. Run both unit suites on every pull request and fail the check if either suite fails or discovers zero tests. Fork workflow consumes zero secrets. Staging and production deployments are separate protected jobs. Document migration compatibility and rollback. |
| <a id="ticket-be1"></a>BE1 / P0 | A0 | Complete Belgian evidence matrix above. Use synthetic keys for local transport/signing probe. Report feasibility for each adapter separately, open questions, access prerequisites and recheck date. |
| <a id="ticket-a3"></a>A3 / P0 | A1 | Run local cost workload and capture bundle, call counts and storage growth. Price identity choices with admin MFA, invite, recovery and tenant removal. Generate staged benchmark procedure, keep edge CPU unverified until measured. |
| <a id="ticket-i1"></a>I1 / P1 | A1, A2 | Implement sessions, organisation selection, invites, revocation, manager/employee authorisation and logout. Add matrix for employee, site supervisor, admin and dual-tenant identity. Pass negative tests at API and storage layers. |
| <a id="ticket-i2"></a>I2 / P1 | I1 | CRUD projects, worksites, engagements, assignments and worker activation. Support subcontractor without login. Apply historical effective dates and inactive-site rules. Confirm archived records remain in approved exports. |
| <a id="ticket-u1"></a>U1 / P1 | I1 | Deliver mobile Today view, accessible navigation, safe branding and NL/FR/EN messages. Show the single assigned site’s name and address above **Start work**. Allow changing the suggested site or starting with site pending in every case. Offer optional foreground location and manual selection. Request camera access only when the worker chooses to scan. Test long French labels and visible text for status without colour. |
| <a id="ticket-t1"></a>T1 / P1 | I2, U1 | Implement internal start, break, resume, stop and corrections. Unit-test selection for zero, one and multiple distinct assigned sites. Test starting offline with no assignment, no cached sites and both phone permissions denied. Test local ranking with inaccurate coordinates and equal-distance sites. An optional QR selects a company-visible site for explicit confirmation; an invalid QR leaves Start work available. Scanning alone creates no time event. Enforce one coherent timeline, record device and server times, handle overnight shifts and both DST transitions. |
| <a id="ticket-t2"></a>T2 / P1 | T1 | IndexedDB outbox and local read model. Show pending count, manual sync and actionable conflict. Test airplane mode, browser restart, storage denied, retry after server commit, expired invite, revoked assignment and two devices. |
| <a id="ticket-t3"></a>T3 / P1 | T2 | Supervisor review, reasoned correction, submit/approve/reopen. Bind approval to revision and lock export snapshot. CSV schema includes stable worker reference, period, timezone, duration units and revision. Escape spreadsheet inputs; duplicate export reproducible; subsequent correction produces traceable adjustment. |
| <a id="ticket-f1"></a>F1 / P1 | I2, U1 | Planner assigns dated shifts by worker/site and publishes schedule revisions. Test overlaps, partial-day absences and stale offline plan. Work order follows draft, assigned, in progress, completed and accepted with version conflicts. |
| <a id="ticket-f2"></a>F2 / P1 | F1, T2 | Add private site photos with bounded IndexedDB queue, adaptive WebP and optional capability-tested AVIF. Show preview, fallback for unsupported image, readable detail, progress and retry. Verify mobile memory, orientation, size caps, integrity, cleanup and retention. |
| <a id="ticket-d1"></a>D1 / P1 | T3, F1 | Role-scoped dashboard shows workers currently clocked in, unresolved events and outstanding approvals, each with as-of time. Build totals from authorised records and test against fixture detail. Display local pending only on its owning device. |
| <a id="ticket-be2"></a>BE2 / P1 | BE1, I2 | Implement country-neutral provider ports, policy resolver, mock and two isolated adapters behind disabled flags. Add synthetic contract fixtures and acknowledgement lifecycle. Disconnecting both providers must preserve internal workflow. |
| <a id="ticket-be3"></a>BE3 / gated | BE2, A3 | With explicit authority access, exercise each supported operation in simulation; test expiry, timeout, ambiguous duplicate, correction and asynchronous remarks. Save redacted results, operator fallback and dated source review per enabled activity. Production activation is a separate decision per tenant/provider. |
| <a id="ticket-e1"></a>E1 / P2 | F1, F2 | Materials ledger by item/unit and work order, reversal rather than destructive edit; snapshot the completed work order before customer sign-off. Link signature to digest, signer purpose and time. Amendment creates a new revision requiring fresh acceptance. Review evidence/retention before collection. |
| <a id="ticket-e2"></a>E2 / P2 | I2, F1, T3 | Holiday and absence requests with partial-day/timezone support, approval, cancellation and schedule conflict. Restrict reasons. Add versioned payroll mappings; reconcile exported totals to approved hours and adjustments using a synthetic reference file. |
| <a id="ticket-e3"></a>E3 / P2 | I2, T3 | Vehicle assignment and mileage with unit, dates, start/end readings, overlapping trip checks, odometer correction with reason and tenant-scoped export. Test shared vehicle reassignment. |
| <a id="ticket-r1"></a>R1 / pilot gate | I1–I2, U1, T1–T3, F1–F2, D1, A3 | Run recovery, accessibility, capacity and privacy gates below. Produce operator runbook, deployment evidence and release notes listing enabled features and known limitations. BE3 gates statutory features separately. |
| <a id="ticket-r2"></a>R2 / portability | R1 | Prove an alternate Node.js host with SQLite and private S3-compatible storage using identical domain/HTTP conformance tests. Document import, object integrity verification and measured operating requirements. |

## Pilot release evidence

- **Privacy and security owner:** document purposes, categories, recipients, access, retention and legal bases per feature. Assess controller/processor roles, DPA, subprocessors, transfers and DPIA need. Verify export, deletion, retention holds and reapplication of deletions after restore. Review lost-device exposure, absence reasons, images, signatures and authority identifiers separately. Prohibit real records in public issues, screenshots, logs, demos and agent prompts.
- **Recovery owner:** propose pilot RPO 24 h and RTO 4 h for internal records, obtain operator acceptance. Pause writes or checkpoint a consistent metadata/object manifest. Restore to isolated storage, verify counts, hashes, approvals and pending submissions; disable outbound government transport during recovery. Reconcile receipts before enabling it.
- **QA owner:** unit tests for domain transitions; local Worker/D1/R2 contract tests; mobile Chromium/WebKit browser journeys; physical iOS and Android install, camera and interrupted-sync check. Add upgrade tests with pending offline drafts and previous schema fixtures. Workers see pending, rejected, needs-review and confirmed text in each language.
- **Release owner:** pin dependencies, produce dependency inventory and licence report, verify secret scanning and restricted deployment roles. Exercise compatible expand–migrate–contract releases with old clients. Restore drill and capacity run must identify commit, environment, date and results. Keep staging credentials and authority evidence outside public CI. Recheck upstream terms, quotas and sector guidance before each statutory activation.

## Claude Code execution

Give each agent the ticket ID, dependency commits, allowed paths, synthetic scenarios and acceptance row. Keep one owner for migrations and one for OpenAPI changes per merge window. Integrate contract changes before consuming them. A reviewer independently exercises cross-tenant denial, offline recovery or receipt semantics as appropriate. Each PR records executed commands, results, assumptions, unresolved gates and rollback instructions. Mark work complete only after its acceptance evidence exists.

**Copy-ready first task**

> Implement A0 only against the current main branch in a new worktree. Compare the supplied baseline file by file. Preserve the Apache 2.0 licence and project description. Import reviewed company-neutral design material, reconcile the roadmap with this plan and mark unimplemented features as planned. Check public assets, links and synthetic-data rules. Report changed paths, actual checks and open provenance questions. Finish with a reviewable diff. Use local resources only.

**Next engineering task**

> Implement A1 after A0 merges. Read CLAUDE.md and the approved architecture. Scaffold the Angular PWA and TypeScript Worker with local Wrangler D1/R2 bindings, pin versions and document exact commands. Demonstrate a synthetic health request, migration and private object round trip in a clean checkout. Verify an unknown API path cannot return the SPA shell. Implement and run both A1 unit suites. Report commands, test counts, actual results and bundle measurements. Leave provider traffic disabled.

## Source register

Reviewed 29 November 2026. Recheck at the indicated deployment or regulatory gate.

- Repository inventory: https://github.com/wvsever/Flie/tree/main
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

Pilot candidate C1 covers foreman entry for workers without a phone. Prioritise it after T3 and exercise it with the field pilot. C2–C6 are post-pilot options for shared devices, site suggestions, hardware, equipment and multi-entity management. Dependencies and acceptance scenarios are in [crew and site operations](crew-and-site-operations.md). B1–B6 and H1–H2 are optional post-pilot office, integration and hosting packages. Use the dependency and test rows in [commercial workflows and hosting](commercial-and-hosting-options.md) as individual agent tickets. For all packages, add unit tests for rules and integration tests for relevant authorisation, replay and provider failures. Do not mark a module shipped until its acceptance evidence exists.
