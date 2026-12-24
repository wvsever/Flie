# Security details

[Back to the security index](../SECURITY.md)

These controls and response procedures apply to Flie deployments.

## SEC-bc263137-b6dd-4bda-b5d3-67bd8bfbd6e3

**Reporting vulnerabilities**

Use GitHub's private vulnerability reporting for this repository if enabled. Otherwise request a private reporting channel without disclosing exploit details publicly. Do not include real employee records or credentials in reports. Maintainers should enable private reporting before release. Supported-version policy will be published at first release.

## SEC-fdcf459b-fb82-47ec-97c1-07fe650b11fa

**Threat model**

Protect employee identities, location/work patterns, timesheets, photos, access boundaries between workers and sites, government credentials and audit evidence. Consider lost devices, compromised accounts, malicious uploads, IDOR on other workers' and unassigned sites' records, replay/duplicate events, insider access and compromised deployment pipelines.

## SEC-c221d54e-74e3-420c-9803-f6f2eb6e9b2d

**Required controls**

- Authenticated server-side RBAC with assigned-site and own-record scoping for all data and files. Deny by default. Test unauthorised reads, writes and presigned URL issuance. One installation holds one company's data.
- HTTPS, strict origin/CORS and CSP, CSRF protection where needed, secure cookie/session lifecycle, rate limits and dependency/secret scanning. No sensitive payloads in logs, traces or client error messages.
- Keep government keys/certificates only in restricted server-side secret storage, scoped per deployment; rotate and revoke. Never store real secrets in git, browser, fixtures or CI output.
- Private object storage; validate file size and format, avoid active formats such as SVG/HTML for user photos, prevent path traversal, and use safe download headers. Use quarantine or additional scanning for arbitrary documents before supporting them.
- Immutable business-event history with auditable corrections and access-controlled logs; no claim of tamper-proofness without a validated mechanism.
- Explicit privacy notice, role-based access, retention/deletion/export policy and least-privilege support access. Minimise identifiers; do not collect national numbers unless required and lawfully justified. No continuous GPS; no hidden tracking.
- Review controller/processor roles, lawful bases, employment rules, applicable retention, DPA/subprocessors and international transfers; EU storage restrictions do not guarantee EU processing. Employee consent is not assumed sufficient in employment settings. Evaluate DPIA requirements. Never claim automatic GDPR compliance.
- Local device drafts need bounded retention, account isolation and secure logout; browser storage is not a secure vault. Do not cache government identifiers or secrets offline.
- Backups require access controls, independent restore testing, recovery targets that each company sets for itself, documented deletion lifecycle and incident recovery. Free quotas and service outages are operational risks.

**Progress** — 6 December 2026, third reading ([third reading](legal-analysis-2026-12-06.md#third-reading-texts-the-owner-saved), [REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd](regulations-details.md#reg-5a30188b-8bc3-42d2-917c-918d4c67b5fd)). The Belgian texts behind three controls above are now saved and read. An AI reading, not legal advice; no control changes.

- **Consent.** Using force, threats, gifts or promises to make a person agree to the processing of their data is an offence, with a fine of at most €160,000 as worded from 1 September 2026 (Act of 30 July 2018, art. 227, 3°). This supports the control above: Flie's design does not rely on a worker's consent, and a company should not press workers to give one.
- **National numbers.** The use a law expressly provides for needs no authorisation; other purposes are forbidden and punished (National Register Act of 8 August 1983, arts. 8 and 13). The number stays sealed and is used for the official registration only ([D-8733233b-d639-40c4-bf70-1748586c6856](decisions-details.md#d-8733233b-d639-40c4-bf70-1748586c6856)).
- **Impact assessment and access.** The Belgian list of processing that needs an impact assessment does not name Flie's processing; the company still screens and records its reasons. A company that holds health or criminal data keeps a list of who has access (Act of 30 July 2018, arts. 9 and 10, § 2). Both are in the [privacy inventory](privacy-inventory.md#what-a-record-of-processing-also-needs).

## SEC-1a43a5c8-b56d-4ab5-a63d-5e71326b186e

**Production gate**

Human approval of authentication, threat model, access-control testing, backup restoration, privacy documents, data processing agreements, residency requirements, monitoring and operational fallback. Enable statutory integrations only after official simulation and credentials verification. Security or legal blockers must remain explicit, not hidden behind a feature-complete status.

**Progress** — 30 November 2026, local only:

- the privacy export and the [personal data inventory](privacy-inventory.md);
- retention of sessions, invitations and time records ([ADR 0012](adr/0012-record-retention.md));
- erasure of one person by a neutral label, refused while obligations remain ([ADR 0013](adr/0013-erasure.md));
- retention of plans, accepted work orders and audit events, each unset by default;
- rate limits: sign-in steps per client address and changes per member, refused with 429 before anything changes ([ADR 0015](adr/0015-rate-limits.md)).

Human review of the privacy documents is still needed.

## SEC-de44c5bf-ded1-4b80-8a38-71b25138c851

**Responding to a suspected incident**

Report through the private channel above. The maintainers identify the affected versions, verify the fix with synthetic tests and publish a sanitised advisory and fixed version when appropriate. The maintainers have no access to any company installation. Each company, as operator of its own deployment, restricts the affected capability, preserves access-controlled evidence, rotates exposed credentials, upgrades and assesses its own notification obligations. Record public release evidence in the [test and release guide](test-and-release-evidence.md).

**Personal data breaches** — added 6 December 2026 from the saved GDPR text (`gdpr-2016-679`); an AI reading, not legal advice ([reading](legal-analysis-2026-12-06.md)). The company is the controller of its installation, so these duties are the company's, not the maintainers':

- **The supervisory authority, within 72 hours.** The company notifies a personal data breach to the supervisory authority without undue delay and, where feasible, at the latest 72 hours after it became aware of it, unless the breach is unlikely to result in a risk to people's rights and freedoms; a later notice gives the reasons for the delay (art. 33(1)). In Belgium that authority is the [Data Protection Authority](https://www.dataprotectionauthority.be/).
- **The people concerned.** Where the breach is likely to result in a high risk to them, the company tells them without undue delay (art. 34(1)). This is not required where the data was made unintelligible to anyone not authorised to read it, for example by encryption (art. 34(3)(a)). Flie seals national numbers at rest ([SEC-a812b1a4-1f0e-47cd-86ba-7949090b05a3](#sec-a812b1a4-1f0e-47cd-86ba-7949090b05a3)); and, since [ADR 0153](adr/0153-encrypted-personal-records.md), the facts in lists built under that decision; names, working times and photos are not sealed in that way.
- **Processors.** The hosting provider and the company's other processors tell the company of a breach without undue delay (art. 33(2)); the company's contracts with them should say how ([deployment guide](company-deployment.md#privacy-before-real-data)).
- **A breach log.** The company documents every breach, with its facts, effects and the remedial action, whether or not it was notified (art. 33(5)). Flie's audit trail helps establish what happened; it is not that log.

Decide before going live who assesses a suspected breach and who sends the notice, so the 72 hours are not spent finding out.

## SEC-733f82bd-1c42-4f7c-8a0c-c7d0aaf9ae23

**Reviewed changes only on main**

A collaborator account can be compromised or misused to slip malicious code into `main`, and from there into every company's installation. Collaborators cannot push directly to `main`. Their changes arrive as pull requests that a code owner approves after the last push and that pass CI. Administrators bypass the rules and can push directly, so the Admin role is limited to the owner. Release tags are reserved for administrators, and deployment environments accept only `main`. The rules are committed under `.github/rulesets` and take effect only once the owner imports them; setup and verification are in [repository protection](repository-protection.md). Status: active on the public repository since 2026-11-29. Both rulesets show as Active, both deployment environments require the owner's review and accept only `main`, and secret scanning with push protection is on.

### Planned Belgian compliance evidence

BC1–BC10 introduce additional risks, not implemented controls. Before any new store or adapter: update the privacy inventory, threat model and retention/export/erasure tests. Treat statutory identifiers and documents as restricted, keep credentials and authoritative mutations server-side, isolate worker/foreman/office roles, and log only minimal correlation metadata. Require purpose/recipient and site scope on inspection exports. Do not keep full national identifiers in general logs, photos or browser caches. Audit reviewer, rule version, source and authority response; no assumed clearance after timeout. Use synthetic fixtures and separately approved simulations.

## SEC-a812b1a4-1f0e-47cd-86ba-7949090b05a3

**National numbers sealed at rest**

A worker's national number, which an official attendance registration needs, is stored only in `worker_official_ids`, apart from every other record ([ADR 0019](adr/0019-official-identifiers.md)). It is protected in these ways:

- **Encryption:** it is encrypted with AES-256-GCM under the Worker secret `OFFICIAL_ID_KEY`, with a fresh IV per value and the worker's id as additional authenticated data.
- **Who writes it:** administrators only.
- **Who reads it back:** nobody through the API; only its last four digits are shown.
- **Where it never appears:** logs, audit metadata and exports, where a person's own export shows only the last four digits.
- **Decryption:** only the official attendance adapter decrypts it, when it sends.

Losing the key makes the stored numbers unreadable; they are then entered again. Generate the key with `openssl rand -base64 32` and store it as a secret, never in a file.

**Other sealed records** use a key derived from the same secret ([ADR 0153](adr/0153-encrypted-personal-records.md)): the facts about flexi-jobs, student contracts and written requests. Unlike a national number, an administrator reads them back in the application. Losing the secret loses them too; they can still be deleted.

## SEC-44e6e12d-8104-4318-af17-f49e25e54e70

**Authenticated demonstration identity and persona boundary (implemented locally, not deployed)**

A real OIDC reviewer is not a company member; the active synthetic persona is the effective business actor. Server validates persona and derives current role/site scope. Maintain independent reviewer sessions, secure cookies, short expiry, same-origin checks, version/rotation on switch, and no business access before persona selection. Reject stale or cross-persona offline requests. Restrict audit with reviewer correlation and effective persona to operator-only access; never expose reviewer records, claims or tokens in shared business exports, logs or UI. Minimize identity data and retention; invalidate sessions during reset/refresh. Explicit demo-only deployment, no production persona endpoints or invitation bypass, no anonymous fallback, no live government calls, uploads, invitations or real side effects. Test invalid provider configuration and issuers/tenants, provider mix-up, forged roles, inactive personas, concurrent tabs, logout/reset and production regressions. [ADR](adr/0016-public-demo-mode.md#amendment-authenticated-shared-demo-approved-30-november-2026).

Implemented locally ([details](adr/0016-public-demo-mode.md#implementation-30-november-2026)): the mode is honoured only by the demo entry, and a copied flag fails closed without resetting data; reviewers are stored as a hash of issuer and subject in tables kept out of the company audit log, snapshots and exports; persona choice reads the role from D1 and raises a version that every request must name, so stale tabs get 409 `persona-changed`; changes are rate-limited per reviewer. Microsoft multi-tenant tokens are held to their own tenant's issuer (template plus a UUID `tid`), without relaxing the audience, expiry, nonce or exact-template checks; real-provider tests remain.
