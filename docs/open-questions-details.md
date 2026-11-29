# Open question details

[Back to the open question index](open-questions.md)

These are unresolved implementation choices. The role in each row gathers evidence. The milestone identifies when an answer is needed, so unrelated work can proceed.

To close a question, add the answer, date and decision or PR reference. Keep customer-specific choices in the operator’s private handover.

## Q01

**Identity provider selection**

**Question** — Which identity provider supports affordable invitations, recovery and administrator MFA?

**Responsible role / milestone** — Identity maintainer · A3 before I1

**Evidence that closes it** — Compare total cost and exercise invite, revoke and recovery with synthetic users. Record selection in D-series register.

## Q02

**Free-tier workload and retention**

**Question** — Which crew size, photo retention and backup policy fit the €0 profile?

**Responsible role / milestone** — Deployment maintainer · A3 and R1

**Evidence that closes it** — Publish a workload model and staging measurements for storage, operations and Worker CPU, including other account usage.

## Q03

**Offline access and draft recovery**

**Question** — How long can a signed-in worker use cached data offline, and how are drafts recovered after session expiry?

**Responsible role / milestone** — Identity and offline maintainers · I1/T2

**Evidence that closes it** — Agree device retention and grace period; demonstrate same-user recovery, revocation on replay and shared-device isolation.

## Q04

**Belgian adapter onboarding**

**Question** — Which credentials, mandates and simulation operations are available for each Belgian adapter and activity?

**Responsible role / milestone** — Belgian integration maintainer · BE1/BE3

**Evidence that closes it** — Versioned authority references, permitted simulation identities and redacted operation results. Track unresolved operations separately.

## Q05

**Recovery time and recovery point**

**Question** — What recovery point and restore time can the operator meet for both records and attachments?

**Responsible role / milestone** — Release owner · R1

**Evidence that closes it** — Operator accepts targets and a timed restore drill verifies consistency.

## Q06

**Shared-device pilot**

**Question** — Which shared-device method is simplest for a crew without personal phones?

**Responsible role / milestone** — Field pilot lead · C1/C2

**Evidence that closes it** — Observe a synthetic crew using foreman entry and shared-device identification, including offline corrections.
