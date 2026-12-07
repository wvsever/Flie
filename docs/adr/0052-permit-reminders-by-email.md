# ADR 0052 — Permit expiry reminders by e-mail to the company's own mailbox

Status: accepted by the agent on 2026-12-06 for a slice of ticket [BC16](../belgian-construction-plan.md#ticket-bc16), under [D-5976a360-08f0-45f3-8a76-b0a6ea58eac6](../decisions-details.md#d-5976a360-08f0-45f3-8a76-b0a6ea58eac6). Built locally with synthetic data and the mock mail provider; nothing has been sent to a real provider. Register entry: [D-abd2c1ef-a27c-40f2-b2b0-543df39abbba](../decisions-details.md#d-abd2c1ef-a27c-40f2-b2b0-543df39abbba).

## Context

[ADR 0036](0036-site-permits.md) records per site the permits a municipality or road authority issued and reminds administrators on the Overview when one ends within the company's reminder period (1 to 90 days, 14 by default). It left reminders by e-mail out: the Overview only helps when someone opens Flie, and an office that plans from its inbox misses a container permit that ends on Friday.

An installation may already configure a mail provider for the customer's copy of a signed work order ([ADR 0028](0028-customer-copy-by-email.md)): a provider name, a sender address on the company's own domain (`MAIL_FROM`) and the provider's key as a secret. Resend is the first adapter, and a `mock` provider sends nothing. The Worker runs one nightly cron (`17 3 * * *`) for retention and photo maintenance.

Three constraints shape the slice. Flie must not take on new personal data or a new processor without the owner: members have no e-mail address in Flie today, since invitations are links the office passes on itself. A hosted demo must never send e-mail. And the free tiers must hold: one cron a day, Resend's free plan of 100 e-mails a day.

## Decision

- **Who gets it: the company's own mailbox.** The reminder goes to the sender address the installation already configured for its mail provider (`MAIL_FROM`, the address part of "Office <office@…>"). Flie stores no recipient and asks for no address, and the provider already receives that address with every customer copy. A company that wants the reminder elsewhere forwards that mailbox, or sets `MAIL_FROM` to a mailbox the office reads. Sending to named members, which would need each member's address, is left to a later decision by the owner.
- **Off until an administrator turns it on.** A new company setting, **E-mail the office before a permit ends**, on a sub-page of Settings (**Settings → Permit reminders by e-mail**), off by default. It uses the existing reminder period; nothing else is asked. The page says whether the installation can send at all: a provider is configured, none is (the Overview still reminds), or the installation is a demo, which never sends.
- **What is sent, and when.** Once a night, before retention, the Worker reads the active sites' permits and selects, with the same rule as the Overview, each permit whose last day is today or within the period and that no later permit of the same kind on that site continues. Each one gets its own plain-text e-mail in the company's language (English, Dutch or French): the permit's kind or name, the site's name, the reference if any, the first and last day, a line that no later permit of that kind is recorded, and that this is advice only: Flie does not know whether a permit is needed, nor whether this one is still valid with the authority. Never who issued it, the conditions, the office's own dates or anything about a person. At most 20 a night; the rest go the next night.
- **Once per permit and last day.** Before sending, the run records the permit and the last day it reminds of, with a fresh send key, in `site_permit_reminders`, unique on the pair. A repeated or concurrent run finds the row and sends nothing; the provider gets the send key as its idempotency key, so a retried request delivers once. An extended permit has a new last day and so, once it comes within the period, one new reminder. A failed send stays recorded with the provider's reason and is tried again with a new key on later nights while the permit has not ended; a send a crashed run left pending is finished with its own key.
- **Who sees what.** Administrators read the setting and the last 100 reminders (`GET /site-permit-reminders`): permit, site, kind, the last day, the outcome and the provider's message id; never an address or the text. Supervisors and workers get 403 for both, as for the setting before. Changing the setting is audited with its values, like the reminder period.
- **A demo never sends.** The mail sender is null whenever `DEMO_MODE` is set, and a resetting demo's nightly run returns before any of this. The demo company shows the setting turned on and one invented reminder in the log, with the page saying the list is invented.
- **Advice only.** Nothing here blocks planning, publishing, starting work or recording time ([D-935cac80-74d5-4432-a859-66e6421db681](../decisions-details.md#d-935cac80-74d5-4432-a859-66e6421db681)). A site with no permit recorded gets no e-mail.

## Personal data

This slice adds no personal data and no processor. The permit and site facts are company data ([ADR 0036](0036-site-permits.md#decision)), and site names already reach the provider in customer copies. The only address involved is the company's own sender address, which the installation configured and the provider already receives; it is not stored in the database. The reminder log holds identifiers, a kind, a date and the provider's answer. It is deleted with its permit, both when a permit is removed and by the nightly retention of ended records, so it needs nothing in a person's export or on erasure. The privacy inventory lists the table.

## Consequences

Migration `0085_site_permit_email_reminders.sql` adds `site_permit_settings.email_reminders` (0 or 1, default 0) and the `site_permit_reminders` table, with no foreign key because migrations rebuild `site_permits`. `GET` and `PUT /site-permit-settings` gain `emailReminders`, and `GET` gains `mail` (`configured`, `not-configured` or `demo`); `PUT` takes either field and keeps the other. `GET /site-permit-reminders` is new. The page is a lazily loaded administrator route linked from the permit reminder card on Settings, so the first download does not grow.

Cost stays within free tiers: no new cron, one read of the active sites' permits a night, a few writes per reminder, and at most 20 e-mails a night, a fraction of Resend's free 100 a day.

Not in this slice: e-mail to named members or other addresses, a digest of several permits in one e-mail, push notifications, reminders of the office's own dates (notice posted, start letter, must start by), and any rule on when a permit is needed (BC9).

## Update, 7 December 2026: vehicle papers through the same mailer

The [ADR 0049 amendment of 7 December 2026](0049-vehicle-papers.md#amendment-7-december-2026-reminders-by-e-mail-and-the-walloon-on-board-line) sends vehicle paper reminders through this mechanism, to the same mailbox, with its own switch on the same page (now **Settings → Reminders by e-mail**). The nightly limit of 20 is shared: permits first, then vehicle papers. Nothing else here changes.
