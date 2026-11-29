# Decision details

[Back to the decision index](decisions.md)

Accepted means agreed product direction. Implementation and release evidence are tracked in the implementation plan. Preserve IDs when a decision changes, record the replacement and update affected specifications.

For a new entry, record the trigger, alternatives considered, rationale, status, affected tickets and the accepting maintainer or merged PR. For an unresolved choice use the [open questions](open-questions.md).

## D01

**One language across the application**

**Status** — Accepted

**Decision and reason** — Use strict TypeScript for the Angular frontend and backend so contributors can build and test both with one language.

**Owning detail** — [Architecture](../ARCHITECTURE.md)

## D02

**Cloudflare and portable hosting**

**Status** — Proposed pending validation

**Decision and reason** — Qualify Cloudflare first and a portable Node.js deployment separately. Account-wide quotas, storage growth and recovery costs determine which workloads meet the €0 target.

**Owning detail** — [ADR 0001](adr/0001-initial-platform.md)

## D03

**One-tap internal timekeeping**

**Status** — Accepted

**Decision and reason** — An employee can start internal timekeeping with one tap, offline or with the site pending. Optional location and QR help select a site. Preserve the original time when the site is linked later.

**Owning detail** — [Field specification](functional-specification.md)

## D04

**Separate statutory attendance**

**Status** — Accepted

**Decision and reason** — Keep Belgian government submissions separate from internal hours. Show authoritative status and reconcile uncertain outcomes.

**Owning detail** — [Belgian adapters](belgium.md)

## D05

**Company-independent public repository**

**Status** — Accepted

**Decision and reason** — Use company-independent source, documentation and synthetic fixtures. Company accounts, credentials and deployments stay private.

**Owning detail** — [Contribution guide](../CONTRIBUTING.md)

## D06

**Unit tests from the first scaffold**

**Status** — Accepted

**Decision and reason** — Require frontend and backend unit tests from the first scaffold. Run both in pull-request CI.

**Owning detail** — [A1 and A2](implementation-plan.md)
