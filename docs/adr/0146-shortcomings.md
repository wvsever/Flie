# ADR 0146 — A subcontractor or supplier who does not deliver

Status: the owner accepted ticket [BC86](../belgian-construction-plan.md#ticket-bc86) on 24 December 2026, with BC79 to BC84 and BC87 to BC93. The details here were chosen by the agent on 2026-12-24 and have not been put to the owner one by one. Built locally with synthetic data; nothing is deployed. Migration `0199_shortcomings.sql`.

## Context

When a subcontractor does not turn up or goods do not arrive, the contractor often calls for weeks, sends someone else and holds back money. Without a formal notice first, and proof of what was wrong, that bill may stay with the contractor. Flie already holds the planned days, the open snags and the undelivered lines.

## Decision

- **A file per site and party.** The party is a recorded employer other than the company itself, or an open purchase order. The file says what was agreed, what is missing and since when.
- **Proof picked from what Flie holds:** days the party's people were planned in the last 180 days, with how many and never who; open snags with their number of photos; undelivered lines. The file keeps the words as they were when picked, so a later change does not alter what was sent.
- **The office chooses the term.** The law gives no number of days, so Flie names none. From the day after the term, the list says it passed.
- **Three draft letters to print or copy:** the formal notice, suspending payment, and replacing the party. The last two show the law's condition first and advise to ask the adviser. The reason typed for them is on the paper only.
- **Costs beside what is still owed.** Both are typed, and shown as facts. Flie sets nothing off and does not say who is at fault.
- **Who sees it:** administrators everything. A supervisor records the facts for sites they supervise, until the notice is sent, and never sees an amount. Workers see nothing.
- **Kept** for the company's years for payments after the file was closed. An open file stays, and keeps its site.
- **Always on.** It asks for no data about named workers. For a one-person company the file is personal data, so an administrator can remove it at any time. It is not encrypted: the owner's condition named other tickets.

## How the texts are read

Not checked by a specialist. Source: `civil-code-book-5-obligations-2022`.

| Text | Reading |
| --- | --- |
| Art. 5.83 (`p-7bd549d26cbb47506caeef00`) | Performance, damages, termination and a lower price ask for a notice first |
| Art. 5.231 (`p-402b986f8f146875e5221b3d`) | A notice clearly and unambiguously demands performance |
| Art. 5.239, § 3 (`p-e855560933a90dee4018f909`) | Suspending needs a notice that gives the reason |
| Art. 5.85 (`p-c85301218aad171b85b1bae1`) | Replacing without a judge or a clause only in urgency or other exceptional circumstances, after recording the failure, in writing and at one's own risk |

## Limits

- The contract may say otherwise, and older contracts can follow the old Code.
- When no notice is needed (art. 5.233), and whether an e-mail counts, is for the adviser.
- The Overview and the weekly e-mail count passed terms only, without the party ([ADR 0171](0171-open-paperwork-reminders.md)).
- Dutch and French letters need a native speaker.

## Alternatives considered

- **A default term.** Rejected: the Code gives none, and a number would look like a rule.
- **Linking to live snags and lines.** Rejected: the notice must keep saying what it said.
