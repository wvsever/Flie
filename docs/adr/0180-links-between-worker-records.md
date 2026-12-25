# ADR 0180 — One worker record fills in another

Status: accepted by the agent on 24 December 2026 for tickets [BC51](../belgian-construction/bc51.md) with [BC90](../belgian-construction/bc90.md), [BC74](../belgian-construction/bc74.md) with [BC8](../belgian-construction/bc8.md) and [BC75](../belgian-construction/bc75.md) with [BC44](../belgian-construction/bc44.md), which the owner accepted. The details here were not put to the owner one by one. Built locally with synthetic data. No migration and no new fact about a person.

## Context

The office records student contracts, apprentices, trainings, qualifications, welcomes and team work on separate pages. The same fact was typed twice, or forgotten the second time: that a team member is a student, that a training gave a certificate, that a newcomer has a mentor.

## Decision

- **The browser joins the lists.** An administrator already may read each of them. Nothing is copied, and each list keeps its own company choice: while one is off, its link is not there.
- **Team work (BC51, BC90):** *student or learner* starts ticked for who has a student contract, or is recorded as a learner or student on the list of apprentices, on that day. A recorded *young worker* is not ticked: the law leaves out students and learners in alternating training, not the young (Income Tax Code 1992, art. 275/5, § 5). The office can change the tick. An answer given before that leaves somebody out is named, never changed. If a list cannot be read, the page says so and ticks nobody.
- **Trainings and qualifications (BC74, BC8):** from a finished training the office records a safety qualification for the people who were there. **Nobody is ticked at first**: being there is not passing. The day obtained is the person's last day at the training. A list, read only when asked, names active workers whose last qualification of a kind ends within 90 days or ended in the past year, and starts a new training from it. Both numbers are the agent's choice, not the law's.
- **Apprentices and the welcome (BC75, BC44):** the mentor recorded for a newcomer is chosen beforehand as the experienced colleague, on the ready-to-start check, the Workers page and the page of apprentices. A mentor who is not in the list of colleagues is not chosen, and the page says so. The ready-to-start answer tells administrators, and only them, that the company keeps apprentices.

## Limits

- **No notes for supervisors about apprentices.** That would show data on minors to more people. The owner allowed it on 25 December 2026 as a setting ([ADR 0144 amendment](0144-apprentices.md#amendment-notes-for-supervisors-25-december-2026)).
- A student contract without an end counts until its engagement ends. The links know dates, not hours.
- Whether a course renews a qualification is the office's judgement.
- Nothing is refused or blocked. An AI reading; no lawyer checked it, and no native speaker the Dutch and French.

## Alternatives considered

- **Recording a qualification for everyone who attended.** Rejected: it would claim certificates nobody has.
- **Filling in the ticks on the server.** Rejected: the student list is encrypted, and the team-work answer would then carry it to one more place.
