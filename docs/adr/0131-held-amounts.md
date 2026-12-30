# ADR 0131 — Money held back and guarantees

Status: accepted by the agent on 24 December 2026, for [BC68](../belgian-construction/bc68.md), which the project owner accepted that day ([D-e60bf3b6-1b4f-4ec1-a17a-555138526fc5](../decisions-details.md#d-e60bf3b6-1b4f-4ec1-a17a-555138526fc5)). Built locally with synthetic data; nothing is deployed. No legal validation.

## Context

Customers hold back money or ask a bank guarantee, and the company does the same with subcontractors. Asking it back is easily forgotten. Flie followed only the guarantee of public works ([ADR 0082](0082-public-works-contracts.md)), which stays there.

## Decision

- **An amount per project** (`held_amounts`, migration 0184): whose it is, the other party, its form (money, bank guarantee, insurance, deposit), the amount, the condition and reference, since when, and a last day when the paper names one.
- **Requests to release** (`held_releases`): for the provisional acceptance, the final one or another reason, the day asked and the day it came. Together they never exceed the amount; the server checks this against the version it read.
- **Two rules.** *Breyne* (royal decree of 21 October 1971, art. 3) releases half at each acceptance: once that day is recorded ([ADR 0129](0129-acceptance-dates.md)) the page says which half can be asked, and counts the fifteen days from the request. An odd cent goes with the second half. *Contract* shows only the condition the office typed: no law read gives a general rule.
- **No interest is calculated**, although the decree makes it due after the fifteen days. *Changed by the amendment on interest below.*
- **The request prints** with the amount, the acceptance and the rule or condition. The office sends it and records the day.
- **The Overview** counts amounts that need attention: a half that can be asked, a late release, or a guarantee that ends within sixty days. Administrators only.

## Alternatives considered

A field on the invoice, which would not cover bank guarantees or amounts held of subcontractors.

## Consequences

Goes with its archived project under ended-record retention. Not built: a link to the invoice or payment, interest, and part releases of public works, which have their own page. For a specialist: whether the fifteen days need a registered letter. The Dutch and French texts need a native speaker's review.

## Amendment: the invoice (24 December 2026)

Money held back can name the invoice it was held from ([ADR 0172](0172-links-between-papers.md), migration 0232).

## Amendment: interest (24 December 2026)

A late release under the Breyne rules shows its interest at the legal rate ([ADR 0177](0177-interest-and-costs-on-late-payment.md), migration 0240).

## Amendment: a bankrupt party (30 December 2026)

What a bankrupt party holds back is offered in the file for the claim, and an opened amount warns when the office keeps such a file ([ADR 0136](0136-bankruptcy-claim-files.md#amendment-money-held-back-30-december-2026)).
