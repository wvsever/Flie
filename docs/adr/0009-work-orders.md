# ADR 0009 — Work orders

Status: accepted for the first slice of ticket F1, 29 November 2026. Register entry: [D-c2d3ab65-d4a1-4776-9298-0711e3c034eb](../decisions-details.md#d-c2d3ab65-d4a1-4776-9298-0711e3c034eb).

## Context

Crews need to know what to do at a site, and supervisors need to see that it was done. Two people can look at the same order on different phones, a phone can repeat a request after a lost answer, and a worker must not see or change work at sites they are not on.

## Decision

- **One order, one site, one person.** A work order belongs to one worksite, has a title, an optional description and a planned local date, and is assigned to at most one worker. A draft has no one on it; every later state has an assignee. The database enforces this.
- **States.** Draft → assigned → in progress → completed → accepted. An administrator may reassign an order nobody has started. A reviewer may send completed work back to in progress, with a reason; accepted is final.
- **Who acts.** Administrators create, edit and assign. Only the assigned worker starts and completes, and only while their worker record is active. Accepting and sending back is for an administrator or the site's supervisor today, never on one's own work (`self-acceptance`). An order can be assigned only to a worker assigned to the site on its planned date. Title, description and date can change only before work starts.
- **Visibility.** Administrators see every order; supervisors see orders at the sites they supervise today; workers see their own orders. Anyone else gets 404, so another person's order ID reveals nothing.
- **Versions.** Each order carries a version that every change increments. Each change names the version the person saw. If the order moved on, the change is refused as `stale-version` and the app reloads the latest version and says so. The database update is conditional on the version, so two simultaneous changes cannot both apply.
- **Replays.** Each change carries a client mutation ID that becomes the primary key of an append-only `work_order_changes` row. Repeating it returns the current order with `replayed: true`. The same ID for another action or order is refused as `mutation-reused`. Creation uses the client's order ID the same way. Each change also writes an audit event.
- **Online only for now.** Work-order actions need a connection. Today shows the last list the device saw when offline, but does not queue work-order actions in the time outbox ([ADR 0007](0007-offline-outbox.md)).

## Consequences

Stale screens and repeated requests cannot silently overwrite newer work. Offline work-order actions, the planner view with dated shifts and schedule revisions, attachments and signatures are later F1 and F2 slices.
