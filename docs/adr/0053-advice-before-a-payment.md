# ADR 0053 — Advice before a payment to a counterparty

Status: accepted by the agent on 2026-12-06 for a slice of ticket [BC3](../belgian-construction-plan.md#ticket-bc3) under [D-5976a360-08f0-45f3-8a76-b0a6ea58eac6](../decisions-details.md#d-5976a360-08f0-45f3-8a76-b0a6ea58eac6). Built locally with synthetic data; nothing is deployed. Register entry: [D-77a52e53-4be0-414a-bfd6-ca6cc01406c1](../decisions-details.md#d-77a52e53-4be0-414a-bfd6-ca6cc01406c1). The [amendment](#proposed-amendment-payments-recorded-by-hand) at the end, payments recorded by hand, was accepted by the project owner on 23 December 2026 ([D-21c2fa5e-db65-4759-96ff-50634fa2eb80](../decisions-details.md#d-21c2fa5e-db65-4759-96ff-50634fa2eb80)) and is built locally ([as built](#as-built-23-december-2026)).

Update, 23 December 2026: after a fresh check that reported an obligation, the page also proposes the amounts to withhold ([ADR 0073](0073-proposed-withholding.md)). The statements below that Flie computes no amount describe the first slice.

## Context

BC3 asks for a fresh check before an applicable payment. [ADR 0041](0041-counterparty-withholding-checks.md) built the checks: administrators record by hand what the official withholding-obligation service showed for a counterparty, with the moment, the outcome (*obligation*, *no obligation*, *service unavailable*), optional evidence and optional project; the page shows each company's latest check, its age and **Stale** after a company setting (1 day by default, 1 to 365). Flie holds no payments: no invoice to a counterparty, no payment record, nothing to attach a warning to.

The texts read on 4 December 2026 look at the counterparty's debts at the moment of each payment (Act of 27 June 1969, art. 30bis §§ 4 and 5; Recovery Code art. 55), which is why the page already says to check on the day you pay ([ADR 0041 amendment](0041-counterparty-withholding-checks.md#amendment-check-on-the-day-of-payment-in-one-tap-4-december-2026)). What the office lacks is a view from the payment's side: *I am about to pay this company on this day; what do my checks say?* The answer is a summary of records Flie already holds, so under the frontend-first rule it belongs in the browser.

Two options for the slice were weighed:

1. **Advice only, nothing stored.** The office chooses a counterparty and the day of the payment; the browser works out the advice from the checks it already reads.
2. **A payment recorded by hand** per counterparty (amount, date, invoice reference) with the advice shown beside it.

The second stores a new kind of record: what the company paid a counterparty, when and for which invoice. A counterparty may be a sole trader, whose company number identifies a person, so a payment record is income data about a natural person. That needs its own retention, export and erasure rules: counterparties are not members, so neither a member's data export nor the erasure of one person covers them. Under the agent's rule ([D-5976a360](../decisions-details.md#d-5976a360-08f0-45f3-8a76-b0a6ea58eac6)), a change to personal-data handling is the owner's. So this ADR builds the first option and proposes the second.

## Decision

- **A page, Before a payment.** A lazily loaded administrator route, `/withholding-checks/before-payment`, linked at the top of **Withholding checks** (which the Dossier links). It reads the same listing as the checks page, `GET /withholding-checks`, and nothing else. No new tab, More entry or shell code, so the first download does not grow.
- **What the office chooses.** A counterparty, from the companies the checks page lists (every company hired in a chain, every employer with an enterprise number, every company with a check), and the day of the payment, today in the company's time zone by default. A past day covers a payment already made; a later day, one planned. The page reads `number` from its address to choose the company, as the checks page does.
- **Which check counts.** The latest check whose day, in the company's time zone, is on or before the payment day; ties are broken by the moment of the check, then by when it was recorded, as on the checks page. Checks after the payment day are counted and named once (*checks recorded after this day: n; they do not show the debts on this day*), so a payment made earlier is judged by what was known then.
- **The advice, worked out in the browser** (`payment-advice-rules.ts`), one line each:
  - *No check* on or before that day: Flie can't tell whether you must withhold; consult the service and record what it shows. Marked **Before you pay**.
  - *Stale*: the check is more calendar days before the payment day than the company's stale period. Marked **Before you pay**. Calendar days to a chosen day replace the checks page's hours since now, because the question is about a day, not a moment; with the default of 1 day, a check from the day before is not stale but gets the next line.
  - *Another day*, within the stale period: the law looks at the debts on the day of each payment, so a check on that day is the careful choice. Information only.
  - *Obligation reported*: Flie computes no amount; agree the withholding with your accountant. Marked **Before you pay**, whatever the check's age.
  - *Service unavailable*: that is not "no obligation"; check again. Marked **Before you pay**.
  - *No obligation on the payment day*: stated as what was recorded, "not a clearance". Information only.
- **Beside the advice:** the check that counts, with its outcome, moment, how many days before the payment, who checked, its evidence and its project; a link **Record a check for …** that opens the checks page with the company filled in (ADR 0041's link); the company's stale period with a note that it is the company's choice, not a legal period; the official service, linked.
- **What Flie never does here.** It stores nothing and sends nothing: the page makes no request other than the listing. It blocks no payment, has no *cleared* or *may be paid* state, computes no amount and transfers no funds. The **Before you pay** mark is a label, not a gate.
- **Who sees it.** Administrators only, as the checks: the route sits under the administrators' routes, and the listing it reads already refuses supervisors and workers with 403 on the server. A worker's screens are not touched.
- **The stale period stays a company setting.** No legal freshness is claimed. [Q-f4b4d169-ee6c-44d2-82ee-fdc4e852498b](../open-questions-details.md#q-f4b4d169-ee6c-44d2-82ee-fdc4e852498b) was closed on 6 December 2026 with the reading that the law looks at the day of each payment; that reading is what the *another day* line says, as advice, and the stale period is unchanged.

## Consequences

No migration and no API change: migration number 0086, allocated to this slice, is not used. Screens in English, Dutch and French. The demo needs no new data: its facade company (an obligation three weeks ago) shows **Stale** and **Obligation**, the electrician shows *no check*, the roofer's check this morning shows *no obligation on the payment day*, and a payment day twelve days back shows the roofer's earlier unavailable answer.

Every request stays within Cloudflare's free tier: one listing when the page opens.

Not in this slice: payments or invoices to counterparties, a warning inside an accounting or payment step (BC34), amounts and rate tables, combined rules and attestations, proposed payment instructions, the BillRetainment adapter, RSZ's grey status and percentage ([ADR 0041 update](0041-counterparty-withholding-checks.md#update-6-december-2026-second-reading-when-to-check-the-grey-status-and-the-7143)), and advice at the contract's start.

## Proposed amendment: payments recorded by hand

Status: proposed by the agent on 6 December 2026; accepted by the project owner on 23 December 2026 ([D-21c2fa5e-db65-4759-96ff-50634fa2eb80](../decisions-details.md#d-21c2fa5e-db65-4759-96ff-50634fa2eb80), item 177 on [decisions awaiting the owner](../owner-decisions.md)), with the owner's answers on retention, export and erasure; built locally the same day with synthetic data, as [described below](#as-built-23-december-2026). Where the two differ, the description below counts.

- **What.** An administrator records a payment to a counterparty by hand: company number, day paid, amount in euro cents and an optional invoice reference, with the recording member from the session and the server's time as when it was stored. Append-only and audited like the checks; a mistake is answered by a correcting entry. The browser chooses the id, so a repeated request answers with the stored record and a different one under the same id is refused.
- **The advice beside it.** Each payment shows the advice above for its day, worked out in the browser, and keeps the id of the check that counted on that day, so the evidence for a payment survives a later check (BC34's acceptance). Never a block; no amount withheld is computed.
- **Personal data, the reason it waits.** A payment to a sole trader is income data about a person. The owner would decide: how long payments are kept (proposed: the company's years for withholding checks, counted the same way, [ADR 0045](0045-company-choices.md)); whether a counterparty's payments appear in any export; and what happens when a sole trader asks for erasure, which no current flow covers because counterparties are not members. The [privacy inventory](../privacy-inventory.md) would gain the table.
- **What it costs.** A migration, `GET` and `POST /counterparty-payments`, the retention run and the D1 and Node.js stores. Supervisors and workers refused on every route.

### As built (23 December 2026)

The owner decided three points: the company sets its own number of years for payments, separate from the years for checks; administrators can download one company's payments as CSV; and administrators can delete one company's payments early. The other choices below are the agent's, under [D-5976a360-08f0-45f3-8a76-b0a6ea58eac6](../decisions-details.md#d-5976a360-08f0-45f3-8a76-b0a6ea58eac6).

- **Storage.** Migration `0104_counterparty_payments.sql`. A payment is one or more entries with the same `payment_id`; no entry is changed. A correction is the next `revision`, against the revision read, so two corrections of the same one cannot both be stored (409 `stale-version`). The highest revision counts. An amount of 0 is accepted only in a correction and says the payment was not made. A payment stays with its company: a wrong company is corrected to 0 and recorded again. No name is stored; the page takes it from the chain, the employer or the checks.
- **The check behind a payment is chosen by the server**, not sent by the browser: the company's latest check consulted before the end of the payment day in the company's time zone. A correction chooses again. What the check says about the day is worked out in the browser with the rules above. A payment day later than today is refused: it is not a payment made.
- **The amount** is what the company received, without any amount withheld; the field says so. The amounts proposed under [ADR 0073](0073-proposed-withholding.md) were not stored with a payment at first; [its amendment](0073-proposed-withholding.md#amendment-23-december-2026-the-withheld-amounts-saved-with-a-payment) now saves the confirmed ones.
- **The page.** **Payments to companies**, `/withholding-checks/payments`, a lazily loaded administrator route linked from **Withholding checks** and from the advice on **Before a payment**, which itself still stores nothing. It also lists a company with payments that nothing else in Flie names any more, so its payments can still be found and deleted.
- **The years.** `company_choices.payment_years`, 1 to 30, 7 by default, on its own card under **Settings → Company choices**, which shows how many payments the next nightly run would delete. They are counted as for checks: kept until 31 December, that many years after the year of payment. The nightly run deletes whole payments, by the latest day among their entries, at most 50 a night, with their audit events. It deletes payments before checks, and keeps a check while a payment names it, even past the checks' own years.
- **The CSV** is built in the browser from the entries the page shows: every entry, marked `current`, `corrected` or `not-made`, with the check's outcome, moment and evidence. It leaves out the members who recorded them, because the file may answer the paid person's own request. A download is not audited, as with the other files built on the device. At most 2,000 entries of a company are read; past that the page says that the list and the file are incomplete.
- **Early deletion.** `POST /counterparty-payment-deletions` with the company number in the body, so it stays out of the URL, after a confirmation that names the company and the count. It removes every entry of that company with its audit events and cannot be undone. The audit keeps who, when and how many, not which company, since the number identifies a sole trader. The company's withholding checks are another record and stay until their own years end.
- **Audit.** `counterparty-payment.recorded` and `counterparty-payment.corrected` hold the revision only.
- **Not known.** Whether a company must keep these records, or may refuse an erasure request, has not been established or checked by a specialist. The page says that Flie does not know and to ask an accountant or adviser first. Files already downloaded and database backups are outside the deletion.

## Correction, 23 December 2026: past payment days

The page read only `GET /withholding-checks`, which returns the latest check per company. For a payment day before that check, it could say that no check was known when an earlier one had been recorded. The rule on which check counts is unchanged; the page now has the checks to apply it:

- When the chosen company's latest check is later than the payment day, the page reads that company's checks with `GET /withholding-checks?companyNumber=…`, once per company per visit. Otherwise it still makes one request.
- It gives no advice while they are being read, or when they cannot be read; it then says so and offers to try again.
- The server returns at most 200 checks of a company, newest first. When it returns 200 and all are later than the payment day, an older one may exist, so the page says that and gives no advice.

No migration and no API change. Still only `GET` requests, and nothing is stored.
