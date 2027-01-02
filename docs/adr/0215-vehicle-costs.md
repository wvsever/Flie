# ADR 0215 — What a vehicle costs per year

Status: accepted by the agent on 29 December 2026, within [BC45](../belgian-construction/bc45.md) and the owner's words of 24 December 2026 that Flie should cover as much of the administrative burden as possible. Built locally with synthetic data; nothing is deployed.

## Context

Flie knows a company's vehicles, their papers, trips, loads and fines, but not what they cost. Fuel, repairs, insurance and tax arrive as separate invoices, and the office adds them up per van by hand when it has to decide whether to keep one.

## Decision

- **One line per invoice or receipt**, in the office's plain registers ([ADR 0137](0137-office-registers.md); table `vehicle_costs`, migration 0318): the vehicle, the kind (fuel or charging, servicing and repairs, tyres, insurance, tax and tolls, inspection, lease or hire, other), the day, the amount, and optionally the odometer reading and a supplier or invoice number.
- **Administrators only.** No company choice: the page stays empty until somebody types a line.
- **The page adds up** per vehicle and calendar year, the most expensive first, and makes a CSV file on the device.
- **A distance, not a cost per kilometre.** From two readings in a year Flie shows the distance between the lowest and the highest. The costs of a year and the kilometres between two readings do not cover the same days, so Flie divides nothing.
- **The amount is what the company counts**, without the VAT it gets back. Flie works out no VAT, deductible part or benefit in kind.
- **No person.** The form asks not to type a worker's name; who had the vehicle stays with its assignments. The audit names the vehicle and kind only.
- **Deleted** by an administrator, under ended-record retention by its day, and with its vehicle.

## Consequences

- At most 10,000 lines; the page says so when it is full.
- A Worker rolled back to the previous version ignores the table; deleting a vehicle still takes its lines along.

Reading a fuel card's file: see the third amendment of 31 December 2026. Money back: see the amendment of 31 December 2026. Taking a line over from an invoice or receipt: see the amendment of 30 December 2026.

## Alternatives considered

- **Linking supplier invoices to a vehicle.** One fuel card invoice covers many vehicles, and not every company records its supplier invoices in Flie.
- **Working out the cost per kilometre from trips.** Trips are only those a driver recorded, so the answer would be too high without saying so.

## Amendment, 29 December 2026: the next service

A vehicle can carry **when its next service is due**: a day, an odometer reading in its own unit, or both (migration 0319, two optional columns on `vehicles`). An administrator types them on **Vehicles** from the garage's advice; Flie knows no interval and works out neither.

The **Overview** names an active vehicle when the day is within the reminder period the company set for permits and papers or has passed, or when the last trip recorded in Flie is within 1,000 of the reading or beyond it. The margin of 1,000 is Flie's own choice. Without trips there is no reading to compare, so only the day counts. The Overview now reads the vehicles also for a company that records no papers.

It is a reminder only: nothing blocks a trip or an assignment, workers and supervisors do not see it, and no person is named. After the service the office types the next one; the invoice goes under **What vehicles cost**.

The **weekly office e-mail** ([ADR 0137](0137-office-registers.md)), where the company switched it on, counts these vehicles by the same rules: a number only, no vehicle. The count joins the statement that reads the others, so the nightly run makes no extra call.

The service history on paper: see the amendment of 2 January 2027. Using the readings typed with costs: see the second amendment of 31 December 2026.

## Amendment, 30 December 2026: a line taken over from an invoice or receipt

On **What vehicles cost** an administrator can start a line from what Flie already holds: supplier invoices ([ADR 0080](0080-supplier-invoices.md)) and approved receipts ([ADR 0037](0037-expense-receipts.md)) of the last year. The two lists are read only when asked for. Choosing one fills in the day, the amount and the supplier with the invoice number; the administrator chooses the vehicle and the kind, and saves.

- An invoice gives its amount **without VAT**. A receipt gives what was **paid**, and the page asks to take off the VAT the company gets back. Credit notes are not offered (they are since 31 December 2026).
- A worker's name and the words they typed with a receipt are **never copied**.
- **Nothing is linked**, on purpose: one invoice can cover several vehicles, so it can be chosen again for the next one, with that vehicle's share. A choice that has a line of the same day with the same supplier and number says it looks recorded already; a receipt without a supplier is compared by its amount. It is a hint, and blocks nothing.
- No migration, no new route and no new personal data.

Not built: comparing a receipt with a supplier invoice here (**Supplier invoices** does that).

## Amendment, 30 December 2026: one invoice over several vehicles

A leasing company or fuel card often sends one invoice for all vans. The office had to work out itself what was left for the next one. Now the list says how much of an invoice is recorded already, and choosing it again fills in **what is left**, with the kind of a line saved before. After a line is saved, the page says what is not with a vehicle yet, with a button for the next vehicle, or that the whole invoice is divided.

- **Still nothing is linked.** The lines of the same day with the same supplier and number are added up. A line whose day or note was changed is not found; the full amount is then filled in, as before.
- **Invoices only.** A receipt holds VAT and its line may not, so what is left of it is not known.
- Flie does not divide by itself: each vehicle's share is for the office. More than the invoice can be recorded; nothing is blocked.
- Accepted by the agent. Administrators only; no migration, no new route and no personal data.

Evidence: [EV-55137d5c-1645-41b7-9a53-5ef3f8df6817](../evidence/ev-55137d5c-1645-41b7-9a53-5ef3f8df6817.md).

## Amendment, 31 December 2026: money back

Until now the office had to lower the amount of an invoice for a credit note. That does not work for a refund of insurance or tax in a later year, and the line no longer matched its invoice.

- **A line says whether it is a cost or money back** (`entry`, migration 0358). The amount stays zero or more, and the page takes money back off the kind, the vehicle's total and the year, on the day of the credit note or refund. In the file the amount is below zero.
- **A supplier's credit note already in Flie can start the line,** in its own group, and can be divided over vehicles like an invoice. Flie does not look for the invoice it belongs to.
- **Lines from before** hold no answer and count as a cost.
- **Rollback.** The previous Worker ignores the column and counts money back as a cost, so its totals are too high until the new version is back.
- Accepted by the agent. Administrators only; no new route and no personal data.

Evidence: [EV-d60c6d38-f40a-4746-a622-37e733935211](../evidence/ev-d60c6d38-f40a-4746-a622-37e733935211.md).

## Second amendment, 31 December 2026: readings typed with costs count for the next service

A company that records no trips had only the day to go by, although it often types the odometer reading with a fuel or garage invoice.

- **The higher of two readings counts:** the last trip recorded in Flie, or the highest reading typed under **What vehicles cost**. The Overview and the weekly office e-mail use the same rule, with the same margin of 1,000.
- **Vehicles shows the reading typed with a cost** when it is higher than the last trip's, so that an administrator sees why a reminder appears and can find a typing error. A reading typed too high gives a reminder too early until that line is corrected.
- **Trips do not change.** A driver's form still starts from the last trip, and neither drivers nor supervisors see the reading from the costs.
- Accepted by the agent. No migration, no new route and no personal data; `GET /vehicles` (administrators) carries one more field.

Evidence: [EV-9e2285a1-e601-4001-a4c7-fd4d73ec6655](../evidence/ev-9e2285a1-e601-4001-a4c7-fd4d73ec6655.md).

## Third amendment, 31 December 2026: a fuel card's file

A fuel card's invoice covers all vans, and the office typed every van's share by hand. Card, charging and toll companies offer a CSV file with it.

- **Read on the device.** A page of its own, **Costs from a fuel card file**, reads the file in the browser with the reader of the bank's CSV files ([ADR 0178](0178-matching-a-bank-file.md)). It proposes a column for the day, the plate, the amount without VAT, the odometer and the currency by their names; the office checks them. Flie claims to know no company's file. An amount or day that can be read in two ways is refused.
- **One line per vehicle and month**, on the month's last day in the file, with the last reading typed at the pump. Single purchases are not kept: they would fill the register and show where and when somebody drove.
- **No driver, card, place or time is stored or shown.** The list of columns shows names only, without an example. A plate or card that matches no vehicle in use is shown, so that the office can choose the vehicle; that choice is not remembered (it can be since 1 January 2027, see below).
- **Twice the same.** A line with the same vehicle, kind, day and amount is shown as recorded and is not saved again. When the month has other lines of that kind, the line says so and starts unticked.
- **Corrections** are taken off the month; a month below zero becomes money back.
- Accepted by the agent. Administrators only; no migration, no new route and no personal data.

Not built: Excel files. Comparing the file with the invoice: see the last amendment.

Evidence: [EV-20ed7da2-0c84-4aef-a60f-46edb498185d](../evidence/ev-20ed7da2-0c84-4aef-a60f-46edb498185d.md).

## Amendment, 1 January 2027: a card stays with its vehicle

Many files name a card and no plate. The office then chose the same vehicles again every month.

- **Only when asked.** Under **Which vehicle is this?** the office can tick that Flie remembers the vehicles it chose. The tick starts off for every file, because some cards move between vans. It takes effect when the lines are saved.
- **A fingerprint, not the number** (`vehicle_cards`, migration 0361). The browser makes a SHA-256 of the value, without its spaces and capitals, and sends that and the vehicle. Somebody with the database could still test a number they guess, so it is protection against reading, not a secret.
- **The office sees what is filled in** and can choose another vehicle for one file. With the tick, the card goes to the new vehicle. A plate or name that Flie knows goes first, and a vehicle no longer in use is not filled in.
- **Remembered cards** are listed by vehicle with a button to remove each. They also go with their vehicle. The audit names the vehicle only.
- Accepted by the agent. Administrators only, at most 1,000 cards. The previous Worker ignores the table.

Evidence: [EV-8c5b3128-c165-410b-b9fc-1c13a16c78c9](../evidence/ev-8c5b3128-c165-410b-b9fc-1c13a16c78c9.md).

## Second amendment, 1 January 2027: the file beside its invoice

Nothing told the office whether a card company's file held everything it was billed, or whether it had chosen the column with VAT.

- **Costs from a fuel card file** says what the whole file comes to, rows without a vehicle included. On request it lists the supplier invoices of the last year ([ADR 0080](0080-supplier-invoices.md)) and compares the one chosen, without VAT.
- **Five answers:** the same; a difference that rounding explains, at most half a cent per row; the file equals the invoice with VAT, so another column is needed; the invoice is higher; the file is higher. The last two say where to look, such as a card fee or another period. Flie does not know the reason.
- **The supplier and number become the note** of the lines, unless the office typed one.
- **Nothing is linked, kept or blocked.** One invoice only; credit notes are not offered.
- Accepted by the agent. Administrators only; no migration, no new route and no personal data.

Evidence: [EV-8a787140-78c6-440d-83bd-913e30572e07](../evidence/ev-8a787140-78c6-440d-83bd-913e30572e07.md).

## Amendment, 2 January 2027: a vehicle's service history

A garage or a buyer asks what was done to a van. The office had to choose each year in turn and copy the lines.

- **What vehicles cost** lists one vehicle's servicing and repairs, tyres and inspections over all years, oldest first, with the odometer reading and the supplier or invoice number. A vehicle no longer in use can be chosen too.
- **One paper** with the same lines. The amounts are left off unless the office ticks them, because a buyer need not see them.
- **From the cost lines only.** Money back is left out. The paper says that work without an invoice, or from a period the company no longer keeps, is missing. A separate register would ask for the same work twice.
- Accepted by the agent. Administrators only; no migration, no new route, nothing stored and no personal data.

Evidence: [EV-09817484-cd8d-4f08-bc33-8c55af51573d](../evidence/ev-09817484-cd8d-4f08-bc33-8c55af51573d.md).
