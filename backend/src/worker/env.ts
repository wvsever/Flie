/** Cloudflare bindings and variables declared in wrangler.jsonc. Keep this list explicit. */
export interface Env {
  readonly DB: D1Database;
  /** Optional, separate operational legal knowledge stores. Both required; off by default. */
  readonly LEGAL_DB?: D1Database;
  readonly LEGAL_OBJECTS?: R2Bucket;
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
  readonly AGENT_RATE_LIMIT?: RateLimit;
  /**
   * More hosts whose assistants an administrator may connect by signing in (ADR 0076), separated
   * by commas, beside claude.ai and chatgpt.com. The host publishes the assistant's description.
   */
  readonly AGENT_CLIENT_HOSTS?: string;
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
   * Material bookings allowed per work order (E1, ADR 0026), 1 to 1000; 40 when unset. The
   * default keeps the nightly retention run within Cloudflare's free tier; raise it on a paid plan.
   */
  readonly MATERIAL_ROWS_PER_ORDER?: string;
  /**
   * E-mailing the customer's copy from the server (ADR 0028): "resend" with MAIL_FROM (an
   * address on the company's verified domain) and the secret MAIL_API_KEY. "mock" sends nothing
   * and is for local development and tests only. Off unless complete, and always off in any demo.
   */
  readonly MAIL_PROVIDER?: string;
  readonly MAIL_FROM?: string;
  /** Secret. */
  readonly MAIL_API_KEY?: string;
  /**
   * Structured invoices (ADR 0184): "mock" sends nothing and answers on a loopback host only, while
   * the company chose no provider. A real one is connected in Settings (ADR 0205), not here.
   */
  readonly EINVOICE_PROVIDER?: string;
  /** Material rows the nightly retention run deletes, 1 to 1000; 12 when unset. */
  readonly MATERIAL_ROWS_PER_NIGHT?: string;
  /**
   * The CIaO adapter (ADR 0018): off unless "enabled", with CIAO_ENVIRONMENT ("simulation" or
   * "production"), CIAO_CLIENT_ID (the Chaman client id), CIAO_KEY_ALGORITHM ("RS256" or
   * "ES384") and the secret CIAO_PRIVATE_KEY (PKCS #8 PEM), and OFFICIAL_ID_KEY for the
   * restricted mapping (ADR 0019). No configuration in the repository sets any of them.
   */
  readonly CIAO_ADAPTER?: string;
  readonly CIAO_ENVIRONMENT?: string;
  readonly CIAO_CLIENT_ID?: string;
  readonly CIAO_KEY_ALGORITHM?: string;
  /** Secret. */
  readonly CIAO_PRIVATE_KEY?: string;
  /**
   * RSZ's Catena, reading only (ADR 0043, ADR 0187): off unless "enabled", with the same kind of settings as
   * CIaO: CATENA_ENVIRONMENT, CATENA_CLIENT_ID, CATENA_KEY_ALGORITHM and the secret
   * CATENA_PRIVATE_KEY. No configuration in the repository sets any of them.
   */
  readonly CATENA_ADAPTER?: string;
  readonly CATENA_ENVIRONMENT?: string;
  readonly CATENA_CLIENT_ID?: string;
  readonly CATENA_KEY_ALGORITHM?: string;
  /** Secret. */
  readonly CATENA_PRIVATE_KEY?: string;
  /**
   * RSZ's BillRetainment, consulting only (ADR 0081): off unless "enabled", with the same kind of
   * settings: BILLRETAINMENT_ENVIRONMENT, BILLRETAINMENT_CLIENT_ID, BILLRETAINMENT_KEY_ALGORITHM
   * and the secret BILLRETAINMENT_PRIVATE_KEY. No configuration in the repository sets any of them.
   */
  readonly BILLRETAINMENT_ADAPTER?: string;
  readonly BILLRETAINMENT_ENVIRONMENT?: string;
  readonly BILLRETAINMENT_CLIENT_ID?: string;
  readonly BILLRETAINMENT_KEY_ALGORITHM?: string;
  /** Secret. */
  readonly BILLRETAINMENT_PRIVATE_KEY?: string;
  /**
   * Secret: 32 random bytes in base64, the AES-GCM key that seals national numbers at rest
   * (ADR 0019). Without it, national numbers can be neither stored nor read.
   */
  readonly OFFICIAL_ID_KEY?: string;
  /**
   * "public-demo" only on a demonstration installation with synthetic data (ADR 0016).
   * Ignored while a sign-in provider is configured.
   */
  readonly DEMO_MODE?: string;
  /** Trusted GitHub repository identity; configured only on the synthetic demo entry. */
  readonly DEMO_CI_REPOSITORY?: string;
  readonly DEMO_CI_REPOSITORY_ID?: string;
  /** Public commit SHA identifying the deployed synthetic demo. */
  readonly DEMO_RELEASE_SHA?: string;
}
