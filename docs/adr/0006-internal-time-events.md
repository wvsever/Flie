# ADR 0006 — Internal time events

Status: accepted for ticket T1, 29 November 2026. Register entry: [D-d54f7b14-51ab-4772-b3f7-de81a2ca337a](../decisions-details.md#d-d54f7b14-51ab-4772-b3f7-de81a2ca337a).

## Context

Workers start, pause and stop work from phones that lose connection, retry requests and sometimes run on two devices. Recorded time must never be duplicated, silently reordered or backdated. It must stay separate from statutory attendance ([D-1f9fa928-0736-40d7-9424-54eb53c06cb6](../decisions-details.md#d-1f9fa928-0736-40d7-9424-54eb53c06cb6)).

## Decision

- **Immutable events.** `time_events` stores start, break, resume and stop with the device time (`occurred_at`), the server time (`received_at`), the recording member and an optional site, set on starts only. Events are never updated or deleted. Sessions, durations and the current state are derived from them.
- **Client mutation ID.** The client generates each event's UUID once and reuses it on retry. It is the primary key, with no expiry, so a replay weeks later still returns the original event (200, `replayed: true`). The same ID with a different payload, including from another worker, is refused as `mutation-reused` without revealing anything.
- **One coherent timeline.** Each worker's events carry a sequence number with a unique `(worker, sequence)` constraint. Of two devices appending at once, one wins and the other gets `timeline-changed`. A new event must be a valid transition (off → working ⇄ on-break → off) and must not be earlier than the last event (`out-of-order`). The device time may be at most 5 minutes ahead of the server and at most 7 days late; anything else needs a supervisor correction (T3). These windows are provisional.
- **Who records.** The worker is derived from the session, never the request body. They must be active and have an engagement on the event's local date, in the company time zone.
- **Site pending.** A start may have no site. The worker links it later with a separate `time_corrections` row (kind `link-site`, with its own mutation ID, at most once per start) and an audit event. The start time and the start event stay unchanged. Any open company site may be chosen; archived ones may not.
- **Time arithmetic.** Durations come from UTC instants, so overnight shifts and daylight-saving changes need no special cases. "Today" begins at local midnight in the company time zone, and a shift still open from before midnight is shown with today.
- **Site suggestions, not tracking.** **Use my location** makes one foreground position request when the worker taps it, with a 15-second timeout and coarse accuracy. Open sites are ranked on the device by distance from the cached site coordinates, and the nearest is only preselected. The position is neither stored nor sent, and nothing is recorded until **Start work**. A denied permission, a timeout or a missing position leaves the manual list as it was. The `Permissions-Policy` allows geolocation for the app's own origin only.
- **Site codes.** An administrator can print a QR code per open site. It encodes only `/?site=<id>`. Opening it preselects that site on Today and shows "Tap Start work to confirm"; it records nothing. A code for an unknown or archived site shows a notice and leaves **Start work** available with the site pending. The app has no in-app scanner, so it needs no camera permission: the phone's own camera app opens the link.
- **Not statutory.** The app says that this is internal working time and not an official attendance registration. No event triggers any government submission.

## Consequences

A retry is always safe, and two phones cannot create overlapping sessions. A worker whose phone clock is wrong, or who missed a tap, cannot fix it alone beyond the windows above. That is deliberate, and the review and correction workflow arrives in T3. Recording offline needs the outbox in T2: until then the app says plainly that nothing was recorded, and offers a retry that reuses the same mutation ID.
