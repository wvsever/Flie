import { env } from 'cloudflare:workers';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { minuteOf } from '../../src/application/rate-limit-alerts';
import worker from '../../src/worker/index';
import { MemoryRateLimiter, type LimitKind, type LimitRule } from '../../src/worker/rate-limit';
import { call, DEMO, json, resetDatabase, signIn, workerEnv } from '../support/api';

// REL1: an administrator sees when a rate limit was hit (ADR 0015 amendment). Real refusals are
// made in one test only, because each Worker instance notes a limit at most once a minute.

const SMALL: Readonly<Record<LimitKind, LimitRule>> = {
  auth: { limit: 2, periodSeconds: 60 },
  mutation: { limit: 2, periodSeconds: 60 },
  agent: { limit: 2, periodSeconds: 60 },
};

function limited(): { AUTH_RATE_LIMIT: RateLimit; MUTATION_RATE_LIMIT: RateLimit } {
  const limiter = new MemoryRateLimiter(SMALL);
  const binding = (kind: LimitKind): RateLimit => ({
    limit: async ({ key }) => ({ success: await limiter.allow(kind, key) }),
  });
  return { AUTH_RATE_LIMIT: binding('auth'), MUTATION_RATE_LIMIT: binding('mutation') };
}

interface Alerts {
  since: string;
  refusals: {
    kind: string;
    userId: string | null;
    memberName: string | null;
    minutes: number;
    lastAt: string;
  }[];
}

async function alerts(cookie: string): Promise<Alerts> {
  const response = await call('/api/v1/rate-limit-alerts', { cookie });
  expect(response.status).toBe(200);
  return json<Alerts>(response);
}

async function note(minute: string, kind: string, subject: string): Promise<void> {
  await env.DB.prepare('INSERT INTO rate_limit_refusals (minute, kind, subject) VALUES (?, ?, ?)')
    .bind(minute, kind, subject)
    .run();
}

let admin = '';
beforeEach(async () => {
  await resetDatabase();
  admin = await signIn(DEMO.admin);
});
afterEach(() => {
  vi.useRealTimers();
});

describe('rate-limit alerts', () => {
  it('notes each limit hit once a minute, per member for changes and without the address for sign-in', async () => {
    // The limits and the notes count per minute of the clock, so the clock stands still: a real
    // minute that ends halfway would allow two more requests.
    vi.useFakeTimers({ toFake: ['Date'], now: Date.now() });
    const bindings = limited();
    const robin = await signIn(DEMO.employee);
    for (let i = 0; i < 6; i += 1)
      await call('/api/v1/me/time-events', {
        method: 'POST',
        cookie: robin,
        env: bindings,
        body: { id: crypto.randomUUID(), type: 'break', occurredAt: new Date().toISOString() },
      });
    const statuses: number[] = [];
    for (let i = 0; i < 6; i += 1)
      statuses.push(
        (
          await call('/api/v1/dev/sign-in', {
            method: 'POST',
            body: { userId: DEMO.employee },
            headers: { 'cf-connecting-ip': '203.0.113.9' },
            env: bindings,
          })
        ).status,
      );
    expect(statuses.filter((status) => status === 429)).toHaveLength(4);

    const rows = await env.DB.prepare(
      'SELECT minute, kind, subject FROM rate_limit_refusals ORDER BY kind',
    ).all<{ minute: string; kind: string; subject: string }>();
    // Four refused changes and four refused sign-ins made one note each.
    expect(rows.results.map((row) => [row.kind, row.subject])).toEqual([
      ['auth', ''],
      ['mutation', DEMO.employee],
    ]);
    expect(JSON.stringify(rows.results)).not.toContain('203.0.113.9');

    const seen = await alerts(admin);
    expect(seen.refusals).toHaveLength(2);
    expect(seen.refusals).toContainEqual({
      kind: 'mutation',
      userId: DEMO.employee,
      memberName: 'Robin Worker (demo)',
      minutes: 1,
      lastAt: rows.results.find((row) => row.kind === 'mutation')?.minute,
    });
    expect(seen.refusals).toContainEqual(
      expect.objectContaining({ kind: 'auth', userId: null, memberName: null, minutes: 1 }),
    );
  });

  it('counts the minutes of the last 24 hours only, latest first', async () => {
    const now = Date.now();
    const ago = (minutes: number): string => minuteOf(now - minutes * 60_000);
    await note(ago(5), 'mutation', DEMO.supervisor);
    await note(ago(65), 'mutation', DEMO.supervisor);
    await note(ago(24 * 60 - 2), 'mutation', DEMO.supervisor);
    await note(ago(24 * 60 + 5), 'mutation', DEMO.supervisor);
    await note(ago(2), 'auth', '');
    const seen = await alerts(admin);
    expect(seen.refusals).toEqual([
      { kind: 'auth', userId: null, memberName: null, minutes: 1, lastAt: ago(2) },
      {
        kind: 'mutation',
        userId: DEMO.supervisor,
        memberName: 'Sam Supervisor (demo)',
        minutes: 3,
        lastAt: ago(5),
      },
    ]);
  });

  it('is for administrators only', async () => {
    for (const userId of [DEMO.supervisor, DEMO.employee]) {
      const cookie = await signIn(userId);
      expect((await call('/api/v1/rate-limit-alerts', { cookie })).status).toBe(403);
    }
    expect((await call('/api/v1/rate-limit-alerts')).status).toBe(401);
  });

  it('deletes notes older than 30 days each night, and keeps the rest', async () => {
    const now = Date.now();
    const day = 86_400_000;
    await note(minuteOf(now - 31 * day), 'auth', '');
    await note(minuteOf(now - 30 * day - 60_000), 'mutation', DEMO.employee);
    await note(minuteOf(now - 29 * day), 'mutation', DEMO.employee);
    await worker.scheduled(
      { cron: '17 3 * * *', scheduledTime: now, noRetry: () => undefined },
      workerEnv(),
    );
    const left = await env.DB.prepare('SELECT minute FROM rate_limit_refusals').all<{
      minute: string;
    }>();
    expect(left.results.map((row) => row.minute)).toEqual([minuteOf(now - 29 * day)]);
  });
});
