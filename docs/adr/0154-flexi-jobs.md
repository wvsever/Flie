# ADR 0154 — Flexi-jobs: three facts per worker, notes in the ready-to-start check, and starts on paper

Status: the owner accepted the ticket on 24 December 2026, on condition that personal data is encrypted and can be deleted ([D-fe4c4a45-76a7-4255-9b3f-46cf0e9ccdf4](../decisions/d-fe4c4a45-76a7-4255-9b3f-46cf0e9ccdf4.md#d-fe4c4a45-76a7-4255-9b3f-46cf0e9ccdf4)); everything else here was accepted by the agent the same day. Built locally with synthetic data; nothing is deployed and nothing is validated by a specialist.

## Context

[BC89](../belgian-construction/bc89.md): since 1 July 2026 a construction company can hire flexi-job workers. A missing framework agreement, the wrong kind of work or a missing start can turn the job into an ordinary or a presumed full-time one (Act of 16 November 2015, arts. 6, 24 and 25).

## Decision

- **A company choice, off by default** (`flexiJobs`). Administrators only, pensioner status included.
- **One record per engagement with the company itself**, in `sealed_worker_records` (migration 0206, [ADR 0153](0153-encrypted-personal-records.md)). Encrypted: the day of the framework agreement, the quarters whose conditions were checked with the payroll office, and pensioner yes, no or not known. Readable in the database: that the person is on this list. The page has no field for the other job, the wage or a scan.
- **Notes in the ready-to-start check** ([ADR 0032](0032-ready-to-start-check.md)), worked out in the browser for today or tomorrow: no agreement, an agreement dated after the first planned or worked day, a quarter not checked, the sector's limit for a site, and no start recorded once the planned time has come. They stand apart from the check's own counts. An agreement of the first day itself gives nothing, since Flie does not know the hour.
- **The sector's limit** (PC 124 agreement of 15 October 2026, arts. 3 and 4) shows for every planned place not recorded as "no temporary or mobile site", unless the worker is a pensioner with basic safety training recorded and valid that day. After 30 June 2027 Flie says that the agreement it knows has ended.
- **No start recorded** means no start at all that day. With two shifts, one start is enough, because work may go on from one into the other.
- **Starts and stops on paper:** one engagement, at most 92 days, approved weeks only, with a mark on times the office added. The sheet says how many sessions were left out, and that it does not prove that Flie meets art. 24.
- **Advice only.** The plan publishes and a start is recorded either way.
- **Kept** as long as the engagement; deleted by an administrator, on erasure and with the engagement. In the worker's data export.

## Consequences

The company still makes the contract, files Dimona, sets the wage and checks the other job. Supervisors see none of this.

**Unknown:** whether the sector's limit binds every employer (no royal decree was found), and whether Flie's time record meets art. 24.

**For a specialist:** both unknowns, and what counts as the first employment.
