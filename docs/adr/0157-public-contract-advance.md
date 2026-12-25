# ADR 0157 — The advance on a public contract

Status: accepted by the agent on 24 December 2026, for [BC81](../belgian-construction/bc81.md), which the project owner accepted that day ([D-fe4c4a45-76a7-4255-9b3f-46cf0e9ccdf4](../decisions/d-fe4c4a45-76a7-4255-9b3f-46cf0e9ccdf4.md#d-fe4c4a45-76a7-4255-9b3f-46cf0e9ccdf4)). Built locally with synthetic data; nothing is deployed. No legal validation.

## Context

Since 1 January 2024 many public authorities must pay a small or medium-sized contractor an advance. Flie holds the contract and its claims ([ADR 0082](0082-public-works-contracts.md)) and the contract value, but not the facts that decide the advance.

## Decision

- **One record per public contract** (`public_advances`, migration 0210): the kind of authority, the procedure, a kind of contract the Act leaves out, the length in tenths of a month, a percentage in the documents, the VAT, whether the documents set another rhythm of set-off, and *asked on*, *received on* and the amount. An empty fact means *not known*.
- **The company's size is a company choice**, `companySize`, empty until an administrator picks one. It holds no personal data.
- **Worked out in the browser as advice; nothing is stored.** The page says "an advance is due by the Act", "only if the documents say so" with the reason, or "not known yet" with the facts that are missing. It gives the articles, the percentage, the reference value and the amount, at most €225,000.
- **VAT charged by the authority:** the Act counts "all taxes", so the page shows the amount without and with 21% VAT and says that this is not settled.
- **The estimated value** decides whether the articles apply (from €30,000). When only the contract value is known, that is used and the page asks to check the estimate.
- **Set-off, art. 12/8:** at 30% and at 60% of the original amount half of the advance is taken back. The work done is taken to be the sum of the recorded claims, and the page says so. Nothing is shown when the documents set another rhythm.
- **The dated request prints.** Flie does not send it or store the paper.
- Administrators only. The audit names the project, never an amount.

## Alternatives considered

Storing the outcome, which would go stale with the contract value or the size; guessing a missing fact, which would show an amount nobody can rely on; a day by which the advance must be paid, because no such period was found.

## Consequences

The record goes with its contract, and so with the archived project under ended-record retention. Not built: the special cases of art. 12/4, § 2 above €225,000; subtracting the set-off from a claim's expected payment; a line on the Overview. For a specialist: the taxes in the reference value when the VAT is reverse charged, whether linked companies count for the size, and how the list in the royal decree of 14 January 2013 fits beside the Act. The Dutch and French texts need a native speaker's review.

## Amendment: what to expect for a claim (24 December 2026)

Accepted by the agent on 24 December 2026 within the ticket; no migration.

Beside a contract's claims the page names the claim that brings the work done to 30% or 60% of the original amount, and what to expect for it once half of the advance is set off (art. 12/8). The set-off is never more than the claim; the rest goes to the next one. A claim paid before the advance arrived is passed over. The amount includes VAT at the contract's rate, or none when the authority charges it. Nothing shows when the documents set another rhythm, or while the amount received or its day is not recorded. Price revision, fines and other deductions are not counted, so the line says "about".

Still not built: the special cases of art. 12/4, § 2 above €225,000, and a line on the Overview.

## Amendment: an advance that does not come (25 December 2026)

Accepted by the agent within the ticket; no migration.

The Overview and the weekly office e-mail ([ADR 0137](0137-office-registers.md)) count the advances asked for at least 30 days ago without a day received, in projects that are not archived. The count names no project, authority or amount. The 30 days are an office rhythm and not a legal period: no text read says by when an advance must be paid. A contract for which nothing was asked is not counted, because whether an advance is due is worked out on its own page.

Still not built: the special cases of art. 12/4, § 2 above €225,000.
