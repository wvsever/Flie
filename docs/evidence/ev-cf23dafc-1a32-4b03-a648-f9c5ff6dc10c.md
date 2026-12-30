# A supplier's credit note that was paid back (BC70), and photos when the signal returns

[Back to the release evidence index](../test-and-release-evidence.md)

## EV-cf23dafc-1a32-4b03-a648-f9c5ff6dc10c

**A supplier's credit note that was paid back (BC70), and photos when the signal returns**

**Owner** — Engineering

**Results, 30 December 2026** — Local only, invented data. Hosted CI for the pull request is the authoritative result.

- **Server:** `supplier-settlements-api.test.ts`: a credit note paid back in part, the rest set off, never more than the credit note, no payment or other credit note as its source, a replay and an undo.
- **Page:** `money-pages.spec.ts`: only a day and an amount are asked for a credit note.
- **Browser:** `office-money.spec.ts` on phone and desktop sizes, with an accessibility check.
- **Photos:** `photo-queue.spec.ts`: an upload that fails just after the signal returned is tried again every second for five seconds ([ADR 0007](../adr/0007-offline-outbox.md)).
- **Not covered:** a real phone or camera, and a native speaker's review of the Dutch and French texts.
