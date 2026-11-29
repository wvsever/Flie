# Delivery and operational risks

These are anticipated failure modes. Status is open pending evidence from the indicated ticket. For a privately reported vulnerability, follow the [security policy](../SECURITY.md).

| ID | Failure and consequence | Mitigation and verification | Owner / gate |
|---|---|---|---|
| K01 | Shared account quotas stop sync or create charges as photos accumulate | Measure realistic retention, alert before limits and exercise upload rejection while keeping local pending state visible. | Deployment · A3/R1 |
| K02 | A retry after a lost receipt duplicates a shift or official submission | Use durable event identifiers for timekeeping. Reconcile unknown official outcomes before any resend. Test crashes after dispatch. | Backend · T2/BE3 |
| K03 | A switch of tenant or worker on a shared device exposes prior records | Scope local caches and authorisation, clear the previous session view and test offline switching. | Identity · I1/C2 |
| K04 | Restoring the database leaves photos missing or replays government traffic | Restore an object manifest and database checkpoint in isolation; verify hashes and disable dispatch during recovery. | Operations · R1 |
| K05 | A statutory rule or contract changes before release | Refresh official specifications, record effective dates and rerun the affected simulation scenarios. | Integration · BE3 |

Close a risk only with a dated test or operating result and the residual exposure. Link supporting public evidence only when synthetic and scrubbed.
