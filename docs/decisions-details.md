# Decision details

[Back to the decision index](decisions.md)

Accepted means agreed product direction. Implementation and release evidence are tracked in the implementation plan. Preserve IDs when a decision changes, record the replacement and update affected specifications.

For a new entry, record the trigger, alternatives considered, rationale, status, affected tickets and the accepting maintainer or merged PR. For an unresolved choice use the [open questions](open-questions.md).

## D-bd36ac5b-3295-43ee-b59c-72b378946289

**One language across the application**

**Status** — Accepted

**Decision and reason** — Use strict TypeScript for the Angular frontend and backend so contributors can build and test both with one language.

**Owning detail** — [Architecture](../ARCHITECTURE.md)

## D-2d335c6a-4168-4c3b-ab88-8c08d2ccd2d1

**Cloudflare and portable hosting**

**Status** — Accepted by the project owner on 5 December 2026 ([ADR 0001](adr/0001-initial-platform.md)); Phase 0 validation (A3) is still pending

**Decision and reason** — Qualify Cloudflare first and a portable Node.js deployment separately. Account-wide quotas, storage growth and recovery costs determine what an installation costs. Each company decides what it accepts ([D-617450fd-c57e-4347-8a6c-b8f609c3e3a5](decisions-details.md#d-617450fd-c57e-4347-8a6c-b8f609c3e3a5)).

**Owning detail** — [ADR 0001](adr/0001-initial-platform.md)

## D-6b34c947-6d77-4aea-a314-2b82c337eb49

**One-tap internal timekeeping**

**Status** — Accepted

**Decision and reason** — An employee can start internal timekeeping with one tap, offline or with the site pending. Optional location and QR help select a site. Preserve the original time when the site is linked later.

**Owning detail** — [Field specification](functional-specification.md)

## D-1f9fa928-0736-40d7-9424-54eb53c06cb6

**Separate statutory attendance**

**Status** — Accepted

**Decision and reason** — Keep Belgian government submissions separate from internal hours. Show authoritative status and reconcile uncertain outcomes.

**Owning detail** — [Belgian adapters](belgium.md)

## D-40fb9dcb-2aaf-4f4d-b58d-b2f0eda5f022

**Company-independent public repository**

**Status** — Accepted

**Decision and reason** — Use company-independent source, documentation and synthetic fixtures. Company accounts, credentials and deployments stay private.

**Owning detail** — [Contribution guide](../CONTRIBUTING.md)

## D-07271d50-94f0-4377-969c-7fe7a8473a07

**Unit tests from the first scaffold**

**Status** — Accepted

**Decision and reason** — Require frontend and backend unit tests from the first scaffold. Run both in pull-request CI.

**Owning detail** — [A1 and A2](implementation-plan.md)

## D-d0555bad-2a45-42ee-bc59-d490abe2aae3

**Each company deploys and operates its own installation**

**Status** — Accepted by the project owner, 29 November 2026

**Decision and reason** — Flie is published as open-source software. Each construction company deploys it into its own cloud account with an AI agent and operates it there. The project provides source, releases and documentation. It runs no hosted service for companies and provides no support or service level. An installation serves one company. See [D-881450cd-dafb-48d8-93c5-4e113c36df12](decisions-details.md#d-881450cd-dafb-48d8-93c5-4e113c36df12).

**Alternatives considered** — A project-operated shared service and an operator-managed offering. Both were declined in [F-R-1f32ef76-0932-40a6-9b5c-636f3816dca0](refusals-details.md#f-r-1f32ef76-0932-40a6-9b5c-636f3816dca0).

**Affected tickets** — H2 is declined. REL1 must make the installation guide usable by a company and its agent without help from the maintainers.

**Owning detail** — [Company deployment](company-deployment.md)

## D-881450cd-dafb-48d8-93c5-4e113c36df12

**One company per installation, no multi-tenancy**

**Status** — Accepted by the project owner, 29 November 2026

**Decision and reason** — An installation serves exactly one company. The application has no tenant identifier, organisation switching or shared multi-company data. Each company already runs its own deployment, so multi-tenancy would add the largest class of security defect and test effort without a user.

**Alternatives considered** — Shared multi-tenant installation; one installation holding several legal entities of one company. Both declined.

**Affected tickets** — I1, I2, C6 and every ticket that named tenant scoping or cross-tenant tests.

**Owning detail** — [ADR 0002](adr/0002-single-company-installation.md)

## D-d59070d4-e4ab-4d06-ba3e-d5613d23b146

**Provider-neutral OIDC sign-in with server sessions**

**Status** — Accepted for I1, 29 November 2026. Each company chooses its provider ([D-9fb522ab-7439-4297-8243-1b23577ea5ed](decisions-details.md#d-9fb522ab-7439-4297-8243-1b23577ea5ed)).

**Decision and reason** — Sign in through standards OIDC (code flow with PKCE) using an audited library, so the provider can be chosen after the A3 cost comparison. Flie keeps membership, roles and invitations; sessions are HttpOnly cookies whose hashes are stored in D1. A local development sign-in, limited to a configuration flag and loopback hosts, makes the app usable without a provider. Alternatives considered were committing to one hosted provider now, which would pre-empt the open question, and a self-built password login, which the project rules exclude.

**Owning detail** — [ADR 0004](adr/0004-provider-neutral-sign-in.md)

## D-42a8fef2-14e6-4182-bbe6-178d8460bc87

**Worksite access by dated assignment**

**Status** — Accepted for I2, 29 November 2026

**Decision and reason** — Supervisors see a worksite only while they have an effective supervisor assignment there, and that requires an engagement covering the same day. Workers see their own assignments and site labels only. Out-of-scope site identifiers answer 404. Records end or are archived rather than deleted, so history keeps resolving. Alternatives considered were a static supervisor-to-site table, which would not follow dated changes, and project-wide supervisor access, which would show more crews than needed.

**Owning detail** — [ADR 0005](adr/0005-worksite-access-and-effective-dates.md)

## D-d54f7b14-51ab-4772-b3f7-de81a2ca337a

**Immutable time events keyed by client mutation ID**

**Status** — Accepted for T1, 29 November 2026

**Decision and reason** — Record internal time as immutable events whose client-generated UUID is the durable idempotency key. A per-worker sequence enforces one timeline, and a pending site is linked by a separate audited correction. Retries and multiple devices then cannot duplicate or reorder time, and nothing is backdated silently. Alternatives considered were server-generated IDs with short-lived idempotency records, which fail for replays weeks later, and editable shift rows, which lose the original record.

**Owning detail** — [ADR 0006](adr/0006-internal-time-events.md)

## D-f9fa68e0-04ff-4c1b-a475-729dc04eff40

**Offline outbox and offline grace**

**Status** — Implemented for T2 and accepted by the project owner, 29 November 2026, including the 14-day offline grace and keeping unsent actions after sign-out

**Decision and reason** — Store each time action in an account-scoped IndexedDB outbox before sending. Send it in order with its client mutation ID, so retries are replays. Keep refused actions visible for the person to discard. Remember the last confirmed member for 14 days so the app opens offline. Keep unsent actions after sign-out for the same account. Alternatives considered were Background Sync, which is unavailable on iOS; discarding drafts at sign-out, which loses work; and no offline grace, which blocks the field workflow.

**Owning detail** — [ADR 0007](adr/0007-offline-outbox.md)

## D-8aaecfe9-0211-46fb-902e-e5dc4a6a95ce

**Weekly approval bound to a revision, exported from snapshots**

**Status** — Accepted for T3, 29 November 2026

**Decision and reason** — Approve a worker's week only at the revision the reviewer saw, never one's own, and only when the reviewer can see all of that week's time. Export from snapshots taken at approval, so exports are reproducible and later changes need a visible reopening. Alternatives considered were exporting live totals, which drift after approval, and per-day approval, which is more work for small crews.

**Owning detail** — [ADR 0008](adr/0008-timesheet-approval.md)

## D-c2d3ab65-d4a1-4776-9298-0711e3c034eb

**Work orders bound to the version seen**

**Status** — Accepted for the first slice of F1, 29 November 2026

**Decision and reason** — Give each work order a version and refuse a change made from an older one, so two people working from different screens cannot overwrite each other. Key each change by a client mutation ID in an append-only history, so a repeated request is harmless. Only the assigned worker starts and completes the work, and only an administrator or the site's supervisor accepts it, never their own. Alternatives considered were last-write-wins, which loses changes silently, and locking an order while someone views it, which fails on phones that go offline.

**Owning detail** — [ADR 0009](adr/0009-work-orders.md)

## D-542809c6-0ffa-4394-971c-e66edbb6fb5b

**Private work-order photos with reserved uploads**

**Status** — Accepted for the first slice of F2, 29 November 2026

**Decision and reason** — Resize photos on the device and keep them in a bounded IndexedDB queue until uploaded. Store them privately in R2 under random keys, reserving the record before writing the object so an interrupted upload can be finished or swept. Serve them only through the Worker with the work order's access check. Alternatives considered were signed R2 URLs, which outlive a revoked assignment, and uploading originals, which costs storage and signal on site.

**Owning detail** — [ADR 0010](adr/0010-work-order-photos.md)

## D-6ef3c350-6b32-4744-b7e8-27868b1ca0b9

**Shift plans published as immutable revisions**

**Status** — Accepted for the planning part of F1, 29 November 2026

**Decision and reason** — Let administrators edit drafts freely and publish numbered, immutable revisions. A publish names the revision it was based on, and workers see only published revisions and what changed since the previous one. Alternatives considered were live editing, which shows half-made plans to workers, and per-shift publishing, which makes "what changed" hard to explain.

**Owning detail** — [ADR 0011](adr/0011-shift-planning.md)

## D-27d842b8-b18c-4090-aac9-0ab7a061316e

**Time records deleted only after a period the company sets, and only as approved weeks**

**Status** — Accepted for REL1, 30 November 2026

**Decision and reason** — Ship no default retention period for time records: nothing is deleted until an administrator chooses a period in whole years, from the company's own legal duty. Then delete each night only whole approved weeks that ended more than the period ago, with their corrections, approvals and audit events. Stop at the first week that is not approved. Delete expired sessions and spent invitations without a setting. A default period was rejected because the project cannot know each company's legal duty. Deleting by date regardless of approval was rejected because it could remove time no one has checked.

**Progress** — 30 November 2026: the same rule, with no default, now covers plans, accepted work orders and audit events, each with its own period ([ADR 0012](adr/0012-record-retention.md#amendment-plans-accepted-work-orders-and-audit-events-30-november-2026)).

**Owning detail** — [ADR 0012](adr/0012-record-retention.md)

## D-981e14ab-5353-417a-b72c-7235cea074b2

**A person is erased by a neutral label, only once nothing depends on them**

**Status** — Accepted for REL1, 30 November 2026

**Decision and reason** — Erase a former worker or member by replacing their name with a numbered neutral label everywhere it is stored, including approval snapshots. Delete their sign-in identity, sessions, invitations, absences and photos, and keep the records others depend on under the label. Refuse, listing every reason, while they are active, planned, assigned or have open work or unapproved weeks. Deleting all their rows was rejected because approved payroll weeks and other people's history would stop resolving. Erasing with obligations open was rejected because it would hide unfinished time and work.

**Owning detail** — [ADR 0013](adr/0013-erasure.md)

## D-c6725738-dbf8-4fc3-b344-2e4d1ae609ec

**Checkinatwork and CIaO adapters**

**Status** — Accepted by the project owner, 29 November 2026

**Decision and reason** — Flie builds an adapter for Checkinatwork (CIAW) and one for Check In and Out at Work (CIaO). CIAW is the regime in force for construction today and lets an employer or representative register a worker for the day, so it serves companies now. The owner chose to build it knowing that RSZ closes CIAW for works in immovable property when CIaO starts on 1 April 2027.

**Alternatives considered** — Building CIaO only, because of the short remaining lifetime of CIAW for construction. Declined by the owner.

**Affected tickets** — BE1, BE2 and BE3 cover both adapters. The CIAW adapter stops offering construction registrations on the configured CIaO start date.

**Owning detail** — [Belgian statutory attendance](belgium.md)

## D-bc8847cb-6945-48fe-90cf-5231e77fe3f3

**Official CIaO link per worksite**

**Status** — Accepted by the project owner, 29 November 2026

**Decision and reason** — An administrator can store the official Check In and Out at Work link of a worksite. Today then shows **Register official attendance** next to **Start work**. The action opens the government service, where the worker signs in and registers. Flie sends nothing and stores no result. Workers reach the official registration from the place where they start their day, without a mandate, certificate or national number in Flie. Until an adapter passes BE3, Flie records internal hours only.

**Alternatives considered** — Naming the official service in text only, which leaves the worker to find the right declaration; waiting for the CIaO adapter, which needs authority access and each worker's national register number.

**Affected tickets** — BE2 delivers the link first. I2 worksites gain the link field.

**Owning detail** — [Belgian statutory attendance](belgium.md#what-flie-does)

## D-480db0dd-8f0e-442e-baf6-0cf47d09e391

**Pilot limits and lifetimes**

**Status** — Accepted by the project owner, 29 November 2026

**Decision and reason** — The values chosen during implementation are the defaults for the pilot. They are fixed in code and no installation can change them yet.

| Value | Setting |
|---|---|
| Late recording window for a worker's own action | 7 days |
| Device clock tolerance ahead of the server | 5 minutes |
| Server session lifetime and offline grace | 14 days |
| Invitation link lifetime | 7 days |
| Sign-in attempt lifetime | 10 minutes |
| List sizes without pagination | 500 members or invitations; 1,000 sites, workers or assignments; 90 IDs per lookup |
| Unsent actions after sign-out | Kept on the device for the same account |

The source locations are listed in [Q-58284772-1c24-441d-8336-c26728adadce](open-questions-details.md#q-58284772-1c24-441d-8336-c26728adadce). Accepted exposure: within the 14-day grace, a person holding the unlocked phone can record internal time as the remembered member.

**Alternatives considered** — Shorter session and grace periods, which interrupt crews working without coverage; making the values installation settings now, which adds configuration before the pilot shows a need.

**Affected tickets** — I1, T1 and T2 keep their values. REL1 reviews them against the field pilot and the privacy review.

**Owning detail** — [ADR 0006](adr/0006-internal-time-events.md) and [ADR 0007](adr/0007-offline-outbox.md)

## D-9fb522ab-7439-4297-8243-1b23577ea5ed

**Each company chooses its identity provider and sign-in method**

**Status** — Accepted by the project owner, 29 November 2026

**Decision and reason** — The project selects and recommends no identity provider. Each company configures the OIDC provider it wants for its own installation and decides there how its workers sign in, including workers without a company email address. Flie stays provider-neutral ([ADR 0004](adr/0004-provider-neutral-sign-in.md)) and documents what a provider must support. The cost, administrator MFA, account recovery and the sign-in methods offered are the company's choice and responsibility. A Flie invitation is a link the administrator hands over by any means, so Flie itself needs no email address for a worker.

**Alternatives considered** — Selecting one provider for all installations after a cost comparison; building a Flie-owned sign-in such as a code or password, which the project rules exclude.

**Affected tickets** — A3 no longer prices identity providers. I1 is unchanged. REL1 checks the installation guide against at least one provider in staging.

**Owning detail** — [Sign-in configuration](deployment.md#sign-in-configuration)

## D-617450fd-c57e-4347-8a6c-b8f609c3e3a5

**Each company decides its workload, retention and charge exposure**

**Status** — Accepted by the project owner, 29 November 2026

**Decision and reason** — The project promises no €0 installation and defines no supported crew size, photo retention or backup policy. Each company decides, for its own cloud account, how many people and photos it handles, how long it keeps them, where it keeps backups and what charge it accepts. The project keeps resource use low, publishes what it measures and gives the company the means to decide: a cost estimate in the deployment guide, visible storage use, a retention setting and an upload budget that refuses new uploads before the company's chosen limit.

**Alternatives considered** — Publishing a guaranteed €0 profile for a stated workload, which the project cannot guarantee in another party's account; fixing retention in the application.

**Affected tickets** — A3 measures and publishes resource use per action instead of qualifying a €0 profile. F2 and REL1 deliver the upload budget, storage view and retention setting. The company deployment guide carries the estimate and the billing check.

**Progress** — 30 November 2026: F2 delivered the photo retention period and budget. REL1 delivered the time-record retention setting, unset by default ([D-27d842b8-b18c-4090-aac9-0ab7a061316e](#d-27d842b8-b18c-4090-aac9-0ab7a061316e)), and then periods for plans, accepted work orders and audit events, also unset by default.

**Owning detail** — [Company deployment](company-deployment.md)

## D-81b41073-d7a5-4f2f-9f28-5515df6c9e0c

**Several sign-in providers per installation**

**Status** — Accepted by the project owner and implemented, 29 November 2026

**Decision and reason** — An installation can offer up to eight standard OIDC providers, and each person chooses one on the sign-in or invitation page. A small company without an identity provider can then let people sign in with the personal accounts they already have. A sign-in attempt is completed only with the provider it started with, and unreadable configuration offers no provider.

**Alternatives considered** — One provider per installation, which forces one kind of account on everyone; requiring a broker service, which adds an account and a dependency; a built-in sign-in without a provider, left for a later decision.

**Affected tickets** — I1 (sign-in) and REL1 (a staging run with each real provider).

**Owning detail** — [ADR 0014](adr/0014-several-sign-in-providers.md)

## D-1c4cdf61-6e39-49cd-8a88-5c7fd334fa9e

**Each company decides its recovery targets**

**Status** — Accepted by the project owner, 30 November 2026

**Decision and reason** — The project sets no recovery point or restore time for an installation. Each company decides how much data it can afford to lose and how long a restore may take, and sets its backup frequency to match. The project supplies the [backup and restore runbook](deployment.md#backup-and-restore) and the rehearsal command, so that a company can time a restore of its own installation before it decides.

**Alternatives considered** — Project-wide targets of 24 hours and 4 hours, as first proposed for the pilot. Declined: the project operates no installation and cannot meet a target on a company's behalf.

**Affected tickets** — REL1 keeps the runbook and the rehearsal and no longer proposes targets.

**Owning detail** — [Backup and restore](deployment.md#backup-and-restore)

## D-4af09161-0295-485a-bbdc-c8442983d726

**Frontend first: the server keeps only what a phone cannot be trusted with**

**Status** — Accepted by the project owner, 30 November 2026

**Decision and reason** — New logic goes in the frontend unless it must run on the server. A smaller server is cheaper to run within a company's own account, has less to secure and upgrade, and keeps the app useful offline. The server keeps sign-in and sessions, authorisation, the rules that keep records valid, storage, audit, retention and erasure, scheduled work and anything that holds a secret. A phone can be altered by its holder, so a check made only in the frontend protects nothing.

**Alternatives considered** — Moving authorisation and record rules to the frontend, which would let a worker change their own hours or read a colleague's records; letting the browser reach the database directly, which D1 does not support safely; rewriting the existing server code, which would discard tested work for no gain to a user.

**Affected tickets** — All new work. The Belgian adapters keep only signing, sending and the receipt on the server. Existing endpoints stay as they are until changed for another reason.

**Owning detail** — [Architecture](../ARCHITECTURE.md#where-code-runs)

## D-2f33b6d2-09bb-4cec-aae9-b4063cc223c2

**Demo data: real Belgian names and streets, never a real combination**

**Status** — Accepted by the project owner, 30 November 2026

**Decision and reason** — The demo company that `npm run demo` builds looks Belgian so construction companies can judge Flie on familiar data. People get a common Belgian first name paired at random with a common Belgian surname; no name is chosen to refer to anyone. Every site address is a real street placed in a real city where no street of that name exists. Company names stay invented and marked as a demo. The test seed (`database/seed/demo.sql`) keeps its invented names.

**Evidence** — Each pair was checked with OpenStreetMap's Nominatim search on 30 November 2026, one request a second: the street was found in its home city and not in the target city. Kept: Kapucijnenvoer (Leuven) in Brugge, Graslei (Gent) in Mechelen, Leopold De Waelplaats (Antwerpen) in Gent, Meir (Antwerpen) in Leuven, Boulevard d'Avroy (Liège) in Namur, Rue des Croisiers (Liège) in Mons, Steenhouwersdijk (Brugge) in Kortrijk. Refused: Bondgenotenlaan (exists in Hasselt), Bruul and Rue de Fer (near matches in the target city). Streets found in many towns, such as Kerkstraat or Rue Neuve, are never used.

**Alternatives considered** — Invented names and `Exampletown` addresses, which reviewers found unconvincing; real addresses, which could point at someone's home; a separate repository for the generator, which would drift from the schema.

**Affected tickets** — None; demo tooling. A new site needs the same check, recorded here.

**Owning detail** — [Demo company](deployment.md#demo-company)

## D-6d167fc0-ac93-458d-a59f-2bd8b13147d6

**Rate limits per client for sign-in and per member for changes**

**Status** — Accepted for REL1, 30 November 2026

**Decision and reason** — Limit sign-in steps to 600 a minute per client address and changes to 300 a minute per signed-in member, with Cloudflare's rate-limiting binding behind a port and a counter in memory where the binding is absent. The limits stop runaway volume from filling D1 and the free allowances without ever refusing a crew signing in from one network or a phone's offline backlog. A refused request gets 429 and changes nothing, and phones keep refused work to send later.

**Alternatives considered** — A counter in D1, which is exact but spends one written row on every counted request, the same allowance the limits protect; limiting reads, which costs a call on every page without stopping anything that matters; no limits.

**Progress** — 30 November 2026: administrators now see the minutes of the last day in which a limit was hit, on the Overview, and the Worker logs a warning; neither stores the client address ([ADR 0015](adr/0015-rate-limits.md#amendment-alerts-when-a-limit-is-hit-30-november-2026)).

**Owning detail** — [ADR 0015](adr/0015-rate-limits.md)

## D-4b541b21-7cac-4b86-93c8-41f119841016

**Effective-dated deterministic Belgian compliance (proposed)**

**Status** — Proposed, not owner-approved. **Decision and reason** — Put country/regional applicability in versioned deterministic rules; frontend previews and server verifies authoritative record mutations, credentials and receipts. Keep historical rule and evidence versions. AI research/drafting only. **Alternatives** — Static checklist (insufficient for changes), LLM legal decisions (not auditable). **Affected tickets** — BC1–BC10. **Owning detail** — [Expansion plan](belgian-construction-plan.md).

**Progress** — 30 November 2026: BC1's first slice applies this locally in [ADR 0025](adr/0025-compliance-engine.md), accepted by the project owner on 2 December 2026 ([D-6425421c-77c4-4b00-869a-be533bc2854e](#d-6425421c-77c4-4b00-869a-be533bc2854e)). Rule versions in code record their instruments and the days they decide, and the server evaluates them from stored facts. Kept evaluations followed the same day in its [amendment](adr/0025-compliance-engine.md#amendment-kept-evaluations-30-november-2026). They record the rule version and facts, never change, and are marked stale when that day evaluates differently.

## D-1b6afc88-11fe-4da5-87e9-9cbb5e391da0

**Government links first, qualified adapters second (proposed)**

**Status** — Proposed. **Decision and reason** — Reuse existing BE2/BE3 pattern for new services; official links/manual evidence are useful without assuming API access, fees or mandates. No autonomous payment movement. **Affected tickets** — BC2–BC6, BC9–BC10. **Owning detail** — [Integrations](government-integrations.md).

## D-5194dbd6-40ba-46de-9c65-3f7f357e9aa3

**Public demo mode with one-click roles**

**Status** — Accepted by the project owner, 30 November 2026

**Decision and reason** — A demonstration installation can set `DEMO_MODE=public-demo` so reviewers sign in with one click as the synthetic administrator, supervisor or worker, without an identity provider. Reviewers need to try every role, and registering a provider client or sending invitations for a demo is a barrier. The mode is off whenever a sign-in provider is configured, shows a banner on every screen, turns off photo uploads and invitations, and resets the data to the synthetic seed every night.

**Alternatives considered** — Enabling `DEV_SIGN_IN` on a public host, declined because a real installation that copied the flag would open to anyone; a shared demo provider account, declined because the project runs no service and a shared password leaks; screenshots only, declined because reviewers could not try offline time recording or approvals.

**Affected tickets** — None in the roadmap; demo installations are outside the pilot gates. The REL1 rate limits apply to demos too.

**Progress** — 30 November 2026: the nightly reset loads the realistic demo company, moved to the current week, instead of the small seed ([ADR 0016 amendment](adr/0016-public-demo-mode.md#amendment-the-demo-company-snapshot-30-november-2026)).

**Owning detail** — [ADR 0016](adr/0016-public-demo-mode.md)

## D-1259376f-2cbf-4a29-86a3-a89d3179f875

**Official attendance ports, policy and submission lifecycle**

**Status** — Implemented locally with a mock provider on 30 November 2026; accepted by the project owner on 5 December 2026

**Decision and reason** — One pure resolver decides whether a registration goes to no provider, CIAW, CIaO or a person's review, from the activity, the declaration amount, the Brussels day and a configured CIaO start date. A submission is stored before it is sent, sent once under a dispatch lease, received only with a positive receipt, and never re-sent when its outcome is unknown. No provider is enabled by default, and internal time never creates a submission. This keeps Flie from guessing applicability, sending twice or showing success it cannot prove.

**Alternatives considered** — Deciding the provider inside each adapter, which would duplicate and hide the legal rules; retrying unknown outcomes automatically, which could file twice; queuing offline taps for later sending, which CIaO refuses after 10 minutes and the law treats as a missed registration.

**Affected tickets** — BE2 (this slice), BE3.

**Owning detail** — [ADR 0017](adr/0017-official-attendance-ports.md)

## D-032031c5-a4cf-482f-a475-f20ff84d2984

**CIaO adapter built against synthetic fixtures, off until fully configured**

**Status** — Implemented locally on 30 November 2026 and tested only against invented fixtures; accepted by the project owner on 5 December 2026; still needs BE3 in simulation

**Decision and reason** — The CIaO adapter follows the published OpenAPI 1.4.1. Each submission is sent as one item with its id as the custom reference, so a lost answer can be found by search instead of being sent again. Tokens come from the client credentials grant with a signed JWT assertion through `oauth4webapi`, so Flie writes no signing code. National and employer numbers and the place of work come from a separate restricted mapping, never from `official_submissions`. The adapter is off unless its flag, environment, client id, key and that mapping are all present; the mapping does not exist yet, so no installation can enable it.

**Alternatives considered** — Signing the assertion with Flie's own Web Crypto code, as the BE1 probe did, which the project's rule against own authentication cryptography excludes; storing national numbers with each submission, which would spread them; enabling the adapter from a flag alone, which could send without the identifiers it needs.

**Affected tickets** — BE2 (this slice), BE3.

**Owning detail** — [ADR 0018](adr/0018-ciao-adapter.md)

## D-8733233b-d639-40c4-bf70-1748586c6856

**Restricted official identifiers, national numbers sealed at rest**

**Status** — Implemented locally on 30 November 2026; accepted by the project owner on 5 December 2026

**Decision and reason** — Workers' national numbers, employers' official numbers and sites' places of work live in their own tables, entered by administrators only. The national number is sealed with AES-256-GCM under a Worker secret and shown back only by its last four digits. The official attendance adapter alone decrypts it, when it sends. A national number is a national identification number under Article 87 of the GDPR, and only an official registration the law requires needs it.

**Alternatives considered** — Storing the number in clear on the worker record, where every list, plan and export query could reach it; asking the worker to type it on each registration, which a shared reader and a worker without a phone cannot do; keeping it outside Flie, which would leave the adapter nothing to send.

**Affected tickets** — BE2 (this slice), BE3.

**Progress, 6 December 2026** — Correction to the wording, not to the decision ([reading](legal-analysis-2026-12-06.md)). "A national identification number under Article 87 of the GDPR" says more than that article does. Art. 87, read in the saved text (`gdpr-2016-679`), only lets member states set the specific conditions for processing a national identification number, and says that the number is then used only with appropriate safeguards for the person's rights and freedoms. It sets no purpose limit of its own. The limit to a defined purpose comes from art. 5(1)(b) of the GDPR and from the Belgian rules on the use of the national register number, which are not among the saved texts and are recorded as not read. The decision stands on data minimisation: Flie holds the number only for an official registration that needs it, sealed and apart from every other record.

**Progress, 6 December 2026, third reading** — The note above says the Belgian rules on the national register number "are not among the saved texts". They now are (`national-register-act-1983`, text to 3 April 2026), and the basis of the decision holds ([third reading](legal-analysis-2026-12-06.md#third-reading-texts-the-owner-saved), [REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd](regulations-details.md#reg-5a30188b-8bc3-42d2-917c-918d4c67b5fd)). An AI reading, not legal advice.

- **The registration asks for the number.** Each presence registration gives the national register number, or the number of art. 4, § 2, third paragraph, of the Crossroads Bank for Social Security Act of 15 January 1990 (royal decree of 11 February 2014, art. 7, 1°).
- **No authorisation is needed for that use.** "Er is geen machtiging vereist om het Rijksregisternummer te gebruiken wanneer dit gebruik uitdrukkelijk voorzien is door of krachtens een wet, een decreet of een ordonnantie" (National Register Act art. 8, § 1, third paragraph).
- **Other purposes are forbidden.** The number may not be used without authorisation, or for other purposes than the authorised ones (art. 8, § 8).
- **Sanction.** Using the number for other purposes is punished with prison of six months to ten years, a fine of €2,000 to €40,000, or one of the two (art. 13). Whether the Criminal Code reform changed these amounts is not in the copy.

So the purpose limit comes from the National Register Act itself, next to GDPR art. 5(1)(b). The number stays what the decision made it: sealed, apart, and used for the official registration only. It is never a sign-in key, a search key, an export column or a payroll field. Not saved: the Act of 15 January 1990, which a company's adviser needs for the number of workers who have no national register number.

**Owning detail** — [ADR 0019](adr/0019-official-identifiers.md)

**Progress, 6 December 2026, fifth reading** — The Crossroads Bank Act of 15 January 1990 is saved and read (Justel text to 8 July 2026); the decision is unchanged ([fifth reading](legal-analysis-2026-12-06.md#fifth-reading-texts-the-owner-saved), [REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd](regulations-details.md#reg-5a30188b-8bc3-42d2-917c-918d4c67b5fd)). The number of art. 4, § 2, third paragraph, the BIS number, may be used freely (art. 8, § 2), so the purpose ban and penalties recorded above concern the national register number only. Flie keeps one purpose lock for both numbers by choice. The Act leaves the number's format to the King, so any statement that a BIS number follows the same check rule as a national number is not verified by a saved text.

## D-79544ca0-6f91-4515-acf6-3f96215f2bbf

**No CIAW adapter; official Checkinatwork route until the CIaO start date**

**Status** — Accepted by the project owner on 30 November 2026. A company that wants the adapter may build and contribute it under the rules in ADR 0020

**Decision and reason** — Build no CIAW adapter now. Covered construction leaves CIAW on the CIaO start date, announced for 1 April 2027, so an adapter would serve about four months. Its WS-Security and SAML holder-of-key signing would need either an XML-signature library around which Flie still writes its own security structure, or a separate signing host if the qualified certificate's key is on a hardware token. And it could not be proven before a registered company runs BE3. Until the start date, companies register daily presence through the official Checkinatwork service. Flie shows the CIAW decision with a pointer to that service and never records a submission or a success.

**Alternatives considered** — An adapter with `xmldsigjs` in the Worker, preferred if the owner wants one and the key can be exported; a separate signing host, needed if it cannot; BE1's own signing code, excluded by the rule against own authentication cryptography.

**Affected tickets** — BE2, BE3.

**Owning detail** — [ADR 0020](adr/0020-ciaw-signing.md)

## D-2d3bbb36-63b3-407e-b5c1-d575f04266e8

**Flie serves Belgian construction companies as fully as it can**

**Status** — Accepted by the project owner, 30 November 2026

**Decision and reason** — Flie aims to cover as much of a Belgian construction company's work as software can: time and attendance, the official registrations, declarations of works, withholding checks, subcontractor and posted-worker files, sector payroll and mobility data, weather interruptions, inspection files, safety records, handover and billing. The scope in the [Belgian construction plan](belgian-construction-plan.md), tickets BC1 to BC10, is approved as the direction of the project. Each company deploys and hosts its own installation, so every part must work from the release and its documentation alone.

**What this does not change** — The plan's order and its gates. A ticket is built only after its legal instrument, effective date and official contract are identified and recorded. A rule the project could not validate is shown as unknown, never as compliant. No official filing, payment or live government request happens without a qualified adapter and the company's explicit authorisation. The worker's Today screen stays simple, and internal time stays separate from official registration.

**Alternatives considered** — Keeping Flie to internal time registration only, with the wider scope as unapproved research. Declined by the owner.

**Affected tickets** — BC1 to BC10, and BC11 to BC21 added the same day, alongside the existing BE, B, C and E tickets they extend.

**Owning detail** — [Belgian construction plan](belgian-construction-plan.md)

## D-3a9722da-0993-46f9-ab21-ba75ac04c46b

**Peppol through the company's own provider, in three steps**

**Status** — Accepted by the project owner, 30 November 2026

**Decision and reason** — Flie exchanges invoices over Peppol through an access-point provider that each company chooses and pays for. Flie operates no access point. Structured electronic invoices have been mandatory between Belgian VAT-liable businesses since 1 January 2026, in-scope businesses must also be able to receive them, and a PDF alone no longer suffices ([federal e-invoicing page](https://efactuur.belgium.be/nl/article/voor-wie-wordt-e-facturatie-verplicht), read 30 November 2026). The work is ordered by value to a contractor:

1. Hand approved hours and completed work orders to the invoicing tool the company already uses.
2. Receive supplier invoices and credit notes and allocate them to project costs.
3. Send invoices and credit notes from Flie once it issues them (B3).

Peppol is required for invoices to Belgian businesses and to government, and optional for private customers.

**Alternatives considered** — Keeping Peppol optional, which no longer matches Belgian law for business customers; Flie running its own access point, which needs certification and a hosted service the project does not offer; sending first, which duplicates what a company's accounting package already does.

**Affected tickets** — B3, B4 and BC10. The provider's key is a secret and stays on the server; previews, allocation screens and file formatting stay in the frontend.

**Progress, 6 December 2026** — Correction to the reason, not to the decision ([reading](legal-analysis-2026-12-06.md), [legal sources](legal-sources.md#e-invoicing), [REG-019a5498-2f02-43db-8529-6529811af2ee](regulations-details.md#reg-019a5498-2f02-43db-8529-6529811af2ee)). "Peppol is required" and "a PDF alone no longer suffices" say more than the law that was read:

- **What the law requires.** Art. 53, § 2bis, of the VAT Code asks a taxable person established in Belgium for a structured electronic invoice that meets the standards the King sets for semantics, syntax and transmission. The parties may agree on another format that respects the European e-invoicing standard. The Acts read do not name Peppol.
- **Where Peppol comes from.** From the federal e-invoicing page, which is guidance and not law, and from the royal decree that sets the standards, which is **not saved** and was not read.
- **An exception since 20 February 2026.** No structured invoice is due where the recipient cannot receive one for technical reasons; an ordinary invoice is still due (Act of 10 February 2026).
- **To government.** The Public Procurement Act requires the European standard EN 16931 and does not name Peppol either.

Read the decision as: Peppol is the default network named by the federal guidance, and the route Flie plans. Flie does not tell a company that the law requires Peppol. What Flie shows or refuses when an invoice to a business customer is not structured is to be decided before B4 is built; the B4 acceptance line that said such an invoice "cannot be sent as a PDF alone" is withdrawn.

**Progress, 6 December 2026, third reading** — The correction above went too far on one point and is corrected here; it stays as written for the record ([third reading](legal-analysis-2026-12-06.md#third-reading-texts-the-owner-saved), [REG-019a5498-2f02-43db-8529-6529811af2ee](regulations-details.md#reg-019a5498-2f02-43db-8529-6529811af2ee)). The royal decree that sets the standards is now saved and read: royal decree of 8 July 2025, in force 1 January 2026 (`e-invoicing-royal-decree-2025-07-08`). An AI reading, not legal advice.

- **Peppol is the default, in binding text.** Art. 13ter of royal decree no. 1 asks for the structured invoice in Peppol BIS, UBL version, sent over the Peppol network. "Where Peppol comes from" above no longer holds: it comes from the royal decree, not only from guidance.
- **Another format only by agreement.** The parties may agree on another format that meets the European e-invoicing standard, and then on another digital way of sending. A company that does so must still have the means to issue and receive under the default rule (art. 13quater).
- **A fine for lacking the means.** €1,500 for the first infringement, €3,000 for the second and €5,000 for the following ones (royal decree no. 44). A repeat counts only when it is established at least three months after the previous one. No tolerance period is in the decree.
- **Unchanged.** No structured invoice is due where the recipient cannot receive one for technical reasons. For public authorities the Public Procurement Act still names the European standard only.

Read the decision now as: "Peppol is required for invoices to Belgian businesses" is right as the default rule, with the agreed alternative and the technical exception as its limits. "And to government" is still not shown by the law that was read. Flie may tell a company that royal decree no. 1 makes Peppol the default for invoices to business customers. The B4 line "cannot be sent as a PDF alone" stays withdrawn, and what Flie shows or refuses for a business customer is still the owner's to decide before B4 is built; Flie blocks nothing on legal grounds until then. Step 1, handing work to the company's own invoicing tool, does not give a company the technical means: it needs its own access point either way. Proposed, not built: say so, with the fine and its source, in the deployment guide and in Settings when B4 is built.

**Owning detail** — [Commercial workflows](commercial-and-hosting-options.md#ticket-b4)

**Progress, 6 December 2026, fifth reading** — New facts for the planned Settings and deployment-guide text; the decision is unchanged ([fifth reading](legal-analysis-2026-12-06.md#fifth-reading-texts-the-owner-saved), [REG-019a5498-2f02-43db-8529-6529811af2ee](regulations-details.md#reg-019a5498-2f02-43db-8529-6529811af2ee)). An AI reading, not legal advice.

- **The other two fines are read.** Royal decree no. 44, annex, section 2, rubric I: point A, an invoice not issued in time, costs €50, €125 and €250 per invoice for a first, second and following infringement, with maxima of €500, €1,250 and €5,000; point B, an invoice that fails another obligation, costs €25 for a first, purely accidental infringement (minimum €50, maximum €250) and otherwise the same steps as point A. Point C, lacking the technical means, is as recorded above. Flie may show the three points as sourced information and predicts no fine.
- **Rounding on a structured invoice is now a legal rule.** Since 1 January 2026 the rounding rules of the standards of art. 13ter apply (royal decree no. 8, art. 1, fourth paragraph). The standards' own rules are not saved; read them in the Peppol specification before B4 states them.
- **Invoice particulars.** Art. 5 of royal decree no. 1 is read; it lists no payment reference, due date or bank account. A reverse-charge invoice carries the words "Btw verlegd" (§ 1, 9°bis).
- **A date.** Art. 4 of the royal decree of 8 July 2025 was repealed on 31 December 2025, the day the royal decree of 17 December 2025 was published, not "from 1 January 2026".

## D-0e315a4b-e83a-4397-9708-fdfe7b7f8ba9

**Holiday and absence requests with fixed reasons, approved onto the plan**

**Status** — Accepted by the project owner, 30 November 2026; implemented locally for E2's first slice

**Decision and reason** — A worker asks for consecutive whole or part days in the company's time zone, for a reason from a fixed list with no free text and no sickness category, so no health or family detail is collected. An administrator approves or refuses; the worker cancels while pending or before the first day. Approval writes the days into the plan's absences, so the existing shift checks apply, and is refused while a draft shift overlaps. Requests are online only, replay-safe and versioned.

**Alternatives considered** — A free-text reason, which invites medical detail; a sickness category, which is health data and not something to approve; approving over a conflicting shift with an acknowledgement, which leaves a worker both planned and on leave; planning reading approved requests directly, which would add a second absence source to every shift check; queuing requests offline, which could send one days later over a newer plan.

**Affected tickets** — E2 (this slice; payroll mappings and reconciliation follow), BC5, BC12.

**Progress, 4 December 2026** — An [amendment](adr/0024-absence-requests.md#amendment-approve-and-remove-the-overlapping-shifts-in-one-step-4-december-2026), accepted by the owner on 5 December 2026, applies [D-935cac80-74d5-4432-a859-66e6421db681](#d-935cac80-74d5-4432-a859-66e6421db681): approval may name the overlapping draft shifts, and the server removes them in the same versioned, audited transition, so one timeline holds without a separate trip to the plan.

**Owning detail** — [ADR 0024](adr/0024-absence-requests.md)
## D-127da0a2-919a-4f84-937e-93c003683040

**Mileage from typed odometer readings, never from location**

**Status** — Accepted by the project owner, 30 November 2026, for E3

**Decision and reason** — Record vehicle mileage as trips with a start and an end odometer reading typed by the driver, on a vehicle assigned to them that day, with no location data. A vehicle has one unit for life and is with one worker a day; readings of one vehicle may not overlap or go back in time, and only an administrator corrects them, with a reason, keeping what was recorded. The list is scoped by role and the CSV is made on the device. This meets the need for kilometres per vehicle and per person without continuous tracking, which Flie does not do.

**Alternatives considered** — GPS trip logging on the phone or a vehicle tracker, declined because it is continuous location tracking; letting workers correct their own trips, deferred until trips have a review step; a server-built CSV, not needed because no approval snapshot has to be locked.

**Affected tickets** — E3; later C4 (vehicle terminals) maps to these vehicles.

**Progress, 4 December 2026** — An [amendment](adr/0021-vehicles-and-mileage.md#amendment-an-administrator-records-a-missed-trip-4-december-2026), accepted by the owner on 5 December 2026, applies [D-935cac80-74d5-4432-a859-66e6421db681](#d-935cac80-74d5-4432-a859-66e6421db681): an administrator records a trip a worker missed past the seven days, for that worker, with a reason kept on the trip (migration 0057) and in the audit event; the reading checks are unchanged.

**Owning detail** — [ADR 0021](adr/0021-vehicles-and-mileage.md)

## D-2d58b076-55fc-42a1-8415-ed35886d6a42

**Versioned payroll mappings and a payroll file reconciled in the browser**

**Status** — Accepted by the project owner as a generic export, 30 November 2026; implemented locally for E2's second slice

**Decision and reason** — An administrator enters the code the company's payroll provider uses for approved working time and for each absence category; Flie ships no provider's codes. Each save is a new, immutable version effective from a later Monday, audited, so the version in force for a week is unique and an earlier file can be built again. The server keeps the versions, who may change them and the approved figures; the browser builds the payroll file in exact minutes and reconciles its totals per worker and kind with the approved hours (snapshots that include corrections) and approved leave, and refuses the download when a used kind has no code or a total differs.

**Alternatives considered** — Built-in codes for named Belgian payroll providers, which Flie cannot verify and must not guess; editing a mapping in place, which would change files already handed to payroll; building the file on the server, which the frontend-first rule reserves for what must be trusted; decimal hours, which cannot show every minute exactly; dropping minutes of an unmapped kind with a warning, which would let payroll miss approved time.

**Affected tickets** — E2 (this slice), T3, BC5.

**Progress, 4 December 2026** — An [amendment](adr/0023-payroll-mappings.md#amendment-a-missing-code-never-holds-the-file-back-4-december-2026), accepted by the owner on 5 December 2026, applies [D-935cac80-74d5-4432-a859-66e6421db681](#d-935cac80-74d5-4432-a859-66e6421db681): a kind of hours without a code, or a week with no version in force, no longer blocks the download. Its lines stay in the file with an empty code, named once on the screen, so the file still reconciles to the minute; versions keep their strictly later Monday.

**Owning detail** — [ADR 0023](adr/0023-payroll-mappings.md)

## D-9b53b3a2-c4ac-4e06-9585-0b19631090b1

**Authenticated shared demo with Google and Microsoft and selectable synthetic personas**

**Status** — Accepted by project owner, 30 November 2026; implementation pending. Extends D-5194dbd6-40ba-46de-9c65-3f7f357e9aa3 for the hosted demo only.

**Trigger** — Real reviewer authentication while retaining every fictional role without invitations or repeated provider login.

**Alternatives** — Anonymous sign-in (retired after cutover); provider account per persona (rejected); private workspaces/database clones (explicitly rejected by owner).

**Decision and reason** — One separate synthetic company, shared D1 database and independent reviewer sessions. Google and Microsoft (personal and work/school accounts); automatically provision reviewers, never company members. Select an active fictional person by role; derive permissions and assignments server-side. Switch freely without provider re-login. Preserve nightly reset and morning refresh, demo restrictions, free-tier target, local development and production invitation-based OIDC. Shared edits are accepted.

**Affected tickets** — [DEMO-AUTH](implementation-plan.md#ticket-demo-auth), I1/T2/REL1 regression coverage. Real-provider qualification is a release gate.

**Owning detail** — [ADR 0016 amendment](adr/0016-public-demo-mode.md#amendment-authenticated-shared-demo-approved-30-november-2026).

## D-4e513975-f36e-4d9e-ac0d-cd4c7fe41750

**An experimental Node.js host with SQLite and S3-compatible storage**

**Status** — Accepted by the project owner as experimental, 30 November 2026

**Decision and reason** — Serve the unchanged Worker module on Node.js, with D1 replaced by Node's built-in SQLite and R2 by a private S3-compatible bucket signed with `aws4fetch`, so a company can leave Cloudflare without a second code base. The same API conformance suite runs on both hosts, and an import moves a Cloudflare backup across with checksums compared. It stays experimental until a hosted S3 provider, sign-in through an identity provider, a reverse proxy and backups on the Node host are proven.

**Alternatives considered** — A separate Node.js application, which would fork the domain and the HTTP layer; injecting S3 through the `ObjectStore` port instead of imitating the R2 binding, which is cleaner but changes the Worker's wiring. The binding imitation was kept for this slice; every R2 feature Flie uses later must also be added to the S3 adapter.

**Affected tickets** — REL2.

**Owning detail** — [ADR 0022](adr/0022-node-host.md)

## D-6425421c-77c4-4b00-869a-be533bc2854e

**Compliance engine with versioned rules and kept evaluations**

**Status** — Accepted by the project owner, 2 December 2026; implemented locally for BC1's first two slices

**Decision and reason** — Each rule version records its legal instruments, jurisdiction, register entry and the days it decides. An obligation for a site, day and party is required, not applicable or unknown, with a reason and a next action. Unknown is never treated as not required, and only obligations whose instrument and effective date are recorded are evaluated. The server evaluates from stored facts only; the browser words, groups and sorts. An administrator keeps an evaluation as evidence with the facts and rule version it used. It never changes and is marked stale when that day now evaluates differently. On a required one, a person records confirmed, remarks or refused with an optional reference, never an authority's answer. This keeps every result traceable to its law and its inputs, and keeps a later rule from rewriting what was decided before.

**Alternatives considered** — A static checklist, which cannot follow a change in the law; guessing applicability when a fact is missing, which hides gaps; rewriting kept results when rules change, which loses what was known at the time; AI legal decisions, which cannot be audited.

**Affected tickets** — BC1, and the later BC tickets whose rules it will evaluate.

**Owning detail** — [ADR 0025](adr/0025-compliance-engine.md)

**Progress** — 2 December 2026: a [second amendment](adr/0025-compliance-engine.md#amendment-site-region-and-project-scope-2-december-2026), accepted by the project owner the same day, records each site's region and each project's contract value, place in the chain and subcontracting levels. It adds no rule. The facts are evaluation inputs, so a kept evaluation names them and becomes stale when they change; regional rules stay unknown while a site has no region. Implemented locally with synthetic data. The same day, at the owner's request, two [company choices](adr/0025-compliance-engine.md#amendment-company-choices-2-december-2026) were added, both off until an administrator sets them: whether supervisors see a project's contract value, and whether a person's data export lists the kept evaluations they kept or recorded a status on. A [fourth amendment](adr/0025-compliance-engine.md#amendment-duties-per-person-on-site-2-december-2026), accepted by the owner the same day, evaluates each person assigned to a site for the duties the rules give the person on site. Administrators see everyone, supervisors the people of their own sites, and each person only their own duties today. Nothing is stored, and a validated rule that gives a person no duty is not applicable to them whatever the facts. A [deadlines amendment](adr/0025-compliance-engine.md#amendment-deadlines-2-december-2026), accepted by the owner on 3 December 2026, gives a required duty the deadline its rule version records: CIAW each working day before work begins, CIaO in real time; every other duty shows none.

## D-37b57347-eaf2-4818-bcbb-54f3466608a2

**Email-code sign-in for the authenticated demo through an OIDC provider**

**Status** — Accepted by the project owner, 2 December 2026, with the rule that Flie never stores passwords or other sign-in credentials. Implemented; enabled on the hosted demo by configuration.

**Decision and reason** — Reviewers without a Google or Microsoft account may sign in to the authenticated demo with a one-time code sent by email. The code is sent and checked by a third OIDC provider, Auth0 on its Free plan for the hosted demo, never by Flie, which keeps implementing no authentication cryptography and receives only a verified issuer and subject, as for Google and Microsoft. A provider entry may set `"kind": "email-code"` so the sign-in page names the method in its own words in English, Dutch and French.

**Alternatives considered** — Codes generated, stored and emailed by Flie, which would mean writing authentication code and paying for email delivery; Microsoft Entra External ID, which needs an Azure subscription and bills past its free allowance; Cloudflare Access one-time PIN, whose free plan stops at 50 users.

**Affected tickets** — DEMO-AUTH.

**Owning detail** — [ADR 0016 amendment](adr/0016-public-demo-mode.md#amendment-email-code-sign-in-for-the-demo-accepted-2-december-2026)

## D-2a4f1c7d-ec4b-464e-bbfd-004e6cd0f106

**Materials booked on work orders as an append-only ledger with reversals**

**Status** — Accepted by the project owner, 2 December 2026. Implemented locally with synthetic data.

**Decision and reason** — Material used on a work order is booked as rows of item, quantity in thousandths and a unit from a fixed list, while the order is in progress or completed. A row is never edited or deleted by a person; a mistake is undone by a reversal row with the opposite quantity, once, and a reversal is never reversed. The assigned worker books, also offline through the outbox, and undoes their own rows; the site's supervisor and administrators book and undo any. Booking does not change the order's version, so queued work-order actions still apply. The ledger stays auditable and simple to bill from later, without prices, stock or suppliers.

**Alternatives considered** — Editable lines with a change history, which make totals depend on the history being read correctly; quantities as decimals, which bring floating-point rounding into a ledger; booking on accepted orders, which needs the signed revision model first.

**Affected tickets** — E1, C5.

**Owning detail** — [ADR 0026](adr/0026-materials-ledger.md)

## D-857bd205-5803-4488-9da4-bd3058fee313

**Customer signatures bound to the work-order version and summary they were shown**

**Status** — Accepted by the project owner, 2 December 2026, with offline signing. Implemented locally with synthetic data.

**Decision and reason** — On a completed work order, the customer types their name and may draw a signature on the worker's phone. The phone sends the order version and a SHA-256 digest of the summary it showed; the server refuses the signature if the order moved on or its summary differs, and otherwise stores a snapshot of the order with its digest. A later completion needs a new signature. The drawing is stored as stroke points in D1, so no object storage or paid service is needed, and the signature waits in the outbox when offline. Flie claims no legal effect ([REG-50f8ba6a-1828-4cd3-b829-393a2fc28e1d](regulations-details.md#reg-50f8ba6a-1828-4cd3-b829-393a2fc28e1d)).

**Alternatives considered** — An image in R2, which a free demo does not have; signing online only, which fails where sites have no signal; storing the signature against the order without a digest of what was shown, which cannot prove what the customer saw.

**Affected tickets** — E1.

**Progress** — 2 December 2026: a [copy for the customer](adr/0027-customer-signatures.md#amendment-a-copy-for-the-customer-2-december-2026), accepted by the owner on 3 December 2026, shows the current signed work as a page the phone prints or saves as a PDF, made in the browser with nothing stored or sent.

**Owning detail** — [ADR 0027](adr/0027-customer-signatures.md)

## D-c01b36af-f2e2-4735-a410-19ef1659f877

**Sending the customer's copy by e-mail, from the phone or through a configured provider**

**Status** — Accepted by the project owner, 3 December 2026, with Resend as the first provider. Implemented locally with a mock provider; nothing has been sent to Resend.

**Decision and reason** — The owner asked for both ways of sending and for keeping the customer's address. The signing screen takes an optional e-mail address, kept with the signature and suggested for the next signature at the same site. From the phone, the copy opens in the phone's mail app with the address filled in, or is shared as a picture: free, and nothing passes through Flie. From the server, a company that configures a mail provider sends it from its own address; it is off unless fully configured and always off in a demo, so a free demo never e-mails anyone. Each server send is recorded with its outcome, and its id is the provider's idempotency key.

**Alternatives considered** — Phone only, which leaves no record and sends from the worker's own account; server only, which needs a paid or configured service a demo does not have; Cloudflare's own Worker e-mail, which sends only to addresses verified in advance.

**Affected tickets** — E1.

**Owning detail** — [ADR 0028](adr/0028-customer-copy-by-email.md)

## D-9687796e-9dfa-4ce2-beaf-a88a3fe5ac41

**The chain of companies on a project, recorded by hand**

**Status** — Accepted by the project owner, 3 December 2026. Implemented locally with synthetic data.

**Decision and reason** — BC2's first slice records facts only. Administrators record each project's chain: the client, the main contractor and the subcontractors, who hired whom, a company number checked with its mod-97 digits, the contract value and dates, and for each contract what a person knows of its declaration of works: not declared yet, declared with its reference and day, or not required according to their adviser with a reason. Flie sends nothing and sets no status itself; a link opens the official service. The declaration of works stays unknown in the compliance engine until its instrument and effective date are recorded, so these facts are ready for that rule and a later Catena adapter.

**Alternatives considered** — Building the declaration rule now, which the register cannot support; a Catena adapter, which needs authorisation and a recorded contract; keeping only the count of subcontracting levels, which cannot say which contract was declared.

**Affected tickets** — BC2, BC4.

**Owning detail** — [ADR 0030](adr/0030-project-chain.md)

## D-248b86cb-09bc-4dfd-a82e-6ccbfd71e3fd

**A subcontractor and posted-worker dossier, recorded by hand**

**Status** — Accepted by the project owner, 3 December 2026, as the first slice of [BC4](belgian-construction-plan.md#ticket-bc4). Implemented locally with synthetic data.

**Decision and reason** — Administrators record, per worker and per employer, the documents that back up their presence on site: a reference, the days it is valid, who checked it and when, for a fixed list of kinds (Limosa declaration, A1 certificate, work permit, qualification; liability and workplace accident insurance). Each engagement gets a posting status a person sets: unknown, domestic, posted to Belgium or exempt according to the adviser. The browser shows what ends soon or has ended and what is not recorded, and the Overview counts it. Flie stores no copies of documents, says *not recorded* rather than *required*, and no rule reads these facts, because the regulatory register does not yet record which document the law requires ([REG-780d9ef1-f339-41fe-8732-1c158757b304](regulations-details.md#reg-780d9ef1-f339-41fe-8732-1c158757b304)).

**Alternatives considered** — Uploading scans of the documents, which stores identity papers and needs R2; a Limosa or KBO adapter, which needs a recorded contract and authorisation; marking documents as required, which the register cannot support; e-mail reminders, left for a later slice.

**Amendment (proposed 4 December 2026, accepted by the project owner on 5 December 2026)** — A [supervisor's view of validity](adr/0031-subcontractor-dossier.md#amendment-a-supervisors-view-of-validity-on-the-site-page-4-december-2026) on the site page: through `GET /worksites/:id/dossier`, a supervisor of the site today reads, for its crew and their employers, how each worker is engaged today and each current document's kind, name and days, never the reference, country, note, checker or a withdrawn document. Worked out in the browser, no writes, no rule, no migration.

**Affected tickets** — BC4, BC8, BC11.

**Owning detail** — [ADR 0031](adr/0031-subcontractor-dossier.md)

## D-651b038f-534c-4a7f-9411-3d4cd458559d

**A ready-to-start check, worked out in the browser**

**Status** — Accepted by the project owner, 3 December 2026, as the first slice of [BC11](belgian-construction-plan.md#ticket-bc11). Implemented locally with synthetic data.

**Decision and reason** — A **Ready to start** section on the Plan page shows administrators, for today or tomorrow, each planned worker and site as a gap (no engagement that day, no declaration recorded for the site, CIaO required without an official registration link, an ended qualification), as unknown (posting not recorded, a posted worker with no current Limosa or A1 recorded, an obligation the catalogue cannot decide) or as ready, with the next action. It is worked out in the browser from five existing administrator requests, with no new endpoint, table or route, because every fact is already readable and the first download has no room for a new route. It never says that a government declaration exists.

**Alternatives considered** — A server endpoint that computes the items, against the frontend-first rule; a separate page with its own menu entry, which the first-download budget cannot hold; treating a posted worker without Limosa as a breach, which the register cannot support.

**Affected tickets** — BC11, BC4.

**Progress, 3 December 2026** — An [amendment](adr/0032-ready-to-start-check.md#amendment-a-supervisors-view-and-a-count-on-the-overview-3-december-2026), accepted by the owner on 5 December 2026, changes who sees the check: supervisors see it on the Obligations page for the published plan at the sites they supervise, and the Overview counts today's and tomorrow's gaps and open questions. Both read one new endpoint, `GET /ready-check`, scoped by the server to the caller's role and assignments and returning only the dossier entries the check needs, instead of the five administrator requests; the check itself stays in the browser.

**Owning detail** — [ADR 0032](adr/0032-ready-to-start-check.md)

## D-3f38b2f3-e90a-46f2-a66e-fb73019d4fbe

**Customer accounts by invitation, with a read-only project link for small jobs**

**Status** — Accepted by the project owner, 3 December 2026, as the design of [BC18](belgian-construction-plan.md#ticket-bc18). Planned; not implemented. The amendment on ending access, export and erasure was accepted the same day.

**Decision and reason** — A customer of the company can follow their own projects in Flie: the visits the office confirmed (date and morning, afternoon or whole-day window), selected photos, and later extra works to approve and the handover sign-off. An administrator invites the customer by name and email address; the customer signs in with any provider the installation offers, including a code by email through an OIDC provider, and Flie binds the provider's issuer and subject, never the email address. Customers are a separate kind of principal with their own sessions and endpoints, not a member role, and never see worker names, shift times, hours or costs. For small jobs the office may instead share a read-only link per project that expires and can be revoked; it shows visits and selected photos only, and every action needs an account. An account proves who approved, and a forwarded link exposes little.

**Alternatives considered** — A link only (the first BC18 plan), whose approvals cannot show who gave them; a customer role among members, where one forgotten check leaks staff data; signing in by email address, which allows takeover through an unverified claim; showing the published plan, which exposes workers and every reshuffle.

**Affected tickets** — BC18, and BC9, BC10 and BC19 for approvals.

**Progress** — 3 December 2026: the first slice works locally with synthetic data: customer accounts by invitation, confirmed visits and "I can't be there" ([ADR 0029](adr/0029-customer-access.md#first-slice-3-december-2026)). The link, photos, approvals, and customers in export, erasure and record retention remain. Later that day: the read-only link ([second slice](adr/0029-customer-access.md#second-slice-the-read-only-link-3-december-2026)), and deactivation when access ends, export, erasure and retention of customers and visits ([amendment](adr/0029-customer-access.md#amendment-ending-access-export-and-erasure-accepted-3-december-2026), accepted by the owner on 3 December 2026). Photos and approvals remain.

**Owning detail** — [ADR 0029](adr/0029-customer-access.md)

## D-dbb2d08a-d0ad-4634-85b0-1f17fde30a50

**Low-emission zones checked against planned vehicles, from rules the company records**

**Status** — Accepted by the project owner, 3 December 2026, as the first slice of [BC21](belgian-construction-plan.md#ticket-bc21); implemented locally with synthetic data.

**Decision and reason** — Flie ships no zone rule. Administrators record each zone the company works in and versions of its criteria from a day (per fuel and vehicle category: allowed, not allowed, or from a minimum Euro standard), each with the title and https address of the published source and the day it was read. Each vehicle gets its fuel, category and Euro standard from its papers, and a site may lie in one zone. The Plan page works out in the browser, for each planned shift whose worker holds a vehicle that day, whether the version in force lets it in; unknown is never allowed. A planner who keeps a plan against a warning gives a reason, stored with the rule version it answered, so a newer version warns again. The cities' instruments, criteria and dates are not recorded in the [regulatory register](regulations-details.md#reg-a369e077-a654-4e3f-b307-d2831aaaa87f) and change over time, so the project cannot vouch for them in every release.

**Alternatives considered** — Shipping criteria for the Belgian zones in the code, which needs each instrument and date recorded and a release for every change; reading a vehicle register by plate, which needs an authorised service and personal data; refusing to plan a vehicle that may not enter, which would block a legitimate day permit; evaluating on the server, which the frontend-first rule leaves to the browser because nothing is decided that the server must trust.

**Affected tickets** — BC21, E3, F1.

**Owning detail** — [ADR 0035](adr/0035-low-emission-zones.md)

## D-4fc4dd04-82c1-4e47-b323-3c33938d6d67

**Crew messages in each worker's language, translated by people**

**Status** — Accepted by the project owner, 3 December 2026, as the first slice of [BC20](belgian-construction-plan.md#ticket-bc20); implemented locally with synthetic data.

**Decision and reason** — Administrators, and supervisors for the sites they supervise today, send an instruction or safety note to the workers assigned to a site today or tomorrow. The recipients are fixed when it is sent. The sender writes the original and may add up to five versions in other languages from a fixed list; Flie translates nothing, so no machine-made wording reaches a crew as if a person had checked it. The server returns every version and stores no language preference, because a language can hint at nationality; each phone picks the version in the message language chosen on that device, or shows the original marked as not translated. A recipient confirms having read it online only, so the recorded time is when Flie received it, with the language of the version shown. Sent messages are never edited; they follow plan retention, and erasure removes a person's recipient rows.

**Alternatives considered** — Machine translation, which would put unreviewed wording into safety notes; a language preference stored per worker, which records more about the person than the message needs; confirming offline with the phone's time, which would let a confirmation be backdated; editing sent messages, which would change what someone already confirmed.

**Amendment, 3 December 2026 (accepted)** — At the owner's request, the sender's browser may suggest a translation with its built-in, on-device translator. The sender corrects it and confirms having checked it before sending, and the crew sees that the version was suggested by a translator and checked by the sender. Nothing is translated on the server or sent to a third party. See the [ADR 0034 amendment](adr/0034-crew-messages.md#amendment-suggestions-from-the-browsers-built-in-translator-3-december-2026).

**Affected tickets** — BC20.

**Owning detail** — [ADR 0034](adr/0034-crew-messages.md)

## D-218b731b-c0de-4b4c-a0ff-e1a5c3ff2f05

**The company's days off in planning, entered by the company with their origin**

**Status** — Accepted by the project owner, 3 December 2026; implemented locally with synthetic data.

**Decision and reason** — BC12's first slice. Administrators enter public holidays, collective rest days and the building holiday by hand or from a CSV file read in the browser, each with where its dates come from; Flie ships no dates and decides no day off. The plan marks these days and warns about shifts on them; a shift is planned on one only with a reason, which the server requires and keeps with the shift. Changing the calendar changes no shift, published plan or time record. Workers see the next 60 days' days off on Today.

**Alternatives considered** — Shipping each year's Belgian public holidays and sector days, which the project cannot keep current or vouch for; a warning only, with no reason kept, which leaves no record of why a crew worked on a closure day; blocking shifts on days off, which stops urgent work the company may decide to do.

**Affected tickets** — BC12, and later E2 and BC5 for counting days off.

**Progress, 4 December 2026** — An [amendment](adr/0033-company-calendar.md#amendment-a-reason-is-optional-on-a-day-off-4-december-2026), accepted by the owner on 5 December 2026, applies [D-935cac80-74d5-4432-a859-66e6421db681](#d-935cac80-74d5-4432-a859-66e6421db681): a shift on a company day off is no longer refused without a reason (`company-day-off` is gone). The form warns and offers an optional reason, kept when given; the week counts shifts on a day off without a reason in a neutral notice.

**Owning detail** — [ADR 0033](adr/0033-company-calendar.md)

## D-3540182e-6265-4dde-b043-b42c17a073f1

**Temporary agency workers under the agency as employer, with invoice hours checked against approved weeks**

**Status** — Accepted by the project owner on 3 December 2026 with [ADR 0038](adr/0038-agency-workers.md); implemented locally with synthetic data as the first slice of [BC15](belgian-construction-plan.md#ticket-bc15).

**Decision and reason** — An employer can be marked as a temporary work agency; an agency worker is a worker whose dated engagement is with that employer, so the agency stays the legal employer and BE2 already names its number on the worker's official registrations. Administrators type, per agency and ISO week, the invoice reference and the hours per worker on the invoice; Flie keeps no copy of the invoice and receives nothing over Peppol yet. The browser compares the hours with the approved week from the payroll week; the office accepts or disputes each line, a dispute needs a note, and the server records the approved minutes the decision was made against and refuses it when the approval has changed. Lines are versioned and replay-safe, follow time-record retention, survive the end of the engagement and are seen by administrators only.

**Alternatives considered** — A user-company or agency column on each engagement, which would make a second source for the official employer; storing the invoice as a file, which keeps more than the comparison needs; computing the comparison on the server, which the browser can do from data it already reads; receiving invoices over Peppol now, which needs a provider and its own decision.

**Affected tickets** — BC15.

**Owning detail** — [ADR 0038](adr/0038-agency-workers.md)

## D-7817a339-65d9-44a6-857f-48b6c46ad4d4

**A snag list per site, tracked to acceptance and printed in the browser**

**Status** — Accepted by the project owner on 3 December 2026 with [ADR 0040](adr/0040-snag-list.md), as the first slice of [BC19](belgian-construction-plan.md#ticket-bc19); implemented locally with synthetic data.

**Decision and reason** — Snags are recorded per site, with where, what is wrong, an optional work order and the party to fix them: the company itself or an employer already recorded, such as a subcontractor. They go from open to fixed to accepted, and a manager can reopen them; every change carries the version it was made against and a mutation id, so offline changes from the outbox are applied once and a change against an old version is refused. Workers record and report fixed on the sites they are assigned to today; only administrators and the site's supervisor today accept or reopen. Photos reuse the work-order photo pipeline, budget and retention. Counts and the printable handover list are worked out in the browser, which keeps the server to authorisation, state rules, storage and retention. Accepted snags follow the work-order retention period.

**Alternatives considered** — Snags as a kind of work order, which would mix a customer's defect list with planned work and its acceptance; a free-text responsible company, which would duplicate the employers Flie already records; a server-built PDF, which adds a dependency and server work for what a browser prints; a login for a subcontractor's supervisor, which the single-company model does not have (see [Q-d19990ae-18a6-4a67-94b8-1743ee9b496e](open-questions-details.md#q-d19990ae-18a6-4a67-94b8-1743ee9b496e)).

**Affected tickets** — BC19, and later BC18 for sharing the list with the customer.

**Owning detail** — [ADR 0040](adr/0040-snag-list.md)

## D-6e09472f-9290-49a9-b070-bdc1341b5ff8

**Safety qualifications by reference, and site requirements as the company's own choice**

**Status** — Accepted by the project owner on 3 December 2026 with [ADR 0039](adr/0039-safety-qualifications.md), as the first slice of [BC8](belgian-construction-plan.md#ticket-bc8); implemented locally with synthetic data.

**Decision and reason** — Administrators record each worker's safety training and qualifications from a fixed list of kinds (basic safety training, working at height, scaffolding, forklift, crane, first aid, other), with issuer, certificate number and dates, or an exemption with a reason, never a copy and never medical data. Per site the company ticks which kinds it requires there; Flie ships no list, because the [regulatory register](regulations-details.md#reg-1f24a830-60a9-4314-9290-4bfaa728e3d2) records no instrument saying which training a task needs. The browser works out validity and warns on the Plan page, the site page and the ready-to-start check when a planned worker lacks a required kind; nothing blocks planning or time recording. Supervisors read validity only for their own sites; workers read their own records on Today.

**Alternatives considered** — Reusing the dossier's free-named qualification documents, which have no fixed kind to compare with a site and no reader but the administrator; shipping a list of training required per activity, which would present unvalidated research as law; blocking a shift or time recording when a qualification is missing, which BC8 forbids and which would push hours off the record; storing scans of certificates, which keeps identity papers in the installation for no check Flie makes.

**Affected tickets** — BC8, BC11, BC4.

**Owning detail** — [ADR 0039](adr/0039-safety-qualifications.md)

## D-e4a7700a-f366-4336-88dd-3e92f306e139

**No subcontractor role; a read-only snag link per subcontractor instead**

**Status** — Direction chosen by the project owner on 3 December 2026, answering [Q-d19990ae-18a6-4a67-94b8-1743ee9b496e](open-questions-details.md#q-d19990ae-18a6-4a67-94b8-1743ee9b496e). Its design, the [ADR 0040 amendment](adr/0040-snag-list.md#amendment-a-read-only-link-per-subcontractor-accepted-3-december-2026), was accepted on 3 December 2026 and is implemented locally with synthetic data as BC19's second slice.

**Decision and reason** — Flie gets no subcontractor role for now. An administrator shares, for one site and one subcontractor named on that site's snags, a read-only link that shows that company's snags there: where, what is wrong, the state, the dates and the photos, and nothing else. The link works like the read-only customer link of [ADR 0029](adr/0029-customer-access.md): a token in the URL fragment with only its hash stored, an expiry of at most 90 days, revocable at any time, openings counted. It keeps one company per installation and adds no principal, so no staff endpoint needs a new refusal. A person's company is never derived from their engagement, which would be wrong for temporary agency workers (BC15).

**Alternatives considered** — A "subcontractor lead" member role tied explicitly to one employer by an administrator. It would let a subcontractor mark its snags fixed, and later act on BC4 references and BC13 deliveries, but it changes the access model of every feature. It is reconsidered only if pilots show that subcontractors must act in Flie across features, and then with its own ADR. Only the printed list, which the office already has, gives the subcontractor nothing between visits.

**Affected tickets** — BC19; later BC4 and BC13 if the role is reconsidered.

**Owning detail** — [ADR 0040 amendment](adr/0040-snag-list.md#amendment-a-read-only-link-per-subcontractor-accepted-3-december-2026)

## D-2c7cdeae-f0df-4b54-be57-f22be8c64ba7

**Agency workers in the payroll file as a company choice, left out by default**

**Status** — Chosen by the project owner on 3 December 2026, following the recommendation in the [open questions analysis](open-questions-analysis-2026-12-03.md#agency-workers-in-the-payroll-file), answering [Q-b0111698-54a8-4b51-91eb-30d7aa7f7e0d](open-questions-details.md#q-b0111698-54a8-4b51-91eb-30d7aa7f7e0d).

**Decision and reason** — How agency workers appear in the weekly payroll file is a company choice under **Settings**, because payroll offices differ: left out and listed on the payroll week as paid by the agency (the default), included and marked as agency workers, or included like any worker. The default applies to workers whose engagement that week is with an employer marked as a temporary work agency. Their approved hours stay available for the agency invoice comparison. It fails safe: an omitted line is noticed and asked about, while an extra line can be paid by mistake. Each company confirms its value with its own payroll office; before BC15 is released, one payroll office or pilot company confirms the default.

**Alternatives considered** — Keeping them in the file unmarked, which risks paying hours the agency already invoices; marking them in the file, which depends on every payroll import honouring a marker.

**Affected tickets** — BC15, E2.

**Owning detail** — [ADR 0038](adr/0038-agency-workers.md)

## D-17374edc-ec2e-496e-ad5b-818fef495b34

**Customer sign-in defaults to Google or Microsoft and the read-only link; email codes are an optional recipe**

**Status** — Chosen by the project owner on 3 December 2026, following the recommendation in the [open questions analysis](open-questions-analysis-2026-12-03.md#email-code-sign-in-for-customers-in-production), answering [Q-23f01140-0b5c-4d64-a89f-2533f2a81ee1](open-questions-details.md#q-23f01140-0b5c-4d64-a89f-2533f2a81ee1).

**Decision and reason** — For a company's first release of customer access, the documented default is a customer account through Google or Microsoft sign-in, plus the read-only link for small jobs, which costs nothing. Sign-in with a code by email, for example through Auth0 with the company's own mail service, is documented as an optional recipe once one staging run has sent a code to a synthetic address and the cost at an expected number of customers is written down. Auth0's built-in sender is not for production.

**Alternatives considered** — Email codes as the default, which needs a paid or self-run mail service for every company; dropping email codes, which leaves customers without a Google or Microsoft account only the read-only link.

**Affected tickets** — BC18.

**Owning detail** — [ADR 0029](adr/0029-customer-access.md)

## D-89f53bfd-19fa-4ede-9ef3-90b832c1f25f

**A shared-device pilot in two steps, with no claim that a badge meets the official duty**

**Status** — Chosen by the project owner on 3 December 2026, following the recommendation in the [open questions analysis](open-questions-analysis-2026-12-03.md#shared-device-pilot), answering [Q-601ecc56-8305-4b13-9de9-fe1332ca4bd8](open-questions-details.md#q-601ecc56-8305-4b13-9de9-fe1332ca4bd8).

**Decision and reason** — The pilot first observes foreman entry for internal hours, then one shared device with printed QR badges, which needs no purchase and tests the screen flow NFC would reuse. NFC is decided only after that. Flie states nowhere that a company badge fulfils the official attendance duty until RSZ has answered which means a company badge is under the Royal Decree of 11 February 2014. *6 December 2026:* confirmed by the owner, with the answer required in writing ([D-6e2af670-66bc-4d72-9359-e5607cbd63d0](#d-6e2af670-66bc-4d72-9359-e5607cbd63d0)).

**Alternatives considered** — Starting with NFC readers, which costs hardware before the flow is known; letting a foreman register the crew officially, which the law does not allow.

**Affected tickets** — C1, C2, BE2.

**Owning detail** — [belgium.md](belgium.md#crews-without-personal-phones-what-the-law-allows)

## D-659ee5a9-aba1-4633-b78f-e4f390e8a727

**Regional obligations stay company-filled records without rules for now**

**Status** — Chosen by the project owner on 3 December 2026, following the recommendation in the [open questions analysis](open-questions-analysis-2026-12-03.md#regional-scope-permits-and-inspection-evidence), answering [Q-2e38058d-46b4-4c66-8a65-cbe618dfcb2d](open-questions-details.md#q-2e38058d-46b4-4c66-8a65-cbe618dfcb2d). **Amended on 6 December 2026** by [D-9adaa761-e128-4acb-9d71-4ce982a5802a](#d-9adaa761-e128-4acb-9d71-4ce982a5802a): records stay the default, but a single regional rule may now be added, one at a time, as dated, non-blocking advice labelled not validated once its legal text and effective date are saved and recorded, without waiting for a pilot company's request or a specialist's validation; the Flemish KLIP gap in BC27 comes first.

**Decision and reason** — Regional and municipal obligations (BC9, BC16) stay records a company fills in, with no rule that decides a duty. A single validated rule, the KLIP plan request first, is added only when a pilot company asks for it and a specialist has validated it; full regional coverage is not pursued now. No medical or identity documents are collected for either.

**Alternatives considered** — Full regional coverage across three legal systems and municipal rules, with no pilot demand measured.

**Affected tickets** — BC9, BC16, BC1.

**Owning detail** — [analysis](open-questions-analysis-2026-12-03.md#regional-scope-permits-and-inspection-evidence)

**Progress, 6 December 2026, fifth reading** — The decision stands ([fifth reading](legal-analysis-2026-12-06.md#fifth-reading-texts-the-owner-saved), [REG-21d350fa-36ce-433c-9ee8-9e67afa27362](regulations-details.md#reg-21d350fa-36ce-433c-9ee8-9e67afa27362), [REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46](regulations-details.md#reg-fdaaffbd-d799-449e-9dbb-e0a7cd532c46)). The texts read since add sources for records and help text, not rules: the Brussels notice eight days before the site opens, the Walloon planning code in French, the Flemish limits on permit-free renovation since 1 March and 5 September 2026, Ghent's works regulation and occupation tax, and chapter 8 of the Flemish gas safety decree of 29 May 2026 on works near gas pipes. One reason not to ship rules is new: the Walloon list of permit-free works is an image missing from the saved copy, and the Flemish list changed twice in 2026.

## D-1fe1b252-898d-43bf-b4f3-e5d1fd5c3f00

**Withholding and payroll rules qualified as two separate pieces of work**

**Status** — Chosen by the project owner on 3 December 2026, following the recommendation in the [open questions analysis](open-questions-analysis-2026-12-03.md#withholding-and-payroll-rule-qualification), answering [Q-2ffb14ef-fc73-495c-8462-aa9e766ff9c2](open-questions-details.md#q-2ffb14ef-fc73-495c-8462-aa9e766ff9c2).

**Decision and reason** — Withholding and payroll are qualified separately, because their evidence comes from different people. For withholding, BC3's first slice may record a person's manual check from the official service without any rule, and an accountant reviews the analysis's table before any percentage is shown as a rule. For payroll, a pilot company's social secretariat is asked for the binding agreement texts and one approved export sample.

**Alternatives considered** — Qualifying both together, which waits for whichever specialist answers last.

**Affected tickets** — BC3, BC5.

**Owning detail** — [analysis](open-questions-analysis-2026-12-03.md#withholding-and-payroll-rule-qualification)

## D-856f7767-81bf-4225-8484-2f40d524307c

**Guidance that RSZ treats a temporary work agency as a subcontractor in the declaration of works**

**Status** — Chosen by the project owner on 3 December 2026, following the recommendation in the [open questions analysis](open-questions-analysis-2026-12-03.md#the-agencys-company-number-on-an-agency-workers-official-registrations), answering [Q-98da0e39-f7df-4816-8979-129e392d5f4f](open-questions-details.md#q-98da0e39-f7df-4816-8979-129e392d5f4f).

**Decision and reason** — Until a BE3 simulation run settles the agency's number, the project chain page and the agency invoices page tell the administrator in words, with the RSZ source, that RSZ treats the agency as a subcontractor of the user company for the declaration of works, and that registrations under the agency's number are not validated yet. It is guidance text, not a rule: nothing is checked or blocked.

**Alternatives considered** — A warning computed from the chain, which would be a rule built before the official answer is known.

**Affected tickets** — BC15, BC2, BE3.

**Owning detail** — [ADR 0038](adr/0038-agency-workers.md)

## D-195faa81-57c5-45b9-8b27-71767d7feb0f

**Municipal and road-authority permits per site, recorded by hand**

**Status** — Accepted by the project owner on 3 December 2026, for BC16's first slice; implemented locally with synthetic data.

**Decision and reason** — Administrators record per site the permits a municipality or road authority issued (container, scaffold or crane on the public road, parking ban, road closure, or another with a name): who issued it, the reference, the first and last day and the conditions, never a copy of the document. A permit is extended by changing its last day, audited as an extension, or removed; the audit trail holds the site, kind and version only. The site's supervisor reads them on the site page; workers see none. The Overview reminds administrators of permits ending within a company-set number of days (14 by default), and the Plan and the ready-to-start check show shifts planned after a permit ended with no later permit of the same kind, all worked out in the browser. Flie requests no permit and says nothing for a site with no permit recorded, because the register records no rule on when one is needed.

**Alternatives considered** — Storing the document as a file, which needs storage and retention of copies the slice does not need to remind anyone; reminders by e-mail, which need a mail provider and a schedule; warning about any planned site without a permit, which would decide a permit duty Flie cannot know; working the gaps out on the server, which the frontend-first rule leaves to the browser.

**Affected tickets** — BC16, and later BC9 for regional permit conditions and the handover file.

**Owning detail** — [ADR 0036](adr/0036-site-permits.md)

## D-dd90e146-65c5-4933-921b-3cad7fed7574

**Expense receipts by photo, sent with the photo through the outbox and decided on their version**

**Status** — Accepted by the project owner on 3 December 2026; implemented locally with synthetic data.

**Decision and reason** — BC14's first slice. A worker records a receipt's photo, amount in euro cents, day, a category from a fixed list and a site (or a work order on it) they were assigned to that day. The receipt and its photo go as one multipart request through the existing outbox with an id chosen on the phone, so a resend is a replay and the receipt never exists without its photo. The photo is a private object under the photo pipeline's rules: resized on the phone, type checked from the bytes, served only after authorisation, counted in the photo storage budget and deleted with the decided receipt after the photo retention period. A supervisor of the site or an administrator approves or rejects it on its version; a rejection keeps its reason. Costs per project and the accountant's CSV of approved receipts are made in the browser. Flie makes no VAT or reimbursement decision.

**Alternatives considered** — Sending the details first and the photo later, which leaves receipts without photos when the second request is lost; a separate storage budget for receipts, which a company would have to size twice; letting the server total costs and build the file, which the phone can do from the list it already reads; editing a decided receipt, which loses what the reviewer saw.

**Amendment (3 December 2026, accepted by the owner on 5 December 2026)** — The person who submitted a rejected receipt may correct it and send it again under the same id at its next version, with each rejection, its reason and what was rejected kept in a history table (migration 0054), at most five times; an approved receipt is still never edited. The phone offers any day of the past year with the sites the person worked on that day, from their own assignment periods, and the server checks the day again. Awaiting the owner's acceptance; built locally. Alternatives considered: a new receipt for the same purchase, which leaves the reviewer two records and the accountant a duplicate; overwriting the rejected receipt, which loses what was rejected and why. Detail in the [ADR 0037 amendment](adr/0037-expense-receipts.md#amendment-correcting-a-rejected-receipt-and-other-days-on-the-phone-3-december-2026).

**Amendment (accepted by the owner, 5 December 2026)** — Decided receipts get a retention setting of their own under **Settings → Record retention**, separate from work-order photos: whole years from 1 to 30, seven by default, a receipt being deleted with its photo and audit events after 31 December of that many years after the year it was decided. Any value in the range can be saved and each change is audited; receipt bytes still count in the photo storage budget (migration 0063). The setting shows a reference text saying that Flie keeps a working copy and the paper stays with the accounts. Reason: VAT Code art. 60, Economic Law Code art. III.86 and Income Tax Code art. 315 keep such documents seven years, longer than the 730-day photo default. Built locally. Detail: [ADR 0037 amendment](adr/0037-expense-receipts.md#proposed-amendment-a-retention-setting-for-decided-receipts-5-december-2026).

**Affected tickets** — BC14, and later BC5 for paying expenses and BC13 for matching purchases.

**Owning detail** — [ADR 0037](adr/0037-expense-receipts.md)

## D-6234bc5a-0fa5-4e48-970f-f9cd7a6c1fad

**Counterparty withholding checks recorded by hand, append-only, with no clearance**

**Status** — Proposed, 3 December 2026, for BC3's first slice; implemented locally with synthetic data at the project owner's request; accepted by the project owner on 5 December 2026.

**Decision and reason** — Administrators record that they consulted the official withholding-obligation service for a counterparty: its company number, the moment of the check, what the service reported (obligation, no obligation, or unavailable) and the evidence as copied. The member recording it is stored as the person who checked, and the server's clock as when it was stored. Checks are never changed or removed; a later check answers a mistake, and each is audited with the company number and outcome only. A page linked from the Dossier shows per counterparty, from the companies hired in a project's chain and those with a check, the latest check, its age and whether it is older than a company-set stale period (7 days by default, said to be an operating choice and not law), or **Unknown** with none. Supervisors and workers are refused. Flie consults no service, computes no amount and has no cleared state, because the register records no legal instrument, effective date, freshness requirement or validated service contract for the regime.

**Alternatives considered** — Calling the BillRetainment service, which needs its validated contract, credentials and explicit authorisation; a "may be paid" state after a fresh no-obligation answer, which would be a legal conclusion Flie cannot validate; editable checks, which would let evidence be rewritten; a stale period presented as the legal one, which nothing recorded supports; storing a screenshot with the existing photo storage, whose budget and retention are shaped around site photos.

**Affected tickets** — BC3, and later BC10 for invoices and payments.

**Owning detail** — [ADR 0041](adr/0041-counterparty-withholding-checks.md)

## D-b6a9d062-9586-458b-bd64-046363bdbd2a

**Follow the Belgian rules that apply from April 2027**

**Status** — Decided by the project owner on 3 December 2026.

**Decision and reason** — Flie aims for a release in 2027, so it follows the newest Belgian rules, those in force when RSZ starts Check In and Out at Work for construction on 1 April 2027, rather than the rules of 2026. Where a 2027 rule is stricter and the stricter behaviour is also lawful today, Flie applies it now instead of switching on a date. The first case is CIAW: the royal decree of 16 September 2026 removes anticipatory registration from 1 January 2027, so Flie registers a daily presence for today only ([ADR 0017 amendment](adr/0017-official-attendance-ports.md#amendment-no-anticipatory-ciaw-registration-3-december-2026)). The CIaO start date stays a value each company configures; [deployment](deployment.md#official-attendance-settings) suggests 1 April 2027, RSZ's announced date. The legal entry into force is 1 January 2027, and what applies between the two dates is [question 5 for RSZ](questions-for-rsz.md#the-start-date-of-check-in-and-out-at-work).

**Alternatives considered** — Switching each rule on its own legal date: more exact in 2026, but it adds dated branches that no 2027 installation would use.

**Relation to [D-935cac80-74d5-4432-a859-66e6421db681](#d-935cac80-74d5-4432-a859-66e6421db681)** — Refusing a CIAW registration for tomorrow is not a legal rule that blocks work: it is the standing exception that Flie never files an official registration it cannot support, and from 1 January 2027 the law no longer supports an anticipatory one. Planning, starting work and recording time are never stopped, and the company can still use Checkinatwork itself.

**Affected tickets** — BE2, BE3, and every BC ticket that reads Belgian rules.

**Refined** — 6 December 2026 by [D-e2e3ebc9-92b2-4b85-a6f2-cc1fa0a29bdc](#d-e2e3ebc9-92b2-4b85-a6f2-cc1fa0a29bdc): the new rules apply in law from 1 January 2027; 1 April 2027 is the date of RSZ's service, in no legal text.

**Owning detail** — [ADR 0017 amendment](adr/0017-official-attendance-ports.md#amendment-no-anticipatory-ciaw-registration-3-december-2026)

## D-74173963-02d4-4a0b-adfe-f83b3eda837c

**Declaration of works as a validated rule from art. 30bis and art. 31 of the royal decree of 27 December 2007**

**Status** — Accepted by the project owner, 3 December 2026, and built locally with synthetic data. Not yet checked by a specialist.

**Decision and reason** — Replace the unvalidated declaration-of-works rule with a validated version 2 from the day it ships. It reads the project's contract role and value, the subcontractors below the company in the recorded chain, and a new project fact: whether the works need a prior notice. The proposed private-client fact was dropped while building: § 10 exempts the private principal, not the contractor, and RSZ's FAQ says the contractor still declares such works ([amendment](adr/0042-declaration-of-works-rule.md#amendment-built-3-december-2026)). It says required, not applicable or unknown with the exemptions of art. 31 as amended from 1 January 2014: below €30,000 without a subcontractor, below €5,000 with one, none with two or more or for works needing a prior notice. A subcontractor is told to inform its contractor in writing before engaging a subcontractor. Unclear counting stays unknown. The instrument and effective date are now recorded in [REG-8bdcdf61-234c-4ec6-9741-8523cefe7819](regulations-details.md#reg-8bdcdf61-234c-4ec6-9741-8523cefe7819).

**Alternatives considered** — Applying the thresholds from 2014 to past days, which would change days version 1 decided; counting subcontracting levels instead of subcontractors, which the decree does not do; treating a missing private-client or prior-notice fact as "no", which would be a guess; treating the declaration as done once a reference is recorded, which mixes evidence with the duty.

**Affected tickets** — BC1, BC2, and later BC11.

**Owning detail** — [ADR 0042](adr/0042-declaration-of-works-rule.md)

## D-935cac80-74d5-4432-a859-66e6421db681

**Legal and regulatory rules advise and never block**

**Status** — Decided by the project owner on 4 December 2026.

**Decision and reason** — Flie's rules about the law, such as withholding checks, the declaration of works, the ready-to-start check, safety qualifications, permits, posted workers and official attendance duties, only inform and suggest: they show a warning, a gap, an open question or a next action, and the company decides. They never stop a person from planning, publishing, starting work, recording time, paying or any other business step. Flie cannot know every fact or exception a rule depends on, and the company, not the software, carries the legal responsibility, so a wrong rule must cost a warning, never a halted site. This does not change two kinds of refusal that are not legal judgments: the server's integrity checks (authorisation, one timeline, versions, idempotency, own and assigned records, overlapping readings), which keep records valid; and the existing rule that Flie never files, claims or backdates an official declaration or registration it cannot support, which keeps official records true rather than blocking the company's work.

**Owner addition, 4 December 2026** — A corrupt database is never allowed, so the integrity checks above stay. Beyond that, Flie exists to lighten the administrative burden of overlapping Belgian, Flemish and other regional rules, and must never add to it. A legal feature is worth building only if it saves the office work: it reuses what Flie already holds instead of asking again, asks only for what a duty or the person's own job needs, explains in plain words what applies and what to do next, prefills or links to the official service rather than copying it, and adds no step, confirmation or field a person must complete before carrying on. Where a rule is unclear, Flie says so once and offers the next step, instead of making every user answer questions. A feature that would cost the office more time than it saves is not built, or is changed until it does not.

**Alternatives considered** — Refusing a step when a rule answers *required* and its evidence is missing, which would turn unvalidated or incomplete rules into stoppages Flie cannot justify.

**Affected tickets** — BC1–BC21, BE1–BE3 and every later rule that reads Belgian law.

**Progress, 4 December 2026** — Four amendments, accepted by the owner on 5 December 2026, remove steps that blocked work without being integrity checks: a reason on a company day off is optional ([ADR 0033](adr/0033-company-calendar.md#amendment-a-reason-is-optional-on-a-day-off-4-december-2026)); a payroll kind without a code no longer holds the file back ([ADR 0023](adr/0023-payroll-mappings.md#amendment-a-missing-code-never-holds-the-file-back-4-december-2026)); an absence is approved and its overlapping draft shifts removed in one step ([ADR 0024](adr/0024-absence-requests.md#amendment-approve-and-remove-the-overlapping-shifts-in-one-step-4-december-2026)); and an administrator records a trip a worker missed ([ADR 0021](adr/0021-vehicles-and-mileage.md#amendment-an-administrator-records-a-missed-trip-4-december-2026)).

**Owning detail** — [construction plan gates](belgian-construction-plan.md#implementation-gates)

## D-0359eb14-84ab-4728-8281-2b058bb3f0fe

**BC22 to BC28 join the Belgian construction scope**

**Status** — Decided by the project owner on 5 December 2026.

**Decision and reason** — The seven tickets proposed from the 5 December 2026 reading of the texts in `legal-sources/` are part of the delivery queue: working-time advice and catch-up rest (BC22), prior notice and safety coordination per site (BC23), private-customer quotation and contract checks (BC24), public works claims, deadlines and acceptances (BC25), working with another company's crew (BC26), ground works and utility plans (BC27) and Belgian crews working abroad (BC28). Each rests on articles read and recorded in [legal sources](legal-sources.md#what-the-texts-say) and saves the office work it does today by hand.

**Conditions** — Acceptance adds the tickets to the scope; it accepts no design. Each needs its own ADR, accepted before it is built (by the agent or the owner, under [D-5976a360-08f0-45f3-8a76-b0a6ea58eac6](#d-5976a360-08f0-45f3-8a76-b0a6ea58eac6)), and follows the [implementation gates](belgian-construction-plan.md#implementation-gates) and [D-935cac80-74d5-4432-a859-66e6421db681](#d-935cac80-74d5-4432-a859-66e6421db681): advice, never a block. Nothing in them is validated by a specialist. The extensions proposed in earlier BC rows and the proposed ADR amendments from the same reading are not covered by this decision.

**Alternatives considered** — Folding them into existing tickets as slices, which would hide new legal sources and acceptance scenarios inside unrelated tickets.

**Affected tickets** — BC22 to BC28.

**Owning detail** — [construction plan](belgian-construction-plan.md#delivery-queue)

## D-f0be888f-bab7-47b0-828a-bc6b86b3f780

**The owner accepts the open ADRs and amendments of 30 November to 5 December 2026**

**Status** — Decided by the project owner on 5 December 2026.

**Decision and reason** — The owner accepts every ADR and amendment that was awaiting their acceptance: ADRs [0001](adr/0001-initial-platform.md), [0017](adr/0017-official-attendance-ports.md), [0018](adr/0018-ciao-adapter.md), [0019](adr/0019-official-identifiers.md) and [0041](adr/0041-counterparty-withholding-checks.md); the amendments of 3 and 4 December 2026, already built locally, in ADRs 0008, 0019, 0021, 0023, 0024, 0025, 0030, 0031, 0032, 0033, 0034, 0035, 0036, 0037, 0039, 0041 and 0042; and the amendments proposed on 5 December 2026 from the reading of the texts in `legal-sources/`, in ADRs 0012, 0023, 0024, 0032, 0035, 0036, 0037 and 0039. Each ADR's status line names what it accepted.

**Conditions** — Acceptance changes no fact about the work. The 5 December 2026 amendments are not built; each is built as its own slice under the [implementation gates](belgian-construction-plan.md#implementation-gates) and [D-935cac80-74d5-4432-a859-66e6421db681](#d-935cac80-74d5-4432-a859-66e6421db681). ADR 0001 still needs the A3 measurements, and ADR 0018 still needs BE3 in simulation. Nothing is validated by a specialist: the project owner has no human adviser, so a second AI model reads the legal claims against the saved texts, as for [ADR 0042](adr/0042-declaration-of-works-rule.md#amendment-ai-review-3-december-2026). That reading is recorded in [legal sources](legal-sources.md#ai-second-reading-5-december-2026) and is not legal validation; the release notes must keep saying so. The extensions proposed in earlier BC rows are not covered by this decision.

**Alternatives considered** — Accepting only the built amendments and waiting for a human specialist before the legal-reading ones. Declined by the owner, who has no specialist; the reading stays advice and never blocks, so an error costs a wrong warning, not a halted site.

**Affected tickets** — A3, BE2, BE3, BC1, BC2, BC3, BC4, BC8, BC11, BC12, BC14, BC16, BC20, BC21, E2, E3, T3.

**Owning detail** — the status line of each ADR listed above

## D-a3ed2802-fc60-4789-a6de-92a02ebc42f4

**A Catena adapter, off by default, reading first, qualified by a company**

**Status** — Decided by the project owner on 5 December 2026, for BC2. Nothing is built.

**Decision and reason** — Flie builds a Catena adapter from RSZ's published contract (REST `enterpriseWorkContractChain` v1, OpenAPI 1.2.0), with invented test data, off unless a company configures it. It first reads the company's declarations, contracts, subcontracting relationships and remarks and shows them beside the chain typed in Flie, copying only what the administrator chooses; then it lets the declaring contractor declare on an explicit action. An unknown answer is never sent again and is found by search. Flie is open source and each company runs its own installation with its own AI agent, so a company can qualify the adapter in RSZ's simulation with its own access and fix or improve it.

**Alternatives considered** — No integration, with the reference typed by hand (the first wording of D-B in the [5 December analysis](open-questions-analysis-2026-12-05.md#catena-transition-and-migration)); writing before reading.

**Affected tickets** — BC2, and BE3 for qualification.

**Owning detail** — [ADR 0043](adr/0043-catena-adapter.md)

## D-e93d06d7-c357-412e-bac6-2054e437c246

**The BC tickets are built to their full depth, not stopped at the manual step**

**Status** — Decided by the project owner on 5 December 2026.

**Decision and reason** — The owner declined D-P of the [5 December analysis](open-questions-analysis-2026-12-05.md#decisions-ready-for-the-owner), which would have stopped each Belgian ticket at its manual step until a company installs Flie. The BC tickets go as deep as their scope allows: rules once their instruments are recorded, adapters for official and provider services built from published contracts with invented test data, and the office features around them. Flie is open source and each company installs and runs it with its own AI agent, so a company can qualify, fix and extend what the project could not prove alone, as for the CIaO and Catena adapters ([ADR 0018](adr/0018-ciao-adapter.md), [ADR 0043](adr/0043-catena-adapter.md)).

**What stays** — Depth does not lift the project's non-negotiable constraints in AGENTS.md: a rule is built only once its legal instrument, effective date and official contract are recorded, and unknowns are shown as unknown; legal features advise and never block ([D-935cac80-74d5-4432-a859-66e6421db681](#d-935cac80-74d5-4432-a859-66e6421db681)); an adapter is off until a company configures it and is called not qualified until a company records a simulation run; nothing is sent to a live government service, filed, paid or deployed without explicit human authorisation; each ticket's design is an ADR the owner accepts before it is built.

**Alternatives considered** — D-P, the manual step until an installed company asks, which would keep the project small but leave each company typing what Flie could exchange for it.

**Affected tickets** — BC1 to BC28 and BE1 to BE3. D-A and D-C of the same analysis, which applied D-P to official attendance and to agency and posted workers, are to be read against this decision.

**Owning detail** — [construction plan](belgian-construction-plan.md#implementation-gates)

## D-bf59c872-9df9-4bde-b484-8a3a0a404375

**Flie may suggest withholding and pay amounts, never pay or file them**

**Status** — Decided by the project owner on 5 December 2026. Declines D-H and D-I of the [5 December analysis](open-questions-analysis-2026-12-05.md#decisions-ready-for-the-owner); follows [D-e93d06d7-c357-412e-bac6-2054e437c246](#d-e93d06d7-c357-412e-bac6-2054e437c246) (full depth).

**Decision and reason** — Flie may work out and show a suggested amount where the law gives one, so the office does not compute it by hand:

- **Withholding (BC3, BC10):** a suggested amount to withhold on an invoice or payment, from the outcome of the official service recorded for the counterparty (by hand or, later, by an adapter) and the rates, caps and certificates of the texts read (art. 30bis of the Act of 27 June 1969, arts. 53 to 59 of the Recovery Code, art. 15/1 of royal decree no. 38; [legal sources](legal-sources.md#what-the-texts-say)), with the regimes' exclusions; the 50% cap on the total is stated on RSZ's and RSVZ's pages but in no law read, so it is shown as not verified (law check, 5 December 2026).
- **Pay (BC5, BC22):** suggested statutory amounts and rates, such as PC 124 travel and mobility allowances or overtime counts, from versioned tables that each carry their source (the collective agreement, its registration number and effective dates) for the payroll export.

**Conditions** — A suggestion is shown as a suggestion, with the rule version, inputs and source it came from, and the office confirms or changes it; the confirmed figure is what is kept. Flie never moves money, makes a payment, files a declaration or sends pay to anyone. A rate or amount ships only when its instrument and effective date are recorded; where a table is missing (for example PC 124 hourly wages or the A and B travel scales, not yet saved), the suggestion says unknown and the company may enter its own value with its date. Nothing is validated by a specialist; the payroll office and the company's accountant remain responsible for what is paid. A kept suggestion never changes when a rule version changes later.

*Note added on 6 December 2026:* "not yet saved" no longer holds. The PC 124 wage scales were saved as FOD WASO's minimum-wage database page (`pc124-minimum-wages-2026`), and travel scales A and B from 1 February 2026 as a signatory union's copies (`pc124-barema-a-2026-02-01`, `pc124-barema-b-2026-02-01`) ([legal sources](legal-sources.md#pc-124-travel-and-mobility-amounts-collective-agreements-of-2019-2023-and-2026)). Neither is a recorded instrument with its effective date, so the condition above is still not met and the suggestion still says unknown ([reading of 6 December 2026](open-questions-analysis-2026-12-06.md#withholding-and-payroll-rule-qualification)).

**Alternatives considered** — D-H and D-I: no amount at all, leaving every figure to the official service and the payroll office.

**Affected tickets** — BC3, BC5, BC10, BC22, and the payroll export of [ADR 0023](adr/0023-payroll-mappings.md). Replaces the sentence of [D-1fe1b252-898d-43bf-b4f3-e5d1fd5c3f00](#d-1fe1b252-898d-43bf-b4f3-e5d1fd5c3f00) that an accountant reviews the withholding table before a rule: a rule now needs its recorded instruments, and its suggestions are labelled as not validated.

**Owning detail** — [construction plan](belgian-construction-plan.md#implementation-gates)

## D-77d4c828-59f9-4b07-99e7-8f5228b28db8

**A rest day or public holiday inside an approved holiday is exported under its own kind for a worker the company marked as covered**

**Status** — Decided by the project owner on 5 December 2026 (option C). Settles the open question in the [ADR 0024 amendment](adr/0024-absence-requests.md#proposed-amendment-days-that-are-not-holiday-days-5-december-2026) and accepts the optional worker field proposed in the [ADR 0039 amendment](adr/0039-safety-qualifications.md). Not built.

**Decision and reason** — Payroll tells these days apart by code: the PC 124 rest-day agreements declare rest days under code 12 and holiday days under codes 2 and 3 (agreement of 10 February 2022, art. 10, 2°; agreement of 28 October 2025, art. 14, 2°), and a public holiday or rest day may not be counted as a holiday day (royal decree of 30 March 1967, art. 68). A payroll file that keeps such a day as a holiday line would, once mapped, give it the holiday code. So, in the payroll file of [ADR 0023](adr/0023-payroll-mappings.md), a day of an approved holiday that is a public holiday in the company calendar, or a collective rest day there for a worker the company has marked as a blue-collar worker of a PC 124 employer, is exported as a public-holiday or rest-day line with the same approved minutes, and the version's mapping gives its code. A building-holiday day stays a holiday line, since it is annual holiday. For a worker not so marked, a rest day stays a holiday line, with the column naming the day and the screen pointing it out.

**Correction, 5 December 2026 (law check)** — The second agreement cited above is the PC 124 agreement of 2 July 2026 on rest days (`pc124-cao-2026-07-02-rest-days`), art. 14, 2°, not an agreement of 28 October 2025. Art. 68 of the royal decree of 30 March 1967 (`annual-holidays-royal-decree-1967`) lists the days that may not be counted as holiday days: the paid public holidays (1°), rest days imposed by the laws and decrees on working time and Sunday rest (3°) and the usual day of inactivity (4°), of which one per six holiday days may still be counted. Royal decree no. 213 of 26 September 1983 is a decree on working time ("betreffende de arbeidsduur", `royal-decree-213-1983`), so its rest days fit 3°. The further rest days of the agreements are set by collective agreement, not by a law or decree, and art. 68 does not say whether 3° covers them: not verified. The decision itself is unchanged.

**Conditions** — Flie decides no coverage: the mark is the company's, optional and editable, and the company calendar holds the company's own regime. Flie counts no holiday balance and computes no amount. The minutes move between kinds only, so the file still reconciles to the minute. A kind without a code in the version in force keeps an empty code, as for every other kind. AI reading of the texts, not legal validation.

**Alternatives considered** — A: every day stays a holiday line with a column naming it, which an automated import would book as holiday. B: every calendar day moves to the calendar's kind, which would give white-collar staff and workers of the other regime a rest-day code on a working day.

**Affected tickets** — E2 and BC5 (payroll file), BC8 (the worker field, shared with the PC 124 refresher date), BC12 (calendar).

**Owning detail** — [ADR 0024 amendment](adr/0024-absence-requests.md#proposed-amendment-days-that-are-not-holiday-days-5-december-2026)

## D-f7c4af95-289d-4999-aaf3-792c8f543e82

**Advice is shown without waiting for a specialist: estimated Euro standard per zone region, Limosa notes, no safety-professional gate**

**Status** — Decided by the project owner on 5 December 2026, on recommendations from an AI reading of the saved texts (not legal validation). The low-emission part is built locally on 5 December 2026 ([ADR 0035 amendment](adr/0035-low-emission-zones.md#proposed-amendment-day-passes-weight-classes-and-estimated-standards-5-december-2026), migration `0065`); the rest is not built.

**Decision and reason** — The owner has no lawyer or safety professional, so a condition that waits for one would hold advice back for good; [D-935cac80-74d5-4432-a859-66e6421db681](#d-935cac80-74d5-4432-a859-66e6421db681) prefers advice shown with its source and its unknowns.

- **Low-emission zones** ([ADR 0035](adr/0035-low-emission-zones.md#proposed-amendment-day-passes-weight-classes-and-estimated-standards-5-december-2026)): where the regional tables differ, Flie estimates a Euro standard with the table of the zone's own region, when the administrator has recorded that region in an optional field; otherwise, and for cells the saved copies leave in doubt, it gives none. Each region's instrument tells its authority to fall back on the first registration date, and Antwerp and Ghent adopt the Flemish decree. An estimate still never counts as allowed. The dates ship as an AI reading with their source.
- **Limosa** ([ADR 0032](adr/0032-ready-to-start-check.md)): the `ownCompany` item stays (art. 139 puts the declaration on the employer); the note on employees is cut to subcontractors further down; the self-employed note says the person or their agent declares (art. 153) and drops an example found in no text; the exemptions note leads with the statement the decree settles (art. 1, 2°) and gives the repair exemption its conditions (art. 1, 3°).
- **Safety training** ([ADR 0039](adr/0039-safety-qualifications.md)): the dropped condition that waited for a safety professional's validation does not return; the line keeps saying *the decree asks for this* with its article, never *required here for certain*.

**Alternatives considered** — No estimate where the regions differ; the second reading's notes left out or kept as they were; the validation condition restored.

**Affected tickets** — BC21, BC11, BC8.

**Owning detail** — the ADRs linked above.

## D-d61894fa-dda4-4bf3-9634-c68298e78de4

**Payroll kinds named after the royal decree of 10 June 2001, filled only from recorded weather stops; BC5 columns keep factual names**

**Status** — Decided by the project owner on 5 December 2026, accepting the [ADR 0023 proposal](adr/0023-payroll-mappings.md#proposed-amendment-kinds-named-after-the-royal-decree-of-10-june-2001-5-december-2026-second-reading) with the changes of an AI check against the saved texts (not legal validation). Not built.

**Decision and reason** — The decree of 10 June 2001 defines social-security terms and holds no declaration code, so Flie ships none. Once BC6 records a weather stop, the payroll file offers three optional kinds the company maps to its own codes: a bad-weather stop after work started in construction (art. 23, 3°; the royal decree of 16 December 1981 lets the employer pay half the wage for lost hours if the sector fund pays the rest, art. 2, and leaves the decision to the employer, art. 3), temporary unemployment for bad weather (art. 54), and a public holiday or replacement day during temporary unemployment (art. 22), distinct from the option-C public-holiday kind of [D-77d4c828-59f9-4b07-99e7-8f5228b28db8](#d-77d4c828-59f9-4b07-99e7-8f5228b28db8). The BC5 extra-minute columns keep their factual names: the decree's names for extra work (arts. 13 to 15) depend on the Labour Act regime and on overtime pay, which Flie does not know.

**Conditions** — Filled only from what a person recorded; Flie decides no kind and shows no amount; a kind without a code never holds the file back.

**Alternatives considered** — The proposal as first written, which described the first weather day as simply employer-paid and renamed the BC5 columns.

**Affected tickets** — BC5, BC6, E2.

**Owning detail** — [ADR 0023](adr/0023-payroll-mappings.md#proposed-amendment-kinds-named-after-the-royal-decree-of-10-june-2001-5-december-2026-second-reading)

## D-1205e871-1967-4cdf-8be0-ba8a820e740e

**BC32 to BC40 turn the owner's development priorities into tickets**

**Status** — Decided by the project owner on 5 December 2026.

**Decision and reason** — The owner asked for one ticket per priority in their list of recommended development priorities: P0 the obligation inventory and coverage matrix (BC32), Catena and CIaO qualification (BC33) and the pre-payment withholding workflow (BC34); P1 PC 124 employment, mobility and payroll rules (BC35), subcontractor and foreign-worker obligations (BC36), safety administration and inspection dossiers (BC37) and Peppol and Belgian invoicing (BC38); P2 regional environmental and permit obligations (BC39) and technical certificates and handover dossiers (BC40). Most priorities are already partly covered by earlier tickets, so each new ticket gathers their remaining slices in dependency order and adds only what they do not hold, which keeps the owner's priority visible without moving scope out of the tickets that own it.

**Conditions** — Adding the tickets accepts no design. Each needs its own ADR, accepted before it is built (by the agent or the owner, under [D-5976a360-08f0-45f3-8a76-b0a6ea58eac6](#d-5976a360-08f0-45f3-8a76-b0a6ea58eac6)), and follows the [implementation gates](belgian-construction-plan.md#implementation-gates) and [D-935cac80-74d5-4432-a859-66e6421db681](#d-935cac80-74d5-4432-a859-66e6421db681): advice, never a block. What the tickets add comes from knowledge of how contractors work, not from a reading of the law; a rule is built only after its instrument and dates are recorded. Earlier tickets keep their scope and status.

**Alternatives considered** — Renaming or re-prioritising the earlier tickets, which would lose their history and acceptance scenarios; or keeping the priorities only as a list, which gives no acceptance scenario to build against.

**Affected tickets** — BC32 to BC40; their remaining slices come from BC1–BC10, BC13, BC15, BC16, BC18, BC19, BC21–BC31, BE1–BE3, B3 and B4.

**Owning detail** — [construction plan](belgian-construction-plan.md#ticket-bc32)

## D-12e7a390-6c44-4374-8d12-bb8707892302

**Flie minimises the office's administrative burden; every BC is judged by the work it removes**

**Status** — Decided by the project owner on 5 December 2026.

**Decision and reason** — Small construction companies have no staff to spare for paperwork. Each BC ticket, ADR and register proposal states the administrative work it removes and any it adds, and is designed to remove as much as it can:

- **Enter once, reuse everywhere:** a fact already recorded (a worker, a site, a contract, a time entry, a vehicle, a qualification) fills every list, form, export and notice that needs it; nobody retypes it.
- **At the moment it happens:** a fact is captured where it arises, on the phone on site, in one tap where possible, rather than collected later by the office.
- **Prepared, not filed:** Flie pre-fills forms, registers, notices and exports for a person to check, print, sign or upload, and reminds before a deadline; it never files or pays (with [D-bf59c872-9df9-4bde-b484-8a3a0a404375](#d-bf59c872-9df9-4bde-b484-8a3a0a404375)).
- **No burden of its own:** no new mandatory field, register or approval step unless a text requires it; sensible defaults, optional fields and one confirmation instead of forms. A proposal that adds data entry says so and why it is worth it.

**Conditions** — Within the existing rules: advice never blocks ([D-935cac80-74d5-4432-a859-66e6421db681](#d-935cac80-74d5-4432-a859-66e6421db681)), only proportionate personal data, no live filing without authorisation. Proposals say which steps, documents and retyping they remove, as read in the text; they carry no time or money estimate ([D-9250cb00-9bef-487c-ad5d-1c6dd9ae7621](#d-9250cb00-9bef-487c-ad5d-1c6dd9ae7621)).

**Alternatives considered** — Ranking BC work by legal coverage alone, which can add registers a small company never keeps up.

**Affected tickets** — All BC tickets, from the third reading of 5 December 2026 on.

**Owning detail** — [construction plan](belgian-construction-plan.md#cross-cutting-user-experience)

## D-dd972594-b1a3-4bd2-a663-0ae1940626e5

**Flie also uses the law to the company's advantage: entitlements, protections and client proofs**

**Status** — Decided by the project owner on 5 December 2026. Complements [D-12e7a390-6c44-4374-8d12-bb8707892302](#d-12e7a390-6c44-4374-8d12-bb8707892302) (administrative burden).

**Decision and reason** — The texts Flie reads impose duties, and they also give the company rights that small companies often miss. Where a text read gives such a right, Flie surfaces it at the moment it applies, from data it already holds:

- **Money to claim or keep:** compensations, fund refunds, reduced rates and premiums, with who claims from whom and the deadline.
- **Protections:** payment terms and late-payment interest, price revision, limits on liability, exemptions and lighter regimes the company qualifies for, and time limits that run against the other side.
- **Proofs that win work:** documents a client needs for a premium, a tax rate or a permit, prepared from the job's records so the company can hand them over.

**Conditions** — Within the same rules as every legal feature: a right is shown only when its instrument, article and effective date are recorded; Flie shows a suggestion or a reminder with its source and never claims, files, invoices or pays on the company's behalf ([D-bf59c872-9df9-4bde-b484-8a3a0a404375](#d-bf59c872-9df9-4bde-b484-8a3a0a404375)); nothing is validated by a specialist, and the company or its advisers decide. Proposals name the right, its article and its deadline as read in the text, with no estimated value ([D-9250cb00-9bef-487c-ad5d-1c6dd9ae7621](#d-9250cb00-9bef-487c-ad5d-1c6dd9ae7621)).

**Alternatives considered** — Treating legal texts only as duties to comply with.

**Affected tickets** — All BC tickets, from the third reading of 5 December 2026 on.

**Owning detail** — [construction plan](belgian-construction-plan.md#cross-cutting-user-experience)

## D-9250cb00-9bef-487c-ad5d-1c6dd9ae7621

**Every legal statement is checked in a saved text; no assumptions**

**Status** — Decided by the project owner on 5 December 2026. Applies to [D-12e7a390-6c44-4374-8d12-bb8707892302](#d-12e7a390-6c44-4374-8d12-bb8707892302) and [D-dd972594-b1a3-4bd2-a663-0ae1940626e5](#d-dd972594-b1a3-4bd2-a663-0ae1940626e5), whose estimates it removes.

**Decision and reason** — A statement in the documentation or the application about what a law, decree, collective agreement, code or official contract says (a duty, scope, threshold, amount, rate, deadline, date, exemption, penalty or binding status) stands only when it is found in a copy saved under `legal-sources/` and cites its article and source. A statement that cannot be found there is removed or shown as *not verified*, with the text that would settle it. Nothing is stated from memory, from a secondary source or by inference beyond the text; a guidance page is cited as the authority's page, never as the law. Office-time and money estimates built on assumptions are not used to rank or justify work.

**Conditions** — Checking a statement against the saved text is not a legal validation by a specialist, and the documents keep saying so. A saved copy can be out of date; its consolidation date is recorded with it.

**Alternatives considered** — Keeping unverified statements marked as AI readings, and ranking work by estimated time saved.

**Affected tickets** — All legal statements in `docs/` and the application's legal texts; checked in full on 5 December 2026 (law check).

**Owning detail** — [legal sources](legal-sources.md)

## D-e2e3ebc9-92b2-4b85-a6f2-cc1fa0a29bdc

**Official attendance providers off in the 2027 release; 1 January 2027 is the legal start, 1 April 2027 only RSZ's service date**

**Status** — Decided by the project owner on 6 December 2026 (checklist item 54, D-A of the [5 December analysis](open-questions-analysis-2026-12-05.md#decisions-ready-for-the-owner)), with the refinement of the [reading of 6 December 2026](open-questions-analysis-2026-12-06.md#belgian-adapter-onboarding). Refines the dates in [D-b6a9d062-9586-458b-bd64-046363bdbd2a](#d-b6a9d062-9586-458b-bd64-046363bdbd2a).

**Decision and reason** — The 2027 release ships with every official attendance provider disabled. Where CIaO or Checkinatwork applies, Flie shows the duty and a link to RSZ's own free service and records no official registration. The CIAW items of [Q-a3193671-d875-40d7-b64e-74d1e3040143](open-questions-details.md#q-a3193671-d875-40d7-b64e-74d1e3040143) (the cancellation boundary, the X.509 profile, the exportable key) are dropped: there is no CIAW adapter ([ADR 0020](adr/0020-ciaw-signing.md)). The simulation items wait for a company's own access.

The saved texts fix the legal start of the new presence registration for construction at **1 January 2027**: the Programme Act of 30 May 2026, arts. 129 and 131 ("uiterlijk op 1 januari 2027"), the royal decree of 16 September 2026, art. 8, and Justel's entry-into-force notes on the Welfare Act and the Social Penal Code. From that day registration in advance ends (art. 10 of the royal decree of 11 February 2014 is repealed) and RSZ's receipt timestamp is the time of registration. No saved text names 1 April 2027 or any tolerance: 1 April 2027 is at most an administrative date, that of RSZ's CIaO service for construction and of Catena.

**Conditions** — `CIAO_START_DATE` stays a value the company sets; the documentation states both dates with their sources and never presents 1 April 2027 as the legal start. Flie states no tolerance for January to March 2027; what RSZ expects then stays [question 5 for RSZ](questions-for-rsz.md#the-start-date-of-check-in-and-out-at-work). Not legal advice and not validated by a specialist.

**Alternatives considered** — Recommending `2027-04-01` as the date to configure, as D-A first read; building the providers before a company's simulation run.

**Affected tickets** — BE2, BE3, BC1 (the CIaO construction rule's start stays configured), BC33.

**Owning detail** — [Belgian attendance](belgium.md), [regulatory dates](regulatory-dates.md#ciao-1-january-or-1-april-2027)

## D-7939d0ee-060e-4b35-89c6-fbf92a18659d

**Email-code sign-in for customers is an optional recipe whose cost is the company's**

**Status** — Decided by the project owner on 6 December 2026 (checklist item 65, D-R of the [5 December analysis](open-questions-analysis-2026-12-05.md#decisions-ready-for-the-owner), changed): "this is a cost for the company." Closes [Q-23f01140-0b5c-4d64-a89f-2533f2a81ee1](open-questions-details.md#q-23f01140-0b5c-4d64-a89f-2533f2a81ee1).

**Decision and reason** — Customer sign-in defaults stay as in [D-17374edc-ec2e-496e-ad5b-818fef495b34](#d-17374edc-ec2e-496e-ad5b-818fef495b34): Google or Microsoft and the read-only link, with email codes as an optional recipe each company chooses at installation. Any cost of that recipe (an identity provider plan beyond its free tier, a production mail service, a domain) is the company's, like its other provider costs. The project runs no staging test of its own; a company that chooses the recipe tests it in its own staging installation.

**Conditions** — The [company deployment guide](company-deployment.md#email-codes-for-customers) records the figures read on 5 December 2026 as the company's cost, to check against current prices, and the recipe's status: it works on the hosted demo, where the operator received an Auth0 code in a Gmail inbox on 2 December 2026 from Auth0's built-in sender; it is not tested with a production mail service or with other inboxes. The guide advises turning off self sign-up at the provider, since Flie's invitation decides who gets in.

**Alternatives considered** — D-R as written: defer a staging run by the project until someone has a domain and a mail account.

**Affected tickets** — BC18, DEMO-AUTH.

**Owning detail** — [Company deployment](company-deployment.md#email-codes-for-customers)

## D-1280a6d2-3267-4bf0-b9cc-3b4bf6bccf97

**The paid R2 subscription goes in the deployment guide; the README names Cloudflare and other cloud providers only**

**Status** — Decided by the project owner on 6 December 2026 (checklist item 66, D-S of the [5 December analysis](open-questions-analysis-2026-12-05.md#decisions-ready-for-the-owner), changed): "add to the deployment guide. README.md should only contain that Flie can be installed on CloudFlare, but also on other cloud providers like AWS and Azure."

**Decision and reason** — Keeps [D-617450fd-c57e-4347-8a6c-b8f609c3e3a5](#d-617450fd-c57e-4347-8a6c-b8f609c3e3a5). The [company deployment guide](company-deployment.md#photo-and-file-storage-costs) states the provider facts read on 5 December 2026: R2, which holds photos and files, is added through Cloudflare's checkout as a subscription even within its free 10 GB-month allowance, then costs $0.015 per GB-month; Cloudflare names no spending cap for R2, so the company sets a billing alert where its account offers one and relies on Flie's storage budget, which refuses new uploads at the company's chosen limit. Prices are marked "check current prices". The root README carries no cost detail: it says only that Flie installs on Cloudflare and can also run with other cloud providers such as AWS or Azure through the experimental [Node.js host](node-host.md).

**Conditions** — The README makes no claim that AWS or Azure is tested; the Node.js host is proven only locally ([EV-375f15d6-baf4-49d1-8a2b-e7484855f9b4](test-and-release-evidence-details.md#ev-375f15d6-baf4-49d1-8a2b-e7484855f9b4)).

**Alternatives considered** — D-S as written: also a clause on the R2 subscription in the root README.

**Affected tickets** — REL1, REL2, F2.

**Owning detail** — [Company deployment](company-deployment.md#photo-and-file-storage-costs)

## D-d02f462a-2f0a-4ef9-ba3e-bc243e03d0ed

**The Welfare Act's "other works" are the prior notices of the safety rules; asbestos and biological agents confirmed**

**Status** — Decided by the project owner on 6 December 2026 (checklist item 53, D-E of the [5 December analysis](open-questions-analysis-2026-12-05.md#decisions-ready-for-the-owner)), with the refinements of the [reading of 6 December 2026](open-questions-analysis-2026-12-06.md#works-covered-by-the-welfare-acts-prior-declaration). Closes [Q-98f06965-9fd5-424c-9d6c-6769fd087803](open-questions-details.md#q-98f06965-9fd5-424c-9d6c-6769fd087803).

**Decision and reason** — The "other works" of art. 30bis, § 1, 1°, b), of the Act of 27 June 1969, which never get a declaration threshold (§ 9), are read as the works that need a prior notice under other safety rules, not as a list under art. 6ter of the Welfare Act, which only enables the King and has no known implementing decree. For them the person who owes the notice is treated as the contractor (§ 7, fifth paragraph, c)). The saved Welfare at Work Code confirms two current notice duties: asbestos (art. VI.3-27, on the FOD's form since 22 December 2025) and first use of biological agents of groups 2 to 4 (art. VII.1-77). The five cases of the explanatory memorandum (Chamber DOC 53 3053/001) are examples ("bijvoorbeeld"), not a list. Flie's fact "the works need a prior notice" also covers, on the careful side, a site that needs the notice of art. 45 of the royal decree of 25 January 2001.

**Conditions** — Hyperbaric work, ionising radiation in a controlled zone and hydrogen cyanide (for which the Code has only a register) are shown once as unknown, with the next step: no current notice duty was found in the saved Code; ask FOD WASO or read the decrees the memorandum names. This reading is not validated by a specialist.

**Alternatives considered** — The memorandum's five cases as a closed list; waiting for a specialist's reading.

**Affected tickets** — BC2 and the declaration-of-works rule of [ADR 0042](adr/0042-declaration-of-works-rule.md).

**Owning detail** — [REG-8bdcdf61-234c-4ec6-9741-8523cefe7819](regulations-details.md#reg-8bdcdf61-234c-4ec6-9741-8523cefe7819), [legal sources](legal-sources.md#the-prior-notice-for-construction-sites)

*Note, 8 December 2026:* for construction works below the declaration amounts with a recorded prior notice, the owner now shows *unknown* rather than *required* ([D-470ba215-7ab8-42d4-859a-212bd28412c4](#d-470ba215-7ab8-42d4-859a-212bd28412c4), item 179). The reading of the "other works" above is unchanged.

## D-f3eae8fb-626e-410e-b9b2-6cd79af3f2e2

**Cleaning registration: chapter in force on 1 January 2024, registration from 1 September 2024**

**Status** — Decided by the project owner on 6 December 2026 (checklist item 56, D-D of the [5 December analysis](open-questions-analysis-2026-12-05.md#decisions-ready-for-the-owner)), with the refinement of the [reading of 6 December 2026](open-questions-analysis-2026-12-06.md#the-start-of-the-cleaning-registration). Closes [Q-89d39355-56ff-4e16-8cec-2414df53de89](open-questions-details.md#q-89d39355-56ff-4e16-8cec-2414df53de89).

**Decision and reason** — The cleaning rule keeps 1 September 2024. The chapter on presence registration for cleaning and maintenance entered into force **on** 1 January 2024: art. 48 of the Programme Act of 26 December 2022 sets that latest date, no royal decree set another, and Justel's notes under Social Penal Code arts. 137/3 and 137/4 give "Inwerkingtreding : 01-01-2024". The registration could be made as specified from 1 September 2024, when the royal decree of 15 May 2024 entered into force (art. 13; Gazette of 3 June 2024, p. 69792). Art. 49 (no declaration thresholds for cleaning) has no date, so Flie keeps the general thresholds and rechecks at each release.

**Conditions** — The documentation says "on 1 January 2024", not "at the latest". No rule version changes. Not validated by a specialist; whether a day between 1 January and 31 August 2024 could be punished is not a question for Flie.

**Alternatives considered** — Leaving the start marked unverified until RSZ answers question 15.

**Affected tickets** — BE2 (cleaning), BC1.

**Owning detail** — [REG-2c4bad74-a7af-4510-89b3-81d0c6065a48](regulations-details.md#reg-2c4bad74-a7af-4510-89b3-81d0c6065a48), [legal sources](legal-sources.md#cleaning-presence-registration-programme-act-of-26-december-2022)

## D-3d147970-9957-4d08-84c1-506cae6512f2

**Building-contract law is cited by the date the contract was concluded: Book 7 from 1 September 2027**

**Status** — Decided by the project owner on 6 December 2026 (checklist item 62, D-N of the [5 December analysis](open-questions-analysis-2026-12-05.md#decisions-ready-for-the-owner)), with the refinements of the [reading of 6 December 2026](open-questions-analysis-2026-12-06.md#what-the-law-of-22-july-2026-changes). Closes [Q-ffecc6f5-561d-4cf0-9a89-9155f2253d13](open-questions-details.md#q-ffecc6f5-561d-4cf0-9a89-9155f2253d13).

**Decision and reason** — The Law of 22 July 2026 (Gazette of 23 September 2026) inserts Book 7 into the Civil Code from 1 September 2027 (art. 50) and repeals old arts. 1787 to 1799 and 2270 (art. 45). Under its transitional rule (art. 49), Flie's documentation cites Book 7 for contracts concluded from 1 September 2027 and the old articles for contracts concluded before. Both texts are saved in `legal-sources/`.

**Conditions** — The parties may agree that Book 7 applies earlier (art. 49: "Tenzij partijen anders zijn overeengekomen"). Which regime governs amendments, later orders and subcontracts that straddle the date is unknown, and the documentation says so. Old art. 1793's written consent with an agreed price for changes to a fixed-price job has no counterpart found in Book 7 (art. 7.4.8). Arts. 7.4.9 and 7.4.56 give acceptance and the handovers named legal effects, so no product text states a legal effect of a signature, acceptance or handover. Not validated by a specialist.

**Alternatives considered** — Citing by the date of the works; waiting for a specialist's reading.

**Affected tickets** — BC9, BC10, BC24.

**Owning detail** — [REG-600e2dda-9c52-4d23-9743-554e20fddcca](regulations-details.md#reg-600e2dda-9c52-4d23-9743-554e20fddcca), [legal sources](legal-sources.md#housing-contracts-and-ten-year-insurance-breyne-act-civil-code-act-of-31-may-2017)

## D-92c3cd6e-1682-4e1a-a626-cc6c0c6d0b5f

**Working-time notes on the weekly review, worked out in the browser, advice only**

**Status** — Proposed, 5 December 2026, for BC22's first slice; implemented locally with synthetic data at the project owner's request; accepted by the project owner on 6 December 2026.

**Decision and reason** — When a reviewer opens a worker's week on **Hours**, the browser works out notes from the week's entries and the week before against the Labour Act of 16 March 1971 (arts. 11, 16, 19, 27, 35, 38ter and 38quater) and the Public Holidays Act (art. 11), each with its article and a next step; each row counts the notes its daily totals give. Derogations are unknown to Flie and said once. Nothing is refused, computed into pay, stored or filed, and no API, migration or permission changes, so the owner's rule [D-935cac80-74d5-4432-a859-66e6421db681](#d-935cac80-74d5-4432-a859-66e6421db681) holds.

**Alternatives considered** — A server-side evaluation in BC1's engine, which would need stored derogations first and adds nothing a phone cannot be trusted with; one request per worker to show every note on the list, which multiplies requests on a page reviewers open each week; blocking approval above the ceilings, which the owner's rule excludes.

**Affected tickets** — BC22; later BC6 (catch-up rest before a weather stop), BC35.

**Owning detail** — [ADR 0044](adr/0044-working-time-advice.md)

## D-9ba4e45b-8fba-48c1-b259-b890187c1eac

**Microsoft work or school sign-in is not guaranteed; the sign-in page and demo guide say so, and the demo question closes on recorded evidence (D-Q)**

**Status** — Decided by the project owner on 6 December 2026, accepting D-Q of the [open questions analysis of 5 December 2026](open-questions-analysis-2026-12-05.md#google-and-microsoft-demo-registration) (owner item 64). The sign-in hint is built; the evidence that closes [Q-25cbe11b-9196-4fe0-9682-7219160e7f52](open-questions-details.md#q-25cbe11b-9196-4fe0-9682-7219160e7f52) is not yet recorded.

**Decision and reason** — Sign-in with a Microsoft work or school account depends on that organisation's consent settings and is not guaranteed: an administrator can restrict or switch off user consent, and a locked-down organisation refuses its users whatever Flie does, so one successful test would prove little. Where the sign-in page offers Microsoft next to Google or a code by email, it shows under the Microsoft button: "A work or school Microsoft account may need your organisation's approval. If it is refused, use Google or a code by email." The demo guide says the same. The project does not pursue Microsoft publisher verification or Google brand verification, which need an organisation and a domain and are not proportionate for a demo.

**Conditions** — Q-25cbe11b closes once the evidence entry records one refused sign-in on the hosted demo, the published privacy notice with the operator's contact, and the registration facts. A work or school sign-in is recorded if one becomes available and is not a condition. No evidence is assumed before the operator records it.

**Change, 6 December 2026** — After a work or school Microsoft account signed in on the hosted demo, the project owner dropped the refused sign-in as a condition. Q-25cbe11b now closes once the evidence entry records the published privacy notice with the operator's contact and the registration facts.

**Alternatives considered** — One try with a borrowed work or school account (option 2), which proves little for other organisations; publisher and brand verification (option 3), which needs an organisation and a domain.

**Affected tickets** — DEMO-AUTH (DEMO-AUTH6 cutover gate).

**Owning detail** — [open questions analysis](open-questions-analysis-2026-12-05.md#google-and-microsoft-demo-registration)

## D-b0225e02-f75a-4b79-926b-7bbb27b191fe

**Questions the law leaves open are company choices, defaulting to the careful reading**

**Status** — Decided by the project owner on 6 December 2026 and built locally with synthetic data ([ADR 0045](adr/0045-company-choices.md)).

**Decision and reason** — The owner wrote: "I cannot decide for the construction company. Can we add a configuration page where the administrator can configure these questions", and for invoices: "Flie can be the invoice archive if the company wants this." Items 52, 55, 58, 59, 60 and 61 of [decisions awaiting the owner](owner-decisions.md#3-decisions-from-the-open-questions-analysis) depend on the company's own situation and advisers, and the law reading of 6 December 2026 found no saved text that settles them. They move to the company's administrator on **Settings → Company choices**. Each starts on the careful reading, marked as the default; each card says the question, what the law says with its article, who can answer it (accountant, social secretariat, RSZ, a lawyer) and when it last changed and by whom. A choice changes advice, wording and defaults only and never blocks a user action ([D-935cac80-74d5-4432-a859-66e6421db681](#d-935cac80-74d5-4432-a859-66e6421db681)); the invoice archive, switched on by the company itself, keeps the invoice files Flie stores for the legal period.

**What stays with the owner** — Questions about Flie's own wording, rule catalogue or installation guide: items 53, 54, 56, 62, 64, 65 and 66, and the storage-location part of 60, which is set when the installation is created.

**Alternatives considered** — The owner deciding each item for every company, as the analysis proposed (D-F, D-C, D-J, D-K, D-L, D-M); rejected because the answer differs per company and needs its own advisers.

**Affected tickets** — BC1 and BC2 (declaration of works, version 3), BC3 (withholding checks), BC14 (receipts), BC15 (agency workers), BE2 (official attendance). Items 57 and 63 are follow-ups: the regional permit fields need a site-permit change, and the shared phone needs foreman crew entry (C1), which does not exist yet.

## D-202fa24b-790d-4354-9839-317ad5d5c98f

**A worker's screens stay simple; extra fields or features for workers are off by default**

**Status** — Decided by the project owner on 6 December 2026.

**Decision and reason** — The owner wrote: "Make sure the page for the worker stays simple and the administrator can add more functionality if required. The important feature for the worker is the check in and checkout." The rule: the worker's screens stay simple; check-in and check-out are the worker's main task. Extra fields or features for workers are off by default and switched on by the company's administrator on **Settings → Company choices** (or the relevant setting) when the company needs them. The office's screens may show more.

**First application** — The supplier's name and invoice number on an expense receipt ([ADR 0037 amendment of 6 December 2026](adr/0037-expense-receipts.md#proposed-amendment-supplier-and-invoice-number-on-a-receipt-6-december-2026)): the worker's receipt form does not ask for them unless the administrator switches on **Receipts: supplier and invoice number from workers** on Company choices ([ADR 0045](adr/0045-company-choices.md#implementation-note-supplier-and-invoice-number-6-december-2026)); the office fills them in at approval either way. Today and the check-in and check-out flow are unchanged.

**Alternatives considered** — Showing the two optional fields on every worker's form, as first proposed; rejected because every extra field on the phone distracts from the worker's main task.

**Affected tickets** — BC14 (receipts) and any later ticket that adds a field or feature to a worker's screen.

## D-04c1984a-dd08-4bad-bc78-7ce523cd99e0

**A worker's Today shows the day and the time card by default; extra worker cards are company choices**

**Status** — Accepted by the project owner on 6 December 2026, from a review of the worker's screens. Built locally with synthetic data.

**Decision and reason** — Today was about four phone screens long for a worker and no setting switched a worker card off. The owner accepted the review's recommendations: (A) six company choices on **Settings → Company choices**, each off by default: workers hand in expense receipts, ask for time off in Flie, see and record snags, record trips on the phone (drivers), book material on work orders, and have the customer sign on their phone; (B) cards show only when there is something to show (work orders, safety qualifications ending or ended, **Hand in this week** from the last planned day, the crew-message language picker, one line per permit, a shorter plan); (C) **My duties today** and the official registration directly under the working-time card; (D) three fixes: the Connection row follows going offline and shows only when there is a problem, the development footer shows only in development and the demo, and the offline time card no longer names the queued start's site as planned elsewhere. Check-in and check-out stay one tap, without scrolling, at the same place. Hiding a card never refuses work: the server accepts a receipt, trip, time-off request or snag queued while a choice was on. The goal is about two screens for a typical worker. It applies [D-202fa24b-790d-4354-9839-317ad5d5c98f](#d-202fa24b-790d-4354-9839-317ad5d5c98f).

**Note of 6 December 2026: the buttons stay in one place** — The bare worker's browser test found **Stop work** 48 px higher than **Start work** on a phone, because **Change site** wrapped onto its own line under the site name only while not working. The owner decided that the working-time card keeps **Start work** and **Stop work** in exactly the same place before and after checking in: the main buttons (with **Take a break** or **Resume work** beside **Stop work**) now sit directly under the status line, above the site, its address, **Change site** and the CIaO link. The browser test now requires the same top (within 1 px) at 390×844 and 360×640, also on a break and after checking out.

**Where** — [ADR 0045 amendment of 6 December 2026](adr/0045-company-choices.md#amendment-what-a-workers-phone-shows-6-december-2026), with notes in ADRs 0009, 0021, 0024, 0034, 0036, 0037, 0039 and 0040; migration 0074. Evidence: [EV-f3b374f7-a18e-45e9-a0f0-f0606c670f43](test-and-release-evidence-details.md#ev-f3b374f7-a18e-45e9-a0f0-f0606c670f43).

**Alternatives considered** — Refusing on the server what a choice hides; rejected because a phone that queued work while the choice was on would lose it. Reading the company choices on the phone; rejected because workers are refused them, so the flags come with the worker's own day.

**Affected tickets** — BC14, E2, BC19, E3, F1, BC20, BC16, BC8 and any later ticket that adds a card to a worker's Today.

## D-d3b6d2dc-7048-4b82-8e42-d690892dc5eb

**Every legal source records an authority class and an acquisition status**

**Status** — Proposed by the project owner on 6 December 2026 and built the same day in `scripts/legal-sources.ts` and [legal sources](legal-sources.md#authority-and-status).

**Decision and reason** — A source was either found or missing, so agents kept searching for texts that do not exist yet, and nothing recorded how much legal weight a saved document carries. Each source now records an **authority** (LEGISLATION, CAO, TECHNICAL_SPEC, INSTRUCTION, FORM, SECONDARY, CASE_LAW or PARLIAMENTARY) and a **status** (VERIFIED, SECONDARY_SOURCE, RELATED_DOCUMENT_FOUND, PENDING_PUBLICATION, NOT_PUBLICLY_AVAILABLE, EXISTENCE_UNCONFIRMED, FUTURE_EFFECTIVE or SUPERSEDED), with optional `effectiveFrom`, `effectiveTo`, `pendingEvent` and `recheckAfter`. A status with a copy needs its hash; one without a copy may not have one. `list` keeps PENDING_PUBLICATION and EXISTENCE_UNCONFIRMED sources out of the texts to get until their recheck day, and `verify` checks the fields, the local copies and that the tables on the legal-sources page show the same authority and status. The owner's proposal named six classes; CASE_LAW and PARLIAMENTARY were added because two Constitutional Court rulings and four Chamber documents are saved and fit none of them. A CAO's registration, entry into force and binding royal decree stay separate sources: the binding decree is LEGISLATION.

**Alternatives considered** — Keeping status only in the page's prose; rejected because nothing could check it or keep searches from repeating. Treating every unsaved text as missing; rejected because "pending" and "does not exist" need different follow-up.

**Later** — Monitoring the Official Gazette, the CAO register, Codex Vlaanderen, Wallex, RSVZ and the regional road rules for new or pending items is not built.

**Affected tickets** — Any ticket that adds or reads a legal source.

## D-5976a360-08f0-45f3-8a76-b0a6ea58eac6

**The agent accepts routine ADRs itself**

**Status** — Decided by the project owner on 6 December 2026.

**Decision and reason** — Every new ticket waited for the owner to accept its ADR, and the owner was accepting them in batches without changing them ([D-f0be888f-bab7-47b0-828a-bc6b86b3f780](#d-f0be888f-bab7-47b0-828a-bc6b86b3f780)). From now on the agent that writes an ADR or an amendment accepts it itself, writes "accepted by the agent on <date>" in its status line, builds it and names it in its report, so the owner can still read and reverse it. The agent writes the ADR as *proposed* and asks the owner before building only when the ADR:

1. deploys to production, creates a paid service or spends money;
2. sends a real government filing or payment, or uses real or production credentials;
3. changes sign-in, sessions, the security model, or how personal data is collected, kept, exported or erased;
4. turns a legal reading into a rule that blocks work instead of advising ([D-935cac80-74d5-4432-a859-66e6421db681](#d-935cac80-74d5-4432-a859-66e6421db681)), or reverses a decision the owner recorded in this register.

**Conditions** — Nothing else changes: the [implementation gates](belgian-construction-plan.md#implementation-gates), the constraints in `AGENTS.md` and the separate human approval for production credentials, charges, deployment and real submissions still apply. An ADR accepted by the agent is reversed by the owner with a later amendment, never by rewriting history.

**Alternatives considered** — Keeping owner acceptance for every ADR, which stopped every ticket on a click the owner gave unchanged. Removing owner acceptance entirely, which would let an agent decide on cost, live filings, security or personal data alone.

**Affected tickets** — Every ticket that needs an ADR, including BC22 to BC40 ([D-0359eb14-84ab-4728-8281-2b058bb3f0fe](#d-0359eb14-84ab-4728-8281-2b058bb3f0fe), [D-1205e871-1967-4cdf-8be0-ba8a820e740e](#d-1205e871-1967-4cdf-8be0-ba8a820e740e)).

**Owning detail** — [implementation gates](belgian-construction-plan.md#implementation-gates) and `AGENTS.md`

## D-d511adb2-9424-490a-a640-d6a153b274d6

**Fable is the project's specialist reviewer for legal readings**

**Status** — Decided by the project owner on 6 December 2026 ("Fable is our specialist").

**Decision and reason** — The owner has no human legal adviser. Where a page, ADR or gate asks for a specialist's check, the specialist is Fable, an AI model (Claude Fable), which reads each legal claim against the copies saved in `legal-sources/`, quotes the passage it relies on and gives a verdict: supported, partly supported, not supported, or not settled by the saved texts. Its review and the corrections it leads to are recorded once, in [legal sources](legal-sources.md#fable-review-6-december-2026), and named in the ADR they concern.

**Conditions** — Fable is not a lawyer, a social secretariat or an authority, and its review is not legal advice. Wording it reviewed says "reviewed by Fable against the saved texts", never "validated" or "approved by a specialist" without that qualifier. A claim it marks not settled stays unknown. Pages that still say "nothing validated by a specialist" mean that Fable has not yet reviewed them. The gates are unchanged: advice never blocks ([D-935cac80-74d5-4432-a859-66e6421db681](#d-935cac80-74d5-4432-a859-66e6421db681)), and live filings, payments and production credentials still need the owner's explicit authorisation. A company that runs Flie may still ask its own adviser.

**Alternatives considered** — Waiting for a human specialist, whom the owner does not have; or treating the earlier second AI reading ([D-f0be888f-bab7-47b0-828a-bc6b86b3f780](#d-f0be888f-bab7-47b0-828a-bc6b86b3f780)) as enough, which gave no named, repeatable reviewer.

**Affected tickets** — Every BC and BE ticket whose gate asks for specialist validation.

**Owning detail** — [implementation gates](belgian-construction-plan.md#implementation-gates)

## D-9adaa761-e128-4acb-9d71-4ce982a5802a

**Regional obligations stay company-filled records by default; single regional rules come one at a time as dated advice, starting with the Flemish KLIP gap**

**Status** — Decided by the project owner on 6 December 2026, accepting an AI recommendation, not legal validation: checklist items 57 (D-G of the [5 December analysis](open-questions-analysis-2026-12-05.md#decisions-ready-for-the-owner)) and 72, accepted with a change, as one decision. Amends [D-659ee5a9-aba1-4633-b78f-e4f390e8a727](#d-659ee5a9-aba1-4633-b78f-e4f390e8a727), closes D-G and closes [Q-2e38058d-46b4-4c66-8a65-cbe618dfcb2d](open-questions-details.md#q-2e38058d-46b4-4c66-8a65-cbe618dfcb2d). Nothing is built by this decision.

**Decision and reason** — "Regional and municipal obligations stay company-filled records by default, with a link to the region's own service; a single regional rule may be added, one at a time, as dated, non-blocking advice once its legal text and effective date are saved and recorded, labelled not validated, starting with the Flemish KLIP gap 'ground works planned, no plans recorded as received' in BC27." D-659ee5a9 waited for a pilot company's request and a specialist's validation before any regional rule. The [fourth reading](legal-analysis-2026-12-06.md#fourth-reading-texts-the-owner-saved) found the KLIP texts enough for this one gap: plans before ground works (KLIP decree, art. 11, § 2) and the implementing decrees, which add no term and no plan validity. Shown as advice that never blocks ([D-935cac80-74d5-4432-a859-66e6421db681](#d-935cac80-74d5-4432-a859-66e6421db681)), the gap helps the office without claiming a validated rule.

**Held back for now** — The VLAREM dewatering thresholds (annex 1, rubric 53), which need volumes and depths Flie does not hold; the Walloon 24-hour countdown for an unmapped installation (decree of 30 April 2009, art. 34), because the saved copy is a Dutch translation, not the authentic French; and exact penalty wording, because the date art. 17, 3°/1 was inserted into the KLIP decree is unknown. Each may be proposed again, one at a time, once its gap is closed.

**Conditions** — Each regional rule has its legal text and effective date saved in `legal-sources/` and recorded in the [regulatory register](regulations.md) before it is built, its own ADR accepted by the owner, a source line and the label "not validated by a specialist". It never blocks planning, publishing, starting work or recording time. Everything else regional stays a record the company fills in.

**Alternatives considered** — D-G as written (no regional rule at all, records only); D-659ee5a9 as written (a rule only when a pilot company asks and a specialist validates it); full regional coverage across three legal systems and municipal rules.

**Affected tickets** — BC27 first; BC9, BC16 and BC39 for any later single rule.

**Owning detail** — [construction plan](belgian-construction-plan.md#ticket-bc27), [reading of 6 December 2026](open-questions-analysis-2026-12-06.md#regional-scope-permits-and-inspection-evidence)

**Correction note, 15 December 2026** (the decision text above is unchanged) — Two facts behind *Held back for now* were not as stated. The saved copy of the Walloon decree of 30 April 2009 (`walloon-road-works-decree-2009`) is the French text from Wallex, not a Dutch translation: the file has kept the same hash and `lang="fr"` since it was saved on 5 December 2026, and [legal sources](legal-sources.md#sources) lists it as French. Art. 34, § 1 reads "au plus tard dans les 24 heures". On KLIP, the saved amending decree of 17 January 2014 (`klip-amendment-decree-2014-01-17`) amends an existing art. 17, 3°/1 and replaces only § 1 of art. 11, so 3°/1 and art. 11, § 2 existed before 17 January 2014. The day they were inserted, by the unsaved decree of 10 December 2010 by inference, is still unknown. [ADR 0069](adr/0069-ground-works-gap-and-walloon-notice.md) proposes the KLIP note and a Walloon notice note to the owner ([owner item 192](owner-decisions.md#4-older-designs-still-marked-proposed)). Nothing changes until the owner decides.

## D-6e2af670-66bc-4d72-9359-e5607cbd63d0

**Foreman crew entry first, then the shared clock with printed QR badges, NFC after that; no official registration through a company badge until RSZ confirms in writing**

**Status** — Decided by the project owner on 6 December 2026, accepting an AI recommendation, not legal validation: checklist item 63 (D-O of the [5 December analysis](open-questions-analysis-2026-12-05.md#shared-device-pilot)), accepted with a change. Keeps the order of [D-89f53bfd-19fa-4ede-9ef3-90b832c1f25f](#d-89f53bfd-19fa-4ede-9ef3-90b832c1f25f). [Q-601ecc56-8305-4b13-9de9-fe1332ca4bd8](open-questions-details.md#q-601ecc56-8305-4b13-9de9-fe1332ca4bd8) stays open. Nothing is built by this decision.

**Decision and reason** — "Foreman crew entry (C1), for internal hours only, is built first; the shared clock with printed QR badges (C2) follows it in the order of D-89f53bfd, NFC is decided after that, and Flie makes or claims no official registration through a company badge until RSZ confirms in writing which registration means it is." D-O as written built C2 only after an installed company asked and left NFC unplanned; the owner keeps the two-step order of D-89f53bfd instead, so C2 follows C1 without waiting for a request. Whether a company's own badge is a registration means under the royal decree of 11 February 2014, art. 3, is [question 6 for RSZ](questions-for-rsz.md#registration-means-on-a-shared-device), not sent yet.

**Conditions** — C1 records internal hours only; a foreman cannot register the crew officially ([what the law allows](belgium.md#crews-without-personal-phones-what-the-law-allows)). Until RSZ answers in writing, no screen, document or release note says that a badge tap is an official registration.

**Alternatives considered** — D-O as written (C2 only on an installed company's request, NFC not planned); starting with NFC readers, which costs hardware before the flow is known.

**Affected tickets** — C1, C2, BE2.

**Owning detail** — [crew and site operations](crew-and-site-operations.md)

## D-afb0994f-6af7-4eb8-9c6f-ca0cb7db2776

**BC29 to BC31, BC41 and BC42 to BC46 join the queue, BC47 folds into BC37, and the third-reading extensions and ADR notes are accepted**

**Status** — Decided by the project owner on 6 December 2026, accepting an AI recommendation, not legal validation: checklist items 104, 139, 140, 141 and 151 to 157 accepted (140 and 156 with changes), items 158 and 159 closed for now. Nothing is built by this decision.

**Decision and reason** —

- **Item 104:** [BC29](belgian-construction-plan.md#ticket-bc29), [BC30](belgian-construction-plan.md#ticket-bc30) and [BC31](belgian-construction-plan.md#ticket-bc31) join the queue as written. The expired agreement for 2009–2010 (106850/CO/124, the copy saved as "-b") does not become a BC30 entry.
- **Item 139:** [BC41](belgian-construction-plan.md#ticket-bc41) joins the queue.
- **Item 140:** the extensions from the third reading of 5 December 2026 to BC4, BC6, BC8, BC11, BC16, BC17, BC22, BC27, BC29 and BC30 are accepted, with two changes: BC29 uses the 6 December wording (the helper names no committee for office staff and says the social secretariat confirms it), and BC16 shows the signalling line on Flemish and Brussels sites only until 31 May 2027.
- **Item 141:** the third-reading notes on [ADR 0023](adr/0023-payroll-mappings.md#update-5-december-2026-third-reading-and-law-check-scope-of-the-bad-weather-kind), [ADR 0031](adr/0031-subcontractor-dossier.md#update-5-december-2026-third-reading-who-is-liable-from-when-and-what-to-keep), [ADR 0036](adr/0036-site-permits.md#update-5-december-2026-third-reading-road-signalling-flanders-and-brussels-until-31-may-2027) and [ADR 0042](adr/0042-declaration-of-works-rule.md#update-5-december-2026-third-reading-the-flemish-chain-check-reuses-this-rule) are accepted; ADR 0036's heading now matches its own correction (Brussels too until 31 May 2027).
- **Items 151 to 155:** [BC42](belgian-construction-plan.md#ticket-bc42) (P1) joins the queue, and its build waits for its gate: the royal decree of 20 September 2012 is not saved. *Corrected 11 December 2026:* the royal decree of 20 September 2012 is saved since 7 December 2026 (`pc124-notice-repeal-royal-decree-2012-09-20`); its arts. 1 to 5 amend the royal decree of 14 November 2011 on communications to the RVA (`rva-communications-royal-decree-2011`), its art. 6 repeals the PC 124 notice decree of 13 March 2011, and its art. 7 puts it in force on 1 October 2012. So the 2011 decree that applies is that of 14 November 2011, as amended; the gate's other parts (the RVA application's fields and a social secretariat's confirmation of the count) stay open. [BC43](belgian-construction-plan.md#ticket-bc43) (P2) joins. [BC44](belgian-construction-plan.md#ticket-bc44) (P2) joins; "health surveillance applies" stays a single yes, no or unknown flag with no health data. [BC45](belgian-construction-plan.md#ticket-bc45) (P2) joins. [BC46](belgian-construction-plan.md#ticket-bc46) (P3) joins and is built last: the activities decree must be saved and a labour lawyer must confirm the day count first.
- **Item 156:** [BC47](belgian-construction-plan.md#ticket-bc47) is not a ticket of its own. It folds into [BC37](belgian-construction-plan.md#ticket-bc37) as an optional tick list in the site diary, with no temperature or WBGT number shown.
- **Item 157:** accepted; the texts BC46 needs stay on the owner's list.
- **Items 158 and 159:** closed for now. The regional versions of art. 23ter of the royal decree of 15 March 1968 are not needed unless Flie is later asked to compute an inspection interval; FOD WASO's WBGT method is needed only if a heat threshold is ever shown as a number.

**Conditions** — Acceptance adds the tickets and extensions to the scope; it accepts no design. Each ticket needs its own ADR, accepted by the owner, before it is built, and follows the [implementation gates](belgian-construction-plan.md#implementation-gates) and [D-935cac80-74d5-4432-a859-66e6421db681](#d-935cac80-74d5-4432-a859-66e6421db681): advice, never a block. Anything on a worker's screen is off by default ([D-202fa24b-790d-4354-9839-317ad5d5c98f](#d-202fa24b-790d-4354-9839-317ad5d5c98f)). Nothing in them is validated by a specialist.

**Alternatives considered** — Declining the tickets; BC47 as its own ticket or folded into BC6; the third-reading BC29 wording that names the auxiliary joint committee for office staff; BC16's signalling line on Flemish sites only.

**Affected tickets** — BC4, BC6, BC8, BC11, BC16, BC17, BC22, BC27, BC29, BC30, BC31, BC37, BC41, BC42, BC43, BC44, BC45, BC46 and BC47.

**Owning detail** — [construction plan](belgian-construction-plan.md#delivery-queue)

## D-3387ca1a-0698-488e-9ad2-d585cd0c9594

**The agent also accepts proposed ticket extensions and checklist items**

**Status** — Decided by the project owner on 6 December 2026 ("Your proposals take precedence over my previous acceptance and disagreements"; "read more ADR and open questions. Try to fix them"). It extends [D-5976a360-08f0-45f3-8a76-b0a6ea58eac6](#d-5976a360-08f0-45f3-8a76-b0a6ea58eac6).

**Decision and reason** — The same rule that lets the agent accept its own ADRs applies to the proposed extensions of accepted tickets and to the owner checklist. The agent accepts them unless they fall under one of that decision's four exceptions: production, money, live government actions, security or personal data, and blocking rules. Where the owner's earlier record and the agent's proposal conflict, the proposal wins, as the owner said. Applied on 6 December 2026 to the extensions of the first and second readings of 5 December 2026. Accepted, not built: checklist items 34 (BC2), 40 (BC9), 41 (BC10), 44 (BC15), 45 and 96 (BC16), 46 and 97 (BC17), 47 (BC19), 48 (BC21), 91 (BC4), 93 (BC6, the corrected weather-day wording), 98 (BC22), 99 (BC24), 100 (BC25) and 101 (BC27). Item 36 (BC4) is accepted except the Limosa receipt per worker.

**Left with the owner** — Items 37 and 92 (BC5: mobility and a weather day per worker and day), 38 (BC6: a worker told not to come), 39 and 94 (BC8: the accident and first-aid log and accident declarations, which hold health data), 42 (BC11: Dimona per worker) and the Limosa receipt of item 36. Each records facts about a named worker, which the rule leaves to the owner. The checklist items that ask the owner to save legal texts stay open: the agent can reach Justel, but its lists of implementing decrees sit behind a CAPTCHA, which the agent does not get around.

**Conditions** — Acceptance adds scope, not a design. Each extension is built only through its ticket's ADR, the [implementation gates](belgian-construction-plan.md#implementation-gates) and a review by Fable ([D-d511adb2-9424-490a-a640-d6a153b274d6](#d-d511adb2-9424-490a-a640-d6a153b274d6)). It stays advice, never a block ([D-935cac80-74d5-4432-a859-66e6421db681](#d-935cac80-74d5-4432-a859-66e6421db681)). Anything on a worker's screen is off by default ([D-202fa24b-790d-4354-9839-317ad5d5c98f](#d-202fa24b-790d-4354-9839-317ad5d5c98f)).

**Alternatives considered** — Leaving every extension with the owner, who said the agent's proposals take precedence; accepting the personal-data items as well, which the rule the owner set keeps for the owner.

**Affected tickets** — BC2, BC4, BC6, BC9, BC10, BC15, BC16, BC17, BC19, BC21, BC22, BC24, BC25 and BC27.

**Owning detail** — [owner checklist](owner-decisions.md), [construction plan](belgian-construction-plan.md#delivery-queue)

## D-77a52e53-4be0-414a-bfd6-ca6cc01406c1

**Advice before a payment to a counterparty, worked out in the browser from the recorded checks; nothing stored or blocked**

**Status** — Accepted by the agent on 6 December 2026 under [D-5976a360-08f0-45f3-8a76-b0a6ea58eac6](#d-5976a360-08f0-45f3-8a76-b0a6ea58eac6); built locally with synthetic data. Its amendment, payments recorded by hand, was accepted by the owner on 23 December 2026 ([D-21c2fa5e-db65-4759-96ff-50634fa2eb80](#d-21c2fa5e-db65-4759-96ff-50634fa2eb80)).

**Decision and reason** — An administrator chooses a counterparty and the day of a payment; the browser takes the latest withholding check on or before that day, in the company's time zone, and shows it with advice: no check, stale after the company's period counted in calendar days, from an earlier day (the law looks at the debts on the day of each payment), an obligation reported (no amount computed), or no answer from the service; a no-obligation check that day is stated as what was recorded, not a clearance. It reads only the existing listing and stores nothing, so it changes no personal-data handling, no server rule and no access.

**Alternatives considered** — Recording payments by hand in this slice, which would store income data about sole traders and need retention, export and erasure rules that are the owner's to decide; a warning that blocks a payment or a *cleared* state, which [D-935cac80-74d5-4432-a859-66e6421db681](#d-935cac80-74d5-4432-a859-66e6421db681) and ADR 0041 rule out; a legal freshness period, which no text sets.

**Affected tickets** — BC3, BC34.

**Owning detail** — [ADR 0053](adr/0053-advice-before-a-payment.md)

## D-6692a7ea-d837-4084-8454-11fe8ab6c14e

**BC29's company setting is accepted by the agent; the per-engagement worker category stays with the owner**

**Status** — Accepted by the agent on 6 December 2026 under [D-5976a360-08f0-45f3-8a76-b0a6ea58eac6](#d-5976a360-08f0-45f3-8a76-b0a6ea58eac6) for [ADR 0050](adr/0050-joint-committee-per-staff-group.md); its amendment is proposed and waits for the owner ([owner checklist item 178](owner-decisions.md#4-older-designs-still-marked-proposed)).

**Decision and reason** — [BC29](belgian-construction-plan.md#ticket-bc29) has two parts. The joint committee the social secretariat uses for manual workers and for other staff, each from a date, describes the company, names no person and blocks nothing, so the agent accepted and built it as the first slice: **Settings → Joint committee**, administrators only, with a helper that quotes the scope decrees and names no committee for other staff. Marking each engagement as manual or not records a new fact about a named worker, which point 3 of the rule and the precedent of [D-3387ca1a-0698-488e-9ad2-d585cd0c9594](#d-3387ca1a-0698-488e-9ad2-d585cd0c9594) keep for the owner; it is written as a proposed amendment and not built.

**Conditions** — Advice only ([D-935cac80-74d5-4432-a859-66e6421db681](#d-935cac80-74d5-4432-a859-66e6421db681)); Flie decides no committee and reads no RSZ data. The helper's wording is not yet reviewed by Fable ([D-d511adb2-9424-490a-a640-d6a153b274d6](#d-d511adb2-9424-490a-a640-d6a153b274d6)).

**Alternatives considered** — Leaving the whole ticket proposed, which would hold back a company setting that touches no personal data; building the per-engagement mark too, which the owner's rule does not let the agent accept alone.

**Affected tickets** — BC29, and through it BC5, BC6, BC12, BC22 and ADR 0039's refresher.

**Owning detail** — [ADR 0050](adr/0050-joint-committee-per-staff-group.md)

## D-abd2c1ef-a27c-40f2-b2b0-543df39abbba

**Permit expiry reminders by e-mail to the company's own mailbox**

**Status** — Accepted by the agent on 6 December 2026 under [D-5976a360-08f0-45f3-8a76-b0a6ea58eac6](#d-5976a360-08f0-45f3-8a76-b0a6ea58eac6); built locally with synthetic data and the mock mail provider.

**Decision and reason** — When an administrator turns it on, the nightly run e-mails each site permit whose last day comes within the company's reminder period, with no later permit of the same kind recorded, once per permit and last day, to the sender address the installation already configured for its mail provider (ADR 0028). The office plans from its inbox, and the Overview only helps when someone opens Flie. Sending to the company's own mailbox adds no personal data and no processor: members have no address in Flie, the provider already receives that address, and the permit facts are company data. Each send is recorded before it leaves and the provider receives its key, so a repeated run sends nothing twice; a failure is retried on later nights. A demo never sends. Advice only: the e-mail says Flie does not know whether a permit is needed or still valid.

**Alternatives considered** — E-mail to each administrator or a typed list of addresses, which would store members' addresses and send them to the provider, a change to personal-data handling left to the owner; one digest e-mail a night, which is harder to make idempotent per permit; a second cron, which the free tier allows but the existing nightly run makes unnecessary; working the selection out in the browser, which cannot run at night.

**Affected tickets** — BC16.

**Owning detail** — [ADR 0052](adr/0052-permit-reminders-by-email.md)


## D-ac12cbf8-9919-4d87-a227-52458de63124

**BC23 first slice: prior notice and coordination facts per site, advice in the browser**

**Status** — Accepted by the agent on 6 December 2026 under [D-5976a360-08f0-45f3-8a76-b0a6ea58eac6](#d-5976a360-08f0-45f3-8a76-b0a6ea58eac6) and built locally with synthetic data ([ADR 0046](adr/0046-site-coordination.md)). Not validated by a specialist.

**Decision and reason** — Administrators record per site the facts the royal decree of 25 January 2001 turns on (expected start, surface, annex V works, the risk activities of art. 26, § 1, expected working days, peak crew, man-days, number of contractors) and what the company did (the prior notice sent with its reference, the coordinator appointed with the coordinator's company). The site page works out in the browser whether a prior notice appears to be needed and by which days to send and post it (arts. 45 and 46), and whether an execution coordinator appears to be needed before the start and who appoints (arts. 4decies, 4undecies, 15 and 16), each with its article; a missing fact reads unknown. The server keeps the facts, their version and their audit and decides nothing from them. The slice qualifies for the agent's acceptance because it keeps no person's name, changes no sign-in, session or security rule, spends nothing, sends nothing and blocks nothing.

**Alternatives considered** — Counting the days, crew and companies from the plan and the chain in this slice; deferred to keep the slice small. Recording the coordinator's name and contact details as annex II lists them; left to the owner, as personal data.

**Affected tickets** — BC23; later BC11 (gaps in the ready-to-start check) and ADR 0042's prior-notice fact.

**Owning detail** — [ADR 0046](adr/0046-site-coordination.md), [construction plan](belgian-construction-plan.md#ticket-bc23)

## D-a7dc4e58-4870-44b3-b4a6-34c460e02b19

**BC26 lending notes and BC23's coordinator may point at a person already in Flie, under the GDPR rules**

**Status** — Decided by the project owner on 6 December 2026, in conversation with the agent. Not validated by a specialist.

**Decision and reason** — A BC26 lending note may point at the lent worker's existing Flie record, and BC23's coordinator may optionally point at a person already in Flie, besides the coordinator's company. The link uses Flie's own internal record identifier. A pseudonymous identifier is still personal data (GDPR recital 26), so the owner decided this explicitly, on condition that the GDPR rules are followed:

- **Purpose and legal basis** (arts. 5(1)(b) and 6(1)(c)): recorded in the [privacy inventory](privacy-inventory.md) for each field. For lending, the documentation of the art. 31–32 rules of the Act of 24 July 1987. For the coordinator, the appointment the royal decree of 25 January 2001 asks for.
- **Minimisation** (art. 5(1)(c)): only the link, the company, the dates and a reference. No free text about the person, no document copies, no new contact record for outside coordinators, and no sign-in identifier (an Entra `oid` or OIDC `sub`) used as a business key.
- **Access**: administrators record. Others read only where a duty needs it, and the server enforces this.
- **Storage limitation** (art. 5(1)(e)): a retention period with a default, deleted by the nightly run.
- **Data subject rights** (arts. 15–17): included in the person's privacy export. On erasure of the person, the link is removed and the company-level facts stay.
- **Accountability**: audit events record that a change happened, never its content.

**Alternatives considered** — Using the sign-in provider's object identifier, refused: it is tied to one provider, missing for people who never sign in, and a change to sign-in data handling. A new contact record for outside coordinators, not chosen for now.

**Affected tickets** — BC26 ([ADR 0047](adr/0047-another-companys-crew.md)), BC23 ([ADR 0046](adr/0046-site-coordination.md)).

**Owning detail** — the ADR amendments to ADRs 0046 and 0047.

## D-470ba215-7ab8-42d4-859a-212bd28412c4

**The owner accepts the recommendations on the Fable review's questions**

**Status** — Decided by the project owner on 8 December 2026 ("accept the recommendations"), on the questions of the [Fable review of 7 December 2026](legal-sources.md#rule-check-review-7-december-2026), checklist items 179 to 190.

**Decision and reason** — Where Fable marks a claim not settled, Flie shows it as unknown and says what is known ([D-d511adb2-9424-490a-a640-d6a153b274d6](#d-d511adb2-9424-490a-a640-d6a153b274d6), [D-9250cb00-9bef-487c-ad5d-1c6dd9ae7621](#d-9250cb00-9bef-487c-ad5d-1c6dd9ae7621)), and the advice leads to the careful choice without claiming it is law:

- **179.** A construction work below the declaration amounts with a recorded prior notice reads *unknown*, not *required*. The reason says the saved texts do not settle it, what not declaring when due costs, and that the prior notice itself is due. This changes the owner's earlier reading under [D-d02f462a-2f0a-4ef9-ba3e-bc243e03d0ed](#d-d02f462a-2f0a-4ef9-ba3e-bc243e03d0ed) for construction works only.
- **180.** A basic safety training before 1 April 2022 gives an *unknown* PC 124 refresher, with 31 December 2035 (or ten years after a later entry) as the latest date if it counts under art. 6.
- **181.** Site information is reminded for each new site, up to the worker's first day there; office screens only.
- **182.** The agency-worker ground of art. 6 of the PC 124 agreement is offered among the exemption grounds.
- **183.** The first-month line keeps reading *due*, with its warning that the month may have passed.
- **184.** The invoice archive counts seven years from the later of the year paid and the year sent in, because the VAT Code counts from the invoice's date, which Flie does not record.
- **185.** A Brussels lorry first registered from 1 October 1996 to 30 September 2001 keeps no estimate; the Gazette's erratum, if any, is added to the texts to download.
- **186.** The EEA, Swiss and UK agreements are added to the texts to download; until saved, those A1 entries stay unverified.
- **187.** Workers' screens do not show their own Checkinatwork duty; the office note stays.
- **188.** The office's Saturday note adds what the Act of 6 April 1960 says on the notice and the work rules, as found in the saved copy.
- **189.** For a company that recorded PC 124 for its manual workers, the PC 124 replacement day is the suggested default; it stays changeable.
- **190.** The yearly hours of royal decree no. 213 show both counts, from 9 hours and from 8 hours, saying the texts do not settle which applies.

**Conditions** — Advice only ([D-935cac80-74d5-4432-a859-66e6421db681](#d-935cac80-74d5-4432-a859-66e6421db681)); worker screens unchanged; the new wording is reviewed by Fable before it is called reviewed.

**Alternatives considered** — Keeping *required* for item 179 as an openly careful choice; showing an assumed date for item 180; estimating Euro II for item 185.

**Affected tickets** — ADRs 0033, 0037, 0039, 0042 and 0044.

**Owning detail** — [Owner checklist](owner-decisions.md), [legal sources](legal-sources.md#rule-check-review-7-december-2026)

## D-837fb9d3-b08d-4746-a4c2-f556658b28f7

**The legal review factory uses a versioned, risk-based review policy with Opus and Sonnet, and no longer schedules Fable**

**Status** — Decided by the project owner on 10 December 2026 when accepting the review factory pilot ("Do not use Fable. Token consumption is a major constraint."; "Authorize Sonnet's new review role explicitly").

**Decision and reason** — Factory readiness of a proposition follows the policy file named in [ADR 0058's amendment](adr/0058-legal-review-factory.md#amendment-versioned-review-policy-and-lr5-rollout-accepted-by-the-agent-on-2026-12-10): P0 needs two independent Opus sessions; P1 a Sonnet review and a separate Opus verification; P2 and P3 a Sonnet review with a deterministic Opus audit of 10% and 5% of IDs. Sonnet may therefore make a qualifying factory review. Gates already met under the earlier policy stay met while the bound digest is unchanged, and Fable attestations are never removed.

**Conditions** — Formal review decisions keep the rules of [D-17105b00-3bfb-4133-9f07-1270a1caa43b](#d-17105b00-3bfb-4133-9f07-1270a1caa43b) and [D-9583b168-c77c-49d4-9987-ef999f187fab](#d-9583b168-c77c-49d4-9987-ef999f187fab): only Fable or Opus write `review`. A factory-ready proposition is research reviewed by AI against the saved texts, never validated or legal advice, and becomes no executable rule outside [ADR 0025](adr/0025-compliance-engine.md). Two Opus sessions are not two model families. An unresolved CRITICAL or MAJOR finding blocks readiness; audit rates rise when audits find material defects.

**Alternatives considered** — Keeping Fable and Opus on every P0 record (stopped by the owner for cost), or one Opus review for everything (no independent second reading of critical records).

**Affected tickets** — LR5 and every ticket that relies on reviewed propositions.

**Owning detail** — [review protocol](legal-knowledge/review/review-protocol.md)

## D-047877e9-2593-41f5-8123-bc55b8264a28

**Conflicts between legal sources are settled by the company, which can provide its own value**

**Status** — Decided by the project owner on 8 December 2026 ("conflicts should be settled by the construction company. They should be able to provide a value"), after the cross-checks of legal research P1-021 to P1-025 ([cross-check page](legal-knowledge/research-results/p1-021-025-cross-check.md)).

**Decision and reason** — Archived law texts, official guidance, press releases and parliamentary pages sometimes disagree on a value Flie's behaviour depends on: a start date, a threshold, an amount, or whether a case is included. The project cannot settle such a conflict for a company: it gives no legal advice and runs no service. So:

- Every conflict found is recorded once, with both readings, their sources and passages, in the open-question register ([Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d](open-questions-details.md#q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d)), and, where an authority can settle it, in the [questions for the authorities](questions-for-rsz.md).
- Where Flie's behaviour depends on the conflicting value, the company's administrator provides the value the company applies, after consulting its own advisor (social secretariat, accountant or lawyer). Flie shows both readings with their sources. The default is the law text's value; where no law text gives a value, the default is *unknown*.
- Flie records who set the value, when and, where given, on whose advice, in the audit trail. Flie never claims compliance because of the chosen value, and the value never blocks a worker's check-in or check-out.
- A conflict that changes nothing in Flie's behaviour (a misdated page, a slip in a press release) is recorded as documentation only and gets no setting.
- When a legal instrument settles the conflict, the open question is closed and the default follows it; Flie shows the company where its own value differs, and keeps the company's earlier value in its history. An authority's written answer is recorded and shown as a further reading; it may settle the company's practice, but it does not change the default.

This generalises how the Check in and out at work start date is already handled ([question 5 for RSZ](questions-for-rsz.md#the-start-date-of-check-in-and-out-at-work)). Building each setting is separate roadmap work; no setting other than that date is claimed as built.

**Clarified after the Fable review, 8 December 2026** — The read-only review of the conflict register ([cross-check page](legal-knowledge/research-results/p1-021-025-cross-check.md#fable-review-8-december-2026)) showed gaps in the wording above, now closed in line with the project's existing rules:

- *The law text's value* is a value in a legal instrument that is in force. A consolidation annotation (such as a Justel "Inwerkingtreding" note) or a provision whose start is not set is not a law-text value; then the default is *unknown*.
- A point an owner's decision already covers is not reopened as a company value (for example the cleaning dates and thresholds under [D-f3eae8fb-626e-410e-b9b2-6cd79af3f2e2](#d-f3eae8fb-626e-410e-b9b2-6cd79af3f2e2)).
- A company-provided value is shown as the company's own, unvalidated value in screens and exports, and never changes what Flie reports to a government service as fact: no guessed statutory payloads and no silent backdating.
- A conflict whose value only a feature not yet built would use is marked *company value if built*; nothing is configurable until that feature exists.

## D-17105b00-3bfb-4133-9f07-1270a1caa43b

**Fable records the research review decision on legal propositions**

**Status** — Decided by the project owner on 9 December 2026 ("No human can read all those texts and accept all those propositions"; "Yes Fable should record the review").

**Decision and reason** — The research corpus holds thousands of propositions, each resting on quotes from the saved legal texts, and the owner has no human legal adviser to read them ([D-d511adb2-9424-490a-a640-d6a153b274d6](#d-d511adb2-9424-490a-a640-d6a153b274d6)). Fable, the project's specialist reviewer, therefore records the `review` decision of a proposition itself: `RESEARCH_REVIEWED` after it has read the cited passages and their context in the saved texts and checked that the proposition applies to a company running Flie, or `REJECTED`. The record names Fable as reviewer, the regulatory register entry the proposition belongs to and the proposition's SHA-256, as [the proposition rules](legal-knowledge/README.md#from-candidate-signals-to-reviewed-research-propositions) require; a later change to the proposition invalidates it.

**Conditions** — Fable is not a lawyer and its decision is not legal advice: a reviewed proposition is "reviewed by Fable against the saved texts", never "validated". A proposition with an open question for a human, a conflict between sources, or no fitting register entry stays PROPOSED. `RESEARCH_REVIEWED` still authorises no application rule: an executable rule needs the separate process of [ADR 0025](adr/0025-compliance-engine.md) with dates, conditions, test cases and rule versions, and advice never blocks ([D-935cac80-74d5-4432-a859-66e6421db681](#d-935cac80-74d5-4432-a859-66e6421db681)). Conflicts that change Flie's behaviour are still settled by the company ([D-047877e9-2593-41f5-8123-bc55b8264a28](#d-047877e9-2593-41f5-8123-bc55b8264a28)).

**Alternatives considered** — Keeping every proposition PROPOSED until a human reviews it, which the owner says will not happen; or treating Fable's second opinions as enough without a recorded decision, which leaves no proposition reviewed.

**Affected tickets** — Legal research propositions (P1, P2 and P3 batches) and every ticket that relies on them.

**Owning detail** — [legal knowledge rules](legal-knowledge/README.md#from-candidate-signals-to-reviewed-research-propositions)

## D-9583b168-c77c-49d4-9987-ef999f187fab

**Opus also records the research review decision on legal propositions**

**Status** — Decided by the project owner on 10 December 2026 ("Use Opus"), after the account reached its Fable usage limit partway through the review of the remaining propositions.

**Decision and reason** — Under the same rules and conditions as [D-17105b00-3bfb-4133-9f07-1270a1caa43b](#d-17105b00-3bfb-4133-9f07-1270a1caa43b), Opus may record the `review` decision of a proposition, so the review need not wait for the Fable limit to reset. The record names `"reviewer": "Opus"`, so it stays clear which model reviewed which proposition. Decisions already recorded by Fable stand.

**Conditions** — A proposition reviewed by Opus is "reviewed by Opus against the saved texts", never "validated", and not legal advice. All conditions of [D-17105b00-3bfb-4133-9f07-1270a1caa43b](#d-17105b00-3bfb-4133-9f07-1270a1caa43b) apply unchanged, including the separate process of [ADR 0025](adr/0025-compliance-engine.md) for executable rules.

**Alternatives considered** — Waiting until the Fable limit resets on 15 December 2026, or stopping the review where it stood.

**Affected tickets** — Legal research propositions (P1, P2 and P3 batches).

**Owning detail** — [legal knowledge rules](legal-knowledge/README.md#from-candidate-signals-to-reviewed-research-propositions)

## D-71f11da7-5866-4d58-82a5-06cf4aeb631d

**GPT-6.2 is an authorized legal research reviewer**

**Status** — Decided by the project owner on 11 December 2026 ("You can add as GPT-6.2 as recognized reviewer").

**Decision and reason** — Add GPT-6.2 to recognized review and formal research-review families in policy 2.1.0. It can provide independent review and material findings at any priority. It can occupy the ordinary review slot in P1, UNKNOWN, P2 and P3; P1 and UNKNOWN retain a separate Opus pass, and the existing deterministic Opus audit sample and rates are unchanged. P0 retains two blind independent Opus sessions pending a separate owner decision on replacement. GPT-6.2 may additionally review P0; open material objections still block. It may also act as an improver, but never approve a revision it wrote or authored. Automatic scheduling remains unchanged: an external GPT-6.2 review is assigned manually with a real, non-secret session identifier and pinned evidence. Policies 1.0.0 and 2.0.0 remain immutable and honoured.

**Conditions** — Formal recording requires the same readiness, evidence, applicability, context and independence checks as before. No invented reviewer identity, blind attestation or test outcome. No retrospective approval of previous spot checks. This extends [D-837fb9d3-b08d-4746-a4c2-f556658b28f7](#d-837fb9d3-b08d-4746-a4c2-f556658b28f7) and the formal review authorization in [D-9583b168-c77c-49d4-9987-ef999f187fab](#d-9583b168-c77c-49d4-9987-ef999f187fab), only for the legal knowledge factory; no legal certification, compliance rule, runtime block or live integration.

## D-ef9c8105-bb9b-4a86-9da3-3bbdef1bc6d5

**BC27 first slice: ground-works records and on-site findings, no rule**

**Status** — Accepted by the agent on 7 December 2026 under [D-5976a360-08f0-45f3-8a76-b0a6ea58eac6](#d-5976a360-08f0-45f3-8a76-b0a6ea58eac6). Built locally with synthetic data. Not validated by a specialist.

**Decision and reason** — The first slice of BC27 ships the records [D-659ee5a9-aba1-4633-b78f-e4f390e8a727](#d-659ee5a9-aba1-4633-b78f-e4f390e8a727) asked for first: the office's mark and KLIP plan request details per work order, a finding of an unexpected cable or pipe recorded offline with photos, and which organisation the office told and when. It adds no rule and blocks nothing. The agent may accept it because it stores no new kind of personal data (a finding is handled like a snag: recorder, time, photos; whom the office told is an organisation, never a person) and turns no legal rule into a block.

**Alternatives considered** — Building the ready-to-start note "ground works planned, no plans recorded as received" in the same slice: not done, because [D-9adaa761-e128-4acb-9d71-4ce982a5802a](#d-9adaa761-e128-4acb-9d71-4ce982a5802a) requires its legal text and effective date to be recorded and its own ADR, and the date KLIP decree art. 17, 3°/1 was inserted is not in the saved copies. A company choice to show the finding to workers: not added, because the link appears only on orders the office marked; it can be added without a migration if the owner prefers.

**Affected tickets** — BC27, BC11.

**Owning detail** — [ADR 0066](adr/0066-ground-works-and-utility-plans.md).

## D-95bf27ec-6d38-47f7-8251-9e29a63142f1

**B1 first slice: itemised quotations as versions per project, one rounding rule in browser and server, the accepted version frozen as the budget, administrators only, no tax rate shipped**

**Status** — Accepted by the agent on 7 December 2026 under [D-5976a360-08f0-45f3-8a76-b0a6ea58eac6](#d-5976a360-08f0-45f3-8a76-b0a6ea58eac6); built locally with synthetic data. None of the owner's exceptions applies: nothing deployed, paid, filed or sent; no change to sign-in, sessions or personal-data handling; no legal rule turned into a block.

**Decision and reason** — A quotation is a series of numbered versions on one project; only a draft changes, a sent version is accepted or refused, and an amendment copies lines into a new draft, each copy naming its source line. The accepted version with the highest number is the quotation's part of the project budget, so no earlier version is ever written again. Money is whole cents and quantities whole thousandths; each line is rounded half up to a cent and tax is rounded once per tax code on the sum of its lines (once per rate since the [amendment of 15 December 2026](adr/0067-itemised-quotations.md#amendment-tax-per-rate-15-december-2026), as for invoices), the same in the browser (for display) and on the server (which recomputes and stores the totals). Tax codes are the company's own labels and rates, because the regulations register records no instrument and effective date for the standard VAT rate; BC10 adds VAT treatment with its sources. Cost rates and margins belong to the company's commercial position, so every quotation route is for administrators only.

**Alternatives considered** — Rounding tax per line, refused: it drifts from the total a customer or accountant recomputes. Editing lines one by one with a version per line, refused for this slice: a whole-draft save against one version is simpler to keep consistent and to replay. A supervisor view without costs, deferred: no ticket asks for it yet. Shipping Belgian VAT rates, refused until BC10 records their sources.

**Affected tickets** — B1; later B2, B3, BC10 and BC24 read the accepted-quotation line shape documented in the ADR.

**Owning detail** — [ADR 0067](adr/0067-itemised-quotations.md).

## D-7de8cdc7-616d-40ff-a2be-da845efdb268

**The joint committee helper names PC 200 for a construction company's white-collar staff**

**Status** — Decided by the project owner on 15 December 2026; built locally the same day. It replaces, for [BC29](belgian-construction-plan.md#ticket-bc29) only, the wording kept by item 140 of [D-afb0994f-6af7-4eb8-9c6f-ca0cb7db2776](#d-afb0994f-6af7-4eb8-9c6f-ca0cb7db2776) (the helper named no committee for office staff).

**Decision and reason** — On **Settings → Joint committee** the helper now says that white-collar staff of a construction company are normally under joint committee 200, the auxiliary joint committee for white-collar workers, and that the social secretariat confirms it; **In force today** says the same when nothing, or none, is recorded for other staff. The saved sector agreements for construction white-collar staff are concluded in PC 200: since 1 January 2026 the pension agreement 192922/CO/200 (`pc200-cao-2025-03-13-construction-white-collar-pension`) for "PC 200 Bedienden die werkzaam zijn in de Ondernemingsactiviteit Bouw", reviewed in [lk-e8642c11](legal-knowledge/propositions/lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89.json) and, for its 2024 predecessor 186314/CO/200, [lk-54f4d192](legal-knowledge/propositions/lk-54f4d192-62c0-4e64-9e57-b16bf1cc398d.json) (both research-reviewed). The royal decree of 4 November 1974, art. 1 (`pc200-royal-decree-1974`), covers employees who mainly do intellectual work and fall under no committee of their own and does not name construction, and FOD WASO (`fps-employment-competent-joint-committee`, not law) says the employer's main activity decides the committee; so the helper says "normally", not "always".

**Conditions** — Advice only ([D-935cac80-74d5-4432-a859-66e6421db681](#d-935cac80-74d5-4432-a859-66e6421db681)): Flie records no committee for the company, stores nothing new and blocks nothing; the administrator still records what the social secretariat uses. Owner checklist item 107 stays partly answered: the agreements presuppose PC 200 for these staff, and the 2027 agreement 202739/CO/200 adds conditions for its own scope ([lk-25e0b00a](legal-knowledge/propositions/lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4.json), proposed). Not checked by a specialist.

**Alternatives considered** — Keeping the 6 December wording, which hid what the saved agreements show; stating PC 200 without "normally", which the 1974 decree and FOD WASO's main-activity rule do not support.

**Affected tickets** — BC29, BC35.

**Owning detail** — [ADR 0050 amendment](adr/0050-joint-committee-per-staff-group.md#amendment-naming-pc-200-for-a-construction-companys-white-collar-staff-15-december-2026)

## D-6b0ae46c-f56d-497e-996a-5f12097b712d

**The owner accepts ADR 0064 (BC42, Part A) and ADR 0069 (BC27's ground-works notes)**

**Status** — Accepted by the project owner on 16 December 2026, answering [owner checklist](owner-decisions.md) items 191 and 192 ("Both accepted").

**Decision and reason** — Item 191: the RVA's E21 leaflet, read beside the saved royal decrees of 30 July 2010, 14 November 2011 (as amended on 20 September 2012 and 3 February 2014), is enough to lift BC42's gate for Part A of [ADR 0064](adr/0064-economic-unemployment-pc124.md), a page that works out the notice dates in the browser and stores nothing. Part B (per-worker days, notices and the RVA reference) stays behind the gate: it still needs checklist item 178, the RVA application's fields and a decision on the personal data it would hold. Item 192: [ADR 0069](adr/0069-ground-works-gap-and-walloon-notice.md) is accepted, so the ready-to-start note "ground works planned, no plans recorded as received" may cite the Flemish KLIP decree art. 11, § 2, in force at least since 1 January 2016, with no penalty wording; and the hold [D-9adaa761-e128-4acb-9d71-4ce982a5802a](#d-9adaa761-e128-4acb-9d71-4ce982a5802a) placed on the Walloon 24-hour note is lifted, since its stated reason (a Dutch translation) did not hold: the saved copy is the authentic French text. Both stay advice: nothing blocks a plan, a shift or time recording.

**Alternatives considered** — Keeping BC42's gate closed until a social secretariat confirms the count and the RVA application's fields are known; keeping the Walloon note held. The owner chose to build the advice now and keep Part B gated.

**Affected tickets** — BC42, BC27, BC11.

**Owning detail** — ADR 0064 and ADR 0069.

## D-8decdb08-01de-49df-bb37-6c2b38d7e1bf

**The owner accepts the manual-or-not mark per engagement and BC42 Part B**

**Status** — Accepted by the project owner on 16 December 2026, answering the question after the BC42 Part A and BC27 delivery ("Accepted": the work delivered, item 178, BC42 Part B and B3's open points).

**Decision and reason** — Item 178: [ADR 0050's amendment](adr/0050-joint-committee-per-staff-group.md#proposed-amendment-manual-or-not-per-engagement-6-december-2026) is accepted. Each engagement records whether the worker is a manual worker (`manual`, `other`, `unknown` by default), set by administrators, in the person's data export, deleted with the engagement and on erasure, so that PC 124 notes show only for PC 124 manual workers. BC42 Part B of [ADR 0064](adr/0064-economic-unemployment-pc124.md) is accepted: the economic-unemployment day kind on the plan, the notice record with the RVA's communication number typed by the office, the per-worker counts and the RVA checklist with the INSZ for administrators only. The RVA application's fields are still not known; the checklist shows them as unknown or blank and Flie never claims a message was received. Invoices ([ADR 0068](adr/0068-invoices.md)): the owner keeps the yearly restart of the number series as built (no saved text requires or forbids it; recorded as unknown), leaves partial credits unbuilt and leaves Peppol or a PDF for business customers open until B4.

**Alternatives considered** — Keeping Part B gated until the RVA application's fields are known; building Part B without the manual mark, with every note worded "if this worker is a PC 124 manual worker". The owner chose to collect the mark and build Part B with the unknown fields left blank.

**Affected tickets** — BC29, BC42, B3.

**Owning detail** — ADR 0050 and ADR 0064; ADR 0068 for the invoice points.

## D-aef17912-3112-4b8d-9c03-be55fe4c44a2

**BC32: the obligation inventory and coverage matrix ship with the release**

**Status** — Accepted by the agent on 23 December 2026 under [D-5976a360-08f0-45f3-8a76-b0a6ea58eac6](#d-5976a360-08f0-45f3-8a76-b0a6ea58eac6).

**Decision and reason** — One versioned list in the browser's code says, per obligation, what the register records and what Flie covers. It holds no company data, so it needs no table, route or request. What the register does not record reads *unknown*. A repository check ties the rows to the engine's rules, the register, the tickets and the ADRs, so the list cannot silently fall behind. It is no statement of compliance.

**Alternatives considered** — A table each company edits; rows generated from the register's Markdown; keeping the rows inside the compliance engine.

**Affected tickets** — BC32; every later ticket that changes what Flie covers updates its row.

**Owning detail** — [ADR 0072](adr/0072-obligation-inventory.md).

## D-21c2fa5e-db65-4759-96ff-50634fa2eb80

**The owner accepts payments to counterparties recorded by hand, with the company's own retention, a CSV and early deletion**

**Status** — Accepted by the project owner on 23 December 2026 ("Build payment records"), answering [owner checklist](owner-decisions.md) item 177 and the three questions it left open.

**Decision and reason** — Administrators record payments to counterparties by hand, each keeping the withholding check that counted on its day. A payment to a sole trader is personal data, so the owner decided: the company sets how many years payments are kept, as its own setting; administrators can download one company's payments as CSV; administrators can delete one company's payments before the period ends, when a person asks for erasure. Nothing is blocked, and a recorded payment holds no amount withheld.

**Alternatives considered** — The years chosen for withholding checks; no export; keeping payments until their period ends whatever the request. Leaving payments out of Flie, which the agent recommended.

**Affected tickets** — BC3, BC34.

**Owning detail** — [ADR 0053, as built](adr/0053-advice-before-a-payment.md#as-built-23-december-2026).

## D-169a0cc3-e22b-4705-98c8-3a985cc4172e

**The company's own agent proposes, a person decides**

**Status** — Accepted by the project owner on 23 December 2026 ("Accept ADR 0071"), item 193 of the [owner's checklist](owner-decisions.md), with all three recommendations.

**Decision and reason** — Flie lowers the administrative burden of construction companies, and a company uses its own AI agent to fill it in. (a) An agent only proposes; an administrator records or rejects each item. (b) Worker papers (Limosa, A1) are in the first version as a separate permission, off by default. (c) A small local MCP program comes first; assistants that only connect to a web address wait for a later decision. The agent is not a member: it has its own expiring, revocable key and its own routes. Flie contains no AI model and calls none.

**Alternatives considered** — A member's session for the agent, which gives it all of that person's rights and names the person in the audit trail; draft states on every record, where one forgotten check counts a draft as real; company papers only; OAuth with a remote MCP server from the start.

**Conditions** — A pilot with a real company needs separate approval. Another kind of proposal needs an amendment to the ADR. No agent approves hours, signs, files, pays or marks a paper as seen.

**Affected tickets** — BC4 (the dossier).

**Owning detail** — [ADR 0071](adr/0071-company-agents.md).

## D-3b8a51d6-90f7-4c1e-a2d4-7be06c95f318

**An agent may connect by web address, with its key or by signing in**

**Status** — Accepted by the project owner on 23 December 2026 ("Accept ADR 0075", now numbered 0076), item 194 of the [owner's checklist](owner-decisions.md), with all three recommendations; extended the same day ("Also implement OAuth").

**Decision and reason** — A small company should not have to build and install a program. (a) Flie offers the agent's five tools at a web address, with the existing key. (b) Worker papers may be shared this way too, off by default and with a warning. (c) A temporary Cloudflare installation with invented data measured it and was deleted. (d) An administrator can also connect an assistant by signing in to Flie, which ChatGPT requires. An agent still only proposes.

**Alternatives considered** — The key only, with OAuth when a company asks for it (the original recommendation); company papers only at the web address; only the local program.

**Conditions** — Only administrators connect an assistant, and the connection stops with their role. Only known assistants' hosts are accepted. The OAuth library is kept up to date. A pilot with a real company needs separate approval.

**Affected tickets** — BC4 (the dossier).

**Owning detail** — [ADR 0076](adr/0076-remote-agent-connection.md).

## D-b4fd9533-628f-4c26-9410-2bdeb2d332c3

**BC34, first slice: a proposed withholding on a payment, not stored**

**Status** — Accepted by the agent on 23 December 2026 under [D-5976a360-08f0-45f3-8a76-b0a6ea58eac6](#d-5976a360-08f0-45f3-8a76-b0a6ea58eac6), within what the owner allowed in [D-bf59c872-9df9-4bde-b484-8a3a0a404375](#d-bf59c872-9df9-4bde-b484-8a3a0a404375).

**Decision and reason** — After a fresh check that reported an obligation, the browser proposes the RSZ, tax and RSVZ amounts from versioned rates with their source. The office confirms or changes them and downloads a list for the bank or accountant. An advance or a credit note gets no amount, because no text read covers it. Nothing is stored, so the open question on keeping payments (item 177) is untouched.

**Alternatives considered** — Waiting for that answer; splitting the recorded check into three outcomes; the 50% cap as a separate rule.

**Affected tickets** — BC34, BC3.

**Owning detail** — [ADR 0073](adr/0073-proposed-withholding.md).

## D-0cf2a34e-8154-45de-aa4c-571959003a1e

**BC30, first slice: a shipped list of the collective agreements behind Flie's figures**

**Status** — Accepted by the agent on 23 December 2026 under [D-5976a360-08f0-45f3-8a76-b0a6ea58eac6](#d-5976a360-08f0-45f3-8a76-b0a6ea58eac6), within what the owner accepted in [D-afb0994f-6af7-4eb8-9c6f-ca0cb7db2776](#d-afb0994f-6af7-4eb8-9c6f-ca0cb7db2776).

**Decision and reason** — Twenty PC 124 agreements ship as code, each read in a text saved in `legal-sources/`. The browser works out from when each binds (Act of 5 December 1968, arts. 25, 26, 31 and 32) and warns 90 days before one ends. A repository check looks every number and date up in the saved text, so an entry cannot rest on memory. Nothing is stored and nothing is blocked.

**Alternatives considered** — A table each company fills in; storing the "binds from" date; fetching agreements from FOD WASO.

**Affected tickets** — BC30, BC35, BC5.

**Owning detail** — [ADR 0074](adr/0074-collective-agreement-sources.md).

## D-4a08e122-f78b-4614-8c07-c063a3cdf607

**The owner accepts the Flemish dust rules as BC39's first regional rule**

**Status** — Accepted by the project owner on 23 December 2026, choosing "Yes, office and supervisors" to the question "Show the Flemish dust rules on Flemish sites, as the first rule for BC39?".

**Decision and reason** — A site recorded in Flanders shows a short card with the dust measures and speed limits of VLAREM II, chapter 6.12, to administrators and supervisors, marked as not validated by a specialist. Nothing is recorded or blocked. The text and its dates are saved, it needs no new data, and supervisors apply it on site. It meets the conditions of [D-9adaa761-e128-4acb-9d71-4ce982a5802a](#d-9adaa761-e128-4acb-9d71-4ce982a5802a).

**Alternatives considered** — Showing it to administrators only; no regional rule for now.

**Affected tickets** — BC39.

**Owning detail** — [ADR 0075](adr/0075-flemish-dust-rules.md).

## D-9fc9849c-d9fa-4585-934b-ae6dfa26d495

**The owner accepts recording wage category and daily travel per worker for the payroll export**

**Status** — Decided by the project owner on 23 December 2026, on a decision card with three options. Settles the recording asked for in item 37.

**Decision and reason** — Administrators record each manual worker's wage category and daily travel: the role and the day's total kilometres, never a location. Both are personal data, go into the payroll export, and are part of a person's data export and erasure. A payroll office asks for these facts, and Flie had neither.

**Alternatives considered** — Only the wage category; neither.

**Affected tickets** — BC35, BC5.

**Owning detail** — [ADR 0077](adr/0077-wage-categories.md) for the wage category, and its amendment for daily travel.

## D-64ee91a8-7d57-4d91-80e5-b8815ac028c8

**BC40, first slice: a checklist per project of the certificates others issue**

**Status** — Accepted by the agent on 23 December 2026 under [D-5976a360-08f0-45f3-8a76-b0a6ea58eac6](#d-5976a360-08f0-45f3-8a76-b0a6ea58eac6).

**Decision and reason** — Administrators record per project which certificates and warranties are present, by reference, and which do not apply. Everything else shows as "not recorded", because Flie does not know which ones a project needs.

**Alternatives considered** — Reusing the subcontractor dossier; a required list per region.

**Affected tickets** — BC40.

**Owning detail** — [ADR 0079](adr/0079-project-certificates.md).

## D-6d79312d-1fae-4e12-889b-41d46bdd405a

**Received invoices by their main facts**

**Status** — Accepted by the agent on 23 December 2026 under [D-5976a360-08f0-45f3-8a76-b0a6ea58eac6](#d-5976a360-08f0-45f3-8a76-b0a6ea58eac6), as step 2 of [D-3a9722da-0993-46f9-ab21-ba75ac04c46b](#d-3a9722da-0993-46f9-ab21-ba75ac04c46b).

**Decision and reason** — The browser reads a supplier's structured invoice file; Flie stores its main facts once, without a project until a person links one, and starts the payment step from it. The file is not kept, so Flie does not become the company's archive.

**Alternatives considered** — Keeping the file; waiting for an access point; proposing a project.

**Affected tickets** — BC38, BC34, B4.

**Owning detail** — [ADR 0080](adr/0080-supplier-invoices.md).

## D-1a4c691f-d643-44a0-923e-12dcfaebefcb

**Asking RSZ's withholding service from the check form**

**Status** — Accepted by the agent on 23 December 2026 under [D-5976a360-08f0-45f3-8a76-b0a6ea58eac6](#d-5976a360-08f0-45f3-8a76-b0a6ea58eac6); the owner asked for the adapter the same day.

**Decision and reason** — One company per press, nothing stored until the administrator saves the check, no answer never read as no obligation, and simulation answers never recorded. Off unless a company configures its own access. This saves retyping RSZ's answer without Flie vouching for it.

**Alternatives considered** — Recording the check without a person; asking for every company on a schedule.

**Affected tickets** — BC34, BC3.

**Owning detail** — [ADR 0081](adr/0081-billretainment-consultation.md).

## D-f50c52e5-77e5-4261-84ed-246620e9dab1

**Public works contracts: claims, payment and acceptance periods**

**Status** — Accepted by the agent on 23 December 2026 under [D-5976a360-08f0-45f3-8a76-b0a6ea58eac6](#d-5976a360-08f0-45f3-8a76-b0a6ea58eac6); the owner accepted the ticket on 5 December 2026.

**Decision and reason** — The server keeps the facts and the browser works out every period, so a corrected day corrects its deadlines. Administrators only in this slice. Days are calendar days and never moved, no interest is computed, and a passed deadline refuses nothing.

**Owning detail** — [ADR 0082](adr/0082-public-works-contracts.md).

## D-580fa086-7e79-4a8b-8605-c76217410ea0

**The detailed statement behind a public claim**

**Status** — Accepted by the agent on 23 December 2026 under [D-5976a360-08f0-45f3-8a76-b0a6ea58eac6](#d-5976a360-08f0-45f3-8a76-b0a6ea58eac6); the owner accepted the ticket on 5 December 2026.

**Decision and reason** — A claim keeps its own copy of the lines, so a statement handed over does not change with the quotation. The browser adds the earlier claims and shows what passes the listed quantity without refusing it, because art. 95, § 1 provides for it. Saving sets the claim's amount. The contract's reference goes into the e-invoice file.

**Owning detail** — [ADR 0094](adr/0094-claim-detailed-statement.md).

## D-2bbd86f5-66fd-4be8-a2a2-49d5a20fc1f1

**Contractor recognition and the chain on a public works contract**

**Status** — Accepted by the agent on 23 December 2026 under [D-5976a360-08f0-45f3-8a76-b0a6ea58eac6](#d-5976a360-08f0-45f3-8a76-b0a6ea58eac6); the owner accepted the ticket on 6 December 2026.

**Decision and reason** — The office types its recognitions and the contract's category; the browser compares. No class is judged for a subcontractor, because the category of its share is not known, and the printed list leaves contacts and representatives blank so that no new personal data is stored.

**Owning detail** — [ADR 0083](adr/0083-contractor-recognition.md).

## D-faa90762-5e83-4ffb-aeb1-3179daf410d7

**References to the company's prevention documents**

**Status** — Accepted by the agent on 23 December 2026 under [D-5976a360-08f0-45f3-8a76-b0a6ea58eac6](#d-5976a360-08f0-45f3-8a76-b0a6ea58eac6); the owner accepted the ticket on 5 December 2026.

**Decision and reason** — A reference and days per plan and for the external service, no copy and no person, because the plans can hold health and incident details. The page says "not recorded", never "missing".

**Owning detail** — [ADR 0084](adr/0084-prevention-documents.md).

## D-82809b75-fcc1-4fc0-82e4-bd8472cd7e3b

**A handover dossier assembled per project**

**Status** — Accepted by the agent on 23 December 2026 under [D-5976a360-08f0-45f3-8a76-b0a6ea58eac6](#d-5976a360-08f0-45f3-8a76-b0a6ea58eac6); the owner accepted the ticket on 5 December 2026.

**Decision and reason** — The browser assembles the dossier from lists it may already read and compares it with an earlier file on the device, so Flie keeps no second record. What is not recorded is named, and the page never says a dossier is complete.

**Owning detail** — [ADR 0085](adr/0085-handover-dossier.md).

## D-8ce4f230-cb85-48c2-984a-689a435e2d48

**A structured invoice file the company sends itself**

**Status** — Accepted by the agent on 23 December 2026 under [D-5976a360-08f0-45f3-8a76-b0a6ea58eac6](#d-5976a360-08f0-45f3-8a76-b0a6ea58eac6).

**Decision and reason** — The browser makes the Peppol BIS file of an issued invoice between Belgian businesses, and the company loads it into its own provider or tool. It is the first step of [D-3a9722da-0993-46f9-ab21-ba75ac04c46b](#d-3a9722da-0993-46f9-ab21-ba75ac04c46b). What the invoice does not hold is asked or listed, never guessed. The owner's questions for B4 stay open.

**Owning detail** — [ADR 0092](adr/0092-structured-invoice-file.md).

## D-4a2d0403-edbe-44a6-8e69-02d820db58e1

**Six open questions become company settings**

**Status** — Decided by the project owner on 23 December 2026, in answer to six questions put to them that day: "Make them all configuration settings so the administrator of the construction company can decide".

**Decision and reason** — Flie builds each of these as a setting under **Company choices**, and the company's administrator decides:

1. BC36 (item 36): record per posted worker that the Limosa receipt was seen.
2. BC35 (item 37): count a driver's kilometres towards the yearly 28,500 km.
3. BC37 (items 39 and 94): an accident and first-aid log with the facts for the insurer's declaration, and a register of equipment inspections.
4. BC39: which regional rules Flie shows.
5. BC27: the ready-to-start note that utility plans are not recorded as received ([ADR 0069](adr/0069-ground-works-gap-and-walloon-notice.md)).
6. BC44: a first-aid card on the worker's phone.

**How the agent reads it** — A new setting is off until the administrator switches it on, because the first three record facts about people. The utility-plans note is already shown and stays on by default. Switching a setting off stops new records and deletes nothing. For BC39, each further regional rule may be built with its own setting, without a separate yes; the conditions of [D-9adaa761-e128-4acb-9d71-4ce982a5802a](#d-9adaa761-e128-4acb-9d71-4ce982a5802a) still hold: one rule at a time, its text and effective date saved and recorded, advice only, marked as not validated.

**What it does not settle** — How long health data is kept and who may see it needs the safeguards of the Act of 30 July 2018, art. 9 (item 94), and a specialist's view before real use.

**Affected tickets** — BC27, BC35, BC36, BC37, BC39, BC44.


## D-75489898-6fb7-4381-b1e6-c61d8d14176a

**BC27: works near a transport pipeline or a gas pipe, and a choice for the note on utility plans**

**Status** — Accepted by the agent on 23 December 2026 under [D-5976a360-08f0-45f3-8a76-b0a6ea58eac6](#d-5976a360-08f0-45f3-8a76-b0a6ea58eac6), within what the owner accepted in [D-afb0994f-6af7-4eb8-9c6f-ca0cb7db2776](#d-afb0994f-6af7-4eb8-9c6f-ca0cb7db2776). The owner asked on 23 December 2026 that the note on utility plans become a setting of the company.

**Decision and reason** — The office records the days of the steps of the royal decree of 21 September 1988, and the ready-to-start check names the steps with no day. The decree is federal, so no regional rule is added. The gas steps are text only. The note on utility plans stays on by default, because it was already shown.

**Alternatives considered** — A checklist the crew ticks; a line on Today; counting with the company calendar; the note off by default.

**Affected tickets** — BC27, BC11.

**Owning detail** — [ADR 0090](adr/0090-works-near-pipelines.md).


## D-142e73de-2eef-47f0-aae7-ef2f5a078a4a

**BC24: private-customer contract checks, recorded per quotation**

**Status** — Accepted by the agent on 23 December 2026 under [D-5976a360-08f0-45f3-8a76-b0a6ea58eac6](#d-5976a360-08f0-45f3-8a76-b0a6ea58eac6), within what the owner accepted in [D-0359eb14-84ab-4728-8281-2b058bb3f0fe](#d-0359eb14-84ab-4728-8281-2b058bb3f0fe).

**Decision and reason** — The facts are kept per quotation rather than per project, because where a contract is signed, its deposit and its dates differ between a main job and later extras. The browser works out the advice from versioned rules, each with its article; the server applies none, and nothing is blocked. The customer copy prints the insurance mention and, where the withdrawal right applies, the Dutch official model; no French official text is saved, so none is printed.

**Alternatives considered** — Facts on the project; a translated withdrawal form; refusing to send a quotation with a gap.

**Affected tickets** — BC24, B1, BC17.

**Owning detail** — [ADR 0087](adr/0087-private-customer-contract-checks.md).


## D-8817b23b-4165-44f6-8c65-20a18984d850

**Risk assessments and toolbox talks per site, as references**

**Status** — Accepted by the agent on 23 December 2026 under [D-5976a360-08f0-45f3-8a76-b0a6ea58eac6](#d-5976a360-08f0-45f3-8a76-b0a6ea58eac6); the owner accepted the ticket on 5 December 2026.

**Decision and reason** — A subject, a day and a reference per line, no copy, no attendance list and no names. The Code asks for a risk analysis at company, group and individual level (art. I.2-6), so Flie does not say that a site needs its own.

**Owning detail** — [ADR 0089](adr/0089-site-safety-records.md).

## D-46942384-dd87-45e7-804f-86e925a2028e

**An inspection dossier per site and period**

**Status** — Accepted by the agent on 23 December 2026 under [D-5976a360-08f0-45f3-8a76-b0a6ea58eac6](#d-5976a360-08f0-45f3-8a76-b0a6ea58eac6); the owner accepted the ticket on 5 December 2026.

**Decision and reason** — The server returns only what the social or the well-being inspection's dossier holds and writes the audit event first, so no dossier is made unrecorded and nothing outside the scope reaches the browser. What is not recorded is listed first. Nothing is stored or sent.

**Owning detail** — [ADR 0110](adr/0110-inspection-dossier.md).

## D-b3c14420-5ab2-4d70-8cc5-0739087160c8

**A register of equipment inspections, as a company choice**

**Status** — Accepted by the agent on 23 December 2026 under [D-5976a360-08f0-45f3-8a76-b0a6ea58eac6](#d-5976a360-08f0-45f3-8a76-b0a6ea58eac6), after the owner decided that day that the administrator decides about this register in the settings.

**Decision and reason** — Off by default. Administrators record what was inspected, by which company, the result and where the report is kept. Flie works out no inspection period, because the articles that set them are not recorded, and blocks nothing.

**Owning detail** — [ADR 0111](adr/0111-equipment-inspections.md).

## D-d3a0c0fe-5f0b-4b8b-9c55-0c1f6e2b7a91

**A log of accidents and first aid, as a company choice**

**Status** — The owner decided on 23 December 2026 that the administrator decides about this log in the settings. The rest was accepted by the agent that day under [D-5976a360-08f0-45f3-8a76-b0a6ea58eac6](#d-5976a360-08f0-45f3-8a76-b0a6ea58eac6).

**Decision and reason** — Off by default, administrators only, each reading audited, because it is health data. It holds what an office can know for the insurer's declaration and no injury, care, incapacity, pay or witness's name. Lines are kept ten years unless the company chooses otherwise, and erasure deletes them. The ground for processing, the period and erasure against a pending claim are for a specialist.

**Owning detail** — [ADR 0112](adr/0112-accident-log.md).


## D-5afba837-6dcf-4cd2-a7db-bdd99e1ce606

**BC13, first slice: purchase requests, orders and deliveries**

**Status** — Accepted by the agent on 23 December 2026 under [D-5976a360-08f0-45f3-8a76-b0a6ea58eac6](#d-5976a360-08f0-45f3-8a76-b0a6ea58eac6).

**Decision and reason** — The site's supervisor asks, an administrator orders, and whoever works on the site records what arrived, offline and counted once. Only administrators are sent prices, so no screen has to hide them. Differences are worked out in the browser. Records are withdrawn with a reason, never edited, and finished ones follow the receipt retention period.

**Alternatives considered** — Letting supervisors order, which commits money and shows prices; sending the order from Flie; a separate retention period for delivery notes; waiting for received invoices before building anything.

**Affected tickets** — BC13, BC38, BC7.

**Owning detail** — [ADR 0086](adr/0086-purchases-and-deliveries.md).


## D-4ee3c467-462d-4681-9ef7-06ae1665eaee

**BC36 with BC4: the Flemish statement and documents, per direct contract**

**Status** — Accepted by the agent on 23 December 2026 under [D-5976a360-08f0-45f3-8a76-b0a6ea58eac6](#d-5976a360-08f0-45f3-8a76-b0a6ea58eac6), within what the owner accepted in [D-afb0994f-6af7-4eb8-9c6f-ca0cb7db2776](#d-afb0994f-6af7-4eb8-9c6f-ca0cb7db2776).

**Decision and reason** — Four optional days per direct contract show that the company asked for and received what Flemish art. 12/4 names, without keeping a document about a person. A letter in three languages saves writing the request. Whether a contract needs the documents is left to the office, because working it out is a regional rule that needs an ADR the owner accepts.

**Alternatives considered** — Storing the documents; a record per worker; deriving "chain check advised" now.

**Affected tickets** — BC36, BC4.

**Owning detail** — [ADR 0031 amendment](adr/0031-subcontractor-dossier.md#amendment-23-december-2026-the-flemish-statement-and-documents-per-direct-contract).


## D-e7df486c-0a62-4385-8f93-bda674c0c838

**BC17: a renovation premium sheet per invoice**

**Status** — Accepted by the agent on 23 December 2026 under [D-5976a360-08f0-45f3-8a76-b0a6ea58eac6](#d-5976a360-08f0-45f3-8a76-b0a6ea58eac6), within what the owner accepted in [D-afb0994f-6af7-4eb8-9c6f-ca0cb7db2776](#d-afb0994f-6af7-4eb8-9c6f-ca0cb7db2776).

**Decision and reason** — The office marks invoice lines with a premium category; the browser shows what the region of the site asks and what is missing, from versioned rules. Flanders follows two rule versions by application date, Brussels its invoice details and annex codes, and Wallonia stays not supported. An issued sheet is stored as printed text, so a later rule never changes it. Flie ticks, signs, applies for and computes nothing.

**Alternatives considered** — Filling in the official PDF; storing only facts and a rules version; facts on the project.

**Affected tickets** — BC17, B3, BC2, BC8, BC24.

**Owning detail** — [ADR 0088](adr/0088-renovation-premium-sheet.md).
