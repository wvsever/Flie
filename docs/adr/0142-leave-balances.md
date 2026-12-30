# ADR 0142 — Leave taken and left: the office types the days, the browser subtracts

Status: the owner accepted the ticket on 24 December 2026 ([D-e60bf3b6-1b4f-4ec1-a17a-555138526fc5](../decisions/d-e60bf3b6-1b4f-4ec1-a17a-555138526fc5.md#d-e60bf3b6-1b4f-4ec1-a17a-555138526fc5)); everything else here was accepted by the agent the same day. Built locally with synthetic data; nothing is deployed and nothing is validated by a specialist.

## Context

[BC71](../belgian-construction/bc71.md): the office wants to see who still has holiday days before the year ends. Holiday is taken within the year (royal decree of 30 March 1967, art. 64). Flie knows no status, working pattern or earned days, so it cannot work out an entitlement.

## Decision

- **A company choice, off by default** (`leaveBalance`). Administrators only.
- **Two numbers per worker and year** (`leave_allowances`, migration 0195): the days, and a correction for days taken outside Flie or counted wrongly. Both in half days. No reason and no note.
- **The balance is worked out in the browser and never stored:** the typed days, less approved holiday requests, less the building holiday in the company calendar, less the correction.
- **What counts:** Monday to Friday, without the calendar's public holidays and collective rest days. A part of a day counts as half a day. A day in two requests, or inside the closure, counts once. The closure counts only while the worker is engaged by the company.
- **What does not count:** other time-off categories, absences the office planned itself, and days off for one site or region.
- **A worker who leaves** is shown with the last day and a line that the payroll office settles the holiday.
- **Kept** as long as planning records, on the company's own period; deleted on erasure; in the worker's data export.

## Consequences

Flie counts for a five-day week, so the office corrects part-time work by hand. Below zero shows as days taken too many. Nothing refuses a time-off request, and workers do not see the balance.

**For a specialist:** which cases may move holiday to a later year, and how a payroll office wants part-time days counted.

## Amendment, 30 December 2026: the closure and long service

The figures also show whose days do not cover the building holiday ([ADR 0239](0239-closure-days-not-covered.md)); `GET /leave-allowances` names agency workers, students and flexi-jobs in `apart` for it. One press adds the extra days for long service to a figure ([ADR 0241](0241-long-service.md)).
