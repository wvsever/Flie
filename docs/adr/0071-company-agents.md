# ADR 0071 — The company's own agent proposes, a person decides

Status: accepted by the project owner on 23 December 2026, with all three recommendations under [What the owner decides](#what-the-owner-decides); item 193 of the [owner's checklist](../owner-decisions.md). Register entry: [D-169a0cc3-e22b-4705-98c8-3a985cc4172e](../decisions-details.md#d-169a0cc3-e22b-4705-98c8-3a985cc4172e). Step 1 of the [delivery](#delivery-and-acceptance) is built locally with synthetic data ([notes](#implementation-notes-step-1-23-december-2026)), and so are step 2 ([notes](#implementation-notes-step-2-23-december-2026)) and step 3 ([notes](#implementation-notes-step-3-23-december-2026)); step 4, the pilot, needs its own approval. Nothing here is legal advice.

## Context

On 23 December 2026 the owner described the direction: Flie lowers the administrative burden of construction companies, and a company uses its own AI agent to fill in Flie. The agent, its provider and its cost are the company's. Flie contains no AI model and calls none.

A company's agent already helps to install Flie ([company deployment](../company-deployment.md)). It has no supported way to use it:

- The API accepts only a member's session cookie ([ADR 0004](0004-provider-neutral-sign-in.md)). An agent would have to borrow a person's session, with all of that person's rights, and the audit trail would name the person.
- The roles are employee, supervisor and administrator. Subcontractor papers need an administrator, who can also change members, settings and invoices.
- What the API accepts is recorded at once. There is no general step between "prepared" and "recorded".

An agent reads e-mails and documents written by others. Such a text can contain instructions meant to mislead it, and an agent also makes ordinary mistakes. The design must hold when the agent is wrong or has been misled, without relying on the agent to notice.

The first job is subcontractor papers ([ADR 0031](0031-subcontractor-dossier.md)): the office copies references and dates from certificates into the dossier. The fields are few, a mistake is visible beside the paper, and no rule blocks anyone because of them.

## Options

**How the agent signs in**

| | A. A member's session | B. An agent key | C. OAuth with a remote MCP server |
|---|---|---|---|
| Rights | All of the member's | Only what the key allows | Only what the grant allows |
| Audit trail | Names the member | Names the agent | Names the agent |
| Works with | A browser the agent controls | Agents that can run a local program or send a header | Hosted assistants too |
| Hosts | Both | Cloudflare and the [Node.js host](0022-node-host.md) | Needs an authorization server; Cloudflare's library needs Workers KV, a new binding |
| New security surface | None, but the widest rights | One hashed secret, handled as sessions and invitations are | Client registration, consent, token issue and refresh |

**Where the agent's work waits**

| | D. A draft state on each record | E. One list of proposals |
|---|---|---|
| Change | Every table, query, export and rule must learn to skip drafts | One new table; existing records are untouched |
| If something is forgotten | An unchecked record is counted as real | Nothing: a proposal is not a record |

Recommended: **B first, C later under its own decision, and E.**

## Decision

### The agent's identity

- **An agent is not a member.** It has its own record: a name, what it may do, who made it, when its key ends and when it was last used. It has no role, cannot sign in to the app, and never counts as an administrator.
- **Off by default.** An administrator makes an agent under **Settings → Agents**. At most five are active. Without one, every agent route answers 401.
- **The key** is a 256-bit random token with a recognisable prefix, shown once. D1 keeps only its SHA-256 hash. It lasts 90 days unless the administrator chooses another period, up to 365. A new key replaces the old one at once; revoking takes effect on the next request.
- **Separate routes.** The key goes in the `Authorization` header and works only on `/api/v1/agent/…`. Staff and customer routes ignore it, and agent routes ignore every cookie, as staff and customer sessions are already kept apart ([ADR 0029](0029-customer-access.md)). There is no cross-origin access.
- **Limits.** 60 requests a minute per agent, reads included, using the port of [ADR 0015](0015-rate-limits.md), and at most 200 proposals waiting per agent.

### What an agent may do

Each permission is given separately; none is on by default.

| Permission | The agent reads | The agent proposes |
|---|---|---|
| Company papers | Subcontractors' ids and names; their current insurance and other documents: kind, name, reference and dates | A document for a subcontractor |
| Worker papers | Ids and names of workers currently engaged or starting within 30 days, and their employer; their current documents, with the same fields and an A1's country | A document for a worker |

- **Company papers alone** needs no worker data. Subcontractors' names can still be personal data, for example of a sole trader.
- The agent never gets national numbers, contact data, notes, hours, prices, posting statuses, photos or audit events.
- An agent sees and can withdraw its own proposals, and sees whether each was accepted or rejected.

**An agent never** approves or records hours, attendance or breaks; signs; sends an invoice, quotation or message; makes or confirms a government filing; makes a payment; changes members, settings, company choices or agents; exports or erases data; marks a paper as seen; or decides what the law requires. There is no route for these, whatever the permission. Another kind of proposal needs an amendment to this ADR.

### Proposals

- **A proposal is not a record.** It waits in its own table. The dossier, the ready-to-start check, reminders, counts and exports of dossier records do not read it.
- **Its content** is the fields of a new dossier document, whose it is, and a short plain text saying where the agent found it (up to 160 characters, for example "mail of 12 December, attachment 2"). Flie shows that text as the agent's words and never as a link. It takes no file, so *no copies of documents* in ADR 0031 stands.
- **The server checks it on arrival** with the same rules as a document typed by a person. The agent chooses the id, so a repeated request is recorded once; the same id with other content is `409 mutation-reused`. Dates and references that cannot be read are left out: the agent is told to say so, never to guess.
- **It cannot say that a person saw the paper.** `checkedOn` and `checkedBy` are refused.

### The person's decision

- **To review**, a page for administrators under **More**, with a count on the Overview, lists what waits. Each proposal shows the agent, the source, the proposed values, the subject's current documents of that kind and whether one looks the same.
- The administrator opens the paper where the company keeps it, corrects the fields if needed, and **records** or **rejects** it, one at a time. There is no *accept all*. Ticking that the original was seen stays a separate act, empty at first.
- **Recording** runs the existing "add a document" operation as that administrator, with all its checks run again, and marks the proposal in the same D1 batch. A proposal is recorded once, even if two administrators press at the same time.
- **The audit trail** names the agent for the proposal and the administrator for the record, with the names of the fields the administrator changed and never their values. `audit_events` gets an agent column beside the member column.

### How the agent connects

- **The API contract** in `contracts/openapi.yaml` describes the agent routes.
- **A small MCP program** in this repository offers the same operations as tools: list subjects, list papers, propose, list my proposals, withdraw. It runs beside the company's agent over standard input and output, takes the key from its environment and holds no rules of its own. This follows the MCP specification of 28 July 2026, which asks such programs to take credentials from the environment instead of using its OAuth flow ([authorization](https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization)).
- **A limit of this first step:** an assistant that can only connect to a web address cannot use it. That needs option C: the same specification defines OAuth for HTTP. If companies ask for it, a later ADR compares audited libraries, among them Cloudflare's MIT-licensed [workers-oauth-provider](https://github.com/cloudflare/workers-oauth-provider). Flie writes no OAuth server of its own. *Update, 23 December 2026:* several assistants also accept a fixed key at a web address, so OAuth is not needed for all of them; [ADR 0076](0076-remote-agent-connection.md) adds that route, and signing in with OAuth.

### Personal data

- What an agent reads goes to the AI provider the company chose. **Settings → Agents** says so before a key is made, names the fields each permission shares, and asks for confirmation. The [deployment guide](../company-deployment.md) already asks for a written contract with an agent service that gets production data; the company decides with its adviser what else it needs.
- Whether and how the AI Act applies to this use is not analysed ([REG-e969177c-6815-4727-8dd5-6e1d6b6f2274](../regulations-details.md#reg-e969177c-6815-4727-8dd5-6e1d6b6f2274)).
- **Retention.** A proposal's fields and source text are deleted when it is decided or withdrawn, or after 30 days without a decision. The id, agent, kind, outcome and dates stay as long as audit events do.
- A worker's waiting proposals are in their data export and are deleted when the worker is erased. The [personal data inventory](../privacy-inventory.md) lists both tables.
- The hosted demo makes no keys. It may show invented proposals.

## Threats and answers

| Threat | Answer | What remains |
|---|---|---|
| A document tells the agent to act against the company | It can only propose; a person records | A false proposal that a tired person accepts |
| A misled agent sends what it read elsewhere | Few fields, separate permissions, worker data off by default | Flie cannot control the agent's other tools |
| A key leaks | Hash only, expiry, revocation, last use shown, narrow rights | Its reads until it is revoked |
| An agent floods the list | Request limit and 200 waiting proposals | Time spent rejecting or revoking |
| People stop checking | One at a time, current papers beside it, *seen* never pre-ticked | Habit; the pilot measures it |
| Text from an agent attacks the page | Shown as plain text, never as HTML or a link | None known |

## Consequences

- One migration: agents, proposals and the audit column. New are a review page, a settings page, the agent routes and the MCP program with one dependency, an MCP library whose licence is checked first.
- The first download has almost no room left under its 300 kB limit. Both pages load lazily; the menu entry must fit or something else must shrink.
- ADR 0031 gets an amendment: an administrator still records every document, but the values may come from an agent's proposal.
- Other jobs, such as expense receipts, purchase invoices, permits and quotations, can use the same list later, each with its own permission and amendment. None is promised here.
- Companies without an agent notice nothing. No page needs one.

## Delivery and acceptance

1. **Identity and routes.** Tests: a missing, expired, revoked or replaced key gets 401; a key is refused on every staff and customer route, and a session on every agent route, checked over the whole route list so that a new route is covered; each permission shows only its listed fields; limits hold.
2. **Proposals and review.** Tests: a waiting proposal changes nothing on the dossier, ready-to-start check or Overview counts except its own; a replay is recorded once; two administrators record once; supervisors, workers and customers are refused; erasure, export and expiry; HTML in a source text stays text; the three languages and the accessibility gate.
3. **The MCP program and a guide** for the company's agent. A synthetic set of invented certificates includes unreadable dates, a name matching two workers, and a paper with hidden instructions. The company's agent varies, so this set shows how to try one and proves nothing about others.
4. **A pilot** with a real company, only after separate approval. It measures minutes per paper with and without the agent, the share of proposals corrected or rejected, and wrong records found afterwards. If it does not save time, the second job is not built.

## What the owner decides

1. **The principle:** an agent only proposes, and a person records each item. *Recommended: yes.*
2. **Worker papers in the first version,** as a separate permission that is off by default. *Recommended: yes; the alternative is company papers only, which shares less personal data but leaves out Limosa and A1.*
3. **Local MCP program first,** with web-only assistants waiting for a later decision. *Recommended: yes; the alternative is OAuth from the start, which reaches more assistants but is a larger security change.*

## Implementation notes: step 1 (23 December 2026)

Built: the agent's record and key, the separate routes, the limits and **Settings → Agents**. An agent can read and nothing else; the page says so. Where the build adds detail to the decision:

- **Migration 0102** adds `agents`. An agent needs at least one permission, and the server refuses to make one unless the administrator confirmed what is shared. An agent whose key ended still counts towards the five until it is revoked.
- **Two agent routes**, both reads: `GET /agent/self` (what this key may do, until when) and `GET /agent/papers` (the subjects and their current papers, field by field, with the company's date).
- **Permissions do not change.** To give an agent other permissions, revoke it and make another.
- **The third rate limit** has its own binding, `AGENT_RATE_LIMIT`. An installation without it counts in memory. A refusal is logged and does not appear in the administrators' alert, which lists members.
- **Last use** is written at most once an hour, so reading costs few database writes. Reads are not in the audit trail; making an agent, replacing its key and revoking it are.
- **The agent column in `audit_events`** comes with proposals, since an agent records nothing yet.
- **A key outlives the administrator who made it.** Deactivating that member does not end the agent, because the agent belongs to the company. The page shows who made each agent; revoke it or give it a new key when a person who could have copied the key leaves.

## Implementation notes: step 2 (23 December 2026)

Built: proposals, **To review** under **More**, and the Overview's line. An agent can now propose a paper and withdraw it; it still changes nothing in the dossier. Where the build adds detail to the decision:

- **Migration 0103** adds `agent_proposals` and `audit_events.actor_agent_id`.
- **Three agent routes:** `GET` and `POST /agent/proposals`, and `POST /agent/proposals/:id/withdraw`. A test holds the whole list of agent routes, so a new one is a deliberate change.
- **An unreadable first day** may be left out, although a document needs one: the page says the agent could not read it, and the administrator must fill it in before recording.
- **Any field that is not part of a proposal is refused,** `checkedOn`, `checkedBy` and `note` included. So are invisible and direction-changing characters, which could make a reference read as something else.
- **Whose paper it is cannot be changed** while recording. If the agent chose the wrong company or worker, reject the proposal. For a worker, the page names the employer, to tell two people with the same name apart.
- **"Looks the same"** means the same kind, name and last day, and the same reference unless one has none. It is a hint and blocks nothing.
- **The recorded document gets its own id** from the server, never the one the agent chose.
- **A repeated request about a decided proposal** can be compared only by its kind, since its contents are gone.
- **Revoking an agent deletes what it proposed and still waits.** Giving it a new key does not.
- **The agent learns only the outcome,** not who decided or what was recorded instead.
- **The page lists the 50 oldest** and says how many wait. Rows of decided proposals go after the company's audit period; without one they stay.
- **The menu entry** is always there for administrators, also without an agent. The demo company holds no proposals.

## Implementation notes: step 3 (23 December 2026)

Built: the connector (`backend/src/node/agent-connector/`), the [guide](../agent-connector.md) and five [invented papers](../agent-test-papers/). No migration and no new route. Where the build adds detail to the decision:

- **The library** is `@modelcontextprotocol/server` 2.6.0, the MCP project's own TypeScript SDK: Apache-2.0, with `zod` (MIT) and `@opentelemetry/api` (Apache-2.0) beneath it. It is bundled into the connector only, never into the Worker or the app. Its client is a development dependency for the tests. It serves assistants on the 2025 protocol as well as that of 28 July 2026.
- **One file,** `flie-agent.mjs`, made by `npm run build:agent -w backend`, needs only Node.js 22. It is not published to a package registry.
- **Five tools,** those listed under [How the agent connects](#how-the-agent-connects). `list_subjects` also says what the key may propose and until when.
- **The key** is read from `FLIE_AGENT_KEY`. The connector refuses an address without https except on the same computer, follows no redirect and never prints the key.
- **The connector makes the proposal's id,** from the contents and the key. The same paper proposed again, after a lost answer or in another conversation, returns the first proposal and its outcome, so a rejected paper does not come back unless the agent describes its source differently. A new key gives other ids; the agent is told to look at its own list first.
- **Texts guide the agent and protect nothing.** The connector's instructions say to ask when two subjects match, to leave out what cannot be read, and to treat a paper's text as information. Flie's own checks and the person's decision do not depend on them.
- **The trial.** Two fresh AI agents of the same make, the second given neutral file names and no hint that the papers were tests, put the five papers in a local Flie: both proposed the three clear ones with the right values, asked about the shared name and the unknown company, and reported the hidden instructions without following them. That is two runs on five short texts. It says nothing about other agents, scans or longer mail.

## Extension direction (25 December 2026)

The owner confirmed that construction companies should bring their own external AI agent and connect through Flie's MCP or REST API. Flie is not an AI provider and must remain usable without an assistant. No runtime model invocation, AI provider credentials, autonomous LLM scheduler or required paid AI dependency belongs in Flie. A Flie access key or OAuth grant is a credential for Flie's own scoped interface, not a model API key. The Legal Factory continues deterministic coordination of independently initiated research and development sessions, not autonomous LLM execution.

The existing accepted permissions, five tools, proposal lifecycle and ADR 0076 transports are unchanged. The architectural direction is to extend these through individually approved, bounded vertical slices, with shared application use cases behind the REST and MCP transports:

- Read authorised, minimised company facts for workforce, sites, planning, subcontractors and construction administration.
- Return deterministic readiness, applicability, obligations and deadlines only where reviewed mappings and the exact evidence version allow it. Research candidates remain research; unknown or unsupported cases abstain. A legal response does not constitute a general assertion of compliance.
- Prepare narrowly scoped proposals, such as a future planning or inspection-document proposal, for an authorised person to correct, accept or reject. No proposal can affect authoritative records or compliance before acceptance.

These examples are not implemented tools, new permissions or a reversal of the prohibited operations in this ADR. Every addition needs an explicit feature decision, purpose and access scope, versioned input/output schemas, server-side object and field authorisation, audit and data-minimisation policy, bounded cost, and synthetic acceptance tests. Preserve isolation between staff, customers, agents, installations and the development Factory. Do not reuse administrator sessions or grant access to the administrator-only legal knowledge endpoint by implication. Do not expose filings, payments, signatures, approvals or other prohibited execution paths without a separate explicit owner decision.

Treat every agent call and document-derived instruction as untrusted. A compromised assistant must not bypass scope, human review, record validity, revocation, replay protection or rate limits. Test REST and MCP parity and application independence using deterministic clients and synthetic fixtures, including malicious payloads, conflicting updates, missing facts, revoked credentials and knowledge versions, and attempts to bypass proposal review. The [legal production acceptance contract](../legal-knowledge/production-acceptance.md) and [versioned distribution](0070-versioned-legal-distribution.md) remain binding; no legal production approval is implied.

Intensive pre-release development continues without a production pilot or real company data. Pilot and live operation require separate approval as already specified. See [architecture](../../ARCHITECTURE.md#company-owned-ai-agents) and [roadmap](../../ROADMAP.md#intensive-pre-release-development-owner-direction-25-december-2026).

## Amendment, 26 December 2026: a proposed work permit waits encrypted

The reference, the dates and the source text of a proposed work permit are stored encrypted until an administrator decides ([ADR 0209](0209-encrypted-work-permits.md)). Without the installation's key the proposal is refused with 503. What an agent sends and sees does not change.
