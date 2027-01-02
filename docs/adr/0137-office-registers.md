# ADR 0137 — One way to keep the office's lists, company papers and the office year

Status: accepted by the agent on 24 December 2026, for [BC67](../belgian-construction/bc67.md), which the project owner accepted that day ([D-e60bf3b6-1b4f-4ec1-a17a-555138526fc5](../decisions-details.md#d-e60bf3b6-1b4f-4ec1-a17a-555138526fc5)). Built locally with synthetic data; nothing is deployed. No legal validation.

## Context

BC67, BC72, BC73 and BC78 each ask for lists an administrator types, changes and removes: papers, yearly tasks, tools, things handed over, damage files and van loads. Written like the earlier registers, that is seven copies of the same rules for replays, versions, roles and audit.

## Decision: one register, described per list

- **`backend/src/domain/office-registers.ts` describes each list once**: its table, its fields with their bounds, the order, the most lines it holds and a rule across fields. One use case and one store read that description. Table and column names come from it only, never from a request.
- **The rules are the same for all.** Administrators only. The browser chooses the id, so a repeat answers with what is stored. A change names the version it was read at. Each change is written with its audit event, which holds kinds and days, never what was typed. Nothing blocks other work.
- **The pages share a form, a base class and a print button.** Each page still has its own list and words.
- A register that needs more than this gets code of its own, as the photos of a damage file have.

## Decision: company papers and the office year

- **A paper** (migration 0190) has a kind, a name, the other party, a number, its first and last day, the last day to give notice, where it is kept, to whom a copy went and when. The office types the days; Flie works out no term. A paper without an end is allowed.
- **A renewal is a new line** that names the paper it takes over from. The old one is then no longer reminded of. Closing a paper stops its reminder too.
- **The office year** lists four lines from Flie and the company's own. Flie gives its own lines no day and says that it does not know which of them the company owes: the texts read exempt some small employers, and the text on training plans is not saved. A tick says done or not needed, on which day and where the proof is. The company's own line may have a yearly day.
- **What asks for a look:** a notice or end day within 30 days or passed; an own yearly line within 30 days or passed and not ticked; a hire that ends within 7 days, an inspection within 30; an open damage file whose insurer waits within 14. The Overview shows counts with links.
- **The weekly e-mail is a company choice, off by default** (`officeMail`, [ADR 0045](0045-company-choices.md)). The nightly run sends it on the first night of a week that something asks for a look, once that week, through the permit reminders' mailer ([ADR 0052](0052-permit-reminders-by-email.md)) and within its nightly limit. It holds counts only. **It holds no link**, which departs from the ticket: the nightly run does not know the installation's public address. It says where to look instead. It costs the nightly run three database calls, so the run now reads the company and the photo policy once.

### Amendment, 24 December 2026: more dates in the weekly e-mail

The same e-mail now also counts three lists other tickets keep, by the days their pages use: dossier documents of active workers and subcontractors that ended or end within 30 days, 120 for a work permit (BC4); equipment whose latest report names a next inspection within 30 days or passed, only while the company keeps that register (BC37); and the company's own recognitions that ended, or provisional ones from a month before the last day to ask the extension (BC31). Still counts only, never a name. One more statement in the call that already reads the counts, so the nightly run makes no extra call.

For a company that has the e-mail on, a week may now bring one where it brought none before. Site permits and vehicle papers keep their own e-mails ([ADR 0052](0052-permit-reminders-by-email.md)). The open paperwork of [ADR 0171](0171-open-paperwork-reminders.md) is counted too. Not counted yet: dates of private-customer contracts (BC24) and trainings other than the diisocyanate training.

### Amendment, 25 December 2026: lines due early in January

Accepted by the agent. The company's own yearly line for next year now counts from 30 days before its day, also when that is still this year, on the Overview and in the weekly e-mail. The page of this year says how many lines of next year are due soon. No migration and no extra database call.

### Amendment, 25 December 2026: every copy sent of a paper

Accepted by the agent. A paper could hold one name and day of a copy, although an insurance certificate often goes to several clients and architects. **Each copy is now a line of its own** (migration 0268, `company_paper_copies`), another list described in the same register. The migration turns the one copy a paper held into its first line; the old columns stay for the previous Worker and are dropped in a later release.

After a renewal the new paper names **who had the one right before it and has no copy noted of the new one**, with a button that notes a copy sent today. Names are compared without capitals. Only the paper right before counts, so somebody who no longer needs it drops off at the next renewal. Flie sends nothing, does not say that anybody must get a copy, and counts none of this as a reminder. A copy's line goes with its paper.

### Amendment, 26 December 2026: the paper itself

Accepted by the agent. An administrator can add the paper to its line: a PDF or a photo, at most five files per paper and 5 MB each. Adding one is never asked for.

- **Encrypted and only downloaded.** Files are sealed with the installation's key as in [ADR 0188](0188-documents-of-a-project.md) and served as a download, because a policy or contract can name or be signed by someone. Without the key nothing can be added or opened, and the page says so; removing still works.
- **Administrators only.** The audit keeps that a file was added or removed, never its name.
- **A table of its own** (migration 0290, `company_paper_files`). In `attached_files`, the previous Worker's nightly run would take such a file for a leftover and delete it.
- **Removal.** A file goes when an administrator removes it. When the paper goes, by hand or under retention, the next nightly run deletes row and object. The files count in the storage budget.
- **A renewal starts without files**, because the new paper is another document.

### Amendment, 26 December 2026: a day for Flie's own yearly lines

Accepted by the agent. Flie's four lines had no day, so nothing reminded the office of them. **The company may now choose a day per line**, with the first year it counts for; from then on the line counts as the company's own lines do: from 30 days before, on the page, the Overview and in the weekly e-mail, until it is ticked. **Flie proposes no day** and still does not say which lines the company owes. Another list described in the same register (migration 0295, `office_line_days`), at most one day per line. Removing the day leaves the line. No extra database call at night.

### Amendment, 27 December 2026: installer notices and written requests in the weekly e-mail

Accepted by the agent. Two more lines of the Overview are counted, each only while the company has its choice on:

- installed devices nobody told the grid operator or energy agency about, on a list the Overview names (BC56, [ADR 0122](0122-installer-notices.md)): in Brussels at once, in Flanders once the month or quarter is over. The e-mail counts devices; the Overview shows them per list;
- written requests of workers still to answer (BC91, [ADR 0156](0156-worker-requests.md)). They are stored encrypted, so without the installation's key none is counted.

**Counts only**: no worker, customer, kind of request or address. **Certificates of sick workers are left out on purpose** (BC50, [ADR 0141](0141-sick-pay-list.md)): that someone was ill is health data, and in a small company even a number in a mailbox can point to a person. The Overview keeps showing them, and the text of the choice says so. No migration and no new choice, and the nightly run makes no extra call. Evidence: [EV-446c14eb-fab2-4c6a-ae98-18bee2ebe1e0](../evidence/ev-446c14eb-fab2-4c6a-ae98-18bee2ebe1e0.md).

### Amendment, 27 December 2026: work handed over in the weekly e-mail

Accepted by the agent. The Overview names what waits after handover; the weekly e-mail now counts it too, by the same days:

- contract guarantees and warranties that end within 60 days (BC65, [ADR 0129](0129-acceptance-dates.md));
- open complaints and repairs whose next step was due before today, while the company keeps them here (BC64, [ADR 0130](0130-after-sales.md)). The Overview also shows how many are open; the e-mail does not, because an open file with a step still to come asks for nothing;
- amounts held back to ask for or to chase, or whose guarantee ends within 60 days (BC68, [ADR 0131](0131-held-amounts.md));
- maintenance contracts with a renewal, a reminder or an unplanned visit within 45 days, while the maintenance register is on (BC76, [ADR 0132](0132-maintenance-contracts.md)). A contract can count twice: for its renewal and for its visit.

**Counts only**: no customer, project, amount or address. The rules for held amounts and contracts now stand on the server too (`handover-dates.ts`), and a test compares them with the browser's. The statement joins the batch that reads the others, so the nightly run makes no extra call. No migration and no new choice; the text of the choice names what is counted. Evidence: [EV-766cfee3-43bf-4cab-b30e-a771b744dbd7](../evidence/ev-766cfee3-43bf-4cab-b30e-a771b744dbd7.md).

### Amendment, 27 December 2026: the company's own collective agreements in the weekly e-mail

Accepted by the agent. The e-mail and the Overview now count the collective agreements a company added itself that end soon or just ended (BC30, [ADR 0074](0074-collective-agreement-sources.md)). **Counts only**, in the statement that reads the others. No migration and no new choice. Evidence: [EV-3f0a9c57-41de-4b86-8d1c-95e2b7c06a14](../evidence/ev-3f0a9c57-41de-4b86-8d1c-95e2b7c06a14.md).

### Amendment, 27 December 2026: prevention documents in the weekly e-mail

Accepted by the agent. The e-mail and the Overview now count the kinds of prevention document that end within 90 days without a next one, or that ended (BC37, [ADR 0084](0084-prevention-documents.md)). **Counts only**, read in the statement that reads the others, so the nightly run makes no extra call. No migration and no new choice. Evidence: [EV-6d1f3b88-90c2-4e7a-b5d4-2c8e71fa3069](../evidence/ev-6d1f3b88-90c2-4e7a-b5d4-2c8e71fa3069.md).

### Amendment, 27 December 2026: starters and toilets in the weekly e-mail

Accepted by the agent. The e-mail now also counts two lines the Overview already shows: dates of the categories agreement for a worker who may be starting out, from 90 days before to 30 days ahead (BC35, [ADR 0077](0077-wage-categories.md)), and sites where the plan of the coming 14 days asks for more toilets or urinals than its first planned day (BC80, [ADR 0149](0149-site-facilities.md)). **Counts only**: no worker, category or site. The nightly run has no browser, so both rules now stand on the server too (`office-dates.ts`), and a test compares them with the browser's. No migration and no new choice; the text of the choice names what is counted. Evidence: [EV-f08cac65-fa19-4f2e-9862-3ad5f9fd1676](../evidence/ev-f08cac65-fa19-4f2e-9862-3ad5f9fd1676.md).

### Amendment, 26 December 2026: money in the weekly e-mail

Accepted by the agent. The Overview already counted what waits about money; the weekly e-mail did not, so an office that rarely opens Flie missed it. The e-mail now also counts, by the same rules as the Overview: customer invoices past their due day, open and not disputed (BC66, only while payments are followed); supplier invoices open and due within a week or overdue (BC70); quotations whose day to ask again has come (BC69); claims to enter in a bankruptcy within 30 days or past (BC77, only while those files are kept); and approved receipts without a repayment recorded (BC14). Both places share one definition of each count.

**Counts only**: no customer, supplier, worker or amount. No new choice: whoever turned the e-mail on gets the extra lines, and a week may now bring an e-mail where it brought none before. The counts join the statement that already reads the others, so the nightly run makes no extra call. Maintenance to plan (BC57) is counted since 27 December 2026 ([ADR 0116](0116-maintenance-register.md)). Declarations a creditor asked (BC82) are counted since 27 December 2026 ([ADR 0158](0158-claims-on-a-payment.md)).

### Amendment, 30 December 2026: own buildings, pay days and the number of people

Accepted by the agent. The Overview and the weekly e-mail count three more things: days at the company's own buildings (BC100, BC120; [ADR 0230](0230-own-premises.md)), its own pay days (BC105; [ADR 0231](0231-own-pay-days.md)) and what may change near 20 or 50 people (BC115, only while that choice is on; [ADR 0232](0232-near-20-or-50-people.md)). **Counts only**, in the statement that reads the others. The page of the office year lists the days themselves. Evidence: [EV-5d0c9a47-3f1e-4b62-8a7d-c41e90b7f2d6](../evidence/ev-5d0c9a47-3f1e-4b62-8a7d-c41e90b7f2d6.md).

## Amendment, 30 December 2026: prevention, work rules and dust

The Overview and the weekly office e-mail count three more things, each a number only: the yearly notice about the company doctor when it is due and the company keeps the contacts (`doctorNotice`, [ADR 0235](0235-yearly-notice-company-doctor.md)); a change of the work rules in force without a copy sent, or a year since somebody looked at the text (`workRules`, [ADR 0236](0236-keeping-work-rules-up-to-date.md)); and a risk analysis of dust that is almost a year old (`dust`, [ADR 0238](0238-dust-instruction.md)). They join the statement that reads the other counts, so the nightly run makes no extra call.

## Retention

Under ended-record retention: a paper closed, ended or renewed before the cutoff, unless a damage file still names it; ticks of earlier years; the log of e-mails. A paper without an end stays until it is closed.

## Alternatives considered

A copy of the existing register code per list; a generic register an administrator designs, which would have no rules or words of its own; a calculated notice day, which depends on each contract.

## Consequences

For a specialist: which yearly lines a company of a given size owes. The Dutch and French texts need a native speaker's review.

## Amendment, 30 December 2026: energy declarations and temporary contracts

Accepted by the agent. Two more counts: energy declarations the company has to file soon ([ADR 0217](0217-energy-declaration-builder.md), BC101) and temporary contracts that ask for a look ([ADR 0240](0240-temporary-contracts.md), BC121). Evidence: [EV-729bdacf-1f38-4a99-8c32-a43ec11dbc3d](../evidence/ev-729bdacf-1f38-4a99-8c32-a43ec11dbc3d.md).

## Amendment, 30 December 2026: building holidays

Accepted by the agent. One more count while `leaveBalance` is on: building holidays whose six-week day is within two weeks ([ADR 0239](0239-closure-days-not-covered.md), BC109). Evidence: [EV-f08f8d81-7aa2-470e-bdd4-9bd1006e1052](../evidence/ev-f08f8d81-7aa2-470e-bdd4-9bd1006e1052.md).

## Amendment, 30 December 2026: the prevention service's visit

Accepted by the agent. One more count, 0 or 1: the external prevention service has to visit within 60 days, or no visit is recorded in time ([ADR 0234](0234-prevention-service-bill.md), BC107). Evidence: [EV-d7182cb6-d931-4d66-a21d-ec8d99478ba6](../evidence/ev-d7182cb6-d931-4d66-a21d-ec8d99478ba6.md).

## Amendment, 31 December 2026: long service

Accepted by the agent. One more count while `longService` is on: workers who reach 15, 25, 30 or 35 years of service within 30 days ([ADR 0241](0241-long-service.md), BC126). Never a name. Evidence: [EV-4783ef37-26b5-4b50-88d7-6f67f9724927](../evidence/ev-4783ef37-26b5-4b50-88d7-6f67f9724927.md).

## Amendment, 31 December 2026: asbestos roof premiums

Accepted by the agent. One more count: premiums for an asbestos roof with a last day within 60 days, or passed less than a month ago ([ADR 0218](0218-asbestos-roof-premium.md), BC111). Never a project. Evidence: [EV-3d004eb5-9a2a-45ca-b598-db52bd85903c](../evidence/ev-3d004eb5-9a2a-45ca-b598-db52bd85903c.md).

## Amendment, 31 December 2026: public works terms and a late authority

Accepted by the agent. Two more counts, by the rules of the Overview: public works contracts whose term ends within 30 days or has ended ([ADR 0222](0222-days-of-the-contract-term.md), BC97), and lines about an authority that pays late, stopped the works or ordered no start ([ADR 0221](0221-authority-late-on-public-works.md), BC117). Never a project. Evidence: [EV-3974effe-8681-449e-8db3-bd669701e102](../evidence/ev-3974effe-8681-449e-8db3-bd669701e102.md).

## Amendment, 31 December 2026: tachographs

Accepted by the agent. Two more counts: tachographs to download or have inspected and, while `driverCards` is on, drivers' cards to download or renew ([ADR 0248](0248-tachographs.md), BC119). Never a vehicle or a driver. Evidence: [EV-cf5dfef4-9d36-4e76-885f-fda02b8e33bc](../evidence/ev-cf5dfef4-9d36-4e76-885f-fda02b8e33bc.md).

## Amendment, 31 December 2026: site power

Accepted by the agent. One more count, while `sitePower` is on: site power that came late and can still be claimed for, or whose yearly check is near or past ([ADR 0247](0247-site-power.md), BC112). Never a site. Evidence: [EV-3c5c631d-da7c-4c14-a0cd-99a1cb77fdd7](../evidence/ev-3c5c631d-da7c-4c14-a0cd-99a1cb77fdd7.md).

## Amendment, 1 January 2027: extra days without an answer

Accepted by the agent. One more count: requests for extra days that a private customer has not answered for two weeks ([ADR 0222](0222-days-of-the-contract-term.md), BC97). Never a project. Evidence: [EV-0cd83ce1-cddc-4629-a604-fdfe8f414adc](../evidence/ev-0cd83ce1-cddc-4629-a604-fdfe8f414adc.md).

## Amendment, 2 January 2027: claims on a wage

Accepted by the agent. One more count, while `wageClaims` is on: claims on a worker's wage still to declare or to pass to the payroll office ([ADR 0250](0250-claims-on-a-wage.md), BC82). Never a worker. Evidence: [EV-f7f7b475-3b95-46b9-89a7-1e7fed32b193](../evidence/ev-f7f7b475-3b95-46b9-89a7-1e7fed32b193.md).
