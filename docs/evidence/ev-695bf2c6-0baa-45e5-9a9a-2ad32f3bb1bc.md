# Price revision calculator (BC10)

[Back to the release evidence index](../test-and-release-evidence.md)

## EV-695bf2c6-0baa-45e5-9a9a-2ad32f3bb1bc

**Price revision calculator (BC10)**

**Owner** — Engineering

**Results, 24 December 2026** — Local only, synthetic numbers, no migration. Hosted CI for the pull request is the authoritative result.

- **Formula:** `price-revision-rules.spec.ts`: an invented example worked out by hand, lower and unchanged indices, one rounding, an index without a weight, and refusals.
- **Screen:** `price-revision.spec.ts` and `tests/e2e/price-revision.spec.ts`: the result with its calculation, no request sent, and no access for a supervisor.
- **Not covered:** a real contract, a specialist's review, and a native speaker's review of the Dutch and French texts.
