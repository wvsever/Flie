# Employee and subcontractor records

[Back to the feature index](../features.md)

## FEAT-1ca39d6d-7f67-49f7-ad6b-7fbc71de36e2

**Employee and subcontractor records**

Track workers and dated engagements, including subcontractors without a login.

**Delivery tickets** [I2](../implementation-plan.md#ticket-i2). [Specification](../implementation-plan.md).

**Acceptance scenario** — End an engagement and confirm historical approved time still resolves to the worker.

**Status** — Implemented in I2 ([ADR 0005](../adr/0005-worksite-access-and-effective-dates.md)). Workers can have no login. Engagements are dated, one per day, and end without being deleted; the end removes site access, and tests confirm assignment history is unchanged. Since T3, an approved week still exports with the worker's name after their engagement ends and the site is archived.
