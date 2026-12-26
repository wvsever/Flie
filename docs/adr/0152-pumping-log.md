# ADR 0152 — Pumping groundwater: readings, consent and the list of a year

Status: accepted by the agent on 24 December 2026 for [BC88](../belgian-construction/bc88.md), which the project owner accepted that day ([D-fe4c4a45-76a7-4255-9b3f-46cf0e9ccdf4](../decisions/d-fe4c4a45-76a7-4255-9b3f-46cf0e9ccdf4.md#d-fe4c4a45-76a7-4255-9b3f-46cf0e9ccdf4)). Migration `0205_pumping_log.sql`. Built locally with synthetic data; nothing is deployed. No legal validation.

## Context

Lowering the groundwater in Flanders asks for meter readings on a fixed rhythm, sometimes for consent to discharge, and sometimes for a return the next spring, long after the pumps are gone. The texts are on the ticket's page. [ADR 0093](0093-regional-rules-as-choices.md) shows part of it as advice; this keeps the record.

## Decision

- **A company choice, off by default** (`pumpingLog`, [ADR 0045](0045-company-choices.md)).
- **A job** holds the notification's reference and day, its holder, the drilling firm, start and stop, the capacity of all pumps together, where the water goes and the consent. **A reading** is a meter number, a day and litres. Administrators, and the site's supervisor of the day, record both, also offline.
- **When a reading is asked**, as advice: on each of the first five working days after the start, then once a week. A start on Monday 1 February 2027 gives 2, 3, 4, 5 and 8 February. Nothing is asked of a job acknowledged before 1 July 2025 and started by 31 December 2026.
- **Consent** is named only above 10 m³ per hour into a sewer that ends in a treatment plant. **A return** is named only above 10 m³ per hour into the public sewer. Exactly 10, or a ditch, gives neither line.
- **The year** adds up the differences between readings per meter. A changed meter is a second series. A stretch over New Year without a reading on 31 December or 1 January is in neither year, and the list says so. A lower reading is questioned, never refused, and its stretch is left out.
- **The reminder** stands on the Overview from 1 January until 14 March, until the office ticks that somebody checked the return. Flie works out no levy, files nothing and says to check who files.
- **Regions:** on a Brussels or Walloon site the page says that those rules were not read and gives no advice. A site without a recorded region is treated as possibly Flemish, and the page says so.

## Retention

Jobs and readings go with their site. A member's records stay under the "Former member" label after erasure and are in their export. A holder or driller can be a sole trader; the form asks for the firm.

## Alternatives considered

- **Splitting a stretch over New Year by days.** Rejected: that invents a reading.
- **Working out the levy.** Rejected: who owes it is unknown and the indexed rate is not saved.

## Consequences

Not built: reading a meter from a photo, and Brussels and Walloon rules. For a specialist: who is the operator and who files. The levy passages have no proposition yet. The Dutch and French texts need a native speaker's review.

## Amendment, 25 December 2026: the weekly office e-mail

The weekly e-mail ([ADR 0137](0137-office-registers.md)) counts the same jobs of last year as the Overview, from 1 January until 14 March and only while the log is kept.

## Amendment, 26 December 2026: a reading that is still asked

While the choice is on, the Overview names each job whose meter reading of today or of this week is not recorded yet; administrators see every site, supervisors their own. It asks exactly what the site's own page asks: the first five working days after the start, then once a week. The server answers with the jobs that pump today and the day of their last reading, and the page works out the rest, so the rule stays in one place. It names nobody and gives no reading. Jobs on Brussels, Walloon, foreign and archived sites are left out. A site without a recorded region counts as possibly Flemish, as before. The line says "yet" and never that a rule is broken.

It looks at the job, not at each meter: with two meters, one reading takes the line away. No migration. Evidence: [EV-baadaef9-d044-4b24-b74b-b8f6d7dc7a02](../evidence/ev-baadaef9-d044-4b24-b74b-b8f6d7dc7a02.md).
