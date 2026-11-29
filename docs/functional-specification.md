# Functional specification — MVP

## Actors and experience
Employee: opens app, sees today's assigned site, starts or stops internal work, records breaks, checks statutory registration status where enabled, reviews weekly timesheet, takes photos, submits corrections. Supervisor: reviews assigned crews and sites, approves or requests corrections. Company admin: manages members, roles, worksite settings, planning, exports and integration configuration. Employees must not access unrelated colleagues' data. One installation serves one company.

## Requirements and acceptance criteria

The [feature index](features.md) owns each requirement, its delivery tickets and its acceptance scenario. The first twelve entries, from company and members to privacy, are the MVP requirements. This page describes the actors and the experience around them.

## Employee interface
Home: today's site, prominent start/stop action, break action, registration state, pending sync indicator. Secondary cards: planning, hours, photos, work orders. Admin interface: attendance overview, exceptions, approvals, projects and settings. Use clear separation of internal timekeeping from statutory registration; avoid implying a single button always submits both.

## Out of scope initially
Continuous geolocation, facial recognition, employee surveillance, fully automated payroll calculations, native mobile app stores, invoicing, enterprise ERP, generic document editing and automated government attendance based solely on schedules.

## Starting work at an unexpected site

For an employee already signed into their company, capture the internal start time immediately even if the site is unknown, the schedule is stale or the phone is offline. A pending site is an explicit state. Linking it later preserves the original timestamp. Selecting a site grants no access to its private records. A site-pending entry never initiates an official attendance submission.

When the employee taps **Use my location**, request one foreground position and rank company-visible sites on the device using cached worksite coordinates where available. The employee can override the suggestion. Handle denied permission, timeout and ambiguous matches with the same manual choices. Keep device coordinates out of storage, analytics and sync payloads.

## Extended workflows

Foreman-assisted entry and shared devices are described in [crew and site operations](crew-and-site-operations.md). Post-pilot quoting, costing and billing are specified in [commercial workflows](commercial-and-hosting-options.md).
