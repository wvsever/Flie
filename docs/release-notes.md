# Release notes

## 0.1.0 — first pilot release (draft, not tagged)

**Status, 30 November 2026:** draft. No release is tagged, the package versions are still `0.0.0`, and Flie has never been installed in a real cloud account. Everything below was tested locally and in CI with synthetic data only. Do not use it with real people's data until the open gates under [Before a pilot](#before-a-pilot) are closed by the company that installs it.

Flie is a free, open-source workforce app for one small field-service or construction company per installation. It runs as one Cloudflare Worker that serves the Angular app and the API, with D1 for records and a private R2 bucket for photos. The project provides no hosting, support or service level. The installing company operates it with the [company deployment guide](company-deployment.md) and these notes.

### What an installation can do

- **Workers** sign in on their phone, see today's site and their plan for the next two weeks, find another site by typing part of its name, and start, break, resume and stop work with one tap. This works offline too: taps wait on the phone and are sent exactly once when the connection returns. They start and complete their work orders and add photos to them, also offline. They ask for time off for a reason from a fixed list, and cancel it while it is waiting or has not started; this needs a connection. A worker who holds a company vehicle records a trip from the odometer readings at the start and end, with a connection.
- **Supervisors** see who is working at their sites, starts without a site, weeks to approve and work to accept. They review and correct their crew's hours with a reason, including moving a stop tapped late or giving a start its site in one correction, and accept or return work orders.
- **Administrators** manage members, workers (with or without a login), employers, projects, sites and assignments. They plan and publish shifts, answer time-off requests with the shifts they overlap in view, and approve weeks, and they download a payroll CSV from approved weeks. They set photo retention and a storage budget, and choose how long time records, past plans, accepted work orders and audit history are kept. They can export everything held about one person, and erase a former worker once nothing depends on them. They register company vehicles, assign and hand them over by date, correct trip readings with a reason and export every trip; supervisors export their own trips and those at their sites, workers their own. They map approved hours and each kind of leave to their payroll provider's codes, in versions, and download a payroll file that is checked against the approved figures first.
- **Everyone** can use English, Dutch or French, on a phone or a desktop browser.

### Features

The status of each feature comes from its **Status** line in the [feature details](feature-details.md); `npm run check:release-notes` fails if this table disagrees with it. The evidence entry holds the commands, test counts and results.

| Feature | Status | Evidence | What is not there yet |
|---|---|---|---|
| [Company and members](feature-details.md#feat-97ca89fd-6789-466c-bc57-b387a142496f) | Done | [EV-a5154902-6664-4408-8248-f07f9e2c24bd](test-and-release-evidence-details.md#ev-a5154902-6664-4408-8248-f07f9e2c24bd) | — |
| [Worksite selection](feature-details.md#feat-835c7ba8-6360-4796-8d6a-fa1c8e703fe1) | Done | [EV-a5154902-6664-4408-8248-f07f9e2c24bd](test-and-release-evidence-details.md#ev-a5154902-6664-4408-8248-f07f9e2c24bd) | Searching unplanned sites by address, which stays access-controlled; a check on physical phones |
| [Internal time events](feature-details.md#feat-e549d2ed-2df7-48ba-b2d0-d454eff03398) | Done | [EV-a5154902-6664-4408-8248-f07f9e2c24bd](test-and-release-evidence-details.md#ev-a5154902-6664-4408-8248-f07f9e2c24bd) | Statutory attendance: these are internal records only |
| [Timesheets](feature-details.md#feat-3d590b74-61cb-4583-8f0b-c5b5e7c2cce6) | Partly done | [EV-a5154902-6664-4408-8248-f07f9e2c24bd](test-and-release-evidence-details.md#ev-a5154902-6664-4408-8248-f07f9e2c24bd) | Pay rules |
| [Offline](feature-details.md#feat-cc8d4e06-8876-45cd-903c-eca420fa949e) | Done | [EV-a5154902-6664-4408-8248-f07f9e2c24bd](test-and-release-evidence-details.md#ev-a5154902-6664-4408-8248-f07f9e2c24bd) | Supervisors' and administrators' actions, which still need a connection |
| [Planning](feature-details.md#feat-3f1d232f-5b93-412a-9be4-78b3f4f3bf52) | Done | [EV-a5154902-6664-4408-8248-f07f9e2c24bd](test-and-release-evidence-details.md#ev-a5154902-6664-4408-8248-f07f9e2c24bd) | Overnight shifts, recurring patterns, notifications |
| [Photos](feature-details.md#feat-c8d62f85-f522-4a7f-9bee-233af0d11cc4) | Partly done | [EV-a5154902-6664-4408-8248-f07f9e2c24bd](test-and-release-evidence-details.md#ev-a5154902-6664-4408-8248-f07f9e2c24bd) | Thumbnails, the optional original, a check on physical phones |
| [Work orders](feature-details.md#feat-ba2caee6-682a-4eb8-bdcf-44d002fc1080) | Partly done | [EV-a5154902-6664-4408-8248-f07f9e2c24bd](test-and-release-evidence-details.md#ev-a5154902-6664-4408-8248-f07f9e2c24bd) | — |
| [Material consumption](feature-details.md#feat-7dcd139a-7ff5-4eef-9b77-67100766aada) | Partly done | [EV-a5154902-6664-4408-8248-f07f9e2c24bd](test-and-release-evidence-details.md#ev-a5154902-6664-4408-8248-f07f9e2c24bd) | Receipts, transfers, stock, prices and booking after acceptance |
| [Customer signature](feature-details.md#feat-5a594b16-e9cc-470b-9356-3538277c7440) | Partly done | [EV-a5154902-6664-4408-8248-f07f9e2c24bd](test-and-release-evidence-details.md#ev-a5154902-6664-4408-8248-f07f9e2c24bd) | Several signers, qualified signatures; e-mail from the server needs a mail provider; legal effect not assessed |
| [Customer access per project](feature-details.md#feat-6edc9ca9-935b-4c26-a1c9-6a2398e33d13) | Partly done | [EV-a5154902-6664-4408-8248-f07f9e2c24bd](test-and-release-evidence-details.md#ev-a5154902-6664-4408-8248-f07f9e2c24bd) | Approvals and notifications |
| [Multilingual crew messages](feature-details.md#feat-ba0de658-1a49-4851-a35d-363c67174b8f) | Partly done | [EV-a5154902-6664-4408-8248-f07f9e2c24bd](test-and-release-evidence-details.md#ev-a5154902-6664-4408-8248-f07f9e2c24bd) | Versions are typed by people, with no machine translation; no voice or pictograms; confirming needs a connection |
| [Temporary agency workers and agency invoices](feature-details.md#feat-234e6410-10d3-4b35-87c8-6e6079987692) | Partly done | [EV-a5154902-6664-4408-8248-f07f9e2c24bd](test-and-release-evidence-details.md#ev-a5154902-6664-4408-8248-f07f9e2c24bd) | Proposed, awaiting acceptance; hours typed from the invoice, with no copy kept and nothing received over Peppol; the agency's number on official registrations is not validated with the services |
| [Sector calendar in planning](feature-details.md#feat-4f7afb97-f765-44e3-9e51-d8b849b5cc3f) | Partly done | [EV-a5154902-6664-4408-8248-f07f9e2c24bd](test-and-release-evidence-details.md#ev-a5154902-6664-4408-8248-f07f9e2c24bd) | An iCalendar import, regional or per-site calendars, and counting days off in balances and payroll |
| [Official CIaO link per worksite](feature-details.md#feat-8891c659-00b6-4f0c-bb8a-22f974575b93) | Done | [EV-14c0067c-539c-4d20-a93d-d4c3b4ee61ce](test-and-release-evidence-details.md#ev-14c0067c-539c-4d20-a93d-d4c3b4ee61ce) | The government adapters: Flie still registers nothing itself |
| [Export](feature-details.md#feat-fc47d50a-4bbc-4a39-9753-2585efcdd424) | Done | [EV-a5154902-6664-4408-8248-f07f9e2c24bd](test-and-release-evidence-details.md#ev-a5154902-6664-4408-8248-f07f9e2c24bd) | Formats other than CSV |
| [Accessibility](feature-details.md#feat-556c3a63-d7b7-4cb6-acec-ba7a24880a98) | Partly done | [EV-a5154902-6664-4408-8248-f07f9e2c24bd](test-and-release-evidence-details.md#ev-a5154902-6664-4408-8248-f07f9e2c24bd) | A screen-reader test and native-speaker review of Dutch and French; keyboard checks cover five main flows, not every screen |
| [Privacy](feature-details.md#feat-c699fe16-c239-4698-a42b-1ff2d38a6305) | Partly done | [EV-a5154902-6664-4408-8248-f07f9e2c24bd](test-and-release-evidence-details.md#ev-a5154902-6664-4408-8248-f07f9e2c24bd) | Retention for worker, engagement, assignment and site records; self-service download |
| [Employee and subcontractor records](feature-details.md#feat-1ca39d6d-7f67-49f7-ad6b-7fbc71de36e2) | Done | [EV-a5154902-6664-4408-8248-f07f9e2c24bd](test-and-release-evidence-details.md#ev-a5154902-6664-4408-8248-f07f9e2c24bd) | — |
| [Projects and worksite administration](feature-details.md#feat-f5d5a8fd-443b-47f9-bda8-937b95c474b4) | Done | [EV-a5154902-6664-4408-8248-f07f9e2c24bd](test-and-release-evidence-details.md#ev-a5154902-6664-4408-8248-f07f9e2c24bd) | — |
| [Company branding](feature-details.md#feat-39361737-c577-40ce-9f67-42472f59534a) | Partly done | [EV-a5154902-6664-4408-8248-f07f9e2c24bd](test-and-release-evidence-details.md#ev-a5154902-6664-4408-8248-f07f9e2c24bd) | Logo and colours |
| [Holiday and absence management](feature-details.md#feat-4b9733bf-2aa1-4760-907a-9b9440abc44a) | Partly done | [EV-a5154902-6664-4408-8248-f07f9e2c24bd](test-and-release-evidence-details.md#ev-a5154902-6664-4408-8248-f07f9e2c24bd) | Leave balances and notifications |
| [Payroll mappings and adjustments](feature-details.md#feat-3456b23d-a3c4-4bc9-8711-f2bdb2f19736) | Partly done | [EV-a5154902-6664-4408-8248-f07f9e2c24bd](test-and-release-evidence-details.md#ev-a5154902-6664-4408-8248-f07f9e2c24bd) | Adjustment lines after an exported week is corrected, other file layouts |
| [Admin and supervisor dashboard](feature-details.md#feat-7fd6f096-9772-4000-8e45-706615afd9be) | Done | [EV-a5154902-6664-4408-8248-f07f9e2c24bd](test-and-release-evidence-details.md#ev-a5154902-6664-4408-8248-f07f9e2c24bd) | Actions still waiting on a worker's phone |
| [AI-assisted company deployment](feature-details.md#feat-ee0660c1-6f8a-4622-a834-05f8a7276dad) | Partly done | [EV-2fba9480-d07a-42c3-a559-c39434a5c246](test-and-release-evidence-details.md#ev-2fba9480-d07a-42c3-a559-c39434a5c246) | Any run against a real account |
| [Vehicle and mileage registration](feature-details.md#feat-72b73530-5561-4d66-97e6-f31f43329b3a) | Done | [EV-a5154902-6664-4408-8248-f07f9e2c24bd](test-and-release-evidence-details.md#ev-a5154902-6664-4408-8248-f07f9e2c24bd) | Recording a trip offline, a handover within one day, fuel and maintenance |
| [Portable hosting and data migration](feature-details.md#feat-f92c8b57-b6bc-44b5-b745-a81a22b831cd) | Partly done | [EV-375f15d6-baf4-49d1-8a2b-e7484855f9b4](test-and-release-evidence-details.md#ev-375f15d6-baf4-49d1-8a2b-e7484855f9b4) | Experimental and local only: a container, a server install with TLS, a hosted S3 provider, sign-in and backups on Node.js |
| [Public demo installation](feature-details.md#feat-238190e2-bd20-405a-9620-92b9d6d8e970) | Done | [EV-74de2b71-e0ab-4230-8881-bd8419bac84b](test-and-release-evidence-details.md#ev-74de2b71-e0ab-4230-8881-bd8419bac84b) | A verified deployment |
| [Authenticated demo reviewer and persona switching](feature-details.md#feat-ef99d59c-91d3-4194-8db8-c0dd48dcf426) | Partly done | [EV-c6322b48-19aa-4e89-ad15-395f5e37f8f7](test-and-release-evidence-details.md#ev-c6322b48-19aa-4e89-ad15-395f5e37f8f7) | Real Google and Microsoft sign-in in the deployed demo, and its privacy notice |
| [Compliance engine and owner dashboard](feature-details.md#feat-2c254564-9edb-4703-b384-27871d81e80f) | Partly done | [EV-14c0067c-539c-4d20-a93d-d4c3b4ee61ce](test-and-release-evidence-details.md#ev-14c0067c-539c-4d20-a93d-d4c3b4ee61ce) | Deadlines, site regions, project value and chain; the declaration of works stays unknown until its instrument is recorded |
| [Ready-to-start check](feature-details.md#feat-3d1e4427-7a8e-4f29-bf13-4ebdfdafecbb) | Partly done | [EV-a5154902-6664-4408-8248-f07f9e2c24bd](test-and-release-evidence-details.md#ev-a5154902-6664-4408-8248-f07f9e2c24bd) | Administrators only, from what is recorded in Flie; checks nothing with a government service. No Dimona references, supervisor view or reminder the evening before yet |
| [Subcontractor and posted-worker compliance dossier](feature-details.md#feat-ed238874-7b90-418a-aa82-13f687f36ac7) | Partly done | [EV-a5154902-6664-4408-8248-f07f9e2c24bd](test-and-release-evidence-details.md#ev-a5154902-6664-4408-8248-f07f9e2c24bd) | Recorded by hand: Flie checks no reference with a government service and does not say which documents are required. No reminders by e-mail, supervisor view, KBO working partners or Dimona references yet |

Planned features, such as statutory registration, leave balances, quotations and invoicing, are not in this release; see the [feature index](features.md). Belgian government adapters are not implemented, and nothing in Flie registers attendance with an authority; the official link per site only opens the government service, where the worker registers personally.

### Measured locally

- **Cost:** a 25-worker crew uses under 2 % of the free daily D1 and Workers allowances. A 100-worker crew starting in the same minute, an outage backlog with replays and a year of exports stay under 5,000 rows and 50 D1 calls per request ([EV-e4020727-48dc-4cb4-938e-42cc3b842c82](test-and-release-evidence-details.md#ev-e4020727-48dc-4cb4-938e-42cc3b842c82)).
- **First administrator:** `npm run bootstrap:admin` is rehearsed against a throwaway local database on every check.
- **Recovery:** the [backup and restore runbook](deployment.md#backup-and-restore) restores a synthetic installation into empty storage on every check, comparing every table and photo checksum.
- **Leaving Cloudflare:** `npm run rehearse:node-host` imports a Cloudflare backup into the Node.js host on every check, compares every table and photo checksum, and measures one machine: 67 ms to start, about 100 MiB resident after 1,100 requests, a weekly review in 4 ms at the median ([EV-375f15d6-baf4-49d1-8a2b-e7484855f9b4](test-and-release-evidence-details.md#ev-375f15d6-baf4-49d1-8a2b-e7484855f9b4)).
- **Accessibility:** every screen of every role passes automated WCAG 2.2 AA checks in three languages, on mobile and desktop, at 320 CSS pixels with WCAG text spacing. Five main flows work by keyboard alone, with focus kept on the result of each action.

### Known limitations

- **Never deployed.** The deployment workflow and Wrangler template exist but have not run against a real Cloudflare account. Edge CPU time, latency, remote D1 behaviour and the nightly scheduled run on a deployed Worker are unmeasured.
- **Sign-in needs your identity provider.** Flie signs in only through OpenID Connect providers the company chooses, one or several ([ADR 0014](adr/0014-several-sign-in-providers.md)); it is not yet tested against a real provider. The first administrator is invited with `npm run bootstrap:admin`, rehearsed locally only ([sign-in configuration](deployment.md#sign-in-configuration)).
- **Rate limits are coarse.** Sign-in steps are limited per client address and changes per member, a minute at a time, and Cloudflare counts them separately in each location ([ADR 0015](adr/0015-rate-limits.md)). When one is hit, administrators see it on the Overview and the Worker logs a warning; Flie sends no message itself.
- **No human review yet** of logs for personal data, of the threat model or of the privacy documents.
- **Not checked on physical phones:** scanning a printed site code, location accuracy outdoors, photo orientation and memory with large camera photos.
- **Accessibility needs people:** a screen-reader pass (VoiceOver, TalkBack, NVDA) and native-speaker review of Dutch and French are still to be done.
- **Retention is your decision.** Photos are kept 730 days by default. Time records, past plans, accepted work orders, vehicle trips and audit history are each kept until an administrator sets a period, because the period comes from the company's legal duties ([ADR 0012](adr/0012-record-retention.md)). Ended engagements and assignments, archived sites and projects, and former workers without a login have a period of their own, also unset by default, and go only once no kept hours, plan or work order refers to them. A large backlog is deleted over weeks of nightly runs, not at once.
- **Erasure** renames a former worker to a neutral label but does not rewrite free text others wrote about them. Backups taken before an erasure keep the name ([ADR 0013](adr/0013-erasure.md)).
- **Offline grace:** a phone keeps the signed-in member's view for 14 days without a connection ([ADR 0007](adr/0007-offline-outbox.md)).
- **Portable hosting is experimental.** The [Node.js host](node-host.md) (SQLite and S3-compatible storage) passes the same API conformance checks as Cloudflare and imports a Cloudflare backup with checksums, but only locally, against a test S3 server. It has no container, TLS setup, tested sign-in or backup procedure yet (REL2, [ADR 0022](adr/0022-node-host.md)).

### Before a pilot

The company that installs Flie closes these itself, with its own accounts and people. The [operator checklist](company-deployment.md#operator-checklist-from-a-fresh-account-to-a-pilot-crew) lists them in order.

1. Install in a staging account with synthetic data, and run the acceptance checks in the deployment guide.
2. Sign in through the chosen identity provider, including a denied sign-in and the account recovery procedure.
3. Rehearse backup and restore in that account (D1 Time Travel and R2 copies are not covered by the local rehearsal).
4. Run the field workflow on the crew's real phones.
5. Decide the photo budget, the time-record retention period and the backup schedule.
6. Have the privacy documents, the threat model and the logs reviewed by a person.

### Upgrading

This is the first release, so there is nothing to upgrade from. Migrations `0001` to `0020` apply in order to an empty D1 database (`wrangler d1 migrations apply`). Later releases follow the expand, migrate and contract rules in [migrations and rollback](deployment.md#migrations-and-rollback).
