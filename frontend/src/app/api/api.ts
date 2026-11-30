import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import type { MessageKey } from '../i18n/messages';

/** A failed API call. status 0 means the request never reached the server. */
export class ApiError extends Error {
  constructor(
    readonly status: number,
    readonly reason: string | null,
    readonly field: string | null,
  ) {
    super(`API error ${status}${reason === null ? '' : ` (${reason})`}`);
  }

  /** The message to show for this failure. */
  messageKey(): MessageKey {
    if (this.status === 0) return 'error.offline';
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
    return new ApiError(error.status, reason, field);
  }
  return new ApiError(0, null, null);
}

/** Same-origin JSON API. The session cookie travels automatically; nothing is stored in scripts. */
@Injectable({ providedIn: 'root' })
export class Api {
  private readonly http = inject(HttpClient);

  async get<T>(path: string): Promise<T> {
    try {
      return await firstValueFrom(this.http.get<T>(`/api/v1${path}`));
    } catch (error: unknown) {
      throw toApiError(error);
    }
  }

  async send<T>(
    method: 'POST' | 'PUT' | 'PATCH' | 'DELETE',
    path: string,
    body?: unknown,
  ): Promise<T> {
    try {
      return await firstValueFrom(
        this.http.request<T>(method, `/api/v1${path}`, body === undefined ? {} : { body }),
      );
    } catch (error: unknown) {
      throw toApiError(error);
    }
  }
}
