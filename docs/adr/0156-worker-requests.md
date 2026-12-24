# ADR 0156 — A worker's written request: one line per letter and the day to answer

Status: the owner accepted the ticket on 24 December 2026, on condition that personal data is encrypted and can be deleted ([D-fe4c4a45-76a7-4255-9b3f-46cf0e9ccdf4](../decisions/d-fe4c4a45-76a7-4255-9b3f-46cf0e9ccdf4.md#d-fe4c4a45-76a7-4255-9b3f-46cf0e9ccdf4)); everything else here was accepted by the agent the same day. Built locally with synthetic data; nothing is deployed and nothing is validated by a specialist.

## Context

[BC91](../belgian-construction/bc91.md): a letter about time credit, more predictable work or the reasons of a dismissal has its own answer day, and a small office gets one or two a year.

## Decision

- **A company choice, off by default** (`workerRequests`). Administrators only, and each reading of the list is recorded in the audit without a name.
- **One line per letter**, in `sealed_worker_records` ([ADR 0153](0153-encrypted-personal-records.md)). Encrypted: which of the three kinds, the day it was received or posted, the size group, the day it was answered, "reasons already given in writing" and "an adviser confirmed the rule". Readable in the database: the worker's id, that there is a line about that person, and the last day of the year of the letter. Those are needed to delete a line on erasure or after its period without the key. No motive, no reason, no scan, and the page says not to type them.
- **The days are worked out in the browser**, never stored:
  - *Time credit* (national agreement no. 103, arts. 11 and 14): answer by the last day of the next month, with at most ten workers on 30 June of the year before the letter (art. 11, § 4); postpone in writing within a month, whatever the size.
  - *More predictable work* (Act of 7 October 2022, art. 23): one month after receipt, two with fewer than twenty workers.
  - *Reasons of a dismissal* (national agreement no. 109, art. 5): two months from the third working day after posting. The day always shows, because the term runs either way; until the office ticks that an adviser confirmed that the agreement applies, the line also says to ask. Working days are counted from Monday to Saturday without public holidays, and the page says so.
- **Size not known:** both days show, each with its condition.
- **The Overview** shows how many letters wait and the first day, never a person.
- **Kept** for the company's own period for ended records, counted from the end of the year of the letter; also deleted by an administrator and on erasure. No text read sets a period for such a list. In the worker's data export.

## Consequences

Flie writes and sends no answer. It shows no number of months of time credit, because the sector agreement on it ends on 31 December 2026 and no later one is saved. Parental, palliative and care leave are left out.

**Unknown:** whether agreement no. 109 now covers site workers in full, and what changed in agreement no. 103 since the saved coordinated text.

**For a specialist:** both unknowns, the count of working days, and how the number of workers is counted.
