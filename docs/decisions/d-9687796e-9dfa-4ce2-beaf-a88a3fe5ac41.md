# The chain of companies on a project, recorded by hand

[Back to the decision index](../decisions.md)

## D-9687796e-9dfa-4ce2-beaf-a88a3fe5ac41

**The chain of companies on a project, recorded by hand**

**Status** — Accepted by the project owner, 3 December 2026. Implemented locally with synthetic data.

**Decision and reason** — BC2's first slice records facts only. Administrators record each project's chain: the client, the main contractor and the subcontractors, who hired whom, a company number checked with its mod-97 digits, the contract value and dates, and for each contract what a person knows of its declaration of works: not declared yet, declared with its reference and day, or not required according to their adviser with a reason. Flie sends nothing and sets no status itself; a link opens the official service. The declaration of works stays unknown in the compliance engine until its instrument and effective date are recorded, so these facts are ready for that rule and a later Catena adapter.

**Alternatives considered** — Building the declaration rule now, which the register cannot support; a Catena adapter, which needs authorisation and a recorded contract; keeping only the count of subcontracting levels, which cannot say which contract was declared.

**Affected tickets** — BC2, BC4.

**Owning detail** — [ADR 0030](../adr/0030-project-chain.md)
