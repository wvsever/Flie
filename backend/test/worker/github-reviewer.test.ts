import { beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { createLocalJWKSet, exportJWK, generateKeyPair, SignJWT, type JWTPayload } from 'jose';
import { markDemoEntry, registerDemoCiSignIn } from '../../src/worker/demo';
import { exchangeGithubReviewer } from '../../src/worker/github-reviewer';
import { call, json, resetDatabase, type EnvOverrides } from '../support/api';

const REPO = 'example/flie';
const REPO_ID = '12345';
const ISSUER = 'https://token.actions.githubusercontent.com';
const AUDIENCE = 'flie-demo-reviewer';
const HOST = 'https://demo.example.invalid';
const CONFIG: EnvOverrides = {
  DEMO_MODE: 'authenticated-demo',
  DEMO_CI_REPOSITORY: REPO,
  DEMO_CI_REPOSITORY_ID: REPO_ID,
};
const CLAIMS = {
  repository: REPO,
  repository_id: REPO_ID,
  ref: 'refs/heads/main',
  environment: 'demo',
  workflow_ref: `${REPO}/.github/workflows/demo-refresh.yml@refs/heads/main`,
  event_name: 'workflow_run',
  sub: `repo:${REPO}:environment:demo`,
  aud: AUDIENCE,
  iss: ISSUER,
};

let privateKey: CryptoKey;

beforeAll(async () => {
  const pair = await generateKeyPair('RS256', { extractable: true });
  // jose returns a Web Crypto key; its TypeScript declaration is structurally compatible.
  // eslint-disable-next-line @typescript-eslint/no-unsafe-class-instance-assignment
  privateKey = pair.privateKey;
  const jwk = { ...(await exportJWK(pair.publicKey)), kid: 'test-key', alg: 'RS256' };
  const keys = createLocalJWKSet({ keys: [jwk] });
  markDemoEntry();
  registerDemoCiSignIn((env, request, deps) => exchangeGithubReviewer(env, request, deps, keys));
});
beforeEach(resetDatabase);

async function signed(claims: JWTPayload = {}, key = privateKey): Promise<string> {
  const now = Math.floor(Date.now() / 1000);
  return new SignJWT({
    ...CLAIMS,
    jti: crypto.randomUUID(),
    iat: now,
    exp: now + 240,
    ...claims,
  })
    .setProtectedHeader({ alg: 'RS256', kid: 'test-key' })
    .sign(key);
}

function exchange(token: string, env: EnvOverrides = CONFIG): Promise<Response> {
  return call('/api/v1/demo/ci-sign-in', {
    method: 'POST',
    origin: HOST,
    env,
    headers: { authorization: `Bearer ${token}` },
  });
}

describe('GitHub Actions demo reviewer', () => {
  it('creates a short-lived reviewer session once, without a business actor', async () => {
    const token = await signed();
    const response = await exchange(token);
    expect(response.status).toBe(204);
    const cookie = (response.headers.get('set-cookie') ?? '').split(';')[0] ?? '';
    expect(cookie).toMatch(/^__Host-flie_session=/);
    expect(
      await json(await call('/api/v1/session', { cookie, origin: HOST, env: CONFIG })),
    ).toMatchObject({ user: null, demo: { reviewer: true, personaVersion: 0 } });
    expect((await call('/api/v1/members', { cookie, origin: HOST, env: CONFIG })).status).toBe(401);
    expect((await exchange(token)).status).toBe(401);
  });

  it('accepts the immutable GitHub subject used for new repositories', async () => {
    const token = await signed({
      repository_owner_id: '67890',
      sub: 'repo:example@67890/flie@12345:environment:demo',
    });
    expect((await exchange(token)).status).toBe(204);
    expect((await exchange(token)).status).toBe(401);
  });

  it.each([
    {
      repository_owner_id: '67890',
      sub: 'repo:example@67890/flie@99999:environment:demo',
    },
    {
      repository_owner_id: '67890',
      sub: 'repo:example@99999/flie@12345:environment:demo',
    },
    {
      repository_owner_id: '67890',
      sub: 'repo:example@67890/flie@12345:environment:production',
    },
    { sub: 'repo:example@67890/flie@12345:environment:demo' },
    { repository: 'other/flie' },
    { repository_id: '99999' },
    { ref: 'refs/heads/feature' },
    { environment: 'production' },
    { sub: 'repo:other/flie:environment:demo' },
    { workflow_ref: `${REPO}/.github/workflows/ci.yml@refs/heads/main` },
    { event_name: 'pull_request' },
    { aud: 'wrong-audience' },
    { iss: 'https://issuer.example.invalid' },
    { exp: 1 },
    { iat: 1 },
  ])('refuses incorrect or expired signed claims (%j)', async (claims) => {
    expect((await exchange(await signed(claims))).status).toBe(401);
  });

  it('refuses a signature from an untrusted key and a malformed token', async () => {
    const pair = await generateKeyPair('RS256');
    // eslint-disable-next-line @typescript-eslint/no-unsafe-class-instance-assignment
    expect((await exchange(await signed({}, pair.privateKey))).status).toBe(401);
    expect((await exchange('invalid')).status).toBe(401);
  });

  it('is absent outside the configured authenticated demo', async () => {
    const token = await signed();
    expect((await exchange(token, { ...CONFIG, DEMO_MODE: undefined })).status).toBe(404);
    expect((await exchange(token, { ...CONFIG, DEMO_CI_REPOSITORY: undefined })).status).toBe(404);
  });

  it('refuses a cross-site request', async () => {
    const response = await call('/api/v1/demo/ci-sign-in', {
      method: 'POST',
      origin: HOST,
      env: CONFIG,
      headers: { authorization: `Bearer ${await signed()}`, 'sec-fetch-site': 'cross-site' },
    });
    expect(response.status).toBe(403);
  });
});
