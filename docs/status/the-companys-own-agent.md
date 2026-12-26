# Status: The company's own agent

[Back to the project status](../../STATUS.md)

- Administrators give the company's own AI agent a key of its own under **Settings → Agents** ([ADR 0071](../adr/0071-company-agents.md), accepted, first three steps): it expires, can be replaced or revoked at once, and works only on its own routes. An agent reads the names of subcontractors or, as a separate permission, of engaged workers, with their current dossier papers.
- An agent proposes a paper for the dossier and says where it found it. It waits under **More → To review**, with a count on the Overview, until an administrator corrects and records it or rejects it, one at a time; nothing else in Flie reads it before that.
- A small program connects the company's own assistant to Flie over MCP, with the key an administrator gave it ([guide](../agent-connector.md)). An assistant can also connect by web address, with that key or, for Claude, Claude Code and ChatGPT, by an administrator signing in to Flie and agreeing ([ADR 0076](../adr/0076-remote-agent-connection.md)); signing in works only on Cloudflare and was not yet tried from a real assistant account. The program was tried with an AI agent on five invented papers and a local Flie; no company has used it, and a pilot needs the owner's separate approval.

## Development direction (25 December 2026)

Flie is AI-ready, not AI-dependent: the company's own agent calls approved MCP or REST use cases, and Flie never calls a model or requires an AI provider key. Future scoped reads, deterministic legal evaluations and human-reviewed operational proposals are planned only; no new tools or permissions are claimed here. The current focus is intensive development with synthetic data, not a customer pilot. See [architecture](../../ARCHITECTURE.md#company-owned-ai-agents) and [ADR 0071](../adr/0071-company-agents.md#extension-direction-25-december-2026).
