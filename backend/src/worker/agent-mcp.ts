/**
 * One MCP message at /api/v1/agent/mcp (ADR 0076). Stateless: no session and no stream that stays
 * open. Imported only by that route, so other requests do not load the library.
 */
import { createMcpHandler } from '@modelcontextprotocol/server';
import type { AgentApi } from '../agent-mcp/agent-api';
import { createConnector } from '../agent-mcp/tools';

export function serveMcp(request: Request, message: unknown, api: AgentApi): Promise<Response> {
  const handler = createMcpHandler(() => createConnector(api), {
    maxSubscriptions: 0,
    keepAliveMs: 0,
  });
  return handler.fetch(request, { parsedBody: message });
}
