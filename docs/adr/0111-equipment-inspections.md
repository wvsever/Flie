# ADR 0111 — A register of equipment inspections, as a company choice

Status: accepted by the agent on 23 December 2026 under [D-5976a360-08f0-45f3-8a76-b0a6ea58eac6](../decisions-details.md#d-5976a360-08f0-45f3-8a76-b0a6ea58eac6), after the owner decided the same day that the open questions on this register and five other subjects become settings the company's administrator decides (decision D-4a2d0403-edbe-44a6-8e69-02d820db58e1, recorded with another pull request). Off by default is the agent's reading, not the owner's words. Register entry: [D-b3c14420-5ab2-4d70-8cc5-0739087160c8](../decisions-details.md#d-b3c14420-5ab2-4d70-8cc5-0739087160c8). Built locally with synthetic data; nothing is deployed.

## Context

[BC8](../belgian-construction-plan.md#ticket-bc8) and [BC37](../belgian-construction-plan.md#ticket-bc37) ask for an equipment inspection register. The saved Codex (`wellbeing-at-work-code-2017`) asks that certain inspection reports are kept available for the inspection, such as those on personal fall protection by an external technical inspection body, and refers to the general regulation (ARAB) for the periodic inspection of lifting equipment. The periods in that regulation were not recorded in the project then, so Flie stated none. Since the [review of 24 December 2026](../legal-review-2026-12-24/11-new-texts.md) the form names them for lifting equipment (ARAB, arts. 280 and 281); Flie still works out no day.

## Decision

- **A company choice, off by default** (`equipment_register`, migration 0144): **Settings → Company choices → Equipment inspections** ([ADR 0045](0045-company-choices.md)). While it is off the server lists and adds nothing and no screen shows the register. Switching it off deletes nothing.
- **What a line holds:** the kind from a short list, the equipment and an optional serial or fleet number, the day, the company or service that inspected it, what the report concluded (no remarks, remarks, not to be used), and optionally the site, where the report is kept and the next day the report names. Never a copy (changed by the amendment on the report itself), and the form asks for no person's name.
- **Flie works out no interval** and does not say which equipment needs an inspection. The list marks equipment whose latest report names a day that has passed. Nothing is blocked.
- **Administrators only** read, record and remove. A line is corrected by removing it and recording it again; the audit names the kind, day and result, never what was typed.
- **In the inspection dossier** ([ADR 0110](0110-inspection-dossier.md)): each equipment's latest inspection at that site, for both kinds of inspection, or that none is recorded. While the choice is off, the dossier keeps naming the reports among what it does not hold.
- **Retention:** a line goes with ended records once its next day, or its own day when none is named, is before the cutoff, also while the choice is off. It keeps no old site alive: the site's link is cleared.

## Consequences

Two places can hold a vehicle's inspection: [ADR 0049](0049-vehicle-papers.md)'s certificate for the road, and this register for lifting gear mounted on it.

Not in this slice: a reminder on Today or by e-mail, a supervisor's view, and inspection periods, which need the ARAB articles recorded and a specialist's reading. How long reports must be kept is also for a specialist; the company sets the period for ended records itself. Nothing is validated by a specialist, and the Dutch and French texts need a native speaker's review.

## Amendment, 25 December 2026: starting from the tools list

Accepted by the agent, for the link that [ADR 0138](0138-tools-and-items.md) left open. No migration.

- **A line can start from a tool** the company still has. That fills in the name, number and site.
- **The report's next day then goes to that tool**, also when the report names none, so it is typed once. An older report than the latest one for that equipment changes nothing. When the tool changed in the meantime, the inspection stands and the page says so.
- **No stored link.** The two lists match by name and number, as the register already does for the latest inspection of one piece of equipment. The weekly e-mail counts such a day once, with the tools.

## Amendment, 26 December 2026: the reports of a site, for its supervisors

Accepted by the agent for [BC37](../belgian-construction/bc37.md). No migration and no personal data. It replaces "a supervisor's view" under what is not in the slice.

- **Tools on this site** also shows what the latest report says for equipment inspected there (`GET /worksites/{id}/equipment-inspections`), while the company keeps the register. Administrators and the supervisors who lead the site today read it; another site is "not found".
- **Only the latest report per name and number counts.** When it names another site, the equipment is not listed here (changed by the amendment of 30 December 2026 for equipment in the tools list).
- "Remarks to deal with" and "Not to be used" are marked, as is a next day within thirty days. Who inspected it and where the report is kept stay with the office.
- The page says that equipment without a report may still need an inspection. Flie blocks nothing.

## Amendment, 26 December 2026: the report itself

Accepted by the agent, for the registers of [BC37](../belgian-construction/bc37.md) that an inspector asks to see: the saved Codex asks that certain inspection reports are kept available. An administrator can add the report to its line: a PDF or a photo, at most five files per inspection and 5 MB each. Adding one is never asked for, and Flie does not read it.

- **The same files as a company paper's** ([ADR 0137](0137-office-registers.md)): sealed with the installation's key, served as a download, counted in the storage budget, for administrators only. Without the key nothing can be added or opened; removing still works. A table of its own (migration 0293, `equipment_inspection_files`).
- **While the company does not keep the register**, files are neither listed, opened nor added. They can still be removed.
- **Removal.** A file goes when an administrator removes it. When its line goes, by hand or under retention, the next nightly run deletes row and object. The audit keeps that a file was added or removed, never its name.
- **Not for supervisors.** They keep reading what the report says, not the report, because it can name or be signed by a person. The inspection dossier does not include the files.

## Amendment, 30 December 2026: a report that moves with its tool

Accepted by the agent for [BC37](../belgian-construction/bc37.md) and [BC72](../belgian-construction/bc72.md). No migration, no new route and no personal data.

Until now a hoist marked "Not to be used" at one site was not marked once it stood at the next, because the report still named the first. **Tools on this site** now looks in the tools list ([ADR 0138](0138-tools-and-items.md)) where the equipment is:

- **When exactly one tool has the same name and number**, its latest report shows at the site where that tool is now, also when the report names another site or none.
- **It leaves the site the report names** only when the tool was moved, or left the company, on or after the day of the inspection. When the list is older, or gives no day, the report shows at both sites: twice is safer than nowhere.
- **Without such a tool, or with two alike**, the site of the report counts, as before.

The inspection dossier keeps listing equipment by the site its report names, because it says what was recorded there. Nothing is blocked.
