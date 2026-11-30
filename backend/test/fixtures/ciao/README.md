# Synthetic CIaO fixtures

Invented answers shaped like the published CIaO presenceRegistration OpenAPI 1.4.1 (see
`docs/belgium-sources.md`), for the adapter's tests (ADR 0018). None was recorded from RSZ, except the two
`sim-*.json` files below. Identifiers are invented and
fail their check digits on purpose: national number `12345678901`, enterprise number
`0123456700`, declaration reference `1Y1SYNTHETXC0`. Error codes are the examples the user
manual 1.4 gives; the full list is not published. Problem types follow the Belgif REST guide.

## Recorded from the simulation service

`sim-no-access-token.json` and `sim-invalid-access-token.json` are the answers of the CIaO
simulation service (`services-sim.socialsecurity.be`) to `GET /refData/channels` without a
token and with the bearer token `not-a-token`, recorded on 30 November 2026 with the trace id
redacted. No credential, company, person or registration was sent; these show only that the
service is reachable and how it refuses an unauthenticated call (EV-14c0067c in the evidence
page).
