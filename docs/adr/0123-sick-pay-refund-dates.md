# ADR 0123 — The last day to send a sick-pay certificate, on a page that stores nothing

Status: the owner accepted the ticket on 24 December 2026; everything else here was accepted by the agent the same day ([D-5773c983-aa2f-476d-ad49-356f6653f692](../decisions/d-5773c983-aa2f-476d-ad49-356f6653f692.md#d-5773c983-aa2f-476d-ad49-356f6653f692)). Built locally with synthetic data; nothing is deployed and nothing is validated by a specialist.

## Context

[BC50](../belgian-construction/bc50.md): a PC 124 employer in RSZ's size class below 20 workers can get 94.81% of a sick manual worker's guaranteed monthly wage back, if the certificate goes to its compensation office in time (agreement of 20 April 2023, registration 179607, art. 6). The agreement does not define a working day and does not say whether the first day counts. [ADR 0024](0024-absence-requests.md) keeps sickness outside Flie.

## Decision

- **A page, not a register.** **Plan → Sick-pay refund: last day to send the certificate**, for administrators. The first day of the illness, the kind of certificate and the texts for a notice to copy live in the browser tab. Nothing typed is sent, stored, logged or exported, and it is gone when the page is left.
- **Two dates.** The *safe day* counts the first day of the illness and Saturdays; the *latest reading* counts from the next day, Monday to Friday. Sundays and public holidays never count; the company's own days off do. The page advises the safe day and names the days it passed over.
- **By kind:** five working days with a certificate; one month with one from a hospital doctor or a specialist, with the day before that month ends as the safe day; two working days for one day without a certificate, which the page says is possible at most twice a year since 1 January 2026.
- **Five company settings** (migration 0174): the size class and the day it is known from, the compensation office and its https page, and who sends the certificates. With "20 or more" the page says the agreement does not apply. All start empty.
- **No national number** is asked, although some offices want it: the notice says to add it outside Flie.
- **A calendar file** for the safe day carries no name.

## Consequences

The office still gets and sends the certificate and checks the refund. Flie says neither that a refund is due nor that a certificate arrived.

A list per worker of certificates sent and refunds received would help more, but it is health data and reverses ADR 0024. The owner chose it on 24 December 2026 as a setting that starts off: [ADR 0141](0141-sick-pay-list.md).

**For a specialist:** which reading of "working day" the compensation offices apply, and whether the twice-a-year limit applies to this agreement, which still says three times.
