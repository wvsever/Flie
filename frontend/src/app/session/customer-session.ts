import { Injectable, inject, signal } from '@angular/core';
import { Router, type CanActivateFn } from '@angular/router';
import { Api, ApiError } from '../api/api';
import type { CustomerSessionInfo } from '../api/models';
import { customerHint } from './customer-hint';

/**
 * A signed-in customer (ADR 0028). Customers are not members: the server keeps their session
 * separate, and the app gives them their own small area under /customer. Nothing is remembered
 * on the device; a customer needs a connection.
 */
@Injectable({ providedIn: 'root' })
export class CustomerSession {
  // The plain client keeps this check, which every signed-out start makes, out of the customer chunks.
  private readonly api = inject(Api);
  private loading: Promise<void> | null = null;

  /** undefined until checked; null when there is no customer session. */
  readonly customer = signal<CustomerSessionInfo | null | undefined>(undefined);
  /** The last check failed for another reason than "not signed in" (offline, server error). */
  readonly failure = signal<ApiError | null>(null);

  ensureLoaded(): Promise<void> {
    this.loading ??= this.refresh();
    return this.loading;
  }

  async refresh(): Promise<void> {
    try {
      this.customer.set(await this.api.get<CustomerSessionInfo>('/customer/session'));
      this.failure.set(null);
      customerHint(true);
    } catch (error: unknown) {
      const failure = error instanceof ApiError ? error : new ApiError(0, null, null);
      this.customer.set(null);
      this.failure.set(failure.status === 401 ? null : failure);
      if (failure.status === 401) customerHint(false);
      // Try again on the next check when the answer was not a definite "no session".
      if (failure.status !== 401) this.loading = null;
    }
  }

  /** The server no longer accepts the session: treat the customer as signed out. */
  forget(): void {
    customerHint(false);
    this.customer.set(null);
    this.failure.set(null);
    this.loading = Promise.resolve();
  }

  /** Ends the customer session; the customer is signed out on this device either way. */
  async signOut(): Promise<boolean> {
    let ended = true;
    try {
      await this.api.send('DELETE', '/customer/session');
    } catch {
      ended = false;
    }
    this.forget();
    return ended;
  }
}

/** The customer area: only with a customer session; otherwise the sign-in page. */
export const customerSignedIn: CanActivateFn = async () => {
  const session = inject(CustomerSession);
  const router = inject(Router);
  await session.ensureLoaded();
  if (session.customer()) return true;
  // Offline or a server error: the area opens and says what went wrong, with a retry.
  if (session.failure() !== null) return true;
  return router.parseUrl('/sign-in');
};
