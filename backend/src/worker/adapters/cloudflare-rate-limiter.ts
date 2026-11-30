import type { RateLimiter, RateLimitRule } from '../../application/rate-limits';

export type RateLimitBindings = Readonly<Partial<Record<RateLimitRule, RateLimit | undefined>>>;

/**
 * Counts with Cloudflare's rate-limiting binding (ADR 0015): one binding per
 * rule, configured in wrangler with the numbers in RATE_LIMITS. Counts are
 * approximate and per Cloudflare location.
 *
 * It fails open: a missing binding or a failing call lets the request
 * through and reports it, because a limiter fault must never stop a crew's
 * phones from sending their time. Authorisation never depends on it.
 */
export class CloudflareRateLimiter implements RateLimiter {
  constructor(
    private readonly bindings: RateLimitBindings,
    private readonly onFault: (rule: RateLimitRule, fault: 'missing-binding' | 'error') => void,
  ) {}

  async allow(rule: RateLimitRule, key: string): Promise<boolean> {
    const binding = this.bindings[rule];
    if (binding === undefined) {
      this.onFault(rule, 'missing-binding');
      return true;
    }
    try {
      return (await binding.limit({ key: `${rule}:${key}` })).success;
    } catch {
      this.onFault(rule, 'error');
      return true;
    }
  }
}
