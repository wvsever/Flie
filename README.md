<p align="center"><img src="assets/flie-logo.png" alt="Flie" width="360"></p>

> **Shared demo:** sign in with Google, Microsoft or a code by email, then choose a fictional employee, supervisor or administrator in one shared demo company. The demo keeps no password and no email address, and everything is reset every night. [Implementation plan](docs/implementation-plan.md#ticket-demo-auth).

# Flie

**Your crew. Your work. Your day.**

Flie is a free, open-source app for small companies in Belgium, starting with construction companies. Other Belgian industries with substantial administrative burdens are a possible later direction, not supported product domains today. Your crew records their hours on their phones, your supervisors approve them, and the office gets a clean payroll export, without paper timesheets, phone calls or a monthly fee per worker.

> **Not ready for real crews yet.** Flie is in pre-release: no version is tagged and it has never been installed in a real company account. Everything described here works and is tested with invented data. See [what works today](STATUS.md) and the [draft release notes](docs/release-notes.md) with their known limitations.

## What your crew gets

- **One tap to start the day.** Workers open Today, see the site they are planned on and tap start, break, resume or stop. **Use my location** suggests the nearest site without storing their position, and a printed code on site picks it for them.
- **Works without signal.** Basements, new builds and rural sites are fine: taps wait on the phone and are sent exactly once when the connection returns.
- **Their plan for the next two weeks**, with what changed since they last looked.
- **Work orders with photos and material.** Workers start and complete the jobs assigned to them, add photos, resized on the phone and uploaded when there is signal, and book the material they used, also offline. A wrong booking is undone, never edited, so the list stays trustworthy for reordering and billing. The customer can sign the finished job on the worker's phone, even without signal, and get their copy by e-mail.
- **In their language.** English, Dutch and French, on any phone or desktop browser. No app store needed.

## What the office and supervisors get

- **Who is working where, right now**: starts without a site, weeks waiting for approval and work waiting to be accepted, on one screen.
- **Weekly timesheets** to review, correct with a reason and approve, then download as a payroll CSV. Every approval and reopening is kept.
- **Planning** of shifts and work orders per site, published to the crew's phones. Enter your public holidays, the sector's rest days and the building holiday: the plan marks them, warns before anyone is planned on one, and the crew sees them on Today. Flie ships no dates; you enter them with their source.
- **Your people, subcontractors, projects and sites** with dated assignments, so each worker only sees the sites they work on.
- **Subcontractor papers in one place.** Keep each subcontractor's insurance and each worker's Limosa, A1, work permit and qualifications as a reference with the days they are valid, and see what ends within 30 days. Flie keeps no copies, checks nothing with the government and does not tell you which papers the law requires: that stays with your adviser.
- **Ready to start, the evening before.** On the plan, see for tomorrow or today who and which sites are not ready (a missing declaration of works, an ended engagement or qualification, a posted worker with no Limosa recorded) and what to do about each. It reads only what you recorded in Flie.
- **Your customers know when you are coming.** Invite a customer to their project: they sign in and see the visits you confirmed, with what to prepare and any change of date, and can tell you they cannot be there. They never see your workers' names, hours or costs.
- **Vans and mileage.** Assign company vehicles to people by date and hand a shared van over. Drivers type the odometer at the start and end of a trip, with no location tracking; overlapping or backward readings are refused, corrections keep the original, and each role exports the trips it may see.

## Why Flie

- **Free, with no per-user fee.** Flie is open source under the [Apache 2.0 licence](LICENSE). A small crew can target €0 a month on Cloudflare's free allowances: locally, a 25-worker crew uses under 2 % of the free daily database and request limits. Your cloud provider's own terms decide what you pay.
- **Your data stays in your account.** Each company runs its own installation in its own cloud account. No one else, including the Flie project, sees your records.
- **Respects your workers.** No continuous location tracking. Only the data needed for hours, planning and work is kept, and each company decides how long. An administrator can export everything held about one person, or erase a former worker.
- **Built to keep running.** A tested [backup and restore runbook](docs/deployment.md#backup-and-restore), automatic clean-up of old photos within a storage budget you set, and accessibility checks on every screen.
- **Sign in your way.** Workers sign in through an OpenID Connect identity provider your company chooses, one or several.

## Bring your own AI agent

Flie is AI-ready, not AI-dependent. Each construction company chooses and operates its own assistant, provider, credentials, subscription and data-sharing policy. Flie does not call an AI model, store an AI provider's API key, or require an AI subscription to use its normal features. Optional, company-authorised connections use scoped Flie credentials or OAuth, via MCP or the agent REST API; these are not AI provider credentials.

The current connector reads authorised dossier information and proposes papers for an administrator to review. Wider workforce, construction and verified legal intelligence capabilities are the development direction, not available tools today. Flie remains the system of record; deterministic rules and server-side checks remain authoritative, and proposals are not business records until an authorised person records them. See the [architecture](ARCHITECTURE.md#company-owned-ai-agents) and [connector guide](docs/agent-connector.md).

## Official attendance registration

Flie records internal hours. It does not yet make any official attendance registration, such as the Belgian Checkinatwork or Check In and Out at Work, and using Flie alone does not fulfil that duty. An administrator can store a site's official Check In and Out at Work link, and Today then offers **Register official attendance**, which opens the government service where the worker registers personally; Flie sends nothing there. The government adapters are planned. See [Belgian statutory attendance](docs/belgium.md).

## Get started

Flie is installed by your company, into your own cloud account, with the help of an AI agent. The [company deployment guide](docs/company-deployment.md) has a prompt to give your agent and an [operator checklist](docs/company-deployment.md#operator-checklist-from-a-fresh-account-to-a-pilot-crew) from a fresh account to a pilot crew. Flie installs on Cloudflare, and can also run with other cloud providers such as AWS or Azure through its [Node.js host](docs/node-host.md), which is experimental and so far tested only locally.

To look before you install, the [demo guide](docs/demo-guide.md) walks you through a realistic Belgian demo company as a worker, a supervisor and the office.

The Flie project runs no hosted service and provides no support or service level. You own the installation, its data, its costs and its recovery.

## For developers and contributors

- [Project status](STATUS.md): what works today and what is next.
- [Documentation index](docs/README.md): architecture, decisions, specifications and registers.
- [Local development](docs/deployment.md#local-development) and the [contribution workflow](CONTRIBUTING.md).
- [Security and privacy](SECURITY.md).
