# Test and release evidence

Status: planning. This page defines what a reviewer should be able to reproduce for a given commit.

| Gate | Required evidence | Owner |
|---|---|---|
| A1/A2 | Clean checkout, exact commands, lockfile versions and passing Angular and backend unit counts. CI fails if either suite fails or contains zero tests. Include local D1/R2 smoke results. | Engineering |
| Internal field pilot | Mobile browser and physical-device results for an offline start with no site, reconnect after lost receipt, supervisor approval and export. Compare totals against a synthetic fixture. | Field QA |
| Security and privacy | Synthetic cross-tenant denial tests for API, file, dashboard and export; revoked membership replay; log redaction; private backup restore. Follow the controls in SECURITY.md. | Security reviewer |
| Company installation | Fresh staging installation and retry after partial failure. Record resource estimate, version, migration, recovery time, verification results and rollback compatibility. | Operator |
| Belgian activation | Versioned contract, authorised simulation result per enabled operation, handling of rejection and unknown outcome, fallback rehearsal and deployment owner approval. | Integration maintainer and operator |

For each run record date, commit or tag, environment type, scenario, command, expected outcome, actual result, pass/fail/blocked and reviewer. A blocked check retains its reason and affected release scope. Keep deployment identifiers, access tokens and sensitive incident evidence private.
