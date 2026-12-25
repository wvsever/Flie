# ADR 0043 — Catena adapter

Status: proposed on 5 December 2026 for ticket [BC2](../belgian-construction-plan.md#ticket-bc2) and accepted by the project owner the same day. The read step is built locally ([amendment of 23 December 2026](#amendment-23-december-2026-the-read-step-built)); declaring is not. Register entry: [D-a3ed2802-fc60-4789-a6de-92a02ebc42f4](../decisions-details.md#d-a3ed2802-fc60-4789-a6de-92a02ebc42f4). Builds on [ADR 0030](0030-project-chain.md) (the chain by hand) and follows the pattern of [ADR 0018](0018-ciao-adapter.md) (the CIaO adapter). Not exercised against RSZ: that needs a company with its own RSZ access.

## Context

From 1 April 2027 RSZ's Catena replaces the declaration of works service for works in immovable property and ready-mixed concrete; the legal duty is unchanged (art. 30bis, § 7, of the Act of 27 June 1969 and art. 31 of the royal decree of 27 December 2007, [legal sources](../legal-sources.md#the-declaration-threshold)). ADR 0030 lets an administrator record the chain of companies and, per contract, what is known of its declaration, typed by hand.

Correction, 5 December 2026 (law check): 1 April 2027 is RSZ's announced date for Catena; no saved text sets it. The Catena service is not named in a saved legal text.

RSZ publishes the Catena web service: REST `enterpriseWorkContractChain` v1, OpenAPI 1.2.0 (archive SHA-256 `d70c72e2…fcde`, YAML `c9ca5891…5e33`, both checked again on 5 December 2026) and the user manual 1.1 of 27 August 2026 ([source manifest](../belgium-sources.md#sources-added-on-3-december-2026)). Its operations, read from the OpenAPI file:

- declarations: create (with a first contract and its subcontracting relationship), update, delete, search;
- contracts under a declaration: create, update, delete, search, and their remarks;
- subcontracting relationships under a contract: create, update, delete, search, and their remarks;
- reference data: activity sectors, building usages, work activities, work risks, subcontractor activities, coordinator types, statuses, remarks and languages.

Every operation needs the scope `scope:rsz-onss:management:catena:enterprise` through the OAuth 2.0 client credentials grant, the same family of security as CIaO. A declaration reference is 13 characters (digits and capitals without I or O), a contract reference that reference followed by `/` and an index. Amounts are in euro cents. The contract has **no field for a client's own reference** and documents no idempotency key.

On 5 December 2026 the owner asked for an adapter rather than none ([open questions analysis, D-B](../open-questions-analysis-2026-12-05.md#decisions-ready-for-the-owner)): Flie is open source and each company installs and runs it with its own AI agent, so a company can qualify, fix and improve the adapter itself, as with CIaO.

## Decision

- **Same shape as CIaO.** `backend/src/integrations/catena/` with `catena-contract.ts` (pure building and reading of the contract's messages), `catena-provider.ts` (the calls) and a token module shared with CIaO. The token code of ADR 0018 moves to `backend/src/integrations/rsz/rsz-tokens.ts` and takes the scope as a parameter; behaviour for CIaO is unchanged. Tokens go through `oauth4webapi` with a signed client assertion; Flie signs nothing itself.
- **Two steps, reading first.**
  1. **Read.** An administrator presses **Fetch from Catena** on a project's chain. The server searches the declarations, contracts and subcontracting relationships in which the company is an actor, with their statuses and remarks. The browser shows them beside the chain typed in Flie, line by line: matches, differences and what is only on one side. The administrator chooses what to copy into Flie: declaration and contract references, dates, amounts and statuses. Nothing is overwritten without that choice. This step helps every company, including a subcontractor, which in Catena only reads.
  2. **Write.** Where the company is the contractor that declares, an administrator can press **Declare in Catena** on a contract of the chain. The browser builds a preview from what Flie holds (the parties' company numbers, amount, dates, place of work, activity codes chosen from the reference data) and shows what is missing; the server checks the same fields, sends one create, update or delete, and stores the reference Catena returns. A subcontracting relationship is added the same way. Only a person's explicit action sends anything; nothing is sent on a schedule or as a side effect.
- **Answers.** As for CIaO, an answer is read in three ways:
  - **Received:** a 201 with an id, stored on the chain line with the day and the member who sent it, and an audit event.
  - **Rejected:** a 4xx problem, with the last segment of its problem type and its issues. Nothing was created.
  - **Unknown:** a timeout (15 seconds), a network error, a 5xx, or an answer in another shape. **Never sent again.** Because Catena has no client reference, the line is marked *unknown* and the administrator is offered **Look it up**, which searches the company's declarations for the same parties, dates and amount and shows candidates; the administrator links the right one or confirms none exists before sending again. Flie never decides on its own that a create failed.
- **Remarks.** Remarks Catena returns are fetched with the read step and shown on their contract or relationship with their description; they are not judged by Flie.
- **What is stored.** Catena's ids for declarations, contracts and relationships, the copied facts the administrator chose, the last fetch moment and the remarks, on the chain's rows (one migration). Contact persons and coordinators that Catena returns are shown when fetched and **not stored**: they can be natural persons, and Flie does not need them.
- **Off unless fully configured.** The adapter exists only when `CATENA_ADAPTER=enabled`, `CATENA_ENVIRONMENT` (`simulation` or `production`), a client id, a key algorithm and the secret private key are all present. No file in the repository sets them. Without them the chain works as in ADR 0030, with the link to RSZ's own service. The local mock, where enabled, replaces it with canned answers.
- **Who.** Administrators only, as for the chain. Supervisors and workers see none of it.
- **Advice, never a block** ([D-935cac80-74d5-4432-a859-66e6421db681](../decisions-details.md#d-935cac80-74d5-4432-a859-66e6421db681)). A missing or unknown declaration stays a gap with a next action. Nothing stops planning, work or payment.
- **Tests.** Synthetic fixtures under `backend/test/fixtures/catena/`, shaped like the OpenAPI file and invented: no answer recorded from RSZ, and identifiers that fail their check digits on purpose. Tests inject `fetch`; every answer kind, the unknown path and the lookup are covered, and replays of the same send are refused.
- **Qualification by a company.** A short procedure in the company deployment guide: request RSZ access for a technical user with the Catena scope, set the simulation variables, run a script that fetches the reference data, creates one invented declaration with a contract and a relationship, reads it back, updates it, fetches its remarks and deletes it, and records the result in the evidence page. Until a company records such a run, the adapter is described everywhere as *not qualified*.

## Consequences

- **What a company's simulation run must show:**
  - which token endpoint applies: the OpenAPI file names `privateservices-int.socialsecurity.be`, while the REST developer guide for CIaO names production's endpoint for simulation too;
  - whether the CIaO technical user can carry the Catena scope or needs its own client;
  - the real error codes and problem types, and how search behaves on the company as actor;
  - whether a declaration migrated from the old service keeps its number and appears in search;
  - how a mandate (a social secretariat declaring for the company) is seen.
- **Contract changes before 1 April 2027:** `catena-contract.ts` is the one file to change; the version is checked against the recorded hash before each release.
- **Personal data:** none beyond ADR 0030; a self-employed party's company number and name were already there.
- **Not in this decision:** declarations for ready-mixed concrete deliveries, mandates, automatic or scheduled sending, and any production use before a company's qualification run.
- **Alternative considered:** no integration (the first wording of D-B), which leaves every company typing references twice and the chain drifting from RSZ's; and writing first, which would help only declaring contractors and carries the unknown-answer risk before reading has proven the contract.

## Amendment, 23 December 2026: the read step, built

Built locally as the second part of [BC33](../belgian-construction-plan.md#ticket-bc33), within the decision above; no migration. The published OpenAPI 1.2.0 and manual were fetched again on 23 December 2026 and have the recorded hashes. Nothing has run against RSZ and no company has qualified it.

- **What it does.** On a project's chain an administrator presses **Fetch from Catena**, chooses one of the declarations in which the company takes part, and sees it beside the chain: in both, with the differences in dates, amount and hirer; only in Catena; only in Flie; and in Flie without a company number. Companies are matched by Belgian company number, never by name. Where two lines carry the same number, the one with the same hirer goes first.
- **Taking over.** **Use this reference** opens the existing declaration form with the reference filled in. Catena gives no day of declaration, so a person types it. Dates and amounts are shown and not copied. The contract does not say whether an amount includes VAT, and the page says so.
- **Searches only.** `POST /declarations/search`, `/contracts/search` and `/subcontractingRelationships/search`. At most 50 declarations, and 200 contracts and 200 relationships of the chosen one; the page says when there are more.
- **Nothing is stored,** not even the fetch moment, so the migration in *What is stored* waits for a step that needs it. Contact persons, coordinators, addresses of companies and justifications are dropped in the adapter and never reach the browser.
- **Answers.** A search has no unknown outcome: it is read, refused (with the last part of RSZ's problem type), not answered, or not in the published form. In the last three cases Flie shows nothing of it.
- **Tokens.** The code moved to `backend/src/integrations/rsz/rsz-tokens.ts` as decided. It uses production's token endpoint, as the REST developer guide says for CIaO; the OpenAPI file names another, so the first simulation run must show which one applies.
- **Settings.** `CATENA_ADAPTER`, `CATENA_ENVIRONMENT`, `CATENA_CLIENT_ID`, `CATENA_KEY_ALGORITHM` and the secret `CATENA_PRIVATE_KEY`. Without all five the page shows nothing new. The local mock of the other RSZ services also answers for Catena, with invented data marked as such.

Not built: remarks, declaring in Catena and its unknown-answer lookup, storing Catena's ids, and the qualification script.

## Amendment, 24 December 2026: declaring a subcontractor, against a mock

[ADR 0187](0187-declaring-subcontractors-in-catena.md) builds the declaration of a subcontractor, its lookup after a lost answer and the qualification script. It declares only against the local mock. What was sent, Catena's id and the state are kept as that decision describes, not as *What is stored* above foresaw. Remarks and declaring the works themselves are still not built.
