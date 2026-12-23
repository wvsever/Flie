# The driver's note (BC45, third slice), 23 December 2026

[Back to Security and privacy](../ev-a5154902-6664-4408-8248-f07f9e2c24bd.md)

**Results: the driver's note (BC45, third slice), 23 December 2026** — [ADR 0049 amendment](../../adr/0049-vehicle-papers.md#amendment-23-december-2026-the-drivers-note), accepted by the agent; migration 0126. Local only, synthetic data. Linux container, Node 22.

- **API:** `vehicle-papers-api.test.ts`, 1 new test (off, the answer carries no date; on, the latest inspection day of the held vehicle only, without the reference, an authorisation or another vehicle; a worker can neither switch it nor read the papers); the company-choice tests carry the seventh value.
- **Screen:** `trip-card.spec.ts`, 1 new test (valid until, ended, none recorded, choice off; a trip can be entered either way); `company-choices.spec.ts` extended.
- **Browser:** one new demo test (Dries reads his van's line); a worker's Today with the defaults is unchanged (`worker-today.spec.ts`, `worker-today-bare.spec.ts`).
- **Not proven:** that the typed date matches the paper; a specialist's reading; a deployed installation.

**Links to the regions' pages, 23 December 2026** ([ADR 0049 amendment](../../adr/0049-vehicle-papers.md#amendment-23-december-2026-links-to-the-regions-pages), accepted by the agent). No migration and no change to the API. `vehicles.spec.ts` extended: three links per kind of paper, different for each kind. On 23 December 2026 the three pages on exceptional transport and Brussels's inspection page answered 200; the Flemish and Walloon inspection pages did not answer an automated request, so a person should open those two once.
