# ADR 0075 — Connecting an agent by web address

Status: **proposed**, 23 December 2026. Nothing here is built. It extends [ADR 0071](0071-company-agents.md), whose rules stay as they are, and it changes sign-in and security, so it needs the project owner's acceptance: item 194 of the [owner's checklist](../owner-decisions.md). Nothing here is legal advice.

## Context

ADR 0071 gave a company's own AI agent a key and a [local program](../agent-connector.md) that connects it. Someone has to build that program and install it on the computer where the assistant runs. A small construction company is unlikely to do that, and an assistant used in a browser or on a phone cannot start a program at all.

ADR 0071 assumed that connecting by web address needs OAuth, and left it for later. Reading what assistants accept on 23 December 2026 shows that this is true for only some:

| Assistant | Fixed key in a header | OAuth | Source |
|---|---|---|---|
| Claude (web, desktop, mobile) | Yes, for custom connectors on every plan | Yes | [Claude](https://claude.com/docs/connectors/building/authentication) |
| Claude Code | Yes | Yes | [Claude Code](https://code.claude.com/docs/en/mcp) |
| Microsoft Copilot Studio | Yes | Yes | [Microsoft](https://learn.microsoft.com/en-us/microsoft-copilot-studio/mcp-add-existing-server-to-agent) |
| ChatGPT | No: it cannot "present custom API keys" | Yes, required | [OpenAI](https://developers.openai.com/apps-sdk/build/auth) |

These are the providers' own pages. None of it has been tried with Flie.

## Options

| | A. Web address with the existing key | B. OAuth in the same installation | C. Only the local program |
|---|---|---|---|
| The company does | Pastes an address and a key | Pastes an address, signs in to Flie and agrees | Builds and installs a program |
| Reaches | Claude, Claude Code, Copilot Studio | Those and ChatGPT | Assistants that can start a program |
| New in Flie | One route | An authorization server: consent page, tokens, refresh, client checks, and a KV store beside D1 | Nothing |
| Who can use it | **Everyone the assistant shares the connector with,** as one agent | Each person agrees separately, so Flie can require an administrator | Whoever can use that computer |
| Main risk | The key is kept by the AI provider and may be shared too widely | More security code to run and keep up to date | Few companies get it working |

## Decision (proposed)

**Build A now. Decide on B when a company that wants to use Flie needs ChatGPT, or needs access per person. Keep C.**

### The route

- **One new agent route,** `POST /api/v1/agent/mcp`, in the same Worker. Its id starts with `agent.`, so the boundary of ADR 0071 covers it: only an agent's key works on it, a cookie never does, and the test over the whole route list includes it.
- **The same five tools** as the local program, from one shared definition, calling the same application functions as the other agent routes. It adds no permission, field or kind of proposal.
- **The key** goes in the `Authorization` header only, never in the address. An address with a key in it is refused, because addresses end up in logs and histories.
- **Stateless.** Each request stands alone; there are no sessions and no streams that stay open. A request holds one message and is limited in size.
- **Limits** are those of ADR 0071: 60 requests a minute and 200 waiting proposals per agent. Starting a conversation takes a few requests of its own.
- **A request from a web page of another origin** gets 403, as on Flie's other routes that change something and as the [MCP transport rules](https://modelcontextprotocol.io/specification/2026-07-28/basic/transports/streamable-http) require.
- **A demo** makes and honours no keys, so the route answers 401 there.
- **The library** is the one the local program already uses, `@modelcontextprotocol/server` (Apache-2.0). It then becomes part of the Worker.

### Departing from the MCP recommendation

The [MCP specification](https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization) makes authorization optional and says that HTTP servers *should* follow its OAuth rules. Option A does not. The reasons: the key already exists with its expiry, revocation, hashing and audit; it is limited to proposing; and an authorization server is a larger thing to get wrong. Flie does not announce OAuth support it does not have.

### What the company is told

**Settings → Agents** gets a second way to connect, with the address to copy, and two warnings before a key is made:

1. The AI provider keeps the key, because it makes the requests from its own servers.
2. **Everyone who can use the connector reads what the agent may read.** On Claude's Team and Enterprise plans an owner enters one key for the whole organization. A supervisor or worker who may not open the Dossier in Flie could then read it through the assistant, and Flie's audit trail would show only the agent. Share the connector only with people who may see those papers, and give it worker papers only if all of them may.

Flie cannot check who uses the connector. If a company cannot limit it, worker papers belong with option B or C.

## If B is chosen later

A new ADR decides it. What was found, so that the work need not be repeated:

- **Flie would write no OAuth server.** The candidate is Cloudflare's [workers-oauth-provider](https://github.com/cloudflare/workers-oauth-provider) 1.5.0 (MIT, no dependencies). It keeps tokens as hashes, accepts only PKCE with S256 for public clients, rotates refresh tokens and can be told which clients to accept. Sign-in and consent stay Flie's own pages, on the existing sign-in ([ADR 0004](0004-provider-neutral-sign-in.md)).
- **Concerns.** It stores only in Cloudflare KV, which Flie does not use and the [Node.js host](../node-host.md) does not have. No external audit was found. It had [two advisories](https://github.com/cloudflare/workers-oauth-provider/security/advisories) of moderate severity in May 2025, about PKCE and redirect addresses, and received security hardening as recently as December 2026: it must be kept up to date. Letting clients identify themselves by a web address makes the Worker fetch that address, which needs protection against requests to internal addresses.
- **Alternatives** for a later comparison: [oidc-provider](https://github.com/panva/node-oidc-provider) and [Better Auth](https://github.com/better-auth/better-auth), both MIT. Neither was examined. Whether a company's own identity provider could issue the tokens was not examined either.
- **Registration.** The MCP specification deprecates dynamic client registration in favour of client metadata documents, so B would not offer it.

## Measurements

A prototype with this library and stand-in data, on a development machine with Node 22, not on Cloudflare:

| | Result | Cloudflare's limit |
|---|---|---|
| Size of the library with the tools | 358 kB, 99 kB compressed | 64 MiB for the whole Worker |
| Loading the library | 61 ms of processing time | 1 second at start-up |
| First request after loading | 35 ms | **10 ms per request on the free plan,** 30 s on the paid plan |
| Later requests | about 1 ms, database reads not included | as above |

**The first request is a real risk on the free plan.** This machine is not Cloudflare's, so the number may differ in either direction. Two rules follow. The library loads only when this route is used, so workers' and supervisors' requests do not become slower. And the route is measured on Cloudflare with invented data before the guide recommends it. If it does not fit, the choices are the paid plan for companies that use this route, or a small handler of our own for the few messages needed; the owner decides which.

## Threats and answers

Those of ADR 0071 stay. New or larger:

| Threat | Answer | What remains |
|---|---|---|
| The provider's store of keys leaks | The key only reads a few fields and proposes; it expires and can be revoked at once | Its reads until someone revokes it |
| The connector is shared too widely | A warning before the key is made; worker papers off by default | Flie cannot see who uses it |
| A forged site poses as the assistant and asks for the key | The guide says where the key may be pasted, and that Flie never asks for it | Someone who pastes it elsewhere |
| Guessed keys or a flood of requests | 256-bit keys; the limit per agent | Requests with a wrong key still cost a database read each, as on the existing agent routes |
| A flaw in the library reaches the main Worker | Loaded only for this route; pinned version; the key is checked before the library sees the request | Code that runs beside the rest of Flie |

## Delivery and acceptance

1. **The route,** with the settings page and a guide per assistant. Tests: the tools and answers equal those of the local program; a missing, wrong, expired or revoked key gets 401 before the library runs; a cookie never works; a key in the address, another origin, several messages at once and a body that is too large are refused; limits hold; other routes do not load the library; the pages in three languages with the accessibility gate.
2. **A measurement on Cloudflare** and a trial with one real assistant, with invented data only. This needs a temporary installation, so it needs separate approval.
3. **The pilot** of ADR 0071 stays a separate decision.

## What the owner decides

1. **The web address with the existing key first,** and OAuth only when a company needs it. *Recommended: yes. The alternative is OAuth now: it also reaches ChatGPT and ties access to a person, for a much larger security change and a new store.*
2. **Worker papers over this route,** with the warning above and still off by default. *Recommended: yes. The alternative is company papers only on this route until OAuth exists; that rules out sharing workers' papers by accident, but leaves Limosa and A1 to the local program.*
3. **A temporary Cloudflare installation with invented data** for the measurement, once the route is built. *Recommended: yes, on the free plan; it is removed afterwards.*
