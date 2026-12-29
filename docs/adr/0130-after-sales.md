# ADR 0130 — Complaints and repairs after handover, as a company choice

Status: accepted by the agent on 24 December 2026, for [BC64](../belgian-construction/bc64.md), which the project owner accepted that day ([D-e60bf3b6-1b4f-4ec1-a17a-555138526fc5](../decisions-details.md#d-e60bf3b6-1b4f-4ec1-a17a-555138526fc5)). Off by default follows the owner’s rule for new records about people. Built locally with synthetic data; nothing is deployed. No legal validation.

## Context

After handover customers call about defects. Snags stop at acceptance: they are refused on an archived site, and their photos go after the photo period. No text read asks a company to keep such a file; it is office work that Flie can carry.

## Decision

- **A company choice, off by default** (`afterSales`, a row of `company_choice_values`), under **Settings → Company choices** ([ADR 0045](0045-company-choices.md)). While it is off the server lists, adds and changes nothing. What was recorded can still be removed, and still goes after its years.
- **One file per complaint** (`after_sales_files`, migration 0183), at a site in Flie, archived or not, or at a typed address: who reported it and when, what is wrong, who pays (not decided, guarantee, the customer), the state, the next step and its day, the subcontractor or supplier concerned, and the first file when the defect comes back. A refused file needs a reason and can be opened again.
- **Flie never says that a guarantee applies.** It puts the day of the report next to the end of the contract's guarantee and to ten years after the last recorded acceptance ([ADR 0129](0129-acceptance-dates.md)).
- **Up to ten photos** per file, private, under the rules and the storage budget of work-order photos ([ADR 0010](0010-work-order-photos.md)), but kept as long as the file.
- **One tap makes a customer visit, a work order or a snag** through the existing endpoints; the file keeps the link. On an archived site the page first offers to restore it, after a question.
- **Three papers to print:** a confirmation, a visit report to sign, and a letter to the subcontractor or supplier. None admits or claims liability, and Flie sends none.
- **Retention:** a closed file goes with its photos after 1 to 11 full calendar years, 10 by default, at most 25 a night. An open file is never deleted. Eleven years covers ten years and three months. A site stays while a file points at it.
- **Administrators only.** The audit names the state and the links, never what was typed.

## Alternatives considered

Snags on archived sites, which would mix the handover list with later complaints and lose photos early; a table for customers, which would copy names Flie holds elsewhere.

## Consequences

The name of the person who reported is free text: it is in no export per person, and an administrator corrects or removes it on the file. Not built: a customer's own report through the customer page, e-mail. The Dutch and French texts need a native speaker's review.

*24 December 2026:* the technician's page is a company choice of its own ([ADR 0176](0176-technicians-job-page.md)). A file now also lists what technicians recorded.

## Amendment: by e-mail (24 December 2026)

An administrator can e-mail each of the three papers from the same page, as a company choice that is off by default ([ADR 0190](0190-letters-by-email.md)).

## Amendment: reports by customers (24 December 2026)

A customer can open a file from their own area, as a company choice that is off by default ([ADR 0193](0193-defects-reported-by-customers.md)).

## Amendment: photos from customers (29 December 2026)

A customer can add photos to the defect they reported, as a company choice that is off by default. They stand with the complaint, encrypted and marked as from the customer ([ADR 0193, amendment](0193-defects-reported-by-customers.md#amendment-29-december-2026-photos-from-the-customer)).
