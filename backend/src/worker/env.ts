/** Cloudflare bindings declared in wrangler.jsonc. Keep this list explicit. */
export interface Env {
  readonly DB: D1Database;
  readonly FILES: R2Bucket;
  readonly ASSETS: Fetcher;
}
