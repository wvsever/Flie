# ADR 0187 — Declaring subcontractors in Catena

Status: accepted by the agent on 24 December 2026 for a slice of ticket [BC33](../belgian-construction-plan.md#ticket-bc33) under [D-5976a360-08f0-45f3-8a76-b0a6ea58eac6](../decisions-details.md#d-5976a360-08f0-45f3-8a76-b0a6ea58eac6), within [ADR 0043](0043-catena-adapter.md). Built locally against a mock. **Flie cannot declare anything at RSZ, and nothing was sent there.** Register entry: [D-7c1e4b52-93af-4d06-8e2b-5af0c69d1e47](../decisions-details.md#d-7c1e4b52-93af-4d06-8e2b-5af0c69d1e47).

## Context

Flie reads a company's declarations from RSZ's Catena and compares them with a project's chain. The next step of ADR 0043 is an explicit declaration that a person confirms. According to RSZ's published questions and answers, the contractor that declared the works also adds the subcontractors, those hired by others included, before their work starts. So the first thing to declare from Flie is a subcontractor under a declaration that Catena already has.

Everything below comes from RSZ's published contract (OpenAPI 1.2.0) and manual 1.1. Catena's contract has no field for the sender's own reference, so RSZ cannot recognise a repeated request.

## Decision

- **Mock only.** The part that declares is the mock, on a loopback host. The settings that let an installation read Catena do not switch declaring on, and the class that speaks to RSZ holds only the simulation address. Only the qualification script uses it. Declaring at RSZ from the app needs a company's qualification run and the owner's yes, and then a code change.
- **No company choice yet.** A switch under **Settings** that can do nothing would mislead. It comes with the first installation that can declare.
- **Read first.** Before sending, the server checks in Catena that the declaration exists, that the company marked as ours is the contract's contractor, that the hiring company's line belongs to it, that the dates fall within that line, and that the subcontractor is not there yet under that hirer. What does not fit is named and nothing is sent.
- **No guessed field.** Activities and risks come from RSZ's own lists, read at that moment, with RSZ's words. At least one activity is required, as RSZ asks for works on immovable property. The last day is required where the declaration is for works with an end. Ready-mixed concrete deliveries are refused.
- **A person confirms** after a page that names the company, the hirer, the contract and the dates. One company per press.
- **Written down, then sent once** (migration 0250). The database allows one declared or unconfirmed row per company of the chain.
- **No answer is not "declared".** The page then says that nobody knows, and offers **Look it up**. That searches by contract, hirer and company number. A person says which line it is, or that it is not there. "Not there" counts only ten minutes after sending, because a late request can still arrive. Ten minutes is Flie's choice, not RSZ's.
- **What the chain gets.** Once declared, the company in the chain gets the status, the declaration's reference and the day it was sent. Another existing reference is never overwritten.
- **A qualification script.** `npm run qualify:catena` runs thirteen cases in RSZ's simulation with the company's own access ([runbook](../catena-qualification.md)). It creates nothing without `--send`, and deletes its test declaration at the end.

## Consequences

Four routes for administrators. A sole trader's company number is personal data; the rows go with the archived project's chain.

Open until a company runs the script or RSZ answers ([questions 24 to 26](../questions-for-rsz.md#catena)): whether RSZ's gateway accepts a contract's id with its `/` written as `%2F`, as the contract implies; whether a self-employed person with a company number is declared as an organisation, as Flie does; and how long after a lost answer a search is complete.

Not in this slice: subcontractors without a Belgian company number; making, changing or deleting a declaration, contract or line from the app; RSZ's remarks in the app; deliveries of concrete. A line deleted later at RSZ stays "declared" in Flie, and a person sees the difference when comparing.

An AI reading; no lawyer checked it. The Dutch and French texts need a native speaker's review.

## Alternatives considered

- **Sending again after a lost answer.** Catena cannot recognise the repeat, so the company could be declared twice.
- **Settling a lost answer automatically.** A line found there may have been typed by a colleague on RSZ's site; a person decides.
- **Declaring the works first.** It needs many more facts that Flie does not hold, such as the coordinator and the place as RSZ codes it.
