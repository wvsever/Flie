# ADR 0228 — Where a recalled product was installed

Status: accepted by the agent on 30 December 2026, within [BC106](../belgian-construction/bc106.md), which the project owner accepted that day. Built locally with synthetic data; nothing is deployed. The legal reading is an AI review, not a lawyer's.

## Context

When a supplier or authority says that a product is faulty, the company must find every site where it went. Names stand in orders, installed devices, appliances in service, hazardous products and booked material, each on its own page.

## Decision

- **One search** over those five by product, model or serial number, with site, customer, day and supplier. **It stores nothing.**
- **Whole words count.** "K7" finds "Kabelklem K7"; "K70" is listed apart as similar and never counted. At most 300 per kind, and the page says when there are more.
- **The customer** is the one on the device, else who the last issued invoice went to, else the customer with access to the project. An unknown supplier or customer is named as unknown.
- **How far back:** the page shows the oldest purchase and device it could look at, because purchases are deleted after their retention period.
- **Who was told, a company choice, off by default** (`productRecalls`; table `recall_notices`, migration 0332): per site the customer, product, supplier, the day they were told and a remark as one encrypted text ([ADR 0153](0153-encrypted-personal-records.md)), and the day it was solved outside it. The letter per customer is drafted and not stored.
- **Deleted:** solved lines after `productRecallYears` (1 to 10, 10 by default), by an administrator, or with a customer's erasure. An open line stays and keeps its site. A customer's export holds the lines of their sites.
- **Administrators only.**

## Consequences

- Without the installation's key nothing can be kept; the search still works.
- A Worker rolled back to the previous version ignores the table, and does not delete its lines.
- The result is only as good as the product names typed.

Legal basis: Civil Code, art. 6.44, for products put on the market before 9 December 2026; Directive (EU) 2024/2853, art. 8, for later ones, with one month to name the supplier (the Chamber adopted the Belgian act on 15 December 2026, DOC 56 1784; its publication was not verified); Regulation (EU) 2023/988, arts. 12, 35 and 36, whose fixed recall notice the drafted letter is not, as the page says; Regulation (EU) 305/2011, art. 16 (old regime, until 2040) and Regulation (EU) 2024/3110, art. 20 (new regime). An AI review of 30 December 2026 checked these rules against the official texts and corrected them ([report](../legal-review-2026-12-24/24-purchases-invoices.md)); no lawyer did. Not known: whether a contractor who supplies and fits is a "distributor" there, so Flie names no duty.

## Alternatives considered

- **A register of installed products.** Rejected: typing every product for the rare day one is faulty.
- **Counting similar names.** Rejected: a wrong site in a safety letter is worse than one more line to look at.

Evidence: [EV-d5d1d33d-28eb-4b70-8356-0054c06a5e23](../evidence/ev-d5d1d33d-28eb-4b70-8356-0054c06a5e23.md). The Dutch and French texts need a native speaker's review.
