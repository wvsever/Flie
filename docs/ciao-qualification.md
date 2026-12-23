# Qualify the CIaO connection in RSZ's simulation

For a registered company that wants to test Flie's CIaO adapter with its own access ([BC33](belgian-construction-plan.md#ticket-bc33), [BE3](implementation-plan.md#ticket-be3), [ADR 0018](adr/0018-ciao-adapter.md)). The project holds no credentials and has run none of this against RSZ. Until a company records a run, the adapter is *not qualified*.

## Before you start

1. Get access: follow [getting simulation access](belgium.md#getting-simulation-access-be3-checklist). Only a registered company can do this.
2. Ask RSZ the open [questions 1 to 4](questions-for-rsz.md#simulation-access-and-onboarding): whether your access works in simulation, and which test person and test declaration of works to use. **Never use a real worker**, not even in simulation.
3. Convert the certificate's private key to PKCS #8 PEM. Keep it outside the repository.
4. Check that the published contract is still OpenAPI 1.4.1 ([sources](belgium-sources.md#check-in-and-out-at-work-ciao-rest)). For another version, this run proves nothing: stop and have the adapter reviewed first.

## Run it

Run from the repository root, in a checkout of the release you use. Each command writes an evidence pack to `private-deployments/ciao-qualification/`, which Git ignores.

1. **Without settings.** `npm run qualify:ciao` makes no request and lists every case as *not run*.
2. **Read only.** Set `CIAO_CLIENT_ID`, `CIAO_KEY_ALGORITHM` (`RS256` or `ES384`) and `CIAO_PRIVATE_KEY_FILE` (the path of the key) in your shell, and run the same command. It gets a token and reads the lists of remarks, activities and channels. It creates nothing.
3. **Register the test person.** Save the test data RSZ gave you in a file under `private-deployments/`, in the form below, and run `npm run qualify:ciao -- --send --input private-deployments/ciao-test-data.json`. It sends at most five registrations to simulation, each once.
4. **Later remarks.** RSZ adds remarks on later days. On day 1, 7, 30 and 90, run `npm run qualify:ciao -- --follow-up <file>` with the follow-up file step 3 wrote. That file holds registration ids: keep it private.

```json
{
  "testDataFromRsz": true,
  "nationalNumber": "<11 digits>",
  "enterpriseNumber": "<10 digits>",
  "declarationReference": "<13 characters>",
  "latitude": 0,
  "longitude": 0,
  "address": { "postCode": "", "municipalityName": "", "streetName": "", "houseNumber": "" }
}
```

`testDataFromRsz` is your statement that RSZ gave you this data for testing; without it nothing is sent. Leave out `address` to skip that case.

The registrations always go to `services-sim.socialsecurity.be`; the command has no setting for production. The access token comes from RSZ's production sign-in service, as RSZ's manual requires for simulation too.

## What is tested

| Operation in the contract | Cases |
|---|---|
| Access token | A token is given; a call without a token and with an invalid one is refused |
| `GET /refData/remarks`, `/activities`, `/channels`, each also by code | The live codes are listed in the evidence, among them the activity codes for construction, which are not published |
| `POST /presenceRegistrations/registerInBulk` | An arrival and a departure are created; one 11 minutes old is refused; an address instead of coordinates |
| `GET /presenceRegistrations/{id}` | Validity and remark codes, the same day and on later days |
| `POST /presenceRegistrations/search` | A departure whose answer is thrown away is found by its reference and not sent again; an unknown reference is not found |
| Cancelling or correcting | *Not run*: the contract has no such operation |

If the first arrival gets no clear answer, the run stops and sends nothing more. Look the registration up in RSZ's own online service before you run it again.

## The evidence pack

The pack lists every case as passed, failed or *not run* with the reason, with the day, the Flie revision and the contract version. It holds codes and counts only: no person, company, declaration, registration id or token. Read it yourself before you share it.

A person fills in the last part: the badge reader with a worker's own action, the fallback shown to the crew, and who reviewed the result. To let the project record the run, open a pull request that adds the pack's table to the [evidence page](test-and-release-evidence.md), without your company's name.

A pack is not an approval by RSZ. Production needs the company's separate decision, taken by a person.

## When the connection fails

- **Workers register themselves** in RSZ's own CIaO service, through the site's official link or QR code. Flie shows that link on Today whether or not the adapter is on.
- **Nobody registers for someone else**, and nothing is registered afterwards: RSZ refuses a registration more than 10 minutes old, and a forgotten one cannot be corrected.
- **An unknown result is never sent again.** Flie looks it up; if it is not found, the worker uses RSZ's service.
- **To turn the adapter off,** remove `CIAO_ADAPTER` from the installation's settings and deploy. Hours in Flie keep working.
- **Keep a note** of when RSZ's service or the connection was down: an outage must be verifiable ([procedures](belgium.md#what-the-regulation-says)).
