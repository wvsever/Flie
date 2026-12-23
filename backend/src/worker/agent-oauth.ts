/**
 * OAuth for the company's agents (ADR 0076), with Cloudflare's library: Flie writes no OAuth
 * server of its own. An administrator signs in to Flie as usual and agrees on Flie's own page; the
 * assistant then gets tokens that work on the MCP route only. The library's "user" is the agent's
 * id, so everything it keeps for an agent is found, and deleted, by that id.
 *
 * Import this module only after `oauthAvailable()`: it needs Cloudflare's runtime.
 */
import {
  AuthorizationError,
  authorizationErrorRedirect,
  CimdFetchError,
  OAuthAuthorizationServer,
  OAuthError,
} from '@cloudflare/workers-oauth-provider';
import { connectedAgent, type AgentDeps } from '../application/agents';
import { D1OAuthStore } from './adapters/d1-oauth-store';
import { AUTHORIZE_PATH, MCP_PATH, TOKEN_PATH, type OAuthSettings } from './agent-oauth-settings';

const ACCESS_SECONDS = 3600;
/** Unused this long, a connection ends; the agent's own end date comes on top. */
const IDLE_SECONDS = 30 * 86_400;
const MAX_FORM = 16 * 1024;
/** The library only hands this on to handlers of an application, and Flie gives it none. */
const NO_CONTEXT = {} as ExecutionContext;

interface OAuthEnv {
  readonly OAUTH_KV: D1OAuthStore;
}

/** What a token carries, encrypted with the token itself. */
interface Props {
  readonly agentId: string;
  /** For the ids of proposals; see `proposalIdFrom`. */
  readonly idSecret: string;
}

export interface AssistantRequest {
  readonly clientId: string;
  readonly clientName: string;
  /** The verified domain that publishes the assistant's description. */
  readonly clientHost: string;
  /** Where the browser, with a one-time code, goes next. */
  readonly redirectHost: string;
  /** That is a program on the administrator's own computer. */
  readonly local: boolean;
}

/** The request cannot be used; the person starts again from the assistant. */
export class RefusedRequest extends Error {
  constructor(readonly reason: 'unknown-assistant' | 'invalid-request' | 'assistant-unreachable') {
    super(reason);
  }
}

export class AgentOAuth {
  private readonly server: OAuthAuthorizationServer<OAuthEnv>;
  private readonly env: OAuthEnv;

  constructor(
    db: D1Database,
    private readonly settings: OAuthSettings,
    agents: AgentDeps,
  ) {
    this.env = { OAUTH_KV: new D1OAuthStore(db) };
    this.server = new OAuthAuthorizationServer<OAuthEnv>({
      issuer: settings.origin,
      authorizeEndpoint: AUTHORIZE_PATH,
      tokenEndpoint: TOKEN_PATH,
      resources: [settings.origin + MCP_PATH],
      clientIdMetadataDocumentEnabled: true,
      accessTokenTTL: ACCESS_SECONDS,
      refreshTokenTTL: IDLE_SECONDS,
      refreshTokenIdleTTL: IDLE_SECONDS,
      // An ended connection gets no new token either, so the assistant asks to connect again.
      tokenExchangeCallback: async ({ props }) => {
        if ((await connectedAgent(agents, (props as Props).agentId)) === null)
          throw new OAuthError('invalid_grant', { description: 'The connection has ended' });
      },
    });
  }

  metadata(request: Request): Promise<Response> {
    return this.server.fetch(request, this.env, NO_CONTEXT);
  }

  /** Tokens for a code or a refresh token, and their revocation by the assistant. */
  async token(request: Request): Promise<Response> {
    const refuse = (error: string, status: number): Response =>
      Response.json({ error }, { status, headers: { 'cache-control': 'no-store' } });
    // Assistants here have no secret, and the library would otherwise look one up.
    if (request.headers.has('authorization')) return refuse('invalid_client', 401);
    if (Number(request.headers.get('content-length') ?? '0') > MAX_FORM)
      return refuse('invalid_request', 413);
    const bytes = await request.arrayBuffer();
    if (bytes.byteLength > MAX_FORM) return refuse('invalid_request', 413);
    const body = new TextDecoder().decode(bytes);
    const form = new URLSearchParams(body);
    const clients = form.getAll('client_id');
    const clientId = clients[0] ?? assertionIssuer(form.get('client_assertion')) ?? '';
    // Checked first: the library fetches the address an assistant names itself by.
    if (clients.length > 1 || !this.known(clientId)) return refuse('invalid_client', 401);
    return this.server.fetch(
      new Request(request.url, { method: 'POST', headers: request.headers, body }),
      this.env,
      NO_CONTEXT,
    );
  }

  /** What the consent page shows. `search` is the query the assistant sent the browser with. */
  async describe(search: string): Promise<AssistantRequest> {
    const request = await this.parse(search);
    const shown = await this.server.getOAuthApi(this.env).describeConsent(request);
    return {
      clientId: request.clientId,
      clientName: shown.clientName,
      clientHost: new URL(request.clientId).hostname,
      redirectHost: shown.redirectHost,
      local: shown.redirectIsLoopback,
    };
  }

  /** The address that brings the browser back to the assistant with a one-time code. */
  async allow(search: string, agentId: string, idSecret: string): Promise<string> {
    const props: Props = { agentId, idSecret };
    const { redirectTo } = await this.server.getOAuthApi(this.env).completeAuthorization({
      request: await this.parse(search),
      userId: agentId,
      metadata: {},
      scope: [],
      props,
      // Connecting again ends the earlier tokens of this administrator's connection.
      revokeExistingGrants: true,
    });
    return redirectTo;
  }

  async deny(search: string): Promise<string> {
    return authorizationErrorRedirect(await this.parse(search), 'access_denied');
  }

  async validate(token: string): Promise<Props | null> {
    const valid = await this.server.validateToken<Props>(
      this.settings.origin + MCP_PATH,
      token,
      this.env,
    );
    return valid?.props ?? null;
  }

  private known(clientId: string): boolean {
    if (!URL.canParse(clientId)) return false;
    const url = new URL(clientId);
    return url.protocol === 'https:' && url.port === '' && this.settings.hosts.has(url.hostname);
  }

  private async parse(
    search: string,
  ): Promise<Awaited<ReturnType<ReturnType<typeof this.server.getOAuthApi>['parseAuthRequest']>>> {
    const clients = new URLSearchParams(search).getAll('client_id');
    if (clients.length !== 1 || !this.known(clients[0] ?? ''))
      throw new RefusedRequest('unknown-assistant');
    try {
      return await this.server
        .getOAuthApi(this.env)
        .parseAuthRequest(new Request(this.settings.origin + AUTHORIZE_PATH + search));
    } catch (error) {
      if (error instanceof CimdFetchError) throw new RefusedRequest('assistant-unreachable');
      if (error instanceof AuthorizationError) throw new RefusedRequest('invalid-request');
      throw error;
    }
  }
}

/** Who a signed assertion says it is from. Read only to look at its host; the library checks it. */
function assertionIssuer(assertion: string | null): string | null {
  try {
    const part = (assertion?.split('.')[1] ?? '').replace(/-/g, '+').replace(/_/g, '/');
    const claims = JSON.parse(atob(part)) as { iss?: unknown } | null;
    return typeof claims?.iss === 'string' ? claims.iss : null;
  } catch {
    return null;
  }
}
