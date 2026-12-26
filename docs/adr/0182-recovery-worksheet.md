# ADR 0182 — A worksheet for catch-up rest and the limit of 143 hours

Status: accepted by the agent on 24 December 2026 for ticket [BC22](../belgian-construction/bc22.md), which the owner accepted. The details here were not put to the owner one by one. Built locally with synthetic data. No migration. It adds to [ADR 0168](0168-overtime-counters.md) and keeps what that one rejected.

## Context

ADR 0168 shows hours above the limits beside the catch-up rest days and does not subtract them, because Flie does not know which hours need rest, which rest days were for them, or which hours a limit leaves out. The office does know, and did that sum elsewhere.

## Decision

- **A worksheet per worker below the recovery year**, for administrators. Flie fills in what it recorded, the office types the rest, and the browser adds up. **Nothing typed is kept or sent**, and the fields start again for another worker.
- **Hours not yet matched by rest:** hours above the limits, less hours that need no rest here, less 8 hours per full rest day given for these hours (Labour Act, art. 26bis § 3). The page calls it a sum, not what the law requires: the law tests an average in which holidays and absences count as working time, so the real amount can be higher or lower.
- **The limit of 143 hours:** recorded hours up to the last complete Sunday, less the hours the limit leaves out, less the weekly average times the weeks passed, beside 143 (Labour Act, art. 26bis § 1bis). The average, the limit and the first day can be changed: 280 hours hold for certain road works, and counting starts later for somebody hired later. The page says that the figure holds for that day only, while the law sets the limit for every moment.
- **Holidays and absences are a second, stricter figure.** Whether they count for this limit is not settled. Catch-up rest days never count.
- **At the limit the page advises to check**, and never says that no more overtime is allowed.

An AI specialist agent compared the sums and words with the texts, and its corrections are built in ([check](../legal-review-2026-12-24/22-recovery-worksheet.md)). No lawyer checked it.

## Limits

- A part of a week counts by its calendar days; the act gives no method. That is the agent's choice.
- That voluntary overtime stays outside the limit is what the employment service says; the act does not.
- Peaks between two Sundays or earlier in the period are not shown.
- The saved Labour Act runs to 1 June 2026. The period for the limit of 280 hours is in an agreement that was not read.

## Alternatives considered

- **Working it out without the office.** Rejected in ADR 0168, and still so.
- **Keeping what was typed.** Rejected: a typed judgement would look like a record, and it would be a new fact about a person.
- **The yearly average itself.** Left out: it needs every holiday and absence of the year.
