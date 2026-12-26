# ADR 0196 — Later orders of a prevention measure

Status: accepted by the agent on 24 December 2026, for [BC59](../belgian-construction/bc59.md), which the project owner accepted. The details here were not put to the owner one by one. Built locally with synthetic data; nothing is deployed.

## Context

A quotation can mark lines as prevention measures of the customer's safety and health plan ([ADR 0120](0120-quotation-safety-plan.md)). When the customer later orders more of one, such as two more weeks of scaffold, the office made an unrelated quotation. Nobody could see from the accepted quotation what was ordered on top. Extra work with a price and an approval already existed ([ADR 0163](0163-extra-work-approved-by-the-customer.md)).

## Decision

- **An extra can name one marked line** that it orders more of: a line marked as a prevention measure, in an accepted version that answers a safety and health plan, of another quotation of the same project. The server refuses any other line.
- **Started from the accepted quotation.** The card **Prevention measures ordered later** lists each marked line with what was ordered on top, its state and its amount. The office types a quantity. Flie makes a draft quotation with one line, at the price, cost and tax code of the marked line, marks it as extra work and opens it. The office can change it before sending.
- **The accepted version never changes**, and a later order is not added to its separate price for prevention.
- **After an amendment** the card still shows what was ordered on the version before, by following each line back to its first version.
- **The rest is ADR 0163**: the customer's approval, billing per line, and no block when an approval is missing.
- Migration `0262` adds `quotation_extras.measure_line_id`. It holds no personal data. Administrators only.

## Consequences

- Marking an extra made by hand with a measure is possible for the server but has no field on the page.
- If the connection drops while starting an extra, trying again on the same page continues with the same draft. A draft without a line can stay behind when the office leaves the page.
- When the tax code was switched off, another active code at the same rate is used; without one the page asks to add it.
- The Dutch and French texts need a native speaker's review.

## Alternatives considered

- **More quantity on the accepted line.** Rejected: an accepted version is what the customer agreed to.
- **A separate list of measures.** Rejected: a second price list beside quotations and extras.
