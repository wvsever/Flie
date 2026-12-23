/**
 * Stands in for Cloudflare's module when the Node.js host is bundled. Only the OAuth library names
 * it (ADR 0076), and that is never loaded here: `oauthSettings` is null outside Cloudflare.
 */
export class WorkerEntrypoint {
  readonly available = false;
}
