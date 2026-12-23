import { env } from 'cloudflare:workers';
import { Client, StreamableHTTPClientTransport } from '@modelcontextprotocol/client';
import { exportJWK, generateKeyPair, SignJWT } from 'jose';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { D1OAuthStore, deleteExpiredOAuthRecords } from '../../src/worker/adapters/d1-oauth-store';
import worker from '../../src/worker/index';
import { call, DEMO, json, ORIGIN, resetDatabase, signIn } from '../support/api';

// ADR 0076: the agent's tools by web address, with its key or by an administrator signing in.
const ROOFING = '4e1b0c3a-6d2f-4a8b-9c7e-1f2a3b4c5d02';
const MCP = '/api/v1/agent/mcp';
const PENDING = '/api/v1/agent-connections/pending';
const CLIENT = 'https://claude.ai/oauth/test-client-metadata';
const BACK = 'https://claude.ai/api/mcp/auth_callback';

let admin = '';
/** Addresses Flie fetched, and what each answers. */
let fetched: string[] = [];
beforeEach(async () => {
  await resetDatabase();
  admin = await signIn(DEMO.admin);
  fetched = [];
  vi.spyOn(globalThis, 'fetch').mockImplementation((input) => {
    const url = input instanceof Request ? input.url : input.toString();
    fetched.push(url);
    return Promise.resolve(
      Response.json({
        client_id: url,
        client_name: 'Claude <b>',
        redirect_uris: [BACK],
        grant_types: ['authorization_code', 'refresh_token'],
        response_types: ['code'],
        token_endpoint_auth_method: 'none',
      }),
    );
  });
});
afterEach(() => {
  vi.restoreAllMocks();
});

const message = (method = 'tools/list', params: unknown = {}) => ({
  jsonrpc: '2.0',
  id: 1,
  method,
  params,
});
const send = (
  bearer: string | null,
  options: {
    path?: string;
    body?: unknown;
    headers?: Record<string, string>;
    cookie?: string;
  } = {},
) =>
  call(options.path ?? MCP, {
    method: 'POST',
    cookie: options.cookie ?? null,
    body: options.body ?? message(),
    headers: {
      accept: 'application/json, text/event-stream',
      ...(bearer === null ? {} : { authorization: `Bearer ${bearer}` }),
      ...options.headers,
    },
  });

async function makeKey(workerPapers = false): Promise<{ id: string; key: string }> {
  const made = await json<{ agent: { id: string }; key: string }>(
    await call('/api/v1/agents', {
      method: 'POST',
      cookie: admin,
      body: {
        id: crypto.randomUUID(),
        displayName: 'Office assistant',
        companyPapers: true,
        workerPapers,
        sharingConfirmed: true,
      },
    }),
  );
  return { id: made.agent.id, key: made.key };
}

async function connected(bearer: string): Promise<Client> {
  const client = new Client({ name: 'test', version: '1.0.0' });
  await client.connect(
    new StreamableHTTPClientTransport(new URL(ORIGIN + MCP), {
      requestInit: { headers: { authorization: `Bearer ${bearer}` } },
      fetch: (input, init) =>
        worker.fetch(
          new Request(input, init) as Request<unknown, IncomingRequestCfProperties>,
          env,
        ),
    }),
  );
  return client;
}
async function use(
  client: Client,
  name: string,
  args: Record<string, unknown> = {},
): Promise<{ text: string; isError: boolean }> {
  const result = await client.callTool({ name, arguments: args });
  const [first] = result.content as { text: string }[];
  return { text: first?.text ?? '', isError: result.isError === true };
}
const PAPER = {
  companyId: ROOFING,
  kind: 'liability-insurance',
  reference: 'DEMO-1',
  validFrom: '2027-01-01',
  source: 'mail of 12 December',
};

const base64url = (bytes: Uint8Array) =>
  btoa(String.fromCharCode(...bytes))
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '');
const VERIFIER = 'a-verifier-that-is-long-enough-for-the-rules-of-pkce';
async function request(changes: Record<string, string> = {}): Promise<string> {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(VERIFIER));
  return `?${new URLSearchParams({
    response_type: 'code',
    client_id: CLIENT,
    redirect_uri: BACK,
    state: 'their-state',
    code_challenge: base64url(new Uint8Array(digest)),
    code_challenge_method: 'S256',
    resource: ORIGIN + MCP,
    ...changes,
  }).toString()}`;
}
/** The assistant sends the browser to Flie; answers the cookies the browser then has. */
async function arrive(search: string, session = admin): Promise<string> {
  const response = await call(`/api/v1/oauth/authorize${search}`, {
    headers: { 'sec-fetch-site': 'cross-site' },
  });
  expect(response.status).toBe(302);
  expect(response.headers.get('location')).toBe('/settings/agents/connect');
  return `${session}; ${(response.headers.get('set-cookie') ?? '').split(';')[0] ?? ''}`;
}
interface Shown {
  id: string;
  clientName: string;
}
async function decide(cookie: string, body: Record<string, unknown> = {}): Promise<Response> {
  const shown = await json<Shown>(await call(PENDING, { cookie }));
  return call(PENDING, {
    method: 'POST',
    cookie,
    body: {
      id: shown.id,
      allow: true,
      companyPapers: true,
      workerPapers: false,
      sharingConfirmed: true,
      ...body,
    },
  });
}
const token = (form: Record<string, string>, headers: Record<string, string> = {}) =>
  worker.fetch(
    new Request(`${ORIGIN}/api/v1/oauth/token`, {
      method: 'POST',
      headers: { 'content-type': 'application/x-www-form-urlencoded', ...headers },
      body: new URLSearchParams({ client_id: CLIENT, ...form }).toString(),
    }),
    env,
  );
interface Tokens {
  access_token: string;
  refresh_token: string;
}
async function codeFrom(decision: Response): Promise<string> {
  expect(decision.status, await decision.clone().text()).toBe(200);
  const back = new URL((await json<{ redirectTo: string }>(decision)).redirectTo);
  expect(back.origin + back.pathname).toBe(BACK);
  expect(back.searchParams.get('state')).toBe('their-state');
  expect(back.searchParams.get('iss')).toBe(ORIGIN);
  return back.searchParams.get('code') ?? '';
}
const exchange = (code: string, verifier = VERIFIER) =>
  token({ grant_type: 'authorization_code', code, redirect_uri: BACK, code_verifier: verifier });
async function signedIn(body: Record<string, unknown> = {}, session = admin): Promise<Tokens> {
  const response = await exchange(
    await codeFrom(await decide(await arrive(await request(), session), body)),
  );
  expect(response.status, await response.clone().text()).toBe(200);
  return json<Tokens>(response);
}
interface Row {
  id: string;
  displayName: string;
  state: string;
  connectedWith: string | null;
  version: number;
}
const agents = async () =>
  (await json<{ agents: Row[] }>(await call('/api/v1/agents', { cookie: admin }))).agents;

describe('the web address with a key', () => {
  it('offers the five tools and does with them what the agent routes do', async () => {
    const { key } = await makeKey();
    const client = await connected(key);
    expect((await client.listTools()).tools.map((tool) => tool.name)).toEqual([
      'list_subjects',
      'list_papers',
      'propose_paper',
      'list_my_proposals',
      'withdraw_proposal',
    ]);
    const subjects = await use(client, 'list_subjects');
    expect(subjects.text).toContain(ROOFING);
    expect(JSON.parse(subjects.text)).toMatchObject({ workers: [] });

    const proposed = await use(client, 'propose_paper', PAPER);
    expect(proposed.text).toContain('Waiting for an administrator');
    const again = await use(client, 'propose_paper', PAPER);
    const { id } = (JSON.parse(proposed.text) as { proposal: { id: string } }).proposal;
    expect(again.text).toContain(id);
    const count = await env.DB.prepare('SELECT count(*) AS n FROM agent_proposals').first('n');
    expect(count).toBe(1);

    const refused = await use(client, 'propose_paper', { ...PAPER, validFrom: '2027-02-30' });
    expect(refused).toMatchObject({ isError: true });
    expect(refused.text).toContain('validFrom');
    expect((await use(client, 'withdraw_proposal', { proposalId: id })).text).toContain(
      'Withdrawn',
    );
    expect(
      (await use(client, 'withdraw_proposal', { proposalId: crypto.randomUUID() })).isError,
    ).toBe(true);
    await client.close();
  });

  it('refuses everything but a working key, and says where to sign in', async () => {
    const { id, key } = await makeKey();
    expect((await send(key)).status).toBe(200);
    const none = await send(null);
    expect(none.status).toBe(401);
    expect(none.headers.get('www-authenticate')).toBe(
      `Bearer realm="Flie", resource_metadata="${ORIGIN}/.well-known/oauth-protected-resource${MCP}"`,
    );
    expect((await send(null, { cookie: admin })).status).toBe(401);
    expect((await send(`${key.slice(0, -1)}!`)).status).toBe(401);
    expect((await send(`${id}:abcdefghijklmnop:${'a'.repeat(32)}`)).status).toBe(401);
    expect((await send(null, { path: `${MCP}?key=${key}` })).status).toBe(400);
    expect((await send(key, { path: `${MCP}?key=${key}` })).status).toBe(400);
    expect((await send(key, { headers: { 'sec-fetch-site': 'cross-site' } })).status).toBe(403);
    expect((await send(key, { body: [message(), message()] })).status).toBe(400);
    expect((await send(key, { body: message('x', { a: 'a'.repeat(20_000) }) })).status).toBe(413);
    expect((await call(MCP, { headers: { authorization: `Bearer ${key}` } })).status).toBe(405);
    await call(`/api/v1/agents/${id}/revoke`, { method: 'POST', cookie: admin, body: {} });
    expect((await send(key)).status).toBe(401);
  });

  it('counts each message against the agent’s limit', async () => {
    const { key } = await makeKey();
    const seen: string[] = [];
    const AGENT_RATE_LIMIT: RateLimit = {
      limit: ({ key: counted }) => {
        seen.push(counted);
        return Promise.resolve({ success: seen.length < 2 });
      },
    };
    const limited = () =>
      call(MCP, {
        method: 'POST',
        body: message(),
        headers: { authorization: `Bearer ${key}`, accept: 'application/json, text/event-stream' },
        env: { AGENT_RATE_LIMIT },
      });
    expect((await limited()).status).toBe(200);
    expect((await limited()).status).toBe(429);
    expect(new Set(seen).size).toBe(1);
  });

  it('is off on a demo', async () => {
    const { key } = await makeKey();
    const demo = { env: { DEMO_MODE: 'public-demo' } };
    const response = await call(MCP, {
      ...demo,
      method: 'POST',
      body: message(),
      headers: { authorization: `Bearer ${key}` },
    });
    expect(response.status).toBe(401);
    expect(response.headers.get('www-authenticate')).toBeNull();
    for (const path of [
      '/.well-known/oauth-authorization-server',
      '/.well-known/oauth-protected-resource',
      `/api/v1/oauth/authorize${await request()}`,
    ])
      expect((await call(path, demo)).status, path).toBe(404);
  });
});

describe('connecting an assistant by signing in', () => {
  it('tells an assistant how to sign in, without offering registration', async () => {
    const resource = await call(`/.well-known/oauth-protected-resource${MCP}`);
    expect(await json(resource)).toMatchObject({
      resource: ORIGIN + MCP,
      authorization_servers: [ORIGIN],
    });
    const server = await json(await call('/.well-known/oauth-authorization-server'));
    expect(server).toMatchObject({
      issuer: ORIGIN,
      authorization_endpoint: `${ORIGIN}/api/v1/oauth/authorize`,
      token_endpoint: `${ORIGIN}/api/v1/oauth/token`,
      code_challenge_methods_supported: ['S256'],
      client_id_metadata_document_supported: true,
      authorization_response_iss_parameter_supported: true,
    });
    expect(server).not.toHaveProperty('registration_endpoint');
  });

  it('shows who asks, then gives tokens that work on the web address only', async () => {
    const cookie = await arrive(await request());
    expect(fetched, 'nothing is fetched before an administrator looks').toEqual([]);
    expect(await json(await call(PENDING, { cookie }))).toMatchObject({
      clientName: 'Claude <b>',
      clientHost: 'claude.ai',
      redirectHost: 'claude.ai',
      local: false,
    });
    const tokens = await signedIn();
    const client = await connected(tokens.access_token);
    expect((await use(client, 'propose_paper', PAPER)).text).toContain('Waiting');
    await client.close();
    expect(await agents()).toMatchObject([
      { displayName: 'Claude <b>', state: 'active', connectedWith: 'claude.ai' },
    ]);
    const authorization = { authorization: `Bearer ${tokens.access_token}` };
    for (const path of ['/api/v1/agent/self', '/api/v1/agent/papers', '/api/v1/dossier'])
      expect((await call(path, { headers: authorization })).status, path).toBe(401);
    // Nothing kept can be used as a token.
    const { results } = await env.DB.prepare('SELECT key, value FROM oauth_records').all();
    const kept = JSON.stringify(results);
    for (const secret of [tokens.access_token, tokens.refresh_token])
      expect(kept).not.toContain(secret.split(':')[2]);
  });

  it('is for administrators, who must allow something and confirm sharing', async () => {
    const search = await request();
    for (const [session, status] of [
      [await signIn(DEMO.supervisor), 403],
      [await signIn(DEMO.employee), 403],
      ['', 401],
    ] as const) {
      const cookie = await arrive(search, session);
      expect((await call(PENDING, { cookie })).status).toBe(status);
      expect((await call(PENDING, { cookie, method: 'POST', body: {} })).status).toBe(status);
    }
    const cookie = await arrive(search);
    expect((await decide(cookie, { companyPapers: false })).status).toBe(422);
    expect((await decide(cookie, { sharingConfirmed: false })).status).toBe(422);
    expect((await decide(cookie, { allow: 'yes' })).status).toBe(422);
    expect((await decide(cookie, { id: 'another request' })).status).toBe(409);
    expect((await call(PENDING, { cookie: admin })).status).toBe(404);
    expect(await agents()).toEqual([]);
  });

  it('answers a refusal to the assistant and makes nothing', async () => {
    const decision = await decide(await arrive(await request()), { allow: false });
    const back = new URL((await json<{ redirectTo: string }>(decision)).redirectTo);
    expect(back.searchParams.get('error')).toBe('access_denied');
    expect(decision.headers.get('set-cookie')).toContain('__Host-flie_connect=;');
    expect(await agents()).toEqual([]);
  });

  it('fetches nothing for an assistant it does not know', async () => {
    for (const clientId of [
      'https://other.example.invalid/client.json',
      'https://claude.ai.example.invalid/client.json',
      'https://claude.ai:8443/client.json',
      'http://claude.ai/client.json',
      'https://127.0.0.1/client.json',
      'not-an-address',
    ]) {
      const cookie = await arrive(await request({ client_id: clientId }));
      const shown = await call(PENDING, { cookie });
      expect(await json(shown), clientId).toMatchObject({ reason: 'unknown-assistant' });
      const form = { grant_type: 'refresh_token', refresh_token: 'x' };
      expect((await token({ ...form, client_id: clientId })).status).toBe(401);
      const claims = btoa(JSON.stringify({ iss: clientId }));
      const assertion = await worker.fetch(
        new Request(`${ORIGIN}/api/v1/oauth/token`, {
          method: 'POST',
          body: new URLSearchParams({ ...form, client_assertion: `e30.${claims}.x` }),
        }),
        env,
      );
      expect(assertion.status).toBe(401);
    }
    const basic = { authorization: `Basic ${btoa('https%3A%2F%2Fother.example.invalid%2Fc:x')}` };
    expect((await token({ grant_type: 'refresh_token' }, basic)).status).toBe(401);
    expect(fetched).toEqual([]);
  });

  it('refuses another way back, a missing PKCE and another resource', async () => {
    for (const changes of [
      { redirect_uri: 'https://other.example.invalid/callback' },
      { code_challenge: '' },
      { code_challenge_method: 'plain' },
      { response_type: 'token' },
      { resource: 'https://other.example.invalid/mcp' },
    ]) {
      const shown = await call(PENDING, { cookie: await arrive(await request(changes)) });
      expect(await json(shown), JSON.stringify(changes)).toMatchObject({
        reason: 'invalid-request',
      });
    }
  });

  it('gives tokens once per code, and only with the right verifier', async () => {
    const code = await codeFrom(await decide(await arrive(await request())));
    expect((await exchange(code, 'x'.repeat(50))).status).toBe(400);
    const next = await codeFrom(await decide(await arrive(await request())));
    expect((await exchange(next)).status).toBe(200);
    expect((await exchange(next)).status).toBe(400);
  });

  it('renews, until the connection is revoked', async () => {
    const first = await signedIn();
    const refresh = (refreshToken: string) =>
      token({ grant_type: 'refresh_token', refresh_token: refreshToken });
    const second = await json<Tokens>(await refresh(first.refresh_token));
    expect((await send(second.access_token)).status).toBe(200);
    const [agent] = await agents();
    await call(`/api/v1/agents/${agent?.id ?? ''}/revoke`, {
      method: 'POST',
      cookie: admin,
      body: {},
    });
    expect((await send(second.access_token)).status).toBe(401);
    expect((await refresh(second.refresh_token)).status).toBe(400);
    const left = await env.DB.prepare(
      "SELECT count(*) AS n FROM oauth_records WHERE key LIKE 'grant:%' OR key LIKE 'token:%'",
    ).first('n');
    expect(left).toBe(0);
  });

  it('ends with the administrator who agreed, and on its end date', async () => {
    const tokens = await signedIn();
    const set = (sql: string) => env.DB.prepare(sql).bind(DEMO.admin).run();
    const works = async () => (await send(tokens.access_token)).status;
    await set("UPDATE users SET role = 'supervisor' WHERE id = ?");
    expect(await works()).toBe(401);
    expect(
      (await token({ grant_type: 'refresh_token', refresh_token: tokens.refresh_token })).status,
    ).toBe(400);
    await set("UPDATE users SET role = 'admin' WHERE id = ?");
    const fresh = await signedIn();
    expect((await send(fresh.access_token)).status).toBe(200);
    await set("UPDATE agents SET key_expires_at = '2020-01-01T00:00:00.000Z' WHERE created_by = ?");
    expect((await send(fresh.access_token)).status).toBe(401);
  });

  it('renews the same connection when the administrator connects again', async () => {
    const before = await signedIn();
    const after = await signedIn({ companyPapers: false, workerPapers: true });
    expect((await send(before.access_token)).status).toBe(401);
    const client = await connected(after.access_token);
    const subjects = JSON.parse((await use(client, 'list_subjects')).text) as {
      companies: unknown[];
    };
    expect(subjects.companies).toEqual([]);
    await client.close();
    const list = await agents();
    expect(list).toMatchObject([{ version: 2 }]);
    const key = await call(`/api/v1/agents/${list[0]?.id ?? ''}/key`, {
      method: 'POST',
      cookie: admin,
      body: { version: 2 },
    });
    expect(await json(key)).toMatchObject({ reason: 'agent-has-no-key' });
    const { results } = await env.DB.prepare(
      "SELECT action FROM audit_events WHERE resource_type = 'agent' ORDER BY rowid",
    ).all();
    expect(results).toEqual([{ action: 'agent.connected' }, { action: 'agent.reconnected' }]);
  });

  it('counts towards the five agents', async () => {
    for (let i = 0; i < 5; i++) await makeKey();
    const decision = await decide(await arrive(await request()));
    expect(await json(decision)).toMatchObject({ reason: 'too-many-agents' });
  });

  it('comes back to the request after signing in with the company’s provider', async () => {
    const issuer = 'https://id.example.invalid';
    const provider = {
      OIDC_ISSUER: issuer,
      OIDC_CLIENT_ID: 'flie',
      OIDC_CLIENT_SECRET: 'synthetic',
    };
    await env.DB.prepare('UPDATE users SET oidc_issuer = ?, oidc_subject = ? WHERE id = ?')
      .bind(issuer, 'alex', DEMO.admin)
      .run();
    const { publicKey, privateKey } = await generateKeyPair('RS256');
    const jwk = { ...(await exportJWK(publicKey)), kid: 'k', alg: 'RS256', use: 'sig' };
    let nonce = '';
    vi.spyOn(globalThis, 'fetch').mockImplementation(async (input) => {
      const url = input instanceof Request ? input.url : input.toString();
      if (url.endsWith('/.well-known/openid-configuration'))
        return Response.json({
          issuer,
          authorization_endpoint: `${issuer}/authorize`,
          token_endpoint: `${issuer}/token`,
          jwks_uri: `${issuer}/jwks`,
          code_challenge_methods_supported: ['S256'],
        });
      if (url.endsWith('/jwks')) return Response.json({ keys: [jwk] });
      const idToken = await new SignJWT({ nonce })
        .setProtectedHeader({ alg: 'RS256', kid: 'k' })
        .setIssuer(issuer)
        .setAudience('flie')
        .setSubject('alex')
        .setIssuedAt()
        .setExpirationTime('5m')
        .sign(privateKey);
      return Response.json({ access_token: 'x', token_type: 'Bearer', id_token: idToken });
    });
    const back = async (cookie: string | null): Promise<string | null> => {
      const login = await json<{ authorizationUrl: string }>(
        await call('/api/v1/auth/login', { method: 'POST', body: {}, env: provider }),
      );
      const asked = new URL(login.authorizationUrl).searchParams;
      nonce = asked.get('nonce') ?? '';
      const answer = new URLSearchParams({
        code: 'c',
        state: asked.get('state') ?? '',
        iss: issuer,
      });
      const landed = await call(`/api/v1/auth/callback?${answer.toString()}`, {
        cookie,
        env: provider,
      });
      return landed.headers.get('location');
    };
    expect(await back(await arrive(await request(), ''))).toBe('/settings/agents/connect');
    expect(await back(null)).toBe('/');
  });

  it('refuses a request too long to keep', async () => {
    const search = await request({ state: 'x'.repeat(4000) });
    expect((await call(`/api/v1/oauth/authorize${search}`)).status).toBe(400);
  });
});

describe('what the OAuth library keeps', () => {
  it('lists by prefix in pages, forgets what expired and cleans it up', async () => {
    let now = 1000;
    const store = new D1OAuthStore(env.DB, () => now);
    for (const key of ['a:1', 'a:2', 'a:3', 'b:1'])
      await store.put(key, '{"x":1}', { expirationTtl: 60, metadata: { key } });
    await store.put('a:4', 'text');
    expect(await store.get('a:1', { type: 'json' })).toEqual({ x: 1 });
    expect(await store.get('a:4')).toBe('text');
    const first = await store.list({ prefix: 'a:', limit: 3 });
    expect(first.keys.map((key) => key.name)).toEqual(['a:1', 'a:2', 'a:3']);
    expect(first.keys[0]?.metadata).toEqual({ key: 'a:1' });
    const rest = await store.list({ prefix: 'a:', limit: 3, cursor: first.cursor ?? null });
    expect(rest).toEqual({ keys: [{ name: 'a:4' }], list_complete: true });
    now = 1060;
    expect(await store.get('a:1')).toBeNull();
    expect((await store.list({ prefix: 'a:' })).keys).toEqual([{ name: 'a:4' }]);
    expect(await deleteExpiredOAuthRecords(env.DB, now)).toBe(4);
  });
});
