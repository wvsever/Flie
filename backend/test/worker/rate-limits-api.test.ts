import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import { RATE_LIMITS } from '../../src/application/rate-limits';
import { DEMO, call, json, rateLimitBindings, resetDatabase } from '../support/api';

// These tests use the emulated Cloudflare rate-limiting bindings declared in
// wrangler.jsonc, with the real limits. Other suites leave the bindings out,
// which lets every request through (see CloudflareRateLimiter).

const LIMITS = rateLimitBindings();

const SITE = '8c5f4a7e-1b6d-4e3f-9a4c-5d6e7f8a9b01';

/** A fresh synthetic client address per test, from the documentation range. */
let clientSerial = 0;
function newClient(): string {
  clientSerial += 1;
  return `2001:db8::${(Date.now() % 0xffff).toString(16)}:${clientSerial.toString(16)}`;
}

/**
 * The emulated binding counts in windows aligned to the clock. If too little
 * of the current window is left to finish a test inside it, wait for the next.
 */
async function freshWindow(neededMs = 20_000): Promise<void> {
  const left = 60_000 - (Date.now() % 60_000);
  if (left < neededMs) await new Promise((resolve) => setTimeout(resolve, left + 50));
}

function signInAs(userId: string, client: string) {
  return call('/api/v1/dev/sign-in', {
    method: 'POST',
    body: { userId },
    headers: { 'cf-connecting-ip': client },
    env: LIMITS,
  });
}

async function cookieFor(userId: string): Promise<string> {
  const response = await signInAs(userId, newClient());
  expect(response.status).toBe(204);
  return (response.headers.get('set-cookie') ?? '').split(';')[0] ?? '';
}

async function count(table: string): Promise<number> {
  return (
    (await env.DB.prepare(`SELECT COUNT(*) AS n FROM ${table}`).first<{ n: number }>())?.n ?? -1
  );
}

async function expectRefusal(response: Response): Promise<void> {
  expect(response.status).toBe(429);
  expect(response.headers.get('retry-after')).toBe('60');
  expect(response.headers.get('content-type')).toContain('application/problem+json');
  const body = await json(response);
  expect(body).toMatchObject({ status: 429, reason: 'rate-limited' });
  // Nothing about the counter's key is echoed back.
  expect(JSON.stringify(body)).not.toContain('2001:db8');
}

beforeEach(resetDatabase);

describe('rate limits per member', () => {
  it('allows 120 mutations a minute, refuses the next one without changing anything, and keeps members apart', async () => {
    await freshWindow();
    const cookie = await cookieFor(DEMO.employee);
    const start = {
      id: crypto.randomUUID(),
      type: 'start',
      occurredAt: new Date(Date.now() - 60_000).toISOString(),
      worksiteId: SITE,
    };
    const send = (body: Record<string, unknown>, who = cookie) =>
      call('/api/v1/me/time-events', { method: 'POST', body, cookie: who, env: LIMITS });

    // One new event and 119 replays of it, as a phone retrying its backlog would send.
    expect((await send(start)).status).toBe(201);
    for (let i = 1; i < RATE_LIMITS.memberMutation.limit; i += 1)
      expect((await send(start)).status).toBe(200);

    const refused = await send({
      id: crypto.randomUUID(),
      type: 'stop',
      occurredAt: new Date().toISOString(),
    });
    await expectRefusal(refused);
    expect(await count('time_events')).toBe(1);

    // Reads are not limited, and another member is counted separately.
    expect((await call('/api/v1/me/time', { cookie, env: LIMITS })).status).toBe(200);
    const admin = await cookieFor(DEMO.admin);
    const other = await call('/api/v1/company', {
      method: 'PATCH',
      body: { displayName: 'Synthetic Builders', version: 1 },
      cookie: admin,
      env: LIMITS,
    });
    expect(other.status).not.toBe(429);
  }, 60_000);
});

describe('rate limits per client', () => {
  it('refuses the eleventh invitation preview from one client and not from another', async () => {
    await freshWindow();
    const client = newClient();
    const preview = (from: string) =>
      call('/api/v1/invitations/preview', {
        method: 'POST',
        body: { token: 'not-a-real-token' },
        headers: { 'cf-connecting-ip': from },
        env: LIMITS,
      });
    for (let i = 0; i < RATE_LIMITS.invitationPreview.limit; i += 1)
      expect((await preview(client)).status).not.toBe(429);
    await expectRefusal(await preview(client));
    expect((await preview(newClient())).status).not.toBe(429);
  }, 60_000);

  it('limits starting a sign-in and finishing a callback per client', async () => {
    await freshWindow();
    const client = newClient();
    const login = () =>
      call('/api/v1/auth/login', {
        method: 'POST',
        body: {},
        headers: { 'cf-connecting-ip': client },
        env: LIMITS,
      });
    const callback = () =>
      call('/api/v1/auth/callback?code=x&state=y', {
        headers: { 'cf-connecting-ip': client },
        env: LIMITS,
      });
    for (let i = 0; i < RATE_LIMITS.signInStart.limit; i += 1)
      expect((await login()).status).not.toBe(429);
    await expectRefusal(await login());
    // The callback has its own counter.
    for (let i = 0; i < RATE_LIMITS.signInCallback.limit; i += 1)
      expect((await callback()).status).not.toBe(429);
    await expectRefusal(await callback());
  }, 60_000);

  it('limits the development sign-in, and a refused sign-in creates no session', async () => {
    await freshWindow();
    const client = newClient();
    for (let i = 0; i < RATE_LIMITS.developmentSignIn.limit; i += 1)
      expect((await signInAs(DEMO.supervisor, client)).status).toBe(204);
    const sessions = await count('sessions');
    const refused = await signInAs(DEMO.supervisor, client);
    await expectRefusal(refused);
    expect(refused.headers.get('set-cookie')).toBeNull();
    expect(await count('sessions')).toBe(sessions);
  }, 60_000);
});

describe('without bindings', () => {
  it('lets requests through, as other hosts and the other suites rely on', async () => {
    const client = newClient();
    for (let i = 0; i <= RATE_LIMITS.invitationPreview.limit; i += 1) {
      const response = await call('/api/v1/invitations/preview', {
        method: 'POST',
        body: { token: 'not-a-real-token' },
        headers: { 'cf-connecting-ip': client },
      });
      expect(response.status).not.toBe(429);
    }
  });
});
