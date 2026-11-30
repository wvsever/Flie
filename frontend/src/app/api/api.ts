import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { TimeoutError, firstValueFrom, timeout } from 'rxjs';
import type { MessageKey } from '../i18n/messages';

/** A failed API call. status 0 means the request never reached the server. */
export class ApiError extends Error {
  constructor(
    readonly status: number,
    readonly reason: string | null,
    readonly field: string | null,
    /** Why an action cannot be done yet, when the server lists several reasons. */
    readonly blockers: readonly string[] = [],
    /** For 429: how long the server asked to wait before trying again. */
    readonly retryAfterSeconds: number | null = null,
  ) {
    super(`API error ${status}${reason === null ? '' : ` (${reason})`}`);
  }

  /** The message to show for this failure. */
  messageKey(): MessageKey {
    if (this.status === 0) return 'error.offline';
    if (this.status === 429) return 'error.rate-limited';
    if (
      this.reason === 'last-admin' ||
      this.reason === 'self-deactivation' ||
      this.reason === 'self-demotion'
    ) {
      return `error.${this.reason}`;
    }
    const known: readonly string[] = [
      'invalid-transition',
      'timeline-changed',
      'out-of-order',
      'in-the-future',
      'too-old',
      'not-engaged',
      'no-worker',
      'mutation-reused',
      'already-linked',
      'not-a-start',
      'open-session',
      'site-pending',
      'stale-revision',
      'self-approval',
      'already-approved',
      'nothing-to-approve',
      'not-approved',
      'self-correction',
      'week-approved',
      'inconsistent-timeline',
      'already-voided',
      'no-engagement',
      'overlapping-assignment',
      'overlapping-engagement',
      'site-archived',
      'project-archived',
      'worker-inactive',
      'user-already-linked',
      'already-ended',
      'end-before-start',
      'self-acceptance',
      'not-editable',
      'not-assigned-to-site',
      'not-in-progress',
      'too-many-photos',
      'overlapping-shift',
      'worker-absent',
      'storage-budget',
      'demo-disabled',
      'persona-changed',
      'overlapping-request',
      'from-request',
      'already-started',
      'absence-over',
    ];
    if (this.reason !== null && known.includes(this.reason))
      return `error.${this.reason}` as MessageKey;
    if (this.status === 422) return 'error.invalid';
    if (this.status === 409) return 'error.conflict';
    if (this.status === 403) return 'error.forbidden';
    return 'error.generic';
  }
}

function toApiError(error: unknown): ApiError {
  // A request that never answered is treated like no connection: the caller keeps the work and retries.
  if (error instanceof TimeoutError) return new ApiError(0, null, null);
  if (error instanceof HttpErrorResponse) {
    const body: unknown = error.error;
    const isProblem = typeof body === 'object' && body !== null && 'status' in body;
    // Offline, the service worker answers with a bare 504 Gateway Timeout instead of a network error.
    if (!navigator.onLine || (error.status === 504 && !isProblem))
      return new ApiError(0, null, null);
    const problem =
      typeof body === 'object' && body !== null ? (body as Record<string, unknown>) : {};
    const reason = typeof problem['reason'] === 'string' ? problem['reason'] : null;
    const field = typeof problem['field'] === 'string' ? problem['field'] : null;
    const listed = problem['blockers'];
    const blockers = Array.isArray(listed)
      ? listed.filter((item): item is string => typeof item === 'string')
      : [];
    const retryAfter = Number.parseInt(error.headers.get('retry-after') ?? '', 10);
    return new ApiError(
      error.status,
      reason,
      field,
      blockers,
      Number.isFinite(retryAfter) && retryAfter >= 0 ? retryAfter : null,
    );
  }
  return new ApiError(0, null, null);
}

/** Header naming the demo persona a request was made for (authenticated shared demo). */
export const PERSONA_VERSION_HEADER = 'x-flie-persona-version';

/** Same-origin JSON API. The session cookie travels automatically; nothing is stored in scripts. */
@Injectable({ providedIn: 'root' })
export class Api {
  private readonly http = inject(HttpClient);
  /**
   * On the authenticated demo, the persona version this tab acts for, set by the session. Sent
   * with every request, so the server refuses one made for a person this tab no longer shows.
   */
  personaVersion: number | null = null;
  /** Called when the server says another tab chose a different persona. */
  onPersonaChanged: (() => void) | null = null;

  private headers(): Record<string, string> {
    return this.personaVersion === null
      ? {}
      : { [PERSONA_VERSION_HEADER]: String(this.personaVersion) };
  }

  private failure(error: unknown): ApiError {
    const failure = toApiError(error);
    if (failure.reason === 'persona-changed') this.onPersonaChanged?.();
    return failure;
  }

  async get<T>(path: string): Promise<T> {
    try {
      return await firstValueFrom(this.http.get<T>(`/api/v1${path}`, { headers: this.headers() }));
    } catch (error: unknown) {
      throw this.failure(error);
    }
  }

  /** `timeoutMs` gives up on a request that hangs; it then fails like an offline one (status 0). */
  async send<T>(
    method: 'POST' | 'PUT' | 'PATCH' | 'DELETE',
    path: string,
    body?: unknown,
    options: { readonly timeoutMs?: number } = {},
  ): Promise<T> {
    try {
      const headers = this.headers();
      const request = this.http.request<T>(
        method,
        `/api/v1${path}`,
        body === undefined ? { headers } : { body, headers },
      );
      return await firstValueFrom(
        options.timeoutMs === undefined ? request : request.pipe(timeout(options.timeoutMs)),
      );
    } catch (error: unknown) {
      throw this.failure(error);
    }
  }
}
