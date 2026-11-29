import { inject } from '@angular/core';
import { Router, type CanActivateFn } from '@angular/router';
import { Session } from './session.service';

/** Client-side routing only; the server authorises every request independently. */
export const signedIn: CanActivateFn = async () => {
  const session = inject(Session);
  const router = inject(Router);
  await session.ensureLoaded();
  return session.user() ? true : router.parseUrl('/sign-in');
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
  return session.user() ? router.parseUrl('/') : true;
};

export const supervisorOrAdmin: CanActivateFn = async () => {
  const session = inject(Session);
  const router = inject(Router);
  await session.ensureLoaded();
  const role = session.user()?.role;
  return role === 'admin' || role === 'supervisor' ? true : router.parseUrl('/');
};
