# DASH1 — Role-scoped dashboard

[Back to the backlog](../implementation-plan.md#ticket-dash1)

**Priority** P1 · **Depends on** T3, F1

## Deliverable and acceptance

Role-scoped dashboard shows workers currently clocked in, unresolved events and outstanding approvals, each with as-of time. Build totals from authorised records and test against fixture detail. Display local pending only on its owning device.

**Status:** implemented as the **Overview** card on Today, from `GET /dashboard`. It covers who is working now, starts with the site still pending (last seven days), weeks awaiting approval and work orders awaiting acceptance. Every figure has one as-of time, and the scope is the same as for timesheets and work orders. Fixture totals, supervisor scope, linking a pending site and the Monday-midnight edge are tested, and the dashboard is part of the cost workload. Local pending actions are shown only on their own device, on the time card. Results are in [EV-a5154902-6664-4408-8248-f07f9e2c24bd](../test-and-release-evidence-details.md#ev-a5154902-6664-4408-8248-f07f9e2c24bd).
