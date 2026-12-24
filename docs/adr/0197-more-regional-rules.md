# ADR 0197 — Asbestos, pumped water, working hours and dewatering per region

Status: accepted by the agent on 24 December 2026 for ticket [BC39](../belgian-construction/bc39.md), under the owner's answer [D-4a2d0403-edbe-44a6-8e69-02d820db58e1](../decisions-details.md#d-4a2d0403-edbe-44a6-8e69-02d820db58e1) that each regional rule is a setting. Built locally with synthetic data. No migration. AI review, no lawyer.

## Context

[ADR 0093](0093-regional-rules-as-choices.md) shows regional rules on a site's page, each behind its own company choice. Four subjects a crew meets were still missing, and their texts could be read on 24 December 2026.

## Decision

- **Four rules, each with its own choice, off until the administrator switches it on.** They are rows of `company_choice_values` ([ADR 0045](0045-company-choices.md)): `regionalFlemishAsbestos`, `regionalFlemishDischarge`, `regionalBrusselsHours` and `regionalBrusselsDewatering`.
- **One card for all four,** driven by data (`site-rule-card.ts`): what the crew meets first, what the office arranges below, folded, then the source. A further rule needs its lines, not a new component.
- **Removing asbestos in Flanders** (VLAREM II, art. 6.4.0.1): how, with which tools, and what only a specialised company may remove. The federal asbestos card stays apart, because it binds another duty and every region.
- **Discharging pumped groundwater in Flanders** (VLAREM II, arts. 4.2.9.1, 5.53.6.1.3 and 6.2.2.1.2, § 5, and annex 1, rubric 3.8): the order of preference, the limits for each destination, and the operator's agreement above 10 m³ an hour into a sewer with a treatment plant. The card on lowering groundwater keeps the class of the pumping itself.
- **Working hours of a site in Brussels** (Regional Urban Planning Regulation of 21 November 2006, title III, arts. 1, 4 and 6): the hours, the shorter ones for loud work, and how the client asks for others. Flie does not compare them with planned hours. Arts. 2, 3, 5 and 7 to 12 were repealed in 2013 and are not shown.
- **Lowering groundwater in Brussels** (decree of 8 November 2018, and rubric 62-1 of the list of classified installations): a declaration, or a permit in a protected nature area, whatever the volume.

## Limits

- Whether a new Brussels planning regulation already replaced title III could not be read; the card asks the reader to check.
- Later changes to the Brussels groundwater decree, and whether the minister set the date for recognised drilling companies, could not be read.
- **Wallonia has no new rule.** Its legal database refused every connection, so its rules on dewatering, asbestos and hours stay unknown and Flie shows none.
- The texts of the two Brussels rules are not in `legal-sources/`; they are listed for download.
- Flie measures, records and files nothing, and blocks nothing.

Evidence: [EV-7b0e2c41-5d3f-4a86-9c1e-28f6d7a4b935](../evidence/ev-7b0e2c41-5d3f-4a86-9c1e-28f6d7a4b935.md).

## Alternatives considered

- **A component per rule,** as before. Rejected: four copies of the same page.
- **A warning when planned hours fall outside the Brussels hours.** Not built: a municipality, a permit or one of the exceptions can set others, and Flie holds none of these.
