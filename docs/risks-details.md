# Risk details

[Back to the risk index](risks.md)

These are anticipated failure modes. Status is open pending evidence from the indicated ticket. For a privately reported vulnerability, follow the [security policy](../SECURITY.md).

Close a risk only with a dated test or operating result and the residual exposure. Link supporting public evidence only when synthetic and scrubbed.

## K-8b609a1e-79d0-45db-bcd0-2aa3898fa3e0

**Shared quota exhaustion**

**Failure and consequence** — Shared account quotas stop sync or create charges as photos accumulate

**Mitigation and verification** — Measure realistic retention, alert before limits and exercise upload rejection while keeping local pending state visible.

**Progress** — 29 November 2026: each company decides its workload, retention and charge exposure ([D-617450fd-c57e-4347-8a6c-b8f609c3e3a5](decisions-details.md#d-617450fd-c57e-4347-8a6c-b8f609c3e3a5)). The project still owes the storage view, alerts and upload budget that let the company keep to its decision.

**Owner / gate** — Deployment · A3/REL1

## K-422b2798-bd80-48d0-8e53-3bd7052473ae

**Duplicate events after retry**

**Failure and consequence** — A retry after a lost receipt duplicates a shift or official submission

**Mitigation and verification** — Use durable event identifiers for timekeeping. Reconcile unknown official outcomes before any resend. Test crashes after dispatch.

**Owner / gate** — Backend · T2/BE3

## K-498defbb-8d00-437f-a994-b2f989101601

**Shared-device data exposure**

**Failure and consequence** — A switch of worker on a shared device exposes the previous worker's records

**Mitigation and verification** — Scope local caches and authorisation, clear the previous session view and test offline switching.

**Owner / gate** — Identity · I1/C2

**Progress** — 29 November 2026: T2 scopes the outbox, cached views and the remembered member by account, and clears the views at sign-out. A browser test confirms another member on the same device sees no waiting actions. Remaining exposure: within the 14-day offline grace, anyone holding the unlocked phone can record time as the remembered member ([ADR 0007](adr/0007-offline-outbox.md)).

## K-f8157867-69ee-447d-b46a-0194ff51d3db

**Inconsistent restore**

**Failure and consequence** — Restoring the database leaves photos missing or replays government traffic

**Mitigation and verification** — Restore an object manifest and database checkpoint in isolation; verify hashes and disable dispatch during recovery.

**Owner / gate** — Operations · REL1

## K-694ab0c6-6ade-4b8b-9578-4d30ce98ccfb

**Statutory contract changes**

**Failure and consequence** — A statutory rule or contract changes before release

**Mitigation and verification** — Refresh official specifications, record effective dates and rerun the affected simulation scenarios.

**Progress** — 29 November 2026: the Programme Act of 30 May 2026 as published sets the start "at the latest on 1 January 2027", while RSZ announces 1 April 2027. The instrument that moved the date was not found. The date already moved once, so treat it as able to move again and keep the start date a configured value.

**Progress** — 30 November 2026 (BE1): the contract versions now in use are pinned by SHA-256 in the [source manifest](belgium-sources.md): CIaO OpenAPI 1.4.1 with release note 1.7 and manual 1.4, and CIAW PresenceRegistration 1.11 with STS v2. The CIaO manual of 3 September 2026 already refers to a release 2.0.0 whose OpenAPI and release note are not published, so a contract change before 1 April 2027 is likely. The 1 April 2027 instrument is still not found; the RSZ notice of 30 July 2026 cites only the Programme Act. Compare the manifest hashes on every BE2 and BE3 run and before activation.

**Law check** — 5 December 2026: the saved royal decree of 16 September 2026, art. 8, brings arts. 124 to 131 of the Programme Act of 30 May 2026 into force on 1 January 2027. No saved text sets 1 April 2027; that date is RSZ's announcement only. "The date already moved once" is not verified: no saved text moves it.

**Owner / gate** — Integration · BE3

## K-91c281f1-b7c1-4c39-88b4-cdf0065bca2e

**Browser eviction of the offline outbox**

**Failure and consequence** — A mobile browser evicts IndexedDB after a period without use or under storage pressure, and unsynced time events are lost. Verify the current Safari rules for sites not installed to the home screen.

**Mitigation and verification** — Prompt installation, request persistent storage where supported, show the age of the oldest pending event and sync on every app start. Test on physical iOS and Android devices after a week without use.

**Owner / gate** — Offline · T2/REL1

## K-1d641a24-238d-432d-840f-5679e9fb9638

**Untrusted device clock**

**Failure and consequence** — A wrong or altered phone clock produces false offline start and stop times that reach an approved timesheet

**Mitigation and verification** — Record device and server times with the sync delay. Define the accepted skew and maximum offline age, and send events outside it to supervisor review. Test a clock set backwards and a replay weeks later.

**Owner / gate** — Backend · T1/T2

## K-1195194b-7f22-41ff-af94-7fad4647e118

**Copied worker badge**

**Failure and consequence** — A static QR or NFC badge is copied or lent and one worker clocks in another

**Mitigation and verification** — Treat a badge as identification only. Show the name for confirmation on the shared clock, record the device and the authenticated foreman, flag simultaneous use at two sites and revoke on report. State that a copy of a static badge cannot be detected by itself.

**Owner / gate** — Field pilot · C2

## K-62b9ef19-8e49-43cf-b49d-29420c7004ae

**Backup shares the failure of its source**

**Failure and consequence** — A backup kept in the same cloud account is lost or locked together with the primary data

**Mitigation and verification** — Keep at least one verified export of database and objects outside the primary account, or record the accepted exposure in the operator handover. Include it in the restore drill.

**Owner / gate** — Operations · REL1

## K-05ea33a0-8bae-4b8c-bb83-25eb85449b31

**Statutory adapters later than the legal change**

**Failure and consequence** — The Belgian construction rules change (legally on 1 January 2027 under the royal decree of 16 September 2026, art. 8; RSZ announces 1 April 2027) before an adapter is qualified, and a company assumes Flie covers the obligation

**Mitigation and verification** — Start authority onboarding early under BE1. Until BE3 evidence exists, label the product as internal timekeeping only in the app, README and release notes and point to the official channel.

**Progress** — 29 November 2026: the review in [belgium.md](belgium.md) proposes internal hours only until an adapter passes BE3, with the official CIaO link on each site. The CIAW adapter is useful only until the CIaO start date, so its BE3 evidence must arrive well before then. The app must not let a Flie start look like an official registration. (Law check, 5 December 2026: the earlier claim that a forgotten official registration cannot be corrected is not verified: no saved text says so.)

**Progress** — 30 November 2026 (BE1): no runtime blocker. Both signing profiles run in a Worker locally, with no library and well under the free CPU limit, so BE2 needs no separate backend unless the CIAW key is bound to a hardware token. The remaining lead time is authority onboarding. Each company needs a registration on the portal, Chaman accounts and certificates; CIAW also needs a GlobalSign certificate that takes several days to issue. Simulation identities are still unknown. CIAW serves construction only until the CIaO start date, four months from now, so its BE3 evidence may not arrive in time to be useful. (Law check, 5 December 2026: not verified: that CIAW stops serving construction on a given date is RSZ's announcement and is not in a saved text.)

**Owner / gate** — Integration · BE1/BE3

## K-c10c76e9-c253-47b7-9d2f-68aba232a887

**Unfilled review roles**

**Failure and consequence** — The registers assign independent reviewers, operators and owners, while one maintainer currently holds every role, so a gate passes without independent review

**Mitigation and verification** — Name the person for each gate before the pilot. Where no second person exists, record the gate as self-reviewed in the release evidence and keep the affected capability disabled or pilot-only.

**Owner / gate** — Project owner · REL1

## K-b1c22608-f836-4e0f-8101-81487734ec27

**Development sign-in enabled in a deployment**

**Failure and consequence** — An operator copies the local configuration and sets `DEV_SIGN_IN=enabled` on a deployed Worker. Anyone could then become any member, but only if requests also reached the Worker with a loopback host name.

**Mitigation and verification** — The route requires both the flag and a `localhost`, `127.0.0.1` or `[::1]` host, and answers 404 otherwise. Tests cover a missing flag and a non-loopback host. The deployment template does not define the flag. Before REL1, add a deployment check that fails when the flag is present outside local development.

**Owner / gate** — Identity maintainer · REL1

## K-9458a747-5787-4424-88d4-b4ca402e9534

**Misclassified regulatory obligation or stale rule**

**Risk** — False compliance, penalties or payroll errors. **Mitigation** — Version, provenance, effective dates, unknown state, review, boundary tests and release gates; recheck sources before activation. **Residual** — Legal interpretation and authority changes. **Owner** — Compliance lead.

**Progress, 5 December 2026, third reading** — The third reading found three ways a consolidated copy can mislead: Justel's date for the Flemish written-statement duty (1 January 2025) conflicts with the Flemish decision that sets 1 January 2026 ([Q-f3643870-6cd7-4451-992a-17dfcad015cf](open-questions-details.md#q-f3643870-6cd7-4451-992a-17dfcad015cf)); the Road Code is repealed for Brussels and Wallonia from 1 September 2026, so a national reading would be stale there; and a source description named an amending Act as the consolidated Labour Act ([legal sources](legal-sources.md#act-of-18-may-2026-on-various-labour-provisions)). Mitigation applied: each reading records the version and date of the copy, shows conflicting dates side by side, and limits a note to the regions whose text is in force and saved.

**Progress, 6 December 2026** — The texts saved on 5 December 2026 show the second example above was itself stale. The Road Code copy, updated to 16 October 2026, still marks the code repealed for Brussels on 1 September 2026, but the Brussels code's own art. 26, changed on 18 June 2026, and the federal code's art. 86, changed on 30 June 2026, put the repeal at 1 June 2027 ([legal sources](legal-sources.md#road-codes-and-works-signalling-by-region-read-6-december-2026)). Two source descriptions also gave binding decrees for PC 124 agreements that are not in the saved copies ([legal sources](legal-sources.md#copies-taken-on-5-december-2026)). Mitigation applied: a repeal or binding date is taken from the repealing or binding text itself, not from a note in the repealed text or a download page, and is marked not verified otherwise.

## K-e4388a39-6011-44fc-a3f5-0c915df7d8ae

**Sensitive subcontractor and inspection evidence exposure**

**Risk** — National identifiers, permits and incident records leak through export, offline cache or backup. **Mitigation** — Minimisation, scope, redaction, audit, private storage, expiry/hold, secure recovery and explicit export recipient. **Owner** — Security lead.

## K-6c27952c-8ef3-4318-947e-53e8f28f392d

**Integration fees, availability and scope creep**

**Risk** — Government credentials, Peppol providers or new ERP features undermine simple low-cost deployment. **Mitigation** — Pilot first, feature gates, publish total costs, manual fallback, provider-independent export, no assumed API. **Owner** — Product lead.

## K-b9cef924-482f-4c0c-9726-51a1c4f445c2

**Abuse of a public demo installation**

**Failure and consequence** — Anyone who reaches a demo signs in as its administrator. They can deface visible text until the nightly reset, use up the account's free Workers and D1 allowances with heavy traffic, which makes the demo unavailable until the next day but costs nothing on the free plan, or try to store content in the operator's account. A real installation that sets the flag by mistake would open to anyone.

**Mitigation and verification** — Demo mode needs the exact value `public-demo` and is ignored while a sign-in provider is configured; photo uploads and invitations are refused before any data is stored, and a demo has no R2 bucket, so the account needs no payment method; every screen carries a banner; the nightly cron reset reloads the synthetic demo company and deletes every object; it writes about 21,000 rows a day and the morning refresh about 17,500, together about 38,000 of the free 100,000, measured in local D1. API tests cover the flag values, the provider override, both refusals, a deactivated member and the reset. Sign-in and changes are rate limited ([ADR 0015](adr/0015-rate-limits.md)); the remaining gap is that the limits are generous and reviewers who pick the same role share one member's change limit. Operators run a demo in an account with nothing else on its free plan and delete the Worker when it is no longer needed.

**Owner / gate** — Identity maintainer · none (demos are outside the pilot gates)

## K-cc5c665d-721a-4af9-b9e8-45c47d9b789a

**Reviewer/persona confusion, provider validation and shared demo abuse**

**Failure and consequence** — Demo mode could bypass production authorization; provider presence could disable demo restrictions/reset; stale tabs or offline writes might execute under another persona; reviewer identities could be exposed to synthetic administrators; Microsoft multitenant issuer validation could accept an unintended issuer. Authenticated visitors can still deface shared data or exhaust quotas.

**Mitigation and verification** — Explicit dedicated demo deployment, fail closed without valid OIDC, separate reviewer/effective actor, server-side active persona selection, session rotation or version checks, cache/outbox isolation and restricted operator-only reviewer audit. Validate state/nonce/PKCE/issuer/audience and tenant rules. Per-reviewer/client limits, optional Turnstile, nightly reset, no real external side effects. Existing shared-data risk K-b9cef924-482f-4c0c-9726-51a1c4f445c2 remains accepted; no workspace isolation.

**Owner / gate** — Identity/demo maintainers · DEMO-AUTH real-provider and security regression evidence. [ADR](adr/0016-public-demo-mode.md#amendment-authenticated-shared-demo-approved-30-november-2026).

## K-2a62bbd6-1245-4272-ad1e-4dd706e4092e

**Customer sessions or project links reaching staff or other customers' data**

**Failure and consequence** — Customers are a new kind of principal next to members. A staff endpoint that forgets to refuse a customer session, a customer endpoint that trusts a project from the request without checking access, or a forwarded project link could show worker names, hours, costs, addresses or another customer's project. A link also says when work happens at a home.

**Mitigation and verification** — Separate customer sessions and endpoints; staff endpoints refuse customer sessions before any other check; the project is checked against the customer's dated access on every request and an unknown or foreign project answers "not found". A test calls every staff route with a customer session, and tests cover other customers' projects, archived projects, ended access, revoked and expired links and replayed mutations. Links are read-only, expire within 90 days, omit the street address and are rate-limited. See [ADR 0029](adr/0029-customer-access.md).

**Owner / gate** — Security lead · before BC18's first slice is released.

## K-fba9c3e2-61db-471e-9713-4a3b99ae0f1a

**Personal data in archived Official Gazette editions**

**Failure and consequence** — A legal source saved as a whole Gazette edition also publishes notices about private persons (guardianship, bankruptcy, estates, appointments) with names, addresses, birth dates and national register numbers. The public repository then republishes that data without a purpose, against the GDPR's minimisation principle and the notices' own restriction, and every clone and fork keeps a copy.

**Mitigation and verification** — Archive only the pages the project needs, as a reproducible excerpt that records the original hash ([ADR 0055](adr/0055-personal-data-in-archived-legal-sources.md)); keep any full edition only outside the repository, encrypted at rest with age to the owner's key. `scripts/legal-personal-data.py --check` runs in CI and fails on a valid national register number or on notice wording, printing counts only. Done on 8 December 2026: `royal-decree-2026-09-16` cut to the decree's two pages, the court judgment kept as its own excerpt, and `programme-act-2026-erratum-gazette-2026-06-19` cut to its erratum page. Done on 10 December 2026, on the owner's instruction: `brussels-roadworks-decree-2019-gazette-annexes`, the whole Gazette issue of 29 April 2019 (370 pages), cut to PDF pages 220 to 266 (the Brussels charging-points decree of 28 March 2019, the road-works decree of 4 April 2019 and its annexes; the excerpt passes the check), with the original hash recorded in `excerptOf`, and its pin removed from the check. Open: four earlier copies awaiting the owner, pinned by hash in the check (`brussels-lez-gazette-2022-07-11`, `flemish-lez-annex-gazette-2017-05-09`, `gazette-1999-05-21-works-signalling-annexes`, `gazette-2025-04-29-codt-r-iv-1-1`), and the removal of the full 25 September 2026 edition and the full 29 April 2019 issue from Git history, GitHub's caches and earlier workflow artifacts, which stays the owner's decision.

**Owner / gate** — Project owner, as controller of the repository · history rewrite, artifact deletion and the breach assessment under GDPR article 33(5) need the owner's decision.
