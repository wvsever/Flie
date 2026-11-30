# ADR 0017 — Official attendance ports, policy and submission lifecycle

Status: proposed and implemented locally for BE2 on 30 November 2026, with a mock provider only. Register entry: [D-1259376f-2cbf-4a29-86a3-a89d3179f875](../decisions-details.md#d-1259376f-2cbf-4a29-86a3-a89d3179f875). Builds on [D-c6725738-dbf8-4fc3-b344-2e4d1ae609ec](../decisions-details.md#d-c6725738-dbf8-4fc3-b344-2e4d1ae609ec) (both adapters) and the findings in [Belgian statutory attendance](../belgium.md).

## Context

BE1 showed that both Belgian services can be signed for in a Worker. Before any real adapter, Flie needs three things: one place that decides which service a registration belongs to, if any; a way to send it that cannot send twice or claim success without a receipt; and a guarantee that internal time never turns into an official registration by itself. Applicability depends on the activity, the declaration of works and a start date whose legal instrument is not confirmed, so it must be data and configuration, not code paths.

## Decision

- **Pure policy.** `resolveProvider` in `backend/src/domain/official-attendance.ts` returns *none*, *review* or a provider (CIAW or CIaO) with its registration model. The rules:
  - **Construction and ready-mixed concrete:** covered at €500,000 or more excluding VAT. CIAW applies before the configured CIaO start date, and CIaO from it, by Brussels calendar day. Concrete before the start date goes to review.
  - **Cleaning:** CIaO since 1 September 2024. The threshold is €30,000 with no subcontractor, €5,000 with one, and none with two or more.
  - **Other activities:** *none*.
  - **Meat (not modelled), an unknown activity or declaration, or an unconfigured start date:** *review*. A person decides; Flie never guesses.
- **Timing guards.** CIaO takes a registration only when it is at most 10 minutes old and not in the future. An offline tap is therefore refused, never queued. CIAW takes a presence for today or tomorrow only.
- **Ports.** `OfficialAttendanceProvider` (register, lookup), `SubmissionStore` and `DeclarationSource` live in `backend/src/application/official-attendance-ports.ts`, so adapters stay in `src/integrations` and another country can add its own.
- **Lifecycle.** A submission is keyed by the client's mutation id and stored as *prepared* before anything is sent. A conditional update takes the dispatch lease (*dispatching*, 30 seconds) and sends once. The outcome is one of three:
  - *received*, only with a non-empty receipt reference, which the table enforces;
  - *rejected*, with the provider's codes;
  - *outcome-unknown*, for a timeout, a transport error, an empty receipt, or a lease that expired after a crash.
  A replay returns what is stored and sends again only from *prepared*. An unknown outcome is settled only by the provider's documented lookup, by an administrator, or by a person; it is never sent again automatically.
- **Who may register.** CIaO: only the worker, for themselves; nobody registers another person. CIAW: an administrator, as the company's representative once the company holds the mandate. A supervisor role grants no government mandate.
- **Separate from internal time.** Nothing in time recording calls this code. No provider is enabled by default: `officialProviders(env)` returns none unless `OFFICIAL_ATTENDANCE_MOCK=enabled`, and then only the mock, which sends nothing anywhere. No deployment configuration sets it.
- **Data.** `official_submissions` (migration `0021`) holds the worker, site, declaration reference, action, times, state, receipt and problem codes. It holds no national register number; that belongs to a restricted mapping that a real adapter will need. Each submission appears in the person's privacy export, blocks ended-record retention of its worker and site, and is audited by identifiers only.

## Consequences

- **What a real adapter must do:** implement `register` and `lookup` against the contract in [belgium-sources.md](../belgium-sources.md), map identifiers from the restricted store, and pass BE3 in simulation.
- **Not built yet:**
  - where a site's declaration of works (activity, amount, reference) is stored;
  - the HTTP routes and screens for an explicit official registration and for reconciliation;
  - retention of submissions;
  - the CIAW cancellation operation.
- **Reasonable starting assumptions, to confirm in BE3 and with RSZ:** the 30-second lease and the Brussels-day boundary.
