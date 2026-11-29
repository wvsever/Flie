# Roadmap

All phases are planned. Ticket IDs refer to rows in the [implementation plan](docs/implementation-plan.md). Do not mark a feature done without test evidence. Deliver vertical slices; defer advanced features until daily usage proves their value.

| Phase | Tickets | Scope | Exit criteria |
|---|---|---|---|
| 0 — Foundation | A0–A3, BE1 | Repo, Angular and TypeScript Worker scaffold, local Wrangler, D1/R2 smoke tests, CI, demo branding | Reproducible local build; tests pass; record bundle/CPU measurements and free-tier feasibility; no remote resources required |
| 1 — Identity and worksites | I1, I2, U1 | OIDC/session decision, organisations, membership/RBAC, employees, worksites, assignments | Tenant isolation tests pass; employee can select company-visible site labels while protected site records remain access-controlled; admins manage own tenant |
| 2 — Internal timekeeping | T1–T3 | Start/stop, breaks, corrections, weekly timesheets, approval, CSV, assignment-based check-in, optional QR shortcut, offline drafts | Duplicate/replayed requests safe; DST and overnight cases pass; pending state visible; no government submissions |
| 3 — Site documentation | F1, F2, DASH1 | Planning, work orders, photos, upload retry and private viewing | Mobile capture and offline retry tested; cross-tenant file access denied; details readable |
| 4 — Belgian attendance | BE2, BE3 | CIAW and CIaO adapters, official simulation, acknowledgement/reconciliation, fallback | Current specifications verified; credentials approved; simulation tests documented; no false confirmations |
| 5 — Pilot hardening | REL1 | Backup/restore, privacy, security review, accessibility, capacity tests, operational runbook | Production approval gates satisfied; documented failover and recovery; separate human deployment approval |
| 6 — Extensions | E1–E3, REL2 | Materials, signatures, payroll adapters, holidays, mileage | Prioritised by field feedback; legal and business semantics verified |

## Priority risk spike (during Phase 0)
Before committing to a free-tier-only design, investigate legacy SOAP authentication, REST signing, certificate requirements, Worker resource constraints and provider connectivity using official docs and mocks. Parallelize research, not live submissions. If a separate EU-hosted integration service is necessary, document the costs and decision.

## First release definition
An installable mobile application with secure organisation membership, worksites, internal attendance, timesheets, one-tap start at the assigned site, planning, photos and exports. Official attendance functionality is separately feature-gated until simulation and production authorisation are complete. Do not market an internal attendance-only release as statutory compliance.

Track individual work packages and release gates in the [implementation plan](docs/implementation-plan.md).

## Optional extensions and crew pilot

Pilot foreman-assisted entry after individual timekeeping. Sequence shared time clocks, badges, fleet adapters, stock and multi-entity operations by operator need (C1–C6). Follow with quotation and job-costing workflows before billing and optional external integrations (B1–B6). Qualify portable company-operated hosting separately (H1). The project offers no managed hosting or support. See the [documentation index](README.md) for each work package’s detail page.
