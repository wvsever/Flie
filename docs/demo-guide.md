# Try Flie with the demo company

> **Planned hosted demo update (not live yet):** Google/Microsoft login (a work or school Microsoft account may need your organisation's approval; if it is refused, use Google or a code by email) followed by choosing an active fictional employee, supervisor or administrator. Switch personas from the application menu without signing in again. All reviewers share one synthetic company and nightly reset. Do not enter real company information. Until [DEMO-AUTH](implementation-plan.md#ticket-demo-auth) is implemented and deployed, the one-click instructions below describe the current hosted demo. Local development is unchanged.

A guided tour for construction companies evaluating Flie. It takes about 30 minutes and uses only the synthetic demo company; never enter real names, hours or photos.

## Open the demo

**On a hosted demo.** If someone gives you the address of a Flie demo, open it on your computer or phone and choose a person under **Try Flie**. A banner on every screen reminds you that the data is invented and shared with everyone who opens the demo, and that it is reset every night. Photos and invitations are turned off there, so the photo steps below only work on your own computer. The company is rebuilt every night with dates moved to the current week, so it is freshest early in the week.

**On your own computer.** Someone with Node.js 22 installs Flie once ([prerequisites](deployment.md#local-development)), then runs:

```sh
npm ci
npm run demo                          # Dutch; replaces any local demo data
npm run build -w frontend && npm run demo:data -- --reset --language fr && npm run dev -w backend   # French
```

Open http://localhost:8787 and choose a person on the sign-in page; the command prints each one's role and sites. This sign-in works only on that computer, so show it to others by screen sharing. Dates are relative to the day you run the command; on a weekday between 06:30 and 21:00, crews are clocked in. Run it again to start over. A public demo first shows three employees, one supervisor and the administrator, in the order the command prints them; **Show all / Alle personen tonen / Afficher les personnes** lists everyone.

The people below are those of the Dutch demo company; the French one has other names, and the command prints them. To see the phone layout in a desktop browser, use the browser's device toolbar (F12, then the phone icon).

Labels below are given as English / Nederlands / Français. Change the language in the menu under your initials.

## As a worker

Today, offline use, work orders, trips, time off, receipts and deliveries: [open the steps](demo-guide/worker.md).

## As a site supervisor

Reviewing hours, corrections, site work and obligations: [open the steps](demo-guide/supervisor.md).

## As the administrator

Planning, payroll, people, sites, dossiers, invoices and settings: [open the steps](demo-guide/administrator.md).

## Known limits of the demo

- Sign-in is the demo list. A real installation signs in through the company's own identity provider.
- Photos are drawn by the generator, not taken on a site, and only the local demo has them.
- A hosted demo is shared: other visitors may change the same records until the nightly reset.
- A reviewer cannot yet change the time or site of an entry from an earlier day ([T4](implementation-plan.md#ticket-t4)).
- A customer's own view needs an invitation and a sign-in provider, so the demo shows only the office's side of customer visits.
- No official attendance registration is sent. Flie records internal working time only.

## Feedback

Send your answers in the public [demo feedback form](https://github.com/wvsever/Flie/issues/new?template=demo-feedback.yml), or to whoever showed you Flie. Never include real names, hours, customer data or photos; screenshots of the demo contain only synthetic data.

- Could your workers start, pause and stop in a few seconds with gloves on, without help?
- Does the weekly hand-in and approval match how you check hours today? Who approves at your company?
- Is the CSV enough for your payroll or accountant? Which columns or format are missing?
- Are work orders with photos and acceptance useful on your sites? What is missing?
- Is the plan detailed enough? Do you plan per day, per week or per job?
- Which language does each of your crews need?
- What would stop you from using Flie on a real site?
