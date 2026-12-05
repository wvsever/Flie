# ADR 0027 — Customer signatures on completed work orders

Status: accepted by the project owner on 2 December 2026, with offline signing, for the second slice of ticket [E1](../implementation-plan.md#ticket-e1). Implemented locally with synthetic data. Register entry: [D-857bd205-5803-4488-9da4-bd3058fee313](../decisions-details.md#d-857bd205-5803-4488-9da4-bd3058fee313).

## Context

When a job is done, the customer is often on site and can confirm it. Paper sign-off sheets get lost, and a signature on a sheet does not say which version of the work it covers. The [customer signature](../feature-details.md#feat-5a594b16-e9cc-470b-9356-3538277c7440) feature asks to bind acceptance to one completed work-order revision, so a changed order needs a fresh signature. Sites often have no signal, and a hosted demo has no R2 bucket ([ADR 0016](0016-public-demo-mode.md)) and must stay on Cloudflare's free tier.

## Decision

- **What the customer sees and signs.** On a completed order, the assigned worker, or the site's supervisor or an administrator, hands the phone to the customer. The screen shows the site, the order's title and description, the completion note, the material used (totals net of reversals) and the date, and says: "I confirm this work was completed as described." It also says that the company keeps the name and signature with the work order. The customer types their name and may draw their signature with a finger; the drawing is optional, so a person who cannot draw can still confirm by name.
- **Bound to what was shown.** The phone sends the order version it showed and a SHA-256 digest of the summary it showed: title, description, completion note and material totals (item in lower case, unit and net quantity, sorted). The server computes the same digest from what it stores. If the order has moved to another version (`stale-version`), is not completed (`not-signable`), or its summary differs from what the customer saw (`changed-since-shown`), the signature is refused and nothing is stored. Flie never stores a signature for something the customer did not see.
- **What is kept.** The server stores a snapshot of the order at that version: the site, title, description, completion note, material totals, the material rows' ids and the checksums of the photos stored when the signature arrived. It stores the snapshot's SHA-256 digest, the signer's name, the drawing, who handed over the phone and when. One signature per order version.
- **A new revision needs a new signature.** A signature covers the version the order had when it was last completed. When an order is sent back and completed again, the earlier signature stays as it was and the page says the current work is not signed. Accepting an order does not change what was signed.
- **Offline.** The signature waits on the phone in the same outbox as the worker's other actions and is sent in order after them, so a completion or material booked before it arrives first. A refusal stays on the order with **Discard**, and the worker asks the customer to sign again. Supervisors and administrators sign online.
- **Small and free.** The drawing is stored as the strokes' points on a 1,000 by 400 grid, at most 16 KB, in D1. No R2 object, so it works on a free demo. The page draws it back.
- **Replays.** The browser chooses the signature's id: the same request again returns the stored signature, another under the same id is `mutation-reused`. Each signature writes an audit event with the order.
- **Not required, not legal advice.** A supervisor can accept an order with or without a signature. Flie claims no legal effect: the regulatory register records the signature's evidential value as unknown until an adviser or instrument settles it.
- **Who sees it, and how long.** The same people who see the order. The signer's name and drawing are the customer's personal data: they are deleted with the order under accepted-work-order retention, and are not part of any worker's data export.

## Consequences

One new table and migration, one write per signature. A completed order shows **Ask the customer to sign**; once signed, who signed, when, the drawing, and whether it covers the current work. Not in this slice: a printable or e-mailed copy for the customer (the first is the [amendment below](#amendment-a-copy-for-the-customer-2-december-2026)), more than one signer, and qualified electronic signatures.

## Amendment: a copy for the customer (2 December 2026)

Proposed on 2 December 2026 and accepted by the project owner on 3 December 2026. Implemented locally with synthetic data.

- **A page the phone prints.** Once the current work is signed, **Copy for the customer** shows the copy in the page: the company's name, the site, the order's title and description, the completion note, the material used, the signer's name and drawing, when it was signed, the order version and the digest of what was kept. **Print or save as PDF** opens the browser's own print dialog, where the customer's copy can be printed or saved as a PDF and shared with the phone's usual means.
- **Nothing new on the server.** The copy is made in the browser from what the server already returns for the order, its material and its signatures. Flie sends no e-mail, stores no file and adds no service, so it stays free on a demo.
- **Only the current signature.** The copy is offered for the signature that covers the order's last completion, so its content is the content signed. An earlier signature shows no copy.
- **Not in this amendment:** e-mailing the copy, a server-made PDF, and a copy of an earlier version.

## Update, 5 December 2026: the eIDAS Regulation

A research note from the texts read on 5 December 2026. It records facts and changes no decision; nothing here has been validated by a specialist.

Art. 25(1) of Regulation (EU) No 910/2014 says an electronic signature may not be denied legal effect or admissibility solely because it is electronic or not qualified; recital 49 leaves its effect to national law; art. 26 sets the tests for an advanced signature (correction, 5 December 2026, law check: the earlier "which a signature drawn with a finger does not meet" was an inference; whether Flie's signature meets the art. 26 tests is not in the text and was not assessed) ([legal sources](../legal-sources.md#eidas-and-the-customers-signature-regulation-eu-no-9102014)). Flie presents its signature as neither advanced nor qualified, and "Flie claims no legal effect" stands. Belgian evidence law and the amendments by Regulation (EU) 2024/1183 were not read.
