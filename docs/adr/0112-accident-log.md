# ADR 0112 — A log of accidents and first aid, as a company choice

Status: the owner decided on 23 December 2026 that the open question on this log becomes a setting the company's administrator decides (decision D-4a2d0403-edbe-44a6-8e69-02d820db58e1, recorded with another pull request). Everything else here, including off by default, the fields, who sees it and the ten years, was accepted by the agent the same day under [D-5976a360-08f0-45f3-8a76-b0a6ea58eac6](../decisions-details.md#d-5976a360-08f0-45f3-8a76-b0a6ea58eac6). Register entry: [D-d3a0c0fe-5f0b-4b8b-9c55-0c1f6e2b7a91](../decisions-details.md#d-d3a0c0fe-5f0b-4b8b-9c55-0c1f6e2b7a91). Built locally with synthetic data; nothing is deployed.

## Context

[BC8](../belgian-construction-plan.md#ticket-bc8) and [BC37](../belgian-construction-plan.md#ticket-bc37) ask for an accident and first-aid log with the facts for the declaration to the insurer. That a named worker had an accident is health data (GDPR art. 9). The insurer's form ([legal sources](../legal-sources.md#accident-declaration-form-fedris)) also asks for the injury, the care, the incapacity, pay and the health fund, which the ticket keeps out of Flie.

## Decision

- **A company choice, off by default** (`accident_log`, migration 0145): **Settings → Company choices → Accidents and first aid** ([ADR 0045](0045-company-choices.md)). While it is off the server lists, adds and changes nothing. Switching it off deletes nothing; a line can still be removed.
- **What a line holds:** the worker, the site or place, the day and time, the day the employer learned of it, at work or commuting, what the worker was doing, what went wrong, the protective equipment worn, yes, no or not known for a police report, a liable third party and witnesses, measures, and what the office decided: not yet, first aid only, or declare. With *declare*: the day the office learned that first aid was not enough, the day declared and the insurer's reference.
- **What it never holds:** the injury, the care, the incapacity, pay, the health fund and the names of witnesses. The form says so beside the free text, which a person could still ignore.
- **The last day to declare** is shown as eight days counted from the day after the accident, or after the day the office learned that a light accident must be declared after all (royal decree of 12 March 2003, art. 2). Flie does not decide whether an accident must be declared or how serious it is; the page says to ask the prevention service at once after a serious one. Nothing is blocked and nothing is sent.
- **Facts for the insurer's form:** under each line, what the log answers with the form's field numbers, and what the person fills in on the form itself.
- **Administrators only.** Each reading that returns a line is audited (`accident-log.viewed`). Audit events name neither the worker nor what was typed. No other page, inspection dossier, message or e-mail uses the log.
- **Retention:** its own number of years, 1 to 30, 10 by default, counted from the end of the accident's year, also while the choice is off. A former worker's record stays until their lines have gone.
- **Export and erasure:** a person's lines are in their data export, also while the log is off. Erasure deletes their lines and the audit events about them.

## Consequences

This is not the complete register of first aid that Codex art. I.5-6, § 3 asks for: that register also names the first-aider, the nature and time of the care and the witnesses. It is not an accident sheet either (art. I.6-12). The company keeps both elsewhere, and the setting says so.

**For the owner or a specialist:**

- Which ground of GDPR art. 9(2) the company relies on, and the list of people with access that the Belgian Act of 30 July 2018 (art. 9) asks for with health data.
- How long a line should be kept. Ten years is the agent's choice, taken from the period for accident sheets; no period for the first-aid register was found in the text read.
- Whether erasure at a former worker's request may delete a line that the company still needs for a claim.

Not in this slice: entry by a foreman or supervisor, entry without a connection, pre-filled hours and joint committee, the link with an absence and its four-day line, the check on serious accidents, and the fitness status. Nothing is validated by a specialist, and the Dutch and French texts need a native speaker's review.

## Amendment, 24 December 2026: the steps after an accident

Accepted by the agent within [BC8](../belgian-construction/bc8.md); no migration. Evidence: [EV-64fcc592-eda5-4c85-a63d-18672c0e1c0a](../evidence/ev-64fcc592-eda5-4c85-a63d-18672c0e1c0a.md).

- **A short list of questions under a line of the log.** The answers stay on the screen and are never saved or sent, so the log still holds nothing about the injury.
- **What it gives:** the steps the answers lead to, with the last day of each: the accident sheet (Codex, art. I.6-12), the report of a serious accident within ten days (Welfare Act, art. 94ter; Codex, arts. I.6-2 and I.6-3) and telling the inspectorate at once after a death or a permanent injury (Welfare Act, art. 94nonies).
- **The law and the guidance differ.** Fedris advises reporting every serious accident at once. The page gives both and says which is which.
- **That day's hours.** The office can look up the planned and recorded hours of the day of the accident for the insurer's form, with the joint committee. They are read at that moment and not copied into the log.
- **It decides nothing.** It points to the prevention service to confirm the outcome, and blocks nothing.

Still not built: entry by a foreman, the link with an absence, and a fitness status. This is an AI reading; no lawyer checked it.

## Amendment, 26 December 2026: entered from the site

A company can let a supervisor add an accident at their own site. Reading, changing and deciding stay with administrators ([ADR 0200](0200-entered-from-the-site.md)).

## Amendment, 26 December 2026: kept encrypted

The facts of a line are sealed, in the table `accident_records` ([ADR 0201](0201-encrypted-accident-log.md)). Reading and adding need the installation's key; removing does not.

## Note, 28 December 2026: the fitness status

Built apart from the log, as its own company choice ([ADR 0210](0210-fitness-decisions.md)). The two are not linked.

## Amendment, 29 December 2026: days away beside the four-day question

Accepted by the agent, for the link with an absence left open above. No migration, nothing stored, and no new question to the server.

- **"Look up that day's hours"** now also reads the plan for the 30 days after the accident and lists the days on which the worker is away, with the reason the office typed. The accident sheet is due for an accident with four or more days of incapacity (Codex, art. I.6-12), and the office otherwise looks this up on the plan.
- **It ticks nothing.** The plan holds working days on which someone is away, not incapacity: weekends are missing and the cause is unknown. Approved leave and catch-up rest are left out. The person answers.
- **Read at that moment**, only for administrators and only on request, and not copied into the log.

Evidence: [EV-20832e07-f166-475b-86cb-f073b866e508](../evidence/ev-20832e07-f166-475b-86cb-f073b866e508.md).

## Amendment, 1 January 2027: no declaration through the portal any more

Fedris announces that the application ASR Arbeidsongevallen disappears from the social security portal on 1 January 2027 ([Fedris](https://www.fedris.be/nl/news/asr-arbeidsongevallen-verdwijnt-van-het-portaal-sociale-zekerheid)). Employers declare to their insurer, on paper or through its application. The facts for the insurer's form now say so. The announcement does not say how accidents from before that day are declared; Flie does not guess. The module that helps to judge whether an accident is serious stays on the portal. Flie itself still declares nothing.
