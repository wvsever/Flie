# ADR 0077 — Wage categories in the payroll file

Status: accepted by the project owner on 23 December 2026, who chose to record each manual worker's wage category and daily travel for the payroll export ([D-9fc9849c-d9fa-4585-934b-ae6dfa26d495](../decisions-details.md#d-9fc9849c-d9fa-4585-934b-ae6dfa26d495)). This ADR covers the wage category; daily travel follows. Built locally with synthetic data; nothing is deployed.

## Context

[BC35](../belgian-construction-plan.md#ticket-bc35) asks for the facts a PC 124 payroll office needs. The sector sets a minimum wage per category, and the employer decides each worker's category (agreement of 12 June 2014 on worker categories, 123570/CO/124, art. 12). Flie recorded neither.

## Decision

- **A category per worker, from a date** (`wage_categories`, migration 0109): I, I A, II, II A, III or IV (arts. 4 to 9), foreman (*meestergast*, art. 13), or none stated. A crew leader (*ploegbaas*, art. 14) is a mark beside a category, because a crew leader keeps one of their own. Each value counts until the worker's next one. A mistake is removed and recorded again.
- **Administrators only**, on **Payroll export → Wage categories per worker** (`/payroll/wage-categories`), lazily loaded. The worker sees it in their data export, not on a screen.
- **The payroll file repeats it.** Two columns, `wage_category` and `crew_leader`, come last on every line, so earlier columns keep their place. They follow the line's day, so a change within a week shows on the right days.
- **A missing category never holds the file back.** The export names the workers marked as PC 124 blue-collar ([ADR 0039](0039-safety-qualifications.md)) who have none on some day of the file.
- **Flie suggests no category.** The page repeats, shortened, what each article covers, including the terms after which a starter moves up.
- **No minimum wage is shown.** The amounts change every quarter. The only saved copy of the current ones is a database page, which is not a recorded instrument with its effective date, so the condition of [D-bf59c872-9df9-4bde-b484-8a3a0a404375](../decisions-details.md#d-bf59c872-9df9-4bde-b484-8a3a0a404375) is not met. The page says so and links to the federal employment service.
- **Privacy.** The audit names the worker and the date, not the category. The values are in the person's data export (`wageCategories`), and are deleted on erasure and when a former worker is deleted under the ended-record period.

## Consequences

A payroll office that reads the file by position sees two more columns at the end. A file built again for an earlier week uses the categories as recorded now.

The nightly clean-up now also deletes a former worker's overtime and Saturday agreements ([ADR 0044](0044-working-time-advice.md)). Before, such an agreement stopped the deletion of that worker with a database error.

Not in this slice: daily travel, sector allowances, dated minimum wages, a reminder when a starter's term ends, and the change of category as an adjustment after a week was exported. Nothing is validated by a specialist, and the Dutch and French texts need a native speaker's review.

## Alternatives considered

- **A field on the engagement.** An engagement can last years while the category changes; a dated value keeps the history.
- **Suggesting a category from the trade.** The employer alone decides it, and the articles depend on skill and experience Flie does not know.
- **Columns only when a category is recorded.** The file's shape would then change from week to week.
