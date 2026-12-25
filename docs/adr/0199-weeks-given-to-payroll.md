# ADR 0199 — Weeks marked as given to payroll

Status: accepted by the agent on 25 December 2026 for [BC53](../belgian-construction/bc53.md), which the project owner accepted on 24 December 2026 ([D-95f0c843-acdb-4f1d-833b-f4830b14a1e8](../decisions-details.md#d-95f0c843-acdb-4f1d-833b-f4830b14a1e8)). The details here were not put to the owner. Built locally with synthetic data; nothing is deployed. Register entry: [D-0cdcccba-5c45-4c74-927d-14e8b5072258](../decisions-details.md#d-0cdcccba-5c45-4c74-927d-14e8b5072258).

## Context

When a worker leaves, the office wants to know which weeks payroll does not have yet. Flie makes the payroll file in the browser and cannot know what happened to it afterwards, so [ADR 0095](0095-worker-leaving.md) left this out.

## Decision

- **A person says so.** An administrator marks approved weeks as given to payroll, with a button under the weekly file and after a file for a month or a pay period. Downloading marks nothing.
- **The mark stands on one approval** (`timesheet_approvals.payroll_given_at`, migration 0264). Reopening and approving a week again starts without a mark, and the payroll page then says that payroll may have the earlier hours.
- **All or nothing.** The browser names each approval by its time. When one of them is no longer in force the server marks none and answers 409.
- **A longer file marks the weeks that end in it.** A week that runs on is marked with the next file.
- **The page for a worker who leaves** lists that worker's approved weeks without a mark, from the first week the company marked for anyone. A company that never uses the button sees no line there.
- **Optional.** Nothing waits for the mark, and it can be taken away.

## Personal data

One moment per approved week, deleted with the approval and in the worker's export. The audit event names the administrator, the weeks and how many approvals, not the workers. Administrators only.

## Limits

- The mark is what somebody said, not proof that payroll received or used the file.
- Leave without approved hours is in the file, but only approved weeks carry a mark.

## Alternatives considered

- **Marking on download.** Rejected: people download to check, and a download is not a handover.
- **A list of files sent.** Rejected: more to keep, and the question is about weeks.
