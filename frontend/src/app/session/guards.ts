import { inject } from '@angular/core';
import { Router, type CanActivateFn } from '@angular/router';
import { Api, ApiError } from '../api/api';
import { customerHint } from './customer-hint';
import { Session } from './session.service';

/**
 * A browser without a member session may hold a customer's (ADR 0028). Customers have their own
 * area, so they go there instead of to the staff sign-in or staff pages.
 */
function customerArea(session: Session, api: Api): Promise<boolean> {
  // Asked only on a device that held a customer's session, so other visitors see no 401.
  if (session.offline() || session.demo() !== null || !customerHint())
    return Promise.resolve(false);
  return api.get('/customer/session').then(
    () => true,
    // A definite "no customer session" forgets the hint; any other failure keeps it.
    (error: unknown) => error instanceof ApiError && error.status === 401 && customerHint(false),
  );
}

/** Client-side routing only; the server authorises every request independently. */
export const signedIn: CanActivateFn = async () => {
  const session = inject(Session);
  const router = inject(Router);
  const api = inject(Api);
  await session.ensureLoaded();
  if (session.user()) return true;
  if (await customerArea(session, api)) return router.parseUrl('/customer');
  // A demo reviewer without a persona chooses one first.
  return router.parseUrl(session.demo() === null ? '/sign-in' : '/persona');
};

/** The authenticated demo's persona picker: only for a signed-in reviewer. */
export const demoReviewer: CanActivateFn = async () => {
  const session = inject(Session);
  const router = inject(Router);
  await session.ensureLoaded();
  return session.demo() === null ? router.parseUrl(session.user() ? '/' : '/sign-in') : true;
};

export const adminOnly: CanActivateFn = async () => {
  const session = inject(Session);
  const router = inject(Router);
  await session.ensureLoaded();
  return session.isAdmin() ? true : router.parseUrl('/');
};

export const signedOut: CanActivateFn = async () => {
  const session = inject(Session);
  const router = inject(Router);
  const api = inject(Api);
  await session.ensureLoaded();
  if (session.user()) return router.parseUrl('/');
  if (await customerArea(session, api)) return router.parseUrl('/customer');
  return session.demo() === null ? true : router.parseUrl('/persona');
};

export const supervisorOrAdmin: CanActivateFn = async () => {
  const session = inject(Session);
  const router = inject(Router);
  await session.ensureLoaded();
  const role = session.user()?.role;
  return role === 'admin' || role === 'supervisor' ? true : router.parseUrl('/');
};
