import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { firstValueFrom } from 'rxjs';

/** What the user interface needs to know about the API. */
export type ApiHealth = { readonly state: 'available' } | { readonly state: 'unavailable' };

/** Wire contract of GET /api/v1/health (see contracts/openapi.yaml). */
interface HealthResponseBody {
  readonly status: 'ok' | 'unavailable';
}

function isHealthResponseBody(value: unknown): value is HealthResponseBody {
  if (typeof value !== 'object' || value === null) {
    return false;
  }
  const status = (value as Record<string, unknown>)['status'];
  return status === 'ok' || status === 'unavailable';
}

/** Explicit mapping from the wire format; anything unexpected counts as unavailable. */
export function toApiHealth(body: unknown): ApiHealth {
  return isHealthResponseBody(body) && body.status === 'ok'
    ? { state: 'available' }
    : { state: 'unavailable' };
}

@Injectable({ providedIn: 'root' })
export class HealthService {
  private readonly http = inject(HttpClient);

  async check(): Promise<ApiHealth> {
    try {
      const body = await firstValueFrom(this.http.get<unknown>('/api/v1/health'));
      return toApiHealth(body);
    } catch {
      // Offline, 503, 404 or a malformed reply: the API cannot be used right now.
      return { state: 'unavailable' };
    }
  }
}
