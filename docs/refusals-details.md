# Refusal details

[Back to the refusal index](refusals.md)

This register records product or architecture proposals already ruled out by the project direction. Scheduled extensions and unanswered questions keep their own status in the roadmap.

A maintainer can reopen a proposal when its underlying requirement or evidence changes. Link the proposed decision and preserve the previous rationale.

## F-R01

**Mandatory check-in prerequisites**

**Declined approach** — Require a QR scan, phone location or scheduled assignment before recording internal hours

**Reason and supported behaviour** — A dead camera, denied permission or last-minute site change must allow an employee to start. Offer manual or site-pending entry.

**Basis** — [Field specification](functional-specification.md)

## F-R02

**Continuous phone tracking**

**Declined approach** — Track employee phone locations continuously

**Reason and supported behaviour** — One foreground location request can rank nearby sites locally. The feature needs no stored movement history.

**Basis** — [Security policy](../SECURITY.md)

## F-R03

**Unconfirmed statutory filings**

**Declined approach** — Treat an offline clock-in or planned shift as a successful official filing

**Reason and supported behaviour** — Only an authoritative acknowledgement can confirm registration. Keep internal hours and government outcomes separate.

**Basis** — [Belgian adapters](belgium.md)

## F-R04

**Real data in public examples**

**Declined approach** — Use customer records, real employee identities or deployment secrets as public examples

**Reason and supported behaviour** — Synthetic fixtures let contributors reproduce behaviour while protecting company information.

**Basis** — [Contribution guide](../CONTRIBUTING.md)
