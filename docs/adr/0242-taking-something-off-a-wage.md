# ADR 0242 — Taking something off a worker's wage

Status: accepted by the agent on 30 December 2026, for [BC99](../belgian-construction/bc99.md). Built locally with synthetic data; nothing is deployed.

## Context

The office wants an advance, a lost tool or damage taken off a wage and writes a note to payroll. The Wage Protection Act of 12 April 1965 (art. 23) has a closed list of what may come off and a limit per payment, and the Employment Contracts Act of 3 July 1978 (arts. 18 and 19) says when a worker answers for damage at all. [BC60](../belgian-construction/bc60.md) and [BC72](../belgian-construction/bc72.md) left the question open.

## Decision

- **One page, `/payroll/wage-deduction`, for administrators.** The office picks a reason: an advance, damage, a lost thing, a fine under the work rules, or a traffic fine. The page says whether the list names it, gives one fifth of the net wage typed, and spreads the sum over payments.
- **Nothing is stored or sent,** so there is no migration, no route and no company choice. Things handed out, damage files and vehicle letters link to the page; it then reads what those records already hold.
- **Damage and loss need a judgement first.** While nobody chose how it happened, or for normal wear, a loss by accident, a light fault that happened once or bad work that was already accepted (art. 19), there is no plan and no paper. An agreement dated before the damage is refused as well; one of the same day is accepted.
- **The limit is one fifth, rounded down to the cent.** For damage it is not shown when the worker left of their own accord before settling, with the reason. The law also lifts it for deceit; the page says so in words and keeps the plan at one fifth.
- **A fine** is also held to one fifth of that day's wage. The last day to tell the worker counts Saturday as a working day, which gives the earlier day. A fine told later is void (Work Rules Act of 8 April 1965, art. 17): the page refuses it when it is late either way, and warns when only Saturday makes the difference.
- **A traffic fine** gives only a question for the payroll office.
- **The net wage** is after tax, social security and the worker's own share in a group or hospital insurance, as art. 23 says.
- **Paper:** an agreement for damage or loss, with the payments and room for two signatures; a note to payroll for an advance or a fine. The page never says that a sum is owed.

## Alternatives considered

- **Keeping the plan and ticking off payments.** Rejected for now: a net wage and a fault are sensitive, and payroll already follows what came off. It would need encryption, deletion and its own decision.
- **Going above one fifth for deceit.** Rejected: whether it was deceit is a court's question, and a plan that is too slow does less harm.

## Limits

An AI read the articles and a second AI review corrected the page the same day; no lawyer did. Not settled, and named on the page: how the fifth counts with several deductions or a seizure of wages, and whether money paid during the month is an advance. Training costs (art. 22bis), the surety and benefits in kind are left out. The Dutch and French texts need a native speaker's review.

Evidence: [EV-df053546-36e7-43e9-8b0c-19ac086907ab](../evidence/ev-df053546-36e7-43e9-8b0c-19ac086907ab.md).
