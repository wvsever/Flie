# ADR 0136 — The file for the claim in a bankruptcy

Status: the owner accepted ticket [BC77](../belgian-construction-plan.md#ticket-bc77) on 24 December 2026, with the other fourteen of BC64 to BC78, under [D-e60bf3b6-1b4f-4ec1-a17a-555138526fc5](../decisions-details.md#d-e60bf3b6-1b4f-4ec1-a17a-555138526fc5). The details here were accepted by the agent on 2026-12-24 and have not been put to the owner one by one. Built locally with synthetic data; nothing is deployed. Migration `0189_bankruptcy_files.sql`.

## Context

When a customer or subcontractor goes bankrupt, the judgment sets the last day to enter a claim. The office must then find open invoices, work without an invoice and its material on site. A sole trader's bankruptcy is personal data.

## Decision

- **A company choice, off by default** (`bankruptcyFiles`): **Settings → Company choices → Files for a bankruptcy** ([ADR 0045](0045-company-choices.md)). While it is off nothing is listed, added or changed; a file can still be removed and the period keeps running.
- **What a file holds:** the party, its company number, the day of the judgment, the last day to enter the claim, the court, the trustee, the day and number of the claim, the day the file was closed, and up to 100 lines: invoice, work without an invoice, material on site, other.
- **The last day is typed from the judgment.** Flie does not work it out.
- **Lines from invoices:** the page offers the open invoices of a customer with the same name, with what is still open while payments are recorded ([ADR 0133](0133-customer-payments-and-reminders.md)), or their full amount with a warning.
- **A claim entered late is recorded as it happened.** After the last day the page says what the Code gives a late creditor, and to call a lawyer.
- **A list to print or copy.** Flie enters no claim, and says nothing about priority, set-off or stopping the work.
- **Administrators only.** Each reading that returns a file is audited; audit events hold no name. The Overview shows the day only, from thirty days before it.
- **Kept** for the company's years for payments after it was closed. An open file stays.

## How the texts are read

Not checked by a specialist.

| Text | Reading |
| --- | --- |
| Economic Law Code, art. XX.155, § 1 (`economic-law-code-2013`, `p-8d6d16c2f6aafe8bca728e37`) | The claim is entered at the latest on the day the judgment sets |
| The same Code, art. XX.156 | The claim states the creditor's identity, company number and seat, the amount and its causes, and any priority or security; otherwise the trustee can reject it or treat it as ordinary. A personal guarantee by a consumer is named in the claim or within three months of the judgment |
| The same Code, art. XX.165, second to fourth paragraphs (`p-e9fdaff5af7dac862100f195`) | A late creditor shares only in what is not yet paid out, at its own cost. That right ends when the creditors are called to the closing meeting (art. XX.170), and one year after the judgment at the latest, with exceptions for claims fixed in other proceedings. The page says "around" that day |
| The same Code, art. XX.194 | Goods that are still the company's own are not got back by a claim but by a court action, started before the first report verifying the claims is filed (art. XX.161: the judgment sets that day). The page says so beside material on site |

## Not in this slice

Entering the claim in the court's register, looking up bankruptcies, the open remarks of [BC64](../belgian-construction-plan.md#ticket-bc64) in the file, and other insolvency procedures. The weekly office e-mail counts claims to enter since 26 December 2026 ([ADR 0137](0137-office-registers.md)).

## Alternatives considered

- **Working out the last day.** Rejected: only the judgment sets it.
- **Marking the customer as bankrupt elsewhere in Flie.** Rejected: it would show the fact to people who do not need it.

## Amendment: open complaints (24 December 2026)

Open complaints of BC64 can be added for a subcontractor and are named for a customer ([ADR 0172](0172-links-between-papers.md)).

## Amendment: a warning before a payment or a reminder (30 December 2026)

Accepted by the agent. The office could keep a bankruptcy file about a company and still pay that company, or send it a reminder, because no other page knew of the file.

- **Where:** beside the chosen company on **Before a payment**, a ticked invoice on **Payment file**, a supplier invoice being recorded, and an opened invoice under **Paid and late invoices**. It names the day of the judgment and links to the files.
- **It blocks nothing** and changes no amount. It speaks of open files only, and only while the choice `bankruptcyFiles` is on.
- **Matched** by company number when both have one, otherwise by the same name. The same name under another number is another company.
- **Only what the office recorded.** Flie looks up no bankruptcies, so no warning says nothing about a company. When Flie could not look, it says so.
- **Less than a file:** `GET /bankruptcy-files/parties` gives administrators the number, the name and the day of the judgment. It is audited as a reading of the files, because a name can be a sole trader's.
- No migration and no new personal data.

How the text is read (Economic Law Code, art. XX.110, §§ 1 and 2, `economic-law-code-2013`): from the day of the judgment the bankrupt party no longer manages its goods, and payments made to it from that day cannot be invoked against the estate. So the warning says to ask the trustee which account to pay to, and to write to the trustee instead of sending a reminder. Set-off is left to a lawyer. This is an AI reading; no lawyer checked it.

The list of supplier invoices to pay and the bank-file pages followed in later amendments below.

Evidence: [EV-82bac8ed-f1e6-45ea-8051-bb89e1c428c6](../evidence/ev-82bac8ed-f1e6-45ea-8051-bb89e1c428c6.md).

## Amendment: money held back (30 December 2026)

Accepted by the agent. Money a customer or main contractor holds back ([ADR 0131](0131-held-amounts.md)) is owed to the company too, but the file offered only open invoices and complaints, so it was easily left out of the claim.

- **Offered as lines** of the kind *other*, with what is still held, for a party of the same name. The list also says when an open file does not claim it yet.
- **Not counted twice.** What was held from an invoice that is still open is left out, because that invoice contains it. Bank guarantees, insurance and deposits are left out too: they are not money this party keeps.
- **Not due yet is offered as well.** The page says why.
- **The warning of the previous amendment** also stands with an opened amount under **Money held back and guarantees**, for money of the company and for money it holds of a subcontractor.
- Administrators only. No migration, no new route, no new personal data and no company choice of its own.

How the text is read (Economic Law Code, art. XX.116, first paragraph, `economic-law-code-2013`): the judgment makes debts that are not due yet fall due against the bankrupt party. Whether a condition for the release was met stays a question for a lawyer. This is an AI reading; no lawyer checked it.

Not built here: following a line when the amount is released later, and a guarantee that the bankrupt party's bank gave. Both followed in the last amendment below.

Evidence: [EV-9e03eec0-a872-44d4-8e58-5255fa59a5da](../evidence/ev-9e03eec0-a872-44d4-8e58-5255fa59a5da.md).

## Amendment: a warning before an order or a contract (30 December 2026)

Accepted by the agent. The warning stood where money moves, but the office could still order material from a bankrupt supplier, or hire a bankrupt subcontractor, without being told of its own file.

- **Where:** in the form of a new order under **Purchases**, in the form and beside each company of a project's **Chain of companies**, and beside each open document under **Supplier invoices to pay**. On that list a credit note says to claim it from the trustee.
- **What it says for an order or a contract:** agree with the trustee, and ask the trustee in writing whether a running contract goes on.
- **Read once per page,** not once per company, so the audit holds one reading. When that failed, the list of invoices says so once and a form says it for the company typed.
- **Not on quotations,** because a quotation holds no customer's name to compare.
- It blocks nothing. Administrators only. No migration, no new route and no new personal data.

How the text is read (Economic Law Code, `economic-law-code-2013`): art. XX.110, § 2, covers all acts of the bankrupt party from the day of the judgment, not only payments. Under art. XX.139, § 1, the trustee decides whether contracts that the judgment did not end go on; the other party can demand that decision within fifteen days, and without a decision or an agreed longer term the contract counts as ended. Whether a contract ended by the judgment itself depends on that contract. This is an AI reading; no lawyer checked it.

Evidence: [EV-6be8a704-f09c-4c0d-bc2a-3cbd4428b3cc](../evidence/ev-6be8a704-f09c-4c0d-bc2a-3cbd4428b3cc.md).

## Amendment: money that moved after the judgment (1 January 2027)

Accepted by the agent for tickets [BC66](../belgian-construction/bc66.md), [BC70](../belgian-construction/bc70.md) and [BC77](../belgian-construction/bc77.md). The warnings so far stood before a payment. The bank's statement shows what really moved, and nobody compared it with the files.

- **Where:** on both pages that read a statement file ([ADR 0178](0178-matching-a-bank-file.md)), under the invoice chosen for a payment, when the other company has an open file and the bank booked the payment on the day of the judgment or later.
- **Both directions.** Money that went to the company itself, or that the company itself paid, does not count towards the estate. The bank's file does not say whether the trustee was behind it, so the text asks for that. It also says that the claim in the file does not change by itself.
- **Nothing for an earlier payment,** nor for a worker's receipts. It blocks nothing, changes no amount, and the page says so when it could not look.
- **The names come from the invoice,** never from the bank's file, which still does not leave the device. No migration, no new route, no new personal data and no company choice.

How the text is read (Economic Law Code, art. XX.110, § 2, `economic-law-code-2013`): payments by the bankrupt party, and payments to it, from the day of the judgment cannot be invoked against the estate. Payments shortly before the judgment (arts. XX.111 and following) are left to the trustee and a lawyer. This is an AI reading; no lawyer checked it.

Evidence: [EV-a2ddac6a-4761-4d19-ad9d-88a952e41c7b](../evidence/ev-a2ddac6a-4761-4d19-ad9d-88a952e41c7b.md).

## Amendment: what the company holds itself, and amounts paid since (1 January 2027)

Accepted by the agent for [BC77](../belgian-construction/bc77.md) and [BC68](../belgian-construction/bc68.md).

- **Security of the bankrupt party.** The company often holds money of a subcontractor, or a guarantee of its bank ([ADR 0131](0131-held-amounts.md)). The open file now names what is still held under that name, with the reference and the last day, and so does the list for the claim. It asks to check with the trustee before anything is released.
- **A guarantee of a bank or insurer** gets the last day to name it: three months after the judgment.
- **Amounts paid since.** When an invoice in the claim has less open now, or money held back was released, the file shows both amounts. Before the claim is entered it says to change the file; afterwards, to tell the trustee. Flie changes no line by itself.
- **Limits.** An invoice is followed only while the company records customers' payments. Money held back is recognised by the text Flie wrote for the line, so not after that text was changed, nor in another language than the one it was added in. A line to which the office added interest is named as well.
- Administrators only. No migration, no new route, no new personal data and no company choice.

How the text is read (Economic Law Code, arts. XX.155, § 1, and XX.156, second paragraph, `economic-law-code-2013`): the claim states its securities, and a creditor with a personal guarantee names it in the claim or within three months of the judgment, unless the bankruptcy is closed sooner. That a bank's or insurer's guarantee counts as one is our reading. Only a consumer who gave a guarantee is freed when it is not named. Whether money held may be kept (set-off) stays with a lawyer. This is an AI reading; no lawyer checked it.

Evidence: [EV-47bf2a68-5306-4a4d-ad04-203e1a50bfce](../evidence/ev-47bf2a68-5306-4a4d-ad04-203e1a50bfce.md).
