# ADR 0118 — Hours with a supplement and own tools per worker, as company choices

Status: accepted by the project owner on 24 December 2026 as part of "I want everything" ([D-95f0c843-acdb-4f1d-833b-f4830b14a1e8](../decisions-details.md#d-95f0c843-acdb-4f1d-833b-f4830b14a1e8)); the agent reads that answer as a yes to all three records. Built locally with synthetic data; nothing is deployed. No legal validation.

## Context

The payroll office needs more facts than hours, wage category and travel ([ADR 0077](0077-wage-categories.md)). PC 124 agreement 123049/CO/124 gives a supplement for dangerous (art. 2), unhealthy (art. 3, A) and heavy work (art. 3, B), and for shifts, night work and work with the tide (arts. 5 to 7). Agreement 123026/CO/124, art. 3, A, gives an allowance for wear to a worker who owns every tool on the list for their trade. Flie listed these ([ADR 0074 amendment](0074-collective-agreement-sources.md#amendment-23-december-2026-supplements-and-allowances)) and recorded none per worker, because it is new personal data.

## Decision

- **Three company choices, off by default** (migration 0166), on one card under **Company choices**: special work, shift and night hours, and own tools. While one is off the server refuses a new record (409 `choice-off`) and lists none of its kind. Switching off deletes nothing.
- **Hours** (`supplement_hours`): worker, day, kind of work, which case of the agreement's text, and minutes. One total per worker, day and case; a mistake is removed and recorded again. A future day is refused, because only time really worked counts.
- **Own tools** (`own_tools`, migration 0167): the trade whose whole list the worker owns, from a date, or that they no longer do.
- **The words stay in the browser**, in the list the office already searches. The server holds the ids, their group and the number of cases; a test compares the two.
- **Advice only.** The page notes, for one worker's day, that supplements of the same article do not add up and that arts. 2 and 3 together stop at 50% (art. 4). Both rules hold for the same time, which Flie does not know, so it never refuses.
- **A file per month** with day, worker, work, agreement, article, percentage and hours. It is separate from the payroll file, whose lines are hours by kind. No wage and no amount.
- **Administrators only.** The worker sees the records in their data export, not on a screen (since 26 December 2026 also on Today, when the company chooses it: see the amendment below).
- **Privacy.** The audit names the worker and the date, never the kind of work, the time or the trade. Hours are deleted with the approved time records of their week, own tools with a former worker, and both on erasure. Export, erasure and retention work the same while a choice is off.

## Consequences

The office decides whether work fits a description; the articles depend on facts Flie does not hold. The sector's tool lists date from 1963 and are not saved, so the page says that Flie does not hold them.

Not built: comparing these hours with approved time, meal vouchers, work clothes, and board and lodging per worker (built on 29 December 2026, see [ADR 0214](0214-work-away-from-home.md)), these lines in the payroll file (built on 27 December 2026 as a column, see [ADR 0023](0023-payroll-mappings.md#amendment-recorded-supplements-and-travel-27-december-2026)), and a foreman recording them on site (built on 29 December 2026, see the last amendment). The Dutch and French texts need a native speaker's review.

## Alternatives considered

- **One switch for all three.** A company that pays no tool allowance would still collect who owns which tools.
- **Working out the supplement.** It needs the wage, which Flie does not hold.
- **Deriving special work from work orders.** The order says what was planned, not how long each worker did it.

## Amendment, 25 December 2026: beside the approved time

Accepted by the agent, for the comparison left open above. No migration, no new record.

- The page notes a day on which one line is longer than the approved time that started that day, and a day without any approved time. Two supplements can hold for the same time, so each line is compared by itself and never the sum.
- The server adds up the sessions of approved weeks as for the team-work list ([ADR 0125](0125-team-work-list.md)), only for the workers and days that have a line, and only for administrators. The time of a night shift belongs to the day it started, so work after midnight can give the second note.
- It is advice: nothing is refused, and the monthly file is unchanged.

## Amendment, 26 December 2026: a worker reads their own hours

Accepted by the agent under the owner's wish of 24 December 2026; no migration and no new record.

- **A company choice, off by default** (`workerOwnSupplements`, under what a worker's phone shows, [ADR 0045](0045-company-choices.md)). While it is on, Today lists the hours with a sector supplement the office recorded for that worker, for this month and last month (`GET /me/supplement-hours`), so the worker can report a mistake before the wages are paid.
- **Only their own, for reading.** The day, the kind of work, its percentage and the time. No amount: Flie does not hold the wage. The card says that two lines can be about the same time and that then only one may count.
- **A kind the company no longer records is left out**, as on the office's page. It stays in the data export.
- **Hidden** while there is nothing and without a connection; nothing is kept on the phone.
- **Own tools stay off the screen**, because the allowance is paid twice a year and the worker knows which tools they own. A supervisor still sees none of it.

## Amendment, 29 December 2026: recorded from the site

Accepted by the agent under the owner's words of 28 December 2026 that such choices are the company's. The person who sees how long the work took is the supervisor; until now the office typed it over. No migration.

- **A company choice, off by default** (`siteSupplementEntry`, [ADR 0045](0045-company-choices.md)). It works only for the kinds the company records at all: special work, shift hours or both.
- **Who and when, as in [ADR 0200](0200-entered-from-the-site.md):** a supervisor of the site today and on that day, from today up to six days back, for a worker planned there that day. An archived site is refused.
- **Never their own hours.** They count towards pay, so the office records those.
- **The same record** in the same table, with the same unique total per worker, day and case. A second one is refused, which tells the supervisor that a time for that work is already there, but not how much.
- **Nothing is read back, changed or removed.** The page repeats only what was just sent. The office corrects.
- **The office sees who recorded a line**, from the audit event `supplement-hours.reported`. After that event's period the line no longer says it.
- **A connection is needed**; nothing is kept on the phone. The same content sent again after a lost answer counts once.

Rejected: letting the office approve each line first, because the office already goes through the month before the file leaves; showing the supervisor the month, which would open pay facts about the crew to more people. Evidence: [EV-2d636244-3a07-4532-b129-ac2b38dbd763](../evidence/ev-2d636244-3a07-4532-b129-ac2b38dbd763.md).

## Amendment, 29 December 2026: the days that give a meal voucher

Accepted by the agent under the owner's wish of 24 December 2026 that Flie covers as much of the paperwork as possible. No migration, no new record and no company choice: administrators already read these hours.

- **The rule.** PC 124 agreement 199088, art. 12, and the royal decree of 28 November 1969, art. 19bis, § 2, 2°: as many vouchers as days on which the worker really worked. Put right by the last day of the month after the quarter (art. 13).
- **Payroll → Days for meal vouchers** (`/payroll/meal-days`) counts them per worker and quarter, from approved weeks (`GET /payroll/worked-days?month=`). A session counts on the local day it started, so two sessions on one day are one day. Days that wait for approval are shown apart and not counted.
- **Only the company's own workers.** Days for an agency or another employer are left out; days without any recorded engagement are named, not lost.
- **Notes, not exclusions.** The agreement leaves out students and flexi-jobbers (art. 1) and is about manual workers under PC 124. The page says on how many days one of those applies, or that Flie doesn't know, and still shows the count: a company may give vouchers under rules of its own.
- **Counting by hours** is allowed only where a collective agreement or, in some companies, the work rules lay it down. The office types the normal hours a day and the quarter's maximum from there; Flie keeps neither.
- **In the first month of a quarter** Payroll shows a line with the last day to put last quarter's number right, for a company that gives vouchers, and the page opens on that quarter. It stays that whole month, because Flie does not know whether it was done.
- **A CSV file** for the payroll office, built on the device.

Not built: amounts and the worker's share, the monthly credit on expected days, and meals the company pays or provides. The check against the vouchers really given followed in the last amendment. An AI read the texts; no lawyer checked them. Evidence: [EV-4eddec0a-e462-41c2-98f0-9323e61120ef](../evidence/ev-4eddec0a-e462-41c2-98f0-9323e61120ef.md).

## Amendment, 2 January 2027: compared with the vouchers given

Accepted by the agent under the owner's wish of 24 December 2026. The number has to be right by the last day of the month after the quarter, and the office compared two lists by hand. No migration, no new record and no company choice.

- **The office pastes the list** of its payroll office or voucher issuer on **Days for meal vouchers**: one worker per line, a name and then a whole number. Lines for the same worker add up, so three monthly lists can go in together.
- **Per worker** the page says whether the number matches, or how many are too many or too few, against the days worked or, when those figures are typed, against the count by hours. Who is not in the list is named as such, never counted as 0.
- **Names match** without accents, signs or order. A line without a name and a number, or with a name that no worker or more than one has, is shown and not placed: Flie does not guess.
- **The list stays on the device.** It is neither sent nor stored, and goes away with the page or another quarter. The CSV file gets two more columns while a list is there.
- **Days that wait for approval** still stand apart, so a difference can come from a week that nobody approved yet.

Not built: reading an issuer's own file, or matching by a payroll number. Evidence: [EV-19eadc8e-cc5c-4b50-9563-44b06e986afd](../evidence/ev-19eadc8e-cc5c-4b50-9563-44b06e986afd.md).
