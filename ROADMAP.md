# Roadmap
> **Parallel demo track (deployed; work or school account, privacy notice and hosted workload open):** [DEMO-AUTH](docs/implementation-plan.md#ticket-demo-auth) — Google, Microsoft or email-code authentication, selectable synthetic employee/supervisor/administrator personas, one shared company. No isolated workspaces or change to regulatory pilot sequence.


Status is as of 29 November 2026. Ticket IDs refer to rows in the [implementation plan](docs/implementation-plan.md). Do not mark a feature done without test evidence. Deliver vertical slices; defer advanced features until daily usage proves their value.

| Phase | Tickets | Scope | Exit criteria | Status |
|---|---|---|---|---|
| 0 — Foundation | A0–A3, BE1 | Repo, Angular and TypeScript Worker scaffold, local Wrangler, D1/R2 smoke tests, CI, demo branding | Reproducible local build; tests pass; record bundle/CPU measurements and free-tier feasibility; no remote resources required | In progress: A0, A1 and A2 done; A3 local workload done (edge CPU needs staging); BE1 done for public documents (contracts in a manifest; both signing probes run in a Worker) |
| 1 — Identity and worksites | I1, I2, U1 | OIDC/session decision, company settings, users and RBAC, employees, worksites, assignments | Role and assigned-site access tests pass; employee can select company-visible site labels while protected site records remain access-controlled; admins manage users and settings | In progress: I1 done except provider choice; I2 done except the export check, which needs T3; U1 partly done (site search done; screen-reader and native-speaker review need people) |
| 2 — Internal timekeeping | T1–T4 | Start/stop, breaks, corrections, weekly timesheets, approval, CSV, assignment-based check-in, optional QR shortcut, offline drafts | Duplicate/replayed requests safe; DST and overnight cases pass; pending state visible; no government submissions | Done: T1, T2 (with the offline grace accepted) and T3, including the approval history. Open: [T4](docs/implementation-plan.md#ticket-t4), changing the time of a recorded entry |
| 3 — Site documentation | F1, F2, DASH1 | Planning, work orders, photos, upload retry and private viewing | Mobile capture and offline retry tested; unauthorised file access denied; details readable | In progress: work orders and planning (F1), dashboard (DASH1) and work-order photos with retention and a storage budget (F2) done |
| 4 — Belgian attendance | BE2, BE3 | Official CIaO link per site; CIAW adapter until the CIaO start date and CIaO badge adapter, each with official simulation, acknowledgement/reconciliation and fallback | Current specifications verified; credentials approved; simulation tests documented; no false confirmations | In progress: official link per site works locally; ports, policy resolver, submission lifecycle and a mock provider work locally (ADR 0017); declarations of works per site, an explicit registration through the mock and the administrator's official attendance page work locally; a CIaO adapter is built and tested against invented fixtures, with its identifiers in a restricted store; not enabled anywhere; no CIAW adapter by decision (ADR 0020): Flie points to the official Checkinatwork service; BE3 waits for a registered company |
| 5 — Pilot hardening | REL1 | Backup/restore, privacy, security review, accessibility, capacity tests, operational runbook | Production approval gates satisfied; documented failover and recovery; separate human deployment approval | In progress: backup and restore runbook rehearsed locally; personal data export and inventory done; automated accessibility gate passes; local capacity gate passes with 100 workers; retention of sessions, invitations, time records, plans, accepted work orders and audit events, erasure of one person and rate limits with alerts done; 0.1.0 release notes drafted with an operator checklist; first-administrator command rehearsed locally; main flows checked by keyboard; staging rehearsal and edge CPU, screen-reader review and the release tag open |
| 6 — Extensions | E1–E3, REL2 | Materials, signatures, payroll adapters, holidays, mileage | Prioritised by field feedback; legal and business semantics verified | In progress: materials booked on work orders as an append-only ledger with reversals and customer signatures bound to the version they confirm (E1, [ADR 0026](docs/adr/0026-materials-ledger.md), [ADR 0027](docs/adr/0027-customer-signatures.md)) work locally; holiday and absence requests and versioned payroll mappings with a reconciled payroll file (E2) work locally; vehicle assignment and mileage from odometer readings (E3) done locally; REL2's first slice (Node.js host with SQLite and S3-compatible storage, import with checksums) done locally |

## Priority risk spike (during Phase 0)
Before committing to a free-tier-only design, investigate CIAW SOAP authentication, CIaO REST client-assertion signing, certificate requirements, Worker resource constraints and provider connectivity using official docs and mocks. Parallelize research, not live submissions. If a separate EU-hosted integration service is necessary, document the costs and decision.

## First release definition
An installable mobile application with secure company user accounts, worksites, internal attendance, timesheets, one-tap start at the assigned site, planning, photos and exports. Official attendance functionality is separately feature-gated until simulation and production authorisation are complete. Do not market an internal attendance-only release as statutory compliance.

Track individual work packages and release gates in the [implementation plan](docs/implementation-plan.md).

## Optional extensions and crew pilot

Pilot foreman-assisted entry after individual timekeeping. Sequence shared time clocks, badges, fleet adapters, stock and the operations overview by operator need (C1–C6). Follow with quotation and job-costing workflows before billing and optional external integrations (B1–B6). Qualify portable company-operated hosting separately (H1). The project offers no managed hosting or support. See the [documentation index](docs/README.md) for each work package’s detail page.

## Belgian construction expansion (proposed)

The [BC1–BC21 queue](docs/belgian-construction-plan.md) extends the existing phases; all entries are planned except BC1's slices and the first slices of BC2, BC4, BC11, BC12, BC18, BC19 and BC20, done locally. The current engineering next task and pilot gates are unchanged.

| Sequence | Scope | Status |
|---|---|---|
| Parallel discovery / Phase 4 | BC1–BC3: effective-dated obligations, Catena, BillRetainment; coordinate BE1–BE3 | BC1's first slice and kept evaluations done locally ([ADR 0025](docs/adr/0025-compliance-engine.md), accepted); site regions and project scope done locally under its second amendment, and each person's duties on site under its fourth, both accepted; the rest planned. Verify the announced 1 April 2027 transition and legal instruments |
| After internal pilot | BC4–BC6: subcontractor evidence, PC 124 payroll and mobility, weather and temporary unemployment | BC4's first slice, the dossier recorded by hand, done locally ([ADR 0031](docs/adr/0031-subcontractor-dossier.md), accepted); BC5–BC6 planned |
| After core evidence is available | BC7–BC8: site diary, inspection and safety | Planned |
| Commercial extension | BC10: Belgian billing, extra works, cash-flow and Peppol extensions; B1–B4 dependencies | Planned |
| Regional expansion | BC9: handover, permits, environmental and utility workflows | Planned |
| Field and office additions | BC11–BC21: ready-to-start check, sector calendar, purchases, receipts, agency workers, permits, renovation premiums, customer access, snag list, crew messages, low-emission zones | BC18's first two slices done locally ([ADR 0029](docs/adr/0029-customer-access.md)); BC19's first slice, the snag list, done locally ([ADR 0037](docs/adr/0037-snag-list.md), proposed); BC20's first slice, crew messages in each worker's language, done locally ([ADR 0034](docs/adr/0034-crew-messages.md), accepted); the rest planned |

Scope is driven by [market evidence](docs/market-research.md) and [regulatory applicability](docs/regulations.md), not by a claim of legal compliance. Retain the simple worker experience and company-operated deployment.
