# Decision register

Accepted means agreed product direction. Implementation and release evidence are tracked in the implementation plan. Preserve IDs when a decision changes, record the replacement and update affected specifications.

| ID | Status | Decision and reason | Owning detail |
|---|---|---|---|
| D01 | Accepted | Use strict TypeScript for the Angular frontend and backend so contributors can build and test both with one language. | [Architecture](../ARCHITECTURE.md) |
| D02 | Proposed pending validation | Qualify Cloudflare first and a portable Node.js deployment separately. Account-wide quotas, storage growth and recovery costs determine which workloads meet the €0 target. | [ADR 0001](adr/0001-initial-platform.md) |
| D03 | Accepted | An employee can start internal timekeeping with one tap, offline or with the site pending. Optional location and QR help select a site. Preserve the original time when the site is linked later. | [Field specification](functional-specification.md) |
| D04 | Accepted | Keep Belgian government submissions separate from internal hours. Show authoritative status and reconcile uncertain outcomes. | [Belgian adapters](belgium.md) |
| D05 | Accepted | Use company-independent source, documentation and synthetic fixtures. Company accounts, credentials and deployments stay private. | [Contribution guide](../CONTRIBUTING.md) |
| D06 | Accepted | Require frontend and backend unit tests from the first scaffold. Run both in pull-request CI. | [A1 and A2](implementation-plan.md) |

For a new entry, record the trigger, alternatives considered, rationale, status, affected tickets and the accepting maintainer or merged PR. For an unresolved choice use the [open questions](open-questions.md).
