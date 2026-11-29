# Open questions

These are unresolved implementation choices. The role in each row gathers evidence. The milestone identifies when an answer is needed, so unrelated work can proceed.

| ID | Question | Responsible role / milestone | Evidence that closes it |
|---|---|---|---|
| Q01 | Which identity provider supports affordable invitations, recovery and administrator MFA? | Identity maintainer · A3 before I1 | Compare total cost and exercise invite, revoke and recovery with synthetic users. Record selection in D-series register. |
| Q02 | Which crew size, photo retention and backup policy fit the €0 profile? | Deployment maintainer · A3 and R1 | Publish a workload model and staging measurements for storage, operations and Worker CPU, including other account usage. |
| Q03 | How long can a signed-in worker use cached data offline, and how are drafts recovered after session expiry? | Identity and offline maintainers · I1/T2 | Agree device retention and grace period; demonstrate same-user recovery, revocation on replay and shared-device isolation. |
| Q04 | Which credentials, mandates and simulation operations are available for each Belgian adapter and activity? | Belgian integration maintainer · BE1/BE3 | Versioned authority references, permitted simulation identities and redacted operation results. Track unresolved operations separately. |
| Q05 | What recovery point and restore time can the operator meet for both records and attachments? | Release owner · R1 | Operator accepts targets and a timed restore drill verifies consistency. |
| Q06 | Which shared-device method is simplest for a crew without personal phones? | Field pilot lead · C1/C2 | Observe a synthetic crew using foreman entry and shared-device identification, including offline corrections. |

To close a question, add the answer, date and decision or PR reference. Keep customer-specific choices in the operator’s private handover.
