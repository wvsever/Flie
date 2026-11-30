/** Cloudflare bindings and variables declared in wrangler.jsonc. Keep this list explicit. */
export interface Env {
  readonly DB: D1Database;
  readonly FILES: R2Bucket;
  readonly ASSETS: Fetcher;
  /** OIDC issuer URL, e.g. https://id.example.invalid. Sign-in is disabled when unset. */
  readonly OIDC_ISSUER?: string;
  readonly OIDC_CLIENT_ID?: string;
  /** Secret; set with `wrangler secret put`, never in a committed file. */
  readonly OIDC_CLIENT_SECRET?: string;
  /**
   * Several providers: a JSON array of `{ id, name, issuer, clientId }`. When set,
   * it replaces the three single-provider variables above.
   */
  readonly OIDC_PROVIDERS?: string;
  /** Secret; a JSON object mapping a provider id to its client secret. */
  readonly OIDC_CLIENT_SECRETS?: string;
  /** "enabled" only in local development configuration; also requires a loopback host. */
  readonly DEV_SIGN_IN?: string;
  /**
   * Rate-limiting bindings, one per rule in RATE_LIMITS (ADR 0015). Without
   * one, its rule lets every request through and the Worker logs the gap.
   */
  readonly RATE_LIMIT_SIGN_IN_START?: RateLimit;
  readonly RATE_LIMIT_SIGN_IN_CALLBACK?: RateLimit;
  readonly RATE_LIMIT_INVITATION_PREVIEW?: RateLimit;
  readonly RATE_LIMIT_DEV_SIGN_IN?: RateLimit;
  readonly RATE_LIMIT_MUTATIONS?: RateLimit;
}
