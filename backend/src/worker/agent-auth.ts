/**
 * Agent keys in the Worker (ADR 0071). A key is read only on routes whose id starts with `agent.`,
 * and those routes read nothing else: a cookie never makes an agent, and a key is anonymous on
 * every staff and customer route.
 */
import type { AgentActor } from '../application/agent-ports';
import { authenticateAgent, type AgentDeps } from '../application/agents';
import type { IdentityDeps } from '../application/identity';
import { D1AgentStore } from './adapters/d1-agent-store';
import { isAgentRoute, type RouteId } from './routes';

export function agentDeps(db: D1Database, deps: IdentityDeps): AgentDeps {
  return {
    agents: new D1AgentStore(db),
    clock: deps.clock,
    random: deps.random,
    hash: deps.hash,
  };
}

export async function resolveAgent(
  route: RouteId,
  request: Request,
  deps: AgentDeps,
): Promise<AgentActor | null> {
  if (!isAgentRoute(route)) return null;
  const bearer = /^Bearer ([^\s]+)$/i.exec(request.headers.get('authorization') ?? '');
  return authenticateAgent(deps, bearer?.[1] ?? null);
}
