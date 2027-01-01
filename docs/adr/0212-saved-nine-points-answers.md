# ADR 0212 — The answers of the nine points, saved when the company chooses so

Status: the owner agreed on 28 December 2026 that a company may choose this ([D-81ae49ad-f1af-4c91-84be-f6629c4a31ac](../decisions/d-81ae49ad-f1af-4c91-84be-f6629c4a31ac.md#d-81ae49ad-f1af-4c91-84be-f6629c4a31ac)), as a setting that starts off, with the answers encrypted and deletable. Everything else here was accepted by the agent the same day. It amends [ADR 0160](0160-nine-points-sheet.md). Built locally with synthetic data; nothing is deployed. The legal reading is an AI review; no lawyer checked it.

## Context

[BC85](../belgian-construction/bc85.md) prints a sheet about a self-employed person in the crew. Its answers were gone when the page closed, so the office answered everything again the next time. Keeping them saves that work and also makes a file an inspector may ask for (`social-penal-code-2010`, art. 29). Whether that is worth it is the company's decision.

## Decision

- **One company choice, off by default:** `ninePointsAnswers`. While it is off, the page is exactly the one of ADR 0160: it saves nothing and says so.
- **The office saves, Flie never does it by itself.** One set of answers per engagement; saving again replaces it. No earlier versions are kept.
- **What is kept:** the answers to the four first questions and to the thirteen questions about the nine points, the day they were given, the start the commission's year counts from, and which of the company's vehicles and items the person rents.
- **What is not kept:** the count, a presumption, the planned days and what is lent. The page works those out again, so an old sheet never shows an old conclusion as today's. There is no field for free text.
- **Who:** somebody engaged with another company that is no temporary work agency; the server refuses others. An employee of that other company gets no sheet, so nothing can be saved about them.
- **Encrypted** as [ADR 0153](0153-encrypted-personal-records.md) says, in `sealed_worker_records` (migration 0306). Without the key nothing can be saved or read; the page then says so and still prints.
- **Administrators only**, and each reading of saved answers is audited, because they say how somebody works and whether they are family.
- **Deleted** by an administrator on the page, on erasure of the person with the audit events about it, and with the engagement in the nightly run, which needs no extra step. In the person's data export, opened. Switching the choice off hides the answers and deletes nothing; an administrator switches it on again to remove them.
- **The sheet carries the day of the answers**, not of printing, as long as nothing on the page was changed.

## Consequences

- No text read sets a period for keeping this sheet. It stays as long as the engagement does, and the card says that no such text was found.
- What is saved can count against the company. The card says so and advises asking an adviser first.
- The page reads the whole register to find one person's answers, as the other encrypted registers do.
- If somebody else saved in the meantime, the page keeps what was typed and asks to reload; it does not merge.
- Migration 0306 also lists the register `fitness-decision` of migration 0304, because it rebuilds the same table.
- Dutch and French texts need a native speaker.

## Alternatives considered

- **Keeping every version.** Rejected: it makes a larger file about a person than the office needs, and the paper sheet can be kept instead.
- **Saving while answering.** Rejected: half-given answers would become a record.

## Amendment: a list of who has a sheet (1 January 2027)

Accepted by the agent for ticket [BC85](../belgian-construction/bc85.md). The sheet was found per person only, so nobody saw whom the office had not asked yet.

- **One page, opened from Workers,** with everybody engaged now or later with another company that is no temporary work agency: their name, that company, the day of the saved answers, and the last day to ask the commission after the start. Who has no answers comes first, then the oldest answers.
- **Nobody is called self-employed.** Flie does not know it; the page says that the nine points are not for somebody else's employee.
- **No answer and no count on it.** The page says to look again when the way of working together changes, and names no period, because no text read gives one.
- **Without the company choice** it still lists the people and the commission's day, and says that it cannot know whose points were answered. The same when the answers cannot be read.
- **Administrators only.** It reads the register as the sheet does, and that reading is audited. No migration, no new route on the server and no new personal data.

Evidence: [EV-0afeb5bc-812c-4ad6-b25a-e609d4a929eb](../evidence/ev-0afeb5bc-812c-4ad6-b25a-e609d4a929eb.md).
