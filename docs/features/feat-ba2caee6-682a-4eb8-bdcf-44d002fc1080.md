# Work orders

[Back to the feature index](../features.md)

## FEAT-ba2caee6-682a-4eb8-bdcf-44d002fc1080

**Work orders**

Assigned task, status, notes and completion evidence; signatures deferred pending consent/legal design

**Delivery tickets** [F1](../implementation-plan.md#ticket-f1). [Specification](../functional-specification.md).

**Acceptance scenario** — Complete an assigned order and verify a stale edit raises a conflict.

**Status** — Partly implemented (F1 first slice, [ADR 0009](../adr/0009-work-orders.md)). Assigned task, status and a completion note work: an administrator creates and assigns orders on the site page, the worker starts and completes them on Today, also offline, and the site's supervisor accepts them or sends them back with a reason. A change from an outdated screen is refused and the latest version is shown, as the browser test checks. Photos are added as completion evidence ([FEAT-c8d62f85-f522-4a7f-9bee-233af0d11cc4](feat-c8d62f85-f522-4a7f-9bee-233af0d11cc4.md)), and material used is booked on the order ([FEAT-7dcd139a-7ff5-4eef-9b77-67100766aada](feat-7dcd139a-7ff5-4eef-9b77-67100766aada.md)). The customer can sign completed work ([FEAT-5a594b16-e9cc-470b-9356-3538277c7440](feat-5a594b16-e9cc-470b-9356-3538277c7440.md)).
