/** Cloudflare bindings and variables declared in wrangler.jsonc. Keep this list explicit. */
export interface Env {
  readonly DB: D1Database;
  /**
   * Private photo bucket. Only a public demo may leave it out (ADR 0016); without it, photo
   * uploads are refused and nothing is stored.
   */
  readonly FILES?: R2Bucket;
  /**
   * Photo objects in Workers KV, used only when FILES is absent: a free public demo keeps its
   * generated demo photos here (ADR 0016).
   */
  readonly FILES_KV?: KVNamespace;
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
  /**
   * Cloudflare rate-limiting bindings (ADR 0015). Without them, each Worker instance counts in
   * its own memory instead.
   */
  readonly AUTH_RATE_LIMIT?: RateLimit;
  readonly MUTATION_RATE_LIMIT?: RateLimit;
  /** "enabled" only in local development configuration; also requires a loopback host. */
  readonly DEV_SIGN_IN?: string;
  /**
   * "enabled" turns on the mock official attendance provider (BE2, ADR 0017) for local
   * development and tests. It sends nothing anywhere. Never set in a deployment configuration;
   * no real provider exists yet.
   */
  readonly OFFICIAL_ATTENDANCE_MOCK?: string;
  /**
   * The CIaO start date for construction and ready-mixed concrete (YYYY-MM-DD), once the
   * company has confirmed it from the legal instrument. Unset, those sites go to a person.
   */
  readonly CIAO_START_DATE?: string;
  /**
   * "public-demo" only on a demonstration installation with synthetic data (ADR 0016).
   * Ignored while a sign-in provider is configured.
   */
  readonly DEMO_MODE?: string;
}
