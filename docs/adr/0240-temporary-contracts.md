# ADR 0240 — Temporary contracts: signed in time, ending soon, and in a row

Status: accepted by the agent on 30 December 2026. The owner accepted BC94 to BC126 that day in the project that writes the tickets, as reported from there (items 202 and 203 of the [owner checklist](../owner-decisions.md)), and said on 28 December 2026 that a choice of the company becomes a company setting. Built locally with synthetic data; nothing is deployed. The legal reading is an AI review; no lawyer checked it. A second AI review against the official texts on 30 December 2026 found points in BC109, BC121 and BC126, none serious; they are corrected here.

## Context

A temporary contract that is signed late, or one too many in a row, can be treated as a contract without an end ([BC121](../belgian-construction/bc121.md)). The office usually sees this when it wants to stop.

## Decision

- **One company choice, off by default** (`temporaryContracts`, a row of `company_choice_values`). Administrators only.
- **One record per engagement with the company itself**, encrypted in `sealed_worker_records` (register `contract-kind`, room made by migration 0320, [ADR 0153](0153-encrypted-personal-records.md)): the kind (fixed term, defined work, replacement, without an end), the last day, and the day it was signed. For a replacement no field asks who is replaced or why; the page says that the written contract names them.
- **Notes, worked out in the browser** (`contract-kind-rules.ts`): not signed, from seven days before the start until a day is filled in; signed after the start; the end, from 28 days ahead; an engagement that goes on after the last day (art. 11); another last day than the engagement has; and, for a replacement without a last day, the end of two years, 28 days ahead (art. 11ter). Seven and 28 days are Flie's choice, no legal period. A signature on the first day gives no note, because Flie does not know the hour.
- **Contracts in a row** count per worker, with their number and total length, until a contract without an end. Days between two contracts do not end the row: only an interruption caused by the worker does, and Flie cannot know that. It shows that there are days between.
- **"Ask before the next one"** from four contracts for a fixed term or two years together (art. 10bis, § 2), for defined work in a row (art. 10), and for a replacement of two years (arts. 11ter and 11quater). Also when a contract for a fixed term in the row is shorter than three months, because the way out of art. 10bis then does not apply. Above four contracts or two years it says "ask your payroll office now". Flie never says what a contract has become.
- **On the Overview** one line with a number, from `GET /contract-dates/due`, which names no person.
- **Deleted** by an administrator, with the engagement, and on erasure with the audit events. In the worker's data export.

## Consequences

- Only recorded contracts count, so the office adds earlier ones too; the page says so.
- Nothing blocks planning. Supervisors and workers see none of it.
- A Worker rolled back to the previous version ignores these records and still deletes them.

A note beside the plan was added on 31 December 2026, see the amendment below. Not built: permission in advance for up to three years (art. 10bis, § 3, named in the text only), and the exceptions for replacements longer than two years.

The sector agreement of 13 September 2007 (85650/CO/124) has no end date and no later one in the register of the FPS Employment of 24 December 2026.

**Unknown:** what counts as an interruption caused by the worker.

## Alternatives considered

- **A field on the engagement itself.** It would be readable; the owner asked for encryption of new personal data.
- **Ending a row after some free weeks.** The law gives no number of days.

## Amendment, 30 December 2026: in the weekly e-mail

Accepted by the agent within [BC121](../belgian-construction/bc121.md). While the company choices for temporary contracts and the weekly office e-mail are on, that e-mail counts the contracts the Overview counts: not signed from a week before the start, ending within four weeks, past their last day, or a replacement near two years. It gives a number and never a person or a kind of contract. The records are opened for that count only; without the right key nothing is counted. The rule stands in `contract-kinds.ts` too, because the nightly run has no browser; a test compares both. Long service is not in the e-mail. Evidence: [EV-729bdacf-1f38-4a99-8c32-a43ec11dbc3d](../evidence/ev-729bdacf-1f38-4a99-8c32-a43ec11dbc3d.md).

## Amendment, 31 December 2026: beside the plan

Accepted by the agent within [BC121](../belgian-construction/bc121.md). Going on after the last day is decided when the week is planned, so the Plan page names it there.

- **Three notes** for the week on screen, each with its days: planned after the contract's last day (art. 11), planned after two years of a replacement without a last day (art. 11ter), and planned while no signing day is recorded (art. 9). The words are those of the contracts page: the law *can* apply other rules, never that it did.
- **A day counts for the engagement that started last before it**, so a recorded next contract ends the note. An engagement that is over needs no note: the server refuses a shift without one.
- **Advice only:** the plan still publishes. Only administrators open the Plan page, and `GET /contract-kinds` already answers only them.
- Worked out in the browser from that list, which is empty while the choice is off. No migration, no new endpoint, no new personal data.

Evidence: [EV-888395b0-3c6f-4f16-87f5-4e570b9f2c74](../evidence/ev-888395b0-3c6f-4f16-87f5-4e570b9f2c74.md).
