# Release evidence details

[Back to the release evidence index](test-and-release-evidence.md)

Status: planning. This page defines what a reviewer should be able to reproduce for a given commit.

For each run record date, commit or tag, environment type, scenario, command, expected outcome, actual result, pass/fail/blocked and reviewer. A blocked check retains its reason and affected release scope. Keep deployment identifiers, access tokens and sensitive incident evidence private.

## EV01

**Scaffold and CI**

**Gate** — A1/A2

**Required evidence** — Clean checkout, exact commands, lockfile versions and passing Angular and backend unit counts. CI fails if either suite fails or contains zero tests. Include local D1/R2 smoke results.

**Owner** — Engineering

## EV02

**Internal field pilot**

**Gate** — Internal field pilot

**Required evidence** — Mobile browser and physical-device results for an offline start with no site, reconnect after lost receipt, supervisor approval and export. Compare totals against a synthetic fixture.

**Owner** — Field QA

## EV03

**Security and privacy**

**Gate** — Security and privacy

**Required evidence** — Synthetic cross-tenant denial tests for API, file, dashboard and export; revoked membership replay; log redaction; private backup restore. Follow the controls in SECURITY.md.

**Owner** — Security reviewer

## EV04

**Company installation**

**Gate** — Company installation

**Required evidence** — Fresh staging installation and retry after partial failure. Record resource estimate, version, migration, recovery time, verification results and rollback compatibility.

**Owner** — Operator

## EV05

**Belgian activation**

**Gate** — Belgian activation

**Required evidence** — Versioned contract, authorised simulation result per enabled operation, handling of rejection and unknown outcome, fallback rehearsal and deployment owner approval.

**Owner** — Integration maintainer and operator
