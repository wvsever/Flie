# ADR 0200 — Accidents, damage and theft entered from the site

Status: accepted for [BC37](../belgian-construction/bc37.md) and [BC73](../belgian-construction/bc73.md). On 26 December 2026 the project owner answered "All fine" to a list of questions; one asked whether a supervisor may enter an accident, damage or theft from the site, with the suggestion of a setting that starts off. The owner named no question separately, so this is the agent's reading. Every detail below is the agent's choice. Built locally with synthetic data; nothing is deployed.

## Context

The office keeps the accident log ([ADR 0112](0112-accident-log.md)) and the damage files ([ADR 0139](0139-damage-files.md)). It hears of an event by phone and types it over, while both have a term that runs: eight days to declare an accident, and the days the policy names.

## Decision

- **Two company choices, off by default** (`siteAccidentEntry`, `siteDamageEntry`, rows of `company_choice_values`; no migration). An accident also needs the log itself to be on.
- **Who:** a supervisor of the site, today and on the day of the event, from today up to six days back, as for the site diary. An archived site is refused.
- **An accident** goes into the log with the fields the log already has, and still without injury, care or witness's name. The worker must have been planned at the site that day; for anybody else the page says to phone. Flie fills in the site, its address and today as the day the company learned of it. The decision stays "not yet": only the office takes it.
- **Damage or theft** opens a file with what happened, when, where and which tool of the site. The policy, the terms, the numbers and the amounts are the office's.
- **Nothing is read back.** The supervisor gets a confirmation and sees neither register. The supervisor who opened a damage file may add photos for 24 hours, also after the choice goes off, and reads or removes none.
- **The office sees who entered a line**, from the audit event (`accident.reported`, `damage-file.reported`), so no register stores it a second time. The Overview counts the accidents still without a decision and the files nobody has changed or closed. The weekly e-mail does not mention them.
- **The page says to help first and to phone the office at once.** It does not replace that call: some accidents must be reported to the inspectorate immediately (Welfare Act, art. 94nonies).
- **A connection is needed.** An accident is health data, so nothing is kept on the phone.

## Privacy

No new kind of data and no new table. What changes is who may enter it: with the choice on, a supervisor learns nothing new from Flie, but the company decides that supervisors write down an accident of a named worker. The choice says so and asks to tell the workers. Export, retention and erasure are those of the two registers. `accident_log` and `damage_files` are not sealed with the key of [ADR 0153](0153-encrypted-personal-records.md): they existed before that rule.

## Alternatives considered

Letting the supervisor read or correct the line, which would open health data to more people; a separate inbox that the office copies from, which keeps the same facts twice; keeping a draft on the phone.

## Consequences

A mistake is corrected by the office. If the audit event has passed its period, the line stays but no longer says who entered it. An AI reading; no lawyer checked it, and the Dutch and French texts need a native speaker's review. Evidence: [EV-bbab95e1-99f6-48ef-8276-5ce8c5c3158c](../evidence/ev-bbab95e1-99f6-48ef-8276-5ce8c5c3158c.md).
