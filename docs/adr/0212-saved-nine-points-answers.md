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
