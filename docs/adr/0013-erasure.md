# ADR 0013 — Erasing one person

Status: accepted for ticket REL1, 30 November 2026. Register entry: [D-981e14ab-5353-417a-b72c-7235cea074b2](../decisions-details.md#d-981e14ab-5353-417a-b72c-7235cea074b2).

## Context

A company may need to erase a former worker or member when there is no longer a reason to keep their data. Deleting their rows would break what others depend on: approved weeks in the payroll export, a supervisor's approval history and work orders accepted at a site. Records are archived rather than deleted for that reason ([ADR 0005](0005-worksite-access-and-effective-dates.md)), and time records have their own retention period ([ADR 0012](0012-record-retention.md)).

## Decision

- **Who and how.** Only administrators may erase someone, with `POST /privacy/erase` and the person's current name typed as confirmation; spaces and case are ignored. A person is the worker record, the member account, or both when they are linked.
- **Only when nothing depends on them.** The server refuses with every reason at once while any of these remains:
  - an active member account, or a live session;
  - an engagement or assignment that has not ended (one ending today still counts);
  - a shift today or later;
  - a work order assigned to them, or holding their photos, that is not accepted;
  - a week with their time that is not approved.

  Nothing is changed when it refuses. The rules are a pure domain function with unit tests.
- **What changes.**
  - Their name becomes a numbered neutral label, `Former worker 3` or `Former member 3`. That covers the worker and member rows and the name kept in every approval snapshot, so payroll exports show the label too.
  - The sign-in identity (issuer and subject), sessions, accepted invitations, absences and the photos they uploaded are deleted, objects first.
  - Engagements, assignments, past shifts, time records, approved weeks and accepted work orders stay under the label until time-record retention removes them.
- **After.**
  - The erased worker and member become read-only: renaming, reactivating and role changes get 409 `erased`. A repeated erasure gets 409 `already-erased`.
  - The audit event records who erased whom by ID and label, never by the old name.
- **Interface.** On **Workers**, an inactive worker has an **Erase** button. It opens an explanation, asks for the name and lists any reasons it cannot be done yet.

## Consequences

Free text written about a person, such as work-order descriptions, completion notes, shift notes and correction reasons, is not rewritten. An administrator who erased someone should review it. Erasing a member without a worker record is possible through the API but has no button yet. Label numbers come from a counter per kind that only goes up (`erasure_labels`, migration `0019`), because ended-record retention can later delete an erased worker without a login, and counting erased rows would then give a number out twice ([ADR 0012](0012-record-retention.md#amendment-ended-and-archived-records-30-november-2026)). Backups made before the erasure still hold the name until they expire; the backup runbook should say how long they are kept.

Customers (BC18) are not people in this sense: they are erased separately, once deactivated, with `POST /customers/{id}/erase` and the name typed, as `Former customer N` from the same counter (migration `0040`); see [ADR 0029, "Ending access, export and erasure"](0029-customer-access.md) (accepted 3 December 2026).

## Rule check, 6 December 2026

An AI reading of the saved texts; it changes no decision. `erasureBlockers` decides from the records' state, not from the law, so it is a product rule. Keeping an approved receipt's file that the invoice archive still holds follows GDPR art. 17(3)(b) (a legal duty to keep) and VAT Code art. 60 § 3; the comparison now allows one day so the local last day is kept in any time zone. Erasing deletes no record the saved texts require Flie itself to keep: social documents (royal decree of 8 August 1980, art. 25, five years) are the employer's or its social secretariat's, not Flie's time records, which stay under the label. Whether a company must keep a former worker's dossier, safety or working-time entries is not settled by the saved texts; the company decides before it erases.

## Note: a new worker's welcome and the workstation sheet (7 December 2026)

With [ADR 0065](0065-welcome-record.md) (BC44): erasing a worker deletes the welcome records and workstation sheets of their engagements. A welcome where they were the accompanying colleague or the organiser stays and names them by the neutral label. All four are in the person's data export.
