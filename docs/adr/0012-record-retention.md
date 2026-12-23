# ADR 0012 — Retention of sessions, invitations, time records, plans, work orders and audit events

Status: accepted for ticket REL1, 30 November 2026. Register entry: [D-27d842b8-b18c-4090-aac9-0ab7a061316e](../decisions-details.md#d-27d842b8-b18c-4090-aac9-0ab7a061316e).

## Context

Flie kept every session, invitation and time record forever. Expired sessions and spent invitations serve no purpose. Time records are personal data that a company must keep for a period its own law sets, and then should delete. The project cannot know that period for every company ([D-617450fd-c57e-4347-8a6c-b8f609c3e3a5](../decisions-details.md#d-617450fd-c57e-4347-8a6c-b8f609c3e3a5)), and a wrong default would either delete records a company must keep or keep records it should not.

## Decision

- **Sessions and invitations.** The daily scheduled run (cron `17 3 * * *`) deletes expired or revoked sessions and expired sign-in flows. It deletes invitations 30 days after they were accepted, revoked or expired, so an administrator still sees recent ones. The audit trail keeps who invited whom.
- **Time records: no default.** A single-row `retention_policy` holds `time_record_years`, from 1 to 30, or null. While it is null, which is the state of every new installation, nothing is deleted. An administrator sets it under **Settings → Time records** (since the amendment below, **Settings → Record retention**), and each change is audited.
- **What is deleted.** The run deletes only whole weeks that ended more than the period ago, and only weeks whose timesheet is approved. Together with each week it deletes:
  - its events, site links and reviewers' adjustments;
  - its timesheet and every approval of it;
  - the audit events about those records.
- **Stops and boundaries.** A week that is not approved stops deletion for that worker at that week, so nothing after it goes either, and the run reports the worker as blocked. Sessions are deleted whole: a shift that starts before the boundary and ends after it keeps its whole week. The rules are a pure domain function with unit tests.
- **Bounded runs.** A run looks at most at 4 workers, chosen at random among those with old records, and reads at most 200 old events. This keeps each run under the 5,000-row guard and the per-invocation D1 query limit. A backlog drains over several nights. Each run with a period set writes one `retention.sweep` audit event with counts only.

## Amendment: plans, accepted work orders and audit events (30 November 2026)

- **Three more periods, no defaults.** `retention_policy` also holds `plan_years`, `work_order_years` and `audit_years`, each from 1 to 30 or null. While one is null, nothing of that kind is deleted. An administrator sets them under **Settings → Record retention**; a change to any of them is audited with all four values.
- **Boundary.** A record goes once its whole period has passed: the cutoff is the same calendar day that many years ago in the company time zone, and a record dated on the cutoff day is kept.
- **Plans.** Shifts and absences dated before the cutoff, with their audit events. Schedule revisions published before it, except the newest two, which workers' plans and "what changed" are read from. A future or current shift can never be before a cutoff at least a year back.
- **Work orders.** Only accepted work orders, whose last change was before the cutoff, with their photos and R2 objects, history and audit events. An order that is not accepted is never deleted. Objects are deleted first, so a failed run leaves the rows to try again. Material booked on an order ([ADR 0026](0026-materials-ledger.md)) goes first, at most 12 rows a night with their audit events, reversals before what they reverse; the order is deleted on a later night, once nothing is booked on it. A night that deletes material counts as one that deleted work orders, so ended records wait for a quieter night. Customer signatures ([ADR 0027](0027-customer-signatures.md)), one per completed version, are deleted with their order.
- **Audit events.** Sign-ins (`session.created`) and the sweeps' own records once older than the period. Other events older than the period go only when the record they describe no longer exists, looked up by primary key for users, invitations, employers, workers, engagements, projects, sites, assignments, shifts, absences, schedule revisions, work orders and time events. Events about time records and timesheets follow time-record retention. Company, policy and person events (exports and erasures) are kept: they explain the installation's current state.
- **Bounded runs.** Each run deletes at most 100 shifts, absences and revisions of each, 8 work orders and 150 sign-ins, and looks at 200 other old audit events after a cursor stored in `retention_policy`, so a full pass over old events takes several nights and then starts again. A night that deleted time records skips these sweeps, so one run never does both at full size; a worker blocked by an unapproved week deletes nothing and holds nothing up. Each run with any of the three periods set writes one `retention.records-sweep` audit event with counts only.
- **Photo sweep.** The capacity run found the existing photo sweep making one D1 call per expired photo (77 calls in one nightly run with 50 old photos). It now deletes each batch of up to 100 photo records in one call, and at most 200 per run.

## Consequences

The capacity workload measured at most 2,654 rows read and 17 D1 calls per nightly run. Deleting 500 expired worker-weeks (5,000 events) took 26 nights. A company that turns retention on with a long backlog will see it disappear over weeks, not at once; that is acceptable because nothing depends on old records being gone by a date. An approved week stays exportable until it is deleted, and after that it is gone from Flie: a company that must keep payroll figures longer keeps its exported CSVs.

With every period set to one year, the capacity workload measured at most 4,684 rows read and 19 D1 calls in one nightly run. Deleting 500 expired worker-weeks took 26 nights. Then 6,000 shifts with their audit events, 300 accepted work orders and 5,000 old sign-ins took 65 more nights, the shifts being the slowest, while 2,000 old events about kept worker records stayed. Erasure of one person is [ADR 0013](0013-erasure.md). Retention for ended engagements and assignments, archived sites and projects, and former workers is the [amendment below](#amendment-ended-and-archived-records-30-november-2026).

## Amendment: ended and archived records (30 November 2026)

- **A fifth period, no default.** `retention_policy.ended_record_years` (migration `0018`), from 1 to 30 or null, set under **Settings → Record retention**. While it is null, nothing of this kind is deleted.
- **What it covers.** Engagements and assignments whose end date is before the cutoff; worksites and projects archived before it (their last change, since archiving is a change); and workers without a login who were deactivated before it. A record that has not ended, a site or project still active, and a worker with a login are never deleted by this sweep.
- **Only when nothing kept needs it.** An engagement or assignment goes only when the worker, and for an assignment also the site, has no time event, adjustment, timesheet, approval, shift, absence or work order dated before the cutoff: those are the records it could still explain. A worker goes only when nothing at all refers to them any more, a site only when nothing refers to it and neither of the newest two published schedules names it, and a project only when it has no sites. So these records go after the time, plan and work-order sweeps have removed what referred to them.
- **Order and bounds.** One batch per run, deleting at most 10 of each kind in this order: assignments, engagements, workers, sites, projects, so a run can free a worker or site and delete it at once. It runs only on a night when plans and work orders deleted nothing, so one run never does everything at full size. Migration `0018` adds indexes so each check is an index lookup. Counts go into the `retention.records-sweep` audit event; no identifiers.
- **Erasure.** A deleted worker's name goes with the row. No approval snapshot is left, because time retention removed the worker's weeks first, and audit events hold identifiers, not names, so there is nothing to rename as [ADR 0013](0013-erasure.md) does. Audit events about deleted records go under the audit period.

With every period set to one year and 60 former workers at 20 closed sites of 5 closed projects added, the capacity workload deleted all of them within the run's nightly loop. The busiest night read 4,924 rows with 19 D1 calls. The 240 rows more than before come from the time sweep's worker check, about four rows per worker record each night, not from this sweep, and they fall once former workers are deleted.

**Follow-up, the same day.** Two consequences of this amendment were fixed. The time sweep's worker check now looks at a window of at most 50 workers a night, 25 from a random identifier and 25 from the start, so its cost no longer grows with every worker record, including former members with a login, whom this sweep never deletes; a crew up to 50 is still looked at whole every night. The same workload's busiest night then read 4,572 rows instead of 4,924, with 19 D1 calls. And because this sweep can delete an erased worker, erasure labels now take their number from a counter that never goes back (migration `0019`, [ADR 0013](0013-erasure.md)).

**Customers and visits (BC18, accepted 3 December 2026).** The same period also covers customers deactivated before the cutoff, deleted with their sessions, invitations, project access and "I can't be there" notes; access rows that ended before the cutoff or name a project archived before it; and customer visits dated before the cutoff on a site or project archived before it, with their history and notes, before their site and project. A project goes only once no visit or access row names it. No new setting is added. See [ADR 0029, "Ending access, export and erasure"](0029-customer-access.md).

## Amendment: site permits (3 December 2026)

Accepted by the project owner on 3 December 2026 with [ADR 0036](0036-site-permits.md) for BC16's first slice. The ended-record period also covers the permits a municipality or road authority issued for a site: a permit whose last day is before the cutoff day is deleted in the same nightly batch, before the sites, at most 10 a night and counted as `sitePermits` in the `retention.records-sweep` audit event. A permit still in its period keeps its site, and an archived site goes once no permit is left. Audit events about a permit go under the audit period once the permit no longer exists. No new setting is added, and nothing about a person is held, so erasure ([ADR 0013](0013-erasure.md)) needs no change.

## Amendment: vehicle papers (6 December 2026)

Accepted by the agent on 6 December 2026 with [ADR 0049](0049-vehicle-papers.md) for BC45's first slice. The ended-record period also covers a vehicle's papers: a paper whose last day is before the cutoff day is deleted in the same nightly batch, with the same per-night limit as site permits and not counted separately. All papers of an archived vehicle that the sweep is about to delete go just before it, so a paper never keeps a vehicle. Audit events about a paper go under the audit period once the paper no longer exists. No new setting, and nothing about a person is held, so erasure ([ADR 0013](0013-erasure.md)) needs no change.

## Amendment: lending notes (6 December 2026)

Accepted by the project owner on 6 December 2026 under [D-a7dc4e58-4870-44b3-b4a6-34c460e02b19](../decisions-details.md#d-a7dc4e58-4870-44b3-b4a6-34c460e02b19), with the [ADR 0047 amendment](0047-another-companys-crew.md#amendment-lending-notes-6-december-2026) for BC26. A lending note links a worker to the company they were lent to, so it always has a period: the nightly records sweep deletes a note whose last day is before the ended-record cutoff day or, while that period is not set, before the same day five years back. Five years is the agent's choice, not a legal period: as long as the individual account is kept ([social documents](../legal-sources.md#social-documents-and-work-rules)), so the note outlives the payroll it explains. At most 100 a night, oldest first, with their audit events, counted as `lendingNotes` in the `retention.records-sweep` audit event; like withholding checks, it runs on a night with no period set and records the event then only when it deleted a note. When the ended-record batch deletes a former worker without a login, their notes lose the link to the worker first and keep the company facts until their own period ends. No new setting. Erasure ([ADR 0013](0013-erasure.md)) removes the link and keeps the note.

## Amendment: payments to counterparties (23 December 2026)

Accepted by the owner with the [ADR 0053 amendment](0053-advice-before-a-payment.md#as-built-23-december-2026). The records sweep deletes payments recorded by hand after `company_choices.payment_years` (1 to 30, 7 without a saved choice), counted to the end of a year, at most 50 a night with all their entries and audit events, before it looks at withholding checks. A check a payment names is kept until that payment is gone.

## Amendment: withholding checks (6 December 2026)

Built locally with synthetic data under [ADR 0045](0045-company-choices.md#implementation-note-withholding-checks-deleted-after-the-chosen-years-6-december-2026). The records sweep also deletes counterparty withholding checks ([ADR 0041](0041-counterparty-withholding-checks.md)) once the years chosen on **Settings → Company choices** have passed (1 to 30, 7 without a saved choice), not under **Record retention**. These years are counted to the end of a year, as the seven-year documents below are: a check is kept until 31 December of the year that many years after the company day it was consulted. At most 100 a night, oldest first, with their audit events, counted as `withholdingChecks` in the `retention.records-sweep` audit event with `years.withholdingCheckYears`. The latest check of a company is kept while it names a project that is still active. Because these years always have a value, the sweep runs on an installation with no period set here, and records its audit event on such a night only when it deleted a check. Migration `0072` adds an index on the consultation time.

## Amendment: a site coordinator's link to a person (6 December 2026)

Accepted by the project owner on 6 December 2026 under [D-a7dc4e58-4870-44b3-b4a6-34c460e02b19](../decisions-details.md#d-a7dc4e58-4870-44b3-b4a6-34c460e02b19), with the [ADR 0046 amendment](0046-site-coordination.md#amendment-the-coordinator-as-a-person-already-in-flie-6-december-2026) for BC23. A site's coordinator may point at a worker or member record. That link has its own period: the nightly run clears it once the site has been archived for 365 days (`COORDINATOR_LINK_DAYS` in `backend/src/domain/retention.ts`; a company setting of 1 to 365 days since the [amendment of 7 December 2026](#amendment-a-site-coordinators-link-as-a-company-setting-7-december-2026)), at most 500 a night, logged as `coordinatorLinks` in the nightly log line. The coordinator's company and the dates stay with the site and go with it under the ended-record period, as before. A former worker that the ended-record sweep is about to delete has the link cleared just before, so a link never keeps a worker. Erasure of the person ([ADR 0013](0013-erasure.md)) clears it at once.

## Amendment: a site coordinator's link as a company setting (7 December 2026)

Accepted by the agent on 7 December 2026 under [D-5976a360-08f0-45f3-8a76-b0a6ea58eac6](../decisions-details.md#d-5976a360-08f0-45f3-8a76-b0a6ea58eac6), with the [ADR 0046 amendment of 7 December 2026](0046-site-coordination.md#amendment-figures-from-the-plan-and-the-chain-and-gaps-in-the-ready-to-start-check-7-december-2026) for BC23. Built locally with synthetic data; migration 0106. Not validated by a specialist.

The owner's decision [D-a7dc4e58-4870-44b3-b4a6-34c460e02b19](../decisions-details.md#d-a7dc4e58-4870-44b3-b4a6-34c460e02b19) asks for "a retention period with a default, deleted by the nightly run" for the coordinator's link to a person. The amendment above built it as a fixed 365 days in the code. It becomes a setting of the company:

- **The setting.** `retention_policy.coordinator_link_days` (migration 0106), a whole number of days from 1 to 365, never null, 365 by default, so an installation behaves as before until an administrator changes it. It is set under **Settings → Record retention** with the other periods, through the same `PUT /retention-policy` with its version check, and is in the same `retention-policy.update` audit event (`coordinatorLinkDays`). Without a policy row the default applies. A value outside the range, or not a whole number, is refused with 422 `coordinatorLinkDays`; only administrators change it.
- **Only shorter.** The longest choice is the year the owner accepted. Keeping the link longer would change how long personal data is kept, which needs the owner (D-5976a360), so it is not offered; a company that keeps the coordinator's details longer keeps them outside Flie. A shorter period only narrows what is kept.
- **The run.** The nightly run reads the setting and clears a link once the site has been archived for that many days, at most 500 a night, as before. Clearing on erasure and before a former worker is deleted is unchanged.

No new kind of personal data, no change to who reads the link, and nothing about sign-in or sessions. The privacy inventory and the data model name the setting.

## Amendment: a new worker's welcome and the workstation sheet (7 December 2026)

Accepted by the agent on 7 December 2026 with [ADR 0065](0065-welcome-record.md) for BC44, within the ticket the owner accepted. A welcome record and an agency engagement's workstation sheet belong to one engagement and have no period of their own: the ended-record batch deletes them just before it deletes their ended engagement under the ended-record period. When the batch deletes a former worker who accompanied a newcomer, the welcome loses that link and keeps its day. With no ended-record period set, nothing is deleted, as for engagements. Their audit events go once the record is gone, like other records'.

## Proposed amendment: the periods read in the law, shown next to each setting (5 December 2026)

Status: proposed on 5 December 2026 from a reading of the texts in `legal-sources/` and accepted by the project owner the same day ([D-f0be888f-bab7-47b0-828a-bc6b86b3f780](../decisions-details.md#d-f0be888f-bab7-47b0-828a-bc6b86b3f780)); corrected on 5 December 2026 after an AI second reading. Built locally with synthetic data on 5 December 2026 (see the implementation note at the end); nothing is deployed. Nothing here has been validated by a specialist; see [legal sources](../legal-sources.md#ai-second-reading-5-december-2026).

This is an AI reading of the saved texts, not legal validation. The project has no legal adviser. It answers the first half of [Q-a60cf873-cba4-479e-a0d7-af88cf7784fb](../open-questions-details.md#q-a60cf873-cba4-479e-a0d7-af88cf7784fb).

**What changes.** **Settings → Record retention** shows a short reference text under accepted work orders and under photos. It names the periods read in the law and says what Flie cannot know. No default changes, no field is added and nothing blocks ([D-935cac80-74d5-4432-a859-66e6421db681](../decisions-details.md#d-935cac80-74d5-4432-a859-66e6421db681)). Photos keep their default of 730 days, which is far shorter than the periods below. Decided expense receipts get a setting of their own in [ADR 0037](0037-expense-receipts.md#proposed-amendment-a-retention-setting-for-decided-receipts-5-december-2026).

**Seven years, in three texts** ([legal sources](../legal-sources.md#retention-of-invoices-and-supporting-documents-vat-code-economic-law-code-income-tax-code)).

- **VAT Code art. 60, § 3:** invoices issued and received are kept "gedurende zeven jaar te rekenen vanaf 1 januari van het jaar volgend op de datum van uitreiking". § 4 gives the same seven years, from 1 January after their date, for other documents, and names "de contracten, de stukken met betrekking tot de bestelling van goederen en diensten, tot de verzending, tot de afgifte en tot de levering van goederen" and "de betalingsstukken".
- **Economic Law Code art. III.86:** bookkeeping supporting documents are "zeven jaar bewaard, in origineel of in afschrift". Documents "die niet strekken tot bewijs jegens derden" are kept three years. This article names no starting day.
- **Income Tax Code art. 315:** books and documents are kept "tot het verstrijken van het zevende jaar of boekjaar volgend op het belastbaar tijdperk".

**How the seven years are counted.** Never from the document's date. A document of January 2026 is kept until 31 December 2033 at least. The reference text says so and never suggests 2,555 days. Under art. 315 the count follows the taxable period, so a financial year that is not the calendar year can end later. The reference text refers that case to the accountant.

**Longer periods: only the company's own buildings.** Royal decree no. 3, art. 11, § 4, read on 5 December 2026, lengthens the period for one group. It binds "de belastingplichtige die de aftrek van de belasting geheven van onroerende bedrijfsmiddelen heeft verricht": the taxable person who deducted VAT on immovable investment goods.

- That person keeps the books, invoices, contracts, bank statements and other documents of VAT Code art. 60, §§ 1 and 4 on those transactions "gedurende vijftien jaar".
- "Die termijn bedraagt vijfentwintig jaar" for the transactions listed in art. 9, § 3 of the decree.
- Both run from 1 January after the document's date. They run "vanaf 1 januari van het jaar waarin het bedrijfsmiddel in gebruik werd genomen" when that is later.
- A document of 2026 is then kept until 31 December 2041 (fifteen years) or 31 December 2051 (twenty-five years) at least, and later if the building is taken into use later.

This corrects the earlier reading, which said "documents on investment goods" in general. Art. 11, § 4 names only immovable investment goods. No longer period was read for vans, machines or tools; on the texts read, their documents follow the seven years.

**What this means for the records Flie holds.**

- **Work for customers.** Accepted work orders and their photos record work the company did for someone else. The fifteen and twenty-five years bind the person who deducted the VAT on the building. In the usual case that is the customer, for the customer's own papers. As read, art. 11 does not lengthen the company's own period for this work; the seven years apply if the record is such a document at all.
- **Work on the company's own building.** A construction company may build or renovate its own depot, workshop or office and deduct the VAT. Work orders, photos and receipts on that site could then be documents on an immovable investment good, kept fifteen or twenty-five years. Flie does not know which site is the company's own, or when a building was taken into use, and asks neither.
- **Whether a record counts.** Whether an accepted work order or a photo is a document under art. 60, § 4, and whether Flie's copy is the kept copy, stay questions for the company's accountant.
- **Not held by Flie.** The table of investment goods of art. 11, § 5, kept ten years after the revision period ends, belongs in the company's accounts. Flie is not the company's invoice archive.

**Reference text.** The page shows, in plain words in the user's language, something like:

> Belgian tax and bookkeeping texts keep invoices, contracts, delivery and payment documents and other supporting documents seven years, counted to the end of a year: a document of 2026 until 31 December 2033 at least. Documents about a building of your own on which you deducted VAT are kept fifteen or twenty-five years, counted from the year after the document or from the year the building was taken into use. Flie does not know which of its records are such documents. Ask your accountant, and keep those documents in your own accounts before Flie deletes them. This is a reading of the texts, not legal advice.

The text is advice. An administrator may save any period the setting allows, shorter or longer.

**Not read, and therefore unknown.**

- Royal decree no. 3, arts. 6 and 9: what an investment good is, which transactions carry fifteen years and which twenty-five. Art. 11 only points to them. The reference text therefore gives both numbers and names no cases. *Read on 6 December 2026: see the [update below](#update-6-december-2026-the-revision-periods-and-their-cases).*
- VAT Code arts. 48 and 49 on the revision of deductions, and any rule the Minister of Finance made under art. 11, § 6. *Arts. 48 and 49 read on 6 December 2026; a rule under art. 11, § 6 is still unknown.*
- *Read on 6 December 2026 (third reading):* the Act of 18 December 2025 confirms the seven years; see the [note below](#note-6-december-2026-third-reading-the-act-of-18-december-2025).
- Any shorter period allowed for documents other than invoices and books (VAT Code art. 60, § 4, last paragraph).

**Implementation note (5 December 2026).** Built in the frontend only, as text next to the settings; no migration, no API change and no default changes.

- **One text, three places.** The reference text above is one message, `settings.retentionLaw`, in English, Dutch and French. It was first written for decided receipts ([ADR 0037 amendment](0037-expense-receipts.md#proposed-amendment-a-retention-setting-for-decided-receipts-5-december-2026)) as `settings.receiptLaw` and is renamed, not copied. It now shows under **Keep accepted work orders for** on the **Record retention** card, after the setting's own hint, and under **Keep photos for (days)** on the **Photo storage** card of the same Settings page, after the photo hint. Each field names its hint and the text in `aria-describedby`, so a screen reader reads them with the field. The receipt field keeps it as before.
- **Advice only.** Nothing checks the chosen period against the text, warns or blocks: an administrator may save one year for work orders or 30 days for photos, as before ([D-935cac80-74d5-4432-a859-66e6421db681](../decisions-details.md#d-935cac80-74d5-4432-a859-66e6421db681)). Accepted work orders stay unset by default and photos at 730 days. The other periods (time records, plans, ended records, official submissions, mileage, audit) keep their own hint alone, since the amendment names only work orders and photos.
- **Unknown.** The text gives both fifteen and twenty-five years and names no cases, because royal decree no. 3, arts. 6 and 9, is not read. It says that Flie does not know which records are such documents and that it is a reading, not legal advice; it never gives a day count.
- **Tests.** Angular: `retention-settings.spec.ts` (the text under accepted work orders, the same text under receipts, none under time records, a one-year period saved without an alert) and a new `photo-settings.spec.ts` (the photo field described by its hint and the text, 30 days saved without an alert). Browser: `people.spec.ts` checks the accessible descriptions of both fields and passes Axe on the settings page. Results are on the [evidence page](../test-and-release-evidence-details.md#ev-a5154902-6664-4408-8248-f07f9e2c24bd).

## Update, 6 December 2026: the revision periods and their cases

A research note from an AI reading of the saved copies (`vat-code-art-48`, `vat-code-art-49`, `vat-royal-decree-3`, text from 20 February 2026; [legal analysis, 6 December 2026](../legal-analysis-2026-12-06.md)). It changes no decision, default or code; nothing here has been validated by a specialist. *Not read, and therefore unknown* above is out of date for arts. 6 and 9 of royal decree no. 3 and arts. 48 and 49 of the VAT Code.

- **Revision periods** (royal decree no. 3, art. 9): 5 years for investment goods, 15 years for immovable investment goods, 25 years only for buildings let with VAT under VAT Code art. 44, § 3, 2°, d). Each runs "vanaf 1 januari van het jaar waarin de bedrijfsmiddelen in gebruik werden genomen" (art. 9, § 1).
- **Which cases carry 15 years** (art. 9, § 2): building or helping to build a building, acquiring a building, acquiring a real right in one, and, in the text in force since 20 February 2026, works in immovable property on a building "waarvan de gevolgen een economische levensduur hebben die overeenkomt met die van een nieuw opgericht gebouw". Whether that last case existed before 20 February 2026 is not in the copy.
- **What an investment good is** (art. 6): goods, real rights and services "bestemd om op een duurzame wijze te worden gebruikt als werkinstrumenten of exploitatiemiddelen"; small tools and office supplies are excluded under criteria the minister sets, which are not saved.
- **The table of investment goods** (art. 11, § 5) covers movable goods too and is kept ten years after the revision period ends: a van taken into use in 2026 has a five-year period, so its table entry is kept to 31 December 2040. That is the company's accounts, not Flie.
- **Proposed, not built:** the reference text `settings.retentionLaw` could name the cases instead of *names no cases*: fifteen years for building, buying, or long-lasting works on your own building; twenty-five years only when that building is let with VAT. Frontend text only; no default changes.

## Note, 6 December 2026 (third reading): the Act of 18 December 2025

An AI reading of the saved copy `act-2025-12-18-various-tax` (original text, Gazette 30 December 2025), not legal advice ([third reading](../legal-analysis-2026-12-06.md#third-reading-texts-the-owner-saved); [retention](../legal-sources.md#retention-of-invoices-and-supporting-documents-vat-code-economic-law-code-income-tax-code)). It changes no decision, default or code.

- **Income tax.** Art. 91 replaces "tiende" by "zevende" in Income Tax Code art. 315, third paragraph; art. 92 does the same in art. 315bis, fifth paragraph (records kept by computer). Art. 96: both apply from assessment year 2023.
- **VAT.** Art. 97 replaces "tien" by "zeven" in VAT Code art. 60, § 3 (invoices) and § 4, first paragraph (books and other documents). Art. 101: this applies to tax that became chargeable from 1 January 2023.
- **So the seven years are confirmed**, with the counts recorded above: from 1 January after the invoice date for VAT, to the end of the seventh year after the taxable period for income tax. The reference text, the work-order and photo hints and the receipt default of seven years stand. The fifteen and twenty-five years of royal decree no. 3 are not touched by this Act.

