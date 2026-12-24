/** What the rest of the Worker needs to know about OAuth without loading its library (ADR 0076). */
import { API_VERSION } from './routes';

export const MCP_PATH = `/api/${API_VERSION}/agent/mcp`;
export const AUTHORIZE_PATH = `/api/${API_VERSION}/oauth/authorize`;
export const TOKEN_PATH = `/api/${API_VERSION}/oauth/token`;
export const RESOURCE_METADATA_PATH = '/.well-known/oauth-protected-resource';
export const SERVER_METADATA_PATH = '/.well-known/oauth-authorization-server';

/** The page in Settings where an administrator agrees. */
export const CONNECT_PAGE = '/settings/agents/connect';

/** Whose assistants may ask: Claude and Claude Code, and ChatGPT. */
const DEFAULT_HOSTS = ['claude.ai', 'chatgpt.com'];

export interface OAuthSettings {
  readonly origin: string;
  readonly hosts: ReadonlySet<string>;
}

/**
 * Null where OAuth is off. Assistants identify themselves by a web address that Flie fetches; only
 * Cloudflare's runtime with this flag keeps such a fetch away from internal addresses, so the
 * Node.js host has keys only.
 */
export function oauthSettings(
  origin: string,
  extraHosts: string | undefined,
): OAuthSettings | null {
  const runtime = (
    globalThis as { Cloudflare?: { compatibilityFlags?: Readonly<Record<string, boolean>> } }
  ).Cloudflare;
  if (runtime?.compatibilityFlags?.['global_fetch_strictly_public'] !== true) return null;
  const url = new URL(origin);
  if (url.protocol !== 'https:' && !['localhost', '127.0.0.1', '[::1]'].includes(url.hostname))
    return null;
  const extra = (extraHosts ?? '')
    .split(',')
    .map((host) => host.trim().toLowerCase())
    .filter((host) => /^[a-z0-9-]+(\.[a-z0-9-]+)+$/.test(host));
  return { origin, hosts: new Set([...DEFAULT_HOSTS, ...extra]) };
}

/** A token of the library: the agent's id, the grant and a secret. Nothing else reaches it. */
export function plausibleToken(token: string): boolean {
  return /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}:[A-Za-z0-9_-]{8,64}:[A-Za-z0-9_-]{16,128}$/.test(
    token,
  );
}
