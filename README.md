<p align="center"><img src="assets/flie-logo.png" alt="Flie" width="360"></p>

# Flie

**Your crew. Your work. Your day.**

Flie is a free, open-source workforce management platform for small construction and field-service companies, simplifying attendance registration, timesheets, planning and site documentation.

> Project status: Phase 0. The Angular PWA and TypeScript Worker scaffold ([A1](docs/implementation-plan.md#ticket-a1)) runs locally with emulated D1 and R2, a health endpoint and unit suites. Pull-request CI ([A2](docs/implementation-plan.md#ticket-a2)) runs lint, type checks, unit, smoke and browser tests. Members, roles, invitations and company settings ([I1](docs/implementation-plan.md#ticket-i1)), and projects, worksites, workers, subcontractors and dated assignments ([I2](docs/implementation-plan.md#ticket-i2)), work locally in English, Dutch and French. Workers see today's site on the Today screen and record internal working time with one tap ([T1](docs/implementation-plan.md#ticket-t1)): start, break, resume and stop, with the site chosen or left pending. **Use my location** suggests the nearest open site without storing or sending the position, and a printed site code preselects a site for confirmation. Taps work offline: they wait on the device and are sent exactly once when the connection returns ([T2](docs/implementation-plan.md#ticket-t2)). Supervisors and administrators review weekly hours, approve them and download a CSV of approved weeks and correct missing or mistaken entries with a reason ([T3](docs/implementation-plan.md#ticket-t3)). Production sign-in needs an identity provider of the company's choice. To build and test locally, see [local development](docs/deployment.md#local-development). A local cost workload ([A3](docs/implementation-plan.md#ticket-a3)) shows a 25-worker crew using under 2 % of the free daily database and request allowances. Administrators plan work orders per site; the assigned worker starts and completes them on Today, and the site's supervisor accepts them ([F1](docs/implementation-plan.md#ticket-f1), first slice). The app's messages are split so the first download stays under 300 kB. Supervisors and administrators see who is working, starts without a site, weeks to approve and work to accept on Today ([DASH1](docs/implementation-plan.md#ticket-dash1)). Workers add private photos to work orders, resized on the phone and uploaded when there is signal ([F2](docs/implementation-plan.md#ticket-f2)). Administrators plan and publish shifts, and workers see their next two weeks and what changed ([F1](docs/implementation-plan.md#ticket-f1)). Each company sets how long photos are kept and a storage budget; uploads stop before the budget and old photos of accepted work are deleted nightly. Every timesheet approval is kept with its reopenings and can be downloaded again. Operators have a [backup and restore runbook](docs/deployment.md#backup-and-restore), rehearsed locally on every check ([REL1](docs/implementation-plan.md#ticket-rel1)). Administrators can export everything held about one person, described in the [personal data inventory](docs/privacy-inventory.md). Every screen passes automated accessibility checks in English, Dutch and French, at 320 CSS pixels and by keyboard. A local capacity run with 100 workers starting in the same minute, an outage backlog and a year of exports stays within the per-request limits. Expired sessions and spent invitations are deleted nightly, and time records once an administrator chooses how many years to keep them; until then nothing is deleted. Administrators can erase a former worker once nothing depends on them; their name becomes a neutral label. Draft [0.1.0 release notes](docs/release-notes.md) list what works, its evidence and the known limitations, and the [company deployment guide](docs/company-deployment.md#operator-checklist-from-a-fresh-account-to-a-pilot-crew) has an operator checklist. `npm run bootstrap:admin` invites the first administrator without SQL. The main flows work by keyboard alone. Long site lists on Today can be searched by name, ignoring accents, also offline. Past plans, accepted work orders and audit history each get a retention period the company chooses; until then nothing is deleted. The official Belgian web service contracts are listed in a [source manifest](docs/belgium-sources.md), and local probes show both government signatures can be made in a Worker ([BE1](docs/implementation-plan.md#ticket-be1)); no adapter exists yet. Sign-in and each member's changes are rate limited, and a throttled phone resends its taps by itself. The next engineering work is retention for worker and site records.

> Official attendance: Flie records internal hours. It does not yet make any official attendance registration, such as the Belgian Checkinatwork or Check In and Out at Work, and using Flie alone does not fulfil that duty. A link to the official service per worksite and the government adapters are planned. See [Belgian statutory attendance](docs/belgium.md).

## Documentation index

Start here. Choose a topic for the task at hand. Each governance register opens on a compact ID index. Select an ID to read its matching entry on the details page. Most capabilities are still planned; each feature's details page states what is implemented. Application code uses strict TypeScript throughout.

| Topic | Detail page |
|---|---|
| Feature index and acceptance scenarios | [docs/features.md](docs/features.md) |
| Daily worker and supervisor workflows | [docs/functional-specification.md](docs/functional-specification.md) |
| Crew entry, shared clocks, NFC/QR badges, equipment and site operations | [docs/crew-and-site-operations.md](docs/crew-and-site-operations.md) |
| Quotations, cost versus budget, invoices, payments and hosting options | [docs/commercial-and-hosting-options.md](docs/commercial-and-hosting-options.md) |
| Belgian government attendance adapters | [docs/belgium.md](docs/belgium.md) |
| Belgian contract sources (BE1 manifest) | [docs/belgium-sources.md](docs/belgium-sources.md) |
| Photo capture and private uploads | [docs/photos.md](docs/photos.md) |
| Release scope and sequencing | [ROADMAP.md](ROADMAP.md) |
| Implementation tickets, dependencies and release gates | [docs/implementation-plan.md](docs/implementation-plan.md) |
| Architecture and runtime boundaries | [ARCHITECTURE.md](ARCHITECTURE.md) |
| Project decisions and their status | [docs/decisions.md](docs/decisions.md) |
| Open questions, owners and resolution criteria | [docs/open-questions.md](docs/open-questions.md) |
| Declined proposals and rationale | [docs/refusals.md](docs/refusals.md) |
| Delivery and operational risks | [docs/risks.md](docs/risks.md) |
| Test and release evidence | [docs/test-and-release-evidence.md](docs/test-and-release-evidence.md) |
| Initial platform decision | [docs/adr/0001-initial-platform.md](docs/adr/0001-initial-platform.md) |
| Single-company installation decision | [docs/adr/0002-single-company-installation.md](docs/adr/0002-single-company-installation.md) |
| Scaffold toolchain decision | [docs/adr/0003-scaffold-toolchain.md](docs/adr/0003-scaffold-toolchain.md) |
| Sign-in and sessions decision | [docs/adr/0004-provider-neutral-sign-in.md](docs/adr/0004-provider-neutral-sign-in.md) |
| Worksite access and effective dates decision | [docs/adr/0005-worksite-access-and-effective-dates.md](docs/adr/0005-worksite-access-and-effective-dates.md) |
| Internal time events decision | [docs/adr/0006-internal-time-events.md](docs/adr/0006-internal-time-events.md) |
| Offline outbox decision (proposed) | [docs/adr/0007-offline-outbox.md](docs/adr/0007-offline-outbox.md) |
| Timesheet approval and export decision | [docs/adr/0008-timesheet-approval.md](docs/adr/0008-timesheet-approval.md) |
| Work orders decision | [docs/adr/0009-work-orders.md](docs/adr/0009-work-orders.md) |
| Work-order photos decision | [docs/adr/0010-work-order-photos.md](docs/adr/0010-work-order-photos.md) |
| Shift planning decision | [docs/adr/0011-shift-planning.md](docs/adr/0011-shift-planning.md) |
| Record retention decision | [docs/adr/0012-record-retention.md](docs/adr/0012-record-retention.md) |
| Erasure decision | [docs/adr/0013-erasure.md](docs/adr/0013-erasure.md) |
| Personal data inventory and export | [docs/privacy-inventory.md](docs/privacy-inventory.md) |
| Release notes (0.1.0 draft) | [docs/release-notes.md](docs/release-notes.md) |
| Several sign-in providers decision | [docs/adr/0014-several-sign-in-providers.md](docs/adr/0014-several-sign-in-providers.md) |
| Rate limits decision (proposed) | [docs/adr/0015-rate-limits.md](docs/adr/0015-rate-limits.md) |
| API contract | [contracts/openapi.yaml](contracts/openapi.yaml) |
| Data model | [docs/data-model.md](docs/data-model.md) |
| Security and privacy | [SECURITY.md](SECURITY.md) |
| Company deployment with an AI agent | [docs/company-deployment.md](docs/company-deployment.md) |
| Local development and deployment engineering | [docs/deployment.md](docs/deployment.md) |
| Shared agent instructions | [AGENTS.md](AGENTS.md) |
| Claude Code entry point | [CLAUDE.md](CLAUDE.md) |
| Contribution workflow | [CONTRIBUTING.md](CONTRIBUTING.md) |
| Branch rules and required reviews | [docs/repository-protection.md](docs/repository-protection.md) |
| Pull request checklist | [.github/pull_request_template.md](.github/pull_request_template.md) |

## How companies use Flie

Flie is independent open-source software under the [Apache 2.0 licence](LICENSE). Each company deploys it into its own cloud account with an AI agent, following the [company deployment guide](docs/company-deployment.md), and operates it there. The project runs no hosted service and provides no support or service level.
