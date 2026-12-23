/**
 * Agent keys in the Worker (ADR 0071). A key is read only on routes whose id starts with `agent.`,
 * and those routes read nothing else: a cookie never makes an agent, and a key is anonymous on
 * every staff and customer route. The MCP route also takes the tokens of an assistant that an
 * administrator connected by signing in (ADR 0076).
 */
import type { AgentActor } from '../application/agent-ports';
import { authenticateAgent, connectedAgent, type AgentDeps } from '../application/agents';
import { plausibleAgentKey } from '../domain/agents';
import type { IdentityDeps } from '../application/identity';
import { D1AgentStore } from './adapters/d1-agent-store';
import type { AgentOAuth } from './agent-oauth';
import { plausibleToken } from './agent-oauth-settings';
import { isAgentRoute, type RouteId } from './routes';

export function agentDeps(db: D1Database, deps: IdentityDeps): AgentDeps {
  return {
    agents: new D1AgentStore(db),
    clock: deps.clock,
    random: deps.random,
    hash: deps.hash,
  };
}

export interface ResolvedAgent {
  readonly actor: AgentActor;
  /** A secret of this agent, for the ids of its proposals. */
  readonly idSecret: string;
}

export async function resolveAgent(
  route: RouteId,
  request: Request,
  deps: AgentDeps,
  oauth: (() => Promise<AgentOAuth>) | null,
): Promise<ResolvedAgent | null> {
  if (!isAgentRoute(route)) return null;
  const bearer = /^Bearer ([^\s]+)$/i.exec(request.headers.get('authorization') ?? '')?.[1] ?? '';
  if (plausibleAgentKey(bearer)) {
    const actor = await authenticateAgent(deps, bearer);
    return actor === null ? null : { actor, idSecret: bearer };
  }
  if (route !== 'agent.mcp' || oauth === null || !plausibleToken(bearer)) return null;
  const token = await (await oauth()).validate(bearer);
  const actor = token === null ? null : await connectedAgent(deps, token.agentId);
  return token === null || actor === null ? null : { actor, idSecret: token.idSecret };
}
