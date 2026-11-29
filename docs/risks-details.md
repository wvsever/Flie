# Risk details

[Back to the risk index](risks.md)

These are anticipated failure modes. Status is open pending evidence from the indicated ticket. For a privately reported vulnerability, follow the [security policy](../SECURITY.md).

Close a risk only with a dated test or operating result and the residual exposure. Link supporting public evidence only when synthetic and scrubbed.

<a id="k01"></a>

## K-8b609a1e-79d0-45db-bcd0-2aa3898fa3e0

**Shared quota exhaustion**

**Failure and consequence** — Shared account quotas stop sync or create charges as photos accumulate

**Mitigation and verification** — Measure realistic retention, alert before limits and exercise upload rejection while keeping local pending state visible.

**Owner / gate** — Deployment · A3/R1

<a id="k02"></a>

## K-422b2798-bd80-48d0-8e53-3bd7052473ae

**Duplicate events after retry**

**Failure and consequence** — A retry after a lost receipt duplicates a shift or official submission

**Mitigation and verification** — Use durable event identifiers for timekeeping. Reconcile unknown official outcomes before any resend. Test crashes after dispatch.

**Owner / gate** — Backend · T2/BE3

<a id="k03"></a>

## K-498defbb-8d00-437f-a994-b2f989101601

**Shared-device data exposure**

**Failure and consequence** — A switch of tenant or worker on a shared device exposes prior records

**Mitigation and verification** — Scope local caches and authorisation, clear the previous session view and test offline switching.

**Owner / gate** — Identity · I1/C2

<a id="k04"></a>

## K-f8157867-69ee-447d-b46a-0194ff51d3db

**Inconsistent restore**

**Failure and consequence** — Restoring the database leaves photos missing or replays government traffic

**Mitigation and verification** — Restore an object manifest and database checkpoint in isolation; verify hashes and disable dispatch during recovery.

**Owner / gate** — Operations · R1

<a id="k05"></a>

## K-694ab0c6-6ade-4b8b-9578-4d30ce98ccfb

**Statutory contract changes**

**Failure and consequence** — A statutory rule or contract changes before release

**Mitigation and verification** — Refresh official specifications, record effective dates and rerun the affected simulation scenarios.

**Owner / gate** — Integration · BE3
