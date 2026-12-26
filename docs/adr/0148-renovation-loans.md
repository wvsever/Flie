# ADR 0148 — A customer who pays with a renovation loan

Status: the owner accepted ticket [BC83](../belgian-construction-plan.md#ticket-bc83) on 24 December 2026, on the condition that new personal data is encrypted and can be deleted. The details here were chosen by the agent on 2026-12-24 and have not been put to the owner one by one. Built locally with synthetic data; nothing is deployed. Migration `0201_renovation_loans.sql`.

## Context

Some public lenders refuse a loan for work that was signed, paid, invoiced or started too early. A deposit asked too soon can cost the customer the loan. That a customer applies for one says something about their finances.

## Decision

- **A company choice, off by default** (`renovationLoans`, [ADR 0045](0045-company-choices.md)). While it is off the quotation shows no field and the server refuses values. A record made earlier can still be removed.
- **One mark per quotation:** the lender (SWCS, Walloon Housing Fund, Mijn VerbouwLening, other) and up to three days: applied, project approved, loan signed. Never an income or an amount. Administrators only.
- **The lender's rule with its source, and a warning** when the quotation was accepted, the contract signed, a first invoice issued or a first shift planned before the application, or while no application is recorded. Every warning ends in "ask the lender". Nothing is blocked, and Flie never says that a loan is safe or lost.
- **Per lender only what its text says.** In Flanders the warning looks at invoices and the age of the quotation, not at the signature or the plan. For the Housing Fund it also looks at work planned before the approval. For the SWCS it also looks at invoices and work before the loan is signed, because the lender's page says so. For both Walloon lenders it names the day two years after the loan was signed.
- **Encrypted** as one text ([ADR 0153](0153-encrypted-personal-records.md)). The database shows only that a quotation has a record, its version and when it changed. Without the installation's key nothing is stored or shown.
- **Deleted** in four ways: a Remove button, which also works while the choice is off or the key is missing; the erasure of a customer with access to the quotation's project, now or before; the nightly run, after three whole calendar years without a change; and with the quotation. The audit events about the record go with the nightly run and the erasure.
- **In the customer's data export**, opened. A record that does not open is named as unreadable, never left out.

## How the texts are read

Not checked by a specialist.

| Text | Reading |
| --- | --- |
| SWCS general credit rules of 8 October 2026, arts. III-5, § 1, 5°, and IV-5 (`walloon-swcs-general-credit-rules-2026-10-08`, `p-414ecaed184d24fef9d9ecf8`) | Work not begun, nothing paid to the contractor and no contract yet; the text names no day |
| SWCS page of 30 September 2026 (`swcs-renovation-regime-news-2026-09-30`; guidance of the lender, not law) | No work and no deposit before the loan is signed |
| The same, art. III-9, § 3 (`p-4472e680cde24854d73b41f0`) | All work done within two years |
| Walloon Housing Fund, arts. 3 and 22 (`walloon-flw-specific-credit-rules-2026-10-08`, `p-3eceb10d167189bebf5273f8`) | Application before the contract; no work before the technical project is approved |
| Flemish Energy Decree, art. 7.9.2/0/15 (`flemish-energy-decree-2010`, `p-9618b334e0927385f9876041`) | Quotations at most 6 months old at the application, 12 for co-owners |
| The same, art. 7.9.2/0/16 (`p-e12647bdc7177f90a6d9ee10`) | Paid on invoices dated from the application |

## Limits

- Invoices and shifts are those of the whole project, so a project with several quotations can warn about another one's.
- A deposit without an invoice is seen only once the office types its day (see the amendment).
- A customer without a customer account is not erased in Flie; the Remove button is then the way.
- Whether a contract "only if the loan is granted" counts is not settled. The Flemish decree of 12 December 2025 was not read. No Brussels or German-speaking rules were found.
- The three years are a choice of the agent. No law read sets a period.
- The demo has no key, so it has no example.

## Alternatives considered

- **Keeping the lender readable to filter on.** Rejected: that alone tells who borrows.
- **Blocking acceptance.** Rejected: the customer and the lender decide.

## Amendment: a deposit without an invoice (24 December 2026)

Chosen by the agent. For the SWCS and an unknown lender the record holds a fourth day: that of a deposit received without an invoice (`depositOn`). Flie names it when it falls before the application and, for the SWCS, before the loan is signed. The SWCS rules want nothing paid to the contractor, and its page wants no deposit before the signature. The texts read for the Housing Fund and Flanders do not mention a deposit, so the day is not asked there and the server refuses it (`not-for-lender`). It is encrypted, exported and deleted with the rest of the record; an amount is never asked. A record made earlier reads as having no such day, so no migration is needed.
