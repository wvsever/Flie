# ADR 0209 — Work permits are encrypted, the older ones too

Status: the owner agreed on 27 December 2026 to encrypting the work permits already recorded ([D-7a0d5c1e-3b8f-4c62-9e47-51f2c08b6d93](../decisions/d-7a0d5c1e-3b8f-4c62-9e47-51f2c08b6d93.md#d-7a0d5c1e-3b8f-4c62-9e47-51f2c08b6d93)); how was accepted by the agent on 26 December 2026. Built locally with synthetic data; nothing is deployed.

## Context

Since 3 December 2026 a work permit was a document of the dossier ([ADR 0031](0031-subcontractor-dossier.md)): its reference, dates and note stood readable in `dossier_documents`. [ADR 0202](0202-papers-beside-an-engagement.md) encrypted the renewal beside it, so one permit followed two rules. An agent's proposal for a permit ([ADR 0071](0071-company-agents.md)) held the same facts readable while it waited.

## Decision

- **Tables of their own** (migration 0289), sealed as in ADR 0153: `sealed_work_permits`, and `sealed_permit_proposals` for a proposal that waits. A new permit or proposal never reaches the readable columns; without the key it is refused with 503 `personal-data-key-missing`.
- **Older permits move by themselves.** The nightly run seals up to 200 permits and 200 waiting proposals. It opens each sealed text again and compares it before the readable row goes, in the same transaction, and only if nobody changed the row meanwhile. A correction or withdrawal moves its permit at once. Until then an older permit stays readable and usable. A night that sent the weekly office e-mail skips the step, to stay under 50 calls to D1, and so does a night that moved lines of the accident log ([ADR 0201](0201-encrypted-accident-log.md)).
- **What stays readable:** that a worker has a permit, whether it is withdrawn, its version and when it was written. On a proposal: whose permit it is, its state and its times.
- **Deletion:** an administrator removes a permit, also one that does not open; it goes when the worker is erased or deleted under retention. None needs the key. A proposal's sealed facts go with the decision, the agent's revocation or the 30 days.
- **When a permit does not open,** the administrators' dossier names whose it is and keeps the rest readable. The site page and a supervisor's ready-to-start check answer 503 instead of leaving the permit out unseen. The administrators' ready-to-start check and the weekly e-mail leave it out. A data export marks it `unreadable`.

## Why separate tables

Emptying the columns of `dossier_documents` would need them to accept nothing, and a Worker rolled back to the previous version would then show a sealed permit as one without dates. With separate tables the previous Worker does not show moved permits at all, and works otherwise.

## Consequences

- **After a rollback** the previous Worker shows no moved permits, and does not delete them when it erases a worker or decides on a proposal. The nightly step of this version deletes those once it runs again. A worker erased meanwhile keeps a sealed permit in the database until then.
- **Older readable copies** stay in D1 Time Travel for up to 30 days, and in the company's own backups until those are deleted.
- A permit and another kind of document no longer change into each other (422). Record the right one and remove the permit.
- The database cannot sort or count permits by date; the server opens them first.
