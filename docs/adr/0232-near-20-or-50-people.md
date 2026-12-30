# ADR 0232 — Nearing 20 or 50 people

Status: accepted by the agent on 30 December 2026, within [BC115](../belgian-construction/bc115.md), which the project owner accepted (relayed to the agent on 30 December 2026). Built locally with synthetic data; nothing is deployed. The list rests on an AI reading of the saved texts; a second AI reading on 30 December 2026 corrected it; no lawyer checked it.

## Context

Several duties start at a number of workers, each in another law. A company passes 20 or 50 once in several years, and then several start together.

## Decision

- **A company choice, `headcountNotice`, off by default** ([ADR 0045](0045-company-choices.md)). Off, nothing is counted, listed or reminded.
- **An estimate from the engagements Flie already holds**, over the last 365 days: calendar days in service divided by 365, and half for somebody under three quarters of full time, as the Code on well-being at work counts (art. II.1-2, § 2). That article looks at the four quarters before; Flie looks at the last 365 days, to be earlier.
- **"Near" starts at nine tenths**: 18 and 45 people. The average is cut to one decimal and never rounded up to a limit.
- **A short list per limit**, with what may change and whom to ask. From 20: the prevention adviser (Welfare Act, art. 33) and agreements about not being reachable (Act of 26 March 2018, art. 16). From 50: the committee (Welfare Act, art. 49) and the adviser's course (Code, art. II.1-21).
- **The office ticks a line** (`headcount_ticks`, migration 0336). A tick stays when the company falls below again: nothing closes by itself.
- **Always "an estimate"**: the page says that each law counts in its own way and that the list is not complete.

## Personal data

No new personal data. The server gives counts to administrators and never who is counted.

## Consequences

- Somebody whose part-time hours Flie does not hold counts in full. Flie takes 40 hours a week as full time, so somebody with 29 of 38 hours counts for half although it is more than three quarters; the page says so. Agency workers are not counted.
- The nightly run gets the count in the statement that reads the others, so it makes no extra call.

Not built: social elections, the training plan and the union delegation, whose texts are not saved or were not checked.

## Alternatives considered

- **The four quarters of the Code.** The answer would come up to three months later, and each law has its own reference period anyway.
- **Asking the office for the number.** Then the office must remember to look, which is what is missing today.
