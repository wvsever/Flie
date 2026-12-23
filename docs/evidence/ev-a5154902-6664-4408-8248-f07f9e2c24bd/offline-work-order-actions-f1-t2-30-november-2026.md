# Offline work-order actions (F1, T2), 30 November 2026

[Back to Security and privacy](../ev-a5154902-6664-4408-8248-f07f9e2c24bd.md)

**Results: offline work-order actions (F1, T2), 30 November 2026** — [ADR 0009 amendment](../../adr/0009-work-orders.md#amendment-offline-actions-30-november-2026). Local only, synthetic data, at commit `89c7753`. `npm run check` passed (exit 0):

- backend: 470 tests in 35 files;
- Angular: 122 tests in 25 files;
- workload: 2;
- smoke checks: 14/14;
- backup rehearsal: 17/17;
- bootstrap checks: 10/10;
- Playwright: 102.

The initial bundle is 298.50 kB.

| Check | Actual result |
|---|---|
| Start and complete offline | An Angular test answers both sends as unreachable. The order shows **In progress**, then **Completed** with the note, marked as waiting. On reconnect the start is sent with version 2, then the completion with version 3 and the note. |
| Replay after a lost answer | The resend carries the same mutation ID; a `replayed: true` answer clears the outbox. |
| Conflict with a supervisor's change | A `stale-version` refusal stays on the order as "Start was not accepted: the order changed meanwhile". **Try again** fetches the order and sends the same action against version 3. |
| Another worker's order | A 403 for an order that leaves the list is shown at the top of the card by title, with the permission message, until **Discard**. |
| Photo taken between an offline start and completion | An outbox test holds back the completion while an earlier photo waits; a time tap behind it is sent. A component test holds the photo until the start is answered, then uploads it. The browser test does start, photo and complete offline on mobile and desktop. On reconnect all three arrive, and the supervisor sees **Completed**, the note and the photo. |
| Found and fixed on the way | Two bugs, each fixed and tested:<ul><li>An online start was confirmed before the card noticed it waiting, so the card did not reload. A reload that failed offline then showed the order as assigned again. The card now reacts to a count of answered actions and keeps confirmed ones; a unit test fails without the fix.</li><li>One sync on reconnecting could fail while the connection settled, so the card now retries up to three times.</li></ul> |
| Throttled outbox | A 429 with `Retry-After: 30` keeps both taps, sends nothing for 29 s and sends both at 30 s. |
