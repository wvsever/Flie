# Project status
> **Implemented locally, not deployed:** [DEMO-AUTH](docs/implementation-plan.md#ticket-demo-auth) replaces hosted anonymous sign-in with Google and Microsoft authentication followed by selecting and switching existing fictional personas across all three roles; `npm run demo:reviewer` runs it on this computer. One shared company and nightly reset remain. Microsoft multi-tenant sign-in is validated and the demo's deployment now expects Google and Microsoft clients (`OIDC_PROVIDERS`); registering them and checking real sign-in in the deployed demo are still open.


[Back to the README](README.md) · [Documentation index](docs/README.md)

**Phase 0, pre-release.** No release is tagged and Flie has never been installed in a real cloud account. Everything below works locally and in CI with synthetic data. The [draft 0.1.0 release notes](docs/release-notes.md) list what works, its evidence and the known limitations; the [roadmap](ROADMAP.md) status column and the [implementation plan](docs/implementation-plan.md) show where each ticket stands.

## What works locally

### Foundation

- The Angular PWA and TypeScript Worker scaffold ([A1](docs/implementation-plan.md#ticket-a1)) runs locally with emulated D1 and R2, a health endpoint and unit suites.
- Pull-request CI ([A2](docs/implementation-plan.md#ticket-a2)) runs lint, type checks, unit, smoke and browser tests. To build and test locally, see [local development](docs/deployment.md#local-development).
- A local cost workload ([A3](docs/implementation-plan.md#ticket-a3)) shows a 25-worker crew using under 2 % of the free daily database and request allowances.
- The app's messages are split and the service worker is registered with the browser's own API, so the first download stays under 300 kB (294 kB, about 79 kB compressed); a check fails the build above 300 kB or 90 kB compressed.
- `npm run demo` builds a realistic [demo company](docs/deployment.md#demo-company) with six weeks of history, work orders with photos and a published plan, optionally with a larger crew; the [demo guide](docs/demo-guide.md) walks evaluators through it by role, a browser test checks every step it names, and a [feedback form](.github/ISSUE_TEMPLATE/demo-feedback.yml) collects their answers. A [public demo installation](docs/deployment.md#public-demo-installation) resets every night to the same company, moved to the current week.

### Company, people and sites

- Members, roles, invitations and company settings ([I1](docs/implementation-plan.md#ticket-i1)), and projects, worksites, workers, subcontractors and dated assignments ([I2](docs/implementation-plan.md#ticket-i2)), work locally in English, Dutch and French.
- Production sign-in needs an identity provider of the company's choice. `npm run bootstrap:admin` invites the first administrator without SQL.
- Sign-in steps and changes are rate-limited, and phones keep refused work to send later. Administrators see on the Overview when a limit was hit in the last day.

### Time

- Workers see today's site on the Today screen and record internal working time with one tap ([T1](docs/implementation-plan.md#ticket-t1)): start, break, resume and stop, with the site chosen or left pending.
- **Use my location** suggests the nearest open site without storing or sending the position, and a printed site code preselects a site for confirmation. Long site lists on Today can be searched by name, ignoring accents, also offline.
- Taps work offline: they wait on the device and are sent exactly once when the connection returns ([T2](docs/implementation-plan.md#ticket-t2)).
- Supervisors and administrators review weekly hours, approve them and download a CSV of approved weeks, and correct missing or mistaken entries with a reason ([T3](docs/implementation-plan.md#ticket-t3)). A late stop, a wrong time or a start without a site is changed in one correction with **Change time** ([T4](docs/implementation-plan.md#ticket-t4)). Every timesheet approval is kept with its reopenings and can be downloaded again.

### Planning, work orders and photos

- Administrators plan work orders per site; the assigned worker starts and completes them on Today, and the site's supervisor accepts them ([F1](docs/implementation-plan.md#ticket-f1), first slice).
- Administrators plan and publish shifts, and workers see their next two weeks and what changed ([F1](docs/implementation-plan.md#ticket-f1)).
- Workers ask for holiday and other leave on Today, for a reason from a fixed list with no free text, and cancel it while it waits or before it starts; administrators approve or refuse it on the Plan page with the shifts it overlaps in view, and approved days appear on the plan ([E2](docs/implementation-plan.md#ticket-e2), first slice, [ADR 0024](docs/adr/0024-absence-requests.md)).
- Administrators keep versioned payroll mappings with their provider's codes and download a weekly payroll file of approved hours and approved leave, built in the browser and reconciled to the minute against the approved figures before it can be downloaded ([E2](docs/implementation-plan.md#ticket-e2), [ADR 0023](docs/adr/0023-payroll-mappings.md)).
- Supervisors and administrators see who is working, starts without a site, weeks to approve and work to accept on Today ([DASH1](docs/implementation-plan.md#ticket-dash1)).
- Administrators register company vehicles with a fixed odometer unit and assign each to one worker per day; a shared van is handed over by ending one assignment and starting the next ([E3](docs/implementation-plan.md#ticket-e3), [ADR 0021](docs/adr/0021-vehicles-and-mileage.md)). A worker records a trip on Today from the odometer at the start and end, with no location; overlapping or backward readings are refused, administrators correct readings with a reason while the recorded ones stay, and **Trips** lists and exports, as a CSV made on the device, what each role may see. Recording a trip needs a connection.
- Workers add private photos to work orders, resized on the phone and uploaded when there is signal ([F2](docs/implementation-plan.md#ticket-f2)). Each company sets how long photos are kept and a storage budget; uploads stop before the budget and old photos of accepted work are deleted nightly.

### Operations, privacy and accessibility

- Operators have a [backup and restore runbook](docs/deployment.md#backup-and-restore), rehearsed locally on every check ([REL1](docs/implementation-plan.md#ticket-rel1)).
- An experimental [Node.js host](docs/node-host.md) runs the same app and API with a SQLite file and a private S3-compatible bucket, passes the same API conformance checks as Cloudflare and imports a Cloudflare backup with photo checksums verified ([REL2](docs/implementation-plan.md#ticket-rel2), first slice). It is proven locally only, against a test S3 server; it has no container, TLS setup, tested sign-in or backups yet.
- Administrators can export everything held about one person, described in the [personal data inventory](docs/privacy-inventory.md).
- Expired sessions and spent invitations are deleted nightly, and time records once an administrator chooses how many years to keep them. Past plans, accepted work orders and audit history each get a retention period the company chooses, and so do vehicle trips. Until a period is set, nothing of that kind is deleted.
- Administrators can erase a former worker once nothing depends on them; their name becomes a neutral label.
- Every screen passes automated accessibility checks in English, Dutch and French, at 320 CSS pixels and by keyboard. The main flows work by keyboard alone.
- A local capacity run with 100 workers starting in the same minute, an outage backlog and a year of exports stays within the per-request limits.
- The [company deployment guide](docs/company-deployment.md#operator-checklist-from-a-fresh-account-to-a-pilot-crew) has an operator checklist.
- A [public demo installation](docs/deployment.md#public-demo-installation) lets reviewers try each role with one click on invented data that resets every night. It runs on Cloudflare's free products only, with no photo storage and no payment method, and can show the realistic demo company, rebuilt every morning.

### Belgian government services

- The official Belgian web service contracts are listed in a [source manifest](docs/belgium-sources.md), and local probes show both government signatures can be made in a Worker ([BE1](docs/implementation-plan.md#ticket-be1)); no adapter exists yet.
- Administrators record each site's declaration of works and see what official registration, if any, applies today. A separate official arrival and departure on Today, and an administrator's official attendance page with CIAW daily presence, work locally through a mock provider that sends nothing ([BE2](docs/implementation-plan.md#ticket-be2)).
- Supervisors and administrators see on the Overview which obligations each site has today: required, not applicable or unknown. Each one comes with its reason, the next action and the legal sources of the rule version that decided it. Rules are versioned with their instrument and the days they decide. Unknown is never treated as not required. The first rules cover the three official attendance obligations, and the declaration of works shows as unknown until its instrument is recorded ([BC1](docs/belgian-construction-plan.md#ticket-bc1), first slice, [ADR 0025](docs/adr/0025-compliance-engine.md)). Administrators keep an evaluation as evidence. A kept record never changes and is marked stale when that day evaluates differently. A required one takes a status a person records (confirmed, remarks or refused) with an optional reference, never an authority's answer. Administrators record each site's region and each project's contract value, place in the chain and subcontracting levels. These facts appear in every evaluation, and changing one makes a kept record stale. Regional rules stay unknown while a site has no region; no rule reads the project facts yet ([ADR 0025 second amendment](docs/adr/0025-compliance-engine.md#amendment-site-region-and-project-scope-2-december-2026), accepted). Under **Settings**, each company decides whether supervisors see a project's contract value and whether a person's data export lists the kept evaluations they recorded; both are off until turned on.

## Official attendance

Flie records internal hours. It does not yet make any official attendance registration, such as the Belgian Checkinatwork or Check In and Out at Work, and using Flie alone does not fulfil that duty. An administrator can store a site's official Check In and Out at Work link, and Today then offers **Register official attendance**, which opens the government service where the worker registers personally; Flie sends nothing there. The government adapters are planned. See [Belgian statutory attendance](docs/belgium.md).

## Next

Official attendance now has provider ports, a policy resolver, a submission lifecycle and a mock provider, with no provider enabled and nothing sent to RSZ ([ADR 0017](docs/adr/0017-official-attendance-ports.md)). Administrators record each site's declaration of works and see on the site page what applies today. Where CIaO applies and the local mock provider is enabled, Today offers a separate **Official registration** with arrival and departure; it is refused offline, never queued, and shown as received only with a receipt. No deployment enables a provider. Administrators have an **Official attendance** page for one day: what applies at each declared site, a CIAW daily presence through the mock, and unknown outcomes checked with the service without sending again. Settled official registrations have their own retention period. A CIaO adapter is built against the published contract and tested only with invented answers, and nothing authenticated has been sent to RSZ ([ADR 0018](docs/adr/0018-ciao-adapter.md)). Administrators enter the national numbers, employer numbers and places of work it needs on an **Official identifiers** page; national numbers are sealed at rest and shown back only by their last four digits ([ADR 0019](docs/adr/0019-official-identifiers.md)). The CIaO simulation service is reachable and refuses calls without credentials as documented; an authenticated simulation run (BE3) is blocked until a registered company provides its credentials. Flie builds no CIAW adapter, because construction leaves CIAW on the CIaO start date ([ADR 0020](docs/adr/0020-ciaw-signing.md), accepted). Where CIAW applies, the official attendance page and the site's declaration card point to the official Checkinatwork online service; Flie sends and records nothing there. A company that wants the adapter may contribute it. BE2 is complete locally; BE3 waits for a registered company's simulation credentials. The copy-ready task is in the [implementation plan](docs/implementation-plan.md#claude-code-execution).
