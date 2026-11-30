import { Injectable, computed, inject, signal } from '@angular/core';
import { Api, ApiError } from '../api/api';
import type { DemoSession, SessionUser } from '../api/models';
import { DEVICE_STORE } from '../offline/device-store.token';

/** Matches the server session lifetime; see open question Q-7fad07ed-5906-41c7-b36f-084d1cbc1649. */
export const OFFLINE_GRACE_MS = 14 * 24 * 60 * 60 * 1000;
const LAST_USER_KEY = 'session:last';

export type SignOutResult = 'ended' | 'not-ended' | 'offline';

interface LastUser {
  readonly user: SessionUser;
  readonly confirmedAt: string;
  /** On the authenticated demo, the persona choice the user was confirmed with. */
  readonly demo?: DemoSession | null;
}

interface SessionResponse {
  readonly user: SessionUser | null;
  readonly demo?: DemoSession;
}

/** A persona chosen on the authenticated demo. */
export interface PersonaChoice {
  readonly user: SessionUser;
  readonly personaVersion: number;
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
  /**
   * On the authenticated shared demo: the reviewer's session, whose `user` is the chosen
   * synthetic persona (null before a choice). Null everywhere else.
   */
  readonly demo = signal<DemoSession | null>(null);
  /** True after the server refused a request made for a persona another tab replaced. */
  readonly personaChanged = signal(false);

  constructor() {
    this.api.onPersonaChanged = () => {
      this.personaChanged.set(true);
      void this.reload();
    };
  }

  ensureLoaded(): Promise<void> {
    this.loading ??= this.refresh();
    return this.loading;
  }

  async refresh(): Promise<void> {
    try {
      const response = await this.api.get<SessionResponse>('/session');
      this.setDemo(response.demo ?? null);
      this.user.set(response.user);
      this.offline.set(false);
      await this.remember(response.user);
    } catch (error: unknown) {
      const offline = error instanceof ApiError && error.status === 0;
      this.offline.set(offline);
      const last = offline ? await this.recall() : null;
      this.setDemo(last?.demo ?? null);
      this.user.set(last?.user ?? null);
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
    this.setDemo(null);
    await this.remember(null);
    this.loading = Promise.resolve();
    return result;
  }

  /**
   * Authenticated demo: acts as another synthetic member without signing in again. The server
   * reads the member's role; `expectedVersion` makes a choice from a stale tab fail visibly.
   */
  async selectPersona(userId: string): Promise<PersonaChoice> {
    const expectedVersion = this.demo()?.personaVersion ?? 0;
    const choice = await this.api.send<PersonaChoice>('POST', '/demo/persona', {
      userId,
      expectedVersion,
    });
    this.setDemo({ reviewer: true, personaVersion: choice.personaVersion });
    this.personaChanged.set(false);
    this.user.set(choice.user);
    await this.remember(choice.user);
    this.loading = Promise.resolve();
    return choice;
  }

  private setDemo(demo: DemoSession | null): void {
    this.demo.set(demo);
    this.api.personaVersion = demo?.personaVersion ?? null;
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
          demo: this.demo(),
        } satisfies LastUser);
    } catch {
      // Storage refused: the app then simply needs a connection to open.
    }
  }

  private async recall(): Promise<LastUser | null> {
    try {
      const last = await (await this.device).get<LastUser>(LAST_USER_KEY);
      if (last === undefined) return null;
      return Date.now() - Date.parse(last.confirmedAt) <= OFFLINE_GRACE_MS ? last : null;
    } catch {
      return null;
    }
  }
}
