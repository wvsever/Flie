# ADR 0198 — Own asbestos removal, and the coordinator's post-intervention file

Status: accepted by the agent on 24 December 2026 for tickets [BC48](../belgian-construction/bc48.md) and [BC40](../belgian-construction/bc40.md), which the owner accepted. Built locally with synthetic data, migration `0263`. AI review, no lawyer.

## Context

[ADR 0096](0096-asbestos-check.md) covers what a contractor asks before a job and a find during it. It left out the company that removes asbestos itself. That company tells the labour inspectorate at the latest 15 calendar days before the start (Code of well-being at work, art. VI.3-27, § 2), and its people follow a basic training and a yearly refresher (arts. VI.3-67 and VI.3-68).

[ADR 0188](0188-documents-of-a-project.md) keeps a project's documents. The safety coordinator's post-intervention file was only named as something Flie does not hold.

## Decision: own asbestos removal

- **A company choice of its own,** `asbestosRemoval`, off by default. It works only while `asbestosCheck` is on too, because it is a part of that page. Most companies that ask about asbestos never remove it.
- **One record per work order,** typed by an administrator: whether only simple operations (annex VI.3-2, A) or another technique is used, the day the notice was sent, the start it states, its reference, and the day of a written agreement to urgent work. The site's supervisor reads it; the crew does not. Sites outside Belgium have none.
- **The browser works out the last day,** 15 calendar days before the planned start. It shows three open points: no notice, a notice sent later than 15 days before the start it states without a written agreement, and a work order planned on another day than the notice states.
- **Three kinds of safety qualification:** the basic training (32 hours), the short one for simple operations only (8 hours) and the refresher (8 hours). The form fills in one year as the last day, which the office can change.
- **A refresher carries a training on only when it was followed in time.** Whoever missed one follows the basic training again (art. VI.3-68), so a late refresher does not count.
- **The ready-to-start check** asks about the notice of the day's removal work, and about each worker planned on that site without a valid training. The plan does not say who does the removal, so these are open questions and never gaps.
- **The Overview** names the orders with an open notice from two weeks before its last day, and counts trainings that end. The weekly mail holds a number only.
- **Flie sends no notice, checks no approval and stops no plan and no time record.** It never says that the work may start.

## Decision: the coordinator's file

- **A kind of project document,** `post-intervention`, stored encrypted like the others. A file larger than 5 MB is added in parts.
- **"Not received" until somebody adds it.** The coordinator, or a third party the client names, draws the file up and hands it to the client; the contractor does not, so "not recorded" would point at the wrong person. The line shows on every project, because the royal decree of 25 January 2001 also asks for the file on a site with one contractor (arts. 34, 36 and 43, § 2).
- **When sharing the dossier, that line starts left out.** The office ticks it if the customer should see it. The customer may be the one who has the file.

## Limits

- Whether "yearly" means twelve months or a calendar year is not in the text read. Flie takes twelve months, the earlier of the two.
- Whether a job is a simple operation stays the office's judgement; Flie shows no list of the cases.
- The company's approval as an asbestos remover, the work plan, the register of exposed workers and the measurements are not recorded. The page names the consultation of the committee and the information to the prevention advisers, without a day for either.
- The form asks one planned day per order. Work over several orders needs a record on each.
- The Dutch and French texts need a native speaker's review.

Evidence: [EV-5c1f0b7a-93d4-4e62-8a17-d6b2f4e80c39](../evidence/ev-5c1f0b7a-93d4-4e62-8a17-d6b2f4e80c39.md).

## Alternatives considered

- **Taking the notice's last day from the inspectorate's own form.** Flie never guesses a government payload, and the office files the notice itself.
- **Requiring the trainings per site,** as for working at height. Rejected: the work order already says where the removal is.
- **A gap instead of an open question** for a worker without the training. Rejected: a helper who does no removal would be shown as not ready.
