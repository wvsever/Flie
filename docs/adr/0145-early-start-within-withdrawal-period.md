# ADR 0145 — A customer's request to start within the withdrawal period

Status: the owner accepted ticket [BC79](../belgian-construction-plan.md#ticket-bc79) on 24 December 2026, with BC80 to BC84 and BC86 to BC93. The details here were chosen by the agent on 2026-12-24 and have not been put to the owner one by one. Built locally with synthetic data; nothing is deployed. Migration `0198_early_starts.sql`.

## Context

A private customer who signs at home can withdraw for fourteen days. Work in that period is allowed, but without the customer's written request to start, a customer who withdraws bears no cost for it. [ADR 0087](0087-private-customer-contract-checks.md) already keeps the contract's facts and the last day.

## Decision

- **Five more facts beside the contract checks of a quotation:** whether the customer called for an urgent repair (yes, no, ask the adviser), the day the withdrawal information was given, the day the customer asked to start early, the day the customer withdrew, and the share of the work done that day. They are facts about the contract, for administrators only, and go with the quotation.
- **One page to print and sign:** the request to start, and that the right to withdraw ends once the work is fully done.
- **One line in the plan and in the ready-to-start check** for a site planned inside the period without a recorded request, or without a day for the withdrawal information. Nothing is blocked. A supervisor does not get it, because contracts are the office's.
- **After a withdrawal, a sheet** with the last day to pay back and, only when the request and the information were recorded in time and the office typed the share, that share of the total price. Otherwise the sheet names no amount and says why.
- **Flie classifies nothing.** Urgent repair and "new building or substantial conversion" are answered by the office; "ask the adviser" keeps the right to withdraw.
- **Always on.** It asks for no new personal data beyond ADR 0087, so there is no company choice.

## How the texts are read

Not checked by a specialist. Source: `economic-law-code-2013`.

| Text | Reading |
| --- | --- |
| Art. VI.65, § 2 | The company asks for the customer's express request on a durable medium, and for the acknowledgement that the right ends after full performance |
| Art. VI.67 and VI.68 | Fourteen days from signing. Information given later, within twelve months, starts fourteen new days from that day. Without it, twelve months more |
| Art. VI.70, § 1 | Paid back within fourteen days after the company was told. Flie never moves this day to a later one |
| Art. VI.71, § 3 | A share of the total price in proportion to the work done. If the total price is excessive, the market value counts instead; the sheet says so |
| Art. VI.71, § 4, 1° | No cost without the request, or without the information |
| Art. VI.73, 8° | No right to withdraw for an urgent repair the customer called for; it stays for extra work |

## Limits

- *Changed on 24 December 2026, see the amendment:* the plan line looked only at contracts signed, or informed, in the last 21 days.
- Only a quotation whose project is linked to the planned site can show the line.
- Work that counts mostly as a sale of goods, whose period starts at delivery, is not covered.
- No official model exists for the request. The wording, and the Dutch and French texts, need a specialist and a native speaker.

## Alternatives considered

- **Blocking the shift.** Rejected: the work is allowed; the company bears the risk.
- **An amount when the request is missing.** Rejected: the text gives the customer the work without cost in that case.

## Amendment, 24 December 2026: the information was never given

Accepted by the agent within [BC79](../belgian-construction/bc79.md). No migration and no new record.

- **One more line in the plan and in the ready-to-start check.** After the first fourteen days, and until twelve months after them, a shift on the contract's site shows that no day is recorded for the withdrawal information, until when the customer can withdraw, and that giving the information now leaves fourteen days from that day (art. VI.68). Within the first fourteen days the lines stay as they were.
- **It says nothing about the request to start.** Without the information the customer bears no cost, whether or not they asked to start (art. VI.71, § 4, 1°, a).
- **The office clears it** by recording the day of the information. Like the other lines it blocks nothing and only administrators see it.
- **The server gives contracts signed in the last 387 days** while that day is empty: a year, and the 21 days the shorter period may take. At most the newest 500 contracts.

Whether the right also ends earlier because the work was fully done was not decided: the line stays until the year is over or the day is recorded.
