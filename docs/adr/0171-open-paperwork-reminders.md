# ADR 0171 — Reminders for paperwork that is still open

Status: accepted by the agent on 24 December 2026, for parts the project owner accepted with [BC52](../belgian-construction/bc52.md), [BC56](../belgian-construction/bc56.md), [BC63](../belgian-construction/bc63.md) and [BC86](../belgian-construction/bc86.md). The details here were not put to the owner one by one. Built locally with synthetic data; nothing is deployed. No migration, no new record and no new legal reading.

## Context

Flie already knew which waste removals have no receipt, which privacy request is open and which term has passed, but said so only on the page of each. Somebody had to open the right page on the right day.

## Decision

- **The Overview lists them for administrators**, below the lines about money, in the same read (`GET /office-reminders`):
  - **Waste removals without a receipt recorded**, per site with a link: five sites by name, the others as a number. A line counts from the 7th day after the removal, because a receipt often comes later, until a year after it, so that a lost receipt does not ask for ever. The site's own list keeps showing it. Both numbers are the agent's choice.
  - **Privacy requests**: the first last day to answer among the open ones. **Data incidents** without a decision about the authority: the first 72-hour moment. The days are worked out in the browser, as on the log's page ([ADR 0119](0119-privacy-papers.md)).
  - **Settings changed since the draft privacy papers**, by the comparison the page makes. Without a kept draft there is nothing to compare and no reminder.
  - **Terms given to a subcontractor or supplier that passed**: the notice was sent, the file is open and the last day is over ([ADR 0146](0146-shortcomings.md)).
- **The weekly office e-mail counts the same four** ([ADR 0137](0137-office-registers.md)), so they can also be the reason it is sent. Numbers only: no site, person or company.
- **A company choice that is off gives no reminder**: `wasteRegister` and `privacyLog`. The records stay.
- **The nightly run makes no extra database call.** The two statements join the batch that already reads the e-mail's counts; the settings come from what the run has read.
- **The ready-to-start check notes the network operator** ([BC56](../belgian-construction/bc56.md)): for an order planned that day in Brussels with solar panels, a battery, a heat pump or a charging point, while no day is typed in **Sent on**. Solar panels and batteries: before the placing. The others: before going into service, with the thirty days after that the same article names. This is the reading of [ADR 0122](0122-installer-notices.md), and the check picks no moment either. On a Belgian site without a region it says that it does not know. An open question, never a gap or a block. Administrators only, while `installerNotices` is on, because supervisors do not see the equipment.

## Consequences

- A supervisor gets none of these reminders, though they can record a receipt.
- The weekly e-mail can come too late for a 72-hour moment. It promises nothing about that; the Overview shows the moment.
- Equipment nobody recorded before the work gives no note.
- Not built: a note for Flanders, where the lists follow the installation; and a note for Wallonia, where no duty of the installer was found.
- The Dutch and French texts need a native speaker's review.

## Alternatives considered

- **An e-mail per item, or a daily one.** Rejected: more post for the same office, and the nightly run is near its limit of calls.
- **A choice per reminder.** Rejected: each belongs to a feature the company already switched on, and the e-mail has its own choice.
- **Naming the party whose term passed on the Overview.** Rejected: the count and a link are enough, and the party can be one person.

## Amendment, 24 December 2026: safety, tenders, vehicle fines and inspections

Accepted by the agent, for parts the project owner accepted with [BC49](../belgian-construction/bc49.md), [BC58](../belgian-construction/bc58.md), [BC60](../belgian-construction/bc60.md) and [BC92](../belgian-construction/bc92.md). No migration, no new record and no new legal reading.

- **The Overview gets two counts for administrators**, each with a link: hazardous products in use on an active site without a safety data sheet, or without an answer about diisocyanates; and active workers whose last diisocyanate training ends within 30 days or has ended. The 30 days are the dossier's. A product stops counting once the work order it was linked to is accepted. A training stops when a later one is recorded or the office withdraws it. Tenders, letters about fines and visits already had their lines there.
- **The weekly e-mail counts five things more:** those two; the dates of public tenders and the letters about vehicle fines, as many as the Overview has lines; and the open inspection visits with a last day within 30 days or passed. Numbers only. Letters and visits count only while their company choice is on.
- **The rules for tenders and letters now stand twice.** The browser works them out for the pages, and the nightly run has no browser. The server holds only what decides whether there is a line (`office-dates.ts`), and a test compares the two over every procedure, amount limit and kind of letter, so a change on one side alone fails.
- **Visits are opened in memory with the installation's key** ([ADR 0159](0159-inspection-visits.md)), only for the count and only when this week's e-mail was not sent yet. Without the key, or with another one, they are not counted and the e-mail goes on.
- **No extra database call:** the three reads join the same batch.

An e-mail a week can come too late for a tender's date or a letter with fifteen days; the Overview shows them at once. A reminder for supervisors followed on 26 December, and other safety qualifications on 25 December; see below.

## Amendment, 24 December 2026: contracts with private customers

Accepted by the agent within [BC24](../belgian-construction/bc24.md); no migration. Evidence: [EV-64fcc592-eda5-4c85-a63d-18672c0e1c0a](../evidence/ev-64fcc592-eda5-4c85-a63d-18672c0e1c0a.md). The Overview and the weekly e-mail also count dates of contracts with private customers: a Breyne guarantee whose proof was not given, a release that was asked for, during 15 days after the request, and a repayment, during 14 days after a withdrawal. Only the number is given, without a customer's name, and the link opens **Quotations**.

## Amendment, 24 December 2026: empty columns of the Flemish waste register

Accepted by the agent, for a part the project owner accepted with [BC52](../belgian-construction/bc52.md). No migration, no new record and no new legal reading.

- **What counts:** a removal on a site in Flanders with an empty column of the register, by the same columns the site's own list points at. It counts from the first day of the next month, because the register is completed at least monthly (VLAREMA, art. 7.2.1.1), until a year after the removal. What the company drove away itself has no collector to fill in.
- **Where:** the Overview names five sites, each with a link, and counts the others; the weekly e-mail holds the number. Only while `wasteRegister` is on, and for administrators.
- **Not elsewhere:** a site in Brussels or Wallonia, or without a region recorded, gives no reminder.
- **It says that columns are empty,** never that the company had to keep a register or that a register is complete.
- **No extra database call:** the count joins the statement that already reads the open paperwork. A test compares it with the browser's `emptyFields`, column by column.

## Amendment, 24 December 2026: own asbestos removal

While `asbestosCheck` and `asbestosRemoval` are on ([ADR 0198](0198-own-asbestos-removal-and-coordinator-file.md)), the Overview names up to five work orders with an open notice, each with its last day, from two weeks before that day. It also counts active workers whose last asbestos training ends within 30 days or has ended. The weekly mail holds one number for both, never a title.

## Amendment, 25 December 2026: other safety qualifications

Accepted by the agent. No migration, no new record and no new legal reading.

- **What counts:** every other safety qualification or exemption with a last day, such as a forklift or first-aid certificate, of an active worker: from 30 days before that day until 90 days after it. One per worker and kind; for "other" one per name. A later one of the same kind, or a withdrawal, ends it.
- **Why it stops after 90 days:** a company may choose not to renew, for example when someone no longer drives a forklift. The dossier still shows that the certificate has ended. The diisocyanate and asbestos trainings keep their own lines, without that limit.
- **Where:** a number with a link to the dossier on the Overview, for administrators, and a number in the weekly e-mail.
- **Flie does not say that a renewal is required.** It repeats the last day the office typed.
- **No extra database call:** the count joins the statement that already reads the open paperwork.

## Amendment, 25 December 2026: pollution and invoices that did not go out

Accepted by the agent, for the reminders that [ADR 0150](0150-pollution-log.md) and [ADR 0184](0184-handing-invoices-to-a-peppol-provider.md) left open. No migration, no new record and no new legal reading.

- **Pollution we caused** ([BC84](../belgian-construction/bc84.md)), while that log is on: each event of the last 90 days in Belgium without a notice to the authority, or in Wallonia to the authority, client or operator. The line names the site and day and says to report at once; the site's page says whom to tell. Pollution that was found is not counted: who reports it is often not the contractor.
- **Invoices over Peppol** ([BC38](../belgian-construction/bc38.md)): how many had their last sending refused, or have no answer from the provider, in the last 30 days. After that the office has dealt with them another way. An installation without a provider has none.
- **Where:** the Overview, for administrators, and a number in the weekly e-mail. The e-mail never names a site.
- **No extra database call:** both join the statement that already reads the open paperwork.

## Amendment, 25 December 2026: risk assessments to look at again

The review day the company itself set for a site's risk assessment ([ADR 0089](0089-site-safety-records.md)) joins the Overview and the weekly e-mail, for active sites only. It joins the statement that already reads the open paperwork, so there is no extra database call.

## Amendment, 26 December 2026: supervisors, receipts to pay back and starters

Accepted by the agent. No migration, no new record and no new legal reading. Evidence: [EV-a9bacc4c-06d9-4414-9f13-435f20acf79e](../evidence/ev-a9bacc4c-06d9-4414-9f13-435f20acf79e.md).

- **For supervisors** (`GET /site-reminders`), on the Overview and only for the sites they lead today: waste removals without a receipt, empty columns of the Flemish register, and pollution we caused without a notice noted. A supervisor can complete all three on the site's own pages. The rules are the office's: the same SQL with the sites narrowed. The rest of this page stays with the office. This replaces "a supervisor gets none of these reminders" above.
- **Receipts to pay back** ([ADR 0037](0037-expense-receipts.md)), for administrators: the number of approved receipts with nothing recorded about a repayment.
- **Dates for a worker who is starting out** ([ADR 0077](0077-wage-categories.md)), for administrators: from 30 days before a date of the categories agreement until 90 days after it. The line keeps "if they are starting out", names nobody and suggests no category. The browser works out the dates, and reads the categories only when a worker's first one is I or I A and at most 28 months old.
- **Not in the weekly e-mail.** The nightly run is unchanged.

### Amendment, 27 December 2026: late snags

Accepted by the agent. The Overview of the office and of a site's supervisor, and the weekly office e-mail, also name open snags whose last day has passed (BC19, [ADR 0040](0040-snag-list.md)). They follow no company choice, so a supervisor's list is now read whatever the company chose about waste and pollution. Evidence: [EV-8b5e21d4-7c3a-4f96-a0e8-61d9f24c7b35](../evidence/ev-8b5e21d4-7c3a-4f96-a0e8-61d9f24c7b35.md).

## Amendment, 29 December 2026: processors without an agreement noted

Accepted by the agent within [BC63](../belgian-construction/bc63.md). One more count on the Overview and in the weekly e-mail; the rule and its limits are in [ADR 0119](0119-privacy-papers.md#amendment-a-reminder-for-a-missing-agreement-29-december-2026).
