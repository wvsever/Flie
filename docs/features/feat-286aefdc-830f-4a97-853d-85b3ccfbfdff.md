# Working hours from the work rules in planning

[Back to the feature index](../features.md)

## FEAT-286aefdc-830f-4a97-853d-85b3ccfbfdff

**Working hours from the work rules in planning**

**Status** — Partly implemented: proposed on 5 December 2026 from a third reading of the texts in `legal-sources/` and accepted by the project owner on 6 December 2026 ([D-afb0994f-6af7-4eb8-9c6f-ca0cb7db2776](../decisions-details.md#d-afb0994f-6af7-4eb8-9c6f-ca0cb7db2776)). First slice built locally on 7 December 2026 with synthetic data ([ADR 0063](../adr/0063-work-rules-hours-in-planning.md), accepted by the agent; [EV-20e5db37-fd53-4b7e-8c1e-9d35c3e09ae8](../test-and-release-evidence-details.md#ev-20e5db37-fd53-4b7e-8c1e-9d35c3e09ae8)): the work rules' hours from a date under Settings and notes on the Plan page, advice only; since 15 December 2026 with BC22's Saturday note on the 1960 Act beside a Saturday outside the work rules and the art. 14 notice as a reading not yet reviewed ([ADR 0063 amendment](../adr/0063-work-rules-hours-in-planning.md#amendment-15-december-2026-the-saturday-note-the-art-14-notice-and-the-sector-window)). Since 23 December 2026 the form can start from the plan of the last 26 weeks, and the Plan page notes a day below the daily minimum ([amendment](../adr/0063-work-rules-hours-in-planning.md#amendment-23-december-2026-a-start-from-the-plan-and-the-daily-minimum)). Not built: fixed hours per day. Nothing validated by a specialist.

An administrator may type the work rules' hours once, as fixed hours or as the framework the work rules may state since 1 June 2026 (Act of 18 May 2026, art. 2). The plan then shows a quiet note on a shift outside those hours, and a one-time suggestion of the framework the last months' shifts fit. It reminds the office of the hours or framework the work rules state (Work Rules Act art. 6, § 1, 1°) and adds one optional form. Advice only: Flie judges no work rules, files nothing and refuses no shift.

**Delivery tickets** [BC41](../belgian-construction-plan.md#ticket-bc41).

**Acceptance scenario** — A synthetic company records "Mon–Fri, 06:00–19:00, 4–9 h a day, 40/45 h a week". A Tuesday shift 05:30–14:00 shows "starts before 06:00", a Saturday shift shows "outside your work rules" and a 10-hour day shows "above 9 h"; the plan still publishes, and clearing the settings removes every note. A worker sees none of the notes.
