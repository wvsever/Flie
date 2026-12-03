# Open question details

[Back to the open question index](open-questions.md)

These are unresolved implementation choices. The role in each row gathers evidence. The milestone identifies when an answer is needed, so unrelated work can proceed.

To close a question, add the answer, date and decision or PR reference. Keep customer-specific choices in the operator’s private handover.

## Q-874d7556-ac29-41df-8a50-91cd9e28359c

**Identity provider selection**

**Question** — Which identity provider supports affordable invitations, recovery and administrator MFA?

**Responsible role / milestone** — Identity maintainer · A3 before I1

**Evidence that closes it** — Compare total cost and exercise invite, revoke and recovery with synthetic users. Record selection in D-series register.

**Progress** — 29 November 2026: I1 implemented provider-neutral OIDC ([ADR 0004](adr/0004-provider-neutral-sign-in.md)), so any provider with the code flow and PKCE can be configured. Invitations, revocation and deactivation are Flie's own and tested with synthetic users and a synthetic provider. The provider choice, its cost and administrator MFA remain open.

**Answer** — Closed 29 November 2026 by [D-9fb522ab-7439-4297-8243-1b23577ea5ed](decisions-details.md#d-9fb522ab-7439-4297-8243-1b23577ea5ed). The project selects no provider. Each company chooses and pays for its own, using the requirements in the [sign-in configuration](deployment.md#sign-in-configuration).

## Q-c8e50c16-cc9c-4cab-9d8a-d001f12231c0

**Free-tier workload and retention**

**Question** — Which crew size, photo retention and backup policy fit the €0 profile?

**Responsible role / milestone** — Deployment maintainer · A3 and REL1

**Evidence that closes it** — Publish a workload model and staging measurements for storage, operations and Worker CPU, including other account usage.

**Answer** — Closed 29 November 2026 by [D-617450fd-c57e-4347-8a6c-b8f609c3e3a5](decisions-details.md#d-617450fd-c57e-4347-8a6c-b8f609c3e3a5). Each company decides its crew size, photo retention and backup policy for its own account. The project publishes measurements under A3 and promises no €0 profile.

## Q-7fad07ed-5906-41c7-b36f-084d1cbc1649

**Offline access and draft recovery**

**Question** — How long can a signed-in worker use cached data offline, and how are drafts recovered after session expiry?

**Responsible role / milestone** — Identity and offline maintainers · I1/T2

**Evidence that closes it** — Agree device retention and grace period; demonstrate same-user recovery, revocation on replay and shared-device isolation.

**Progress** — 29 November 2026: sessions last 14 days as a provisional value in `backend/src/domain/lifetimes.ts`. Revocation on replay is tested: a deactivated member's existing cookie is refused on the next request. Offline, the app opens but cannot confirm the session, so it shows the sign-in page with an offline notice. An offline grace period is still undecided.

**Progress** — 29 November 2026: T2 implements a proposal ([ADR 0007](adr/0007-offline-outbox.md)). The last confirmed member is remembered for 14 days, so the app opens offline. Unsent actions are kept per account, with a warning at sign-out, and sent when the same member signs in again. Another member on the device never sees them. Browser tests cover airplane mode, a restart, a lost response and switching account. The owner still needs to agree the grace period and the sign-out behaviour.

**Answer** — Closed 29 November 2026. The project owner accepted the 14-day offline grace and keeping unsent actions after sign-out for the same account ([D-f9fa68e0-04ff-4c1b-a475-729dc04eff40](decisions-details.md#d-f9fa68e0-04ff-4c1b-a475-729dc04eff40)).

## Q-a3193671-d875-40d7-b64e-74d1e3040143

**Belgian adapter onboarding**

**Question** — Which credentials, mandates and simulation operations are available for each Belgian adapter and activity?

**Responsible role / milestone** — Belgian integration maintainer · BE1/BE3

**Evidence that closes it** — Versioned authority references, permitted simulation identities and redacted operation results. Track unresolved operations separately.

**Progress** — 29 November 2026: desk review recorded in [belgium.md](belgium.md). Both adapters are in scope ([D-c6725738-dbf8-4fc3-b344-2e4d1ae609ec](decisions-details.md#d-c6725738-dbf8-4fc3-b344-2e4d1ae609ec)). CIAW access needs a GlobalSign certificate and a technical user. CIaO access needs the company's main access manager, a REST channel with a certificate in Chaman and OAuth client credentials. Each registration needs the worker's national register number, or a Limosa number under CIAW, and the declaration reference. Still open: the CIAW specification and whether its SOAP security fits a Worker, the current CIaO contract version, the place-of-work rule for a fixed reader, simulation identities and whether a company-operated installation needs anything beyond its own certificate.

**Progress** — 30 November 2026 (BE1): the public contracts are listed in the [source manifest](belgium-sources.md) and summarised in [belgium.md](belgium.md).

Now known from public documents:

- **CIaO:** the contract is OpenAPI 1.4.1 with the 10-minute rule of release 1.7. Each company registers on the portal, appoints a main access manager, and creates a REST web service account in Chaman with the "Check In And Out @ Work" authorisation and its own certificate. The certificate may be self-signed (RSA 2048 to 4096 or EC P-384/P-521). Chaman issues a `self_service_expeditor_X` client ID, used in a signed JWT client assertion. A company's own certificate both registers and reads, so a company-operated installation needs nothing beyond its own account and certificate. A fixed reader may send the site's configured coordinates or address.
- **CIAW:** the contract is PresenceRegistration v1.11. The access manager registers a technical user and uploads a GlobalSign "Personal Class 3 pro" certificate in Chaman, which issues an expeditor number. Calls use an STS-issued SAML 1.1 holder-of-key token, and requests are signed with RSA-SHA256. Both signing profiles run in a Worker locally.

Still needs portal access or a person:

- the CIaO activity codes and the live remark list (`/refData`, behind a token);
- the release 2.0.0 contract the manual mentions;
- whether an address-only CIaO registration raises remark `CIAO_25`;
- the CIAW "too late to cancel" boundary and its remark list;
- whether the CIAW endpoints accept the X.509 profile without the STS;
- whether the GlobalSign certificate's key is exportable;
- permitted simulation identities (INSZ, company and declaration numbers) for both services;
- the instrument behind 1 April 2027, since Justel refuses automated reading.

## Q-03a6f092-d9fd-4839-86f5-ff32343595e3

**Recovery time and recovery point**

**Question** — What recovery point and restore time can the operator meet for both records and attachments?

**Responsible role / milestone** — Release owner · REL1

**Evidence that closes it** — Operator accepts targets and a timed restore drill verifies consistency.

**Answer** — Closed 30 November 2026 by [D-1c4cdf61-6e39-49cd-8a88-5c7fd334fa9e](decisions-details.md#d-1c4cdf61-6e39-49cd-8a88-5c7fd334fa9e). Each company decides its own recovery point and restore time and times a restore of its own installation with the runbook. The project sets no targets.

## Q-601ecc56-8305-4b13-9de9-fe1332ca4bd8

**Shared-device pilot**

**Question** — Which shared-device method is simplest for a crew without personal phones?

**Responsible role / milestone** — Field pilot lead · C1/C2

**Evidence that closes it** — Observe a synthetic crew using foreman entry and shared-device identification, including offline corrections.

**Progress** — 30 November 2026: the legal part is answered in [belgium.md](belgium.md#crews-without-personal-phones-what-the-law-allows). For official registration the law allows a shared reader with a personal badge and the worker's own tap, and does not allow a foreman to register the crew or a shared phone on the government's online service. Foreman entry stays internal. Still open: which badge type (NFC or QR) and which screen flow a crew handles best, to be observed in the field, and the royal decree's technical conditions for a badge.

## Q-168d1eee-c3fe-4fb7-b61e-937ed725be24

**Worker sign-in without company email**

**Question** — How does a field worker with no company email address sign in, and what does that cost per user?

**Responsible role / milestone** — Identity maintainer · A3 before I1

**Evidence that closes it** — Compare email link, passkey, SMS and administrator-issued code against the candidate identity providers with synthetic users. Record the method and its recurring cost with the identity provider decision.

**Answer** — Closed 29 November 2026 by [D-9fb522ab-7439-4297-8243-1b23577ea5ed](decisions-details.md#d-9fb522ab-7439-4297-8243-1b23577ea5ed). The company decides through its identity provider how workers without a company email sign in. Flie invitations are links and need no email address.

## Q-c620047a-9565-4598-bd30-3c62db8b7715

**Default tenancy model**

**Question** — Is the default installation one company per database and bucket, or several companies sharing one? The architecture describes shared tenancy and the company deployment guide recommends one deployment per company.

**Responsible role / milestone** — Architecture maintainer · before I1

**Evidence that closes it** — Record the default in an ADR. Keep tenant-scoped keys and the cross-tenant tests either way, and state which isolation tests gate a shared installation.

**Answer** — Closed 29 November 2026 by [D-d0555bad-2a45-42ee-bc59-d490abe2aae3](decisions-details.md#d-d0555bad-2a45-42ee-bc59-d490abe2aae3). An installation serves one company in its own account, database and bucket. Multi-tenancy is dropped by [D-881450cd-dafb-48d8-93c5-4e113c36df12](decisions-details.md#d-881450cd-dafb-48d8-93c5-4e113c36df12), so tenant-scoped keys and cross-tenant tests are not built.

## Q-6fe46e79-9c9f-4dcb-86a3-ba13e4512df6

**Logo provenance and size**

**Question** — Can the project publish the current logo under its licence, and should the embedded generator metadata stay? The 1.1 MB PNG carries a C2PA manifest naming an AI image service.

**Responsible role / milestone** — Project owner · A1

**Evidence that closes it** — Owner confirms the right to publish and the licence statement. Replace the file with an optimised asset sized for the README and the app manifest.

**Progress** — 29 November 2026: the file is replaced by a cropped 720 × 289 px, 10 KB palette PNG. Re-encoding removed the embedded C2PA manifest, so this entry is now the record that the logo was generated with an AI image service. Square icons cut from the badge are `flie-icon-512.png` and `flie-icon-192.png` with transparent corners, and `flie-icon-maskable-512.png` with the mark inside the maskable safe zone. A1 moved them to `frontend/public/icons/` and wired them into the app manifest. The right to publish remains open.

**Answer** — Closed 29 November 2026. The project owner publishes the logo and icons as they are and sets no further requirement.

## Q-aa539a33-b63a-44f1-b236-c10c0d8795dd

**Belgian position at the 2027 transition**

**Question** — What does Flie offer a Belgian construction company on 1 April 2027 if the statutory adapters are not yet qualified?

**Responsible role / milestone** — Project owner and Belgian integration maintainer · BE1

**Evidence that closes it** — Start authority onboarding under BE1, or state in the README and release notes that Flie records internal hours only and name the official registration channel.

**Progress** — 29 November 2026: proposed answer in [belgium.md](belgium.md#position). Until an adapter passes BE3, Flie records internal hours only. A site can carry the official CIaO link, shown as **Register official attendance** on Today. The owner still needs to agree the link feature and the wording for the README and the app.

**Answer** — Closed 29 November 2026 by [D-bc8847cb-6945-48fe-90cf-5231e77fe3f3](decisions-details.md#d-bc8847cb-6945-48fe-90cf-5231e77fe3f3). Until an adapter passes BE3, Flie records internal hours only and offers the official CIaO link per worksite. The README states this. BE2 delivers the link and the wording in the app.

## Q-0401460b-cd36-4afa-9269-8e8ea33674de

**Charge exposure of the €0 profile**

**Question** — Can an installation use R2 with no payment method and a hard spending limit? If not, what residual charge can a €0 installation incur?

**Responsible role / milestone** — Deployment maintainer · A3

**Evidence that closes it** — Verify current Cloudflare billing terms and limit controls. State the residual exposure in the company deployment guide and enforce an application-side upload budget.

**Answer** — Closed 29 November 2026 by [D-617450fd-c57e-4347-8a6c-b8f609c3e3a5](decisions-details.md#d-617450fd-c57e-4347-8a6c-b8f609c3e3a5). Each company checks its cloud provider's current billing terms and limit controls with its agent and accepts its own charge exposure. The deployment guide requires that check before provisioning, and the application offers an upload budget.

## Q-58284772-1c24-441d-8336-c26728adadce

**Provisional limits chosen during implementation**

**Question** — Are these working values right for field crews, and who may change them per installation?

| Value | Current setting | Where it is set | Introduced by |
|---|---|---|---|
| Late recording window: how long after the fact a worker may record an action themselves | 7 days | `MAX_LATE_MS` in `backend/src/domain/time.ts` | T1, [ADR 0006](adr/0006-internal-time-events.md) |
| Device clock tolerance: how far a phone's clock may run ahead of the server | 5 minutes | `MAX_FUTURE_MS` in `backend/src/domain/time.ts` | T1 |
| Server session lifetime, also the offline grace period | 14 days | `SESSION_LIFETIME_MS` in `backend/src/domain/lifetimes.ts`, `OFFLINE_GRACE_MS` in `frontend/src/app/session/session.service.ts` | I1, T2 ([ADR 0007](adr/0007-offline-outbox.md)) |
| Invitation link lifetime | 7 days | `INVITATION_LIFETIME_MS` in `backend/src/domain/lifetimes.ts` | I1 |
| Sign-in attempt lifetime (OIDC state) | 10 minutes | `AUTH_FLOW_LIFETIME_MS` in `backend/src/domain/lifetimes.ts` | I1 |
| List sizes without pagination | 500 members or invitations; 1,000 sites, workers or assignments; 90 IDs per lookup | `backend/src/worker/adapters/` | I1, I2 |
| Unsent actions after sign-out | Kept on the device for the same account | `frontend/src/app/offline/outbox.ts` | T2 (proposed) |

**Responsible role / milestone** — Project owner with field pilot feedback · before REL1

**Evidence that closes it** — Agree each value from the field usability pilot and the privacy review. Decide which values an installation may configure. Record the result in the decision register, and move configurable values into company settings with tests.

**Answer** — Closed 29 November 2026 by [D-480db0dd-8f0e-442e-baf6-0cf47d09e391](decisions-details.md#d-480db0dd-8f0e-442e-baf6-0cf47d09e391). The project owner accepted every value in the table as the pilot default. None is configurable per installation yet. REL1 reviews the values against the field pilot and the privacy review and reopens a value only on evidence.

## Q-4fa17022-846c-4112-9c54-d8dc17ac81d1

**Catena legal transition and migration**

**Status** — Open. **Owner** — Belgian integration lead. **Resolution** — Identify binding instrument, precise transition date, legacy/new thresholds, identifiers, subcontracting semantics, simulation access, credentials/costs, and mapping to CIaO. Attach source versions and simulation evidence. No production activation before resolution.

## Q-2ffb14ef-fc73-495c-8462-aa9e766ff9c2

**Withholding and payroll rule qualification**

**Status** — Open. **Owner** — Compliance/payroll lead with accountant/social secretariat. **Resolution** — Validate combined caps/order, attestations, partial payments, joint liability, CBA effective dates and mobility rates, non-PC124 scope, tax/rounding and approved export examples.

## Q-2e38058d-46b4-4c66-8a65-cbe618dfcb2d

**Regional scope, permits and inspection evidence**

**Status** — Open. **Owner** — Product/compliance lead. **Resolution** — Validate each regional obligation, safety and inspection role, access, evidence, lawful retention, and applicable exclusions with specialists. Do not collect medical or identity documents without established need.

## Q-1e2239fa-9b6d-4828-ac8c-46e2c6a8b879

**Pilot demand and integration economics**

**Status** — Open. **Owner** — Product lead. **Resolution** — Obtain anonymised field feedback and measure effort; compare third-party fees, onboarding, authentication and support. Confirm owner priorities before expansion.

**Progress** — 30 November 2026: the owner confirmed the priority ([D-2d3bbb36-63b3-407e-b5c1-d575f04266e8](decisions-details.md#d-2d3bbb36-63b3-407e-b5c1-d575f04266e8)): Flie should cover as much of a Belgian construction company's work as it can. Still open: anonymised field feedback, measured effort and the comparison of third-party fees and onboarding, which decide the order of the tickets.

## Q-25cbe11b-9196-4fe0-9682-7219160e7f52

**Google and Microsoft demo registration and issuer compatibility**

**Question** — Can the deployed demo callback/domain be registered with both providers without paid services, and can the current adapter safely handle Microsoft personal and work/school accounts?

**Status** — Open; provider selection is accepted by [D-9b53b3a2-c4ac-4e06-9585-0b19631090b1](decisions-details.md#d-9b53b3a2-c4ac-4e06-9585-0b19631090b1). **Owner** — Identity/deployment maintainer. **Milestone** — Before DEMO-AUTH cutover.

**Evidence that closes it** — Confirm Google external app publishing, domain/consent and redirect requirements; Microsoft registration/account types, multitenant issuer and tenant validation from official guidance. Real staging success and rejection tests, free-tier eligibility, operator-owned registrations and Worker secrets. If the workers.dev hostname is unsuitable, document approved alternative before cutover. No anonymous fallback. Confirm minimal privacy notice and audit retention.

## Q-23f01140-0b5c-4d64-a89f-2533f2a81ee1

**Email-code sign-in for customers in production**

**Question** — Customers without a Google or Microsoft account sign in with a code by email from an OIDC provider ([ADR 0029](adr/0029-customer-access.md)). Can a company's provider send those codes to its customers in production within its free tier, or does it need its own mail service, and with what sending limits, deliverability and cost? Does the provider restrict sign-up by outside people?

**Status** — Open. **Owner** — Identity/deployment maintainer. **Milestone** — Before BC18's first slice is released.

**Evidence that closes it** — The provider's current terms and limits for its built-in email sender versus a custom mail provider, a staging run that sends a code to a synthetic customer address, and the recorded cost at an expected number of customers. The hosted demo's Auth0 set-up ([D-37b57347-eaf2-4818-bcbb-54f3466608a2](decisions-details.md#d-37b57347-eaf2-4818-bcbb-54f3466608a2)) shows the flow works, not that it suits production.

## Q-98da0e39-f7df-4816-8979-129e392d5f4f

**The agency's company number on an agency worker's official registrations**

**Question** — Flie records an agency worker's official attendance registration under the employer of the engagement in force that day, which is the agency ([ADR 0038](adr/0038-agency-workers.md)), as the [Belgium research](belgium.md) reads art. 31ter § 2 and 31octies and CIaO questions 25 and 26. Do CIaO and Checkinatwork accept the agency's company number for a worker at the user company's site with no field naming the user company, and does anything change when the agency worker is also posted from abroad?

**Status** — Open. **Owner** — Government integration maintainer. **Milestone** — Before an agency worker's registration is sent outside the mock (BE3).

**Evidence that closes it** — The current CIaO and Checkinatwork contracts for the employer field, and a simulation run that registers a synthetic agency worker under a synthetic agency number at a synthetic user company's site, with the response recorded.

## Q-b0111698-54a8-4b51-91eb-30d7aa7f7e0d

**Agency workers in the payroll file**

**Question** — The payroll week and the payroll file ([ADR 0023](adr/0023-payroll-mappings.md)) include every approved week, including those of workers whose employer is a temporary work agency, who are paid by the agency. Should the file leave out workers whose engagement that week is not with the own company, or mark them, and what do payroll offices expect?

**Status** — Open. **Owner** — Product lead. **Milestone** — Before BC15 is released.

**Evidence that closes it** — A payroll office's or pilot company's answer on whether agency workers' hours belong in their import, and the owner's decision recorded in the decisions register.

## Q-d19990ae-18a6-4a67-94b8-1743ee9b496e

**A subcontractor's own view of the snags assigned to its company**

**Question** — BC19's acceptance scenario says a subcontractor's supervisor sees only the snags assigned to their company. A Flie installation serves one company; its supervisors are that company's members, and a subcontractor's people are workers recorded under an employer, mostly without a login. Should a subcontractor's people get a view of their company's snags, and if so, through what: a member role tied to an employer, a read-only link per employer like the customer link of [ADR 0029](adr/0029-customer-access.md), or only the printed list? Tying a person to a company through their engagement would be wrong for temporary agency workers (BC15).

**Status** — Closed. **Owner** — Project owner. **Milestone** — Before BC19's second slice.

**Evidence that closes it** — Pilot companies' answer to how subcontractors receive and close snags today, and a decision recorded in an ADR that keeps one company per installation ([ADR 0002](adr/0002-single-company-installation.md)) and derives access from the authenticated person, never from a request body.

**Answer** — Closed 3 December 2026 by the project owner's choice, recorded as [D-e4a7700a-f366-4336-88dd-3e92f306e139](decisions-details.md#d-e4a7700a-f366-4336-88dd-3e92f306e139) and the [ADR 0037 amendment](adr/0037-snag-list.md#amendment-a-read-only-link-per-subcontractor-proposed-3-december-2026). There is no subcontractor role for now. BC19's second slice is a read-only link per subcontractor and site, made by an administrator, which shows that company's snags there and allows no action. A "subcontractor lead" role, tied explicitly to one employer by an administrator, is reconsidered only if pilots show that subcontractors must act in Flie across features (marking their snags fixed, BC4 references, BC13 deliveries), and then with its own ADR because it changes the access model. A person's company is never derived from their engagement, which would be wrong for temporary agency workers (BC15). Pilot evidence on how subcontractors close snags today is still welcome and would reopen this through that ADR.
