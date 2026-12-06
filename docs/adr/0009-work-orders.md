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
- **Online only for now.** Work-order actions need a connection. Today shows the last list the device saw when offline, but does not queue work-order actions in the time outbox ([ADR 0007](0007-offline-outbox.md)). Superseded for the worker's own actions by the [amendment below](#amendment-offline-actions-30-november-2026).

## Consequences

Stale screens and repeated requests cannot silently overwrite newer work. Offline work-order actions, the planner view with dated shifts and schedule revisions, attachments and signatures are later F1 and F2 slices.

## Amendment: offline actions, 30 November 2026

- **The worker's two actions wait offline.** **Start** and **Mark complete** on Today go into the same outbox as time taps ([ADR 0007](0007-offline-outbox.md)), with a fresh mutation ID, the version they build on and the note. Today shows them at once, marked as waiting. A completion made after an offline start carries the version the start will produce, because every change increments it by one. Assigning, accepting and sending back stay online.
- **In the order they were made.** The outbox sends actions in capture order. The server takes photos only while an order is in progress, so a photo waits for the order's actions made before it, and a completion waits for the photos taken before it. Time taps behind them are not held up.
- **Refusals stay on the order.** A refused action, for example because the supervisor changed or reassigned the order meanwhile (`stale-version`, `invalid-transition`), is shown on its order in words, with the worker's note. **Try again** fetches the order and sends the same action and note against its current version; **Discard** drops it. A refusal for an order that left the worker's list is shown at the top of the card, by title.
- **The server decides.** The local view applies a waiting action only to the version it was made against and is only a display; the server checks the role, the assignment, the transition and the version again, unchanged.

## Note: a worker's work orders show only what the company uses (6 December 2026)

[ADR 0045 amendment of 6 December 2026](0045-company-choices.md#amendment-what-a-workers-phone-shows-6-december-2026): material booking and the customer's signature on a worker's work orders are company choices, off by default; photos and Start and Mark complete stay. Without an order, a refusal or a notice, Today shows no work-order card. The server accepts a booking or signature whatever the choice.
