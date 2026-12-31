# ADR 0116 — Boilers and cooling in service, as a company choice

Status: accepted by the agent on 24 December 2026, for [BC57](../belgian-construction/bc57.md), which the project owner accepted that day, after-sales service included ([D-95f0c843-acdb-4f1d-833b-f4830b14a1e8](../decisions-details.md#d-95f0c843-acdb-4f1d-833b-f4830b14a1e8)). Off by default follows the owner's rule for new records about people. Register entry: [D-1bfbf80b-1dd2-4dd8-970f-b28f698dc017](../decisions-details.md#d-1bfbf80b-1dd2-4dd8-970f-b28f698dc017). Built locally with synthetic data; nothing is deployed. No legal validation.

## Context

A heating or cooling firm must know which customer's appliance is due, leave the right papers after a visit and report some visits in time. The saved texts give intervals for Flemish central boilers and for leak checks on refrigerants. The boiler rules of Brussels and Wallonia are not among them.

## Decision

- **A company choice, off by default** (`maintenance_register`, migration 0163), under **Settings → Company choices** ([ADR 0045](0045-company-choices.md)). While it is off the server lists, adds and changes nothing and no screen shows the register. Switching it off deletes nothing.
- **An appliance** stands at an existing site, so the customer's address is not kept twice. It holds what the plate says. Only a name and a site are asked for; a fact nobody typed is null and shown as not known.
- **A visit** is one act on one day: a boiler's first inspection, full or partial service; for a refrigerant its installation, leak check, leak repair, what was added or recovered, and taking out of service. It names the technician from the workers in Flie, their certificate number and where the certificate is kept. **Flie keeps a reference, never a copy** (changed by the amendment of 26 December 2026), as for other documents ([ADR 0031](0031-subcontractor-dossier.md)). This departs from the ticket, which said that the certificate is attached.
- **Dates are worked out in the browser, as advice.** Flemish boilers (decision of 8 December 2006, art. 8, 4°): yearly for solid fuel and for liquid fuel from 20 kW, every two years for gas from 20 kW, at most three months more. A service within those three months does not move the next day. Without a full service Flie counts from the first inspection and says so. Below 20 kW the table names no interval for gas or liquid fuel.
- **The Flemish report** (art. 15, § 7): thirty days after a first inspection or full service, for visits from 1 July 2024, until the office notes the day it reported. Flie sends nothing.
- **Leak checks** (Regulation (EU) 2024/573, arts. 4 and 5): 12, 6 or 3 months by CO2 equivalent for HFCs or by weight for HFOs, doubled with leak detection, with the exceptions for sealed equipment, and a recheck within a month of a repair. For a blend Flie compares both measures and says *unknown* when they differ. A missing fact gives *unknown*, never "no check needed".
- **Any other region, or none recorded:** "Flie does not hold a rule", and no boiler date.
- **One tap makes a work order** at the site on the next day, or on a day the office picks.
- **The owner's copy** (VLAREL, art. 53/7) prints what is recorded and marks what is not. It says that the relative leak loss is not worked out.
- **Administrators only.** Nothing is blocked. The audit names the kind and days, never what was typed.
- **Retention:** an appliance that ended goes with ended records, with its visits, once the cutoff has passed and no earlier than five years after its end and its last visit. For one still in service, visits older than both go once two newer ones of the same kind exist. The technician's visits are in their data export; on erasure the visit stays without the person and their number, because the refrigerant record must be kept.

## Alternatives considered

A customer address of its own, which would duplicate sites; an official certificate, which only a recognised technician can issue; a leak-loss percentage, whose formula needs a specialist.

## Consequences

A worker who did a visit is kept while the visit is, like a worker with other kept records. A letter to the customer was added on 31 December 2026, see the amendment below. Not built: the relative leak loss, and the Brussels and Walloon boiler rules. For a specialist: who the operator of a private home's heat pump is, how VLAREL, which still cites Regulation (EU) 517/2014, reads beside 2024/573, and the keeping period. The Dutch and French texts need a native speaker's review.

*24 December 2026:* the technician's page is a company choice of its own ([ADR 0176](0176-technicians-job-page.md)). An order made from an appliance is linked to it.

## Amendment, 24 December 2026: leak loss and Brussels boilers

Accepted by the agent for [BC57](../belgian-construction/bc57.md). No migration. AI review, no lawyer.

- **The formula needed no specialist: it is in the saved text.** VLAREM II, art. 1.1.2: "L = (B/N) x 100%", all top-ups of a calendar year over the nominal charge. The guide of Brussels Environment of 6 March 2025 has the same one, per circuit. Flie shows it for Flanders and Brussels and prints it on the owner's copy after a top-up.
- **A missing quantity gives "at least", a missing charge gives no percentage.** Only top-ups recorded in Flie count.
- **The limits** (VLAREM II, art. 5.16.3.3, §§ 5 and 6, through art. 6.8.1.2): above 5% in a year, above 10% in two years in a row, and in Flanders above 100% with more than 30 kg. When the kind of gas, its CO2 equivalent or the seal leaves open whether the limit applies, Flie says so. Every pair of years counts, not only the latest, because the twelve months can still be running.
- **Brussels boilers** (decree of 21 June 2018, arts. 2.2.1, 2.2.2, 2.1.1 and 4.2.1, version of November 2024): every two years for gas and every year for other fuels, whatever the power, with no extra months, counted from the last periodic check or else from the acceptance check. The certificate goes to Brussels Environment within thirty days, for visits from 1 December 2024, the first month after the version that was read. A full service stands for the periodic check, and the page says when to record it that way.
- **The owner's copy** of an installation now also holds the nominal charge and its CO2 equivalent (VLAREL, art. 53/7, 2°, a).
- **Wallonia stays unknown,** for boilers and for cooling: its texts could not be read.

Evidence: [EV-7b0e2c41-5d3f-4a86-9c1e-28f6d7a4b935](../evidence/ev-7b0e2c41-5d3f-4a86-9c1e-28f6d7a4b935.md).

## Amendment, 25 December 2026: maintenance on the Overview

While `maintenanceRegister` is on and holds appliances, the Overview says how many jobs have a last day within 30 days or passed, and the first of those days. The server returns only the number of appliances; the browser then reads the register and the sites and works the days out with the same rules as the Maintenance page. Appliances whose next day is unknown are left out of the line; the page lists them. The thirty days are a choice, not a legal period. The server doesn't know the regional rules here; for the weekly e-mail it does since the amendment of 27 December 2026.

### Amendment, 26 December 2026: the certificate itself

Accepted by the agent. The accepted ticket says that the certificate is attached after a visit; the first slice kept only a reference. An administrator can now add it to its visit: a PDF or a photo, at most five files per visit and 5 MB each. Adding one is never asked for, and Flie neither reads nor judges it.

- **The same files as a company paper's** ([ADR 0137](0137-office-registers.md)): sealed with the installation's key, served as a download, counted in the storage budget, for administrators only. Without the key nothing can be added or opened; removing still works. A table of its own (migration 0292, `appliance_visit_files`).
- **While the company does not follow maintenance**, files are neither listed, opened nor added. They can still be removed.
- **Removal.** A file goes when an administrator removes it. When its visit or appliance goes, by hand or under retention, the next nightly run deletes row and object. The audit keeps that a file was added or removed, on the appliance, never its name.
- **Erasure.** A certificate names the technician and the customer. Erasing either leaves the file, because the company may have to keep the certificate; an administrator removes it by hand when it need not be kept. For how long it must be kept is not settled here.
- **The technician** still adds no file from the job page ([ADR 0176](0176-technicians-job-page.md)).

### Amendment, 27 December 2026: in the weekly office e-mail

Accepted by the agent. The Overview helps only somebody who opens Flie, and a customer's service or a report to the region can pass unseen. The weekly office e-mail ([ADR 0137](0137-office-registers.md)), where the company turned it on, now also counts the jobs the Overview counts: a service, a leak check, a check after a repair or a report whose last day falls within 30 days or passed, while `maintenanceRegister` is on.

- **A second copy of the rules.** The nightly run has no browser, so the rules that decide a last day now also stand on the server (`maintenance-dates.ts`), as those for tenders and fines do ([ADR 0171](0171-open-paperwork-reminders.md)). A test compares the two over every region, fuel, refrigerant list and threshold, so a rule changed on one side only fails there. The pages keep working from the browser's rules.
- **A number only:** no appliance, address, customer or technician, and none of these is read for it.
- **Unknown stays out.** An appliance whose next day is unknown, as everywhere in Wallonia, is not counted; the Maintenance page lists it.
- No migration and no new choice. Nothing is sent to the customer.

Evidence: [EV-15cb22e0-2c75-4237-966d-6ebde9891dbe](../evidence/ev-15cb22e0-2c75-4237-966d-6ebde9891dbe.md).

## Amendment, 31 December 2026: a letter to the customer that service is due

Accepted by the agent within [BC57](../belgian-construction/bc57.md). The e-mail is an amendment of [ADR 0190](0190-letters-by-email.md).

- **On the appliance's page** the office opens a letter that names the appliance, its address and the day the next service, leak check or check after a repair falls. It can propose a day, or ask which day suits.
- **Without a day Flie can work out** the letter names none and asks to agree one. It never says that an appliance is safe or in order.
- **To print, or by e-mail** while the company sends letters by e-mail. An administrator presses send for one letter; nothing goes out by itself.
- **It plans nothing**: the work order is still made with its own button. Flie keeps an e-mailed letter, not a printed one.
- **Not for an appliance out of service**, nor on an archived site.

The page asks to write only to customers who asked the company to look after the appliance. Whether such a reminder counts as advertising by e-mail (Economic Law Code, book XII) was not read.

Evidence: [EV-45632a80-1fd6-47ff-9dbf-48b3c71f9605](../evidence/ev-45632a80-1fd6-47ff-9dbf-48b3c71f9605.md).
