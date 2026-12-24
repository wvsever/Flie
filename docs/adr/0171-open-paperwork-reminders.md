# ADR 0171 — Reminders for paperwork that is still open

Status: accepted by the agent on 24 December 2026, for parts the project owner accepted with [BC52](../belgian-construction/bc52.md), [BC56](../belgian-construction/bc56.md), [BC63](../belgian-construction/bc63.md) and [BC86](../belgian-construction/bc86.md). The details here were not put to the owner one by one. Built locally with synthetic data; nothing is deployed. No migration, no new record and no new legal reading.

## Context

Flie already knew which waste removals have no receipt, which privacy request is open and which term has passed, but said so only on the page of each. Somebody had to open the right page on the right day.

## Decision

- **The Overview lists them for administrators**, below the lines about money, in the same read (`GET /office-reminders`):
  - **Waste removals without a receipt recorded**, per site with a link: five sites by name, the others as a number. A line counts from the 7th day after the removal, because a receipt often comes later, until a year after it, so that a lost receipt does not ask for ever. The site's own list keeps showing it. Both numbers are the agent's choice.
  - **Privacy requests**: the first last day to answer among the open ones. **Data incidents** without a decision about the authority: the first 72-hour moment. The days are worked out in the browser, as on the log's page ([ADR 0119](0119-privacy-papers.md)).
  - **Settings changed since the draft privacy papers**, by the comparison the page makes. Without a kept draft there is nothing to compare and no reminder.
  - **Terms given to a subcontractor or supplier that passed**: the notice was sent, the file is open and the last day is over ([ADR 0146](0146-shortcomings.md)).
- **The weekly office e-mail counts the same four** ([ADR 0137](0137-office-registers.md)), so they can also be the reason it is sent. Numbers only: no site, person or company.
- **A company choice that is off gives no reminder**: `wasteRegister` and `privacyLog`. The records stay.
- **The nightly run makes no extra database call.** The two statements join the batch that already reads the e-mail's counts; the settings come from what the run has read.
- **The ready-to-start check notes the network operator** ([BC56](../belgian-construction/bc56.md)): for an order planned that day in Brussels with solar panels, a battery, a heat pump or a charging point, while no day is typed in **Sent on**. Solar panels and batteries: before the placing. The others: before going into service, with the thirty days after that the same article names. This is the reading of [ADR 0122](0122-installer-notices.md), and the check picks no moment either. On a Belgian site without a region it says that it does not know. An open question, never a gap or a block. Administrators only, while `installerNotices` is on, because supervisors do not see the equipment.

## Consequences

- A supervisor gets none of these reminders, though they can record a receipt.
- The weekly e-mail can come too late for a 72-hour moment. It promises nothing about that; the Overview shows the moment.
- Equipment nobody recorded before the work gives no note.
- Not built: a monthly reminder about empty columns of the Flemish waste register; a note for Flanders, where the lists follow the installation; and a note for Wallonia, where no duty of the installer was found.
- The Dutch and French texts need a native speaker's review.

## Alternatives considered

- **An e-mail per item, or a daily one.** Rejected: more post for the same office, and the nightly run is near its limit of calls.
- **A choice per reminder.** Rejected: each belongs to a feature the company already switched on, and the e-mail has its own choice.
- **Naming the party whose term passed on the Overview.** Rejected: the count and a link are enough, and the party can be one person.
