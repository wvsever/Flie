import { Injectable, inject, signal } from '@angular/core';
import { Api } from '../api/api';
import type { SignInMethods } from '../api/models';

/**
 * The installation's sign-in methods, read once per page load. It also tells the app whether
 * this is a public demo installation, which shows a banner on every screen (ADR 0015).
 */
@Injectable({ providedIn: 'root' })
export class SignInMethodsService {
  private readonly api = inject(Api);
  private pending: Promise<SignInMethods> | null = null;
  readonly demo = signal(false);

  load(): Promise<SignInMethods> {
    this.pending ??= this.api.get<SignInMethods>('/auth/methods').then(
      (methods) => {
        this.demo.set(methods.demo);
        return methods;
      },
      (error: unknown) => {
        // Try again next time, for example after the connection returns.
        this.pending = null;
        throw error;
      },
    );
    return this.pending;
  }
}
