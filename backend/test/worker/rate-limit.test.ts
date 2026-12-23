import { env } from 'cloudflare:workers';
import { beforeEach, describe, expect, it } from 'vitest';
import {
  LIMITS,
  limitFor,
  MemoryRateLimiter,
  RefusalNotes,
  type LimitKind,
  type LimitRule,
} from '../../src/worker/rate-limit';
import template from '../../../infrastructure/wrangler.example.jsonc?raw';
import { call, DEMO, json, resetDatabase, signIn } from '../support/api';

const SMALL: Readonly<Record<LimitKind, LimitRule>> = {
  auth: { limit: 3, periodSeconds: 60 },
  mutation: { limit: 3, periodSeconds: 60 },
  agent: { limit: 3, periodSeconds: 60 },
};

/** Bindings backed by a memory limiter with small limits and a clock the test moves. */
function limited(clock: { now: number }): {
  AUTH_RATE_LIMIT: RateLimit;
  MUTATION_RATE_LIMIT: RateLimit;
} {
  const limiter = new MemoryRateLimiter(SMALL, () => clock.now);
  const binding = (kind: LimitKind): RateLimit => ({
    limit: async ({ key }) => ({ success: await limiter.allow(kind, key) }),
  });
  return { AUTH_RATE_LIMIT: binding('auth'), MUTATION_RATE_LIMIT: binding('mutation') };
}

describe('memory rate limiter', () => {
  it('allows up to the limit in a window, refuses the next, and allows again in the next window', async () => {
    const clock = { now: 60_000 * 1000 };
    const limiter = new MemoryRateLimiter(SMALL, () => clock.now);
    const results = [];
    for (let i = 0; i < 4; i += 1) results.push(await limiter.allow('mutation', 'member:a'));
    expect(results).toEqual([true, true, true, false]);
    clock.now += 59_999;
    expect(await limiter.allow('mutation', 'member:a')).toBe(false);
    clock.now += 1;
    expect(await limiter.allow('mutation', 'member:a')).toBe(true);
  });

  it('counts each key and each kind on its own', async () => {
    const limiter = new MemoryRateLimiter(SMALL, () => 0);
    for (let i = 0; i < 3; i += 1) await limiter.allow('mutation', 'member:a');
    expect(await limiter.allow('mutation', 'member:a')).toBe(false);
    expect(await limiter.allow('mutation', 'member:b')).toBe(true);
    expect(await limiter.allow('auth', 'member:a')).toBe(true);
  });

  it('keeps its memory bounded when many keys arrive', async () => {
    const clock = { now: 0 };
    const limiter = new MemoryRateLimiter(SMALL, () => clock.now, 100);
    for (let i = 0; i < 1000; i += 1) await limiter.allow('auth', `auth:${String(i)}`);
    expect(
      (limiter as unknown as { windows: Map<string, unknown> }).windows.size,
    ).toBeLessThanOrEqual(100);
  });
});

describe('which requests are limited', () => {
  it('limits sign-in steps per address, changes per member, and neither reads nor anonymous changes', () => {
    expect(limitFor('auth.login', 'POST', null, '192.0.2.1')).toEqual({
      kind: 'auth',
      key: 'auth:192.0.2.1',
    });
    expect(limitFor('auth.callback', 'GET', null, null)).toEqual({
      kind: 'auth',
      key: 'auth:unknown',
    });
    expect(limitFor('invitations.preview', 'POST', null, '192.0.2.1')?.kind).toBe('auth');
    expect(limitFor('dev.signIn', 'POST', null, '192.0.2.1')?.kind).toBe('auth');
    expect(limitFor('me.timeEvents.create', 'POST', 'u1', '192.0.2.1')).toEqual({
      kind: 'mutation',
      key: 'member:u1',
    });
    expect(limitFor('dashboard.get', 'GET', 'u1', '192.0.2.1')).toBeNull();
    expect(limitFor('me.timeEvents.create', 'POST', null, '192.0.2.1')).toBeNull();
  });

  it("counts an authenticated demo reviewer's changes per reviewer, persona choice included", () => {
    // Two reviewers acting as the same synthetic member do not share a limit.
    expect(limitFor('me.timeEvents.create', 'POST', 'u1', '192.0.2.1', 'r1')).toEqual({
      kind: 'mutation',
      key: 'reviewer:r1',
    });
    expect(limitFor('demo.persona', 'POST', null, '192.0.2.1', 'r1')).toEqual({
      kind: 'mutation',
      key: 'reviewer:r1',
    });
    expect(limitFor('demo.personas', 'GET', null, '192.0.2.1', 'r1')).toBeNull();
    expect(limitFor('dev.reviewer', 'POST', null, '192.0.2.1')?.kind).toBe('auth');
  });

  it('match the bindings in the deployment template, in every environment', () => {
    const entries = [
      ...template.matchAll(
        /"name": "(AUTH|MUTATION|AGENT)_RATE_LIMIT",[^}]*"simple": \{ "limit": (\d+), "period": (\d+) \}/g,
      ),
    ].map(([, name, limit, period]) => [name, Number(limit), Number(period)]);
    expect(entries).toEqual([
      // staging, demo (ADR 0016) and production
      ['AUTH', LIMITS.auth.limit, LIMITS.auth.periodSeconds],
      ['MUTATION', LIMITS.mutation.limit, LIMITS.mutation.periodSeconds],
      ['AGENT', LIMITS.agent.limit, LIMITS.agent.periodSeconds],
      // A demo has no agents (ADR 0071), so no limit for them.
      ['AUTH', LIMITS.auth.limit, LIMITS.auth.periodSeconds],
      ['MUTATION', LIMITS.mutation.limit, LIMITS.mutation.periodSeconds],
      ['AUTH', LIMITS.auth.limit, LIMITS.auth.periodSeconds],
      ['MUTATION', LIMITS.mutation.limit, LIMITS.mutation.periodSeconds],
      ['AGENT', LIMITS.agent.limit, LIMITS.agent.periodSeconds],
    ]);
  });

  it('is generous enough for a crew of 100 signing in from one network, twice each', () => {
    expect(LIMITS.auth.limit).toBeGreaterThanOrEqual(2 * 100 * 2);
    // A phone's fortnight offline: a dozen taps a day for 14 days, sent in one go.
    expect(LIMITS.mutation.limit).toBeGreaterThanOrEqual(12 * 14);
  });
});

describe('rate limits on the API', () => {
  beforeEach(async () => {
    await resetDatabase();
  });

  it('refuses the sign-in step over the limit with 429 and Retry-After, per address', async () => {
    const bindings = limited({ now: 0 });
    const signInFrom = (address: string): Promise<Response> =>
      call('/api/v1/dev/sign-in', {
        method: 'POST',
        body: { userId: DEMO.employee },
        headers: { 'cf-connecting-ip': address },
        env: bindings,
      });
    for (let i = 0; i < 3; i += 1) expect((await signInFrom('192.0.2.1')).status).toBe(204);
    const refused = await signInFrom('192.0.2.1');
    expect(refused.status).toBe(429);
    expect(refused.headers.get('retry-after')).toBe('60');
    expect(refused.headers.get('set-cookie')).toBeNull();
    expect(await json(refused)).toMatchObject({ status: 429, reason: 'rate-limited' });
    expect((await signInFrom('198.51.100.7')).status).toBe(204);
  });

  it('refuses a member change over the limit without recording it, and resets after the window', async () => {
    const clock = { now: 0 };
    const bindings = limited(clock);
    const cookie = await signIn(DEMO.employee);
    const start = {
      id: crypto.randomUUID(),
      type: 'start',
      occurredAt: new Date(Date.now() - 60_000).toISOString(),
      worksiteId: null,
    };
    const send = (body: unknown, who = cookie): Promise<Response> =>
      call('/api/v1/me/time-events', { method: 'POST', cookie: who, body, env: bindings });
    expect((await send(start)).status).toBe(201);
    // Replays count too: a looping client is limited however its requests end.
    expect((await send(start)).status).toBe(200);
    expect((await send(start)).status).toBe(200);
    const stop = {
      id: crypto.randomUUID(),
      type: 'stop',
      occurredAt: new Date().toISOString(),
      worksiteId: null,
    };
    const refused = await send(stop);
    expect(refused.status).toBe(429);
    const events = await env.DB.prepare('SELECT event_type FROM time_events WHERE id = ?')
      .bind(stop.id)
      .first();
    expect(events).toBeNull();
    // Reads are not limited, and another member's changes are counted on their own.
    expect((await call('/api/v1/me/time', { cookie, env: bindings })).status).toBe(200);
    const supervisor = await signIn(DEMO.supervisor);
    expect((await send({ ...stop, id: crypto.randomUUID() }, supervisor)).status).not.toBe(429);
    clock.now += 60_000;
    expect((await send(stop)).status).toBe(201);
  });
});

describe('refusal notes', () => {
  it('notes each limit and subject once a minute, and at most a set number a minute', () => {
    const notes = new RefusalNotes(3);
    const minute = '2026-11-30T12:00:00.000Z';
    expect(notes.take(minute, 'mutation', 'a')).toBe(true);
    expect(notes.take(minute, 'mutation', 'a')).toBe(false);
    expect(notes.take(minute, 'auth', 'a')).toBe(true);
    expect(notes.take(minute, 'mutation', 'b')).toBe(true);
    // A fourth subject in the same minute is not noted: a flood costs a few writes.
    expect(notes.take(minute, 'mutation', 'c')).toBe(false);
    expect(notes.take('2026-11-30T12:01:00.000Z', 'mutation', 'a')).toBe(true);
  });
});
