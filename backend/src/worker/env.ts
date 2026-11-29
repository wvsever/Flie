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
  /** "enabled" only in local development configuration; also requires a loopback host. */
  readonly DEV_SIGN_IN?: string;
}
