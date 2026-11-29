# Functional specification — MVP

## Actors and experience
Employee: opens app, sees today's assigned site, starts or stops internal work, records breaks, checks statutory registration status where enabled, reviews weekly timesheet, takes photos, submits corrections. Supervisor: reviews assigned crews and sites, approves or requests corrections. Company admin: manages members, roles, worksite settings, planning, exports and integration configuration. Employees must not access unrelated colleagues' or other tenants' data.

## Requirements and acceptance criteria

| ID | Requirement | Acceptance criteria |
|---|---|---|
| F01 | Organisation and members | Invitations and membership revocation; role changes enforced server-side; no data leaks across tenants |
| F02 | Worksite selection | One assigned site today: show name, address and **Start work**. Multiple: choose an assigned site before starting. None: show an empty state and how to request an assignment. Optional QR contains an opaque site reference, requires an authorised assignment and explicit start, and provides no proof of presence |
| F03 | Internal time events | Start/stop/break; prevent inconsistent overlapping sessions or require audited correction; handle overnight and DST |
| F04 | Timesheets | Daily and weekly totals derived from events; draft/submitted/approved/reopened; explicit corrections and approval trail |
| F05 | Offline | Local queue with visible pending state; reconnect and foreground retry; idempotent replay and conflicts shown to user |
| F06 | Planning | Assigned worksite/date/task; employees see changes on sync; no sensitive details in notifications |
| F07 | Photos | Client-side compression, optional original, private storage, retryable uploads and accessible previews |
| F08 | Work orders | Assigned task, status, notes and completion evidence; signatures deferred pending consent/legal design |
| F09 | Export | Authorised tenant-scoped CSV with timezone, units, approvals and spreadsheet formula injection mitigation |
| F10 | Statutory registration | Feature-gated per jurisdiction and site; actual user action; accepted response required for confirmed status; fallback and reconciliation |
| F11 | Accessibility | Dutch/French/English translation keys, large touch targets, keyboard support, labels, contrast and no colour-only state |
| F12 | Privacy | Admin-configured retention with legal constraints; authorised export/deletion and audit controls |

## Employee interface
Home: today's site, prominent start/stop action, break action, registration state, pending sync indicator. Secondary cards: planning, hours, photos, work orders. Admin interface: attendance overview, exceptions, approvals, projects and settings. Use clear separation of internal timekeeping from statutory registration; avoid implying a single button always submits both.

## Out of scope initially
Continuous geolocation, facial recognition, employee surveillance, fully automated payroll calculations, native mobile app stores, invoicing, enterprise ERP, generic document editing and automated government attendance based solely on schedules.
