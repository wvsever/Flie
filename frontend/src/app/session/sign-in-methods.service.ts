import { Injectable, inject, signal } from '@angular/core';
import { Api } from '../api/api';
import type { SignInMethods } from '../api/models';

/**
 * The installation's sign-in methods, read once per page load. It also tells the app whether
 * this is a public demo installation, which shows a banner on every screen (ADR 0016).
 */
@Injectable({ providedIn: 'root' })
export class SignInMethodsService {
  private readonly api = inject(Api);
  private pending: Promise<SignInMethods> | null = null;
  readonly demo = signal(false);
  /** A development installation (local sign-in, synthetic data): Today says so in its footer. */
  readonly development = signal(false);
  /** 'reviewer' on the authenticated shared demo, whose banner names the chosen persona. */
  readonly demoSignIn = signal<SignInMethods['demoSignIn']>(null);

  load(): Promise<SignInMethods> {
    this.pending ??= this.api.get<SignInMethods>('/auth/methods').then(
      (methods) => {
        this.demo.set(methods.demo);
        this.development.set(methods.development);
        this.demoSignIn.set(methods.demoSignIn);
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
