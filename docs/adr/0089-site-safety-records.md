# ADR 0089 — Risk assessments and toolbox talks per site, as references

Status: accepted by the agent on 23 December 2026 under [D-5976a360-08f0-45f3-8a76-b0a6ea58eac6](../decisions-details.md#d-5976a360-08f0-45f3-8a76-b0a6ea58eac6): it holds site references, no person's data, and blocks nothing. The owner accepted the ticket on 5 December 2026. Register entry: [D-8817b23b-4165-44f6-8c65-20a18984d850](../decisions-details.md#d-8817b23b-4165-44f6-8c65-20a18984d850). Built locally with synthetic data; nothing is deployed.

## Context

[BC37](../belgian-construction-plan.md#ticket-bc37) takes over what [BC8](../belgian-construction-plan.md#ticket-bc8) left open, among it risk assessments and toolbox talks, so that an inspection dossier can later list them. The SIOD construction checklist of 31 March 2026 (guidance, not law; `siod-checklist-2026`) names risk analyses among the well-being documents an inspector may ask for.

The Code of well-being at work asks for a risk analysis at three levels: the organisation, each group of posts or functions, and the individual (art. I.2-6, `wellbeing-at-work-code-2017`). A site is not one of them. Flie therefore does not say that a site needs its own. No text was read that requires a toolbox talk.

## Decision

- **One card on the site page** and one table (`site_safety_records`, migration 0123) for two kinds: a risk assessment and a toolbox talk. Each has a subject, a day and an optional reference to where the office keeps it.
- **No copy, no attendance list, no names.** Who attended a talk would be a new fact about a named worker, which this slice does not add. The form asks for no names and nothing about health.
- **Review day.** The company may set its own day to look at an assessment again. From that day the card says it is due. Flie proposes no period, because none was read.
- **Who.** Administrators read, record and remove both. A supervisor reads those of the sites they supervise and records a talk on a day they supervised the site, today or up to six days back, as in the [site diary](0051-site-diary.md). Workers are refused; another site answers 404.
- **No backdating without a trace.** A day after today is refused, and a line received on another day than the one it is about shows both.
- **Correcting** is removing and recording again. The audit names the site, the kind and the day, never the subject or the reference.
- **Retention.** The lines go with their site under ended-record retention ([ADR 0012](0012-record-retention.md)).

## Consequences

Not in this slice: attendance, recording a talk offline and a reminder for the review day (both built later, see the amendments), and the inspection dossier. The accident and first-aid log and the equipment inspection register are separate work.

Nothing is validated by a specialist, and the Dutch and French texts need a native speaker's review.

## Alternatives considered

- **Two tables.** The fields are the same but for the review day, and the dossier lists both together.
- **A note in the site diary.** It cannot be listed by subject, and an assessment is not about one day.

## Amendment, 25 December 2026: a reminder for the review day

Accepted by the agent, for the reminder left open above. No migration.

- From the review day, the Overview names each active site with the number of its risk assessments to look at again, for administrators, and the weekly office e-mail counts them without a site ([ADR 0171](0171-open-paperwork-reminders.md)).
- A later assessment of the same subject on the same site takes the place of an earlier one, on the site's card as well as in the reminder. Capitals and spaces around the subject do not matter.
- The day is the company's own. Flie still sets no period and does not say that a review is required.

## Amendment, 26 December 2026: a talk without a signal

Accepted by the agent under the owner's wish of 24 December 2026, following [ADR 0175](0175-site-records-without-a-signal.md). No migration and no server change.

- **A new line waits on the phone** when there is no signal and is sent once there is one. The phone chooses its id, so it arrives once. This holds for a supervisor's talk and for what an administrator records.
- **The lines read last stay readable** on the phone, on the short site page that opens without a signal: subjects, days and references, as before without names. The card shows there only when this phone has read the site's lines before.
- **The server decides on arrival**, with the same rules. A supervisor's talk that arrives more than six days after it was held is refused; it stays on the phone with the reason until the person throws it away. A line that arrives on a later day shows both days, so nothing is backdated.
- **Removing** needs a connection.
