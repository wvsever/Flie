# ADR 0190 — Letters e-mailed from Flie

Status: accepted by the agent on 24 December 2026 for parts of tickets [BC54](../belgian-construction-plan.md#ticket-bc54), [BC64](../belgian-construction-plan.md#ticket-bc64), [BC66](../belgian-construction-plan.md#ticket-bc66) and [BC69](../belgian-construction-plan.md#ticket-bc69) under [D-5976a360-08f0-45f3-8a76-b0a6ea58eac6](../decisions-details.md#d-5976a360-08f0-45f3-8a76-b0a6ea58eac6). Built locally against a mock provider; **no e-mail left Flie**. Register entry: [D-8dde4284-b336-4eb6-a03d-f65d8a9f3e36](../decisions-details.md#d-8dde4284-b336-4eb6-a03d-f65d8a9f3e36). Migration `0255_letter_mails.sql`.

## Context

Flie wrote four kinds of letters that the office printed or copied: the invitation to look at the street ([ADR 0127](0127-street-and-neighbour-photos.md)), the papers about a complaint ([ADR 0130](0130-after-sales.md)), the reminder of an invoice ([ADR 0133](0133-customer-payments-and-reminders.md)) and the question about a quotation ([ADR 0134](0134-quotation-follow-up.md)). An installation can already have a mail provider for a customer's signed copy ([ADR 0028](0028-customer-copy-by-email.md)).

## Decision

- **Two switches.** The provider of ADR 0028 must be configured, and the company choice `letterMails` ([ADR 0045](0045-company-choices.md)) must be on; it is off by default. The register a letter belongs to must be on too. The demo sends nothing.
- **A person sends each letter.** One letter to one address, after a question that names the address. Nothing is sent by a schedule. Administrators only; anyone else gets 404.
- **The office reads what goes out.** The letter opens as text that can be changed. While a dotted place is left, it cannot be sent. The server does not judge the text; it checks the record: an invoice that is open and not disputed, a quotation that still waits, a site that is not archived.
- **An address is proposed only when it is certain enough:** the last one used for the same project, or that of its only customer with access. Never for neighbours or complaints, where the next letter is often for somebody else.
- **No answer is not "sent".** The letter is written down before the provider is called. After an outage the page says that it may or may not have been sent, and **Try again** offers the same text under the same id. A clear refusal is shown as not sent.
- **Only on its own day.** A letter or a retry on another day is refused, because its date and its term would be wrong, and the provider forgets an id after 24 hours.
- **A reminder records itself.** When the provider took it, the invoice gets a reminder entry of that day, sent electronically, in the same step. The e-mailed text of a first reminder therefore gives the term that starts the day after sending, not the later postal one.
- **At most 50 letters in 24 hours,** below what a free plan allows in a day.

## Personal data

Flie keeps the address and the letter as it went, to retry it and to show what was sent. The audit trail holds the kind and the outcome only.

- A letter goes with its complaint, quotation, invoice or site. Reminders also go after the years for payments, and invitations after the years for photos of the street, each counted from the letter's own day.
- An administrator can remove one letter at any time; a reminder stays recorded on its invoice.
- A customer's export holds the letters sent to their present address, and their erasure deletes those. A letter to an earlier or another address is found on its record.

The mail provider is the company's processor. The privacy papers name both.

## Limits

Replies go to `MAIL_FROM`, not to Flie. Flie does not know whether a letter was read or bounced. Not in this slice: attachments and PDF, more than one recipient (one copy since 27 December 2026), the letter with interest and costs, the access notice in the client's name, and automatic sending.

An AI reading; no lawyer checked it. The Dutch and French texts need a native speaker's review.

## Alternatives considered

- **Making the letters on the server.** Rejected: their texts and rules live in the browser, and the office may change them.
- **Not keeping the text.** Rejected: a retry must send the same letter, and a first reminder may have to be shown later.
- **No company choice, only the provider.** Rejected: a company that set up mail for signed copies would find letters switched on without having chosen it.

## Amendment: the reminder that a contract renews (25 December 2026)

Accepted by the agent for [BC76](../belgian-construction/bc76.md) under the decision above. Migration `0266_contract_renewal_letters.sql`. A fifth letter: the reminder of [ADR 0132](0132-maintenance-contracts.md) that a maintenance contract renews by itself.

- It needs the choice `maintenanceRegister` too. It is refused once the contract stopped, does not renew by itself, or the last day to object has passed.
- When the provider took it, that day becomes the contract's day of reminder, in the same step, unless one was recorded: the first day counts.
- The way to object stays a dotted place, so the office must fill it in before sending.
- An address is proposed only from an earlier letter about the same contract, because the customer there is typed text. The letter goes with its contract.
- The Economic Law Code, art. VI.91, § 1/1, asks for a durable medium. Flie takes an e-mail the customer can keep as one; an AI reading, no lawyer checked it.

## Amendment: the letter with interest and costs (26 December 2026)

Accepted by the agent for [BC66](../belgian-construction/bc66.md) under the decision above. Migration `0277_late_claim_letters.sql`. A sixth letter: the one of [ADR 0177](0177-interest-and-costs-on-late-payment.md) that asks interest and costs on a late invoice.

- The page still works out the amounts, and the office reads and may change the letter. Flie keeps the letter as it went, so the amounts are in it; the calculation itself is still not stored.
- The server refuses it for a disputed invoice and for an unknown kind of customer. For a private person it also refuses it when nothing is open, or while no reminder is more than fourteen days old. The page works out the exact term, which is longer after a reminder by post.
- It is not recorded as a reminder, because the first reminder must be free. The list of e-mailed letters shows that it went.
- It goes with its invoice, and after the years for payments, like a reminder.

## Amendment: the notice of access, to the client (26 December 2026)

Accepted by the agent for [BC54](../belgian-construction/bc54.md) under the decision above. Migration `0291_access_notice_letters.sql`. A seventh letter: the notice for access over a neighbour's land of [ADR 0127](0127-street-and-neighbour-photos.md).

- **It goes to the client, never to the neighbour.** The right is the neighbouring owner's (Civil Code, art. 3.67, § 2), so a contractor's e-mail would not be the owner's notice. The letter asks the client to complete it with name and address, sign it and send it.
- It does not fill in the day the notice was sent. The office types that day when the client says so.
- It needs the choice `neighbourPhotos` too, and is refused for an archived site.
- An address is proposed as for a quotation: the last one used for the site's project, or its only customer with access.
- It goes with its notice, and after the years for photos of the street, like an invitation. An AI reading; no lawyer checked it.

## Amendment: a copy to a second address (27 December 2026)

Accepted by the agent for [BC54](../belgian-construction/bc54.md), [BC64](../belgian-construction/bc64.md), [BC66](../belgian-construction/bc66.md), [BC69](../belgian-construction/bc69.md) and [BC76](../belgian-construction/bc76.md) under the decision above. Migration `0299_letter_mail_copy.sql`. An owner often wants a letter to reach a partner or an architect too, and a second letter would count as a second reminder.

- The office may type one second address. It gets the same e-mail as a visible copy, and the page says that both addresses see each other.
- The question before sending names both addresses. A copy to the first address again is refused.
- Flie never proposes a copy address, and never proposes one later as the address of a letter.
- One letter stays one letter: one entry, one reminder, one of the 50 a day.
- A customer's export also holds letters they got as a copy. Their erasure takes their address off those letters; the letter itself stays, because it went to somebody else.

## Amendment: an order to a supplier (28 December 2026)

Accepted by the agent for [BC13](../belgian-construction/bc13.md) under [D-5976a360-08f0-45f3-8a76-b0a6ea58eac6](../decisions-details.md#d-5976a360-08f0-45f3-8a76-b0a6ea58eac6). Migration `0301_purchase_order_letters.sql`. An eighth letter: the order of [ADR 0086](0086-purchases-and-deliveries.md), which the office copied into its own mail until now.

- **From Purchases, for administrators.** **E-mail to the supplier** opens the order as text that can be changed: reference, place, expected day, items and quantities. Like the copied text it holds no price.
- Only an order that is still open goes out. A closed or cancelled one shows what was sent earlier, and its letters can still be removed.
- **An address is proposed only for the same supplier:** the last one an order to the same company number went to, or, without a number, to the same name.
- It needs no register of its own, because purchases have none. While `letterMails` is off, the page says who can switch it on.
- Sending changes nothing on the order. Cancelling an order later tells the supplier nothing: the office does that itself.
- It goes with its order. It counts towards the 50 letters in 24 hours.

Evidence: [EV-370331f4-8de0-4d9d-a51c-4a99e5eee754](../evidence/ev-370331f4-8de0-4d9d-a51c-4a99e5eee754.md).

## Amendment: a subcontractor's snags on a site (28 December 2026)

Accepted by the agent for [BC19](../belgian-construction/bc19.md) under [D-5976a360-08f0-45f3-8a76-b0a6ea58eac6](../decisions-details.md#d-5976a360-08f0-45f3-8a76-b0a6ea58eac6). Migration `0302_snag_list_letters.sql`. A ninth letter: the open snags of [ADR 0040](0040-snag-list.md) that one other company has to fix on one site.

- **From the snag list on the site page, for administrators.** Choose the company that was already there to print for, then **E-mail to** that company. The own company gets no such letter.
- **It holds what the read-only link shows as text:** where, what is wrong and the day it must be ready. Not who recorded a snag, no other company's snags, no photos and no link: a link's token stays out of stored letters.
- Only open snags the server already has. One reported fixed is left out, because the company has nothing to do about it. What no longer fits in 10,000 characters is counted in the letter.
- **It is the one letter about two records,** a site and a company, so `letter_mails` has `employer_id` too and the API a `companyId`. Every other kind refuses one.
- It is refused with `no-snags` when the site is archived or nothing is open for that company. Earlier letters can still be read and removed.
- **An address is proposed only for the same company:** the last one a list for it went to, on any site.
- It needs no register of its own. It goes with its site or company, not after the years for photos of the street. It counts towards the 50 letters in 24 hours.
- Sending changes nothing on a snag, and nobody is told later when one is accepted or reopened.

Evidence: [EV-1c2a4256-b189-490c-807a-d678e754b58f](../evidence/ev-1c2a4256-b189-490c-807a-d678e754b58f.md).

## Amendment: a subcontractor's snags on all sites (28 December 2026)

Accepted by the agent for [BC19](../belgian-construction/bc19.md) under [D-5976a360-08f0-45f3-8a76-b0a6ea58eac6](../decisions-details.md#d-5976a360-08f0-45f3-8a76-b0a6ea58eac6). Migration `0303_company_snag_letters.sql`. A tenth letter, `company-snags`, so that a subcontractor on several sites gets one e-mail instead of one per site.

- **From Open snags on all sites, for administrators.** Choose a company, then **E-mail to** that company. It holds all its open snags on active sites, under each site's name, whatever part or search the page shows. The rest is as in the letter for one site.
- **It is about the company alone,** so its subject is the company and it takes no `companyId`. It is refused with `no-snags` when nothing is open for that company on an active site.
- **Not offered from a list that was cut off** at 1,000 snags, because the letter would miss some without saying so.
- **The address proposed** is the last one either kind of list for that company went to.
- **Kept for one year,** or until its company is deleted. It names several sites, so it cannot go with one of them. The year is a choice, not a legal period. The nightly step that deletes old invitations deletes it too, so the night makes no extra call.

Evidence: [EV-ed45abe9-7c71-4993-bbf1-b1d384de88f1](../evidence/ev-ed45abe9-7c71-4993-bbf1-b1d384de88f1.md).

## Amendment: the quotation itself (29 December 2026)

Accepted by the agent for [BC69](../belgian-construction/bc69.md) under [D-5976a360-08f0-45f3-8a76-b0a6ea58eac6](../decisions-details.md#d-5976a360-08f0-45f3-8a76-b0a6ea58eac6). Migration `0313_quotation_letters.sql`. An eleventh letter, `quotation`: a sent version of a quotation, from its own page. Until now only the question about it could go by e-mail.

- **It holds what the customer copy shows as text:** each line with quantity, unit price, amount and VAT, the totals, the last day the price holds and the recorded ten-year insurance. Never a cost or a margin.
- **Only the version that still waits for an answer** goes; otherwise the server refuses with `not-waiting`. The page offers no letter once the last day the price holds has passed.
- **A quotation that does not fit in 10,000 characters is not cut.** The page says to print the customer copy.
- **The withdrawal text and the papers of the safety plan are not in it,** and the page says so. The model form has places to fill in by hand. The e-mail has no attachment.
- An acceptance by e-mail can give a private customer fourteen days to withdraw (Economic Law Code, art. VI.47). The contract checks on the same page already say so. AI reading; no lawyer checked it.
- The address proposed is found as for the question. The letter goes with its version, is in the customer's export and erasure, and counts towards the 50 letters in 24 hours.
- Sending it changes nothing on the quotation: marking the version as sent stays a step of its own.
- An invoice is still not sent as such a letter, because plain text is doubtful as an invoice.

Evidence: [EV-028248d9-d5fc-4919-855c-26e7f2a54bb9](../evidence/ev-028248d9-d5fc-4919-855c-26e7f2a54bb9.md).

## Amendment: a carrier and a contested invoice (30 December 2026)

Accepted by the agent for [BC116](../belgian-construction/bc116.md) and [BC124](../belgian-construction/bc124.md), which the project owner accepted that day. Migration `0353_carrier_and_contest_letters.sql`. Two more letters: `carrier-reservation`, about the damage report on a delivery, and `invoice-contest`, about a supplier's invoice.

- **To a carrier** only when the office noted that a carrier brought the goods; otherwise the server refuses with `no-carrier`. A sent letter fills in **Letter sent on** when that was empty; an earlier day stays, because it counts first.
- **To a supplier** only with a contest the office saved, and not once it is solved or the invoice approved (`not-contested`). The page offers the saved letter, never an unsaved change. A sent letter turns the draft into the answer: the day, and the words that went out. A text longer than the 6,000 characters an answer holds is kept with the e-mail only.
- **Without what only paper has:** the company's name stands where the paper has a place to sign, and the photo is offered on request, because these e-mails have no attachment.
- **The address proposed** is the last one used for the same carrier name, or for the same company number. Not the address a supplier's orders go to: another desk often answers for invoices.
- **They go with their report or invoice.** The letter to a carrier can hold what a worker wrote about the damage; erasing that worker's remark does not change a letter that went out. It names no reporter.
- An e-mail is written proof with a weaker date than a registered letter. The pages ask to keep proof of sending. AI reading; no lawyer checked it.

Evidence: [EV-13e958cb-d3ce-4e06-8bc0-14ac07c52737](../evidence/ev-13e958cb-d3ce-4e06-8bc0-14ac07c52737.md).

## Amendment: service is due (31 December 2026)

Accepted by the agent for [BC57](../belgian-construction/bc57.md). Migration `0355_service_due_letters.sql`. One more letter, `service-due`, about an appliance the company looks after ([ADR 0116](0116-maintenance-register.md)).

- **Only while the register is on**, the appliance is in service and its site is active; otherwise the server refuses with `switched-off` or `appliance-ended`.
- **The address proposed** is the last one used for the same appliance, never that of another appliance at the site: a building can have several customers.
- The letter goes with its appliance, and is in the customer's export and erasure by address.

Evidence: [EV-45632a80-1fd6-47ff-9dbf-48b3c71f9605](../evidence/ev-45632a80-1fd6-47ff-9dbf-48b3c71f9605.md).

## Amendment: bad weather in a private contract's term (1 January 2027)

Accepted by the agent for [BC97](../belgian-construction/bc97.md). Migration `0363_contract_term_letters.sql`. One more letter, `contract-term`, about a project ([ADR 0222](0222-days-of-the-contract-term.md)).

- **Only while the project is active**, has a recorded term and is no public works contract; otherwise the server refuses with `no-term`.
- **The address proposed** is the last one used for the same project, or else its only customer with access.
- The letter goes with its project, and is in the customer's export and erasure by address.

Evidence: [EV-1e6ac550-78e4-47a3-9bf7-febccc65cddc](../evidence/ev-1e6ac550-78e4-47a3-9bf7-febccc65cddc.md).

## Amendment: one e-mail about several late invoices (2 January 2027)

Accepted by the agent for [BC66](../belgian-construction/bc66.md). Migration `0371_reminder_for_several_invoices.sql`. The `payment-reminder` can name up to 29 other invoices beside its first ([ADR 0133](0133-customer-payments-and-reminders.md#amendment-one-letter-for-several-late-invoices-2-january-2027)).

- **No new kind of letter.** The first invoice stays the record the letter is about; the others are a list of ids in `also_invoices`. Issued invoices are never deleted one by one, so the list needs no table.
- **The server checks every invoice.** One that is unknown, disputed, fully paid or full of entries stops the whole letter, and so does an invoice of another customer: the company number, or else the same name and address.
- **Once sent, the reminder is recorded on each invoice** in the same step, once; also when the answer came only at a second try. Without an answer nothing is recorded.
- **Each of the invoices shows the letter.** The term in it starts the day after sending, as in a reminder about one invoice.
- The customer's export, their erasure and the years for payments work as before, by the same letter. No new personal data.

Evidence: [EV-ef9f0f0b-7b95-407f-91e2-e710ea6c329b](../evidence/ev-ef9f0f0b-7b95-407f-91e2-e710ea6c329b.md).
