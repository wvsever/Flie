# ADR 0219 — Dated rules for heating and cooling on a quotation

Status: accepted by the agent on 30 December 2026, for [BC98](../belgian-construction/bc98.md), which the project owner accepted that day. Built locally with synthetic data; nothing is deployed.

## Context

Whether a boiler may still be placed depends on the region, the building and the day the permit was asked. Whether a heat pump or air conditioner may still be put on the market depends on its kind, its power and its refrigerant. From 1 January 2027 this ends for air-to-water split systems up to 12 kW with a refrigerant such as R-32. Flie said something only on the work order, after the sale.

## Decision

- **A card on the quotation page**, for the office, shown only when a line mentions heating or cooling in Dutch, French or English. A quotation for tiles shows nothing.
- **Boilers:** the region (proposed from the project's sites when they agree), existing building, new building or major energy renovation, and the day the permit was asked. The rules are the Flemish Energy Decree, arts. 4.1.16/2 and 11.1/1.3, the Brussels energy code, art. 2.2.28, and the Walloon decree of 28 November 2013, art. 71/1.
- **Split heat pumps and air conditioners:** power and GWP from the label give the first day of Regulation (EU) 2024/573, annex IV, point 9. When the planned day of placing is on or after it, the card names the proof of art. 13(19) and who keeps it (art. 13(20)).
- **This part of the second slice came forward.** The ticket kept the European dates for a list of models. Typing two numbers from the label gives the same answer now, a few days before the first date.
- **Nothing is stored** and nothing is blocked. There is no migration and no personal data. The card also says what the customer or supplier should confirm in writing.
- **Flie never says that a device is allowed.** Without a rule it says that it found none in the texts it has. "Not known" is said for a Walloon new building, a label that is not filled in, and monobloc devices, because Regulation (EU) 2026/2486 has not been read.

## Not built

Keeping the answers with the quotation, the line "on the market before" on an appliance, and monobloc dates.

## Consequences

Whether the heating or the cooling power counts is not settled in the text, and the card says so. The Brussels copy goes to 28 March 2025. The Brussels rule for new buildings counts "à partir du 1er janvier 2025" for a project with a permit request; the card reads that as requests from that day, and says that it is not clear when the request is older but the boiler is placed after it. From one year after a European date, a supplier also needs proof to pass a device on (art. 11(1)); the card asks for that document in every case. This is an AI reading; no lawyer checked it. The Dutch and French texts need a native speaker's review.

Evidence: [EV-03941930-1788-4581-9638-6d3c9548525d](../evidence/ev-03941930-1788-4581-9638-6d3c9548525d.md).

## Amendment, 1 January 2027: a company list of models

Accepted by the agent within [BC98](../belgian-construction/bc98.md).

- **Heat pumps and air conditioners you offer**, a page linked from **Quotations** and from the card, for administrators. Each model is typed once from its label: name, kind, rated power, refrigerant and GWP. What is not known stays empty.
- **One of the office's plain registers** ([ADR 0137](0137-office-registers.md); table `heat_pump_models`, migration 0359), one line per name. No personal data and no price, so there is no company choice.
- **The European date is worked out each time, never stored**, with the same rules as the card, so a corrected rule counts for every model at once. A monobloc says "not known".
- **On a quotation** the office chooses a model and the card fills in kind, power and GWP. They can still be changed there; the quotation itself keeps none of it.
- **Rollback:** the previous version ignores the table.

Rejected: reading the model from a line's words, because a name in a description is no proof of the device. Evidence: [EV-6a76e382-704c-4f45-a149-8f3c375e727c](../evidence/ev-6a76e382-704c-4f45-a149-8f3c375e727c.md).
