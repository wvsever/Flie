import { Injectable, inject } from '@angular/core';
import { Session } from '../session/session.service';
import { DEVICE_STORE } from './device-store.token';

/**
 * Last known server views (today's sites, today's time) for the signed-in
 * member, so Today still shows something useful offline. Keyed by account,
 * so another member signing in on the same device never sees them.
 */
@Injectable({ providedIn: 'root' })
export class AccountCache {
  private readonly session = inject(Session);
  private readonly device = inject(DEVICE_STORE);

  private key(name: string): string | null {
    const userId = this.session.user()?.id;
    return userId === undefined ? null : `cache:${userId}:${name}`;
  }

  async put(name: string, value: unknown): Promise<void> {
    const key = this.key(name);
    if (key === null) return;
    try {
      await (await this.device).set(key, value);
    } catch {
      // Storage refused or full: the cache is a convenience only.
    }
  }

  async get<T>(name: string): Promise<T | undefined> {
    const key = this.key(name);
    if (key === null) return undefined;
    try {
      return await (await this.device).get<T>(key);
    } catch {
      return undefined;
    }
  }

  /** The names kept for this member that start with a prefix. */
  async names(prefix: string): Promise<string[]> {
    const key = this.key('');
    if (key === null) return [];
    try {
      return (await (await this.device).keys(key + prefix)).map((one) => one.slice(key.length));
    } catch {
      return [];
    }
  }

  async drop(name: string): Promise<void> {
    const key = this.key(name);
    if (key === null) return;
    try {
      await (await this.device).delete(key);
    } catch {
      // Storage refused: nothing is kept then either.
    }
  }
}
