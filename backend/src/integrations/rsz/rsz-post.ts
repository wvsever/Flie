/**
 * One JSON request to an RSZ REST service and its answer. What only reads is read the same way
 * for every service: answered, refused, or not answered. Nothing is sent without a token.
 */
import type { RszAnswer, RszFailure } from '../../application/rsz-ports';
import { problemCode } from './rsz-problem';

const DEFAULT_TIMEOUT_MS = 15_000;

export interface RszPostDeps {
  readonly accessToken: () => Promise<string>;
  readonly fetch: typeof fetch;
  readonly timeoutMs?: number;
}

/** RSZ's answer as it came: the status, and the body when it was JSON. */
export interface RszResponse {
  readonly kind: 'answered';
  readonly status: number;
  readonly body: unknown;
}

export async function requestRsz(
  deps: RszPostDeps,
  method: 'GET' | 'POST' | 'DELETE',
  url: string,
  body?: unknown,
): Promise<RszResponse | Extract<RszFailure, { kind: 'unavailable' }>> {
  let token: string;
  try {
    token = await deps.accessToken();
  } catch {
    return { kind: 'unavailable', note: 'no-token' };
  }
  try {
    const response = await deps.fetch(url, {
      method,
      headers: {
        authorization: `Bearer ${token}`,
        ...(body === undefined ? {} : { 'content-type': 'application/json' }),
        accept: 'application/json, application/problem+json',
      },
      ...(body === undefined ? {} : { body: JSON.stringify(body) }),
      signal: AbortSignal.timeout(deps.timeoutMs ?? DEFAULT_TIMEOUT_MS),
    });
    const raw = await response.text();
    let answer: unknown = null;
    try {
      answer = JSON.parse(raw) as unknown;
    } catch {
      // Not JSON: the status alone counts.
    }
    return { kind: 'answered', status: response.status, body: answer };
  } catch (error: unknown) {
    const timedOut = error instanceof DOMException && error.name === 'TimeoutError';
    return { kind: 'unavailable', note: timedOut ? 'timeout' : 'transport-error' };
  }
}

/** Reads an answer to a request that changes nothing; `read` gives null for another form. */
export async function readFromRsz<T>(
  deps: RszPostDeps,
  method: 'GET' | 'POST',
  url: string,
  body: unknown,
  read: (answer: unknown) => T | null,
): Promise<RszAnswer<T>> {
  const response = await requestRsz(deps, method, url, body);
  if (response.kind === 'unavailable') return response;
  if (response.status >= 500) return { kind: 'unavailable', note: 'server-error' };
  if (response.status >= 400)
    return { kind: 'refused', code: problemCode(response.body, response.status) };
  const value = response.status === 200 ? read(response.body) : null;
  return value === null ? { kind: 'unreadable' } : { kind: 'read', value };
}

export const postToRsz = <T>(
  deps: RszPostDeps,
  url: string,
  body: unknown,
  read: (answer: unknown) => T | null,
): Promise<RszAnswer<T>> => readFromRsz(deps, 'POST', url, body, read);
