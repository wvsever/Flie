# BC24: private-customer contract checks, recorded per quotation

[Back to the decision index](../decisions.md)

## D-142e73de-2eef-47f0-aae7-ef2f5a078a4a

**BC24: private-customer contract checks, recorded per quotation**

**Status** — Accepted by the agent on 23 December 2026 under [D-5976a360-08f0-45f3-8a76-b0a6ea58eac6](d-5976a360-08f0-45f3-8a76-b0a6ea58eac6.md), within what the owner accepted in [D-0359eb14-84ab-4728-8281-2b058bb3f0fe](d-0359eb14-84ab-4728-8281-2b058bb3f0fe.md).

**Decision and reason** — The facts are kept per quotation rather than per project, because where a contract is signed, its deposit and its dates differ between a main job and later extras. The browser works out the advice from versioned rules, each with its article; the server applies none, and nothing is blocked. The customer copy prints the insurance mention and, where the withdrawal right applies, the Dutch official model; no French official text is saved, so none is printed.

**Alternatives considered** — Facts on the project; a translated withdrawal form; refusing to send a quotation with a gap.

**Affected tickets** — BC24, B1, BC17.

**Owning detail** — [ADR 0087](../adr/0087-private-customer-contract-checks.md).
