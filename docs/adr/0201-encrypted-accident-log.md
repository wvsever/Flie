# ADR 0201 — The accident log kept encrypted

Status: accepted by the agent on 26 December 2026 for [BC37](../belgian-construction/bc37.md). The project owner asked on 24 December 2026 that the personal data of BC79 to BC93 "must be encrypted and it must be possible to delete it". The accident log is older and was not named; as it is health data, the same rule is applied to it here. The owner did not decide this separately at first, so it was held back; asked whether to encrypt the existing log, the owner said yes on 27 December 2026 ([D-7a0d5c1e-3b8f-4c62-9e47-51f2c08b6d93](../decisions/d-7a0d5c1e-3b8f-4c62-9e47-51f2c08b6d93.md)). Built locally with synthetic data; nothing is deployed.

## Context

The log ([ADR 0112](0112-accident-log.md)) records that a named worker had an accident. It stood readable in the database, so in an export or a backup too. [ADR 0153](0153-encrypted-personal-records.md) describes how newer records are sealed.

## Decision

- **A new table, `accident_records`** (migration 0278). One sealed text holds the day, the time, the place, what happened and what the office decided. Outside it stay the line's id, the worker, the site, 31 December of the year of the accident to count the period from, the version and when it was written.
- **Older lines are moved, not lost.** SQL cannot encrypt, so the Worker does it: up to 100 lines a night, and all of them when somebody opens the log. A line leaves `accident_log` only in the same batch that wrote its sealed copy, and only if nobody changed it in between. The sealed text is opened again and compared first. The night of the weekly e-mail skips this, for want of calls to D1, and a night that moved lines leaves the work permits ([ADR 0209](0209-encrypted-work-permits.md)) to the next.
- **`accident_log` stays, empty,** for the previous Worker ([migrations and rollback](../deployment.md#migrations-and-rollback)). A later release drops it. After a rollback the previous Worker shows only the lines it added itself; the sealed ones come back with this release. It also does not delete the sealed lines of a worker it erases; this version does so the next night, or when the log is opened.
- **The key is needed** to read, add, change and move lines. Without it the page says that the key must be set, a supervisor is not offered the accident form, and older lines stay where they are. Nothing new is stored readable.
- **Deleting needs no key** and covers both tables: an administrator removes a line, a person is erased, or the company's number of years passes. A person's data export opens the sealed lines.
- **The public demo has no key,** so it no longer shows the log.

## Alternatives considered

A sealed column beside the readable ones, which the previous Worker needs filled; sealing in the migration, which SQL cannot do; refusing the release until every line is sealed.

## Consequences

- An installation that kept the log without `OFFICIAL_ID_KEY` must set the key to see it again.
- A moved line stays readable in D1 Time Travel for up to 30 days, and in older backups until the company deletes them.
- No period for this log was found in the text read, so an administrator can still remove a line and the period stays the company's choice. An accident sheet has its own period and is not kept here.
- `damage_files` stays readable: it asks for no personal data.

Evidence: [EV-a1551913-da26-41c0-bc68-4660af385f3e](../evidence/ev-a1551913-da26-41c0-bc68-4660af385f3e.md).
