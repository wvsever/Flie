# Security details

[Back to the security index](../SECURITY.md)

These controls and response procedures apply to Flie deployments.

<a id="sec01"></a>

## SEC-bc263137-b6dd-4bda-b5d3-67bd8bfbd6e3

**Reporting vulnerabilities**

Use GitHub's private vulnerability reporting for this repository if enabled. Otherwise request a private reporting channel without disclosing exploit details publicly. Do not include real employee records or credentials in reports. Maintainers should enable private reporting before release. Supported-version policy will be published at first release.

<a id="sec02"></a>

## SEC-fdcf459b-fb82-47ec-97c1-07fe650b11fa

**Threat model**

Protect employee identities, location/work patterns, timesheets, photos, tenant boundaries, government credentials and audit evidence. Consider lost devices, compromised accounts, malicious uploads, cross-tenant IDOR, replay/duplicate events, insider access and compromised deployment pipelines.

<a id="sec03"></a>

## SEC-c221d54e-74e3-420c-9803-f6f2eb6e9b2d

**Required controls**

- Authenticated server-side RBAC and tenant scoping for all data and files. Deny by default. Test cross-tenant reads, writes and presigned URL issuance.
- HTTPS, strict origin/CORS and CSP, CSRF protection where needed, secure cookie/session lifecycle, rate limits and dependency/secret scanning. No sensitive payloads in logs, traces or client error messages.
- Keep government keys/certificates only in restricted server-side secret storage, scoped per deployment or tenant as applicable; rotate and revoke. Never store real secrets in git, browser, fixtures or CI output.
- Private object storage; validate file size and format, avoid active formats such as SVG/HTML for user photos, prevent path traversal, and use safe download headers. Use quarantine or additional scanning for arbitrary documents before supporting them.
- Immutable business-event history with auditable corrections and access-controlled logs; no claim of tamper-proofness without a validated mechanism.
- Explicit privacy notice, role-based access, retention/deletion/export policy and least-privilege support access. Minimise identifiers; do not collect national numbers unless required and lawfully justified. No continuous GPS; no hidden tracking.
- Review controller/processor roles, lawful bases, employment rules, applicable retention, DPA/subprocessors and international transfers; EU storage restrictions do not guarantee EU processing. Employee consent is not assumed sufficient in employment settings. Evaluate DPIA requirements. Never claim automatic GDPR compliance.
- Local device drafts need bounded retention, account isolation and secure logout; browser storage is not a secure vault. Do not cache government identifiers or secrets offline.
- Backups require access controls, independent restore testing, RPO/RTO targets, documented deletion lifecycle and incident recovery. Free quotas and service outages are operational risks.

<a id="sec04"></a>

## SEC-1a43a5c8-b56d-4ab5-a63d-5e71326b186e

**Production gate**

Human approval of authentication, threat model, tenant-isolation testing, backup restoration, privacy documents, data processing agreements, residency requirements, monitoring and operational fallback. Enable statutory integrations only after official simulation and credentials verification. Security or legal blockers must remain explicit, not hidden behind a feature-complete status.

<a id="sec05"></a>

## SEC-de44c5bf-ded1-4b80-8a38-71b25138c851

**Responding to a suspected incident**

Report through the private channel above. The maintainer and affected operator identify the affected versions and deployments, restrict the affected capability and preserve access-controlled evidence. Rotate exposed credentials where relevant. Verify containment with synthetic tests, assess notification obligations with the responsible operator, and publish a sanitised advisory and fixed version when appropriate. Record public release evidence in the [test and release guide](test-and-release-evidence.md).
