# Risk details

[Back to the risk index](risks.md)

These are anticipated failure modes. Status is open pending evidence from the indicated ticket. For a privately reported vulnerability, follow the [security policy](../SECURITY.md).

Close a risk only with a dated test or operating result and the residual exposure. Link supporting public evidence only when synthetic and scrubbed.

## K01

**Shared quota exhaustion**

**Failure and consequence** — Shared account quotas stop sync or create charges as photos accumulate

**Mitigation and verification** — Measure realistic retention, alert before limits and exercise upload rejection while keeping local pending state visible.

**Owner / gate** — Deployment · A3/R1

## K02

**Duplicate events after retry**

**Failure and consequence** — A retry after a lost receipt duplicates a shift or official submission

**Mitigation and verification** — Use durable event identifiers for timekeeping. Reconcile unknown official outcomes before any resend. Test crashes after dispatch.

**Owner / gate** — Backend · T2/BE3

## K03

**Shared-device data exposure**

**Failure and consequence** — A switch of tenant or worker on a shared device exposes prior records

**Mitigation and verification** — Scope local caches and authorisation, clear the previous session view and test offline switching.

**Owner / gate** — Identity · I1/C2

## K04

**Inconsistent restore**

**Failure and consequence** — Restoring the database leaves photos missing or replays government traffic

**Mitigation and verification** — Restore an object manifest and database checkpoint in isolation; verify hashes and disable dispatch during recovery.

**Owner / gate** — Operations · R1

## K05

**Statutory contract changes**

**Failure and consequence** — A statutory rule or contract changes before release

**Mitigation and verification** — Refresh official specifications, record effective dates and rerun the affected simulation scenarios.

**Owner / gate** — Integration · BE3
