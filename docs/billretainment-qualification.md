# Qualify the BillRetainment connection in RSZ's simulation

For a company that wants to test Flie's connection to RSZ's withholding service with its own access ([BC34](belgian-construction-plan.md#ticket-bc34), [ADR 0081](adr/0081-billretainment-consultation.md)). The project holds no credentials and has run none of this against RSZ. Until a company records a run, the adapter is *not qualified*.

## Before you start

1. Ask RSZ for access to the web service. RSZ gives it on request by e-mail, and lets a company use production only after RSZ has validated its tests in simulation ([RSZ's page](https://www.socialsecurity.be/site_nl/employer/applics/30bis/introduction/webservice.htm)).
2. Convert the certificate's private key to PKCS #8 PEM. Keep it outside the repository.
3. Take RSZ's document with test scenarios (version 2.1 of 13 March 2026) from the same page. It lists 27 test companies for the search, with the status each must have.
4. Check that the published contract still has the [recorded hash](belgium-sources.md#sources-added-on-3-december-2026). For another version, this run proves nothing: stop and have the adapter reviewed first.

## Run it

Run from the repository root, in a checkout of the release you use. Each command writes an evidence pack to `private-deployments/billretainment-qualification/`, which Git ignores.

1. **Without settings.** `npm run qualify:billretainment` makes no request and lists every case as *not run*.
2. **Token only.** Set `BILLRETAINMENT_CLIENT_ID`, `BILLRETAINMENT_KEY_ALGORITHM` (`RS256` or `ES384`) and `BILLRETAINMENT_PRIVATE_KEY_FILE` (the path of the key) in your shell, and run the same command.
3. **The test companies.** Copy rows of RSZ's list into a file under `private-deployments/`, in the form below, and run `npm run qualify:billretainment -- --input private-deployments/billretainment-test-data.json`.

```json
{
  "testDataFromRsz": true,
  "companies": [
    {
      "scenario": 1,
      "companyNumber": "<10 digits>",
      "socialPercentage": 35,
      "tax": "obligation"
    }
  ]
}
```

- `testDataFromRsz` is your statement that the numbers come from RSZ's test scenarios. **Never use a real company's number**, not even in simulation.
- `companyNumber` has ten digits. RSZ's list leaves out the leading zero; add it.
- `socialPercentage` is 0, 15, 35 or 50, and `tax` is `obligation`, `no-obligation` or `not-in-domain`, both from the same row.

The searches always go to `services-sim.socialsecurity.be`; the command has no setting for production. The access token comes from RSZ's production sign-in service, as for RSZ's other services. Each search is sent once, and a search creates nothing at RSZ.

## What is tested

| Case | What passes |
|---|---|
| `refused-invalid-token` | A search with an invalid token is refused; the problem code is recorded |
| `access-token` | A token is given |
| `scenario-…` | The social percentage and the tax status match the row in RSZ's list |
| `without-leading-zero` | A number without its leading zero gets a clear answer. The contract asks for ten digits and RSZ's list shows nine, so the pack records what the service does |
| `payment-preparations` | *Not run*: Flie does not use this operation ([why](adr/0081-billretainment-consultation.md#amendment-23-december-2026-the-services-debts-in-the-proposed-withholding)) |

RSZ's list gives RSZ and RSVZ apart, and the service adds them up. The run therefore compares the social percentage, and records the social status beside it.

## The evidence pack

The pack lists every case as passed, failed or *not run*, with the day, the Flie revision and the contract version. A test company appears only as its row in RSZ's list. Read the pack yourself before you share it.

A pack is not RSZ's validation. A person records that in the last part when RSZ gives it. To let the project record the run, open a pull request that adds the pack's table to the [evidence page](test-and-release-evidence.md), without your company's name.

To turn the connection off, remove `BILLRETAINMENT_ADAPTER` from the installation's settings and deploy. The office then consults RSZ's own page and records the check by hand, as before.
