# Materials booked on work orders as an append-only ledger with reversals

[Back to the decision index](../decisions.md)

## D-2a4f1c7d-ec4b-464e-bbfd-004e6cd0f106

**Materials booked on work orders as an append-only ledger with reversals**

**Status** — Accepted by the project owner, 2 December 2026. Implemented locally with synthetic data.

**Decision and reason** — Material used on a work order is booked as rows of item, quantity in thousandths and a unit from a fixed list, while the order is in progress or completed. A row is never edited or deleted by a person; a mistake is undone by a reversal row with the opposite quantity, once, and a reversal is never reversed. The assigned worker books, also offline through the outbox, and undoes their own rows; the site's supervisor and administrators book and undo any. Booking does not change the order's version, so queued work-order actions still apply. The ledger stays auditable and simple to bill from later, without prices, stock or suppliers.

**Alternatives considered** — Editable lines with a change history, which make totals depend on the history being read correctly; quantities as decimals, which bring floating-point rounding into a ledger; booking on accepted orders, which needs the signed revision model first.

**Affected tickets** — E1, C5.

**Owning detail** — [ADR 0026](../adr/0026-materials-ledger.md)
