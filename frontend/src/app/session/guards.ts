import { inject } from '@angular/core';
import { Router, type CanActivateFn } from '@angular/router';
import { Session } from './session.service';

/** Client-side routing only; the server authorises every request independently. */
export const signedIn: CanActivateFn = async () => {
  const session = inject(Session);
  const router = inject(Router);
  await session.ensureLoaded();
  if (session.user()) return true;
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
  return session.demo() === null ? true : router.parseUrl('/persona');
};

export const supervisorOrAdmin: CanActivateFn = async () => {
  const session = inject(Session);
  const router = inject(Router);
  await session.ensureLoaded();
  const role = session.user()?.role;
  return role === 'admin' || role === 'supervisor' ? true : router.parseUrl('/');
};
