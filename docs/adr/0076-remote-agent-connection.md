# ADR 0076 — Connecting an agent by web address

Status: **accepted** by the project owner on 23 December 2026, with all three recommendations, and extended the same day by the owner with OAuth ([D-3b8a51d6-90f7-4c1e-a2d4-7be06c95f318](../decisions-details.md#d-3b8a51d6-90f7-4c1e-a2d4-7be06c95f318)). Both are built. It was proposed and accepted as "ADR 0075"; another open proposal has that number. It extends [ADR 0071](0071-company-agents.md), whose rules stay as they are. No company uses it yet. Nothing here is legal advice.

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

## Decision

**A, B and C.** The proposal was to build A and to leave B until a company needed it. The owner accepted A and asked for B at once.

### The route

- **One new agent route,** `POST /api/v1/agent/mcp`, in the same Worker. Its id starts with `agent.`, so the boundary of ADR 0071 covers it: only an agent's key works on it, a cookie never does, and the test over the whole route list includes it.
- **The same five tools** as the local program, from one shared definition, calling the same application functions as the other agent routes. It adds no permission, field or kind of proposal.
- **The key** goes in the `Authorization` header only, never in the address. An address with a key in it is refused, because addresses end up in logs and histories.
- **Stateless.** Each request stands alone; there are no sessions and no streams that stay open. A request holds one message and is limited to 16 kB.
- **Limits** are those of ADR 0071: 60 requests a minute and 200 waiting proposals per agent. Starting a conversation takes a few requests of its own.
- **A request from a web page of another origin** gets 403, as on Flie's other routes that change something and as the [MCP transport rules](https://modelcontextprotocol.io/specification/2026-07-28/basic/transports/streamable-http) require.
- **A demo** makes and honours no keys, so the route answers 401 there.
- **The library** is the one the local program already uses, `@modelcontextprotocol/server` (Apache-2.0). It then becomes part of the Worker.

### Departing from the MCP recommendation

The [MCP specification](https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization) makes authorization optional and says that HTTP servers *should* follow its OAuth rules. Connecting by signing in follows them. A key does not, and stays for assistants that Flie does not know and for the Node.js host. Where OAuth is off, Flie does not announce it.

### Connecting by signing in (OAuth)

- **Flie writes no OAuth server.** It uses Cloudflare's [workers-oauth-provider](https://github.com/cloudflare/workers-oauth-provider) 1.5.0 (MIT, no dependencies), pinned. The library keeps hashes of tokens, requires PKCE with S256 and rotates refresh tokens.
- **An administrator agrees, on Flie's own page.** The assistant sends the browser to Flie. The administrator signs in as usual, sees which site publishes the assistant and where the browser goes next, ticks what it may read and propose (nothing is ticked), confirms the sharing, and connects or refuses. No other role can.
- **A connection is an agent** as in ADR 0071, without a key. It appears under **Settings → Agents** with the site it connects with, counts towards the five, ends after 90 days, and can be revoked at once. The same person connecting the same assistant again renews it, with the permissions chosen then; earlier tokens stop.
- **It depends on who agreed.** When that person is deactivated or is no longer an administrator, the connection stops at once and shows as paused. A key does not have this.
- **Tokens** work on the web address only, for one hour, and are renewed while the assistant uses them; unused for 30 days they end. Every request reads the agent again, so an ended connection stops although its token has not expired.
- **Only known assistants.** An assistant names itself by a web address with its description, which Flie fetches. Flie accepts those of `claude.ai` and `chatgpt.com`, and of hosts the company adds in `AGENT_CLIENT_HOSTS`. Anything else is refused before Flie fetches it. There is no registration endpoint: the specification deprecates it.
- **Stored in D1,** not in KV as the library expects. The library uses four operations of KV, which a small adapter provides in the table `oauth_records`. So a company sets up nothing extra, and revoking deletes the tokens in the same step instead of after KV's delay.
- **Only on Cloudflare.** The Worker needs the compatibility flag `global_fetch_strictly_public`, which keeps such fetches away from internal addresses. Without it, on the [Node.js host](../node-host.md) and on every demo, connecting by signing in is off and answers 404.

What the choice of library leaves open: no external audit of it was found, it had [two advisories](https://github.com/cloudflare/workers-oauth-provider/security/advisories) of moderate severity in May 2025, about PKCE and redirect addresses, and it received security hardening as recently as December 2026. It must be kept up to date. [oidc-provider](https://github.com/panva/node-oidc-provider) and [Better Auth](https://github.com/better-auth/better-auth) were not examined.

### What the company is told

**Settings → Agents** shows the address to copy, and says before anything is made:

1. The AI provider keeps the key or the connection, because it makes the requests from its own servers.
2. **Everyone who can use the connector reads what the agent may read,** also people who may not see it in Flie. On Claude's Team and Enterprise plans an owner enters one key for the whole organization. Signing in is safer where each person connects on their own: then only an administrator can. Whether a connection is shared inside the assistant is not something Flie can see.

## Measurements

A prototype with this library and stand-in data, on a development machine with Node 22, not on Cloudflare:

| | Result | Cloudflare's limit |
|---|---|---|
| Size of the library with the tools | 358 kB, 99 kB compressed | 64 MiB for the whole Worker |
| Loading the library | 61 ms of processing time | 1 second at start-up |
| First request after loading | 35 ms | **10 ms per request on the free plan,** 30 s on the paid plan |
| Later requests | about 1 ms, database reads not included | as above |

The library loads only when this route is used, so workers' and supervisors' requests do not become slower.

**On Cloudflare,** measured on 23 December 2026 with the built route, invented data and a temporary installation that was deleted afterwards. Processing time per request, from Cloudflare's log stream, which passed on about 55 of some 270 requests:

| | Processing time |
|---|---|
| Listing the tools, Worker already running | 2 to 7 ms |
| Using a tool, Worker already running | 5 to 17 ms |
| Any request that starts a new copy of the Worker | about 50 to 210 ms |
| An ordinary agent route, already running, for comparison | 3 to 9 ms |

Every request was answered; Cloudflare stopped none. The account's plan could not be read, so this does not show what the free plan allows. **The published limit of 10 ms is exceeded whenever a new copy starts, and an office that asks now and then will often start one.** Until a company has used it on the free plan for a while, the guide says that the paid plan may be needed. A smaller handler of our own stays possible if this proves a problem.

## Threats and answers

Those of ADR 0071 stay. New or larger:

| Threat | Answer | What remains |
|---|---|---|
| The provider's store of keys leaks | The key only reads a few fields and proposes; it expires and can be revoked at once | Its reads until someone revokes it |
| The connector is shared too widely | A warning before the key is made; worker papers off by default | Flie cannot see who uses it |
| A forged site poses as the assistant and asks for the key | The guide says where the key may be pasted, and that Flie never asks for it | Someone who pastes it elsewhere |
| Guessed keys or a flood of requests | 256-bit keys; the limit per agent | Requests with a wrong key still cost a database read each, as on the existing agent routes |
| Someone tricks an administrator into connecting the attacker's assistant account | Only an administrator, on a page that cannot be framed, that names the site and says to continue only if they started it themselves; nothing ticked; only known assistants | An administrator who agrees anyway: the attacker then reads what was ticked until it is revoked |
| An assistant's description is forged, or points inside the network | Only known hosts, over HTTPS, and only public addresses; its text is shown as plain text | A break-in at that host |
| A flaw in a library reaches the main Worker | Loaded only for these routes; pinned versions; a key is checked before the MCP library sees the request | Code that runs beside the rest of Flie |

## Delivery

1. **The route and signing in:** built, with the settings pages, the [guide](../agent-connector.md) and tests ([evidence](../test-and-release-evidence-details.md#ev-8e2d6b17-4c3a-4f59-b0e1-95a7d3c8f264)).
2. **The measurement on Cloudflare:** done, above. The same installation went through the whole sign-in with the descriptions that ChatGPT, Claude and Claude Code really publish, up to working tokens. The assistants themselves were not used.
3. **A trial with a real assistant account,** with invented data: not done.
4. **The pilot** of ADR 0071 stays a separate decision.
