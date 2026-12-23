# The company's days off in planning, entered by the company with their origin

[Back to the decision index](../decisions.md)

## D-218b731b-c0de-4b4c-a0ff-e1a5c3ff2f05

**The company's days off in planning, entered by the company with their origin**

**Status** — Accepted by the project owner, 3 December 2026; implemented locally with synthetic data.

**Decision and reason** — BC12's first slice. Administrators enter public holidays, collective rest days and the building holiday by hand or from a CSV file read in the browser, each with where its dates come from; Flie ships no dates and decides no day off. The plan marks these days and warns about shifts on them; a shift is planned on one only with a reason, which the server requires and keeps with the shift. Changing the calendar changes no shift, published plan or time record. Workers see the next 60 days' days off on Today.

**Alternatives considered** — Shipping each year's Belgian public holidays and sector days, which the project cannot keep current or vouch for; a warning only, with no reason kept, which leaves no record of why a crew worked on a closure day; blocking shifts on days off, which stops urgent work the company may decide to do.

**Affected tickets** — BC12, and later E2 and BC5 for counting days off.

**Progress, 4 December 2026** — An [amendment](../adr/0033-company-calendar.md#amendment-a-reason-is-optional-on-a-day-off-4-december-2026), accepted by the owner on 5 December 2026, applies [D-935cac80-74d5-4432-a859-66e6421db681](d-935cac80-74d5-4432-a859-66e6421db681.md): a shift on a company day off is no longer refused without a reason (`company-day-off` is gone). The form warns and offers an optional reason, kept when given; the week counts shifts on a day off without a reason in a neutral notice.

**Owning detail** — [ADR 0033](../adr/0033-company-calendar.md)
