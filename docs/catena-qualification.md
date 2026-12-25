# Qualify the Catena connection in RSZ's simulation

For a company that wants to test Flie's Catena adapter with its own access ([BC33](belgian-construction-plan.md#ticket-bc33), [ADR 0187](adr/0187-declaring-subcontractors-in-catena.md)). The project holds no credentials and has run none of this against RSZ. Until a company records a run, the adapter is *not qualified*.

## Before you start

1. Get access for a technical user with the Catena scope: follow [getting simulation access](belgium.md#getting-simulation-access-be3-checklist). Whether your CIaO client can carry that scope is unknown.
2. Ask RSZ which companies and place of work you may use in simulation. **Never use a real customer, site or subcontractor**, not even in simulation.
3. Convert the certificate's private key to PKCS #8 PEM. Keep it outside the repository.
4. Check that the published contract is still OpenAPI 1.2.0 with the [recorded hash](belgium-sources.md). For another version, this run proves nothing: stop and have the adapter reviewed first.

## Run it

Run from the repository root, in a checkout of the release you use. Each command writes an evidence pack to `private-deployments/catena-qualification/`, which Git ignores.

1. **Without settings.** `npm run qualify:catena` makes no request and lists every case as *not run*.
2. **RSZ's lists.** Set `CATENA_CLIENT_ID`, `CATENA_KEY_ALGORITHM` (`RS256` or `ES384`) and `CATENA_PRIVATE_KEY_FILE` (the path of the key) in your shell, and run the same command.
3. **Your declarations.** Write the test data in a file under `private-deployments/`, in the form below, and run `npm run qualify:catena -- --input private-deployments/catena-test-data.json`. This only searches.
4. **Declare.** Add `--send`: `npm run qualify:catena -- --send --input private-deployments/catena-test-data.json`. This creates a declaration in simulation, adds a subcontractor to it and deletes both.

```json
{
  "testDataFromRsz": true,
  "companyNumber": "<your 10 digits>",
  "declaration": { "declaration": {}, "contract": {} },
  "subcontractor": {
    "companyNumber": "<10 digits>",
    "startsOn": "2027-01-11",
    "endsOn": "2027-01-15",
    "activities": ["<code from RSZ's list>"],
    "risks": []
  }
}
```

- `testDataFromRsz` is your statement that RSZ allows these data for testing.
- `declaration` is RSZ's own `DeclarationCreation`. Write it from the published contract, with your company as the contractor. Flie passes it on as it is and fills in nothing.
- `endsOn` can be `null` only for works without an end.

Every request goes to RSZ's simulation address; the command has no setting for production. The access token comes from RSZ's production sign-in service, as for RSZ's other services. RSZ's contract names another address for simulation, so a run that gets no token is a finding to report.

## What is tested

| Case | What passes |
|---|---|
| `refused-invalid-token` | A request with an invalid token is refused; the problem code is recorded |
| `access-token` | A token for the Catena scope is given |
| `reference-lists` | RSZ's activities and risks are read, and hold the codes in your test data |
| `own-declarations` | Your company's declarations are read |
| `create-declaration` | Your test declaration is created, with its contract and ids |
| `declare-subcontractor` | The subcontractor is declared and has an id |
| `read-back` | It is found once, by contract, hirer and company |
| `remarks` | RSZ's remarks are read; how many is recorded |
| `delete-subcontractor` | It is deleted and not found any more |
| `lost-answer` | One whose answer is thrown away is found, not sent again |
| `refused-dates` | An end before the start is refused |
| `delete-declaration` | The test declaration is deleted, whatever failed before |
| `update` | *Not run*: Flie does not use these operations |

If `create-declaration` got no readable answer, or `delete-declaration` failed, look for the test declaration in simulation and delete it there yourself.

## The evidence pack

The pack lists every case as passed, failed or *not run*, with the day, the Flie revision and the contract version. It holds no company, reference, address or token. Read it yourself before you share it.

A pack is not RSZ's approval, and it does not switch declaring on: in this version Flie declares only against its local mock. To let the project record the run, open a pull request that adds the pack's table to the [evidence page](test-and-release-evidence.md), without your company's name.

Until declaring from Flie is allowed, use RSZ's own Catena page and record the declaration by hand in the project's chain.
