# Declined proposals

This register records product or architecture proposals already ruled out by the project direction. Scheduled extensions and unanswered questions keep their own status in the roadmap.

| ID | Declined approach | Reason and supported behaviour | Basis |
|---|---|---|---|
| F-R01 | Require a QR scan, phone location or scheduled assignment before recording internal hours | A dead camera, denied permission or last-minute site change must allow an employee to start. Offer manual or site-pending entry. | [Field specification](functional-specification.md) |
| F-R02 | Track employee phone locations continuously | One foreground location request can rank nearby sites locally. The feature needs no stored movement history. | [Security policy](../SECURITY.md) |
| F-R03 | Treat an offline clock-in or planned shift as a successful official filing | Only an authoritative acknowledgement can confirm registration. Keep internal hours and government outcomes separate. | [Belgian adapters](belgium.md) |
| F-R04 | Use customer records, real employee identities or deployment secrets as public examples | Synthetic fixtures let contributors reproduce behaviour while protecting company information. | [Contribution guide](../CONTRIBUTING.md) |

A maintainer can reopen a proposal when its underlying requirement or evidence changes. Link the proposed decision and preserve the previous rationale.
