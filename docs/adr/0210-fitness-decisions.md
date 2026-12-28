# ADR 0210 — The outcome of a health assessment, encrypted, as a company choice

Status: the owner left it to each company on 28 December 2026 ([D-4c9e1b72-5a3d-4f86-9e20-b7d1c3a84f65](../decisions/d-4c9e1b72-5a3d-4f86-9e20-b7d1c3a84f65.md#d-4c9e1b72-5a3d-4f86-9e20-b7d1c3a84f65)); everything else here was accepted by the agent the same day. Built locally with synthetic data; nothing is deployed. The legal reading is an AI review; no lawyer checked it.

## Context

[BC8](../belgian-construction/bc8.md) and [BC37](../belgian-construction/bc37.md) ask for a minimal fitness status. It is health data (GDPR, art. 9). The rules, read in the saved Code on Well-being at Work (`wellbeing-at-work-code-2017`):

- After an assessment the occupational physician sends the employer and the worker a form without a diagnosis (art. I.4-46). It can say that the worker is fit, ask for measures or other work, or rule work out for now or for good (arts. I.4-47 to I.4-49).
- The employer files the forms per worker and keeps them for the inspection (art. I.4-52).
- The worker can appeal (arts. I.4-62 and following).

## Decision

- **One company choice, off by default:** `fitnessDecisions`, a row of `company_choice_values`. Administrators only. The card tells the company to settle its legal ground, the access and the keeping period first.
- **One record per engagement with the company itself**, in `sealed_worker_records` (register `fitness-decision`, migration 0304, [ADR 0153](0153-encrypted-personal-records.md)). An engagement with another employer is refused: that employer follows its own workers' health.
- **Three facts:** the outcome (`fit`, `adapted`, `not-fit`), the day of the decision, and the next date on the form if it gives one. The form starts empty, so no default ever answers for somebody.
- **Never recorded:** a reason, illness, recommendation, doctor's name, safety function or copy of the form. There is no free text.
- **Each reading of the list is audited**, like the sick-pay list. The audit names no worker and no outcome.
- **In the ready-to-start check**, for administrators: *the health assessment recorded for this worker asks for a look*, when the outcome is not `fit` or the next date has passed. The server sends only the worker's id. Supervisors get nothing. Nothing is blocked.
- **Deleted** by an administrator, on erasure with the audit events, and with the engagement; the nightly run needs no extra step. In the worker's data export. The dossier asks to remove the record of somebody who left.

## Consequences

- Flie is not where the forms are kept. The company's own file stays the proof.
- After the engagement ends the record stays until the company's period for ended records passes, or until somebody removes it. A shorter period of its own was not built.
- A changed outcome replaces the earlier one. Flie keeps no history of somebody's health.
- An appeal is not recorded; the dossier only says that one may be possible.
- A Worker rolled back to the previous version ignores these records in its lists, and still deletes them with the engagement.

**Unknown:** which of the company's workers need an assessment, and how often. Flie never says that one is missing.
