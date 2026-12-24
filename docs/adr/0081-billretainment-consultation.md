# ADR 0081 — Asking RSZ's withholding service from Flie

Status: accepted by the agent on 23 December 2026 for a slice of ticket [BC34](../belgian-construction-plan.md#ticket-bc34) under [D-5976a360-08f0-45f3-8a76-b0a6ea58eac6](../decisions-details.md#d-5976a360-08f0-45f3-8a76-b0a6ea58eac6), after the owner asked the same day to take over the work left open next to payments, which names this adapter. Built locally with invented answers. **Never run against RSZ, and no company has qualified it.** Register entry: [D-1a4c691f-d643-44a0-923e-12dcfaebefcb](../decisions-details.md#d-1a4c691f-d643-44a0-923e-12dcfaebefcb).

## Context

The office consults RSZ's service by hand and records what it showed ([ADR 0041](0041-counterparty-withholding-checks.md)). RSZ also offers it as the REST service BillRetainment 2.1. The published OpenAPI file and test scenarios were read again on 23 December 2026 and have the [recorded hashes](../belgium-sources.md#sources-added-on-3-december-2026). RSZ's web page for the service had changed since 3 December, so it was read again; it names the two addresses used here.

## Decision

- **From the check form.** On **Withholding checks** an administrator types or chooses a company and presses **Ask the service**. The server asks RSZ about that one company number and shows the answer per part: social debts (RSZ and RSVZ together, as the service adds them up) and tax debts, each an obligation with its percentage, no obligation, or not in the service's scope, with the day RSZ says a status holds and RSZ's reference.
- **A person records it.** **Fill in this answer** puts the time, the outcome and the answer per part in the form; nothing is recorded until the administrator saves the check. An obligation in either part is recorded as *obligation*; the evidence text keeps the two parts apart, so a status outside the service's scope is not lost although a check has no outcome of its own for it.
- **Only on request.** One company per press: no list, no schedule, no question as a side effect. From 1 January 2027 a consultation must be justifiable (Act of 27 June 1969, art. 12, § 4), so the page says to ask only about a company you have or are considering a contract with. It does not block.
- **No answer is not "no obligation".** A refusal, a timeout, an error at RSZ and an answer in another form are each said as such, and none can be filled in. An answer is unreadable when it is about another company, lacks a part, or contradicts itself.
- **Simulation is not evidence.** An answer from RSZ's simulation is invented data, so the page shows it and does not offer to fill it in. The local mock's evidence starts with `TEST`.
- **Nothing is stored or audited by the question itself.** The check, once saved, is the record. RSZ keeps its own login data.
- **Off unless fully configured:** `BILLRETAINMENT_ADAPTER`, `BILLRETAINMENT_ENVIRONMENT`, `BILLRETAINMENT_CLIENT_ID`, `BILLRETAINMENT_KEY_ALGORITHM` and the secret `BILLRETAINMENT_PRIVATE_KEY`. Without all five the page is as before.
- **Shared code.** The request, its time limit and the reading of refusals are now shared with Catena (`integrations/rsz/rsz-post.ts`), as are the settings' checks. Catena behaves as before.

## Consequences

No migration. One route, `POST /withholding-consultations`, and one field on the listing. A sole trader's company number goes to RSZ when an administrator asks; it is the same number the office types on RSZ's own page.

**What a company's simulation run must show:** that RSZ gave access (requested by e-mail) and validated the tests before production; which token endpoint applies; whether numbers are accepted with their leading zero, which the contract asks and RSZ's test list leaves out; and the real problem types.

Not in this slice: `paymentPreparations`, which gives the structured reference for paying the social part; many companies at once; foreign companies; taking the percentages over into the proposed amounts; and a qualification script.

Nothing is validated by a specialist, and the Dutch and French texts need a native speaker's review.

## Alternatives considered

- **Recording the check directly.** One press fewer, but the check form's project, which justifies the consultation, would be skipped.
- **Asking for every company each night.** The law looks at the payment day, and each consultation must have its reason.

## Amendment, 23 December 2026: the service's debts in the proposed withholding

Accepted by the agent under [D-5976a360-08f0-45f3-8a76-b0a6ea58eac6](../decisions-details.md#d-5976a360-08f0-45f3-8a76-b0a6ea58eac6). It uses the same route and settings, stores nothing and blocks nothing.

- **Where.** On **Before a payment**, the proposed withholding ([ADR 0073](0073-proposed-withholding.md)) gets the same **Ask the service** button where the installation configured it. It appears only for a payment today: an obligation shown is valid at the moment it is asked and says nothing about another day.
- **What it fills in.** **Tick these debts** ticks RSZ, tax or RSVZ, and the office can still change them. RSZ's 27 test scenarios for Belgian companies combine the debts one way: a social part of 35 is RSZ, 15 is RSVZ and 50 is both, and 50 never comes with a tax obligation because RSVZ then drops out. The amounts still come from the rates of ADR 0073.
- **Any other combination ticks nothing.** The page then sends the office to the official service.
- **No obligation any more.** The recorded check said otherwise, so the page asks for a new check.
- **Simulation** shows its answer and ticks nothing, as on the check form.

**The structured payment reference (`paymentPreparations`) stays unbuilt.** RSZ's own documents leave open what Flie would have to send, and Flie does not guess it:

- whether an invoice's `amount` is with or without VAT; the contract says only "the total amount of the invoice", while the law's percentages apply without VAT;
- what to send for a part payment, or for an amount limited by a certificate: the service takes whole invoices and applies the full percentage;
- the client's telephone field, `telephone` in the contract and `phoneNumber` in the test scenarios;
- the invoice's `date`, described as the day "the contract was issued";
- what a preparation leaves behind at RSZ when the payment does not follow.

RSZ or a company's own simulation run can answer these. Until then the office takes the reference from the official service, as it does now.

## Amendment, 23 December 2026: a qualification run

Accepted by the agent under [D-5976a360-08f0-45f3-8a76-b0a6ea58eac6](../decisions-details.md#d-5976a360-08f0-45f3-8a76-b0a6ea58eac6). `npm run qualify:billretainment` lets a company test the search with its own access and writes a redacted evidence pack, as the CIaO run does ([runbook](../billretainment-qualification.md)). The two commands share their settings, table and redaction.

- **Simulation and search only.** The address is fixed and `paymentPreparations` is never called.
- **The company supplies RSZ's test numbers.** The repository does not copy them, and the pack names a row of RSZ's list, not a number.
- **It answers three of the questions above:** the token endpoint, a number without its leading zero, and the problem codes for an invalid token and, if refused, that number.
- **A pack is not RSZ's validation**, which production needs, and the adapter stays unqualified until a company records a run.
