/**
 * Session cookie handling. The `__Host-` prefix pins the cookie to this exact
 * origin and path; HttpOnly keeps it from scripts; SameSite=Lax blocks it on
 * cross-site subresource and form POST requests.
 */
export const SESSION_COOKIE = '__Host-flie_session';

export function readCookie(request: Request, name: string): string | null {
  const header = request.headers.get('cookie');
  if (header === null) return null;
  for (const part of header.split(';')) {
    const separator = part.indexOf('=');
    if (separator > 0 && part.slice(0, separator).trim() === name)
      return part.slice(separator + 1).trim();
  }
  return null;
}

export function sessionCookie(token: string, expiresAt: string): string {
  return `${SESSION_COOKIE}=${token}; Path=/; HttpOnly; Secure; SameSite=Lax; Expires=${new Date(expiresAt).toUTCString()}`;
}

export function clearedSessionCookie(): string {
  return `${SESSION_COOKIE}=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0`;
}

const SAFE_METHODS = new Set(['GET', 'HEAD', 'OPTIONS']);

/**
 * CSRF defence for state-changing requests: browsers send Sec-Fetch-Site and
 * Origin; a mutation must come from this origin. Requests without either
 * header (non-browser clients) carry no ambient cookie risk only if they also
 * lack a session cookie, so they are refused too when a cookie is present.
 */
export function isCrossSiteMutation(request: Request): boolean {
  if (SAFE_METHODS.has(request.method)) return false;
  const site = request.headers.get('sec-fetch-site');
  if (site !== null) return site !== 'same-origin';
  const origin = request.headers.get('origin');
  if (origin !== null) return origin !== new URL(request.url).origin;
  return readCookie(request, SESSION_COOKIE) !== null;
}
