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
- permitted simulation identities (INSZ, company and declaration numbers) for both services;
- what RSZ expects of construction companies between 1 January 2027, when the royal decree of 16 September 2026 brings articles 124 to 131 into force, and 1 April 2027, when RSZ says CIaO for construction starts.

**Progress** — 3 December 2026 ([analysis](open-questions-analysis-2026-12-03.md#belgian-adapter-onboarding)): the instrument behind 1 April 2027 is still unknown. Justel still answers a plain download with a CAPTCHA, which was not bypassed; a fetch tool that returns a model's reading of the page reached it, so a person must confirm the wording. That reading gives articles 129 and 131 of the Programme Act of 30 May 2026 (Gazette of 1 June 2026) as "op de door de Koning te bepalen datum en uiterlijk op 1 januari 2027", and the consolidated Welfare Act marks the changes as entering into force on 1 January 2027. RSZ's notice of 30 July 2026 is the only official text that names 1 April 2027. The CIaO contract is unchanged: the OpenAPI 1.4.1 archive and the manual 1.4 have the same hashes as on 30 November, and no 2.0.0 contract is published. The manual describes `activitySector` as the activity sector of the Catena declaration, and the Catena contract, now published, has a reference list for it behind a token. Still open: every item that needs a registered company in simulation.

**Progress** — 3 December 2026, later: the project owner supplied a copy of the Programme Act's Justel page. It confirms the wording of articles 124 to 131 read through the fetch tool, and its list of changes names the instrument: "INWERKINGTREDING DOOR Koninklijk Besluit van 16-09-2026 gepubliceerd op 25-09-2026" for articles 124 to 131 ([sources](belgium-sources.md#sources-added-on-3-december-2026)). A plain download of the Gazette of 25 September 2026 returned the site's challenge page; the owner then supplied the PDF, and the decree was read directly. **Its article 8 brings chapter 1 of title 6 of the Programme Act, articles 124 to 131, into force on 1 January 2027**, not on 1 April 2027 as RSZ announces. The decree also removes anticipatory registration and makes the time of registration RSZ's receipt timestamp. Still open: what applies between 1 January and 1 April 2027 ([question 5 for RSZ](questions-for-rsz.md#the-start-date-of-check-in-and-out-at-work)). `CIAO_START_DATE` stays a configured value chosen by the company, and no rule version changes.

**Questions for RSZ** — 3 December 2026: what only RSZ can answer for this question is listed as questions 1 to 5 in [questions for RSZ](questions-for-rsz.md), not sent yet. The question stays open until RSZ answers or a simulation run shows the answer.

**Progress** — 5 December 2026: the whole table of contents of the Gazette of 25 September 2026 was read. The royal decree of 16 September 2026 is its only act on attendance registration, and no text read names 1 April 2027. The legal start for construction is 1 January 2027 (art. 8); 1 April 2027 stays RSZ's announcement, and what RSZ expects in between is still [question 5](questions-for-rsz.md#the-start-date-of-check-in-and-out-at-work). The start stays a configured value. The cleaning start is a separate question, [Q-89d39355-56ff-4e16-8cec-2414df53de89](#q-89d39355-56ff-4e16-8cec-2414df53de89).

**Progress, 5 December 2026** — [analysis](open-questions-analysis-2026-12-05.md#belgian-adapter-onboarding): RSZ's pages are unchanged and still name 1 April 2027. The analysis proposes shipping the 2027 release with the official attendance providers disabled, withdrawing the CIAW items (moot since ADR 0020) and leaving the simulation items to a pilot company; the proposal awaits the owner.

**Progress, 6 December 2026** — [reading of the saved law texts](open-questions-analysis-2026-12-06.md#belgian-adapter-onboarding): partly settled. The Programme Act of 30 May 2026 (arts. 129 and 131) caps the legal start at 1 January 2027 and the royal decree of 16 September 2026 (art. 8) brings it into force that day, when registration in advance ends; no saved text names 1 April 2027 or a tolerance. Credentials, mandates and simulation identities are in no law. The owner accepted D-A the same day with this refinement ([D-e2e3ebc9-92b2-4b85-a6f2-cc1fa0a29bdc](decisions-details.md#d-e2e3ebc9-92b2-4b85-a6f2-cc1fa0a29bdc)): providers stay off in the 2027 release, and the three CIAW items are dropped from the list above. The question stays open for the simulation items and RSZ's answer to question 5.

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

**Progress** — 3 December 2026 ([analysis](open-questions-analysis-2026-12-03.md#shared-device-pilot)): the Royal Decree of 11 February 2014 (Gazette of 21 February 2014) was read in FOD WASO's copy. Article 3 lists the registration means: the Belgian electronic identity card, the electronic residence card, another means set by the Crossroads Bank for Social Security, a Limosa L1 receipt, or any other document issued by a public social-security institution or a federal service and accepted by RSZ (art. 3, 5°); they must identify the holder and be secured against forgery. Article 2 lets the device and the means be one where mobile telephony is used. Unknown: whether a company's own NFC or QR badge is a means under article 3, 3°, or part of the "other automatic registration method" of article 31ter § 1 of the Welfare Act, and whether the decree changes for 2027; this is a question for RSZ. The field observation is still to do.

**Progress** — 3 December 2026, later: the royal decree of 16 September 2026 amends the 2014 decree from 1 January 2027 but leaves article 3, the list of registration means, unchanged; it removes anticipatory registration. Justel's consolidated Welfare Act, supplied by the owner and hashed in the [sources](belgium-sources.md#sources-added-on-3-december-2026), confirms the device-plus-means model and the repeal of art. 31sexies § 3. Whether a company badge is a permitted means is still [question 6 for RSZ](questions-for-rsz.md#registration-means-on-a-shared-device); question 7 is answered: the decree was amended, by the royal decree of 16 September 2026.

**Owner direction** — 3 December 2026: the project owner followed the [analysis](open-questions-analysis-2026-12-03.md#shared-device-pilot)'s recommendation, recorded as [D-89f53bfd-19fa-4ede-9ef3-90b832c1f25f](decisions-details.md#d-89f53bfd-19fa-4ede-9ef3-90b832c1f25f). The question stays open until its own evidence is in.

**Questions for RSZ** — 3 December 2026: what only RSZ can answer for this question is listed as questions 6 and 7 in [questions for RSZ](questions-for-rsz.md), not sent yet. The question stays open until RSZ answers or a simulation run shows the answer.

**Progress, 5 December 2026** — [analysis](open-questions-analysis-2026-12-05.md#shared-device-pilot): C1 and C2 are not built, so no observation is possible yet. The analysis proposes foreman entry as the only shared-device method before launch and gives question 6 for RSZ ready to send; the proposal awaits the owner.

**Owner direction, 6 December 2026** — The owner accepted D-O with a change, recorded as [D-6e2af670-66bc-4d72-9359-e5607cbd63d0](decisions-details.md#d-6e2af670-66bc-4d72-9359-e5607cbd63d0): foreman crew entry (C1), for internal hours only, is built first; the shared clock with printed QR badges (C2) follows it in the order of D-89f53bfd; NFC is decided after that; and Flie makes or claims no official registration through a company badge until RSZ confirms in writing which registration means it is. The question stays open until RSZ answers and foreman entry is observed.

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

**Progress** — 3 December 2026 ([analysis](open-questions-analysis-2026-12-03.md#catena-legal-transition-and-migration), [sources](belgium-sources.md#sources-added-on-3-december-2026)): RSZ's own pages and the published contract answer most of the desk part.

- **Instrument:** RSZ states that Catena is "louter een aanpassing van de onlinedienst" and that the legal conditions do not change, so the duty stays that of articles 30bis and 30ter of the Act of 27 June 1969. The Act itself was not read at that point: Justel could not be downloaded. Later that day the project owner saved the Justel texts, and article 30bis and the threshold decree were read ([legal sources](legal-sources.md#the-declaration-threshold)).
- **Date:** production on 1 April 2027; simulation since 8 September 2026.
- **Thresholds:** unchanged by the transition; today €30,000 excluding VAT without a subcontractor, or €5,000 with one single subcontractor, and no threshold with two or more (law check, 5 December 2026: royal decree of 27 December 2007, art. 31), and RSZ's table shows a €3,000 contract with two subcontractors as to be declared.
- **Identifiers:** a declaration reference of 13 characters without I and O, and a contract reference of that reference, a slash and an index. CIaO's `contractualRelationshipReference` has the same pattern and the CIaO manual calls it the Catena declaration reference.
- **Subcontracting:** only the declaring contractor creates and changes a chain declaration; other companies read their own level and below. A subcontractor's estimated start date becomes mandatory and a contract can have several workplaces.
- **Migration:** declarations that ended less than ten years ago are migrated without action by the company. Whether they keep their number is not stated.
- **Access:** existing secured access stays valid. The REST service `enterpriseWorkContractChain` v1 (OpenAPI 1.2.0, manual 1.1 of 27 August 2026) uses a REST channel in Chaman and a token from production, also in simulation. No fee is stated.

Still open: the statute's wording, simulation evidence for each operation, remark codes and reference data. No production activation.

**Questions for RSZ** — 3 December 2026: what only RSZ can answer for this question is listed as questions 11 and 12 in [questions for RSZ](questions-for-rsz.md), not sent yet. The question stays open until RSZ answers or a simulation run shows the answer.

**Progress, 5 December 2026** — [analysis](open-questions-analysis-2026-12-05.md#catena-transition-and-migration): the desk part is answered on paper. The analysis first proposed no Catena integration; at the owner's request D-B was rewritten the same day as an adapter that is off by default and qualified by a company in simulation ([ADR 0043](adr/0043-catena-adapter.md), accepted by the owner the same day). The question narrows to what that run must show: the token endpoint, the scope on the technical user, real errors, and whether a migrated declaration keeps its number.

**Progress, 6 December 2026** — [reading of the saved law texts](open-questions-analysis-2026-12-06.md#catena-transition-and-migration): partly settled. The instrument is art. 30bis, § 7, of the Act of 1969 with arts. 30 and 31 of the royal decree of 27 December 2007, unchanged; RSZ sets the form, so no legal text sets a transition date and 1 April 2027 is administrative. From 1 January 2027, § 7/1 keeps declaration data at most three years after the works, which does not obviously fit RSZ's migration of declarations that ended less than ten years ago (a point for question 11). Status unchanged.

**Progress, 6 December 2026 (round 2)** — No text saved since the fourth reading changes the legal or technical answer. One new dependency: the Flemish asbestos-removal certificate for Mijn VerbouwPremie requires the declaration-of-works number and says both the main contractor and the subcontractor can read it in the online service (a form, not law). Whether a declaration keeps its number through the migration ([question 11 for RSZ](questions-for-rsz.md#catena)) therefore also matters for a customer's premium file. Status unchanged.

## Q-2ffb14ef-fc73-495c-8462-aa9e766ff9c2

**Withholding and payroll rule qualification**

**Status** — Open. **Owner** — Compliance/payroll lead with accountant/social secretariat. **Resolution** — Validate combined caps/order, attestations, partial payments, joint liability, CBA effective dates and mobility rates, non-PC124 scope, tax/rounding and approved export examples.

**Progress** — 3 December 2026 ([analysis](open-questions-analysis-2026-12-03.md#withholding-and-payroll-rule-qualification)): for withholding, RSZ's questions and answers, its notice to contractors and the BillRetainment v2.1 contract and test scenarios (13 March 2026) were read. Fiscal part 15%; social part 35% for RSZ or the sector fund and 15% for RSVZ; at most 50% of the invoice excluding VAT for both parts together, with the RSVZ part hidden ("neutralised") when the cap would be exceeded. The check is due at the contract and before each payment; the status is published monthly; an attestation can limit the social withholding where the invoice is €7,143 or more and is valid for 20 days; payment goes with the structured message (law check, 5 December 2026: corrected; the withheld sums are paid to RSZ "gelijktijdig met de betaling gedaan aan de aannemer of de onderaannemer", royal decree of 27 December 2007, art. 23, not at the time of the invoice). Not read: the statute's wording on joint liability and its caps, FOD Financiën's pages (CAPTCHA), and anything on partial payments or credit notes. Nothing was retrieved for payroll: binding sector agreements, mobility rates and an approved export example still have to come from a social secretariat. An accountant's validation is still required by this question.

**Progress** — 3 December 2026, later: article 30bis of the Act of 27 June 1969 was read directly in Justel's consolidated text, supplied by the project owner and hashed in the [sources](belgium-sources.md#sources-added-on-3-december-2026). It gives the social part's wording: 35% at each payment of part or all of the price to a counterparty with social debts at the moment of payment, limited to those debts; joint liability up to the total price excluding VAT (65% where the fiscal liability also applies); the €7,143 attestation; the exclusion of private principals. Partial payments are therefore covered; advances and credit notes are not addressed ([question 13 for RSZ](questions-for-rsz.md#withholding-on-invoices)). Still to read: articles 400 to 408 of the Income Tax Code 1992 for the fiscal part, and an accountant's validation.

**Owner direction** — 3 December 2026: the project owner followed the [analysis](open-questions-analysis-2026-12-03.md#withholding-and-payroll-rule-qualification)'s recommendation, recorded as [D-1fe1b252-898d-43bf-b4f3-e5d1fd5c3f00](decisions-details.md#d-1fe1b252-898d-43bf-b4f3-e5d1fd5c3f00). The question stays open until its own evidence is in.

**Questions for RSZ** — 3 December 2026: what only RSZ can answer for this question is listed as question 13 in [questions for RSZ](questions-for-rsz.md), not sent yet. The question stays open until RSZ answers or a simulation run shows the answer.

**Progress, 5 December 2026** — [analysis](open-questions-analysis-2026-12-05.md#withholding-and-payroll-rule-qualification): the withholding texts are now read (arts. 53 to 59 of the Recovery Code replaced arts. 402 to 408 of the Income Tax Code from 1 January 2020); advances and credit notes are addressed nowhere. The analysis proposes that Flie computes no withholding amount and ships no statutory pay amount; the proposal awaits the owner.

**Progress, 5 December 2026, second reading** — [legal sources](legal-sources.md#collective-agreements-and-joint-committees-act-of-5-december-1968): two parts of the resolution are now read. CBA effective dates: an agreement made in the joint committee binds every employer in its scope fifteen days after its Gazette notice, unless a written individual contract departs from it, and a royal decree making it generally binding reaches back at most one year (Act of 5 December 1968, arts. 26 and 32). Non-PC 124 scope: the construction committee covers manual workers in the listed trades, and electricians, metal joinery, woodworking and cleaning have their own committees ([joint committee scopes](legal-sources.md#joint-committee-scopes-royal-decrees-of-4-march-1975-18-may-1973-5-july-1978-13-march-1985-and-9-february-1971)). The Gazette notice dates and the committee for white-collar staff are not recorded; [BC29](belgian-construction-plan.md#ticket-bc29) and [BC30](belgian-construction-plan.md#ticket-bc30) are proposed. Status unchanged.

**Progress, 5 December 2026, third reading** — [legal sources](legal-sources.md#pc-124-wage-scales-made-binding-royal-decree-of-15-september-2026): the wage-scales agreement of 19 March 2026 and the three basic safety agreements are made generally binding, so their effective dates follow art. 32 of the Act of 5 December 1968 (1 April 2026 for the wage scales). Non-PC 124 scope: the auxiliary joint committee for employees covers employees doing mainly intellectual work whose employer falls under no committee of its own for employees nor the non-profit auxiliary committee (royal decree of 4 November 1974, art. 1); whether a given office worker qualifies is not verified. The bad-weather day is read in the royal decree of 16 December 1981; its open part is [Q-a22aa6df-29c0-48ee-ac27-cb830168ff0c](#q-a22aa6df-29c0-48ee-ac27-cb830168ff0c). The question stays open.

**Progress, 6 December 2026** — [reading of the saved law texts](open-questions-analysis-2026-12-06.md#withholding-and-payroll-rule-qualification): partly settled. Rates, bases, the cap at the debts with a twenty-day certificate (not for the RSVZ part), the 50% total via art. 15/1, § 1, 5°, partial payments, joint liability and the fines are in the texts; an agency supplying workers is a subcontractor. Advances, credit notes, rounding, the RSVZ account and its 30 October 2026 start are not. Status unchanged.

**Progress, 6 December 2026 (fourth reading)** — [fourth reading](legal-analysis-2026-12-06.md#fourth-reading-texts-the-owner-saved): for "CBA effective dates and mobility rates", nine royal decrees binding PC 124 agreements are now saved and read: the wage-scales agreement of 12 June 2014 and its five amendments up to 2023, the working-conditions agreement in force from 1 January 2011 and the travel agreement of 30 September 2019. Each gives the Gazette date of its decree; none states its own date of effect. Details are in [REG-f8914123-76ae-408a-ad42-755998d8c635](regulations-details.md#reg-f8914123-76ae-408a-ad42-755998d8c635). Still missing: binding decrees for the 2023 and 2026 travel agreements, the deposited refund scales A and B, the royal decree under art. 19 of the Labour Act, and a social secretariat's approved example. Status unchanged.

**Progress, 6 December 2026 (round 2)** — Read from texts saved after the fourth reading. The royal decree of 18 May 2024 (in force 1 July 2024) raises the contribution-free ceiling of art. 19, § 2, 4°, c) of the royal decree of 28 November 1969 from €0.1579 to €0.1929, so the ceiling the 2019 travel agreement waited for was already €0.1579 before then; the decree of 26 March 2020 that set it is not saved. The travel agreement of 12 June 2014 (123377/CO/124) is saved with scales A and B from 1 July 2014; its art. 4 has the signatories deposit new scales at each rail fare change, which is why later scales appear in no decree. The Gazette notice of 1 April 2026 lists the 2026 travel agreement (198496/CO/124, concluded 5 February 2026, from 1 January 2026). The 2014 worker-categories and working-time agreements, the 2023 working-time agreement and the 2019 overtime agreement are saved with their start dates. VAT is rounded to the cent per document, and by the e-invoicing standard on a structured invoice (royal decree no. 8, art. 1, from 1 January 2026); nothing sets rounding for a withholding. Still missing: official current scales A and B, binding decrees for the 2023 and 2026 travel agreements, the royal decree under art. 19 of the Labour Act, anything on advances and credit notes, and a social secretariat's approved example. Status unchanged.

**Progress, 6 December 2026 (fifth reading)** — [fifth reading](legal-analysis-2026-12-06.md#fifth-reading-texts-the-owner-saved); details in [REG-f8914123-76ae-408a-ad42-755998d8c635](regulations-details.md#reg-f8914123-76ae-408a-ad42-755998d8c635) and [REG-019a5498-2f02-43db-8529-6529811af2ee](regulations-details.md#reg-019a5498-2f02-43db-8529-6529811af2ee). Two corrections to the round-2 note above. It said the decree of 26 March 2020 "set" the €0.1579 ceiling: the royal decree of 18 May 2024 only names that decree as the last to amend the point, so when €0.1579 took effect is not in a saved text. It said VAT is rounded "by the e-invoicing standard on a structured invoice": that is right, but the standard's own rounding rules are not saved, so Flie cannot yet state them. New for payroll qualification: the worker-categories agreement of 12 June 2014 gives the category list and the starter terms (evaluation after at most 9 months; the category II wage after 6 months and category IIA within 24 months), and "alleen de werkgever oordeelt" the grade (art. 12). The overtime recovery year of PC 124 runs from 1 April to 31 March (agreement of 12 June 2014, art. 6), which is not the calendar year of royal decree no. 213. None of the deposited agreements read shows a binding decree. Still missing as before. Status unchanged.

## Q-2e38058d-46b4-4c66-8a65-cbe618dfcb2d

**Regional scope, permits and inspection evidence**

**Status** — Closed on 6 December 2026 by the owner's decision. **Owner** — Product/compliance lead. **Resolution** — Validate each regional obligation, safety and inspection role, access, evidence, lawful retention, and applicable exclusions with specialists. Do not collect medical or identity documents without established need.

**Progress** — 3 December 2026 ([analysis](open-questions-analysis-2026-12-03.md#regional-scope-permits-and-inspection-evidence)): one Flemish obligation was read from its decree in the Vlaamse Codex: article 8 of the KLIP decree of 14 March 2008 (Gazette of 6 May 2008; version in force from 1 January 2016) requires a plan request through KLIP before ground works, with exceptions for force majeure, manual ground works and unchanged own ground. The GIPOD decree, the environmental permit decree, the materials decree and VLAREMA were identified with their Gazette dates only. Brussels and Walloon instruments were not reached. Validation by specialists and the owner's decision on scope are still needed; the analysis recommends records without rules for now.

**Owner direction** — 3 December 2026: the project owner followed the [analysis](open-questions-analysis-2026-12-03.md#regional-scope-permits-and-inspection-evidence)'s recommendation, recorded as [D-659ee5a9-aba1-4633-b78f-e4f390e8a727](decisions-details.md#d-659ee5a9-aba1-4633-b78f-e4f390e8a727). The question stays open until its own evidence is in.

**Progress** — 5 December 2026 ([legal sources](legal-sources.md#regional-permits-and-road-works-flanders-brussels-and-wallonia)). The Flemish KLIP, GIPOD, permit and waste texts and the Brussels and Walloon permit codes, road works rules, low-emission zone texts and premium decrees were read from the copies and recorded in [REG-21d350fa-36ce-433c-9ee8-9e67afa27362](regulations-details.md#reg-21d350fa-36ce-433c-9ee8-9e67afa27362), [REG-a369e077-a654-4e3f-b307-d2831aaaa87f](regulations-details.md#reg-a369e077-a654-4e3f-b307-d2831aaaa87f) and [REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b](regulations-details.md#reg-4a1509f9-2516-49f2-b35a-2d54b5d1a01b). The Flemish implementing decrees and the *Energiedecreet* were not copied. Specialist validation and the evidence that closes this question are still missing.

**Progress, 5 December 2026** — [analysis](open-questions-analysis-2026-12-05.md#regional-scope-permits-and-inspection-evidence): the analysis proposes closing the question on the owner's decision of 3 December 2026 (records, no rule) and opening a narrow question only when a pilot asks for one rule; the proposal awaits the owner.

**Progress, 5 December 2026, second reading** — [legal sources](legal-sources.md#gipod-terms-flemish-government-decree-of-9-december-2016): the Flemish implementing decrees now read answer part of the regional evidence: the GIPOD terms (four weeks before category 2 ground works and works on the road with hindrance, the working day before category 3, the first working day after urgent ones), the KLIP implementing decree (registration only; plan validity and keeping plans on site still unread), the Flemish due-diligence data list and Mijn VerbouwPremie, and the Brussels premium annex from the Gazette images. Specialist validation is still missing. Status unchanged.

**Progress, 5 December 2026, third reading** — [legal sources](legal-sources.md#works-near-transport-pipelines-royal-decree-of-21-september-1988): the federal pipelines decree of 21 September 1988 applies in all regions; the Road Code's signalling article and the 1999 signalling decree are read but repealed for Brussels and Wallonia (from 1 September 2026 and 1 March 2021), whose replacements are not saved; the Flemish chain-liability decisions and guidance are read, with the start date of the written-statement duty unresolved ([Q-f3643870-6cd7-4451-992a-17dfcad015cf](#q-f3643870-6cd7-4451-992a-17dfcad015cf)); Fedris's accident form is read. The question stays open.

**Progress, 6 December 2026** — [legal sources](legal-sources.md#road-codes-and-works-signalling-by-region-read-6-december-2026): **Correction** of the note above on the third reading of 5 December 2026: the Road Code is not repealed for Brussels from 1 September 2026. The Brussels code of 29 August 2024 (arts. 25 and 26, date set on 18 June 2026) and the federal Code of the public road of 3 June 2024 (arts. 84 and 86, date set on 30 June 2026) repeal it from 1 June 2027, and neither has an article on signalling works, so art. 78 applies on Brussels and Flemish sites until 31 May 2027. In Wallonia, art. 78 is marked repealed from 1 January 2019, and the Walloon government decree of 16 December 2020, now read, sets the signalling rules from 1 March 2021. The Act of 12 April 1965 on pipelines is read: art. 16, 8° is the basis of the 1988 decree, and arts. 17/2 (administrative fine of €50 to €20,000) and 19 (criminal penalty) cover breaches of the Act and its decrees ([legal sources](legal-sources.md#transport-pipelines-act-of-12-april-1965-read-6-december-2026)). The question stays open.

**Progress, 6 December 2026** — [reading of the saved law texts](open-questions-analysis-2026-12-06.md#regional-scope-permits-and-inspection-evidence): not settleable from texts. New single duties were read (the permit and file on site in Brussels and Wallonia, start letters, Walloon siting, on-site KLIP documents in Flanders from 8 September 2026); most bind the permit holder, and none obliges Flie to ship a rule. Status unchanged.

**Progress, 6 December 2026 (fourth reading)** — [fourth reading](legal-analysis-2026-12-06.md#fourth-reading-texts-the-owner-saved): "on-site KLIP documents in Flanders" in the note above says too much. **Correction:** no saved text obliges a contractor to keep the KLIP request or plans on site. Since 8 September 2026 the Flemish enforcement framework decree applies to KLIP (KLIP decree, art. 17/1), and its art. 14 lets inspectors demand documents at once, in written, digital or analogue form, at their office, at a place they name or on site. That is a power to demand documents, and a digital copy is accepted. Also read since: the Flemish planning code (VCRO), which the framework decree covers too (art. 6.1.2) and in which the readers found no duty to keep the permit on site and no start notice; two new GIPOD duties from 23 July 2026 (a project request at the latest sixty days before a work larger than 50 m²); the Flemish and Walloon road texts that start on 1 June 2027; and three Ghent regulations as one municipality's rules. Details are in [REG-21d350fa-36ce-433c-9ee8-9e67afa27362](regulations-details.md#reg-21d350fa-36ce-433c-9ee8-9e67afa27362). Still missing: specialist validation, the Flemish decrees listing permit-free and notifiable works, the Brussels implementing decrees and the authentic French text of the Walloon planning code. Status unchanged.

**Progress, 6 December 2026 (round 2)** — The three groups the fourth reading listed as missing are saved and read. Flanders: the list of notifiable acts (decision of 16 July 2010, arts. 2 to 5) is repealed from 1 March 2026 and only two housing cases remain, so works are now permit-free or need a permit; the permit-free list does not apply against local plans or on protected heritage. Brussels: the permit notice goes up at least eight days before the site opens and names the contractor and the site hours (decree of 8 September 2011, arts. 3 and 4); on a public road the applicant names a site manager and marks fencing with the region's QR code (decree of 4 April 2019, arts. 26 and 33). Wallonia: the French text of the planning code confirms the fifteen-day start notice and the siting (arts. D.IV.71 and D.IV.72), and art. 10 of the decree of 19 December 2007 has put the signalling of works on whoever carries them out since 1 January 2019. Each duty binds the permit holder or applicant; none calls for a rule in Flie. Still missing: specialist validation, and municipal rules once a pilot names its municipality. Status unchanged.

**Answer** — Closed 6 December 2026 by [D-9adaa761-e128-4acb-9d71-4ce982a5802a](decisions-details.md#d-9adaa761-e128-4acb-9d71-4ce982a5802a), which amends D-659ee5a9 and closes D-G (owner items 57 and 72): regional and municipal obligations stay company-filled records by default, with a link to the region's own service; a single regional rule may be added, one at a time, as dated, non-blocking advice labelled not validated once its legal text and effective date are saved and recorded, starting with the Flemish KLIP gap "ground works planned, no plans recorded as received" in BC27. The VLAREM dewatering thresholds, the Walloon 24-hour countdown and exact penalty wording are held back. An AI recommendation accepted by the owner; not validated by a specialist.

**Progress, 6 December 2026 (fifth reading)** — [fifth reading](legal-analysis-2026-12-06.md#fifth-reading-texts-the-owner-saved); details in [REG-21d350fa-36ce-433c-9ee8-9e67afa27362](regulations-details.md#reg-21d350fa-36ce-433c-9ee8-9e67afa27362). Four corrections to the round-2 note above, each checked against the saved copy.

- **Flemish permit-free list and heritage.** "Does not apply … on protected heritage" says too much. The decree of 16 July 2010 applies "onverminderd" the rules on protected monuments, townscapes, landscapes and archaeology, which keep their own system of permissions (art. 1.2). The note also missed two limits that matter more to a renovation contractor. Since 1 March 2026, facade and roof work, outside insulation and some solar panels are not exempt in World Heritage areas and their buffer zones, or on buildings in the established inventory of architectural heritage that are not protected (art. 2.2, 6°). Since 5 September 2026, facade or roof work and interior renovation that go with stability works are exempt only when an architect is appointed for design and supervision (art. 2.1, 2° and 4°).
- **Brussels QR code.** The note cited art. 33 of the decree of 4 April 2019 for marking fencing. That article enters into force on a date still to be set (art. 49, § 2, 2°, c)), and the copy does not show that it has started. Art. 26, the site manager named in the start notice, is in force.
- **Wallonia, who posts and what "siting" means.** The applicant posts the notice ("par les soins du demandeur", CoDT art. D.IV.70) and the permit holder sends the start notice (art. D.IV.71). For new buildings the start waits for a decision of the municipal college that validates the setting-out on site, dated before the planned start (art. D.IV.72, as replaced from 1 April 2024). Not posting and not notifying are offences of their own (art. D.VII.1, § 1, 5° and 6°), with a higher penalty for persons who build for their profession (art. D.VII.12).
- **A mix-up in the Dutch copy.** [ADR 0036](adr/0036-site-permits.md) quoted art. D.IV.70 in the version for the German-speaking Community, where the copy is certified by the municipality or the Government. In the Walloon version it is certified by the municipality or the delegated official.

Also read: the Walloon list of permit-free works (regulatory part, art. R.IV.1-1) is an image missing from the copy, so no Walloon exemption list can be shipped; Ghent's police regulation on the execution of works, its occupation taxes for 2026 and for 2027 to 2031, and its general conditions (not law) are read as one municipality's rules. Still missing: specialist validation, and the rules of any other pilot municipality. Status unchanged.

## Q-1e2239fa-9b6d-4828-ac8c-46e2c6a8b879

**Pilot demand and integration economics**

**Status** — Open. **Owner** — Product lead. **Resolution** — Obtain anonymised field feedback and measure effort; compare third-party fees, onboarding, authentication and support. Confirm owner priorities before expansion.

**Progress** — 30 November 2026: the owner confirmed the priority ([D-2d3bbb36-63b3-407e-b5c1-d575f04266e8](decisions-details.md#d-2d3bbb36-63b3-407e-b5c1-d575f04266e8)): Flie should cover as much of a Belgian construction company's work as it can. Still open: anonymised field feedback, measured effort and the comparison of third-party fees and onboarding, which decide the order of the tickets.

**Owner direction** — 3 December 2026: the project owner chose to keep building the Belgian tickets while pilot feedback is gathered, rather than wait for pilot companies as the [analysis](open-questions-analysis-2026-12-03.md#pilot-demand-and-integration-economics) recommended. The question stays open until its own evidence is in.

**Progress, 5 December 2026** — [analysis](open-questions-analysis-2026-12-05.md#pilot-demand-and-integration-economics): the fees and onboarding comparison is answered from public pages: every cost falls on the company, and every credentialed integration needs a registered company. The analysis proposes a build rule (manual slices until a company installs a tagged release) and an independent install run; the proposal awaits the owner.

## Q-25cbe11b-9196-4fe0-9682-7219160e7f52

**Google and Microsoft demo registration and issuer compatibility**

**Question** — Can the deployed demo callback/domain be registered with both providers without paid services, and can the current adapter safely handle Microsoft personal and work/school accounts?

**Status** — Open; provider selection is accepted by [D-9b53b3a2-c4ac-4e06-9585-0b19631090b1](decisions-details.md#d-9b53b3a2-c4ac-4e06-9585-0b19631090b1). **Owner** — Identity/deployment maintainer. **Milestone** — Before DEMO-AUTH cutover.

**Evidence that closes it** — Confirm Google external app publishing, domain/consent and redirect requirements; Microsoft registration/account types, multitenant issuer and tenant validation from official guidance. Real staging success and rejection tests, free-tier eligibility, operator-owned registrations and Worker secrets. If the workers.dev hostname is unsuitable, document approved alternative before cutover. No anonymous fallback. Confirm minimal privacy notice and audit retention.

**Progress** — 3 December 2026 ([analysis](open-questions-analysis-2026-12-03.md#google-and-microsoft-demo-registration-and-issuer-compatibility)): the hosted demo signed in with Google and a personal Microsoft account on 2 December 2026 ([EV-c6322b48-19aa-4e89-ad15-395f5e37f8f7](test-and-release-evidence-details.md#ev-c6322b48-19aa-4e89-ad15-395f5e37f8f7)). Microsoft's guidance on validating the issuer for multi-tenant applications, read through a fetch tool, describes the check the `tenantIssuer` setting makes. Still to show before closing: a work or school account, a refused case in staging, free-tier eligibility as registered, and the privacy notice and audit retention.

**Owner direction** — 3 December 2026: following the [analysis](open-questions-analysis-2026-12-03.md#google-and-microsoft-demo-registration-and-issuer-compatibility), the operator tries one work or school account and one refused sign-in in staging, records both in the evidence entry and confirms the privacy notice and audit retention; the question then closes. If no work or school account is available, it closes with that limit stated and the sign-in page's wording adjusted.

**Progress, 5 December 2026** — [analysis](open-questions-analysis-2026-12-05.md#google-and-microsoft-demo-registration): Microsoft's documentation shows that a work or school sign-in depends on the reviewer's organisation's consent settings, so one test would prove little. The analysis proposes closing with that limit stated after one refused case and the privacy notice are recorded; the proposal awaits the owner.

**Owner direction, 6 December 2026** — The project owner accepted D-Q ([D-9ba4e45b-8fba-48c1-b259-b890187c1eac](decisions-details.md#d-9ba4e45b-8fba-48c1-b259-b890187c1eac)). Where Microsoft is offered next to Google or a code by email, the sign-in page now says under the Microsoft button: "A work or school Microsoft account may need your organisation's approval. If it is refused, use Google or a code by email." The demo guide says the same. A work or school sign-in is no longer a condition. The question stays open until the operator records in the evidence entry one refused sign-in on the hosted demo, the published privacy notice with the operator's contact, and the registration facts; none of these is recorded yet.

**Progress, 6 December 2026** — The operator reported a successful sign-in with a Microsoft work or school account on the hosted demo ([EV-c6322b48-19aa-4e89-ad15-395f5e37f8f7](test-and-release-evidence-details.md#ev-c6322b48-19aa-4e89-ad15-395f5e37f8f7)). The question stays open until the privacy notice with the operator's contact is published and recorded with the registration facts; the owner dropped the refused sign-in as a condition the same day ([D-9ba4e45b-8fba-48c1-b259-b890187c1eac](decisions-details.md#d-9ba4e45b-8fba-48c1-b259-b890187c1eac)).

## Q-23f01140-0b5c-4d64-a89f-2533f2a81ee1

**Email-code sign-in for customers in production**

**Question** — Customers without a Google or Microsoft account sign in with a code by email from an OIDC provider ([ADR 0029](adr/0029-customer-access.md)). Can a company's provider send those codes to its customers in production within its free tier, or does it need its own mail service, and with what sending limits, deliverability and cost? Does the provider restrict sign-up by outside people?

**Status** — Closed on 6 December 2026. **Owner** — Identity/deployment maintainer. **Milestone** — Before BC18's first slice is released.

**Evidence that closes it** — The provider's current terms and limits for its built-in email sender versus a custom mail provider, a staging run that sends a code to a synthetic customer address, and the recorded cost at an expected number of customers. The hosted demo's Auth0 set-up ([D-37b57347-eaf2-4818-bcbb-54f3466608a2](decisions-details.md#d-37b57347-eaf2-4818-bcbb-54f3466608a2)) shows the flow works, not that it suits production.

**Progress** — 3 December 2026 ([analysis](open-questions-analysis-2026-12-03.md#email-code-sign-in-for-customers-in-production)): Auth0's documentation, read through a fetch tool, says its built-in email provider does not support production use, allows 10 emails a minute and no custom templates, and that production needs an external SMTP provider. So with Auth0 a company needs its own mail service. The staging run to a synthetic customer address, the cost at an expected number of customers and the provider's rules on sign-up by outsiders are still missing.

**Owner direction** — 3 December 2026: the project owner followed the [analysis](open-questions-analysis-2026-12-03.md#email-code-sign-in-for-customers-in-production)'s recommendation, recorded as [D-17374edc-ec2e-496e-ad5b-818fef495b34](decisions-details.md#d-17374edc-ec2e-496e-ad5b-818fef495b34). The question stays open until its own evidence is in.

**Progress, 5 December 2026** — [analysis](open-questions-analysis-2026-12-05.md#email-code-sign-in-for-customers): Auth0's free plan, as read today, covers 25,000 monthly active users with passwordless sign-in, and its built-in sender is not for production. The analysis proposes recording the cost and deferring the staging run; the proposal awaits the owner.

**Progress, 6 December 2026** — On 2 December 2026 the operator received an Auth0 email code for the hosted demo in a Gmail inbox (not spam), sent by Auth0's built-in sender on the free plan ([evidence](test-and-release-evidence-details.md#ev-c6322b48-19aa-4e89-ad15-395f5e37f8f7)). This shows the demo recipe works end to end at no cost, but the built-in sender is not for production and is rate-limited, and delivery through a company's own mail service and to non-Gmail inboxes is untested.

**Answer** — Closed 6 December 2026 by [D-7939d0ee-060e-4b35-89c6-fbf92a18659d](decisions-details.md#d-7939d0ee-060e-4b35-89c6-fbf92a18659d). Email codes are an optional recipe each company chooses at installation, and any cost (an identity provider plan beyond its free tier, a production mail service, a domain) is the company's. The default stays Google or Microsoft plus the read-only link ([D-17374edc-ec2e-496e-ad5b-818fef495b34](decisions-details.md#d-17374edc-ec2e-496e-ad5b-818fef495b34)). The project runs no staging test of its own; the figures, the recipe's status and the advice to turn off self sign-up are in the [company deployment guide](company-deployment.md#email-codes-for-customers). Untested: a production mail service and non-Gmail inboxes, which a company checks in its own staging installation.

## Q-f4b4d169-ee6c-44d2-82ee-fdc4e852498b

**Withholding checks: freshness, evidence and retention**

Which legal instrument, in which version and from which effective date, sets the paying company's duty to consult the withholding-obligation service before paying a contractor or subcontractor, and for which works and roles? How recent must the consultation be at the moment of payment, and what counts as proof of it: the service's reference, a printout, or the BillRetainment REST answer? How long must the paying company keep that proof? Until these are recorded, Flie's first slice of BC3 ([ADR 0041](adr/0041-counterparty-withholding-checks.md)) keeps checks as the office read them, labels them stale after a company setting that is not law, keeps them without a retention period, and decides nothing.

**Status** — Closed on 6 December 2026. **Owner** — Compliance lead with the company's accountant or social secretariat. **Milestone** — Before any BC3 rule, payment warning or BillRetainment adapter.

**Evidence that closes it** — The legal instrument and effective date recorded in [REG-d2071c64-671b-403c-ba2f-cf46b0781181](regulations-details.md#reg-d2071c64-671b-403c-ba2f-cf46b0781181), the official service's documented freshness and proof rules, the retention period with its source, and the BillRetainment contract qualified under [INT-c1bd7c53-fea6-46f4-8c5e-9f4d68f4e14a](government-integrations-details.md#int-c1bd7c53-fea6-46f4-8c5e-9f4d68f4e14a).

**Progress** — 4 December 2026 ([legal sources](legal-sources.md#the-tax-withholding-recovery-code-articles-53-to-59)). The instruments are now recorded in [REG-d2071c64-671b-403c-ba2f-cf46b0781181](regulations-details.md#reg-d2071c64-671b-403c-ba2f-cf46b0781181): art. 30bis §§ 3 to 5 of the Act of 27 June 1969 for social debts (35%) and arts. 53 to 59 of the Recovery Code of 13 April 2019 for tax debts (15%, art. 55, replacing arts. 402 to 408 of the Income Tax Code 1992 from 1 January 2020). Both look at the counterparty's debts **at the moment of each payment**, so the law asks about the payment day, not about a period: a check made before that day does not show the debts on it. Art. 55 names FOD Financiën's public database as the evidence for the tax part, and from an invoice of €7,143 the payer asks for a certificate. The royal decrees read the same day (20 December 2019, arts. 4 and 5; 27 December 2007, art. 23) make both certificates valid for 20 days and have both withholdings paid at the same moment as the payment to the contractor. A natural person ordering works only for private purposes is excluded (art. 58; art. 30bis § 10). Still not recorded: the 50% combined cap and the RSVZ part, what proof of the social part counts, and how long the payer keeps the proof. The question stays open for those.

**Progress** — 5 December 2026 ([legal sources](legal-sources.md#joint-liability-up-the-chain-act-of-27-june-1969)). From 1 January 2027, art. 12, § 4 of the Act of 27 June 1969 lets only a party that can be held jointly liable consult RSZ's debt database, about a company it has or considers a contract with; each consultation must be justifiable and RSZ keeps the login data for five years. A check in Flie could therefore name the contract or project it was made for. Art. 42 gives RSZ's limitation (three years, ten after fraud), not how long the company keeps its checks, so the retention part stays open; [question 17](questions-for-rsz.md#withholding-on-invoices) asks RSZ.

**Progress, 5 December 2026** — [analysis](open-questions-analysis-2026-12-05.md#withholding-checks-freshness-evidence-and-retention): RSZ's questions and answers say no copy of a consultation needs to be kept, and from 1 January 2027 RSZ keeps the login data five years for proof; no text sets the payer's own retention. The analysis proposes a company-set default of 7 years; the proposal awaits the owner.

**Progress, 6 December 2026** — [reading of the saved law texts](open-questions-analysis-2026-12-06.md#withholding-checks-freshness-evidence-and-retention): partly settled. The test is the moment of payment and each database has probative force; no text requires a kept copy, but RSZ and RSVZ may ask for documents afterwards (royal decree of 27 December 2007, art. 23; art. 53bis/2). No text sets a retention period; the tax fine's period (art. 354) is not saved. Status unchanged.

**Progress, 6 December 2026 (later)** — Built locally, not a legal answer: the company chooses the years on Company choices (7 by default, owner item 58), and the nightly retention run deletes checks after them, counted to 31 December ([ADR 0045 implementation note](adr/0045-company-choices.md#implementation-note-withholding-checks-deleted-after-the-chosen-years-6-december-2026)). The legal period stays unknown. Status unchanged.

**Answer** — Closed 6 December 2026: answered by the texts and a company choice with a careful default. Instrument: art. 30bis, §§ 3 to 5 of the Act of 27 June 1969 and arts. 53 to 59 of the Recovery Code, recorded in [REG-d2071c64](regulations-details.md#reg-d2071c64-671b-403c-ba2f-cf46b0781181). Freshness: the law looks at the counterparty's debts at the moment of each payment, so only a check on the payment day shows them; a certificate is valid twenty days. Proof: each database has probative force and no text requires a kept copy; RSZ's questions and answers say none is needed, and from 1 January 2027 RSZ keeps the login data five years and each consultation must be justifiable (art. 12, § 4). Retention: no text sets how long the payer keeps its own record. The owner decided that the company answers that itself ([D-b0225e02](decisions-details.md#d-b0225e02-f75a-4b79-926b-7bbb27b191fe), [ADR 0045](adr/0045-company-choices.md), choice 3): seven years by default, counted to 31 December, with evidence optional or asked on every check; the nightly run deletes older checks. Flie computes no withholding and decides nothing. Still unknown and for the company's adviser or RSZ ([question 17](questions-for-rsz.md#withholding-on-invoices)): a legal retention period and the limitation of the tax fine (Income Tax Code art. 354, not saved). The BillRetainment contract stays under [INT-c1bd7c53](government-integrations-details.md#int-c1bd7c53-fea6-46f4-8c5e-9f4d68f4e14a). Not legal advice.

## Q-98da0e39-f7df-4816-8979-129e392d5f4f

**The agency's company number on an agency worker's official registrations**

**Question** — Flie records an agency worker's official attendance registration under the employer of the engagement in force that day, which is the agency ([ADR 0038](adr/0038-agency-workers.md)), as the [Belgium research](belgium.md) reads art. 31ter § 2 and 31octies and CIaO questions 25 and 26. Do CIaO and Checkinatwork accept the agency's company number for a worker at the user company's site with no field naming the user company, and does anything change when the agency worker is also posted from abroad?

**Status** — Closed on 6 December 2026. **Owner** — Government integration maintainer. **Milestone** — Before an agency worker's registration is sent outside the mock (BE3).

**Evidence that closes it** — The current CIaO and Checkinatwork contracts for the employer field, and a simulation run that registers a synthetic agency worker under a synthetic agency number at a synthetic user company's site, with the response recorded.

**Progress** — 3 December 2026 ([analysis](open-questions-analysis-2026-12-03.md#the-agencys-company-number-on-an-agency-workers-official-registrations)): the contract half is answered and the simulation half is sharper.

- The CIaO OpenAPI 1.4.1 `Employer` object holds exactly one of `enterpriseNumber` or `foreignVatNumber`; no field names a user company.
- Article 31octies of the Welfare Act, read in FOD WASO's coordination, puts the employer's registration duties on the user company and says nothing about which number is used. The agency's number comes from RSZ guidance: CIaO question 26, which covers cleaning.
- RSZ's Checkinatwork guidance says that for the declaration of works the agency is a subcontractor of the user company, and that the link between worker, agency and user is taken from Dimona.
- The CIaO manual lists remarks `CAW_1` (no relation between worker and company) and `CAW_12` (the company has no contract in Catena), either of which could be raised for an agency worker.

The simulation run should therefore register a synthetic agency worker twice, with and without the agency declared as a subcontractor, and record validity and remarks. A posted agency worker is still unknown.

**Owner direction** — 3 December 2026: the project owner followed the [analysis](open-questions-analysis-2026-12-03.md#the-agencys-company-number-on-an-agency-workers-official-registrations)'s recommendation, recorded as [D-856f7767-81bf-4225-8484-2f40d524307c](decisions-details.md#d-856f7767-81bf-4225-8484-2f40d524307c). The question stays open until its own evidence is in.

**Questions for RSZ** — 3 December 2026: what only RSZ can answer for this question is listed as questions 8 to 10 in [questions for RSZ](questions-for-rsz.md), not sent yet. The question stays open until RSZ answers or a simulation run shows the answer.

**Progress, 5 December 2026** — [analysis](open-questions-analysis-2026-12-05.md#the-agencys-number-on-official-registrations): art. 6 of the Dimona decree, read today, supports RSZ's statement that the link is taken from Dimona, and the Programme Act of 30 May 2026 leaves art. 31octies unchanged. The analysis proposes that agency and posted workers are not sent through Flie until a pilot's simulation run; the proposal awaits the owner.

**Progress, 6 December 2026** — [reading of the saved law texts](open-questions-analysis-2026-12-06.md#the-agencys-number-on-official-registrations): not settled. The duty is the user's (Welfare Act art. 31octies) and the employer is the agency (Act of 24 July 1987, art. 7), but art. 7, 2°, of the royal decree of 11 February 2014 asks for the number of "the undertaking for which the employee performs work", which can be read as the user. The texts support D-C's "nothing sent until a simulation run". Status unchanged.

**Progress, 6 December 2026 (third reading)** — [third reading](legal-analysis-2026-12-06.md#third-reading-texts-the-owner-saved): for a posted worker, the royal decree of 11 February 2014, art. 7, second paragraph, lets the number of the L1 receipt replace the national or BIS number; Flie accepts only an 11-digit national or BIS number, and whether CIaO accepts an L1 number is not in the texts. Recorded as a gap for BE3 in the [ADR 0019 note](adr/0019-official-identifiers.md#note-6-december-2026-third-reading-the-legal-basis-and-a-purpose-lock); proposed, not built. Status unchanged.

**Answer** — Closed 6 December 2026: answered for Flie by a company choice with a careful default; the fact itself is not established. The law puts the registration duty on the user company (Welfare Act, art. 31octies) and makes the agency the employer (Act of 24 July 1987, art. 7); art. 7, 2° of the royal decree of 11 February 2014 asks for the number of the undertaking for which the employee works, which can be read either way. The CIaO contract has one employer number and no user-company field, and RSZ's guidance takes the link from Dimona; for a posted agency worker the Limosa page reports the agency as legal employer (a portal page, not law, read on 6 December 2026, round 2). The owner decided that the company answers this itself ([D-b0225e02](decisions-details.md#d-b0225e02-f75a-4b79-926b-7bbb27b191fe), [ADR 0045](adr/0045-company-choices.md), choice 2): the default is to register agency and posted workers in RSZ's own service, and Flie sends nothing and invents no payload. Whether CIaO or Checkinatwork accepts the agency's number, and the posted case with an L1 number, stay unknown. This is a precondition of [BE3](implementation-plan.md#ticket-be3): no agency or posted worker's registration leaves the mock until a simulation run with a synthetic agency worker, declared and not declared as a subcontractor, is recorded, or RSZ answers [questions 8 to 10](questions-for-rsz.md#temporary-agency-workers). Not legal advice.

## Q-b0111698-54a8-4b51-91eb-30d7aa7f7e0d

**Agency workers in the payroll file**

**Question** — The payroll week and the payroll file ([ADR 0023](adr/0023-payroll-mappings.md)) include every approved week, including those of workers whose employer is a temporary work agency, who are paid by the agency. Should the file leave out workers whose engagement that week is not with the own company, or mark them, and what do payroll offices expect?

**Status** — Closed on 6 December 2026. **Owner** — Product lead. **Milestone** — Before BC15 is released.

**Evidence that closes it** — A payroll office's or pilot company's answer on whether agency workers' hours belong in their import, and the owner's decision recorded in the decisions register.

**Owner direction** — 3 December 2026: the project owner followed the [analysis](open-questions-analysis-2026-12-03.md#agency-workers-in-the-payroll-file)'s recommendation, recorded as [D-2c7cdeae-f0df-4b54-be57-f22be8c64ba7](decisions-details.md#d-2c7cdeae-f0df-4b54-be57-f22be8c64ba7). The question stays open until its own evidence is in.

**Progress, 5 December 2026** — [analysis](open-questions-analysis-2026-12-05.md#agency-workers-in-the-payroll-file): the company setting of D-2c7cdeae is built. The analysis proposes closing the question on it, with each company confirming its value with its own payroll office at installation; the proposal awaits the owner.

**Progress, 6 December 2026** — [reading of the saved law texts](open-questions-analysis-2026-12-06.md#agency-workers-in-the-payroll-file): partly settled. The agency employs, pays and keeps the pay documents (Act of 24 July 1987, arts. 7, 8 and 10; royal decree of 8 August 1980), so leaving agency workers out of the payroll file fits the law, while the user still reports the hours to the agency (arts. 17 and 19). What a payroll office accepts stays open. Status unchanged.

**Progress, 6 December 2026 (third reading)** — [third reading](legal-analysis-2026-12-06.md#third-reading-texts-the-owner-saved): the royal decree of 26 October 2015 (Gazette 24 November 2015) is saved and makes the PC 124 agency-work agreement of 4 December 2014 generally binding. It changes nothing on the payroll file ([ADR 0038 note](adr/0038-agency-workers.md#note-6-december-2026-third-reading-binding-decree-and-two-more-limits)). Status unchanged.

**Answer** — Closed 6 December 2026: answered by a company choice with a careful default. The agency is the employer, pays the wage and keeps the pay documents (Act of 24 July 1987, arts. 7, 8 and 10), and it owes the construction fund's contributions for the workers it places (PC 124 agreement of 12 September 2013, arts. 1 to 3), so leaving agency workers out of the company's payroll file fits the law. The user still reports their hours to the agency (arts. 17 and 19). The owner decided that the company answers this itself ([D-2c7cdeae](decisions-details.md#d-2c7cdeae-f0df-4b54-be57-f22be8c64ba7), [D-b0225e02](decisions-details.md#d-b0225e02-f75a-4b79-926b-7bbb27b191fe), [ADR 0045](adr/0045-company-choices.md), choice 5): **Settings → Payroll file** leaves them out by default and the Company choices card shows the value. What a payroll office accepts in its import differs per office; each company confirms the setting with its own at installation. Not legal advice.

## Q-d19990ae-18a6-4a67-94b8-1743ee9b496e

**A subcontractor's own view of the snags assigned to its company**

**Question** — BC19's acceptance scenario says a subcontractor's supervisor sees only the snags assigned to their company. A Flie installation serves one company; its supervisors are that company's members, and a subcontractor's people are workers recorded under an employer, mostly without a login. Should a subcontractor's people get a view of their company's snags, and if so, through what: a member role tied to an employer, a read-only link per employer like the customer link of [ADR 0029](adr/0029-customer-access.md), or only the printed list? Tying a person to a company through their engagement would be wrong for temporary agency workers (BC15).

**Status** — Closed. **Owner** — Project owner. **Milestone** — Before BC19's second slice.

**Evidence that closes it** — Pilot companies' answer to how subcontractors receive and close snags today, and a decision recorded in an ADR that keeps one company per installation ([ADR 0002](adr/0002-single-company-installation.md)) and derives access from the authenticated person, never from a request body.

**Answer** — Closed 3 December 2026 by the project owner's choice, recorded as [D-e4a7700a-f366-4336-88dd-3e92f306e139](decisions-details.md#d-e4a7700a-f366-4336-88dd-3e92f306e139) and the [ADR 0040 amendment](adr/0040-snag-list.md#amendment-a-read-only-link-per-subcontractor-accepted-3-december-2026). There is no subcontractor role for now. BC19's second slice is a read-only link per subcontractor and site, made by an administrator, which shows that company's snags there and allows no action. A "subcontractor lead" role, tied explicitly to one employer by an administrator, is reconsidered only if pilots show that subcontractors must act in Flie across features (marking their snags fixed, BC4 references, BC13 deliveries), and then with its own ADR because it changes the access model. A person's company is never derived from their engagement, which would be wrong for temporary agency workers (BC15). Pilot evidence on how subcontractors close snags today is still welcome and would reopen this through that ADR.

## Q-411eada9-d388-4d58-9c13-15f98b6c0d40

**What "one single subcontractor" counts in the declaration-of-works exemption**

**Question** — Art. 31 of the royal decree of 27 December 2007, as amended from 1 January 2014, exempts a contractor "die een beroep doet op één enkel onderaannemer" for works below €5,000 excluding VAT ([legal sources](legal-sources.md#the-declaration-threshold)). When the contractor hires one subcontractor, and that subcontractor hires another, is that one subcontractor (the contractor's direct one) or two (every subcontractor in the chain)? The texts read do not say; RSZ's table counts subcontractors on the contract.

**Status** — Closed on 6 December 2026. **Owner** — Product lead. **Milestone** — Before the declaration-of-works rule ([ADR 0042](adr/0042-declaration-of-works-rule.md)) is released.

**Evidence that closes it** — RSZ's written answer to [question 14](questions-for-rsz.md#declaration-of-works), or a social secretariat's or labour lawyer's reading with its source. Until then the case stays unknown below €5,000; from €5,000 both readings require the declaration.

**Progress, 5 December 2026** — [analysis](open-questions-analysis-2026-12-05.md#one-single-subcontractor): art. 30bis, § 1, 4° (a subcontractor at any stage, directly or indirectly) and § 9 (written about the works) support counting every level, though no text says so in terms. The analysis proposes that reading, which makes the unclear case required; the proposal awaits the owner.

**Progress, 6 December 2026** — [reading of the saved law texts](open-questions-analysis-2026-12-06.md#one-single-subcontractor): not settled. The Act (art. 30bis, § 9 with § 1, 4°) speaks of the works and of subcontractors at any stage; the decree's art. 31 speaks of contractors who call on one subcontractor, which can be read as direct only. Counting every level (D-F) stays the careful reading, not a rule one can quote. Status unchanged.

**Answer** — Closed 6 December 2026: answered by a company choice with a careful default. No saved text says whether "één enkel onderaannemer" in art. 31 of the royal decree of 27 December 2007 counts only the contractor's direct subcontractor or every subcontractor in the chain. The Act speaks of the works and of subcontractors "at any stage" (art. 30bis, § 1, 4° and § 9), which supports counting every level; the decree's wording can be read as direct only. A Flemish premium form read on 6 December 2026 (round 2) repeats the wording without explaining it. The owner decided that the company answers this itself ([D-b0225e02](decisions-details.md#d-b0225e02-f75a-4b79-926b-7bbb27b191fe), [ADR 0045](adr/0045-company-choices.md), choice 1): **Settings → Company choices** starts on "every level", under which the unclear case below €5,000 is shown as to be declared, and the declaration-of-works rule (version 3) reads the choice. It advises and never blocks. The legal meaning stays unknown. A company that chooses "direct only" should hold RSZ's or a lawyer's written answer; [question 14](questions-for-rsz.md#declaration-of-works) stays on the list for RSZ. Not legal advice.

## Q-a60cf873-cba4-479e-a0d7-af88cf7784fb

**How long receipt photos must be kept as bookkeeping supporting documents**

**Question** — Flie deletes a decided expense receipt, with its photo and history, once the company's photo retention period has passed since the decision: 730 days unless an administrator changes it in **Settings** ([ADR 0037](adr/0037-expense-receipts.md)). A receipt is likely a supporting document for the company's bookkeeping and tax returns, which are probably kept for several years, longer than 730 days. Neither the bookkeeping nor the tax retention period, nor whether a photo kept in Flie can be the kept copy, is recorded in the [legal sources](legal-sources.md); this is a research note, not law. No user step is added: the receipt flow and the retention run are unchanged.

**Status** — Closed on 6 December 2026 (recorded on 4 December 2026). **Owner** — Product lead. **Milestone** — Before expense receipts are used in production.

**Next step** — Record the instrument and article that set how long bookkeeping supporting documents and tax records are kept, with their effective dates, and an accountant's answer on whether a digital photo replaces the paper receipt. Until then, the company keeps its originals with its accountant as before, or sets a longer photo retention in **Settings**. If the period proves longer than photos need, decide in an ADR amendment whether receipts get a retention of their own instead of sharing the photos' period.

**Evidence that closes it** — The recorded instruments and the accountant's or tax administration's reading, linked from [REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd](regulations-details.md#reg-5a30188b-8bc3-42d2-917c-918d4c67b5fd).

**Progress** — 5 December 2026 ([legal sources](legal-sources.md#retention-of-invoices-and-supporting-documents-vat-code-economic-law-code-income-tax-code)). The instruments are recorded: Economic Law Code art. III.86 (supporting documents seven years, "in origineel of in afschrift"; three years for documents that prove nothing towards third parties), VAT Code art. 60, §§ 3 and 4 (invoices, contracts, order, delivery and payment documents, seven years from 1 January after their date) and Income Tax Code art. 315 (until the end of the seventh year after the taxable period). The 730-day default is shorter than all three. A separate retention for decided receipts, with these periods shown as reference text next to the settings, is proposed to the owner as an amendment to ADRs 0012 and 0037; no default changes until decided. Still open: an accountant's answer whether a receipt photo kept in Flie is the kept copy, and whether an accepted work order with the customer's signature is a delivery document under art. 60, § 4. Where invoices may be stored is a separate question, [Q-e5a4fab2-cbdb-4c24-9838-359b0f65b73d](#q-e5a4fab2-cbdb-4c24-9838-359b0f65b73d).

**Progress, 5 December 2026** — [analysis](open-questions-analysis-2026-12-05.md#how-long-receipt-photos-are-kept): the copies show that seven years was restored by the Act of 18 December 2025 after ten years from 1 January 2023. The analysis proposes a separate receipts retention of 8 years by default and leaving whether the photo is the kept copy to a pilot's accountant; the proposal awaits the owner.

**Progress, 5 December 2026 (setting built)** — The owner accepted a retention setting of its own for decided receipts (checklist item 32), corrected after the AI second reading, and it is built locally ([ADR 0037 amendment](adr/0037-expense-receipts.md#proposed-amendment-a-retention-setting-for-decided-receipts-5-december-2026)): **Settings → Record retention** has **Keep decided expense receipts for**, whole years from 1 to 30, **seven by default**, per ADR 0037. A receipt is deleted with its photo and audit events after 31 December of that many years after the year it was decided, so one approved in 2026 is kept until 31 December 2033; work-order photos keep their own period (migration `0063`). The reference text says Flie keeps a working copy, that the paper or original stays with the accounts, to set eight years for a financial year that is not the calendar year, and that receipts for the company's own building may need fifteen or twenty-five years (law check, 5 December 2026: verified for a company that deducted VAT on immovable capital goods: fifteen years for the documents on the operations of art. 9, § 2, second paragraph, and twenty-five years for those of art. 9, § 3, royal decree no. 3, art. 11, § 4, `vat-royal-decree-3-art-11`). This answers the question of a separate period. It stays open only for the default: the analysis proposes eight years (D-K), not decided by the owner. Whether a photo is the kept copy stays with each company's accountant.

**Progress, 5 December 2026 (reference text next to work orders and photos)** — The owner accepted the [ADR 0012 amendment](adr/0012-record-retention.md#proposed-amendment-the-periods-read-in-the-law-shown-next-to-each-setting-5-december-2026) (checklist item 26), and it is built locally: **Settings** shows the reference text on the periods read in the law under **Keep accepted work orders for** and **Keep photos for (days)**, as under the receipt setting. It is advice only; no default changes and any period can be saved. Still open: whether an accepted work order or a photo is a document under VAT Code art. 60, § 4, and which transactions carry fifteen or twenty-five years (royal decree no. 3, arts. 6 and 9, not read).

**Progress, 6 December 2026** — [reading of the saved law texts](open-questions-analysis-2026-12-06.md#how-long-receipt-photos-are-kept): the period is settled at seven years (VAT Code art. 60, § 4, restored retroactively from ten; Economic Law Code art. III.86; Income Tax Code art. 315), so the built seven-year default fits and eight is a margin. A photo in Flie has no legal presumption of being a faithful copy (art. XII.25); whether the tax administration accepts it is unknown. Status unchanged.

**Progress, 6 December 2026 (third reading)** — [third reading](legal-analysis-2026-12-06.md#third-reading-texts-the-owner-saved): the Act of 18 December 2025 is now saved and read. Art. 97 puts "zeven" for "tien" in VAT Code art. 60, § 3 and § 4, first paragraph, for tax chargeable from 1 January 2023 (art. 101); arts. 91 and 92 put "zevende" for "tiende" in Income Tax Code arts. 315 and 315bis from assessment year 2023 (art. 96). The seven years and the built default are confirmed ([ADR 0012 note](adr/0012-record-retention.md#note-6-december-2026-third-reading-the-act-of-18-december-2025)). Status unchanged: whether a photo is the kept copy stays open.

**Answer** — Closed 6 December 2026: the period is answered by the texts, the rest by a company choice with a careful default. Supporting documents are kept seven years: VAT Code art. 60, §§ 3 and 4 (from 1 January after their date), Economic Law Code art. III.86 and Income Tax Code art. 315, with seven restored for ten by the Act of 18 December 2025 (arts. 91, 92 and 97) for tax chargeable from 1 January 2023. Fifteen or twenty-five years apply only to VAT deducted on the company's own buildings (royal decree no. 3, art. 11, § 4). Decided receipts have their own setting, seven years by default counted to 31 December, shown on **Settings → Company choices** ([D-b0225e02](decisions-details.md#d-b0225e02-f75a-4b79-926b-7bbb27b191fe), [ADR 0045](adr/0045-company-choices.md), choice 4; [ADR 0037](adr/0037-expense-receipts.md)); a company whose financial year is not the calendar year sets eight. A photo in Flie is a working copy: no saved text presumes it a faithful copy (Economic Law Code art. XII.25), and Flie is not a qualified electronic archiving service, so the company keeps its originals unless its accountant says otherwise. That last point is the company's to settle with its accountant. Not legal advice.

## Q-ffecc6f5-561d-4cf0-9a89-9155f2253d13

**What the Law of 22 July 2026 changes in building contracts**

**Question** — Justel lists a Law of 22 July 2026 (Gazette 23 September 2026) that amends Civil Code arts. 1787 to 1799, arts. 5 and 6 of the Breyne Act and arts. 3 and 7 of the Act of 31 May 2017 on ten-year liability insurance. The copies in `legal-sources/` predate it ([legal sources](legal-sources.md#housing-contracts-and-ten-year-insurance-breyne-act-civil-code-act-of-31-may-2017)). What does it change, and from when? The royal decrees under the Breyne Act (the renovation threshold, price revision and security amounts) were not read either. *Note added on 6 December 2026:* the published text shows the law repeals old arts. 1787 to 1799 and 2270 and replaces them with Civil Code Book 7 (art. 45), so "amends" above is too weak; the question is kept as it was asked.

**Status** — Closed on 6 December 2026 (recorded on 5 December 2026). **Owner** — Product lead. **Milestone** — Before any contract, acceptance or quotation feature cites these articles.

**Next step** — The owner saves the Law of 22 July 2026 and the current consolidated texts in a browser and adds them with `node scripts/legal-sources.ts add`; then a person rechecks every article reference in the construction plan and [REG-600e2dda-9c52-4d23-9743-554e20fddcca](regulations-details.md#reg-600e2dda-9c52-4d23-9743-554e20fddcca).

**Evidence that closes it** — The copy and its hash in the [legal sources](legal-sources.md), with the changed articles and their effective dates recorded.

**Progress, 5 December 2026** — [analysis](open-questions-analysis-2026-12-05.md#what-the-law-of-22-july-2026-changes): read in the parliamentary text (Chamber DOC 56 0743/009; the Gazette text was not compared): the law repeals Civil Code arts. 1787 to 1799 and 2270 and replaces them with Book 7 from 1 September 2027, and earlier contracts stay under the old articles. The analysis proposes citing by contract date once the text is saved; the proposal awaits the owner.

**Progress, 5 December 2026, second reading** — [legal sources](legal-sources.md#breyne-guarantees-and-acceptance-royal-decree-of-21-october-1971): the royal decree under the Breyne Act named in the question is now read (text to 28 September 2012): renovation is covered only in a contract that transfers ownership, with works of at least 80% of the sale price and above €18,600 (art. 1, § 5); the 5% deposit and the completion guarantee are proved within 30 days (arts. 3 and 4). The Law of 22 July 2026 and any later version of the decree are still not saved. Status unchanged.

**Law check, 5 December 2026** — The Law of 22 July 2026 is now saved (`civil-code-book-7-act-2026`, Gazette 23 September 2026) and the earlier reading is confirmed against it: art. 45 repeals Civil Code arts. 1787 to 1799 and 2270 among others; arts. 38 and 39 amend arts. 3 and 7 of the insurance Act; arts. 41 and 42 amend Breyne arts. 5 and 6; art. 49 keeps the old rules, unless the parties agree otherwise, for acts and facts from before entry into force and their future effects; art. 50 brings it into force on the first day of the twelfth month after publication, which Justel gives as 1 September 2027. Later versions of the Breyne decree remain unsaved. Status unchanged: the owner's decision is still open.

**Progress, 6 December 2026** — [reading of the saved law texts](open-questions-analysis-2026-12-06.md#what-the-law-of-22-july-2026-changes): the published text (Gazette of 23 September 2026) is saved and read: in force 1 September 2027 (art. 50); arts. 1787 to 1799 and 2270 are repealed, not amended (art. 45); the transitional rule (art. 49) goes by the date of the legal act, unless the parties agree otherwise. Amendments and subcontracts across the date are unknown; old art. 1793's written consent for extras has no Book 7 counterpart found.

**Answer** — Closed 6 December 2026 by [D-3d147970-9957-4d08-84c1-506cae6512f2](decisions-details.md#d-3d147970-9957-4d08-84c1-506cae6512f2). Flie cites building-contract law by the date the contract was concluded and states no legal effect of a signature, acceptance or handover.

## Q-89d39355-56ff-4e16-8cec-2414df53de89

**The start date of the cleaning presence registration**

**Question** — Flie's cleaning rule version and ADRs 0017 and 0025 start the cleaning presence registration on 1 September 2024. Art. 48 of the Programme Act of 26 December 2022 says the chapter "treedt in werking op de door de Koning bepaalde datum, en uiterlijk op 1 januari 2024" ([legal sources](legal-sources.md#cleaning-presence-registration-programme-act-of-26-december-2022)). Which instrument set the date, and is 1 September 2024 the date the duty applied, a practical start announced by RSZ, or a mistake? Art. 49 of the same act, on a date still to be set, will also remove the declaration thresholds for cleaning.

**Status** — Closed on 6 December 2026 (recorded on 5 December 2026). **Owner** — Compliance lead. **Milestone** — Before the cleaning rule is described as validated in a release.

**Next step** — Find the royal decree that set the date on Justel, or ask RSZ ([question 15](questions-for-rsz.md#cleaning)). Until then the code is not changed and the cleaning rule version's start is treated as unverified in the register.

**Evidence that closes it** — The instrument and its effective date recorded in [REG-2c4bad74-a7af-4510-89b3-81d0c6065a48](regulations-details.md#reg-2c4bad74-a7af-4510-89b3-81d0c6065a48), and, if it differs, a new rule version from the right date.

**Progress, 5 December 2026** — [analysis](open-questions-analysis-2026-12-05.md#the-start-of-the-cleaning-registration): an official deliberation of the Information Security Committee names the royal decree of 15 May 2024 executing arts. 24, 25, 31 and 37 of the Programme Act; the decree itself is not read and its Gazette date (3 June 2024) comes from a secondary source (superseded by the next note: the decree is now saved and read). The analysis proposes that the owner saves the Gazette copy and then closes the question; that awaits the owner.

**Progress, 5 December 2026, later** — The project owner saved the royal decree of 15 May 2024 (`cleaning-attendance-royal-decree-2024`, Gazette of 3 June 2024, no. 2024200512). Its art. 13 brings it into force on 1 September 2024, the date Flie's cleaning rule uses, so no code change is needed. It executes arts. 24, 25, 31 and 37 (the means of registration, the data and their timing), not art. 48, so it records when the registration could be made as the Act requires rather than a date set under art. 48 ([legal sources](legal-sources.md#cleaning-presence-registration-programme-act-of-26-december-2022)). The question stays open for the owner's decision D-D ([checklist item 56](owner-decisions.md#3-decisions-from-the-open-questions-analysis)) and a specialist's confirmation.

**Progress, 6 December 2026** — [reading of the saved law texts](open-questions-analysis-2026-12-06.md#the-start-of-the-cleaning-registration): settled as far as a desk review can. Justel's notes under Social Penal Code arts. 137/3 and 137/4 give 1 January 2024 for the chapter, no decree was made under art. 48, and the royal decree of 15 May 2024 made the registration possible from 1 September 2024 (art. 13). Art. 49 is still not in force.

**Answer** — Closed 6 December 2026 by [D-f3eae8fb-626e-410e-b9b2-6cd79af3f2e2](decisions-details.md#d-f3eae8fb-626e-410e-b9b2-6cd79af3f2e2). The chapter was in force on 1 January 2024; the registration could be made as specified from 1 September 2024, the date Flie's cleaning rule uses. No rule version changes.

## Q-e5a4fab2-cbdb-4c24-9838-359b0f65b73d

**Where invoices may be stored**

**Question** — VAT Code art. 60, § 2 has invoices stored in Belgium unless they are kept electronically with full online access from Belgium ([legal sources](legal-sources.md#retention-of-invoices-and-supporting-documents-vat-code-economic-law-code-income-tax-code)). Does an installation on the company's own Cloudflare account, or on the Node.js host with S3-compatible storage, meet that condition, so that issued and received invoices kept in Flie need not be stored on Belgian territory? What must the company be able to show?

**Status** — Closed on 6 December 2026 (recorded on 5 December 2026). **Owner** — Product lead with an accountant. **Milestone** — Before invoicing (B3, B4) stores invoices.

**Next step** — An accountant's or FOD Financiën's reading of art. 60, § 2, recorded with its source.

**Evidence that closes it** — That reading, linked from [REG-019a5498-2f02-43db-8529-6529811af2ee](regulations-details.md#reg-019a5498-2f02-43db-8529-6529811af2ee), and a note in the deployment guide if it sets a condition on where data is kept.

**Progress, 5 December 2026** — [analysis](open-questions-analysis-2026-12-05.md#where-invoices-may-be-stored): art. 60 § 2 and FOD Financiën's e-invoicing page ask for full online access in Belgium, not Belgian disks. The analysis proposes that Flie is not the legal invoice archive and that the deployment guide recommends Cloudflare's `eu` jurisdiction, which can only be set at creation; the proposal awaits the owner.

**Progress, 6 December 2026** — [reading of the saved law texts](open-questions-analysis-2026-12-06.md#where-invoices-may-be-stored): partly settled. VAT Code art. 60, § 2, asks for full online access from Belgium, no notice and no EU location; art. 315 of the Income Tax Code fixes a place at the taxpayer's premises unless the administration allows otherwise, and art. 315bis is not saved. The `eu` jurisdiction is a GDPR choice. Status unchanged.

**Answer** — Closed 6 December 2026: answered by the text for VAT and by a company choice with a careful default. VAT Code art. 60, § 2 lets invoices be stored electronically outside Belgium when full online access from Belgium is guaranteed and they are produced on request without undue delay; it asks for no notice and no EU location. An installation on the company's own Cloudflare account, or on the Node.js host, can meet that; what the company must be able to show is that access. By default Flie is not the invoice archive and holds working copies. A company that wants it can switch the archive on in **Settings → Company choices** ([D-b0225e02](decisions-details.md#d-b0225e02-f75a-4b79-926b-7bbb27b191fe), [ADR 0045](adr/0045-company-choices.md), choice 6): the invoice files Flie stores are then kept seven years from 1 January after their date and can be exported for a period with their checksums. The [company deployment guide](company-deployment.md) says to choose the EU jurisdiction when the storage is created, for the GDPR and not for VAT, and that it cannot be changed later. Left to the company's accountant: Income Tax Code art. 315 names the taxpayer's premises as the place for books and documents unless the administration allows otherwise, and art. 315bis is not saved, so a company that makes Flie its only archive confirms that first. A scan of a paper invoice stays a working copy. Recorded in [REG-019a5498](regulations-details.md#reg-019a5498-2f02-43db-8529-6529811af2ee). Not legal advice.

## Q-98f06965-9fd5-424c-9d6c-6769fd087803

**Which works the Welfare Act's prior declaration covers**

**Question** — Art. 30bis, § 1, 1°, b) of the Act of 27 June 1969 adds to the declaration of works "de andere werken die het voorwerp moeten zijn van een voorafgaande aangifte" under the Welfare Act, and § 9 denies them the thresholds. Flie's rule reads these as the sites that need a prior notice under art. 45 of the royal decree of 25 January 2001. The Welfare Act's own *voorafgaande aangifte* is art. 6ter, whose third paragraph lets the King name the cases where it is required for safety and health ([legal sources](legal-sources.md#the-prior-notice-for-construction-sites)). Does any royal decree under art. 6ter exist, and which works does it name?

**Status** — Closed on 6 December 2026 (recorded on 5 December 2026). **Owner** — Compliance lead. **Milestone** — Before the declaration-of-works rule ([ADR 0042](adr/0042-declaration-of-works-rule.md)) is described as checked by a specialist.

**Next step** — Search Justel for decrees executing art. 6ter, or a specialist's reading. Until then the rule keeps its reading, which can only say "required" more often.

**Evidence that closes it** — The decree and its effective date, or a specialist's written reading that none exists, recorded in [REG-8bdcdf61-234c-4ec6-9741-8523cefe7819](regulations-details.md#reg-8bdcdf61-234c-4ec6-9741-8523cefe7819).

**Progress, 5 December 2026** — [analysis](open-questions-analysis-2026-12-05.md#works-covered-by-the-welfare-acts-prior-declaration): the explanatory memorandum of the Act of 8 December 2013 (Chamber DOC 53 3053/001) is said to name the notices meant (law check, 5 December 2026: not verified: the memorandum is not in a saved text): hyperbaric work, ionising radiation in a controlled zone, hydrogen cyanide and asbestos, and listed biological agents. No decree titled as executing art. 6ter was found. The analysis proposes closing on that reading; the proposal awaits the owner.

**Progress, 6 December 2026** — [legal sources](legal-sources.md#presence-registration-act-of-8-december-2013-and-chamber-doc-53-3053001-read-6-december-2026): Chamber DOC 53 3053/001 is now saved and read, so the note "not verified" above is settled, with two corrections of detail. On art. 3 (pp. 11 and 12) the memorandum names as the welfare declarations brought under art. 30bis both the notice before a site opens under art. 45 of the royal decree of 25 January 2001 and, "bijvoorbeeld", notices under other welfare decrees: diving under the royal decree of 23 December 2003 on hyperbaric work, outside workers in a controlled zone with ionising radiation (royal decree of 25 April 1997), chemicals "zoals waterstofcyanide en asbest" (royal decrees of 11 March 2002 and 16 March 2006) and certain biological agents (royal decree of 4 August 1996). On art. 2 (pp. 9 and 10) it counts the art. 45 notice works among the works in immovable property of the VAT decree. The list is given as examples, a memorandum is not law, the decrees it names are not saved, and it names no decree under art. 6ter. The question stays open.

**Progress, 6 December 2026** — [reading of the saved law texts](open-questions-analysis-2026-12-06.md#works-covered-by-the-welfare-acts-prior-declaration): partly settled. Art. 6ter only enables the King, and no decree under it is saved; art. 30bis, § 7, c), makes whoever owes the welfare notice the declarant for b) works. The memorandum's five cases are examples ("bijvoorbeeld"); the saved Code confirms current notices only for asbestos (art. VI.3-27) and biological agents (art. VII.1-77).

**Answer** — Closed 6 December 2026 by [D-d02f462a-2f0a-4ef9-ba3e-bc243e03d0ed](decisions-details.md#d-d02f462a-2f0a-4ef9-ba3e-bc243e03d0ed). The "other works" are read as the prior notices of other safety rules; hyperbaric work, ionising radiation and hydrogen cyanide are shown as unknown with a next step. Not validated by a specialist.

## Q-f3643870-6cd7-4451-992a-17dfcad015cf

**The start date of the Flemish written-statement duty in the chain**

**Question** — Flemish art. 12/4 of the Act of 30 April 1999, inserted by the decree of 23 December 2016 and amended by art. 6 of the decree of 27 October 2023, makes a contractor liable for its direct subcontractor's illegal employment of third-country nationals unless it holds a written statement. Justel's consolidated Act gives 1 January 2025 for art. 6; the Flemish government decision of 26 April 2024, art. 2, puts the same article into force on 1 January 2026 ([legal sources](legal-sources.md#flemish-chain-liability-read-5-december-2026-third-reading)). Which date applies?

**Status** — Closed again on 8 December 2026 (closed on 6 December 2026, reopened and settled on 8 December 2026). **Owner** — Compliance lead. **Milestone** — Before [BC4](belgian-construction-plan.md#ticket-bc4)'s Flemish chain check shows a start date; until then Flie shows both.

**Next step** — Read the decree of 27 October 2023 as published, its own entry-into-force article, and the Flemish Social Inspection's guidance, or ask the inspection.

**Evidence that closes it** — The text that fixes the date, recorded in [REG-780d9ef1-f339-41fe-8732-1c158757b304](regulations-details.md#reg-780d9ef1-f339-41fe-8732-1c158757b304). Both dates are past, so only contracts of 2025 are affected.

**Progress, 6 December 2026** — [legal sources](legal-sources.md#flemish-due-diligence-decision-of-24-october-2025-read-6-december-2026): the Flemish government decision of 24 October 2025 is saved and read. It amends art. 79/1, replaces art. 79/2 and adds art. 79/3 from 1 January 2026 (arts. 3 to 6); its preamble says the decree of 27 October 2023 introduced the due-diligence duty and the decree of 27 June 2025 limits it to risk sectors and extends it to the professional principal. It gives no date for the written-statement duty of art. 12/4, so the question stays open; the decree of 27 October 2023 as published is still the text needed.

**Answer** — Closed 6 December 2026. The decree of 27 October 2023 as published is saved and read. Its art. 15 lets the Flemish Government set the date for art. 6, and the Flemish government decision of 26 April 2024 (Gazette 4 June 2024), art. 2, sets it at **1 January 2026**; Justel's page for the decree names that decision as the one bringing art. 6 into force. The 1 January 2025 in Justel's consolidated Act is a footnote and rests on no saved decree or decision. Art. 6 amends art. 12/4, which the decree of 23 December 2016 inserted from 1 January 2017: from 1 January 2026 the contractor escapes the penalty only with a written statement and due diligence together. The decree of 27 June 2025 changed the same article again from the same day. When [BC4](belgian-construction-plan.md#ticket-bc4)'s Flemish chain check is built, it shows 1 January 2026. Not in a saved text: the Flemish wording of the exemption before 2026, and the Gazette image of 4 June 2024. Recorded in [REG-780d9ef1-f339-41fe-8732-1c158757b304](regulations-details.md#reg-780d9ef1-f339-41fe-8732-1c158757b304). Not legal advice.

**Note, 6 December 2026 (fifth reading)** — [fifth reading](legal-analysis-2026-12-06.md#fifth-reading-texts-the-owner-saved): the decree of 27 October 2023 was read again and the answer stands. The exact wording of art. 15 is "Artikel 6, 8, 2°, en artikel 14 treden in werking op een datum die de Vlaamse Regering vaststelt", and art. 7 enters into force on 1 January 2024. Art. 7 was not recorded before: it adds an administrative fine of €50 to €500 for an employer who ends a foreign national's employment contract, or significantly changes the working conditions, and wilfully does not tell the competent authority in writing ([REG-780d9ef1-f339-41fe-8732-1c158757b304](regulations-details.md#reg-780d9ef1-f339-41fe-8732-1c158757b304)). The question stays closed.

**Reopened, 8 December 2026** — The Belgian Official Gazette of 4 June 2024 is now saved as an excerpt (`flemish-foreign-workers-amendment-2024-04-26-gazette`, PDF pages 33 to 36, [legal sources](legal-sources.md)). As first published, art. 2 of the Flemish government decision of 26 April 2024 reads "De volgende regelgevende teksten treden in werking op 1 januari 2025" (French: "entrent en vigueur le 1er janvier 2025"), naming arts. 6 and 8, 2° of the decree of 27 October 2023 and the decision itself. That is Justel's date. The answer of 6 December 2026 relied on the Vlaamse Codex copy of the decision, whose art. 2 is a version starting 1 January 2026 (publisher version 1504348) and reads 1 January 2026. No saved text amends art. 2, so the archive cannot say whether a later decision moved the date or the Codex record is wrong. Under [D-047877e9-2593-41f5-8123-bc55b8264a28](decisions-details.md#d-047877e9-2593-41f5-8123-bc55b8264a28) this is a conflict between sources: Flie shows both readings with their sources, the default is the published text's **1 January 2025**, and the company's administrator sets the date it applies after consulting its own advisor. Only appointments during 2025 are affected; from 1 January 2026 the later wording of art. 12/4 (decree of 27 June 2025) applies under either reading. Propositions [lk-d2df6b36-f254-49c8-910c-e4cbe8dfa882](legal-knowledge/propositions/lk-d2df6b36-f254-49c8-910c-e4cbe8dfa882.json), [lk-2542192b-616d-48ce-aa0a-c893107bb971](legal-knowledge/propositions/lk-2542192b-616d-48ce-aa0a-c893107bb971.json) and [lk-261193a7-00e0-47cc-a040-54a927cfaccc](legal-knowledge/propositions/lk-261193a7-00e0-47cc-a040-54a927cfaccc.json) cite the Gazette. **Next step** — Find a Flemish government decision amending art. 2 of the decision of 26 April 2024 (Codex amendment history or Justel), or ask the Flemish Social Inspection which date it applies. **Evidence that closes it** — An archived amending decision, or the inspection's written answer.

**Closed again, 8 December 2026** — The Codex relation "Gewijzigd bij" of art. 2 led to the Flemish government decree of 20 December 2024 (Gazette 10 January 2025, p. 1524, numac 2025000043), now saved as `flemish-foreign-workers-amendment-2024-12-20`. Its art. 1 replaces "2025" by "2026" in art. 2 of the decree of 26 April 2024; its art. 2 puts it into force on 31 December 2024; its preamble gives the reason: the scope set in the decree and the reporting application would not be ready on 1 January 2025. So the published 1 January 2025 never took effect, and **1 January 2026** is the date, as the answer of 6 December 2026 said. Justel's 1 January 2025 does not reflect the postponement. This is no longer a conflict for the company to settle; conflict 23 in [Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d](#q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d) is settled. When [BC4](belgian-construction-plan.md#ticket-bc4)'s Flemish chain check is built, it shows 1 January 2026. The three propositions cite the decree of 20 December 2024. Not legal advice.

## Q-a22aa6df-29c0-48ee-ac27-cb830168ff0c

**The construction bad-weather day: once per stop, and how the fund pays its half**

**Question** — The royal decree of 16 December 1981 lets the employer pay half the normal wage for the hours lost on a day a worker started and was then stopped by bad weather, when the construction workers' Fonds voor Bestaanszekerheid pays the complement (arts. 1bis and 2). The royal decree of 10 June 2001, art. 23, 3°, calls it the "first day of bad weather"; the 1981 decree does not say "first day" ([legal sources](legal-sources.md#bad-weather-wages-in-construction-royal-decree-of-16-december-1981)). Does it apply once per stop or on each such day, how does the fund pay the complement, and how does a mixed-activity company know whether its normal activity is on the decree's list?

**Status** — Open, recorded on 5 December 2026. **Owner** — Payroll lead with the social secretariat. **Milestone** — Before [BC6](belgian-construction-plan.md#ticket-bc6)'s payroll label is built.

**Next step** — Save the particular PC 124 agreements that set the fund's bad-weather benefits (statutes, art. 5), the stamps agreement of 12 September 2013 (117345/CO/124000) and the implementing decree Justel lists for the 1981 decree. The statutes themselves were saved and read on 6 December 2026.

**Evidence that closes it** — Those texts read and recorded in [REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd](regulations-details.md#reg-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd), or a payroll office's written practice. Until then Flie labels the day for the payroll office and shows no amount.

**Progress, 6 December 2026** — [legal sources](legal-sources.md#construction-workers-fund-statutes-and-stamps-read-6-december-2026): the fund's statutes (agreement of 30 June 2016, amended on 19 March 2026) and the stamps agreement of 14 February 2019 are saved and read. The statutes list the benefits, among them a special allowance for workers made unemployed by frost or lasting snow and the bad-weather and loyalty stamps (art. 4, § 1, 2° and 9°), and leave who gets them and how to particular agreements made binding by royal decree (art. 5). They do not mention the complement of art. 2 of the 1981 decree. The 2019 agreement only amends, for foreign employers, the stamps agreement of 12 September 2013 (117345/CO/124000), which is not saved. None of the three parts of the question is answered; the next step is now those particular agreements, the 2013 stamps agreement and the implementing decree of the 1981 decree.

**Progress, 6 December 2026 (round 2)** — The stamps agreement of 12 September 2013 (117345/CO/124), the fund's allowances agreement of 5 February 2026 (199120/CO/124) and the special frost allowance agreement of the same day (199118/CO/124) are saved and read. None mentions the complement of art. 2 of the 1981 decree. The fund pays per day only for days of temporary unemployment (frost and construction allowances); its one other bad-weather benefit is the stamp, 2% of the year's gross wage, paid once a year around 1 May and owed only by employers that RSZ classes under construction codes 024 (category A) or 054 (category B) (2013 agreement, arts. 3, 10, 11 and 23). Read together, the fund's half is most likely that yearly stamp and not a payment per stopped day, and a mixed-activity company finds its answer in its RSZ code; both are inferences, and the agreement of 5 July 2001 that defines the codes is not saved. Whether the half wage applies once per stop or on each such day is still in no text. The royal decree of 3 May 1999 now saved (1999-05-03/64) defines the normal wage after a missing bad-weather notice; the decree that amended the 1981 decree is its neighbour 1999-05-03/63, not saved. Flie keeps labelling the day and showing no amount. Still needed: a payroll office's written practice, the 2001 contributions agreement and the royal decree 1999-05-03/63. Status unchanged.

**Progress, 6 December 2026 (fifth reading)** — [fifth reading](legal-analysis-2026-12-06.md#fifth-reading-texts-the-owner-saved); details in [REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd](regulations-details.md#reg-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd). The round-2 note above is confirmed and gains two points from the allowances agreement of 5 February 2026 (199120/CO/124). Where Constructiv pays no allowance for a day of temporary unemployment, the employer itself pays the worker the legal allowance, at least €2 a day, on an attestation from the worker's payment institution (art. 14, c)). And Constructiv reclaims construction allowances from the employer above 24 days of bad-weather unemployment, or 24 days of economic unemployment, in a service year (art. 12). Neither is the complement of art. 2 of the 1981 decree, which still appears in no saved text. The King's definition of normal wage after a missed bad-weather notice is now saved (royal decree of 3 May 1999: seven days at the normal wage, then capped at the unemployment ceiling). No binding decree for the 2013 or 2026 agreements is in the copies. Status unchanged: open.

## Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d

**Conflicts between law texts and official guidance found in legal research P1-021 to P1-030**

**Status** — Open. **Owner** — Each company's administrator with its own advisor, under [D-047877e9-2593-41f5-8123-bc55b8264a28](decisions-details.md#d-047877e9-2593-41f5-8123-bc55b8264a28); the project keeps the record. **Resolution** — A conflict closes when an archived legal instrument settles it. An authority's written answer is recorded as a further reading and may settle the company's practice, but the default value changes only with a legal instrument; guidance never overrides a law text.

**Progress, 8 December 2026** — Six cross-check rounds of legal research P1-021 to P1-025 recorded `Contradiction:` lines; after the Fable review, 54 limitation lines beginning with "Contradiction" remain, in 38 of its 184 propositions ([cross-check page](legal-knowledge/research-results/p1-021-025-cross-check.md)). Most of them compare a bill, explanatory memorandum, committee report or older text with the enacted or later text; those are history, not conflicts, and are left out here. The rest reduce to the rows below. Kinds: *company value* (Flie's behaviour depends on it, the company provides the value), *company value if built* (only once Flie has the feature that uses it), *documentation only*, *settled for Flie* (an owner decision already covers it).

| # | Conflict | Readings and sources | Kind | Elsewhere |
|---|---|---|---|---|
| 1 | Start of registration at each arrival and departure (Check in and out at work), and of Catena, for works in immovable property | Law: 1 January 2027 (royal decree of 16 September 2026, art. 8; Programme Act of 30 May 2026, arts. 129 and 131). Official guidance: 1 April 2027 for both (RSZ notice of 30 July 2026, repeated on the Checkinatwork citizen page and the Working in Belgium page; RSZ employer and "who" pages; Catena FAQ; Beswic news of 9 October 2026). Private commentary (Liantis) says the same. No archived instrument sets 1 April 2027. | Company value (already configurable) | [D-e2e3ebc9-92b2-4b85-a6f2-cc1fa0a29bdc](decisions-details.md#d-e2e3ebc9-92b2-4b85-a6f2-cc1fa0a29bdc), [RSZ 5](questions-for-rsz.md#the-start-date-of-check-in-and-out-at-work) |
| 2 | Start of the presence registration for cleaning and maintenance | *Not a conflict (corrected after the Fable review).* The chapter entered into force on the date set by the King and at the latest on 1 January 2024 (Programme Act of 26 December 2022, art. 48, "uiterlijk op 1 januari 2024"); no commencement decree is archived, and the Justel annotations giving 1 January 2024 reflect that latest date. The registration means exist from 1 September 2024 (royal decree of 15 May 2024, art. 13, a law text that RSZ's page follows). Two dates for two different things; how the duty operated between them is unresolved, but the period is past. | Settled for Flie | [D-f3eae8fb-626e-410e-b9b2-6cd79af3f2e2](decisions-details.md#d-f3eae8fb-626e-410e-b9b2-6cd79af3f2e2), [RSZ 15](questions-for-rsz.md#cleaning) |
| 3 | Declaration-of-works thresholds (€30,000 / €5,000) for cleaning | *Not a conflict (corrected after the Fable review).* Art. 49 of the Programme Act of 26 December 2022 would remove them for cleaning, but its art. 52 leaves its start to the King and no such decree is archived (Justel: "Inwerkingtreding : onbepaald"). RSZ applying the thresholds matches the law in force. | Settled for Flie | [D-f3eae8fb-626e-410e-b9b2-6cd79af3f2e2](decisions-details.md#d-f3eae8fb-626e-410e-b9b2-6cd79af3f2e2), [RSZ 15](questions-for-rsz.md#cleaning) |
| 4 | Start of the RSVZ withholding on invoices | Justel annotation: art. 15/1 of royal decree no. 38 in force 1 July 2024; no archived text sets a later start, and the instrument some sources assume (`rsvz-withholding-start-2026-10-30`) is unconfirmed. Official guidance: warning letters from 1 October 2026, withholding from 30 October 2026 (RSVZ page); RSVZ's press release says "end of October". Private commentary (Liantis, OECCBB, Securex, DLPA) agrees with 30 October. | Company value, default *unknown* (an annotation is not a law-text value) | [RSVZ 18](questions-for-rsz.md#withholding-on-invoices) |
| 5 | Debts under court dispute in the RSVZ withholding | Law: art. 15/1, § 1, 5° of royal decree no. 38 has no such exception. RSVZ's press release of 28 September 2026 excludes them; RSVZ's archived page does not mention them. Which debts count is decided in RSVZ's database; the payer reads the status. | Documentation only (corrected after the Fable review) | [RSVZ 19](questions-for-rsz.md#withholding-on-invoices) |
| 6 | Late or fictitious affiliation fines in the RSVZ debts | RSVZ's own page says they will be counted "in een latere fase"; DLPA (private commentary) counts them now. Private commentary against official guidance, not a conflict between legal sources. | Documentation only | — |
| 7 | Flexi-job income-tax exemption limit | *Withdrawn as a conflict after the Fable review; unsettled.* Art. 19 of the Act of 18 December 2025 sets €8,955; its art. 20 takes art. 38, § 1, 29° out of the list in art. 178, § 5, 1° WIB 92, into which the Programme Act of 22 December 2023 had put it. Art. 178 is not archived. If that list holds the amounts that are not indexed, as the reviewer reads it, €8,955 is now an indexed base amount and the Belcotax figures (€18,000, €18,440) are probably its indexed values. The research had read it the other way. | Company value if built; archive art. 178 first | [FOD Financiën 20](questions-for-rsz.md#questions-for-fod-financien) |
| 8 | €800,000 on FOD Financiën's overtime page | *Not a conflict (corrected after the Fable review).* The page reports the social-law threshold for an electronic attendance registration as €800,000; the law changed it to €500,000 from 1 March 2016 (royal decree of 15 February 2016). The page itself says a voluntary registration below the threshold also gives the tax benefit, and still speaks of 50 extra hours. The page is out of date. | Documentation only | [FOD Financiën 21](questions-for-rsz.md#questions-for-fod-financien) |
| 9 | Binding effect of the PC 124 agreement of 15 October 2026 excluding flexi-jobs on sites | An open legal question, not a conflict between sources. No royal decree takes the exclusion in or makes the agreement generally binding. Liantis (private commentary of 2 October 2026, before the agreement, not naming PC 124) says RSZ cannot check a sector-only exclusion and will accept the declaration, but that the employer "moet … in principe wel naleven". | Company value if built (yes or no), default *unknown* | — |
| 10 | Date of a royal decree on the flexi-job scope | The Liantis page gives "from 1 October 2026"; the royal decree of 29 November 2026 applies the PC 121 exclusion from 1 January 2027. | Documentation only | — |
| 11 | Dates of the income tax reform Act | The Chamber dossier 56K1243 page gives the Act as 29 July 2026 and the Gazette as 15 July 2026; the official text is signed 15 July and published 29 July 2026. | Documentation only | — |
| 12 | Date of the former flexi-job royal decree | The press release of 22 June 2026 gives it once as 18 April 2026 and once as 18 April 2024; the Act repeals the decree of 18 April 2024. | Documentation only | — |

**Progress, 8 December 2026 (legal research P1-026 to P1-030)** — The research and four completion passes of [P1-026 to P1-030](legal-knowledge/research-results/p1-026-030-completion.md) confirm conflicts 1, 4, 5, 6, 9 and 10 and add the rows below. On conflict 4: the Programme Act of 22 December 2023, which RSVZ names, leaves the start of its withholding chapter to the King, at the latest 1 July 2024 (art. 77, `programme-act-2023-12-22`), so it cannot itself set 30 October 2026; the instrument that does is still not found.

| # | Conflict | Readings and sources | Kind | Question to an authority |
|---|---|---|---|---|
| 13 | Registration in advance from 1 January 2027 | Law: the royal decree of 16 September 2026 repeals advance (anticipatory) registration from 1 January 2027 (arts. 2, 5 and 6, art. 10 repealed; `checkinatwork-amendment-royal-decree-2026-09-16`). Guidance: RSZ's Checkinatwork citizen page, saved 8 December 2026, still offers registration in advance; Liantis (commentary) says the current system runs until 31 March 2027. | Company value, together with conflict 1 | [RSZ 5](questions-for-rsz.md#the-start-date-of-check-in-and-out-at-work) |
| 14 | Overtime in construction with a registration system, income 2026 | Law: for overtime performed from 1 January 2026, 180 hours apply to every eligible employer without a registration condition; the registration condition stays only for the 280 hours of road and rail works (Act of 15 July 2026, arts. 47 to 49; art. 275^1 and art. 154bis CIT 92, income 2026). Guidance: the Belcotax-on-web brochures for income 2026 and the pre-opening brochure of 3 November 2026 keep a separate field 2.176 for construction with a registration system, without a reason. | Company value, only if Flie marks overtime for the exemption | [FOD Financiën 22](questions-for-rsz.md#questions-for-fod-financien) |
| 15 | Retention of part-time records | Law: the Programme Act of 22 December 1989, art. 167, keeps the documents until five years after the end of the month following the quarter of the last entry. Guidance: FOD WASO's part-time pages say five years. | Company value, only if Flie's retention of these records is set from this period; the default is the law text's longer period | — |
| 16 | Keeping the part-time schedule notice | Law: art. 159, fourth paragraph, of the Programme Act of 1989 (from 1 January 2024) lifts the duty to keep the notice where the work rules can be consulted and a presence-registration system stores the data in RSZ's database. Guidance: FOD WASO's pages state the duty without that exception. | Documentation only | — |
| 17 | Threshold boundary of the RSVZ withholding | Law: art. 15/1 of royal decree no. 38 excludes social debts of not more than the threshold ("niet meer dan"), so a debt equal to it does not count. Guidance: RSVZ's press release speaks of debts below the threshold ("onder de drempel"). | Documentation only (Flie reads the status, it does not compute the debt) | — |
| 18 | Base of the RSVZ fine for not withholding | Law: art. 17bis, § 1quinquies of royal decree no. 38 takes the amount to be withheld under art. 15/1, § 6, which excludes VAT. Guidance: RSVZ's web page on the withholding speaks of 15% of the total invoice amount (corrected by the second-reader check: not the press release). | Documentation only (Flie computes no fines) | — |
| 19 | Repeat fine for not withholding | Law: art. 17bis, § 2/1 says a doubled fine may ("kan") be imposed for a repeat within one year. DLPA (commentary) says it is ("wordt") doubled, without the one-year window. | Documentation only | — |
| 20 | Rates of the overtime exemption | Law: art. 275^1 CIT 92 gives 24.75%. Guidance: FOD Financiën's undated page on overtime in works in immovable property still gives 32.19% and 41.25%. | Documentation only (Flie computes no withholding tax) | — |
| 21 | Who sees which presence registrations | Law: art. 14 of the royal decree of 11 February 2014 lets contractors consult who is registered on the site. Guidance: since 13 August 2026 RSZ shows each contractor only its own staff and its own subcontractors' registrations, citing the GDPR. | Documentation only (Flie does not operate RSZ's consultation) | — |
| 22 | Wording of the part-time recording means | Law against law: art. 22ter of the Act of 27 June 1969 still speaks of recording devices ("apparaten"); art. 171 of the Programme Act of 1989 speaks of a time-tracking system ("systeem van tijdsopvolging") since 2017. | Documentation only | — |
| 24 | Account for the RSVZ part of the withholding | Law: art. 53bis/2 of the royal decree of 17 July 2024 says the RSVZ amount is paid only by transfer to RSVZ's bank account. Guidance: RSZ's withholding FAQ sends the whole social part, including the RSVZ 15%, to RSZ's account "Retenue Sociale Inhoudingen". | Company value, only if Flie shows where to pay | [RSVZ 23](questions-for-rsz.md#withholding-on-invoices) |
| 25 | Invoice amount from which a limitation certificate applies | Law: invoices "hoger dan of gelijk aan" EUR 7,143 excluding VAT. Guidance: RSZ's FAQ says higher than EUR 7,143 excluding VAT. | Documentation only | — |
| 26 | Exemption from the RSZ surcharge | Law: art. 30bis, § 5 of the Act of 27 June 1969 allows a reduction to 20% and a full exemption for force majeure or where the co-contractor had no social debts. Guidance: RSZ's page speaks of a full or 50% exemption, based on art. 28 of the royal decree of 27 December 2007, repealed from 12 November 2020. | Documentation only (Flie computes no surcharge) | — |
| 27 | Length of a short suspension (economic temporary unemployment) | Law: art. 4, fourth paragraph, of the royal decree of 30 July 2010 sets no maximum. Guidance: RVA leaflet E21 requires an end date at most 12 months away. | Company value, only if Flie warns on the length of a planned scheme | — |
| 28 | Wage owed after a late bad-weather notification | Law: art. 50, last paragraph, of the Employment Contracts Act limits the wage duty to the period before the notification. Guidance: RVA leaflet E29 accepts unemployment from the working day before sending, which can end the wage period a working day earlier. | Documentation only (Flie computes no wage) | — |
| 29 | Capped wage after a missing bad-weather notification | Law: art. 1 of the royal decree of 3 May 1999 gives the capped wage for the following period, without a month-end limit. Guidance: RVA leaflet E29 says for the rest of the month, and that a premature notification gives no benefits for the month. | Documentation only | — |
| 30 | Keeping the part-time contract copy | Law: art. 157, second paragraph, of the Programme Act of 22 December 1989 (from 1 January 2024) lifts the duty where a presence-registration system stores the data in RSZ's database. Guidance: FOD WASO's pages state the duty without that exception. Twin of conflict 16. | Documentation only | — |

**Progress, 8 December 2026 (legal research P1-031 to P1-035 and the Gazette of 4 June 2024)** — The [second-reader check of P1-031 to P1-035](legal-knowledge/research-results/p1-031-035-check.md) and the newly saved Gazette of 4 June 2024 add one conflict.

| # | Conflict | Readings and sources | Kind | Question to an authority |
|---|---|---|---|---|
| 23 | Start of the 2023 wording of Flemish art. 12/4 (written statement plus due diligence in the chain) | Law as published: 1 January 2025 (Flemish government decision of 26 April 2024, art. 2, Gazette 4 June 2024, `flemish-foreign-workers-amendment-2024-04-26-gazette`); Justel's consolidated Act of 30 April 1999 agrees. Vlaamse Codex: 1 January 2026 (art. 2 in a version starting 1 January 2026, `flemish-foreign-workers-amendment-2024-04-26`); no saved text amends art. 2. Details in [Q-f3643870-6cd7-4451-992a-17dfcad015cf](#q-f3643870-6cd7-4451-992a-17dfcad015cf). | Settled on 8 December 2026: the decree of 20 December 2024 (`flemish-foreign-workers-amendment-2024-12-20`) replaced 2025 by 2026 in art. 2 before 1 January 2025; the date is 1 January 2026 and no company value is needed | — |

**Added after the Fable review, 8 December 2026** — Rows numbered after those of P1-026 to P1-035.

| # | Conflict | Readings and sources | Kind | Elsewhere |
|---|---|---|---|---|
| 24 | Account for the RSVZ part of the social withholding | Law: payment "uitsluitend door overschrijving op de bankrekening van het Rijksinstituut" (royal decree of 17 July 2024, art. 53bis/2). Official guidance (RSZ FAQ): pay it, like the RSZ part, to RSZ's "Retenue Sociale Inhoudingen" account, not directly to RSVZ. Added after the Fable review. | Company value if built (payment instructions) | [RSZ 13](questions-for-rsz.md#withholding-on-invoices) |
| 25 | €7,143 threshold for the debt certificate | Law: invoice amount "hoger dan of gelijk aan 7.143 euro" (Recovery Code art. 55), with no VAT basis stated. Official guidance (RSZ FAQ): "hoger dan 7143 euro (excl. btw)". Added after the Fable review. | Company value if built | — |
| 26 | Account for the tax withholding | A 2020 circular gives BE33 6792 0023 2046; four archived FOD Financiën and RSZ pages give BE63 6792 0036 4008; the royal decree of 20 December 2019 names no account. Guidance against guidance. Added after the Fable review. | Company value if built (payment instructions) | — |
| 27 | Retention of Flemish chain-liability documents | Flemish guidance: five years after the project; the law (Act of 30 April 1999, art. 12/4, Flemish Region) sets a maximum of ten years. A shorter practice within a maximum, not a contradiction. A retention period is a personal-data choice, so it is the owner's and the company's, not a default this register sets. Added after the Fable review. | Company value if built | — |

Also noted, documentation only: private commentary that deviates from the law text (a fine base of "15% of the invoice"; DLPA on the principal's joint liability and on paying the withholding before the balance; OECCBB calling €558.55 a draft figure). The law text is followed.

Corrected in this entry: ready-mixed concrete deliveries are not a conflict. Art. 30bis, § 1 of the Act of 27 June 1969 includes "de levering van stortklaar beton" since 1 April 2019 (Act of 21 December 2018, art. 45), and the Welfare Act's attendance registration refers to those works; the cross-check rounds did not find it because the Programme Act 2026 does not repeat the words.

**Fable review, 8 December 2026** — Read-only review of the twelve original rows, questions 19 to 21 and D-047877e9-2593-41f5-8123-bc55b8264a28, with the key quotes checked again before this entry changed. Rows 2, 3 and 8 were not conflicts, row 7 was misread, rows 5 and 6 are documentation only, rows 24 to 27 were missing. Details are on the [cross-check page](legal-knowledge/research-results/p1-021-025-cross-check.md#fable-review-8-december-2026).

**Progress, 8 December 2026 (legal research P1-041 to P1-045)** — The open-item follow-up of [P1-041 to P1-045](legal-knowledge/research-results/p1-043.md#follow-up-8-december-2026) found no conflict between law texts and official guidance, but two differences between equally authentic language versions of one text. Both are documentation only: no Flie behaviour depends on them. Two further points from the same research are gaps or ambiguities within one text, not conflicts between sources, and have their own entries: [Q-3da18fd8-1110-4e3f-9ea7-eba0e267d95c](#q-3da18fd8-1110-4e3f-9ea7-eba0e267d95c) (the Brussels rest-day regime) and [Q-3da59691-e5ff-4e56-b801-127687fc2bef](#q-3da59691-e5ff-4e56-b801-127687fc2bef) (the scope of the royal decree no. 213 work ban). Whether a royal decree designates the construction activities of art. 6, § 2 of the Posting Act is still unchecked (Justel's list of implementing decrees answered with a CAPTCHA), so no conflict is recorded for it.

| # | Conflict | Readings and sources | Kind | Elsewhere |
|---|---|---|---|---|
| 31 | Cross-reference in art. 154 of the Programme Act (I) of 27 December 2006 (self-employed Limosa data groups) | Law against law, two language versions: Dutch "bedoeld in artikel 150", French "visée à l'article 153" (`programme-act-2006-limosa`). The slip is already in the text the Chamber adopted (`chamber-doc-51-2773-031`); the bill read art. 152 in both languages (`chamber-doc-51-2773-001`), so it is a Dutch renumbering slip, and art. 150 is unrelated (administrative fines). Justel's Dutch consolidation to 4 June 2024 still reads "artikel 150"; the French consolidation and the errata of 2007 were not read (CAPTCHA). Both versions point at the same delegation to the King. | Documentation only | [lk-c1d6b229](legal-knowledge/propositions/lk-c1d6b229-c603-43d4-9e7a-64babc6a332c.json), [lk-f25a5845](legal-knowledge/propositions/lk-f25a5845-cf0b-4211-8ad0-106ab19dd0dc.json) |
| 32 | Two clauses of the PC 124 training agreement of 16 December 2021 (170940/CO/124, historical, 2021–2022) | Law against law, two language versions: art. 13, § 1 — the Dutch omits the condition that the young person successfully completed the first year, the French requires it; art. 41 — Dutch a mentor absent "gedurende een aaneengesloten periode van zes weken", French "de plus de 6 semaines". The registry's erratum to the 2023 successor (181689/CO/124) corrects the same two Dutch passages to the French reading; for the 2021 text that is an analogy only, and the Gazette annex of its binding royal decree of 7 October 2022 was not checked (CAPTCHA). | Documentation only (historical text) | [lk-eaf26ee7](legal-knowledge/propositions/lk-eaf26ee7-9cdc-4be7-9ac5-bbef39b8d1bc.json), [lk-19c1db3b](legal-knowledge/propositions/lk-19c1db3b-6189-4221-94b5-e61f5046f56e.json) |

Not recorded as rows: a language difference the research reported in art. 17 of the PC 124 risk-groups agreement of 16 December 2021 was not checked when the propositions were edited; the Programme Act's Justel header "Opheffing : 1 april 2007 (ART. 206)" is not a conflict (it marks the end of the temporary art. 206 under art. 207; the Act is not repealed).

## Q-3da18fd8-1110-4e3f-9ea7-eba0e267d95c

**PC 124 collective rest days: the regime of a Brussels employer that neither agrees nor decides**

**Question** — The PC 124 collective rest days depend on a regime (A or B) for each establishment unit. In Flanders and Wallonia the region sets it, and a company that opts for the other regime and then fails to agree or decide falls back to the region's regime. For a unit in Brussels, the regime is set by a written agreement with the union delegation or, without a delegation or agreement, by the employer's own decision, but neither text says which regime applies when the Brussels employer neither agrees nor decides: for 2026, art. 2/2 of the agreement of 10 February 2022 as amended by the agreement of 28 October 2025 (196413/CO/124, generally binding by royal decree of 5 March 2026); for 2027, arts. 3 and 5 of the agreement of 2 July 2026 (200903/CO/124, binding declaration requested, no royal decree yet per FOD WASO's agreement search of 8 December 2026). The opt-out articles of the same agreements (art. 2/1 for 2026, art. 4 for 2027) do have a fallback ("Bij gebrek aan akkoord of beslissing … is het regime … van toepassing"). Propositions [lk-29269499](legal-knowledge/propositions/lk-29269499-1037-493c-b75c-c7bc59e7001d.json) (2027) and [lk-5c39045c](legal-knowledge/propositions/lk-5c39045c-33e8-425e-9bf5-6930d5531c70.json) (2026).

**Status** — Open, recorded on 8 December 2026. **Kind** — A gap in one text, not a conflict between legal sources; recorded so that the company's value is handled the way [D-047877e9-2593-41f5-8123-bc55b8264a28](decisions-details.md#d-047877e9-2593-41f5-8123-bc55b8264a28) handles a company value. **Owner** — Each company's administrator with its own advisor; the project keeps the record. **Milestone** — Before Flie suggests the agreement's 2027 rest days for a Brussels establishment unit.

**Flie behaviour** — None today: the **Days off** page of [ADR 0033](adr/0033-company-calendar.md) offers the royal decree no. 213 days and the agreement's 2028 days, but not the agreement's 2027 days, which depend on the company's regime (checked in the ADR and in `frontend/src/app/shared/replacement-days.ts` on 8 December 2026). Default *unknown*: no legal instrument gives a value. If a later slice suggests regime days, it asks the administrator for the regime the company applies to each Brussels unit, records who set it, when and, where given, on whose advice in the audit trail, shows it as the company's own unvalidated value, never claims compliance because of it, never blocks a worker or a plan on it, and shows *unknown* while nothing is recorded.

**Evidence that closes it** — A legal instrument (a later agreement made binding, or a royal decree) that sets the Brussels default. Guidance, such as Constructiv's, would be recorded as a further reading but would not change the default; it was not searched on 8 December 2026.

## Q-3da59691-e5ff-4e56-b801-127687fc2bef

**Whether the work ban of royal decree no. 213, art. 3 covers the statutory construction rest days after 2000**

**Question** — Royal decree no. 213 of 26 September 1983 forbids employing PC 124 manual workers "gedurende de bij artikel 2, tweede lid, vastgestelde dagen" (art. 3) and gives compensatory rest for the same days (art. 4). Does that ban cover the six statutory rest days a year that the King has fixed since 2000?

**Readings and sources** —
- *Literal:* arts. 3 and 4 refer only to the dates of art. 2, second paragraph (1987 to 1992). The Act of 12 August 2000 (art. 169) inserted the entitlement for the years after 2000, cited by the annual decrees as art. 2, sixth paragraph, without amending arts. 3 and 4, and the annual decrees of 18 May 2022, 19 December 2025 and 4 October 2026 only fix dates and contain no ban (`royal-decree-213-1983`, `pc124-rest-days-royal-decree-2022-05-18`, `pc124-rest-days-royal-decree-2026-10-04`).
- *Purposive and penal:* Social Penal Code art. 156 ("Werkverbod op rustdagen", level 2 sanction) punishes the employer who, "in strijd met koninklijk besluit nr. 213", has a worker work "op een rustdag" outside the permitted cases or gives no compensatory rest day, which presupposes a general ban (`social-penal-code-2010`). Penal law is read strictly, so the article does not itself extend the ban.
- The six collective rest days of the PC 124 working-time agreements have their own express ban (agreement of 10 February 2022, art. 3, generally binding; agreement of 2 July 2026, art. 7, binding declaration requested), which applies without prejudice to the royal decree no. 213 days and so does not settle them.

Propositions [lk-c9bcbdb4](legal-knowledge/propositions/lk-c9bcbdb4-8936-4522-8434-3b2cf0e07ba1.json) (arts. 3–4) and [lk-ed1a7b40](legal-knowledge/propositions/lk-ed1a7b40-1029-4e8b-ab91-8960e6f431c5.json) (Social Penal Code art. 156).

**Status** — Open, recorded on 8 December 2026. **Kind** — An ambiguity in one instrument that another assumes away, not a conflict between sources: no source gives a different value. **Owner** — Each company's advisor; the project keeps the record.

**Flie behaviour** — Warning only, never a block, and no company-set value is needed, because no number or date depends on the answer. Today a shift planned on a day the company recorded as a rest day already gets the neutral day-off warning ([ADR 0033](adr/0033-company-calendar.md#amendment-a-reason-is-optional-on-a-day-off-4-december-2026), [D-935cac80-74d5-4432-a859-66e6421db681](decisions-details.md#d-935cac80-74d5-4432-a859-66e6421db681)). Proposed, not built: for a PC 124 manual worker on a statutory rest day, the warning may say that the work "may be prohibited (royal decree no. 213, art. 3; Social Penal Code art. 156)" and name the two exceptions of art. 3.

**Evidence that closes it** — A legal instrument that amends arts. 3 and 4 or the annual decrees, or case law the company's advisor relies on.
