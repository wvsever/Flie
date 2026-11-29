import { Injectable, computed, inject, signal } from '@angular/core';
import { Api, ApiError } from '../api/api';
import type { SessionUser } from '../api/models';

/**
 * The signed-in member as reported by the server. The browser never stores a
 * token: the HttpOnly session cookie is invisible to scripts.
 */
@Injectable({ providedIn: 'root' })
export class Session {
  private readonly api = inject(Api);
  private loading: Promise<void> | null = null;

  /** undefined until the first check completes. */
  readonly user = signal<SessionUser | null | undefined>(undefined);
  /** True when the last check failed because the device is offline. */
  readonly offline = signal(false);
  readonly isAdmin = computed(() => this.user()?.role === 'admin');

  ensureLoaded(): Promise<void> {
    this.loading ??= this.refresh();
    return this.loading;
  }

  async refresh(): Promise<void> {
    try {
      const response = await this.api.get<{ user: SessionUser | null }>('/session');
      this.user.set(response.user);
      this.offline.set(false);
    } catch (error: unknown) {
      this.offline.set(error instanceof ApiError && error.status === 0);
      this.user.set(null);
    }
  }

  async signOut(): Promise<void> {
    try {
      await this.api.send('DELETE', '/session');
    } finally {
      this.user.set(null);
      this.loading = Promise.resolve();
    }
  }

  /** After a successful sign-in, re-read the session from the server. */
  async reload(): Promise<void> {
    this.loading = this.refresh();
    return this.loading;
  }
}
