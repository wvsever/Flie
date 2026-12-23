# ADR 0018 — CIaO adapter

Status: proposed for ticket BE2, 30 November 2026, and accepted by the project owner on 5 December 2026. Register entry: [D-032031c5-a4cf-482f-a475-f20ff84d2984](../decisions-details.md#d-032031c5-a4cf-482f-a475-f20ff84d2984). Builds on [ADR 0017](0017-official-attendance-ports.md). Not exercised against RSZ: acceptance in simulation is BE3.

## Context

ADR 0017 gave official attendance a provider port, a resolver and a lifecycle, with only a mock behind them. CIaO, the Check In and Out at Work web service, applies to covered cleaning now and to covered construction from the configured start date. BE1 collected its published contract (OpenAPI 1.4.1, SHA-256 `513f2227…9d13`, user manual 1.4, release note 1.7; see [belgium-sources.md](../belgium-sources.md)) and showed that the client assertion can be signed in a Worker. This ADR records how the adapter is built, so that BE3 can exercise it in simulation without changing its shape.

## Decision

- **Where.** `backend/src/integrations/ciao/`: `ciao-contract.ts` (pure building and reading of the contract's messages), `ciao-tokens.ts` (access tokens) and `ciao-provider.ts` (the `OfficialAttendanceProvider`). The application decides applicability, authority and timing before calling it, as for the mock.
- **Sending.** One submission is one item of `POST /presenceRegistrations/registerInBulk`: `registrationDate` is the time the worker acted, `type` is `in` or `out`, `contractualRelationshipReference` is the site's declaration reference, and `customReference` is the submission id. The custom reference is what lets a lost answer be found again.
- **Reading the answer.** An answer is read in one of three ways:
  - **Received:** a `createdPresenceRegistration` with an id. The provider's registration id becomes the receipt reference. `validity` (pending, validated or failed) is not a refusal: a failed registration is stored with remarks.
  - **Rejected:** a `notCreatedPresenceRegistration`, with its `errorCode`s, or any 4xx problem, with the last segment of its problem type (for example `badRequest`). The manual says these created nothing. Values the provider echoes in a problem, which can include the national number, are never stored.
  - **Unknown:** a timeout (15 seconds), a network error, a 5xx, or an answer without a registration id or in any other shape. These are never sent again; the lifecycle of ADR 0017 applies.
- **Before anything is sent.** The send is refused, as *rejected*, when any of these fails, so nothing can have been registered:
  - the restricted context is missing;
  - an identifier has the wrong form (national number, enterprise number, declaration reference or post code);
  - the action is not `in` or `out`;
  - no access token can be had.
- **Lookup.** `POST /presenceRegistrations/search` with the national number, the custom reference and a period from the day before to the registration day, because the provider's day boundary is not documented. It returns *found* only for an item that carries this submission's custom reference and an id. Otherwise it returns *not found*, or *unavailable* on an error.
- **Tokens through an audited library.** The OAuth 2.0 client credentials grant with a signed JWT client assertion goes through `oauth4webapi` (already the sign-in library, ADR 0004), with `PrivateKeyJwt`. Flie signs nothing itself.
  - **Assertion:** its audience is set to the token endpoint, as the REST developer guide requires. Its lifetime is the library's 60 seconds.
  - **Key:** RSA (RS256) or EC P-384 (ES384), imported from a PKCS #8 PEM Worker secret.
  - **Token use:** tokens are kept in the Worker instance's memory and renewed only with less than a minute left. `scope` asks only for `registerInBulk`'s enterprise scope.
  - **Endpoint:** the token endpoint is always production's, also for simulation, as the manual says.
- **The restricted context.** A new port, `OfficialContextSource`, gives the adapter the worker's national number, the employer's enterprise or foreign VAT number, and the site's configured place of work (coordinates or a Belgian address, never the worker's position). `official_submissions` keeps none of them. Flie does not implement this mapping yet: its storage, encryption and access rules need their own decision.
- **Off unless fully configured.** `ciaoAdapter(env, runtime)` returns the adapter only when all of these are present:
  - `CIAO_ADAPTER=enabled`;
  - `CIAO_ENVIRONMENT` set to `simulation` or `production`;
  - `CIAO_CLIENT_ID`;
  - `CIAO_KEY_ALGORITHM`;
  - the secret `CIAO_PRIVATE_KEY`;
  - a restricted mapping.

  Since ADR 0019 the Worker passes the restricted mapping whenever `OFFICIAL_ID_KEY` is set, so the adapter's own settings are what keep it off. No file in the repository sets any of these. The local mock, where enabled, replaces every real adapter.
- **Tests.** Synthetic fixtures under `backend/test/fixtures/ciao/` are shaped like the contract and invented: none was recorded from RSZ, and the identifiers fail their check digits on purpose. The tests inject `fetch`, and `jose` verifies the client assertion independently.

## Consequences

- **Already seen:** on 30 November 2026 the simulation host answered unauthenticated calls with the Belgif problems `noAccessToken` and `invalidAccessToken`, which the adapter reads as refusals. Both the local Workers runtime and curl accepted the TLS chain.
- **What BE3 must show** in an authorised simulation with a registered company:
  - that the token endpoint accepts the assertion as built, including the `client_id` form field the library adds;
  - which `activity` codes apply to construction and concrete;
  - whether an address without coordinates raises remark `CIAO_25`;
  - the real error codes, and that the search finds a registration by custom reference.
- **Not built:**
  - the restricted mapping of national numbers and employer numbers;
  - fetching remarks later (D+1 to D+90);
  - the CIAW adapter;
  - any production use.
- **The 2.0.0 contract** the manual mentions is not published. If it changes fields before 1 April 2027, `ciao-contract.ts` is the one file to change.

## Amendment: a qualification run a company can repeat (23 December 2026)

Status: proposed for ticket [BC33](../belgian-construction-plan.md#ticket-bc33); built and tested with invented answers only. The adapter's behaviour is unchanged.

- **One command, `npm run qualify:ciao`,** runs each operation of the contract in simulation and writes a redacted evidence pack, with *not run* and the reason for every case that did not run. The [runbook](../ciao-qualification.md) says how.
- **It cannot register in production.** The address is fixed in the code. Reading is the default; sending needs `--send` and a file in which the operator states that RSZ gave the test data.
- **Nothing is sent twice.** An unknown first arrival stops the run. The lost-answer case throws an answer away and must find the registration by its custom reference.
- **It uses the adapter's own code** for tokens, building a registration and reading answers, so a pass says something about the adapter. It does not go through the database, the lifecycle of ADR 0017 or a badge reader; a person shows those separately.
- **The pack holds codes and counts only.** Registration ids go to a separate private file, for reading remarks on later days.
