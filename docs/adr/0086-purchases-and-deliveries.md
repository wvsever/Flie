# ADR 0086 — Purchases and deliveries: requests, orders and delivery notes

Status: accepted by the agent on 23 December 2026 for a first slice of ticket [BC13](../belgian-construction-plan.md#ticket-bc13) under [D-5976a360-08f0-45f3-8a76-b0a6ea58eac6](../decisions-details.md#d-5976a360-08f0-45f3-8a76-b0a6ea58eac6). Built locally with synthetic data; nothing is deployed. Register entry: [D-5afba837-6dcf-4cd2-a7db-bdd99e1ce606](../decisions-details.md#d-5afba837-6dcf-4cd2-a7db-bdd99e1ce606). Migration `0121_purchases.sql`.

## Context

BC13 asks that a foreman requests material from the phone, the office orders it from a supplier, whoever takes the delivery records what arrived with a photo of the note, and Flie shows the differences per project. Matching the supplier's invoice needs received invoices ([BC38](../belgian-construction-plan.md#ticket-bc38)), which are not on `main` yet.

Two questions decide whether the agent may accept this ADR:

- **Personal data.** The records name who asked, ordered and recorded, and a photo of a delivery note may show a signature. These are the same kinds of record as snags ([ADR 0040](0040-snag-list.md)) and receipt photos ([ADR 0037](0037-expense-receipts.md)), kept, exported and erased by the same rules. No location is kept beyond the site.
- **A legal rule as a block.** There is none. Nothing here states or enforces a legal duty.

## Decision

- **A request** (`purchase_requests`) names a site, an optional work order, an optional day and up to 30 lines (what, quantity in thousandths, unit). The site's supervisor of today or an administrator makes it, also offline through the outbox. It is open until an administrator marks it done or declines it with a reason, or whoever asked withdraws it.
- **An order** (`purchase_orders`) is recorded by an administrator, from a request or without one, with the supplier's name, an optional company number and reference, and an optional price per unit without VAT. A request can be ordered in parts: each order names the request's version, so two administrators cannot order the same request at once unseen. **Flie sends nothing to a supplier**; the page copies the order as text, without prices.
- **A delivery** (`purchase_deliveries`) says what arrived of each line, zero included, with an optional note number, remark and photo. An administrator, the site's supervisor of today, or anyone assigned to the site on the day of delivery records it. The phone chooses its id, so a resend returns the stored one, and the same note number on the same order is refused as already recorded. A mistake is withdrawn with a reason and recorded again; nothing is edited.
- **Closing.** An administrator closes an order, with a reason for a difference if they wish, reopens it, or cancels one of which nothing arrived. A closed order still accepts a delivery that was waiting on a phone; a cancelled one does not. Cancelling opens the order's request again.
- **Prices go to administrators only.** For everyone else the server sends no price, so no screen has to hide one. A worker also sees no names, remarks or photos of others' deliveries.
- **Differences are worked out in the browser**, per project: ordered, arrived, short or too many. Nothing arrived yet is no difference while the order is expected.
- **Screens.** **Purchases**, linked from the overview, for supervisors and administrators; **Record a delivery**, a page made for the phone; and a **Deliveries** card on a worker's Today, off until the company switches it on under **Settings → Company choices** ([ADR 0045](0045-company-choices.md)). The site diary lists the day's deliveries.
- **Retention, export and erasure.** A closed or cancelled order with its deliveries and photos, and a finished request, are deleted after the period the company keeps decided expense receipts, counted from the year they were closed; open ones are never deleted by age. Photos count in the storage budget. A person's export lists their requests and deliveries; erasing them deletes their remarks and photos and keeps the quantities under the former-member label.

## Assumptions

- Orders are the administrator's, because they commit the company's money and show prices. A role for buyers can follow if a pilot asks for it.
- Delivery notes follow the receipt period, because both are supporting documents of a purchase. A separate period can be added without changing the records.
- An item is free text; there is no catalogue, stock or supplier register.

## Deferred

- **The supplier's invoice.** "Receive an invoice for ten and keep it unapproved until a person resolves it" waits for BC38's received invoices and is BC13's next slice.
- Sending an order to a supplier, prices with VAT, partial prices per delivery, and booking a delivery as material used on a work order.
