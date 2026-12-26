# BC1 — Compliance engine and owner dashboard

[Back to the delivery queue](../belgian-construction-plan.md#ticket-bc1)

**Priority** P0 · **Depends on** I2, DASH1

## Scope and status

Evaluate versioned applicability by region, date, role, activity, value and chain. States required/not applicable/unknown, pending/confirmed/remarks/refused and stale; show evidence and next action. Frontend previews; server enforces recorded rule versions and trusted evidence. No AI legal decisions.

**Status:** first slice done locally ([ADR 0025](../adr/0025-compliance-engine.md), accepted): versioned rules with their instruments, required/not applicable/unknown per site and day, and the Overview card; kept evaluations with a person's status and stale marking ([amendment](../adr/0025-compliance-engine.md#amendment-kept-evaluations-30-november-2026)); site regions and each project's contract value, place in the chain and subcontracting levels as evaluation inputs, with no new rule ([second amendment](../adr/0025-compliance-engine.md#amendment-site-region-and-project-scope-2-december-2026), accepted); each assigned person's own duties on site, shown to administrators for every site, to supervisors for their own sites and to each worker for themselves on Today ([fourth amendment](../adr/0025-compliance-engine.md#amendment-duties-per-person-on-site-2-december-2026), accepted). The deadlines the register records, CIAW before work each working day and CIaO in real time, on required duties ([deadlines amendment](../adr/0025-compliance-engine.md#amendment-deadlines-2-december-2026), accepted). The declaration of works is evaluated from 3 December 2026 ([ADR 0042](../adr/0042-declaration-of-works-rule.md), accepted, built locally). Regional rules, a specialist's check and kept evaluations per person remain.

**Legal review, 24 December 2026:** an AI specialist agent compared the built rules with the official texts and a second one checked its findings; no lawyer did. What was checked, corrected and left open: [first check](../legal-review-2026-12-24/05-chain.md), [second check](../legal-review-2026-12-24/05-second-check.md).

## Acceptance evidence

A mixed-site project with missing scope stays unknown; a new rule changes prospective evaluation but not historical evidence. Verify supervisor and worker isolation.
