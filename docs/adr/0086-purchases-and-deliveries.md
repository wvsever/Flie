# ADR 0086 — Purchases and deliveries: requests, orders and delivery notes

Status: accepted by the agent on 23 December 2026 for a first slice of ticket [BC13](../belgian-construction-plan.md#ticket-bc13) under [D-5976a360-08f0-45f3-8a76-b0a6ea58eac6](../decisions-details.md#d-5976a360-08f0-45f3-8a76-b0a6ea58eac6). Built locally with synthetic data; nothing is deployed. Register entry: [D-5afba837-6dcf-4cd2-a7db-bdd99e1ce606](../decisions-details.md#d-5afba837-6dcf-4cd2-a7db-bdd99e1ce606). Migration `0121_purchases.sql`.

## Context

BC13 asks that a foreman requests material from the phone, the office orders it from a supplier, whoever takes the delivery records what arrived with a photo of the note, and Flie shows the differences per project. Matching the supplier's invoice needs received invoices ([BC38](../belgian-construction-plan.md#ticket-bc38)), which came later on 23 December 2026; see the amendment below.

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

- Sending an order to a supplier (by e-mail since 28 December 2026: [ADR 0190](0190-letters-by-email.md)), prices with VAT, partial prices per delivery, and booking a delivery as material used on a work order (built since: see the last amendment).

## Amendment: the supplier's invoice (23 December 2026)

Accepted by the agent on 23 December 2026, on the same grounds as above: no new kind of personal data, and no legal rule as a block. Migration `0149_supplier_invoice_orders.sql`. It builds on received invoices ([ADR 0080](0080-supplier-invoices.md)).

- **A person chooses.** An administrator picks the order a received invoice or credit note belongs to and types the quantities it charges. The page lists the supplier's own orders first and proposes nothing: ADR 0080 stores no invoice lines, so there is nothing to read them from. A document belongs to one order; an order can have several documents.
- **The server compares.** Per order line, everything invoiced less everything credited is set against what arrived. The document's amount without VAT is set against its quantities at the order's prices, with one cent per line for rounding. While a price is missing the page says that the amount was not compared.
- **Unapproved until a person approves it.** Every matched document starts unapproved. Approving one that differs needs a reason. Changing the order or the quantities makes it unapproved again, and an approval can be taken back. A later delivery or credit note changes the comparison shown, never a decision already made.
- **Nothing follows from it.** Approving pays, books and blocks nothing. **Before a payment** does not look at it.
- **Administrators only**, because it shows prices. A supervisor's list of purchases carries no invoices. **Purchases** shows an administrator the invoices not approved yet, and each order its documents.
- **Records.** The audit trail says that a document was matched, approved, reopened or taken off its order, without the supplier, number, amount or reason. The match goes with its invoice when that is removed or its retention period ends. An order deleted by its own period takes its matches with it; the invoice stays.
- **Not in this slice:** an invoice that covers several orders (built since: see the next amendment), reading quantities from a file (built since: see the last amendment), prices per delivery, and a role for approvers other than administrators.

## Amendment: an invoice over several orders (25 December 2026)

Accepted by the agent on 25 December 2026, on the same grounds: no new kind of personal data, and no legal rule. Migration `0275_supplier_invoice_more_orders.sql`. Suppliers often send one invoice a month.

- **Up to twenty orders per document, each once.** An administrator adds the other orders on the same page and types what the document charges on each.
- **Quantities per order, one amount.** What was invoiced on an order is compared with what arrived on that order. The amount without VAT is compared with all quantities at their own orders' prices. A price missing on one order leaves the whole amount not compared.
- **One approval.** The document is approved as a whole, and leaving out or adding an order opens it again. **Purchases** names it under each of its orders and once among the invoices not approved yet.
- **Storage.** The first order stays in the tables of migration 0149, so the previous Worker still runs on the new schema; it would show the first order only. The requests and answers of the page's own endpoints changed shape, so a page opened before an update must be reloaded.
- **Limits.** When the first order is deleted by its own period, the whole match goes; when another one is, only its lines go. In the cost overview a document still counts for the one project it is linked to.

## Amendment: quantities from the invoice file (26 December 2026)

Accepted by the agent on 26 December 2026, on the same grounds: no new kind of personal data, and no legal rule. No migration and no new endpoint. Typing every quantity of a long invoice was the slowest part of matching it.

- **Read on the device, never sent.** After choosing the orders, an administrator can open the invoice's XML file (UBL, as Peppol carries it). A PDF cannot be read. Flie still stores no invoice lines ([ADR 0080](0080-supplier-invoices.md)).
- **Only the document on the page.** A file with another number, kind or supplier number is refused, and the message names what it is.
- **Equal lines are proposed, the rest is chosen.** A line counts for an order line when name and unit are the same and only one order line fits. For every other line a person picks the order line or leaves it as not ordered. A line in another unit that Flie knows is not offered, because Flie converts nothing.
- **Filled in, not saved.** Lines for the same order line are added up, corrections below zero included. The quantities appear in the form, and the office checks and saves them as before.

## Amendment: a delivery booked as material (28 December 2026)

Accepted by the agent on 28 December 2026, on the same grounds: no new kind of personal data, and no legal rule. No migration. A worker typed the item, unit and quantity on the work order again, although the delivery already held them.

- **Offered, never booked by itself.** What arrives is not what is used. When a person opens **Book material** on a work order, the form lists what arrived of the orders made for that work order. **Take over** fills in the item, quantity and unit, and the person lowers the quantity when some is left.
- **Counts once.** `GET /work-orders/{id}/deliveries` gives each delivered line the id its booking takes, derived from the work order, the delivery and the line. The ledger refuses a second row under the same id ([ADR 0026](0026-materials-ledger.md)), so two phones cannot book the same line twice, also offline. A line in the ledger, or waiting on this phone, is no longer offered.
- **Typed by hand before.** The list says how much of the same item and unit is already booked, because Flie cannot know whether that was this delivery.
- **Who.** Whoever may see the work order. The answer holds no price, no note and no name of who recorded the delivery.
- **Limits.** An order made for the site, without a work order, is not offered. A line that was undone is booked again by hand. Withdrawing a delivery leaves the material booked from it, so a person undoes that too. Offline the list is empty and material is typed as before.

## Amendment: the same again (28 December 2026)

Accepted by the agent on 28 December 2026, on the same grounds: no new kind of personal data, and no legal rule. No migration and no new endpoint. Sites use the same material week after week, and every line was typed again.

- **Order again.** An administrator starts a new order from any order on the page. Supplier, company number, site, items, quantities, units and prices are filled in. The reference, the days, the work order and the request stay behind, because they belong to the earlier order. The form says to check the prices.
- **Ask again.** Whoever asks for material can put the lines of a finished request in the form. They come below what is typed already, so nothing typed is lost; the site is taken over only when the form was empty. When the lines do not fit in one request, nothing is added.
- **Filled in, not sent.** A person still checks and saves. The new order or request keeps no link with the earlier one.
- **Corrected with it.** The form offered the work orders of a site only after somebody chose the site, so the first site showed none. They are now there at once.
- **Limits.** Only what the chosen period shows can be repeated. A site that is no longer active is not filled in; the form then stands on the first site.
