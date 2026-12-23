/**
 * Rate limits (REL1, ADR 0015). Three limits, each a fixed window of 60 seconds:
 * sign-in steps per client address, changes per signed-in member, and every request
 * of one of the company's agents (ADR 0071). The first two are
 * generous: a crew signing in from one site network, or a phone replaying a
 * fortnight's offline backlog, stays well under them. They stop a runaway client
 * or script from filling D1 and the free daily allowances.
 */
import { isAgentRoute, isCustomerRoute, type RouteId } from './routes';

export type LimitKind = 'auth' | 'mutation' | 'agent';

export interface LimitRule {
  /** Requests allowed in one window. */
  readonly limit: number;
  /** Window length in seconds: 10 or 60, the periods Cloudflare's binding accepts. */
  readonly periodSeconds: 10 | 60;
}

/** Keep in line with the `ratelimits` entries in infrastructure/wrangler.example.jsonc. */
export const LIMITS: Readonly<Record<LimitKind, LimitRule>> = {
  auth: { limit: 600, periodSeconds: 60 },
  mutation: { limit: 300, periodSeconds: 60 },
  agent: { limit: 60, periodSeconds: 60 },
};

/**
 * Sign-in steps reachable without a session, and link openings. Invitations are accepted through
 * auth.login.
 */
const AUTH_ROUTES: ReadonlySet<RouteId> = new Set<RouteId>([
  'auth.login',
  'auth.callback',
  // Tokens for the company's agents (ADR 0076).
  'oauth.authorize',
  'oauth.token',
  'invitations.preview',
  'dev.signIn',
  'dev.reviewer',
  'demo.ciSignIn',
  'customerInvitations.preview',
  'dev.customerSignIn',
  // Opening a read-only project link (BC18): a guessed token costs a request like a sign-in.
  'projectLink.view',
  // Each photo on a link's page carries the token again, so it is checked and counted alike.
  'projectLink.photo',
  // A read-only snag link (BC19) and its photos, counted alike.
  'snagLink.view',
  'snagLink.photo',
]);

/**
 * Which limit applies to a request, and the key it counts under; null when none applies. On an
 * authenticated demo, changes count per reviewer, so reviewers acting as the same synthetic
 * member do not share a limit, and choosing a persona counts too. Customer routes (BC18) count
 * every request of a signed-in customer, reads included, under that customer's own key.
 */
export function limitFor(
  route: RouteId,
  method: string,
  actorUserId: string | null,
  clientAddress: string | null,
  reviewerId: string | null = null,
  customerId: string | null = null,
  agentId: string | null = null,
): { kind: LimitKind; key: string } | null {
  if (AUTH_ROUTES.has(route)) return { kind: 'auth', key: `auth:${clientAddress ?? 'unknown'}` };
  if (isAgentRoute(route))
    return agentId === null ? null : { kind: 'agent', key: `agent:${agentId}` };
  if (isCustomerRoute(route))
    return customerId === null ? null : { kind: 'mutation', key: `customer:${customerId}` };
  // Research requests are read-only but consume bounded storage reads. Use the existing
  // per-member budget and reject anonymous traffic before storage access.
  if (route === 'legalKnowledge.read')
    return actorUserId === null ? null : { kind: 'mutation', key: `member:${actorUserId}` };
  if (method === 'GET' || method === 'HEAD') return null;
  if (reviewerId !== null) return { kind: 'mutation', key: `reviewer:${reviewerId}` };
  if (actorUserId === null) return null;
  return { kind: 'mutation', key: `member:${actorUserId}` };
}

/** Counts a request against a limit; false when the limit is reached. */
export interface RateLimiter {
  allow(kind: LimitKind, key: string): Promise<boolean>;
}

/** Cloudflare's rate-limiting binding: counted per Cloudflare location, with no D1 rows. */
export class BindingRateLimiter implements RateLimiter {
  constructor(private readonly bindings: Readonly<Record<LimitKind, RateLimit>>) {}

  async allow(kind: LimitKind, key: string): Promise<boolean> {
    return (await this.bindings[kind].limit({ key })).success;
  }
}

/**
 * A fixed-window counter in this Worker instance's memory, for local development, tests and
 * hosts without the binding. Several instances each count on their own, so it is a backstop,
 * not an exact limit.
 */
export class MemoryRateLimiter implements RateLimiter {
  private readonly windows = new Map<string, { start: number; count: number }>();

  constructor(
    private readonly rules: Readonly<Record<LimitKind, LimitRule>> = LIMITS,
    private readonly now: () => number = Date.now,
    /** Keys kept at most; old windows are dropped first, so memory stays bounded. */
    private readonly maxKeys = 10_000,
  ) {}

  allow(kind: LimitKind, key: string): Promise<boolean> {
    const rule = this.rules[kind];
    const now = this.now();
    const windowMs = rule.periodSeconds * 1000;
    const id = `${kind}|${key}`;
    let window = this.windows.get(id);
    if (window === undefined || now - window.start >= windowMs) {
      window = { start: now - (now % windowMs), count: 0 };
      this.windows.delete(id);
      if (this.windows.size >= this.maxKeys) this.dropExpired(now);
      this.windows.set(id, window);
    }
    window.count += 1;
    return Promise.resolve(window.count <= rule.limit);
  }

  private dropExpired(now: number): void {
    for (const [id, window] of this.windows) {
      const kind = id.slice(0, id.indexOf('|')) as LimitKind;
      if (now - window.start >= this.rules[kind].periodSeconds * 1000) this.windows.delete(id);
    }
    // Still full: drop the oldest entries, which Map keeps first.
    for (const id of this.windows.keys()) {
      if (this.windows.size < this.maxKeys) break;
      this.windows.delete(id);
    }
  }
}

/** One per Worker instance, so its counts last across requests. */
const memory = new MemoryRateLimiter();

export function rateLimiter(env: {
  readonly AUTH_RATE_LIMIT?: RateLimit;
  readonly MUTATION_RATE_LIMIT?: RateLimit;
  readonly AGENT_RATE_LIMIT?: RateLimit;
}): RateLimiter {
  if (env.AUTH_RATE_LIMIT !== undefined && env.MUTATION_RATE_LIMIT !== undefined)
    return new BindingRateLimiter({
      auth: env.AUTH_RATE_LIMIT,
      mutation: env.MUTATION_RATE_LIMIT,
      // An installation configured before ADR 0071 has no third binding: count in memory.
      agent: env.AGENT_RATE_LIMIT ?? {
        limit: async ({ key }) => ({ success: await memory.allow('agent', key) }),
      },
    });
  return memory;
}

/**
 * Decides which refusals to note (ADR 0015 amendment): the first for each limit and subject in a
 * minute, and at most `perMinute` notes a minute in this Worker instance, so a flood of refused
 * requests costs a few D1 writes. Its memory holds only the current minute.
 */
export class RefusalNotes {
  private minute = '';
  private readonly seen = new Set<string>();

  constructor(private readonly perMinute = 20) {}

  /** True when this refusal should be noted; `minute` is the start of the current minute. */
  take(minute: string, kind: LimitKind, subject: string): boolean {
    if (minute !== this.minute) {
      this.minute = minute;
      this.seen.clear();
    }
    const id = `${kind}|${subject}`;
    if (this.seen.has(id) || this.seen.size >= this.perMinute) return false;
    this.seen.add(id);
    return true;
  }
}

/** One per Worker instance, like the memory limiter. */
export const refusalNotes = new RefusalNotes();
