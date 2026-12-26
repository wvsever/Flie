# ADR 0028 — Sending the customer's copy by e-mail

Status: accepted by the project owner on 3 December 2026, with Resend as the first provider, for ticket [E1](../implementation-plan.md#ticket-e1). Implemented locally with synthetic data and a mock provider; nothing has been sent to Resend. Register entry: [D-c01b36af-f2e2-4735-a410-19ef1659f877](../decisions-details.md#d-c01b36af-f2e2-4735-a410-19ef1659f877).

## Context

The customer's copy of a signed work order ([ADR 0027](0027-customer-signatures.md) and its amendment) can be printed or saved as a PDF on the phone, but a customer usually wants it by e-mail. The project owner asked for two ways: from the worker's phone, which costs nothing, and from the server, from the company's own address, for companies that pay for a mail service. They also asked Flie to keep the customer's e-mail address, so the next e-mail is easy. A hosted demo must stay free and must never e-mail anyone real.

## Decision

- **The customer's address is optional and theirs.** The signing screen has an optional **E-mail address for your copy** field. It is stored with the signature (`signer_email`, at most 254 characters, a plausible address, lower-cased). The screen says the company keeps it with the work order to send the copy. It is the customer's personal data: it goes with the order under accepted-work-order retention, is in no worker's data export, and is shown only to those who see the order.
- **Easy next time.** When a later order at the same site is signed, the field suggests the address of the last signature there that had one. The customer can change or clear it.
- **From the phone, always.** On the copy, **E-mail from my phone** opens the phone's mail app with the customer's address, a subject and the summary as text, so the worker only presses send. **Share as image** offers the copy as a picture through the phone's share sheet, where the browser supports it. Nothing goes through Flie's server and nothing is recorded as sent; the e-mail leaves from the worker's own account.
- **From the server, when the company sets it up.** An installation may configure a mail provider: the provider's name, a sender address on the company's domain and the provider's key as a secret. Then **E-mail from the company** sends the copy, as text with the signature drawing attached, to the stored address. Off unless all of it is configured, and always off in demo mode, which refuses with `demo-disabled`. The provider is behind a port. The first adapter is Resend: `POST https://api.resend.com/emails` with the key as a bearer token, a `User-Agent`, the send's id as `Idempotency-Key` (Resend keeps it for 24 hours, so a retried request sends once), and the drawing as a base64 SVG attachment. Resend's free plan allows 3,000 e-mails a month and 100 a day, enough for a small company. A `mock` provider, for local development and tests only, sends nothing. No test reaches Resend.
- **What is recorded.** A server send records who asked, when, to which address and the provider's message id or its error, with an audit event. Each send has an id chosen by the browser: the same request again returns the recorded outcome and sends nothing. A send that failed stays failed with its reason; the person may try again.
- **Who may send.** Whoever sees the order: the assigned worker, the site's supervisor and administrators. Sending is online only.

## Consequences

One new column on `work_order_signatures` and one new table for server sends, both deleted with their order. A company on a paid plan e-mails copies from its own address; everyone else, and the demo, sends from the phone at no cost. Not in this slice: reminders, a customer portal, more than one recipient, and marketing e-mail of any kind.

Later use of the same provider: permit expiry reminders to the company's own `MAIL_FROM` mailbox ([ADR 0052](0052-permit-reminders-by-email.md)); still nothing to members or marketing.

Also, since 24 December 2026: letters an administrator sends one by one ([ADR 0190](0190-letters-by-email.md)), as a company choice. An answer 409 of Resend, an id that is still in use, counts as no answer.
