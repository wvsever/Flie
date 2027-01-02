# ADR 0095 — A page for when a worker leaves

Status: accepted by the agent on 24 December 2026, for the first slice of [BC53](../belgian-construction/bc53.md), which the project owner accepted that day ([D-95f0c843-acdb-4f1d-833b-f4830b14a1e8](../decisions-details.md#d-95f0c843-acdb-4f1d-833b-f4830b14a1e8)). Built locally with synthetic data; nothing is deployed. No legal validation.

## Context

When a contract ends the office hands over papers and passes facts to the social secretariat within days, from memory. Flie already holds the last day, the plan, the hours, the vehicle and the sign-in.

## Decision

- **One page per ended engagement** with the own company, opened from **Workers**, for administrators only. It is worked out in the browser from existing requests: no route, no migration and nothing stored.
- **Dates from the last day**, each with its text: unemployment certificate (royal decree of 25 November 1991, art. 137, § 1, 1°), certificate of employment (Employment Contracts Act, art. 21), Dimona exit (royal decree of 5 November 2002, art. 9), final wage (Wage Protection Act, art. 11, and the PC 124 wage agreement) and the individual account (royal decree of 8 August 1980, art. 21, § 2).
- **Working days** for the Dimona exit are counted Monday to Friday without public holidays, and the page says so; the decree does not define them. For the four days of PC 124 the page says that the text does not state which days they are.
- **Public holidays after the end** (royal decree of 18 April 1974, art. 14; PC 124 agreement of 10 April 2008): thirty days after more than one month of service, one holiday in fourteen days after fifteen days to one month, and sixty days for Christmas and 1 January unless the worker is recorded outside PC 124. The conditions are written beside them, because Flie does not know how the contract ended or whether there is a new employer.
- **Loose ends**, each with a link: shifts and absences planned in the 63 days after the last day, weeks with time not approved among the last six, catch-up rest not given, a vehicle still assigned and an active sign-in. What a later engagement of the same worker covers is left out. A part that cannot be read is named, so silence never means that nothing is open.
- **Two sheets to print:** the page itself for the social secretariat, and a draft certificate with only the dates and the kind of work, which the office types and Flie does not keep.
- **How the contract ended is not asked.** It would be a new fact about a person, and would only hide lines that the page can explain in a sentence.

## Consequences

The page repeats the limits of what it reads: rest is worked out from about six weeks back from today, so a departure long ago shows less. Nobody is reminded; the page has to be opened. The Dutch and French texts need a native speaker's review.

## Alternatives considered

- **Showing it inside the Workers list.** It would read the plan, hours and vehicles for every former worker.
- **Asking the reason for the end.** See above; a dismissal reason is sensitive and Flie gives no view on it.

## Amendment: weeks not given to payroll (25 December 2026)

The loose ends now include approved weeks that nobody marked as given to payroll ([ADR 0199](0199-weeks-given-to-payroll.md)), from the first week the company marked for anyone.

## Amendment: sites, work orders and receipts (30 December 2026)

Accepted by the agent. Ending an engagement leaves the worker's assignments and work orders as they were, so a site could keep a supervisor who had left, and work could stay with nobody. Receipts the company still owes were not named either.

- **Sites:** each active site where the worker is still supervisor or in the crew after the last day, with a link to end the assignment.
- **Work orders** assigned or started and not finished. Before the last day only those planned after it are named, because the others can still be done.
- **Expense receipts** ([ADR 0037](0037-expense-receipts.md)) of the engagement that wait for a decision, and the sum approved and not paid back yet. They show also when the worker has a new contract, because the money is still owed.
- **One new route,** `GET /workers/{id}/open-work`, for administrators only: the assignments and work orders of one worker across the sites. It holds nothing an administrator could not open per site. No migration, no new personal data and no company choice.
- **Nothing is changed.** The office ends the assignment and gives the work to someone else itself.

Evidence: [EV-dd4975e7-7489-4ba1-bb36-0688973aa2ad](../evidence/ev-dd4975e7-7489-4ba1-bb36-0688973aa2ad.md).

## Amendment, 2 January 2027: claims on the wage

Accepted by the agent. While `wageClaims` is on, the page names that a claim on the worker's wage still runs, with a link ([ADR 0250](0250-claims-on-a-wage.md), BC82). Not with a new contract after this one. Evidence: [EV-f7f7b475-3b95-46b9-89a7-1e7fed32b193](../evidence/ev-f7f7b475-3b95-46b9-89a7-1e7fed32b193.md).
