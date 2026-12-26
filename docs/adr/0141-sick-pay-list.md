# ADR 0141 — A list per worker of sick-pay certificates and refunds

Status: the owner chose this list on 24 December 2026, as a setting that starts off ([D-e60bf3b6-1b4f-4ec1-a17a-555138526fc5](../decisions/d-e60bf3b6-1b4f-4ec1-a17a-555138526fc5.md#d-e60bf3b6-1b4f-4ec1-a17a-555138526fc5)). It is an exception to [ADR 0024](0024-absence-requests.md), which keeps sickness outside Flie. Everything else here was accepted by the agent the same day. Built locally with synthetic data; nothing is deployed and nothing is validated by a specialist.

## Context

[BC50](../belgian-construction/bc50.md) works out the last day to send a certificate and stores nothing ([ADR 0123](0123-sick-pay-refund-dates.md)). The office still has to remember which certificate went out and which refund came in. That is health data: it says that a named person was ill on a day.

## Decision

- **A company choice, off by default** (`sickPayList`). While it is off, the server refuses new lines and changes, and shows none. A line can still be removed.
- **As little as the work needs** (`sick_pay_claims`, migration 0194): the worker, the first day, the kind of certificate as on BC50's page, the days it was sent and confirmed, and how it ended (refunded, refused, not asked) with its day. No illness, length, doctor, amount, note or copy, and the page says so.
- **The page says what to do next:** send, with BC50's safe day and latest reading; wait for the confirmation; wait for the refund; done. For a day without a certificate it counts the times in that calendar year against the two the law allows since 1 January 2026.
- **Administrators only.** Every reading of the list is audited with the number of lines. The audit of a change names no worker, day or kind.
- **On the Overview** an administrator sees how many certificates are still to send and the first safe day, never a name.
- **Kept 1 to 10 years**, 2 by default (`sickPayListYears`), counted from the end of the year of the first day. The nightly run deletes older lines with their audit events, also while the list is off. A line older than that is refused.
- **Export and erasure:** a worker's lines are in their data export and are deleted on erasure. The [privacy papers](0119-privacy-papers.md) name the list while it is on.

## Consequences

Flie sends nothing and does not say that a refund is due. Workers' phones, supervisors, the payroll file and time-off requests show nothing about sickness.

**For a specialist:** the legal ground under GDPR art. 9(2), who may have access, and the keeping period; two years is Claude's choice. The Act of 7 January 1958, art. 21, read on 24 December 2026, sets no keeping period for the employer: a beneficiary's claim on the sector fund lapses after three years, and the agreement (art. 9) makes the compensation office keep the certificates for that period. Whether the refund to the employer lapses in the same way, and so whether three years fit better, is for the owner and an adviser. Also whether the twice-a-year limit applies to this agreement, which still says three times.
