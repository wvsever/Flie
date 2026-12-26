# ADR 0128 — Letters about traffic fines on company vehicles

Status: the owner accepted ticket [BC60](../belgian-construction-plan.md#ticket-bc60) on 24 December 2026 ("I want everything, but analyse the open items with subagents"). That answers owner item 197, which asked for a short record, for administrators only and with a short retention. That it is a company choice, off by default, the periods and everything else here were accepted by the agent that day under [D-5976a360-08f0-45f3-8a76-b0a6ea58eac6](../decisions-details.md#d-5976a360-08f0-45f3-8a76-b0a6ea58eac6) and have not been put to the owner in detail. Built locally with synthetic data; nothing is deployed. Register entry: [D-1911626c-faf3-4a3a-998b-56b040001a63](../decisions-details.md#d-1911626c-faf3-4a3a-998b-56b040001a63). Migration `0180_vehicle_letters.sql`.

## Context

A letter arrives with a plate, a day and an hour. Somebody must find out who had the van and answer within days; a company that does not answer a federal request risks €1,600 to €32,000 (Road Traffic Act, art. 29ter). A record that ties a worker to such a letter is about an alleged offence, which GDPR art. 10 protects. The [analysis of 24 December 2026](../open-items-2026-12-24/3-tenders-fines.md) has the sources.

## Decision

- **A company choice, off by default** (`vehicle_letters`): **Settings → Company choices → Traffic fines of company vehicles** ([ADR 0045](0045-company-choices.md)). While it is off nothing is listed, added or changed. The periods keep running, and a letter can still be removed.
- **What a letter holds:** vehicle, day and time of the facts, kind of letter, in whose name the plate is, the days sent, received and notified, a reference, the person the office confirmed, what the office did and when, and when a dispute closed.
- **What it never holds:** the offence, speed, place, amount, a photo, free text, guilt or payment. There is no search, list or count per worker.
- **"Assigned to", never "driver".** Whom the vehicle was assigned to and who recorded a trip that day is read from [Flie's own records](0021-vehicles-and-mileage.md) and never filled in as the person confirmed.
- **The browser works out the last day** and shows its article, or which day is missing. The Overview's reminder names the vehicle and the day only.
- **A draft answer** names the driver or the person responsible for the vehicle, with dots until the office confirmed somebody. Flie sends nothing.
- **Administrators only.** Each reading that returns a letter is audited (`vehicle-letters.viewed`); audit events hold a letter's id and version. The page prints the list of who has access, with a promise of secrecy (Act of 30 July 2018, art. 10, § 2).

## Privacy

- **The link to a worker ends** a number of days after the answer: 30 to 365, 90 by default. The name is deleted, and the letter no longer shows whom the vehicle was assigned to. It is not made again for that letter, also when the period becomes longer. A contested letter keeps the link until the office closes the dispute.
- **The letter goes** one to three years after the facts, three by default, whatever its state, with the audit events about it. Prosecution lapses after three years (Road Traffic Act, art. 68).
- **Export and erasure:** letters that name a person are in their export, also while the choice is off. Erasure ends the link for good.
- An open letter keeps the name until it is answered or the letter itself goes.

## How the texts are read

| Letter | Last day |
| --- | --- |
| Federal, company or leased plate | sent + 15 (Road Traffic Act, art. 67ter). The text does not say whether the day of sending counts; the page advises a day earlier |
| Wallonia | received + 15 (decree of 4 April 2019, art. 38) |
| Flemish low-emission zone | notified + 30 (decree of 27 November 2015, arts. 8/1 and 10) |
| Brussels low-emission zone | object within 30 days from the seventh day after sending, that day counted; pay within two months from it, also while objecting (Code of 2 May 2013, arts. 3.2.21 and 3.2.23) |
| Speeding fine from a Flemish municipality, company or leased plate | sent + 15: the fine is for a natural person, so the company is asked who drove (Road Traffic Act, arts. 29quater, § 2, 4° and 67ter) |
| Speeding fine from a Flemish municipality, a person's own plate | notified + 30 (Road Traffic Act, art. 29quater) |
| Municipal fine for parking | notified + 30, read in a judgment and in one municipality's rules, not in the Act of 24 June 2013 |
| Parking charge, other, and a federal or Walloon letter on a person's own plate | none, with the reason |

No rule read moves a last day off a weekend, so none is moved.

## For the owner or a specialist

Whether managing the company's own disputes (Act of 30 July 2018, art. 10, § 1, 1°) covers these letters; the 90 days and three years, which are the agent's; and whether erasure may end the link while a dispute runs.

## Not in this slice

The letter's file; sending the answer or using Justonweb; recovering a fine from a worker, which was not read. The weekly office e-mail counts letters that wait since [ADR 0171](0171-open-paperwork-reminders.md#amendment-24-december-2026-safety-tenders-vehicle-fines-and-inspections). No specialist validated the readings, and the Dutch and French texts need a native speaker's review.

## Alternatives considered

- **Filling in the worker from the assignment.** Rejected: having the van is not driving it.
- **Keeping the assignment visible after the name goes.** Rejected: it would tie the same worker to the letter again.
