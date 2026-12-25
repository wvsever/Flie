# ADR 0155 — Student contracts: declared hours against approved and planned hours, and Saturday notes

Status: the owner accepted the ticket on 24 December 2026, on condition that personal data is encrypted and can be deleted ([D-fe4c4a45-76a7-4255-9b3f-46cf0e9ccdf4](../decisions/d-fe4c4a45-76a7-4255-9b3f-46cf0e9ccdf4.md#d-fe4c4a45-76a7-4255-9b3f-46cf0e9ccdf4)); everything else here was accepted by the agent the same day. Built locally with synthetic data; nothing is deployed and nothing is validated by a specialist.

## Context

[BC90](../belgian-construction/bc90.md): a student needs a signed contract before the first hour (Act of 3 July 1978, art. 123) and stays within the hours declared per quarter. For Saturdays the sector asks for more (PC 124 agreement of 11 September 2014).

## Decision

- **A company choice, off by default** (`studentContracts`). Administrators only.
- **One record per engagement with the company itself**, in `sealed_worker_records` ([ADR 0153](0153-encrypted-personal-records.md)). Encrypted: the day the contract was signed, the declared hours per quarter (whole hours, 1 to 650), the day of the letter to the chair of the joint committee and the day of the signed risk talk. Readable in the database: that the person is on this list. No birth date, school or certificate.
- **Hours are counted on the server** for one student and one year, because that needs the time record: approved hours without breaks, and planned shifts whose week is not approved yet. A night across a quarter's end counts in each quarter. A planned shift holds no break, so the planned figure can be a little high; the page says so.
- **Over** means more than the declared hours, by any number of minutes. Flie counts this company's hours only and says that the student's own certificate stays the source for the 650.
- **Notes beside the plan**, worked out in the browser: a contract missing or signed after the first day; and for a planned Saturday no letter, no signed risk talk (arts. 4 and 6), no basic safety training valid that day, or economic unemployment recorded or announced in that week or the next (art. 7).
- **Advice only.** The plan publishes either way.
- **Kept** as long as the engagement; deleted by an administrator, on erasure and with the engagement. In the worker's data export. The signed contract itself stays on paper for five years; Flie holds only its day.

## Consequences

A student who is also in the list of [ADR 0144](0144-apprentices.md) is typed twice: that list is about minors and school days, this one about the contract. The "student or learner" tick of BC51 is not filled from here.

**Unknown:** how part of an hour counts towards the 650, and which tasks are forbidden to a student.

**For a specialist:** whether the first day in the plan is the day somebody "enters service", and whether announced economic unemployment counts as "actual" before it happens.
