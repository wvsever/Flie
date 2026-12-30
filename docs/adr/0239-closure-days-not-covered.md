# ADR 0239 — The building holiday: whose days do not cover it

Status: accepted by the agent on 30 December 2026. The owner accepted BC94 to BC126 that day in the project that writes the tickets, as reported from there (items 202 and 203 of the [owner checklist](../owner-decisions.md)), and said on 28 December 2026 that a choice of the company becomes a company setting. Built locally with synthetic data; nothing is deployed. The legal reading is an AI review; no lawyer checked it. A second AI review against the official texts on 30 December 2026 found points in BC109, BC121 and BC126, none serious; they are corrected here.

## Context

During the yearly closure some workers, mostly recent starters, have too few paid days left ([BC109](../belgian-construction/bc109.md)). The office found out during the closure. Flie already holds the days typed per worker, the approved holiday and the closure ([ADR 0142](0142-leave-balances.md), BC12).

## Decision

- **A page, `/plan/closure-days`, and no new record, choice or migration.** It follows the choice `leaveBalance`; administrators only. Everything is worked out in the browser.
- **Per closure and worker:** the days typed, less the correction, less approved holiday on other days of the year, less an earlier closure of that year, compared with the closure's working days. Those are Monday to Friday without public holidays and rest days, and only while the worker is engaged. Without a typed number it says "not known", never 0.
- **How many of the missing days come from holiday on other days**, because the RVA's guidance pays nothing for days somebody chose to use earlier (`rva-temporary-unemployment-annual-holiday-closure`).
- **The dates:** six weeks before the closure (royal decree of 30 March 1967, art. 23), beside what the RJV says: the fund learns the first day of the main holiday from the DmfA of the fourth quarter. Then the declaration "ASR scenario 5" after each month, "ASR scenario 2" at the start for a first temporary unemployment, and the worker's own card eC3.2 and claim.
- **Agency workers, students and flexi-jobs stand apart.** `GET /leave-allowances` names them in `apart`: agency workers from their employer, the other two from their encrypted lists, only while the company keeps those lists. A student or flexi-job is not counted.
- **A quiet line beside a waiting holiday request** when approving it would leave more days of a coming closure uncovered. It holds nothing back.
- **Printed** for the payroll office through the browser.

## Consequences

- Approved holiday later in the year counts too: those days are promised already.
- Flie counts for a five-day week, as in ADR 0142, so part-time work needs the office's correction.
- No reason for an absence is shown or read.

Not built: a closure of one site or region.

A reminder was added on 30 December 2026, see the amendment below.

**Unknown:** what the construction holiday fund wants when a closure moves, whether extra leave for long service must be used first, and how a flexi-job counts in a closure. The page sends the first to payroll. Supplementary holiday does not have to be used first (RVA guidance), so the page asks to leave it out.

## Alternatives considered

- **Working out the legal number of days.** Flie knows no earlier employer, equal days or status.
- **Counting only holiday before the closure.** The office would then promise the same day twice.

## Amendment, 30 December 2026: a reminder before the six-week day

Accepted by the agent. While `leaveBalance` is on, the Overview names a building holiday in the two weeks before its six-week day, that is when it starts in 42 to 56 days, and links to the page in the year of the closure (`?year=`). The weekly office e-mail counts the same closures ([ADR 0137](0137-office-registers.md)).

- **From the calendar only**, so no worker's figures are read for it and nobody is named. It does not say whether anybody falls short; the page does.
- **An entry that goes on where an earlier one stops**, at most a weekend apart, is the same closure. Days of one site or region are left out, as on the page.
- **It goes away after the six-week day**, without a tick: Flie does not know whether the fund was told. The two weeks are the agent's choice; the six weeks are the royal decree's.
- `GET /contract-dates/due` carries the days in `closures`; no migration and no new choice.

Evidence: [EV-f08f8d81-7aa2-470e-bdd4-9bd1006e1052](../evidence/ev-f08f8d81-7aa2-470e-bdd4-9bd1006e1052.md).
