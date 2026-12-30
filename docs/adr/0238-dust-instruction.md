# ADR 0238 — Quartz, hardwood and diesel: the yearly dust instruction

Status: accepted by the agent on 30 December 2026. The owner accepted [BC94](../belgian-construction/bc94.md) on 30 December 2026. Built locally with synthetic data; nothing is deployed. The legal reading is an AI review; no lawyer checked it.

## Context

Work that exposes people to respirable crystalline silica from a work process, hardwood dust or diesel exhaust is on the list of annex VI.2-2 of the Code on well-being at work (points 11, 10 and 7). That annex was only an image in the saved copies; it was read in the official consolidation of 3 June 2026, in Dutch and French. Title 2 of book VI then asks for a risk analysis at least once a year and at each change (art. VI.2-3), and training with an individual note at intervals of no more than a year (art. VI.2-12, § 1).

## Decision

- **One page where the office ticks what its work makes** (`dust_kinds`, migration 0342): quartz, hardwood or diesel, the work, the measures it chose (water, extraction, vacuum cleaner, mask) and the day of the last risk analysis. The page itself is the setting: it starts empty, and while it is empty nothing changes anywhere. There is no second switch among the company choices.
- **A note to print** per worker in Dutch, French or English from those measures, written by AI. The page asks to let the prevention adviser read and complete it, because the law asks for all information and instructions.
- **The instruction is a kind of safety qualification** (`dust-instruction`, [ADR 0039](0039-safety-qualifications.md)), recorded for several people at once, for one year. It stands beside the asbestos refresher and holds the day only, so it is kept, exported and erased like that one and is not encrypted. No exemption can be recorded.
- **A tick on a work order** (kind `dust` of `work_order_risks`, [ADR 0237](0237-competent-person-and-scaffolds.md)) makes the ready-to-start check note, per planned worker, that no instruction of the last year is recorded. It blocks nothing.
- **A reminder** on the Overview and in the weekly office e-mail (count `dust`) from eleven months after a risk analysis. A missing day is shown as not recorded, never as late.
- **Young, apprentice and student workers**: one line that the work is forbidden unless the Code's conditions are met, and to ask the prevention adviser. "Under 18" would be wrong, since a student worker needs to be 18 and an older apprentice still falls under the conditions (arts. X.3-8, X.3-10 and X.3-11).

## Consequences

- Flie keeps no list of who did dusty work and never says that somebody was, or was not, exposed.
- The employer's list of names (art. VI.2-12, § 3), which the medical service keeps for forty years, and the health assessment (art. VI.2-14) are named on the page and not made.

**Unknown:** when a very small job counts, whether MDF counts as hardwood, and whether the anniversary itself is still in time.

Not built: the list of names, and other substances such as welding smoke or asphalt fumes.

## Alternatives considered

- **Working out exposure from orders and hours.** It could point to a later illness, and the plan does not say who did the dusty work.
- **"Diesel in closed rooms" only.** The annex has no such limit.

Evidence: [EV-c5aad34d-9aa0-4900-b94b-ae943aef4ea9](../evidence/ev-c5aad34d-9aa0-4900-b94b-ae943aef4ea9.md).
