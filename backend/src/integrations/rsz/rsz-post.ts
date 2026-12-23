/**
 * One JSON request to an RSZ REST service and its answer, read the same way for every service
 * that only reads: answered, refused, or not answered. Nothing is sent without a token.
 */
import type { RszAnswer } from '../../application/rsz-ports';
import { problemCode } from './rsz-problem';

const DEFAULT_TIMEOUT_MS = 15_000;

export interface RszPostDeps {
  readonly accessToken: () => Promise<string>;
  readonly fetch: typeof fetch;
  readonly timeoutMs?: number;
}

/** `read` gives null for a body that is not in the service's published form. */
export async function postToRsz<T>(
  deps: RszPostDeps,
  url: string,
  body: unknown,
  read: (answer: unknown) => T | null,
): Promise<RszAnswer<T>> {
  let token: string;
  try {
    token = await deps.accessToken();
  } catch {
    return { kind: 'unavailable', note: 'no-token' };
  }
  let response: Response;
  let answer: unknown;
  try {
    response = await deps.fetch(url, {
      method: 'POST',
      headers: {
        authorization: `Bearer ${token}`,
        'content-type': 'application/json',
        accept: 'application/json, application/problem+json',
      },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(deps.timeoutMs ?? DEFAULT_TIMEOUT_MS),
    });
    const raw = await response.text();
    try {
      answer = JSON.parse(raw) as unknown;
    } catch {
      answer = null;
    }
  } catch (error: unknown) {
    const timedOut = error instanceof DOMException && error.name === 'TimeoutError';
    return { kind: 'unavailable', note: timedOut ? 'timeout' : 'transport-error' };
  }
  if (response.status >= 500) return { kind: 'unavailable', note: 'server-error' };
  if (response.status >= 400)
    return { kind: 'refused', code: problemCode(answer, response.status) };
  const value = response.status === 200 ? read(answer) : null;
  return value === null ? { kind: 'unreadable' } : { kind: 'read', value };
}
