# ADR 0236 — Keeping the work rules up to date

Status: accepted by the agent on 30 December 2026. The owner accepted [BC108](../belgian-construction/bc108.md) on 30 December 2026. Built locally with synthetic data; nothing is deployed. The legal reading is an AI review; no lawyer checked it.

## Context

The Act of 8 April 1965 lists what work rules must hold (art. 6, § 1), and parts were added in 2022, 2024 and 2026. Without a works council a change is posted, waits fifteen days and then takes effect (arts. 11 to 13); some changes need no such procedure (art. 14). A copy goes to the inspectorate within eight days, one to each worker, and one lies at each place of work (art. 15). A worker who had no copy cannot be held to them (art. 4).

## Decision

- **Three plain registers** ([ADR 0137](0137-office-registers.md), migration 0340): `work_rules_items` (what the office ticked), `work_rules_changes` (the days of a change) and `work_rules_copies` (the site and the day a copy was placed).
- **A checklist** with the point of the article and the day it was added or changed. Beside it stands what Flie already holds: hours ([BC41](../belgian-construction/bc41.md)), the building holiday ([BC12](../belgian-construction/bc12.md)) and first aid ([BC44](../belgian-construction/bc44.md)).
- **The steps of a change with their days.** A posted change cannot start before the fifteenth day. A remark by a worker stops the count: the inspectorate then mediates and the office types the day once it is settled.
- **Three papers**: the notice, the sheet for remarks and the list to sign for a copy.
- **Sites without a copy**, or with one older than the last change, are named.
- **A reminder** on the Overview and in the weekly office e-mail (count `workRules`): a change in force without a copy sent, and a year since somebody looked at the whole text. The year is Flie's own choice.
- **Administrators only.** No company choice: nothing is asked until somebody uses the page. With a works council the page says only that another procedure applies.
- **Deleted** by an administrator, and a site's copy with the site. Nobody is named: who made a remark or signed is only on paper.

## Consequences

- Flie does not read the rules and never says that they are in order.

The copy goes to the regional office of the labour inspectorate for social laws, also online; that is guidance of FPS Employment, not the text of the Act.

**Unknown:** whether an electronic copy on site is enough, and changes to the Act after 1 June 2026.

Not built: writing the work rules, the procedure with a works council, and the mediation after a remark.

## Alternatives considered

- **A company choice.** There is nothing to switch off: the page adds no question anywhere else.
- **Recording who received a copy.** The signed list is the proof; a second list of names would only be more personal data.

Evidence: [EV-eaaae6c4-a0f2-494b-bc63-69b838d5cdc7](../evidence/ev-eaaae6c4-a0f2-494b-bc63-69b838d5cdc7.md).
