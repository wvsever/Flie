import { inject } from '@angular/core';
import { Router, type CanActivateFn } from '@angular/router';
import { customerHint } from './customer-hint';
import { Session } from './session.service';

/**
 * A browser without a member session may hold a customer's (ADR 0029). Customers have their own
 * area, so a device that last held a customer's session goes there instead of to the staff sign-in
 * or staff pages. The customer area asks the server; when the session is gone it forgets the hint
 * and sends the visitor to sign in. Other visitors make no request that can only answer 401.
 *
 * Client-side routing only; the server authorises every request independently.
 */
export const signedIn: CanActivateFn = async () => {
  const session = inject(Session);
  const router = inject(Router);
  await session.ensureLoaded();
  if (session.user()) return true;
  if (customerHint()) return router.parseUrl('/customer');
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
  await session.ensureLoaded();
  if (session.user()) return router.parseUrl('/');
  if (customerHint()) return router.parseUrl('/customer');
  return session.demo() === null ? true : router.parseUrl('/persona');
};

export const supervisorOrAdmin: CanActivateFn = async () => {
  const session = inject(Session);
  const router = inject(Router);
  await session.ensureLoaded();
  const role = session.user()?.role;
  return role === 'admin' || role === 'supervisor' ? true : router.parseUrl('/');
};
