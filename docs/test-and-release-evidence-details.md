# Release evidence details

[Back to the release evidence index](test-and-release-evidence.md)

Status: planning. This page defines what a reviewer should be able to reproduce for a given commit.

For each run record date, commit or tag, environment type, scenario, command, expected outcome, actual result, pass/fail/blocked and reviewer. A blocked check retains its reason and affected release scope. Keep deployment identifiers, access tokens and sensitive incident evidence private.

<a id="ev01"></a>

## EV-41b8f7cb-dff3-413e-a2d6-f4b6822d9aa8

**Scaffold and CI**

**Gate** — A1/A2

**Required evidence** — Clean checkout, exact commands, lockfile versions and passing Angular and backend unit counts. CI fails if either suite fails or contains zero tests. Include local D1/R2 smoke results.

**Owner** — Engineering

<a id="ev02"></a>

## EV-449ea9d1-658a-4d35-9621-c6fdee141de0

**Internal field pilot**

**Gate** — Internal field pilot

**Required evidence** — Mobile browser and physical-device results for an offline start with no site, reconnect after lost receipt, supervisor approval and export. Compare totals against a synthetic fixture.

**Owner** — Field QA

<a id="ev03"></a>

## EV-a5154902-6664-4408-8248-f07f9e2c24bd

**Security and privacy**

**Gate** — Security and privacy

**Required evidence** — Synthetic cross-tenant denial tests for API, file, dashboard and export; revoked membership replay; log redaction; private backup restore. Follow the controls in SECURITY.md.

**Owner** — Security reviewer

<a id="ev04"></a>

## EV-2fba9480-d07a-42c3-a559-c39434a5c246

**Company installation**

**Gate** — Company installation

**Required evidence** — Fresh staging installation and retry after partial failure. Record resource estimate, version, migration, recovery time, verification results and rollback compatibility.

**Owner** — Operator

<a id="ev05"></a>

## EV-14c0067c-539c-4d20-a93d-d4c3b4ee61ce

**Belgian activation**

**Gate** — Belgian activation

**Required evidence** — Versioned contract, authorised simulation result per enabled operation, handling of rejection and unknown outcome, fallback rehearsal and deployment owner approval.

**Owner** — Integration maintainer and operator
