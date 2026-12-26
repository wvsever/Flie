# ADR 0098 — An inspector's notice about unpaid wages further down the chain

Status: accepted by the agent on 24 December 2026, for the first slice of [BC46](../belgian-construction/bc46.md), which the project owner accepted on 6 December 2026 ([D-afb0994f-6af7-4eb8-9c6f-ca0cb7db2776](../decisions-details.md#d-afb0994f-6af7-4eb8-9c6f-ca0cb7db2776)). Built locally with synthetic data; nothing is deployed. Migration `0158_wage_notices.sql`. No legal validation.

## Context

The social inspection can tell a company in writing that a contractor working for it, directly or further down, seriously fails to pay wages (Social Penal Code, art. 49/1). After 14 working days the company is jointly liable for wages of that contractor's workers, for the period the notice names and at most one year (Wage Protection Act of 12 April 1965, art. 35/3, § 4). It must put up a copy where the works are done (art. 35/4). If it proves how many hours a worker spent on its works, its liability is limited to those hours (art. 35/3, § 2). The office gets such a letter rarely and has little time.

## Decision

- **One record per notice** (`wage_notices`): the company named, its number, the day received, the period as the notice names it, a reference and the day a copy was put up. Administrators only, with a version and an audit event that names no company.
- **The inspector's list of workers and wages is not stored**, and the page says so.
- **Two start days.** No text read says whether Saturday is a working day here, so the browser shows both, the earliest first. Sundays and the ten public holidays do not count; a company's own days off do, which gives the earlier day. The day of the notice itself is not counted. A period typed from the notice replaces them, unless it starts before the earliest day; then both are shown.
- **Counted from the day received.** The act says *after the notice*; whether that is the sending or the receipt is not settled.
- **Projects** come from the recorded chains ([ADR 0030](0030-project-chain.md)), by company number when both have one and else by name. A company hired directly is marked: since art. 35/6/1 another rule covers it, with the [statement on wages due](0031-subcontractor-dossier.md). For such a company the page leaves out the 14 working days after the notice and the one year, and says that without a signed statement the liability can already exist (art. 35/6/3). A company in no recorded chain gets both rules.
- **Hours** are the time Flie holds of that employer's workers, per worker, site and month, on the days it engaged them. Read when asked, stored nowhere, and only when exactly one employer on record fits.
- **Advice only.** Flie pays nothing, holds nothing back, ends no contract and does not say whether the company is liable. The page says to talk to an adviser first.
- **No company choice.** It adds no data about workers and appears only on the administrators' dossier.

## Consequences

A company in no chain and not in the dossier shows no projects or hours; the page says so. A sole trader's name is personal data: an administrator removes the notice. No automatic end is set, because no period was read; that is a question for a specialist.

## Alternatives considered

- **A field on the dossier's employer.** Companies further down the chain are often not in the dossier.
- **One start day.** It would state as certain what the texts leave open.

## Not built

The same for illegally staying workers (art. 49/2) and for direct contracts (art. 49/3), which have their own rules; whether ending the subcontract within the 14 days ends the exposure; a reminder outside the page.
