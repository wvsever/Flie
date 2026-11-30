import { describe, expect, it } from 'vitest';
import {
  FixedWindowRateLimiter,
  RATE_LIMITS,
  type RateLimitPolicy,
  type RateLimitRule,
} from '../../src/application/rate-limits';
import { CloudflareRateLimiter } from '../../src/worker/adapters/cloudflare-rate-limiter';
import localConfig from '../../wrangler.jsonc?raw';
import templateConfig from '../../../infrastructure/wrangler.example.jsonc?raw';

const BINDINGS: Readonly<Record<RateLimitRule, string>> = {
  signInStart: 'RATE_LIMIT_SIGN_IN_START',
  signInCallback: 'RATE_LIMIT_SIGN_IN_CALLBACK',
  invitationPreview: 'RATE_LIMIT_INVITATION_PREVIEW',
  developmentSignIn: 'RATE_LIMIT_DEV_SIGN_IN',
  memberMutation: 'RATE_LIMIT_MUTATIONS',
};

async function allowedOf(
  limiter: FixedWindowRateLimiter,
  rule: RateLimitRule,
  key: string,
  n: number,
) {
  let allowed = 0;
  for (let i = 0; i < n; i += 1) if (await limiter.allow(rule, key)) allowed += 1;
  return allowed;
}

describe('fixed-window rate limiter', () => {
  it('allows exactly the limit in one window and refuses the next request', async () => {
    const limiter = new FixedWindowRateLimiter(() => 120_000);
    expect(await allowedOf(limiter, 'memberMutation', 'member-a', 120)).toBe(120);
    expect(await limiter.allow('memberMutation', 'member-a')).toBe(false);
  });

  it('starts counting again in the next window', async () => {
    let now = 120_000;
    const limiter = new FixedWindowRateLimiter(() => now);
    expect(await allowedOf(limiter, 'invitationPreview', 'client', 11)).toBe(10);
    now += 59_999;
    expect(await limiter.allow('invitationPreview', 'client')).toBe(false);
    now += 1;
    expect(await allowedOf(limiter, 'invitationPreview', 'client', 11)).toBe(10);
  });

  it('counts each key and each rule separately', async () => {
    const limiter = new FixedWindowRateLimiter(() => 0);
    expect(await allowedOf(limiter, 'signInStart', 'client-a', 31)).toBe(30);
    expect(await limiter.allow('signInStart', 'client-b')).toBe(true);
    expect(await limiter.allow('signInCallback', 'client-a')).toBe(true);
  });

  it('honours other policies, for a host that configures its own', async () => {
    const tight: Record<RateLimitRule, RateLimitPolicy> = {
      ...RATE_LIMITS,
      memberMutation: { limit: 2, periodSeconds: 10, per: 'member' },
    };
    let now = 0;
    const limiter = new FixedWindowRateLimiter(() => now, tight);
    expect(await allowedOf(limiter, 'memberMutation', 'm', 3)).toBe(2);
    now = 10_000;
    expect(await limiter.allow('memberMutation', 'm')).toBe(true);
  });
});

describe('Cloudflare rate limiter adapter', () => {
  it('prefixes the key with the rule and returns the binding outcome', async () => {
    const keys: string[] = [];
    const binding: RateLimit = {
      limit: ({ key }) => {
        keys.push(key);
        return Promise.resolve({ success: keys.length < 2 });
      },
    };
    const limiter = new CloudflareRateLimiter({ memberMutation: binding }, () => undefined);
    expect(await limiter.allow('memberMutation', 'm')).toBe(true);
    expect(await limiter.allow('memberMutation', 'm')).toBe(false);
    expect(keys).toEqual(['memberMutation:m', 'memberMutation:m']);
  });

  it('fails open and reports a missing binding or a failing call', async () => {
    const faults: string[] = [];
    const failing: RateLimit = { limit: () => Promise.reject(new Error('down')) };
    const limiter = new CloudflareRateLimiter({ signInStart: failing }, (rule, fault) =>
      faults.push(`${rule}:${fault}`),
    );
    expect(await limiter.allow('signInStart', 'c')).toBe(true);
    expect(await limiter.allow('memberMutation', 'm')).toBe(true);
    expect(faults).toEqual(['signInStart:error', 'memberMutation:missing-binding']);
  });
});

describe('binding configuration', () => {
  function limitsIn(config: string): Map<string, { limit: number; period: number }[]> {
    const found = new Map<string, { limit: number; period: number }[]>();
    const pattern =
      /"name":\s*"(RATE_LIMIT_[A-Z_]+)",\s*"namespace_id":\s*"\d+",\s*"simple":\s*\{\s*"limit":\s*(\d+),\s*"period":\s*(\d+)/g;
    for (const match of config.matchAll(pattern)) {
      const name = match[1] ?? '';
      found.set(name, [
        ...(found.get(name) ?? []),
        { limit: Number(match[2]), period: Number(match[3]) },
      ]);
    }
    return found;
  }

  for (const [label, config, copies] of [
    ['local', localConfig, 1],
    ['deployment template (staging and production)', templateConfig, 2],
  ] as const) {
    it(`matches RATE_LIMITS in the ${label} configuration`, () => {
      const found = limitsIn(config);
      expect(found.size).toBe(Object.keys(BINDINGS).length);
      for (const [rule, name] of Object.entries(BINDINGS) as [RateLimitRule, string][]) {
        const { limit, periodSeconds } = RATE_LIMITS[rule];
        expect(found.get(name)).toEqual(
          Array.from({ length: copies }, () => ({ limit, period: periodSeconds })),
        );
      }
    });
  }
});
