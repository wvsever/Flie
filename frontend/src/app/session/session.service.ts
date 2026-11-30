import { Injectable, computed, inject, signal } from '@angular/core';
import { Api, ApiError } from '../api/api';
import type { SessionUser } from '../api/models';
import { DEVICE_STORE } from '../offline/device-store.token';

/** Matches the server session lifetime; see open question Q-7fad07ed-5906-41c7-b36f-084d1cbc1649. */
export const OFFLINE_GRACE_MS = 14 * 24 * 60 * 60 * 1000;
const LAST_USER_KEY = 'session:last';

export type SignOutResult = 'ended' | 'not-ended' | 'offline';

interface LastUser {
  readonly user: SessionUser;
  readonly confirmedAt: string;
}

/**
 * The signed-in member as reported by the server. The browser never stores a
 * token: the HttpOnly session cookie is invisible to scripts. To let a worker
 * open the app and record time without a connection, the last member the
 * server confirmed is remembered on the device for a limited time. The server
 * still authorises every action when it is sent.
 */
@Injectable({ providedIn: 'root' })
export class Session {
  private readonly api = inject(Api);
  private readonly device = inject(DEVICE_STORE);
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
      await this.remember(response.user);
    } catch (error: unknown) {
      const offline = error instanceof ApiError && error.status === 0;
      this.offline.set(offline);
      this.user.set(offline ? await this.recall() : null);
    }
  }

  /**
   * Ends the session. Without a connection nothing changes and the result is 'offline': the
   * cookie would sign the member straight back in. When the server answers, the member is
   * signed out on this device even if the server could not end the session ('not-ended').
   */
  async signOut(): Promise<SignOutResult> {
    let result: SignOutResult = 'ended';
    try {
      await this.api.send('DELETE', '/session');
    } catch (error: unknown) {
      if (error instanceof ApiError && error.status === 0) return 'offline';
      result = 'not-ended';
    }
    this.user.set(null);
    await this.remember(null);
    this.loading = Promise.resolve();
    return result;
  }

  /** After a successful sign-in, re-read the session from the server. */
  async reload(): Promise<void> {
    this.loading = this.refresh();
    return this.loading;
  }

  private async remember(user: SessionUser | null): Promise<void> {
    try {
      const device = await this.device;
      if (user === null) await device.delete(LAST_USER_KEY);
      else
        await device.set(LAST_USER_KEY, {
          user,
          confirmedAt: new Date().toISOString(),
        } satisfies LastUser);
    } catch {
      // Storage refused: the app then simply needs a connection to open.
    }
  }

  private async recall(): Promise<SessionUser | null> {
    try {
      const last = await (await this.device).get<LastUser>(LAST_USER_KEY);
      if (last === undefined) return null;
      return Date.now() - Date.parse(last.confirmedAt) <= OFFLINE_GRACE_MS ? last.user : null;
    } catch {
      return null;
    }
  }
}
