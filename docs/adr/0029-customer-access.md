# ADR 0029 — Customer access to their own projects

Status: accepted by the project owner on 3 December 2026 as the design of ticket [BC18](../belgian-construction-plan.md#ticket-bc18). The first two delivery slices work locally with synthetic data (3 December 2026); photos and approvals are planned. See [what the first slice does](#first-slice-3-december-2026) and [the second](#second-slice-the-read-only-link-3-december-2026). Register entries: [D-3f38b2f3-e90a-46f2-a66e-fb73019d4fbe](../decisions-details.md#d-3f38b2f3-e90a-46f2-a66e-fb73019d4fbe), risk [K-2a62bbd6-1245-4272-ad1e-4dd706e4092e](../risks-details.md#k-2a62bbd6-1245-4272-ad1e-4dd706e4092e) and open question [Q-23f01140-0b5c-4d64-a89f-2533f2a81ee1](../open-questions-details.md#q-23f01140-0b5c-4d64-a89f-2533f2a81ee1).

## Context

A customer's most common question to a small construction company is "when are you coming?". A homeowner has to be at home, clear a room or move a car, and often learns of a moved date last. A property manager or a main contractor wants to follow a project without phoning. Later in a project the customer approves extra works and signs off the handover, and those approvals matter in a dispute.

BC18 first planned a private link per project, without an account. A link is easy to forward, and an approval made through it says only that someone had the link. Flie already signs people in through any OIDC provider the company configures, including a one-time code by email through a standards-based provider ([ADR 0004](0004-provider-neutral-sign-in.md), [ADR 0014](0014-several-sign-in-providers.md), [ADR 0016 amendment](0016-public-demo-mode.md#amendment-email-code-sign-in-for-the-demo-accepted-2-december-2026)), so a customer without a Google or Microsoft account can still sign in. The project owner chose customer accounts by invitation, and kept a read-only link for small jobs.

## Decision

- **Two ways in, chosen by the office.** For each project, an administrator may invite a customer to an **account**, or share a **read-only link**, or both. Accounts are the normal way. The link is for small jobs where asking a customer to sign in is out of proportion.
- **A customer is not a member.** Customers are a separate kind of principal with their own records: the customer (display name, email address, state), the sign-in identity bound to them, and the projects they may see with the dates of that access. They have no role in the members' role model, appear in no member list and cannot be planned, assigned or given time records. This is not multi-tenancy: one company, and outside people with narrow access to that company's projects ([ADR 0002](0002-single-company-installation.md)).
- **Invitation and sign-in.** The administrator enters the customer's name and email address and gets an invitation link, which the office sends itself, as for members; Flie sends no email. The link works as a member invitation does: a 256-bit token in the URL fragment, only its hash stored, one use, expiry after 7 days. The customer accepts with any provider the installation offers, and Flie binds the provider's issuer and subject. The email address is contact data for the office; it is never used to sign in or to match an identity, because a provider that does not verify addresses would let someone else claim it. Flie sends no codes; a code by email comes from the OIDC provider.
- **Separate sessions and endpoints.** A customer session is marked as a customer session. Every staff endpoint refuses it before any other check, and customer endpoints under their own path refuse member sessions. Customer endpoints take the customer from the session and the project from the URL, and answer "not found" for a project the customer may not see. Staff who want to see what a customer sees get a preview built in the frontend from data they may already read.
- **What a customer sees.** Only their projects, and for each: the **visits** the office confirmed, the photos the office selected, and later the documents the office shared, the extra works to approve ([BC10](../belgian-construction-plan.md#ticket-bc10)) and the handover sign-off ([BC9](../belgian-construction-plan.md#ticket-bc9), [BC19](../belgian-construction-plan.md#ticket-bc19)). Never worker names, phone numbers, shift times, hours, costs, margins, internal notes, other projects or anyone's location.
- **Visits, separate from the plan.** A visit is a record the office makes on a project's site: a date, a window (morning, afternoon or the whole day), a state (planned, confirmed, moved, done or cancelled) and a "what to prepare" note. It is not derived from published shifts ([ADR 0011](0011-shift-planning.md)), so internal reshuffles do not reach the customer. The office's screen may suggest visits from the published plan; that suggestion is computed in the frontend. Moving a visit keeps its history, and the customer sees "moved from Tuesday morning to Thursday morning". Visits are versioned and changed with a mutation ID, like work orders.
- **"I can't be there".** An account holder may flag a visit with a short note. The flag is recorded with the customer and time and shown to the office, which decides; the visit never changes by itself. A repeated mutation ID returns the same result.
- **The read-only link.** One link per project and purpose, created by an administrator, with an expiry the administrator sets (at most 90 days) and revocable at any time. Its 256-bit token is in the URL fragment and only its hash is stored. It shows the confirmed visits and the selected photos, nothing else: no street address, no documents and no approvals, flags or other actions, which need an account. Each opening is counted, and a revoked or expired link shows only that it no longer works.
- **Approvals bind to what was shown.** When accounts approve extra works or sign off a handover, the approval stores the customer, the time and a digest of the summary shown, as customer signatures do ([ADR 0027](0027-customer-signatures.md)).
- **Ending access.** Access to a project ends on the date the office sets or when the project is archived. A customer with no project access left is deactivated and their sessions revoked in the same batch. Their account record, sign-in identity and email address are deleted by the nightly retention run after a period the company sets; approvals stay with the project's records under the name they were given with. A customer's data is included in personal data export and erasure.
- **Rate limits.** Customer endpoints and link openings get their own limits ([ADR 0015](0015-rate-limits.md)).
- **Customer screens.** The customer app has its own small shell (Visits, Photos and later Approvals) rather than the staff shell's role menus.

## Delivery slices

1. Customer records, invitations, accounts and sessions; visits and "I can't be there". Needs only I1 and F1.
2. The read-only link.
3. Selected progress photos (F2).
4. Extra works to approve (BC10), shared documents and handover sign-off (BC9, BC19).

## Consequences

The main risk is authorisation: a new kind of principal next to members means every staff endpoint must refuse it. A test that enumerates every staff route and calls it with a customer session, plus tests with other customers' projects, archived projects, revoked and expired links and replayed mutations, guards this boundary ([K-2a62bbd6-1245-4272-ad1e-4dd706e4092e](../risks-details.md#k-2a62bbd6-1245-4272-ad1e-4dd706e4092e)). Customer email addresses and names are new personal data and must enter the [privacy inventory](../privacy-inventory.md) when implemented. Flie itself adds no paid service; whether a company's sign-in provider can send email codes to customers within its free tier is open ([Q-23f01140-0b5c-4d64-a89f-2533f2a81ee1](../open-questions-details.md#q-23f01140-0b5c-4d64-a89f-2533f2a81ee1)). Notifications to customers when a visit moves are not in this design; the office tells the customer itself.

## Alternatives considered

- **A link only** (the first BC18 plan): no sign-in, but a forwarded link exposes the project and an approval through it proves nothing about who gave it. Kept, read-only, for small jobs.
- **A customer role among members:** reuses the role model, but every existing endpoint would need a new "deny customer" rule, and one forgotten rule leaks staff data.
- **Signing in by email address:** simpler to describe, but binding access to an unverified email claim allows takeover; identity stays the provider's issuer and subject.
- **Showing the published plan to customers:** exposes worker names and times and every reshuffle.

## First slice (3 December 2026)

Implemented locally with synthetic data: customer records, invitations, sign-in, customer sessions and dated project access (migration 0036); visits and "I can't be there" (migration 0037); the administrator's **Customers** page, a **Customer visits** section on the site page, the invitation page and the separate customer area. Choices made while building it:

- **Visit states.** A visit is planned, confirmed, done or cancelled. "Moved" is not a state: a move keeps the state and records the date and window before it, which the customer sees as "moved from …".
- **Supervisors** read the visits at the sites they supervise today, not every visit of the project; they change nothing.
- **Flags.** A customer has at most one open flag per visit. Once the office resolves it, the customer may flag that visit again.
- **Kept apart.** A customer invitation is refused for an identity that belongs to a member, and a member invitation for one that belongs to a customer. Customer invitations are refused on demo installations, as member invitations are.
- **Rate limits.** Every request from a signed-in customer counts against the change limit under the customer's key. A refusal is logged but not shown to administrators yet.
- **Retention.** Expired and revoked customer sessions and spent customer invitations are deleted nightly. Archived projects with customer access, and archived sites with visits, are kept until their own retention is decided.

Not yet done in this slice: deactivating a customer when no access is left, deleting customer records and visits after a period, and including customers in personal data export and erasure (see [Amendment: ending access, export and erasure](#amendment-ending-access-export-and-erasure)); the read-only link (now done; see the [second slice](#second-slice-the-read-only-link-3-december-2026)); photos (slice 3) and approvals (slice 4).

## Second slice: the read-only link (3 December 2026)

Implemented locally with synthetic data (migration 0038, `project_links`). In the **Customer visits** section of a site's page, an administrator lists a project's links (the office's own note, state, expiry, how often and when last opened), makes one with a note and an expiry, and revokes one after confirming. The link's URL, `/customer/link#token=…`, is shown once with a copy button and the warning that anyone who has it sees the visit dates. Anyone who opens it sees the company's name, the project's label and the visits as a customer's own page shows them, with no action. Choices made while building it:

- **Same visits, no flags.** The link reuses the selection a customer with an account gets (confirmed, done and cancelled visits from 30 days ago, by date and window) and leaves out flags. It shows no street address, worker, time, hour or cost, and no photos until slice 3.
- **Expiry.** A local date in the company's time zone, from today through today + 90 days, defaulting to 30 days ahead in the app. The link works through that date. There is no limit on the number of links per project: the office's note says which is which.
- **Token.** 256 random bits, base64url, returned only in the answer that makes the link; only its SHA-256 hash is stored and no log line or audit event holds it. A repeated request with the same client id returns the link with no token, so the token is never shown twice. The app reads the token from the fragment, removes it from the address bar and posts it to `POST /project-link/view`.
- **One answer for every unusable link.** An unknown, revoked or expired token and an archived project all answer 404 `link-unusable`, and the page says the link no longer works. Each successful opening increments the count and sets the time of the last opening; failed ones are not counted.
- **Administrators only.** Supervisors and employees are refused (403) on the three staff routes. Making a link is refused on demo installations, as customer invitations are.
- **Rate limit.** Opening a link counts against the sign-in limit per client address ([ADR 0015](0015-rate-limits.md)), so guessing tokens costs as much as guessing sign-ins. Its route id does not start with `customer.`, so no session of either kind is resolved for it.
- **Audit.** Making and revoking a link write `project-link.created` and `project-link.revoked` with the project id; openings are counted on the link, not audited. Those events go with the audit sweep once the link is deleted.
- **Retention.** The nightly run deletes links 30 days after they were revoked or expired, as invitations, and the links of a project archived more than 30 days ago. An archived project is deleted by the ended-records sweep only once its links are gone, so the night never fails on them.
- **The page.** `/customer/link` sits in the lazily loaded customer routes, outside the customer sign-in guard, and its words are in the page catalogues, so the first download does not grow.

## Amendment: ending access, export and erasure

Status: in progress, to be proposed for the owner's acceptance. This section will record how customers are deactivated when access ends, exported, erased and removed by record retention, and what happens to visits and their notes.
