# ADR 0007 — Offline outbox and offline grace

Status: implemented for ticket T2 and accepted by the project owner on 29 November 2026, including the 14-day offline grace and the handling of drafts after sign-out. This closed open question [Q-7fad07ed-5906-41c7-b36f-084d1cbc1649](../open-questions-details.md#q-7fad07ed-5906-41c7-b36f-084d1cbc1649). Register entry: [D-f9fa68e0-04ff-4c1b-a475-729dc04eff40](../decisions-details.md#d-f9fa68e0-04ff-4c1b-a475-729dc04eff40).

## Context

Field workers often have no signal when they arrive on site. One-tap **Start work** must work offline ([D-6b34c947-6d77-4aea-a314-2b82c337eb49](../decisions-details.md#d-6b34c947-6d77-4aea-a314-2b82c337eb49)), without losing, duplicating or silently backdating time ([ADR 0006](0006-internal-time-events.md)). Browser storage is not a vault, and phones are sometimes shared.

## Decision

- **Outbox first.** Every time action, including linking a pending site, is written to an IndexedDB outbox on the device before any network attempt. Each entry keeps its client mutation ID, request body, capture time, account and queue position. The app shows the action at once by applying waiting actions over the last known server state.
- **Sending.** The outbox sends in queue order on app start, on the browser's `online` event, after each tap and when the person taps **Send now**. A network failure or server error stops the run and keeps everything. A confirmed or replayed action is removed. A refused action (409 or 422) is kept as *rejected*, shown with its reason, and can be discarded; it is never retried automatically. A 401 keeps the actions and asks the person to sign in again.
- **Exactly once.** A resend uses the same mutation ID and body, so a response lost after the server committed becomes a replay, not a second event.
- **Offline grace.** The last member the server confirmed is remembered on the device for 14 days, the same as the server session. When the app opens offline within that time, it opens Today for that member. The server still authorises every action when it is sent, so a deactivated member's actions are refused.
- **Account scope.** Outbox entries, cached views (today's sites, today's time, site labels) and the remembered member are keyed by account. Another member signing in on the same device sees none of them.
- **Sign-out.** If actions are waiting, the app warns before signing out. The actions are kept for that account and sent when the same member signs in again. Cached views and the remembered member are cleared.
- **Storage refused.** If IndexedDB is unavailable, the app falls back to memory and says that waiting actions are lost when the app is closed.

## Consequences

A worker can start, pause and stop with no signal, close the app, and have the actions sent later, at most once each. Late actions are still subject to the 7-day window and ordering rules in ADR 0006, so a phone left offline too long produces rejected actions for a supervisor to correct (T3). Anyone who picks up an unlocked phone within the grace period can record time as the remembered member. That is the shared-device risk [K-498defbb-8d00-437f-a994-b2f989101601](../risks-details.md#k-498defbb-8d00-437f-a994-b2f989101601), and shared devices need their own mode (C2). Background sync is not used because it is unavailable on iOS.

## Amendment, 27 December 2026: a first page that cannot open is loaded once more

Accepted by the agent. In repeated local runs Chromium dropped one of the app's own scripts right after a reload in 7 of 308 openings (`net::ERR_ABORTED`), online as well as offline and with every file in the service worker's cache. The router then had no page to show and the screen stayed blank until someone reloaded it. Why the browser drops the request is not known.

- When the very first navigation fails, the app reloads itself once, and not again within 30 seconds, so a lasting fault cannot loop.
- Once a page showed, nothing reloads by itself: what someone is typing stays.
- With the change, 140 of 140 openings in the same kind of run succeeded. A dropped messages file was not covered: the page then opened with its text keys. Asking for it once more in the same page was tried and left out: it worked in about 170 local tries but failed on hosted CI on both the phone and the desktop size, for a reason not found.
- **28 December 2026:** a dropped messages file on the first page now also makes the app reload once, under the same 30-second limit. If it fails again, the page opens with its text keys. This followed a hosted browser test that waited in vain for a button after a reload; a dropped messages file fits what it showed but was not proven, and 60 local repeats all passed.

## Amendment, 30 December 2026: trying again just after the signal comes back

A browser reports that the signal is back a moment before its network answers. The outbox then tried once, failed, and kept the record on the phone until the person opened a page or tapped again. Reproduced with a request that fails right after the reconnect; the browser test for a weather stop failed the same way on hosted CI.

- **For five seconds after the signal comes back,** a send that failed is tried again every second. The server treats a repeat of the same action as a replay, so nothing is recorded twice.
- **After that a failed send waits,** as before, for the next page, tap or reconnect.
- **Photos** have a queue of their own; it tries again in the same way.

## Amendment, 2 January 2027: the time card leaves a work-order action to its order

When a worker pressed "Start" on a work order, the time card above it said that an action was waiting and took that line away once the server had answered. On a phone the order's next button then moved some 150 pixels, and a press at that moment did nothing. A hosted browser test failed that way; with the browser's own scroll correction off, as on an iPhone, it fails every time.

- **On its first try** a work-order action shows as waiting on its own order only, below the buttons, where nothing moves.
- **Once sending it failed,** the time card counts it too and offers "Send now", as before. Everything else that waits shows there at once, as before.
- The button to hand in the week no longer hides while only a work-order action waits; it holds no hours.
