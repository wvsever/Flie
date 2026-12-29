# ADR 0110 — An inspection dossier per site and period

Status: accepted by the agent on 23 December 2026 under [D-5976a360-08f0-45f3-8a76-b0a6ea58eac6](../decisions-details.md#d-5976a360-08f0-45f3-8a76-b0a6ea58eac6). The owner accepted the ticket, with a dossier scoped by inspector and every export audited, on 5 December 2026; administrators can already read every fact in it. Register entry: [D-46942384-dd87-45e7-804f-86e925a2028e](../decisions-details.md#d-46942384-dd87-45e7-804f-86e925a2028e). Built locally with synthetic data; nothing is deployed.

## Context

[BC37](../belgian-construction-plan.md#ticket-bc37), with [BC7](../belgian-construction-plan.md#ticket-bc7), asks for a dossier per site and period for a named kind of inspector, from the authorised scope only, with missing or unconfirmed items labelled and every export audited. The SIOD construction checklist of 31 March 2026 (`siod-checklist-2026`, guidance, not law) lists what a social inspector may ask for, and says that list is not a limit.

## Decision

- **Two kinds of inspector**, on a page opened from the site page, for administrators only, for at most 31 days that are not after today.
  - *Social inspection:* declarations of works, each person's employer and posting status, working time at the site, Limosa, A1 and recorded work permits, each employer's accident and liability insurance, basic safety training, and risk assessments.
  - *Well-being at work inspection:* the prior notice, the coordinator's company and the day of appointment, risk assessments, toolbox talks in the period, the company's prevention plans and external service of the period ([ADR 0084](0084-prevention-documents.md)), basic safety training unless the site is recorded as not temporary or mobile, and the qualifications the company requires there.
- **The server scopes and audits.** One request returns only the chosen scope and writes an audit event first, so no dossier is made unrecorded. The event names the inspection, the days and the number of people, never a name. The dossier itself is not stored.
- **Who is in it.** Everyone assigned to the site or with time recorded there in the period, so somebody who has left is still named. Flie does not read a former worker's or an archived company's papers, and the dossier says "not read" instead of "not recorded".
- **What is open comes first.** The browser lists what is not recorded or covers only some of the days, then what is recorded, then what an inspector may ask for that this dossier does not hold. It never says "required" or "complete".
- **Hours are labelled** as internal working time, not Checkinatwork or CIaO.
- **Never in it:** national numbers, which an inspector checks on identity documents, health data, the reason for an exemption, notes, weather, snags, pay, or findings about a person.
- **Printed by the person.** The page prints or saves as PDF. Flie sends nothing to an authority.

## Consequences

Anybody who prints a dossier holds personal data outside Flie; the company decides who gets it. A person's data export does not list the dossiers they were named in, because the audit keeps no names.

Not in this slice: a dossier for a municipality or the police (permits), the official registrations of presence, a line for the copy of the declaration kept on site, and a list of earlier dossiers.

Nothing is validated by a specialist, and the Dutch and French texts need a native speaker's review.

## Alternatives considered

- **Assembling it from the existing routes in the browser**, as other summaries are. The export could then not be audited reliably, and the scope would only be a matter of display.
- **A free text for the recipient.** It could name an inspector, and the audit is kept for years. The kind of inspection is enough.
- **Storing each dossier.** It would copy personal data under its own retention.

## Note, 24 December 2026: the copy of the declaration

Under a recorded declaration of works the dossier says that a copy belongs on the site, in a place easy to reach (agreement of joint committee 124 of 4 December 2014, 125599/CO/124, art. 4). The site page already reminds of it ([ADR 0030](0030-project-chain.md)). Flie does not record whether the copy is there. Evidence: [EV-64fcc592-eda5-4c85-a63d-18672c0e1c0a](../evidence/ev-64fcc592-eda5-4c85-a63d-18672c0e1c0a.md).

## Amendment: the ones made earlier (27 December 2026)

Accepted by the agent for [BC37](../belgian-construction/bc37.md). No migration.

- Under the form, the page lists the last 50 dossiers made for the site: the inspection, the days, the number of people, when and by which member. It reads the audit events that already existed; nothing new is stored, and reading the list is not audited.
- Administrators only, as for the dossier. The events follow the audit's own retention ([ADR 0012](0012-record-retention.md)): those of a site that is kept stay.
- The contents are still not stored. A button fills in the same inspection and days, and the person makes the dossier again; the page says that it then shows what is recorded now, which can differ from what was handed over.

Evidence: [EV-b7d9e1c4-2f83-4a56-8c70-5e19a6d3f0b2](../evidence/ev-b7d9e1c4-2f83-4a56-8c70-5e19a6d3f0b2.md).

## Amendment: the official registrations sent from Flie (29 December 2026)

Accepted by the agent for [BC37](../belgian-construction/bc37.md). No migration.

- The social inspection's dossier lists every registration of presence that Flie sent to Checkinatwork or CIaO for the site on those days ([ADR 0017](0017-official-attendance-ports.md)): person, day, action, hour and the service's answer. A line is called received only with the service's reference; a refused or unknown one is shown as such, never left out. Administrators could already read them per day.
- A person's days with a registration that the service did not confirm, and no confirmed one of the same kind that day, stand under what is open. A day with working time and no registration is not flagged: the company may register in the official service itself, which Flie cannot see.
- Registrations not sent from Flie stay under what the dossier does not hold. No installation has a real provider enabled today, so the list says that Flie sent none.
- The well-being inspection's dossier does not get them. Somebody with a registration at the site is named in the dossier even without an assignment or time there.

Evidence: [EV-c5f54f45-0ad8-427e-b923-5bc4bee79873](../evidence/ev-c5f54f45-0ad8-427e-b923-5bc4bee79873.md).
