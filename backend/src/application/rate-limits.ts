/**
 * Rate limits (REL1, ADR 0015). The rules are fixed here; how they are
 * counted is a port, so another host can bring its own limiter.
 */

export type RateLimitRule =
  'signInStart' | 'signInCallback' | 'invitationPreview' | 'developmentSignIn' | 'memberMutation';

export interface RateLimitPolicy {
  /** Requests allowed per window for one key. */
  readonly limit: number;
  /** Window length; the Cloudflare binding accepts only 10 or 60 seconds. */
  readonly periodSeconds: 10 | 60;
  /** What the key is: the client's address or the signed-in member. */
  readonly per: 'client' | 'member';
}

/**
 * Generous on purpose. A crew behind one mobile-network address may sign in
 * together, and a phone replaying an outage backlog sends its queued taps in
 * one go; neither should be refused. The deployment's binding configuration
 * repeats these numbers (checked by a test).
 */
export const RATE_LIMITS: Readonly<Record<RateLimitRule, RateLimitPolicy>> = {
  signInStart: { limit: 30, periodSeconds: 60, per: 'client' },
  signInCallback: { limit: 30, periodSeconds: 60, per: 'client' },
  invitationPreview: { limit: 10, periodSeconds: 60, per: 'client' },
  // Loopback-only route; the limit only stops a runaway local script.
  developmentSignIn: { limit: 300, periodSeconds: 60, per: 'client' },
  memberMutation: { limit: 120, periodSeconds: 60, per: 'member' },
};

export interface RateLimiter {
  /** Counts one request for the key and answers whether it may proceed. */
  allow(rule: RateLimitRule, key: string): Promise<boolean>;
}

/**
 * A fixed-window counter held in memory: exact within one process, for tests
 * and for a single-process host. Windows are aligned to the clock, as the
 * Cloudflare binding's are.
 */
export class FixedWindowRateLimiter implements RateLimiter {
  private readonly counts = new Map<string, { window: number; count: number }>();

  constructor(
    private readonly nowMs: () => number,
    private readonly policies: Readonly<Record<RateLimitRule, RateLimitPolicy>> = RATE_LIMITS,
  ) {}

  allow(rule: RateLimitRule, key: string): Promise<boolean> {
    const { limit, periodSeconds } = this.policies[rule];
    const window = Math.floor(this.nowMs() / (periodSeconds * 1000));
    const id = `${rule}:${key}`;
    const current = this.counts.get(id);
    const count = current?.window === window ? current.count : 0;
    if (current !== undefined && current.window !== window) this.prune(rule, window);
    if (count >= limit) return Promise.resolve(false);
    this.counts.set(id, { window, count: count + 1 });
    return Promise.resolve(true);
  }

  /** Drops the rule's counters of past windows, so memory stays bounded by active keys. */
  private prune(rule: RateLimitRule, window: number): void {
    for (const [id, entry] of this.counts)
      if (id.startsWith(`${rule}:`) && entry.window < window) this.counts.delete(id);
  }
}
