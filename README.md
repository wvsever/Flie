<p align="center"><img src="assets/flie-logo.png" alt="Flie" width="360"></p>

# Flie

**Your crew. Your work. Your day.**

Flie is a free, open-source workforce management platform for construction companies, simplifying attendance registration, timesheets, planning and site documentation.

> Project status: planning and initial development. The features below are planned, not production-ready.

## Vision

Make everyday work administration effortless for field workers and small businesses. Flie is mobile-first, offline-capable, multilingual, configurable and designed for inexpensive self-hosting.

## Planned features

- Employee and subcontractor management, projects and worksites
- Internal clock-in/out, timesheets and manager approval
- One-tap internal timekeeping, with optional planned-site, nearby-site and QR shortcuts
- Work orders, materials and customer sign-off
- Compressed site photos and private document storage
- Optional Belgian Checkinatwork (CIAW) and Check In and Out at Work (CIaO) adapters
- Exportable business data, including payroll-ready timesheets

## Architecture

Angular PWA, TypeScript Worker API, Cloudflare Workers Static Assets, D1 (SQLite), R2 object storage and IndexedDB. Provider-specific code is isolated behind adapters. Small deployments target the free tier; quotas, compliance requirements and production availability can require paid infrastructure.

## Getting started

Construction companies can use the [AI-assisted deployment plan](docs/company-deployment.md) to prepare their own Cloudflare or portable cloud installation.

The implementation has not yet been scaffolded. Read [ROADMAP.md](ROADMAP.md), [ARCHITECTURE.md](ARCHITECTURE.md), [CLAUDE.md](CLAUDE.md) and [SECURITY.md](SECURITY.md) before development. See [docs/](docs/) for functional and technical specifications.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Use synthetic fixtures only. Keep company-specific deployments, identities, credentials and customer information outside the repository.

## Licence

Apache License 2.0; see the repository's LICENSE file.

Flie is independent software and is not affiliated with, certified by, or endorsed by any government authority. Statutory attendance integrations must be verified and authorised before production use.

See the [implementation plan](docs/implementation-plan.md) for dependencies, acceptance tests and the Claude Code backlog.
