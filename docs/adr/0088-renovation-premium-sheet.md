# ADR 0088 — Renovation premium sheet per invoice

Status: accepted by the agent on 23 December 2026 for ticket [BC17](../belgian-construction-plan.md#ticket-bc17) under [D-5976a360-08f0-45f3-8a76-b0a6ea58eac6](../decisions-details.md#d-5976a360-08f0-45f3-8a76-b0a6ea58eac6): it deploys nothing, spends nothing, files nothing, touches no credential or sign-in, adds no fact about a named worker or the customer, and turns no rule into a block. Built locally with synthetic data. Register entry: [D-e7df486c-0a62-4385-8f93-bda674c0c838](../decisions-details.md#d-e7df486c-0a62-4385-8f93-bda674c0c838). Migration `0147_premium_sheets.sql`.

## Context

A private customer who asks a regional renovation premium needs an invoice with enough detail and a certificate the contractor fills in and signs. The owner accepted the evidence sheet of BC17 in [D-afb0994f-6af7-4eb8-9c6f-ca0cb7db2776](../decisions-details.md#d-afb0994f-6af7-4eb8-9c6f-ca0cb7db2776). The texts are read in [legal sources](../legal-sources.md#mijn-verbouwpremie-technical-rules-and-the-adaptation-premium-works-list); the articles and the nine Flemish forms were read again for this ADR on 23 December 2026.

## Decision

- **One sheet per invoice** (`premium_sheets`), on its own page behind the invoice. The office picks the site, answers when the customer applies and whether the invoice is in the applicant's name, types the day the works were done, and marks the lines the premium concerns with a category. Only a marked line asks measurable facts, and each stays optional.
- **The site's recorded region picks the rules.** Flanders has the Mijn VerbouwPremie categories, Brussels its annex codes. Wallonia, and a site without a region, read *not supported* or *not recorded* and ask nothing.
- **Two Flemish rule versions by application date:** the ministerial decree of 26 June 2025 for 1 July 2025 to 28 February 2026, and that of 25 February 2026 from 1 March 2026. Without an answer the sheet uses the later one and says so.
- **The browser works out the advice** in `premium-rules.ts`, rules version 2, each note with its article: missing facts per line, a value outside the region's limit, a category below €1,000 excluding VAT, an invoice not in the applicant's name, no electrical inspection date, no proof of ventilation, works that count only with others. The server stores facts and applies no rule.
- **What Flie holds is offered, not typed again:** the last finished work order's day, the site's declaration-of-works numbers, a work-order photo for glazing, and the invoice's own parties, number, date and amounts.
- **The printed sheet follows the region's form** and prints the form's declarations in their own Dutch words for the signer to read. Flie never ticks, signs or stamps one, and does not produce the official form. A fact the decree asks but the form has no box for is marked as one for the invoice.
- **An issued sheet is kept word for word** (`premium_statements`), as printed text with the rules version, for an issued invoice only. A changed fact, rule or wording makes a new one; the older ones never change. At most 20 per invoice.
- **Administrators only** (`invoices:manage`), reads included; others get *not found*, as on every invoice route. Audit events name versions only.
- **Retention.** Both go with the invoice. Discarding a draft invoice deletes its sheet.

## How the texts are read

- **The lowest Rd** (roof 4.5, outside 3, inside 2, floor 2), **the highest Ug** (1.0), **U of a solid door** (2.0) and **lambda** (0.065) come from the forms, art. 5.189, § 2, 3° and the 2026 decree, arts. 3 and 6.
- **€1,000** (Besluit Vlaamse Codex Wonen van 2021, art. 5.189, § 6) counts per category over all the customer's invoices, so one low invoice is a point to check. Heat pumps and boilers are outside those six categories.
- **The invoice's age** (art. 5.191, § 1): at most two years on the day of the application.
- **Asbestos:** the 2025 decree asks a date, the 2026 decree the 30bis declaration number, or the date of the notice to FOD WASO when no declaration is due.
- **Brussels** (decree of 31 March 2022): the invoice details of art. 1, 9° and the 12 months of art. 12, § 1. The administration's model of attestation is not saved, so the sheet says it does not replace it. The administration's [public page](https://environnement.brussels/citoyen/services-et-demandes/primes-et-aides-financieres/les-primes-renolution), read on 23 December 2026, says the premiums are suspended; the sheet shows that with its date.

## Not in this slice

Solar water heaters and heat pumps outside homes, which the 2026 decree no longer covers for this premium; facts taken from the quotation line (built on 24 December 2026, [ADR 0166](0166-premium-facts-on-a-quotation-line.md)); a worker's certificate of competence taken from [BC8](../belgian-construction-plan.md#ticket-bc8), because naming a worker on a customer's paper needs the owner's yes, so the number is typed; the EAN code, which the customer has; Wallonia; the regional basic conditions a Breyne contract annexes. No specialist validated the readings, and the Dutch and French texts need a native speaker's review.

## Alternatives considered

- **Filling in the official PDF.** Rejected by the ticket: it could pass for a signed certificate.
- **Storing only the facts and the rules version.** An issued sheet would need every old rule and wording kept to print the same text.
- **Facts on the project.** One project can have several invoices and only some lines concern a premium.

## Amendment: a recorded certificate number (28 December 2026)

A company can choose that the certificate-number field suggests the numbers recorded for its workers ([ADR 0211](0211-certificate-numbers-on-the-premium-sheet.md)). It is off by default, and typing still works.
